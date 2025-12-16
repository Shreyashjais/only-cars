import Image from "next/image";
import Link from "next/link";
import { carCardData } from "@/utils/constant";

function SimilarCards() {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-semibold mb-6">
        Similar Cars You Might Like
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {carCardData.slice(0, 3).map((car) => (
          <Link
            key={car.id}
            href={`/buyCars/${car.slug}`}
            className="group rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition active:scale-95 duration-200"
          >
            <div className="relative h-44 w-full">
              <Image
                src={car.image}
                alt={car.title}
                loading="lazy"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4 space-y-2">
              <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition">
                {car.title}
              </h3>
              <div className="text-lg font-bold text-blue-600">
                ₹ {car.price}
              </div>
              <div className="text-sm text-gray-500">
                {car.kms} • {car.fuel} •{" "}
                {car.transmission === "Automatic" ? "Auto" : "Manual"}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default SimilarCards;
