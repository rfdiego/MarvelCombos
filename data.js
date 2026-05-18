// ─── Base de dados dos personagens ───────────────────────────────────────────
// Imagens: usamos arte oficial disponível publicamente via Fandom/Wiki CDN.
// Substitua src por caminhos locais se preferir assets próprios.

const CHARACTERS = [
  // ──────────── MARVEL ────────────
  {
    id: "spider-man",
    name: "Spider-Man",
    origin: "Marvel",
    color: "#e63946",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/spiderman-mvc2-stance.gif",
    description: "Peter Parker, o Amigão da Vizinhança. Velocidade extrema e pressão ofensiva.",
    moves: {
      normal: [
        { name: "Teia Direta",        input: "LP",           damage: "S",  notes: "Hit rápido para pressão" },
        { name: "Chute Baixo",        input: "LK",           damage: "S",  notes: "Bom para combos" },
        { name: "Soco Médio",         input: "MP",           damage: "M",  notes: "Bom poke" },
        { name: "Roundhouse",         input: "HK",           damage: "H",  notes: "Knockdown no chão" },
        { name: "Uppercut",           input: "↓↑ + HP",      damage: "H",  notes: "Anti-air" },
        { name: "Slide Baixo",        input: "↙ + LK",       damage: "S",  notes: "Trip" },
        { name: "Soco no Salto",      input: "j.HP",         damage: "M",  notes: "Cross-up" },
      ],
      combo: [
        {
          name: "Combo Básico BnB",
          sequence: ["LP", "LP", "MP", "HP", "↓↘→ + LP (Web Ball)"],
          notes: "Bread-and-butter. Termine com Web Ball para continuar pressão.",
        },
        {
          name: "Launcher Combo",
          sequence: ["LP", "MP", "HP", "↑ + HP (Launcher)", "Air Combo"],
          notes: "Inicia combo aéreo.",
        },
        {
          name: "Web Throw Setup",
          sequence: ["LP", "LK", "↓↘→ + HP (Web Throw)"],
          notes: "Grab depois de confusão baixo/médio.",
        },
        {
          name: "Corner Loop",
          sequence: ["j.HP", "LP", "LP", "MP", "HP", "→↓↘ + HP", "Super Jump Air Combo"],
          notes: "Funciona bem no canto.",
        },
      ],
      air: [
        {
          name: "Air Combo Básico",
          sequence: ["j.LP", "j.MP", "j.HP", "j.HK"],
          notes: "Sequência padrão após launcher.",
        },
        {
          name: "Web Swing Air",
          sequence: ["j.LP", "j.MP", "→↓↘ + LP (Web Swing)", "j.HP"],
          notes: "Mantém oponente suspenso.",
        },
        {
          name: "Maximum Spider Setup",
          sequence: ["j.LP", "j.MP", "j.HP", "↓↘→ + PP (Maximum Spider)"],
          notes: "Termina com Hyper. Alto dano.",
        },
      ],
    },
  },

  {
    id: "wolverine",
    name: "Wolverine",
    origin: "Marvel",
    color: "#f4a261",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/wolverine-mvc2-stance.gif",
    description: "Logan — garras adamantium, regeneração e agressão sem limites.",
    moves: {
      normal: [
        { name: "Garra Rápida",   input: "LP",         damage: "S", notes: "Muito rápido, +2 on block" },
        { name: "Garra Alta",     input: "MP",         damage: "M", notes: "Ótimo anti-air" },
        { name: "Garra Cruzada",  input: "HP",         damage: "H", notes: "Bom poke longo" },
        { name: "Chute Rápido",   input: "LK",         damage: "S", notes: "Low, combável" },
        { name: "Slide",          input: "↙ + LK",     damage: "S", notes: "Trip hit" },
        { name: "Berserker Dash", input: "→ + HP",     damage: "H", notes: "Overhead" },
        { name: "Dive Kick",      input: "j. ↓ + LK",  damage: "S", notes: "Safeish cross-up" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LK", "LP", "MP", "HP", "↓↘→ + LP (Drill Claw)"],
          notes: "Fácil e eficiente.",
        },
        {
          name: "Launcher Completo",
          sequence: ["LP", "MP", "HP", "↑ + HP", "Air Combo"],
          notes: "Setup para air combo.",
        },
        {
          name: "Berserker Loop",
          sequence: ["LP", "LP", "→ + HP (Berserker Slash)", "LP", "LP", "→ + HP"],
          notes: "Loop de pressão no canto.",
        },
        {
          name: "Drill Claw OTG",
          sequence: ["j.HP", "LP", "MP", "HP", "↓↘→ + HP (Tornado Claw)", "OTG ↓↘→ + LP"],
          notes: "Off-the-ground após knockdown.",
        },
      ],
      air: [
        {
          name: "Air BnB",
          sequence: ["j.LP", "j.LP", "j.MP", "j.HP"],
          notes: "Sequência segura após launcher.",
        },
        {
          name: "Berserker Barrage X",
          sequence: ["j.LP", "j.MP", "↓↘→ + PP (Berserker Barrage X)"],
          notes: "Hyper de dano em combo aéreo.",
        },
        {
          name: "Air Drill Claw",
          sequence: ["j.LP", "j.MP", "j.HP", "↓↘→ + LP (Drill Claw)"],
          notes: "Mantém pressão ao pousar.",
        },
      ],
    },
  },

  {
    id: "magneto",
    name: "Magneto",
    origin: "Marvel",
    color: "#9b2226",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/magneto-mvc2-stance.gif",
    description: "Mestre do magnetismo. Velocidade de movimento e pressão de canto brutais.",
    moves: {
      normal: [
        { name: "Eletroímã Rápido", input: "LP",           damage: "S", notes: "Fastest normal" },
        { name: "Poke Médio",       input: "MP",           damage: "M", notes: "Bom range" },
        { name: "Chute Forte",      input: "HK",           damage: "H", notes: "Knockdown" },
        { name: "Teleport",         input: "↓↘→ + KK",     damage: "—", notes: "Reposicionamento" },
        { name: "Disruptor",        input: "↓↘→ + LP",     damage: "M", notes: "Projétil baixo" },
        { name: "Electromagnetic Disruptor", input: "↓↙← + LP", damage: "M", notes: "Projétil" },
        { name: "Tri-Jump",         input: "↑ depois ↓ + j.LP", damage: "S", notes: "Overhead pressure" },
      ],
      combo: [
        {
          name: "Infinite Clássico (ROM)",
          sequence: ["s.LP", "s.LK", "↑ + HP (Launcher)", "j.LP", "j.LK", "airdash ↓→", "j.LP", "j.LK", "(repete)"],
          notes: "ROM Infinite — loop de pressão.",
        },
        {
          name: "BnB Simples",
          sequence: ["LP", "MP", "HP", "↑ + HP", "Air Combo", "Magnetic Shockwave"],
          notes: "Fácil e confiável.",
        },
        {
          name: "Tri-Jump Mix",
          sequence: ["Tri-Jump j.LP", "c.LP", "c.LK", "↑ + HP", "Air Combo"],
          notes: "Abre defesas.",
        },
      ],
      air: [
        {
          name: "Air Dash Pressure",
          sequence: ["j.LP", "j.LP", "airdash →", "j.LP", "j.MP", "j.HP"],
          notes: "Usa air dash para manter combo.",
        },
        {
          name: "Magnetic Shockwave Finish",
          sequence: ["j.LP", "j.MP", "j.HP", "↓↘→↓↘→ + PP (Magnetic Shockwave)"],
          notes: "Finaliza com Hyper.",
        },
      ],
    },
  },

  {
    id: "storm",
    name: "Storm",
    origin: "Marvel",
    color: "#0077b6",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/storm-mvc2-stance.gif",
    description: "Ororo Munroe controla o clima. Mobilidade no ar e Hailstorm devastador.",
    moves: {
      normal: [
        { name: "Lightning Attack", input: "LP",         damage: "S", notes: "Rápido" },
        { name: "Wind Slice",       input: "MP",         damage: "M", notes: "Bom poke aéreo" },
        { name: "Fierce Kick",      input: "HK",         damage: "H", notes: "Knockdown" },
        { name: "Whirlwind",        input: "↓↘→ + LP",   damage: "M", notes: "Projétil ascendente" },
        { name: "Typhoon",          input: "↓↙← + LP",   damage: "H", notes: "Projétil de arco" },
        { name: "Lightning Sphere", input: "↓↘→ + HP",   damage: "H", notes: "Esfera de relâmpago" },
      ],
      combo: [
        {
          name: "BnB Launcher",
          sequence: ["LP", "MP", "HP", "↑ + HK", "Air Combo", "Hailstorm"],
          notes: "Padrão de alto dano.",
        },
        {
          name: "Low Mix",
          sequence: ["c.LK", "c.LP", "c.MP", "↑ + HK", "Air Combo"],
          notes: "Abre com low.",
        },
        {
          name: "Hailstorm DHC",
          sequence: ["Air Combo", "↓↘→↓↘→ + PP (Hailstorm)", "DHC →"],
          notes: "Damage + DHC para parceiro.",
        },
      ],
      air: [
        {
          name: "Air BnB",
          sequence: ["j.LP", "j.MP", "j.HP", "j.HK"],
          notes: "Sequência padrão no ar.",
        },
        {
          name: "Lightning Finish",
          sequence: ["j.LP", "j.MP", "↓↘→ + HP (Lightning Storm)"],
          notes: "Hyper no ar para máximo dano.",
        },
        {
          name: "Typhoon Loop",
          sequence: ["j.LP", "j.MP", "↓↙← + LP", "j.HP"],
          notes: "Mantém oponente no ar.",
        },
      ],
    },
  },

  // ──────────── CAPCOM ────────────
  {
    id: "ryu",
    name: "Ryu",
    origin: "Capcom",
    color: "#2d6a4f",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/ryu-mvc2-stance.gif",
    description: "O lutador errante. Equilíbrio perfeito entre pressão, zona e punish.",
    moves: {
      normal: [
        { name: "Jab",            input: "LP",          damage: "S", notes: "Mais rápido normal" },
        { name: "Short",          input: "LK",          damage: "S", notes: "Bom low" },
        { name: "Strong",         input: "MP",          damage: "M", notes: "Bom poke" },
        { name: "Forward Kick",   input: "MK",          damage: "M", notes: "Overhead em walk" },
        { name: "Fierce",         input: "HP",          damage: "H", notes: "Longo alcance" },
        { name: "Roundhouse",     input: "HK",          damage: "H", notes: "Sweep knockdown" },
        { name: "Shoryuken",      input: "→↓↘ + HP",    damage: "H", notes: "Invencível anti-air" },
        { name: "Hadouken",       input: "↓↘→ + LP/MP/HP", damage: "M", notes: "Projétil de controle" },
        { name: "Tatsumaki",      input: "↓↙← + LK/MK/HK", damage: "M", notes: "Spin kick" },
      ],
      combo: [
        {
          name: "BnB Clássico",
          sequence: ["LP", "LP", "↓↘→ + LP (Hadouken)"],
          notes: "Simples e seguro.",
        },
        {
          name: "Launcher Combo",
          sequence: ["LP", "MP", "HP", "↑ + HP", "Air Combo", "Shinku Hadouken"],
          notes: "Alto dano com Hyper no final.",
        },
        {
          name: "Cross-Up Combo",
          sequence: ["j.MK (cross-up)", "LP", "LP", "MP", "→↓↘ + HP (Shoryuken)"],
          notes: "Inicia com cross-up.",
        },
        {
          name: "Anti-Air Punish",
          sequence: ["→↓↘ + HP (Shoryuken)", "→↓↘ + HP (FADC)", "LP", "HP"],
          notes: "Punish em tentativa aérea.",
        },
      ],
      air: [
        {
          name: "Air BnB",
          sequence: ["j.LP", "j.MP", "j.HP"],
          notes: "Padrão.",
        },
        {
          name: "Shinku Hadouken",
          sequence: ["j.LP", "j.MP", "↓↘→↓↘→ + PP (Shinku Hadouken)"],
          notes: "Hyper no ar.",
        },
        {
          name: "Air Tatsu Close",
          sequence: ["j.LP", "j.MP", "↓↙← + HK (Air Tatsu)"],
          notes: "Reposiciona ao pousar.",
        },
      ],
    },
  },

  {
    id: "chun-li",
    name: "Chun-Li",
    origin: "Capcom",
    color: "#4895ef",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/chunli-mvc2-stance.gif",
    description: "A Mulher mais Forte do Mundo. Velocidade e Kikosho incomparáveis.",
    moves: {
      normal: [
        { name: "Jab",              input: "LP",             damage: "S", notes: "Rápido, ótimo em pressão" },
        { name: "Hyakuretsu Kyaku", input: "K rapidamente",  damage: "M", notes: "Lightning Kicks" },
        { name: "Spinning Bird Kick", input: "↑ + KK (ar)",  damage: "M", notes: "Anti-air e cross-up" },
        { name: "Kikoken",          input: "↓↘→ + LP",       damage: "M", notes: "Projétil lento" },
        { name: "Overhead Kick",    input: "→ + MK",         damage: "M", notes: "Overhead" },
        { name: "Low Strong",       input: "↙ + MP",         damage: "M", notes: "Poke baixo" },
        { name: "Roundhouse",       input: "HK",             damage: "H", notes: "Knockdown" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LP", "LP", "MP", "HK (Lightning Kicks cancel)"],
          notes: "Bread-and-butter.",
        },
        {
          name: "Kikosho Punish",
          sequence: ["LP", "MP", "HP", "↓↘→↓↘→ + PP (Kikosho)"],
          notes: "Punish de HP com Super.",
        },
        {
          name: "Launcher Combo",
          sequence: ["LP", "MP", "HP", "↑ + HP", "Air Combo", "Kikosho"],
          notes: "Alto dano.",
        },
        {
          name: "Cross-Up Legs",
          sequence: ["j.MK", "c.LP", "c.LP", "c.MP", "Lightning Kicks"],
          notes: "Pressão ofensiva.",
        },
      ],
      air: [
        {
          name: "Air BnB",
          sequence: ["j.LP", "j.MP", "j.HK"],
          notes: "Padrão.",
        },
        {
          name: "Spinning Bird Air",
          sequence: ["j.LP", "↑ + KK (Spinning Bird Kick)"],
          notes: "Reposiciona e acerta.",
        },
        {
          name: "Kikosho Air Finish",
          sequence: ["j.LP", "j.MP", "j.HP", "↓↘→↓↘→ + PP"],
          notes: "Hyper para fechar combo.",
        },
      ],
    },
  },

  {
    id: "strider",
    name: "Strider Hiryu",
    origin: "Capcom",
    color: "#7209b7",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/strider-mvc2-stance.gif",
    description: "O Strider Classe A. Velocidade e Mix-up com Ouroboros infinito.",
    moves: {
      normal: [
        { name: "Slash Rápido",   input: "LP",         damage: "S", notes: "Muito rápido" },
        { name: "Slash Médio",    input: "MP",         damage: "M", notes: "Bom alcance" },
        { name: "Slash Forte",    input: "HP",         damage: "H", notes: "Knockdown" },
        { name: "Gram A",         input: "↓↘→ + LP",   damage: "M", notes: "Cypher slash projétil" },
        { name: "Gram B",         input: "↓↘→ + MP",   damage: "M", notes: "Slash diagonal cima" },
        { name: "Gram C",         input: "↓↘→ + HP",   damage: "H", notes: "Slash diagonal baixo" },
        { name: "Wall Cling",     input: "→ na parede", damage: "—", notes: "Gruda na parede" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LP", "MP", "HP", "↓↘→ + LP (Gram A)"],
          notes: "Simples e eficiente.",
        },
        {
          name: "Launcher Setup",
          sequence: ["LP", "MP", "HP", "↑ + HP", "Air Combo", "Ouroboros"],
          notes: "Ativa Ouroboros no ar.",
        },
        {
          name: "Ouroboros Loop",
          sequence: ["Ativa Ouroboros", "LP", "MP", "HP", "(repete enquanto ativo)"],
          notes: "Infinite dentro do Ouroboros.",
        },
        {
          name: "Mix-Up High/Low",
          sequence: ["Gram C (overhead)", "c.LP", "LP", "MP", "HP"],
          notes: "Mistura alto e baixo.",
        },
      ],
      air: [
        {
          name: "Air BnB",
          sequence: ["j.LP", "j.MP", "j.HP"],
          notes: "Padrão.",
        },
        {
          name: "Gram B Air",
          sequence: ["j.LP", "↓↘→ + MP (Gram B)", "j.HP"],
          notes: "Mantém no ar.",
        },
        {
          name: "Ouroboros Air Infinite",
          sequence: ["j.LP", "j.MP", "j.HP", "↓↘→↓↘→ + PP (Ouroboros)", "(loop LP MP HP)"],
          notes: "Infinite clássico do Strider.",
        },
      ],
    },
  },

  {
    id: "captain-commando",
    name: "Captain Commando",
    origin: "Capcom",
    color: "#f77f00",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/captaincommando-mvc2-stance.gif",
    description: "Líder do Commando Team. Combos de médio alcance e Hyper poderosos.",
    moves: {
      normal: [
        { name: "Jab",             input: "LP",           damage: "S", notes: "Rápido" },
        { name: "Strong",          input: "MP",           damage: "M", notes: "Bom poke" },
        { name: "Fierce",          input: "HP",           damage: "H", notes: "Knockdown" },
        { name: "Captain Fire",    input: "↓↘→ + LP",     damage: "M", notes: "Chama projétil" },
        { name: "Captain Corridor",input: "↓↙← + LP",     damage: "M", notes: "Slash de baixo" },
        { name: "Body Slam",       input: "→ + HP",       damage: "H", notes: "Overhead" },
      ],
      combo: [
        {
          name: "BnB Clássico",
          sequence: ["LP", "MP", "HP", "↓↘→ + LP (Captain Fire)"],
          notes: "Principal combo.",
        },
        {
          name: "Launcher Completo",
          sequence: ["LP", "MP", "HP", "↑ + HP", "Air Combo", "Captain Sword"],
          notes: "Encerra com Hyper.",
        },
        {
          name: "Mix-Up Overhead",
          sequence: ["→ + HP (Body Slam)", "LP", "MP", "HP"],
          notes: "Overhead confirm.",
        },
      ],
      air: [
        {
          name: "Air BnB",
          sequence: ["j.LP", "j.MP", "j.HP"],
          notes: "Padrão.",
        },
        {
          name: "Captain Sword Air",
          sequence: ["j.LP", "j.MP", "↓↘→↓↘→ + PP (Captain Sword)"],
          notes: "Hyper no ar, alto dano.",
        },
      ],
    },
  },
];
