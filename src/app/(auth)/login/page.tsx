"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaCarSide, FaEye, FaEyeSlash } from "react-icons/fa6";
import { useForm, RegisterOptions } from "react-hook-form";
import { validationRules } from "@/utils/validations";

interface LoginForm {
  phone: string;
  password: string;
}

export default function Page() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  const onSubmit = (data: LoginForm) => {
    console.log("Form Data:", data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F5FA] p-6 lg:p-10">
      <div className="w-full max-w-6xl bg-white rounded-xl shadow-lg grid grid-cols-1 lg:grid-cols-2 overflow-hidden lg:min-h-[650px]">
        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 mb-6 cursor-pointer w-fit"
          >
            <div className="bg-[#0051ad] p-2 rounded-lg">
              <FaCarSide className="text-white text-xl" />
            </div>
            <h2 className="text-2xl font-bold">
              Only<span className="text-[#0051ad]">Cars</span>
            </h2>
          </Link>

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <input
                type="tel"
                placeholder="PHONE NUMBER"
                className="w-full border-b border-gray-300 py-3 outline-none focus:border-[#0051AD] transition"
                {...register(
                  "phone",
                  validationRules.phone as RegisterOptions<LoginForm, "phone">
                )}
              />

              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="PASSWORD"
                className="w-full border-b border-gray-300 py-3 outline-none focus:border-[#0051AD] transition"
                {...register(
                  "password",
                  validationRules.password as RegisterOptions<
                    LoginForm,
                    "password"
                  >
                )}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                {showPassword ? (
                  <FaEye className="text-gray-400" />
                ) : (
                  <FaEyeSlash className="text-gray-400" />
                )}
              </button>

              {errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="px-4 py-3 mt-6 w-full text-sm active:scale-95 duration-200 transition-all bg-[#0051AD] text-white rounded-lg cursor-pointer font-medium hover:shadow-md"
            >
              LOGIN
            </button>
          </form>

          <p className="text-sm text-gray-500 mt-8 text-center">
            Don&apos;t have an account?{" "}
            <Link href="/signUp" className="text-[#0051AD] font-medium">
              SignUp
            </Link>
          </p>
        </div>

        <div className="relative hidden md:block h-full">
          <Image
            src="/assets/loginBanner.jpg"
            alt="Cars banner"
            fill
            priority
            className="object-cover"
          />

          <div className="absolute inset-0 bg-[#0051AD]/10 flex flex-col justify-between text-white p-12">
            <div>
              <h3 className="text-3xl text-left mb-2">Welcome to</h3>
              <div className="text-5xl font-semibold text-left">Only Cars</div>
            </div>

            <div className="text-left">
              <p className="text-lg font-light">
                Buy or sell your next car with confidence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
