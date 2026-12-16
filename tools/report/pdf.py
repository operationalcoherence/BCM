import sys,time; sys.path.insert(0,'/home/claude/tools'); from dev import *
whole='--whole' in sys.argv; off='--offline' in sys.argv
for wb in [a for a in sys.argv[1:] if not a.startswith('--')]:
    t=time.time(); d=Dev(wb,offline=off); o='/tmp/out_%s%s.pdf'%(os.path.basename(wb)[:-5],'_full' if whole else '')
    try: d.pdf(o,whole); print(wb,round(time.time()-t),'s',os.path.getsize(o)//1024,'KB',d.errs, d.ev("()=>[document.querySelectorAll('#gsm .fs.grel').length,document.documentElement.style.overflow,document.getElementById('gsm-pdfmsg').textContent]"))
    except Exception as e: print(wb,'FAIL',str(e)[:300],d.errs,d.ev("()=>document.getElementById('gsm-pdfmsg').textContent"))
    d.close()
