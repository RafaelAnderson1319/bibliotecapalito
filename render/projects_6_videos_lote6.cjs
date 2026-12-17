// ============================================================================
// 6 NOVOS VÍDEOS ORIGINAIS PARA YOUTUBE SHORTS (LOTE 6 — ESTRITAMENTE <= 55s!)
// Alvo: 43s–52s | 100–115 palavras | 4 pilares | Trava automática <= 55.0s
// ============================================================================

// Vídeo 15 — O Chaveiro de R$ 3.000 (Santos, 2026)
const LUCIA    = { skin: '#E8B894', outfit: 'helena', hair: 'bun', glasses: true };
const ROGERIO  = { skin: '#D4986A', outfit: 'locksmith', hair: 'slick' };
const DELEGADO = { skin: '#C98A63', outfit: 'police', hair: 'cap' };

// Vídeo 16 — A Taxa da Mala no App (Natal, 2026)
const KLEBER   = { skin: '#D4986A', outfit: 'bruno', hair: 'slick' };
const DANIEL   = { skin: '#E2AC82', outfit: 'investor', hair: 'slick', glasses: true };

// Vídeo 17 — O Cachorro Sem Raça (Londrina, 2025)
const MARINA   = { skin: '#E5B289', outfit: 'marina', hair: 'bun' };
const PRISCILA = { skin: '#E8B894', outfit: 'influencer', hair: 'bun' };

// Vídeo 18 — O Canal de R$ 8.000 (Uberlândia, 2026)
const GERALDO  = { skin: '#C98A63', outfit: 'antonio', hair: 'white_sides', mustache: true };
const DR_FABIO = { skin: '#E2AC82', outfit: 'dentist', hair: 'slick' };
const FISCAL   = { skin: '#D4986A', outfit: 'inspector', hair: 'cap' };

// Vídeo 19 — O Pastel da Feira (Maceió, 2026)
const RITA     = { skin: '#C98A63', outfit: 'rita', hair: 'bun', glasses: true };
const MAURICIO = { skin: '#E2AC82', outfit: 'suit', hair: 'slick' };

// Vídeo 20 — O Violão de R$ 150 (Joinville, 2026)
const LUCAS_J  = { skin: '#E5B289', outfit: 'hoodie', hair: 'bangs' };
const ARTHUR   = { skin: '#D4986A', outfit: 'suit', hair: 'slick' };
const LUTHIER  = { skin: '#E8B894', outfit: 'luthier', hair: 'white_sides', glasses: true, mustache: true };

