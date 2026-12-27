import { useState, useMemo, useEffect, useCallback } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  CategoryId,
  CURATED_BUNDLES,
  EQUIPMENT_CATALOG,
} from './data/equipment';
import {
  CartEntry,
  CustomerForm,
  calculateOrderPricing,
  generateContractNumber,
  getTomorrowDateStr,
  parseSelectionFromUrl,
} from './utils/agreement';
import { TopRibbonNav } from './components/TopRibbonNav';
import { HeroPosterSection } from './components/HeroPosterSection';
import { EditorialShowcaseSection } from './components/EditorialShowcaseSection';
import { AssistantPassSection } from './components/AssistantPassSection';
import { CuratedBundlesSection } from './components/CuratedBundlesSection';
import { EquipmentCatalogSection } from './components/EquipmentCatalogSection';
import { StudioPosterSection } from './components/StudioPosterSection';
import { CartDrawer } from './components/CartDrawer';
import { AgreementModal } from './components/AgreementModal';
import { ContactModal } from './components/ContactModal';
import { MobileCartBar } from './components/MobileCartBar';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'firefly_rental_v3_state';

const DEFAULT_CUSTOMER: CustomerForm = {
  clientType: '影视剧组',
  orgName: '',
  contactName: '',
  contactPhone: '',
  projectTitle: '',
  pickupMethod: '南京江宁门店自提',
  extraRequests: '',
};

interface PersistedState {
  cartQuantities: Record<string, number>;
  days: number;
  startDate: string;
  withAssistant: boolean;
  customer: CustomerForm;
}

function loadInitialState(): PersistedState {
  const validIds = new Set(EQUIPMENT_CATALOG.map((item) => item.id));
  const fallback: PersistedState = {
    cartQuantities: {},
    days: 1,
    startDate: getTomorrowDateStr(),
    withAssistant: false,
    customer: DEFAULT_CUSTOMER,
  };

  // 优先解析分享链接中的选型参数
  const fromUrl = parseSelectionFromUrl(validIds);
  if (fromUrl) {
    return {
      ...fallback,
      cartQuantities: fromUrl.cartQuantities || {},
      days: fromUrl.days || 1,
      withAssistant: Boolean(fromUrl.withAssistant),
    };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const sanitizedCart: Record<string, number> = {};
    if (parsed.cartQuantities && typeof parsed.cartQuantities === 'object') {
      Object.entries(parsed.cartQuantities).forEach(([id, qty]) => {
        if (validIds.has(id) && typeof qty === 'number' && qty > 0 && qty <= 99) {
          sanitizedCart[id] = Math.floor(qty);
        }
      });
    }
    return {
      cartQuantities: sanitizedCart,
      days:
        typeof parsed.days === 'number' && parsed.days >= 1 && parsed.days <= 90
          ? Math.floor(parsed.days)
          : 1,
      startDate:
        typeof parsed.startDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.startDate)
          ? parsed.startDate
          : getTomorrowDateStr(),
      withAssistant: Boolean(parsed.withAssistant),
      customer: {
        ...DEFAULT_CUSTOMER,
        ...(parsed.customer || {}),
      },
    };
  } catch {
    return fallback;
  }
}

