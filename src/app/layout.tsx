import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Poppins } from "next/font/google";



export const metadata: Metadata = {
  title: 'Unique Natural Products | Cosmetics & Treatments',
  description: 'Discover high-quality, natural cosmetics, hair treatments, and body care products for a truly unique and active beauty regimen.',
  openGraph: {
    "title": "Unique Natural Products | Natural Cosmetics & Treatments",
    "description": "Explore our natural cosmetics, hair, and nail treatments for pure indulgence and active results.",
    "url": "https://www.uniquenaturalproducts.com",
    "siteName": "Unique Natural Products",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/beautiful-eucalyptus-arrangement_23-2149440634.jpg",
        "alt": "Collection of natural cosmetic products"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Unique Natural Products | Natural Cosmetics & Treatments",
    "description": "Explore our natural cosmetics, hair, and nail treatments for pure indulgence and active results.",
    "images": [
      "http://img.b2bpic.net/free-photo/beautiful-eucalyptus-arrangement_23-2149440634.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${poppins.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
