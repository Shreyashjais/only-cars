import { dealerFaqs } from "@/utils/constant";
import FAQ from "../general/faq";
import SectionHeader from "../general/sectionHeader";

function DealerFaq() {
  return (
    <div className="mt-20">
      <SectionHeader
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about dealer advertising"
      />
      <FAQ data={dealerFaqs} />
    </div>
  );
}

export default DealerFaq;
