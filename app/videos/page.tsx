import Link from "next/link"
import { ArrowUpRight, ArrowLeft } from "lucide-react"
import videosData from "../data/videos.json"

const allVideos = videosData.sort(
  (a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
)

function formatDate(dateString: string) {
  return new Date(dateString)
    .toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    .toLowerCase()
}

export default function VideosPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-2">
        
        <h1 className="text-2xl font-bold mb-12 text-white">
          <span className="text-accent mr-2 ">*</span>
          videos
        </h1>
      </div>

      <div className="space-y-6">
        {allVideos.map((video, index) => (
          <article key={index} className="border-b border-gray-800 pb-6 last:border-b-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 group">
              <div className="flex-1">
                <Link
                  href={video.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <h2 className="text-md font-medium text-gray-200 hover:text-accent transition-colors duration-200 group-hover:text-accent">
                    {video.title}
                  </h2>
                  <p className="text-sm text-gray-400 mt-1">
                    {video.place}
                  </p>
                </Link>
              </div>
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="text-sm text-gray-400 whitespace-nowrap">
                  {formatDate(video.date)}
                </span>
                <Link
                  href={video.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {allVideos.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No videos found.</p>
        </div>
      )}
    </div>
  )
} 