#!/usr/bin/env bash
# Pull the latest code from GitHub, rebuild and restart. Run as root on the VPS:
#   bash /var/www/florivest/deploy/update.sh
set -euo pipefail
APP=/var/www/florivest
sudo -u florivest -H bash -c "cd $APP && git pull --ff-only && npm ci --no-audit --no-fund && npm run build"
systemctl restart florivest
sleep 2
curl -fsS -o /dev/null http://127.0.0.1:3000/ && echo "Updated and running."
