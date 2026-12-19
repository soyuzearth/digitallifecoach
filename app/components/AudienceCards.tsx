import Link from 'next/link';
import { audiences, reviewsHref, targetLabels } from '../lib/catalog';

export function AudienceCards() {
  return (
    <div className="audience-grid">
      {audiences.map((audience) => (
        <article className="audience-card" key={audience.key}>
          <h3>{targetLabels[audience.key]}</h3>
          <ul>{audience.courses.map((course) => <li key={course.title}>{course.title}{course.isNew && <span className="new-badge">새 과정</span>}{course.tagline && <span className="course-tagline">{course.tagline}</span>}</li>)}</ul>
          <div className="audience-actions">
            <Link className="button button-primary" href={reviewsHref(audience.key)} aria-label={`${targetLabels[audience.key]} 교육 안내·후기 보기`}>교육 안내·후기 보기</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
