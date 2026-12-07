'use client';

import { useEffect } from 'react';

/** 주소 끝 #ag-006 같은 곳으로 이동하면 접힌 카드를 펼친다. (목차, 용어 사전의 '본문' 링크) */
export function OpenOnHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const target = document.getElementById(id);
      const card = target?.closest('details');
      if (!card) return;
      card.open = true;
      // 펼친 뒤 화면이 다시 그려지면 그 카드로 스크롤한다.
      requestAnimationFrame(() => target?.scrollIntoView());
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);
  return null;
}
