import { Header } from "./components/header"
import { Item, SectionList } from "./components/section-list"
import { BlogSection } from "./components/blog-section"
import { LinksSection } from "./components/links-section"
import workData from "./data/work.json"
import projectData from "./data/projects.json"

const workItems: Item[] = workData
const projectItems: Item[] = projectData

export default function HomePage() {
  return (
    <>
      <Header />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <SectionList 
          title="work" 
          items={workItems} 
          viewAllHref="/work"
          viewAllText="all work"
        />
        <SectionList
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