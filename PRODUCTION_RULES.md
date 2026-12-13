# Regras Permanentes de Produção — Biblioteca Palito

Estas regras se aplicam **automaticamente a todo vídeo novo gerado neste repositório**, independentemente do estilo escolhido (`blocky`, `chibi_round` ou `stickman`):

1. **Duração Padrão (`<= 60s`):**
   - Todos os vídeos curtos devem ter duração máxima de **até 1 minuto (`<= 59.8s`)**, alvo ideal entre **`52s` e `57s`**, salvo instrução contrária explícita.
2. **Geração Automática de Thumbnails Pós-Render (Obrigatório!):**
   - Assim que **qualquer vídeo** terminar de ser gerado, o pipeline deve gerar **automaticamente** suas capas oficiais via [`render/auto_covers.cjs`](render/auto_covers.cjs):
     - **Instagram Reels (`3:4` — `1080×1440`):** salvo em `output/instagram/capa_instagram_<slug>.png`
     - **TikTok (`3:4` — `1080×1440`):** salvo em `output/tiktok/capa_tiktok_<slug>.png`
     - **YouTube Shorts (`9:16` — `1080×1920`):** salvo em `output/youtube/capa_youtube_<slug>.png`
3. **Legendas Virais para Instagram (Obrigatório em Todo Vídeo!) + TikTok/YouTube:**
   - **Todo vídeo gerado** deve incluir automaticamente uma **legenda otimizada para viralizar no Instagram Reels** (salva em `output/instagram/legendas_e_hashtags_instagram.md` e entregue pronta para copiar), seguindo a fórmula de 5 gatilhos do algoritmo:
     1. **Linha 1 (Gancho antes do *"mais..."*, até ~90 caracteres):** frase de impacto, absurdo ou identificação imediata que faz a pessoa ler e assistir até o fim (aumenta *watch time* e *rewatch*).
     2. **Nome da Série + Episódio:** identificação clara para perfil multi-séries (ex.: `Zeca, o ET na CLT • EP. 01`).
     3. **Gatilho de Comentário (CTA de 1 segundo):** votação `🅰️` vs `🅱️` ou pergunta direta respondível em 1 palavra/emoji.
     4. **Gatilho de Compartilhamento no Direct (*Sends/Reach* — sinal #1 do Reels):** *"Manda pra aquele amigo que..."* + convite para seguir o perfil multi-séries.
     5. **Comentário Fixado + 8–12 Hashtags Virais:** comentário pronto para fixar logo após postar + mix estratégico de hashtags de alcance, nicho de animação e tema do vídeo.
   - Também manter atualizados os arquivos de publicação em:
     - `output/instagram/legendas_e_hashtags_instagram.md`
     - `output/youtube/legendas_e_hashtags_youtube.md`
     - `output/tiktok/legendas_e_hashtags_tiktok.md`
4. **Verificação Visual Obrigatória:**
   - Gerar folha de verificação `4×4` (`output/verify_<id>.jpg`) e revisar visualmente as capas e frames antes de entregar.
5. **Estilos de Personagem Disponíveis:**
   - `'blocky'` — 2D Blocky Vetorial (*"Testa Zerada"* / `@doutornox`)
   - `'chibi_round'` — 2D Chibi-Redondo (*"Olho Azul"* / *"Nesta Cidade..."*)
   - `'stickman'` — Stickman-Cápsula 2.5D/3D (`stage_maratona.html`)
