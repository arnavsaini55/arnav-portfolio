import Hero from "@/components/Hero";
import PhoneScene from "@/components/PhoneScene";
import WorkAndCTA from "@/components/WorkAndCTA";

export default function Home() {
  return (
    <main>
      {/* Phase 1 — Hero: name + tagline fade in */}
      <Hero />

      {/* Phase 2 & 3 — Phones slide in from sides, scale up */}
      <PhoneScene />

      {/* Phase 4 — Work grid + CTA */}
      <WorkAndCTA />
    </main>
  );
}
