"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Leaf, Droplets, Shield, Award } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "High Phenolic Content",
    description:
      "Exceptionally rich in polyphenols, the natural compounds that give premium olive oil its distinctive peppery finish and remarkable depth.",
  },
  {
    icon: Droplets,
    title: "Extra Virgin Purity",
    description:
      "Cold-pressed within hours of harvest to preserve the oil&apos;s natural integrity, achieving the highest standards of extra virgin classification.",
  },
  {
    icon: Leaf,
    title: "Single Origin",
    description:
      "Every bottle traces directly to our groves in Halkidiki, ensuring complete transparency and consistent, authentic character.",
  },
  {
    icon: Award,
    title: "Distinctive Profile",
    description:
      "A complex flavor profile with notes of fresh grass, artichoke, and almond, finishing with a characteristic peppery warmth.",
  },
]

export function Difference() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="difference"
      className="relative py-32 lg:py-48 bg-secondary/20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-8 bg-primary" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary">
              The Difference
            </span>
            <span className="h-px w-8 bg-primary" />
          </div>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-foreground">
            What Makes It
            <span className="text-primary"> Exceptional</span>
          </h2>

          <p className="mt-6 font-sans text-lg leading-relaxed text-foreground/70">
            Not all olive oil is created equal. Ours represents the pinnacle of 
            what extra virgin olive oil can be — a product of place, patience, 
            and uncompromising quality.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`group p-6 bg-card/50 border border-border/50 hover:border-primary/50 transition-all duration-500 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <feature.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-serif text-xl text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Image */}
          <div
            className={`relative transition-all duration-1000 delay-500 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/olive-oil-pour.jpg"
                alt="Premium olive oil being poured"
                fill
                className="object-cover"
              />
            </div>
            {/* Caption overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-background via-background/80 to-transparent">
              <p className="font-serif text-2xl text-foreground italic">
                &ldquo;The oil speaks of the land from which it came.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
