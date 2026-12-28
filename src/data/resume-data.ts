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
        "Identify user needs through discussions and direct observation of the workflow.",
        "Plan each system, covering its objective, business process flow, database structure, user interface, user roles, and access permissions.",
        "Design and build web-based internal systems (including digital approval, purchasing, and supplier invoicing) using Laravel, React, and MySQL to support the daily operations of an automotive stamping parts manufacturer.",
        "Manage source code with Git and GitHub, and handle application deployment and server maintenance to keep all systems running well.",
        "Digitize purchasing and invoicing processes, from purchase orders and goods receipt to invoice submission by suppliers.",
        "Build supporting features such as barcode and QR code scanning, label and document printing, PDF and Excel reports, multi-level approval, stock taking, department budgeting, activity logs, role-based access, and monitoring dashboards.",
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
        "Studied the workflow of related departments as the basis for system development.",
        "Designed database structures and user interfaces for new web-based systems.",
        "Built a warehouse management system using Laravel and MySQL, covering incoming goods, outgoing goods, stock history, and stock reports.",
        "Built an order monitoring system using Laravel to help related departments track the progress of each order in one place.",
        "Built a machine monitoring system using Laravel to provide machine information that is easier to access and follow up.",
        "Tested systems, fixed bugs, and made continuous improvements based on user feedback.",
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
  // Empty sections are hidden. Add entries here to show side projects.
  projects: [],
  references: "",
};

export const SECTION_TITLES = {
  summary: "Profile Summary",
  skills: "Competencies & Abilities",
  work: "Work Experience",
  education: "Education",
  certifications: "Certifications",
  projects: "Side projects",
  references: "References",
} satisfies Partial<Record<keyof ResumeData, string>>;
