import type { ResumeData } from "@/lib/types";
import avatar from "./avatar.jpg";

export const RESUME_DATA: ResumeData = {
  name: "Chandra Aditya Rahman",
  location: "Bekasi, Indonesia",
  locationLink: "https://www.google.com/maps/place/Bekasi",
  about: "IT | Software Developer | DevOps",
  summary:
    "I have 2 years of experience in the field of Software Development in the automotive industry. My expertise involves developing the end-to-end web applications such as formulating needs analysis, designing databases, user interfaces, and delivering internal systems that support daily business operations, using several technologies such as Laravel, PHP, JavaScript, React, MySQL, and many more. I also handle DevOps tasks ranging from version control with Git to application deployment and server maintenance. I am a tech savvy person. Skilled & fast in learning new technologies and turning user needs into practical digital solutions.",
  avatar,
  // Change this to the real address once the site is deployed.
  siteUrl: "http://localhost:3000",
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
        "Identifying user needs through discussions and direct observation of the workflow.",
        "Developing a system plan consists of objective, business process flow, database structure, user interface, user roles, and access permissions.",
        "Designing and developing web-based internal systems (including digital approval, purchasing, and supplier invoicing) using Laravel, React, and MySQL to support the daily operations of an automotive stamping parts manufacturer.",
        "Managing source code with Git and GitHub, and handling application deployment and server maintenance to ensure all systems work well.",
        "Facilitating the digitalization of purchasing and invoicing processes, from purchase orders and goods receipt to invoice submission by suppliers.",
        "Developing supporting features for several needs such as barcode and QR code scanning, label and document printing, PDF and Excel reports, multi-level approval, stock taking, department budgeting, activity logs, role-based access, monitoring dashboards, and many more.",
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
        "Learning the workflow of related departments as the basis for system development.",
        "Designing database structures and user interfaces for new web-based systems.",
        "Developing a warehouse management system using Laravel and MySQL, covering incoming goods, outgoing goods, stock history, and stock reports.",
        "Developing an order monitoring system using Laravel to help related departments track the progress of each order in one place.",
        "Developing a machine monitoring system using Laravel to provide machine information that is easier to access and follow up.",
        "Conducting system testing, fixing bugs, and making continuous improvements to the systems based on feedback from the users.",
      ],
    },
  ],
  education: [
    {
      school: "Politeknik STMI Jakarta",
      location: "Jakarta, Indonesia",
      link: "https://stmi.ac.id/",
      degree:
        "Bachelor of Applied Science in Automotive Industry Information Systems - GPA: 3.81/4.00",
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
  references: "Contact person available by request",
};

export const SECTION_TITLES = {
  summary: "Profile Summary",
  skills: "Competencies & Abilities",
  work: "Working Experiences",
  education: "Education Background",
  certifications: "Certifications",
  projects: "Side projects",
  references: "References",
} satisfies Partial<Record<keyof ResumeData, string>>;
