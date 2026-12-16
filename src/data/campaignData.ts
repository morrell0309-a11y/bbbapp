export type MatchType = 'exact' | 'phrase' | 'broad';

export type KeywordClusterId =
  | 'brand'
  | 'geo_category'
  | 'admissions'
  | 'curriculum'
  | 'dual_degree';

export interface KeywordItem {
  id: number;
  original: string;
  corrected: string;
  matchType: MatchType;
  cluster: KeywordClusterId;
  issueNote?: string;
}

export interface KeywordClusterInfo {
  id: KeywordClusterId;
  title: string;
  subtitle: string;
  rangeLabel: string;
  intentStage: string;
  rationale: string;
}

export interface TargetAudienceSegment {
  id: string;
  index: string;
  name: string;
  profile: string;
  searchBehavior: string;
  valueHook: string;
  linkedClusters: string;
}

export type HeadlineCategory =
  | 'brand_identity'
  | 'geo_positioning'
  | 'curriculum_faculty'
  | 'practice_dual'
  | 'admissions_cta';

export interface HeadlineItem {
  id: number;
  original: string;
  corrected: string;
  category: HeadlineCategory;
  categoryLabel: string;
  rationale: string;
  issueNote?: string;
}

export interface DescriptionItem {
  id: number;
  original: string;
  corrected: string;
  angle: string;
  structureFormula: string;
  rationale: string;
  issueNote?: string;
}

export const CAMPAIGN_PERFORMANCE = {
  dateRange: '2026年12月13日 – 2026年12月15日',
  screenshotPath: '/assets/aistudio/_______2026.12.13-2026.12.15__0356dfbd.png',
  metrics: [
    {
      label: '曝光數 (Impressions)',
      value: '1,011',
      delta: '+621',
      note: '相較前期大幅提升，顯示品牌與研究所招生字詞觸及擴張',
    },
    {
      label: '點擊數 (Clicks)',
      value: '18',
      delta: '+11',
      note: '點擊量同步成長，轉換意圖集中於核心搜尋字詞',
    },
    {
      label: '總費用 (Cost)',
      value: '$134.50',
      delta: '+$96.83',
      note: '三天累積廣告支出（新台幣），平均每日花費約 $44.83',
    },
    {
      label: '平均單次點擊出價 (Avg. CPC)',
      value: '$7.47',
      delta: '+$2.09',
      note: '競爭度溫和，高意圖教育碩士班詞組具成本效益',
    },
  ],
  derivedCtr: '1.78%',
  analysisBullets: [
    {
      title: '曝光與點擊雙向成長，前期漏斗建立成功',
      detail:
        '在 2026/12/13 至 12/15 期間，曝光數攀升至 1,011 次（較前期增加 621 次），點擊數達 18 次（增加 11 次），換算點擊率（CTR）為 1.78%。趨勢圖顯示 12/14 後費用與點擊同步上揚，代表廣告系統完成初步學習並開始匹配較高意圖的搜尋查詢。',
    },
    {
      title: '單次點擊成本僅 $7.47，具備長尾關鍵字定價優勢',
      detail:
        '相較一般商管研究所熱門字組常見的較高競價，本活動以「逢甲全球行銷」、「1+1 雙聯」、「英國艾塞克斯大學」等細分長尾詞切入，將 Avg. CPC 控制在 $7.47，使 $134.50 的精簡預算仍能穩定帶回精準訪客。',
    },
    {
      title: '未來優化關鍵：修正錯別字與統一半形比對符號',
      detail:
        '檢視目前投放清單可發現多處用詞筆誤及全形引號（“ ”）（如「雙連」、「甄讀」、「報告名」）。統一字詞並補充負面關鍵字（如排除大學部、轉學考、無關縣市）後，預期可顯著拉升廣告關聯性與品質分數（Quality Score），進一步提高 CTR 至 3% 以上。',
    },
  ],
};

