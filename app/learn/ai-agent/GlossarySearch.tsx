'use client';

import { useState } from 'react';
import type { Term } from '../../lib/learn';
import { sectionAnchor, termAnchor } from '../../lib/learn';

// 용어 사전: 모든 용어가 처음부터 HTML에 들어 있고, 검색어를 넣으면 맞는 것만 남긴다.
export function GlossarySearch({ terms, sectionTitles, published }: { terms: Term[]; sectionTitles: Record<string, string>; published: string[] }) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const visible = q
    ? terms.filter((term) => [term.term, term.definition, term.analogy, term.example, term.caution].some((text) => text.toLowerCase().includes(q)))
    : terms;

  return (
    <div className="learn-glossary">
      <label className="learn-search">
        <span>용어 검색</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="예: MCP, 스킬, 자동화" />
      </label>
      <p className="learn-muted" aria-live="polite">{q ? `‘${query.trim()}’ 검색 결과 ${visible.length}개` : `전체 ${terms.length}개`}</p>
      {visible.length === 0 && (
        <p className="learn-empty">맞는 용어가 없습니다. 다른 낱말로 찾거나 <button type="button" className="learn-link-button" onClick={() => setQuery('')}>검색어를 지워 보세요</button>.</p>
      )}
      <dl className="learn-terms">
        {visible.map((term) => (
          <div key={term.term} id={termAnchor(term.term)} className="learn-term">
            <dt>{term.term}<span className="learn-analogy">비유: {term.analogy}</span></dt>
            <dd>
              <p><strong>{term.definition}</strong></p>
              <p>{term.example}</p>
              <p className="learn-caution"><span>주의</span>{term.caution}</p>
              <p className="learn-term-links">
                {published.includes(term.content_id)
                  ? <a href={`#${sectionAnchor(term.content_id)}`}>본문: {sectionTitles[term.content_id]}</a>
                  : <span className="learn-muted">본문: {sectionTitles[term.content_id]} (다음 공개 예정)</span>}
                {term.related.length > 0 && <span className="learn-related">관련 용어: {term.related.map((name, i) => <span key={name}>{i > 0 && ', '}<a href={`#${termAnchor(name)}`} onClick={(event) => {
                  // 검색 중이면 관련 용어가 숨어 있을 수 있으니, 검색어를 지운 뒤 이동한다.
                  if (!q) return;
                  event.preventDefault();
                  setQuery('');
                  setTimeout(() => { window.location.hash = termAnchor(name); });
                }}>{name}</a></span>)}</span>}
              </p>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
