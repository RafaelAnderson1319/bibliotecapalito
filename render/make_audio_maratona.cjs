const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { createRequire } = require('module');

const renderReq = createRequire('C:/Users/MANUTENCAO/.gemini/antigravity/scratch/motion-video-library/render/package.json');
const analysisReq = createRequire('C:/Users/MANUTENCAO/.gemini/antigravity/scratch/motion-video-library/analysis/package.json');
const { MsEdgeTTS, OUTPUT_FORMAT, ProsodyOptions } = renderReq('msedge-tts');
const FFMPEG = analysisReq('ffmpeg-static');

const WORK_DIR = path.join(__dirname, 'audio_build_v3_brian');
fs.mkdirSync(WORK_DIR, { recursive: true });

// Perfil Vocal Validado (VO-REF-PTBR): Barítono masculino calmo, grave e aveludado
const VOICE = 'en-US-BrianMultilingualNeural';
const PITCH = '-4Hz';
const SAMPLE_RATE = 44100;

// Ritmo calmo/seguro com pausas dramáticas intencionais (0.20s - 0.28s) antes das viradas!
const SEGMENTS = [
  {
    id: 0, block: 1, rate: 1.12, padAfter: 0.22,
    text: 'Ele venceu a maratona olímpica tomando veneno de rato.',
    subScenes: [
      { sceneId: 1, share: 0.54, text: 'Ele venceu a maratona olímpica', sfx: 'whoosh' },
      { sceneId: 2, share: 0.46, text: 'tomando veneno de rato.', sfx: 'gulp' }
    ]
  },
  {
    id: 1, block: 1, rate: 1.10, padAfter: 0.26,
    text: 'E só ganhou... porque o primeiro chegou de carro.',
    subScenes: [
      { sceneId: 3, share: 0.42, text: 'E só ganhou...', sfx: 'ding' },
      { sceneId: 4, share: 0.58, text: 'porque o primeiro chegou de carro.', sfx: 'honk' }
    ]
  },
  {
    id: 2, block: 2, rate: 1.10, padAfter: 0.16,
    text: 'Mil novecentos e quatro. St. Louis. Três da tarde.',
    subScenes: [
      { sceneId: 5, share: 0.58, text: '1904. St. Louis, EUA.', sfx: 'boom' },
      { sceneId: 6, share: 0.42, text: 'Três da tarde.', sfx: 'bell' }
    ]
  },
  {
    id: 3, block: 2, rate: 1.12, padAfter: 0.16,
    text: 'Trinta e dois graus. Trinta e dois corredores largam na poeira.',
    subScenes: [
      { sceneId: 7, share: 0.42, text: 'Calor de 32 graus.', sfx: 'heat' },
      { sceneId: 8, share: 0.58, text: '32 corredores na poeira.', sfx: 'gunshot' }
    ]
  },
  {
    id: 4, block: 2, rate: 1.13, padAfter: 0.22,
    text: 'O organizador deixou só um poço de água em quarenta quilômetros, pra testar desidratação de propósito.',
    subScenes: [
      { sceneId: 9, share: 0.30, text: 'O organizador teve uma ideia:', sfx: 'pop' },
      { sceneId: 10, share: 0.36, text: 'só 1 poço em 40 km,', sfx: 'ding' },
      { sceneId: 11, share: 0.34, text: 'pra testar desidratação.', sfx: 'thud' }
    ]
  },
  {
    id: 5, block: 3, rate: 1.14, padAfter: 0.16,
    text: 'Carros levantaram nuvens de terra. Ninguém respirava, e metade desistiu cedo.',
    subScenes: [
      { sceneId: 12, share: 0.38, text: 'Carros levantaram poeira.', sfx: 'whoosh' },
      { sceneId: 13, share: 0.28, text: 'Ninguém respirava', sfx: 'cough' },
      { sceneId: 14, share: 0.34, text: 'e metade desistiu cedo.', sfx: 'thud' }
    ]
  },
  {
    id: 6, block: 3, rate: 1.14, padAfter: 0.16,
    text: 'Um cubano veio de calça social, cortou com tesoura e saiu correndo.',
    subScenes: [
      { sceneId: 15, share: 0.38, text: 'Um cubano veio de calça social,', sfx: 'pop' },
      { sceneId: 16, share: 0.34, text: 'cortou com tesoura', sfx: 'snip' },
      { sceneId: 17, share: 0.28, text: 'e saiu correndo!', sfx: 'boing' }
    ]
  },
  {
    id: 7, block: 3, rate: 1.13, padAfter: 0.18,
    text: 'Sentiu fome, comeu maçãs podres, teve dor de barriga e dormiu na pista.',
    subScenes: [
      { sceneId: 18, share: 0.22, text: 'Sentiu fome,', sfx: 'pop' },
      { sceneId: 19, share: 0.28, text: 'comeu maçãs podres,', sfx: 'crunch' },
      { sceneId: 20, share: 0.25, text: 'teve dor de barriga', sfx: 'slideDown' },
      { sceneId: 21, share: 0.25, text: 'e dormiu na pista.', sfx: 'snore' }
    ]
  },
  {
    id: 8, block: 3, rate: 1.14, padAfter: 0.16,
    text: 'Outro corredor foi perseguido por cães selvagens por dois quilômetros fora da rota.',
    subScenes: [
      { sceneId: 22, share: 0.30, text: 'Outro corredor corria firme,', sfx: 'whoosh' },
      { sceneId: 23, share: 0.36, text: 'foi perseguido por cães', sfx: 'bark' },
      { sceneId: 24, share: 0.34, text: '2 km fora da rota.', sfx: 'boing' }
    ]
  },
  {
    id: 9, block: 3, rate: 1.14, padAfter: 0.16,
    text: 'Já o favorito, Fred Lorz, desistiu no quilômetro catorze, pegou carona e passou acenando.',
    subScenes: [
      { sceneId: 25, share: 0.25, text: 'O favorito, Fred Lorz,', sfx: 'pop' },
      { sceneId: 26, share: 0.26, text: 'desistiu no km 14,', sfx: 'thud' },
      { sceneId: 27, share: 0.24, text: 'pegou carona de carro', sfx: 'honk' },
      { sceneId: 28, share: 0.25, text: 'e passou acenando.', sfx: 'whoosh' }
    ]
  },
  {
    id: 10, block: 3, rate: 1.14, padAfter: 0.18,
    text: 'O carro quebrou perto do estádio. Fred desceu trotando, e a plateia explodiu aplaudindo.',
    subScenes: [
      { sceneId: 29, share: 0.34, text: 'O carro quebrou perto do estádio.', sfx: 'crash' },
      { sceneId: 30, share: 0.32, text: 'Fred desceu trotando', sfx: 'pop' },
      { sceneId: 31, share: 0.34, text: 'e a plateia explodiu!', sfx: 'cheer' }
    ]
  },
  {
    id: 11, block: 3, rate: 1.12, padAfter: 0.28,
    text: 'Posou com a filha do presidente. Só que todo mundo viu o carro. Fred disse que era piada... e foi expulso.',
    subScenes: [
      { sceneId: 32, share: 0.28, text: 'Posou com a filha do presidente.', sfx: 'flash' },
      { sceneId: 33, share: 0.24, text: 'Mas viram o carro!', sfx: 'scratch' },
      { sceneId: 34, share: 0.25, text: 'Disse que era piada...', sfx: 'slideDown' },
      { sceneId: 35, share: 0.23, text: 'e foi expulso!', sfx: 'whistle' }
    ]
  },
  {
    id: 12, block: 4, rate: 1.10, padAfter: 0.20,
    text: 'Então surgiu o líder real: Thomas Hicks, quase desmaiando. Sem antidoping na época,',
    subScenes: [
      { sceneId: 36, share: 0.36, text: 'Surgiu o líder: Thomas Hicks.', sfx: 'boom' },
      { sceneId: 37, share: 0.31, text: 'Ele quase desmaiava.', sfx: 'whoosh' },
      { sceneId: 38, share: 0.33, text: 'Sem antidoping na época,', sfx: 'stamp' }
    ]
  },
  {
    id: 13, block: 4, rate: 1.10, padAfter: 0.20,
    text: 'os treinadores deram estricnina... veneno de rato... com clara de ovo crua.',
    subScenes: [
      { sceneId: 39, share: 0.36, text: 'deram estricnina —', sfx: 'pop' },
      { sceneId: 40, share: 0.30, text: 'veneno de rato —', sfx: 'boom' },
      { sceneId: 41, share: 0.34, text: 'com clara de ovo crua.', sfx: 'crunch' }
    ]
  },
  {
    id: 14, block: 4, rate: 1.12, padAfter: 0.20,
    text: 'Ele caiu de novo. Dobraram a dose com conhaque, e Hicks começou a alucinar.',
    subScenes: [
      { sceneId: 42, share: 0.34, text: 'Caiu de novo: 2× dose!', sfx: 'thud' },
      { sceneId: 43, share: 0.32, text: 'Empurraram conhaque,', sfx: 'gulp' },
      { sceneId: 44, share: 0.34, text: 'e ele começou a alucinar.', sfx: 'trippy' }
    ]
  },
  {
    id: 15, block: 4, rate: 1.08, padAfter: 0.45,
    text: 'Cruzou carregado no ar, com os pés sem tocar o chão. Quase morreu ali... mas levou o ouro olímpico oficial.',
    subScenes: [
      { sceneId: 45, share: 0.24, text: 'Cruzou carregado no ar,', sfx: 'whoosh' },
      { sceneId: 46, share: 0.25, text: 'pés sem tocar o chão.', sfx: 'snap' },
      { sceneId: 47, share: 0.23, text: 'Quase morreu ali...', sfx: 'thud' },
      { sceneId: 48, share: 0.28, text: 'mas levou o ouro oficial!', sfx: 'tada' }
    ]
  }
];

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

