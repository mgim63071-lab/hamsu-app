"use client";

import { useEffect, useState } from "react";

export const steps = [
  ["machine", "함수란?"],
  ["define", "정의와 호출"],
  ["param", "매개변수·return"],
  ["list", "리스트"],
  ["dict", "딕셔너리"],
  ["recap", "한눈에 정리"],
  ["quiz", "퀴즈 풀기"],
] as const;

// 데스크톱: 왼쪽에 따라다니는 진도 목록 / 모바일: 위에 붙는 가로 목록
export function SectionNav() {
  const [active, setActive] = useState<string>(steps[0][0]);

  useEffect(() => {
    const els = steps.map(([id]) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="목차" className="sticky top-0 z-30 -mx-4 border-b-[1.5px] border-ink bg-paper px-4 lg:top-8 lg:z-auto lg:mx-0 lg:self-start lg:border-0 lg:bg-transparent lg:px-0 lg:pt-14">
      <ol className="m-0 flex list-none gap-1 overflow-x-auto p-0 py-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:py-0">
        {steps.map(([id, label], i) => {
          const on = active === id;
          return (
            <li key={id} className="shrink-0">
              <a href={`#${id}`} aria-current={on ? "location" : undefined} className={`flex items-center gap-2.5 rounded-full px-3 py-2 text-sm font-bold no-underline lg:rounded-md lg:px-2 ${on ? "bg-marker text-on-marker" : "text-ink-soft hover:bg-marker-wash hover:text-ink"}`}>
                <span className={`grid h-6 w-6 place-items-center rounded-full border-[1.5px] font-code text-xs tabular-nums ${on ? "border-ink" : "border-rule"}`}>{i + 1}</span>
                {label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
