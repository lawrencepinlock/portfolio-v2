export const profile = {
  name: "Lawrence Pinlac",
  brand: "<Lawrence Pinlac/>",
  role: "Backend Developer & API Engineer",
  shortBio:
    "Backend Developer building REST APIs, gRPC microservices, and financial platform integrations with modern frontend fluency in Vue, Nuxt, and Next.js.",
  location: "Caloocan City, Metro Manila, PH",
  email: "pinlaclcb@gmail.com",
  avatar: "/pinlac-profile.png",
  availability: {
    status: "Available for Work",
    openToWork: true,
  },
  resume: {
    label: "Download Resume",
    href: "/Lawrence-Pinlac-Resume.pdf",
    // Flip to true once the actual PDF is placed in /public/Lawrence-Pinlac-Resume.pdf.
    available: true,
  },
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/lawrencepinlock",
      handle: "@lawrencepinlock",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/in/lawrence-pinlac",
      handle: "in/lawrence-pinlac",
    },
  ],
  copyrightYear: 2026,
};

export const navItems = [
  { id: "about", label: "About", href: "/#about" },
  { id: "architecture", label: "Architecture", href: "/#architecture" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "contact", label: "Contact", href: "/#contact" },
];