// Subtle, suspenseful storytelling bed (quieter like the reference video so the baritone voice shines!)
function addStorytellingMusicBed(left, right, totalSec, twistStartSec) {
  const bpm = 114;
  const beatDur = 60 / bpm;
  const bassNotes = [130.81, 196.00, 146.83, 196.00, 164.81, 196.00, 174.61, 196.00];
  const plucks = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 392.00];
  const minorPlucks = [440.00, 523.25, 659.25, 587.33, 493.88, 523.25, 440.00, 329.63];

  const totalBeats = Math.ceil(totalSec / (beatDur / 2));
  for (let b = 0; b < totalBeats; b++) {
    const t0 = b * (beatDur / 2);
    if (t0 >= totalSec) break;
    const isTwist = t0 >= twistStartSec;
    const idx0 = Math.round(t0 * SAMPLE_RATE);

    if (b % 2 === 0) {
      const f = bassNotes[(b / 2) % bassNotes.length] * (isTwist ? 0.89 : 1);
      const len = Math.round(0.24 * SAMPLE_RATE);
      for (let n = 0; n < len && idx0 + n < left.length; n++) {
        const dt = n / SAMPLE_RATE;
        const env = Math.min(1, dt / 0.01) * Math.exp(-dt * 11);
        const v = (Math.sin(2 * Math.PI * f * dt) * 0.75 + Math.sin(4 * Math.PI * f * dt) * 0.25) * env * 0.036;
        left[idx0 + n] += v;
        right[idx0 + n] += v;
      }
    }

    const scale = isTwist ? minorPlucks : plucks;
    const pf = scale[b % scale.length];
    const plen = Math.round(0.18 * SAMPLE_RATE);
    const pan = (b % 2 === 0) ? 0.86 : 1.14;
    for (let n = 0; n < plen && idx0 + n < left.length; n++) {
      const dt = n / SAMPLE_RATE;
      const env = Math.min(1, dt / 0.005) * Math.exp(-dt * 18);
      const v = (Math.sin(2 * Math.PI * pf * dt) + 0.2 * Math.sin(6 * Math.PI * pf * dt)) * env * 0.017;
      left[idx0 + n] += v * pan;
      right[idx0 + n] += v * (2 - pan);
    }
  }
}

