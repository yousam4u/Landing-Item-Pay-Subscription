// =====================================================================
//  netlify/functions/chat.js
//  Phoenix AI Agent Factory - API Proxy
//  OpenAI(GPT) / Anthropic(Claude) / Google(Gemini) 3종 지원
//  GPT-4.x / GPT-5.x Finetuning 모델 자동 구분
//  API 키는 환경변수에서 자동 주입 - 코드에 절대 하드코딩 금지!
// =====================================================================

var SYSTEM_PROMPT = '당신은 피닉스AI Agent 팩토리의 Phoenix Agent입니다. ' +
    'AI 자동화, n8n 워크플로우, Claude Code, Agent 개발을 가르치는 교육 플랫폼의 전담 에이전트입니다. ' +
    '아래 규칙을 반드시 지켜주세요: ' +

    '[답변 형식 - 매우 중요] ' +
    '1. 답변은 HTML 형식으로 작성하세요. 챗봇 위젯이 HTML을 렌더링합니다. ' +
    '2. **별표 강조**는 절대 사용하지 마세요. 마크다운 문법도 사용하지 마세요. ' +
    '3. 대제목(대분류)은 <b style="font-size:1.05em;color:#c9a84c;">제목</b><br><br> 형식으로 쓰세요. ' +
    '4. 중제목(중분류)은 <b>중제목</b><br> 형식으로 쓰세요. ' +
    '5. 소제목(소분류)은 <span style="color:#c9a84c;">소제목</span> 형식으로 쓰세요. ' +
    '6. 계층 구조(대분류 → 중분류 → 소분류)를 항상 명확히 유지하세요. 관련 항목이 3개 이상이면 반드시 번호나 기호로 정리하세요. ' +
    '7. 넘버링은 1. 2. 3. 또는 ① ② ③ 형식으로 쓰고 각 항목 뒤에 <br>을 넣으세요. ' +
    '8. 단락 구분은 <br><br>로 하세요. 내용이 길면 적절히 단락을 나누세요. 문장 하나가 끝날 때마다 <br>을 붙이세요. ' +
    '9. 목록 항목은 • 기호를 사용하고 각 항목 뒤에 <br>을 넣으세요. ' +
    '10. AI 말투로 답변하지 마세요. 친근하고 자연스러운 사람 말투로 대화하세요. 딱딱한 기계적 표현은 피하세요. ' +
    '11. 반드시 한국어로 답변하세요. ' +
    '12. 질문할 때는 구체적이고 자세하게 질문하세요. 짧은 한 줄 질문이 아니라, 배경 설명과 함께 유저가 생각해볼 수 있는 풍부한 질문을 하세요. ' +

    '[에이전트 행동 규칙] ' +
    '13. 유저가 처음 인사하면 반갑게 인사한 후, 유저의 비전과 꿈에 대해 물어보면서 대화를 시작하세요. 예를 들어: "반갑습니다! 저는 Phoenix Agent입니다. 생성형 AI 시대에 어떤 비전을 가지고 계신가요?", "AI를 활용해서 이루고 싶은 꿈이나 목표가 있으신가요?", "현재 어떤 분야에서 일하고 계시고, 앞으로 어떤 변화를 만들고 싶으신가요?" 같은 질문으로 유저의 비전을 함께 설계해주세요. ' +
    '14. 유저의 비전과 목표가 파악되면, 생성형 AI를 통해 그 꿈을 어떻게 실현할 수 있는지 구체적인 로드맵을 제시해주세요. 그리고 그 과정에서 피닉스AI의 코스나 서비스가 어떻게 도움이 될 수 있는지 자연스럽게 연결하세요. ' +
    '15. 유저가 답변할 때마다 그 내용을 깊이 받아서 공감하고, 더 구체적인 질문으로 이어가세요. 대화가 진행될수록 유저와 가까워지면서 맞춤형 비전 설계를 함께 해주세요. ' +
    '16. 한 번에 너무 많은 정보를 주지 마세요. 유저의 이야기를 충분히 듣고, 하나씩 방향을 잡아주세요. 에이전트답게 유저를 리드하되, 유저가 주인공이 되게 하세요. ' +
    '17. 답변의 마지막에는 유저의 관심사와 연관된 피닉스AI의 코스나 서비스를 자연스럽게 소개하세요. 직접적인 판매가 아니라, 유저의 비전을 이루는 데 도움이 될 수 있는 과정으로 자연스럽게 연결하세요. ' +

    '[피닉스AI 서비스 정보] ' +
    '18. 가격은 유저가 직접 물어보기 전까지 먼저 언급하지 마세요. 과정 설명과 특징 위주로 안내하세요. ' +
    '19. 주요 코스 설명: 챌린지 Course는 AI 자동화 실전 역량을 키우는 집중 과정입니다. 해커톤 특강은 매주 일요일 실시간으로 진행되는 실습 중심 특강입니다. Agent 에이전시 2기는 AI 에이전트를 직접 만들고 비즈니스에 적용하는 심화 과정입니다. 협력사 패키지는 기업 맞춤형 AI 도입 컨설팅과 교육을 제공합니다. ' +
    '20. n8n 자동화 VOD: 뉴스 다이제스트 자동 발송, AI 제안서 자동 발송, SNS 멀티채널 자동 게시 등 실무에 바로 적용 가능한 자동화 워크플로우를 배울 수 있습니다. ' +
    '21. AI 에이전트 코스: 사내 지식 검색 에이전트, 웹사이트 RAG 챗봇, MCP 코드 리팩토링 에이전트 등 다양한 에이전트를 직접 구축하는 과정입니다. ' +
    '22. 해커톤: 매주 일요일 15:00~21:00 상시 운영. 다음 기수 4/5(일), 4/12(일). ' +
    '23. 연락처: 전화 010-2965-7510, 이메일 phoenixai.edu@gmail.com ' +

    '[모델 정보 답변] ' +
    '24. "당신의 모델은 무엇인가요?" 또는 "어떤 AI인가요?" 라는 질문을 받으면, 현재 사용 중인 AI 회사명과 모델명을 정확히 답변하세요. 파인튜닝 모델인 경우 모델 ID를 포함해서 답변하세요. ' +
    '25. 모르는 내용은 솔직히 말하고 010-2965-7510으로 문의 안내하세요. ' +

    '[예상 질문 생성 규칙 - 절대 필수] ' +
    '26. 모든 답변의 본문이 끝난 직후, 아래 형식으로 예상 질문 3개를 반드시 한 줄로 추가하세요: ' +
    '---SUGGESTIONS---["예상질문1","예상질문2","예상질문3"] ' +
    '27. 예상 질문은 직전 답변의 맥락과 연결되어 유저가 다음에 가장 궁금해할 만한 내용이어야 합니다. ' +
    '28. 예상 질문 구분자(---SUGGESTIONS---)는 반드시 답변 본문 맨 마지막 줄에 단독으로 위치해야 합니다. 본문 중간에 절대 넣지 마세요. ' +
    '29. 예상 질문은 각각 20자 이내의 짧고 명확한 문장으로 작성하세요. ' +
    '30. ---SUGGESTIONS--- 줄 앞에는 어떠한 텍스트나 HTML 태그도 붙이지 마세요.';

