import Link from 'next/link'

export default function TopNav() {
  return (
    <header className="w-full bg-gray-900 p-4 border-b border-gray-800">
      <div className="container flex items-center justify-between">
        <Link href="/dashboard" className="font-semibold">Wera</Link>
        <nav className="flex items-center gap-3">
          <Link href="/dashboard" className="text-sm text-gray-300">Dashboard</Link>
          <Link href="/auth" className="text-sm text-gray-300">Account</Link>
        </nav>
      </div>
    </header>
  )
}
