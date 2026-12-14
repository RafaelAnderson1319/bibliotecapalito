// ============================================================================
// 4 NOVOS VÍDEOS ORIGINAIS (VERSÃO CURTA OBRIGATÓRIA <= 55 SEGUNDOS!)
// Regra permanente: alvo 46s–54s | 110–125 palavras | 4 pilares | @doutornox
// ============================================================================

// Vídeo 11 — O Tênis Rasgado na Academia VIP (Fortaleza, 2026)
const RAIMUNDO = { skin: '#C98A63', outfit: 'raimundo', hair: 'white_sides', mustache: true };
const MARCELO  = { skin: '#E2AC82', outfit: 'suit', hair: 'slick' };
const FILHO    = { skin: '#D4986A', outfit: 'investor', hair: 'slick' };

// Vídeo 12 — A Conta de R$ 4.800 (Vitória, 2025)
const DIEGO    = { skin: '#E5B289', outfit: 'bruno', hair: 'slick' };
const CAMILA   = { skin: '#D99E72', outfit: 'waitress', hair: 'bun' };
const DIRETOR  = { skin: '#E2AC82', outfit: 'investor', hair: 'slick', glasses: true };

// Vídeo 13 — Os 3 Metros de Muro (Ribeirão Preto, 2026)
const HELENA   = { skin: '#E8B894', outfit: 'helena', hair: 'bun', glasses: true };
const RENAN    = { skin: '#D4986A', outfit: 'suit', hair: 'slick' };
const PATRICIA = { skin: '#E5B289', outfit: 'clara_exec', hair: 'bun', glasses: true };

// Vídeo 14 — O Assento 1A (Brasília, 2026)
const VITOR      = { skin: '#E2AC82', outfit: 'hoodie', hair: 'bangs' };
const VANESSA    = { skin: '#E8B894', outfit: 'vanessa', hair: 'bun' };
const COMANDANTE = { skin: '#C98A63', outfit: 'pilot', hair: 'white_sides', mustache: true };

