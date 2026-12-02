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
import frameSolar from "@/assets/updates/mission-frame-24.jpg.asset.json";
import frameOrbits from "@/assets/updates/mission-frame-14.jpg.asset.json";

export const WHATSAPP_LINK = "https://chat.whatsapp.com/HeTX4ovgntt9nWVGzsN2RK";
export const SITE_RELOCATION = {
  active: true,
  url: "https://sites.google.com/view/bharatspaceschool/home",
  title: "Our website has moved",
  message: "Due to technical issues, this website has been discontinued. Bharat Space School has moved to a new official website. Please visit our updated website for programme information, registration and further announcements.",
};
export const CONTACT = {
  phones: [
    { display: "076080 14215", tel: "+917608014215" },
    { display: "063728 22927", tel: "+916372822927" },
  ],
  email: "admissionbharatspaceschool@gmail.com",
};
/** BSSTI has no scholarship test — registration is a fixed one-time fee. */
export const REGISTRATION_OPENS = "1 December 2026";
export const CLASSES_START = "1 February 2027";
export const REGISTRATION_FEE = "₹1,770 (incl. 18% GST)";
export const NEXT_COHORT = "BSSTI 2027 – Batch 01";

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

/** Auto-sliding banner at the top of the home hero. All slides are about BSSTI. */
export const bsstiSlides: {
  id: string;
  tag: string;
  title: string;
  text: string;
  chips: string[];
  image: string;
  logos?: { name: string; src: string }[];
  cta: string;
}[] = [
  {
    id: "registration",
    tag: "BSSTI 2027 · Batch 01",
    title: "Registration is now open",
    text: "Bharat Space Science & Technology Internship — building India's next generation of space innovators.",
    chips: ["Open now", "₹1,770 incl. GST", "Online"],
    image: frameSolar.url,
    cta: "Explore Now",
  },
  {
    id: "collaboration",
    tag: "Educational collaboration",
    title: "With IIT Hyderabad & IIST Thiruvananthapuram",
    text: "BSSTI is offered in educational collaboration with two of India's leading science and technology institutes.",
    chips: ["IIT Hyderabad", "IIST Thiruvananthapuram"],
    image: iithCampus.url,
    logos: [
      { name: "IIT Hyderabad", src: iithLogo.url },
      { name: "IIST Thiruvananthapuram", src: iistLogo.url },
    ],
    cta: "Learn More",
  },
  {
    id: "classes",
    tag: "BSSTI 2027 · Classes begin",
    title: "Live online classes from 1 February 2027",
    text: "Weekly sessions every Thursday, Saturday and Sunday — common foundation modules, your specialisation track and a capstone project.",
    chips: ["3 Months", "Thu · Sat · Sun", "Capstone project"],
    image: frameOrbits.url,
    cta: "View Curriculum",
  },
  {
    id: "tracks",
    tag: "BSSTI 2027 · Six tracks",
    title: "A track for every background",
    text: "Class 12 Science, BSc/MSc, BCA/MCA, BCom, BTech/BE and MTech/ME — learn space science and technology through your own discipline.",
    chips: ["Tracks A–F", "Discipline-based", "Completion certificate"],
    image: iistCampus.url,
    cta: "Explore Tracks",
  },
];

export const admissionHighlights = [
  { title: "3-month online programme", text: "Structured live learning from February–April 2027", image: iithCampus.url },
  { title: "Six academic pathways", text: "A curriculum matched to your educational background", image: frameOrbits.url },
  { title: "Guided capstone project", text: "Build and present work in your chosen specialisation", image: frameSolar.url },
  { title: "Weekly live learning", text: "Thursday, Saturday and Sunday sessions", image: iistCampus.url },
];

export const admissionProcess = [
  { title: "Submit Your Application", text: "Share your personal, education and programme details" },
  { title: "Upload Your Marksheets", text: "Class 10 and Class 12 marksheets are required as PDFs" },
  { title: "Secure Your Seat", text: "Pay ₹1,500 + ₹270 GST and submit your payment reference" },
];

export const placementMetrics = {
  supportPercent: 100,
  averagePackageLpa: 8.5,
  highestPackageLpa: 82,
};

export const placementSummary = `${placementMetrics.supportPercent}% placement support. Average package ${placementMetrics.averagePackageLpa} LPA. Highest package ${placementMetrics.highestPackageLpa} LPA.`;

