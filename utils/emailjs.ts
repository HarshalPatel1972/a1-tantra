import emailjs from "@emailjs/browser";

if (typeof window !== "undefined") {
  emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "");
}

export type EmailSubmissionType =
  | "lead"
  | "booking"
  | "contact"
  | "newsletter"
  | "journey";

export interface EmailFormData {
  type?: EmailSubmissionType;
  from_name: string;
  from_email: string;
  phone?: string;
  subject?: string;
  message: string;
  reply_to?: string;
  website?: string; // honeypot
}

export interface EmailSendResult {
  ok: boolean;
  error?: string;
}

export const sendEmailDetailed = async (
  formData: EmailFormData
): Promise<EmailSendResult> => {
  try {
    const type: EmailSubmissionType = formData.type || "contact";
    const apiRes = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type,
        from_name: formData.from_name,
        from_email: formData.from_email,
        phone: formData.phone || "",
        subject: formData.subject || "New Message from A1 Tantra",
        message: formData.message,
        website: formData.website || "",
      }),
    });

    const payload = (await apiRes.json().catch(() => ({}))) as {
      ok?: boolean;
      mode?: "server" | "client" | "ignored";
      error?: string;
    };

    if (!apiRes.ok || !payload.ok) {
      return {
        ok: false,
        error: payload.error || "Unable to send your request. Please try again.",
      };
    }

    if (payload.mode === "server" || payload.mode === "ignored") {
      return { ok: true };
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
    if (!serviceId || !templateId) {
      return {
        ok: false,
        error: "Messaging service is not configured yet. Please reach out on WhatsApp.",
      };
    }

    const response = await emailjs.send(serviceId, templateId, {
      name: formData.from_name,
      email: formData.from_email,
      title: formData.subject || "New Message from A1 Tantra",
      message: formData.message,
      reply_to: formData.reply_to || formData.from_email,
    });

    return { ok: response.status === 200 };
  } catch (error) {
    console.error("Failed to send email:", error);
    return {
      ok: false,
      error: "Network error. Please check your connection and try again.",
    };
  }
};

export const sendEmail = async (formData: EmailFormData): Promise<boolean> => {
  const result = await sendEmailDetailed(formData);
  return result.ok;
};

export const sendNewsletterSignup = async (
  email: string,
  website = ""
): Promise<EmailSendResult> => {
  return sendEmailDetailed({
    type: "newsletter",
    from_name: "Sacred Guide Seeker",
    from_email: email,
    subject: "Sacred Tantra Starter Guide Request",
    message: `Seeker Email: ${email}\n\nRequested the Sacred Tantra Starter Guide.`,
    website,
  });
};

export const sendBookingRequest = async (
  name: string,
  phone: string,
  sessionType: string,
  city?: string,
  website = ""
): Promise<EmailSendResult> => {
  return sendEmailDetailed({
    type: "booking",
    from_name: name,
    from_email: "noreply@a1-tantra.com",
    phone,
    subject: `Booking Request: ${sessionType}`,
    message: `
      Booking Request Details:
      Name: ${name}
      Phone/WhatsApp: ${phone}
      Session Type: ${sessionType}
      Preferred City: ${city || "Not Specified"}
    `,
    website,
  });
};

export const sendLeadRequest = async (
  name: string,
  phone: string,
  goal: string,
  city?: string,
  website = ""
): Promise<EmailSendResult> => {
  return sendEmailDetailed({
    type: "lead",
    from_name: name,
    from_email: "noreply@a1-tantra.com",
    phone,
    subject: `Discovery Call Request: ${goal}`,
    message: `
      Discovery Call Request Details:
      Name: ${name}
      WhatsApp Number: ${phone}
      Goal/Interest: ${goal}
      Preferred City: ${city || "Not Specified"}
    `,
    website,
  });
};
