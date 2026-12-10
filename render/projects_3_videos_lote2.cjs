// Batch 2: 3 Brand-New Contemporary 2D Blocky ("Testa Zerada" / @doutornox) Videos
// Video 4: A Senha do Wi-Fi (Campinas, 2026)
// Video 5: O Chinelo no Banco VIP (Florianópolis, 2025)
// Video 6: O Orçamento de R$ 9.000 (Porto Alegre, 2026)

const LUCAS = { skin: '#E6B89C', outfit: 'lucas', hair: 'slick', glasses: true };
const FABIO = { skin: '#D4A07A', outfit: 'fabio', hair: 'slick', glasses: false };

const OSVALDO = { skin: '#C68B63', outfit: 'osvaldo', hair: 'white_sides', mustache: true };
const TIAGO = { skin: '#E8BC9E', outfit: 'suit', hair: 'slick', glasses: true };
const INFLUENCER = { skin: '#D9A077', outfit: 'influencer', hair: 'bangs', glasses: true };

const CLARA_CASUAL = { skin: '#E8BC9E', outfit: 'clara_casual', hair: 'bun', glasses: false };
const CLARA_EXEC = { skin: '#E8BC9E', outfit: 'clara_exec', hair: 'bun', glasses: true };
const CLAUDIO = { skin: '#D4A07A', outfit: 'claudio', hair: 'slick', mustache: true };
const LAWYER = { skin: '#8D5B3E', outfit: 'investor', hair: 'afro', glasses: true };

