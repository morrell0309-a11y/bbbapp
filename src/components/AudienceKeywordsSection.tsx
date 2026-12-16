import {useMemo, useState} from 'react';
import {Check, Copy, Search} from 'lucide-react';
import {
  KEYWORD_CLUSTERS,
  KEYWORDS,
  KeywordClusterId,
  MatchType,
  TARGET_AUDIENCES,
} from '../data/campaignData';

interface AudienceKeywordsSectionProps {
  showCorrected: boolean;
}

const MATCH_TYPE_LABELS: Record<MatchType, string> = {
  exact: '完全比對 [ ]',
  phrase: '詞組比對 " "',
  broad: '廣泛比對',
};

export function AudienceKeywordsSection({showCorrected}: AudienceKeywordsSectionProps) {
  const [selectedCluster, setSelectedCluster] = useState<'all' | KeywordClusterId>('all');
  const [selectedMatch, setSelectedMatch] = useState<'all' | MatchType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedAll, setCopiedAll] = useState(false);

  const filteredKeywords = useMemo(() => {
    return KEYWORDS.filter((kw) => {
      if (selectedCluster !== 'all' && kw.cluster !== selectedCluster) return false;
      if (selectedMatch !== 'all' && kw.matchType !== selectedMatch) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          kw.original.toLowerCase().includes(q) ||
          kw.corrected.toLowerCase().includes(q) ||
          (kw.issueNote && kw.issueNote.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [selectedCluster, selectedMatch, searchQuery]);

  const matchCounts = useMemo(() => {
    return {
      exact: KEYWORDS.filter((k) => k.matchType === 'exact').length,
      phrase: KEYWORDS.filter((k) => k.matchType === 'phrase').length,
      broad: KEYWORDS.filter((k) => k.matchType === 'broad').length,
    };
  }, []);

  const issueCount = useMemo(
    () => KEYWORDS.filter((k) => Boolean(k.issueNote)).length,
    [],
  );

  const handleCopyKeywords = async () => {
    const lines = filteredKeywords.map((k) => (showCorrected ? k.corrected : k.original)).join('\n');
    try {
      await navigator.clipboard.writeText(lines);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="audience-keywords" className="py-16 border-b border-[#E5E7EB]">
      {/* Part A: Target Audience Personas (Ruled 2-Column Editorial Grid, Zero Cards) */}
      <div className="mb-16">
        <p className="text-sm font-mono font-semibold text-[#1B4332] mb-2">
          02 / 報告核心一：目標客群與關鍵字策略由來
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight mb-4 text-balance">
          目標客群（TA）定義與搜尋行為由來
        </h2>
        <p className="text-base text-[#374151] max-w-4xl leading-relaxed mb-10">
          針對「逢甲大學全球行銷碩士班」招生目標，依考生決策旅程與學程四大特色（地緣優勢、企業參訪、文創品牌課程、英國艾塞克斯大學 1+1 雙聯學位），拆解四大核心目標客群並建置對應的 50 組關鍵字。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 border-t border-[#D1D5DB] pt-8">
          {TARGET_AUDIENCES.map((ta) => (
            <article key={ta.id} className="pb-6 border-b border-[#E5E7EB] print-break-inside-avoid">
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <span className="font-mono text-base font-bold text-[#1B4332]">TA {ta.index}</span>
                <span className="text-sm text-[#374151] font-medium">{ta.linkedClusters}</span>
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-4">{ta.name}</h3>
              <dl className="space-y-3 text-base leading-relaxed">
                <div>
                  <dt className="font-semibold text-[#111827] inline">受眾背景：</dt>
                  <dd className="text-[#374151] inline">{ta.profile}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#111827] inline">搜尋行為：</dt>
                  <dd className="text-[#374151] inline">{ta.searchBehavior}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1B4332] inline">溝通切角：</dt>
                  <dd className="text-[#374151] inline">{ta.valueHook}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>

      {/* Part B: 5 Keyword Clusters (Ruled Magazine Columns) */}
      <div className="mb-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#111827] mb-2">
              50 組關鍵字五大群組由來與比對配置
            </h3>
            <p className="text-sm text-[#374151] font-mono tabular-nums">
              總計 50 組 · 完全比對 {matchCounts.exact} 組 · 詞組比對 {matchCounts.phrase} 組 · 廣泛比對 {matchCounts.broad} 組 · 校對標註 {issueCount} 組
            </p>
          </div>
        </div>

        <div className="border-t-2 border-[#1B4332] divide-y divide-[#E5E7EB]">
          {KEYWORD_CLUSTERS.map((cluster) => (
            <div
              key={cluster.id}
              className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start print-break-inside-avoid"
            >
              <div className="lg:col-span-5">
                <div className="text-sm font-mono font-semibold text-[#1B4332] mb-1">
                  {cluster.rangeLabel} · {cluster.intentStage}
                </div>
                <h4 className="text-lg font-bold text-[#111827] mb-1">{cluster.title}</h4>
                <p className="text-sm font-medium text-[#374151]">{cluster.subtitle}</p>
              </div>
              <div className="lg:col-span-7">
                <p className="text-base text-[#374151] leading-relaxed">{cluster.rationale}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Part C: Clean Projector-Grade 50-Keyword Table */}
      <div className="border border-[#D1D5DB] bg-white">
        <div className="p-4 sm:p-5 border-b border-[#E5E7EB] bg-[#F9FAFB] flex flex-col gap-4 no-print">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCluster('all')}
                className={`px-3.5 py-2 text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCluster === 'all'
                    ? 'bg-[#1B4332] text-white border-[#1B4332]'
                    : 'bg-white text-[#374151] border-[#D1D5DB] hover:border-[#1B4332]'
                }`}
              >
                全部 (50)
              </button>
              {KEYWORD_CLUSTERS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCluster(c.id)}
                  className={`px-3.5 py-2 text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCluster === c.id
                      ? 'bg-[#1B4332] text-white border-[#1B4332]'
                      : 'bg-white text-[#374151] border-[#D1D5DB] hover:border-[#1B4332]'
                  }`}
                >
                  {c.title.split('（')[0].replace(/^[一二三四五]、/, '')}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="篩選比對類型"
                value={selectedMatch}
                onChange={(e) => setSelectedMatch(e.target.value as 'all' | MatchType)}
                className="px-3 py-2 text-sm font-medium bg-white border border-[#D1D5DB] text-[#111827] focus:outline-none focus:border-[#1B4332]"
              >
                <option value="all">所有比對類型</option>
                <option value="exact">完全比對 [ ] ({matchCounts.exact})</option>
                <option value="phrase">詞組比對 " " ({matchCounts.phrase})</option>
                <option value="broad">廣泛比對 ({matchCounts.broad})</option>
              </select>

              <div className="relative">
                <Search className="w-4 h-4 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜尋關鍵字..."
                  className="pl-9 pr-3 py-2 text-sm bg-white border border-[#D1D5DB] text-[#111827] placeholder:text-[#6B7280] w-48 focus:outline-none focus:border-[#1B4332]"
                />
              </div>

              <button
                type="button"
                onClick={handleCopyKeywords}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[#1B4332] text-white hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedAll ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedAll
                  ? `已複製 ${filteredKeywords.length} 組`
                  : `複製清單 (${filteredKeywords.length})`}
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-[#1B4332] bg-[#F9FAFB] text-sm font-semibold text-[#111827]">
                <th className="py-3.5 px-5 w-16 font-mono">編號</th>
                <th className="py-3.5 px-5">校對後關鍵字（與原提交對照）</th>
                <th className="py-3.5 px-5 whitespace-nowrap">比對類型</th>
                <th className="py-3.5 px-5 whitespace-nowrap">所屬群組</th>
                <th className="py-3.5 px-5">品質檢核說明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-base">
              {filteredKeywords.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 px-5 text-center text-base text-[#374151]">
                    找不到符合篩選條件的關鍵字，請調整搜尋或重設條件。
                  </td>
                </tr>
              ) : (
                filteredKeywords.map((kw) => {
                  const clusterName =
                    KEYWORD_CLUSTERS.find((c) => c.id === kw.cluster)?.title
                      .split('（')[0]
                      .replace(/^[一二三四五]、/, '') ?? '';
                  return (
                    <tr key={kw.id} className="hover:bg-[#F9FAFB]">
                      <td className="py-3 px-5 font-mono tabular-nums text-sm text-[#374151]">
                        {String(kw.id).padStart(2, '0')}
                      </td>
                      <td className="py-3 px-5 font-mono text-base font-semibold text-[#111827]">
                        {showCorrected ? kw.corrected : kw.original}
                        {showCorrected && kw.original !== kw.corrected && (
                          <span className="block text-sm font-sans font-normal text-[#4B5563] mt-0.5">
                            原提交：{kw.original}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-5 text-sm font-mono text-[#374151] whitespace-nowrap">
                        {MATCH_TYPE_LABELS[kw.matchType]}
                      </td>
                      <td className="py-3 px-5 text-sm text-[#374151] whitespace-nowrap">
                        {clusterName}
                      </td>
                      <td className="py-3 px-5 text-sm">
                        {kw.issueNote ? (
                          <span className="text-[#9A3412] font-medium">{kw.issueNote}</span>
                        ) : (
                          <span className="text-[#1B4332] font-medium">用語與格式正確</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
