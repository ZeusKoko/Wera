import './globals.css'
import { ReactNode } from 'react'
import { TopNav } from '../components'

export const metadata = {
  title: 'Wera — Job Hunt Tracker',
  description: 'Save jobs and generate AI cover letters'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-weraBg text-gray-200 font-poppins">
        <TopNav />
        <main>{children}</main>
      </body>
    </html>
  )
}