export const TARGET_AUDIENCES: TargetAudienceSegment[] = [
  {
    id: 'ta-1',
    index: '01',
    name: '應屆大學畢業生與商管／跨領域考研族群',
    profile: '大四應屆生或剛畢業 1–2 年之新鮮人，正在比較台灣各大學行銷相關研究所、準備甄試或筆試。',
    searchBehavior: '高頻搜尋「行銷研究所推薦」、「行銷研究所招生簡章」、「行銷研究所報名／面試」，重視錄取門檻與課程架構。',
    valueHook: '提供清楚的碩士班修課規劃、教師師資陣容與甄試時程資訊，降低備考資訊不對稱。',
    linkedClusters: '品牌核心字組 · 招生與甄試意圖字組',
  },
  {
    id: 'ta-2',
    index: '02',
    name: '中部在地生與區域便利導向進修者',
    profile: '居住或就讀於台中、彰化、南投等中部地區的大學生及年輕工作者，優先考量交通可及性與中部頂尖私校資源。',
    searchBehavior: '搜尋帶有明確地域標籤的字詞，如「台中行銷研究所」、「台中行銷碩士班」、「中部行銷研究所」。',
    valueHook: '強化逢甲大學立足台中的地緣優勢與品牌知名度，承接「地區＋研究所」的高意圖比較流量。',
    linkedClusters: '地區與類別搜尋字組',
  },
  {
    id: 'ta-3',
    index: '03',
    name: '重視實戰應用、品牌管理與文創產業的學習者',
    profile: '對傳統純學術理論較無感，更渴望接觸企業參訪、品牌實務、文創產業案例與完整碩士論文指導的實作型申請者。',
    searchBehavior: '主動查詢「行銷研究所課程」、「品牌管理課程」、「企業參訪」、「師資」與「論文」等深度內容關鍵字。',
    valueHook: '以課堂外企業參訪、文創產業案例與論文寫作經驗作為差異化訴求，建立明確學習想像。',
    linkedClusters: '課程規劃、師資與實務字組',
  },
  {
    id: 'ta-4',
    index: '04',
    name: '具國際視野與海外雙聯學位規劃之菁英考生',
    profile: '希望在碩士期間取得國際學位、強化英文商業溝通力，但同時考量留學性價比（1+1 雙聯模式）的學生與家長。',
    searchBehavior: '精準搜尋「逢甲艾塞克斯大學雙聯」、「逢甲 Essex 雙聯」、「1+1 雙聯」、「英國雙聯」、「行銷研究所雙聯學位」。',
    valueHook: '突出與英國艾塞克斯大學（University of Essex）合作之 1+1 雙聯學位機制，創造競品難以複製的獨特賣點（USP）。',
    linkedClusters: '國際雙聯與英國 Essex 字組',
  },
];

