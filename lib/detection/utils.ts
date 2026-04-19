import crypto from "node:crypto";

import {
  DETECTION_THRESHOLDS,
  GENERATIVE_TOOL_MARKERS
} from "@/lib/detection/constants";
import type {
  DetectionModality,
  DetectionScores,
  DetectionStatus,
  VerdictLabel,
  VerdictLevel
} from "@/lib/detection/types";

export function nowIso() {
  return new Date().toISOString();
}

export function createJobId() {
  return crypto.randomUUID();
}

export function sha256(buffer: Buffer) {
  return crypto.createHash("sha256").update(buffer).digest("hex");
}

export function normalizeText(value: string | undefined | null) {
  return (value ?? "").toLowerCase().trim();
}

export function matchesAiToolMarker(text: string) {
  const normalized = normalizeText(text);
  return GENERATIVE_TOOL_MARKERS.filter((marker) =>
    normalized.includes(marker)
  );
}

export function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function statusTimestamp(status: DetectionStatus) {
  switch (status) {
    case "queued":
      return "Queued";
    case "processing":
      return "Analyzing";
    case "completed":
      return "Completed";
    case "failed":
      return "Failed";
  }
}

export function modalityFromMime(
  mimeType: string,
  declaredModality: DetectionModality
) {
  if (mimeType.startsWith("image/")) {
    return "image" as const;
  }

  if (mimeType.startsWith("video/")) {
    return "video" as const;
  }

  if (declaredModality === "song" || declaredModality === "voice_call") {
    return declaredModality;
  }

  return "voice_call" as const;
}

export function calibrateScore(
  modality: DetectionModality,
  rawScore: number,
  qualityPenalty: number
): DetectionScores {
  const thresholds = DETECTION_THRESHOLDS[modality];
  const calibrated = clamp(rawScore - qualityPenalty);
  const confidenceBand =
    calibrated >= thresholds.red
      ? "high"
      : calibrated >= thresholds.amber
        ? "medium"
        : "low";

  return {
    raw: clamp(rawScore),
    calibrated,
    threshold: thresholds.red,
    confidenceBand
  };
}

export function verdictFromScore(
  modality: DetectionModality,
  score: number
): { verdictLevel: VerdictLevel; verdictLabel: VerdictLabel } {
  const thresholds = DETECTION_THRESHOLDS[modality];

  if (score >= thresholds.red) {
    return {
      verdictLevel: "red",
      verdictLabel: "Likely AI-generated or manipulated"
    };
  }

  if (score >= thresholds.amber) {
    return {
      verdictLevel: "amber",
      verdictLabel: "Suspicious / inconclusive"
    };
  }

  return {
    verdictLevel: "gray",
    verdictLabel: "No strong evidence found"
  };
}
