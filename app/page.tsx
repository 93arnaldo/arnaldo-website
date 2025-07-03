import { Header } from "./components/header"
import { WorkList, WorkItem } from "./components/work-list"
import { ProjectsList, ProjectItem } from "./components/projects-list"
import { BlogSection } from "./components/blog-section"
import { LinksSection } from "./components/links-section"
import workData from "./data/work.json"
import projectData from "./data/projects.json"

const workItems = workData as WorkItem[]
const projectItems = projectData as ProjectItem[]

export default function HomePage() {
  return (
    <>
      <Header />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <WorkList 
          title="jobs" 
          items={workItems} 
          viewAllHref="/jobs"
          viewAllText="all jobs"
        />
        <ProjectsList
          title="projects"
          items={projectItems}
          viewAllHref="/projects"
          viewAllText="all projects"
        />
        <BlogSection />
      </div>
      <LinksSection />
    </>
  )
}