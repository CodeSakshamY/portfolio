import type { BuildCategory, BuildEntry } from "../types";

export const BUILD_CATEGORIES: BuildCategory[] = [
  "Robotics",
  "Electronics & IoT",
  "Engineering",
];

export const builds: BuildEntry[] = [
  {
    slug: "robo-war",
    name: "Robo War",
    category: "Robotics",
    summary:
      "A robot I worked on for Robo War. The mechanism, electronics, and competition record are not written up on this page yet.",
    status:
      "The build is real. The public record does not yet say how it moved, what drove it, or where it competed.",
    known: [],
    contribution:
      "My own share of the design and construction still needs to be separated from the rest of the team.",
  },
  {
    slug: "robo-soccer",
    name: "Robo Soccer",
    category: "Robotics",
    summary:
      "A robot I worked on for Robo Soccer. Control, mechanics, and match results are still to be added.",
    status:
      "This is a separate entry from Robo War and Robo Race until I confirm whether they shared one chassis or were different machines.",
    known: [],
    contribution:
      "Team size and my responsibilities are not confirmed for this page.",
  },
  {
    slug: "robo-race",
    name: "Robo Race",
    category: "Robotics",
    summary:
      "A robot I worked on for Robo Race. The drive system, sensing, and any race result are not listed yet.",
    status:
      "Named as its own build. Photographs, code, and the event name are still to come.",
    known: [],
    contribution:
      "What I personally designed, wired, or programmed is not confirmed yet.",
  },
  {
    slug: "sensor-radar",
    name: "Sensor-based radar",
    category: "Electronics & IoT",
    summary:
      "A sensing project built around detecting objects and showing that information. The exact sensor, range, and display are not specified here yet.",
    status:
      "Grouped with electronics and embedded work, not with the research papers.",
    known: [],
    contribution:
      "My role in the circuit, the code, and any demonstration is still to be confirmed.",
  },
  {
    slug: "smart-city",
    name: "Smart City model",
    category: "Electronics & IoT",
    summary:
      "A physical Smart City model with technology and IoT ideas built into it. The actual systems, sensors, and connections are not listed yet.",
    status:
      "Presented as an engineering and design build. It is not labelled here as a research paper.",
    known: [],
    contribution:
      "What I designed, what was automated, and where it was shown still need a precise account.",
  },
  {
    slug: "psycon-wearable",
    name: "PSYCON wearable board",
    category: "Electronics & IoT",
    summary:
      "A custom board for a PSYCON wearable, designed in EasyEDA, with an ESP32-WROOM-32D as the controller on the schematic.",
    status:
      "Schematic, placement, and routing are done. The repository describes manufacture, assembly, code, and testing as the next step, so those are not recorded as finished here.",
    known: [
      "Designed in EasyEDA.",
      "A KiCad board file is in the repository because of a submission check. The EasyEDA project is the design I treat as the source.",
    ],
    partsLabel: "Parts on the schematic",
    parts: [
      "ESP32-WROOM-32D",
      "MAX30102 optical pulse sensor",
      "MPU6050 accelerometer and gyroscope",
      "MCP9808 temperature sensor",
      "ADS1115 16-bit ADC",
      "CH340C USB-to-serial",
      "TP4056 lithium-ion charger",
      "AP2112K-3.3 3.3 V regulator",
      "ME6211C18 1.8 V regulator",
      "USB-C and micro-USB connectors",
      "JST-PH battery connector",
    ],
    contribution:
      "The repository presents this as my board for the PSYCON wearable. Any team split is not recorded yet.",
    repository: "https://github.com/CodeSakshamY/Half-life-HackClub",
  },
  {
    slug: "space-settlement",
    name: "Space settlement design",
    category: "Engineering",
    summary:
      "A space-settlement design I have explored. The competition, whether it was submitted, and my exact contribution are not confirmed.",
    status:
      "Kept as an engineering and design entry. No award or organising body is named here.",
    known: [],
    contribution: "My part of the design is not confirmed yet.",
  },
];

export function getBuild(slug: string): BuildEntry | undefined {
  return builds.find((build) => build.slug === slug);
}