function addSfx(left, right, startSec, type, totalSamples) {
  const startIdx = Math.round(startSec * SAMPLE_RATE);
  let seed = (startIdx * 1103515245 + 12345) >>> 0;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return (seed / 0xffffffff) * 2 - 1; };

  const durs = {
    boom: 0.45, whoosh: 0.24, pop: 0.12, ding: 0.40, bell: 0.55,
    honk: 0.28, gunshot: 0.32, thud: 0.22, snip: 0.18, boing: 0.30,
    crunch: 0.18, slideDown: 0.28, snore: 0.38, bark: 0.24, crash: 0.42,
    cheer: 0.65, flash: 0.20, scratch: 0.22, whistle: 0.32, stamp: 0.26,
    gulp: 0.22, trippy: 0.55, snap: 0.10, tada: 0.75, heat: 0.35, cough: 0.22
  };
  const dur = durs[type] || 0.22;
  const len = Math.round(dur * SAMPLE_RATE);
  let phase = 0, lp = 0;

  for (let n = 0; n < len && startIdx + n < totalSamples; n++) {
    const t = n / SAMPLE_RATE;
    const u = n / len;
    let val = 0;
    if (type === 'boom' || type === 'stamp') {
      const f = 130 * Math.pow(36 / 130, Math.min(1, t / 0.28));
      phase += (2 * Math.PI * f) / SAMPLE_RATE;
      val = (Math.tanh(Math.sin(phase) * 1.8) + (type === 'stamp' ? rand() * 0.35 : 0)) * Math.exp(-t * 8.5) * 0.24;
    } else if (type === 'whoosh' || type === 'heat') {
      lp += (0.05 + 0.3 * Math.sin(Math.PI * u)) * (rand() - lp);
      val = lp * Math.sin(Math.PI * u) * 0.15;
    } else if (type === 'pop' || type === 'gulp') {
      const f = type === 'gulp' ? (220 + 380 * Math.sin(Math.PI * u)) : (360 + 480 * u);
      phase += (2 * Math.PI * f) / SAMPLE_RATE;
      val = Math.sin(phase) * Math.exp(-t * 24) * 0.17;
    } else if (type === 'ding' || type === 'bell') {
      const f0 = type === 'bell' ? 660 : 1046.5;
      val = (Math.sin(2 * Math.PI * f0 * t) * 0.6 + Math.sin(2 * Math.PI * f0 * 1.5 * t) * 0.35) * Math.exp(-t * 6.5) * 0.17;
    } else if (type === 'honk') {
      const env = Math.sin(Math.PI * u);
      val = Math.tanh((Math.sin(2 * Math.PI * 370 * t) + Math.sin(2 * Math.PI * 466 * t)) * 1.6) * env * 0.13;
    } else if (type === 'gunshot' || type === 'crash' || type === 'flash') {
      lp += 0.45 * (rand() - lp);
      val = (rand() * 0.65 + lp * 0.35) * Math.exp(-t * (type === 'crash' ? 7 : 18)) * 0.23;
    } else if (type === 'thud' || type === 'cough') {
      phase += (2 * Math.PI * (120 * Math.exp(-t * 14))) / SAMPLE_RATE;
      val = (Math.sin(phase) * 0.7 + rand() * 0.3) * Math.exp(-t * 16) * 0.19;
    } else if (type === 'snip' || type === 'snap' || type === 'crunch') {
      val = rand() * Math.exp(-t * 36) * 0.19 + Math.sin(2 * Math.PI * 1800 * t) * Math.exp(-t * 45) * 0.10;
    } else if (type === 'boing') {
      const f = 220 + 260 * u + 40 * Math.sin(2 * Math.PI * 18 * t);
      phase += (2 * Math.PI * f) / SAMPLE_RATE;
      val = Math.sin(phase) * Math.exp(-t * 6) * 0.17;
    } else if (type === 'slideDown' || type === 'scratch') {
      const f = 680 * Math.pow(140 / 680, u);
      phase += (2 * Math.PI * f) / SAMPLE_RATE;
      val = Math.tanh(Math.sin(phase) * (type === 'scratch' ? 2.4 : 1.1)) * Math.sin(Math.PI * u) * 0.15;
    } else if (type === 'bark') {
      const f = 240 + 180 * Math.sin(Math.PI * u);
      phase += (2 * Math.PI * f) / SAMPLE_RATE;
      val = (Math.tanh(Math.sin(phase) * 2.2) * 0.7 + rand() * 0.3) * Math.sin(Math.PI * u) * 0.17;
    } else if (type === 'whistle') {
      const f = 2400 + 220 * Math.sin(2 * Math.PI * 28 * t);
      phase += (2 * Math.PI * f) / SAMPLE_RATE;
      val = Math.sin(phase) * Math.sin(Math.PI * u) * 0.12;
    } else if (type === 'cheer') {
      lp += 0.18 * (rand() - lp);
      val = lp * Math.sin(Math.PI * u) * 0.15;
    } else if (type === 'snore') {
      phase += (2 * Math.PI * 95) / SAMPLE_RATE;
      val = Math.tanh(Math.sin(phase) * 2.0) * (0.5 + 0.5 * Math.sin(2 * Math.PI * 16 * t)) * Math.sin(Math.PI * u) * 0.12;
    } else if (type === 'trippy') {
      const f = 420 + 180 * Math.sin(2 * Math.PI * 7 * t);
      phase += (2 * Math.PI * f) / SAMPLE_RATE;
      val = Math.sin(phase) * Math.sin(Math.PI * u) * 0.13;
    } else if (type === 'tada') {
      const notes = t < 0.14 ? [523.25, 659.25] : [523.25, 659.25, 783.99, 1046.5];
      let s = 0;
      for (const f of notes) s += Math.sin(2 * Math.PI * f * t) / notes.length;
      val = s * Math.min(1, t / 0.01) * Math.exp(-Math.max(0, t - 0.14) * 3.8) * 0.24;
    }
    left[startIdx + n] += val;
    right[startIdx + n] += val;
  }
}

