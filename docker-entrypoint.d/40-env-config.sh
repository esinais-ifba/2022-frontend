#!/bin/sh
set -eu

cat <<EOF >/usr/share/nginx/html/env-config.js
window.__APP_CONFIG__ = {
  API_URL: "${API_URL:-${REACT_APP_API_URL:-http://localhost:8080}}"
};
EOF
