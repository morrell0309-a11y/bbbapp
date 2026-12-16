import {Printer} from 'lucide-react';
import {CAMPAIGN_PERFORMANCE} from './data/campaignData';
import {PerformanceSection} from './components/PerformanceSection';
import {AudienceKeywordsSection} from './components/AudienceKeywordsSection';
import {HeadlinesSection} from './components/HeadlinesSection';
import {DescriptionsPreviewSection} from './components/DescriptionsPreviewSection';
import {AuditSummarySection} from './components/AuditSummarySection';

export default function App() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#E5E7EB] no-print">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif text-lg font-bold text-[#1B4332] tracking-tight whitespace-nowrap shrink-0"
          >
            逢甲全球行銷碩士班
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#374151]">
            <a
              href="#overview"
              className="hover:text-[#1B4332] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              投放成效
            </a>
            <a
              href="#audience-keywords"
              className="hover:text-[#1B4332] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              客群與關鍵字
            </a>
            <a
              href="#headlines"
              className="hover:text-[#1B4332] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              15 則標題
            </a>
            <a
              href="#descriptions"
              className="hover:text-[#1B4332] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              4 項說明
            </a>
            <a
              href="#audit"
              className="hover:text-[#1B4332] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              文案校對
            </a>
          </nav>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[#1B4332] text-white hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            列印報告
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Japanese Magazine Editorial Masthead */}
        <section className="pt-16 pb-14 border-b border-[#D1D5DB]">
          <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-[#374151] mb-6">
            <span className="text-[#1B4332] font-semibold">Google Ads 搜尋廣告結案報告</span>
            <span aria-hidden="true">/</span>
            <span>逢甲大學全球行銷碩士班</span>
            <span aria-hidden="true">/</span>
            <span className="font-mono tabular-nums">2026年12月13日 – 12月15日</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] font-bold text-[#111827] leading-[1.2] tracking-tight max-w-5xl text-balance mb-12">
            逢甲全球行銷碩士班 Google Ads 招募策略投放與結案報告
          </h1>

          {/* Ruled 4-Column KPI Strip (No Cards, High Projector Contrast) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t-2 border-b border-[#1B4332] divide-y sm:divide-y-0 sm:divide-x divide-[#E5E7EB]">
            {CAMPAIGN_PERFORMANCE.metrics.map((metric) => (
              <div key={metric.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between gap-2">
                <span className="text-sm font-semibold text-[#374151]">{metric.label}</span>
                <div className="flex items-baseline gap-3 my-1">
                  <span className="text-4xl font-bold font-mono tabular-nums text-[#1B4332]">
                    {metric.value}
                  </span>
                  <span className="text-sm font-mono tabular-nums font-semibold text-[#1B4332]">
                    ↑ {metric.delta.replace('+', '')}
                  </span>
                </div>
                <p className="text-sm text-[#374151] leading-relaxed">{metric.note}</p>
              </div>
            ))}
          </div>
        </section>

        <PerformanceSection />
        <AudienceKeywordsSection showCorrected={true} />
        <HeadlinesSection showCorrected={true} />
        <DescriptionsPreviewSection showCorrected={true} />
        <AuditSummarySection showCorrected={true} />
      </main>

      <footer className="border-t border-[#E5E7EB] py-10 mt-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#374151]">
          <span className="font-medium text-[#111827]">
            逢甲大學全球行銷碩士班 · Google Ads 招募策略投放與結案報告
          </span>
          <span className="font-mono tabular-nums">
            50 組關鍵字 · 15 則廣告標題（≤30 半形字）· 4 項廣告說明（≤90 半形字）
          </span>
        </div>
      </footer>
    </div>
  );
}
