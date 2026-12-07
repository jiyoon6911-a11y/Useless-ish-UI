import React, { useEffect, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';

interface ShowcaseInspection {
  title: string;
  terms: string;
  target: string;
}

export const HeroSection: React.FC = () => {
  const [hovered, setHovered] = useState<ShowcaseInspection | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [springOn, setSpringOn] = useState(true);
  const [rippleKey, setRippleKey] = useState(0);
  const [countPct, setCountPct] = useState(92);

  useEffect(() => {
    const id = setInterval(() => {
      setCountPct((p) => (p === 92 ? 98 : p === 98 ? 86 : 92));
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const inspect = (info: ShowcaseInspection) => ({
    onMouseEnter: () => setHovered(info),
    onMouseLeave: () => setHovered(null),
    onFocus: () => setHovered(info),
  });

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#171D18]/10 bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-12">
        {/* Top Intro Header with Interactive Styled & Motion Typography */}
        <div
          {...inspect({
            title: '메인 타이틀 타이포그래피',
            terms: '청키 디스플레이 · 글자별 스프링 바운스 · 네오 브루탈 그림자 · 형광펜 강조',
            target: 'components-style',
          })}
          className="group/title mx-auto max-w-3xl text-center"
        >
          <p className="inline-block text-sm font-extrabold tracking-wide text-[#171D18] sm:text-base">
            <span className="relative inline-block px-2 py-0.5">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0.5 h-2.5 bg-[#89CFF0]/65 transition-all duration-300 group-hover/title:h-full"
              />
              <span className="relative z-10">알아두면 쓸데없는 신기한 UI사전</span>
            </span>
          </p>

          <h1 className="mt-4 flex flex-wrap items-center justify-center gap-1 sm:gap-2 text-5xl font-black tracking-tight text-[#171D18] sm:text-7xl lg:text-[84px] leading-none select-none">
            {[
              { ch: '알', shadow: '#89CFF0', rot: '-rotate-2' },
              { ch: '쓸', shadow: '#93C572', rot: 'rotate-2' },
              { ch: '신', shadow: '#82C8E5', rot: '-rotate-1' },
              { ch: '잡', shadow: '#89CFF0', rot: 'rotate-2' },
            ].map((item, idx) => (
              <span
                key={item.ch}
                style={{
                  textShadow: `4px 4px 0px ${item.shadow}`,
                  transition: 'transform 320ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                  transitionDelay: `${idx * 15}ms`,
                }}
                className={`inline-block cursor-default hover:-translate-y-2.5 hover:scale-110 ${item.rot}`}
              >
                {item.ch}
              </span>
            ))}
            <span
              style={{
                transition: 'transform 340ms cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
              className="ml-1.5 inline-flex items-center rounded-xl border-[3px] border-[#171D18] bg-[#93C572] px-3.5 py-1.5 text-4xl sm:text-6xl lg:text-[68px] font-black text-[#171D18] shadow-[5px_5px_0px_#171D18] -rotate-2 hover:rotate-2 hover:-translate-y-2 hover:scale-105 cursor-default"
            >
              UI
            </span>
          </h1>

          <p className="mt-6 text-xl font-extrabold leading-snug tracking-tight text-[#171D18] sm:text-2xl text-balance">
            아직도 AI에게 &ldquo;느낌 있게, 모던하게&rdquo;라고 추상적으로 설명 하세요?
          </p>
          <p className="mt-2 text-base font-medium leading-relaxed text-[#4A544B] sm:text-lg text-balance">
            이젠 원하는 화면과 움직임을 정확한 디자인 용어로 골라 요청해보세요!
          </p>
        </div>

        {/* Live Design Showpiece Bento Grid (Final Integrated Result) */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* 1. Glassmorphism + Editorial Serif + Blob + 3D Tilt */}
          <div
            {...inspect({
              title: '유리 질감 + 에디토리얼 조형',
              terms: '글래스모피즘 · 에디토리얼 세리프 · 모핑 블롭 · 3D 틸트',
              target: 'components-style',
            })}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const px = (e.clientX - r.left) / r.width - 0.5;
              const py = (e.clientY - r.top) / r.height - 0.5;
              setTilt({ rx: -py * 12, ry: px * 12 });
            }}
            onPointerLeave={() => {
              setTilt({ rx: 0, ry: 0 });
              setHovered(null);
            }}
            onClick={() => jumpTo('components-style')}
            className="group relative md:col-span-5 min-h-[250px] overflow-hidden rounded-3xl border border-[#171D18]/12 bg-[#F5F5DC] p-5 flex flex-col justify-between cursor-pointer"
          >
            {/* Moving Morphing Blobs behind Glass */}
            <div
              aria-hidden="true"
              className="animate-ui-blob pointer-events-none absolute -right-8 -top-8 h-40 w-40 bg-[#93C572]"
            />
            <div
              aria-hidden="true"
              className="animate-ui-float pointer-events-none absolute bottom-4 left-6 h-28 w-28 rounded-full bg-[#89CFF0]"
            />

            {/* Translucent 3D Tilt Glass Card */}
            <div
              style={{
                transform: `perspective(800px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative z-10 flex-1 rounded-2xl border border-white/80 bg-white/55 backdrop-blur-md p-5 flex flex-col justify-between shadow-sm"
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-[#4A544B]">
                <span className="font-serif italic text-xs text-[#171D18]">Editorial Display</span>
                <span className="font-mono text-[10px]">01 · GLASS + TILT</span>
              </div>

              <div className="my-3">
                <div className="font-serif text-3xl font-bold italic leading-none tracking-tight text-[#171D18]">
                  Design Language
                </div>
                <div className="mt-2 text-sm font-extrabold text-[#171D18]">
                  <span className="bg-[#93C572]/70 px-1">형광펜 강조</span>와 세리프 조형
                </div>
              </div>

              <div className="text-[11px] font-semibold text-[#2F3830]">
                커서를 올리면 입체 틸트와 유리 블러가 반응합니다
              </div>
            </div>

            {/* Hover Effect Reveal Tooltip */}
            <div className="pointer-events-none relative z-20 mt-3 flex items-center justify-between rounded-xl bg-[#171D18] px-3 py-1.5 text-[11px] font-bold text-[#93C572] opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
              <span>글래스모피즘 · 에디토리얼 타이포 · 3D 틸트</span>
              <span>↗</span>
            </div>
          </div>

          {/* 2. Neo-Brutalism + Outline Typography + Spring Toggle + Shimmer */}
          <div
            {...inspect({
              title: '네오 브루탈리즘 + 스프링 컨트롤',
              terms: '네오 브루탈리즘 · 아웃라인 타이포 · 스프링 토글 · 스켈레톤 시머',
              target: 'components-style',
            })}
            className="group relative md:col-span-4 min-h-[250px] rounded-none border-2 border-[#171D18] bg-[#93C572] p-5 shadow-[6px_6px_0px_#171D18] flex flex-col justify-between transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-extrabold text-[#171D18]">
                02 · NEO-BRUTALISM
              </span>
              <button
                type="button"
                onClick={() => setSpringOn((v) => !v)}
                aria-label="스프링 토글 스위치"
                className={`relative h-7 w-13 rounded-full border-2 border-[#171D18] transition-colors cursor-pointer ${
                  springOn ? 'bg-white' : 'bg-[#F5F5DC]'
                }`}
              >
                <span
                  style={{ transition: 'transform 340ms cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                  className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-[#171D18] ${
                    springOn ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="my-2">
              <div
                className="text-4xl font-black tracking-tighter leading-none"
                style={{ WebkitTextStroke: '1.5px #171D18', color: springOn ? '#FFFFFF' : 'transparent' }}
              >
                OUTLINE TYPE
              </div>
              <div className="mt-2 text-xs font-extrabold text-[#171D18]">
                두꺼운 외곽선 + 스프링 탄성 토글 ({springOn ? 'ON' : 'OFF'})
              </div>
            </div>

            {/* Shimmer Skeleton Bar inside */}
            <div className="space-y-2">
              <div className="relative h-4 w-full overflow-hidden rounded border border-[#171D18] bg-white/80">
                <div className="animate-ui-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-[#89CFF0]/80 to-transparent" />
              </div>
              <div className="flex items-center justify-between rounded bg-[#171D18] px-2.5 py-1 text-[10px] font-bold text-[#93C572] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span>네오 브루탈 · 아웃라인 · 스프링 · 시머</span>
                <span>↗</span>
              </div>
            </div>
          </div>

          {/* 3. Claymorphism + Progress Ring + Pulse + Ripple */}
          <div
            {...inspect({
              title: '클레이모피즘 + 데이터 모션',
              terms: '클레이모피즘 · 카운트업 게이지 · 펄스 · 리플 파동',
              target: 'motion-42',
            })}
            onClick={() => setRippleKey((k) => k + 1)}
            style={{
              boxShadow:
                'inset -6px -7px 14px rgba(35,116,158,0.28), inset 6px 7px 14px rgba(255,255,255,0.82), 0 14px 28px rgba(23,29,24,0.08)',
            }}
            className="group relative md:col-span-3 min-h-[250px] overflow-hidden rounded-[28px] bg-[#89CFF0] p-5 flex flex-col justify-between cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-extrabold text-[#171D18]">
                03 · CLAY + RING
              </span>
              <span className="relative flex h-5 w-5 items-center justify-center">
                <span className="animate-ui-pulse-scale h-4 w-4 rounded-full bg-white/80" />
                <span className="absolute h-2 w-2 rounded-full bg-[#171D18]" />
              </span>
            </div>

            <div className="my-2 flex flex-col items-center">
              <div className="relative flex h-20 w-20 items-center justify-center">
                <svg viewBox="0 0 36 36" className="h-20 w-20 -rotate-90">
                  <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="4" />
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="#171D18"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={`${(countPct / 100) * 88} 88`}
                    style={{ transition: 'stroke-dasharray 700ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                  />
                </svg>
                <span className="absolute font-mono text-base font-extrabold tabular-nums text-[#171D18]">
                  {countPct}%
                </span>
              </div>
              <div className="mt-1 text-xs font-extrabold text-[#171D18]">
                클릭 시 리플 + 카운트업
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <span
                key={rippleKey}
                className="animate-ui-ripple pointer-events-none absolute h-7 w-24 rounded-full border-2 border-white"
              />
              <div className="w-full rounded-xl bg-[#171D18] px-2.5 py-1 text-center text-[10px] font-bold text-[#89CFF0] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                클레이모피즘 · 펄스 · 리플
              </div>
            </div>
          </div>

          {/* 4. Dark Contrast + Monospace / Neon Type + Kinetic Marquee + Stagger Bars */}
          <div
            {...inspect({
              title: '키네틱 타이포그래피 + 스태거 차트',
              terms: '네온 · 모노스페이스 · 키네틱 마키 · 스태거 바',
              target: 'motion-42',
            })}
            onClick={() => jumpTo('motion-42')}
            className="group relative md:col-span-7 overflow-hidden rounded-3xl bg-[#171D18] p-5 text-[#F5F5DC] flex flex-col justify-between cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold text-[#89CFF0]">
                04 · KINETIC TYPOGRAPHY &amp; DATA
              </span>
              <span
                className="font-mono text-xs font-extrabold text-[#89CFF0]"
                style={{ textShadow: '0 0 10px #89CFF0' }}
              >
                NEON MONO
              </span>
            </div>

            {/* Kinetic Marquee Banner */}
            <div className="my-4 overflow-hidden border-y border-white/15 py-2.5">
              <div className="animate-ui-marquee flex w-max gap-6 whitespace-nowrap font-mono text-sm font-extrabold tracking-wider text-[#93C572]">
                <span>BENTO GRID ·</span>
                <span>EASE OUT ·</span>
                <span>GLASSMORPHISM ·</span>
                <span>SPRING PHYSICS ·</span>
                <span>SWISS TYPE ·</span>
                <span>MAGNETIC CTA ·</span>
                <span>BENTO GRID ·</span>
                <span>EASE OUT ·</span>
                <span>GLASSMORPHISM ·</span>
                <span>SPRING PHYSICS ·</span>
              </div>
            </div>

            <div className="flex items-end justify-between gap-4">
              <div className="flex items-end gap-1.5 h-10">
                {[42, 78, 55, 95, 68, 88].map((h, idx) => (
                  <div
                    key={idx}
                    style={{ height: `${h}%` }}
                    className={`w-3 rounded-t-xs transition-all duration-300 group-hover:scale-y-110 origin-bottom ${
                      idx % 2 === 0 ? 'bg-[#93C572]' : 'bg-[#89CFF0]'
                    }`}
                  />
                ))}
              </div>
              <div className="rounded-lg bg-white/10 px-3 py-1 text-[10px] font-bold text-[#93C572] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                네온 사인 · 키네틱 마키 · 막대 차트 ↗
              </div>
            </div>
          </div>

          {/* 5. Spotlight Cursor + Float + Magnetic Button */}
          <div
            {...inspect({
              title: '커서 반응 + 마그네틱 인터랙션',
              terms: '커서 스포트라이트 · 플로팅 모션 · 마그네틱 버튼',
              target: 'interactions',
            })}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setSpotlight({
                x: ((e.clientX - r.left) / r.width) * 100,
                y: ((e.clientY - r.top) / r.height) * 100,
                active: true,
              });
            }}
            onPointerLeave={() => {
              setSpotlight((s) => ({ ...s, active: false }));
              setHovered(null);
            }}
            style={{
              backgroundImage: spotlight.active
                ? `radial-gradient(220px circle at ${spotlight.x}% ${spotlight.y}%, rgba(147, 197, 114, 0.48), transparent 70%)`
                : undefined,
            }}
            className="group relative md:col-span-5 rounded-3xl border border-[#171D18]/15 bg-[#F5F5DC] p-5 flex flex-col justify-between transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold text-[#4A544B]">
                05 · CURSOR &amp; MAGNETIC
              </span>
              <span className="animate-ui-float inline-block rounded-lg border border-[#171D18]/15 bg-white px-2.5 py-1 text-[10px] font-extrabold text-[#171D18] shadow-xs">
                Float 뱃지
              </span>
            </div>

            <div className="my-3">
              <div className="text-base font-extrabold text-[#171D18]">
                모든 화면 요소가 살아 움직이는 백과사전
              </div>
              <p className="mt-1 text-xs text-[#4A544B]">
                스포트라이트 조명, 둥둥 떠다니는 플로팅, 커서를 따라오는 마그네틱 버튼까지 한 번에 체험하세요.
              </p>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold text-[#171D18] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                스포트라이트 · 플로트 · 마그네틱
              </span>

              <button
                type="button"
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setMagnet({
                    x: (e.clientX - r.left - r.width / 2) * 0.25,
                    y: (e.clientY - r.top - r.height / 2) * 0.25,
                  });
                }}
                onMouseLeave={() => setMagnet({ x: 0, y: 0 })}
                onClick={() => jumpTo('layout-nav')}
                style={{
                  transform: `translate(${magnet.x.toFixed(1)}px, ${magnet.y.toFixed(1)}px)`,
                  transition: 'transform 160ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#171D18] px-4 py-2.5 text-xs font-extrabold text-[#93C572] cursor-pointer whitespace-nowrap"
              >
                <span>사전 전체 둘러보기</span>
                <ArrowDownRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Live Cursor Hover Inspection Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#171D18]/10 pt-3 text-xs">
          <div className="font-bold text-[#171D18]">
            {hovered ? hovered.title : '위 화면 요소 위에 마우스를 올려보세요'}
          </div>
          <div className="font-mono text-[11px] font-semibold text-[#23749E]">
            {hovered
              ? `적용된 디자인·모션: ${hovered.terms}`
              : '벤토 그리드 · 글래스모피즘 · 네오 브루탈 · 클레이모피즘 · 키네틱 · 마그네틱'}
          </div>
        </div>
      </div>
    </section>
  );
};
