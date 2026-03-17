import React from "react";
import Image from "next/image";
import MovieCard from "@/app/components/MovieCard";
import TrailerModal from "@/app/components/TrailerModal";
import { Bookmark, ThumbsUp, ThumbsDown, Play } from "lucide-react";
import {
  getTvDetails,
  getTvVideos,
  getCredits,
  getSimilar,
  getReviews,
  getTvImages,
} from "@/lib/tmdb";

export default async function SeriesDetailPage({ params }) {
  const { id } = await params;
  const imgBase = "https://image.tmdb.org/t/p/original";

  const [data, videoData, credits, similarShows, reviews, extraImages] =
    await Promise.all([
      getTvDetails(id),
      getTvVideos(id),
      getCredits("tv", id),
      getSimilar(id, "tv"),
      getReviews(id, "tv"),
      getTvImages(id),
    ]);

  // runtime for shows is an array of episode lengths; take first if available
  const episodeLength = data.episode_run_time?.[0] || 0;
  const hours = Math.floor(episodeLength / 60);
  const minutes = episodeLength % 60;
  const releaseYear = data.first_air_date?.split("-")[0];
  const director = credits.crew?.find((person) => person.job === "Director");
  const topCast = credits.cast?.slice(0, 6);

  return (
    <div className="bg-[#050a18] min-h-screen text-white font-sans overflow-x-hidden">
      {/* --- HERO SECTION --- */}
      <section
        className="relative h-[800px] flex items-center px-10 md:px-20 bg-cover bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(to right, #050a18, transparent 100%), url(${imgBase}${data.backdrop_path})`,
          backgroundPosition: "center top",
        }}
      >
        <div className="max-w-4xl z-10 mt-10">
          <h1 className="text-7xl md:text-8xl font-bold uppercase mb-4 tracking-tighter leading-[0.9]">
            {data.name}
          </h1>
          <p className="text-xl font-semibold text-gray-300 mb-6">
            {hours}h {minutes}m - {releaseYear} -{" "}
            {data.origin_country?.[0] || "USA"}
          </p>

          <div className="flex gap-1 mb-8">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-2xl">
                ★
              </span>
            ))}
          </div>

          <div className="flex gap-6 mb-12">
            <button className="flex items-center justify-center w-14 h-14 rounded-full border-2 border-[#228EE5] bg-[#050a18] hover:bg-blue-500/10 transition group">
              <Bookmark
                size={24}
                className="text-white group-hover:scale-110 transition"
              />
            </button>
            <button className="flex items-center justify-center w-14 h-14 rounded-full border-2 border-[#228EE5] bg-[#050a18] hover:bg-blue-500/10 transition group">
              <ThumbsUp
                size={24}
                className="text-white group-hover:scale-110 transition"
              />
            </button>
            <button className="flex items-center justify-center w-14 h-14 rounded-full border-2 border-[#228EE5] bg-[#050a18] hover:bg-blue-500/10 transition group">
              <ThumbsDown
                size={24}
                className="text-white group-hover:scale-110 transition"
              />
            </button>
          </div>

          {/* COMBINED BUTTONS SECTION */}
          <div className="flex gap-6">
            <button className="bg-[#228EE5] hover:bg-blue-600 px-12 py-4 rounded-xl font-bold flex items-center gap-3 transition shadow-lg shadow-blue-500/20">
              <Play fill="white" size={20} /> Watch Series
            </button>

            {videoData ? (
              <TrailerModal videoKey={videoData.key} />
            ) : (
              <button className="border border-gray-600 opacity-50 px-12 py-4 rounded-xl font-bold cursor-not-allowed">
                Preview
              </button>
            )}
          </div>
        </div>
      </section>

      {/* --- SNAPSHOTS --- */}
      <div className="px-10 md:px-20 -mt-24 relative flex gap-6 overflow-x-auto no-scrollbar pb-4">
        {/* We show the main poster first, then the extra backdrops from TMDB */}
        <Image
          src={`${imgBase}${data.poster_path}`}
          width={280}
          height={160}
          className="rounded-2xl object-cover  w-[240px] h-[240px] border-2 border-white/10 shadow-2xl flex-shrink-0"
          alt="Main Poster"
        />

        {extraImages.slice(0, 5).map((img, index) => (
          <Image
            key={index}
            src={`${imgBase}${img.file_path}`}
            width={280}
            height={80}
            className="rounded-2xl object-cover w-[240px] h-[240px] border-2 border-white/10 shadow-2xl flex-shrink-0 hover:scale-105 transition duration-300"
            alt={`Snapshot ${index + 1}`}
          />
        ))}
      </div>
      <div className="px-10 md:px-20 py-20 space-y-24 max-w-[1440px]">
        {/* About */}
        <section>
          <h2 className="text-6xl font-semibold mb-8 italic">
            about {data.name}
          </h2>
          <p className="text-gray-300 text-xl leading-relaxed max-w-5xl">
            {data.overview}
          </p>
        </section>

        {/* Genres */}
        <section>
          <h2 className="text-5xl font-semibold mb-8">Genres</h2>
          <div className="flex flex-wrap gap-6">
            {data.genres?.map((genre) => (
              <button
                key={genre.id}
                className="bg-[#EC5BAA] rounded-full px-12 py-3 font-bold text-lg hover:brightness-110 transition"
              >
                {genre.name}
              </button>
            ))}
          </div>
        </section>

        {/* Characters */}
        <section>
          <h2 className="text-5xl font-semibold mb-12">Characters</h2>
          <div className="flex gap-12 overflow-x-auto no-scrollbar">
            {topCast?.map((actor) => (
              <div
                key={actor.id}
                className="flex-shrink-0 flex flex-col items-center group"
              >
                <div className="w-[180px] h-[180px] rounded-full overflow-hidden border-4 border-gray-800 group-hover:border-pink-500 transition-all duration-300 shadow-xl relative">
                  <Image
                    src={
                      actor.profile_path
                        ? `${imgBase}${actor.profile_path}`
                        : "/placeholder.png"
                    }
                    fill
                    className="object-cover scale-110 group-hover:scale-100 transition duration-500"
                    alt={actor.name}
                  />
                </div>
                <p className="mt-4 text-center font-medium text-lg text-gray-200">
                  {actor.name}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Suggestions */}
        <section>
          <h2 className="text-5xl font-semibold mb-12 italic tracking-tight">
            Suggestion like “{data.name}”
          </h2>
          <div className="flex gap-10 overflow-x-auto no-scrollbar pb-10">
            {similarShows.slice(0, 6).map((show) => (
              <MovieCard
                key={show.id}
                id={show.id}
                img={`${imgBase}${show.poster_path}`}
                title={show.name}
                rating={show.vote_average?.toFixed(1)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
