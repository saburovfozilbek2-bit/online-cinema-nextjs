"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function Carousel({ items }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!items || items.length === 0) return;
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % items.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [items]);

  if (!items || items.length === 0) return null;

  return (
    <div className="relative w-full overflow-hidden">
      <div
        className="flex transition-transform duration-1000"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {items.map((movie, idx) => {
          const imgBase = "https://image.tmdb.org/t/p/original";
          return (
            <div
              key={movie.id}
              className="w-full  shrink-0 relative bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(to right, #030A1B, transparent 100%), url(${imgBase}${movie.backdrop_path})`,
                height: "673px",
              }}
            >
              <section className="text-white pl-36 mt-100 max-w-3xl">
                <h1 className="text-5xl font-semibold">
                  {movie.title || movie.name}
                </h1>
                <p className="w-[553px]">{movie.overview}</p>
                <div className="flex gap-3 w-[300]">
                  <img
                    className="w-[112px]"
                    src="/hero-yulduz.svg"
                    alt="hero-img"
                  />
                  <img
                    className="w-[37px]"
                    src="/hero-IMDb.svg"
                    alt="hero-img"
                  />
                  <p>{movie.vote_average?.toFixed(1)}</p>
                  <img
                    className="w-[55px]"
                    src="/hero-netflix.svg"
                    alt="hero-img"
                  />
                </div>
                <div className="flex gap-5 ">
                  <Link href={`/movies/${movie.id}`}>
                    <button className="bg-[#228EE5] rounded-xl p-2 cursor-pointer">
                      <span>⯈</span> Watch Movie
                    </button>
                  </Link>
                  <Link href={`/movies/${movie.id}`}>
                    <button className="border border-blue-500  rounded-2xl px-4 cursor-pointer ">
                      More <span>➝</span>
                    </button>
                  </Link>
                </div>
              </section>
            </div>
          );
        })}
      </div>
      {/* dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            className={`w-3 h-3 rounded-full transition-colors ${
              i === current ? "bg-white" : "bg-gray-500"
            }`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  );
}
