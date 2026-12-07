import content from '../../data/learn/ai-agent/content.json';
import glossaryData from '../../data/learn/ai-agent/glossary.json';
import quizData from '../../data/learn/ai-agent/quiz.json';

export type Point = { term?: string; desc?: string };
export type PointList = { title?: string; style: 'terms' | 'steps' | 'chips' | 'bullets'; items: Point[] };
/** 화면용 구조. 원래 문장(body·example·caution)은 기록용으로 그대로 둔다. */
export type SectionView = { teaser?: string; summary?: string; flow?: string[]; lists: PointList[]; exampleTitle?: string; exampleFlow?: string[]; examples?: Point[]; cautions?: string[] };
export type Section = { id: string; title: string; body: string; example?: string; caution?: string; view: SectionView };
export type Term = { term: string; definition: string; analogy: string; content_id: string; example: string; caution: string; related: string[] };
export type QuizItem = { question: string; answer: string; explanation: string; options: string[] };
export type Scenario = { name: string; goal: string; steps: string[] };
export type Faq = { question: string; answer: string };

export const sections: Section[] = content.sections as Section[];
export const compare = content.compare;
export const prompts = content.prompts;
export const glossary: Term[] = glossaryData;
export const quiz: QuizItem[] = quizData.quiz;
export const faq: Faq[] = quizData.faq;
export const scenarios: Scenario[] = quizData.scenarios;

// 명세(03 정보 구조)의 하위 메뉴. phase는 공개 차수다. 지금은 1차만 화면에 보인다.
export const groups = [
  { anchor: 'what', title: 'AI 에이전트란?', ids: ['AG-001', 'AG-002'], level: '기본', phase: 1 },
  { anchor: 'how', title: '어떻게 일할까?', ids: ['AG-003'], level: '기본', phase: 1 },
  { anchor: 'parts', title: '구성 요소', ids: ['AG-004', 'AG-005', 'AG-006', 'AG-007'], level: '활용·심화', phase: 1 },
  { anchor: 'tools', title: 'AI 도구 유형', ids: ['AG-013'], level: '활용', phase: 1 },
  { anchor: 'check', title: '이해도 점검', ids: ['AG-016'], level: '기본·활용', phase: 1 },
] as const;

export const PUBLISHED_IDS = new Set<string>(groups.flatMap((group) => group.ids));
export const UPDATED_AT = '2026-12-07';

export function section(id: string) {
  const found = sections.find((item) => item.id === id);
  if (!found) throw new Error(`콘텐츠 ${id}가 없습니다.`);
  return found;
}

export function termsOf(id: string) {
  return glossary.filter((term) => term.content_id === id);
}

export function termAnchor(term: string) {
  return `term-${term.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

export function sectionAnchor(id: string) {
  return id.toLowerCase();
}

export const SITE_URL = 'https://www.digitallifecoach.kr';
