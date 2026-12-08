import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire('C:/Users/MANUTENCAO/.gemini/antigravity/scratch/motion-video-library/analysis/package.json');
const ffmpegPath = require('ffmpeg-static');
const ffprobePath = require('ffprobe-static').path;

const OUT_ROOT = 'C:/Users/MANUTENCAO/.gemini/antigravity/scratch/stickman-3d-explainer-library/analysis/extracted';
fs.mkdirSync(OUT_ROOT, { recursive: true });

const VIDEOS = [
  {
    id: 'video1_target_fixation',
    originalName: 'videoplayback_(3).mp4',
    title: 'Target Fixation (The Lonely Tree)',
    path: 'C:/Users/MANUTENCAO/.gemini/antigravity/brain/b0a329f8-e68b-455d-ab45-42da5e285f27/.user_uploaded/media_1796662766084_830d5fdf.mp4',
  },
  {
    id: 'video2_rollercoaster_loop',
    originalName: 'videoplayback_(4).mp4',
    title: 'Clothoid Roller Coaster Loop',
    path: 'C:/Users/MANUTENCAO/.gemini/antigravity/brain/b0a329f8-e68b-455d-ab45-42da5e285f27/.user_uploaded/media_1796662766084_e76bb1aa.mp4',
  },
  {
    id: 'video3_railroad_gaps',
    originalName: 'videoplayback_(5).mp4',
    title: 'Railroad Thermal Expansion Gaps',
    path: 'C:/Users/MANUTENCAO/.gemini/antigravity/brain/b0a329f8-e68b-455d-ab45-42da5e285f27/.user_uploaded/media_1796662766084_a3ea3f44.mp4',
  },
];

function runFfprobe(filePath) {
  const out = execFileSync(ffprobePath, [
    '-v', 'error',
    '-print_format', 'json',
    '-show_format',
    '-show_streams',
    filePath,
  ], { encoding: 'utf8' });
  return JSON.parse(out);
}

function detectSceneCuts(filePath, threshold = 0.28) {
  const res = spawnSync(ffmpegPath, [
    '-i', filePath,
    '-filter:v', `select='gt(scene,${threshold})',showinfo`,
    '-f', 'null', '-',
  ], { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 });
  const stderr = res.stderr || '';
  const cuts = [];
  const regex = /pts_time:([0-9.]+)/g;
  let m;
  while ((m = regex.exec(stderr)) !== null) {
    cuts.push(Number(parseFloat(m[1]).toFixed(3)));
  }
  return cuts;
}

function detectAudioStats(filePath) {
  const res = spawnSync(ffmpegPath, [
    '-i', filePath,
    '-af', 'volumedetect,silencedetect=noise=-35dB:d=0.18',
    '-f', 'null', '-',
  ], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
  const stderr = res.stderr || '';
  const meanMatch = stderr.match(/mean_volume:\s*([-\d.]+)\s*dB/);
  const maxMatch = stderr.match(/max_volume:\s*([-\d.]+)\s*dB/);
  const silences = [];
  const sRegex = /silence_start:\s*([0-9.]+)[\s\S]*?silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)/g;
  let m;
  while ((m = sRegex.exec(stderr)) !== null) {
    silences.push({
      start: Number(parseFloat(m[1]).toFixed(3)),
      end: Number(parseFloat(m[2]).toFixed(3)),
      duration: Number(parseFloat(m[3]).toFixed(3)),
    });
  }
  return {
    mean_volume_db: meanMatch ? parseFloat(meanMatch[1]) : null,
    max_volume_db: maxMatch ? parseFloat(maxMatch[1]) : null,
    silences,
  };
}

