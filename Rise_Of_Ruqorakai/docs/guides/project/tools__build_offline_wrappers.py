"""Make local-file-safe, lazy WebP payloads for the offline avatar editor.

The raw .webp contact sheets remain available as ordinary image files. When
index.html is opened directly from disk, their small .webp.js companions load
the same pixels as data URLs so canvas export remains same-origin.
"""
from pathlib import Path
from base64 import b64encode
import json

ROOT=Path(__file__).resolve().parents[1]
DIRECTORIES=('directional_sprites','bestiary_directional','weapon_directional')

def build():
    count=0
    for folder in DIRECTORIES:
        for image in sorted((ROOT/'assets/images'/folder).rglob('*.webp')):
            path=image.relative_to(ROOT).as_posix()
            payload=b64encode(image.read_bytes()).decode('ascii')
            body=('window.RUQ_REGISTER_ATLAS('+json.dumps(path)+','+
                  json.dumps('data:image/webp;base64,'+payload)+');\n')
            image.with_name(image.name+'.js').write_text(body)
            count+=1
    print('Offline WebP wrappers:',count)

if __name__=='__main__':build()
