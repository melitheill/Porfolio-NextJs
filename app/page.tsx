"use client";

import AboutMe from "@/components/AboutMe";
import Hero from "@/components/Hero";
import University from "@/components/University";
import Contact from "@/components/Contact";
import Projects from "@/components/Projects";

export default function Home() {
  return (
      <main>
          <Hero/>
          <AboutMe/>
           <Projects/>
          <Contact/>
      </main>

  );
}
