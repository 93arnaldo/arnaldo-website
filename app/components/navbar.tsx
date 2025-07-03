"use client"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export function Navbar() {
  const router = useRouter()

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Don't trigger if any input elements are focused or if event target is an input
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA" ||
        event.target instanceof HTMLInputElement
      ) {
        return
      }

      switch (event.key.toLowerCase()) {
        case "h":
          router.push("/")
          break
        case "w":
          router.push("/writing")
          break
        case "p":
          router.push("/projects")
          break
        case "j":
          router.push("/jobs")
          break
        case "v":
          router.push("/videos")
          break
        // case "f":
        //   router.push("/photography")
        //   break
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [router])

  return (
    <nav className="flex items-center justify-between mb-12 text-sm">
      <div className="flex space-x-4">
        <Link
          href="/"
          className="hover:text-accent transition-colors duration-200"
        >
          [h] home
        </Link>
        <Link
          href="/writing"
          prefetch={true}
          className="hover:text-accent transition-colors duration-200"
        >
          [w] writing
        </Link>
        <Link
          href="/projects"
          className="hover:text-accent transition-colors duration-200"
        >
          [p] projects
        </Link>
        <Link
          href="/jobs"
          className="hover:text-accent transition-colors duration-200"
        >
          [j] jobs
        </Link>
        <Link
          href="/videos"
          className="hover:text-accent transition-colors duration-200"
        >
          [v] videos
        </Link>
        {/* <Link
          href="/photography"
          className="hover:text-accent transition-colors duration-200"
        >
          [f] photography
        </Link> */}
      </div>
    </nav>
  )
}