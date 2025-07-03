import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpLeft, ExternalLink } from "lucide-react"
import { ProjectItem } from "../../components/projects-list"
import { Metadata } from "next"

// Import projects data
import projectsJson from "../../data/projects.json"
const projectItems = projectsJson as ProjectItem[]

// Get project by slug
function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectItems.find(project => project.slug === slug)
}

// Generate static params for all projects
export async function generateStaticParams() {
  return projectItems.map((project) => ({
    slug: project.slug,
  }))
}

// Generate metadata for each project
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = getProjectBySlug(params.slug)
  
  if (!project) {
    return {
      title: "Project Not Found",
    }
  }

  return {
    title: `${project.title} - Projects`,
    description: project.shortDescription,
  }
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      {/* Back button */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-accent hover:underline mb-8 group"
      >
        <ArrowUpLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
        Back to projects
      </Link>

      {/* Project header */}
      <div className="mb-4">
        <h1 className="text-xl font-bold mb-4 text-white">
          {project.title}
        </h1>
        <p className="text-md text-gray-300 mb-4">
          {project.shortDescription}
        </p>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-gray-400">
          <span className="font-small">{project.role}</span>
          <span className="hidden sm:block">•</span>
          <span>{project.period}</span>
        </div>
      </div>

      {/* Hero Media */}
      {(project.media?.heroImage || project.media?.heroVideo) && (
        <div className="mb-8">
          <div className="relative aspect-video rounded-lg overflow-hidden">
            {project.media?.heroVideo ? (
              <video
                src={project.media.heroVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover rounded-lg"
                preload="auto"
              >
                Your browser does not support the video tag.
              </video>
            ) : project.media?.heroImage ? (
              <Image
                src={project.media.heroImage}
                alt={`${project.title} hero image`}
                fill
                className="object-cover"
                priority
              />
            ) : null}
          </div>
        </div>
      )}

      {/* External link */}
      <div className="mt-8 mb-6">
        <Link
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm inline-flex items-center gap-2 px-3 py-1 bg-accent text-black font-medium rounded-md hover:bg-accent/90 transition-colors duration-200"
        >
          View Project
          <ExternalLink className="w-4 h-4" />
        </Link>
      </div>


      {/* Project description */}
      {project.description && project.description.length > 0 && (
        <div className="mb-8">
          <h2 className="text-md font-semibold text-white mb-2">
            <span className="text-accent mr-2">*</span>
            Description
          </h2>
          <div className="space-y-3">
            {project.description.map((paragraph, index) => (
              <p key={index} className="text-gray-300 leading-relaxed text-justify">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      )}
      {/* Achievements */}
      {project.achievements && project.achievements.length > 0 && (
        <div className="mb-8">
          <h2 className="text-md font-semibold text-white mb-3">
            <span className="text-accent mr-2">*</span>
            Key Achievements
          </h2>
          <ul className="space-y-2">
            {project.achievements.map((achievement, index) => (
              <li key={index} className="text-gray-300 flex items-start">
                <span className="text-accent mr-2 mt-1.5">•</span>
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Technologies */}
      {project.technologies && project.technologies.length > 0 && (
        <div className="mb-8">
          <h2 className="text-md font-semibold text-white mb-3">
            <span className="text-accent mr-2">*</span>
            Technologies
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 text-sm bg-gray-800 text-gray-300 rounded-md border border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

        {/* Media Gallery */}
        {project.media?.gallery && project.media.gallery.length > 0 && (
        <div className="mb-8">
          <h2 className="text-md font-semibold text-white mb-4">
            <span className="text-accent mr-2">*</span>
            Project Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
            {project.media.gallery.map((item, index) => (
              <div key={index} className="group">
                {item.type === 'image' ? (
                  <div className="relative aspect-video rounded-lg overflow-hidden">
                    <Image
                      src={item.url}
                      alt={item.caption || `${project.title} image ${index + 1}`}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-video rounded-lg overflow-hidden">
                    <video
                      src={item.url}
                      controls
                      className="w-full h-full object-cover rounded-lg"
                      preload="metadata"
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}
                {item.caption && (
                  <p className="text-sm text-gray-400 mt-2">{item.caption}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    
    </div>
  )
} 