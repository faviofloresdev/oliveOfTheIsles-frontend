"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

export function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.scrollY
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.4}px)`
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div ref={parallaxRef} className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-olive-grove.jpg"
          alt="Ancient olive groves in Halkidiki, Greece at golden hour"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8 text-center pt-24">
        {/* Decorative element */}
        <div className="mb-8 opacity-0 animate-fade-in">
          <div className="inline-flex items-center gap-4">
            <span className="h-px w-12 bg-primary" />
            <span className="font-sans text-xs uppercase tracking-[0.4em] text-primary">
              Halkidiki, Greece
            </span>
            <span className="h-px w-12 bg-primary" />
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-[1.1] tracking-tight text-foreground opacity-0 animate-fade-in-up animation-delay-200">
          <span className="block">From the Greek Isles</span>
          <span className="block mt-2 text-primary">
            to Your Kitchen
          </span>
        </h1>

        {/* Subheadline */}
        <p className="mt-8 max-w-2xl mx-auto font-sans text-lg md:text-xl leading-relaxed text-foreground/80 opacity-0 animate-fade-in-up animation-delay-400">
          Imported directly from Halkidiki, Greece, our high-phenolic extra virgin 
          olive oil brings authenticity, depth, and elevated quality to chefs and 
          restaurants who demand more.
        </p>

        {/* CTAs */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 opacity-0 animate-fade-in-up animation-delay-600">
          <Link
            href="#restaurants"
            className="group inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground text-sm tracking-wider uppercase font-sans hover:bg-primary/90 transition-all duration-300"
          >
            For Restaurants
            <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">
              →
            </span>
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 border border-foreground/30 text-foreground text-sm tracking-wider uppercase font-sans hover:border-primary hover:text-primary transition-all duration-300"
          >
            Request a Tasting
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <Link
          href="#origin"
          className="flex flex-col items-center text-foreground/50 hover:text-primary transition-colors duration-300"
        >
          <span className="font-sans text-xs tracking-widest uppercase mb-2">
            Discover
          </span>
          <ChevronDown size={20} />
        </Link>
      </div>
    </section>
  )
}
