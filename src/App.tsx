import { useEffect } from "react";
import About from "./components/About";
import Chatbot from "./components/Chatbot";
import Facilities from "./components/Facilities";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Services from "./components/Services";
import Technicians from "./components/Technicians";
import WorkshopInfo from "./components/WorkshopInfo";

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
      "main section h1, main section h2, main section h3, main section p, main section article, main section .container-main > div, main section .container-grid > div, main section .rounded-2xl, main section img:not(#beranda img)"
    );
    elements.forEach((element, index) => {
      element.dataset.reveal = "";
      element.style.setProperty("--reveal-delay", `${(index % 5) * 75}ms`);
    });

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#222222]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Facilities />
        <Technicians />
        <Gallery />
        <WorkshopInfo />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
