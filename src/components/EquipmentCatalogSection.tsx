import React, { useMemo } from 'react';
import {
  Search,
  Plus,
  Minus,
  X,
  Check,
  Sparkles,
  PhoneCall,
  SlidersHorizontal,
} from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  EQUIPMENT_CATALOG,
  EquipmentItem,
} from '../data/equipment';
import { BRAND_INFO } from '../data/brand';

interface EquipmentCatalogSectionProps {
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (cat: CategoryId | 'all') => void;
  selectedTag: string | null;
  onSelectTag: (tag: string | null) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onlySelected: boolean;
  onToggleOnlySelected: () => void;
  cartQuantities: Record<string, number>;
  onUpdateQty: (id: string, delta: number) => void;
  onOpenContact: () => void;
}

const SCENE_TAGS = [
  { label: '剧组主力', activeClass: 'bg-[#1A4BFF] text-[#FFFDF8]' },
  { label: '演唱会热选', activeClass: 'bg-[#FF4D8D] text-[#FFFDF8]' },
  { label: '直播重光', activeClass: 'bg-[#FF6B2C] text-[#FFFDF8]' },
  { label: '套组高配', activeClass: 'bg-[#FFD600] text-[#111A3A]' },
  { label: '棚拍标配', activeClass: 'bg-[#9B6BFF] text-[#FFFDF8]' },
] as const;

const CATEGORY_ACCENT: Record<CategoryId, { dot: string; strip: string; chip: string }> = {
  cinema: { dot: 'bg-[#1A4BFF]', strip: 'bg-[#1A4BFF]', chip: 'bg-[#1A4BFF] text-[#FFFDF8]' },
  lens: { dot: 'bg-[#FF4D8D]', strip: 'bg-[#FF4D8D]', chip: 'bg-[#FF4D8D] text-[#FFFDF8]' },
  led: { dot: 'bg-[#FFD600]', strip: 'bg-[#FFD600]', chip: 'bg-[#FFD600] text-[#111A3A]' },
  strobe: { dot: 'bg-[#FF6B2C]', strip: 'bg-[#FF6B2C]', chip: 'bg-[#FF6B2C] text-[#FFFDF8]' },
  modifier: { dot: 'bg-[#00C896]', strip: 'bg-[#00C896]', chip: 'bg-[#00C896] text-[#111A3A]' },
  backdrop: { dot: 'bg-[#9B6BFF]', strip: 'bg-[#9B6BFF]', chip: 'bg-[#9B6BFF] text-[#FFFDF8]' },
  accessory: { dot: 'bg-[#1A4BFF]', strip: 'bg-[#111A3A]', chip: 'bg-[#111A3A] text-[#FFD600]' },
  studio: { dot: 'bg-[#9B6BFF]', strip: 'bg-[#9B6BFF]', chip: 'bg-[#9B6BFF] text-[#FFFDF8]' },
};

function extractBackdropDimensions(name: string): string {
  const match = name.match(/[\d.]+m×[\d.]+m/);
  return match ? match[0] : '实拍规格';
}

