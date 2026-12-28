import BarrierRecovery from "@/components/landingPage/barrierRecovery";
import Bestsellers from "@/components/landingPage/bestSellers";
import BrandBenefits from "@/components/landingPage/brandBenefits";
import BrandPhilosophy from "@/components/landingPage/brandingPhilosophy";
import CategoryMarquee from "@/components/landingPage/categoryMarquee";
import SkincareCollections from "@/components/landingPage/collectionSection";
import ConcernMarquee from "@/components/landingPage/concernMarquee";
import CustomerReviews from "@/components/landingPage/customerReviews";
import FeaturedBundle from "@/components/landingPage/featureBundle";
import Hero from "@/components/landingPage/heroSection";
import IngredientScience from "@/components/landingPage/ingredientScience";
import JournalSection from "@/components/landingPage/journalSection";
import NewsletterSection from "@/components/landingPage/newsLetter";
import RitualBenefits from "@/components/landingPage/ritualBenefits";
import StudioGallery from "@/components/landingPage/studioGallery";
import TrendingProducts from "@/components/landingPage/trendingProducts";

export default function Home() {
  return (
    <div className="">
      <Hero/>
      <BrandBenefits/>
      <Bestsellers/>
      <CategoryMarquee />
      <TrendingProducts/>
      <SkincareCollections/>
      <FeaturedBundle />
      <ConcernMarquee />
      <BrandPhilosophy />
      <RitualBenefits />
      <CustomerReviews />
      <IngredientScience />
      <BarrierRecovery />
      <JournalSection/>
      <StudioGallery/>
      <NewsletterSection/>
    </div>
  );
}
