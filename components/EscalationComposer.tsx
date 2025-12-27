"use client";

import { useState } from "react";

const adminEmail = "myyazid89go@gmail.com";

export function EscalationComposer() {
  const [clientName, setClientName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState("");
  const [summary, setSummary] = useState("");
  const [actions, setActions] = useState("");
  const [ask, setAsk] = useState("");
  const [copied, setCopied] = useState(false);

  const template = `To: ${adminEmail}\nSubject: Escalation: ${topic || "(add subject)"}\n\nAdmin team,\n\nPlease review the following escalation.\n\nClient: ${clientName || "(name)"}\nContact: ${contact || "(email/phone)"}\nTopic: ${topic || "(topic)"}\nSummary: ${summary || "(brief summary)"}\nActions taken: ${actions || "(what you did)"}\nRequested support: ${ask || "(what you need)"}\n\nThank you,\nIN-GUIDE Support`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(template);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy escalation", error);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Escalation summary</h2>
          <p className="text-sm text-slate-600">
            When an issue needs admin attention, capture the essentials and send to {adminEmail}.
          </p>
        </div>
        <button
          type="button"
          onClick={copy}
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-200"
        >
          {copied ? "Copied" : "Copy email"}
        </button>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">Client name</span>
          <input
            className="rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
            value={clientName}
            onChange={(event) => setClientName(event.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">Contact details</span>
          <input
            className="rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
            value={contact}
            onChange={(event) => setContact(event.target.value)}
            placeholder="Email or phone"
          />
        </label>
        <label className="md:col-span-2 flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">Topic</span>
          <input
            className="rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            placeholder="e.g. Urgent refund request"
          />
        </label>
        <label className="md:col-span-2 flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">Summary</span>
          <textarea
            className="min-h-[80px] rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
            placeholder="Brief context of the situation"
          />
        </label>
        <label className="md:col-span-2 flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">Actions taken</span>
          <textarea
            className="min-h-[80px] rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
            value={actions}
            onChange={(event) => setActions(event.target.value)}
            placeholder="Calls, emails, refunds, promises, etc."
          />
        </label>
        <label className="md:col-span-2 flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">Support requested</span>
          <textarea
            className="min-h-[60px] rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
            value={ask}
            onChange={(event) => setAsk(event.target.value)}
            placeholder="What do you need admin to do?"
          />
        </label>
      </div>

      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">Preview</p>
        <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
{template}
        </pre>
      </div>
    </section>
  );
}