export default function App() {
  const initial = useMemo(() => loadInitialState(), []);

  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>(
    initial.cartQuantities
  );
  const [days, setDays] = useState<number>(initial.days);
  const [startDate, setStartDate] = useState<string>(initial.startDate);
  const [withAssistant, setWithAssistant] = useState<boolean>(initial.withAssistant);
  const [customer, setCustomer] = useState<CustomerForm>(initial.customer);

  // 筛选状态
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlySelected, setOnlySelected] = useState<boolean>(false);

  // 弹窗与抽屉状态
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [agreementOpen, setAgreementOpen] = useState<boolean>(false);
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [contractNo, setContractNo] = useState<string>(() => generateContractNumber());

  // 轻量多巴胺吐司反馈
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  // 自动持久化至 localStorage
  useEffect(() => {
    try {
      const payload: PersistedState = {
        cartQuantities,
        days,
        startDate,
        withAssistant,
        customer,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // 忽略隐私模式写入限制
    }
  }, [cartQuantities, days, startDate, withAssistant, customer]);

  // 组装购物车条目与实时费用核算
  const cartEntries: CartEntry[] = useMemo(() => {
    return EQUIPMENT_CATALOG.filter((item) => (cartQuantities[item.id] || 0) > 0).map(
      (item) => ({
        item,
        qty: cartQuantities[item.id],
      })
    );
  }, [cartQuantities]);

  const pricing = useMemo(
    () => calculateOrderPricing(cartEntries, days, withAssistant),
    [cartEntries, days, withAssistant]
  );

  const handleUpdateQty = useCallback(
    (id: string, delta: number) => {
      setCartQuantities((prev) => {
        const nextQty = Math.max(0, Math.min(99, (prev[id] || 0) + delta));
        const next = { ...prev };
        if (nextQty === 0) {
          delete next[id];
        } else {
          next[id] = nextQty;
        }
        return next;
      });
    },
    []
  );

  const handleQuickAddItem = useCallback(
    (id: string) => {
      const target = EQUIPMENT_CATALOG.find((i) => i.id === id);
      handleUpdateQty(id, 1);
      if (target) {
        showToast(`已将「${target.name}」装入器材箱`);
      }
    },
    [handleUpdateQty, showToast]
  );

  const handleApplyBundle = useCallback(
    (bundleId: string, enableAssistant?: boolean) => {
      const bundle = CURATED_BUNDLES.find((b) => b.id === bundleId);
      if (!bundle) return;

      setCartQuantities((prev) => {
        const next = { ...prev };
        bundle.items.forEach(({ equipmentId, qty }) => {
          next[equipmentId] = Math.min(99, (next[equipmentId] || 0) + qty);
        });
        return next;
      });

      if (enableAssistant) {
        setWithAssistant(true);
        showToast(`已导入「${bundle.title}」并激活 ¥800/天免押助理`);
      } else {
        showToast(`已一键导入「${bundle.title}」进器材箱`);
      }
      setCartOpen(true);
    },
    [showToast]
  );

  const handleToggleAssistant = useCallback(() => {
    setWithAssistant((prev) => {
      const next = !prev;
      showToast(
        next
          ? '已勾选随行设备助理 · 本单自动免除押金'
          : '已切换为常规自主租赁模式'
      );
      return next;
    });
  }, [showToast]);

  const handleClearCart = useCallback(() => {
    setCartQuantities({});
    showToast('已清空器材箱清单');
  }, [showToast]);

  const handleOpenAgreement = useCallback(() => {
    setContractNo(generateContractNumber());
    setCartOpen(false);
    setAgreementOpen(true);
  }, []);

  const scrollToCatalog = useCallback((category?: string) => {
    if (category) {
      setSelectedCategory(category as CategoryId | 'all');
    }
    const el = document.getElementById('catalog');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const scrollToCatalogWithTag = useCallback((tag: string) => {
    setSelectedCategory('all');
    setSelectedTag(tag);
    setOnlySelected(false);
    const el = document.getElementById('catalog');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const scrollToBundles = useCallback(() => {
    const el = document.getElementById('bundles');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectCategory = useCallback((cat: CategoryId | 'all') => {
    setSelectedCategory(cat);
    const el = document.getElementById('catalog');
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < 0) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#111A3A] relative">
      {/* 顶部跑马灯 + 导航 */}
      <TopRibbonNav
        totalPieceCount={pricing.totalPieceCount}
        grandTotal={pricing.grandTotal}
        withAssistant={withAssistant}
        onOpenCart={() => setCartOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* 页面主海报流 */}
      <main className="no-print">
        <HeroPosterSection
          onJumpToCatalog={scrollToCatalog}
          onJumpToBundles={scrollToBundles}
          onQuickAddItem={handleQuickAddItem}
        />

        <EditorialShowcaseSection
          onApplyBundle={(id) => handleApplyBundle(id, false)}
          onJumpToCatalogWithTag={scrollToCatalogWithTag}
        />

        <AssistantPassSection
          withAssistant={withAssistant}
          days={days}
          onToggleAssistant={handleToggleAssistant}
        />

        <CuratedBundlesSection onApplyBundle={handleApplyBundle} />

        <EquipmentCatalogSection
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          selectedTag={selectedTag}
          onSelectTag={setSelectedTag}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onlySelected={onlySelected}
          onToggleOnlySelected={() => setOnlySelected((v) => !v)}
          cartQuantities={cartQuantities}
          onUpdateQty={handleUpdateQty}
          onOpenContact={() => setContactOpen(true)}
        />

        <StudioPosterSection
          cartQuantities={cartQuantities}
          onUpdateQty={handleUpdateQty}
        />
      </main>

      <Footer onOpenContact={() => setContactOpen(true)} />

      {/* 移动端单手底部悬浮条 */}
      <MobileCartBar
        totalPieceCount={pricing.totalPieceCount}
        grandTotal={pricing.grandTotal}
        days={days}
        withAssistant={withAssistant}
        onOpenCart={() => setCartOpen(true)}
        onOpenAgreement={handleOpenAgreement}
      />

      {/* 器材箱抽屉 */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        pricing={pricing}
        cartQuantities={cartQuantities}
        startDate={startDate}
        onStartDateChange={setStartDate}
        days={days}
        onDaysChange={setDays}
        withAssistant={withAssistant}
        onToggleAssistant={handleToggleAssistant}
        onUpdateQty={handleUpdateQty}
        onClearCart={handleClearCart}
        onOpenAgreement={handleOpenAgreement}
      />

      {/* 合作协议工作台 */}
      <AgreementModal
        isOpen={agreementOpen}
        onClose={() => setAgreementOpen(false)}
        contractNo={contractNo}
        startDate={startDate}
        days={days}
        withAssistant={withAssistant}
        pricing={pricing}
        customer={customer}
        onCustomerChange={setCustomer}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* 客服直连名片弹窗 */}
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      {/* 多巴胺状态提示吐司 */}
      {toastMsg && (
        <div className="no-print fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[90vw] sm:max-w-md border-2 border-[#111A3A] bg-[#00C896] text-[#111A3A] px-4 py-2.5 poster-shadow flex items-center gap-2 text-xs font-black">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
