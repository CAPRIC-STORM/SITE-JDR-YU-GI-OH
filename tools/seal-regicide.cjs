/* Encrypt the three player briefings and the three GM briefings for GitHub Pages.
   Usage: node tools/seal-regicide.cjs <private directory> [card catalog JSON]
   Keep the private directory outside the site checkout. */
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
assert(process.argv[2], "Specify the private Régicide directory.");
const privateDir = path.resolve(process.argv[2]);
const relative = path.relative(root, privateDir);
assert(relative.startsWith(".." + path.sep), "The private directory must be outside the site checkout.");

const arcs = require(path.join(privateDir, "arcs.cjs"));
const ranks = require(path.join(privateDir, "rois.cjs"));
const output = path.join(root, "regicide");
const privateDecks = path.join(privateDir, "decks-omega");
const cutoff = "2014-06-27";
const iterations = 600_000;
const names = ["alpha", "couronnes", "ombre"];
const roles = ["joueur", "mj"];
const load = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const catalogPath = process.argv[3] || path.join(privateDir, "cartes-verifiees.json");
const cards = load(catalogPath).data;
const byName = new Map(cards.map(card => [card.name.toLowerCase(), card]));
const used = new Map();

function buildDeck(king) {
  const counts = new Map();
  const sections = Object.fromEntries(["main", "extra"].map(area => {
    const rows = king[area].split("|").map(row => {
      const [, copiesText, name] = row.match(/^(\d+) (.+)$/);
      const copies = Number(copiesText);
      const card = byName.get(name.toLowerCase());
      assert(card && Number.isInteger(card.id) && card.id > 0, "Unknown card: " + name);
      const date = card.misc_info?.[0]?.tcg_date;
      assert(/^\d{4}-\d{2}-\d{2}$/.test(date), "Missing TCG release: " + name);
      const isExtra = /^(Fusion|Synchro|Xyz|Link)\b/i.test(card.type);
      assert.equal(isExtra, area === "extra", name + " in wrong area");
      const total = (counts.get(card.id) || 0) + copies;
      assert(copies >= 1 && total <= 3, "Invalid copies of " + name);
      counts.set(card.id, total);
      used.set(card.id, { id:card.id, name:card.name, type:card.type, misc_info:[{tcg_date:date}] });
      return { copies, name:card.name, id:card.id, modern:date > cutoff };
    });
    return [area, rows];
  }));
  const expand = rows => rows.flatMap(row => Array(row.copies).fill(row.id));
  const main = expand(sections.main);
  const extra = expand(sections.extra);
  assert.equal(main.length, 40, king.deck);
  assert(extra.length <= 15, king.deck);
  const modern = [...sections.main, ...sections.extra].filter(row => row.modern);
  const modernNames = new Set(modern.map(row => row.id)).size;
  assert(modernNames >= 10 && modernNames <= 20, king.deck + " has " + modernNames + " distinct post-HAT cards");
  const ydk = ["#created by Vesper", "#main", ...main, "#extra", ...extra, "!side", ""].join("\n");
  const {main: rawMain, extra: rawExtra, ...identity} = king;
  return { ...identity, ...sections, ydk, mainSize:main.length, extraSize:extra.length, modernNames,
    modernCopies:modern.reduce((sum, row) => sum + row.copies, 0) };
}

function seal(data, id, phrase) {
  const salt = crypto.randomBytes(16);
  const nonce = crypto.randomBytes(12);
  const key = crypto.pbkdf2Sync(phrase.normalize("NFKC"), salt, iterations, 32, "sha256");
  const cipher = crypto.createCipheriv("aes-256-gcm", key, nonce);
  cipher.setAAD(Buffer.from("vesper-regicide-v1:" + id));
  const content = Buffer.concat([cipher.update(JSON.stringify(data), "utf8"), cipher.final(), cipher.getAuthTag()]);
  return {v:1, salt:salt.toString("base64"), nonce:nonce.toString("base64"), content:content.toString("base64")};
}

