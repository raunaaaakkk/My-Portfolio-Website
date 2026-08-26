// Single source of truth for identity, contact info and external links.
// Update the ADD_* placeholders once real URLs are available — nothing
// elsewhere in the app hardcodes these values.

export const siteConfig = {
  name: "Raunak Singh",
  initials: "RS",
  title: "Software Engineer | Full-Stack Developer",
  tagline: "Building modern full-stack applications and AI-powered products.",
  location: "Kanpur, Uttar Pradesh, India",
  email: "raunakofficial200@gmail.com",
  phone: "+91 8112319430",
  resume: "/resume/Raunak-Singh-Resume.pdf",
  social: {
    github: "https://github.com/raunaaaakkk",
    linkedin: "https://www.linkedin.com/in/raunaaaakkk/",
    leetcode: "ADD_LEETCODE_PROFILE_URL",
  },
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
};

export default siteConfig;
