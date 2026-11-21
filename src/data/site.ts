import skyrootLogo from "@/assets/partners/skyroot-aerospace.png.asset.json";
import agnikulLogo from "@/assets/partners/agnikul-cosmos.png.asset.json";
import blueOriginLogo from "@/assets/partners/blue-origin.png.asset.json";
import iirsLogo from "@/assets/partners/iirs-isro.png.asset.json";
import omSpaceLogo from "@/assets/partners/om-space.png.asset.json";
import rocketLabLogo from "@/assets/partners/rocket-lab.png.asset.json";
import wswLogo from "@/assets/partners/world-space-week.png.asset.json";
import apogeeLogo from "@/assets/partners/apogee-rockets.png.asset.json";
import ananyaPhoto from "@/assets/learner-ananya.jpg";
import faizanPhoto from "@/assets/learner-faizan.jpg";
import riyaPhoto from "@/assets/learner-riya.jpg";
import karthikPhoto from "@/assets/learner-karthik.jpg";
import tanviPhoto from "@/assets/learner-tanvi.jpg";
import iithLogo from "@/assets/collab/iit-hyderabad-logo.png.asset.json";
import iistLogo from "@/assets/collab/iist-logo.png.asset.json";
import iithCampus from "@/assets/collab/iit-hyderabad-campus.jpg.asset.json";
import iistCampus from "@/assets/collab/iist-campus.jpg.asset.json";

export const WHATSAPP_LINK = "https://chat.whatsapp.com/HeTX4ovgntt9nWVGzsN2RK";
export const CONTACT = {
  phones: [
    { display: "076080 14215", tel: "+917608014215" },
    { display: "063728 22927", tel: "+916372822927" },
  ],
  email: "admissionbharatspaceschool@gmail.com",
};
export const SCHOLARSHIP_TEST_DATE = "Sunday, 13 December 2026";
export const NEXT_COHORT = "January 2027";

export interface Collaborator {
  name: string;
  shortName: string;
  logo: string;
  campus: string;
}

export interface Program {
  id: string;
  title: string;
  abbreviation: string;
  organiser: string;
  batch: string;
  duration: string;
  mode: string;
  tagline: string;
  collaborators: Collaborator[];
}

// Programmes are supplied by the Bharat Space School team. Never add placeholder programmes here.
export const programs: Program[] = [
  {
    id: "bssti",
    title: "Bharat Space Science & Technology Internship",
    abbreviation: "BSSTI",
    organiser: "Bharat Space School",
    batch: "BSSTI 2027 – Batch 01",
    duration: "3 Months",
    mode: "Online",
    tagline: "Building India's Next Generation of Space Innovators",
    collaborators: [
      { name: "IIT Hyderabad", shortName: "IIT Hyderabad", logo: iithLogo.url, campus: iithCampus.url },
      {
        name: "Indian Institute of Space Science and Technology (IIST), Thiruvananthapuram",
        shortName: "IIST Thiruvananthapuram",
        logo: iistLogo.url,
        campus: iistCampus.url,
      },
    ],
  },
];

export const stats = [
  { value: 4800, suffix: "+", label: "Learners trained" },
  { value: 82, suffix: "%", label: "Internship conversions" },
  { value: 60, suffix: "+", label: "Partner organisations" },
  { value: 6.8, suffix: " LPA", label: "Average starting salary", decimals: 1 },
];

/** logo: null renders the Astrovate Space orbit mark. */
export const partners: { name: string; logo: string | null }[] = [
  { name: "Skyroot Aerospace", logo: skyrootLogo.url },
  { name: "Agnikul Cosmos", logo: agnikulLogo.url },
  { name: "Blue Origin", logo: blueOriginLogo.url },
  { name: "IIRS – ISRO", logo: iirsLogo.url },
  { name: "Astrovate Space", logo: null },
  { name: "OM Space", logo: omSpaceLogo.url },
  { name: "Rocket Lab", logo: rocketLabLogo.url },
  { name: "WSW Organisation", logo: wswLogo.url },
  { name: "Apogee Rockets Space", logo: apogeeLogo.url },
];

export const steps = [
  { title: "Apply", text: "Fill a 10-minute application. No fee, no prior space experience needed." },
  { title: "Assess", text: "Take the free scholarship test on aptitude, maths and logical reasoning." },
  { title: "Learn", text: "Train live with industry mentors through hands-on, project-first modules." },
  { title: "Intern", text: "Work on real missions with Astrovate Space or a partner organisation." },
  { title: "Get Hired", text: "Get placement support till you land a role in India's space economy." },
];

