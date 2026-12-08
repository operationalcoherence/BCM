#!/bin/sh
# usage: sh tests/pdfhack.sh gsm-readable.js /tmp/hack_min.js  (test copy only; never shipped)
# $1 readable js -> $2 minified hacked copy exposing collect, no image waits
python3 - "$1" /tmp/hack.js <<'PY'
import sys
s=open(sys.argv[1]).read()
def r(a,b):
    global s
    assert s.count(a)==1,a; s=s.replace(a,b)
r('  window.gsmReportPdf = run;','  window.gsmReportPdf = run; window.__col = collect;')
r('  async function collect(say) {','  async function collect(say) {\n    snapLand = async function(){return null}; svgPic = async function(){return null};')
r('        return bare._rel;\n      }, 12000);','        return 1;\n      }, 12000);')
r('        }, 9000);\n        K.img','        }, 30);\n        K.img')
open(sys.argv[2],'w').write(s)
PY
npx -y esbuild@0.24 --minify --loader=js < /tmp/hack.js > "$2" 2>/dev/null
