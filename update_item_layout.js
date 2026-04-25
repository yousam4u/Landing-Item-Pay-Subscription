const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');

try {
    let html = fs.readFileSync(filePath, 'utf8');

    // 1. Update CSS for the new vertical layout (Stack style)
    const newStyles = `
        .project-price-btn {
            display: flex;
            flex-direction: column;
            gap: 12px;
            align-items: stretch;
            width: 100%;
            margin-top: 15px;
        }
        .item-purchase-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: rgba(255, 255, 255, 0.03);
            padding: 10px 14px;
            border-radius: 12px;
            border: 1px solid var(--border);
            transition: all 0.3s;
        }
        .item-purchase-row:hover {
            border-color: var(--gold-dim);
            background: rgba(212, 175, 55, 0.05);
        }
        .row-label-price {
            display: flex;
            flex-direction: column;
        }
        .row-label {
            font-size: 0.7rem;
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 2px;
        }
        .row-price {
            font-size: 1.05rem;
            font-weight: 700;
            color: var(--gold);
            font-family: var(--font-mono);
        }
        .row-buy-btn {
            padding: 8px 18px;
            border-radius: 8px;
            font-size: 0.85rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.3s;
            border: 1px solid var(--gold);
            min-width: 90px;
            text-align: center;
        }
        .btn-vod {
            background: var(--gold);
            color: var(--bg-primary);
        }
        .btn-vod:hover {
            background: var(--gold-light);
            box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
        }
        .btn-pdf {
            background: transparent;
            color: var(--gold);
        }
        .btn-pdf:hover {
            background: var(--gold-dim);
        }
    `;

    // Replace the old project-price-btn style block
    const styleRegex = /\.project-price-btn \{[\s\S]*?\}/;
    html = html.replace(styleRegex, newStyles);

    // 2. Transform the HTML structure for each item
    // We want to turn:
    // <div class="project-price-btn">
    //    <span class="project-price">₩99,000</span>
    //    <button class="project-buy-btn" ...>VOD 구매</button>
    //    <button class="project-buy-btn" ...>PDF 구매</button>
    // </div>
    // Into the new stacked row structure.

    const itemContainerRegex = /<div class="project-price-btn">([\s\S]*?)<\/div>/g;

    html = html.replace(itemContainerRegex, (match, innerHtml) => {
        // Extract VOD price and ID
        const vodMatch = innerHtml.match(/buyProject\('([^']+)',\s*'([^']+)'\).*?VOD 구매/);
        const pdfMatch = innerHtml.match(/buyProject\('([^']+)',\s*'([^']+)'\).*?PDF 구매/);

        if (!vodMatch || !pdfMatch) return match;

        const vodId = vodMatch[1];
        const vodPriceStr = vodMatch[2];
        const pdfId = pdfMatch[1];
        const pdfPriceStr = pdfMatch[2];

        return `
                    <div class="project-price-btn">
                        <!-- VOD Row -->
                        <div class="item-purchase-row">
                            <div class="row-label-price">
                                <span class="row-label">VOD Lecture</span>
                                <span class="row-price">₩${vodPriceStr.replace('원','')}</span>
                            </div>
                            <button class="row-buy-btn btn-vod" onclick="buyProject('${vodId}','${vodPriceStr}')">VOD</button>
                        </div>
                        <!-- PDF Row -->
                        <div class="item-purchase-row" style="border-style: dashed;">
                            <div class="row-label-price">
                                <span class="row-label">PDF Material</span>
                                <span class="row-price">₩${pdfPriceStr.replace('원','')}</span>
                            </div>
                            <button class="row-buy-btn btn-pdf" onclick="buyProject('${pdfId}','${pdfPriceStr}')">PDF</button>
                        </div>
                    </div>`;
    });

    fs.writeFileSync(filePath, html, 'utf8');
    console.log('✅ Success! Layout updated to Stacked Rows (VOD/PDF).');
} catch (err) {
    console.error('❌ Error:', err.message);
}