export const KEYWORD_CLUSTERS: KeywordClusterInfo[] = [
  {
    id: 'brand',
    title: '一、品牌核心防禦字組（Brand & Program Core）',
    subtitle: '精準承接已知「逢甲」或「全球行銷」並主動尋找官網的最高轉換意圖受眾',
    rangeLabel: '#01 — #10（共 10 組）',
    intentStage: '搜尋漏斗底層 · 品牌導航與確認',
    rationale:
      '採用完全比對 [逢甲全球行銷碩士班] 與詞組比對「逢甲行銷研究所」等簡稱變體，確保無論考生輸入全銜或習慣簡稱（如「逢甲行銷所」），皆能由官方廣告佔據搜尋結果首位，避免流量被第三方論壇或補習班截流。',
  },
  {
    id: 'geo_category',
    title: '二、地區與類別擴展字組（Geo & Category Discovery）',
    subtitle: '觸及尚未鎖定特定校系、正以區域或學科類別篩選研究所的潛在考生',
    rangeLabel: '#11 — #20（共 10 組）',
    intentStage: '搜尋漏斗中上層 · 校系比較階段',
    rationale:
      '結合「台中」、「中部」、「台灣」等地域詞與「全球行銷」、「國際行銷」、「推薦」等類別詞，並適度配置廣泛比對以探索長尾需求，將中部地區與跨區尋找商管碩士班的受眾導入逢甲官網進行比較。',
  },
  {
    id: 'admissions',
    title: '三、招生與甄試報名意圖字組（Admissions & Application Intent）',
    subtitle: '鎖定處於推甄、考試報名與面試準備黃金期的行動派考生',
    rangeLabel: '#21 — #30（共 10 組）',
    intentStage: '高轉換行動階段 · 招生簡章與報名',
    rationale:
      '每年 10–12 月適逢研究所推甄與考試簡章公告高峰期，納入試務相關字詞如「招生」、「招生簡章」、「報名」、「甄試（原誤植為甄讀）」、「面試／訪談」，能直接接觸有立即報考需求的準研究生，提高官網簡章頁面造訪率。',
  },
  {
    id: 'curriculum',
    title: '四、課程規劃、師資與實務字組（Curriculum, Faculty & Practice）',
    subtitle: '回應考生對修課內容、品牌管理專業、企業參訪與論文研究的深度評估需求',
    rangeLabel: '#31 — #40（共 10 組）',
    intentStage: '深度評估階段 · 教學品質驗證',
    rationale:
      '研究所考生決定報考前，會深入研究「課程配當」、「師資」、「品牌管理課程」、「企業參訪」與「論文」方向。設置此類字組能讓廣告精準對應其資訊焦慮，並為廣告標題中的課程與實務訴求提供高關聯度支撐。',
  },
  {
    id: 'dual_degree',
    title: '五、國際雙聯學位特色字組（International Dual-Degree USP）',
    subtitle: '主打英國艾塞克斯大學（University of Essex）1+1 雙聯學制之高差異化字群',
    rangeLabel: '#41 — #50（共 10 組）',
    intentStage: '差異化吸引階段 · 核心競爭優勢',
    rationale:
      '「1+1 英國雙聯學位」是逢甲全球行銷碩士班最具辨識度的特色之一。透過同時涵蓋中文「艾塞克斯大學」、英文「Essex」、學制「1+1 雙聯」與「英國雙聯」，能精準吸引重視國際履歷的高潛力申請者，同時有效壓低平均點擊成本。',
  },
];

