import { BRAND_INFO } from '../data/brand';
import { EquipmentItem } from '../data/equipment';

export interface CartEntry {
  item: EquipmentItem;
  qty: number;
}

export interface CustomerForm {
  clientType: '影视剧组' | '演唱会粉丝团' | '品牌/机构' | '个人摄影师';
  orgName: string;
  contactName: string;
  contactPhone: string;
  projectTitle: string;
  pickupMethod: '南京江宁门店自提' | '同城专车送达' | '随行设备助理押车送达';
  extraRequests: string;
}

export interface OrderPricing {
  gearEntries: CartEntry[];
  studioEntries: CartEntry[];
  gearDailyTotal: number;
  gearRentalTotal: number;
  studioTotal: number;
  assistantFee: number;
  grandTotal: number;
  totalPieceCount: number;
  depositFree: boolean;
}

export function calculateOrderPricing(
  entries: CartEntry[],
  days: number,
  withAssistant: boolean
): OrderPricing {
  const safeDays = Math.max(1, Math.floor(days || 1));
  const gearEntries = entries.filter((e) => !e.item.isStudio);
  const studioEntries = entries.filter((e) => e.item.isStudio);

  const gearDailyTotal = gearEntries.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0
  );
  const gearRentalTotal = gearDailyTotal * safeDays;

  // 无影棚按选定档期独立核算（时租/半天/全天），避免按外拍器材天数误乘
  const studioTotal = studioEntries.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0
  );

  const assistantFee = withAssistant ? BRAND_INFO.assistantDailyRate * safeDays : 0;
  const grandTotal = gearRentalTotal + studioTotal + assistantFee;
  const totalPieceCount = entries.reduce((sum, entry) => sum + entry.qty, 0);

  return {
    gearEntries,
    studioEntries,
    gearDailyTotal,
    gearRentalTotal,
    studioTotal,
    assistantFee,
    grandTotal,
    totalPieceCount,
    depositFree: withAssistant,
  };
}

export function getTomorrowDateStr(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return formatDateISO(d);
}

export function addDaysToDateStr(startDateStr: string, days: number): string {
  const base = startDateStr ? new Date(`${startDateStr}T00:00:00`) : new Date();
  if (Number.isNaN(base.getTime())) return '';
  base.setDate(base.getDate() + Math.max(1, days));
  return formatDateISO(base);
}

export function formatDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function generateContractNumber(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `FF-${y}${m}${d}-${rand}`;
}

export function formatRMB(amount: number): string {
  return `¥${amount.toLocaleString('zh-CN')}`;
}

export function buildShareableSelectionUrl(params: {
  cartQuantities: Record<string, number>;
  days: number;
  withAssistant: boolean;
}): string {
  const url = new URL(window.location.href);
  url.search = '';
  const pairs = Object.entries(params.cartQuantities)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => `${id}:${qty}`);
  if (pairs.length > 0) {
    url.searchParams.set('items', pairs.join(','));
  }
  url.searchParams.set('days', String(Math.max(1, params.days)));
  if (params.withAssistant) {
    url.searchParams.set('asst', '1');
  }
  return url.toString();
}

export function parseSelectionFromUrl(validIds: Set<string>): {
  cartQuantities?: Record<string, number>;
  days?: number;
  withAssistant?: boolean;
} | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const itemsParam = params.get('items');
    if (!itemsParam) return null;

    const cartQuantities: Record<string, number> = {};
    itemsParam.split(',').forEach((segment) => {
      const [id, qtyStr] = segment.split(':');
      const qty = parseInt(qtyStr || '0', 10);
      if (id && validIds.has(id) && qty > 0 && qty <= 99) {
        cartQuantities[id] = qty;
      }
    });

    if (Object.keys(cartQuantities).length === 0) return null;

    const parsedDays = parseInt(params.get('days') || '1', 10);
    const days = !Number.isNaN(parsedDays) && parsedDays >= 1 ? Math.min(90, parsedDays) : 1;
    const withAssistant = params.get('asst') === '1';

    return { cartQuantities, days, withAssistant };
  } catch {
    return null;
  }
}

export function buildWechatSummaryText(params: {
  contractNo: string;
  startDate: string;
  endDate: string;
  days: number;
  withAssistant: boolean;
  pricing: OrderPricing;
  customer: CustomerForm;
}): string {
  const { contractNo, startDate, endDate, days, withAssistant, pricing, customer } = params;
  const lines: string[] = [
    `【荧野 FIREFLY 器材选型与租赁协议确认单】`,
    `协议参考号：${contractNo}`,
    `客户身份：${customer.clientType}${customer.orgName ? ` · ${customer.orgName}` : ''}`,
    `对接联系人：${customer.contactName || '待补充'} ${customer.contactPhone || ''}`.trim(),
    customer.projectTitle ? `项目/活动：${customer.projectTitle}` : '',
    `租赁档期：${startDate} 至 ${endDate}（共 ${days} 天）`,
    `交付方式：${withAssistant ? '随行设备助理押车送达 / 现场协同' : customer.pickupMethod}`,
    `————————————`,
  ].filter(Boolean);

  if (pricing.gearEntries.length > 0) {
    lines.push(`■ 器材清单（按 ${days} 天计费）：`);
    pricing.gearEntries.forEach(({ item, qty }, idx) => {
      const sub = item.price * qty * days;
      lines.push(
        `${idx + 1}. ${item.name} × ${qty}（¥${item.price}/天 × ${days}天 = ¥${sub}）`
      );
    });
  }

  if (pricing.studioEntries.length > 0) {
    lines.push(`■ 无影棚档期（独立核算）：`);
    pricing.studioEntries.forEach(({ item, qty }, idx) => {
      const sub = item.price * qty;
      lines.push(`${idx + 1}. ${item.name} × ${qty}${item.unit}（小计 ¥${sub}）`);
    });
  }

  lines.push(`————————————`);
  if (pricing.gearRentalTotal > 0) {
    lines.push(
      `器材租金小计：${formatRMB(pricing.gearRentalTotal)}（日租 ${formatRMB(pricing.gearDailyTotal)} × ${days}天）`
    );
  }
  if (pricing.studioTotal > 0) {
    lines.push(`无影棚场地费：${formatRMB(pricing.studioTotal)}`);
  }
  if (withAssistant) {
    lines.push(
      `随行设备助理：${formatRMB(pricing.assistantFee)}（¥${BRAND_INFO.assistantDailyRate}/天 × ${days}天）`
    );
    lines.push(`押金方案：已选配设备助理，全程免押金`);
  } else {
    lines.push(`押金方案：常规租赁，签约后向客服支付约定押金`);
  }
  lines.push(`预估费用总计：${formatRMB(pricing.grandTotal)}`);

  if (customer.extraRequests.trim()) {
    lines.push(`————————————`);
    lines.push(`补充调配/备注：${customer.extraRequests.trim()}`);
  }

  lines.push(`————————————`);
  lines.push(`请荧野客服协助核对库房档期并安排正式签约，感谢！`);

  return lines.join('\n');
}
