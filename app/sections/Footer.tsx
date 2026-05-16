"use client"

import { motion } from "framer-motion"
import { Linkedin, Github, Heart, ArrowUp } from "lucide-react"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative py-16 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold text-gradient mb-4">AS</div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Senior Product Designer & UI/UX Expert crafting premium digital 
              experiences for ambitious startups and enterprise clients worldwide.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/in/abderraouf-saheb-a53a47218/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg glass hover:bg-amber-500/10 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/raoufsaheb"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg glass hover:bg-amber-500/10 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-3">
              {[
                { label: "About", href: "#about" },
                { label: "Projects", href: "#projects" },
                { label: "Skills", href: "#skills" },
                { label: "Process", href: "#process" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-muted-foreground hover:text-amber-500 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <div className="space-y-3">
              {[
                "Product Design",
                "UI/UX Design",
                "Design Systems",
                "Brand Identity",
                "Design Consulting",
                "Design Audits",
              ].map((service) => (
                <div key={service} className="text-sm text-muted-foreground">
                  {service}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-border/50 gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>© 2024 Abderaouf SAHEB. Crafted with</span>
            <Heart className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>and precision.</span>
          </div>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 rounded-full glass hover:bg-amber-500/10 transition-colors"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
