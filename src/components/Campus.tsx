import { Camera, MapPin } from "lucide-react";
import campusImg from "@/assets/campus.jpg";
import classroomImg from "@/assets/WhatsApp Image 2026-08-30 at 4.53.21 PM.jpeg";

const images = [
  { src: campusImg, alt: "Main Campus Building", className: "col-span-1 md:col-span-2 row-span-2" },
  { src: classroomImg, alt: "Interactive Smart Classroom", className: "col-span-1 row-span-1" },
  { src: campusImg, alt: "Study Library & Reading Hall", className: "col-span-1 row-span-1" },
  { src: classroomImg, alt: "1-on-1 Doubt Resolution Desk", className: "col-span-1 md:col-span-2 row-span-1" },
];

const Campus = () => (
  <section id="campus" className="py-14 md:py-24 bg-navy border-b border-white/10">
    <div className="section-container">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-gold-light bg-white/[0.06] border border-white/10 px-3 py-1 rounded-md mb-4">
            <Camera className="w-3.5 h-3.5" strokeWidth={1.5} />
            Campus gallery
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-primary-foreground leading-[1.12] tracking-tight mb-4 [text-wrap:balance]">
            Focused learning environment
          </h2>
          <p className="text-primary-foreground/75 text-base sm:text-lg leading-relaxed max-w-[58ch]">
            Well-ventilated classrooms, dedicated doubt desks, and a quiet study library equipped for board and entrance preparation.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 text-primary-foreground bg-[#152c4e] border border-white/15 px-4 h-10 rounded-lg font-medium text-sm shrink-0 w-fit">
          <MapPin className="w-4 h-4 text-gold-light" strokeWidth={1.5} />
          Sai Ssimran City, Mathpurena, Raipur
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px] sm:auto-rows-[240px]">
        {images.map((img, i) => (
          <div
            key={i}
            className={`relative rounded-2xl overflow-hidden border border-white/15 bg-[#152c4e] group ${img.className}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/15 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5">
              <span className="text-white font-medium text-sm sm:text-base">{img.alt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Campus;
