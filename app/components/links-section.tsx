import Link from "next/link"

const links = [
  { title: "email", href: "mailto:arnaldo.vera.g@gmail.com" },
  { title: "x.com", href: "https://x.com/93arnaldo" },
  { title: "github", href: "https://github.com/93arnaldo" },
  { title: "linkedin", href: "https://www.linkedin.com/in/arnaldovera" },
  // { title: "book a call", href: "https://cal.com/arnaldovera" },
]

export function LinksSection() {
  return (
    <section className="animate-fade-in-up">
      <p className="text-md font-bold mb-6 flex items-center text-white">
        <span className="text-accent mr-2">*</span> contact
      </p>
      <div className="flex flex-wrap gap-4 text-md">
        {links.map((link, index) => (
          <Link
            key={index}
            href={link.href}
            className="text-gray-400 hover:text-accent transition-colors duration-200"
          >
            {link.title}
          </Link>
        ))}
      </div>
    </section>
  )
}