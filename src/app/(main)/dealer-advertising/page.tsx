import ContactCards from "@/components/dealer/contactCard";
import DealerFaq from "@/components/dealer/dealerFaq";
import DealerFeedback from "@/components/dealer/dealerFeedback";
import DealerForm from "@/components/dealer/dealerForm";
import DealerWorking from "@/components/dealer/dealerWorking";
import CTASection from "@/components/general/ctaSection";
import StatsCard from "@/components/landingPage/statsCard";
import { dealerStatsData } from "@/utils/constant";

function page() {
  return (
    <div>
      <DealerForm/>
      <DealerFeedback/>
      <DealerWorking/>
      <StatsCard data={dealerStatsData} />
      <ContactCards/>
      <DealerFaq/>
      <CTASection
        title="Smart. Affordable. Reliable."
        subtitle="Start getting quality customers you can count on with Only Cars today."
        buttonText="START LISTING YOUR CAR"
      />
    </div>
  );
}

export default page;
