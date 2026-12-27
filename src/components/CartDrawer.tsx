import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShieldCheck,
  FileCheck2,
  Calendar,
  Share2,
  Check,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import {
  OrderPricing,
  addDaysToDateStr,
  buildShareableSelectionUrl,
  formatRMB,
} from '../utils/agreement';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  pricing: OrderPricing;
  cartQuantities: Record<string, number>;
  startDate: string;
  onStartDateChange: (val: string) => void;
  days: number;
  onDaysChange: (val: number) => void;
  withAssistant: boolean;
  onToggleAssistant: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onClearCart: () => void;
  onOpenAgreement: () => void;
}

const QUICK_DAYS = [1, 2, 3, 5, 7];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  pricing,
  cartQuantities,
  startDate,
  onStartDateChange,
  days,
  onDaysChange,
  withAssistant,
  onToggleAssistant,
  onUpdateQty,
  onClearCart,
  onOpenAgreement,
}) => {
  const [linkCopied, setLinkCopied] = useState(false);

  if (!isOpen) return null;

  const endDate = addDaysToDateStr(startDate, days);
  const isEmpty = pricing.totalPieceCount === 0 && !withAssistant;

  const handleCopyShareLink = async () => {
    const url = buildShareableSelectionUrl({
      cartQuantities,
      days,
      withAssistant,
    });
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2400);
    }
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end">
      {/* 半透明遮罩 */}
      <div
        className="fixed inset-0 bg-[#111A3A]/55 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* 右侧器材箱抽屉 */}
      <aside className="relative z-10 w-full max-w-lg bg-[#F7F4EC] border-l-2 border-[#111A3A] h-full flex flex-col">
        {/* 抽屉头部（电光蓝） */}
        <div className="px-4 sm:px-5 py-4 bg-[#1A4BFF] text-[#FFFDF8] border-b-2 border-[#111A3A] flex items-center justify-between gap-2 shrink-0">
          <div>
            <div className="font-mono-tech text-[10px] font-bold text-[#FFD600] uppercase tracking-widest">
              DISPATCH BOX · 实时核算
            </div>
            <h2 className="text-lg font-black leading-tight mt-0.5">
              我的器材箱（{pricing.totalPieceCount} 件）
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {pricing.totalPieceCount > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="px-2.5 py-1.5 bg-[#FFFDF8]/15 hover:bg-[#FF4D8D] text-[#FFFDF8] border border-[#FFFDF8]/40 text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>清空</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭器材箱"
              className="p-2 bg-[#FFD600] text-[#111A3A] border-2 border-[#111A3A] hover:bg-[#FFFDF8] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 可滚动主体 */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {/* 档期与天数设置卡 */}
          <div className="border-2 border-[#111A3A] bg-[#FFFDF8] p-4 poster-shadow-sm space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#111A3A]">
                <Calendar className="w-4 h-4 text-[#1A4BFF]" />
                <span>租赁档期与天数</span>
              </span>
              <span className="font-mono-tech text-[11px] font-bold text-[#1A4BFF]">
                {startDate} → {endDate}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#465070] mb-1">
                  起租日期
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => onStartDateChange(e.target.value)}
                  className="w-full px-2.5 py-2 bg-[#F7F4EC] border-2 border-[#111A3A] font-mono-tech text-xs font-bold text-[#111A3A] focus:bg-[#FFFDF8] focus:border-[#1A4BFF] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#465070] mb-1">
                  租赁天数（1–90天）
                </label>
                <div className="grid grid-cols-3 border-2 border-[#111A3A] bg-[#F7F4EC]">
                  <button
                    type="button"
                    onClick={() => onDaysChange(Math.max(1, days - 1))}
                    aria-label="减少租期天数"
                    className="py-1.5 flex items-center justify-center hover:bg-[#FFD600] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={90}
                    value={days}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (!Number.isNaN(val)) {
                        onDaysChange(Math.max(1, Math.min(90, val)));
                      }
                    }}
                    className="w-full text-center bg-[#FFFDF8] border-x-2 border-[#111A3A] font-mono-tech text-xs font-black text-[#111A3A] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => onDaysChange(Math.min(90, days + 1))}
                    aria-label="增加租期天数"
                    className="py-1.5 flex items-center justify-center hover:bg-[#FFD600] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* 快捷天数芯片 */}
            <div className="flex items-center gap-1.5">
              {QUICK_DAYS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => onDaysChange(d)}
                  className={`flex-1 py-1 border-2 border-[#111A3A] font-mono-tech text-xs font-black transition-colors cursor-pointer ${
                    days === d
                      ? 'bg-[#1A4BFF] text-[#FFFDF8]'
                      : 'bg-[#F7F4EC] text-[#111A3A] hover:bg-[#FFD600]'
                  }`}
                >
                  {d}天
                </button>
              ))}
            </div>
          </div>

          {/* 随行设备助理免押开关卡 */}
          <button
            type="button"
            onClick={onToggleAssistant}
            className={`w-full text-left border-2 border-[#111A3A] p-4 poster-shadow-sm transition-colors cursor-pointer ${
              withAssistant ? 'bg-[#00C896] text-[#111A3A]' : 'bg-[#FFD600] text-[#111A3A]'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-black">
                  {withAssistant ? (
                    <ShieldCheck className="w-4 h-4" />
                  ) : (
                    <Sparkles className="w-4 h-4 text-[#1A4BFF]" />
                  )}
                  <span>
                    随行设备助理 ¥{BRAND_INFO.assistantDailyRate}/天（勾选自动免押金）
                  </span>
                </div>
                <p className="text-[11px] font-bold opacity-85 leading-relaxed">
                  {withAssistant
                    ? `已勾选 · 全程负责设备管理与现场指导，本单免除全额押金（小计 ${formatRMB(pricing.assistantFee)}）`
                    : '点击勾选即享全单免押金；如暂不选，签订合同后向客服支付约定押金'}
                </p>
              </div>

              <div
                className={`shrink-0 w-12 h-7 border-2 border-[#111A3A] p-0.5 flex items-center transition-colors ${
                  withAssistant ? 'bg-[#111A3A] justify-end' : 'bg-[#FFFDF8] justify-start'
                }`}
              >
                <span
                  className={`w-5 h-5 block border border-[#111A3A] ${
                    withAssistant ? 'bg-[#00C896]' : 'bg-[#1A4BFF]'
                  }`}
                />
              </div>
            </div>
          </button>

          {/* 已选清单分区列表 */}
          {pricing.totalPieceCount === 0 ? (
            <div className="border-2 border-dashed border-[#111A3A]/35 bg-[#FFFDF8] p-8 text-center space-y-2">
              <div className="text-sm font-black text-[#111A3A]">
                器材箱目前还是空的
              </div>
              <p className="text-xs text-[#465070]">
                去 103 项价目表点选需要的电影机、镜头、灯光或无影棚，也可直接一键导入实战套组。
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* 外拍器材清单（按天数计费） */}
              {pricing.gearEntries.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-black text-[#111A3A]">
                    <span>■ 外拍与棚拍器材（× {days} 天）</span>
                    <span className="font-mono-tech text-[#1A4BFF]">
                      {formatRMB(pricing.gearRentalTotal)}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {pricing.gearEntries.map(({ item, qty }) => (
                      <div
                        key={item.id}
                        className="border-2 border-[#111A3A] bg-[#FFFDF8] p-2.5 flex items-center gap-3"
                      >
                        {/* 缩略图或幕布色块 */}
                        <div className="w-12 h-12 shrink-0 border border-[#111A3A]/20 bg-white flex items-center justify-center overflow-hidden">
                          {item.swatch ? (
                            <div
                              className="w-full h-full"
                              style={{ background: item.swatch }}
                            />
                          ) : item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="max-h-full max-w-full object-contain p-0.5"
                            />
                          ) : (
                            <span className="font-mono-tech text-[10px]">
                              {item.code}
                            </span>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-black text-[#111A3A] truncate">
                            {item.name}
                          </div>
                          <div className="font-mono-tech text-[11px] font-bold text-[#465070] mt-0.5">
                            ¥{item.price}/天 × {qty} × {days}天 ={' '}
                            <span className="text-[#1A4BFF] font-black">
                              {formatRMB(item.price * qty * days)}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center border-2 border-[#111A3A] bg-[#F7F4EC] shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`减少 ${item.name}`}
                            className="p-1.5 hover:bg-[#FFD600] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 font-mono-tech text-xs font-black bg-[#FFFDF8] border-x border-[#111A3A]">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`增加 ${item.name}`}
                            className="p-1.5 hover:bg-[#FFD600] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 无影棚档期（独立核算，不乘外拍天数） */}
              {pricing.studioEntries.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-black text-[#111A3A]">
                    <span>■ 无影棚空间（按所选档期独立核算）</span>
                    <span className="font-mono-tech text-[#9B6BFF]">
                      {formatRMB(pricing.studioTotal)}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {pricing.studioEntries.map(({ item, qty }) => (
                      <div
                        key={item.id}
                        className="border-2 border-[#111A3A] bg-[#FFFDF8] p-2.5 flex items-center gap-3"
                      >
                        <div className="w-12 h-12 shrink-0 border border-[#111A3A] overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-black text-[#111A3A] truncate">
                            {item.name}
                          </div>
                          <div className="font-mono-tech text-[11px] font-bold text-[#465070] mt-0.5">
                            ¥{item.price}/{item.unit} × {qty} ={' '}
                            <span className="text-[#9B6BFF] font-black">
                              {formatRMB(item.price * qty)}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center border-2 border-[#111A3A] bg-[#F7F4EC] shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`减少 ${item.name}`}
                            className="p-1.5 hover:bg-[#FFD600] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 font-mono-tech text-xs font-black bg-[#FFFDF8] border-x border-[#111A3A]">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`增加 ${item.name}`}
                            className="p-1.5 hover:bg-[#FFD600] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 底部固定结算栏 */}
        <div className="p-4 sm:p-5 bg-[#FFFDF8] border-t-2 border-[#111A3A] space-y-3 shrink-0 safe-bottom">
          <div className="space-y-1 text-xs font-bold">
            {pricing.gearRentalTotal > 0 && (
              <div className="flex justify-between text-[#465070]">
                <span>
                  器材租金（日租 {formatRMB(pricing.gearDailyTotal)} × {days}天）
                </span>
                <span className="font-mono-tech text-[#111A3A]">
                  {formatRMB(pricing.gearRentalTotal)}
                </span>
              </div>
            )}
            {pricing.studioTotal > 0 && (
              <div className="flex justify-between text-[#465070]">
                <span>无影棚档期费（独立核算）</span>
                <span className="font-mono-tech text-[#111A3A]">
                  {formatRMB(pricing.studioTotal)}
                </span>
              </div>
            )}
            {withAssistant && (
              <div className="flex justify-between text-[#009973]">
                <span>随行设备助理（¥{BRAND_INFO.assistantDailyRate} × {days}天）</span>
                <span className="font-mono-tech">
                  {formatRMB(pricing.assistantFee)}
                </span>
              </div>
            )}
            <div className="flex justify-between text-[#465070]">
              <span>押金状态</span>
              <span
                className={
                  withAssistant
                    ? 'text-[#009973] font-black'
                    : 'text-[#111A3A] font-bold'
                }
              >
                {withAssistant ? '¥0（已免押金）' : '签约后向客服支付押金'}
              </span>
            </div>
            <div className="flex items-baseline justify-between pt-2 border-t-2 border-[#111A3A]">
              <span className="text-sm font-black text-[#111A3A]">预估费用总计</span>
              <span className="font-num font-bold text-3xl text-[#1A4BFF] leading-none">
                {formatRMB(pricing.grandTotal)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2">
            <button
              type="button"
              disabled={pricing.totalPieceCount === 0}
              onClick={handleCopyShareLink}
              className="col-span-5 py-3 px-2.5 border-2 border-[#111A3A] bg-[#F7F4EC] hover:bg-[#FFD600] disabled:opacity-45 text-[#111A3A] text-xs font-black inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
            >
              {linkCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#00A87E]" />
                  <span>链接已复制</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#1A4BFF]" />
                  <span>分享选型清单</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={isEmpty}
              onClick={onOpenAgreement}
              className="tactile-btn col-span-7 py-3 px-3 border-2 border-[#111A3A] bg-[#1A4BFF] hover:bg-[#1236C4] disabled:opacity-45 text-[#FFFDF8] poster-shadow-sm text-xs sm:text-sm font-black inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4 text-[#FFD600]" />
              <span>生成租赁合作协议</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};
