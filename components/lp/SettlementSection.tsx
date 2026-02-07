const SETTLEMENTS = [
  { amount: "$6,000,000", type: "Car Accident" },
  { amount: "$2,400,000", type: "Bicycle Accident" },
  { amount: "$2,500,000", type: "Wrongful Death" },
];

export default function SettlementSection() {
  return (
    <section className="bg-slate-50 section-padding" aria-labelledby="settlements-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 id="settlements-heading" className="text-2xl font-bold text-slate-900 sm:text-3xl text-center mb-8">
          Case Results — Millions Recovered for Injury Victims
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SETTLEMENTS.map(({ amount, type }) => (
            <article
              key={type}
              className="rounded-lg border border-slate-200 bg-white p-6 text-center shadow-md shadow-slate-200/50"
            >
              <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                Settlement
              </p>
              <p className="mt-3 text-2xl font-extrabold text-red-700 sm:text-3xl tracking-tight">
                {amount}
              </p>
              <p className="mt-2 text-slate-700">{type}</p>
              <p className="mt-4 text-xs text-slate-500">
                Results depend on the facts of each case.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
