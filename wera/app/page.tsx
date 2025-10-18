import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="container text-center py-20">
        <h1 className="text-4xl font-bold mb-4">Wera</h1>
        <p className="text-lg text-gray-300 mb-8">Track job applications and generate AI-powered cover letters.</p>
        <div className="flex gap-4 justify-center">
          <Link href="/auth" className="px-6 py-3 rounded bg-weraAccent text-black font-semibold">Get Started</Link>
          <Link href="/dashboard" className="px-6 py-3 rounded border border-gray-700 text-gray-200">Dashboard</Link>
        </div>
      </div>
    </main>
  )
}
