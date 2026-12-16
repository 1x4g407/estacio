#!/usr/bin/env python3
"""Servidor local mínimo: escuta só em 127.0.0.1, sem dependências."""
import http.server
import socketserver
from pathlib import Path

PORT = 8000
DIRECTORY = Path(__file__).resolve().parent


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIRECTORY), **kwargs)


if __name__ == "__main__":
    with socketserver.TCPServer(("127.0.0.1", PORT), Handler) as httpd:
        print(f"Servindo em http://localhost:{PORT} (Ctrl+C para parar)")
        httpd.serve_forever()
