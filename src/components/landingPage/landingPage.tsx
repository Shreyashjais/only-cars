import { Brand, City } from "@/utils/interface";
import HeroBanner from "./banner";
import GeneralInfo from "./generalInfo";
import dynamic from "next/dynamic";
import FeaturedCars from "./featuredCars";
import FeedbackSlider from "./feedbacks";


const PopularUsedCars = dynamic(() => import("./categoryGrid"));
const StatsCard = dynamic(() => import("./statsCard"));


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
