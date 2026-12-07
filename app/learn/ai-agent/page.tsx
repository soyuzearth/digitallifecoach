import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '../../components/SiteFooter';
import { SiteHeader } from '../../components/SiteHeader';
import { compare, faq, glossary, groups, type PointList, PUBLISHED_IDS, quiz, scenarios, section, sectionAnchor, sections, termAnchor, termsOf, UPDATED_AT } from '../../lib/learn';
import { JsonLd, ORG_ID, SITE_URL } from '../../lib/site';
import { AgentLoopDiagram, AgentPartsDiagram, ChatbotVsAgent } from './Diagrams';
import { GlossarySearch } from './GlossarySearch';
import { LoopSimulator } from './LoopSimulator';
import { OpenOnHash } from './OpenOnHash';
import { Quiz } from './Quiz';

const TITLE = 'AI 에이전트의 이해 | AI 배움터';
const DESCRIPTION = '질문에 답하는 AI에서 목표를 수행하는 AI로. AI 에이전트의 뜻, 작동 원리, 구성 요소를 쉬운 예시와 퀴즈, 용어 사전으로 배워 보세요.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/learn/ai-agent' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/learn/ai-agent', siteName: '디지털라이프코칭센터', locale: 'ko_KR', type: 'article', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'AI 에이전트의 이해' }] },
};


const SOURCES = [
  { title: 'Anthropic, Building effective agents', url: 'https://www.anthropic.com/research/building-effective-agents', note: '워크플로와 에이전트의 구분, 도구와 피드백, 종료 조건 (2024년 글)' },
  { title: 'Google Cloud, Agents overview', url: 'https://docs.cloud.google.com/gemini-enterprise-agent-platform/agents?hl=en', note: '다단계 조사 에이전트 설명 (기업용 문서)' },
  { title: 'Google Cloud, Use the Gemini Deep Research Agent', url: 'https://docs.cloud.google.com/gemini-enterprise-agent-platform/agents/use-deep-research', note: '조사 에이전트가 쓰는 도구 사례 (기업용 문서)' },
  { title: 'Google Antigravity, How AI agents work', url: 'https://antigravity.google/docs/learn/how-agents-work/', note: '도구, MCP, 하위 에이전트 사례' },
  { title: 'Google, Gemini Deep Research', url: 'https://gemini.google/overview/deep-research/', note: '조사 계획을 세우고, 검색하고, 부족한 부분을 찾아 다시 검색한 뒤 보고서 작성' },
  { title: 'OpenAI, Introducing deep research', url: 'https://openai.com/index/introducing-deep-research/', note: '여러 단계로 검색하며 새 정보에 따라 경로를 바꾸는 조사 기능' },
  { title: 'Claude Code Docs, Overview', url: 'https://code.claude.com/docs/en/overview', note: '파일을 고치고 명령을 실행하며 결과를 확인하는 코딩 에이전트' },
  { title: 'OpenAI, Introducing Codex', url: 'https://openai.com/index/introducing-codex/', note: '코드 작성·수정·실행을 돕는 코딩 에이전트' },
  { title: 'Google, NotebookLM is now Gemini Notebook', url: 'https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/', note: 'NotebookLM의 새 이름 (2026년 7월)' },
];

const PAGE_URL = `${SITE_URL}/learn/ai-agent`;

// 검색엔진과 AI가 읽는 이 글의 소개서: 위치, 글 정보, 자주 묻는 질문, 용어 사전
const pageGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'AI 배움터', item: `${SITE_URL}/learn` },
        { '@type': 'ListItem', position: 3, name: 'AI 에이전트의 이해', item: PAGE_URL },
      ],
    },
    {
      '@type': ['Article', 'LearningResource'],
      '@id': `${PAGE_URL}#article`,
      headline: 'AI 에이전트의 이해',
      description: DESCRIPTION,
      url: PAGE_URL,
      inLanguage: 'ko-KR',
      dateModified: UPDATED_AT,
      publisher: { '@id': ORG_ID },
      image: `${SITE_URL}/og.png`,
      learningResourceType: '개념 설명',
      educationalLevel: '입문',
      isAccessibleForFree: true,
      about: sections.filter((item) => PUBLISHED_IDS.has(item.id)).map((item) => ({ '@type': 'Thing', name: item.title })),
      citation: SOURCES.map((source) => source.url),
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: faq.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })),
    },
    {
      '@type': 'DefinedTermSet',
      '@id': `${PAGE_URL}#glossary`,
      name: 'AI 에이전트 용어 사전',
      inLanguage: 'ko-KR',
      hasDefinedTerm: glossary.map((term) => ({ '@type': 'DefinedTerm', name: term.term, description: term.definition, url: `${PAGE_URL}#${termAnchor(term.term)}` })),
    },
  ],
};

