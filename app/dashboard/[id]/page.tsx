import { useState } from 'react'

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const [letter, setLetter] = useState<string | null>(null)

  async function generate() {
    setLetter('Generating...')
    // Placeholder: call API later
    const res = await fetch(`/api/generate-cover-letter`, { method: 'POST', body: JSON.stringify({ jobId: params.id }) })
    if (res.ok) {
      const data = await res.json()
      setLetter(data.text || 'No letter returned')
    } else {
      setLetter('Error generating letter')
    }
  }

  return (
    <div className="min-h-screen container py-8">
      <div className="flex items-start gap-6">
        <div className="flex-1">
          <h2 className="text-2xl font-semibold mb-2">Job Title</h2>
          <p className="text-sm text-gray-400">Company • Link</p>
          <div className="mt-6">
            <button onClick={generate} className="px-4 py-2 bg-weraAccent text-black rounded">Generate Cover Letter</button>
          </div>
        </div>
        <aside className="w-96 bg-gray-900 p-4 rounded">
          <h3 className="font-semibold mb-2">Notes</h3>
          <p className="text-sm text-gray-400">No notes yet.</p>
        </aside>
      </div>

      <div className="mt-8">
        <h3 className="font-semibold mb-2">Generated Cover Letter</h3>
        <div className="bg-gray-800 p-4 rounded min-h-[120px]">{letter ?? <p className="text-gray-400">No letter yet.</p>}</div>
      </div>
    </div>
  )
}
