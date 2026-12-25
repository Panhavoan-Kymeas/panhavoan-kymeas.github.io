/** "Nov 2026" for lists, "Nov 20, 2026" for a post's meta line. */
export function formatDate(date: Date, style: 'short' | 'long' = 'short'): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    ...(style === 'long' ? { day: 'numeric' } : {}),
    timeZone: 'UTC', // frontmatter dates are UTC; this avoids off-by-one days
  });
}
