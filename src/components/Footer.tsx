import { useLocation, useNavigate } from "react-router-dom";
import { Facebook, MessageCircle } from "lucide-react";
import BeamWordmarkFooter, {
  type FooterColumn,
  type FooterCredit,
  type FooterSocial,
} from "@/components/ui/beam-wordmark-footer";

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (_label: string, href?: string) => {
    if (!href) return;
    if (href.startsWith("/")) {
      navigate(href);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (href.startsWith("#")) {
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const socials: FooterSocial[] = [
    {
      label: "Facebook",
      href: "https://facebook.com/chhattisgarhcoachinginstitute",
      icon: <Facebook className="w-4 h-4" strokeWidth={1.5} />,
    },
    {
      label: "Instagram",
      href: "https://instagram.com/chhattisgarhcoachinginstitute",
      icon: "instagram",
    },
    {
      label: "YouTube",
      href: "https://youtube.com/@chhattisgarhcoachinginstitute",
      icon: "youtube",
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/919131860077",
      icon: <MessageCircle className="w-4 h-4" strokeWidth={1.5} />,
    },
  ];

  const columns: FooterColumn[] = [
    {
      title: "Programs",
      links: [
        { label: "Class 1st – 5th", href: "/courses/primary-school" },
        { label: "Class 6th – 10th & Commerce", href: "/courses/middle-high-school" },
        { label: "NEET, JEE & XI–XII Science", href: "/courses/jee-neet-xi-xii" },
        { label: "NCERT Solutions (6–12)", href: "/ncert-solutions" },
      ],
    },
    {
      title: "Institute",
      links: [
        { label: "Why CCI", href: "#features" },
        { label: "About Er. Saurabh Sir", href: "#about" },
        { label: "Campus & Gallery", href: "#campus" },
        { label: "Contact & Demo Class", href: "#contact" },
      ],
    },
  ];

  const credits: FooterCredit[] = [
    {
      lead: "Sai Ssimran City, Mathpurena, Raipur · ",
      label: "+91 91318 60077",
      href: "tel:+919131860077",
    },
    {
      lead: "Policies: ",
      label: "Privacy Policy",
      href: "/privacy",
      tail: " · ",
    },
    {
      lead: "",
      label: "Terms & Conditions",
      href: "/terms",
    },
  ];

  return (
    <BeamWordmarkFooter
      brand="Chhattisgarh Coaching Institute"
      wordmark="CCI Raipur"
      company="Chhattisgarh Coaching Institute"
      year={2026}
      socials={socials}
      columns={columns}
      credits={credits}
      onLinkClick={handleLinkClick}
      background="#071224"
      ink="#eef1f8"
      muted="#94a3b8"
      accent="#d49b35"
      wordTop="#234884"
      wordFoot="#071224"
      cut={0.12}
    />
  );
};

export default Footer;
