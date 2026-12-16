#!/usr/bin/env bash
set -e
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js 22 LTS is required. Install it from https://nodejs.org/"
  exit 1
fi
npm install
npm run dev
