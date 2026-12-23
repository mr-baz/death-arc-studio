import type React from "react"
import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./fonts.css"
import "./globals.css"

export const metadata: Metadata = {
  title: "Death Arc Studio — Games",
  description:
    "Death Arc Studio makes arcade, strategy and tower-defense games. Tic Tac Toe 2 is out now on Google Play; more games are on the way.",
  generator: "Death Arc Studio",
  openGraph: {
    title: "Death Arc Studio — Games",
    description:
      "Arcade, strategy and tower-defense games. Tic Tac Toe 2 is out now on Google Play.",
    type: "website",
    images: [{ url: "/posters/tic-tac-toe-2.jpg", width: 324, height: 720, alt: "Tic Tac Toe 2 gameplay" }],
  },
  twitter: {
    card: "summary",
    title: "Death Arc Studio — Games",
    description:
      "Arcade, strategy and tower-defense games. Tic Tac Toe 2 is out now on Google Play.",
    images: ["/posters/tic-tac-toe-2.jpg"],
  },
  icons: {
    icon: "/placeholder-logo.png",
    shortcut: "/placeholder-logo.png",
    apple: "/placeholder-logo.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#0b1220",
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
