// ─── App principal ────────────────────────────────────────────────────────────

const select    = document.getElementById("char-select");
const panel     = document.getElementById("char-panel");
const charImg   = document.getElementById("char-img");
const charName  = document.getElementById("char-name");
const charOrigin= document.getElementById("char-origin");
const charDesc  = document.getElementById("char-desc");
const charBadge = document.getElementById("char-badge");
const movesPanel= document.getElementById("moves-panel");

let activeTab = "normal";

// Preenche o <select>
function buildSelect() {
  const marvel  = document.createElement("optgroup");
  marvel.label  = "Marvel";
  const capcom  = document.createElement("optgroup");
  capcom.label  = "Capcom";

  CHARACTERS.forEach(c => {
    const opt   = document.createElement("option");
    opt.value   = c.id;
    opt.textContent = c.name;
    (c.origin === "Marvel" ? marvel : capcom).appendChild(opt);
  });

  select.appendChild(marvel);
  select.appendChild(capcom);
}

// Renderiza as abas de golpes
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
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="move-name">${m.name}</td>
        <td class="move-input">${formatInput(m.input)}</td>
        <td class="move-dmg dmg-${m.damage.toLowerCase()}">${m.damage}</td>
        <td class="move-notes">${m.notes}</td>`;
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    movesPanel.appendChild(table);
    return;
  }

  // Combo e Air Combo
  moves.forEach((m, i) => {
    const card = document.createElement("div");
    card.className = "combo-card";
    card.style.setProperty("--accent", char.color);

    const steps = m.sequence.map((s, idx) =>
      `<span class="step">${formatInput(s)}</span>${idx < m.sequence.length - 1 ? '<span class="arrow">▶</span>' : ""}`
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

// Formata inputs para tags coloridas
function formatInput(raw) {
  return raw
    .replace(/\b(LP)\b/g,   '<span class="btn btn-lp">LP</span>')
    .replace(/\b(MP)\b/g,   '<span class="btn btn-mp">MP</span>')
    .replace(/\b(HP)\b/g,   '<span class="btn btn-hp">HP</span>')
    .replace(/\b(LK)\b/g,   '<span class="btn btn-lk">LK</span>')
    .replace(/\b(MK)\b/g,   '<span class="btn btn-mk">MK</span>')
    .replace(/\b(HK)\b/g,   '<span class="btn btn-hk">HK</span>')
    .replace(/\b(PP)\b/g,   '<span class="btn btn-sp">PP</span>')
    .replace(/\b(KK)\b/g,   '<span class="btn btn-sp">KK</span>')
    .replace(/\b(SP)\b/g,   '<span class="btn btn-sp">SP</span>')
    .replace(/\b(XX)\b/g,   '<span class="btn btn-xx">XX</span>')
    .replace(/\b(OTG)\b/g,  '<span class="tag-otg">OTG</span>')
    .replace(/\b(DHC)\b/g,  '<span class="tag-dhc">DHC</span>')
    .replace(/(j\.)/g,      '<span class="tag-jump">j.</span>');
}

// Troca de personagem
function onCharChange() {
  const id = select.value;
  if (!id) {
    panel.classList.add("hidden");
    return;
  }

  const char = CHARACTERS.find(c => c.id === id);
  if (!char) return;

  const fallback = document.getElementById("char-img-fallback");
  fallback.textContent = char.name.charAt(0).toUpperCase();
  fallback.style.display = "none";
  charImg.style.display = "block";
  charImg.onerror = () => {
    charImg.style.display = "none";
    fallback.style.display = "flex";
  };
  charImg.src = char.image;
  charImg.alt = char.name;
  charName.textContent   = char.name;
  charOrigin.textContent = char.origin;
  charOrigin.className   = `origin-tag origin-${char.origin.toLowerCase()}`;
  charDesc.textContent   = char.description;
  charBadge.textContent  = char.origin;
  charBadge.className    = `char-badge badge-${char.origin.toLowerCase()}`;

  // Aplica cor de destaque
  panel.style.setProperty("--char-color", char.color);

  // Reset aba
  activeTab = "normal";
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.querySelector('[data-tab="normal"]').classList.add("active");

  renderMoves(char);
  panel.classList.remove("hidden");

  // Anima entrada
  panel.classList.remove("slide-in");
  void panel.offsetWidth;
  panel.classList.add("slide-in");
}

// Troca de aba
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const id = select.value;
    if (!id) return;
    activeTab = btn.dataset.tab;
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const char = CHARACTERS.find(c => c.id === id);
    renderMoves(char);
  });
});

select.addEventListener("change", onCharChange);

// Inicializa
buildSelect();
