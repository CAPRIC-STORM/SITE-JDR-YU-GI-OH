(() => {
  "use strict";

  const modes = {
    alpha: {type:"bracket", title:"Tableau inter-écoles", titles:["Quarts · La ville", "Demi-finales · Les quais", "Finale · Les six fragments"]},
    couronnes: {type:"thrones", title:"Les Sept Trônes", titles:["Les trois premiers trônes", "Les grands trônes", "Le Premier Trône"]},
    ombre: {type:"bracket", title:"Tableau du Tournoi de l’Ombre", titles:["Quarts · Les Reflets", "Demi-finales · Les Serments", "Finale · La Dernière Balise"]}
  };
  const bracket = [
    [0, 1], [2, 3], [4, 5], [6, 7], ["q1", "q2"], ["q3", "q4"], ["d1", "d2"]
  ];
  const bracketIds = ["q1", "q2", "q3", "q4", "d1", "d2", "finale"];
  const bracketLabels = ["Quart 1", "Quart 2", "Quart 3", "Quart 4", "Demi-finale 1", "Demi-finale 2", "Finale"];
  const phases = ["ready", "active", "done"];
  const groupAt = index => index < 3 ? 0 : index < 6 ? 1 : 2;
  const bestOf = arc => arc === "alpha" ? "Cinq duels joués. Le score doit faire 5 au total." : "Deux manches gagnantes. Saisis un score de 2–0 ou 2–1 dans le bon sens.";
  const winnerIndex = ([left, right]) => left === "F" ? 1 : right === "F" || left > right ? 0 : 1;

  function validScore(arc, score) {
    if (!Array.isArray(score) || score.length !== 2) return false;
    const [left, right] = score;
    if (modes[arc].type === "bracket" && ((left === "F" && right === 0) || (left === 0 && right === "F"))) return true;
    if (!score.every(n => Number.isInteger(n) && n >= 0)) return false;
    return arc === "alpha" ? left + right === 5 : Math.max(left, right) === 2 && left !== right;
  }

  function validNames(names, length) {
    return Array.isArray(names) && names.length === length &&
      names.every(name => typeof name === "string" && name === name.trim() && name.length > 0 && name.length <= 45 &&
        !/[\u0000-\u001f\u007f]/.test(name)) &&
      new Set(names.map(name => name.normalize("NFKC").toLocaleLowerCase("fr"))).size === length;
  }

  function initial(arc, names) {
    return {v:1, arc, phase:"ready", names:[...names], scores:{}};
  }

  function games(state) {
    if (modes[state.arc].type === "thrones") {
      let available = true;
      return state.names.map((name, index) => {
        if (index === 3 || index === 6) {
          available = available && Array.from({length:3}, (_, offset) => state.scores["t" + (index - 3 + offset)])
            .every(score => score && winnerIndex(score) === 0);
        }
        const id = "t" + index;
        const score = state.scores[id];
        const won = score && winnerIndex(score) === 0;
        return {id, name, group:groupAt(index), sides:["Sans-Couronne", name],
          available, score, won, label:name};
      });
    }
    const resolved = new Map();
    return bracket.map((slots, index) => {
      const id = bracketIds[index];
      const score = state.scores[id];
      const sides = slots.map(slot => typeof slot === "number" ? state.names[slot] : resolved.get(slot).winner);
      const placeholders = slots.map(slot => typeof slot === "number" ? "" : "Vainqueur · " + resolved.get(slot).label);
      const available = sides.every(Boolean);
      const winner = available && score ? sides[winnerIndex(score)] : null;
      const game = {id, label:bracketLabels[index], group:index < 4 ? 0 : index < 6 ? 1 : 2,
        sides, placeholders, score, winner, available};
      resolved.set(id, game);
      return game;
    });
  }

  function canFinish(state) {
    const all = games(state);
    return modes[state.arc].type === "thrones" ? all.every(game => game.won) : Boolean(all.at(-1).winner);
  }

  function scoreChange(state, id, score) {
    const match = games(state).find(game => game.id === id);
    if (state.phase !== "active" || !match?.available || (score && !validScore(state.arc,score))) return null;
    const scores = {...state.scores};
    if (score) scores[id] = score;
    else delete scores[id];
    const next = {...state, scores};
    const cleared = [];
    if (modes[state.arc].type === "thrones") {
      for (const game of games(next)) {
        if (!game.available && Object.hasOwn(scores, game.id)) {
          delete scores[game.id];
          cleared.push(game.label);
        }
      }
    } else {
      const before = new Map(games(state).map(game => [game.id, game.sides]));
      for (const otherId of bracketIds.slice(bracketIds.indexOf(id) + 1)) {
        if (!Object.hasOwn(scores, otherId)) continue;
        const game = games(next).find(entry => entry.id === otherId);
        if (!game.available || game.sides.some((side, index) => side !== before.get(otherId)[index])) {
          delete scores[otherId];
          cleared.push(game.label);
        }
      }
    }
    return {state:next, cleared};
  }

  function restore(data, arc, defaultNames) {
    if (!data || data.v !== 1 || data.arc !== arc || !phases.includes(data.phase) ||
      !validNames(data.names, defaultNames.length) || !data.scores ||
      typeof data.scores !== "object" || Array.isArray(data.scores)) return null;
    if (modes[arc].type === "thrones" && data.names.some((name,index) => name !== defaultNames[index])) return null;
    const state = initial(arc, data.names);
    state.phase = data.phase;
    const entries = Object.entries(data.scores);
    if (state.phase === "ready" && entries.length) return null;
    const allowed = new Set(games(state).map(game => game.id));
    if (entries.some(([id, score]) => !allowed.has(id) || !validScore(arc,score))) return null;
    state.scores = Object.fromEntries(entries);
    if (games(state).some(game => game.score && !game.available)) return null;
    if (state.phase === "done" && !canFinish(state)) return null;
    return state;
  }

  const api = {modes, initial, games, validScore, validNames, bestOf, scoreChange, canFinish, restore, winnerIndex};
  if (typeof module === "object") module.exports = api;
  else window.VesperTournament = api;
})();
