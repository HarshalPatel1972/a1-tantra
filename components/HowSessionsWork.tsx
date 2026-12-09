export default function HowSessionsWork() {
  const steps = [
    {
      num: "01",
      title: "Book Call or Request",
      description:
        "Submit our simple request form. We will contact you on WhatsApp within 2-4 hours.",
      icon: "📅",
    },
    {
      num: "02",
      title: "Discuss Goals & Location",
      description:
        "We align on your specific therapy goals, preferred city, and comfortable location arrangements.",
      icon: "💬",
    },
    {
      num: "03",
      title: "Confirm Details",
      description:
        "All scheduling, fees, and location details are finalized and confirmed securely.",
      icon: "🔒",
    },
    {
      num: "04",
      title: "Practitioner Travels",
      description:
        "Our certified practitioner travels to the agreed city/location in India on the scheduled dates.",
      icon: "✈️",
    },
    {
      num: "05",
      title: "In-Person Session",
      description:
        "The therapy session is conducted in person, in a safe, quiet, and completely confidential environment.",
      icon: "🧘",
    },
  ];

  return (
    <section className="py-20 bg-[#2C201A] dark:bg-[#140F0D] text-[#F5ECE2] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37]/[0.025] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <p className="text-[#E8C85A] font-nav text-xs font-black uppercase tracking-[0.3em] mb-3">
            In-Person Process
          </p>
          <h2 className="font-title text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            How Sessions Work
          </h2>
          <p className="font-body text-[#F5ECE2]/75 max-w-xl mx-auto text-base">
            Grounded, professional, and reliable. We coordinate everything directly with you for a seamless in-person experience.
          </p>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative">
          <div className="hidden lg:block absolute top-[40px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[#D4AF37]/10 via-[#D4AF37]/30 to-[#D4AF37]/10 -z-10" />

          {steps.map((s) => (
            <div key={s.num} className="flex flex-col items-center text-center px-2 group">
              <div className="w-16 h-16 rounded-2xl bg-white/10 border border-[#D4AF37]/35 flex items-center justify-center text-2xl mb-6 relative group-hover:scale-105 group-hover:border-[#E8C85A] transition-transform duration-300 shadow-xl">
                <span>{s.icon}</span>
                <span className="absolute -top-2.5 -right-2.5 bg-[#E44426] text-white text-[9px] font-black w-6 h-6 rounded-full flex items-center justify-center font-nav shadow-md">
                  {s.num}
                </span>
              </div>

              <h3 className="font-title text-lg font-bold text-white mb-2 group-hover:text-[#E8C85A] transition-colors duration-300">
                {s.title}
              </h3>

              <p className="font-body text-xs sm:text-sm text-[#F5ECE2]/80 leading-relaxed max-w-[200px] mx-auto">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
