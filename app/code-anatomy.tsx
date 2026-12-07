"use client";

import { useState } from "react";

type Part = { id: string; text: string; tone: string; title: string; desc: string };

const parts: Record<string, Part> = {
  def: { id: "def", text: "def", tone: "tok-kw", title: "def — 함수를 만든다", desc: "'define(정의하다)'의 줄임말이에요. def로 시작하면 \"지금부터 함수를 만들겠다\"는 뜻입니다." },
  name: { id: "name", text: "add", tone: "tok-name", title: "add — 함수 이름", desc: "함수에 붙이는 이름이에요. 나중에 이 이름으로 함수를 불러서(호출) 씁니다. 하는 일을 알 수 있는 이름이 좋아요." },
  params: { id: "params", text: "a, b", tone: "tok-param", title: "a, b — 매개변수", desc: "함수가 값을 받기 위해 괄호 안에 만들어 두는 '빈 상자'예요. 함수를 부를 때 넣은 값이 순서대로 여기에 들어옵니다." },
  colon: { id: "colon", text: ":", tone: "tok-sym", title: ": — 콜론", desc: "함수 첫 줄의 끝에는 반드시 콜론을 붙여요. 이제부터 함수 안쪽 내용이 시작된다는 신호입니다." },
  indent: { id: "indent", text: "    ", tone: "tok-indent", title: "들여쓰기 — 함수의 몸통", desc: "한 칸(스페이스 4칸) 안으로 들어간 줄들이 모두 이 함수 안에 속해요. 들여쓰기가 끝나면 함수도 끝납니다." },
  ret: { id: "ret", text: "return", tone: "tok-kw", title: "return — 값을 돌려준다", desc: "계산한 결과를 함수를 부른 곳으로 돌려주고 함수를 끝내요. return이 없으면 None이 돌아옵니다." },
  expr: { id: "expr", text: " a + b", tone: "tok-expr", title: "a + b — 돌려줄 값", desc: "return 뒤에 쓴 계산 결과가 돌아갑니다. 매개변수 a, b는 함수 안에서 일반 변수처럼 쓸 수 있어요." },
  call: { id: "call", text: "add", tone: "tok-name", title: "add(...) — 함수 호출", desc: "함수 이름 뒤에 괄호를 붙이면 만들어 둔 함수가 실행돼요. 이름만 쓰고 괄호가 없으면 실행되지 않습니다." },
  args: { id: "args", text: "3, 5", tone: "tok-param", title: "3, 5 — 인자", desc: "함수를 부를 때 괄호 안에 넣는 실제 값이에요. 첫 번째 값 3은 a로, 두 번째 값 5는 b로 들어갑니다." },
};

function Btn({ id, sel, onPick, children }: { id: string; sel: string; onPick: (id: string) => void; children?: React.ReactNode }) {
  const p = parts[id];
  return (
    <button type="button" onClick={() => onPick(id)} aria-pressed={sel === id} className={`tok ${p.tone} ${sel === id ? "tok-on" : ""}`}>
      {children ?? p.text}
    </button>
  );
}

export function CodeAnatomy() {
  const [sel, setSel] = useState<string>("def");
  const cur = parts[sel];
  const b = { sel, onPick: setSel };


  return (
    <div className="rounded-2xl border border-line bg-card p-4 shadow-sm sm:p-5">
      <p className="mb-3 text-sm text-muted">코드의 색칠된 부분을 눌러 보세요. 각 부분이 무슨 역할인지 알려 줘요.</p>
      <pre className="m-0 overflow-x-auto rounded-xl bg-code p-4 text-[16px] leading-9 text-code-fg">
        <div>
          <Btn {...b} id="def" /> <Btn {...b} id="name" />(<Btn {...b} id="params" />)<Btn {...b} id="colon" />
        </div>
        <div>
          <Btn {...b} id="indent">··</Btn>
          <Btn {...b} id="ret" />
          <Btn {...b} id="expr" />
        </div>
        <div className="mt-2 text-code-dim"># 함수 부르기</div>
        <div>
          <Btn {...b} id="call" />(<Btn {...b} id="args" />)
        </div>
      </pre>
      <div className="pop mt-4 rounded-xl border-l-4 border-accent bg-accent-soft px-4 py-3" key={cur.id} aria-live="polite">
        <div className="mb-1 font-bold">{cur.title}</div>
        <div className="text-[15px] leading-relaxed">{cur.desc}</div>
      </div>
    </div>
  );
}
