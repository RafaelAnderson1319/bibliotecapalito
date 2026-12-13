# Biblioteca Palito — Stickman 3D & 2D Blocky Explainer Library

Biblioteca completa de engenharia reversa frame a frame, roteiros (históricos e atuais), expressões, curvas de movimento, perfis vocais e motores de renderização `1080×1920 @ 30fps` cobrindo os **três estilos validados**:
1. **Stickman-Cápsula 2.5D/3D** (cabeça branca redonda + membros palito flexíveis + humor físico)
2. **2D Blocky Vetorial ("Testa Zerada" / `@doutornox`)** (retângulos arredondados, contorno monoline `#2A2633`, painéis/HUD flutuantes, carimbos e legendas coloridas `SUB-BLOCKY`)
3. **2D Chibi-Redondo ("Olho Azul" / "Nesta Cidade...")** (`charStyle: 'chibi_round'` — cabeça circular larga com orelhas, olhos azuis 4-camadas com brilho duplo, braços tubulares flexíveis, contorno `#2C3144`, DOF + vinheta suave e legendas amarelas `SUB-CHIBI`)

> **Regra Permanente de Produção ([PRODUCTION_RULES.md](PRODUCTION_RULES.md)):** Todo vídeo curto gerado é travado em **até 1 minuto (`<= 59.8s`)**, dispara **automaticamente** [`render/auto_covers.cjs`](render/auto_covers.cjs) ao finalizar o MP4 (gerando capas oficiais para **Instagram Reels `3:4`**, **TikTok `3:4`** e **YouTube Shorts `9:16`**) e inclui **obrigatoriamente uma legenda viral otimizada para o algoritmo do Instagram Reels** (gancho antes do *"mais..."*, gatilho de comentários, gatilho de compartilhamento no Direct, comentário fixado e hashtags estratégicas).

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
│   ├── 07_estilo_2d_blocky_testa_zerada.md       # Estilo 2D Blocky ("Testa Zerada" / @doutornox)
│   └── 08_estilo_2d_chibi_olho_azul.md           # Estilo 2D Chibi-Redondo ("Olho Azul" / "Nesta Cidade...")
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
│   ├── roteiro_12_retrovisor_12mil_2026.md       # O Retrovisor de R$ 12 Mil — Salvador (2026)
│   ├── roteiro_13_piscina_um_metro_2026.md       # A Piscina de 1 Metro — Brasília (2026, <= 60s)
│   ├── roteiro_14_poltrona_14a_2026.md           # A Poltrona 14A — Rio de Janeiro (2026, <= 60s)
│   ├── roteiro_15_velhinho_da_barra_2026.md      # O Velhinho da Barra — Vitória (2026, <= 60s)
│   └── roteiro_16_fotos_casamento_2026.md        # As 1.200 Fotos do Casamento — Fortaleza (2026, <= 60s)
├── analysis/
│   ├── extract_all.mjs                           # Script Node + ffmpeg para extração frame a frame
│   └── extracted/summary.json                    # Metadados, cortes, loudness e paletas extraídas
├── render/
│   ├── stage_maratona.html                       # Motor Canvas Stickman-Cápsula (1080x1920)
│   ├── make_audio_maratona.cjs                   # Áudio + SFX (Maratona)
│   ├── render_maratona.cjs                       # Renderizador MP4 (Maratona)
│   ├── blocky_engine.html                        # Motor Vetorial 2D com opção 'blocky' e 'chibi_round'
│   ├── projects_3_videos.cjs                     # Cenas declarativas do Lote 1 (vídeos 1–3)
│   ├── build_3_videos.cjs                        # Pipeline em lote (Lote 1) com WordBoundary sync
│   ├── projects_3_videos_lote2.cjs               # Cenas declarativas do Lote 2 (vídeos 4–6)
│   ├── build_lote2.cjs                           # Pipeline em lote (Lote 2) com WordBoundary sync
│   ├── make_covers_lote2.cjs                     # Gerador de capas 1080x1920 (Lote 2)
│   ├── projects_4_videos_lote3.cjs               # Cenas declarativas do Lote 3 (vídeos 7–10)
│   ├── build_lote3.cjs                           # Pipeline em lote (Lote 3) com WordBoundary sync
│   ├── make_covers_lote3.cjs                     # Gerador de capas TikTok/YouTube (Lote 3)
│   ├── projects_4_videos_lote4.cjs               # Cenas declarativas do Lote 4 (vídeos 11–14, <= 60s)
│   ├── build_lote4.cjs                           # Pipeline autônomo Lote 4 (trava <= 60s + charStyle)
│   ├── make_covers_lote4.cjs                     # Gerador de capas YouTube (9:16) e TikTok (3:4) — Lote 4
│   └── make_preview_chibi.cjs                    # Gerador da prévia visual do estilo chibi_round
└── output/
    ├── preview_estilo_chibi_round.png            # Prévia 2x2 do estilo 2D Chibi-Redondo + comparativo
    ├── verify_sheet_maratona_v3.jpg
    ├── verify_video_01_cafe_faria_lima.jpg ... verify_video_14_fotos_casamento.jpg
    ├── youtube/                                  # Capas 9:16 + legendas & hashtags virais (Lote 4)
    ├── tiktok/                                   # Capas 3:4 + legendas & hashtags virais (Lote 4)
    └── capa_04_senha_wifi.png ... capa_10_retrovisor_12mil.png
```
