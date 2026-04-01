"use client";

import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="flex flex-1 items-center justify-center px-6">
        <div className="text-center">
          <Image
            src="/assets/not-found.png"
            alt="Not Found"
            width={500}
            height={350}
            priority
            className="mx-auto"
          />
          <h1 className="text-4xl md:text-5xl font-bold text-[#21282C] mt-6">
            Oops! Page Not Found
          </h1>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Looks like this road leads nowhere. The page you&apos;re looking for
            might have been removed or never existed.
          </p>

          <div className="my-8">
            <Link
              href="/"
              className="inline-flex items-center justify-center bg-[#0051AD]
              text-white px-6 py-3 rounded-lg font-semibold
              hover:bg-[#003f86] transition active:scale-95"
            >
              Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
