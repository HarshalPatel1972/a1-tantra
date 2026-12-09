import Link from "next/link";
import Footer from "@/components/Footer";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-cream flex flex-col justify-between">
      <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 flex-1 flex items-center justify-center">
        <div className="max-w-lg w-full bg-white border border-deep-brown/10 rounded-3xl p-8 sm:p-10 shadow-xl text-center">
          <p className="font-nav text-xs font-black uppercase tracking-[0.3em] text-accent-red mb-3">
            Private Client Access
          </p>
          <h1 className="font-title text-3xl sm:text-4xl font-bold text-deep-brown mb-4">
            Direct Booking Only
          </h1>
          <p className="font-body text-sm sm:text-base text-deep-brown/75 leading-relaxed mb-8">
            For your privacy and security, A1 Tantra does not store client accounts or passwords in the browser. All consultations and in-person sessions are coordinated privately via our booking form or WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/book-session"
              className="px-6 py-3.5 bg-[#E44426] hover:bg-[#B8321B] text-white font-nav text-xs font-black uppercase tracking-widest rounded-xl shadow-md transition-colors"
            >
              Request Session
            </Link>
            <Link
              href="/"
              className="px-6 py-3.5 border border-deep-brown/20 text-deep-brown hover:bg-deep-brown/5 font-nav text-xs font-bold uppercase tracking-widest rounded-xl transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
