#!/usr/bin/env bash
# Conductor run action: starts the Astro dev server on this workspace's port.
# In Conductor: Settings → this repository → Actions → add an action:
#   bash script/conductor-run.sh
# Each workspace gets its own CONDUCTOR_PORT, so several can run at once.
set -euo pipefail

# CONDUCTOR_PORT is only set in local workspaces; fall back to Astro's default elsewhere.
PORT="${CONDUCTOR_PORT:-4321}"

# --ignore-lock keeps the server in the foreground. Astro 7 otherwise detaches into a background
# process when it detects an AI agent environment (CLAUDECODE, AI_AGENT, ...), and Conductor's
# Stop button could no longer reach it. Each workspace has its own port, so the lock isn't needed.
# exec so Conductor's Stop (SIGTERM) reaches the dev server directly.
exec npm run dev -- --port "$PORT" --ignore-lock
