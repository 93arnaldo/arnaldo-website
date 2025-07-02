import { ProjectItem, ProjectItemComponent } from "../components/projects-list"
import projectData from "../data/projects.json"
import { Metadata } from "next"

const projectItems: ProjectItem[] = projectData

export default function ProjectsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-2">
        <h1 className="text-2xl font-bold mb-12 text-white">
          <span className="text-accent mr-2">*</span>
          projects
        </h1>
      </div>

      <div className="space-y-6">
        {projectItems.map((project) => (
          <ProjectItemComponent key={project.title} project={project} />
        ))}
      </div>
    </div>
  )
}

export const metadata: Metadata = {
  title: "Projects",
  description: "Some of the projects I've worked on.",
  openGraph: {
    images: [
      {
        url: "https://www.nexxel.dev/og/home?title=projects",
      },
    ],
  },
}