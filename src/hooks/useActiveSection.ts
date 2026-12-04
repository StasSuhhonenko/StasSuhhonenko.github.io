import { useEffect, useState } from 'react'
import type { SectionId } from '../sections.ts'

/** Id of an invisible element at the very end of the page (rendered in App.tsx). */
export const PAGE_END_ID = 'page-end'

/**
 * Which section the visitor is reading, for highlighting its navbar link.
 *
 * The rules:
 * - a section becomes current once its top passes a line one third down the
 *   screen, and stays current until the next section's top passes that line;
 * - nothing is current while the line is still above the first section (the
 *   header is on screen);
 * - at the very bottom of the page the last section is current: it may be too
 *   short to ever reach the line.
 *
 * How: an IntersectionObserver is the browser telling us when an element crosses
 * a boundary, so nothing runs on every scroll event. Shrinking its "root" (the
 * viewport) with rootMargin to a zero-height line at 33% gives one callback each
 * time a section edge crosses that line. A second observer watches the end-of-page
 * marker.
 *
 * `ids` must be a stable array (a module constant), or the observers would be
 * rebuilt on every render.
 */
export function useActiveSection(ids: readonly SectionId[]): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null)

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element) => element !== null)
    let atPageEnd = false

    function update() {
      if (atPageEnd) {
        setActive(ids.at(-1) ?? null)
        return
      }
      // The last section whose top is above the line is the one being read.
      const line = window.innerHeight / 3
      let current: SectionId | null = null
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id as SectionId
      }
      setActive(current)
    }

    const lineObserver = new IntersectionObserver(update, { rootMargin: '-33% 0px -67% 0px' })
    for (const section of sections) lineObserver.observe(section)

    const endObserver = new IntersectionObserver(([entry]) => {
      atPageEnd = entry?.isIntersecting ?? false
      update()
    })
    const pageEnd = document.getElementById(PAGE_END_ID)
    if (pageEnd) endObserver.observe(pageEnd)

    update()

    // Cleanup: stop observing when the component using the hook goes away.
    return () => {
      lineObserver.disconnect()
      endObserver.disconnect()
    }
  }, [ids])

  return active
}
