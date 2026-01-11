/**
 * 키워드 타입 분류 및 배치 전략 모듈
 */

const api = require('./api');

/**
 * 메인 키워드 추출
 * @param {string} topic - 사용자 입력 주제
 * @returns {string[]} - 메인 키워드 배열
 */
function extractMainKeywords(topic) {
  // 기본적으로 입력된 주제를 메인 키워드로 사용
  const mainKeywords = [topic];
  
  // 동의어나 변형 형태 추가
  const variations = generateVariations(topic);
  mainKeywords.push(...variations);
  
  return [...new Set(mainKeywords)]; // 중복 제거
}

/**
 * 서브 키워드 생성
 * @param {string} topic - 사용자 입력 주제
 * @param {string} intentType - 검색 의도 타입
 * @returns {string[]} - 서브 키워드 배열
 */
function generateSubKeywords(topic, intentType) {
  const subKeywords = [];
  
  switch (intentType) {
    case '문제 해결형':
      subKeywords.push(`${topic} 안됨`);
      subKeywords.push(`${topic} 방법`);
      subKeywords.push(`${topic} 후`);
      subKeywords.push(`${topic} 실패`);
      break;
      
    case '비교형':
      subKeywords.push(`${topic} 추천`);
      subKeywords.push(`${topic} 순위`);
      subKeywords.push(`${topic} 비교`);
      break;
      
    case '구매형':
      subKeywords.push(`${topic} 가격`);
      subKeywords.push(`${topic} 최저가`);
      subKeywords.push(`${topic} 구매처`);
      break;
      
    case '정보형':
      subKeywords.push(`${topic} 뜻`);
      subKeywords.push(`${topic} 의미`);
      subKeywords.push(`${topic} 사용법`);
      break;
  }
  
  return subKeywords;
}

/**
 * 키워드 변형 생성
 * @param {string} topic - 원본 주제
 * @returns {string[]} - 변형된 키워드
 */
function generateVariations(topic) {
  const variations = [];
  
  // 띄어쓰기 제거 버전
  const noSpace = topic.replace(/\s+/g, '');
  if (noSpace !== topic) {
    variations.push(noSpace);
  }
  
  // 띄어쓰기 추가 버전 (간단한 경우)
  if (!topic.includes(' ')) {
    // 한글 단어 사이에 띄어쓰기 (간단한 휴리스틱)
    // 실제로는 더 복잡한 로직이 필요하지만 MVP에서는 생략
  }
  
  return variations;
}

/**
 * 규칙 기반 키워드 전략 생성 (Fallback)
 * @param {string} topic - 사용자 입력 주제
 * @param {string} intentType - 검색 의도 타입
 * @returns {object} - 키워드 배치 전략
 */
function generateKeywordStrategyRuleBased(topic, intentType) {
  const mainKeywords = extractMainKeywords(topic);
  const subKeywords = generateSubKeywords(topic, intentType);
  
  return {
    mainKeywords,
    subKeywords,
    placement: {
      title: '제목에 메인 키워드 1회',
      firstParagraph: '첫 문단에 메인 키워드 1회',
      headings: '각 H2에 서브 키워드 포함',
      throughout: '본문에 자연스럽게 키워드 배치 (과도하지 않게)'
    }
  };
}

/**
 * OpenAI API를 사용한 키워드 전략 생성
 * @param {string} topic - 사용자 입력 주제
 * @param {string} intentType - 검색 의도 타입
 * @returns {Promise<object>} - 키워드 배치 전략
 */
async function generateKeywordStrategyWithAI(topic, intentType) {
  const systemPrompt = `당신은 SEO 키워드 전문가입니다. 주어진 블로그 주제와 검색 의도를 분석하여 SEO 최적화를 위한 키워드 전략을 수립합니다.

다음 JSON 형식으로 응답하세요:
{
  "mainKeywords": ["메인 키워드 1", "메인 키워드 2", "..."],
  "subKeywords": ["서브 키워드 1", "서브 키워드 2", "..."],
  "placement": {
    "title": "제목 키워드 배치 전략",
    "firstParagraph": "첫 문단 키워드 배치 전략",
    "headings": "소제목 키워드 배치 전략",
    "throughout": "본문 키워드 배치 전략"
  }
}

중요:
- 메인 키워드는 2-3개 이내
- 서브 키워드는 4-6개
- 자연스러운 키워드 배치 전략 제시`;

  const userPrompt = `주제: "${topic}"
검색 의도: ${intentType}

위 주제에 대한 SEO 키워드 전략을 수립해주세요.`;

  try {
    const result = await api.generateJSON(systemPrompt, userPrompt, {
      temperature: 0.5,
      max_tokens: 800
    });
    return result;
  } catch (error) {
    console.warn('⚠️  AI 키워드 전략 생성 실패, 규칙 기반 사용:', error.message);
    return generateKeywordStrategyRuleBased(topic, intentType);
  }
}

/**
 * 키워드 전략 생성 (AI 우선, 실패 시 규칙 기반)
 * @param {string} topic - 사용자 입력 주제
 * @param {string} intentType - 검색 의도 타입
 * @returns {Promise<object>|object} - 키워드 배치 전략
 */
async function generateKeywordStrategy(topic, intentType) {
  if (api.isAvailable()) {
    return await generateKeywordStrategyWithAI(topic, intentType);
  }
  return generateKeywordStrategyRuleBased(topic, intentType);
}

module.exports = {
  extractMainKeywords,
  generateSubKeywords,
  generateKeywordStrategy
};
