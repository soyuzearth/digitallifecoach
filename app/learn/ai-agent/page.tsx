import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '../../components/SiteFooter';
import { SiteHeader } from '../../components/SiteHeader';
import { JsonLd, ORG_ID, SITE_URL } from '../../lib/site';
import { checkedAt, comparison, components, connections, faq, researchComparison, sources } from './content';
import { Collaboration, Ecosystem, Flow, GoalComparison, Paths, Quiz, Recommendation, Simulator, Spectrum, Table, ToolFinder } from './Interactions';
import { Glossary } from './Glossary';
import './agent.css';

const title = 'AI 에이전트의 이해';
const description = 'AI 모델 벤치마킹을 따라가며 AI 에이전트의 작동 원리, 도구, 안전한 위임을 배웁니다.';
const path = '/learn/ai-agent';
const url = SITE_URL + path;
const topics = [
  ['what', '에이전트란?'], ['how', '작동 원리'], ['parts', '구성 요소'],
  ['connections', '외부 연결'], ['systems', '자동화와 협업'], ['tools', '도구와 추천'],
  ['check', '퀴즈와 FAQ'], ['glossary', '용어 사전'],
];

export const metadata: Metadata = {
  title: title + ' | AI 배움터',
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url, type: 'article', locale: 'ko_KR', images: ['/og.png'] },
};

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: '홈', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'AI 배움터', item: SITE_URL + '/learn' },
      { '@type': 'ListItem', position: 3, name: title, item: url },
    ] },
    { '@type': ['Article', 'LearningResource'], headline: title, description, url, inLanguage: 'ko-KR', dateModified: checkedAt, publisher: { '@id': ORG_ID }, isAccessibleForFree: true, citation: sources.map(([, source]) => source) },
    { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) },
  ],
};

