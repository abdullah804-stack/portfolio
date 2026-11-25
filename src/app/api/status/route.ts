import { projects } from "@/data/projects";

export const dynamic = "force-dynamic";

// Cached for 5 minutes so visitors never hammer your apps.
let cache: { at: number; status: Record<string, boolean> } | null = null;

async function isUp(url: string) {
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    return res.status < 500;
  } catch {
    return false;
  }
}

export async function GET() {
  if (cache && Date.now() - cache.at < 5 * 60_000) {
    return Response.json({ status: cache.status });
  }

  const live = projects.filter((p) => p.live);
  const results = await Promise.all(live.map(async (p) => [p.slug, await isUp(p.live!)] as const));
  const status = Object.fromEntries(results);
  cache = { at: Date.now(), status };
  return Response.json({ status });
}
