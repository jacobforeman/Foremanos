# Foreman Environment Context

Working directory: ~/Foreman/
Active project: Foreman OS — AI-governed business infrastructure. Alfred 8.0 is the operator layer. Lhotse Systems Division is the current revenue vehicle.

## What this is

Python-based HUD + AI operator system. Alfred 8.0 is the intelligence layer.
Governing package: ~/Foreman/foreman-os/paperclip-v3/

This GitHub repo (jacobforeman/Foremanos) is the version-controlled mirror of the Mac mini's ~/Foreman/ environment. The Mac mini at /Users/jf/ is the single local operator node — one machine, one execution substrate. Cloud sessions work through this repo; they cannot access the Mac mini filesystem directly.

## HUD Server

File: ~/Foreman/hud/server/hud_server.py (5,885 lines, stdlib only)
Run: `cd ~/Foreman/hud/server && python3 hud_server.py`
URL: http://localhost:8147
REPO_ROOT resolves via `Path(__file__).parent.parent.parent` → ~/Foreman/

**Do NOT use ~/Foreman/hud/hud_server.py — wrong REPO_ROOT.**

## Key data files (active, not archive)

- CRM / 91 OKC leads:   ops/tracker/tracker_data.json
- HUD state:            ops/hud/hud_state.json
- Runtime state:        runtime/state/hud_state.json
- Approval queue:       ops/hud/approval_queue.json
- Alfred log:           ops/alfred/alfred_log.json
- Agent log:            ops/agents/agent_log.json
- Bot registry:         ops/bots/bot_registry.json
- jj CLI:               jj (repo root)
- Session pulses:       ops/pulses/

## Directory map

- alfred/       — run_daily.py, queue_deduplicator.py, agents/, snowball/, tracker/
- foreman-os/   — paperclip-v3 governance (agents, skills, teams, COMPANY.md)
- hud/          — web dashboard
- hud/server/   — hud_server.py (this is the one to run)
- hud/config/   — launch.json
- ops/          — active data files (tracker, alfred, hud, agents, bots, pulses)
- runtime/      — runtime state overlay
- openclaw/     — execution substrate (not yet configured)
- models/       — local model layer (not yet configured)
- companies/    — lhotse-systems-division/, foreman-solutions/
- archive/jj-legacy/ — READ ONLY, do not edit or depend on

## Alfred org chart (paperclip-v3)

```
alfred-chief-operator
  ├── revenue-parent (lead-intake, follow-up, qualification, offer-routing)
  ├── delivery-parent (install-planner, template-deployment, qa-verification, client-update)
  ├── research-parent (niche-research, workflow-improvement, tool-scout)
  └── trading-desk (market-watch, signal-engine, risk-control, execution-ledger)
```

## Critical coding patterns

- JS in Python f-strings: always `${{var}}` not `${var}` (Python eats single braces)
- JSON responses: use `_json_response()` helper, never raw `self.wfile.write(json.dumps())`
- Action bands: 0-1 + auto_run = auto-execute; 2+ = requires_approval
- HUD port: 8147 local, /agent endpoint for LAN access
- Eval suite: `python3 jj eval` (44+ checks) — run before claiming any change done

## Known gaps (Phase 4 targets)

- `ops/alfred/alfred_actions.py` missing — `/api/alfred/state` returns error
- jj CLI internal paths need audit (may still reference old J&J paths)
- `alfred/tracker/tracker_data.json` is stub (2 records) — `ops/tracker/tracker_data.json` has the real 91-lead CRM

## Phase

Phase 3 complete. HUD running at localhost:8147 under FOREMAN OPS identity. Next: Alfred activation and routing wiring.
Full doctrine: FOREMAN.md

## Pulse log

Every Claude Code session logs a pulse to `ops/pulses/` on completion.
Format: `ops/pulses/YYYY-MM-DD-session-NN.json`
See ops/pulses/README.md for schema.

## Environment note for cloud sessions

Cloud Claude Code sessions (GitHub-connected) cannot access the Mac mini filesystem. To make files available in cloud sessions, they must be committed to this repo. Run verification and fixes directly on the Mac mini using the local `claude` CLI, then push results here.
