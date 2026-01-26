import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const API_KEY = process.env.TMDB_TOKEN

  const { searchParams } = new URL(request.url)
  const query = searchParams.get("query")
  const page = searchParams.get("page") || 1
  const category = searchParams.get("category")
  //for session to detact
  const action = searchParams.get("action")
  const guestSessionId = searchParams.get("guest_session_id")

  let apiURL = ""
  let isStaticData = false;

  //creating new guest session
  if (action === "create_session") {
    apiURL = `https://api.themoviedb.org/3/authentication/guest_session/new`
    //Fetching movies rated by this guest
  } else if (action === "genres") {
    apiURL = `https://api.themoviedb.org/3/genre/movie/list?language=en`
    isStaticData = true//we want to cache genres
  } else if (category === "rated") {
    if (!guestSessionId) {
      return NextResponse.json(
        { error: "Guest Session ID required for rated movies" },
        { status: 400 },
      )
    }
    apiURL = `https://api.themoviedb.org/3/guest_session/${guestSessionId}/rated/movies?page=${page}&sort_by=created_at.desc`
    //logic for search
    //apiURL = `https://api.themoviedb.org/3/movie/top_rated?page=${page}`;
  } else if (query && query.trim() !== "") {
    apiURL = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&page=${page}`
  } else {
    //default
    apiURL = `https://api.themoviedb.org/3/discover/movie?page=${page}&sort_by=popularity.desc`
  }

  try {
    const response = await fetch(apiURL, {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "content-Type": "application/json",
      },
      next: { revalidate:isStaticData?86400: 0 }, //bug fixed here ---> disable next.js caching
    })
    if (!response.ok) {
      const errorData = await response.json()
      return NextResponse.json(
        { error: errorData.status_message || "Tmdb api error" },
        { status: response.status },
      )
    }
    const data = await response.json()
    console.log('list of movies',data);
    //returning whole session obj if session created
    if (action === "create_session" || action === "genres") {
      return NextResponse.json(data)
    }

    //console.log("TMDB Total Results:",data.results);
    return NextResponse.json({
      //returning to frontend
      results: data.results || [],
      total_results: data.total_results || 0,
      total_pages: data.total_pages || 0,
    })
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch movies" },
      { status: 500 },
    )
  }
}
export async function POST(request: Request) {
  const API_KEY = process.env.TMDB_TOKEN
  const { searchParams } = new URL(request.url)
  const movieId = searchParams.get("movie_id")
  const guestSessionId = searchParams.get("guest_session_id")

  try {
    const body = await request.json()
    if (!movieId || !guestSessionId) {
      return NextResponse.json(
        { error: "Missing movie_id or session_id" },
        { status: 400 },
      )
    }

    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}/rating?guest_session_id=${guestSessionId}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json;charset=utf-8",
        },
        body: JSON.stringify({ value: body.value }),
      },
    )

    const data = await response.json()
    console.log("data", data)
    return NextResponse.json(data)
  } catch {
    return NextResponse.json(
      { error: "Failed to post rating" },
      { status: 500 },
    )
  }
}
