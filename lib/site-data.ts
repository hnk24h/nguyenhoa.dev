export type NavItem = { label: string; href: string };

export const homeNavItems: NavItem[] = [
  { label: "Home", href: "#home-section" },
  { label: "About", href: "#about-section" },
  { label: "Skills", href: "#skills-section" },
  { label: "Services", href: "#services-section" },
  { label: "Projects", href: "#projects-section" },
  { label: "Blog", href: "#blog-section" },
  { label: "Contact", href: "#contact-section" },
];

export const singleNavItems: NavItem[] = homeNavItems.map((item) => ({
  ...item,
  href: `/${item.href}`,
}));