export const KEYWORDS: KeywordItem[] = [
  // 1-10 Brand
  { id: 1, original: '[逢甲全球行銷碩士班]', corrected: '[逢甲全球行銷碩士班]', matchType: 'exact', cluster: 'brand' },
  { id: 2, original: '[逢甲全球行銷]', corrected: '[逢甲全球行銷]', matchType: 'exact', cluster: 'brand' },
  { id: 3, original: '[逢甲大學全球行銷碩士班]', corrected: '[逢甲大學全球行銷碩士班]', matchType: 'exact', cluster: 'brand' },
  { id: 4, original: '“逢甲行銷研究所”', corrected: '"逢甲行銷研究所"', matchType: 'phrase', cluster: 'brand', issueNote: 'Google Ads 匯入須用半形引號' },
  { id: 5, original: '“逢甲大學行銷研究所”', corrected: '"逢甲大學行銷研究所"', matchType: 'phrase', cluster: 'brand', issueNote: '全形引號需轉半形' },
  { id: 6, original: '"逢甲行銷碩士班"', corrected: '"逢甲行銷碩士班"', matchType: 'phrase', cluster: 'brand' },
  { id: 7, original: '“逢甲全球行銷研究所”', corrected: '"逢甲全球行銷研究所"', matchType: 'phrase', cluster: 'brand', issueNote: '全形引號需轉半形' },
  { id: 8, original: '"逢甲大學行銷學系碩士班"', corrected: '"逢甲大學行銷學系碩士班"', matchType: 'phrase', cluster: 'brand' },
  { id: 9, original: '"逢甲行銷所"', corrected: '"逢甲行銷所"', matchType: 'phrase', cluster: 'brand' },
  { id: 10, original: '"逢甲行銷碩士"', corrected: '"逢甲行銷碩士"', matchType: 'phrase', cluster: 'brand' },

  // 11-20 Geo & Category
  { id: 11, original: '“全球行銷碩士班”', corrected: '"全球行銷碩士班"', matchType: 'phrase', cluster: 'geo_category', issueNote: '全形引號需轉半形' },
  { id: 12, original: '“全球行銷研究所”', corrected: '"全球行銷研究所"', matchType: 'phrase', cluster: 'geo_category', issueNote: '全形引號需轉半形' },
  { id: 13, original: '“行銷碩士班”', corrected: '"行銷碩士班"', matchType: 'phrase', cluster: 'geo_category', issueNote: '全形引號需轉半形' },
  { id: 14, original: '“行銷研究所推薦”', corrected: '"行銷研究所推薦"', matchType: 'phrase', cluster: 'geo_category', issueNote: '全形引號需轉半形' },
  { id: 15, original: '台中行銷研究所', corrected: '台中行銷研究所', matchType: 'broad', cluster: 'geo_category' },
  { id: 16, original: '"台中行銷碩士班"', corrected: '"台中行銷碩士班"', matchType: 'phrase', cluster: 'geo_category' },
  { id: 17, original: '“中部行銷研究所”', corrected: '"中部行銷研究所"', matchType: 'phrase', cluster: 'geo_category', issueNote: '全形引號需轉半形' },
  { id: 18, original: '國家行銷研究所', corrected: '國際行銷研究所', matchType: 'broad', cluster: 'geo_category', issueNote: '「國家」疑為「國際」誤植' },
  { id: 19, original: '“國際行銷碩士班”', corrected: '"國際行銷碩士班"', matchType: 'phrase', cluster: 'geo_category', issueNote: '全形引號需轉半形' },
  { id: 20, original: '"台灣行銷碩士班"', corrected: '"台灣行銷碩士班"', matchType: 'phrase', cluster: 'geo_category' },

  // 21-30 Admissions
  { id: 21, original: '“行銷研究所招生”', corrected: '"行銷研究所招生"', matchType: 'phrase', cluster: 'admissions', issueNote: '全形引號需轉半形' },
  { id: 22, original: '“行銷研究所甄讀”', corrected: '"行銷研究所甄試"', matchType: 'phrase', cluster: 'admissions', issueNote: '「甄讀」應為「甄試」；全形引號需轉半形' },
  { id: 23, original: '“行銷碩士班招生”', corrected: '"行銷碩士班招生"', matchType: 'phrase', cluster: 'admissions', issueNote: '全形引號需轉半形' },
  { id: 24, original: '“行銷研究所招生簡章”', corrected: '"行銷研究所招生簡章"', matchType: 'phrase', cluster: 'admissions', issueNote: '全形引號需轉半形' },
  { id: 25, original: '“行銷研究所報告名”', corrected: '"行銷研究所報名"', matchType: 'phrase', cluster: 'admissions', issueNote: '「報告名」應為「報名」；全形引號需轉半形' },
  { id: 26, original: '“行銷研究所訪談”', corrected: '"行銷研究所面試"', matchType: 'phrase', cluster: 'admissions', issueNote: '考生通常搜尋「面試」或「口試」；全形引號需轉半形' },
  { id: 27, original: '“逢甲全球行銷招生”', corrected: '"逢甲全球行銷招生"', matchType: 'phrase', cluster: 'admissions', issueNote: '全形引號需轉半形' },
  { id: 28, original: '"逢甲行銷研究所甄讀"', corrected: '"逢甲行銷研究所甄試"', matchType: 'phrase', cluster: 'admissions', issueNote: '「甄讀」應為「甄試」' },
  { id: 29, original: '“逢甲行銷碩士班報名”', corrected: '"逢甲行銷碩士班報名"', matchType: 'phrase', cluster: 'admissions', issueNote: '全形引號需轉半形' },
  { id: 30, original: '“逢甲全球行銷招生簡章”', corrected: '"逢甲全球行銷招生簡章"', matchType: 'phrase', cluster: 'admissions', issueNote: '全形引號需轉半形' },

  // 31-40 Curriculum & Practice
  { id: 31, original: '“逢甲全球行銷課程”', corrected: '"逢甲全球行銷課程"', matchType: 'phrase', cluster: 'curriculum', issueNote: '全形引號需轉半形' },
  { id: 32, original: '“逢甲行銷研究所課程”', corrected: '"逢甲行銷研究所課程"', matchType: 'phrase', cluster: 'curriculum', issueNote: '全形引號需轉半形' },
  { id: 33, original: '“逢甲行銷研究所師資”', corrected: '"逢甲行銷研究所師資"', matchType: 'phrase', cluster: 'curriculum', issueNote: '全形引號需轉半形' },
  { id: 34, original: '“逢甲全球行銷課程配當”', corrected: '"逢甲全球行銷課程配當"', matchType: 'phrase', cluster: 'curriculum', issueNote: '全形引號需轉半形' },
  { id: 35, original: '“行銷研究所課程”', corrected: '"行銷研究所課程"', matchType: 'phrase', cluster: 'curriculum', issueNote: '全形引號需轉半形' },
  { id: 36, original: '“行銷碩士班課程規劃”', corrected: '"行銷碩士班課程規劃"', matchType: 'phrase', cluster: 'curriculum', issueNote: '全形引號需轉半形' },
  { id: 37, original: '“行銷研究所品牌管理課程”', corrected: '"行銷研究所品牌管理課程"', matchType: 'phrase', cluster: 'curriculum', issueNote: '全形引號需轉半形' },
  { id: 38, original: '“行銷研究所企業參閱”', corrected: '"行銷研究所企業參訪"', matchType: 'phrase', cluster: 'curriculum', issueNote: '「企業參閱」應為「企業參訪」；全形引號需轉半形' },
  { id: 39, original: '“逢甲全球行銷企業參訪”', corrected: '"逢甲全球行銷企業參訪"', matchType: 'phrase', cluster: 'curriculum', issueNote: '全形引號需轉半形' },
  { id: 40, original: '“逢甲全球行銷論文”', corrected: '"逢甲全球行銷論文"', matchType: 'phrase', cluster: 'curriculum', issueNote: '全形引號需轉半形' },

  // 41-50 Dual Degree
  { id: 41, original: '"逢甲全球行銷國際聯"', corrected: '"逢甲全球行銷國際雙聯"', matchType: 'phrase', cluster: 'dual_degree', issueNote: '「國際聯」漏字，建議補為「國際雙聯」' },
  { id: 42, original: '"逢甲行銷碩士雙聯"', corrected: '"逢甲行銷碩士雙聯"', matchType: 'phrase', cluster: 'dual_degree' },
  { id: 43, original: '"逢甲行銷英國雙連"', corrected: '"逢甲行銷英國雙聯"', matchType: 'phrase', cluster: 'dual_degree', issueNote: '「雙連」應為「雙聯」' },
  { id: 44, original: '"逢甲艾塞克斯大學雙聯"', corrected: '"逢甲艾塞克斯大學雙聯"', matchType: 'phrase', cluster: 'dual_degree' },
  { id: 45, original: '"逢甲 Essex 雙聯"', corrected: '"逢甲 Essex 雙聯"', matchType: 'phrase', cluster: 'dual_degree' },
  { id: 46, original: '"逢甲行銷 1+1 雙聯"', corrected: '"逢甲行銷 1+1 雙聯"', matchType: 'phrase', cluster: 'dual_degree' },
  { id: 47, original: '“全球行銷碩士雙聯”', corrected: '"全球行銷碩士雙聯"', matchType: 'phrase', cluster: 'dual_degree', issueNote: '全形引號需轉半形' },
  { id: 48, original: '“行銷研究所雙聯學位”', corrected: '"行銷研究所雙聯學位"', matchType: 'phrase', cluster: 'dual_degree', issueNote: '全形引號需轉半形' },
  { id: 49, original: '"行銷碩士班英國雙連"', corrected: '"行銷碩士班英國雙聯"', matchType: 'phrase', cluster: 'dual_degree', issueNote: '「雙連」應為「雙聯」' },
  { id: 50, original: '“行銷研究所國際聯聯”', corrected: '"行銷研究所國際雙聯"', matchType: 'phrase', cluster: 'dual_degree', issueNote: '「國際聯聯」應為「國際雙聯」；全形引號需轉半形' },
];

