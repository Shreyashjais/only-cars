import ContactSection from "@/components/contact/contactSection";
import FooterPagesHeader from "@/components/footerPages/footerpagesHeader";
import Image from "next/image";

function page() {
  return (
    <div className="bg-white py-6 lg:py-15 ">
      <div className="max-w-6xl mx-auto  items-start px-4">
        <div className="flex items-center flex-col lg:flex-row">
          <FooterPagesHeader
            title="Get in "
            highlight="Touch"
            description="We'd love to hear from you. Reach out and our team will respond promptly."
            alignLeft
          />
          <Image
            src="/assets/contactUs.jpg"
            alt="Contact Us"
            width={500}
            height={350}
            priority
            className="mx-auto"
          />
        </div>
      </div>
      <ContactSection />
    </div>
  );
}

export default page;
