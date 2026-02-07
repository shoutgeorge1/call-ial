export default function MotorcycleIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <circle cx="7" cy="17" r="2" strokeWidth={2} />
      <circle cx="17" cy="17" r="2" strokeWidth={2} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 17h2l2-4h6l2 4h2M9 13h6" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 9l2-2 2 2" />
    </svg>
  );
}
