#!/bin/bash
# Foremanos ecosystem stabilizer — runs at every session/startup.
# Checks: HUD, OpenClaw bridge, MCP tools, auth, queues, connectors, memory, tasks, approvals.

set -euo pipefail

PASS="✅"
WARN="⚠️ "
FAIL="❌"

report() { echo "  $1 $2"; }

echo ""
echo "═══════════════════════════════════════════════"
echo "  FOREMANOS — Ecosystem Stabilization Check"
echo "  $(date '+%Y-%m-%d %H:%M:%S %Z')"
echo "═══════════════════════════════════════════════"
echo ""

# ── 1. HUD alive ────────────────────────────────────────────────────────────
echo "[ HUD ]"
if [ -d "${CLAUDE_PROJECT_DIR:-.}" ] && [ -f "${CLAUDE_PROJECT_DIR:-..}/README.md" ]; then
  report "$PASS" "Project root reachable: ${CLAUDE_PROJECT_DIR:-$(pwd)}"
else
  report "$WARN" "CLAUDE_PROJECT_DIR not set or README missing (falling back to cwd)"
fi

# ── 2. OpenClaw bridge alive ─────────────────────────────────────────────────
echo ""
echo "[ OpenClaw Bridge ]"
OPENCLAW_SOCKET="${OPENCLAW_SOCKET:-}"
OPENCLAW_URL="${OPENCLAW_URL:-}"
if [ -n "$OPENCLAW_SOCKET" ]; then
  if [ -S "$OPENCLAW_SOCKET" ]; then
    report "$PASS" "Unix socket alive: $OPENCLAW_SOCKET"
  else
    report "$FAIL" "Socket path set but not found: $OPENCLAW_SOCKET"
  fi
elif [ -n "$OPENCLAW_URL" ]; then
  if curl -sf --max-time 3 "$OPENCLAW_URL/health" > /dev/null 2>&1; then
    report "$PASS" "HTTP bridge healthy: $OPENCLAW_URL"
  else
    report "$WARN" "HTTP bridge unreachable: $OPENCLAW_URL"
  fi
else
  report "$WARN" "OPENCLAW_SOCKET / OPENCLAW_URL not configured — bridge check skipped"
fi

