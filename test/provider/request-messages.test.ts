import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createUserMessage, type RequestUserInput } from '@deepseek-ai/dsh-llm'
import { asProviderMessages } from '../../src/provider/request-messages.ts'

test('asProviderMessages preserves identity and shape for durable and one-shot inputs', () => {
  const durable = createUserMessage({
    source: { kind: 'user' },
    content: [{ type: 'text', text: 'durable turn' }],
  })
  const oneShot: RequestUserInput = {
    role: 'user',
    content: [{ type: 'text', text: 'one-shot turn' }],
  }
  const input = [durable, oneShot]

  const messages = asProviderMessages(input)

  assert.equal(messages, input, 'the request array is not copied')
  assert.equal(messages[0], durable, 'a durable message must keep its identity')
  assert.equal(messages[1], oneShot, 'a one-shot input must keep its shape')
  assert.equal('id' in oneShot, false)
  assert.equal('source' in oneShot, false)
})
