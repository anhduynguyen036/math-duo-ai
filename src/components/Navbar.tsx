"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChartColumn, House } from "lucide-react";

const links = [
  { href: "/", label: "Trang chủ", icon: House },
  { href: "/dashboard", label: "Dashboard", icon: ChartColumn },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-indigo-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-1 whitespace-nowrap px-2 py-4 lg:[@media(max-height:849px)]:py-2 min-[360px]:px-4 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="flex items-center gap-1 rounded-xl text-base font-black tracking-tight text-slate-900 focus-visible:outline-indigo-600 min-[360px]:text-lg sm:gap-2 sm:text-2xl"
        >
          <svg viewBox="0 0 48 48" aria-hidden="true" className="size-8 sm:size-11">
            <path d="M24 7v8" stroke="#4f46e5" strokeWidth="4" />
            <circle cx="24" cy="6" r="4" fill="#ffb629" />
            <rect x="1" y="21" width="46" height="13" rx="6" fill="#9891ff" />
            <rect x="5" y="12" width="38" height="31" rx="13" fill="#5145e5" />
            <rect x="10" y="18" width="28" height="19" rx="9" fill="white" />
            <path d="M18 25v3m12-3v3" stroke="#342e84" strokeLinecap="round" strokeWidth="4" />
            <path d="M21 31q3 3 6 0" fill="none" stroke="#342e84" strokeLinecap="round" strokeWidth="2" />
          </svg>
          <span>MathDuo <span className="text-indigo-600">AI</span></span>
        </Link>
        <nav aria-label="Điều hướng chính" className="flex gap-1 sm:gap-2">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="flex min-h-11 items-center gap-2 rounded-xl px-1.5 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-100 focus-visible:outline-indigo-600 aria-[current=page]:bg-indigo-50 aria-[current=page]:text-indigo-700 min-[390px]:px-2 min-[390px]:text-sm sm:px-5 sm:text-base"
            >
              <Icon aria-hidden="true" className="hidden size-5 sm:block" strokeWidth={2.4} />
              {href === "/" && pathname !== "/" ? "Về trang chủ" : label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
