"use client";

import { useMemo, useState } from "react";
import { categories } from "@/lib/templates";
import type {
  CommunicationChannel,
  CommunicationRecord,
  CommunicationStatus,
} from "@/types";
import { Tab } from "@headlessui/react";
import clsx from "clsx";

const statusOptions: { value: CommunicationStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "in-progress", label: "In progress" },
  { value: "completed", label: "Completed" },
  { value: "escalated", label: "Escalated" },
];

const channelOptions: { value: CommunicationChannel; label: string }[] = [
  { value: "email", label: "Email" },
  { value: "call", label: "Call" },
  { value: "whatsapp", label: "WhatsApp" },
];

interface Filters {
  search: string;
  status: CommunicationStatus | "all";
  category: string;
}
interface CommunicationLogProps {
  records: CommunicationRecord[];
  onAdd: (record: Omit<CommunicationRecord, "id" | "timestamp">) => void;
  onStatusChange: (id: string, status: CommunicationStatus) => void;
  onRemove: (id: string) => void;
}

export function CommunicationLog({
  records,
  onAdd,
  onStatusChange,
  onRemove,
}: CommunicationLogProps) {
  const [filters, setFilters] = useState<Filters>({
    search: "",
    status: "all",
    category: "all",
  });

  const [form, setForm] = useState<Omit<CommunicationRecord, "id" | "timestamp">>({
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    channel: "email",
    category: "booking",
    subject: "",
    summary: "",
    status: "new",
    followUpAt: "",
    notes: "",
  });

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesCategory =
        filters.category === "all" || record.category === filters.category;
      const matchesStatus = filters.status === "all" || record.status === filters.status;
      const matchesSearch =
        filters.search.length === 0 ||
        [record.contactName, record.subject, record.summary, record.notes]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(filters.search.toLowerCase()));
      return matchesCategory && matchesStatus && matchesSearch;
    });
  }, [filters, records]);

  const createRecord = () => {
    const trimmedName = form.contactName.trim();
    if (!trimmedName) return;
    onAdd({
      ...form,
      contactName: trimmedName,
      subject: form.subject.trim() || "General inquiry",
      summary: form.summary.trim() || "",
      notes: form.notes.trim(),
    });
    setForm({
      contactName: "",
      contactEmail: "",
      contactPhone: "",
      channel: "email",
      category: form.category,
      subject: "",
      summary: "",
      status: "new",
      followUpAt: "",
      notes: "",
    });
  };

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Log new communication</h2>
        <p className="mt-1 text-sm text-slate-600">
          Capture every touchpoint so you can follow through with confidence.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Contact name</span>
            <input
              className="rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={form.contactName}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, contactName: event.target.value }))
              }
              placeholder="e.g. Sarah Johnson"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Email</span>
            <input
              className="rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={form.contactEmail ?? ""}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, contactEmail: event.target.value }))
              }
              placeholder="contact@email.com"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Phone</span>
            <input
              className="rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={form.contactPhone ?? ""}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, contactPhone: event.target.value }))
              }
              placeholder="+212 ..."
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Subject</span>
            <input
              className="rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={form.subject}
              onChange={(event) => setForm((prev) => ({ ...prev, subject: event.target.value }))}
              placeholder="Short summary of the request"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Channel</span>
            <select
              className="rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={form.channel}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, channel: event.target.value as CommunicationChannel }))
              }
            >
              {channelOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Category</span>
            <select
              className="rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={form.category}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, category: event.target.value as typeof prev.category }))
              }
            >
              {categories.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </label>
          <label className="md:col-span-2 flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Summary / key points</span>
            <textarea
              className="min-h-[120px] rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={form.summary}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, summary: event.target.value }))
              }
              placeholder="Key details, expectations, commitments"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Status</span>
            <select
              className="rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={form.status}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, status: event.target.value as CommunicationStatus }))
              }
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Follow-up date</span>
            <input
              type="datetime-local"
              className="rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={form.followUpAt ?? ""}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, followUpAt: event.target.value }))
              }
            />
          </label>
          <label className="md:col-span-2 flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Internal notes</span>
            <textarea
              className="min-h-[80px] rounded-lg border border-slate-300 px-3 py-2 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={form.notes}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, notes: event.target.value }))
              }
              placeholder="Promises, escalations, special considerations"
            />
          </label>
        </div>
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={createRecord}
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:ring-offset-1"
          >
            Add to log
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Active communications</h2>
            <p className="text-sm text-slate-600">
              Track status and capture outcomes so no traveler or guide waits in the dark.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <input
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200 sm:w-56"
              placeholder="Search"
              value={filters.search}
              onChange={(event) =>
                setFilters((prev) => ({ ...prev, search: event.target.value }))
              }
            />
            <select
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={filters.category}
              onChange={(event) =>
                setFilters((prev) => ({ ...prev, category: event.target.value }))
              }
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
            <select
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              value={filters.status}
              onChange={(event) =>
                setFilters((prev) => ({ ...prev, status: event.target.value as Filters["status"] }))
              }
            >
              <option value="all">All statuses</option>
              {statusOptions.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Tab.Group as="div" className="mt-6">
          <Tab.List className="flex gap-2 overflow-x-auto rounded-xl bg-slate-100 p-1 text-sm">
            {["all", "booking", "payment", "guide-application", "support", "escalation"].map(
              (key) => (
                <Tab
                  key={key}
                  className={({ selected }) =>
                    clsx(
                      "flex-1 rounded-lg px-3 py-2 font-semibold transition",
                      selected
                        ? "bg-white text-brand-700 shadow"
                        : "text-slate-600 hover:bg-white/70 hover:text-slate-900",
                    )
                  }
                  onClick={() => setFilters((prev) => ({ ...prev, category: key }))}
                >
                  {key === "all"
                    ? "All"
                    : categories.find((category) => category.value === key)?.label}
                </Tab>
              ),
            )}
          </Tab.List>
        </Tab.Group>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">When</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Channel</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Notes</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredRecords.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-center text-slate-500" colSpan={8}>
                    No records yet. Log a conversation to begin.
                  </td>
                </tr>
              )}
              {filteredRecords.map((record) => (
                <tr key={record.id} className="align-top">
                  <td className="whitespace-nowrap px-4 py-3 text-slate-500">
                    {new Date(record.timestamp).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">{record.contactName}</div>
                    {record.contactEmail && (
                      <div className="text-xs text-slate-500">{record.contactEmail}</div>
                    )}
                    {record.contactPhone && (
                      <div className="text-xs text-slate-500">{record.contactPhone}</div>
                    )}
                  </td>
                  <td className="px-4 py-3 capitalize text-slate-600">{record.channel}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {categories.find((category) => category.value === record.category)?.label ??
                      record.category}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    <div className="font-medium text-slate-900">{record.subject}</div>
                    <p className="mt-1 whitespace-pre-line text-xs text-slate-500">
                      {record.summary}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={clsx(
                        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize",
                        {
                          "bg-brand-500/10 text-brand-700": record.status === "new",
                          "bg-amber-500/10 text-amber-700": record.status === "in-progress",
                          "bg-emerald-500/10 text-emerald-700": record.status === "completed",
                          "bg-rose-500/10 text-rose-700": record.status === "escalated",
                        },
                      )}
                    >
                      {record.status.replace("-", " ")}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="whitespace-pre-line text-xs text-slate-500">{record.notes}</p>
                    {record.followUpAt && (
                      <p className="mt-2 text-xs font-semibold text-brand-700">
                        Follow-up: {new Date(record.followUpAt).toLocaleString()}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col gap-1">
                      {statusOptions
                        .filter((option) => option.value !== record.status)
                        .slice(0, 3)
                        .map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => onStatusChange(record.id, option.value)}
                            className="rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-slate-600 hover:border-brand-200 hover:text-brand-700"
                          >
                            Mark {option.label.toLowerCase()}
                          </button>
                        ))}
                      <button
                        type="button"
                        onClick={() => onRemove(record.id)}
                        className="rounded-md border border-rose-200 px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50"
                      >
                        Remove
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
