import { motion } from "framer-motion";
import { Snowflake, Wifi, MonitorSmartphone, BookOpen, ShieldCheck, ParkingCircle, MapPin, ArrowUpRight } from "lucide-react";
import campusImg from "@/assets/campus.jpg";
import classroomImg from "@/assets/WhatsApp Image 2026-08-30 at 4.53.21 PM.jpeg";

const facilities = [
  { icon: Snowflake, label: "AC Classrooms" },
  { icon: Wifi, label: "High-Speed WiFi" },
  { icon: MonitorSmartphone, label: "Smart Boards" },
  { icon: BookOpen, label: "Study Library" },
  { icon: ShieldCheck, label: "Safe Environment" },
  { icon: ParkingCircle, label: "Easy Parking" },
];

const Campus = () => (
  <section id="campus" className="py-12 sm:py-16 md:py-24 bg-cream">
    <div className="section-container">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Images */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative h-[420px] sm:h-[450px]"
        >
          {/* Main image */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
            className="absolute top-0 left-0 w-[75%] h-[320px] sm:h-[340px] rounded-2xl overflow-hidden shadow-xl group"
          >
            <img src={campusImg} alt="Campus Building" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>

          {/* Secondary image */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4 }}
            className="absolute bottom-0 right-0 w-[62%] h-[220px] sm:h-[240px] rounded-2xl overflow-hidden shadow-xl border-4 border-background group"
          >
            <img src={classroomImg} alt="Classroom" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>

          {/* Decorative element */}
          <div className="absolute -bottom-3 -left-3 w-20 h-20 border-2 border-gold/20 rounded-2xl -z-10" />
          <div className="absolute -top-3 -right-3 w-16 h-16 border-2 border-primary/15 rounded-2xl -z-10" />
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="section-tag">Our Campus</div>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-primary mb-4">
            A Modern Learning Environment in Raipur
          </h3>
          <p className="text-muted-foreground text-base mb-8 leading-relaxed">
            Located in Sai Ssimran City, Mathpurena, our campus provides a distraction-free, conducive atmosphere equipped with everything a student needs to excel.
          </p>

          <div className="grid grid-cols-2 gap-3 mb-8">
            {facilities.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.06 }}
                className="flex items-center gap-2.5 bg-background rounded-xl px-3.5 py-3 border border-border/50 text-sm font-semibold text-primary hover:border-gold/30 hover:shadow-md transition-all duration-300 group/fac"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/[0.06] flex items-center justify-center group-hover/fac:bg-gold/10 transition-colors duration-300 shrink-0">
                  <f.icon className="w-4 h-4 text-gold" />
                </div>
                <span className="text-xs sm:text-sm">{f.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.a
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="https://maps.app.goo.gl/UhPRbhTiFqNkzCFe9"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-primary-foreground px-7 py-3 rounded-full font-semibold text-sm shadow-md transition-colors duration-300 hover:bg-gold-light"
            style={{ boxShadow: "0 6px 20px hsl(38 55% 50% / 0.3)" }}
          >
            <MapPin className="w-4 h-4" />
            View on Google Maps
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Campus;
