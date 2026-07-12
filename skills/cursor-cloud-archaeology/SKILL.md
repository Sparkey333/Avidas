---
name: cursor-cloud-archaeology
description: Recover context from prior Cursor Cloud agent runs via the cursor-cloud MCP (list, fetch transcripts, summarize). Use when chat history is missing, a related agent already ran, or Skillmaster needs evidence of repeated tasks.
---

# Cursor Cloud Archaeology

## Origin

- Minted from repeated use across Avidas cloud agents (2026-07-12):
  - `bc-38d8039c…` (mission refine) listed/fetched prior setup agent
  - `bc-49979b7b…` (Skillmaster / AI skill catalog) listed/fetched both prior runs
- Tools: `run-info`, `list-cloud-agents`, `batch-fetch-details`

## Focus

MCP → prior agents → transcripts under `/tmp/cursor/cloud-agent-transcripts/` → structured summary (never dump whole transcripts into context)

## Procedure

1. `GetMcpTools` for server `cursor-cloud`.
2. `run-info` for current identity.
3. `list-cloud-agents` (include archived if needed; page with `offset`).
4. `batch-fetch-details` with `include_transcripts` / `include_diff_metadata` as needed.
5. Summarize each transcript via a **subagent** — do not read huge `transcript.json` files directly.
6. Extract candidate skills (tasks done more than once) for Skillmaster minting.

## Evidence of repetition

Used on multiple Avidas cloud runs as the first move when product intent or prior setup context was missing.
