"use client";

import { features } from "@/utils/constant";
import CustomInput from "../general/customInput";
import { useForm, RegisterOptions } from "react-hook-form";
import { validationRules } from "@/utils/validations";

const color = "#0f6f7c";
const lightBg = `${color}15`;

interface DealerFormFields {
  name: string;
  dealership: string;
  email: string;
  phone: string;
  location: string;
  message?: string;
}

export default function DealerForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DealerFormFields>();

  const onSubmit = (data: DealerFormFields) => {
    console.log("Dealer Form:", data);
  };

  return (
    <section className="bg-white py-10 lg:py-20 px-6 ">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <span
            style={{ backgroundColor: lightBg }}
            className="text-[#0f6f7c] font-semibol text-sm px-4 py-2 rounded-full"
          >
            Dealer Partner Program
          </span>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mt-6 leading-tight">
            Drive Your Sales to{" "}
            <span className="text-[#0051AD]">New Heights!</span>
          </h1>

          <p className="text-gray-500 mt-6 max-w-lg">
            Connect with more buyers — Over{" "}
            <span className="text-[#0051AD] font-semibold">304,496</span> Cars
            listed as sold and counting! Join the success today!
          </p>

          <div className="mt-10 space-y-6">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={index} className="flex gap-4">
                  <div
                    className="p-3 rounded-xl flex items-center justify-center mb-4 text-[#0f6f7c]"
                    style={{ backgroundColor: lightBg }}
                  >
                    <Icon className="text-xl"  />
                  </div>

                  <div className=" flex flex-col">
                    <h4 className="text-[#21282C] font-semibold">
                      {item.title}
                    </h4>
                    <p className="text-gray-500 text-sm mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-gray-500 mt-8 text-sm">
            Ready to get started? Email us at{" "}
            <span className="text-[#0051AD] font-semibold">
              sellmorecars@onlycars.in
            </span>{" "}
            or simply submit your details here
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-[#21282C]">
            Get Started Today
          </h2>

          <p className="text-gray-500 text-sm mt-1 mb-6">
            Fill in your details and we&apos;ll be in touch
          </p>

          <form
            className="grid grid-cols-2 gap-4"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="lg:col-span-1 col-span-2">
              <CustomInput
                label="Full Name"
                placeholder="John Smith"
                {...register(
                  "name",
                  validationRules.name as RegisterOptions<
                    DealerFormFields,
                    "name"
                  >
                )}
                error={errors.name?.message}
              />
            </div>

            <div className="lg:col-span-1 col-span-2">
              <CustomInput
                label="Dealership Name"
                placeholder="Your dealership"
                {...register("dealership", {
                  required: "Dealership name is required",
                })}
                error={errors.dealership?.message}
              />
            </div>

            <div className="col-span-2">
              <CustomInput
                label="Email"
                placeholder="you@dealership.com"
                type="email"
                {...register(
                  "email",
                  validationRules.email as RegisterOptions<
                    DealerFormFields,
                    "email"
                  >
                )}
                error={errors.email?.message}
              />
            </div>
            <div className="lg:col-span-1 col-span-2">
              <CustomInput
                label="Phone"
                placeholder="+91 400 000 0001"
                {...register(
                  "phone",
                  validationRules.phone as RegisterOptions<
                    DealerFormFields,
                    "phone"
                  >
                )}
                error={errors.phone?.message}
              />
            </div>
            <div className="lg:col-span-1 col-span-2">
              <CustomInput
                label="Location"
                placeholder="City, State"
                {...register("location", {
                  required: "Location is required",
                })}
                error={errors.location?.message}
              />
            </div>

            <div className="col-span-2">
              <label className="text-xs md:text-sm font-medium text-gray-700">
                Message (optional)
              </label>

              <textarea
                rows={4}
                {...register("message")}
                placeholder="Tell us about your dealership..."
                className="w-full mt-2 rounded-xl border border-gray-300 px-3 py-2 resize-none outline-none
                transition-all duration-200 text-sm md:text-base
                placeholder:text-xs md:placeholder:text-sm
                focus:border-[#0051AD]"
              />
            </div>

            <button
              type="submit"
              className="col-span-2 bg-[#0051AD] w-full h-10 lg:h-12 cursor-pointer text-white
               font-semibold px-4 rounded-lg transition active:scale-95"
            >
              Submit Details
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
