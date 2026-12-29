import type { ResumeData } from "@/lib/types";
import avatar from "./avatar.jpg";

export const RESUME_DATA: ResumeData = {
  name: "Chandra Aditya Rahman",
  location: "Bekasi, Indonesia",
  locationLink: "https://www.google.com/maps/place/Bekasi",
  about: "IT | Software Developer | DevOps",
  summary:
    "Software developer with nearly 2 years of experience building internal web systems for an automotive manufacturer. I handle the full process, from needs analysis and database design to deployment, mainly with Laravel, Express, React, and MySQL.",
  avatar,
  // Change this to the real address once the site is deployed.
  siteUrl: "https://chandraa.dev",
  contact: {
    email: "chandratz.dev@gmail.com",
    tel: "+6289676366158",
    social: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/chandratz/",
        icon: "linkedin",
      },
    ],
  },
  skills: [
    {
      category: "Development Skills",
      items: [
        "Needs Analysis",
        "Database Design",
        "User Interface Design",
        "Web Development (Laravel, Livewire, PHP, JavaScript, React, Tailwind CSS, MySQL)",
        "Mobile Development (Flutter, Kotlin)",
        "REST API Development",
      ],
    },
    {
      category: "Support Technical Skills",
      items: [
        "Application Deployment",
        "Server Maintenance",
        "Photo & Video Editing",
        "Microsoft Office (Word, Excel, PowerPoint)",
        "AI-Assisted Development",
      ],
    },
    {
      category: "Soft Skills",
      items: [
        "Analytical Thinking",
        "Problem Solving",
        "Teamwork",
        "Fast Learning",
      ],
    },
    {
      category: "Languages",
      items: ["Indonesian (Native)", "English (Intermediate)"],
    },
  ],
  work: [
    {
      company: "PT Sari Takagi Elok Produk",
      location: "Bekasi, Indonesia",
      badges: ["Laravel", "React", "MySQL", "Git", "GitHub"],
      title: "Software Developer",
      start: "Feb 2026",
      end: null,
      highlights: [
        "Analyze user needs and plan system solutions.",
        "Design and build web-based internal systems.",
        "Digitize manual business processes across departments.",
        "Handle application deployment and server maintenance.",
      ],
    },
    {
      company: "PT Sari Takagi Elok Produk",
      location: "Bekasi, Indonesia",
      badges: ["Laravel", "MySQL"],
      title: "Software Developer Intern",
      start: "Feb 2025",
      end: "Feb 2026",
      highlights: [
        "Studied department workflows as a basis for system development.",
        "Designed databases and user interfaces.",
        "Built internal web applications for warehouse and production needs.",
        "Tested, fixed, and improved systems based on user feedback.",
      ],
    },
  ],
  education: [
    {
      school: "Politeknik STMI Jakarta",
      location: "Jakarta, Indonesia",
      link: "https://stmi.ac.id/",
      degree:
        "Bachelor of Applied Science in Automotive Industry Information Systems",
      gpa: "3.81/4.00",
      start: "2022",
      end: "2026",
    },
  ],
  certifications: [
    {
      title: "Git and GitHub Essentials",
      issuer: "IBM / Coursera",
      date: "Feb 2024",
      description:
        "Version Control, Repositories & Branches, Pull Requests, Merge Operations",
      link: "https://www.credly.com/badges/de38275f-7113-4872-89f5-473879cdafa6",
    },
    {
      title: "Introduction to Android Mobile Application Development",
      issuer: "Meta / Coursera",
      date: "Feb 2024",
      description: "Kotlin, Android Studio, Mobile Application Development",
      link: "https://www.coursera.org/account/accomplishments/verify/23FE5KG3XA5D",
    },
    {
      title: "Web Development",
      issuer: "Google Developer Student Clubs UIN Jakarta",
      date: "Feb 2024",
      description: "Front-End and Backend Development, API Integration",
    },
  ],
  // Empty sections are hidden.
  projects: [
    {
      title: "SmartKos",
      techStack: ["Next.js", "React", "Tailwind CSS"],
      description:
        "Boarding house rental website covering multiple cities, with room search, online rental applications, and a tenant dashboard for bills and payment history.",
      link: "https://smart-kos-one.vercel.app/",
    },
    {
      title: "Triple Seven Rent Car",
      techStack: ["React", "Vite", "Tailwind CSS"],
      description:
        "Car rental website for a Cikarang-based business, with a filterable car catalog, daily rates, rental date selection, and booking confirmation via WhatsApp.",
      link: "https://rent-car-69wi.vercel.app/",
    },
  ],
  references: "",
};

export const SECTION_TITLES = {
  summary: "Profile Summary",
  skills: "Competencies & Abilities",
  work: "Work Experience",
  education: "Education",
  certifications: "Certifications",
  projects: "Projects",
  references: "References",
} satisfies Partial<Record<keyof ResumeData, string>>;
