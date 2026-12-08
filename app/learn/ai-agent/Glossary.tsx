'use client';

import { useEffect, useState } from 'react';
import terms from '../../../data/learn/ai-agent/glossary.json';

const anchor = (name: string) => 'term-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export function Glossary() {
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();
  const visible = terms.filter((term) => !search || [term.term, term.definition, term.analogy, term.example, term.caution].some((value) => value.toLowerCase().includes(search)));

  useEffect(() => {
    function reveal() {
      const target = document.getElementById(window.location.hash.slice(1));
      const details = target?.closest('details');
      if (details) {
        details.open = true;
        target?.scrollIntoView();
      }
    }
    reveal();
    window.addEventListener('hashchange', reveal);
    return () => window.removeEventListener('hashchange', reveal);
  }, []);

  return <>
    <label className="agent-controls">용어 검색 <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="예: MCP, 에이전트" /></label>
    <p aria-live="polite">{visible.length ? `용어 ${visible.length}개` : '일치하는 용어가 없습니다.'}</p>
    <dl className="agent-grid two">{visible.map((item) => <div key={item.term} id={anchor(item.term)} className="agent-card">
      <dt>{item.term} · {item.analogy}</dt><dd><p>{item.definition}</p><p>{item.example}</p><p>{item.caution}</p>
      <a href={'#' + item.content_id.toLowerCase()}>본문</a>
      {!search && item.related.map((name) => <span key={name}> · <a href={'#' + anchor(name)}>{name}</a></span>)}
      </dd>
    </div>)}</dl>
  </>;
}
