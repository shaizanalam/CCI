import { ColdEmailCrowdHero, type Reach } from "@/components/ui/cold-email-crowd-hero";

const CCI_MENTORSHIP_SIGNALS: Reach[] = [
  {
    tag: "Class 10th",
    tc: "caution",
    signal: "Sara Shireen · Maths & Science revision",
    lab: "1-on-1 · Doubt Desk",
    line: "NCERT drill & board step-marking —",
    rtag: "98.0% Board",
    rc: "route",
    reply: "97 in Maths, 95 in Science, 100 in SST",
  },
  {
    tag: "NEET-UG",
    tc: "route",
    signal: "Line-by-line NCERT Biology test prep",
    lab: "Sunday · Mock Test",
    line: "720-mark simulated paper + error log —",
    rtag: "Top Batch",
    rc: "route",
    reply: "Assertion-Reason accuracy reached 94%",
  },
  {
    tag: "Class 10th",
    tc: "caution",
    signal: "Aaliya · Weekly test series feedback",
    lab: "Batch · Max 24",
    line: "Targeted weak-topic remedial sheet —",
    rtag: "92.0% Board",
    rc: "route",
    reply: "94 in Maths — weekly tests helped most",
  },
  {
    tag: "Class 12th",
    tc: "plain",
    signal: "Sakshi · PCM numericals & board prep",
    lab: "Mentor · Er. Saurabh",
    line: "Daily Practice Problems & lab viva —",
    rtag: "87.0% Board",
    rc: "caution",
    reply: "88 in SST, 87 in Science, 86 in Maths",
  },
];

const Hero = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <ColdEmailCrowdHero
      brand="Chhattisgarh Coaching Institute"
      kicker="Mathpurena, Raipur · CBSE, ICSE, CG Board, NEET & JEE"
      headlineStart="Focused batches"
      headlineHighlight="that"
      headlineMiddle="build"
      headlineEnd="real rankers"
      lead="Max 24 students per batch, weekly exam-pattern tests, and 1-on-1 doubt desks in Mathpurena, Raipur."
      primaryLabel="Explore courses"
      secondaryLabel="Book 4-day free demo"
      onPrimaryClick={() => scrollTo("#courses")}
      onSecondaryClick={() => scrollTo("#contact")}
      showNav={false}
      data={CCI_MENTORSHIP_SIGNALS}
    />
  );
};

export default Hero;
