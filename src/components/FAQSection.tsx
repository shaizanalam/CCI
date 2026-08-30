import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, MapPin, Sparkles, Phone, MessageCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  {
    question: "Where is Chhattisgarh Coaching Institute located and which areas do you serve?",
    answer: "Chhattisgarh Coaching Institute (CCI) is conveniently located at Sai Ssimran City, Mathpurena, Raipur, Chhattisgarh 492013. If you are searching for 'coaching near me' in Raipur, our campus is easily accessible from Mathpurena, Santoshi Nagar, Pachpedi Naka, Tikrapara, Lalpur, Kamal Vihar, Telibandha, Devendra Nagar, and surrounding Raipur localities.",
    category: "Location & Accessibility",
  },
  {
    question: "Why is CCI considered the best coaching in Raipur for NEET, JEE & Board exams?",
    answer: "CCI provides results-driven coaching guided by expert faculty (including founder Er. Saurabh Sir with B.Ed, M.Sc Maths, BE Mechanical, 10+ years experience). With a proven 98% success rate, small batches (maximum 24 students per class) for individual attention, comprehensive study materials, and regular test series, we are recognized as a top coaching institute in Raipur.",
    category: "Why Choose Us",
  },
  {
    question: "What courses and classes are offered at Chhattisgarh Coaching Institute?",
    answer: "We offer comprehensive coaching programs for: \n• School Curriculum: Class 1st to 10th (All Subjects, CBSE, ICSE & State Board)\n• 11th & 12th Science: PCM (Physics, Chemistry, Maths for JEE Main/Advanced) and PCB (Physics, Chemistry, Biology for NEET-UG)\n• 11th & 12th Commerce: Accountancy, Economics, and Business Studies\n• Foundation & Test Series programs for competitive exams.",
    category: "Courses & Programs",
  },
  {
    question: "Do you offer demo classes before admission?",
    answer: "Yes! We provide 4 days of free demo classes so students and parents can experience our teaching methodology, interactive classrooms, and expert mentorship before finalizing admission.",
    category: "Admissions",
  },
  {
    question: "What batch timings are available for coaching classes?",
    answer: "We offer flexible batch timings to fit every school routine: Morning Batches (7:00 AM – 11:00 AM), Afternoon Batches (2:00 PM – 4:00 PM), and Evening Batches (4:00 PM – 9:00 PM). Weekend doubt sessions and mock tests are also conducted.",
    category: "Batches",
  },
  {
    question: "How can I get details about fees, batches, and admission?",
    answer: "You can easily contact our administration office by calling +91 91318 60077, sending a message on WhatsApp, or submitting the inquiry form below. You can also visit our Sai Ssimran City campus in Mathpurena, Raipur for a free academic counseling session.",
    category: "Contact & Admissions",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-14 sm:py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gold/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="section-tag flex items-center justify-center gap-1.5 mx-auto w-fit">
            <HelpCircle className="w-3.5 h-3.5" />
            Frequently Asked Questions
          </div>
          <h2 className="section-title">
            Everything You Need to Know About Our Coaching
          </h2>
          <p className="section-sub mx-auto">
            Find answers to common questions about admissions, courses, batch timings, and why we are Raipur's top-rated coaching institute near you.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06, duration: 0.4 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-background border-gold/40 shadow-md ring-1 ring-gold/20"
                    : "bg-background/90 hover:bg-background border-border/60 hover:border-border shadow-sm"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold transition-colors duration-300 ${
                      isOpen ? "bg-gold text-primary-foreground" : "bg-primary/5 text-primary"
                    }`}>
                      Q{index + 1}
                    </span>
                    <span className="font-heading text-base sm:text-lg font-bold text-primary leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0"
                  >
                    <ChevronDown className={`w-5 h-5 transition-colors ${isOpen ? "text-gold" : "text-muted-foreground"}`} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-border/40 text-foreground/80 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Local Areas Served Bar for SEO Proximity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 max-w-4xl mx-auto rounded-2xl bg-background border border-border/60 p-6 sm:p-8 shadow-sm text-center"
        >
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-gold uppercase tracking-wider mb-2">
            <MapPin className="w-4 h-4" />
            Areas & Localities We Serve in Raipur
          </div>
          <h3 className="font-heading text-lg sm:text-xl font-bold text-primary mb-3">
            Looking for Coaching Near You in Raipur?
          </h3>
          <p className="text-muted-foreground text-xs sm:text-sm max-w-2xl mx-auto mb-4 leading-relaxed">
            Our campus at Sai Ssimran City is easily reachable from across Raipur:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "Mathpurena",
              "Santoshi Nagar",
              "Pachpedi Naka",
              "Tikrapara",
              "Lalpur",
              "Kamal Vihar",
              "Telibandha",
              "Devendra Nagar",
              "Shankar Nagar",
              "DDU Nagar",
              "Bhatagaon",
              "Raipur City",
            ].map((area) => (
              <span
                key={area}
                className="px-3 py-1 bg-primary/[0.04] border border-primary/10 rounded-full text-xs font-medium text-primary hover:bg-gold/10 hover:border-gold/30 hover:text-gold transition-colors duration-200"
              >
                📍 {area}
              </span>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-border/40 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm">
            <span className="text-muted-foreground font-medium">Still have questions?</span>
            <a
              href="tel:+919131860077"
              className="inline-flex items-center gap-1.5 font-bold text-primary hover:text-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              Call +91 91318 60077
            </a>
            <span className="text-muted-foreground/30">•</span>
            <a
              href="https://wa.me/919131860077?text=Hello%2C%20I%20am%20looking%20for%20coaching%20classes%20near%20me%20in%20Raipur."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-green hover:underline transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp Inquiry
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
