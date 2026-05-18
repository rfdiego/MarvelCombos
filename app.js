// ─── Marvel vs Capcom: Clash of Super Heroes — App ────────────────────────────

const panel        = document.getElementById("char-panel");
const charImg      = document.getElementById("char-img");
const charName     = document.getElementById("char-name");
const charOrigin   = document.getElementById("char-origin");
const charDesc     = document.getElementById("char-desc");
const charBadge    = document.getElementById("char-badge");
const movesPanel   = document.getElementById("moves-panel");
const portraitBg   = document.getElementById("portrait-bg");
const portraitInit = document.getElementById("portrait-initial");

let activeTab = "normal";
let activeId  = null;

const SHORT_NAMES = {
  "Captain America": "Cap. America",
  "War Machine":     "War Machine",
  "Strider Hiryu":   "Strider",
  "Captain Commando":"C.Commando",
  "Jin Saotome":     "Jin Saotome",
};

// ── Monta grade de personagens ─────────────────────────────────
function buildGrid() {
  const mGrid = document.getElementById("grid-marvel");
  const cGrid = document.getElementById("grid-capcom");

  CHARACTERS.forEach(c => {
    const card = document.createElement("div");
    card.className = "char-card";
    card.dataset.id = c.id;
    card.style.setProperty("--card-color", c.color);

    const ini = document.createElement("span");
    ini.className = "card-initial";
    ini.textContent = c.name.charAt(0);

    const img = document.createElement("img");
    img.className = "card-img";
    img.src = c.image;
    img.alt = c.name;
    img.draggable = false;
    img.onerror = () => { img.style.display = "none"; };

    const lbl = document.createElement("span");
    lbl.className = "card-name";
    lbl.textContent = SHORT_NAMES[c.name] || c.name;

    card.append(ini, img, lbl);
    card.addEventListener("click", () => selectChar(c.id));
    (c.origin === "Marvel" ? mGrid : cGrid).appendChild(card);
  });
}

// ── Seleciona personagem ───────────────────────────────────────
function selectChar(id) {
  if (activeId) {
    document.querySelector(`.char-card[data-id="${activeId}"]`)?.classList.remove("active");
  }
  document.querySelector(`.char-card[data-id="${id}"]`)?.classList.add("active");
  activeId = id;

  const char = CHARACTERS.find(c => c.id === id);
  if (!char) return;

  // Portrait CSS (sempre visível)
  portraitBg.style.background =
    `linear-gradient(150deg, ${char.color} 0%, #020202 100%)`;
  portraitInit.textContent = char.name.charAt(0).toUpperCase();

  // Imagem externa (opcional — aparece por cima se carregar)
  charImg.style.display = "none";
  charImg.onload  = () => { charImg.style.display = "block"; };
  charImg.onerror = () => { charImg.style.display = "none"; };
  charImg.src = char.image;
  charImg.alt = char.name;

  // Texto
  charName.textContent   = char.name;
  charOrigin.textContent = char.origin;
  charOrigin.className   = `origin-tag origin-${char.origin.toLowerCase()}`;
  charDesc.textContent   = char.description;
  charBadge.textContent  = char.origin;
  charBadge.className    = `char-badge badge-${char.origin.toLowerCase()}`;

  // Cor do personagem em todo o painel
  panel.style.setProperty("--char-color", char.color);

  // Reseta aba
  activeTab = "normal";
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.querySelector('[data-tab="normal"]').classList.add("active");

  renderMoves(char);

  panel.classList.remove("hidden");
  panel.classList.remove("slide-in");
  void panel.offsetWidth;
  panel.classList.add("slide-in");

  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// ── Renderiza golpes / combos ──────────────────────────────────
function renderMoves(char) {
  const moves = char.moves[activeTab];
  movesPanel.innerHTML = "";

  if (activeTab === "normal") {
    const table = document.createElement("table");
    table.className = "moves-table";
    table.innerHTML = `
      <thead>
        <tr>
          <th>Golpe</th>
          <th>Comando</th>
          <th>Dano</th>
          <th>Notas</th>
        </tr>
      </thead>`;
    const tbody = document.createElement("tbody");
    moves.forEach(m => {
      const tr  = document.createElement("tr");
      const dmg = m.damage === "—" ? "s" : m.damage.toLowerCase();
      tr.innerHTML = `
        <td class="move-name">${m.name}</td>
        <td class="move-input">${fmt(m.input)}</td>
        <td><span class="move-dmg dmg-${dmg}">${m.damage}</span></td>
        <td class="move-notes">${m.notes}</td>`;
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    movesPanel.appendChild(table);
    return;
  }

  moves.forEach((m, i) => {
    const card  = document.createElement("div");
    card.className = "combo-card";
    const steps = m.sequence.map((s, idx) =>
      `<span class="step">${fmt(s)}</span>${idx < m.sequence.length - 1 ? '<span class="arrow">▶</span>' : ""}`
    ).join("");
    card.innerHTML = `
      <div class="combo-header">
        <span class="combo-num">#${i + 1}</span>
        <span class="combo-name">${m.name}</span>
      </div>
      <div class="combo-sequence">${steps}</div>
      <p class="combo-notes">${m.notes}</p>`;
    movesPanel.appendChild(card);
  });
}

// ── Formata inputs com tags coloridas ─────────────────────────
function fmt(raw) {
  return raw
    .replace(/\b(LP)\b/g,  '<span class="btn btn-lp">LP</span>')
    .replace(/\b(MP)\b/g,  '<span class="btn btn-mp">MP</span>')
    .replace(/\b(HP)\b/g,  '<span class="btn btn-hp">HP</span>')
    .replace(/\b(LK)\b/g,  '<span class="btn btn-lk">LK</span>')
    .replace(/\b(MK)\b/g,  '<span class="btn btn-mk">MK</span>')
    .replace(/\b(HK)\b/g,  '<span class="btn btn-hk">HK</span>')
    .replace(/\b(PP)\b/g,  '<span class="btn btn-sp">PP</span>')
    .replace(/\b(KK)\b/g,  '<span class="btn btn-sp">KK</span>')
    .replace(/\b(OTG)\b/g, '<span class="tag-otg">OTG</span>')
    .replace(/(j\.)/g,     '<span class="tag-jump">j.</span>');
}

// ── Troca de aba ───────────────────────────────────────────────
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (!activeId) return;
    activeTab = btn.dataset.tab;
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMoves(CHARACTERS.find(c => c.id === activeId));
  });
});

buildGrid();
