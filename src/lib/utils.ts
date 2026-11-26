/**
 * دوال مساعدة عامة لمشروع الواجهة الأمامية
 */

/**
 * دمج أسماء الفئات الشرطية (Conditional class names joiner)
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}
