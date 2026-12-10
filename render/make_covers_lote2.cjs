const fs = require('fs');
const path = require('path');
const http = require('http');
const { createRequire } = require('module');

const LIB_ROOT = path.resolve(__dirname, '..');
const OUTPUT_DIR = path.join(LIB_ROOT, 'output');
const reqRender = createRequire('C:/Users/MANUTENCAO/.gemini/antigravity/scratch/motion-video-library/render/package.json');
const puppeteer = reqRender('puppeteer-core');

function findChrome() {
  const paths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
  ];
  for (const p of paths) if (fs.existsSync(p)) return p;
  throw new Error('Chrome/Edge not found');
}

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      const filePath = path.join(rootDir, decodeURIComponent(cleanUrl));
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) { res.writeHead(404); res.end('Not found'); return; }
      const ext = path.extname(filePath).toLowerCase();
      const types = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.png': 'image/png' };
      res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

const COVERS = [
  {
    file: 'capa_04_senha_wifi.png',
    bgTheme: 'blue',
    floatType: 'stars',
    topBadge: { text: '2 ANOS USANDO DE GRAÇA', bg: '#FACC15', fg: '#18181F' },
    line1: 'ROUBOU O WI-FI',
    line2: 'DO VIZINHO',
    line2Color: '#4ADE80',
    bottomPill: { text: 'CONTA: PIX R$ 2.400', bg: '#DC2626', fg: '#FFFFFF' },
    prop: 'wifi_qr',
    chars: [
      { skin: '#E5B289', outfit: 'lucas', hair: 'slick', glasses: true, x: 280, y: 1585, scale: 1.24, expr: 'smug', pose: 'point', badge: '<CODE/>', badgeColor: '#4ADE80' },
      { skin: '#D4986A', outfit: 'fabio', hair: 'bangs', x: 800, y: 1585, scale: 1.24, expr: 'sweat', pose: 'hands_up', badge: 'R$ 2.400', badgeColor: '#EF4444' }
    ]
  },
  {
    file: 'capa_05_chinelo_banco.png',
    bgTheme: 'red',
    floatType: 'money',
    topBadge: { text: 'HUMILHOU NO BANCO VIP', bg: '#FDE047', fg: '#18181F' },
    line1: 'RIU DO CHINELO',
    line2: 'DO CLIENTE',
    line2Color: '#FDE047',
    bottomPill: { text: 'SALDO: R$ 42 MILHÕES', bg: '#16A34A', fg: '#FFFFFF' },
    prop: 'hotline',
    chars: [
      { skin: '#C98A63', outfit: 'osvaldo', hair: 'white_sides', x: 280, y: 1585, scale: 1.24, expr: 'happy', pose: 'wave', badge: 'R$ 42 MILHÕES', badgeColor: '#4ADE80' },
      { skin: '#E2AC82', outfit: 'suit', hair: 'slick', x: 800, y: 1585, scale: 1.24, expr: 'sweat', pose: 'hands_up', badge: 'DEMITIDO?', badgeColor: '#EF4444' }
    ]
  },
  {
    file: 'capa_06_orcamento_9000.png',
    bgTheme: 'red',
    floatType: 'stars',
    topBadge: { text: 'GOLPE NA OFICINA', bg: '#FACC15', fg: '#18181F' },
    line1: 'COBROU R$ 9.000',
    line2: 'ERA SÓ R$ 20!',
    line2Color: '#4ADE80',
    bottomPill: { text: 'CONTRATO DE R$ 3M CANCELADO', bg: '#0F172A', fg: '#38BDF8', border: '#38BDF8' },
    prop: 'fuse',
    chars: [
      { skin: '#D4986A', outfit: 'claudio', hair: 'slick', x: 280, y: 1585, scale: 1.24, expr: 'sweat', pose: 'hands_up', badge: 'R$ 9.000', badgeColor: '#EF4444' },
      { skin: '#E8B894', outfit: 'clara_exec', hair: 'bun', glasses: true, x: 800, y: 1585, scale: 1.24, expr: 'smug', pose: 'wave', badge: 'DONA DA REDE', badgeColor: '#FDE047' }
    ]
  }
];

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const { server, port } = await startStaticServer(LIB_ROOT);
  const browser = await puppeteer.launch({
    executablePath: findChrome(),
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu-sandbox']
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 360, height: 640, deviceScaleFactor: 3 });
    await page.goto(`http://127.0.0.1:${port}/render/blocky_engine.html`, { waitUntil: 'networkidle0', timeout: 30000 });

    for (const cfg of COVERS) {
      const dataUrl = await page.evaluate((spec) => {
        const cv = document.getElementById('stage');
        const c = cv.getContext('2d');
        const W = 1080, H = 1920, INK = '#2A2633';
        c.clearRect(0, 0, W, H);

        // 1. Vibrant sunburst background
        drawSunburst(c, 1.4, spec.bgTheme, spec.floatType);

        // Dramatic radial vignette for high contrast + focal glow
        const vig = c.createRadialGradient(W / 2, H * 0.50, 200, W / 2, H * 0.50, 1180);
        vig.addColorStop(0, 'rgba(0,0,0,0)');
        vig.addColorStop(1, 'rgba(12,10,22,0.58)');
        c.fillStyle = vig;
        c.fillRect(0, 0, W, H);

        // Studio floor band at bottom so characters stand grounded
        c.fillStyle = 'rgba(15,23,42,0.78)';
        c.fillRect(0, 1545, W, 375);
        c.strokeStyle = INK; c.lineWidth = 10;
        c.beginPath(); c.moveTo(0, 1545); c.lineTo(W, 1545); c.stroke();

        // 2. Center Hero Prop (y = 755 — cleanly separated from both headline & character heads!)
        if (spec.prop === 'wifi_qr') {
          c.save();
          c.translate(W / 2, 745);
          c.fillStyle = '#0F172A'; c.strokeStyle = '#FFFFFF'; c.lineWidth = 10;
          c.beginPath(); c.roundRect(-295, -140, 590, 280, 28); c.fill(); c.stroke();
          c.fillStyle = '#FFFFFF';
          c.beginPath(); c.roundRect(-273, -118, 546, 236, 18); c.fill();
          c.fillStyle = '#DC2626';
          c.fillRect(-273, -118, 546, 54);
          c.fillStyle = '#FFFFFF'; c.font = '900 28px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText('REDE DO VIZINHO PÃO-DURO', 0, -91, 500);
          // QR Grid
          c.fillStyle = '#0F172A';
          const qx = -235, qy = -46, cell = 15;
          for (let r = 0; r < 9; r++) {
            for (let col = 0; col < 9; col++) {
              const corner = (r < 3 && col < 3) || (r < 3 && col > 5) || (r > 5 && col < 3);
              if (corner || ((r * 7 + col * 11) % 3 === 0)) c.fillRect(qx + col * cell, qy + r * cell, cell - 2, cell - 2);
            }
          }
          c.fillStyle = '#16A34A'; c.font = '900 50px Arial'; c.fillText('PIX R$ 2.400', 85, 4, 320);
          c.fillStyle = '#1E293B'; c.font = '900 27px Arial'; c.fillText('24 MESES ATRASADOS', 85, 58, 320);
          drawSparkle(c, -315, -125, 26, 0.4, '#FDE047');
          drawSparkle(c, 315, 115, 24, 1.3, '#4ADE80');
          c.restore();
        } else if (spec.prop === 'hotline') {
          c.save();
          c.translate(W / 2, 745);
          const g = c.createRadialGradient(0, 0, 20, 0, 0, 240);
          g.addColorStop(0, 'rgba(253,224,71,0.55)'); g.addColorStop(1, 'rgba(253,224,71,0)');
          c.fillStyle = g; c.beginPath(); c.arc(0, 0, 240, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#1E293B'; c.strokeStyle = '#FDE047'; c.lineWidth = 10;
          c.beginPath(); c.roundRect(-285, -135, 570, 265, 28); c.fill(); c.stroke();
          c.fillStyle = '#FDE047'; c.font = '900 36px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText('AGÊNCIA PRIVATE', 0, -82);
          c.fillStyle = '#DC2626'; c.strokeStyle = '#FFFFFF'; c.lineWidth = 7;
          c.beginPath(); c.roundRect(-68, -12, 136, 70, 18); c.fill(); c.stroke();
          c.beginPath(); c.roundRect(-84, -38, 168, 32, 14); c.fill(); c.stroke();
          c.fillStyle = '#FFFFFF'; c.font = '900 33px Arial';
          c.fillText('DIRETORIA LIGOU!', 0, 94);
          drawSparkle(c, -255, -110, 26, 0.5, '#FDE047');
          drawSparkle(c, 260, 100, 24, 1.2, '#FFFFFF');
          c.restore();
        } else if (spec.prop === 'fuse') {
          c.save();
          c.translate(W / 2, 755);
          const g = c.createRadialGradient(0, 0, 20, 0, 0, 230);
          g.addColorStop(0, 'rgba(56,189,248,0.85)'); g.addColorStop(1, 'rgba(56,189,248,0)');
          c.fillStyle = g; c.beginPath(); c.arc(0, 0, 230, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#38BDF8'; c.strokeStyle = INK; c.lineWidth = 10;
          c.beginPath(); c.roundRect(-100, -55, 200, 132, 22); c.fill(); c.stroke();
          c.fillStyle = '#CBD5E1';
          c.fillRect(-68, 77, 42, 74); c.strokeRect(-68, 77, 42, 74);
          c.fillRect(26, 77, 42, 74); c.strokeRect(26, 77, 42, 74);
          c.fillStyle = '#FFFFFF'; c.font = '900 54px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText('20A', 0, 12);
          c.fillStyle = '#16A34A'; c.strokeStyle = '#FFFFFF'; c.lineWidth = 7;
          c.beginPath(); c.roundRect(-155, -155, 310, 80, 18); c.fill(); c.stroke();
          c.fillStyle = '#FFFFFF'; c.font = '900 42px Arial'; c.fillText('FUSÍVEL R$ 20', 0, -114, 280);
          drawSparkle(c, -195, -105, 26, 0.4, '#FDE047');
          drawSparkle(c, 195, -90, 24, 1.3, '#FFFFFF');
          c.restore();
        }

        // 3. Characters (2D Blocky)
        for (const ch of spec.chars) {
          drawBlockyChar(c, { ...ch, t: 0.6 });
        }

        // VS Lightning divider between characters
        c.save();
        c.translate(W / 2, 1365);
        c.fillStyle = '#FACC15'; c.strokeStyle = INK; c.lineWidth = 10;
        c.beginPath();
        c.moveTo(16, -80); c.lineTo(-44, 8); c.lineTo(-2, 8); c.lineTo(-24, 84); c.lineTo(46, -10); c.lineTo(2, -10); c.closePath();
        c.fill(); c.stroke();
        c.restore();

        // 4. High-CTR Top Headline Block (y = 180..540 — crystal clear in both 9:16 & 3:4 grid!)
        c.save();
        c.font = '900 40px "Segoe UI", "Arial Black", sans-serif';
        const bw = Math.min(860, c.measureText(spec.topBadge.text).width + 90);
        c.fillStyle = spec.topBadge.bg; c.strokeStyle = INK; c.lineWidth = 9;
        c.beginPath(); c.roundRect(W / 2 - bw / 2, 175, bw, 84, 42); c.fill(); c.stroke();
        c.fillStyle = spec.topBadge.fg; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(spec.topBadge.text, W / 2, 219, bw - 50);

        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.lineJoin = 'round'; c.miterLimit = 2;

        const drawBigLine = (txt, y, fill) => {
          c.font = '900 116px "Segoe UI", "Arial Black", sans-serif';
          const tw = c.measureText(txt).width;
          const maxW = W - 84;
          const sc = tw > maxW ? maxW / tw : 1;
          c.save();
          c.translate(W / 2, y);
          c.scale(sc, sc);
          c.shadowColor = 'rgba(0,0,0,0.82)'; c.shadowBlur = 18; c.shadowOffsetY = 12;
          c.strokeStyle = '#111118'; c.lineWidth = 26;
          c.strokeText(txt, 0, 0);
          c.shadowBlur = 0; c.shadowOffsetY = 0;
          c.fillStyle = fill;
          c.fillText(txt, 0, 0);
          c.restore();
        };

        drawBigLine(spec.line1, 355, '#FFFFFF');
        drawBigLine(spec.line2, 480, spec.line2Color);

        // 5. Bottom Hook Pill (y = 1665, comfortably above platform bottom UI)
        c.font = '900 46px "Segoe UI", "Arial Black", sans-serif';
        const pw = Math.min(930, c.measureText(spec.bottomPill.text).width + 96);
        c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 16; c.shadowOffsetY = 8;
        c.fillStyle = spec.bottomPill.bg;
        c.strokeStyle = spec.bottomPill.border || '#FFFFFF';
        c.lineWidth = 9;
        c.beginPath(); c.roundRect(W / 2 - pw / 2, 1665, pw, 98, 28); c.fill(); c.stroke();
        c.shadowBlur = 0; c.shadowOffsetY = 0;
        c.fillStyle = spec.bottomPill.fg;
        c.fillText(spec.bottomPill.text, W / 2, 1716, pw - 56);

        c.restore();
        return cv.toDataURL('image/png');
      }, cfg);

      const base64 = dataUrl.replace(/^data:image\/png;base64,/, '');
      const outPath = path.join(OUTPUT_DIR, cfg.file);
      fs.writeFileSync(outPath, Buffer.from(base64, 'base64'));
      console.log(`COVER SAVED (1080x1920): ${outPath}`);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch(err => { console.error(err); process.exit(1); });
