import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  FileText,
  MessageCircle,
  Search,
  Sparkles,
} from "lucide-react";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type ClassLevel = "6" | "7" | "8" | "9" | "10" | "11" | "12";

interface SampleQA {
  question: string;
  solution: string;
}

interface Chapter {
  num: string;
  title: string;
  subject: string;
  topics: string;
  exercises: string;
  sample: SampleQA;
}

const CLASSES: { id: ClassLevel; label: string; boardNote: string }[] = [
  { id: "6", label: "Class 6", boardNote: "Foundation · NCERT" },
  { id: "7", label: "Class 7", boardNote: "Foundation · NCERT" },
  { id: "8", label: "Class 8", boardNote: "Pre-Board · NCERT" },
  { id: "9", label: "Class 9", boardNote: "High School · NCERT" },
  { id: "10", label: "Class 10", boardNote: "Board Exam · NCERT" },
  { id: "11", label: "Class 11", boardNote: "JEE / NEET / Boards" },
  { id: "12", label: "Class 12", boardNote: "Board + Entrance" },
];

const CHAPTERS_BY_CLASS: Record<ClassLevel, Chapter[]> = {
  "10": [
    {
      num: "01",
      title: "Real Numbers",
      subject: "Mathematics",
      topics: "Fundamental Theorem of Arithmetic, HCF & LCM, Irrationality proofs",
      exercises: "Ex 1.1 – 1.2",
      sample: {
        question: "Prove that √5 is irrational.",
        solution:
          "Assume √5 = a/b where a, b are co-prime integers (b ≠ 0). Squaring gives 5b² = a², so 5 divides a. Let a = 5c; then 5b² = 25c² ⇒ b² = 5c², so 5 divides b. This contradicts that a and b are co-prime. Hence √5 is irrational.",
      },
    },
    {
      num: "02",
      title: "Polynomials",
      subject: "Mathematics",
      topics: "Zeroes of a polynomial, relationship between zeroes and coefficients",
      exercises: "Ex 2.1 – 2.2",
      sample: {
        question: "Find the zeroes of x² − 2x − 8 and verify the relationship with coefficients.",
        solution:
          "x² − 2x − 8 = (x − 4)(x + 2) = 0 ⇒ zeroes are 4 and −2. Sum = 4 + (−2) = 2 = −(−2)/1 = −b/a. Product = 4 × (−2) = −8 = c/a.",
      },
    },
    {
      num: "03",
      title: "Triangles",
      subject: "Mathematics",
      topics: "Basic Proportionality Theorem (Thales), similarity criteria (AAA, SAS, SSS)",
      exercises: "Ex 6.1 – 6.3",
      sample: {
        question: "State the Basic Proportionality Theorem (Thales Theorem).",
        solution:
          "If a line is drawn parallel to one side of a triangle intersecting the other two sides in distinct points, then the other two sides are divided in the same ratio.",
      },
    },
    {
      num: "04",
      title: "Introduction to Trigonometry",
      subject: "Mathematics",
      topics: "Trigonometric ratios, standard angles, fundamental identities",
      exercises: "Ex 8.1 – 8.3",
      sample: {
        question: "Evaluate (sin 30° + tan 45° − cosec 60°) / (sec 30° + cos 60° + cot 45°).",
        solution:
          "Substituting sin 30° = 1/2, tan 45° = 1, cosec 60° = 2/√3, sec 30° = 2/√3, cos 60° = 1/2, cot 45° = 1 gives (3√3 − 4) / (3√3 + 4) = (43 − 24√3) / 11 after rationalizing.",
      },
    },
    {
      num: "05",
      title: "Chemical Reactions and Equations",
      subject: "Science",
      topics: "Balancing equations, combination, decomposition, displacement, redox",
      exercises: "In-text & Chapter End",
      sample: {
        question: "Why should a magnesium ribbon be cleaned before burning in air?",
        solution:
          "Magnesium reacts with atmospheric oxygen to form a protective layer of basic magnesium carbonate/oxide on its surface. Sandpapering removes this layer so the ribbon burns readily.",
      },
    },
    {
      num: "06",
      title: "Light – Reflection and Refraction",
      subject: "Science",
      topics: "Spherical mirrors, mirror formula, Snell's law, lens formula & power",
      exercises: "In-text & Numericals",
      sample: {
        question: "Find the focal length of a lens of power −2.0 D. What type of lens is this?",
        solution:
          "f = 1/P = 1/(−2.0) = −0.5 m = −50 cm. Since the focal length is negative, it is a concave (diverging) lens.",
      },
    },
    {
      num: "07",
      title: "Life Processes",
      subject: "Science",
      topics: "Autotrophic & heterotrophic nutrition, respiration, human heart, nephron",
      exercises: "In-text & Diagrams",
      sample: {
        question: "What is the role of acid in our stomach?",
        solution:
          "Hydrochloric acid (HCl) creates an acidic medium (pH ~1.5–2) that activates pepsinogen into pepsin for protein digestion and kills harmful microbes ingested with food.",
      },
    },
    {
      num: "08",
      title: "The Rise of Nationalism in Europe",
      subject: "Social Science",
      topics: "French Revolution, Treaty of Vienna 1815, unification of Germany & Italy",
      exercises: "NCERT Q&A + Map Work",
      sample: {
        question: "Why did nationalist tensions emerge in the Balkans?",
        solution:
          "The Balkans was a region of ethnic diversity under the weakening Ottoman Empire. Romantic nationalism and rivalry among European powers (Russia, Germany, Britain, Austria-Hungary) turned it into a powder keg.",
      },
    },
  ],
  "12": [
    {
      num: "01",
      title: "Electric Charges and Fields",
      subject: "Physics",
      topics: "Coulomb's law, electric field lines, dipole, Gauss's theorem applications",
      exercises: "Ex 1.1 – 1.24",
      sample: {
        question: "State Gauss's Law in electrostatics and write its mathematical form.",
        solution:
          "The total electric flux through any closed surface is equal to 1/ε₀ times the net charge enclosed within the surface: Φ = ∮ E·dA = q_enclosed / ε₀.",
      },
    },
    {
      num: "02",
      title: "Electrochemistry",
      subject: "Chemistry",
      topics: "Nernst equation, Kohlrausch's law, galvanic & electrolytic cells, batteries",
      exercises: "Intext & Ex 2.1 – 2.18",
      sample: {
        question: "Write the Nernst equation for a Daniel cell at 298 K.",
        solution:
          "E_cell = E°_cell − (0.0591 / 2) log([Zn²⁺] / [Cu²⁺]).",
      },
    },
    {
      num: "03",
      title: "Integrals",
      subject: "Mathematics",
      topics: "Substitution, partial fractions, integration by parts, definite integrals",
      exercises: "Ex 7.1 – 7.11",
      sample: {
        question: "Evaluate ∫ x·eˣ dx.",
        solution:
          "Using integration by parts (u = x, dv = eˣ dx): ∫ x·eˣ dx = x·eˣ − ∫ 1·eˣ dx = eˣ(x − 1) + C.",
      },
    },
    {
      num: "04",
      title: "Molecular Basis of Inheritance",
      subject: "Biology",
      topics: "DNA structure, replication, transcription, genetic code, lac operon",
      exercises: "NCERT Line-by-Line",
      sample: {
        question: "Why is DNA considered a better genetic material than RNA?",
        solution:
          "DNA lacks the reactive 2'-OH group present in RNA, uses thymine instead of uracil (giving greater chemical stability), and has a double-stranded structure with repair mechanisms.",
      },
    },
    {
      num: "05",
      title: "Accounting for Partnership Firms",
      subject: "Accountancy",
      topics: "Profit & Loss Appropriation, goodwill valuation, admission & retirement",
      exercises: "Illustrations & Practicals",
      sample: {
        question: "When is interest on partners' capital allowed if the partnership deed is silent?",
        solution:
          "As per the Indian Partnership Act, 1932, no interest on capital is allowed when the partnership deed is silent (only 6% p.a. interest on partner's loan is payable).",
      },
    },
    {
      num: "06",
      title: "National Income and Related Aggregates",
      subject: "Economics",
      topics: "GDP, GNP, Value Added, Income & Expenditure methods",
      exercises: "Numericals & HOTS",
      sample: {
        question: "Distinguish between GDP at Market Price and NNP at Factor Cost.",
        solution:
          "NNP_FC (National Income) = GDP_MP − Depreciation + Net Factor Income from Abroad (NFIA) − Net Indirect Taxes.",
      },
    },
  ],
  "11": [
    {
      num: "01",
      title: "Laws of Motion",
      subject: "Physics",
      topics: "Newton's laws, impulse, conservation of momentum, friction, banking of roads",
      exercises: "Ex 4.1 – 4.23",
      sample: {
        question: "Why are shockers provided in vehicles?",
        solution:
          "Shockers increase the time interval Δt of impact during bumps, reducing the average impulsive force F = Δp / Δt felt by passengers.",
      },
    },
    {
      num: "02",
      title: "Structure of Atom",
      subject: "Chemistry",
      topics: "Bohr model, de Broglie wavelength, Heisenberg principle, quantum numbers",
      exercises: "Ex 2.1 – 2.30",
      sample: {
        question: "State Pauli's Exclusion Principle.",
        solution:
          "No two electrons in an atom can have the exact same set of all four quantum numbers (n, l, m_l, m_s); an orbital holds at most two electrons with opposite spins.",
      },
    },
    {
      num: "03",
      title: "Sets & Trigonometric Functions",
      subject: "Mathematics",
      topics: "Venn diagrams, domain & range, compound angle identities",
      exercises: "Ex 1.1 – 3.4",
      sample: {
        question: "Express sin 3x in terms of sin x.",
        solution: "sin 3x = 3 sin x − 4 sin³ x.",
      },
    },
    {
      num: "04",
      title: "Cell: The Unit of Life",
      subject: "Biology",
      topics: "Prokaryotic vs eukaryotic cells, fluid mosaic model, mitochondria & plastids",
      exercises: "NCERT Diagrams & Q&A",
      sample: {
        question: "Why are mitochondria called semi-autonomous organelles?",
        solution:
          "Mitochondria possess their own circular DNA, 70S ribosomes, and RNA, allowing them to synthesize some of their own proteins independently.",
      },
    },
  ],
  "9": [
    {
      num: "01",
      title: "Number Systems",
      subject: "Mathematics",
      topics: "Rational & irrational numbers, laws of exponents, rationalization",
      exercises: "Ex 1.1 – 1.5",
      sample: {
        question: "Rationalize the denominator of 1 / (√7 − √6).",
        solution:
          "Multiply numerator and denominator by (√7 + √6): (√7 + √6) / (7 − 6) = √7 + √6.",
      },
    },
    {
      num: "02",
      title: "Motion",
      subject: "Science",
      topics: "Distance vs displacement, velocity-time graphs, three equations of motion",
      exercises: "In-text & Ex 7.1 – 7.10",
      sample: {
        question: "Write the three equations of uniformly accelerated motion.",
        solution: "1) v = u + at,  2) s = ut + ½at²,  3) v² − u² = 2as.",
      },
    },
    {
      num: "03",
      title: "The Fundamental Unit of Life",
      subject: "Science",
      topics: "Osmosis, plasma membrane, nucleus, ER, Golgi apparatus, lysosomes",
      exercises: "NCERT Q&A",
      sample: {
        question: "What happens when a plant cell is placed in a hypotonic solution?",
        solution:
          "Water enters the cell by osmosis; the cell swells and builds turgor pressure against the rigid cell wall without bursting.",
      },
    },
  ],
  "8": [
    {
      num: "01",
      title: "Linear Equations in One Variable",
      subject: "Mathematics",
      topics: "Solving equations with variables on both sides, word problems",
      exercises: "Ex 2.1 – 2.2",
      sample: {
        question: "Solve: 5x + 9 = 5 + 3x.",
        solution: "5x − 3x = 5 − 9 ⇒ 2x = −4 ⇒ x = −2.",
      },
    },
    {
      num: "02",
      title: "Force and Pressure",
      subject: "Science",
      topics: "Contact & non-contact forces, pressure in liquids and gases, atmospheric pressure",
      exercises: "NCERT Q&A",
      sample: {
        question: "Why do school bags have wide straps?",
        solution:
          "Wide straps increase the contact area over the shoulders, reducing pressure (P = Force / Area) and making the bag comfortable to carry.",
      },
    },
  ],
  "7": [
    {
      num: "01",
      title: "Integers",
      subject: "Mathematics",
      topics: "Properties of addition, subtraction, multiplication & division of integers",
      exercises: "Ex 1.1 – 1.3",
      sample: {
        question: "Verify (−21) × [(−4) + (−6)] = [(−21) × (−4)] + [(−21) × (−6)].",
        solution: "LHS = (−21) × (−10) = 210. RHS = 84 + 126 = 210. Verified (Distributive property).",
      },
    },
    {
      num: "02",
      title: "Nutrition in Plants",
      subject: "Science",
      topics: "Photosynthesis, stomata, parasitic & saprotrophic nutrition, symbiosis",
      exercises: "NCERT Q&A",
      sample: {
        question: "Why do insectivorous plants trap insects even though they are green?",
        solution:
          "They grow in nitrogen-deficient soil and trap insects to fulfill their nitrogen requirement while still performing photosynthesis for carbohydrates.",
      },
    },
  ],
  "6": [
    {
      num: "01",
      title: "Knowing Our Numbers",
      subject: "Mathematics",
      topics: "Indian & International place value, estimation, Roman numerals",
      exercises: "Ex 1.1 – 1.2",
      sample: {
        question: "Insert commas and write 78921092 in the International System.",
        solution: "78,921,092 — Seventy-eight million nine hundred twenty-one thousand ninety-two.",
      },
    },
    {
      num: "02",
      title: "Components of Food",
      subject: "Science",
      topics: "Carbohydrates, proteins, fats, vitamins, minerals, deficiency diseases",
      exercises: "NCERT Q&A",
      sample: {
        question: "Name the nutrients that mainly give energy to our body.",
        solution: "Carbohydrates and fats are the primary energy-giving nutrients.",
      },
    },
  ],
};

