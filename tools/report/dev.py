import json, os, re, sys, io
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
R='/home/claude/bcm/'; T='/home/claude/tools/'
HTML = b'<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:Questrial;src:url(http://t.local/q.ttf)}body{margin:0;font-family:Questrial}#gsm-mount{max-width:900px;margin:0 auto}</style></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
# a stand-in Estes Park: a ridge along the south edge, as in his export of 16 Dec
def height(lon, lat):
    x=(lon+105.5450)/0.010; y=(lat-40.3570)/0.008
    h=2430+18*np.sin(x*3.1+np.sin(y*2.3)*1.4)*np.cos(y*2.6)+9*np.sin(x*7.7+y*5.1)+3*np.sin(x*19-y*17)
    h+=300*np.exp(-((x+0.75)**2/0.55+(y+1.25)**2/0.28)); h+=170*np.exp(-((x-1.3)**2/0.4+(y+0.9)**2/0.3)); h+=70*np.exp(-((y-1.6)**2/0.5))
    return h
def land(u):
    z,a,b=[int(v) for v in re.findall(r'/(\d+)/(\d+)/(\d+)(?:\.png)?$',u.split('?')[0])[0]]
    X,Y=(a,b) if 'terrarium' in u else (b,a); n=2**z; g=(np.arange(256)+.5)/256
    px,py=np.meshgrid((X+g)/n,(Y+g)/n); lon=px*360-180; lat=np.degrees(np.arctan(np.sinh(np.pi*(1-2*py))))
    if 'terrarium' in u:
        v=height(lon,lat)+32768; A=np.stack([v//256,v%256,(v%1)*256],-1); m='RGB'
    elif 'World_Imagery' in u:
        h=height(lon,lat); k=np.clip((h-2420)/250,0,1)[...,None]; s=np.sin(lon*91000)*np.sin(lat*97000)+np.sin(lon*41000+lat*39000); t=(s>0.75)[...,None]
        A=np.array([168,158,120])*(1-k)+np.array([110,120,84])*k; A=np.where(t,np.array([52,72,44]),A); rd=(np.abs(lat-40.3583-0.0006*np.sin(lon*1500))<0.00004)|(np.abs(lat-40.3545-0.0004*np.sin(lon*1900))<0.00004)|(np.abs(lon+105.5411)<0.00005)
        A=np.where(rd[...,None],np.array([205,200,190]),A); m='RGB'
    else:
        A=np.zeros((256,256,4)); A[126:130,60:200,:]=[255,255,255,230]; m='RGBA'
    f=io.BytesIO(); Image.fromarray(np.clip(A,0,255).astype('uint8'),m).save(f,'PNG'); return f.getvalue()
class Dev:
    def __init__(s, wb, w=1300, h=900, offline=False, slow=0, raw=None):
        s.p=sync_playwright().start(); s.b=s.p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        s.pg=s.b.new_page(viewport={'width':w,'height':h},accept_downloads=True); s.errs=[]
        s.pg.on('pageerror',lambda e:s.errs.append(str(e).split('\n')[0])); s.pg.on('console',lambda m:m.type in('warning','error') and 'ERR_FAILED' not in m.text and 'GL Driver' not in m.text and s.errs.append(m.text[:200]))
        def route(r):
            u=r.request.url; AO={'Access-Control-Allow-Origin':'*'}
            try:
                if u=='http://t.local/': r.fulfill(status=200,content_type='text/html',body=HTML)
                elif u=='http://t.local/q.ttf' or u.endswith('Questrial-Regular.ttf'): r.fulfill(status=200,headers=AO,body=open(T+'Questrial.ttf','rb').read())
                elif u.startswith('http://t.local/gsm-'): r.fulfill(status=200,content_type='application/javascript',body=open(R+u.split('/')[-1].split('?')[0],'rb').read())
                elif 'leaflet' in u and u.split('?')[0].endswith(('.js','.css')): r.fulfill(status=200,headers=AO,content_type='application/javascript' if '.js' in u else 'text/css',body=open(T+'node_modules/leaflet/dist/leaflet.'+('js' if '.js' in u else 'css'),'rb').read())
                elif not offline and ('elevation-tiles' in u or 'arcgisonline' in u): r.fulfill(status=200,content_type='image/png',headers=AO,body=land(u))
                elif 'jspdf' in u: r.fulfill(status=200,content_type='application/javascript',body=open(T+'jspdf.umd.min.js','rb').read())
                else: r.abort()
            except Exception: pass
        s.pg.route('**/*',route)
        if raw is None:
            f=wb if os.path.exists(wb) else R+'tests/'+wb; raw=json.load(open(f))['data'] if wb else None
        if raw: s.pg.add_init_script("if(!sessionStorage.s){sessionStorage.s=1;localStorage.setItem('groundsmith-web-v1',%s)}"%json.dumps(json.dumps(raw)))
        s.pg.add_init_script("localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));")
        s.pg.goto('http://t.local/'); s.pg.wait_for_selector('#gsm',timeout=25000); s.pg.wait_for_timeout(800)
    def ev(s,js,*a): return s.pg.evaluate(js,*a)
    def pdf(s,out,whole=False):
        with s.pg.expect_download(timeout=560000) as d: s.pg.evaluate('window.gsmReportPdf(%s)'%('true' if whole else ''))
        d.value.save_as(out); s.pg.wait_for_timeout(500)
    def close(s): s.b.close(); s.p.stop()
