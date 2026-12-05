export function Leaf({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M40 8C27 8 14 14 10 27c-2 6 1 11 7 11 13 0 20-14 23-30Z" />
      <path d="M8 44c6-10 14-18 24-24" />
    </svg>
  )
}
