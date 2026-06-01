import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ModelSnapshot } from "./components/ModelSnapshot";
import { ArchitectureDiagram } from "./components/ArchitectureDiagram";
import { TrainingJourney } from "./components/TrainingJourney";
import { NeuralPlayground } from "./components/NeuralPlayground";
import { StitchWorkflow } from "./components/StitchWorkflow";
import { ModelSpecs } from "./components/ModelSpecs";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-deep text-ink">
      <Header />
      <main>
        <Hero />
        <ModelSnapshot />
        <ArchitectureDiagram />
        <TrainingJourney />
        <NeuralPlayground />
        <StitchWorkflow />
        <ModelSpecs />
      </main>
      <Footer />
    </div>
  );
}
