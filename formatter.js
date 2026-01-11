/**
 * 콘솔 출력 포맷터 모듈
 */

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

/**
 * 섹션 제목 출력
 * @param {string} title - 섹션 제목
 */
function printSectionTitle(title) {
  console.log('\n' + colors.bright + colors.cyan + `[${title}]` + colors.reset);
}

/**
 * 검색 의도 분석 결과 출력
 * @param {object} intent - 검색 의도 분석 결과
 */
function formatIntent(intent) {
  printSectionTitle('검색 의도');
  console.log(intent.description);
  console.log(colors.dim + `사용자는 '${intent.userNeeds.join(', ')}'을 원합니다.` + colors.reset);
}

/**
 * 제목 구조 출력
 * @param {string[]} titles - 추천 제목 배열
 * @param {object} intent - 검색 의도 분석 결과
 */
function formatTitles(titles, intent) {
  printSectionTitle('SEO 최적 제목 구조');
  console.log(colors.dim + `[추천 제목 공식]` + colors.reset);
  console.log(intent.titleFormula);
  console.log(colors.dim + `\n예시:` + colors.reset);
  titles.forEach((title, index) => {
    console.log(`  ${index + 1}. ${title}`);
  });
}

/**
 * 서론 구조 출력
 * @param {object} introduction - 서론 가이드
 */
function formatIntroduction(introduction) {
  printSectionTitle('서론 구조');
  console.log(colors.dim + `[서론 가이드]` + colors.reset);
  introduction.steps.forEach((step, index) => {
    console.log(`  ${index + 1}. ${step}`);
  });
  if (introduction.example) {
    console.log(colors.dim + `\n💡 ${introduction.example}` + colors.reset);
  }
}

/**
 * 소제목 구조 출력
 * @param {string[]} headings - H2 제목 배열
 */
function formatHeadings(headings) {
  printSectionTitle('소제목(H2/H3) 구조');
  console.log(colors.dim + `[권장 글 구조]` + colors.reset);
  headings.forEach((heading, index) => {
    console.log(`H2. ${heading}`);
  });
}

/**
 * 키워드 전략 출력
 * @param {object} keywordStrategy - 키워드 배치 전략
 */
function formatKeywords(keywordStrategy) {
  printSectionTitle('키워드 배치 전략');
  console.log(colors.dim + `[SEO 키워드 전략]` + colors.reset);
  
  console.log(colors.bright + '\n메인 키워드:' + colors.reset);
  keywordStrategy.mainKeywords.forEach(keyword => {
    console.log(`  - ${keyword}`);
  });
  
  console.log(colors.bright + '\n서브 키워드:' + colors.reset);
  keywordStrategy.subKeywords.forEach(keyword => {
    console.log(`  - ${keyword}`);
  });
  
  console.log(colors.bright + '\n배치 위치:' + colors.reset);
  console.log(`  - ${keywordStrategy.placement.title}`);
  console.log(`  - ${keywordStrategy.placement.firstParagraph}`);
  console.log(`  - ${keywordStrategy.placement.headings}`);
}

/**
 * SEO 최적화 팁 출력
 * @param {object} seoStrategy - SEO 전략
 */
function formatSEOStrategy(seoStrategy) {
  printSectionTitle('네이버·구글 상위 노출 팁');
  
  console.log(colors.dim + `[플랫폼 최적화 팁]` + colors.reset);
  
  console.log(colors.bright + `\n${seoStrategy.naver.platform}:` + colors.reset);
  seoStrategy.naver.tips.forEach(tip => {
    console.log(`  - ${tip}`);
  });
  
  console.log(colors.bright + `\n${seoStrategy.google.platform}:` + colors.reset);
  seoStrategy.google.tips.forEach(tip => {
    console.log(`  - ${tip}`);
  });
}

/**
 * 전체 결과 출력
 * @param {string} topic - 사용자 입력 주제
 * @param {object} analysisResult - 전체 분석 결과
 */
function formatOutput(topic, analysisResult) {
  console.log(colors.bright + colors.magenta + '\n═══════════════════════════════════════' + colors.reset);
  console.log(colors.bright + colors.magenta + `  SEO 콘텐츠 구조 분석 결과` + colors.reset);
  console.log(colors.bright + colors.magenta + `  주제: ${topic}` + colors.reset);
  console.log(colors.bright + colors.magenta + '═══════════════════════════════════════' + colors.reset);
  
  formatIntent(analysisResult.intent);
  formatTitles(analysisResult.structure.titles, analysisResult.intent);
  formatIntroduction(analysisResult.structure.introduction);
  formatHeadings(analysisResult.structure.headings);
  formatKeywords(analysisResult.keywords);
  formatSEOStrategy(analysisResult.seo);
  
  console.log('\n' + colors.green + '✅ 분석 완료! 위의 구조를 참고하여 글을 작성하세요.' + colors.reset + '\n');
}

module.exports = {
  formatOutput,
  formatIntent,
  formatTitles,
  formatIntroduction,
  formatHeadings,
  formatKeywords,
  formatSEOStrategy
};
