"""UI 도트: 배경, 무대, 9조각 틀, 64px 몬스터 -> img/*.png. 화면에는 모두 2배(한 칸 = 2px)로 깐다: python3 tools/ui.py"""
import os,sys,numpy as np
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__)); O=os.path.join(D,'../img/')
hx=lambda s:[tuple(int(c[i:i+2],16) for i in(0,2,4)) for c in s.split()]
rng=np.random.default_rng(7)
STONE=hx('12131f 1c1f30 282d42 363d56 48516c 5f6a86'); WOOD=hx('1a0d10 2c1618 40211e 573026 734331 96603f'); GOLD=hx('3a1c10 7a4416 b8791f e8b23a ffe07a fff7cf')
RED=hx('2a0a14 5e1020 9c1c2c d23a3a f27058 ffb48c'); BLUE=hx('0c1a34 17335c 24568c 3a86bc 6cc0e0 c4f0f8'); GRAY=hx('17161f 262530 383744 4c4b5a 646374 807f90'); INK=(12,8,14)
class C:
    def __init__(s,w,h,c=None): s.w,s.h=w,h; s.a=np.zeros((h,w,4),np.uint8); c and s.r(0,0,w-1,h-1,c)
    def r(s,x0,y0,x1,y1,c): s.a[max(0,y0):y1+1,max(0,x0):x1+1]=(*c,255)
    def p(s,x,y,c):
        if 0<=x<s.w and 0<=y<s.h: s.a[y,x]=(*c,255)
    def art(s,x,y,rows,pal):
        for j,r in enumerate(rows):
            for i,ch in enumerate(r):
                if ch in pal: s.p(x+i,y+j,pal[ch])
    def cut(s,x,y): s.a[y,x]=0
    def save(s,n): Image.fromarray(s.a).save(O+n)
