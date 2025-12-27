"use client";

import { useMemo } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type {
  CommunicationRecord,
  CommunicationStatus,
} from "@/types";
import { v4 as uuid } from "uuid";

export function useCommunicationRecords() {
  const [records, setRecords] = useLocalStorage<CommunicationRecord[]>(
    "in-guide-communications",
    [],
  );

  const addRecord = (record: Omit<CommunicationRecord, "id" | "timestamp">) => {
    const newRecord: CommunicationRecord = {
      ...record,
      id: uuid(),
      timestamp: new Date().toISOString(),
    };
    setRecords((existing) => [newRecord, ...existing]);
  };

  const updateStatus = (id: string, status: CommunicationStatus) => {
    setRecords((existing) =>
      existing.map((record) => (record.id === id ? { ...record, status } : record)),
    );
  };

  const removeRecord = (id: string) => {
    setRecords((existing) => existing.filter((record) => record.id !== id));
  };

  const totals = useMemo(() => {
    return records.reduce(
      (acc, record) => {
        if (record.status === "new") acc.new += 1;
        if (record.status === "in-progress") acc.inProgress += 1;
        if (record.status === "escalated") acc.escalated += 1;
        return acc;
      },
      { new: 0, inProgress: 0, escalated: 0 },
    );
  }, [records]);

  return {
    records,
    addRecord,
    updateStatus,
    removeRecord,
    totals,
    setRecords,
  };
}
