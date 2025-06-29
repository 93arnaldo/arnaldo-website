import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

// Hard-coded placeholder blog posts
const posts = [
  {
    slug: "getting-started-with-nextjs",
    url: "https://medium.com/@yourusername/getting-started-with-nextjs",
    metadata: {
      title: "Getting Started with Next.js Development",
      date: "2024-01-15"
    }
  },
  {
    slug: "building-modern-web-apps",
    url: "https://dev.to/yourusername/building-modern-web-apps",
    metadata: {
      title: "Building Modern Web Applications",
      date: "2024-01-10"
    }
  },
  {
    slug: "typescript-best-practices",
    url: "https://www.mongodb.com/developer/languages/typescript/typescript-best-practices",
    metadata: {
      title: "TypeScript Best Practices for Developers",
      date: "2024-01-05"
    }
  },
  {
    slug: "react-performance-optimization",
    url: "https://wordpress.com/blog/react-performance-tips",
    metadata: {
      title: "React Performance Optimization Tips",
      date: "2023-12-28"
    }
  },
  {
    slug: "web-development-trends-2024",
    url: "https://hashnode.dev/@yourusername/web-development-trends-2024",
    metadata: {
      title: "Web Development Trends for 2024",
      date: "2023-12-20"
    }
  }
]
  .sort(
    (a, b) =>
      new Date(b.metadata.date).getTime() - new Date(a.metadata.date).getTime()
  )
  .slice(0, 4)

export function BlogSection() {
  return (
    <section className="mb-16 animate-fade-in-up">
      <h2 className="text-2xl font-bold mb-6 flex items-center text-white">
        <span className="text-accent mr-2">*</span>
        blog
      </h2>
      <div className="space-y-4">
        {posts.map((post, index) => (
          <div key={index} className="flex justify-between items-center group">
            <Link
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-200 hover:text-accent transition-colors duration-200"
            >
              {post.metadata.title.toLowerCase()}
            </Link>
            <span className="text-sm text-gray-400">
              {formatDate(post.metadata.date)}
            </span>
          </div>
        ))}
      </div>
      <Link
        href="/blog"
        className="inline-flex items-center gap-1 mt-6 text-accent hover:underline group"
      >
        all posts{" "}
        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
      </Link>
    </section>
  )
}

function formatDate(dateString: string) {
  return new Date(dateString)
    .toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    .toLowerCase()
}