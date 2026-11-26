import { forwardToBackend } from "@/lib/backend";

export const maxDuration = 180;

export async function POST(request: Request) {
  return forwardToBackend("/api/rewrite", await request.text(), "application/json");
}
