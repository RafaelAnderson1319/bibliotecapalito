// All 3 contemporary 2D Blocky ("Testa Zerada") videos rewritten in @doutornox staccato cadence!

const BENTO = { skin: '#9C6B49', outfit: 'bento', hair: 'white_sides', mustache: true, glasses: false };
const MARCOS = { skin: '#E6B89C', outfit: 'suit', hair: 'slick', glasses: false };
const INVESTOR = { skin: '#D4A07A', outfit: 'investor', hair: 'slick', glasses: true };
const YOUNG_INV = { skin: '#D4A07A', outfit: 'young', hair: 'slick', glasses: true };
const SECURITY = { skin: '#B57C56', outfit: 'security', hair: 'cap' };
const WORKER_A = { skin: '#E8BC9E', outfit: 'worker', hair: 'bangs', glasses: true };
const WORKER_B = { skin: '#8D5B3E', outfit: 'worker', hair: 'afro' };

const LUCIA = { skin: '#E8BC9E', outfit: 'lucia', hair: 'bun', glasses: true };
const BRUNO = { skin: '#D9A077', outfit: 'bruno', hair: 'slick', glasses: false };

const GABRIEL_MOTO = { skin: '#C68B63', outfit: 'gabriel_moto', hair: 'helmet' };
const GABRIEL_FISC = { skin: '#C68B63', outfit: 'gabriel_fiscal', hair: 'slick' };
const RICARDO = { skin: '#E6B89C', outfit: 'suit', hair: 'slick', glasses: true };
const FISCAL = { skin: '#8D5B3E', outfit: 'inspector', hair: 'cap' };

