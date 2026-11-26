export type FileType = "pdf" | "docx" | "txt" | "md";

export type AnalysisStatus = "clear" | "ambiguous" | "missing_information" | "unsupported" | "analysis_error";

export interface Interpretation {
  id: string;
  meaning: string;
  justification: string;
  answer: string | null;
  unit: string | null;
  option_quote?: string | null;
}

export interface BackendAnalysis {
  status: AnalysisStatus;
  ambiguous_phrase: string | null;
  ambiguity_source?: "question" | "answer_options" | null;
  interpretations: Interpretation[];
  missing_fact: string | null;
  clarification_question: string | null;
  explanation: string;
}

export interface FileAnalysisResponse {
  filename: string;
  total_questions: number;
  clear_questions: number;
  review_questions: number;
  failed_questions: number;
  questions: { number: number; problem: string; analysis: BackendAnalysis | null; error_code: "model_timeout" | "model_rate_limited" | "analysis_unavailable" | null }[];
}

export interface RewriteResponse {
  rewritten_problem: string;
  analysis: BackendAnalysis;
}

export interface FileMetadata {
  name: string;
  size: string;
  type: FileType;
}

export interface QuestionItem {
  id: number | string;
  problemType: string;
  originalQuestion: {
    text: string;
    options?: string[];
  };
  problemReason: string;
  analysis: BackendAnalysis;
  improvedQuestion?: {
    text: string;
    options?: string[];
    suggestedAnswer?: string;
  };
  rewriteAnalysis?: BackendAnalysis;
}

export interface AnalysisStats {
  totalQuestions: number;
  soundQuestions: number;
  reviewQuestions: number;
  failedQuestions: number;
}

export interface AnalysisResult {
  fileInfo: FileMetadata;
  clarityScore: number;
  stats: AnalysisStats;
  questions: QuestionItem[];
}
