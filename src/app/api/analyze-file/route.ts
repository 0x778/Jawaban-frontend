import { forwardToBackend } from "@/lib/backend";

export const maxDuration = 180;

export async function POST(request: Request) {
  const form = await request.formData();
  return forwardToBackend("/api/analyze-file", form);
}
