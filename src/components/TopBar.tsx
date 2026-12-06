import { Clock, MapPin, Phone, Mail } from "lucide-react";

const TopBar = () => (
  <div className="bg-navy text-primary-foreground/85 text-xs py-2 hidden md:block border-b border-white/10">
    <div className="section-container flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1.5 tabular-nums">
          <Clock className="w-3.5 h-3.5 text-gold-light" strokeWidth={1.5} />
          Mon–Sat: 8:00 AM–8:00 PM · Sun: 10:00 AM–4:00 PM
        </span>
        <span className="w-px h-3 bg-white/15" aria-hidden="true" />
        <span className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-gold-light" strokeWidth={1.5} />
          Sai Ssimran City, Mathpurena, Raipur
        </span>
      </div>
      <div className="flex items-center gap-4">
        <span className="inline-flex items-center gap-1.5 text-primary-foreground/90 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-gold-light" aria-hidden="true" />
          Admissions open · 2026–27
        </span>
        <span className="w-px h-3 bg-white/15" aria-hidden="true" />
        <a
          href="tel:+919131860077"
          className="flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
        >
          <Phone className="w-3.5 h-3.5 text-gold-light" strokeWidth={1.5} />
          +91 91318 60077
        </a>
        <a
          href="mailto:info@chhattisgarhcoachinginstitute.com"
          className="flex items-center gap-1.5 hover:text-white transition-colors"
        >
          <Mail className="w-3.5 h-3.5 text-gold-light" strokeWidth={1.5} />
          info@chhattisgarhcoachinginstitute.com
        </a>
      </div>
    </div>
  </div>
);

export default TopBar;
