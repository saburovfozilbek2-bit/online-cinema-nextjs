"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// genres: array of {id, name}
// selected: array of selected genre ids
// onSelect: function(nextSelectedIds)
export default function GenreFilter({ genres, selected = [], onSelect }) {
  const containerRef = useRef(null);

  const scroll = (dir) => {
    if (containerRef.current) {
      containerRef.current.scrollBy({
        left: dir === "left" ? -200 : 200,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative flex items-center">
      <button
        onClick={() => scroll("left")}
        className="p-2 text-gray-400 hover:text-white"
      >
        <ChevronLeft />
      </button>
      <div
        ref={containerRef}
        className="flex gap-3 overflow-x-auto no-scrollbar py-4"
      >
        {genres.map((g) => {
          const isActive = selected?.includes(g.id);
          return (
            <button
              key={g.id}
              onClick={() => {
                if (!onSelect) return;
                if (isActive) {
                  onSelect(selected.filter((id) => id !== g.id));
                } else {
                  onSelect([...(selected || []), g.id]);
                }
              }}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all border
                ${isActive
                  ? "bg-[#e91e63] border-[#e91e63] text-white shadow-[0_0_15px_rgba(233,30,99,0.4)]"
                  : "border-gray-700 text-gray-400 hover:border-gray-500"}`}
            >
              {g.name}
            </button>
          );
        })}
      </div>
      <button
        onClick={() => scroll("right")}
        className="p-2 text-gray-400 hover:text-white"
      >
        <ChevronRight />
      </button>
    </div>
  );
}
