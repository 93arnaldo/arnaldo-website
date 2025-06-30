import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export type ProjectItem = {
  title: string
  description: string
  role: string
  period: string
  achievements: string[]
  technologies: string[]
  href: string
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
        {items.map((item, index) => (
          <div key={item.title} className="group">
            <Link href={item.href} target="_blank">
              <h3 className="text-md font-semibold mb-1 text-white group-hover:text-accent transition-colors duration-200">
                {item.title}
              </h3>
              <p className="text-gray-300">{item.description}</p>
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
    <div className="border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-colors duration-200 group">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
        <div className="flex-1">
          <Link href={project.href} target="_blank" className="group-hover:text-accent transition-colors duration-200">
            <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
              {project.title}
              <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </h3>
          </Link>
          <p className="text-gray-300 mb-2">{project.description}</p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-400">
            <span>{project.role}</span>
            <span className="hidden sm:block">•</span>
            <span>{project.period}</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-gray-300 mb-2">Key Achievements</h4>
          <ul className="space-y-1">
            {project.achievements.map((achievement, index) => (
              <li key={index} className="text-sm text-gray-400 flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-300 mb-2">Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs bg-gray-800 text-gray-300 rounded-md border border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
} 