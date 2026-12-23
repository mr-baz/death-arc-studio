import type React from "react"
import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./fonts.css"
import "./globals.css"

const description =
  "Death Arc Studio is an independent game studio making arcade, strategy and tower-defense games. Tic Tac Toe 2 and Lastbit are out now; seven more games are on the way."

export const metadata: Metadata = {
  metadataBase: new URL("https://deatharc.com"),
  title: "Death Arc Studio — Arcade, strategy and tower-defense games",
  description,
  generator: "Death Arc Studio",
  openGraph: {
    title: "Death Arc Studio",
    description,
    type: "website",
    images: [{ url: "/posters/tic-tac-toe-2.jpg", width: 324, height: 721, alt: "Tic Tac Toe 2 gameplay" }],
  },
  twitter: {
    card: "summary",
    title: "Death Arc Studio",
    description,
    images: ["/posters/tic-tac-toe-2.jpg"],
  },
  icons: {
    icon: "/placeholder-logo.png",
    shortcut: "/placeholder-logo.png",
    apple: "/placeholder-logo.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#192229",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/FamiljenGrotesk.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Anybody.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://pub-0f41f92617a344ca9cd73e0c61a67b6c.r2.dev" />
      </head>
      <body className="font-sans antialiased">
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
