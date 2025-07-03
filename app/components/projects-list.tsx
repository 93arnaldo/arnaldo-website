import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export type ProjectItem = {
  title: string
  slug: string
  shortDescription: string
  description: string[]
  role: string
  period: string
  achievements: string[]
  technologies: string[]
  href: string
  media?: {
    heroImage?: string
    heroVideo?: string
    heroYouTube?: string
    images?: string[]
    videos?: string[]
    gallery?: Array<{
      url: string
      type: 'image' | 'video' | 'youtube'
      caption: string
    }>
  }
}

type ProjectsListProps = {
  title: string
  items: ProjectItem[]
  viewAllHref?: string
  viewAllText?: string
}

export function ProjectsList({
  title,
  items,
  viewAllHref,
  viewAllText,
}: ProjectsListProps) {
  return (
    <section className="mb-16 animate-fade-in-up">
      <h2 className="text-md font-bold mb-3 flex items-center text-white">
        <span className="text-accent mr-2">*</span> {title}
      </h2>
      <div className="space-y-8">
        {items.slice(0, 3).map((item, index) => (
          <div key={item.title} className="group">
            <Link href={`/projects/${item.slug}`}>
              <h3 className="text-md font-semibold mb-1 text-white group-hover:text-accent transition-colors duration-200">
                {item.title}
              </h3>
              <p className="text-gray-300">{item.shortDescription}</p>
            </Link>
          </div>
        ))}
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="inline-flex items-center gap-1 mt-6 text-accent hover:underline group"
        >
          {viewAllText}{" "}
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      )}
    </section>
  )
}

export function ProjectItemComponent({ project }: { project: ProjectItem }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="block"
    >
      <article className="border-b border-gray-800 pb-6 last:border-b-0 group cursor-pointer hover:bg-gray-900/20 hover:outline hover:outline-1 hover:outline-accent rounded-sm p-3 -m-3">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
          <div className="flex-1">
            <h3 className="text-md font-medium text-gray-200 group-hover:text-accent transition-colors duration-200">
              {project.title}
            </h3>
            <p className="text-gray-300 mt-1">{project.shortDescription}</p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-400 mt-1">
              <span>{project.role}</span>
              <span className="hidden sm:block">•</span>
              <span>{project.period}</span>
            </div>
            

            {project.technologies && project.technologies.length > 0 && (
              <div className="mt-3">
                <h4 className="text-sm font-medium text-gray-300 mb-1">Technologies</h4>
                <div className="flex flex-wrap gap-1">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-2 py-0.5 text-xs bg-gray-800 text-gray-300 rounded border border-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center gap-3 sm:gap-4 sm:mt-0 mt-2">
            <ArrowUpRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </div>
      </article>
    </Link>
  )
} 