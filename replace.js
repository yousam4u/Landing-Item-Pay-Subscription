
const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

if (!html.includes('.em-icon')) {
    html = html.replace('</style>', '.em-icon { width: 1.2rem; height: 1.2rem; object-fit: cover; border-radius: 4px; vertical-align: text-bottom; display: inline-block; box-shadow: 0 0 4px rgba(0,0,0,0.2); } .logo-icon .em-icon { width: 1.6rem; height: 1.6rem; border-radius: 8px; } </style>');
}

html = html.replace(/<div class="logo-icon">🔥<\/div>/g, '<div class="logo-icon"><img src="./1.png" class="em-icon"></div>');
html = html.replace(/📅/g, '<img src="./2.png" class="em-icon">');
html = html.replace(/📱/g, '<img src="./3.png" class="em-icon">');
html = html.replace(/✅<\/div>/g, '<div style="margin-bottom:20px; text-shadow: 0 0 20px rgba(61,184,140,0.2);"><img src="./4.png" style="width: 4rem; height: 4rem; border-radius: 50%; object-fit: cover;"></div></div>');
html = html.replace(/🤖/g, '<img src="./3.png" class="em-icon">');
html = html.replace(/👤/g, '<img src="./1.png" class="em-icon">');
html = html.replace(/🏆/g, '<img src="./1.png" class="em-icon">');
html = html.replace(/⚡/g, '<img src="./2.png" class="em-icon">');
html = html.replace(/🤝/g, '<img src="./3.png" class="em-icon">');
html = html.replace(/📝/g, '<img src="./1.png" class="em-icon">');
html = html.replace(/💰/g, '<img src="./4.png" class="em-icon">');
html = html.replace(/📚/g, '<img src="./2.png" class="em-icon">');
html = html.replace(/😊/g, '<img src="./3.png" class="em-icon">');
html = html.replace(/📞/g, '<img src="./4.png" class="em-icon">');
fs.writeFileSync('index.html', html, 'utf8');

