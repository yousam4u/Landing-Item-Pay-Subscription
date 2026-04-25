const fs = require('fs');
const c = fs.readFileSync('index.html', 'utf8');
const lines = c.split('\n');

// Find block start (line with "<!-- Make 자동화 -->") and end (line before "<!-- ═══════ FEATURES")
let blockStart = -1, blockEnd = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('<!-- Make 자동화 -->') && blockStart === -1) blockStart = i;
  if (blockStart > 0 && lines[i].includes('<!-- ═══════ FEATURES / COMPARISON ═══════ -->')) {
    blockEnd = i;
    break;
  }
}

console.log('Block:', blockStart + 1, '~', blockEnd);

const newBlocks = `        <!-- n8n 자동화 -->
        <div class="solution-detail">
            <div class="solution-header">
                <div class="solution-header-icon icon-make">🔄</div>
                <h2 class="solution-header-title">n8n 자동화</h2>
            </div>

            <div class="category-label">📌 핵심 워크플로우</div>

            <div class="project-item">
                <div class="project-top">
                    <div class="project-name"><span class="project-num">01</span>뉴스 다이제스트 자동 발송</div>
                    <div class="project-price-btn">
                        <div class="item-purchase-row">
                            <div class="row-label-price">
                                <span class="row-label">VOD Lecture</span>
                                <span class="row-price-val">₩99,000</span>
                            </div>
                            <button class="row-buy-btn btn-vod" onclick="buyProject('n8n-news-digest','99,000원')">VOD</button>
                        </div>
                        <div class="item-purchase-row" style="border-style: dashed; background: rgba(212, 175, 55, 0.03);">
                            <div class="row-label-price">
                                <span class="row-label">PDF Materials</span>
                                <span class="row-price-val">₩29,700</span>
                            </div>
                            <button class="row-buy-btn btn-pdf" onclick="buyProject('n8n-news-digest_pdf','29,700원')">PDF</button>
                        </div>
                    </div>
                </div>
                <div class="project-desc">매일 AI/IT 뉴스를 수집·요약해 Telegram·이메일로 자동 발송</div>
                <div class="tags"><span class="tag">n8n</span><span class="tag">RSS 수집</span><span class="tag">Telegram</span></div>
            </div>

            <div class="project-item">
                <div class="project-top">
                    <div class="project-name"><span class="project-num">02</span>AI 제안서 자동 발송</div>
                    <div class="project-price-btn">
                        <div class="item-purchase-row">
                            <div class="row-label-price">
                                <span class="row-label">VOD Lecture</span>
                                <span class="row-price-val">₩149,000</span>
                            </div>
                            <button class="row-buy-btn btn-vod" onclick="buyProject('n8n-proposal-auto','149,000원')">VOD</button>
                        </div>
                        <div class="item-purchase-row" style="border-style: dashed; background: rgba(212, 175, 55, 0.03);">
                            <div class="row-label-price">
                                <span class="row-label">PDF Materials</span>
                                <span class="row-price-val">₩44,700</span>
                            </div>
                            <button class="row-buy-btn btn-pdf" onclick="buyProject('n8n-proposal-auto_pdf','44,700원')">PDF</button>
                        </div>
                    </div>
                </div>
                <div class="project-desc">고객 문의 수신 즉시 맞춤형 제안서 PDF 생성 후 이메일 자동 발송</div>
                <div class="tags"><span class="tag">n8n</span><span class="tag">Google Docs</span><span class="tag">Gmail</span></div>
            </div>

            <div class="project-item">
                <div class="project-top">
                    <div class="project-name"><span class="project-num">03</span>SNS 멀티채널 자동 게시</div>
                    <div class="project-price-btn">
                        <div class="item-purchase-row">
                            <div class="row-label-price">
                                <span class="row-label">VOD Lecture</span>
                                <span class="row-price-val">₩159,000</span>
                            </div>
                            <button class="row-buy-btn btn-vod" onclick="buyProject('n8n-sns-auto','159,000원')">VOD</button>
                        </div>
                        <div class="item-purchase-row" style="border-style: dashed; background: rgba(212, 175, 55, 0.03);">
                            <div class="row-label-price">
                                <span class="row-label">PDF Materials</span>
                                <span class="row-price-val">₩47,700</span>
                            </div>
                            <button class="row-buy-btn btn-pdf" onclick="buyProject('n8n-sns-auto_pdf','47,700원')">PDF</button>
                        </div>
                    </div>
                </div>
                <div class="project-desc">AI 이미지 생성 + 예약 발행, 인스타그램·블로그 동시 자동 게시</div>
                <div class="tags"><span class="tag">Instagram</span><span class="tag">AI 이미지</span><span class="tag">예약 발행</span></div>
            </div>
        </div>

        <!-- Agent 자동화 -->
        <div class="solution-detail">
            <div class="solution-header">
                <div class="solution-header-icon icon-rag">🤖</div>
                <h2 class="solution-header-title">Agent 자동화</h2>
            </div>

            <div class="category-label">🧠 지능형 에이전트</div>

            <div class="project-item">
                <div class="project-top">
                    <div class="project-name"><span class="project-num">01</span>사내 지식 검색 에이전트</div>
                    <div class="project-price-btn">
                        <div class="item-purchase-row">
                            <div class="row-label-price">
                                <span class="row-label">VOD Lecture</span>
                                <span class="row-price-val">₩199,000</span>
                            </div>
                            <button class="row-buy-btn btn-vod" onclick="buyProject('agent-knowledge-search','199,000원')">VOD</button>
                        </div>
                        <div class="item-purchase-row" style="border-style: dashed; background: rgba(212, 175, 55, 0.03);">
                            <div class="row-label-price">
                                <span class="row-label">PDF Materials</span>
                                <span class="row-price-val">₩59,700</span>
                            </div>
                            <button class="row-buy-btn btn-pdf" onclick="buyProject('agent-knowledge-search_pdf','59,700원')">PDF</button>
                        </div>
                    </div>
                </div>
                <div class="project-desc">사내 문서를 학습한 AI 에이전트가 임직원 질문에 즉시 정확하게 답변</div>
                <div class="tags"><span class="tag">RAG</span><span class="tag">벡터 DB</span><span class="tag">사내 문서</span></div>
            </div>

            <div class="project-item">
                <div class="project-top">
                    <div class="project-name"><span class="project-num">02</span>웹사이트 RAG 챗봇</div>
                    <div class="project-price-btn">
                        <div class="item-purchase-row">
                            <div class="row-label-price">
                                <span class="row-label">VOD Lecture</span>
                                <span class="row-price-val">₩289,000</span>
                            </div>
                            <button class="row-buy-btn btn-vod" onclick="buyProject('agent-website-chatbot','289,000원')">VOD</button>
                        </div>
                        <div class="item-purchase-row" style="border-style: dashed; background: rgba(212, 175, 55, 0.03);">
                            <div class="row-label-price">
                                <span class="row-label">PDF Materials</span>
                                <span class="row-price-val">₩86,700</span>
                            </div>
                            <button class="row-buy-btn btn-pdf" onclick="buyProject('agent-website-chatbot_pdf','86,700원')">PDF</button>
                        </div>
                    </div>
                </div>
                <div class="project-desc">홈페이지 콘텐츠 기반 24×7 고객 자동 응답 에이전트 구축</div>
                <div class="tags"><span class="tag">Azure AI</span><span class="tag">FAQ 검색</span><span class="tag">24/7 응답</span></div>
            </div>

            <div class="project-item">
                <div class="project-top">
                    <div class="project-name"><span class="project-num">03</span>Telegram 알림 에이전트</div>
                    <div class="project-price-btn">
                        <div class="item-purchase-row">
                            <div class="row-label-price">
                                <span class="row-label">VOD Lecture</span>
                                <span class="row-price-val">₩139,000</span>
                            </div>
                            <button class="row-buy-btn btn-vod" onclick="buyProject('agent-telegram-notify','139,000원')">VOD</button>
                        </div>
                        <div class="item-purchase-row" style="border-style: dashed; background: rgba(212, 175, 55, 0.03);">
                            <div class="row-label-price">
                                <span class="row-label">PDF Materials</span>
                                <span class="row-price-val">₩41,700</span>
                            </div>
                            <button class="row-buy-btn btn-pdf" onclick="buyProject('agent-telegram-notify_pdf','41,700원')">PDF</button>
                        </div>
                    </div>
                </div>
                <div class="project-desc">일정·마감·이슈를 자율 감지하여 Telegram으로 실시간 푸시 알림</div>
                <div class="tags"><span class="tag">Telegram Bot</span><span class="tag">스케줄 감지</span><span class="tag">푸시 알림</span></div>
            </div>
        </div>

        <!-- MCP + Haness 엔지니어링 -->
        <div class="solution-detail">
            <div class="solution-header">
                <div class="solution-header-icon icon-mcp">⚙️</div>
                <h2 class="solution-header-title">MCP + Haness 엔지니어링</h2>
            </div>

            <div class="category-label">🔧 고급 엔지니어링</div>

            <div class="project-item">
                <div class="project-top">
                    <div class="project-name"><span class="project-num">01</span>MCP 코드 리팩토링 에이전트</div>
                    <div class="project-price-btn">
                        <div class="item-purchase-row">
                            <div class="row-label-price">
                                <span class="row-label">VOD Lecture</span>
                                <span class="row-price-val">₩299,000</span>
                            </div>
                            <button class="row-buy-btn btn-vod" onclick="buyProject('mcp-code-refactoring','299,000원')">VOD</button>
                        </div>
                        <div class="item-purchase-row" style="border-style: dashed; background: rgba(212, 175, 55, 0.03);">
                            <div class="row-label-price">
                                <span class="row-label">PDF Materials</span>
                                <span class="row-price-val">₩89,700</span>
                            </div>
                            <button class="row-buy-btn btn-pdf" onclick="buyProject('mcp-code-refactoring_pdf','89,700원')">PDF</button>
                        </div>
                    </div>
                </div>
                <div class="project-desc">레거시 코드를 자율 분석·모듈화하는 MCP 기반 AI 리팩토링 에이전트</div>
                <div class="tags"><span class="tag">MCP</span><span class="tag">코드 분석</span><span class="tag">자동 리팩토링</span></div>
            </div>

            <div class="project-item">
                <div class="project-top">
                    <div class="project-name"><span class="project-num">02</span>브랜드 맞춤형 AI 챗봇</div>
                    <div class="project-price-btn">
                        <div class="item-purchase-row">
                            <div class="row-label-price">
                                <span class="row-label">VOD Lecture</span>
                                <span class="row-price-val">₩289,000</span>
                            </div>
                            <button class="row-buy-btn btn-vod" onclick="buyProject('mcp-brand-chatbot','289,000원')">VOD</button>
                        </div>
                        <div class="item-purchase-row" style="border-style: dashed; background: rgba(212, 175, 55, 0.03);">
                            <div class="row-label-price">
                                <span class="row-label">PDF Materials</span>
                                <span class="row-price-val">₩86,700</span>
                            </div>
                            <button class="row-buy-btn btn-pdf" onclick="buyProject('mcp-brand-chatbot_pdf','86,700원')">PDF</button>
                        </div>
                    </div>
                </div>
                <div class="project-desc">기업 정체성에 맞춘 Haness 기반 24×7 멀티채널 브랜드 AI 구축</div>
                <div class="tags"><span class="tag">Haness</span><span class="tag">24/7 응답</span><span class="tag">브랜드 맞춤</span></div>
            </div>

            <div class="project-item">
                <div class="project-top">
                    <div class="project-name"><span class="project-num">03</span>Haness 온보딩 자동화</div>
                    <div class="project-price-btn">
                        <div class="item-purchase-row">
                            <div class="row-label-price">
                                <span class="row-label">VOD Lecture</span>
                                <span class="row-price-val">₩129,000</span>
                            </div>
                            <button class="row-buy-btn btn-vod" onclick="buyProject('mcp-onboarding-automation','129,000원')">VOD</button>
                        </div>
                        <div class="item-purchase-row" style="border-style: dashed; background: rgba(212, 175, 55, 0.03);">
                            <div class="row-label-price">
                                <span class="row-label">PDF Materials</span>
                                <span class="row-price-val">₩38,700</span>
                            </div>
                            <button class="row-buy-btn btn-pdf" onclick="buyProject('mcp-onboarding-automation_pdf','38,700원')">PDF</button>
                        </div>
                    </div>
                </div>
                <div class="project-desc">신규 직원 매뉴얼·튜토리얼을 AI 에이전트가 자동 생성·배포</div>
                <div class="tags"><span class="tag">Haness</span><span class="tag">매뉴얼 생성</span><span class="tag">온보딩 자동화</span></div>
            </div>
        </div>

`;

// Replace lines blockStart to blockEnd-1 with new content
const before = lines.slice(0, blockStart).join('\n');
const after  = lines.slice(blockEnd).join('\n');
const result = before + '\n' + newBlocks + after;

fs.writeFileSync('index.html', result, 'utf8');
console.log('Done. Total lines:', result.split('\n').length);
