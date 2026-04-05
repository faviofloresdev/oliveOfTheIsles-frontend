import Link from "next/link"
import { Instagram, Facebook, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-16 bg-background border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex flex-col mb-6">
              <span className="font-serif text-2xl font-light tracking-wide text-primary">
                Olive
              </span>
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-muted-foreground -mt-1">
                of the Isles
              </span>
            </div>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed max-w-xs">
              High-phenolic extra virgin olive oil imported directly from 
              Halkidiki, Greece. Crafted for exceptional tables.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-foreground mb-6">
              Navigation
            </h4>
            <nav className="flex flex-col gap-3">
              <Link
                href="#origin"
                className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                Our Origin
              </Link>
              <Link
                href="#difference"
                className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                The Difference
              </Link>
              <Link
                href="#culinary"
                className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                Culinary
              </Link>
              <Link
                href="#restaurants"
                className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                For Restaurants
              </Link>
              <Link
                href="#contact"
                className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-foreground mb-6">
              Contact
            </h4>
            <div className="space-y-3">
              <p className="font-sans text-sm text-muted-foreground">
                <a
                  href="tel:+12393305202"
                  className="hover:text-primary transition-colors duration-300"
                >
                  (239) 330-5202
                </a>
              </p>
              <p className="font-sans text-sm text-muted-foreground">
                <a
                  href="mailto:charles@oliveoftheisles.com"
                  className="hover:text-primary transition-colors duration-300"
                >
                  charles@oliveoftheisles.com
                </a>
              </p>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://instagram.com/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://x.com/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                aria-label="X"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-muted-foreground">
            © {new Date().getFullYear()} Olive of the Isles. All rights reserved.
          </p>
          <p className="font-sans text-xs text-muted-foreground">
            Imported from Halkidiki, Greece
          </p>
        </div>
      </div>
    </footer>
  )
}
