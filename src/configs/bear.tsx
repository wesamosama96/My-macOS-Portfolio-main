import type { BearData } from "~/types";

const bear: BearData[] = [
  {
    id: "profile",
    title: "Profile",
    icon: "i-fa-solid:paw",
    md: [
      {
        id: "about-me",
        title: "About Me",
        file: "https://raw.githubusercontent.com/wesamosama96/wesam-/main/README.md",
        icon: "i-la:dragon",
        excerpt: "Hey there! "
      },
      // {
      //   id: "github-stats",
      //   title: "Github Stats",
      //   file: "markdown/github-stats.md",
      //   icon: "i-icon-park-outline:github",
      //   excerpt: "Here are some status about my github account..."
      // },
    ]
  },
  {
    id: "project",
    title: "Projects",
    icon: "i-octicon:repo",
    md: [
      {
        id: "paytm-web",
        title: "Doctor System",
        file: "https://raw.githubusercontent.com/Mostafa-Talaat98/DoctorSystem-Project/main/README.md",
        icon: "i-carbon:face-neutral",
        excerpt: "A Doctor System project...",
        link: "https://github.com/wesamosama96/DoctorSystem-Project/tree/main/DoctorSystem-Project-main"
      },
      {
        id: "portfolio-macos",
        title: "Travel System",
        file: "https://raw.githubusercontent.com/wesamosama96/-Travel-System/main/Travel-System-main/README.md",
        icon: "i-heroicons:computer-desktop",
        excerpt: "A Travel System project...",
        link: "https://github.com/wesamosama96/-Travel-System/tree/main/Travel-System-main#readme"
      },
      {
        id: "medium-2.0",
        title: "Amazon-website",
        file: "https://raw.githubusercontent.com/wesamosama96/AmazonEcommerce/main/README.md",
        icon: "i-mdi:web",
        excerpt: "An Amazon-like e-commerce website...",
        link: "https://github.com/wesamosama96/AmazonEcommerce"
      },
      {
        id: "attendance-web",
        title: "News Website",
        file: "https://raw.githubusercontent.com/wesamosama96/NewsProject/main/NewsProject-main/README.md",
        icon: "i-heroicons:document-text",
        excerpt: "A News Website...",
        link: "https://github.com/wesamosama96/NewsProject/tree/main/NewsProject-main#readme"
      },
      // {
      //   id: "aero-pay",
      //   title: "TextEmo",
      //   file: "https://raw.githubusercontent.com/pranesh-2005/Text-Emotion/main/README.md",
      //   icon: "i-heroicons:face-smile",
      //   excerpt: "A python package for text-based emotions...",
      //   link: "https://github.com/pranesh-2005/Text-Emotion"
      // },
      // {
      //   id: "rasl",
      //   title: "Research Paper RAG",
      //   file: "https://raw.githubusercontent.com/Pranesh-2005/ResearchPaperRAG/main/Readme.md",
      //   icon: "i-heroicons:document-magnifying-glass",
      //   excerpt: "AI that summarizes research papers...",
      //   link: "https://github.com/Pranesh-2005/ResearchPaperRAG"
      // }
    ]
  }
];

export default bear;