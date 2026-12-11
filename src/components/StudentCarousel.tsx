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
    <div className="relative bg-card rounded-2xl border border-border p-3.5 sm:p-4 min-w-[248px] sm:min-w-[280px] max-w-[300px] shadow-[var(--shadow-sm)] hover:border-foreground/20 transition-colors duration-200">
      {/* Rank Badge */}
      {rank && (
        <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-card/95 border border-border font-mono text-xs font-medium text-foreground tabular-nums z-10 shadow-sm">
          #{rank}
        </div>
      )}

      {/* Student Image */}
      <div className="mb-4">
        <div className="aspect-square rounded-xl overflow-hidden bg-muted">
          <img
            src={student.image_url}
            alt={student.name}
            className="w-full h-full object-cover object-top"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      {/* Student Info */}
      <div className="text-center">
        <h3 className="font-heading text-lg font-medium text-foreground mb-1">
          {student.name}
        </h3>

        <div className="text-2xl font-medium text-primary tabular-nums mb-3">
          {student.percentage}%
        </div>

        {/* Subject Marks Grid */}
        {showSubjectMarks && (
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="bg-muted/70 rounded-lg p-2 text-center border border-border/60">
              <div className="text-muted-foreground text-xs">Maths</div>
              <div className="text-foreground font-medium text-sm mt-0.5 tabular-nums">{student.maths_marks}</div>
            </div>
            <div className="bg-muted/70 rounded-lg p-2 text-center border border-border/60">
              <div className="text-muted-foreground text-xs">Science</div>
              <div className="text-foreground font-medium text-sm mt-0.5 tabular-nums">{student.science_marks}</div>
            </div>
            <div className="bg-muted/70 rounded-lg p-2 text-center border border-border/60">
              <div className="text-muted-foreground text-xs">SST</div>
              <div className="text-foreground font-medium text-sm mt-0.5 tabular-nums">{student.sst_marks}</div>
            </div>
          </div>
        )}
      </div>
    </div>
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
    <div className="py-4 overflow-hidden">
      <div className="section-container">
        {/* Subsection Header — aligned to section axis */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6 pb-3 border-b border-border">
          <div>
            <span className="font-mono text-xs text-muted-foreground block mb-1">{tag}</span>
            <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-foreground">{title}</h3>
          </div>
          {subtitle && (
            <p className="text-muted-foreground text-sm max-w-[44ch]">{subtitle}</p>
          )}
        </div>

        {/* Infinite Scroll Container with smooth edge fade */}
        <div
          className="relative cursor-grab active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          aria-label={`${title} results carousel`}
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
    </div>
  );
};

const StudentCarousel = () => {
  return (
    <section id="results" className="py-14 md:py-24 bg-background border-b border-border overflow-hidden">
      <div className="section-container">
        <div className="max-w-2xl mb-12">
          <div className="section-tag">
            <Trophy className="w-3.5 h-3.5 text-primary" strokeWidth={1.5} />
            Hall of achievement
          </div>
          <h2 className="section-title">
            Verified board and entrance results
          </h2>
          <p className="section-sub mb-0">
            Our students consistently secure top ranks in board exams and competitive entrance tests.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-12">
        {/* Class 10th Results */}
        <StudentCarouselSection
          students={class10Students}
          tag="Class 10th"
          title="Class 10th Toppers"
          subtitle=""
          showSubjectMarks={true}
        />

        {/* Class 12th Results */}
        <StudentCarouselSection
          students={class12Students}
          tag="Class 12th"
          title="Class 12th Toppers"
          subtitle=""
          showSubjectMarks={false}
        />
      </div>

      <div className="section-container mt-12">
        <button
          type="button"
          onClick={() => {
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2 bg-card text-foreground border border-border px-5 h-11 rounded-lg font-medium text-sm hover:bg-muted active:scale-[0.98] transition-colors"
        >
          Enquire about batches
          <Award className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
        </button>
      </div>
    </section>
  );
};

export default StudentCarousel;
