import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import workData from "../data/work.json"
import { Metadata } from "next"

export type WorkItem = {
  title: string
  href: string
  role: string
  period: string
  description: string
  achievements: string[]
  technologies: string[]
}

function WorkItemComponent({ work }: { work: WorkItem }) {
  return (
    <article className="border-b border-gray-800 pb-6 last:border-b-0">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 group">
        <div className="flex-1">
          <Link
            href={work.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <h3 className="text-md font-medium text-gray-200 hover:text-accent transition-colors duration-200 group-hover:text-accent">
              {work.title}
            </h3>
          </Link>
          <p className="text-gray-300 mt-1">{work.description}</p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-400 mt-1">
            <span>{work.role}</span>
            <span className="hidden sm:block">•</span>
            <span>{work.period}</span>
          </div>
          
          {/* {work.achievements && work.achievements.length > 0 && (
            <div className="mt-3">
              <h4 className="text-sm font-medium text-gray-300 mb-1">Key Achievements</h4>
              <ul className="space-y-1">
                {work.achievements.map((achievement, index) => (
                  <li key={index} className="text-sm text-gray-400 flex items-start gap-2">
                    <span className="text-accent mt-0.5">•</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {work.technologies && work.technologies.length > 0 && (
            <div className="mt-3">
              <h4 className="text-sm font-medium text-gray-300 mb-1">Technologies</h4>
              <div className="flex flex-wrap gap-1">
                {work.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-2 py-0.5 text-xs bg-gray-800 text-gray-300 rounded border border-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )} */}
        </div>
        <div className="flex items-center gap-3 sm:gap-4 sm:mt-0 mt-2">
          <Link
            href={work.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </article>
  )
}

const workItems: WorkItem[] = workData

export default function JobsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-2">
        <h1 className="text-2xl font-bold mb-12 text-white">
          <span className="text-accent mr-2">*</span>
          jobs
        </h1>
      </div>

      <div className="space-y-6">
        {workItems.map((work) => (
          <WorkItemComponent key={work.title} work={work} />
        ))}
      </div>
    </div>
  )
}

export const metadata: Metadata = {
  title: "Jobs",
  description: "My professional experience and career journey.",
  openGraph: {
    images: [
      {
        url: "https://www.arnaldovera.com/og/home?title=work",
      },
    ],
  },
}
