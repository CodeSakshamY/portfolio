import { randomBytes } from "node:crypto";
import {
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const dataFile = path.join(projectRoot, "src/data/evidence.json");
const filesRoot = path.join(projectRoot, "private/evidence");

const ALLOWED = new Map([
  ["application/pdf", ".pdf"],
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
]);

const MAX_BYTES = 20 * 1024 * 1024;

const CATEGORIES = new Set([
  "National and international competitions",
  "Mathematics and science competitions",
  "Robotics and engineering competitions",
  "Awards and distinctions",
  "Research recognition",
  "Leadership and community",
  "Project documentation",
  "Other academic achievements",
]);

function readItems() {
  const data = JSON.parse(readFileSync(dataFile, "utf8"));
  if (!Array.isArray(data.items)) {
    throw new Error("evidence.json must contain an items array");
  }
  return data.items;
}

function writeItems(items) {
  const next = `${JSON.stringify({ items }, null, 2)}\n`;
  const temporary = `${dataFile}.${randomBytes(4).toString("hex")}.tmp`;
  writeFileSync(temporary, next);
  renameSync(temporary, dataFile);
}

function field(form, name) {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function slugify(title) {
  const base = title
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 60);
  return base || "entry";
}

function uniqueId(title, items) {
  const base = slugify(title);
  const taken = new Set(items.map((item) => item.id));
  if (!taken.has(base)) return base;
  let index = 2;
  while (taken.has(`${base}-${index}`)) index += 1;
  return `${base}-${index}`;
}

function safeName(filename, type) {
  const extension = ALLOWED.get(type);
  if (!extension) return null;
  const original = path.basename(filename || "file");
  const stem = original.replace(/\.[^.]+$/, "");
  const cleaned = stem
    .normalize("NFKD")
    .replace(/[^\w.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
  return `${cleaned || "file"}${extension}`;
}

function uniqueFileName(directory, filename) {
  if (!exists(path.join(directory, filename))) return filename;
  const extension = path.extname(filename);
  const stem = path.basename(filename, extension);
  let index = 2;
  while (exists(path.join(directory, `${stem}-${index}${extension}`))) {
    index += 1;
  }
  return `${stem}-${index}${extension}`;
}

function exists(file) {
  try {
    statSync(file);
    return true;
  } catch {
    return false;
  }
}

function itemDirectory(id) {
  if (!/^[\w-]+$/.test(id)) {
    throw new Error("Invalid entry id");
  }
  const directory = path.resolve(filesRoot, id);
  const root = path.resolve(filesRoot);
  if (!directory.startsWith(`${root}${path.sep}`) && directory !== root) {
    throw new Error("Invalid entry path");
  }
  return directory;
}

async function storeFiles(id, files) {
  const directory = itemDirectory(id);
  mkdirSync(directory, { recursive: true });
  const stored = [];
  for (const file of files) {
    if (!(file instanceof File) || file.size === 0) continue;
    if (file.size > MAX_BYTES) {
      throw new Error(`${file.name} is larger than 20 MB`);
    }
    const filename = safeName(file.name, file.type);
    if (!filename) {
      throw new Error(`${file.name} must be a PDF, JPG, or PNG`);
    }
    const finalName = uniqueFileName(directory, filename);
    const bytes = Buffer.from(await file.arrayBuffer());
    writeFileSync(path.join(directory, finalName), bytes);
    stored.push({
      name: finalName,
      src: `/evidence/${id}/${encodeURIComponent(finalName)}`,
    });
  }
  return stored;
}

function removeFile(id, name) {
  const filename = path.basename(name);
  const directory = itemDirectory(id);
  rmSync(path.join(directory, filename), { force: true });
}

function entryFromForm(form, id, files) {
  const title = field(form, "title");
  const category = field(form, "category");
  if (!title) throw new Error("A title is required");
  if (!CATEGORIES.has(category)) throw new Error("Choose a category");
  const tags = field(form, "tags")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
  return {
    id,
    title,
    description: field(form, "description"),
    organisation: field(form, "organisation"),
    date: field(form, "date"),
    category,
    tags,
    files,
    published: form.get("published") === "on",
  };
}

async function applyForm(form) {
  const action = field(form, "_action");
  const items = readItems();

  if (action === "delete") {
    const id = field(form, "id");
    if (field(form, "confirm") !== "yes") {
      throw new Error("Confirm removal before deleting an entry");
    }
    rmSync(itemDirectory(id), { recursive: true, force: true });
    writeItems(items.filter((item) => item.id !== id));
    return;
  }

  if (action === "create") {
    const id = uniqueId(field(form, "title"), items);
    const files = await storeFiles(id, form.getAll("files"));
    items.push(entryFromForm(form, id, files));
    writeItems(items);
    return;
  }

  if (action === "update") {
    const id = field(form, "id");
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) throw new Error("That entry was not found");
    const remove = new Set(
      form
        .getAll("remove")
        .filter((value) => typeof value === "string"),
    );
    for (const name of remove) removeFile(id, name);
    const kept = items[index].files.filter((file) => !remove.has(file.name));
    const added = await storeFiles(id, form.getAll("files"));
    items[index] = entryFromForm(form, id, [...kept, ...added]);
    writeItems(items);
    return;
  }

  throw new Error("Unknown action");
}

function toRequest(req) {
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (typeof value === "string") headers.set(key, value);
    else if (Array.isArray(value)) headers.set(key, value.join(", "));
  }
  const method = req.method ?? "GET";
  const init = { method, headers };
  if (method !== "GET" && method !== "HEAD") {
    init.body = Readable.toWeb(req);
    init.duplex = "half";
  }
  return new Request(`http://${req.headers.host ?? "localhost"}${req.url}`, init);
}

function isLocal(req) {
  const host = req.headers.host ?? "";
  return host.startsWith("localhost:") || host.startsWith("127.0.0.1:");
}

function send(res, status, body, type = "text/plain; charset=utf-8") {
  res.statusCode = status;
  res.setHeader("content-type", type);
  res.end(body);
}

function contentType(filename) {
  const extension = path.extname(filename).toLowerCase();
  if (extension === ".pdf") return "application/pdf";
  if (extension === ".png") return "image/png";
  if (extension === ".jpg" || extension === ".jpeg") return "image/jpeg";
  return "application/octet-stream";
}

function serveFile(req, res) {
  const url = new URL(req.url ?? "/", "http://localhost");
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts[0] !== "evidence" || parts.length !== 3) return false;
  const id = parts[1];
  const name = decodeURIComponent(parts[2]);
  if (!/^[\w.-]+$/.test(name)) {
    send(res, 400, "Invalid file name");
    return true;
  }
  const items = readItems();
  const item = items.find((entry) => entry.id === id);
  const listed = item?.files.some((file) => file.name === name);
  if (!item || !listed) {
    send(res, 404, "Not found");
    return true;
  }
  const filePath = path.join(itemDirectory(id), name);
  const bytes = readFileSync(filePath);
  res.statusCode = 200;
  res.setHeader("content-type", contentType(name));
  res.setHeader("content-disposition", `inline; filename="${name}"`);
  res.end(bytes);
  return true;
}

