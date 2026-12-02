export const SITE = "http://15.252.123.3";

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
  { label: "Home", href: "/" },
  {
    label: "Noida",
    href: "#listings",
    children: [
      { label: "Office Space for Rent", href: `${SITE}/office-space-for-rent-in-noida` },
      {
        label: "IT / Corporate Parks",
        href: `${SITE}/office-space-in-it-corporate-business-parks-in-noida`,
      },
      { label: "Coworking", href: `${SITE}/coworking-office-space-for-rent-in-noida` },
      { label: "Industrial Shed", href: `${SITE}/industrial-shed-for-rent-in-noida` },
      { label: "Factory Space", href: `${SITE}/factory-space-for-rent-in-noida` },
      { label: "Warehouse", href: `${SITE}/warehouse-space-for-rent-in-noida` },
    ],
  },
  {
    label: "Delhi",
    href: `${SITE}/delhi`,
    children: [
      { label: "Office Space for Rent", href: `${SITE}/office-space-for-rent-in-delhi` },
      { label: "IT Parks", href: `${SITE}/office-space-for-rent-in-it-parks-delhi` },
      { label: "Coworking", href: `${SITE}/co-working-space-for-rent-in-delhi` },
    ],
  },
  {
    label: "Gurgaon",
    href: `${SITE}/gurgaon`,
    children: [
      { label: "Office Space for Rent", href: `${SITE}/office-space-for-rent-in-gurgaon` },
      { label: "IT Parks", href: `${SITE}/office-space-for-rent-in-it-parks-gurgaon` },
      { label: "Coworking", href: `${SITE}/co-working-space-for-rent-in-gurgaon` },
    ],
  },
  { label: "Greater Noida", href: `${SITE}/greater-noida` },
];

export const FOOTER_COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Noida",
    links: [
      { label: "Office Space for Rent in Noida", href: `${SITE}/office-space-for-rent-in-noida` },
      {
        label: "Office Space in IT Business Parks",
        href: `${SITE}/office-space-in-it-corporate-business-parks-in-noida`,
      },
      { label: "Coworking Space for Rent", href: `${SITE}/coworking-office-space-for-rent-in-noida` },
      { label: "Industrial Shed for Rent", href: `${SITE}/industrial-shed-for-rent-in-noida` },
      { label: "Factory Space for Rent", href: `${SITE}/factory-space-for-rent-in-noida` },
      { label: "Warehouse Space for Rent", href: `${SITE}/warehouse-space-for-rent-in-noida` },
    ],
  },
  {
    title: "Delhi",
    links: [
      { label: "Office Space for Rent in Delhi", href: `${SITE}/office-space-for-rent-in-delhi` },
      { label: "IT Parks in Delhi", href: `${SITE}/office-space-for-rent-in-it-parks-delhi` },
      { label: "Coworking Space for Rent", href: `${SITE}/co-working-space-for-rent-in-delhi` },
    ],
  },
  {
    title: "Gurgaon",
    links: [
      { label: "Office Space for Rent in Gurgaon", href: `${SITE}/office-space-for-rent-in-gurgaon` },
      { label: "IT Parks in Gurgaon", href: `${SITE}/office-space-for-rent-in-it-parks-gurgaon` },
      { label: "Coworking Space for Rent", href: `${SITE}/co-working-space-for-rent-in-gurgaon` },
    ],
  },
  {
    title: "Greater Noida",
    links: [
      { label: "Properties in Greater Noida", href: `${SITE}/greater-noida` },
      { label: "All Commercial Properties", href: `${SITE}/hot-links` },
      { label: "Contact the Noida Desk", href: `${SITE}/contact-us` },
    ],
  },
];
