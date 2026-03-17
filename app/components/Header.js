"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { X } from "lucide-react";
import SearchResultItem from "./SearchResultItem";

function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);
  const innerInputRef = useRef(null);

  // fetch results when query changes with a small debounce
  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {
          cache: "no-store",
        });
        const json = await res.json();
        setResults(json || []);
      } catch (e) {
        console.error("search error", e);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // close dropdown when clicking outside
  useEffect(() => {
    function handleClick(e) {
      if (
        searchOpen &&
        inputRef.current &&
        !inputRef.current.contains(e.target)
      ) {
        setSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [searchOpen]);

  // clear query/results when panel is closed
  useEffect(() => {
    if (!searchOpen) {
      setQuery("");
      setResults([]);
    }
  }, [searchOpen]);

  // focus the inner input when opening
  useEffect(() => {
    if (searchOpen && innerInputRef.current) {
      innerInputRef.current.focus();
    }
  }, [searchOpen]);

  return (
    <div className="flex items-center justify-center bg-[#1A19194D] text-white rounded-2xl absolute top-[19px] w-[1040] h-[70px] z-50">
      <nav>
        <ul className="flex items-center gap-6">
          <li>
            <Link href="/">
              <Image
                className="cursor-pointer"
                src="/hero-1.svg"
                width={50}
                height={50}
                alt="hero-img"
              />
            </Link>
          </li>

          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/movies">Movies</Link>
          </li>
          <li>
            <Link href="/series">Series</Link>
          </li>
          <li>
            <Link href="/#collections">Collection</Link>
          </li>
          <li>
            <Link href="/#faq">FAQ</Link>
          </li>

          {/* search input/icon pair sits here */}
          <li className="relative flex items-center gap-2" ref={inputRef}>
            <div
              className={`relative flex items-center overflow-hidden transition-all duration-300 ease-in-out bg-[#020d18] rounded-full ${
                searchOpen ? "w-96 border border-blue-500" : "w-0"
              }`}
            >
              <input
                ref={innerInputRef}
                className="w-full bg-[#020d18] border border-blue-500/20 text-gray-300 py-2 px-4 pr-8 outline-none focus:border-blue-500 transition-all"
                placeholder="Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {searchOpen && (
                <X
                  size={16}
                  className="absolute right-2 cursor-pointer text-gray-300 hover:text-white"
                  onClick={() => setSearchOpen(false)}
                />
              )}
            </div>
            <Image
              className="cursor-pointer ml-2"
              src="/header-search.svg"
              width={30}
              height={30}
              alt="search"
              onClick={() => setSearchOpen((o) => !o)}
            />

            {searchOpen && results.length > 0 && (
              <div className="absolute left-0 top-full mt-2 w-96 bg-[#020d18] p-2 rounded-xl shadow-lg max-h-80 overflow-auto no-scrollbar">
                <div className="flex flex-col gap-2">
                  {results.slice(0, 5).map((item) => (
                    <SearchResultItem
                      key={`${item.media_type}-${item.id}`}
                      item={item}
                    />
                  ))}
                </div>
              </div>
            )}
          </li>

          <li className="ml-auto flex items-center gap-8">
            <Image
              className="cursor-pointer"
              src="/header-user.svg"
              width={30}
              height={30}
              alt="hero-img"
            />

            <Image
              className="cursor-pointer"
              src="/header-sun.svg"
              width={30}
              height={30}
              alt="hero-img"
            />
            <Image
              className="cursor-pointer"
              src="/header-interaction.svg"
              width={30}
              height={30}
              alt="hero-img"
            />
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Header;
