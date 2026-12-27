import React from 'react';
import { PackagePlus, ShieldCheck, Layers, Sparkles } from 'lucide-react';
import { CURATED_BUNDLES, EQUIPMENT_CATALOG } from '../data/equipment';
import { formatRMB } from '../utils/agreement';

interface CuratedBundlesSectionProps {
  onApplyBundle: (bundleId: string, enableAssistant?: boolean) => void;
}

const BUNDLE_THEMES = [
  {
    tabBg: 'bg-[#FF4D8D]',
    tabText: 'text-[#FFFDF8]',
    accentBg: 'bg-[#FFF0F6]',
    badgeBg: 'bg-[#FF4D8D] text-[#FFFDF8]',
    btnBg: 'bg-[#FF4D8D] text-[#FFFDF8]',
    indexLabel: 'FILE 01 · CONCERT',
  },
  {
    tabBg: 'bg-[#1A4BFF]',
    tabText: 'text-[#FFFDF8]',
    accentBg: 'bg-[#EEF2FF]',
    badgeBg: 'bg-[#1A4BFF] text-[#FFFDF8]',
    btnBg: 'bg-[#1A4BFF] text-[#FFFDF8]',
    indexLabel: 'FILE 02 · BROADCAST',
  },
  {
    tabBg: 'bg-[#FF6B2C]',
    tabText: 'text-[#FFFDF8]',
    accentBg: 'bg-[#FFF4EE]',
    badgeBg: 'bg-[#FF6B2C] text-[#FFFDF8]',
    btnBg: 'bg-[#FFD600] text-[#111A3A]',
    indexLabel: 'FILE 03 · FILM CREW',
  },
];