export const EquipmentCatalogSection: React.FC<EquipmentCatalogSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedTag,
  onSelectTag,
  searchQuery,
  onSearchChange,
  onlySelected,
  onToggleOnlySelected,
  cartQuantities,
  onUpdateQty,
  onOpenContact,
}) => {
  // 统计每个分类件数
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: EQUIPMENT_CATALOG.length };
    EQUIPMENT_CATALOG.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);

  const selectedUniqueCount = useMemo(
    () => Object.values(cartQuantities).filter((q) => q > 0).length,
    [cartQuantities]
  );

  // 过滤器材清单
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EQUIPMENT_CATALOG.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (selectedTag && !(item.tags && item.tags.includes(selectedTag as never))) {
        return false;
      }
      if (onlySelected && !(cartQuantities[item.id] > 0)) return false;
      if (q) {
        const hay = `${item.code} ${item.name} ${item.subCategory} ${item.notes || ''} ${(item.tags || []).join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [selectedCategory, selectedTag, searchQuery, onlySelected, cartQuantities]);

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === selectedCategory);

  const renderBackdropCard = (item: EquipmentItem, qty: number) => {
    const dim = extractBackdropDimensions(item.name);
    const titleWithoutDim = item.name.replace(/\s*[\d.]+m×[\d.]+m/, '');
    const isSelected = qty > 0;

    return (
      <article
        key={item.id}
        className={`group flex flex-col justify-between border-2 transition-all bg-[#FFFDF8] ${
          isSelected
            ? 'border-[#1A4BFF] poster-shadow-blue -translate-y-0.5'
            : 'border-[#111A3A] poster-shadow-sm hover:-translate-y-0.5'
        }`}
      >
        {/* Pantone 艺术布料色卡上层 */}
        <div className="p-2.5 pb-0">
          <div
            className="relative h-40 sm:h-44 border-2 border-[#111A3A] overflow-hidden"
            style={{ background: item.swatch || '#E7E2D8' }}
          >
            {/* 柔和织物垂坠光影与微纹理 */}
            <div className="absolute inset-0 fabric-sheen pointer-events-none" />

            {/* 顶部模拟背景架强力夹具装饰 */}
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 flex justify-between px-4 pointer-events-none"
            >
              <span className="w-5 h-2.5 bg-[#111A3A] rounded-b-sm" />
              <span className="w-5 h-2.5 bg-[#111A3A] rounded-b-sm" />
            </div>

            {/* 左上角 Pantone 风格编号卡 */}
            <span className="absolute top-3 left-2 px-2 py-0.5 bg-[#FFFDF8] text-[#111A3A] border border-[#111A3A] font-mono-tech text-[10px] font-black">
              {item.code}
            </span>

            {/* 已选勾选亮黄角标 */}
            {isSelected && (
              <span className="absolute top-3 right-2 px-2 py-0.5 bg-[#FFD600] text-[#111A3A] border border-[#111A3A] font-mono-tech text-[10px] font-black inline-flex items-center gap-0.5">
                <Check className="w-3 h-3" />
                已选 {qty}
              </span>
            )}

            {/* 右下角斜贴尺寸标签 */}
            <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-[#111A3A] text-[#FFD600] font-mono-tech text-[10px] font-extrabold -rotate-2">
              {dim}
            </span>
          </div>
        </div>

        {/* Pantone 下半部分白底色票说明区 */}
        <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between gap-2.5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono-tech font-bold text-[#9B6BFF] uppercase">
                PANTONE · {item.subCategory}
              </span>
              <span className="font-mono-tech text-xs font-black text-[#111A3A]">
                ¥{item.price}
                <span className="text-[10px] font-medium text-[#465070]">/{item.unit}</span>
              </span>
            </div>
            <h3 className="text-sm font-black text-[#111A3A] mt-1 leading-snug">
              {titleWithoutDim}
            </h3>
            {item.notes && (
              <p className="text-[11px] text-[#465070] mt-0.5 line-clamp-2">{item.notes}</p>
            )}
          </div>

          {renderQtyControls(item, qty)}
        </div>
      </article>
    );
  };

  const renderStandardGearCard = (item: EquipmentItem, qty: number) => {
    const accent = CATEGORY_ACCENT[item.category];
    const isSelected = qty > 0;

    return (
      <article
        key={item.id}
        className={`group flex flex-col justify-between border-2 bg-[#FFFDF8] transition-all overflow-hidden ${
          isSelected
            ? 'border-[#1A4BFF] poster-shadow-blue -translate-y-0.5'
            : 'border-[#111A3A] poster-shadow-sm hover:-translate-y-0.5'
        }`}
      >
        {/* 顶部多巴胺分类细色条 */}
        <div className={`h-1.5 w-full ${accent.strip}`} />

        <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between gap-3">
          <div className="space-y-2.5">
            {/* 顶栏编号 + 场景标签 */}
            <div className="flex items-center justify-between gap-1.5">
              <span className="font-mono-tech text-[10px] font-extrabold px-1.5 py-0.5 bg-[#F7F4EC] border border-[#111A3A]/30 text-[#111A3A]">
                {item.code}
              </span>
              <div className="flex items-center gap-1 min-w-0">
                {item.isStudio ? (
                  <span className="px-1.5 py-0.5 bg-[#9B6BFF] text-[#FFFDF8] text-[10px] font-black border border-[#111A3A] truncate">
                    独立档期计费
                  </span>
                ) : item.tags && item.tags[0] ? (
                  <span className="px-1.5 py-0.5 bg-[#FFD600] text-[#111A3A] text-[10px] font-black border border-[#111A3A] truncate">
                    {item.tags[0]}
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-[#465070] truncate">
                    {item.subCategory}
                  </span>
                )}
              </div>
            </div>

            {/* 纯白画册保真标本框（保护白镜头与高对比实拍细节） */}
            <div className="relative h-36 sm:h-40 bg-white border-2 border-[#111A3A]/12 flex items-center justify-center p-2.5 overflow-hidden">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className={
                    item.isStudio
                      ? 'w-full h-full object-cover'
                      : 'max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200'
                  }
                />
              ) : (
                <span className="font-mono-tech text-xs text-[#465070]">{item.code}</span>
              )}

              {isSelected && (
                <div className="absolute top-1.5 right-1.5 px-2 py-0.5 bg-[#1A4BFF] text-[#FFFDF8] border border-[#111A3A] font-mono-tech text-[10px] font-black flex items-center gap-0.5">
                  <Check className="w-3 h-3 text-[#FFD600]" />
                  <span>×{qty}</span>
                </div>
              )}
            </div>

            {/* 型号名称与标配说明 */}
            <div>
              <div className="text-[10px] font-bold text-[#465070] truncate">
                {item.subCategory}
              </div>
              <h3 className="text-sm sm:text-[15px] font-black text-[#111A3A] leading-snug mt-0.5">
                {item.name}
              </h3>
              {item.notes && (
                <p className="text-[11px] text-[#465070] leading-relaxed mt-1 line-clamp-2">
                  {item.notes}
                </p>
              )}
            </div>
          </div>

          {/* 价格与单手加减控件 */}
          <div className="pt-2.5 border-t border-dashed border-[#111A3A]/20 space-y-2.5">
            <div className="flex items-baseline justify-between">
              <div className="flex items-baseline gap-1">
                <span className="font-num font-bold text-xl sm:text-2xl text-[#1A4BFF] leading-none">
                  ¥{item.price}
                </span>
                <span className="text-[11px] font-bold text-[#465070]">/{item.unit}</span>
              </div>
              {item.tags && item.tags.length > 1 && (
                <span className="text-[10px] font-bold text-[#FF4D8D]">
                  #{item.tags[1]}
                </span>
              )}
            </div>

            {renderQtyControls(item, qty)}
          </div>
        </div>
      </article>
    );
  };

  const renderQtyControls = (item: EquipmentItem, qty: number) => {
    if (qty <= 0) {
      return (
        <button
          type="button"
          onClick={() => onUpdateQty(item.id, 1)}
          className="tactile-btn w-full py-2.5 px-3 bg-[#FFD600] hover:bg-[#1A4BFF] hover:text-[#FFFDF8] text-[#111A3A] border-2 border-[#111A3A] text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>加入器材箱</span>
        </button>
      );
    }

    return (
      <div className="grid grid-cols-3 border-2 border-[#111A3A] bg-[#1A4BFF] text-[#FFFDF8] overflow-hidden">
        <button
          type="button"
          onClick={() => onUpdateQty(item.id, -1)}
          aria-label={`减少 ${item.name} 数量`}
          className="py-2 flex items-center justify-center hover:bg-[#1236C4] active:bg-[#111A3A] transition-colors cursor-pointer"
        >
          <Minus className="w-4 h-4" />
        </button>
        <div className="py-2 bg-[#FFFDF8] text-[#111A3A] border-x-2 border-[#111A3A] font-mono-tech text-sm font-black flex items-center justify-center tabular-nums">
          {qty}
        </div>
        <button
          type="button"
          onClick={() => onUpdateQty(item.id, 1)}
          aria-label={`增加 ${item.name} 数量`}
          className="py-2 flex items-center justify-center hover:bg-[#1236C4] active:bg-[#111A3A] transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    );
  };

  return (
    <section
      id="catalog"
      className="scroll-mt-24 sm:scroll-mt-28 py-12 sm:py-18 border-b-2 border-[#111A3A] bg-swiss-paper"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        {/* 区块标题 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#1A4BFF] text-[#FFFDF8] border-2 border-[#111A3A] font-mono-tech text-[11px] font-black uppercase">
              <span>CATALOG · 103 GEAR + 6 STUDIO</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#111A3A] mt-3 leading-none">
              全量价目表 · 在线批量选型
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-[#465070] bg-[#FFFDF8] border-2 border-[#111A3A] px-3.5 py-2 poster-shadow-sm">
            <Sparkles className="w-4 h-4 text-[#FF6B2C] shrink-0" />
            <span>
              单手点选自动暂存本地，选好点「器材箱」即可核算总价并一键生成合作协议
            </span>
          </div>
        </div>

        {/* 粘性筛选控制台 */}
        <div className="sticky top-[88px] sm:top-[96px] z-30 border-2 border-[#111A3A] bg-[#FFFDF8] poster-shadow-sm p-3 sm:p-4 space-y-3">
          {/* 第一行：分类横向胶囊 */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className={`shrink-0 px-3 py-1.5 border-2 border-[#111A3A] text-xs font-black transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#111A3A] text-[#FFD600]'
                  : 'bg-[#F7F4EC] text-[#111A3A] hover:bg-[#FFD600]'
              }`}
            >
              全部 ({categoryCounts.all})
            </button>

            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              const accent = CATEGORY_ACCENT[cat.id];
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-[#111A3A] text-xs font-black transition-colors cursor-pointer ${
                    active
                      ? accent.chip
                      : 'bg-[#FFFDF8] text-[#111A3A] hover:bg-[#F7F4EC]'
                  }`}
                >
                  {!active && (
                    <span className={`w-2 h-2 rounded-full ${accent.dot}`} />
                  )}
                  <span>{cat.label}</span>
                  <span className="font-mono-tech text-[10px] opacity-80">
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 第二行：搜索 + 场景标签 + 仅看已选 */}
          <div className="flex flex-col md:flex-row md:items-center gap-2.5 justify-between">
            {/* 搜索输入框 */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#1A4BFF] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="搜型号/焦段/功率，如 FX3、200-600、M1200、柔光箱..."
                className="w-full pl-9 pr-8 py-2 bg-[#F7F4EC] border-2 border-[#111A3A] text-xs sm:text-sm font-bold text-[#111A3A] placeholder:text-[#727B96] focus:bg-[#FFFDF8] focus:border-[#1A4BFF] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="清空搜索"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#465070] hover:text-[#111A3A] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* 场景快捷标签 + 仅看已选 */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <span className="shrink-0 text-[11px] font-mono-tech font-bold text-[#465070] hidden sm:inline-flex items-center gap-1 mr-1">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                场景:
              </span>
              {SCENE_TAGS.map((tag) => {
                const active = selectedTag === tag.label;
                return (
                  <button
                    key={tag.label}
                    type="button"
                    onClick={() => onSelectTag(active ? null : tag.label)}
                    className={`shrink-0 px-2.5 py-1 rounded-full border-2 border-[#111A3A] text-[11px] font-black transition-colors cursor-pointer ${
                      active
                        ? tag.activeClass
                        : 'bg-[#F7F4EC] text-[#111A3A] hover:bg-[#FFD600]/60'
                    }`}
                  >
                    #{tag.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={onToggleOnlySelected}
                className={`shrink-0 px-2.5 py-1 rounded-full border-2 border-[#111A3A] text-[11px] font-black transition-colors cursor-pointer ${
                  onlySelected
                    ? 'bg-[#00C896] text-[#111A3A]'
                    : 'bg-[#FFFDF8] text-[#111A3A] hover:bg-[#00C896]/30'
                }`}
              >
                仅看已选 ({selectedUniqueCount})
              </button>
            </div>
          </div>
        </div>

        {/* 当前分类导语条 */}
        {activeCategoryMeta && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-2 border-[#111A3A] bg-[#FFD600]/35">
            <div className="flex items-center gap-2.5">
              <span className="px-2 py-0.5 bg-[#111A3A] text-[#FFD600] font-mono-tech text-xs font-black">
                {activeCategoryMeta.index}
              </span>
              <span className="text-sm font-black text-[#111A3A]">
                {activeCategoryMeta.label} · {activeCategoryMeta.enLabel}
              </span>
            </div>
            <span className="text-xs font-bold text-[#2C3658]">
              {activeCategoryMeta.description}
            </span>
          </div>
        )}

        {/* 器材列表网格 */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {filteredItems.map((item) => {
              const qty = cartQuantities[item.id] || 0;
              return item.category === 'backdrop'
                ? renderBackdropCard(item, qty)
                : renderStandardGearCard(item, qty);
            })}
          </div>
        ) : (
          <div className="border-2 border-[#111A3A] bg-[#FFFDF8] p-10 text-center space-y-3 poster-shadow-sm">
            <div className="text-lg font-black text-[#111A3A]">
              未检索到匹配条件的在列型号
            </div>
            <p className="text-xs sm:text-sm text-[#465070] max-w-md mx-auto">
              可清空筛选条件查看全部 103 项现役器材；若寻找尚未上架目录的特定电影机或镜头，库房支持直连客服定制调配。
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('all');
                  onSelectTag(null);
                  onSearchChange('');
                  if (onlySelected) onToggleOnlySelected();
                }}
                className="tactile-btn px-4 py-2 bg-[#FFD600] text-[#111A3A] border-2 border-[#111A3A] text-xs font-black cursor-pointer"
              >
                重置全部筛选
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="tactile-btn px-4 py-2 bg-[#1A4BFF] text-[#FFFDF8] border-2 border-[#111A3A] text-xs font-black cursor-pointer"
              >
                联系客服调配未列型号
              </button>
            </div>
          </div>
        )}

        {/* 库房持续上新 · 定制调配平面海报横幅 */}
        <div className="border-2 border-[#111A3A] bg-[#FF6B2C] text-[#FFFDF8] poster-shadow p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#FFD600] text-[#111A3A] border border-[#111A3A] font-mono-tech text-[10px] font-black uppercase">
              <span>VAULT EXPANDING · 持续上新中</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black leading-snug">
              没看到您要的机型，或需要同款多台批量调配？
            </h3>
            <p className="text-xs sm:text-sm text-[#FFFDF8]/95 font-medium max-w-2xl">
              江宁库房持续扩充新机与镜头库存，当前在线清单收录 103 项常备主力设备。未列型号可直接在协议页备注需求，或微信/致电客服
              <span className="font-mono-tech font-extrabold underline decoration-[#FFD600] decoration-2 mx-1">
                {BRAND_INFO.phone}
              </span>
              快速为您调配整车方案。
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="tactile-btn shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#FFFDF8] text-[#111A3A] border-2 border-[#111A3A] poster-shadow-sm text-xs sm:text-sm font-black cursor-pointer"
          >
            <PhoneCall className="w-4 h-4 text-[#1A4BFF]" />
            <span>直连客服定制调配</span>
          </button>
        </div>
      </div>
    </section>
  );
};
