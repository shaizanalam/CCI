import { motion } from "framer-motion";
import { 
  GraduationCap, 
  CheckCircle2, 
  Sparkles, 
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
  Flame
} from "lucide-react";

const keyPillars = [
  {
    icon: GraduationCap,
    title: "Experienced & Dedicated Faculty",
    description: "Subject matter experts committed to concept clarity and individual doubt resolution.",
    highlight: "Top Mentors",
  },
  {
    icon: Users,
    title: "Personal Attention to Every Student",
    description: "Optimal batch sizes ensure no student gets left behind in understanding core topics.",
    highlight: "1-on-1 Focus",
  },
  {
    icon: BookOpen,
    title: "Concept-Based Teaching",
    description: "Deep fundamentals with complete syllabus coverage for Board & Competitive exams.",
    highlight: "Deep Clarity",
  },
  {
    icon: CalendarCheck,
    title: "Weekly Test Series",
    description: "Structured periodic assessments to rigorously track student progress and accuracy.",
    highlight: "Every Week",
  },
  {
    icon: Flame,
    title: "Sunday Special Classes & Tests",
    description: "Extra practice, revision sessions, and real-time timed test simulations on weekends.",
    highlight: "Extra Practice",
  },
  {
    icon: FileCheck2,
    title: "Answer Sheets Sent to Parents",
    description: "Checked test papers & scorecards sent home for parent signature ensuring 100% transparency.",
    highlight: "Parent Verified",
  },
  {
    icon: UserCheck,
    title: "Regular Parent Guidance & PTMs",
    description: "Continuous counselling sessions to keep parents deeply involved in their child's growth.",
    highlight: "Active Support",
  },
  {
    icon: Gift,
    title: "Free Study Material & DPPs",
    description: "Curated books, comprehensive notes, and Daily Practice Papers (DPPs) included.",
    highlight: "Included Free",
  },
  {
    icon: Sparkles,
    title: "Individual Academic Support",
    description: "Dedicated doubt-solving desks and tailored mentoring for slow & advanced learners alike.",
    highlight: "Doubt Desks",
  },
  {
    icon: Coins,
    title: "Affordable Fee & Easy Part-Payment",
    description: "Transparent, student-friendly fee structures with flexible installment payment facilities.",
    highlight: "Flexible EMI",
  },
];

const admissionStreams = [
  {
    title: "Class 1st to 12th",
    subtitle: "All Subjects • CBSE / ICSE / CG Board",
    badge: "Foundation to Boards",
    color: "from-blue-500/10 to-indigo-500/10 border-blue-500/30 text-blue-900",
    badgeBg: "bg-blue-600 text-white",
  },
  {
    title: "PCM | PCB | Commerce",
    subtitle: "Class 11th & 12th Specialization",
    badge: "Senior Secondary",
    color: "from-amber-500/10 to-yellow-500/10 border-amber-500/30 text-amber-950",
    badgeBg: "bg-amber-600 text-white",
  },
  {
    title: "NEET & JEE Target",
    subtitle: "Medical & Engineering Entrance Batch",
    badge: "Competitive Edge",
    color: "from-emerald-500/10 to-teal-500/10 border-emerald-500/30 text-emerald-950",
    badgeBg: "bg-emerald-600 text-white",
  },
];

