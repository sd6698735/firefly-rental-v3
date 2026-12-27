import React from 'react';
import { ShoppingBag, PhoneCall, Sparkles } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { formatRMB } from '../utils/agreement';

interface TopRibbonNavProps {
  totalPieceCount: number;
  grandTotal: number;
  withAssistant: boolean;
  onOpenCart: () => void;
  onOpenContact: () => void;
}

const MARQUEE_ITEMS = [
  'FIREFLY 荧野 · 南京江宁影视器材批量租赁',
  '央视好物 · 上海站全案设备供应背书',
  '103 项常备现役器材 + 6 档无影棚在线直选',
  '¥800/天 随行设备助理 · 全程免押金',
  '5.5×5×6m 无影棚 · 租棚免用 42 款专业器材',
  '演唱会粉丝团大炮批量直租 · 满电整备出库',
  `微信 / 电话同号 ${BRAND_INFO.phone}`,
];

export const TopRibbonNav: React.FC<TopRibbonNavProps> = ({
  totalPieceCount,
  grandTotal,
  withAssistant,
  onOpenCart,
  onOpenContact,
}) => {
  return (
    <header className="no-print sticky top-0 z-40">
      {/* 多巴胺电光蓝跑马灯顶条 */}
      <div className="bg-[#1A4BFF] text-[#FFFDF8] border-b-2 border-[#111A3A] overflow-hidden py-1.5">
        <div className="animate-marquee flex items-center gap-8 text-[11px] sm:text-xs font-mono-tech font-bold tracking-wider">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <span key={idx} className="inline-flex items-center gap-3 whitespace-nowrap">
              <span className="inline-block w-2 h-2 rounded-full bg-[#FFD600]" />
              <span>{text}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 奶油艺术纸白主导航 */}
      <nav className="bg-[#F7F4EC]/95 backdrop-blur-md border-b-2 border-[#111A3A]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-15 sm:h-17 flex items-center justify-between gap-2">
          {/* 品牌拼色徽章 */}
          <a
            href="#top"
            className="flex items-center gap-2.5 group shrink-0"
            aria-label="荧野 FIREFLY 首页"
          >
            <div className="relative flex items-center border-2 border-[#111A3A] bg-[#FFD600] px-2.5 py-1 poster-shadow-sm group-hover:-translate-y-0.5 transition-transform">
              <span className="font-display font-black text-base sm:text-lg tracking-tight text-[#111A3A] leading-none">
                荧野
              </span>
              <span className="ml-1.5 px-1.5 py-0.5 bg-[#1A4BFF] text-[#FFFDF8] font-mono-tech text-[10px] font-extrabold tracking-widest leading-none">
                FIREFLY
              </span>
            </div>
            <div className="hidden md:flex flex-col leading-tight">
              <span className="text-[11px] font-mono-tech font-bold text-[#1A4BFF] tracking-wider uppercase">
                NJ · JIANGNING VAULT
              </span>
              <span className="text-xs font-bold text-[#111A3A]">
                影视器材批量租赁 &amp; 无影棚
              </span>
            </div>
          </a>

          {/* 桌面锚点导航 */}
          <div className="hidden lg:flex items-center gap-1 font-bold text-xs text-[#111A3A]">
            <a
              href="#showcase"
              className="px-3 py-1.5 rounded-full hover:bg-[#FFD600] transition-colors"
            >
              案例特展
            </a>
            <a
              href="#assistant-pass"
              className="px-3 py-1.5 rounded-full hover:bg-[#00C896] hover:text-[#111A3A] transition-colors inline-flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#1A4BFF]" />
              <span>助理免押</span>
            </a>
            <a
              href="#bundles"
              className="px-3 py-1.5 rounded-full hover:bg-[#FF4D8D] hover:text-white transition-colors"
            >
              快捷套组
            </a>
            <a
              href="#catalog"
              className="px-3 py-1.5 rounded-full hover:bg-[#1A4BFF] hover:text-white transition-colors"
            >
              103项价目库
            </a>
            <a
              href="#studio"
              className="px-3 py-1.5 rounded-full hover:bg-[#9B6BFF] hover:text-white transition-colors"
            >
              无影棚 · 42款免费
            </a>
          </div>

          {/* 右侧操作按钮组 */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className="tactile-btn inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 border-2 border-[#111A3A] bg-[#FFFDF8] text-[#111A3A] text-xs font-bold poster-shadow-sm cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#1A4BFF]" />
              <span className="hidden sm:inline">微信/电话</span>
              <span className="font-mono-tech hidden xl:inline">{BRAND_INFO.phone}</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="tactile-btn relative inline-flex items-center gap-2 px-3 sm:px-4 py-2 border-2 border-[#111A3A] bg-[#1A4BFF] text-[#FFFDF8] text-xs font-extrabold poster-shadow-sm cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#FFD600]" />
              <span>器材箱</span>
              {totalPieceCount > 0 ? (
                <span className="inline-flex items-center gap-1 bg-[#FFD600] text-[#111A3A] px-1.5 py-0.5 font-mono-tech text-[11px] font-black leading-none border border-[#111A3A]">
                  <span>{totalPieceCount}件</span>
                  <span className="hidden sm:inline">· {formatRMB(grandTotal)}</span>
                </span>
              ) : (
                <span className="bg-[#FFFDF8]/20 px-1.5 py-0.5 font-mono-tech text-[10px]">
                  0
                </span>
              )}
              {withAssistant && (
                <span className="hidden md:inline-block absolute -top-2.5 -right-2 bg-[#00C896] text-[#111A3A] border border-[#111A3A] px-1.5 py-0.5 text-[9px] font-black leading-none">
                  免押
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};
