import { ArrowRight } from "./icons";

// 비유 그림 모음: 생활 속 물건을 코드 용어에 연결해서 보여 준다.
// 모두 직접 그린 SVG이며 색은 CSS 변수를 따라가므로 다크 모드에서도 같이 바뀐다.

type Legend = [string, string][];

function Frame({ title, legend, children }: { title: string; legend: Legend; children: React.ReactNode }) {
  return (
    <figure className="panel m-0 overflow-hidden">
      <figcaption className="flex items-center gap-2 border-b-[1.5px] border-ink px-4 py-3 text-[16px] font-bold">
        <span className="shrink-0 whitespace-nowrap rounded-md bg-marker px-2 py-0.5 text-sm text-on-marker">그림으로 이해하기</span>
        {title}
      </figcaption>
      <div className="slip m-3 p-2 sm:p-4">{children}</div>
      <ul className="m-0 grid list-none gap-x-8 gap-y-2 px-4 pb-4 pt-1 sm:grid-cols-2">
        {legend.map(([thing, term]) => (
          <li key={thing} className="flex flex-wrap items-center gap-x-2 text-[15px]">
            <span className="rounded-md border-[1.5px] border-ink bg-sheet px-2 py-0.5 font-medium">{thing}</span>
            <ArrowRight size={16} className="text-ink-soft" />
            <b>{term}</b>
          </li>
        ))}
      </ul>
    </figure>
  );
}

