import Link from 'next/link'

export default function AddJobPage() {
  return (
    <div className="min-h-screen container py-8">
      <div className="max-w-xl bg-gray-800 p-6 rounded">
        <h2 className="text-xl font-semibold mb-4">Add Job</h2>
        <form className="space-y-3">
          <input placeholder="Title" className="w-full p-2 bg-gray-900 rounded" />
          <input placeholder="Company" className="w-full p-2 bg-gray-900 rounded" />
          <input placeholder="Link" className="w-full p-2 bg-gray-900 rounded" />
          <input placeholder="Deadline" type="date" className="w-full p-2 bg-gray-900 rounded" />
          <textarea placeholder="Notes" className="w-full p-2 bg-gray-900 rounded" />
          <div className="flex gap-2 justify-end">
            <Link href="/dashboard" className="px-4 py-2 border rounded">Cancel</Link>
            <button type="button" className="px-4 py-2 bg-weraAccent text-black rounded">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}
