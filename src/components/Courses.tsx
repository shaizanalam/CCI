import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  FlaskConical,
  Calculator,
  Stethoscope,
  Laptop,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Reveal } from "@/components/ui/reveal";

const programs = [
  {
    title: "Primary & Middle School",
    grade: "Class 1st – 8th",
    description:
      "Strong academic foundation, concept building, and activity-based learning across all subjects.",
    icon: BookOpen,
    link: "/courses/primary-school",
  },
  {
    title: "High School Foundation",
    grade: "Class 9th & 10th",
    description:
      "Comprehensive preparation for Board Exams with focus on Maths & Science concepts.",
    icon: GraduationCap,
    link: "/courses/middle-high-school",
  },
  {
    title: "Science Stream",
    grade: "Class 11th & 12th",
    description:
      "Expert coaching in Physics, Chemistry, Maths & Biology for board excellence.",
    icon: FlaskConical,
    link: "/courses/jee-neet-xi-xii",
  },
  {
    title: "NEET Target",
    grade: "Medical Entrance",
    description:
      "Rigorous preparation, daily practice papers, and mock tests for aspiring doctors.",
    icon: Stethoscope,
    link: "/courses/jee-neet-xi-xii",
  },
  {
    title: "JEE Main & Advanced",
    grade: "Engineering Entrance",
    description:
      "Advanced problem-solving techniques and comprehensive test series for IIT aspirants.",
    icon: Laptop,
    link: "/courses/jee-neet-xi-xii",
  },
  {
    title: "Commerce Stream",
    grade: "Class 11th & 12th",
    description:
      "Specialized coaching for Accountancy, Business Studies, and Economics.",
    icon: Calculator,
    link: "/courses/middle-high-school",
  },
];

const Courses = () => {
  const navigate = useNavigate();

  return (
    <section id="courses" className="py-14 md:py-24 bg-navy border-y border-white/10">
      <div className="section-container">
        {/* High-contrast Institutional Trust Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pb-12 mb-12 border-b border-white/10">
          {[
            { value: "98%", label: "Pass & distinction rate" },
            { value: "500+", label: "Students guided" },
            { value: "24", label: "Max students per batch" },
            { value: "10+ yrs", label: "Academic excellence" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-[#152c4e] border border-white/10 px-5 py-4"
            >
              <div className="font-heading text-2xl sm:text-3xl font-medium text-gold-light tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-primary-foreground/75 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-gold-light bg-white/[0.06] border border-white/10 px-3 py-1 rounded-md mb-4">
            <BookOpen className="w-3.5 h-3.5" strokeWidth={1.5} />
            Academic programs
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-primary-foreground leading-[1.12] tracking-tight mb-4 [text-wrap:balance]">
            Courses tailored for every stage
          </h2>
          <p className="text-primary-foreground/75 text-base sm:text-lg leading-relaxed max-w-[58ch]">
            From strong foundations in early classes to top ranks in competitive exams, we structure each batch around the right curriculum.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, idx) => {
            const Icon = program.icon;
            return (
              <Reveal key={program.title} delay={idx * 0.05} className="h-full">
                <div
                  className="group bg-[#152c4e] border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-white/20 transition-colors duration-200 flex flex-col h-full"
                >
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-gold-light">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-xs font-medium text-primary-foreground/75 bg-white/[0.05] border border-white/10 px-2.5 py-1 rounded-md tabular-nums">
                    {program.grade}
                  </span>
                </div>

                <h3 className="text-primary-foreground font-heading text-xl font-medium mb-2">
                  {program.title}
                </h3>

                <p className="text-primary-foreground/70 text-sm leading-relaxed mb-8 flex-grow">
                  {program.description}
                </p>

                <button
                  type="button"
                  onClick={() => navigate(program.link)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-gold-light hover:text-white transition-colors mt-auto w-fit py-1"
                >
                  View complete details
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={1.5} />
                </button>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-primary-foreground/70 text-sm">
            Need help choosing the right stream or batch timing?
          </p>
          <button
            type="button"
            onClick={() => {
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 bg-gold text-white px-5 h-11 rounded-lg font-medium text-sm hover:bg-gold-light hover:text-navy active:scale-[0.98] transition-colors"
          >
            Book free counselling
          </button>
        </div>
      </div>
    </section>
  );
};

export default Courses;
