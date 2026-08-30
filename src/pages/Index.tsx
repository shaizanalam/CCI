import { Helmet } from "react-helmet-async";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StudentCarousel from "@/components/StudentCarousel";
import Features from "@/components/Features";
import Courses from "@/components/Courses";
import Stats from "@/components/Stats";
import AboutUs from "@/components/AboutUs";
import Campus from "@/components/Campus";
import Testimonials from "@/components/Testimonials";
import AdmissionCTA from "@/components/AdmissionCTA";
import FAQSection from "@/components/FAQSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => (
  <>
    <Helmet>
      <title>Best Coaching in Raipur | Chhattisgarh Coaching Institute (CCI) | Coaching Near Me</title>
      <meta
        name="description"
        content="Looking for the best coaching in Raipur or top coaching classes near you? Chhattisgarh Coaching Institute (CCI) provides premier coaching for NEET, JEE, Class 1-12 (CBSE/ICSE/CG Board) & Commerce in Mathpurena, Raipur. 98% success rate, expert faculty & demo classes."
      />
      <meta
        name="keywords"
        content="coaching, coaching near me, best coaching in raipur, coaching classes near me, tuition center near me, best coaching for neet in chhattisgarh, jee coaching institute in raipur, iit jee preparation center raipur, best coaching class for 12th boards raipur, class 10 board exam coaching raipur, top neet coaching classes raipur, coaching classes from class 1 to 12 in raipur, best tuition center in raipur for class 1 2 3 4 5, coaching institute raipur for class 9 and 10, best coaching for class 11 science raipur, commerce coaching near me raipur, coaching in mathpurena raipur, tuition center near sai ssimran city raipur"
      />
      <link rel="canonical" href="https://chhattisgarhcoachinginstitute.com/" />
      <meta property="og:title" content="Best Coaching in Raipur | Coaching Near Me | Chhattisgarh Coaching Institute (CCI)" />
      <meta property="og:description" content="Premier coaching institute in Raipur for NEET, JEE, Class 1-12 Boards & Commerce. Expert faculty, proven results, and top study materials in Mathpurena." />
      <meta property="og:url" content="https://chhattisgarhcoachinginstitute.com/" />
      <meta property="og:type" content="website" />
    </Helmet>
    <TopBar />
    <Header />
    <main>
      <Hero />
      <Stats />
      <Courses />
      <StudentCarousel />
      <Features />
      <AboutUs />
      <Campus />
      <Testimonials />
      <AdmissionCTA />
      <FAQSection />
      <Contact />
    </main>
    <Footer />
  </>
);

export default Index;
