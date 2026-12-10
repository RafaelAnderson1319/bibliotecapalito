// ============================================================================
// 4 NOVOS VÍDEOS ORIGINAIS (LOTE 3 — DIAS ATUAIS 2025/2026) — ESTILO 2D BLOCKY
// Narração @doutornox staccato + múltiplas vozes + pausa dramática 0.85s + piano
// Fórmula: 1. Absurdo -> 2. Ano/Lugar/Hora -> 3. Problema Cresce -> 4. Virada
// ============================================================================

// Vídeo 7 — A Marmita Roubada (São Paulo, 2026)
const PEDRO    = { skin: '#E5B289', outfit: 'intern', hair: 'bangs' };
const HENRIQUE = { skin: '#D4986A', outfit: 'suit', hair: 'slick' };
const MARTA    = { skin: '#E8B894', outfit: 'marta', hair: 'bun', glasses: true };

// Vídeo 8 — O Aluguel em Dobro (Recife, 2025)
const NEUZA    = { skin: '#C98A63', outfit: 'neuza', hair: 'bun', glasses: true };
const SERGIO   = { skin: '#E2AC82', outfit: 'suit', hair: 'slick' };
const NOIVA    = { skin: '#E8B894', outfit: 'influencer', hair: 'bun' };

// Vídeo 9 — A Barbearia de R$ 400 (Goiânia, 2026)
const KAUAN    = { skin: '#D99E72', outfit: 'barber_vip', hair: 'slick' };
const ANTONIO  = { skin: '#C98A63', outfit: 'antonio', hair: 'white_sides', mustache: true };
const MATHEUS  = { skin: '#E5B289', outfit: 'barber_simple', hair: 'bangs' };

// Vídeo 10 — O Retrovisor de R$ 12 Mil (Salvador, 2026)
const RAFAEL   = { skin: '#C98A63', outfit: 'gabriel_moto', hair: 'helmet' };
const EDUARDO  = { skin: '#E5B289', outfit: 'bruno', hair: 'slick' };
const POLICIAL = { skin: '#D4986A', outfit: 'police', hair: 'cap' };

