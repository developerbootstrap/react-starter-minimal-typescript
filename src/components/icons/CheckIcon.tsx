interface Props {
  className?: string
}

export default function CheckIcon({ className }: Props) {
  return (
    <svg
      className={`check-icon ${className || ''}`}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="m9 12 2 2 4-4" />
      <path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9c0.9 0 1.77.13 2.6.37" />
    </svg>
  )
}
