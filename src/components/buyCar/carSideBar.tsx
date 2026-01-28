import { CarPrice } from "@/utils/interface";
import CarPriceCard from "./carPriceCard";

type Props = {
  car: CarPrice;
};

export default function CarSidebar({ car }: Props) {
  return (
    <div className="col-span-3 lg:col-span-1">
      <CarPriceCard car={car} />
    </div>
  );
}
