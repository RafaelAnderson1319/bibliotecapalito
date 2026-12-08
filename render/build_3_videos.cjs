const fs = require('fs');
const http = require('http');
const path = require('path');
const { spawn, execFileSync } = require('child_process');
const { createRequire } = require('module');

const renderReq = createRequire('C:/Users/MANUTENCAO/.gemini/antigravity/scratch/motion-video-library/render/package.json');
const analysisReq = createRequire('C:/Users/MANUTENCAO/.gemini/antigravity/scratch/motion-video-library/analysis/package.json');
const { MsEdgeTTS, OUTPUT_FORMAT, ProsodyOptions } = renderReq('msedge-tts');
const puppeteer = renderReq('puppeteer-core');
const FFMPEG = analysisReq('ffmpeg-static');

const PROJECTS = require('./projects_3_videos.cjs');
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'output');
fs.mkdirSync(OUT_DIR, { recursive: true });

const SAMPLE_RATE = 44100;

// Multi-voice cast anchored on @doutornox native PT-BR staccato storytelling profile!
const VOICES = {
  narrator: { name: 'pt-BR-AntonioNeural',             pitch: '-2Hz', eq: 'highpass=f=80,equalizer=f=180:t=q:w=1.2:g=2.2,equalizer=f=3200:t=q:w=1.2:g=2.2' },
  boss:     { name: 'pt-BR-AntonioNeural',             pitch: '+7Hz', eq: 'highpass=f=115,equalizer=f=2600:t=q:w=1.2:g=3.0' },
  elder:    { name: 'en-US-BrianMultilingualNeural',   pitch: '-5Hz', eq: 'highpass=f=70,equalizer=f=150:t=q:w=1.1:g=3.0' },
  female:   { name: 'pt-BR-ThalitaMultilingualNeural', pitch: '-2Hz', eq: 'highpass=f=90,equalizer=f=3200:t=q:w=1.2:g=1.8' }
};

function readWavMonoFloat(wavPath) {
  const buf = fs.readFileSync(wavPath);
  let offset = 12, dataOffset = -1, dataSize = 0;
  while (offset + 8 <= buf.length) {
    const id = buf.toString('ascii', offset, offset + 4);
    const size = buf.readUInt32LE(offset + 4);
    if (id === 'data') { dataOffset = offset + 8; dataSize = size; break; }
    offset += 8 + size + (size % 2);
  }
  const count = Math.floor(dataSize / 2);
  const out = new Float32Array(count);
  for (let i = 0; i < count; i++) out[i] = buf.readInt16LE(dataOffset + i * 2) / 32768;
  return out;
}

function writeStereoWav(outPath, left, right) {
  const numSamples = left.length;
  const dataSize = numSamples * 4;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(2, 22);
  header.writeUInt32LE(SAMPLE_RATE, 24);
  header.writeUInt32LE(SAMPLE_RATE * 4, 28);
  header.writeUInt16LE(4, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(dataSize, 40);

  const pcm = Buffer.alloc(dataSize);
  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-1, Math.min(1, Math.tanh(left[i] * 0.96)));
    const r = Math.max(-1, Math.min(1, Math.tanh(right[i] * 0.96)));
    pcm.writeInt16LE(Math.round(l * 32767), i * 4);
    pcm.writeInt16LE(Math.round(r * 32767), i * 4 + 2);
  }
  fs.writeFileSync(outPath, Buffer.concat([header, pcm]));
}

