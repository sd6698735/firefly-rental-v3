import React from 'react';
import { PhoneCall, MapPin, ArrowUp } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';

interface FooterProps {
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  return (
    <footer className="no-print bg-[#1A4BFF] text-[#FFFDF8] pb-24 lg:pb-12 pt-12 sm:pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* 巨型海报尾标横幅 */}
        <div className="grid lg:grid-cols-12 gap-8 items-end border-b-2 border-[#FFFDF8]/25 pb-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFD600] text-[#111A3A] border-2 border-[#111A3A] font-mono-tech text-xs font-black">
              <span>FIREFLY · NANJING JIANGNING</span>
            </div>
            <div className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95]">
              荧野 FIREFLY
            </div>
            <p className="text-xs sm:text-sm text-[#FFFDF8]/85 max-w-xl leading-relaxed font-medium">
              面向影视剧组、商业演播与演唱会粉丝团的批量影视器材租赁与 5.5×5×6m 无影棚制片空间。价格透明、满电出库、随行助理免押，让创作聚焦在画面本身。
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3">
            <div className="border-2 border-[#111A3A] bg-[#FFD600] text-[#111A3A] p-4 poster-shadow-sm w-full sm:w-auto lg:w-full max-w-sm">
              <div className="font-mono-tech text-[10px] font-black uppercase">
                TEL / WECHAT · 24H 预约响应
              </div>
              <div className="font-num font-bold text-3xl mt-1 tracking-wide">
                {BRAND_INFO.phone}
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#1A4BFF]" />
                <span>{BRAND_INFO.location}</span>
              </div>
              <button
                type="button"
                onClick={onOpenContact}
                className="tactile-btn mt-3 w-full py-2 px-3 bg-[#1A4BFF] text-[#FFFDF8] border-2 border-[#111A3A] text-xs font-black inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#FFD600]" />
                <span>打开微信 / 电话联系卡</span>
              </button>
            </div>
          </div>
        </div>

        {/* 底部链接与版权信息 */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-bold text-[#FFFDF8]/80">
          <div className="flex flex-wrap items-center gap-4">
            <a href="#showcase" className="hover:text-[#FFD600] transition-colors">
              实战特展
            </a>
            <a href="#assistant-pass" className="hover:text-[#FFD600] transition-colors">
              助理免押通行证
            </a>
            <a href="#bundles" className="hover:text-[#FFD600] transition-colors">
              快捷批量套组
            </a>
            <a href="#catalog" className="hover:text-[#FFD600] transition-colors">
              103项器材价目库
            </a>
            <a href="#studio" className="hover:text-[#FFD600] transition-colors">
              无影棚与42款免费器材
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono-tech text-[11px]">
              © {new Date().getFullYear()} 荧野 FIREFLY · V3 POP-POSTER EDITION
            </span>
            <a
              href="#top"
              aria-label="回到顶部"
              className="p-2 bg-[#FFD600] text-[#111A3A] border-2 border-[#111A3A] hover:bg-[#FFFDF8] transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
