import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Eye,
  EyeOff,
  Forward,
  Heart,
  MapPin,
  Minus,
  Moon,
  Plus,
  QrCode,
  RefreshCw,
  Repeat2,
  Search,
  Send,
  Share,
  Share2,
  Sparkles,
  Star,
  Sun,
  ThumbsDown,
  ThumbsUp,
  Wifi,
  X,
} from 'lucide-react';

const MiniCard: React.FC<{
  num: string;
  title: string;
  sub: string;
  desc?: string;
  children: React.ReactNode;
}> = ({ num, title, sub, desc, children }) => (
  <div className="flex flex-col justify-between rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/55 p-4 transition-colors hover:border-[#171D18]/35">
    <div>
      <div className="relative rounded-xl bg-white border border-[#171D18]/10 p-3 pt-6 min-h-[104px] flex flex-col justify-center">
        <span className="absolute left-2.5 top-2 font-mono text-[10px] font-bold text-[#4A544B] tabular-nums">
          {num}
        </span>
        {children}
      </div>
      <div className="mt-2.5">
        <div className="text-xs font-extrabold text-[#171D18]">{title}</div>
        <div className="font-mono text-[10px] text-[#4A544B]">{sub}</div>
        {desc && <p className="mt-1 text-[11px] leading-snug text-[#2F3830]">{desc}</p>}
      </div>
    </div>
  </div>
);

