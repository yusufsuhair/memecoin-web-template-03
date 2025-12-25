import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Tokenomics from "./components/Tokenomics";
import Roadmap from "./components/Roadmap";
import Footer from "./components/Footer";
import { Toaster } from "sonner";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0a0a] text-white overflow-x-hidden relative">
      <Toaster position="top-center" theme="dark" />
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Tokenomics />
      <Roadmap />
      <Footer />
    </main>
  );
}
