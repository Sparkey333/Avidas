#!/usr/bin/env python3
"""Rebuild catalog + cursor-plugins rings in src/data/keychain.json.

DarkHearts + playbook keys load from src/data/keychain-darkhearts.json
(source of truth for steps, links, local Mac paths).

  python3 scripts/refresh-keychain.py
"""
from __future__ import annotations

import json
import re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
KEYCHAIN = ROOT / "src" / "data" / "keychain.json"
DARKHEARTS = ROOT / "src" / "data" / "keychain-darkhearts.json"
CATALOG = ROOT / "src" / "data" / "catalog.json"
CURSOR_CACHE_ALIASES = [
    Path("/home/ubuntu/.cursor/plugins/cache/cursor-public"),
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

FAMILY_LINKS = {
    "vercel": [
        {"label": "Vercel docs", "url": "https://vercel.com/docs"},
        {"label": "AI SDK", "url": "https://sdk.vercel.ai/docs"},
    ],
    "cockroachdb": [
        {"label": "CockroachDB docs", "url": "https://www.cockroachlabs.com/docs/"},
    ],
    "aws": [
        {"label": "AWS docs", "url": "https://docs.aws.amazon.com/"},
    ],
    "bedrock-agents": [
        {"label": "Bedrock AgentCore", "url": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html"},
    ],
    "browserstack": [
        {"label": "BrowserStack Automate", "url": "https://www.browserstack.com/docs/automate"},
    ],
    "datadog": [
        {"label": "Datadog docs", "url": "https://docs.datadoghq.com/"},
    ],
    "aws-dsql": [
        {"label": "Aurora DSQL", "url": "https://docs.aws.amazon.com/aurora-dsql/latest/userguide/what-is-aurora-dsql.html"},
    ],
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


def load_owned_keys() -> list[dict]:
    if not DARKHEARTS.exists():
        return []
    data = json.loads(DARKHEARTS.read_text())
    keys = list(data.get("keys") or [])
    keys.extend(data.get("playbooks") or [])
    for k in keys:
        k["tier"] = tier_for(int(k.get("power") or 0))
        if "localMac" not in k and data.get("localMac"):
            k["localMacHome"] = data["localMac"].get("home")
    return keys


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
            meta = slug in {
                "bootstrap",
                "verification",
                "knowledge-update",
                "ddtoolsets",
                "ddsetup",
                "ddconfig",
            } or "benchmark" in slug or slug.endswith("-eval")
            power = 38 if meta else 28
            links = list(FAMILY_LINKS.get(family, []))
            steps = [
                {"t": f"When relevant, read the skill at the path below"},
                {"t": f"Follow the skill’s procedure for {family}"},
                {"t": "Open family docs from the links on this key"},
            ]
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
                    "steps": steps,
                    "links": links,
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
        power = min(power, 59)
        install = i.get("install_or_access") or ""
        source = i.get("source_url") or ""
        links = []
        if source and str(source).startswith("http"):
            links.append({"label": "Source / site", "url": source})
        if install.startswith("http"):
            links.append({"label": "Install / access", "url": install})
        links.append({"label": "Claude plugins", "url": "https://claude.com/plugins"})
        links.append({"label": "Discover plugins docs", "url": "https://code.claude.com/docs/en/discover-plugins"})
        steps = []
        steps.append({"t": "Open the source site and confirm the listing is current"})
        if install and not str(install).startswith("http"):
            steps.append({"t": "Install / access", "c": install})
        else:
            steps.append({"t": "Open install / access URL from the links on this key"})
        steps.append({"t": "After install, mark this key inspected in Skillmaster"})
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
                "path": install or source,
                "source_url": source,
                "status": "reference",
                "calls": 0,
                "xp": 8,
                "power": power,
                "tier": tier_for(power),
                "confidence": i.get("confidence") or "medium",
                "badge": i.get("badge"),
                "steps": steps,
                "links": links,
            }
        )
    return out


def main() -> None:
    owned = load_owned_keys()
    cursor = discover_cursor_skills()
    catalog = catalog_skill_keys()
    keys = owned + catalog + cursor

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

    local_mac = {}
    if DARKHEARTS.exists():
        local_mac = json.loads(DARKHEARTS.read_text()).get("localMac") or {}

    kc = {
        "version": 2,
        "master": "skillmaster",
        "generated": date.today().isoformat(),
        "charter": "docs/SKILLMASTER.md",
        "localMac": local_mac,
        "note": "DarkHearts from keychain-darkhearts.json; catalog & cursor-plugins refreshed with steps + links.",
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
        "sourcesScanned": [
            "src/data/keychain-darkhearts.json",
            "src/data/catalog.json",
            "Cursor plugin SKILL.md cache",
            "docs/CASE-STUDY-*.md",
            "cloud agent transcripts (Skillmaster minting)",
        ],
    }
    KEYCHAIN.parent.mkdir(parents=True, exist_ok=True)
    KEYCHAIN.write_text(json.dumps(kc, indent=2) + "\n")
    print(
        f"Wrote {KEYCHAIN.relative_to(ROOT)} · {len(uniq)} keys "
        f"(darkhearts={by_ring.get('darkhearts', 0)}, "
        f"catalog={len(catalog)}, cursor={len(cursor)})"
    )


if __name__ == "__main__":
    main()
