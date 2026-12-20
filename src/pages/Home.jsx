import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import TechStack from "../components/TechStack";
import Services from "../components/Services";
import Projects from "../components/Projects";
import Workflow from "../components/Workflow";
import Experience from "../components/Experience";
import FAQ from "../components/FAQ";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import SEO from "../components/SEO";

function Home() {
  return (
    <>
      <SEO
        title="Caleb Ojana Williams | Full Stack Developer"
        description="Explore the portfolio of Caleb Ojana Williams, a full stack developer building modern, responsive and user-focused web applications."
      />
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Services />
      <Projects />
      <Workflow />
      <Experience />
      <FAQ />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;