const codesPath = path.join(privateDir, "codes-prives.json");
const codes = fs.existsSync(codesPath) ? load(codesPath) : Object.fromEntries(names.map(name => [
  name, Object.fromEntries(roles.map(role => [role, "vesper-" + crypto.randomBytes(15).toString("base64url")]))
]));
const phrases = names.flatMap(name => roles.map(role => codes[name]?.[role]));
assert(phrases.every(phrase => typeof phrase === "string" && phrase.length >= 20) &&
  new Set(phrases).size === phrases.length, "Use a long, different phrase per arc and role.");
const linksPath = path.join(privateDir, "challonge.json");
const links = fs.existsSync(linksPath) ? load(linksPath) : {};
const royalDecks = ranks.map(buildDeck).sort((a,b) => b.rank - a.rank);
assert.deepEqual(royalDecks.map(deck => deck.rank), [7,6,5,4,3,2,1]);
const portal = "https://capric-storm.github.io/SITE-JDR-YU-GI-OH/regicide.html";
const arcLink = (name, role = "joueur") => portal + "?arc=" + name + (role === "mj" ? "&acces=mj" : "");

fs.mkdirSync(output, {recursive:true});
fs.mkdirSync(privateDecks, {recursive:true});
fs.writeFileSync(codesPath, JSON.stringify(codes, null, 2) + "\n");
fs.writeFileSync(path.join(privateDir, "cartes-verifiees.json"), JSON.stringify({data:[...used.values()]}) + "\n");
const accessGuide = ["LE RÉGICIDE — ACCÈS PRIVÉS", "", "À garder entre MJ. Donne seulement le lien et la phrase joueur de l’acte ouvert.",
  "Les codes du portail déchiffrent les dossiers. Pour modifier un tournoi, les MJ se connectent à leurs propres comptes Challonge.",
  ""];
for (const [index, name] of names.entries()) {
  const arc = arcs[name];
  const rawLink = links[name];
  let challonge;
  if (rawLink) {
    const url = new URL(rawLink);
    assert(url.origin === "https://challonge.com" && /^\/(?:[a-z]{2}\/)?[\w-]+\/?$/.test(url.pathname) &&
      !url.username && !url.password && !url.search && !url.hash, "Use the public bracket URL for " + name);
    challonge = url.href;
  }
  const next = names[index + 1];
  const introduction = {...arc.public, challonge};
  if (name === "alpha") introduction.schools = arc.gm.templates[0][1].split("\n");
  const packets = {
    joueur: introduction,
    mj: {...introduction, ...arc.gm, playerIntro:introduction.intro, gm:true, next:next && arcLink(next),
      playerLink:arcLink(name), royals:name === "couronnes" ? royalDecks : undefined}
  };
  for (const role of roles) {
    const id = name + "-" + role;
    const ciphertext = seal(packets[role], id, codes[name][role]);
    fs.writeFileSync(path.join(output, id + ".json"), JSON.stringify(ciphertext) + "\n");
  }
  accessGuide.push(arc.public.title.toUpperCase(), "Joueurs  " + arcLink(name),
    "Phrase joueur  " + codes[name].joueur, "MJ  " + arcLink(name, "mj"),
    "Phrase MJ  " + codes[name].mj, "Tableau  " + (challonge || "En attente de création"), "");
}
fs.writeFileSync(path.join(privateDir, "Acces-prives.txt"), accessGuide.join("\n"));
for (const deck of royalDecks) {
  fs.writeFileSync(path.join(privateDecks, "vesper-regicide-" + deck.rank + "-" + deck.slug + ".ydk"), deck.ydk);
  console.log(deck.rank + " " + deck.theme + " — " + deck.mainSize + " Main / " + deck.extraSize + " Extra / " +
    deck.modernNames + " noms post-HAT (" + deck.modernCopies + " exemplaires)");
}
console.log("Six sealed documents built.");