async function synthesizeSegment(seg, wavPath) {
  const segDir = path.join(WORK_DIR, `seg_${seg.id}`);
  fs.mkdirSync(segDir, { recursive: true });
  let lastErr = null;
  for (let attempt = 1; attempt <= 4; attempt++) {
    const tts = new MsEdgeTTS();
    try {
      await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      const opts = new ProsodyOptions();
      opts.rate = seg.rate;
      opts.pitch = PITCH;
      const res = await tts.toFile(segDir, seg.text, opts);
      tts.close();

      // Reference-matched warm baritone podcast EQ (+3.5dB @ 150Hz, -1.5dB @ 420Hz, +2dB @ 3.8kHz), ZERO atempo!
      execFileSync(FFMPEG, [
        '-y', '-i', res.audioFilePath,
        '-af', 'silenceremove=start_periods=1:start_silence=0.02:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_silence=0.02:start_threshold=-45dB,areverse,highpass=f=70,equalizer=f=150:t=q:w=1.1:g=3.5,equalizer=f=420:t=q:w=1.5:g=-1.5,equalizer=f=3800:t=q:w=1.2:g=2.0,acompressor=threshold=-18dB:ratio=2.8:attack=8:release=70,loudnorm=I=-16:TP=-2.0',
        '-ar', String(SAMPLE_RATE), '-ac', '1', '-c:a', 'pcm_s16le',
        wavPath
      ], { stdio: 'ignore' });
      return;
    } catch (err) {
      lastErr = err;
      try { tts.close(); } catch {}
      console.log(`   Retry seg_${seg.id} (attempt ${attempt}/4)...`);
      await new Promise(r => setTimeout(r, 600 * attempt));
    }
  }
  throw lastErr;
}

