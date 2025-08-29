import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "CUENT AI | AI Technology",
  description: "AI Software that converts any text into two ready-to-publish formats: audio narration with studio and video quality, so that authors can reach listeners and viewers without expensive recordings or editions.",
  keywords: ["AI", "Machine Learning", "Technology", "Consulting", "Innovation"],
  authors: [{ name: "CUENT AI Team" }],
  creator: "CUENT AI",
  publisher: "CUENT AI",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "CUENT AI | AI Technology",
    siteName: "CUENT AT",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
