import { Clock, MapPin, Phone, Mail, Sparkles } from "lucide-react";

const TopBar = () => (
  <div className="bg-primary text-primary-foreground/85 text-xs py-2 hidden md:block border-b border-primary-foreground/10 overflow-hidden">
    <div className="section-container flex items-center justify-between gap-4">
      <div className="flex items-center gap-5">
        <span className="flex items-center gap-1.5 hover:text-gold-light transition-colors duration-300">
          <Clock className="w-3 h-3 text-gold" />
          Mon–Sat: 8AM–8PM | Sun: 10AM–4PM
        </span>
        <span className="w-px h-3 bg-primary-foreground/20" />
        <span className="flex items-center gap-1.5 hover:text-gold-light transition-colors duration-300">
          <MapPin className="w-3 h-3 text-gold" />
          Sai Ssimran City, Raipur, CG 492013
        </span>
      </div>
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold/15 border border-gold/25 text-gold-light text-[10px] font-bold tracking-wider uppercase">
          <Sparkles className="w-2.5 h-2.5" />
          Admissions Open 2026
        </div>
        <span className="w-px h-3 bg-primary-foreground/20" />
        <a href="tel:+919131860077" className="flex items-center gap-1.5 hover:text-gold-light transition-colors duration-300">
          <Phone className="w-3 h-3 text-gold" />
          +91 91318 60077
        </a>
        <a href="mailto:info@chhattisgarhcoachinginstitute.com" className="flex items-center gap-1.5 hover:text-gold-light transition-colors duration-300">
          <Mail className="w-3 h-3 text-gold" />
          info@chhattisgarhcoachinginstitute.com
        </a>
      </div>
    </div>
  </div>
);

export default TopBar;
