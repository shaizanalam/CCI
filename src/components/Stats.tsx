import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { GraduationCap, Trophy, Users, CalendarCheck } from "lucide-react";

const stats = [
  { value: 500, suffix: "+", label: "Students Trained", icon: GraduationCap, color: "from-gold to-gold-light" },
  { value: 98, suffix: "%", label: "Success Rate", icon: Trophy, color: "from-green to-emerald-400" },
  { value: 7, suffix: "+", label: "Expert Faculty", icon: Users, color: "from-blue-400 to-cyan-400" },
  { value: 12, suffix: "+", label: "Years of Excellence", icon: CalendarCheck, color: "from-purple-400 to-pink-400" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 25);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <div ref={ref} className="font-heading text-4xl sm:text-5xl font-black text-primary-foreground leading-none">
      {count}<sup className="text-lg align-super text-gold-light">{suffix}</sup>
    </div>
  );
};

const Stats = () => (
  <section
    className="relative py-14 sm:py-18 md:py-24 overflow-hidden"
    style={{
      background: "linear-gradient(135deg, hsl(215 65% 14%) 0%, hsl(215 50% 24%) 50%, hsl(215 65% 14%) 100%)",
    }}
  >
    {/* Pattern */}
    <div
      className="absolute inset-0 opacity-[0.025]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='20' cy='20' r='1'/%3E%3C/g%3E%3C/svg%3E")`,
      }}
    />

    {/* Glowing orbs */}
    <div className="absolute top-0 left-1/4 w-48 h-48 rounded-full bg-gold/8 blur-[80px]" />
    <div className="absolute bottom-0 right-1/4 w-48 h-48 rounded-full bg-blue-400/8 blur-[80px]" />

    <div className="section-container relative z-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, type: "spring", stiffness: 100 }}
            className="text-center py-6 md:py-8 relative group"
          >
            {/* Subtle hover glow */}
            <div className="absolute inset-0 rounded-2xl bg-primary-foreground/0 group-hover:bg-primary-foreground/[0.04] transition-all duration-500" />

            <div className="relative">
              <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <Counter target={stat.value} suffix={stat.suffix} />
              <p className="text-primary-foreground/50 text-sm font-medium tracking-wide mt-2">
                {stat.label}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Stats;