# ── 벽돌: 한 장 한 장 밝기, 깨진 모서리, 이끼
def bricks(w,h,R,bw=16,bh=8,moss=True,wrap=True):
    c=C(w,h,R[0])
    for j in range(0,h,bh):
        off=(j//bh%2)*bw//2
        for i in range(-1,w//bw+1):
            t=rng.integers(0,10); k=2 if t<6 else 1 if t<9 else 3; x0=i*bw+off
            for y in range(bh-1):
                for x in range(bw-1):
                    X=x0+x
                    if wrap: X%=w
                    if not 0<=X<w or j+y>=h: continue
                    if (x in(0,bw-2)) and (y in(0,bh-2)): continue
                    q=k
                    if y==0 or x==0: q=k+1
                    if y==bh-2 or x==bw-2: q=k-1
                    c.p(X,j+y,R[q])
            for _ in range(rng.integers(0,3)):       # 흠집
                x,y=rng.integers(2,bw-4),rng.integers(2,bh-3); X=(x0+x)%w if wrap else x0+x; c.p(X,j+y,R[k-1]); c.p((X+1)%w if wrap else X+1,j+y,R[k-1]); c.p(X,j+y+1,R[min(5,k+1)])
            if moss and rng.random()<.1:
                for x in range(rng.integers(3,8)): 
                    X=(x0+x)%w if wrap else x0+x; c.p(X,j,(52,84,62)); 
                    if rng.random()<.5: c.p(X,j+1,(36,60,52))
    return c
bricks(64,64,[tuple(int(v*.62) for v in c) for c in STONE]).save('wall.png')
# ── 전투 무대 208x150: 벽, 아치, 횃불, 돌바닥
def stage():
    c=bricks(208,150,[tuple(int(v*.9) for v in q) for q in STONE],wrap=False); fy=108
    yy,xx=np.mgrid[0:150,0:208]
    for ax in(40,168):   # 어두운 아치 창
        for y in range(18,fy):
            for x in range(ax-20,ax+21):
                d=(x-ax)**2+(y-40)**2 if y<40 else (x-ax)**2
                if d<=15**2: c.p(x,y,(8,9,18))
                elif d<=19**2: k=3 if ((np.arctan2(y-40,x-ax)*6).astype(int)%2 if y<40 else (y//8)%2) else 4; c.p(x,y,STONE[k] if d<=18**2 else STONE[1])
        for x in range(ax-10,ax+11,7):
            for y in range(28 if abs(x-ax)>8 else 25,fy): c.p(x,y,GRAY[2]); c.p(x+1,y,GRAY[1])
        for y in(50,78):
            for x in range(ax-15,ax+16): c.p(x,y,GRAY[2]); c.p(x,y+1,GRAY[1])
    for px0 in(0,96,192): # 기둥
        for y in range(0,fy):
            for x in range(16): c.p(px0+x,y,STONE[[1,3,4,4,5,4,4,3,3,3,2,2,2,1,1,0][x]] if y%24 else STONE[0])
        for y0,h,e in((0,5,2),(fy-9,9,2)): 
            c.r(px0-e,y0,px0+15+e,y0+h-1,STONE[3]); c.r(px0-e,y0,px0+15+e,y0,STONE[5]); c.r(px0-e,y0+h-1,px0+15+e,y0+h-1,STONE[1]); c.r(px0+13,y0+1,px0+15+e,y0+h-2,STONE[2])
    # 횃불 빛: 계단식으로 밝힌다
    for tx in(104,8,200):
        d=np.sqrt((xx-tx)**2+((yy-34)*1.1)**2); m=yy<fy
        for r,ad in((46,(16,7,0)),(34,(20,10,0)),(22,(28,15,2))): 
            q=m&((d<r-2)|((d<r+2)&((xx+yy)%2==0))); c.a[q,:3]=np.clip(c.a[q,:3].astype(int)+ad,0,255)
        c.art(tx-4,40,["kkkkkkkk","kgGGGgdk","kkgGgdkk",".kwWwdk.","..kWdk..","..kWdk..","..kwdk..","...kk..."],dict(k=INK,g=GOLD[2],G=GOLD[4],d=GOLD[1],w=WOOD[3],W=WOOD[5]))
        c.art(tx-4,28,["...r....","..rR.r..","..RoRr..",".rRooR..",".RoyyoR.","rRoyYyoR","RoyYYyoR","RoyYYYoR","rRoyYyoR",".RooyoR.","..RRRR.."],dict(r=(140,40,30),R=(214,72,32),o=(248,136,40),y=(255,208,84),Y=(255,246,190)))
    # 바닥: 원근 석판
    c.r(0,fy,207,149,STONE[1]); y=fy; rows=[5,7,9,11,12]
    for n,hh in enumerate(rows):
        c.r(0,y,207,y,STONE[0]); w=22+n*7; x=-(n*11%w)
        while x<208:
            t=rng.integers(0,8); k=2 if t<5 else 3 if t<7 else 1
            c.r(x+1,y+1,min(207,x+w-1),min(149,y+hh-1),STONE[k]); c.r(x+1,y+1,min(207,x+w-1),y+1,STONE[k+1]); 
            if x+w-1<208: c.r(x+w-1,y+1,x+w-1,min(149,y+hh-1),STONE[max(0,k-1)])
            for _ in range(3): a,b=x+rng.integers(3,w-3),y+rng.integers(2,max(3,hh-1)); c.p(a,b,STONE[k-1]); c.p(a+1,b,STONE[k-1])
            x+=w
        y+=hh
    c.r(0,fy-2,207,fy-1,STONE[0]); c.r(0,fy,207,fy,STONE[4]); return c
st=stage(); st.save('stage.png')
# ── 9조각 틀
def tex(R,n=32):     # 나뭇결
    c=C(n,n,R[2])
    for y in range(n):
        if y%8==7: c.r(0,y,n-1,y,R[0]); continue
        if y%8==0: c.r(0,y,n-1,y,R[3])
        for _ in range(2):
            x,l=rng.integers(0,n),rng.integers(4,13)
            for i in range(l): c.p((x+i)%n,y,R[1] if y%8 else R[2])
    for y in range(3,n,8): x=rng.integers(4,n-4); c.p(x,y,R[0]); c.p(x+1,y,R[0]); c.p(x-1,y,R[3]); c.p(x,y-1,R[3])
    return c
DK=[tuple(int(v*.72) for v in q) for q in WOOD]; tex(DK).save('wood.png')
def ring_(c,i,hi,lo,n):
    c.r(i,i,n-1-i,i,hi); c.r(i,i,i,n-1-i,hi); c.r(i,n-1-i,n-1-i,n-1-i,lo); c.r(n-1-i,i,n-1-i,n-1-i,lo)
def corners(c,n,G):  # 놋쇠 모서리판과 못
    q=["kkkkkkk.","kHHHHGdk","kHgGGdk.","kHGLGk..","kHGGdk..","kGdkk...","kdk.....",".k......"]
    for fx in(0,1):
        for fy in(0,1):
            for y,r in enumerate(q):
                for x,ch in enumerate(r):
                    if ch=='.': continue
                    col=dict(k=INK,H=G[4] if not fy else G[3],G=G[3] if not fy else G[2],g=G[2],L=G[5],d=G[1])[ch]
                    c.p(n-1-x if fx else x,n-1-y if fy else y,col)
def frame(name,R,G,fill=None,n=32,co=True):
    c=C(n,n); c.r(0,0,n-1,n-1,INK); ring_(c,1,R[5],R[3],n); ring_(c,2,R[4],R[2],n); ring_(c,3,R[1],R[1],n); ring_(c,4,INK,INK,n)
    c.a[5:n-5,5:n-5]=(*fill,255) if fill else 0
    for i in range(9,n-8,6): c.p(i,2,R[3]); c.p(i,n-3,R[1]); c.p(2,i,R[3]); c.p(n-3,i,R[1])
    if co: corners(c,n,G)
    else:
        for x,y in((0,0),(n-1,0),(0,n-1),(n-1,n-1)): c.cut(x,y)
    c.save(name)
frame('f_panel.png',WOOD,GOLD); frame('f_gold.png',GOLD,GOLD); frame('f_dim.png',GRAY,GRAY); frame('f_blue.png',BLUE,GOLD); frame('f_thin.png',WOOD,GOLD,co=False)
def button(name,R,n=24):   # 윗면, 아랫면 두께가 있는 단추
    c=C(n,n); c.r(0,0,n-1,n-1,INK); c.r(1,1,n-2,n-2,R[3]); c.r(1,1,n-2,1,R[5]); c.r(1,2,1,n-7,R[4]); c.r(n-2,2,n-2,n-7,R[2]); c.r(2,2,n-3,2,R[4])
    c.r(1,n-6,n-2,n-6,R[2]); c.r(1,n-5,n-2,n-2,R[1]); c.r(1,n-5,n-2,n-5,INK); c.r(1,n-2,n-2,n-2,R[0]); 
    for x in range(2,n-2):
        if x%2: c.p(x,n-7,R[2])
    for x,y in((0,0),(1,0),(0,1),(n-1,0),(n-2,0),(n-1,1),(0,n-1),(1,n-1),(0,n-2),(n-1,n-1),(n-2,n-1),(n-1,n-2)): c.cut(x,y)
    for x,y in((1,1),(n-2,1),(1,n-2),(n-2,n-2)): c.p(x,y,INK)
    c.p(3,3,R[5]); c.p(4,3,R[5]); c.p(3,4,R[5]); c.save(name)
button('b_gold.png',GOLD); button('b_red.png',RED); button('b_gray.png',GRAY); button('b_wood.png',WOOD); button('b_blue.png',BLUE)
# 슬롯 캐비닛: 붉은 나무, 금테, 전구(두 장을 번갈아)
def cabinet(name,ph,n=48):
    c=C(n,n); c.r(0,0,n-1,n-1,INK); ring_(c,1,GOLD[5],GOLD[2],n); ring_(c,2,GOLD[3],GOLD[1],n)
    for i in range(3,9): ring_(c,i,RED[2] if i<7 else RED[1],RED[1] if i<7 else RED[0],n)
    ring_(c,9,GOLD[4],GOLD[2],n); ring_(c,10,INK,INK,n); c.a[11:n-11,11:n-11]=0
    k=0
    def bulb(x,y,on): c.art(x-2,y-2,[".kkk.","kabbk","kbbck","kbcck",".kkk."],dict(k=INK,a=(255,255,255) if on else (150,96,70),b=(255,236,130) if on else (112,60,48),c=(248,164,50) if on else (74,36,36)))
    for i in range(12,n-11,8): bulb(i,5,(i//8+ph)%2); bulb(i,n-6,(i//8+ph+1)%2); bulb(5,i,(i//8+ph)%2); bulb(n-6,i,(i//8+ph+1)%2)
    corners(c,n,GOLD); 
    for fx in(0,1):
        for fy in(0,1):
            for (x,y,q) in((8,3,GOLD[3]),(3,8,GOLD[3])): c.p(n-1-x if fx else x,n-1-y if fy else y,q)
    c.save(name)
cabinet('cab0.png',0); cabinet('cab1.png',1)
# 릴 한 칸
c=C(24,24); c.r(0,0,23,23,(28,18,30)); c.r(1,1,22,22,(226,208,176)); c.r(1,1,22,2,(150,126,112)); c.r(1,3,22,3,(196,174,148)); c.r(1,1,1,22,(176,152,130)); c.r(22,1,22,22,(248,236,208)); c.r(1,21,22,22,(196,174,148))
for x,y in((1,1),(22,1),(1,22),(22,22)): c.p(x,y,(28,18,30))
c.save('cell.png')
# 리본: BIG WIN 글자 뒤
def ribbon():
    c=C(72,30)
    for s in(0,1):
        for y in range(6,28):
            for x in range(0,16):
                n=3-abs((y-6)%22-11)//4
                if x>=max(0,5-abs(y-17)//2): c.p(71-x if s else x,y,RED[1] if 7<y<26 else INK)
    c.r(8,0,63,23,INK); c.r(9,1,62,22,RED[2]); c.r(9,1,62,2,RED[4]); c.r(9,3,62,3,RED[3]); c.r(9,20,62,22,RED[1]); c.r(9,4,62,4,GOLD[3]); c.r(9,19,62,19,GOLD[2]); c.r(8,24,15,27,RED[0]); c.r(56,24,63,27,RED[0]); return c
ribbon().save('ribbon.png')
# ── 64px 몬스터: Scale2x로 선을 다시 잇고, 가장자리 빛을 한 줄 넣는다
def scale2x(a):
    h,w=a.shape[:2]; p=np.pad(a,((1,1),(1,1),(0,0))); E=p[1:-1,1:-1]; B,D_,F,H_=p[:-2,1:-1],p[1:-1,:-2],p[1:-1,2:],p[2:,1:-1]; eq=lambda x,y:(x==y).all(-1)
    o=np.zeros((h*2,w*2,4),np.uint8); o[::2,::2]=np.where((eq(D_,B)&~eq(B,F)&~eq(D_,H_))[...,None],D_,E); o[::2,1::2]=np.where((eq(B,F)&~eq(B,D_)&~eq(F,H_))[...,None],F,E); o[1::2,::2]=np.where((eq(D_,H_)&~eq(D_,B)&~eq(H_,F))[...,None],D_,E); o[1::2,1::2]=np.where((eq(H_,F)&~eq(D_,H_)&~eq(B,F))[...,None],F,E); return o
import re,json
src=open(os.path.join(D,'../js/slot.js'),encoding='utf8').read(); SP=json.loads(re.search(r'const SPRITES=(\[.*?\])',src)[1]); sh=np.array(Image.open(O+'sprites.png').convert('RGBA'))
M=[s for s in SP if s.startswith(('m_','b_'))]; out=np.zeros((64,64*len(M),4),np.uint8)
for i,n in enumerate(M):
    k=SP.index(n); a=scale2x(sh[k//8*32:k//8*32+32,k%8*32:k%8*32+32]); op=a[...,3]>0; q=np.pad(op,1)
    dark=a[...,:3].astype(int).sum(-1)<110; q2=np.pad(dark&op,1); rim=op&~dark&(q2[:-2,1:-1])&~q2[2:,1:-1]; lit=np.clip(a[...,:3].astype(int)*1.18+26,0,255).astype(np.uint8); a[rim,:3]=lit[rim]
    low=op&~dark&(q2[2:,1:-1]); a[low,:3]=(a[low,:3]*.78).astype(np.uint8); out[:,i*64:i*64+64]=a
Image.fromarray(out).save(O+'mons.png'); print(M)
