import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { ProjectsSection, DashboardSection } from "@/components/Projects";
import { AboutFounder } from "@/components/AboutFounder";
import { ContactSection } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { useReveal } from "@/hooks";

export function LandingPage() {
  useReveal();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Navbar />
      <main className="relative z-10">
        <Hero />
        {/* Separator */}
        <div className="divider-gradient" />
        <Services />
        <div className="divider-gradient" />
        <ProjectsSection />
        <div className="divider-gradient" />
        <DashboardSection />
        <div className="divider-gradient" />
        <AboutFounder />
        <div className="divider-gradient" />
        <ContactSection />
      </main>
      <Footer />
    </motion.div>
  );
}
