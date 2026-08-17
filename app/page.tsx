import { Hero } from "@/components/hero"
import { Trust } from "@/components/trust"
import { Armada } from "@/components/armada"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { Gallery } from "@/components/gallery"
import { Faq } from "@/components/faq"
import { Location } from "@/components/location"
import { Contact } from "@/components/contact"

export default function Home() {
  return (
    <>
      <Hero />
      <Trust />
      <Armada />
      <Services />
      <About />
      <Gallery />
      <Faq />
      <Location />
      <Contact />
    </>
  )
}