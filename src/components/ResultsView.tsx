"use client";

import React, { useState } from "react";
import {
  FileText,
  CheckCircle2,
  AlertTriangle,
  Pencil,
  Info,
  Download,
  Upload,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  FileSpreadsheet,
  Image as ImageIcon,
  File as FileGenericIcon,
} from "lucide-react";
import { AnalysisResult, QuestionItem } from "@/types";
import { Logo } from "@/components/Logo";
import { ScoreGauge } from "@/components/ScoreGauge";
import { TopWaves } from "@/components/TopWaves";
import { BottomWaves } from "@/components/BottomWaves";

interface ResultsViewProps {
  result: AnalysisResult;
  onNewFile: () => void;
  onDownloadReport?: () => void;
  onRewrite: (id: string | number, problem: string, intendedMeaning: string) => Promise<void>;
  rewritingId: string | number | null;
  rewriteError: { id: string | number; message: string } | null;
}

export function ResultsView({
  result,
  onNewFile,
  onDownloadReport,
  onRewrite,
  rewritingId,
  rewriteError,
}: ResultsViewProps) {
  const [expandedQuestionId, setExpandedQuestionId] = useState<
    string | number | null
  >(null);
  const [copiedId, setCopiedId] = useState<string | number | null>(null);
  const [selectedMeanings, setSelectedMeanings] = useState<Record<string, string>>({});
  const [missingAnswers, setMissingAnswers] = useState<Record<string, string>>({});

  const toggleQuestion = (id: string | number) => {
    setExpandedQuestionId((prev) => (prev === id ? null : id));
  };

  const handleCopyImproved = (q: QuestionItem) => {
    if (!q.improvedQuestion) return;
    let textToCopy = q.improvedQuestion.text;
    if (q.improvedQuestion.options && q.improvedQuestion.options.length > 0) {
      textToCopy += "\n" + q.improvedQuestion.options.join("\n");
    }
    if (q.improvedQuestion.suggestedAnswer) {
      textToCopy += `\nالإجابة المقترحة: ${q.improvedQuestion.suggestedAnswer}`;
    }

    navigator.clipboard.writeText(textToCopy);
    setCopiedId(q.id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const getProblemBadgeStyle = (problemType: string) => {
    const trimmed = problemType.trim();
    if (
      trimmed.includes("تعدد الإجابات") ||
      trimmed.includes("خيارات متضاربة") ||
      trimmed.includes("متضاربة")
    ) {
      return "bg-[#FFD7D3] text-[#B91C1C] border border-red-200/60";
    }
    if (
      trimmed.includes("صياغة غامضة") ||
      trimmed.includes("تعريف غير دقيق") ||
      trimmed.includes("غامض")
    ) {
      return "bg-[#FFE9C9] text-[#B45309] border border-amber-200/60";
    }
    if (trimmed.includes("نقص") || trimmed.includes("معطيات")) {
      return "bg-[#EBD5FF] text-[#7E22CE] border border-purple-200/60";
    }
    return "bg-[#E0F2FE] text-[#0369A1] border border-sky-200/60";
  };

  const renderFileIcon = (filename: string) => {
    const lower = filename.toLowerCase();
    if (lower.endsWith(".pdf")) {
      return (
        <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex flex-col items-center justify-center font-bold text-[10px] shadow-sm">
          <span>PDF</span>
        </div>
      );
    }
    if (lower.endsWith(".doc") || lower.endsWith(".docx")) {
      return (
        <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex flex-col items-center justify-center font-bold text-base shadow-sm">
          <span>W</span>
        </div>
      );
    }
    if (lower.endsWith(".xls") || lower.endsWith(".xlsx")) {
      return (
        <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
          <FileSpreadsheet className="w-6 h-6 text-white" />
        </div>
      );
    }
    if (lower.endsWith(".png") || lower.endsWith(".jpg") || lower.endsWith(".jpeg")) {
      return (
        <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-sm">
          <ImageIcon className="w-6 h-6 text-white" />
        </div>
      );
    }
    return (
      <div className="w-12 h-12 rounded-xl bg-[#00B8BE] text-white flex items-center justify-center shadow-sm">
        <FileGenericIcon className="w-6 h-6 text-white" />
      </div>
    );
  };

  return (
    <div className="min-h-screen relative bg-[#E7F5FC]/60 text-[#073451] flex flex-col justify-between overflow-x-hidden pb-8 sm:pb-12">
      {/* Top Waves Background (Compact variant) */}
      <TopWaves variant="compact" />

      {/* Header Bar */}
      <header className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-3 sm:pt-5 pb-1 sm:pb-2 flex items-center justify-between">
        {/* Right side: Logo (compact variant) */}
        <Logo variant="compact" />

        {/* Left side: Button 'تحليل ملف جديد' */}
        <button
          type="button"
          onClick={onNewFile}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border-2 border-white/80 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold backdrop-blur-xs transition-all shadow-sm cursor-pointer active:scale-95"
        >
          <span>تحليل ملف جديد</span>
          <Upload className="w-4 h-4 stroke-[2.4]" />
        </button>
      </header>

      {/* Main Content Card Container */}
      <main className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 my-2 sm:my-3 flex-1">
        <div className="w-full bg-white rounded-3xl sm:rounded-[36px] p-5 sm:p-7 lg:p-8 shadow-[0_12px_45px_rgba(3,75,101,0.06)] border border-cyan-100/70 flex flex-col space-y-4 sm:space-y-6">
          
          {/* Row 1: Title on the Right with 3-bar cyan icon */}
          <div className="flex items-center justify-start gap-2.5 pb-0.5">
            <h1 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#073451] tracking-tight">
              نتائج تحليل الملف
            </h1>
            <div className="w-8 h-8 rounded-lg bg-[#E7F5FC] text-[#00B8BE] flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="M18 20V10" />
                <path d="M12 20V4" />
                <path d="M6 20v-6" />
              </svg>
            </div>
          </div>

          {/* Row 2: Summary Section - File Info Card (Right in RTL) + Divider + Score Gauge (Left in RTL) */}
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-4 sm:gap-6 bg-[#F8FDFF] p-3.5 sm:p-4 rounded-2xl border border-cyan-100/60">
            {/* Right side in RTL: File Info Box */}
            <div className="bg-[#E7F5FC] rounded-xl sm:rounded-2xl p-3.5 sm:p-4 flex items-center gap-4 shadow-2xs border border-cyan-100/80 flex-1 max-w-xl">
              <div className="flex-shrink-0">
                {renderFileIcon(result.fileInfo.name)}
              </div>
              <div className="text-right flex-1 min-w-0">
                <p
                  className="font-bold text-[#073451] text-base sm:text-lg truncate"
                  title={result.fileInfo.name}
                >
                  {result.fileInfo.name}
                </p>
                <p
                  className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5"
                  dir="ltr"
                  style={{ textAlign: "right" }}
                >
                  {result.fileInfo.size}
                </p>
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="hidden lg:block w-px h-24 bg-slate-200" />

            {/* Left side in RTL: Circular Clarity Score Gauge (Balanced ~135px) */}
            <div className="flex items-center gap-4 px-2">
              <ScoreGauge score={result.clarityScore} size={135} />
            </div>
          </div>

          {/* Row 3: Three Compact Stat Cards (Icons on RIGHT, Text on LEFT) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
            {/* Card 1 (Right): إجمالي الأسئلة */}
            <div className="bg-[#E7F5FC] rounded-2xl p-4 sm:p-5 flex items-center justify-between shadow-2xs border border-cyan-100/80">
              <div className="w-12 h-12 rounded-xl bg-white/90 text-[#00B8BE] flex items-center justify-center shadow-xs">
                <FileText className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div className="text-left">
                <span className="text-xs sm:text-sm font-bold text-[#073451]/80 block">
                  إجمالي الأسئلة
                </span>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#073451] mt-0.5 leading-none">
                  {result.stats.totalQuestions}
                </p>
              </div>
            </div>

            {/* Card 2 (Center): أسئلة سليمة */}
            <div className="bg-[#E8F8F0] rounded-2xl p-4 sm:p-5 flex items-center justify-between shadow-2xs border border-emerald-100/80">
              <div className="w-12 h-12 rounded-xl bg-white/90 text-[#16A34A] flex items-center justify-center shadow-xs">
                <CheckCircle2 className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div className="text-left">
                <span className="text-xs sm:text-sm font-bold text-[#073451]/80 block">
                  أسئلة سليمة
                </span>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#073451] mt-0.5 leading-none">
                  {result.stats.soundQuestions}
                </p>
              </div>
            </div>

            {/* Card 3 (Left): تحتاج مراجعة */}
            <div className="bg-[#FEF6E6] rounded-2xl p-4 sm:p-5 flex items-center justify-between shadow-2xs border border-amber-100/80">
              <div className="w-12 h-12 rounded-xl bg-white/90 text-[#F59E0B] flex items-center justify-center shadow-xs">
                <AlertTriangle className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div className="text-left">
                <span className="text-xs sm:text-sm font-bold text-[#073451]/80 block">
                  تحتاج مراجعة
                </span>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#073451] mt-0.5 leading-none">
                  {result.stats.reviewQuestions}
                </p>
              </div>
            </div>
          </div>

          {result.stats.failedQuestions > 0 && (
            <p role="status" className="rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">
              تعذّر تحليل {result.stats.failedQuestions} من الأسئلة. نسبة الوضوح مبنية على الأسئلة التي اكتمل تحليلها فقط.
            </p>
          )}

          {/* Row 4: Table of Questions Needing Review (Starts higher up) */}
          <div className="w-full overflow-hidden rounded-2xl border border-slate-200/90 shadow-2xs">
            {/* Table Header */}
            <div className="grid grid-cols-12 bg-[#E7F5FC] px-5 sm:px-6 py-3 text-[#073451] font-bold text-xs sm:text-sm border-b border-slate-200 select-none">
              <div className="col-span-3 text-right">رقم السؤال</div>
              <div className="col-span-5 text-center">نوع المشكلة</div>
              <div className="col-span-4 text-left">الإجراء</div>
            </div>

            {/* Table Rows */}
            {result.questions && result.questions.length > 0 ? (
              <div className="divide-y divide-slate-100 bg-white">
                {result.questions.map((q) => {
                  const isExpanded = expandedQuestionId === q.id;

                  return (
                    <div key={q.id} className="transition-colors">
                      {/* Main Question Row */}
                      <div className="grid grid-cols-12 items-center px-5 sm:px-6 py-3 sm:py-3.5 hover:bg-slate-50/80 transition-colors">
                        {/* Column 1 (Right): رقم السؤال */}
                        <div className="col-span-3 text-right">
                          <span className="inline-flex items-center justify-center min-w-[38px] px-3 py-1 rounded-full bg-[#DCEEF6] text-[#073451] font-bold text-xs sm:text-sm">
                            {q.id}
                          </span>
                        </div>

                        {/* Column 2 (Center): نوع المشكلة */}
                        <div className="col-span-5 text-center">
                          <span
                            className={`inline-block px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-2xs ${getProblemBadgeStyle(
                              q.problemType
                            )}`}
                          >
                            {q.problemType}
                          </span>
                        </div>

                        {/* Column 3 (Left): الإجراء */}
                        <div className="col-span-4 text-left flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => toggleQuestion(q.id)}
                            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all shadow-2xs cursor-pointer ${
                              isExpanded
                                ? "bg-gradient-to-r from-[#00B8BE] to-[#034B65] text-white"
                                : "border border-[#00B8BE] text-[#073451] bg-white hover:bg-[#E7F5FC]"
                            }`}
                          >
                            {isExpanded ? (
                              <span>إخفاء التعديل</span>
                            ) : (
                              <>
                            <span>عرض التفاصيل</span>
                                <Pencil className="w-3.5 h-3.5 text-[#00B8BE]" />
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleQuestion(q.id)}
                            className="p-1 text-slate-500 hover:text-[#00B8BE] transition-colors"
                            aria-label={isExpanded ? "طي التفاصيل" : "توسيع تفاصيل السؤال"}
                          >
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4 text-[#00B8BE] stroke-[2.5]" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-slate-500 stroke-[2.5]" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Expanded Question Details Row */}
                      {isExpanded && (
                        <div className="px-4 sm:px-6 py-4 bg-[#F8FDFF] border-t border-b border-[#00B8BE]/30">
                          <div className="rounded-2xl border border-[#00B8BE]/40 bg-white p-4 sm:p-5 shadow-xs">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                              {/* Section 1 (Right): السؤال الأصلي (~34%) */}
                              <div className="lg:col-span-4 bg-[#EFF4FA] rounded-xl p-4 flex flex-col justify-between text-right border border-slate-200/50">
                                <div>
                                  <div className="flex items-center gap-2 mb-2 text-[#073451] font-bold text-sm sm:text-base">
                                    <FileText className="w-4 h-4 text-[#00B8BE]" />
                                    <span>السؤال الأصلي</span>
                                  </div>
                                  <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed whitespace-pre-wrap">
                                    {q.originalQuestion.text}
                                  </p>

                                  {q.originalQuestion.options &&
                                    q.originalQuestion.options.length > 0 && (
                                      <div className="mt-3 space-y-1.5 text-xs sm:text-sm text-slate-700 text-right">
                                        {q.originalQuestion.options.map((opt, idx) => (
                                          <p key={idx} className="leading-snug text-right">
                                            {opt}
                                          </p>
                                        ))}
                                      </div>
                                    )}
                                </div>
                              </div>

                              {/* Section 2 (Middle): سبب المشكلة (~25%) */}
                              <div className="lg:col-span-3 bg-[#F4F7FC] rounded-xl p-4 flex flex-col text-right border border-slate-200/50">
                                <div className="flex items-center gap-2 mb-2 text-[#073451] font-bold text-sm sm:text-base">
                                  <Info className="w-4 h-4 text-[#00B8BE]" />
                                  <span>سبب المشكلة</span>
                                </div>
                                <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed whitespace-pre-wrap">
                                  {q.problemReason}
                                </p>
                                {q.analysis.ambiguous_phrase && (
                                  <p className="mt-3 text-xs sm:text-sm font-semibold text-amber-900">
                                    {q.analysis.ambiguity_source === "answer_options" ? "اللبس في خيارات الإجابة" : "موضع اللبس"}: «{q.analysis.ambiguous_phrase}»
                                  </p>
                                )}
                              </div>

                              {/* The teacher supplies the intended reading before requesting a rewrite. */}
                              <div className="lg:col-span-5 bg-[#E8F8F0] rounded-xl p-4 flex flex-col gap-3 text-right border border-emerald-200/50">
                                <div className="flex items-center gap-2 text-[#073451] font-bold text-sm sm:text-base">
                                  <Pencil className="w-4 h-4 text-[#00B8BE]" />
                                  <span>تحديد المعنى وإعادة الصياغة</span>
                                </div>

                                {q.analysis.status === "ambiguous" && (
                                  <fieldset className="space-y-2">
                                    <legend className="text-sm font-semibold text-[#073451] mb-2">اختر المعنى الذي قصدته</legend>
                                    {q.analysis.interpretations.map((reading) => (
                                      <label key={reading.id} className="flex gap-2.5 rounded-xl bg-white border border-emerald-200 p-3 cursor-pointer focus-within:ring-2 focus-within:ring-[#00B8BE]">
                                        <input
                                          type="radio"
                                          name={`meaning-${q.id}`}
                                          value={reading.meaning}
                                          checked={selectedMeanings[String(q.id)] === reading.meaning}
                                          onChange={() => setSelectedMeanings((previous) => ({ ...previous, [String(q.id)]: reading.meaning }))}
                                          className="mt-1 accent-[#007D88]"
                                        />
                                        <span className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                                          <strong className="block text-[#073451]">{reading.meaning}</strong>
                                          <span className="block">{reading.justification}</span>
                                          {reading.option_quote && <span className="block font-semibold mt-1">الخيار: {reading.option_quote}</span>}
                                          {reading.answer && <span className="block font-semibold mt-1">الإجابة: {reading.answer}{reading.unit ? ` ${reading.unit}` : ""}</span>}
                                        </span>
                                      </label>
                                    ))}
                                  </fieldset>
                                )}

                                {q.analysis.status === "missing_information" && (
                                  <label className="block text-sm font-semibold text-[#073451]">
                                    {q.analysis.clarification_question || "ما المعلومة الناقصة؟"}
                                    <input
                                      type="text"
                                      value={missingAnswers[String(q.id)] || ""}
                                      onChange={(event) => setMissingAnswers((previous) => ({ ...previous, [String(q.id)]: event.target.value }))}
                                      maxLength={500}
                                      placeholder="اكتب الحقيقة الناقصة صراحة، مثل: ثمن الدفتر ٣ ريالات"
                                      className="mt-2 w-full rounded-xl border border-emerald-300 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#00B8BE]"
                                    />
                                  </label>
                                )}

                                {q.analysis.status === "unsupported" || q.analysis.status === "analysis_error" ? (
                                  <p className="text-sm text-slate-700">{q.analysis.status === "analysis_error" ? "أعد رفع الملف للمحاولة مجددًا." : "يحتاج هذا السؤال إلى مراجعة نصه قبل إعادة صياغته."}</p>
                                ) : (
                                  <button
                                    type="button"
                                    disabled={rewritingId === q.id || !(q.analysis.status === "ambiguous" ? selectedMeanings[String(q.id)] : missingAnswers[String(q.id)]?.trim())}
                                    onClick={() => onRewrite(q.id, q.originalQuestion.text, q.analysis.status === "ambiguous" ? selectedMeanings[String(q.id)] : missingAnswers[String(q.id)].trim())}
                                    className="min-h-11 rounded-xl bg-[#007D88] px-4 py-2 text-sm font-bold text-white hover:bg-[#034B65] disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007D88]"
                                  >
                                    {rewritingId === q.id ? "جاري إعادة الصياغة والتحليل..." : "أعد الصياغة وحلّلها مجددًا"}
                                  </button>
                                )}

                                {rewriteError?.id === q.id && <p role="alert" className="text-sm font-semibold text-red-700">{rewriteError.message}</p>}

                                {q.improvedQuestion && (
                                  <div className="mt-1 rounded-xl border border-emerald-300 bg-white p-3 space-y-2">
                                    <div className="flex items-center justify-between gap-2">
                                      <strong className="text-sm text-[#073451]">النص بعد إعادة الصياغة</strong>
                                      <button type="button" onClick={() => handleCopyImproved(q)} aria-label="نسخ السؤال المعاد صياغته" className="p-2 rounded-lg text-[#007D88] hover:bg-emerald-50">
                                        {copiedId === q.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                      </button>
                                    </div>
                                    <p className="text-sm text-slate-800 whitespace-pre-wrap">{q.improvedQuestion.text}</p>
                                    {q.rewriteAnalysis && (
                                      <p className={`text-sm font-semibold ${q.rewriteAnalysis.status === "clear" ? "text-emerald-700" : "text-amber-800"}`}>
                                        نتيجة إعادة التحليل: {q.rewriteAnalysis.status === "clear" ? "واضح" : q.rewriteAnalysis.status === "ambiguous" ? "ما زال ملتبسًا" : q.rewriteAnalysis.status === "missing_information" ? "ما زالت معلومة ناقصة" : "تعذّر التحليل"}
                                      </p>
                                    )}
                                    {q.improvedQuestion.suggestedAnswer && <p className="text-sm font-semibold text-emerald-700">الإجابة: {q.improvedQuestion.suggestedAnswer}</p>}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-8 text-center text-slate-500 text-sm font-medium">
                لا توجد أسئلة تحتاج إلى مراجعة
              </div>
            )}
          </div>

          {/* The browser print dialog can save the report as PDF. */}
          <div className="flex justify-center pt-2 pb-1">
            <button
              type="button"
              onClick={onDownloadReport}
              className="inline-flex items-center justify-center gap-2.5 w-full max-w-[480px] h-[52px] sm:h-[56px] rounded-full bg-gradient-to-r from-[#00B8BE] via-[#02979E] to-[#034B65] text-white font-bold text-base sm:text-lg shadow-md hover:shadow-lg hover:shadow-cyan-500/25 active:scale-[0.99] transition-all cursor-pointer"
            >
              <span>طباعة التقرير أو حفظه PDF</span>
              <Download className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </main>

      {/* Bottom Waves Background */}
      <BottomWaves />
    </div>
  );
}
