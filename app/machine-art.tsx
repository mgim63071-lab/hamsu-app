import { Gear } from "./icons";

// 첫 화면 일러스트: 입력 4 → 함수 기계(n * 2) → 출력 8
export function MachineArt() {
  return (
    <div className="panel relative mx-auto w-full max-w-[34rem] p-4 sm:p-6" role="img" aria-label="숫자 4를 함수 기계에 넣으면 n 곱하기 2를 계산해 8이 나오는 그림">
      <div className="slip grid grid-cols-[auto_1fr_auto_1fr_auto] items-center gap-x-2 px-4 py-10 sm:gap-x-3 sm:px-6">
        <div className="grid h-14 min-w-14 place-items-center rounded-lg border-[1.5px] border-ink bg-marker px-2 font-code text-2xl font-semibold text-on-marker">4</div>
        <svg viewBox="0 0 60 12" className="h-3 w-full text-ink" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 6h54M50 1l6 5-6 5" /></svg>
        <div className="grid min-h-28 w-24 place-items-center rounded-xl border-2 border-dashed border-leaf bg-leaf-soft px-2 text-center text-leaf sm:w-32">
          <div>
            <Gear size={34} className="mx-auto" />
            <div className="mt-1 font-code text-sm font-semibold">n * 2</div>
          </div>
        </div>
        <svg viewBox="0 0 60 12" className="h-3 w-full text-ink" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 6h54M50 1l6 5-6 5" /></svg>
        <div className="grid h-14 min-w-14 place-items-center rounded-lg border-[1.5px] border-ink bg-sheet px-2 font-code text-2xl font-semibold">8</div>
      </div>
      <div className="mt-3 grid grid-cols-3 text-center font-hand text-[22px] leading-none text-ink-soft" aria-hidden="true">
        <span>입력 (인자)</span>
        <span>함수</span>
        <span>출력 (return)</span>
      </div>
    </div>
  );
}
