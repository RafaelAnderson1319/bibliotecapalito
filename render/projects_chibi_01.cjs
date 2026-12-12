// ============================================================================
// VÍDEO 15 — AS ÚLTIMAS 20 PALAVRAS (ESTILO 2D CHIBI-REDONDO "NESTA CIDADE...")
// charStyle: 'chibi_round' | subStyle: 'chibi' (palavra ativa amarelo #FDE047)
// Fórmula: Fábula Urbana Surreal em 1ª Pessoa <= 60s + Pausa 0.72s + Piano
// ============================================================================

const PROTAG  = { skin: '#EBC09A', outfit: 'casual_red',    hair: 'spiky' };
const IRMAO   = { skin: '#E5B289', outfit: 'casual_blue',   hair: 'spiky' };
const PADEIRO = { skin: '#C98A63', outfit: 'baker',         hair: 'afro' };
const PROFA   = { skin: '#E8B894', outfit: 'teacher',       hair: 'bun', glasses: true };
const ALUNO1  = { skin: '#8D5524', outfit: 'casual_orange', hair: 'afro' };
const ALUNA2  = { skin: '#F3C8A8', outfit: 'casual_yellow', hair: 'ponytail', hairColor: '#C9823A' };
const ELIAS   = { skin: '#E5B289', outfit: 'casual_green',  hair: 'white_sides', mustache: true };

