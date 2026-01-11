/**
 * 글 구조 생성 모듈
 */

const api = require('./api');

/**
 * 제목 생성
 * @param {string} topic - 사용자 입력 주제
 * @param {object} intent - 검색 의도 분석 결과
 * @returns {string[]} - 추천 제목 배열
 */
function generateTitles(topic, intent) {
  const titles = [];
  
  switch (intent.type) {
    case '문제 해결형':
      // '방법' 키워드가 이미 포함되어 있는지 확인
      const hasMethod = topic.includes('방법');
      const topicBase = hasMethod ? topic.replace(/\s*방법\s*$/, '').trim() : topic;
      titles.push(`${topicBase} 방법｜5분 안에 완전 해결하는 법`);
      titles.push(`${topicBase} (안될 때 해결 포함)`);
      titles.push(`${topicBase} 방법 완벽 가이드`);
      break;
      
    case '비교형':
      titles.push(`${topic} 비교｜2024년 최고 추천`);
      titles.push(`${topic} 어떤 게 좋을까?`);
      titles.push(`${topic} 완전 정리`);
      break;
      
    case '구매형':
      titles.push(`${topic} 가격｜최저가 구매 방법`);
      titles.push(`${topic} 후기 및 구매 가이드`);
      titles.push(`${topic} 어디서 살까?`);
      break;
      
    case '정보형':
      titles.push(`${topic}란? 완벽 정리`);
      titles.push(`${topic} 뜻과 사용법`);
      titles.push(`${topic} 완전 가이드`);
      break;
  }
  
  return titles;
}

/**
 * 서론 구조 생성
 * @param {object} intent - 검색 의도 분석 결과
 * @returns {object} - 서론 가이드
 */
function generateIntroduction(intent) {
  switch (intent.type) {
    case '문제 해결형':
      return {
        steps: [
          '사용자의 불편 상황 제시',
          '지금 해결 가능하다는 메시지',
          '글에서 얻게 될 결과 제시'
        ],
        example: `${intent.type} 키워드이므로 사용자가 겪고 있는 문제 상황을 먼저 공감하고, 이 글을 통해 해결할 수 있다는 확신을 주세요.`
      };
      
    case '비교형':
      return {
        steps: [
          '비교할 대상 소개',
          '비교의 필요성 제시',
          '이 글이 제공할 가치 제시'
        ],
        example: `${intent.type} 키워드이므로 어떤 항목들을 비교할 것인지 먼저 소개하고, 이 글이 도움이 될 것임을 알려주세요.`
      };
      
    case '구매형':
      return {
        steps: [
          '제품/서비스에 대한 관심 유발',
          '구매 시 고려사항 제시',
          '이 글이 제공할 구매 정보 제시'
        ],
        example: `${intent.type} 키워드이므로 구매를 고려하는 이유를 간단히 제시하고, 이 글이 구매에 도움이 될 것임을 알려주세요.`
      };
      
    case '정보형':
      return {
        steps: [
          '주제의 중요성 또는 관심도 제시',
          '이 글에서 다룰 내용 소개',
          '읽고 나면 얻게 될 지식 제시'
        ],
        example: `${intent.type} 키워드이므로 주제의 배경과 중요성을 소개하고, 이 글이 제공할 정보를 간단히 요약하세요.`
      };
      
    default:
      return {
        steps: [
          '주제 소개',
          '글의 가치 제시',
          '예상 결과 제시'
        ],
        example: '일반적인 서론 구조를 따르세요.'
      };
  }
}

/**
 * 소제목(H2) 구조 생성
 * @param {string} topic - 사용자 입력 주제
 * @param {object} intent - 검색 의도 분석 결과
 * @returns {string[]} - H2 제목 배열
 */
