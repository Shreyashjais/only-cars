"use client";

interface StatsItem {
  icon: React.ReactNode;
  count: string | number;
  label: string;
}

interface StatsCardProps {
  data: StatsItem[];
  bgImage?: string;
}

export default function StatsCard({
  data,
  bgImage = "/assets/statsCar.jpg",
}: StatsCardProps) {
  return (
    <div
      className="relative mt-10 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url('${bgImage}')` }}
    >
      <div className="absolute inset-0 bg-black/90" />

      <div className="relative max-w-6xl mx-auto p-12">
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {data.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center text-center py-4"
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span className="text-white text-4xl font-bold">
                    {item.count}
                  </span>
                </div>

                <p className="mt-2 text-white text-sm md:text-lg px-4 py-2 bg-[#333333] border border-gray-800">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}