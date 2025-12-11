import HeroBanner from "@/components/landingPage/banner";
import PopularUsedCars from "@/components/landingPage/categoryGrid";
import FeaturedCars from "@/components/landingPage/featuredCars";
import FeedbackSlider from "@/components/landingPage/feedbacks";
import GeneralInfo from "@/components/landingPage/generalInfo";
import StatsCard from "@/components/landingPage/statsCard";


export default function Home() {
  return (
    <div className="">
      <HeroBanner/>
      <GeneralInfo/>
      <FeaturedCars/>
      <PopularUsedCars/>
      <StatsCard/>
      <FeedbackSlider/>
      
    </div>
  );
}
