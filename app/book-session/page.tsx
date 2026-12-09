"use client";

import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import ConsultationBanner from "@/components/ConsultationBanner";

export default function BookingPage() {
  const faqs = [
    {
      q: "Is this confidential?",
      a: "Completely. All sessions are private and we never share your information. We maintain a sacred, safe space for all seekers."
    },
    {
      q: "What if I've never tried Tantra before?",
      a: "Perfect. Most of our seekers are beginners. The therapy is tailored entirely to your comfort and experience level."
    },
    {
      q: "How do in-person sessions work?",
      a: "All therapy sessions are conducted in person. After submitting your request, we coordinate location arrangements and schedule details directly."
    }
  ];

  return (
    <div>
      <ConsultationBanner />
      <div className="pt-12 md:pt-16 pb-24 bg-cream min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 relative">
            {/* Social Proof / Urgency Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFF0DF]/90 backdrop-blur-md border-2 border-[#D4AF37]/40 rounded-full mb-5 shadow-md scale-90 md:scale-100">
               <span className="flex h-2.5 w-2.5 relative">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-600"></span>
               </span>
               <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-[#3F2F27]">
                 3 seekers booked this week · Next available: This week
               </span>
            </div>

            <h1 className="font-title text-4xl md:text-5xl lg:text-6xl font-black text-deep-brown mb-3 leading-none">
              Begin Your{" "}
              <span className="text-accent-red italic underline decoration-1 underline-offset-4">
                Journey
              </span>
            </h1>
            <p className="text-sm md:text-base text-deep-brown/70 max-w-xl mx-auto font-body font-medium leading-relaxed">
              Sessions fill up fast. Secure your spot today and start your transformation with an authentic guide.
            </p>
          </div>

          <div className="bg-white dark:bg-surface-card p-8 md:p-12 rounded-[2rem] border border-deep-brown/10 shadow-2xl shadow-deep-brown/5 mb-16">
            <BookingForm />
          </div>

          {/* FAQ Section */}
          <div className="max-w-xl mx-auto space-y-12">
            <h2 className="font-title text-3xl md:text-4xl font-bold text-deep-brown text-center mb-12">
              Common Questions
            </h2>
            <div className="space-y-8">
              {faqs.map((faq, idx) => (
                <div key={idx} className="space-y-3">
                  <h3 className="font-title text-xl font-bold text-deep-brown flex items-start gap-3">
                    <span className="text-accent-red">Q:</span>
                    {faq.q}
                  </h3>
                  <p className="font-body text-deep-brown/70 leading-relaxed pl-8">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
