import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Tile: React.FC<{
  num: string;
  ko: string;
  en: string;
  desc: string;
  children: React.ReactNode;
}> = ({ num, ko, en, desc, children }) => (
  <div className="flex flex-col justify-between rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/65 p-4 transition-colors hover:border-[#171D18]/35">
    <div>
      <div className="relative h-32 w-full overflow-hidden rounded-xl bg-white border border-[#171D18]/10 p-3 flex items-center justify-center">
        <span className="absolute left-2.5 top-2 z-10 font-mono text-[10px] font-bold text-[#4A544B] tabular-nums">
          {num}
        </span>
        {children}
      </div>
      <div className="mt-3">
        <div className="text-sm font-extrabold text-[#171D18]">{ko}</div>
        <div className="font-mono text-[11px] font-medium text-[#4A544B]">{en}</div>
        <p className="mt-1 text-xs leading-relaxed text-[#2F3830]">{desc}</p>
      </div>
    </div>
  </div>
);

export const LayoutNavSection: React.FC = () => {
  // 01. Layout states (24 individual cards)
  const [heroMode, setHeroMode] = useState<'full' | 'video' | 'search' | 'center'>('full');
  const [bentoFocus, setBentoFocus] = useState(0);
  const [splitRatio, setSplitRatio] = useState<'50' | '35' | '65'>('50');
  const [cardGridCols, setCardGridCols] = useState<3 | 2>(3);
  const [activeCardCell, setActiveCardCell] = useState<number>(0);
  const [sidebarTab, setSidebarTab] = useState<'홈' | '통계' | '설정'>('홈');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [magFlip, setMagFlip] = useState(false);
  const [dashSet, setDashSet] = useState(0);
  const [zStep, setZStep] = useState(3);
  const [fullBleedOn, setFullBleedOn] = useState(true);
  const [listActive, setListActive] = useState(0);
  const [sortAsc, setSortAsc] = useState(false);
  const [masonryAlt, setMasonryAlt] = useState(false);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [timelineIdx, setTimelineIdx] = useState(1);
  const [infCount, setInfCount] = useState(4);
  const [pageIdx, setPageIdx] = useState(1);
  const [padSize, setPadSize] = useState<6 | 14>(14);
  const [marSize, setMarSize] = useState<2 | 12>(12);
  const [gutterPx, setGutterPx] = useState<4 | 10 | 16>(10);
  const [containerNarrow, setContainerNarrow] = useState(true);
  const [lineRelaxed, setLineRelaxed] = useState(true);
  const [trackingWide, setTrackingWide] = useState(true);
  const [safeShow, setSafeShow] = useState(true);
  const [touchCount, setTouchCount] = useState(0);

  // 02. Navigation states (16 individual cards + 8 tabs + 9 icons)
  const [stickyScroll, setStickyScroll] = useState(0);
  const [hideHeaderHidden, setHideHeaderHidden] = useState(false);
  const lastHideScrollRef = useRef(0);
  const hideScrollBoxRef = useRef<HTMLDivElement>(null);
  const [progPct, setProgPct] = useState(45);
  const [megaTab, setMegaTab] = useState<'제품' | '솔루션' | null>('제품');
  const [dropOpen, setDropOpen] = useState(true);
  const [dropChoice, setDropChoice] = useState('최신순');
  const [fullMenuOpen, setFullMenuOpen] = useState(false);
  const [crumbIdx, setCrumbIdx] = useState(2);
  const [scrollSpyIdx, setScrollSpyIdx] = useState(1);
  const [overlayOpen, setOverlayOpen] = useState(true);
  const [pushOpen, setPushOpen] = useState(true);
  const [revealOpen, setRevealOpen] = useState(true);
  const [railOpen, setRailOpen] = useState(false);
  const [accOpen, setAccOpen] = useState(true);
  const [floatSideOn, setFloatSideOn] = useState(true);
  const [bottomTabMode, setBottomTabMode] = useState<'center' | 'curved' | 'floating'>('center');
  const [bottomActive, setBottomActive] = useState(0);
  const [fabOpen, setFabOpen] = useState(false);

  // 8 Tab shapes
  const [tabUnderline, setTabUnderline] = useState(0);
  const [tabPill, setTabPill] = useState(0);
  const [tabSeg, setTabSeg] = useState(0);
  const [tabScrollIdx, setTabScrollIdx] = useState(0);
  const [tabFixedIdx, setTabFixedIdx] = useState(0);
  const [tabBadgeIdx, setTabBadgeIdx] = useState(0);
  const [tabChip, setTabChip] = useState<number[]>([0, 2]);
  const [tabVert, setTabVert] = useState(0);

  // 9 Menu icons interactive popup
  const [selectedIconIdx, setSelectedIconIdx] = useState<number | null>(1);

  const layoutItems = [
    {
      num: '01',
      ko: '히어로 섹션',
      en: 'Hero Section',
      desc: '첫 화면 최상단 핵심 영역 (풀·영상·검색·중앙 전환)',
      node: (
        <div className="w-full h-full flex flex-col justify-between pt-4">
          <div className="flex justify-end gap-1">
            {(['full', 'video', 'search', 'center'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setHeroMode(m)}
                className={`rounded px-1.5 py-0.5 text-[8px] font-bold cursor-pointer ${
                  heroMode === m ? 'bg-[#171D18] text-[#F5F5DC]' : 'bg-[#EFEFD9] text-[#4A544B]'
                }`}
              >
                {m === 'full' ? '풀' : m === 'video' ? '영상' : m === 'search' ? '검색' : '중앙'}
              </button>
            ))}
          </div>
          <div className="relative overflow-hidden rounded-lg bg-[#89CFF0]/50 p-2.5 text-center">
            {heroMode === 'video' && (
              <div className="animate-ui-shimmer absolute inset-0 bg-[#93C572]/35" />
            )}
            <div className="relative text-[10px] font-extrabold text-[#171D18]">
              {heroMode === 'search'
                ? '🔍 무엇을 찾고 계신가요?'
                : heroMode === 'video'
                ? '▶ 영상 배경 히어로'
                : heroMode === 'center'
                ? '가운데 정렬 헤드라인'
                : '풀스크린 첫 화면 영역'}
            </div>
            <div className="relative mt-1 inline-block rounded bg-[#171D18] px-2.5 py-0.5 text-[9px] font-bold text-[#F5F5DC]">
              시작하기
            </div>
          </div>
        </div>
      ),
    },
    {
      num: '02',
      ko: '벤토 그리드',
      en: 'Bento Grid',
      desc: '도시락 통처럼 크기가 다른 사각형 칸을 격자로 맞춤',
      node: (
        <div className="grid grid-cols-4 grid-rows-2 gap-1.5 w-full h-full pt-4">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setBentoFocus(idx)}
              className={`rounded-lg border border-[#171D18]/15 p-1.5 text-[9px] font-bold cursor-pointer transition-all flex flex-col justify-between text-left ${
                bentoFocus === idx
                  ? 'col-span-2 row-span-2 bg-[#93C572]/60'
                  : 'col-span-2 row-span-1 bg-[#89CFF0]/45'
              }`}
            >
              <span>{bentoFocus === idx ? '메인 2×2' : '서브 2×1'}</span>
              {bentoFocus === idx && <span className="h-2 w-8 rounded-full bg-[#171D18]/25" />}
            </button>
          ))}
        </div>
      ),
    },
    {
      num: '03',
      ko: '스플릿 스크린',
      en: 'Split Screen',
      desc: '클릭해 좌우 분할 비율(50:50 / 35:65 / 65:35) 전환',
      node: (
        <button
          type="button"
          onClick={() => setSplitRatio((r) => (r === '50' ? '35' : r === '35' ? '65' : '50'))}
          className="flex gap-1.5 w-full h-full pt-4 cursor-pointer"
        >
          <div
            className="rounded-lg bg-[#171D18] text-[#F5F5DC] p-2 text-[9px] font-bold flex flex-col justify-between transition-all text-left"
            style={{ width: `${splitRatio}%` }}
          >
            <span>좌측 텍스트</span>
            <span className="font-mono text-[#93C572]">{splitRatio}%</span>
          </div>
          <div className="flex-1 rounded-lg bg-[#93C572] text-[#171D18] p-2 text-[9px] font-bold flex flex-col justify-between text-right">
            <span>우측 이미지</span>
            <span className="font-mono">{100 - Number(splitRatio)}%</span>
          </div>
        </button>
      ),
    },
    {
      num: '04',
      ko: '카드 그리드',
      en: 'Card Grid',
      desc: '동일한 규격의 카드를 바둑판처럼 나열 (3열↔2열)',
      node: (
        <div className="w-full h-full pt-4 flex flex-col justify-between">
          <div className="flex justify-end">
            <button type="button" onClick={() => setCardGridCols((c) => (c === 3 ? 2 : 3))} className="text-[9px] font-bold text-[#23749E] underline cursor-pointer">
              {cardGridCols === 3 ? '2열로 보기' : '3열로 보기'}
            </button>
          </div>
          <div className={`grid gap-1.5 flex-1 mt-1 ${cardGridCols === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
            {[0, 1, 2, 3, 4, 5].slice(0, cardGridCols === 3 ? 6 : 4).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setActiveCardCell(n)}
                className={`rounded-md border text-[9px] font-bold cursor-pointer transition-colors ${
                  activeCardCell === n ? 'border-[#171D18] bg-[#93C572]/60' : 'border-[#171D18]/12 bg-[#EFEFD9]'
                }`}
              >
                카드 {n + 1}
              </button>
            ))}
          </div>
        </div>
      ),
    },
    {
      num: '05',
      ko: '사이드바 레이아웃',
      en: 'Sidebar Layout',
      desc: '좌측 고정 메뉴와 우측 콘텐츠 영역으로 나뉜 구조',
      node: (
        <div className="flex gap-1.5 w-full h-full pt-4">
          <div className={`rounded-lg bg-[#171D18] p-1.5 flex flex-col justify-between transition-all ${sidebarOpen ? 'w-16' : 'w-7 items-center'}`}>
            <button type="button" onClick={() => setSidebarOpen((o) => !o)} className="text-[8px] font-bold text-[#93C572] cursor-pointer text-left">
              {sidebarOpen ? '☰ 접기' : '☰'}
            </button>
            {sidebarOpen && (
              <div className="space-y-0.5 text-[8px]">
                {(['홈', '통계', '설정'] as const).map((t) => (
                  <button key={t} type="button" onClick={() => setSidebarTab(t)} className={`block w-full rounded px-1 py-0.5 text-left cursor-pointer ${sidebarTab === t ? 'bg-[#93C572] text-[#171D18] font-bold' : 'text-white/75'}`}>
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex-1 rounded-lg bg-[#EFEFD9]/70 border border-[#171D18]/10 p-2 text-[10px] font-bold flex items-center justify-center">
            {sidebarTab} 화면 영역
          </div>
        </div>
      ),
    },
    {
      num: '06',
      ko: '매거진 / 에디토리얼',
      en: 'Magazine Layout',
      desc: '잡지처럼 사진과 텍스트를 비대칭·감각적으로 배치',
      node: (
        <button
          type="button"
          onClick={() => setMagFlip((v) => !v)}
          className="grid grid-cols-12 gap-2 w-full h-full pt-4 cursor-pointer text-left"
        >
          <div className={`col-span-5 rounded-lg bg-[#82C8E5] p-1.5 flex items-end text-[8px] font-bold ${magFlip ? 'order-2' : 'order-1'}`}>
            화보 사진
          </div>
          <div className={`col-span-7 flex flex-col justify-center space-y-1 ${magFlip ? 'order-1' : 'order-2'}`}>
            <div className="font-serif text-sm font-bold leading-none">Editorial</div>
            <div className="text-[8px] leading-snug text-[#4A544B]">
              여백과 큰 제목의 비대칭 균형
            </div>
          </div>
        </button>
      ),
    },
    {
      num: '07',
      ko: '대시보드',
      en: 'Dashboard',
      desc: '차트, KPI 카드, 목록을 한 화면에 집약한 관리자형 배치',
      node: (
        <button
          type="button"
          onClick={() => setDashSet((s) => (s + 1) % 3)}
          className="w-full h-full pt-4 space-y-1.5 cursor-pointer text-left"
        >
          <div className="grid grid-cols-3 gap-1">
            <div className="rounded bg-[#EFEFD9] p-1 text-[8px] font-mono font-bold">{['3.2K', '12K', '48K'][dashSet]}</div>
            <div className="rounded bg-[#89CFF0]/40 p-1 text-[8px] font-mono font-bold">{['3.1%', '4.8%', '6.2%'][dashSet]}</div>
            <div className="rounded bg-[#93C572]/45 p-1 text-[8px] font-bold text-center">{['일간', '주간', '월간'][dashSet]}</div>
          </div>
          <div className="h-10 rounded bg-[#EFEFD9]/60 flex items-end gap-1 p-1.5">
            {([
              [35, 55, 45, 75, 60],
              [40, 75, 55, 95, 65],
              [80, 45, 90, 60, 100],
            ][dashSet]).map((h, i) => (
              <div key={i} className="flex-1 rounded-t-xs bg-[#171D18] transition-all" style={{ height: `${h}%` }} />
            ))}
          </div>
        </button>
      ),
    },
    {
      num: '08',
      ko: 'Z-패턴',
      en: 'Z-Pattern',
      desc: '시선이 Z자 모양(로고→메뉴→설명→CTA)으로 흐르는 배치',
      node: (
        <button
          type="button"
          onClick={() => setZStep((s) => (s + 1) % 4)}
          className="relative w-full h-full pt-4 flex flex-col justify-between cursor-pointer"
        >
          <svg viewBox="0 0 120 55" className="absolute inset-0 h-full w-full pointer-events-none">
            <path d="M 22 22 L 98 22 L 22 46 L 98 46" fill="none" stroke="#23749E" strokeWidth="2" strokeDasharray="4 2" />
          </svg>
          <div className="flex justify-between text-[9px] font-bold relative z-10">
            <span className={`px-1.5 py-0.5 rounded ${zStep === 0 ? 'bg-[#93C572]' : 'bg-[#EFEFD9]'}`}>① 로고</span>
            <span className={`px-1.5 py-0.5 rounded ${zStep === 1 ? 'bg-[#93C572]' : 'bg-[#EFEFD9]'}`}>② 메뉴</span>
          </div>
          <div className="flex justify-between text-[9px] font-bold relative z-10">
            <span className={`px-1.5 py-0.5 rounded ${zStep === 2 ? 'bg-[#93C572]' : 'bg-[#EFEFD9]'}`}>③ 설명</span>
            <span className={`px-1.5 py-0.5 rounded ${zStep === 3 ? 'bg-[#171D18] text-[#93C572]' : 'bg-[#89CFF0]/45'}`}>④ CTA</span>
          </div>
        </button>
      ),
    },
    {
      num: '09',
      ko: '풀블리드',
      en: 'Full Bleed',
      desc: '여백 없이 화면 끝까지 꽉 차게 채우는 배치',
      node: (
        <button
          type="button"
          onClick={() => setFullBleedOn((v) => !v)}
          className={`py-4 text-center text-[10px] font-bold transition-all cursor-pointer ${
            fullBleedOn
              ? 'w-[calc(100%+24px)] -mx-3 bg-[#171D18] text-[#89CFF0]'
              : 'w-4/5 mx-auto rounded-lg bg-[#EFEFD9] text-[#171D18]'
          }`}
        >
          {fullBleedOn ? '좌우 여백 0 · Full Bleed' : '여백 있는 박스 컨테이너'}
        </button>
      ),
    },
    {
      num: '10',
      ko: '리스트',
      en: 'List',
      desc: '클릭해 한 줄씩 세로로 나열하는 목록 형태 확인',
      node: (
        <div className="w-full pt-4 space-y-1 text-[9px]">
          {['디자인 시스템 가이드', '타이포그래피 원칙', '모션 이징 가이드'].map((item, idx) => (
            <button
              key={item}
              type="button"
              onClick={() => setListActive(idx)}
              className={`flex w-full items-center justify-between rounded px-2 py-1 font-bold cursor-pointer ${
                listActive === idx ? 'bg-[#93C572]/60 text-[#171D18]' : 'bg-[#EFEFD9]/70 text-[#4A544B]'
              }`}
            >
              <span>{item}</span>
              <span>›</span>
            </button>
          ))}
        </div>
      ),
    },
    {
      num: '11',
      ko: '테이블',
      en: 'Table',
      desc: '행과 열의 표 형태 (클릭해 값 오름/내림차순 정렬)',
      node: (
        <div className="w-full h-full pt-4 flex flex-col justify-between text-[9px]">
          <div className="flex justify-end">
            <button type="button" onClick={() => setSortAsc((s) => !s)} className="font-bold text-[#23749E] cursor-pointer">
              점수 정렬 {sortAsc ? '↑' : '↓'}
            </button>
          </div>
          <div className="rounded border border-[#171D18]/15 overflow-hidden">
            <div className="grid grid-cols-3 bg-[#EFEFD9] px-2 py-1 font-bold">
              <span>항목</span><span>유형</span><span className="text-right">점수</span>
            </div>
            {(sortAsc ? [['A안', 120], ['B안', 240]] : [['B안', 240], ['A안', 120]]).map(([n, v]) => (
              <div key={String(n)} className="grid grid-cols-3 px-2 py-1 border-t border-[#171D18]/10 bg-white">
                <span>{n}</span><span>표 행</span><span className="text-right font-mono font-bold">{v}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      num: '12',
      ko: '메이슨리',
      en: 'Masonry',
      desc: '높이가 제각각인 이미지를 벽돌처럼 빈틈없이 쌓는 배치',
      node: (
        <button
          type="button"
          onClick={() => setMasonryAlt((v) => !v)}
          className="grid grid-cols-3 gap-1.5 w-full h-full pt-4 cursor-pointer"
        >
          <div className="flex flex-col gap-1">
            <div className={`${masonryAlt ? 'h-6' : 'h-12'} rounded bg-[#89CFF0]/50 transition-all`} />
            <div className="flex-1 rounded bg-[#EFEFD9]" />
          </div>
          <div className="flex flex-col gap-1">
            <div className={`${masonryAlt ? 'h-14' : 'h-6'} rounded bg-[#93C572]/50 transition-all`} />
            <div className="flex-1 rounded bg-[#82C8E5]/40" />
          </div>
          <div className="flex flex-col gap-1">
            <div className={`${masonryAlt ? 'h-8' : 'h-10'} rounded bg-[#EFEFD9] transition-all`} />
            <div className="flex-1 rounded bg-[#93C572]/35" />
          </div>
        </button>
      ),
    },
    {
      num: '13',
      ko: '캐러셀 / 슬라이드 배너',
      en: 'Carousel',
      desc: '좌우로 한 장씩 넘겨보는 슬라이드 배너',
      node: (
        <div className="w-full h-full pt-4 flex flex-col justify-between">
          <div className="flex items-center gap-1 flex-1">
            <button type="button" onClick={() => setCarouselIdx((i) => (i + 2) % 3)} className="rounded bg-[#EFEFD9] p-1 cursor-pointer" aria-label="이전">
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <div className="flex-1 h-full overflow-hidden rounded-lg border border-[#171D18]/10">
              <div className="flex h-full transition-transform duration-300" style={{ transform: `translateX(-${carouselIdx * 100}%)` }}>
                {['배너 01', '배너 02', '배너 03'].map((b, i) => (
                  <div key={b} className={`w-full shrink-0 flex items-center justify-center text-[10px] font-extrabold ${i === 0 ? 'bg-[#89CFF0]/45' : i === 1 ? 'bg-[#93C572]/45' : 'bg-[#EFEFD9]'}`}>
                    {b}
                  </div>
                ))}
              </div>
            </div>
            <button type="button" onClick={() => setCarouselIdx((i) => (i + 1) % 3)} className="rounded bg-[#EFEFD9] p-1 cursor-pointer" aria-label="다음">
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-1 flex justify-center gap-1">
            {[0, 1, 2].map((i) => (
              <button key={i} type="button" onClick={() => setCarouselIdx(i)} className={`h-1.5 rounded-full transition-all cursor-pointer ${carouselIdx === i ? 'w-4 bg-[#171D18]' : 'w-1.5 bg-[#171D18]/25'}`} aria-label={`슬라이드 ${i + 1}`} />
            ))}
          </div>
        </div>
      ),
    },
    {
      num: '14',
      ko: '타임라인',
      en: 'Timeline',
      desc: '시간순 흐름을 선으로 연결해 보여주는 배치',
      node: (
        <div className="w-full pt-4 space-y-1.5 text-[9px] pl-1">
          {['09:00 기획 완료', '14:00 디자인 시안', '18:00 최종 배포'].map((t, i) => (
            <button key={t} type="button" onClick={() => setTimelineIdx(i)} className="flex items-center gap-2 w-full text-left cursor-pointer">
              <span className={`h-2.5 w-2.5 rounded-full transition-colors ${i <= timelineIdx ? 'bg-[#93C572] ring-2 ring-[#93C572]/35' : 'bg-[#EFEFD9]'}`} />
              <span className={i === timelineIdx ? 'font-extrabold text-[#171D18]' : 'text-[#4A544B]'}>{t}</span>
            </button>
          ))}
        </div>
      ),
    },
    {
      num: '15',
      ko: '무한 스크롤',
      en: 'Infinite Scroll',
      desc: '스크롤하거나 버튼을 누르면 끝없이 목록이 이어짐',
      node: (
        <div className="w-full h-full pt-4 flex flex-col justify-between">
          <div
            onScroll={(e) => {
              const el = e.currentTarget;
              if (el.scrollTop + el.clientHeight >= el.scrollHeight - 4 && infCount < 20) {
                setInfCount((c) => c + 2);
              }
            }}
            className="h-14 overflow-y-auto space-y-1 pr-1 text-[9px]"
          >
            {Array.from({ length: infCount }).map((_, i) => (
              <div key={i} className="rounded bg-[#EFEFD9] px-2 py-0.5 font-semibold">콘텐츠 아이템 #{i + 1}</div>
            ))}
          </div>
          <button type="button" onClick={() => setInfCount((c) => c + 2)} className="text-[9px] font-bold text-[#23749E] underline cursor-pointer">
            + 더 불러오기 ({infCount}개)
          </button>
        </div>
      ),
    },
    {
      num: '16',
      ko: '페이지네이션',
      en: 'Pagination',
      desc: '페이지 번호를 클릭해 해당 구간의 목록으로 이동',
      node: (
        <div className="w-full pt-4 flex flex-col items-center justify-center gap-2">
          <div className="rounded bg-[#EFEFD9] px-3 py-1 text-[10px] font-bold">
            {pageIdx}페이지 ({(pageIdx - 1) * 10 + 1}~{pageIdx * 10}번)
          </div>
          <div className="flex items-center gap-1 font-mono text-[10px] font-bold">
            {[1, 2, 3, 4].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPageIdx(p)}
                className={`h-6 w-6 rounded cursor-pointer ${
                  pageIdx === p ? 'bg-[#171D18] text-[#F5F5DC]' : 'bg-[#EFEFD9] text-[#171D18]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      ),
    },
    {
      num: '17',
      ko: '패딩',
      en: 'Padding',
      desc: '박스 테두리 안쪽의 내부 여백 (클릭해 여백 크기 조절)',
      node: (
        <button
          type="button"
          onClick={() => setPadSize((s) => (s === 14 ? 6 : 14))}
          className="w-full pt-4 cursor-pointer"
        >
          <div
            className="rounded-lg bg-[#93C572]/60 border border-[#171D18]/25 transition-all"
            style={{ padding: `${padSize}px` }}
          >
            <div className="rounded bg-white py-1.5 text-center text-[9px] font-extrabold">
              안쪽 여백 {padSize}px
            </div>
          </div>
        </button>
      ),
    },
    {
      num: '18',
      ko: '마진',
      en: 'Margin',
      desc: '박스 테두리 바깥쪽의 외부 여백 (클릭해 간격 조절)',
      node: (
        <button
          type="button"
          onClick={() => setMarSize((s) => (s === 12 ? 2 : 12))}
          className="w-full pt-4 cursor-pointer"
        >
          <div className="rounded-lg border border-dashed border-[#23749E] bg-[#89CFF0]/35 p-1">
            <div
              className="rounded bg-[#171D18] py-2 text-center text-[9px] font-extrabold text-[#F5F5DC] transition-all"
              style={{ margin: `${marSize}px` }}
            >
              바깥 여백 {marSize}px
            </div>
          </div>
        </button>
      ),
    },
    {
      num: '19',
      ko: '거터',
      en: 'Gutter',
      desc: '그리드 열(Column) 사이의 간격 (4px / 10px / 16px)',
      node: (
        <button
          type="button"
          onClick={() => setGutterPx((g) => (g === 4 ? 10 : g === 10 ? 16 : 4))}
          className="grid grid-cols-4 w-full h-full pt-4 cursor-pointer transition-all"
          style={{ gap: `${gutterPx}px` }}
        >
          {[1, 2, 3, 4].map((c) => (
            <div key={c} className="rounded bg-[#82C8E5]/55 flex items-center justify-center text-[9px] font-mono font-bold">
              {gutterPx}px
            </div>
          ))}
        </button>
      ),
    },
    {
      num: '20',
      ko: '컨테이너 폭',
      en: 'Container Width',
      desc: '본문 최대 가로 폭 제한 (좁은 읽기 폭 ↔ 넓은 전체 폭)',
      node: (
        <button
          type="button"
          onClick={() => setContainerNarrow((v) => !v)}
          className="w-full pt-4 cursor-pointer flex justify-center"
        >
          <div
            className={`rounded-lg bg-[#93C572]/55 border border-[#171D18]/20 py-3 text-center text-[9px] font-extrabold transition-all ${
              containerNarrow ? 'w-3/5' : 'w-full'
            }`}
          >
            {containerNarrow ? 'max-w: 720px (좁음)' : 'max-w: 1200px (넓음)'}
          </div>
        </button>
      ),
    },
    {
      num: '21',
      ko: '줄 간격',
      en: 'Line-height',
      desc: '클릭해 촘촘한 글줄(1.15) ↔ 여유 있는 글줄(1.8) 비교',
      node: (
        <button type="button" onClick={() => setLineRelaxed((v) => !v)} className="w-full pt-4 text-left cursor-pointer">
          <div className="text-[9px] font-mono font-bold text-[#23749E]">
            line-height: {lineRelaxed ? '1.8' : '1.15'}
          </div>
          <div className={`mt-1 text-[10px] text-[#171D18] transition-all ${lineRelaxed ? 'leading-[1.8]' : 'leading-[1.15]'}`}>
            줄 사이 높이가 여유로우면 긴 글도 한결 편안하게 읽힙니다.
          </div>
        </button>
      ),
    },
    {
      num: '22',
      ko: '자간',
      en: 'Letter-spacing',
      desc: '클릭해 글자 사이 간격(-0.04em ↔ +0.22em) 비교',
      node: (
        <button type="button" onClick={() => setTrackingWide((v) => !v)} className="w-full pt-4 text-center cursor-pointer space-y-1">
          <div className={`text-sm font-extrabold transition-all ${trackingWide ? 'tracking-[0.22em]' : 'tracking-[-0.04em]'}`}>
            DESIGN UI
          </div>
          <div className="font-mono text-[9px] text-[#4A544B]">
            tracking: {trackingWide ? '+0.22em' : '-0.04em'}
          </div>
        </button>
      ),
    },
    {
      num: '23',
      ko: '세이프 에어리어',
      en: 'Safe Area',
      desc: '노치·하단 홈바를 피한 안전 영역 안쪽에 콘텐츠 배치',
      node: (
        <button
          type="button"
          onClick={() => setSafeShow((v) => !v)}
          className="relative w-full h-full pt-4 flex items-center justify-center cursor-pointer"
        >
          <div className="relative h-16 w-28 rounded-xl border-2 border-[#171D18] bg-[#EFEFD9] p-2 flex flex-col justify-between">
            <div className="mx-auto h-1.5 w-8 rounded-full bg-[#171D18]" />
            <div className={`rounded border border-dashed border-[#23749E] py-1 text-center text-[8px] font-bold ${safeShow ? 'bg-[#93C572]/60' : 'bg-white'}`}>
              {safeShow ? '안전 영역 보호됨' : '노치 침범 위험'}
            </div>
            <div className="mx-auto h-1 w-10 rounded-full bg-[#171D18]/40" />
          </div>
        </button>
      ),
    },
    {
      num: '24',
      ko: '터치 영역',
      en: 'Touch Target',
      desc: '손가락으로 정확히 누르기 편한 최소 크기(44×44px)',
      node: (
        <div className="flex items-center justify-between w-full pt-4 px-2">
          <span className="text-[10px] font-bold text-[#4A544B]">
            {touchCount > 0 ? `${touchCount}회 터치됨!` : '최소 44px 권장'}
          </span>
          <button
            type="button"
            onClick={() => setTouchCount((c) => c + 1)}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#93C572] text-[10px] font-extrabold border-2 border-[#171D18] active:scale-90 transition-transform cursor-pointer"
          >
            44px
          </button>
        </div>
      ),
    },
  ];

  const menuIcons = [
    { name: '햄버거 (Hamburger)', sym: '≡', popup: '전체 사이드 메뉴 열림', svg: <path d="M4 7h16M4 12h16M4 17h16" strokeWidth="2.2" strokeLinecap="round" /> },
    { name: '케밥 (Kebab)', sym: '⋮', popup: '카드 옵션: 수정 · 삭제', svg: <><circle cx="12" cy="6" r="1.8" fill="currentColor" /><circle cx="12" cy="12" r="1.8" fill="currentColor" /><circle cx="12" cy="18" r="1.8" fill="currentColor" /></> },
    { name: '미트볼 (Meatball)', sym: '⋯', popup: '더보기: 공유 · 신고', svg: <><circle cx="6" cy="12" r="1.8" fill="currentColor" /><circle cx="12" cy="12" r="1.8" fill="currentColor" /><circle cx="18" cy="12" r="1.8" fill="currentColor" /></> },
    { name: '와플 (Waffle)', sym: '⠿', popup: '9개 앱 런처 열림', svg: <>{[7, 12, 17].map((y) => [7, 12, 17].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.4" fill="currentColor" />))}</> },
    { name: '벤토 (Bento 3×3)', sym: '3×3', popup: '그리드 위젯 메뉴 열림', svg: <>{[5, 10.25, 15.5].map((y) => [5, 10.25, 15.5].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="3.4" height="3.4" rx="0.6" fill="currentColor" />))}</> },
    { name: '도너 (Döner)', sym: '길이 다름', popup: '정렬 · 필터 드롭다운', svg: <path d="M4 7h16M7 12h10M10 17h4" strokeWidth="2.2" strokeLinecap="round" /> },
    { name: '베지 버거 (Veggie)', sym: '=', popup: '심플 2줄 메뉴 열림', svg: <path d="M4 9.5h16M4 14.5h16" strokeWidth="2.4" strokeLinecap="round" /> },
    { name: '계단형 (Stairs)', sym: 'Stairs', popup: '계층 카테고리 열림', svg: <path d="M4 7h16M4 12h11M4 17h6" strokeWidth="2.2" strokeLinecap="round" /> },
    { name: '슬라이더 (Sliders)', sym: '조절선', popup: '상세 필터 패널 열림', svg: <><path d="M4 8h16M4 16h16" strokeWidth="2" strokeLinecap="round" /><circle cx="9" cy="8" r="2.4" fill="#93C572" stroke="currentColor" strokeWidth="1.6" /><circle cx="15" cy="16" r="2.4" fill="#89CFF0" stroke="currentColor" strokeWidth="1.6" /></> },
  ];

  return (
    <section id="layout-nav" className="border-b border-[#171D18]/10 bg-white py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-16">
        {/* 1. 레이아웃 & 공간 배치 (24개 개별 전시) */}
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#171D18] sm:text-3xl">
            01. 레이아웃 &amp; 공간 배치
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#4A544B]">
            24가지 화면 배치·목록·여백 규격을 하나씩 직접 클릭해 확인하세요
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {layoutItems.map((it) => (
              <Tile key={it.num} num={it.num} ko={it.ko} en={it.en} desc={it.desc}>
                {it.node}
              </Tile>
            ))}
          </div>
        </div>

        {/* 2. 내비게이션 & 메뉴 (16개 개별 전시 + 탭 8종 + 아이콘 9종) */}
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#171D18] sm:text-3xl">
            02. 내비게이션 &amp; 메뉴
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#4A544B]">
            헤더 3종, 메뉴 5종, 드로어·사이드바 6종, 하단바·FAB, 탭 8종, 메뉴 아이콘 9종을 각각 직접 조작해보세요
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Tile num="01" ko="고정 헤더" en="Sticky Header" desc="스크롤해도 상단에 계속 붙어 있는 헤더">
              <div
                onScroll={(e) => setStickyScroll(e.currentTarget.scrollTop)}
                className="w-full h-18 mt-4 overflow-y-auto rounded border border-[#171D18]/12 text-[9px]"
              >
                <div className="sticky top-0 bg-[#171D18] px-2 py-1 font-bold text-[#93C572]">
                  고정 헤더 (scroll: {Math.round(stickyScroll)}px)
                </div>
                <div className="p-1.5 text-[#4A544B]">아래로 스크롤 줄 1</div>
                <div className="p-1.5 text-[#4A544B]">아래로 스크롤 줄 2</div>
                <div className="p-1.5 text-[#4A544B]">아래로 스크롤 줄 3</div>
              </div>
            </Tile>

            <Tile num="02" ko="숨는 헤더" en="Hide-on-Scroll Header" desc="안쪽을 아래로 스크롤하면 숨고, 위로 올리면 다시 나타남">
              <div className="w-full h-full pt-4 flex flex-col justify-between gap-1">
                <div
                  ref={hideScrollBoxRef}
                  onScroll={(e) => {
                    const y = e.currentTarget.scrollTop;
                    if (y > lastHideScrollRef.current + 2) setHideHeaderHidden(true);
                    else if (y < lastHideScrollRef.current - 2) setHideHeaderHidden(false);
                    lastHideScrollRef.current = y;
                  }}
                  className="relative h-14 overflow-y-auto rounded border border-[#171D18]/12 bg-[#EFEFD9]/40 text-[8px]"
                >
                  <div
                    className={`sticky top-0 bg-[#171D18] px-2 py-1 text-[9px] font-bold text-[#F5F5DC] transition-transform duration-200 ${
                      hideHeaderHidden ? '-translate-y-full' : 'translate-y-0'
                    }`}
                  >
                    상단 헤더 (스크롤 감지)
                  </div>
                  <div className="space-y-1 p-1.5 text-[#4A544B]">
                    <div>1. 아래로 스크롤해 보세요</div>
                    <div>2. 헤더가 위로 사라집니다</div>
                    <div>3. 다시 위로 올리면 나타남</div>
                    <div>4. 읽기 공간 확보용 패턴</div>
                  </div>
                </div>
                <div className="flex gap-1 text-[8px] font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      hideScrollBoxRef.current?.scrollTo({ top: 60, behavior: 'smooth' });
                      setHideHeaderHidden(true);
                    }}
                    className="flex-1 rounded bg-[#EFEFD9] py-0.5 cursor-pointer"
                  >
                    ↓ 내려서 숨김
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      hideScrollBoxRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                      setHideHeaderHidden(false);
                    }}
                    className="flex-1 rounded bg-[#93C572] py-0.5 cursor-pointer"
                  >
                    ↑ 올려서 표시
                  </button>
                </div>
              </div>
            </Tile>

            <Tile num="03" ko="진행 표시 헤더" en="Progress Header" desc="스크롤 위치에 맞춰 진행률 바가 함께 채워지는 헤더">
              <div className="w-full h-full pt-4 flex flex-col justify-between">
                <div className="rounded border border-[#171D18]/12 overflow-hidden">
                  <div className="bg-[#171D18] px-2 py-1 text-[9px] font-bold text-[#F5F5DC] flex justify-between">
                    <span>읽기 진행률</span>
                    <span className="font-mono text-[#89CFF0]">{progPct}%</span>
                  </div>
                  <div className="h-1.5 bg-[#EFEFD9]">
                    <div className="h-full bg-[#93C572] transition-all" style={{ width: `${progPct}%` }} />
                  </div>
                </div>
                <input type="range" min={0} max={100} value={progPct} onChange={(e) => setProgPct(Number(e.target.value))} aria-label="진행 헤더 슬라이더" className="w-full accent-[#171D18]" />
              </div>
            </Tile>

            <Tile num="04" ko="메가 메뉴" en="Mega Menu" desc="상단 메뉴를 누르면 하위 메뉴 전체가 큰 패널로 펼쳐짐">
              <div className="w-full h-full pt-4 flex flex-col justify-between">
                <div className="flex gap-2 border-b border-[#171D18]/10 pb-1 text-[9px] font-bold">
                  {(['제품', '솔루션'] as const).map((m) => (
                    <button key={m} type="button" onClick={() => setMegaTab((cur) => (cur === m ? null : m))} className={`cursor-pointer ${megaTab === m ? 'text-[#171D18] underline' : 'text-[#4A544B]'}`}>
                      {m} ▾
                    </button>
                  ))}
                </div>
                {megaTab ? (
                  <div className="grid grid-cols-3 gap-1 text-[8px] font-bold">
                    <div className="rounded bg-[#EFEFD9] p-1.5">{megaTab} A</div>
                    <div className="rounded bg-[#89CFF0]/45 p-1.5">{megaTab} B</div>
                    <div className="rounded bg-[#93C572]/50 p-1.5">추천</div>
                  </div>
                ) : (
                  <div className="text-[9px] text-[#4A544B] text-center">메뉴를 클릭하세요</div>
                )}
              </div>
            </Tile>

            <Tile num="05" ko="드롭다운 메뉴" en="Dropdown Menu" desc="클릭 시 버튼 아래로 하위 목록이 떨어지는 메뉴">
              <div className="w-full h-full pt-4">
                <button type="button" onClick={() => setDropOpen((o) => !o)} className="w-full rounded bg-[#EFEFD9] px-2.5 py-1 text-left text-[9px] font-bold cursor-pointer flex justify-between">
                  <span>{dropChoice}</span>
                  <span>▾</span>
                </button>
                {dropOpen && (
                  <div className="mt-1 rounded border border-[#171D18]/15 bg-white p-1 text-[9px] space-y-0.5 shadow-xs">
                    {['최신순', '인기순', '이름순'].map((c) => (
                      <button key={c} type="button" onClick={() => { setDropChoice(c); setDropOpen(false); }} className="block w-full text-left hover:bg-[#93C572]/40 px-1.5 py-0.5 rounded cursor-pointer">
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </Tile>

            <Tile num="06" ko="풀스크린 메뉴" en="Fullscreen Menu" desc="열면 화면 전체를 덮으며 메뉴가 크게 등장">
              <div className="w-full h-full pt-4 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setFullMenuOpen((o) => !o)}
                  className={`rounded-lg px-3 py-1.5 text-[10px] font-bold cursor-pointer transition-all ${
                    fullMenuOpen
                      ? 'absolute inset-0 z-20 rounded-none bg-[#171D18] text-[#93C572] flex flex-col items-center justify-center gap-1'
                      : 'bg-[#171D18] text-[#F5F5DC]'
                  }`}
                >
                  <span>{fullMenuOpen ? '홈 · 소개 · 문의 · 닫기 ✕' : '전체 화면 메뉴 열기'}</span>
                </button>
              </div>
            </Tile>

            <Tile num="07" ko="브레드크럼" en="Breadcrumb" desc="홈 > 사전 > 내비처럼 현재 경로 계층을 표시">
              <div className="w-full pt-4 space-y-2 text-center">
                <div className="flex items-center justify-center gap-1.5 text-[10px]">
                  {['홈', '사전', '내비', '현재'].map((c, idx) => (
                    <React.Fragment key={c}>
                      {idx > 0 && <span className="text-[#4A544B]">&gt;</span>}
                      <button type="button" onClick={() => setCrumbIdx(idx)} className={`cursor-pointer ${crumbIdx === idx ? 'font-extrabold text-[#171D18] underline' : 'text-[#4A544B]'}`}>
                        {c}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <div className="text-[9px] text-[#4A544B]">선택된 경로: {['홈', '사전', '내비', '현재'][crumbIdx]}</div>
              </div>
            </Tile>

            <Tile num="08" ko="스크롤 스파이" en="Scroll Spy" desc="보고 있는 구역에 맞춰 목차 활성 항목이 자동 이동">
              <div className="w-full h-full pt-4 flex gap-2">
                <div className="space-y-1 text-[8px] font-bold w-14">
                  {['1.개요', '2.상세', '3.비교'].map((s, i) => (
                    <div key={s} className={`rounded px-1.5 py-0.5 ${scrollSpyIdx === i ? 'bg-[#93C572] text-[#171D18]' : 'text-[#4A544B]'}`}>
                      {s}
                    </div>
                  ))}
                </div>
                <div
                  onScroll={(e) => {
                    const y = e.currentTarget.scrollTop;
                    setScrollSpyIdx(y < 18 ? 0 : y < 40 ? 1 : 2);
                  }}
                  className="flex-1 h-16 overflow-y-auto rounded border border-[#171D18]/12 p-1 text-[8px] space-y-3"
                >
                  <div className="h-5 rounded bg-[#EFEFD9] px-1">1. 개요 본문</div>
                  <div className="h-5 rounded bg-[#89CFF0]/35 px-1">2. 상세 본문</div>
                  <div className="h-5 rounded bg-[#93C572]/35 px-1">3. 비교 본문</div>
                </div>
              </div>
            </Tile>

            <Tile num="09" ko="오버레이 드로어" en="Overlay Drawer" desc="기존 화면 위를 그대로 덮으며 옆에서 열리는 서랍">
              <div className="w-full h-full pt-4 flex flex-col justify-between">
                <button type="button" onClick={() => setOverlayOpen((o) => !o)} className="self-end text-[9px] font-bold underline cursor-pointer">
                  {overlayOpen ? '서랍 닫기' : '서랍 열기'}
                </button>
                <div className="relative h-14 overflow-hidden rounded border border-[#171D18]/12 bg-[#EFEFD9]">
                  <div className="p-2 space-y-1">
                    <div className="text-[9px] font-bold text-[#171D18]">본문 위치 고정</div>
                    <div className="h-2 w-24 rounded bg-white" />
                  </div>
                  <div className={`absolute inset-y-0 left-0 w-18 bg-[#171D18] p-2 text-[9px] font-bold text-[#93C572] shadow-md transition-transform ${overlayOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div>위 덮기</div>
                    <div className="mt-1 text-[8px] text-white/75">홈 · 설정</div>
                  </div>
                </div>
              </div>
            </Tile>

            <Tile num="10" ko="푸시 드로어" en="Push Drawer" desc="서랍이 열리면서 기존 본문을 옆으로 밀어내는 방식">
              <div className="w-full h-full pt-4 flex flex-col justify-between">
                <button type="button" onClick={() => setPushOpen((o) => !o)} className="self-end text-[9px] font-bold underline cursor-pointer">
                  {pushOpen ? '밀기 닫기' : '밀어 열기'}
                </button>
                <div className="relative h-14 overflow-hidden rounded border border-[#171D18]/12 bg-white">
                  <div className={`absolute inset-y-0 left-0 w-16 bg-[#171D18] p-2 text-[9px] font-bold text-[#89CFF0] transition-transform ${pushOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div>메뉴</div>
                    <div className="mt-1 text-[8px] text-white/75">대시보드</div>
                  </div>
                  <div className={`h-full bg-[#EFEFD9] p-2 transition-transform ${pushOpen ? 'translate-x-16' : 'translate-x-0'}`}>
                    <div className="text-[9px] font-bold text-[#171D18]">본문 밀림 →</div>
                    <div className="mt-1 h-2 w-20 rounded bg-white" />
                  </div>
                </div>
              </div>
            </Tile>

            <Tile num="11" ko="리빌 메뉴" en="Reveal Menu" desc="앞에 있던 본문이 옆으로 비켜서며 뒤쪽 메뉴가 드러남">
              <div className="w-full h-full pt-4 flex flex-col justify-between">
                <button type="button" onClick={() => setRevealOpen((o) => !o)} className="self-end text-[9px] font-bold underline cursor-pointer">
                  {revealOpen ? '본문 덮기' : '비켜서 열기'}
                </button>
                <div className="relative h-14 overflow-hidden rounded border border-[#171D18]/12 bg-[#171D18] p-2 text-[9px] font-bold text-[#93C572]">
                  <div>뒤쪽 메뉴</div>
                  <div className="mt-1 text-[8px] text-white/75">프로필</div>
                  <div className={`absolute inset-0 bg-[#EFEFD9] p-2 text-[#171D18] shadow-md transition-transform ${revealOpen ? 'translate-x-16' : 'translate-x-0'}`}>
                    <div className="font-bold">본문 비킴 →</div>
                    <div className="mt-1 h-2 w-20 rounded bg-white" />
                  </div>
                </div>
              </div>
            </Tile>

            <Tile num="12" ko="아이콘 / 확장 레일" en="Icon / Expandable Rail" desc="아이콘만 좁게 고정됐다가 클릭 시 라벨까지 펼쳐짐">
              <div className="w-full h-full pt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setRailOpen((o) => !o)}
                  className={`rounded-lg bg-[#171D18] p-2 text-[9px] font-bold text-[#93C572] transition-all cursor-pointer flex flex-col justify-between ${
                    railOpen ? 'w-24 items-start' : 'w-8 items-center'
                  }`}
                >
                  <span>☰</span>
                  <span>{railOpen ? '홈 메뉴' : '🏠'}</span>
                  <span>{railOpen ? '설정' : '⚙'}</span>
                </button>
                <div className="flex-1 rounded-lg bg-[#EFEFD9]/65 p-2 text-[9px] flex items-center justify-center text-[#4A544B]">
                  {railOpen ? '라벨 확장됨' : '클릭해 확장'}
                </div>
              </div>
            </Tile>

            <Tile num="13" ko="아코디언 사이드바" en="Accordion Sidebar" desc="대분류 아래 하위 메뉴를 접었다 펴는 사이드바">
              <button
                type="button"
                onClick={() => setAccOpen((o) => !o)}
                className="w-full h-full pt-4 text-left cursor-pointer"
              >
                <div className="rounded-lg bg-[#EFEFD9] p-2 text-[9px] font-bold">
                  <div className="flex justify-between">
                    <span>디자인 컴포넌트</span>
                    <span>{accOpen ? '▾' : '▸'}</span>
                  </div>
                  {accOpen && (
                    <div className="mt-1.5 space-y-0.5 pl-2 text-[8px] font-normal text-[#4A544B]">
                      <div>• 버튼 &amp; 토글</div>
                      <div>• 입력 &amp; 모달</div>
                    </div>
                  )}
                </div>
              </button>
            </Tile>

            <Tile num="14" ko="플로팅 사이드바" en="Floating Sidebar" desc="벽에 붙지 않고 여백을 둔 채 화면 위에 둥둥 떠 있는 메뉴">
              <button
                type="button"
                onClick={() => setFloatSideOn((v) => !v)}
                className="w-full h-full pt-4 flex items-center justify-center bg-[#EFEFD9]/50 rounded-lg cursor-pointer"
              >
                <div className={`rounded-xl border border-[#171D18]/15 bg-white px-3 py-2 text-[9px] font-bold transition-all ${floatSideOn ? 'shadow-md -translate-y-0.5' : 'shadow-none'}`}>
                  {floatSideOn ? '떠있는 메뉴 (Floating)' : '고정된 메뉴'}
                </div>
              </button>
            </Tile>

            <Tile num="15" ko="하단 탭 바 3종" en="Bottom Tab Bar" desc="모바일 하단 고정 메뉴 (센터 강조 · 커브드 · 플로팅)">
              <div className="w-full h-full pt-4 flex flex-col justify-between">
                <div className="flex gap-1 text-[8px]">
                  {(['center', 'curved', 'floating'] as const).map((m) => (
                    <button key={m} type="button" onClick={() => setBottomTabMode(m)} className={`rounded px-1.5 py-0.5 font-bold cursor-pointer ${bottomTabMode === m ? 'bg-[#171D18] text-[#F5F5DC]' : 'bg-[#EFEFD9]'}`}>
                      {m === 'center' ? '센터강조' : m === 'curved' ? '커브드' : '플로팅'}
                    </button>
                  ))}
                </div>
                <div
                  className={`flex items-center justify-around bg-[#171D18] text-[#F5F5DC] py-1.5 text-[8px] ${
                    bottomTabMode === 'floating' ? 'rounded-full mx-2' : bottomTabMode === 'curved' ? 'rounded-t-2xl' : 'rounded'
                  }`}
                >
                  {['홈', '검색', '내정보'].map((t, i) => (
                    <button key={t} type="button" onClick={() => setBottomActive(i)} className={`cursor-pointer ${bottomActive === i ? 'text-[#93C572] font-bold' : ''}`}>
                      {i === 1 && bottomTabMode === 'center' ? (
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#93C572] text-[#171D18] font-bold">+</span>
                      ) : (
                        t
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </Tile>

            <Tile num="16" ko="플로팅 액션 버튼 (FAB)" en="Floating Action Button" desc="우측 하단에 떠 있는 핵심 실행 + 버튼">
              <div className="relative w-full h-full rounded bg-[#EFEFD9]/60 p-2 flex items-end justify-end gap-1.5">
                {fabOpen && (
                  <div className="flex gap-1 text-[8px] font-bold">
                    <span className="rounded bg-white px-2 py-1 shadow-xs">새 글</span>
                    <span className="rounded bg-white px-2 py-1 shadow-xs">사진</span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setFabOpen((v) => !v)}
                  className={`h-9 w-9 rounded-full bg-[#93C572] border border-[#171D18]/25 font-extrabold text-base shadow-sm cursor-pointer transition-transform ${
                    fabOpen ? 'rotate-45' : ''
                  }`}
                  aria-label="FAB 열기"
                >
                  +
                </button>
              </div>
            </Tile>
          </div>

          {/* 8 Tab Shapes Individual Showcase */}
          <div className="mt-8">
            <h3 className="text-sm font-extrabold text-[#171D18] mb-3">탭 모양 8종 (모두 직접 클릭 가능)</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-[#171D18]/12 bg-[#F5F5DC]/65 p-3">
                <div className="text-[11px] font-bold mb-2">01. 밑줄 탭 (Underline)</div>
                <div className="flex gap-3 border-b border-[#171D18]/12 text-xs">
                  {['전체', '인기', '최신'].map((t, i) => (
                    <button key={t} type="button" onClick={() => setTabUnderline(i)} className={`pb-1 font-bold cursor-pointer ${tabUnderline === i ? 'border-b-2 border-[#171D18] text-[#171D18]' : 'text-[#4A544B]'}`}>{t}</button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#171D18]/12 bg-[#F5F5DC]/65 p-3">
                <div className="text-[11px] font-bold mb-2">02. 알약 탭 (Pill)</div>
                <div className="flex gap-1.5 text-xs">
                  {['전체', 'UI', '모션'].map((t, i) => (
                    <button key={t} type="button" onClick={() => setTabPill(i)} className={`rounded-full px-3 py-1 font-bold cursor-pointer ${tabPill === i ? 'bg-[#171D18] text-[#F5F5DC]' : 'bg-[#EFEFD9] text-[#4A544B]'}`}>{t}</button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#171D18]/12 bg-[#F5F5DC]/65 p-3">
                <div className="text-[11px] font-bold mb-2">03. 세그먼트 컨트롤</div>
                <div className="grid grid-cols-3 rounded-lg bg-[#EFEFD9] p-1 text-xs">
                  {['일간', '주간', '월간'].map((t, i) => (
                    <button key={t} type="button" onClick={() => setTabSeg(i)} className={`rounded-md py-1 font-bold cursor-pointer ${tabSeg === i ? 'bg-white text-[#171D18] shadow-xs' : 'text-[#4A544B]'}`}>{t}</button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#171D18]/12 bg-[#F5F5DC]/65 p-3">
                <div className="text-[11px] font-bold mb-2">04. 스크롤 탭 (가로 밀기)</div>
                <div className="flex gap-1.5 overflow-x-auto pb-1 text-xs whitespace-nowrap">
                  {['추천', '레이아웃', '내비게이션', '컴포넌트', '스타일', '모션'].map((t, i) => (
                    <button key={t} type="button" onClick={() => setTabScrollIdx(i)} className={`rounded px-2.5 py-1 font-semibold cursor-pointer ${tabScrollIdx === i ? 'bg-[#171D18] text-[#93C572]' : 'bg-[#EFEFD9]'}`}>{t}</button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#171D18]/12 bg-[#F5F5DC]/65 p-3">
                <div className="text-[11px] font-bold mb-2">05. 고정 탭 (균등 분할)</div>
                <div className="grid grid-cols-3 border border-[#171D18]/15 rounded-lg overflow-hidden text-center text-xs font-bold">
                  {['정보', '리뷰', '문의'].map((t, i) => (
                    <button key={t} type="button" onClick={() => setTabFixedIdx(i)} className={`py-1 cursor-pointer ${i === 1 ? 'border-x border-[#171D18]/15' : ''} ${tabFixedIdx === i ? 'bg-[#93C572]/55' : 'bg-white'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#171D18]/12 bg-[#F5F5DC]/65 p-3">
                <div className="text-[11px] font-bold mb-2">06. 배지 탭 (개수 포함)</div>
                <div className="flex gap-3 text-xs font-bold">
                  <button type="button" onClick={() => setTabBadgeIdx(0)} className={`cursor-pointer ${tabBadgeIdx === 0 ? 'text-[#171D18] underline' : 'text-[#4A544B]'}`}>
                    진행 중 <span className="rounded-full bg-[#89CFF0] px-1.5 font-mono text-[10px]">4</span>
                  </button>
                  <button type="button" onClick={() => setTabBadgeIdx(1)} className={`cursor-pointer ${tabBadgeIdx === 1 ? 'text-[#171D18] underline' : 'text-[#4A544B]'}`}>
                    완료 <span className="rounded-full bg-[#EFEFD9] px-1.5 font-mono text-[10px]">12</span>
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-[#171D18]/12 bg-[#F5F5DC]/65 p-3">
                <div className="text-[11px] font-bold mb-2">07. 필터 칩 (다중 선택)</div>
                <div className="flex gap-1.5 text-xs">
                  {['무료', '인기', '신규'].map((t, i) => {
                    const on = tabChip.includes(i);
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTabChip((prev) => (on ? prev.filter((x) => x !== i) : [...prev, i]))}
                        className={`rounded-lg border px-2.5 py-1 font-bold cursor-pointer ${
                          on ? 'border-[#171D18] bg-[#93C572]' : 'border-[#171D18]/20 bg-white'
                        }`}
                      >
                        {on ? '✓ ' : ''}{t}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-[#171D18]/12 bg-[#F5F5DC]/65 p-3">
                <div className="text-[11px] font-bold mb-2">08. 세로 탭 (Vertical)</div>
                <div className="flex gap-2 text-xs">
                  <div className="flex flex-col border-l-2 border-[#171D18]/15 text-[11px]">
                    {['일반', '알림', '보안'].map((t, i) => (
                      <button key={t} type="button" onClick={() => setTabVert(i)} className={`pl-2 text-left font-bold cursor-pointer ${tabVert === i ? 'text-[#171D18] underline' : 'text-[#4A544B]'}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                  <div className="flex-1 rounded bg-white p-1.5 text-[10px] text-[#4A544B]">
                    {['일반 설정 화면', '알림 설정 화면', '보안 설정 화면'][tabVert]}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 9 Menu Icons Interactive Grid */}
          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-extrabold text-[#171D18]">메뉴 아이콘 이름 9종 (눌러서 용도 확인)</h3>
              {selectedIconIdx !== null && (
                <span className="rounded-lg bg-[#171D18] px-3 py-1 text-xs font-bold text-[#93C572]">
                  {menuIcons[selectedIconIdx].name} → {menuIcons[selectedIconIdx].popup}
                </span>
              )}
            </div>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
              {menuIcons.map((ic, idx) => {
                const active = selectedIconIdx === idx;
                return (
                  <button
                    key={ic.name}
                    type="button"
                    onClick={() => setSelectedIconIdx(idx)}
                    className={`flex flex-col items-center rounded-2xl border p-3 text-center transition-all cursor-pointer ${
                      active ? 'border-[#171D18] bg-[#93C572]/40 shadow-xs' : 'border-[#171D18]/12 bg-[#F5F5DC]/65 hover:border-[#171D18]/35'
                    }`}
                  >
                    <div className={`relative flex h-14 w-full items-center justify-center rounded-xl border transition-colors ${active ? 'bg-[#171D18] text-[#93C572] border-[#171D18]' : 'bg-white text-[#171D18] border-[#171D18]/10'}`}>
                      <span className={`absolute left-1.5 top-1 font-mono text-[9px] ${active ? 'text-[#89CFF0]' : 'text-[#4A544B]'}`}>0{idx + 1}</span>
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor">
                        {ic.svg}
                      </svg>
                    </div>
                    <div className="mt-2 text-[11px] font-extrabold text-[#171D18] leading-tight">{ic.name.split(' (')[0]}</div>
                    <div className="font-mono text-[10px] text-[#4A544B]">{ic.sym}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
