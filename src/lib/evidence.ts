import { readFileSync } from "node:fs";
import path from "node:path";
import { EVIDENCE_CATEGORIES } from "../config";
import type { EvidenceCategory, EvidenceItem } from "../types";

interface EvidenceFileData {
  items: EvidenceItem[];
}

function isCategory(value: string): value is EvidenceCategory {
  return (EVIDENCE_CATEGORIES as readonly string[]).includes(value);
}

export function evidenceFilePath(): string {
  return path.join(process.cwd(), "src/data/evidence.json");
}

export function readEvidence(): EvidenceItem[] {
  const raw = readFileSync(evidenceFilePath(), "utf8");
  const data = JSON.parse(raw) as EvidenceFileData;
  if (!Array.isArray(data.items)) {
    throw new Error("evidence.json must contain an items array");
  }
  return data.items.map((item) => {
    if (!isCategory(item.category)) {
      throw new Error(`Unknown evidence category on “${item.title}”`);
    }
    return item;
  });
}

export function getPublishedEvidence(): EvidenceItem[] {
  return readEvidence().filter((item) => item.published);
}
