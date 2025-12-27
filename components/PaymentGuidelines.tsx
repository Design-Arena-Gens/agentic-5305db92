import { paymentInstructions } from "@/lib/templates";

export function PaymentGuidelines() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">Payment playbook</h2>
      <p className="mt-1 text-sm text-slate-600">
        Explain options clearly and reassure guests that every method is secure. Adapt
        tone to match the traveler’s comfort level.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {paymentInstructions.map((instruction) => (
          <article
            key={instruction.method}
            className="flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                {instruction.method.toUpperCase()}
              </p>
              <h3 className="text-lg font-semibold text-slate-900">{instruction.title}</h3>
            </div>
            <div className="space-y-2 text-sm text-slate-700">
              <p className="font-semibold text-slate-800">Step-by-step</p>
              <ul className="space-y-1">
                {instruction.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2">
                    <span className="mt-1 inline-flex h-1.5 w-1.5 rounded-full bg-brand-500" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2 text-sm text-brand-700">
              <p className="font-semibold">Reminders</p>
              <ul className="space-y-1">
                {instruction.reminders.map((reminder) => (
                  <li key={reminder} className="flex items-start gap-2">
                    <span className="mt-1 inline-flex h-1 w-3 rounded-full bg-brand-300" />
                    <span>{reminder}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
