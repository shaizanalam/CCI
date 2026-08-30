import { motion } from "framer-motion";
import { Check, Phone, MessageCircle, ArrowRight, Sparkles, GraduationCap, BookOpen, FlaskConical, Calculator } from "lucide-react";

interface ProgramPlan {
  title: string;
  features: string[];
  popular: boolean;
  icon: React.ElementType;
  highlight?: string;
}

interface PlanGroup {
  category: string;
  description: string;
  plans: ProgramPlan[];
}

const programPlans: PlanGroup[] = [
  {
    category: "School Curriculum",
    description: "Strong academic foundation for young learners across all boards",
    plans: [
      {
        title: "Class 1st – 4th",
        icon: BookOpen,
        features: ["All Subjects", "Regular Classes", "Monthly Assessments", "Activity-Based Learning"],
        popular: false,
      },
      {
        title: "Class 5th – 8th",
        icon: BookOpen,
        features: ["Maths & Science Focus", "Test Series", "All Subjects Coverage", "Concept Building"],
        popular: false,
      },
      {
        title: "Class 9th",
        icon: GraduationCap,
        features: ["Maths & Science", "Study Materials", "Board Exam Prep", "Regular Assessments"],
        popular: false,
        highlight: "Includes FREE Study Materials",
      },
      {
        title: "Class 10th",
        icon: GraduationCap,
        features: [
          "Maths & Science Premium",
          "Study Materials & Notes",
          "Test Series",
          "Exam Series (All Subjects)",
          "Board Exam Preparation",
        ],
        popular: true,
        highlight: "Includes FREE Materials & T-Shirt",
      },
    ],
  },
  {
    category: "11th & 12th Science",
    description: "Expert coaching for JEE, NEET & Board examinations",
    plans: [
      {
        title: "Single Subject",
        icon: FlaskConical,
        features: ["One Subject Focused", "In-Depth Coaching", "Regular Test Series", "Doubt Clearing Sessions"],
        popular: false,
      },
      {
        title: "Double Subject",
        icon: FlaskConical,
        features: ["Two Subjects", "Competitive Exam Prep", "Mock Tests Included", "Expert Faculty"],
        popular: false,
      },
      {
        title: "Triple Subject (PCM/PCB)",
        icon: FlaskConical,
        features: [
          "Physics, Chemistry, Maths/Biology",
          "JEE/NEET Preparation",
          "Complete Test Series",
          "Expert Faculty",
          "Study Materials Included",
        ],
        popular: true,
        highlight: "Best for JEE & NEET Aspirants",
      },
    ],
  },
  {
    category: "11th & 12th Commerce",
    description: "Comprehensive commerce stream coaching for board excellence",
    plans: [
      {
        title: "Commerce Stream",
        icon: Calculator,
        features: [
          "Accountancy",
          "Economics",
          "Business Studies",
          "Board Exam Focus",
          "Practice Papers & Mock Tests",
        ],
        popular: true,
        highlight: "Complete Commerce Package",
      },
    ],
  },
];

