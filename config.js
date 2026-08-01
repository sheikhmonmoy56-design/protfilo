/**
 * ==========================================
 * PERSONAL PORTFOLIO CONFIGURATION FILE
 * ==========================================
 * Edit all text, links, status, images, about info,
 * and life goals directly in this file!
 * 
 * Note: You can also use the live "Customize" drawer
 * on the website to edit these values interactively.
 */

const PORTFOLIO_CONFIG = {
  // --- PERSONAL IDENTIFICATION ---
  name: "Sheikh Sultan Mahdit", 
  tagline: "Engineering Student @ Daffodil Polytechnic • Aspiring Global Engineer", 
  profileImage: "./assets/images/avatar.jpg", 

  // --- SOCIAL MEDIA LINKS ---
  facebook: "https://www.facebook.com/share/14mhkKKoVKe/", 
  instagram: "https://www.instagram.com/_sultan_69_x?igsh=MWlnYTFjcjlhdzRxdA==", 
  whatsapp: "https://wa.me/8801349953611",
  whatsappNumber: "01349953611",
  github: "https://github.com",
  linkedin: "https://linkedin.com",

  // --- MY STATUS SECTION ---
  status: {
    quote: "“Engineering student | Dreaming big | Building my future.”", 
    mood: "🎓 Engineering Student @ DPI",
    badgeText: "Session 2025–2026",
    lastUpdated: "Active Student Status"
  },

  // --- ABOUT ME SECTION ---
  aboutMe: {
    headline: "I am Sheikh Sultan Mahdit, an Engineering student at Daffodil Polytechnic Institute (session 2025–2026).",
    bioParagraph1: "I am passionate about learning new technologies, improving my technical skills, and building a successful career in engineering.",
    bioParagraph2: "I believe hard work, consistency, and dedication can turn dreams into reality.",
    skills: ["Engineering Fundamentals", "Problem Solving", "New Technologies", "Technical Skills", "Continuous Learning", "Team Leadership"],
    highlights: [
      {
        icon: "graduation-cap",
        title: "Daffodil Polytechnic",
        description: "Pursuing Engineering diploma, session 2025–2026."
      },
      {
        icon: "cpu",
        title: "Technical Passion",
        description: "Constantly learning new technologies & hands-on engineering skills."
      },
      {
        icon: "globe",
        title: "International Ambition",
        description: "Aiming to complete advanced engineering studies abroad in Australia."
      },
      {
        icon: "sparkles",
        title: "Core Philosophy",
        description: "Hard work, consistency, and dedication turn dreams into reality."
      }
    ]
  },

  // --- MY LIFE GOAL SECTION ---
  lifeGoals: {
    title: "My Life Goal Roadmap", 
    subtitle: "My core vision, lifelong ambitions, and key future milestones.",
    visionStatement: "My life goal is to go to Australia and complete my Engineering degree. I want to gain advanced knowledge, develop my professional skills, and build a successful engineering career internationally.",
    milestones: [
      {
        number: "01",
        icon: "graduation-cap",
        title: "Excel at Daffodil Polytechnic",
        category: "Academic Foundation",
        description: "Build strong technical foundations, excel in session 2025–2026 coursework, and master core engineering principles.",
        status: "In Progress",
        timeframe: "2025–2026"
      },
      {
        number: "02",
        icon: "plane-takeoff",
        title: "Higher Studies in Australia",
        category: "Global Education",
        description: "Relocate to Australia to complete a Bachelor’s degree in Engineering at a top Australian university.",
        status: "Target Goal",
        timeframe: "Next Phase"
      },
      {
        number: "03",
        icon: "briefcase",
        title: "International Engineering Career",
        category: "Professional Success",
        description: "Gain advanced knowledge, work with global engineering teams, and innovate cutting-edge technical solutions.",
        status: "Long-term Vision",
        timeframe: "Future Career"
      }
    ]
  },

  // --- PHOTO GALLERY SECTION ---
  gallery: [
    {
      id: "photo-1",
      src: "./assets/images/gallery1.png",
      title: "Golden Hour Summit",
      category: "Adventure",
      caption: "Standing above misty valleys at 3,000 meters altitude."
    },
    {
      id: "photo-2",
      src: "./assets/images/gallery2.png",
      title: "Obsidian Workspace",
      category: "Creative Space",
      caption: "The ambient dark studio where ideas transform into reality."
    },
    {
      id: "photo-3",
      src: "./assets/images/gallery3.png",
      title: "Cyberpunk Nightscape",
      category: "Urban",
      caption: "Rainy city street reflections under vibrant neon glow."
    },
    {
      id: "photo-4",
      src: "./assets/images/gallery4.png",
      title: "Morning Brew & Reflection",
      category: "Lifestyle",
      caption: "Quiet mornings spent journaling and mapping out weekly goals."
    }
  ],

  // --- CONTACT & FOOTER SECTION ---
  contact: {
    title: "Let's Connect & Collaborate",
    subtitle: "Have a project in mind, want to exchange ideas, or just say hi?",
    email: "sultan.mahdit@example.com",
    location: "Global / Available Remote",
    footerMessage: "Designed with precision, glassmorphism aesthetics, and passion for Sheikh Sultan Mahdit."
  }
};

// Export or expose globally
if (typeof window !== 'undefined') {
  window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;
}
