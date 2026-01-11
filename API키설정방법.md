# OpenAI API 키 설정 방법

## 📍 API 키를 넣을 위치

프로젝트 루트 폴더에 **`.env`** 파일을 생성하고 거기에 넣어야 합니다.

현재 프로젝트 경로: `D:\vibe coding study\Project03_SEO 콘솔\`

## 🔑 단계별 설정 방법

### 1단계: OpenAI API 키 발급

1. [OpenAI API 키 발급 페이지](https://platform.openai.com/api-keys)에 접속
2. 로그인 후 "Create new secret key" 클릭
3. API 키 복사 (한 번만 표시되므로 안전하게 보관)

### 2단계: .env 파일 생성

프로젝트 폴더(`D:\vibe coding study\Project03_SEO 콘솔\`)에 `.env` 파일을 생성하세요.

**방법 1: 텍스트 에디터로 직접 생성 (추천)**

1. 메모장 또는 VS Code 열기
2. 다음 내용 입력:
```
OPENAI_API_KEY=sk-여기에_실제_API_키_입력
```
3. 파일 이름을 `.env`로 저장 (앞에 점(.) 포함!)
4. 파일 형식을 "모든 파일"로 선택
5. 프로젝트 폴더에 저장

**방법 2: 터미널에서 생성 (Windows)**

```bash
echo OPENAI_API_KEY=sk-여기에_실제_API_키_입력 > .env
```

**방법 3: PowerShell에서 생성**

```powershell
"OPENAI_API_KEY=sk-여기에_실제_API_키_입력" | Out-File -FilePath .env -Encoding utf8
```

### 3단계: 파일 내용 확인

`.env` 파일 내용은 다음과 같이 되어야 합니다:

```
OPENAI_API_KEY=sk-proj-abc123def456ghi789jkl012mno345pqr678stu901vwx234yz
```

⚠️ **주의사항**:
- `sk-`로 시작하는 실제 API 키로 변경해야 합니다
- 따옴표나 공백 없이 그대로 입력
- 등호(`=`) 앞뒤로 공백 없음

### 4단계: 저장 위치 확인

파일 구조가 다음과 같이 되어야 합니다:

```
Project03_SEO 콘솔/
├── .env                    ← 여기에!
├── api.js
├── index.js
├── package.json
└── ...
```

### 5단계: 프로그램 실행

이제 프로그램을 실행하면 OpenAI API를 사용합니다:

```bash
node index.js "텔레그램 탈퇴 방법"
```

실행 시 다음과 같은 메시지가 나타나면 성공:
```
✨ OpenAI API를 사용하여 분석 중...
```

## 🔒 보안 주의사항

- `.env` 파일은 **절대 Git에 커밋하지 마세요** (이미 `.gitignore`에 포함됨)
- API 키를 다른 사람과 공유하지 마세요
- GitHub 등 공개 저장소에 업로드하지 마세요

## ❓ 문제 해결

### "API 키가 설정되지 않았습니다" 메시지가 나오는 경우

1. `.env` 파일이 프로젝트 루트에 있는지 확인
2. 파일 이름이 정확히 `.env`인지 확인 (`.env.txt` 아님!)
3. 파일 내용에 `OPENAI_API_KEY=` 부분이 있는지 확인
4. API 키 앞에 공백이나 따옴표가 없는지 확인
5. 터미널을 재시작해보세요

### 파일이 보이지 않는 경우

Windows 탐색기에서:
1. "보기" 탭 클릭
2. "숨긴 항목" 체크박스 활성화
3. `.env` 파일이 보일 것입니다
