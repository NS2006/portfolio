import { Project, Experience, Achievement } from "@/types";
import { FaTrophy, FaStar, FaGlobeAmericas, FaUserGraduate, FaMedal, FaChartBar } from "react-icons/fa";

export const PERSONAL_INFO = {
  name: "Niko Sutiono",
  nickname: "Niko",
  role: "Computer Science Student", 
  university: "BINUS University",
  bio: `Currently a 6th-semester Computer Science student at BINUS University with a 3.95 GPA and an exchange student at Korea University. I am a builder at heart who loves developing applications and finding new experiences. While I have a keen interest in AI, my drive comes from creating software that solves problems and exploring what the world has to offer.

  Beyond technical development, I am deeply involved in student organizations, having organized numerous events within HIMTI and KMBD organizations. My dedication to the academic community led me to serve as a Lab Assistant, where I was honored as the Best Performing Part-Time Lab Assistant Odd Semester 2025/2026. I also joined the Mentor Scholarship program at BINUS University to support peers in their academic journey.`,
  profilePics: [
    "/profile/profile_1.jpg",
    "/profile/profile_2.jpg",
  ],
  email: "nikosutiono11@gmail.com",
  github: "https://github.com/NS2006",
  instagram: "https://instagram.com/niko_sutiono",
  phone: "+62 82124622607",
  
  statusLabel: "Currently", 
  location: "Seoul, South Korea (Exchange @ Korea University)",
};

export const PROJECTS: Project[] = [
  {
    title: "AndRPaid",
    description: "A centralized research management ecosystem designed to bridge the gap between lecturers and universities, streamlining the lifecycle from literature review to publication.",
    techStack: ["Laravel", "Bootstrap", "MySQL", "KaTeX"],
    githubUrl: "https://github.com/NS2006/andrpaid",
    mainImage: "/projects/andrpaid/andrpaid_1.png",
    gallery: [
      "/projects/andrpaid/andrpaid_2.png",
      "/projects/andrpaid/andrpaid_3.png",
      "/projects/andrpaid/andrpaid_4.png",
      "/projects/andrpaid/andrpaid_5.png",
      "/projects/andrpaid/andrpaid_6.png",
      "/projects/andrpaid/andrpaid_7.png",
      "/projects/andrpaid/andrpaid_8.png",
      "/projects/andrpaid/andrpaid_9.png",
      "/projects/andrpaid/andrpaid_10.png",
      "/projects/andrpaid/andrpaid_11.png",
      "/projects/andrpaid/andrpaid_12.png",
      "/projects/andrpaid/andrpaid_13.png",
    ]
  },
  {
    title: "Cognira",
    description: "A real-time, 3D asymmetric competitive educational game built for the web. Leverages Three.js for immersive environments and WebSockets for instant multiplayer synchronization, gamifying cognitive development through high-speed races.",
    techStack: ["Three.js", "WebSockets", "Node.js", "JavaScript"],
    githubUrl: "https://github.com/NS2006/cognira",
    mainImage: "/projects/cognira/cognira_1.png",
    gallery: [
      "/projects/cognira/cognira_2.png",
      "/projects/cognira/cognira_3.png",
      "/projects/cognira/cognira_4.png",
      "/projects/cognira/cognira_5.png",
      "/projects/cognira/cognira_6.png",
      "/projects/cognira/cognira_7.png",
      "/projects/cognira/cognira_8.png",
      "/projects/cognira/cognira_9.png",
      "/projects/cognira/cognira_10.png",
    ]
  },
  {
    title: "Univology",
    description: "A gamified Learning Management System (LMS) featuring a unique grade-boosting mechanism, automated academic reporting, and comprehensive student-lecturer interaction modules.",
    techStack: ["Laravel", "MySQL", "Tailwind", "PHP"],
    githubUrl: "https://github.com/NS2006/univology",
    mainImage: "/projects/univology/univology_1.png",
    gallery: [
      "/projects/univology/univology_2.png",
      "/projects/univology/univology_3.png",
      "/projects/univology/univology_4.png",
      "/projects/univology/univology_5.png",
      "/projects/univology/univology_6.png",
      "/projects/univology/univology_7.png",
      "/projects/univology/univology_8.png",
      "/projects/univology/univology_9.png",
      "/projects/univology/univology_10.png",
      "/projects/univology/univology_11.png",
      "/projects/univology/univology_12.png",
      "/projects/univology/univology_13.png",
    ]
  },
  // {
  //   title: "QuizOn!",
  //   description: "A modular Flutter mobile application featuring Firebase authentication, real-time leaderboard synchronization, and a scalable architecture for competitive quiz gameplay.",
  //   techStack: ["Flutter", "Firebase", "Dart"],
  //   githubUrl: "https://github.com/NS2006/QuizOn",
  //   imagePath: "/projects/quizon.jpg",
  // },
  {
    title: "Zawaski",
    description: "A strategic terminal-based CCG built in Java using SOLID principles and MVC architecture. Features a turn-based combat system, gacha mechanics, and encrypted file-based data persistence.",
    techStack: ["Java", "OOP", "MVC", "SOLID"],
    githubUrl: "https://github.com/NS2006/Zawaski",
        mainImage: "/projects/zawaski/zawaski_1.png",
    gallery: [
      "/projects/zawaski/zawaski_2.png",
      "/projects/zawaski/zawaski_3.png",
      "/projects/zawaski/zawaski_4.png",
      "/projects/zawaski/zawaski_5.png",
      "/projects/zawaski/zawaski_6.png",
      "/projects/zawaski/zawaski_7.png",
      "/projects/zawaski/zawaski_8.png",
    ]
  },
  {
    title: "GPA Lab",
    description: "A simple specialized web-based GPA calculator based on BINUS University GPA calculation, developed during Lab Assistant training. Features student-centric modules for academic tracking.",
    techStack: ["PHP", "MySQL", "JavaScript", "CSS"],
    githubUrl: "https://github.com/NS2006/gpa_lab",
    mainImage: "/projects/gpa_lab/gpa_lab_1.png",
    gallery: [
      "/projects/gpa_lab/gpa_lab_2.png",
      "/projects/gpa_lab/gpa_lab_3.png",
      "/projects/gpa_lab/gpa_lab_4.png",
      "/projects/gpa_lab/gpa_lab_5.png",
      "/projects/gpa_lab/gpa_lab_6.png",
      "/projects/gpa_lab/gpa_lab_7.png",
      "/projects/gpa_lab/gpa_lab_8.png",
      "/projects/gpa_lab/gpa_lab_9.png",
      "/projects/gpa_lab/gpa_lab_10.png",
    ]
  },
];

