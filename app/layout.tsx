// app/layout.tsx
import type { Metadata } from "next"
import "./globals.css" // Your global Tailwind styles
import Script from "next/script"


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
      <body>{children}

        <Script
          src="https://app.sandbox.midtrans.com/snap/snap.js"
          data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
          strategy="beforeInteractive"
        />
      </body>

    </html>
  )
}