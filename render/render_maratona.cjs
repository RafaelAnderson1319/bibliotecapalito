const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn, execFileSync } = require('child_process');
const { createRequire } = require('module');

const renderReq = createRequire('C:/Users/MANUTENCAO/.gemini/antigravity/scratch/motion-video-library/render/package.json');
const analysisReq = createRequire('C:/Users/MANUTENCAO/.gemini/antigravity/scratch/motion-video-library/analysis/package.json');
const puppeteer = renderReq('puppeteer-core');
const FFMPEG = analysisReq('ffmpeg-static');

const ROOT = path.resolve(__dirname, '..');
const AUDIO_WAV = path.join(__dirname, 'audio_build', 'audio_maratona.wav');
const TIMELINE_JSON = path.join(__dirname, 'audio_build', 'timeline_maratona.json');
const OUT_DIR = path.join(ROOT, 'output');
fs.mkdirSync(OUT_DIR, { recursive: true });
const OUT_MP4 = path.join(OUT_DIR, 'previa_01_maratona_1904_v3.mp4');
const VERIFY_SHEET = path.join(OUT_DIR, 'verify_sheet_maratona_v3.jpg');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wav': 'audio/wav',
  '.css': 'text/css; charset=utf-8'
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
      const fullPath = path.join(ROOT, safePath);
      if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
        const ext = path.extname(fullPath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        fs.createReadStream(fullPath).pipe(res);
      } else {
        res.writeHead(404);
        res.end('Not found');
      }
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

(async () => {
  if (!fs.existsSync(AUDIO_WAV) || !fs.existsSync(TIMELINE_JSON)) {
    throw new Error('Missing audio_maratona.wav or timeline_maratona.json');
  }
  const timeline = JSON.parse(fs.readFileSync(TIMELINE_JSON, 'utf8'));
  const server = await startStaticServer();
  const port = server.address().port;

  const chromePath = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
    ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

  console.log(`Server http://127.0.0.1:${port} | Duration: ${timeline.duration}s | Scenes: ${timeline.sceneCount}`);

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars']
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 360, height: 640, deviceScaleFactor: 3 });
    await page.goto(`http://127.0.0.1:${port}/render/stage_maratona.html`, { waitUntil: 'networkidle0', timeout: 30000 });
    await page.evaluate((tl) => { window.__SET_TIMELINE__(tl); window.__RENDER_AT__(0); }, timeline);

    const FPS = 30;
    const DURATION = timeline.duration;
    const TOTAL_FRAMES = Math.ceil(FPS * DURATION);

    console.log(`Rendering ${TOTAL_FRAMES} frames @ 1080x1920 (30fps) -> ${OUT_MP4}`);
    const ff = spawn(FFMPEG, [
      '-y',
      '-f', 'image2pipe',
      '-vcodec', 'mjpeg',
      '-r', String(FPS),
      '-i', 'pipe:0',
      '-i', AUDIO_WAV,
      '-c:v', 'libx264',
      '-preset', 'fast',
      '-crf', '18',
      '-pix_fmt', 'yuv420p',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-ar', '44100',
      '-movflags', '+faststart',
      '-t', String(DURATION),
      OUT_MP4
    ], { stdio: ['pipe', 'ignore', 'pipe'] });

    let ffErr = '';
    ff.stderr.on('data', (d) => { ffErr += d.toString(); });

    const t0 = Date.now();
    for (let f = 0; f < TOTAL_FRAMES; f++) {
      const timeSec = f / FPS;
      await page.evaluate((t) => window.__RENDER_AT__(t), timeSec);
      const buf = await page.screenshot({ type: 'jpeg', quality: 92, omitBackground: false });
      if (!ff.stdin.write(buf)) {
        await new Promise((r) => ff.stdin.once('drain', r));
      }
      if (f % 150 === 0 || f === TOTAL_FRAMES - 1) {
        const pct = Math.round(((f + 1) / TOTAL_FRAMES) * 100);
        const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
        console.log(`  Frame ${f + 1}/${TOTAL_FRAMES} (${pct}%) | ${elapsed}s`);
      }
    }
    ff.stdin.end();

    await new Promise((resolve, reject) => {
      ff.on('close', (code) => code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}:\n${ffErr.slice(-600)}`)));
    });

    // Generate visual verification contact sheet (16 key frames across the video)
    execFileSync(FFMPEG, [
      '-y', '-i', OUT_MP4,
      '-vf', `fps=16/${DURATION},scale=270:480,drawtext=text='%{pts\\:hms}':x=8:y=8:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.65,tile=4x4`,
      '-frames:v', '1', '-q:v', '3', VERIFY_SHEET
    ], { stdio: 'ignore' });

    const sizeMB = (fs.statSync(OUT_MP4).size / (1024 * 1024)).toFixed(2);
    console.log(`SUCCESS! ${OUT_MP4} (${sizeMB} MB) | Verify sheet: ${VERIFY_SHEET}`);
  } finally {
    await browser.close();
    server.close();
  }
})();
