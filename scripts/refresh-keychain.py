#!/usr/bin/env python3
"""Rebuild catalog + cursor-plugins rings in src/data/keychain.json.

Preserves darkhearts / playbook / minted keys. Recomputes power tiers for
linked rings. Run from repo root:

  python3 scripts/refresh-keychain.py
"""
from __future__ import annotations

import json
import re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
KEYCHAIN = ROOT / "src" / "data" / "keychain.json"
CATALOG = ROOT / "src" / "data" / "catalog.json"
CURSOR_CACHE = Path("/home/ubuntu/.cursor/plugins/cache/cursor-public")
# Agent config often aliases this path:
CURSOR_CACHE_ALIASES = [
    CURSOR_CACHE,
    Path("/home/cursor/.cursor/plugins/cache/cursor-public"),
]

PLUGIN_FAMILY = {
    "649": "vercel",
    "4457": "cockroachdb",
    "26098678": "aws",
    "26098676": "bedrock-agents",
    "546": "browserstack",
    "1411": "datadog",
    "6198": "aws-dsql",
}

TIER_BANDS = [
    (95, "Mythic"),
    (80, "Masterwork"),
    (60, "Forge"),
    (40, "Flame"),
    (20, "Ember"),
    (0, "Spark"),
]


def tier_for(power: int) -> str:
    for lo, name in TIER_BANDS:
        if power >= lo:
            return name
    return "Spark"


def frontmatter(text: str) -> dict:
    if not text.startswith("---"):
        return {}
    end = text.find("\n---", 3)
    if end < 0:
        return {}
    data = {}
    for line in text[3:end].splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            data[k.strip()] = v.strip().strip('"').strip("'")
    return data


def discover_cursor_skills() -> list[dict]:
    base = next((p for p in CURSOR_CACHE_ALIASES if p.exists()), None)
    if not base:
        return []
    out = []
    for plugin_id, family in PLUGIN_FAMILY.items():
        pdir = base / plugin_id
        if not pdir.is_dir():
            continue
        hashes = [d for d in pdir.iterdir() if d.is_dir()]
        if not hashes:
            continue
        root = max(hashes, key=lambda d: d.stat().st_mtime)
        for skill_md in root.rglob("SKILL.md"):
            slug = skill_md.parent.name
            if slug == "upstream":
                slug = f"{skill_md.parent.parent.name}-upstream"
            text = skill_md.read_text(errors="ignore")[:2500]
            fm = frontmatter(text)
            name = fm.get("name") or slug
            desc = fm.get("description") or ""
            if not desc:
                body = re.sub(r"^---.*?---\s*", "", text, flags=re.S)
                for line in body.splitlines():
                    line = line.strip()
                    if line and not line.startswith("#"):
                        desc = line[:200]
                        break
            # Plugin skills are reference keys — modest power unless meta
            meta = slug in {
                "bootstrap",
                "verification",
                "knowledge-update",
                "ddtoolsets",
                "ddsetup",
                "ddconfig",
                "skillmaster",
            } or "benchmark" in slug or slug.endswith("-eval")
            power = 38 if meta else 28
            out.append(
                {
                    "id": f"cursor/{family}/{slug}",
                    "slug": slug,
                    "name": name,
                    "ring": "cursor-plugins",
                    "family": family,
                    "focus": desc[:220],
                    "origin": f"Cursor plugin cache · pluginId={plugin_id}",
                    "path": str(skill_md),
                    "status": "reference",
                    "calls": 0,
                    "xp": 10 if meta else 4,
                    "power": power,
                    "tier": tier_for(power),
                    "confidence": "high",
                    "pluginId": plugin_id,
                }
            )
    out.sort(key=lambda k: (k["family"], k["slug"]))
    return out


