import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Approach from "@/components/sections/Approach";
import Referenzen from "@/components/Referenzen";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Approach />

      {/* Video-Sektion zwischen "Wie ich arbeite" und "Referenzen" */}
      <div className="w-full flex flex-col items-center px-6 py-12">
        {/* Text */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold text-amber-100 leading-tight">
            Menschen entwickeln,
          </h2>
          <h2 className="text-4xl md:text-6xl font-bold text-amber-100 leading-tight">
            mit Expertise und in angenehmer Atmosphäre.
          </h2>
        </div>

        {/* Video 50% Breite, 16:9 */}
        <div className="w-1/2 aspect-video rounded-xl overflow-hidden shadow-2xl">
          <iframe
            src="https://player.vimeo.com/video/301024009?autoplay=0&controls=1"
            className="w-full h-full"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>

      <Referenzen />
      <Contact />
    </main>
  );
}
