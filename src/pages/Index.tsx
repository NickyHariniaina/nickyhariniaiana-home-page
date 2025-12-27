import SectionNav from "@/components/SectionNav";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import HobbiesSection from "@/components/HobbiesSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SectionNav />
      <main className="relative">
        <HeroSection />
        <ProjectsSection />
        <HobbiesSection />
        <FooterSection />
      </main>
    </div>
  );
};

export default Index;
