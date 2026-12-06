import { Phone, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const AdmissionCTA = () => {
  return (
    <section className="py-14 md:py-24 bg-background border-b border-border">
      <div className="section-container">
        <Reveal className="bg-navy rounded-2xl p-8 sm:p-12 md:p-16 text-center max-w-5xl mx-auto border border-white/10">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-primary-foreground leading-[1.12] tracking-tight mb-4 [text-wrap:balance]">
            Ready to start your preparation
          </h2>
          <p className="text-primary-foreground/75 text-base sm:text-lg mb-8 max-w-[56ch] mx-auto leading-relaxed">
            Book a 4-day free demo class or schedule an academic counselling session at our Mathpurena campus.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <button
              type="button"
              onClick={() => {
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gold text-white px-6 h-12 rounded-lg font-medium text-sm sm:text-base hover:bg-gold-light hover:text-navy active:scale-[0.98] transition-colors"
            >
              <Phone className="w-4 h-4" strokeWidth={1.5} />
              Book free counselling
            </button>

            <a
              href="https://wa.me/919131860077"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/[0.08] border border-white/15 text-primary-foreground px-6 h-12 rounded-lg font-medium text-sm sm:text-base hover:bg-white/[0.14] active:scale-[0.98] transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default AdmissionCTA;