module.exports = [
  {
    id: 'video_15_ultimas_20_palavras',
    title: 'As Últimas 20 Palavras (Estilo Chibi-Redondo)',
    charStyle: 'chibi_round',
    subStyle: 'chibi',
    pianoStartBlock: 4,
    cover: {
      bgTheme: 'dark',
      floatType: 'hearts',
      divider: 'heart',
      topBadge: { text: 'NESTA CIDADE AS PALAVRAS ACABAM', bg: '#FACC15', fg: '#18181F' },
      line1: 'AS ÚLTIMAS',
      line2: '20 PALAVRAS',
      line2Color: '#FDE047',
      prop: 'counter_card',
      propBig: '20 → 0',
      propSub: 'CONTADOR DE PALAVRAS NO PEITO',
      bottomPill: { text: 'ELE GUARDOU TODAS POR 10 ANOS!', bg: '#DC2626', fg: '#FFFFFF', border: '#FDE047' },
      chars: [
        { ...ELIAS, expr: 'happy', pose: 'wave', chestCounter: '20', badge: 'SEU ELIAS', badgeColor: '#FDE047' },
        { ...PROTAG, expr: 'shock', pose: 'hands_up', chestCounter: '8.420', badge: '18 ANOS', badgeColor: '#4ADE80' }
      ]
    },
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.16, padAfter: 0.08,
        text: 'Nesta cidade, todo mundo nasce com um contador no peito: dez mil palavras pra vida inteira.',
        subs: [
          {
            share: 0.60, text: 'Nesta cidade, todo mundo nasce...', sfx: 'whoosh',
            visual: {
              bg: 'chibi_street', cam: 'openingZoomOut', bgBlur: 8,
              chars: [
                { ...ALUNA2, x: 220, y: 1410, scale: 0.88, expr: 'neutral', chestCounter: '7.410', lookX: 0.5 },
                { ...ELIAS,  x: 865, y: 1410, scale: 0.90, expr: 'happy',   chestCounter: '20',    lookX: -0.4 },
                { ...PROTAG, x: 540, y: 1455, scale: 1.15, expr: 'happy',   chestCounter: '9.840' }
              ]
            }
          },
          {
            share: 0.40, text: 'Dez mil palavras pra vida inteira.', sfx: 'pop',
            visual: {
              bg: 'sunburst:blue:stars', bigWord: '10.000', bigWordY: 500,
              chars: [{ ...PROTAG, x: 540, y: 1465, scale: 1.28, expr: 'neutral', chestCounter: '10.000' }]
            }
          }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.15, padAfter: 0.14,
        text: 'Quando chega no zero, você fica mudo pra sempre.',
        subs: [
          {
            share: 1.0, text: 'Chega no zero: mudo pra sempre.', sfx: 'thud',
            visual: {
              bg: 'sunburst:dark:stars', cam: 'zoomIn', bigWord: 'ZERO', bigWordY: 500,
              chars: [{ ...PROTAG, x: 540, y: 1465, scale: 1.26, expr: 'shock', chestCounter: '0' }]
            }
          }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.16, padAfter: 0.08,
        text: 'O padeiro só aponta pros pães.',
        subs: [
          {
            share: 1.0, text: 'O padeiro só aponta pros pães.', sfx: 'pop',
            visual: {
              bg: 'chibi_bakery', bgBlur: 3,
              chars: [
                { ...ALUNO1,  x: 245, y: 1455, scale: 0.94, expr: 'neutral', lookX: 0.6, chestCounter: '6.120' },
                { ...PADEIRO, x: 700, y: 1450, scale: 1.12, expr: 'happy', pose: 'point', flipX: true, chestCounter: '4.200' }
              ]
            }
          }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.16, padAfter: 0.08,
        text: 'A professora escreve tudo no quadro sem abrir a boca.',
        subs: [
          {
            share: 1.0, text: 'A professora escreve sem falar.', sfx: 'pop',
            visual: {
              bg: 'chibi_classroom',
              chars: [
                { ...ALUNO1, x: 230, y: 1465, scale: 0.92, expr: 'worried', lookX: 0.5,  chestCounter: '8.300' },
                { ...ALUNA2, x: 445, y: 1465, scale: 0.92, expr: 'neutral', lookX: 0.5,  chestCounter: '7.950' },
                { ...PROFA,  x: 785, y: 1445, scale: 1.08, expr: 'happy',   pose: 'wave', chestCounter: '3.150' }
              ]
            }
          }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.16, padAfter: 0.12,
        text: 'E meu irmão queimou quinhentas palavras discutindo futebol.',
        subs: [
          {
            share: 1.0, text: 'Queimou 500 palavras no futebol!', sfx: 'slam',
            visual: {
              bg: 'sunburst:red', cam: 'shake', bigWord: '-500', bigWordY: 500,
              chars: [{ ...IRMAO, x: 540, y: 1465, scale: 1.28, expr: 'angry', pose: 'hands_up', chestCounter: { from: 1300, to: 800 } }]
            }
          }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.15, padAfter: 0.08,
        text: 'Mas ninguém era mais quieto que meu avô, o Seu Elias.',
        subs: [
          {
            share: 1.0, text: 'Ninguém mais quieto que Seu Elias.', sfx: 'chime',
            visual: {
              bg: 'chibi_street', bgBlur: 7, cam: 'zoomIn',
              chars: [{ ...ELIAS, x: 540, y: 1465, scale: 1.28, expr: 'happy', pose: 'wave', chestCounter: '20' }]
            }
          }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.14, padAfter: 0.10,
        text: 'No peito dele só restavam vinte palavras. Vinte.',
        subs: [
          {
            share: 1.0, text: 'Só restavam 20 palavras.', sfx: 'ding',
            visual: {
              bg: 'sunburst:dark:stars', cam: 'zoomIn', bigWord: '20', bigWordY: 510,
              chars: [{ ...ELIAS, x: 540, y: 1470, scale: 1.32, expr: 'neutral', chestCounter: '20' }]
            }
          }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.15, padAfter: 0.08,
        text: 'Por dez anos ele não disse um som. Só sorria e fazia bolo.',
        subs: [
          {
            share: 1.0, text: '10 anos só sorrindo e fazendo bolo.', sfx: 'pop',
            visual: {
              bg: 'chibi_kitchen', bgOpts: { cake: true, dark: false }, hearts: true,
              chars: [
                { ...ELIAS,  x: 340, y: 1435, scale: 1.08, expr: 'happy_blink', pose: 'wave', chestCounter: '20' },
                { ...PROTAG, x: 750, y: 1445, scale: 1.04, expr: 'happy',       lookX: -0.5,  chestCounter: '8.900' }
              ]
            }
          }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.72, // PAUSA DRAMÁTICA ANTES DA VIRADA!
        text: 'Eu achava que ele guardava pra uma emergência. Até o dia dos meus dezoito anos.',
        subs: [
          {
            share: 0.55, text: 'Achava que era pra emergência.', sfx: 'whoosh',
            visual: {
              bg: 'chibi_street', bgBlur: 6,
              chars: [{ ...PROTAG, x: 540, y: 1465, scale: 1.22, expr: 'worried', lookX: 0.4, chestCounter: '8.420' }]
            }
          },
          {
            share: 0.45, text: 'Até o dia dos meus 18 anos.', sfx: 'chime',
            visual: {
              bg: 'chibi_kitchen', bgOpts: { cake: true, dark: true }, whiteout: true,
              chars: [{ ...PROTAG, x: 540, y: 1435, scale: 1.15, expr: 'sad', pose: 'sad_slump', chestCounter: '8.420' }]
            }
          }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.08, padAfter: 0.12,
        text: 'Eu tava sozinho na cozinha, achando que ninguém lembrou. Meu avô sentou na minha frente. Respirou fundo... e abriu a boca.',
        subs: [
          {
            share: 0.48, text: 'Sozinho na cozinha...', sfx: 'pop',
            visual: {
              bg: 'chibi_kitchen', bgOpts: { cake: true, dark: true },
              chars: [{ ...PROTAG, x: 350, y: 1435, scale: 1.08, expr: 'sad', pose: 'sad_slump', chestCounter: '8.420' }]
            }
          },
          {
            share: 0.52, text: 'Meu avô sentou... e abriu a boca.', sfx: 'chime',
            visual: {
              bg: 'chibi_kitchen', bgOpts: { cake: true, dark: false }, bgBlur: 5, cam: 'zoomIn',
              chars: [
                { ...PROTAG, x: 320, y: 1435, scale: 1.05, expr: 'shock', lookX: 0.6, chestCounter: '8.420' },
                { ...ELIAS,  x: 750, y: 1430, scale: 1.12, expr: 'happy', lookX: -0.5, chestCounter: '20' }
              ]
            }
          }
        ]
      },
      {
        // EXATAMENTE 20 PALAVRAS — CONTADOR DESCE AO VIVO DE 20 -> 0!
        block: 4, speaker: 'elder', rate: 1.02, padAfter: 0.25,
        text: 'Guardei minhas últimas vinte palavras só pra hoje. Você é forte, é amado e vai longe. Feliz aniversário, meu neto.',
        subs: [
          {
            share: 0.45, text: '“Guardei minhas últimas 20 palavras...”', sfx: 'chime',
            visual: {
              bg: 'chibi_kitchen', bgOpts: { cake: true, dark: false }, bgBlur: 8, cam: 'zoomIn',
              chars: [{ ...ELIAS, x: 540, y: 1465, scale: 1.32, expr: 'happy', talking: true, chestCounter: { from: 20, to: 11 } }]
            }
          },
          {
            share: 0.55, text: '“Você é amado. Feliz aniversário, neto.”', sfx: 'ding',
            visual: {
              bg: 'sunburst:gold:stars', hearts: true,
              chars: [{ ...ELIAS, x: 540, y: 1465, scale: 1.34, expr: 'happy', talking: true, chestCounter: { from: 11, to: 0 } }]
            }
          }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.08, padAfter: 0.12,
        text: 'O contador dele zerou bem na palavra neto.',
        subs: [
          {
            share: 1.0, text: 'Zerou bem na palavra neto.', sfx: 'chime',
            visual: {
              bg: 'flashback', hearts: true, bigWord: '0', bigWordY: 490,
              chars: [{ ...ELIAS, x: 540, y: 1465, scale: 1.30, expr: 'happy_blink', chestCounter: '0' }]
            }
          }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'Ele só me abraçou sorrindo. E eu nunca mais desperdicei uma palavra na vida.',
        subs: [
          {
            share: 1.0, text: 'Nunca mais desperdicei uma palavra.', sfx: 'tada',
            visual: {
              bg: 'chibi_kitchen', bgOpts: { cake: true, dark: false }, hearts: true, confetti: true,
              chars: [
                { ...ELIAS,  x: 420, y: 1440, scale: 1.14, expr: 'happy_blink', pose: 'wave',     chestCounter: '0' },
                { ...PROTAG, x: 660, y: 1445, scale: 1.12, expr: 'happy',       pose: 'hands_up', chestCounter: '8.420' }
              ]
            }
          }
        ]
      }
    ]
  }
];
