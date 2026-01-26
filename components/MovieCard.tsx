"use client"

import { Rate } from "antd"
import Image from "next/image"
import { useGenres } from "@/context/GenreContext"
import { format } from 'date-fns'

interface Movie {
  id: number
  poster_path: string
  original_title: string
  release_date: string
  overview: string
  vote_average: number
  genre_ids: number[]
  rating?: number // User's personal rating from TMDB (if available)
}

interface MovieCardProps {
  m: Movie
  onRate: (movieId: number, ratingValue: number) => Promise<void>
}

const truncateText = (text: string, maxLength: number) => {
  if (!text || text.length <= maxLength) return text;

  // Cutting at maxLength
  const truncated = text.substring(0, maxLength);

  // Finding the last space so we don't cut a word in half
  const lastSpaceIndex = truncated.lastIndexOf(" ");

  if (lastSpaceIndex === -1) return truncated + "...";

  return truncated.substring(0, lastSpaceIndex) + "...";
};

// Color Coding Logic
const getRatingColor = (rating: number) => {
  if (rating >= 0 && rating < 3) return "#E90000"
  if (rating >= 3 && rating < 5) return "#E97E00"
  if (rating >= 5 && rating < 7) return "#E9D100"
  return "#66E900"
}
const formatDate = (dateStr: string) => {
  if (!dateStr) return "Unknown Date"
  return format(new Date(dateStr), "MMMM d, yyyy");
};

export default function MovieCard({ m, onRate }: MovieCardProps) {
  const genreMap = useGenres()

  // Mapping genre IDs to their actual names using the Context
  const movieGenres = m.genre_ids?.map((id) => genreMap[id])
    .filter((name): name is string => Boolean(name)).slice(0, 2);//only two

  const handleChange = async (value: number) => {
    console.log("Submitting Rating:", value)
    await onRate(m.id, value)
  }

  if (!m) return null

  return (
    <div className="flex justify-between items-start gap-4 w-full h-[280px] shadow-md overflow-hidden bg-white p-5 border border-gray-100">
      {/*  Movie Poster */}
      <div className="w-[183px] flex-shrink-0 h-full relative">
        <Image
          loading="lazy"
          src={
            m.poster_path
              ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
              : "/no-poster.png"
          }
          alt={m.original_title}
          fill
          className="object-cover"
        />
      </div>

      {/*Movie Details Container */}
      <div className="flex flex-col flex-grow h-full min-w-0">
        {/* Title and Rating Circle Row */}
        <div className="flex flex-row justify-between items-start gap-2 mb-1">
          <span className="font-normal text-xl leading-tight line-clamp-2">
            {m.original_title}
          </span>

          {/* Rating Circle (Top Right) */}
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 border-[3px] text-[12px] font-bold"
            style={{ borderColor: getRatingColor(m.vote_average) }}
          >
            {m.vote_average?.toFixed(1)}
          </div>
        </div>

        {/* Release Date */}
        <span className="text-[#827E7E] text-sm mb-2">{formatDate(m.release_date)}</span>

        {/* Dynamic Genre Cards */}
        <div className="flex flex-wrap gap-2 mb-3">
          {movieGenres?.length > 0 ? (
            movieGenres.map((name) => (
              <span
                key={name}
                className="text-[#000000A6] bg-[#FAFAFA] border border-[#D9D9D9] text-[12px] px-2 py-0.5 rounded"
              >
                {name}
              </span>
            ))
          ) : (
            <span className="text-[12px] text-gray-400 italic">No genres</span>
          )}
        </div>

        {/* Overview */}
        <div className="line-clamp-3 text-[#000000] font-normal text-[12px] mb-auto">
          {truncateText(m.overview, 160)}
        </div>

        {/* Star Ratings  */}
        <div className="mt-4">
          <Rate
            count={10}
            allowHalf
            value={m.rating || 0}
            onChange={handleChange}
            style={{ fontSize: "15px" }}
          />
        </div>
      </div>
    </div>
  )
}
