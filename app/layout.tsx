import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Creative Portfolio ? Graphic Designer',
  description: 'A 3D-animated portfolio showcasing graphic design work and creative explorations.',
  metadataBase: new URL('https://agentic-1c6e312c.vercel.app'),
  openGraph: {
    title: 'Creative Portfolio ? Graphic Designer',
    description: '3D-animated portfolio showcasing brand, illustration, and motion.',
    url: 'https://agentic-1c6e312c.vercel.app',
    siteName: 'Creative Portfolio',
    images: [],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Creative Portfolio ? Graphic Designer',
    description: '3D-animated portfolio showcasing brand, illustration, and motion.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-brand-dark text-white antialiased`}>{children}</body>
    </html>
  )
}
