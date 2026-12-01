interface Step {
  title: string;
  who: string;
  isMine: boolean;
  description: string;
}

const STEPS: Step[] = [
  {
    title: '고객이 견적을 요청합니다',
    who: '고객',
    isMine: false,
    description:
      '이사 유형, 날짜, 출발지와 도착지를 입력합니다. 요청 하나에 지정 견적은 3건, 오픈 견적은 5건까지 받을 수 있습니다.',
  },
  {
    title: '기사님이 견적을 보냅니다',
    who: '기사님',
    isMine: true,
    description:
      '기사님이 조건에 맞는 요청을 골라 답할 수 있도록 받은 요청 화면과 API를 만들었습니다.',
  },
  {
    title: '고객이 비교하고 확정합니다',
    who: '고객',
    isMine: true,
    description:
      '견적 상태가 어긋나지 않도록 확정 API를 트랜잭션으로 처리했고, 반려된 요청과 지정 견적 표시를 추가했습니다.',
  },
  {
    title: '선수금 결제와 채팅',
    who: '고객 · 기사님',
    isMine: true,
    description:
      '결제 화면과 API를 만들었습니다. 채팅은 팀원이 만들었고, 저는 대화가 쌓이면 느려지는 문제를 개선했습니다.',
  },
  {
    title: '이사 후 잔금 결제와 리뷰',
    who: '고객',
    isMine: true,
    description:
      '남은 90%를 결제하는 흐름과 리뷰 입력의 글자 수 안내를 만들었습니다. 리뷰와 AI 초안 기능은 팀원이 만들었습니다.',
  },
];

/*=================================================
서비스 흐름 탭
=================================================*/
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.step'));
const panel = document.querySelector<HTMLDivElement>('#panel')!;

function createElement(tag: string, text: string, className = ''): HTMLElement {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

function showStep(index: number, shouldFocus = false): void {
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
  });

  const step = STEPS[index];
  const who = createElement('p', `화면을 쓰는 사람: ${step.who}`, 'who');
  if (step.isMine) {
    const badge = createElement('span', '내가 만든 부분', 'tag mine');
    badge.style.background = 'var(--tape)';
    who.append(badge);
  }

  panel.setAttribute('aria-labelledby', `t${index}`);
  panel.replaceChildren(
    createElement('h3', step.title),
    createElement('p', step.description),
    who,
  );
  if (shouldFocus) tabs[index].focus();
}

const KEY_OFFSETS: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => showStep(i));
  tab.addEventListener('keydown', (event) => {
    const offset = KEY_OFFSETS[event.key];
    if (!offset) return;
    event.preventDefault();
    showStep((i + offset + tabs.length) % tabs.length, true);
  });
});

showStep(0);

/*=================================================
박스 전체 열기 / 닫기
=================================================*/
const boxes = Array.from(document.querySelectorAll<HTMLDetailsElement>('details.box'));
const openAllButton = document.querySelector<HTMLButtonElement>('#openAll')!;

openAllButton.addEventListener('click', () => {
  const shouldOpen = boxes.some((box) => !box.open);
  boxes.forEach((box) => (box.open = shouldOpen));
  openAllButton.textContent = shouldOpen ? '박스 전부 닫기' : '박스 전부 열기';
});
