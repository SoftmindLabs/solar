"use server";

export type LeadState = { ok: boolean; message: string } | null;

export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const raw = String(formData.get("phone") ?? "").trim();
  const digits = raw.replace(/[^\d]/g, "");
  if (digits.length < 7 || digits.length > 15) {
    return { ok: false, message: "Please enter a valid phone number." };
  }
  // TODO: send to email (e.g. Resend) or CRM webhook. Logged for now.
  console.log("[lead]", { phone: `+${digits}`, at: new Date().toISOString() });
  return { ok: true, message: "Thanks! We'll call you shortly with your free quote." };
}
