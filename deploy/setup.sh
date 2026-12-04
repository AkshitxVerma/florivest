#!/usr/bin/env bash
# One-time setup of the Florivest site on an Ubuntu/Debian VPS. Run as root:
#   bash setup.sh
# Safe to re-run. Installs Node 22, nginx, certbot; runs the site as a systemd service
# behind nginx on florivest.com and www.florivest.com, with HTTPS once DNS points here.
set -euo pipefail

REPO=https://github.com/AkshitxVerma/florivest.git
APP=/var/www/florivest
DOMAIN=florivest.com
PORT=3000

export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get install -y ca-certificates curl git nginx certbot python3-certbot-nginx

if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 22 ]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi

id florivest >/dev/null 2>&1 || useradd --system --home "$APP" --shell /usr/sbin/nologin florivest

if [ -d "$APP/.git" ]; then
  git -C "$APP" pull --ff-only
else
  git clone "$REPO" "$APP"
fi
touch "$APP/.env.local" && chmod 600 "$APP/.env.local"
chown -R florivest:florivest "$APP"

sudo -u florivest -H bash -c "cd $APP && npm ci --no-audit --no-fund && npm run build"

cat > /etc/systemd/system/florivest.service <<EOF
[Unit]
Description=Florivest website
After=network.target

[Service]
User=florivest
WorkingDirectory=$APP
Environment=NODE_ENV=production PORT=$PORT HOST=127.0.0.1
ExecStart=/usr/bin/node dist-server/prod.js
Restart=always
RestartSec=3
NoNewPrivileges=true
ProtectSystem=full
PrivateTmp=true

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable --now florivest
systemctl restart florivest

cat > /etc/nginx/sites-available/florivest <<EOF
server {
  listen 80;
  listen [::]:80;
  server_name $DOMAIN www.$DOMAIN;
  client_max_body_size 64k;

  gzip on;
  gzip_types text/css application/javascript text/javascript application/json image/svg+xml;

  add_header X-Content-Type-Options nosniff always;
  add_header Referrer-Policy strict-origin-when-cross-origin always;
  add_header X-Frame-Options SAMEORIGIN always;

  location / {
    proxy_pass http://127.0.0.1:$PORT;
    proxy_http_version 1.1;
    proxy_set_header Host \$host;
    proxy_set_header X-Real-IP \$remote_addr;
    proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto \$scheme;
  }
}
EOF
ln -sf /etc/nginx/sites-available/florivest /etc/nginx/sites-enabled/florivest
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

if command -v ufw >/dev/null && ufw status | grep -q "Status: active"; then
  ufw allow 'Nginx Full'
fi

sleep 2
curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" && echo "Site is running on port $PORT."

MYIP=$(curl -fsS -4 https://api.ipify.org || true)
DNSIP=$(getent ahostsv4 "$DOMAIN" | awk 'NR==1{print $1}' || true)
WWWIP=$(getent ahostsv4 "www.$DOMAIN" | awk 'NR==1{print $1}' || true)
if [ -n "$MYIP" ] && [ "$DNSIP" = "$MYIP" ] && [ "$WWWIP" = "$MYIP" ]; then
  certbot --nginx --non-interactive --agree-tos --register-unsafely-without-email --redirect -d "$DOMAIN" -d "www.$DOMAIN"
  echo "Done: https://www.$DOMAIN"
else
  echo "DNS does not point here yet ($DOMAIN -> ${DNSIP:-none}, www -> ${WWWIP:-none}, this VPS is ${MYIP:-unknown})."
  echo "Add A records for @ and www pointing to $MYIP at Hostinger, wait for them to apply, then run this script again for HTTPS."
fi
