import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HealthCare Platform - Quality Medical Services',
  description: 'Access quality healthcare services online. Book appointments with doctors, find blood donors, and emergency medical assistance.',
  keywords: ['healthcare', 'doctors', 'appointments', 'medical', 'blood bank', 'emergency'],
  openGraph: {
    title: 'HealthCare Platform',
    description: 'Access quality healthcare services online.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0066FF',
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
