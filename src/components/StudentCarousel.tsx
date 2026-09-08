import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Star, Award } from "lucide-react";
import saraImage from "@/assets/sara.jpeg";
import aaliyaImage from "@/assets/aaliya.jpeg";
import mukhtaImage from "@/assets/mukhta.jpeg";
import karimaImage from "@/assets/karima.jpeg";
import shaizanImage from "@/assets/shaizan.jpeg";
import vikasImage from "@/assets/vikas.jpeg";
import kumkumImage from "@/assets/kumkum.jpeg";
import vasuImage from "@/assets/vasu.jpeg";
import ankitImage from "@/assets/ankit.jpeg";
import sanchitaImage from "@/assets/sanchita.jpeg";
import jashImage from "@/assets/jash.jpeg";
import vanshikaImage from "@/assets/vanshika.jpeg";
import lakshImage from "@/assets/laksh.jpeg";
import zoeabImage from "@/assets/zoeab.jpeg";
import aasthaImage from "@/assets/Aastha.jpeg";
import sakshiImage from "@/assets/Sakshi.jpeg";
import prakharImage from "@/assets/Prakhar.jpeg";
import ajiteshImage from "@/assets/Ajiitesh.jpeg";
import anasImage from "@/assets/Anas.jpeg";
import meghaImage from "@/assets/Megha.jpeg";
import faizaImage from "@/assets/Faiza.jpeg";
import ayushImage from "@/assets/Ayush.jpeg";
import ayaanImage from "@/assets/Ayan.jpeg";
import wazirImage from "@/assets/Wazir.jpeg";

// Class 10th Student data with achievements
const class10Students = [
  {
    id: 1,
    name: "Sara Shireen",
    percentage: 98,
    maths_marks: 97,
    science_marks: 95,
    sst_marks: 100,
    image_url: saraImage
  },
  {
    id: 2,
    name: "Aaliya",
    percentage: 92,
    maths_marks: 94,
    science_marks: 83,
    sst_marks: 93,
    image_url: aaliyaImage
  },
  {
    id: 3,
    name: "Mukta",
    percentage: 90,
    maths_marks: 83,
    science_marks: 93,
    sst_marks: 94,
    image_url: mukhtaImage
  },
  {
    id: 4,
    name: "Karima",
    percentage: 88,
    maths_marks: 74,
    science_marks: 81,
    sst_marks: 93,
    image_url: karimaImage
  },
  {
    id: 5,
    name: "Shaizan Alam",
    percentage: 88,
    maths_marks: 88,
    science_marks: 86,
    sst_marks: 87,
    image_url: shaizanImage
  },
  {
    id: 6,
    name: "Vikas",
    percentage: 88,
    maths_marks: 70,
    science_marks: 76,
    sst_marks: 98,
    image_url: vikasImage
  },
  {
    id: 7,
    name: "Kumkum",
    percentage: 85,
    maths_marks: 85,
    science_marks: 69,
    sst_marks: 83,
    image_url: kumkumImage
  },
  {
    id: 8,
    name: "Vasu",
    percentage: 85,
    maths_marks: 75,
    science_marks: 85,
    sst_marks: 80,
    image_url: vasuImage
  },
  {
    id: 9,
    name: "Ankit",
    percentage: 84,
    maths_marks: 81,
    science_marks: 70,
    sst_marks: 90,
    image_url: ankitImage
  },
  {
    id: 10,
    name: "Sanchita",
    percentage: 84,
    maths_marks: 54,
    science_marks: 75,
    sst_marks: 80,
    image_url: sanchitaImage
  },
  {
    id: 11,
    name: "Jash",
    percentage: 82,
    maths_marks: 79,
    science_marks: 78,
    sst_marks: 70,
    image_url: jashImage
  }
];