(async () => {
  console.log(`Synthesizing warm deep baritone storytelling narration (${VOICE}, pitch=${PITCH})...`);
  const built = [];
  for (const seg of SEGMENTS) {
    const wavPath = path.join(WORK_DIR, `seg_${seg.id}_clean.wav`);
    await synthesizeSegment(seg, wavPath);
    const samples = readWavMonoFloat(wavPath);
    const voDur = samples.length / SAMPLE_RATE;
    built.push({ ...seg, voDur, samples });
    console.log(`   OK seg_${seg.id} (${voDur.toFixed(2)}s)`);
  }

  let cursor = 0.0;
  const scenes = [];
  const segmentOffsets = [];
  const sfxCues = [];
  let twistStartSec = 44.0;

  for (const seg of built) {
    const segStart = cursor;
    const voStart = segStart + 0.04;
    const segDur = seg.voDur + seg.padAfter + 0.04;
    if (seg.block === 4 && twistStartSec === 44.0) twistStartSec = segStart;
    segmentOffsets.push({ id: seg.id, voStart, samples: seg.samples });

    let subCursor = segStart;
    for (let i = 0; i < seg.subScenes.length; i++) {
      const sub = seg.subScenes[i];
      const dur = i === seg.subScenes.length - 1
        ? Number(((segStart + segDur) - subCursor).toFixed(3))
        : Number((segDur * sub.share).toFixed(3));
      const s = Number(subCursor.toFixed(3));
      const e = Number((subCursor + dur).toFixed(3));
      subCursor = e;

      scenes.push({
        sceneId: sub.sceneId,
        block: seg.block,
        s, e,
        dur: Number((e - s).toFixed(3)),
        text: sub.text,
        sfx: sub.sfx
      });
      if (sub.sfx) sfxCues.push([Number((s + 0.04).toFixed(3)), sub.sfx]);
    }
    cursor = Number((segStart + segDur).toFixed(3));
  }

  const totalSec = cursor;
  const totalSamples = Math.round(totalSec * SAMPLE_RATE);
  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);

  addStorytellingMusicBed(left, right, totalSec, twistStartSec);
  for (const [t, type] of sfxCues) addSfx(left, right, t, type, totalSamples);

  for (const so of segmentOffsets) {
    const startIdx = Math.round(so.voStart * SAMPLE_RATE);
    for (let n = 0; n < so.samples.length && startIdx + n < totalSamples; n++) {
      const idx = startIdx + n;
      left[idx] = left[idx] * 0.45 + so.samples[n] * 0.98;
      right[idx] = right[idx] * 0.45 + so.samples[n] * 0.98;
    }
  }

  const masterWav = path.join(__dirname, 'audio_build', 'audio_maratona.wav');
  writeStereoWav(masterWav, left, right);

  const timelinePath = path.join(__dirname, 'audio_build', 'timeline_maratona.json');
  fs.writeFileSync(timelinePath, JSON.stringify({ duration: totalSec, voice: VOICE, pitch: PITCH, sceneCount: scenes.length, scenes, sfxCues }, null, 2));

  execFileSync(FFMPEG, [
    '-y', '-i', masterWav, '-t', '14', '-b:a', '128k',
    path.join(WORK_DIR, 'check_14s.mp3')
  ], { stdio: 'ignore' });

  const durs = scenes.map(x => x.dur);
  console.log(`DONE! Voice=${VOICE} | Total=${totalSec.toFixed(2)}s | Scenes=${scenes.length} | min=${Math.min(...durs)}s max=${Math.max(...durs)}s`);
})();
