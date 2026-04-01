import FooterPagesHeader from "@/components/footerPages/footerpagesHeader";
import ReturnPolicyClient from "@/components/return/returnPolicyClient";
import Image from "next/image";

function Page() {
  return (
    <div className="bg-white py-6 lg:py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center lg:flex-row">
          <FooterPagesHeader
            title="Returns "
            highlight="Policy"
            description="Your satisfaction is our priority. Here's everything you need to know about returns."
            alignLeft
          />
          <Image
            src="/assets/return.png"
            alt="Return Policy"
            width={500}
            height={350}
            priority
            className="mx-auto"
          />
        </div>
        <ReturnPolicyClient />
      </div>
    </div>
  );
}

export default Page;