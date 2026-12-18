export const site = {
  name: "TechKey Solutions",
  shortName: "TKS",
  tagline: "AI Solutions for Businesses of Every Size",
  established: 2016,
  email: "info@TheTKS.com",
  phone: "480-658-5391",
  phoneHref: "tel:+14806585391",
  social: {
    linkedin: "https://www.linkedin.com/company/techkey-solutions-llc",
    instagram: "https://www.instagram.com/thetks.solutions/",
    facebook: "https://www.facebook.com/profile.php?id=61595336713270",
  },
  // Rendered in the footer + contact page, in this order. Every url is also in the sameAs schema.
  socialLinks: [
    { label: "LinkedIn", key: "linkedin" },
    { label: "Instagram", key: "instagram" },
    { label: "Facebook", key: "facebook" },
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
{ label: "Contact", href: "/contact" },
  ],
} as const;
