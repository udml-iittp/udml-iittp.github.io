"""Preview GitHub Pages HTML locally without requiring Ruby or Jekyll."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from functools import partial

root = Path(__file__).resolve().parent
with TemporaryDirectory() as folder:
    for file in root.iterdir():
        if file.name.startswith('.'):
            continue
        target = Path(folder) / file.name
        if file.suffix == '.html':
            html = file.read_text().removeprefix('---\nlayout: none\n---\n')
            target.write_text(html.replace('{{ site.github.build_revision }}', 'local'))
        else:
            target.symlink_to(file)
    print('Preview at http://localhost:8242')
    ThreadingHTTPServer(('127.0.0.1', 8242), partial(SimpleHTTPRequestHandler, directory=folder)).serve_forever()
