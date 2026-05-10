import Hero from "../components/home/hero";
import AwardWinning from "../components/home/awardWinning";
import TessaInformation from "../components/home/tessaInformation";
import ServiceSection from "../components/home/serviceSection";
import ArtisticSection from "../components/home/artisticSection";
import PortfolioSection from "../components/home/portfolioSection";
import TestimonialSection from "../components/home/testimonialSection";
import AchievementSection from "../components/home/achievementSection";
import ContactSection from "../components/home/contactSection";

const Home = () => {
  return (
    <>
      <Hero />
      <AwardWinning />
      <TessaInformation />
      <ServiceSection />
      <ArtisticSection />
      <PortfolioSection />
      <TestimonialSection />
      <AchievementSection />
      <ContactSection />
    </>
  );
};
export default Home;
