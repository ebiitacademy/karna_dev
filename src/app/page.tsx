import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Portfolio } from "@/components/Portfolio";
import { Skills } from "@/components/Skills";
import { Pricing } from "@/components/Pricing";
import { WhyChooseMe } from "@/components/WhyChooseMe";
import { WorkProcess } from "@/components/WorkProcess";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Skills />
        <Pricing />
        <WhyChooseMe />
        <WorkProcess />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
