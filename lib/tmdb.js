// helper module for talking to The Movie Database (TMDB) API
// this keeps the API key in one place and makes the calls easier to reuse

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.TMDB_API_KEY;

if (!API_KEY) {
  throw new Error("Missing TMDB_API_KEY in environment");
}

// A thin wrapper around fetch that always adds the key and some sensible
// caching options (revalidate every 60 seconds on the server).
export async function tmdbFetch(path, options = {}) {
  const url = `${BASE_URL}${path}${path.includes("?") ? "&" : "?"}api_key=${API_KEY}`;
  const res = await fetch(url, {
    ...options,
    next: { revalidate: 60, ...(options.next || {}) },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`TMDB request failed (${res.status}): ${text}`);
  }
  return res.json();
}

export async function getGenres(mediaType = "movie") {
  // mediaType can be "movie" or "tv"; tmdb docs use /genre/{media_type}/list
  const data = await tmdbFetch(`/genre/${mediaType}/list`);
  return data.genres || [];
}

export async function getTrending(mediaType = "movie", timeWindow = "week") {
  const data = await tmdbFetch(`/trending/${mediaType}/${timeWindow}`);
  return data.results || [];
}

export async function getPopular(mediaType = "movie") {
  // popular movies or tv shows
  const data = await tmdbFetch(`/${mediaType}/popular`);
  return data.results || [];
}

export async function getNowPlaying() {
  const data = await tmdbFetch(`/movie/now_playing`);
  return data.results || [];
}

export async function getMovieDetails(id) {
  // fetch detailed info for a single movie
  const data = await tmdbFetch(`/movie/${id}`);
  return data;
}

export async function getTvDetails(id) {
  const data = await tmdbFetch(`/tv/${id}`);
  return data;
}

export async function getCredits(mediaType = "movie", id) {
  const data = await tmdbFetch(`/${mediaType}/${id}/credits`);
  return data;
}

export async function getRecommendations(mediaType = "movie", id) {
  const data = await tmdbFetch(`/${mediaType}/${id}/recommendations`);
  return data.results || [];
}

export async function getImages(mediaType = "movie", id) {
  // fetch stills/backdrops for the media item
  const data = await tmdbFetch(`/${mediaType}/${id}/images`);
  return data;
}

export async function getSimilar(id, mediaType = "movie") {
  const data = await tmdbFetch(`/${mediaType}/${id}/similar`);
  return data.results || [];
}

export async function getReviews(id, mediaType = "movie") {
  const data = await tmdbFetch(`/${mediaType}/${id}/reviews`);
  return data.results || [];
}

export async function getMovieVideos(id) {
  const data = await tmdbFetch(`/movie/${id}/videos`);
  // Usually, we want the first video that is a "Trailer" from "YouTube"
  return (
    data.results?.find(
      (vid) => vid.type === "Trailer" && vid.site === "YouTube",
    ) || null
  );
}

export async function getMovieImages(id) {
  const data = await tmdbFetch(`/movie/${id}/images`);
  // We usually want backdrops for a gallery
  return data.backdrops || [];
}

// tv-specific convenience wrappers so details pages can stay
// close to the movie implementation without rewriting their logic.
export async function getTvVideos(id) {
  const data = await tmdbFetch(`/tv/${id}/videos`);
  return (
    data.results?.find(
      (vid) => vid.type === "Trailer" && vid.site === "YouTube",
    ) || null
  );
}

export async function getTvImages(id) {
  const data = await tmdbFetch(`/tv/${id}/images`);
  return data.backdrops || [];
}

export async function getPopularPeople() {
  // This endpoint returns established popular actors
  const data = await tmdbFetch(`/person/popular`);
  return data.results || [];
}
