import { Satellite, BrainCircuit, Flame, Radar, Cpu, Telescope, type LucideIcon } from "lucide-react";

export const WHATSAPP_NUMBER = "919876543210";
export const SCHOLARSHIP_TEST_DATE = "Sunday, 13 December 2026";
export const NEXT_COHORT = "January 2027";

export type Domain = "Engineering" | "Data & AI" | "Operations";
export type Level = "Beginner" | "Intermediate";

export interface Program {
  id: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  domain: Domain;
  level: Level;
  duration: string;
  format: string;
  eligibility: string;
  stipend: string;
  modules: string[];
  projects: string[];
  mentors: { name: string; role: string }[];
}

export const programs: Program[] = [
  {
    id: "satellite-systems",
    title: "Satellite Systems Engineering",
    tagline: "Design, build and test a CubeSat from subsystem to orbit-ready.",
    icon: Satellite,
    domain: "Engineering",
    level: "Intermediate",
    duration: "24 weeks",
    format: "Live online + 2-week lab residency",
    eligibility: "B.Tech / B.E. (any year) or Diploma in ECE, EEE, Mech, Aero",
    stipend: "Up to ₹25,000/month internship stipend",
    modules: [
      "Orbital mechanics & mission design",
      "Power, thermal and structural subsystems",
      "Attitude determination & control",
      "Satellite communication links",
      "Assembly, integration & testing (AIT)",
    ],
    projects: ["1U CubeSat power board", "ADCS simulation in Python", "Link-budget calculator"],
    mentors: [
      { name: "Dr. Kavitha Raman", role: "Ex-Systems Lead, small-sat programme" },
      { name: "Arjun Mehta", role: "AIT Engineer, Astrovate Space" },
    ],
  },
  {
    id: "space-data-ai",
    title: "Space Data & AI",
    tagline: "Turn satellite imagery into insight for agriculture, climate and defence.",
    icon: BrainCircuit,
    domain: "Data & AI",
    level: "Beginner",
    duration: "20 weeks",
    format: "Live online, weekend-friendly",
    eligibility: "Graduates or final-year students from any stream with basic maths",
    stipend: "Up to ₹20,000/month internship stipend",
    modules: [
      "Python & geospatial fundamentals",
      "Remote sensing & multispectral imagery",
      "Machine learning for Earth observation",
      "Deep learning: segmentation & detection",
      "Deploying geo-AI pipelines",
    ],
    projects: ["Crop-health index for Punjab", "Flood mapping from SAR data", "Ship detection model"],
    mentors: [
      { name: "Sneha Iyer", role: "Lead Data Scientist, Astrovate Space" },
      { name: "Rohit Bansal", role: "Geo-AI Researcher" },
    ],
  },
  {
    id: "rocket-propulsion",
    title: "Rocket Propulsion Fundamentals",
    tagline: "From thermodynamics to a static-fire test — understand what makes rockets fly.",
    icon: Flame,
    domain: "Engineering",
    level: "Intermediate",
    duration: "22 weeks",
    format: "Live online + test-stand weekends",
    eligibility: "B.Tech / B.E. in Mechanical, Aerospace or Chemical (2nd year onwards)",
    stipend: "Up to ₹25,000/month internship stipend",
    modules: [
      "Thermodynamics & compressible flow",
      "Solid, liquid & hybrid propulsion",
      "Nozzle design & CFD basics",
      "Propellant chemistry & safety",
      "Test-stand instrumentation",
    ],
    projects: ["Nozzle contour optimiser", "Hybrid motor static fire", "Thrust data acquisition rig"],
    mentors: [
      { name: "Vikram Nair", role: "Propulsion Engineer, launch-vehicle startup" },
      { name: "Dr. Farah Siddiqui", role: "Combustion Scientist" },
    ],
  },
  {
    id: "mission-operations",
    title: "Space Mission Operations",
    tagline: "Run the console: telemetry, tracking and command for live missions.",
    icon: Radar,
    domain: "Operations",
    level: "Beginner",
    duration: "16 weeks",
    format: "Live online + mission-control simulations",
    eligibility: "Graduates in Science, Engineering or IT; final-year students welcome",
    stipend: "Up to ₹18,000/month internship stipend",
    modules: [
      "Ground segment architecture",
      "Telemetry, tracking & command (TT&C)",
      "Orbit determination & pass planning",
      "Anomaly response & mission logs",
      "Space situational awareness",
    ],
    projects: ["Pass-planner dashboard", "Telemetry anomaly detector", "Simulated launch-day ops"],
    mentors: [
      { name: "Priya Deshpande", role: "Mission Ops Manager, Astrovate Space" },
      { name: "Karan Gill", role: "Ground Station Engineer" },
    ],
  },
  {
    id: "flight-software",
    title: "Embedded Avionics & Flight Software",
    tagline: "Write the code that keeps spacecraft alive — reliable, real-time, radiation-aware.",
    icon: Cpu,
    domain: "Engineering",
    level: "Intermediate",
    duration: "20 weeks",
    format: "Live online + hardware kit shipped home",
    eligibility: "B.Tech / MCA / B.Sc CS with C programming basics",
    stipend: "Up to ₹22,000/month internship stipend",
    modules: [
      "Embedded C & RTOS",
      "On-board computer architecture",
      "Communication protocols (CAN, SPI, I²C)",
      "Fault-tolerant software design",
      "Hardware-in-the-loop testing",
    ],
    projects: ["Flight computer firmware", "Sensor fusion module", "HIL test bench"],
    mentors: [
      { name: "Aditya Rao", role: "Avionics Lead, Astrovate Space" },
      { name: "Meera Krishnan", role: "Embedded Systems Architect" },
    ],
  },
  {
    id: "space-astronomy-tech",
    title: "Space Science & Payload Instruments",
    tagline: "Build the instruments that let satellites see, sense and discover.",
    icon: Telescope,
    domain: "Data & AI",
    level: "Beginner",
    duration: "18 weeks",
    format: "Live online, weekend-friendly",
    eligibility: "B.Sc / M.Sc Physics, or engineering students from any branch",
    stipend: "Up to ₹18,000/month internship stipend",
    modules: [
      "Space environment & physics",
      "Optical & infrared sensors",
      "Payload calibration",
      "Scientific data processing",
      "Mission science planning",
    ],
    projects: ["Star-tracker prototype", "Spectrometer data pipeline", "Payload calibration report"],
    mentors: [
      { name: "Dr. Anand Kulkarni", role: "Astrophysicist & Payload Scientist" },
      { name: "Ishita Bose", role: "Instrument Engineer" },
    ],
  },
];

