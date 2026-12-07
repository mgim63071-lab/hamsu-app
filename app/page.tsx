import { CodeAnatomy } from "./code-anatomy";
import { FunctionMachine } from "./function-machine";
import { QuizForm } from "./quiz-form";
import { Stepper } from "./stepper";
import { defineLesson, dictLesson, listLesson, listMutateLesson, paramLesson, returnLesson } from "./lessons";

const nav = [
  ["machine", "함수란?"],
  ["define", "정의와 호출"],
  ["param", "매개변수·return"],
  ["list", "리스트"],
  ["dict", "딕셔너리"],
  ["quiz", "퀴즈 풀기"],
] as const;

function Section({ id, no, title, lead, children }: { id: string; no: string; title: string; lead: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto w-full max-w-4xl px-4 py-8 sm:py-10">
      <div className="mb-1 text-sm font-extrabold text-accent">{no}</div>
      <h2 className="text-2xl font-extrabold sm:text-3xl">{title}</h2>
      <p className="mb-5 mt-2 max-w-2xl text-[16px] leading-relaxed text-muted">{lead}</p>
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header className="bg-code text-code-fg">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
          <p className="mb-2 text-sm font-bold text-gold">파이썬 · 함수 시각 설명</p>
          <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">함수, 눈으로 보면 쉬워요</h1>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-code-dim">
            코드가 한 줄씩 실행되는 모습과 변수 상자가 바뀌는 모습을 직접 눌러 보며 익혀요. 마지막에는 눈으로 풀 수 있는 5문제로 확인!
          </p>
          <a href="#machine" className="btn btn-primary btn-lg mt-6 inline-flex">시작하기 ↓</a>
        </div>
      </header>

      <nav className="sticky top-0 z-30 border-b border-line bg-card/95 backdrop-blur" aria-label="목차">
        <ul className="mx-auto flex max-w-4xl gap-1 overflow-x-auto px-3 py-2">
          {nav.map(([id, label]) => (
            <li key={id} className="shrink-0">
              <a href={`#${id}`} className="inline-block rounded-full px-3 py-1.5 text-sm font-bold text-muted hover:bg-accent-soft hover:text-accent">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="flex-1">
        <Section id="machine" no="1" title="함수는 '기계'예요" lead="값을 넣으면 정해진 일을 하고 결과를 내보내는 기계. 숫자를 넣고 버튼을 눌러 보세요.">
          <FunctionMachine />
        </Section>

        <Section id="define" no="2" title="함수 정의와 호출" lead="먼저 def로 함수를 '만들고'(정의), 이름과 괄호로 '부릅니다'(호출). 코드의 각 부분이 무슨 역할인지 눌러 보고, 한 줄씩 실행해 보세요.">
          <CodeAnatomy />
          <Stepper title="def로 만들고, 호출하면 실행돼요" lesson={defineLesson} />
        </Section>

        <Section id="param" no="3" title="매개변수와 return" lead="매개변수는 값을 받는 '빈 상자', 인자는 거기에 넣는 '실제 값', return은 결과를 '돌려주는 것'이에요. 변수 상자가 어떻게 바뀌는지 보세요.">
          <Stepper title="add(3, 5) — 값이 들어가고, 결과가 돌아와요" lesson={paramLesson} />
          <Stepper title="return이 없으면? — print와 return은 달라요" lesson={returnLesson} />
        </Section>

        <Section id="list" no="4" title="리스트를 매개변수로" lead="값이 여러 개일 때는 리스트에 담아서 통째로 함수에 넘길 수 있어요. 매개변수는 하나지만 안에는 여러 값이 들어 있죠.">
          <Stepper title="리스트 안의 점수를 모두 더하기" lesson={listLesson} />
          <Stepper title="주의! 함수 안에서 리스트를 바꾸면 원본도 바뀌어요" lesson={listMutateLesson} />
        </Section>

        <Section id="dict" no="5" title="딕셔너리를 매개변수로" lead="딕셔너리는 'key → value' 짝의 모음이에요. 이름(key)으로 값(value)을 찾아 쓸 수 있어서, 메뉴판·학생 정보처럼 이름표가 붙은 데이터에 딱 좋아요.">
          <Stepper title="메뉴판(딕셔너리)으로 가격 계산하기" lesson={dictLesson} />
        </Section>

        <Section id="quiz" no="6" title="퀴즈로 확인해요" lead="코드를 눈으로 읽고 풀 수 있는 5문제예요. 풀고 제출하면 점수가 바로 나오고, 결과는 구글시트에 저장돼요. (같은 학번으로는 한 번만 제출할 수 있어요)">
          <QuizForm />
        </Section>
      </main>

      <footer className="border-t border-line px-4 py-8 text-center text-sm text-muted">함수 한눈에 보기 · 파이썬 기말과제</footer>
    </>
  );
}