// Subtle urban storytelling bed shifting to gentle emotional piano on Block 4!
function addMusicBed(left, right, totalSec, pianoStartSec) {
  const bpm = 112;
  const beatDur = 60 / bpm;
  const bassNotes = [130.81, 196.00, 146.83, 196.00, 164.81, 196.00, 174.61, 196.00];
  const plucks = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 392.00];
  const pianoChords = [
    [261.63, 329.63, 392.00], // C
    [220.00, 261.63, 329.63], // Am
    [174.61, 220.00, 261.63], // F
    [196.00, 246.94, 293.66]  // G
  ];

  const totalHalfBeats = Math.ceil(totalSec / (beatDur / 2));
  for (let b = 0; b < totalHalfBeats; b++) {
    const t0 = b * (beatDur / 2);
    if (t0 >= totalSec) break;
    const idx0 = Math.round(t0 * SAMPLE_RATE);

    if (t0 >= pianoStartSec) {
      // Soft emotional piano chord every 2 beats
      if (b % 4 === 0) {
        const ch = pianoChords[Math.floor(b / 4) % pianoChords.length];
        const len = Math.round(1.15 * SAMPLE_RATE);
        for (let n = 0; n < len && idx0 + n < left.length; n++) {
          const dt = n / SAMPLE_RATE;
          const env = Math.min(1, dt / 0.015) * Math.exp(-dt * 2.2);
          let s = 0;
          for (const f of ch) s += (Math.sin(2 * Math.PI * f * dt) + 0.2 * Math.sin(4 * Math.PI * f * dt)) / ch.length;
          const v = s * env * 0.032;
          left[idx0 + n] += v; right[idx0 + n] += v;
        }
      }
      continue;
    }

    if (b % 2 === 0) {
      const f = bassNotes[(b / 2) % bassNotes.length];
      const len = Math.round(0.24 * SAMPLE_RATE);
      for (let n = 0; n < len && idx0 + n < left.length; n++) {
        const dt = n / SAMPLE_RATE;
        const env = Math.min(1, dt / 0.01) * Math.exp(-dt * 11);
        const v = (Math.sin(2 * Math.PI * f * dt) * 0.75 + Math.sin(4 * Math.PI * f * dt) * 0.25) * env * 0.032;
        left[idx0 + n] += v; right[idx0 + n] += v;
      }
    }
    const pf = plucks[b % plucks.length];
    const plen = Math.round(0.16 * SAMPLE_RATE);
    for (let n = 0; n < plen && idx0 + n < left.length; n++) {
      const dt = n / SAMPLE_RATE;
      const env = Math.min(1, dt / 0.005) * Math.exp(-dt * 18);
      const v = Math.sin(2 * Math.PI * pf * dt) * env * 0.015;
      left[idx0 + n] += v; right[idx0 + n] += v;
    }
  }
}

function addSfx(left, right, startSec, type, totalSamples) {
  const startIdx = Math.round(startSec * SAMPLE_RATE);
  let seed = (startIdx * 1103515245 + 12345) >>> 0;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return (seed / 0xffffffff) * 2 - 1; };
  const durs = { boom: 0.42, stamp: 0.28, whoosh: 0.22, pop: 0.12, ding: 0.38, chime: 0.42, honk: 0.26, thud: 0.22, tear: 0.30, slideDown: 0.28, tada: 0.75 };
  const dur = durs[type] || 0.22;
  const len = Math.round(dur * SAMPLE_RATE);
  let phase = 0, lp = 0;

  for (let n = 0; n < len && startIdx + n < totalSamples; n++) {
    const t = n / SAMPLE_RATE, u = n / len;
    let val = 0;
    if (type === 'boom' || type === 'stamp') {
      const f = 128 * Math.pow(36 / 128, Math.min(1, t / 0.26));
      phase += (2 * Math.PI * f) / SAMPLE_RATE;
      val = (Math.tanh(Math.sin(phase) * 1.7) + (type === 'stamp' ? rand() * 0.35 : 0)) * Math.exp(-t * 8.5) * 0.24;
    } else if (type === 'whoosh' || type === 'tear') {
      lp += (type === 'tear' ? 0.35 : (0.05 + 0.3 * Math.sin(Math.PI * u))) * (rand() - lp);
      val = lp * Math.sin(Math.PI * u) * (type === 'tear' ? 0.26 : 0.15);
    } else if (type === 'pop') {
      phase += (2 * Math.PI * (380 + 460 * u)) / SAMPLE_RATE;
      val = Math.sin(phase) * Math.exp(-t * 26) * 0.18;
    } else if (type === 'ding' || type === 'chime') {
      const f0 = type === 'chime' ? 880 : 1046.5;
      val = (Math.sin(2 * Math.PI * f0 * t) * 0.6 + Math.sin(2 * Math.PI * f0 * 1.5 * t) * 0.4) * Math.exp(-t * 6.5) * 0.18;
    } else if (type === 'honk') {
      val = Math.tanh((Math.sin(2 * Math.PI * 370 * t) + Math.sin(2 * Math.PI * 466 * t)) * 1.6) * Math.sin(Math.PI * u) * 0.13;
    } else if (type === 'thud') {
      phase += (2 * Math.PI * (120 * Math.exp(-t * 14))) / SAMPLE_RATE;
      val = (Math.sin(phase) * 0.7 + rand() * 0.3) * Math.exp(-t * 16) * 0.19;
    } else if (type === 'slideDown') {
      const f = 620 * Math.pow(150 / 620, u);
      phase += (2 * Math.PI * f) / SAMPLE_RATE;
      val = Math.sin(phase) * Math.sin(Math.PI * u) * 0.16;
    } else if (type === 'tada') {
      const notes = t < 0.14 ? [523.25, 659.25] : [523.25, 659.25, 783.99, 1046.5];
      let s = 0; for (const f of notes) s += Math.sin(2 * Math.PI * f * t) / notes.length;
      val = s * Math.min(1, t / 0.01) * Math.exp(-Math.max(0, t - 0.14) * 3.8) * 0.25;
    }
    left[startIdx + n] += val; right[startIdx + n] += val;
  }
}

