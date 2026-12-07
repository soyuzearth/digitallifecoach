// 개념 그림 3개(명세 04 도식 명세). 색은 globals.css의 색 변수만 쓴다.
// 그림마다 제목·설명(title, desc)과 아래 설명 글(figcaption)을 함께 두어 화면 낭독기로도 이해할 수 있게 한다.

function Arrow({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" className="dg-arrowhead" />
      </marker>
    </defs>
  );
}

function Box({ x, y, w, h = 48, label, sub, tone = 'plain' }: { x: number; y: number; w: number; h?: number; label: string; sub?: string; tone?: 'plain' | 'cream' | 'sage' | 'lime' | 'ink' }) {
  const cx = x + w / 2;
  return (
    <g className={`dg-box dg-${tone}`}>
      <rect x={x} y={y} width={w} height={h} rx="12" />
      <text x={cx} y={sub ? y + h / 2 - 4 : y + h / 2 + 6} textAnchor="middle" className="dg-label">{label}</text>
      {sub && <text x={cx} y={y + h / 2 + 18} textAnchor="middle" className="dg-sub">{sub}</text>}
    </g>
  );
}

export function ChatbotVsAgent() {
  return (
    <figure className="learn-figure">
      <div className="learn-figure-pair">
        <svg viewBox="0 0 340 470" role="img" aria-labelledby="dg1a-t dg1a-d">
          <title id="dg1a-t">챗봇: 한 번 주고받기</title>
          <desc id="dg1a-d">사람이 AI 모델 가격을 질문하면 AI가 아는 범위에서 답하고 끝납니다. 더 찾아볼지는 사람이 정합니다.</desc>
          <Arrow id="dg1a-arrow" />
          <text x="170" y="34" textAnchor="middle" className="dg-title">챗봇 (대화형 AI)</text>
          <Box x={30} y={62} w={280} h={62} label="사람이 질문" sub="“AI 모델별 토큰 비용 알려줘”" tone="cream" />
          <line x1="170" y1="124" x2="170" y2="160" className="dg-line" markerEnd="url(#dg1a-arrow)" />
          <Box x={30} y={164} w={280} h={62} label="AI가 답변" sub="아는 범위에서 한 번 답함" tone="sage" />
          <line x1="170" y1="226" x2="170" y2="262" className="dg-line" markerEnd="url(#dg1a-arrow)" />
          <Box x={30} y={266} w={280} label="대화 끝" />
          <text x="170" y="352" textAnchor="middle" className="dg-note">다음 질문과 행동은</text>
          <text x="170" y="376" textAnchor="middle" className="dg-note-strong">사람이 정합니다</text>
        </svg>
        <svg viewBox="0 0 340 470" role="img" aria-labelledby="dg1b-t dg1b-d">
          <title id="dg1b-t">에이전트: 목표를 이룰 때까지 반복</title>
          <desc id="dg1b-d">AI 모델 벤치마크와 토큰 비용 비교를 목표로 맡기면, AI가 비교할 모델과 항목을 계획하고, 웹에서 자료를 검색하고, 결과를 관찰합니다. 정보가 부족하면 공식 자료를 더 찾고, 충분하면 출처가 달린 비교표로 보고합니다.</desc>
          <Arrow id="dg1b-arrow" />
          <text x="170" y="34" textAnchor="middle" className="dg-title">에이전트</text>
          <Box x={20} y={50} w={250} h={58} label="목표를 맡김" sub="모델 성능·토큰 비용 비교" tone="cream" />
          <line x1="145" y1="108" x2="145" y2="124" className="dg-line" markerEnd="url(#dg1b-arrow)" />
          <Box x={20} y={128} w={250} h={58} label="계획" sub="비교할 모델·항목 정하기" tone="sage" />
          <line x1="145" y1="186" x2="145" y2="202" className="dg-line" markerEnd="url(#dg1b-arrow)" />
          <Box x={20} y={206} w={250} h={58} label="실행" sub="벤치마크·가격표 웹 검색" tone="sage" />
          <line x1="145" y1="264" x2="145" y2="280" className="dg-line" markerEnd="url(#dg1b-arrow)" />
          <Box x={20} y={284} w={250} h={58} label="관찰" sub="최신 가격이 빠져 있음" tone="lime" />
          <path d="M270 313 H302 V157 H276" className="dg-line dg-feedback" markerEnd="url(#dg1b-arrow)" />
          <text x="322" y="235" textAnchor="middle" className="dg-sub" transform="rotate(90 322 235)">공식 자료 더 찾기</text>
          <line x1="145" y1="342" x2="145" y2="374" className="dg-line" markerEnd="url(#dg1b-arrow)" />
          <text x="156" y="364" className="dg-sub">충분하면</text>
          <Box x={20} y={378} w={250} h={48} label="출처 달린 비교표 보고" tone="plain" />
          <text x="170" y="452" textAnchor="middle" className="dg-note-strong">다음 행동을 AI가 정합니다</text>
        </svg>
      </div>
      <figcaption>핵심은 결과물의 종류가 아니라 <strong>다음 행동을 누가 정하느냐</strong>입니다. 챗봇은 한 번 답하고 멈추고, 에이전트는 실행 결과를 보고 다음 행동을 스스로 고릅니다.</figcaption>
    </figure>
  );
}

