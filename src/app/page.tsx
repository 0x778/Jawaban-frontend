"use client";

import React, { useState } from "react";
import { HelpCircle } from "lucide-react";
import { Logo } from "@/components/Logo";
import { TopWaves } from "@/components/TopWaves";
import { BottomWaves } from "@/components/BottomWaves";
import { Illustration } from "@/components/Illustration";
import { UploadCard } from "@/components/UploadCard";
import { ResultsView } from "@/components/ResultsView";
import { startJawabanTour } from "@/components/TourGuide";
import { AnalysisResult } from "@/types";
import { analyzeFile, rewriteQuestion } from "@/lib/api";

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(
    null
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [rewritingId, setRewritingId] = useState<string | number | null>(null);
  const [rewriteError, setRewriteError] = useState<{ id: string | number; message: string } | null>(null);

  const handleAnalyze = async (file: File) => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    try {
      const response = await analyzeFile(file);
      const reviewQuestions = response.questions.filter((question) => question.analysis?.status !== "clear");
      const failedQuestions = response.failed_questions ?? 0;
      const analyzedQuestions = response.total_questions - failedQuestions;
      const problemLabels = {
        ambiguous: "صياغة غامضة",
        missing_information: "نقص معلومات",
        unsupported: "تعذّر تحليل السؤال",
      };
      setAnalysisResult({
        fileInfo: {
          name: response.filename || file.name,
          size: `${(file.size / 1024).toFixed(1)} كيلوبايت`,
          type: file.name.split(".").pop()?.toLowerCase() as "pdf" | "docx" | "txt" | "md",
        },
        clarityScore: analyzedQuestions ? Math.round((response.clear_questions / analyzedQuestions) * 100) : 0,
        stats: {
          totalQuestions: response.total_questions,
          soundQuestions: response.clear_questions,
          reviewQuestions: response.review_questions,
          failedQuestions,
        },
        questions: reviewQuestions.map((question) => {
          const failed = !question.analysis;
          const analysis = question.analysis ?? {
            status: "analysis_error" as const, ambiguous_phrase: null, ambiguity_source: null,
            interpretations: [], missing_fact: null, clarification_question: null,
            explanation: question.error_code === "model_timeout"
              ? "استغرق تحليل هذا السؤال وقتًا طويلًا. أعد رفع الملف للمحاولة مجددًا."
              : question.error_code === "model_rate_limited"
                ? "بلغت خدمة التحليل حد الطلبات. أعد المحاولة بعد قليل."
                : "تعذّر تحليل هذا السؤال الآن. أعد المحاولة لاحقًا.",
          };
          return {
          id: question.number,
          problemType: failed ? "تعذّر تحليل السؤال" : analysis.ambiguity_source === "answer_options"
            ? "خيارات متضاربة"
            : problemLabels[analysis.status as keyof typeof problemLabels],
          originalQuestion: { text: question.problem },
          problemReason: [analysis.explanation, analysis.missing_fact, analysis.clarification_question].filter(Boolean).join("\n"),
          analysis,
        };
        }),
      });
    } catch (error) {
      setAnalysisError(error instanceof Error ? error.message : "تعذّر تحليل الملف. حاول مرة أخرى.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleNewFile = () => {
    setAnalysisResult(null);
    setAnalysisError(null);
    setRewriteError(null);
  };

  const handleDownloadReport = () => {
    window.print();
  };

  const handleRewrite = async (id: string | number, problem: string, intendedMeaning: string) => {
    setRewritingId(id);
    setRewriteError(null);
    try {
      const response = await rewriteQuestion(problem, intendedMeaning);
      setAnalysisResult((previous) => previous && ({
        ...previous,
        questions: previous.questions.map((question) => question.id === id ? {
          ...question,
          improvedQuestion: {
            text: response.rewritten_problem,
            suggestedAnswer: response.analysis.interpretations[0]?.answer || undefined,
          },
          rewriteAnalysis: response.analysis,
        } : question),
      }));
    } catch (error) {
      setRewriteError({ id, message: error instanceof Error ? error.message : "تعذّرت إعادة الصياغة." });
    } finally {
      setRewritingId(null);
    }
  };

  if (analysisResult) {
    return (
      <ResultsView
        result={analysisResult}
        onNewFile={handleNewFile}
        onDownloadReport={handleDownloadReport}
        onRewrite={handleRewrite}
        rewritingId={rewritingId}
        rewriteError={rewriteError}
      />
    );
  }

  return (
    <div className="min-h-screen relative bg-[#E7F5FC]/60 text-[#073451] flex flex-col justify-between overflow-x-hidden pb-1 sm:pb-2">
      {/* Top Background Waves (Hero variant) */}
      <TopWaves variant="hero" />

      {/* Header Bar (Compact vertical padding) */}
      <header className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-4 sm:pt-6 pb-1 sm:pb-2 flex items-center justify-between">
        <div id="tour-logo">
          <Logo variant="hero" />
        </div>
        <button
          id="tour-guide-btn"
          type="button"
          onClick={startJawabanTour}
          className="flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white backdrop-blur-md text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer active:scale-95"
        >
          <HelpCircle className="w-4 h-4 text-[#00E5FF]" />
          <span>دليل الاستخدام والحدود</span>
        </button>
      </header>

      {/* Main Content Area: Vertically balanced for 600px - 768px viewports */}
      <main className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 my-auto py-2 sm:py-4 flex-1 flex items-center justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 items-center">
          {/* Right Column: Upload Card (~65% width) */}
          <div className="lg:col-span-8 flex justify-center order-1 lg:order-1">
            <UploadCard onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} analysisError={analysisError} />
          </div>

          {/* Left Column: Custom Illustration (~28% width, centered vertically with card) */}
          <div className="lg:col-span-4 flex items-center justify-center order-2 lg:order-2">
            <Illustration />
          </div>
        </div>
      </main>

      {/* Bottom Background Waves (Confined to corner) */}
      <BottomWaves />
    </div>
  );
}