async function synthVoiceWithWords(text, speakerKey, rate, outWav, outWordsJson, tmpDir) {
  if (fs.existsSync(outWav) && fs.existsSync(outWordsJson) && fs.statSync(outWav).size > 2000) {
    return JSON.parse(fs.readFileSync(outWordsJson, 'utf8'));
  }
  fs.mkdirSync(tmpDir, { recursive: true });
  const v = VOICES[speakerKey] || VOICES.narrator;
  let lastErr = null;
  for (let attempt = 1; attempt <= 4; attempt++) {
    const tts = new MsEdgeTTS();
    try {
      await tts.setMetadata(v.name, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, { wordBoundaryEnabled: true });
      const opts = new ProsodyOptions();
      opts.rate = rate; opts.pitch = v.pitch;
      const res = await tts.toFile(tmpDir, text, opts);
      tts.close();

      const rawMeta = JSON.parse(fs.readFileSync(res.metadataFilePath, 'utf8'));
      const rawWords = (rawMeta.Metadata || [])
        .filter(m => m.Type === 'WordBoundary' && m.Data && m.Data.text && m.Data.text.Text)
        .map(m => ({
          word: m.Data.text.Text,
          offsetSec: m.Data.Offset / 1e7,
          durSec: m.Data.Duration / 1e7
        }));

      // Deterministic exact trim using wordBoundary timestamps (ZERO blind silenceremove drift!)
      const firstOff = rawWords.length ? rawWords[0].offsetSec : 0;
      const lastEnd = rawWords.length ? (rawWords[rawWords.length - 1].offsetSec + rawWords[rawWords.length - 1].durSec) : 0;
      const trimStart = Math.max(0, firstOff - 0.025);
      const trimEnd = lastEnd > 0 ? (lastEnd + 0.09) : 0;

      const ffArgs = ['-y', '-i', res.audioFilePath];
      if (trimStart > 0.001) ffArgs.push('-ss', trimStart.toFixed(4));
      if (trimEnd > trimStart + 0.1) ffArgs.push('-to', trimEnd.toFixed(4));
      ffArgs.push(
        '-af', `${v.eq},acompressor=threshold=-18dB:ratio=2.8:attack=8:release=70,loudnorm=I=-16:TP=-2.0`,
        '-ar', String(SAMPLE_RATE), '-ac', '1', '-c:a', 'pcm_s16le',
        outWav
      );
      execFileSync(FFMPEG, ffArgs, { stdio: 'ignore' });

      const alignedWords = rawWords.map(w => ({
        word: w.word,
        s: Number(Math.max(0, w.offsetSec - trimStart).toFixed(4)),
        e: Number(Math.max(0.02, (w.offsetSec - trimStart) + w.durSec).toFixed(4))
      }));
      fs.writeFileSync(outWordsJson, JSON.stringify(alignedWords, null, 2));
      return alignedWords;
    } catch (err) {
      lastErr = err;
      try { tts.close(); } catch {}
      await new Promise(r => setTimeout(r, 600 * attempt));
    }
  }
  throw lastErr;
}