# ── 3. MCP tools enumerate ───────────────────────────────────────────────────
echo ""
echo "[ MCP Tools ]"
MCP_CONFIG="${CLAUDE_PROJECT_DIR:-.}/.claude/settings.json"
if [ -f "$MCP_CONFIG" ]; then
  MCP_COUNT=$(python3 -c "
import json, sys
try:
    d = json.load(open('$MCP_CONFIG'))
    servers = d.get('mcpServers', {})
    print(len(servers))
except Exception as e:
    print(0)
" 2>/dev/null || echo 0)
  if [ "$MCP_COUNT" -gt 0 ]; then
    report "$PASS" "$MCP_COUNT MCP server(s) declared in settings.json"
  else
    report "$WARN" "settings.json present but no mcpServers declared"
  fi
else
  report "$WARN" "settings.json not found — MCP server inventory unavailable"
fi

# ── 4. Auth state ────────────────────────────────────────────────────────────
echo ""
echo "[ Auth State ]"
AUTH_VARS_PRESENT=0
for v in ANTHROPIC_API_KEY GITHUB_TOKEN CLAUDE_API_KEY; do
  if [ -n "${!v:-}" ]; then
    report "$PASS" "$v is set (${#!v} chars)"
    AUTH_VARS_PRESENT=$((AUTH_VARS_PRESENT + 1))
  fi
done
if [ "$AUTH_VARS_PRESENT" -eq 0 ]; then
  report "$WARN" "No recognised auth env vars found (ANTHROPIC_API_KEY, GITHUB_TOKEN, CLAUDE_API_KEY)"
fi

# ── 5. Render queue state ────────────────────────────────────────────────────
echo ""
echo "[ Render Queue ]"
RENDER_QUEUE_DIR="${RENDER_QUEUE_DIR:-}"
if [ -n "$RENDER_QUEUE_DIR" ] && [ -d "$RENDER_QUEUE_DIR" ]; then
  COUNT=$(ls -1 "$RENDER_QUEUE_DIR" 2>/dev/null | wc -l | tr -d ' ')
  if [ "$COUNT" -eq 0 ]; then
    report "$PASS" "Render queue empty: $RENDER_QUEUE_DIR"
  else
    report "$WARN" "$COUNT item(s) pending in render queue: $RENDER_QUEUE_DIR"
  fi
else
  report "$WARN" "RENDER_QUEUE_DIR not configured — render queue check skipped"
fi

# ── 6. Notification queue ────────────────────────────────────────────────────
echo ""
echo "[ Notification Queue ]"
NOTIF_QUEUE_DIR="${NOTIF_QUEUE_DIR:-}"
if [ -n "$NOTIF_QUEUE_DIR" ] && [ -d "$NOTIF_QUEUE_DIR" ]; then
  COUNT=$(ls -1 "$NOTIF_QUEUE_DIR" 2>/dev/null | wc -l | tr -d ' ')
  if [ "$COUNT" -eq 0 ]; then
    report "$PASS" "Notification queue empty"
  else
    report "$WARN" "$COUNT pending notification(s) in $NOTIF_QUEUE_DIR"
  fi
else
  report "$WARN" "NOTIF_QUEUE_DIR not configured — notification queue check skipped"
fi

# ── 7. Connector health ──────────────────────────────────────────────────────
echo ""
echo "[ Connectors ]"
CONNECTOR_URLS="${CONNECTOR_URLS:-}"
if [ -n "$CONNECTOR_URLS" ]; then
  IFS=',' read -ra URLS <<< "$CONNECTOR_URLS"
  for url in "${URLS[@]}"; do
    url="$(echo "$url" | xargs)"  # trim whitespace
    if curl -sf --max-time 3 "$url/health" > /dev/null 2>&1; then
      report "$PASS" "Connector healthy: $url"
    else
      report "$FAIL" "Connector unreachable: $url"
    fi
  done
else
  report "$WARN" "CONNECTOR_URLS not set — connector health check skipped"
fi

# ── 8. Memory status ─────────────────────────────────────────────────────────
echo ""
echo "[ Memory ]"
if command -v free > /dev/null 2>&1; then
  MEM_LINE=$(free -h | awk '/^Mem:/ {print "total=" $2 "  used=" $3 "  free=" $4 "  available=" $7}')
  report "$PASS" "$MEM_LINE"
else
  report "$WARN" "'free' not available — memory status unavailable"
fi

# ── 9. Active runtime tasks ───────────────────────────────────────────────────
echo ""
echo "[ Runtime Tasks ]"
TASK_DIR="${TASK_DIR:-}"
if [ -n "$TASK_DIR" ] && [ -d "$TASK_DIR" ]; then
  ACTIVE=$(find "$TASK_DIR" -name "*.running" 2>/dev/null | wc -l | tr -d ' ')
  if [ "$ACTIVE" -eq 0 ]; then
    report "$PASS" "No active runtime task files in $TASK_DIR"
  else
    report "$WARN" "$ACTIVE active task(s) found in $TASK_DIR"
  fi
else
  PROC_COUNT=$(pgrep -c -f "foremanos" 2>/dev/null || echo 0)
  if [ "$PROC_COUNT" -gt 0 ]; then
    report "$WARN" "$PROC_COUNT foremanos process(es) already running"
  else
    report "$PASS" "No stale foremanos processes detected"
  fi
fi

# ── 10. Staged approvals ─────────────────────────────────────────────────────
echo ""
echo "[ Staged Approvals ]"
APPROVAL_DIR="${APPROVAL_DIR:-}"
if [ -n "$APPROVAL_DIR" ] && [ -d "$APPROVAL_DIR" ]; then
  PENDING=$(find "$APPROVAL_DIR" -name "*.pending" 2>/dev/null | wc -l | tr -d ' ')
  if [ "$PENDING" -eq 0 ]; then
    report "$PASS" "No pending approvals"
  else
    report "$WARN" "$PENDING approval(s) awaiting action in $APPROVAL_DIR"
  fi
else
  # Fallback: check git for staged but uncommitted changes
  if git -C "${CLAUDE_PROJECT_DIR:-.}" diff --cached --quiet 2>/dev/null; then
    report "$PASS" "No staged git changes awaiting commit"
  else
    STAGED=$(git -C "${CLAUDE_PROJECT_DIR:-.}" diff --cached --name-only 2>/dev/null | wc -l | tr -d ' ')
    report "$WARN" "$STAGED file(s) staged in git but not yet committed"
  fi
fi

echo ""
echo "═══════════════════════════════════════════════"
echo "  Stabilization complete — session ready"
echo "═══════════════════════════════════════════════"
echo ""
