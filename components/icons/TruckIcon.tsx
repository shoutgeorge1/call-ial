export default function TruckIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 17h8m-8 4h8m-4-8v6m0 0V9m0 6H4m4-6h12m-4-6v2m0 4v2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 13h4v4H4v-4zm0-4h4v2H4V9zm12 0h4v6h-4V9z" />
    </svg>
  );
}
