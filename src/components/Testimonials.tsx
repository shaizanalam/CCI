import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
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
    text: "Best coaching institute ever. I recommend it to everyone from my personal experience.",
    rating: 5,
    badge: "94% Scorer",
  },
  {
    name: "Aaliya",
    role: "Class 10th Topper (92%)",
    text: "This institute is really nice. Teachers are also very nice and helpful. The given test series helps us a lot to improve ourselves in studies.",
    rating: 5,
    image: aaliyaImage,
    badge: "Rank 2 · 92%",
  },
  {
    name: "Amima Khatun",
    role: "Class 10th CBSE Topper (91.2%)",
    text: "It is the best coaching. Teachers explain every concept clearly and support us throughout the year.",
    rating: 5,
    badge: "91.2% · 10th CBSE",
  },
  {
    name: "Saniya Bano",
    role: "Class 12th CBSE Commerce (91%)",
    text: "Very calm and supportive teachers who make the learning environment comfortable.",
    rating: 5,
    badge: "91% · 12th Commerce",
  },
  {
    name: "Ayaan Sheikh",
    role: "Class 10th CBSE (91%)",
    text: "Good experience. Nice study environment for students. Teachers are highly knowledgeable, supportive and always clear doubts.",
    rating: 5,
    image: ayaanImage,
    badge: "91% · 10th CBSE",
  },
  {
    name: "Shaizan Alam",
    role: "Class 10th Scorer (88%)",
    text: "This coaching center provides a very supportive and motivating environment. The teachers are highly qualified and always ready to help. The study material is up-to-date, and the test series really helped me track my progress.",
    rating: 5,
    image: shaizanImage,
    badge: "88% Scorer",
  },
  {
    name: "Mamta Sinha",
    role: "Parent of Class 10th Student",
    text: "The teachers simplify complex topics easily, provide personal attention to every student, and clear doubts without delay. The study environment is disciplined and motivating.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-14 md:py-24 bg-background border-b border-border">
      <div className="section-container">
        <div className="max-w-2xl mb-12 md:mb-16">
          <div className="section-tag">
            <Star className="w-3.5 h-3.5 text-primary" strokeWidth={1.5} />
            Student &amp; parent reviews
          </div>
          <h2 className="section-title">
            Words from students and parents
          </h2>
          <p className="section-sub mb-0">
            Verified feedback from board toppers, current students, and families across Raipur.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 5).map((testimonial, i) => {
            const isFeatured = i === 0;
            return (
              <Reveal key={i} delay={(i % 3) * 0.05} className={`h-full ${isFeatured ? "md:col-span-2 lg:col-span-2" : ""}`}>
                <div
                  className={`p-6 sm:p-7 rounded-2xl border transition-colors duration-150 flex flex-col justify-between h-full ${
                    isFeatured
                      ? "bg-navy text-primary-foreground border-white/10 shadow-[var(--shadow-md)]"
                      : "bg-card text-foreground border-border hover:border-foreground/20 shadow-[var(--shadow-sm)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5 flex-wrap">
                      <div className="flex items-center gap-1">
                        {[...Array(testimonial.rating)].map((_, idx) => (
                          <Star
                            key={idx}
                            className={`w-3.5 h-3.5 ${isFeatured ? "fill-gold-light text-gold-light" : "fill-gold text-gold"}`}
                            strokeWidth={1.5}
                          />
                        ))}
                        <span className={`text-xs ml-1.5 ${isFeatured ? "text-primary-foreground/65" : "text-muted-foreground"}`}>
                          Google review
                        </span>
                      </div>
                      {testimonial.badge && (
                        <span
                          className={`text-xs font-medium px-2.5 py-0.5 rounded-md tabular-nums ${
                            isFeatured
                              ? "text-gold-light bg-white/[0.08] border border-white/10"
                              : "text-primary bg-muted border border-border"
                          }`}
                        >
                          {testimonial.badge}
                        </span>
                      )}
                    </div>

                    <p className={`leading-relaxed mb-6 ${isFeatured ? "text-primary-foreground/90 text-base sm:text-lg" : "text-foreground/85 text-sm sm:text-base"}`}>
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                  </div>

                  <div className={`mt-auto pt-4 border-t flex items-center gap-3 ${isFeatured ? "border-white/10" : "border-border"}`}>
                    {testimonial.image ? (
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className={`w-10 h-10 rounded-full object-cover border shrink-0 ${isFeatured ? "border-white/25" : "border-border"}`}
                        loading="lazy"
                      />
                    ) : (
                      <div className={`w-10 h-10 rounded-full border flex items-center justify-center font-medium text-sm shrink-0 ${
                        isFeatured ? "bg-white/[0.08] border-white/15 text-gold-light" : "bg-muted border-border text-primary"
                      }`}>
                        {testimonial.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <h4 className={`font-medium text-sm ${isFeatured ? "text-primary-foreground" : "text-foreground"}`}>{testimonial.name}</h4>
                      <p className={`text-xs ${isFeatured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
