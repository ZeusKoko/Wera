import Link from 'next/link'

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 p-4 rounded">
      <nav className="flex flex-col gap-2">
        <Link href="/dashboard" className="text-sm">All Jobs</Link>
        <Link href="/dashboard/add" className="text-sm">Add Job</Link>
      </nav>
    </aside>
  )
}
