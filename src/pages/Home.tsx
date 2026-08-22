import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import FeaturedProperties from "@/components/sections/FeaturedProperties";
import MarbellaIntro from "@/components/sections/MarbellaIntro";
import Gallery from "@/components/sections/Gallery";
import WhyBuy from "@/components/sections/WhyBuy";
import SmartInvestment from "@/components/sections/SmartInvestment";
import Lifestyle from "@/components/sections/Lifestyle";
import MarketTrends from "@/components/sections/MarketTrends";
import ParallaxBanner from "@/components/sections/ParallaxBanner";
import ProcessSteps from "@/components/sections/ProcessSteps";
import FAQ from "@/components/sections/FAQ";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import FutureOutlook from "@/components/sections/FutureOutlook";
import FinalCTA from "@/components/sections/FinalCTA";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProperties />
        <MarbellaIntro />
        <Gallery />
        <WhyBuy />
        <SmartInvestment />
        <Lifestyle />
        <MarketTrends />
        <ParallaxBanner
          image="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury Marbella villa facade illuminated at night"
          eyebrow="Buying Process"
          title="A private, guided path from search to handover"
        />
        <ProcessSteps />
        <FAQ />
        <WhyChooseUs />
        <FutureOutlook />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