const Features = () => {
  const handleScrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="features" className="py-20 sm:py-28 bg-background relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-0 w-[450px] h-[450px] bg-primary/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="container px-4 mx-auto relative z-10">
        
        {/* Top Admission Open Badge & Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-gold/20 via-gold/30 to-gold/20 text-navy font-bold px-5 py-2 rounded-full text-xs sm:text-sm border border-gold/40 shadow-sm mb-5 animate-pulse-glow"
          >
            <Sparkles className="w-4 h-4 text-gold-dark" />
            <span>ADMISSION OPEN | Session 2026–27</span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-navy/40" />
            <span className="hidden sm:inline text-gold-dark">Limited Seats Available</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-navy mb-4 leading-tight"
          >
            Where Learning Meets <span className="text-gold italic underline decoration-gold/40 decoration-wavy">Success!</span>
          </motion.h2>

          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Chhattisgarh Coaching Institute provides complete academic mastery, dedicated mentorship, and disciplined test series designed for rank-producing results.
          </p>
        </div>

        {/* Admissions Open For - 3 Stream Cards */}
        <div className="grid sm:grid-cols-3 gap-5 mb-16">
          {admissionStreams.map((stream, i) => (
            <motion.div
              key={stream.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl p-6 border bg-gradient-to-br ${stream.color} shadow-sm relative overflow-hidden transition-all duration-300`}
            >
              <span className={`inline-block text-[11px] font-bold tracking-wide uppercase px-3 py-1 rounded-full mb-3 ${stream.badgeBg}`}>
                {stream.badge}
              </span>
              <h3 className="font-heading text-xl font-bold text-navy mb-1.5">{stream.title}</h3>
              <p className="text-navy/70 text-xs sm:text-sm font-medium">{stream.subtitle}</p>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-4 border-b border-border">
          <div>
            <span className="text-gold font-bold text-xs uppercase tracking-widest block mb-1">Our Core Advantages</span>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-navy flex items-center gap-2">
              <span>⭐ Why Choose Chhattisgarh Coaching Institute?</span>
            </h3>
          </div>
          <button
            onClick={handleScrollToContact}
            className="bg-navy text-primary-foreground px-5 py-2.5 rounded-full text-xs font-bold hover:bg-navy-light transition-all flex items-center gap-1.5 shadow-sm"
          >
            <span>Enquire for Admission</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 10 Core Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 mb-14">
          {keyPillars.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -6, borderColor: "hsl(var(--gold) / 0.6)" }}
              className="bg-white rounded-2xl p-5 border border-border/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-gold group-hover:text-primary-foreground transition-colors duration-300">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-gold uppercase bg-gold/10 px-2 py-0.5 rounded-md">
                    {item.highlight}
                  </span>
                </div>
                <h4 className="font-heading text-sm sm:text-base font-bold text-navy mb-2 leading-snug">
                  {item.title}
                </h4>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/40 flex items-center gap-1.5 text-navy font-semibold text-[11px]">
                <CheckCircle2 className="w-3.5 h-3.5 text-green" />
                <span>Verified Benefit</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Free Demo Class & Mission Highlight Banner */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          
          {/* Free Demo Box */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl p-7 sm:p-8 bg-gradient-to-br from-amber-500/15 via-gold/10 to-yellow-500/5 border-2 border-gold/30 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-gold text-primary-foreground font-bold px-3.5 py-1 rounded-full text-xs mb-4">
                <Gift className="w-3.5 h-3.5" />
                <span>Free Trial Opportunity</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-navy mb-2">
                🎁 FREE Demo Class Available!
              </h3>
              <p className="text-navy/80 text-sm sm:text-base mb-6 leading-relaxed">
                Experience our interactive teaching methodology, teacher-student interaction, and smart classroom environment before taking admission.
              </p>
            </div>
            
            <div className="relative z-10 flex flex-wrap gap-3">
              <a
                href="https://wa.me/919131860077?text=Hi%20CCI,%20I%20want%20to%20book%20a%20FREE%20Demo%20Class%20for%20Session%202026-27."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold text-primary-foreground px-5 py-3 rounded-full font-bold text-xs sm:text-sm hover:bg-gold-light transition-all flex items-center gap-2 shadow-md hover:shadow-gold/30"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book Free Demo on WhatsApp</span>
              </a>
              <a
                href="tel:+919131860077"
                className="bg-navy text-white px-5 py-3 rounded-full font-bold text-xs sm:text-sm hover:bg-navy-light transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call 9131860077</span>
              </a>
            </div>
          </motion.div>

          {/* Mission Box */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl p-7 sm:p-8 bg-navy text-primary-foreground flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-60 h-60 bg-gold/10 blur-[70px] rounded-full pointer-events-none" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-gold/20 text-gold-light font-semibold px-3 py-1 rounded-full text-xs mb-4">
                <Target className="w-3.5 h-3.5" />
                <span>Our Clear Vision</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-primary-foreground mb-3">
                🎯 Our Mission
              </h3>
              <div className="space-y-2 mb-6">
                <div className="text-xl sm:text-2xl font-extrabold text-gold tracking-tight">
                  Strong Concepts • Better Performance • Excellent Results
                </div>
                <p className="text-primary-foreground/75 text-xs sm:text-sm leading-relaxed">
                  We maintain strict academic discipline, continuous feedback loops with parents, and comprehensive revision cycles so students unlock their maximum potential.
                </p>
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-3 text-xs text-primary-foreground/70">
              <MapPin className="w-4 h-4 text-gold shrink-0" />
              <span>Campus at Sai Ssimran City, Mathpurena, Raipur</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Fast Action Prompt / Contact Help Strip */}
        <div className="bg-surface border border-border/70 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gold/15 text-gold-dark flex items-center justify-center shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading text-base sm:text-lg font-bold text-navy mb-1">
                Have questions about admissions, fees, or batch timings?
              </h4>
              <p className="text-muted-foreground text-xs sm:text-sm">
                Call or WhatsApp us today at <strong>+91 9131860077</strong>. We're happy to guide you in choosing the right course for your child!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href="https://maps.app.goo.gl/jif85eXb8ByjXiVj7?g_st=awb"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto bg-white border border-border text-navy px-4 py-2.5 rounded-full text-xs font-bold hover:bg-muted transition-colors text-center flex items-center justify-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span>View on Maps</span>
            </a>
            <button
              onClick={handleScrollToContact}
              className="w-full md:w-auto bg-gold text-primary-foreground px-6 py-2.5 rounded-full text-xs font-bold hover:bg-gold-light transition-all text-center shadow-sm"
            >
              Contact Us Now
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Features;
