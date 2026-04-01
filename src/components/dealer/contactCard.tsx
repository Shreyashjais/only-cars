import SectionHeader from "../general/sectionHeader";
import Image from "next/image";
import { contactDetails } from "@/utils/constant";

function ContactCards() {
  return (
    <div className="mt-20">
      <SectionHeader
        title="Contact Our Regional Teams"
        subtitle="Get in touch with a representative in your area"
      />
         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-7xl mx-auto my-10 ">
        {contactDetails.map((person, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl text-center p-6 mx-6 md:mx-1 hover:shadow-xl transition"
          >
            <div className="flex justify-center mb-4">
              <Image
                src={person.pic}
                alt={person.name}
                width={100}
                height={100}
                className="rounded-full object-cover"
              />
            </div>

            <h3 className="text-xl font-semibold">{person.name}</h3>
            <p className="text-gray-500 text-sm mb-4">{person.designation}</p>

            <div className="text-sm text-gray-600 space-y-1">
              <p>{person.phone}</p>
              <p className="text-[#0051AD]">{person.email}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ContactCards;
