
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/NavBar";
import { GenreProvider } from "@/context/GenreContext";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Movie Search App",
  description: "Search and rate your favorite movies",
}

export default function RootLayout({children,}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ">
          <Navbar/>
          <GenreProvider>
            {children}
          </GenreProvider>
          
        </div>
      </body>
    </html>
  )
}
