import Image from "next/image";
import { MediaType } from "@/utils/interface";

interface Props {
  media: {
    type: MediaType;
    src: string;
  };
  slug: string;
}

export default function CarHeroMedia({ media, slug }: Props) {
  return (
    <div className="w-full h-[300px] lg:h-[420px] rounded-xl overflow-hidden">
      {media.type === "image" && (
        <Image
          src={media.src}
          alt={slug}
          width={1200}
          height={800}
          className="w-full h-full object-cover"
        />
      )}

      {media.type === "video" && (
        <video
          src={media.src}
          controls
          className="w-full h-full object-cover"
        />
      )}

      {media.type === "360" && (
        <video
          src={media.src}
          controls
          className="w-full h-full object-cover"
        />
      )}
    </div>
  );
}
