
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#08090d]">

      {/* Cinematic Background Glow */}
      <div
        aria-hidden="true"
        // className="hero-glow right-[-150px] top-[10%]"
      />

      {/* Animated Navigation */}
      <Navbar />

      {/* GSAP Animated Hero Section */}
      <Hero />

    </main>
  );
}
