import { useEffect, useState } from 'react'
import type { SectionId } from '../sections.ts'

/** `ids` must be a stable array (a module constant), or the listeners are re-added every render. */
export function useActiveSection(ids: readonly SectionId[]): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null)

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element) => element !== null)
    const toSectionId = (hash: string) => ids.find((id) => `#${id}` === hash) ?? null

    let picked = toSectionId(window.location.hash)
    let userMayScroll = false
    let pickedSeen = false

    function readingLine() {
      const screen = window.innerHeight
      const scrollLeft = document.documentElement.scrollHeight - screen - window.scrollY
      // The line slides to the bottom over the last screenful, or short final
      // sections could never reach it before the page runs out of scroll.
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
