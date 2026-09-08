import { motion } from "framer-motion";
import { Star } from "lucide-react";
import saraImage from "@/assets/sara.jpeg";
import aaliyaImage from "@/assets/aaliya.jpeg";
import ayaanImage from "@/assets/Ayan.jpeg";
import shaizanImage from "@/assets/shaizan.jpeg";

interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
  image?: string;
  badge?: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Sara Shireen",
    role: "Class 10th Topper (98%)",
    text: "Outstanding academic institution for covering high school basics with adequate resources and lots of practice!",
    rating: 5,
    image: saraImage,
    badge: "Rank 1 • 98%",
  },
  {
    name: "Madiha Girach",
    role: "Class 10th CBSE (94%)",
    text: "Best coaching institute ever ❤️ I recommend it to everyone From my experience...",
    rating: 5,
    badge: "94% Scorer",
  },
  {
    name: "Aaliya",
    role: "Class 10th Topper (92%)",
    text: "This institute is really nice. Teachers are also very nice and helpful. The given test series helps us alot to improve ourselves in studies.",
    rating: 5,
    image: aaliyaImage,
    badge: "Rank 2 • 92%",
  },
  {
    name: "Amima Khatun",
    role: "Class 10th CBSE Topper (91.2%)",
    text: "It's the best coaching....you never gonna find a coaching like this..in one word just AWESOME 🔥",
    rating: 5,
    badge: "91.2% • 10th CBSE",
  },
  {
    name: "Saniya Bano",
    role: "Class 12th CBSE Commerce (91%)",
    text: "Awesome nd Very calm Teacher are there so comfortable",
    rating: 5,
    badge: "91% • 12th Commerce",
  },
  {
    name: "Ayaan Sheikh",
    role: "Class 10th CBSE (91%)",
    text: "Good experience. Nice study environment for students. Teachers are highly knowledgeable, supportive and always clear doubts.",
    rating: 5,
    image: ayaanImage,
    badge: "91% • 10th CBSE",
  },
  {
    name: "Shaizan Alam",
    role: "Class 10th Scorer (88%)",
    text: "This coaching center provides a very supportive and motivating environment. The teachers are highly qualified and always ready to help. The study material is up-to-date, and the test series really helped me track my progress. Highly recommend for anyone preparing seriously!👍🏻📚",
    rating: 5,
    image: shaizanImage,
    badge: "88% Scorer",
  },
  {
    name: "Anushka Yadav",
    role: "Class 10th Student",
    text: "The curriculum is very well-structured and organized, making it easy to follow and understand. The study material provided is thorough and covers all the necessary topics in-depth, which is extremely helpful for exams and tests.",
    rating: 5,
  },
  {
    name: "Mamta sinha",
    role: "Parent of Class 10th Student",
    text: "This coaching institute is excellent for students aiming for academic success. The teachers are highly knowledgeable, supportive, and simplify complex topics easily. They provide personal attention to every student and clear doubts without any delay. The study environment here is highly motivating and disciplined. I highly recommend this institute to anyone looking to build a strong career and score top marks.",
    rating: 5,
  },
  {
    name: "Ayushi Sahu",
    role: "Student",
    text: "Found really helpful it is definitely recommended!",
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1 }}
              className={`p-7 rounded-2xl relative group transition-all duration-300 flex flex-col justify-between ${
                testimonial.badge
                  ? "bg-navy-light/60 border border-gold/30 shadow-[0_0_24px_rgba(212,175,55,0.08)] hover:border-gold/60"
                  : "bg-navy-light/40 border border-primary-foreground/10 hover:border-gold/30"
              } hover:bg-navy-light`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5 flex-wrap">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                    <span className="text-xs text-primary-foreground/50 ml-1.5 font-medium">Google Review</span>
                  </div>
                  {testimonial.badge && (
                    <span className="inline-flex items-center gap-1 bg-gold/15 text-gold border border-gold/30 px-2.5 py-0.5 rounded-full text-xs font-semibold">
                      🏆 {testimonial.badge}
                    </span>
                  )}
                </div>

                <p className="text-primary-foreground/85 leading-relaxed mb-6 italic text-sm md:text-base">
                  "{testimonial.text}"
                </p>
              </div>

              <div className="mt-auto pt-4 border-t border-primary-foreground/10 flex items-center gap-3">
                {testimonial.image ? (
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-gold/40 shadow-sm shrink-0"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold/30 to-navy-light border border-gold/40 flex items-center justify-center text-gold font-bold text-base shadow-sm shrink-0">
                    {testimonial.name.charAt(0)}
                  </div>
                )}
                <div>
                  <h4 className="font-bold text-primary-foreground text-base mb-0.5">{testimonial.name}</h4>
                  <p className="text-gold-light text-xs font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
