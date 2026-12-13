from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
import re
import sys

class PreviewHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        target = super().translate_path(path)
        if not Path(target).suffix and Path(target + '.html').is_file():
            return target + '.html'
        return target

    def send_head(self):
        # Native video players use byte ranges to seek to chapter links.
        self.remaining = None
        path = Path(self.translate_path(self.path))
        self.video = path.suffix == '.mp4' and path.is_file()
        span = re.fullmatch(r'bytes=([0-9]*)-([0-9]*)', self.headers.get('Range', ''))
        if not self.video or not span or not any(span.groups()):
            return super().send_head()

        size = path.stat().st_size
        first, last = span.groups()
        start = int(first) if first else max(0, size - int(last))
        end = min(size - 1, int(last)) if first and last else size - 1
        if start > end:
            self.send_response(416)
            self.send_header('Content-Range', f'bytes */{size}')
            self.send_header('Content-Length', '0')
            self.end_headers()
            return None

        stream = path.open('rb')
        stream.seek(start)
        self.remaining = end - start + 1
        self.send_response(206)
        self.send_header('Content-Type', 'video/mp4')
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(self.remaining))
        self.end_headers()
        return stream

    def copyfile(self, source, output):
        try:
            if self.remaining is None:
                return super().copyfile(source, output)
            while self.remaining:
                chunk = source.read(min(self.remaining, 64 * 1024))
                if not chunk:
                    break
                output.write(chunk)
                self.remaining -= len(chunk)
        except (BrokenPipeError, ConnectionResetError):
            pass  # A seek can cancel an in-flight request.

    def end_headers(self):
        if getattr(self, 'video', False):
            self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

port = int(os.environ['PORT'])
handler = partial(PreviewHandler, directory=sys.argv[1])
with ThreadingHTTPServer(('127.0.0.1', port), handler) as server:
    print(f'Preview: http://127.0.0.1:{port}/', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