export function AgentLoopDiagram() {
  return (
    <figure className="learn-figure">
      <svg viewBox="0 0 560 520" role="img" aria-labelledby="dg2-t dg2-d" className="learn-figure-loop">
        <title id="dg2-t">Agent Loop</title>
        <desc id="dg2-d">목표를 이해한 뒤 계획, 실행, 관찰, 판단을 돌며 반복합니다. 예를 들어 AI 모델 벤치마크와 토큰 비용을 비교할 때, 모델을 정하고 웹을 검색하고, 가격 정보가 빠진 것을 관찰하면 공식 가격 페이지를 더 찾기로 판단합니다. 목표를 이루거나 멈춰야 하면 완료 또는 중단으로 나갑니다.</desc>
        <Arrow id="dg2-arrow" />
        <Box x={175} y={8} w={210} h={56} label="목표 이해" sub="모델 성능·비용 비교" tone="cream" />
        <line x1="280" y1="64" x2="280" y2="111" className="dg-line" markerEnd="url(#dg2-arrow)" />
        <path d="M366 167 A150 150 0 0 1 416 227" className="dg-line" markerEnd="url(#dg2-arrow)" />
        <path d="M416 353 A150 150 0 0 1 366 413" className="dg-line" markerEnd="url(#dg2-arrow)" />
        <path d="M194 413 A150 150 0 0 1 144 353" className="dg-line dg-feedback" markerEnd="url(#dg2-arrow)" />
        <path d="M144 227 A150 150 0 0 1 194 167" className="dg-line" markerEnd="url(#dg2-arrow)" />
        <Box x={205} y={115} w={150} h={58} label="계획" sub="모델·항목 정하기" tone="sage" />
        <Box x={385} y={261} w={150} h={58} label="실행" sub="웹 검색" tone="sage" />
        <Box x={205} y={411} w={150} h={58} label="관찰" sub="가격 정보 부족" tone="lime" />
        <Box x={25} y={261} w={150} h={58} label="판단" sub="공식 가격 더 찾기" tone="sage" />
        <text x="280" y="284" textAnchor="middle" className="dg-center">Agent Loop</text>
        <text x="280" y="310" textAnchor="middle" className="dg-sub">목표를 이룰 때까지</text>
        <text x="226" y="230" textAnchor="middle" className="dg-sub">부족하면 다시</text>
        <text x="96" y="458" textAnchor="middle" className="dg-note-strong">피드백</text>
        <text x="96" y="482" textAnchor="middle" className="dg-sub">결과가 다음 행동을 바꿈</text>
        <path d="M100 261 V100" className="dg-line" markerEnd="url(#dg2-arrow)" />
        <Box x={12} y={50} w={150} h={46} label="완료 또는 중단" />
        <text x="460" y="92" textAnchor="middle" className="dg-sub">종료 조건 예:</text>
        <text x="460" y="114" textAnchor="middle" className="dg-sub">목표 충족 · 반복 한도</text>
        <text x="460" y="136" textAnchor="middle" className="dg-sub">비용 한도 · 승인 대기</text>
      </svg>
      <figcaption>관찰에서 확인한 결과가 판단으로 이어지는 <strong>피드백</strong>이 에이전트의 핵심입니다. 반복 자체가 아니라, 결과에 따라 다음 행동이 달라지는 것이 중요합니다.</figcaption>
    </figure>
  );
}

const PARTS = [
  { label: '지침', sub: 'Prompt · Skills', x: 225, y: 62 },
  { label: '기억', sub: 'Context · Memory', x: 391, y: 180 },
  { label: '지식', sub: 'Knowledge · RAG', x: 328, y: 376 },
  { label: '도구', sub: 'Tools · MCP · API', x: 122, y: 376 },
  { label: '환경', sub: '브라우저 · 파일 · 앱', x: 59, y: 180 },
];

export function AgentPartsDiagram() {
  return (
    <figure className="learn-figure">
      <div className="learn-figure-scroll">
        <svg viewBox="0 0 600 520" role="img" aria-labelledby="dg3-t dg3-d" className="learn-figure-parts">
          <title id="dg3-t">에이전트 구성도</title>
          <desc id="dg3-d">가운데에 AI 모델(LLM)이 있고, 둘레에 지침, 기억, 지식, 도구, 환경이 연결됩니다. 바깥은 실행·권한·검증·오류 처리를 관리하는 하네스와 안전장치가 감쌉니다.</desc>
          <rect x="8" y="8" width="584" height="504" rx="24" className="dg-harness" />
          <text x="300" y="40" textAnchor="middle" className="dg-note-strong">하네스(Harness): 실행 · 권한 · 검증 · 오류 처리</text>
          <text x="300" y="496" textAnchor="middle" className="dg-note-strong">안전장치: 허용 범위(Guardrails) · 중요한 일은 사람이 승인</text>
          {PARTS.map((part) => <line key={part.label} x1="300" y1="266" x2={part.x + 75} y2={part.y + 31} className="dg-spoke" />)}
          <circle cx="300" cy="266" r="72" className="dg-core" />
          <text x="300" y="262" textAnchor="middle" className="dg-core-label">AI 모델</text>
          <text x="300" y="288" textAnchor="middle" className="dg-core-sub">LLM · 두뇌</text>
          {PARTS.map((part) => <Box key={part.label} x={part.x} y={part.y} w={150} h={62} label={part.label} sub={part.sub} tone="sage" />)}
        </svg>
      </div>
      <figcaption>AI 모델은 에이전트의 한 부분입니다. 지침·기억·지식·도구·환경과 연결되고, 바깥의 <strong>하네스와 안전장치</strong>가 무엇을 할 수 있는지 정하고 결과를 확인할 때 에이전트로 일할 수 있습니다.</figcaption>
    </figure>
  );
}
