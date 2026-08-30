import { motion } from "framer-motion";
import { GraduationCap, TrendingUp, Users, BookOpen, Clock, Wifi } from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Expert Faculty",
    description: "7 experienced educators and subject matter specialists with proven competitive exam track records and decades of combined teaching experience.",
    gradient: "from-[hsl(215,65%,20%)] to-[hsl(215,50%,35%)]",
  },
  {
    icon: TrendingUp,
    title: "Proven Results",
    description: "98% success rate consistently maintained across all courses with numerous top rankers in NEET, JEE, and board examinations every year.",
    gradient: "from-[hsl(150,45%,22%)] to-[hsl(150,45%,36%)]",
  },
  {
    icon: Users,
    title: "Small Batch Sizes",
    description: "Intentionally limited class sizes ensure each student receives personalized attention, progress tracking, and targeted improvement plans.",
    gradient: "from-[hsl(38,55%,35%)] to-[hsl(38,65%,50%)]",
  },
  {
    icon: BookOpen,
    title: "Premium Study Materials",
    description: "Comprehensive, up-to-date study materials crafted by our faculty — covering theory, practice questions, and mock test series.",
    gradient: "from-[hsl(280,40%,25%)] to-[hsl(280,35%,40%)]",
  },
  {
    icon: Clock,
    title: "Flexible Batch Timings",
    description: "Morning (7–11 AM), Afternoon (2–4 PM), and Evening (4–9 PM) batches designed to suit every student's schedule.",
    gradient: "from-[hsl(10,50%,25%)] to-[hsl(10,45%,38%)]",
  },
  {
    icon: Wifi,
    title: "Modern Infrastructure",
    description: "AC classrooms, high-speed WiFi, smart boards, and a clean learning environment — everything designed to maximize focus and retention.",
    gradient: "from-[hsl(195,50%,20%)] to-[hsl(195,45%,35%)]",
  },
];

const Features = () => (
  <section id="features" className="py-12 sm:py-16 md:py-24 bg-cream">
    <div className="section-container">
      <div className="section-tag">Why Choose Us</div>
      <h2 className="section-title">Built for Student Success</h2>
      <p className="section-sub">
        We don't just teach — we mentor, monitor, and motivate every student to reach their full potential.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="bg-background rounded-2xl p-4 sm:p-5 md:p-7 border border-border/50 group relative overflow-hidden cursor-default"
            style={{ boxShadow: "var(--shadow-sm)" }}
          >
            {/* Top gradient bar — always visible but grows on hover */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-gold to-primary scale-x-[0.3] group-hover:scale-x-100 origin-center transition-transform duration-500 ease-out" />

            {/* Background glow on hover */}
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gold/0 group-hover:bg-gold/5 transition-all duration-500 blur-3xl" />

            <div className={`relative w-10 sm:w-12 md:w-14 h-10 sm:h-12 md:h-14 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-3 sm:mb-4 md:mb-5 shadow-md group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
              <f.icon className="w-5 sm:w-6 h-5 sm:h-6 text-primary-foreground" />
            </div>
            <h3 className="font-heading text-lg sm:text-xl font-bold text-primary mb-1 sm:mb-2 group-hover:text-gold transition-colors duration-300">{f.title}</h3>
            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed line-clamp-3 sm:line-clamp-none">{f.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
