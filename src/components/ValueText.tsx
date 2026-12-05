interface ValueTextProps {
  value: string
  className?: string
  todoClassName?: string
}

/** Renders a fact, styling the [square bracket] placeholders from content.ts. */
export function ValueText({
  value,
  className = '',
  todoClassName = 'italic text-brown',
}: ValueTextProps) {
  const isTodo = value.startsWith('[') && value.endsWith(']')
  return (
    <span className={`${isTodo ? todoClassName : ''} ${className}`}>{value}</span>
  )
}
