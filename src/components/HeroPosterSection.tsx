import React from 'react';
import { ArrowDownRight, Sparkles, Zap, Ticket, Layers } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';

interface HeroPosterSectionProps {
  onJumpToCatalog: (category?: string) => void;
  onJumpToBundles: () => void;
  onQuickAddItem: (id: string) => void;
}

export const HeroPosterSection: React.FC<HeroPosterSectionProps> = ({
  onJumpToCatalog,
  onJumpToBundles,
  onQuickAddItem,
}) => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-2 border-[#111A3A] bg-swiss-paper pt-7 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      {/* 背景隐约巨型海报装饰字母 */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-10 -top-6 font-display font-extrabold text-[18vw] leading-none text-[#1A4BFF]/[0.045] tracking-tighter"
      >
        FIREFLY
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* 顶部杂志期号标尺 */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 sm:mb-8 border-b-2 border-[#111A3A]/15 font-mono-tech text-[11px] font-bold text-[#465070]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 bg-[#1A4BFF] text-[#FFFDF8] border border-[#111A3A]">
              ISSUE 03 · 南京江宁
            </span>
            <span className="px-2 py-0.5 bg-[#FF6B2C] text-[#FFFDF8] border border-[#111A3A] sticker-tilt-left inline-block">
              ★ 央视好物·上海站全案供应
            </span>
            <span className="px-2 py-0.5 bg-[#00C896] text-[#111A3A] border border-[#111A3A] hidden sm:inline-block">
              持续上新扩容中
            </span>
          </div>
          <div className="tracking-widest uppercase">
            TEL / WECHAT · {BRAND_INFO.phone}
          </div>
        </div>

        {/* 不对称 12 栏海报主构图 */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* 左侧 7 栏：巨型多巴胺排版海报区 */}
          <div className="lg:col-span-7 space-y-6">
            {/* 主标题撞色大字 */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono-tech font-bold text-[#1A4BFF] uppercase tracking-widest">
                <span className="w-6 h-0.5 bg-[#1A4BFF]" />
                <span>CINEMA · CONCERT · CYCLORAMA STUDIO</span>
              </div>

              <h1 className="font-black tracking-tight text-[#111A3A] leading-[1.03] text-[2.45rem] sm:text-6xl xl:text-[4.4rem]">
                <span className="inline-block">影视剧组</span>
                <span className="inline-block mx-1.5 sm:mx-2.5 px-2.5 sm:px-3.5 py-0.5 bg-[#FFD600] border-2 border-[#111A3A] poster-shadow-sm -rotate-1">
                  &amp;巡演追拍
                </span>
                <br className="hidden sm:block" />
                <span className="inline-block mt-1.5 sm:mt-2">批量器材</span>
                <span className="inline-block ml-1.5 sm:ml-2.5 px-2.5 sm:px-4 py-0.5 bg-[#1A4BFF] text-[#FFFDF8] border-2 border-[#111A3A] poster-shadow-sm rotate-1">
                  一站直达
                </span>
              </h1>
            </div>

            {/* 精练实战主张 */}
            <p className="text-sm sm:text-base lg:text-lg text-[#2C3658] font-medium leading-relaxed max-w-2xl">
              扎根<strong className="text-[#111A3A] underline decoration-[#FFD600] decoration-4 underline-offset-4">南京江宁</strong>，面向影视剧组、大型演播与演唱会粉丝团提供
              <strong className="text-[#1A4BFF]"> 103 项现役主机/大炮/千瓦重光 </strong>
              及
              <strong className="text-[#111A3A]"> 5.5×5×6m 无影棚</strong>
              批量调配。在线勾选即刻算价、自动生成正式合作协议；
              选配<strong className="text-[#111A3A] bg-[#00C896]/35 px-1">¥800/天随行设备助理即免全额押金</strong>。
            </p>

            {/* 双核实体按键 CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onJumpToCatalog()}
                className="tactile-btn inline-flex items-center gap-2 px-5 sm:px-7 py-3.5 bg-[#1A4BFF] text-[#FFFDF8] border-2 border-[#111A3A] poster-shadow font-black text-sm sm:text-base cursor-pointer"
              >
                <Layers className="w-4 h-4 text-[#FFD600]" />
                <span>逛 103 项器材库选型</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onJumpToBundles}
                className="tactile-btn inline-flex items-center gap-2 px-5 sm:px-6 py-3.5 bg-[#FFD600] text-[#111A3A] border-2 border-[#111A3A] poster-shadow font-black text-sm sm:text-base cursor-pointer"
              >
                <Zap className="w-4 h-4 fill-[#111A3A]" />
                <span>一键导入热租套组</span>
              </button>

              <a
                href="#assistant-pass"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border-2 border-[#111A3A] bg-[#FFFDF8] hover:bg-[#00C896] text-xs font-extrabold text-[#111A3A] transition-colors"
              >
                <Ticket className="w-3.5 h-3.5 text-[#1A4BFF]" />
                <span>查看免押通行证</span>
              </a>
            </div>

            {/* 瑞士海报印刷数据票据条（非传统小图标四宫格） */}
            <div className="grid grid-cols-3 border-2 border-[#111A3A] bg-[#FFFDF8] poster-shadow-sm divide-x-2 divide-[#111A3A] mt-4">
              <div className="p-3 sm:p-4">
                <div className="font-mono-tech text-[10px] font-bold text-[#1A4BFF] uppercase">
                  01 / VAULT
                </div>
                <div className="font-num font-bold text-2xl sm:text-3xl text-[#111A3A] mt-0.5 leading-none">
                  103<span className="text-[#FF6B2C]">+</span>
                </div>
                <div className="text-[11px] sm:text-xs font-bold text-[#465070] mt-0.5">
                  常备型号 · 持续上新
                </div>
              </div>

              <div className="p-3 sm:p-4 bg-[#FFD600]/25">
                <div className="font-mono-tech text-[10px] font-bold text-[#111A3A] uppercase">
                  02 / PASS
                </div>
                <div className="font-num font-bold text-2xl sm:text-3xl text-[#111A3A] mt-0.5 leading-none">
                  ¥0<span className="text-xs sm:text-sm font-black ml-1">押金</span>
                </div>
                <div className="text-[11px] sm:text-xs font-bold text-[#465070] mt-0.5">
                  选随行助理即免押
                </div>
              </div>

              <div className="p-3 sm:p-4">
                <div className="font-mono-tech text-[10px] font-bold text-[#9B6BFF] uppercase">
                  03 / STUDIO
                </div>
                <div className="font-num font-bold text-2xl sm:text-3xl text-[#111A3A] mt-0.5 leading-none">
                  42<span className="text-xs sm:text-sm font-black ml-1">款</span>
                </div>
                <div className="text-[11px] sm:text-xs font-bold text-[#465070] mt-0.5">
                  租无影棚免费畅用
                </div>
              </div>
            </div>
          </div>

          {/* 右侧 5 栏：杂志封面潮流拼贴海报板 */}
          <div className="lg:col-span-5 relative pt-2 pb-6 sm:pb-4">
            {/* 旋转圆形盖章徽标 */}
            <div
              aria-hidden="true"
              className="hidden sm:flex absolute -top-5 -right-4 z-30 w-24 h-24 rounded-full bg-[#FFD600] border-2 border-[#111A3A] poster-shadow-sm items-center justify-center"
            >
              <svg viewBox="0 0 100 100" className="w-20 h-20 animate-spin-slow">
                <defs>
                  <path
                    id="stampCircle"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="#111A3A"
                  fontSize="9.2"
                  fontWeight="800"
                  letterSpacing="1.35"
                  className="font-mono-tech"
                >
                  <textPath href="#stampCircle">
                    FIREFLY RENTAL ★ NANJING STUDIO ★
                  </textPath>
                </text>
              </svg>
              <Sparkles className="w-5 h-5 text-[#1A4BFF] absolute" />
            </div>

            {/* 主海报框架（电光蓝外框 + 胶片齿孔） */}
            <div className="relative border-2 border-[#111A3A] bg-[#1A4BFF] p-2.5 sm:p-3 poster-shadow">
              {/* 顶部胶片齿孔条 */}
              <div className="h-3.5 w-full film-sprockets opacity-90 mb-2" />

              {/* 电影机主实拍画面 */}
              <div className="relative border-2 border-[#111A3A] bg-[#111A3A] overflow-hidden aspect-[4/3]">
                <img
                  src="./images/hero-cinema.jpg"
                  alt="荧野电影摄影机与剧组重光实景"
                  className="w-full h-full object-cover object-center"
                />
                {/* 海报印刷标签叠层 */}
                <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 bg-[#FFD600] text-[#111A3A] border border-[#111A3A] font-mono-tech text-[10px] font-black">
                    4K 120P · FULL FRAME
                  </span>
                  <span className="px-2 py-0.5 bg-[#FFFDF8] text-[#111A3A] border border-[#111A3A] font-mono-tech text-[10px] font-bold">
                    满电整备出库
                  </span>
                </div>

                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end justify-between gap-2">
                  <div className="bg-[#111A3A]/85 backdrop-blur-sm text-[#FFFDF8] px-2.5 py-1.5 border border-[#FFD600]/60">
                    <div className="font-mono-tech text-[10px] text-[#FFD600]">
                      CREW READY · BULK DISPATCH
                    </div>
                    <div className="text-xs font-bold">
                      早班 / 夜戏预约全天候出库
                    </div>
                  </div>
                </div>
              </div>

              {/* 底部胶片齿孔条 */}
              <div className="h-3.5 w-full film-sprockets opacity-90 mt-2" />

              {/* 海报下方真机拼贴条：把白底高清实拍图融入高能色块卡片，支持直接一键加购 */}
              <div className="grid grid-cols-2 gap-2.5 mt-3">
                {/* 贴纸标本 1：SONY FX6（日光黄底 + multiply 丝网叠印感） */}
                <button
                  type="button"
                  onClick={() => onQuickAddItem('cam-fx6')}
                  className="group text-left bg-[#FFD600] border-2 border-[#111A3A] p-2.5 poster-shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer"
                >
                  <div className="flex items-center justify-between font-mono-tech text-[10px] font-black text-[#111A3A]">
                    <span>CAM-01</span>
                    <span className="bg-[#111A3A] text-[#FFD600] px-1.5 py-0.5">
                      ¥280/天
                    </span>
                  </div>
                  <div className="h-20 sm:h-24 flex items-center justify-center my-1">
                    <img
                      src="./images/gear/cam-fx6.webp"
                      alt="SONY FX6 电影摄影机"
                      className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-black text-[#111A3A] truncate">
                      SONY FX6 电影机
                    </span>
                    <span className="text-[10px] font-black text-[#1A4BFF] shrink-0">
                      +加购
                    </span>
                  </div>
                </button>

                {/* 贴纸标本 2：200-600G 演唱会大炮（珊瑚粉框 + 纯白相纸保真白色镜身） */}
                <button
                  type="button"
                  onClick={() => onQuickAddItem('lens-200-600g')}
                  className="group text-left bg-[#FF4D8D] border-2 border-[#111A3A] p-2.5 poster-shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer"
                >
                  <div className="flex items-center justify-between font-mono-tech text-[10px] font-black text-[#FFFDF8]">
                    <span>演唱会大炮</span>
                    <span className="bg-[#FFFDF8] text-[#111A3A] px-1.5 py-0.5 border border-[#111A3A]">
                      ¥160/天
                    </span>
                  </div>
                  <div className="h-20 sm:h-24 flex items-center justify-center my-1 bg-[#FFFDF8] border border-[#111A3A] p-1.5">
                    <img
                      src="./images/gear/lens-200-600g.webp"
                      alt="FE 200-600mm G 超远射大炮"
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-1 text-[#FFFDF8]">
                    <span className="text-[11px] font-black truncate">
                      200-600G 大炮
                    </span>
                    <span className="text-[10px] font-black bg-[#FFD600] text-[#111A3A] px-1 shrink-0">
                      +加购
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
