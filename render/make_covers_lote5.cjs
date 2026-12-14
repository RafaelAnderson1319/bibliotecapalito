const fs = require('fs');
const path = require('path');
const http = require('http');
const { createRequire } = require('module');

const LIB_ROOT = path.resolve(__dirname, '..');
const OUTPUT_DIR = path.join(LIB_ROOT, 'output');
const TIKTOK_DIR = path.join(OUTPUT_DIR, 'capas_tiktok');
const YOUTUBE_DIR = path.join(OUTPUT_DIR, 'capas_youtube');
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
    slug: '11_tenis_academia_vip',
    bgTheme: 'red',
    floatType: 'money',
    topBadge: { text: 'BLOQUEOU A CATRACA ÀS 5H40', bg: '#FACC15', fg: '#18181F' },
    line1: 'RIU DO TÊNIS VELHO',
    line2: 'NA ACADEMIA VIP',
    line2Color: '#4ADE80',
    bottomPill: { text: 'O FILHO COMPROU POR R$ 6,5M', bg: '#0F172A', fg: '#4ADE80', border: '#4ADE80' },
    prop: 'sneaker',
    chars: [
      { skin: '#C98A63', outfit: 'raimundo', hair: 'white_sides', mustache: true, expr: 'happy', pose: 'wave', badge: 'NOVO DONO', badgeColor: '#4ADE80' },
      { skin: '#E2AC82', outfit: 'suit', hair: 'slick', expr: 'sweat', pose: 'hands_up', badge: 'DEMITIDO!', badgeColor: '#EF4444' }
    ]
  },
  {
    slug: '12_conta_influenciador',
    bgTheme: 'red',
    floatType: 'stars',
    topBadge: { text: 'HUMILHOU A GARÇONETE EM LIVE', bg: '#FDE047', fg: '#18181F' },
    line1: 'CONTA DE R$ 4.800',
    line2: '“PAGO COM STORIES”',
    line2Color: '#FDE047',
    bottomPill: { text: 'PERDEU R$ 80 MIL/MÊS AO VIVO!', bg: '#16A34A', fg: '#FFFFFF' },
    prop: 'bill',
    chars: [
      { skin: '#E5B289', outfit: 'bruno', hair: 'slick', expr: 'sweat', pose: 'hands_up', badge: '-200K SEGUIDORES', badgeColor: '#EF4444' },
      { skin: '#E2AC82', outfit: 'investor', hair: 'slick', glasses: true, expr: 'smug', pose: 'wave', badge: 'PATROCINADOR', badgeColor: '#4ADE80' }
    ]
  },
  {
    slug: '13_celular_tela_falsa',
    bgTheme: 'blue',
    floatType: 'stars',
    topBadge: { text: 'GOLPE NA ASSISTÊNCIA DO SHOPPING', bg: '#FACC15', fg: '#18181F' },
    line1: 'TROCOU A TELA POR FALSA',
    line2: 'E COBROU R$ 2.000',
    line2Color: '#4ADE80',
    bottomPill: { text: 'LUZ UV DESMASCAROU • MULTA R$ 90K', bg: '#DC2626', fg: '#FFFFFF' },
    prop: 'uv_phone',
    chars: [
      { skin: '#E5B289', outfit: 'bia', hair: 'bun', glasses: true, expr: 'smug', pose: 'wave', badge: 'PERITA UV', badgeColor: '#4ADE80' },
      { skin: '#D4986A', outfit: 'claudio', hair: 'slick', expr: 'sweat', pose: 'hands_up', badge: 'LOJA LACRADA!', badgeColor: '#EF4444' }
    ]
  },
  {
    slug: '14_assento_1a',
    bgTheme: 'blue',
    floatType: 'stars',
    topBadge: { text: 'ESCÂNDALO NA CLASSE EXECUTIVA', bg: '#EF4444', fg: '#FFFFFF' },
    line1: 'QUIS EXPULSAR ELE',
    line2: 'DO ASSENTO 1A',
    line2Color: '#FDE047',
    bottomPill: { text: 'O COMANDANTE TIROU ELA DO VOO!', bg: '#0F172A', fg: '#38BDF8', border: '#38BDF8' },
    prop: 'ticket',
    chars: [
      { skin: '#E2AC82', outfit: 'hoodie', hair: 'bangs', expr: 'happy', pose: 'wave', badge: 'CONVIDADO CEO', badgeColor: '#4ADE80' },
      { skin: '#E8B894', outfit: 'vanessa', hair: 'bun', expr: 'sweat', pose: 'hands_up', badge: 'DESEMBARCADA', badgeColor: '#EF4444' }
    ]
  }
];

