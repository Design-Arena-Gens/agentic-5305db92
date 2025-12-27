"use client";

import { callFlows } from "@/lib/templates";
import { Disclosure } from "@headlessui/react";
import { ChevronDownIcon, PhoneIcon } from "@heroicons/react/24/outline";

export function CallPlaybook() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Call handling guide</h2>
          <p className="text-sm text-slate-600">
            Answer as “IN-GUIDE Support”, verify identity, reassure, and provide clear next
            steps. Escalate summaries to admin when needed.
          </p>
        </div>
        <span className="rounded-full bg-brand-500/10 p-3 text-brand-600">
          <PhoneIcon className="h-6 w-6" />
        </span>
      </div>

      <div className="mt-6 space-y-3">
        {callFlows.map((flow) => (
          <Disclosure key={flow.id} as="div" className="rounded-xl border border-slate-200 bg-slate-50">
            {({ open }) => (
              <>
                <Disclosure.Button className="flex w-full items-center justify-between gap-2 rounded-xl px-4 py-3 text-left">
                  <span className="text-sm font-semibold text-slate-900">{flow.title}</span>
                  <ChevronDownIcon
                    className={`h-5 w-5 text-slate-400 transition duration-200 ${open ? "rotate-180" : ""}`}
                  />
                </Disclosure.Button>
                <Disclosure.Panel className="space-y-3 border-t border-slate-200 px-4 py-4 text-sm text-slate-700">
                  <ol className="space-y-2">
                    {flow.steps.map((step, index) => (
                      <li key={step} className="flex gap-3">
                        <span className="font-semibold text-brand-600">{index + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="rounded-lg bg-white p-3 text-sm font-semibold text-brand-700">
                    Follow-up: {flow.followUp}
                  </p>
                </Disclosure.Panel>
              </>
            )}
          </Disclosure>
        ))}
      </div>
    </section>
  );
}
