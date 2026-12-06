import { MapPin, Phone, Mail, Clock, Send, ArrowUpRight } from "lucide-react";
import { useState, FormEvent, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Reveal } from "@/components/ui/reveal";
import contactAtmosphere from "@/assets/contact-atmosphere.jpg";

const contactItems = [
  {
    icon: MapPin,
    title: "Location",
    content: "Sai Ssimran City, Mathpurena,\nRaipur, Chhattisgarh 492013",
    link: { href: "https://maps.app.goo.gl/UhPRbhTiFqNkzCFe9", label: "Get directions" },
  },
  {
    icon: Phone,
    title: "Phone",
    content: "",
    link: { href: "tel:+919131860077", label: "+91 91318 60077" },
  },
  {
    icon: Mail,
    title: "Email",
    content: "",
    links: [
      { href: "mailto:info@chhattisgarhcoachinginstitute.com", label: "info@chhattisgarhcoachinginstitute.com" },
      { href: "mailto:support@chhattisgarhcoachinginstitute.com", label: "support@chhattisgarhcoachinginstitute.com" },
    ],
  },
  {
    icon: Clock,
    title: "Institute hours",
    content: "Monday – Saturday: 8:00 AM – 8:00 PM\nSunday: 10:00 AM – 4:00 PM",
  },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", course: "" });
  const [hasConsent, setHasConsent] = useState(false);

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

    const whatsappNumber = "919131860077";
    const whatsappMessage = `New Inquiry:\nName: ${form.name || "-"}\nPhone: ${form.phone || "-"}\nCourse: ${form.course || "-"}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    const newWindow = window.open(url, "_blank");
    if (!newWindow) {
      window.location.href = url;
    }

    setForm({ name: "", phone: "", course: "" });
    setHasConsent(false);
  };

  const inputClass =
    "w-full bg-[#09152b]/90 border border-white/15 rounded-lg px-3.5 h-11 text-white placeholder:text-slate-400 focus:outline-none focus:border-[#d49b35] focus:ring-1 focus:ring-[#d49b35]/40 transition-colors text-base sm:text-sm";

  return (
    <section
      id="contact"
      className="py-14 md:py-24 relative overflow-hidden bg-[#071224] text-[#eef1f8]"
      style={{
        backgroundImage:
          "radial-gradient(65% 55% at 88% 14%, rgba(212, 155, 53, 0.12), transparent 60%), radial-gradient(55% 50% at 12% 82%, rgba(56, 189, 248, 0.10), transparent 60%)",
      }}
    >
      <div className="section-container relative z-10">
        <Reveal className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#eab354] bg-white/[0.06] border border-white/10 px-3 py-1 rounded-md mb-4">
            Get in touch
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-[1.12] tracking-tight mb-4 [text-wrap:balance]">
            Visit or write to us
          </h2>
          <p className="text-slate-300 text-base sm:text-[17px] max-w-[58ch] leading-[1.65]">
            Reach out for admissions, batch timings, fee structure, or to schedule a campus visit and 4-day free demo.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-[1fr_1.22fr] gap-8 md:gap-10 items-stretch">
          {/* Left Column: Atmospheric Visual + All 4 Contact Details */}
          <Reveal delay={0.05} className="flex flex-col gap-4">
            <div className="relative h-44 sm:h-60 rounded-2xl overflow-hidden border border-white/15 bg-[#0c1a33]">
              <img
                src={contactAtmosphere}
                alt="Focused future-ready academic counselling at CCI"
                className="w-full h-full object-cover object-[50%_28%]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071224] via-[#071224]/35 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-[#eab354] block mb-1">
                    Admissions &amp; counselling
                  </span>
                  <h3 className="font-heading text-xl font-medium text-white">
                    4-Day Free Demo Pass
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-200 bg-white/10 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-md shrink-0 tabular-nums">
                  2026–27
                </span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3.5 flex-1">
              {contactItems.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 bg-[#0d1d38]/90 rounded-xl p-4 sm:p-5 border border-white/10 hover:border-[#d49b35]/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0 text-[#eab354]">
                    <item.icon className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-medium text-slate-400 mb-1">
                      {item.title}
                    </h4>
                    {item.content && (
                      <p className="text-slate-100 text-sm whitespace-pre-line leading-relaxed tabular-nums">
                        {item.content}
                      </p>
                    )}
                    {item.link && (
                      <a
                        href={item.link.href}
                        target={item.link.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="text-white text-sm font-medium hover:text-[#eab354] transition-colors inline-flex items-center gap-1 tabular-nums"
                      >
                        {item.link.label}
                        {item.link.href.startsWith("http") && <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />}
                      </a>
                    )}
                    {item.links?.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        className="block text-slate-100 text-sm hover:text-[#eab354] transition-colors break-all"
                      >
                        {l.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right Column: Midnight Frosted Inquiry Form */}
          <Reveal delay={0.1} className="h-full">
            <form
              onSubmit={handleSubmit}
              className="relative h-full bg-[#0c1a33]/90 backdrop-blur-xl rounded-2xl p-6 sm:p-8 md:p-10 space-y-5 border border-white/12 shadow-[0_24px_64px_rgba(0,0,0,0.45)] flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle top horizon accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(212, 155, 53, 0.75) 35%, rgba(56, 189, 248, 0.6) 65%, transparent)",
                }}
                aria-hidden="true"
              />
              <style>{`select option { color: #16181d; background: #fffdf9; }`}</style>

              <div className="space-y-5">
                <div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-medium text-white mb-1.5">
                    Request course details
                  </h3>
                  <p className="text-slate-300 text-sm">
                    We respond within 24 hours on phone or WhatsApp.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-slate-300 text-xs font-medium mb-1.5">
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Student or parent name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-slate-300 text-xs font-medium mb-1.5">
                      Phone number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 91318 60077"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-course" className="block text-slate-300 text-xs font-medium mb-1.5">
                    Interested course
                  </label>
                  <select
                    id="contact-course"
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
                      <option>11th & 12th Commerce (COM)</option>
                    </optgroup>
                    <option>Other / General Inquiry</option>
                  </select>
                </div>

                <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasConsent}
                      onChange={(e) => setHasConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-white/30 bg-white/10 accent-[#d49b35]"
                    />
                    <span className="text-xs leading-relaxed text-slate-300">
                      By submitting the form, I agree to the{" "}
                      <Link to="/privacy" className="font-medium text-[#eab354] hover:underline">
                        Privacy Policy
                      </Link>{" "}
                      and{" "}
                      <Link to="/terms" className="font-medium text-[#eab354] hover:underline">
                        Terms &amp; Conditions
                      </Link>{" "}
                      of Chhattisgarh Coaching Institute.
                    </span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={!hasConsent}
                className="w-full bg-[#d49b35] text-[#071224] h-12 rounded-lg font-medium text-sm transition-colors enabled:hover:bg-[#e5ae49] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" strokeWidth={1.6} />
                Get course details
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
