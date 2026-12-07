'use client';

import { useState } from 'react';
import type { Scenario } from '../../lib/learn';

// UI02 Agent Loop 시뮬레이터: 사례를 고르고 '다음'을 누르면 단계가 하나씩 열린다.
export function LoopSimulator({ scenarios }: { scenarios: Scenario[] }) {
  const [current, setCurrent] = useState(0);
  const [shown, setShown] = useState(0);
  const scenario = scenarios[current];
  const finished = shown >= scenario.steps.length;

  return (
    <div className="learn-sim">
      <p className="learn-notice">교육용 시뮬레이션입니다. 실제 검색, 일정 등록, 코드 실행은 일어나지 않습니다.</p>
      <div className="chip-row" role="group" aria-label="사례 고르기">
        {scenarios.map((item, i) => (
          <button key={item.name} type="button" className="chip" aria-pressed={i === current} onClick={() => { setCurrent(i); setShown(0); }}>{item.name}</button>
        ))}
      </div>
      <p className="learn-sim-goal"><span>목표</span>{scenario.goal}</p>
      <ol className="learn-steps" aria-live="polite">
        {scenario.steps.slice(0, shown).map((step) => {
          const [label, ...rest] = step.split(':');
          const kind = label === '관찰' || label === '재실행' ? 'feedback' : label === '승인' ? 'approve' : undefined;
          return (
            <li key={step} data-kind={kind}>
              <strong>{label}</strong>
              <span>{rest.join(':').trim()}</span>
              {label === '관찰' && <em>결과를 보고</em>}
              {label === '재실행' && <em>다시 실행</em>}
              {label === '승인' && <em>사람이 확인</em>}
            </li>
          );
        })}
      </ol>
      {shown === 0 && <p className="learn-muted">‘다음 단계’를 눌러 에이전트가 일하는 순서를 하나씩 확인해 보세요.</p>}
      {finished && <p className="learn-feedback"><strong>끝났습니다.</strong> ‘관찰’에서 본 결과가 ‘판단’과 ‘재실행’으로 이어진 것이 에이전트의 핵심입니다.</p>}
      <div className="learn-controls">
        <button type="button" className="button button-secondary learn-button" disabled={shown === 0} onClick={() => setShown(0)}>처음으로</button>
        <button type="button" className="button button-primary learn-button" disabled={finished} onClick={() => setShown(shown + 1)}>다음 단계 ({shown} / {scenario.steps.length})</button>
      </div>
    </div>
  );
}