const NcertSolutions = () => {
  const [selectedClass, setSelectedClass] = useState<ClassLevel>("10");
  const [selectedSubject, setSelectedSubject] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [openChapter, setOpenChapter] = useState<string | null>("01");

  const classChapters = CHAPTERS_BY_CLASS[selectedClass];

  const subjects = useMemo(() => {
    const uniq = Array.from(new Set(classChapters.map((c) => c.subject)));
    return ["All", ...uniq];
  }, [classChapters]);

  const filteredChapters = useMemo(() => {
    const q = search.trim().toLowerCase();
    return classChapters.filter((ch) => {
      const matchSub = selectedSubject === "All" || ch.subject === selectedSubject;
      const matchSearch =
        !q ||
        ch.title.toLowerCase().includes(q) ||
        ch.topics.toLowerCase().includes(q) ||
        ch.subject.toLowerCase().includes(q);
      return matchSub && matchSearch;
    });
  }, [classChapters, selectedSubject, search]);

  const handleClassChange = (cls: ClassLevel) => {
    setSelectedClass(cls);
    setSelectedSubject("All");
    setOpenChapter("01");
  };

  const activeClassMeta = CLASSES.find((c) => c.id === selectedClass)!;

  return (
    <>
      <Helmet>
        <title>NCERT Solutions (Class 6–12) | Chhattisgarh Coaching Institute (CCI)</title>
        <meta
          name="description"
          content="Free chapter-wise NCERT Solutions for Class 6 to 12 Maths, Science, Physics, Chemistry, Biology, Social Science & Commerce curated by Chhattisgarh Coaching Institute (CCI), Raipur."
        />
        <link rel="canonical" href="https://chhattisgarhcoachinginstitute.com/ncert-solutions" />
      </Helmet>

      <TopBar />
      <Header />

      <main className="bg-background min-h-screen">
        {/* Midnight Navy Editorial Header */}
        <section className="bg-navy text-primary-foreground py-12 sm:py-16 border-b border-white/10">
          <div className="section-container">
            <div className="flex items-center gap-2 text-xs text-primary-foreground/65 mb-4">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="text-gold-light">NCERT Solutions</span>
            </div>

            <div className="grid lg:grid-cols-[1.3fr_0.9fr] gap-8 items-end">
              <div>
                <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.1] tracking-tight mb-4 [text-wrap:balance]">
                  Step-by-step NCERT Solutions
                </h1>
                <p className="text-primary-foreground/75 text-base sm:text-lg max-w-[56ch] leading-relaxed">
                  Chapter-wise exercise solutions, board step-marking notes, and quick revision Q&amp;A for Class 6 to 12 curated by CCI faculty.
                </p>
              </div>

              <div className="w-full">
                <label htmlFor="ncert-search" className="sr-only">
                  Search chapters or subjects
                </label>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-primary-foreground/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.5}
                  />
                  <input
                    id="ncert-search"
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search chapter, subject, or topic"
                    className="w-full h-12 pl-10 pr-4 rounded-xl bg-white/[0.08] border border-white/15 text-white placeholder:text-primary-foreground/45 focus:outline-none focus:border-gold-light text-base sm:text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Class & Subject Filter Bar */}
        <section className="bg-card border-b border-border sticky top-16 z-30">
          <div className="section-container py-3.5 space-y-3">
            {/* Class Selector */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {CLASSES.map((cls) => {
                const active = cls.id === selectedClass;
                return (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => handleClassChange(cls.id)}
                    className={`px-4 h-10 rounded-lg text-sm font-medium whitespace-nowrap transition-colors shrink-0 ${
                      active
                        ? "bg-navy text-white"
                        : "bg-background border border-border text-foreground hover:bg-muted"
                    }`}
                  >
                    {cls.label}
                  </button>
                );
              })}
            </div>

            {/* Subject Pills + Meta */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {subjects.map((sub) => {
                  const active = sub === selectedSubject;
                  return (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setSelectedSubject(sub)}
                      className={`px-3 h-8 rounded-md text-xs font-medium transition-colors ${
                        active
                          ? "bg-gold text-white"
                          : "bg-muted text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {sub}
                    </button>
                  );
                })}
              </div>
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {activeClassMeta.boardNote} · {filteredChapters.length} chapters
              </span>
            </div>
          </div>
        </section>

        {/* Chapter List */}
        <section className="py-10 sm:py-14">
          <div className="section-container">
            {filteredChapters.length === 0 ? (
              <div className="bg-card border border-border rounded-2xl p-10 text-center max-w-xl mx-auto">
                <BookOpen className="w-8 h-8 text-muted-foreground mx-auto mb-3" strokeWidth={1.5} />
                <h2 className="font-heading text-xl font-medium text-foreground mb-1">
                  No matching chapters found
                </h2>
                <p className="text-muted-foreground text-sm mb-5">
                  Try clearing your search or switching the subject filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedSubject("All");
                  }}
                  className="bg-navy text-white px-4 h-10 rounded-lg text-sm font-medium hover:bg-navy-light transition-colors"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredChapters.map((ch) => {
                  const isOpen = openChapter === ch.num;
                  const waText = encodeURIComponent(
                    `Hi CCI, I need the NCERT Solutions PDF / doubt help for Class ${selectedClass} ${ch.subject} - Chapter ${ch.num}: ${ch.title}.`
                  );
                  return (
                    <div
                      key={`${selectedClass}-${ch.num}`}
                      className={`rounded-2xl border bg-card transition-colors overflow-hidden ${
                        isOpen ? "border-primary/30 shadow-[var(--shadow-md)]" : "border-border"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenChapter(isOpen ? null : ch.num)}
                        className="w-full text-left p-5 sm:p-6 flex items-start sm:items-center justify-between gap-4"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-start gap-4 min-w-0">
                          <span className="w-9 h-9 rounded-lg bg-navy text-gold-light font-mono text-xs font-medium flex items-center justify-center shrink-0 tabular-nums">
                            {ch.num}
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="font-mono text-xs text-primary bg-muted px-2 py-0.5 rounded">
                                {ch.subject}
                              </span>
                              <span className="font-mono text-xs text-muted-foreground">
                                {ch.exercises}
                              </span>
                            </div>
                            <h2 className="font-heading text-lg sm:text-xl font-medium text-foreground leading-snug">
                              {ch.title}
                            </h2>
                            <p className="text-muted-foreground text-xs sm:text-sm mt-1">
                              {ch.topics}
                            </p>
                          </div>
                        </div>

                        <ChevronDown
                          className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-primary" : ""
                          }`}
                          strokeWidth={1.5}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-border bg-background/60 space-y-4">
                          <div className="rounded-xl bg-card border border-border p-4 sm:p-5">
                            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-primary mb-2">
                              <Sparkles className="w-3.5 h-3.5 text-gold" strokeWidth={1.5} />
                              Solved NCERT Example
                            </div>
                            <p className="font-medium text-foreground text-sm sm:text-base mb-2">
                              Q. {ch.sample.question}
                            </p>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              <strong className="text-foreground font-medium">Solution:</strong>{" "}
                              {ch.sample.solution}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <span className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
                              <FileText className="w-3.5 h-3.5 text-primary" strokeWidth={1.5} />
                              Full exercise PDFs &amp; DPPs available at CCI Doubt Desk
                            </span>
                            <a
                              href={`https://wa.me/919131860077?text=${waText}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-navy text-white px-4 h-10 rounded-lg text-xs sm:text-sm font-medium hover:bg-navy-light transition-colors inline-flex items-center gap-2"
                            >
                              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                              Get full chapter PDF on WhatsApp
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Bottom Help Banner */}
            <div className="mt-12 rounded-2xl bg-navy text-primary-foreground p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-white/10">
              <div>
                <h3 className="font-heading text-2xl font-medium mb-1">
                  Stuck on an NCERT exercise or board PYQ?
                </h3>
                <p className="text-primary-foreground/75 text-sm sm:text-base max-w-[54ch]">
                  Bring your notebook to our 1-on-1 Doubt Desk in Mathpurena, Raipur or attend a 4-day free demo class.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  to="/download-app"
                  className="bg-white/[0.08] border border-white/15 text-white px-5 h-11 rounded-lg text-sm font-medium hover:bg-white/[0.14] transition-colors inline-flex items-center"
                >
                  CCI LearnHub App
                </Link>
                <a
                  href="https://wa.me/919131860077?text=Hi%20CCI,%20I%20want%20help%20with%20NCERT%20Solutions%20and%20demo%20classes."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gold text-white px-5 h-11 rounded-lg text-sm font-medium hover:bg-gold-light hover:text-navy transition-colors inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                  Ask a Mentor
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default NcertSolutions;