export const HEADLINE_STRATEGY_SUMMARY = [
  {
    category: 'brand_identity',
    label: '品牌識別與學程定位（標題 1–3）',
    rationale:
      '在回應式搜尋廣告（RSA）系統隨機組合時，必須確保有固定數量的標題能直接點出完整校名與學程名稱，立即回應搜尋「逢甲」或「行銷研究所」的使用者，建立官方權威性與第一眼信任感。',
  },
  {
    category: 'geo_positioning',
    label: '地區優勢與招生切入（標題 4–5）',
    rationale:
      '分別針對「碩士班招生」與「台中行銷研究所選擇」撰寫標題，精準扣合「地區＋類別」關鍵字群，吸引中部在地及跨區比較校系的考生點擊。',
  },
  {
    category: 'curriculum_faculty',
    label: '課程架構與師資信任（標題 6–8、14）',
    rationale:
      '採用動詞引導（「探索」、「查看」、「比較」）搭配具體查詢標的（碩士課程、修課規劃、師資與課程特色），直接回答考生評估研究所時最核心的教學品質問題。',
  },
  {
    category: 'practice_dual',
    label: '國際雙聯與實務差異化（標題 9–11、13）',
    rationale:
      '將「國際雙聯資訊」、「課堂外企業參訪」、「文創產業探索」及「論文寫作經驗」拆分為獨立標題，最大化 RSA 系統的多樣性評級（Ad Strength），並凸顯與傳統理論導向研究所的差異。',
  },
  {
    category: 'admissions_cta',
    label: '明確招生行動呼籲（標題 12、15）',
    rationale:
      '透過「查看碩士班甄試資訊」與「前往全球行銷碩士班官網」提供低門檻、高明確度的行動指引（CTA），促使處於考慮或決策期的考生完成點擊跳轉。',
  },
];

