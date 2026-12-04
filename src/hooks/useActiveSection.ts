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
 *   short to ever reach the line;
 * - but a section the visitor picked (a link click, a shared `#education`
 *   link, the Back button) stays current until they scroll by themselves, or
 *   at the latest until it has scrolled off screen. Without this, picking Education, which is near the end and short, scrolls
 *   the page to its bottom, and the rule above highlights Languages instead.
 *
 * How: an IntersectionObserver is the browser telling us when an element crosses
 * a boundary, so the rules don't run on every scroll event. Shrinking its "root"
 * (the viewport) with rootMargin to a zero-height line at 33% gives one callback
 * each time a section edge crosses that line. A second observer watches the
 * end-of-page marker.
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
    const toSectionId = (hash: string) => ids.find((id) => `#${id}` === hash) ?? null

    let atPageEnd = false
    // The section the visitor picked, if any. It overrides the scroll position.
    let picked = toSectionId(window.location.hash)
    // Set by the visitor's wheel, touch, key or mouse: the next scroll is theirs.
    let userMayScroll = false
    // Whether the picked section has been on screen since it was picked.
    let pickedSeen = false

    function update() {
      if (picked) {
        setActive(picked)
        return
      }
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

    function pick(id: SectionId | null) {
      if (!id) return
      picked = id
      // The scroll that follows is the link's, not the visitor's.
      userMayScroll = false
      pickedSeen = false
      update()
    }

    function release() {
      picked = null
      update()
    }

    // Any link to a section: the navbar, the phone menu, or one in the text.
    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest('a') : null
      if (link) pick(toSectionId(link.getAttribute('href') ?? ''))
    }
    // Back / Forward between sections.
    function onHashChange() {
      pick(toSectionId(window.location.hash))
    }
    function onUserInput() {
      userMayScroll = true
    }
    // While a section is picked: back to following the scroll position as soon
    // as the visitor scrolls by themselves.
    function onScroll() {
      if (!picked) return
      if (userMayScroll) {
        release()
        return
      }
      // Fallback for scrolling that sends no input event to the page, such as
      // dragging the scrollbar in Firefox: let go once the picked section has
      // been in view and then left it, either upwards past the reading line or
      // downwards off the bottom of the screen.
      const box = document.getElementById(picked)?.getBoundingClientRect()
      const inView =
        box !== undefined && box.bottom > window.innerHeight / 3 && box.top < window.innerHeight
      if (inView) pickedSeen = true
      else if (pickedSeen) release()
    }

    const lineObserver = new IntersectionObserver(update, { rootMargin: '-33% 0px -67% 0px' })
    for (const section of sections) lineObserver.observe(section)

    const endObserver = new IntersectionObserver(([entry]) => {
      atPageEnd = entry?.isIntersecting ?? false
      update()
    })
    const pageEnd = document.getElementById(PAGE_END_ID)
    if (pageEnd) endObserver.observe(pageEnd)

    const inputEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
    for (const type of inputEvents) {
      window.addEventListener(type, onUserInput, { passive: true })
    }
    // A click comes after its pointerdown / keydown, so pick() resets the flag.
    document.addEventListener('click', onClick)
    window.addEventListener('hashchange', onHashChange)
    window.addEventListener('scroll', onScroll, { passive: true })

    update()

    // Cleanup: stop observing and listening when the component using the hook goes away.
    return () => {
      lineObserver.disconnect()
      endObserver.disconnect()
      for (const type of inputEvents) window.removeEventListener(type, onUserInput)
      document.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('scroll', onScroll)
    }
  }, [ids])

  return active
}
