import { motion } from "framer-motion";
import { Camera, MapPin } from "lucide-react";
import campusImg from "@/assets/campus.jpg";
import classroomImg from "@/assets/WhatsApp Image 2026-08-30 at 4.53.21 PM.jpeg";

const images = [
  { src: campusImg, alt: "Main Campus Building", className: "col-span-1 md:col-span-2 row-span-2" },
  { src: classroomImg, alt: "Interactive Classroom", className: "col-span-1 row-span-1" },
  { src: campusImg, alt: "Library (Placeholder)", className: "col-span-1 row-span-1" },
  { src: classroomImg, alt: "Doubt Clearing (Placeholder)", className: "col-span-1 md:col-span-2 row-span-1" },
];

const Campus = () => (
  <section id="campus" className="py-24 bg-white">
    <div className="container px-4 mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 bg-gold/15 text-gold-dark px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
          <Camera className="w-4 h-4" />
          Campus Gallery
        </div>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
          State-of-the-Art <span className="text-gold italic">Infrastructure</span>
        </h2>
        <p className="text-foreground/70 text-lg mb-6">
          A focused environment equipped with modern amenities to make learning comfortable and highly effective.
        </p>
        
        <div className="inline-flex items-center gap-2 text-primary bg-primary/5 px-4 py-2 rounded-lg font-medium text-sm">
          <MapPin className="w-4 h-4 text-gold" />
          Mathpurena, Raipur (C.G.)
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto auto-rows-[250px]">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`relative rounded-2xl overflow-hidden group ${img.className}`}
          >
            <img 
              src={img.src} 
              alt={img.alt} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <span className="text-white font-semibold text-lg">{img.alt}</span>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="text-center mt-12">
        <p className="text-muted-foreground text-sm italic">
          *More campus photos will be updated soon.
        </p>
      </div>
    </div>
  </section>
);

export default Campus;
