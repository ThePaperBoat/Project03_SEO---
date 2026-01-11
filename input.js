/**
 * 사용자 입력 파싱 모듈
 */

/**
 * 명령줄 인자에서 주제 추출
 * @param {string[]} args - process.argv 배열
 * @returns {string|null} - 추출된 주제 또는 null
 */
function parseFromArgs(args) {
  // node index.js "텔레그램 탈퇴" 형태
  if (args.length >= 3) {
    return args[2];
  }
  return null;
}

/**
 * readline을 사용하여 인터랙티브 입력 받기
 * @param {object} rl - readline 인터페이스
 * @returns {Promise<string>} - 사용자가 입력한 주제
 */
function getInputFromPrompt(rl) {
  return new Promise((resolve) => {
    rl.question('> 블로그 제목 또는 주제: ', (answer) => {
      resolve(answer.trim());
    });
  });
}

/**
 * 입력 파서 메인 함수
 * @param {string[]} args - process.argv
 * @param {object} rl - readline 인터페이스 (옵션)
 * @returns {Promise<string>} - 파싱된 주제
 */
async function parseInput(args, rl = null) {
  const topicFromArgs = parseFromArgs(args);
  
  if (topicFromArgs) {
    return topicFromArgs;
  }
  
  if (rl) {
    return await getInputFromPrompt(rl);
  }
  
  throw new Error('주제를 입력해주세요. 예: seo-writer "텔레그램 탈퇴"');
}

module.exports = {
  parseInput,
  parseFromArgs,
  getInputFromPrompt
};
