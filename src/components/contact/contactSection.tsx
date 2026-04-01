"use client";

import { contactInfoCards } from "@/utils/constant";
import CustomInput from "../general/customInput";
import { useForm, RegisterOptions } from "react-hook-form";
import { validationRules } from "@/utils/validations";

const color = "#0f6f7c";
const lightBg = `${color}15`;

interface ContactFormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormFields>();

  const onSubmit = (data: ContactFormFields) => {
    console.log("Contact form:", data);
  };

  return (
    <section className="bg-white py-6 lg:py-20 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 mt-4 items-start">
        <div className="space-y-8 my-10">
          {contactInfoCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={index} className="flex gap-4 items-start">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-[#0f6f7c]"
                  style={{ backgroundColor: lightBg }}
                >
                  <Icon className="text-xl" />
                </div>

                <div>
                  <h4 className="text-[#21282C] font-semibold">{item.title}</h4>

                  <p className="text-gray-700 text-sm">{item.value}</p>

                  <p className="text-gray-500 text-sm">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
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
                    ContactFormFields,
                    "name"
                  >
                )}
                error={errors.name?.message}
              />
            </div>
            <div className="lg:col-span-1 col-span-2">
              <CustomInput
                label="Email"
                placeholder="john@example.com"
                type="email"
                {...register(
                  "email",
                  validationRules.email as RegisterOptions<
                    ContactFormFields,
                    "email"
                  >
                )}
                error={errors.email?.message}
              />
            </div>

            <div className="col-span-2">
              <CustomInput
                label="Subject"
                placeholder="How can we help?"
                {...register("subject", {
                  required: "Subject is required",
                })}
                error={errors.subject?.message}
              />
            </div>

            <div className="col-span-2">
              <label className="text-xs md:text-sm font-medium text-gray-700">
                Message
              </label>

              <textarea
                rows={5}
                {...register(
                  "message",
                  validationRules.message as RegisterOptions<
                    ContactFormFields,
                    "message"
                  >
                )}
                placeholder="Tell us more..."
                className={`w-full mt-2 rounded-xl border px-3 py-2 resize-none outline-none
  transition-all duration-200 text-sm md:text-base
  ${
    errors.message
      ? "border-red-500 focus:border-red-500"
      : "border-gray-300 focus:border-[#0051AD]"
  }`}
              />

              {errors.message && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="col-span-2 bg-[#0051AD] w-full h-10 lg:h-12 cursor-pointer text-white
               font-semibold px-4 rounded-lg transition active:scale-95"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
