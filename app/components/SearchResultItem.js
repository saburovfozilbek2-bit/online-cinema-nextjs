import React from "react";
import Link from "next/link";

export default function SearchResultItem({ item }) {
  const title = item.title || item.name || "Untitled";
  const year =
    (item.release_date || item.first_air_date || "").split("-")[0] || "";
  const mediaLabel = item.media_type === "tv" ? "Series" : "Movie";
  const imgBase = "https://image.tmdb.org/t/p/w200";
  const img = item.poster_path
    ? imgBase + item.poster_path
    : "/placeholder.png";
  const base = item.media_type === "tv" ? "series" : "movies";

  return (
    <Link href={`/${base}/${item.id}`}>
      <div className="flex items-center gap-3 bg-[#0f172a] rounded-lg overflow-hidden cursor-pointer shadow-lg hover:bg-[#1f2937] transition p-2 w-full">
        <img src={img} alt={title} className="w-20 h-28 object-cover" />
        <div className="flex flex-col text-white">
          <span className="font-medium text-sm truncate" title={title}>
            {title}
          </span>
          <span className="text-xs text-gray-400">
            {mediaLabel}
            {year ? ` • ${year}` : ""}
          </span>
        </div>
      </div>
    </Link>
  );
}
