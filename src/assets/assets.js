import { FaLightbulb, FaPaintBrush, FaCode, FaReact, FaServer, FaMobileAlt, FaTools, FaNodeJs, FaStripe, FaVuejs, FaFire, FaDatabase, FaCloud, FaRobot } from 'react-icons/fa';

import profileImg from '../assets/profile.jpeg';
import projectImg1 from '../assets/Hospital.avif';
import projectImg2 from '../assets/Exam.avif';
import projectImg3 from '../assets/project3.avif';
import projectImg4 from '../assets/portfolio.avif';
import projectImg5 from '../assets/project5.avif';
import projectImg6 from '../assets/Resume.png';


export const assets = {
    profileImg,
}


export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
      color: 'text-purple'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
      color: 'text-pink'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
      color: 'text-blue'
    }
  ];



export const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    description: 'Building responsive and interactive user interfaces with modern frameworks.',
    tags: []
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description: 'Creating robust server-side applications and RESTful APIs.',
    tags: []
  },
  {
    title: 'Database Management',
    icon: FaDatabase,
    description: 'Designing and optimizing databases for performance and scalability.',
    tags: [ ]
  },
  {
    title: 'Mobile Development',
    icon: FaMobileAlt,
    description: 'Building cross-platform mobile applications with modern tools.',
    tags: []
  }
  // {
  //   title: 'Cloud & DevOps',
  //   icon: FaCloud,
  //   description: 'Deploying and managing applications in cloud environments.',
  //   tags: ['AWS', 'Docker', 'Kubernetes', 'CI/CD']
  // },
  // {
  //   title: 'Tools & Technologies',
  //   icon: FaTools,
  //   description: 'Essential tools and technologies I use in my development workflow.',
  //   tags: ['Git & GitHub', 'Webpack', 'Figma', 'Jest']
  // }
];



export const projects = [
  {
    title: "Hospital Website",
    description: "A full-featured online Method to take Doctors Appoinment and Call for Smart Care.",
    image: projectImg1,
    tech: ["Html", "Css", "Bootstrap", "Javascript"],
    icons: [FaReact, FaNodeJs, FaDatabase , FaStripe],
    demo: "#",
    code: "#",
  },
  {
    title: "Online Exam Portal",
    description: "A productivity application with drag-and-drop functionality of Take exam and review Results.",
    image: projectImg2,
    tech: ["Javascript", "React", "Tailwind CSS"],
    icons: [FaVuejs, FaFire, FaCloud , FaDatabase],
    demo: "#",
    code: "#",
  },
  // {
  //   title: "Fitness Tracker",
  //   description: "A mobile app for tracking workouts, nutrition, and health metrics.",
  //   image: projectImg3,
  //   tech: ["React Native", "GraphQL", "MySQL", "Chart.js"],
  //   icons: [FaReact, FaDatabase],
  //   demo: "#",
  //   code: "#",
  // },
  {
    title: "Portfolio Website",
    description: "A personal portfolio to showcase projects, skills, and blogs with dark/light mode support.",
    image: projectImg4,
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Markdown"],
    icons: [FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
  // {
  //   title: "Chat App",
  //   description: "A real-time chat application with group messaging, emojis, and file sharing.",
  //   image: projectImg5,
  //   tech: ["Socket.IO", "React", "Node.js", "MongoDB"],
  //   icons: [FaReact, FaNodeJs, FaDatabase ],
  //   demo: "#",
  //   code: "#",
  // },
  {
    title: "AI Resume Screener",
    description: "An AI-powered resume screening system that automatically analyzes resumes and matches them with job requirements using natural language processing..",
    image: projectImg6,
    tech: ["React", "Python", "Django", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "#",
    code: "#",
  }
];


export const workData = [
  // {
  //   role: "Senior Frontend Developer",
  //   company: "TechCorp Inc.",
  //   duration: "2020 - Present",
  //   description:
  //     "Leading frontend development for enterprise clients, implementing modern frameworks, and mentoring junior developers.",
  //   color: "purple"
  // },
  // {
  //   role: "Web Developer",
  //   company: "Digital Solutions LLC",
  //   duration: "2018 - 2020",
  //   description:
  //     "Developed and maintained web applications for various clients, focusing on responsive design and performance optimization.",
  //   color: "pink"
  // },
  // {
  //   role: "Junior Developer",
  //   company: "StartUp Ventures",
  //   duration: "2016 - 2018",
  //   description:
  //     "Started my career building basic websites and gradually took on more complex projects as I expanded my skill set.",
  //   color: "blue"
  // },
  {
    role: "Junior Developer",
    company: "Techolas Technologies",
    duration: " 1 Year (Internship)",
    description:
      "Started my career building basic websites and gradually took on more complex projects as I expanded my skill set.",
    color: "blue"
  },
  {
    role: "AI/ML Trainee",
    company: "IPTIF Palakkad",
    duration: " 1 Month (Internship)",
    description:
      "Gained practical experience in data preprocessing, building and training machine learning models, and understanding core ML algorithms through real-world examples and projects.",
    color: "blue"
  }
  
  

];
