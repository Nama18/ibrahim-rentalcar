export const BUSINESS = {
  name: "IBRAHIM RENTCAR BANDUNG",
  displayName: "Ibrahim Rentcar Bandung",
  category: "Rental Mobil",
  address:
    "Jl. Cisitu Indah 4 No.32, Dago, Kecamatan Coblong, Kota Bandung, Jawa Barat 40135",
  shortAddress: "Jl. Cisitu Indah 4 No.32, Dago, Coblong, Bandung, Jawa Barat 40135",
  phoneDisplay: "0821-2148-3878",
  phoneIntl: "6282121483878",
  hours: "24 Jam",
  rating: 4.9,
  reviews: 501,
  siteUrl: "https://ibrahim-rentcar-bandung.vercel.app",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Jl.+Cisitu+Indah+4+No.32%2C+Dago%2C+Coblong%2C+Bandung",
  mapsEmbed:
    "https://www.google.com/maps?q=Jl.%20Cisitu%20Indah%204%20No.32%2C%20Dago%2C%20Coblong%2C%20Bandung&output=embed",
} as const

export function waUrl(message?: string) {
  const text = message
    ? `?text=${encodeURIComponent(message)}`
    : ""
  return `https://wa.me/${BUSINESS.phoneIntl}${text}`
}

export const WA_GENERAL = `Halo ${BUSINESS.displayName},

Saya ingin menyewa mobil.

Nama:
Tanggal Rental:
Durasi:
Jumlah Penumpang:
Armada:
Layanan:

Mohon informasi ketersediaan dan harga.

Terima kasih.`

export const WA_ARMADA = (vehicle: string) => `Halo ${BUSINESS.displayName},

Saya tertarik untuk menyewa:

Armada: ${vehicle}
Tanggal:
Durasi:
Layanan:

Mohon informasi ketersediaan dan harga.

Terima kasih.`