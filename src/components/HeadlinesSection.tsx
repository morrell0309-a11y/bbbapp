import {useMemo, useState} from 'react';
import {Check, Copy} from 'lucide-react';
import {
  HEADLINE_STRATEGY_SUMMARY,
  HEADLINES,
  HeadlineCategory,
} from '../data/campaignData';
import {countGoogleAdsHalfWidth} from '../utils/adMetrics';

interface HeadlinesSectionProps {
  showCorrected: boolean;
}

export function HeadlinesSection({showCorrected}: HeadlinesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | HeadlineCategory>('all');
  const [copiedId, setCopiedId] = useState<number | 'all' | null>(null);

  const filteredHeadlines = useMemo(() => {
    if (activeCategory === 'all') return HEADLINES;
    return HEADLINES.filter((h) => h.category === activeCategory);
  }, [activeCategory]);

  const handleCopyOne = async (id: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyAll = async () => {
    const text = HEADLINES.map((h) => (showCorrected ? h.corrected : h.original)).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId('all');
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="headlines" className="py-16 border-b border-[#E5E7EB]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-sm font-mono font-semibold text-[#1B4332] mb-2">
            03 / 報告核心二：15 則廣告標題與撰寫理由（上限 30 半形字元）
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight text-balance">
            15 則廣告標題設計與邏輯說明
          </h2>
        </div>
        <button
          type="button"
          onClick={handleCopyAll}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[#1B4332] text-white hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer no-print"
        >
          {copiedId === 'all' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copiedId === 'all' ? '已複製全部 15 則標題' : '複製全部 15 則標題'}
        </button>
      </div>

      {/* Why these 15 headlines were written (Clean Ruled Editorial Rows) */}
      <div className="mb-12">
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#111827] mb-4">
          為何填寫這 15 則標題：五大策略模組
        </h3>
        <div className="border-t-2 border-[#1B4332] divide-y divide-[#E5E7EB]">
          {HEADLINE_STRATEGY_SUMMARY.map((group, idx) => (
            <div
              key={group.category}
              className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
            >
              <div className="lg:col-span-4 flex items-baseline gap-3">
                <span className="font-mono text-sm font-bold text-[#1B4332] shrink-0">
                  0{idx + 1}
                </span>
                <h4 className="text-base font-bold text-[#111827]">{group.label}</h4>
              </div>
              <p className="lg:col-span-8 text-base text-[#374151] leading-relaxed">
                {group.rationale}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 no-print">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-2 text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#1B4332] text-white border-[#1B4332]'
                : 'bg-white text-[#374151] border-[#D1D5DB] hover:border-[#1B4332]'
            }`}
          >
            全部標題 (15)
          </button>
          {HEADLINE_STRATEGY_SUMMARY.map((g) => (
            <button
              key={g.category}
              type="button"
              onClick={() => setActiveCategory(g.category as HeadlineCategory)}
              className={`px-3.5 py-2 text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === g.category
                  ? 'bg-[#1B4332] text-white border-[#1B4332]'
                  : 'bg-white text-[#374151] border-[#D1D5DB] hover:border-[#1B4332]'
              }`}
            >
              {g.label.split('（')[0]}
            </button>
          ))}
        </div>

        <span className="text-sm font-mono tabular-nums text-[#374151]">
          Google Ads 規範：中文計 2 半形字，上限 30 半形字元
        </span>
      </div>

      {/* 15 Headlines Clean Projector Table */}
      <div className="border border-[#D1D5DB] bg-white overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-[#1B4332] bg-[#F9FAFB] text-sm font-semibold text-[#111827]">
              <th className="py-3.5 px-5 w-16 font-mono">編號</th>
              <th className="py-3.5 px-5 min-w-[240px]">廣告標題內容</th>
              <th className="py-3.5 px-5 w-40 whitespace-nowrap">半形字元數</th>
              <th className="py-3.5 px-5 whitespace-nowrap">策略分類</th>
              <th className="py-3.5 px-5 min-w-[300px]">撰寫理由與目的說明</th>
              <th className="py-3.5 px-5 w-24 text-right no-print">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] text-base">
            {filteredHeadlines.map((item) => {
              const text = showCorrected ? item.corrected : item.original;
              const halfCount = countGoogleAdsHalfWidth(text);
              const isValid = halfCount <= 30;

              return (
                <tr key={item.id} className="hover:bg-[#F9FAFB] print-break-inside-avoid">
                  <td className="py-4 px-5 font-mono tabular-nums text-sm font-bold text-[#1B4332] align-top">
                    H{String(item.id).padStart(2, '0')}
                  </td>
                  <td className="py-4 px-5 align-top">
                    <div className="font-bold text-[#111827] text-lg">{text}</div>
                    {showCorrected && item.original !== item.corrected && (
                      <div className="text-sm text-[#4B5563] mt-1">
                        原提交：{item.original}
                      </div>
                    )}
                    {item.issueNote && (
                      <div className="text-sm text-[#9A3412] mt-1">{item.issueNote}</div>
                    )}
                  </td>
                  <td className="py-4 px-5 font-mono tabular-nums text-sm align-top whitespace-nowrap">
                    <span className={isValid ? 'text-[#1B4332] font-bold' : 'text-[#DC2626] font-bold'}>
                      {halfCount} / 30
                    </span>
                    <span className="text-[#374151] ml-2">（{isValid ? '合規' : '超字'}）</span>
                  </td>
                  <td className="py-4 px-5 text-sm font-medium text-[#374151] whitespace-nowrap align-top">
                    {item.categoryLabel}
                  </td>
                  <td className="py-4 px-5 text-base text-[#374151] leading-relaxed align-top">
                    {item.rationale}
                  </td>
                  <td className="py-4 px-5 text-right align-top no-print">
                    <button
                      type="button"
                      onClick={() => handleCopyOne(item.id, text)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#111827] border border-[#D1D5DB] hover:border-[#1B4332] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1B4332]" />
                          已複製
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          複製
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
