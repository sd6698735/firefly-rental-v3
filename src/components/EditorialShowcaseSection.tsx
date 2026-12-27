import React from 'react';
import { ArrowUpRight, Radio, Sparkles, Camera, Plus } from 'lucide-react';
import { PORTFOLIO_WORKS } from '../data/brand';

interface EditorialShowcaseSectionProps {
  onApplyBundle: (bundleId: string) => void;
  onJumpToCatalogWithTag: (tag: string) => void;
}

export const EditorialShowcaseSection: React.FC<EditorialShowcaseSectionProps> = ({
  onApplyBundle,
  onJumpToCatalogWithTag,
}) => {
  const cctvWork = PORTFOLIO_WORKS[0];
  const concertWork = PORTFOLIO_WORKS[1];
  const commercialWork = PORTFOLIO_WORKS[2];

  return (
    <section
      id="showcase"
      className="scroll-mt-24 sm:scroll-mt-28 py-12 sm:py-18 lg:py-22 border-b-2 border-[#111A3A] bg-[#F7F4EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
        {/* 模块头部：杂志专栏索引 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-[#111A3A] pb-5">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-[#FF6B2C] text-[#FFFDF8] border-2 border-[#111A3A] font-mono-tech text-[11px] font-extrabold uppercase tracking-wider">
              <span>EXHIBITION 01 · FIELD PROVEN</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#111A3A] mt-3 leading-none">
              实战背书 &amp; 原创视觉特展
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-medium text-[#465070] max-w-md leading-relaxed">
            不只是冷冰冰的器材仓库——我们服务过大型演播整包与万人巡演现场，同时自身也是一线商业影像创作者，每件出库装备都经过真实片场检验。
          </p>
        </div>

        {/* ============================================================
            海报一：央视好物 · 上海站全案设备供应（12 栏宽幅杂志大跨页）
           ============================================================ */}
        <article className="border-2 border-[#111A3A] bg-[#1A4BFF] poster-shadow overflow-hidden">
          <div className="grid lg:grid-cols-12">
            {/* 左侧 7 栏：演播室实拍大图 + 真机角标拼贴 */}
            <div className="lg:col-span-7 relative bg-[#111A3A] border-b-2 lg:border-b-0 lg:border-r-2 border-[#111A3A] min-h-[260px] sm:min-h-[380px]">
              <img
                src={cctvWork.image}
                alt={cctvWork.title}
                className="w-full h-full object-cover"
              />

              {/* 左上角胶带风重磅背书贴纸 */}
              <div className="absolute top-3 left-3 sm:top-5 sm:left-5 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#FFD600] text-[#111A3A] border-2 border-[#111A3A] poster-shadow-sm font-black text-xs sm:text-sm sticker-tilt-left inline-flex items-center gap-1.5">
                  <Radio className="w-4 h-4 text-[#FF6B2C]" />
                  <span>重磅大客户实战 · 央视好物上海站</span>
                </span>
              </div>

              {/* 右下角实拍真机贴纸条（M1200bi + FX6） */}
              <div className="hidden sm:flex absolute bottom-4 right-4 items-center gap-2 bg-[#FFFDF8] border-2 border-[#111A3A] p-2 poster-shadow-sm">
                <img
                  src="./images/gear/led-m1200bi.webp"
                  alt="神牛 M1200bi"
                  className="w-12 h-12 object-contain"
                />
                <img
                  src="./images/gear/cam-fx6.webp"
                  alt="SONY FX6"
                  className="w-12 h-12 object-contain"
                />
                <div className="pr-2 leading-tight">
                  <div className="font-mono-tech text-[10px] font-bold text-[#1A4BFF]">
                    ON-SET DEPLOYED
                  </div>
                  <div className="text-xs font-black text-[#111A3A]">
                    千瓦主光 + 多机位讯道
                  </div>
                </div>
              </div>
            </div>

            {/* 右侧 5 栏：电光钴蓝高能平面排版页 */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#1A4BFF] text-[#FFFDF8] bg-halftone-light">
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono-tech text-xs border-b border-[#FFFDF8]/25 pb-3">
                  <span className="bg-[#FF6B2C] text-[#FFFDF8] px-2 py-0.5 font-extrabold border border-[#111A3A]">
                    CASE 01 · BROADCAST
                  </span>
                  <span className="text-[#FFD600] font-bold">
                    {cctvWork.year} / {cctvWork.location}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black leading-tight tracking-tight">
                  {cctvWork.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#FFFDF8]/90 leading-relaxed font-medium">
                  {cctvWork.summary}
                </p>

                {/* 核心出库器材清单标贴 */}
                <div className="pt-1">
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FFD600] mb-2">
                    CORE GEAR SUPPLIED / 出库主力清单
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cctvWork.gearUsed.map((g) => (
                      <span
                        key={g}
                        className="px-2.5 py-1 bg-[#FFFDF8] text-[#111A3A] border border-[#111A3A] text-xs font-bold"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#FFFDF8]/25 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-[#FFD600] font-bold">
                  角色：{cctvWork.role}
                </div>
                <button
                  type="button"
                  onClick={() => onApplyBundle('bundle-broadcast')}
                  className="tactile-btn inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#FFD600] text-[#111A3A] border-2 border-[#111A3A] poster-shadow-sm text-xs font-black cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>一键加购同款演播配置</span>
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* ============================================================
            不对称 7:5 撞色双海报：演唱会粉丝团大炮追拍专区 + 团队原创作品集
           ============================================================ */}
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* 左 7 栏：演唱会粉丝团大炮追拍专区（珊瑚粉 + 日光黄潮酷音乐节海报） */}
          <article className="lg:col-span-7 border-2 border-[#111A3A] bg-[#FF4D8D] poster-shadow flex flex-col justify-between overflow-hidden">
            {/* 顶部音乐节海报标题带 */}
            <div className="p-5 sm:p-7 pb-4 text-[#FFFDF8] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-1 bg-[#FFD600] text-[#111A3A] border-2 border-[#111A3A] font-mono-tech text-[11px] font-black uppercase sticker-tilt-right inline-block">
                  CONCERT SQUAD · 粉丝团大炮追拍专区
                </span>
                <span className="font-mono-tech text-xs font-bold bg-[#111A3A] text-[#FFD600] px-2.5 py-1">
                  {concertWork.location}
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black leading-tight tracking-tight">
                万人体育场山顶看台，
                <span className="bg-[#111A3A] text-[#FFD600] px-2 inline-block mt-1">
                  4K 120P 丝滑出神图
                </span>
              </h3>

              <p className="text-xs sm:text-sm text-[#FFFDF8]/95 leading-relaxed font-medium">
                {concertWork.summary}
              </p>
            </div>

            {/* 中间拼贴带：实拍舞台光柱 + 3件大炮实拍规格票 */}
            <div className="px-5 sm:px-7 grid sm:grid-cols-12 gap-3.5 items-stretch">
              <div className="sm:col-span-5 border-2 border-[#111A3A] bg-[#111A3A] overflow-hidden relative min-h-[165px]">
                <img
                  src={concertWork.image}
                  alt={concertWork.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#FFD600] text-[#111A3A] font-mono-tech text-[10px] font-black border border-[#111A3A]">
                  LIVE TOUR READY
                </span>
              </div>

              <div className="sm:col-span-7 grid grid-cols-3 gap-2">
                {[
                  {
                    img: './images/gear/cam-fx3.webp',
                    name: 'SONY FX3',
                    price: '¥180/天',
                    sub: '双原生高感',
                  },
                  {
                    img: './images/gear/lens-200-600g.webp',
                    name: '200-600G',
                    price: '¥160/天',
                    sub: '山顶超远射',
                  },
                  {
                    img: './images/gear/lens-100-400gm.webp',
                    name: '100-400GM',
                    price: '¥130/天',
                    sub: '看台利器',
                  },
                ].map((gear) => (
                  <div
                    key={gear.name}
                    className="bg-[#FFFDF8] border-2 border-[#111A3A] p-2 flex flex-col justify-between"
                  >
                    <div className="h-16 sm:h-20 flex items-center justify-center">
                      <img
                        src={gear.img}
                        alt={gear.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="pt-1 border-t border-[#111A3A]/15">
                      <div className="text-[11px] font-black text-[#111A3A] truncate">
                        {gear.name}
                      </div>
                      <div className="text-[10px] text-[#465070] truncate">
                        {gear.sub}
                      </div>
                      <div className="font-mono-tech text-[11px] font-extrabold text-[#1A4BFF] mt-0.5">
                        {gear.price}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 底部操作条 */}
            <div className="p-5 sm:p-7 pt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onJumpToCatalogWithTag('演唱会热选')}
                className="inline-flex items-center gap-1 text-xs font-black text-[#FFFDF8] underline decoration-[#FFD600] decoration-2 underline-offset-4 hover:text-[#FFD600] cursor-pointer"
              >
                <span>筛选全部「演唱会热选」型号</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onApplyBundle('bundle-concert-team')}
                className="tactile-btn inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#FFD600] text-[#111A3A] border-2 border-[#111A3A] poster-shadow-sm text-xs font-black cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>一键导入 10 件演唱会大炮组</span>
              </button>
            </div>
          </article>

          {/* 右 5 栏：团队原创作品集画报（薰衣草紫 + 奶油纸白独立影像展风格） */}
          <article className="lg:col-span-5 border-2 border-[#111A3A] bg-[#FFFDF8] poster-shadow flex flex-col justify-between overflow-hidden">
            <div className="bg-[#9B6BFF] text-[#FFFDF8] px-5 py-3 border-b-2 border-[#111A3A] flex items-center justify-between">
              <span className="font-mono-tech text-[11px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-[#FFD600]" />
                <span>ORIGINAL WORKS · 团队原创</span>
              </span>
              <span className="font-mono-tech text-[11px] font-bold bg-[#111A3A] text-[#FFFDF8] px-2 py-0.5">
                {commercialWork.year}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              {/* 实拍商业作品大图 */}
              <div className="border-2 border-[#111A3A] bg-[#111A3A] overflow-hidden aspect-[16/10] relative">
                <img
                  src={commercialWork.image}
                  alt={commercialWork.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-[#00C896] text-[#111A3A] border border-[#111A3A] font-mono-tech text-[10px] font-black">
                  自制实拍 · 实战验证
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-black text-[#111A3A] leading-snug">
                  {commercialWork.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#465070] leading-relaxed">
                  {commercialWork.summary}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t-2 border-dashed border-[#111A3A]/20">
                <div className="flex flex-wrap gap-1.5">
                  {commercialWork.gearUsed.map((g) => (
                    <span
                      key={g}
                      className="px-2 py-0.5 bg-[#F7F4EC] border border-[#111A3A] text-[11px] font-bold text-[#111A3A]"
                    >
                      {g}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-[#1A4BFF]">
                  <span>{commercialWork.role}</span>
                  <button
                    type="button"
                    onClick={() => onApplyBundle('bundle-crew-tvc')}
                    className="inline-flex items-center gap-1 text-[#111A3A] bg-[#FFD600] border border-[#111A3A] px-2.5 py-1 hover:bg-[#1A4BFF] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>加购 TVC 剧组套</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
