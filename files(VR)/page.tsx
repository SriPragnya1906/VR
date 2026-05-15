import type { Metadata } from "next";
import AureliaScrollExperience from "./components/AureliaScrollExperience";

export const metadata: Metadata = {
  title: "AURELIA XR - Presence, Reimagined",
  description: "Experience the future of virtual reality with AURELIA XR. A premium VR headset engineered for human-centered design and precision.",
  openGraph: {
    title: "AURELIA XR",
    description: "Presence, Reimagined",
    type: "website",
  },
};

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden bg-gradient-to-b from-[#F2E6D9] via-[#E8DCC8] to-[#DDD0BB]">
      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center px-4">
        <div className="text-center space-y-6 z-10">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-black/90">
            AURELIA
            <span className="block text-3xl md:text-5xl font-light mt-2 text-black/75">XR</span>
          </h1>
          <p className="text-lg md:text-xl text-black/60 font-light tracking-wide max-w-2xl mx-auto">
            Premium VR Engineering. Human-Centered Design.
          </p>
          <div className="pt-8">
            <p className="text-sm text-black/50 uppercase tracking-widest">Scroll to explore</p>
          </div>
        </div>
      </section>

      {/* Scroll Experience Container */}
      <AureliaScrollExperience />

      {/* Footer Section */}
      <section className="w-full min-h-screen flex items-center justify-center px-4 bg-gradient-to-b from-[#DDD0BB] to-[#E8DCC8]">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-6xl font-light tracking-tight text-black/90">
              Ready for Reality?
            </h2>
            <p className="text-lg text-black/60 font-light leading-relaxed">
              AURELIA XR represents the pinnacle of virtual reality engineering. 
              Designed with precision optics, premium materials, and a deep 
              understanding of human-centered interaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12">
            {[
              {
                title: "Precision Optics",
                desc: "Advanced lens technology for immersive clarity",
              },
              {
                title: "Human-Centered",
                desc: "Ergonomic design you can feel",
              },
              {
                title: "Engineering",
                desc: "Premium components, minimal weight",
              },
            ].map((item, idx) => (
              <div key={idx} className="space-y-3">
                <h3 className="text-lg font-light tracking-wide text-black/85">
                  {item.title}
                </h3>
                <p className="text-sm text-black/55 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <button className="mt-16 px-12 py-4 bg-black/10 hover:bg-black/15 transition-colors duration-300 rounded-lg text-black/85 font-light tracking-wide uppercase text-sm">
            Pre-Order
          </button>
        </div>
      </section>
    </main>
  );
}
