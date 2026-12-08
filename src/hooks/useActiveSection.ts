import { useEffect, useState } from 'react'
import type { SectionId } from '../sections.ts'

/**
 * Which section the visitor is reading, for highlighting its navbar link.
 *
 * The rules:
 * - Picture a reading line one third down the screen. A section becomes current
 *   once its top passes that line, and stays current until the next section's
 *   top passes it. Nothing is current while the line is still above the first
 *   section (the header is on screen).
 * - During the last screenful of scrolling, the line slides down to the bottom
 *   of the screen. Otherwise short sections near the end (Education,
 *   Languages) could never reach it: on a wide screen the page runs out of
 *   scroll while their headings are still mid-screen. Sliding the line sweeps
 *   it past every remaining heading before the page ends, so each one gets a
 *   turn, for a stretch of scrolling proportional to its height.
 * - A section the visitor picked (a link click, a shared `#education` link, the
 *   Back button) stays current until they scroll by themselves, or at the
 *   latest until it has scrolled out of view. A click on Education scrolls the
 *   page to its very end, where the sliding line has passed Languages too.
 *
 * The position is worked out on every scroll event: a handful of
 * getBoundingClientRect() reads, cheap enough to run each frame.
 *
 * `ids` must be a stable array (a module constant), or the listeners would be
 * re-added on every render.
 */
export function useActiveSection(ids: readonly SectionId[]): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null)

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element) => element !== null)
    const toSectionId = (hash: string) => ids.find((id) => `#${id}` === hash) ?? null

    // The section the visitor picked, if any. It overrides the scroll position.
    let picked = toSectionId(window.location.hash)
    // Set by the visitor's wheel, touch, key or mouse: the next scroll is theirs.
    let userMayScroll = false
    // Whether the picked section has been in view since it was picked.
    let pickedSeen = false

    /** The reading line, in pixels from the top of the screen. */
    function readingLine() {
      const screen = window.innerHeight
      const scrollLeft = document.documentElement.scrollHeight - screen - window.scrollY
      // 0 until the last screenful of scrolling, then rising to 1 at the very end.
      const nearEnd = Math.min(1, Math.max(0, 1 - scrollLeft / screen))
      return screen / 3 + ((screen * 2) / 3) * nearEnd
    }

    function update() {
      if (picked) {
        setActive(picked)
        return
      }
      const line = readingLine()
      let current: SectionId | null = null
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id as SectionId
      }
      // React skips the re-render when the value hasn't changed.
      setActive(current)
    }

    function pick(id: SectionId | null) {
      if (!id) return
      picked = id
      userMayScroll = false
      pickedSeen = false
      update()
    }

    function shouldRelease(id: SectionId) {
      if (userMayScroll) return true

      const box = document.getElementById(id)?.getBoundingClientRect()
      const inView =
        box !== undefined && box.bottom > window.innerHeight / 3 && box.top < window.innerHeight
      if (inView) pickedSeen = true
      return !inView && pickedSeen
    }

    function onScroll() {
      if (picked && shouldRelease(picked)) picked = null
      update()
    }

    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest('a') : null
      if (link) pick(toSectionId(link.getAttribute('href') ?? ''))
    }

    function onHashChange() {
      pick(toSectionId(window.location.hash))
    }
    function onUserInput() {
      userMayScroll = true
    }

    const inputEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
    for (const type of inputEvents) {
      window.addEventListener(type, onUserInput, { passive: true })
    }

    document.addEventListener('click', onClick)
    window.addEventListener('hashchange', onHashChange)
    window.addEventListener('scroll', onScroll, { passive: true })

    const resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(document.documentElement)

    update()

    return () => {
      for (const type of inputEvents) window.removeEventListener(type, onUserInput)
      document.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('scroll', onScroll)
      resizeObserver.disconnect()
    }
  }, [ids])

  return active
}
