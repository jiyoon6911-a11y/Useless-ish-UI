import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  Edit3,
  Home,
  Menu,
  MoreVertical,
  Play,
  Plus,
  Search,
  Share2,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { COMPARISON_PAIRS, ComparisonPair } from '../data/dictionaryData';

const PAIR_CONTRAST_NOTES: Record<ComparisonPair['demoType'], { point: string; leftKey: string; rightKey: string }> = {
  'dropdown-select': {
    point: '핵심 차이: 명령을 "실행"하느냐 vs 입력 "값"을 고르느냐',
    leftKey: '버튼 글자는 유지되고 누른 항목의 기능이 실행됨',
    rightKey: '고른 항목으로 박스 안의 현재 선택 값이 바뀜',
  },
  'button-link': {
    point: '핵심 차이: 데이터 "상태 변경"이냐 vs 다른 "주소 이동"이냐',
    leftKey: '현재 화면에 머문 채 저장·결제 같은 작업 실행',
    rightKey: '데이터 변화 없이 다른 페이지(URL)로 이동',
  },
  'placeholder-label': {
    point: '핵심 차이: 입력하면 "사라지냐" vs 끝까지 "남아있냐"',
    leftKey: '한 글자만 입력해도 안내 문구가 즉시 사라짐',
    rightKey: '입력을 끝내도 무슨 칸인지 라벨이 항상 보임',
  },
  'hamburger-kebab': {
    point: '핵심 차이: 앱 "전체 메뉴"냐 vs 특정 카드 "개별 옵션"이냐',
    leftKey: '화면 전체를 이동하는 사이드 내비게이션 열기',
    rightKey: '해당 카드 1개에 대한 수정·공유·삭제만 열기',
  },
  'appbar-tabbar': {
    point: '핵심 차이: 현재 화면의 "상단 도구"냐 vs 앱 전체 "하단 탭"이냐',
    leftKey: '뒤로가기·현재 제목·저장 등 이 화면 전용 기능',
    rightKey: '홈·검색·마이처럼 앱의 큰 화면을 오가는 메뉴',
  },
  'card-list': {
    point: '핵심 차이: 사진 위주 "탐색 블록"이냐 vs 한눈에 "줄 단위 스캔"이냐',
    leftKey: '이미지·가격·버튼을 담아 시선을 끄는 시각 블록',
    rightKey: '좁은 공간에 많은 항목을 빠르게 훑고 선택하는 표/줄',
  },
  'avatar-thumbnail': {
    point: '핵심 차이: "사람(프로필)"이냐 vs "콘텐츠(영상·글)"냐',
    leftKey: '원형 프레임 + 접속 상태 등 사용자 개인을 상징',
    rightKey: '16:9 등 사각 프레임 + 재생 시간 등 미디어를 미리보기',
  },
  'banner-modal': {
    point: '핵심 차이: 뒷 화면을 "누를 수 있냐" vs "완전히 막느냐"',
    leftKey: '위에 안내가 떠도 아래 좋아요·스크롤 조작 가능',
    rightKey: '배경이 어두워지고 닫기 전까지 뒤 화면 클릭 차단',
  },
  'fab-iconbutton': {
    point: '핵심 차이: 스크롤해도 "둥둥 떠 있냐" vs "본문 안에 붙어 있냐"',
    leftKey: '화면을 내려도 우측 하단에 항상 고정돼 떠 있음',
    rightKey: '카드나 툴바 안에 속해 스크롤하면 함께 지나감',
  },
};

