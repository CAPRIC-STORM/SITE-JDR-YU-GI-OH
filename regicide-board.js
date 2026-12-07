(() => {
  "use strict";
  const model = window.VesperTournament;
  const stateLabels = {ready:"En attente", active:"En cours", done:"Terminé"};

  function board(arc, data, gm, {node, link}) {
    const mode = model.modes[arc];
    const thrones = mode.type === "thrones";
    const defaults = data.tableau;
    const key = "vesper-regicide-tournoi-v1:" + arc;

    function read() {
      try {
        return model.restore(JSON.parse(localStorage.getItem(key)), arc, defaults);
      } catch {
        return null;
      }
    }

    function fromLink() {
      const packet = new URLSearchParams(location.hash.slice(1)).get("tableau");
      if (!packet || packet.length > 6000) return null;
      try {
        const bytes = Uint8Array.from(atob(packet.replace(/-/g,"+").replace(/_/g,"/")), ch => ch.charCodeAt(0));
        return model.restore(JSON.parse(new TextDecoder().decode(bytes)), arc, defaults);
      } catch {
        return null;
      }
    }

    const incoming = fromLink();
    const empty = () => model.initial(arc, defaults);
    let saved = read();
    let state = gm ? saved || empty() : incoming || saved || empty();
    let pending = gm && incoming && JSON.stringify(incoming) !== JSON.stringify(saved) ? incoming : null;
    let shareBox;
    const panel = node("section", "", "reg-board");
    panel.id = "tableau";
    panel.setAttribute("aria-labelledby", "tableau-titre");
    const header = node("header", "", "reg-board-head");
    const title = node("h2", mode.title);
    title.id = "tableau-titre";
    title.tabIndex = -1;
    const flag = node("span", "", "reg-board-state");
    const meter = node("p", "", "reg-board-count");
    header.append(title, flag, meter);
    const feedback = node("p", "", "reg-board-feedback");
    feedback.setAttribute("role", "status");
    const surface = node("div", "", "reg-board-surface");
    panel.append(header, surface, feedback);

    function clearImportLink() {
      const url = new URL(location.href);
      url.hash = "";
      history.replaceState(null, "", url);
    }

    function button(label, callback, style = "ghost compact") {
      const el = node("button", label, "action " + style);
      el.type = "button";
      el.addEventListener("click", callback);
      return el;
    }

    function commit(next, message, focus) {
      const latest = read();
      if (JSON.stringify(latest) !== JSON.stringify(saved)) {
        saved = latest;
        state = latest || empty();
        redraw();
        feedback.textContent = "Le tableau a été modifié dans un autre onglet. Vérifie le résultat avant de réessayer.";
        return false;
      }
      state = next;
      try {
        localStorage.setItem(key, JSON.stringify(next));
        saved = next;
      } catch {
        message += " Le navigateur ne peut pas sauvegarder cette partie. Copie un lien de reprise avant de fermer.";
      }
      redraw();
      feedback.textContent = message;
      if (focus) {
        const target = Array.from(surface.querySelectorAll("[data-match]")).find(el => el.dataset.match === focus);
        (target || title).focus({preventScroll:true});
      } else {
        title.focus({preventScroll:true});
      }
      return true;
    }

    function shareURL(editable) {
      const bytes = new TextEncoder().encode(JSON.stringify(state));
      const encoded = btoa(String.fromCharCode(...bytes)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
      const url = new URL(location.pathname, location.origin);
      url.searchParams.set("arc", arc);
      if (editable) url.searchParams.set("acces", "mj");
      url.hash = new URLSearchParams({tableau:encoded});
      return url.href;
    }

    async function copy(editable) {
      const address = shareURL(editable);
      try {
        await navigator.clipboard.writeText(address);
        feedback.textContent = editable ? "Lien de reprise MJ copié." : "Lien des résultats copié.";
      } catch {
        shareBox.hidden = false;
        shareBox.value = address;
        shareBox.focus();
        shareBox.select();
        feedback.textContent = "Copie le lien sélectionné.";
      }
    }

    function participants() {
      const details = node("details", "", "reg-roster");
      details.append(node("summary", arc === "alpha" ? "Modifier les écoles" : "Modifier les places"));
      const form = node("form", "", "reg-roster-form");
      const fields = state.names.map((name,index) => {
        const label = node("label", "Place " + (index + 1));
        const input = node("input");
        input.value = name;
        input.required = true;
        input.maxLength = 45;
        label.append(input);
        form.append(label);
        return input;
      });
      const save = node("button", "Enregistrer les participants", "action secondary compact");
      save.type = "submit";
      form.append(save);
      form.addEventListener("submit", event => {
        event.preventDefault();
        const names = fields.map(input => input.value.trim());
        if (!model.validNames(names, defaults.length)) {
          feedback.textContent = "Chaque place doit avoir un nom différent et non vide.";
          return;
        }
        commit({...state, names}, "Participants enregistrés.");
      });
      details.append(form);
      return details;
    }

    function editScore(game, score) {
      const change = model.scoreChange(state, game.id, score);
      if (!change) {
        feedback.textContent = model.bestOf(arc);
        return;
      }
      if (change.cleared.length && !window.confirm("Cette correction retire les résultats suivants : " +
        change.cleared.join(", ") + ". Continuer ?")) return;
      commit(change.state, score ? "Résultat enregistré." : "Résultat effacé.", game.id);
    }

    function scoresForm(game) {
      const details = node("details", "", "reg-match-edit");
      details.append(node("summary", game.score ? "Corriger le score" : "Saisir le score"));
      const form = node("form");
      const label = node("label", "Score de " + game.sides.join(" / "));
      const select = node("select");
      select.required = true;
      const blank = node("option", "Choisir le résultat");
      blank.value = "";
      select.append(blank);
      const scores = arc === "alpha" ? Array.from({length:6}, (_,i) => [5 - i, i]) : [[2,0],[2,1],[1,2],[0,2]];
      if (!thrones) scores.push(["F",0],[0,"F"]);
      for (const score of scores) {
        const forfeited = score.indexOf("F");
        const option = node("option", forfeited < 0 ? score.join(" – ") : "Forfait de " + game.sides[forfeited]);
        option.value = JSON.stringify(score);
        option.selected = game.score && option.value === JSON.stringify(game.score);
        select.append(option);
      }
      label.append(select);
      const row = node("div", "", "reg-edit-actions");
      const save = node("button", "Enregistrer", "action secondary compact");
      save.type = "submit";
      row.append(save);
      if (game.score) row.append(button("Effacer le score", () => editScore(game, null)));
      form.append(label, row);
      form.addEventListener("submit", event => {
        event.preventDefault();
        if (select.value) editScore(game, JSON.parse(select.value));
      });
      details.append(form);
      return details;
    }

    function matchCard(game) {
      const card = node("article", "", "reg-match");
      card.dataset.match = game.id;
      card.tabIndex = -1;
      const caption = node("h4", game.label, "reg-match-name");
      card.append(caption);
      const names = game.sides;
      const win = game.score ? model.winnerIndex(game.score) : -1;
      for (const [index,name] of names.entries()) {
        const row = node("div", "", "reg-match-side");
        if (index === win) row.classList.add("reg-winner");
        if (!name) row.classList.add("reg-unset");
        row.append(node("span", thrones && index === 1 ? "Le trône" : name || game.placeholders[index]));
        const score = game.score ? game.score[index] : "–";
        const value = score === "F" ? "F" : score === 0 && game.score?.includes("F") ? "G" : String(score);
        const mark = node("strong", value);
        if (score === "F") mark.setAttribute("aria-label", "Forfait");
        if (value === "G") mark.setAttribute("aria-label", "Victoire par forfait");
        row.append(mark);
        card.append(row);
      }
      if (thrones) {
        const status = game.won ? "Sceau libéré" : game.score ? "Le trône tient · revanche possible" :
          game.available ? "Sceau à prendre" : "Scellé";
        card.append(node("p", status, game.won ? "reg-match-status reg-sceau" : "reg-match-status"));
      }
      if (gm && state.phase === "active" && game.available) card.append(scoresForm(game));
      return card;
    }

    function redraw() {
      const games = model.games(state);
      const total = thrones ? games.filter(game => game.won).length : games.filter(game => game.score).length;
      flag.textContent = stateLabels[state.phase];
      flag.dataset.phase = state.phase;
      meter.textContent = thrones ? total + " / 7 sceaux libérés" : total + " / 7 rencontres jouées";
      surface.replaceChildren();

      if (pending) {
        const notice = node("div", "", "reg-board-notice");
        notice.append(node("p", "Ce lien contient une sauvegarde transmise par un MJ."));
        notice.append(button("Reprendre ce tableau", () => {
          if (saved && !window.confirm("Remplacer les résultats enregistrés sur cet appareil par ceux du lien ?")) return;
          const snapshot = pending;
          pending = null;
          if (!commit(snapshot, "Sauvegarde reprise. Tu peux modifier ses résultats.")) {
            pending = snapshot;
            redraw();
          } else {
            clearImportLink();
          }
        }, "secondary compact"));
        surface.append(notice);
      }

      if (gm) {
        const controls = node("div", "", "reg-board-controls");
        if (state.phase === "ready") {
          controls.append(button("Lancer le tournoi", () => commit({...state, phase:"active"}, "Tournoi lancé."), "compact"));
        } else if (state.phase === "active" && model.canFinish(state)) {
          controls.append(button("Clôturer le tournoi", () => commit({...state, phase:"done"}, "Tournoi clôturé."), "compact"));
        } else if (state.phase === "done") {
          controls.append(button("Rouvrir pour corriger", () => commit({...state, phase:"active"}, "Tableau rouvert.")));
        }
        controls.append(button("Copier le lien des résultats", () => copy(false), "secondary compact"));
        controls.append(button("Copier le lien de reprise MJ", () => copy(true)));
        shareBox = node("textarea", "", "reg-share");
        shareBox.hidden = true;
        shareBox.readOnly = true;
        shareBox.setAttribute("aria-label", "Lien à copier");
        const hint = node("p", "Envoie un nouveau lien après les résultats. Le lien de reprise permet au co-MJ de continuer sur son appareil.", "reg-board-hint");
        surface.append(controls, shareBox, hint);
        if (state.phase === "active") surface.append(node("p", model.bestOf(arc), "reg-board-hint"));
        if (!thrones && state.phase === "ready") surface.append(participants());
      }

      const rounds = node("div", "", "reg-rounds" + (thrones ? " reg-rounds-thrones" : ""));
      for (const [index,name] of mode.titles.entries()) {
        const round = node("section", "", "reg-round");
        const matches = node("div", "", "reg-round-matches");
        matches.append(...games.filter(game => game.group === index).map(matchCard));
        round.append(node("h3", name), matches);
        rounds.append(round);
      }
      surface.append(rounds);

      if (state.phase === "done") {
        const finale = node("div", "", "reg-board-finale");
        const outcome = thrones ? "Les sept sceaux sont libérés." : "Victoire · " + games.at(-1).winner;
        finale.append(node("strong", outcome));
        if (data.next) finale.append(link(data.next, "Ouvrir l’acte suivant", "action secondary compact"));
        surface.append(finale);
      }
    }

    if (gm && incoming && !pending) clearImportLink();
    redraw();
    if (!incoming || gm) {
      const update = event => {
        if (event.key !== key) return;
        saved = read();
        state = saved || empty();
        redraw();
        feedback.textContent = "Tableau actualisé.";
      };
      window.addEventListener("storage", update);
      panel.dispose = () => window.removeEventListener("storage", update);
    }
    return panel;
  }

  window.VesperBoard = board;
})();
