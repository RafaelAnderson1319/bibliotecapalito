// ============================================================================
// 4 NOVOS VÍDEOS ORIGINAIS (LOTE 4 — ATÉ 60 SEGUNDOS, 2026) — ESTILO 2D BLOCKY
// Narração @doutornox staccato + múltiplas vozes + pausa dramática 0.62s + piano
// Fórmula: 1. Absurdo -> 2. Ano/Lugar/Hora -> 3. Problema Cresce -> 4. Virada
// ============================================================================

// Vídeo 11 — A Piscina de 1 Metro (Brasília, 2026)
const VALDIR  = { skin: '#D4986A', outfit: 'valdir', hair: 'white_sides', mustache: true, glasses: true };
const RODRIGO = { skin: '#E5B289', outfit: 'builder', hair: 'slick' };

// Vídeo 12 — A Poltrona 14A (Rio de Janeiro, 2026)
const BEATRIZ_CASUAL = { skin: '#E2AC82', outfit: 'hoodie', hair: 'ponytail' };
const BEATRIZ_CAP    = { skin: '#E2AC82', outfit: 'captain', hair: 'pilot_cap' };
const RENATO         = { skin: '#D99E72', outfit: 'suit', hair: 'slick' };
const COMISSARIA     = { skin: '#E8B894', outfit: 'attendant', hair: 'ponytail' };
const COMANDANTE     = { skin: '#C98A63', outfit: 'captain', hair: 'pilot_cap', mustache: true };
const PF_AGENT       = { skin: '#D4986A', outfit: 'police', hair: 'cap' };

// Vídeo 13 — O Velhinho da Barra (Vitória, 2026)
const ARNALDO = { skin: '#C98A63', outfit: 'arnaldo', hair: 'white_sides', mustache: true };
const IGOR    = { skin: '#E5B289', outfit: 'gym_bro', hair: 'slick' };

// Vídeo 14 — As 1.200 Fotos do Casamento (Fortaleza, 2026)
const DANIEL  = { skin: '#D4986A', outfit: 'photographer', hair: 'bangs', glasses: true };
const GUSTAVO = { skin: '#E5B289', outfit: 'groom', hair: 'slick' };
const AVO     = { skin: '#C98A63', outfit: 'investor', hair: 'white_sides', mustache: true };
const SOGRA   = { skin: '#E2AC82', outfit: 'mother_in_law', hair: 'bun', glasses: true };

