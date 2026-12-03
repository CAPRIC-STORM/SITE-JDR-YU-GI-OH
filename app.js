(() => {
  "use strict";

  const data = window.VESPER_FORMATS;
  const main = document.querySelector("#main");
  const formatLinks = document.querySelectorAll("[data-format]");
  const mapLink = document.querySelector("#map-link");
  const cards = new Map(window.VESPER_CARD_SECTIONS.flat().map(([id,en,fr,cid,type,extra,points,hatCap,genesys,hat,withheld,families]) =>
    [id, {id,en,fr,cid,type,extra,points,hatCap,genesys,hat,withheld,families}]));
  const allCards = [...cards.values()].sort((a,b) => a.fr.localeCompare(b.fr,"fr"));
  const families = new Map(data.families.map(family => [family.name, family]));
  const excluded = data.families.filter(family => family.exclusion);
  const genericCards = allCards.filter(card => !card.families.length);
  const NF = new Intl.NumberFormat("fr");
  const formatInfo = {
    genesys: { name:"Genesys", native:"Genesys", caption:"TCG contemporain", accent:"var(--coral)",
      text:"Les familles récentes côtoient les classiques. Fusion, Rituel, Synchro et Xyz, avec le barème de 100 points et les exclusions de Vesper." },
    hat: { name:"HAT", native:"HAT 01.04.2014", caption:"Rétro · Été 2014", accent:"var(--mint)",
      text:"Retrouvez les duels de la fin de ZEXAL, avec la banlist d’avril 2014 et le pool du HAT historique." }
  };
  const pages = {archetypes:"Archétypes", pnj:"Decks PNJ", reserve:"Réserve de départ", generiques:"Récompenses MJ", regles:"Règles", banlist:"Restrictions", exclusions:"Exclusions", attributions:"Attributions"};
  const $ = selector => main.querySelector(selector);
  const escape = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ch]);
  const normalize = value => String(value ?? "").normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/’/g,"'").trim();
  const href = (mode, page, child = "") => "#" + mode + "/" + page + (child ? "/" + encodeURIComponent(child) : "");
  const tag = (label,kind = "") => `<span class="tag ${kind}">${escape(label)}</span>`;
  const action = (url,label,kind = "") => `<a class="action ${kind}" href="${escape(url)}">${escape(label)}</a>`;
  const external = (url,label) => `<a href="${escape(url)}" target="_blank" rel="noopener">${escape(label)}</a>`;
  const eyebrow = value => `<div class="eyebrow"><span class="mark" aria-hidden="true"></span>${escape(value)}</div>`;
  const heading = (context,title,description = "") => `<header class="page-head">${eyebrow(context)}<h1>${escape(title)}</h1>${description ? `<p>${escape(description)}</p>` : ""}</header>`;
  const familyName = family => family.label || family.name;
  const neuron = (cid,name) => external("https://www.db.yugioh-card.com/yugiohdb/card_search.action?ope=2&request_locale=fr&cid=" + cid,name);
  const cardName = card => neuron(card.cid,card.fr) +
    (card.fr === card.en ? "" : `<small lang="en">${escape(card.en)}</small>`);

  function incompleteTheme(profile) {
    return !profile.monsters || (profile.locked >= 4 && profile.extra === 0);
  }

  function familyState(family,mode) {
    const profile = family[mode];
    if (mode === "genesys" && family.exclusion) return "excluded";
    if (!profile.main && !profile.extra) return "outside";
    if (profile.capacity < 40) return "reserve";
    return incompleteTheme(profile) ? "limited" : "ready";
  }

  const states = {
    ready:["Deck familial","good"],
    reserve:["Départ avec réserve","gold"],
    limited:["Thème incomplet","soft"],
    outside:["Hors format","warn"],
    excluded:["Exclu de Vesper","warn"]
  };

  function cardReason(card,mode,forReward = false) {
    if (card[mode] === "release") return "Sortie après le pool HAT";
    if (card[mode] === "mechanic") return "Lien ou Pendule hors format";
    if (card[mode] === "ban") return "Interdite par la banlist HAT";
    if (mode === "genesys" && card.families.some(name => families.get(name)?.exclusion)) return "Archétype exclu de Vesper";
    if (forReward && card.withheld) return card.withheld + " · Vesper";
    return "";
  }

  const options = values => values.map(([value,label]) => `<option value="${escape(value)}">${escape(label)}</option>`).join("");
  const search = (label,placeholder) => `<label class="field wide">${label}<input id="search" type="search" placeholder="${placeholder}" autocomplete="off"></label>`;
  const select = (id,label,items) => `<label class="field">${label}<select id="${id}">${options(items)}</select></label>`;
  const table = (columns,rows) => `<div class="table-wrap"><table><thead><tr>${columns.map(name => `<th scope="col">${escape(name)}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>`;
  const cap = (card,mode) => mode === "genesys" ? `${card.points} pt${card.points === 1 ? "" : "s"}` : `${card.hatCap} ex.`;
  const cardSearch = card => normalize([card.fr,card.en,card.id].join(" "));
  const matches = (haystack,query) => query.split(/\s+/).every(word => haystack.includes(word));

  function catalogueControls(getItems,renderItems,pageSize) {
    let page = 0;
    const results = $("#catalog-results");
    const info = $("#catalog-count");
    const prev = $("#prev");
    const next = $("#next");
    function draw() {
      const items = getItems();
      const pages = Math.ceil(items.length / pageSize);
      results.innerHTML = items.length ? renderItems(items.slice(page * pageSize,(page + 1) * pageSize)) : `<div class="panel">Aucun résultat. Essaie un autre nom ou élargis les filtres.</div>`;
      info.textContent = NF.format(items.length) + (items.length === 1 ? " résultat" : " résultats") + (pages > 1 ? ` · Page ${page + 1} sur ${pages}` : "");
      prev.disabled = page <= 0;
      next.disabled = page + 1 >= pages;
    }
    $("#filters").addEventListener("input",() => { page = 0; draw(); });
    prev.addEventListener("click",() => { page -= 1; draw(); info.scrollIntoView({block:"center"}); });
    next.addEventListener("click",() => { page += 1; draw(); info.scrollIntoView({block:"center"}); });
    draw();
  }

  const results = `<p class="meta" id="catalog-count" role="status"></p><div id="catalog-results"></div>
    <div class="catalog-pagination"><button id="prev" class="action ghost compact" type="button">Page précédente</button><button id="next" class="action ghost compact" type="button">Page suivante</button></div>`;

  function stats(mode) {
    return {
      ready:data.families.filter(family => familyState(family,mode) === "ready").length,
      reserve:data.families.filter(family => familyState(family,mode) === "reserve").length
    };
  }

  function home() {
    main.innerHTML = `<section class="hero">
      <div class="hero-grid"></div><div class="hero-content">${eyebrow("Duel Academy · Île de Vesper")}
      <h1>LES ÉCHOS <span>DU VOILE</span></h1>
      <p>Un personnage, un archétype. Choisis le format de ton duel, puis retrouve les cartes de ta famille et les récompenses que le MJ peut remettre.</p>
      <div class="hero-actions">${action(href("genesys","archetypes"),"Explorer Genesys")}${action(href("hat","archetypes"),"Explorer HAT","secondary")}${action("#carte","Carte de l’île","ghost")}</div></div>
      <div class="hero-stamp"><b>◆</b> Les Échos du Voile</div></section>
      <section class="home-section"><div class="section-head"><h2>Choisis ton format</h2></div>
      <div class="grid two">${Object.entries(formatInfo).map(([key,format]) => {
        const total = stats(key);
        return `<a class="jump format-card" style="--accent:${format.accent}" href="${href(key,"archetypes")}">${tag(format.caption)}<h3>${format.name}</h3><p>${format.text}</p><strong>${NF.format(total.ready)} archétypes autonomes <span aria-hidden="true">→</span></strong></a>`;
      }).join("")}</div></section>
      <section class="home-section npc-home"><div><h2>Affronte les Sept Rois</h2>
        <p>Prépare un duel d’introduction avec les PNJ du campus ou fais entrer un champion de l’Académie. Tous leurs decks sont prêts à importer dans Omega.</p></div>
        <div class="actions">${action(href("genesys","pnj"),"PNJ Genesys")}${action(href("hat","pnj"),"PNJ HAT","secondary")}</div></section>
      <section class="home-section"><div class="section-head"><h2>La règle de Vesper</h2></div>
      <div class="grid three">
        <article class="panel"><h3>Ta famille</h3><p>Toutes les cartes légales de ton archétype sont accessibles dès que tu le choisis.</p></article>
        <article class="panel"><h3>Tes génériques</h3><p>Si ton archétype est court, compose ta réserve Early et Inter. Le MJ peut aussi t’offrir des génériques après un duel.</p></article>
        <article class="panel"><h3>Ton duel</h3><p>Joue et vérifie tes decks dans YGO Omega. Les scènes RP se jouent sur Roll20.</p></article>
      </div></section>`;
  }

  const modeNavigation = (mode,page) => `<nav class="mode-nav" aria-label="Sections du format">${Object.entries(pages)
    .filter(([key]) => mode === "genesys" || key !== "exclusions")
    .map(([key,label]) => `<a href="${href(mode,key)}"${key === page ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>`;

  function formatHead(mode,page,title,description) {
    return modeNavigation(mode,page) + heading(formatInfo[mode].caption,title,description);
  }

  function familyIndex(mode) {
    const total = stats(mode);
    main.innerHTML = formatHead(mode,"archetypes","Archétypes " + formatInfo[mode].name,
      `${NF.format(total.ready)} thèmes capables d’atteindre 40 cartes en famille, ${NF.format(total.reserve)} à compléter avec la réserve Early et Inter.`) +
      `<div class="form-row" id="filters">
      ${search("Chercher un archétype","Ex. HÉROS, Blackwing, Bujin…")}
      ${select("state","Disponibilité",[
        ["represented","Tous les thèmes représentés"],["ready","Deck familial"],["reserve","Départ avec réserve"],
        ["limited","Thème incomplet"],["outside","Hors format"],...(mode === "genesys" ? [["excluded","Exclus de Vesper"]] : [])
      ])}${select("sort","Trier par",[["alpha","Nom A–Z"],["main","Plus de cartes pour le Main Deck"]])}</div>
      <p class="catalog-hint">Les fiches indiquent les cartes de Main et d’Extra Deck. ${action(href(mode,"reserve"),"Voir la réserve Early et Inter","ghost compact")}</p>${results}`;
    const searchable = data.families.map(family => ({family,state:familyState(family,mode),search:normalize([family.name,family.label,...family.aliases].join(" "))}));
    catalogueControls(() => {
      const state = $("#state").value;
      const query = normalize($("#search").value);
      const items = searchable.filter(entry => (state === "represented" ? entry.state !== "outside" : entry.state === state) && matches(entry.search,query));
      const rank = ["ready","reserve","limited","excluded","outside"];
      const comparison = (a,b) => rank.indexOf(a.state) - rank.indexOf(b.state) || familyName(a.family).localeCompare(familyName(b.family),"fr");
      if ($("#sort").value === "main") return items.sort((a,b) => b.family[mode].main - a.family[mode].main || comparison(a,b));
      return items.sort(comparison);
    }, items => `<div class="card-grid">${items.map(({family,state}) => {
      const info = family[mode];
      return `<a class="family catalog-family" href="${href(mode,"archetypes",family.name)}"><div class="family-body">
        <div class="tags">${tag(...states[state])}${state === "reserve" && incompleteTheme(info) ? tag(...states.limited) : ""}</div>
        <h3>${escape(familyName(family))}</h3>
        ${family.label && family.label !== family.name ? `<small lang="en">${escape(family.name)}</small>` : ""}
        <p>${info.main} cartes Main · ${info.extra} Extra</p>
        ${state === "reserve" ? `<small>Au moins ${40 - info.capacity} places à compléter</small>` : ""}
      </div></a>`;
    }).join("")}</div>`,24);
  }

  const familyStatusText = {
    ready:"La famille peut remplir les 40 places du Main Deck avec ses propres cartes.",
    limited:"Le thème manque de monstres de Main Deck ou perd ses options d’Extra Deck dans ce format.",
    outside:"Le pool de cette famille se trouve hors des limites du format."
  };
  function familyDetail(mode,family) {
    const state = familyState(family,mode);
    const profile = family[mode];
    const all = family.cards.map(id => cards.get(id)).sort((a,b) => a.extra - b.extra || a.fr.localeCompare(b.fr,"fr"));
    const legal = all.filter(card => !cardReason(card,mode));
    const unavailable = all.filter(card => cardReason(card,mode));
    const explanation = state === "excluded" ? family.exclusion.reason :
      state === "reserve" ? `En jouant le maximum d’exemplaires de ta famille, il te reste ${40 - profile.capacity} places de Main Deck à compléter avec la réserve.` : familyStatusText[state];
    main.innerHTML = formatHead(mode,"archetypes",familyName(family),family.label ? family.name : "") +
      `<div class="family-intro panel${family.art ? "" : " no-art"}"><div>
        <div class="tags">${tag(...states[state])}${state === "reserve" && incompleteTheme(profile) ? tag(...states.limited) : ""}${family.era ? tag(family.era) : ""}</div>
        <p class="family-explanation">${escape(explanation)}</p>
        ${state === "reserve" && incompleteTheme(profile) ? `<p>${familyStatusText.limited}</p>` : ""}
        ${family.hook ? `<p>${escape(family.hook)}</p>` : ""}
        <div class="actions">${state === "reserve" ? action(href(mode,"reserve",family.name),"Choisir mes cartes de réserve","compact") : ""}
          ${action(href(mode,"archetypes"),"Retour aux archétypes","secondary compact")}
          ${family.exclusion && mode === "genesys" ? action(href(mode,"exclusions"),"Voir les exclusions","ghost compact") : ""}
        </div></div>${family.art ? `<img alt="" src="assets/ace-${escape(family.art)}.webp">` : ""}</div>
      ${legal.length ? `<h2 class="subhead">Cartes de la famille</h2>
        <p class="meta">${profile.main} noms en Main Deck, ${profile.extra} en Extra Deck. Le pool de la famille fournit jusqu’à ${profile.capacity} exemplaires parmi lesquels construire le Main Deck.</p>
        ${cardTable(legal,mode,false)}` : ""}
      ${unavailable.length ? `<details${!legal.length ? " open" : ""}><summary>${unavailable.length} cartes indisponibles en ${formatInfo[mode].name}</summary><div class="detail-body">${cardTable(unavailable,mode,true)}</div></details>` : ""}`;
  }

  function cardTable(items,mode,showStatus,forReward = false) {
    return table(["Carte","Type",mode === "genesys" ? "Barème" : "Limite",...(showStatus ? [forReward ? "Récompense MJ" : "Statut"] : [])],items.map(card => {
      const reason = cardReason(card,mode,forReward);
      return `<tr><td>${cardName(card)}</td><td class="cell-nowrap">${escape(card.type)}<small>${card.extra ? "Extra Deck" : "Main Deck"}</small></td>
        <td class="cell-nowrap">${card[mode] && card[mode] !== "ban" ? "—" : cap(card,mode)}</td>
        ${showStatus ? `<td>${reason ? tag(forReward ? "Non attribuable" : "Indisponible","warn") + `<small>${escape(reason)}</small>` : tag(forReward ? "Attribuable" : "Disponible","good")}</td>` : ""}</tr>`;
    }).join(""));
  }

  const campus = window.VESPER_CAMPUS;
  const genericByEnglishName = new Map(genericCards.map(card => [card.en,card]));
  const reserveMax = { Early:2, Inter:1 };
  const interTotal = 4;
  const reserveUseByRole = {
    Pression:"combat", Défense:"combat", Combat:"combat",
    Retrait:"answers", Interruption:"answers", Relance:"recovery"
  };
  const useChoices = entries => [["","Tous les besoins"],...Object.entries(campus.cardUses)
    .filter(([use]) => entries.some(entry => entry.uses.includes(use)))];

  function reserveCards(mode) {
    return Object.entries(campus.reserve).flatMap(([tier,entries]) => entries.flatMap(([name,role,reason,use]) => {
      const card = genericByEnglishName.get(name);
      if (!card || card.extra || cardReason(card,mode,true)) return [];
      const limit = Math.min(reserveMax[tier],mode === "hat" ? card.hatCap : 3);
      const genericUse = reserveUseByRole[role];
      const uses = [...new Set([use,genericUse].filter(Boolean))];
      return [{card,tier,role,reason,limit,uses}];
    }));
  }

  function reservePage(mode,requestedFamily) {
    const pool = reserveCards(mode);
    const byId = new Map(pool.map(entry => [entry.card.id,entry]));
    const eligible = data.families.filter(family => familyState(family,mode) === "reserve")
      .sort((a,b) => familyName(a).localeCompare(familyName(b),"fr"));
    const byName = new Map(eligible.map(family => [family.name,family]));
    const key = "vesper-reserve-v1-" + mode;
    let records = {};
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved && typeof saved === "object" && !Array.isArray(saved)) records = saved;
    } catch {}
    let family = null;
    let familyCopies = 0;
    let picks = new Map();

    main.innerHTML = formatHead(mode,"reserve","Réserve de départ " + formatInfo[mode].name,
      `${pool.length} génériques Early et Inter choisis pour compléter le Main Deck d’un archétype court. Choisis ce qui manque à ton deck.`) +
      `<section class="reserve-intro grid two" aria-label="Niveaux de la réserve">
        <article class="panel reserve-tier early"><h2>Early</h2><p>Des monstres simples, des réponses en combat et du retrait ciblé. Jusqu’à deux exemplaires par nom.</p></article>
        <article class="panel reserve-tier inter"><h2>Inter</h2><p>Des interruptions et des relances plus flexibles. Un exemplaire par nom, quatre cartes Inter au total.</p></article>
      </section>
      <div class="reserve-layout">
        <section class="reserve-cards">
          <div class="form-row" id="filters">
            ${select("card-use","Besoin du deck",useChoices(pool))}
            ${select("tier","Niveau",[["","Early et Inter"],["Early","Early"],["Inter","Inter"]])}
            ${select("type","Type",[["","Tous les types"],["Monstre","Monstres"],["Magie","Magies"],["Piège","Pièges"]])}
            ${search("Chercher dans la réserve","Nom français, anglais ou passcode")}
          </div>${results}
        </section>
        <aside class="panel reserve-summary" aria-labelledby="reserve-summary-title">
          <h2 id="reserve-summary-title">Ma sélection</h2>
          ${select("starter-family","Mon archétype",[["","Choisis un archétype"],...eligible.map(f => [f.name,familyName(f)])])}
          <p id="starter-profile" class="meta"></p>
          <label class="field" id="starter-copies-field" hidden>Exemplaires de famille prévus dans le Main<input id="starter-copies" type="number" step="1" inputmode="numeric"></label>
          <div id="starter-totals" class="reserve-counts" role="status"></div>
          <div id="starter-list"></div>
          <p id="starter-message" class="meta" role="status"></p>
          <div class="reserve-buttons">
            <button id="starter-copy" class="action secondary compact" type="button" disabled>Copier ma sélection</button>
            <button id="starter-clear" class="action ghost compact" type="button" disabled>Vider</button>
          </div>
        </aside>
      </div>
      <details class="reserve-usage"><summary>Utiliser la réserve en campagne</summary><div class="detail-body">
        <p>Les cartes de réserve sont disponibles gratuitement pour les thèmes dont le pool familial ne suffit pas. Construis d’abord ton noyau familial, puis complète les places manquantes jusqu’à 40 cartes de Main Deck. Les cartes reçues en RP peuvent remplacer des cartes de réserve.</p>
        <p>${mode === "genesys" ? "Les points indiqués s’ajoutent à ceux de ton Main et de ton Extra Deck dans Omega." : "Les plafonds de la liste HAT continuent de s’appliquer."} Monte et vérifie ton deck dans YGO Omega.</p>
      </div></details>`;

    const familySelect = $("#starter-family");
    const copyField = $("#starter-copies-field");
    const copyInput = $("#starter-copies");
    const messages = $("#starter-message");
    const availableSlots = () => family ? 40 - familyCopies : 0;
    function tally() {
      let count = 0;
      let inter = 0;
      let points = 0;
      for (const [id,amount] of picks) {
        const entry = byId.get(id);
        count += amount;
        inter += entry.tier === "Inter" ? amount : 0;
        points += entry.card.points * amount;
      }
      return {count,inter,points};
    }

    function persist() {
      if (!family) return;
      records = {...records,[family.name]:{familyCopies,picks:[...picks]}};
      try { localStorage.setItem(key,JSON.stringify(records)); } catch {}
    }

    function drawSelection() {
      const {count,inter,points} = tally();
      const slots = availableSlots();
      $("#starter-totals").innerHTML = family ? `<strong>${count} / ${slots} places de réserve</strong>
        <span>${inter} / ${interTotal} Inter${mode === "genesys" ? ` · ${points} pts Genesys dans la réserve` : ""}</span>` : "";
      $("#starter-list").innerHTML = picks.size ? `<ul class="reserve-picks">${[...picks].map(([id,amount]) => {
        const name = escape(byId.get(id).card.fr);
        return `<li><span>${amount} × ${name}</span><button class="remove-pick" type="button" data-remove="${id}" aria-label="Retirer ${name}">×</button></li>`;
      }).join("")}</ul>` : "";
      $("#starter-copy").disabled = !picks.size;
      $("#starter-clear").disabled = !picks.size;
      for (const control of main.querySelectorAll("[data-pick]")) {
        control.disabled = !family;
        control.value = String(picks.get(Number(control.dataset.pick)) || 0);
      }
    }

    function loadFamily(name) {
      family = byName.get(name) || null;
      familySelect.value = family?.name || "";
      picks = new Map();
      messages.textContent = "";
      copyField.hidden = !family;
      const maximum = family?.[mode].capacity || 0;
      const minimum = maximum ? 1 : 0;
      const saved = family ? Object.hasOwn(records,family.name) && records[family.name] : null;
      familyCopies = Number.isInteger(saved?.familyCopies)
        ? Math.max(minimum,Math.min(maximum,saved.familyCopies)) : maximum;
      copyInput.min = minimum;
      copyInput.max = maximum;
      copyInput.value = familyCopies;
      copyInput.disabled = !maximum;
      if (Array.isArray(saved?.picks)) {
        for (const pair of saved.picks) {
          if (!Array.isArray(pair)) continue;
          const [id,amount] = pair;
          const entry = byId.get(id);
          const current = tally();
          if (entry && !picks.has(id) && Number.isInteger(amount) && amount >= 1 && amount <= entry.limit &&
            current.count + amount <= availableSlots() && (entry.tier !== "Inter" || current.inter + amount <= interTotal)) {
            picks.set(id,amount);
          }
        }
      }
      $("#starter-profile").textContent = family
        ? maximum ? `Le pool de ta famille fournit au plus ${maximum} exemplaires de Main Deck.` :
          "Ce thème n’a que des cartes d’Extra Deck dans ce format. Joue au moins une carte de ta famille dans l’Extra Deck."
        : "Choisis un archétype court pour composer ta réserve.";
      drawSelection();
    }

    const searchable = pool.map(entry => ({...entry,searchText:cardSearch(entry.card)}));
    catalogueControls(() => {
      const use = $("#card-use").value;
      const tier = $("#tier").value;
      const type = $("#type").value;
      const query = normalize($("#search").value);
      return searchable.filter(entry => (!tier || entry.tier === tier) &&
        (!use || entry.uses.includes(use)) && (!type || entry.card.type === type) &&
        matches(entry.searchText,query));
    }, items => {
      const columns = ["Carte","Rôle",...(mode === "genesys" ? ["Pts / ex."] : []),"Mon choix"];
      const rows = items.map(({card,tier,role,reason,limit}) => `<tr>
        <td>${cardName(card)}<small>${card.type}</small></td>
        <td>${tag(tier,tier === "Early" ? "good" : "gold")} <strong>${escape(role)}</strong><small>${escape(reason)}</small></td>
        ${mode === "genesys" ? `<td class="cell-nowrap">${cap(card,mode)}</td>` : ""}
        <td><select class="pick-control" data-pick="${card.id}" aria-label="Quantité · ${escape(card.fr)}" ${family ? "" : "disabled"}>
          ${Array.from({length:limit + 1},(_,value) => `<option value="${value}"${value === (picks.get(card.id) || 0) ? " selected" : ""}>${value}</option>`).join("")}
        </select></td></tr>`).join("");
      return table(columns,rows);
    },16);

    familySelect.addEventListener("change",() => {
      loadFamily(familySelect.value);
      history.replaceState(null,"",href(mode,"reserve",family?.name));
    });

    copyInput.addEventListener("change",() => {
      const value = copyInput.valueAsNumber;
      if (!copyInput.checkValidity() || !Number.isInteger(value) || tally().count > 40 - value) {
        copyInput.value = familyCopies;
        messages.textContent = "Réduis ta sélection de réserve ou choisis un nombre d’exemplaires dans la plage indiquée.";
        return;
      }
      messages.textContent = "";
      familyCopies = value;
      persist();
      drawSelection();
    });

    $("#catalog-results").addEventListener("change",event => {
      const {target} = event;
      const id = Number(target.dataset.pick);
      const entry = byId.get(id);
      if (!family || !entry) return;
      const value = Number(target.value);
      if (!Number.isInteger(value) || value < 0 || value > entry.limit) return;
      const previous = picks.get(id) || 0;
      const totals = tally();
      const delta = value - previous;
      if (totals.count + delta > availableSlots() || (entry.tier === "Inter" && totals.inter + delta > interTotal)) {
        target.value = previous;
        messages.textContent = totals.count + delta > availableSlots()
          ? "Toutes tes places de réserve sont prises." : "Ta réserve contient déjà quatre cartes Inter.";
        return;
      }
      if (value) picks.set(id,value);
      else picks.delete(id);
      messages.textContent = "";
      persist();
      drawSelection();
    });

    $("#starter-list").addEventListener("click",event => {
      const button = event.target.closest("[data-remove]");
      if (!button) return;
      picks.delete(Number(button.dataset.remove));
      persist();
      drawSelection();
      (main.querySelector("[data-remove]") || (copyInput.disabled ? familySelect : copyInput)).focus();
    });

    $("#starter-clear").addEventListener("click",() => {
      picks.clear();
      messages.textContent = "";
      persist();
      drawSelection();
      familySelect.focus();
    });

    $("#starter-copy").addEventListener("click",async () => {
      const text = [`${familyName(family)} · Réserve ${formatInfo[mode].name}`,
        ...[...picks].map(([id,amount]) => `${amount}x ${byId.get(id).card.en}`)].join("\n");
      try {
        await navigator.clipboard.writeText(text);
        messages.textContent = "Sélection copiée.";
      } catch {
        const copy = document.createElement("textarea");
        copy.readOnly = true;
        copy.setAttribute("aria-label","Sélection à copier");
        copy.value = text;
        messages.replaceChildren(copy);
        copy.focus();
        copy.select();
      }
    });

    loadFamily(requestedFamily);
  }


  function genericIndex(mode) {
    const curated = Object.entries(campus.rewards).flatMap(([use,choices]) => choices.flatMap(([name,reason]) => {
      const card = genericByEnglishName.get(name);
      return card && !cardReason(card,mode,true) ? [{card,uses:[use],reason}] : [];
    }));
    main.innerHTML = formatHead(mode,"generiques","Récompenses de duel " + formatInfo[mode].name,
      `${curated.length} génériques conseillés. Choisis ce qui aiderait le deck du joueur, puis prépare son attribution.`) +
      `<div class="form-row" id="filters">${search("Chercher une carte","Nom français, anglais ou passcode")}
      ${select("availability","Liste",[
        ["pick","Sélection conseillée"],["yes","Catalogue · Attribuables"],["no","Catalogue · Non attribuables"]
      ])}${select("card-use","Besoin du deck",useChoices(curated))}
      ${select("type","Type",[["","Tous les types"],...["Monstre","Magie","Piège","Fusion","Rituel","Synchro","Xyz","Lien","Pendule"].map(type => [type,type])])}</div>
      <p class="catalog-hint">Pour vérifier une autre carte, ouvre le catalogue. Chaque carte remise correspond à un exemplaire.</p>${results}`;
    const recommendations = curated.map(entry => ({...entry,text:cardSearch(entry.card)}));
    const searchable = genericCards.map(card => ({card,text:cardSearch(card),allowed:!cardReason(card,mode,true)}));
    const useFilter = $("#card-use");
    catalogueControls(() => {
      const status = $("#availability").value;
      const type = $("#type").value;
      const query = normalize($("#search").value);
      useFilter.disabled = status !== "pick";
      const pool = status === "pick" ? recommendations : searchable.filter(entry => entry.allowed === (status === "yes"));
      return pool.filter(({card,text,uses}) => (!type || card.type === type) && matches(text,query) &&
        (!uses || !useFilter.value || uses.includes(useFilter.value)));
    }, items => {
      const columns = ["Carte","Type",mode === "genesys" ? "Barème" : "Limite","Récompense MJ"];
      return table(columns,items.map(({card,reason}) => {
        const restriction = cardReason(card,mode,true);
        const detail = reason ? `<small>${escape(reason)}</small>` : "";
        const award = restriction ? tag("Non attribuable","warn") + `<small>${escape(restriction)}</small>`
          : action(href(mode,"attributions",String(card.id)),"Préparer l’attribution","secondary compact");
        return `<tr><td>${cardName(card)}${detail}</td>
          <td class="cell-nowrap">${escape(card.type)}<small>${card.extra ? "Extra Deck" : "Main Deck"}</small></td>
          <td class="cell-nowrap">${card[mode] && card[mode] !== "ban" ? "—" : cap(card,mode)}</td><td>${award}</td></tr>`;
      }).join(""));
    },16);
  }

  function exclusions() {
    main.innerHTML = formatHead("genesys","exclusions","Exclusions Genesys",
      "Cinq archétypes sont écartés au lancement de Vesper. Leurs cartes restent exclues même quand elles apparaissent sur la fiche d’une autre famille.") +
      `<div class="grid two">${excluded.map(family => `<article class="panel exclusion">
      <h3>${escape(familyName(family))}</h3><p>${escape(family.exclusion.reason)}</p>
      <div class="actions">${action(href("genesys","archetypes",family.name),"Voir les cartes","secondary compact")}${external(family.exclusion.source[1],family.exclusion.source[0])}</div>
      </article>`).join("")}</div>
      <div class="panel subhead"><h3>Les hybrides suivent la règle d’archétype</h3>
      <p>Un personnage choisit une seule fiche. Les résultats de Magistus / Fairy Tail ou de Witchcrafter / Magistus / Endymion concernent des assemblages de plusieurs familles. Witchcrafter reste accessible pour un personnage qui joue cette famille.</p>
      <p>Cette liste de campagne s’appuie sur les tournois de Houston et Orlando, les données d’Omega de novembre et la saison après la mise à jour Magnificent Maestros.</p>
      <div class="actions">${external("https://omega.duelistsunite.org/statistics?ladder=genesys","Ladder Genesys")}${external("https://yugiohblog.konami.com/2026/genesys/october-november-2026-genesys-recap/","Bilan Konami")}${external("https://yugiohblog.konami.com/2026/ycs/ycs-santiago-chile-genesys-winner/","Résultat de Santiago")}</div></div>`;
  }

  function restrictions(mode) {
    const genesys = mode === "genesys";
    main.innerHTML = formatHead(mode,"banlist",genesys ? "Barème Genesys" : "Banlist HAT",
      genesys ? "Le format Genesys d’Omega applique le plafond de 100 points. Chaque exemplaire compte pour sa valeur, avec un maximum de trois par nom. Les Liens et Pendules sont exclus." :
      "Dans Omega, sélectionne HAT 01.04.2014. Le catalogue prend le pool de l’époque de Realm of Light, avec la liste d’avril 2014.") +
      `<p class="catalog-hint">${genesys ? external("https://www.yugioh-card.com/en/genesys/","Barème officiel Genesys") : external("https://img.yugioh-card.com/en/downloads/alt_format/2014-04-01.pdf","Banlist Konami du 1er avril 2014")}
      ${genesys ? " · " + action(href(mode,"exclusions"),"Exclusions Vesper","ghost compact") : ""}</p>
      <div class="form-row" id="filters">${search("Chercher une carte","Nom FR, EN ou passcode")}
      ${genesys ? select("limit","Barème",[["","Toutes les valeurs"],["100","100 points"],["20","20 points et plus"],["1","1 à 19 points"]]) :
      select("limit","Plafond",[["","Toutes les restrictions"],["0","Interdites"],["1","Limitées"],["2","Semi-limitées"]])}</div>${results}`;
    const official = allCards.filter(card => genesys ? card.points && !card.genesys : card.hatCap < 3 && (!card.hat || card.hat === "ban"));
    catalogueControls(() => {
      const limit = $("#limit").value;
      const query = normalize($("#search").value);
      return official.filter(card => matches(cardSearch(card),query) && (!limit || (genesys ?
        (limit === "100" ? card.points === 100 : limit === "20" ? card.points >= 20 : card.points < 20) :
        card.hatCap === Number(limit))));
    }, items => cardTable(items,mode,false),30);
  }

  function rules(mode) {
    const g = mode === "genesys";
    main.innerHTML = formatHead(mode,"regles","Jouer en " + formatInfo[mode].name,"Le format du duel est choisi dans YGO Omega. Les règles de Vesper déterminent les cartes auxquelles ton personnage a accès.") +
      `<div class="grid two"><article class="panel"><h3>Le duel dans Omega</h3>
      <ol><li>Dans le gestionnaire de decks, sélectionne <strong>${formatInfo[mode].native}</strong>.</li>
      <li>Crée une salle privée avec le même format et joue à 8 000 LP, en une manche. Main Deck de 40 à 60 cartes, Extra Deck jusqu’à 15 cartes, Side Deck vide.</li>
      <li>${g ? "Le maximum est de 100 points. Chaque exemplaire compte. Les Pendules et Liens sont indisponibles." : "Dans le HAT historique, le premier joueur pioche au premier tour et une seule Magie de Terrain reste active. Utilisez le pool de Realm of Light et la banlist d’avril 2014."}</li></ol>
      <div class="actions">${action(href(mode,"banlist"),g ? "Consulter le barème" : "Consulter la banlist","secondary compact")}${external("https://omega.duelistsunite.org/wiki/yu-gi-oh-formats","Guide Omega")}</div></article>
      <article class="panel"><h3>Les cartes de ton personnage</h3>
      <ol><li>Choisis un archétype du catalogue. Toutes les cartes légales de sa fiche sont accessibles immédiatement.</li>
      <li>Si ta famille ne peut pas remplir 40 places, choisis des cartes Early et Inter de la réserve pour compléter ton Main Deck jusqu’à 40 cartes. Garde des cartes de ta famille dans le deck.</li>
      <li>Le MJ peut offrir un exemplaire en RP à l’issue d’un duel. Tu peux jouer jusqu’à six exemplaires reçus en RP dans le Main et l’Extra Deck et les utiliser à la place de cartes de réserve. Aucun achat en RP. ${g ? "Les points Genesys servent uniquement au calcul du deck." : "Le plafond par nom suit la banlist d’avril."}</li></ol>
      <div class="actions">${action(href(mode,"reserve"),"Ouvrir la réserve de départ","compact")}${action(href(mode,"generiques"),"Consulter les récompenses","secondary compact")}</div></article></div>
      <div class="panel subhead"><h3>Lire les fiches</h3><p>« Deck familial » indique qu’un archétype atteint 40 cartes de Main Deck avec ses seuls exemplaires légaux. « Départ avec réserve » donne accès au choix Early et Inter. Les fiches indiquent aussi les thèmes qui perdent des monstres ou des options d’Extra Deck dans le format.</p></div>`;
  }

  function awards(mode,requestedCard) {
    const key = "duel-academy-vesper-grants-v1";
    const eligible = genericCards.filter(card => !cardReason(card,mode,true));
    const eligibleByName = new Map(eligible.flatMap(card => [
      [normalize(card.fr),card],[normalize(card.en),card],[String(card.id),card]
    ]));
    const read = () => {
      try {
        const entries = JSON.parse(localStorage.getItem(key));
        return Array.isArray(entries) ? entries : [];
      } catch {
        return [];
      }
    };
    const groups = [["current","Format actuel"],["previous","Archive Vesper"]];
    main.innerHTML = formatHead(mode,"attributions","Attributions du MJ","Les récompenses sont enregistrées dans ce navigateur. Utilise l’export texte pour les garder ou les partager sur Roll20.") +
      `<p class="catalog-hint">${action(href(mode,"generiques"),"Choisir une récompense","secondary compact")}</p>
      <form id="award-form" class="panel">
      <div class="form-row"><label class="field">Personnage<input name="player" required maxlength="80"></label>
      <label class="field">Référence du duel<input name="reference" required maxlength="100"></label>
      <label class="field wide">Carte remise<input name="card" list="eligible-cards" required autocomplete="off" placeholder="Nom FR, EN ou passcode"></label>
      <datalist id="eligible-cards"></datalist></div>
      <div class="form-row"><label class="field wide">Note RP<input name="note" maxlength="250"></label>
      <button class="action" type="submit">Enregistrer la récompense</button></div>
      <p id="award-status" role="status" class="meta"></p></form>
      <div class="catalog-toolbar subhead">${select("award-view","Afficher",groups)}<button type="button" class="action secondary compact" id="award-export">Exporter le registre</button></div><div id="award-table"></div>`;
    const form = $("#award-form");
    form.elements.card.value = eligibleByName.get(requestedCard)?.fr || "";
    const status = $("#award-status");
    const records = view => read().filter(entry => entry?.card && (view === "previous" ? !entry.mode : entry.mode === mode));
    const displayed = () => records($("#award-view").value);
    const displayCard = entry => cards.get(entry.card)?.fr || entry.cardName || String(entry.card);

    function draw() {
      const items = displayed().reverse();
      $("#award-export").disabled = !items.length;
      $("#award-table").innerHTML = items.length ? table(["Duel","Personnage","Carte remise","Note RP"],items.map(entry =>
        `<tr><td>${escape(entry.reference)}</td><td>${escape(entry.player)}</td><td>1× ${escape(displayCard(entry))}</td><td>${escape(entry.note)}</td></tr>`).join("")) :
        `<p class="panel">Aucune attribution dans ce registre.</p>`;
    }

    form.elements.card.addEventListener("input",() => {
      const query = normalize(form.elements.card.value);
      $("#eligible-cards").innerHTML = query.length >= 2 ? eligible.filter(card => matches(cardSearch(card),query)).slice(0,12)
        .map(card => `<option value="${escape(card.fr)}">${escape(card.en)}</option>`).join("") : "";
    });

    form.addEventListener("submit",event => {
      event.preventDefault();
      const formData = new FormData(form);
      const player = formData.get("player").trim();
      const reference = formData.get("reference").trim();
      const card = eligibleByName.get(normalize(formData.get("card")));
      const note = formData.get("note").trim();
      if (!player || !reference || !card) {
        status.textContent = "Renseigne le personnage, le duel et le nom exact d’une carte attribuable.";
        return;
      }
      try {
        const saved = read();
        if (saved.some(entry => entry?.mode === mode && normalize(entry.player) === normalize(player) && normalize(entry.reference) === normalize(reference))) {
          status.textContent = "Une récompense est déjà enregistrée pour ce personnage et ce duel.";
          return;
        }
        localStorage.setItem(key,JSON.stringify([...saved,{mode,player,reference,card:card.id,cardName:card.fr,note}]));
        form.reset();
        $("#award-view").value = "current";
        status.textContent = "Récompense enregistrée.";
        draw();
      } catch {
        status.textContent = "Le navigateur n’a pas pu enregistrer la récompense.";
      }
    });
    $("#award-view").addEventListener("change",draw);
    $("#award-export").addEventListener("click",() => {
      const lines = displayed().map(entry => [entry.reference,entry.player,"1× " + displayCard(entry),entry.note].filter(Boolean).join(" · "));
      const url = URL.createObjectURL(new Blob([lines.join("\n") + "\n"],{type:"text/plain;charset=utf-8"}));
      const link = document.createElement("a");
      link.href = url;
      link.download = "vesper-attributions-" + ($("#award-view").value === "previous" ? "archives" : mode) + ".txt";
      main.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url),1000);
    });
    draw();
  }

  function worldMap(requestedLocation) {
    const places = campus.locations;
    const initial = places.find(place => place.id === requestedLocation) || places[0];
    const label = place => place.view ? place.name + " · " + place.view : place.name;
    main.innerHTML = heading("Duel Academy · Vesper","Carte de l’île") +
      `<div class="worldmap"><figure class="island-frame">
        <div class="island-map">
          <img src="assets/duel-academy-map.webp" width="894" height="894"
            alt="L’île de Vesper vue du ciel. Le volcan domine l’Académie, la forêt, le lac et les chemins côtiers.">
          ${places.map(place => `<button type="button" class="island-pin" data-place="${place.id}"
            aria-label="${escape(label(place))}" aria-controls="place-detail" aria-pressed="false"
            style="--pin-x:${place.x}%;--pin-y:${place.y}%"${place.tone ? ` data-tone="${place.tone}"` : ""}>
            <span aria-hidden="true">${place.icon}</span><span class="pin-label" aria-hidden="true">${escape(label(place))}</span>
          </button>`).join("")}
        </div>
        <figcaption>Choisis un repère ou un décor pour l’afficher.</figcaption>
      </figure>
      <div class="island-sidebar">
        <section id="place-detail" class="panel place-detail" aria-live="polite"></section>
        <section class="panel island-list"><h2>Décors du campus</h2>
          <ul>${places.map(place => `<li><button type="button" data-place="${place.id}" aria-controls="place-detail" aria-pressed="false">
            <img src="${place.image}" alt="" width="48" height="34" loading="lazy">
            <span>${escape(place.name)}${place.view ? `<small>${escape(place.view)}</small>` : ""}</span>
          </button></li>`).join("")}</ul>
        </section>
      </div></div>`;
    const map = $(".worldmap");
    const detail = $("#place-detail");
    const buttons = [...map.querySelectorAll("[data-place]")];
    function show(place) {
      for (const button of buttons) button.setAttribute("aria-pressed",String(button.dataset.place === place.id));
      detail.innerHTML = `<a class="place-preview" href="${place.image}" target="_blank" rel="noopener"
          aria-label="Ouvrir l’illustration de ${escape(label(place))}">
          <img src="${place.image}" alt="${escape(place.alt)}">
        </a><div class="place-caption">
          <h2>${escape(place.name)}</h2>
          ${place.view ? tag(place.view) : ""}
          <button type="button" class="action ghost compact back-to-island">Retour aux repères</button>
        </div>`;
    }
    map.addEventListener("click",event => {
      if (event.target.closest(".back-to-island")) {
        const activePin = $(".island-pin[aria-pressed=true]");
        $(".island-frame").scrollIntoView({block:"start"});
        activePin.focus({preventScroll:true});
        return;
      }
      const button = event.target.closest("[data-place]");
      if (!button) return;
      const place = places.find(entry => entry.id === button.dataset.place);
      if (!place) return;
      show(place);
      history.replaceState(null,"","#carte/" + place.id);
      const preview = detail.getBoundingClientRect();
      const header = document.querySelector(".topbar").getBoundingClientRect();
      if (preview.top < header.bottom || preview.bottom > window.innerHeight) {
        detail.scrollIntoView({block:"start"});
      }
    });
    show(initial);
  }


  const npcDecks = window.VESPER_NPC_DECKS;
  const npcLevels = {
    early:["Early","good"],
    inter:["Inter","soft"],
    king:["Sept Rois","gold"],
    odd:["Insolite","good"]
  };

  function deckDownload(path,label,kind,description = label) {
    return `<a class="action ${kind}" href="${escape(path)}" download aria-label="${escape(description)}">${escape(label)}</a>`;
  }

  function npcTheme(deck) {
    const family = families.get(deck.family);
    const identity = deck.familyLabel || (family ? familyName(family) : deck.family);
    return deck.allies ? identity + " / " + deck.allies : identity;
  }

  function npcCard(deck,mode) {
    const url = href(mode,"pnj",deck.id);
    return `<article class="npc-tile${deck.rank === "king" ? " royal-tile" : ""}">
      <h3 class="npc-title"><a href="${url}">${escape(deck.name)}</a></h3>
      <div class="npc-identity"><strong>${escape(npcTheme(deck))}</strong><span>${escape(deck.style)}</span></div>
      <p class="npc-ace">Carte signature <strong>${escape(deck.ace[0])}</strong></p>
      <div class="npc-actions">
        ${action(url,"Voir le deck","ghost compact")}
        ${deckDownload(deck.path,"Télécharger .ydk","secondary compact","Télécharger le deck " + deck.name)}
      </div>
    </article>`;
  }

  const npcPack = (mode,group) => `decks/${mode}/vesper-${group}-${mode}.zip`;

  function npcIndex(mode) {
    const format = formatInfo[mode];
    const decks = npcDecks[mode];
    const oddCount = decks.filter(deck => deck.rank === "odd").length;
    const campusCount = decks.filter(deck => deck.rank === "early" || deck.rank === "inter").length;
    const group = level => decks.filter(deck => deck.rank === level).map(deck => npcCard(deck,mode)).join("");
    main.innerHTML = formatHead(mode,"pnj","Decks des PNJ",
      `${format.name} · ${decks.length} decks à attribuer aux PNJ de ton choix. Chaque fiche indique l’archétype, la carte signature et le plan de jeu.`) +
      `<div class="npc-odd-banner">
        <div><h2>Decks insolites</h2><p>${oddCount} thèmes à sortir pour un duel improvisé. Normaux à 2 000 ATK, Ojama, Pingouins et autres idées de hasard.</p></div>
        ${action(href(mode,"pnj","insolites"),"Voir les decks insolites","secondary")}
      </div>
      <section class="npc-section">
        <header class="npc-section-head royal-section-head"><div>
          <h2>Les Sept Rois</h2><p>Les champions de l’Académie. Des moteurs plus denses, plusieurs façons de reprendre le terrain et des cartes signature autour desquelles construire le duel.</p>
        </div>${deckDownload(npcPack(mode,"rois"),"Les Sept Rois · ZIP","", "Télécharger les 7 decks des Rois en " + format.name)}</header>
        <div class="card-grid npc-grid">${group("king")}</div>
      </section>
      <section class="npc-section">
        <header class="npc-section-head"><div>
          <h2>Les duellistes du campus</h2><p>Choisis un PNJ Early pour une rencontre d’introduction ou un PNJ Inter pour mettre les joueurs sous pression.</p>
        </div>${deckDownload(npcPack(mode,"pnj"),`Les ${campusCount} duellistes · ZIP`,"secondary",`Télécharger les ${campusCount} decks du campus en ${format.name}`)}</header>
        <h3 class="npc-tier-name">Early</h3><div class="card-grid npc-grid">${group("early")}</div>
        <h3 class="npc-tier-name">Inter</h3><div class="card-grid npc-grid">${group("inter")}</div>
      </section>
      <details class="npc-import"><summary>Importer un deck dans YGO Omega</summary><div class="detail-body">
        <p>Télécharge le fichier <code>.ydk</code>. Pour un pack ZIP, extrais le deck de ton choix. Dans le Deck Builder d’Omega, importe le fichier et sélectionne <strong>${format.native}</strong>. Chaque deck est prévu pour une manche et contient 40 cartes de Main Deck.</p>
        <p>${external("https://omega.duelistsunite.org/wiki/yu-gi-oh-formats","Guide des formats d’Omega")}</p>
      </div></details>`;
  }

  function npcOddIndex(mode) {
    const format = formatInfo[mode];
    const decks = npcDecks[mode].filter(deck => deck.rank === "odd");
    const searchable = decks.map(deck => ({
      deck,
      text:normalize([deck.name,npcTheme(deck),deck.style,deck.ace[0]].join(" "))
    }));
    main.innerHTML = formatHead(mode,"pnj","Decks insolites",
      `${format.name} · ${decks.length} decks à donner au prochain PNJ qui passe.`) +
      `<div class="npc-odd-actions">
        <button id="random-npc-deck" class="action" type="button">Piocher un deck au hasard</button>
        ${deckDownload(npcPack(mode,"insolites"),"Tous les insolites · ZIP","secondary")}
        ${action(href(mode,"pnj"),"Tous les PNJ","ghost")}
      </div>
      <div class="npc-odd-filter">
        ${search("Rechercher un deck","Nom, archétype ou carte signature")}
        <p id="npc-odd-count" class="meta" role="status"></p>
      </div>
      <div id="npc-odd-results" class="card-grid npc-grid"></div>`;
    const input = $("#search");
    const randomButton = $("#random-npc-deck");
    const count = $("#npc-odd-count");
    const results = $("#npc-odd-results");
    let visible = [];
    function filterDecks() {
      const query = normalize(input.value);
      visible = searchable.filter(entry => matches(entry.text,query)).map(entry => entry.deck);
      count.textContent = visible.length ? `${visible.length} / ${decks.length} decks` : "Aucun deck pour cette recherche.";
      results.innerHTML = visible.map(deck => npcCard(deck,mode)).join("");
      randomButton.disabled = !visible.length;
    }
    input.addEventListener("input",filterDecks);
    randomButton.addEventListener("click",() => {
      const deck = visible[Math.floor(Math.random() * visible.length)];
      window.location.hash = href(mode,"pnj",deck.id);
    });
    filterDecks();
  }

  function npcCardList(rows) {
    return table(["Carte","Ex."],rows.map(([amount,name,cid]) => `<tr>
      <td>${neuron(cid,name)}</td>
      <td>${amount}</td>
    </tr>`).join(""));
  }

  function npcDetail(deck,mode) {
    const format = formatInfo[mode];
    const restriction = mode === "genesys" ? `${deck.points} / ${data.pointCap} points` : "Avril 2014";
    main.innerHTML = formatHead(mode,"pnj",deck.name) +
      `<div class="panel npc-profile${deck.rank === "king" ? " royal-profile" : ""}"><div>
          <div class="tags">${tag(...npcLevels[deck.rank])}${tag(format.name)}</div>
          <h2>${escape(npcTheme(deck))}</h2>
          <p>${escape(deck.style)} · ${deck.main} Main · ${deck.extra} Extra · ${restriction}</p>
          <p class="npc-ace">Carte signature ${neuron(deck.ace[1],deck.ace[0])}</p>
          <h3>Comment le jouer</h3><p>${escape(deck.tactic)}</p>
          ${deck.finisher ? `<div class="notice"><strong>Le coup de grâce</strong><p>${escape(deck.finisher)}</p></div>` : ""}
          <div class="actions">
            ${deckDownload(deck.path,"Télécharger le deck .ydk","")}
            ${deck.rank === "odd" ? action(href(mode,"pnj","insolites"),"Tous les insolites","secondary") :
                action(href(mode,"pnj"),"Tous les PNJ","secondary")}
          </div>
        </div>${deck.art ? `<img src="assets/ace-${escape(deck.art)}.webp" alt="">` : ""}</div>
      <div class="grid two npc-deck-list">
        <section><h2>Main Deck <small>${deck.main}</small></h2>${npcCardList(deck.cards.main)}</section>
        <section><h2>Extra Deck <small>${deck.extra}</small></h2>${npcCardList(deck.cards.extra)}</section>
      </div>`;
  }


  function sources() {
    const items = [
      ["YGO Omega","Listes natives Genesys et HAT, types, familles et passcodes rapprochés de la base du client.","https://omega.duelistsunite.org/wiki/yu-gi-oh-formats"],
      ["Konami · Genesys","Règles et barème du format. L’instantané du catalogue date du 2 décembre 2026.","https://www.yugioh-card.com/en/genesys/"],
      ["Konami · Avril 2014","Liste interdite et limitée d’avril 2014.","https://img.yugioh-card.com/en/downloads/alt_format/2014-04-01.pdf"],
      ["HATFormat.com","Référence communautaire pour le format du WCQ nord-américain de 2014.","https://www.hatformat.com/about.html"],
      ["Konami · WCQ 2014","Compte rendu d’époque sur les decks du tournoi et le Structure Deck Realm of Light.","https://yugiohblog.konami.com/2014/championships/2014-north-american-wcq/pressure-point-the-lightsworn-question/"],
      ["YGOPRODeck","Noms français et anglais, dates de sortie, familles complémentaires et identifiants Neuron.","https://api.ygoprodeck.com/api-guide/"]
    ];
    main.innerHTML = heading("Duel Academy","Sources et crédits") +
      `<div class="grid two">${items.map(([title,description,url]) => `<article class="panel"><h3>${title}</h3><p>${description}</p><div class="actions">${external(url,"Ouvrir la source")}</div></article>`).join("")}</div>
      <div class="panel subhead"><h3>Visuels</h3><p>Le visuel d’accueil, la carte de l’île et les décors du campus proviennent des images fournies par la table dans ARTWORK/YGO. Les illustrations de cartes sont issues de YGOPRODeck. Yu‑Gi‑Oh! et ses éléments visuels appartiennent à leurs ayants droit.</p></div>`;
  }

  function route(moveFocus) {
    const parts = location.hash.slice(1).split("/");
    if (parts[0] === "main" && moveFocus) return;
    const isMode = Object.hasOwn(formatInfo,parts[0]);
    const mode = isMode ? parts.shift() : "genesys";
    const legacy = { atelier:"regles", fiche:"archetypes", mj:"attributions" };
    const page = Object.hasOwn(legacy,parts[0]) ? legacy[parts[0]] : parts[0];
    let child = "";
    try { child = decodeURIComponent(parts[1] || ""); } catch {}
    main.dataset.mode = isMode ? mode : "";
    if (page === "carte") mapLink.setAttribute("aria-current","page");
    else mapLink.removeAttribute("aria-current");
    for (const link of formatLinks) {
      const target = link.dataset.format;
      const nextPage = Object.hasOwn(pages,page) && (page !== "exclusions" || target === "genesys") ? page : "archetypes";
      const keepDeckRoute = page === "pnj" &&
        (child === "insolites" || npcDecks[target].some(deck => deck.id === child));
      link.href = href(target,nextPage,keepDeckRoute ? child : "");
      if (isMode && mode === target) link.setAttribute("aria-current","true");
      else link.removeAttribute("aria-current");
    }
    if (page === "archetypes") {
      const family = families.get(child) || (child && data.families.find(entry => entry.art === child));
      if (family) familyDetail(mode,family);
      else familyIndex(mode);
    } else if (page === "pnj") {
      const selectedDeck = npcDecks[mode].find(deck => deck.id === child);
      if (selectedDeck) npcDetail(selectedDeck,mode);
      else if (child === "insolites") npcOddIndex(mode);
      else npcIndex(mode);
    } else if (page === "reserve") reservePage(mode,child);
    else if (page === "carte") worldMap(child);
    else if (page === "generiques") genericIndex(mode);
    else if (page === "banlist") restrictions(mode);
    else if (page === "regles") rules(mode);
    else if (page === "exclusions" && mode === "genesys") exclusions();
    else if (page === "attributions") awards(mode,child);
    else if (page === "sources") sources();
    else if (isMode) familyIndex(mode);
    else home();

    document.title = main.querySelector("h1").textContent + " — Duel Academy";
    if (moveFocus) {
      main.focus({preventScroll:true});
      window.scrollTo({top:0,behavior:"instant"});
    }
  }

  window.addEventListener("hashchange",() => route(true));
  route(false);
})();
