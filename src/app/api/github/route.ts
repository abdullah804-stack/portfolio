import { profile } from "@/data/profile";

export const revalidate = 600;

type PushEvent = {
  type: string;
  created_at: string;
  repo: { name: string };
  payload: { size?: number; commits?: { message: string }[] };
};

export async function GET() {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const res = await fetch(`https://api.github.com/users/${profile.githubUser}/events/public?per_page=100`, {
    headers,
    next: { revalidate: 600 },
  });

  if (!res.ok) return Response.json({ error: "unavailable" }, { status: 502 });

  const events = (await res.json()) as PushEvent[];

  // Last 14 days, oldest first.
  const days: { date: string; count: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - i);
    days.push({ date: d.toISOString().slice(0, 10), count: 0 });
  }

  let latest: { repo: string; message: string; date: string } | null = null;

  for (const e of events) {
    if (e.type !== "PushEvent") continue;
    const day = days.find((d) => d.date === e.created_at.slice(0, 10));
    const n = e.payload.size ?? e.payload.commits?.length ?? 1;
    if (day) day.count += n;
    if (!latest) {
      const msg = e.payload.commits?.[e.payload.commits.length - 1]?.message?.split("\n")[0];
      latest = { repo: e.repo.name.split("/").pop() ?? e.repo.name, message: msg ?? "Pushed changes", date: e.created_at };
    }
  }

  return Response.json({ days, total: days.reduce((s, d) => s + d.count, 0), latest });
}
