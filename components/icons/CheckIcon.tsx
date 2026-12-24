interface Props {
  className?: string
  size?: number
}

export default function CheckIcon({ className = '', size = 16 }: Props) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <path d='M9 12l2 2 4-4' />
      <circle cx='12' cy='12' r='9' />
    </svg>
  )
}