function Flow({ steps, label }: { steps: string[]; label: string }) {
  return (
    <ol className="learn-flow" aria-label={label}>
      {steps.map((step) => <li key={step}>{step}</li>)}
    </ol>
  );
}

function Points({ list }: { list: PointList }) {
  if (list.style === 'chips') {
    return <ul className="learn-chips">{list.items.map((point) => <li key={point.term}>{point.term}</li>)}</ul>;
  }
  if (list.style === 'bullets') {
    return <ul className="learn-bullets">{list.items.map((point) => <li key={point.desc}>{point.desc}</li>)}</ul>;
  }
  const Tag = list.style === 'steps' ? 'ol' : 'ul';
  return (
    <Tag className={`learn-points${list.style === 'steps' ? ' learn-points-steps' : ''}`}>
      {list.items.map((point) => (
        <li key={point.term ?? point.desc}>
          {point.term && <strong>{point.term}</strong>}
          {point.desc && <span>{point.desc}</span>}
        </li>
      ))}
    </Tag>
  );
}

function SectionCard({ id }: { id: string }) {
  const item = section(id);
  const view = item.view;
  const terms = termsOf(id);
  const teaser = view.teaser
    ?? view.flow?.slice(0, 5).join(' · ')
    ?? (view.lists[0]?.items ?? []).map((point) => point.term).filter((term) => term && term !== '참고').slice(0, 5).join(' · ');
  return (
    <details className="learn-card" id={sectionAnchor(id)}>
      <summary>
        <h3>{item.title}</h3>
        {teaser && <span className="learn-teaser">{teaser}</span>}
      </summary>
      <div className="learn-card-body">
      {view.summary && <p className="learn-summary">{view.summary}</p>}
      {view.flow && <Flow steps={view.flow} label={`${item.title} 순서`} />}
      {view.lists.map((list, index) => (
        <div key={index} className="learn-block">
          {list.title && <p className="learn-block-title">{list.title}</p>}
          <Points list={list} />
        </div>
      ))}
      {(view.examples || view.exampleFlow) && (
        <div className="learn-example">
          <span>사례{view.exampleTitle ? ` · ${view.exampleTitle}` : ''}</span>
          {view.exampleFlow && <Flow steps={view.exampleFlow} label={`${view.exampleTitle ?? '사례'} 흐름`} />}
          {view.examples && <Points list={{ style: view.examples.some((point) => point.term) ? 'terms' : 'bullets', items: view.examples }} />}
        </div>
      )}
      {view.cautions && (
        <div className="learn-caution">
          <span>주의</span>
          <ul className="learn-bullets">{view.cautions.map((text) => <li key={text}>{text}</li>)}</ul>
        </div>
      )}
      {terms.length > 0 && (
        <p className="learn-card-terms">관련 용어 {terms.map((term) => <a key={term.term} className="learn-tag" href={`#${termAnchor(term.term)}`}>{term.term}</a>)}</p>
      )}
      </div>
    </details>
  );
}

