import Anthropic from '@anthropic-ai/sdk'

export async function POST(request) {
  const { code, language, apiKey } = await request.json()
  const client = new Anthropic({ apiKey })
  const message = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 2048,
    messages: [{
      role: 'user',
      content: `Review this ${language} code. Provide: 1) Overall quality score (1-10), 2) Key issues found, 3) Security concerns, 4) Performance improvements, 5) Specific refactoring suggestions with examples.\n\n\`\`\`${language}\n${code}\n\`\`\``
    }]
  })
  return Response.json({ review: message.content[0].text })
}
