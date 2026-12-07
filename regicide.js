(() => {
  "use strict";
  const arcs = {
    alpha: ["Acte I", "Battle City Alpha"],
    couronnes: ["Acte II", "Le Régicide"],
    ombre: ["Acte III", "Le Régicide"]
  };
  const params = new URLSearchParams(location.search);
  const query = params.get("arc") || "alpha";
  const arc = Object.hasOwn(arcs, query) ? query : null;
  const gm = params.get("acces") === "mj";
  const gate = document.querySelector("#gate");
  const form = document.querySelector("#unlock");
  const output = document.querySelector("#content");
  const password = form.elements.phrase;
  const status = document.querySelector("#feedback");
  const submit = form.querySelector("button");
  let downloadURLs = [];

  const boards = {
    alpha: {title:"Tableau inter-écoles", caption:"Quarts de finale, demi-finales et finale"},
    couronnes: {title:"Classement des Sept Trônes", caption:"Suivi des sept sceaux libérés"},
    ombre: {title:"Tableau du Tournoi de l’Ombre", caption:"Huit places, trois manches"}
  };

  function node(tag, text, className) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (className) el.className = className;
    return el;
  }

  function link(href, label, className) {
    const a = node("a", label, className);
    a.href = href;
    if (a.origin !== location.origin) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  function section(title) {
    const el = node("section", "", "reg-section");
    el.append(node("h2", title));
    return el;
  }

  function details(title, className) {
    const el = node("details", "", className);
    el.append(node("summary", title));
    return el;
  }

  function closeDossier() {
    downloadURLs.forEach(url => URL.revokeObjectURL(url));
    downloadURLs = [];
    output.hidden = true;
    output.replaceChildren();
    document.title = arcs[arc][1] + " — Duel Academy";
    gate.hidden = false;
    password.focus();
  }

  function tournamentBoard(bracket) {
    const board = boards[arc];
    const leaderboard = arc === "couronnes";
    const el = section(board.title);
    el.id = "tableau";
    el.classList.add("reg-board");
    const title = el.firstElementChild;
    title.id = "tableau-titre";
    title.tabIndex = -1;
    el.setAttribute("aria-labelledby", title.id);

    const header = node("header", "", "reg-board-head");
    header.append(title, node("p", board.caption));
    el.append(header);

    const embed = new URL(bracket);
    embed.pathname = bracket.pathname.replace(/\/$/, "") + "/module";
    embed.search = new URLSearchParams({show_live_status:"1", show_tournament_name:"0"});
    if (!leaderboard) {
      embed.searchParams.set("multiplier", arc === "alpha" ? "0.8" : "0.9");
      if (arc === "alpha") embed.searchParams.set("match_width_multiplier", "1.35");
    }
    const view = node("div", "", "reg-board-view");
    view.tabIndex = 0;
    view.setAttribute("role", "region");
    view.setAttribute("aria-label", "Résultats du tournoi");
    const frame = node("iframe", "", "reg-board-frame");
    frame.title = board.title + " sur Challonge";
    frame.referrerPolicy = "no-referrer";
    frame.loading = "lazy";
    frame.src = embed.href;
    view.append(frame);
    el.append(view);

    const tools = node("div", "", "reg-board-tools");
    tools.append(node("p", leaderboard ? "Fais défiler pour voir les colonnes." : "Fais défiler le tableau pour parcourir les manches.", "reg-board-mobile"));
    tools.append(link(bracket.href, gm ? "Gérer le tournoi sur Challonge" : "Ouvrir le tableau seul", "action ghost compact"));
    el.append(tools);
    return el;
  }

  function deckPanel(deck) {
    const title = [deck.rank, deck.theme, deck.tier].join(" · ");
    const el = details(title, "reg-deck");
    const identity = node("p", deck.deck + " · " + deck.identity);
    const intro = node("strong", identity.textContent);
    identity.replaceChildren(intro);
    el.append(identity, node("p", deck.plan), node("p", deck.weakness));
    el.append(node("p", deck.mainSize + " Main · " + deck.extraSize + " Extra · " + deck.modernNames +
      " noms postérieurs à HAT (" + deck.modernCopies + " exemplaires)"));
    const url = URL.createObjectURL(new Blob([deck.ydk], {type:"text/plain;charset=utf-8"}));
    downloadURLs.push(url);
    const a = link(url, "Télécharger .ydk", "action ghost compact");
    a.removeAttribute("target");
    a.setAttribute("aria-label", "Télécharger " + deck.deck + " en YDK");
    a.download = "vesper-regicide-" + deck.rank + "-" + deck.slug + ".ydk";
    el.append(a);
    const list = details("Voir la liste de cartes", "reg-template");
    for (const [area, label] of [["main","Main Deck"], ["extra","Extra Deck"]]) {
      if (!deck[area].length) continue;
      const ul = node("ul", "", "reg-cardlist");
      for (const card of deck[area]) {
        const row = node("li", card.copies + " × " + card.name);
        if (card.modern) row.append(node("small", " · hors période"));
        ul.append(row);
      }
      list.append(node("h3", label), ul);
    }
    el.append(list);
    return el;
  }

  function renderGM(data) {
    const briefing = section("Conduite MJ");
    briefing.classList.add("reg-brief");
    briefing.append(node("p", data.intro));
    const steps = node("ol");
    steps.append(...data.tasks.map(task => node("li", task)));
    briefing.append(steps, node("p", data.challongeMode));
    for (const [label, text] of data.templates) {
      const block = details(label, "reg-template");
      block.append(node("pre", text));
      briefing.append(block);
    }
    briefing.append(node("p", "Partager à l’ouverture "), link(data.playerLink, "Lien joueur de cet acte"));
    if (data.next) {
      const next = node("p", "À publier après le dernier résultat ");
      next.append(link(data.next, "Lien joueur de l’acte suivant"));
      briefing.append(next);
    }
    output.append(briefing);
    if (data.royals) {
      const royal = section("Hiérarchie des Sept Rois");
      royal.append(node("p", "Modèles au choix des MJ. Le rang et le thème restent jouables avec une autre liste."));
      royal.append(...data.royals.map(deckPanel));
      output.append(royal);
    }
  }

  function render(data) {
    document.title = data.title + " — Duel Academy";
    const hero = node("header", "", "reg-hero");
    const top = node("div");
    const title = node("h1", data.title);
    title.tabIndex = -1;
    top.append(node("p", arcs[arc][0] + (gm ? " · Dossier MJ" : " · Le Régicide"), "reg-kicker"),
      title, node("p", data.playerIntro || data.intro, "reg-intro"));
    const utilities = node("div", "", "reg-utilities");
    const bracket = data.challonge ? new URL(data.challonge) : null;
    const board = bracket?.origin === "https://challonge.com" ? tournamentBoard(bracket) : null;
    if (board) {
      const jump = node("button", arc === "couronnes" ? "Voir le classement" : "Voir le tableau", "action reg-board-jump");
      jump.type = "button";
      jump.addEventListener("click", () => {
        board.querySelector("h2").focus({preventScroll:true});
        board.scrollIntoView({block:"start"});
      });
      utilities.append(jump);
    } else {
      utilities.append(node("p", "Tableau Challonge en attente de création."));
    }
    const lock = node("button", "Fermer le dossier", "action ghost compact");
    lock.type = "button";
    lock.addEventListener("click", closeDossier);
    utilities.append(lock);
    top.append(utilities);
    hero.append(top);
    output.append(hero);

    const facts = node("div", "", "reg-facts");
    for (const [value, label] of data.facts) {
      const tile = node("div");
      tile.append(node("strong", value), node("span", label));
      facts.append(tile);
    }
    output.append(facts);
    if (board) output.append(board);
    if (data.schools) {
      const roster = details("Écoles engagées", "reg-template");
      const list = node("ul", "", "reg-cardlist");
      list.append(...data.schools.map(name => node("li", name)));
      roster.append(list);
      output.append(roster);
    }
    const phases = section("Les manches");
    const phaseGrid = node("div", "", "reg-phases");
    for (const [name, text] of data.phases) {
      const tile = node("article");
      tile.append(node("h3", name), node("p", text));
      phaseGrid.append(tile);
    }
    phases.append(phaseGrid);
    output.append(phases);
    for (const [heading, rules] of data.sections) {
      const pane = section(heading);
      const prose = node("article", "", "reg-prose");
      prose.append(...rules.map(text => node("p", text)));
      pane.append(prose);
      output.append(pane);
    }
    if (gm) renderGM(data);
    const footer = node("footer", "", "reg-source");
    if (data.source) footer.append(link(data.source[1], data.source[0]));
    footer.append(link("https://omega.duelistsunite.org/wiki/ygo-omega-faq", "Guide YGO Omega"));
    output.append(footer);
    gate.hidden = true;
    output.hidden = false;
    title.focus();
  }

  const decode = value => Uint8Array.from(atob(value), character => character.charCodeAt(0));

  if (!arc) {
    document.querySelector("#form-title").textContent = "Lien d’acte inconnu";
    document.querySelector("#hint").textContent = "Demande le lien d’invitation à ton MJ.";
    password.disabled = submit.disabled = true;
    return;
  }
  const id = arc + (gm ? "-mj" : "-joueur");
  document.body.dataset.arc = arc;
  document.querySelector("#act").textContent = arcs[arc][0];
  document.querySelector("#gate-title").textContent = arcs[arc][1];
  document.title = arcs[arc][1] + " — Duel Academy";
  if (gm) {
    document.querySelector("#form-title").textContent = "Ouvrir le dossier MJ";
    document.querySelector("#hint").textContent = "Utilise la phrase MJ de cet acte.";
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const phrase = password.value.trim().normalize("NFKC");
    if (!phrase) return;
    if (!window.crypto?.subtle) {
      status.textContent = "Ouvre le portail en HTTPS pour déchiffrer ce dossier.";
      return;
    }
    status.textContent = "Ouverture du dossier…";
    submit.disabled = true;
    const encode = new TextEncoder();
    try {
      const response = await fetch("regicide/" + id + ".json");
      if (!response.ok) throw Error("Dossier indisponible. Réessaie dans un instant.");
      const packet = await response.json();
      if (packet.v !== 1) throw Error("Version du dossier inconnue. Recharge la page.");
      const imported = await crypto.subtle.importKey("raw", encode.encode(phrase), "PBKDF2", false, ["deriveKey"]);
      const key = await crypto.subtle.deriveKey({name:"PBKDF2", hash:"SHA-256", iterations:600_000, salt:decode(packet.salt)},
        imported, {name:"AES-GCM", length:256}, false, ["decrypt"]);
      const data = await crypto.subtle.decrypt({name:"AES-GCM", iv:decode(packet.nonce),
        additionalData:encode.encode("vesper-regicide-v1:" + id)}, key, decode(packet.content));
      render(JSON.parse(new TextDecoder().decode(data)));
      form.reset();
      status.textContent = "";
    } catch (error) {
      status.textContent = error.name === "OperationError" ? "Phrase incorrecte pour ce dossier." :
        (error.name === "TypeError" ? "Dossier indisponible. Vérifie ta connexion." : error.message);
    } finally {
      submit.disabled = false;
    }
  });

  window.addEventListener("pagehide", () => {
    if (!output.hidden) closeDossier();
  });
})();