export const stats = [
  { value: 4800, suffix: "+", label: "Learners trained" },
  { value: 82, suffix: "%", label: "Internship conversions" },
  { value: 60, suffix: "+", label: "Partner organisations" },
  { value: 6.8, suffix: " LPA", label: "Average starting salary", decimals: 1 },
];

export const partners = [
  "Astrovate Space",
  "Vyom Dynamics",
  "Orbitra Labs",
  "Antariksh Data Co.",
  "Nakshatra Aero",
  "Deccan Orbital",
  "Pushpak Avionics",
  "Tara Ground Systems",
  "Surya Satcom",
  "Indus Payloads",
  "Kalpa Propulsion",
  "Mangal Geo-AI",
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
    from: "B.Tech ECE, Warangal",
    role: "Satellite Systems Intern → Junior AIT Engineer",
    company: "Astrovate Space",
    quote:
      "I came from a tier-3 college with zero space exposure. Six months later I was integrating a CubeSat power board on a real mission. BSS made the impossible feel like a syllabus.",
  },
  {
    name: "Mohammed Faizan",
    from: "B.Sc Physics, Lucknow",
    role: "Geo-AI Analyst",
    company: "Mangal Geo-AI",
    quote:
      "The Space Data & AI track was brutally practical. My capstone on flood mapping became the exact thing I was asked about in my interview — and I got the offer.",
  },
  {
    name: "Riya Shah",
    from: "B.E. Mechanical, Surat",
    role: "Propulsion Test Engineer",
    company: "Kalpa Propulsion",
    quote:
      "Watching our hybrid motor fire on the test stand was the best day of my life. The mentors treated us like colleagues, not students.",
  },
  {
    name: "Karthik Subramanian",
    from: "MCA, Coimbatore",
    role: "Flight Software Engineer",
    company: "Pushpak Avionics",
    quote:
      "I was a web developer who dreamt of space. BSS gave me embedded C, RTOS and a hardware kit at home. Now my code runs on a flight computer.",
  },
  {
    name: "Tanvi Joshi",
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
    a: "No. Most of our learners come from ECE, Mechanical, CS, Physics and even non-engineering streams. Each track lists its own eligibility, and our foundation weeks bring everyone up to speed.",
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
  { name: "Ananya Reddy", role: "Junior AIT Engineer", company: "Astrovate Space", track: "Satellite Systems", batch: "2025" },
  { name: "Mohammed Faizan", role: "Geo-AI Analyst", company: "Mangal Geo-AI", track: "Space Data & AI", batch: "2025" },
  { name: "Riya Shah", role: "Propulsion Test Engineer", company: "Kalpa Propulsion", track: "Rocket Propulsion", batch: "2024" },
  { name: "Karthik Subramanian", role: "Flight Software Engineer", company: "Pushpak Avionics", track: "Flight Software", batch: "2025" },
  { name: "Tanvi Joshi", role: "Mission Ops Analyst", company: "Tara Ground Systems", track: "Mission Operations", batch: "2024" },
  { name: "Harsh Vardhan", role: "RF Systems Engineer", company: "Surya Satcom", track: "Satellite Systems", batch: "2024" },
  { name: "Nikita Paul", role: "Remote Sensing Scientist", company: "Antariksh Data Co.", track: "Space Data & AI", batch: "2025" },
  { name: "Sahil Thakur", role: "Payload Engineer", company: "Indus Payloads", track: "Payload Instruments", batch: "2025" },
];
