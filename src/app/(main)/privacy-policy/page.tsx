import FooterPagesHeader from "@/components/footerPages/footerpagesHeader";
import PrivacyPolicyClient from "@/components/privacy/privacyPolicyClient";
import Image from "next/image";

function Page() {
  return (
    <div className="bg-white py-6 lg:py-15 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex lg:flex-row flex-col items-center">
          <FooterPagesHeader
            title="Privacy "
            highlight="Policy"
            description="Last updated: March 2026"
            alignLeft
          />

          <Image
            src="/assets/privacy.jpg"
            alt="Privacy Policy"
            width={500}
            height={350}
            priority
            className="mx-auto"
          />
        </div>
        <PrivacyPolicyClient />
      </div>
    </div>
  );
}

export default Page;
