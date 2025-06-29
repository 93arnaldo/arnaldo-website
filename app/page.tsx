import { Header } from "./components/header"
import { Item, SectionList } from "./components/section-list"
import { BlogSection } from "./components/blog-section"
import { LinksSection } from "./components/links-section"

const workItems: Item[] = [
  {
    title: "Sastre",
    role: "Founder",
    period: "Jan 2025 - present",
    description:
      "Cursor for Marketing, Sales and Product.", 
    href: "https://sastre.app",
  },
  {
    title: "Schneider Electric",
    role: "Product Manager",
    period: "Aug 2024 - present",
    description:
      "Building the Cloud Data Platform for Schneider Electric's IoT products", 
    href: "https://www.se.com/ww/en/work/campaign/innovation/platform/",
  },
  {
    title: "MongoDB",
    role: "Technical Solutions Consultant - IoT & Automotive",
    period: "Feb 2023 - Aug 2024",
    description:
      "Helping customers with their MongoDB deployments and migrations",
    href: "https://www.mongodb.com/",
  },
]

const projectItems = [
  {
    title: "create-t3-app",
    role: "creator and maintainer",
    description:
      "open-source project for initializing full-stack next.js apps. 24k+ stars, 200+ contributors",
    href: "https://create.t3.gg",
  },
  {
    title: "mini-git",
    role: "creator",
    description: "simplified version of git from scratch",
    href: "https://github.com/nexxeln/mini-git",
  },
]

export default function HomePage() {
  return (
    <>
      <Header />
      <SectionList title="work" items={workItems} />
      <SectionList
        title="projects"
        items={projectItems}
        viewAllHref="/projects"
        viewAllText="all projects"
      />
      <BlogSection />
      <LinksSection />
    </>
  )
}