export type CommunicationCategory =
  | "booking"
  | "payment"
  | "guide-application"
  | "support"
  | "escalation";

export type PaymentMethod = "stripe" | "paypal" | "cash" | "bank";

export type CommunicationChannel = "email" | "call" | "whatsapp";

export type CommunicationStatus = "new" | "in-progress" | "completed" | "escalated";

export interface CommunicationRecord {
  id: string;
  timestamp: string;
  contactName: string;
  contactEmail?: string;
  contactPhone?: string;
  channel: CommunicationChannel;
  category: CommunicationCategory;
  subject: string;
  summary: string;
  status: CommunicationStatus;
  followUpAt?: string;
  notes: string;
}

export interface EmailTemplate {
  id: string;
  label: string;
  category: CommunicationCategory;
  subject: string;
  body: string;
}

export interface CallFlow {
  id: string;
  title: string;
  steps: string[];
  followUp: string;
}

export interface PaymentInstruction {
  method: PaymentMethod;
  title: string;
  details: string[];
  reminders: string[];
}