export const ComparisonSection: React.FC = () => {
  return (
    <section id="comparison" className="bg-white py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#171D18] sm:text-3xl text-balance">
            07. 비교
          </h2>
          <p className="mt-1.5 text-base font-bold text-[#171D18]">
            &ldquo;이거랑 저거 뭐가 달라요?&rdquo; 직접 눌러보고 구분하세요
          </p>
          <p className="mt-1.5 text-sm text-[#4A544B] leading-relaxed">
            실제 앱 화면 안에서 양쪽이 어떻게 다르게 동작하는지 직접 입력·스크롤·클릭하며 차이를 체험해보세요.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {COMPARISON_PAIRS.map((pair, idx) => (
            <ComparisonCard key={pair.id} pair={pair} index={idx + 1} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ComparisonCard: React.FC<{ pair: ComparisonPair; index: number }> = ({ pair, index }) => {
  const note = PAIR_CONTRAST_NOTES[pair.demoType];
  return (
    <div className="rounded-2xl border border-[#171D18]/15 bg-white p-5 flex flex-col justify-between shadow-xs">
      <div>
        <div className="border-b border-[#171D18]/10 pb-3">
          <h3 className="text-base font-extrabold text-[#171D18]">
            <span className="font-mono text-xs text-[#4A544B] mr-2 tabular-nums">
              {String(index).padStart(2, '0')}
            </span>
            {pair.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#4A544B]">{note.point}</p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Left Concept */}
          <div className="rounded-xl border border-[#171D18]/12 bg-[#F5F5DC] p-3.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="text-xs font-extrabold text-[#171D18]">{pair.leftName}</div>
                <span className="font-mono text-[9px] font-bold text-[#4A544B]">A</span>
              </div>
              <div className="text-[10px] font-mono text-[#4A544B]">{pair.leftSub}</div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#2F3830]">{note.leftKey}</p>
            </div>

            <div className="mt-3 pt-3 border-t border-[#171D18]/10">
              <ComparisonWidget demoType={pair.demoType} side="left" />
            </div>
          </div>

          {/* Right Concept */}
          <div className="rounded-xl border border-[#171D18]/12 bg-[#89CFF0]/28 p-3.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="text-xs font-extrabold text-[#171D18]">{pair.rightName}</div>
                <span className="font-mono text-[9px] font-bold text-[#23749E]">B</span>
              </div>
              <div className="text-[10px] font-mono text-[#4A544B]">{pair.rightSub}</div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#2F3830]">{note.rightKey}</p>
            </div>

            <div className="mt-3 pt-3 border-t border-[#171D18]/10">
              <ComparisonWidget demoType={pair.demoType} side="right" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ComparisonWidget: React.FC<{ demoType: ComparisonPair['demoType']; side: 'left' | 'right' }> = ({
  demoType,
  side,
}) => {
  // 1. Dropdown vs Select
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [executedMsg, setExecutedMsg] = useState('');
  const [selectedOpt, setSelectedOpt] = useState('서울특별시');

  // 2. Button vs Link
  const [btnProcessing, setBtnProcessing] = useState(false);
  const [btnDoneCount, setBtnDoneCount] = useState(0);
  const [linkPage, setLinkPage] = useState<'home' | 'terms'>('home');

  // 3. Placeholder vs Label
  const [inputPh, setInputPh] = useState('');
  const [inputLbl, setInputLbl] = useState('');

  // 4. Hamburger vs Kebab
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMenu, setDrawerMenu] = useState('홈');
  const [kebabOpen, setKebabOpen] = useState(false);
  const [kebabAction, setKebabAction] = useState('카드 내용');

  // 5. App Bar vs Tab Bar
  const [appBarMsg, setAppBarMsg] = useState('상품 상세 화면');
  const [tabActive, setTabActive] = useState<'홈' | '검색' | '마이'>('홈');

  // 6. Card vs List
  const [cardAdded, setCardAdded] = useState<number[]>([]);
  const [listChecked, setListChecked] = useState<number[]>([0]);

  // 7. Avatar vs Thumbnail
  const [avatarOnline, setAvatarOnline] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(false);

  // 8. Banner vs Modal
  const [showBanner, setShowBanner] = useState(true);
  const [bannerBgClicks, setBannerBgClicks] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [modalBlockedMsg, setModalBlockedMsg] = useState(false);

  // 9. FAB vs Icon Button
  const [fabOpen, setFabOpen] = useState(false);
  const [fabPicked, setFabPicked] = useState('피드를 스크롤해보세요');
  const [iconPicked, setIconPicked] = useState('편집');

  switch (demoType) {
    case 'dropdown-select':
      if (side === 'left') {
        return (
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              className="w-full flex items-center justify-between rounded-lg border border-[#171D18]/20 bg-white px-2.5 py-1.5 text-[11px] font-bold cursor-pointer"
            >
              <span>작업 메뉴</span>
              <span>▾</span>
            </button>
            {dropdownOpen && (
              <div className="rounded-lg border border-[#171D18]/15 bg-white p-1 text-[10px] shadow-sm space-y-0.5">
                {['복제 실행', 'PDF 내보내기', '휴지통 이동'].map((act) => (
                  <button
                    key={act}
                    type="button"
                    onClick={() => {
                      setExecutedMsg(`⚡ '${act}' 실행됨!`);
                      setDropdownOpen(false);
                    }}
                    className="block w-full rounded px-2 py-1 text-left font-semibold hover:bg-[#93C572]/45 cursor-pointer"
                  >
                    {act}
                  </button>
                ))}
              </div>
            )}
            <div className="min-h-[16px] text-[10px] font-bold text-[#457828]">
              {executedMsg || '메뉴 버튼 글자는 바뀌지 않음'}
            </div>
          </div>
        );
      }
      return (
        <div className="space-y-1.5">
          <select
            value={selectedOpt}
            onChange={(e) => setSelectedOpt(e.target.value)}
            aria-label="배송지 선택"
            className="w-full rounded-lg border border-[#171D18]/20 bg-white px-2.5 py-1.5 text-[11px] font-bold cursor-pointer"
          >
            <option value="서울특별시">서울특별시</option>
            <option value="부산광역시">부산광역시</option>
            <option value="제주특별자치도">제주특별자치도</option>
          </select>
          <div className="min-h-[16px] text-[10px] font-bold text-[#23749E]">
            저장된 값: <span className="underline">{selectedOpt}</span>
          </div>
        </div>
      );

    case 'button-link':
      if (side === 'left') {
        return (
          <div className="space-y-2 rounded-lg border border-[#171D18]/12 bg-white p-2.5">
            <div className="font-mono text-[9px] text-[#4A544B]">주소: /checkout (고정)</div>
            <button
              type="button"
              onClick={() => {
                setBtnProcessing(true);
                setTimeout(() => {
                  setBtnProcessing(false);
                  setBtnDoneCount((c) => c + 1);
                }, 450);
              }}
              className="w-full rounded-lg bg-[#171D18] px-3 py-1.5 text-[11px] font-bold text-[#93C572] cursor-pointer flex items-center justify-center gap-1.5"
            >
              {btnProcessing && <span className="h-3 w-3 animate-spin rounded-full border-2 border-[#93C572] border-t-transparent" />}
              <span>{btnProcessing ? '승인 처리 중...' : '결제 승인하기'}</span>
            </button>
            <div className="text-[10px] font-bold text-[#171D18]">
              상태: {btnDoneCount > 0 ? `✓ 승인 ${btnDoneCount}건 완료` : '대기 중'}
            </div>
          </div>
        );
      }
      return (
        <div className="space-y-2 rounded-lg border border-[#171D18]/12 bg-white p-2.5">
          <div className="font-mono text-[9px] text-[#23749E] font-bold">
            주소: {linkPage === 'home' ? '/home' : '/terms (이동됨!)'}
          </div>
          {linkPage === 'home' ? (
            <button
              type="button"
              onClick={() => setLinkPage('terms')}
              className="text-xs font-bold text-[#171D18] underline underline-offset-4 hover:text-[#23749E] cursor-pointer"
            >
              이용약관 페이지로 이동 →
            </button>
          ) : (
            <div className="space-y-1">
              <div className="rounded bg-[#89CFF0]/30 px-2 py-1 text-[10px] font-bold">약관 안내 페이지</div>
              <button
                type="button"
                onClick={() => setLinkPage('home')}
                className="text-[10px] font-bold underline cursor-pointer"
              >
                ← 원래 화면으로 돌아가기
              </button>
            </div>
          )}
        </div>
      );

    case 'placeholder-label':
      if (side === 'left') {
        return (
          <div className="space-y-1.5">
            <input
              type="text"
              value={inputPh}
              onChange={(e) => setInputPh(e.target.value)}
              placeholder="이메일 입력 (입력 시 사라짐)"
              aria-label="플레이스홀더 체험"
              className="w-full rounded-lg border border-[#171D18]/20 bg-white px-2.5 py-1.5 text-[11px]"
            />
            <div className={`text-[10px] font-bold ${inputPh ? 'text-rose-600' : 'text-[#4A544B]'}`}>
              {inputPh ? '⚠️ 힌트 글씨가 사라져서 무슨 칸인지 안 보임!' : '직접 글자를 입력해보세요'}
            </div>
          </div>
        );
      }
      return (
        <div className="space-y-1">
          <label className="block text-[10px] font-extrabold text-[#171D18]">
            이메일 주소 (항상 고정 표시)
          </label>
          <input
            type="text"
            value={inputLbl}
            onChange={(e) => setInputLbl(e.target.value)}
            placeholder="hong@ui.kr"
            aria-label="라벨 체험"
            className="w-full rounded-lg border border-[#171D18]/20 bg-white px-2.5 py-1.5 text-[11px]"
          />
          <div className="text-[10px] font-bold text-[#457828]">
            {inputLbl ? '✓ 입력 중에도 상단 라벨이 남아있음!' : '여기도 입력해보세요'}
          </div>
        </div>
      );

    case 'hamburger-kebab':
      if (side === 'left') {
        return (
          <div className="relative h-24 overflow-hidden rounded-lg border border-[#171D18]/15 bg-white">
            <div className="flex items-center justify-between bg-[#171D18] px-2.5 py-1.5 text-[10px] font-bold text-[#F5F5DC]">
              <button
                type="button"
                onClick={() => setDrawerOpen((o) => !o)}
                className="inline-flex items-center gap-1 text-[#93C572] cursor-pointer"
              >
                <Menu className="h-3.5 w-3.5" />
                <span>전체 메뉴</span>
              </button>
              <span>{drawerMenu}</span>
            </div>
            <div className="p-2 text-[10px] text-[#4A544B]">
              현재 화면: <strong className="text-[#171D18]">{drawerMenu}</strong>
            </div>
            {drawerOpen && (
              <div className="absolute inset-y-0 left-0 w-24 bg-[#171D18] p-2 text-[10px] text-[#F5F5DC] space-y-1 shadow-lg">
                <div className="flex justify-between items-center text-[#89CFF0] font-bold pb-1 border-b border-white/15">
                  <span>메뉴</span>
                  <button type="button" onClick={() => setDrawerOpen(false)} className="cursor-pointer">
                    <X className="h-3 w-3" />
                  </button>
                </div>
                {['홈', '탐색', '설정'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setDrawerMenu(m);
                      setDrawerOpen(false);
                    }}
                    className="block w-full text-left rounded px-1.5 py-0.5 hover:bg-[#93C572] hover:text-[#171D18] cursor-pointer"
                  >
                    {m}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      }
      return (
        <div className="relative h-24 rounded-lg border border-[#171D18]/15 bg-white p-2 flex flex-col justify-between">
          <div className="flex items-center justify-between rounded bg-[#EFEFD9] px-2.5 py-1.5">
            <span className="text-[10px] font-bold">{kebabAction}</span>
            <button
              type="button"
              onClick={() => setKebabOpen((o) => !o)}
              className="rounded p-0.5 hover:bg-white cursor-pointer"
              aria-label="케밥 더보기"
            >
              <MoreVertical className="h-3.5 w-3.5" />
            </button>
          </div>
          {kebabOpen ? (
            <div className="self-end flex gap-1 rounded border border-[#171D18]/15 bg-white p-1 text-[9px] font-bold shadow-xs">
              {['수정됨', '복사됨', '삭제됨'].map((act) => (
                <button
                  key={act}
                  type="button"
                  onClick={() => {
                    setKebabAction(`항목: ${act}`);
                    setKebabOpen(false);
                  }}
                  className="rounded px-1.5 py-0.5 hover:bg-[#89CFF0]/45 cursor-pointer"
                >
                  {act.replace('됨', '')}
                </button>
              ))}
            </div>
          ) : (
            <div className="text-[9px] text-[#4A544B]">⋮ 눌러 이 카드의 옵션만 열기</div>
          )}
        </div>
      );

    case 'appbar-tabbar':
      if (side === 'left') {
        return (
          <div className="rounded-lg border border-[#171D18]/15 bg-white overflow-hidden">
            <div className="flex items-center justify-between bg-[#171D18] px-2.5 py-1.5 text-[10px] font-bold text-[#F5F5DC]">
              <button type="button" onClick={() => setAppBarMsg('이전 화면으로 뒤로감')} className="flex items-center gap-0.5 text-[#93C572] cursor-pointer">
                <ArrowLeft className="h-3 w-3" /> 뒤로
              </button>
              <span>상세 정보</span>
              <button type="button" onClick={() => setAppBarMsg('공유 버튼 클릭됨')} className="text-[#89CFF0] cursor-pointer">
                공유
              </button>
            </div>
            <div className="p-3 text-center text-[10px] font-bold text-[#171D18]">{appBarMsg}</div>
          </div>
        );
      }
      return (
        <div className="rounded-lg border border-[#171D18]/15 bg-white overflow-hidden">
          <div className="p-3 text-center text-[10px] font-bold text-[#171D18]">
            현재 루트 탭: <span className="text-[#23749E]">{tabActive} 화면</span>
          </div>
          <div className="grid grid-cols-3 border-t border-[#171D18]/15 bg-[#EFEFD9] py-1.5 text-center text-[10px] font-bold">
            {(
              [
                { id: '홈', Icon: Home },
                { id: '검색', Icon: Search },
                { id: '마이', Icon: User },
              ] as const
            ).map(({ id, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTabActive(id)}
                className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                  tabActive === id ? 'text-[#171D18] font-extrabold' : 'text-[#4A544B]'
                }`}
              >
                <Icon className="h-3 w-3" />
                <span>{id}</span>
              </button>
            ))}
          </div>
        </div>
      );

    case 'card-list':
      if (side === 'left') {
        return (
          <div className="grid grid-cols-2 gap-2">
            {[
              { name: '스피커', price: '₩59,000', color: 'bg-[#93C572]' },
              { name: '스탠드', price: '₩32,000', color: 'bg-[#89CFF0]' },
            ].map((item, i) => {
              const on = cardAdded.includes(i);
              return (
                <div key={item.name} className="rounded-lg border border-[#171D18]/15 bg-white p-2 text-[10px] space-y-1.5">
                  <div className={`h-7 rounded ${item.color} flex items-center justify-center font-extrabold`}>
                    이미지
                  </div>
                  <div className="font-bold">{item.name} · {item.price}</div>
                  <button
                    type="button"
                    onClick={() => setCardAdded((p) => (on ? p.filter((x) => x !== i) : [...p, i]))}
                    className={`w-full rounded py-0.5 font-bold cursor-pointer ${on ? 'bg-[#93C572]' : 'bg-[#171D18] text-white'}`}
                  >
                    {on ? '✓ 담김' : '담기'}
                  </button>
                </div>
              );
            })}
          </div>
        );
      }
      return (
        <div className="rounded-lg border border-[#171D18]/15 bg-white divide-y divide-[#171D18]/10 text-[10px]">
          {['01. 기획서_v3.pdf', '02. 견적서_최종.xlsx', '03. 디자인_시안.fig', '04. 회의록.docx'].map((row, i) => {
            const on = listChecked.includes(i);
            return (
              <button
                key={row}
                type="button"
                onClick={() => setListChecked((p) => (on ? p.filter((x) => x !== i) : [...p, i]))}
                className={`w-full px-2.5 py-1.5 flex items-center justify-between cursor-pointer text-left ${
                  on ? 'bg-[#89CFF0]/30 font-extrabold' : 'hover:bg-[#EFEFD9]/50'
                }`}
              >
                <span>{row}</span>
                <span>{on ? <Check className="h-3 w-3 text-[#23749E]" /> : '선택'}</span>
              </button>
            );
          })}
        </div>
      );

    case 'avatar-thumbnail':
      if (side === 'left') {
        return (
          <button
            type="button"
            onClick={() => setAvatarOnline((v) => !v)}
            className="w-full flex items-center justify-between rounded-lg border border-[#171D18]/15 bg-white p-2.5 cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#93C572] border border-[#171D18]/25 text-xs font-extrabold">
                지윤
                <span className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${avatarOnline ? 'bg-emerald-500' : 'bg-gray-400'}`} />
              </div>
              <div className="text-left">
                <div className="text-[11px] font-extrabold">김지윤 (프로필)</div>
                <div className="text-[9px] text-[#4A544B]">{avatarOnline ? '● 온라인 활동 중' : '○ 자리비움'}</div>
              </div>
            </div>
            <span className="text-[9px] font-bold underline">상태 전환</span>
          </button>
        );
      }
      return (
        <button
          type="button"
          onClick={() => setVideoPlaying((v) => !v)}
          className="w-full flex items-center gap-2.5 rounded-lg border border-[#171D18]/15 bg-white p-2 cursor-pointer text-left"
        >
          <div className="relative flex h-12 w-20 shrink-0 items-center justify-center rounded-md bg-[#171D18] text-[10px] font-bold text-[#89CFF0]">
            <Play className={`h-4 w-4 ${videoPlaying ? 'text-[#93C572] scale-110' : ''}`} />
            <span className="absolute bottom-1 right-1 rounded bg-black/75 px-1 font-mono text-[8px] text-white">
              {videoPlaying ? '재생중' : '02:14'}
            </span>
          </div>
          <div>
            <div className="text-[11px] font-extrabold">UI 모션 강의.mp4</div>
            <div className="text-[9px] text-[#4A544B]">클릭해 미리보기 {videoPlaying ? '일시정지' : '재생'}</div>
          </div>
        </button>
      );

    case 'banner-modal':
      if (side === 'left') {
        return (
          <div className="rounded-lg border border-[#171D18]/15 bg-white p-2 space-y-2">
            {showBanner ? (
              <div className="flex items-center justify-between rounded bg-[#93C572]/60 px-2 py-1 text-[10px] font-bold">
                <span>📢 새 버전이 출시되었어요</span>
                <button type="button" onClick={() => setShowBanner(false)} className="cursor-pointer" aria-label="배너 닫기">
                  <X className="h-3 w-3" />
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => setShowBanner(true)} className="text-[9px] font-bold underline cursor-pointer">
                배너 다시 띄우기
              </button>
            )}
            <div className="flex items-center justify-between rounded bg-[#EFEFD9] px-2.5 py-1.5">
              <span className="text-[10px] text-[#4A544B]">배경 버튼도 조작됨!</span>
              <button
                type="button"
                onClick={() => setBannerBgClicks((c) => c + 1)}
                className="rounded bg-[#171D18] px-2 py-0.5 text-[9px] font-bold text-[#93C572] cursor-pointer"
              >
                누르기 ({bannerBgClicks})
              </button>
            </div>
          </div>
        );
      }
      return (
        <div className="relative h-24 overflow-hidden rounded-lg border border-[#171D18]/15 bg-white p-2 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="rounded bg-[#171D18] px-2.5 py-1 text-[10px] font-bold text-[#F5F5DC] cursor-pointer"
            >
              모달 열기
            </button>
            <button
              type="button"
              onClick={() => setModalBlockedMsg((v) => !v)}
              className="rounded bg-[#EFEFD9] px-2 py-1 text-[10px] font-bold cursor-pointer"
            >
              뒤쪽 버튼
            </button>
          </div>
          <div className="text-[9px] text-[#4A544B]">
            {modalBlockedMsg ? '모달 닫힘 상태라 눌림' : '모달을 열어 배경 차단 확인'}
          </div>
          {showModal && (
            <div
              onClick={() => setModalBlockedMsg(true)}
              className="absolute inset-0 bg-[#171D18]/70 flex items-center justify-center p-2"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full rounded-lg border-2 border-[#171D18] bg-white p-2 text-center text-[10px] shadow-md"
              >
                <div className="font-extrabold">⛔ 배경 클릭 차단됨!</div>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setModalBlockedMsg(false);
                  }}
                  className="mt-1 rounded bg-[#171D18] px-3 py-0.5 text-[#93C572] font-bold cursor-pointer"
                >
                  확인 후 닫기
                </button>
              </div>
            </div>
          )}
        </div>
      );

    case 'fab-iconbutton':
      if (side === 'left') {
        return (
          <div className="relative h-24 rounded-lg border border-[#171D18]/15 bg-white overflow-hidden">
            <div className="h-full overflow-y-auto p-2 space-y-1.5 text-[10px]">
              <div className="font-bold text-[#23749E]">{fabPicked}</div>
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="rounded bg-[#EFEFD9] px-2 py-1">피드 항목 #{n} (내려도 +는 고정)</div>
              ))}
            </div>
            <div className="absolute bottom-2 right-2 flex items-center gap-1">
              {fabOpen && (
                <div className="flex gap-1 rounded-lg bg-[#171D18] px-2 py-1 text-[9px] font-bold text-[#F5F5DC]">
                  <button type="button" onClick={() => { setFabPicked('새 글 작성 열림'); setFabOpen(false); }} className="cursor-pointer">글쓰기</button>
                  <button type="button" onClick={() => { setFabPicked('사진 첨부 열림'); setFabOpen(false); }} className="text-[#93C572] cursor-pointer">사진</button>
                </div>
              )}
              <button
                type="button"
                onClick={() => setFabOpen((v) => !v)}
                className={`flex h-8 w-8 items-center justify-center rounded-full bg-[#93C572] border border-[#171D18] font-extrabold shadow-md cursor-pointer transition-transform ${
                  fabOpen ? 'rotate-45' : ''
                }`}
                aria-label="FAB 버튼"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        );
      }
      return (
        <div className="h-24 overflow-y-auto rounded-lg border border-[#171D18]/15 bg-white p-2 space-y-1.5 text-[10px]">
          <div className="flex items-center justify-between rounded bg-[#EFEFD9] px-2 py-1.5">
            <span className="font-bold">툴바 ({iconPicked})</span>
            <div className="flex gap-1">
              {[
                { name: '편집', Icon: Edit3 },
                { name: '저장', Icon: Bookmark },
                { name: '공유', Icon: Share2 },
                { name: '삭제', Icon: Trash2 },
              ].map(({ name, Icon }) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setIconPicked(name)}
                  className={`rounded p-1 cursor-pointer ${iconPicked === name ? 'bg-[#171D18] text-[#93C572]' : 'bg-white'}`}
                  aria-label={name}
                >
                  <Icon className="h-3 w-3" />
                </button>
              ))}
            </div>
          </div>
          <div className="rounded bg-[#EFEFD9]/50 px-2 py-1 text-[#4A544B]">스크롤 줄 1 (아이콘도 같이 올라감)</div>
          <div className="rounded bg-[#EFEFD9]/50 px-2 py-1 text-[#4A544B]">스크롤 줄 2</div>
        </div>
      );
  }
};
