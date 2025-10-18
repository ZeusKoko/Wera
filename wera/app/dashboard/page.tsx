import Link from 'next/link'

export default function DashboardPage() {
  return (
    <div className="min-h-screen container py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Your Jobs</h2>
        <div className="flex gap-2">
          <Link href="/dashboard/add" className="px-4 py-2 bg-weraAccent text-black rounded">Add Job</Link>
          <button className="px-4 py-2 border rounded">Generate Cover Letter</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Placeholder Job Cards */}
        {[1, 2, 3].map((id) => (
          <Link key={id} href={`/dashboard/${id}`} className="block p-4 bg-gray-800 rounded">
            <h3 className="font-semibold">Product Designer</h3>
            <p className="text-sm text-gray-400">Example Company</p>
            <p className="text-xs text-gray-500 mt-2">Deadline: 2025-12-31</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
