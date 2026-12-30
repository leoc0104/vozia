import { pino, stdSerializers, type DestinationStream, type Logger } from 'pino'

export type { Logger }

export function createLogger(level = 'info', pretty = false, destination?: DestinationStream): Logger {
  return pino(
    {
      level,
      // An Error's message and stack are not enumerable: without this, { error } logs everything but the reason.
      serializers: { error: stdSerializers.err },
      ...(pretty ? { transport: { target: 'pino-pretty' } } : {}),
    },
    destination,
  )
}

export function silentLogger(): Logger {
  return pino({ level: 'silent' })
}
