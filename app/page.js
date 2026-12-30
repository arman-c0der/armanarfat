import Hero from "./components/portfolio/Hero";
import About from "./components/portfolio/About";
import Projects from "./components/portfolio/Projects";
import Service from "./components/portfolio/Services";
import WhyMe from "./components/portfolio/WhyMe";
import Testimonials from "./components/portfolio/Testimonials";
import Faq from "./components/portfolio/Faq";
import TechStack from "./components/portfolio/TechStack";
import CtaSection from "./components/portfolio/CtaSection";
import Footer from "./components/portfolio/Footer";
import SectionTracker from "./components/SectionTracker";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <SectionTracker
        sectionId="projects"
        eventName="view_projects"
        label="Local Business Showcase"
      />
      <Service />
      <SectionTracker
        sectionId="services"
        eventName="view_services"
        label="How I Help Local Businesses"
      />
      <About />
      <WhyMe />
      <Testimonials />
      <Faq />
      <SectionTracker
        sectionId="faq"
        eventName="view_faq"
        label="FAQ Section"
      />
      <TechStack />
      <CtaSection />
      <Footer />
    </>
  );
}
