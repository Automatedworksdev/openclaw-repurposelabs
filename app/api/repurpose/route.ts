import { NextRequest, NextResponse } from 'next/server'
import { OpenAI } from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { content, formats } = await request.json()

    if (!content || !formats?.length) {
      return NextResponse.json(
        { error: 'Missing content or formats' },
        { status: 400 }
      )
    }

    const outputs = []
    for (const format of formats) {
      const prompt = `
Repurpose the following content for ${format}:

CONTENT:
${content}

INSTRUCTIONS:
1. Preserve the core message and key points
2. Adapt tone and style for ${format} platform
3. Optimize for engagement and SEO
4. Include appropriate formatting (hashtags, emojis, etc.)
5. Keep it concise but impactful

OUTPUT:
`

      const completion = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          { role: 'system', content: 'You are an expert content repurposing specialist.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      })

      outputs.push({
        format,
        content: completion.choices[0]?.message?.content || '',
        suggestions: [
          'Consider adding a question to increase engagement',
          'Include 2‑3 relevant hashtags',
          'Add a clear call‑to‑action',
        ],
      })
    }

    return NextResponse.json({ outputs })
  } catch (error) {
    console.error('Repurpose API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}