module.exports = [
  // ==========================================================================
  // VÍDEO 7 — A MARMITA ROUBADA (SÃO PAULO, 2026)
  // ==========================================================================
  {
    id: 'video_07_marmita_roubada',
    title: 'A Marmita Roubada (São Paulo, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Um diretor roubava a marmita do estagiário da geladeira toda quarta-feira.',
        subs: [
          { share: 0.54, text: 'Roubava a marmita do estagiário.', sfx: 'whoosh', visual: { bg: 'breakroom', heroTitle: ['A MARMITA', 'ROUBADA', 'R$ 15'], chars: [{ ...HENRIQUE, x: 370, y: 1430, expr: 'smug' }, { ...PEDRO, x: 720, y: 1430, expr: 'shock' }] } },
          { share: 0.46, text: 'Toda quarta-feira da geladeira.', sfx: 'pop', visual: { bg: 'sunburst:blue:stars', lunchboxProp: { label: 'PEDRO', price: 'R$ 15' } } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'No mês seguinte, ele almoçou olhando a própria carta de demissão.',
        subs: [
          { share: 1.0, text: 'Almoçou olhando a demissão.', sfx: 'stamp', visual: { bg: 'sunburst:red', cam: 'shake', chars: [{ ...HENRIQUE, x: 540, y: 1450, scale: 1.25, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'JUSTA CAUSA', y: 690 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Dois mil e vinte e seis. Avenida Paulista, São Paulo. Meio-dia e quinze.',
        subs: [
          { share: 0.58, text: '2026. Av. Paulista, SP.', sfx: 'pop', visual: { bg: 'street', streetSign: ['AV. PAULISTA', 'SÃO PAULO • 2026', '#1D4ED8', '#FFFFFF', 640] } },
          { share: 0.42, text: '12h15 da tarde.', sfx: 'ding', visual: { bg: 'breakroom', clock: '12:15' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.12,
        text: 'Pedro era estagiário de TI. Trazia todo dia uma marmita caseira que a avó preparava de madrugada.',
        subs: [
          { share: 0.52, text: 'Pedro era estagiário de TI.', sfx: 'pop', visual: { bg: 'breakroom', roleTag: 'ESTAGIÁRIO', chars: [{ ...PEDRO, x: 540, y: 1430, scale: 1.2, expr: 'happy', badge: 'TI' }] } },
          { share: 0.48, text: 'Marmita feita pela avó.', sfx: 'ding', visual: { bg: 'breakroom', lunchboxProp: { label: 'PEDRO', price: 'CASEIRA' } } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'Toda quarta, o pote com o nome dele sumia da geladeira. Até que ele flagrou Henrique, o diretor comercial, comendo tudo na copa.',
        subs: [
          { share: 0.48, text: 'O pote sumia toda quarta.', sfx: 'whoosh', visual: { bg: 'breakroom', chars: [{ ...PEDRO, x: 540, y: 1430, scale: 1.2, expr: 'shock', badge: 'CADÊ?' }] } },
          { share: 0.52, text: 'Flagrou o diretor comendo tudo!', sfx: 'slam', visual: { bg: 'breakroom', roleTag: 'DIRETOR', chars: [{ ...HENRIQUE, x: 370, y: 1430, expr: 'smug' }, { ...PEDRO, x: 720, y: 1430, expr: 'angry' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.06, padAfter: 0.12,
        text: 'Estagiário existe pra servir, garoto. Agradece que eu ainda não te demiti.',
        subs: [
          { share: 1.0, text: '“Estagiário existe pra servir!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'DIRETOR', chars: [{ ...HENRIQUE, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'Na semana seguinte, Henrique riu na frente do escritório inteiro e jogou o pote vazio no peito do Pedro.',
        subs: [
          { share: 0.52, text: 'Riu na frente do escritório.', sfx: 'pop', visual: { bg: 'breakroom', chars: [{ ...HENRIQUE, x: 360, y: 1430, expr: 'smug', pose: 'point' }, { ...PEDRO, x: 730, y: 1430, expr: 'sad' }] } },
          { share: 0.48, text: 'Jogou o pote vazio nele.', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', chars: [{ ...PEDRO, x: 540, y: 1440, scale: 1.25, expr: 'sad', pose: 'sad_slump' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.08, padAfter: 0.12,
        text: 'Traz sobremesa na próxima, estagiário.',
        subs: [
          { share: 1.0, text: '“Traz sobremesa na próxima!”', sfx: 'whoosh', visual: { bg: 'sunburst:red', roleTag: 'DIRETOR', chars: [{ ...HENRIQUE, x: 540, y: 1440, scale: 1.3, expr: 'smug', pose: 'wave', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.06, padAfter: 0.85, // DRAMATIC PAUSE BEFORE TWIST!
        text: 'Pedro não gritou. Só catou o pote do chão, lavou devagar e sorriu.',
        subs: [
          { share: 1.0, text: 'Lavou o pote... e sorriu.', sfx: 'chime', visual: { bg: 'breakroom', cam: 'zoomIn', chars: [{ ...PEDRO, x: 540, y: 1430, scale: 1.22, expr: 'happy' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Duas horas depois, Henrique entrou na sala de reuniões pra fechar o maior contrato da carreira dele: quatro milhões de reais com uma rede de restaurantes.',
        subs: [
          { share: 0.46, text: '2 horas depois na diretoria...', sfx: 'whoosh', visual: { bg: 'boardroom', chars: [{ ...HENRIQUE, x: 540, y: 1420, scale: 1.2, expr: 'happy', badge: 'R$ 4 MILHÕES' }] } },
          { share: 0.54, text: 'Contrato de R$ 4 milhões.', sfx: 'ding', visual: { bg: 'boardroom', contract: { title: 'R$ 4 MILHÕES', tear: false } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Quando a porta abriu, quem sentou na ponta da mesa foi Dona Marta — a fundadora da rede. E avó do Pedro.',
        subs: [
          { share: 0.52, text: 'Dona Marta sentou na mesa.', sfx: 'chime', visual: { bg: 'boardroom', roleTag: 'FUNDADORA', chars: [{ ...MARTA, x: 540, y: 1420, scale: 1.28, expr: 'happy', badge: 'AVÓ DO PEDRO' }] } },
          { share: 0.48, text: 'Henrique congelou na hora!', sfx: 'slam', visual: { bg: 'boardroom', cam: 'shake', chars: [{ ...HENRIQUE, x: 540, y: 1430, scale: 1.32, expr: 'sweat', pose: 'hands_up' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.12,
        text: 'Ela colocou em cima do contrato exatamente o pote plástico escrito Pedro que Henrique tinha jogado no chão.',
        subs: [
          { share: 1.0, text: 'Colocou o pote sobre o contrato.', sfx: 'ding', visual: { bg: 'flashback', lunchboxProp: { label: 'PEDRO', price: 'R$ 15' } } }
        ]
      },
      {
        block: 4, speaker: 'female', rate: 1.02, padAfter: 0.16,
        text: 'Essa marmita custou quinze reais. Esse contrato valia quatro milhões. Negócio encerrado.',
        subs: [
          { share: 0.50, text: '“Marmita de R$ 15...”', sfx: 'pop', visual: { bg: 'sunburst:blue:stars', roleTag: 'DONA MARTA', chars: [{ ...MARTA, x: 540, y: 1440, scale: 1.32, expr: 'neutral', talking: true, badge: 'R$ 4 MILHÕES' }] } },
          { share: 0.50, text: '“Negócio encerrado!”', sfx: 'tear', visual: { bg: 'boardroom', cam: 'shake', contract: { title: 'R$ 4 MILHÕES', tear: true }, stamp: { text: 'CANCELADO', y: 1210 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.08, padAfter: 0.45,
        text: 'No dia seguinte, Henrique foi demitido por justa causa. Pedro virou gerente de tecnologia da rede da avó. E hoje tem até geladeira própria.',
        subs: [
          { share: 0.46, text: 'Henrique demitido por justa causa.', sfx: 'stamp', visual: { bg: 'breakroom', chars: [{ ...HENRIQUE, x: 540, y: 1440, scale: 1.25, expr: 'sad', pose: 'sad_slump' }], stamp: { text: 'DEMITIDO', y: 740 } } },
          { share: 0.54, text: 'Pedro virou gerente de TI!', sfx: 'tada', visual: { bg: 'sunburst:green:stars', chars: [{ ...PEDRO, x: 370, y: 1440, scale: 1.18, expr: 'happy', pose: 'wave', badge: 'GERENTE TI' }, { ...MARTA, x: 710, y: 1440, scale: 1.18, expr: 'happy' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 8 — O ALUGUEL EM DOBRO (RECIFE, 2025)
  // ==========================================================================
  {
    id: 'video_08_aluguel_dobro',
    title: 'O Aluguel em Dobro (Recife, 2025)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Um dono de imóvel dobrou o aluguel de uma costureira de um dia pro outro só porque a loja dela lotou.',
        subs: [
          { share: 0.55, text: 'Dobrou o aluguel de um dia pro outro.', sfx: 'whoosh', visual: { bg: 'tailor', heroTitle: ['ALUGUEL', 'EM DOBRO', 'R$ 6.000'], chars: [{ ...SERGIO, x: 370, y: 1430, expr: 'smug' }, { ...NEUZA, x: 720, y: 1430, expr: 'shock' }] } },
          { share: 0.45, text: 'Só porque a loja lotou!', sfx: 'stamp', visual: { bg: 'tailor', stamp: { text: 'ALUGUEL: R$ 6.000', y: 740 } } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'Um ano depois, ela comprou o prédio inteiro dele.',
        subs: [
          { share: 1.0, text: 'Comprou o prédio inteiro dele!', sfx: 'chime', visual: { bg: 'sunburst:green:money', chars: [{ ...NEUZA, x: 540, y: 1440, scale: 1.3, expr: 'happy', pose: 'wave', badge: 'DONA DO PRÉDIO' }] } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Dois mil e vinte e cinco. Boa Viagem, Recife. Nove horas da manhã.',
        subs: [
          { share: 0.58, text: '2025. Boa Viagem, Recife.', sfx: 'pop', visual: { bg: 'street', streetSign: ['BOA VIAGEM', 'RECIFE • PE • 2025', '#0EA5E9', '#FFFFFF', 640] } },
          { share: 0.42, text: '9 horas da manhã.', sfx: 'ding', visual: { bg: 'tailor', clock: '09:00' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.12,
        text: 'Dona Neuza pagava dois mil e quinhentos reais em dia há nove anos numa salinha pequena de consertos.',
        subs: [
          { share: 1.0, text: '9 anos pagando R$ 2.500 em dia.', sfx: 'pop', visual: { bg: 'tailor', chars: [{ ...NEUZA, x: 540, y: 1430, scale: 1.22, expr: 'happy', badge: '9 ANOS EM DIA' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'Um vídeo dela salvando um vestido de noiva em duas horas viralizou na internet. E formou fila na calçada.',
        subs: [
          { share: 0.52, text: 'Salvou um vestido de noiva!', sfx: 'chime', visual: { bg: 'tailor', chars: [{ ...NEUZA, x: 370, y: 1430, expr: 'happy' }, { ...NOIVA, x: 710, y: 1430, expr: 'stars', pose: 'wave' }], hearts: true } },
          { share: 0.48, text: 'Formou fila na calçada!', sfx: 'ding', visual: { bg: 'sunburst:blue:stars', phone: { header: 'VÍDEO VIRAL', big: '3,8 MILHÕES', accent: '#16A34A', sub: 'ATELIÊ DONA NEUZA' } } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'O dono do imóvel, Sérgio, apareceu no mesmo dia com um papel novo na mão.',
        subs: [
          { share: 1.0, text: 'Sérgio chegou com novo contrato.', sfx: 'whoosh', visual: { bg: 'tailor', roleTag: 'PROPRIETÁRIO', chars: [{ ...SERGIO, x: 540, y: 1430, scale: 1.24, expr: 'smug', badge: 'R$ 6.000' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.06, padAfter: 0.12,
        text: 'Ou paga seis mil reais amanhã, ou entrega a chave sexta. Esse ponto agora vale ouro.',
        subs: [
          { share: 1.0, text: '“Paga R$ 6.000 ou sai sexta!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'PROPRIETÁRIO', chars: [{ ...SERGIO, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'Quando Dona Neuza pediu prazo, Sérgio riu apontando pra fila na porta.',
        subs: [
          { share: 1.0, text: 'Sérgio riu da fila na porta.', sfx: 'pop', visual: { bg: 'tailor', chars: [{ ...SERGIO, x: 370, y: 1430, expr: 'smug', pose: 'point' }, { ...NEUZA, x: 720, y: 1430, expr: 'sad' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.08, padAfter: 0.12,
        text: 'Esse povo vem por causa da minha rua, minha senhora. Segunda-feira eu boto outra costureira aqui.',
        subs: [
          { share: 1.0, text: '“Vem por causa da minha rua!”', sfx: 'whoosh', visual: { bg: 'sunburst:red', roleTag: 'PROPRIETÁRIO', chars: [{ ...SERGIO, x: 540, y: 1440, scale: 1.32, expr: 'smug', pose: 'wave', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.06, padAfter: 0.85, // DRAMATIC PAUSE BEFORE TWIST!
        text: 'Dona Neuza não discutiu. Entregou as chaves na sexta-feira com a loja brilhando.',
        subs: [
          { share: 1.0, text: 'Entregou as chaves em silêncio.', sfx: 'ding', visual: { bg: 'tailor', cam: 'zoomIn', chars: [{ ...NEUZA, x: 540, y: 1430, scale: 1.2, expr: 'neutral' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Na segunda, Sérgio abriu o ponto esperando a fila. Não entrou uma única pessoa.',
        subs: [
          { share: 1.0, text: 'Não entrou uma única pessoa.', sfx: 'whoosh', visual: { bg: 'tailor', empty: true, chars: [{ ...SERGIO, x: 540, y: 1440, scale: 1.22, expr: 'shock', badge: '0 CLIENTES' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Porque a noiva do vídeo viral era dona de um shopping na avenida da frente. E deu pra Dona Neuza um espaço gigante com um ano de aluguel grátis.',
        subs: [
          { share: 0.50, text: 'A noiva era dona do shopping!', sfx: 'chime', visual: { bg: 'sunburst:blue:stars', chars: [{ ...NOIVA, x: 370, y: 1440, scale: 1.18, expr: 'happy', badge: 'SHOPPING' }, { ...NEUZA, x: 710, y: 1440, scale: 1.18, expr: 'stars', pose: 'wave' }] } },
          { share: 0.50, text: '1 ano de aluguel GRÁTIS!', sfx: 'tada', visual: { bg: 'flashback', plaque: ['NOVO ATELIÊ NEUZA', 'SHOPPING BOA VIAGEM', '1 ANO ALUGUEL GRÁTIS'] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'A rua inteira atravessou a calçada. Sérgio ficou onze meses com a placa de aluga-se pegando poeira e acumulando dívida.',
        subs: [
          { share: 1.0, text: '11 meses vazio acumulando dívida.', sfx: 'slam', visual: { bg: 'tailor', empty: true, chars: [{ ...SERGIO, x: 540, y: 1465, scale: 1.18, expr: 'sweat', pose: 'hands_up' }], stamp: { text: '11 MESES VAZIO', y: 805 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Até receber uma proposta à vista pelo prédio inteiro. Quando chegou no cartório pra assinar... quem segurava a caneta era a Dona Neuza.',
        subs: [
          { share: 0.50, text: 'Proposta à vista pelo prédio!', sfx: 'ding', visual: { bg: 'boardroom', contract: { title: 'ESCRITURA À VISTA', tear: false } } },
          { share: 0.50, text: 'Quem comprou? Dona Neuza!', sfx: 'chime', visual: { bg: 'boardroom', chars: [{ ...NEUZA, x: 370, y: 1430, expr: 'happy', badge: 'COMPRADORA' }, { ...SERGIO, x: 720, y: 1430, expr: 'sweat', pose: 'hands_up' }] } }
        ]
      },
      {
        block: 4, speaker: 'female', rate: 1.02, padAfter: 0.45,
        text: 'A sua rua era boa mesmo, seu Sérgio. Agora o prédio é meu.',
        subs: [
          { share: 1.0, text: '“Agora o prédio é meu!”', sfx: 'tada', visual: { bg: 'street', bgOpts: { awningTitle: 'EDIFÍCIO DONA NEUZA', awningColor: '#831843' }, chars: [{ ...NEUZA, x: 280, y: 1510, scale: 1.08, expr: 'happy', pose: 'wave', talking: true, badge: 'PROPRIETÁRIA' }], confetti: true } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 9 — A BARBEARIA DE R$ 400 (GOIÂNIA, 2026)
  // ==========================================================================
  {
    id: 'video_09_barbearia_400',
    title: 'A Barbearia de R$ 400 (Goiânia, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Um barbeiro famoso expulsou um senhor de bota suja de barro pra não estragar a foto do Instagram.',
        subs: [
          { share: 0.55, text: 'Expulsou o senhor de bota suja.', sfx: 'whoosh', visual: { bg: 'barber_vip', heroTitle: ['BARBEARIA', 'DE R$ 400', 'VIP'], chars: [{ ...KAUAN, x: 370, y: 1430, expr: 'angry', pose: 'point' }, { ...ANTONIO, x: 720, y: 1430, expr: 'neutral' }] } },
          { share: 0.45, text: 'Pra não estragar o Instagram.', sfx: 'pop', visual: { bg: 'barber_vip', chars: [{ ...KAUAN, x: 540, y: 1430, scale: 1.25, expr: 'smug', badge: 'VIP R$ 400' }] } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'Meia hora depois, perdeu duzentos e cinquenta mil reais ao vivo.',
        subs: [
          { share: 1.0, text: 'Perdeu R$ 250 mil ao vivo!', sfx: 'chime', visual: { bg: 'sunburst:green:money', checkProp: { amount: 'R$ 250.000', recipient: 'PRÊMIO TV' } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Dois mil e vinte e seis. Setor Marista, Goiânia. Três horas da tarde.',
        subs: [
          { share: 0.58, text: '2026. Setor Marista, Goiânia.', sfx: 'pop', visual: { bg: 'street', streetSign: ['SETOR MARISTA', 'GOIÂNIA • GO • 2026', '#16A34A', '#FFFFFF', 640] } },
          { share: 0.42, text: '15 horas da tarde.', sfx: 'ding', visual: { bg: 'barber_vip', clock: '15:00' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.12,
        text: 'Kauan cobrava quatrocentos reais no corte. Só atendia famoso e gravava vídeo de luxo o dia inteiro.',
        subs: [
          { share: 1.0, text: 'Corte R$ 400. Só luxo e vídeo.', sfx: 'pop', visual: { bg: 'barber_vip', roleTag: 'BARBEIRO VIP', chars: [{ ...KAUAN, x: 540, y: 1430, scale: 1.22, expr: 'smug', pose: 'wave', badge: 'R$ 400' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'Seu Antônio entrou com a bota empoeirada da estrada pedindo só pra aparar a barba antes de um compromisso.',
        subs: [
          { share: 1.0, text: 'Entrou com bota de barro.', sfx: 'pop', visual: { bg: 'barber_vip', chars: [{ ...ANTONIO, x: 540, y: 1430, scale: 1.24, expr: 'happy', badge: 'SÓ A BARBA' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'Kauan nem deixou ele sentar. Segurou a porta com cara de nojo.',
        subs: [
          { share: 1.0, text: 'Barrou na porta com nojo.', sfx: 'slam', visual: { bg: 'barber_vip', chars: [{ ...KAUAN, x: 360, y: 1430, expr: 'angry', pose: 'point' }, { ...ANTONIO, x: 730, y: 1430, expr: 'neutral' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.06, padAfter: 0.12,
        text: 'Aqui é barbearia conceito, meu senhor. Com essa bota suja você espanta meus clientes VIP. Vai na esquina que lá custa trinta reais.',
        subs: [
          { share: 0.52, text: '“Essa bota espanta os VIP!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'BARBEIRO VIP', chars: [{ ...KAUAN, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } },
          { share: 0.48, text: '“Vai na esquina de R$ 30!”', sfx: 'whoosh', visual: { bg: 'sunburst:red', roleTag: 'BARBEIRO VIP', chars: [{ ...KAUAN, x: 540, y: 1440, scale: 1.3, expr: 'smug', pose: 'wave', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.10, padAfter: 0.12,
        text: 'Seu Antônio sorriu calmo, agradeceu e foi na barbearia simples da esquina.',
        subs: [
          { share: 1.0, text: 'Foi na barbearia da esquina.', sfx: 'whoosh', visual: { bg: 'barber_simple', chars: [{ ...ANTONIO, x: 540, y: 1430, scale: 1.2, expr: 'happy' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.08, padAfter: 0.85, // DRAMATIC PAUSE BEFORE TWIST!
        text: 'O jovem Matheus cobrava trinta e cinco reais. Serviu café quente, limpou a cadeira com capricho e tratou Seu Antônio como rei.',
        subs: [
          { share: 1.0, text: 'Corte R$ 35. Tratou como rei!', sfx: 'ding', visual: { bg: 'barber_simple', chars: [{ ...MATHEUS, x: 370, y: 1430, expr: 'happy', pose: 'wave', badge: 'R$ 35' }, { ...ANTONIO, x: 710, y: 1430, expr: 'stars' }], hearts: true } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Trinta minutos depois, uma van de televisão e patrocinadores pararam na rua.',
        subs: [
          { share: 1.0, text: '30 minutos depois: van de TV!', sfx: 'whoosh', visual: { bg: 'street', bgOpts: { awningTitle: 'SETOR MARISTA', awningColor: '#111827' }, cars: [{ fromX: -200, toX: 540, y: 1580, scale: 1.4, style: 'suv' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Kauan correu pra porta arrumando o cabelo, achando que ia ganhar o prêmio de melhor barbearia da cidade.',
        subs: [
          { share: 1.0, text: 'Kauan achou que ia ganhar!', sfx: 'pop', visual: { bg: 'barber_vip', chars: [{ ...KAUAN, x: 540, y: 1430, scale: 1.25, expr: 'stars', pose: 'wave', badge: 'É MEU!' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'A van passou direto na frente da vitrine dele... e parou na barbearia de trinta e cinco reais da esquina.',
        subs: [
          { share: 0.50, text: 'A van passou DIRETO!', sfx: 'slam', visual: { bg: 'barber_vip', cam: 'shake', chars: [{ ...KAUAN, x: 540, y: 1440, scale: 1.32, expr: 'sweat', pose: 'hands_up' }] } },
          { share: 0.50, text: 'Parou na barbearia de R$ 35!', sfx: 'chime', visual: { bg: 'barber_simple', chars: [{ ...MATHEUS, x: 540, y: 1430, scale: 1.25, expr: 'shock' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Quem desceu com o microfone e o cheque gigante de duzentos e cinquenta mil reais? Seu Antônio — o avaliador secreto do programa.',
        subs: [
          { share: 0.50, text: 'Era o avaliador secreto da TV!', sfx: 'chime', visual: { bg: 'sunburst:blue:stars', roleTag: 'AVALIADOR TV', chars: [{ ...ANTONIO, x: 540, y: 1440, scale: 1.3, expr: 'happy', pose: 'wave', badge: 'JURADO TV' }] } },
          { share: 0.50, text: 'Cheque de R$ 250 mil!', sfx: 'tada', visual: { bg: 'sunburst:green:money', checkProp: { amount: 'R$ 250.000', recipient: 'BARBEARIA MATHEUS' } } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.02, padAfter: 0.16,
        text: 'Excelência não tá no preço da cadeira. Tá em como você trata quem entra.',
        subs: [
          { share: 1.0, text: '“Tá em como você trata!”', sfx: 'ding', visual: { bg: 'barber_simple', chars: [{ ...ANTONIO, x: 370, y: 1430, expr: 'happy', talking: true }, { ...MATHEUS, x: 710, y: 1430, expr: 'stars', pose: 'wave' }], confetti: true } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.08, padAfter: 0.45,
        text: 'Matheus reformou tudo e tem fila de três meses. Kauan ficou olhando da vitrine vazia.',
        subs: [
          { share: 0.52, text: 'Matheus com fila de 3 meses!', sfx: 'tada', visual: { bg: 'street', bgOpts: { awningTitle: 'BARBEARIA MATHEUS', awningColor: '#1D4ED8' }, chars: [{ ...MATHEUS, x: 280, y: 1510, scale: 1.08, expr: 'happy', pose: 'wave', badge: 'R$ 250 MIL' }], confetti: true } },
          { share: 0.48, text: 'Kauan na vitrine vazia.', sfx: 'stamp', visual: { bg: 'barber_vip', chars: [{ ...KAUAN, x: 540, y: 1440, scale: 1.25, expr: 'sad', pose: 'sad_slump' }], stamp: { text: 'VITRINE VAZIA', y: 740 } } }
        ]
      }
    ]
  },

  // ==========================================================================
  // VÍDEO 10 — O RETROVISOR DE R$ 12 MIL (SALVADOR, 2026)
  // ==========================================================================
  {
    id: 'video_10_retrovisor_12mil',
    title: 'O Retrovisor de R$ 12 Mil (Salvador, 2026)',
    pianoStartBlock: 4,
    segments: [
      {
        block: 1, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Um motorista de carro importado exigiu doze mil reais no Pix de um motoboy por um retrovisor.',
        subs: [
          { share: 0.55, text: 'Exigiu R$ 12 mil no Pix!', sfx: 'whoosh', visual: { bg: 'avenue', heroTitle: ['RETROVISOR', 'DE R$ 12 MIL', 'GOLPE'], chars: [{ ...EDUARDO, x: 370, y: 1430, expr: 'angry', pose: 'point' }, { ...RAFAEL, x: 720, y: 1430, expr: 'neutral' }] } },
          { share: 0.45, text: 'Por um simples retrovisor.', sfx: 'slam', visual: { bg: 'sunburst:red', phone: { header: 'PIX EXIGIDO', big: 'R$ 12.000', accent: '#DC2626', sub: 'AGORA OU POLÍCIA!' } } }
        ]
      },
      {
        block: 1, speaker: 'narrator', rate: 1.10, padAfter: 0.22,
        text: 'Cinco minutos depois, implorou de joelhos pra ele apagar o vídeo.',
        subs: [
          { share: 1.0, text: 'Implorou pra apagar o vídeo!', sfx: 'ding', visual: { bg: 'avenue', siren: true, chars: [{ ...EDUARDO, x: 540, y: 1450, scale: 1.28, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'FILMADO EM 4K', y: 720 } } }
        ]
      },
      {
        block: 2, speaker: 'narrator', rate: 1.12, padAfter: 0.14,
        text: 'Dois mil e vinte e seis. Avenida Paralela, Salvador. Seis e vinte da tarde.',
        subs: [
          { share: 0.58, text: '2026. Av. Paralela, Salvador.', sfx: 'pop', visual: { bg: 'street', streetSign: ['AV. PARALELA', 'SALVADOR • BA • 2026', '#EA580C', '#FFFFFF', 640] } },
          { share: 0.42, text: '18h20 da tarde.', sfx: 'ding', visual: { bg: 'avenue', clock: '18:20' } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.12,
        text: 'No trânsito parado, a mochila térmica do motoboy Rafael encostou de leve no espelho de um SUV importado. Sem um único arranhão.',
        subs: [
          { share: 0.52, text: 'Encostou de leve no espelho.', sfx: 'pop', visual: { bg: 'avenue', cars: [{ x: 350, y: 1440, scale: 1.35, style: 'suv' }], chars: [{ ...RAFAEL, x: 740, y: 1440, expr: 'neutral', badge: 'SEM ARRANHÃO' }] } },
          { share: 0.48, text: 'Nenhum único arranhão.', sfx: 'ding', visual: { bg: 'avenue', chars: [{ ...RAFAEL, x: 540, y: 1430, scale: 1.22, expr: 'neutral', badge: 'MOTOBOY' }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'O motorista, Eduardo, desceu gritando. Arrancou a chave da moto do Rafael e botou o dedo na cara dele.',
        subs: [
          { share: 1.0, text: 'Desceu gritando e pegou a chave!', sfx: 'slam', visual: { bg: 'avenue', roleTag: 'MOTORISTA SUV', chars: [{ ...EDUARDO, x: 360, y: 1430, expr: 'angry', pose: 'point' }, { ...RAFAEL, x: 730, y: 1430, expr: 'shock' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.06, padAfter: 0.12,
        text: 'Quebrou o sensor! É doze mil reais no Pix agora ou eu chamo a polícia e levo sua moto pro pátio!',
        subs: [
          { share: 1.0, text: '“É R$ 12 mil no Pix AGORA!”', sfx: 'slam', visual: { bg: 'sunburst:red', cam: 'shake', roleTag: 'MOTORISTA SUV', chars: [{ ...EDUARDO, x: 540, y: 1440, scale: 1.35, expr: 'angry', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.12, padAfter: 0.10,
        text: 'Rafael tentou mostrar que o espelho tava intacto. Mas Eduardo empurrou o ombro dele na frente da avenida inteira.',
        subs: [
          { share: 1.0, text: 'Empurrou o motoboy na avenida!', sfx: 'slam', visual: { bg: 'avenue', cam: 'shake', chars: [{ ...EDUARDO, x: 360, y: 1430, expr: 'angry', pose: 'point' }, { ...RAFAEL, x: 730, y: 1430, expr: 'sad' }] } }
        ]
      },
      {
        block: 3, speaker: 'boss', rate: 1.08, padAfter: 0.12,
        text: 'Gente como você não tem nem onde cair morto. Faz o Pix logo!',
        subs: [
          { share: 1.0, text: '“Faz o Pix logo!”', sfx: 'whoosh', visual: { bg: 'sunburst:red', roleTag: 'MOTORISTA SUV', chars: [{ ...EDUARDO, x: 540, y: 1440, scale: 1.32, expr: 'smug', pose: 'point', talking: true }] } }
        ]
      },
      {
        block: 3, speaker: 'narrator', rate: 1.06, padAfter: 0.85, // DRAMATIC PAUSE BEFORE TWIST!
        text: 'Rafael respirou fundo. Não levantou a voz. Só apontou pra luz vermelha piscando no próprio capacete.',
        subs: [
          { share: 1.0, text: 'Apontou pra câmera no capacete.', sfx: 'chime', visual: { bg: 'avenue', cam: 'zoomIn', chars: [{ ...RAFAEL, x: 540, y: 1430, scale: 1.28, expr: 'smug', pose: 'point', badge: 'REC ● 4K' }] } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'A câmera quatro K do capacete estava gravando ao vivo desde o início da entrega.',
        subs: [
          { share: 1.0, text: 'Gravando em 4K ao vivo!', sfx: 'ding', visual: { bg: 'sunburst:blue:stars', phone: { header: 'LIVE AO VIVO', big: 'REC ● 4K', accent: '#EF4444', sub: 'TUDO REGISTRADO' } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.14,
        text: 'Quando Rafael deu zoom na gravação, todo mundo viu a verdade: o retrovisor já estava colado com fita isolante preta antes da encostada. Era o golpe do retrovisor.',
        subs: [
          { share: 0.56, text: 'Já estava colado com fita preta!', sfx: 'slam', visual: { bg: 'flashback', camMirrorProp: true } },
          { share: 0.44, text: 'Era o GOLPE do retrovisor!', sfx: 'stamp', visual: { bg: 'avenue', chars: [{ ...EDUARDO, x: 540, y: 1440, scale: 1.28, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'GOLPE DESMASCARADO', y: 720 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.06, padAfter: 0.12,
        text: 'E o pior pro Eduardo não foi nem o vídeo. O carro preto parado logo atrás deles acendeu o giroflex escondido no para-brisa.',
        subs: [
          { share: 1.0, text: 'O carro atrás acendeu o giroflex!', sfx: 'whoosh', visual: { bg: 'avenue', siren: true, cars: [{ fromX: -180, toX: 540, y: 1520, scale: 1.45, style: 'suv' }] } }
        ]
      },
      {
        block: 4, speaker: 'elder', rate: 1.04, padAfter: 0.14,
        text: 'Polícia Civil. A gente filmou tudo daqui. O senhor está preso por extorsão.',
        subs: [
          { share: 1.0, text: '“Preso por extorsão!”', sfx: 'stamp', visual: { bg: 'avenue', siren: true, roleTag: 'POLÍCIA CIVIL', chars: [{ ...POLICIAL, x: 370, y: 1430, expr: 'angry', pose: 'point', talking: true, badge: 'POLÍCIA' }, { ...EDUARDO, x: 720, y: 1430, expr: 'sweat', pose: 'hands_up' }], stamp: { text: 'PRESO EM FLAGRANTE', y: 690 } } }
        ]
      },
      {
        block: 4, speaker: 'narrator', rate: 1.08, padAfter: 0.45,
        text: 'Eduardo devolveu a chave tremendo e saiu algemado. A gravação bateu dois milhões de visualizações — e no dia seguinte Rafael pagou a moto zero à vista.',
        subs: [
          { share: 0.48, text: 'Eduardo saiu algemado!', sfx: 'slam', visual: { bg: 'avenue', siren: true, chars: [{ ...EDUARDO, x: 540, y: 1440, scale: 1.25, expr: 'sad', pose: 'sad_slump', badge: 'EXTORSÃO' }] } },
          { share: 0.52, text: '2M de views e moto ZERO!', sfx: 'tada', visual: { bg: 'sunburst:green:money', chars: [{ ...RAFAEL, x: 540, y: 1440, scale: 1.28, expr: 'happy', pose: 'wave', badge: 'MOTO ZERO ✓' }], confetti: true } }
        ]
      }
    ]
  }
];