export const CuratedBundlesSection: React.FC<CuratedBundlesSectionProps> = ({
  onApplyBundle,
}) => {
  const equipmentMap = React.useMemo(
    () => new Map(EQUIPMENT_CATALOG.map((item) => [item.id, item])),
    []
  );

  return (
    <section
      id="bundles"
      className="scroll-mt-24 sm:scroll-mt-28 py-12 sm:py-18 border-b-2 border-[#111A3A] bg-[#F7F4EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#FFD600] text-[#111A3A] border-2 border-[#111A3A] font-mono-tech text-[11px] font-black uppercase">
              <Layers className="w-3.5 h-3.5" />
              <span>QUICK PACKS · 一键批量装车</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#111A3A] mt-3 leading-none">
              高频实战套组档案
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-medium text-[#465070] max-w-md leading-relaxed">
            不想从 103 项里逐个挑？先一键导入剧组 / 巡演站姐最常用的整包配置，再在器材箱里按需增减单品数量。
          </p>
        </div>

        {/* 3 组彩色档案袋卡片（顶部错位文件夹索引耳） */}
        <div className="grid lg:grid-cols-3 gap-7 items-stretch">
          {CURATED_BUNDLES.map((bundle, idx) => {
            const theme = BUNDLE_THEMES[idx % BUNDLE_THEMES.length];
            const resolvedItems = bundle.items
              .map((b) => ({
                item: equipmentMap.get(b.equipmentId),
                qty: b.qty,
              }))
              .filter((x): x is { item: NonNullable<typeof x.item>; qty: number } =>
                Boolean(x.item)
              );

            const dailyTotal = resolvedItems.reduce(
              (sum, x) => sum + x.item.price * x.qty,
              0
            );
            const pieceCount = resolvedItems.reduce((sum, x) => sum + x.qty, 0);

            return (
              <div key={bundle.id} className="flex flex-col">
                {/* 顶部文件夹错位标签耳 */}
                <div className="flex items-end justify-between pr-2">
                  <div
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 border-2 border-b-0 border-[#111A3A] font-mono-tech text-[11px] font-black tracking-wider ${theme.tabBg} ${theme.tabText}`}
                  >
                    <span>{theme.indexLabel}</span>
                  </div>
                  <span className="font-mono-tech text-[11px] font-bold text-[#465070] pb-1">
                    共 {pieceCount} 件 · 日租 {formatRMB(dailyTotal)}
                  </span>
                </div>

                {/* 档案袋主体 */}
                <div className="flex-1 border-2 border-[#111A3A] bg-[#FFFDF8] poster-shadow p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-3.5">
                    <div>
                      <div className="text-[11px] font-bold text-[#465070]">
                        适用：{bundle.audience}
                      </div>
                      <h3 className="text-xl font-black text-[#111A3A] mt-1 leading-snug">
                        {bundle.title}
                      </h3>
                      <div className="text-xs font-bold text-[#1A4BFF] mt-0.5">
                        {bundle.subtitle}
                      </div>
                    </div>

                    <p className="text-xs text-[#465070] leading-relaxed">
                      {bundle.description}
                    </p>

                    {/* 真机缩略标本条 */}
                    <div className={`p-2.5 border-2 border-[#111A3A] ${theme.accentBg}`}>
                      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                        {resolvedItems.slice(0, 5).map(({ item, qty }) => (
                          <div
                            key={item.id}
                            className="shrink-0 w-14 bg-[#FFFDF8] border border-[#111A3A] p-1 text-center"
                            title={`${item.name} × ${qty}`}
                          >
                            <div className="h-10 flex items-center justify-center">
                              {item.image ? (
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="max-h-full max-w-full object-contain"
                                />
                              ) : (
                                <span className="text-[10px] font-mono-tech font-bold">
                                  {item.code}
                                </span>
                              )}
                            </div>
                            <div className="font-mono-tech text-[9px] font-black text-[#111A3A] border-t border-[#111A3A]/15 mt-0.5 pt-0.5">
                              ×{qty}
                            </div>
                          </div>
                        ))}
                        {resolvedItems.length > 5 && (
                          <div className="shrink-0 px-2 font-mono-tech text-[11px] font-black text-[#111A3A]">
                            +{resolvedItems.length - 5}项
                          </div>
                        )}
                      </div>

                      {/* 精简清单文字 */}
                      <div className="mt-2 pt-2 border-t border-dashed border-[#111A3A]/25 space-y-1">
                        {resolvedItems.map(({ item, qty }) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-2 text-[11px]"
                          >
                            <span className="text-[#111A3A] font-medium truncate">
                              {item.name}
                            </span>
                            <span className="font-mono-tech font-bold text-[#1A4BFF] shrink-0">
                              ×{qty}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 底部操作与日租核算 */}
                  <div className="space-y-2.5 pt-3 border-t-2 border-[#111A3A]/12">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-mono-tech font-bold text-[#465070] uppercase">
                          BUNDLE DAILY RATE
                        </div>
                        <div className="font-num font-bold text-2xl sm:text-3xl text-[#111A3A] leading-none mt-1">
                          {formatRMB(dailyTotal)}
                          <span className="text-xs font-bold text-[#465070] ml-1">/天</span>
                        </div>
                      </div>
                      {bundle.recommendAssistant && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#00C896]/25 border border-[#111A3A] text-[10px] font-black text-[#111A3A]">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#00A87E]" />
                          推荐配助理免押
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      <button
                        type="button"
                        onClick={() => onApplyBundle(bundle.id, false)}
                        className={`tactile-btn w-full py-2.5 px-3 border-2 border-[#111A3A] poster-shadow-sm text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer ${theme.btnBg}`}
                      >
                        <PackagePlus className="w-4 h-4" />
                        <span>一键装入全部 {pieceCount} 件器材</span>
                      </button>

                      {bundle.recommendAssistant && (
                        <button
                          type="button"
                          onClick={() => onApplyBundle(bundle.id, true)}
                          className="w-full py-2 px-3 border-2 border-[#111A3A] bg-[#00C896] hover:bg-[#00b587] text-[#111A3A] text-[11px] font-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>装入套组 + 同步开启 ¥800/天免押助理</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
