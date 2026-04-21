import { callOpenAI } from "../providers/openai"
import { callMistral } from "../providers/mistral"
import { callAnthropic } from "../providers/anthropic"
import { callGemini } from "../providers/gemini"

export type AIProvider =
  | "openai"
  | "mistral"
  | "anthropic"
  | "gemini"

type AIClientOptions = {
  apiKey: string
  provider: AIProvider
}

export class AIClient {
  private apiKey: string
  private provider: AIProvider

  constructor(options: AIClientOptions) {
    this.apiKey = options.apiKey
    this.provider = options.provider
  }

  async chat(prompt: string) {
    switch (this.provider) {
      case "openai":
        return callOpenAI(this.apiKey, prompt)

      case "mistral":
        return callMistral(this.apiKey, prompt)

      case "anthropic":
        return callAnthropic(this.apiKey, prompt)

      case "gemini":
        return callGemini(this.apiKey, prompt)

      default:
        throw new Error("Provider not supported")
    }
  }
}