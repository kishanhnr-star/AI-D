import type { DetectionModality, VerdictLabel } from "@/lib/detection/types";

export const SUPPORTED_MIME_PREFIXES = [
  "image/",
  "video/",
  "audio/"
] as const;

export const SUPPORTED_MODALITIES: DetectionModality[] = [
  "image",
  "video",
  "song",
  "voice_call"
];

export const DEFAULT_WARNING =
  "This is a risk estimate, not proof. If money, identity, or safety is involved, verify the person through a trusted separate channel.";

export const DETECTION_THRESHOLDS: Record<
  DetectionModality,
  { red: number; amber: number }
> = {
  image: { red: 0.92, amber: 0.7 },
  video: { red: 0.95, amber: 0.75 },
  song: { red: 0.97, amber: 0.8 },
  voice_call: { red: 0.97, amber: 0.75 }
};

export const MODALITY_COPY: Record<
  DetectionModality,
  {
    title: string;
    latency: string;
    summary: string;
  }
> = {
  image: {
    title: "Image Check",
    latency: "1-3 seconds target",
    summary:
      "Optimized for suspicious photos, screenshots, romance-scam profile images, and fake proof images."
  },
  video: {
    title: "Video Check",
    latency: "5-45 seconds target",
    summary:
      "Quick triage first, then deeper asynchronous analysis for temporal and lip-sync signals."
  },
  song: {
    title: "Song Check",
    latency: "10-20 seconds target",
    summary:
      "Designed for artist impersonation, fake leaks, and suspicious AI vocals with a conservative threshold."
  },
  voice_call: {
    title: "Voice Call Check",
    latency: "3-8 seconds target for short recordings",
    summary:
      "Built for uploaded voice notes, voicemails, and recorded calls. Live carrier calls are intentionally out of scope for v1."
  }
};

export const VERDICT_COPY: Record<VerdictLabel, string> = {
  "Likely AI-generated or manipulated":
    "High-confidence warning based on multiple evidence families.",
  "Suspicious / inconclusive":
    "Some indicators are present, but the media quality or evidence is not strong enough for a definitive warning.",
  "No strong evidence found":
    "The current checks did not find enough evidence for a warning. This does not prove the media is authentic."
};

export const GENERATIVE_TOOL_MARKERS = [
  "midjourney",
  "stable diffusion",
  "stability ai",
  "sdxl",
  "runway",
  "firefly",
  "adobe firefly",
  "dall-e",
  "openai",
  "leonardo",
  "flux",
  "suno",
  "udio",
  "elevenlabs",
  "descript",
  "playht",
  "resemble",
  "voicebox",
  "kling",
  "pika"
];

export const SAFETY_ACTIONS = [
  "Verify the person through a separate trusted channel before sending money or sensitive information.",
  "Do not share OTPs, passwords, bank details, or gift-card codes based on this media alone.",
  "If this involves a friend, family member, executive, or artist, contact them directly using a known number or official account.",
  "If the content appears fraudulent, request human review and file a report with the platform where you received it."
];
