'use client';

import { useRef, useState } from 'react';
import Tag from './Tag';

const STEPS = [
  {
    label: '견적 요청',
    title: '고객이 견적을 요청합니다',
    who: '고객',
    isMine: false,
    partial: false,
    description:
      '이사 유형, 날짜, 출발지와 도착지를 입력합니다. 요청 하나에 지정 견적(고객이 기사님을 골라 보내는 요청)은 3건, 오픈 견적(모든 기사님에게 공개되는 요청)은 5건까지 받을 수 있습니다.',
  },
  {
    label: '기사님 견적',
    title: '기사님이 견적을 보냅니다',
    who: '기사님',
    isMine: true,
    description: '기사님이 조건에 맞는 요청을 골라 답할 수 있도록 받은 요청 화면과 API를 만들었습니다.',
  },
  {
    label: '비교 · 확정',
    title: '고객이 비교하고 확정합니다',
    who: '고객',
    isMine: true,
    description:
      '견적 상태가 어긋나지 않도록 확정 API를 트랜잭션으로 처리했고, 반려된 요청과 지정 견적 표시를 추가했습니다.',
  },
  {
    label: '결제 · 채팅',
    title: '선수금 결제와 채팅',
    who: '고객 · 기사님',
    isMine: true,
    partial: true,
    description:
      '결제 화면과 API를 만들었습니다. 채팅은 팀원이 만들었고, 저는 대화가 쌓이면 느려지는 문제를 개선했습니다.',
  },
  {
    label: '이사 후 리뷰',
    title: '이사 후 잔금 결제와 리뷰',
    who: '고객',
    isMine: true,
    partial: true,
    description:
      '남은 90%를 결제하는 흐름과 리뷰 입력의 글자 수 안내를 만들었습니다. 리뷰와 AI 초안 기능은 팀원이 만들었습니다.',
  },
];

const KEY_OFFSETS: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

export default function JourneyTabs() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = STEPS[index];

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const offset = KEY_OFFSETS[e.key];
    if (!offset) return;
    e.preventDefault();
    const next = (i + offset + STEPS.length) % STEPS.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="bg-surface border border-line rounded-[10px] p-5">
      <div className="grid grid-cols-5 max-[820px]:grid-cols-1 gap-2" role="tablist" aria-label="무빙 이용 흐름">
        {STEPS.map((s, i) => (
          <button
            key={s.label}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`t${i}`}
            role="tab"
            aria-selected={i === index}
            aria-controls="panel"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className="group text-left cursor-pointer bg-transparent text-ink border-2 border-line rounded-lg px-3 py-2.5 grid gap-0.5 aria-selected:border-ink aria-selected:bg-tape aria-selected:text-[#1c1708]"
          >
            <span className="font-mono text-xs font-semibold text-muted group-aria-selected:text-[#3a3114]">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="font-semibold text-[15px] leading-[1.35]">{s.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-[18px] grid gap-2.5 min-h-[8.5em]" id="panel" role="tabpanel" aria-live="polite" aria-labelledby={`t${index}`}>
        <h3 className="font-display text-[26px]">{step.title}</h3>
        <p>{step.description}</p>
        <p className="text-muted text-sm">
          이 단계의 사용자: {step.who}
          {step.isMine && <Tag className="bg-tape ml-2">{step.partial ? '일부 내가 만든 부분' : '내가 만든 부분'}</Tag>}
        </p>
      </div>
    </div>
  );
}
