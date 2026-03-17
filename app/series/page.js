import { getGenres } from "../../lib/tmdb";
import MovieFilters from "../components/MovieFilters";

export default async function SeriesPage() {
  const genres = await getGenres("tv");
  return <MovieFilters genres={genres} mediaType="tv" />;
}