export default function AgentPage() {
  return <main>
    <SiteHeader />
    <JsonLd data={graph} />
    <div className="section learn agent">
      <nav aria-label="현재 위치"><Link href="/learn">AI 배움터</Link> / AI 에이전트</nav>
      <header className="learn-hero">
        <h1>{title}</h1>
        <p className="learn-lead">{description}</p>
        <div className="agent-choices" aria-label="학습 경로">
          <a href="#what">5분 기본 학습</a><a href="#how">15분 활용 학습</a><a href="#ecosystem">심화 탐색</a>
        </div>
      </header>
      <nav className="agent-toc" aria-label="목차">{topics.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}</nav>

      <section id="what">
        <h2 id="ag-001">같은 목표를 맡기면 어떻게 일할까요?</h2>
        <p>AI 에이전트는 목표를 받아 상황을 파악하고, 필요한 행동을 골라 도구로 실행하고, 결과를 확인해 다음 행동을 결정하는 시스템입니다. 여기서는 언어 모델을 사용하는 에이전트를 설명합니다. 업계에서 합의한 단일 정의는 없습니다.</p>
        <p><strong>다음 행동을 누가 결정하고 실행하는지</strong> 보세요. 같은 모델 비교표라도 사용자가 질문을 이어갈 때, 정해진 절차가 돌아갈 때, AI가 추가 조사를 판단할 때의 작업 방식은 다릅니다.</p>
        <GoalComparison />
        <Table caption="한 목표를 수행하는 다섯 가지 방식" headers={['방식', '모델 비교 작업 과정', '다음 행동을 정하는 주체']} rows={comparison} />
        <p>일반 채팅도 설정이나 기능에 따라 검색을 반복할 수 있습니다. 어떤 제품이든 맡긴 작업이 실제로 어떻게 실행되는지 살펴보세요.</p>
      </section>

      <section id="how">
        <h2 id="ag-003">실행 결과가 다음 행동을 바꿉니다</h2>
        <p>목표 → 계획 → 실행 → 관찰 → 판단 → 재실행 또는 종료. 이 과정을 Agent Loop라고 부릅니다. 계획을 따로 표시하지 않는 구현도 있으며, 같은 일의 반복만으로는 누가 다음 행동을 판단하는지 알 수 없습니다.</p>
        <Simulator />
        <div id="research">
          <h3>Deep Research는 왜 에이전트일까요?</h3>
          <p>조사도 위임할 수 있는 전문 작업입니다. 자료를 읽고 부족한 근거를 찾으면 검색 방향이나 출처를 바꾼 뒤 결과를 다시 평가합니다.</p>
          <div className="agent-grid two" data-visual="V04">
            <article className="agent-card"><h3>단순 검색형 채팅</h3><Flow steps={['사용자 질문', '웹 검색', '결과 분석', '답변']} /></article>
            <article className="agent-card"><h3>Deep Research</h3><Flow steps={['사용자 목표', '조사 계획', '검색과 분석', '정보가 충분한지 판단']} /><div className="agent-branches"><p>부족함 ↺ 검색과 분석</p><p>충분함 → 종합 보고서</p></div></article>
          </div>
          <p>위 단순 검색 흐름은 한 가지 예시입니다. 일반 채팅에서도 반복 검색을 지원할 수 있습니다.</p>
          <Table caption="조사 에이전트와 코딩 에이전트" headers={['구분', 'Deep Research', 'Claude Code']} rows={researchComparison} />
          <p>모델 비교 웹사이트에서 모바일 표 잘림을 발견하면, 수정하고 같은 화면에서 다시 테스트합니다. 실제 테스트 범위는 사용 가능한 도구와 권한에 따라 달라집니다.</p>
          <div className="agent-map" data-visual="V05"><strong>목표 기반 작업 · AI 에이전트</strong><span>↓ 맡긴 업무와 실행 환경에 따라</span><div className="agent-map-row">
            <span>리서치 · Deep Research</span><span>코딩 · Claude Code / Codex</span><span>컴퓨터 조작 · Computer Use 기반</span><span>범용 업무 · ChatGPT Work</span>
          </div></div>
          <p>한 에이전트가 여러 유형을 겸할 수 있고 한 제품 안에도 여러 실행 방식이 공존합니다.</p>
        </div>
      </section>

      <section id="parts">
        <h2>에이전트는 무엇으로 구성될까요?</h2>
        <p>모델은 자료를 해석하고, 루프는 결과를 다음 행동에 연결합니다. 도구가 외부 환경에서 실행한 결과는 다시 모델과 루프로 돌아옵니다.</p>
        <figure className="agent-map" data-visual="V06">
          <span>사용자 목표 ↓</span>
          <div className="agent-harness">
            <h3>Harness · 실행과 검증 환경</h3>
            <div className="agent-map-row"><span>Prompt · 지시</span><span>Skills · 작업 방법</span><span>Context / Memory · 맥락</span><span>Knowledge · RAG / Wiki</span></div>
            <p>↓ 작업에 필요한 정보</p><div className="agent-map-row"><strong>LLM · 자료 해석과 추론</strong><strong>Agent Loop · 다음 행동 선택</strong></div>
            <p>↓ 도구 요청</p><div className="agent-map-row"><span>도구 · 검색, 파일, 앱</span><span>실행 환경 · 웹, 파일 시스템</span></div>
            <p>↺ 실행 결과를 LLM과 Loop에 제공</p><p>권한 · 상태 · 로그 · 검증이 실행을 지원하고 통제합니다.</p>
          </div>
          <figcaption>Memory, Skills, MCP, RAG의 필요 여부는 작업과 구현에 따라 달라집니다.</figcaption>
        </figure>
        <div className="agent-grid three" data-visual="V07">
          <article className="agent-card" id="ag-006"><h3>Projects · 작업실</h3><p><strong>어디에서 일할까요?</strong> 모델 비교 자료와 대화의 맥락을 모아 둡니다.</p></article>
          <article className="agent-card" id="ag-005"><h3>Skills · 업무 매뉴얼</h3><p><strong>어떻게 일할까요?</strong> 비교 기준과 출처 검증 절차를 재사용합니다.</p></article>
          <article className="agent-card"><h3>Agent · 담당자</h3><p><strong>누가 판단하고 실행할까요?</strong> 평가 자료를 보고 부족한 근거를 더 찾습니다.</p></article>
        </div>
        <p id="ag-016">AI 학습 코치나 AI 비서는 맡는 역할을, 에이전트는 작업의 실행 방식을 설명합니다. 작업실·매뉴얼·담당자는 한 작업에서 함께 쓰일 수 있습니다.</p>
        <details id="ag-004" open><summary>구성 요소 15개 비교표</summary><Table caption="구성 요소와 모델 벤치마킹 사례" headers={['개념', '쉬운 설명', '벤치마킹 사례']} rows={components} /></details>
        <details id="ag-007"><summary>심화 · 기억, 추론, 멀티모달, RAG와 Wiki</summary><p>Context는 지금 필요한 정보입니다. Memory는 이후 재사용할 정보이며, 프로젝트의 자료와 앱의 기억 범위는 서비스마다 다릅니다. 추론 모델은 복잡한 문제 해결에, 멀티모달 모델은 글·이미지 같은 여러 형태의 입력 처리에 쓰입니다. 이 능력과 동적 실행 여부는 별개입니다.</p><p>위키는 자료를 구조화하는 접근이고 RAG는 관련 원문을 찾아 모델에 제공하는 방식입니다. 모델 문서와 변경 이력을 모은 위키를 RAG의 자료원으로 활용할 수 있습니다.</p></details>
      </section>

      <section id="connections">
        <h2 id="ag-008">AI가 외부 세계와 연결되는 방법</h2>
        <p>모델이 구조화된 호출 요청을 만들면 앱이 권한과 인자를 확인해 실행하고 결과를 돌려줍니다. API는 프로그램 인터페이스이며 MCP는 앱과 도구·리소스를 연결하는 표준입니다. MCP 서버가 필요에 따라 API를 사용합니다.</p>
        <Paths />
        <div id="ag-009"><Table caption="외부 도구 연결과 실행 방식" headers={['개념', '설명', '예시']} rows={connections.map((item) => item.slice(0, 3))} /></div>
        <p>브라우저는 화면뿐 아니라 DOM이나 접근성 정보를 사용할 수 있습니다. 브라우저를 화면과 입력으로 조작하는 경우에는 Computer Use와 겹칩니다.</p>
      </section>

      <section id="systems">
        <h2 id="ag-010">고정된 흐름과 목표 기반 작업</h2>
        <p>매일 오전 9시에 모델 목록을 기록하면 시간 기반 자동화입니다. 이후 AI가 새로운 모델의 평가 조건을 확인하고 근거가 부족하면 추가 조사를 결정하도록 맡길 수 있습니다. Workflow는 작업 흐름, Automation은 조건에 따른 실행, Trigger는 예약이나 이벤트 같은 시작 조건입니다.</p>
        <div className="agent-grid two" data-visual="V09">
          <article className="agent-card"><h3>고정 워크플로</h3><Flow steps={['예약 시작', '자료 수집', '정해진 기준에 따라 분석', '보고서 작성']} /><p>설계자가 규칙에 따른 분기와 반복을 정할 수 있습니다.</p></article>
          <article className="agent-card"><h3>에이전트</h3><Flow steps={['목표', 'AI가 다음 행동을 판단', '검색·분석·작성 중 실행할 행동 선택', '결과 관찰']} /><div className="agent-branches"><p>작업 필요 ↺ AI 판단</p><p>종료 조건 충족 → 결과 제공</p></div></article>
        </div>
        <p>고정 흐름과 에이전트를 하나의 워크플로에 결합할 수 있습니다. n8n은 고정된 처리 단계와 도구를 사용하는 에이전트 노드를 구성할 수 있는 플랫폼의 예입니다.</p>
        <h3 id="ag-011">여러 역할과 검증을 어떻게 조율할까요?</h3>
        <p>하네스는 실행을 지원하고 통제하는 체계입니다. 오케스트레이션은 작업 순서, 병렬 실행, 결과 취합을 조율합니다. 팀으로 나누면 검토에 도움을 받을 수 있고, 간단한 일에는 조율 비용이 생길 수 있습니다.</p>
        <Collaboration />
        <details id="ag-012"><summary>심화 · AI 시스템 설계 방식</summary><dl><dt>Prompt Engineering</dt><dd>모델이 실행할 지시를 설계합니다.</dd><dt>Context Engineering</dt><dd>필요한 정보를 적절한 시점에 제공하도록 설계합니다.</dd><dt>Harness Engineering</dt><dd>권한, 상태, 도구, 검증과 복구를 포함한 실행 환경을 설계합니다.</dd></dl><p>용어의 범위는 구현에 따라 달라질 수 있습니다.</p></details>
      </section>

      <section id="tools">
        <h2 id="ag-013">어떤 AI 활용 방식이 필요할까요?</h2>
        <h3 id="ag-002">AI 활용 방식의 스펙트럼</h3><Spectrum />
        <h3>도구 비교</h3><p>한 제품에서 여러 역할을 지원할 수 있습니다. 난이도는 학습용 기준이며 요금·플랜·지역·워크스페이스별 이용 조건은 각 공식 자료에서 확인하세요.</p><ToolFinder />
        <h3 id="ag-014">목적에 맞는 방법 찾기</h3><Recommendation />
        <details><summary>범용 실습 프롬프트 8개</summary>
          <ol>
            <li>처음 배우는 사람에게 AI 에이전트 개념을 설명하고 판단 근거를 묻는 확인 퀴즈를 만들어 주세요.</li>
            <li>AI 모델 벤치마크 결과와 토큰 비용을 조사하고, 모델·평가 버전, 조건, 출처, 확인일이 담긴 비교표를 작성해 주세요.</li>
            <li>이번 주 일정에서 충돌 없는 집중 작업 시간을 찾아 제안해 주세요. 승인 전에는 일정을 등록하지 마세요.</li>
            <li>모델 비교 웹페이지를 만들고 모바일에서 표를 테스트한 뒤 문제를 찾아 수정해 주세요.</li>
            <li>관심 분야의 새 소식을 공식 출처와 함께 정리하고 중복 기사와 오래된 정보를 표시해 주세요.</li>
            <li>처음 배우는 주제의 학습 순서와 단계별 실습을 제안하고 필요한 시간과 자료를 점검해 주세요.</li>
            <li>제공한 자료를 주제별로 나누고 원문 근거를 연결해 주세요. 확인이 필요한 내용도 표시해 주세요.</li>
            <li>목표와 현재 진행 상황을 비교하고 다음 주 계획을 제안해 주세요. 실제 변경은 승인 후 진행해 주세요.</li>
          </ol>
        </details>
        <details id="ecosystem"><summary>심화 · AI 기술 생태계 지도</summary><Ecosystem /></details>
      </section>

      <section id="check">
        <h2>안전하게 위임하고 판단해 보기</h2>
        <div className="agent-panel" id="safety">
          <h3 id="ag-015">공개하기 전에 근거와 실행 범위를 확인하세요</h3>
          <ul>
            <li>모델·평가 버전, 측정 조건, 출처, 확인 날짜를 확인하고 비교할 수 없는 점수는 따로 표시합니다.</li>
            <li>읽기 전용 권한부터 시작합니다. 외부 문서의 악성 지시를 사용자 승인으로 처리하지 않습니다.</li>
            <li>게시·삭제·결제·발송 전에는 작업 내용과 대상을 확인하고 승인을 받습니다.</li>
            <li>비용과 반복 횟수를 제한하고 실행 로그와 실제 결과를 확인합니다. 근거 없는 답, 실행 오류, 개인정보 유출, 권한 오남용, 오류 누적도 점검합니다.</li>
          </ul>
        </div>
        <h3 id="ag-017">이것도 에이전트일까요?</h3><Quiz />
        <h3 id="faq">자주 묻는 질문</h3>
        <div data-visual="V16">{faq.map(([question, answer, id]) => <details key={question}><summary>{question}</summary><p>{answer}</p><a href={'#' + id}>관련 설명으로 이동</a></details>)}</div>
      </section>

      <section id="glossary"><h2>용어 사전</h2><Glossary /></section>
      <section id="sources"><h2>공식 출처</h2><p>공식 자료 확인 {checkedAt} · 비유와 사례는 학습용입니다.</p><ul>{sources.map(([name, source]) => <li key={source}><a href={source}>{name}</a></li>)}</ul></section>
      <aside className="agent-panel" aria-label="교육 프로그램"><p>기관 교육에서 이 주제를 다루고 싶으신가요?</p><div className="agent-choices"><Link href="/#programs">교육 프로그램</Link><Link href="/#contact">강의 문의</Link></div></aside>
    </div>
    <SiteFooter />
  </main>;
}
