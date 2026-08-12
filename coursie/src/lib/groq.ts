import Groq from 'groq-sdk'

// Initialize Groq client
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
})

/**
 * Generate content using Groq (Llama 3.3 70B) with automatic retry on rate limits.
 * Free tier: 30 RPM, 14,400 req/day, 131,072 token context window.
 */
export async function generateWithRetry(
  prompt: string,
  maxRetries: number = 3
): Promise<string> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const completion = await groq.chat.completions.create({
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        model: 'llama-3.3-70b-versatile',
        temperature: 0.7,
        max_completion_tokens: 4096,
      })

      return completion.choices[0]?.message?.content || ''
    } catch (error: any) {
      const errorMsg = error?.message || error?.toString() || ''
      const errorStatus = error?.status || error?.statusCode || 0
      const isRateLimit = errorStatus === 429 ||
                          errorMsg.includes('429') ||
                          errorMsg.includes('rate_limit') ||
                          errorMsg.includes('Too Many Requests')

      if (isRateLimit && attempt < maxRetries) {
        const delays = [10000, 30000, 60000]
        const delay = delays[attempt] || 60000
        console.log(`Groq rate limited. Waiting ${delay / 1000}s before retry... (attempt ${attempt + 1}/${maxRetries})`)
        await new Promise(resolve => setTimeout(resolve, delay))
        continue
      }
      throw error
    }
  }
  throw new Error('Max retries exceeded')
}

/**
 * Chat with Groq using conversation history.
 */
export async function chatWithHistory(
  messages: Array<{ role: string; content: string }>,
  systemPrompt?: string
): Promise<string> {
  const groqMessages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = []

  if (systemPrompt) {
    groqMessages.push({ role: 'system', content: systemPrompt })
  }

  for (const msg of messages) {
    const role = msg.role === 'model' ? 'assistant' : (msg.role as 'user' | 'assistant' | 'system')
    if (role !== 'system') {
      groqMessages.push({ role, content: msg.content })
    }
  }

  const completion = await groq.chat.completions.create({
    messages: groqMessages,
    model: 'llama-3.3-70b-versatile',
    temperature: 0.7,
    max_completion_tokens: 1000,
  })

  return completion.choices[0]?.message?.content || ''
}
