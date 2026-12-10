export const SITE = "https://propliners.in";

export const PHONE_DISPLAY = "+91-9899920199";
export const PHONE_TEL = "+919899920199";
export const PHONE_DISPLAY_2 = "+91-9899920149";
export const PHONE_TEL_2 = "+919899920149";
export const EMAIL = "sales@propliners.in";
export const WHATSAPP = "https://wa.me/919899920199";
export const ADDRESS =
  "1215A, Tower-B, Plot no A-40, I-Thum, Sector 62, Noida 201301";

export type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const NAV: NavLink[] = [
  { label: "Home", href: "#" },
  {
    label: "Noida",
    href: "#",
    children: [
      { label: "Office Space for Rent", href: "#" },
      { label: "IT / Corporate Parks", href: "#" },
      { label: "Coworking", href: "#" },
      { label: "Industrial Shed", href: "#" },
      { label: "Factory Space", href: "#" },
      { label: "Warehouse", href: "#" },
    ],
  },
  {
    label: "Delhi",
    href: "#",
    children: [
      { label: "Office Space for Rent", href: "#" },
      { label: "IT Parks", href: "#" },
      { label: "Coworking", href: "#" },
    ],
  },
  {
    label: "Gurgaon",
    href: "#",
    children: [
      { label: "Office Space for Rent", href: "#" },
      { label: "IT Parks", href: "#" },
      { label: "Coworking", href: "#" },
    ],
  },
  { label: "Greater Noida", href: "#" },
];