// Group word-level events into clean 2-word karaoke chunks (breaking cleanly on pauses > 0.22s!)
function buildCaptionGroups(globalWords, isQuote) {
  const groups = [];
  let cur = [];
  for (let i = 0; i < globalWords.length; i++) {
    const w = globalWords[i];
    const prev = cur.length ? cur[cur.length - 1] : null;
    const gap = prev ? (w.s - prev.e) : 0;
    const shouldBreak = cur.length >= 2 || (prev && gap > 0.22) || (cur.length >= 1 && (cur[0].display.length + w.display.length > 18));
    if (shouldBreak && cur.length) {
      groups.push({ s: cur[0].s, e: cur[cur.length - 1].e + 0.08, isQuote, words: cur });
      cur = [];
    }
    cur.push(w);
  }
  if (cur.length) groups.push({ s: cur[0].s, e: cur[cur.length - 1].e + 0.10, isQuote, words: cur });
  // Prevent any tiny overlap between consecutive groups
  for (let i = 0; i < groups.length - 1; i++) {
    if (groups[i].e > groups[i + 1].s) groups[i].e = Number((groups[i + 1].s - 0.005).toFixed(4));
  }
  return groups;
}

function startStaticServer() {
  const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.json': 'application/json' };
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const fullPath = path.join(ROOT, path.normalize(urlPath).replace(/^(\.\.[/\\])+/, ''));
      if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
        res.writeHead(200, { 'Content-Type': MIME[path.extname(fullPath)] || 'application/octet-stream' });
        fs.createReadStream(fullPath).pipe(res);
      } else { res.writeHead(404); res.end('404'); }
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

