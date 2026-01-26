"use client"
import MovieCard from "@/components/MovieCard"
import { useEffect, useState, useCallback, Suspense } from "react"
import { useSearchParams, useRouter, usePathname } from "next/navigation"
import { Alert, message as antMessage, Spin } from "antd"
import Pagination from "@/components/Pagination"

interface Movie {
  poster_path: string
  overview: string
  release_date: string
  original_title: string
  id: number
  name?: string
  vote_average: number
  genre_ids: number[]
  rating?: number

}

function HomeContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const query = searchParams.get("query") || ""
  const category = searchParams.get("category") || ""
  const currentPage = Number(searchParams.get("page")) || 1
  const limit = 10

  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [totalItems, setTotalItems] = useState(0)

  const [isOnline, setIsOnline] = useState(true);
  const [error, setError] = useState<string | null>(null)
  //network connection handling
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const fetchData = useCallback(async () => {
    if (!isOnline) return//not fetcing online
    setLoading(true)
    setError(null)//clearing previous error
    //access localStorage on the client
    const sessionId = typeof window !== "undefined" ? localStorage.getItem("guest_session_id") : null;

    try {
      let url = `/api/data?query=${encodeURIComponent(query)}&category=${category}&page=${currentPage}&t=${Date.now()}`
      if (category === "rated" && sessionId) {
        url += `&guest_session_id=${sessionId}`
      }

      const response = await fetch(url, { cache: "no-store" })
      const data = await response.json()

      setMovies(data.results || [])

      if (data.total_results !== undefined) {
        const cappedTotal = data.total_results > 10000 ? 10000 : data.total_results
        setTotalItems(cappedTotal)
      } else {
        setTotalItems(0)
      }
    } catch (err) {
      setError("Failed to fetch movies. Please check your connection or API key.")
      console.error("Failed to fetch:", err)
    } finally {
      setLoading(false)
    }
  }, [query, category, currentPage, isOnline])

  // Session Initialization
  useEffect(() => {
    const initSession = async () => {
      const existingSession = localStorage.getItem("guest_session_id")
      if (!existingSession) {
        try {
          const res = await fetch("/api/data?action=create_session")
          const data = await res.json()
          if (data.guest_session_id) {
            localStorage.setItem("guest_session_id", data.guest_session_id)
          }
        } catch (e) {
          console.error("Session creation failed", e)
        }
      }
    }
    initSession()
  }, [])

  // Data Fetching 
  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("page", page.toString())
    router.push(`${pathname}?${params.toString()}`)
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handleRateMovie = async (movieId: number, ratingValue: number) => {
    let sessionId = localStorage.getItem("guest_session_id")

    if (!sessionId) {
      const res = await fetch("/api/data?action=create_session")
      const data = await res.json()
      sessionId = data.guest_session_id
      if (sessionId) localStorage.setItem("guest_session_id", sessionId)
    }

    try {
      const response = await fetch(
        `/api/data?movie_id=${movieId}&guest_session_id=${sessionId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ value: ratingValue }),
        }
      )

      if (response.ok) {
        antMessage.success("Rating submitted successfully!")
        if (category === "rated") fetchData();//fetching again 
      } else {
        const data = await response.json()
        alert(`Error: ${data.error || "Failed to submit rating"}`)
      }
    } catch (error) {
      console.error("Frontend Error:", error)
    }
  }


  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center p-20 gap-4">
        <Spin size="large" />
        <span className="text-gray-500">Loading movies...</span>
      </div>
    )
  }

  if (!isOnline) {
    return (
      <div className="p-10">
        <Alert message="Offline" description="Please check your internet connection." type="error" showIcon />
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-10">
        <Alert message="Error" description={error} type="error" closable onClose={() => setError(null)} showIcon />
      </div>
    )
  }

  //empty check


  if (movies.length === 0) {
    return (
      <div className="text-center p-10">
        <Alert message="No results found" type="info" showIcon />
      </div>
    )
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-8 justify-items-center">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            m={movie}
            onRate={handleRateMovie}
          />
        ))}
      </div>

      {totalItems > limit && (
        <div className="flex justify-center mt-10 mb-10">
          <Pagination
            current={currentPage}
            total={totalItems}
            pageSize={limit}
            onPageChange={handlePageChange}

          />
        </div>
      )}
    </div>
  )
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="flex flex-col justify-center items-center p-20 gap-4">
        <Spin size="large" />
        <span className="text-gray-500">Loading movies...</span>
      </div>
    }>
      <HomeContent />
    </Suspense>
  )
}