// Class 12th Student data with achievements
const class12Students = [
  {
    id: 13,
    name: "Sakshi",
    percentage: 87,
    maths_marks: 86,
    science_marks: 87,
    sst_marks: 88,
    image_url: sakshiImage
  },
  {
    id: 12,
    name: "Aastha",
    percentage: 87,
    maths_marks: 85,
    science_marks: 88,
    sst_marks: 88,
    image_url: aasthaImage
  },
  {
    id: 17,
    name: "Megha",
    percentage: 85,
    maths_marks: 84,
    science_marks: 86,
    sst_marks: 85,
    image_url: meghaImage
  },
  {
    id: 21,
    name: "Wazir",
    percentage: 82,
    maths_marks: 81,
    science_marks: 83,
    sst_marks: 82,
    image_url: wazirImage
  },
  {
    id: 14,
    name: "Prakhar",
    percentage: 81,
    maths_marks: 80,
    science_marks: 82,
    sst_marks: 81,
    image_url: prakharImage
  },
  {
    id: 15,
    name: "Ajitesh",
    percentage: 80,
    maths_marks: 79,
    science_marks: 81,
    sst_marks: 80,
    image_url: ajiteshImage
  },
  {
    id: 18,
    name: "Faiza",
    percentage: 80,
    maths_marks: 79,
    science_marks: 81,
    sst_marks: 80,
    image_url: faizaImage
  },
  {
    id: 16,
    name: "Anas",
    percentage: 78,
    maths_marks: 77,
    science_marks: 79,
    sst_marks: 78,
    image_url: anasImage
  },
  {
    id: 19,
    name: "Ayush",
    percentage: 78,
    maths_marks: 77,
    science_marks: 79,
    sst_marks: 78,
    image_url: ayushImage
  },
  {
    id: 20,
    name: "Ayaan Sheikh",
    percentage: 72,
    maths_marks: 70,
    science_marks: 73,
    sst_marks: 73,
    image_url: ayaanImage
  }
];

