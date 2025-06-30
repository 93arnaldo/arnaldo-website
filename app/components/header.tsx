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
      <p className="leading-relaxed animate-fade-in-up">
        i&apos;m a 19 y/o cs undergrad student. i love building things and
        solving problems. i enjoy language design, theoretical computer science
        and i live on the terminal. if i&apos;m not coding, i&apos;m probably
        doing cardistry, watching movies or obsessing over mechanical keyboards.
      </p>
    </header>
  )
}