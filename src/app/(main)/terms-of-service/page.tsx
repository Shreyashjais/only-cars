import FooterPagesHeader from "@/components/footerPages/footerpagesHeader";
import TermsClient from "@/components/terms/termsClient";
import Image from "next/image";

function Page() {
  return (
    <div className="bg-white py-6 lg:py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex lg:flex-row flex-col items-center">
          <FooterPagesHeader
            title="Terms of "
            highlight="Service"
            description="Last updated: March 2026"
            alignLeft
          />
          <Image
            src="/assets/terms.jpg"
            alt="Terms Of Services"
            width={400}
            height={350}
            priority
            className="mx-auto"
          />
        </div>
        <TermsClient />
      </div>
    </div>
  );
}

export default Page;
