export default function CarIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h8m-8 4h8m-8 4h4m4 0h4m-4 0v-8m0 0H4m4 0v8" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 17h2m10 0h2M7 17v2a1 1 0 001 1h8a1 1 0 001-1v-2" />
    </svg>
  );
}
