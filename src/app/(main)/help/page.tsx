import FooterPagesHeader from "@/components/footerPages/footerpagesHeader";
import FAQ from "@/components/general/faq";
import SectionHeader from "@/components/general/sectionHeader";
import SmallHeader from "@/components/general/smallHeader";
import HelpClient from "@/components/help/helpClient";
import { dealerFaqs } from "@/utils/constant";
import Image from "next/image";

function Page() {
  return (
    <div className="bg-white py-10 lg:py-15">
      <div className="max-w-6xl mx-auto items-start">
        <div className="flex lg:flex-row flex-col items-center">
          <FooterPagesHeader title="How Can We " highlight="Help?" alignLeft />

          <Image
            src="/assets/help.jpg"
            alt="Help"
            width={500}
            height={350}
            priority
            className="mx-auto"
          />
        </div>
      </div>

      <div className="mt-12 max-w-7xl mx-auto px-4">
        <SmallHeader title="Browse by Category" color="#105F7A" />
        <HelpClient />
      </div>

      <div className="lg:mt-22 mt-10">
        <SectionHeader
          title="Popular Questions"
          subtitle="Everything you need to know about us"
        />
        <FAQ data={dealerFaqs} />
      </div>
    </div>
  );
}

export default Page;
