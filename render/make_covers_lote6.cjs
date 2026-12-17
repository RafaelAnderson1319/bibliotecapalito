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
    slug: '15_chaveiro_3000',
    bgTheme: 'red',
    floatType: 'money',
    topBadge: { text: 'ABRIU EM 30 SEGUNDOS COM PLÁSTICO', bg: '#FACC15', fg: '#18181F' },
    line1: 'COBROU R$ 3.000',
    line2: 'DE UMA IDOSA!',
    line2Color: '#4ADE80',
    bottomPill: { text: 'DEVOLVEU R$ 9.000 PRO DELEGADO', bg: '#0F172A', fg: '#4ADE80', border: '#4ADE80' },
    prop: 'doorbell',
    chars: [
      { skin: '#D4986A', outfit: 'locksmith', hair: 'slick', expr: 'sweat', pose: 'hands_up', badge: 'ALVARÁ CASSADO', badgeColor: '#EF4444' },
      { skin: '#C98A63', outfit: 'police', hair: 'cap', expr: 'smug', pose: 'wave', badge: 'NETO DELEGADO', badgeColor: '#FDE047' }
    ]
  },
  {
    slug: '16_uber_mala_500',
    bgTheme: 'blue',
    floatType: 'stars',
    topBadge: { text: 'TRANCOU AS MALAS NO PORTA-MALAS', bg: '#EF4444', fg: '#FFFFFF' },
    line1: 'EXIGIU R$ 500',
    line2: 'POR FORA NO APP',
    line2Color: '#FDE047',
    bottomPill: { text: 'MOTOR BLOQUEADO POR GPS NA HORA!', bg: '#DC2626', fg: '#FFFFFF' },
    prop: 'gps',
    chars: [
      { skin: '#E2AC82', outfit: 'investor', hair: 'slick', glasses: true, expr: 'smug', pose: 'wave', badge: 'GERENTE LOCADORA', badgeColor: '#4ADE80' },
      { skin: '#D4986A', outfit: 'bruno', hair: 'slick', expr: 'sweat', pose: 'hands_up', badge: 'FICOU A PÉ!', badgeColor: '#EF4444' }
    ]
  },
  {
    slug: '17_cachorro_caramelo',
    bgTheme: 'blue',
    floatType: 'stars',
    topBadge: { text: 'DISSE QUE SUJAVA A VITRINE VIP', bg: '#FACC15', fg: '#18181F' },
    line1: 'EXPULSOU O',
    line2: 'CARAMELO DO PET',
    line2Color: '#FDE047',
    bottomPill: { text: 'PERDEU O FORNECEDOR DA LOJA TODA', bg: '#16A34A', fg: '#FFFFFF' },
    prop: 'caramelo',
    chars: [
      { skin: '#E5B289', outfit: 'marina', hair: 'bun', expr: 'happy', pose: 'wave', badge: 'DIRETORA', badgeColor: '#4ADE80' },
      { skin: '#E8B894', outfit: 'influencer', hair: 'bun', expr: 'sweat', pose: 'hands_up', badge: 'SEM RAÇÃO!', badgeColor: '#EF4444' }
    ]
  },
  {
    slug: '18_dentista_8000',
    bgTheme: 'red',
    floatType: 'stars',
    topBadge: { text: 'AVALIAÇÃO GRÁTIS NA CLÍNICA VIP', bg: '#FDE047', fg: '#18181F' },
    line1: 'COBROU R$ 8.000',
    line2: 'ERA SÓ R$ 200!',
    line2Color: '#4ADE80',
    bottomPill: { text: 'CLÍNICA INTERDITADA AO VIVO!', bg: '#0F172A', fg: '#38BDF8', border: '#38BDF8' },
    prop: 'xray',
    chars: [
      { skin: '#C98A63', outfit: 'antonio', hair: 'white_sides', mustache: true, expr: 'happy', pose: 'wave', badge: 'SÓ R$ 200 ✓', badgeColor: '#4ADE80' },
      { skin: '#E2AC82', outfit: 'dentist', hair: 'slick', expr: 'sweat', pose: 'hands_up', badge: 'SUSPENSO!', badgeColor: '#EF4444' }
    ]
  },
  {
    slug: '19_pastel_feira',
    bgTheme: 'red',
    floatType: 'money',
    topBadge: { text: 'FEZ DENÚNCIA FALSA CONTRA A RITA', bg: '#FACC15', fg: '#18181F' },
    line1: 'QUIS FECHAR O',
    line2: 'PASTEL DE R$ 8',
    line2Color: '#FDE047',
    bottomPill: { text: 'O BISTRÔ DELE LEVOU MULTA R$ 45K', bg: '#16A34A', fg: '#FFFFFF' },
    prop: 'pastel',
    chars: [
      { skin: '#C98A63', outfit: 'rita', hair: 'bun', glasses: true, expr: 'happy', pose: 'wave', badge: 'ALVARÁ OK ✓', badgeColor: '#4ADE80' },
      { skin: '#E2AC82', outfit: 'suit', hair: 'slick', expr: 'sweat', pose: 'hands_up', badge: 'INTERDITADO!', badgeColor: '#EF4444' }
    ]
  },
  {
    slug: '20_violao_150',
    bgTheme: 'blue',
    floatType: 'money',
    topBadge: { text: 'DISSE QUE O VIOLÃO ERA LIXO', bg: '#FACC15', fg: '#18181F' },
    line1: 'OFERECEU R$ 150',
    line2: 'VALIA R$ 120 MIL!',
    line2Color: '#4ADE80',
    bottomPill: { text: 'O PRÓPRIO FABRICANTE ESTAVA LÁ!', bg: '#0F172A', fg: '#FDE047', border: '#FDE047' },
    prop: 'guitar',
    chars: [
      { skin: '#E8B894', outfit: 'luthier', hair: 'white_sides', glasses: true, mustache: true, expr: 'happy', pose: 'wave', badge: 'LUTHIER 1976', badgeColor: '#FDE047' },
      { skin: '#D4986A', outfit: 'suit', hair: 'slick', expr: 'sweat', pose: 'hands_up', badge: 'FECHOU LOJA!', badgeColor: '#EF4444' }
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
    cv.width = W; cv.height = H;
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
    if (spec.prop === 'doorbell') {
      c.save(); c.translate(W / 2, propY); c.scale(isTT ? 0.68 : 0.84, isTT ? 0.68 : 0.84);
      c.translate(-W / 2, -745); drawDoorbellCamProp(c, 1.0, 0.5); c.restore();
    } else if (spec.prop === 'gps') {
      c.save(); c.translate(W / 2, propY); c.scale(isTT ? 0.64 : 0.80, isTT ? 0.64 : 0.80);
      c.translate(-W / 2, -745); drawGpsLockProp(c, 1.0, 0.5); c.restore();
    } else if (spec.prop === 'caramelo') {
      c.save(); c.translate(W / 2, propY); c.scale(isTT ? 0.78 : 0.96, isTT ? 0.78 : 0.96);
      c.translate(-W / 2, -755); drawCarameloDogProp(c, 1.0, 0.5); c.restore();
    } else if (spec.prop === 'xray') {
      c.save(); c.translate(W / 2, propY); c.scale(isTT ? 0.68 : 0.84, isTT ? 0.68 : 0.84);
      c.translate(-W / 2, -745); drawXrayProp(c, 1.0, 0.5); c.restore();
    } else if (spec.prop === 'pastel') {
      c.save(); c.translate(W / 2, propY); c.scale(isTT ? 0.82 : 0.98, isTT ? 0.82 : 0.98);
      c.fillStyle = '#B91C1C'; c.strokeStyle = '#FACC15'; c.lineWidth = 10;
      c.beginPath(); c.roundRect(-295, -120, 590, 240, 26); c.fill(); c.stroke();
      c.fillStyle = '#FEF08A'; c.font = '900 72px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('PASTEL R$ 8', 0, -24);
      c.fillStyle = '#FFFFFF'; c.font = '900 38px Arial';
      c.fillText('BISTRÔ INTERDITADO!', 0, 58, 540);
      c.restore();
    } else if (spec.prop === 'guitar') {
      c.save(); c.translate(W / 2, propY); c.scale(isTT ? 0.70 : 0.86, isTT ? 0.70 : 0.86);
      c.translate(-W / 2, -745); drawGuitarProp(c, 1.0, 0.5); c.restore();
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
    const bw = Math.min(900, c.measureText(spec.topBadge.text).width + 86);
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
      const ytData = await renderFormat(page, cfg, 'youtube');
      const ytOut = path.join(YOUTUBE_DIR, `capa_youtube_${cfg.slug}.png`);
      fs.writeFileSync(ytOut, Buffer.from(ytData.replace(/^data:image\/png;base64,/, ''), 'base64'));
      console.log(`YOUTUBE 9:16 (1080x1920): ${ytOut}`);

      const ttData = await renderFormat(page, cfg, 'tiktok');
      const ttOut = path.join(TIKTOK_DIR, `capa_tiktok_${cfg.slug}.png`);
      fs.writeFileSync(ttOut, Buffer.from(ttData.replace(/^data:image\/png;base64,/, ''), 'base64'));
      console.log(`TIKTOK 3:4 (1080x1440): ${ttOut}`);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch(err => { console.error(err); process.exit(1); });
