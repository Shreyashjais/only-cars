import { Brand, City } from "@/utils/interface";
import HeroBanner from "./banner";
import GeneralInfo from "./generalInfo";
import dynamic from "next/dynamic";
import FeedbackSlider from "./feedbacks";
import YoutubeReviews from "./youtubeReview";
import BuyingToolsSection from "./buyingTools";
import {
  carData,
  cheapCarTabs,
  evTabs,
  featuredTabs,
  newsData,
  sedanTabs,
  statsData,
  suvTabs,
  utesTabs,
} from "@/utils/constant";
import CarCategorySection from "./carCategorySection";
import NewsSection from "./newsSection";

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
      <CarCategorySection
        title="Featured Cars"
        tabs={featuredTabs}
        defaultTab="latest"
        cars={carData}
        subtitle="Handpicked certified cars with complete inspection reports and warranty"
      />

      <PopularUsedCars brands={brands} cities={cities} />
      <StatsCard data={statsData} />
      <CarCategorySection
        title="Trending Cars"
        tabs={featuredTabs}
        defaultTab="latest"
        cars={carData}
        subtitle=" Explore the cars that buyers are most interested in today."
      />
      <YoutubeReviews />
      <BuyingToolsSection />

      <CarCategorySection
        title="Utes For Sale"
        tabs={utesTabs}
        defaultTab="fordRanger"
        cars={carData}
      />

      <CarCategorySection
        title="Suvs For Sale"
        tabs={suvTabs}
        defaultTab="mitsubishiOutlander"
        cars={carData}
      />

      <CarCategorySection
        title="Sedans For Sale"
        tabs={sedanTabs}
        defaultTab="toyotaCorolla"
        cars={carData}
      />

      <CarCategorySection
        title="EVs For Sale"
        tabs={evTabs}
        defaultTab="teslaModel3"
        cars={carData}
      />

      <CarCategorySection
        title="Private Cars For Sale"
        cars={carData}
        subtitle="Explore cars listed directly by private owners in your area."
      />
      <CarCategorySection
        title="Cheap Cars For Sale"
        cars={carData}
        tabs={cheapCarTabs}
        defaultTab="200000"
      />
      <NewsSection
        title="Car News"
        news={newsData}
        subtitle="Stay updated with the latest news from the automotive world."
      />
      <FeedbackSlider/>
    </div>
  );
}

export default LandingPage;
