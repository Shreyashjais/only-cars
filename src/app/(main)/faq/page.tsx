import FooterPagesHeader from "@/components/footerPages/footerpagesHeader";
import FAQ from "@/components/general/faq";
import SmallHeader from "@/components/general/smallHeader";
import { faqData } from "@/utils/constant";
import Image from "next/image";

function page() {
  return (
    <div className="bg-white py-10 lg:py-15">
      <div className="max-w-7xl mx-auto items-start">
        <div className="flex lg:flex-row  flex-col items-center">
        <FooterPagesHeader title="Frequently Asked " highlight="Questions" alignLeft/>
        <Image
            src="/assets/faq.jpg"
            alt="FAQ"
            width={500}
            height={350}
            priority
            className="mx-auto"
          />
        </div>
      
      </div>
      <div className="mt-12 max-w-7xl mx-auto">
        <div className="mt-5">
          <SmallHeader title="Buying" color="#105F7A" />
          <FAQ data={faqData.buying} />
        </div>
        <div className="mt-5">
          <SmallHeader title="Selling" color="#105F7A" />
          <FAQ data={faqData.selling} />
        </div>
        <div className="mt-5">
          <SmallHeader title="Finance" color="#105F7A" />
          <FAQ data={faqData.finance} />
        </div>
      </div>
    </div>
  );
}

export default page;
