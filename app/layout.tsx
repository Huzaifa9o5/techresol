import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TechreSol - Revolutionizing Technology, Easier Finance',
  description: 'Empowering businesses with cutting-edge fintech solutions that transform how you manage, invest, and grow your wealth.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white overflow-x-hidden`}>
        {children}
      </body>
    </html>
  )
}