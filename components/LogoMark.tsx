export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <g
        stroke="#1f3629"
        strokeWidth="2.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M28 24C19 22 17 13 19 5C28 6 33 14 28 24Z" fill="#8dbb8f" />
        <path d="M38 22C45 20 47 13 45 7C39 8 35 14 38 22Z" fill="#bfd8b8" />
        <path
          d="M9 28H47V36A15 15 0 0 1 32 51H24A15 15 0 0 1 9 36Z"
          fill="#f5c9b8"
        />
        <path d="M47 31H51A6 6 0 0 1 51 43H45" fill="none" />
        <path d="M5 57H53" fill="none" />
      </g>
    </svg>
  );
}
