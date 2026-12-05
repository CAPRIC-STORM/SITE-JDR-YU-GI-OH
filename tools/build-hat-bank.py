"""Build the HAT bank, its individual Omega decks and the collection archive."""
from argparse import ArgumentParser
from collections import Counter
from io import BytesIO
import json
from pathlib import Path
from subprocess import check_output
from urllib.parse import urlsplit
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


ROOT = Path(__file__).resolve().parent.parent
LEVELS = {"early", "inter", "odd"}


def js_assignment(filename, prefix):
    return json.loads((ROOT / filename).read_text(encoding="utf-8-sig").strip()
                      .removeprefix(prefix).removesuffix(";"))


def zip_decks(files):
    with BytesIO() as stream:
        with ZipFile(stream, "w") as archive:
            for name, content in sorted(files.items()):
                entry = ZipInfo(name)
                entry.compress_type = ZIP_DEFLATED
                archive.writestr(entry, content)
        return stream.getvalue()


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verify existing site exports.")
    args = parser.parse_args()
    config = json.loads(check_output(
        ["node", "-e", "process.stdout.write(JSON.stringify(require('./tools/hat-bank-recipes.cjs')))"],
        cwd=ROOT, encoding="utf-8"))
    catalog = []
    for path in sorted(ROOT.glob("formats-cards-*.js")):
        contents = path.read_text(encoding="utf-8").strip()
        catalog += json.loads(contents.removeprefix("window.VESPER_CARD_SECTIONS.push(").removesuffix(");"))
    lookup = {card[1]: card for card in catalog}
    existing = js_assignment("npc-decks.js", "window.VESPER_NPC_DECKS=")
    used_ids = {deck["id"] for deck in existing}
    archives = {archive["id"]: archive for archive in config["archives"]}
    assert len(archives) == len(config["archives"]), "Repeated Edison archive id"
    for archive in archives.values():
        url = urlsplit(archive["url"])
        assert url.scheme == "https" and url.hostname == "ygoprodeck.com" and url.path.lower().startswith("/deck/")

    files = {}
    bank = []
    errors = []
    for deck in config["decks"]:
        slug = deck["id"]
        if slug in used_ids or slug in archives or deck["rank"] not in LEVELS:
            errors.append(f"{slug}: repeated id or invalid difficulty")
        used_ids.add(slug)
        sections = {}
        ids = {}
        counts = Counter()
        for area in ("main", "extra"):
            sections[area], ids[area] = [], []
            for line in deck.get(area, "").strip().split("|"):
                if not line.strip():
                    continue
                qty, name = line.strip().split(" ", 1)
                qty = int(qty)
                card = lookup.get(name)
                if not card:
                    errors.append(f"{slug}: unknown {name}")
                    continue
                card_id, _, fr, cid, _, extra, limit, *_ = card
                counts[name] += qty
                if qty < 1 or counts[name] > limit or bool(extra) != (area == "extra"):
                    errors.append(f"{slug}: illegal {name} ({limit} max, {area}, {counts[name]} copies)")
                sections[area].append([qty, fr, cid])
                ids[area] += [str(card_id)] * qty
        if len(ids["main"]) != 40 or len(ids["extra"]) > 15:
            errors.append(f"{slug}: {len(ids['main'])} Main / {len(ids['extra'])} Extra")
        ace = lookup.get(deck["ace"])
        if not ace or not counts[deck["ace"]]:
            errors.append(f"{slug}: signature card missing")
            continue
        archive_id = deck.get("archive")
        if archive_id and archive_id not in archives:
            errors.append(f"{slug}: missing Edison reference {archive_id}")
        path = f"decks/hat/vesper-hat-{slug}.ydk"
        files[path] = ("\n".join(["#created by Vesper", "#main", *ids["main"],
                                 "#extra", *ids["extra"], "!side"]) + "\n").encode("ascii")
        item = {key: value for key, value in deck.items() if key not in {"main", "extra", "ace"}}
        item.update(path=path, main=len(ids["main"]), extra=len(ids["extra"]), ace=[ace[2], ace[3]], cards=sections)
        bank.append(item)

    for archive in archives.values():
        if archive.get("hatDeck") and archive["hatDeck"] not in used_ids:
            errors.append(f"{archive['id']}: missing related HAT deck {archive['hatDeck']}")
    if errors:
        raise SystemExit("\n".join(errors))
    downloads = {Path(deck["path"]).name: (ROOT / deck["path"]).read_bytes().replace(b"\r\n", b"\n")
                 for deck in existing}
    downloads.update({Path(path).name: content for path, content in files.items()})
    files["decks/hat/vesper-banque-hat.zip"] = zip_decks(downloads)
    new = {Path(deck["path"]).name: files[deck["path"]] for deck in bank}
    files["decks/hat/vesper-nouveautes-hat.zip"] = zip_decks(new)
    latest_wave = max((deck.get("wave", 1) for deck in bank), default=1)
    latest = {Path(deck["path"]).name: files[deck["path"]] for deck in bank if deck.get("wave", 1) == latest_wave}
    files["decks/hat/vesper-derniere-vague-hat.zip"] = zip_decks(latest)
    data = dict(decks=bank, archives=list(archives.values()))
    files["hat-bank.js"] = ("window.VESPER_HAT_BANK=" + json.dumps(
        data, ensure_ascii=False, separators=(",", ":")) + ";\n").encode("utf-8")
    for path, content in files.items():
        output = ROOT / path
        if args.check:
            actual = output.read_bytes()
            if output.suffix in {".ydk", ".js"}:
                actual = actual.replace(b"\r\n", b"\n")
            if content != actual:
                raise SystemExit(f"Regenerate {path}")
        else:
            output.write_bytes(content)
    print(f"{len(bank)} additions, {len(downloads)} playable decks, {len(archives)} Edison references")


if __name__ == "__main__":
    main()
