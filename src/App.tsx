import { Navbar } from "./components/Navbar";
import { Hero } from "./sections/Hero";
import { ProductShowcase } from "./sections/ProductShowcase";
import { HowItWorks } from "./sections/HowItWorks";
import { InteractiveItinerary } from "./sections/InteractiveItinerary";
import { DestinationSection } from "./sections/DestinationSection";
import { Features } from "./sections/Features";
import { Philosophy } from "./sections/Philosophy";
import { FinalCTA } from "./sections/FinalCTA";
import { Footer } from "./sections/Footer";

function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <Navbar />
      <main>
        <Hero />
        <ProductShowcase />
        <HowItWorks />
        <InteractiveItinerary />
        <DestinationSection />
        <Features />
        <Philosophy />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
