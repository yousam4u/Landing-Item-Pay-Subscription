const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');

try {
    let html = fs.readFileSync(filePath, 'utf8');

    // 1. Force add/update the NEW CSS styles to be more specific
    const updatedStyles = `
        /* New Stacked Layout */
        .project-price-btn {
            display: flex !important;
            flex-direction: column !important;
            gap: 10px !important;
            align-items: stretch !important;
            width: 100% !important;
            margin-top: 15px !important;
        }
        .item-purchase-row {
            display: flex !important;
            justify-content: space-between !important;
            align-items: center !important;
            background: rgba(255, 255, 255, 0.04) !important;
            padding: 10px 14px !important;
            border-radius: 12px !important;
            border: 1px solid var(--border) !important;
            transition: all 0.3s !important;
        }
        .item-purchase-row:hover {
            border-color: var(--gold-dim) !important;
            background: rgba(212, 175, 55, 0.08) !important;
        }
        .row-label-price {
            display: flex !important;
            flex-direction: column !important;
            text-align: left !important;
        }
        .row-label {
            font-size: 0.65rem !important;
            color: var(--text-muted) !important;
            text-transform: uppercase !important;
            letter-spacing: 0.05em !important;
            margin-bottom: 2px !important;
        }
        .row-price-val {
            font-size: 1.1rem !important;
            font-weight: 800 !important;
            color: var(--gold) !important;
            font-family: var(--font-mono) !important;
        }
        .row-buy-btn {
            padding: 8px 20px !important;
            border-radius: 100px !important;
            font-size: 0.82rem !important;
            font-weight: 800 !important;
            cursor: pointer !important;
            transition: all 0.3s !important;
            border: 1px solid var(--gold) !important;
            min-width: 85px !important;
            text-align: center !important;
        }
        .btn-vod {
            background: var(--gold) !important;
            color: var(--bg-primary) !important;
        }
        .btn-vod:hover {
            background: var(--gold-light) !important;
            box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3) !important;
        }
        .btn-pdf {
            background: transparent !important;
            color: var(--gold) !important;
            border-style: dashed !important;
        }
        .btn-pdf:hover {
            background: var(--gold-dim) !important;
        }
    `;

    // Try to find the style tag to insert or update
    if (html.includes('/* New Stacked Layout */')) {
        const existingStylesRegex = /\/\* New Stacked Layout \*\/[\s\S]*?\}/;
        html = html.replace(existingStylesRegex, updatedStyles);
    } else {
        html = html.replace('</style>', updatedStyles + '\n</style>');
    }

    // 2. Re-construct the HTML for individual project rows
    // This is a robust regex to catch different varieties of the project-price-btn div
    const projectItemRegex = /<div class=\"project-price-btn\"[^>]*>([\s\S]*?)<\/div>/g;

    html = html.replace(projectItemRegex, (match, innerHtml) => {
        // Try to identify the VOD price from the span or second param of buyProject
        let vodPrice = "99,000";
        let vodId = "id";

        const priceSpanMatch = innerHtml.match(/₩([\d,]+)/);
        if (priceSpanMatch) vodPrice = priceSpanMatch[1];
        
        const buyCallMatch = innerHtml.match(/buyProject\('([^']+)',\s*'([^']+)'\)/);
        if (buyCallMatch) {
            vodId = buyCallMatch[1].replace('_pdf', '');
            vodPrice = buyCallMatch[2].replace(/[^0-9,]/g, '');
        }

        // Standardize comma format
        const cleanPrice = vodPrice.replace(/,/g, '');
        const pdfPriceNum = Math.floor(parseInt(cleanPrice) * 0.3);
        const pdfPrice = pdfPriceNum.toLocaleString();

        return `<div class="project-price-btn">
                        <div class="item-purchase-row">
                            <div class="row-label-price">
                                <span class="row-label">VOD Lecture</span>
                                <span class="row-price-val">₩${vodPrice}</span>
                            </div>
                            <button class="row-buy-btn btn-vod" onclick="buyProject('${vodId}','${vodPrice}원')">VOD</button>
                        </div>
                        <div class="item-purchase-row" style="border-style: dashed; background: rgba(212, 175, 55, 0.03);">
                            <div class="row-label-price">
                                <span class="row-label">PDF Materials</span>
                                <span class="row-price-val">₩${pdfPrice}</span>
                            </div>
                            <button class="row-buy-btn btn-pdf" onclick="buyProject('${vodId}_pdf','${pdfPrice}원')">PDF</button>
                        </div>
                    </div>`;
    });

    fs.writeFileSync(filePath, html, 'utf8');
    console.log('✅ Success! Forced Layout update to Image 2 design.');
} catch (err) {
    console.error('❌ Error:', err.message);
}
