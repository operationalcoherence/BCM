import glob,os,io,fitz
from PIL import Image,ImageChops
import numpy as np
fs=[glob.glob('/tmp/claude-tool-results/*/*-%s-*'%i)[0] for i in 'o87ixv bnnezz rg3y5f 1mipxi ajnlbh bw5z2r lvip8b h49cab g931r9 bgwqd0 rauhgs g6pqca nfncz9 apfd5b jxk82d gtokem z6ymld 441vxv uiybnq'.split()]
keys=[(0,1),(0,2),(4,0),(5,0),(5,1),(5,2),(6,0),(6,1),(6,2),(7,0),(7,1),(7,2),(8,0),(8,1),(10,0),(11,0),(13,0),(13,1),(15,0)]
print(len(fs),len(keys)); PG={}
for f,(p,k) in zip(fs,keys):
    im=Image.open(f).convert('RGB'); P=PG.setdefault(p,Image.new('RGB',(1224,1584),(255,0,255))); h=min(631,1584-528*k); P.paste(im.crop((0,0,1224,h)),(0,528*k))
R={0:[(0,700,1224,1400)],4:[(0,0,1224,523)],5:[(0,278,1224,846),(0,912,1224,1468)],6:[(0,233,1224,1173)],7:[(0,252,1224,832),(0,928,1224,1450)],8:[(0,248,1224,886)],10:[(0,0,1224,512)],11:[(0,0,1224,480)],13:[(0,232,1224,850)],15:[(449,305,1128,532)]}
d=fitz.open('/tmp/n_broadview_spatial.pdf'); print('pages',len(d))
for p,rs in R.items():
    g=d[p]
    logo=[fitz.Rect(i['bbox']) for i in g.get_image_info()]
    for r in rs:
        q=fitz.Rect(*[v/2 for v in r]); t=g.get_text('text',clip=q).strip()
        if t: print('TEXT IN RECT',p+1,repr(t[:80]))
    for i in g.get_image_info(xrefs=True):
        b=fitz.Rect(i['bbox'])
        if b.width>100 and b.height>60: g.delete_image(i['xref'])
    for r in rs:
        c=PG[p].crop(r); o=io.BytesIO(); c.save(o,'JPEG',quality=94,subsampling=0)
        g.insert_image(fitz.Rect(*[v/2 for v in r]),stream=o.getvalue())
out='/tmp/o/BCM_report_Broadview_spatial_v467.pdf'; d.save(out,garbage=4,deflate=True)
d=fitz.open(out)
for p,P in PG.items():
    px=d[p].get_pixmap(matrix=fitz.Matrix(2,2)); A=np.asarray(Image.frombytes('RGB',(px.width,px.height),px.samples).convert('L')).astype(int)[:1584,:1224]; C=np.asarray(P).astype(int); ok=~((C[...,0]>230)&(C[...,1]<130)&(C[...,2]>230)); B=np.asarray(P.convert('L')).astype(int)
    D=(abs(A-B)>90)&ok; ys=np.where(D.sum(1)>25)[0]; print(p+1,'diff px',int(D.sum()),'rows',(ys.min(),ys.max()) if len(ys) else None)
print(os.path.getsize(out)//1024,'KB')
