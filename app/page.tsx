import { Navigation } from "./components/Navigation"
import { AnimatedBackground } from "./components/AnimatedBackground"
import { HeroSection } from "./sections/HeroSection"
import { AboutSection } from "./sections/AboutSection"
import { ProjectsSection } from "./sections/ProjectsSection"
import { SkillsSection } from "./sections/SkillsSection"
import { ProcessSection } from "./sections/ProcessSection"
import { TestimonialsSection } from "./sections/TestimonialsSection"
import { ContactSection } from "./sections/ContactSection"
import { Footer } from "./sections/Footer"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navigation />

      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ProcessSection />
        <TestimonialsSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  )
}
