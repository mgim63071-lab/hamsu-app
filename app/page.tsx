import { CodeAnatomy } from "./code-anatomy";
import { FunctionMachine } from "./function-machine";
import { Down } from "./icons";
import { BlenderFigure, CabinetFigure, MenuFigure, OrderFormFigure, PrintReturnFigure, RecipeFigure, SharedListFigure } from "./figures";
import { MachineArt } from "./machine-art";
import { QuizForm } from "./quiz-form";
import { Recap } from "./recap";
import { SectionNav } from "./section-nav";
import { Stepper } from "./stepper";
import { defineLesson, dictLesson, listLesson, listMutateLesson, paramLesson, returnLesson } from "./lessons";

function Section({ id, title, lead, children }: { id: string; title: string; lead: string; children: React.ReactNode }) {
  return (
    <section id={id} className="border-t-[1.5px] border-dashed border-ink-soft/50 py-12 first:border-t-0 sm:py-16">
      <h2 className="m-0 font-display text-[clamp(1.75rem,4.5vw,2.5rem)] font-normal leading-tight">{title}</h2>
      <p className="mb-6 mt-3 max-w-[62ch] text-[17px] text-ink-soft">{lead}</p>
      <div className="flex flex-col gap-6">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header className="mx-auto w-full max-w-6xl px-4 pb-6 pt-12 sm:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <h1 className="m-0 font-display text-[clamp(2.75rem,9vw,5.5rem)] font-normal leading-[1.08] tracking-[-0.02em]">
              함수,
              <br />
              <span className="hl">눈으로</span> 보면
              <br />
              쉬워요
            </h1>
            <p className="mb-8 mt-6 max-w-[34ch] text-[18px] text-ink-soft">
              코드가 한 줄씩 실행되고 변수 상자가 바뀌는 모습을 직접 눌러 보며 익혀요. 마지막에는 눈으로 풀 수 있는 5문제로 확인!
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href="#machine" className="btn btn-primary btn-lg no-underline">
                시작하기 <Down size={18} />
              </a>
              <span className="text-sm font-medium text-ink-soft">그림과 단계 실행으로 배우고 · 퀴즈 5문제</span>
            </div>
          </div>
          <MachineArt />
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl flex-1 gap-x-12 px-4 grid-cols-[minmax(0,1fr)] lg:grid-cols-[11.5rem_minmax(0,1fr)]">
        <SectionNav />
        <main className="min-w-0">
          <Section id="machine" title="함수는 ‘기계’예요" lead="값을 넣으면 정해진 일을 하고 결과를 내보내는 기계. 숫자를 넣고 버튼을 눌러 보세요.">
            <BlenderFigure />
            <FunctionMachine />
          </Section>

          <Section id="define" title="함수 정의와 호출" lead="먼저 def로 함수를 ‘만들고’(정의), 이름과 괄호로 ‘부릅니다’(호출). 코드의 각 부분이 무슨 역할인지 눌러 보고, 한 줄씩 실행해 보세요.">
            <RecipeFigure />
            <CodeAnatomy />
            <Stepper title="def로 만들고, 호출하면 실행돼요" lesson={defineLesson} />
          </Section>

          <Section id="param" title="매개변수와 return" lead="매개변수는 값을 받는 ‘빈 상자’, 인자는 거기에 넣는 ‘실제 값’, return은 결과를 ‘돌려주는 것’이에요. 변수 상자가 어떻게 바뀌는지 보세요.">
            <OrderFormFigure />
            <Stepper title="add(3, 5) — 값이 들어가고, 결과가 돌아와요" lesson={paramLesson} />
            <PrintReturnFigure />
            <Stepper title="return이 없으면? — print와 return은 달라요" lesson={returnLesson} />
          </Section>

          <Section id="list" title="리스트를 매개변수로" lead="값이 여러 개일 때는 리스트에 담아서 통째로 함수에 넘길 수 있어요. 매개변수는 하나지만 안에는 여러 값이 들어 있죠.">
            <CabinetFigure />
            <Stepper title="리스트 안의 점수를 모두 더하기" lesson={listLesson} />
            <SharedListFigure />
            <Stepper title="주의! 함수 안에서 리스트를 바꾸면 원본도 바뀌어요" lesson={listMutateLesson} />
          </Section>

          <Section id="dict" title="딕셔너리를 매개변수로" lead="딕셔너리는 ‘key → value’ 짝의 모음이에요. 이름(key)으로 값(value)을 찾아 쓸 수 있어서, 메뉴판·학생 정보처럼 이름표가 붙은 데이터에 딱 좋아요.">
            <MenuFigure />
            <Stepper title="메뉴판(딕셔너리)으로 가격 계산하기" lesson={dictLesson} />
          </Section>

          <Section id="recap" title="한눈에 정리" lead="지금까지 나온 말을 쉬운 말로 다시 묶었어요. 퀴즈를 풀기 전에 훑어보세요.">
            <Recap />
          </Section>

          <Section id="quiz" title="퀴즈로 확인해요" lead="코드를 눈으로 읽고 풀 수 있는 5문제예요. 풀고 제출하면 점수가 바로 나오고, 결과는 구글시트에 저장돼요. (같은 학번으로는 한 번만 제출할 수 있어요)">
            <QuizForm />
          </Section>
        </main>
      </div>

      <footer className="border-t-[1.5px] border-ink px-4 py-8 text-center text-sm text-ink-soft">함수 한눈에 보기 · 파이썬 기말과제</footer>
    </>
  );
}