module.exports = [
  // ==========================================================================
  // VÍDEO 1 — CAFÉ DE R$ 2 (FARIA LIMA, 2025) — RITMO @DOUTORNOX
  // ==========================================================================
  {
    id: 'video_01_cafe_faria_lima',
    title: 'Café de R$ 2 (Faria Lima, 2025)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Um diretor expulsou o senhorzinho do café. Da porta da empresa.',
        subs: [
          { share: 0.54, text: 'Expulsou o senhorzinho do café.', sfx: 'whoosh', visual: { bg: 'street', bgOpts: { awningTitle: 'TORRE FARIA LIMA' }, heroTitle: ['CAFÉ DE', 'R$ 2', 'PIX R$ 2'], cart: { x: 540, y: 1410 }, chars: [{ ...BENTO, x: 540, y: 1380, expr: 'happy', pose: 'wave' }] } },
          { share: 0.46, text: 'Da porta da empresa.', sfx: 'thud', visual: { bg: 'street', cam: 'zoomIn', bgOpts: { awningTitle: 'TORRE FARIA LIMA' }, chars: [{ ...MARCOS, x: 320, y: 1420, expr: 'angry', pose: 'point' }, { ...BENTO, fromX: 600, toX: 820, y: 1420, expr: 'sad', pose: 'walk' }] } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'Duas horas depois, perdeu cinquenta milhões. E o emprego.',
        subs: [
          { share: 0.62, text: 'Perdeu R$ 50 milhões.', sfx: 'tear', visual: { bg: 'sunburst:red', cam: 'shake', contract: { title: 'R$ 50 MILHÕES', tear: true } } },
          { share: 0.38, text: 'E o emprego.', sfx: 'slideDown', visual: { bg: 'street', bgOpts: { awningTitle: 'TORRE FARIA LIMA' }, chars: [{ ...MARCOS, fromX: 540, toX: 380, y: 1440, expr: 'sweat', pose: 'hold_box' }], stamp: { text: 'DEMITIDO', y: 660 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Dois mil e vinte e cinco. Faria Lima. Oito e quinze da manhã.',
        subs: [
          { share: 0.56, text: '2025. Faria Lima, SP.', sfx: 'pop', visual: { bg: 'street', cam: 'zoomOut', streetSign: ['AV. FARIA LIMA', 'SÃO PAULO • 2025', '#1D4ED8', '#FFFFFF', 640] } },
          { share: 0.44, text: '08h15 da manhã.', sfx: 'ding', visual: { bg: 'street', clock: '08:15' } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Prédio de trinta andares. Todo espelhado. E lá na calçada, o seu Bento. Sessenta e oito anos. Café coado. Dois reais no Pix.',
        subs: [
          { share: 0.33, text: 'Prédio de 30 andares.', sfx: 'whoosh', visual: { bg: 'towerPan', bgOpts: { awningTitle: 'TORRE FARIA LIMA' } } },
          { share: 0.34, text: 'Seu Bento. 68 anos.', sfx: 'pop', visual: { bg: 'street', cam: 'zoomIn', cart: { x: 540, y: 1410, scale: 1.2 }, chars: [{ ...BENTO, x: 540, y: 1365, expr: 'happy', pose: 'wave', badge: 'PIX R$ 2' }] } },
          { share: 0.33, text: 'Café coado. R$ 2 no Pix.', sfx: 'chime', visual: { bg: 'sunburst:green:money', chars: [{ ...BENTO, x: 540, y: 1420, scale: 1.25, expr: 'happy', pose: 'wave', badge: 'PIX R$ 2' }], hearts: true } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.16,
        text: 'Todo funcionário amava ele. Bom dia pra todo mundo. Até chegar o novo diretor. Marcos. Carro elétrico. Cara fechada.',
        subs: [
          { share: 0.45, text: 'Bom dia pra todo mundo.', sfx: 'pop', visual: { bg: 'street', cart: { x: 260, y: 1410, scale: 0.95 }, chars: [{ ...BENTO, x: 260, y: 1380, scale: 0.9, expr: 'happy', pose: 'wave' }, { ...WORKER_A, x: 600, y: 1420, scale: 0.92, expr: 'happy' }, { ...WORKER_B, x: 830, y: 1420, scale: 0.92, expr: 'happy' }], bubble: { x: 600, y: 920, text: 'BOM DIA!' }, hearts: true } },
          { share: 0.55, text: 'Marcos. Carro elétrico. Cara fechada.', sfx: 'honk', visual: { bg: 'street', roleTag: 'DIRETOR', cars: [{ style: 'electric', fromX: 1180, toX: 600, y: 1520, scale: 1.3 }], chars: [{ ...MARCOS, x: 320, y: 1420, expr: 'angry' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.15, padAfter: 0.14,
        text: 'Esse carrinho de pobre espanta investidor!',
        subs: [
          { share: 0.52, text: '“Esse carrinho de pobre”', sfx: 'boom', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'DIRETOR', chars: [{ ...MARCOS, x: 540, y: 1460, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } },
          { share: 0.48, text: '“espanta investidor!”', sfx: 'pop', visual: { bg: 'sunburst:red', roleTag: 'DIRETOR', chars: [{ ...MARCOS, x: 540, y: 1460, scale: 1.4, expr: 'angry', pose: 'hands_up', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.13, padAfter: 0.18,
        text: 'Chamou o segurança. Expulsou o seu Bento. Colou a placa na porta: proibido ambulantes.',
        subs: [
          { share: 0.30, text: 'Chamou o segurança.', sfx: 'whoosh', visual: { bg: 'street', chars: [{ ...SECURITY, fromX: 120, toX: 340, y: 1420, pose: 'walk', expr: 'angry' }, { ...SECURITY, fromX: 960, toX: 740, y: 1420, pose: 'walk', expr: 'angry' }] } },
          { share: 0.34, text: 'Expulsou o seu Bento.', sfx: 'thud', visual: { bg: 'street', chars: [{ ...SECURITY, x: 320, y: 1420, expr: 'angry', pose: 'point' }, { ...BENTO, fromX: 560, toX: 860, y: 1420, expr: 'sad', pose: 'walk' }] } },
          { share: 0.36, text: 'PROIBIDO AMBULANTES.', sfx: 'stamp', visual: { bg: 'street', cam: 'shake', bgOpts: { awningTitle: 'TORRE FARIA LIMA' }, stamp: { text: 'PROIBIDO AMBULANTES', y: 780 } } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.16,
        text: 'No dia seguinte, chegou o bilionário. Cinquenta milhões pra assinar. Olhou pra calçada vazia. Parou.',
        subs: [
          { share: 0.34, text: 'Chegou o bilionário.', sfx: 'whoosh', visual: { bg: 'street', roleTag: 'INVESTIDOR', chars: [{ ...INVESTOR, fromX: 200, toX: 540, y: 1420, pose: 'walk', expr: 'neutral' }] } },
          { share: 0.33, text: 'R$ 50 milhões pra assinar.', sfx: 'chime', visual: { bg: 'sunburst:green:money', roleTag: 'INVESTIDOR', chars: [{ ...INVESTOR, x: 540, y: 1440, scale: 1.25, expr: 'neutral', badge: 'R$ 50 MILHÕES' }] } },
          { share: 0.33, text: 'Olhou pra calçada vazia. Parou.', sfx: 'boom', visual: { bg: 'boardroom', cam: 'zoomIn', chars: [{ ...INVESTOR, x: 360, y: 1360, expr: 'smug' }, { ...MARCOS, x: 740, y: 1360, expr: 'happy' }] } }
        ]
      },
      {
        block: 3, speaker: 'elder', rate: 1.04, padAfter: 0.14,
        text: 'Cadê o carrinho do café?',
        subs: [
          { share: 1.0, text: '“Cadê o carrinho do café?”', sfx: 'ding', visual: { bg: 'boardroom', roleTag: 'INVESTIDOR', chars: [{ ...INVESTOR, x: 540, y: 1440, scale: 1.38, expr: 'smug', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.15, padAfter: 0.85, // PAUSA EMOCIONAL @DOUTORNOX (0.85s)!
        text: 'Mandei tirar ontem, chefe! Agora a entrada tá limpa!',
        subs: [
          { share: 0.52, text: '“Mandei tirar ontem, chefe!”', sfx: 'pop', visual: { bg: 'boardroom', roleTag: 'DIRETOR', chars: [{ ...MARCOS, x: 540, y: 1440, scale: 1.35, expr: 'stars', pose: 'wave', talking: true }] } },
          { share: 0.48, text: '“A entrada tá limpa!”', sfx: 'chime', visual: { bg: 'sunburst:gold:stars', roleTag: 'DIRETOR', chars: [{ ...MARCOS, x: 540, y: 1450, scale: 1.38, expr: 'stars', pose: 'hands_up', talking: true }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.02, padAfter: 0.22, // Mais suave/íntimo no flashback!
        text: 'O bilionário congelou. Fechou a pasta. Pegou o celular. E mostrou uma foto de dois mil e doze.',
        subs: [
          { share: 0.34, text: 'O bilionário congelou.', sfx: 'boom', visual: { bg: 'boardroom', cam: 'zoomIn', chars: [{ ...INVESTOR, x: 360, y: 1380, expr: 'angry' }, { ...MARCOS, x: 740, y: 1380, expr: 'shock' }] } },
          { share: 0.30, text: 'Fechou a pasta.', sfx: 'stamp', visual: { bg: 'boardroom', cam: 'shake', stamp: { text: 'CONTRATO FECHADO', color: '#DC2626', y: 740 } } },
          { share: 0.36, text: 'Uma foto de 2012.', sfx: 'chime', visual: { bg: 'flashback', phone: { header: 'FOTO • 2012', big: '2012', accent: '#F59E0B', sub: 'ESTAGIÁRIO • R$ 0' } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.00, padAfter: 0.24,
        text: 'Era ele mesmo. Estagiário. Bolso zerado. Tomando café fiado no seu Bento.',
        subs: [
          { share: 0.48, text: 'Estagiário. Bolso zerado.', sfx: 'pop', visual: { bg: 'flashback', chars: [{ ...YOUNG_INV, x: 540, y: 1440, scale: 1.25, expr: 'sad', badge: 'R$ 0', badgeColor: '#F472B6' }] } },
          { share: 0.52, text: 'Café fiado no seu Bento.', sfx: 'chime', visual: { bg: 'flashback', cart: { x: 310, y: 1420, scale: 0.95 }, chars: [{ ...BENTO, x: 310, y: 1380, scale: 0.95, expr: 'happy', pose: 'wave' }, { ...YOUNG_INV, x: 740, y: 1420, scale: 1.0, expr: 'happy' }], hearts: true } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.10, padAfter: 0.16,
        text: 'Rasgou o contrato. O diretor foi demitido. Na semana seguinte, abriu o Café do Bento. No térreo do prédio.',
        subs: [
          { share: 0.30, text: 'Rasgou o contrato.', sfx: 'tear', visual: { bg: 'boardroom', cam: 'shake', contract: { title: 'R$ 50 MILHÕES', tear: true } } },
          { share: 0.32, text: 'O diretor foi demitido.', sfx: 'stamp', visual: { bg: 'boardroom', chars: [{ ...MARCOS, x: 540, y: 1440, scale: 1.3, expr: 'sweat', pose: 'hold_box' }], stamp: { text: 'DEMITIDO', y: 680 } } },
          { share: 0.38, text: 'Abriu o Café do Bento!', sfx: 'tada', visual: { bg: 'sunburst:gold:stars', plaque: ['CAFÉ DO BENTO', 'TÉRREO • FARIA LIMA', 'PIX R$ 2'], confetti: true } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.45,
        text: 'E o café? Continua dois reais no Pix.',
        subs: [
          { share: 1.0, text: 'Continua R$ 2 no Pix!', sfx: 'chime', visual: { bg: 'street', cam: 'zoomIn', bgOpts: { awningTitle: 'CAFÉ DO BENTO', awningColor: '#92400E' }, chars: [{ ...BENTO, x: 390, y: 1420, scale: 1.15, expr: 'happy', pose: 'wave', badge: 'PIX R$ 2' }, { ...INVESTOR, x: 700, y: 1420, scale: 1.12, expr: 'happy', pose: 'wave' }], hearts: true, confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 2 — A VAGA VIP (CURITIBA, 2025) — RITMO @DOUTORNOX
  // ==========================================================================
  {
    id: 'video_02_vaga_condominio',
    title: 'A Vaga VIP (Curitiba, 2025)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Um vizinho de esportivo ocupou duas vagas na garagem. Espremeu o Fusca de uma senhora.',
        subs: [
          { share: 0.52, text: 'Ocupou duas vagas na garagem.', sfx: 'honk', visual: { bg: 'garage', heroTitle: ['A VAGA', 'VIP', 'R$ 500 MIL'], cars: [{ style: 'fusca', x: 250, y: 1490, scale: 1.05 }, { style: 'sports', x: 640, y: 1490, scale: 1.18, angle: -0.14 }] } },
          { share: 0.48, text: 'Espremeu o Fusca dela.', sfx: 'thud', visual: { bg: 'garage', cam: 'zoomIn', chars: [{ ...LUCIA, x: 240, y: 1440, expr: 'sad' }, { ...BRUNO, x: 780, y: 1440, expr: 'smug', badge: 'R$ 500 MIL' }] } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'Na semana seguinte, saiu guinchado. E ela virou dona da vaga dele.',
        subs: [
          { share: 0.50, text: 'Saiu guinchado.', sfx: 'whoosh', visual: { bg: 'garage', cam: 'shake', cars: [{ style: 'sports', fromX: 540, toX: 1220, y: 1480, scale: 1.2 }], stamp: { text: 'GUINCHADO!', y: 740 } } },
          { share: 0.50, text: 'Ela virou dona da vaga!', sfx: 'chime', visual: { bg: 'sunburst:green:money', chars: [{ ...LUCIA, x: 540, y: 1430, scale: 1.25, expr: 'happy', pose: 'wave', badge: 'VAGA 12 + 13' }] } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Dois mil e vinte e cinco. Curitiba. Sete e quarenta da noite.',
        subs: [
          { share: 0.56, text: '2025. Curitiba, PR.', sfx: 'pop', visual: { bg: 'street', bgOpts: { night: true, awningTitle: 'RESIDENCIAL SOL' }, streetSign: ['CURITIBA • PR', 'ANO DE 2025', '#1E3A8A', '#FFFFFF', 640] } },
          { share: 0.44, text: '19h40 da noite.', sfx: 'ding', visual: { bg: 'street', bgOpts: { night: true }, clock: '19:40' } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Vaga doze: dona Lúcia, setenta e dois anos. Fusca azul. Vaga treze: Bruno. Esportivo vermelho. Quinhentos mil reais.',
        subs: [
          { share: 0.50, text: 'Vaga 12: Dona Lúcia. Fusca azul.', sfx: 'pop', visual: { bg: 'garage', cars: [{ style: 'fusca', x: 300, y: 1490, scale: 1.12 }], chars: [{ ...LUCIA, x: 300, y: 1360, scale: 0.95, expr: 'happy' }] } },
          { share: 0.50, text: 'Vaga 13: Bruno. R$ 500 mil.', sfx: 'honk', visual: { bg: 'garage', roleTag: 'VIZINHO NOVO', cars: [{ style: 'sports', fromX: 1180, toX: 760, y: 1490, scale: 1.18 }], chars: [{ ...BRUNO, x: 760, y: 1360, scale: 0.95, expr: 'smug', badge: 'R$ 500 MIL' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.12,
        text: 'Todo dia ele parava atravessado. Invadia a vaga dela. Dona Lúcia pediu com calma.',
        subs: [
          { share: 0.54, text: 'Todo dia parava atravessado.', sfx: 'thud', visual: { bg: 'garage', cam: 'shake', cars: [{ style: 'fusca', x: 240, y: 1490, scale: 1.05 }, { style: 'sports', x: 600, y: 1480, scale: 1.2, angle: -0.22 }] } },
          { share: 0.46, text: 'Dona Lúcia pediu com calma.', sfx: 'pop', visual: { bg: 'garage', chars: [{ ...LUCIA, x: 380, y: 1440, scale: 1.15, expr: 'sad' }, { ...BRUNO, x: 740, y: 1440, scale: 1.15, expr: 'smug' }] } }
        ]
      },
      {
        block: 3, speaker: 'female', rate: 1.06, padAfter: 0.14,
        text: 'Moço, não tô conseguindo abrir a porta.',
        subs: [
          { share: 1.0, text: '“Não consigo abrir a porta.”', sfx: 'pop', visual: { bg: 'garage', cam: 'zoomIn', chars: [{ ...LUCIA, x: 540, y: 1450, scale: 1.35, expr: 'sad', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.16, padAfter: 0.16,
        text: 'Compra um carro de verdade, vovó!',
        subs: [
          { share: 1.0, text: '“Compra um carro de verdade!”', sfx: 'boom', visual: { bg: 'sunburst:red', cam: 'shake', chars: [{ ...BRUNO, x: 540, y: 1450, scale: 1.38, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.85, // PAUSA DRAMÁTICA @DOUTORNOX (0.85s)!
        text: 'Colou um bilhete no vidro: mude de vaga. Ela não brigou. Tirou uma foto. E subiu no elevador.',
        subs: [
          { share: 0.36, text: 'Bilhete: MUDE DE VAGA.', sfx: 'stamp', visual: { bg: 'garage', cam: 'shake', cars: [{ style: 'fusca', x: 540, y: 1490, scale: 1.35 }], stamp: { text: 'MUDE DE VAGA', y: 780 } } },
          { share: 0.32, text: 'Ela não brigou. Tirou foto.', sfx: 'ding', visual: { bg: 'garage', phone: { header: 'CÂMERA • VAGA 13', big: 'FOTO ✓', accent: '#2563EB', sub: 'REGISTRADO' } } },
          { share: 0.32, text: 'E subiu no elevador.', sfx: 'chime', visual: { bg: 'lobby', elevOpen: true, chars: [{ ...LUCIA, fromX: 360, toX: 740, y: 1440, expr: 'happy', pose: 'walk' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.04, padAfter: 0.18,
        text: 'Na sexta-feira, chegou uma carta do cartório. Na porta do Bruno. Ele abriu. Ficou branco.',
        subs: [
          { share: 0.54, text: 'Carta do cartório na porta.', sfx: 'boom', visual: { bg: 'lobby', contract: { title: 'LEILÃO JUDICIAL', tear: false } } },
          { share: 0.46, text: 'Ele abriu. Ficou branco.', sfx: 'thud', visual: { bg: 'lobby', cam: 'zoomIn', chars: [{ ...BRUNO, x: 540, y: 1450, scale: 1.38, expr: 'shock' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.08, padAfter: 0.18,
        text: 'A vaga treze tava penhorada por dívidas. Foi a leilão de manhã. A única compradora? Dona Lúcia.',
        subs: [
          { share: 0.42, text: 'A vaga 13 foi a leilão.', sfx: 'stamp', visual: { bg: 'sunburst:red', stamp: { text: 'VAGA PENHORADA', y: 760 } } },
          { share: 0.30, text: 'A única compradora?', sfx: 'boom', visual: { bg: 'flashback', chars: [{ ...LUCIA, x: 540, y: 1450, scale: 1.32, expr: 'happy' }] } },
          { share: 0.28, text: 'Dona Lúcia!', sfx: 'tada', visual: { bg: 'sunburst:gold:stars', chars: [{ ...LUCIA, x: 540, y: 1440, scale: 1.35, expr: 'stars', pose: 'wave', badge: 'DONA DAS 2' }], confetti: true } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.10, padAfter: 0.16,
        text: 'Aquele Fusca era placa preta de colecionador. E ela era dona de uma rede inteira de oficinas clássicas.',
        subs: [
          { share: 0.48, text: 'Fusca placa preta de colecionador.', sfx: 'chime', visual: { bg: 'sunburst:blue:stars', cars: [{ style: 'fusca', x: 540, y: 1420, scale: 1.65 }] } },
          { share: 0.52, text: 'Dona de oficinas clássicas!', sfx: 'pop', visual: { bg: 'sunburst:gold:stars', plaque: ['ESCRITURA OFICIAL', 'VAGA 12 + VAGA 13', 'DONA LÚCIA'] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.08, padAfter: 0.45,
        text: 'Mostrou a escritura. Chamou o guincho pro esportivo. E estacionou o Fusca azul. Bem no meio das duas.',
        subs: [
          { share: 0.48, text: 'Chamou o guincho pro esportivo.', sfx: 'whoosh', visual: { bg: 'garage', cam: 'shake', cars: [{ style: 'sports', fromX: 600, toX: 1260, y: 1490, scale: 1.15 }], chars: [{ ...BRUNO, x: 340, y: 1440, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'GUINCHADO!', y: 690 } } },
          { share: 0.52, text: 'Bem no meio das duas vagas!', sfx: 'tada', visual: { bg: 'garage', cam: 'zoomOut', cars: [{ style: 'fusca', x: 540, y: 1490, scale: 1.35 }], chars: [{ ...LUCIA, x: 540, y: 1320, scale: 1.0, expr: 'happy', pose: 'wave', badge: 'VAGA 12 + 13' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 3 — GORJETA R$ 0 (BELO HORIZONTE, 2026) — RITMO @DOUTORNOX
  // ==========================================================================
  {
    id: 'video_03_entregador_gorjeta',
    title: 'Gorjeta R$ 0 (Belo Horizonte, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Um gerente zerou a gorjeta de um entregador. Na chuva. Por três minutos de atraso.',
        subs: [
          { share: 0.54, text: 'Zerou a gorjeta na chuva.', sfx: 'whoosh', visual: { bg: 'street', bgOpts: { night: true, rain: true, awningTitle: 'BISTRÔ OURO', awningColor: '#92400E' }, heroTitle: ['GORJETA', 'R$ 0', '★ 1,0'], cars: [{ style: 'moto', x: 540, y: 1520, scale: 1.25 }], chars: [{ ...GABRIEL_MOTO, x: 540, y: 1390, expr: 'sad' }] } },
          { share: 0.46, text: 'Por 3 minutos de atraso.', sfx: 'stamp', visual: { bg: 'street', bgOpts: { night: true, rain: true }, phone: { header: 'AVALIAÇÃO DO APP', big: '★ 1,0', accent: '#DC2626', sub: 'GORJETA: R$ 0' } } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'No dia seguinte, o restaurante foi interditado. Antes do almoço.',
        subs: [
          { share: 1.0, text: 'INTERDITADO. Antes do almoço.', sfx: 'boom', visual: { bg: 'street', cam: 'shake', bgOpts: { awningTitle: 'BISTRÔ OURO', awningColor: '#92400E' }, stamp: { text: 'INTERDITADO', y: 760 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Dois mil e vinte e seis. Belo Horizonte. Nove e dez da noite.',
        subs: [
          { share: 0.56, text: '2026. Belo Horizonte, MG.', sfx: 'pop', visual: { bg: 'street', bgOpts: { night: true, rain: true }, streetSign: ['BELO HORIZONTE', 'MINAS GERAIS • 2026', '#1E3A8A', '#FFFFFF', 640] } },
          { share: 0.44, text: '21h10 da noite.', sfx: 'ding', visual: { bg: 'street', bgOpts: { night: true, rain: true }, clock: '21:10' } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Chuva forte. Gabriel, vinte e quatro anos. Corre de moto pro Bistrô Ouro. Quatrocentos reais por prato. Chegou três minutos depois.',
        subs: [
          { share: 0.54, text: 'Gabriel corre pro Bistrô Ouro.', sfx: 'whoosh', visual: { bg: 'street', bgOpts: { night: true, rain: true, awningTitle: 'BISTRÔ OURO', awningColor: '#92400E' }, cars: [{ style: 'moto', fromX: -120, toX: 540, y: 1520, scale: 1.25 }], chars: [{ ...GABRIEL_MOTO, fromX: -120, toX: 540, y: 1380, expr: 'neutral' }] } },
          { share: 0.46, text: '3 minutos de atraso.', sfx: 'pop', visual: { bg: 'street', bgOpts: { night: true, rain: true, awningTitle: 'BISTRÔ OURO', awningColor: '#92400E' }, chars: [{ ...GABRIEL_MOTO, x: 540, y: 1430, scale: 1.2, expr: 'sweat', badge: '+3 MIN', badgeColor: '#FACC15' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.16, padAfter: 0.14,
        text: 'Três minutos atrasado?! Não merece nem um centavo!',
        subs: [
          { share: 0.52, text: '“Três minutos atrasado?!”', sfx: 'boom', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'GERENTE', chars: [{ ...RICARDO, x: 540, y: 1450, scale: 1.38, expr: 'angry', pose: 'point', talking: true }] } },
          { share: 0.48, text: '“Não merece um centavo!”', sfx: 'thud', visual: { bg: 'sunburst:red', roleTag: 'GERENTE', chars: [{ ...RICARDO, x: 540, y: 1450, scale: 1.4, expr: 'angry', pose: 'hands_up', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.13, padAfter: 0.16,
        text: 'Zerou a gorjeta. Deu uma estrela. E pediu o bloqueio da conta.',
        subs: [
          { share: 0.52, text: 'Zerou a gorjeta. ★ 1,0.', sfx: 'slideDown', visual: { bg: 'street', bgOpts: { night: true }, phone: { header: 'ENTREGADOR', big: 'R$ 0', accent: '#DC2626', sub: '★ 1,0 • BLOQUEADO' } } },
          { share: 0.48, text: 'Pediu o bloqueio da conta.', sfx: 'stamp', visual: { bg: 'street', bgOpts: { night: true }, chars: [{ ...RICARDO, x: 360, y: 1430, expr: 'smug' }, { ...GABRIEL_MOTO, x: 740, y: 1430, expr: 'neutral' }], stamp: { text: 'BLOQUEADO', y: 740 } } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.10, padAfter: 0.18,
        text: 'Enquanto ele gritava, Gabriel olhou lá pro fundo. A porta da cozinha tava aberta. Comida no chão. Baratas perto da pia.',
        subs: [
          { share: 0.48, text: 'A porta da cozinha tava aberta.', sfx: 'whoosh', visual: { bg: 'kitchen', cam: 'zoomIn', chars: [{ ...GABRIEL_MOTO, x: 260, y: 1460, scale: 1.05, expr: 'shock' }] } },
          { share: 0.52, text: 'Comida no chão. Baratas.', sfx: 'boom', visual: { bg: 'kitchen', cam: 'shake' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.10, padAfter: 0.85, // PAUSA DRAMÁTICA @DOUTORNOX (0.85s)!
        text: 'Ele não discutiu. Só ajeitou o capacete. Com a câmera ligada. Gravando tudo. E foi embora.',
        subs: [
          { share: 0.56, text: 'Câmera no capacete. Gravando tudo.', sfx: 'ding', visual: { bg: 'street', cam: 'zoomIn', bgOpts: { night: true, rain: true }, chars: [{ ...GABRIEL_MOTO, x: 540, y: 1460, scale: 1.45, expr: 'smug', badge: '● REC', badgeColor: '#EF4444' }] } },
          { share: 0.44, text: 'E foi embora.', sfx: 'whoosh', visual: { bg: 'street', bgOpts: { night: true, rain: true }, cars: [{ style: 'moto', fromX: 480, toX: 1220, y: 1520, scale: 1.25 }], chars: [{ ...GABRIEL_MOTO, fromX: 480, toX: 1220, y: 1380, expr: 'neutral' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.04, padAfter: 0.18,
        text: 'O gerente não sabia de um detalhe. Gabriel entregava à noite pra pagar a faculdade. De manhã, era estagiário da vigilância sanitária.',
        subs: [
          { share: 0.48, text: 'À noite, fazia entregas.', sfx: 'pop', visual: { bg: 'flashback', chars: [{ ...GABRIEL_MOTO, x: 540, y: 1440, scale: 1.28, expr: 'neutral', badge: '21h • ENTREGAS', badgeColor: '#FACC15' }] } },
          { share: 0.52, text: 'De manhã, vigilância sanitária!', sfx: 'chime', visual: { bg: 'sunburst:blue:stars', roleTag: 'FISCALIZAÇÃO', chars: [{ ...GABRIEL_FISC, x: 540, y: 1440, scale: 1.32, expr: 'happy', pose: 'wave', badge: 'FISCAL', badgeColor: '#4ADE80' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.12, padAfter: 0.16,
        text: 'Dez horas da manhã seguinte. Gabriel voltou pro Bistrô Ouro. De colete oficial. Com dois fiscais atrás.',
        subs: [
          { share: 0.36, text: '10h da manhã seguinte.', sfx: 'ding', visual: { bg: 'street', bgOpts: { awningTitle: 'BISTRÔ OURO', awningColor: '#92400E' }, clock: '10:00' } },
          { share: 0.64, text: 'Colete oficial. Dois fiscais atrás.', sfx: 'boom', visual: { bg: 'lobby', elevOpen: true, roleTag: 'VIGILÂNCIA', chars: [{ ...FISCAL, x: 250, y: 1440, scale: 0.96, expr: 'neutral' }, { ...GABRIEL_FISC, x: 540, y: 1440, scale: 1.08, expr: 'smug' }, { ...FISCAL, x: 830, y: 1440, scale: 0.96, expr: 'neutral' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.10, padAfter: 0.18,
        text: 'O gerente quase caiu da cadeira. Cozinha reprovada na hora. Selo vermelho colado na vitrine: interditado.',
        subs: [
          { share: 0.44, text: 'Quase caiu da cadeira.', sfx: 'thud', visual: { bg: 'lobby', cam: 'zoomIn', chars: [{ ...RICARDO, x: 540, y: 1450, scale: 1.4, expr: 'sweat', pose: 'hands_up' }] } },
          { share: 0.56, text: 'Selo na vitrine: INTERDITADO.', sfx: 'stamp', visual: { bg: 'street', cam: 'shake', bgOpts: { awningTitle: 'BISTRÔ OURO', awningColor: '#92400E' }, stamp: { text: 'INTERDITADO', y: 780 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.45,
        text: 'Antes de sair, Gabriel deixou a avaliação dele pro restaurante. Uma estrela.',
        subs: [
          { share: 0.52, text: 'Deixou a avaliação dele.', sfx: 'pop', visual: { bg: 'sunburst:gold:stars', chars: [{ ...GABRIEL_FISC, x: 540, y: 1450, scale: 1.32, expr: 'happy', pose: 'wave' }] } },
          { share: 0.48, text: '★ 1,0 pro restaurante!', sfx: 'tada', visual: { bg: 'sunburst:gold:stars', phone: { header: 'BISTRÔ OURO', big: '★ 1,0', accent: '#DC2626', sub: 'INTERDITADO ✓' }, confetti: true } }
        ]
      }
    ]
  }
];
