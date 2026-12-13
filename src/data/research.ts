import type { ResearchEntry } from "../types";

export const research: ResearchEntry[] = [
  {
    slug: "psycon",
    name: "PSYCON",
    summary:
      "An evidence-linked workflow for measuring communication in group discussions: speaker-specific measurements and observer ratings tied back to the recording and its timestamps.",
    points: [
      "Manuscript title: “PSYCON: An Evidence-Linked Workflow for Measuring Communication in Group Discussions.”",
      "Submitted 11 November 2026 to Measuring Behavior 2027, General Oral Papers track, paper ID 67.",
      "Acceptance and publication are not established.",
      "The wearable board is a separate hardware entry under Electronics & IoT.",
    ],
    links: [
      {
        text: "Wearable board",
        href: "/builds/psycon-wearable",
      },
      {
        text: "Diarization benchmark",
        href: "https://github.com/CodeSakshamY/PSYCON-Diarization_Model",
      },
    ],
  },
  {
    slug: "alzguardian",
    name: "AlzGuardian",
    summary:
      "A team project on estimating Alzheimer’s-related risk. It is not a clinical diagnosis, and the model scores are not published on this page.",
    points: [
      "Official title: “AlzGuardian: A Multi-Modal Machine Learning Framework for Early Alzheimer’s Risk Prediction.”",
      "With Ananya Sharma. Guide: Shashwat Mishra. City Montessori School, Kanpur Road, Lucknow.",
      "Bronze at the INSEF Regional Fair (Online) 2025–26, biology, senior category. The results list does not show qualification for the national fair.",
    ],
    links: [
      {
        text: "Repository",
        href: "https://github.com/CodeSakshamY/Alzheimers.insef",
      },
    ],
  },
  {
    slug: "rco2",
    name: "RCO2",
    summary:
      "RCO₂ is a dual-stage system aimed at vehicle emissions. The public competition record is the STEAM Innovation League result, not a model-accuracy claim.",
    points: [
      "Senior Level Winner, STEAM Innovation League 2025, issued by STEMROBO Technologies in August 2025. The same honor’s note calls it the overall championship at the national round.",
      "Described as chemical filtration plus biological purification with algae, aimed at CO₂, SOx, and NOx in exhaust.",
      "The listed build uses Arduino, an MQ135, a DHT22, an HX710B, and a pressure-based automation loop.",
    ],
    links: [],
  },
];
