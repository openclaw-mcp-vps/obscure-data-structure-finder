import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Obscure Data Structure Finder — Find the Right Data Structure',
  description: 'Input your performance requirements and constraints, get recommendations for obscure but optimal data structures with implementation guides.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d8276baf-72e7-4ef5-a6f1-5fe92ce1f24c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-mono">
        {children}
      </body>
    </html>
  )
}
