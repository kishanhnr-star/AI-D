export type DetectionModality = "image" | "video" | "song" | "voice_call";

export type DetectionStatus = "queued" | "processing" | "completed" | "failed";

export type VerdictLevel = "red" | "amber" | "gray";

export type VerdictLabel =
  | "Likely AI-generated or manipulated"
  | "Suspicious / inconclusive"
  | "No strong evidence found";

export type ProvenanceStatus =
  | "verified"
  | "ai_declared"
  | "not_present"
  | "unverified"
  | "unavailable";

export interface EvidenceChip {
  id: string;
  label: string;
  strength: "strong" | "moderate" | "weak";
  detail: string;
}

export interface DetectionSignals {
  provenanceStatus: ProvenanceStatus;
  provenanceSummary?: string;
  aiToolMetadataMatches: string[];
  metadataAnomalies: string[];
  qualityWarnings: string[];
  fileInsights: string[];
  forensicInsights: string[];
}

export interface DetectionScores {
  raw: number;
  calibrated: number;
  threshold: number;
  confidenceBand: "high" | "medium" | "low";
}

export interface DetectionResult {
  modality: DetectionModality;
  verdictLevel: VerdictLevel;
  verdictLabel: VerdictLabel;
  scores: DetectionScores;
  signals: DetectionSignals;
  evidenceChips: EvidenceChip[];
  recommendedActions: string[];
  warning: string;
  summary: string;
  modelPolicy: string;
}

export interface DetectionJob {
  id: string;
  createdAt: string;
  updatedAt: string;
  status: DetectionStatus;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  declaredModality: DetectionModality;
  reporterContext: string;
  feedbackCount: number;
  humanReviewRequested: boolean;
  reportRequested: boolean;
  result?: DetectionResult;
  error?: string;
}

export interface CreateDetectionInput {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  declaredModality: DetectionModality;
  reporterContext?: string;
}

export interface FeedbackInput {
  disposition: "false_positive" | "false_negative" | "unclear" | "helpful";
  notes?: string;
}

export interface ReportPacket {
  detectionId: string;
  createdAt: string;
  verdict: VerdictLabel;
  summary: string;
  evidenceChips: string[];
  suggestedChecklist: string[];
}
