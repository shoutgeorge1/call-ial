export default function BicycleIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <circle cx="6" cy="17" r="2" strokeWidth={2} />
      <circle cx="18" cy="17" r="2" strokeWidth={2} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 17h2m8 0h2M6 11l2-4 2 2 4 2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9h4l-2 4" />
    </svg>
  );
}