function Svg({ h = 256, label, children }: { h?: number; label: string; children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 480 ${h}`} className="mx-auto block h-auto w-full max-w-[36rem]" role="img" aria-label={label} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

function Arrow({ x1, y1, x2, y2, cls = "stroke-ink" }: { x1: number; y1: number; x2: number; y2: number; cls?: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const L = 10;
  const h = (d: number) => `${(x2 - L * Math.cos(a + d)).toFixed(1)} ${(y2 - L * Math.sin(a + d)).toFixed(1)}`;
  return (
    <g className={cls} fill="none" strokeWidth={2.5}>
      <path d={`M${x1} ${y1}L${x2} ${y2}`} />
      <path d={`M${h(0.5)}L${x2} ${y2}L${h(-0.5)}`} />
    </g>
  );
}

const hand = "font-hand fill-ink-soft";

/* 1) 함수 = 믹서기 */
export function BlenderFigure() {
  return (
    <Frame
      title="함수는 믹서기와 같아요"
      legend={[
        ["딸기", "인자 (넣는 값)"],
        ["믹서기", "함수"],
        ["주스", "return (돌려받는 값)"],
        ["갈기", "함수 안에서 하는 일"],
      ]}
    >
      <Svg label="딸기를 믹서기에 넣으면 갈아서 주스가 나오는 그림">
        {/* 딸기 */}
        <path d="M62 142C40 132 36 102 48 92c8-6 20-6 28 0 12 10 8 40-14 50Z" className="fill-red-soft stroke-red" strokeWidth={2.5} />
        <path d="M52 90 62 78l10 12-10 4Z" className="fill-leaf-soft stroke-leaf" strokeWidth={2.5} />
        <path d="M54 108h.1M68 104h.1M62 120h.1M72 118h.1" className="stroke-red" strokeWidth={4} />
        <Arrow x1={100} y1={118} x2={166} y2={118} />
        {/* 믹서기 */}
        <rect x={184} y={60} width={92} height={12} rx={4} className="fill-leaf-soft stroke-leaf" strokeWidth={2.5} />
        <path d="M190 72h80l-10 80h-60Z" className="fill-sheet stroke-ink" strokeWidth={2.5} />
        <path d="M208 142h44M214 130l32-22M246 130l-32-22" className="stroke-ink-soft" strokeWidth={2.5} fill="none" />
        <rect x={176} y={152} width={108} height={38} rx={8} className="fill-ink" />
        <circle cx={230} cy={171} r={7} className="fill-marker stroke-ink" strokeWidth={2} />
        <Arrow x1={294} y1={118} x2={360} y2={118} />
        {/* 주스 */}
        <path d="M418 52 408 118" className="stroke-pen" strokeWidth={4} fill="none" />
        <path d="M391 108h46l-5 62h-36Z" className="fill-red-soft" />
        <path d="M385 82h56l-8 90h-40Z" className="fill-none stroke-ink" strokeWidth={2.5} />
        {/* 이름 */}
        <g textAnchor="middle" fontSize={18} fontWeight={700} className="fill-ink">
          <text x={62} y={216}>딸기</text>
          <text x={230} y={216}>믹서기</text>
          <text x={413} y={216}>주스</text>
        </g>
        <g textAnchor="middle" fontSize={24} className={hand}>
          <text x={62} y={244}>입력 (인자)</text>
          <text x={230} y={244}>함수</text>
          <text x={413} y={244}>출력 (return)</text>
        </g>
      </Svg>
    </Frame>
  );
}

/* 2) 정의 = 레시피 적기, 호출 = 주문하기 */
export function RecipeFigure() {
  return (
    <Frame
      title="레시피를 적어 두는 것과, 주문해서 만드는 것"
      legend={[
        ["레시피 카드를 적는다", "정의 (def)"],
        ["카레 주세요!", "호출 (이름 + 괄호)"],
        ["레시피대로 요리한다", "함수 안의 코드가 실행됨"],
        ["주문하지 않으면", "만들어지지 않아요"],
      ]}
    >
      <Svg h={262} label="레시피 카드를 적어 두고, 주문하면 레시피대로 카레가 만들어지는 그림">
        {/* 레시피 카드 */}
        <rect x={20} y={20} width={200} height={178} rx={10} className="fill-sheet stroke-ink" strokeWidth={2.5} />
        <rect x={20} y={20} width={200} height={38} rx={10} className="fill-marker stroke-ink" strokeWidth={2.5} />
        <text x={120} y={46} textAnchor="middle" fontSize={22} className="font-hand fill-on-marker">레시피 카드</text>
        <g fontSize={17} className="fill-ink">
          <text x={36} y={88} fontWeight={700}>카레 만들기</text>
          <text x={36} y={118} className="fill-ink-soft">1. 감자 썰기</text>
          <text x={36} y={144} className="fill-ink-soft">2. 냄비에 끓이기</text>
          <text x={36} y={170} className="fill-ink-soft">3. 접시에 담기</text>
        </g>
        {/* 주문 말풍선 */}
        <rect x={280} y={20} width={180} height={52} rx={14} className="fill-marker stroke-ink" strokeWidth={2.5} />
        <path d="M300 72l-8 14 22-14" className="fill-marker stroke-ink" strokeWidth={2.5} />
        <text x={370} y={54} textAnchor="middle" fontSize={20} fontWeight={700} className="fill-on-marker">카레 주세요!</text>
        <Arrow x1={290} y1={96} x2={228} y2={120} cls="stroke-pen" />
        <text x={254} y={84} textAnchor="middle" fontSize={17} fontWeight={700} className="fill-ink">호출</text>
        {/* 냄비 */}
        <path d="M344 120c-6-8 0-14-4-22M364 120c-6-8 0-14-4-22M384 120c-6-8 0-14-4-22" className="stroke-ink-soft" strokeWidth={2.5} fill="none" />
        <path d="M326 134h96v34a14 14 0 0 1-14 14h-68a14 14 0 0 1-14-14Z" className="fill-leaf-soft stroke-leaf" strokeWidth={2.5} />
        <path d="M326 144h-12M422 144h12" className="stroke-leaf" strokeWidth={4} />
        <Arrow x1={228} y1={158} x2={318} y2={158} cls="stroke-leaf" />
        <g textAnchor="middle" fontSize={18} fontWeight={700} className="fill-ink">
          <text x={120} y={222}>정의 (def)</text>
          <text x={374} y={222}>실행!</text>
        </g>
        <g textAnchor="middle" fontSize={24} className={hand}>
          <text x={120} y={250}>적어 두기만 해요</text>
          <text x={374} y={250}>주문해야 만들어요</text>
        </g>
      </Svg>
    </Frame>
  );
}

/* 3) 매개변수 = 주문서의 빈칸, 인자 = 써 넣는 값 */
export function OrderFormFigure() {
  return (
    <Frame
      title="주문서의 빈칸과, 거기에 써 넣는 값"
      legend={[
        ["주문서의 빈칸", "매개변수 (a, b)"],
        ["써 넣는 값 3, 5", "인자"],
        ["완성된 결과 8", "return 으로 돌려줌"],
        ["빈칸 순서", "인자 순서와 같아요"],
      ]}
    >
      <Svg label="add(a, b) 주문서의 빈칸 a, b에 3과 5를 써 넣으면 결과 8이 돌아오는 그림">
        <rect x={20} y={16} width={250} height={196} rx={10} className="fill-sheet stroke-ink" strokeWidth={2.5} />
        <text x={36} y={46} fontSize={19} fontWeight={700} className="font-code fill-ink">def add(a, b):</text>
        <path d="M20 60h250" className="stroke-rule" strokeWidth={2} />
        <g fontSize={22} fontWeight={700} className="font-code fill-ink">
          <text x={40} y={102}>a</text>
          <text x={40} y={152}>b</text>
        </g>
        <rect x={76} y={76} width={96} height={38} rx={6} className="fill-none stroke-ink" strokeWidth={2.5} strokeDasharray="7 6" />
        <rect x={76} y={126} width={96} height={38} rx={6} className="fill-none stroke-ink" strokeWidth={2.5} strokeDasharray="7 6" />
        <text x={146} y={198} textAnchor="middle" fontSize={22} className={hand}>빈칸 = 매개변수</text>
        {/* 써 넣는 값 */}
        <text x={366} y={42} textAnchor="middle" fontSize={24} className={hand}>인자 = 써 넣는 값</text>
        <rect x={330} y={72} width={52} height={44} rx={6} className="fill-marker stroke-ink" strokeWidth={2.5} />
        <rect x={330} y={126} width={52} height={44} rx={6} className="fill-marker stroke-ink" strokeWidth={2.5} />
        <g textAnchor="middle" fontSize={24} fontWeight={700} className="font-code fill-on-marker">
          <text x={356} y={102}>3</text>
          <text x={356} y={156}>5</text>
        </g>
        <Arrow x1={324} y1={94} x2={178} y2={94} cls="stroke-pen" />
        <Arrow x1={324} y1={148} x2={178} y2={148} cls="stroke-pen" />
        {/* 결과 */}
        <Arrow x1={278} y1={206} x2={326} y2={206} cls="stroke-leaf" />
        <text x={302} y={192} textAnchor="middle" fontSize={22} className={hand}>return</text>
        <rect x={332} y={182} width={110} height={52} rx={8} className="fill-leaf-soft stroke-leaf" strokeWidth={2.5} />
        <text x={387} y={218} textAnchor="middle" fontSize={26} fontWeight={700} className="font-code fill-ink">8</text>
      </Svg>
    </Frame>
  );
}

/* 4) print = 화면에 보이기, return = 택배로 받기 */
export function PrintReturnFigure() {
  return (
    <Frame
      title="print는 보여 주기만, return은 돌려받기"
      legend={[
        ["전광판에 8이 보임", "print (화면 출력)"],
        ["택배 상자로 8을 받음", "return (값 전달)"],
        ["빈손", "r = None"],
        ["상자를 받은 사람", "r = 8 로 계속 쓸 수 있음"],
      ]}
    >
      <Svg h={276} label="print는 전광판에 8만 보여 주고 받은 사람은 빈손, return은 8이 든 상자를 받는다는 비교 그림">
        <path d="M240 16v226" className="stroke-rule" strokeWidth={2} strokeDasharray="6 6" />
        {/* print */}
        <rect x={40} y={20} width={160} height={92} rx={8} className="fill-ink" />
        <text x={120} y={84} textAnchor="middle" fontSize={44} fontWeight={700} className="font-code fill-paper">8</text>
        <path d="M120 112v14M92 128h56" className="stroke-ink" strokeWidth={3} fill="none" />
        <circle cx={120} cy={152} r={13} className="fill-sheet stroke-ink" strokeWidth={2.5} />
        <path d="M120 165v32M96 182l24-4 24 4M108 224l12-27 12 27" className="stroke-ink" strokeWidth={2.5} fill="none" />
        <text x={120} y={246} textAnchor="middle" fontSize={16} fontWeight={700} className="font-code fill-red">r = None</text>
        {/* return */}
        <Arrow x1={360} y1={24} x2={360} y2={60} cls="stroke-leaf" />
        <text x={388} y={44} fontSize={22} className={hand}>return</text>
        <rect x={322} y={64} width={76} height={62} rx={6} className="fill-leaf-soft stroke-leaf" strokeWidth={2.5} />
        <text x={360} y={106} textAnchor="middle" fontSize={32} fontWeight={700} className="font-code fill-ink">8</text>
        <circle cx={360} cy={152} r={13} className="fill-sheet stroke-ink" strokeWidth={2.5} />
        <path d="M360 165v32M360 172 338 130M360 172 382 130M348 224l12-27 12 27" className="stroke-ink" strokeWidth={2.5} fill="none" />
        <text x={360} y={246} textAnchor="middle" fontSize={16} fontWeight={700} className="font-code fill-leaf">r = 8</text>
        <g textAnchor="middle" fontSize={17} fontWeight={700} className="fill-ink">
          <text x={120} y={268}>print — 보여 주기만</text>
          <text x={360} y={268}>return — 돌려받기</text>
        </g>
      </Svg>
    </Frame>
  );
}

/* 5) 리스트 = 번호 붙은 서랍장 */
export function CabinetFigure() {
  const drawers = [
    ["0", "70"],
    ["1", "80"],
    ["2", "90"],
  ];
  return (
    <Frame
      title="리스트는 번호가 붙은 서랍장이에요"
      legend={[
        ["서랍장 전체", "리스트 scores"],
        ["서랍 번호 0, 1, 2", "인덱스 (0부터 시작!)"],
        ["서랍 안의 물건", "리스트의 값"],
        ["서랍장을 통째로 넘김", "매개변수 nums 하나"],
      ]}
    >
      <Svg label="0번, 1번, 2번 서랍에 70, 80, 90이 든 서랍장을 total 함수에 통째로 넘기는 그림">
        <text x={140} y={28} textAnchor="middle" fontSize={20} fontWeight={700} className="font-code fill-ink">scores</text>
        <rect x={40} y={40} width={200} height={176} rx={8} className="fill-sheet stroke-ink" strokeWidth={2.5} />
        {drawers.map(([idx, val], i) => {
          const y = 50 + i * 54;
          return (
            <g key={idx}>
              <rect x={52} y={y} width={176} height={46} rx={6} className="fill-slip stroke-ink" strokeWidth={2} />
              <circle cx={76} cy={y + 23} r={14} className="fill-ink" />
              <text x={76} y={y + 29} textAnchor="middle" fontSize={16} fontWeight={700} className="font-code fill-paper">{idx}</text>
              <text x={136} y={y + 32} textAnchor="middle" fontSize={26} fontWeight={700} className="font-code fill-ink">{val}</text>
              <rect x={190} y={y + 18} width={28} height={9} rx={4.5} className="fill-marker stroke-ink" strokeWidth={2} />
            </g>
          );
        })}
        <text x={140} y={246} textAnchor="middle" fontSize={24} className={hand}>번호는 0부터!</text>
        <Arrow x1={248} y1={128} x2={308} y2={128} cls="stroke-pen" />
        <text x={278} y={112} textAnchor="middle" fontSize={22} className={hand}>통째로</text>
        <rect x={314} y={84} width={146} height={90} rx={10} className="fill-leaf-soft stroke-leaf" strokeWidth={2.5} strokeDasharray="8 6" />
        <text x={387} y={116} textAnchor="middle" fontSize={17} fontWeight={700} className="font-code fill-ink">total(scores)</text>
        <text x={387} y={144} textAnchor="middle" fontSize={17} className="font-code fill-leaf">nums = 서랍장</text>
        <text x={387} y={164} textAnchor="middle" fontSize={15} className="fill-ink-soft">(값 3개, 매개변수 1개)</text>
      </Svg>
    </Frame>
  );
}

/* 6) 이름표 둘, 공책 하나 */
export function SharedListFigure() {
  return (
    <Frame
      title="이름표는 둘, 공책은 하나"
      legend={[
        ["공책 한 권", "리스트 (하나뿐)"],
        ["scores, nums 이름표", "같은 리스트를 가리킴"],
        ["공책에 100을 적음", "원본이 바뀜"],
        ["복사본이 아니에요", "둘 다 바뀐 걸 봐요"],
      ]}
    >
      <Svg label="scores와 nums라는 두 이름표가 같은 리스트 공책을 가리켜서 한쪽에서 100을 추가하면 둘 다 바뀐 것을 보는 그림">
        <rect x={20} y={20} width={112} height={36} rx={18} className="fill-pen-soft stroke-pen" strokeWidth={2.5} />
        <text x={76} y={45} textAnchor="middle" fontSize={18} fontWeight={700} className="font-code fill-ink">scores</text>
        <text x={152} y={34} fontSize={22} className={hand}>바깥 이름표</text>
        <rect x={20} y={196} width={112} height={36} rx={18} className="fill-leaf-soft stroke-leaf" strokeWidth={2.5} />
        <text x={76} y={221} textAnchor="middle" fontSize={18} fontWeight={700} className="font-code fill-ink">nums</text>
        <text x={152} y={250} fontSize={22} className={hand}>함수 안 이름표</text>
        <rect x={160} y={92} width={236} height={72} rx={8} className="fill-sheet stroke-ink" strokeWidth={2.5} />
        <path d="M176 92v72" className="stroke-rule" strokeWidth={2} />
        <g textAnchor="middle" fontSize={26} fontWeight={700} className="font-code fill-ink">
          <rect x={190} y={104} width={62} height={48} rx={6} className="fill-sheet stroke-ink" strokeWidth={2} />
          <text x={221} y={138}>70</text>
          <rect x={258} y={104} width={62} height={48} rx={6} className="fill-sheet stroke-ink" strokeWidth={2} />
          <text x={289} y={138}>80</text>
          <rect x={326} y={104} width={62} height={48} rx={6} className="fill-marker stroke-ink" strokeWidth={2} />
          <text x={357} y={138} className="fill-on-marker">100</text>
        </g>
        <Arrow x1={96} y1={60} x2={184} y2={96} cls="stroke-pen" />
        <Arrow x1={96} y1={192} x2={184} y2={160} cls="stroke-leaf" />
        <text x={357} y={190} textAnchor="middle" fontSize={22} className={hand}>nums.append(100)</text>
        <text x={420} y={60} textAnchor="middle" fontSize={26} className="font-hand fill-ink">공책은 1권!</text>
      </Svg>
    </Frame>
  );
}

/* 7) 딕셔너리 = 이름표로 찾는 메뉴판 */
export function MenuFigure() {
  const rows = [
    ["\"피자\"", "12000", false],
    ["\"콜라\"", "2000", true],
  ] as const;
  return (
    <Frame
      title="딕셔너리는 이름표로 값을 찾는 메뉴판이에요"
      legend={[
        ["메뉴 이름 \"콜라\"", "key (이름표)"],
        ["가격 2000", "value (안에 든 값)"],
        ["menu[\"콜라\"]", "key로 value 꺼내기"],
        ["메뉴판 통째로 넘김", "매개변수 menu 하나"],
      ]}
    >
      <Svg h={248} label="메뉴판에서 콜라라는 이름표로 가격 2000을 꺼내는 그림">
        <rect x={20} y={16} width={256} height={196} rx={10} className="fill-sheet stroke-ink" strokeWidth={2.5} />
        <text x={36} y={46} fontSize={19} fontWeight={700} className="font-code fill-ink">menu</text>
        <text x={106} y={46} textAnchor="middle" fontSize={22} className={hand}>key</text>
        <text x={226} y={46} textAnchor="middle" fontSize={22} className={hand}>value</text>
        {rows.map(([k, v, on], i) => {
          const y = 62 + i * 70;
          return (
            <g key={k}>
              <rect x={40} y={y} width={132} height={52} rx={8} className={`${on ? "fill-marker" : "fill-sheet"} stroke-ink`} strokeWidth={2.5} />
              <text x={106} y={y + 33} textAnchor="middle" fontSize={20} fontWeight={700} className={`font-code ${on ? "fill-on-marker" : "fill-ink"}`}>{k}</text>
              <path d={`M178 ${y + 26}h22m-7-6 7 6-7 6`} className="stroke-ink-soft" strokeWidth={2.5} fill="none" />
              <rect x={206} y={y} width={58} height={52} rx={8} className="fill-sheet stroke-ink" strokeWidth={2.5} />
              <text x={235} y={y + 33} textAnchor="middle" fontSize={16} fontWeight={700} className="font-code fill-ink">{v}</text>
            </g>
          );
        })}
        <Arrow x1={270} y1={158} x2={322} y2={158} cls="stroke-pen" />
        <text x={299} y={146} textAnchor="middle" fontSize={20} className={hand}>꺼내기</text>
        <rect x={328} y={120} width={134} height={76} rx={10} className="fill-pen-soft stroke-pen" strokeWidth={2.5} />
        <text x={395} y={150} textAnchor="middle" fontSize={15} fontWeight={700} className="font-code fill-ink">menu[&quot;콜라&quot;]</text>
        <text x={395} y={184} textAnchor="middle" fontSize={28} fontWeight={700} className="font-code fill-ink">2000</text>
        <text x={395} y={96} textAnchor="middle" fontSize={22} className={hand}>이름표로 찾으면</text>
      </Svg>
    </Frame>
  );
}
