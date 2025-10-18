import { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '../../lib/supabaseClient'
import OpenAI from 'openai'

const openaiApiKey = process.env.OPENAI_API_KEY || ''
const supabaseServiceRole = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()

  const body = req.body ? (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) : {}
  const { jobId } = body

  // Basic validation
  if (!jobId) return res.status(400).json({ error: 'jobId required' })

  // If OpenAI key missing, return a mocked letter
  if (!openaiApiKey) {
    const mock = `Dear Hiring Manager,\n\nI am excited to apply for the role. (Mocked response - set OPENAI_API_KEY to enable real generation)`
    // Save to Supabase if service role key present
    if (supabaseServiceRole) {
      const supabaseAdmin = (await import('@supabase/supabase-js')).createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', supabaseServiceRole)
      await supabaseAdmin.from('cover_letters').insert({ job_id: jobId, content: mock })
    }
    return res.status(200).json({ text: mock })
  }

  try {
    const client = new OpenAI({ apiKey: openaiApiKey })
    const prompt = `Write a professional cover letter for job id ${jobId}. Keep it concise and tailored.`
    const completion = await client.chat.completions.create({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }], max_tokens: 800 })
    const text = completion.choices?.[0]?.message?.content || ''

    // Save to Supabase using service role if available
    if (supabaseServiceRole) {
      const supabaseAdmin = (await import('@supabase/supabase-js')).createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', supabaseServiceRole)
      await supabaseAdmin.from('cover_letters').insert({ job_id: jobId, content: text })
    }

    return res.status(200).json({ text })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'generation_failed' })
  }
}
