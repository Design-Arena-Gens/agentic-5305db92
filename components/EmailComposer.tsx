"use client";

import { Fragment, useMemo, useState } from "react";
import { categories, emailTemplates, paymentInstructions } from "@/lib/templates";
import type { CommunicationCategory, EmailTemplate, PaymentMethod } from "@/types";
import { Listbox, Transition } from "@headlessui/react";
import { CheckIcon, ChevronUpDownIcon, ClipboardDocumentIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

interface PlaceholderMap {
  [key: string]: string;
}

const placeholders: PlaceholderMap = {
  guest_name: "Traveler name",
  guide_name: "Guide name",
  tour_date: "Tour date",
  payment_method: "Payment method",
  payment_instructions: "Payment instructions",
  inquiry_summary: "Summary of question",
  support_guidance: "Guidance provided",
  guide_name_generic: "Guide name",
  client_name: "Client name",
  contact_details: "Contact details",
  topic: "Topic",
  summary: "Summary",
  actions_taken: "Actions taken",
  ask: "Support requested",
};

const paymentMethodOptions: { value: PaymentMethod; label: string }[] = [
  { value: "stripe", label: "Stripe" },
  { value: "paypal", label: "PayPal" },
  { value: "cash", label: "Cash" },
  { value: "bank", label: "Bank transfer" },
];

function renderTemplate(
  template: EmailTemplate,
  overrides: Record<string, string>,
  method: PaymentMethod,
) {
  const paymentInstructionBlock = paymentInstructions
    .find((instruction) => instruction.method === method)
    ?.details.join("\n• ") ?? "";

  const replacements = {
    ...Object.keys(placeholders).reduce((acc, key) => ({
      ...acc,
      [`{${key}}`]: overrides[key] || placeholders[key],
    }), {} as PlaceholderMap),
    "{payment_instructions}": paymentInstructionBlock
      ? `• ${paymentInstructionBlock}`
      : placeholders.payment_instructions,
  } as Record<string, string>;

  let subject = template.subject;
  let body = template.body;

  for (const [placeholder, value] of Object.entries(replacements)) {
    subject = subject.replaceAll(placeholder, value);
    body = body.replaceAll(placeholder, value);
  }

  return { subject, body };
}

export function EmailComposer() {
  const [category, setCategory] = useState<CommunicationCategory>("booking");
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate>(
    () => emailTemplates.find((template) => template.category === "booking") ?? emailTemplates[0],
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("stripe");
  const [overrides, setOverrides] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const availableTemplates = useMemo(
    () => emailTemplates.filter((template) => template.category === category),
    [category],
  );

  const preview = useMemo(
    () => renderTemplate(selectedTemplate, overrides, paymentMethod),
    [selectedTemplate, overrides, paymentMethod],
  );

  const dynamicFields = useMemo(() => {
    const matches = selectedTemplate.body.matchAll(/\{(.*?)\}/g);
    const keys = new Set<string>();
    for (const match of matches) {
      keys.add(match[1]);
    }
    const subjectMatches = selectedTemplate.subject.matchAll(/\{(.*?)\}/g);
    for (const match of subjectMatches) {
      keys.add(match[1]);
    }
    return Array.from(keys).filter((key) => key in placeholders);
  }, [selectedTemplate]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(`${preview.subject}\n\n${preview.body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy", error);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Email response studio</h2>
          <p className="text-sm text-slate-600">
            Personalize polished responses. Every email should reassure, clarify next steps,
            and reflect the warmth of IN-GUIDE hospitality.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-200"
          onClick={copyToClipboard}
        >
          <ClipboardDocumentIcon className="h-4 w-4" />
          {copied ? "Copied" : "Copy email"}
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">Category</label>
          <select
            value={category}
            onChange={(event) => {
              const selectedCategory = event.target.value as CommunicationCategory;
              setCategory(selectedCategory);
              const firstTemplate = emailTemplates.find(
                (template) => template.category === selectedCategory,
              );
              if (firstTemplate) {
                setSelectedTemplate(firstTemplate);
              }
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          >
            {categories.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <div className="space-y-2">
            <span className="block text-sm font-medium text-slate-700">Template</span>
            <Listbox value={selectedTemplate} onChange={setSelectedTemplate}>
              <div className="relative">
                <Listbox.Button className="relative w-full cursor-default rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-10 text-left text-sm font-semibold text-slate-700 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200">
                  <span className="block truncate">{selectedTemplate.label}</span>
                  <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                    <ChevronUpDownIcon className="h-5 w-5 text-slate-400" aria-hidden="true" />
                  </span>
                </Listbox.Button>
                <Transition
                  as={Fragment}
                  leave="transition ease-in duration-100"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-slate-200 bg-white py-1 text-sm shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    {availableTemplates.map((template) => (
                      <Listbox.Option
                        key={template.id}
                        className={({ active }) =>
                          clsx(
                            "relative cursor-default select-none py-2 pl-8 pr-4",
                            active ? "bg-brand-50 text-brand-700" : "text-slate-700",
                          )
                        }
                        value={template}
                      >
                        {({ selected }) => (
                          <>
                            <span className={clsx("block truncate", selected && "font-semibold")}> 
                              {template.label}
                            </span>
                            {selected ? (
                              <span className="absolute inset-y-0 left-0 flex items-center pl-2 text-brand-600">
                                <CheckIcon className="h-4 w-4" aria-hidden="true" />
                              </span>
                            ) : null}
                          </>
                        )}
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                </Transition>
              </div>
            </Listbox>
          </div>

          {dynamicFields.length > 0 && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-700">Personalize fields</p>
              <div className="space-y-3">
                {dynamicFields.map((field) => (
                  <label key={field} className="block text-xs font-medium text-slate-600">
                    <span className="mb-1 block capitalize text-slate-700">
                      {field.replaceAll("_", " ")}
                    </span>
                    <input
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
                      value={overrides[field] ?? ""}
                      onChange={(event) =>
                        setOverrides((prev) => ({ ...prev, [field]: event.target.value }))
                      }
                      placeholder={placeholders[field]}
                    />
                  </label>
                ))}
              </div>
            </div>
          )}

          {selectedTemplate.id.includes("payment") && (
            <div className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Payment method</span>
              <select
                value={paymentMethod}
                onChange={(event) => setPaymentMethod(event.target.value as PaymentMethod)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              >
                {paymentMethodOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                Subject
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-900">{preview.subject}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                Message body
              </p>
              <pre className="mt-2 whitespace-pre-wrap rounded-lg bg-white p-4 text-sm leading-relaxed text-slate-700 shadow-inner">
                {preview.body}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
