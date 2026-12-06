import { useState } from "react";
import { ChevronDown, MapPin, Phone, MessageCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  {
    question: "Where is Chhattisgarh Coaching Institute located and which areas do you serve?",
    answer:
      "Chhattisgarh Coaching Institute (CCI) is located at Sai Ssimran City, Mathpurena, Raipur, Chhattisgarh 492013. Our campus is easily accessible from Mathpurena, Santoshi Nagar, Pachpedi Naka, Tikrapara, Lalpur, Kamal Vihar, Telibandha, Devendra Nagar, and surrounding Raipur localities.",
    category: "Location & Accessibility",
  },
  {
    question: "Why do parents choose CCI for NEET, JEE, and Board exam preparation?",
    answer:
      "CCI provides concept-driven coaching led by Er. Saurabh Sir (B.Ed, M.Sc Maths, MSW, BE Mechanical, 10+ years experience). With a 98% pass and distinction rate, a strict cap of 24 students per batch, complimentary study material and DPPs, and weekly evaluated tests sent home to parents, every student gets consistent personal attention.",
    category: "Why Choose Us",
  },
  {
    question: "What courses and classes are offered at Chhattisgarh Coaching Institute?",
    answer:
      "We offer structured coaching programs for:\n• School Curriculum: Class 1st to 10th (All Subjects, CBSE, ICSE & CG State Board)\n• Class 11th & 12th Science: PCM (for JEE Main/Advanced) and PCB (for NEET-UG)\n• Class 11th & 12th Commerce: Accountancy, Economics, and Business Studies\n• Foundation & Weekly Test Series programs for competitive exams.",
    category: "Courses & Programs",
  },
  {
    question: "Do you offer demo classes before admission?",
    answer:
      "Yes. We provide a 4-day free demo pass so students and parents can experience our classroom teaching, small-batch mentorship, and doubt desks before taking admission.",
    category: "Admissions",
  },
  {
    question: "What batch timings are available for coaching classes?",
    answer:
      "We offer Morning Batches (7:00 AM – 11:00 AM), Afternoon Batches (2:00 PM – 4:00 PM), and Evening Batches (4:00 PM – 9:00 PM), along with Sunday revision classes and mock tests.",
    category: "Batches",
  },
  {
    question: "How can I get details about fees, batches, and admission?",
    answer:
      "Call +91 91318 60077, message us on WhatsApp, or submit the inquiry form below. You can also visit our Sai Ssimran City campus in Mathpurena, Raipur for a free academic counselling session.",
    category: "Contact & Admissions",
  },
];

const localities = [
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
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-14 md:py-24 bg-card border-b border-border">
      <div className="section-container">
        <div className="max-w-2xl mb-12">
          <h2 className="section-title">
            Answers about admissions and batches
          </h2>
          <p className="section-sub mb-0">
            Common questions about courses, batch sizes, free demo classes, and our Mathpurena campus.
          </p>
        </div>

        <div className="max-w-3xl space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`rounded-xl border transition-colors duration-150 overflow-hidden ${
                  isOpen
                    ? "bg-background border-foreground/20"
                    : "bg-background border-border hover:border-foreground/15"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 text-xs font-medium tabular-nums transition-colors ${
                        isOpen ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <span className="font-heading text-base sm:text-lg font-medium text-foreground leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-foreground" : ""
                    }`}
                    strokeWidth={1.5}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-border text-muted-foreground text-sm sm:text-base leading-relaxed whitespace-pre-line">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Local Areas Served Bar */}
        <div className="mt-12 rounded-2xl bg-background border border-border p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-2">
            <MapPin className="w-3.5 h-3.5 text-primary" strokeWidth={1.5} />
            Localities served across Raipur
          </div>
          <h3 className="font-heading text-lg sm:text-xl font-medium text-foreground mb-3">
            Easily reachable from across South and Central Raipur
          </h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {localities.map((area) => (
              <span
                key={area}
                className="px-3 py-1 bg-card border border-border rounded-md text-xs font-medium text-foreground"
              >
                {area}
              </span>
            ))}
          </div>

          <div className="pt-5 border-t border-border flex flex-wrap items-center gap-4 text-sm">
            <span className="text-muted-foreground">Still have questions?</span>
            <a
              href="tel:+919131860077"
              className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
              +91 91318 60077
            </a>
            <span className="text-border" aria-hidden="true">|</span>
            <a
              href="https://wa.me/919131860077?text=Hello%2C%20I%20am%20looking%20for%20coaching%20classes%20near%20me%20in%20Raipur."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-green hover:underline"
            >
              <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
              WhatsApp inquiry
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
