import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { JsonLd, ORG_ID, SITE_URL } from '../lib/site';

const TITLE = 'AI 배움터 | 디지털라이프코칭센터';
const DESCRIPTION = 'AI를 처음 배우는 분을 위한 공개 학습 자료입니다. 낯선 AI 용어와 개념을 쉬운 예시와 퀴즈로 알아보세요.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/learn' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/learn', siteName: '디지털라이프코칭센터', locale: 'ko_KR', type: 'website', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'AI 배움터' }] },
};

// 배움터 콘텐츠 목록. 새 콘텐츠가 생기면 여기에 한 줄씩 더한다.
const ITEMS = [
  { href: '/learn/ai-agent', title: 'AI 에이전트의 이해', summary: '질문에 답하는 AI에서 목표를 수행하는 AI로. 에이전트의 뜻, 작동 원리, 구성 요소를 예시와 퀴즈로 배웁니다.', tags: ['기본', '퀴즈', '용어 사전 43개'] },
];

const pageGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'AI 배움터', item: `${SITE_URL}/learn` },
      ],
    },
    {
      '@type': 'CollectionPage',
      name: 'AI 배움터',
      description: DESCRIPTION,
      url: `${SITE_URL}/learn`,
      inLanguage: 'ko-KR',
      publisher: { '@id': ORG_ID },
      hasPart: ITEMS.map((item) => ({ '@type': 'LearningResource', name: item.title, description: item.summary, url: `${SITE_URL}${item.href}` })),
    },
  ],
};

export default function LearnPage() {
  return (
    <main>
      <SiteHeader />
      <JsonLd data={pageGraph} />
      <div className="section learn">
        <header className="learn-hero">
          <p className="eyebrow">AI LEARNING</p>
          <h1>AI 배움터</h1>
          <p className="learn-lead">강의에서 자주 받는 질문과 낯선 AI 용어를 누구나 볼 수 있게 정리했습니다. <br />로그인 없이 자유롭게 읽고 복습하세요.</p>
        </header>
        <ul className="learn-list">
          {ITEMS.map((item) => (
            <li key={item.href}>
              <Link className="learn-list-card" href={item.href}>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <span className="learn-list-tags">{item.tags.join(' · ')}</span>
                <span className="review-more">읽어 보기 <span aria-hidden="true">→</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <SiteFooter />
    </main>
  );
}
