"use client";

import { useState, useCallback } from "react";
import Loader from "@/components/sections/Loader";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import ExperienceSection from "@/components/sections/Experience";
import TechStack from "@/components/sections/TechStack";
import LetsConnect from "@/components/sections/LetsConnect";
import Footer from "@/components/sections/Footer";
import BottomNav from "@/components/sections/BottomNav";
import SmoothScroll from "@/components/providers/SmoothScroll";

export default function Portfolio() {
  const [loading, setLoading] = useState(true);

  const handleLoadComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <SmoothScroll>
      <div className={loading ? "h-screen overflow-hidden" : ""}>
        {loading && <Loader onComplete={handleLoadComplete} />}
        <main className="pb-28">
          <Hero />
          <Projects />
          <ExperienceSection />
          <TechStack />
          <LetsConnect />
        </main>
        <Footer />
        <BottomNav />
      </div>
    </SmoothScroll>
  );
}
