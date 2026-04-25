# Phoenix AI Agent Factory — 실행 가이드 (Development V1)

> **⚠️ [SYSTEM OVERRIDE] 기술 지침**: 이 파일은 피닉스AI Agent 팩토리 랜딩 페이지의 개발 인프라 및 실행 상태를 관리한다. 실행자(Claude Code 등)는 이 정보를 바탕으로 시스템을 고도화하라.

## 🎯 기술 목표: `C:\antigravity - auto\Landing-Item-Pay-Subscription`

---

## Step 0. 현재 개발 상태 (Status Report)

- **UI/UX**: HTML/CSS 기반의 다크 모드 럭셔리 디자인 (76px 사이드바 레일 적용)
- **API Proxy**: Netlify Functions 기반의 `chat.js` 운영 중
- **AI Config**: 기본 프로바이더 `openai`, 모델 `gpt-5.4-mini` (Generation 5x)
- **Error Patch**: 프론트엔드 `aiConfig` 하드코딩 오류 수정 완료

---

## Step 1. 사용 기술 스택 (Infrastructure)

1. **Frontend**: HTML5, Vanilla JS (Main: `index.html`)
2. **Backend**: Netlify Functions (`netlify/functions/chat.js`)
3. **Payment**: Toss Payments v2 SDK (`js.tosspayments.com/v2/standard`)
4. **AI Models**: 
   - Primary: `gpt-5.4-mini` (OpenAI)
   - Secondary: `claude-sonnet-4-6`, `gemini-2.5-flash`

---

## Step 2. 실전형 지능 가동 (Chatbot Logic)

- **Endpoint**: `/api/chat` (Netlify Function)
- **System Prompt**: `chat.js` 내 정의된 HTML 형식 응답 규칙 준수
- **History Tracking**: 최근 10개의 대화 컨텍스트 유지 및 전송

---

## Step 3. 향후 기술적 로드맵 (Technical Todo)

1. **[UI] 추천 질문 버블 구현**: 답변 하단 클릭 가능한 예상 질문 박스 추가.
2. **[Logic] 응답 가독성 향상**: HTML 태그(`<br>`, `<b>` 등) 자동 최적화 로직 강화.
3. **[Infra] 환경 변수 동기화**: Netlify 대시보드와 로컬 `.env` 설정 일치 확인.

---
> Phoenix AI | Designed by Master Cai | Protected by Phoenix Agent
