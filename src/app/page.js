import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import CaseStudies from "./components/CaseStudies";
import Technologies from "./components/Technologies";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="w-full mx-0 px-2">

        <Hero />
        <Services />
        <About />
        <CaseStudies />
        <Technologies />
        <Contact />
      </div>
    </main>
  );
}