export default function AiAgentPage() {
  const sectionTitles = Object.fromEntries(sections.map((item) => [item.id, item.title]));
  return (
    <main>
      <SiteHeader />
      <OpenOnHash />
      <JsonLd data={pageGraph} />
      <div className="section learn">
        <nav className="learn-breadcrumb" aria-label="현재 위치"><Link href="/learn">AI 배움터</Link> <span aria-hidden="true">/</span> AI 에이전트</nav>
        <header className="learn-hero">
          <p className="eyebrow">AI 배움터 · AI AGENT</p>
          <h1>AI 에이전트의 이해</h1>
          <p className="learn-lead">질문에 답하는 AI에서 목표를 수행하는 AI로. <br />에이전트가 무엇이고 어떻게 일하는지 예시와 퀴즈로 알아봅니다.</p>
          <p className="learn-meta">업데이트 {UPDATED_AT.replaceAll('-', '.')} · 기본 5분 · 활용 15분 · 심화 30분 이상 (예상 학습 시간)</p>
        </header>

        <nav className="learn-toc" aria-label="이 페이지의 목차">
          {groups.map((group) => <a key={group.anchor} className="chip" href={`#${group.anchor}`}>{group.title}</a>)}
          <a className="chip" href="#glossary">용어 사전</a>
        </nav>

        <section className="learn-group" id="what" aria-labelledby="what-title">
          <p className="learn-level">기본</p>
          <h2 id="what-title">AI 에이전트란?</h2>
          <ChatbotVsAgent />
          <div className="learn-cards">
            <SectionCard id="AG-001" />
            <SectionCard id="AG-002" />
          </div>
          <h3 className="learn-subtitle">{compare.title}</h3>
          <div className="learn-table-wrap">
            <table className="learn-table">
              <thead><tr><th scope="col">방식</th><th scope="col">다음 행동은 누가 정하나</th><th scope="col">예시</th></tr></thead>
              <tbody>{compare.rows.map((row) => <tr key={row.mode}><th scope="row">{row.mode}</th><td>{row.decider}</td><td>{row.example}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section className="learn-group" id="how" aria-labelledby="how-title">
          <p className="learn-level">기본</p>
          <h2 id="how-title">어떻게 일할까?</h2>
          <AgentLoopDiagram />
          <div className="learn-cards learn-cards-single">
            <SectionCard id="AG-003" />
          </div>
          <h3 className="learn-subtitle">직접 따라가 보기</h3>
          <LoopSimulator scenarios={scenarios} />
        </section>

        <section className="learn-group" id="parts" aria-labelledby="parts-title">
          <p className="learn-level">활용·심화</p>
          <h2 id="parts-title">구성 요소</h2>
          <AgentPartsDiagram />
          <div className="learn-cards">
            {['AG-004', 'AG-005', 'AG-006', 'AG-007'].map((id) => <SectionCard key={id} id={id} />)}
          </div>
        </section>

        <section className="learn-group" id="tools" aria-labelledby="tools-title">
          <p className="learn-level">활용</p>
          <h2 id="tools-title">AI 도구 유형</h2>
          <div className="learn-cards learn-cards-single">
            <SectionCard id="AG-013" />
          </div>
        </section>

        <section className="learn-group" id="check" aria-labelledby="check-title">
          <p className="learn-level">기본·활용</p>
          <h2 id="check-title">이해도 점검</h2>
          <Quiz items={quiz} />
          <div className="learn-cards learn-cards-single">
            <SectionCard id="AG-016" />
          </div>
          <h3 className="learn-subtitle">자주 묻는 질문</h3>
          <div className="learn-faq">
            {faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="learn-group" id="glossary" aria-labelledby="glossary-title">
          <h2 id="glossary-title">용어 사전</h2>
          <GlossarySearch terms={glossary} sectionTitles={sectionTitles} published={[...PUBLISHED_IDS]} />
        </section>

        <section className="learn-group learn-sources" aria-labelledby="sources-title">
          <h2 id="sources-title">출처와 안내</h2>
          <p className="learn-muted">비유와 단계 구분은 이해를 돕기 위한 교육용 설명이며 공식 표준이 아닙니다. 제품의 기능과 요금은 자주 바뀌므로 각 서비스의 공식 안내를 확인하세요.</p>
          <ul>
            {SOURCES.map((source) => (
              <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title} (새 창, 공식 문서) <span aria-hidden="true">↗</span></a><span>{source.note}</span></li>
            ))}
          </ul>
          <p className="learn-muted">확인 날짜 {UPDATED_AT.replaceAll('-', '.')}</p>
        </section>

        <aside className="learn-next" aria-label="강의 안내">
          <p>이 내용을 기관 교육으로 듣고 싶으신가요?</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/#programs">교육 프로그램 보기</Link>
            <Link className="button button-secondary" href="/#contact">강의 문의하기</Link>
          </div>
        </aside>
      </div>
      <SiteFooter />
    </main>
  );
}
