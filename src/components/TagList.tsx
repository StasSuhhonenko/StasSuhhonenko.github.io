export function TagList({ tags, compact = false }: { tags: string[]; compact?: boolean }) {
  const size = compact ? 'max-sm:px-2.5 max-sm:py-[3px] max-sm:text-[12.5px]' : ''

  return (
    <ul className="flex flex-wrap gap-2 print:gap-1.5">
      {tags.map((tag) => (
        <li key={tag} className={`chip ${size}`}>
          {tag}
        </li>
      ))}
    </ul>
  )
}
