import Link from 'next/link'

export default function AuthPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-md w-96">
        <h2 className="text-2xl font-semibold mb-4">Sign in to Wera</h2>
        <p className="text-sm text-gray-300 mb-6">This is a placeholder. We'll wire Supabase auth here.</p>
        <div className="flex gap-2">
          <button className="flex-1 px-4 py-2 rounded bg-weraAccent text-black">Sign in</button>
          <Link href="/" className="px-4 py-2 rounded border">Back</Link>
        </div>
      </div>
    </div>
  )
}
