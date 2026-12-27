import React from 'react';
import { ShoppingBag, FileCheck2, ShieldCheck } from 'lucide-react';
import { formatRMB } from '../utils/agreement';

interface MobileCartBarProps {
  totalPieceCount: number;
  grandTotal: number;
  days: number;
  withAssistant: boolean;
  onOpenCart: () => void;
  onOpenAgreement: () => void;
}

export const MobileCartBar: React.FC<MobileCartBarProps> = ({
  totalPieceCount,
  grandTotal,
  days,
  withAssistant,
  onOpenCart,
  onOpenAgreement,
}) => {
  return (
    <div className="no-print lg:hidden fixed bottom-0 inset-x-0 z-40 border-t-2 border-[#111A3A] bg-[#FFFDF8] px-3 pt-2.5 safe-bottom shadow-[0_-6px_18px_rgba(17,26,58,0.12)]">
      <div className="max-w-xl mx-auto flex items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onOpenCart}
          className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
        >
          <div className="relative w-11 h-11 border-2 border-[#111A3A] bg-[#FFD600] flex items-center justify-center shrink-0">
            <ShoppingBag className="w-5 h-5 text-[#111A3A]" />
            <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 bg-[#1A4BFF] text-[#FFFDF8] border border-[#111A3A] font-mono-tech text-[10px] font-black flex items-center justify-center">
              {totalPieceCount}
            </span>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-nowrap">
              <span className="font-num font-bold text-xl text-[#1A4BFF] leading-none whitespace-nowrap">
                {formatRMB(grandTotal)}
              </span>
              {withAssistant && (
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-[#00C896] text-[#111A3A] border border-[#111A3A] text-[10px] font-black leading-none whitespace-nowrap shrink-0">
                  <ShieldCheck className="w-2.5 h-2.5 shrink-0" />
                  <span>免押</span>
                </span>
              )}
            </div>
            <div className="text-[11px] font-bold text-[#465070] truncate mt-0.5">
              {totalPieceCount > 0
                ? `${days}天 · 点此调租期/看明细`
                : '点选器材后自动核算总价'}
            </div>
          </div>
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="px-3 py-2.5 border-2 border-[#111A3A] bg-[#F7F4EC] text-[#111A3A] text-xs font-black cursor-pointer"
          >
            器材箱
          </button>
          <button
            type="button"
            disabled={totalPieceCount === 0 && !withAssistant}
            onClick={onOpenAgreement}
            className="px-3.5 py-2.5 border-2 border-[#111A3A] bg-[#1A4BFF] disabled:opacity-45 text-[#FFFDF8] text-xs font-black inline-flex items-center gap-1 cursor-pointer"
          >
            <FileCheck2 className="w-3.5 h-3.5 text-[#FFD600]" />
            <span>签协议</span>
          </button>
        </div>
      </div>
    </div>
  );
};
