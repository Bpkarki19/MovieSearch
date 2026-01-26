"use client"
import React, { createContext, useContext, useEffect, useState } from "react"

interface Genre {
  id: number
  name: string
}



const GenreContext = createContext<Record<number, string>>({})

export const GenreProvider = ({ children }: { children: React.ReactNode }) => {
  const [genres, setGenres] = useState<Record<number, string>>({})

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const res = await fetch("/api/data?action=genres")
        const data = await res.json()

        if (data && data.genres) {
          const map: Record<number, string> = {}
          data.genres.forEach((g: Genre) => {
            map[g.id] = g.name
          })
          setGenres(map)
        } else {
          console.error("Genre data format incorrect:", data)
        }
      } catch (err) {
        console.error("Failed to fetch genres", err)
      }
    }
    fetchGenres()
  }, [])

  return (
    <GenreContext.Provider value={genres}>{children}</GenreContext.Provider>
  )
}

export const useGenres = () => useContext(GenreContext)
