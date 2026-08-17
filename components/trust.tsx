import { BUSINESS } from "@/lib/site"
import { StarIcon, ClockIcon, MapPinIcon } from "./icons"
import { Container, SectionHeading } from "./ui"

const STATS = [
  {
    icon: StarIcon,
    value: `${BUSINESS.rating}/5`,
    label: "Rating publik dari ulasan Google",
  },
  {
    icon: StarIcon,
    value: `${BUSINESS.reviews}+`,
    label: "Ulasan pelanggan di Google",
  },
  {
    icon: ClockIcon,
    value: "24 Jam",
    label: "Operasional tercatat 24 jam",
  },
  {
    icon: MapPinIcon,
    value: "Bandung",
    label: "Berbasis di kawasan Dago, Bandung",
  },
]

export function Trust() {
  return (
    <section className="bg-white">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          eyebrow="Kenapa Kami"
          title="Kenapa Memilih Ibrahim Rentcar?"
          subtitle="Rating dan jam operasional bersumber dari profil bisnis publik."
          center
        />
        <dl className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.value} className="rounded-2xl border border-neutral-200 bg-white p-6 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f5f5]">
                <s.icon className="h-5 w-5 text-[#d4a72c]" />
              </div>
              <dt className="sr-only">{s.label}</dt>
              <dd className="mt-3 font-heading text-2xl font-extrabold text-[#111111]">{s.value}</dd>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600">{s.label}</p>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}