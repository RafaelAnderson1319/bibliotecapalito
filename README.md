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
│   ├── roteiro_05_entregador_restaurante_2026.md # Gorjeta R$ 0 — Belo Horizonte (2026)
│   ├── roteiro_06_wifi_vizinho_2026.md           # A Senha do Wi-Fi — Campinas (2026)
│   ├── roteiro_07_fila_vip_banco_2025.md         # O Chinelo no Banco VIP — Florianópolis (2025)
│   ├── roteiro_08_mecanico_honesto_2026.md       # O Orçamento de R$ 9.000 — Porto Alegre (2026)
│   ├── roteiro_09_marmita_roubada_2026.md        # A Marmita Roubada — São Paulo (2026)
│   ├── roteiro_10_aluguel_dobro_2025.md          # O Aluguel em Dobro — Recife (2025)
│   ├── roteiro_11_barbearia_400_2026.md          # A Barbearia de R$ 400 — Goiânia (2026)
│   └── roteiro_12_retrovisor_12mil_2026.md       # O Retrovisor de R$ 12 Mil — Salvador (2026)
├── analysis/
│   ├── extract_all.mjs                           # Script Node + ffmpeg para extração frame a frame
│   └── extracted/summary.json                    # Metadados, cortes, loudness e paletas extraídas
├── render/
│   ├── stage_maratona.html                       # Motor Canvas Stickman-Cápsula (1080x1920)
│   ├── make_audio_maratona.cjs                   # Áudio + SFX (Maratona)
│   ├── render_maratona.cjs                       # Renderizador MP4 (Maratona)
│   ├── blocky_engine.html                        # Motor Vetorial 2D Blocky reutilizável ("Testa Zerada")
│   ├── projects_3_videos.cjs                     # Cenas declarativas do Lote 1 (vídeos 1–3)
│   ├── build_3_videos.cjs                        # Pipeline em lote (Lote 1) com WordBoundary sync
│   ├── projects_3_videos_lote2.cjs               # Cenas declarativas do Lote 2 (vídeos 4–6)
│   ├── build_lote2.cjs                           # Pipeline em lote (Lote 2) com WordBoundary sync
│   ├── make_covers_lote2.cjs                     # Gerador de capas 1080x1920 (Lote 2)
│   ├── projects_4_videos_lote3.cjs               # Cenas declarativas do Lote 3 (vídeos 7–10)
│   ├── build_lote3.cjs                           # Pipeline em lote (Lote 3) com WordBoundary sync
│   └── make_covers_lote3.cjs                     # Gerador de capas 1080x1920 (Lote 3)
└── output/
    ├── verify_sheet_maratona_v3.jpg
    ├── verify_video_01_cafe_faria_lima.jpg
    ├── verify_video_02_vaga_condominio.jpg
    ├── verify_video_03_entregador_gorjeta.jpg
    ├── verify_video_04_senha_wifi.jpg
    ├── verify_video_05_chinelo_banco.jpg
    ├── verify_video_06_orcamento_9000.jpg
    ├── verify_video_07_marmita_roubada.jpg
    ├── verify_video_08_aluguel_dobro.jpg
    ├── verify_video_09_barbearia_400.jpg
    ├── verify_video_10_retrovisor_12mil.jpg
    ├── capa_04_senha_wifi.png ... capa_10_retrovisor_12mil.png
```
