import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { CollectionSection } from "@/components/CollectionSection";
import { MaterialsSection } from "@/components/MaterialsSection";
import { DesignerSection } from "@/components/DesignerSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <CollectionSection />
        <MaterialsSection />
        <DesignerSection />
        <ReviewsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