export const EXPERIENCES: Experience[] = [
  {
    company: "BINUS University",
    role: "B2027 Computer Science Student",
    period: "Aug 2023 - Aug 2027 (Expected)",
    description: [
    "Maintaining a 3.95 GPA through rigorous Computer Science coursework, demonstrating consistent academic excellence and high-level discipline.",
    "Acquiring a comprehensive Computer Science foundation that spans deep theoretical concepts like Operating Systems and Compilation Techniques, practical programming mastery, and even technology-driven entrepreneurship.",
    "Applying theoretical knowledge from class directly to the development of complex and innovative software projects.",
    "Enrolled in the 'Global Class' program, an English-taught curriculum at BINUS University that requires a mandatory international study abroad semester during the 6th semester.",
    ],
    images: [
      "/experiences/binus/binus_1.jpeg",
      "/experiences/binus/binus_2.jpeg",
      "/experiences/binus/binus_3.jpeg",
      "/experiences/binus/binus_4.jpeg",
    ]
  },
  {
    company: "Korea University",
    role: "Visiting Student",
    period: "Feb 2026 - Jun 2026 (Ongoing) (5 months)",
    description: [
      "Gaining high-value global experience by studying at one of South Korea's most prestigious 'SKY' universities, recognized globally for its academic excellence and innovation.",
      "Successfully navigating the high-intensity academic environment and 'Pali-pali' (fast-paced) culture of Seoul.",
      "Building a global perspective by learning how people live and study in Korea while working with students from all over the world.",
    ],
    images: [
      "/experiences/ku/ku_1.jpeg",
      "/experiences/ku/ku_2.jpeg"
    ]
  },
  {
    company: "LCAS BINUS University",
    role: "Part-time Lab Assistant",
    period: "Jan 2025 - Jan 2026 (1 year)",
    description: [
      "Leading practical laboratory-based teaching sessions, helping students master complex and fundamental Computer Science concepts through hands-on guidance.",
      "Collaborating directly with lecturers to operate computer laboratories and ensuring technical environments are optimized for academic instruction.",
      "Developing and designing technical 'Cases' (exam problems) for laboratory examinations to accurately evaluate student programming proficiency.",
      "Serving as an official exam proctor to maintain academic integrity and support the smooth execution of university-wide laboratory assessments.",
      "Participating in regular, intensive programming and technical training sessions to ensure high-level knowledge and consistent instructional quality.",
      "Honored as the 'Best Performing Part-Time Lab Assistant' for the Odd Semester 2025/2026 due to excellence in teaching and operational dedication."
    ],
    images: [
      "/experiences/lab_assistant/lab_assistant_1.jpeg",
      "/experiences/lab_assistant/lab_assistant_2.jpeg",
      "/experiences/lab_assistant/lab_assistant_3.jpeg",
      "/experiences/lab_assistant/lab_assistant_4.JPG",
      "/experiences/lab_assistant/lab_assistant_5.jpeg",
      "/experiences/lab_assistant/lab_assistant_6.jpeg",
      "/experiences/lab_assistant/lab_assistant_7.jpg",
    ]
  },
  {
    company: "SASC BINUS University",
    role: "Student Mentor",
    period: "Sep 2025 - Jan 2026 (5 months)",
    description: [
      "Successfully admitted into the SASC Student Mentor program, securing a merit-based tuition benefit covering '16 academic credits' in recognition service commitment.",
      "Provided adaptive academic support for courses specifically selected by 'mentees', requiring broad technical proficiency and the flexibility to address diverse learning requirements on demand.",
      "Utilized the mentorship process to proactively review and achieve deeper mastery of previously completed curriculum, ensuring the delivery of and accurate support.",
      "Coordinated and facilitated peer-led study sessions based on mentee availability, maintaining flexibility and time management to accommodate diverse schedules",
    ],
    images: [
      "/experiences/sasc_mentor/sasc_mentor_1.jpg",
      "/experiences/sasc_mentor/sasc_mentor_2.png",
      "/experiences/sasc_mentor/sasc_mentor_3.jpeg",
      "/experiences/sasc_mentor/sasc_mentor_4.png",
    ]
  },
  {
    company: "HIMTI BINUS University",
    role: "Activist",
    period: "Feb 2024 - Feb 2026 (2 years)",
    description: [
      "Learned how professional organizations and large-scale events operate behind the scenes, managing tasks from early planning to successful execution on the event day.",
      "Served as a PBP (Pembelajaran Bahasa Pemrograman) staff member for 'TECHNO 2024' and 'TECHNO 2025', leading study sessions to help first-semester freshmen prepare for their core programming courses.",
      "Worked as a web development staff member for 'TECHFEST 2024', helping build and maintain the website platforms that supported the event.",
      "Led and managed smaller team-based activities as part of larger events, learning how to coordinate specific modules within a big project framework."
    ],
    images: [
      "/experiences/himti_activist/himti_activist_1.jpeg",
      "/experiences/himti_activist/himti_activist_2.jpeg",
      "/experiences/himti_activist/himti_activist_3.jpeg",
      "/experiences/himti_activist/himti_activist_4.jpeg",
      "/experiences/himti_activist/himti_activist_5.jpeg",
    ]
  },
  {
    company: "KMBD BINUS University",
    role: "Staff",
    period: "Feb 2025 - Feb 2026 (1 year)",
    description: [
      "Promoted to a Staff leadership role, focusing on transferring organizational knowledge and mentoring junior Activists.",
      "Served as the Person in Charge (PIC) for regular community programs, including weekly 'Kelas Kerohanian' and monthly 'Chanting' sessions.",
      "Gained practical management experience by successfully organizing and overseeing these mini-events to ensure consistent quality and member engagement.",
      "Selected as the Master of Ceremonies (MC) for 'Asadha Puja 2025', one of the four major annual events in KMBD and a significant religious Buddhist event.",
      "Managed internal organizational workflows and strategic planning to improve the efficiency and long-term sustainability of the student community."
    ],
    images: [
      "/experiences/kmbd_staff/kmbd_staff_1.jpeg",
      "/experiences/kmbd_staff/kmbd_staff_2.jpeg",
      "/experiences/kmbd_staff/kmbd_staff_3.jpeg",
      "/experiences/kmbd_staff/kmbd_staff_4.jpeg",
      "/experiences/kmbd_staff/kmbd_staff_5.jpeg",
    ]
  },
  {
    company: "KMBD BINUS",
    role: "Activist",
    period: "Feb 2024 - Feb 2025 (1 year)",
    description: [
      "Focused on the 'Event Division', learning how this core team manages the crucial details required for a successful D-day execution.",
      "Served as an event division staff member for two major events in KMBD: 'PMB (Penerimaan Mahasiswa Baru) x Welcoming Party 2024' and 'Kathina Puja 2024'.",
      "Developed spiritual values and personal character by actively participating in the activities of BINUS University's Buddhist student community.",
      "Volunteered as a 'Master of Ceremonies (MC)' for the PMB x Welcoming Party, developing public speaking skills and learning how to engage a large audience during a live event.",
    ],
    images: [
      "/experiences/kmbd_activist/kmbd_activist_1.jpeg",
      "/experiences/kmbd_activist/kmbd_activist_2.jpeg",
      "/experiences/kmbd_activist/kmbd_activist_3.jpeg",
      "/experiences/kmbd_activist/kmbd_activist_4.jpeg",
      "/experiences/kmbd_activist/kmbd_activist_5.jpeg",
    ]
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Best Performing Part-Time Lab Assistant",
    org: "LCAS BINUS University",
    date: "Odd Semester 2025/2026",
    description: "Honored as the top-performing lab assistant at BINUS Laboratory Center Alam Sutera (LCAS) for outstanding performance, strong commitment and consistent dedication  to teaching within academic computer laboratories throughout the 2025/2026 period.",
    icon: <FaTrophy className="text-yellow-400" />,
    images: [
      "/achievements/image/best_part_time_assistant_1.jpeg",
      "/achievements/image/best_part_time_assistant_2.jpeg"
    ],
    certificate: "/achievements/certificate/best_part_time_assistant.pdf", 
  },
  {
    title: "Dean's List 2025",
    org: "School of Computer Science BINUS University",
    date: "2025",
    description: "Recognized for academic excellence by maintaining a 3.95 GPA and ranking within the top 25% of the School of Computer Science at BINUS University. This Dean's List honor is awarded to students with a clean academic record, requiring a minimum 3.50 GPA and zero failed or repeated courses.",
    icon: <FaStar className="text-blue-400" />,
    images: ["/achievements/image/deans_list_2025.png"],
    certificate: "/achievements/certificate/deans_list_2025.pdf", 
  },
  {
    title: "Finalist, Data Science Competition (DSC) LOGIKA UI 2025",
    org: "FMIPA Indonesia University",
    date: "2025",
    description: "Selected as a finalist in the Data Science Competition hosted by Universitas Indonesia. Selected through a rigorous evaluation process spanning from July to November 2025.",
    icon: <FaChartBar className="text-purple-400" />,
    images: [
      "/achievements/image/logika_ui_finalist.png",
    ],
    certificate: "/achievements/certificate/logika_ui_finalist.pdf",
  },
  {
    title: "Finalist, SOCS Hackathon 2024 x Microsoft",
    org: "Microsoft & BINUS University",
    date: "2024",
    description: "Selected as a finalist for proposing 'Visori', an AI-powered smart glass innovation designed to assist people with disabilities. Working in a team, we developed this solution using Microsoft technologies to provide real-time support and improve accessibility for those in need.",
    icon: <FaMedal className="text-orange-400" />, 
    images: [
      "/achievements/image/socs_hackathon_finalist_1.jpeg",
      "/achievements/image/socs_hackathon_finalist_2.jpeg"
    ],
    certificate: "/achievements/certificate/socs_hackathon_finalist.pdf", 
  }
];