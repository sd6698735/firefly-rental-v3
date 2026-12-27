import React, { useState } from 'react';
import { X, Phone, Copy, Check, MapPin, Clock, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copiedPhone, setCopiedPhone] = useState(false);

  if (!isOpen) return null;

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = BRAND_INFO.phone;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2400);
    }
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#111A3A]/60 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md border-2 border-[#111A3A] bg-[#F7F4EC] poster-shadow overflow-hidden">
        {/* 顶部电光蓝名片头 */}
        <div className="p-5 bg-[#1A4BFF] text-[#FFFDF8] border-b-2 border-[#111A3A] flex items-start justify-between gap-3">
          <div>
            <span className="inline-block px-2 py-0.5 bg-[#FFD600] text-[#111A3A] border border-[#111A3A] font-mono-tech text-[10px] font-black uppercase">
              DIRECT DISPATCH · 客服直连
            </span>
            <h3 className="text-xl font-black mt-2">
              {BRAND_INFO.nameCn} {BRAND_INFO.nameEn} 调配中心
            </h3>
            <p className="text-xs text-[#FFFDF8]/85 mt-0.5">
              剧组批量锁档 / 演唱会大炮预订 / 定制调配 / 签约对接
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭联系弹窗"
            className="p-1.5 bg-[#FFD600] text-[#111A3A] border-2 border-[#111A3A] hover:bg-[#FFFDF8] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* 核心电话 / 微信同号卡片 */}
          <div className="border-2 border-[#111A3A] bg-[#FFD600] p-4 poster-shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#111A3A]">
                <MessageCircle className="w-4 h-4 text-[#1A4BFF]" />
                <span>客服电话 / 微信同号</span>
              </span>
              <span className="px-2 py-0.5 bg-[#00C896] text-[#111A3A] border border-[#111A3A] font-mono-tech text-[10px] font-black">
                秒回对接
              </span>
            </div>

            <div className="font-num font-bold text-3xl sm:text-4xl text-[#111A3A] tracking-wide">
              {BRAND_INFO.phone}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCopyPhone}
                className="tactile-btn py-2.5 px-3 border-2 border-[#111A3A] bg-[#FFFDF8] text-[#111A3A] text-xs font-black inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-4 h-4 text-[#00A87E]" />
                    <span>已复制微信号</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#1A4BFF]" />
                    <span>复制添加微信</span>
                  </>
                )}
              </button>

              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="tactile-btn py-2.5 px-3 border-2 border-[#111A3A] bg-[#1A4BFF] text-[#FFFDF8] text-xs font-black inline-flex items-center justify-center gap-1.5"
              >
                <Phone className="w-4 h-4 text-[#FFD600]" />
                <span>立即拨打电话</span>
              </a>
            </div>
          </div>

          {/* 坐标与出库时段 */}
          <div className="border-2 border-[#111A3A] bg-[#FFFDF8] p-4 space-y-2.5 text-xs">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#FF6B2C] shrink-0 mt-0.5" />
              <div>
                <div className="font-black text-[#111A3A]">库房与无影棚地址</div>
                <div className="text-[#465070] font-medium mt-0.5">
                  {BRAND_INFO.location}（支持自提 / 同城专车 / 助理押车直达）
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2 pt-2 border-t border-[#111A3A]/15">
              <Clock className="w-4 h-4 text-[#1A4BFF] shrink-0 mt-0.5" />
              <div>
                <div className="font-black text-[#111A3A]">出库与服务时间</div>
                <div className="text-[#465070] font-medium mt-0.5">
                  {BRAND_INFO.serviceHours}
                </div>
              </div>
            </div>
          </div>

          <p className="text-[11px] font-bold text-[#465070] leading-relaxed">
            建议先在页面选好清单并生成合作协议，再一键复制清单摘要发送给客服，沟通锁档更高效。
          </p>
        </div>
      </div>
    </div>
  );
};
