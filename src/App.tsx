import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LayoutNavSection } from './components/LayoutNavSection';
import { ComponentsStyleSection } from './components/ComponentsStyleSection';
import { MotionGallery42 } from './components/MotionGallery42';
import { InteractionGallery } from './components/InteractionGallery';
import { ComparisonSection } from './components/ComparisonSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#171D18]">
      <Navbar />

      <main>
        <HeroSection />

        {/* All Interactive Visual Dictionary Sections */}
        <LayoutNavSection />
        <ComponentsStyleSection />
        <MotionGallery42 />
        <InteractionGallery />
        <ComparisonSection />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#171D18]/10 bg-white py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <span className="inline-block w-28 aspect-[2.25/1] overflow-hidden">
              <img
                src="/assets/aistudio/image_5bb581b3.png"
                alt="알아두면 쓸데없는 신기한 UI 사전 로고"
                className="h-full w-full object-cover object-center"
              />
            </span>
            <p className="mt-1.5 text-xs text-[#4A544B]">
              원하는 화면과 움직임을 정확한 디자인 용어로 골라 직접 보고 조작해 보세요.
            </p>
            <p className="mt-2 text-xs font-semibold text-[#171D18]">
              26-2 생성형 AI와 지역문화데이터 sw 멘토링 자료 <span aria-hidden="true" className="mx-1.5 text-[#4A544B]">·</span> 한림대 디지털인문예술전공 홍지윤
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#4A544B]">
            <a href="#layout-nav" className="hover:text-[#171D18] hover:underline">
              레이아웃·내비
            </a>
            <a href="#components-style" className="hover:text-[#171D18] hover:underline">
              컴포넌트·스타일
            </a>
            <a href="#motion-42" className="hover:text-[#171D18] hover:underline">
              모션
            </a>
            <a href="#interactions" className="hover:text-[#171D18] hover:underline">
              커서·스크롤·배경
            </a>
            <a href="#comparison" className="hover:text-[#171D18] hover:underline">
              비교
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
