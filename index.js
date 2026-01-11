#!/usr/bin/env node

/**
 * SEO Writer CLI - 메인 진입점
 */

require('dotenv').config();
const readline = require('readline');
const input = require('./input');
const intent = require('./intent');
const keywords = require('./keywords');
const structure = require('./structure');
const seoRules = require('./seoRules');
const formatter = require('./formatter');
const api = require('./api');

/**
 * 메인 실행 함수
 */
async function main() {
  try {
    // readline 인터페이스 생성
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    // 입력 파싱
    let topic;
    try {
      topic = await input.parseInput(process.argv, rl);
    } catch (error) {
      console.error('❌ 오류:', error.message);
      rl.close();
      process.exit(1);
    }

    // 입력이 비어있는 경우
    if (!topic || topic.trim() === '') {
      console.error('❌ 주제를 입력해주세요.');
      rl.close();
      process.exit(1);
    }

    topic = topic.trim();
    rl.close();

    // API 사용 가능 여부 확인
    const usingAI = api.isAvailable();
    if (usingAI) {
      console.log('✨ OpenAI API를 사용하여 분석 중...\n');
    } else {
      console.log('📝 규칙 기반 모드로 분석 중...\n');
    }

    // 1. 검색 의도 분석
    const intentResult = await intent.analyzeIntent(topic);

    // 2. 키워드 전략 생성
    const keywordStrategy = await keywords.generateKeywordStrategy(topic, intentResult.type);

    // 3. 글 구조 생성
    const structureResult = await structure.generateStructure(topic, intentResult);

    // 4. SEO 전략 생성
    const seoStrategy = seoRules.getSEOStrategy(intentResult);

    // 5. 결과 통합
    const analysisResult = {
      topic,
      intent: intentResult,
      keywords: keywordStrategy,
      structure: structureResult,
      seo: seoStrategy
    };

    // 6. 결과 출력
    formatter.formatOutput(topic, analysisResult);

  } catch (error) {
    console.error('❌ 예상치 못한 오류가 발생했습니다:', error.message);
    if (process.env.DEBUG) {
      console.error(error.stack);
    }
    process.exit(1);
  }
}

// 스크립트가 직접 실행된 경우에만 main 함수 실행
if (require.main === module) {
  main();
}

module.exports = { main };
