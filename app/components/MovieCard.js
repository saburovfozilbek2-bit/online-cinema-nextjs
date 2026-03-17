import React from "react";
import Image from "next/image";

import Link from "next/link";

function MovieCard({ img, title, rating, id, mediaType = "movie" }) {
  const card = (
    <div
      className="flex rounded-2xl items-center justify-center"
      style={{ boxShadow: "0px 14px 42px -8px rgba(112,144,176,1)" }}
    >
      <div className="relative w-[208px] h-[296px] bg-[#0f172a] rounded-2xl overflow-hidden shadow-2xl border border-white/5">
        <div className="absolute top-0 left-0 w-15 h-15 bg-[#030A1B] rounded-br-[10px] z-20 flex items-center justify-center ">
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
            <span className="text-white text-4xl font-light leading-none">
              <img src="/plus.svg" alt="" />
            </span>
          </div>
        </div>
        <div className="absolute inset-0 z-10">
          <img
            src={img}
            alt={title || "Movie"}
            className="w-full h-full object-cover"
          />
        </div>
        {rating && (
          <div className="absolute top-2 right-2 bg-black bg-opacity-60 text-white text-xs px-1 rounded">
            {rating}
          </div>
        )}
        {title && (
          <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-60 text-white text-xs p-1">
            {title}
          </div>
        )}
      </div>
    </div>
  );

  if (id) {
    // route tv shows to the series path, movies to the movies path
    const base = mediaType === "tv" ? "series" : "movies";
    return <Link href={`/${base}/${id}`}>{card}</Link>;
  }

  return card;
}

export default MovieCard;
