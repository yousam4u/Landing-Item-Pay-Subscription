const fs = require('fs');
const c = fs.readFileSync('index.html', 'utf8');
const lines = c.split('\n');

let start = -1, end = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('ULTRA LUXURY OVERRIDE')) start = i;
  if (start > 0 && i > start && lines[i].trim() === '</style>') { end = i; break; }
}

const newCSS = `
    /* ══════════════════════════════════════════════════════════════════
       REDESIGN — Fresh Luxury  ·  Midnight Navy × Warm Parchment × Gold
       ══════════════════════════════════════════════════════════════════ */

    :root {
        --n-void:     #080b14;
        --n-navy:     #0d1220;
        --n-navy2:    #131929;
        --n-navy3:    #1a2236;
        --n-parch:    #f5f0e6;
        --n-paper:    #ede8dc;
        --n-white:    #faf7f1;
        --n-gold:     #c9a45a;
        --n-gold-lt:  #dfc07a;
        --n-gold-dim: rgba(201,164,90,0.10);
        --n-gold-ln:  rgba(201,164,90,0.22);
        --n-ivory:    #ede8dc;
        --n-ink:      #12141c;
        --n-mk-dark:  #a0a8b8;
        --n-mk-light: #6e6658;
        --n-bd-dark:  rgba(201,164,90,0.16);
        --n-bd-light: rgba(18,20,28,0.10);
    }

    html { scroll-behavior: smooth; }
    body {
        background: var(--n-navy) !important;
        color: var(--n-ivory);
        font-family: 'Manrope','Noto Sans KR',sans-serif;
    }
    ::-webkit-scrollbar { width: 3px; background: var(--n-navy); }
    ::-webkit-scrollbar-thumb { background: var(--n-gold-ln); border-radius: 0; }
    ::-webkit-scrollbar-thumb:hover { background: var(--n-gold); }
    ::selection { background: rgba(201,164,90,0.28); color: var(--n-ink); }

    /* HEADER */
    .site-header {
        background: rgba(8,11,20,0.88) !important;
        border-bottom: 1px solid var(--n-bd-dark) !important;
        backdrop-filter: blur(24px) saturate(160%) !important;
    }
    .site-header.scrolled {
        background: rgba(8,11,20,0.97) !important;
        box-shadow: 0 1px 0 var(--n-bd-dark) !important;
    }
    .logo-text {
        font-family: 'Cormorant Garamond',serif !important;
        font-size: 1.55rem !important;
        font-weight: 400 !important;
        font-style: italic !important;
        color: var(--n-ivory) !important;
        letter-spacing: 0.04em !important;
    }
    .logo-text span { color: var(--n-gold) !important; font-style: normal !important; font-weight: 700 !important; }
    .logo-icon {
        background: transparent !important;
        border: 1px solid var(--n-bd-dark) !important;
        border-radius: 6px !important;
        transform: none !important;
        width: 36px !important;
        height: 36px !important;
    }
    .header-nav a { color: rgba(237,232,220,0.55) !important; font-size: 0.78rem !important; letter-spacing: 0.12em !important; }
    .header-nav a:hover { color: var(--n-gold) !important; }
    .header-cta {
        background: var(--n-gold) !important;
        color: var(--n-ink) !important;
        border-radius: 2px !important;
        font-size: 0.72rem !important;
        letter-spacing: 0.14em !important;
        padding: 9px 22px !important;
    }
    .header-cta:hover { background: var(--n-gold-lt) !important; box-shadow: 0 6px 24px rgba(201,164,90,0.32) !important; }

    /* DIVIDER */
    .divider {
        height: 1px !important;
        background: linear-gradient(90deg, transparent, rgba(201,164,90,0.08) 30%, rgba(201,164,90,0.22) 50%, rgba(201,164,90,0.08) 70%, transparent) !important;
    }

    /* HERO */
    .hero { background: var(--n-void) !important; }
    .hero-slide.image-slide::after {
        background: linear-gradient(to bottom, rgba(8,11,20,0.50) 0%, rgba(8,11,20,0.30) 40%, rgba(8,11,20,0.78) 100%) !important;
    }
    .hero-content {
        text-align: center !important;
        max-width: 1000px !important;
        padding: 0 40px !important;
    }
    .hero-eyebrow {
        justify-content: center !important;
        font-size: 0.68rem !important;
        letter-spacing: 0.40em !important;
        color: var(--n-gold) !important;
        margin-bottom: 36px !important;
    }
    .hero-title {
        font-family: 'Cormorant Garamond',serif !important;
        font-size: clamp(3.2rem, 7vw, 6.8rem) !important;
        font-weight: 300 !important;
        font-style: italic !important;
        line-height: 1.05 !important;
        letter-spacing: -0.02em !important;
        color: var(--n-ivory) !important;
        text-shadow: 0 2px 40px rgba(0,0,0,0.4) !important;
    }
    .hero-title .gold {
        display: block !important;
        font-weight: 700 !important;
        font-style: normal !important;
        color: var(--n-gold) !important;
        font-size: 1.08em !important;
    }
    .hero-subtitle {
        font-size: 1.02rem !important;
        font-weight: 300 !important;
        color: rgba(237,232,220,0.65) !important;
        margin: 0 auto 20px !important;
        max-width: 580px !important;
        line-height: 1.85 !important;
        text-align: center !important;
    }
    .hero-date {
        color: rgba(201,164,90,0.55) !important;
        font-size: 0.72rem !important;
        letter-spacing: 0.18em !important;
        text-align: center !important;
        margin-bottom: 48px !important;
    }
    .hero-actions { justify-content: center !important; gap: 14px !important; }

    /* BUTTONS */
    .btn-gold {
        background: var(--n-gold) !important;
        color: var(--n-ink) !important;
        border-radius: 2px !important;
        padding: 14px 40px !important;
        font-family: 'Manrope',sans-serif !important;
        font-size: 0.76rem !important;
        font-weight: 700 !important;
        letter-spacing: 0.16em !important;
        text-transform: uppercase !important;
        border: none !important;
        transition: all 0.3s !important;
    }
    .btn-gold:hover {
        background: var(--n-gold-lt) !important;
        transform: translateY(-2px) !important;
        box-shadow: 0 10px 36px rgba(201,164,90,0.35) !important;
    }
    .btn-outline {
        background: transparent !important;
        color: var(--n-ivory) !important;
        border: 1px solid rgba(237,232,220,0.25) !important;
        border-radius: 2px !important;
        padding: 14px 40px !important;
        font-size: 0.76rem !important;
        font-weight: 500 !important;
        letter-spacing: 0.16em !important;
        text-transform: uppercase !important;
        transition: all 0.3s !important;
    }
    .btn-outline:hover {
        border-color: var(--n-gold) !important;
        color: var(--n-gold) !important;
        background: var(--n-gold-dim) !important;
    }

    /* SECTION BASE */
    .section {
        position: relative;
        padding: 120px 80px !important;
        max-width: 100% !important;
        overflow: hidden !important;
    }
    .section > .section-label,
    .section > .section-title,
    .section > .section-desc,
    .section > h2,
    .section > p,
    .section > .courses-grid,
    .section > .solutions-overview-grid,
    .section > .features-grid,
    .section > div {
        max-width: 1260px;
        margin-left: auto;
        margin-right: auto;
    }
    .section > .solution-detail { max-width: 1260px; margin-left: auto; margin-right: auto; }

    .section-label {
        display: flex !important;
        align-items: center !important;
        gap: 14px !important;
        font-family: 'DM Mono',monospace !important;
        font-size: 0.65rem !important;
        font-weight: 400 !important;
        letter-spacing: 0.40em !important;
        text-transform: uppercase !important;
        color: var(--n-gold) !important;
        margin-bottom: 22px !important;
    }
    .section-label::before {
        content: '' !important;
        display: block !important;
        width: 52px !important;
        height: 1px !important;
        background: var(--n-gold) !important;
        flex-shrink: 0 !important;
    }
    .section-title {
        font-family: 'Cormorant Garamond',serif !important;
        font-size: clamp(2.8rem, 5.5vw, 5.2rem) !important;
        font-weight: 300 !important;
        font-style: italic !important;
        line-height: 1.08 !important;
        letter-spacing: -0.025em !important;
        color: var(--n-ivory) !important;
        margin-bottom: 24px !important;
        text-shadow: none !important;
    }
    .section-desc {
        font-family: 'Public Sans','Noto Sans KR',sans-serif !important;
        font-size: 0.96rem !important;
        font-weight: 300 !important;
        color: var(--n-mk-dark) !important;
        line-height: 1.80 !important;
        max-width: 500px !important;
        margin-bottom: 64px !important;
        letter-spacing: 0.01em !important;
    }

    /* GALLERY — warm parchment */
    #gallery {
        background: var(--n-parch) !important;
        color: var(--n-ink) !important;
    }
    #gallery .section-title { color: var(--n-ink) !important; }
    #gallery .section-desc { color: var(--n-mk-light) !important; }
    #gallery .section-label { color: var(--n-gold) !important; }
    #gallery .section-label::before { background: var(--n-gold) !important; }

    /* COURSES — deep void + ghost number + horizontal strips */
    #courses { background: var(--n-void) !important; }
    #courses::before {
        content: '02';
        font-family: 'Cormorant Garamond',serif;
        font-size: 22vw;
        font-weight: 700;
        font-style: italic;
        color: rgba(237,232,220,0.022);
        position: absolute;
        top: -40px;
        right: -60px;
        line-height: 1;
        pointer-events: none;
        z-index: 0;
        user-select: none;
    }
    .courses-grid {
        display: flex !important;
        flex-direction: column !important;
        gap: 1px !important;
        background: var(--n-bd-dark) !important;
        border: 1px solid var(--n-bd-dark) !important;
        position: relative;
        z-index: 1;
    }
    .course-card {
        display: grid !important;
        grid-template-columns: 1fr auto auto !important;
        grid-template-rows: auto auto auto !important;
        gap: 0 48px !important;
        align-items: center !important;
        background: var(--n-navy) !important;
        border: none !important;
        border-radius: 0 !important;
        padding: 40px 52px !important;
        overflow: visible !important;
        transition: background 0.35s, box-shadow 0.35s !important;
        position: relative !important;
    }
    .course-card::before {
        content: '' !important;
        position: absolute !important;
        top: 0; left: 0; right: 0 !important;
        height: 2px !important;
        background: linear-gradient(90deg, var(--n-gold) 0%, transparent 100%) !important;
        opacity: 0 !important;
        transition: opacity 0.35s !important;
    }
    .course-card:hover { background: var(--n-navy2) !important; }
    .course-card:hover::before { opacity: 1 !important; }
    .course-card.featured { background: var(--n-navy2) !important; }
    .course-card.featured::before { opacity: 1 !important; }

    .course-badge {
        grid-column: 1;
        grid-row: 1;
        justify-self: start !important;
        font-family: 'DM Mono',monospace !important;
        font-size: 0.6rem !important;
        letter-spacing: 0.22em !important;
        text-transform: uppercase !important;
        padding: 3px 10px !important;
        border-radius: 2px !important;
        margin-bottom: 12px !important;
    }
    .course-name {
        grid-column: 1;
        grid-row: 2;
        font-family: 'Cormorant Garamond',serif !important;
        font-size: 2.6rem !important;
        font-weight: 300 !important;
        font-style: italic !important;
        color: var(--n-ivory) !important;
        margin-bottom: 0 !important;
        line-height: 1.1 !important;
        letter-spacing: -0.02em !important;
    }
    .course-sub {
        grid-column: 1;
        grid-row: 3;
        font-size: 0.82rem !important;
        color: var(--n-mk-dark) !important;
        margin: 10px 0 0 !important;
        max-width: 480px !important;
        font-weight: 300 !important;
        line-height: 1.6 !important;
    }
    .price-block {
        grid-column: 2;
        grid-row: 1 / 4;
        align-self: center !important;
        text-align: right !important;
        margin-bottom: 0 !important;
        min-width: 180px !important;
    }
    .price-original {
        font-size: 0.8rem !important;
        color: rgba(160,168,184,0.40) !important;
        text-decoration: line-through !important;
        margin-bottom: 4px !important;
    }
    .price-current {
        font-family: 'Cormorant Garamond',serif !important;
        font-size: 2.8rem !important;
        font-weight: 600 !important;
        color: var(--n-gold-lt) !important;
        line-height: 1 !important;
        letter-spacing: -0.02em !important;
        display: block !important;
    }
    .price-discount {
        font-family: 'DM Mono',monospace !important;
        font-size: 0.62rem !important;
        color: var(--n-gold) !important;
        background: var(--n-gold-dim) !important;
        border: 1px solid var(--n-bd-dark) !important;
        border-radius: 2px !important;
        padding: 2px 7px !important;
        letter-spacing: 0.1em !important;
        margin-top: 6px !important;
        display: inline-block !important;
    }
    .course-schedule-info {
        font-size: 0.76rem !important;
        color: var(--n-mk-dark) !important;
        line-height: 1.7 !important;
    }
    .course-btn {
        grid-column: 3;
        grid-row: 1 / 4;
        align-self: center !important;
        width: auto !important;
        min-width: 130px !important;
        padding: 14px 28px !important;
        background: transparent !important;
        color: var(--n-gold) !important;
        border: 1px solid var(--n-gold-ln) !important;
        border-radius: 2px !important;
        font-family: 'Manrope',sans-serif !important;
        font-size: 0.72rem !important;
        font-weight: 700 !important;
        letter-spacing: 0.18em !important;
        text-transform: uppercase !important;
        cursor: pointer !important;
        transition: all 0.3s !important;
        white-space: nowrap !important;
        margin-top: 0 !important;
    }
    .course-btn:hover { background: var(--n-gold) !important; color: var(--n-ink) !important; border-color: var(--n-gold) !important; }

    /* SOLUTIONS — warm parchment */
    #solutions {
        background: var(--n-parch) !important;
        color: var(--n-ink) !important;
    }
    #solutions::before {
        content: '03';
        font-family: 'Cormorant Garamond',serif;
        font-size: 22vw;
        font-weight: 700;
        font-style: italic;
        color: rgba(18,20,28,0.04);
        position: absolute;
        top: -40px;
        right: -60px;
        line-height: 1;
        pointer-events: none;
        z-index: 0;
        user-select: none;
    }
    #solutions .section-title { color: var(--n-ink) !important; }
    #solutions .section-desc { color: var(--n-mk-light) !important; }
    #solutions .section-label { color: var(--n-gold) !important; }
    #solutions .section-label::before { background: var(--n-gold) !important; }

    .solutions-overview-grid {
        display: grid !important;
        grid-template-columns: repeat(3,1fr) !important;
        gap: 1px !important;
        background: rgba(18,20,28,0.08) !important;
        border: 1px solid rgba(18,20,28,0.08) !important;
        border-radius: 0 !important;
        overflow: hidden !important;
        margin-bottom: 72px !important;
        position: relative;
        z-index: 1;
    }
    .solution-overview-card {
        background: var(--n-white) !important;
        border: none !important;
        border-radius: 0 !important;
        padding: 48px 40px !important;
        transition: background 0.25s !important;
    }
    .solution-overview-card:hover { background: var(--n-parch) !important; }
    .sol-title {
        font-family: 'Cormorant Garamond',serif !important;
        font-size: 1.45rem !important;
        font-weight: 500 !important;
        font-style: italic !important;
        color: var(--n-ink) !important;
        margin-bottom: 10px !important;
    }
    .sol-desc { font-size: 0.84rem !important; color: var(--n-mk-light) !important; line-height: 1.7 !important; font-weight: 300 !important; }
    .sol-icon { font-size: 1.6rem !important; margin-bottom: 18px !important; display: block !important; }

    .solution-detail {
        background: var(--n-white) !important;
        border: none !important;
        border-left: 3px solid var(--n-gold) !important;
        border-radius: 0 !important;
        padding: 40px 48px !important;
        margin-bottom: 20px !important;
        position: relative;
        z-index: 1;
    }
    .solution-header {
        border-bottom: 1px solid rgba(18,20,28,0.08) !important;
        padding-bottom: 24px !important;
        margin-bottom: 32px !important;
    }
    .solution-header-icon {
        background: rgba(201,164,90,0.10) !important;
        border: 1px solid rgba(201,164,90,0.22) !important;
        border-radius: 0 !important;
    }
    .solution-header-title {
        font-family: 'Cormorant Garamond',serif !important;
        font-size: 2.4rem !important;
        font-weight: 300 !important;
        font-style: italic !important;
        color: var(--n-ink) !important;
        letter-spacing: -0.02em !important;
    }
    .category-label {
        font-family: 'DM Mono',monospace !important;
        font-size: 0.6rem !important;
        letter-spacing: 0.32em !important;
        text-transform: uppercase !important;
        color: var(--n-gold) !important;
        padding: 10px 0 !important;
        margin: 32px 0 16px !important;
        border: none !important;
        border-top: 1px solid rgba(18,20,28,0.07) !important;
        display: flex !important;
        align-items: center !important;
        gap: 12px !important;
    }
    .category-label::before {
        content: '' !important;
        display: inline-block !important;
        width: 20px !important;
        height: 1px !important;
        background: var(--n-gold) !important;
        flex-shrink: 0 !important;
    }
    .project-item { border-bottom: 1px solid rgba(18,20,28,0.07) !important; padding: 22px 0 !important; }
    .project-name { font-size: 0.9rem !important; font-weight: 600 !important; color: var(--n-ink) !important; }
    .project-num { color: rgba(201,164,90,0.5) !important; font-size: 0.62rem !important; }
    .project-desc { font-size: 0.8rem !important; color: var(--n-mk-light) !important; margin: 5px 0 !important; }
    .tag { font-size: 0.64rem !important; color: rgba(18,20,28,0.40) !important; border: 1px solid rgba(18,20,28,0.10) !important; background: transparent !important; border-radius: 1px !important; padding: 2px 7px !important; }

    .item-purchase-row { border: 1px solid rgba(18,20,28,0.08) !important; border-radius: 2px !important; background: rgba(245,240,230,0.5) !important; }
    .row-label { font-size: 0.62rem !important; letter-spacing: 0.12em !important; color: var(--n-mk-light) !important; }
    .row-price-val { font-family: 'Cormorant Garamond',serif !important; font-size: 1.05rem !important; font-weight: 500 !important; color: var(--n-ink) !important; }
    .btn-vod { background: var(--n-gold) !important; color: var(--n-ink) !important; border-radius: 2px !important; font-size: 0.62rem !important; letter-spacing: 0.1em !important; }
    .btn-vod:hover { background: var(--n-gold-lt) !important; }
    .btn-pdf { background: transparent !important; color: var(--n-gold) !important; border: 1px solid rgba(201,164,90,0.30) !important; border-style: solid !important; border-radius: 2px !important; font-size: 0.62rem !important; }
    .btn-pdf:hover { background: var(--n-gold-dim) !important; }

    /* FEATURES — dark navy, numbered editorial list */
    #features { background: var(--n-navy) !important; color: var(--n-ivory) !important; }
    #features::before {
        content: '04';
        font-family: 'Cormorant Garamond',serif;
        font-size: 22vw;
        font-weight: 700;
        font-style: italic;
        color: rgba(237,232,220,0.022);
        position: absolute;
        top: -40px;
        right: -60px;
        line-height: 1;
        pointer-events: none;
        z-index: 0;
        user-select: none;
    }
    #features .section-title { color: var(--n-ivory) !important; }
    #features .section-desc { color: var(--n-mk-dark) !important; }

    .features-grid {
        display: flex !important;
        flex-direction: column !important;
        gap: 0 !important;
        background: transparent !important;
        border: none !important;
        border-radius: 0 !important;
        counter-reset: feat !important;
        position: relative;
        z-index: 1;
    }
    .feature-card {
        counter-increment: feat !important;
        display: grid !important;
        grid-template-columns: 80px 1fr !important;
        gap: 36px !important;
        padding: 40px 0 !important;
        border: none !important;
        border-bottom: 1px solid var(--n-bd-dark) !important;
        border-radius: 0 !important;
        background: transparent !important;
        align-items: start !important;
        transition: background 0.25s !important;
    }
    .feature-card:first-child { border-top: 1px solid var(--n-bd-dark) !important; }
    .feature-card:hover { background: rgba(255,255,255,0.015) !important; }
    .feature-card::before {
        content: counter(feat, decimal-leading-zero) !important;
        font-family: 'Cormorant Garamond',serif !important;
        font-size: 3rem !important;
        font-weight: 300 !important;
        font-style: italic !important;
        color: var(--n-gold) !important;
        opacity: 0.22 !important;
        line-height: 1 !important;
        text-align: center !important;
        padding-top: 4px !important;
    }
    .feature-icon { display: none !important; }
    .feature-title { font-family: 'Cormorant Garamond',serif !important; font-size: 1.6rem !important; font-weight: 500 !important; color: var(--n-ivory) !important; margin-bottom: 10px !important; letter-spacing: -0.01em !important; line-height: 1.2 !important; }
    .feature-desc { font-size: 0.86rem !important; color: var(--n-mk-dark) !important; font-weight: 300 !important; line-height: 1.75 !important; }

    /* CTA */
    .cta-section {
        background: var(--n-void) !important;
        padding: 160px 80px !important;
        text-align: center !important;
        position: relative !important;
        overflow: hidden !important;
    }
    .cta-section::before {
        content: '';
        position: absolute;
        top: 50%; left: 50%;
        transform: translate(-50%,-50%);
        width: 700px; height: 700px;
        background: radial-gradient(circle, rgba(201,164,90,0.07) 0%, transparent 65%);
        pointer-events: none;
    }
    .cta-section::after {
        content: 'START';
        font-family: 'Cormorant Garamond',serif;
        font-size: 26vw;
        font-weight: 700;
        font-style: italic;
        color: rgba(237,232,220,0.022);
        position: absolute;
        top: 50%; left: 50%;
        transform: translate(-50%,-52%);
        line-height: 1;
        pointer-events: none;
        user-select: none;
        white-space: nowrap;
    }
    .cta-title {
        font-family: 'Cormorant Garamond',serif !important;
        font-size: clamp(2.6rem, 5.5vw, 5rem) !important;
        font-weight: 300 !important;
        font-style: italic !important;
        color: var(--n-ivory) !important;
        line-height: 1.1 !important;
        letter-spacing: -0.025em !important;
        margin-bottom: 18px !important;
        position: relative;
        z-index: 1;
    }
    .cta-desc {
        font-family: 'DM Mono',monospace !important;
        font-size: 0.72rem !important;
        color: rgba(201,164,90,0.55) !important;
        letter-spacing: 0.18em !important;
        margin-bottom: 52px !important;
        position: relative;
        z-index: 1;
    }
    .cta-section .btn-gold { position: relative; z-index: 1; font-size: 0.8rem !important; padding: 16px 52px !important; }

    /* SHOWCASE SECTION — light parchment */
    section[style*="background: var(--bg-secondary)"],
    section[style*="background:var(--bg-secondary)"] {
        background: var(--n-parch) !important;
        color: var(--n-ink) !important;
    }
    .showcase-item {
        background: var(--n-white) !important;
        border: 1px solid rgba(18,20,28,0.08) !important;
        border-radius: 4px !important;
    }
    .showcase-item:hover { transform: translateY(-8px) !important; border-color: var(--n-gold) !important; box-shadow: 0 24px 60px rgba(0,0,0,0.10) !important; }
    .item-body h4 { font-family: 'Cormorant Garamond',serif !important; font-size: 1.25rem !important; font-weight: 500 !important; color: var(--n-ink) !important; }
    .item-body p { font-size: 0.84rem !important; color: var(--n-mk-light) !important; line-height: 1.65 !important; }
    .item-tag { background: rgba(255,255,255,0.85) !important; color: var(--n-gold) !important; border: 1px solid rgba(201,164,90,0.22) !important; font-size: 0.62rem !important; letter-spacing: 0.12em !important; border-radius: 2px !important; }
    .section-header .section-label { color: var(--n-gold) !important; }
    .footer-inner h2[style] { color: var(--n-ink) !important; }
    .footer-inner p[style] { color: var(--n-mk-light) !important; }

    /* FOOTER — warm parchment */
    .site-footer { background: var(--n-paper) !important; border-top: 1px solid rgba(18,20,28,0.10) !important; color: var(--n-ink) !important; }
    .footer-heading { font-family: 'DM Mono',monospace !important; font-size: 0.62rem !important; letter-spacing: 0.28em !important; text-transform: uppercase !important; color: var(--n-gold) !important; margin-bottom: 18px !important; padding-bottom: 12px !important; border-bottom: 1px solid rgba(18,20,28,0.08) !important; }
    .footer-info { font-size: 0.84rem !important; color: var(--n-mk-light) !important; line-height: 1.9 !important; font-weight: 300 !important; }
    .footer-info a { color: var(--n-gold) !important; }
    .footer-brand p { font-size: 0.84rem !important; color: var(--n-mk-light) !important; line-height: 1.8 !important; font-weight: 300 !important; }
    .footer-copyright { font-family: 'DM Mono',monospace !important; font-size: 0.65rem !important; color: rgba(18,20,28,0.30) !important; letter-spacing: 0.08em !important; }
    .footer-links a { font-family: 'DM Mono',monospace !important; font-size: 0.65rem !important; color: rgba(18,20,28,0.35) !important; text-decoration: none !important; transition: color 0.2s !important; letter-spacing: 0.06em !important; }
    .footer-links a:hover { color: var(--n-gold) !important; }
    .footer-brand .logo-text { color: var(--n-ink) !important; }
    .footer-brand .logo-icon { border-color: rgba(18,20,28,0.12) !important; }

    /* CHATBOT FAB & FIXED CTA */
    .chatbot-fab {
        position: fixed !important; bottom: 32px !important; left: 32px !important;
        width: 50px !important; height: 50px !important;
        background: var(--n-navy) !important; border: 1px solid var(--n-bd-dark) !important;
        border-radius: 2px !important; display: flex !important; align-items: center !important;
        justify-content: center !important; cursor: pointer !important; z-index: 800 !important;
        transition: all 0.3s !important; box-shadow: 0 4px 20px rgba(0,0,0,0.3) !important;
    }
    .chatbot-fab:hover { background: var(--n-gold-dim) !important; border-color: var(--n-gold) !important; }
    .fixed-cta {
        position: fixed !important; bottom: 32px !important; left: 96px !important;
        background: var(--n-gold) !important; color: var(--n-ink) !important;
        border: none !important; border-radius: 2px !important;
        padding: 11px 22px !important; font-family: 'Manrope',sans-serif !important;
        font-size: 0.70rem !important; font-weight: 700 !important;
        letter-spacing: 0.14em !important; text-transform: uppercase !important;
        cursor: pointer !important; z-index: 800 !important;
        box-shadow: 0 4px 20px rgba(201,164,90,0.28) !important; transition: all 0.3s !important;
    }
    .fixed-cta:hover { background: var(--n-gold-lt) !important; transform: translateY(-2px) !important; }
    .fixed-cta small { display: block !important; font-size: 0.58rem !important; opacity: 0.65 !important; margin-top: 1px !important; }

    /* SIDEBAR */
    .sidebar-rail { background: rgba(8,11,20,0.92) !important; border-left: 1px solid var(--n-bd-dark) !important; }
    .sidebar-icon { color: rgba(160,168,184,0.5) !important; }
    .sidebar-icon:hover { background: var(--n-gold-dim) !important; border-color: var(--n-bd-dark) !important; color: var(--n-gold) !important; }

    /* POPUPS & FORMS */
    .popup-overlay { background: rgba(5,7,14,0.97) !important; backdrop-filter: blur(20px) !important; }
    .popup-bar { background: rgba(10,13,24,0.99) !important; border-bottom: 1px solid var(--n-bd-dark) !important; height: 54px !important; padding: 0 28px !important; display: flex !important; align-items: center !important; justify-content: space-between !important; }
    .popup-bar-title { font-family: 'DM Mono',monospace !important; font-size: 0.65rem !important; letter-spacing: 0.28em !important; text-transform: uppercase !important; color: var(--n-gold) !important; }
    .popup-close { color: rgba(160,168,184,0.5) !important; background: none !important; border: none !important; font-size: 1rem !important; cursor: pointer !important; transition: color 0.2s !important; }
    .popup-close:hover { color: var(--n-ivory) !important; }
    .form-container { background: transparent !important; border: none !important; }
    .form-label { font-family: 'DM Mono',monospace !important; font-size: 0.6rem !important; letter-spacing: 0.22em !important; text-transform: uppercase !important; color: rgba(160,168,184,0.65) !important; display: block !important; margin-bottom: 8px !important; }
    .form-input, .form-select, .form-textarea {
        background: transparent !important; border: none !important;
        border-bottom: 1px solid rgba(160,168,184,0.25) !important; border-radius: 0 !important;
        color: var(--n-ivory) !important; font-family: 'Manrope',sans-serif !important;
        font-size: 0.9rem !important; padding: 10px 0 !important; transition: border-color 0.2s !important; width: 100% !important;
    }
    .form-input:focus, .form-select:focus, .form-textarea:focus { outline: none !important; border-bottom-color: var(--n-gold) !important; }
    .form-select option { background: var(--n-navy) !important; }
    .submit-btn {
        background: var(--n-gold) !important; color: var(--n-ink) !important;
        border: none !important; border-radius: 2px !important; font-family: 'Manrope',sans-serif !important;
        font-weight: 700 !important; font-size: 0.76rem !important; letter-spacing: 0.16em !important;
        text-transform: uppercase !important; padding: 15px 32px !important;
        cursor: pointer !important; transition: all 0.3s !important; width: 100% !important; margin-top: 32px !important;
    }
    .submit-btn:hover { background: var(--n-gold-lt) !important; transform: translateY(-1px) !important; }

    /* CHATBOT WINDOW */
    .chatbot-window { background: #0a0d18 !important; border: 1px solid var(--n-bd-dark) !important; border-radius: 4px !important; box-shadow: 0 24px 80px rgba(0,0,0,0.5) !important; }
    .chatbot-window-header { background: #0d1020 !important; border-bottom: 1px solid var(--n-bd-dark) !important; font-family: 'DM Mono',monospace !important; font-size: 0.62rem !important; letter-spacing: 0.22em !important; text-transform: uppercase !important; color: var(--n-gold) !important; padding: 14px 20px !important; }
    .chatbot-close-btn { color: rgba(160,168,184,0.5) !important; background: none !important; border: none !important; cursor: pointer !important; font-size: 1rem !important; }
    .chatbot-send-btn { background: var(--n-gold) !important; color: var(--n-ink) !important; border-radius: 2px !important; font-family: 'DM Mono',monospace !important; font-size: 0.62rem !important; letter-spacing: 0.12em !important; text-transform: uppercase !important; border: none !important; padding: 8px 16px !important; cursor: pointer !important; }
    .chatbot-send-btn:hover { background: var(--n-gold-lt) !important; }
    .msg.bot .msg-body { background: rgba(255,255,255,0.04) !important; border: 1px solid var(--n-bd-dark) !important; border-radius: 4px !important; }
    .quick-btn { background: var(--n-gold-dim) !important; border: 1px solid var(--n-bd-dark) !important; color: var(--n-gold) !important; border-radius: 2px !important; font-size: 0.72rem !important; cursor: pointer !important; padding: 5px 12px !important; }
    .quick-btn:hover { background: var(--n-gold) !important; color: var(--n-ink) !important; }

    /* ADMIN & API */
    .admin-dash { background: var(--n-navy) !important; padding: 32px !important; }
    .admin-table { border-collapse: collapse !important; width: 100% !important; }
    .admin-table th { font-family: 'DM Mono',monospace !important; font-size: 0.6rem !important; letter-spacing: 0.18em !important; text-transform: uppercase !important; color: var(--n-gold) !important; padding: 12px 16px !important; border-bottom: 1px solid var(--n-bd-dark) !important; text-align: left !important; background: transparent !important; }
    .admin-table td { font-size: 0.82rem !important; color: var(--n-mk-dark) !important; padding: 12px 16px !important; border-bottom: 1px solid rgba(255,255,255,0.04) !important; }
    .api-section { display: grid !important; grid-template-columns: repeat(3,1fr) !important; gap: 20px !important; padding: 32px !important; background: var(--n-navy) !important; }
    .api-card { background: var(--n-navy2) !important; border: 1px solid var(--n-bd-dark) !important; border-radius: 2px !important; padding: 28px !important; }
    .api-card h3 { font-family: 'Cormorant Garamond',serif !important; font-size: 1.3rem !important; font-weight: 400 !important; font-style: italic !important; color: var(--n-ivory) !important; margin-bottom: 20px !important; }
    .btn-group { grid-column: 1 / -1 !important; display: flex !important; gap: 10px !important; }
    .btn-sm { font-family: 'DM Mono',monospace !important; font-size: 0.62rem !important; letter-spacing: 0.12em !important; text-transform: uppercase !important; padding: 9px 18px !important; border-radius: 2px !important; border: 1px solid var(--n-bd-dark) !important; background: transparent !important; color: var(--n-mk-dark) !important; cursor: pointer !important; transition: all 0.2s !important; }
    .btn-sm:hover { border-color: var(--n-gold) !important; color: var(--n-gold) !important; }
    .btn-sm.primary { background: var(--n-gold) !important; color: var(--n-ink) !important; border-color: var(--n-gold) !important; }
    .btn-sm.danger { border-color: rgba(232,86,127,0.3) !important; color: #e8567f !important; }
    .status-message { grid-column: 1 / -1 !important; }

    /* AUTH */
    .auth-choice-grid { display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 16px !important; margin-top: 28px !important; }
    .auth-choice-card { background: var(--n-navy2) !important; border: 1px solid var(--n-bd-dark) !important; border-radius: 2px !important; padding: 32px 24px !important; text-align: center !important; cursor: pointer !important; transition: all 0.3s !important; }
    .auth-choice-card:hover { border-color: var(--n-gold) !important; background: var(--n-navy3) !important; }
    .auth-choice-icon { font-size: 2rem !important; margin-bottom: 12px !important; display: block !important; }
    .auth-choice-title { font-family: 'Cormorant Garamond',serif !important; font-size: 1.3rem !important; font-weight: 500 !important; font-style: italic !important; color: var(--n-ivory) !important; margin-bottom: 6px !important; }
    .auth-choice-desc { font-size: 0.78rem !important; color: var(--n-mk-dark) !important; }
    .admin-login-header h2 { font-family: 'Cormorant Garamond',serif !important; font-size: 2rem !important; font-weight: 300 !important; font-style: italic !important; color: var(--n-ivory) !important; margin-bottom: 8px !important; }

    /* RESPONSIVE */
    @media (max-width: 1024px) {
        .sidebar-rail { display: none !important; }
        body { margin-right: 0 !important; }
        .site-header { right: 0 !important; }
        .section { padding: 80px 32px !important; }
        .course-card { grid-template-columns: 1fr !important; grid-template-rows: auto !important; gap: 20px !important; padding: 36px 28px !important; }
        .price-block, .course-btn { grid-column: 1 !important; grid-row: auto !important; text-align: left !important; min-width: unset !important; }
        .price-current { font-size: 2rem !important; }
        .course-name { font-size: 2rem !important; }
        .cta-section { padding: 100px 32px !important; }
        .api-section { grid-template-columns: 1fr !important; }
    }
    @media (max-width: 768px) {
        .feature-card { grid-template-columns: 60px 1fr !important; gap: 20px !important; }
        .solutions-overview-grid { grid-template-columns: 1fr !important; }
        .section-title { font-size: clamp(2.2rem, 8vw, 3.5rem) !important; }
        .hero-title { font-size: clamp(2.8rem, 9vw, 4.5rem) !important; }
    }
`;

const before = lines.slice(0, 2038).join('\n');
const after  = lines.slice(3607).join('\n');
const result = before + '\n' + newCSS + '\n' + after;
fs.writeFileSync('index.html', result, 'utf8');
console.log('Done. Total lines:', result.split('\n').length);
