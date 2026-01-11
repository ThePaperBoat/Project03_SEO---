/**
 * 검색 의도 분석 모듈
 */

const api = require('./api');

/**
 * 규칙 기반 검색 의도 분류 (Fallback)
 * @param {string} topic - 사용자 입력 주제
 * @returns {object} - 검색 의도 분석 결과
 */
function analyzeIntentRuleBased(topic) {
  const problemSolvingKeywords = ['탈퇴', '삭제', '오류', '방법', '해결', '안됨', '안됐어', '안되나', '어떻게', '해결법'];
  const comparisonKeywords = ['vs', '추천', '순위', '비교', '차이', '어느', '어떤'];
  const informationKeywords = ['뜻', '의미', '사용법', '이란', '정의', '개념', '종류'];
  const purchaseKeywords = ['가격', '후기', '최저가', '구매', '주문', '구매처', '할인'];

  const topicLower = topic.toLowerCase();
  
  // 문제 해결형
  if (problemSolvingKeywords.some(keyword => topic.includes(keyword))) {
    return {
      type: '문제 해결형',
      description: '이 키워드는 \'문제 해결형\' 검색입니다.',
      userNeeds: ['방법', '순서', '실패 시 대안'],
      titleFormula: '{문제} + {해결} + {불안 해소}',
      structureFocus: '단계별 해결 과정'
    };
  }
  
  // 비교형
  if (comparisonKeywords.some(keyword => topicLower.includes(keyword))) {
    return {
      type: '비교형',
      description: '이 키워드는 \'비교형\' 검색입니다.',
      userNeeds: ['장단점', '가격 비교', '추천 순위'],
      titleFormula: '{항목A} vs {항목B} + {결론}',
      structureFocus: '비교표와 추천'
    };
  }
  
  // 구매형
  if (purchaseKeywords.some(keyword => topic.includes(keyword))) {
    return {
      type: '구매형',
      description: '이 키워드는 \'구매형\' 검색입니다.',
      userNeeds: ['가격', '구매처', '할인 정보', '후기'],
      titleFormula: '{제품명} + {구매 정보} + {혜택}',
      structureFocus: '가격 정보와 구매 링크'
    };
  }
  
  // 정보형 (기본값)
  return {
    type: '정보형',
    description: '이 키워드는 \'정보형\' 검색입니다.',
    userNeeds: ['정의', '설명', '사용법', '종류'],
    titleFormula: '{주제} + {정보 타입} + {핵심 내용}',
    structureFocus: '체계적인 설명과 예시'
  };
}

/**
 * OpenAI API를 사용한 검색 의도 분석
 * @param {string} topic - 사용자 입력 주제
 * @returns {Promise<object>} - 검색 의도 분석 결과
 */
async function analyzeIntentWithAI(topic) {
  const systemPrompt = `당신은 SEO 전문가입니다. 블로그 주제를 분석하여 검색 의도를 정확히 파악하고, 사용자가 원하는 콘텐츠 타입을 판단합니다.

검색 의도 유형:
1. 문제 해결형: 사용자가 문제를 해결하고 싶어함 (예: 탈퇴, 삭제, 오류, 방법)
2. 비교형: 여러 항목을 비교하거나 추천받고 싶어함 (예: vs, 추천, 순위, 비교)
3. 정보형: 특정 주제에 대한 정보를 알고 싶어함 (예: 뜻, 의미, 사용법, 정의)
4. 구매형: 구매 관련 정보를 원함 (예: 가격, 후기, 최저가, 구매처)

다음 JSON 형식으로 응답하세요:
{
  "type": "검색 의도 유형 (문제 해결형/비교형/정보형/구매형)",
  "description": "검색 의도에 대한 간단한 설명",
  "userNeeds": ["사용자가 원하는 것 1", "사용자가 원하는 것 2", "..."],
  "titleFormula": "제목 작성 공식 (예: {문제} + {해결} + {불안 해소})",
  "structureFocus": "글 구조의 핵심 포인트"
}`;

  const userPrompt = `다음 블로그 주제의 검색 의도를 분석해주세요: "${topic}"`;

  try {
    const result = await api.generateJSON(systemPrompt, userPrompt, {
      temperature: 0.3,
      max_tokens: 500
    });
    return result;
  } catch (error) {
    console.warn('⚠️  AI 분석 실패, 규칙 기반 분석 사용:', error.message);
    return analyzeIntentRuleBased(topic);
  }
}

/**
 * 검색 의도 분류 (AI 우선, 실패 시 규칙 기반)
 * @param {string} topic - 사용자 입력 주제
 * @returns {Promise<object>|object} - 검색 의도 분석 결과
 */
async function analyzeIntent(topic) {
  if (api.isAvailable()) {
    return await analyzeIntentWithAI(topic);
  }
  return analyzeIntentRuleBased(topic);
}

module.exports = {
  analyzeIntent,
  analyzeIntentRuleBased
};
