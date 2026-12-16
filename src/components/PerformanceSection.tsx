import {useState} from 'react';
import {BarChart3} from 'lucide-react';
import {CAMPAIGN_PERFORMANCE} from '../data/campaignData';

export function PerformanceSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="overview" className="py-16 border-b border-[#E5E7EB]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-sm font-mono font-semibold text-[#1B4332] mb-2">
            01 / 投放實證數據與圖表判讀
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight text-balance">
            活動走勢實測圖表與成效解析
          </h2>
        </div>
        <div className="text-sm text-[#374151] font-mono tabular-nums">
          統計區間：{CAMPAIGN_PERFORMANCE.dateRange} · 實測點擊率 (CTR)：{CAMPAIGN_PERFORMANCE.derivedCtr}
        </div>
      </div>

      {/* Magazine 2-Column Split: Chart + Ruled Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <figure className="lg:col-span-7">
          <div className="border border-[#D1D5DB] bg-white p-3">
            {!imgError ? (
              <img
                src={CAMPAIGN_PERFORMANCE.screenshotPath}
                alt="2026年12月13日至12月15日 Google Ads 廣告活動數據走勢圖：曝光 1,011、費用 $134.50、平均單次點擊出價 $7.47、點擊 18"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-auto block object-contain"
              />
            ) : (
              <div className="py-16 px-6 flex flex-col items-center justify-center text-center gap-3 text-[#374151]">
                <BarChart3 className="w-8 h-8 text-[#1B4332]" />
                <p className="text-base font-semibold text-[#111827]">
                  Google Ads 成效走勢圖（2026/12/13 – 2026/12/15）
                </p>
                <p className="text-sm font-mono tabular-nums">
                  曝光 1,011 · 點擊 18 · 費用 $134.50 · 平均單次點擊出價 $7.47
                </p>
              </div>
            )}
          </div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-[#374151]">
            <span>圖 1｜Google Ads 後台實測走勢（紅線曝光、綠線點擊、橘線費用、藍線單次點擊出價）</span>
            <span className="font-mono tabular-nums font-semibold text-[#1B4332]">
              CTR = {CAMPAIGN_PERFORMANCE.derivedCtr}
            </span>
          </figcaption>
        </figure>

        <div className="lg:col-span-5 divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
          {CAMPAIGN_PERFORMANCE.analysisBullets.map((item, idx) => (
            <div key={item.title} className="py-6 first:pt-4 last:pb-4">
              <div className="text-sm font-mono font-bold text-[#1B4332] mb-1.5">
                0{idx + 1}. 成效判讀
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">{item.title}</h3>
              <p className="text-base text-[#374151] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
