const principles = [
  {
    title: "Warm & hospitable",
    detail:
      "Thank travelers for choosing Morocco and recognize guides for their professionalism in every message.",
  },
  {
    title: "Safety first",
    detail:
      "Reassure guests about verification, insurance, and support availability. Mention 24/7 assistance when appropriate.",
  },
  {
    title: "Clarity & action",
    detail: "Always include next steps or timelines so no one wonders what happens next.",
  },
  {
    title: "Professional escalation",
    detail:
      "If unsure or the guest sounds distressed, escalate with a crisp summary to the admin inbox immediately.",
  },
];

export function ToneChecklist() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">Tone & quality checklist</h2>
      <p className="mt-1 text-sm text-slate-600">
        Apply these touchpoints to every email or call so IN-GUIDE feels consistent and trustworthy.
      </p>
      <ul className="mt-4 space-y-3">
        {principles.map((principle) => (
          <li
            key={principle.title}
            className="rounded-xl border border-brand-100 bg-brand-50/60 p-4 text-sm text-slate-700"
          >
            <p className="text-sm font-semibold text-brand-700">{principle.title}</p>
            <p className="mt-1 text-slate-600">{principle.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
