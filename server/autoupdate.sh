#!/bin/bash
# Liga a atualização automática do servidor: a cada minuto confere o GitHub e, se houver versão nova, baixa e reinicia.
set -e
cat > /usr/local/bin/uc-update <<'EOF'
#!/bin/bash
cd /opt/uc || exit 0
git fetch -q --depth 1 origin main || exit 0
if [ "$(git rev-parse HEAD)" != "$(git rev-parse FETCH_HEAD)" ]; then
  git reset -q --hard FETCH_HEAD
  (cd server && npm ci --omit=dev --silent)
  systemctl restart uc
fi
EOF
chmod +x /usr/local/bin/uc-update
cat > /etc/systemd/system/uc-update.service <<'EOF'
[Unit]
Description=Atualiza o servidor da Ultima Cacada
[Service]
Type=oneshot
ExecStart=/usr/local/bin/uc-update
EOF
cat > /etc/systemd/system/uc-update.timer <<'EOF'
[Unit]
Description=Confere versao nova do servidor a cada minuto
[Timer]
OnBootSec=1min
OnUnitActiveSec=1min
[Install]
WantedBy=timers.target
EOF
systemctl daemon-reload
systemctl enable --now uc-update.timer
echo "Atualização automática ligada."
