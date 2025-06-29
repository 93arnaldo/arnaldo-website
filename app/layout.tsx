import type { Metadata } from "next"
import { Geist_Mono } from "next/font/google"
import "./globals.css"
import { Navbar } from "./components/navbar"

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.arnaldovera.com"),
  title: {
    default: "Arnaldo Vera",
    template: "%s | Arnaldo Vera",
  },
  description: "I use data and software to solve real problems.",
  openGraph: {
    title: "Arnaldo Vera",
    description: "I use data and software to solve real problems.",
    url: "https://www.arnaldovera.com",
    siteName: "Arnaldo Vera",
    locale: "en_US",
    type: "website",
    // images: ["https://www.nexxel.dev/og/home"],
  },
  robots: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  twitter: {
    title: "Arnaldo Vera",
    card: "summary_large_image",
    creator: "@93arnaldo",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`${geistMono.variable} antialiased min-h-screen font-mono`}
      >
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  )
}