"use client";

import Link from "next/link";

interface HeroHeaderProps {
  badge?: string;
  title?: string;
  highlight?: string;
  description?: string;
  buttonText?: string;
  color?: string;
  alignLeft?: boolean;
  href?: string;
}

export default function FooterPagesHeader({
  badge,
  title,
  highlight,
  description,
  buttonText,

  color = "#0f6f7c",
  alignLeft = false,
  href
}: HeroHeaderProps) {
  const lightBg = `${color}15`;

  return (
    <div
      className={`flex flex-col gap-2 ${
        alignLeft
          ? "items-start text-left"
          : "items-center text-center"
      }`}
    >
      {badge && (
        <span
          style={{ backgroundColor: lightBg, color }}
          className="font-semibold text-sm px-4 py-2 rounded-full"
        >
          {badge}
        </span>
      )}

      <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mt-6 leading-tight">
        {title}
        {highlight && <span className="text-[#0051AD]">{highlight}</span>}
      </h1>

      {description && (
        <p
          className={`text-gray-500 mt-3 max-w-2xl ${
            alignLeft ? "" : "text-center"
          }`}
        >
          {description}
        </p>
      )}

{buttonText && href && (
  <Link
    href={href}
    className="inline-flex items-center justify-center bg-[#0051AD] mt-2 h-10 lg:h-12 text-white font-semibold px-4 rounded-xl transition active:scale-95"
  >
    {buttonText}
  </Link>
)}
    </div>
  );
}