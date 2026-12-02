export function LeafIllustration() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[360px] w-full max-w-[400px] sm:h-[440px]">
      <div className="absolute right-6 top-6 aspect-square w-[72%] rounded-full border-2 border-ink bg-butter" />
      <svg viewBox="0 0 400 440" className="absolute inset-0 h-full w-full">
        <g
          stroke="#1f3629"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M200 430 C200 330 190 250 200 150" fill="none" />
          <path d="M200 380 C140 360 100 310 90 250 C150 260 195 310 200 380z" fill="#8dbb8f" />
          <path d="M200 330 C270 320 320 270 330 200 C260 210 205 260 200 330z" fill="#bfd8b8" />
          <path d="M200 270 C150 250 120 200 118 140 C170 150 200 200 200 270z" fill="#6fa37a" />
          <path d="M200 210 C250 190 280 140 282 80 C230 90 200 140 200 210z" fill="#8dbb8f" />
          <path d="M200 150 C185 110 190 70 200 40 C215 70 215 110 200 150z" fill="#bfd8b8" />
        </g>
      </svg>
    </div>
  );
}
