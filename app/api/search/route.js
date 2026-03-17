import { tmdbFetch } from "../../../lib/tmdb";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";
  if (!q) {
    return new Response(JSON.stringify([]), {
      headers: { "Content-Type": "application/json" },
    });
  }

  // use multi search to cover movies, tv shows (cartoons etc.)
  const data = await tmdbFetch(`/search/multi?query=${encodeURIComponent(q)}`);
  // we only care about movie and tv results (ignore people)
  const results = (data.results || []).filter(
    (r) => r.media_type === "movie" || r.media_type === "tv",
  );
  return new Response(JSON.stringify(results), {
    headers: { "Content-Type": "application/json" },
  });
}
