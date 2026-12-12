#!/bin/sh
set -eu
test -s package/luci-theme-wrtmax/Makefile
test -s package/luci-app-wrtmax-wizard/Makefile
sh -n files/etc/uci-defaults/99-wrtmax-defaults
sh -n package/luci-app-wrtmax-wizard/root/usr/libexec/wrtmax-wizard
python3 -m json.tool hardware/board-status.json >/dev/null
node --check package/luci-app-wrtmax-wizard/htdocs/luci-static/resources/view/wrtmax/wizard.js
echo "WrtMax overlay checks passed."
