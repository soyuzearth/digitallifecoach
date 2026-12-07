'use client';

import { useState } from 'react';
import type { QuizItem } from '../../lib/learn';

// UI01 판별 퀴즈: 고르기 전에는 '다음'을 누를 수 없고, 고르면 정답과 이유를 보여준다.
export function Quiz({ items }: { items: QuizItem[] }) {
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState<(string | null)[]>(() => items.map(() => null));
  const done = index >= items.length;
  const score = picks.filter((pick, i) => pick === items[i].answer).length;

  if (done) {
    return (
      <div className="learn-quiz" aria-live="polite">
        <p className="learn-quiz-count">완료</p>
        <h3>{items.length}문제 중 {score}문제를 맞혔습니다.</h3>
        <p className="learn-muted">헷갈린 문제는 위의 설명과 아래 용어 사전에서 다시 확인해 보세요.</p>
        <button type="button" className="button button-primary learn-button" onClick={() => { setPicks(items.map(() => null)); setIndex(0); }}>처음부터 다시 풀기</button>
      </div>
    );
  }

  const item = items[index];
  const pick = picks[index];
  const choose = (option: string) => setPicks((prev) => prev.map((value, i) => (i === index ? option : value)));

  return (
    <div className="learn-quiz">
      <p className="learn-quiz-count">{index + 1} / {items.length}</p>
      <h3>이 일은 어떤 방식에 가장 가까울까요?</h3>
      <p className="learn-quiz-question">“{item.question}”</p>
      <div className="learn-options" role="group" aria-label="보기">
        {item.options.map((option) => {
          const state = pick === null ? undefined : option === item.answer ? 'answer' : option === pick ? 'wrong' : undefined;
          return (
            <button key={option} type="button" className="learn-option" data-state={state} aria-pressed={pick === option} disabled={pick !== null} onClick={() => choose(option)}>
              {option}
              {state === 'answer' && <span className="learn-option-mark"> · 정답</span>}
              {state === 'wrong' && <span className="learn-option-mark"> · 내 선택</span>}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {pick !== null && (
          <p className="learn-feedback">
            <strong>{pick === item.answer ? '맞았습니다.' : `아쉽습니다. 정답은 “${item.answer}”입니다.`}</strong> {item.explanation}.
          </p>
        )}
      </div>
      <div className="learn-controls">
        <button type="button" className="button button-secondary learn-button" disabled={index === 0} onClick={() => setIndex(index - 1)}>이전</button>
        <button type="button" className="button button-primary learn-button" disabled={pick === null} onClick={() => setIndex(index + 1)}>{index === items.length - 1 ? '결과 보기' : '다음'}</button>
      </div>
    </div>
  );
}
