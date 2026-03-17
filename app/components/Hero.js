import React from "react";
import { getTrending } from "@/lib/tmdb";
import Carousel from "./Carousel";

// hero is server component to fetch trending movies
export default async function Hero() {
  const trending = await getTrending("movie");

  return (
    <div className="hero w-full">
      <Carousel items={trending.slice(0, 5)} />
    </div>
  );
}
