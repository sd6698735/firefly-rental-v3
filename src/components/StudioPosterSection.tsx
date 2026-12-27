import React, { useState } from 'react';
import {
  Plus,
  Minus,
  Gift,
  ChevronDown,
  ChevronUp,
  Check,
  Maximize2,
  Clock,
} from 'lucide-react';
import { EQUIPMENT_CATALOG, STUDIO_FREE_EQUIPMENT } from '../data/equipment';

interface StudioPosterSectionProps {
  cartQuantities: Record<string, number>;
  onUpdateQty: (id: string, delta: number) => void;
}

const FREE_GROUP_COLORS = [
  { bg: 'bg-[#FFD600]', text: 'text-[#111A3A]' },
  { bg: 'bg-[#FF4D8D]', text: 'text-[#FFFDF8]' },
  { bg: 'bg-[#1A4BFF]', text: 'text-[#FFFDF8]' },
  { bg: 'bg-[#00C896]', text: 'text-[#111A3A]' },
];

export const StudioPosterSection: React.FC<StudioPosterSectionProps> = ({
  cartQuantities,
  onUpdateQty,
}) => {
  const [freeListOpen, setFreeListOpen] = useState(true);
  const [activeFreeGroupIdx, setActiveFreeGroupIdx] = useState<number>(0);

  const studioItems = EQUIPMENT_CATALOG.filter((item) => item.isStudio);
  const totalFreeCount = STUDIO_FREE_EQUIPMENT.reduce(
    (sum, g) => sum + g.items.length,
    0
  );

  return (
    <section
      id="studio"
      className="scroll-mt-24 sm:scroll-mt-28 py-12 sm:py-18 lg:py-22 border-b-2 border-[#111A3A] bg-[#F7F4EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* 建筑展板海报头部 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#9B6BFF] text-[#FFFDF8] border-2 border-[#111A3A] font-mono-tech text-[11px] font-black uppercase">
              <span>STUDIO SPACE · 5.5×5×6M CYCLORAMA</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#111A3A] mt-3 leading-none">
              5.5×5×6m 常规无影棚空间
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-medium text-[#465070] max-w-md leading-relaxed">
            南京江宁独立无影弧墙影棚，含水电网、独立化妆间、提前 30 分钟免费筹备，预约租棚即免费畅用棚内
            <strong className="text-[#1A4BFF]"> {totalFreeCount} 款专业灯光与控光附件</strong>。
          </p>
        </div>

        {/* 主海报：左侧建筑空间实拍标尺 + 右侧 6 档价目直选 */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* 左 5 栏：无影棚建筑平面海报 */}
          <div className="lg:col-span-5 border-2 border-[#111A3A] bg-[#9B6BFF] poster-shadow p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between text-[#FFFDF8] font-mono-tech text-[11px] font-extrabold">
              <span className="inline-flex items-center gap-1 bg-[#111A3A] text-[#FFD600] px-2 py-0.5">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>W 5.5m × D 5.0m × H 6.0m</span>
              </span>
              <span>NANJING JIANGNING</span>
            </div>

            <div className="relative border-2 border-[#111A3A] bg-[#FFFDF8] overflow-hidden aspect-[4/4.3]">
              <img
                src="./images/studio-cyclorama.jpg"
                alt="荧野 5.5×5×6m 常规无影棚实景"
                className="w-full h-full object-cover"
              />

              {/* 贴纸徽章 */}
              <div className="absolute top-3 left-3 bg-[#FFD600] text-[#111A3A] border-2 border-[#111A3A] px-2.5 py-1 poster-shadow-sm sticker-tilt-left">
                <div className="font-mono-tech text-[10px] font-black uppercase">
                  INCLUDED FREE
                </div>
                <div className="text-xs font-black">
                  42 款棚灯附件免费用
                </div>
              </div>

              <div className="absolute bottom-3 left-3 right-3 bg-[#111A3A]/90 text-[#FFFDF8] p-2.5 border border-[#FFD600]">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#FFD600]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>9:00 — 22:00 开放 · 提前 30 分钟免费筹备</span>
                </div>
                <div className="text-[11px] text-[#FFFDF8]/90 mt-0.5">
                  含独立化妆间、水电网与基础清洁 · 拎相机即拍
                </div>
              </div>
            </div>

            <div className="bg-[#FFFDF8] border-2 border-[#111A3A] p-3 text-xs font-bold text-[#111A3A]">
              <span className="text-[#1A4BFF] font-black">计费说明：</span>
              无影棚按选定档期（小时 / 半天 / 全天）独立核算，不会与外拍器材租赁天数重复相乘。
            </div>
          </div>

          {/* 右 7 栏：6 档无影棚价目表直接选型 */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="grid sm:grid-cols-2 gap-3.5">
              {studioItems.map((studio) => {
                const qty = cartQuantities[studio.id] || 0;
                const isSelected = qty > 0;
                const isFullDay = studio.unit === '天';
                const isHalfDay = studio.unit === '半天';

                return (
                  <div
                    key={studio.id}
                    className={`border-2 p-4 bg-[#FFFDF8] flex flex-col justify-between gap-3 transition-all ${
                      isSelected
                        ? 'border-[#1A4BFF] poster-shadow-blue'
                        : 'border-[#111A3A] poster-shadow-sm'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2 py-0.5 font-mono-tech text-[10px] font-black border border-[#111A3A] ${
                            isFullDay
                              ? 'bg-[#FFD600] text-[#111A3A]'
                              : isHalfDay
                                ? 'bg-[#00C896] text-[#111A3A]'
                                : 'bg-[#F7F4EC] text-[#111A3A]'
                          }`}
                        >
                          {studio.code} · {studio.subCategory}
                        </span>
                        {isSelected && (
                          <span className="px-1.5 py-0.5 bg-[#1A4BFF] text-[#FFFDF8] font-mono-tech text-[10px] font-black inline-flex items-center gap-0.5">
                            <Check className="w-3 h-3 text-[#FFD600]" />
                            已选 {qty}
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm sm:text-base font-black text-[#111A3A]">
                        {studio.name}
                      </h3>

                      <div className="flex items-baseline gap-1 pt-0.5">
                        <span className="font-num font-bold text-2xl sm:text-3xl text-[#1A4BFF] leading-none">
                          ¥{studio.price}
                        </span>
                        <span className="text-xs font-bold text-[#465070]">
                          / {studio.unit}
                        </span>
                      </div>
                    </div>

                    {qty <= 0 ? (
                      <button
                        type="button"
                        onClick={() => onUpdateQty(studio.id, 1)}
                        className="tactile-btn w-full py-2 px-3 bg-[#FFD600] hover:bg-[#1A4BFF] hover:text-[#FFFDF8] text-[#111A3A] border-2 border-[#111A3A] text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>加入该档期</span>
                      </button>
                    ) : (
                      <div className="grid grid-cols-3 border-2 border-[#111A3A] bg-[#1A4BFF] text-[#FFFDF8]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(studio.id, -1)}
                          aria-label={`减少 ${studio.name}`}
                          className="py-1.5 flex items-center justify-center hover:bg-[#1236C4] cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <div className="py-1.5 bg-[#FFFDF8] text-[#111A3A] border-x-2 border-[#111A3A] font-mono-tech text-xs font-black flex items-center justify-center">
                          {qty} {studio.unit}
                        </div>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(studio.id, 1)}
                          aria-label={`增加 ${studio.name}`}
                          className="py-1.5 flex items-center justify-center hover:bg-[#1236C4] cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 42 款租棚免费使用器材清单查阅器 */}
            <div className="border-2 border-[#111A3A] bg-[#FFFDF8] poster-shadow-sm overflow-hidden">
              <button
                type="button"
                onClick={() => setFreeListOpen((v) => !v)}
                className="w-full px-4 py-3.5 bg-[#00C896] text-[#111A3A] border-b-2 border-[#111A3A] flex items-center justify-between gap-2 cursor-pointer"
              >
                <div className="flex items-center gap-2 text-left">
                  <Gift className="w-5 h-5 shrink-0" />
                  <div>
                    <div className="text-xs sm:text-sm font-black">
                      预约租棚 · 免费畅用全部 {totalFreeCount} 款棚内器材清单
                    </div>
                    <div className="text-[11px] font-bold opacity-85">
                      涵盖常亮灯、影室高速闪、引闪器、柔光箱、旗板与造风机，点击展开核对
                    </div>
                  </div>
                </div>
                <span className="p-1 bg-[#FFFDF8] border border-[#111A3A] shrink-0">
                  {freeListOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </span>
              </button>

              {freeListOpen && (
                <div className="p-4 space-y-3.5">
                  {/* 分组彩色切换标签 */}
                  <div className="flex flex-wrap gap-2">
                    {STUDIO_FREE_EQUIPMENT.map((group, idx) => {
                      const active = activeFreeGroupIdx === idx;
                      const style = FREE_GROUP_COLORS[idx % FREE_GROUP_COLORS.length];
                      return (
                        <button
                          key={group.group}
                          type="button"
                          onClick={() => setActiveFreeGroupIdx(idx)}
                          className={`px-3 py-1.5 border-2 border-[#111A3A] text-xs font-black transition-colors cursor-pointer ${
                            active
                              ? `${style.bg} ${style.text} poster-shadow-sm`
                              : 'bg-[#F7F4EC] text-[#111A3A] hover:bg-[#FFD600]/50'
                          }`}
                        >
                          {group.group}
                        </button>
                      );
                    })}
                  </div>

                  {/* 当前分组内所有免费器材标签 */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {STUDIO_FREE_EQUIPMENT[activeFreeGroupIdx].items.map(
                      (name, idx) => (
                        <div
                          key={name}
                          className="px-2.5 py-2 bg-[#F7F4EC] border border-[#111A3A]/30 text-xs font-bold text-[#111A3A] flex items-center gap-1.5"
                        >
                          <span className="font-mono-tech text-[10px] font-black text-[#1A4BFF]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="truncate" title={name}>
                            {name}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
