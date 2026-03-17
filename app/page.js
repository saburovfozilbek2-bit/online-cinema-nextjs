import React from "react";
import Title from "./components/Title";
import Hero from "./components/Hero";
import Cards from "./components/Cards";
import Charactors from "./components/Charactors";
import Premium from "./components/Premium";
import OmniFAQ from "./components/OmniFAQ";
import MovieSection from "./components/MovieSection";
import CollectionCard from "./components/CollectionCard";
import { getGenres, getTrending, getPopular } from "../lib/tmdb";
import Studios from "./components/studios";
import Footer from "./components/Footer";

// convert to async so we can await server-side fetches
export default async function page() {
  const movieGenres = await getGenres("movie");
  const tvGenres = await getGenres("tv");
  const trending = await getTrending("movie");
  const popularMovies = await getPopular("movie");
  const trendingTV = await getTrending("tv");

  return (
    <>
      <Hero />

      <MovieSection
        title="Trends"
        mediaType="movie"
        initialItems={trending}
        genres={movieGenres}
        seeMoreHref="/movies"
      />

      <MovieSection
        title="Movies"
        mediaType="movie"
        initialItems={popularMovies}
        genres={movieGenres}
        seeMoreHref="/movies"
      />

      <MovieSection
        title="Series"
        mediaType="tv"
        initialItems={trendingTV}
        genres={tvGenres}
        seeMoreHref="/movies"
      />

      <Cards />
      <Title title="Collections" />
      <div
        className="flex gap-12 px-10 py-10 overflow-x-auto no-scrollbar mask-edge"
        id="collections"
      >
        <CollectionCard index={0} title="Musicals" rasm="/musiclimg.png" />
        <CollectionCard index={1} title="Marvel" rasm="/Marvelimg.png" />
        <CollectionCard index={2} title="DC" rasm="/dcimg.png" />
        <CollectionCard index={3} title="Godzilla" rasm="/godzillaimg.png" />
        <CollectionCard index={4} title="John Wick" rasm="/johnimg.png" />
        <CollectionCard index={5} title="Insidious" rasm="/insidiousimg.png" />
      </div>
      <Charactors />
      <OmniFAQ />
      <Studios />
      <Footer />
    </>
  );
}
