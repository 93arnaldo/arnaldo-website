import { ScrambleText } from "./scramble-text"
import { MapPin, Building2 } from "lucide-react"

export function Header() {
  return (
    <header className="mb-16 space-y-4">
      <h1 className="text-2xl font-bold mb-4 animate-fade-in text-white">
        <span className="inline-block">
          <ScrambleText text="Arnaldo Vera" />
        </span>
      </h1>
      <div className="flex flex-col gap-2 text-gray-400">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          Barcelona, Spain
        </div>
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4" />
          Founder @ Sastre // PM @ Schneider Electric
        </div>
      </div>
      <p className="leading-relaxed animate-fade-in-up text-justify">  
        I like running, asking questions and writing code, but not at the same time.
      </p>
      <p className="leading-relaxed animate-fade-in-up text-justify">
      With a foundation in mechanical engineering and an MSc 
      in data analytics, I specialize in building and help build
      systems that bridge the hardware and software worlds. 
      From programming robotic arms or deploying machine learning models 
      to guide product development through user understanding with analytics,
      I thrive at the intersection of engineering, data and product.

      When I'm not solving problems, you'll find me experimenting with new tools, sketching ideas, doing sports or reading.
      </p>
    </header>
  )
}