module.exports = [
  // ==========================================================================
  // VÍDEO 15 — O CHAVEIRO DE R$ 3.000 (SANTOS, 2026) — ~46s
  // ==========================================================================
  {
    id: 'video_15_chaveiro_3000',
    title: 'O Chaveiro de R$ 3.000 (Santos, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Um chaveiro abriu uma porta em trinta segundos e cobrou três mil de uma idosa. No dia seguinte, devolveu o triplo.',
        subs: [
          { share: 0.54, text: 'Abriu em 30s e cobrou R$ 3.000!', sfx: 'whoosh', visual: { bg: 'apartment_door', heroTitle: ['CHAVEIRO', 'R$ 3.000', '30 SEG'], chars: [{ ...ROGERIO, x: 370, y: 1430, expr: 'smug' }, { ...LUCIA, x: 720, y: 1430, expr: 'shock' }] } },
          { share: 0.46, text: 'Devolveu o triplo no outro dia!', sfx: 'stamp', visual: { bg: 'sunburst:red', cam: 'shake', chars: [{ ...ROGERIO, x: 540, y: 1450, scale: 1.25, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'DEVOLVEU R$ 9.000', y: 710 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Dois mil e vinte e seis. Santos. Dez da noite.',
        subs: [
          { share: 0.58, text: '2026. Gonzaga, Santos.', sfx: 'pop', visual: { bg: 'street', bgOpts: { night: true }, streetSign: ['GONZAGA', 'SANTOS • SP • 2026', '#1D4ED8', '#FFFFFF', 640] } },
          { share: 0.42, text: '22 horas da noite.', sfx: 'ding', visual: { bg: 'apartment_door', clock: '22:00' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'Dona Lúcia bateu a porta sem chave. Rogério abriu com um plástico em trinta segundos e apontou a maquininha.',
        subs: [
          { share: 1.0, text: 'Abriu com plástico em 30 segundos!', sfx: 'slam', visual: { bg: 'apartment_door', roleTag: 'CHAVEIRO', chars: [{ ...ROGERIO, x: 370, y: 1430, expr: 'smug', pose: 'point', badge: 'R$ 3.000' }, { ...LUCIA, x: 720, y: 1430, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.14, padAfter: 0.08,
        text: 'Três mil no Pix agora, senhora. Porta blindada à noite. Se não pagar, eu tranco de novo.',
        subs: [
          { share: 1.0, text: '“R$ 3 mil agora ou eu tranco!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'CHAVEIRO', chars: [{ ...ROGERIO, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.14, padAfter: 0.65,
        text: 'Com medo, ela pagou. Rogério saiu rindo.',
        subs: [
          { share: 1.0, text: 'Transferiu com medo...', sfx: 'whoosh', visual: { bg: 'apartment_door', cam: 'zoomIn', chars: [{ ...LUCIA, x: 540, y: 1430, scale: 1.22, expr: 'sad' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.08,
        text: 'Ele só não viu a câmera de campainha gravando tudo pro celular do neto dela — delegado do consumidor. Em doze horas, acharam quatorze vítimas do mesmo golpe.',
        subs: [
          { share: 0.52, text: 'Campainha gravou TUDO!', sfx: 'chime', visual: { bg: 'flashback', doorbellCamProp: true } },
          { share: 0.48, text: 'Neto era delegado do consumidor!', sfx: 'ding', visual: { bg: 'sunburst:blue:stars', roleTag: 'DELEGADO', chars: [{ ...DELEGADO, x: 540, y: 1440, scale: 1.28, expr: 'smug', pose: 'wave', badge: '14 VÍTIMAS' }] } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.10, padAfter: 0.08,
        text: 'Extorsão filmada, Rogério. Devolve nove mil e seu alvará tá cassado.',
        subs: [
          { share: 1.0, text: '“Devolve R$ 9 mil agora!”', sfx: 'stamp', visual: { bg: 'apartment_door', cam: 'shake', roleTag: 'DELEGADO', chars: [{ ...DELEGADO, x: 370, y: 1430, expr: 'angry', pose: 'point', talking: true }, { ...ROGERIO, x: 720, y: 1430, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'ALVARÁ CASSADO', y: 710 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.30,
        text: 'Rogério pagou tremendo. E Dona Lúcia recebeu o triplo na conta.',
        subs: [
          { share: 1.0, text: 'Recebeu R$ 9.000 de volta!', sfx: 'tada', visual: { bg: 'sunburst:green:money', chars: [{ ...LUCIA, x: 540, y: 1440, scale: 1.26, expr: 'happy', pose: 'wave', badge: '+R$ 9.000 ✓' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 16 — A TAXA DA MALA NO APP (NATAL, 2026) — ~45s
  // ==========================================================================
  {
    id: 'video_16_uber_mala_500',
    title: 'A Taxa da Mala no App (Natal, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Um motorista de app trancou as malas de um passageiro e exigiu quinhentos por fora. Cinco minutos depois, perdeu o carro na rua.',
        subs: [
          { share: 0.54, text: 'Exigiu R$ 500 pelas malas!', sfx: 'whoosh', visual: { bg: 'hotel_front', heroTitle: ['TAXA DA MALA', 'R$ 500', 'GOLPE'], chars: [{ ...KLEBER, x: 370, y: 1430, expr: 'smug' }, { ...DANIEL, x: 720, y: 1430, expr: 'neutral' }] } },
          { share: 0.46, text: 'Perdeu o carro 5 minutos depois!', sfx: 'stamp', visual: { bg: 'hotel_front', bgOpts: { locked: true }, cam: 'shake', stamp: { text: 'CARRO BLOQUEADO', y: 720 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Dois mil e vinte e seis. Ponta Negra, Natal. Cinco da tarde.',
        subs: [
          { share: 0.58, text: '2026. Ponta Negra, Natal.', sfx: 'pop', visual: { bg: 'street', streetSign: ['PONTA NEGRA', 'NATAL • RN • 2026', '#0EA5E9', '#FFFFFF', 640] } },
          { share: 0.42, text: '17 horas da tarde.', sfx: 'ding', visual: { bg: 'hotel_front', clock: '17:00' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'A corrida deu quarenta e oito reais. Na porta do hotel, Kleber travou o porta-malas e riu pro Daniel.',
        subs: [
          { share: 1.0, text: 'Travou o porta-malas rindo!', sfx: 'slam', visual: { bg: 'hotel_front', roleTag: 'MOTORISTA', chars: [{ ...KLEBER, x: 370, y: 1430, expr: 'smug', pose: 'point', badge: 'R$ 500' }, { ...DANIEL, x: 720, y: 1430, expr: 'neutral' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.14, padAfter: 0.08,
        text: 'Taxa turística de mala: quinhentos no Pix por fora ou eu sumo com suas coisas agora.',
        subs: [
          { share: 1.0, text: '“R$ 500 ou sumo com as malas!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'MOTORISTA', chars: [{ ...KLEBER, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.14, padAfter: 0.65,
        text: 'Daniel olhou o selo da locadora no vidro. E ligou.',
        subs: [
          { share: 1.0, text: 'Olhou o selo da locadora e ligou...', sfx: 'chime', visual: { bg: 'hotel_front', cam: 'zoomIn', chars: [{ ...DANIEL, x: 540, y: 1430, scale: 1.24, expr: 'smug' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.08,
        text: 'Daniel era o gerente regional da própria locadora dona do carro. Em dois minutos, bloqueou o motor por GPS ali na calçada, destravou as malas e chamou o guincho.',
        subs: [
          { share: 0.48, text: 'Gerente da própria locadora!', sfx: 'chime', visual: { bg: 'sunburst:blue:stars', roleTag: 'LOCADORA', chars: [{ ...DANIEL, x: 540, y: 1440, scale: 1.28, expr: 'happy', pose: 'wave', badge: 'GERENTE' }] } },
          { share: 0.52, text: 'Bloqueou o motor por GPS!', sfx: 'slam', visual: { bg: 'flashback', gpsLockProp: true } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.10, padAfter: 0.08,
        text: 'Pode descer, Kleber. Seu contrato do carro e sua conta no app acabam hoje.',
        subs: [
          { share: 1.0, text: '“Contrato e conta encerrados!”', sfx: 'stamp', visual: { bg: 'hotel_front', bgOpts: { locked: true }, cam: 'shake', chars: [{ ...DANIEL, x: 370, y: 1430, expr: 'smug', pose: 'point', talking: true }, { ...KLEBER, x: 720, y: 1430, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'BANIDO + GUINCHO', y: 710 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.30,
        text: 'Kleber ficou a pé na rua. E Daniel fez check-in tranquilo.',
        subs: [
          { share: 1.0, text: 'Check-in tranquilo com as malas!', sfx: 'tada', visual: { bg: 'sunburst:green:stars', chars: [{ ...DANIEL, x: 540, y: 1440, scale: 1.26, expr: 'happy', pose: 'wave', badge: 'MALAS LIVRES ✓' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 17 — O CACHORRO SEM RAÇA (LONDRINA, 2025) — ~46s
  // ==========================================================================
  {
    id: 'video_17_cachorro_caramelo',
    title: 'O Cachorro Sem Raça (Londrina, 2025)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Um pet shop de luxo expulsou um vira-lata caramelo dizendo que sujava a vitrine. Dois dias depois, perdeu o fornecedor da loja inteira.',
        subs: [
          { share: 0.52, text: 'Expulsou o vira-lata caramelo!', sfx: 'whoosh', visual: { bg: 'petshop', vip: true, heroTitle: ['EXPULSOU', 'O CARAMELO', 'PET VIP'], chars: [{ ...PRISCILA, x: 370, y: 1430, expr: 'angry', pose: 'point' }, { ...MARINA, x: 720, y: 1430, expr: 'sad' }] } },
          { share: 0.48, text: 'O caramelo Pipoca!', sfx: 'ding', visual: { bg: 'sunburst:blue:stars', carameloDogProp: true } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Dois mil e vinte e cinco. Londrina. Dez da manhã.',
        subs: [
          { share: 0.58, text: '2025. Gleba Palhano, Londrina.', sfx: 'pop', visual: { bg: 'street', streetSign: ['LONDRINA', 'PARANÁ • 2025', '#16A34A', '#FFFFFF', 640] } },
          { share: 0.42, text: '10 horas da manhã.', sfx: 'ding', visual: { bg: 'petshop', vip: true, clock: '10:00' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'Marina entrou com o caramelo Pipoca, resgatado da chuva. A dona do pet VIP, Priscila, barrou os dois na porta com nojo.',
        subs: [
          { share: 1.0, text: 'Barrou os dois com nojo!', sfx: 'slam', visual: { bg: 'petshop', vip: true, roleTag: 'DONA PET VIP', chars: [{ ...PRISCILA, x: 360, y: 1430, expr: 'angry', pose: 'point' }, { ...MARINA, x: 720, y: 1430, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'female', rate: 1.14, padAfter: 0.08,
        text: 'Aqui é só cão de pedigree, querida. Vira-lata espanta meus clientes. Dá banho no tanque de casa.',
        subs: [
          { share: 1.0, text: '“Aqui é só cão de pedigree!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'DONA PET VIP', chars: [{ ...PRISCILA, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.14, padAfter: 0.65,
        text: 'Marina abraçou o Pipoca e foi no pet simples da esquina.',
        subs: [
          { share: 1.0, text: 'Foi no pet simples da esquina...', sfx: 'chime', visual: { bg: 'petshop', vip: false, cam: 'zoomIn', chars: [{ ...MARINA, x: 540, y: 1430, scale: 1.22, expr: 'happy' }], hearts: true } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.08,
        text: 'Dois dias depois, a maior distribuidora de rações do estado cancelou o contrato com a loja da Priscila. A diretora? A própria Marina.',
        subs: [
          { share: 0.50, text: 'Distribuidora cancelou tudo!', sfx: 'tear', visual: { bg: 'petshop', vip: true, cam: 'shake', contract: { title: 'RAÇÕES VIP', tear: true }, stamp: { text: 'FORNECIMENTO CORTADO', y: 1200 } } },
          { share: 0.50, text: 'A diretora era a Marina!', sfx: 'chime', visual: { bg: 'sunburst:blue:stars', roleTag: 'DIRETORA', chars: [{ ...MARINA, x: 540, y: 1440, scale: 1.28, expr: 'smug', pose: 'wave', badge: 'DIRETORA' }] } }
        ]
      },
      {
        block: 4, speaker: 'female', rate: 1.10, padAfter: 0.08,
        text: 'Nossa marca não fornece pra quem humilha animal.',
        subs: [
          { share: 1.0, text: '“Não fornecemos pra preconceito!”', sfx: 'stamp', visual: { bg: 'petshop', vip: true, chars: [{ ...PRISCILA, x: 540, y: 1440, scale: 1.26, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'CONTRATO CANCELADO', y: 710 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.30,
        text: 'Marina ainda reformou o pet simples da esquina — que hoje tem fila toda semana.',
        subs: [
          { share: 1.0, text: 'Pet da esquina lotado com Pipoca!', sfx: 'tada', visual: { bg: 'sunburst:green:stars', carameloDogProp: true, confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 18 — O CANAL DE R$ 8.000 (UBERLÂNDIA, 2026) — ~46s
  // ==========================================================================
  {
    id: 'video_18_dentista_8000',
    title: 'O Canal de R$ 8.000 (Uberlândia, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Uma clínica de luxo cobrou oito mil por seis canais de um senhor. Ele só tinha uma cárie de duzentos reais.',
        subs: [
          { share: 0.54, text: 'Cobrou R$ 8.000 por 6 canais!', sfx: 'whoosh', visual: { bg: 'dentist', heroTitle: ['6 CANAIS', 'R$ 8.000', 'REAL: R$ 200'], chars: [{ ...DR_FABIO, x: 370, y: 1430, expr: 'smug' }, { ...GERALDO, x: 720, y: 1430, expr: 'shock' }] } },
          { share: 0.46, text: 'Só tinha 1 cárie de R$ 200!', sfx: 'ding', visual: { bg: 'flashback', xrayProp: true } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Dois mil e vinte e seis. Uberlândia. Quatro da tarde.',
        subs: [
          { share: 0.58, text: '2026. Centro, Uberlândia.', sfx: 'pop', visual: { bg: 'street', streetSign: ['UBERLÂNDIA', 'MINAS GERAIS • 2026', '#0369A1', '#FFFFFF', 640] } },
          { share: 0.42, text: '16 horas da tarde.', sfx: 'ding', visual: { bg: 'dentist', clock: '16:00' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'Seu Geraldo foi na avaliação grátis. Doutor Fábio olhou o raio-x dez segundos e jogou o contrato na mesa.',
        subs: [
          { share: 1.0, text: 'Olhou 10 segundos e cobrou R$ 8 mil!', sfx: 'slam', visual: { bg: 'dentist', roleTag: 'CLÍNICA VIP', chars: [{ ...DR_FABIO, x: 370, y: 1430, expr: 'smug', pose: 'point', badge: 'R$ 8.000' }, { ...GERALDO, x: 720, y: 1430, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.14, padAfter: 0.08,
        text: 'Seis canais urgentes: oito mil hoje ou perde os dentes! E o raio-x não sai da clínica.',
        subs: [
          { share: 1.0, text: '“R$ 8 mil hoje ou perde tudo!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'DONO CLÍNICA', chars: [{ ...DR_FABIO, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.14, padAfter: 0.65,
        text: 'Geraldo guardou o orçamento e levou pro sobrinho.',
        subs: [
          { share: 1.0, text: 'Levou o papel pro sobrinho...', sfx: 'chime', visual: { bg: 'dentist', cam: 'zoomIn', chars: [{ ...GERALDO, x: 540, y: 1430, scale: 1.22, expr: 'neutral' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.08,
        text: 'O sobrinho era fiscal do Conselho de Odontologia. Outro raio-x provou cinco dentes perfeitos. No dia seguinte, o Conselho interditou a clínica ao vivo.',
        subs: [
          { share: 0.50, text: 'Raio-x provou 5 dentes sãos!', sfx: 'ding', visual: { bg: 'flashback', xrayProp: true } },
          { share: 0.50, text: 'Conselho interditou ao vivo!', sfx: 'slam', visual: { bg: 'dentist', roleTag: 'FISCAL CRO', chars: [{ ...FISCAL, x: 370, y: 1430, expr: 'angry', pose: 'point', badge: 'CONSELHO' }, { ...DR_FABIO, x: 720, y: 1430, expr: 'sweat', pose: 'hands_up' }] } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.10, padAfter: 0.08,
        text: 'Fraude comprovada. Registro suspenso e clínica fechada hoje.',
        subs: [
          { share: 1.0, text: '“Registro suspenso hoje!”', sfx: 'stamp', visual: { bg: 'dentist', cam: 'shake', chars: [{ ...DR_FABIO, x: 540, y: 1440, scale: 1.26, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'CLÍNICA INTERDITADA', y: 710 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.30,
        text: 'Fábio devolveu dinheiro a vinte pacientes. E Geraldo pagou só duzentos reais.',
        subs: [
          { share: 1.0, text: 'Resolveu tudo por R$ 200!', sfx: 'tada', visual: { bg: 'sunburst:green:money', chars: [{ ...GERALDO, x: 540, y: 1440, scale: 1.26, expr: 'happy', pose: 'wave', badge: 'SÓ R$ 200 ✓' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 19 — O PASTEL DA FEIRA (MACEIÓ, 2026) — ~47s
  // ==========================================================================
  {
    id: 'video_19_pastel_feira',
    title: 'O Pastel da Feira (Maceió, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Um dono de bistrô caro denunciou a barraca de pastel da frente pra tentar fechar a senhora. Na mesma tarde, o restaurante dele foi interditado.',
        subs: [
          { share: 0.54, text: 'Denunciou a barraca de pastel!', sfx: 'whoosh', visual: { bg: 'pastel_fair', heroTitle: ['PASTEL R$ 8', 'VS BISTRÔ', 'DENÚNCIA'], chars: [{ ...MAURICIO, x: 370, y: 1430, expr: 'angry', pose: 'point' }, { ...RITA, x: 720, y: 1430, expr: 'neutral' }] } },
          { share: 0.46, text: 'O bistrô DELE foi interditado!', sfx: 'stamp', visual: { bg: 'kitchen', cam: 'shake', chars: [{ ...MAURICIO, x: 540, y: 1440, scale: 1.26, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'INTERDITADO', y: 710 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Dois mil e vinte e seis. Ponta Verde, Maceió. Seis da tarde.',
        subs: [
          { share: 0.58, text: '2026. Ponta Verde, Maceió.', sfx: 'pop', visual: { bg: 'street', streetSign: ['PONTA VERDE', 'MACEIÓ • AL • 2026', '#EA580C', '#FFFFFF', 640] } },
          { share: 0.42, text: '18 horas da tarde.', sfx: 'ding', visual: { bg: 'pastel_fair', clock: '18:00' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'Dona Rita vendia pastel a oito reais há doze anos com licença em dia. Maurício abriu um bistrô na frente e surtou vendo a fila dela.',
        subs: [
          { share: 1.0, text: '12 anos legalizada. Maurício surtou!', sfx: 'pop', visual: { bg: 'pastel_fair', chars: [{ ...RITA, x: 370, y: 1430, expr: 'happy', badge: 'ALVARÁ OK' }, { ...MAURICIO, x: 720, y: 1430, expr: 'angry' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.14, padAfter: 0.08,
        text: 'Essa fritura barata espanta meus clientes! Amanhã eu mando a fiscalização arrancar sua barraca!',
        subs: [
          { share: 1.0, text: '“Vou mandar arrancar sua barraca!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'DONO BISTRÔ', chars: [{ ...MAURICIO, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.14, padAfter: 0.65,
        text: 'Ele fez denúncia falsa. Dona Rita continuou fritando calma.',
        subs: [
          { share: 1.0, text: 'Continuou fritando calma...', sfx: 'ding', visual: { bg: 'pastel_fair', cam: 'zoomIn', chars: [{ ...RITA, x: 540, y: 1430, scale: 1.22, expr: 'happy' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.08,
        text: 'Os fiscais chegaram e a barraca dela tava impecável. Já na calçada, vistoriaram o bistrô do Maurício — e acharam comida vencida e zero licença de bombeiro.',
        subs: [
          { share: 0.48, text: 'Barraca da Rita 100% impecável!', sfx: 'chime', visual: { bg: 'pastel_fair', chars: [{ ...RITA, x: 370, y: 1430, expr: 'happy', badge: 'NOTA 10 ✓' }, { ...FISCAL, x: 720, y: 1430, expr: 'happy' }] } },
          { share: 0.52, text: 'Bistrô dele: comida vencida!', sfx: 'slam', visual: { bg: 'kitchen', roleTag: 'VISTORIA', chars: [{ ...FISCAL, x: 370, y: 1430, expr: 'angry', pose: 'point' }, { ...MAURICIO, x: 720, y: 1430, expr: 'sweat', pose: 'hands_up' }] } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.10, padAfter: 0.08,
        text: 'Multa de quarenta e cinco mil e restaurante interditado agora.',
        subs: [
          { share: 1.0, text: '“Multa R$ 45 mil e interditado!”', sfx: 'stamp', visual: { bg: 'kitchen', cam: 'shake', chars: [{ ...MAURICIO, x: 540, y: 1440, scale: 1.26, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'MULTA R$ 45 MIL', y: 710 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.30,
        text: 'Dona Rita vendeu quatro mil pastéis na semana e abriu loja na mesma esquina.',
        subs: [
          { share: 1.0, text: 'Abriu loja própria na esquina!', sfx: 'tada', visual: { bg: 'street', bgOpts: { awningTitle: 'PASTELARIA DONA RITA', awningColor: '#B91C1C' }, chars: [{ ...RITA, x: 280, y: 1510, scale: 1.08, expr: 'happy', pose: 'wave', badge: '4.000 PASTÉIS' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 20 — O VIOLÃO DE R$ 150 (JOINVILLE, 2026) — ~46s
  // ==========================================================================
  {
    id: 'video_20_violao_150',
    title: 'O Violão de R$ 150 (Joinville, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Um lojista ofereceu cento e cinquenta reais num violão velho dizendo que era lixo. Dez minutos depois, foi vendido por cento e vinte mil.',
        subs: [
          { share: 0.54, text: 'Ofereceu R$ 150 num violão raro!', sfx: 'whoosh', visual: { bg: 'antique_shop', heroTitle: ['VIOLÃO', 'R$ 150?!', 'VALE R$ 120K'], chars: [{ ...ARTHUR, x: 370, y: 1430, expr: 'smug' }, { ...LUCAS_J, x: 720, y: 1430, expr: 'sad' }] } },
          { share: 0.46, text: 'Vendido por R$ 120.000!', sfx: 'chime', visual: { bg: 'sunburst:green:money', guitarProp: true } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
        text: 'Dois mil e vinte e seis. Joinville. Onze da manhã.',
        subs: [
          { share: 0.58, text: '2026. Centro, Joinville.', sfx: 'pop', visual: { bg: 'street', streetSign: ['JOINVILLE', 'SANTA CATARINA • 2026', '#B45309', '#FFFFFF', 640] } },
          { share: 0.42, text: '11 horas da manhã.', sfx: 'ding', visual: { bg: 'antique_shop', clock: '11:00' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
        text: 'Lucas precisava pagar a cirurgia da mãe e levou o violão do avô na loja. Arthur viu o selo raro dos anos setenta — mas mentiu na cara dele.',
        subs: [
          { share: 1.0, text: 'Viu o selo raro e mentiu!', sfx: 'slam', visual: { bg: 'antique_shop', roleTag: 'LOJISTA', chars: [{ ...ARTHUR, x: 370, y: 1430, expr: 'smug', badge: 'SÓ R$ 150' }, { ...LUCAS_J, x: 720, y: 1430, expr: 'sad' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.14, padAfter: 0.08,
        text: 'Madeira rachada, garoto. Só serve pra enfeite. Te pago cento e cinquenta e ainda perco.',
        subs: [
          { share: 1.0, text: '“Te pago R$ 150 e ainda perco!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'LOJISTA', chars: [{ ...ARTHUR, x: 540, y: 1440, scale: 1.35, expr: 'smug', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.14, padAfter: 0.65,
        text: 'No desespero, Lucas pegou a caneta pra assinar.',
        subs: [
          { share: 1.0, text: 'Quase assinou no desespero...', sfx: 'whoosh', visual: { bg: 'antique_shop', cam: 'zoomIn', chars: [{ ...LUCAS_J, x: 540, y: 1430, scale: 1.22, expr: 'sad' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.08,
        text: 'Antes de assinar, um senhor de cabelos brancos atrás do balcão tocou no ombro dele.',
        subs: [
          { share: 1.0, text: 'Um senhor tocou no ombro dele!', sfx: 'chime', visual: { bg: 'antique_shop', roleTag: 'MESTRE LUTHIER', chars: [{ ...LUTHIER, x: 370, y: 1430, expr: 'happy', pose: 'wave', badge: 'LUTHIER 1976' }, { ...LUCAS_J, x: 710, y: 1430, expr: 'shock' }] } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.08, padAfter: 0.08,
        text: 'Não vende, filho. Eu fabriquei esse violão em setenta e seis. Vale cento e vinte mil.',
        subs: [
          { share: 0.52, text: '“Eu fabriquei em 1976!”', sfx: 'ding', visual: { bg: 'flashback', guitarProp: true } },
          { share: 0.48, text: 'Arthur congelou na hora!', sfx: 'slam', visual: { bg: 'antique_shop', cam: 'shake', chars: [{ ...ARTHUR, x: 540, y: 1440, scale: 1.28, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'MENTIRA DESMASCARADA', y: 710 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.30,
        text: 'O mestre pagou cento e vinte mil à vista pro Lucas salvar a mãe. E Arthur fechou as portas.',
        subs: [
          { share: 1.0, text: 'R$ 120 mil à vista pra mãe!', sfx: 'tada', visual: { bg: 'sunburst:green:money', chars: [{ ...LUCAS_J, x: 370, y: 1440, scale: 1.18, expr: 'happy', pose: 'wave', badge: 'R$ 120 MIL ✓' }, { ...LUTHIER, x: 710, y: 1440, scale: 1.18, expr: 'happy' }], confetti: true } }
        ]
      }
    ]
  }
];
