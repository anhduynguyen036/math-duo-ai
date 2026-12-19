"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight, BookOpen, Divide, GraduationCap, Minus, Plus, Shapes, X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { MATH_TOPICS, type DifficultyLevel, type MathTopic } from "@/types/math";

const levels = [
  { value: "easy", label: "Dễ" },
  { value: "medium", label: "Vừa" },
  { value: "hard", label: "Khó" },
] as const;

const artwork = {
  addition: { icon: Plus, tint: "bg-emerald-100", color: "text-emerald-700", tile: "bg-emerald-500 shadow-emerald-700" },
  subtraction: { icon: Minus, tint: "bg-sky-100", color: "text-sky-700", tile: "bg-sky-500 shadow-sky-700" },
  multiplication: { icon: X, tint: "bg-violet-100", color: "text-violet-700", tile: "bg-violet-500 shadow-violet-700" },
  division: { icon: Divide, tint: "bg-amber-100", color: "text-amber-800", tile: "bg-amber-500 shadow-amber-700" },
  word_problem: { icon: BookOpen, tint: "bg-rose-100", color: "text-rose-700", tile: "bg-rose-500 shadow-rose-700" },
} satisfies Record<MathTopic, { icon: typeof Plus; tint: string; color: string; tile: string }>;

function SpaceTutor() {
  return (
    <svg aria-hidden="true" viewBox="0 0 480 260" className="w-64 shrink-0 sm:w-[43%] lg:[@media(max-height:849px)]:max-h-[28vh]">
      <defs>
        <linearGradient id="shell" x2=".28" y2="1">
          <stop offset=".35" stopColor="white" />
          <stop offset="1" stopColor="#b4cbff" />
        </linearGradient>
        <linearGradient id="visor" x2="0" y2="1">
          <stop stopColor="#363478" />
          <stop offset="1" stopColor="#121442" />
        </linearGradient>
        <path id="spark" d="M0-12Q1-1 10 0Q1 1 0 12Q-1 1-10 0Q-1-1 0-12" />
      </defs>

      {/* Quỹ đạo và hành tinh */}
      <ellipse cx="250" cy="140" rx="224" ry="77" transform="rotate(-16 250 140)"
        stroke="white" strokeOpacity=".35" strokeDasharray="6 7" fill="none" />
      <g transform="translate(91 77) rotate(-27)">
        <circle r="32" fill="#ff9d55" />
        <path d="M-32 0a32 32 0 0 1 64 0q-32 9-64 0" fill="#ffce66" />
        <path d="M-27-6C-110 12 110 12 27-6" stroke="#fff2b0" strokeWidth="7" fill="none" />
        <ellipse cx="-5" cy="-21" rx="10" ry="4" fill="#ffeb9c" />
      </g>
      <g fill="#fff3ac">
        <use href="#spark" x="169" y="38" />
        <use href="#spark" x="425" y="84" />
        <use href="#spark" x="61" y="206" />
        <use href="#spark" x="340" y="216" />
      </g>
      <g fill="white" opacity=".8">
        <circle cx="133" cy="138" r="3" /><circle cx="367" cy="30" r="4" />
        <circle cx="25" cy="96" r="4" /><circle cx="441" cy="175" r="3" />
      </g>
      <g fill="none" strokeWidth="9" strokeLinecap="round">
        <path d="M107 185l26 10m-8-18-10 26" stroke="#65f8da" />
        <path d="M382 177l30-10m-19-7v0m8 24v0" stroke="#ffbbdc" />
      </g>

      {/* Gia sư rô-bốt */}
      <ellipse cx="243" cy="244" rx="64" ry="6" fill="#312193" opacity=".3" />
      <g transform="rotate(-10 251 132)">
        <g fill="url(#shell)">
          <ellipse cx="184" cy="164" rx="18" ry="35" transform="rotate(40 184 164)" />
          <ellipse cx="337" cy="134" rx="18" ry="36" transform="rotate(42 337 134)" />
          <path d="M198 144q-3 81 54 81t50-81Z" />
        </g>
        <path d="M224 176q26 6 52 0" stroke="#5b60ef" strokeWidth="17" strokeLinecap="round" />
        <path d="M243 177l7 6 8-6" stroke="#83fcff" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M250 55V24" stroke="white" strokeWidth="7" />
        <circle cx="250" cy="24" r="12" fill="#ffbc2f" />
        <circle cx="247" cy="20" r="5" fill="#fff3ae" />
        <rect x="156" y="76" width="188" height="53" rx="22" fill="#87b1ff" />
        <rect x="164" y="71" width="172" height="61" rx="25" fill="#4747d9" />
        <rect x="174" y="41" width="152" height="119" rx="53" fill="url(#shell)" />
        <rect x="187" y="60" width="126" height="83" rx="38" fill="url(#visor)" />
        <path d="M203 88q7-18 31-18" stroke="#6268bd" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M222 94v12m56-12v12" stroke="#69f8ff" strokeWidth="12" strokeLinecap="round" />
        <path d="M240 112q10 13 20 0" stroke="#69f8ff" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M207 116h9m68 0h9" stroke="#ff98c7" strokeWidth="6" strokeLinecap="round" />
      </g>
      <path d="M351 79l9-15m4 25 18-4" stroke="#ffdf70" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function TopicArt({ id }: { id: MathTopic }) {
  const { icon: Icon, tint, tile, color } = artwork[id];

  return (
    <div aria-hidden="true" className={`relative grid w-[30%] shrink-0 place-items-center overflow-hidden min-[480px]:h-28 min-[480px]:w-full sm:h-32 lg:[@media(max-height:849px)]:h-24 ${tint} ${color}`}>
      <svg viewBox="0 0 200 120" className="absolute h-full w-full fill-current opacity-25">
        <path d="M39 21q1 10 10 11-9 1-10 11-1-10-10-11 9-1 10-11M158 76q1 10 10 11-9 1-10 11-1-10-10-11 9-1 10-11" />
        <circle cx="163" cy="33" r="5" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="46" cy="84" r="4" />
      </svg>
      <span className={`grid size-13 -translate-y-1 -rotate-6 place-items-center rounded-2xl text-white shadow-[0_5px_0] motion-safe:transition-transform group-hover:rotate-0 min-[480px]:size-16 min-[480px]:rounded-[1.2rem] ${tile}`}>
        <Icon size={40} strokeWidth={id === "word_problem" ? 2.5 : 4.5} />
      </span>
    </div>
  );
}

export default function HomePage() {
  const [level, setLevel] = useState<DifficultyLevel>("easy");

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-7xl shrink-0 px-4 pt-5 pb-14 text-slate-900 sm:px-8 sm:pt-8 lg:px-12 lg:[@media(max-height:849px)]:pt-4 lg:[@media(max-height:849px)]:pb-5">
        <section className="flex flex-col items-center justify-between overflow-hidden rounded-[2rem] bg-linear-to-br from-indigo-700 via-indigo-600 to-violet-500 px-5 pt-7 text-center text-white sm:flex-row sm:px-8 sm:pt-0 sm:text-left lg:px-12">
          <div className="sm:py-9 lg:py-11 lg:[@media(max-height:849px)]:py-5">
            <p className="flex items-center justify-center gap-2 text-xs font-bold tracking-widest text-indigo-100 uppercase sm:justify-start sm:text-sm">
              <GraduationCap aria-hidden="true" size={22} /> Toán tiểu học
            </p>
            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl lg:[@media(max-height:849px)]:text-5xl lg:[@media(max-height:849px)]:mt-2">
              Học Toán <span className="whitespace-nowrap text-amber-200">thật vui!</span>
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-indigo-50 lg:text-lg lg:[@media(max-height:849px)]:text-base lg:[@media(max-height:849px)]:mt-2">
              Chọn chủ đề em thích và thử sức nhé! Khi gặp bài khó, gia sư AI sẽ gợi ý từng bước cho em.
            </p>
          </div>
          <SpaceTutor />
        </section>

        <section className="mt-8 sm:mt-10 lg:[@media(max-height:849px)]:mt-5" aria-labelledby="topics">
          <div className="mb-5 lg:[@media(max-height:849px)]:mb-3 flex flex-wrap items-center justify-between gap-4">
            <h2 id="topics" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              <Shapes aria-hidden="true" className="size-8 text-indigo-600" strokeWidth={2.5} />
              Chọn chủ đề
            </h2>
            <fieldset className="flex items-center gap-2 text-sm font-semibold text-slate-600 sm:gap-3">
              <legend className="sr-only">Mức độ luyện tập</legend>
              <span aria-hidden="true">Mức độ</span>
              <div className="flex rounded-2xl border border-slate-200 bg-white p-1">
                {levels.map(({ value, label }) => (
                  <label key={value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="difficulty"
                      value={value}
                      checked={level === value}
                      onChange={() => setLevel(value)}
                      className="peer sr-only"
                    />
                    <span className="block rounded-xl px-3 py-2.5 transition-colors peer-checked:bg-indigo-600 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-indigo-600 hover:bg-indigo-50 sm:px-5">
                      {label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <ul className="grid gap-4 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:gap-5">
            {MATH_TOPICS.map(({ id, name, shortDesc }) => (
              <li key={id}>
                <Link
                  href={`/practice/${id}?difficulty=${level}`}
                  prefetch={false}
                  className="group flex h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-lg focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 motion-safe:transition motion-safe:hover:-translate-y-1 min-[480px]:flex-col"
                >
                  <TopicArt id={id} />
                  <div className="flex flex-1 flex-col p-4 sm:p-5 lg:p-4 xl:p-5 lg:[@media(max-height:849px)]:py-3">
                    <h3 className="text-xl font-extrabold tracking-tight">
                      {id === "word_problem" ? "Toán Thực Tế" : name}
                    </h3>
                    <p className="mt-1 mb-3 text-sm leading-relaxed text-slate-600 sm:mt-2 sm:mb-5 lg:[@media(max-height:849px)]:mt-1 lg:[@media(max-height:849px)]:mb-3">{shortDesc}</p>
                    <span className={`mt-auto flex items-center justify-between font-bold ${artwork[id].color}`}>
                      Luyện tập
                      <ArrowRight aria-hidden="true" size={20} strokeWidth={2.5} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
