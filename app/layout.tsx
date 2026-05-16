import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ThemeProvider } from "next-themes"
import "./globals.css"

export const metadata: Metadata = {
  title: "Abderaouf SAHEB — Senior Product Designer & UI/UX Expert",
  description: "Senior Product Designer specializing in UI/UX design, design systems, and product strategy. Creating premium digital experiences for startups and enterprise clients worldwide.",
  keywords: ["Product Designer", "UI/UX Designer", "Design Systems", "Software Engineer", "Portfolio"],
  authors: [{ name: "Abderaouf SAHEB" }],
  openGraph: {
    title: "Abderaouf SAHEB — Senior Product Designer",
    description: "Premium digital experiences crafted with precision and creativity.",
    type: "website",
    locale: "en_US",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}