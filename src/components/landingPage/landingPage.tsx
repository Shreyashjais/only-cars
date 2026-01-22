import { Brand, City } from "@/utils/interface";
import HeroBanner from "./banner";
import PopularUsedCars from "./categoryGrid";
import FeaturedCars from "./featuredCars";
import FeedbackSlider from "./feedbacks";
import GeneralInfo from "./generalInfo";
import StatsCard from "./statsCard";

type Props = {
    brands: Brand[];
    cities: City[];
  };

function LandingPage({ brands, cities }: Props) {
  return (
    <div>
      <HeroBanner />
      <GeneralInfo />
      <FeaturedCars />
      <PopularUsedCars brands={brands} cities={cities} />
      <StatsCard />
      <FeedbackSlider />
    </div>
  );
}

export default LandingPage;
