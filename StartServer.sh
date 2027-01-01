#!/usr/bin/env bash
set -euo pipefail

PORT=10800
PORT_SET=0
OPEN_BROWSER=1

usage() {
    echo "Usage: ./StartServer.sh [port] [--no-open]" >&2
    exit 1
}

for arg in "$@"; do
    case "$arg" in
        --no-open)
            OPEN_BROWSER=0
            ;;
        ''|*[!0-9]*)
            usage
            ;;
        *)
            if [ "$PORT_SET" -eq 1 ] || (( 10#$arg < 1 || 10#$arg > 65535 )); then
                usage
            fi
            PORT=$((10#$arg))
            PORT_SET=1
            ;;
    esac
done

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
if [ ! -f "$ROOT_DIR/index.html" ]; then
    echo "index.html not found next to StartServer.sh." >&2
    echo "Place StartServer.sh in the project root folder." >&2
    exit 1
fi

TMP_DIR="$(mktemp -d "${TMPDIR:-/tmp}/learnprogramming-server.XXXXXX")"
SERVER_PID=""
SERVER_NAME=""
LAST_ERROR=""
ATTEMPTED=0

cleanup() {
    if [ -n "$SERVER_PID" ] && kill -0 "$SERVER_PID" 2>/dev/null; then
        kill "$SERVER_PID" 2>/dev/null || true
        wait "$SERVER_PID" 2>/dev/null || true
    fi
    rm -rf "$TMP_DIR"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

try_start() {
    local name="$1"
    shift
    local err_log="$TMP_DIR/$name.log"
    ATTEMPTED=1
    "$@" >/dev/null 2>"$err_log" &
    SERVER_PID=$!
    sleep 0.5 2>/dev/null || sleep 1
    if kill -0 "$SERVER_PID" 2>/dev/null; then
        SERVER_NAME="$name"
        return 0
    fi
    wait "$SERVER_PID" 2>/dev/null || true
    SERVER_PID=""
    if [ -s "$err_log" ]; then
        LAST_ERROR="$(cat "$err_log")"
    fi
    return 1
}

cat > "$TMP_DIR/server.py" <<'PY'
import functools
import http.server
import sys

port = int(sys.argv[1])
root = sys.argv[2]


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".html": "text/html; charset=utf-8",
        ".htm": "text/html; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".js": "application/javascript; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".map": "application/json; charset=utf-8",
        ".svg": "image/svg+xml",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".gif": "image/gif",
        ".ico": "image/x-icon",
        ".woff2": "font/woff2",
        ".woff": "font/woff",
        ".txt": "text/plain; charset=utf-8",
        ".md": "text/markdown; charset=utf-8",
        ".xml": "application/xml; charset=utf-8",
    }

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def log_message(self, fmt, *args):
        pass


handler = functools.partial(Handler, directory=root)
try:
    server = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
except OSError as exc:
    print(f"Could not listen on 127.0.0.1:{port}: {exc.strerror or exc}", file=sys.stderr)
    raise SystemExit(1)

server.serve_forever()
PY

cat > "$TMP_DIR/server.js" <<'JS'
const fs = require('fs');
const http = require('http');
const path = require('path');

const port = Number(process.argv[2]);
const root = path.resolve(process.argv[3]);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405);
    res.end();
    return;
  }
  const urlPath = (req.url || '/').split('?')[0];
  let rel;
  try {
    rel = decodeURIComponent(urlPath);
  } catch {
    res.writeHead(400);
    res.end();
    return;
  }
  let file = path.join(root, rel);
  if (file !== root && !file.startsWith(root + path.sep)) {
    res.writeHead(403);
    res.end();
    return;
  }
  try {
    let stat = fs.statSync(file);
    if (stat.isDirectory()) {
      if (!rel.endsWith('/')) {
        res.writeHead(301, { Location: encodeURI(rel) + '/' });
        res.end();
        return;
      }
      file = path.join(file, 'index.html');
      stat = fs.statSync(file);
    }
    if (!stat.isFile()) throw new Error('not a file');
    res.writeHead(200, {
      'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(file).pipe(res);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
});

server.on('error', (err) => {
  console.error(err.code === 'EADDRINUSE'
    ? `Port ${port} is already in use.`
    : (err.message || String(err)));
  process.exit(1);
});

server.listen(port, '127.0.0.1');
JS

if command -v python3 >/dev/null 2>&1; then
    if try_start "Python" python3 "$TMP_DIR/server.py" "$PORT" "$ROOT_DIR"; then :; fi
fi
if [ -z "$SERVER_PID" ] && command -v python >/dev/null 2>&1 \
    && python -c 'import sys; raise SystemExit(0 if sys.version_info[0] == 3 else 1)' >/dev/null 2>&1; then
    if try_start "Python" python "$TMP_DIR/server.py" "$PORT" "$ROOT_DIR"; then :; fi
fi
if [ -z "$SERVER_PID" ] && command -v php >/dev/null 2>&1; then
    if try_start "PHP" php -S "127.0.0.1:$PORT" -t "$ROOT_DIR"; then :; fi
fi
if [ -z "$SERVER_PID" ] && command -v ruby >/dev/null 2>&1; then
    if try_start "Ruby" ruby -run -e httpd "$ROOT_DIR" -p "$PORT" -b 127.0.0.1; then :; fi
fi
if [ -z "$SERVER_PID" ] && command -v node >/dev/null 2>&1; then
    if try_start "Node.js" node "$TMP_DIR/server.js" "$PORT" "$ROOT_DIR"; then :; fi
fi
if [ -z "$SERVER_PID" ] && command -v busybox >/dev/null 2>&1; then
    if try_start "BusyBox" busybox httpd -f -p "127.0.0.1:$PORT" -h "$ROOT_DIR"; then :; fi
fi

if [ -z "$SERVER_PID" ]; then
    if [ "$ATTEMPTED" -eq 0 ]; then
        echo "No supported server runtime found." >&2
        echo "Install one of: Python 3, PHP, Ruby, Node.js, or BusyBox." >&2
    elif [ -n "$LAST_ERROR" ]; then
        echo "$LAST_ERROR" >&2
    else
        echo "Could not start the local server." >&2
    fi
    exit 1
fi

URL="http://localhost:$PORT/"
echo "Server: $SERVER_NAME"
echo "Local server started: $URL"
echo "Serving: $ROOT_DIR"
echo "Press Ctrl+C to stop."

if [ "$OPEN_BROWSER" -eq 1 ]; then
    if command -v open >/dev/null 2>&1; then
        open "$URL" >/dev/null 2>&1 &
    elif command -v xdg-open >/dev/null 2>&1; then
        xdg-open "$URL" >/dev/null 2>&1 &
    elif command -v gio >/dev/null 2>&1; then
        gio open "$URL" >/dev/null 2>&1 &
    else
        echo "Open this address in your browser: $URL"
    fi
fi

wait "$SERVER_PID" || true
