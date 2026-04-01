import Image from "next/image";
import { FaQuoteRight } from "react-icons/fa";
import { IoStar, IoStarHalf, IoStarOutline } from "react-icons/io5";

interface FeedbackType {
  name: string;
  pic: string;
  feedback: string;
  city?: string;
  rating: number;
}

export default function TestimonialCard({ data }: { data: FeedbackType }) {
  const filledStars = Math.floor(data.rating);
  const hasHalfStar = data.rating % 1 !== 0;
  const emptyStars = 5 - filledStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="relative bg-white shadow-md rounded-lg p-6 mx-5  border border-gray-200   h-[260px] flex flex-col justify-between">
      <div className="absolute -top-4 -left-6 w-16 h-16">
        <Image
          src={data.pic}
          alt={data.name}
          fill
          sizes="64px"
          priority
          className="rounded-md object-cover shadow-lg border-2 border-white"
        />
      </div>

      <div className="absolute -top-4 left-16 bg-[#FFFFFF] border p-2 border-gray-200 rounded-full text-gray-200 text-3xl font-bold select-none">
        <FaQuoteRight size={22} />
      </div>

      <div className="mt-10 flex-1">
        <p className="text-gray-600 italic leading-relaxed line-clamp-3">
          {data.feedback}
        </p>
      </div>

      <hr className="my-4 border-gray-200" />

      <div className="flex justify-between items-center ">
        <div>
          <h3 className="font-semibold text-lg text-gray-900">{data.name}</h3>
          <p className="text-sm text-blue-600">{data.city}</p>
        </div>

        <div className="flex">
          {[...Array(filledStars)].map((_, i) => (
            <IoStar key={`f-${i}`} className="text-[#105F7A] text-lg" />
          ))}

          {hasHalfStar && <IoStarHalf className="text-[#105F7A] text-lg" />}

          {[...Array(emptyStars)].map((_, i) => (
            <IoStarOutline key={`e-${i}`} className="text-gray-300 text-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}
