import { motion } from "framer-motion";
import { 
  ArrowRight, 
  BookOpen, 
  GraduationCap, 
  FlaskConical, 
  Calculator, 
  Stethoscope, 
  Laptop
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const programs = [
  {
    title: "Primary & Middle School",
    grade: "Class 1st – 8th",
    description: "Strong academic foundation, concept building, and activity-based learning across all subjects.",
    icon: BookOpen,
    link: "/courses/primary-school",
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
  },
  {
    title: "High School Foundation",
    grade: "Class 9th & 10th",
    description: "Comprehensive preparation for Board Exams with focus on Maths & Science concepts.",
    icon: GraduationCap,
    link: "/courses/middle-high-school",
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400",
  },
  {
    title: "Science Stream",
    grade: "Class 11th & 12th",
    description: "Expert coaching in Physics, Chemistry, Maths & Biology for board excellence.",
    icon: FlaskConical,
    link: "/courses/jee-neet-xi-xii",
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-400",
  },
  {
    title: "NEET Target",
    grade: "Medical Entrance",
    description: "Rigorous preparation, daily practice papers, and mock tests for aspiring doctors.",
    icon: Stethoscope,
    link: "/courses/jee-neet-xi-xii",
    color: "from-red-500/20 to-orange-500/20",
    iconColor: "text-red-400",
  },
  {
    title: "JEE Main & Advanced",
    grade: "Engineering Entrance",
    description: "Advanced problem-solving techniques and comprehensive test series for IIT aspirants.",
    icon: Laptop,
    link: "/courses/jee-neet-xi-xii",
    color: "from-indigo-500/20 to-blue-500/20",
    iconColor: "text-indigo-400",
  },
  {
    title: "Commerce Stream",
    grade: "Class 11th & 12th",
    description: "Specialized coaching for Accountancy, Business Studies, and Economics.",
    icon: Calculator,
    link: "/courses/middle-high-school",
    color: "from-gold-light/20 to-gold/20",
    iconColor: "text-gold-light",
  },
];


const Courses = () => {
  const navigate = useNavigate();

  return (
    <section id="courses" className="py-24 bg-navy relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-navy to-navy pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="container px-4 mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-gold/15 text-gold-light px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
          >
            <BookOpen className="w-4 h-4" />
            Our Programs
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-3xl md:text-5xl font-bold text-primary-foreground mb-6"
          >
            Courses tailored for <span className="text-gold-light italic">Your Success</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-primary-foreground/70 text-lg"
          >
            From strong foundations in early classes to top ranks in competitive exams, we have the right curriculum for every student.
          </motion.p>
        </div>

        {/* 6 Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="group relative bg-navy-light/40 border border-primary-foreground/10 rounded-2xl p-8 hover:bg-navy-light transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 flex flex-col h-full"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${program.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 ${program.iconColor}`} />
                </div>
                
                <h3 className="text-primary-foreground font-heading text-xl font-bold mb-1">
                  {program.title}
                </h3>
                <span className="inline-block px-2.5 py-1 rounded text-xs font-semibold bg-primary-foreground/5 text-primary-foreground/60 mb-4 border border-primary-foreground/10 w-fit">
                  {program.grade}
                </span>
                
                <p className="text-primary-foreground/70 text-sm leading-relaxed mb-8 flex-grow">
                  {program.description}
                </p>
                
                <button
                  onClick={() => navigate(program.link)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gold-light hover:text-gold transition-colors mt-auto group/btn"
                >
                  View Complete Details 
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>


        
        {/* Bottom Contact Trigger */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-primary-foreground/60 text-sm mb-6">Need help choosing the right program?</p>
          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground border border-primary/30 px-8 py-3 rounded-full font-semibold hover:bg-primary hover:border-primary transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.15)] hover:shadow-[0_0_30px_rgba(37,99,235,0.3)]"
          >
            Book Free Counselling Session
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Courses;