// Individual Student Card Component
const StudentCard = ({ 
  student, 
  isHovered,
  showSubjectMarks = true,
  rank
}: { 
  student: typeof class10Students[0]; 
  isHovered: boolean;
  showSubjectMarks?: boolean;
  rank?: number;
}) => {
  const getBadgeColor = (r?: number) => {
    if (r === 1) return "from-yellow-400 to-amber-500";
    if (r === 2) return "from-gray-300 to-gray-400";
    if (r === 3) return "from-amber-600 to-orange-700";
    return "from-gold to-yellow-600";
  };

  return (
    <motion.div
      className="relative bg-background rounded-2xl border border-border/50 p-4 min-w-[280px] max-w-[320px] overflow-hidden"
      whileHover={{ 
        scale: 1.04,
        boxShadow: "0 16px 48px rgba(15, 36, 68, 0.15)",
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Top gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-gold to-primary" />

      {/* Achievement Badge */}
      <div className={`absolute -top-1 -right-1 w-9 h-9 bg-gradient-to-br ${getBadgeColor(rank)} rounded-full flex items-center justify-center shadow-lg z-10 border-2 border-background`}>
        {rank && rank <= 3 ? (
          <span className="text-white text-xs font-black">#{rank}</span>
        ) : (
          <Trophy className="w-4 h-4 text-white" />
        )}
      </div>

      {/* Student Image */}
      <div className="relative mb-4">
        <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-primary/10 to-navy-light/10">
          <img
            src={student.image_url}
            alt={student.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
            decoding="async"
          />
        </div>
        
        {/* Glow effect on hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/15 to-gold/15 pointer-events-none"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Student Info */}
      <div className="text-center">
        <h3 className="font-heading text-lg font-bold text-primary mb-2">
          {student.name}
        </h3>
        
        {/* Percentage Display */}
        <div className="flex items-center justify-center gap-2 mb-3">
          <Star className="w-4 h-4 text-gold" />
          <span className="text-2xl font-black bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent">
            {student.percentage}%
          </span>
        </div>

        {/* Subject Marks Grid */}
        {showSubjectMarks && (
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="bg-primary/[0.04] rounded-lg p-2 text-center border border-primary/[0.06]">
              <div className="font-bold text-primary text-[10px] uppercase tracking-wider">Maths</div>
              <div className="text-foreground font-semibold text-sm mt-0.5">{student.maths_marks}</div>
            </div>
            <div className="bg-primary/[0.04] rounded-lg p-2 text-center border border-primary/[0.06]">
              <div className="font-bold text-primary text-[10px] uppercase tracking-wider">Science</div>
              <div className="text-foreground font-semibold text-sm mt-0.5">{student.science_marks}</div>
            </div>
            <div className="bg-primary/[0.04] rounded-lg p-2 text-center border border-primary/[0.06]">
              <div className="font-bold text-primary text-[10px] uppercase tracking-wider">SST</div>
              <div className="text-foreground font-semibold text-sm mt-0.5">{student.sst_marks}</div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// Reusable Carousel Component
const StudentCarouselSection = ({
  students,
  title,
  subtitle,
  tag,
  showSubjectMarks = true
}: {
  students: typeof class10Students;
  title: string;
  subtitle: string;
  tag: string;
  showSubjectMarks?: boolean;
}) => {
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Duplicate array for seamless loop
  const duplicatedStudents = [...students, ...students];

  return (
    <section className="py-12 sm:py-16 bg-cream overflow-hidden">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="section-tag">{tag}</div>
          <h2 className="section-title">{title}</h2>
          <p className="text-muted-foreground text-base sm:text-lg text-center mx-auto w-full max-w-3xl leading-relaxed mb-10">
            {subtitle}
          </p>
        </motion.div>

        {/* Infinite Scroll Container */}
        <div 
          className="relative cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
        >
          <motion.div
            ref={carouselRef}
            className="flex gap-6"
            drag="x"
            dragConstraints={{ left: -duplicatedStudents.length * 312 + 312, right: 0 }}
            dragElastic={0.1}
            animate={{
              x: isPaused || isDragging ? 0 : [0, -duplicatedStudents.length * 312], // 312px = card width + gap
            }}
            transition={{
              x: {
                repeat: !isPaused && !isDragging ? Infinity : 0,
                duration: duplicatedStudents.length * 3, // 3 seconds per card
                ease: "linear",
              },
            }}
            style={{
              width: `${duplicatedStudents.length * 312}px`,
              willChange: "transform",
              transform: "translateZ(0)",
            }}
          >
            {duplicatedStudents.map((student, index) => (
              <div
                key={`${student.id}-${index}`}
                className="flex-shrink-0"
                onMouseEnter={() => setHoveredCard(student.percentage)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <StudentCard 
                  student={student} 
                  isHovered={hoveredCard === student.percentage}
                  showSubjectMarks={showSubjectMarks}
                  rank={index < students.length ? index + 1 : undefined}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const StudentCarousel = () => {
  return (
    <section id="results" className="pt-8 pb-24 bg-background relative overflow-hidden mt-[-1px]">
      {/* Wave Transition from Navy to White */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[50px] sm:h-[80px]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V0H0Z" className="fill-navy" />
        </svg>
      </div>
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-gold/5 blur-[120px] rounded-full pointer-events-none -top-40 -left-40 w-[800px] h-[800px]" />
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-gold/15 text-gold-dark px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
          >
            <Trophy className="w-4 h-4" />
            Hall of Achievement
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6"
          >
            Proven Track Record of <span className="text-gold italic">Excellence</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/70 text-lg"
          >
            Our students consistently secure top ranks in board exams and competitive entrance tests. Your success story starts here.
          </motion.p>
        </div>
      </div>

      <div className="flex flex-col gap-12">
        {/* Class 10th Results */}
        <StudentCarouselSection
          students={class10Students}
          tag="Class 10th Results"
          title="Class 10th Toppers"
          subtitle=""
          showSubjectMarks={true}
        />
        
        {/* Class 12th Results */}
        <StudentCarouselSection
          students={class12Students}
          tag="Class 12th Results"
          title="Class 12th Toppers"
          subtitle=""
          showSubjectMarks={false}
        />
      </div>
      
      <div className="container mx-auto text-center mt-12 relative z-10">
        <button
          onClick={() => {
            const el = document.getElementById("contact");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2 bg-transparent text-primary border-2 border-primary/20 px-8 py-3 rounded-full font-semibold hover:bg-primary/5 hover:border-primary/40 transition-all duration-300"
        >
          View All Results <Award className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default StudentCarousel;
