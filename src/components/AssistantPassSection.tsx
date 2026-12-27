import React from 'react';
import { ShieldCheck, CheckCircle2, Sparkles, Wrench, Truck, ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { formatRMB } from '../utils/agreement';

interface AssistantPassSectionProps {
  withAssistant: boolean;
  days: number;
  onToggleAssistant: () => void;
}

export const AssistantPassSection: React.FC<AssistantPassSectionProps> = ({
  withAssistant,
  days,
  onToggleAssistant,
}) => {
  const assistantSubtotal = BRAND_INFO.assistantDailyRate * Math.max(1, days);

  return (
    <section
      id="assistant-pass"
      className="scroll-mt-24 sm:scroll-mt-28 py-12 sm:py-16 border-b-2 border-[#111A3A] bg-[#F7F4EC] bg-halftone-blue"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* 立体演出通行证 / 撕票券海报 */}
        <div className="relative border-2 border-[#111A3A] bg-[#FFD600] poster-shadow overflow-visible">
          {/* 顶部多巴胺通行证吊带挂孔装饰 */}
          <div className="hidden sm:flex justify-center -mt-4 mb-0 pointer-events-none">
            <div className="px-5 py-1 bg-[#111A3A] text-[#FFD600] font-mono-tech text-[10px] font-black tracking-[0.25em] uppercase border-2 border-[#111A3A]">
              ★ ALL ACCESS · ZERO DEPOSIT PASS ★
            </div>
          </div>

          <div className="grid lg:grid-cols-12 relative">
            {/* 左主票面（8 栏）：亮黄演出通行证主视觉 */}
            <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#111A3A] pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-[#1A4BFF] text-[#FFFDF8] border border-[#111A3A] font-mono-tech text-[11px] font-extrabold">
                    VIP CREW PASS
                  </span>
                  <span className="font-mono-tech text-xs font-bold text-[#111A3A]">
                    NO. FF-ASSIST-0800
                  </span>
                </div>
                <span className="px-2.5 py-0.5 bg-[#00C896] text-[#111A3A] border border-[#111A3A] font-mono-tech text-[11px] font-black">
                  勾选自动免押金
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="text-3xl sm:text-5xl font-black text-[#111A3A] tracking-tight leading-none">
                    ¥{BRAND_INFO.assistantDailyRate}
                    <span className="text-lg sm:text-2xl font-extrabold">/天</span>
                  </h2>
                  <span className="text-xl sm:text-3xl font-black text-[#1A4BFF] bg-[#FFFDF8] px-3 py-1 border-2 border-[#111A3A] poster-shadow-sm">
                    随行设备助理 · 全程免押金
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-bold text-[#111A3A]/85 leading-relaxed max-w-2xl">
                  大批量出库不想垫付高额押金，或现场人手紧凑？选配荧野专业设备助理随行跟组，全程承担器材押车送达、现场管理与使用指导，直接免除全额押金。
                </p>
              </div>

              {/* 三项现场硬核价值（紧致印刷徽章，非空洞四宫格） */}
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="bg-[#FFFDF8] border-2 border-[#111A3A] p-3.5">
                  <div className="flex items-center gap-1.5 text-[#1A4BFF] font-black text-xs">
                    <ShieldCheck className="w-4 h-4" />
                    <span>0 元设备押金</span>
                  </div>
                  <p className="text-[11px] text-[#465070] mt-1 font-medium leading-relaxed">
                    无需筹备设备押金，预算全留给制作本身。
                  </p>
                </div>

                <div className="bg-[#FFFDF8] border-2 border-[#111A3A] p-3.5">
                  <div className="flex items-center gap-1.5 text-[#FF6B2C] font-black text-xs">
                    <Wrench className="w-4 h-4" />
                    <span>设备管理 + 指导</span>
                  </div>
                  <p className="text-[11px] text-[#465070] mt-1 font-medium leading-relaxed">
                    装卸架设、灯光控台协同与机身参数现场指导。
                  </p>
                </div>

                <div className="bg-[#FFFDF8] border-2 border-[#111A3A] p-3.5">
                  <div className="flex items-center gap-1.5 text-[#00A87E] font-black text-xs">
                    <Truck className="w-4 h-4" />
                    <span>押车送达直抵片场</span>
                  </div>
                  <p className="text-[11px] text-[#465070] mt-1 font-medium leading-relaxed">
                    满电出库清点直送现场，剧组开机即拍。
                  </p>
                </div>
              </div>

              {/* 常规自主租赁的坦诚说明 */}
              <div className="text-[11px] sm:text-xs font-bold text-[#111A3A]/80 bg-[#FFFDF8]/75 border border-[#111A3A]/40 px-3.5 py-2.5 flex flex-wrap items-center gap-2">
                <span className="px-1.5 py-0.5 bg-[#111A3A] text-[#FFFDF8] font-mono-tech text-[10px]">
                  常规方案说明
                </span>
                <span>
                  若暂不需要助理随行，也可自主选型租赁：签订合作协议后向客服支付约定押金，归还验收清点后原路快速退还。
                </span>
              </div>
            </div>

            {/* 中间撕票线 + 上下半圆打孔缺口（仅桌面端显示左右撕裂口，移动端上下撕裂口） */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-0 bottom-0 left-[66.6667%] -translate-x-1/2 z-20 pointer-events-none"
            >
              <div className="w-7 h-7 rounded-full bg-[#F7F4EC] border-2 border-[#111A3A] -mt-3.5" />
              <div className="h-[calc(100%-28px)] border-l-[3px] border-dashed border-[#111A3A] mx-auto w-0" />
              <div className="w-7 h-7 rounded-full bg-[#F7F4EC] border-2 border-[#111A3A] -mb-3.5" />
            </div>

            {/* 右副票根（4 栏）：交互开关撕票区，勾选后实时翻色 */}
            <div
              className={`lg:col-span-4 border-t-2 border-dashed lg:border-t-0 lg:border-l-0 border-[#111A3A] p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                withAssistant
                  ? 'bg-[#00C896] text-[#111A3A]'
                  : 'bg-[#1A4BFF] text-[#FFFDF8]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono-tech text-[11px] font-bold">
                  <span>STUB · 权益核验联</span>
                  <span className="px-2 py-0.5 bg-[#111A3A] text-[#FFD600]">
                    {withAssistant ? 'ACTIVE' : 'OPTIONAL'}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-bold opacity-85">
                    当前租赁周期（{days} 天）助理小计
                  </div>
                  <div className="font-num font-bold text-4xl sm:text-5xl mt-1 leading-none">
                    {formatRMB(assistantSubtotal)}
                  </div>
                  <div className="text-xs font-bold mt-1 opacity-90">
                    {withAssistant
                      ? '已计入器材箱总价 · 押金自动归零 ¥0'
                      : '勾选后即免全单押金，并实时同步进协议'}
                  </div>
                </div>

                {/* 模拟票根条形码纹理 */}
                <div
                  aria-hidden="true"
                  className="h-9 w-full opacity-85"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, #111A3A 0px, #111A3A 2px, transparent 2px, transparent 5px, #111A3A 5px, #111A3A 9px, transparent 9px, transparent 12px)',
                  }}
                />
              </div>

              <div className="pt-5">
                <button
                  type="button"
                  onClick={onToggleAssistant}
                  className={`tactile-btn w-full py-3.5 px-4 border-2 border-[#111A3A] poster-shadow-sm font-black text-sm flex items-center justify-center gap-2 cursor-pointer ${
                    withAssistant
                      ? 'bg-[#FFFDF8] text-[#111A3A]'
                      : 'bg-[#FFD600] text-[#111A3A]'
                  }`}
                >
                  {withAssistant ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-[#00A87E]" />
                      <span>已激活随行助理 · 点击取消</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-[#1A4BFF]" />
                      <span>勾选随行助理（免押金）</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
