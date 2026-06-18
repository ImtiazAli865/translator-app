export async function POST(request) {
  const { text, direction } = await request.json()

  const prompt = direction === 'en-to-ur'
    ? `Translate this English text to Urdu. Only give the translation, nothing else:\n\n${text}`
    : `Translate this Urdu text to English. Only give the translation, nothing else:\n\n${text}`

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }]
    })
  })

  const data = await response.json()
  const translation = data.content[0].text

  return Response.json({ translation })
}