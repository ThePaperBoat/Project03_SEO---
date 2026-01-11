/**
 * SEO 규칙 엔진 모듈
 */

/**
 * 네이버 SEO 최적화 팁
 * @param {object} intent - 검색 의도 분석 결과
 * @returns {object} - 네이버 최적화 가이드
 */
function getNaverSEO(intent) {
  return {
    platform: '네이버',
    tips: [
      '캡처 이미지 3~5장 포함',
      '단계별 번호 사용',
      '\'직접 해봄\' 표현 사용',
      '2000자 이상 권장',
      '표나 리스트 활용',
      '링크 2~3개 삽입',
      '댓글 유도 질문 포함'
    ],
    structure: {
      recommendedLength: '2000자 이상',
      imageCount: '3~5장',
      listStyle: '번호 있는 리스트 권장',
      authenticity: '개인 경험이나 검증된 정보 강조'
    }
  };
}

/**
 * 구글 SEO 최적화 팁
 * @param {object} intent - 검색 의도 분석 결과
 * @returns {object} - 구글 최적화 가이드
 */
function getGoogleSEO(intent) {
  return {
    platform: '구글',
    tips: [
      '2000자 이상',
      'How-to 구조',
      'FAQ 문단 포함',
      '외부 링크 3~5개',
      '메타 설명 최적화',
      '구조화된 데이터 사용',
      '모바일 최적화'
    ],
    structure: {
      recommendedLength: '2000자 이상',
      schema: 'FAQ 스키마 마크업 권장',
      internalLinks: '관련 글 링크 3~5개',
      externalLinks: '신뢰할 수 있는 외부 링크 포함'
    }
  };
}

/**
 * 통합 SEO 전략
 * @param {object} intent - 검색 의도 분석 결과
 * @returns {object} - 통합 SEO 가이드
 */
function getSEOStrategy(intent) {
  return {
    naver: getNaverSEO(intent),
    google: getGoogleSEO(intent),
    common: {
      keywordDensity: '2-3% 권장 (과도하지 않게)',
      readability: '짧은 문장, 명확한 단락 구분',
      headings: 'H2, H3 구조화된 제목 사용',
      meta: '제목 30자 내외, 설명 120자 내외'
    }
  };
}

module.exports = {
  getNaverSEO,
  getGoogleSEO,
  getSEOStrategy
};
