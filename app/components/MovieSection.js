"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Title from "./Title";
import GenreFilter from "./GenreFilter";
import MovieCard from "./MovieCard";
import Link from "next/link";

export default function MovieSection({
  title,
  mediaType = "movie",
  initialItems = [],
  genres = [],
  seeMoreHref = "/",
}) {
  const [items, setItems] = useState(initialItems);
  const [selectedGenre, setSelectedGenre] = useState(null);

  useEffect(() => {
    // when a genre is selected, fetch new list via API route
    if (selectedGenre === null) {
      setItems(initialItems);
      return;
    }

    const url = `/api/discover?media=${mediaType}&genre=${selectedGenre}`;
    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setItems(data);
        }
      })
      .catch((err) => {
        console.error("failed to load genre items", err);
      });
  }, [selectedGenre, mediaType, initialItems]);

  const handleSelect = (id) => setSelectedGenre(id);

  const imgBase = "https://image.tmdb.org/t/p/w500";
  const rowRef = useRef(null);

  const scrollRow = (dir) => {
    if (rowRef.current) {
      rowRef.current.scrollBy({
        left: dir === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  // automatic scrolling every few seconds with loop-back
  useEffect(() => {
    const interval = setInterval(() => {
      if (rowRef.current) {
        const el = rowRef.current;
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (el.scrollLeft >= maxScroll - 5) {
          // reached (or nearly reached) end, jump back to start smoothly
          el.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          el.scrollBy({ left: 300, behavior: "smooth" });
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full">
      <div className="flex items-center justify-between px-10">
        <Title title={title} />
        <Link href={seeMoreHref} className="text-blue-400 hover:underline">
          See More ➝
        </Link>
      </div>
      <GenreFilter
        genres={genres}
        selected={selectedGenre}
        onSelect={handleSelect}
      />
      <div className="relative">
        <button
          onClick={() => scrollRow("left")}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-white z-10"
        >
          <ChevronLeft />
        </button>
        <div
          ref={rowRef}
          className="flex gap-5 justify-center items-center py-10 overflow-x-auto no-scrollbar"
        >
          {items.length > 0 ? (
            items.map((m) => (
              <MovieCard
                key={m.id}
                id={m.id}
                mediaType={m.media_type || mediaType}
                img={
                  m.poster_path ? imgBase + m.poster_path : "/placeholder.png"
                }
                title={m.title || m.name}
                rating={m.vote_average ? m.vote_average.toFixed(1) : undefined}
              />
            ))
          ) : (
            <span className="text-gray-400">
              No items found for this genre.
            </span>
          )}
        </div>
        <button
          onClick={() => scrollRow("right")}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-white z-10"
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
