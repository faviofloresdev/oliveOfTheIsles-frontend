import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Origin } from "@/components/origin"
import { Difference } from "@/components/difference"
import { Culinary } from "@/components/culinary"
import { Restaurants } from "@/components/restaurants"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <Origin />
      <Difference />
      <Culinary />
      <Restaurants />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
