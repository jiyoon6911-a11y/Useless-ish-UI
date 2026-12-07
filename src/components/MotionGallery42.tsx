import React, { useEffect, useState } from 'react';

interface MotionItem42 {
  num: string;
  id: string;
  en: string;
  ko: string;
  group: string;
  desc: string;
}

const MOTION_42_ITEMS: MotionItem42[] = [
  { num: '01', id: 'linear', en: 'Linear', ko: '리니어', group: '이징', desc: '처음부터 끝까지 가속·감속 없이 완전히 일정한 속도로 움직입니다.' },
  { num: '02', id: 'ease-in', en: 'Ease In', ko: '이즈 인', group: '이징', desc: '천천히 출발해 끝으로 갈수록 점점 빨라집니다.' },
  { num: '03', id: 'ease-out', en: 'Ease Out', ko: '이즈 아웃', group: '이징', desc: '빠르게 출발해 천천히 부드럽게 멈춥니다. 가장 자연스러운 UI 기본값입니다.' },
  { num: '04', id: 'ease-in-out', en: 'Ease In Out', ko: '이즈 인 아웃', group: '이징', desc: '천천히 출발해 중간에 빨라졌다가 천천히 멈춥니다.' },
  { num: '05', id: 'spring', en: 'Spring', ko: '스프링', group: '이징', desc: '용수철처럼 탄력 있게 살짝 출렁이다 제자리에 잡힙니다.' },
  { num: '06', id: 'bounce', en: 'Bounce', ko: '바운스', group: '이징', desc: '바닥에 떨어진 공처럼 몇 번 통통 튀다가 멈춥니다.' },
  { num: '07', id: 'overshoot', en: 'Overshoot', ko: '오버슈트', group: '이징', desc: '목표 지점을 살짝 지나쳤다가 되돌아와 멈춥니다.' },
  { num: '08', id: 'anticipation', en: 'Anticipation', ko: '안티시페이션', group: '이징', desc: '출발 전 반대 방향으로 살짝 당겼다가 추진력을 얻어 움직입니다.' },
  { num: '09', id: 'elastic', en: 'Elastic', ko: '엘라스틱', group: '이징', desc: '고무줄처럼 크게 여러 번 진동하며 떨리다 멈춥니다.' },
  { num: '10', id: 'steps', en: 'Steps', ko: '스텝', group: '이징', desc: '부드럽게 이어지지 않고 프레임 단위로 한 칸씩 끊어지며 움직입니다.' },
  { num: '11', id: 'fade-in', en: 'Fade In', ko: '페이드 인', group: '기본 등장', desc: '투명도 0에서 100으로 서서히 나타납니다.' },
  { num: '12', id: 'slide-up', en: 'Slide Up', ko: '슬라이드 업', group: '기본 등장', desc: '아래에서 위로 미끄러지듯 올라오며 등장합니다.' },
  { num: '13', id: 'scale-in', en: 'Scale In', ko: '스케일 인', group: '기본 등장', desc: '작은 크기에서 원래 크기로 커지며 등장합니다.' },
  { num: '14', id: 'zoom-in', en: 'Zoom In', ko: '줌 인', group: '기본 등장', desc: '이미지나 프레임이 카메라 쪽으로 확대되며 다가옵니다.' },
  { num: '15', id: 'flip', en: 'Flip', ko: '플립', group: '변형·입체', desc: '카드처럼 앞뒷면이 입체 축으로 뒤집힙니다.' },
  { num: '16', id: 'rotate', en: 'Rotate', ko: '로테이트', group: '변형·입체', desc: '중심축을 기준으로 회전합니다.' },
  { num: '17', id: 'blur-in', en: 'Blur In', ko: '블러 인', group: '기본 등장', desc: '흐릿한 상태에서 초점이 맞듯 선명해집니다.' },
  { num: '18', id: 'mask-reveal', en: 'Mask Reveal', ko: '마스크 리빌', group: '기본 등장', desc: '가려진 경계 영역이 열리며 콘텐츠가 드러납니다.' },
  { num: '19', id: 'wipe', en: 'Wipe', ko: '와이프', group: '기본 등장', desc: '유리창을 닦아내듯 한쪽 방향으로 화면이 전환됩니다.' },
  { num: '20', id: 'push', en: 'Push', ko: '푸시', group: '변형·입체', desc: '새 화면이 기존 화면을 옆으로 밀어내며 등장합니다.' },
  { num: '21', id: 'crossfade', en: 'Crossfade', ko: '크로스페이드', group: '기본 등장', desc: '두 요소가 겹치며 서서히 교차 전환됩니다.' },
  { num: '22', id: 'morph', en: 'Morph', ko: '모프', group: '변형·입체', desc: '한 도형이 다른 모양과 비율로 부드럽게 변형됩니다.' },
  { num: '23', id: 'stagger', en: 'Stagger', ko: '스태거', group: '타이밍', desc: '여러 요소가 일정한 시간차를 두고 순차적으로 등장합니다.' },
  { num: '24', id: 'delay', en: 'Delay', ko: '딜레이', group: '타이밍', desc: '선행 요소가 움직인 뒤 지정된 시간만큼 기다렸다 출발합니다.' },
  { num: '25', id: 'loop', en: 'Loop', ko: '루프', group: '반복·강조', desc: '특정 궤도나 동작을 끊김 없이 무한 반복합니다.' },
  { num: '26', id: 'yoyo', en: 'Yoyo', ko: '요요', group: '반복·강조', desc: '시작점과 끝점을 왕복하며 반복합니다.' },
  { num: '27', id: 'parallax', en: 'Parallax', ko: '패럴랙스', group: '스크롤·깊이', desc: '배경과 전경이 서로 다른 속도로 움직여 입체 깊이감을 만듭니다.' },
  { num: '28', id: 'squash', en: 'Squash & Stretch', ko: '스쿼시 앤 스트레치', group: '이징', desc: '빠르게 이동할 때 길게 늘어나고 부딪힐 때 납작해집니다.' },
  { num: '29', id: 'follow-through', en: 'Follow Through', ko: '팔로우 스루', group: '타이밍', desc: '본체가 멈춘 뒤 매달린 부속 요소가 관성으로 뒤따라 멈춥니다.' },
  { num: '30', id: 'arc-path', en: 'Arc Path', ko: '아크 패스', group: '반복·강조', desc: '직선이 아니라 포물선 호(Arc) 궤적을 그리며 이동합니다.' },
  { num: '31', id: 'shake', en: 'Shake', ko: '셰이크', group: '반복·강조', desc: '입력 오류나 경고 시 좌우로 빠르게 흔들립니다.' },
  { num: '32', id: 'pulse', en: 'Pulse', ko: '펄스', group: '반복·강조', desc: '심장 박동처럼 주기적으로 커졌다 작아지며 주의를 끕니다.' },
  { num: '33', id: 'float', en: 'Float', ko: '플로트', group: '반복·강조', desc: '공중에 가볍게 둥둥 떠다니듯 위아래로 움직입니다.' },
  { num: '34', id: 'typewriter', en: 'Typewriter', ko: '타자기 효과', group: '텍스트', desc: '글자가 한 자씩 타이핑되듯 커서와 함께 출력됩니다.' },
  { num: '35', id: 'count-up', en: 'Count Up', ko: '카운트업', group: '텍스트', desc: '0에서 목표 수치까지 빠르게 숫자가 올라갑니다.' },
  { num: '36', id: 'draw-on', en: 'Draw On', ko: '드로우 온', group: '반복·강조', desc: '펜으로 선을 긋듯 SVG 경로가 그려지며 나타납니다.' },
  { num: '37', id: 'shared-element', en: 'Shared Element', ko: '공유 요소 전환', group: '변형·입체', desc: '작은 카드가 다음 화면의 큰 헤더로 자연스럽게 확장됩니다.' },
  { num: '38', id: 'ripple', en: 'Ripple', ko: '리플', group: '반복·강조', desc: '물결 파동이 바깥으로 퍼져나갑니다.' },
  { num: '39', id: 'orbit', en: 'Orbit', ko: '궤도 회전', group: '반복·강조', desc: '중심점 주위를 행성처럼 둥글게 공전합니다.' },
  { num: '40', id: 'wiggle', en: 'Wiggle', ko: '위글', group: '반복·강조', desc: '사물이 좌우로 살짝 까딱거리며 귀여운 주목 효과를 줍니다.' },
  { num: '41', id: 'shimmer', en: 'Shimmer', ko: '시머', group: '반복·강조', desc: '스켈레톤 카드 위로 은은한 빛이 스쳐 지나갑니다.' },
  { num: '42', id: 'cubic-bezier', en: 'Cubic Bezier', ko: '큐빅 베지어', group: '이징', desc: '두 제어점으로 가속도 곡선 수치를 직접 커스텀한 움직임입니다.' },
];

