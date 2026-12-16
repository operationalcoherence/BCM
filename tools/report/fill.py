"""The report of a place, with the real pictures: takes what tools/preview/index.html?pics=1 laid out in a browser that can reach Esri
(pics.json = window.PICS, sheet.png = that column of pictures put back together from captures), and makes the report here with them in place of the
stand-in ones. Nothing is pasted over a finished page: the same code lays it out. fill.py WB.json pics.json sheet.png out.pdf"""
import sys,json,base64,io; sys.path.insert(0,'/home/claude/tools'); from dev import *
wb,pj,sp,out=sys.argv[1:5]; P=json.load(open(pj)); S=Image.open(sp).convert('RGB'); L=[]
for q in P['list']:
    x,y,w,h=q['at']; x0,y0,x1,y1=q['box']; c=Image.new('RGB',(q['nw'],q['nh']),tuple(q['bg'])); t=S.crop((x,y,x+w,y+h)).resize((x1-x0,y1-y0),Image.LANCZOS); m=0 if (x1-x0,y1-y0)==(q['nw'],q['nh']) else 5; c.paste(t.crop((m,m,t.width-m,t.height-m)),(x0+m,y0+m)) # the page's color bleeds into a picture's edge
    o=io.BytesIO(); c.save(o,'JPEG',quality=93,subsampling=0); L.append({'p':q['p'],'w':q['w'],'h':q['h'],'marks':q.get('marks'),'pt':q.get('pt'),'url':'data:image/jpeg;base64,'+base64.b64encode(o.getvalue()).decode()})
d=Dev(wb)
d.ev("""a=>{window.gsmPdfGot=async R=>{const need=[];(function w(o,p){if(!o||typeof o!=='object')return;if(typeof o.url==='string'&&o.w){if(/jpeg/.test(o.url.slice(0,24))||/placeImg/.test(p))need.push(p);return}Object.keys(o).forEach(k=>k==='key'||w(o[k],p?p+'.'+k:k))})(R,'');
 R.lesson={near:{}};const put=[];a.L.forEach(q=>{const o={url:q.url,w:q.w,h:q.h};if(q.marks)o.marks=q.marks;if(q.pt)o.pt=q.pt;q.p.forEach(p=>{const k=p.split('.');let t=R;k.slice(0,-1).forEach(z=>{t=t[z]});t[k[k.length-1]]=o;put.push(p)})});R.az=a.az;R.real&&(R.real.cr=a.cr);R.placeCr=a.placeCr;window.LEFT=need.filter(p=>put.indexOf(p)<0&&!/^lesson/.test(p))}}""",{'L':L,'az':P['az'],'cr':P.get('cr'),'placeCr':P.get('placeCr')})
d.pdf(out); print('stand-in pictures left (must be empty):',d.ev('()=>window.LEFT'),[e for e in d.errs if 'PCF' not in e]); d.close()
