export const PROFILE = {
  name: 'CALEB SAMRAJ D',
  shortName: 'Caleb Samraj',
  role: 'SOFTWARE DEVELOPER',
  subtitle: 'PYTHON & AI-INTEGRATED APPLICATIONS · DATA ANALYTICS & AUTOMATION',
  heroHeadline: ['BUILDING INTELLIGENT', 'DIGITAL EXPERIENCES.'],
  heroDescription:
    'Software Developer crafting web applications, AI-powered solutions, and intelligent automation systems.',
  location: 'Chennai, India',
  email: 'calebsamraj0@gmail.com',
  phone: '6380193738',
  linkedin: 'https://www.linkedin.com/in/caleb-samraj-d',
  github: 'https://github.com/CalebSamraj14',
  portraitPrimary: '/assets/profile-pic.png',
  portraitEditorial: '/assets/editorial-portrait.png',
  aboutParagraphs: [
    'I am a final-year Electronics and Communication Engineering student with practical software development internship experience at Larsen & Toubro (L&T).',
    'I have worked on web application development, Python-based services, AI-powered features, SQL databases, Supabase authentication, and business process automation using Microsoft Power Platform.',
    'I enjoy building practical technology solutions that combine software engineering, artificial intelligence, and data-driven problem-solving.',
  ],
};

export const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'education', label: 'EDUCATION' },
  { id: 'contact', label: 'CONTACT' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'PROGRAMMING',
    accent: 'from-blue-500 to-cyan-400',
    skills: ['Python', 'C', 'JavaScript', 'SQL', 'HTML5', 'CSS'],
  },
  {
    id: 'data-analytics',
    title: 'DATA ANALYTICS',
    accent: 'from-violet-500 to-fuchsia-400',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Microsoft Excel', 'Data Cleaning', 'Data Visualization'],
  },
  {
    id: 'ai-automation',
    title: 'AI & AUTOMATION',
    accent: 'from-blue-500 to-violet-500',
    skills: [
      'AI API Integration',
      'AI Automation Bots',
      'Prompt Engineering',
      'Generative AI',
      'Power Apps',
      'Power Automate',
    ],
  },
  {
    id: 'database-backend',
    title: 'DATABASE & BACKEND',
    accent: 'from-emerald-400 to-cyan-500',
    skills: ['Supabase', 'SQL', 'REST APIs', 'Authentication', 'CRUD Operations'],
  },
  {
    id: 'embedded-iot',
    title: 'EMBEDDED SYSTEMS & IoT',
    accent: 'from-amber-400 to-orange-500',
    skills: ['Arduino', 'Embedded C', 'Sensor Interfacing', 'Verilog', 'VHDL'],
  },
  {
    id: 'tools-networking',
    title: 'TOOLS & NETWORKING',
    accent: 'from-indigo-400 to-blue-500',
    skills: ['Git', 'GitHub', 'Linux', 'Windows', 'Networking Fundamentals'],
  },
];

export const EXPERIENCE = [
  {
    company: 'LARSEN & TOUBRO (L&T)',
    role: 'Software Developer Intern',
    year: '2025',
    department: 'Information System Department · Water & Effluent Treatment',
    location: 'Chennai, India',
    certificateUrl: '/assets/LT-Internship-Certificate.pdf',
    responsibilities: [
      'Developed web application features using HTML, CSS, and JavaScript, backed by Python services.',
      'Integrated Supabase for user authentication and SQL database CRUD operations.',
      'Built AI-powered application features in Python using AI APIs.',
      'Developed business applications using Microsoft Power Apps.',
      'Automated workflows using Power Automate.',
      'Built dashboards, reports, and search/filter features.',
      'Debugged and tested application features while collaborating with mentors and team members.',
    ],
  },
];

export const PROJECTS = [
  {
    id: '01',
    title: 'AI-POWERED IT INCIDENT MANAGEMENT SYSTEM',
    category: 'FULL-STACK · AI · AUTOMATION',
    technologies: ['Python', 'Power Apps', 'SQL', 'Supabase', 'JavaScript'],
    description:
      'An end-to-end IT incident tracking system with dashboards for logging, monitoring, and managing incidents.',
    features: [
      'Authentication',
      'Incident tracking',
      'Search and filtering',
      'Automated incident status updates',
      'AI-assisted incident classification and monitoring',
    ],
    visualType: 'incident-system',
  },
  {
    id: '02',
    title: 'IoT-BASED WEATHER MONITORING SYSTEM',
    category: 'EMBEDDED SYSTEMS · IoT · TELEMETRY',
    technologies: ['Arduino', 'Embedded C', 'Temperature Sensors', 'Humidity Sensors', 'IoT'],
    description:
      'A real-time weather monitoring system using Arduino and environmental sensors.',
    features: [
      'Temperature monitoring',
      'Humidity monitoring',
      'Real-time sensor readings',
      'Embedded C programming',
      'Mobile and web companion application',
      'Real-time data transmission',
    ],
    visualType: 'weather-iot',
  },
  {
    id: '03',
    title: 'LFSR-BASED PSEUDO-RANDOM SEQUENCE GENERATOR',
    category: 'VLSI · DIGITAL LOGIC · HARDWARE',
    technologies: ['Verilog', 'VHDL', 'Digital Logic Design', 'FPGA / Simulation Tools'],
    description:
      'Designed and simulated a Linear Feedback Shift Register to generate pseudo-random binary sequences.',
    features: [
      'Digital logic implementation',
      'Feedback polynomial selection',
      'Sequence generation',
      'Simulation and verification',
      'Sequence periodicity analysis',
    ],
    visualType: 'lfsr-logic',
    certificateUrl: '/assets/ICASET-2026-Certificate.pdf',
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Engineering — Electronics and Communication Engineering',
    institution: 'Saveetha Engineering College, Tamil Nadu',
    period: 'Expected Graduation: 2026',
    score: 'CGPA: 7.45 / 10',
    highlight: 'Final-Year Engineering Student',
  },
  {
    degree: 'Higher Secondary (Computer Science)',
    institution: 'Bharathidhasanar Matriculation Hr. Sec. School',
    period: '2022',
    score: '80%',
    highlight: 'Computer Science Stream',
  },
  {
    degree: 'Secondary School',
    institution: 'Bharathidhasanar Matriculation Hr. Sec. School',
    period: '2021',
    score: '98%',
    highlight: 'Academic Distinction',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'NPTEL Certification – Internet of Things',
    issuer: 'NPTEL',
    status: 'Completed',
  },
  {
    title: 'NPTEL Certification – Cloud Computing',
    issuer: 'NPTEL · IIT Kharagpur (Jul–Oct 2023)',
    status: 'Completed',
    pdf: '/assets/Cloud-Computing.pdf',
  },
  {
    title: 'ICASET-2026 Paper Presentation – Low-Power LFSR',
    issuer: 'IFERP Academy · 5th International Conference',
    status: 'Completed',
    pdf: '/assets/ICASET-2026-Certificate.pdf',
  },
  {
    title: 'Data Analytics with Data Science',
    issuer: 'TechVedhu Academy',
    status: 'In Progress',
  },
  {
    title: 'VLSI for Beginners',
    issuer: 'NIELIT Calicut',
    status: 'Completed',
    image: '/assets/vlsi-cert.jpg',
  },
];
