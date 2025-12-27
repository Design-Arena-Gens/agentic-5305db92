"use client";

import { PageHeader } from "@/components/PageHeader";
import { StatBar } from "@/components/StatBar";
import { ToneChecklist } from "@/components/ToneChecklist";
import { WorkflowCards } from "@/components/WorkflowCards";
import { EmailComposer } from "@/components/EmailComposer";
import { CallPlaybook } from "@/components/CallPlaybook";
import { PaymentGuidelines } from "@/components/PaymentGuidelines";
import { EscalationComposer } from "@/components/EscalationComposer";
import { CommunicationLog } from "@/components/CommunicationLog";
import { useCommunicationRecords } from "@/hooks/useCommunicationRecords";

export default function Home() {
  const { records, addRecord, updateStatus, removeRecord, totals } =
    useCommunicationRecords();

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 lg:px-0">
      <PageHeader />
      <StatBar totals={totals} />
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <CommunicationLog
          records={records}
          onAdd={addRecord}
          onStatusChange={updateStatus}
          onRemove={removeRecord}
        />
        <div className="flex flex-col gap-6">
          <ToneChecklist />
          <WorkflowCards />
        </div>
      </div>
      <EmailComposer />
      <div className="grid gap-6 md:grid-cols-2">
        <CallPlaybook />
        <PaymentGuidelines />
      </div>
      <EscalationComposer />
    </main>
  );
}