export const HEADLINES: HeadlineItem[] = [
  {
    id: 1,
    original: '逢甲大學全球行銷碩士班',
    corrected: '逢甲大學全球行銷碩士班',
    category: 'brand_identity',
    categoryLabel: '品牌與學程定位',
    rationale: '完整呈現校名與學程全銜，作為核心品牌錨點，確保與完全比對字組高度匹配並建立官方信任。',
  },
  {
    id: 2,
    original: '逢甲全球行銷',
    corrected: '逢甲全球行銷',
    category: 'brand_identity',
    categoryLabel: '品牌與學程定位',
    rationale: '精簡版品牌核心詞（12 半形字），適合在手機版窄版搜尋結果中與較長的功能型標題自由搭配而不被截斷。',
  },
  {
    id: 3,
    original: '逢甲行銷研究所資訊',
    corrected: '逢甲行銷研究所資訊',
    category: 'brand_identity',
    categoryLabel: '品牌與學程定位',
    rationale: '承接搜尋「逢甲行銷研究所」的一般性查詢，以「資訊」作為中性、低壓力的點擊入口。',
  },
  {
    id: 4,
    original: '全球行銷碩士班招生',
    corrected: '全球行銷碩士班招生',
    category: 'geo_positioning',
    categoryLabel: '招生與地區定位',
    rationale: '直接鎖定具明確報考意圖的關鍵字群（「招生」），在標題階段即過濾非目標受眾，提升點擊精準度。',
  },
  {
    id: 5,
    original: '台中行銷研究所選擇',
    corrected: '台中行銷研究所選擇',
    category: 'geo_positioning',
    categoryLabel: '招生與地區定位',
    rationale: '緊扣中部／台中地域型關鍵字，讓正在評估中部商管研究所的在地考生快速產生地域連結。',
  },
  {
    id: 6,
    original: '探索全球行銷碩士課程',
    corrected: '探索全球行銷碩士課程',
    category: 'curriculum_faculty',
    categoryLabel: '課程與師資',
    rationale: '以「探索」作為正向行動動詞，吸引對國際與全球視野感興趣、正處於比較課程內容階段的申請者。',
  },
  {
    id: 7,
    original: '查看碩士班修課程規劃',
    corrected: '查看碩士班修課規劃',
    category: 'curriculum_faculty',
    categoryLabel: '課程與師資',
    rationale: '對應考生查詢「課程配當」、「課程規劃」的實際搜尋字詞，語氣客觀務實，符合官網著陸頁資訊結構。',
    issueNote: '「修課程規劃」建議精簡順讀為「修課規劃」',
  },
  {
    id: 8,
    original: '認證逢甲行銷師資',
    corrected: '認識逢甲行銷師資陣容',
    category: 'curriculum_faculty',
    categoryLabel: '課程與師資',
    rationale: '師資是研究生選擇指導教授與學門深度的關鍵指標，將「師資」獨立成標題可提升學研取向考生的點擊意願。',
    issueNote: '「認證」疑為「認識」筆誤',
  },
  {
    id: 9,
    original: '了解國際雙聯資訊',
    corrected: '了解國際雙聯學位資訊',
    category: 'practice_dual',
    categoryLabel: '實務與雙聯特色',
    rationale: '精煉傳達本系最具代表性的差異化亮點（與英國 Essex 大學 1+1 雙聯），有效吸引具出國進修想法的優秀考生。',
    issueNote: '建議補上「學位」二字（20/30 半形字），語意更完整',
  },
  {
    id: 10,
    original: '看見課堂外的企事業參訪',
    corrected: '看見課堂外的企業參訪',
    category: 'practice_dual',
    categoryLabel: '實務與雙聯特色',
    rationale: '打破研究所僅重紙本理論的刻板印象，以「課堂外參訪」具象化實作學習體驗，對應實務型受眾需求。',
    issueNote: '「企事業參訪」為贅字，台灣慣用語為「企業參訪」',
  },
  {
    id: 11,
    original: '從課程探索文創產業',
    corrected: '從課程探索文創產業',
    category: 'practice_dual',
    categoryLabel: '實務與雙聯特色',
    rationale: '點出具體產業領域（文創產業），增加 RSA 文案角度的多元性，吸引對文化創意行銷有熱忱的跨領域學生。',
  },
  {
    id: 12,
    original: '查看碩士班甄讀資訊',
    corrected: '查看碩士班甄試資訊',
    category: 'admissions_cta',
    categoryLabel: '招生行動呼籲',
    rationale: '鎖定推甄生核心痛點，以明確的動作指示引導瀏覽招生公告與審查重點。',
    issueNote: '「甄讀」應修正為台灣研究所標準用語「甄試」',
  },
  {
    id: 13,
    original: '學習論文寫作經驗',
    corrected: '學習論文寫作與研究經驗',
    category: 'practice_dual',
    categoryLabel: '實務與雙聯特色',
    rationale: '緩解準研究生對於「碩士論文難產」的焦慮，對應官網學長姐研究歷程與論文專題資源。',
    issueNote: '原句合規（16/30 半形字），亦可微調增加研究脈絡',
  },
  {
    id: 14,
    original: '比較行銷碩士課程特色',
    corrected: '比較行銷碩士課程特色',
    category: 'curriculum_faculty',
    categoryLabel: '課程與師資',
    rationale: '直接切入「比較」心態，適合放在第 2 或第 3 標題位置，強化選校決策期的說服力。',
  },
  {
    id: 15,
    original: '前往全球行銷碩士班官網',
    corrected: '前往全球行銷碩士班官網',
    category: 'admissions_cta',
    categoryLabel: '招生行動呼籲',
    rationale: '作為明確的結尾行動呼籲（Call to Action），告知使用者點擊後將直接前往官方網站取得一手資訊。',
  },
];

