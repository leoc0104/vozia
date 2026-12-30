import { describe, expect, it } from 'vitest'
import { createLogger } from '../src/logger.js'
import { ProviderError } from '../src/pipeline/errors.js'

describe('createLogger', () => {
  it('writes why something failed, not only that it did', () => {
    const lines: string[] = []
    const log = createLogger('info', false, { write: (line) => void lines.push(line) })
    const error = new ProviderError('elevenlabs', 'The ElevenLabs subscription has an unpaid invoice.', { status: 401 })
    log.error({ error }, 'dub failed')
    expect(JSON.parse(lines[0]!)).toMatchObject({
      msg: 'dub failed',
      error: { message: 'The ElevenLabs subscription has an unpaid invoice.', provider: 'elevenlabs', status: 401 },
    })
  })
})