function extractColorPalette(filePath) {
  // Sample 1 frame per second at 64x112 raw RGB24 and compute quantized dominant colors
  const res = spawnSync(ffmpegPath, [
    '-i', filePath,
    '-vf', 'fps=1,scale=48:85',
    '-f', 'rawvideo',
    '-pix_fmt', 'rgb24',
    'pipe:1',
  ], { maxBuffer: 100 * 1024 * 1024 });

  const buf = res.stdout;
  const counts = new Map();
  const step = 3;
  for (let i = 0; i + 2 < buf.length; i += step) {
    const r = buf[i];
    const g = buf[i + 1];
    const b = buf[i + 2];
    // Quantize to 16-level buckets
    const qr = Math.round(r / 16) * 16;
    const qg = Math.round(g / 16) * 16;
    const qb = Math.round(b / 16) * 16;
    const key = `${Math.min(255, qr)},${Math.min(255, qg)},${Math.min(255, qb)}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const total = buf.length / 3;
  const sorted = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 18)
    .map(([key, count]) => {
      const [r, g, b] = key.split(',').map(Number);
      const hex = '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
      return { hex, rgb: [r, g, b], pct: Number(((count / total) * 100).toFixed(2)) };
    });
  return sorted;
}

const summary = [];

for (const v of VIDEOS) {
  console.log(`Processing ${v.id}...`);
  const vDir = path.join(OUT_ROOT, v.id);
  const framesDir = path.join(vDir, 'frames_2fps');
  fs.mkdirSync(framesDir, { recursive: true });

  const probe = runFfprobe(v.path);
  const vStream = probe.streams.find(s => s.codec_type === 'video');
  const aStream = probe.streams.find(s => s.codec_type === 'audio');
  const duration = parseFloat(probe.format.duration);

  const cuts = detectSceneCuts(v.path, 0.28);
  const audio = detectAudioStats(v.path);
  const palette = extractColorPalette(v.path);

  // Extract frames at 2 fps
  execFileSync(ffmpegPath, [
    '-y', '-i', v.path,
    '-vf', 'fps=2',
    '-q:v', '3',
    path.join(framesDir, 'frame_%03d.jpg'),
  ], { stdio: 'ignore' });

  // Build contact sheets (4x5 grids of 20 frames each = 10 seconds per sheet)
  execFileSync(ffmpegPath, [
    '-y', '-i', v.path,
    '-vf', 'fps=2,scale=270:480,drawtext=text=\'%{pts\\:hms}\':x=8:y=8:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.65,tile=5x4',
    '-q:v', '3',
    path.join(vDir, 'sheet_%02d.jpg'),
  ], { stdio: 'ignore' });

  const frameCount = fs.readdirSync(framesDir).length;
  const sheetFiles = fs.readdirSync(vDir).filter(f => f.startsWith('sheet_'));

  const cutIntervals = [];
  const allPoints = [0, ...cuts, duration];
  for (let i = 1; i < allPoints.length; i++) {
    const diff = allPoints[i] - allPoints[i - 1];
    if (diff >= 0.25) cutIntervals.push(Number(diff.toFixed(2)));
  }
  const avgCut = cutIntervals.length
    ? Number((cutIntervals.reduce((a, b) => a + b, 0) / cutIntervals.length).toFixed(2))
    : null;

  summary.push({
    id: v.id,
    originalName: v.originalName,
    title: v.title,
    duration_sec: Number(duration.toFixed(3)),
    width: vStream?.width,
    height: vStream?.height,
    aspect_ratio: vStream ? `${vStream.width}x${vStream.height}` : null,
    fps_raw: vStream?.r_frame_rate,
    avg_fps_raw: vStream?.avg_frame_rate,
    nb_frames: vStream?.nb_frames ? Number(vStream.nb_frames) : null,
    video_codec: vStream?.codec_name,
    audio_codec: aStream?.codec_name,
    audio_sample_rate: aStream?.sample_rate ? Number(aStream.sample_rate) : null,
    audio_channels: aStream?.channels,
    bitrate_kbps: Math.round(Number(probe.format.bit_rate) / 1000),
    scene_cuts_count: cuts.length,
    scene_cuts_sec: cuts,
    avg_shot_duration_sec: avgCut,
    audio_stats: audio,
    top_colors: palette,
    extracted_frames_2fps: frameCount,
    contact_sheets: sheetFiles,
  });
}

fs.writeFileSync(path.join(OUT_ROOT, 'summary.json'), JSON.stringify(summary, null, 2));
console.log('DONE! Summary written.');
