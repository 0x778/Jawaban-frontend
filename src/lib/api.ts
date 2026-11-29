import type { FileAnalysisResponse, RewriteResponse } from "@/types";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "/jawaban";

const errorMessages: Record<string, string> = {
  unsupported_file_type: "الملفات المدعومة: PDF وDOCX وTXT وMD.",
  file_too_large: "الحد الأقصى لحجم الملف 5 ميجابايت.",
  file_unreadable: "تعذّر قراءة النص من الملف. قد يكون ملف PDF صورة ممسوحة ضوئيًا.",
  file_too_long: "النص المستخرج طويل جدًا لهذا الإصدار.",
  no_questions: "لم يُعثر على سؤال قابل للتحليل في الملف.",
  too_many_questions: "الحد الأقصى 10 أسئلة لكل ملف.",
  question_too_long: "يتجاوز أحد الأسئلة حد 1000 حرف.",
  model_timeout: "استغرق التحليل وقتًا طويلًا. حاول مرة أخرى.",
  model_rate_limited: "وصلت خدمة التحليل إلى حد الطلبات. حاول بعد قليل.",
  analysis_unavailable: "خدمة التحليل غير متاحة الآن. تحقق من تشغيل الخادم وحاول مجددًا.",
};

async function parseResponse<T>(response: Response): Promise<T> {
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const detail = data && typeof data === "object" && "detail" in data ? data.detail : null;
    const code = detail && typeof detail === "object" && "code" in detail ? detail.code : null;
    throw new Error(typeof code === "string" ? errorMessages[code] || "تعذّر إكمال الطلب." : "تعذّر الاتصال بخدمة التحليل.");
  }
  if (!data || typeof data !== "object") {
    throw new Error("وصل رد غير صالح من خدمة التحليل. حاول مرة أخرى.");
  }
  return data as T;
}

export async function analyzeFile(file: File): Promise<FileAnalysisResponse> {
  const form = new FormData();
  form.append("file", file);
  return parseResponse<FileAnalysisResponse>(await fetch(`${basePath}/api/analyze-file`, { method: "POST", body: form }));
}

export async function rewriteQuestion(problem: string, intendedMeaning: string): Promise<RewriteResponse> {
  return parseResponse<RewriteResponse>(await fetch(`${basePath}/api/rewrite`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ problem, intended_meaning: intendedMeaning }),
  }));
}
