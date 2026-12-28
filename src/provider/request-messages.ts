import type { Message, RequestMessage } from '@deepseek-ai/dsh-llm'

/**
 * DSH 0.4 accepts durable `Message`s and transient `RequestUserInput`s in
 * `GenerateOptions.messages`. The plugin only reads and forwards content; it
 * does not own the transcript. Keep one-shot inputs one-shot: minting an id or
 * a user source here would make a legacy hand-built one-shot look like durable
 * human history and could reuse the main session's agy conversation.
 *
 * Runtime shapes are compatible (`id` and `source` were already optional for
 * hand-built messages before 0.4), so this is purely a typed view.
 */
export function asProviderMessages(messages: readonly RequestMessage[]): readonly Message[] {
  return messages as unknown as readonly Message[]
}
