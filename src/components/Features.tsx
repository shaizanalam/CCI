import { motion } from "framer-motion";
import { GraduationCap, TrendingUp, Users, BookOpen, Clock, ShieldCheck, Activity, Eye, HeartHandshake } from "lucide-react";

const studentFeatures = [
  {
    icon: GraduationCap,
    title: "Expert Faculty",
    description: "Learn from top educators & subject specialists.",
  },
  {
    icon: Users,
    title: "Personal Attention",
    description: "Small batches ensure nobody gets left behind.",
  },
  {
    icon: BookOpen,
    title: "Premium Materials",
    description: "Up-to-date modules & comprehensive test series.",
  },
  {
    icon: TrendingUp,
    title: "Proven Results",
    description: "Consistent top ranks in boards, NEET & JEE.",
  },
  {
    icon: Clock,
    title: "Flexible Timings",
    description: "Morning, afternoon & evening batches available.",
  },
  {
    icon: Activity,
    title: "Regular Tests",
    description: "Weekly assessments and performance tracking.",
  },
];

const parentFeatures = [
  {
    icon: ShieldCheck,
    title: "Safe Environment",
    description: "Secure campus with strict discipline policies.",
  },
  {
    icon: Eye,
    title: "Progress Monitoring",
    description: "Regular PTMs and performance updates.",
  },
  {
    icon: HeartHandshake,
    title: "Holistic Mentorship",
    description: "We focus on mental well-being & stress management.",
  },
];

const Features = () => (
  <section id="features" className="py-24 bg-background relative">
    <div className="container px-4 mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 bg-navy/10 text-navy px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
          <GraduationCap className="w-4 h-4" />
          Why Choose CCI
        </div>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-navy mb-6">
          Built for <span className="text-gold-dark italic">Student Success</span>
        </h2>
        <p className="text-navy/70 text-lg">
          We don't just teach — we mentor, monitor, and motivate every student to reach their full potential.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
        {studentFeatures.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50 flex flex-col gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <f.icon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-navy mb-2">{f.title}</h3>
              <p className="text-navy/70 text-sm leading-relaxed">{f.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-navy rounded-3xl p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 blur-[80px] rounded-full pointer-events-none" />
        <div className="relative z-10 grid md:grid-cols-[1fr_2fr] gap-12 items-center">
          <div>
            <h3 className="font-heading text-3xl font-bold text-primary-foreground mb-4">
              Why Parents <span className="text-gold-light italic">Trust Us</span>
            </h3>
            <p className="text-primary-foreground/70 mb-6">
              We partner with parents to ensure students stay focused, motivated, and on the right track.
            </p>
            <button
              onClick={() => {
                const el = document.getElementById("contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-gold text-primary-foreground px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-gold-light transition-colors"
            >
              Talk to Our Counsellor
            </button>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {parentFeatures.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-navy-light/40 border border-primary-foreground/10 rounded-xl p-5"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center text-gold-light mb-4">
                  <f.icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-primary-foreground text-sm mb-2">{f.title}</h4>
                <p className="text-primary-foreground/60 text-xs leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Features;
