import DisclaimerClient from "@/components/disclaimer/disclaimerClient";
import FooterPagesHeader from "@/components/footerPages/footerpagesHeader";
import Image from "next/image";

export default function Page() {
  return (
    <div className="bg-white py-5 lg:py-15 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex lg:flex-row flex-col items-center">
          <FooterPagesHeader
            highlight="Disclaimer"
            description="Last updated: March 2026"
            alignLeft
          />
          <Image
            src="/assets/disclaimer.jpg"
            alt="Disclaimer"
            width={500}
            height={350}
            priority
            className="mx-auto"
          />
        </div>
        <DisclaimerClient />
      </div>
    </div>
  );
}