(async () => {
  const server = await startStaticServer();
  const port = server.address().port;
  const chromePath = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
    ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars']
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 360, height: 640, deviceScaleFactor: 3 });
    await page.goto(`http://127.0.0.1:${port}/render/blocky_engine.html`, { waitUntil: 'networkidle0', timeout: 30000 });

    for (const proj of PROJECTS) {
      console.log(`\n========== BUILDING ${proj.id} (${proj.title}) ==========`);
      const workDir = path.join(__dirname, 'blocky_builds_sync', proj.id);
      fs.mkdirSync(workDir, { recursive: true });

      let cursor = 0.0;
      const scenes = [];
      const captionGroups = [];
      const voiceTracks = [];
      const sfxCues = [];
      let pianoStartSec = 42.0;
      let pianoFound = false;

      for (let i = 0; i < proj.segments.length; i++) {
        const seg = proj.segments[i];
        const wavPath = path.join(workDir, `seg_${i}.wav`);
        const wordsJson = path.join(workDir, `seg_${i}_words.json`);
        const localWords = await synthVoiceWithWords(seg.text, seg.speaker, seg.rate, wavPath, wordsJson, path.join(workDir, `tmp_${i}`));
        const samples = readWavMonoFloat(wavPath);
        const voDur = samples.length / SAMPLE_RATE;

        const segStart = cursor;
        const voStart = segStart + 0.03;
        const segDur = voDur + seg.padAfter + 0.03;
        if (!pianoFound && seg.block >= proj.pianoStartBlock) { pianoStartSec = segStart; pianoFound = true; }
        voiceTracks.push({ voStart, samples });

        // Build exact millisecond global word events (adding quotes cleanly on character dialogue)
        const isQuote = seg.speaker !== 'narrator';
        const globalWords = localWords.map((w, idx) => {
          let display = w.word;
          if (isQuote && idx === 0) display = '“' + display;
          if (isQuote && idx === localWords.length - 1) display = display + '”';
          return {
            display,
            s: Number((voStart + w.s).toFixed(4)),
            e: Number((voStart + w.e).toFixed(4))
          };
        });
        captionGroups.push(...buildCaptionGroups(globalWords, isQuote));

        // Align sub-scenes cleanly to spoken voice duration (last sub-scene holds the dramatic pause!)
        let subCursor = segStart;
        for (let k = 0; k < seg.subs.length; k++) {
          const sub = seg.subs[k];
          const dur = k === seg.subs.length - 1
            ? Number(((segStart + segDur) - subCursor).toFixed(3))
            : Number((voDur * sub.share).toFixed(3));
          const s = Number(subCursor.toFixed(3));
          const e = Number((subCursor + dur).toFixed(3));
          subCursor = e;
          scenes.push({ s, e, dur: Number((e - s).toFixed(3)), text: sub.text, visual: sub.visual });
          if (sub.sfx) sfxCues.push([Number((s + 0.03).toFixed(3)), sub.sfx]);
        }
        cursor = Number((segStart + segDur).toFixed(3));
      }

      const totalSec = cursor;
      const totalSamples = Math.round(totalSec * SAMPLE_RATE);
      const left = new Float32Array(totalSamples);
      const right = new Float32Array(totalSamples);
      addMusicBed(left, right, totalSec, pianoStartSec);
      for (const [t, type] of sfxCues) addSfx(left, right, t, type, totalSamples);
      for (const vt of voiceTracks) {
        const idx0 = Math.round(vt.voStart * SAMPLE_RATE);
        for (let n = 0; n < vt.samples.length && idx0 + n < totalSamples; n++) {
          left[idx0 + n] = left[idx0 + n] * 0.45 + vt.samples[n] * 0.98;
          right[idx0 + n] = right[idx0 + n] * 0.45 + vt.samples[n] * 0.98;
        }
      }

      const masterWav = path.join(workDir, 'master.wav');
      writeStereoWav(masterWav, left, right);
      const projectJson = { id: proj.id, title: proj.title, duration: totalSec, sceneCount: scenes.length, captionGroupCount: captionGroups.length, scenes, captionGroups };
      fs.writeFileSync(path.join(workDir, 'timeline.json'), JSON.stringify(projectJson, null, 2));

      console.log(`  Audio+WordSync ready: ${totalSec.toFixed(2)}s | ${scenes.length} scenes | ${captionGroups.length} exact caption groups. Rendering MP4...`);
      await page.evaluate((p) => { window.__SET_PROJECT__(p); window.__RENDER_AT__(0); }, projectJson);

      const FPS = 30;
      const TOTAL_FRAMES = Math.ceil(FPS * totalSec);
      const outMp4 = path.join(OUT_DIR, `${proj.id}.mp4`);
      const verifyJpg = path.join(OUT_DIR, `verify_${proj.id}.jpg`);

      const ff = spawn(FFMPEG, [
        '-y', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', String(FPS), '-i', 'pipe:0',
        '-i', masterWav,
        '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p',
        '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-movflags', '+faststart',
        '-t', String(totalSec), outMp4
      ], { stdio: ['pipe', 'ignore', 'pipe'] });

      let ffErr = '';
      ff.stderr.on('data', d => { ffErr += d.toString(); });
      const t0 = Date.now();
      for (let f = 0; f < TOTAL_FRAMES; f++) {
        await page.evaluate((tm) => window.__RENDER_AT__(tm), f / FPS);
        const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
        if (f % 300 === 0 || f === TOTAL_FRAMES - 1) {
          console.log(`    [${proj.id}] Frame ${f + 1}/${TOTAL_FRAMES} (${Math.round(((f + 1) / TOTAL_FRAMES) * 100)}%) | ${((Date.now() - t0) / 1000).toFixed(1)}s`);
        }
      }
      ff.stdin.end();
      await new Promise((resolve, reject) => ff.on('close', c => c === 0 ? resolve() : reject(new Error(ffErr.slice(-500)))));

      execFileSync(FFMPEG, [
        '-y', '-i', outMp4,
        '-vf', `fps=16/${totalSec},scale=270:480,drawtext=text='%{pts\\:hms}':x=8:y=8:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.65,tile=4x4`,
        '-frames:v', '1', '-q:v', '3', verifyJpg
      ], { stdio: 'ignore' });

      const sizeMB = (fs.statSync(outMp4).size / (1024 * 1024)).toFixed(2);
      console.log(`  DONE ${proj.id}.mp4 (${sizeMB} MB) | verify: ${verifyJpg}`);
    }
    console.log('\nALL 3 VIDEOS RENDERED SUCCESSFULLY!');
  } finally {
    await browser.close();
    server.close();
  }
})();
