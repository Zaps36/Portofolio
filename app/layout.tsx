import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Jerry Sebastian - Computer Science Student & Developer",
  description:
    "Portfolio of Jerry Sebastian, a Semester 5 Computer Science student at Bina Nusantara University. Passionate about IoT, AI/ML, and Web3 development.",
  generator: "v0.app",
  keywords: ["Jerry Sebastian", "Computer Science", "Bina Nusantara", "Developer", "IoT", "AI", "Web3"],
  authors: [{ name: "Jerry Sebastian" }],
  openGraph: {
    title: "Jerry Sebastian - Computer Science Student & Developer",
    description: "Portfolio showcasing projects in IoT, AI/ML, and Web3 development",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
            {children}
          </ThemeProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
