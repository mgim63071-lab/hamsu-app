// 한눈에 정리: 용어를 쉬운 말로 다시 묶어 보여 준다
const rows: [string, string, string][] = [
  ["함수", "값을 받아서 일을 하고 결과를 돌려주는 기계", "def add(a, b):"],
  ["정의 (def)", "함수를 만들어 두는 것. 레시피를 적어 두는 일", "def greet():"],
  ["호출", "만들어 둔 함수를 실제로 실행하는 것. 이름 뒤에 괄호", "greet()"],
  ["매개변수", "값을 받으려고 함수를 만들 때 괄호 안에 적는 빈 상자", "def add(a, b):"],
  ["인자", "함수를 부를 때 괄호 안에 넣는 실제 값", "add(3, 5)"],
  ["return", "결과를 부른 곳으로 돌려주고 함수를 끝냄. 없으면 None", "return a + b"],
  ["리스트 매개변수", "여러 값을 [ ]에 담아 통째로 넘김. 안에서 바꾸면 원본도 바뀜", "total([70, 80, 90])"],
  ["딕셔너리 매개변수", "key로 value를 찾는 { } 묶음을 통째로 넘김", "calc_price(menu, \"콜라\", 3)"],
];

export function Recap() {
  return (
    <div className="panel overflow-hidden">
      <dl className="m-0">
        {rows.map(([term, desc, code], i) => (
          <div key={term} className={`grid gap-x-6 gap-y-1 px-4 py-3.5 sm:grid-cols-[9.5rem_1fr_auto] sm:items-baseline ${i > 0 ? "border-t-[1.5px] border-rule" : ""}`}>
            <dt className="font-bold">{term}</dt>
            <dd className="m-0 text-[16px]">{desc}</dd>
            <dd className="m-0">
              <code className="slip inline-block rounded-md px-2 py-0.5 font-code text-[13px]">{code}</code>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
