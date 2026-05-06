import HomeHero from "@/components/home/HomeHero";
import CompanyIntro from "@/components/home/CompanyIntro";
import StatsSection from "@/components/home/StatsSection";
import FeaturedProject from "@/components/home/FeaturedProject";
import ProjectsPreview from "@/components/home/ProjectsPreview";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CompanyIntro />
      <StatsSection />
      <FeaturedProject />
      <ProjectsPreview />
    </>
  );
}