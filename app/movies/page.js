import { getGenres } from '../../lib/tmdb';
import MovieFilters from '../components/MovieFilters';

export default async function page() {
  const genres = await getGenres('movie');
  return <MovieFilters genres={genres} />;
}