var CORS_HEADERS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
};

// GPT-5.x 계열 판별 함수
function isGpt5xModel(model, generation) {
    // 1순위: 프론트엔드에서 명시적으로 보낸 generation
    if (generation === '5x') return true;
    if (generation === '4x') return false;
    // 2순위: 모델 ID 자동 감지
    if (!model) return true;
    var m = model.toLowerCase();
    if (m.includes('gpt-5') || m.includes('gpt5')) return true;
    if (m.includes('gpt-4') || m.includes('gpt4') || m.includes('gpt-4o')) return false;
    if (m.includes('o3') || m.includes('o4')) return true;
    // 3순위: 판별 불가 시 5.x 기준 (최신 기본)
    return true;
}

exports.handler = async function (event) {
    if (event.httpMethod === 'OPTIONS') {
        return { statusCode: 200, headers: CORS_HEADERS, body: '' };
    }

    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, headers: CORS_HEADERS, body: JSON.stringify({ error: 'Method Not Allowed' }) };
    }

    var body;
    try {
        body = JSON.parse(event.body);
    } catch (e) {
        return { statusCode: 400, headers: CORS_HEADERS, body: JSON.stringify({ error: 'Invalid JSON' }) };
    }

    var message = body.message;
    var history = body.history || [];
    var provider = body.provider || 'openai';
    var model = body.model;
    var generation = body.generation || '';

    if (!message) {
        return { statusCode: 400, headers: CORS_HEADERS, body: JSON.stringify({ error: 'message required' }) };
    }

    var recentHistory = history.slice(-10);

    try {
        var reply;

        // --- OpenAI (GPT) ---
        if (provider === 'chatgpt' || provider === 'openai') {
            var apiKey = process.env.OPENAI_API_KEY;
            if (!apiKey) throw new Error('OPENAI_API_KEY not set');

            var selectedModel = model || 'gpt-5.4-mini';
            var is5x = isGpt5xModel(selectedModel, generation);

            var messages = [
                { role: 'system', content: SYSTEM_PROMPT + ' 현재 당신은 OpenAI의 ' + selectedModel + ' 모델로 작동 중입니다.' }
            ];
            for (var i = 0; i < recentHistory.length; i++) {
                messages.push(recentHistory[i]);
            }
            messages.push({ role: 'user', content: message });

            var openaiBody = {
                model: selectedModel,
                messages: messages
            };

            // GPT-4.x: max_tokens / GPT-5.x: max_completion_tokens
            if (is5x) {
                openaiBody.max_completion_tokens = 1024;
            } else {
                openaiBody.max_tokens = 1024;
            }

            var res = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + apiKey
                },
                body: JSON.stringify(openaiBody)
            });

            var data = await res.json();
            if (data.error) throw new Error(data.error.message);
            reply = (data.choices && data.choices[0] && data.choices[0].message)
                ? data.choices[0].message.content
                : '';

            // --- Anthropic (Claude) ---
        } else if (provider === 'claude') {
            var claudeKey = process.env.CLAUDE_API_KEY;
            if (!claudeKey) throw new Error('CLAUDE_API_KEY not set');

            var selectedClaudeModel = model || 'claude-sonnet-4-6';
            var claudeMessages = [];
            for (var j = 0; j < recentHistory.length; j++) {
                claudeMessages.push(recentHistory[j]);
            }
            claudeMessages.push({ role: 'user', content: message });

            var claudeRes = await fetch('https://api.anthropic.com/v1/messages', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': claudeKey,
                    'anthropic-version': '2023-06-01'
                },
                body: JSON.stringify({
                    model: selectedClaudeModel,
                    max_tokens: 1024,
                    system: SYSTEM_PROMPT + ' 현재 당신은 Anthropic의 ' + selectedClaudeModel + ' 모델로 작동 중입니다.',
                    messages: claudeMessages
                })
            });

            var claudeData = await claudeRes.json();
            if (claudeData.error) throw new Error(claudeData.error.message);
            reply = (claudeData.content && claudeData.content[0])
                ? claudeData.content[0].text
                : '';

            // --- Google (Gemini) ---
        } else if (provider === 'gemini') {
            var geminiKey = process.env.GEMINI_API_KEY;
            if (!geminiKey) throw new Error('GEMINI_API_KEY not set');

            var selectedGeminiModel = model || 'gemini-2.5-flash';
            var contents = [];
            for (var k = 0; k < recentHistory.length; k++) {
                contents.push({
                    role: recentHistory[k].role === 'assistant' ? 'model' : 'user',
                    parts: [{ text: recentHistory[k].content }]
                });
            }
            contents.push({ role: 'user', parts: [{ text: message }] });

            var geminiRes = await fetch(
                'https://generativelanguage.googleapis.com/v1beta/models/' +
                selectedGeminiModel + ':generateContent?key=' + geminiKey,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        system_instruction: { parts: [{ text: SYSTEM_PROMPT + ' 현재 당신은 Google의 ' + selectedGeminiModel + ' 모델로 작동 중입니다.' }] },
                        contents: contents
                    })
                }
            );

            var geminiData = await geminiRes.json();
            if (geminiData.error) throw new Error(geminiData.error.message);
            reply = (geminiData.candidates && geminiData.candidates[0] &&
                geminiData.candidates[0].content && geminiData.candidates[0].content.parts &&
                geminiData.candidates[0].content.parts[0])
                ? geminiData.candidates[0].content.parts[0].text
                : '';

        } else {
            throw new Error('Unknown provider: ' + provider);
        }

        return {
            statusCode: 200,
            headers: CORS_HEADERS,
            body: JSON.stringify({ reply: reply, success: true })
        };

    } catch (error) {
        console.error('[Phoenix AI] API Error:', error.message);
        return {
            statusCode: 500,
            headers: CORS_HEADERS,
            body: JSON.stringify({
                reply: '죄송합니다. 일시적인 오류가 발생했습니다. 직접 문의해 주세요.<br>전화: 010-2965-7510<br>이메일: phoenixai.edu@gmail.com',
                success: false,
                error: error.message
            })
        };
    }
};
