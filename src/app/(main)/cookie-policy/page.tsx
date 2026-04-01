import CookiePolicyClient from "@/components/cookie/cookiePolicyClient";
import FooterPagesHeader from "@/components/footerPages/footerpagesHeader";
import Image from "next/image";

export default function Page() {
  return (
    <div className="bg-white py-5 lg:py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex lg:flex-row flex-col items-center">
          <FooterPagesHeader
            title="Cookie "
            highlight="Policy"
            description="Last updated: March 2026"
            alignLeft
          />
          <Image
            src="/assets/cookie.jpg"
            alt="Broken car"
            width={400}
            height={350}
            priority
            className="mx-auto"
          />
        </div>
        <CookiePolicyClient />
      </div>
    </div>
  );
}
