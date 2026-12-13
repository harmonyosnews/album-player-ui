#!/bin/sh
set -eu
ROOT="${1:-/opt/aplayer}"
SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
DIST="$SCRIPT_DIR/dist"
[ -f "$DIST/aplayer.html" ] || DIST="$SCRIPT_DIR"
STAMP=$(date +%Y%m%d-%H%M%S)
BK="/opt/aplayer-ui-backup-$STAMP"

[ -x "$ROOT/aplayer" ] || { echo "找不到 $ROOT/aplayer，请确认 aplayer 安装路径"; exit 1; }
[ -f "$DIST/aplayer.html" ] || { echo "找不到 $DIST/aplayer.html，请先 npm run build"; exit 1; }

detect_aplayer_version() {
  [ -f "$1" ] || return 0
  sed -n 's/.*<title>[[:space:]]*Album Player[[:space:]]*\([0-9][0-9.]*\)[[:space:]]*<\/title>.*/\1/p' "$1" | head -1
}

# Detect the vendor version before replacing aplayer.html. If APUI is already
# installed, keep the version marker from the previous install instead.
OLD_VER=""
[ -f "$ROOT/ui/aplayer-version.json" ] && OLD_VER=$(sed -n 's/.*"version"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' "$ROOT/ui/aplayer-version.json" | head -1)
APVER=$(detect_aplayer_version "$ROOT/aplayer.html")
[ -n "$APVER" ] || APVER="$OLD_VER"
if [ -z "$APVER" ]; then
  for f in /opt/aplayer-ui-backup-*/aplayer.html; do
    [ -f "$f" ] || continue
    APVER=$(detect_aplayer_version "$f")
    [ -n "$APVER" ] && break
  done
fi
case "$APVER" in
  ''|*[!0-9A-Za-z._-]*) APVER="unknown" ;;
esac

mkdir -p "$BK"
for f in aplayer.html aplayer.js aplayer.css config.dat; do
  [ -f "$ROOT/$f" ] && cp -a "$ROOT/$f" "$BK/" || true
done
[ -d "$ROOT/ui" ] && cp -a "$ROOT/ui" "$BK/ui" || true

mkdir -p "$ROOT/ui"
cp -a "$DIST/ui/." "$ROOT/ui/"
printf '{"version":"%s"}\n' "$APVER" > "$ROOT/ui/aplayer-version.json"
cp -a "$DIST/aplayer.html" "$ROOT/aplayer.html.new"
mv "$ROOT/aplayer.html.new" "$ROOT/aplayer.html"
chown -R root:root "$ROOT/ui" "$ROOT/aplayer.html" 2>/dev/null || true
chmod 755 "$ROOT/ui" 2>/dev/null || true
chmod 644 "$ROOT/aplayer.html" "$ROOT/ui/"* 2>/dev/null || true

echo "APUI 已安装到 $ROOT"
echo "检测到 aplayer: $APVER"
[ "$APVER" = "unknown" ] && echo "警告: 未能检测 aplayer 版本，界面将显示“未知”"
echo "备份: $BK"
echo "验证: curl -fsS http://127.0.0.1:7778/ | grep -o 'ui/app-[^\"]*' | head"
echo "回滚: $SCRIPT_DIR/uninstall.sh $BK"
