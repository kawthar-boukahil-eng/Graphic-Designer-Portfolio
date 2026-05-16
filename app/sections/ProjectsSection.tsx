"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ArrowUpRight, ExternalLink, Eye, Instagram, LayoutDashboard, Smartphone, FileImage, GraduationCap, CreditCard, BookOpen, FileText, Palette } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    id: 1,
    name: "Social Media Suite",
    category: "Facebook & Instagram Post",
    description: "Premium social media content designs for brands, influencers, and marketing agencies. Eye-catching posts, stories, and carousel templates that drive engagement and conversions.",
    image: "/images/6_Digital_marketing_agency_instagram.png",
    tags: ["Social Media", "Instagram", "Facebook", "Branding"],
    stats: [
      { label: "Clients", value: "120+" },
      { label: "Posts", value: "2,500+" },
      { label: "Engagement", value: "3x boost" },
    ],
    color: "from-pink-500/20 to-purple-600/10",
    icon: Instagram,
    externalUrl: "https://www.canva.com/design/DAF...",
  },
  {
    id: 2,
    name: "Analytics Pro Dashboard",
    category: "Dashboard Web Application",
    description: "Modern web application dashboards with real-time data visualization, dark mode interfaces, and intuitive navigation for SaaS platforms and enterprise tools.",
    image: "/images/4_Dashbrd_X_Dashboard_Dark_Mode_Figma.png",
    tags: ["Dashboard", "Web App", "Analytics", "Dark Mode"],
    stats: [
      { label: "Clients", value: "45+" },
      { label: "Screens", value: "800+" },
      { label: "Satisfaction", value: "98%" },
    ],
    color: "from-blue-500/20 to-cyan-600/10",
    icon: LayoutDashboard,
    externalUrl: "https://www.canva.com/design/DAF...",
  },
  {
    id: 3,
    name: "HealthConnect App",
    category: "Mobile Application",
    description: "Native mobile app designs for iOS and Android with smooth user flows, modern UI patterns, and accessible interfaces for healthcare, fintech, and lifestyle apps.",
    image: "/images/2_Browse_thousands_of_Mobile_App_Dark.png",
    tags: ["Mobile", "iOS", "Android", "Healthcare"],
    stats: [
      { label: "Clients", value: "80+" },
      { label: "Screens", value: "1,200+" },
      { label: "Rating", value: "4.9★" },
    ],
    color: "from-emerald-500/20 to-teal-600/10",
    icon: Smartphone,
    externalUrl: "https://www.canva.com/design/DAF...",
  },
  {
    id: 4,
    name: "Creative Campaign Posters",
    category: "Poster",
    description: "Bold, impactful poster designs for events, campaigns, product launches, and brand activations. From minimalist to maximalist — every style crafted with precision.",
    image: "/images/8_Creative_poster_Images_Free_Download.png",
    tags: ["Poster", "Print", "Campaign", "Event"],
    stats: [
      { label: "Clients", value: "200+" },
      { label: "Designs", value: "1,800+" },
      { label: "Reach", value: "5M+" },
    ],
    color: "from-violet-500/20 to-indigo-600/10",
    icon: FileImage,
    externalUrl: "https://www.canva.com/design/DAF...",
  },
  {
    id: 5,
    name: "EduLearn Platform",
    category: "Education Website",
    description: "Modern education and e-learning platform designs with clean information architecture, engaging course layouts, and student-friendly interfaces for universities and online academies.",
    image: "/images/7_Browse_thousands_of_Education_UI.png",
    tags: ["Education", "E-Learning", "Web Design", "Platform"],
    stats: [
      { label: "Clients", value: "35+" },
      { label: "Students", value: "50K+" },
      { label: "Completion", value: "85%" },
    ],
    color: "from-amber-500/20 to-orange-600/10",
    icon: GraduationCap,
    externalUrl: "https://www.canva.com/design/DAF...",
  },
  {
    id: 6,
    name: "Luxury Business Cards",
    category: "Cartes Visite",
    description: "Premium business card designs with elegant typography, sophisticated layouts, and memorable first impressions. From minimalist to luxury foil-stamped concepts.",
    image: "/images/4_Minimalist_latter_d_logo_design_with.png",
    tags: ["Business Card", "Print", "Branding", "Luxury"],
    stats: [
      { label: "Clients", value: "300+" },
      { label: "Cards", value: "5,000+" },
      { label: "Reorders", value: "92%" },
    ],
    color: "from-amber-500/20 to-yellow-600/10",
    icon: CreditCard,
    externalUrl: "https://www.canva.com/design/DAF...",
  },
  {
    id: 7,
    name: "Corporate Brochures",
    category: "Brochure",
    description: "Professional tri-fold and bi-fold brochure designs for corporate presentations, product catalogs, and company profiles. Clean layouts that communicate value effectively.",
    image: "/images/1_Interior_luxury_premium_modern_brochure.png",
    tags: ["Brochure", "Print", "Corporate", "Catalog"],
    stats: [
      { label: "Clients", value: "150+" },
      { label: "Brochures", value: "900+" },
      { label: "Feedback", value: "4.8★" },
    ],
    color: "from-rose-500/20 to-pink-600/10",
    icon: BookOpen,
    externalUrl: "https://www.canva.com/design/DAF...",
  },
  {
    id: 8,
    name: "Event & Promo Flyers",
    category: "Flyers",
    description: "Attention-grabbing flyer designs for events, promotions, sales, and announcements. Vibrant, readable, and designed to convert viewers into attendees or customers.",
    image: "/images/5_Creative_flyer_design_template_Premium.png",
    tags: ["Flyer", "Event", "Promotion", "Print"],
    stats: [
      { label: "Clients", value: "250+" },
      { label: "Flyers", value: "3,000+" },
      { label: "Conversion", value: "40%" },
    ],
    color: "from-sky-500/20 to-blue-600/10",
    icon: FileText,
    externalUrl: "https://www.canva.com/design/DAF...",
  },
  {
    id: 9,
    name: "Brand Identity Logos",
    category: "Logo",
    description: "Memorable logo designs and complete brand identity systems. From wordmarks to abstract symbols — every logo tells a story and builds instant recognition.",
    image: "/images/2_Design_modern_minimalist_luxury_logo.png",
    tags: ["Logo", "Branding", "Identity", "Minimalist"],
    stats: [
      { label: "Clients", value: "180+" },
      { label: "Logos", value: "600+" },
      { label: "Recognition", value: "Top 1%" },
    ],
    color: "from-neutral-500/20 to-stone-600/10",
    icon: Palette,
    externalUrl: "https://www.canva.com/design/DAF...",
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const Icon = project.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <div className={`relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br ${project.color} backdrop-blur-sm transition-all duration-500 hover:border-amber-500/30`}>
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden cursor-pointer">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

          {/* Hover Overlay with External Link */}
          <motion.div
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center gap-4"
          >
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-700 text-white font-medium hover:from-amber-600 hover:to-amber-800 transition-all shadow-lg shadow-amber-500/25"
            >
              <ExternalLink className="w-4 h-4" />
              View Full Design
            </a>
          </motion.div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-black/60 backdrop-blur-md text-white border border-white/10">
              {project.category}
            </span>
          </div>

          {/* External Link Indicator */}
          <div className="absolute top-4 right-4">
            <div className="p-2 rounded-full bg-black/40 backdrop-blur-md text-white/70 opacity-0 group-hover:opacity-100 transition-opacity">
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold group-hover:text-amber-500 transition-colors">
                  {project.name}
                </h3>
              </div>
            </div>
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-amber-500/10 text-muted-foreground hover:text-amber-500 transition-colors"
              title="Open in new tab"
            >
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md text-xs font-medium bg-accent/50 text-muted-foreground border border-border/50"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border/50">
            {project.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-lg font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* View Full Design Link */}
          <a
            href={project.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-amber-500/30 text-amber-500 hover:bg-amber-500/10 hover:border-amber-500/50 transition-all text-sm font-medium"
          >
            <Eye className="w-4 h-4" />
            View Full Design in New Tab
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="relative py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-semibold text-amber-500 uppercase tracking-widest mb-4 block">
            Featured Work
          </span>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Designs That
            <span className="text-gradient block mt-2">Speak Volumes</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A curated collection of premium designs across social media, web, mobile, 
            print, and branding — each crafted with precision and purpose.
          </p>
          <p className="text-sm text-muted-foreground/70 mt-3 flex items-center justify-center gap-2">
            <ExternalLink className="w-4 h-4" />
            Click on any project to view the full design in a new tab
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
