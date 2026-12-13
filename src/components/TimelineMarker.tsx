/** Phones only: the rail and node of the experience and education timeline. */
export function TimelineMarker({ node, lineBottom }: { node: string; lineBottom: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        className={`bg-rail absolute top-1.5 left-2.5 w-0.5 sm:hidden print:hidden ${lineBottom}`}
      />
      <span
        aria-hidden="true"
        className={`absolute top-1.5 left-0.5 size-[18px] rounded-[6px_1px_6px_1px] bg-current shadow-[0_0_0_3px_rgba(255,255,255,.8)] sm:hidden dark:shadow-[0_0_16px_currentColor] print:hidden ${node}`}
      />
    </>
  )
}
