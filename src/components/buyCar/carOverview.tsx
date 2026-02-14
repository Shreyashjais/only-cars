import { CarDetail } from "@/utils/interface";
import { specIcons } from "@/utils/constant";

interface Props {
  car: CarDetail;
}

export default function CarOverview({ car }: Props) {
  return (
    <section>
      <h2 className="text-xl md:text-2xl font-semibold mb-4">Overview</h2>

      <p className="text-gray-600 text-sm lg:text-lg leading-relaxed max-w-4xl mb-10">
        {car.overview.description}
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-6">
        {car.specs.map((spec, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="text-[#0051AD] text-xl mt-1">
              {specIcons[spec.icon]}
            </div>

            <div className="text-sm">
              <div className="text-gray-500">{spec.label}</div>
              <div className="font-semibold text-gray-800">
                {spec.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
