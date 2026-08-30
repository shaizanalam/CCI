import { motion } from "framer-motion";
import { GraduationCap, Award, User, Briefcase, Quote } from "lucide-react";
import saurabhImage from "@/assets/WhatsApp Image 2026-04-27 at 14.24.31.jpeg";

const AboutUs = () => (
  <section id="about" className="py-12 sm:py-16 md:py-24 bg-background relative overflow-hidden">
    {/* Decorative background */}
    <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-gold/5 blur-[100px] pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

    <div className="section-container relative">
      <div className="section-tag">About Us</div>
      <h2 className="section-title">Meet Our Founder</h2>
      <p className="section-sub">
        Led by vision and expertise, dedicated to shaping future leaders
      </p>

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-background rounded-3xl p-6 sm:p-8 md:p-10 border border-border/50 relative overflow-hidden"
          style={{ boxShadow: "var(--shadow-lg)" }}
        >
          {/* Decorative top accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
            {/* Image Section */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex-shrink-0 w-full lg:w-1/3"
            >
              <div className="relative group">
                <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-navy-light/10">
                  <img
                    src={saurabhImage}
                    alt="Er Saurabh Sir"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                {/* Decorative frame */}
                <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-primary/15 to-gold/15 -z-10" />
                {/* Corner accents */}
                <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-gold/40 rounded-tl-lg" />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-gold/40 rounded-br-lg" />
              </div>
            </motion.div>

            {/* Content Section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex-1 text-center lg:text-left"
            >
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-primary mb-2">
                Er Saurabh Sir
              </h3>
              <p className="text-gold text-sm font-semibold mb-4">Founder & Director</p>
              
              {/* Quote */}
              <div className="relative mb-6 pl-4 border-l-2 border-gold/30">
                <Quote className="absolute -top-1 -left-3 w-5 h-5 text-gold/30 bg-background" />
                <p className="text-muted-foreground text-base leading-relaxed italic">
                  "My mission is to provide not just education, but the right direction. We don't just teach subjects; we build careers, shape futures, and turn aspirations into reality."
                </p>
              </div>

              {/* Qualifications Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                  className="flex items-start gap-3 p-3 bg-primary/[0.04] rounded-xl border border-primary/8 hover:border-primary/15 hover:shadow-sm transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary text-sm mb-0.5">Qualifications</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      BEd, MSc Maths, MSW, BE Mechanical
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="flex items-start gap-3 p-3 bg-primary/[0.04] rounded-xl border border-primary/8 hover:border-primary/15 hover:shadow-sm transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Briefcase className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary text-sm mb-0.5">Experience</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      10+ Years in Education
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Additional Info */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.4 }}
                className="flex flex-wrap gap-2 justify-center lg:justify-start"
              >
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-gold/8 rounded-full border border-gold/15 hover:border-gold/30 transition-colors duration-300">
                  <Award className="w-3.5 h-3.5 text-gold" />
                  <span className="text-xs font-medium text-gold">Expert Faculty</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/[0.06] rounded-full border border-primary/12 hover:border-primary/25 transition-colors duration-300">
                  <User className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-medium text-primary">Student Mentor</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutUs;
