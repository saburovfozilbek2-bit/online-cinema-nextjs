import { tmdbFetch } from "../../../lib/tmdb";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const media = searchParams.get("media") || "movie"; // movie or tv
  const genre = searchParams.get("genre");
  const year = searchParams.get("year");
  const query = searchParams.get("query");

  // if query is present, prefer the search endpoint
  if (query) {
    const encoded = encodeURIComponent(query);
    const data = await tmdbFetch(`/search/${media}?query=${encoded}&page=1`);
    return new Response(JSON.stringify(data.results || []), {
      headers: { "Content-Type": "application/json" },
    });
  }

  let path = `/discover/${media}?sort_by=popularity.desc`;
  if (genre) {
    path += `&with_genres=${genre}`;
  }
  if (year) {
    path += `&primary_release_year=${year}`;
  }

  const data = await tmdbFetch(path);
  return new Response(JSON.stringify(data.results || []), {
    headers: { "Content-Type": "application/json" },
  });
}
