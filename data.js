// ─── Base de dados — Marvel vs Capcom: Clash of Super Heroes (1998) ──────────
// Magic series no ar: LP → LK → MP → MK → HP → HK (ordem obrigatória, pode pular)
// Launcher universal: ↑ + HP  |  Hiper Combos: ↓↘→↓↘→ + PP ou KK (salvo exceções)

const CHARACTERS = [
  // ──────────── MARVEL ────────────
  {
    id: "spider-man",
    name: "Spider-Man",
    origin: "Marvel",
    color: "#e63946",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/spiderman-mvc2-stance.gif",
    description: "Peter Parker, o Amigão da Vizinhança. Mobilidade extrema, teias e Maximum Spider.",
    moves: {
      normal: [
        { name: "Jab",          input: "LP",         damage: "S", notes: "Normal mais rápido" },
        { name: "Short",        input: "LK",         damage: "S", notes: "Low, bom para iniciar" },
        { name: "Strong",       input: "MP",         damage: "M", notes: "Poke médio" },
        { name: "Fierce",       input: "HP",         damage: "H", notes: "Knockdown no chão" },
        { name: "Spider Sting", input: "↓↙← + HP",   damage: "H", notes: "Anti-air uppercut com teia" },
        { name: "Web Ball",     input: "↓↘→ + LP",   damage: "M", notes: "Projétil de teia lento" },
        { name: "Web Throw",    input: "↓↘→ + HP",   damage: "H", notes: "Grab de teia (melhor no ar)" },
        { name: "j.Fierce",     input: "j.HP",       damage: "M", notes: "Cross-up aéreo" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LP", "LK", "MP", "HP", "↑ + HP (Launcher)"],
          notes: "Magic series no chão terminando em launcher.",
        },
        {
          name: "Web Ball Confirm",
          sequence: ["LP", "MP", "↓↘→ + LP (Web Ball)"],
          notes: "Confirma em projétil para manter distância.",
        },
        {
          name: "Launcher + Maximum Spider",
          sequence: ["LP", "MP", "HP", "↑ + HP (Launcher)", "Air Combo", "↓↘→↓↘→ + PP (Maximum Spider)"],
          notes: "Encerra o air combo com Hyper Combo Lv1.",
        },
        {
          name: "Spider Sting Anti-Air",
          sequence: ["↓↙← + HP (Spider Sting)", "LP", "MP", "↑ + HP (Launcher)", "Air Combo"],
          notes: "Anti-air confirm para air combo.",
        },
      ],
      air: [
        {
          name: "Air Combo Padrão",
          sequence: ["j.LP", "j.LK", "j.HP", "j.HK"],
          notes: "Magic series no ar — LP→LK→HP→HK.",
        },
        {
          name: "Air Combo Completo",
          sequence: ["j.LP", "j.LK", "j.MP", "j.MK", "j.HP", "j.HK"],
          notes: "6 hits — magic series completo.",
        },
        {
          name: "Maximum Spider Final",
          sequence: ["j.LP", "j.LK", "j.HP", "↓↘→↓↘→ + PP (Maximum Spider)"],
          notes: "Cancela o air combo com Hyper.",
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
    description: "Logan — garras adamantium e agressão implacável. Tornado Claw é anti-air essencial.",
    moves: {
      normal: [
        { name: "Jab",            input: "LP",         damage: "S", notes: "Muito rápido" },
        { name: "Short",          input: "LK",         damage: "S", notes: "Low, bom starter" },
        { name: "Strong",         input: "MP",         damage: "M", notes: "Poke sólido" },
        { name: "Fierce",         input: "HP",         damage: "H", notes: "Knockdown" },
        { name: "Tornado Claw",   input: "↓↘→ + LP",   damage: "M", notes: "Garra giratória — anti-air" },
        { name: "Berserker Slash",input: "↓↘→ + HP",   damage: "H", notes: "Rush horizontal de garra" },
        { name: "Drill Claw",     input: "↓↘→ + LP (ar)", damage: "M", notes: "Garra mergulhante no ar" },
        { name: "Berserker Barrage", input: "↓↙← + LP", damage: "M", notes: "Múltiplos slashes de garra" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LP", "LK", "MP", "HP", "↑ + HP (Launcher)"],
          notes: "Magic series no chão → launcher.",
        },
        {
          name: "Berserker Slash Confirm",
          sequence: ["LP", "LP", "↓↘→ + HP (Berserker Slash)"],
          notes: "Jab jab confirm em rush.",
        },
        {
          name: "Tornado Claw Anti-Air",
          sequence: ["↓↘→ + LP (Tornado Claw)", "LP", "MP", "↑ + HP (Launcher)", "Air Combo"],
          notes: "Anti-air com Tornado Claw confirmando em combo.",
        },
        {
          name: "Berserker Barrage X Finish",
          sequence: ["LP", "MP", "HP", "↑ + HP (Launcher)", "Air Combo", "↓↘→↓↘→ + PP (Berserker Barrage X)"],
          notes: "Hyper Combo Lv1 no final do air combo.",
        },
      ],
      air: [
        {
          name: "Air Combo Padrão",
          sequence: ["j.LP", "j.LK", "j.HP", "j.HK"],
          notes: "Magic series padrão no ar.",
        },
        {
          name: "Air Combo Completo",
          sequence: ["j.LP", "j.LK", "j.MP", "j.MK", "j.HP", "j.HK"],
          notes: "6 hits completos.",
        },
        {
          name: "Berserker Barrage X Air",
          sequence: ["j.LP", "j.LK", "j.HP", "↓↘→↓↘→ + PP (Berserker Barrage X)"],
          notes: "Cancela air combo com Hyper.",
        },
      ],
    },
  },

  {
    id: "captain-america",
    name: "Captain America",
    origin: "Marvel",
    color: "#1a6db5",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/captainamerica-mvc2-stance.gif",
    description: "Steve Rogers, o Super-Soldado. Escudo ricocheteante e Charging Star imparável.",
    moves: {
      normal: [
        { name: "Jab",             input: "LP",          damage: "S", notes: "Muito rápido" },
        { name: "Short",           input: "LK",          damage: "S", notes: "Low linkável" },
        { name: "Strong",          input: "MP",          damage: "M", notes: "Bom poke" },
        { name: "Fierce",          input: "HP",          damage: "H", notes: "Knockdown" },
        { name: "Shield Slash",    input: "↓↘→ + LP",    damage: "M", notes: "Escudo projétil — ricocheteante" },
        { name: "Charging Star",   input: "↓↘→ + HP",    damage: "H", notes: "Rush com escudo, passa por projéteis" },
        { name: "Somersault Kick", input: "↓↑ + LK",     damage: "M", notes: "Anti-air flip kick" },
        { name: "Cartwheel Kick",  input: "↓↙← + LK",   damage: "M", notes: "Overhead cartwheel" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LP", "LK", "MP", "HP", "↑ + HP (Launcher)"],
          notes: "Magic series → launcher.",
        },
        {
          name: "Shield Slash Confirm",
          sequence: ["LP", "LP", "↓↘→ + LP (Shield Slash)"],
          notes: "Jab jab confirm em projétil.",
        },
        {
          name: "Charging Star Punish",
          sequence: ["LP", "MP", "↓↘→ + HP (Charging Star)"],
          notes: "Rush confirm em punish.",
        },
        {
          name: "Final Justice Finish",
          sequence: ["LP", "MP", "HP", "↑ + HP (Launcher)", "Air Combo", "↓↘→↓↘→ + PP (Final Justice)"],
          notes: "Hyper Combo Lv1 no final.",
        },
      ],
      air: [
        {
          name: "Air Combo Padrão",
          sequence: ["j.LP", "j.LK", "j.HP", "j.HK"],
          notes: "Magic series padrão no ar.",
        },
        {
          name: "Air Combo Completo",
          sequence: ["j.LP", "j.LK", "j.MP", "j.MK", "j.HP", "j.HK"],
          notes: "6 hits.",
        },
        {
          name: "Final Justice Air",
          sequence: ["j.LP", "j.LK", "j.HP", "↓↘→↓↘→ + PP (Final Justice)"],
          notes: "Hyper no final do air combo.",
        },
      ],
    },
  },

  {
    id: "war-machine",
    name: "War Machine",
    origin: "Marvel",
    color: "#7f8c8d",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/warmachine-mvc2-stance.gif",
    description: "James Rhodes na armadura de combate. Proton Cannon é um dos Hypers mais devastadores do jogo.",
    moves: {
      normal: [
        { name: "Jab",           input: "LP",          damage: "S", notes: "Rápido" },
        { name: "Short",         input: "LK",          damage: "S", notes: "Low" },
        { name: "Strong",        input: "MP",          damage: "M", notes: "Bom poke" },
        { name: "Fierce",        input: "HP",          damage: "H", notes: "Knockdown" },
        { name: "Smart Bomb",    input: "↓↘→ + LP",    damage: "M", notes: "Bomba guiada — projétil lento" },
        { name: "Repulsor Blast",input: "↓↘→ + MP",    damage: "M", notes: "Repulsor médio" },
        { name: "War Destroyer", input: "↓↘→ + HP",    damage: "H", notes: "Feixe pesado" },
        { name: "Flight",        input: "↓↙← + PP",    damage: "—", notes: "Ativa modo de voo" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LP", "LK", "MP", "HP", "↑ + HP (Launcher)"],
          notes: "Magic series → launcher.",
        },
        {
          name: "Smart Bomb Confirm",
          sequence: ["LP", "MP", "↓↘→ + LP (Smart Bomb)"],
          notes: "Confirm em bomba guiada.",
        },
        {
          name: "Proton Cannon Punish",
          sequence: ["LP", "MP", "HP", "↓↘→↓↘→ + PP (Proton Cannon)"],
          notes: "Hyper Combo Lv1 de altíssimo dano.",
        },
        {
          name: "Flight Air Extension",
          sequence: ["↓↙← + PP (Flight)", "j.LP", "j.LK", "j.HP", "j.HK", "Proton Cannon"],
          notes: "Usa voo para extender e encerrar com Hyper.",
        },
      ],
      air: [
        {
          name: "Air Combo Padrão",
          sequence: ["j.LP", "j.LK", "j.HP", "j.HK"],
          notes: "Magic series no ar.",
        },
        {
          name: "Air Combo Completo",
          sequence: ["j.LP", "j.LK", "j.MP", "j.MK", "j.HP", "j.HK"],
          notes: "6 hits.",
        },
        {
          name: "Proton Cannon Air",
          sequence: ["j.LP", "j.LK", "j.HP", "↓↘→↓↘→ + PP (Proton Cannon)"],
          notes: "Hyper devastador no ar.",
        },
      ],
    },
  },

  {
    id: "hulk",
    name: "Hulk",
    origin: "Marvel",
    color: "#27ae60",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/hulk-mvc2-stance.gif",
    description: "O mais forte dos mortais. Cada golpe é pesado e Gamma Crush é devastador.",
    moves: {
      normal: [
        { name: "Jab",            input: "LP",          damage: "S", notes: "Rápido para o tamanho" },
        { name: "Short",          input: "LK",          damage: "S", notes: "Low" },
        { name: "Strong",         input: "MP",          damage: "M", notes: "Poke" },
        { name: "Fierce",         input: "HP",          damage: "H", notes: "Knockdown pesado" },
        { name: "Gamma Wave",     input: "↓↘→ + LP",    damage: "M", notes: "Onda de chão — projétil rasteiro" },
        { name: "Gamma Charge",   input: "↓↘→ + HP",    damage: "H", notes: "Rush em armadura — atravessa projéteis" },
        { name: "Gamma Uppercut", input: "→↓↘ + HP",    damage: "H", notes: "Uppercut anti-air" },
        { name: "Foot Stomp",     input: "↓ + HK (ar)", damage: "H", notes: "Stompa do ar para o chão" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LP", "LK", "MP", "HP", "↑ + HP (Launcher)"],
          notes: "Magic series → launcher.",
        },
        {
          name: "Gamma Charge Confirm",
          sequence: ["LP", "MP", "↓↘→ + HP (Gamma Charge)"],
          notes: "Confirm em rush.",
        },
        {
          name: "Gamma Charge Loop (canto)",
          sequence: ["LP", "LP", "↓↘→ + HP (Gamma Charge)", "LP", "LP", "↓↘→ + HP"],
          notes: "Loop de Gamma Charge no canto.",
        },
        {
          name: "Gamma Crush Punish",
          sequence: ["LP", "MP", "HP", "↓↘→↓↘→ + PP (Gamma Crush)"],
          notes: "Hyper Combo Lv1 de dano massivo.",
        },
      ],
      air: [
        {
          name: "Air Combo Padrão",
          sequence: ["j.LP", "j.LK", "j.HP", "j.HK"],
          notes: "Cada hit causa dano considerável.",
        },
        {
          name: "Air Combo Completo",
          sequence: ["j.LP", "j.LK", "j.MP", "j.MK", "j.HP", "j.HK"],
          notes: "6 hits — muito dano total.",
        },
        {
          name: "Gamma Crush Air",
          sequence: ["j.LP", "j.LK", "j.HP", "↓↘→↓↘→ + PP (Gamma Crush)"],
          notes: "Hyper no ar.",
        },
      ],
    },
  },

  {
    id: "gambit",
    name: "Gambit",
    origin: "Marvel",
    color: "#9b59b6",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/gambit-mvc2-stance.gif",
    description: "Remy LeBeau. Cartas cinéticas em três ângulos e cajado de longo alcance.",
    moves: {
      normal: [
        { name: "Jab",              input: "LP",          damage: "S", notes: "Rápido" },
        { name: "Short",            input: "LK",          damage: "S", notes: "Low" },
        { name: "Strong",           input: "MP",          damage: "M", notes: "Poke" },
        { name: "Fierce",           input: "HP",          damage: "H", notes: "Knockdown de cajado" },
        { name: "Kinetic Card LP",  input: "↓↘→ + LP",    damage: "M", notes: "Carta baixa — ângulo rasante" },
        { name: "Kinetic Card MP",  input: "↓↘→ + MP",    damage: "M", notes: "Carta média — ângulo reto" },
        { name: "Kinetic Card HP",  input: "↓↘→ + HP",    damage: "H", notes: "Carta alta — ângulo elevado" },
        { name: "Cajado Strike",    input: "↓↙← + LP",    damage: "M", notes: "Strike de cajado" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LP", "LK", "MP", "HP", "↑ + HP (Launcher)"],
          notes: "Magic series → launcher.",
        },
        {
          name: "Kinetic Card Confirm",
          sequence: ["LP", "MP", "↓↘→ + MP (Kinetic Card MP)"],
          notes: "Confirm em carta média.",
        },
        {
          name: "Kinetic Card Corner Loop",
          sequence: ["↓↘→ + LP (carta baixa)", "LP", "LP", "↓↘→ + LP", "(repete no canto)"],
          notes: "Loop de cartas no canto.",
        },
        {
          name: "Royal Flush Punish",
          sequence: ["LP", "MP", "HP", "↓↘→↓↘→ + PP (Royal Flush)"],
          notes: "Hyper Combo — chuva de cartas.",
        },
      ],
      air: [
        {
          name: "Air Combo Padrão",
          sequence: ["j.LP", "j.LK", "j.HP", "j.HK"],
          notes: "Magic series no ar.",
        },
        {
          name: "Air Combo Completo",
          sequence: ["j.LP", "j.LK", "j.MP", "j.MK", "j.HP", "j.HK"],
          notes: "6 hits.",
        },
        {
          name: "Royal Flush Air",
          sequence: ["j.LP", "j.LK", "j.HP", "↓↘→↓↘→ + PP (Royal Flush)"],
          notes: "Hyper no ar.",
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
    description: "O lutador errante. Hadouken, Shoryuken e Tatsumaki — base sólida para qualquer situação.",
    moves: {
      normal: [
        { name: "Jab",         input: "LP",              damage: "S", notes: "Normal mais rápido" },
        { name: "Short",       input: "LK",              damage: "S", notes: "Low" },
        { name: "Strong",      input: "MP",              damage: "M", notes: "Poke sólido" },
        { name: "Fierce",      input: "HP",              damage: "H", notes: "Knockdown — longo alcance" },
        { name: "Roundhouse",  input: "HK",              damage: "H", notes: "Sweep" },
        { name: "Hadouken",    input: "↓↘→ + LP/MP/HP",  damage: "M", notes: "Projétil — LP lento, HP rápido" },
        { name: "Shoryuken",   input: "→↓↘ + LP/MP/HP",  damage: "H", notes: "Anti-air invencível" },
        { name: "Tatsumaki",   input: "↓↙← + LK/MK/HK", damage: "M", notes: "Spin kick — cruza tela" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LP", "LK", "MP", "HP", "↑ + HP (Launcher)"],
          notes: "Magic series → launcher.",
        },
        {
          name: "Hadouken Confirm",
          sequence: ["LP", "LP", "↓↘→ + LP (Hadouken)"],
          notes: "Jab jab fireball.",
        },
        {
          name: "Shoryuken Anti-Air",
          sequence: ["→↓↘ + HP (Shoryuken)", "LP", "MP", "↑ + HP (Launcher)", "Air Combo"],
          notes: "Anti-air confirm para air combo.",
        },
        {
          name: "Shinkuu Hadouken Punish",
          sequence: ["LP", "MP", "HP", "↓↘→↓↘→ + PP (Shinkuu Hadouken)"],
          notes: "Hyper Combo Lv1 — beam de alto dano.",
        },
      ],
      air: [
        {
          name: "Air Combo Padrão",
          sequence: ["j.LP", "j.LK", "j.HP", "j.HK"],
          notes: "Magic series no ar.",
        },
        {
          name: "Air Combo Completo",
          sequence: ["j.LP", "j.LK", "j.MP", "j.MK", "j.HP", "j.HK"],
          notes: "6 hits.",
        },
        {
          name: "Shinkuu Hadouken Air",
          sequence: ["j.LP", "j.LK", "j.HP", "↓↘→↓↘→ + PP (Shinkuu Hadouken)"],
          notes: "Hyper beam no ar.",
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
    description: "A Mulher mais Forte do Mundo. Lightning Legs e Kikosho imbatíveis.",
    moves: {
      normal: [
        { name: "Jab",                input: "LP",            damage: "S", notes: "Muito rápido" },
        { name: "Short",              input: "LK",            damage: "S", notes: "Low" },
        { name: "Strong",             input: "MP",            damage: "M", notes: "Poke" },
        { name: "Fierce",             input: "HP",            damage: "H", notes: "Knockdown" },
        { name: "Kikoken",            input: "↓↘→ + LP",      damage: "M", notes: "Projétil lento de qi" },
        { name: "Hyakuretsu Kyaku",   input: "K (repetido)",  damage: "M", notes: "Lightning Legs — pressione K rapidamente" },
        { name: "Spinning Bird Kick", input: "↓↑ + LK/HK",   damage: "M", notes: "Anti-air / cross-up" },
        { name: "Tensho Kicks",       input: "→ + MK",        damage: "M", notes: "Overhead de chute" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LP", "LK", "MP", "HP", "↑ + HP (Launcher)"],
          notes: "Magic series → launcher.",
        },
        {
          name: "Lightning Legs Confirm",
          sequence: ["LP", "LP", "MP", "LK (repetido — Lightning Legs)"],
          notes: "Confirma em Lightning Legs.",
        },
        {
          name: "Kikosho Punish",
          sequence: ["LP", "MP", "HP", "↓↘→↓↘→ + PP (Kikosho)"],
          notes: "Hyper Combo Lv1 — esfera de qi.",
        },
        {
          name: "Launcher + Kikosho",
          sequence: ["LP", "MP", "HP", "↑ + HP (Launcher)", "Air Combo", "↓↘→↓↘→ + PP (Kikosho)"],
          notes: "Air combo encerrado com Hyper.",
        },
      ],
      air: [
        {
          name: "Air Combo Padrão",
          sequence: ["j.LP", "j.LK", "j.HP", "j.HK"],
          notes: "Magic series no ar.",
        },
        {
          name: "Air Combo Completo",
          sequence: ["j.LP", "j.LK", "j.MP", "j.MK", "j.HP", "j.HK"],
          notes: "6 hits.",
        },
        {
          name: "Kikosho Air",
          sequence: ["j.LP", "j.LK", "j.HP", "↓↘→↓↘→ + PP (Kikosho)"],
          notes: "Hyper no ar.",
        },
      ],
    },
  },

  {
    id: "morrigan",
    name: "Morrigan",
    origin: "Capcom",
    color: "#27ae60",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/morrigan-mvc2-stance.gif",
    description: "A Rainha dos Súcubos de Darkstalkers. Soul Fist e Darkness Illusion são suas armas.",
    moves: {
      normal: [
        { name: "Jab",            input: "LP",          damage: "S", notes: "Rápido" },
        { name: "Short",          input: "LK",          damage: "S", notes: "Low" },
        { name: "Strong",         input: "MP",          damage: "M", notes: "Poke" },
        { name: "Fierce",         input: "HP",          damage: "H", notes: "Knockdown" },
        { name: "Soul Fist LP",   input: "↓↘→ + LP",    damage: "M", notes: "Projétil de alma — lento, float" },
        { name: "Soul Fist HP",   input: "↓↘→ + HP",    damage: "H", notes: "Projétil de alma — rápido, reto" },
        { name: "Shadow Blade",   input: "→↓↘ + LP",    damage: "M", notes: "Slash ascendente — anti-air" },
        { name: "Shadow Blade HP",input: "→↓↘ + HP",    damage: "H", notes: "Slash ascendente forte" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LP", "LK", "MP", "HP", "↑ + HP (Launcher)"],
          notes: "Magic series → launcher.",
        },
        {
          name: "Soul Fist Confirm",
          sequence: ["LP", "MP", "↓↘→ + LP (Soul Fist)"],
          notes: "Confirm em projétil de alma.",
        },
        {
          name: "Shadow Blade Anti-Air",
          sequence: ["→↓↘ + HP (Shadow Blade)", "LP", "MP", "↑ + HP (Launcher)", "Air Combo"],
          notes: "Anti-air confirm para air combo.",
        },
        {
          name: "Darkness Illusion",
          sequence: ["LP", "LP", "→ + LP", "LK", "HP (Darkness Illusion)"],
          notes: "Hyper Combo Lv1 — clone espelho. Entrada especial de 5 botões.",
        },
      ],
      air: [
        {
          name: "Air Combo Padrão",
          sequence: ["j.LP", "j.LK", "j.HP", "j.HK"],
          notes: "Magic series no ar.",
        },
        {
          name: "Air Combo Completo",
          sequence: ["j.LP", "j.LK", "j.MP", "j.MK", "j.HP", "j.HK"],
          notes: "6 hits.",
        },
        {
          name: "Darkness Illusion Air",
          sequence: ["j.LP", "j.LK", "j.HP", "LP", "LP", "→ + LP", "LK", "HP (Darkness Illusion)"],
          notes: "Hyper ativado em queda — exige timing.",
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
    description: "Strider Classe A. Velocidade, Gram em três ângulos e Ouroboros infinito.",
    moves: {
      normal: [
        { name: "Jab",         input: "LP",          damage: "S", notes: "Muito rápido" },
        { name: "Short",       input: "LK",          damage: "S", notes: "Low" },
        { name: "Strong",      input: "MP",          damage: "M", notes: "Poke" },
        { name: "Fierce",      input: "HP",          damage: "H", notes: "Knockdown" },
        { name: "Gram A",      input: "↓↘→ + LP",    damage: "M", notes: "Slash horizontal reto" },
        { name: "Gram B",      input: "↓↘→ + MP",    damage: "M", notes: "Slash diagonal para cima" },
        { name: "Gram C",      input: "↓↘→ + HP",    damage: "H", notes: "Slash diagonal para baixo — overhead" },
        { name: "Vajra",       input: "↓↙← + LK/HK", damage: "M", notes: "Chute mergulhante aéreo" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LP", "LK", "MP", "HP", "↑ + HP (Launcher)"],
          notes: "Magic series → launcher.",
        },
        {
          name: "Gram A Confirm",
          sequence: ["LP", "MP", "↓↘→ + LP (Gram A)"],
          notes: "Confirm em slash horizontal.",
        },
        {
          name: "Gram C Mix-Up",
          sequence: ["↓↘→ + HP (Gram C overhead)", "LP", "LK", "MP", "↑ + HP (Launcher)"],
          notes: "Abre defesa com overhead e confirma.",
        },
        {
          name: "Ouroboros Infinite",
          sequence: ["LP", "MP", "HP", "↑ + HP (Launcher)", "Air Combo", "↓↘→↓↘→ + PP (Ouroboros)", "LP", "MP", "HP", "(repete)"],
          notes: "Hyper Lv2 — orbs de energia. Loop de dano dentro do Ouroboros.",
        },
      ],
      air: [
        {
          name: "Air Combo Padrão",
          sequence: ["j.LP", "j.LK", "j.HP", "j.HK"],
          notes: "Magic series no ar.",
        },
        {
          name: "Air Combo Completo",
          sequence: ["j.LP", "j.LK", "j.MP", "j.MK", "j.HP", "j.HK"],
          notes: "6 hits.",
        },
        {
          name: "Vajra Dive",
          sequence: ["j.LP", "j.LK", "↓↙← + HK (Vajra)", "j.HP"],
          notes: "Dive kick aéreo para manter pressão.",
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
    description: "Líder do Commando Team. Fogo, Corridor e Captain Storm com seus parceiros.",
    moves: {
      normal: [
        { name: "Jab",              input: "LP",          damage: "S", notes: "Rápido" },
        { name: "Short",            input: "LK",          damage: "S", notes: "Low" },
        { name: "Strong",           input: "MP",          damage: "M", notes: "Poke" },
        { name: "Fierce",           input: "HP",          damage: "H", notes: "Knockdown" },
        { name: "Captain Fire",     input: "↓↘→ + LP",    damage: "M", notes: "Lança-chamas — projétil curto" },
        { name: "Captain Corridor", input: "↓↙← + LP",    damage: "M", notes: "Slash de energia vindo do chão" },
        { name: "Captain Kick",     input: "↓↘→ + LK",    damage: "M", notes: "Chute especial" },
        { name: "Body Slam",        input: "→ + HP",      damage: "H", notes: "Overhead corporal" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LP", "LK", "MP", "HP", "↑ + HP (Launcher)"],
          notes: "Magic series → launcher.",
        },
        {
          name: "Captain Fire Confirm",
          sequence: ["LP", "MP", "↓↘→ + LP (Captain Fire)"],
          notes: "Confirm em lança-chamas.",
        },
        {
          name: "Overhead Confirm",
          sequence: ["→ + HP (Body Slam)", "LP", "LK", "MP", "↑ + HP (Launcher)"],
          notes: "Overhead confirm → launcher.",
        },
        {
          name: "Captain Storm",
          sequence: ["LP", "MP", "HP", "↓↘→↓↘→ + PP (Captain Storm)"],
          notes: "Hyper Combo Lv1 — Ginzu, Baby Head e Mack atacam juntos.",
        },
      ],
      air: [
        {
          name: "Air Combo Padrão",
          sequence: ["j.LP", "j.LK", "j.HP", "j.HK"],
          notes: "Magic series no ar.",
        },
        {
          name: "Air Combo Completo",
          sequence: ["j.LP", "j.LK", "j.MP", "j.MK", "j.HP", "j.HK"],
          notes: "6 hits.",
        },
        {
          name: "Captain Storm Air",
          sequence: ["j.LP", "j.LK", "j.HP", "↓↘→↓↘→ + PP (Captain Storm)"],
          notes: "Hyper no ar.",
        },
      ],
    },
  },

  {
    id: "jin",
    name: "Jin Saotome",
    origin: "Capcom",
    color: "#e74c3c",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/jin-mvc2-stance.gif",
    description: "Piloto do Blodia de Cyberbots. Força bruta, Blodia Punch pesado e Blodia Vulcan.",
    moves: {
      normal: [
        { name: "Jab",              input: "LP",          damage: "S", notes: "Rápido" },
        { name: "Short",            input: "LK",          damage: "S", notes: "Low" },
        { name: "Strong",           input: "MP",          damage: "M", notes: "Poke" },
        { name: "Fierce",           input: "HP",          damage: "H", notes: "Knockdown pesado" },
        { name: "Saotome Typhoon",  input: "↓↘→ + LP",    damage: "M", notes: "Rush giratório de curto alcance" },
        { name: "Saotome Cyclone",  input: "↓↙← + LK",   damage: "M", notes: "Chute giratório — anti-air" },
        { name: "Blodia Punch",     input: "↓↘→ + HP",    damage: "H", notes: "Soco pesado de longo alcance" },
        { name: "Saotome Flash",    input: "→ + HP",      damage: "H", notes: "Overhead rush" },
      ],
      combo: [
        {
          name: "BnB Básico",
          sequence: ["LP", "LK", "MP", "HP", "↑ + HP (Launcher)"],
          notes: "Magic series → launcher.",
        },
        {
          name: "Blodia Punch Confirm",
          sequence: ["LP", "MP", "↓↘→ + HP (Blodia Punch)"],
          notes: "Confirm em soco pesado.",
        },
        {
          name: "Overhead Confirm",
          sequence: ["→ + HP (Saotome Flash)", "LP", "LK", "MP", "↑ + HP (Launcher)"],
          notes: "Overhead confirm → launcher.",
        },
        {
          name: "Blodia Vulcan",
          sequence: ["LP", "MP", "HP", "↓↘→↓↘→ + PP (Blodia Vulcan)"],
          notes: "Hyper Combo Lv1 — metralhadora de salvas.",
        },
      ],
      air: [
        {
          name: "Air Combo Padrão",
          sequence: ["j.LP", "j.LK", "j.HP", "j.HK"],
          notes: "Magic series no ar.",
        },
        {
          name: "Air Combo Completo",
          sequence: ["j.LP", "j.LK", "j.MP", "j.MK", "j.HP", "j.HK"],
          notes: "6 hits.",
        },
        {
          name: "Blodia Vulcan Air",
          sequence: ["j.LP", "j.LK", "j.HP", "↓↘→↓↘→ + PP (Blodia Vulcan)"],
          notes: "Hyper no ar.",
        },
      ],
    },
  },

  {
    id: "zangief",
    name: "Zangief",
    origin: "Capcom",
    color: "#c0392b",
    image: "https://www.fightersgeneration.com/np5/char/mvc2/zangief-mvc2-stance.gif",
    description: "O Ciclone Vermelho da Rússia — personagem secreto. SPD e Final Atomic Buster são letais.",
    moves: {
      normal: [
        { name: "Jab",             input: "LP",                    damage: "S", notes: "Rápido para confirmar" },
        { name: "Short",           input: "LK",                    damage: "S", notes: "Low" },
        { name: "Strong",          input: "MP",                    damage: "M", notes: "Poke" },
        { name: "Fierce",          input: "HP",                    damage: "H", notes: "Knockdown longo" },
        { name: "SPD",             input: "↙←↖↑↗→↘↓ + LP",        damage: "H", notes: "Spinning Piledriver — 360° + LP" },
        { name: "Spinning Lariat", input: "LP + LK",               damage: "M", notes: "Lariat giratório — invencível vs projéteis" },
        { name: "Banishing Flat",  input: "→↓↘ + HP",              damage: "H", notes: "Soco que destrói projéteis" },
        { name: "Siberian Express", input: "→ + HP (próximo)",     damage: "H", notes: "Command grab de curto alcance" },
      ],
      combo: [
        {
          name: "SPD Confirm",
          sequence: ["LP", "LP", "360° + LP (SPD)"],
          notes: "Jab jab SPD — jab leva para perto, SPD pega.",
        },
        {
          name: "BnB Launcher",
          sequence: ["LP", "LK", "MP", "HP", "↑ + HP (Launcher)", "Air Combo"],
          notes: "Magic series → launcher.",
        },
        {
          name: "Lariat Opener",
          sequence: ["LP + LK (Spinning Lariat)", "LP", "MP", "HP", "↑ + HP (Launcher)"],
          notes: "Lariat para abrir defesa e confirmar.",
        },
        {
          name: "Final Atomic Buster",
          sequence: ["LP", "LP", "720° + PP (Final Atomic Buster)"],
          notes: "Hyper Combo Lv1 — grab giratório de dano máximo.",
        },
      ],
      air: [
        {
          name: "Air Combo Padrão",
          sequence: ["j.LP", "j.LK", "j.HP", "j.HK"],
          notes: "Magic series no ar.",
        },
        {
          name: "Air Combo Completo",
          sequence: ["j.LP", "j.LK", "j.MP", "j.MK", "j.HP", "j.HK"],
          notes: "6 hits.",
        },
      ],
    },
  },
];
