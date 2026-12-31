#!/bin/bash
cd "$(dirname "$0")"
PORT=8765
( sleep 1; open "http://localhost:${PORT}" ) &
if command -v uv >/dev/null 2>&1; then
  uv run --no-project python -m http.server ${PORT}
elif command -v python3 >/dev/null 2>&1; then
  python3 -m http.server ${PORT}
else
  echo "没有找到 Python 或 uv，请先安装其中之一。"
  read -n 1 -p "按任意键退出"
fi
