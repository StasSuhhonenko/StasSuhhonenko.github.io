type TagListProps = {
  tags: string[]
  className?: string
}

/** A wrapping row of small rounded tags — skills, or a project's tech stack. */
export function TagList({ tags, className = '' }: TagListProps) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="bg-accent-50 text-accent-700 rounded-full px-3 py-1 text-sm font-medium"
        >
          {tag}
        </li>
      ))}
    </ul>
  )
}
