const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');

try {
    let html = fs.readFileSync(filePath, 'utf8');

    // 1. Identify the showcase block within the footer
    const showcaseRegex = /<!-- ═══════ AUTOMATION SHOWCASE SECTION \(SLIDER\) ═══════ -->[\s\S]*?<!-- 7\. 책 쓰기 -->[\s\S]*?<\/div>\s*<\/div>/;
    const match = html.match(showcaseRegex);

    if (match) {
        // 2. Prepare the NEW 2-row Grid Section
        const newSection = `
    <!-- ═══════ AUTOMATION SHOWCASE SECTION (GRID) ═══════ -->
    <div class="divider"></div>
    <section class="section" style="padding-top: 100px; padding-bottom: 100px; background: var(--bg-secondary);">
        <div class="footer-inner">
            <div class="section-header" style="text-align: center; margin-bottom: 70px;">
                <div class="section-label">Next-Gen AI Automation</div>
                <h2 style="font-family: var(--font-display); font-size: 2.8rem; color: var(--text-primary); margin-top: 12px;">피닉스AI 차세대 자동화 솔루션</h2>
                <p style="color: var(--text-secondary); max-width: 650px; margin: 25px auto 0; font-size: 1.05rem;">
                    비즈니스의 판도를 바꿀 7가지 핵심 자동화 도구를 2줄 그리드 배치로 한눈에 확인하세요.
                </p>
            </div>
            
            <style>
                .showcase-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 30px;
                }
                .showcase-item {
                    background: var(--bg-elevated);
                    border: 1px solid var(--border);
                    border-radius: 24px;
                    overflow: hidden;
                    cursor: pointer;
                    transition: all 0.5s cubic-bezier(0.19, 1, 0.22, 1);
                    display: flex;
                    flex-direction: column;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                    height: 100%;
                }
                .showcase-item:hover {
                    transform: translateY(-12px);
                    border-color: var(--gold);
                    box-shadow: 0 30px 60px rgba(0,0,0,0.4), 0 0 0 1px var(--gold);
                }
                .item-image {
                    height: 160px;
                    background-size: cover;
                    background-position: center;
                    position: relative;
                }
                .item-tag {
                    position: absolute;
                    top: 15px;
                    right: 15px;
                    background: rgba(10, 10, 15, 0.7);
                    backdrop-filter: blur(8px);
                    padding: 5px 12px;
                    border-radius: 10px;
                    font-size: 0.75rem;
                    color: var(--gold);
                    font-weight: 700;
                    border: 1px solid var(--border);
                    z-index: 2;
                }
                .item-body {
                    padding: 28px;
                    flex-grow: 1;
                }
                .item-body h4 {
                    font-size: 1.2rem;
                    color: var(--text-primary);
                    margin-bottom: 12px;
                    font-family: var(--font-display);
                }
                .item-body p {
                    font-size: 0.92rem;
                    color: var(--text-secondary);
                    line-height: 1.6;
                }
                @media (max-width: 1200px) { .showcase-grid { grid-template-columns: repeat(3, 1fr); } }
                @media (max-width: 900px) { .showcase-grid { grid-template-columns: repeat(2, 1fr); } }
                @media (max-width: 600px) { .showcase-grid { grid-template-columns: 1fr; } }
            </style>

            <div class="showcase-grid">
                <div class="showcase-item" onclick="openNewsDigestForm()">
                    <div class="item-image" style="background-image: url('./1.png');"><div class="item-tag">n8n Workflow</div></div>
                    <div class="item-body">
                        <h4>📰 뉴스 다이제스트</h4>
                        <p>매일 아침 원하는 주제의 IT/AI 소식을 요약하여 텔레그램으로 자동 발송하는 지능형 대시보드.</p>
                    </div>
                </div>
                <div class="showcase-item" onclick="openAiVideoForm()">
                    <div class="item-image" style="background-image: url('./2.png');"><div class="item-tag">Google Veo3</div></div>
                    <div class="item-body">
                        <h4>🎬 AI 비디오 생성</h4>
                        <p>텍스트 하나로 고품질 홍보 영상을 제작하고 유튜브/드라이브에 자동 업로드하는 원스톱 공정.</p>
                    </div>
                </div>
                <div class="showcase-item" onclick="openProposalForm()">
                    <div class="item-image" style="background-image: url('./3.png');"><div class="item-tag">Automation</div></div>
                    <div class="item-body">
                        <h4>📄 제안서 자동 발송</h4>
                        <p>고객 문의 데이터 수집 즉시 맞춤형 제안서를 PDF로 생성하여 비즈니스 골든타임을 확보합니다.</p>
                    </div>
                </div>
                <div class="showcase-item" onclick="openSimulationPopup('Landing')">
                    <div class="item-image" style="background-image: url('./4.png');"><div class="item-tag">Marketing</div></div>
                    <div class="item-body">
                        <h4>📙 상세페이지 생성</h4>
                        <p>상품명 입력만으로 경쟁사 분석을 포함한 설득력 있는 판매 상세페이지를 1분 만에 제작합니다.</p>
                    </div>
                </div>
                <div class="showcase-item" onclick="openSimulationPopup('PPT')">
                    <div class="item-image" style="background-image: url('./1.png');"><div class="item-tag">Business AI</div></div>
                    <div class="item-body">
                        <h4>📊 AI PPT 마스터</h4>
                        <p>방대한 자료를 분석하여 기획안부터 슬라이드 배치까지 완벽한 발표 자료를 자동 구성합니다.</p>
                    </div>
                </div>
                <div class="showcase-item" onclick="openSimulationPopup('Web')">
                    <div class="item-image" style="background-image: url('./2.png');"><div class="item-tag">No-Code Hub</div></div>
                    <div class="item-body">
                        <h4>💻 웹사이트 구축</h4>
                        <p>아이디어 구상부터 사이트 구조 설계, 실제 동작하는 코드 배포까지 자동화 프로세스로 실현합니다.</p>
                    </div>
                </div>
                <div class="showcase-item" onclick="openSimulationPopup('Book')">
                    <div class="item-image" style="background-image: url('./3.png');"><div class="item-tag">Knowledge AI</div></div>
                    <div class="item-body">
                        <h4>✍️ AI 초고속 책 쓰기</h4>
                        <p>주제 선정 및 목차 구성부터 챕터별 본문 초안 작성을 완벽하게 자동화하여 작가의 꿈을 돕습니다.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;

        // 3. Remove from footer and insert before <footer>
        html = html.replace(showcaseRegex, '');
        html = html.replace('<footer class="site-footer">', newSection + '<footer class="site-footer">');
        
        // 4. Cleanup duplicates
        const brand = "<p>2015년부터 현재까지 10년의 노하우의 집합체 'Agent 팩토리'. AI 자동화 기술로 비즈니스의 새로운 가능성을 열어갑니다.</p>";
        html = html.replace(new RegExp(brand + '\\s*' + brand, 'g'), brand);
        html = html.replace(/<div class="footer-admin-btns" id="footerAdminBtns" style="display: none;">\s*<div class="footer-admin-btns" id="footerAdminBtns" style="display: none;">/g, '<div class="footer-admin-btns" id="footerAdminBtns" style="display: none;">');

        fs.writeFileSync(filePath, html, 'utf8');
        console.log('✅ Success! Layout has been updated to 2-row grid.');
    } else {
        console.log('❌ Could not find the section to replace.');
    }
} catch (err) {
    console.error('❌ Error:', err.message);
}
