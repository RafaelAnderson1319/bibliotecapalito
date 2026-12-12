const fs = require('fs');
const path = require('path');
const http = require('http');
const puppeteer = require('puppeteer-core');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'output', 'preview_estilo_chibi_round.png');

function findChrome() {
  for (const p of [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  ]) if (fs.existsSync(p)) return p;
  throw new Error('Chrome/Edge not found');
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const fullPath = path.join(ROOT, decodeURIComponent((req.url || '/').split('?')[0]));
      if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
        res.writeHead(200, { 'Content-Type': fullPath.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream' });
        fs.createReadStream(fullPath).pipe(res);
      } else { res.writeHead(404); res.end('404'); }
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

(async () => {
  const { server, port } = await startStaticServer();
  const browser = await puppeteer.launch({ executablePath: findChrome(), headless: 'new', args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    page.on('pageerror', (e) => { console.error('PAGE_ERROR:', e); throw e; });
    await page.setViewport({ width: 360, height: 640, deviceScaleFactor: 3 });
    await page.goto(`http://127.0.0.1:${port}/render/blocky_engine.html`, { waitUntil: 'networkidle0' });

    // Render 4 distinct showcase scenes of the new 'chibi_round' style and stitch them in a 2x2 verification sheet!
    const frames = [
      // 1. Overalls boy celebrating in golden sunburst (matches vid2_full_1.png!)
      {
        charStyle: 'chibi_round',
        scene: {
          s: 0, e: 2,
          visual: {
            bg: 'sunburst:gold:money',
            chars: [{ skin: '#EBC09A', outfit: 'overalls', hair: 'spiky', expr: 'happy', pose: 'hands_up', x: 540, y: 1460, scale: 1.32 }]
          }
        },
        captionGroups: [{ s: 0, e: 2, isQuote: false, words: [{ display: 'Eu', s: 0, e: 0.4 }, { display: 'quero', s: 0.4, e: 1.2 }, { display: 'ser', s: 1.2, e: 2 }] }],
        t: 0.65
      },
      // 2. Elder Seu Osvaldo with coins in pocket + DOF blurred street background (matches vid1_full_1.png!)
      {
        charStyle: 'chibi_round',
        scene: {
          s: 0, e: 2,
          visual: {
            bg: 'street', bgBlur: 7,
            chars: [{ skin: '#E5B289', outfit: 'casual_green', hair: 'white_sides', mustache: true, coinsInPocket: true, expr: 'happy', pose: 'wave', x: 540, y: 1460, scale: 1.28 }]
          }
        },
        captionGroups: [{ s: 0, e: 2, isQuote: false, words: [{ display: 'Ganhou', s: 0, e: 0.4 }, { display: 'duzentos', s: 0.4, e: 1.2 }, { display: 'reais.', s: 1.2, e: 2 }] }],
        t: 0.70
      },
      // 3. Multi-character expressions & gaze tracking: sad kid (afro), worried girl (ponytail), happy teacher (glasses+bun+skirt) (matches vid1_full_0.png!)
      {
        charStyle: 'chibi_round',
        scene: {
          s: 0, e: 2,
          visual: {
            bg: 'breakroom', bgBlur: 4,
            chars: [
              { skin: '#8D5524', outfit: 'casual_orange', hair: 'afro', expr: 'sad', lookX: 0.4, x: 245, y: 1455, scale: 0.94 },
              { skin: '#F3C8A8', outfit: 'casual_yellow', hair: 'ponytail', hairColor: '#C9823A', expr: 'worried', lookX: -0.5, x: 470, y: 1455, scale: 0.94 },
              { skin: '#E5B289', outfit: 'teacher', hair: 'bun', glasses: true, expr: 'happy', pose: 'wave', x: 785, y: 1435, scale: 1.06 }
            ]
          }
        },
        captionGroups: [{ s: 0, e: 2, isQuote: false, words: [{ display: 'A', s: 0, e: 0.3 }, { display: 'professora', s: 0.3, e: 1.3 }, { display: 'entrega.', s: 1.3, e: 2 }] }],
        t: 0.75
      },
      // 4. Side-by-side comparison: 'blocky' (left) vs 'chibi_round' (right) with shock & happy_blink!
      {
        charStyle: 'chibi_round',
        scene: {
          s: 0, e: 2,
          visual: {
            bg: 'sunburst:blue:stars',
            bigWord: '2 ESTILOS!',
            bigWordY: 500,
            chars: [
              { style: 'blocky', skin: '#E5B289', outfit: 'suit', hair: 'slick', expr: 'shock', pose: 'hands_up', badge: 'BLOCKY', badgeColor: '#4ADE80', x: 300, y: 1450, scale: 1.10 },
              { style: 'chibi_round', skin: '#EBC09A', outfit: 'casual_red', hair: 'spiky', expr: 'shock', pose: 'hands_up', badge: 'CHIBI_ROUND', badgeColor: '#FDE047', x: 780, y: 1450, scale: 1.12 }
            ]
          }
        },
        captionGroups: [{ s: 0, e: 2, isQuote: false, words: [{ display: 'Escolha', s: 0, e: 0.4 }, { display: 'seu', s: 0.4, e: 0.8 }, { display: 'estilo!', s: 0.8, e: 2 }] }],
        t: 1.10
      }
    ];

    const dataUrls = [];
    for (const f of frames) {
      const url = await page.evaluate((cfg) => {
        window.__SET_PROJECT__({ charStyle: cfg.charStyle, scenes: [cfg.scene], captionGroups: cfg.captionGroups });
        window.__RENDER_AT__(cfg.t);
        return document.getElementById('stage').toDataURL('image/png');
      }, f);
      dataUrls.push(url);
    }

    // Stitch 2x2 grid into single preview PNG (1080x1920 -> each tile 540x960)
    const stitched = await page.evaluate(async (urls) => {
      const c = document.createElement('canvas');
      c.width = 1080; c.height = 1920;
      const g = c.getContext('2d');
      const imgs = await Promise.all(urls.map(u => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.src = u; })));
      g.drawImage(imgs[0], 0, 0, 540, 960);
      g.drawImage(imgs[1], 540, 0, 540, 960);
      g.drawImage(imgs[2], 0, 960, 540, 960);
      g.drawImage(imgs[3], 540, 960, 540, 960);
      g.strokeStyle = '#111827'; g.lineWidth = 8;
      g.beginPath(); g.moveTo(540, 0); g.lineTo(540, 1920); g.moveTo(0, 960); g.lineTo(1080, 960); g.stroke();
      return c.toDataURL('image/png');
    }, dataUrls);

    fs.writeFileSync(OUT, Buffer.from(stitched.replace(/^data:image\/png;base64,/, ''), 'base64'));
    console.log('SAVED PREVIEW:', OUT);
  } finally {
    await browser.close();
    server.close();
  }
})();
