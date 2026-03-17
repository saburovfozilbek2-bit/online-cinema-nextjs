"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import CollectionCard from "../components/CollectionCard";
import FilterSelect from "../components/FilterSelect";
import MovieCard from "../components/MovieCard";
import GenreFilter from "../components/GenreFilter";

export default function AdvanceSearch({
  genresData,
  initialItems,
  mediaType = "movie",
}) {
  const [items, setItems] = useState(initialItems);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const imgBase = "https://image.tmdb.org/t/p/w500";

  // handle genre selection
  useEffect(() => {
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
      .catch((err) => console.error("discover fetch failed", err));
  }, [selectedGenre, mediaType, initialItems]);

  return (
    <div className="mt-[150px] p-10 min-h-screen flex flex-col items-center justify-center">
      <div className="relative w-full max-w-5xl">
        <div className="absolute -top-6 left-6">
          <div className="bg-[#32a6ff] text-white px-8 py-2 rounded-t-2xl font-semibold shadow-lg">
            Advance Search
          </div>
        </div>
        <div className="border border-blue-500/30 bg-[#06121e] rounded-3xl p-8 pt-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="flex justify-center">
              <img
                src="/searchlogo-1.png"
                alt="Cinema"
                className="w-48 h-auto object-contain"
              />
            </div>
            <div className="lg:col-span-2 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FilterSelect label="Year" placeholder="2023" />
                <FilterSelect label="Country" placeholder="Germany" />
                <FilterSelect label="Actor" placeholder="Tom Hardy" />
                <FilterSelect
                  label="Director"
                  placeholder="Christopher Nolan"
                />
              </div>
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full bg-[#020d18] border border-blue-500/20 text-gray-300 py-3 px-6 rounded-full outline-none focus:border-blue-500 transition-all"
                />
                <Search className="absolute right-5 top-3 text-gray-400 group-focus-within:text-blue-500 w-5 h-5" />
              </div>
            </div>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <button className="text-gray-500 hover:text-white transition">
              <ChevronLeft />
            </button>

            <GenreFilter
              genres={genresData}
              selected={selectedGenre}
              onSelect={setSelectedGenre}
            />

            <button className="text-gray-500 hover:text-white transition">
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap mt-0 gap-5 justify-center items-center py-10">
        {items.map((m) => (
          <div
            key={m.id}
            className="transition-transform duration-300 ease-in-out hover:scale-105 cursor-pointer"
          >
            <MovieCard
              id={m.id}
              mediaType={mediaType}
              img={m.poster_path ? imgBase + m.poster_path : "/placeholder.png"}
              title={m.title || m.name}
              rating={m.vote_average ? m.vote_average.toFixed(1) : undefined}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
