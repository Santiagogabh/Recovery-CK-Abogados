import React from "react";
import HeroSection from "../components/home/HeroSection";
import SocialProof from "../components/home/SocialProof";
import LeadMagnet from "../components/home/LeadMagnet";
import Benefits from "../components/home/Benefits";
import Process from "../components/home/Process";
import About from "../components/home/About";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <SocialProof />
      <Benefits />
      <Process />
      <LeadMagnet />
      <About />
    </div>
  );
}