module.exports = [
  // ==========================================================================
  // VÍDEO 11 — A PISCINA DE 1 METRO (BRASÍLIA, 2026) — <= 60s
  // ==========================================================================
  {
    id: 'video_11_piscina_um_metro',
    title: 'A Piscina de 1 Metro (Brasília, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.20, padAfter: 0.05,
        text: 'Um construtor invadiu um metro do vizinho pra caber a piscina da mansão.',
        subs: [
          { share: 0.55, text: 'Invadiu 1 metro do vizinho.', sfx: 'whoosh', visual: { bg: 'mansion_lot', bgOpts: { invaded: true }, heroTitle: ['A PISCINA', 'DE 1 METRO', 'R$ 4M'], chars: [{ ...RODRIGO, x: 740, y: 1435, expr: 'smug' }, { ...VALDIR, x: 340, y: 1435, expr: 'shock' }] } },
          { share: 0.45, text: 'Pra caber a piscina da mansão.', sfx: 'pop', visual: { bg: 'sunburst:blue:stars', blueprintProp: { label: 'MANSÃO R$ 4 MILHÕES', sub: '1 METRO INVADIDO NO VIZINHO' } } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.10,
        text: 'Oito meses depois, esse metro custou trezentos e cinquenta mil.',
        subs: [
          { share: 1.0, text: 'Esse metro custou R$ 350 mil.', sfx: 'stamp', visual: { bg: 'sunburst:green:money', cam: 'shake', chars: [{ ...RODRIGO, x: 540, y: 1445, scale: 1.24, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'PIX: R$ 350 MIL', color: '#16A34A', y: 670 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'Dois mil e vinte e seis. Lago Sul, Brasília. Sete e meia.',
        subs: [
          { share: 0.62, text: '2026. Lago Sul, Brasília.', sfx: 'pop', visual: { bg: 'mansion_lot', bgOpts: { invaded: false }, streetSign: ['LAGO SUL', 'BRASÍLIA • 2026', '#1D4ED8', '#FFFFFF', 640] } },
          { share: 0.38, text: '07h30 da manhã.', sfx: 'ding', visual: { bg: 'mansion_lot', bgOpts: { invaded: false }, clock: '07:30' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.20, padAfter: 0.05,
        text: 'Seu Valdir morava lá desde oitenta e dois. Rodrigo derrubou a cerca pra piscina.',
        subs: [
          { share: 0.48, text: 'Seu Valdir morava desde 1982.', sfx: 'pop', visual: { bg: 'mansion_lot', bgOpts: { invaded: false }, roleTag: 'SEU VALDIR', chars: [{ ...VALDIR, x: 350, y: 1435, scale: 1.16, expr: 'happy', badge: 'DESDE 1982' }] } },
          { share: 0.52, text: 'Rodrigo derrubou a cerca.', sfx: 'slam', visual: { bg: 'mansion_lot', bgOpts: { invaded: true }, cam: 'shake', chars: [{ ...RODRIGO, x: 700, y: 1435, expr: 'smug', pose: 'point' }, { ...VALDIR, x: 330, y: 1435, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.20, padAfter: 0.05,
        text: 'Valdir levou a escritura. Rodrigo riu com cem reais.',
        subs: [
          { share: 0.50, text: 'Valdir levou a escritura.', sfx: 'pop', visual: { bg: 'mansion_lot', bgOpts: { invaded: true }, chars: [{ ...VALDIR, x: 360, y: 1435, expr: 'neutral', badge: 'ESCRITURA' }, { ...RODRIGO, x: 720, y: 1435, expr: 'smug' }] } },
          { share: 0.50, text: 'Rodrigo riu com R$ 100.', sfx: 'whoosh', visual: { bg: 'mansion_lot', bgOpts: { invaded: true }, chars: [{ ...RODRIGO, x: 540, y: 1440, scale: 1.24, expr: 'smug', pose: 'wave', badge: 'R$ 100' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.16, padAfter: 0.05,
        text: 'Um metro de mato não vale nada, velhinho. Processa lá!',
        subs: [
          { share: 1.0, text: '“Um metro de mato não vale nada!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'CONSTRUTOR', chars: [{ ...RODRIGO, x: 540, y: 1445, scale: 1.32, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.62, // PAUSA DRAMÁTICA
        text: 'Valdir não gritou. Tirou três fotos... e esperou a mansão ficar pronta.',
        subs: [
          { share: 0.50, text: 'Tirou três fotos calmo.', sfx: 'pop', visual: { bg: 'mansion_lot', bgOpts: { invaded: true }, chars: [{ ...VALDIR, x: 540, y: 1435, scale: 1.22, expr: 'neutral', badge: '3 FOTOS' }] } },
          { share: 0.50, text: 'Esperou a mansão ficar pronta.', sfx: 'ding', visual: { bg: 'mansion_lot', bgOpts: { invaded: true }, cam: 'zoomIn', chars: [{ ...VALDIR, x: 540, y: 1435, scale: 1.25, expr: 'happy' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.14, padAfter: 0.06,
        text: 'Oito meses depois, mansão vendida por quatro milhões. Faltava a assinatura do vizinho.',
        subs: [
          { share: 0.50, text: '8 meses depois: R$ 4 milhões!', sfx: 'chime', visual: { bg: 'sunburst:gold:stars', streetSign: ['8 MESES DEPOIS', 'MANSÃO VENDIDA • R$ 4M', '#0F172A', '#4ADE80', 690] } },
          { share: 0.50, text: 'Faltava a assinatura do vizinho.', sfx: 'pop', visual: { bg: 'boardroom', contract: { title: 'AVERBAÇÃO DE DIVISA', tear: false } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.06,
        text: 'Valdir era topógrafo. Já tinha provado no cartório: o pilar da piscina estava no lote dele.',
        subs: [
          { share: 0.45, text: 'Valdir era topógrafo!', sfx: 'chime', visual: { bg: 'sunburst:blue:stars', roleTag: 'TOPÓGRAFO CREA', chars: [{ ...VALDIR, x: 540, y: 1435, scale: 1.25, expr: 'stars', pose: 'wave', badge: 'CREA ATIVO' }] } },
          { share: 0.55, text: 'O pilar estava no lote dele.', sfx: 'slam', visual: { bg: 'sunburst:dark:stars', blueprintProp: { label: 'LAUDO OFICIAL • CREA', sub: 'PILAR DA PISCINA NO LOTE' } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'A venda travou. Ou demolia a piscina... ou pagava o dono.',
        subs: [
          { share: 0.52, text: 'A venda travou!', sfx: 'stamp', visual: { bg: 'boardroom', cam: 'shake', contract: { title: 'VENDA R$ 4 MILHÕES', tear: true }, stamp: { text: 'VENDA TRAVADA', color: '#DC2626', y: 1120 } } },
          { share: 0.48, text: 'Ou demolia ou pagava!', sfx: 'slideDown', visual: { bg: 'sunburst:red', chars: [{ ...RODRIGO, x: 540, y: 1445, scale: 1.28, expr: 'shock', pose: 'hands_up' }] } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.08, padAfter: 0.08,
        text: 'O metro de mato? Vale trezentos e cinquenta mil. No Pix.',
        subs: [
          { share: 1.0, text: '“Vale R$ 350 mil. No Pix.”', sfx: 'chime', visual: { bg: 'sunburst:gold:stars', roleTag: 'SEU VALDIR', chars: [{ ...VALDIR, x: 540, y: 1445, scale: 1.32, expr: 'happy', talking: true, badge: 'R$ 350 MIL' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.14,
        text: 'Rodrigo pagou tremendo. Valdir subiu o muro com a placa: um metro de ouro.',
        subs: [
          { share: 0.45, text: 'Rodrigo pagou tremendo.', sfx: 'ding', visual: { bg: 'sunburst:green:money', phone: { header: 'PIX RECEBIDO', big: 'R$ 350.000', accent: '#16A34A', sub: '1 METRO DE TERRA ✓' } } },
          { share: 0.55, text: 'Placa: um metro de ouro.', sfx: 'tada', visual: { bg: 'mansion_lot', bgOpts: { invaded: false, newWall: true }, confetti: true, plaque: ['SEU VALDIR', 'UM METRO QUE VALE OURO', 'PIX: R$ 350.000 ✓'] } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 12 — A POLTRONA 14A (RIO DE JANEIRO, 2026) — <= 60s
  // ==========================================================================
  {
    id: 'video_12_poltrona_14a',
    title: 'A Poltrona 14A (Rio de Janeiro, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.20, padAfter: 0.05,
        text: 'Um empresário invadiu a janela de uma jovem e mandou expulsar ela do avião.',
        subs: [
          { share: 0.55, text: 'Invadiu a janela de uma jovem.', sfx: 'whoosh', visual: { bg: 'airplane_cabin', heroTitle: ['A POLTRONA', '14A', 'VIP 1A'], chars: [{ ...RENATO, x: 350, y: 1435, expr: 'smug' }, { ...BEATRIZ_CASUAL, x: 730, y: 1435, expr: 'shock' }] } },
          { share: 0.45, text: 'Mandou expulsar ela do avião.', sfx: 'slam', visual: { bg: 'sunburst:blue:stars', boardingPassProp: { seat: '14A', cls: 'JANELA • PAGO EXTRA', name: 'BEATRIZ' } } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.10,
        text: 'Cinco minutos depois, saiu escoltado pela Polícia Federal.',
        subs: [
          { share: 1.0, text: 'Saiu escoltado pela PF.', sfx: 'stamp', visual: { bg: 'sunburst:red', cam: 'shake', chars: [{ ...RENATO, x: 420, y: 1440, expr: 'sweat', pose: 'hands_up' }, { ...PF_AGENT, x: 700, y: 1440, expr: 'angry', pose: 'point' }], stamp: { text: 'DESEMBARCADO', color: '#DC2626', y: 670 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.20, padAfter: 0.06,
        text: 'Dois mil e vinte e seis. Galeão, Rio. Seis e quarenta.',
        subs: [
          { share: 0.62, text: '2026. Galeão, Rio.', sfx: 'pop', visual: { bg: 'airplane_cabin', streetSign: ['AEROPORTO GALEÃO', 'RIO DE JANEIRO • 2026', '#1D4ED8', '#FFFFFF', 640] } },
          { share: 0.38, text: '18h40 da tarde.', sfx: 'ding', visual: { bg: 'airplane_cabin', clock: '18:40' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.20, padAfter: 0.05,
        text: 'Beatriz foi pro assento catorze A. O empresário Renato já estava lá.',
        subs: [
          { share: 0.50, text: 'Beatriz foi pro assento 14A.', sfx: 'pop', visual: { bg: 'airplane_cabin', roleTag: 'PASSAGEIRA', chars: [{ ...BEATRIZ_CASUAL, x: 540, y: 1435, scale: 1.18, expr: 'happy', badge: 'ASSENTO 14A' }] } },
          { share: 0.50, text: 'Renato já estava lá.', sfx: 'whoosh', visual: { bg: 'airplane_cabin', roleTag: 'EMPRESÁRIO', chars: [{ ...RENATO, x: 370, y: 1435, expr: 'smug', badge: 'DIAMANTE' }, { ...BEATRIZ_CASUAL, x: 720, y: 1435, expr: 'neutral' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.05,
        text: 'Ela mostrou o bilhete. Ele nem tirou o fone.',
        subs: [
          { share: 1.0, text: 'Ele nem tirou o fone.', sfx: 'pop', visual: { bg: 'airplane_cabin', chars: [{ ...RENATO, x: 370, y: 1435, expr: 'smug', pose: 'point' }, { ...BEATRIZ_CASUAL, x: 720, y: 1435, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.16, padAfter: 0.05,
        text: 'Sou cliente Diamante! Senta lá atrás e me deixa descansar.',
        subs: [
          { share: 1.0, text: '“Sou cliente Diamante!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'CLIENTE DIAMANTE', chars: [{ ...RENATO, x: 540, y: 1445, scale: 1.32, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.20, padAfter: 0.05,
        text: 'Ela recusou. Renato fez escândalo e chamou a comissária.',
        subs: [
          { share: 1.0, text: 'Fez escândalo e chamou comissária.', sfx: 'ding', visual: { bg: 'airplane_cabin', cam: 'shake', chars: [{ ...RENATO, x: 350, y: 1435, expr: 'angry', pose: 'hands_up' }, { ...COMISSARIA, x: 700, y: 1435, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.16, padAfter: 0.05,
        text: 'Tira essa garota! Ela tá roubando meu assento!',
        subs: [
          { share: 1.0, text: '“Tira essa garota!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'ESCÂNDALO', chars: [{ ...RENATO, x: 540, y: 1445, scale: 1.32, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.14, padAfter: 0.62, // PAUSA DRAMÁTICA
        text: 'Beatriz não gritou. Puxou o crachá... e entregou pra chefe de cabine.',
        subs: [
          { share: 0.48, text: 'Beatriz puxou o crachá.', sfx: 'pop', visual: { bg: 'airplane_cabin', chars: [{ ...BEATRIZ_CASUAL, x: 540, y: 1435, scale: 1.22, expr: 'neutral', badge: 'CRACHÁ' }] } },
          { share: 0.52, text: 'Entregou pra chefe de cabine.', sfx: 'chime', visual: { bg: 'airplane_cabin', cam: 'zoomIn', chars: [{ ...BEATRIZ_CASUAL, x: 370, y: 1435, expr: 'happy' }, { ...COMISSARIA, x: 720, y: 1435, expr: 'stars' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.06,
        text: 'A chefe sorriu. Beatriz era comandante da companhia, viajando a serviço.',
        subs: [
          { share: 0.52, text: 'Beatriz era comandante!', sfx: 'chime', visual: { bg: 'sunburst:gold:stars', captainBadgeProp: true } },
          { share: 0.48, text: 'Viajando a serviço.', sfx: 'pop', visual: { bg: 'flashback', roleTag: 'COMANDANTE', chars: [{ ...BEATRIZ_CAP, x: 540, y: 1435, scale: 1.26, expr: 'happy', pose: 'wave', badge: '4 LISTRAS' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.06,
        text: 'Intimidar tripulante dá desembarque na hora. Levaram Beatriz pra Executiva um A.',
        subs: [
          { share: 0.50, text: 'Desembarque na hora!', sfx: 'stamp', visual: { bg: 'sunburst:dark:stars', streetSign: ['REGRA DA AVIAÇÃO', 'DESEMBARQUE IMEDIATO', '#DC2626', '#FEF08A', 680], stamp: { text: 'TOLERÂNCIA ZERO', color: '#EF4444', y: 1030 } } },
          { share: 0.50, text: 'Levaram pra Executiva 1A.', sfx: 'ding', visual: { bg: 'airplane_cabin', bgOpts: { firstClass: true }, boardingPassProp: { seat: '1A', cls: 'CLASSE EXECUTIVA • VIP', name: 'CMTE. BEATRIZ' } } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.08, padAfter: 0.08,
        text: 'Atraso de cinco minutos: a Polícia Federal vai retirar o passageiro da catorze A.',
        subs: [
          { share: 0.50, text: '“Atraso de 5 minutos...”', sfx: 'ding', visual: { bg: 'sunburst:blue:stars', roleTag: 'ALTO-FALANTE', chars: [{ ...COMANDANTE, x: 540, y: 1445, scale: 1.3, expr: 'neutral', talking: true }] } },
          { share: 0.50, text: '“PF vai retirar o da 14A!”', sfx: 'stamp', visual: { bg: 'sunburst:red', cam: 'shake', chars: [{ ...RENATO, x: 540, y: 1445, scale: 1.3, expr: 'shock', pose: 'hands_up' }], stamp: { text: 'POLÍCIA FEDERAL', color: '#DC2626', y: 670 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.14,
        text: 'Renato saiu branco sob aplausos. Beatriz foi de primeira classe — de graça.',
        subs: [
          { share: 0.48, text: 'Renato saiu sob aplausos.', sfx: 'applause', visual: { bg: 'airplane_cabin', chars: [{ ...RENATO, x: 380, y: 1435, expr: 'sweat', pose: 'sad_slump' }, { ...PF_AGENT, x: 700, y: 1435, expr: 'neutral', pose: 'point', badge: 'PF' }], stamp: { text: '180 APLAUSOS', color: '#16A34A', y: 660 } } },
          { share: 0.52, text: 'Primeira classe de graça!', sfx: 'tada', visual: { bg: 'airplane_cabin', bgOpts: { firstClass: true }, confetti: true, chars: [{ ...BEATRIZ_CASUAL, x: 540, y: 1435, scale: 1.24, expr: 'happy', pose: 'wave', badge: 'PRIMEIRA CLASSE' }] } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 13 — O VELHINHO DA BARRA (VITÓRIA, 2026) — <= 60s
  // ==========================================================================
  {
    id: 'video_13_velhinho_da_barra',
    title: 'O Velhinho da Barra (Vitória, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.20, padAfter: 0.05,
        text: 'Um influenciador expulsou um senhor de setenta anos do aparelho pra humilhar ele.',
        subs: [
          { share: 0.55, text: 'Expulsou um senhor de 70 anos.', sfx: 'whoosh', visual: { bg: 'gym', bgOpts: { ringLight: true }, heroTitle: ['O VELHINHO', 'DA BARRA', '140 KG'], chars: [{ ...IGOR, x: 360, y: 1435, expr: 'smug', pose: 'point' }, { ...ARNALDO, x: 730, y: 1435, expr: 'shock' }] } },
          { share: 0.45, text: 'Pra humilhar ele num vídeo.', sfx: 'slam', visual: { bg: 'sunburst:red', phone: { header: 'PERFIL • 800K', big: 'HUMILHAÇÃO', accent: '#DC2626', sub: 'POSTADO AO VIVO' } } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.10,
        text: 'Em dois dias, perdeu os patrocinadores — e o idoso ergueu cento e quarenta quilos.',
        subs: [
          { share: 0.48, text: 'Perdeu os patrocinadores.', sfx: 'stamp', visual: { bg: 'sunburst:dark:stars', cam: 'shake', chars: [{ ...IGOR, x: 540, y: 1445, scale: 1.24, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'PATROCÍNIO CANCELADO', color: '#DC2626', y: 670 } } },
          { share: 0.52, text: 'Ergueu 140 quilos!', sfx: 'tada', visual: { bg: 'sunburst:gold:stars', barbellProp: { weight: '140 KG', sub: 'APLAUDIDO DE PÉ!' } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.20, padAfter: 0.06,
        text: 'Dois mil e vinte e seis. Vitória. Seis e quinze.',
        subs: [
          { share: 0.60, text: '2026. Vitória.', sfx: 'pop', visual: { bg: 'gym', streetSign: ['PRAIA DO CANTO', 'VITÓRIA • 2026', '#1D4ED8', '#FFFFFF', 640] } },
          { share: 0.40, text: '06h15 da manhã.', sfx: 'ding', visual: { bg: 'gym', clock: '06:15' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.05,
        text: 'Seu Arnaldo aquecia cedo com vinte quilos na barra.',
        subs: [
          { share: 1.0, text: 'Aquecia cedo com 20 quilos.', sfx: 'pop', visual: { bg: 'gym', roleTag: '71 ANOS', chars: [{ ...ARNALDO, x: 540, y: 1435, scale: 1.18, expr: 'happy', badge: '20 KG • AQUECENDO' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.20, padAfter: 0.05,
        text: 'Chegou Igor, influenciador famoso, com tripé batendo palmas.',
        subs: [
          { share: 1.0, text: 'Igor chegou batendo palmas.', sfx: 'slam', visual: { bg: 'gym', bgOpts: { ringLight: true }, cam: 'shake', roleTag: '800K SEGUIDORES', chars: [{ ...IGOR, x: 360, y: 1435, expr: 'angry', pose: 'point' }, { ...ARNALDO, x: 730, y: 1435, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.16, padAfter: 0.05,
        text: 'Sai daí, vô! Esse peso estraga meu vídeo. Treina em casa!',
        subs: [
          { share: 1.0, text: '“Sai daí, vô! Treina em casa!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'INFLUENCER', chars: [{ ...IGOR, x: 540, y: 1445, scale: 1.32, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.20, padAfter: 0.05,
        text: 'Igor postou o vídeo rindo. Meio milhão de views.',
        subs: [
          { share: 1.0, text: 'Postou rindo: 500K views.', sfx: 'whoosh', visual: { bg: 'gym', bgOpts: { ringLight: true }, phone: { header: 'VÍDEO POSTADO', big: '500K VIEWS', accent: '#EC4899', sub: '“TRAVANDO O TREINO”' } } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.14, padAfter: 0.62, // PAUSA DRAMÁTICA
        text: 'Arnaldo viu, sorriu de canto e disse: sábado eu volto.',
        subs: [
          { share: 1.0, text: 'Sorriu: “sábado eu volto.”', sfx: 'ding', visual: { bg: 'flashback', cam: 'zoomIn', chars: [{ ...ARNALDO, x: 540, y: 1435, scale: 1.26, expr: 'smug', badge: 'SÁBADO' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.06,
        text: 'Os comentários pegaram fogo. Atletas reconheceram Arnaldo Peixoto.',
        subs: [
          { share: 1.0, text: 'Os comentários pegaram fogo!', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', phone: { header: 'COMENTÁRIOS 🔥', big: 'VOCÊ É LOUCO?!', accent: '#DC2626', sub: 'OLHA QUEM ELE É!' } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'Tricampeão sul-americano de levantamento de peso. Vinte quilos era aquecimento.',
        subs: [
          { share: 0.55, text: 'Tricampeão sul-americano!', sfx: 'chime', visual: { bg: 'sunburst:gold:stars', plaque: ['ARNALDO PEIXOTO', 'TRICAMPEÃO SUL-AMERICANO', '4 MEDALHISTAS OLÍMPICOS'] } },
          { share: 0.45, text: '20 kg era só aquecimento!', sfx: 'pop', visual: { bg: 'sunburst:blue:stars', roleTag: 'LENDA DO ESPORTE', chars: [{ ...ARNALDO, x: 540, y: 1435, scale: 1.26, expr: 'stars', badge: 'TRICAMPEÃO' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'Três marcas cancelaram o Igor. A academia cancelou a matrícula dele.',
        subs: [
          { share: 0.52, text: '3 marcas cancelaram o Igor!', sfx: 'stamp', visual: { bg: 'sunburst:red', cam: 'shake', contract: { title: 'PATROCÍNIOS', tear: true }, stamp: { text: 'CONTRATO CANCELADO', color: '#DC2626', y: 1120 } } },
          { share: 0.48, text: 'Academia cancelou a matrícula!', sfx: 'slideDown', visual: { bg: 'gym', chars: [{ ...IGOR, x: 540, y: 1440, scale: 1.25, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'EXPULSO DA ACADEMIA', color: '#DC2626', y: 670 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.06,
        text: 'Sábado, sala lotada. Arnaldo subiu cento e quarenta quilos sem careta.',
        subs: [
          { share: 0.48, text: 'Sábado: sala lotada!', sfx: 'applause', visual: { bg: 'gym', roleTag: 'AULA ABERTA', chars: [{ ...ARNALDO, x: 540, y: 1435, scale: 1.24, expr: 'happy', pose: 'hands_up', badge: '140 KG' }] } },
          { share: 0.52, text: 'Subiu 140 kg sem careta!', sfx: 'tada', visual: { bg: 'sunburst:gold:stars', barbellProp: { weight: '140 KG', sub: 'SUBIU LISO SEM CARETA!' } } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.10, padAfter: 0.08,
        text: 'Força de verdade não humilha ninguém.',
        subs: [
          { share: 1.0, text: '“Força de verdade não humilha.”', sfx: 'chime', visual: { bg: 'sunburst:green:stars', roleTag: 'SEU ARNALDO', chars: [{ ...ARNALDO, x: 540, y: 1445, scale: 1.32, expr: 'happy', talking: true, badge: 'CAMPEÃO' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.14,
        text: 'Seis milhões de views. Igor apagou a conta — e hoje treina em casa.',
        subs: [
          { share: 0.50, text: '6 milhões de views!', sfx: 'tada', visual: { bg: 'sunburst:green:stars', confetti: true, phone: { header: 'SEU ARNALDO 🏆', big: '6 MILHÕES', accent: '#16A34A', sub: 'APLAUDIDO PELO BRASIL' } } },
          { share: 0.50, text: 'Igor hoje treina em casa.', sfx: 'slideDown', visual: { bg: 'home_office', chars: [{ ...IGOR, x: 540, y: 1440, scale: 1.22, expr: 'sad', pose: 'sad_slump' }], stamp: { text: 'CONTA APAGADA', color: '#DC2626', y: 660 } } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 14 — AS 1.200 FOTOS DO CASAMENTO (FORTALEZA, 2026) — <= 60s
  // ==========================================================================
  {
    id: 'video_14_fotos_casamento',
    title: 'As 1.200 Fotos do Casamento (Fortaleza, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.05,
        text: 'Um noivo gastou trezentos e cinquenta mil no casamento, mas deu calote no fotógrafo.',
        subs: [
          { share: 0.55, text: 'Festa de R$ 350 mil na praia.', sfx: 'whoosh', visual: { bg: 'beach_wedding', heroTitle: ['1.200 FOTOS', 'DO CASAMENTO', 'R$ 350 MIL'], chars: [{ ...GUSTAVO, x: 370, y: 1435, expr: 'smug' }, { ...DANIEL, x: 720, y: 1435, expr: 'shock' }] } },
          { share: 0.45, text: 'Deu calote no fotógrafo.', sfx: 'slam', visual: { bg: 'sunburst:red', watermarkPhotoProp: { mode: 'unpaid' } } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.10,
        text: 'De manhã, pagou quase o triplo chorando.',
        subs: [
          { share: 1.0, text: 'Pagou quase o triplo chorando.', sfx: 'stamp', visual: { bg: 'sunburst:green:money', cam: 'shake', chars: [{ ...GUSTAVO, x: 540, y: 1445, scale: 1.24, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'PAGOU R$ 8.500', color: '#16A34A', y: 670 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'Dois mil e vinte e seis. Praia do Futuro, Fortaleza. Onze e meia.',
        subs: [
          { share: 0.62, text: '2026. Praia do Futuro, Fortaleza.', sfx: 'pop', visual: { bg: 'beach_wedding', streetSign: ['PRAIA DO FUTURO', 'FORTALEZA • 2026', '#1D4ED8', '#FFFFFF', 640] } },
          { share: 0.38, text: '23h30 da noite.', sfx: 'ding', visual: { bg: 'beach_wedding', clock: '23:30' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.20, padAfter: 0.05,
        text: 'Daniel trabalhou catorze horas. Registrou o avô de noventa anos dançando.',
        subs: [
          { share: 0.48, text: 'Daniel trabalhou 14 horas.', sfx: 'pop', visual: { bg: 'beach_wedding', roleTag: 'FOTÓGRAFO', chars: [{ ...DANIEL, x: 540, y: 1435, scale: 1.18, expr: 'happy', badge: '14 HORAS' }] } },
          { share: 0.52, text: 'O avô de 90 anos dançando.', sfx: 'chime', visual: { bg: 'beach_wedding', hearts: true, chars: [{ ...AVO, x: 400, y: 1435, expr: 'happy', pose: 'wave', badge: 'AVÔ 90 ANOS' }, { ...DANIEL, x: 720, y: 1435, expr: 'happy' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.20, padAfter: 0.05,
        text: 'Na hora dos três mil e quinhentos, Gustavo riu.',
        subs: [
          { share: 1.0, text: 'Na hora de pagar, Gustavo riu.', sfx: 'whoosh', visual: { bg: 'beach_wedding', roleTag: 'NOIVO', chars: [{ ...GUSTAVO, x: 370, y: 1435, expr: 'smug', pose: 'wave', badge: 'R$ 500' }, { ...DANIEL, x: 720, y: 1435, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.14, padAfter: 0.05,
        text: 'Tudo isso pra apertar botão? Meu primo usou iPhone. Toma quinhentos!',
        subs: [
          { share: 1.0, text: '“Meu primo usou iPhone. Toma R$ 500!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'NOIVO', chars: [{ ...GUSTAVO, x: 540, y: 1445, scale: 1.32, expr: 'smug', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.20, padAfter: 0.05,
        text: 'Gustavo rasgou o contrato rindo.',
        subs: [
          { share: 1.0, text: 'Rasgou o contrato rindo.', sfx: 'tear', visual: { bg: 'beach_wedding', cam: 'shake', contract: { title: 'CONTRATO R$ 3.500', tear: true } } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.14, padAfter: 0.62, // PAUSA DRAMÁTICA
        text: 'Daniel recusou. Guardou a câmera... e apertou um botão no notebook.',
        subs: [
          { share: 0.48, text: 'Recusou calmo.', sfx: 'pop', visual: { bg: 'beach_wedding', chars: [{ ...DANIEL, x: 540, y: 1435, scale: 1.2, expr: 'neutral' }] } },
          { share: 0.52, text: 'Apertou um botão no notebook.', sfx: 'ding', visual: { bg: 'home_office', cam: 'zoomIn', chars: [{ ...DANIEL, x: 540, y: 1435, scale: 1.24, expr: 'smug', badge: 'ENVIAR PRÉVIA' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.06,
        text: 'Cláusula quatro do contrato: sem pagamento, fotos saem com marca d’água.',
        subs: [
          { share: 1.0, text: 'Cláusula 4: marca d’água!', sfx: 'chime', visual: { bg: 'sunburst:blue:stars', plaque: ['CLÁUSULA 4 • CONTRATO', 'SEM QUITAÇÃO = MARCA D’ÁGUA', 'ASSINADO COM CPF ✓'] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'De manhã, a galeria caiu no grupo da família. Todas carimbadas: amostra não paga.',
        subs: [
          { share: 0.46, text: 'Caiu no grupo da família!', sfx: 'pop', visual: { bg: 'sunburst:gold:stars', phone: { header: 'GRUPO FAMÍLIA (120)', big: 'LINK DAS FOTOS', accent: '#16A34A', sub: '1.200 FOTOS ONLINE!' } } },
          { share: 0.54, text: 'Carimbadas: AMOSTRA NÃO PAGA!', sfx: 'stamp', visual: { bg: 'sunburst:red', cam: 'shake', watermarkPhotoProp: { mode: 'unpaid' } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'O iPhone do primo? Caiu na piscina. Só Daniel tinha a foto do avô.',
        subs: [
          { share: 0.52, text: 'O iPhone caiu na piscina!', sfx: 'splash', visual: { bg: 'beach_wedding', bgOpts: { poolMode: true }, watermarkPhotoProp: { mode: 'pool' } } },
          { share: 0.48, text: 'Só Daniel tinha a foto do avô.', sfx: 'ding', visual: { bg: 'flashback', chars: [{ ...AVO, x: 540, y: 1435, scale: 1.24, expr: 'happy', badge: 'ÚNICA FOTO' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.06,
        text: 'A sogra obrigou Gustavo a pagar tudo, mais cinco mil de multa.',
        subs: [
          { share: 0.50, text: 'A sogra obrigou ele a pagar!', sfx: 'slam', visual: { bg: 'sunburst:red', roleTag: 'SOGRA FURIOSA', chars: [{ ...SOGRA, x: 370, y: 1435, expr: 'angry', pose: 'point' }, { ...GUSTAVO, x: 720, y: 1435, expr: 'sweat', pose: 'hands_up' }] } },
          { share: 0.50, text: 'Pagou tudo + R$ 5 mil de multa!', sfx: 'ding', visual: { bg: 'sunburst:green:money', phone: { header: 'PIX À VISTA ✓', big: 'R$ 8.500', accent: '#16A34A', sub: 'CONTRATO + MULTA PAGA' } } }
        ]
      },
      {
        block: 4, speaker: 'hero', rate: 1.08, padAfter: 0.08,
        text: 'Apertar botão é fácil. Difícil é respeitar o trabalho.',
        subs: [
          { share: 1.0, text: '“Difícil é respeitar o trabalho.”', sfx: 'chime', visual: { bg: 'sunburst:blue:stars', roleTag: 'DANIEL', chars: [{ ...DANIEL, x: 540, y: 1445, scale: 1.3, expr: 'happy', talking: true, badge: 'RESPEITO ✓' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.14,
        text: 'Daniel liberou o álbum — e fechou seis casamentos.',
        subs: [
          { share: 0.50, text: 'Liberou o álbum limpo.', sfx: 'chime', visual: { bg: 'beach_wedding', watermarkPhotoProp: { mode: 'clean' } } },
          { share: 0.50, text: 'Fechou 6 novos casamentos!', sfx: 'tada', visual: { bg: 'sunburst:green:money', confetti: true, chars: [{ ...DANIEL, x: 540, y: 1435, scale: 1.24, expr: 'stars', pose: 'wave', badge: '+6 CASAMENTOS' }] } }
        ]
      }
    ]
  }
];
