import FooterPagesHeader from "@/components/footerPages/footerpagesHeader";
import RefundPolicyClient from "@/components/refund/refundClient";
import Image from "next/image";

function Page() {
  return (
    <div className="bg-white py-6 lg:py-3 px-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex lg:flex-row flex-col lg:items-center">
          <FooterPagesHeader
            title="Refund "
            highlight="Policy"
            description="Last updated: March 2026"
            alignLeft
          />

          <Image
            src="/assets/refund.png"
            alt="Refund Policy"
            width={500}
            height={350}
            priority
            className="mx-auto"
          />
        </div>
        <RefundPolicyClient />
      </div>
    </div>
  );
}

export default Page;