export const ComponentsStyleSection: React.FC = () => {
  // Buttons & Controls (10)
  const [toggle, setToggle] = useState(true);
  const [darkToggle, setDarkToggle] = useState(false);
  const [liked, setLiked] = useState(false);
  const [doubleTapHeart, setDoubleTapHeart] = useState(false);
  const [bookmarked, setBookmarked] = useState(true);
  const [checks, setChecks] = useState([true, false, true]);
  const [radio, setRadio] = useState(0);
  const [chips, setChips] = useState<string[]>(['모션', 'UI']);
  const [stepper, setStepper] = useState(2);
  const [btnLoading, setBtnLoading] = useState(false);

  // Inputs & Pickers (13)
  const [floatVal, setFloatVal] = useState('');
  const [searchOpen, setSearchOpen] = useState(true);
  const [pwShow, setPwShow] = useState(false);
  const [tags, setTags] = useState(['UI', '모션']);
  const [tagInput, setTagInput] = useState('');
  const [rangeVal, setRangeVal] = useState(65);
  const [shakeErr, setShakeErr] = useState(false);
  const [calDay, setCalDay] = useState(14);
  const [rangeStart, setRangeStart] = useState(14);
  const [rangeEnd, setRangeEnd] = useState(17);
  const [wheelHour, setWheelHour] = useState(14);
  const [timeSlot, setTimeSlot] = useState('14:00');
  const [repeatOn, setRepeatOn] = useState(false);
  const [stepIdx, setStepIdx] = useState(2);
  const [storyIdx, setStoryIdx] = useState(1);

  // 9 Card Variations
  const [prodInCart, setProdInCart] = useState(false);
  const [listChecked, setListChecked] = useState(true);
  const [overlayShow, setOverlayShow] = useState(true);
  const [hCardIdx, setHCardIdx] = useState(0);
  const [cardExpand, setCardExpand] = useState(false);
  const [swipeIdx, setSwipeIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'none' | 'left' | 'right'>('none');
  const [cardFlip, setCardFlip] = useState(false);
  const [kpiIdx, setKpiIdx] = useState(0);
  const [cardSelect, setCardSelect] = useState(0);

  // 6 Individual Overlays
  const [toastActive, setToastActive] = useState(false);
  const [toastCount, setToastCount] = useState(0);
  const [snackFiles, setSnackFiles] = useState(['시안_v1.fig', '가이드.pdf']);
  const [lastDeletedFile, setLastDeletedFile] = useState<{ name: string; idx: number } | null>(null);
  const [showBanner, setShowBanner] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalSaved, setModalSaved] = useState(false);
  const [showSheet, setShowSheet] = useState(false);
  const [sheetPicked, setSheetPicked] = useState('링크 복사');
  const [showTip, setShowTip] = useState(true);

  // 13 Individual Loading & Completion
  const [shimmerPaused, setShimmerPaused] = useState(false);
  const [spinFast, setSpinFast] = useState(false);
  const [dotsOn, setDotsOn] = useState(true);
  const [blurSharp, setBlurSharp] = useState(true);
  const [ptrLoading, setPtrLoading] = useState(false);
  const [ptrItems, setPtrItems] = useState(['디자인 회의 일정', 'UI 리뷰 코멘트']);
  const [optLiked, setOptLiked] = useState(true);
  const [streamLen, setStreamLen] = useState(16);
  const [ringPct, setRingPct] = useState(72);
  const [drawDone, setDrawDone] = useState(true);
  const [strikeDone, setStrikeDone] = useState(true);
  const [morphSent, setMorphSent] = useState(false);
  const [stamped, setStamped] = useState(true);
  const [confettiSeed, setConfettiSeed] = useState(0);
  const [confettiBursting, setConfettiBursting] = useState(false);

  // Rating (5), Share (8), Map (4), Charts (9)
  const [stars, setStars] = useState(4.5);
  const [barFilter, setBarFilter] = useState(5);
  const [nps, setNps] = useState(9);
  const [emojiRate, setEmojiRate] = useState(2);
  const [thumb, setThumb] = useState<'up' | 'down'>('up');
  const [sharePicked, setSharePicked] = useState<string>('공유 아이콘 눌러보기');
  const [mapRadiusWide, setMapRadiusWide] = useState(false);
  const [clusterExpanded, setClusterExpanded] = useState(false);
  const [pinSelected, setPinSelected] = useState(0);
  const [mapResearched, setMapResearched] = useState(false);

  const [barActive, setBarActive] = useState(2);
  const [stackedMode, setStackedMode] = useState(false);
  const [linePt, setLinePt] = useState(3);
  const [donutPct, setDonutPct] = useState(68);
  const [gaugeVal, setGaugeVal] = useState(75);
  const [funnelIdx, setFunnelIdx] = useState(1);
  const [heatPicked, setHeatPicked] = useState(3);
  const [flowStep, setFlowStep] = useState(1);
  const [quadIdx, setQuadIdx] = useState(0);

  // 9 Design Styles interactive states
  const [flatAlt, setFlatAlt] = useState(false);
  const [matElev, setMatElev] = useState(true);
  const [glassBlur, setGlassBlur] = useState(true);
  const [neuPressed, setNeuPressed] = useState(false);
  const [clayBounce, setClayBounce] = useState(false);
  const [skeuoDeg, setSkeuoDeg] = useState(35);
  const [brutalDown, setBrutalDown] = useState(false);
  const [liquidWave, setLiquidWave] = useState(false);
  const [icon3dSpin, setIcon3dSpin] = useState(false);
  const [typoActive, setTypoActive] = useState<Record<number, boolean>>({});

  const streamFull = 'AI가 답변을 한 글자씩 생성 중입니다.';
  useEffect(() => {
    if (streamLen >= streamFull.length) return;
    const t = setTimeout(() => setStreamLen((n) => n + 1), 65);
    return () => clearTimeout(t);
  }, [streamLen]);

  useEffect(() => {
    if (!toastActive) return;
    const t = setTimeout(() => setToastActive(false), 2200);
    return () => clearTimeout(t);
  }, [toastActive, toastCount]);

  useEffect(() => {
    if (!confettiBursting) return;
    const t = setTimeout(() => setConfettiBursting(false), 750);
    return () => clearTimeout(t);
  }, [confettiBursting, confettiSeed]);

  const triggerToast = () => {
    setToastCount((c) => c + 1);
    setToastActive(true);
  };

  const shareIcons = [
    { label: 'iOS', msg: 'iOS 공유 시트 열림', Icon: Share },
    { label: '안드로이드', msg: '안드로이드 공유', Icon: Share2 },
    { label: '전달', msg: '메시지 전달', Icon: Forward },
    { label: '보내기', msg: '즉시 보내기', Icon: Send },
    { label: '링크복사', msg: '링크가 복사됨', Icon: Copy },
    { label: '리포스트', msg: '리포스트됨', Icon: Repeat2 },
    { label: 'QR공유', msg: 'QR 코드 표시', Icon: QrCode },
    { label: '근처공유', msg: '근처 기기 탐색', Icon: Wifi },
  ];

  const typoSpecimens = [
    { name: '스위스 스타일', sample: 'SWISS GRID', cls: 'text-sm font-extrabold tracking-tight', dark: false },
    { name: '에디토리얼', sample: 'Editorial', cls: 'font-serif text-base font-bold italic', dark: false },
    { name: '미니멀', sample: 'Minimal', cls: 'text-sm font-light tracking-widest', dark: false },
    { name: '바우하우스', sample: 'BAU●HAUS', cls: 'text-sm font-extrabold tracking-wider', dark: false },
    { name: '모노스페이스', sample: 'MONO_012', cls: 'font-mono text-xs font-bold', dark: false },
    { name: '아르데코', sample: 'ART DECO', cls: 'font-serif text-sm tracking-[0.2em] text-[#D4AF37]', dark: true },
    { name: '블랙레터', sample: 'Gothic', cls: 'font-serif text-sm font-black', dark: true },
    { name: '레트로 그루비', sample: 'Groovy 70s', cls: 'text-sm font-black italic', dark: false, bg: 'bg-[#93C572]/35' },
    {
      name: 'Y2K 크롬',
      sample: 'Y2K CHROME',
      cls: 'text-sm font-black italic bg-gradient-to-r from-[#89CFF0] via-white to-[#82C8E5] bg-clip-text text-transparent',
      dark: true,
    },
    { name: '픽셀 도트', sample: 'PIXEL_8BIT', cls: 'font-mono text-xs tracking-widest text-[#93C572]', dark: true },
    {
      name: '코믹 팝아트',
      sample: 'POP ART!',
      cls: 'text-sm font-black',
      dark: false,
      bg: 'bg-[#89CFF0] border-2 border-[#171D18] shadow-[2px_2px_0_#171D18]',
    },
    { name: '아웃라인', sample: 'OUTLINE', cls: 'text-sm font-black tracking-tighter', stroke: true, dark: false },
    { name: '네온 사인', sample: 'NEON SIGN', cls: 'text-sm font-bold text-[#89CFF0]', neon: true, dark: true },
    {
      name: '그라데이션',
      sample: 'GRADIENT',
      cls: 'text-sm font-extrabold bg-gradient-to-r from-[#538534] to-[#23749E] bg-clip-text text-transparent',
      dark: false,
    },
    { name: '엠보싱 양각', sample: 'EMBOSS', cls: 'text-sm font-extrabold text-[#EFEFD9]', emboss: true, dark: false, bg: 'bg-[#EFEFD9]' },
    {
      name: '키네틱 움직임',
      sample: 'KINETIC · KINETIC ·',
      cls: 'animate-ui-marquee w-max text-xs font-extrabold whitespace-nowrap',
      dark: false,
      overflow: true,
    },
    { name: '청키 통통체', sample: 'CHUNKY', cls: 'text-base font-black tracking-tighter leading-none', dark: false },
    { name: '스텐실·그래피티', sample: 'STENCIL //', cls: 'font-mono text-xs font-bold tracking-wider text-[#93C572]', dark: true },
  ];

  const cardForms = [
    {
      num: '01',
      title: '상품 카드',
      sub: 'Product Card',
      node: (
        <div className="space-y-2">
          <div className="rounded-lg bg-[#EFEFD9] p-2 flex items-center justify-between text-[11px] font-bold">
            <div>
              <div>무선 키보드</div>
              <div className="font-mono text-[10px] text-[#23749E]">₩89,000</div>
            </div>
            <span className="rounded bg-white px-1.5 py-0.5 text-[9px] text-[#4A544B]">★ 4.9</span>
          </div>
          <button
            type="button"
            onClick={() => setProdInCart((v) => !v)}
            className={`w-full rounded-lg py-1.5 text-[11px] font-bold cursor-pointer transition-colors ${
              prodInCart ? 'bg-[#93C572] text-[#171D18]' : 'bg-[#171D18] text-[#F5F5DC]'
            }`}
          >
            {prodInCart ? '✓ 장바구니 담김' : '장바구니 담기'}
          </button>
        </div>
      ),
    },
    {
      num: '02',
      title: '리스트 카드',
      sub: 'List Card',
      node: (
        <button
          type="button"
          onClick={() => setListChecked((v) => !v)}
          className={`w-full flex items-center gap-2.5 rounded-xl p-2 text-left cursor-pointer border transition-colors ${
            listChecked ? 'border-[#171D18] bg-[#89CFF0]/25' : 'border-transparent bg-[#EFEFD9]/60'
          }`}
        >
          <div className="h-9 w-9 shrink-0 rounded-lg bg-[#89CFF0]/65 flex items-center justify-center text-xs font-extrabold">
            {listChecked ? '✓' : '•'}
          </div>
          <div>
            <div className="text-[11px] font-extrabold text-[#171D18]">가로 줄형 항목</div>
            <div className="text-[10px] text-[#4A544B]">{listChecked ? '선택됨 (클릭 해제)' : '클릭해 선택'}</div>
          </div>
        </button>
      ),
    },
    {
      num: '03',
      title: '오버레이 카드',
      sub: 'Overlay Card',
      node: (
        <button
          type="button"
          onClick={() => setOverlayShow((v) => !v)}
          className="relative h-20 w-full overflow-hidden rounded-xl bg-[#171D18] p-2.5 flex items-end text-left cursor-pointer"
        >
          <span aria-hidden="true" className="absolute -right-3 -top-3 h-14 w-14 rounded-full bg-[#93C572]" />
          <span aria-hidden="true" className="absolute right-8 top-3 h-8 w-8 rounded-lg bg-[#89CFF0]" />
          <span
            className={`relative z-10 text-[11px] font-bold text-white transition-all ${
              overlayShow ? 'opacity-100 translate-y-0' : 'opacity-45 translate-y-1'
            }`}
          >
            {overlayShow ? '이미지 위 텍스트 겹침' : '클릭해 자막 강조'}
          </span>
        </button>
      ),
    },
    {
      num: '04',
      title: '가로 스크롤 카드',
      sub: 'Horizontal Scroll',
      node: (
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {[0, 1, 2, 3].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setHCardIdx(n)}
              className={`h-16 w-16 shrink-0 rounded-lg p-1.5 text-[10px] font-extrabold cursor-pointer transition-colors ${
                hCardIdx === n ? 'bg-[#171D18] text-[#93C572]' : 'bg-[#93C572]/40 text-[#171D18]'
              }`}
            >
              카드 {n + 1}
            </button>
          ))}
        </div>
      ),
    },
    {
      num: '05',
      title: '펼침 카드',
      sub: 'Expandable Card',
      node: (
        <button
          type="button"
          onClick={() => setCardExpand((v) => !v)}
          className="w-full rounded-xl bg-[#EFEFD9] p-2.5 text-left text-[11px] font-bold cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span>요약 정보 보기</span>
            <span>{cardExpand ? '▴' : '▾'}</span>
          </div>
          {cardExpand && (
            <div className="mt-1.5 border-t border-[#171D18]/10 pt-1.5 text-[10px] font-normal text-[#4A544B]">
              클릭하면 카드가 아래로 길어지며 세부 내용이 열립니다.
            </div>
          )}
        </button>
      ),
    },
    {
      num: '06',
      title: '스와이프 카드',
      sub: 'Swipe Card',
      node: (
        <div className="space-y-1.5">
          <div
            className={`rounded-xl bg-[#89CFF0]/45 border border-[#171D18]/15 p-2 text-center text-[11px] font-extrabold transition-transform ${
              swipeDir === 'left'
                ? '-translate-x-2 rotate-[-3deg]'
                : swipeDir === 'right'
                ? 'translate-x-2 rotate-[3deg]'
                : ''
            }`}
          >
            프로필 카드 #{swipeIdx + 1}
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[10px] font-bold">
            <button
              type="button"
              onClick={() => {
                setSwipeDir('left');
                setTimeout(() => {
                  setSwipeDir('none');
                  setSwipeIdx((i) => (i + 1) % 4);
                }, 220);
              }}
              className="rounded bg-[#EFEFD9] py-1 cursor-pointer"
            >
              ← 패스
            </button>
            <button
              type="button"
              onClick={() => {
                setSwipeDir('right');
                setTimeout(() => {
                  setSwipeDir('none');
                  setSwipeIdx((i) => (i + 1) % 4);
                }, 220);
              }}
              className="rounded bg-[#93C572] py-1 cursor-pointer"
            >
              좋아요 →
            </button>
          </div>
        </div>
      ),
    },
    {
      num: '07',
      title: '뒤집는 카드',
      sub: 'Flip Card',
      node: (
        <button
          type="button"
          onClick={() => setCardFlip((v) => !v)}
          style={{ transform: cardFlip ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
          className={`w-full h-16 rounded-xl p-2 text-[11px] font-extrabold cursor-pointer transition-transform duration-500 ${
            cardFlip ? 'bg-[#171D18] text-[#93C572]' : 'bg-[#EFEFD9] text-[#171D18]'
          }`}
        >
          <span style={{ display: 'inline-block', transform: cardFlip ? 'rotateY(180deg)' : undefined }}>
            {cardFlip ? '뒷면: 상세 스펙 100%' : '앞면: 클릭해 180° 뒤집기'}
          </span>
        </button>
      ),
    },
    {
      num: '08',
      title: '숫자 / KPI 카드',
      sub: 'KPI Card',
      node: (
        <button
          type="button"
          onClick={() => setKpiIdx((i) => (i + 1) % 3)}
          className="w-full rounded-xl bg-[#EFEFD9]/65 p-2.5 text-left cursor-pointer"
        >
          <div className="flex justify-between text-[10px] text-[#4A544B]">
            <span>{['월간 방문자', '전환율', '신규 가입'][kpiIdx]}</span>
            <span className="font-bold text-[#457828]">{['+12%', '+0.8%', '+24%'][kpiIdx]}</span>
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold tabular-nums text-[#171D18]">
            {['48,290', '5.4%', '1,240'][kpiIdx]}
          </div>
        </button>
      ),
    },
    {
      num: '09',
      title: '선택 카드',
      sub: 'Selectable Card',
      node: (
        <div className="grid grid-cols-2 gap-2">
          {['Basic', 'Pro'].map((opt, idx) => (
            <button
              key={opt}
              type="button"
              onClick={() => setCardSelect(idx)}
              className={`rounded-xl border py-2.5 text-xs font-extrabold cursor-pointer transition-all ${
                cardSelect === idx
                  ? 'border-2 border-[#171D18] bg-[#93C572]/45 shadow-xs'
                  : 'border-[#171D18]/15 bg-[#FCFBF4]'
              }`}
            >
              <div>{opt}</div>
              <div className="text-[9px] font-normal text-[#4A544B]">
                {idx === 0 ? '무료' : '₩9,900'}
              </div>
            </button>
          ))}
        </div>
      ),
    },
  ];

  return (
    <section id="components-style" className="border-b border-[#171D18]/10 bg-white py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-16">
        {/* ====================================================== */}
        {/* 03. UI 컴포넌트 (전부 1개씩 개별 카드 분리 전시) */}
        {/* ====================================================== */}
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#171D18] sm:text-3xl">
            03. UI 컴포넌트
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#4A544B]">
            묶지 않고 모든 버튼·입력·알림·로딩·지도·차트를 1개씩 개별 카드로 분리해 직접 조작할 수 있습니다
          </p>

          {/* A. 버튼 & 선택 10종 */}
          <h3 className="mt-8 text-sm font-extrabold text-[#171D18]">버튼 &amp; 선택 (10종 개별)</h3>
          <div className="mt-3 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            <MiniCard num="01" title="토글 스위치" sub="Toggle Switch" desc="켜짐·꺼짐을 즉시 전환">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setToggle((v) => !v)}
                  className={`relative h-7 w-12 rounded-full transition-colors cursor-pointer ${
                    toggle ? 'bg-[#93C572]' : 'bg-[#EFEFD9]'
                  }`}
                  aria-label="토글 스위치"
                >
                  <span
                    className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                      toggle ? 'translate-x-5' : ''
                    }`}
                  />
                </button>
                <span className="font-mono text-xs font-bold">{toggle ? 'ON' : 'OFF'}</span>
              </div>
            </MiniCard>

            <MiniCard num="02" title="다크 모드 토글" sub="Dark Mode Toggle" desc="화이트 ↔ 다크 테마 전환">
              <button
                type="button"
                onClick={() => setDarkToggle((v) => !v)}
                className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold cursor-pointer transition-colors ${
                  darkToggle ? 'bg-[#171D18] text-[#89CFF0]' : 'bg-[#EFEFD9] text-[#171D18]'
                }`}
              >
                {darkToggle ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
                <span>{darkToggle ? '다크 테마' : '라이트 테마'}</span>
              </button>
            </MiniCard>

            <MiniCard num="03" title="좋아요 버튼" sub="Like Button" desc="누를 때마다 하트 반응">
              <button
                type="button"
                onClick={() => setLiked((v) => !v)}
                className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-[#171D18]/15 py-2 text-xs font-bold cursor-pointer"
              >
                <Heart className={`h-4 w-4 transition-transform ${liked ? 'fill-rose-500 text-rose-500 scale-115' : ''}`} />
                <span>{liked ? '좋아요 128' : '좋아요 127'}</span>
              </button>
            </MiniCard>

            <MiniCard num="04" title="더블 탭 하트" sub="Double-Tap Heart" desc="두 번 빠르게 클릭해 반응">
              <button
                type="button"
                onDoubleClick={() => setDoubleTapHeart((v) => !v)}
                className={`w-full rounded-xl py-2 text-xs font-bold cursor-pointer transition-all ${
                  doubleTapHeart ? 'bg-rose-100 text-rose-700 scale-105' : 'bg-[#EFEFD9]'
                }`}
              >
                {doubleTapHeart ? '❤️ 더블탭 반응!' : '여기 두 번 클릭'}
              </button>
            </MiniCard>

            <MiniCard num="05" title="북마크 저장" sub="Bookmark" desc="나중에 다시 보려고 보관">
              <button
                type="button"
                onClick={() => setBookmarked((v) => !v)}
                className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-[#171D18]/15 py-2 text-xs font-bold cursor-pointer"
              >
                <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-[#23749E] text-[#23749E]' : ''}`} />
                <span>{bookmarked ? '보관됨' : '저장하기'}</span>
              </button>
            </MiniCard>

            <MiniCard num="06" title="체크박스" sub="Checkbox" desc="여러 항목을 중복 선택">
              <div className="flex justify-around text-xs font-bold">
                {['A', 'B', 'C'].map((label, i) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setChecks((c) => c.map((v, idx) => (idx === i ? !v : v)))}
                    className="flex items-center gap-1 cursor-pointer"
                  >
                    <span
                      className={`h-4 w-4 rounded border flex items-center justify-center ${
                        checks[i] ? 'bg-[#93C572] border-[#171D18]' : 'border-[#171D18]/30'
                      }`}
                    >
                      {checks[i] ? '✓' : ''}
                    </span>
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </MiniCard>

            <MiniCard num="07" title="라디오 버튼" sub="Radio Button" desc="여러 개 중 단 하나만 선택">
              <div className="flex justify-around text-xs font-bold">
                {['1번', '2번', '3번'].map((label, i) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setRadio(i)}
                    className="flex items-center gap-1 cursor-pointer"
                  >
                    <span
                      className={`h-4 w-4 rounded-full border-2 ${
                        radio === i ? 'border-[#171D18] bg-[#89CFF0]' : 'border-[#171D18]/30'
                      }`}
                    />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </MiniCard>

            <MiniCard num="08" title="선택 칩" sub="Filter Chips" desc="태그 모양 버튼을 눌러 필터링">
              <div className="flex flex-wrap justify-center gap-1">
                {['UI', '모션', '색상'].map((c) => {
                  const active = chips.includes(c);
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() =>
                        setChips((prev) => (active ? prev.filter((x) => x !== c) : [...prev, c]))
                      }
                      className={`rounded-lg px-2 py-1 text-[10px] font-bold cursor-pointer ${
                        active ? 'bg-[#171D18] text-[#93C572]' : 'bg-[#EFEFD9] text-[#4A544B]'
                      }`}
                    >
                      #{c}
                    </button>
                  );
                })}
              </div>
            </MiniCard>

            <MiniCard num="09" title="스테퍼 (수량 조절)" sub="Stepper" desc="- / + 버튼으로 숫자 1씩 증감">
              <div className="mx-auto inline-flex items-center rounded-xl border border-[#171D18]/15">
                <button type="button" onClick={() => setStepper((s) => Math.max(1, s - 1))} className="px-3 py-1.5 cursor-pointer" aria-label="감소">
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-3 font-mono text-sm font-extrabold tabular-nums">{stepper}</span>
                <button type="button" onClick={() => setStepper((s) => s + 1)} className="px-3 py-1.5 cursor-pointer" aria-label="증가">
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </MiniCard>

            <MiniCard num="10" title="로딩 버튼" sub="Loading Button" desc="클릭 시 내부에 스피너가 돔">
              <button
                type="button"
                onClick={() => {
                  setBtnLoading(true);
                  setTimeout(() => setBtnLoading(false), 1100);
                }}
                className="w-full rounded-xl bg-[#171D18] py-2 text-xs font-bold text-[#F5F5DC] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {btnLoading && (
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#93C572] border-t-transparent" />
                )}
                <span>{btnLoading ? '처리 중...' : '결제하기 클릭'}</span>
              </button>
            </MiniCard>
          </div>

          {/* B. 입력 & 날짜 선택 13종 (모두 개별) */}
          <h3 className="mt-8 text-sm font-extrabold text-[#171D18]">입력 &amp; 날짜 선택 (13종 개별)</h3>
          <div className="mt-3 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            <MiniCard num="01" title="플로팅 라벨" sub="Floating Label" desc="입력 시 안내 글씨가 위로 작게 이동">
              <div className="relative">
                <input
                  type="text"
                  value={floatVal}
                  onChange={(e) => setFloatVal(e.target.value)}
                  placeholder=" "
                  id="float-demo"
                  className="peer w-full rounded-lg border border-[#171D18]/20 px-2.5 pt-4 pb-1 text-xs outline-none focus:border-[#171D18]"
                />
                <label
                  htmlFor="float-demo"
                  className="pointer-events-none absolute left-2.5 top-1 text-[9px] font-bold text-[#4A544B] transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-xs peer-focus:top-1 peer-focus:text-[9px]"
                >
                  이름 입력
                </label>
              </div>
            </MiniCard>

            <MiniCard num="02" title="펼쳐지는 검색창" sub="Expandable Search" desc="돋보기 클릭 시 길게 늘어남">
              <button
                type="button"
                onClick={() => setSearchOpen((o) => !o)}
                className={`flex items-center gap-1.5 rounded-lg border border-[#171D18]/20 px-2.5 py-2 text-xs transition-all cursor-pointer ${
                  searchOpen ? 'w-full bg-[#F5F5DC]' : 'w-10 justify-center bg-[#EFEFD9] mx-auto'
                }`}
              >
                <Search className="h-3.5 w-3.5 shrink-0" />
                {searchOpen && <span className="text-[10px] font-bold text-[#171D18]">검색어 입력...</span>}
              </button>
            </MiniCard>

            <MiniCard num="03" title="비밀번호 표시 토글" sub="Password Toggle" desc="눈 아이콘으로 가림/표시 전환">
              <div className="flex items-center justify-between rounded-lg border border-[#171D18]/20 px-2.5 py-1.5">
                <span className="font-mono text-xs font-bold">{pwShow ? 'pass9402' : '••••••••'}</span>
                <button type="button" onClick={() => setPwShow((v) => !v)} className="cursor-pointer" aria-label="비밀번호 보기">
                  {pwShow ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </MiniCard>

            <MiniCard num="04" title="OTP 인증 입력" sub="OTP Pin Input" desc="한 칸에 숫자 한 자씩 분리 입력">
              <div className="flex justify-center gap-1.5">
                {['4', '8', '2', '9'].map((d, i) => (
                  <input
                    key={i}
                    defaultValue={d}
                    maxLength={1}
                    aria-label={`OTP ${i + 1}`}
                    className="h-8 w-7 rounded-lg border border-[#171D18]/25 text-center font-mono text-xs font-extrabold"
                  />
                ))}
              </div>
            </MiniCard>

            <MiniCard num="05" title="태그 입력" sub="Tag Input" desc="단어 입력 후 Enter로 칩 추가">
              <div className="flex flex-wrap items-center gap-1">
                {tags.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 rounded bg-[#93C572]/50 px-1.5 py-0.5 text-[10px] font-bold">
                    {t}
                    <button type="button" onClick={() => setTags((prev) => prev.filter((x) => x !== t))} className="cursor-pointer">
                      <X className="h-2.5 w-2.5" />
                    </button>
                  </span>
                ))}
                <input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && tagInput.trim()) {
                      setTags((p) => [...p, tagInput.trim()]);
                      setTagInput('');
                    }
                  }}
                  placeholder="+추가"
                  aria-label="태그 입력"
                  className="w-12 text-[10px] outline-none border-b border-[#171D18]/25"
                />
              </div>
            </MiniCard>

            <MiniCard num="06" title="레인지 슬라이더" sub="Range Slider" desc="드래그해 수치 범위 조절">
              <div className="space-y-1">
                <div className="text-right font-mono text-xs font-extrabold">{rangeVal}%</div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={rangeVal}
                  onChange={(e) => setRangeVal(Number(e.target.value))}
                  aria-label="레인지 슬라이더"
                  className="w-full accent-[#171D18]"
                />
              </div>
            </MiniCard>

            <MiniCard num="07" title="오류 흔들기" sub="Error Shake" desc="잘못된 입력 시 좌우 진동 경고">
              <button
                type="button"
                onClick={() => {
                  setShakeErr(true);
                  setTimeout(() => setShakeErr(false), 900);
                }}
                className={`w-full rounded-lg border-2 py-2 text-xs font-bold cursor-pointer ${
                  shakeErr ? 'animate-ui-shake border-rose-500 text-rose-600 bg-rose-50' : 'border-[#171D18]/20'
                }`}
              >
                {shakeErr ? '비밀번호 오류!' : '클릭해 오류 흔들기'}
              </button>
            </MiniCard>

            <MiniCard num="08" title="날짜 선택 캘린더" sub="Date Picker" desc="원하는 날짜 숫자 하나를 클릭">
              <div className="grid grid-cols-7 gap-0.5 text-center font-mono text-[10px]">
                {[12, 13, 14, 15, 16, 17, 18].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setCalDay(d)}
                    className={`rounded py-1 cursor-pointer ${
                      calDay === d ? 'bg-[#171D18] text-[#93C572] font-bold' : 'hover:bg-[#EFEFD9]'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </MiniCard>

            <MiniCard num="09" title="기간 선택 & 빠른 칩" sub="Date Range Picker" desc="시작일~종료일 구간 및 단축 버튼">
              <div className="space-y-1.5">
                <div className="flex gap-1 text-[9px] font-bold">
                  {[
                    { label: '오늘', s: 14, e: 14 },
                    { label: '3박4일', s: 14, e: 17 },
                    { label: '일주일', s: 12, e: 18 },
                  ].map((q) => (
                    <button
                      key={q.label}
                      type="button"
                      onClick={() => {
                        setRangeStart(q.s);
                        setRangeEnd(q.e);
                      }}
                      className="rounded bg-[#EFEFD9] px-1.5 py-0.5 cursor-pointer hover:bg-[#93C572]/50"
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-0.5 text-center font-mono text-[9px]">
                  {[12, 13, 14, 15, 16, 17, 18].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => (d < rangeStart ? setRangeStart(d) : setRangeEnd(d))}
                      className={`rounded py-0.5 cursor-pointer ${
                        d === rangeStart || d === rangeEnd
                          ? 'bg-[#171D18] text-white font-bold'
                          : d > rangeStart && d < rangeEnd
                          ? 'bg-[#89CFF0]/50'
                          : ''
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </MiniCard>

            <MiniCard num="10" title="휠 시간 피커" sub="Wheel Picker" desc="위아래로 드럼을 돌리듯 시간 선택">
              <div className="flex items-center justify-between rounded-lg bg-[#EFEFD9] px-2.5 py-1.5 text-xs font-bold">
                <span className="font-mono">{wheelHour}:00</span>
                <div className="flex gap-1">
                  <button type="button" onClick={() => setWheelHour((h) => Math.max(9, h - 1))} className="rounded bg-white px-2 py-0.5 cursor-pointer">▲</button>
                  <button type="button" onClick={() => setWheelHour((h) => Math.min(22, h + 1))} className="rounded bg-white px-2 py-0.5 cursor-pointer">▼</button>
                </div>
              </div>
            </MiniCard>

            <MiniCard num="11" title="시간 슬롯 & 반복" sub="Time Slots & Repeat" desc="예약 시간 버튼과 매주 반복 토글">
              <div className="space-y-1.5">
                <div className="flex gap-1">
                  {['10:00', '14:00', '18:00'].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`flex-1 rounded py-1 font-mono text-[9px] font-bold cursor-pointer ${
                        timeSlot === slot ? 'bg-[#171D18] text-[#93C572]' : 'bg-[#EFEFD9]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setRepeatOn((r) => !r)}
                  className={`w-full rounded py-1 text-[10px] font-bold cursor-pointer ${
                    repeatOn ? 'bg-[#93C572] text-[#171D18]' : 'bg-[#EFEFD9] text-[#4A544B]'
                  }`}
                >
                  {repeatOn ? '✓ 매주 반복 켜짐' : '반복 안 함'}
                </button>
              </div>
            </MiniCard>

            <MiniCard num="12" title="스텝 인디케이터" sub="Step Indicator" desc="1→2→3 현재 단계를 점과 선으로 표시">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  {[1, 2, 3].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStepIdx(s)}
                      className={`flex h-6 w-6 items-center justify-center rounded-full font-mono text-[10px] font-extrabold cursor-pointer ${
                        s <= stepIdx ? 'bg-[#171D18] text-[#93C572]' : 'bg-[#EFEFD9] text-[#4A544B]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <div className="h-1.5 rounded-full bg-[#EFEFD9] overflow-hidden">
                  <div className="h-full bg-[#93C572] transition-all" style={{ width: `${(stepIdx / 3) * 100}%` }} />
                </div>
              </div>
            </MiniCard>

            <MiniCard num="13" title="스토리바" sub="Storybar" desc="인스타 스토리처럼 상단 막대 순차 진행">
              <div className="space-y-2">
                <div className="grid grid-cols-4 gap-1">
                  {[0, 1, 2, 3].map((i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setStoryIdx(i)}
                      className={`h-2 rounded-full cursor-pointer transition-colors ${
                        i <= storyIdx ? 'bg-[#23749E]' : 'bg-[#EFEFD9]'
                      }`}
                      aria-label={`스토리 ${i + 1}`}
                    />
                  ))}
                </div>
                <div className="text-center text-[10px] font-bold text-[#4A544B]">
                  스토리 {storyIdx + 1} / 4 재생 중
                </div>
              </div>
            </MiniCard>
          </div>

          {/* C. 카드 형태 9종 */}
          <h3 className="mt-8 text-sm font-extrabold text-[#171D18]">카드 형태 (9종 개별)</h3>
          <div className="mt-3 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            {cardForms.map((c) => (
              <MiniCard key={c.num} num={c.num} title={c.title} sub={c.sub}>
                {c.node}
              </MiniCard>
            ))}
          </div>

          {/* D. 알림 & 오버레이 6종 (모두 개별!) */}
          <h3 className="mt-8 text-sm font-extrabold text-[#171D18]">알림 &amp; 오버레이 (6종 개별)</h3>
          <div className="mt-3 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            <MiniCard num="01" title="토스트" sub="Toast" desc="우측 하단에 잠깐 떴다 자동 사라짐">
              <div className="space-y-2 text-[10px]">
                <div
                  className={`rounded-lg bg-[#171D18] px-2.5 py-1.5 text-center font-bold text-[#F5F5DC] transition-all ${
                    toastActive ? 'opacity-100 translate-y-0' : 'opacity-40 translate-y-1'
                  }`}
                >
                  {toastActive ? `저장됨 (#${toastCount}) · 2초 후 닫힘` : '대기 중 (자동 닫힘)'}
                </div>
                <button
                  type="button"
                  onClick={triggerToast}
                  className="w-full rounded bg-[#93C572] py-1 font-bold text-[#171D18] cursor-pointer"
                >
                  실제 토스트 띄우기
                </button>
              </div>
            </MiniCard>

            <MiniCard num="02" title="스낵바" sub="Snackbar" desc="항목 삭제 후 [실행 취소]로 복구">
              <div className="space-y-1.5 text-[10px]">
                <div className="space-y-1">
                  {snackFiles.map((file, idx) => (
                    <div key={file} className="flex items-center justify-between rounded bg-[#EFEFD9] px-2 py-0.5 font-bold">
                      <span className="truncate">{file}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setSnackFiles((prev) => prev.filter((_, i) => i !== idx));
                          setLastDeletedFile({ name: file, idx });
                        }}
                        className="text-rose-600 cursor-pointer shrink-0 ml-1"
                      >
                        삭제
                      </button>
                    </div>
                  ))}
                  {snackFiles.length === 0 && (
                    <div className="text-center text-[9px] text-[#4A544B]">파일 없음</div>
                  )}
                </div>
                {lastDeletedFile ? (
                  <div className="flex items-center justify-between rounded-lg bg-[#171D18] px-2 py-1 text-[9px] text-[#F5F5DC]">
                    <span className="truncate">{lastDeletedFile.name} 삭제</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSnackFiles((prev) => {
                          const next = [...prev];
                          next.splice(lastDeletedFile.idx, 0, lastDeletedFile.name);
                          return next;
                        });
                        setLastDeletedFile(null);
                      }}
                      className="font-extrabold text-[#93C572] cursor-pointer shrink-0 ml-1"
                    >
                      실행 취소
                    </button>
                  </div>
                ) : (
                  <div className="text-center text-[9px] text-[#4A544B]">삭제를 눌러 스낵바 확인</div>
                )}
              </div>
            </MiniCard>

            <MiniCard num="03" title="알림 배너" sub="Banner" desc="상단에 길게 붙어 있는 공지 막대">
              {showBanner ? (
                <div className="flex items-center justify-between rounded-lg bg-[#89CFF0]/45 px-2.5 py-2 text-[10px] font-bold">
                  <span>업데이트 공지</span>
                  <button type="button" onClick={() => setShowBanner(false)} className="cursor-pointer" aria-label="배너 닫기">
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : (
                <button type="button" onClick={() => setShowBanner(true)} className="w-full rounded bg-[#EFEFD9] py-1.5 text-[10px] font-bold cursor-pointer">
                  배너 다시 열기
                </button>
              )}
            </MiniCard>

            <MiniCard num="04" title="모달" sub="Modal Dialog" desc="배경을 어둡게 막고 중앙에 뜨는 팝업">
              <div className="space-y-1.5 text-[10px]">
                <button
                  type="button"
                  onClick={() => setShowModal(true)}
                  className="w-full rounded-lg bg-[#171D18] py-1.5 font-bold text-[#F5F5DC] cursor-pointer"
                >
                  실제 모달 열기
                </button>
                <div className="text-center text-[9px] text-[#4A544B]">
                  {modalSaved ? '✓ 모달에서 확인 완료' : '클릭 시 화면 중앙 오버레이'}
                </div>
              </div>
            </MiniCard>

            <MiniCard num="05" title="바텀 시트" sub="Bottom Sheet" desc="화면 아래에서 위로 올라오는 패널">
              <div className="space-y-1.5 text-[10px]">
                <button
                  type="button"
                  onClick={() => setShowSheet(true)}
                  className="w-full rounded-lg bg-[#89CFF0] py-1.5 font-bold text-[#171D18] cursor-pointer"
                >
                  실제 바텀 시트 열기
                </button>
                <div className="text-center text-[9px] text-[#4A544B]">선택됨: {sheetPicked}</div>
              </div>
            </MiniCard>

            <MiniCard num="06" title="툴팁" sub="Tooltip" desc="버튼 주변에 뜨는 짧은 말풍선">
              <div className="flex flex-col items-center gap-1 text-[10px]">
                {showTip && (
                  <div className="rounded bg-[#171D18] px-2 py-0.5 text-[9px] font-bold text-[#93C572]">
                    도움말 말풍선
                  </div>
                )}
                <button type="button" onClick={() => setShowTip((v) => !v)} className="rounded bg-[#EFEFD9] px-3 py-1 font-bold cursor-pointer">
                  툴팁 {showTip ? '끄기' : '켜기'}
                </button>
              </div>
            </MiniCard>
          </div>

          {/* E. 로딩 & 완료 상태 13종 (모두 개별!) */}
          <h3 className="mt-8 text-sm font-extrabold text-[#171D18]">로딩 &amp; 완료 상태 (13종 개별)</h3>
          <div className="mt-3 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            <MiniCard num="01" title="스켈레톤 시머" sub="Skeleton Shimmer" desc="뼈대 박스 위로 빛이 스쳐 감">
              <button
                type="button"
                onClick={() => setShimmerPaused((p) => !p)}
                className="relative h-8 w-full overflow-hidden rounded-lg bg-[#EFEFD9] cursor-pointer"
              >
                {!shimmerPaused && (
                  <div className="animate-ui-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/90 to-transparent" />
                )}
              </button>
            </MiniCard>

            <MiniCard num="02" title="스피너" sub="Spinner" desc="빙글빙글 도는 원형 로딩">
              <button type="button" onClick={() => setSpinFast((f) => !f)} className="flex items-center justify-center gap-2 cursor-pointer">
                <span className={`h-6 w-6 animate-spin rounded-full border-[3px] border-[#23749E] border-t-transparent ${spinFast ? '[animation-duration:0.4s]' : ''}`} />
                <span className="text-[10px] font-bold">{spinFast ? '빠름' : '보통'}</span>
              </button>
            </MiniCard>

            <MiniCard num="03" title="점 로딩" sub="Dot Loader" desc="세 개의 점이 통통 튀며 대기 표시">
              <button type="button" onClick={() => setDotsOn((d) => !d)} className="flex items-center justify-center gap-1.5 py-2 cursor-pointer">
                <span className={`h-2.5 w-2.5 rounded-full bg-[#171D18] ${dotsOn ? 'animate-bounce' : ''}`} />
                <span className={`h-2.5 w-2.5 rounded-full bg-[#93C572] ${dotsOn ? 'animate-bounce [animation-delay:0.15s]' : ''}`} />
                <span className={`h-2.5 w-2.5 rounded-full bg-[#89CFF0] ${dotsOn ? 'animate-bounce [animation-delay:0.3s]' : ''}`} />
              </button>
            </MiniCard>

            <MiniCard num="04" title="블러 업" sub="Blur-up Image" desc="흐릿한 이미지가 서서히 선명해짐">
              <button type="button" onClick={() => setBlurSharp((v) => !v)} className="rounded-lg bg-[#89CFF0]/45 py-2 text-xs font-extrabold cursor-pointer">
                <span className={`transition-all duration-300 ${blurSharp ? 'blur-0' : 'blur-[3px]'}`}>
                  {blurSharp ? '선명해진 사진 (클릭)' : '로딩 중 흐림 (클릭)'}
                </span>
              </button>
            </MiniCard>

            <MiniCard num="05" title="당겨서 새로고침" sub="Pull-to-Refresh" desc="당김 버튼 클릭 시 상단에 새 소식 추가">
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    if (ptrLoading) return;
                    setPtrLoading(true);
                    setTimeout(() => {
                      setPtrLoading(false);
                      setPtrItems((prev) => [`새 소식 #${prev.length - 1}`, ...prev.slice(0, 2)]);
                    }, 650);
                  }}
                  className="inline-flex w-full items-center justify-center gap-1 rounded-lg bg-[#89CFF0]/45 py-1 text-[10px] font-bold cursor-pointer"
                >
                  <RefreshCw className={`h-3 w-3 ${ptrLoading ? 'animate-spin text-[#23749E]' : ''}`} />
                  <span>{ptrLoading ? '새 소식 불러오는 중...' : '↓ 당겨서 새로고침'}</span>
                </button>
                <div className="space-y-0.5 text-[9px]">
                  {ptrItems.slice(0, 2).map((it, idx) => (
                    <div key={`${it}-${idx}`} className="truncate rounded bg-[#EFEFD9] px-1.5 py-0.5 font-semibold">
                      {it}
                    </div>
                  ))}
                </div>
              </div>
            </MiniCard>

            <MiniCard num="06" title="낙관적 UI" sub="Optimistic UI" desc="서버 응답 기다리지 않고 즉시 반영">
              <button
                type="button"
                onClick={() => setOptLiked((v) => !v)}
                className={`w-full rounded-lg py-2 text-xs font-bold cursor-pointer ${
                  optLiked ? 'bg-[#93C572] text-[#171D18]' : 'bg-[#EFEFD9]'
                }`}
              >
                {optLiked ? '⚡ 즉시 완료 표시' : '클릭해 즉시 반응'}
              </button>
            </MiniCard>

            <MiniCard num="07" title="스트리밍 텍스트" sub="Streaming Text" desc="글자가 실시간으로 이어지며 출력">
              <button
                type="button"
                onClick={() => setStreamLen(2)}
                className="w-full rounded-lg bg-[#171D18] px-2.5 py-2 text-left font-mono text-[10px] text-[#93C572] cursor-pointer"
              >
                {streamFull.slice(0, streamLen)}▌
              </button>
            </MiniCard>

            <MiniCard num="08" title="원형 진행률" sub="Progress Ring" desc="고리 모양 게이지로 퍼센트 표시">
              <button
                type="button"
                onClick={() => setRingPct((p) => (p >= 100 ? 25 : p + 25))}
                className="relative mx-auto flex h-12 w-12 items-center justify-center cursor-pointer"
              >
                <svg viewBox="0 0 36 36" className="h-12 w-12 -rotate-90">
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#EFEFD9" strokeWidth="4" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#23749E" strokeWidth="4" strokeDasharray={`${(ringPct / 100) * 88} 88`} />
                </svg>
                <span className="absolute font-mono text-[10px] font-extrabold">{ringPct}%</span>
              </button>
            </MiniCard>

            <MiniCard num="09" title="체크 그리기" sub="Checkmark Draw" desc="완료 순간 ✓ 선이 그려짐">
              <button
                type="button"
                onClick={() => setDrawDone((v) => !v)}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#EFEFD9] py-2 text-xs font-bold cursor-pointer"
              >
                <Check className={`h-4 w-4 ${drawDone ? 'text-[#457828] scale-110' : 'text-[#171D18]/20'} transition-transform`} />
                <span>{drawDone ? '완료됨' : '미완료'}</span>
              </button>
            </MiniCard>

            <MiniCard num="10" title="할 일 줄 긋기" sub="Strikethrough" desc="클릭 시 가운데 취소선이 그어짐">
              <button
                type="button"
                onClick={() => setStrikeDone((v) => !v)}
                className={`w-full rounded-lg bg-[#EFEFD9] py-2 text-xs font-bold cursor-pointer ${
                  strikeDone ? 'line-through text-[#4A544B]' : 'text-[#171D18]'
                }`}
              >
                디자인 시안 확인하기
              </button>
            </MiniCard>

            <MiniCard num="11" title="버튼 모핑" sub="Button Morph" desc="버튼 모양과 상태가 완료 배지로 변형">
              <button
                type="button"
                onClick={() => setMorphSent((v) => !v)}
                className={`w-full rounded-full py-2 text-xs font-bold transition-all cursor-pointer ${
                  morphSent ? 'bg-[#93C572] text-[#171D18]' : 'bg-[#171D18] text-[#F5F5DC]'
                }`}
              >
                {morphSent ? '✓ 전송 완료' : '보내기'}
              </button>
            </MiniCard>

            <MiniCard num="12" title="스탬프 도장" sub="Stamp Effect" desc="결재·인증 완료 도장이 쾅 찍힘">
              <button
                type="button"
                onClick={() => setStamped((v) => !v)}
                className={`mx-auto rounded-lg border-2 px-3 py-1 text-xs font-black transition-transform cursor-pointer ${
                  stamped ? 'border-[#457828] text-[#457828] -rotate-6 scale-105' : 'border-[#171D18]/20 text-[#4A544B]'
                }`}
              >
                {stamped ? '승인 완료' : '도장 찍기'}
              </button>
            </MiniCard>

            <MiniCard num="13" title="컨페티 축하" sub="Confetti Burst" desc="클릭 시 축포 꽃가루가 사방으로 팡 터짐">
              <div className="relative flex items-center justify-center">
                {[
                  { dx: -36, dy: -28, c: '#93C572', r: -25 },
                  { dx: 34, dy: -26, c: '#89CFF0', r: 30 },
                  { dx: -44, dy: 4, c: '#82C8E5', r: -45 },
                  { dx: 44, dy: 6, c: '#171D18', r: 45 },
                  { dx: -22, dy: -36, c: '#171D18', r: 15 },
                  { dx: 20, dy: -34, c: '#93C572', r: -18 },
                  { dx: -26, dy: 24, c: '#89CFF0', r: 22 },
                  { dx: 26, dy: 24, c: '#82C8E5', r: -30 },
                ].map((p, idx) => (
                  <span
                    key={`${confettiSeed}-${idx}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute h-2 w-1.5 rounded-xs transition-all duration-500"
                    style={{
                      backgroundColor: p.c,
                      opacity: confettiBursting ? 0 : 0,
                      transform: confettiBursting
                        ? `translate(${p.dx}px, ${p.dy}px) rotate(${p.r}deg) scale(1.15)`
                        : 'translate(0px, 0px) scale(0.3)',
                      ...(confettiBursting ? { opacity: 1 } : {}),
                    }}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setConfettiSeed((s) => s + 1);
                    setConfettiBursting(true);
                  }}
                  className="relative z-10 w-full rounded-xl bg-[#89CFF0] py-2 text-xs font-extrabold text-[#171D18] cursor-pointer active:scale-95"
                >
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5" /> 축하 폭죽 ({confettiSeed})
                  </span>
                </button>
              </div>
            </MiniCard>
          </div>

          {/* F. 평점 UI 5종 (모두 개별!) */}
          <h3 className="mt-8 text-sm font-extrabold text-[#171D18]">평점 UI (5종 개별)</h3>
          <div className="mt-3 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            <MiniCard num="01" title="별점 & 반 별점" sub="Star / Half-Star" desc="별을 다시 누르면 0.5점 단위 선택">
              <div className="flex items-center justify-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button key={s} type="button" onClick={() => setStars((cur) => (cur === s ? s - 0.5 : s))} className="cursor-pointer" aria-label={`${s}점`}>
                    <Star className={`h-4 w-4 ${s <= stars ? 'fill-[#93C572] text-[#171D18]' : s - 0.5 === stars ? 'fill-[#89CFF0] text-[#171D18]' : 'text-[#171D18]/20'}`} />
                  </button>
                ))}
                <span className="ml-1 font-mono text-xs font-extrabold">{stars.toFixed(1)}</span>
              </div>
            </MiniCard>

            <MiniCard num="02" title="평점 분포 요약 바" sub="Rating Summary Bars" desc="점수대별 비율을 막대로 요약">
              <div className="space-y-1 text-[9px]">
                {[
                  { s: 5, pct: 78 },
                  { s: 4, pct: 16 },
                  { s: 3, pct: 6 },
                ].map((r) => (
                  <button key={r.s} type="button" onClick={() => setBarFilter(r.s)} className="flex w-full items-center gap-1.5 cursor-pointer">
                    <span className="w-4 font-mono font-bold">{r.s}★</span>
                    <div className="h-2 flex-1 rounded-full bg-[#EFEFD9] overflow-hidden">
                      <div className={`h-full ${barFilter === r.s ? 'bg-[#171D18]' : 'bg-[#93C572]'}`} style={{ width: `${r.pct}%` }} />
                    </div>
                  </button>
                ))}
              </div>
            </MiniCard>

            <MiniCard num="03" title="NPS 추천 점수" sub="NPS 0–10 Scale" desc="0~10점 숫자로 추천 의향 측정">
              <div className="grid grid-cols-6 gap-1 font-mono text-[9px] font-bold">
                {[5, 6, 7, 8, 9, 10].map((n) => (
                  <button key={n} type="button" onClick={() => setNps(n)} className={`rounded py-1 cursor-pointer ${nps === n ? 'bg-[#171D18] text-[#93C572]' : 'bg-[#EFEFD9]'}`}>
                    {n}
                  </button>
                ))}
              </div>
            </MiniCard>

            <MiniCard num="04" title="이모지 반응 평가" sub="Emoji Rating" desc="표정 아이콘으로 만족도 즉각 응답">
              <div className="flex justify-around text-lg">
                {['😞', '😐', '😍'].map((em, i) => (
                  <button key={em} type="button" onClick={() => setEmojiRate(i)} className={`rounded-lg px-2 py-0.5 cursor-pointer ${emojiRate === i ? 'bg-[#89CFF0]/50 scale-110' : 'opacity-45'}`}>
                    {em}
                  </button>
                ))}
              </div>
            </MiniCard>

            <MiniCard num="05" title="좋아요 / 싫어요" sub="Thumbs Up / Down" desc="이진 평가 버튼으로 빠른 피드백">
              <div className="flex justify-center gap-3">
                <button type="button" onClick={() => setThumb('up')} className={`rounded-xl p-2 cursor-pointer ${thumb === 'up' ? 'bg-[#93C572]' : 'bg-[#EFEFD9]'}`} aria-label="도움됨">
                  <ThumbsUp className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => setThumb('down')} className={`rounded-xl p-2 cursor-pointer ${thumb === 'down' ? 'bg-rose-200' : 'bg-[#EFEFD9]'}`} aria-label="도움안됨">
                  <ThumbsDown className="h-4 w-4" />
                </button>
              </div>
            </MiniCard>
          </div>

          {/* G. 공유 아이콘 8종 (개별) */}
          <h3 className="mt-8 text-sm font-extrabold text-[#171D18]">공유 아이콘 8종 (클릭 가능 · {sharePicked})</h3>
          <div className="mt-3 grid grid-cols-4 gap-2.5 sm:grid-cols-8">
            {shareIcons.map(({ label, msg, Icon }, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setSharePicked(msg)}
                className={`rounded-2xl border p-3 flex flex-col items-center gap-1 text-center cursor-pointer transition-colors ${
                  sharePicked === msg
                    ? 'border-[#171D18] bg-[#171D18] text-[#93C572]'
                    : 'border-[#171D18]/12 bg-[#F5F5DC]/55 hover:bg-[#89CFF0]/35'
                }`}
              >
                <span className="font-mono text-[9px] opacity-70">0{idx + 1}</span>
                <Icon className="h-4 w-4" />
                <span className="text-[11px] font-bold">{label}</span>
              </button>
            ))}
          </div>

          {/* H. 지도 UI 4종 (모두 개별!) */}
          <h3 className="mt-8 text-sm font-extrabold text-[#171D18]">지도 UI (4종 개별)</h3>
          <div className="mt-3 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            <MiniCard num="01" title="내 위치 점 & 반경 원" sub="User Dot & Radius" desc="파란 점 주변 검색 반경 표시">
              <button type="button" onClick={() => setMapRadiusWide((v) => !v)} className="relative h-16 w-full rounded-lg bg-[#EFEFD9] flex items-center justify-center cursor-pointer">
                <div className={`rounded-full border border-[#23749E]/45 bg-[#89CFF0]/35 transition-all ${mapRadiusWide ? 'h-14 w-14' : 'h-9 w-9'}`} />
                <span className="absolute h-2.5 w-2.5 rounded-full bg-[#23749E] ring-4 ring-[#89CFF0]/70" />
              </button>
            </MiniCard>

            <MiniCard num="02" title="지도 클러스터" sub="Map Cluster" desc="모여 있는 핀을 숫자 원으로 묶어 표시">
              <button type="button" onClick={() => setClusterExpanded((v) => !v)} className="h-16 w-full rounded-lg bg-[#EFEFD9] flex items-center justify-center gap-2 cursor-pointer">
                {!clusterExpanded ? (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#171D18] font-mono text-xs font-extrabold text-[#93C572]">
                    12
                  </span>
                ) : (
                  <>
                    <span className="h-5 w-5 rounded-full bg-[#93C572] text-[9px] font-bold flex items-center justify-center">4</span>
                    <span className="h-5 w-5 rounded-full bg-[#89CFF0] text-[9px] font-bold flex items-center justify-center">8</span>
                  </>
                )}
              </button>
            </MiniCard>

            <MiniCard num="03" title="가격 마커 핀" sub="Price Pin" desc="지도 핀 안에 숙소·매장 가격 직접 표기">
              <div className="h-16 rounded-lg bg-[#EFEFD9] flex items-center justify-around px-1">
                {['₩68,000', '₩92,000'].map((p, i) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPinSelected(i)}
                    className={`inline-flex items-center gap-0.5 rounded-full border px-2 py-1 font-mono text-[9px] font-extrabold cursor-pointer ${
                      pinSelected === i ? 'border-[#171D18] bg-[#171D18] text-[#93C572]' : 'border-[#171D18]/25 bg-white'
                    }`}
                  >
                    <MapPin className="h-2.5 w-2.5" /> {p}
                  </button>
                ))}
              </div>
            </MiniCard>

            <MiniCard num="04" title="경로선 & 이 지역 재검색" sub="Route & Re-search" desc="이동 선 표시와 현 지도 재검색 버튼">
              <div className="relative h-16 rounded-lg bg-[#EFEFD9] p-1.5 flex flex-col justify-between items-center">
                <svg viewBox="0 0 120 28" className="w-full h-6">
                  <path d="M 10 22 Q 60 4 110 18" fill="none" stroke="#23749E" strokeWidth="2.2" strokeDasharray="4 3" />
                </svg>
                <button
                  type="button"
                  onClick={() => setMapResearched((v) => !v)}
                  className="rounded-full bg-white border border-[#171D18]/25 px-2.5 py-0.5 text-[9px] font-bold cursor-pointer"
                >
                  {mapResearched ? '✓ 이 지역 재검색됨' : '이 지역 재검색'}
                </button>
              </div>
            </MiniCard>
          </div>

          {/* I. 차트 & 다이어그램 9종 (모두 개별 카드로 한눈에!) */}
          <h3 className="mt-8 text-sm font-extrabold text-[#171D18]">차트 &amp; 다이어그램 (9종 개별)</h3>
          <div className="mt-3 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            <MiniCard num="01" title="막대 차트" sub="Bar Chart" desc="수치 크기를 세로 막대로 비교">
              <div className="space-y-1">
                <div className="flex items-end gap-1.5 h-11">
                  {[35, 65, 95, 50, 80].map((v, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setBarActive(i)}
                      className={`flex-1 rounded-t-xs cursor-pointer transition-colors ${
                        barActive === i ? 'bg-[#171D18]' : 'bg-[#89CFF0]'
                      }`}
                      style={{ height: `${v}%` }}
                      aria-label={`막대 ${i + 1}`}
                    />
                  ))}
                </div>
                <div className="text-center font-mono text-[9px] font-bold text-[#4A544B]">
                  {barActive + 1}번 막대: {[35, 65, 95, 50, 80][barActive]}건
                </div>
              </div>
            </MiniCard>

            <MiniCard num="02" title="누적 막대 차트" sub="Stacked Bar" desc="하나의 막대 안에 비율을 쌓아 표시">
              <button type="button" onClick={() => setStackedMode((m) => !m)} className="w-full space-y-1 cursor-pointer">
                <div className="flex items-end gap-1.5 h-11 w-full">
                  {[70, 90, 60, 85].map((v, i) => (
                    <div key={i} className="flex-1 flex flex-col justify-end h-full">
                      <div className="rounded-t-xs bg-[#93C572] transition-all" style={{ height: `${stackedMode ? v * 0.5 : v * 0.3}%` }} />
                      <div className="bg-[#23749E] transition-all" style={{ height: `${stackedMode ? v * 0.35 : v * 0.6}%` }} />
                    </div>
                  ))}
                </div>
                <div className="font-mono text-[9px] font-bold text-[#4A544B]">
                  {stackedMode ? '상단 50% · 하단 35%' : '상단 30% · 하단 60%'}
                </div>
              </button>
            </MiniCard>

            <MiniCard num="03" title="선 차트 & 스파크라인" sub="Line / Sparkline" desc="시간에 따른 추이 변화를 선으로 연결">
              <div className="space-y-1">
                <svg viewBox="0 0 100 38" className="h-10 w-full">
                  <polyline points="5,30 28,18 52,24 76,8 95,14" fill="none" stroke="#171D18" strokeWidth="2.4" strokeLinecap="round" />
                  {[
                    [5, 30],
                    [28, 18],
                    [52, 24],
                    [76, 8],
                    [95, 14],
                  ].map(([cx, cy], idx) => (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r={linePt === idx ? 4 : 2.5}
                      fill={linePt === idx ? '#93C572' : '#89CFF0'}
                      stroke="#171D18"
                      strokeWidth="1"
                      className="cursor-pointer"
                      onClick={() => setLinePt(idx)}
                    />
                  ))}
                </svg>
                <div className="text-center font-mono text-[9px] font-bold text-[#4A544B]">
                  {['1월: 120', '2월: 240', '3월: 185', '4월: 360', '5월: 310'][linePt]}
                </div>
              </div>
            </MiniCard>

            <MiniCard num="04" title="도넛 차트" sub="Donut Chart" desc="전체 대비 비중을 고리 형태로 표시">
              <button
                type="button"
                onClick={() => setDonutPct((p) => (p === 68 ? 42 : p === 42 ? 85 : 68))}
                className="relative mx-auto flex h-14 w-14 items-center justify-center cursor-pointer"
              >
                <svg viewBox="0 0 36 36" className="h-14 w-14">
                  <circle cx="18" cy="18" r="12" fill="none" stroke="#EFEFD9" strokeWidth="5" />
                  <circle cx="18" cy="18" r="12" fill="none" stroke="#93C572" strokeWidth="5" strokeDasharray={`${(donutPct / 100) * 75} 100`} transform="rotate(-90 18 18)" />
                </svg>
                <span className="absolute font-mono text-[10px] font-extrabold">{donutPct}%</span>
              </button>
            </MiniCard>

            <MiniCard num="05" title="게이지 차트" sub="Gauge Chart" desc="계기판 반원 형태로 달성률 표현">
              <button
                type="button"
                onClick={() => setGaugeVal((v) => (v === 75 ? 45 : v === 45 ? 92 : 75))}
                className="mx-auto flex flex-col items-center cursor-pointer"
              >
                <svg viewBox="0 0 60 36" className="h-11 w-20">
                  <path d="M 8 30 A 22 22 0 0 1 52 30" fill="none" stroke="#EFEFD9" strokeWidth="6" strokeLinecap="round" />
                  <path
                    d="M 8 30 A 22 22 0 0 1 52 30"
                    fill="none"
                    stroke="#23749E"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${(gaugeVal / 100) * 69} 69`}
                  />
                </svg>
                <span className="font-mono text-[10px] font-extrabold">
                  {gaugeVal}점 ({gaugeVal >= 85 ? '최상' : gaugeVal >= 60 ? '양호' : '보통'})
                </span>
              </button>
            </MiniCard>

            <MiniCard num="06" title="퍼널 차트" sub="Funnel Chart" desc="단계가 내려갈수록 줄어드는 전환율">
              <div className="space-y-1 flex flex-col items-center">
                {[
                  { w: '100%', c: '#171D18' },
                  { w: '72%', c: '#23749E' },
                  { w: '45%', c: '#93C572' },
                ].map((f, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setFunnelIdx(i)}
                    className={`h-3 rounded cursor-pointer transition-transform ${funnelIdx === i ? 'scale-105 ring-1 ring-[#171D18]' : ''}`}
                    style={{ width: f.w, backgroundColor: f.c }}
                    aria-label={`퍼널 ${i + 1}단계`}
                  />
                ))}
                <div className="font-mono text-[9px] font-bold text-[#4A544B]">
                  {['방문 100%', '장바구니 72%', '결제 45%'][funnelIdx]}
                </div>
              </div>
            </MiniCard>

            <MiniCard num="07" title="히트맵" sub="Heatmap" desc="값의 밀도를 색 농도 차이로 표현">
              <div className="space-y-1">
                <div className="grid grid-cols-5 gap-1 h-9">
                  {[0.2, 0.8, 0.4, 0.6, 1, 0.3, 0.5, 0.2, 0.9, 0.7].map((op, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setHeatPicked(i)}
                      className={`rounded-xs cursor-pointer ${heatPicked === i ? 'ring-2 ring-[#171D18]' : ''}`}
                      style={{ backgroundColor: `rgba(147, 197, 114, ${op})` }}
                      aria-label={`히트맵 셀 ${i + 1}`}
                    />
                  ))}
                </div>
                <div className="text-center font-mono text-[9px] font-bold text-[#4A544B]">
                  셀 #{heatPicked + 1} 밀도: {Math.round([0.2, 0.8, 0.4, 0.6, 1, 0.3, 0.5, 0.2, 0.9, 0.7][heatPicked] * 100)}%
                </div>
              </div>
            </MiniCard>

            <MiniCard num="08" title="플로차트" sub="Flowchart" desc="업무·로직의 순서와 분기를 화살표로 연결">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-1">
                  {['입력', '조건', '완료'].map((lbl, idx) => (
                    <React.Fragment key={lbl}>
                      {idx > 0 && <span className="text-[10px] font-bold text-[#4A544B]">→</span>}
                      <button
                        type="button"
                        onClick={() => setFlowStep(idx)}
                        className={`flex-1 rounded-lg py-1.5 text-[9px] font-extrabold cursor-pointer ${
                          flowStep === idx ? 'bg-[#171D18] text-[#93C572]' : 'bg-[#EFEFD9]'
                        }`}
                      >
                        {lbl}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <div className="text-center font-mono text-[9px] font-bold text-[#4A544B]">
                  {['1. 데이터 입력', '2. 조건 분기 검사', '3. 처리 완료'][flowStep]}
                </div>
              </div>
            </MiniCard>

            <MiniCard num="09" title="2×2 매트릭스" sub="2×2 Matrix" desc="두 축 기준으로 4개 사분면에 분류 배치">
              <div className="space-y-1">
                <div className="grid grid-cols-2 grid-rows-2 gap-1 h-10 text-[9px] font-bold">
                  {['긴급·중요', '중요', '긴급', '보류'].map((q, i) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setQuadIdx(i)}
                      className={`rounded cursor-pointer ${
                        quadIdx === i ? 'bg-[#171D18] text-[#93C572]' : 'bg-[#89CFF0]/35 text-[#171D18]'
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
                <div className="text-center font-mono text-[9px] font-bold text-[#4A544B]">
                  {['즉시 실행', '일정 계획', '위임 가능', '나중에 처리'][quadIdx]}
                </div>
              </div>
            </MiniCard>
          </div>
        </div>

        {/* ====================================================== */}
        {/* 04. 디자인 스타일 & 타이포그래피 */}
        {/* ====================================================== */}
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#171D18] sm:text-3xl">
            04. 디자인 스타일 &amp; 타이포그래피
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#4A544B]">
            9종 질감 스타일과 18종 글자 조형을 직접 클릭하며 표면 질감과 인상을 비교해보세요
          </p>

          {/* 9 Interactive UI Design Styles */}
          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            <button
              type="button"
              onClick={() => setFlatAlt((v) => !v)}
              className={`min-h-[132px] rounded-2xl p-4 text-left text-[#171D18] transition-colors cursor-pointer flex flex-col justify-between ${
                flatAlt ? 'bg-[#93C572]' : 'bg-[#89CFF0]'
              }`}
            >
              <div>
                <div className="text-xs font-extrabold">01. 플랫 디자인</div>
                <div className="font-mono text-[10px]">Flat Design</div>
              </div>
              <div className="rounded-lg bg-white/85 px-2.5 py-1.5 text-[11px] font-bold">
                그림자 없는 단색 면 (클릭 전환)
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMatElev((v) => !v)}
              className={`min-h-[132px] rounded-2xl bg-white p-4 text-left text-[#171D18] border border-[#171D18]/8 transition-all cursor-pointer flex flex-col justify-between ${
                matElev ? 'shadow-xl -translate-y-1' : 'shadow-xs translate-y-0'
              }`}
            >
              <div>
                <div className="text-xs font-extrabold">02. 머티리얼 디자인</div>
                <div className="font-mono text-[10px] text-[#4A544B]">Material Design</div>
              </div>
              <div className="rounded-lg bg-[#EFEFD9] px-2.5 py-1.5 text-[11px] font-bold">
                {matElev ? '층위 높이 z=8 (클릭)' : '층위 높이 z=1 (클릭)'}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setGlassBlur((v) => !v)}
              className="relative overflow-hidden min-h-[132px] rounded-2xl bg-[#89CFF0] p-2.5 text-left cursor-pointer"
            >
              <span aria-hidden="true" className="absolute -right-4 -bottom-4 h-20 w-20 rounded-full bg-[#93C572]" />
              <span aria-hidden="true" className="absolute left-3 top-3 h-10 w-10 rounded-xl bg-[#F5F5DC]" />
              <div
                className={`relative z-10 h-full rounded-xl border border-white/75 bg-white/45 p-3 flex flex-col justify-between transition-all ${
                  glassBlur ? 'backdrop-blur-md' : 'backdrop-blur-none bg-white/85'
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold">03. 글래스모피즘</div>
                  <div className="font-mono text-[10px]">Glassmorphism</div>
                </div>
                <p className="text-[11px] font-bold">{glassBlur ? '반투명 Blur ON' : '불투명 Blur OFF'}</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setNeuPressed((v) => !v)}
              className="min-h-[132px] rounded-2xl bg-[#E8EBD8] p-4 flex flex-col justify-between text-left cursor-pointer"
            >
              <div
                className="rounded-xl bg-[#E8EBD8] p-2.5 text-center text-xs font-extrabold transition-all"
                style={{
                  boxShadow: neuPressed
                    ? 'inset 4px 4px 8px #c8cbb8, inset -4px -4px 8px #ffffff'
                    : '4px 4px 8px #c8cbb8, -4px -4px 8px #ffffff',
                }}
              >
                {neuPressed ? '음각 눌림!' : '04. 뉴모피즘'}
              </div>
              <p className="text-[11px] font-bold text-[#4A544B]">클릭해 양각 ↔ 음각</p>
            </button>

            <button
              type="button"
              onClick={() => setClayBounce((v) => !v)}
              className="min-h-[132px] rounded-2xl bg-[#FCFBF4] border border-[#171D18]/10 p-4 flex flex-col justify-between text-left cursor-pointer"
            >
              <div
                className={`rounded-2xl bg-[#93C572] p-3 text-center text-xs font-extrabold text-[#171D18] transition-transform ${
                  clayBounce ? 'scale-95' : 'scale-100'
                }`}
                style={{
                  boxShadow:
                    'inset -3px -4px 6px rgba(0,0,0,0.16), inset 3px 4px 6px rgba(255,255,255,0.65), 0 6px 10px rgba(23,29,24,0.12)',
                }}
              >
                05. 클레이모피즘
              </div>
              <p className="text-[11px] font-bold text-[#4A544B]">폭신한 3D 점토 질감</p>
            </button>

            <button
              type="button"
              onClick={() => setSkeuoDeg((d) => (d + 45) % 360)}
              className="min-h-[132px] rounded-2xl border-2 border-[#171D18]/25 bg-[#F5F5DC] p-4 shadow-[inset_0_2px_0_#FFFFFF,inset_0_-3px_0_rgba(23,29,24,0.12)] flex flex-col justify-between text-left cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-extrabold">06. 스큐어모피즘</div>
                  <div className="font-mono text-[10px] text-[#4A544B]">Skeuomorphism</div>
                </div>
                <div className="h-8 w-8 rounded-full border-2 border-[#171D18]/35 bg-white shadow flex items-center justify-center">
                  <div
                    className="h-3 w-0.5 bg-[#171D18] origin-bottom transition-transform"
                    style={{ transform: `rotate(${skeuoDeg}deg)` }}
                  />
                </div>
              </div>
              <p className="text-[11px] font-bold">실물 다이얼 클릭 회전</p>
            </button>

            <button
              type="button"
              onClick={() => setBrutalDown((v) => !v)}
              className={`min-h-[132px] rounded-none border-2 border-[#171D18] bg-[#93C572] p-4 text-left transition-all cursor-pointer flex flex-col justify-between ${
                brutalDown ? 'translate-x-1 translate-y-1 shadow-none' : 'shadow-[5px_5px_0px_#171D18]'
              }`}
            >
              <div>
                <div className="text-xs font-extrabold">07. 네오 브루탈리즘</div>
                <div className="font-mono text-[10px]">Neo-Brutalism</div>
              </div>
              <p className="text-[11px] font-extrabold">두꺼운 선 + 각진 그림자</p>
            </button>

            <button
              type="button"
              onClick={() => setLiquidWave((v) => !v)}
              className="min-h-[132px] rounded-2xl border border-[#171D18]/12 bg-white p-4 text-left cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-extrabold">08. 리퀴드 글래스</div>
                <div className="font-mono text-[10px] text-[#4A544B]">Liquid Glass</div>
              </div>
              <div
                className={`h-9 rounded-full border-2 border-white shadow-[inset_0_2px_4px_rgba(255,255,255,0.9),0_4px_10px_rgba(23,29,24,0.1)] flex items-center justify-center text-[10px] font-bold transition-all ${
                  liquidWave ? 'bg-[#93C572] scale-105' : 'bg-[#89CFF0]'
                }`}
              >
                액체형 광택 유리
              </div>
            </button>

            <button
              type="button"
              onClick={() => setIcon3dSpin((v) => !v)}
              className="min-h-[132px] rounded-2xl border border-[#171D18]/12 bg-white p-4 flex flex-col justify-between text-left cursor-pointer"
            >
              <div>
                <div className="text-xs font-extrabold">09. 3D 아이콘</div>
                <div className="font-mono text-[10px] text-[#4A544B]">3D Tactile Icon</div>
              </div>
              <div className="flex items-center justify-center">
                <div
                  className={`h-11 w-11 rounded-xl bg-[#89CFF0] border-2 border-[#171D18] shadow-[0_6px_0_#171D18] flex items-center justify-center text-[#171D18] font-extrabold text-sm transition-transform duration-300 ${
                    icon3dSpin ? 'rotate-12 scale-110 bg-[#93C572]' : ''
                  }`}
                >
                  3D
                </div>
              </div>
            </button>
          </div>

          {/* Interactive Typography Style Specimens */}
          <h3 className="mt-10 text-sm font-extrabold text-[#171D18]">글자 스타일 견본 18종 (클릭해 강조 전환)</h3>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
            {typoSpecimens.map((sp, idx) => {
              const on = !!typoActive[idx];
              return (
                <button
                  key={sp.name}
                  type="button"
                  onClick={() => setTypoActive((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                  className={`rounded-xl border p-3 text-left transition-transform cursor-pointer ${
                    on ? 'scale-[1.03] ring-2 ring-[#93C572]' : ''
                  } ${sp.overflow ? 'overflow-hidden' : ''} ${
                    sp.bg
                      ? sp.bg
                      : sp.dark
                      ? 'border-[#171D18]/12 bg-[#171D18] text-[#F5F5DC]'
                      : 'border-[#171D18]/12 bg-white text-[#171D18]'
                  }`}
                >
                  <div
                    className={sp.cls}
                    style={{
                      ...(sp.stroke ? { WebkitTextStroke: '1px #171D18', color: on ? '#93C572' : 'transparent' } : {}),
                      ...(sp.neon ? { textShadow: on ? '0 0 14px #93C572' : '0 0 8px #89CFF0' } : {}),
                      ...(sp.emboss ? { textShadow: '1px 1px 1px #fff, -1px -1px 1px rgba(23,29,24,0.35)' } : {}),
                    }}
                  >
                    {sp.sample}
                  </div>
                  <div className={`mt-1 text-[10px] ${sp.dark ? 'text-[#89CFF0]' : 'text-[#4A544B]'}`}>
                    {sp.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Real Viewport Floating Toast Overlay */}
      {toastActive && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 w-72 overflow-hidden rounded-xl border border-[#171D18]/20 bg-[#171D18] text-[#F5F5DC] shadow-xl"
        >
          <div className="flex items-center justify-between px-4 py-3 text-xs font-bold">
            <span>✓ 저장되었습니다 (Toast #{toastCount})</span>
            <button
              type="button"
              onClick={() => setToastActive(false)}
              className="text-[#93C572] cursor-pointer"
              aria-label="토스트 닫기"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="h-1 w-full bg-white/15">
            <div className="h-full bg-[#93C572] animate-ui-shimmer w-full" />
          </div>
        </div>
      )}

      {/* Real Viewport Modal Dialog Overlay */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171D18]/55 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-[#171D18]/15 bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <span className="rounded bg-[#89CFF0]/45 px-2 py-0.5 text-[10px] font-extrabold text-[#171D18]">
                MODAL DIALOG
              </span>
              <button type="button" onClick={() => setShowModal(false)} className="cursor-pointer" aria-label="모달 닫기">
                <X className="h-4 w-4 text-[#4A544B]" />
              </button>
            </div>
            <h4 className="mt-3 text-lg font-extrabold text-[#171D18]">변경 사항을 저장할까요?</h4>
            <p className="mt-1 text-xs leading-relaxed text-[#4A544B]">
              모달은 뒤쪽 화면을 어둡게 막고 사용자의 확인·결정을 받을 때까지 집중을 유도합니다.
            </p>
            <div className="mt-5 flex justify-end gap-2 text-xs font-bold">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-xl bg-[#EFEFD9] px-4 py-2 text-[#171D18] cursor-pointer"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => {
                  setModalSaved(true);
                  setShowModal(false);
                }}
                className="rounded-xl bg-[#171D18] px-4 py-2 text-[#93C572] cursor-pointer"
              >
                저장 확인
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Real Viewport Bottom Sheet Overlay */}
      {showSheet && (
        <div
          onClick={() => setShowSheet(false)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#171D18]/45"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-t-3xl border-t border-[#171D18]/15 bg-white p-5 pb-8 shadow-2xl"
          >
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[#171D18]/20" />
            <div className="flex items-center justify-between">
              <h4 className="text-base font-extrabold text-[#171D18]">바텀 시트 메뉴 (Bottom Sheet)</h4>
              <button type="button" onClick={() => setShowSheet(false)} className="cursor-pointer" aria-label="시트 닫기">
                <X className="h-4 w-4 text-[#4A544B]" />
              </button>
            </div>
            <p className="mt-1 text-xs text-[#4A544B]">
              모바일에서 엄지손가락이 닿기 쉬운 하단에서 올라오는 선택 패널입니다.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-xs font-bold">
              {['링크 복사', '이미지 저장', '바로 공유'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setSheetPicked(opt);
                    setShowSheet(false);
                  }}
                  className={`rounded-xl border py-3 cursor-pointer transition-colors ${
                    sheetPicked === opt
                      ? 'border-[#171D18] bg-[#93C572] text-[#171D18]'
                      : 'border-[#171D18]/15 bg-[#F5F5DC] text-[#171D18]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
