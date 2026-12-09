export const GOOGLE_TAG_ID = "AW-17953286510";

export const CONVERSION_LABELS = {
  booking: "dgu2CMHby4kcEO7S5fBC",
  whatsapp: "ekaDCMTby4kcEO7S5fBC",
  contact: "037WCMfby4kcEO7S5fBC",
  journey: "puoICMrby4kcEO7S5fBC",
  newsletter: "lN1mCM3by4kcEO7S5fBC",
} as const;

type ConversionType = keyof typeof CONVERSION_LABELS;

interface TrackingParams {
  value?: number;
  currency?: string;
  transaction_id?: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (
      command: "js" | "config" | "event",
      target: string | Date,
      params?: Record<string, unknown>
    ) => void;
  }
}

const trackConversion = (type: ConversionType, params: TrackingParams = {}) => {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    try {
      window.gtag("event", "conversion", {
        send_to: `${GOOGLE_TAG_ID}/${CONVERSION_LABELS[type]}`,
        value: params.value,
        currency: params.currency || "INR",
        transaction_id: params.transaction_id,
      });
    } catch (error) {
      console.error(`Google Ads tracking error for ${type}:`, error);
    }
  }
};

export const trackBooking = (transactionId?: string) => {
  const id =
    transactionId ||
    `book_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
  trackConversion("booking", { value: 500, transaction_id: id });
};

export const trackWhatsApp = () => {
  trackConversion("whatsapp", { value: 300 });
};

export const trackContactForm = () => {
  trackConversion("contact", { value: 200 });
};

export const trackJourney = () => {
  trackConversion("journey", { value: 150 });
};

export const trackNewsletter = () => {
  trackConversion("newsletter", { value: 50 });
};

export const trackPhoneCall = () => {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    try {
      window.gtag("event", "phone_call_click", {
        value: 100,
        currency: "INR",
      });
    } catch (error) {
      console.error("Google Ads tracking error for phone call:", error);
    }
  }
};

export const trackDiscoveryCallSubmit = () => {
  trackConversion("booking", { value: 400 });
};
