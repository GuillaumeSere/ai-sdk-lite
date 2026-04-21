import { ChatMessage } from "./types"

export async function callOpenAI(apiKey: string, prompt: string) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt } as ChatMessage],
    }),
  })

  const data = await res.json()
  return data?.choices?.[0]?.message?.content
}