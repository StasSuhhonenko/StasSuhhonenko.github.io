/**
 * "https://www.linkedin.com/in/someone/" → "linkedin.com/in/someone".
 * Used on paper, where a link has to show its address to be useful.
 */
export function shortUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}