async function renderFormat(page, cfg, mode) {
  return await page.evaluate((spec, formatMode) => {
    const isTT = formatMode === 'tiktok';
    const W = 1080;
    const H = isTT ? 1440 : 1920;
    const INK = '#2A2633';

    const cv = document.getElementById('stage');
    cv.width = W;
    cv.height = H;
    const c = cv.getContext('2d');
    c.clearRect(0, 0, W, H);

    // 1. Vibrant sunburst background
    c.save();
    const bgCols = spec.bgTheme === 'red' ? ['#DC2626', '#991B1B'] : ['#2563EB', '#1D4ED8'];
    c.fillStyle = bgCols[0]; c.fillRect(0, 0, W, H);
    const cySun = isTT ? H * 0.56 : H * 0.48;
    const rays = 24;
    c.fillStyle = bgCols[1];
    for (let i = 0; i < rays; i += 2) {
      const a0 = (i / rays) * Math.PI * 2 + 0.15;
      const a1 = ((i + 1) / rays) * Math.PI * 2 + 0.15;
      c.beginPath(); c.moveTo(W / 2, cySun);
      c.lineTo(W / 2 + Math.cos(a0) * 1800, cySun + Math.sin(a0) * 1800);
      c.lineTo(W / 2 + Math.cos(a1) * 1800, cySun + Math.sin(a1) * 1800);
      c.closePath(); c.fill();
    }
    if (spec.floatType === 'money') {
      for (let i = 0; i < 8; i++) {
        const bx = ((i * 173 + 80) % (W - 140)) + 70;
        const by = ((i * 239 + 60) % (H - 220)) + 70;
        if (by > (isTT ? 140 : 220) && by < (isTT ? 760 : 940) && bx > 140 && bx < W - 140) continue;
        c.save(); c.translate(bx, by); c.rotate((i % 2 ? 1 : -1) * 0.25);
        c.fillStyle = '#22C55E'; c.strokeStyle = INK; c.lineWidth = 6;
        c.beginPath(); c.roundRect(-48, -24, 96, 48, 8); c.fill(); c.stroke();
        c.fillStyle = '#14532D'; c.beginPath(); c.arc(0, 0, 12, 0, Math.PI * 2); c.fill();
        c.restore();
      }
    } else {
      for (let i = 0; i < 10; i++) {
        const sx = ((i * 211 + 95) % (W - 120)) + 60;
        const sy = ((i * 197 + 120) % (H - 360)) + 120;
        drawSparkle(c, sx, sy, 16 + (i % 3) * 6, i * 0.7, i % 2 ? '#FDE047' : '#FFFFFF');
      }
    }
    c.restore();

    const vig = c.createRadialGradient(W / 2, H * 0.50, 180, W / 2, H * 0.50, isTT ? 980 : 1180);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(12,10,22,0.56)');
    c.fillStyle = vig; c.fillRect(0, 0, W, H);

    const floorY = isTT ? 1215 : 1545;
    c.fillStyle = 'rgba(15,23,42,0.80)';
    c.fillRect(0, floorY, W, H - floorY);
    c.strokeStyle = INK; c.lineWidth = 10;
    c.beginPath(); c.moveTo(0, floorY); c.lineTo(W, floorY); c.stroke();

    // 2. Hero Prop
    const propY = isTT ? 580 : 745;
    if (spec.prop === 'sneaker') {
      c.save(); c.translate(W / 2, propY); c.scale(isTT ? 0.80 : 0.96, isTT ? 0.80 : 0.96);
      c.translate(-W / 2, -745); drawSneakerProp(c, 1.0, 0.5); c.restore();
    } else if (spec.prop === 'bill') {
      c.save(); c.translate(W / 2, propY); c.scale(isTT ? 0.70 : 0.86, isTT ? 0.70 : 0.86);
      c.translate(-W / 2, -745); drawBillProp(c, 1.0, 0.5, 'R$ 4.800', 'PAGO COM 2 STORIES?!'); c.restore();
    } else if (spec.prop === 'drone') {
      c.save(); c.translate(W / 2, propY); c.scale(isTT ? 0.72 : 0.86, isTT ? 0.72 : 0.86);
      c.translate(-W / 2, -745); drawDroneProp(c, 1.0, 0.5); c.restore();
    } else if (spec.prop === 'uv_phone') {
      c.save(); c.translate(W / 2, propY); c.scale(isTT ? 0.66 : 0.82, isTT ? 0.66 : 0.82);
      c.translate(-W / 2, -745); drawUVPhoneProp(c, 1.0, 0.5); c.restore();
    } else if (spec.prop === 'ticket') {
      c.save(); c.translate(W / 2, propY); c.scale(isTT ? 0.74 : 0.88, isTT ? 0.74 : 0.88);
      c.translate(-W / 2, -745); drawTicketProp(c, 1.0, 0.5); c.restore();
    }

    // 3. Characters
    const charY = isTT ? 1245 : 1585;
    const charScale = isTT ? 1.04 : 1.24;
    const xs = [285, 795];
    spec.chars.forEach((ch, idx) => {
      drawBlockyChar(c, { ...ch, x: xs[idx], y: charY, scale: charScale, t: 0.6 });
    });

    // VS Lightning
    c.save();
    c.translate(W / 2, isTT ? 1055 : 1365);
    c.scale(isTT ? 0.88 : 1.0, isTT ? 0.88 : 1.0);
    c.fillStyle = '#FACC15'; c.strokeStyle = INK; c.lineWidth = 10;
    c.beginPath();
    c.moveTo(16, -80); c.lineTo(-44, 8); c.lineTo(-2, 8); c.lineTo(-24, 84); c.lineTo(46, -10); c.lineTo(2, -10); c.closePath();
    c.fill(); c.stroke();
    c.restore();

    // 4. Headline Block
    c.save();
    const badgeY = isTT ? 64 : 175;
    c.font = '900 38px "Segoe UI", "Arial Black", sans-serif';
    const bw = Math.min(890, c.measureText(spec.topBadge.text).width + 86);
    c.fillStyle = spec.topBadge.bg; c.strokeStyle = INK; c.lineWidth = 9;
    c.beginPath(); c.roundRect(W / 2 - bw / 2, badgeY, bw, 76, 38); c.fill(); c.stroke();
    c.fillStyle = spec.topBadge.fg; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(spec.topBadge.text, W / 2, badgeY + 40, bw - 50);

    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.lineJoin = 'round'; c.miterLimit = 2;
    const drawBigLine = (txt, y, fill) => {
      c.font = isTT ? '900 106px "Segoe UI", "Arial Black", sans-serif' : '900 112px "Segoe UI", "Arial Black", sans-serif';
      const tw = c.measureText(txt).width;
      const maxW = W - 76;
      const sc = tw > maxW ? maxW / tw : 1;
      c.save(); c.translate(W / 2, y); c.scale(sc, sc);
      c.shadowColor = 'rgba(0,0,0,0.82)'; c.shadowBlur = 18; c.shadowOffsetY = 11;
      c.strokeStyle = '#111118'; c.lineWidth = 24;
      c.strokeText(txt, 0, 0);
      c.shadowBlur = 0; c.shadowOffsetY = 0;
      c.fillStyle = fill; c.fillText(txt, 0, 0);
      c.restore();
    };
    drawBigLine(spec.line1, isTT ? 228 : 355, '#FFFFFF');
    drawBigLine(spec.line2, isTT ? 344 : 480, spec.line2Color);

    // 5. Bottom Hook Pill
    const pillY = isTT ? 1300 : 1665;
    const pillH = isTT ? 92 : 98;
    c.font = isTT ? '900 42px "Segoe UI", "Arial Black", sans-serif' : '900 44px "Segoe UI", "Arial Black", sans-serif';
    const pw = Math.min(950, c.measureText(spec.bottomPill.text).width + 92);
    c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 16; c.shadowOffsetY = 8;
    c.fillStyle = spec.bottomPill.bg;
    c.strokeStyle = spec.bottomPill.border || '#FFFFFF';
    c.lineWidth = 9;
    c.beginPath(); c.roundRect(W / 2 - pw / 2, pillY, pw, pillH, 26); c.fill(); c.stroke();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.fillStyle = spec.bottomPill.fg;
    c.fillText(spec.bottomPill.text, W / 2, pillY + pillH / 2 + 2, pw - 56);
    c.restore();

    return cv.toDataURL('image/png');
  }, cfg, mode);
}

async function main() {
  fs.mkdirSync(TIKTOK_DIR, { recursive: true });
  fs.mkdirSync(YOUTUBE_DIR, { recursive: true });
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
      const ttData = await renderFormat(page, cfg, 'tiktok');
      const ttOut = path.join(TIKTOK_DIR, `capa_tiktok_${cfg.slug}.png`);
      fs.writeFileSync(ttOut, Buffer.from(ttData.replace(/^data:image\/png;base64,/, ''), 'base64'));
      console.log(`TIKTOK 3:4 (1080x1440): ${ttOut}`);

      const ytData = await renderFormat(page, cfg, 'youtube');
      const ytOut = path.join(YOUTUBE_DIR, `capa_youtube_${cfg.slug}.png`);
      fs.writeFileSync(ytOut, Buffer.from(ytData.replace(/^data:image\/png;base64,/, ''), 'base64'));
      console.log(`YOUTUBE 9:16 (1080x1920): ${ytOut}`);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch(err => { console.error(err); process.exit(1); });
