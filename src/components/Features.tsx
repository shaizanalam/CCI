import {
  GraduationCap,
  BookOpen,
  Users,
  CalendarCheck,
  FileCheck2,
  UserCheck,
  Coins,
  Gift,
  Target,
  Phone,
  MessageCircle,
  MapPin,
  ArrowRight,
  Clock,
  HelpCircle,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const featuredPillars = [
  {
    icon: Users,
    metric: "24",
    unit: "max students / batch",
    title: "Small-batch mentorship",
    description:
      "Every classroom is capped at 24 students so faculty spot conceptual gaps early and keep direct eye contact.",
  },
  {
    icon: FileCheck2,
    metric: "100%",
    unit: "parent transparency",
    title: "Weekly tests & signed scorecards",
    description:
      "Evaluated answer sheets and weekly progress reports are sent home for parent signatures, paired with regular PTMs.",
  },
];

const corePillars = [
  { icon: GraduationCap, title: "Dedicated subject faculty", detail: "Domain specialists for CBSE, ICSE, CG Board, JEE, and NEET." },
  { icon: BookOpen, title: "Concept-first pedagogy", detail: "Root principles and NCERT mastery instead of rote memorization." },
  { icon: CalendarCheck, title: "Weekly exam-pattern series", detail: "Scheduled assessments replicating board and entrance marking schemes." },
  { icon: Clock, title: "Sunday revision & mock clinics", detail: "Weekend doubt sessions and full-length timed test simulations." },
  { icon: Gift, title: "Complimentary notes & DPPs", detail: "Chapter booklets, formula sheets, and Daily Practice Problems included." },
  { icon: HelpCircle, title: "1-on-1 doubt desks", detail: "Physical counseling desks available after standard lecture hours." },
  { icon: UserCheck, title: "Remedial & topper tracks", detail: "Targeted support for slow learners and rank-challenge modules." },
  { icon: Coins, title: "Transparent installment plan", detail: "Accessible fee structure with flexible part-payment options." },
];

const admissionStreams = [
  {
    title: "Class 1st to 12th",
    subtitle: "All Subjects · CBSE / ICSE / CG Board",
    badge: "Foundation to boards",
  },
  {
    title: "PCM | PCB | Commerce",
    subtitle: "Class 11th & 12th Specialization",
    badge: "Senior secondary",
  },
  {
    title: "NEET & JEE Target",
    subtitle: "Medical & Engineering Entrance",
    badge: "Competitive batches",
  },
];

const Features = () => {
  const handleScrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="features" className="py-14 md:py-24 bg-card border-b border-border">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="section-title">Where learning meets discipline</h2>
            <p className="section-sub mb-0">
              Small-batch mentorship, weekly testing, and complete parent transparency at our Mathpurena campus.
            </p>
          </div>
          <button
            type="button"
            onClick={handleScrollToContact}
            className="bg-primary text-primary-foreground px-5 h-11 rounded-lg text-sm font-medium hover:bg-navy-light active:scale-[0.98] transition-colors inline-flex items-center gap-2 w-fit shrink-0"
          >
            <span>Enquire for admission</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* 3 Stream Cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {admissionStreams.map((stream) => (
            <div
              key={stream.title}
              className="rounded-2xl p-6 border border-border border-t-2 border-t-primary bg-background flex flex-col justify-between shadow-[var(--shadow-sm)]"
            >
              <span className="font-mono text-xs text-muted-foreground mb-3 block">
                {stream.badge}
              </span>
              <div>
                <h3 className="font-heading text-xl font-medium text-foreground mb-1">
                  {stream.title}
                </h3>
                <p className="text-muted-foreground text-sm">{stream.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Asymmetric Bento: 2 High-Contrast Navy Metric Cards + 8 Numbered Pillars */}
        <div className="grid lg:grid-cols-12 gap-6 mb-14">
          <div className="lg:col-span-5 flex flex-col gap-6">
            {featuredPillars.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06} className="flex-1">
                <div className="h-full rounded-2xl p-6 sm:p-8 bg-navy text-primary-foreground border border-white/10 flex flex-col justify-between shadow-[var(--shadow-md)]">
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                      <span className="font-heading text-4xl sm:text-5xl font-medium text-gold-light tabular-nums tracking-tight block">
                        {item.metric}
                      </span>
                      <span className="font-mono text-xs text-primary-foreground/70 mt-1 block">
                        {item.unit}
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-white/[0.08] border border-white/10 text-gold-light flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-medium text-primary-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-primary-foreground/75 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="h-full rounded-2xl bg-background border border-border divide-y divide-border">
              {corePillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="p-4 sm:px-6 sm:py-4 flex items-start gap-4 hover:bg-muted/40 transition-colors"
                >
                  <span className="font-mono text-xs text-muted-foreground pt-1 tabular-nums w-6 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="w-8 h-8 rounded-md bg-muted text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <pillar.icon className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-medium text-foreground text-sm sm:text-base leading-snug">
                      {pillar.title}
                    </h4>
                    <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mt-0.5">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Free Demo Class & Mission Banner */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="rounded-2xl p-6 sm:p-8 bg-background border border-border flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 bg-muted text-foreground font-medium px-3 py-1 rounded-md text-xs mb-4">
                <Gift className="w-3.5 h-3.5 text-primary" strokeWidth={1.5} />
                <span>4-day free trial</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-medium text-foreground mb-2">
                Free demo classes available
              </h3>
              <p className="text-muted-foreground text-sm sm:text-base mb-6 leading-relaxed">
                Experience our classroom teaching, small-batch mentorship, and doubt resolution for four days before taking admission.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/919131860077?text=Hi%20CCI,%20I%20want%20to%20book%20a%20FREE%20Demo%20Class%20for%20Session%202026-27."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-5 h-11 rounded-lg font-medium text-sm hover:bg-navy-light active:scale-[0.98] transition-colors inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                <span>Book demo</span>
              </a>
              <a
                href="tel:+919131860077"
                className="bg-card border border-border text-foreground px-5 h-11 rounded-lg font-medium text-sm hover:bg-muted active:scale-[0.98] transition-colors inline-flex items-center gap-2 tabular-nums"
              >
                <Phone className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                <span>+91 91318 60077</span>
              </a>
            </div>
          </div>

          <div className="rounded-2xl p-6 sm:p-8 bg-navy text-primary-foreground flex flex-col justify-between border border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/[0.08] text-gold-light font-medium px-3 py-1 rounded-md text-xs mb-4">
                <Target className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Our mission</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-medium text-primary-foreground mb-3">
                Strong concepts, consistent results
              </h3>
              <p className="text-primary-foreground/75 text-sm sm:text-base leading-relaxed mb-6">
                We maintain strict academic discipline, continuous feedback loops with parents, and structured revision cycles so every student builds lasting clarity.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-primary-foreground/75">
              <MapPin className="w-4 h-4 text-gold-light shrink-0" strokeWidth={1.5} />
              <span>Campus at Sai Ssimran City, Mathpurena, Raipur</span>
            </div>
          </div>
        </div>

        {/* Bottom Contact Help Strip */}
        <div className="bg-background border border-border rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-muted text-primary flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="font-heading text-lg font-medium text-foreground mb-1">
                Questions about admissions, fees, or batch timings?
              </h4>
              <p className="text-muted-foreground text-sm">
                Call or WhatsApp us at <span className="font-medium text-foreground tabular-nums">+91 91318 60077</span> to speak with our academic counsellor.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href="https://maps.app.goo.gl/jif85eXb8ByjXiVj7?g_st=awb"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-initial bg-card border border-border text-foreground px-4 h-11 rounded-lg text-sm font-medium hover:bg-muted active:scale-[0.98] transition-colors inline-flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              <span>View on Maps</span>
            </a>
            <button
              type="button"
              onClick={handleScrollToContact}
              className="flex-1 md:flex-initial bg-primary text-primary-foreground px-5 h-11 rounded-lg text-sm font-medium hover:bg-navy-light active:scale-[0.98] transition-colors inline-flex items-center justify-center"
            >
              Contact us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
