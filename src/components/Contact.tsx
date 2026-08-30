import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, ArrowUpRight } from "lucide-react";
import { useState, FormEvent, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const contactItems = [
  {
    icon: MapPin,
    title: "Our Location",
    content: "Sai Ssimran City, Raipur, Mathpurena\nChhattisgarh 492013",
    link: { href: "https://maps.app.goo.gl/UhPRbhTiFqNkzCFe9", label: "Get Directions →" },
  },
  {
    icon: Phone,
    title: "Phone Number",
    content: "",
    link: { href: "tel:+919131860077", label: "+91 91318 60077" },
  },
  {
    icon: Mail,
    title: "Email Address",
    content: "",
    links: [
      { href: "mailto:info@chhattisgarhcoachinginstitute.com", label: "info@chhattisgarhcoachinginstitute.com" },
      {
        href: "mailto:support@chhattisgarhcoachinginstitute.com",
        label: "support@chhattisgarhcoachinginstitute.com",
      },
    ],
  },
  {
    icon: Clock,
    title: "Working Hours",
    content: "Monday – Saturday: 8:00 AM – 8:00 PM\nSunday: 10:00 AM – 4:00 PM",
  },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", course: "", message: "" });
  const [hasConsent, setHasConsent] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    const selectedCourse = sessionStorage.getItem("selectedCourse");
    if (selectedCourse) {
      setForm((prev) => ({ ...prev, course: selectedCourse }));
      sessionStorage.removeItem("selectedCourse");
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!hasConsent) {
      toast.error("Please agree to the Privacy Policy and Terms & Conditions to continue.");
      return;
    }

    const whatsappNumber = "919131860077"; // your WhatsApp number
    const whatsappMessage = `New Inquiry:\nName: ${form.name || "-"}\nPhone: ${form.phone || "-"}\nEmail: ${form.email || "-"}\nCourse: ${form.course || "-"}\nMessage: ${form.message || "-"}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    const newWindow = window.open(url, "_blank");
    if (!newWindow) {
      window.location.href = url;
    }

    setForm({ name: "", phone: "", email: "", course: "", message: "" });
    setHasConsent(false);
  };

  const inputClass =
    "w-full bg-primary-foreground/[0.06] border border-primary-foreground/12 rounded-xl px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-gold/60 focus:bg-primary-foreground/[0.10] focus:shadow-[0_0_0_3px_hsl(38_55%_50%/0.1)] transition-all duration-300 text-sm";

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-24 bg-background">
      <div className="section-container">
        <div className="section-tag">Get In Touch</div>
        <h2 className="section-title">We'd Love to Hear From You</h2>
        <p className="section-sub">
          Reach out for admissions, batch timings, course details, or just to schedule a campus visit.
        </p>

        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-6 sm:gap-8 md:gap-12 items-start">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-3 sm:space-y-4"
          >
            {contactItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 sm:gap-4 bg-cream rounded-xl p-3 sm:p-4 md:p-5 border border-border/50 hover:border-gold/20 hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-9 sm:w-10 md:w-11 h-9 sm:h-10 md:h-11 rounded-xl bg-gradient-to-br from-primary to-navy-light flex items-center justify-center shrink-0 group-hover:shadow-lg transition-shadow duration-300">
                  <item.icon className="w-4 sm:w-5 h-4 sm:h-5 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="text-xs font-bold tracking-widest uppercase text-gold mb-1">
                    {item.title}
                  </h4>
                  {item.content && (
                    <p className="text-foreground text-xs sm:text-sm whitespace-pre-line leading-relaxed">
                      {item.content}
                    </p>
                  )}
                  {item.link && (
                    <a
                      href={item.link.href}
                      target={item.link.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="text-foreground text-xs sm:text-sm hover:text-gold transition-colors duration-300 inline-flex items-center gap-1"
                    >
                      {item.link.label}
                      {item.link.href.startsWith("http") && <ArrowUpRight className="w-3 h-3" />}
                    </a>
                  )}
                  {item.links?.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      className="block text-foreground text-xs sm:text-sm hover:text-gold transition-colors duration-300"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Dark form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-primary rounded-2xl p-4 sm:p-6 md:p-8 space-y-3 sm:space-y-4 relative overflow-hidden"
              style={{ boxShadow: "0 20px 60px hsl(215 65% 16% / 0.4)" }}
            >
              {/* Decorative corner glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gold/8 blur-[60px] pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-primary-foreground/3 blur-[50px] pointer-events-none" />

              <style>
                {`
                  select option {
                    color: black;
                    background: white;
                  }
                `}
              </style>
              <div className="relative">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-primary-foreground mb-1">
                  Send Us a Message
                </h3>
                <p className="text-primary-foreground/50 text-xs sm:text-sm mb-3 sm:mb-4">
                  We'll get back to you within 24 hours
                </p>
              </div>

              <div className="relative grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-primary-foreground/60 text-xs font-semibold tracking-wide mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-primary-foreground/60 text-xs font-semibold tracking-wide mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onFocus={() => setFocusedField("phone")}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-primary-foreground/60 text-xs font-semibold tracking-wide mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  className={inputClass}
                />
              </div>

              <div className="relative">
                <label className="block text-primary-foreground/60 text-xs font-semibold tracking-wide mb-1.5">
                  Interested Course
                </label>
                <select
                  required
                  value={form.course}
                  onChange={(e) => setForm({ ...form, course: e.target.value })}
                  className={inputClass}
                >
                  <option value="">Select a course</option>
                  <optgroup label="School Curriculum">
                    <option>Class 1st – 4th</option>
                    <option>Class 5th – 8th</option>
                    <option>Class 9th</option>
                    <option>Class 10th</option>
                  </optgroup>
                  <optgroup label="11th & 12th Science">
                    <option>Single Subject</option>
                    <option>Double Subject</option>
                    <option>Triple Subject</option>
                  </optgroup>
                  <optgroup label="11th & 12th Commerce">
                    <option>Accounts</option>
                    <option>Economics</option>
                    <option>Business Studies</option>
                  </optgroup>
                  <optgroup label="Advanced Programs">
                    <option>11th & 12th Maths (PCM)</option>
                    <option>11th & 12th Science (PCB)</option>
                    <option>11th & 12th  Commerce (COM)</option>
                  </optgroup>
                  <option>Other / General Inquiry</option>
                </select>
              </div>

              <div className="relative">
                <label className="block text-primary-foreground/60 text-xs font-semibold tracking-wide mb-1.5">
                  Your Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your requirements, preferred batch timing, etc."
                  className={`${inputClass} resize-y min-h-[100px]`}
                />
              </div>

              <div className="relative rounded-xl border border-primary-foreground/10 bg-primary-foreground/[0.03] p-3 sm:p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasConsent}
                    onChange={(e) => setHasConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-primary-foreground/35 bg-primary-foreground/[0.08] text-[#2dd4bf] accent-[#2dd4bf] focus:ring-2 focus:ring-[#2dd4bf]/50"
                  />
                  <span className="text-[11px] leading-relaxed text-gray-400 sm:text-xs">
                    By submitting the form, I agree to the{" "}
                    <Link to="/privacy" className="font-medium text-[#2dd4bf] hover:text-[#5eead4] transition-colors">
                      Privacy Policy
                    </Link>{" "}
                    and{" "}
                    <Link to="/terms" className="font-medium text-[#2dd4bf] hover:text-[#5eead4] transition-colors">
                      Terms &amp; Conditions
                    </Link>{" "}
                    of Chhattisgarh Coaching Institute.
                  </span>
                </label>
              </div>

              <motion.button
                type="submit"
                disabled={!hasConsent}
                whileHover={hasConsent ? { scale: 1.01, y: -2 } : {}}
                whileTap={hasConsent ? { scale: 0.99 } : {}}
                className="w-full bg-gold text-primary-foreground py-4 rounded-full font-bold text-base tracking-wide transition-all duration-300 shadow-md enabled:hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-2"
                style={hasConsent ? { boxShadow: "0 8px 24px hsl(38 55% 50% / 0.4)" } : {}}
              >
                <Send className="w-4 h-4" />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