function copyPublished(outDir) {
  mkdirSync(filesRoot, { recursive: true });
  for (const item of readItems()) {
    if (!item.published) continue;
    for (const file of item.files) {
      const from = path.join(itemDirectory(item.id), file.name);
      const to = path.join(outDir, "evidence", item.id, file.name);
      mkdirSync(path.dirname(to), { recursive: true });
      writeFileSync(to, readFileSync(from));
    }
  }
}

export function evidenceStudio() {
  return {
    name: "evidence-studio",
    hooks: {
      "astro:server:setup": ({ server }) => {
        server.middlewares.use(async (req, res, next) => {
          const url = req.url ?? "";
          if (url.startsWith("/evidence/")) {
            try {
              if (serveFile(req, res)) return;
            } catch (error) {
              send(res, 404, error instanceof Error ? error.message : "Not found");
              return;
            }
          }
          if (!url.startsWith("/api/studio")) {
            next();
            return;
          }
          if (!isLocal(req)) {
            send(res, 403, "The studio only writes files on your computer.");
            return;
          }
          if (req.method !== "POST") {
            send(res, 405, "Use the studio form.");
            return;
          }
          try {
            const request = toRequest(req);
            await applyForm(await request.formData());
            res.statusCode = 303;
            res.setHeader("Location", "/studio?status=saved#library");
            res.end();
          } catch (error) {
            const message = error instanceof Error ? error.message : "Could not save";
            res.statusCode = 303;
            res.setHeader(
              "Location",
              `/studio?status=error&message=${encodeURIComponent(message)}#library`,
            );
            res.end();
          }
        });
      },
      "astro:build:done": ({ dir }) => {
        copyPublished(fileURLToPath(dir));
      },
    },
  };
}
