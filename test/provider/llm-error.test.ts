import assert from 'node:assert/strict'
import { test } from 'node:test'
import { LlmError } from '@deepseek-ai/dsh-llm'
import { llmError } from '../../src/provider/llm-error.ts'

test('llmError preserves plugin-owned failure codes with DSH 0.4 LlmError', () => {
  const error = llmError('upstream failed', 'AGY_ERROR')

  assert.ok(error instanceof LlmError)
  assert.equal(error.code, 'AGY_ERROR')
  assert.equal(error.message, 'upstream failed')
})
