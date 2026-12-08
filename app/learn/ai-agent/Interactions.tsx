'use client';

import { useId, useState } from 'react';
import glossary from '../../../data/learn/ai-agent/glossary.json';
import { checkedAt, components, connections, extraQuiz, purposes, quiz, quizChoices, recommendations, roles, scenarios, spectrum, tools, workModes } from './content';

export function Flow({ steps }: { steps: readonly string[] }) {
  return <ol className="agent-flow">{steps.map((step) => <li key={step}>{step}</li>)}</ol>;
}

export function Table({ caption, headers, rows }: { caption: string; headers: readonly string[]; rows: readonly (readonly string[])[] }) {
  const id = useId();
  return <div className="agent-table" role="region" aria-labelledby={id} tabIndex={0}>
    <table>
      <caption id={id}>{caption}</caption>
      <thead><tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
      <tbody>{rows.map(([first, ...cells]) => <tr key={first}><th scope="row">{first}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

function Choices({ label, options, value, change, locked = false }: { label: string; options: readonly string[]; value: number; change: (value: number) => void; locked?: boolean }) {
  return <div className="agent-choices" role="group" aria-label={label}>
    {options.map((option, index) => <button key={option} type="button" aria-pressed={index === value} aria-disabled={locked || undefined} onClick={() => { if (!locked) change(index); }}>{option}</button>)}
  </div>;
}

export function GoalComparison() {
  const [topic, setTopic] = useState(0);
  const topics = ['AI 모델 성능 비교', '관심 분야 뉴스 조사'];
  const flows = topic === 0
    ? [['성능 질문', '답변 받기', '빠진 자료 다시 질문'], ['예약 시작', '지정 사이트 조회', '새 모델 목록 기록'], ['평가 조건 조사', '버전 불일치 발견', '같은 조건을 더 찾거나 비교 불가 표시']]
    : [['뉴스 질문', '검색 결과 받기', '빠진 기사 다시 요청'], ['예약 시작', '지정 매체 조회', '새 기사 목록 기록'], ['기사와 출처 비교', '빠진 관점 발견', '추가 조사 후 근거와 함께 정리']];
  return <div data-visual="V01">
    <Choices label="비교할 목표" options={topics} value={topic} change={setTopic} />
    <div className="agent-grid three" aria-live="polite">
      {['일반 채팅', '고정 자동화', '에이전트'].map((title, index) => <article className="agent-card" key={title}>
        <h3>{title}</h3><Flow steps={flows[index]} />
        <p><strong>다음 행동</strong> · {['사용자가 요청', '정해 둔 규칙을 따름', '허용 범위에서 AI가 판단'][index]}</p>
      </article>)}
    </div>
  </div>;
}

const loopNodes = [
  { label: '계획', x: 170, y: 47 },
  { label: '실행', x: 275, y: 141 },
  { label: '관찰', x: 170, y: 237 },
  { label: '판단', x: 65, y: 141 },
];
const loopEdges = ['M213 53 Q270 64 275 114', 'M275 167 Q266 218 213 230', 'M127 231 Q74 216 65 167', 'M65 114 Q75 63 128 50', 'M106 162 Q170 203 234 162'];

export function Simulator() {
  const [scenarioIndex, chooseScenario] = useState(0);
  const [stepIndex, setStep] = useState(0);
  const marker = useId();
  const scenario = scenarios[scenarioIndex];
  const [step, action, observation] = scenario.steps[stepIndex];
  const done = stepIndex === scenario.steps.length - 1;
  const active = step === '재실행' ? 1 : done ? -1 : stepIndex;

  return <>
    <figure className="agent-loop" data-visual="V02">
      <svg viewBox="0 0 340 278" role="img" aria-label="계획에서 실행, 관찰, 판단으로 이어집니다. 판단 뒤 다시 실행하거나 계획을 수정하거나 종료합니다.">
        <defs><marker id={marker} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" fill="currentColor" /></marker></defs>
        {loopEdges.map((edge, index) => <path key={edge} d={edge} className="agent-edge" strokeDasharray={index === 4 ? '4 4' : undefined} markerEnd={`url(#${marker})`} />)}
        {loopNodes.map(({ label, x, y }, index) => <g key={label} className="agent-node" data-active={index === active}>
          <rect x={x - 39} y={y - 23} width="78" height="46" rx="13" /><text x={x} y={y} dominantBaseline="central" textAnchor="middle">{label}</text>
        </g>)}
        <text x="170" y="125" textAnchor="middle" className="agent-loop-title">Agent Loop</text>
        <text x="170" y="153" textAnchor="middle" className="agent-loop-label">판단 → 재실행</text>
      </svg>
      <figcaption><strong>판단에서 갈라지는 경로</strong><ul><li>자료가 부족하면 실행으로 돌아갑니다.</li><li>비교 기준을 바꿔야 하면 계획을 수정합니다.</li><li>목표를 달성하면 결과를 제공합니다.</li><li>권한·비용·반복 한도에 이르면 멈추거나 확인을 요청합니다.</li></ul></figcaption>
    </figure>
    <div className="agent-panel" data-visual="V03">
      <Choices label="시뮬레이션 사례" options={scenarios.map(({ name }) => name)} value={scenarioIndex} change={(index) => { chooseScenario(index); setStep(0); }} />
      <p><strong>목표</strong> · {scenario.goal}</p>
      <p className="agent-note">교육용 가상 시뮬레이션입니다. 실제 검색·코드 실행·일정 등록·게시는 이루어지지 않습니다.</p>
      <div className="agent-result" aria-live="polite">
        <h3>{stepIndex + 1} / {scenario.steps.length} · {step}</h3><p>{action}</p><p><strong>결과 및 판단</strong> · {observation}</p>
      </div>
      <div className="agent-controls">
        <button type="button" disabled={stepIndex === 0} onClick={() => setStep(stepIndex - 1)}>이전</button>
        <button type="button" disabled={stepIndex === 0} onClick={() => setStep(0)}>초기화</button>
        <button type="button" disabled={done} onClick={() => setStep(stepIndex + 1)}>다음 단계</button>
      </div>
      <details><summary>전체 단계 비교표</summary><Table caption={scenario.name} headers={['단계', '행동', '결과 및 판단']} rows={scenario.steps} /></details>
    </div>
  </>;
}

export function Paths() {
  const [selected, select] = useState(1);
  const [name, , , path, permission] = connections[selected];
  return <div data-visual="V08">
    <div className="agent-grid two">
      <article className="agent-card"><h3>서비스와 연결</h3><div className="agent-map"><strong>AI 앱 → 도구 호출</strong><span>↓ 연결 경로</span><div className="agent-map-row"><span>직접 API → 서비스</span><span>MCP 클라이언트 ↔ 서버 → 리소스 또는 API</span></div></div></article>
      <article className="agent-card"><h3>사용자 환경에서 실행</h3><div className="agent-map"><strong>AI 앱 → 도구 호출</strong><span>↓ 실행 경로</span><div className="agent-map-row"><span>Browser Use → 웹사이트</span><span>Computer Use → 화면·앱</span><span>CLI → 명령 실행 환경</span></div></div></article>
    </div>
    <Choices label="연결 경로 선택" value={selected} change={select} options={connections.map(([label]) => label)} />
    <div className="agent-result" aria-live="polite"><h3>{name}</h3><p>{path}</p><p>{permission}</p></div>
  </div>;
}

const collaboration = [
  ['메인 에이전트', '보고서 요청', '작업 배정과 결과 취합', '사용자의 비교 목적과 완료 조건이 반영됐나요?'],
  ['자료 수집', '모델 목록과 공식 출처 목록', '모델 카드·원문·버전·날짜', '자료가 공식 출처에서 왔나요?'],
  ['데이터 분석', '수집된 자료와 평가 기준', '조건이 같은 비교표와 비교 불가 목록', '평가 버전과 측정 조건이 일치하나요?'],
  ['보고서 작성', '검증할 비교표와 주석', '출처를 포함한 보고서 초안', '불확실성과 누락이 표시됐나요?'],
  ['사실 검증과 결과 검토', '초안 및 원문', '보완 요청 또는 승인 요청', '모든 비교 근거를 추적할 수 있나요?'],
  ['사용자 확인', '검증된 결과와 게시 범위', '게시 승인 또는 수정 요청', '게시 전에 사용자가 확인했나요?'],
];

export function Collaboration() {
  const [index, setIndex] = useState(0);
  const [name, input, output, check] = collaboration[index];
  return <div data-visual="V10">
    <div className="agent-map"><span>사용자의 보고서 요청</span><span>↓</span><strong>메인 에이전트 · 작업 조율</strong><span>⇅ 결과 전달과 확인</span><div className="agent-map-row">{collaboration.slice(1, 4).map(([label]) => <span key={label}>{label}</span>)}</div><span>수집 → 분석 → 작성</span><span>↓</span><strong>사실 검증과 결과 검토</strong><div className="agent-map-row"><span>보완 필요 ↺ 메인 에이전트</span><span>검토 완료 → 사용자 확인</span></div></div>
    <p>서로 다른 모델의 자료 수집은 병렬로 진행할 수 있습니다. 분석은 수집 자료가 필요하고 보고서는 분석 결과를 바탕으로 작성합니다.</p>
    <Choices label="협업 역할 선택" options={collaboration.map(([label]) => label)} value={index} change={setIndex} />
    <div className="agent-result" aria-live="polite"><h3>{name}</h3><p>입력 · {input}</p><p>출력 · {output}</p><p>검증 · {check}</p></div>
    <Table caption="협업 역할과 실행 체계" headers={['개념', '비유', '모델 동향 조사 사례']} rows={roles.map((role) => role.slice(0, 3))} />
  </div>;
}

const filterIndices = [1, 2, 3] as const;

export function ToolFinder() {
  const [filters, setFilters] = useState(['', '', '']);
  const visible = tools.filter((tool) => filterIndices.every((index, position) => !filters[position] || filters[position] === tool[index]));
  return <div data-visual="V11">
    <div className="agent-controls">
      {filterIndices.map((index, position) => <label key={index}>{['유형', '목적', '난이도'][position]}
        <select value={filters[position]} onChange={(event) => { const value = event.target.value; setFilters(filters.map((previous, item) => item === position ? value : previous)); }}>
          <option value="">전체</option>{[...new Set(tools.map((tool) => tool[index]))].map((option) => <option key={option}>{option}</option>)}
        </select>
      </label>)}
      <button type="button" onClick={() => setFilters(['', '', ''])} disabled={filters.every((value) => !value)}>전체 보기</button>
    </div>
    <p aria-live="polite">{visible.length ? `${visible.length}개 도구` : '이 조합에 맞는 도구가 없습니다. 필터를 변경하거나 전체 보기를 선택하세요.'}</p>
    <div className="agent-grid three">{visible.map(([name, type, purpose, difficulty, summary, url]) => <article key={name} className="agent-card">
      <h3>{name}</h3><p className="agent-note">{type} · {purpose} · {difficulty}</p><p>{summary}</p>
      <p><a href={url}>공식 안내</a> · 공식 자료 확인 {checkedAt}</p>
    </article>)}</div>
    <details><summary>전체 도구 비교표</summary><Table caption="도구 유형, 목적과 활용" headers={['서비스', '유형', '목적', '주요 활용']} rows={tools.map(([name, type, purpose, , summary]) => [name, type, purpose, summary])} /></details>
  </div>;
}

export function Spectrum() {
  const [selected, select] = useState(0);
  const [name, example, limit] = spectrum[selected];
  return <div data-visual="V12">
    <Choices label="AI 활용 방식" options={spectrum.map(([label]) => label)} value={selected} change={select} />
    <div className="agent-result" aria-live="polite"><h3>{name}</h3><p>{example}</p><p>{limit}</p></div>
    <p>맞춤화, 도구 사용, 자율성, 지속성은 서로 독립적인 특성입니다. 이 순서는 학습용이며 공식 등급이나 필수 발전 순서로 쓰이지 않습니다.</p>
  </div>;
}

const ecosystem = [
  ['인터페이스', 'Chat · IDE · Web', '사용자가 목표를 전달하고 결과를 확인하는 화면', '작업 접수 창구', '웹에서 모델 비교 목적을 입력합니다.', '인터페이스는 사용자가 만나는 화면이며, 작업 조율은 별도의 실행 구조에서 이루어집니다.', 'Claude Code', 'https://code.claude.com/docs/en/overview'],
  ['실행 조율', 'Agent · Subagent · Orchestration', '목표에 따라 행동을 선택하고 역할과 결과를 조율', '담당자와 전문팀', '모델 카드 수집과 분석을 배정합니다.', '담당자의 판단과 팀의 작업 순서를 구분합니다.', 'Anthropic', 'https://www.anthropic.com/research/building-effective-agents'],
  ['모델', 'LLM · Reasoning · Multimodal', '언어·추론과 입력 해석을 담당', '정보를 해석하는 두뇌', '평가 설명과 결과 그래프를 해석합니다.', '모델의 능력과 도구를 실제로 사용하는 실행 방식은 별개의 특성입니다.', 'OpenAI 모델 문서', 'https://developers.openai.com/api/docs/models'],
  ['지침과 맥락', 'Prompt · Skills · Projects · Memory', '지시·업무 절차·작업 자료·선호 정보를 제공', '매뉴얼과 작업실', '공식 출처 우선 규칙과 보고서 형식을 참고합니다.', 'Skills는 절차, Projects는 공간, Memory는 이후에 활용할 정보를 담습니다.', 'Claude Code Skills', 'https://code.claude.com/docs/en/skills'],
  ['지식', 'Knowledge · RAG · LLM Wiki', '참고 자료를 보관하고 필요한 근거를 제공합니다.', '자료실과 색인', '평가 조건 원문을 찾아 근거로 씁니다.', '위키는 저장·구조화, RAG는 검색·활용에 해당합니다.', 'Dify 지식 도구', 'https://docs.dify.ai/en/home'],
  ['연결과 실행', 'Tools · API · MCP · Browser · Computer · CLI', '외부 시스템과 통신하고 작업합니다.', '도구함과 연결선', '평가 사이트를 읽고 표를 검증합니다.', 'MCP와 API는 연결, 브라우저·컴퓨터·CLI는 실행 방식입니다.', 'MCP', 'https://modelcontextprotocol.io/docs/learn/architecture'],
  ['실행 지원과 안전', 'Harness · 권한 · 로그 · 검증', '실행 상태와 제약, 오류 대응, 검증을 지원합니다.', '업무 운영 체계', '읽기 권한과 반복 비용 한도를 적용합니다.', '하네스는 실행 환경, 오케스트레이션은 업무 조율입니다.', 'Anthropic', 'https://www.anthropic.com/research/building-effective-agents'],
];

const ecosystemTerms = [
  [],
  ['Subagent', 'Orchestration', 'Multi-Agent', 'Agent Loop'],
  ['LLM', 'Reasoning model', 'Multimodal'],
  ['Prompt', 'Skills', 'Projects', 'Memory'],
  ['Knowledge Base', 'RAG', 'LLM Wiki'],
  ['Tools', 'API', 'MCP', 'Browser Use', 'Computer Use', 'CLI'],
  ['Harness', 'Guardrails', 'Human-in-the-loop'],
];

export function Ecosystem() {
  const [selected, select] = useState(1);
  const [termName, selectTerm] = useState('');
  const [name, , definition, analogy, example, difference, source, url] = ecosystem[selected];
  const available = ecosystemTerms[selected].filter((label) => glossary.some((term) => term.term === label));
  const term = glossary.find((item) => item.term === termName);
  const benchmark = components.find(([label]) => label === termName)?.[2] ?? connections.find(([label]) => label === termName)?.[2] ?? example;
  return <div data-visual="V13">
    <div className="agent-map">
      {[[0], [1], [2, 3, 4, 5], [6]].map((group, index) => <div className="agent-map-layer" key={group[0]}>
        {index > 0 && <span>{index === 3 ? '↑ 전체 실행 지원' : '↓'}</span>}
        <div className="agent-map-row">{group.map((i) => <button key={i} type="button" aria-pressed={selected === i} onClick={() => { select(i); selectTerm(''); }}><strong>{ecosystem[i][0]}</strong><small>{ecosystem[i][1]}</small></button>)}</div>
      </div>)}
    </div>
    {available.length > 0 && <Choices label="지도에서 용어 선택" options={available} value={available.indexOf(termName)} change={(index) => selectTerm(available[index])} />}
    <div className="agent-result" aria-live="polite"><h3>{term?.term ?? name}</h3><p>{term?.definition ?? definition}</p><p>비유 · {term?.analogy ?? analogy}</p><p>벤치마킹 사례 · {term ? benchmark : example}</p><p>{term?.caution ?? difference}</p><a href={url}>{source} 공식 자료</a></div>
    <p>관계를 이해하기 위한 지도입니다. 실제 시스템은 여러 요소를 필요한 방식으로 조합합니다.</p>
  </div>;
}

export function Quiz() {
  const [extra, setExtra] = useState(false);
  const items = extra ? extraQuiz : quiz;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const done = index === items.length;
  const pick = answers[index];
  const current = items[index];

  function reset() { setAnswers({}); setIndex(0); }
  return <div data-visual="V14">
    <Choices label="문제 묶음" options={['기본 7문항', '추가 연습']} value={extra ? 1 : 0} change={(value) => { setExtra(value === 1); reset(); }} />
    <div className="agent-panel">
      {done ? <div className="agent-result" aria-live="polite"><h3>학습을 마쳤습니다</h3><p>{items.length}문항 중 {items.filter((item, i) => answers[i] === item[1]).length}개를 맞혔습니다. 이전 문제로 돌아가 근거를 다시 읽어 보세요.</p></div> : <>
        <h3>{index + 1} / {items.length} · {current[0]}</h3>
        <Choices label="판별 결과 선택" options={quizChoices} value={pick ?? -1} locked={pick !== undefined} change={(choice) => setAnswers({ ...answers, [index]: choice })} />
        <div aria-live="polite">{pick !== undefined && <p className="agent-result"><strong>{pick === current[1] ? '맞았습니다' : `판단 예시 · ${quizChoices[current[1]]}`}</strong><br />{current[2]}</p>}</div>
      </>}
      <div className="agent-controls">
        <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>이전</button>
        <button type="button" onClick={reset}>재시작</button>
        <button type="button" disabled={done || pick === undefined} onClick={() => setIndex(index + 1)}>{index === items.length - 1 ? '결과 보기' : '다음'}</button>
      </div>
    </div>
    <details><summary>기본 문제 판단표</summary><Table caption="판별 상황과 이유" headers={['상황', '판단', '이유']} rows={quiz.map(([question, answer, reason]) => [question, quizChoices[answer], reason])} /></details>
  </div>;
}

export function Recommendation() {
  const [purpose, setPurpose] = useState(0);
  const [mode, setMode] = useState(0);
  const [name, reason] = recommendations[purpose][mode];
  return <div data-visual="V15">
    <Choices label="목적" options={purposes} value={purpose} change={setPurpose} />
    <Choices label="활용 방식" options={workModes} value={mode} change={setMode} />
    <div className="agent-result" aria-live="polite"><h3>{name}</h3><p>{reason}</p></div>
    <Table caption="목적과 활용 방식에 따른 추천" headers={['목적', ...workModes]} rows={recommendations.map((row, index) => [purposes[index], ...row.map(([title]) => title)])} />
  </div>;
}
