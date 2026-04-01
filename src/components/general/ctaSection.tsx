"use client";

import SectionHeader from "./sectionHeader";

type CTAProps = {
  title: string;
  subtitle: string;
  buttonText: string;
};

function CTASection({ title, subtitle, buttonText }: CTAProps) {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className=" py-10 lg:py-20 ">
      <div className="max-w-5xl mx-auto text-center px-6">
        <SectionHeader title={title} subtitle={subtitle} />
        <button
          onClick={scrollToTop}
          className="bg-[#0051AD] mt-6  h-10 lg:h-12 cursor-pointer text-white font-semibold px-4  rounded-lg transition active:scale-95"
        >
          {buttonText}
        </button>
      </div>
    </section>
  );
}

export default CTASection;
