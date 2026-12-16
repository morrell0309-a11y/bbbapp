import {useState} from 'react';
import {Check, Copy} from 'lucide-react';
import {
  DESCRIPTIONS,
  HEADLINES,
  KEYWORD_CLUSTERS,
  KEYWORDS,
  TARGET_AUDIENCES,
} from '../data/campaignData';

interface AuditSummarySectionProps {
  showCorrected: boolean;
}

const AUDIT_ITEMS = [
  {
    index: '01',
    category: '招生與學術用語修正',
    original: '甄讀 ／ 報告名 ／ 企業參閱 ／ 國家行銷',
    suggestion: '甄試 ／ 報名 ／ 企業參訪 ／ 國際行銷',
    impact: '對齊台灣研究所報考標準用字，提升廣告與著陸頁內容的一致性及專業信任度。',
  },
  {
    index: '02',
    category: '雙聯學位名稱修正',
    original: '英國雙連 ／ 國際聯 ／ 國際聯聯',
    suggestion: '英國雙聯 ／ 國際雙聯',
    impact: '修正同音錯別字，確保「英國艾塞克斯大學 1+1 雙聯學位」特色搜尋字詞完整涵蓋。',
  },
  {
    index: '03',
    category: '廣告標題動詞與學程名稱統一',
    original: '認證 ／ 企事業參訪 ／ 菁英班',
    suggestion: '認識 ／ 企業參訪 ／ 碩士班',
    impact: '避免跨標題與說明出現稱謂不一致，讓搜尋者清楚辨識官方學程定位。',
  },
  {
    index: '04',
    category: 'Google Ads 比對符號規範',
    original: '全形雙引號 “...”',
    suggestion: '半形雙引號 "..."',
    impact: '透過 Google Ads Editor 或 CSV 批次匯入關鍵字時，必須使用半形引號才能正確辨識為詞組比對（Phrase Match）。',
  },
];

export function AuditSummarySection({showCorrected}: AuditSummarySectionProps) {
  const [copiedReport, setCopiedReport] = useState(false);

  const handleCopyFullReport = async () => {
    const sections = [
      '【逢甲全球行銷碩士班 Google Ads 招募策略投放與結案報告】',
      '',
      '一、目標客群（TA）由來',
      ...TARGET_AUDIENCES.map(
        (ta) =>
          `${ta.index}. ${ta.name}\n   受眾背景：${ta.profile}\n   搜尋行為：${ta.searchBehavior}\n   溝通切角：${ta.valueHook}`,
      ),
      '',
      '二、50 組關鍵字群組由來',
      ...KEYWORD_CLUSTERS.map((c) => `${c.title}\n${c.rationale}`),
      '',
      `三、50 組關鍵字清單（${showCorrected ? '校對優化版' : '原始提交版'}）`,
      ...KEYWORDS.map((k) => `${k.id}. ${showCorrected ? k.corrected : k.original}`),
      '',
      `四、15 則廣告標題與撰寫理由（${showCorrected ? '校對優化版' : '原始提交版'}）`,
      ...HEADLINES.map(
        (h) => `H${String(h.id).padStart(2, '0')}. ${showCorrected ? h.corrected : h.original}\n   理由：${h.rationale}`,
      ),
      '',
      `五、4 項廣告說明與撰寫邏輯（${showCorrected ? '校對優化版' : '原始提交版'}）`,
      ...DESCRIPTIONS.map(
        (d) =>
          `D0${d.id}. ${showCorrected ? d.corrected : d.original}\n   結構：${d.structureFormula}\n   邏輯：${d.rationale}`,
      ),
    ];

    try {
      await navigator.clipboard.writeText(sections.join('\n'));
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="audit" className="py-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-sm font-mono font-semibold text-[#1B4332] mb-2">
            05 / 文案品質檢核與報告匯出
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight text-balance">
            上線前校對修正清單與完整報告複製
          </h2>
        </div>

        <button
          type="button"
          onClick={handleCopyFullReport}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[#1B4332] text-white hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer no-print"
        >
          {copiedReport ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copiedReport ? '已複製完整文字報告' : '複製完整報告純文字'}
        </button>
      </div>

      <div className="border border-[#D1D5DB] bg-white overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-[#1B4332] bg-[#F9FAFB] text-sm font-semibold text-[#111827]">
              <th className="py-3.5 px-5 w-16 font-mono">編號</th>
              <th className="py-3.5 px-5">檢核項目</th>
              <th className="py-3.5 px-5">原提交寫法</th>
              <th className="py-3.5 px-5">建議修正寫法</th>
              <th className="py-3.5 px-5">投放影響說明</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] text-base">
            {AUDIT_ITEMS.map((item) => (
              <tr key={item.category} className="hover:bg-[#F9FAFB] print-break-inside-avoid">
                <td className="py-4 px-5 font-mono text-sm font-bold text-[#1B4332] align-top">
                  {item.index}
                </td>
                <td className="py-4 px-5 font-bold text-[#111827] align-top">{item.category}</td>
                <td className="py-4 px-5 font-mono text-sm text-[#9A3412] align-top">
                  {item.original}
                </td>
                <td className="py-4 px-5 font-mono text-sm font-bold text-[#1B4332] align-top">
                  {item.suggestion}
                </td>
                <td className="py-4 px-5 text-base text-[#374151] leading-relaxed align-top">
                  {item.impact}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
