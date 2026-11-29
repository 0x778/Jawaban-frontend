"use client";

import React, { useState, useRef, useEffect, DragEvent, ChangeEvent } from "react";
import {
  Search,
  X,
  Loader2,
  FileText,
  Image as ImageIcon,
  FileSpreadsheet,
  FileArchive,
  FileCode,
  File as FileGenericIcon,
  Eye,
  Download,
} from "lucide-react";
import { startJawabanTour } from "@/components/TourGuide";

interface UploadCardProps {
  onAnalyze?: (file: File) => Promise<void>;
  isAnalyzing?: boolean;
  analysisError?: string | null;
}

const downloadButtonClass =
  "flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#00B8BE] px-4 text-center text-sm font-bold text-[#007D88] hover:bg-[#E7F5FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007D88]";

export function UploadCard({ onAnalyze, isAnalyzing = false, analysisError }: UploadCardProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [textPreview, setTextPreview] = useState<string | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 بايت";
    const k = 1024;
    const sizes = ["بايت", "كيلوبايت", "ميجابايت", "جيجابايت"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    const formatted = parseFloat((bytes / Math.pow(k, i)).toFixed(1));
    return `${formatted} ${sizes[i]}`;
  };

  const getFileExtension = (filename: string): string => {
    const lastDot = filename.lastIndexOf(".");
    return lastDot !== -1 ? filename.slice(lastDot + 1).toUpperCase() : "FILE";
  };

  const validateAndSetFile = (file: File | undefined) => {
    setErrorMessage(null);
    setTextPreview(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }

    if (!file) return;

    if (file.size === 0) {
      setErrorMessage("الملف المختار فارغ. يُرجى اختيار ملف صالح.");
      setSelectedFile(null);
      return;
    }

    const extension = file.name.split(".").pop()?.toLowerCase();
    if (!extension || !["pdf", "docx", "txt", "md"].includes(extension)) {
      setErrorMessage("الملفات المدعومة: PDF وDOCX وTXT وMD.");
      setSelectedFile(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage("الحد الأقصى لحجم الملف 5 ميجابايت.");
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);

    // Prepare local safe preview
    if (file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else if (file.type === "application/pdf") {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else if (
      file.type.startsWith("text/") ||
      file.name.endsWith(".txt") ||
      file.name.endsWith(".json") ||
      file.name.endsWith(".md")
    ) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setTextPreview(text.slice(0, 800));
      };
      reader.readAsText(file.slice(0, 4096));
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const handleRemoveFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    setSelectedFile(null);
    setTextPreview(null);
    setErrorMessage(null);
    setShowPreviewModal(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleTriggerBrowse = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleAnalyzeClick = () => {
    if (selectedFile && onAnalyze && !isAnalyzing) {
      onAnalyze(selectedFile);
    }
  };

  const renderFileTypeBadge = (filename: string) => {
    const ext = getFileExtension(filename).toLowerCase();

    if (ext === "pdf") {
      return (
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-red-600 text-white flex flex-col items-center justify-center font-bold text-[10px] shadow-sm">
          <span>PDF</span>
        </div>
      );
    }
    if (ext === "doc" || ext === "docx") {
      return (
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-blue-600 text-white flex flex-col items-center justify-center font-bold text-sm shadow-sm">
          <span>W</span>
        </div>
      );
    }
    if (ext === "xls" || ext === "xlsx" || ext === "csv") {
      return (
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
          <FileSpreadsheet className="w-6 h-6 text-white" />
        </div>
      );
    }
    if (ext === "png" || ext === "jpg" || ext === "jpeg" || ext === "webp" || ext === "gif") {
      return (
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-sm overflow-hidden">
          {previewUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
          ) : (
            <ImageIcon className="w-6 h-6 text-white" />
          )}
        </div>
      );
    }
    if (ext === "zip" || ext === "rar" || ext === "7z") {
      return (
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-sm">
          <FileArchive className="w-6 h-6 text-white" />
        </div>
      );
    }
    if (ext === "txt" || ext === "md") {
      return (
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-slate-700 text-white flex items-center justify-center shadow-sm">
          <FileText className="w-6 h-6 text-white" />
        </div>
      );
    }
    if (ext === "js" || ext === "ts" || ext === "html" || ext === "css") {
      return (
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
          <FileCode className="w-6 h-6 text-white" />
        </div>
      );
    }

    return (
      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#00B8BE] text-white flex flex-col items-center justify-center shadow-sm">
        <FileGenericIcon className="w-5 h-5 text-white" />
        <span className="text-[9px] font-bold uppercase">{ext.slice(0, 4)}</span>
      </div>
    );
  };

  return (
    <div className="w-full bg-white rounded-3xl sm:rounded-[32px] p-5 sm:p-6 lg:p-7 shadow-[0_12px_40px_rgba(3,75,101,0.07)] border border-cyan-100/60 flex flex-col justify-between">
      {/* Match the file types supported by the backend extractor. */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,.txt,.md"
        onChange={handleFileChange}
        className="hidden"
        aria-label="اختر ملف الاختبار"
      />

      {/* Top Header of the Card (Tightened vertically) */}
      <div className="flex flex-col items-center text-center mb-3 sm:mb-4">
        {/* Cyan Cloud Upload Icon */}
        <div className="w-11 h-11 sm:w-13 sm:h-13 flex items-center justify-center text-[#00B8BE] mb-1">
          <svg
            viewBox="0 0 74 74"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="M52 56H56C63.732 56 70 49.732 70 42C70 34.52 64.15 28.4 56.709 28.028C55.147 17.428 46.045 9.333 35 9.333C23.177 9.333 13.436 18.571 12.411 30.174C5.48 31.783 0 38.016 0 45.5C0 53.876 6.79 60.667 15.167 60.667H24"
              stroke="#00B8BE"
              strokeWidth="4.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M37 32V60M37 32L26 43M37 32L48 43"
              stroke="#00B8BE"
              strokeWidth="5.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Clean Bold Navy Title */}
        <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-[#073451] tracking-tight">
          رفع ملف الاختبار
        </h2>
      </div>

      {/* Dashed Dropzone Area (Proportional height for 600-768px viewports) */}
      <div
        id="tour-upload-dropzone"
        onClick={handleTriggerBrowse}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleTriggerBrowse();
          }
        }}
        className={`w-full min-h-[160px] sm:min-h-[180px] lg:min-h-[195px] rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center p-4 sm:p-5 text-center select-none ${
          isDragOver
            ? "border-[#007D88] bg-[#DFF4FB] scale-[1.005]"
            : "border-[#00B8BE] bg-[#E7F5FC] hover:bg-[#DDF1FB]"
        }`}
      >
        {selectedFile ? (
          /* File Selected Preview State */
          <div className="flex flex-col items-center justify-center gap-2.5 w-full max-w-lg">
            <div className="relative flex items-center justify-between p-3.5 sm:p-4 bg-white rounded-xl shadow-xs border border-cyan-100 w-full">
              {/* File Icon Badge */}
              <div className="flex-shrink-0 ml-3">
                {renderFileTypeBadge(selectedFile.name)}
              </div>

              {/* File Information */}
              <div className="flex-1 text-right min-w-0">
                <p
                  className="font-bold text-[#073451] text-sm sm:text-base lg:text-lg truncate"
                  title={selectedFile.name}
                >
                  {selectedFile.name}
                </p>
                <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500 font-medium">
                  <span dir="ltr">{formatFileSize(selectedFile.size)}</span>
                  <span>•</span>
                  <span className="uppercase font-semibold text-[#007D88]">
                    {getFileExtension(selectedFile.name)}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="mr-2 flex items-center gap-1.5">
                {(previewUrl || textPreview) && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowPreviewModal(true);
                    }}
                    title="معاينة الملف"
                    aria-label="معاينة الملف"
                    className="p-1.5 rounded-full text-slate-600 hover:text-[#00B8BE] hover:bg-[#E7F5FC] transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleRemoveFile}
                  title="إزالة الملف"
                  aria-label="إزالة الملف المختار"
                  className="p-1.5 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <p className="text-xs text-[#007D88] font-bold">
              انقر أو اسحب ملفاً جديداً لاستبداله
            </p>
          </div>
        ) : (
          /* Empty / Default Dropzone State */
          <div className="flex flex-col items-center justify-center space-y-2">
            {/* Center Cloud Icon */}
            <div className="w-11 h-11 sm:w-13 sm:h-13 flex items-center justify-center text-[#00B8BE]">
              <svg
                viewBox="0 0 74 74"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <path
                  d="M52 56H56C63.732 56 70 49.732 70 42C70 34.52 64.15 28.4 56.709 28.028C55.147 17.428 46.045 9.333 35 9.333C23.177 9.333 13.436 18.571 12.411 30.174C5.48 31.783 0 38.016 0 45.5C0 53.876 6.79 60.667 15.167 60.667H24"
                  stroke="#00B8BE"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M37 32V60M37 32L26 43M37 32L48 43"
                  stroke="#00B8BE"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Prompt text */}
            <p className="text-base sm:text-lg lg:text-xl font-bold text-[#073451]">
              اسحب الملف هنا أو اختره من جهازك
            </p>

            {/* Supported upload formats and limit */}
            <p className="text-xs sm:text-sm text-[#034B65] font-semibold">
              PDF أو DOCX أو TXT أو MD، حتى 5 ميجابايت
            </p>

            {/* Inline validation error message */}
            {errorMessage && (
              <div className="mt-1 text-xs font-bold text-red-600 bg-red-50 border border-red-200 px-3 py-1 rounded-lg">
                {errorMessage}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Action Button: تحليل الملف (Tightened height for laptop viewports) */}
      <div className="mt-4 sm:mt-5">
        {analysisError && (
          <p role="alert" className="mb-3 text-sm font-bold text-red-700 bg-red-50 border border-red-200 px-4 py-2 rounded-xl">
            {analysisError}
          </p>
        )}
        <div id="tour-analyze-btn">
          <button
            type="button"
            onClick={handleAnalyzeClick}
            disabled={!selectedFile || isAnalyzing}
            className={`w-full h-[52px] sm:h-[58px] lg:h-[62px] px-6 rounded-full font-bold text-base sm:text-lg lg:text-xl text-white flex items-center justify-center gap-2.5 shadow-md transition-all ${
              !selectedFile || isAnalyzing
                ? "opacity-60 cursor-not-allowed bg-gradient-to-r from-[#00B8BE] via-[#02979E] to-[#034B65]"
                : "bg-gradient-to-r from-[#00B8BE] via-[#02979E] to-[#034B65] hover:shadow-lg hover:shadow-cyan-500/25 active:scale-[0.99] cursor-pointer"
            }`}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>جاري التحليل...</span>
              </>
            ) : (
              <>
                <span>تحليل الملف</span>
                <Search className="w-5 h-5 stroke-[2.5]" />
              </>
            )}
          </button>
        </div>
        <div id="tour-templates" className="mt-3 grid gap-2 sm:grid-cols-2">
          <a
            href={`${process.env.NEXT_PUBLIC_BASE_PATH || "/jawaban"}/jawaban-question-template.docx`}
            download="نموذج-أسئلة-جوابان.docx"
            className={downloadButtonClass}
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>تحميل نموذج الأسئلة</span>
          </a>
          <a
            href={`${process.env.NEXT_PUBLIC_BASE_PATH || "/jawaban"}/jawaban-template-test.docx`}
            download="jawaban-template-test.docx"
            className={downloadButtonClass}
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span> ملف تجريبي ب بيانات جاهزه للتحميل   </span>
          </a>
        </div>
        <div id="tour-limits-card" className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 text-center text-xs text-slate-600">
          <span>ارفع الملف التجريبي كما هو، أو املأ النموذج بأسئلتك وأضف الخيارات ومفتاح الإجابة.</span>
          <button
            type="button"
            onClick={startJawabanTour}
            className="font-bold text-[#007D88] hover:text-[#073451] underline underline-offset-2 cursor-pointer transition-colors inline-flex items-center gap-1"
          >
            <span>💡 دليل وحدود الاستخدام</span>
          </button>
        </div>
      </div>

      {/* Safe Local Preview Modal */}
      {showPreviewModal && selectedFile && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowPreviewModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-[#E7F5FC]">
              <div className="text-right">
                <h3 className="text-base font-bold text-[#073451]">{selectedFile.name}</h3>
                <span className="text-xs text-slate-500">{formatFileSize(selectedFile.size)}</span>
              </div>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-200/70 text-slate-600 transition-colors"
                aria-label="إغلاق المعاينة"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto max-h-[60vh] flex items-center justify-center">
              {selectedFile.type.startsWith("image/") && previewUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={previewUrl}
                  alt={selectedFile.name}
                  className="max-h-[50vh] max-w-full object-contain rounded-xl"
                />
              ) : textPreview ? (
                <pre className="text-right whitespace-pre-wrap font-mono text-xs sm:text-sm bg-slate-50 p-4 rounded-xl border border-slate-200 w-full overflow-x-auto text-slate-800">
                  {textPreview}
                </pre>
              ) : previewUrl && selectedFile.type === "application/pdf" ? (
                <iframe
                  src={previewUrl}
                  title="PDF Preview"
                  className="w-full h-[50vh] rounded-xl border border-slate-200"
                />
              ) : (
                <div className="text-center py-8 space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-[#E7F5FC] text-[#00B8BE] flex items-center justify-center">
                    <Download className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-bold text-[#073451]">
                    المعاينة المباشرة غير مدعومة لهذا النوع من الملفات
                  </p>
                  <p className="text-xs text-slate-500">
                    تم اختيار الملف بنجاح وهو جاهز لإرساله إلى خدمة التحليل.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
