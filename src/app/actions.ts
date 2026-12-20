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

export type EnquiryState = { ok: boolean; message: string } | null;

/** /support contact form. Logged for now — wire to email or CRM before launch. */
export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (name.length < 2) return { ok: false, message: "Please enter your full name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, message: "Please enter a valid email address." };
  if (message.length < 10) return { ok: false, message: "Please tell us a little more so we can help." };

  console.log("[enquiry]", {
    name,
    email,
    region: formData.get("region"),
    city: formData.get("city"),
    reason: formData.get("reason"),
    phone: formData.get("phone"),
    at: new Date().toISOString(),
  });
  return { ok: true, message: "Thanks — your message is with the right team. We'll reply within one working day." };
}
