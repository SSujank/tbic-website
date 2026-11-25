#!/bin/bash
# Double-click this file to start the TBIC website.
# The first time, it installs what the project needs (about 1 minute).
cd "$(dirname "$0")"
export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"

echo ""
echo "  The Brain Injury Community — website"
echo "  ------------------------------------"

if ! command -v npm >/dev/null 2>&1; then
  echo ""
  echo "  Node.js isn't installed on this Mac."
  echo "  Opening nodejs.org — install the LTS version, then double-click this file again."
  open "https://nodejs.org"
  read -r -p "  Press Enter to close this window."
  exit 1
fi

if [ ! -d node_modules ] || [ package.json -nt node_modules ]; then
  echo ""
  echo "  Installing the project (first run only)…"
  npm install || { echo "  Install failed — check your internet connection."; read -r -p "  Press Enter to close."; exit 1; }
fi

echo ""
echo "  Starting… your browser will open at http://localhost:5173"
echo "  Keep this window open while you use the site. Close it to stop the website."
echo ""
npm run dev