def catalog_skill_keys() -> list[dict]:
    if not CATALOG.exists():
        return []
    cat = json.loads(CATALOG.read_text())
    items = []
    for i in cat.get("items", []):
        kind = (i.get("kind") or "").lower()
        catg = i.get("category") or ""
        name = i.get("name") or ""
        if kind == "skill" or catg == "Skills" or "skill" in name.lower():
            items.append(i)
    out = []
    for i in items:
        slug = re.sub(r"[^a-z0-9]+", "-", (i.get("name") or "item").lower()).strip("-")[:64]
        badge = (i.get("badge") or "").lower()
        conf = (i.get("confidence") or "medium").lower()
        power = 35
        if badge == "official":
            power = 48
        elif badge in ("popular", "verified"):
            power = 42
        if conf == "high":
            power += 4
        out.append(
            {
                "id": f"catalog/{slug}",
                "slug": slug,
                "name": i.get("name"),
                "ring": "catalog",
                "family": i.get("category") or "Skills",
                "kind": i.get("kind"),
                "focus": (i.get("what") or "")[:220],
                "why": (i.get("why_great") or "")[:180],
                "origin": f"Armory catalog · generated {cat.get('generated')}",
                "path": i.get("install_or_access") or i.get("source_url"),
                "source_url": i.get("source_url"),
                "status": "reference",
                "calls": 0,
                "xp": 8,
                "power": min(power, 59),
                "tier": tier_for(min(power, 59)),
                "confidence": i.get("confidence") or "medium",
                "badge": i.get("badge"),
            }
        )
    return out


def load_keychain() -> dict:
    if KEYCHAIN.exists():
        return json.loads(KEYCHAIN.read_text())
    return {
        "version": 1,
        "master": "skillmaster",
        "generated": None,
        "rings": {},
        "keys": [],
        "stats": {},
    }


PRESERVE_RINGS = {"darkhearts", "playbook"}


def main() -> None:
    kc = load_keychain()
    preserved = [k for k in kc.get("keys", []) if k.get("ring") in PRESERVE_RINGS]
    # re-tier preserved based on their power
    for k in preserved:
        k["tier"] = tier_for(int(k.get("power") or 0))

    cursor = discover_cursor_skills()
    catalog = catalog_skill_keys()
    keys = preserved + catalog + cursor

    # unique by id (darkhearts wins)
    seen = set()
    uniq = []
    for k in keys:
        if k["id"] in seen:
            continue
        seen.add(k["id"])
        uniq.append(k)

    by_ring: dict[str, int] = {}
    by_tier: dict[str, int] = {}
    for k in uniq:
        by_ring[k["ring"]] = by_ring.get(k["ring"], 0) + 1
        by_tier[k["tier"]] = by_tier.get(k["tier"], 0) + 1

    kc.update(
        {
            "version": 1,
            "master": "skillmaster",
            "generated": date.today().isoformat(),
            "charter": kc.get("charter") or "docs/SKILLMASTER.md",
            "sourcesScanned": kc.get("sourcesScanned") or [],
            "note": "DarkHearts + playbook keys preserved; catalog & cursor-plugins refreshed.",
            "rings": {
                "darkhearts": "Owned / minted skills under skills/ or ~/.claude/skills/",
                "playbook": "In-app playbooks paired with a skill",
                "catalog": "Armory research catalog skill listings",
                "cursor-plugins": "Cursor plugin SKILL.md cache on this machine",
            },
            "tiers": {name: f">={lo}" for lo, name in TIER_BANDS},
            "keys": uniq,
            "stats": {
                "total": len(uniq),
                "byRing": by_ring,
                "byTier": by_tier,
                "cursorDiscovered": len(cursor),
                "catalogLinked": len(catalog),
                "darkhearts": by_ring.get("darkhearts", 0),
            },
        }
    )
    KEYCHAIN.parent.mkdir(parents=True, exist_ok=True)
    KEYCHAIN.write_text(json.dumps(kc, indent=2) + "\n")
    print(
        f"Wrote {KEYCHAIN.relative_to(ROOT)} · {len(uniq)} keys "
        f"(darkhearts={by_ring.get('darkhearts', 0)}, "
        f"catalog={len(catalog)}, cursor={len(cursor)})"
    )


if __name__ == "__main__":
    main()
