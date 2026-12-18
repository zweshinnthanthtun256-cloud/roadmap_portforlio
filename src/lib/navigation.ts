export type NavItem = {
  title: string;
  href: string;
};

export const mainNav: readonly NavItem[] = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Experience", href: "/experience" },
  { title: "Skills", href: "/skills" },
  { title: "Projects", href: "/projects" },
  { title: "Journey", href: "/journey" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
];

export function isNavItemActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
