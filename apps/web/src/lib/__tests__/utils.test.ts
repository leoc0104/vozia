import { cx, focusInput, focusRing, hasErrorInput, link } from '../utils'

describe('cx', () => {
  it('joins truthy classes and lets later Tailwind classes win', () => {
    expect(cx('px-2 py-1', false, null, 'px-4')).toBe('py-1 px-4')
    expect(cx('text-gray-500', { 'text-red-600': true })).toBe('text-red-600')
  })

  it('focus helpers use ink on light surfaces and yellow on dark ones', () => {
    expect(focusRing.join(' ')).toContain('outline-gray-950')
    expect(focusRing.join(' ')).toContain('dark:outline-brand-500')
    expect(focusInput.join(' ')).toContain('focus:border-gray-950')
    expect(focusInput.join(' ')).toContain('dark:focus:border-brand-500')
    expect(hasErrorInput.join(' ')).toContain('border-danger-500')
  })

  it('a link is a colored word in both themes, gold on light surfaces and yellow on dark ones, with no line under it', () => {
    expect(link).toContain('text-brand-700')
    expect(link).toContain('dark:text-brand-400')
    expect(link).not.toMatch(/underline|decoration/)
  })

  it('hovering a link only moves its color toward the main text: darker on light surfaces, lighter on dark ones', () => {
    expect(link).toContain('hover:text-brand-900')
    expect(link).toContain('dark:hover:text-brand-100')
  })
})