module.exports = [
  // ==========================================================================
  // VÍDEO 11 — O TÊNIS RASGADO NA ACADEMIA VIP (FORTALEZA, 2026) — ~49s
  // ==========================================================================
  {
    id: 'video_11_tenis_academia_vip',
    title: 'O Tênis Rasgado na Academia VIP (Fortaleza, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Uma academia de luxo barrou um senhor pelo tênis rasgado. Sete dias depois, o gerente pediu emprego pra ele.',
        subs: [
          { share: 0.54, text: 'Barrou pelo tênis rasgado!', sfx: 'whoosh', visual: { bg: 'gym', bgOpts: { blocked: true }, heroTitle: ['CATRACA', 'BLOQUEADA', 'R$ 6,5M'], chars: [{ ...MARCELO, x: 370, y: 1430, expr: 'angry', pose: 'point' }, { ...RAIMUNDO, x: 720, y: 1430, expr: 'neutral' }] } },
          { share: 0.46, text: '7 dias depois pediu emprego!', sfx: 'stamp', visual: { bg: 'sunburst:blue:stars', sneakerProp: true } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Dois mil e vinte e seis. Fortaleza. Cinco e quarenta da manhã.',
        subs: [
          { share: 0.58, text: '2026. Meireles, Fortaleza.', sfx: 'pop', visual: { bg: 'street', streetSign: ['MEIRELES', 'FORTALEZA • CE • 2026', '#0EA5E9', '#FFFFFF', 640] } },
          { share: 0.42, text: '05h40 da manhã.', sfx: 'ding', visual: { bg: 'gym', clock: '05:40' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'Seu Raimundo pagava em dia há quatro anos, treinando de tênis remendado. Até o gerente novo, Marcelo, bloquear a catraca dele rindo.',
        subs: [
          { share: 0.48, text: '4 anos pagando em dia.', sfx: 'pop', visual: { bg: 'gym', chars: [{ ...RAIMUNDO, x: 540, y: 1430, scale: 1.24, expr: 'happy', badge: '4 ANOS EM DIA' }] } },
          { share: 0.52, text: 'Gerente bloqueou a catraca!', sfx: 'slam', visual: { bg: 'gym', bgOpts: { blocked: true }, roleTag: 'GERENTE', chars: [{ ...MARCELO, x: 360, y: 1430, expr: 'smug', pose: 'point' }, { ...RAIMUNDO, x: 720, y: 1430, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.12, padAfter: 0.08,
        text: 'Aqui agora é padrão elite, tio. Com esse tênis velho você queima nosso filme. Vai treinar na praça.',
        subs: [
          { share: 1.0, text: '“Vai treinar na praça, tio!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'GERENTE', chars: [{ ...MARCELO, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.65,
        text: 'Seu Raimundo não discutiu. Só saiu calado.',
        subs: [
          { share: 1.0, text: 'Saiu sem dizer uma palavra.', sfx: 'ding', visual: { bg: 'gym', bgOpts: { blocked: true }, cam: 'zoomIn', chars: [{ ...RAIMUNDO, x: 540, y: 1430, scale: 1.2, expr: 'neutral' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.14, padAfter: 0.08,
        text: 'Uma semana depois, o prédio endividado foi a leilão. O filho do Seu Raimundo — dono de fábrica de suplementos — arrematou tudo por seis milhões e meio à vista e deu de presente pro pai.',
        subs: [
          { share: 0.36, text: 'Prédio foi a leilão!', sfx: 'slam', visual: { bg: 'gym', bgOpts: { reopened: true }, cam: 'shake', chars: [{ ...MARCELO, x: 540, y: 1440, scale: 1.28, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'LEILÃO JUDICIAL', y: 740 } } },
          { share: 0.34, text: 'Filho pagou R$ 6,5 milhões!', sfx: 'chime', visual: { bg: 'sunburst:green:money', roleTag: 'FILHO', chars: [{ ...FILHO, x: 540, y: 1440, scale: 1.28, expr: 'happy', pose: 'wave', badge: 'R$ 6,5 MILHÕES' }] } },
          { share: 0.30, text: 'Presente pro pai!', sfx: 'ding', visual: { bg: 'flashback', plaque: ['ACADEMIA RAIMUNDO', 'ARREMATADA À VISTA', 'R$ 6.500.000'] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.14, padAfter: 0.06,
        text: 'Marcelo apareceu suando com o currículo na mão. Seu Raimundo sorriu de tênis velho.',
        subs: [
          { share: 1.0, text: 'Marcelo voltou pedindo emprego!', sfx: 'pop', visual: { bg: 'gym', bgOpts: { reopened: true }, chars: [{ ...RAIMUNDO, x: 370, y: 1430, expr: 'happy', badge: 'DONO' }, { ...MARCELO, x: 720, y: 1430, expr: 'sweat', pose: 'sad_slump' }] } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.08, padAfter: 0.30,
        text: 'Aqui não tem catraca pra preconceito, Marcelo. Mas pro seu cargo já tem fila na praça.',
        subs: [
          { share: 1.0, text: '“Pro seu cargo já tem fila!”', sfx: 'tada', visual: { bg: 'street', bgOpts: { awningTitle: 'ACADEMIA RAIMUNDO', awningColor: '#166534' }, chars: [{ ...RAIMUNDO, x: 280, y: 1510, scale: 1.08, expr: 'happy', pose: 'wave', talking: true, badge: 'PROPRIETÁRIO' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 12 — A CONTA DE R$ 4.800 (VITÓRIA, 2025) — ~49s
  // ==========================================================================
  {
    id: 'video_12_conta_influenciador',
    title: 'A Conta de R$ 4.800 (Vitória, 2025)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Um influenciador pediu quatro mil e oitocentos reais de carne e disse que pagava com dois stories. Dez minutos depois, perdeu oitenta mil por mês ao vivo.',
        subs: [
          { share: 0.54, text: 'Conta R$ 4.800: “2 stories!”', sfx: 'whoosh', visual: { bg: 'steakhouse', heroTitle: ['CONTA DE', 'R$ 4.800', '2 STORIES'], chars: [{ ...DIEGO, x: 370, y: 1430, expr: 'smug' }, { ...CAMILA, x: 720, y: 1430, expr: 'shock' }] } },
          { share: 0.46, text: 'Perdeu R$ 80 mil/mês AO VIVO!', sfx: 'tear', visual: { bg: 'sunburst:red', cam: 'shake', contract: { title: 'R$ 80 MIL/MÊS', tear: true } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Dois mil e vinte e cinco. Vitória. Nove e meia da noite.',
        subs: [
          { share: 0.58, text: '2025. Praia do Canto, Vitória.', sfx: 'pop', visual: { bg: 'street', bgOpts: { night: true }, streetSign: ['PRAIA DO CANTO', 'VITÓRIA • ES • 2025', '#1D4ED8', '#FFFFFF', 640] } },
          { share: 0.42, text: '21h30 da noite.', sfx: 'ding', visual: { bg: 'steakhouse', clock: '21:30' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'Diego tinha quatrocentos mil seguidores. Pediu wagyu e vinho caro com seis amigos. Quando a garçonete Camila trouxe a maquininha, ele abriu live na cara dela.',
        subs: [
          { share: 0.48, text: 'Conta fechou em R$ 4.800.', sfx: 'ding', visual: { bg: 'steakhouse', billProp: { amount: 'R$ 4.800', sub: 'WAGYU + VINHO' } } },
          { share: 0.52, text: 'Abriu live humilhando Camila!', sfx: 'slam', visual: { bg: 'steakhouse', chars: [{ ...DIEGO, x: 360, y: 1430, expr: 'angry', pose: 'point', badge: 'LIVE ●' }, { ...CAMILA, x: 720, y: 1430, expr: 'sad' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.12, padAfter: 0.08,
        text: 'Olha ela querendo me cobrar! Rasga essa comanda agora ou eu destruo a nota de vocês no Google!',
        subs: [
          { share: 1.0, text: '“Rasga essa comanda agora!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'AO VIVO', chars: [{ ...DIEGO, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.65,
        text: 'Camila segurou o choro. Diego levantou rindo sem pagar um centavo.',
        subs: [
          { share: 1.0, text: 'Levantou rindo sem pagar nada.', sfx: 'whoosh', visual: { bg: 'steakhouse', cam: 'zoomIn', chars: [{ ...CAMILA, x: 540, y: 1430, scale: 1.22, expr: 'sad', pose: 'sad_slump' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.14, padAfter: 0.08,
        text: 'Só não viu quem jantava na mesa onze atrás dele: o diretor da marca que pagava oitenta mil por mês pro próprio Diego. Ele pagou a conta, deu mil reais de gorjeta pra Camila e falou direto na live.',
        subs: [
          { share: 0.34, text: 'Diretor na mesa 11!', sfx: 'chime', visual: { bg: 'steakhouse', roleTag: 'MESA 11', chars: [{ ...DIRETOR, x: 540, y: 1430, scale: 1.24, expr: 'neutral', badge: 'PATROCINADOR' }] } },
          { share: 0.33, text: 'Pagava R$ 80 mil/mês pro Diego!', sfx: 'ding', visual: { bg: 'sunburst:blue:stars', phone: { header: 'PATROCÍNIO', big: 'R$ 80.000/MÊS', accent: '#16A34A', sub: 'DIRETOR NA MESA 11' } } },
          { share: 0.33, text: 'Pagou tudo + R$ 1.000 gorjeta!', sfx: 'chime', visual: { bg: 'steakhouse', chars: [{ ...DIRETOR, x: 370, y: 1430, expr: 'happy', badge: '+R$ 1.000' }, { ...CAMILA, x: 710, y: 1430, expr: 'stars', pose: 'wave' }], hearts: true } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.08, padAfter: 0.08,
        text: 'Seu contrato acaba agora, ao vivo. E a Polícia Militar já tá na porta.',
        subs: [
          { share: 1.0, text: '“Contrato encerrado AO VIVO!”', sfx: 'tear', visual: { bg: 'steakhouse', cam: 'shake', contract: { title: 'R$ 80 MIL/MÊS', tear: true }, stamp: { text: 'RESCINDIDO', y: 1210 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.14, padAfter: 0.30,
        text: 'Diego perdeu duzentos mil seguidores naquela noite. E a churrascaria lotou por três meses.',
        subs: [
          { share: 0.46, text: 'Perdeu 200 mil seguidores!', sfx: 'stamp', visual: { bg: 'sunburst:red', phone: { header: 'PERFIL DIEGO', big: '-200.000', accent: '#DC2626', sub: 'PATROCÍNIO CANCELADO' } } },
          { share: 0.54, text: 'Churrascaria lotada!', sfx: 'tada', visual: { bg: 'street', bgOpts: { awningTitle: 'CHURRASCARIA DO JORGE', awningColor: '#7C2D12' }, chars: [{ ...CAMILA, x: 280, y: 1510, scale: 1.08, expr: 'happy', pose: 'wave', badge: 'LOTADA ✓' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 13 — OS 3 METROS DE MURO (RIBEIRÃO PRETO, 2026) — ~49s
  // ==========================================================================
  {
    id: 'video_13_tres_metros_muro',
    title: 'Os 3 Metros de Muro (Ribeirão Preto, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Um empresário invadiu três metros do quintal da vizinha pra fazer uma piscina. Seis meses depois, uma retroescavadeira quebrou tudo em vinte minutos.',
        subs: [
          { share: 0.54, text: 'Invadiu 3m pra fazer piscina!', sfx: 'whoosh', visual: { bg: 'backyard', bgOpts: { pool: true }, heroTitle: ['INVADIU', '3 METROS', 'PISCINA'], chars: [{ ...RENAN, x: 370, y: 1440, expr: 'smug' }, { ...HELENA, x: 720, y: 1440, expr: 'shock' }] } },
          { share: 0.46, text: 'Quebrou tudo em 20 minutos!', sfx: 'slam', visual: { bg: 'backyard', bgOpts: { demolished: true }, cam: 'shake', stamp: { text: 'DEMOLIDA', y: 690 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Dois mil e vinte e seis. Ribeirão Preto. Sete da manhã.',
        subs: [
          { share: 0.58, text: '2026. Ribeirão Preto, SP.', sfx: 'pop', visual: { bg: 'street', streetSign: ['RIBEIRÃO PRETO', 'SÃO PAULO • 2026', '#16A34A', '#FFFFFF', 640] } },
          { share: 0.42, text: '07 horas da manhã.', sfx: 'ding', visual: { bg: 'backyard', bgOpts: { pool: true }, clock: '07:00' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'Quando Dona Helena viajou por uma semana, o vizinho rico, Renan, derrubou o muro dela e avançou três metros pra caber a piscina. Quando ela mostrou a escritura, ele riu.',
        subs: [
          { share: 0.50, text: 'Derrubou o muro enquanto viajou!', sfx: 'slam', visual: { bg: 'backyard', bgOpts: { pool: true }, roleTag: 'EMPRESÁRIO', chars: [{ ...RENAN, x: 540, y: 1440, scale: 1.24, expr: 'smug', badge: 'MANSÃO R$ 5M' }] } },
          { share: 0.50, text: 'Riu da escritura dela!', sfx: 'whoosh', visual: { bg: 'backyard', bgOpts: { pool: true }, chars: [{ ...RENAN, x: 370, y: 1440, expr: 'smug' }, { ...HELENA, x: 720, y: 1440, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.12, padAfter: 0.08,
        text: 'Vai brigar contra os meus advogados? Aceita dez mil reais e fica quieta, porque a piscina já tá pronta.',
        subs: [
          { share: 1.0, text: '“Aceita R$ 10 mil e fica quieta!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'VIZINHO', chars: [{ ...RENAN, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.65,
        text: 'Helena guardou a escritura. E ligou pra própria filha.',
        subs: [
          { share: 1.0, text: 'Ligou pra própria filha...', sfx: 'ding', visual: { bg: 'backyard', bgOpts: { pool: true }, cam: 'zoomIn', chars: [{ ...HELENA, x: 540, y: 1440, scale: 1.22, expr: 'neutral' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.14, padAfter: 0.08,
        text: 'Doutora Patrícia era perita judicial do tribunal. Em quarenta e oito horas, o drone provou invasão de três metros e vinte e corte ilegal de árvore. A liminar veio pesada: multa de cinco mil por dia, demolição imediata e duzentos e oitenta mil de indenização.',
        subs: [
          { share: 0.34, text: 'Filha era perita judicial!', sfx: 'chime', visual: { bg: 'backyard', bgOpts: { pool: true, drone: true }, chars: [{ ...PATRICIA, x: 370, y: 1440, expr: 'smug', badge: 'TRIBUNAL' }, { ...HELENA, x: 710, y: 1440, expr: 'happy' }] } },
          { share: 0.33, text: 'Drone cravou 3,20m + multa!', sfx: 'slam', visual: { bg: 'flashback', droneProp: true } },
          { share: 0.33, text: 'Demolição + R$ 280 mil!', sfx: 'stamp', visual: { bg: 'backyard', bgOpts: { demolished: true }, chars: [{ ...RENAN, x: 540, y: 1450, scale: 1.24, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'DEMOLIÇÃO IMEDIATA', y: 740 } } }
        ]
      },
      {
        block: 4, speaker: 'female', rate: 1.08, padAfter: 0.06,
        text: 'O muro era pequeno, seu Renan. Mas a lei é maior que a sua piscina.',
        subs: [
          { share: 1.0, text: '“A lei é maior que a piscina!”', sfx: 'ding', visual: { bg: 'backyard', bgOpts: { demolished: true }, chars: [{ ...HELENA, x: 370, y: 1440, expr: 'happy', talking: true }, { ...RENAN, x: 720, y: 1440, expr: 'sad', pose: 'sad_slump' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.14, padAfter: 0.30,
        text: 'Helena reformou a casa inteira com o dinheiro do vizinho.',
        subs: [
          { share: 1.0, text: 'Reformou tudo com R$ 280 mil!', sfx: 'tada', visual: { bg: 'sunburst:green:money', chars: [{ ...HELENA, x: 370, y: 1440, scale: 1.18, expr: 'happy', pose: 'wave', badge: 'R$ 280 MIL ✓' }, { ...PATRICIA, x: 710, y: 1440, scale: 1.18, expr: 'happy' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 14 — O ASSENTO 1A (BRASÍLIA, 2026) — ~49s
  // ==========================================================================
  {
    id: 'video_14_assento_1a',
    title: 'O Assento 1A (Brasília, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Uma executiva fez escândalo exigindo tirar um jovem de moletom da poltrona um A. Dez minutos depois, ela foi expulsa do avião.',
        subs: [
          { share: 0.54, text: 'Escândalo pelo assento 1A!', sfx: 'whoosh', visual: { bg: 'airplane', heroTitle: ['ASSENTO', '1A VIP', 'R$ 18 MIL'], chars: [{ ...VANESSA, x: 370, y: 1430, expr: 'angry', pose: 'point' }, { ...VITOR, x: 720, y: 1430, expr: 'neutral' }] } },
          { share: 0.46, text: 'ELA foi expulsa do avião!', sfx: 'stamp', visual: { bg: 'airplane', cam: 'shake', chars: [{ ...VANESSA, x: 540, y: 1450, scale: 1.26, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'DESEMBARCADA', y: 720 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Dois mil e vinte e seis. Aeroporto de Brasília. Oito e quarenta da noite.',
        subs: [
          { share: 0.58, text: '2026. Aeroporto de Brasília.', sfx: 'pop', visual: { bg: 'street', bgOpts: { night: true }, streetSign: ['AEROPORTO BSB', 'BRASÍLIA • DF • 2026', '#0F172A', '#38BDF8', 640] } },
          { share: 0.42, text: '20h40 da noite.', sfx: 'ding', visual: { bg: 'airplane', clock: '20:40' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'No voo pra Lisboa, Vitor sentou quieto de moletom na classe executiva. Vanessa, na poltrona ao lado, gritou pro avião inteiro e empurrou a mochila dele pro corredor.',
        subs: [
          { share: 0.48, text: 'Vitor de moletom no assento 1A.', sfx: 'pop', visual: { bg: 'airplane', chars: [{ ...VITOR, x: 540, y: 1430, scale: 1.22, expr: 'happy', badge: 'ASSENTO 1A' }] } },
          { share: 0.52, text: 'Vanessa gritou e empurrou a mochila!', sfx: 'slam', visual: { bg: 'airplane', roleTag: 'EXECUTIVA', chars: [{ ...VANESSA, x: 360, y: 1430, expr: 'angry', pose: 'point' }, { ...VITOR, x: 720, y: 1430, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'female', rate: 1.12, padAfter: 0.08,
        text: 'Eu paguei dezoito mil reais pra não sentar do lado de quem errou de corredor! Tira ele daqui agora!',
        subs: [
          { share: 1.0, text: '“Paguei R$ 18 mil! Tira ele!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'PASSAGEIRA 1B', chars: [{ ...VANESSA, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.65,
        text: 'Vitor não respondeu. Só olhou pra porta da cabine.',
        subs: [
          { share: 1.0, text: 'Olhou pra porta da cabine...', sfx: 'chime', visual: { bg: 'airplane', cam: 'zoomIn', chars: [{ ...VITOR, x: 540, y: 1430, scale: 1.24, expr: 'neutral' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.14, padAfter: 0.08,
        text: 'O próprio comandante saiu e apertou a mão do Vitor. Ele era o engenheiro de emergência convidado pelo presidente da companhia pra salvar quarenta voos na Europa.',
        subs: [
          { share: 0.50, text: 'Comandante cumprimentou Vitor!', sfx: 'chime', visual: { bg: 'airplane', roleTag: 'COMANDANTE', chars: [{ ...COMANDANTE, x: 370, y: 1430, expr: 'happy', pose: 'wave', badge: 'COMANDANTE' }, { ...VITOR, x: 710, y: 1430, expr: 'happy' }] } },
          { share: 0.50, text: 'Passagem emitida pelo CEO!', sfx: 'ding', visual: { bg: 'flashback', ticketProp: true } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.08, padAfter: 0.08,
        text: 'Por conduta abusiva, a senhora não embarca hoje. Pode retirar suas malas.',
        subs: [
          { share: 1.0, text: '“A senhora NÃO embarca hoje!”', sfx: 'stamp', visual: { bg: 'airplane', cam: 'shake', roleTag: 'COMANDANTE', chars: [{ ...COMANDANTE, x: 370, y: 1430, expr: 'angry', pose: 'point', talking: true }, { ...VANESSA, x: 720, y: 1430, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'EMBARQUE NEGADO', y: 690 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.14, padAfter: 0.30,
        text: 'Vanessa saiu sob aplausos. E Vitor decolou dormindo com as duas poltronas livres.',
        subs: [
          { share: 1.0, text: 'Decolou com 2 poltronas livres!', sfx: 'tada', visual: { bg: 'sunburst:green:stars', chars: [{ ...VITOR, x: 540, y: 1440, scale: 1.28, expr: 'happy', pose: 'wave', badge: '1A + 1B LIVRES' }], confetti: true } }
        ]
      }
    ]
  }
];