const EXTRA_TEXT_MOTIONS = [
  { id: 'scramble', en: 'Scramble Text', ko: '스크램블 텍스트', desc: '무작위 문자 조합 후 완성되는 텍스트' },
  { id: 'rotator', en: 'Word Rotator', ko: '단어 로테이터', desc: '특정 단어만 주기적으로 교체' },
  { id: 'split-flap', en: 'Split Flap', ko: '스플릿 플랩', desc: '공항 전광판처럼 패들이 넘겨지는 효과' },
  { id: 'shiny', en: 'Shiny Text', ko: '샤이니 텍스트', desc: '글자 표면을 따라 빛이 반사되는 효과' },
  { id: 'highlight', en: 'Highlight', ko: '형광펜 하이라이트', desc: '문장 아래 형광펜이 그어지는 강조' },
  { id: 'glitch', en: 'Glitch Text', ko: '글리치 텍스트', desc: '디지털 신호가 깨지듯 어긋나는 효과' },
  { id: 'marquee', en: 'Marquee', ko: '텍스트 마키', desc: '전광판처럼 가로로 끊임없이 흐름' },
  { id: 'expo', en: 'Expo Out', ko: '익스포', desc: '순식간에 출발해 길게 미끄러지듯 멈춤' },
];

export const MotionGallery42: React.FC = () => {
  const [selected, setSelected] = useState<MotionItem42>(MOTION_42_ITEMS[4]); // 05 Spring default like reference
  const [selectedExtraId, setSelectedExtraId] = useState<string | null>(null);
  const [cycle, setCycle] = useState(0); // 0..1 continuous loop clock

  useEffect(() => {
    let raf: number;
    const period = 1900;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) % period;
      setCycle(elapsed / period);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section id="motion-42" className="border-b border-[#171D18]/10 bg-white py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Header matching reference */}
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#171D18] sm:text-3xl">
            05. 모션
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#4A544B]">
            AI한테 부드럽게 말고, <span className="font-bold text-[#23749E]">Ease Out</span>이라고 해 보세요
          </p>
        </div>

        {/* Selected Tile Inspector Strip with Live Real UI Component Preview */}
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#171D18]/15 bg-[#F5F5DC] p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#171D18] font-mono text-sm font-extrabold text-[#93C572] tabular-nums">
              {selected.num}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base font-extrabold text-[#171D18]">
                  {selected.ko} ({selected.en})
                </span>
                <span className="text-xs font-medium text-[#4A544B]">· {selected.group}</span>
              </div>
              <p className="mt-0.5 text-sm text-[#2F3830]">{selected.desc}</p>
            </div>
          </div>

          <div className="rounded-xl border border-[#171D18]/12 bg-white px-4 py-2.5 shrink-0">
            <div className="flex flex-col items-start gap-1">
              <span className="font-mono text-[9px] font-bold text-[#4A544B]">실제 UI 컴포넌트 적용 예시</span>
              <div className="flex h-16 w-56 items-center justify-center overflow-hidden rounded-lg border border-[#171D18]/10 bg-[#FCFBF4] px-3">
                <MotionUIPreview id={selected.id} cycle={cycle} />
              </div>
            </div>
          </div>
        </div>

        {/* 42-Tile Visual Grid (6 columns desktop) */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {MOTION_42_ITEMS.map((item) => {
            const isSelected = selected.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className={`group flex flex-col rounded-2xl bg-white p-2.5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-2 border-[#23749E] ring-2 ring-[#89CFF0]/60 shadow-sm'
                    : 'border border-[#171D18]/12 hover:border-[#171D18]/35'
                }`}
              >
                {/* Inner Visual Stage */}
                <div className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-xl bg-[#F5F5DC]/65">
                  <span className="absolute left-2 top-1.5 font-mono text-[10px] font-semibold text-[#4A544B] tabular-nums">
                    {item.num}
                  </span>
                  <TileMotionStage id={item.id} cycle={cycle} />
                </div>

                {/* Label */}
                <div className="mt-2 px-0.5 text-center">
                  <div className="truncate text-xs font-extrabold text-[#171D18]">{item.en}</div>
                  <div className="truncate text-[10px] font-medium text-[#4A544B]">{item.ko}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Extra Text & Expo Motions */}
        <div className="mt-10">
          <h3 className="text-base font-extrabold text-[#171D18]">
            추가 텍스트 전용 모션 &amp; 익스포(Expo)
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4">
            {EXTRA_TEXT_MOTIONS.map((tm) => {
              const active = selectedExtraId === tm.id;
              return (
                <button
                  key={tm.id}
                  type="button"
                  onClick={() => setSelectedExtraId(tm.id)}
                  className={`rounded-2xl bg-white p-3 flex flex-col justify-between text-left transition-all cursor-pointer ${
                    active
                      ? 'border-2 border-[#23749E] ring-2 ring-[#89CFF0]/60 shadow-sm'
                      : 'border border-[#171D18]/12 hover:border-[#171D18]/35'
                  }`}
                >
                  <div className="flex h-20 w-full items-center justify-center overflow-hidden rounded-xl bg-[#171D18] px-3 text-[#F5F5DC]">
                    <ExtraMotionStage id={tm.id} cycle={cycle} />
                  </div>
                  <div className="mt-2.5 w-full text-center">
                    <div className="text-xs font-extrabold text-[#171D18]">
                      {tm.ko} ({tm.en})
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#4A544B]">{tm.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

// Pure mathematical continuous stage renderer for all 42 tiles
const TileMotionStage: React.FC<{ id: string; cycle: number }> = ({ id, cycle }) => {
  // Active phase 0..1 during first 72% of cycle, brief pause at end so start/stop is readable
  const t = Math.min(1, cycle / 0.72);
  const loopT = cycle;

  // Helper cubic bezier evaluator
  const bezier = (x1: number, y1: number, x2: number, y2: number, u: number) => {
    let s = u;
    for (let i = 0; i < 5; i++) {
      const x = 3 * (1 - s) * (1 - s) * s * x1 + 3 * (1 - s) * s * s * x2 + s * s * s;
      const dx = 3 * (1 - s) * (1 - s) * x1 + 6 * (1 - s) * s * (x2 - x1) + 3 * s * s * (1 - x2);
      if (Math.abs(dx) < 1e-4) break;
      s = Math.min(1, Math.max(0, s - (x - u) / dx));
    }
    return 3 * (1 - s) * (1 - s) * s * y1 + 3 * (1 - s) * s * s * y2 + s * s * s;
  };

  const trackDot = (progress: number, color = '#23749E') => (
    <div className="relative w-24 h-6 flex items-center">
      <div className="h-0.5 w-full rounded-full bg-[#171D18]/18" />
      <div
        className="absolute left-0 h-3 w-3 rounded-full border border-[#171D18]/25"
        style={{
          backgroundColor: color,
          transform: `translateX(${progress * 84}px)`,
        }}
      />
    </div>
  );

  switch (id) {
    case 'linear':
      return trackDot(t);
    case 'ease-in':
      return trackDot(bezier(0.42, 0, 1, 1, t));
    case 'ease-out':
      return trackDot(bezier(0, 0, 0.2, 1, t));
    case 'ease-in-out':
      return trackDot(bezier(0.42, 0, 0.58, 1, t));
    case 'spring': {
      const p = t >= 1 ? 1 : 1 - Math.exp(-5.5 * t) * Math.cos(13 * t);
      return trackDot(p, '#93C572');
    }
    case 'bounce': {
      const n1 = 7.5625;
      const d1 = 2.75;
      let p = 0;
      if (t < 1 / d1) p = n1 * t * t;
      else if (t < 2 / d1) { const u = t - 1.5 / d1; p = n1 * u * u + 0.75; }
      else if (t < 2.5 / d1) { const u = t - 2.25 / d1; p = n1 * u * u + 0.9375; }
      else { const u = t - 2.625 / d1; p = n1 * u * u + 0.984375; }
      return (
        <div className="relative h-14 w-16 flex flex-col justify-end items-center">
          <div
            className="h-3.5 w-3.5 rounded-full bg-[#23749E] border border-[#171D18]/20"
            style={{ transform: `translateY(${-(1 - p) * 38}px)` }}
          />
          <div className="mt-0.5 h-0.5 w-10 bg-[#171D18]/20 rounded-full" />
        </div>
      );
    }
    case 'overshoot':
      return trackDot(bezier(0.34, 1.56, 0.64, 1, t), '#82C8E5');
    case 'anticipation': {
      const s = 2.2;
      const p = t * t * ((s + 1) * t - s);
      return trackDot(p < 0 ? p * 0.55 : Math.min(1, p));
    }
    case 'elastic': {
      const c4 = (2 * Math.PI) / 3;
      const p = t === 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -9 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
      return trackDot(p, '#93C572');
    }
    case 'steps':
      return trackDot(Math.floor(t * 5) / 5);
    case 'fade-in':
      return (
        <div
          className="h-11 w-11 rounded-lg bg-white border border-[#171D18]/15 p-1.5 shadow-xs flex flex-col justify-between"
          style={{ opacity: bezier(0, 0, 0.2, 1, t) }}
        >
          <div className="h-4 rounded bg-[#89CFF0]/60" />
          <div className="h-1.5 w-6 rounded bg-[#171D18]/20" />
        </div>
      );
    case 'slide-up':
      return (
        <div
          className="h-11 w-11 rounded-lg bg-white border border-[#171D18]/15 p-1.5 shadow-xs flex flex-col justify-between"
          style={{
            opacity: Math.min(1, t * 1.4),
            transform: `translateY(${(1 - bezier(0, 0, 0.2, 1, t)) * 18}px)`,
          }}
        >
          <div className="h-4 rounded bg-[#93C572]/65" />
          <div className="h-1.5 w-6 rounded bg-[#171D18]/20" />
        </div>
      );
    case 'scale-in':
      return (
        <div
          className="h-11 w-11 rounded-lg bg-white border border-[#171D18]/15 p-1.5 shadow-xs flex flex-col justify-between"
          style={{
            opacity: Math.min(1, t * 1.6),
            transform: `scale(${0.45 + 0.55 * bezier(0, 0, 0.2, 1, t)})`,
          }}
        >
          <div className="h-4 rounded bg-[#82C8E5]/65" />
          <div className="h-1.5 w-6 rounded bg-[#171D18]/20" />
        </div>
      );
    case 'zoom-in':
      return (
        <div className="h-14 w-14 overflow-hidden rounded-lg bg-[#89CFF0]/30 border border-[#171D18]/12 flex items-center justify-center">
          <div
            className="flex flex-col items-center"
            style={{ transform: `scale(${0.7 + 0.45 * bezier(0, 0, 0.2, 1, t)})` }}
          >
            <div className="h-5 w-5 rounded-full bg-[#23749E]" />
            <div className="mt-1 h-4 w-10 rounded-t-full bg-[#93C572]" />
          </div>
        </div>
      );
    case 'flip':
      return (
        <div
          className="h-11 w-9 rounded-lg border border-[#171D18]/20 flex items-center justify-center text-[10px] font-bold"
          style={{
            backgroundColor: t < 0.5 ? '#FFFFFF' : '#89CFF0',
            transform: `perspective(200px) rotateY(${bezier(0.4, 0, 0.2, 1, t) * 180}deg)`,
          }}
        >
          <span style={{ transform: t >= 0.5 ? 'scaleX(-1)' : undefined }}>UI</span>
        </div>
      );
    case 'rotate':
      return (
        <div
          className="h-8 w-8 rounded-lg bg-[#23749E]"
          style={{ transform: `rotate(${loopT * 360}deg)` }}
        />
      );
    case 'blur-in':
      return (
        <div
          className="h-11 w-11 rounded-lg bg-white border border-[#171D18]/15 p-1.5 shadow-xs flex flex-col justify-between"
          style={{
            filter: `blur(${(1 - bezier(0, 0, 0.2, 1, t)) * 6}px)`,
            opacity: 0.35 + 0.65 * t,
          }}
        >
          <div className="h-4 rounded bg-[#93C572]/70" />
          <div className="h-1.5 w-6 rounded bg-[#171D18]/25" />
        </div>
      );
    case 'mask-reveal': {
      const p = bezier(0.16, 1, 0.3, 1, t);
      return (
        <div className="space-y-1.5 overflow-hidden w-16">
          <div className="overflow-hidden">
            <div
              className="h-2.5 w-14 rounded-full bg-[#171D18]"
              style={{ transform: `translateY(${(1 - p) * 14}px)` }}
            />
          </div>
          <div className="overflow-hidden">
            <div
              className="h-2.5 w-10 rounded-full bg-[#23749E]"
              style={{ transform: `translateY(${(1 - p) * 14}px)` }}
            />
          </div>
        </div>
      );
    }
    case 'wipe': {
      const p = bezier(0.4, 0, 0.2, 1, t) * 100;
      return (
        <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-white border border-[#171D18]/15">
          <div
            className="absolute inset-0 bg-[#23749E]"
            style={{ width: `${p}%` }}
          />
          <div
            className="absolute inset-y-0 w-0.5 bg-[#171D18]"
            style={{ left: `${p}%` }}
          />
        </div>
      );
    }
    case 'push': {
      const p = bezier(0.4, 0, 0.2, 1, t);
      return (
        <div className="relative h-12 w-14 overflow-hidden rounded-lg border border-[#171D18]/15 bg-white">
          <div
            className="absolute inset-0 bg-[#EFEFD9]"
            style={{ transform: `translateX(${-p * 100}%)` }}
          />
          <div
            className="absolute inset-0 bg-[#23749E]"
            style={{ transform: `translateX(${(1 - p) * 100}%)` }}
          />
        </div>
      );
    }
    case 'crossfade':
      return (
        <div className="relative h-10 w-10">
          <div
            className="absolute inset-0 rounded-lg bg-[#93C572]"
            style={{ opacity: 1 - t }}
          />
          <div
            className="absolute inset-0 rounded-lg bg-[#23749E]"
            style={{ opacity: t }}
          />
        </div>
      );
    case 'morph': {
      const p = Math.sin(loopT * Math.PI);
      return (
        <div
          className="bg-[#23749E]"
          style={{
            width: `${32 + p * 26}px`,
            height: `${32 - p * 12}px`,
            borderRadius: `${8 + p * 14}px`,
          }}
        />
      );
    }
    case 'stagger':
      return (
        <div className="w-16 space-y-1">
          {[0, 1, 2, 3].map((idx) => {
            const local = Math.min(1, Math.max(0, (t - idx * 0.14) / 0.45));
            return (
              <div
                key={idx}
                className="h-2 rounded-full"
                style={{
                  backgroundColor: idx === 0 ? '#23749E' : '#171D18',
                  opacity: 0.2 + local * 0.8,
                  transform: `translateY(${(1 - local) * 5}px)`,
                }}
              />
            );
          })}
        </div>
      );
    case 'delay': {
      const p1 = Math.min(1, t / 0.55);
      const p2 = Math.min(1, Math.max(0, (t - 0.38) / 0.55));
      return (
        <div className="space-y-2.5 w-20">
          <div className="relative h-2.5 flex items-center">
            <div className="h-0.5 w-full bg-[#171D18]/18" />
            <div
              className="absolute h-2.5 w-2.5 rounded-full bg-[#171D18]"
              style={{ transform: `translateX(${p1 * 68}px)` }}
            />
          </div>
          <div className="relative h-2.5 flex items-center">
            <div className="h-0.5 w-full bg-[#171D18]/18" />
            <div
              className="absolute h-2.5 w-2.5 rounded-full bg-[#23749E]"
              style={{ transform: `translateX(${p2 * 68}px)` }}
            />
          </div>
        </div>
      );
    }
    case 'loop': {
      const ang = loopT * Math.PI * 2;
      return (
        <div className="relative h-10 w-16 rounded-full border border-[#171D18]/20">
          <div
            className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#23749E]"
            style={{
              transform: `translate(calc(-50% + ${Math.cos(ang) * 30}px), calc(-50% + ${Math.sin(ang) * 18}px))`,
            }}
          />
        </div>
      );
    }
    case 'yoyo': {
      const p = 0.5 - 0.5 * Math.cos(loopT * Math.PI * 2);
      return trackDot(p);
    }
    case 'parallax': {
      const shift = Math.sin(loopT * Math.PI * 2);
      return (
        <div className="relative h-12 w-16 overflow-hidden rounded-lg bg-white border border-[#171D18]/15">
          <div
            className="absolute bottom-0 left-1 h-7 w-7 rotate-45 bg-[#89CFF0]"
            style={{ transform: `translateX(${shift * 3}px) rotate(45deg)` }}
          />
          <div
            className="absolute -bottom-2 right-1 h-9 w-9 rotate-45 bg-[#23749E]"
            style={{ transform: `translateX(${shift * 8}px) rotate(45deg)` }}
          />
        </div>
      );
    }
    case 'squash': {
      const p = Math.abs(Math.sin(loopT * Math.PI * 2));
      const impact = p < 0.15 ? 1 - p / 0.15 : 0;
      const sy = 1 - impact * 0.35 + (p > 0.4 ? 0.15 : 0);
      const sx = 1 + impact * 0.35 - (p > 0.4 ? 0.1 : 0);
      return (
        <div className="relative h-14 w-16 flex flex-col justify-end items-center">
          <div
            className="h-4 w-4 rounded-full bg-[#23749E]"
            style={{
              transform: `translateY(${-p * 34}px) scaleX(${sx}) scaleY(${sy})`,
            }}
          />
          <div className="h-0.5 w-10 bg-[#171D18]/20" />
        </div>
      );
    }
    case 'follow-through': {
      const ang = Math.sin(loopT * Math.PI * 2) * 28;
      return (
        <div className="flex flex-col items-center">
          <div className="h-5 w-0.5 bg-[#171D18]" />
          <div
            className="h-5 w-4 rounded-md bg-[#171D18] origin-top"
            style={{ transform: `rotate(${ang}deg)` }}
          />
        </div>
      );
    }
    case 'arc-path': {
      const x = (t - 0.5) * 56;
      const y = -Math.sin(t * Math.PI) * 24 + 10;
      return (
        <div className="relative h-12 w-20 flex items-center justify-center">
          <svg viewBox="0 0 80 44" className="h-full w-full">
            <path d="M 12 34 Q 40 2, 68 34" fill="none" stroke="#171D18" strokeOpacity="0.2" strokeDasharray="3 3" />
          </svg>
          <div
            className="absolute h-3 w-3 rounded-full bg-[#23749E]"
            style={{ transform: `translate(${x}px, ${y}px)` }}
          />
        </div>
      );
    }
    case 'shake': {
      const s = t < 0.55 ? Math.sin(t * 48) * 6 : 0;
      return (
        <div
          className="flex h-7 w-16 items-center justify-center rounded-md border-2 border-rose-500 bg-white px-2"
          style={{ transform: `translateX(${s}px)` }}
        >
          <div className="h-1.5 w-10 rounded bg-rose-400/60" />
        </div>
      );
    }
    case 'pulse': {
      const s = 1 + Math.sin(loopT * Math.PI * 2) * 0.22;
      return (
        <div className="relative flex items-center justify-center">
          <div
            className="h-10 w-10 rounded-full bg-[#89CFF0]/45"
            style={{ transform: `scale(${s * 1.15})` }}
          />
          <div
            className="absolute h-5 w-5 rounded-full bg-[#23749E]"
            style={{ transform: `scale(${s})` }}
          />
        </div>
      );
    }
    case 'float':
      return (
        <div
          className="h-8 w-10 rounded-lg bg-[#23749E] shadow-xs"
          style={{ transform: `translateY(${Math.sin(loopT * Math.PI * 2) * 7}px)` }}
        />
      );
    case 'typewriter': {
      const word = 'Hello';
      const len = Math.floor(t * 6);
      return (
        <div className="font-mono text-xs font-bold text-[#171D18]">
          {word.slice(0, len)}
          <span className="inline-block h-3.5 w-0.5 bg-[#23749E] align-middle ml-0.5" />
        </div>
      );
    }
    case 'count-up':
      return (
        <div className="font-mono text-base font-extrabold tabular-nums text-[#23749E]">
          {Math.round(bezier(0, 0, 0.2, 1, t) * 99)}%
        </div>
      );
    case 'draw-on':
      return (
        <svg viewBox="0 0 80 40" className="h-10 w-20">
          <path
            d="M 8 24 Q 24 4, 40 22 T 72 18"
            fill="none"
            stroke="#23749E"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="90"
            strokeDashoffset={(1 - t) * 90}
          />
        </svg>
      );
    case 'shared-element': {
      const p = bezier(0.4, 0, 0.2, 1, t);
      return (
        <div
          className="rounded-md bg-[#23749E]"
          style={{
            width: `${26 + p * 34}px`,
            height: `${18 + p * 20}px`,
          }}
        />
      );
    }
    case 'ripple':
      return (
        <div className="relative flex items-center justify-center">
          <div
            className="absolute rounded-full border-2 border-[#23749E]"
            style={{
              width: `${28 + loopT * 34}px`,
              height: `${18 + loopT * 24}px`,
              opacity: 1 - loopT,
            }}
          />
          <div className="h-5 w-10 rounded-full bg-[#23749E]" />
        </div>
      );
    case 'orbit': {
      const ang = loopT * Math.PI * 2;
      return (
        <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#171D18]/15">
          <div className="h-3.5 w-3.5 rounded-full bg-[#171D18]" />
          <div
            className="absolute h-2.5 w-2.5 rounded-full bg-[#23749E]"
            style={{
              transform: `translate(${Math.cos(ang) * 20}px, ${Math.sin(ang) * 20}px)`,
            }}
          />
        </div>
      );
    }
    case 'wiggle': {
      const ang = Math.sin(loopT * Math.PI * 6) * 10;
      return (
        <div
          className="h-9 w-7 rounded-md bg-[#23749E]"
          style={{ transform: `rotate(${ang}deg)` }}
        />
      );
    }
    case 'shimmer':
      return (
        <div className="relative h-11 w-16 overflow-hidden rounded-lg bg-white border border-[#171D18]/12 p-1.5 space-y-1.5">
          <div className="h-2.5 w-8 rounded bg-[#EFEFD9]" />
          <div className="h-2 w-12 rounded bg-[#EFEFD9]" />
          <div
            className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-[#89CFF0]/45 to-transparent"
            style={{ transform: `translateX(${(loopT * 140) - 40}px)` }}
          />
        </div>
      );
    case 'cubic-bezier':
      return (
        <svg viewBox="0 0 80 54" className="h-12 w-16">
          <path d="M 14 44 C 52 44, 28 10, 66 10" fill="none" stroke="#171D18" strokeWidth="2.5" />
          <line x1="14" y1="44" x2="48" y2="44" stroke="#82C8E5" strokeWidth="1.5" />
          <line x1="66" y1="10" x2="32" y2="10" stroke="#82C8E5" strokeWidth="1.5" />
          <circle cx="48" cy="44" r="2.8" fill="#23749E" />
          <circle cx="32" cy="10" r="2.8" fill="#93C572" />
        </svg>
      );
    default:
      return null;
  }
};

// Real UI Component Preview applying the selected motion to an actual UI widget
const MotionUIPreview: React.FC<{ id: string; cycle: number }> = ({ id, cycle }) => {
  const t = Math.min(1, cycle / 0.72);
  const loopT = cycle;

  const bezier = (x1: number, y1: number, x2: number, y2: number, u: number) => {
    let s = u;
    for (let i = 0; i < 5; i++) {
      const x = 3 * (1 - s) * (1 - s) * s * x1 + 3 * (1 - s) * s * s * x2 + s * s * s;
      const dx = 3 * (1 - s) * (1 - s) * x1 + 6 * (1 - s) * s * (x2 - x1) + 3 * s * s * (1 - x2);
      if (Math.abs(dx) < 1e-4) break;
      s = Math.min(1, Math.max(0, s - (x - u) / dx));
    }
    return 3 * (1 - s) * (1 - s) * s * y1 + 3 * (1 - s) * s * s * y2 + s * s * s;
  };

  const renderToastSlide = (p: number, badge = '새 알림') => (
    <div
      className="flex items-center gap-2 rounded-xl border border-[#171D18]/15 bg-white px-3 py-2 shadow-xs w-48"
      style={{
        transform: `translateX(${(p - 0.5) * 28}px)`,
      }}
    >
      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#93C572]" />
      <div className="min-w-0 flex-1 text-left">
        <div className="truncate text-[10px] font-extrabold text-[#171D18]">{badge}</div>
        <div className="truncate text-[9px] text-[#4A544B]">파일 저장이 완료되었습니다</div>
      </div>
    </div>
  );

  switch (id) {
    case 'linear':
      return renderToastSlide(t, 'Linear 이동 카드');
    case 'ease-in':
      return renderToastSlide(bezier(0.42, 0, 1, 1, t), 'Ease In 카드');
    case 'ease-out':
      return renderToastSlide(bezier(0, 0, 0.2, 1, t), 'Ease Out 카드');
    case 'ease-in-out':
      return renderToastSlide(bezier(0.42, 0, 0.58, 1, t), 'Ease In Out 카드');
    case 'spring': {
      const p = t >= 1 ? 1 : 1 - Math.exp(-5.5 * t) * Math.cos(13 * t);
      return (
        <div
          className="rounded-xl bg-[#171D18] px-3.5 py-2 text-[11px] font-extrabold text-[#93C572] shadow-sm"
          style={{ transform: `scale(${0.7 + 0.3 * p})` }}
        >
          ✓ Spring 결제 완료
        </div>
      );
    }
    case 'bounce': {
      const n1 = 7.5625;
      const d1 = 2.75;
      let p = 0;
      if (t < 1 / d1) p = n1 * t * t;
      else if (t < 2 / d1) { const u = t - 1.5 / d1; p = n1 * u * u + 0.75; }
      else if (t < 2.5 / d1) { const u = t - 2.25 / d1; p = n1 * u * u + 0.9375; }
      else { const u = t - 2.625 / d1; p = n1 * u * u + 0.984375; }
      return (
        <div
          className="rounded-xl border border-[#171D18]/15 bg-[#93C572] px-3.5 py-1.5 text-[11px] font-extrabold text-[#171D18]"
          style={{ transform: `translateY(${-(1 - p) * 20}px)` }}
        >
          메시지 도착! (Bounce)
        </div>
      );
    }
    case 'overshoot': {
      const p = bezier(0.34, 1.56, 0.64, 1, t);
      return (
        <div
          className="rounded-xl bg-[#89CFF0] px-3.5 py-1.5 text-[11px] font-extrabold text-[#171D18]"
          style={{ transform: `scale(${0.65 + 0.35 * p})` }}
        >
          장바구니 담기!
        </div>
      );
    }
    case 'anticipation': {
      const s = 2.2;
      const raw = t * t * ((s + 1) * t - s);
      const p = raw < 0 ? raw * 0.6 : Math.min(1, raw);
      return renderToastSlide(p, '당겼다 출발 (Anticipation)');
    }
    case 'elastic': {
      const c4 = (2 * Math.PI) / 3;
      const p = t === 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -9 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
      return (
        <div
          className="rounded-xl bg-[#93C572] px-3.5 py-1.5 text-[11px] font-extrabold text-[#171D18]"
          style={{ transform: `scale(${0.75 + 0.25 * p})` }}
        >
          고무줄 탄성 버튼
        </div>
      );
    }
    case 'steps': {
      const p = Math.floor(t * 5) / 5;
      return (
        <div className="w-44 space-y-1">
          <div className="flex justify-between font-mono text-[9px] font-bold text-[#171D18]">
            <span>프레임 단계 로딩</span>
            <span>{Math.round(p * 100)}%</span>
          </div>
          <div className="h-2.5 w-full rounded bg-[#EFEFD9] overflow-hidden">
            <div className="h-full bg-[#171D18]" style={{ width: `${p * 100}%` }} />
          </div>
        </div>
      );
    }
    case 'fade-in':
      return (
        <div
          className="rounded-xl border border-[#171D18]/15 bg-white px-3.5 py-2 text-[11px] font-bold shadow-xs"
          style={{ opacity: bezier(0, 0, 0.2, 1, t) }}
        >
          서서히 나타나는 팝업 카드
        </div>
      );
    case 'slide-up':
      return (
        <div
          className="w-44 rounded-t-xl border border-[#171D18]/15 bg-[#171D18] px-3 py-2 text-center text-[10px] font-bold text-[#F5F5DC]"
          style={{
            opacity: Math.min(1, t * 1.4),
            transform: `translateY(${(1 - bezier(0, 0, 0.2, 1, t)) * 22}px)`,
          }}
        >
          ▲ 바텀 시트 올라옴
        </div>
      );
    case 'scale-in':
      return (
        <div
          className="rounded-xl border-2 border-[#171D18] bg-white px-3.5 py-1.5 text-[11px] font-extrabold shadow-sm"
          style={{
            opacity: Math.min(1, t * 1.6),
            transform: `scale(${0.55 + 0.45 * bezier(0, 0, 0.2, 1, t)})`,
          }}
        >
          확인 모달 열림
        </div>
      );
    case 'zoom-in':
      return (
        <div className="h-12 w-44 overflow-hidden rounded-xl border border-[#171D18]/15 bg-[#89CFF0]/40 flex items-center justify-center">
          <div
            className="text-[11px] font-extrabold text-[#171D18]"
            style={{ transform: `scale(${0.8 + 0.35 * bezier(0, 0, 0.2, 1, t)})` }}
          >
            상품 썸네일 줌인 🔍
          </div>
        </div>
      );
    case 'flip':
      return (
        <div
          className="rounded-xl border border-[#171D18]/20 px-4 py-2 text-[11px] font-extrabold"
          style={{
            backgroundColor: t < 0.5 ? '#FFFFFF' : '#93C572',
            transform: `perspective(260px) rotateY(${bezier(0.4, 0, 0.2, 1, t) * 180}deg)`,
          }}
        >
          <span style={{ display: 'inline-block', transform: t >= 0.5 ? 'scaleX(-1)' : undefined }}>
            {t < 0.5 ? '앞면: 포인트 카드' : '뒷면: 바코드 9402'}
          </span>
        </div>
      );
    case 'rotate':
      return (
        <div className="flex items-center gap-2 text-[11px] font-bold">
          <div
            className="h-6 w-6 rounded-full border-2 border-[#23749E] border-t-transparent"
            style={{ transform: `rotate(${loopT * 360}deg)` }}
          />
          <span>동기화 새로고침 중...</span>
        </div>
      );
    case 'blur-in':
      return (
        <div
          className="rounded-xl border border-[#171D18]/15 bg-white px-3.5 py-2 text-[11px] font-extrabold"
          style={{
            filter: `blur(${(1 - bezier(0, 0, 0.2, 1, t)) * 5}px)`,
            opacity: 0.4 + 0.6 * t,
          }}
        >
          고화질 이미지 로딩 완료
        </div>
      );
    case 'mask-reveal': {
      const p = bezier(0.16, 1, 0.3, 1, t);
      return (
        <div className="overflow-hidden">
          <div
            className="text-sm font-extrabold text-[#171D18]"
            style={{ transform: `translateY(${(1 - p) * 20}px)` }}
          >
            히어로 헤드라인 등장!
          </div>
        </div>
      );
    }
    case 'wipe': {
      const p = bezier(0.4, 0, 0.2, 1, t) * 100;
      return (
        <div className="relative h-9 w-44 overflow-hidden rounded-lg border border-[#171D18]/15 bg-[#EFEFD9] flex items-center justify-center text-[10px] font-bold">
          <span>이전 배너</span>
          <div
            className="absolute inset-y-0 left-0 bg-[#171D18] text-[#93C572] flex items-center justify-center overflow-hidden whitespace-nowrap"
            style={{ width: `${p}%` }}
          >
            새 배너 전환됨
          </div>
        </div>
      );
    }
    case 'push': {
      const p = bezier(0.4, 0, 0.2, 1, t);
      return (
        <div className="relative h-9 w-44 overflow-hidden rounded-lg border border-[#171D18]/15 bg-white text-[10px] font-bold">
          <div
            className="absolute inset-0 bg-[#EFEFD9] flex items-center justify-center"
            style={{ transform: `translateX(${-p * 100}%)` }}
          >
            1단계 페이지
          </div>
          <div
            className="absolute inset-0 bg-[#89CFF0] flex items-center justify-center"
            style={{ transform: `translateX(${(1 - p) * 100}%)` }}
          >
            2단계 페이지 →
          </div>
        </div>
      );
    }
    case 'crossfade':
      return (
        <div className="relative h-9 w-44 text-[10px] font-bold">
          <div
            className="absolute inset-0 rounded-lg bg-[#EFEFD9] flex items-center justify-center"
            style={{ opacity: 1 - t }}
          >
            낮 화면 (라이트)
          </div>
          <div
            className="absolute inset-0 rounded-lg bg-[#171D18] text-[#89CFF0] flex items-center justify-center"
            style={{ opacity: t }}
          >
            밤 화면 (다크)
          </div>
        </div>
      );
    case 'morph': {
      const p = Math.sin(loopT * Math.PI);
      return (
        <div
          className="bg-[#171D18] text-[#93C572] flex items-center justify-center text-[10px] font-extrabold overflow-hidden whitespace-nowrap"
          style={{
            width: `${40 + p * 108}px`,
            height: '34px',
            borderRadius: `${20 - p * 10}px`,
          }}
        >
          {p > 0.45 ? '✓ 전송 완료 배지' : '+'}
        </div>
      );
    }
    case 'stagger':
      return (
        <div className="flex gap-1.5">
          {['1번 카드', '2번 카드', '3번 카드'].map((lbl, idx) => {
            const local = Math.min(1, Math.max(0, (t - idx * 0.18) / 0.45));
            return (
              <div
                key={lbl}
                className="rounded-lg bg-[#93C572] px-2 py-1.5 text-[9px] font-extrabold text-[#171D18]"
                style={{
                  opacity: local,
                  transform: `translateY(${(1 - local) * 10}px)`,
                }}
              >
                {lbl}
              </div>
            );
          })}
        </div>
      );
    case 'delay': {
      const p1 = Math.min(1, t / 0.5);
      const p2 = Math.min(1, Math.max(0, (t - 0.42) / 0.5));
      return (
        <div className="flex items-center gap-2 text-[10px] font-bold">
          <span className="rounded bg-[#171D18] px-2 py-1 text-white" style={{ opacity: p1 }}>
            제목 먼저
          </span>
          <span className="rounded bg-[#89CFF0] px-2 py-1 text-[#171D18]" style={{ opacity: p2 }}>
            버튼 뒤따름
          </span>
        </div>
      );
    }
    case 'loop':
      return (
        <div className="flex items-center gap-2 text-[10px] font-bold">
          <span
            className="inline-block h-4 w-4 rounded-full border-2 border-[#171D18] border-t-[#93C572]"
            style={{ transform: `rotate(${loopT * 360}deg)` }}
          />
          <span>무한 로딩 루프 실행 중</span>
        </div>
      );
    case 'yoyo': {
      const p = 0.5 - 0.5 * Math.cos(loopT * Math.PI * 2);
      return (
        <div
          className="rounded-xl bg-[#93C572] px-3 py-1.5 text-[10px] font-extrabold"
          style={{ transform: `translateX(${(p - 0.5) * 32}px)` }}
        >
          ← 왕복 뱃지 →
        </div>
      );
    }
    case 'parallax': {
      const shift = Math.sin(loopT * Math.PI * 2);
      return (
        <div className="relative h-12 w-48 overflow-hidden rounded-lg border border-[#171D18]/12 bg-[#89CFF0]/30 flex items-center justify-center">
          <div
            className="absolute left-2 text-[9px] font-bold text-[#23749E]"
            style={{ transform: `translateX(${shift * 4}px)` }}
          >
            느린 배경 레이어
          </div>
          <div
            className="relative z-10 rounded bg-[#171D18] px-2.5 py-1 text-[10px] font-bold text-[#93C572]"
            style={{ transform: `translateX(${shift * 14}px)` }}
          >
            빠른 전경 카드
          </div>
        </div>
      );
    }
    case 'squash': {
      const p = Math.abs(Math.sin(loopT * Math.PI * 2));
      const impact = p < 0.15 ? 1 - p / 0.15 : 0;
      const sy = 1 - impact * 0.22 + (p > 0.4 ? 0.1 : 0);
      const sx = 1 + impact * 0.18 - (p > 0.4 ? 0.06 : 0);
      return (
        <div
          className="rounded-xl bg-[#171D18] px-3.5 py-1.5 text-[10px] font-extrabold text-[#93C572]"
          style={{ transform: `translateY(${-p * 12}px) scale(${sx}, ${sy})` }}
        >
          쫀득한 젤리 버튼
        </div>
      );
    }
    case 'follow-through': {
      const ang = Math.sin(loopT * Math.PI * 2) * 14;
      return (
        <div className="flex items-center gap-2 rounded-lg bg-white border border-[#171D18]/15 px-3 py-1.5 text-[10px] font-bold">
          <span>알림 벨</span>
          <span className="inline-block origin-top text-sm" style={{ transform: `rotate(${ang}deg)` }}>
            🔔
          </span>
        </div>
      );
    }
    case 'arc-path': {
      const x = (t - 0.5) * 90;
      const y = -Math.sin(t * Math.PI) * 16 + 6;
      return (
        <div className="relative flex w-44 items-center justify-between text-[10px] font-bold">
          <span>상품</span>
          <span
            className="rounded-full bg-[#93C572] px-2 py-0.5 text-[9px]"
            style={{ transform: `translate(${x}px, ${y}px)` }}
          >
            +1
          </span>
          <span>🛒 장바구니</span>
        </div>
      );
    }
    case 'shake': {
      const s = t < 0.55 ? Math.sin(t * 48) * 6 : 0;
      return (
        <div
          className="rounded-lg border-2 border-rose-500 bg-rose-50 px-3 py-1.5 text-[10px] font-extrabold text-rose-600"
          style={{ transform: `translateX(${s}px)` }}
        >
          ⚠ 비밀번호가 틀렸습니다!
        </div>
      );
    }
    case 'pulse': {
      const s = 1 + Math.sin(loopT * Math.PI * 2) * 0.1;
      return (
        <div
          className="rounded-full bg-[#93C572] px-3.5 py-1.5 text-[10px] font-extrabold text-[#171D18]"
          style={{ transform: `scale(${s})` }}
        >
          ● LIVE 실시간 중계 중
        </div>
      );
    }
    case 'float':
      return (
        <div
          className="rounded-xl border border-[#171D18]/15 bg-white px-3.5 py-1.5 text-[10px] font-extrabold shadow-sm"
          style={{ transform: `translateY(${Math.sin(loopT * Math.PI * 2) * 5}px)` }}
        >
          ☁ 둥둥 떠있는 배지
        </div>
      );
    case 'typewriter': {
      const msg = 'AI 응답 작성 중...';
      return (
        <div className="rounded-lg bg-[#171D18] px-3 py-1.5 font-mono text-[10px] font-bold text-[#93C572]">
          {msg.slice(0, Math.floor(t * (msg.length + 1)))}▌
        </div>
      );
    }
    case 'count-up':
      return (
        <div className="text-center">
          <div className="font-mono text-base font-extrabold tabular-nums text-[#171D18]">
            ₩{Math.round(bezier(0, 0, 0.2, 1, t) * 48200).toLocaleString()}
          </div>
          <div className="text-[9px] text-[#4A544B]">실시간 누적 매출</div>
        </div>
      );
    case 'draw-on':
      return (
        <div className="flex items-center gap-2 text-[10px] font-bold">
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path
              d="M 5 15 L 11 21 L 23 8"
              fill="none"
              stroke="#457828"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="30"
              strokeDashoffset={(1 - t) * 30}
            />
          </svg>
          <span>서명·완료 체크 그리기</span>
        </div>
      );
    case 'shared-element': {
      const p = bezier(0.4, 0, 0.2, 1, t);
      return (
        <div
          className="rounded-lg bg-[#89CFF0] border border-[#171D18]/15 flex items-center justify-center text-[10px] font-extrabold overflow-hidden"
          style={{ width: `${70 + p * 110}px`, height: `${24 + p * 22}px` }}
        >
          {p > 0.5 ? '상세 헤더로 확장됨' : '미니 썸네일'}
        </div>
      );
    }
    case 'ripple':
      return (
        <div className="relative flex items-center justify-center">
          <div
            className="absolute rounded-xl border-2 border-[#89CFF0]"
            style={{ width: `${92 + loopT * 42}px`, height: `${28 + loopT * 18}px`, opacity: 1 - loopT }}
          />
          <div className="rounded-xl bg-[#171D18] px-3.5 py-1.5 text-[10px] font-bold text-white">
            클릭 파동 버튼
          </div>
        </div>
      );
    case 'orbit': {
      const ang = loopT * Math.PI * 2;
      return (
        <div className="relative flex items-center justify-center rounded-xl bg-white border border-[#171D18]/12 px-4 py-2 text-[10px] font-bold">
          <span>알림 아이콘</span>
          <span
            className="ml-2 inline-block h-2.5 w-2.5 rounded-full bg-[#23749E]"
            style={{ transform: `translate(${Math.cos(ang) * 6}px, ${Math.sin(ang) * 6}px)` }}
          />
        </div>
      );
    }
    case 'wiggle':
      return (
        <div
          className="rounded-xl bg-[#93C572] px-3.5 py-1.5 text-[10px] font-extrabold text-[#171D18]"
          style={{ transform: `rotate(${Math.sin(loopT * Math.PI * 6) * 5}deg)` }}
        >
          🎁 쿠폰 받기 흔들림
        </div>
      );
    case 'shimmer':
      return (
        <div className="relative w-44 overflow-hidden rounded-lg border border-[#171D18]/12 bg-[#EFEFD9] p-2">
          <div className="h-2 w-24 rounded bg-white/80" />
          <div className="mt-1 h-2 w-32 rounded bg-white/80" />
          <div
            className="absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-white/90 to-transparent"
            style={{ transform: `translateX(${loopT * 200 - 40}px)` }}
          />
        </div>
      );
    case 'cubic-bezier': {
      const p = bezier(0.16, 1, 0.3, 1, t);
      return renderToastSlide(p, '커스텀 베지어 (0.16, 1, 0.3, 1)');
    }
    default:
      return null;
  }
};

const ExtraMotionStage: React.FC<{ id: string; cycle: number }> = ({ id, cycle }) => {
  const t = Math.min(1, cycle / 0.72);
  switch (id) {
    case 'scramble': {
      const word = 'DESIGN';
      const chars = 'AX9#K2';
      const locked = Math.floor(t * 7);
      const text = word
        .split('')
        .map((c, i) => (i < locked ? c : chars[(i + Math.floor(cycle * 24)) % chars.length]))
        .join('');
      return <span className="font-mono text-sm font-bold tracking-widest text-[#89CFF0]">{text}</span>;
    }
    case 'rotator': {
      const words = ['레이아웃', '타이포', '모션'];
      return (
        <span className="text-xs font-bold">
          정확한{' '}
          <span className="rounded bg-[#93C572] px-2 py-0.5 text-[#171D18]">
            {words[Math.floor(cycle * 3) % 3]}
          </span>
        </span>
      );
    }
    case 'split-flap':
      return (
        <div className="flex gap-1 font-mono text-sm font-extrabold">
          {['U', 'I', '4', '2'].map((c, i) => (
            <span key={i} className="relative rounded bg-[#2B342C] px-1.5 py-0.5 text-[#93C572]">
              {c}
              <span className="absolute inset-x-0 top-1/2 h-px bg-[#171D18]" />
            </span>
          ))}
        </div>
      );
    case 'shiny':
      return (
        <span
          className="text-sm font-extrabold bg-clip-text text-transparent"
          style={{
            backgroundImage: `linear-gradient(90deg, #89CFF0 ${cycle * 100 - 20}%, #FFFFFF ${cycle * 100}%, #89CFF0 ${cycle * 100 + 20}%)`,
          }}
        >
          SHINY TEXT
        </span>
      );
    case 'highlight':
      return (
        <span className="relative text-xs font-bold px-1">
          <span
            className="absolute inset-y-0 left-0 rounded bg-[#93C572]"
            style={{ width: `${t * 100}%` }}
          />
          <span className={`relative z-10 ${t > 0.5 ? 'text-[#171D18]' : 'text-[#F5F5DC]'}`}>
            형광펜 강조
          </span>
        </span>
      );
    case 'glitch':
      return (
        <span className="relative font-mono text-sm font-extrabold">
          <span className="text-[#F5F5DC]">GLITCH</span>
          <span
            className="absolute left-0 top-0 text-[#89CFF0] opacity-70"
            style={{ transform: `translate(${Math.sin(cycle * 40) * 2}px, -1px)` }}
          >
            GLITCH
          </span>
        </span>
      );
    case 'marquee':
      return (
        <div className="w-full overflow-hidden">
          <div className="animate-ui-marquee flex w-max gap-4 whitespace-nowrap font-mono text-xs font-bold text-[#93C572]">
            <span>MARQUEE FLOW ·</span>
            <span>MARQUEE FLOW ·</span>
            <span>MARQUEE FLOW ·</span>
          </div>
        </div>
      );
    case 'expo': {
      const p = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      return (
        <div className="relative w-28 h-5 flex items-center">
          <div className="h-0.5 w-full bg-white/25" />
          <div
            className="absolute left-0 h-3 w-3 rounded-full bg-[#93C572]"
            style={{ transform: `translateX(${p * 96}px)` }}
          />
        </div>
      );
    }
    default:
      return null;
  }
};
