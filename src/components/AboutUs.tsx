import { GraduationCap, Briefcase, Quote } from "lucide-react";
import saurabhImage from "@/assets/WhatsApp Image 2026-04-27 at 14.24.31.jpeg";
import { Reveal } from "@/components/ui/reveal";

const AboutUs = () => (
  <section id="about" className="py-14 md:py-24 bg-background border-b border-border">
    <div className="section-container">
      <Reveal className="max-w-2xl mb-12">
        <h2 className="section-title">Meet our founder</h2>
        <p className="section-sub mb-0">
          Led by academic discipline and personal mentorship, focused on building lasting conceptual clarity.
        </p>
      </Reveal>

      <Reveal delay={0.08} className="bg-card rounded-2xl overflow-hidden border border-border shadow-[var(--shadow-md)]">
        <div className="grid lg:grid-cols-12 items-stretch">
          {/* Rich Navy Portrait Panel */}
          <div className="lg:col-span-4 bg-navy p-6 sm:p-8 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-white/10">
            <div className="w-full max-w-[210px] sm:max-w-[260px] aspect-square rounded-xl overflow-hidden border border-white/15 bg-[#152c4e]">
              <img
                src={saurabhImage}
                alt="Er. Saurabh Sir"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="font-mono text-xs text-gold-light mt-4 text-center">
              Founder &amp; Academic Director
            </p>
          </div>

          {/* Bio & Credentials */}
          <div className="lg:col-span-8 p-6 sm:p-8 md:p-10 flex flex-col justify-center text-left">
            <h3 className="font-heading text-2xl sm:text-3xl font-medium text-foreground mb-5">
              Er. Saurabh Sir
            </h3>

            <div className="relative mb-6 pl-4 border-l-2 border-primary/30">
              <Quote className="w-4 h-4 text-muted-foreground mb-1.5" strokeWidth={1.5} />
              <p className="text-foreground/85 text-base leading-relaxed">
                My mission is to provide not just education, but the right direction. We don&apos;t just teach subjects; we build careers, shape futures, and turn aspirations into reality.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 bg-background rounded-xl border border-border">
                <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-medium text-foreground text-sm mb-0.5">Qualifications</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    B.Ed, M.Sc Maths, MSW, BE Mechanical
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-background rounded-xl border border-border">
                <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center shrink-0">
                  <Briefcase className="w-4 h-4 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-medium text-foreground text-sm mb-0.5">Experience</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed tabular-nums">
                    10+ years in STEM & board coaching
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default AboutUs;
