// Tremor cx, focusRing, focusInput, hasErrorInput (Apache-2.0), adapted for Vozia

import clsx, { type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cx(...args: ClassValue[]): string {
  return twMerge(clsx(...args))
}

// Yellow is only 1.4:1 on white, so on light surfaces ink draws focus and thin lines; on dark ones yellow does.
export const focusRing = [
  // base
  'outline outline-offset-2 outline-0 focus-visible:outline-2',
  // outline color
  'outline-gray-950 dark:outline-brand-500',
]

export const focusInput = [
  // base
  'focus:ring-2',
  // ring color
  'focus:ring-brand-200 dark:focus:ring-brand-500/30',
  // border color
  'focus:border-gray-950 dark:focus:border-brand-500',
]

/**
 * Text links look the same in both themes: a colored word with no line under it, whose color moves toward the main
 * text on hover. Yellow is only 1.4:1 on white, so light surfaces use the gold of the same scale (5.7:1).
 */
export const link =
  'font-medium text-brand-700 transition-colors hover:text-brand-900 dark:text-brand-400 dark:hover:text-brand-100'

export const hasErrorInput = [
  // base
  'ring-2',
  // border color
  'border-danger-500 dark:border-danger-700',
  // ring color
  'ring-danger-200 dark:ring-danger-700/30',
]