module.exports = [
  // ==========================================================================
  // VÍDEO 4 — A SENHA DO WI-FI (CAMPINAS, 2026)
  // ==========================================================================
  {
    id: 'video_04_senha_wifi',
    title: 'A Senha do Wi-Fi (Campinas, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Um vizinho roubou o Wi-Fi de um programador por dois anos. Sem pagar um centavo.',
        subs: [
          { share: 0.56, text: 'Roubou o Wi-Fi por 2 anos.', sfx: 'whoosh', visual: { bg: 'home_office', heroTitle: ['SENHA DO', 'WI-FI', 'R$ 0'], chars: [{ ...FABIO, x: 540, y: 1420, expr: 'smug', badge: 'WI-FI GRÁTIS' }] } },
          { share: 0.44, text: 'Sem pagar um centavo.', sfx: 'pop', visual: { bg: 'sunburst:green:money', chars: [{ ...FABIO, x: 540, y: 1430, scale: 1.2, expr: 'happy', pose: 'wave', badge: 'R$ 0' }] } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'Quando ficou lenta, bateu na porta pra reclamar. Na mesma noite, virou piada no prédio inteiro.',
        subs: [
          { share: 0.50, text: 'Bateu na porta pra reclamar.', sfx: 'thud', visual: { bg: 'street', cam: 'shake', chars: [{ ...FABIO, x: 380, y: 1430, expr: 'angry', pose: 'point' }, { ...LUCAS, x: 730, y: 1430, expr: 'neutral' }] } },
          { share: 0.50, text: 'Virou piada no prédio inteiro.', sfx: 'chime', visual: { bg: 'living_room_tv', showQr: true, chars: [{ ...FABIO, x: 540, y: 1460, expr: 'shock', pose: 'hands_up' }] } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Dois mil e vinte e seis. Campinas, São Paulo. Duas e vinte da tarde.',
        subs: [
          { share: 0.58, text: '2026. Campinas, SP.', sfx: 'pop', visual: { bg: 'street', streetSign: ['CAMPINAS • SP', 'ANO DE 2026', '#1D4ED8', '#FFFFFF', 640] } },
          { share: 0.42, text: '14h20 da tarde.', sfx: 'ding', visual: { bg: 'street', clock: '14:20' } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Lucas, vinte e nove anos. Programador home office. Fibra de um giga. Do lado, mora o Fábio. Zero reais de internet.',
        subs: [
          { share: 0.52, text: 'Lucas. Home office. 1 Giga.', sfx: 'pop', visual: { bg: 'home_office', roleTag: 'HOME OFFICE', chars: [{ ...LUCAS, x: 540, y: 1430, scale: 1.18, expr: 'happy', badge: '1 GIGA' }] } },
          { share: 0.48, text: 'Fábio. R$ 0 de internet.', sfx: 'whoosh', visual: { bg: 'street', roleTag: 'VIZINHO', chars: [{ ...FABIO, x: 540, y: 1430, scale: 1.18, expr: 'smug', badge: 'R$ 0', badgeColor: '#F472B6' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Fábio pediu a senha por uma semana. A semana virou dois anos. Conectou quatro TVs. Videogame. Até a sogra.',
        subs: [
          { share: 0.50, text: '1 semana virou 24 meses.', sfx: 'pop', visual: { bg: 'home_office', routerAlert: true, chars: [{ ...FABIO, x: 540, y: 1430, expr: 'happy', pose: 'wave', badge: '24 MESES' }] } },
          { share: 0.50, text: '4 TVs, videogame, até a sogra.', sfx: 'boom', visual: { bg: 'home_office', cam: 'shake', routerAlert: true, phone: { header: 'ROTEADOR', big: '14 APARELHOS', accent: '#DC2626', sub: 'REDE LOTADA!' } } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.12,
        text: 'Lucas abriu o roteador: catorze aparelhos. Limitou a velocidade. Fábio bateu na porta furioso.',
        subs: [
          { share: 0.52, text: 'Lucas limitou a velocidade.', sfx: 'slideDown', visual: { bg: 'home_office', routerAlert: true, chars: [{ ...LUCAS, x: 540, y: 1430, scale: 1.2, expr: 'smug', badge: 'LIMITE: 1 MB' }] } },
          { share: 0.48, text: 'Fábio bateu na porta furioso.', sfx: 'thud', visual: { bg: 'street', cam: 'shake', chars: [{ ...FABIO, x: 540, y: 1440, scale: 1.3, expr: 'angry', pose: 'hands_up' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.16, padAfter: 0.14,
        text: 'Ô vizinho! Sua internet tá horrível! Conserta isso aí que eu tenho live agora!',
        subs: [
          { share: 0.50, text: '“Sua internet tá horrível!”', sfx: 'boom', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'VIZINHO', chars: [{ ...FABIO, x: 540, y: 1450, scale: 1.38, expr: 'angry', pose: 'point', talking: true }] } },
          { share: 0.50, text: '“Conserta que eu tenho live!”', sfx: 'pop', visual: { bg: 'sunburst:red', roleTag: 'VIZINHO', chars: [{ ...FABIO, x: 540, y: 1450, scale: 1.4, expr: 'angry', pose: 'hands_up', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.10, padAfter: 0.85,
        text: 'Ainda chamou o Lucas de pão-duro no grupo. Lucas não gritou. Só sorriu. Sentou no notebook. E digitou três linhas.',
        subs: [
          { share: 0.44, text: 'Chamou de pão-duro no grupo.', sfx: 'stamp', visual: { bg: 'street', phone: { header: 'GRUPO DO PRÉDIO', big: 'PÃO-DURO!', accent: '#16A34A', sub: 'Áudio 0:42' } } },
          { share: 0.56, text: 'Lucas sorriu. Digitou 3 linhas.', sfx: 'ding', visual: { bg: 'home_office', cam: 'zoomIn', chars: [{ ...LUCAS, x: 540, y: 1440, scale: 1.32, expr: 'stars', badge: '<CODE/>' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.04, padAfter: 0.18,
        text: 'Lucas não trocou a senha. Deixou o Wi-Fi aberto. Mas redirecionou todas as telas do Fábio pra uma única página.',
        subs: [
          { share: 0.48, text: 'Deixou o Wi-Fi aberto.', sfx: 'pop', visual: { bg: 'flashback', chars: [{ ...LUCAS, x: 540, y: 1440, scale: 1.25, expr: 'smug', badge: 'WI-FI ABERTO ✓' }] } },
          { share: 0.52, text: 'Redirecionou todas as telas.', sfx: 'chime', visual: { bg: 'sunburst:blue:stars', phone: { header: 'PIX COBRANÇA', big: 'R$ 2.400', accent: '#16A34A', sub: '24 MESES DE WI-FI' } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.08, padAfter: 0.18,
        text: 'Um QR Code do Pix cobrando dois mil e quatrocentos reais. Com o título: rede do vizinho pão-duro.',
        subs: [
          { share: 1.0, text: 'PIX R$ 2.400: VIZINHO PÃO-DURO!', sfx: 'stamp', visual: { bg: 'living_room_tv', cam: 'zoomIn', showQr: true } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.12, padAfter: 0.18,
        text: 'Às sete da noite, Fábio abriu a live da empresa na TV da sala pra oitenta colegas. E o telão inteiro abriu o QR Code.',
        subs: [
          { share: 0.44, text: '19h: live pra 80 colegas.', sfx: 'ding', visual: { bg: 'living_room_tv', showQr: false, clock: '19:00' } },
          { share: 0.56, text: 'O telão inteiro abriu o QR Code!', sfx: 'boom', visual: { bg: 'living_room_tv', cam: 'shake', showQr: true, chars: [{ ...FABIO, x: 540, y: 1465, scale: 1.25, expr: 'sweat', pose: 'hands_up' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.08, padAfter: 0.45,
        text: 'No dia seguinte, a van da operadora estacionou na porta do Fábio. E a internet do Lucas? Voando a um giga.',
        subs: [
          { share: 0.50, text: 'A operadora chegou no dia seguinte.', sfx: 'honk', visual: { bg: 'street', cars: [{ style: 'electric', fromX: -120, toX: 540, y: 1520, scale: 1.3 }], chars: [{ ...FABIO, x: 800, y: 1430, expr: 'sad' }] } },
          { share: 0.50, text: 'Lucas voando a 1 Giga!', sfx: 'tada', visual: { bg: 'sunburst:green:stars', chars: [{ ...LUCAS, x: 540, y: 1440, scale: 1.32, expr: 'happy', pose: 'wave', badge: '1 GIGA ✓' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 5 — O CHINELO NO BANCO VIP (FLORIANÓPOLIS, 2025)
  // ==========================================================================
  {
    id: 'video_05_chinelo_banco',
    title: 'O Chinelo no Banco VIP (Florianópolis, 2025)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Um gerente de banco recusou atender um senhor de chinelo. Porque atrapalhava a fila VIP.',
        subs: [
          { share: 0.54, text: 'Recusou o senhor de chinelo.', sfx: 'whoosh', visual: { bg: 'bank_vip', heroTitle: ['O CHINELO', 'NO BANCO', 'R$ 42M'], chars: [{ ...OSVALDO, x: 350, y: 1440, expr: 'neutral' }, { ...TIAGO, x: 740, y: 1440, expr: 'angry', pose: 'point' }] } },
          { share: 0.46, text: 'Porque atrapalhava a fila VIP.', sfx: 'thud', visual: { bg: 'bank_vip', cam: 'zoomIn', roleTag: 'GERENTE VIP', chars: [{ ...TIAGO, x: 540, y: 1440, scale: 1.3, expr: 'smug' }] } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'Dez minutos depois, o telefone da matriz tocou. E a agência perdeu o maior cliente do estado.',
        subs: [
          { share: 0.50, text: 'O telefone da matriz tocou.', sfx: 'boom', visual: { bg: 'bank_vip', cam: 'shake', phoneRinging: true, chars: [{ ...TIAGO, x: 380, y: 1420, expr: 'shock' }] } },
          { share: 0.50, text: 'Perdeu o maior cliente do estado.', sfx: 'slideDown', visual: { bg: 'sunburst:red', stamp: { text: '-R$ 42 MILHÕES', y: 760 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Dois mil e vinte e cinco. Florianópolis, Santa Catarina. Dez e cinco da manhã.',
        subs: [
          { share: 0.58, text: '2025. Florianópolis, SC.', sfx: 'pop', visual: { bg: 'street', streetSign: ['FLORIANÓPOLIS', 'SANTA CATARINA • 2025', '#1D4ED8', '#FFFFFF', 640] } },
          { share: 0.42, text: '10h05 da manhã.', sfx: 'ding', visual: { bg: 'bank_vip', clock: '10:05' } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Agência Private. Piso brilhando. Entra o seu Osvaldo. Sessenta e cinco anos. Bermuda. Chinelo de dedo.',
        subs: [
          { share: 0.50, text: 'Agência Private. Piso brilhando.', sfx: 'chime', visual: { bg: 'bank_vip', cam: 'zoomOut' } },
          { share: 0.50, text: 'Seu Osvaldo. De chinelo.', sfx: 'pop', visual: { bg: 'bank_vip', cam: 'zoomIn', chars: [{ ...OSVALDO, x: 540, y: 1440, scale: 1.25, expr: 'happy', badge: 'SALDO: ???' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Na frente dele, um influenciador gravando vídeo. O gerente Tiago correu sorrindo pra bajular o rapaz. Quando chamou o seu Osvaldo, olhou pro chinelo.',
        subs: [
          { share: 0.52, text: 'Tiago bajulava o influenciador.', sfx: 'pop', visual: { bg: 'bank_vip', roleTag: 'INFLUENCER', chars: [{ ...INFLUENCER, x: 370, y: 1420, expr: 'stars', pose: 'wave' }, { ...TIAGO, x: 710, y: 1420, expr: 'happy', pose: 'wave' }] } },
          { share: 0.48, text: 'Olhou pro chinelo com nojo.', sfx: 'thud', visual: { bg: 'bank_vip', chars: [{ ...OSVALDO, x: 350, y: 1440, expr: 'neutral' }, { ...TIAGO, x: 740, y: 1440, expr: 'smug' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.15, padAfter: 0.12,
        text: 'Senhor, aqui é só alta renda. O caixa normal é lá fora.',
        subs: [
          { share: 1.0, text: '“Aqui é só alta renda!”', sfx: 'boom', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'GERENTE VIP', chars: [{ ...TIAGO, x: 540, y: 1450, scale: 1.38, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'elder', rate: 1.04, padAfter: 0.12,
        text: 'Eu só preciso fazer uma transferência hoje.',
        subs: [
          { share: 1.0, text: '“Só preciso transferir hoje.”', sfx: 'pop', visual: { bg: 'bank_vip', cam: 'zoomIn', chars: [{ ...OSVALDO, x: 540, y: 1450, scale: 1.32, expr: 'neutral', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.16, padAfter: 0.14,
        text: 'Usa o caixa eletrônico, tio. Não tenho tempo.',
        subs: [
          { share: 1.0, text: '“Usa o caixa eletrônico, tio!”', sfx: 'thud', visual: { bg: 'sunburst:red', roleTag: 'GERENTE VIP', chars: [{ ...TIAGO, x: 540, y: 1450, scale: 1.38, expr: 'smug', pose: 'wave', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.10, padAfter: 0.85,
        text: 'Osvaldo não brigou. Amassou a senha. Sentou no banco. E ligou pra um único contato: Diretoria São Paulo.',
        subs: [
          { share: 0.48, text: 'Não brigou. Amassou a senha.', sfx: 'pop', visual: { bg: 'bank_vip', chars: [{ ...OSVALDO, x: 540, y: 1440, scale: 1.25, expr: 'neutral' }] } },
          { share: 0.52, text: 'Ligou pra Diretoria SP.', sfx: 'ding', visual: { bg: 'bank_vip', phone: { header: 'CHAMANDO...', big: 'DIRETORIA SP', accent: '#1E3A8A', sub: 'CONTA PRIVATE' } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.04, padAfter: 0.18,
        text: 'Cinco minutos depois, o telefone da mesa do Tiago disparou. Era o vice-presidente nacional. Tiago atendeu sorrindo. Em três segundos, ficou branco.',
        subs: [
          { share: 0.48, text: 'Era o vice-presidente nacional!', sfx: 'boom', visual: { bg: 'bank_vip', cam: 'shake', phoneRinging: true, chars: [{ ...TIAGO, x: 380, y: 1420, expr: 'happy' }] } },
          { share: 0.52, text: 'Em 3 segundos, ficou branco.', sfx: 'thud', visual: { bg: 'bank_vip', cam: 'zoomIn', chars: [{ ...TIAGO, x: 540, y: 1450, scale: 1.4, expr: 'sweat', pose: 'hands_up' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.18,
        text: 'A conta que o seu Osvaldo ia encerrar tinha quarenta e dois milhões. De três construtoras que ele fundou começando como pedreiro.',
        subs: [
          { share: 0.52, text: 'R$ 42 milhões aplicados!', sfx: 'chime', visual: { bg: 'sunburst:green:money', chars: [{ ...OSVALDO, x: 540, y: 1440, scale: 1.3, expr: 'happy', badge: 'R$ 42 MILHÕES' }] } },
          { share: 0.48, text: '3 construtoras. Começou pedreiro.', sfx: 'pop', visual: { bg: 'flashback', plaque: ['GRUPO OSVALDO', '3 CONSTRUTORAS', 'R$ 42.000.000'] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.08, padAfter: 0.45,
        text: 'Tiago correu pra porta suando. Mas seu Osvaldo já entrava no banco da frente. De chinelo. E com os quarenta e dois milhões.',
        subs: [
          { share: 0.46, text: 'Tiago correu suando frio.', sfx: 'stamp', visual: { bg: 'bank_vip', chars: [{ ...TIAGO, x: 540, y: 1440, scale: 1.3, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'CONTA ENCERRADA', y: 720 } } },
          { share: 0.54, text: 'De chinelo. E com R$ 42 milhões!', sfx: 'tada', visual: { bg: 'street', bgOpts: { awningTitle: 'BANCO CONCORRENTE', awningColor: '#166534' }, chars: [{ ...OSVALDO, x: 280, y: 1510, scale: 1.08, expr: 'happy', pose: 'wave', badge: 'R$ 42 MILHÕES' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 6 — O ORÇAMENTO DE R$ 9.000 (PORTO ALEGRE, 2026)
  // ==========================================================================
  {
    id: 'video_06_orcamento_9000',
    title: 'Orçamento R$ 9.000 (Porto Alegre, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'O dono de uma oficina cobrou nove mil reais dizendo que o motor tinha fundido. O defeito custava vinte reais.',
        subs: [
          { share: 0.54, text: 'Cobrou R$ 9.000 pelo motor.', sfx: 'whoosh', visual: { bg: 'workshop', heroTitle: ['ORÇAMENTO', 'R$ 9.000', 'REAL: R$ 20'], chars: [{ ...CLAUDIO, x: 380, y: 1430, expr: 'smug' }, { ...CLARA_CASUAL, x: 720, y: 1430, expr: 'neutral' }] } },
          { share: 0.46, text: 'O defeito custava R$ 20.', sfx: 'ding', visual: { bg: 'sunburst:blue:stars', fuseProp: true } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'Uma hora depois, ele descobriu que tentou dar golpe na nova dona da oficina.',
        subs: [
          { share: 1.0, text: 'Tentou dar golpe na nova dona!', sfx: 'tear', visual: { bg: 'sunburst:red', cam: 'shake', contract: { title: 'R$ 3 MILHÕES', tear: true } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Dois mil e vinte e seis. Porto Alegre, Rio Grande do Sul. Quatro e meia da tarde.',
        subs: [
          { share: 0.58, text: '2026. Porto Alegre, RS.', sfx: 'pop', visual: { bg: 'street', streetSign: ['PORTO ALEGRE', 'RIO GRANDE DO SUL • 2026', '#1D4ED8', '#FFFFFF', 640] } },
          { share: 0.42, text: '16h30 da tarde.', sfx: 'ding', visual: { bg: 'workshop', clock: '16:30' } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Oficina gigante. Entra Clara, trinta e um anos. Carro popular simples. Luzinha acesa no painel.',
        subs: [
          { share: 0.50, text: 'Auto Prime. Oficina gigante.', sfx: 'pop', visual: { bg: 'workshop', cars: [{ style: 'electric', fromX: -120, toX: 540, y: 1490, scale: 1.25 }] } },
          { share: 0.50, text: 'Clara. Carro popular simples.', sfx: 'whoosh', visual: { bg: 'workshop', cam: 'zoomIn', chars: [{ ...CLARA_CASUAL, x: 540, y: 1430, scale: 1.2, expr: 'neutral' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.12,
        text: 'O dono, Cláudio, olhou o capô por cinco segundos. Nem passou o scanner. E começou o teatro.',
        subs: [
          { share: 1.0, text: 'Olhou por 5s. Sem scanner.', sfx: 'pop', visual: { bg: 'workshop', roleTag: 'DONO', chars: [{ ...CLAUDIO, x: 540, y: 1440, scale: 1.25, expr: 'smug', badge: '5 SEGUNDOS' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.15, padAfter: 0.12,
        text: 'Moça, perdeu o cabeçote. Fica nove mil reais. Só no Pix hoje.',
        subs: [
          { share: 1.0, text: '“Fica R$ 9.000 no Pix hoje!”', sfx: 'boom', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'DONO', chars: [{ ...CLAUDIO, x: 540, y: 1450, scale: 1.38, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'female', rate: 1.08, padAfter: 0.12,
        text: 'Tem certeza que não é só um fusível solto?',
        subs: [
          { share: 1.0, text: '“Não é só um fusível solto?”', sfx: 'pop', visual: { bg: 'workshop', cam: 'zoomIn', chars: [{ ...CLARA_CASUAL, x: 540, y: 1440, scale: 1.32, expr: 'neutral', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.16, padAfter: 0.14,
        text: 'Entende muito de carro, né, moça? Deixa com quem sabe.',
        subs: [
          { share: 1.0, text: '“Deixa com quem sabe, moça!”', sfx: 'thud', visual: { bg: 'sunburst:red', roleTag: 'DONO', chars: [{ ...CLAUDIO, x: 540, y: 1450, scale: 1.38, expr: 'smug', pose: 'wave', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.10, padAfter: 0.85,
        text: 'Carimbou nove mil reais. Clara pegou o papel. Foi embora. E voltou uma hora depois. De terno. Com dois advogados atrás.',
        subs: [
          { share: 0.44, text: 'Carimbou R$ 9.000.', sfx: 'stamp', visual: { bg: 'workshop', cam: 'shake', stamp: { text: 'ORÇAMENTO: R$ 9.000', y: 760 } } },
          { share: 0.56, text: 'Voltou de terno. Com advogados.', sfx: 'boom', visual: { bg: 'workshop', chars: [{ ...LAWYER, x: 240, y: 1430, scale: 0.96, expr: 'neutral' }, { ...CLARA_EXEC, x: 540, y: 1430, scale: 1.12, expr: 'smug' }, { ...LAWYER, x: 840, y: 1430, scale: 0.96, expr: 'neutral' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.04, padAfter: 0.18,
        text: 'Cláudio abriu um sorrisão. Achou que ia vender a oficina por três milhões naquela tarde. Clara tirou os óculos. Cláudio travou.',
        subs: [
          { share: 0.52, text: 'Achou que ia faturar R$ 3 milhões!', sfx: 'chime', visual: { bg: 'sunburst:gold:stars', roleTag: 'DONO', chars: [{ ...CLAUDIO, x: 540, y: 1440, scale: 1.32, expr: 'stars', pose: 'hands_up', badge: 'R$ 3 MILHÕES' }] } },
          { share: 0.48, text: 'Clara tirou os óculos. Travou.', sfx: 'boom', visual: { bg: 'workshop', cam: 'zoomIn', chars: [{ ...CLAUDIO, x: 540, y: 1450, scale: 1.4, expr: 'shock' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.18,
        text: 'Ela era engenheira mecânica chefe da rede. Antes de comprar qualquer oficina, soltava um fusível de vinte reais. Pra testar a honestidade.',
        subs: [
          { share: 0.50, text: 'Engenheira mecânica chefe!', sfx: 'pop', visual: { bg: 'sunburst:blue:stars', roleTag: 'ENGENHEIRA CHEFE', chars: [{ ...CLARA_EXEC, x: 540, y: 1440, scale: 1.32, expr: 'happy', badge: 'CHEFE DA REDE' }] } },
          { share: 0.50, text: 'Teste do fusível de R$ 20.', sfx: 'ding', visual: { bg: 'flashback', fuseProp: true } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.08, padAfter: 0.45,
        text: 'Botou o orçamento na mesa. Rasgou o contrato de três milhões. E saiu dirigindo o carro consertado por ela mesma. Em trinta segundos.',
        subs: [
          { share: 0.48, text: 'Rasgou o contrato de R$ 3 milhões!', sfx: 'tear', visual: { bg: 'workshop', cam: 'shake', contract: { title: 'R$ 3 MILHÕES', tear: true }, stamp: { text: 'CANCELADO', y: 1120 } } },
          { share: 0.52, text: 'Consertado em 30 segundos!', sfx: 'tada', visual: { bg: 'street', bgOpts: { awningTitle: 'AUTO PRIME', awningColor: '#0F172A' }, cars: [{ style: 'electric', fromX: 300, toX: 980, y: 1520, scale: 1.25 }], chars: [{ ...CLARA_EXEC, x: 300, y: 1420, expr: 'happy', pose: 'wave', badge: 'R$ 20 ✓' }], confetti: true } }
        ]
      }
    ]
  }
];
