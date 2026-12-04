#!/usr/bin/env bash
# Set up (or re-run to update) the Florivest site on an Ubuntu VPS. Run as root:
#   bash setup.sh
# Built for a SHARED server: it only adds its own folder, user, systemd service and nginx site.
# It does not change the system Node version, other nginx sites or the firewall.
set -euo pipefail

REPO=https://github.com/AkshitxVerma/florivest.git
APP=/var/www/florivest
DOMAIN=florivest.com
PORT=${PORT:-3040}
SITE=/etc/nginx/sites-available/$DOMAIN.conf

need() { command -v "$1" >/dev/null 2>&1; }
missing=()
need git || missing+=(git)
need nginx || missing+=(nginx)
need certbot || missing+=(certbot python3-certbot-nginx)
if [ ${#missing[@]} -gt 0 ]; then apt-get update -y && DEBIAN_FRONTEND=noninteractive apt-get install -y "${missing[@]}"; fi

if ! need node; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash - && apt-get install -y nodejs
fi
node -e 'const [a,b]=process.versions.node.split(".").map(Number); if (a<20||(a===20&&b<19)) { console.error("Node 20.19+ needed, found "+process.versions.node); process.exit(1) }'

if ss -tln | grep -q ":$PORT\b" && ! systemctl is-active --quiet florivest; then
  echo "Port $PORT is already used by something else. Re-run with PORT=<free port> bash setup.sh"; exit 1
fi

id florivest >/dev/null 2>&1 || useradd --system --home-dir "$APP" --shell /usr/sbin/nologin florivest

if [ -d "$APP/.git" ]; then
  sudo -u florivest git -C "$APP" pull --ff-only
else
  git clone "$REPO" "$APP"
  chown -R florivest:florivest "$APP"
fi
[ -f "$APP/.env.local" ] || { install -o florivest -g florivest -m 600 /dev/null "$APP/.env.local"; }

sudo -u florivest -H bash -c "cd $APP && npm ci --no-audit --no-fund && npm run build"

cat > /etc/systemd/system/florivest.service <<EOF
[Unit]
Description=Florivest website ($DOMAIN)
After=network.target

[Service]
User=florivest
WorkingDirectory=$APP
Environment=NODE_ENV=production PORT=$PORT HOST=127.0.0.1
ExecStart=$(command -v node) dist-server/prod.js
Restart=always
RestartSec=3
NoNewPrivileges=true
ProtectSystem=full
PrivateTmp=true

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable florivest >/dev/null
systemctl restart florivest
sleep 2
curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" && echo "Site is running on 127.0.0.1:$PORT."

# nginx site (HTTP only; certbot adds HTTPS below). Left alone if certbot already edited it.
if ! grep -q "managed by Certbot" "$SITE" 2>/dev/null; then
cat > "$SITE" <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN www.$DOMAIN;
    client_max_body_size 64k;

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
fi
ln -sf "$SITE" "/etc/nginx/sites-enabled/$DOMAIN.conf"
nginx -t && systemctl reload nginx

MYIP=$(curl -fsS -4 https://api.ipify.org || true)
DNSIP=$(getent ahostsv4 "$DOMAIN" | awk 'NR==1{print $1}' || true)
WWWIP=$(getent ahostsv4 "www.$DOMAIN" | awk 'NR==1{print $1}' || true)
if [ -d "/etc/letsencrypt/live/$DOMAIN" ]; then
  echo "HTTPS already set up: https://www.$DOMAIN"
elif [ -n "$MYIP" ] && [ "$DNSIP" = "$MYIP" ] && [ "$WWWIP" = "$MYIP" ]; then
  certbot --nginx --non-interactive --agree-tos --redirect --cert-name "$DOMAIN" -d "$DOMAIN" -d "www.$DOMAIN"
  echo "Done: https://www.$DOMAIN"
else
  echo "DNS does not point here yet ($DOMAIN -> ${DNSIP:-none}, www -> ${WWWIP:-none}, this VPS is ${MYIP:-unknown})."
  echo "Set A records for @ and www to $MYIP at Hostinger, then re-run this script for HTTPS."
fi
