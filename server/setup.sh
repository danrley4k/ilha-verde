#!/usr/bin/env bash
# Instala o servidor da Última Caçada num Debian/Ubuntu novo (rodar como root).
# Uso: curl -fsSL https://raw.githubusercontent.com/danrley4k/ilha-verde/main/server/setup.sh | bash
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive
rm -f /etc/apt/sources.list.d/caddy.list /usr/share/keyrings/caddy-stable-archive-keyring.gpg   # sobra de tentativa antiga
apt-get update -y
apt-get install -y curl git ca-certificates gnupg debian-keyring debian-archive-keyring apt-transport-https ufw
# Node 22
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt-get install -y nodejs
# Código
if [ -d /opt/uc ]; then git -C /opt/uc pull -q; else git clone -q --depth 1 https://github.com/danrley4k/ilha-verde.git /opt/uc; fi
cd /opt/uc/server && npm ci --omit=dev
# Serviço (reinicia sozinho)
cat > /etc/systemd/system/uc.service <<UNIT
[Unit]
Description=Ultima Cacada server
After=network.target
[Service]
WorkingDirectory=/opt/uc/server
Environment=PORT=8787
ExecStart=/usr/bin/node server.js
Restart=always
RestartSec=2
[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload && systemctl enable --now uc
# HTTPS automático (Caddy do repositório oficial do Debian) usando IP.sslip.io
rm -f /etc/apt/sources.list.d/caddy.list /usr/share/keyrings/caddy-stable-archive-keyring.gpg
apt-get update -y && apt-get install -y caddy
IP=$(curl -4 -fsS https://api.ipify.org)
HOST="$IP.sslip.io"
cat > /etc/caddy/Caddyfile <<CADDY
$HOST {
  reverse_proxy localhost:8787
}
CADDY
systemctl restart caddy
ufw allow 22/tcp && ufw allow 80/tcp && ufw allow 443/tcp && ufw --force enable
echo; echo "PRONTO. Endereço para o jogo:  wss://$HOST"
bash /opt/uc/server/autoupdate.sh
