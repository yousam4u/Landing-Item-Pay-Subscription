const fs = require('fs');
const c = fs.readFileSync('index.html', 'utf8');
const lines = c.split('\n');

// Find the solutions section inner content start/end
let blockStart = -1, blockEnd = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('<!-- n8n 자동화 -->') && blockStart === -1) blockStart = i;
  if (blockStart > 0 && lines[i].includes('<!-- ═══════ FEATURES / COMPARISON ═══════ -->')) {
    blockEnd = i;
    break;
  }
}
console.log('Solutions block:', blockStart + 1, '~', blockEnd);

const infoPfx = './images/Professional_hand-drawn_infographic_illustration_s-';
const infoSfx = [
  '1774566043058.png','1774566061661.png','1774566068479.png',
  '1774566075168.png','1774566080674.png','1774566086242.png',
  '1774566093305.png','1774566099299.png','1774566105409.png'
];

const newHTML = `        <!-- n8n 자동화 -->
        <div class="sol-block">
            <div class="sol-block-header">
                <div class="sol-block-icon">🔄</div>
                <div>
                    <h2 class="sol-block-title">n8n 자동화</h2>
                    <p class="sol-block-sub">n8n 워크플로우로 반복 업무를 완전 자동화하는 실전 커리큘럼</p>
                </div>
            </div>
            <div class="sol-card-grid">

                <div class="sol-card">
                    <div class="sol-card-image" style="background-image: url('./images/1.png');">
                        <div class="sol-card-tag">n8n Workflow</div>
                    </div>
                    <div class="sol-card-body">
                        <span class="sol-card-num">01</span>
                        <h4 class="sol-card-name">뉴스 다이제스트 자동 발송</h4>
                        <p class="sol-card-desc">매일 AI/IT 뉴스를 수집·요약해 Telegram·이메일로 자동 발송</p>
                        <div class="sol-tags"><span class="sol-tag">n8n</span><span class="sol-tag">RSS</span><span class="sol-tag">Telegram</span></div>
                        <div class="sol-purchase">
                            <div class="sol-buy-row">
                                <div class="sol-buy-info"><span class="sol-buy-label">VOD</span><span class="sol-buy-price">₩99,000</span></div>
                                <button class="sol-buy-btn vod" onclick="buyProject('n8n-news-digest','99,000원')">구매</button>
                            </div>
                            <div class="sol-buy-row pdf">
                                <div class="sol-buy-info"><span class="sol-buy-label">PDF</span><span class="sol-buy-price">₩29,700</span></div>
                                <button class="sol-buy-btn pdf-btn" onclick="buyProject('n8n-news-digest_pdf','29,700원')">PDF</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="sol-card">
                    <div class="sol-card-image" style="background-image: url('./images/2.png');">
                        <div class="sol-card-tag">Automation</div>
                    </div>
                    <div class="sol-card-body">
                        <span class="sol-card-num">02</span>
                        <h4 class="sol-card-name">AI 제안서 자동 발송</h4>
                        <p class="sol-card-desc">고객 문의 수신 즉시 맞춤형 제안서 PDF 생성 후 이메일 자동 발송</p>
                        <div class="sol-tags"><span class="sol-tag">n8n</span><span class="sol-tag">Google Docs</span><span class="sol-tag">Gmail</span></div>
                        <div class="sol-purchase">
                            <div class="sol-buy-row">
                                <div class="sol-buy-info"><span class="sol-buy-label">VOD</span><span class="sol-buy-price">₩149,000</span></div>
                                <button class="sol-buy-btn vod" onclick="buyProject('n8n-proposal-auto','149,000원')">구매</button>
                            </div>
                            <div class="sol-buy-row pdf">
                                <div class="sol-buy-info"><span class="sol-buy-label">PDF</span><span class="sol-buy-price">₩44,700</span></div>
                                <button class="sol-buy-btn pdf-btn" onclick="buyProject('n8n-proposal-auto_pdf','44,700원')">PDF</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="sol-card">
                    <div class="sol-card-image" style="background-image: url('./images/3.png');">
                        <div class="sol-card-tag">SNS Marketing</div>
                    </div>
                    <div class="sol-card-body">
                        <span class="sol-card-num">03</span>
                        <h4 class="sol-card-name">SNS 멀티채널 자동 게시</h4>
                        <p class="sol-card-desc">AI 이미지 생성 + 예약 발행, 인스타그램·블로그 동시 자동 게시</p>
                        <div class="sol-tags"><span class="sol-tag">Instagram</span><span class="sol-tag">AI 이미지</span><span class="sol-tag">예약 발행</span></div>
                        <div class="sol-purchase">
                            <div class="sol-buy-row">
                                <div class="sol-buy-info"><span class="sol-buy-label">VOD</span><span class="sol-buy-price">₩159,000</span></div>
                                <button class="sol-buy-btn vod" onclick="buyProject('n8n-sns-auto','159,000원')">구매</button>
                            </div>
                            <div class="sol-buy-row pdf">
                                <div class="sol-buy-info"><span class="sol-buy-label">PDF</span><span class="sol-buy-price">₩47,700</span></div>
                                <button class="sol-buy-btn pdf-btn" onclick="buyProject('n8n-sns-auto_pdf','47,700원')">PDF</button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        <!-- Agent 자동화 -->
        <div class="sol-block">
            <div class="sol-block-header">
                <div class="sol-block-icon">🤖</div>
                <div>
                    <h2 class="sol-block-title">Agent 자동화</h2>
                    <p class="sol-block-sub">AI 에이전트가 스스로 판단하고 실행하는 지능형 자동화 구축</p>
                </div>
            </div>
            <div class="sol-card-grid">

                <div class="sol-card">
                    <div class="sol-card-image" style="background-image: url('./images/4.png');">
                        <div class="sol-card-tag">RAG Agent</div>
                    </div>
                    <div class="sol-card-body">
                        <span class="sol-card-num">01</span>
                        <h4 class="sol-card-name">사내 지식 검색 에이전트</h4>
                        <p class="sol-card-desc">사내 문서를 학습한 AI 에이전트가 임직원 질문에 즉시 정확하게 답변</p>
                        <div class="sol-tags"><span class="sol-tag">RAG</span><span class="sol-tag">벡터 DB</span><span class="sol-tag">사내 문서</span></div>
                        <div class="sol-purchase">
                            <div class="sol-buy-row">
                                <div class="sol-buy-info"><span class="sol-buy-label">VOD</span><span class="sol-buy-price">₩199,000</span></div>
                                <button class="sol-buy-btn vod" onclick="buyProject('agent-knowledge-search','199,000원')">구매</button>
                            </div>
                            <div class="sol-buy-row pdf">
                                <div class="sol-buy-info"><span class="sol-buy-label">PDF</span><span class="sol-buy-price">₩59,700</span></div>
                                <button class="sol-buy-btn pdf-btn" onclick="buyProject('agent-knowledge-search_pdf','59,700원')">PDF</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="sol-card">
                    <div class="sol-card-image" style="background-image: url('./images/5.png');">
                        <div class="sol-card-tag">24/7 Chatbot</div>
                    </div>
                    <div class="sol-card-body">
                        <span class="sol-card-num">02</span>
                        <h4 class="sol-card-name">웹사이트 RAG 챗봇</h4>
                        <p class="sol-card-desc">홈페이지 콘텐츠 기반 24×7 고객 자동 응답 에이전트 구축</p>
                        <div class="sol-tags"><span class="sol-tag">Azure AI</span><span class="sol-tag">FAQ 검색</span><span class="sol-tag">24/7 응답</span></div>
                        <div class="sol-purchase">
                            <div class="sol-buy-row">
                                <div class="sol-buy-info"><span class="sol-buy-label">VOD</span><span class="sol-buy-price">₩289,000</span></div>
                                <button class="sol-buy-btn vod" onclick="buyProject('agent-website-chatbot','289,000원')">구매</button>
                            </div>
                            <div class="sol-buy-row pdf">
                                <div class="sol-buy-info"><span class="sol-buy-label">PDF</span><span class="sol-buy-price">₩86,700</span></div>
                                <button class="sol-buy-btn pdf-btn" onclick="buyProject('agent-website-chatbot_pdf','86,700원')">PDF</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="sol-card">
                    <div class="sol-card-image" style="background-image: url('./images/6.png');">
                        <div class="sol-card-tag">Push Notify</div>
                    </div>
                    <div class="sol-card-body">
                        <span class="sol-card-num">03</span>
                        <h4 class="sol-card-name">Telegram 알림 에이전트</h4>
                        <p class="sol-card-desc">일정·마감·이슈를 자율 감지하여 Telegram으로 실시간 푸시 알림</p>
                        <div class="sol-tags"><span class="sol-tag">Telegram Bot</span><span class="sol-tag">스케줄 감지</span><span class="sol-tag">푸시 알림</span></div>
                        <div class="sol-purchase">
                            <div class="sol-buy-row">
                                <div class="sol-buy-info"><span class="sol-buy-label">VOD</span><span class="sol-buy-price">₩139,000</span></div>
                                <button class="sol-buy-btn vod" onclick="buyProject('agent-telegram-notify','139,000원')">구매</button>
                            </div>
                            <div class="sol-buy-row pdf">
                                <div class="sol-buy-info"><span class="sol-buy-label">PDF</span><span class="sol-buy-price">₩41,700</span></div>
                                <button class="sol-buy-btn pdf-btn" onclick="buyProject('agent-telegram-notify_pdf','41,700원')">PDF</button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        <!-- MCP + Haness 엔지니어링 -->
        <div class="sol-block">
            <div class="sol-block-header">
                <div class="sol-block-icon">⚙️</div>
                <div>
                    <h2 class="sol-block-title">MCP + Haness 엔지니어링</h2>
                    <p class="sol-block-sub">MCP 프로토콜과 Haness 프레임워크로 구현하는 고급 AI 엔지니어링</p>
                </div>
            </div>
            <div class="sol-card-grid">

                <div class="sol-card">
                    <div class="sol-card-image" style="background-image: url('${infoPfx}${infoSfx[0]}');">
                        <div class="sol-card-tag">MCP Engineering</div>
                    </div>
                    <div class="sol-card-body">
                        <span class="sol-card-num">01</span>
                        <h4 class="sol-card-name">MCP 코드 리팩토링 에이전트</h4>
                        <p class="sol-card-desc">레거시 코드를 자율 분석·모듈화하는 MCP 기반 AI 리팩토링 에이전트</p>
                        <div class="sol-tags"><span class="sol-tag">MCP</span><span class="sol-tag">코드 분석</span><span class="sol-tag">자동 리팩토링</span></div>
                        <div class="sol-purchase">
                            <div class="sol-buy-row">
                                <div class="sol-buy-info"><span class="sol-buy-label">VOD</span><span class="sol-buy-price">₩299,000</span></div>
                                <button class="sol-buy-btn vod" onclick="buyProject('mcp-code-refactoring','299,000원')">구매</button>
                            </div>
                            <div class="sol-buy-row pdf">
                                <div class="sol-buy-info"><span class="sol-buy-label">PDF</span><span class="sol-buy-price">₩89,700</span></div>
                                <button class="sol-buy-btn pdf-btn" onclick="buyProject('mcp-code-refactoring_pdf','89,700원')">PDF</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="sol-card">
                    <div class="sol-card-image" style="background-image: url('${infoPfx}${infoSfx[1]}');">
                        <div class="sol-card-tag">Haness Brand AI</div>
                    </div>
                    <div class="sol-card-body">
                        <span class="sol-card-num">02</span>
                        <h4 class="sol-card-name">브랜드 맞춤형 AI 챗봇</h4>
                        <p class="sol-card-desc">기업 정체성에 맞춘 Haness 기반 24×7 멀티채널 브랜드 AI 구축</p>
                        <div class="sol-tags"><span class="sol-tag">Haness</span><span class="sol-tag">24/7 응답</span><span class="sol-tag">브랜드 맞춤</span></div>
                        <div class="sol-purchase">
                            <div class="sol-buy-row">
                                <div class="sol-buy-info"><span class="sol-buy-label">VOD</span><span class="sol-buy-price">₩289,000</span></div>
                                <button class="sol-buy-btn vod" onclick="buyProject('mcp-brand-chatbot','289,000원')">구매</button>
                            </div>
                            <div class="sol-buy-row pdf">
                                <div class="sol-buy-info"><span class="sol-buy-label">PDF</span><span class="sol-buy-price">₩86,700</span></div>
                                <button class="sol-buy-btn pdf-btn" onclick="buyProject('mcp-brand-chatbot_pdf','86,700원')">PDF</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="sol-card">
                    <div class="sol-card-image" style="background-image: url('${infoPfx}${infoSfx[2]}');">
                        <div class="sol-card-tag">Haness Onboarding</div>
                    </div>
                    <div class="sol-card-body">
                        <span class="sol-card-num">03</span>
                        <h4 class="sol-card-name">Haness 온보딩 자동화</h4>
                        <p class="sol-card-desc">신규 직원 매뉴얼·튜토리얼을 AI 에이전트가 자동 생성·배포</p>
                        <div class="sol-tags"><span class="sol-tag">Haness</span><span class="sol-tag">매뉴얼 생성</span><span class="sol-tag">온보딩 자동화</span></div>
                        <div class="sol-purchase">
                            <div class="sol-buy-row">
                                <div class="sol-buy-info"><span class="sol-buy-label">VOD</span><span class="sol-buy-price">₩129,000</span></div>
                                <button class="sol-buy-btn vod" onclick="buyProject('mcp-onboarding-automation','129,000원')">구매</button>
                            </div>
                            <div class="sol-buy-row pdf">
                                <div class="sol-buy-info"><span class="sol-buy-label">PDF</span><span class="sol-buy-price">₩38,700</span></div>
                                <button class="sol-buy-btn pdf-btn" onclick="buyProject('mcp-onboarding-automation_pdf','38,700원')">PDF</button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

`;

const before = lines.slice(0, blockStart).join('\n');
const after  = lines.slice(blockEnd).join('\n');
const result = before + '\n' + newHTML + after;
fs.writeFileSync('index.html', result, 'utf8');
console.log('Done. Total lines:', result.split('\n').length);
