export const siteConfig = {
  name: "Zwe Shin Thant Htun",
  firstName: "Zwe",
  brand: "ZSTH Engineering",
  shortBrand: "ZSTH",
  title: "Full-Stack Developer | Cloud Engineering | Data Engineering",
  shortTitle: "Full-Stack Developer",
  tagline: "Building Software, Engineering Cloud Infrastructure, and Transforming Data.",
  description:
    "Portfolio of Zwe Shin Thant Htun — Full-Stack Developer at AYA Bank building production Laravel systems, and developing cloud and data engineering skills on AWS.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://zsth.engineering").replace(/\/+$/, ""),
  locale: "en_US",
  location: "Yangon, Myanmar",
  timezone: "Asia/Yangon (UTC+6:30)",
  availability: "Open to remote & international opportunities",
  email: "zweshinnthanthtun256@gmail.com",
  links: {
    github: "https://github.com/zweshinnthanthtun256-cloud",
    linkedin: "https://www.linkedin.com/in/zwe-shin-thant-htun-4937662aa/",
  },
  cv: {
    href: "/cv/zwe-shin-thant-htun-cv.pdf",
    fileName: "Zwe-Shin-Thant-Htun-CV.pdf",
  },
  keywords: [
    "Zwe Shin Thant Htun",
    "ZSTH Engineering",
    "Full-Stack Developer",
    "Laravel Developer",
    "PHP Developer",
    "Cloud Engineering",
    "Data Engineering",
    "AWS",
    "Yangon",
    "Myanmar",
    "Remote Software Engineer",
  ],
} as const;

export const socialLinks = [
  { label: "GitHub", href: siteConfig.links.github, handle: "@zweshinnthanthtun256-cloud" },
  { label: "LinkedIn", href: siteConfig.links.linkedin, handle: "in/zwe-shin-thant-htun-4937662aa" },
] as const;

export const emailLink = `mailto:${siteConfig.email}`;
