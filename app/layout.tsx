import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lease Commercial Office Space in Noida | Propliners Realty",
  description:
    "Lease commercial office space and IT/corporate parks in Noida with Propliners Realty. Curated listings, expert callback and coverage across Delhi NCR.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full`}>
      <body className={`${poppins.className} min-h-full`}>{children}</body>
    </html>
  );
}
