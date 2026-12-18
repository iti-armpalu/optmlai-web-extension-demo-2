import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import './globals.css'
import { OptmlProvider } from '@/components/core/optml-provider'


// Optml design system: Inter for everything, Geist Mono for IDs and dimensions.
const inter = Inter({ variable: '--font-inter', subsets: ['latin'], axes: ['opsz'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Optml',
  description: 'Optml creative testing environment',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {/* Optml overlay — lives outside page content so it works on any route */}
        <OptmlProvider />
      </body>
    </html>
  )
}