// ============================================================================
// 4 NOVOS VÍDEOS ORIGINAIS (LOTE 4 — DIAS ATUAIS 2025/2026) — ESTILO 2D BLOCKY
// Narração @doutornox staccato + múltiplas vozes + pausa dramática 0.85s + piano
// Fórmula: 1. Absurdo -> 2. Ano/Lugar/Hora -> 3. Problema Cresce -> 4. Virada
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
  // VÍDEO 11 — O TÊNIS RASGADO NA ACADEMIA VIP (FORTALEZA, 2026)
  // ==========================================================================
  {
    id: 'video_11_tenis_academia_vip',
    title: 'O Tênis Rasgado na Academia VIP (Fortaleza, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Uma academia de luxo bloqueou a catraca de um senhor de tênis rasgado na frente de todo mundo.',
        subs: [
          { share: 0.56, text: 'Bloqueou a catraca do senhor!', sfx: 'whoosh', visual: { bg: 'gym', bgOpts: { blocked: true }, heroTitle: ['CATRACA', 'BLOQUEADA', 'R$ 6,5M'], chars: [{ ...MARCELO, x: 370, y: 1430, expr: 'angry', pose: 'point' }, { ...RAIMUNDO, x: 720, y: 1430, expr: 'neutral' }] } },
          { share: 0.44, text: 'Por causa de um tênis velho.', sfx: 'pop', visual: { bg: 'sunburst:blue:stars', sneakerProp: true } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'Na semana seguinte, o gerente teve que pedir emprego pra ele.',
        subs: [
          { share: 1.0, text: 'Teve que pedir emprego pra ele!', sfx: 'stamp', visual: { bg: 'gym', bgOpts: { reopened: true }, chars: [{ ...MARCELO, x: 540, y: 1450, scale: 1.25, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'NOVA DIREÇÃO', color: '#16A34A', y: 720 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Dois mil e vinte e seis. Meireles, Fortaleza. Cinco e quarenta da manhã.',
        subs: [
          { share: 0.58, text: '2026. Meireles, Fortaleza.', sfx: 'pop', visual: { bg: 'street', streetSign: ['MEIRELES', 'FORTALEZA • CE • 2026', '#0EA5E9', '#FFFFFF', 640] } },
          { share: 0.42, text: '05h40 da manhã.', sfx: 'ding', visual: { bg: 'gym', clock: '05:40' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.12,
        text: 'Seu Raimundo tinha cinquenta e oito anos. Chegava todo dia de madrugada com um tênis velho remendado e pagava a mensalidade em dia há quatro anos.',
        subs: [
          { share: 1.0, text: '4 anos pagando em dia às 5h40.', sfx: 'pop', visual: { bg: 'gym', chars: [{ ...RAIMUNDO, x: 540, y: 1430, scale: 1.24, expr: 'happy', badge: '4 ANOS EM DIA' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'A academia contratou um gerente novo, Marcelo, que queria transformar o espaço num clube só de influenciadores.',
        subs: [
          { share: 1.0, text: 'Novo gerente queria “clube elite”.', sfx: 'whoosh', visual: { bg: 'gym', roleTag: 'GERENTE NOVO', chars: [{ ...MARCELO, x: 540, y: 1430, scale: 1.24, expr: 'smug', badge: 'ELITE VIP' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'Numa segunda-feira, Marcelo bloqueou a catraca do Seu Raimundo na frente de dez alunos e apontou pro pé dele rindo.',
        subs: [
          { share: 1.0, text: 'Bloqueou a catraca rindo dele!', sfx: 'slam', visual: { bg: 'gym', bgOpts: { blocked: true }, chars: [{ ...MARCELO, x: 360, y: 1430, expr: 'smug', pose: 'point' }, { ...RAIMUNDO, x: 720, y: 1430, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.06, padAfter: 0.12,
        text: 'Aqui agora é padrão elite, tio. Com esse tênis rasgado você queima o filme da nossa academia. Vai fazer barra na praça.',
        subs: [
          { share: 1.0, text: '“Vai fazer barra na praça, tio!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'GERENTE', chars: [{ ...MARCELO, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.08, padAfter: 0.12,
        text: 'A mensalidade eu devolvo no Pix. Só não pisa mais aqui.',
        subs: [
          { share: 1.0, text: '“Só não pisa mais aqui!”', sfx: 'whoosh', visual: { bg: 'sunburst:red', roleTag: 'GERENTE', chars: [{ ...MARCELO, x: 540, y: 1440, scale: 1.32, expr: 'smug', pose: 'wave', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.06, padAfter: 0.85,
        text: 'Seu Raimundo olhou a luz vermelha da catraca. Não respondeu uma palavra. Deu meia volta e saiu andando devagar.',
        subs: [
          { share: 1.0, text: 'Olhou a catraca... e saiu calado.', sfx: 'ding', visual: { bg: 'gym', bgOpts: { blocked: true }, cam: 'zoomIn', chars: [{ ...RAIMUNDO, x: 540, y: 1430, scale: 1.2, expr: 'neutral' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Sete dias depois, Marcelo chegou sorrindo pra abrir a academia... e deu de cara com um cadeado novo e uma faixa gigante: Nova Direção.',
        subs: [
          { share: 1.0, text: '7 dias depois: NOVA DIREÇÃO!', sfx: 'slam', visual: { bg: 'gym', bgOpts: { reopened: true }, cam: 'shake', chars: [{ ...MARCELO, x: 540, y: 1440, scale: 1.28, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'LEILÃO JUDICIAL', y: 740 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'A rede antiga estava atolada em dívidas e o imóvel inteiro foi a leilão judicial naquela semana.',
        subs: [
          { share: 1.0, text: 'Imóvel foi a leilão judicial!', sfx: 'whoosh', visual: { bg: 'boardroom', contract: { title: 'LEILÃO: R$ 6,5M', tear: false } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Quem arrematou o prédio e todos os aparelhos por seis milhões e meio de reais à vista? O filho do Seu Raimundo — dono de uma fábrica de suplementos que começou vendendo pote na mochila.',
        subs: [
          { share: 0.52, text: 'Arrematou por R$ 6,5 milhões!', sfx: 'chime', visual: { bg: 'sunburst:green:money', roleTag: 'FILHO', chars: [{ ...FILHO, x: 540, y: 1440, scale: 1.28, expr: 'happy', pose: 'wave', badge: 'R$ 6,5 MILHÕES' }] } },
          { share: 0.48, text: 'Presente de aniversário pro pai!', sfx: 'tada', visual: { bg: 'flashback', plaque: ['ACADEMIA RAIMUNDO', 'ARREMATADA À VISTA', 'R$ 6.500.000'] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.12,
        text: 'Na reabertura, Marcelo apareceu suando frio de currículo na mão. Seu Raimundo sorriu usando o mesmo tênis velho.',
        subs: [
          { share: 1.0, text: 'Marcelo apareceu pedindo emprego!', sfx: 'pop', visual: { bg: 'gym', bgOpts: { reopened: true }, chars: [{ ...RAIMUNDO, x: 370, y: 1430, expr: 'happy', badge: 'DONO' }, { ...MARCELO, x: 720, y: 1430, expr: 'sweat', pose: 'sad_slump' }] } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.02, padAfter: 0.45,
        text: 'Aqui agora não tem catraca pra preconceito, Marcelo. Mas pro seu cargo já tem fila na praça.',
        subs: [
          { share: 1.0, text: '“Pro seu cargo já tem fila na praça!”', sfx: 'tada', visual: { bg: 'street', bgOpts: { awningTitle: 'ACADEMIA RAIMUNDO', awningColor: '#166534' }, chars: [{ ...RAIMUNDO, x: 280, y: 1510, scale: 1.08, expr: 'happy', pose: 'wave', talking: true, badge: 'PROPRIETÁRIO' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 12 — A CONTA DE R$ 4.800 (VITÓRIA, 2025)
  // ==========================================================================
  {
    id: 'video_12_conta_influenciador',
    title: 'A Conta de R$ 4.800 (Vitória, 2025)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Um influenciador pediu quatro mil e oitocentos reais em carne importada e disse que ia pagar com dois stories.',
        subs: [
          { share: 0.56, text: 'Conta R$ 4.800. “Pago com stories!”', sfx: 'whoosh', visual: { bg: 'steakhouse', heroTitle: ['CONTA DE', 'R$ 4.800', '2 STORIES'], chars: [{ ...DIEGO, x: 370, y: 1430, expr: 'smug' }, { ...CAMILA, x: 720, y: 1430, expr: 'shock' }] } },
          { share: 0.44, text: 'Quis sair sem pagar nada!', sfx: 'pop', visual: { bg: 'sunburst:red', billProp: { amount: 'R$ 4.800', sub: 'PAGO COM 2 STORIES?!' } } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'Dez minutos depois, perdeu um contrato de oitenta mil por mês ao vivo.',
        subs: [
          { share: 1.0, text: 'Perdeu R$ 80 mil/mês AO VIVO!', sfx: 'tear', visual: { bg: 'sunburst:red', cam: 'shake', contract: { title: 'R$ 80 MIL/MÊS', tear: true } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Dois mil e vinte e cinco. Praia do Canto, Vitória. Nove e meia da noite.',
        subs: [
          { share: 0.58, text: '2025. Praia do Canto, Vitória.', sfx: 'pop', visual: { bg: 'street', bgOpts: { night: true }, streetSign: ['PRAIA DO CANTO', 'VITÓRIA • ES • 2025', '#1D4ED8', '#FFFFFF', 640] } },
          { share: 0.42, text: '21h30 da noite.', sfx: 'ding', visual: { bg: 'steakhouse', clock: '21:30' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.12,
        text: 'Diego ostentava quatrocentos mil seguidores. Entrou na churrascaria familiar do Seu Jorge com seis amigos pedindo tudo do mais caro: wagyu, vinho importado e sobremesa.',
        subs: [
          { share: 1.0, text: '400 mil seguidores. Pediu tudo!', sfx: 'pop', visual: { bg: 'steakhouse', roleTag: 'INFLUENCIADOR', chars: [{ ...DIEGO, x: 540, y: 1430, scale: 1.24, expr: 'smug', pose: 'wave', badge: '400K' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'A conta fechou em quatro mil e oitocentos reais. Quando a garçonete jovem, Camila, trouxe a maquininha, Diego abriu uma live apontando o celular pra cara dela.',
        subs: [
          { share: 0.48, text: 'Conta fechou em R$ 4.800.', sfx: 'ding', visual: { bg: 'steakhouse', billProp: { amount: 'R$ 4.800', sub: 'WAGYU + VINHO' } } },
          { share: 0.52, text: 'Abriu live humilhando a garçonete!', sfx: 'slam', visual: { bg: 'steakhouse', chars: [{ ...DIEGO, x: 360, y: 1430, expr: 'angry', pose: 'point', badge: 'LIVE ●' }, { ...CAMILA, x: 720, y: 1430, expr: 'sad' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.06, padAfter: 0.12,
        text: 'Gente, olha essa garçonete querendo me cobrar! Eu dei visibilidade pra esse lugarzinho! Ou rasga essa comanda agora ou eu destruo a nota de vocês no Google!',
        subs: [
          { share: 1.0, text: '“Rasga essa comanda agora!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'AO VIVO', chars: [{ ...DIEGO, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'O salão inteiro ficou em silêncio. Camila segurou o choro. Diego riu pros amigos e levantou pra sair sem pagar um centavo.',
        subs: [
          { share: 1.0, text: 'Camila quase chorou na hora.', sfx: 'whoosh', visual: { bg: 'steakhouse', chars: [{ ...CAMILA, x: 540, y: 1430, scale: 1.22, expr: 'sad', pose: 'sad_slump' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.08, padAfter: 0.85,
        text: 'Dois stories já pagaram o seu mês inteiro, mocinha.',
        subs: [
          { share: 1.0, text: '“Dois stories já pagaram!”', sfx: 'pop', visual: { bg: 'sunburst:red', roleTag: 'INFLUENCIADOR', chars: [{ ...DIEGO, x: 540, y: 1440, scale: 1.3, expr: 'smug', pose: 'wave', talking: true }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Diego só não olhou pra mesa onze — logo atrás da cadeira dele.',
        subs: [
          { share: 1.0, text: 'Só não olhou pra mesa 11...', sfx: 'chime', visual: { bg: 'steakhouse', cam: 'zoomIn', roleTag: 'MESA 11', chars: [{ ...DIRETOR, x: 540, y: 1430, scale: 1.24, expr: 'neutral', badge: 'PATROCINADOR' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'O homem quieto jantando com a esposa era o diretor de marketing da marca de bebidas que pagava oitenta mil reais por mês de patrocínio pro próprio Diego.',
        subs: [
          { share: 1.0, text: 'Pagava R$ 80 mil/mês pro Diego!', sfx: 'ding', visual: { bg: 'sunburst:blue:stars', phone: { header: 'PATROCÍNIO', big: 'R$ 80.000/MÊS', accent: '#16A34A', sub: 'DIRETOR NA MESA 11' } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Levantou devagar, encostou o cartão na maquininha da Camila, pagou os quatro mil e oitocentos com mil reais de gorjeta e olhou direto pra live ainda aberta do Diego.',
        subs: [
          { share: 1.0, text: 'Pagou tudo + R$ 1.000 de gorjeta!', sfx: 'chime', visual: { bg: 'steakhouse', chars: [{ ...DIRETOR, x: 370, y: 1430, expr: 'happy', badge: '+R$ 1.000' }, { ...CAMILA, x: 710, y: 1430, expr: 'stars', pose: 'wave' }], hearts: true } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.03, padAfter: 0.14,
        text: 'O seu contrato com a nossa marca está encerrado agora, ao vivo. E a Polícia Militar já tá na porta esperando você explicar o golpe.',
        subs: [
          { share: 0.52, text: '“Contrato encerrado AO VIVO!”', sfx: 'tear', visual: { bg: 'steakhouse', cam: 'shake', contract: { title: 'R$ 80 MIL/MÊS', tear: true }, stamp: { text: 'RESCINDIDO', y: 1210 } } },
          { share: 0.48, text: '“E a Polícia tá na porta!”', sfx: 'slam', visual: { bg: 'steakhouse', chars: [{ ...DIEGO, x: 540, y: 1440, scale: 1.32, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'GOLPE AO VIVO', y: 720 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.08, padAfter: 0.45,
        text: 'Em uma noite, Diego perdeu duzentos mil seguidores, perdeu o patrocínio e pagou a conta dobrada na delegacia. E a churrascaria do Seu Jorge lotou por três meses seguidos.',
        subs: [
          { share: 0.48, text: 'Perdeu 200 mil seguidores!', sfx: 'stamp', visual: { bg: 'sunburst:red', phone: { header: 'PERFIL DIEGO', big: '-200.000', accent: '#DC2626', sub: 'PATROCÍNIO CANCELADO' } } },
          { share: 0.52, text: 'Churrascaria lotada por 3 meses!', sfx: 'tada', visual: { bg: 'street', bgOpts: { awningTitle: 'CHURRASCARIA DO JORGE', awningColor: '#7C2D12' }, chars: [{ ...CAMILA, x: 280, y: 1510, scale: 1.08, expr: 'happy', pose: 'wave', badge: 'LOTADA ✓' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 13 — OS 3 METROS DE MURO (RIBEIRÃO PRETO, 2026)
  // ==========================================================================
  {
    id: 'video_13_tres_metros_muro',
    title: 'Os 3 Metros de Muro (Ribeirão Preto, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Um empresário invadiu três metros do quintal de uma professora aposentada pra caber a piscina da mansão dele.',
        subs: [
          { share: 0.56, text: 'Invadiu 3 metros do quintal dela!', sfx: 'whoosh', visual: { bg: 'backyard', bgOpts: { pool: true }, heroTitle: ['INVADIU', '3 METROS', 'PISCINA'], chars: [{ ...RENAN, x: 370, y: 1440, expr: 'smug' }, { ...HELENA, x: 720, y: 1440, expr: 'shock' }] } },
          { share: 0.44, text: 'Pra caber a piscina da mansão.', sfx: 'pop', visual: { bg: 'backyard', bgOpts: { pool: true, drone: true } } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'Seis meses depois, uma retroescavadeira quebrou a piscina inteira em vinte minutos.',
        subs: [
          { share: 1.0, text: 'Quebrou a piscina em 20 minutos!', sfx: 'slam', visual: { bg: 'backyard', bgOpts: { demolished: true }, cam: 'shake', stamp: { text: 'DEMOLIDA', y: 690 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Dois mil e vinte e seis. Jardim Botânico, Ribeirão Preto. Sete horas da manhã.',
        subs: [
          { share: 0.58, text: '2026. Ribeirão Preto, SP.', sfx: 'pop', visual: { bg: 'street', streetSign: ['RIBEIRÃO PRETO', 'SÃO PAULO • 2026', '#16A34A', '#FFFFFF', 640] } },
          { share: 0.42, text: '07 horas da manhã.', sfx: 'ding', visual: { bg: 'backyard', bgOpts: { pool: true }, clock: '07:00' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.12,
        text: 'Dona Helena morava há trinta anos na mesma casa simples com um pé de manga antigo no fundo do terreno.',
        subs: [
          { share: 1.0, text: '30 anos na mesma casa simples.', sfx: 'pop', visual: { bg: 'backyard', bgOpts: { pool: false }, chars: [{ ...HELENA, x: 540, y: 1440, scale: 1.24, expr: 'happy', badge: '30 ANOS' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'Ao lado, o empresário Renan ergueu uma mansão de cinco milhões. Quando Helena viajou uma semana pra visitar o neto, Renan derrubou o muro dela, cortou a mangueira e avançou três metros pra construir a piscina de luxo.',
        subs: [
          { share: 0.52, text: 'Derrubou o muro enquanto viajou!', sfx: 'slam', visual: { bg: 'backyard', bgOpts: { pool: true }, roleTag: 'EMPRESÁRIO', chars: [{ ...RENAN, x: 540, y: 1440, scale: 1.24, expr: 'smug', badge: 'MANSÃO R$ 5M' }] } },
          { share: 0.48, text: 'Avançou 3 metros no quintal!', sfx: 'whoosh', visual: { bg: 'backyard', bgOpts: { pool: true }, chars: [{ ...RENAN, x: 370, y: 1440, expr: 'smug' }, { ...HELENA, x: 720, y: 1440, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.06, padAfter: 0.12,
        text: 'A senhora vai brigar na Justiça contra os meus advogados? Aceita dez mil reais aí e fica quieta, porque essa piscina já tá pronta.',
        subs: [
          { share: 1.0, text: '“Aceita R$ 10 mil e fica quieta!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'VIZINHO', chars: [{ ...RENAN, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.06, padAfter: 0.85,
        text: 'Helena olhou pro concreto em cima do chão dela. Guardou a escritura na bolsa e entrou em casa sem discutir.',
        subs: [
          { share: 1.0, text: 'Guardou a escritura... sem discutir.', sfx: 'ding', visual: { bg: 'backyard', bgOpts: { pool: true }, cam: 'zoomIn', chars: [{ ...HELENA, x: 540, y: 1440, scale: 1.22, expr: 'neutral' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Ela não aceitou os dez mil. Nem precisou procurar advogado. Ligou pra única pessoa que conhecia aquela planta de cor: a própria filha, Doutora Patrícia — engenheira agrimensora e perita judicial do tribunal da cidade.',
        subs: [
          { share: 0.50, text: 'Ligou pra filha perita judicial!', sfx: 'chime', visual: { bg: 'sunburst:blue:stars', roleTag: 'PERITA JUDICIAL', chars: [{ ...PATRICIA, x: 540, y: 1440, scale: 1.28, expr: 'happy', pose: 'wave', badge: 'TRIBUNAL' }] } },
          { share: 0.50, text: 'Drone cravou 3,20m de invasão!', sfx: 'ding', visual: { bg: 'backyard', bgOpts: { pool: true, drone: true }, chars: [{ ...PATRICIA, x: 370, y: 1440, expr: 'smug' }, { ...HELENA, x: 710, y: 1440, expr: 'happy' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Em quarenta e oito horas, o drone de medição provou a invasão de três metros e vinte centímetros — e ainda flagrou o corte ilegal da árvore sem licença ambiental.',
        subs: [
          { share: 1.0, text: 'Invasão 3,20m + multa R$ 5 mil/dia!', sfx: 'slam', visual: { bg: 'flashback', droneProp: true } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'A liminar saiu na mesma semana: multa diária de cinco mil reais, demolição imediata da piscina e duzentos e oitenta mil reais de indenização pra Dona Helena.',
        subs: [
          { share: 0.52, text: 'Demolição imediata da piscina!', sfx: 'stamp', visual: { bg: 'backyard', bgOpts: { demolished: true }, chars: [{ ...RENAN, x: 540, y: 1450, scale: 1.24, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'DEMOLIÇÃO IMEDIATA', y: 740 } } },
          { share: 0.48, text: 'R$ 280 mil de indenização!', sfx: 'chime', visual: { bg: 'sunburst:green:money', chars: [{ ...HELENA, x: 540, y: 1440, scale: 1.28, expr: 'happy', pose: 'wave', badge: 'R$ 280 MIL' }] } }
        ]
      },
      {
        block: 4, speaker: 'female', rate: 1.02, padAfter: 0.14,
        text: 'O muro era pequeno, seu Renan. Mas a lei ainda é maior que a sua piscina.',
        subs: [
          { share: 1.0, text: '“A lei é maior que a sua piscina!”', sfx: 'ding', visual: { bg: 'backyard', bgOpts: { demolished: true }, chars: [{ ...HELENA, x: 370, y: 1440, expr: 'happy', talking: true }, { ...RENAN, x: 720, y: 1440, expr: 'sad', pose: 'sad_slump' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.08, padAfter: 0.45,
        text: 'A retroescavadeira derrubou tudo em vinte minutos. Dona Helena plantou outra mangueira — e reformou a casa inteira com o dinheiro do vizinho.',
        subs: [
          { share: 1.0, text: 'Reformou a casa com o dinheiro dele!', sfx: 'tada', visual: { bg: 'sunburst:green:stars', chars: [{ ...HELENA, x: 370, y: 1440, scale: 1.18, expr: 'happy', pose: 'wave', badge: 'R$ 280 MIL ✓' }, { ...PATRICIA, x: 710, y: 1440, scale: 1.18, expr: 'happy' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 14 — O ASSENTO 1A (BRASÍLIA, 2026)
  // ==========================================================================
  {
    id: 'video_14_assento_1a',
    title: 'O Assento 1A (Brasília, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Uma executiva fez um escândalo no avião exigindo que tirassem um jovem de moletom simples da poltrona um A.',
        subs: [
          { share: 0.56, text: 'Escândalo no avião pelo assento 1A!', sfx: 'whoosh', visual: { bg: 'airplane', heroTitle: ['ASSENTO', '1A VIP', 'R$ 18 MIL'], chars: [{ ...VANESSA, x: 370, y: 1430, expr: 'angry', pose: 'point' }, { ...VITOR, x: 720, y: 1430, expr: 'neutral' }] } },
          { share: 0.44, text: 'Porque ele usava moletom simples.', sfx: 'pop', visual: { bg: 'sunburst:blue:stars', ticketProp: true } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'Dez minutos depois, ela mesma foi retirada do voo antes da decolagem.',
        subs: [
          { share: 1.0, text: 'ELA foi retirada do avião!', sfx: 'stamp', visual: { bg: 'airplane', cam: 'shake', chars: [{ ...VANESSA, x: 540, y: 1450, scale: 1.26, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'DESEMBARCADA', y: 720 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Dois mil e vinte e seis. Aeroporto de Brasília. Oito e quarenta da noite.',
        subs: [
          { share: 0.58, text: '2026. Aeroporto de Brasília.', sfx: 'pop', visual: { bg: 'street', bgOpts: { night: true }, streetSign: ['AEROPORTO BSB', 'BRASÍLIA • DF • 2026', '#0F172A', '#38BDF8', 640] } },
          { share: 0.42, text: '20h40 da noite.', sfx: 'ding', visual: { bg: 'airplane', clock: '20:40' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.12,
        text: 'O voo internacional para Lisboa estava embarcando. Vitor, de vinte e quatro anos, vestia um moletom cinza simples e sentou quieto na poltrona um A da classe executiva.',
        subs: [
          { share: 1.0, text: 'Vitor de moletom na poltrona 1A.', sfx: 'pop', visual: { bg: 'airplane', chars: [{ ...VITOR, x: 540, y: 1430, scale: 1.22, expr: 'happy', badge: 'ASSENTO 1A' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'A passageira da poltrona ao lado, Vanessa, chegou cheia de bolsas de grife, olhou pro Vitor de cima a baixo e chamou a comissária falando alto pro avião inteiro ouvir.',
        subs: [
          { share: 1.0, text: 'Vanessa gritou pro avião inteiro!', sfx: 'slam', visual: { bg: 'airplane', roleTag: 'EXECUTIVA', chars: [{ ...VANESSA, x: 360, y: 1430, expr: 'angry', pose: 'point' }, { ...VITOR, x: 720, y: 1430, expr: 'neutral' }] } }
        ]
      },
      {
        block: 3, speaker: 'female', rate: 1.08, padAfter: 0.12,
        text: 'Moça, confere o bilhete desse garoto! Eu paguei dezoito mil reais nessa passagem pra não sentar do lado de quem claramente errou de corredor!',
        subs: [
          { share: 1.0, text: '“Paguei R$ 18 mil nessa passagem!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'PASSAGEIRA 1B', chars: [{ ...VANESSA, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'A comissária conferiu o sistema e confirmou que o assento um A era mesmo do Vitor. Vanessa ficou ainda mais furiosa e empurrou a mochila dele pro corredor.',
        subs: [
          { share: 1.0, text: 'Empurrou a mochila dele no corredor!', sfx: 'slam', visual: { bg: 'airplane', cam: 'shake', chars: [{ ...VANESSA, x: 360, y: 1430, expr: 'angry', pose: 'point' }, { ...VITOR, x: 720, y: 1430, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'female', rate: 1.08, padAfter: 0.12,
        text: 'Então troca ele de lugar agora! Eu sou cliente diamante e conheço a diretoria!',
        subs: [
          { share: 1.0, text: '“Sou diamante e conheço a diretoria!”', sfx: 'whoosh', visual: { bg: 'sunburst:red', roleTag: 'PASSAGEIRA 1B', chars: [{ ...VANESSA, x: 540, y: 1440, scale: 1.32, expr: 'angry', pose: 'wave', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.06, padAfter: 0.85,
        text: 'Vitor não ergueu a voz. Só recolheu a mochila devagar e olhou pra porta da cabine.',
        subs: [
          { share: 1.0, text: 'Olhou pra porta da cabine...', sfx: 'chime', visual: { bg: 'airplane', cam: 'zoomIn', chars: [{ ...VITOR, x: 540, y: 1430, scale: 1.24, expr: 'neutral' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Naquele exato segundo, o comandante saiu da cabine de comando e caminhou direto pra apertar a mão do Vitor.',
        subs: [
          { share: 1.0, text: 'O comandante foi cumprimentar Vitor!', sfx: 'chime', visual: { bg: 'airplane', roleTag: 'COMANDANTE', chars: [{ ...COMANDANTE, x: 370, y: 1430, expr: 'happy', pose: 'wave', badge: 'COMANDANTE' }, { ...VITOR, x: 710, y: 1430, expr: 'happy' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Porque Vitor era o engenheiro de segurança digital contratado de emergência pela própria companhia aérea pra voar até Lisboa e destravar o sistema que salvou quarenta voos na Europa.',
        subs: [
          { share: 0.50, text: 'Salvou 40 voos na Europa!', sfx: 'ding', visual: { bg: 'sunburst:blue:stars', roleTag: 'ENGENHEIRO', chars: [{ ...VITOR, x: 540, y: 1440, scale: 1.28, expr: 'happy', badge: 'SALVOU 40 VOOS' }] } },
          { share: 0.50, text: 'Passagem emitida pelo CEO!', sfx: 'chime', visual: { bg: 'flashback', ticketProp: true } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.02, padAfter: 0.14,
        text: 'Por conduta abusiva contra passageiro e tripulação, a senhora não embarca hoje. Pode retirar suas malas.',
        subs: [
          { share: 1.0, text: '“A senhora NÃO embarca hoje!”', sfx: 'stamp', visual: { bg: 'airplane', cam: 'shake', roleTag: 'COMANDANTE', chars: [{ ...COMANDANTE, x: 370, y: 1430, expr: 'angry', pose: 'point', talking: true }, { ...VANESSA, x: 720, y: 1430, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'EMBARQUE NEGADO', y: 690 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.08, padAfter: 0.45,
        text: 'A cabine inteira bateu palmas enquanto Vanessa saía sem dizer uma palavra. E Vitor decolou dormindo tranquilo — com as duas poltronas livres só pra ele.',
        subs: [
          { share: 0.48, text: 'Cabine inteira bateu palmas!', sfx: 'pop', visual: { bg: 'airplane', chars: [{ ...VANESSA, x: 540, y: 1440, scale: 1.24, expr: 'sad', pose: 'sad_slump', badge: 'FORA DO VOO' }] } },
          { share: 0.52, text: 'Decolou com 2 poltronas livres!', sfx: 'tada', visual: { bg: 'sunburst:green:stars', chars: [{ ...VITOR, x: 540, y: 1440, scale: 1.28, expr: 'happy', pose: 'wave', badge: '1A + 1B LIVRES' }], confetti: true } }
        ]
      }
    ]
  }
];
