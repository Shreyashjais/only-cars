import Image from "next/image";
import Link from "next/link";

interface Car {
  id: string;
  slug: string;
  image: string;
  title: string;
  price: string;
  kms: string;
  fuel: string;
  transmission: string;
}

export default function SimilarCarCard({ car }: { car: Car }) {
  return (
    <Link
      href={`/buyCars/${car.slug}`}
      className="group rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition active:scale-95 duration-200 block"
    >
      <div className="relative h-44 w-full">
        <Image
          src={car.image}
          alt={car.title}
          fill
          sizes="(max-width: 1024px) 100vw, 350px"
          className="object-cover"
        />
      </div>

      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-gray-900">{car.title}</h3>
        <div className="text-lg font-bold text-[#0051AD]">₹ {car.price}</div>
        <div className="text-sm text-gray-500">
          {car.kms} • {car.fuel} •
          {car.transmission === "Automatic" ? "Auto" : "Manual"}
        </div>
      </div>
    </Link>
  );
}