export const testimonials = [
  {
    name: "Ananya Reddy",
    photo: ananyaPhoto,
    from: "B.Tech ECE, Warangal",
    role: "Satellite Systems Intern → Junior AIT Engineer",
    company: "Astrovate Space",
    quote:
      "I came from a tier-3 college with zero space exposure. Six months later I was integrating a CubeSat power board on a real mission. BSS made the impossible feel like a syllabus.",
  },
  {
    name: "Mohammed Faizan",
    photo: faizanPhoto,
    from: "B.Sc Physics, Lucknow",
    role: "Geo-AI Analyst",
    company: "Mangal Geo-AI",
    quote:
      "The training was brutally practical. My capstone on flood mapping from satellite data became the exact thing I was asked about in my interview — and I got the offer.",
  },
  {
    name: "Riya Shah",
    photo: riyaPhoto,
    from: "B.E. Mechanical, Surat",
    role: "Propulsion Test Engineer",
    company: "Kalpa Propulsion",
    quote:
      "Watching our hybrid motor fire on the test stand was the best day of my life. The mentors treated us like colleagues, not students.",
  },
  {
    name: "Karthik Subramanian",
    photo: karthikPhoto,
    from: "MCA, Coimbatore",
    role: "Flight Software Engineer",
    company: "Pushpak Avionics",
    quote:
      "I was a web developer who dreamt of space. BSS gave me embedded C, RTOS and a hardware kit at home. Now my code runs on a flight computer.",
  },
  {
    name: "Tanvi Joshi",
    photo: tanviPhoto,
    from: "B.Tech IT, Pune",
    role: "Mission Operations Analyst",
    company: "Tara Ground Systems",
    quote:
      "The mission-control simulations were intense — anomalies at 2 AM, just like the real thing. On my first day at work, nothing felt new.",
  },
];

export const faqs = [
  {
    q: "Do I need a background in aerospace to apply?",
    a: "No. Most of our learners come from ECE, Mechanical, CS, Physics and even non-engineering streams. Each programme lists its own eligibility, and our foundation weeks bring everyone up to speed.",
  },
  {
    q: "What does the programme cost?",
    a: "Your scholarship test score decides your fee. Top scorers get up to 100% scholarship, and flexible EMI options are available for the rest. There's no fee to apply or take the test.",
  },
  {
    q: "Is the internship guaranteed?",
    a: "Every learner who clears the capstone review is matched with an internship at Astrovate Space or one of our 60+ partner organisations. 82% of interns have converted to full-time roles so far.",
  },
  {
    q: "Can I study while in college or working?",
    a: "Yes. Most tracks run live in the evenings and on weekends. Lab residencies and test-stand sessions are scheduled well in advance so you can plan around exams or work.",
  },
  {
    q: "Who runs Bharat Space School?",
    a: "Bharat Space School is the career academy of the Internship & Talent Development Department at Astrovate Space, built to grow skilled talent for India's fast-growing space economy.",
  },
  {
    q: "When does the next cohort start?",
    a: "The next cohort begins in January 2027. The scholarship test for this cohort is on 13 December 2026, so apply early to secure your slot.",
  },
];

export const alumni = [
  { name: "Ananya Reddy", role: "Junior AIT Engineer", company: "Astrovate Space", track: "Satellites", batch: "2025" },
  { name: "Mohammed Faizan", role: "Geo-AI Analyst", company: "Mangal Geo-AI", track: "Earth observation", batch: "2025" },
  { name: "Riya Shah", role: "Propulsion Test Engineer", company: "Kalpa Propulsion", track: "Propulsion", batch: "2024" },
  { name: "Karthik Subramanian", role: "Flight Software Engineer", company: "Pushpak Avionics", track: "Avionics", batch: "2025" },
  { name: "Tanvi Joshi", role: "Mission Ops Analyst", company: "Tara Ground Systems", track: "Mission ops", batch: "2024" },
  { name: "Harsh Vardhan", role: "RF Systems Engineer", company: "Surya Satcom", track: "Satellites", batch: "2024" },
  { name: "Nikita Paul", role: "Remote Sensing Scientist", company: "Antariksh Data Co.", track: "Earth observation", batch: "2025" },
  { name: "Sahil Thakur", role: "Payload Engineer", company: "Indus Payloads", track: "Payloads", batch: "2025" },
];
