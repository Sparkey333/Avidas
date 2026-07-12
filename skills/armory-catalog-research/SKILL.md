---
name: armory-catalog-research
description: Refresh Avidas Armory catalog.json by researching current Claude Code skills, plugins, MCP servers, and related power-ups with verification. Use when the catalog is stale or the Research engine should be re-run.
---

# Armory Catalog Research

## Origin

- Built into Avidas Research view (`RESEARCH_PROMPT` in `src/js/views.js`).
- Native command: `claude_research` → writes `src/data/catalog.json`.
- Catalog generated 2026-06-29 (137 items); Skillmaster links Skills-ring entries into the keychain.

## Focus

Parallel research → adversarial fact-check → verified `catalog.json` for the Armory

## Procedure

1. Use the in-app Research button, or run Claude with the research prompt targeting `src/data/catalog.json`.
2. Require: name, kind, category, what, why_great, popularity_signal, install_or_access, source_url, badge, confidence.
3. Verify each listing still exists / is current before writing.
4. After refresh, run `scripts/refresh-keychain.py` so Skillmaster’s `catalog` ring stays aligned.
5. Do not overwrite DarkHearts minted keys when merging.

## Output shape

```json
{ "generated": "YYYY-MM-DD", "note": "", "count": N, "items": [ /* … */ ] }
```
