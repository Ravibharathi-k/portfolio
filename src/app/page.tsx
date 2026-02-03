import Scene from "@/components/Scene";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Scene />

      <div className="relative z-10">
        <Hero />
        <div className="space-y-32 pb-32">
          <Skills />
          <Timeline />
          <Projects />
          <Contact />
        </div>
      </div>

      {/* Persistent UI Elements */}
      <footer className="relative z-10 py-8 border-t border-white/5 text-center text-gray-600 font-mono text-xs">
        © 2024 INITIALIZED BY RAVIBHARATHI K // SYSTEM_VERSION_1.0
      </footer>
    </main>
  );
}
