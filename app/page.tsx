import HeroSection from "./components/main-header";
import PortfolioSections from "./components/project-section";
import Experience from "./components/experience";

export default function Home() {
  return (
    <>
      <HeroSection />
      <PortfolioSections />
      <Experience />
    </>
  );
}