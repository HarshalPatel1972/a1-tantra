import Link from "next/link";
import Footer from "@/components/Footer";

export default function AdvisoryPage() {
  const pillars = [
    {
      title: "Private Relationship & Intimacy Guidance",
      description:
        "Confidential 1-on-1 or couples consultations focused on emotional clarity, energetic harmony, and mindful presence.",
    },
    {
      title: "Lineage-Rooted Practitioner Support",
      description:
        "Direct guidance from experienced practitioners trained in traditional breathwork, somatic grounding, and meditative awareness.",
    },
    {
      title: "Tailored In-Person Coordination",
      description:
        "Start with a complimentary 15-minute discovery call to choose the right path and coordinate in-person availability in your city.",
    },
  ];

  return (
    <div>
      <div className="pt-32 pb-24 bg-cream min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="serif-heading text-4xl sm:text-5xl font-bold text-deep-brown mb-6">
            Relationship &amp; Personal Tantra Advisory
          </h1>
          <p className="text-lg text-deep-brown/75 mb-12 leading-relaxed">
            Work directly with experienced A1 Tantra practitioners for grounded, confidential guidance tailored to your personal or partnership journey.
          </p>

          <div className="space-y-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-8 bg-white border-l-4 border-accent-red rounded-xl shadow-xs"
              >
                <h2 className="serif-heading text-2xl font-bold text-deep-brown mb-2">
                  {pillar.title}
                </h2>
                <p className="text-deep-brown/75 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-deep-brown text-cream rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="serif-heading text-2xl font-bold mb-2">
                Schedule Your Free 15-Minute Discovery Call
              </h3>
              <p className="text-cream/80 text-sm">
                Speak privately with our team before booking an in-person session.
              </p>
            </div>
            <Link
              href="/book-session"
              className="shrink-0 px-7 py-3.5 bg-[#E44426] hover:bg-white text-white hover:text-[#E44426] font-nav text-xs font-black uppercase tracking-widest rounded-xl transition-colors"
            >
              Book Consultation →
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
