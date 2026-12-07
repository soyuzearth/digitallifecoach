import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactSection } from '../components/ContactSection';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { audiences, coursePosts, programs, reviews, reviewsHref, targetLabels } from '../lib/catalog';

export const metadata: Metadata = {
  title: '강의 후기 | 김미진 AI·디지털 교육',
  description: '교육 대상과 주제별로 AI 강의 후기를 찾아보고 교육을 문의하세요.',
  alternates: { canonical: '/reviews' },
  openGraph: { title: '강의 후기 | 김미진 AI·디지털 교육', description: '교육 대상과 주제별로 AI 강의 후기를 찾아보고 교육을 문의하세요.', url: '/reviews', siteName: '디지털라이프코칭센터', locale: 'ko_KR', type: 'website', images: [{ url: '/og.png', width: 1200, height: 630, alt: '김미진 AI·디지털 교육 강의 후기' }] },
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return <Link className="chip" href={href} scroll={false} aria-current={active ? 'true' : undefined}>{children}</Link>;
}

export default async function ReviewsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const target = typeof params.target === 'string' && Object.hasOwn(targetLabels, params.target) ? params.target : undefined;
  const program = programs.find((item) => item.key === params.program);

  // 대상과 주제를 둘 다 고르면 양쪽에 모두 맞는 강의와 후기만 보여준다.
  const audience = audiences.find((item) => item.key === target);
  const courses = audience && program
    ? audience.courses.filter((course) => program.courses.includes(course))
    : (audience ?? program)?.courses;
  const visible = reviews.filter((review) => (!target || review.targets.includes(target)) && (!program || program.match(review)));

  return (
    <main>
      <SiteHeader />
      <section className="section reviews">
        <p className="eyebrow">LECTURE REVIEWS</p>
        <h1>강의 후기 찾기</h1>
        <p className="reviews-lead">교육 대상과 강의 주제를 함께 고를 수 있습니다.</p>

        <div className="filters">
          <nav className="filter-row" aria-label="교육 대상">
            <span className="filter-label">대상</span>
            <div className="chip-row">
              <Chip href={reviewsHref(undefined, program?.key)} active={!target}>전체</Chip>
              {Object.entries(targetLabels).map(([key, label]) => <Chip key={key} href={reviewsHref(key, program?.key)} active={target === key}>{label}</Chip>)}
            </div>
          </nav>
          <nav className="filter-row" aria-label="강의 주제">
            <span className="filter-label">주제</span>
            <div className="chip-row">
              <Chip href={reviewsHref(target)} active={!program}>전체</Chip>
              {programs.map((item) => <Chip key={item.key} href={reviewsHref(target, item.key)} active={program?.key === item.key}>{item.title}</Chip>)}
            </div>
          </nav>
        </div>

        {courses && (
          <>
            <h2>교육 안내</h2>
            {courses.length === 0 && <p className="reviews-empty">이 대상과 주제에 맞춘 교육 안내는 아직 없습니다. <button type="button" className="course-inquiry" popoverTarget="contact-popover">맞춤 교육 문의하기</button></p>}
            <div className="course-list">
              {courses.map((course) => {
                const posts = coursePosts(course);
                return (
                  <article className="course-card" key={course.title}>
                    <div>
                      {course.isNew && <span className="new-badge">새 과정</span>}
                      <h3>{course.title}</h3>
                      <p>{course.summary ?? '교육 내용은 기관의 목적에 맞춰 안내해 드립니다. 문의해 주세요.'}</p>
                      <dl>
                        {course.output && <div><dt>결과물</dt><dd>{course.output}</dd></div>}
                        {course.tools && <div><dt>사용 도구</dt><dd>{course.tools}</dd></div>}
                        <div><dt>대상</dt><dd>{course.who}</dd></div>
                      </dl>
                      <button type="button" className="course-inquiry" popoverTarget="contact-popover">이 강의 문의하기</button>
                    </div>
                    <div>
                      {course.learn && <><h4>교육 내용</h4><ul>{course.learn.map((item) => <li key={item}>{item}</li>)}</ul></>}
                      {posts.length > 0 && (
                        <>
                          <h4>블로그 강의 후기</h4>
                          <ul className="course-posts">{posts.map((post) => <li key={post.link}><a href={post.link} target="_blank" rel="noopener noreferrer">{post.title} (새 창) <span aria-hidden="true">↗</span></a></li>)}</ul>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}

        <h2>후기 {visible.length}건</h2>
        {visible.length === 0 ? (
          <p className="reviews-empty">조건에 맞는 후기가 아직 없습니다. 아래 연락처로 문의해 주세요.</p>
        ) : (
          <ul className="review-list">
            {visible.map((review) => (
              <li key={review.link}>
                <a className="review-card" href={review.link} target="_blank" rel="noopener noreferrer">
                  {review.date && <time dateTime={review.date}>{review.date.replaceAll('-', '.')}</time>}
                  <h3>{review.title}</h3>
                  <span className="review-tags">{[...review.targets.map((key) => targetLabels[key]), ...programs.filter((item) => item.match(review)).map((item) => item.title)].join(' · ')}</span>
                  <span className="review-more">블로그에서 읽기 (새 창) <span aria-hidden="true">↗</span></span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
