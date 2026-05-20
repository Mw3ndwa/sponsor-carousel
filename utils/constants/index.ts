export const marginX = { base: "3%", sm: "5%", md: "6%", lg: "8%" };

export const sampleImage =
  "https://avatars.githubusercontent.com/u/140457665?v=4";

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },

  {
    label: "Events",
    href: "/our-events",
  },
  {
    label: "Team",
    href: "/team-and-coaches",
  },

  {
    label: "Gallery",
    href: "/gallery",
  },
 {
  label: "Testimonials",
  href: "/testimonials",
  children: [
    { label: "Testimonials", href: "/testimonials" },
    { label: "Blogs", href: "/blogs" },
    { label: "Newsletter", href: "/newsletter" },
  ],
},
];

export const usefulLinks = [
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "Terms and Conditions",
    href: "/terms-and-conditions",
  },
  {
    label: "About Us",
    href: "/about",
  },

  {
    label: "Contact",
    href: "/contact",
  },
];
