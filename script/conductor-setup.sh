#!/usr/bin/env bash
# Conductor setup script: runs once when a new workspace is created.
# In Conductor: Settings → this repository → Scripts → Setup script:
#   bash script/conductor-setup.sh
set -euo pipefail

# Clean, reproducible install from package-lock.json.
npm ci