export const stats = [
  { value: 4800, suffix: "+", label: "Learners trained" },
  { value: placementMetrics.supportPercent, suffix: "%", label: "Placement support" },
  { value: 60, suffix: "+", label: "Partner organisations" },
  { value: placementMetrics.averagePackageLpa, suffix: " LPA", label: "Average package", decimals: 1 },
  { value: placementMetrics.highestPackageLpa, suffix: " LPA", label: "Highest package" },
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
  { title: "Apply", text: "Fill a 10-minute application. No prior space experience needed." },
  { title: "Register", text: "Pay ₹1,500 + ₹270 GST (₹1,770 total) — registration is open now." },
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
    a: "BSSTI registration costs ₹1,500 + 18% GST (₹270), for a one-time total of ₹1,770. No stipend is offered. The refund and cancellation policy will be shared before payment.",
  },
  {
    q: "Is the internship guaranteed?",
    a: `Every learner who clears the capstone review is matched with an internship at Astrovate Space or one of our 60+ partner organisations. We provide ${placementMetrics.supportPercent}% placement support; this is not a guarantee of employment.`,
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
    a: "BSSTI 2027 – Batch 01: registration is open now and classes start on 1 February 2027.",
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

/** Full BSSTI 2027 programme details (shown on /bssti). Source: user-supplied brochure. */
export const bsstiDetails = {
  motto: "Learn. Research. Innovate. Explore.",
  edition: "Batch 01 | 2027 Edition | Three-Month Educational Internship Programme",
  about: [
    "The Bharat Space Science & Technology Internship (BSSTI) is a structured, three-month online educational internship programme designed to introduce students to the rapidly evolving fields of space science, aerospace engineering, satellite technology, astronomy, artificial intelligence, robotics, research and innovation.",
    "Organised by Bharat Space School, BSSTI aims to help students develop foundational knowledge, practical skills, research awareness and project-development experience relevant to India's growing space and technology ecosystem.",
    "The programme brings together students from different academic backgrounds through a common foundation curriculum and specialised learning pathways.",
    "Through technical sessions, guided assignments, quizzes, practical activities and a final capstone project, participants will have the opportunity to connect academic concepts with real-world space and technology applications.",
  ],
  objectives: [
    "Introduce students to space science and the Indian space ecosystem.",
    "Develop Python programming and scientific computing skills.",
    "Build awareness of satellite systems, astronomy and aerospace technologies.",
    "Encourage interdisciplinary learning and research-oriented thinking.",
    "Introduce students to AI, machine learning, robotics and space-data applications.",
    "Develop technical documentation, presentation and teamwork skills.",
    "Help students build a project portfolio for future academic and professional opportunities.",
  ],
  highlights: [
    "Three-month structured learning programme.",
    "Online learning format.",
    "Common foundation curriculum for all participants.",
    "Six academic pathways based on educational background.",
    "Python programming and scientific computing.",
    "Weekly quizzes, assignments and practical activities.",
    "Guided project development and capstone presentation.",
    "Performance-based assessment.",
    "Certificate eligibility based on programme completion requirements.",
    "Career-readiness and portfolio-development guidance for eligible participants.",
  ],
  schedule: [
    ["Programme", "BSSTI 2027 – Batch 01"],
    ["Registration", "Open now"],
    ["Classes Commence", "1 February 2027"],
    ["Duration", "3 Months"],
    ["Learning Period", "February–April 2027"],
    ["Mode", "Online"],
    ["Registration Fee", "₹1,500 + ₹270 GST = ₹1,770 (one-time)"],
    ["Stipend", "No stipend is offered"],
    ["Organiser", "Bharat Space School"],
  ] as [string, string][],
  weekly: [
    ["Thursday", "Practice, revision, quizzes and doubt-clearing activities."],
    ["Saturday", "Main technical learning sessions and expert-led instruction, subject to faculty availability."],
    ["Sunday", "Practical activities, assignments and project development."],
  ] as [string, string][],
  eligibility: [
    { cat: "Category A – Class 12 Science", items: ["Physics, Chemistry and Mathematics (PCM)", "Physics, Chemistry and Biology (PCB)", "Physics, Chemistry, Mathematics and Biology (PCMB)"] },
    { cat: "Category B – BSc / MSc", items: ["Physics", "Mathematics", "Chemistry", "Statistics", "Computer Science", "Electronics", "Astronomy and related scientific disciplines"] },
    { cat: "Category C – BCA / MCA", items: ["Computer programming", "Software development", "Artificial intelligence", "Machine learning", "Data science", "Space software applications"] },
    { cat: "Category D – BCom", items: ["Space business and entrepreneurship", "Financial management", "Space-sector economics", "Commercial satellite applications", "Business analytics and project management"] },
    { cat: "Category E – BTech / BE", items: ["Aerospace and Aeronautical", "Mechanical", "Civil", "Electrical", "Electronics and Communication", "Computer Science", "Information Technology", "Robotics and Automation", "Chemical", "Biotechnology", "Biomedical", "Instrumentation", "Metallurgical and Materials", "Production", "Mining", "Environmental"] },
    { cat: "Category F – MTech / ME", items: ["Postgraduate engineering students from aerospace, mechanical, civil, electrical, electronics, computer science, AI, robotics, instrumentation, materials and related disciplines."] },
  ],
  eligibilityNote: "Applicants should select the academic pathway that best matches their current qualification and subject background. Admission and pathway allocation are subject to programme requirements.",
  foundation: [
    { code: "CF-01", title: "Python Programming & Scientific Computing", items: ["Introduction to Python", "Variables, data types and operators", "Conditional statements and loops", "Functions and data structures", "Object-oriented programming fundamentals", "NumPy and Pandas", "Data visualisation using Matplotlib", "Scientific data analysis", "Mini practical assignment"] },
    { code: "CF-02", title: "Introduction to Space Science & the Indian Space Ecosystem", items: ["Fundamentals of space science", "Overview of the global space industry", "Introduction to India's space ecosystem", "Space missions and applications", "Emerging opportunities in the space sector"] },
    { code: "CF-03", title: "Astronomy & Space Environment", items: ["Solar system and celestial objects", "Stars, galaxies and the universe", "Basic observational astronomy", "Space environment", "Introduction to astrophysical data"] },
    { code: "CF-04", title: "Satellite & Space-System Fundamentals", items: ["Introduction to satellites", "Satellite subsystems", "Communication and navigation applications", "Earth observation", "Introduction to launch vehicles and spacecraft systems"] },
    { code: "CF-05", title: "Research Skills, Innovation & Project Practice", items: ["Research methodology", "Technical documentation", "Literature review fundamentals", "Problem identification", "Project planning", "Scientific communication and presentations"] },
  ],
  tracks: [
    { name: "Track A – Class 12 Science", items: ["Physics foundations for space science", "Mathematics for space applications", "Astronomy and observational science", "Introduction to launch vehicles and spaceflight concepts", "Space biology and astrobiology", "Earth observation applications", "Python-based scientific exploration", "Research and capstone project"] },
    { name: "Track B – BSc / MSc", items: ["Physics: Mechanics, gravitation, orbital dynamics and astrophysics", "Mathematics: Calculus, linear algebra, differential equations and numerical methods", "Chemistry: Aerospace materials, polymers, composites and spectroscopy", "Computer Science: Algorithms, scientific computing and AI/ML applications", "Electronics: Sensors, instrumentation, signal processing and telemetry concepts", "Statistics: Probability, regression, time-series analysis and scientific modelling", "Astronomy: Celestial mechanics, astronomical observation and data analysis", "Research-oriented capstone project"] },
    { name: "Track C – BCA / MCA", items: ["Programming and software development", "Algorithms and object-oriented programming", "Git, testing and software engineering", "Scientific and data computing", "Space-data applications and GIS fundamentals", "Artificial intelligence and machine learning", "Computer vision", "Web applications and APIs", "Space software case studies", "Software-based capstone project"] },
    { name: "Track D – BCom", items: ["Introduction to the global space economy", "Space-sector business models", "Space entrepreneurship and innovation", "Financial management and accounting fundamentals", "Project finance and cost analysis", "Market research and business strategy", "Commercial satellite-data applications", "Business analytics and Python fundamentals", "Space-business plan capstone project"] },
    { name: "Track E – BTech / BE", items: ["Aerospace: Flight mechanics, aerodynamics and spacecraft systems", "Mechanical: Thermodynamics, heat transfer, CAD and materials", "Civil: Structural engineering, infrastructure and remote sensing", "Electrical: Power systems and spacecraft power fundamentals", "ECE: Satellite communication, RF fundamentals and signal processing", "CSE: Programming, AI/ML, computer vision and satellite data", "IT: Software engineering, databases, cloud and geospatial applications", "Robotics: Sensors, control systems and autonomous navigation concepts", "Chemical: Materials, thermodynamics and process modelling", "Biotechnology: Astrobiology and space biotechnology", "Biomedical: Biomedical sensors and physiological monitoring concepts", "Instrumentation: Sensors, telemetry and data acquisition", "Metallurgical: Alloys, composites and material characterisation", "Production: CAD/CAM, manufacturing and quality engineering", "Mining: Planetary geology and remote-sensing applications", "Environmental: Earth observation, atmospheric science and climate data", "Discipline-specific engineering project"] },
    { name: "Track F – MTech / ME", items: ["Advanced flight dynamics and spacecraft analysis", "Computational fluid dynamics methodology", "Finite element analysis and structural modelling", "Advanced thermal and materials modelling", "Spacecraft power systems", "Advanced signal processing and satellite communications", "Deep learning and geospatial AI", "Robotics, sensor fusion and navigation simulation", "Space biotechnology and biomedical monitoring", "Advanced instrumentation and telemetry", "Research methodology and technical project development", "Specialised research or engineering capstone project"] },
  ],
  projects: ["Astronomy and solar-system data explorer", "Scientific data analysis using Python", "Satellite-data visualisation", "Space-data dashboard development", "AI-based astronomy image classification", "Rover navigation simulation", "Space-sector business feasibility study", "Engineering design and simulation project", "Research-based technical presentation"],
  projectsNote: "Each participant will prepare project documentation and present their work during the final evaluation. Projects are educational and simulation-based unless a separately approved practical facility or activity is provided.",
  assessment: [["Python Practical", 10], ["Weekly Quizzes", 10], ["Thursday Practice & Revision", 10], ["Specialisation Assignments", 20], ["Specialisation Project", 30], ["Final Examination / Presentation", 20]] as [string, number][],
  assessmentNote: "The programme score will be converted to a 10-point scale for internal performance classification. Attendance will be tracked separately.",
  completion: ["Minimum 75% attendance.", "Completion of required assignments.", "Participation in assessments and practical activities.", "Submission of the final capstone project.", "Completion of the final evaluation or presentation."],
  completionNote: "Certificates will be issued only to participants who fulfil the published completion requirements. The certificate represents completion of the Bharat Space School educational programme. It should not be represented as an IIT, IIST or ISRO qualification unless a specific written authorisation establishes that arrangement.",
  pathways: [
    { name: "Career-Readiness Pathway", criteria: ["At least 85% attendance", "Programme score of 8.0/10 or above", "Completion of required assignments and the capstone project"], body: "Eligible for consideration for the ASTROVATE career-readiness and placement-support pathway: CV and resume development, technical portfolio preparation, interview preparation, career guidance, information about relevant opportunities, and referrals when suitable openings are available.", note: "This is placement support, not a guarantee of employment, selection or placement with any organisation." },
    { name: "Advanced Academic Opportunity Pathway", criteria: ["At least 85% attendance", "Programme score of 9.0/10 or above", "Completion of all programme requirements"], body: "May be considered for priority guidance regarding relevant external research and internship opportunities, including opportunities for which IIRS or other institutions may invite applications. External opportunities remain subject to the institution's eligibility criteria, application process, availability and independent selection.", note: "No IIRS, ISRO or other external internship or selection is guaranteed." },
  ],
  collaboration: [
    "Bharat Space School is developing its educational and academic engagement with institutions in the Indian space and technology ecosystem.",
    "The programme's institutional collaboration information, including any association with IIT Hyderabad and Indian Institute of Space Science and Technology (IIST), Thiruvananthapuram, will be communicated strictly within the scope of the relevant written agreements and approved activities.",
    "Participation in BSSTI does not automatically constitute admission to, certification by, or an internship at IIT Hyderabad, IIST, IIRS or ISRO.",
  ],
  fee: ["The programme does not offer a stipend.", "The registration fee does not guarantee an external internship or job.", "Any additional charges, if applicable, must be disclosed before registration.", "The refund and cancellation policy will be provided before payment.", "Registration is subject to verification and acceptance by the programme organisers."],
  why: ["Structured foundational learning", "Academic specialisation", "Python and scientific computing exposure", "Research and project-development experience", "Technical documentation and presentation practice", "Awareness of career opportunities in the space sector", "A foundation for further academic exploration"],
  important: [
    "BSSTI is an educational programme organised by Bharat Space School.",
    "The programme is not a degree or university-equivalent qualification.",
    "It does not guarantee employment, placement, stipend or external institutional selection.",
    "External internships are governed by the respective institutions' independent eligibility and selection procedures.",
    "Institutional names and logos may be used only with the relevant permissions.",
    "The detailed timetable, faculty information, project guidelines and programme policies will be communicated through official programme channels.",
    "Participants should review all programme terms, fee and refund information before completing registration.",
  ],
};
