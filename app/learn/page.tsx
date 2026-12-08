import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { JsonLd, ORG_ID, SITE_URL } from '../lib/site';

const TITLE = 'AI 배움터 | 디지털라이프코칭센터';
const DESCRIPTION = 'AI를 처음 배우는 분을 위한 공개 학습 자료입니다. 쉬운 예시와 시뮬레이션으로 AI의 작동 방식을 살펴보세요.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/learn' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/learn', siteName: '디지털라이프코칭센터', locale: 'ko_KR', type: 'website', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'AI 배움터' }] },
};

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
      hasPart: { '@type': 'LearningResource', name: 'AI 에이전트의 이해', url: SITE_URL + '/learn/ai-agent' },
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
          <p className="learn-lead">{DESCRIPTION}</p>
        </header>
        <section className="program-grid" aria-label="학습 자료">
          <Link className="program-card" href="/learn/ai-agent">
            <h2>AI 에이전트의 이해</h2>
            <p>모델 벤치마킹 사례를 따라가며 AI가 다음 행동을 판단하는 과정과 안전하게 위임하는 방법을 익힙니다.</p>
            <span className="review-more">학습 시작 <span aria-hidden="true">→</span></span>
          </Link>
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
