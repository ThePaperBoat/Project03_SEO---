/**
 * OpenAI API 클라이언트 모듈
 */

require('dotenv').config();
const OpenAI = require('openai').default;

let openaiClient = null;

/**
 * OpenAI 클라이언트 초기화
 * @returns {object|null} - OpenAI 클라이언트 인스턴스 또는 null
 */
function initializeClient() {
  if (openaiClient) {
    return openaiClient;
  }

  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey || apiKey === 'your_api_key_here') {
    console.warn('⚠️  OpenAI API 키가 설정되지 않았습니다. 규칙 기반 모드를 사용합니다.');
    return null;
  }

  try {
    openaiClient = new OpenAI({
      apiKey: apiKey
    });
    return openaiClient;
  } catch (error) {
    console.warn('⚠️  OpenAI 클라이언트 초기화 실패:', error.message);
    return null;
  }
}

/**
 * OpenAI API를 사용하여 텍스트 생성
 * @param {string} systemPrompt - 시스템 프롬프트
 * @param {string} userPrompt - 사용자 프롬프트
 * @param {object} options - 추가 옵션
 * @returns {Promise<string>} - 생성된 텍스트
 */
async function generateText(systemPrompt, userPrompt, options = {}) {
  const client = initializeClient();
  
  if (!client) {
    throw new Error('OpenAI API가 사용 불가능합니다.');
  }

  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  
  try {
    const response = await client.chat.completions.create({
      model: model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: options.temperature || 0.7,
      max_tokens: options.max_tokens || 1000,
      ...options
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('OpenAI API 오류:', error.message);
    throw error;
  }
}

/**
 * JSON 형식으로 응답 생성
 * @param {string} systemPrompt - 시스템 프롬프트
 * @param {string} userPrompt - 사용자 프롬프트
 * @param {object} options - 추가 옵션
 * @returns {Promise<object>} - 파싱된 JSON 객체
 */
async function generateJSON(systemPrompt, userPrompt, options = {}) {
  const jsonOptions = {
    ...options,
    response_format: { type: 'json_object' }
  };

  const response = await generateText(
    systemPrompt + '\n\n중요: 반드시 유효한 JSON 형식으로만 응답하세요.',
    userPrompt,
    jsonOptions
  );

  try {
    return JSON.parse(response);
  } catch (error) {
    console.error('JSON 파싱 오류:', error.message);
    throw new Error('API 응답을 JSON으로 파싱할 수 없습니다.');
  }
}

/**
 * API 사용 가능 여부 확인
 * @returns {boolean} - API 사용 가능 여부
 */
function isAvailable() {
  return initializeClient() !== null;
}

module.exports = {
  initializeClient,
  generateText,
  generateJSON,
  isAvailable
};
