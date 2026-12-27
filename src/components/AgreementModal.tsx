import React, { useState } from 'react';
import {
  X,
  Copy,
  Check,
  Printer,
  PhoneCall,
  ShieldCheck,
  FileCheck2,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import {
  CustomerForm,
  OrderPricing,
  addDaysToDateStr,
  buildWechatSummaryText,
  formatDateISO,
  formatRMB,
} from '../utils/agreement';

interface AgreementModalProps {
  isOpen: boolean;
  onClose: () => void;
  contractNo: string;
  startDate: string;
  days: number;
  withAssistant: boolean;
  pricing: OrderPricing;
  customer: CustomerForm;
  onCustomerChange: (next: CustomerForm) => void;
  onOpenContact: () => void;
}

const CLIENT_TYPES: CustomerForm['clientType'][] = [
  '影视剧组',
  '演唱会粉丝团',
  '品牌/机构',
  '个人摄影师',
];

const PICKUP_METHODS: CustomerForm['pickupMethod'][] = [
  '南京江宁门店自提',
  '同城专车送达',
  '随行设备助理押车送达',
];

export const AgreementModal: React.FC<AgreementModalProps> = ({
  isOpen,
  onClose,
  contractNo,
  startDate,
  days,
  withAssistant,
  pricing,
  customer,
  onCustomerChange,
  onOpenContact,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const endDate = addDaysToDateStr(startDate, days);
  const todayStr = formatDateISO(new Date());

  const handleCopySummary = async () => {
    const text = buildWechatSummaryText({
      contractNo,
      startDate,
      endDate,
      days,
      withAssistant,
      pricing,
      customer,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#F7F4EC]">
      {/* 顶部功能栏（打印时自动隐藏） */}
      <div className="no-print sticky top-0 z-30 border-b-2 border-[#111A3A] bg-[#FFFDF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 bg-[#1A4BFF] text-[#FFD600] border-2 border-[#111A3A] flex items-center justify-center shrink-0">
              <FileCheck2 className="w-4 h-4" />
            </span>
            <div className="truncate">
              <div className="text-sm sm:text-base font-black text-[#111A3A] truncate">
                《影视器材租赁合作协议》已自动生成
              </div>
              <div className="text-[11px] font-mono-tech font-bold text-[#465070]">
                协议号 {contractNo} · 实时同步表单，支持复制发微信或 A4 导出 PDF
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopySummary}
              className={`tactile-btn inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 border-2 border-[#111A3A] text-xs font-black cursor-pointer ${
                copied
                  ? 'bg-[#00C896] text-[#111A3A]'
                  : 'bg-[#FFD600] text-[#111A3A]'
              }`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? '已复制，去微信粘贴' : '复制清单发客服'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="tactile-btn hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 border-2 border-[#111A3A] bg-[#1A4BFF] text-[#FFFDF8] text-xs font-black cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>打印 / 导出 PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="返回选型页面"
              className="p-2 border-2 border-[#111A3A] bg-[#F7F4EC] hover:bg-[#FF4D8D] hover:text-white text-[#111A3A] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 主体双栏工作区 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* 左侧：承租方信息表单（打印时隐藏） */}
        <div className="no-print lg:col-span-4 space-y-5">
          <div className="border-2 border-[#111A3A] bg-[#FFFDF8] poster-shadow-sm p-5 space-y-4">
            <div>
              <div className="text-[10px] font-mono-tech font-black text-[#111A3A] bg-[#FFD600] border border-[#111A3A] inline-block px-2 py-0.5 uppercase">
                STEP 01 · LESSEE PROFILE
              </div>
              <h3 className="text-base font-black text-[#111A3A] mt-2">
                填写承租方信息（右侧协议实时同步）
              </h3>
            </div>

            <div>
              <label className="block text-xs font-black text-[#111A3A] mb-2">
                客户身份
              </label>
              <div className="grid grid-cols-2 gap-2">
                {CLIENT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => onCustomerChange({ ...customer, clientType: type })}
                    className={`py-2 px-2.5 text-xs font-black border-2 border-[#111A3A] transition-colors cursor-pointer ${
                      customer.clientType === type
                        ? 'bg-[#1A4BFF] text-[#FFFDF8]'
                        : 'bg-[#F7F4EC] text-[#111A3A] hover:bg-[#FFD600]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-[#111A3A] mb-1.5">
                剧组 / 粉丝团站名 / 公司或机构名称
              </label>
              <input
                type="text"
                value={customer.orgName}
                onChange={(e) =>
                  onCustomerChange({ ...customer, orgName: e.target.value })
                }
                placeholder="例如：XX 剧组摄制部 / XX 巡演应援站"
                className="w-full px-3 py-2.5 bg-[#F7F4EC] border-2 border-[#111A3A] focus:border-[#1A4BFF] focus:bg-[#FFFDF8] focus:outline-none text-sm font-medium text-[#111A3A] placeholder:text-[#727B96]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-black text-[#111A3A] mb-1.5">
                  联系人姓名
                </label>
                <input
                  type="text"
                  value={customer.contactName}
                  onChange={(e) =>
                    onCustomerChange({ ...customer, contactName: e.target.value })
                  }
                  placeholder="您的称呼"
                  className="w-full px-3 py-2.5 bg-[#F7F4EC] border-2 border-[#111A3A] focus:border-[#1A4BFF] focus:bg-[#FFFDF8] focus:outline-none text-sm font-medium text-[#111A3A] placeholder:text-[#727B96]"
                />
              </div>
              <div>
                <label className="block text-xs font-black text-[#111A3A] mb-1.5">
                  联系电话 / 微信
                </label>
                <input
                  type="tel"
                  value={customer.contactPhone}
                  onChange={(e) =>
                    onCustomerChange({ ...customer, contactPhone: e.target.value })
                  }
                  placeholder="手机号"
                  className="w-full px-3 py-2.5 bg-[#F7F4EC] border-2 border-[#111A3A] focus:border-[#1A4BFF] focus:bg-[#FFFDF8] focus:outline-none text-sm font-medium text-[#111A3A] placeholder:text-[#727B96]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-[#111A3A] mb-1.5">
                拍摄项目 / 演唱会场次（选填）
              </label>
              <input
                type="text"
                value={customer.projectTitle}
                onChange={(e) =>
                  onCustomerChange({ ...customer, projectTitle: e.target.value })
                }
                placeholder="例如：南京奥体巡演 / 上海商业直播"
                className="w-full px-3 py-2.5 bg-[#F7F4EC] border-2 border-[#111A3A] focus:border-[#1A4BFF] focus:bg-[#FFFDF8] focus:outline-none text-sm font-medium text-[#111A3A] placeholder:text-[#727B96]"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-[#111A3A] mb-1.5">
                交付与取还方式
              </label>
              <select
                value={
                  withAssistant ? '随行设备助理押车送达' : customer.pickupMethod
                }
                disabled={withAssistant}
                onChange={(e) =>
                  onCustomerChange({
                    ...customer,
                    pickupMethod: e.target.value as CustomerForm['pickupMethod'],
                  })
                }
                className="w-full px-3 py-2.5 bg-[#F7F4EC] border-2 border-[#111A3A] focus:border-[#1A4BFF] focus:outline-none text-sm font-bold text-[#111A3A] disabled:opacity-75"
              >
                {PICKUP_METHODS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-[#111A3A] mb-1.5">
                未列机型定制调配 / 特殊备注（选填）
              </label>
              <textarea
                rows={3}
                value={customer.extraRequests}
                onChange={(e) =>
                  onCustomerChange({ ...customer, extraRequests: e.target.value })
                }
                placeholder="如需要价目表以外的电影机/镜头或同款多台批量调配，请在此备注..."
                className="w-full px-3 py-2.5 bg-[#F7F4EC] border-2 border-[#111A3A] focus:border-[#1A4BFF] focus:bg-[#FFFDF8] focus:outline-none text-sm font-medium text-[#111A3A] placeholder:text-[#727B96] resize-none"
              />
            </div>
          </div>

          {/* 客服对接指引卡 */}
          <div className="border-2 border-[#111A3A] bg-[#1A4BFF] text-[#FFFDF8] poster-shadow-sm p-5 space-y-3">
            <div className="text-[10px] font-mono-tech font-black text-[#FFD600] uppercase">
              STEP 02 · CONFIRM &amp; SIGN
            </div>
            <h4 className="text-sm font-black">发送至荧野微信客服核对档期签约</h4>
            <p className="text-xs text-[#FFFDF8]/90 leading-relaxed">
              点击「复制清单发客服」或导出 A4 PDF 协议发送至客服微信（同手机号
              <span className="font-mono-tech font-black text-[#FFD600] mx-1">
                {BRAND_INFO.phone}
              </span>
              ），核对库房档期后即可正式签约出库。
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handlePrint}
                className="tactile-btn py-2.5 px-3 text-xs font-black border-2 border-[#111A3A] bg-[#FFFDF8] text-[#111A3A] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>打印 / 存 PDF</span>
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="tactile-btn py-2.5 px-3 text-xs font-black border-2 border-[#111A3A] bg-[#FFD600] text-[#111A3A] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>联系客服签约</span>
              </button>
            </div>
          </div>
        </div>

        {/* 右侧：A4 白底印刷级正式合作协议 */}
        <div className="lg:col-span-8">
          <div className="print-only-sheet bg-white text-[#111A3A] p-6 sm:p-10 border-2 border-[#111A3A] poster-shadow">
            {/* 文档页眉 */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b-2 border-[#111A3A]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-block px-2 py-0.5 bg-[#111A3A] text-[#FFD600] font-mono-tech text-xs font-bold tracking-widest">
                    FIREFLY · 荧野
                  </span>
                  <span className="font-mono-tech text-xs text-neutral-500">
                    EQUIPMENT RENTAL AGREEMENT
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight mt-2 text-[#111A3A]">
                  影视器材租赁合作协议
                </h1>
              </div>

              <div className="text-left sm:text-right font-mono-tech text-xs text-neutral-600 space-y-1">
                <div>
                  协议编号：<strong className="text-[#111A3A]">{contractNo}</strong>
                </div>
                <div>生成日期：{todayStr}</div>
                <div>服务坐标：{BRAND_INFO.location}</div>
              </div>
            </div>

            {/* 甲乙双方信息 */}
            <div className="grid sm:grid-cols-2 gap-6 py-5 border-b border-neutral-200 text-xs sm:text-sm">
              <div className="space-y-1.5">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-neutral-500">
                  出租方（甲方）
                </div>
                <div className="font-black text-[#111A3A] text-base">
                  荧野 FIREFLY 影视器材与影棚中心
                </div>
                <div className="text-neutral-600">地址：{BRAND_INFO.location}</div>
                <div className="text-neutral-600 font-mono-tech">
                  对接电话 / 微信：{BRAND_INFO.phone}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-neutral-500">
                  承租方（乙方 · {customer.clientType}）
                </div>
                <div className="font-black text-[#111A3A] text-base">
                  {customer.orgName.trim() || '（待填写剧组 / 粉丝团 / 单位名称）'}
                </div>
                <div className="text-neutral-600">
                  联系人：{customer.contactName.trim() || '待补充'} &nbsp;|&nbsp; 电话：
                  <span className="font-mono-tech">
                    {customer.contactPhone.trim() || '待补充'}
                  </span>
                </div>
                {customer.projectTitle.trim() && (
                  <div className="text-neutral-600">
                    拍摄项目：{customer.projectTitle.trim()}
                  </div>
                )}
              </div>
            </div>

            {/* 档期 / 交付 / 押金状态卡 */}
            <div className="grid sm:grid-cols-3 gap-3 py-5 border-b border-neutral-200 text-xs">
              <div className="p-3 bg-neutral-100">
                <div className="text-neutral-500 font-mono-tech">租赁档期</div>
                <div className="font-bold text-[#111A3A] mt-1 font-mono-tech">
                  {startDate} → {endDate}
                </div>
                <div className="text-neutral-600 mt-0.5">共计 {days} 天</div>
              </div>

              <div className="p-3 bg-neutral-100">
                <div className="text-neutral-500 font-mono-tech">交付方式</div>
                <div className="font-bold text-[#111A3A] mt-1">
                  {withAssistant ? '随行设备助理押车送达' : customer.pickupMethod}
                </div>
                <div className="text-neutral-600 mt-0.5">出库前满电整备清点</div>
              </div>

              <div
                className={`p-3 border ${
                  withAssistant
                    ? 'bg-emerald-50 border-emerald-300'
                    : 'bg-amber-50 border-amber-300'
                }`}
              >
                <div className="text-neutral-600 font-mono-tech">押金与助理方案</div>
                <div className="font-bold text-[#111A3A] mt-1 flex items-center gap-1">
                  {withAssistant ? (
                    <>
                      <ShieldCheck className="w-4 h-4 text-emerald-700" />
                      <span>已选设备助理 · 免押金</span>
                    </>
                  ) : (
                    <span>常规自主租赁 · 签约后付押金</span>
                  )}
                </div>
                <div className="text-neutral-600 mt-0.5">
                  {withAssistant
                    ? `助理 ¥${BRAND_INFO.assistantDailyRate}/天 全程管理与技术指导`
                    : '归还验收清点后押金原路退还'}
                </div>
              </div>
            </div>

            {/* 明细表格 */}
            <div className="py-5 border-b border-neutral-200">
              <div className="text-xs font-mono-tech uppercase tracking-wider text-neutral-500 mb-3">
                一、选定租赁器材与档期明细（共 {pricing.totalPieceCount} 件/项）
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-y border-neutral-300 bg-neutral-100 text-neutral-700 font-mono-tech text-[11px]">
                      <th className="py-2.5 px-2.5">编号</th>
                      <th className="py-2.5 px-2.5">器材名称与标配说明</th>
                      <th className="py-2.5 px-2.5 text-right">单价</th>
                      <th className="py-2.5 px-2.5 text-center">数量</th>
                      <th className="py-2.5 px-2.5 text-center">周期</th>
                      <th className="py-2.5 px-2.5 text-right">小计</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200">
                    {pricing.gearEntries.map(({ item, qty }) => (
                      <tr key={item.id}>
                        <td className="py-2.5 px-2.5 font-mono-tech text-xs text-neutral-500 align-top">
                          {item.code}
                        </td>
                        <td className="py-2.5 px-2.5 align-top">
                          <div className="font-bold text-[#111A3A]">{item.name}</div>
                          {item.notes && (
                            <div className="text-[11px] text-neutral-500 mt-0.5">
                              {item.notes}
                            </div>
                          )}
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono-tech tabular-nums align-top">
                          ¥{item.price}
                        </td>
                        <td className="py-2.5 px-2.5 text-center font-mono-tech tabular-nums align-top">
                          {qty}
                        </td>
                        <td className="py-2.5 px-2.5 text-center font-mono-tech tabular-nums align-top">
                          {days}天
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono-tech font-bold tabular-nums align-top">
                          {formatRMB(item.price * qty * days)}
                        </td>
                      </tr>
                    ))}

                    {pricing.studioEntries.map(({ item, qty }) => (
                      <tr key={item.id}>
                        <td className="py-2.5 px-2.5 font-mono-tech text-xs text-neutral-500 align-top">
                          {item.code}
                        </td>
                        <td className="py-2.5 px-2.5 align-top">
                          <div className="font-bold text-[#111A3A]">{item.name}</div>
                          <div className="text-[11px] text-neutral-500 mt-0.5">
                            独立档期计费 · 含棚内免费使用 42 款灯光附件、水电网与独立化妆间
                          </div>
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono-tech tabular-nums align-top">
                          ¥{item.price}
                        </td>
                        <td className="py-2.5 px-2.5 text-center font-mono-tech tabular-nums align-top">
                          {qty}
                        </td>
                        <td className="py-2.5 px-2.5 text-center font-mono-tech align-top">
                          {item.unit}
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono-tech font-bold tabular-nums align-top">
                          {formatRMB(item.price * qty)}
                        </td>
                      </tr>
                    ))}

                    {withAssistant && (
                      <tr className="bg-emerald-50/70">
                        <td className="py-2.5 px-2.5 font-mono-tech text-xs text-emerald-700 align-top">
                          SRV-01
                        </td>
                        <td className="py-2.5 px-2.5 align-top">
                          <div className="font-bold text-emerald-950 flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                            <span>荧野随行专业设备助理（设备管理 + 现场技术指导）</span>
                          </div>
                          <div className="text-[11px] text-emerald-700 mt-0.5">
                            享全单免押金权益
                          </div>
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono-tech tabular-nums align-top">
                          ¥{BRAND_INFO.assistantDailyRate}
                        </td>
                        <td className="py-2.5 px-2.5 text-center font-mono-tech align-top">
                          1名
                        </td>
                        <td className="py-2.5 px-2.5 text-center font-mono-tech align-top">
                          {days}天
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono-tech font-bold text-emerald-900 tabular-nums align-top">
                          {formatRMB(pricing.assistantFee)}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* 费用汇总 */}
              <div className="mt-4 flex flex-col items-end space-y-1.5 text-xs sm:text-sm">
                {pricing.gearRentalTotal > 0 && (
                  <div className="flex items-center gap-6 text-neutral-600">
                    <span>器材租金小计：</span>
                    <span className="font-mono-tech font-bold text-[#111A3A] w-28 text-right tabular-nums">
                      {formatRMB(pricing.gearRentalTotal)}
                    </span>
                  </div>
                )}
                {pricing.studioTotal > 0 && (
                  <div className="flex items-center gap-6 text-neutral-600">
                    <span>无影棚档期费：</span>
                    <span className="font-mono-tech font-bold text-[#111A3A] w-28 text-right tabular-nums">
                      {formatRMB(pricing.studioTotal)}
                    </span>
                  </div>
                )}
                {withAssistant && (
                  <div className="flex items-center gap-6 text-emerald-800">
                    <span>设备助理服务费：</span>
                    <span className="font-mono-tech font-bold w-28 text-right tabular-nums">
                      {formatRMB(pricing.assistantFee)}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-6 text-neutral-600">
                  <span>设备押金：</span>
                  <span className="font-bold text-[#111A3A] w-28 text-right">
                    {withAssistant ? '¥0（免押金）' : '签约核定支付'}
                  </span>
                </div>
                <div className="pt-2 mt-1 border-t-2 border-[#111A3A] flex items-center gap-6">
                  <span className="font-black text-base text-[#111A3A]">
                    协议租金合计：
                  </span>
                  <span className="font-mono-tech text-2xl font-black text-[#111A3A] w-32 text-right tabular-nums">
                    {formatRMB(pricing.grandTotal)}
                  </span>
                </div>
              </div>

              {customer.extraRequests.trim() && (
                <div className="mt-4 p-3 bg-neutral-100 border-l-4 border-[#1A4BFF] text-xs text-neutral-700">
                  <strong>补充调配 / 备注说明：</strong>
                  {customer.extraRequests.trim()}
                </div>
              )}
            </div>

            {/* 平等坦诚合作约定（严守文案红线：无霸王条款、无过度防御免责） */}
            <div className="py-5 border-b border-neutral-200 space-y-2.5 text-xs leading-relaxed text-neutral-700">
              <div className="font-mono-tech uppercase tracking-wider text-neutral-500">
                二、合作约定
              </div>
              <p>
                <strong>1. 出库整备与交付清点：</strong>
                甲方在器材出库前完成传感器及机身清洁、功能复核与满电整备；双方在交付现场共同核验器材型号、附件清单与外观状态，确认无误后开启拍摄。
              </p>
              <p>
                <strong>2. 租期与档期协同：</strong>
                租赁费用按上述约定档期及天数核算。如拍摄过程中因剧组通告或演出安排需要续租、调整档期或临时增配器材，提前与甲方客服沟通，甲方优先协调库房资源支持。
              </p>
              <p>
                <strong>3. 费用结算与押金约定：</strong>
                {withAssistant
                  ? `本单已选配甲方专业设备助理随行（¥${BRAND_INFO.assistantDailyRate}/天），助理全程负责现场器材管理、装卸协助与参数使用指导，本单免收设备押金。`
                  : '本单采用自主租赁模式，双方签约确认后乙方向甲方客服支付约定设备押金；器材如期归还并完成清点后，押金原路快速退还。'}
              </p>
              <p>
                <strong>4. 器材爱护与现场互助：</strong>
                乙方在拍摄期间按影视器材常规规范妥善使用设备。拍摄中如遇任何技术疑问或突发状况，随时联络荧野团队获取技术支持与备机协调；若发生意外磕碰或零件损耗，双方本着实事求是原则，按实际官方维修或配件成本透明协商处理。
              </p>
              <p>
                <strong>5. 协议生效：</strong>
                本模板用于在线选型确认，转发至甲方客服核对库房实时档期并经双方签字或电子确认后正式生效。
              </p>
            </div>

            {/* 签署栏 */}
            <div className="pt-6 grid grid-cols-2 gap-8 text-xs text-neutral-700">
              <div className="space-y-6">
                <div className="font-bold text-[#111A3A]">
                  甲方（出租方）：荧野 FIREFLY
                </div>
                <div className="border-b border-neutral-400 pb-1 text-neutral-400">
                  签章 / 客服代表确认：
                </div>
                <div className="font-mono-tech text-neutral-500">
                  签署日期：____ 年 __ 月 __ 日
                </div>
              </div>

              <div className="space-y-6">
                <div className="font-bold text-[#111A3A]">
                  乙方（承租方）：
                  {customer.orgName.trim() ||
                    customer.contactName.trim() ||
                    '__________________'}
                </div>
                <div className="border-b border-neutral-400 pb-1 text-neutral-400">
                  签字 / 盖章确认：
                </div>
                <div className="font-mono-tech text-neutral-500">
                  签署日期：____ 年 __ 月 __ 日
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
