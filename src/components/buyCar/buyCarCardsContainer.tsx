import { carCardData } from "@/utils/constant";
import CarCard from "./carCard";

function BuyCarCardsContainer() {
  return (
    <div className="w-full grid auto-rows-fr gap-x-4 gap-y-8 md:gap-y-7 lg:gap-y-20
      grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {carCardData.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}

export default BuyCarCardsContainer;