export const DESCRIPTIONS: DescriptionItem[] = [
  {
    id: 1,
    original: '確認逢甲大學全球行銷碩士班，查看課程特色、修課指導與教師資訊',
    corrected: '認識逢甲大學全球行銷碩士班，查看課程特色、修課規劃與教師資訊',
    angle: '品牌總覽 × 教學核心資訊',
    structureFormula: '品牌錨點（逢甲大學全球行銷碩士班）＋ 具體行動（查看）＋ 三大核心資訊模組（課程／修課／教師）',
    rationale:
      '第一則說明定位為「全盤介紹型」基礎說明，確保無論 Google 演算法挑選哪組標題搭配，此說明都能在 90 半形字上限內完整概括碩士班的基本輪廓，並涵蓋「課程」、「修課」、「教師」等高頻搜尋需求，有效承接品牌與課程字群流量。',
    issueNote: '「確認」與「修課指導」建議潤飾為「認識」與「修課規劃」（修正後 60/90 半形字）',
  },
  {
    id: 2,
    original: '正在準備行銷研究所甄讀？瀏覽碩士班招生資訊，了解甄讀與報告名相關公告',
    corrected: '正在準備行銷研究所甄試？瀏覽碩士班招生資訊，了解甄試與報名相關公告',
    angle: '痛點提問 × 招生報名轉換',
    structureFormula: '情境問句鉤子（正在準備…？）＋ 指引動作（瀏覽招生資訊）＋ 關鍵決策點（甄試與報名公告）',
    rationale:
      '採用「疑問句開場法」直接與處於備考焦慮期的考生對話，提升閱讀停留率；後半段緊扣「招生資訊」、「甄試」、「報名公告」等關鍵字，讓高意圖考生明確知道點擊廣告即可找到簡章與時程，有助於提升著陸頁轉換率。',
    issueNote: '「甄讀」→「甄試」、「報告名」→「報名」（修正後 66/90 半形字）',
  },
  {
    id: 3,
    original: '從企業參訪到文創產業案例，看看全球行銷菁英班有哪些課堂內外的學習活動',
    corrected: '從企業參訪到文創產業案例，看看全球行銷碩士班有哪些課堂內外的學習活動',
    angle: '實務體驗 × 差異化教學場景',
    structureFormula: '具體場景對比（從企業參訪到文創案例）＋ 邀請探索（看看有哪些…）＋ 價值延伸（課堂內外學習活動）',
    rationale:
      '針對重視實務應用與產業連結的目標客群，刻意避開空泛的形容詞（如「最優質」、「最頂尖」），改以「企業參訪」、「文創產業案例」兩個具體名詞建立畫面感，使廣告在眾多傳統商管研究所競品中脫穎而出。',
    issueNote: '「菁英班」建議與學程正式名稱「碩士班」統一，避免搜尋者混淆（修正後 70/90 半形字）',
  },
  {
    id: 4,
    original: '想了解國際雙聯或碩士生的研究經驗？前往官網查看雙聯資訊與論文寫作專著',
    corrected: '想了解國際雙聯或碩士生的研究經驗？前往官網查看雙聯資訊與論文寫作專區',
    angle: '國際雙聯 × 研究深度雙主軸',
    structureFormula: '雙重需求提問（國際雙聯 OR 研究經驗？）＋ 明確 CTA（前往官網查看）＋ 對應資源（雙聯與論文專區）',
    rationale:
      '第四則說明刻意將「國際雙聯」與「論文研究經驗」兩大進階評估指標整合於同一段敘述，透過問句切入同時照顧想出國拿雙學位的學生，以及關心碩士研究訓練的學生，並以「前往官網查看」作為清晰的最終行動呼籲。',
    issueNote: '「論文寫作專著」建議依網站實際頁面改為「論文寫作專區」（修正後 70/90 半形字）',
  },
];
