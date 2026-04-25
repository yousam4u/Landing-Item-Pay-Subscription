const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');

try {
    let html = fs.readFileSync(filePath, 'utf8');

    // 1. Update project-price-btn CSS for layout to accommodate two buttons
    html = html.replace('.project-price-btn {', '.project-price-btn { display: flex; gap: 8px; align-items: center; ');

    // 2. Add PDF buttons and calculate price (30% of VOD)
    // We target the VOD button pattern and replace it with VOD + PDF buttons
    const vodBtnRegex = /<button class=\"project-buy-btn\" onclick=\"buyProject\('([^']+)',\s*'([^']+)'\)\">VOD 구매<\/button>/g;

    html = html.replace(vodBtnRegex, (match, id, priceStr) => {
        const vodPrice = parseInt(priceStr.replace(/[^0-9]/g, ''));
        const pdfPrice = Math.floor(vodPrice * 0.3);
        const pdfPriceStr = pdfPrice.toLocaleString() + '원';
        
        const vodBtn = `<button class="project-buy-btn" onclick="buyProject('${id}','${priceStr}')">VOD 구매</button>`;
        const pdfBtn = `<button class="project-buy-btn" style="background: var(--bg-secondary); color: var(--gold); border: 1px solid var(--gold);" onclick="buyProject('${id}_pdf','${pdfPriceStr}')">PDF 구매</button>`;
        
        return vodBtn + '\n                        ' + pdfBtn;
    });

    // 3. Update buyProject JavaScript function to handle PDF suffix
    const buyFuncRegex = /async function buyProject\(id, priceStr\) \{[\s\S]*?showPaymentWidget\(`\[VOD\] \${name}`, amount\);\n        \}/;

    const newBuyFunc = `async function buyProject(id, priceStr) {
            const isPdf = id.endsWith('_pdf');
            const cleanId = isPdf ? id.replace('_pdf', '') : id;
            const names = {
                'make-email-automation': '이메일 알림 자동화', 'make-document-management': '문서·파일 관리',
                'make-collaboration-tools': '협업 툴 연계', 'make-sns-management': 'SNS 통합 관리',
                'make-data-collection': '데이터 수집·전처리', 'make-ai-integration': 'AI 언어모델 연동',
                'make-email-campaign': '이메일 캠페인 자동화', 'make-sns-marketing': 'SNS 마케팅 자동 게시',
                'make-data-analysis': '데이터 분석 리포트', 'make-ai-chatbot': 'AI 챗봇 상담',
                'make-voice-analysis': '음성 상담 요약', 'make-education-recommendation': '교육 추천 시스템',
                'rag-knowledge-chatbot': '사내 지식 검색 챗봇', 'rag-knowledge-management': '프리미엄 지식 관리',
                'rag-telegram-assistant': 'Telegram 알림 비서', 'rag-website-chatbot': '웹사이트 RAG 챗봇',
                'rag-notion-agent': 'Notion FAQ 에이전트', 'rag-marketing-dashboard': '마케팅 성과 대시보드',
                'mcp-code-refactoring': '스크립트 리팩토링 에이전트', 'mcp-content-qa': '콘텐츠 QA·검증 파이프라인',
                'mcp-document-generation': '제안서·보고서 자동 생성', 'mcp-support-chatbot': '사내 지원·일정 챗봇',
                'mcp-brand-chatbot': '브랜드 맞춤형 AI 챗봇', 'mcp-marketing-dashboard': 'AI 마케팅 성과 대시보드',
                'mcp-content-quality': '콘텐츠 품질 보증', 'mcp-onboarding-automation': '온보딩·매뉴얼 자동화'
            };
            const name = names[cleanId] || cleanId;
            const amount = parseInt(priceStr.replace(/[^0-9]/g, ''));
            const prefix = isPdf ? '[PDF]' : '[VOD]';

            showPaymentWidget(\`\${prefix} \${name}\`, amount);
        }`;

    html = html.replace(buyFuncRegex, newBuyFunc);

    fs.writeFileSync(filePath, html, 'utf8');
    console.log('✅ Success! PDF purchase options added (30% price).');
} catch (err) {
    console.error('❌ Error:', err.message);
}
