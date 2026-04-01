import { NewsItem } from "@/utils/interface";
import Image from "next/image";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FiClock } from "react-icons/fi";

interface Props {
  item: NewsItem;
}

export default function NewsCard({ item }: Props) {
  return (
    <article className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-primary transition flex flex-col h-full">
      
      <div className="relative h-[200px] w-full overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />

        <div className="bg-[#3bba69] text-white text-xs px-2 py-1 rounded-md absolute top-2 left-2">
          {item.category}
        </div>
      </div>

      <div className="p-5 flex flex-col grow">
        <h3 className="text-[#0051ad] text-lg font-semibold mt-3 line-clamp-1">
          {item.title}
        </h3>

        <p className="text-gray-500 text-sm mt-2 line-clamp-2">{item.description}</p>

        <div className="flex justify-between items-center mt-auto pt-6 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <FaRegCalendarAlt className="text-primary text-sm" />
            <span>{item.date}</span>
          </div>

          <div className="flex items-center gap-2">
            <FiClock className="text-primary text-sm" />
            <span>{item.readTime}</span>
          </div>
        </div>
      </div>
    </article>
  );
}