function generateHeadings(topic, intent) {
  const headings = [];
  
  switch (intent.type) {
    case '문제 해결형':
      // 주제에서 '방법' 키워드 제거하여 핵심 주제 추출
      const coreTopic = topic.replace(/\s*방법\s*$/, '').trim();
      headings.push(`${coreTopic || topic} 전에 꼭 알아야 할 점`);
      headings.push(`${coreTopic || topic} 방법 (모바일)`);
      headings.push(`${coreTopic || topic} 방법 (PC)`);
      headings.push(`${coreTopic || topic}가 안될 때 해결 방법`);
      headings.push(`${coreTopic || topic} 후 데이터는 어떻게 되나?`);
      headings.push('관련 FAQ');
      break;
      
    case '비교형':
      headings.push('비교 항목 개요');
      headings.push('항목별 상세 비교');
      headings.push('각 항목의 장단점');
      headings.push('상황별 추천');
      headings.push('종합 평가');
      break;
      
    case '구매형':
      headings.push('제품/서비스 개요');
      headings.push('가격 정보');
      headings.push('구매처 추천');
      headings.push('구매 시 주의사항');
      headings.push('후기 및 평가');
      break;
      
    case '정보형':
      headings.push(`${topic}란?`);
      headings.push('주요 특징');
      headings.push('사용 방법');
      headings.push('활용 사례');
      headings.push('자주 묻는 질문');
      break;
  }
  
  return headings;
}

/**
 * 규칙 기반 글 구조 생성 (Fallback)
 * @param {string} topic - 사용자 입력 주제
 * @param {object} intent - 검색 의도 분석 결과
 * @returns {object} - 전체 글 구조
 */
function generateStructureRuleBased(topic, intent) {
  return {
    titles: generateTitles(topic, intent),
    introduction: generateIntroduction(intent),
    headings: generateHeadings(topic, intent)
  };
}

/**
 * OpenAI API를 사용한 글 구조 생성
 * @param {string} topic - 사용자 입력 주제
 * @param {object} intent - 검색 의도 분석 결과
 * @returns {Promise<object>} - 전체 글 구조
 */
async function generateStructureWithAI(topic, intent) {
  const systemPrompt = `당신은 SEO 콘텐츠 전문가입니다. 블로그 주제와 검색 의도를 분석하여 SEO 최적화된 글 구조를 설계합니다.

다음 JSON 형식으로 응답하세요:
{
  "titles": ["추천 제목 1", "추천 제목 2", "추천 제목 3"],
  "introduction": {
    "steps": ["서론 단계 1", "서론 단계 2", "서론 단계 3"],
    "example": "서론 작성 예시나 팁"
  },
  "headings": ["H2 제목 1", "H2 제목 2", "H2 제목 3", "..."]
}

중요:
- 제목은 3개 제시
- 제목은 검색자 관심을 끌고 클릭 유도
- H2 소제목은 5-7개 정도
- 실제로 작성 가능한 실용적인 구조 제시`;

  const userPrompt = `주제: "${topic}"
검색 의도: ${intent.type}
검색 의도 설명: ${intent.description}
제목 공식: ${intent.titleFormula}

위 정보를 바탕으로 SEO 최적화된 글 구조를 설계해주세요.`;

  try {
    const result = await api.generateJSON(systemPrompt, userPrompt, {
      temperature: 0.7,
      max_tokens: 1500
    });
    
    // 응답 구조 검증 및 보완
    if (!result.titles || !Array.isArray(result.titles) || result.titles.length === 0) {
      result.titles = generateTitles(topic, intent);
    }
    if (!result.introduction || !result.introduction.steps) {
      result.introduction = generateIntroduction(intent);
    }
    if (!result.headings || !Array.isArray(result.headings) || result.headings.length === 0) {
      result.headings = generateHeadings(topic, intent);
    }
    
    return result;
  } catch (error) {
    console.warn('⚠️  AI 구조 생성 실패, 규칙 기반 사용:', error.message);
    return generateStructureRuleBased(topic, intent);
  }
}

/**
 * 전체 글 구조 생성 (AI 우선, 실패 시 규칙 기반)
 * @param {string} topic - 사용자 입력 주제
 * @param {object} intent - 검색 의도 분석 결과
 * @returns {Promise<object>|object} - 전체 글 구조
 */
async function generateStructure(topic, intent) {
  if (api.isAvailable()) {
    return await generateStructureWithAI(topic, intent);
  }
  return generateStructureRuleBased(topic, intent);
}

module.exports = {
  generateTitles,
  generateIntroduction,
  generateHeadings,
  generateStructure,
  generateStructureRuleBased
};
