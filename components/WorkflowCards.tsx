const workflows = [
  {
    title: "Booking flow",
    items: [
      "Confirm traveler details, desired experience, and guide availability.",
      "Log booking in the dashboard and send confirmation email with payment instructions.",
      "Notify admin at myyazid89go@gmail.com and monitor payment confirmation.",
      "Check in 24 hours before tour to reassure traveler and guide.",
    ],
    accent: "border-brand-200",
  },
  {
    title: "Guide application",
    items: [
      "Collect ID copy, guiding license, two references, and sample itinerary.",
      "Log application, send receipt email, and flag for verification within 48 hours.",
      "If approved, schedule onboarding call and share support resources.",
    ],
    accent: "border-emerald-200",
  },
  {
    title: "Support & FAQ",
    items: [
      "Answer questions directly using knowledge base notes.",
      "If policy or refund is unclear, escalate with summary to admin inbox.",
      "Follow up with traveler to confirm satisfaction and update log.",
    ],
    accent: "border-amber-200",
  },
];

export function WorkflowCards() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">Operational workflow</h2>
      <p className="mt-1 text-sm text-slate-600">
        Keep every interaction organized so travelers feel cared for and guides feel supported.
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {workflows.map((workflow) => (
          <article
            key={workflow.title}
            className={`flex h-full flex-col gap-3 rounded-xl border bg-slate-50 p-4 ${workflow.accent}`}
          >
            <h3 className="text-lg font-semibold text-slate-900">{workflow.title}</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              {workflow.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 inline-flex h-1.5 w-1.5 rounded-full bg-slate-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
