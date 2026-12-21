#!/usr/bin/env bash
# Runs on the server on every deploy. Safe to repeat.
set -euo pipefail

if ! command -v nginx >/dev/null; then
  export DEBIAN_FRONTEND=noninteractive
  apt-get update -q </dev/null
  apt-get install -y -q nginx </dev/null
  rm -f /etc/nginx/sites-enabled/default
fi

# Only the first deploy installs the config: later server-side changes
# (for example HTTPS added by certbot) must not be overwritten.
site=/etc/nginx/sites-available/hebrew
if [ ! -e "$site" ]; then
  install -m 644 /tmp/hebrew-nginx.conf "$site"
  ln -sfn "$site" /etc/nginx/sites-enabled/hebrew
fi
rm -f /tmp/hebrew-nginx.conf

nginx -t
systemctl enable --now nginx
systemctl reload nginx
