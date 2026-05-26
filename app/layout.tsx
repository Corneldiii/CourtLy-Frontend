// app/layout.tsx
import type { Metadata } from "next"
import "./globals.css" // Your global Tailwind styles

export const metadata: Metadata = {
  title: "CourtLy",
  description: "Built with Next.js",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}