import type { Metadata, Viewport } from "next"
import { Inter, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WaCtas } from "@/components/wa-ctas"
import { Analytics } from "@/components/analytics"
import { BUSINESS } from "@/lib/site"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: "Ibrahim Rentcar Bandung | Rental Mobil Bandung",
    template: "%s | Ibrahim Rentcar Bandung",
  },
  description:
    "Ibrahim Rentcar Bandung menyediakan layanan rental mobil untuk berbagai kebutuhan perjalanan. Cek armada dan booking melalui WhatsApp.",
  keywords: [
    "rental mobil Bandung",
    "sewa mobil Bandung",
    "rental mobil Dago",
    "sewa mobil Dago",
    "rental mobil Bandung lepas kunci",
    "rental mobil Bandung dengan driver",
    "sewa mobil Bandung murah",
    "rental mobil Bandung 24 jam",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: BUSINESS.name,
    title: "Ibrahim Rentcar Bandung | Rental Mobil Bandung",
    description:
      "Ibrahim Rentcar Bandung menyediakan layanan rental mobil untuk berbagai kebutuhan perjalanan. Cek armada dan booking melalui WhatsApp.",
    locale: "id_ID",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CarRental",
  name: BUSINESS.name,
  image: `${BUSINESS.siteUrl}/og.png`,
  telephone: "+62" + BUSINESS.phoneIntl.slice(1),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Cisitu Indah 4 No.32, Dago",
    addressLocality: "Bandung",
    addressRegion: "Jawa Barat",
    postalCode: "40135",
    addressCountry: "ID",
  },
  openingHours: "Mo-Su 00:00-24:00",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BUSINESS.rating,
    reviewCount: BUSINESS.reviews,
  },
  url: BUSINESS.siteUrl,
  priceRange: "Rp",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="min-h-full flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WaCtas />
        <Analytics />
      </body>
    </html>
  )
}