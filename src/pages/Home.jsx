import FootwearSection from "@/components/home/FootwearSection";
import HeroSection, { PremiumCategories } from "@/components/home/HeroSection";
import SpringMustHaves from "@/components/home/SpringMustHaves";
import TrendingSection from "@/components/home/TrendingSection";
import HomeMiddleSections from "@/components/home/HomeMiddleSections";
import HomeBottomSections from "@/components/home/HomeBottomSections";
import HomeCampaignSections from "@/components/home/HomeCampaignSections";

export default function Home() {
  return (
    <>
      <HeroSection />
      <PremiumCategories />
      <SpringMustHaves />
      <HomeMiddleSections />
      <TrendingSection />
      <HomeBottomSections />
      <FootwearSection />
      <HomeCampaignSections />
    </>
  );
}
