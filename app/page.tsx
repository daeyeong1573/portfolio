import Boxes from '../components/Boxes';
import JourneyTabs from '../components/JourneyTabs';
import Tag from '../components/Tag';
import type { ReactNode } from 'react';

const Mono = ({ children }: { children: ReactNode }) => (
  <span className="font-mono font-semibold tracking-[.02em]">{children}</span>
);

const Code = ({ children }: { children: ReactNode }) => (
  <code className="font-mono text-[13px] bg-[color-mix(in_srgb,var(--color-ink)_10%,transparent)] px-[5px] py-px rounded-[3px]">
    {children}
  </code>
);

export default function Page() {
  return (
    <>
<nav className="sticky top-0 z-10 bg-[color-mix(in_srgb,var(--color-bg)_88%,transparent)] backdrop-blur-sm border-b border-line">
  <div className="w-[min(1080px,calc(100%-40px))] mx-auto flex items-center justify-between gap-4 h-[54px]">
    <a className="font-display text-xl no-underline text-ink" href="#top">김대영</a>
    <ul className="min-w-0 flex gap-[18px] max-[820px]:gap-3 text-sm max-[820px]:text-[13px] overflow-x-auto">
      <li><a className="text-muted no-underline whitespace-nowrap hover:text-ink" href="#journey">서비스 흐름</a></li>
      <li><a className="text-muted no-underline whitespace-nowrap hover:text-ink" href="#arch">구조</a></li>
      <li><a className="text-muted no-underline whitespace-nowrap hover:text-ink" href="#boxes">프론트</a></li>
      <li><a className="text-muted no-underline whitespace-nowrap hover:text-ink" href="#server">백엔드</a></li>
      <li><a className="text-muted no-underline whitespace-nowrap hover:text-ink" href="#trouble">문제 해결</a></li>
      <li><a className="text-muted no-underline whitespace-nowrap hover:text-ink" href="#stack">기술</a></li>
      <li><a className="text-muted no-underline whitespace-nowrap hover:text-ink" href="#contact">연락</a></li>
    </ul>
  </div>
</nav>

<header className="pt-14 pb-6" id="top">
  <div className="w-[min(1080px,calc(100%-40px))] mx-auto">
    <div className="grid gap-10 grid-cols-[1.15fr_1fr] max-[820px]:grid-cols-1 items-center">
      <div>
        <Tag>PROJECT · MOVING</Tag>
        <h1 className="font-display text-[clamp(40px,7.4vw,82px)] leading-[1.08] text-balance mt-[18px] mb-5">이사 날, 고객과 기사님을 <mark className="bg-transparent bg-[linear-gradient(transparent_62%,var(--color-tape)_62%_92%,transparent_92%)] text-inherit">이어주는 길</mark>을 화면부터 서버까지 만들었습니다</h1>
        <p className="max-w-[46ch] text-muted text-lg">안녕하세요, 개발자 김대영입니다. 6명이 함께 만든 이사 견적 매칭 서비스 &lsquo;무빙&rsquo;에서 백엔드 API, AWS 인프라, 배포와 테스트 자동화, 프론트엔드의 견적 관리와 공용 폼, 다국어, 결제를 맡았습니다.</p>
        <div className="flex flex-wrap gap-2 mt-6" aria-label="주요 기술">
          <span className="font-mono text-[13px] font-semibold px-[11px] py-1 border-[1.5px] border-ink rounded-full bg-surface">Next.js 16</span><span className="font-mono text-[13px] font-semibold px-[11px] py-1 border-[1.5px] border-ink rounded-full bg-surface">React 19</span><span className="font-mono text-[13px] font-semibold px-[11px] py-1 border-[1.5px] border-ink rounded-full bg-surface">TypeScript</span><span className="font-mono text-[13px] font-semibold px-[11px] py-1 border-[1.5px] border-ink rounded-full bg-surface">TanStack Query</span><span className="font-mono text-[13px] font-semibold px-[11px] py-1 border-[1.5px] border-ink rounded-full bg-surface">Express 5</span><span className="font-mono text-[13px] font-semibold px-[11px] py-1 border-[1.5px] border-ink rounded-full bg-surface">Prisma 7</span><span className="font-mono text-[13px] font-semibold px-[11px] py-1 border-[1.5px] border-ink rounded-full bg-surface">PostgreSQL</span>
        </div>
        <div className="flex flex-wrap gap-3 mt-7">
          <a className="font-semibold text-[15px] no-underline px-[18px] py-2.5 rounded-md border-2 cursor-pointer hover:-translate-y-0.5 border-ink bg-ink text-bg" href="#journey">서비스 둘러보기</a>
          <a className="font-semibold text-[15px] no-underline px-[18px] py-2.5 rounded-md border-2 cursor-pointer hover:-translate-y-0.5 border-ink bg-transparent text-ink" href="https://moving-team3.xyz">실제 서비스 열기</a>
        </div>
      </div>

      <div className="relative min-h-[330px] max-[820px]:min-h-[280px]" aria-hidden="true">
        <div className="absolute right-2 bottom-14 grid gap-0 justify-items-end">
          <div className="flex"><div className="relative w-[84px] h-[60px] bg-kraft border-2 border-kraft-deep motion-safe:animate-drop before:content-[''] before:absolute before:left-1/2 before:top-0 before:w-[26px] before:h-full before:-translate-x-1/2 before:bg-tape before:opacity-85"><span className="absolute left-2 bottom-[7px] bg-label text-[#2a2418] font-mono font-semibold text-[10px] leading-normal px-[5px] py-px border border-[#2a2418]">결제</span></div></div>
          <div className="flex"><div className="relative w-[108px] h-[78px] bg-kraft border-2 border-kraft-deep motion-safe:animate-drop before:content-[''] before:absolute before:left-1/2 before:top-0 before:w-[26px] before:h-full before:-translate-x-1/2 before:bg-tape before:opacity-85 [animation-delay:.3s]"><span className="absolute left-2 bottom-[7px] bg-label text-[#2a2418] font-mono font-semibold text-[10px] leading-normal px-[5px] py-px border border-[#2a2418]">견적</span></div><div className="relative w-[84px] h-[60px] bg-kraft border-2 border-kraft-deep motion-safe:animate-drop before:content-[''] before:absolute before:left-1/2 before:top-0 before:w-[26px] before:h-full before:-translate-x-1/2 before:bg-tape before:opacity-85 [animation-delay:.3s]"><span className="absolute left-2 bottom-[7px] bg-label text-[#2a2418] font-mono font-semibold text-[10px] leading-normal px-[5px] py-px border border-[#2a2418]">채팅</span></div></div>
          <div className="flex"><div className="relative w-[108px] h-[78px] bg-kraft border-2 border-kraft-deep motion-safe:animate-drop before:content-[''] before:absolute before:left-1/2 before:top-0 before:w-[26px] before:h-full before:-translate-x-1/2 before:bg-tape before:opacity-85 [animation-delay:.5s]"><span className="absolute left-2 bottom-[7px] bg-label text-[#2a2418] font-mono font-semibold text-[10px] leading-normal px-[5px] py-px border border-[#2a2418]">i18n</span></div><div className="relative w-[108px] h-[78px] bg-kraft border-2 border-kraft-deep motion-safe:animate-drop before:content-[''] before:absolute before:left-1/2 before:top-0 before:w-[26px] before:h-full before:-translate-x-1/2 before:bg-tape before:opacity-85 [animation-delay:.5s]"><span className="absolute left-2 bottom-[7px] bg-label text-[#2a2418] font-mono font-semibold text-[10px] leading-normal px-[5px] py-px border border-[#2a2418]">PWA</span></div></div>
        </div>
        <div className="absolute inset-x-0 bottom-[38px] h-1 bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_22px,transparent_22px_40px)] opacity-45"></div>
        <div className="absolute left-0 bottom-[42px] w-[200px] motion-safe:animate-drive">
          <svg className="block w-full h-auto" viewBox="0 0 200 100" role="img" aria-label="">
            <rect x="4" y="12" width="116" height="62" rx="4" fill="var(--color-kraft)" stroke="var(--color-kraft-deep)" strokeWidth="3"/>
            <rect x="52" y="12" width="22" height="62" fill="var(--color-tape)" opacity=".85"/>
            <path d="M120 30h38l24 24v20h-62z" fill="var(--color-blue)" stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round"/>
            <path d="M130 38h24l14 16h-38z" fill="var(--color-bg)"/>
            <rect x="2" y="70" width="180" height="8" rx="2" fill="var(--color-ink)"/>
            <g className="motion-safe:animate-wheel origin-center [transform-box:fill-box]"><circle cx="42" cy="82" r="14" fill="var(--color-ink)"/><circle cx="42" cy="82" r="5" fill="var(--color-bg)"/><path d="M42 72v20M32 82h20" stroke="var(--color-bg)" strokeWidth="2"/></g>
            <g className="motion-safe:animate-wheel origin-center [transform-box:fill-box]"><circle cx="150" cy="82" r="14" fill="var(--color-ink)"/><circle cx="150" cy="82" r="5" fill="var(--color-bg)"/><path d="M150 72v20M140 82h20" stroke="var(--color-bg)" strokeWidth="2"/></g>
          </svg>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-4 mt-14">
      <div className="bg-surface border border-line rounded-lg px-5 py-[18px]"><b className="block font-display font-normal text-[40px] leading-[1.1] tabular-nums">6명</b><small className="text-muted text-sm">프론트와 백엔드를 함께 맡은 팀</small></div>
      <div className="bg-surface border border-line rounded-lg px-5 py-[18px]"><b className="block font-display font-normal text-[40px] leading-[1.1] tabular-nums">4개 언어</b><small className="text-muted text-sm">한국어 · English · 中文 · 日本語</small></div>
      <div className="bg-surface border border-line rounded-lg px-5 py-[18px]"><b className="block font-display font-normal text-[40px] leading-[1.1] tabular-nums">114개</b><small className="text-muted text-sm">통과한 백엔드 테스트 (팀 합산, 10월 중순 기준)</small></div>
      <div className="bg-surface border border-line rounded-lg px-5 py-[18px]"><b className="block font-display font-normal text-[40px] leading-[1.1] tabular-nums">74.7%</b><small className="text-muted text-sm">백엔드 라인 커버리지 (팀 합산, 10월 중순 기준)</small></div>
    </div>
  </div>
</header>

<section id="journey" className="pt-18 pb-2">
  <div className="w-[min(1080px,calc(100%-40px))] mx-auto">
    <div className="grid gap-2.5 mb-8 max-w-[62ch]">
      <Tag>STEP 01–05</Tag>
      <h2 className="font-display text-[clamp(30px,5vw,44px)] leading-[1.2] text-balance">무빙은 이렇게 움직입니다</h2>
      <p className="text-muted">단계를 누르면 설명이 나오고, 제가 작업한 단계에는 &lsquo;내가 만든 부분&rsquo; 표시를 붙였습니다.</p>
    </div>
    <JourneyTabs />
  </div>
</section>

<section id="arch" className="pt-18 pb-2">
  <div className="w-[min(1080px,calc(100%-40px))] mx-auto">
    <div className="grid gap-2.5 mb-8 max-w-[62ch]">
      <Tag>ROUTE MAP</Tag>
      <h2 className="font-display text-[clamp(30px,5vw,44px)] leading-[1.2] text-balance">짐이 지나가는 길</h2>
      <p className="text-muted">로그인 쿠키가 같은 도메인으로만 오가도록, 브라우저 요청은 Vercel의 Next.js가 받아 AWS의 Express 서버로 대신 전달하게 했습니다.</p>
    </div>
    <figure>
      <div className="overflow-x-auto bg-white border border-line rounded-[10px] p-2"><img className="block w-full min-w-[720px] h-auto" src="/img_architecture.webp" alt="시스템 아키텍처. 브라우저와 Route 53에서 Vercel의 Next.js를 거쳐 AWS ALB, EC2의 Nginx와 Express로 이어지고, Redis, RDS PostgreSQL, S3와 CloudFront, OAuth, Resend, Gemini, Supabase, GitHub 기반 CI/CD가 연결된다." /></div>
      <figcaption className="mt-2.5 text-sm text-muted">그림은 작업 당시 기준이라 채팅이 Supabase로 그려져 있습니다. 이후 팀에서 Socket.IO 방식으로 바꿨습니다.</figcaption>
    </figure>
  </div>
</section>

<section id="boxes" className="pt-18 pb-2">
  <div className="w-[min(1080px,calc(100%-40px))] mx-auto">
    <div className="grid gap-2.5 mb-8 max-w-[62ch]">
      <Tag>FRONTEND</Tag>
      <h2 className="font-display text-[clamp(30px,5vw,44px)] leading-[1.2] text-balance">프론트에서 포장한 박스</h2>
      <p className="text-muted">박스를 열면 어떤 이유로 무엇을 했는지 볼 수 있습니다.</p>
    </div>
    <Boxes openAll items={[
{ no: 'BOX 01', title: '공용 모달', one: 'PC에서는 가운데 팝업, 모바일에서는 바텀시트', body: (<>
          <li>간단한 확인 창은 어디서든 열 수 있도록 <Mono>useModal()</Mono>을 만들었고, 입력 폼이 있는 창은 <Mono>Modal</Mono> 컴포넌트를 직접 쓰도록 두 가지 방식을 제공했습니다.</li>
          <li>내용이 길어도 버튼이 가려지지 않도록 제목과 버튼은 고정하고 본문만 스크롤되게 했습니다.</li>
          <li>SVG 아이콘이 CSS로 준 크기를 따르지 않아서, svgr의 <Mono>removeViewBox</Mono> 설정을 꺼 viewBox가 남도록 해결했습니다.</li>
</>) },
{ no: 'BOX 02', title: '기사님 받은 요청', one: '필터, 정렬, 검색, 무한 스크롤과 반려 목록', body: (<>
          <li>화면 리뷰와 데이터 연동 리뷰를 따로 받기 위해 퍼블리싱과 API 연결을 PR로 나눴습니다.</li>
          <li>필터를 바꿀 때 "전체 0건"이 깜빡여서 이전 목록을 유지하도록 했습니다.</li>
          <li>무한 스크롤에서 다음 페이지 요청이 실패하면 같은 요청이 계속 반복되지 않도록 스크롤 감지를 멈추고 재시도 버튼을 보여줬습니다.</li>
          <li>반려 요청 페이지는 기존 카드, 요약, 탭 컴포넌트를 재사용해서 만들었습니다.</li>
</>) },
{ no: 'BOX 03', title: '글자 수 안내 폼', one: '네 곳의 긴 글 입력을 한 가지 방식으로', body: (<>
          <li>입력창마다 안내 방식이 달라서 React Hook Form과 연결되는 <Mono>FormTextarea</Mono>와 <Mono>TextLengthHint</Mono>를 만들었습니다.</li>
          <li>검증 기준은 스키마 하나로 모아 반려 사유, 견적 상세, 리뷰, 프로필 폼에 적용했습니다.</li>
          <li>모달을 닫아도 입력값이 남아서, X 버튼·배경 클릭·ESC 어느 방식으로 닫아도 같은 닫기 함수를 거치게 하고 그곳에서 값을 비우도록 했습니다.</li>
</>) },
{ no: 'BOX 04', title: '고객 견적 관리', one: '반려된 요청, 지정 견적, 찜, 더보기', body: (<>
          <li>고객이 지정 견적의 진행 상태를 볼 수 있도록 반려된 요청 탭과 답변 대기 표시를 추가했습니다.</li>
          <li>받았던 견적 카드에서 바로 찜할 수 있도록 기존 찜 훅을 재사용했고, 링크 안에 버튼을 넣으면 HTML이 중첩되어 잘못되므로, 링크를 카드 전체에 겹쳐 놓고 찜 버튼은 그 위에 따로 두었습니다.</li>
          <li>빠르게 두 번 눌러도 요청이 한 번만 가도록 <Mono>ref</Mono>로 막았습니다.</li>
          <li>리뷰를 반영해 스피너를 스켈레톤으로 바꾸고, 긴 코멘트에는 더보기를 붙였습니다.</li>
</>) },
{ no: 'BOX 05', title: '선수금·잔금 결제 화면', one: '토스페이먼츠 결제창과 결제내역', body: (<>
          <li>선수금(10%)과 잔금(90%) 결제창, 성공·실패 화면을 만들었습니다.</li>
          <li>결제 가능 여부와 금액은 서버 값을 그대로 사용했고, 결제창을 닫은 경우는 오류로 처리하지 않았습니다.</li>
          <li>내 견적 관리에 결제내역 탭을 추가했습니다.</li>
</>) },
{ no: 'BOX 06', title: '4개 국어 지원', one: '기존 한국어 주소는 그대로 유지', body: (<>
          <li>팀원들의 기능 개발과 충돌하지 않도록 설정, 폴더 이동, 내비게이션, 화면별 번역 순서로 PR을 나눴습니다.</li>
          <li>기존 링크와 검색 색인이 깨지지 않도록 <Mono>localePrefix: 'as-needed'</Mono>를 선택했습니다.</li>
          <li><Mono>ko.json</Mono> 구조를 타입으로 등록해 없는 번역 키를 쓰면 타입 검사에서 걸리게 했습니다.</li>
          <li>영어와 일본어는 문구가 길어 화면을 넘치는 곳이 있어서, 글자 폭을 재서 번역 문구를 줄였고, 375px에서 가로 스크롤이 없는 것을 확인했습니다.</li>
</>) },
{ no: 'BOX 07', title: 'Sentry와 PWA', one: '오류를 먼저 알아채고, 홈 화면에 설치도 가능하게', body: (<>
          <li>사용자가 겪는 오류를 바로 알기 위해 브라우저와 서버 오류, 트레이싱, 세션 리플레이를 Sentry로 수집했습니다.</li>
          <li>일부러 오류를 내서 Sentry에 기록이 들어오는 것을 확인했습니다.</li>
          <li>오래된 데이터가 보이지 않도록 API와 이미지는 캐시하지 않는 서비스 워커로 오프라인 안내를 만들었습니다.</li>
          <li>크롬 계열에는 설치 창을, iOS에는 홈 화면 추가 방법을 안내했습니다.</li>
</>) },
]} />
  </div>
</section>

<section id="server" className="pt-18 pb-2">
  <div className="w-[min(1080px,calc(100%-40px))] mx-auto">
    <div className="grid gap-2.5 mb-8 max-w-[62ch]">
      <Tag>BACKEND · INFRA</Tag>
      <h2 className="font-display text-[clamp(30px,5vw,44px)] leading-[1.2] text-balance">서버에서 포장한 박스</h2>
      <p className="text-muted">Express와 Prisma로 API를 만들고, AWS에 배포와 테스트 환경을 구성했습니다.</p>
    </div>
    <Boxes items={[
{ no: 'BOX 08', title: '견적 API', one: '조회, 발송, 반려, 확정', body: (<>
          <li>상태 전환 규칙이 흩어지지 않도록 한곳에 모았습니다.</li>
          <li>확정할 때는 선택한 견적(<Mono>ACCEPTED</Mono>), 선택되지 않은 나머지 견적(<Mono>NOT_SELECTED</Mono>), 요청(<Mono>CONFIRMED</Mono>)의 상태가 함께 바뀌어야 해서 트랜잭션으로 처리했습니다.</li>
          <li>화면이 버튼 노출을 판단할 수 있도록 <Mono>canConfirm</Mono>, <Mono>canRespond</Mono>를 계산해 내려줬습니다.</li>
          <li>견적 금액이 정수 범위를 넘어 오류가 나서 컬럼을 <Mono>BigInt</Mono>로 바꿨습니다.</li>
</>) },
{ no: 'BOX 09', title: '받은 요청과 페이지네이션', one: '지정 3건, 오픈 5건 규칙', body: (<>
          <li>지정 여부, 남은 자리, 서비스 가능 지역 조건을 배열로 조합해 목록을 만들었습니다.</li>
          <li>오픈 견적이 5건 찬 요청은 지정받지 않은 기사님에게 보이지 않도록, 요청별 견적 수를 <Mono>groupBy</Mono>로 먼저 센 뒤 제외했습니다.</li>
          <li>여러 도메인이 같은 방식을 쓰도록, 요청한 개수보다 1건 더 읽어(<Mono>size + 1</Mono>) 다음 페이지가 있는지 판단하는 커서 페이지네이션을 공용 유틸로 분리했습니다.</li>
</>) },
{ no: 'BOX 10', title: '결제 API', one: '금액과 판단은 서버에서', body: (<>
          <li>금액 위조를 막기 위해 서버가 견적 가격에서 계산하고, 클라이언트 금액은 대조만 했습니다.</li>
          <li>토스가 4xx로 거절하면 <Mono>FAILED</Mono>로 처리하고, 5xx나 통신 오류는 승인 결과를 알 수 없어서 <Mono>READY</Mono> 상태로 남겼습니다.</li>
          <li>결제 승인은 토스페이먼츠 API를 서버에서 호출해 처리했고, 같은 승인 요청이 다시 와도 두 번 처리하지 않도록 했습니다. 결제 현황과 내역 API도 만들었습니다.</li>
</>) },
{ no: 'BOX 11', title: 'CI/CD', one: 'GitHub Actions에서 EC2까지', body: (<>
          <li>검증을 통과해야 머지할 수 있도록 PR 검증을 필수 체크로 지정했습니다.</li>
          <li>같은 PR의 이전 검증은 취소하고, 배포가 겹치면 앞 배포가 끝난 뒤 실행되게 했습니다.</li>
          <li>main에 머지하면 테스트를 통과한 코드만 배포하고, 실패하면 이전 버전으로 되돌리게 했습니다.</li>
</>) },
{ no: 'BOX 12', title: 'AWS 인프라', one: 'Route 53, ALB, EC2, RDS, S3·CloudFront', body: (<>
          <li>HTTPS는 ALB가 처리하고 EC2의 Nginx를 거쳐 Express로 전달되도록 구성했습니다.</li>
          <li>DB는 외부에 노출되지 않도록 비공개로 두고 보안 그룹으로 접근을 제한했습니다.</li>
          <li>팀원이 접속하고 배포할 수 있도록 IAM 그룹 권한을 따로 만들어서 공유했습니다.</li>
          <li>이미지는 S3에서 직접 내려주지 않고 CloudFront를 거치게 해서, 사용자와 가까운 엣지에 캐시된 파일을 받도록 했습니다. 지역에 따른 응답 차이가 줄고 S3로 가는 요청도 줄어듭니다.</li>
</>) },
{ no: 'BOX 13', title: '테스트 환경', one: 'Jest와 Supertest', body: (<>
          <li>도메인별 통합 테스트와 서비스·미들웨어 유닛 테스트를 작성했습니다.</li>
          <li>통합 테스트는 테이블을 비우기 때문에, localhost의 <Mono>_test</Mono> DB가 아니면 실행되지 않는 안전장치를 먼저 만들었습니다.</li>
          <li>10월 중순 기준 테스트 114개가 통과했고, 라인 커버리지는 74.7%였습니다. 일부 테스트는 팀원이 추가한 것이라 이 수치는 팀 합산입니다.</li>
</>) },
]} />
  </div>
</section>

<section id="trouble" className="pt-18 pb-2">
  <div className="w-[min(1080px,calc(100%-40px))] mx-auto">
    <div className="grid gap-2.5 mb-8 max-w-[62ch]">
      <Tag>DAMAGED · 파손 접수</Tag>
      <h2 className="font-display text-[clamp(30px,5vw,44px)] leading-[1.2] text-balance">문제를 이렇게 해결했습니다</h2>
      <p className="text-muted">증상만 고치지 않기 위해 원인을 확인한 뒤 해결 방법을 골랐습니다.</p>
    </div>
    <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
      <article className="bg-surface border border-line rounded-[10px] p-[22px] grid gap-3.5 content-start">
        <Tag className="-mb-1">인프라</Tag>
        <h3 className="text-xl font-semibold leading-[1.4]">첫 배포가 10분 제한에 걸림</h3>
        <dl className="grid gap-3">
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">상황</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">EC2(메모리 1GB)에서 <Code>npm ci</Code>가 끝나지 않아 배포 도구(<Code>appleboy/ssh-action</Code>)의 기본 제한 시간 10분에 걸려 실패했고, 기존 <Code>node_modules</Code>가 반쯤 지워진 채 남았습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">원인</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">EC2가 메모리 1GB(t3.micro)인데 개발 의존성까지 471개 패키지를 서버에서 설치하고 있었습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">해결</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">설치와 빌드를 Actions 러너에서 끝내고 운영 의존성만 담아 전송했습니다.</dd></div>
          <div className="border-l-4 border-tape pl-3"><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">결과</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">서버에서 설치하지 않고 전송한 파일만으로 기동되는 것을 확인했고, 이후 실제 배포에 성공했습니다.</dd></div>
        </dl>
      </article>
      <article className="bg-surface border border-line rounded-[10px] p-[22px] grid gap-3.5 content-start">
        <Tag className="-mb-1">인프라</Tag>
        <h3 className="text-xl font-semibold leading-[1.4]">실패하면 반쯤 배포된 상태가 남음</h3>
        <dl className="grid gap-3">
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">상황</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">새 파일과 옛 파일이 섞여 재시작하면 서버가 뜨지 못할 위험이 있었습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">원인</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">운영 폴더를 바로 덮어썼고 응답을 확인하는 단계가 없었습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">해결</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">별도 폴더에서 마이그레이션까지 마친 뒤 교체하고, 응답이 없으면 이전 버전으로 복구하게 했습니다.</dd></div>
          <div className="border-l-4 border-tape pl-3"><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">결과</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">가짜 명령을 쓴 샌드박스에서 실패 시 배포 전 상태가 유지되는 것을 확인했습니다.</dd></div>
        </dl>
      </article>
      <article className="bg-surface border border-line rounded-[10px] p-[22px] grid gap-3.5 content-start">
        <Tag className="-mb-1">인프라</Tag>
        <h3 className="text-xl font-semibold leading-[1.4]">로드 밸런서를 우회할 수 있었음</h3>
        <dl className="grid gap-3">
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">상황</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">HTTP 요청이 HTTPS로 넘어가지 않았고, EC2에 직접 접속할 수 있었습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">원인</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">보안 그룹이 80번 포트를 전체에 열고 있어서 ALB를 거치지 않고 EC2로 바로 들어올 수 있었고, ALB에는 HTTP를 HTTPS로 넘기는 규칙이 없었습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">해결</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">EC2는 ALB에서 온 요청만 받게 하고, ALB의 80번은 HTTPS로 301 이동시켰습니다.</dd></div>
        </dl>
      </article>
      <article className="bg-surface border border-line rounded-[10px] p-[22px] grid gap-3.5 content-start">
        <Tag className="-mb-1">인프라</Tag>
        <h3 className="text-xl font-semibold leading-[1.4]">이미지 업로드가 서버 앞에서 막힘</h3>
        <dl className="grid gap-3">
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">상황</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">백엔드의 업로드 제한은 5MB인데 업로드가 실패했습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">원인</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">백엔드 제한(5MB)보다 앞에서 막히는 것 같아 응답을 확인했더니 Nginx가 응답하고 있었고, Nginx의 기본 업로드 제한이 1MB라는 것을 찾았습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">해결</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">multipart의 부가 데이터를 고려해 <Code>client_max_body_size</Code>를 6MB로 설정했습니다.</dd></div>
        </dl>
      </article>
      <article className="bg-surface border border-line rounded-[10px] p-[22px] grid gap-3.5 content-start">
        <Tag className="-mb-1">BE</Tag>
        <h3 className="text-xl font-semibold leading-[1.4]">지정 견적이 일부 기사님에게 안 보임</h3>
        <dl className="grid gap-3">
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">상황</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">"서비스 가능 지역"을 체크하면 지정 견적이 사라졌습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">원인</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">쿼리가 지역과 제공 서비스를 모두 요구하고 있었습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">해결</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">필터 조합을 표로 정리해 지역만 보도록 고치고, 조합마다 통합 테스트를 붙였습니다.</dd></div>
        </dl>
      </article>
      <article className="bg-surface border border-line rounded-[10px] p-[22px] grid gap-3.5 content-start">
        <Tag className="-mb-1">BE · DB</Tag>
        <h3 className="text-xl font-semibold leading-[1.4]">운영 데이터가 있는 enum 교체</h3>
        <dl className="grid gap-3">
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">상황</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">전남과 광주를 하나의 지역으로 합쳐야 했는데, PostgreSQL은 enum 값을 삭제할 수 없었습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">원인</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">전남과 광주가 통합되어 행정구역이 전남광주통합특별시로 바뀌면서, 카카오맵에서 가져온 주소가 새 이름으로 넘어와 기존의 전남과 광주 지역 값에서 에러가 났습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">해결</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">중복 행을 먼저 정리하고, 새 enum으로 컬럼을 변환하는 마이그레이션을 임시 DB에서 검증했습니다. 프론트와 함께 배포해야 한다는 점도 PR에 적었습니다.</dd></div>
          <div className="border-l-4 border-tape pl-3"><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">결과</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">운영 배포 전에 RDS를 백업했고, 기존 데이터를 유지한 채 교체했습니다.</dd></div>
        </dl>
      </article>
      <article className="bg-surface border border-line rounded-[10px] p-[22px] grid gap-3.5 content-start">
        <Tag className="-mb-1">DB</Tag>
        <h3 className="text-xl font-semibold leading-[1.4]">마이그레이션이 DB 초기화를 권함</h3>
        <dl className="grid gap-3">
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">상황</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">개발 DB에 저장소에 없는 이력이 있어 전체 데이터 삭제를 요구했습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">원인</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">개발 DB에 어느 브랜치에도 없는 로컬 전용 마이그레이션 기록이 있었고, 저장소의 새 마이그레이션은 결과물(인덱스와 컬럼)이 DB에 이미 있는데 이력만 없었습니다. 그대로 적용하면 &lsquo;이미 존재&rsquo; 오류가 날 상황이었습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">해결</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">초기화하지 않고 결과물이 DB에 있는지 조회한 뒤 <Code>migrate resolve --applied</Code>로 이력을 맞췄습니다.</dd></div>
          <div className="border-l-4 border-tape pl-3"><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">결과</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">데이터 손실 없이 새 마이그레이션을 적용했습니다.</dd></div>
        </dl>
      </article>
      <article className="bg-surface border border-line rounded-[10px] p-[22px] grid gap-3.5 content-start">
        <Tag className="-mb-1">FE</Tag>
        <h3 className="text-xl font-semibold leading-[1.4]">대화가 쌓일수록 채팅이 느려짐</h3>
        <dl className="grid gap-3">
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">상황</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">대화가 쌓이고 이미지를 보내면 응답이 점점 느려졌습니다. 서버 CPU는 최대 6.4%로 여유가 있었는데, 메시지 약 10개를 받는 동안 요청이 144건 발생해서 서버가 아니라 화면의 요청 방식이 문제라고 판단했습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">원인</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">실시간 이벤트가 올 때마다 메시지 목록과 채팅방 목록을 서버에서 다시 받았고, 전송 성공과 읽음 처리가 같은 재조회를 더 쌓았습니다. 이미지는 재조회할 때마다 주소가 새로 만들어져 다시 내려받았습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">해결</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">이벤트로 받은 데이터를 캐시에 바로 반영하고, 캐시와 서버 응답이 다를 때만 갱신하도록 바꿨습니다. 꼭 필요한 재조회는 300ms로 묶었고, 이전 메시지가 사라지지 않도록 최신 한 페이지만 받아 캐시에 합쳤습니다. 이미지는 같은 주소를 재사용하는 캐시도 추가했습니다.</dd></div>
          <div className="border-l-4 border-tape pl-3"><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">결과</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">같은 상황에서 요청이 144건에서 65건으로 줄었고, 10개를 넘는 대화에서도 이전 메시지가 유지됐습니다. 남은 병목은 채팅방 목록 조회였고, 이후 팀은 실시간 방식을 Socket.IO로 교체했습니다.</dd></div>
        </dl>
      </article>
      <article className="bg-surface border border-line rounded-[10px] p-[22px] grid gap-3.5 content-start">
        <Tag className="-mb-1">FE</Tag>
        <h3 className="text-xl font-semibold leading-[1.4]">크롬 번역을 켜면 화면이 깨짐</h3>
        <dl className="grid gap-3">
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">상황</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">Chrome 번역을 켠 상태에서 지정 견적을 요청하거나 화면이 바뀌면 <Code>removeChild</Code> 오류가 콘솔과 Sentry에 반복해서 기록됐고, 번역을 끄면 재현되지 않았습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">원인</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">번역기가 텍스트를 <Code>&lt;font&gt;</Code>로 감싸 React가 기억하는 DOM과 달라졌습니다. Sentry의 직전 클릭 기록에 코드에 없는 <Code>font</Code> 요소가 찍혀 있어서 번역기를 의심했습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">해결</dt><dd className="mt-0.5 text-[15px] leading-[1.6]"><Code>removeChild</Code> 패치, 바뀌는 텍스트를 <Code>&lt;span&gt;</Code>으로 감싸기, 일부 영역에만 번역 막기를 비교했습니다. 이미 4개 언어를 지원해서 브라우저 번역이 필요 없고 전역 패치는 화면이 어긋날 위험이 있어서, 루트 <Code>html</Code>에 <Code>translate="no"</Code>를 적용했습니다.</dd></div>
        </dl>
      </article>
    </div>
  </div>
</section>

<section id="team" className="pt-18 pb-2">
  <div className="w-[min(1080px,calc(100%-40px))] mx-auto">
    <div className="grid gap-2.5 mb-8 max-w-[62ch]">
      <Tag>TOGETHER</Tag>
      <h2 className="font-display text-[clamp(30px,5vw,44px)] leading-[1.2] text-balance">함께 일한 방식과 다음 할 일</h2>
      <p className="text-muted">변경이 다른 사람에게 주는 영향을 미리 알리려고 했습니다.</p>
    </div>
    <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
      <article className="bg-surface border border-line rounded-[10px] p-[22px] grid gap-3.5 content-start">
        <h3 className="text-xl font-semibold leading-[1.4]">협업</h3>
        <dl className="grid gap-3">
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">규칙</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">팀이 같은 형식으로 일하도록 브랜치 전략, 이슈·PR 템플릿, 커밋 규칙을 맞췄습니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">전달</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">채팅 성능을 분석하면서 프론트에서 고칠 부분과 백엔드로 넘길 부분을 근거와 함께 나눠 전달했습니다.</dd></div>
          <div className="border-l-4 border-tape pl-3"><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">배운 점</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">다른 영역에 미치는 영향을 PR 본문에 적는 것만으로도 서로 확인할 수 있어 되돌리는 일이 줄었다고 느꼈습니다.</dd></div>
        </dl>
      </article>
      <article className="bg-surface border border-line rounded-[10px] p-[22px] grid gap-3.5 content-start">
        <h3 className="text-xl font-semibold leading-[1.4]">다음 개선</h3>
        <dl className="grid gap-3">
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">응답 속도</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">백엔드 직접 호출은 약 45ms인데 프론트 서버(미국 동부)를 거치면 490~780ms가 걸립니다. 쿠키 때문에 프론트 서버를 거치는 구조의 비용이라, 함수 리전을 서울로 옮겨 줄이려고 합니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">테스트</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">프론트에는 자동화 테스트가 없어서 Vitest와 Playwright, PR 검증을 추가하려고 합니다.</dd></div>
          <div><dt className="font-mono text-xs font-semibold text-muted tracking-[.06em]">배포 안전</dt><dd className="mt-0.5 text-[15px] leading-[1.6]">운영 마이그레이션 전에 RDS 스냅샷을 만드는 절차를 표준으로 만들려고 합니다.</dd></div>
        </dl>
      </article>
    </div>
  </div>
</section>

<section id="stack" className="pt-18 pb-2">
  <div className="w-[min(1080px,calc(100%-40px))] mx-auto">
    <div className="grid gap-2.5 mb-8 max-w-[62ch]">
      <Tag>PACKING LIST</Tag>
      <h2 className="font-display text-[clamp(30px,5vw,44px)] leading-[1.2] text-balance">짐 목록</h2>
    </div>
    <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-4">
      <div className="border-t-[3px] border-ink pt-2.5"><h3 className="font-mono text-[13px] font-semibold tracking-[.06em] text-muted mb-2">FRAMEWORK</h3><p className="text-[15px] leading-[1.7]">Next.js 16 (App Router), React 19, TypeScript strict</p></div>
      <div className="border-t-[3px] border-ink pt-2.5"><h3 className="font-mono text-[13px] font-semibold tracking-[.06em] text-muted mb-2">DATA</h3><p className="text-[15px] leading-[1.7]">TanStack Query: 도메인별 keys · queries · mutations, 커서 기반 무한 스크롤</p></div>
      <div className="border-t-[3px] border-ink pt-2.5"><h3 className="font-mono text-[13px] font-semibold tracking-[.06em] text-muted mb-2">UI</h3><p className="text-[15px] leading-[1.7]">Tailwind CSS 4, class-variance-authority, framer-motion</p></div>
      <div className="border-t-[3px] border-ink pt-2.5"><h3 className="font-mono text-[13px] font-semibold tracking-[.06em] text-muted mb-2">FORM</h3><p className="text-[15px] leading-[1.7]">React Hook Form, Zod</p></div>
      <div className="border-t-[3px] border-ink pt-2.5"><h3 className="font-mono text-[13px] font-semibold tracking-[.06em] text-muted mb-2">GLOBAL</h3><p className="text-[15px] leading-[1.7]">next-intl (ko · en · zh · ja)</p></div>
      <div className="border-t-[3px] border-ink pt-2.5"><h3 className="font-mono text-[13px] font-semibold tracking-[.06em] text-muted mb-2">REALTIME · PAY</h3><p className="text-[15px] leading-[1.7]">Socket.IO, SSE, Toss Payments SDK</p></div>
      <div className="border-t-[3px] border-ink pt-2.5"><h3 className="font-mono text-[13px] font-semibold tracking-[.06em] text-muted mb-2">SERVER</h3><p className="text-[15px] leading-[1.7]">Node.js, Express 5, TypeScript, Zod, Swagger</p></div>
      <div className="border-t-[3px] border-ink pt-2.5"><h3 className="font-mono text-[13px] font-semibold tracking-[.06em] text-muted mb-2">DATABASE</h3><p className="text-[15px] leading-[1.7]">PostgreSQL (RDS), Prisma 7, Redis, S3</p></div>
      <div className="border-t-[3px] border-ink pt-2.5"><h3 className="font-mono text-[13px] font-semibold tracking-[.06em] text-muted mb-2">INFRA · TEST</h3><p className="text-[15px] leading-[1.7]">AWS EC2 · ALB · CloudFront, Nginx, GitHub Actions, Jest, Supertest</p></div>
      <div className="border-t-[3px] border-ink pt-2.5"><h3 className="font-mono text-[13px] font-semibold tracking-[.06em] text-muted mb-2">OPS</h3><p className="text-[15px] leading-[1.7]">Sentry, Vercel, GitHub, husky · commitlint</p></div>
    </div>
  </div>
</section>

<footer id="contact" className="mt-24 bg-ink text-bg pt-14 pb-16">
  <div className="w-[min(1080px,calc(100%-40px))] mx-auto">
    <Tag>DELIVERED</Tag>
    <h2 className="font-display text-[clamp(30px,5vw,44px)] leading-[1.2] text-balance mt-3.5 mb-3.5">배송 완료. 읽어 주셔서 감사합니다.</h2>
    <p className="max-w-[52ch] opacity-85">무빙은 실제 서비스로 배포했습니다. 아래에서 코드와 서비스를 확인하실 수 있습니다.</p>
    <dl className="grid gap-1.5 mt-6">
      <div className="flex flex-wrap gap-x-4 gap-y-1 items-baseline"><dt className="w-[76px] font-mono text-[13px] font-semibold opacity-70">전화번호</dt><dd className="text-xl font-semibold"><a href="tel:010-4066-1573">010-4066-1573</a></dd></div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 items-baseline"><dt className="w-[76px] font-mono text-[13px] font-semibold opacity-70">Email</dt><dd className="text-xl font-semibold"><a href="mailto:rlaeodud9983@naver.com">rlaeodud9983@naver.com</a></dd></div>
    </dl>
    <div className="flex flex-wrap gap-3 mt-6">
      <a className="font-semibold text-[15px] no-underline px-[18px] py-2.5 rounded-md border-2 cursor-pointer hover:-translate-y-0.5 border-tape bg-tape text-[#1c1708]" href="https://github.com/daeyeong1573">GitHub @daeyeong1573</a>
      <a className="font-semibold text-[15px] no-underline px-[18px] py-2.5 rounded-md border-2 cursor-pointer hover:-translate-y-0.5 border-bg bg-transparent text-bg" href="https://github.com/damdadaxx/13-moving-team3-fe">프론트엔드 저장소</a>
      <a className="font-semibold text-[15px] no-underline px-[18px] py-2.5 rounded-md border-2 cursor-pointer hover:-translate-y-0.5 border-bg bg-transparent text-bg" href="https://github.com/damdadaxx/13-moving-team3-be">백엔드 저장소</a>
      <a className="font-semibold text-[15px] no-underline px-[18px] py-2.5 rounded-md border-2 cursor-pointer hover:-translate-y-0.5 border-bg bg-transparent text-bg" href="https://moving-team3.xyz">moving-team3.xyz</a>
    </div>
    <small className="block mt-9 opacity-60 font-mono text-xs">2026.08 – 2026.10 · MOVING TEAM 3</small>
  </div>
</footer>

<a className="fixed right-[calc(20px+env(safe-area-inset-right,0px))] bottom-[calc(20px+env(safe-area-inset-bottom,0px))] z-20 size-[52px] grid place-items-center rounded-full bg-tape text-[#1c1708] border-2 border-[#1c1708] font-mono font-semibold text-2xl leading-none no-underline shadow-[3px_3px_0_rgba(0,0,0,.25)] motion-safe:transition-transform duration-150 hover:-translate-y-[3px]" href="#top" aria-label="맨 위로">↑</a>


    </>
  );
}
