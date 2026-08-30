import { motion } from "framer-motion";
import { BookOpen, Phone, Star, Atom, Calculator, GraduationCap, School, Clock, MapPin } from "lucide-react";

const courseItems = [
  { icon: Atom, label: "11th & 12th Science (PCB/PCM)" },
  { icon: Calculator, label: "Mathematics & Foundation" },
  { icon: GraduationCap, label: "NEET & JEE Preparation" },
  { icon: School, label: "School Curriculum (1–12)" },
  { icon: Clock, label: "Morning · Afternoon · Evening Batches" },
];

const heroStats = [
  { value: "500+", label: "Students Guided" },
  { value: "10+", label: "Years Experience" },
  { value: "Expert", label: "Faculty Team" },
];

const Hero = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, hsl(215 65% 14%) 0%, hsl(215 50% 24%) 35%, hsl(210 55% 18%) 65%, hsl(215 65% 14%) 100%)",
      }}
    >
      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Glowing orbs — enhanced */}
      <div className="absolute -top-32 -right-32 w-[350px] h-[350px] sm:w-[450px] sm:h-[450px] md:w-[550px] md:h-[550px] rounded-full bg-gold/12 blur-[100px]" />
      <div className="absolute -bottom-16 left-[5%] w-44 h-44 sm:w-60 sm:h-60 md:w-80 md:h-80 rounded-full bg-green/10 blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-foreground/[0.015] blur-[120px]" />

      {/* Animated floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-gold/30"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.7,
            }}
          />
        ))}
      </div>

      <div className="section-container relative z-10 w-full grid lg:grid-cols-2 gap-8 md:gap-16 items-center py-8 sm:py-12 md:py-16 overflow-hidden">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-gold/15 border border-gold/30 text-gold-light text-xs font-bold tracking-wide uppercase px-4 py-1.5 rounded-full mb-6"
          >
            <Star className="w-3.5 h-3.5" />
            Raipur's Most Trusted Institute
          </motion.div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-black text-primary-foreground leading-[1.15] mb-6 tracking-tight">
            NEET • JEE • BOARDS<br />
            <motion.em
              className="text-gold-light italic inline-block mt-2"
              animate={{ textShadow: ["0 0 8px hsl(38 65% 63% / 0.2)", "0 0 20px hsl(38 65% 63% / 0.5)", "0 0 8px hsl(38 65% 63% / 0.2)"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              COACHING IN RAIPUR
            </motion.em>
          </h1>

          <p className="text-primary-foreground/70 text-base sm:text-lg max-w-[520px] mb-8 leading-relaxed">
            <strong className="text-white font-medium block mb-2">Learn Better. Prepare Smarter. Achieve More.</strong>
            Personalized coaching, expert faculty and structured test preparation for Classes 1–12, NEET, JEE and competitive examinations.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollTo("#courses")}
              className="inline-flex items-center gap-2 bg-gold text-primary-foreground px-8 py-3.5 rounded-full font-semibold text-base shadow-lg hover:bg-gold-light transition-colors duration-300"
              style={{ boxShadow: "0 8px 30px hsl(38 55% 50% / 0.45)" }}
            >
              <BookOpen className="w-4 h-4" />
              Explore Courses
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollTo("#contact")}
              className="inline-flex items-center gap-2 border-2 border-primary-foreground/30 text-primary-foreground px-7 py-3.5 rounded-full font-semibold text-base hover:bg-primary-foreground/10 hover:border-primary-foreground/50 transition-all duration-300"
            >
              <Phone className="w-4 h-4" />
              Book Free Counselling
            </motion.button>
          </div>

          {/* Inline stats */}
          <div className="flex gap-8 pt-6 border-t border-primary-foreground/10">
            {heroStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.15 }}
              >
                <span className="font-heading text-2xl sm:text-3xl font-bold text-gold-light block">
                  {stat.value}
                </span>
                <span className="text-primary-foreground/45 text-xs tracking-wide mt-0.5 block">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right visual — floating course card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:flex justify-center items-center"
        >
          <div className="relative">
            {/* Floating badge top-right */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="hidden md:flex absolute -top-5 -right-8 bg-background rounded-xl px-4 py-2.5 shadow-lg text-sm font-semibold text-primary flex-row items-center gap-2 border border-border/50 z-10"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-green animate-pulse" />
              Admissions Open 2026
            </motion.div>

            {/* Main card */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="bg-primary-foreground/[0.07] backdrop-blur-xl border border-primary-foreground/15 rounded-2xl p-6"
              style={{ boxShadow: "0 32px 80px rgba(0,0,0,0.4)" }}
            >
              <ul className="flex flex-col gap-3 min-w-[260px]">
                {courseItems.map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-3 bg-primary-foreground/[0.08] rounded-xl px-4 py-3 text-primary-foreground text-sm font-medium border border-primary-foreground/10 hover:bg-primary-foreground/[0.14] hover:border-gold/30 transition-all duration-300 cursor-default"
                  >
                    <item.icon className="w-5 h-5 text-gold-light shrink-0" />
                    {item.label}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Floating badge bottom-left */}
            <motion.div
              animate={{ y: [4, -8, 4] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="hidden md:flex absolute -bottom-4 -left-8 bg-background rounded-xl px-4 py-2.5 shadow-lg text-sm font-semibold text-primary flex-row items-center gap-2 border border-border/50 z-10"
            >
              <MapPin className="w-4 h-4 text-gold" />
              Sai Ssimran City, Raipur
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
