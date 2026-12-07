import React, { useState } from 'react';
import { X } from 'lucide-react';

export const InteractionGallery: React.FC = () => {
  const [mag, setMag] = useState({ x: 0, y: 0 });
  const [labelPos, setLabelPos] = useState({ x: 50, y: 40, on: false });
  const [grabPos, setGrabPos] = useState({ x: 50, y: 40, on: false, down: false });
  const [trail, setTrail] = useState<{ x: number; y: number }[]>([
    { x: 40, y: 40 },
    { x: 52, y: 44 },
    { x: 64, y: 48 },
  ]);
  const [followPos, setFollowPos] = useState({ x: 60, y: 50 });
  const [spot, setSpot] = useState({ x: 60, y: 40, on: false });
  const [blendPos, setBlendPos] = useState({ x: 65, y: 44 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  // Scroll mini sandboxes
  const [paraScroll, setParaScroll] = useState(0);
  const [expandScroll, setExpandScroll] = useState(25);
  const [revealScroll, setRevealScroll] = useState(50);

  // Image effects
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [beforeAfter, setBeforeAfter] = useState(50);
  const [magLens, setMagLens] = useState({ x: 50, y: 45, on: false });
  const [accIdx, setAccIdx] = useState(0);
  const [pinKey, setPinKey] = useState<'a' | 'b'>('a');
  const [halftoneDense, setHalftoneDense] = useState(false);
  const [bgToggle, setBgToggle] = useState<Record<number, boolean>>({});
  const toggleBg = (idx: number) => setBgToggle((prev) => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <section id="interactions" className="border-b border-[#171D18]/10 bg-white py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-12">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#171D18] sm:text-3xl">
            06. 커서·스크롤·배경
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#4A544B]">
            마우스 움직임과 스크롤, 이미지·배경 연출을 직접 만지며 움직임과 디자인을 확인하세요
          </p>
        </div>

        {/* A. 커서 & 호버 효과 10종 (모두 개별) */}
        <div>
          <h3 className="text-sm font-extrabold text-[#171D18] mb-3">커서 &amp; 호버 효과 (10종 개별)</h3>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-4">
            {/* 1. Magnetic Button */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setMag({
                    x: (e.clientX - r.left - r.width / 2) * 0.35,
                    y: (e.clientY - r.top - r.height / 2) * 0.35,
                  });
                }}
                onMouseLeave={() => setMag({ x: 0, y: 0 })}
                className="flex h-28 items-center justify-center rounded-xl bg-white border border-[#171D18]/10"
              >
                <button
                  type="button"
                  style={{ transform: `translate(${mag.x}px, ${mag.y}px)` }}
                  className="rounded-xl bg-[#171D18] px-4 py-2 text-xs font-bold text-[#93C572] transition-transform duration-150 cursor-pointer"
                >
                  자석 버튼
                </button>
              </div>
              <div className="mt-2 text-xs font-extrabold">01. 마그네틱 버튼 (Magnetic)</div>
              <div className="text-[11px] text-[#4A544B]">커서 가까이 가면 자석처럼 끌려옴</div>
            </div>

            {/* 2. Cursor Label */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setLabelPos({ x: e.clientX - r.left, y: e.clientY - r.top, on: true });
                }}
                onMouseLeave={() => setLabelPos((p) => ({ ...p, on: false }))}
                className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl bg-[#89CFF0]/25 border border-[#171D18]/10 cursor-none"
              >
                <span className="text-xs font-bold text-[#171D18]">커서 올려보기</span>
                {labelPos.on && (
                  <span
                    style={{ left: labelPos.x, top: labelPos.y }}
                    className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#171D18] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#93C572]"
                  >
                    VIEW
                  </span>
                )}
              </div>
              <div className="mt-2 text-xs font-extrabold">02. 커서 라벨 (Cursor Label)</div>
              <div className="text-[11px] text-[#4A544B]">커서가 VIEW 같은 글자 뱃지로 변함</div>
            </div>

            {/* 3. Grab Cursor */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setGrabPos((p) => ({ ...p, x: e.clientX - r.left, y: e.clientY - r.top, on: true }));
                }}
                onMouseDown={() => setGrabPos((p) => ({ ...p, down: true }))}
                onMouseUp={() => setGrabPos((p) => ({ ...p, down: false }))}
                onMouseLeave={() => setGrabPos((p) => ({ ...p, on: false, down: false }))}
                className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl bg-[#93C572]/30 border border-[#171D18]/10 cursor-none select-none"
              >
                <span className="text-xs font-bold text-[#171D18]">눌러서 드래그</span>
                {grabPos.on && (
                  <span
                    style={{ left: grabPos.x, top: grabPos.y }}
                    className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                      grabPos.down ? 'bg-[#93C572] text-[#171D18] border border-[#171D18]' : 'bg-[#171D18] text-[#89CFF0]'
                    }`}
                  >
                    {grabPos.down ? 'GRABBING' : 'DRAG'}
                  </span>
                )}
              </div>
              <div className="mt-2 text-xs font-extrabold">03. 잡기 커서 (Grab Cursor)</div>
              <div className="text-[11px] text-[#4A544B]">누를 때 DRAG → GRABBING 전환</div>
            </div>

            {/* 4. Cursor Trail */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  const nx = e.clientX - r.left;
                  const ny = e.clientY - r.top;
                  setTrail((prev) => [{ x: nx, y: ny }, ...prev.slice(0, 4)]);
                }}
                className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl bg-white border border-[#171D18]/10"
              >
                <span className="text-xs font-semibold text-[#4A544B]">움직여보세요</span>
                {trail.map((pt, idx) => (
                  <span
                    key={idx}
                    style={{
                      left: pt.x,
                      top: pt.y,
                      opacity: 1 - idx * 0.2,
                      transform: `translate(-50%, -50%) scale(${1 - idx * 0.15})`,
                    }}
                    className="pointer-events-none absolute h-4 w-4 rounded-full bg-[#93C572] border border-[#171D18]/20 transition-all duration-75"
                  />
                ))}
              </div>
              <div className="mt-2 text-xs font-extrabold">04. 커서 트레일 (Cursor Trail)</div>
              <div className="text-[11px] text-[#4A544B]">커서 뒤로 여러 개의 잔상이 남음</div>
            </div>

            {/* 5. Follow Pointer */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setFollowPos({ x: e.clientX - r.left, y: e.clientY - r.top });
                }}
                className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl bg-white border border-[#171D18]/10"
              >
                <span className="text-xs font-semibold text-[#4A544B]">지연 추종 원</span>
                <span
                  style={{ left: followPos.x, top: followPos.y }}
                  className="pointer-events-none absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#171D18] bg-[#89CFF0]/45 transition-all duration-200 ease-out"
                />
              </div>
              <div className="mt-2 text-xs font-extrabold">05. 따라오는 원 (Follow Pointer)</div>
              <div className="text-[11px] text-[#4A544B]">한 박자 늦게 부드럽게 따라오는 링</div>
            </div>

            {/* 6. Spotlight */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setSpot({ x: e.clientX - r.left, y: e.clientY - r.top, on: true });
                }}
                onMouseLeave={() => setSpot((s) => ({ ...s, on: false }))}
                className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl bg-[#171D18] text-xs font-bold text-[#F5F5DC]"
              >
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity"
                  style={{
                    opacity: spot.on ? 1 : 0.35,
                    background: `radial-gradient(90px circle at ${spot.x}px ${spot.y}px, rgba(137,207,240,0.5), transparent 80%)`,
                  }}
                />
                <span className="relative z-10">손전등 스포트라이트</span>
              </div>
              <div className="mt-2 text-xs font-extrabold">06. 스포트라이트 (Spotlight)</div>
              <div className="text-[11px] text-[#4A544B]">커서 주변만 손전등처럼 밝아짐</div>
            </div>

            {/* 7. Blend Cursor */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setBlendPos({ x: e.clientX - r.left, y: e.clientY - r.top });
                }}
                className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl bg-white border border-[#171D18]/10"
              >
                <span className="text-sm font-black tracking-wider text-[#171D18]">INVERT TEXT</span>
                <span
                  style={{ left: blendPos.x, top: blendPos.y }}
                  className="pointer-events-none absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
                />
              </div>
              <div className="mt-2 text-xs font-extrabold">07. 블렌드 커서 (Blend Cursor)</div>
              <div className="text-[11px] text-[#4A544B]">커서가 닿은 영역만 색상이 반전됨</div>
            </div>

            {/* 8. 3D Tilt Card */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5 [perspective:500px]">
              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  const px = (e.clientX - r.left) / r.width - 0.5;
                  const py = (e.clientY - r.top) / r.height - 0.5;
                  setTilt({ rx: -py * 24, ry: px * 24 });
                }}
                onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
                style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
                className="relative flex h-28 items-center justify-center rounded-xl bg-[#93C572] border border-[#171D18]/15 text-xs font-extrabold transition-transform duration-150"
              >
                <span aria-hidden="true" className="absolute right-2.5 top-2.5 h-3 w-3 rounded-sm bg-[#89CFF0] border border-[#171D18]/20" />
                3D TILT
              </div>
              <div className="mt-2 text-xs font-extrabold">08. 틸트 카드 (3D Tilt Card)</div>
              <div className="text-[11px] text-[#4A544B]">마우스 위치에 따라 카드가 입체로 기움</div>
            </div>

            {/* 9. Hover Reveal */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5 sm:col-span-2">
              <div className="group flex h-28 items-center justify-between rounded-xl bg-white border border-[#171D18]/10 px-5">
                <span className="text-sm font-extrabold text-[#171D18]">마우스를 올려 숨은 카드 보기</span>
                <div className="rounded-lg bg-[#93C572] px-3 py-1.5 text-xs font-bold opacity-0 translate-y-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
                  숨은 미리보기 등장!
                </div>
              </div>
              <div className="mt-2 text-xs font-extrabold">09. 호버 리빌 · 미리보기 (Hover Reveal)</div>
              <div className="text-[11px] text-[#4A544B]">호버만으로 숨겨진 이미지나 설명이 나타남</div>
            </div>

            {/* 10. Hover Underline */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5 sm:col-span-2">
              <div className="group flex h-28 items-center justify-center rounded-xl bg-white border border-[#171D18]/10 px-5">
                <div className="relative inline-block text-base font-extrabold text-[#171D18] after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:origin-left after:scale-x-0 after:bg-[#23749E] after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                  마우스를 올리면 왼쪽에서 밑줄이 그어집니다
                </div>
              </div>
              <div className="mt-2 text-xs font-extrabold">10. 밑줄 그리기 (Hover Underline)</div>
              <div className="text-[11px] text-[#4A544B]">호버 시 텍스트 아래 선이 부드럽게 채워짐</div>
            </div>
          </div>
        </div>

        {/* B. 스크롤 인터랙션 4종 */}
        <div>
          <h3 className="text-sm font-extrabold text-[#171D18] mb-3">스크롤 인터랙션 4종 (슬라이더·휠로 체험)</h3>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Parallax */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div className="relative h-28 overflow-hidden rounded-xl bg-[#EFEFD9] border border-[#171D18]/10 p-2">
                <div
                  className="absolute inset-x-4 top-3 h-10 rounded-lg bg-[#89CFF0]/65 p-1.5 text-[10px] font-bold"
                  style={{ transform: `translateY(${paraScroll * 0.15}px)` }}
                >
                  배경 레이어 (느림)
                </div>
                <div
                  className="relative z-10 mt-8 rounded-lg bg-[#171D18] p-2 text-[10px] font-bold text-[#93C572]"
                  style={{ transform: `translateY(${-paraScroll * 0.28}px)` }}
                >
                  전경 레이어 (빠름)
                </div>
              </div>
              <input type="range" min={0} max={100} value={paraScroll} onChange={(e) => setParaScroll(Number(e.target.value))} aria-label="패럴랙스 스크롤" className="mt-2 w-full accent-[#171D18]" />
              <div className="text-xs font-extrabold">01. 패럴랙스 (Parallax)</div>
            </div>

            {/* Scroll Expand */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div className="flex h-28 items-center justify-center rounded-xl bg-white border border-[#171D18]/10 p-2">
                <div
                  className="h-14 rounded-xl bg-[#93C572] border border-[#171D18]/15 flex items-center justify-center text-[10px] font-extrabold transition-all"
                  style={{ width: `${40 + expandScroll * 0.6}%` }}
                >
                  확장 {Math.round(40 + expandScroll * 0.6)}%
                </div>
              </div>
              <input type="range" min={0} max={100} value={expandScroll} onChange={(e) => setExpandScroll(Number(e.target.value))} aria-label="스크롤 확장" className="mt-2 w-full accent-[#171D18]" />
              <div className="text-xs font-extrabold">02. 스크롤 확장 (Scroll Expand)</div>
            </div>

            {/* Horizontal Scroll */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div className="flex h-28 items-center gap-2 overflow-x-auto rounded-xl bg-white border border-[#171D18]/10 px-2.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div key={n} className="h-16 w-20 shrink-0 rounded-lg bg-[#89CFF0]/45 border border-[#171D18]/12 flex items-center justify-center text-xs font-extrabold">
                    패널 {n}
                  </div>
                ))}
              </div>
              <div className="mt-2 text-xs font-extrabold">03. 가로 스크롤 (Horizontal)</div>
              <div className="text-[11px] text-[#4A544B]">좌우로 밀어 넘기는 가로 흐름</div>
            </div>

            {/* Scroll Text Reveal */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div className="flex h-28 flex-col justify-center rounded-xl bg-[#171D18] p-3 text-xs font-extrabold leading-relaxed">
                <span style={{ opacity: revealScroll > 10 ? 1 : 0.25 }} className="text-[#F5F5DC] transition-opacity">스크롤을 내리면</span>
                <span style={{ opacity: revealScroll > 45 ? 1 : 0.25 }} className="text-[#93C572] transition-opacity">흐릿한 문장이 한 줄씩</span>
                <span style={{ opacity: revealScroll > 80 ? 1 : 0.25 }} className="text-[#89CFF0] transition-opacity">선명하게 나타납니다.</span>
              </div>
              <input type="range" min={0} max={100} value={revealScroll} onChange={(e) => setRevealScroll(Number(e.target.value))} aria-label="텍스트 리빌" className="mt-2 w-full accent-[#171D18]" />
              <div className="text-xs font-extrabold">04. 텍스트 리빌 (Text Reveal)</div>
            </div>
          </div>
        </div>

        {/* C. 이미지 인터랙션 7종 */}
        <div>
          <h3 className="text-sm font-extrabold text-[#171D18] mb-3">이미지 인터랙션 7종</h3>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Lightbox */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="flex h-28 w-full items-center justify-center rounded-xl bg-[#89CFF0] border border-[#171D18]/12 text-xs font-extrabold text-[#171D18] cursor-pointer hover:bg-[#82C8E5] transition-colors"
              >
                클릭해 크게 확대 (라이트박스)
              </button>
              <div className="mt-2 text-xs font-extrabold">01. 라이트박스 (Lightbox)</div>
            </div>

            {/* Before / After Slider */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div className="relative h-28 overflow-hidden rounded-xl border border-[#171D18]/15">
                <div className="absolute inset-0 bg-[#93C572] p-2.5 flex items-end justify-end text-[10px] font-extrabold">AFTER</div>
                <div
                  className="absolute inset-0 bg-[#EFEFD9] p-2.5 flex items-end text-[10px] font-extrabold border-r-2 border-[#171D18]"
                  style={{ clipPath: `inset(0 ${100 - beforeAfter}% 0 0)` }}
                >
                  BEFORE
                </div>
                <input
                  type="range"
                  min={10}
                  max={90}
                  value={beforeAfter}
                  onChange={(e) => setBeforeAfter(Number(e.target.value))}
                  aria-label="비포애프터 슬라이더"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                />
              </div>
              <div className="mt-2 text-xs font-extrabold">02. 비포애프터 슬라이더</div>
            </div>

            {/* Ken Burns */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div className="h-28 overflow-hidden rounded-xl border border-[#171D18]/15">
                <div className="animate-ui-ken-burns relative h-full w-full bg-[#171D18] p-3 flex items-end text-xs font-bold text-[#F5F5DC]">
                  <span aria-hidden="true" className="absolute right-3 top-3 h-8 w-8 rounded-full bg-[#89CFF0]" />
                  <span aria-hidden="true" className="absolute right-8 top-6 h-10 w-10 rotate-45 bg-[#93C572]" />
                  <span className="relative z-10">서서히 확대·이동</span>
                </div>
              </div>
              <div className="mt-2 text-xs font-extrabold">03. 켄 번스 효과 (Ken Burns)</div>
            </div>

            {/* Magnifier */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setMagLens({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, on: true });
                }}
                onMouseLeave={() => setMagLens((m) => ({ ...m, on: false }))}
                className="relative h-28 overflow-hidden rounded-xl bg-[#EFEFD9] border border-[#171D18]/15 flex items-center justify-center"
              >
                <span className="text-[11px] font-bold">미세 디테일 돋보기 확대</span>
                {magLens.on && (
                  <div
                    style={{ left: `${magLens.x}%`, top: `${magLens.y}%` }}
                    className="pointer-events-none absolute h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#171D18] bg-[#89CFF0]/45 backdrop-blur-[0px] flex items-center justify-center text-sm font-black shadow-md"
                  >
                    2×
                  </div>
                )}
              </div>
              <div className="mt-2 text-xs font-extrabold">04. 이미지 매그니파이어 (돋보기)</div>
            </div>

            {/* Image Accordion */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div className="flex h-28 gap-1">
                {[
                  { t: '1안', c: '#93C572' },
                  { t: '2안', c: '#89CFF0' },
                  { t: '3안', c: '#82C8E5' },
                ].map((x, idx) => (
                  <button
                    key={x.t}
                    type="button"
                    onClick={() => setAccIdx(idx)}
                    style={{ backgroundColor: x.c }}
                    className={`rounded-lg border border-[#171D18]/15 p-1.5 text-[10px] font-extrabold transition-all cursor-pointer ${
                      accIdx === idx ? 'flex-[3]' : 'flex-1'
                    }`}
                  >
                    {x.t}
                  </button>
                ))}
              </div>
              <div className="mt-2 text-xs font-extrabold">05. 이미지 아코디언</div>
            </div>

            {/* Image Hotspot */}
            <div className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5">
              <div className="relative h-28 rounded-xl bg-[#171D18] p-2.5">
                <button type="button" onClick={() => setPinKey('a')} className={`absolute left-6 top-6 h-5 w-5 rounded-full text-[10px] font-extrabold cursor-pointer ${pinKey === 'a' ? 'bg-[#93C572]' : 'bg-white'}`}>+</button>
                <button type="button" onClick={() => setPinKey('b')} className={`absolute right-8 top-12 h-5 w-5 rounded-full text-[10px] font-extrabold cursor-pointer ${pinKey === 'b' ? 'bg-[#89CFF0]' : 'bg-white'}`}>+</button>
                <div className="absolute bottom-2 left-2.5 rounded bg-white/90 px-2 py-0.5 text-[10px] font-bold">
                  {pinKey === 'a' ? '핀 A: 소재 설명' : '핀 B: 가격 ₩49,000'}
                </div>
              </div>
              <div className="mt-2 text-xs font-extrabold">06. 이미지 핫스팟 (Hotspot)</div>
            </div>

            {/* Halftone */}
            <button
              type="button"
              onClick={() => setHalftoneDense((d) => !d)}
              className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3.5 sm:col-span-2 text-left cursor-pointer"
            >
              <div
                className="h-28 rounded-xl border border-[#171D18]/15 p-3 flex items-end transition-all"
                style={{
                  backgroundColor: '#171D18',
                  backgroundImage:
                    'radial-gradient(#93C572 2.2px, transparent 2.2px), radial-gradient(#89CFF0 1.6px, #171D18 1.6px)',
                  backgroundSize: halftoneDense ? '8px 8px' : '14px 14px',
                  backgroundPosition: halftoneDense ? '0 0, 4px 4px' : '0 0, 7px 7px',
                }}
              >
                <span className="rounded bg-white px-2.5 py-1 text-xs font-extrabold">
                  망점 패턴 (클릭해 밀도 조절)
                </span>
              </div>
              <div className="mt-2 text-xs font-extrabold">07. 하프톤 (Halftone)</div>
            </button>
          </div>
        </div>

        {/* D. 배경 효과 9종 개별 전시 (모두 클릭 가능) */}
        <div>
          <h3 className="text-sm font-extrabold text-[#171D18] mb-3">배경 효과 9종 (클릭해 색·밀도·속도 전환)</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            <button type="button" onClick={() => toggleBg(1)} className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3 text-left cursor-pointer">
              <div
                className="h-24 rounded-xl transition-all"
                style={{
                  backgroundColor: '#F5F5DC',
                  backgroundImage: bgToggle[1]
                    ? 'radial-gradient(at 80% 20%, #93C572 0px, transparent 60%), radial-gradient(at 20% 75%, #89CFF0 0px, transparent 60%), radial-gradient(at 50% 20%, #82C8E5 0px, transparent 60%)'
                    : 'radial-gradient(at 15% 20%, #93C572 0px, transparent 60%), radial-gradient(at 85% 30%, #89CFF0 0px, transparent 60%), radial-gradient(at 50% 85%, #82C8E5 0px, transparent 60%)',
                }}
              />
              <div className="mt-2 text-xs font-extrabold">01. 메시 그라데이션</div>
            </button>

            <button type="button" onClick={() => toggleBg(2)} className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3 text-left cursor-pointer">
              <div className="relative h-24 overflow-hidden rounded-xl bg-[#171D18]">
                <div
                  className="animate-ui-aurora absolute -inset-6 opacity-80 blur-xl transition-all"
                  style={{
                    background: bgToggle[2]
                      ? 'linear-gradient(240deg, #89CFF0, #93C572, #82C8E5)'
                      : 'linear-gradient(120deg, #93C572, #89CFF0, #82C8E5)',
                  }}
                />
              </div>
              <div className="mt-2 text-xs font-extrabold">02. 오로라 (Aurora)</div>
            </button>

            <button type="button" onClick={() => toggleBg(3)} className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3 text-left cursor-pointer">
              <div className="flex h-24 items-center justify-center rounded-xl bg-[#EFEFD9]">
                <div
                  className={`animate-ui-blob h-14 w-14 border border-[#171D18]/15 transition-colors ${
                    bgToggle[3] ? 'bg-[#89CFF0]' : 'bg-[#93C572]'
                  }`}
                />
              </div>
              <div className="mt-2 text-xs font-extrabold">03. 블롭 (Blob)</div>
            </button>

            <button type="button" onClick={() => toggleBg(4)} className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3 text-left cursor-pointer">
              <div className="flex h-24 items-center justify-center rounded-xl bg-[#171D18]">
                <div
                  className={`h-14 w-14 rounded-full blur-md opacity-85 transition-all ${
                    bgToggle[4] ? 'bg-[#93C572] scale-115' : 'bg-[#89CFF0] scale-100'
                  }`}
                />
              </div>
              <div className="mt-2 text-xs font-extrabold">04. 글로우 오브 (Glow Orb)</div>
            </button>

            <button type="button" onClick={() => toggleBg(5)} className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3 text-left cursor-pointer">
              <div
                className="h-24 rounded-xl bg-[#EFEFD9]"
                style={{
                  backgroundImage: bgToggle[5]
                    ? 'repeating-radial-gradient(circle at 0 0, rgba(23,29,24,0.14) 0, rgba(23,29,24,0.14) 1px, transparent 1px, transparent 2px)'
                    : 'repeating-radial-gradient(circle at 0 0, rgba(23,29,24,0.06) 0, rgba(23,29,24,0.06) 1px, transparent 1px, transparent 3px)',
                }}
              />
              <div className="mt-2 text-xs font-extrabold">05. 그레인 (Grain 노이즈)</div>
            </button>

            <button type="button" onClick={() => toggleBg(6)} className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3 text-left cursor-pointer">
              <div
                className="h-24 rounded-xl bg-white transition-all"
                style={{
                  backgroundImage: 'radial-gradient(#171D18 1.2px, transparent 1.2px)',
                  backgroundSize: bgToggle[6] ? '8px 8px' : '14px 14px',
                }}
              />
              <div className="mt-2 text-xs font-extrabold">06. 도트 그리드 (Dot Grid)</div>
            </button>

            <button type="button" onClick={() => toggleBg(7)} className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3 text-left cursor-pointer">
              <div className="relative h-24 overflow-hidden rounded-xl bg-[#171D18]">
                <div
                  className={`animate-ui-beam absolute top-1/2 h-0.5 w-24 bg-gradient-to-r from-transparent to-transparent ${
                    bgToggle[7] ? 'via-[#93C572]' : 'via-[#89CFF0]'
                  }`}
                />
              </div>
              <div className="mt-2 text-xs font-extrabold">07. 빔 (Beam 빛줄기)</div>
            </button>

            <button type="button" onClick={() => toggleBg(8)} className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3 text-left cursor-pointer">
              <div className="relative h-24 overflow-hidden rounded-xl bg-[#171D18]">
                {[[18, 28], [45, 65], [75, 25], [82, 70], [30, 75]].map(([x, y], i) => (
                  <span
                    key={i}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    className={`animate-ui-float absolute h-1.5 w-1.5 rounded-full ${
                      bgToggle[8] ? 'bg-[#89CFF0] scale-125' : 'bg-[#93C572]'
                    }`}
                  />
                ))}
              </div>
              <div className="mt-2 text-xs font-extrabold">08. 파티클 (Particle)</div>
            </button>

            <button type="button" onClick={() => toggleBg(9)} className="rounded-2xl border border-[#171D18]/12 bg-[#F5F5DC]/60 p-3 text-left cursor-pointer">
              <div className="relative h-24 overflow-hidden rounded-xl bg-[#171D18] flex items-center justify-center">
                {[[20, 20], [80, 25], [30, 80], [70, 75], [50, 15], [15, 55]].map(([x, y], i) => (
                  <span
                    key={i}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    className={`animate-ui-pulse-scale absolute rounded-full bg-white ${
                      bgToggle[9] ? 'h-1.5 w-1.5' : 'h-1 w-1'
                    }`}
                  />
                ))}
              </div>
              <div className="mt-2 text-xs font-extrabold">09. 스타필드 (Starfield)</div>
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171D18]/75 p-6 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl border-2 border-[#171D18] bg-[#F5F5DC] p-8 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-3 top-3 rounded-full bg-[#171D18] p-1.5 text-white cursor-pointer"
              aria-label="라이트박스 닫기"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="text-lg font-extrabold text-[#171D18]">라이트박스 (Lightbox)</div>
            <p className="mt-2 text-sm text-[#171D18]/85">
              배경이 어두워지면서 클릭한 원본 이미지가 중앙에 크게 확대됩니다.
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
