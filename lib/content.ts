export interface Service {
  title: string
  description: string
  icon: string
}

// ponytail: services need owner confirmation before production.
export const SERVICES: Service[] = [
  {
    title: "Lepas Kunci",
    description: "Bebas menggunakan kendaraan sesuai kebutuhan perjalanan.",
    icon: "key",
  },
  {
    title: "Dengan Driver",
    description: "Nikmati perjalanan tanpa perlu mengemudi sendiri.",
    icon: "driver",
  },
  {
    title: "Harian",
    description: "Solusi kendaraan untuk kebutuhan perjalanan harian.",
    icon: "clock",
  },
  {
    title: "Mingguan",
    description: "Rental untuk kebutuhan beberapa hari hingga satu minggu.",
    icon: "calendar",
  },
  {
    title: "Bulanan",
    description: "Rental jangka panjang untuk kebutuhan lebih lama.",
    icon: "calendar",
  },
]

export interface Faq {
  q: string
  a: string
}

export const FAQS: Faq[] = [
  {
    q: "Bagaimana cara booking mobil di Ibrahim Rentcar Bandung?",
    a: "Booking dilakukan langsung melalui WhatsApp. Klik tombol Booking, isi nama, tanggal rental, durasi, jumlah penumpang, armada, dan layanan yang diinginkan, lalu kirim. Tim kami akan mengonfirmasi ketersediaan dan harga.",
  },
  {
    q: "Apakah tersedia rental lepas kunci dan dengan driver?",
    a: "Kedua opsi tersedia. Kamu bisa memilih lepas kunci jika ingin mengemudi sendiri, atau dengan driver untuk perjalanan yang lebih santai. Konfirmasikan pilihan saat booking via WhatsApp.",
  },
  {
    q: "Armada apa saja yang tersedia?",
    a: "Tersedia berbagai pilihan kendaraan mulai dari All New Brio, Toyota Avanza, Honda Jazz, Honda Mobilio, Toyota Rush, Toyota Innova, Toyota Fortuner, hingga Toyota Alphard. Ketersediaan unit terbaru dikonfirmasi via WhatsApp.",
  },
  {
    q: "Di mana lokasi Ibrahim Rentcar Bandung?",
    a: "Kami berlokasi di Jl. Cisitu Indah 4 No.32, Dago, Kecamatan Coblong, Kota Bandung, Jawa Barat 40135. Operasional 24 jam.",
  },
  {
    q: "Apakah melayani rental untuk luar kota?",
    a: "Kami melayani kebutuhan rental mobil di Bandung dan area sekitarnya. Untuk penggunaan luar kota dan rute spesifik, silakan konfirmasi langsung via WhatsApp.",
  },
  {
    q: "Berapa harga sewa mobilnya?",
    a: "Harga tergantung armada dan kebutuhan perjalanan. Chat kami via WhatsApp dengan armada, tanggal, dan durasi untuk mendapatkan informasi harga yang sesuai.",
  },
]