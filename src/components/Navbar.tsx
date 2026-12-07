import React from 'react';

export const Navbar: React.FC = () => {
  const navItems = [
    { href: '#layout-nav', label: '레이아웃·내비' },
    { href: '#components-style', label: '컴포넌트·스타일' },
    { href: '#motion-42', label: '모션' },
    { href: '#interactions', label: '커서·스크롤·배경' },
    { href: '#comparison', label: '비교' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#171D18]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171D18]"
          aria-label="알쓸신UI 홈으로 이동"
        >
          <span className="inline-block w-32 sm:w-36 aspect-[2.25/1] overflow-hidden shrink-0">
            <img
              src="/assets/aistudio/image_5bb581b3.png"
              alt="알쓸신UI — 알아두면 쓸데없는 신기한 UI 사전"
              className="h-full w-full object-cover object-center"
            />
          </span>
        </a>

        <nav className="flex items-center gap-4 sm:gap-6 overflow-x-auto text-xs sm:text-sm font-semibold text-[#3B443C]">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#171D18] hover:underline underline-offset-4 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
