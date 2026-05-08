export function GET() {
  return Response.json(
    { ok: true, timestamp: new Date().toISOString() },
    { headers: { "cache-control": "no-store" } },
  );
}

