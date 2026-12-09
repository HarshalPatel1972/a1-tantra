import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";

export default function TherapiesPage() {
  const therapies = [
    {
      title: "Tantric Massage & Oil Therapy",
      image: "/images/Tantric-Oil-Therapy.jpg",
      subtitle: "Sacred Bodywork",
      description:
        "Experience the healing power of mindful tantric touch and custom-blended oil strokes designed to calm your nervous system and restore mind-body balance.",
    },
    {
      title: "Energy Healing & Breathwork",
      image: "/images/phases/breathing-process.jpg",
      subtitle: "Subtle Vitality",
      description:
        "Work directly with your breath, marma energy points, and seven chakras for grounded emotional release and energetic clarity.",
    },
    {
      title: "Couples & Guided Tantra Sessions",
      image: "/images/two-people-meditate.webp",
      subtitle: "Mindful Connection",
      description:
        "Deepen presence, communication, and energetic intimacy in a confidential, guided in-person sanctuary.",
    },
  ];

  return (
    <div>
      <div className="pt-32 pb-24 bg-cream min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="serif-heading text-5xl font-bold text-deep-brown mb-6">
            In-Person Spiritual Healing
          </h1>
          <p className="text-lg text-deep-brown/75 mb-12 leading-relaxed">
            Grounded, private in-person therapies tailored to your comfort, pace, and energetic intentions.
          </p>

          <div className="space-y-8">
            {therapies.map((therapy) => (
              <div
                key={therapy.title}
                className="group overflow-hidden rounded-2xl border border-deep-brown/10 bg-white dark:bg-surface-card shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-5 relative h-72 md:h-auto min-h-[260px] overflow-hidden">
                    <Image
                      src={therapy.image}
                      alt={therapy.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 340px"
                    />
                  </div>
                  <div className="md:col-span-7 p-8 flex flex-col justify-center">
                    <span className="text-xs font-nav font-black uppercase tracking-widest text-accent-red mb-2">
                      {therapy.subtitle}
                    </span>
                    <h2 className="serif-heading text-2xl sm:text-3xl font-bold text-deep-brown mb-3">
                      {therapy.title}
                    </h2>
                    <p className="text-deep-brown/75 leading-relaxed mb-6">
                      {therapy.description}
                    </p>
                    <Link
                      href="/book-session"
                      className="inline-block w-fit px-6 py-3 bg-[#E44426] hover:bg-[#B8321B] text-white font-nav text-xs font-black uppercase tracking-widest rounded-xl transition-colors"
                    >
                      Book Session →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-[#E44426] text-white rounded-2xl text-center">
            <p className="mb-4 font-semibold">
              Looking for a tailored in-person therapy session in your city?
            </p>
            <Link
              href="/book-session"
              className="inline-block px-6 py-3 bg-[#FFF0DF] text-[#3F2F27] font-nav text-xs font-black uppercase tracking-widest rounded-xl hover:bg-white transition-colors"
            >
              Book Free Discovery Call →
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
