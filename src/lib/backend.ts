const baseUrl = (process.env.JAWABAN_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

export async function forwardToBackend(path: string, body: BodyInit, contentType?: string): Promise<Response> {
  try {
    const response = await fetch(`${baseUrl}${path}`, {
      method: "POST",
      body,
      headers: contentType ? { "Content-Type": contentType } : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(360_000),
    });
    return new Response(await response.text(), {
      status: response.status,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    });
  } catch {
    return Response.json({ detail: { code: "analysis_unavailable", message: "تعذّر الاتصال بخادم التحليل." } }, { status: 503 });
  }
}
