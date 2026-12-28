"""앱 아이콘과 공유 이미지: python3 tools/art.py (Pillow, numpy 필요)"""
import os,sys,numpy as np
from PIL import Image,ImageDraw,ImageFont
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sprites import D,YEL,RED,GRY,PUR,INK
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); os.chdir(root); os.makedirs('icons',exist_ok=True)
sp=lambda n:Image.fromarray(D[n].a)
def bg(w,h,cx,cy,n=12):
    Y,X=np.mgrid[0:h,0:w]; 
    odd=np.floor((np.arctan2(Y-cy+.5,X-cx+.5)+.13)/(np.pi/n)).astype(int)&1
    im=np.zeros((h,w,4),np.uint8); im[:]=(*PUR[0],255); im[odd==1]=(*(86,35,144),255); return Image.fromarray(im)
def frame(d,x0,y0,x1,y1):
    d.rectangle((x0-1,y0,x1+1,y1),fill=INK); d.rectangle((x0,y0-1,x1,y1+1),fill=INK)
    d.rectangle((x0,y0,x1,y1),fill=YEL[2]); d.rectangle((x0,y0,x1,y0),fill=YEL[4]); d.rectangle((x0,y0,x0,y1),fill=YEL[4]); d.rectangle((x0,y1,x1,y1),fill=YEL[0]); d.rectangle((x1,y0,x1,y1),fill=YEL[0])
def lever(im,x,y0,y1):
    d=ImageDraw.Draw(im); d.rectangle((x-1,y0,x+4,y1+1),fill=INK); d.rectangle((x,y0,x+3,y1),fill=GRY[3]); d.rectangle((x,y0,x,y1),fill=GRY[4])
def icon(pad):
    im=bg(64,64,27,32,8); d=ImageDraw.Draw(im); o=pad
    lever(im,52-o,20,45); d.rectangle((47-o,42,55-o,46),fill=INK); d.rectangle((47-o,43,54-o,45),fill=GRY[3])
    frame(d,6+o//2,12,47-o//2,53); d.rectangle((10+o//2,16,43-o//2,49),fill=INK); d.rectangle((11+o//2,17,42-o//2,48),fill=(70,32,122))
    im.alpha_composite(sp('crown'),(11,17)); k=sp('knob').resize((16,16),Image.BOX); a=np.array(k); a[...,3]=(a[...,3]>110)*255; im.alpha_composite(Image.fromarray(a),(46-o,8)); return im
def rounded(im,s):
    im=im.resize((s,s),0); m=Image.new('L',(64,64),255); p=m.load()
    for i in range(6):
        for j in range(6):
            if i+j<6:
                for x,y in((i,j),(63-i,j),(i,63-j),(63-i,63-j)): p[x,y]=0
    im.putalpha(m.resize((s,s),0)); return im
b=icon(0); rounded(b,512).save('icons/icon-512.png'); rounded(b,192).save('icons/icon-192.png')
b.resize((192,192),0).resize((180,180),Image.LANCZOS).convert('RGB').save('icons/apple-touch-icon.png')
core=icon(0)
big=bg(88,88,39,44,8); fg=np.array(core); base=np.array(bg(64,64,27,32,8)); fg[(fg==base).all(-1)]=0; big.alpha_composite(Image.fromarray(fg),(12,12)); big.resize((528,528),0).crop((8,8,520,520)).convert('RGB').save('icons/icon-maskable-512.png')
r=rounded(b,192); r.save('icons/favicon.ico',sizes=[(16,16),(32,32),(48,48)])
# 공유 이미지 240x126을 5배로
W,H=240,126; im=bg(W,H,170,60,14); d=ImageDraw.Draw(im); d.fontmode='1'
lever(im,226,34,84); d.rectangle((219,80,231,86),fill=INK); d.rectangle((219,81,230,85),fill=GRY[3])
frame(d,102,17,219,103)
for y in(20,99):
    for i,x in enumerate(range(106,216,6)): d.rectangle((x,y,x+2,y+1),fill=((255,255,255),RED[2])[i&1])
d.rectangle((107,25,214,95),fill=INK)
for c,(a,z) in enumerate((('cherry','bell'),('star','lemon'),('diamond','grape'))):
    x=109+c*35; col=Image.new('RGBA',(34,67),(36,18,63,255))
    col.alpha_composite(sp(a),(1,0),(0,16,32,32)); col.alpha_composite(sp(z),(1,51),(0,0,32,16))
    ImageDraw.Draw(col).rectangle((0,16,33,50),fill=(106,58,16)); col.alpha_composite(sp('crown'),(1,17)); im.alpha_composite(col,(x,27))
d.rectangle((108,43,213,43),fill=YEL[3]); d.rectangle((108,78,213,78),fill=YEL[3]); k=sp('knob').resize((24,24),Image.BOX); a=np.array(k); a[...,3]=(a[...,3]>110)*255; im.alpha_composite(Image.fromarray(a),(216,13))
F=ImageFont.truetype(sys.argv[1] if len(sys.argv)>1 else 'fonts/Galmuri11-Bold.ttf',12)
def text(t,x,y,k,col,shade=None):
    m=Image.new('1',(200,20)); q=ImageDraw.Draw(m); q.fontmode='1'; q.text((2,2),t,font=F,fill=1); m=m.resize((200*k,20*k),0)
    if shade:
        for dx,dy in((-1,0),(1,0),(0,-1),(-1,1),(1,1),(-1,3),(1,3),(0,4)): im.paste((*INK,255),(x+dx*1,y+dy),m)
        for dy in(1,2,3): im.paste((*shade,255),(x,y+dy),m)
    im.paste((*col,255),(x,y),m)
text('REIN',1,2,3,YEL[3],YEL[1]); text('SLOTS',5,43,2,YEL[3],YEL[1]); text('당겨라, 잭팟!',8,82,1,(255,255,255))
im.resize((1200,630),0).convert('RGB').save('icons/share.png',optimize=True)
