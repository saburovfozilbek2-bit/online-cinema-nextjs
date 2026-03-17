"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import Link from "next/link";
import MovieCard from "./MovieCard";
import GenreFilter from "./GenreFilter";

function YearSelect({ value, onChange }) {
  const years = useMemo(() => {
    const now = new Date().getFullYear();
    return Array.from({ length: 30 }, (_, i) => now - i);
  }, []);
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="bg-[#020d18] border border-blue-500/20 text-white rounded-full px-4 py-2"
    >
      <option value="">Year</option>
      {years.map((year) => (
        <option key={year} value={year}>
          {year}
        </option>
      ))}
    </select>
  );
}

function CountrySelect({ value, onChange }) {
  const countries = ["", "USA", "UK", "Germany", "France", "India", "Japan"];
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="bg-[#020d18] border border-blue-500/20 text-white rounded-full px-4 py-2"
    >
      {countries.map((c) => (
        <option key={c} value={c}>
          {c || "Country"}
        </option>
      ))}
    </select>
  );
}

export default function MovieFilters({ genres, mediaType = "movie" }) {
  const [year, setYear] = useState("");
  const [country, setCountry] = useState("");
  const [actor, setActor] = useState("");
  const [director, setDirector] = useState("");
  const [query, setQuery] = useState("");
  const [genreIds, setGenreIds] = useState([]);

  // staged filter values user can change before apply
  const [stagedYear, setStagedYear] = useState("");
  const [stagedCountry, setStagedCountry] = useState("");
  const [stagedActor, setStagedActor] = useState("");
  const [stagedDirector, setStagedDirector] = useState("");
  const [stagedQuery, setStagedQuery] = useState("");
  const [stagedGenreIds, setStagedGenreIds] = useState([]);

  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const loadMovies = async (applied) => {
    const params = new URLSearchParams();
    params.set("media", mediaType);
    if (applied.genreIds?.length) params.set("genre", applied.genreIds.join(","));
    if (applied.year) params.set("year", applied.year);
    if (applied.query) params.set("query", applied.query);
    setIsLoading(true);
    const res = await fetch(`/api/discover?${params.toString()}`);
    const data = await res.json();
    setResults(data || []);
    setIsLoading(false);
  };

  useEffect(() => {
    loadMovies({ year, query, genreIds });
  }, []);

  const applyFilters = () => {
    setYear(stagedYear);
    setCountry(stagedCountry);
    setActor(stagedActor);
    setDirector(stagedDirector);
    setQuery(stagedQuery);
    setGenreIds(stagedGenreIds);
    loadMovies({
      year: stagedYear,
      query: stagedQuery,
      genreIds: stagedGenreIds,
    });
  };


  return (
    <div className="mt-[150px] p-10 min-h-screen text-white">
      <div className="relative w-full max-w-5xl mx-auto">
        <div className="absolute -top-6 left-6">
          <div className="bg-[#32a6ff] text-white px-8 py-2 rounded-t-2xl font-semibold shadow-lg">
            Advance Search
          </div>
        </div>

        <div className="border border-blue-500/30 bg-[#06121e] rounded-3xl p-8 pt-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="flex justify-center">
              <img src="/searchlogo-1.png" alt="Cinema" className="w-48 h-auto object-contain" />
            </div>

            <div className="lg:col-span-2 space-y-4">
              <div className="flex flex-wrap gap-2 sm:gap-4">
                <YearSelect value={stagedYear} onChange={setStagedYear} />
                <CountrySelect value={stagedCountry} onChange={setStagedCountry} />
                <input
                  value={stagedActor}
                  onChange={(e) => setStagedActor(e.target.value)}
                  placeholder="Actor"
                  className="bg-[#020d18] border border-blue-500/20 rounded-full px-4 py-2 text-white"
                />
                <input
                  value={stagedDirector}
                  onChange={(e) => setStagedDirector(e.target.value)}
                  placeholder="Director"
                  className="bg-[#020d18] border border-blue-500/20 rounded-full px-4 py-2 text-white"
                />
              </div>
              <div className="relative">
                <input
                  value={stagedQuery}
                  onChange={(e) => setStagedQuery(e.target.value)}
                  placeholder={`Search ${mediaType === "tv" ? "series" : "movie"} name...`}
                  className="w-full bg-[#020d18] border border-blue-500/20 text-gray-300 py-3 px-6 rounded-full outline-none focus:border-blue-500 transition-all"
                />
                <Search className="absolute right-5 top-3 text-gray-400 w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="mt-6">
            <GenreFilter genres={genres} selected={stagedGenreIds} onSelect={setStagedGenreIds} />
          </div>

          <div className="flex justify-end mt-4">
            <button
              onClick={applyFilters}
              className="bg-[#228EE5] text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-600 transition"
            >
              Apply filter
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {isLoading ? (
            <div className="text-gray-300">Loading movies...</div>
          ) : results.length === 0 ? (
            <div className="text-gray-300">No results found.</div>
          ) : (
            results.map((m) => (
              <MovieCard
                key={m.id}
                id={m.id}
                mediaType={mediaType}
                img={m.poster_path ? `https://image.tmdb.org/t/p/w500${m.poster_path}` : "/placeholder.png"}
                title={m.title || m.name}
                rating={m.vote_average?.toFixed(1)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
