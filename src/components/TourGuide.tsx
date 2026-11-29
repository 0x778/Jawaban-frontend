"use client";

import { driver } from "driver.js";
import "driver.js/dist/driver.css";

export function startJawabanTour() {
  const driverObj = driver({
    showProgress: true,
    animate: true,
    popoverClass: "jawaban-tour-popover",
    nextBtnText: "التالي ←",
    prevBtnText: "→ السابق",
    doneBtnText: "تم، ابدأ الآن ✓",
    progressText: "{{current}} من {{total}}",
    steps: [
      {
        element: "#tour-logo",
        popover: {
          title: "مرحباً بك في جوابان 👋",
          description:
            "منصة تعليمية ذكية مخصصة لمراجعة جودة ووضوح الأسئلة الامتحانية، كشف أي لبس أو غموض لغوي أو حسابي، ومساعدة المعلم على إعداد أسئلة عادلة ودقيقة ومحكمة.",
          side: "bottom",
          align: "start",
        },
      },
      {
        element: "#tour-upload-dropzone",
        popover: {
          title: "١. رفع ملف الأسئلة 📄",
          description:
            "اسحب ملف الاختبار إلى هنا أو اختره من جهازك. يُنصح بأن تكون الأسئلة مرقمة ومفصولة بأسطر فارغة، مع إمكانية تضمين خيارات الإجابة ومفتاح الحل.",
          side: "bottom",
          align: "center",
        },
      },
      {
        element: "#tour-templates",
        popover: {
          title: "٢. النماذج الجاهزة والتجريبية 📝",
          description:
            "يمكنك تحميل نموذج Word رسمي لتعبئته بأسئلتك، أو تنزيل ملف تجريبي يحتوي على أسئلة جاهزة لاختبار المنصة فوراً بنقرة واحدة.",
          side: "top",
          align: "center",
        },
      },
      {
        element: "#tour-analyze-btn",
        popover: {
          title: "٣. فحص وتحليل الأسئلة 🔍",
          description:
            "بالضغط على هذا الزر، يقوم الذكاء الاصطناعي (Google Gemini) بتحليل كل سؤال على حدة، واحتساب مؤشر وضوح الاختبار، واستخراج التفسيرات البديلة لكل سؤال ملتبس.",
          side: "top",
          align: "center",
        },
      },
      {
        element: "#tour-limits-card",
        popover: {
          title: "⚖️ حدود وشروط الاستخدام الفنية",
          description:
            "<div style='margin-top:8px; display:flex; flex-direction:column; gap:8px; font-size:13px; line-height:1.6; color:#073451; text-align:right;'>" +
            "<div>• <strong>عدد الأسئلة:</strong> حتى ١٠ أسئلة في الملف الواحد لضمان أقصى سرعة ودقة.</div>" +
            "<div>• <strong>حجم الملف:</strong> ٥ ميجابايت كحد أقصى.</div>" +
            "<div>• <strong>طول السؤال:</strong> حتى ١,٠٠٠ حرف لكل سؤال.</div>" +
            "<div>• <strong>الصيغ المدعومة:</strong> PDF و Word (DOCX) و TXT و MD.</div>" +
            "<div>• <strong>ملفات PDF:</strong> يجب أن تحتوي نصوصاً رقمية (وليست صور ممسوحة OCR).</div>" +
            "<div>• <strong>العمليات الحسابية:</strong> الجمع، الطرح، الضرب، القسمة، والنسب المئوية.</div>" +
            "</div>",
          side: "top",
          align: "center",
        },
      },
    ],
  });

  driverObj.drive();
}
