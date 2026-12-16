import {useState} from 'react';
import {Check, Copy, Monitor, Shuffle, Smartphone} from 'lucide-react';
import {DESCRIPTIONS, HEADLINES} from '../data/campaignData';
import {countGoogleAdsHalfWidth} from '../utils/adMetrics';

interface DescriptionsPreviewSectionProps {
  showCorrected: boolean;
}

export function DescriptionsPreviewSection({showCorrected}: DescriptionsPreviewSectionProps) {
  const [copiedId, setCopiedId] = useState<number | 'all' | null>(null);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [selectedHeadlineIds, setSelectedHeadlineIds] = useState<[number, number, number]>([1, 4, 9]);
  const [selectedDescIds, setSelectedDescIds] = useState<[number, number]>([1, 2]);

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
    const text = DESCRIPTIONS.map((d) => (showCorrected ? d.corrected : d.original)).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId('all');
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleRandomizePreview = () => {
    const hPool = [...HEADLINES].sort(() => Math.random() - 0.5).slice(0, 3).map((h) => h.id);
    const dPool = [...DESCRIPTIONS].sort(() => Math.random() - 0.5).slice(0, 2).map((d) => d.id);
    setSelectedHeadlineIds([hPool[0], hPool[1], hPool[2]]);
    setSelectedDescIds([dPool[0], dPool[1]]);
  };

  const previewHeadlines = selectedHeadlineIds.map((id) => {
    const found = HEADLINES.find((h) => h.id === id) ?? HEADLINES[0];
    return showCorrected ? found.corrected : found.original;
  });

  const previewDescriptions = selectedDescIds.map((id) => {
    const found = DESCRIPTIONS.find((d) => d.id === id) ?? DESCRIPTIONS[0];
    return showCorrected ? found.corrected : found.original;
  });

  return (
    <section id="descriptions" className="py-16 border-b border-[#E5E7EB]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-sm font-mono font-semibold text-[#1B4332] mb-2">
            04 / 報告核心三：4 項廣告說明與寫作方法（上限 90 半形字元）
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight text-balance">
            4 項廣告說明結構公式與撰寫邏輯
          </h2>
        </div>
        <button
          type="button"
          onClick={handleCopyAll}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[#1B4332] text-white hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer no-print"
        >
          {copiedId === 'all' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copiedId === 'all' ? '已複製全部 4 項說明' : '複製全部 4 項說明'}
        </button>
      </div>

      {/* 4 Descriptions Ruled Editorial Layout (Zero Cards) */}
      <div className="border-t-2 border-[#1B4332] divide-y divide-[#E5E7EB] mb-14">
        {DESCRIPTIONS.map((desc) => {
          const text = showCorrected ? desc.corrected : desc.original;
          const halfCount = countGoogleAdsHalfWidth(text);
          const isValid = halfCount <= 90;

          return (
            <article
              key={desc.id}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start print-break-inside-avoid"
            >
              <div className="lg:col-span-4">
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <span className="text-base font-mono font-bold text-[#1B4332]">
                    說明 D0{desc.id}
                  </span>
                  <span
                    className={`text-sm font-mono tabular-nums font-bold ${
                      isValid ? 'text-[#1B4332]' : 'text-[#DC2626]'
                    }`}
                  >
                    {halfCount} / 90 半形字（{isValid ? '合規' : '超字'}）
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#111827] mb-3">{desc.angle}</h3>
                <button
                  type="button"
                  onClick={() => handleCopyOne(desc.id, text)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#111827] border border-[#D1D5DB] hover:border-[#1B4332] transition-colors whitespace-nowrap shrink-0 cursor-pointer no-print"
                >
                  {copiedId === desc.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1B4332]" />
                      已複製說明
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      複製此說明
                    </>
                  )}
                </button>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <p className="text-lg sm:text-xl font-bold text-[#111827] leading-relaxed">
                  {text}
                </p>

                {showCorrected && desc.original !== desc.corrected && (
                  <p className="text-sm text-[#4B5563]">原提交：{desc.original}</p>
                )}

                {desc.issueNote && (
                  <p className="text-sm font-medium text-[#9A3412]">{desc.issueNote}</p>
                )}

                <div className="pt-4 border-t border-[#E5E7EB] space-y-2.5 text-base">
                  <div>
                    <span className="font-bold text-[#1B4332]">寫作結構公式：</span>
                    <span className="text-[#111827] font-medium">{desc.structureFormula}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#111827]">撰寫邏輯說明：</span>
                    <span className="text-[#374151] leading-relaxed">{desc.rationale}</span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Clean Light-Gray Editorial Google Search RSA Simulator */}
      <div className="border border-[#D1D5DB] bg-[#F9FAFB] p-6 sm:p-8 no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB] mb-6">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#111827]">
              Google 搜尋廣告（RSA）預覽模擬
            </h3>
            <p className="text-sm text-[#374151] mt-1">
              挑選 3 則標題與 2 項說明，檢視實際搜尋結果頁面的斷句與投影閱讀效果
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-[#D1D5DB] bg-white">
              <button
                type="button"
                onClick={() => setPreviewDevice('desktop')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  previewDevice === 'desktop'
                    ? 'bg-[#1B4332] text-white'
                    : 'text-[#374151] hover:text-[#111827]'
                }`}
              >
                <Monitor className="w-4 h-4" />
                電腦版
              </button>
              <button
                type="button"
                onClick={() => setPreviewDevice('mobile')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  previewDevice === 'mobile'
                    ? 'bg-[#1B4332] text-white'
                    : 'text-[#374151] hover:text-[#111827]'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                手機版
              </button>
            </div>
            <button
              type="button"
              onClick={handleRandomizePreview}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-white border border-[#D1D5DB] text-[#111827] hover:border-[#1B4332] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              隨機組合
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            {[0, 1, 2].map((slotIdx) => (
              <label key={slotIdx} className="block">
                <span className="text-sm font-semibold text-[#111827] block mb-1">
                  標題位置 {slotIdx + 1}
                </span>
                <select
                  value={selectedHeadlineIds[slotIdx]}
                  onChange={(e) => {
                    const next: [number, number, number] = [...selectedHeadlineIds] as [
                      number,
                      number,
                      number,
                    ];
                    next[slotIdx] = Number(e.target.value);
                    setSelectedHeadlineIds(next);
                  }}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D1D5DB] text-[#111827] focus:outline-none focus:border-[#1B4332]"
                >
                  {HEADLINES.map((h) => (
                    <option key={h.id} value={h.id}>
                      H{String(h.id).padStart(2, '0')} · {showCorrected ? h.corrected : h.original}
                    </option>
                  ))}
                </select>
              </label>
            ))}

            <div className="pt-2 space-y-3 border-t border-[#E5E7EB]">
              {[0, 1].map((slotIdx) => (
                <label key={slotIdx} className="block">
                  <span className="text-sm font-semibold text-[#111827] block mb-1">
                    說明位置 {slotIdx + 1}
                  </span>
                  <select
                    value={selectedDescIds[slotIdx]}
                    onChange={(e) => {
                      const next: [number, number] = [...selectedDescIds] as [number, number];
                      next[slotIdx] = Number(e.target.value);
                      setSelectedDescIds(next);
                    }}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D1D5DB] text-[#111827] focus:outline-none focus:border-[#1B4332]"
                  >
                    {DESCRIPTIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        D0{d.id} · {showCorrected ? d.corrected : d.original}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 flex justify-center">
            <div
              className={`bg-white border border-[#D1D5DB] p-6 ${
                previewDevice === 'mobile' ? 'w-full max-w-[380px]' : 'w-full'
              }`}
            >
              <div className="text-sm font-bold text-[#111827] mb-2">贊助商廣告</div>
              <div className="flex items-center gap-3 mb-2.5">
                <div className="w-8 h-8 rounded-full bg-[#1B4332] text-white flex items-center justify-center text-sm font-serif font-bold shrink-0">
                  逢
                </div>
                <div className="min-w-0">
                  <div className="text-sm text-[#111827] font-medium leading-tight truncate">
                    逢甲大學全球行銷碩士班
                  </div>
                  <div className="text-sm text-[#374151] truncate font-mono">
                    https://marketing.fcu.edu.tw › master
                  </div>
                </div>
              </div>

              <h4 className="text-xl text-[#1A0DAB] font-medium leading-snug mb-2">
                {previewHeadlines[0]} - {previewHeadlines[1]} - {previewHeadlines[2]}
              </h4>

              <p className="text-base text-[#374151] leading-relaxed">
                {previewDescriptions[0]}。{previewDescriptions[1]}。
              </p>

              <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-[#1A0DAB]">
                <span>課程規劃與修課指南</span>
                <span>招生簡章與甄試資訊</span>
                <span>英國 Essex 1+1 雙聯</span>
                <span>師資陣容與企業參訪</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
