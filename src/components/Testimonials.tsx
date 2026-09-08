import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Surendra Kumar Sahu",
    role: "Parent of Class 10th Student",
    text: "Excellent coaching institute with very hardworking and supportive teachers. The way concepts are explained makes learning easy and interesting. Regular tests, doubt sessions, and motivation from teachers (especially saurabh sir) help students improve day by day. Truly one of the best institutes in Raipur.",
    rating: 5,
  },
  {
    name: "Mamta sinha",
    role: "Parent of Class 10th Student",
    text: "This coaching institute is excellent for students aiming for academic success. The teachers are highly knowledgeable, supportive, and simplify complex topics easily. They provide personal attention to every student and clear doubts without any delay. The study environment here is highly motivating and disciplined. I highly recommend this institute to anyone looking to build a strong career and score top marks.",
    rating: 5,
  },
  {
    name: "Arohi Jha",
    role: "Class 11th maths student",
    text: "Great learning experience! The teachers are friendly, and the classes are well-organized for better understanding.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="pt-8 pb-24 bg-navy relative overflow-hidden mt-[-1px]">
      {/* Wave Transition from White to Navy */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[50px] sm:h-[80px]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V0H0Z" fill="#ffffff" />
        </svg>
      </div>
      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-gold/15 text-gold-light px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
          >
            <Star className="w-4 h-4" />
            Student & Parent Reviews
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-3xl md:text-5xl font-bold text-primary-foreground mb-6"
          >
            Don't Just Take Our <span className="text-gold-light italic">Word For It</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-primary-foreground/70 text-lg"
          >
            Hear from the students who have achieved their dreams and the parents who trusted us with their children's future.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-navy-light/40 border border-primary-foreground/10 p-8 rounded-2xl relative group hover:bg-navy-light transition-colors"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary-foreground/5 group-hover:text-gold/20 transition-colors" />

              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-primary-foreground/80 leading-relaxed mb-8 relative z-10 italic">
                "{testimonial.text}"
              </p>

              <div className="mt-auto">
                <h4 className="font-bold text-primary-foreground text-lg mb-1">{testimonial.name}</h4>
                <p className="text-gold-light text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
