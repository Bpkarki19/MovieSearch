import MovieCard from "@/components/MovieCard"

export default function Home() {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <MovieCard />
      </div>
    </div>
  )
}