const Pricing = () => {
  return (
    <>
      {/* Inject animations */}
      <style>{`
        @keyframes shimmer {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes pulse-border {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        .card-hover-glow {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .card-hover-glow:hover {
          box-shadow: 0 8px 40px hsl(38 55% 50% / 0.15), 0 0 0 1px hsl(38 55% 50% / 0.1);
          transform: translateY(-6px);
        }
        .gradient-border-animated {
          background: linear-gradient(135deg, hsl(38 55% 50%), hsl(215 65% 16%), hsl(38 55% 50%));
          background-size: 200% 200%;
          animation: gradient-shift 4s ease-in-out infinite;
        }
      `}</style>

      <section id="programs" className="py-12 sm:py-16 md:py-24 bg-background">
        <div className="section-container">
          <div className="section-tag">Our Programs</div>
          <h2 className="section-title">Programs We Offer</h2>
          <p className="section-sub">
            Explore our comprehensive coaching programs — reach out to us for personalized fee details and batch information.
          </p>

          {/* ── Contact Banner ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 md:mb-16"
          >
            <div className="relative overflow-hidden rounded-2xl border border-gold/30">
              {/* Animated gradient background */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(135deg, hsl(215 65% 16%) 0%, hsl(215 50% 26%) 40%, hsl(38 55% 50% / 0.15) 100%)",
                }}
              />
              {/* Shimmer sweep */}
              <div
                className="absolute inset-0 -translate-x-full"
                style={{
                  background: "linear-gradient(90deg, transparent 0%, hsla(38, 80%, 65%, 0.12) 50%, transparent 100%)",
                  animation: "shimmer 3s ease-in-out infinite",
                }}
              />

              <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 px-6 sm:px-8 py-6 sm:py-8">
                <div className="flex items-center gap-4 text-center sm:text-left">
                  <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-gold/20 border border-gold/30 items-center justify-center shrink-0">
                    <Sparkles className="w-7 h-7 text-gold-light" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-primary-foreground mb-1">
                      Get Personalized Fee Details
                    </h3>
                    <p className="text-primary-foreground/60 text-sm">
                      Contact us for fee structure, batch timings, and special offers
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 justify-center sm:justify-end shrink-0">
                  <a
                    href="tel:+919131860077"
                    className="inline-flex items-center gap-2 bg-gold text-primary-foreground px-6 py-3 rounded-full font-semibold text-sm hover:bg-gold-light hover:-translate-y-0.5 transition-all duration-300 shadow-md"
                  >
                    <Phone className="w-4 h-4" />
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/919131860077?text=Hi%2C%20I%20would%20like%20to%20know%20about%20the%20fee%20structure%20and%20available%20programs."
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-primary-foreground/30 text-primary-foreground px-6 py-3 rounded-full font-semibold text-sm hover:bg-primary-foreground/10 hover:border-primary-foreground/50 transition-all duration-300"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Program Groups ── */}
          <div className="space-y-8 md:space-y-16">
            {programPlans.map((planGroup) => (
              <div key={planGroup.category}>
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-primary mb-2">
                    {planGroup.category}
                  </h3>
                  <p className="text-muted-foreground text-sm max-w-md mx-auto">
                    {planGroup.description}
                  </p>
                </div>
                <div className={`grid gap-3 sm:gap-4 md:gap-6 xl:gap-8 ${
                  planGroup.plans.length === 1 
                    ? "max-w-md mx-auto" 
                    : planGroup.plans.length <= 3 
                      ? "md:grid-cols-2 lg:grid-cols-3" 
                      : "md:grid-cols-2 lg:grid-cols-4"
                }`}>
                  {planGroup.plans.map((plan, planIndex) => (
                    <motion.div
                      key={plan.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: planIndex * 0.1,
                        duration: 0.5,
                      }}
                      className={`relative rounded-2xl overflow-hidden border transition-all duration-300 card-hover-glow ${
                        plan.popular
                          ? "border-gold/50 bg-gradient-to-br from-gold/5 to-gold/[0.02] ring-1 ring-gold/20 lg:scale-105"
                          : "border-border/50 bg-background hover:border-border"
                      }`}
                      style={{ boxShadow: plan.popular ? "var(--shadow-lg)" : "var(--shadow-sm)" }}
                    >
                      {plan.popular && (
                        <div className="absolute top-0 right-0 gradient-to-bl from-gold/20 to-transparent w-32 h-32"></div>
                      )}

                      {plan.popular && (
                        <div className="absolute top-4 left-1/2 -translate-x-1/2">
                          <span className="bg-gold text-primary-foreground text-xs font-bold px-3 py-1 rounded-full tracking-wide">
                            MOST POPULAR
                          </span>
                        </div>
                      )}

                      <div className={`p-3 sm:p-4 md:p-6 ${plan.popular ? "pt-10 sm:pt-12 md:pt-14" : ""}`}>
                        {/* Icon & Title */}
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-primary to-navy-light flex items-center justify-center shadow-md shrink-0">
                            <plan.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
                          </div>
                          <h4 className="font-heading text-lg sm:text-xl font-bold text-primary">
                            {plan.title}
                          </h4>
                        </div>

                        {/* Highlight badge */}
                        {plan.highlight && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="mb-4"
                          >
                            <div className="relative overflow-hidden rounded-lg border border-gold/25 bg-gold/10 px-3 py-2">
                              <div
                                className="absolute inset-0 -translate-x-full"
                                style={{
                                  background: "linear-gradient(90deg, transparent 0%, hsla(38, 80%, 65%, 0.15) 50%, transparent 100%)",
                                  animation: "shimmer 3s ease-in-out infinite",
                                }}
                              />
                              <span className="relative flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gold">
                                <Sparkles className="w-3.5 h-3.5" />
                                {plan.highlight}
                              </span>
                            </div>
                          </motion.div>
                        )}

                        {/* Features */}
                        <div className="space-y-2.5 mb-5 sm:mb-6">
                          {plan.features.map((feature) => (
                            <div key={feature} className="flex items-start gap-3">
                              <Check className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
                              <span className="text-foreground text-sm leading-relaxed">{feature}</span>
                            </div>
                          ))}
                        </div>

                        {/* CTA Button */}
                        <button
                          onClick={() => {
                            sessionStorage.setItem("selectedCourse", plan.title);
                            document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className={`w-full py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-300 flex items-center justify-center gap-2 group/btn ${
                            plan.popular
                              ? "bg-gold text-primary-foreground hover:bg-gold-light hover:shadow-lg"
                              : "bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground"
                          }`}
                        >
                          Contact for Details
                          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* ── Bottom CTA ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 md:mt-16 text-center"
          >
            <div className="bg-cream rounded-2xl p-6 sm:p-8 md:p-10 border border-border/50">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-primary mb-3">
                Have Questions About Our Programs?
              </h3>
              <p className="text-muted-foreground text-sm sm:text-base max-w-lg mx-auto mb-6">
                Our team is ready to help you choose the right program. Get in touch for fee details, batch timings, demo classes, and special offers.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <button
                  onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-navy-light hover:-translate-y-0.5 transition-all duration-300 shadow-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Us a Message
                </button>
                <a
                  href="tel:+919131860077"
                  className="inline-flex items-center gap-2 border-2 border-primary/30 text-primary px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-primary/5 hover:border-primary/50 transition-all duration-300"
                >
                  <Phone className="w-4 h-4" />
                  +91 91318 60077
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Pricing;
