interface StatBarProps {
  totals: {
    new: number;
    inProgress: number;
    escalated: number;
  };
}

const statConfig = [
  {
    key: "new" as const,
    label: "New items",
    accent: "bg-brand-500/10 text-brand-700",
  },
  {
    key: "inProgress" as const,
    label: "In progress",
    accent: "bg-amber-500/10 text-amber-700",
  },
  {
    key: "escalated" as const,
    label: "Escalated",
    accent: "bg-rose-500/10 text-rose-700",
  },
];

export function StatBar({ totals }: StatBarProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-3">
      {statConfig.map((stat) => (
        <div
          key={stat.key}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
        >
          <p className="text-xs font-medium text-slate-500">{stat.label}</p>
          <p className={`mt-2 text-3xl font-semibold ${stat.accent}`}>
            {totals[stat.key]}
          </p>
        </div>
      ))}
    </section>
  );
}
