import { LlmError } from '@deepseek-ai/dsh-llm'

/**
 * Build an LlmError carrying a plugin-owned failure code.
 *
 * DSH 0.4 narrowed the LlmError constructor to built-in codes, while
 * LlmError.fromFailure keeps the runtime's support for plugin codes.
 */
export function llmError(message: string, code: string): LlmError {
  return LlmError.fromFailure({ message, code })
}
