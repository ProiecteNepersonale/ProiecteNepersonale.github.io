(function () {
  const STORAGE_PREFIX = "criss_love_v4_";

  // Reset rapid din URL (?reset=1) pentru teste
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get("reset") === "1") {
      Object.keys(localStorage).forEach((k) => {
        if (k.startsWith("criss_love_")) localStorage.removeItem(k);
      });
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  } catch { }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildWhatsAppUrl(message) {
    const cleanPhone = String(typeof NUMAR_WHATSAPP !== "undefined" ? NUMAR_WHATSAPP : "").replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  // Hash stabil bazat pe conținut
  function stableHash(str) {
    let h1 = 0xdeadbeef;
    let h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }

  // 1. Particule ambientale discrete
  const heartsContainer = document.getElementById("floatingHearts");
  const symbols = ["♥", "♡", "✦"];
  for (let i = 0; i < 14; i++) {
    const span = document.createElement("span");
    span.className = "bg-heart";
    span.textContent = symbols[i % symbols.length];
    span.style.left = `${Math.random() * 100}%`;
    span.style.fontSize = `${12 + Math.random() * 10}px`;
    span.style.animationDuration = `${12 + Math.random() * 14}s`;
    span.style.animationDelay = `${-Math.random() * 18}s`;
    heartsContainer.appendChild(span);
  }

  // 2. Salut adaptat momentului zilei
  const greetingPillEl = document.getElementById("greetingPill");
  function updateGreeting() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      greetingPillEl.textContent = "Bună dimineața, Criss ☀️";
    } else if (hour >= 12 && hour < 18) {
      greetingPillEl.textContent = "Bună ziua, Criss ✨";
    } else if (hour >= 18 && hour < 22) {
      greetingPillEl.textContent = "Bună seara, Criss 🌙";
    } else {
      greetingPillEl.textContent = "Noapte liniștită, Criss 💫";
    }
  }
  updateGreeting();

  // 3. Cronometru live din 15.06.2022 00:00
  const startDate = new Date(typeof DATA_INCEPUT !== "undefined" ? DATA_INCEPUT : "2022-06-15T00:00:00");
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  function updateTimer() {
    const now = new Date();
        // Calcul pe ora locală (ignoră trecerea la ora de vară/iarnă), ca ziua să se schimbe exact la miezul nopții
    const wall = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds());
    const diff = Math.max(0, wall(now) - wall(startDate));
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = days.toLocaleString("ro-RO");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
  }
  updateTimer();
  setInterval(updateTimer, 1000);

  // 4. Normalizare date + Catalog Scalabil
  function normalizePhoto(entry) {
    if (typeof entry === "string" && entry.trim()) {
      return { src: entry.trim(), data: "", descriere: "" };
    }
    if (entry && typeof entry === "object" && entry.src) {
      return {
        src: String(entry.src).trim(),
        data: entry.data ? String(entry.data).trim() : "",
        descriere: entry.descriere ? String(entry.descriere).trim() : ""
      };
    }
    return null;
  }

  let validPhotos = typeof POZE !== "undefined" && Array.isArray(POZE) ? POZE.map(normalizePhoto).filter(Boolean) : [];
  const validMotive = typeof MOTIVE !== "undefined" && Array.isArray(MOTIVE) ? MOTIVE.map((m) => String(m).trim()).filter(Boolean) : [];
  const validIdei = typeof IDEI_DATE !== "undefined" && Array.isArray(IDEI_DATE) ? IDEI_DATE.map((i) => String(i).trim()).filter(Boolean) : [];
  const validCupoane = typeof CUPOANE !== "undefined" && Array.isArray(CUPOANE) ? CUPOANE.filter((c) => c && c.titlu) : [];
  const validBilete = typeof BILETE_BORCAN !== "undefined" && Array.isArray(BILETE_BORCAN) ? BILETE_BORCAN.map((b) => String(b).trim()).filter(Boolean) : [];
  const validSecrets = typeof SECRETE_ASCUNSE !== "undefined" && Array.isArray(SECRETE_ASCUNSE) ? SECRETE_ASCUNSE.filter((s) => s && s.id) : [];

  function getItemId(type, item) {
    if (type === "motiv") return "motiv_" + stableHash(item);
    if (type === "idee") return "idee_" + stableHash(item);
    if (type === "bilet") return "bilet_" + stableHash(item);
    if (type === "cupon") return "cupon_" + stableHash(item.titlu + "|" + (item.descriere || ""));
    if (type === "poza") return "poza_" + stableHash(item.src + "|" + item.data + "|" + item.descriere);
    return type + "_" + stableHash(JSON.stringify(item));
  }

  function buildFullCatalog() {
    const list = [];
    validMotive.forEach((m) => {
      list.push({ id: getItemId("motiv", m), type: "motiv", icon: "💖", cat: "Motiv", text: m });
    });
    validIdei.forEach((i) => {
      list.push({ id: getItemId("idee", i), type: "idee", icon: "✨", cat: "Idee Date", text: i });
    });
    validCupoane.forEach((c) => {
      list.push({ id: getItemId("cupon", c), type: "cupon", icon: "🎟️", cat: "Cupon VIP", text: c.titlu });
    });
    validPhotos.forEach((p, idx) => {
      const label = p.descriere || p.data || `Amintirea #${idx + 1}`;
      list.push({ id: getItemId("poza", p), type: "poza", icon: "📸", cat: "Amintire", text: label });
    });
    validBilete.forEach((b) => {
      list.push({ id: getItemId("bilet", b), type: "bilet", icon: "🫙", cat: "Bilețel Borcan", text: b });
    });
    return list;
  }

  // 5. Gestionare Stare Sezon, Colecție & Secrete în localStorage
  const configuredVersion = typeof VERSIUNE_COLECTIE === "number" ? VERSIUNE_COLECTIE : 1;

  function getCollectionState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_PREFIX + "collection"));
      if (raw && raw.version === configuredVersion) {
        return {
          version: configuredVersion,
          season: typeof raw.season === "number" ? raw.season : 1,
          completedSeasons: typeof raw.completedSeasons === "number" ? raw.completedSeasons : 0,
          unlockedIds: Array.isArray(raw.unlockedIds) ? raw.unlockedIds : []
        };
      }
    } catch { }
    const fresh = {
      version: configuredVersion,
      season: 1,
      completedSeasons: 0,
      unlockedIds: []
    };
    saveCollectionState(fresh);
    return fresh;
  }

  function saveCollectionState(state) {
    try {
      localStorage.setItem(STORAGE_PREFIX + "collection", JSON.stringify(state));
    } catch { }
  }

  function markItemUnlocked(type, item) {
    const id = getItemId(type, item);
    const state = getCollectionState();
    if (!state.unlockedIds.includes(id)) {
      state.unlockedIds.push(id);
      saveCollectionState(state);
    }
    updateSeasonUI();
  }

  function getUnlockedSecrets() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_PREFIX + "secrets"));
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function saveUnlockedSecrets(list) {
    try {
      localStorage.setItem(STORAGE_PREFIX + "secrets", JSON.stringify(list));
    } catch { }
  }

  // 6. Pop-up pentru Secret / Easter Egg
  const secretModalEl = document.getElementById("secretModal");
  const secretPopupIconEl = document.getElementById("secretPopupIcon");
  const secretPopupTitleEl = document.getElementById("secretPopupTitle");
  const secretPopupMsgEl = document.getElementById("secretPopupMsg");
  const secretWaBtnEl = document.getElementById("secretWaBtn");

  function openSecretModal(secretObj) {
    if (!secretObj) return;
    secretPopupIconEl.textContent = secretObj.icon || "✨";
    secretPopupTitleEl.textContent = secretObj.titlu;
    secretPopupMsgEl.textContent = secretObj.mesaj;

    if (secretObj.mesajWhatsApp) {
      secretWaBtnEl.href = buildWhatsAppUrl(secretObj.mesajWhatsApp);
      secretWaBtnEl.classList.remove("hidden");
    } else {
      secretWaBtnEl.classList.add("hidden");
    }

    secretModalEl.classList.add("open");
  }

  document.getElementById("secretClose").addEventListener("click", () => secretModalEl.classList.remove("open"));
  document.getElementById("btnSecretOk").addEventListener("click", () => secretModalEl.classList.remove("open"));
  secretModalEl.addEventListener("click", (e) => {
    if (e.target === secretModalEl) secretModalEl.classList.remove("open");
  });

  function unlockSecret(secretId, showModalNow) {
    const secretObj = validSecrets.find((s) => s.id === secretId);
    if (!secretObj) return;

    const unlocked = getUnlockedSecrets();
    const isNew = !unlocked.includes(secretId);
    if (isNew) {
      unlocked.push(secretId);
      saveUnlockedSecrets(unlocked);
    }

    if (showModalNow) {
      openSecretModal(secretObj);
    }
    if (journalModalEl.classList.contains("open")) {
      renderJournalModal();
    }
  }

  // 7. UI Sezon & Jurnal de Colecție (inclusiv Secrete Ascunse)
  const seasonBarEl = document.getElementById("seasonBar");
  const seasonBadgeEl = document.getElementById("seasonBadge");
  const trophyPillEl = document.getElementById("trophyPill");
  const seasonCountEl = document.getElementById("seasonCount");
  const progressFillEl = document.getElementById("progressFill");
  const newSeasonBannerEl = document.getElementById("newSeasonBanner");
  const journalModalEl = document.getElementById("journalModal");
  const journalSubEl = document.getElementById("journalSub");
  const journalListEl = document.getElementById("journalList");

  function updateSeasonUI() {
    const catalog = buildFullCatalog();
    const state = getCollectionState();
    const validIdSet = new Set(catalog.map((c) => c.id));
    const unlockedCount = state.unlockedIds.filter((id) => validIdSet.has(id)).length;
    const totalCount = catalog.length;
    const pct = totalCount > 0 ? Math.min(100, Math.round((unlockedCount / totalCount) * 100)) : 0;

    seasonBadgeEl.textContent = `✨ Sezonul ${state.season}`;
    seasonCountEl.textContent = `${unlockedCount} / ${totalCount} surprize descoperite (${pct}%)`;
    progressFillEl.style.width = `${pct}%`;

    if (state.completedSeasons > 0) {
      trophyPillEl.textContent = `🏆 ${state.completedSeasons} ${state.completedSeasons === 1 ? "sezon completat" : "sezoane completate"}`;
      trophyPillEl.classList.remove("hidden");
    } else {
      trophyPillEl.classList.add("hidden");
    }

    if (totalCount > 0 && unlockedCount >= totalCount) {
      seasonBarEl.classList.add("is-complete");
      newSeasonBannerEl.classList.add("visible");
    } else {
      seasonBarEl.classList.remove("is-complete");
      newSeasonBannerEl.classList.remove("visible");
    }
  }

  function renderJournalModal() {
    const catalog = buildFullCatalog();
    const state = getCollectionState();
    const unlockedSet = new Set(state.unlockedIds);
    const unlockedCount = catalog.filter((c) => unlockedSet.has(c.id)).length;

    const unlockedSecrets = getUnlockedSecrets();
    const validSecretIds = new Set(validSecrets.map((s) => s.id));
    const foundSecretsCount = unlockedSecrets.filter((id) => validSecretIds.has(id)).length;

    journalSubEl.textContent = `Sezonul ${state.season} • ${unlockedCount} / ${catalog.length} surprize • ${foundSecretsCount} / ${validSecrets.length} secrete`;
    journalListEl.innerHTML = "";

    catalog.forEach((entry) => {
      const isUnlocked = unlockedSet.has(entry.id);
      const row = document.createElement("div");
      row.className = "journal-item" + (isUnlocked ? "" : " is-locked");
      row.innerHTML = `
        <span class="journal-item-icon">${isUnlocked ? entry.icon : "🔒"}</span>
        <div class="journal-item-body">
          <div class="journal-item-cat">${escapeHtml(entry.cat)}</div>
          <div class="journal-item-text">${isUnlocked ? escapeHtml(entry.text) : "Surpriză nedescoperită încă..."}</div>
        </div>
      `;
      journalListEl.appendChild(row);
    });

    // Secțiunea separată de Secrete Ascunse (Easter Eggs)
    if (validSecrets.length > 0) {
      const divider = document.createElement("div");
      divider.className = "journal-divider";
      divider.innerHTML = `
        <span>🕵️‍♀️ Secrete ascunse găsite</span>
        <span>${foundSecretsCount} / ${validSecrets.length}</span>
      `;
      journalListEl.appendChild(divider);

      validSecrets.forEach((sec, idx) => {
        const isFound = unlockedSecrets.includes(sec.id);
        const row = document.createElement("div");
        row.className = "journal-item " + (isFound ? "is-secret-unlocked" : "is-locked");
        row.innerHTML = `
          <span class="journal-item-icon">${isFound ? escapeHtml(sec.icon) : "❓"}</span>
          <div class="journal-item-body">
            <div class="journal-item-cat">${isFound ? escapeHtml(sec.titlu) : `Secret ascuns #${idx + 1}`}</div>
            <div class="journal-item-text">${isFound ? escapeHtml(sec.mesaj) : "Explorează pagina cu atenție ca să îl descoperi..."}</div>
          </div>
        `;
        journalListEl.appendChild(row);
      });
    }
  }

  function startNewSeason(incrementCompleted) {
    const state = getCollectionState();
    if (incrementCompleted) {
      state.season += 1;
      state.completedSeasons += 1;
    }
    state.unlockedIds = [];
    saveCollectionState(state);

    try {
      Object.keys(localStorage).forEach((k) => {
        if (k.startsWith(STORAGE_PREFIX + "seen_")) localStorage.removeItem(k);
      });
    } catch { }

    if (navigator.vibrate) {
      try { navigator.vibrate([40, 50, 80]); } catch { }
    }

    updateSeasonUI();
    if (journalModalEl.classList.contains("open")) {
      renderJournalModal();
    }
  }

  document.getElementById("btnOpenJournal").addEventListener("click", () => {
    renderJournalModal();
    journalModalEl.classList.add("open");
  });
  document.getElementById("journalClose").addEventListener("click", () => journalModalEl.classList.remove("open"));
  document.getElementById("btnJournalDone").addEventListener("click", () => journalModalEl.classList.remove("open"));
  journalModalEl.addEventListener("click", (e) => {
    if (e.target === journalModalEl) journalModalEl.classList.remove("open");
  });

  document.getElementById("btnNewSeason").addEventListener("click", () => {
    startNewSeason(true);
  });

  let confirmResetPending = false;
  const btnResetManualEl = document.getElementById("btnResetManual");
  btnResetManualEl.addEventListener("click", () => {
    if (!confirmResetPending) {
      confirmResetPending = true;
      btnResetManualEl.textContent = "Sigur? Apasă din nou";
      setTimeout(() => {
        confirmResetPending = false;
        btnResetManualEl.textContent = "↺ Resetează sezonul curent";
      }, 3500);
      return;
    }
    confirmResetPending = false;
    btnResetManualEl.textContent = "↺ Resetează sezonul curent";
    startNewSeason(false);
  });

  // 8. Album Foto & Lightbox
  const albumGrid = document.getElementById("albumGrid");
  const albumSection = document.getElementById("albumSection");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxMeta = document.getElementById("lightboxMeta");
  const lightboxDate = document.getElementById("lightboxDate");
  const lightboxDesc = document.getElementById("lightboxDesc");

  function openLightbox(photo) {
    lightboxImg.src = photo.src;
    const hasDate = Boolean(photo.data);
    const hasDesc = Boolean(photo.descriere);

    if (hasDate || hasDesc) {
      lightboxDate.textContent = photo.data;
      lightboxDate.style.display = hasDate ? "inline-block" : "none";
      lightboxDesc.textContent = photo.descriere;
      lightboxDesc.style.display = hasDesc ? "block" : "none";
      lightboxMeta.classList.remove("empty");
    } else {
      lightboxMeta.classList.add("empty");
    }

    lightbox.classList.add("open");
  }

  document.getElementById("lightboxClose").addEventListener("click", () => lightbox.classList.remove("open"));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("open");
  });

  function renderAlbum() {
    albumGrid.innerHTML = "";
    if (validPhotos.length === 0) {
      albumSection.style.display = "none";
      return;
    }
    validPhotos.forEach((photo) => {
      const item = document.createElement("div");
      item.className = "album-item";
      item.innerHTML = `
        <div class="heart-frame">
          <div class="heart-frame-inner">
            <img class="album-thumb" src="${escapeHtml(photo.src)}" alt="Amintire" loading="lazy" />
          </div>
        </div>
      `;
      const img = item.querySelector("img");
      img.addEventListener("error", () => {
        item.remove();
        validPhotos = validPhotos.filter((p) => p !== photo);
        updateSeasonUI();
        if (validPhotos.length === 0) {
          albumSection.style.display = "none";
        }
      });
      item.addEventListener("click", () => openLightbox(photo));
      albumGrid.appendChild(item);
    });
  }
  renderAlbum();
  updateSeasonUI();

  // 9. Sistem selecție fără repetiții + Limită 3 rotiri / minut
  const SPIN_LIMIT = 3;
  const SPIN_WINDOW_MS = 60000;

  function getRecentSpins() {
    const now = Date.now();
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_PREFIX + "spins")) || [];
      const valid = raw
        .filter((ts) => typeof ts === "number" && ts <= now && now - ts < SPIN_WINDOW_MS)
        .sort((a, b) => a - b);
      if (valid.length !== raw.length) {
        localStorage.setItem(STORAGE_PREFIX + "spins", JSON.stringify(valid));
      }
      return valid;
    } catch {
      return [];
    }
  }

  function recordSpin() {
    const spins = getRecentSpins();
    spins.push(Date.now());
    try {
      localStorage.setItem(STORAGE_PREFIX + "spins", JSON.stringify(spins));
    } catch { }
  }

  function getCooldownSeconds() {
    const spins = getRecentSpins();
    if (spins.length < SPIN_LIMIT) return 0;
    const oldestSpin = spins[0];
    const remainingMs = oldestSpin + SPIN_WINDOW_MS - Date.now();
    return Math.max(0, Math.ceil(remainingMs / 1000));
  }

  function getRoundState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_PREFIX + "round"));
      if (parsed && Array.isArray(parsed.items)) {
        return {
          items: parsed.items.slice(0, SPIN_LIMIT),
          chosenIndex: typeof parsed.chosenIndex === "number" ? parsed.chosenIndex : null
        };
      }
    } catch { }
    return { items: [], chosenIndex: null };
  }

  function saveRoundState(state) {
    try {
      localStorage.setItem(STORAGE_PREFIX + "round", JSON.stringify(state));
    } catch { }
  }

  function resetRoundState() {
    saveRoundState({ items: [], chosenIndex: null });
  }

  function getSeenIds(category) {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_PREFIX + "seen_" + category)) || [];
    } catch {
      return [];
    }
  }

  function setSeenIds(category, list) {
    try {
      localStorage.setItem(STORAGE_PREFIX + "seen_" + category, JSON.stringify(list));
    } catch { }
  }

  function getLastShown() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_PREFIX + "last")) || null;
    } catch {
      return null;
    }
  }

  function setLastShown(obj) {
    try {
      localStorage.setItem(STORAGE_PREFIX + "last", JSON.stringify(obj));
    } catch { }
  }

  function pickUniqueFromPool(category, pool) {
    if (!Array.isArray(pool) || pool.length === 0) return null;
    if (pool.length === 1) return pool[0];

    const validIds = new Set(pool.map((item) => getItemId(category, item)));
    let seen = getSeenIds(category).filter((id) => validIds.has(id));
    const last = getLastShown();

    let available = pool.filter((item) => !seen.includes(getItemId(category, item)));

    if (available.length === 0) {
      seen = [];
      available = pool.filter((item) => {
        const id = getItemId(category, item);
        return !(last && last.type === category && last.id === id);
      });
      if (available.length === 0) available = [...pool];
    }

    const chosen = available[Math.floor(Math.random() * available.length)];
    const chosenId = getItemId(category, chosen);
    seen.push(chosenId);
    setSeenIds(category, seen);
    return chosen;
  }

  function chooseNextCard() {
    const pools = {
      motiv: validMotive,
      idee: validIdei,
      poza: validPhotos,
      cupon: validCupoane
    };

    const standardTypes = ["motiv", "idee", "poza"].filter((t) => pools[t].length > 0);
    const hasCoupons = pools.cupon.length > 0;
    const last = getLastShown();

    let chosenType = null;

    const allowCouponNow = hasCoupons && !(last && last.type === "cupon" && standardTypes.length > 0);
    if (allowCouponNow && (standardTypes.length === 0 || Math.random() < 0.24)) {
      chosenType = "cupon";
    } else if (standardTypes.length > 0) {
      const nonRepeatedTypes = standardTypes.filter((t) => !(last && last.type === t));
      const candidates = nonRepeatedTypes.length > 0 ? nonRepeatedTypes : standardTypes;
      chosenType = candidates[Math.floor(Math.random() * candidates.length)];
    } else if (hasCoupons) {
      chosenType = "cupon";
    }

    if (!chosenType) return null;

    const chosenItem = pickUniqueFromPool(chosenType, pools[chosenType]);
    if (!chosenItem) return null;

    setLastShown({ type: chosenType, id: getItemId(chosenType, chosenItem) });
    return { type: chosenType, data: chosenItem };
  }

  function serializeRoundItem(item) {
    if (item.type === "cupon") {
      return {
        type: "cupon",
        badge: "🎟️ Cupon Special VIP",
        title: item.data.titlu,
        desc: item.data.descriere,
        photoSrc: "",
        waMessage: `Bună! Din cele 3 variante, am ales cuponul VIP: "${item.data.titlu}" ❤️`
      };
    }
    if (item.type === "motiv") {
      return {
        type: "motiv",
        badge: "💖 Motiv să te iubesc",
        title: `„${item.data}”`,
        desc: "",
        photoSrc: "",
        waMessage: `Bună! Din cele 3 variante, am ales acest gând: „${item.data}” ❤️`
      };
    }
    if (item.type === "idee") {
      return {
        type: "idee",
        badge: "✨ Idee pentru noi doi",
        title: item.data,
        desc: "",
        photoSrc: "",
        waMessage: `Bună! Din cele 3 variante, am ales ideea asta pentru noi: "${item.data}" ❤️`
      };
    }
    const photoLabel = item.data.descriere || item.data.data || "Amintirea noastră preferată";
    return {
      type: "poza",
      badge: "📸 Amintirea noastră",
      title: photoLabel,
      desc: item.data.descriere && item.data.data ? item.data.data : "",
      photoSrc: item.data.src,
      waMessage: `Bună! Din cele 3 variante, am ales amintirea noastră: "${photoLabel}" ❤️`
    };
  }

  // 10. Randare secțiune "Ultimele 3 variante — Alege una singură"
  const choicesSectionEl = document.getElementById("choicesSection");
  const choicesSubtitleEl = document.getElementById("choicesSubtitle");
  const choicesListEl = document.getElementById("choicesList");

  function renderChoicesSection() {
    const round = getRoundState();
    if (round.items.length < SPIN_LIMIT) {
      choicesSectionEl.classList.add("hidden");
      choicesListEl.innerHTML = "";
      return;
    }

    choicesSectionEl.classList.remove("hidden");
    const hasChosen = round.chosenIndex !== null && round.chosenIndex >= 0 && round.chosenIndex < round.items.length;

    if (hasChosen) {
      choicesSubtitleEl.textContent = "Ai ales varianta ta pentru această rundă ♥ (Se resetează dacă tragi din nou după cooldown)";
    } else {
      choicesSubtitleEl.textContent = "Poți alege una singură dintre cele 3 variante de mai jos";
    }

    choicesListEl.innerHTML = "";

    round.items.forEach((entry, idx) => {
      const isThisChosen = hasChosen && round.chosenIndex === idx;
      const isThisRejected = hasChosen && round.chosenIndex !== idx;

      const card = document.createElement("div");
      card.className = "choice-card";
      if (entry.type === "cupon") card.classList.add("is-vip-item");
      if (isThisChosen) card.classList.add("is-chosen");
      if (isThisRejected) card.classList.add("is-rejected");

      let statusHtml = "";
      if (isThisChosen) {
        statusHtml = `<span class="choice-status-pill">✓ Aleasă de tine</span>`;
      } else if (isThisRejected) {
        statusHtml = `<span style="font-size:0.7rem;color:var(--text-muted);">Neselectată</span>`;
      }

      let actionHtml = "";
      if (!hasChosen) {
        actionHtml = `<button type="button" class="btn-pick-choice" data-pick-index="${idx}">♥ Alege această variantă</button>`;
      } else if (isThisChosen) {
        const btnLabel = entry.type === "cupon" ? "💬 Revendică pe WhatsApp" : "💬 Trimite alegerea pe WhatsApp";
        actionHtml = `<a class="btn-whatsapp" href="${buildWhatsAppUrl(entry.waMessage)}" target="_blank" rel="noopener noreferrer">${btnLabel}</a>`;
      }

      const thumbHtml = entry.photoSrc
        ? `<img class="choice-thumb" src="${escapeHtml(entry.photoSrc)}" alt="Amintire" />`
        : "";

      card.innerHTML = `
        <div class="choice-top">
          <span class="choice-tag">#${idx + 1} • ${escapeHtml(entry.badge)}</span>
          ${statusHtml}
        </div>
        <div class="choice-body">
          ${thumbHtml}
          <div class="choice-text-wrap">
            <div class="choice-item-title">${escapeHtml(entry.title)}</div>
            ${entry.desc ? `<div class="choice-item-desc">${escapeHtml(entry.desc)}</div>` : ""}
          </div>
        </div>
        ${actionHtml}
      `;

      choicesListEl.appendChild(card);
    });

    choicesListEl.querySelectorAll("[data-pick-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-pick-index"));
        const current = getRoundState();
        if (current.items.length < SPIN_LIMIT || current.chosenIndex !== null) return;

        current.chosenIndex = idx;
        saveRoundState(current);

        if (navigator.vibrate) {
          try { navigator.vibrate([30, 40, 50]); } catch { }
        }
        renderChoicesSection();
      });
    });
  }

  // 11. Suspans la intrare + Animație de dezvăluire + Sincronizare limită
  const cardEl = document.getElementById("surpriseCard");
  const badgeEl = document.getElementById("categoryBadge");
  const roundPillEl = document.getElementById("roundPill");
  const bodyEl = document.getElementById("cardBody");
  const footerEl = document.getElementById("cardFooter");
  const btnAnotherEl = document.getElementById("btnAnother");
  const cooldownNoteEl = document.getElementById("cooldownNote");
  let typingTimeout = null;
  let isAnimating = false;

  function syncCooldownUI() {
    const sec = getCooldownSeconds();
    const revealBtn = document.getElementById("btnReveal");
    const mysteryHint = document.getElementById("mysteryHint");

    if (sec > 0) {
      if (revealBtn) {
        revealBtn.disabled = true;
        revealBtn.innerHTML = `<span>⏳</span> Mai așteaptă ${sec}s...`;
      }
      if (mysteryHint) {
        mysteryHint.textContent = "Ai tras deja cele 3 variante din acest minut ♥ Alege una dintre ele mai jos.";
      }
      if (!isAnimating) {
        btnAnotherEl.disabled = true;
        btnAnotherEl.innerHTML = `<span>⏳</span> Mai așteaptă ${sec}s...`;
        cooldownNoteEl.classList.add("visible");
      }
    } else {
      if (revealBtn && revealBtn.disabled) {
        revealBtn.disabled = false;
        revealBtn.innerHTML = `<span>✨</span> Deschide surpriza`;
      }
      if (mysteryHint) {
        mysteryHint.textContent = "Apasă mai jos ca să descoperi ce ți-am pregătit de data aceasta";
      }
      if (!isAnimating) {
        btnAnotherEl.disabled = false;
        btnAnotherEl.innerHTML = `<span>↻</span> Mai vreau o surpriză`;
        cooldownNoteEl.classList.remove("visible");
      }
    }
  }

  setInterval(syncCooldownUI, 500);

  function spawnBurst(isVip) {
    const icons = isVip ? ["✨", "🎟️", "💛", "♥", "⭐"] : ["♥", "💖", "✨", "💕"];
    for (let i = 0; i < 14; i++) {
      const el = document.createElement("span");
      el.className = "burst-particle";
      el.textContent = icons[i % icons.length];
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.4;
      const dist = 65 + Math.random() * 85;
      el.style.left = "50%";
      el.style.top = "48%";
      el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
      el.style.setProperty("--rot", `${(Math.random() - 0.5) * 90}deg`);
      cardEl.appendChild(el);
      setTimeout(() => el.remove(), 900);
    }
  }

  function typeText(element, text) {
    clearTimeout(typingTimeout);
    element.textContent = "";
    let i = 0;
    function step() {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        typingTimeout = setTimeout(step, 16);
      }
    }
    step();
  }

  function renderSealedState() {
    cardEl.classList.add("is-sealed");
    cardEl.classList.remove("is-vip", "is-shuffling");
    badgeEl.textContent = "💌 Surpriză sigilată";
    roundPillEl.classList.add("hidden");
    footerEl.classList.add("hidden");

    bodyEl.innerHTML = `
      <div class="mystery-box">
        <div class="seal-wrapper">
          <span class="seal-ring"></span>
          <span class="seal-ring"></span>
          <div class="seal-core">♥</div>
        </div>
        <h2 class="mystery-title">O mică surpriză te așteaptă...</h2>
        <p class="mystery-hint" id="mysteryHint">Apasă mai jos ca să descoperi ce ți-am pregătit de data aceasta</p>
        <button type="button" class="btn-reveal" id="btnReveal">
          <span>✨</span> Deschide surpriza
        </button>
      </div>
    `;

    document.getElementById("btnReveal").addEventListener("click", () => {
      revealWithSuspense(1550);
    });

    renderChoicesSection();
    syncCooldownUI();
  }

  function revealWithSuspense(durationMs) {
    if (isAnimating) return;
    if (getCooldownSeconds() > 0) {
      syncCooldownUI();
      return;
    }

    let round = getRoundState();
    let wasRevoked = false;
    if (round.items.length >= SPIN_LIMIT) {
      wasRevoked = round.chosenIndex !== null;
      resetRoundState();
      renderChoicesSection();
    }

    recordSpin();
    isAnimating = true;
    btnAnotherEl.disabled = true;
    roundPillEl.classList.add("hidden");
    clearTimeout(typingTimeout);

    if (navigator.vibrate) {
      try { navigator.vibrate([25, 45, 25]); } catch { }
    }

    cardEl.classList.remove("is-sealed", "is-vip");
    cardEl.classList.add("is-shuffling");
    badgeEl.textContent = "✨ Se deschide...";

    const shuffleIcons = ["💖", "🎟️", "📸", "✨", "💌"];
    let tick = 0;

    bodyEl.innerHTML = `
      <div class="mystery-box">
        <div class="seal-wrapper">
          <span class="seal-ring"></span>
          <span class="seal-core spinning" id="shuffleIcon">💖</div>
        </div>
        <p class="mystery-hint" id="shuffleStatus">${wasRevoked
        ? "Decizia anterioară a fost resetată — începe o rundă nouă de 3..."
        : "Se amestecă surprizele pentru tine..."
      }</p>
      </div>
    `;

    const iconEl = document.getElementById("shuffleIcon");
    const statusEl = document.getElementById("shuffleStatus");

    const shuffleInterval = setInterval(() => {
      tick++;
      if (iconEl) iconEl.textContent = shuffleIcons[tick % shuffleIcons.length];
      if (statusEl && tick === 4 && !wasRevoked) {
        statusEl.textContent = "Aproape gata...";
      }
    }, 180);

    setTimeout(() => {
      clearInterval(shuffleInterval);
      cardEl.classList.remove("is-shuffling");
      displaySurpriseContent();
      footerEl.classList.remove("hidden");
      isAnimating = false;
      syncCooldownUI();
    }, durationMs);
  }

  function displaySurpriseContent() {
    const item = chooseNextCard();
    if (!item) return;

    markItemUnlocked(item.type, item.data);

    const round = getRoundState();
    round.items.push(serializeRoundItem(item));
    saveRoundState(round);

    const stepNum = round.items.length;
    roundPillEl.textContent = `Varianta ${stepNum} / ${SPIN_LIMIT}`;
    roundPillEl.classList.remove("hidden");

    cardEl.classList.remove("is-vip");
    bodyEl.innerHTML = "";

    const contentWrap = document.createElement("div");
    contentWrap.className = "reveal-anim";
    contentWrap.style.width = "100%";
    contentWrap.style.display = "flex";
    contentWrap.style.flexDirection = "column";
    contentWrap.style.alignItems = "center";

    if (item.type === "motiv") {
      badgeEl.textContent = "💖 Un motiv pentru care te iubesc";
      const p = document.createElement("p");
      p.className = "card-quote";
      contentWrap.appendChild(p);
      bodyEl.appendChild(contentWrap);
      spawnBurst(false);
      typeText(p, `„${item.data}”`);
    } else if (item.type === "idee") {
      badgeEl.textContent = "✨ Idee pentru noi doi";
      const p = document.createElement("p");
      p.className = "card-quote";
      contentWrap.appendChild(p);
      bodyEl.appendChild(contentWrap);
      spawnBurst(false);
      typeText(p, item.data);
    } else if (item.type === "poza") {
      badgeEl.textContent = "📸 Amintirea noastră";
      const hasDate = Boolean(item.data.data);
      const hasDesc = Boolean(item.data.descriere);

      let metaHtml = "";
      if (hasDate || hasDesc) {
        metaHtml = `<div class="photo-meta">
          ${hasDate ? `<span class="photo-date-pill">${escapeHtml(item.data.data)}</span>` : ""}
          ${hasDesc ? `<p class="photo-desc-text">${escapeHtml(item.data.descriere)}</p>` : ""}
        </div>`;
      }

      contentWrap.innerHTML = `
        <div class="heart-frame">
          <div class="heart-frame-inner">
            <img class="surprise-photo" src="${escapeHtml(item.data.src)}" alt="Amintire" />
          </div>
        </div>
        ${metaHtml}
      `;

      const img = contentWrap.querySelector("img");
      img.addEventListener("error", () => {
        validPhotos = validPhotos.filter((p) => p !== item.data);
        updateSeasonUI();
        const r = getRoundState();
        r.items.pop();
        saveRoundState(r);
        displaySurpriseContent();
      });

      bodyEl.appendChild(contentWrap);
      spawnBurst(false);
    } else if (item.type === "cupon") {
      cardEl.classList.add("is-vip");
      badgeEl.textContent = "🎟️ Cupon Special VIP";

      if (navigator.vibrate) {
        try { navigator.vibrate([40, 40, 80]); } catch { }
      }

      const remaining = SPIN_LIMIT - stepNum;
      const hintText =
        remaining > 0
          ? `Mai ai ${remaining} ${remaining === 1 ? "încercare" : "încercări"} — la 3/3 poți alege varianta finală ♥`
          : "Alege-l din lista de 3 variante de mai jos ca să îl revendici ♥";

      contentWrap.innerHTML = `
        <h2 class="coupon-title">${escapeHtml(item.data.titlu)}</h2>
        <p class="coupon-desc">${escapeHtml(item.data.descriere)}</p>
        <div class="round-hint-pill">${hintText}</div>
      `;

      bodyEl.appendChild(contentWrap);
      spawnBurst(true);
    }

    renderChoicesSection();
  }

  btnAnotherEl.addEventListener("click", () => {
    revealWithSuspense(850);
  });

  // ============================================================
  // 12. BORCANUL CU BILEȚELE (Animație completă + Accelerometru)
  // ============================================================
  const jarVisualEl = document.getElementById("jarVisual");
  const flyingNoteEl = document.getElementById("flyingNote");
  const unfoldedNoteEl = document.getElementById("unfoldedNote");
  const noteTextEl = document.getElementById("noteText");
  const noteWaBtnEl = document.getElementById("noteWaBtn");
  const btnShakeJarEl = document.getElementById("btnShakeJar");
  const btnMotionPermEl = document.getElementById("btnMotionPerm");
  let isJarBusy = false;

  function triggerJarShake() {
    if (isJarBusy || validBilete.length === 0) return;
    isJarBusy = true;
    btnShakeJarEl.disabled = true;

    if (navigator.vibrate) {
      try { navigator.vibrate([30, 50, 30, 50, 40]); } catch { }
    }

    unfoldedNoteEl.classList.add("hidden");
    flyingNoteEl.classList.remove("animate-out");

    jarVisualEl.classList.remove("is-shaking", "is-opening");
    void jarVisualEl.offsetWidth;
    jarVisualEl.classList.add("is-shaking");

    setTimeout(() => {
      jarVisualEl.classList.add("is-opening");
      flyingNoteEl.classList.add("animate-out");
    }, 550);

    setTimeout(() => {
      const chosenNote = pickUniqueFromPool("bilet", validBilete);
      if (chosenNote) {
        markItemUnlocked("bilet", chosenNote);
        noteTextEl.textContent = `„${chosenNote}”`;
        noteWaBtnEl.href = buildWhatsAppUrl(
          `Bună! Am scuturat borcanul și mi-a picat bilețelul: „${chosenNote}” ♥`
        );
        unfoldedNoteEl.classList.remove("hidden");
      }

      jarVisualEl.classList.remove("is-shaking", "is-opening");
      flyingNoteEl.classList.remove("animate-out");
      btnShakeJarEl.disabled = false;
      isJarBusy = false;
    }, 1350);
  }

  btnShakeJarEl.addEventListener("click", triggerJarShake);
  jarVisualEl.addEventListener("click", triggerJarShake);
  jarVisualEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerJarShake();
    }
  });

  let lastShakeTime = 0;
  let lastAcc = { x: null, y: null, z: null };

  function handleDeviceMotion(event) {
    const acc = event.accelerationIncludingGravity || event.acceleration;
    if (!acc || acc.x === null) return;

    if (lastAcc.x !== null) {
      const delta =
        Math.abs(acc.x - lastAcc.x) +
        Math.abs(acc.y - lastAcc.y) +
        Math.abs(acc.z - lastAcc.z);

      const now = Date.now();
      if (delta > 18 && now - lastShakeTime > 2000) {
        lastShakeTime = now;
        triggerJarShake();
      }
    }
    lastAcc = { x: acc.x, y: acc.y, z: acc.z };
  }

  if (typeof window.DeviceMotionEvent !== "undefined") {
    if (typeof DeviceMotionEvent.requestPermission === "function") {
      btnMotionPermEl.classList.remove("hidden");
      btnMotionPermEl.addEventListener("click", async () => {
        try {
          const res = await DeviceMotionEvent.requestPermission();
          if (res === "granted") {
            window.addEventListener("devicemotion", handleDeviceMotion);
            btnMotionPermEl.textContent = "✓ Scuturatul telefonului este activ";
            setTimeout(() => btnMotionPermEl.classList.add("hidden"), 2000);
          } else {
            btnMotionPermEl.textContent = "⚠️ Permisiune refuzată (apasă pe borcan)";
          }
        } catch {
          btnMotionPermEl.textContent = "⚠️ Necesită HTTPS (apasă pe borcan)";
        }
      });
    } else {
      window.addEventListener("devicemotion", handleDeviceMotion);
    }
  }

  // ============================================================
  // 13. CERUL CU STEA CĂZĂTOARE (FĂ O DORINȚĂ — MAX 3 / ZI)
  // ============================================================
  const nightSkyEl = document.getElementById("nightSky");
  const skyPromptEl = document.getElementById("skyPrompt");
  const wishQuotaLabelEl = document.getElementById("wishQuotaLabel");
  const wishPanelEl = document.getElementById("wishPanel");
  const wishChipsEl = document.getElementById("wishChips");
  const wishInputEl = document.getElementById("wishInput");
  const btnSendWishEl = document.getElementById("btnSendWish");
  const lastWishBoxEl = document.getElementById("lastWishBox");
  const DAILY_WISH_LIMIT = 3;

  for (let i = 0; i < 24; i++) {
    const dot = document.createElement("span");
    dot.className = "twinkle-star";
    dot.style.left = `${4 + Math.random() * 92}%`;
    dot.style.top = `${8 + Math.random() * 84}%`;
    dot.style.animationDuration = `${1.8 + Math.random() * 2.5}s`;
    dot.style.animationDelay = `${-Math.random() * 3}s`;
    nightSkyEl.appendChild(dot);
  }

  const wishSuggestions = Array.isArray(SUGESTII_DORINTE) ? SUGESTII_DORINTE : [];
  wishSuggestions.forEach((text) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "wish-chip";
    chip.textContent = text;
    chip.addEventListener("click", () => {
      wishInputEl.value = text;
      wishInputEl.focus();
    });
    wishChipsEl.appendChild(chip);
  });

  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  function getWishState() {
    const today = getTodayKey();
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_PREFIX + "wishes")) || {};
      return {
        date: today,
        countToday: raw.date === today && typeof raw.countToday === "number" ? raw.countToday : 0,
        lastWish: typeof raw.lastWish === "string" ? raw.lastWish : ""
      };
    } catch {
      return { date: today, countToday: 0, lastWish: "" };
    }
  }

  function saveWishState(st) {
    try {
      localStorage.setItem(STORAGE_PREFIX + "wishes", JSON.stringify(st));
    } catch { }
  }

  function syncWishUI() {
    const st = getWishState();
    const remaining = Math.max(0, DAILY_WISH_LIMIT - st.countToday);

    if (remaining > 0) {
      wishQuotaLabelEl.textContent = `Mai ai ${remaining} ${remaining === 1 ? "stea norocoasă" : "stele norocoase"} azi`;
      skyPromptEl.textContent = "✨ Atinge cerul ca să chemi o stea căzătoare...";
    } else {
      wishQuotaLabelEl.textContent = "Ai folosit toate cele 3 stele de azi ♥ Revino mâine!";
      skyPromptEl.textContent = "🌙 Stelele de azi au fost prinse ♥";
      wishPanelEl.classList.add("hidden");
    }

    if (st.lastWish) {
      lastWishBoxEl.innerHTML = `Ultima ta dorință trimisă către stele: <strong>„${escapeHtml(st.lastWish)}”</strong>`;
      lastWishBoxEl.classList.remove("hidden");
    } else {
      lastWishBoxEl.classList.add("hidden");
    }
  }

  function spawnShootingStar(e) {
    const st = getWishState();
    if (st.countToday >= DAILY_WISH_LIMIT) {
      syncWishUI();
      return;
    }

    if (navigator.vibrate) {
      try { navigator.vibrate([20, 40, 30]); } catch { }
    }

    const rect = nightSkyEl.getBoundingClientRect();
    const clientX = e && e.clientX ? e.clientX : rect.left + rect.width * 0.72;
    const clientY = e && e.clientY ? e.clientY : rect.top + rect.height * 0.25;

    const star = document.createElement("div");
    star.className = "shooting-star";
    star.style.left = `${Math.max(40, Math.min(rect.width - 20, clientX - rect.left))}px`;
    star.style.top = `${Math.max(12, Math.min(rect.height - 45, clientY - rect.top))}px`;
    nightSkyEl.appendChild(star);
    setTimeout(() => star.remove(), 900);

    skyPromptEl.textContent = "🌠 Ai prins o stea! Scrie-ți dorința mai jos:";
    wishPanelEl.classList.remove("hidden");
    setTimeout(() => wishInputEl.focus(), 250);
  }

  nightSkyEl.addEventListener("click", spawnShootingStar);
  nightSkyEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      spawnShootingStar(null);
    }
  });

  wishInputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      btnSendWishEl.click();
    }
  });

  btnSendWishEl.addEventListener("click", () => {
    const text = wishInputEl.value.trim();
    if (!text) {
      wishInputEl.focus();
      return;
    }

    const st = getWishState();
    if (st.countToday >= DAILY_WISH_LIMIT) {
      syncWishUI();
      return;
    }

    st.countToday += 1;
    st.lastWish = text;
    saveWishState(st);

    wishInputEl.value = "";
    wishPanelEl.classList.add("hidden");
    syncWishUI();

    const waUrl = buildWhatsAppUrl(`✨ Am prins o stea căzătoare și mi-am pus o dorință: „${text}” ♥`);
    const win = window.open(waUrl, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = waUrl;
  });

  syncWishUI();

  // ============================================================
  // 14. EASTER EGG-URI & MOMENTE SPECIALE AUTOMATE
  // ============================================================
  const heartRainLayerEl = document.getElementById("heartRainLayer");

  function triggerHeartRain(durationMs) {
    const icons = ["♥", "💖", "💕", "💓", "💗", "✨"];
    const start = Date.now();

    const rainInterval = setInterval(() => {
      if (Date.now() - start > durationMs) {
        clearInterval(rainInterval);
        return;
      }
      for (let i = 0; i < 4; i++) {
        const drop = document.createElement("span");
        drop.className = "rain-heart";
        drop.textContent = icons[Math.floor(Math.random() * icons.length)];
        drop.style.left = `${Math.random() * 96}%`;
        drop.style.fontSize = `${16 + Math.random() * 16}px`;
        const fallDur = 1.6 + Math.random() * 1.4;
        drop.style.animationDuration = `${fallDur}s`;
        heartRainLayerEl.appendChild(drop);
        setTimeout(() => drop.remove(), fallDur * 1000 + 100);
      }
    }, 110);
  }

  // Secret #1: 7 atingeri rapide pe insigna de salut ("Bună, Criss ♥")
  let greetingTapCount = 0;
  let lastGreetingTap = 0;

  greetingPillEl.addEventListener("click", () => {
    const now = Date.now();
    if (now - lastGreetingTap > 2200) {
      greetingTapCount = 0;
    }
    lastGreetingTap = now;
    greetingTapCount += 1;

    if (navigator.vibrate) {
      try { navigator.vibrate(20); } catch { }
    }

    if (greetingTapCount >= 7) {
      greetingTapCount = 0;
      if (navigator.vibrate) {
        try { navigator.vibrate([100, 90, 100, 380, 100, 90, 100]); } catch { }
      }
      triggerHeartRain(3000);
      unlockSecret("secret_salut_7", true);
    }
  });

  // Secret #2: Dublu-tap pe textul din subsol ("Făcut special pentru Criss ♥")
  const secretFooterEl = document.getElementById("secretFooter");
  let lastFooterTap = 0;

  secretFooterEl.addEventListener("click", () => {
    const now = Date.now();
    if (now - lastFooterTap < 650) {
      lastFooterTap = 0;
      if (navigator.vibrate) {
        try { navigator.vibrate([35, 50, 70]); } catch { }
      }
      unlockSecret("secret_footer_dublu", true);
    } else {
      lastFooterTap = now;
    }
  });

  // Secret #3 (Ora Oglindă) & Secret #4 (Data de 15 a fiecărei luni)
  const anniversaryBannerEl = document.getElementById("anniversaryBanner");
  const anniversaryTextEl = document.getElementById("anniversaryText");
  const magicBannerEl = document.getElementById("magicBanner");
  const magicTextEl = document.getElementById("magicText");
  const magicHoursList = Array.isArray(ORE_MAGICE) ? ORE_MAGICE : ["21:11", "15:06", "00:00"];
  let lastShownMagicMinute = "";

  function checkTimeAndDateSecrets() {
    const now = new Date();

    // Verificare data de 15 a lunii (Aniversare lunară automată)
    if (now.getDate() === 15) {
      document.body.classList.add("is-anniversary-day");
      const totalMonths =
        (now.getFullYear() - startDate.getFullYear()) * 12 +
        (now.getMonth() - startDate.getMonth());

      if (totalMonths > 0) {
        anniversaryTextEl.textContent = `La mulți ani pentru încă o lună împreună! 🥂 (${totalMonths} luni de iubire)`;
      } else {
        anniversaryTextEl.textContent = "La mulți ani pentru încă o lună împreună! 🥂";
      }
      anniversaryBannerEl.classList.remove("hidden");
      unlockSecret("secret_ziua_15", false);
    } else {
      document.body.classList.remove("is-anniversary-day");
      anniversaryBannerEl.classList.add("hidden");
    }

    // Verificare Ora Oglindă (11:11, 15:06, 22:22)
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const currentHHMM = `${hh}:${mm}`;

    if (magicHoursList.includes(currentHHMM)) {
      magicTextEl.textContent = `Ai prins ora noastră magică (${currentHHMM})! Fă-ți o dorință acum ✨`;
      magicBannerEl.classList.remove("hidden");

      const minuteStamp = `${getTodayKey()}_${currentHHMM}`;
      const isFirstTimeThisMinute = lastShownMagicMinute !== minuteStamp;
      lastShownMagicMinute = minuteStamp;
      unlockSecret("secret_ora_magica", isFirstTimeThisMinute);
    } else {
      magicBannerEl.classList.add("hidden");
    }
  }

  checkTimeAndDateSecrets();
  setInterval(checkTimeAndDateSecrets, 15000);

  // Pornim în starea sigilată de suspans
  renderSealedState();
})();