"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Linkedin, Github, Mail, Send, ArrowUpRight, MapPin, Clock, CheckCircle } from "lucide-react"

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="relative py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-semibold text-amber-500 uppercase tracking-widest mb-4 block">
            Get In Touch
          </span>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Let's Build Your
            <span className="text-gradient block mt-2">Next Product</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to transform your vision into a premium digital experience? 
            Let's discuss how we can create something extraordinary together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-6">Why Work With Me?</h3>
            <div className="space-y-6 mb-10">
              {[
                "Senior-level expertise with 7+ years of product design experience",
                "Proven track record with startups that raised $50M+ in funding",
                "Full-stack design capabilities from research to developer handoff",
                "Strategic partner who thinks beyond pixels to business outcomes",
                "Remote-friendly with experience across 4 continents",
                "Fast turnaround without compromising on quality",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </motion.div>
              ))}
            </div>

            {/* Contact Details */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 p-4 rounded-xl glass">
                <div className="p-3 rounded-lg bg-amber-500/10 text-amber-500">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <div className="font-medium">hello@abderaoufsaheb.com</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl glass">
                <div className="p-3 rounded-lg bg-amber-500/10 text-amber-500">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Location</div>
                  <div className="font-medium">Remote / Worldwide</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl glass">
                <div className="p-3 rounded-lg bg-amber-500/10 text-amber-500">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Availability</div>
                  <div className="font-medium">Open for new projects</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/abderraouf-saheb-a53a47218/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3 rounded-xl glass hover:bg-amber-500/10 transition-colors group"
              >
                <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-amber-500 transition-colors" />
                <span className="text-sm font-medium">LinkedIn</span>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-amber-500 transition-colors" />
              </a>
              <a
                href="https://github.com/raoufsaheb"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3 rounded-xl glass hover:bg-amber-500/10 transition-colors group"
              >
                <Github className="w-5 h-5 text-muted-foreground group-hover:text-amber-500 transition-colors" />
                <span className="text-sm font-medium">GitHub</span>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-amber-500 transition-colors" />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="p-8 rounded-2xl glass">
              <h3 className="text-xl font-bold mb-6">Send a Message</h3>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold mb-2">Message Sent!</h4>
                  <p className="text-muted-foreground">I'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium mb-2">Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <input
                        type="email"
                        required
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Project Type</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all">
                      <option>Product Design</option>
                      <option>UI/UX Design</option>
                      <option>Design System</option>
                      <option>Brand Identity</option>
                      <option>Consultation</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Budget Range</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all">
                      <option>$5K - $15K</option>
                      <option>$15K - $50K</option>
                      <option>$50K - $100K</option>
                      <option>$100K+</option>
                      <option>Let's discuss</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell me about your project, goals, and timeline..."
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    variant="premium"
                    className="w-full gap-2 glow-subtle"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
