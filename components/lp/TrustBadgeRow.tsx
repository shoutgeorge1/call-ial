const BADGES = [
  { label: "Trust 1", id: "trust-1" },
  { label: "CAALA", id: "caala" },
  { label: "CAOC", id: "caoc" },
  { label: "LACBA", id: "lacba" },
  { label: "Google", id: "google" },
  { label: "Super Lawyers", id: "superlawyers" },
  { label: "UCLA", id: "ucla" },
  { label: "Trust 2", id: "trust-2" },
];

export default function TrustBadgeRow() {
  return (
    <section className="bg-white section-padding border-b border-slate-200" aria-label="Trusted and recognized">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-center text-lg font-semibold text-slate-600 mb-5 pt-4 border-t border-slate-100">
          Trusted &amp; Recognized By
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4 items-stretch justify-items-center">
          {BADGES.map(({ label, id }) => (
            <div
              key={id}
              className="h-14 min-h-[3.5rem] w-full max-w-[120px] flex items-center justify-center rounded border border-slate-200 bg-slate-50 grayscale"
              title={label}
            >
              <span className="text-xs font-medium text-slate-400">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
