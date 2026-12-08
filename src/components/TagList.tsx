type TagListProps = {
  tags: string[]
  className?: string
}

export function TagList({ tags, className = '' }: TagListProps) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <li key={tag} className="bg-tag text-tag-ink rounded-full px-3 py-1 text-sm font-medium">
          {tag}
        </li>
      ))}
    </ul>
  )
}
