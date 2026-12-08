# Biblioteca Palito — Stickman 3D & 2D Blocky Explainer Library

Biblioteca completa de engenharia reversa frame a frame, roteiros (históricos e atuais), expressões, curvas de movimento, perfis vocais e motores de renderização `1080×1920 @ 30fps` cobrindo os **dois estilos validados**:
1. **Stickman-Cápsula 2.5D/3D** (cabeça branca redonda + membros palito flexíveis + humor físico)
2. **2D Blocky Vetorial ("Testa Zerada" / `@doutornox`)** (retângulos arredondados, contorno monoline `#2A2633`, painéis/HUD flutuantes, carimbos e legendas coloridas `SUB-BLOCKY`)

---

## Estrutura do Repositório

```text
├── README.md
├── .gitignore
├── library/                                      # Biblioteca técnica completa
│   ├── INDEX.md                                  # Índice mestre
│   ├── library.json                              # Base estruturada em JSON
│   ├── 01_frame_by_frame_breakdowns/             # Decupagem dos 3 vídeos 3D de referência
│   │   ├── video1_target_fixation.md
│   │   ├── video2_rollercoaster_loop.md
│   │   └── video3_railroad_gaps.md
│   ├── 02_characters_lineart_and_expressions.md  # Anatomia Stickman-Cápsula + 22 expressões (EXP-01..22)
│   ├── 03_scenes_environments_colors_and_vfx.md  # Cenários, paletas HEX (PAL-01..06) e VFX
│   ├── 04_movements_cameras_and_transitions.md   # Atuação (ACT), câmeras (CAM) e transições (TRN)
│   ├── 05_narration_speech_audio_and_subtitles.md# Fórmula 4 pilares, perfil vocal VO-REF-PTBR, SUB-01 e SFX
│   ├── 06_motion_graphs_and_curves.md            # 12 curvas de movimento (CRV-01..12)
│   └── 07_estilo_2d_blocky_testa_zerada.md       # Estilo 2D Blocky ("Testa Zerada" / @doutornox)
├── scripts/
│   ├── roteiro_01_maratona_1904.md               # Maratona Olímpica 1904 (48 cenas)
│   ├── roteiro_02_caca_proprios_tiros_1956.md    # Piloto que abateu o próprio caça (1956)
│   ├── roteiro_03_cafe_faria_lima_2025.md        # Café de R$ 2 — Faria Lima (2025)
│   ├── roteiro_04_vaga_condominio_2025.md        # A Vaga VIP — Curitiba (2025)
│   └── roteiro_05_entregador_restaurante_2026.md # Gorjeta R$ 0 — Belo Horizonte (2026)
├── analysis/
│   ├── extract_all.mjs                           # Script Node + ffmpeg para extração frame a frame
│   └── extracted/summary.json                    # Metadados, cortes, loudness e paletas extraídas
├── render/
│   ├── stage_maratona.html                       # Motor Canvas Stickman-Cápsula (1080x1920)
│   ├── make_audio_maratona.cjs                   # Áudio + SFX (Maratona)
│   ├── render_maratona.cjs                       # Renderizador MP4 (Maratona)
│   ├── blocky_engine.html                        # Motor Vetorial 2D Blocky reutilizável ("Testa Zerada")
│   ├── projects_3_videos.cjs                     # Cenas declarativas dos 3 vídeos atuais
│   └── build_3_videos.cjs                        # Pipeline em lote de voz + trilha + SFX + render MP4
└── output/
    ├── verify_sheet_maratona_v3.jpg
    ├── verify_video_01_cafe_faria_lima.jpg
    ├── verify_video_02_vaga_condominio.jpg
    └── verify_video_03_entregador_gorjeta.jpg
```
