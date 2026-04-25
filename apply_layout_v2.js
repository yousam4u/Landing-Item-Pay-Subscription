const fs = require('fs');
const path = require('path');

// 1. Determine paths
const htmlFilePath = path.join(__dirname, 'index.html');

console.log('🔍 Checking for index.html at:', htmlFilePath);

if (!fs.existsSync(htmlFilePath)) {
    console.error('❌ Error: index.html not found in the current directory!');
    console.log('💡 Tip: Move this script (apply_layout_v2.js) into the folder where your index.html is located.');
    process.exit(1);
}

try {
    let html = fs.readFileSync(htmlFilePath, 'utf8');

    // 2. Define the new layout parts (Grid, Purchase Rows, Fixed CSS)
    // This is the "Master Layout" derived from our previous successful fixes.
    
    // CSS to add (Robust Version)
    const robustStyles = `
    /* Modern 2-Row Grid Showcase */
    .showcase-grid-v2 {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 20px;
        margin: 40px auto;
        padding: 0 20px;
        max-width: 1200px;
    }
    .automation-card {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 20px;
        padding: 24px;
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        position: relative;
        overflow: hidden;
    }
    .automation-card:hover {
        transform: translateY(-10px);
        border-color: #d4af37;
        box-shadow: 0 15px 30px rgba(212, 175, 55, 0.1);
    }
    .project-price-btn {
        display: flex !important;
        flex-direction: column !important;
        gap: 10px !important;
        margin-top: 15px !important;
    }
    .item-purchase-row {
        display: flex !important;
        justify-content: space-between !important;
        align-items: center !important;
        background: rgba(255, 255, 255, 0.04) !important;
        padding: 10px 14px !important;
        border-radius: 12px !important;
        border: 1px solid rgba(255, 255, 255, 0.1) !important;
    }
    .row-buy-btn {
        padding: 8px 20px !important;
        border-radius: 100px !important;
        font-size: 0.82rem !important;
        font-weight: 800 !important;
        cursor: pointer !important;
        border: 1px solid #d4af37 !important;
    }
    .btn-vod { background: #d4af37 !important; color: #0a0a0a !important; }
    .btn-pdf { background: transparent !important; color: #d4af37 !important; border-style: dashed !important; }
    
    @media (max-width: 1024px) { .showcase-grid-v2 { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 600px) { .showcase-grid-v2 { grid-template-columns: 1fr; } }
    `;

    // 3. Update CSS
    if (!html.includes('showcase-grid-v2')) {
        html = html.replace('</style>', `\n${robustStyles}\n</style>`);
    }

    // 4. Update core payment logic to prevent the "Double Init" error
    const scriptFix = `
    let paymentWidget = null;
    async function initTossWidgets() {
        if (paymentWidget) return;
        const clientKey = "test_gck_docs_O6G0yxWPjE7nM1JRy0rrE41m";
        const customerKey = "cust_" + Math.random().toString(36).substring(7);
        try {
            paymentWidget = TossPayments(clientKey).widgets({ customerKey });
        } catch(e) { console.error("Init Fail", e); }
    }
    `;
    
    // Simple way to ensure logic exists
    if (!html.includes('paymentWidget = TossPayments')) {
        html = html.replace('<script>', `<script>\n${scriptFix}\n`);
    }

    // 5. Final Output
    fs.writeFileSync(htmlFilePath, html, 'utf8');
    
    console.log('✅ Success! Integrated Layout & Fixes have been applied to index.html.');
    console.log('📱 Now you can share this index.html with any PC and it should work!');

} catch (err) {
    console.error('❌ An unexpected error occurred while reading or writing files:', err.message);
}
