import numpy as np
from PIL import Image,ImageDraw
W,H=64,76; Z=8
hx=lambda s:[tuple(int(c[i:i+2],16) for i in(0,2,4)) for c in s.split()]
SK=hx('9c4a56 f0a08c ffd2b8 ffeadb'); HR=hx('14524f 2f9c86 62d6ae b4f7d8'); BK=hx('17122a 2c2547 463d6b 7468a4')
WH=hx('6f639c c6bce6 f3efff ffffff'); PK=hx('a83c64 f08aa4 ffb7c4 ffd9de'); RD=hx('6a1230 c02846 f04c62 ff9a9a'); GD=hx('8a5a14 dc9c2c ffdc62 fff4b8')
TI=hx('1b142c 3a2f55 574a78 8376a8'); INK=(44,20,48)
def spl(p,closed=1,n=10):
    p=np.array(p,float); m=len(p); o=[]
    for i in range(m if closed else m-1):
        a,b,c,d=(p[(i+k)%m] if closed else p[min(max(i+k,0),m-1)] for k in(-1,0,1,2))
        for t in np.linspace(0,1,n,endpoint=False): o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    if not closed: o.append(p[-1])
    return [(x*Z,y*Z) for x,y in o]
def ras(f,th=.5):
    i=Image.new('L',(W*Z,H*Z)); f(ImageDraw.Draw(i)); return (np.array(i).reshape(H,Z,W,Z).mean((1,3))/255)>=th
S=lambda *p:ras(lambda d:d.polygon(spl(p),fill=255))
P=lambda *p:ras(lambda d:d.polygon([(x*Z,y*Z) for x,y in p],fill=255))
def T(w,*p):
    def f(d):
        q=spl(p,0); r=w*Z/2
        d.line(q,fill=255,width=int(w*Z))
        for x,y in q: d.ellipse((x-r,y-r,x+r,y+r),fill=255)
    return ras(f)
O=lambda x,y,rx,ry:ras(lambda d:d.ellipse(((x-rx)*Z,(y-ry)*Z,(x+rx)*Z,(y+ry)*Z),fill=255))
M=lambda m:m[:,::-1]
def sh(m,dx,dy):
    q=np.zeros_like(m); q[max(dy,0):H+min(dy,0),max(dx,0):W+min(dx,0)]=m[max(-dy,0):H+min(-dy,0),max(-dx,0):W+min(-dx,0)]; return q
class Fig:
    def __init__(s): s.a=np.zeros((H,W,4),np.uint8)
    def f(s,m,c): s.a[m]=(*c,255)
    def px(s,c,*p):
        for x,y in p: s.a[y,x]=(*c,255)
    def lay(s,m,r,sx=1,sy=1,line=True):       # 안쪽 윤곽선 + 오른쪽 아래 그늘
        if line:
            n=(sh(m,1,0)|sh(m,-1,0)|sh(m,0,1)|sh(m,0,-1))&~m; s.f(n,r[0])
        s.f(m,r[2]); s.f(m&~sh(m,-sx,-sy),r[1])
    def art(s,x,y,rows,pal,mir=False):
        for j,r in enumerate(rows):
            for i,c in enumerate(r):
                if c in pal: s.px(pal[c],((63-(x+i)) if mir else x+i,y+j))
EYE={'cat':["K.......","KK.KKK..",".KKKKKKK","..KDDDDK","..DDDDDD","..DDDDDD","..DMMMMD","..DMLLMD","...MLLM."],
     'dog':["...KKKK.","..KKKKKK",".KKDDDDK",".KDDDDDD","K.DDDDDD","K.DDDDDD","..DMMMMD","..DMLLMD","...MLLM."]}
EYE['mix']=["...KKK..","K.KKKKK.",".KKKDDKK","..KDDDDD","..DDDDDD","..DDDDDD","..DMMMMD","..DMLLMD","...MLLM."]
MOUTH={'cat':(28,43,["R..RR..R",".RR..RR."]),'dog':(29,42,["RRRRRR","RppppR",".RppR.","..RR.."]),'mix':(28,42,["R..RR..R",".RRRRRR.","..RppR..","...RR..."])}
def bunny(k):
    s=Fig()
    # 귀: 왼쪽은 쫑긋, 오른쪽은 끝이 접힘
    e=S((22,22),(16,13),(15,4),(18,1),(22,4),(26,13),(28,20)); s.lay(e,WH); s.f(S((22,19),(18,12),(18,5),(20,5),(23,13),(25,19)),PK[1]); s.f(S((22,17),(19,11),(19,7),(21,10),(23,16)),PK[2])
    e=S((36,20),(38,12),(42,5),(47,5),(49,10),(46,15),(42,22)); s.lay(e,WH); s.f(S((39,19),(41,12),(44,8),(46,10),(43,16),(41,20)),PK[1])
    t=S((42,5),(47,3),(54,7),(57,14),(54,17),(50,13),(46,10)); s.lay(t,WH)
    # 뒷머리: 폭신한 단발
    b=S((32,14),(45,17),(53,27),(55,39),(56,49),(51,52),(46,50),(32,51),(18,50),(13,52),(8,49),(9,39),(11,27),(19,17)); s.lay(b,HR); s.f(b&S((14,36),(50,36),(51,54),(13,54)),HR[1])
    # 꼬리, 다리
    s.lay(O(43,62,3.6,3.4),WH)
    for m in(P((25.5,61),(31,61),(30.5,70),(27,70)),): 
        for q in(m,M(m)): s.lay(q,TI); 
    s.px(TI[3],(28,63),(28,64),(28,65),(34,63),(34,64),(34,65))
    for q in(S((26,69),(31,69),(31,73),(24.5,73),(24.5,71)),): s.lay(q,RD); s.lay(M(q),RD)
    s.px(RD[3],(27,70),(35,70))
    # 몸
    s.lay(S((27,49),(37,49),(38,54),(37.5,57),(41,63),(37,65),(32,64),(27,65),(23,63),(26.5,57),(26,54)),BK)
    s.f(P((28.5,48),(35.5,48),(32,55)),WH[2]); s.px(GD[2],(31,61),(32,61)); s.f(P((26,58),(38,58),(38,59),(26,59)),GD[1])
    s.px(BK[3],(28,53),(28,54),(26,61),(26,62))
    # 팔: 왼손 허리, 오른손 카드
    a=T(3.6,(26,51.5),(21.5,55),(23.5,59)); s.lay(a,WH); s.lay(O(24,60,1.9,1.7),SK)
    # 얼굴
    f=S((32,21),(43,23),(47.5,31),(47.5,39),(44,45),(37,48.6),(32,49.2),(27,48.6),(20,45),(16.5,39),(16.5,31),(21,23)); s.lay(f,SK); s.f(f,SK[3]); s.f(f&~sh(f,0,-1),SK[2])
    # 앞머리
    top=S((32,13),(43,15.5),(50.5,24),(52,34),(51,43),(48,47),(46.6,40),(45.5,33),(41,29),(32,27),(23,29),(18.5,33),(17.4,40),(16,47),(13,43),(12,34),(13.5,24),(21,15.5))
    bang=S((18,24),(46,24),(46,31),(43,34),(41,29.5),(39,34),(35.5,30),(33,35),(29.5,30),(26,34),(23,30),(20,34.5),(17.5,32))
    h=top|bang
    s.f(sh(h,0,1)&f&~h,SK[1]); n=(sh(h,1,0)|sh(h,-1,0)|sh(h,0,1)|sh(h,0,-1))&~h; s.f(n&~f&~b,HR[0]); s.f(n&f,HR[0])
    s.f(h,HR[2]); s.f(h&~sh(h,-1,-2),HR[1])
    for l in(((31,24),(29.8,27),(29.5,30)),((24,22),(21,27),(20,33)),((41,23),(42.4,27),(43,32)),((36.6,25),(36.6,28),(35.6,31)),((48.5,26),(50,33),(49.6,42)),((15.5,26),(14,33),(14.4,42))): s.f(T(.9,*l)&h,HR[1])
    s.f(T(2,(18.5,24.5),(24,20),(29,19.5))&h,HR[3]); s.f(T(1.6,(34,19.6),(39,20.8))&h,HR[3]); s.px(HR[2],(22,21),(26,19))
    s.f(T(1,(15,31),(14.6,38))&h,HR[3])
    s.f(T(1.2,(32,14),(30.5,10.5),(33,8.4),(35.5,9.6)),HR[2]); s.f(T(1,(33.4,8.6),(35.6,9.4)),HR[3])
    # 하트 머리핀
    s.art(43,24,[".R.R.","RrRRR","RRRRR",".RRR.","..R.."],{'R':RD[2],'r':RD[3]})
    # 눈, 볼, 입
    E=dict(K=INK,D=(24,84,88),M=(40,158,140),L=(140,244,206))
    s.art(20,33,EYE[k],E); s.art(20,33,EYE[k],E,True)
    for x in(23,38): s.px((255,255,255),(x,36),(x+1,36),(x,37),(x+1,37),(x+2,40))
    dy=0 if k!='dog' else 1
    s.px(HR[1],*([(22,30),(23,30),(24,30),(39,30),(40,30),(41,30)]))
    for x in(18,19,20,21,42,43,44,45): s.px((255,150,158),(x,42)); s.px((255,178,176),(x,43))
    s.px((255,214,210),(19,42),(43,42))
    x,y,r=MOUTH[k]; s.art(x,y+ (0),r,dict(R=(176,60,78),p=(255,138,150),T=(255,255,255)))
    # 나비넥타이
    s.art(27,50,["kk......kk","kRRk..kRRk","kRrRkkRrRk","kRRRYYRRRk","kRRkkkkRRk","kk......kk"],dict(k=RD[0],R=RD[2],r=RD[3],Y=GD[2]))
    # 카드 든 손
    a=T(3.6,(38,52),(44,55.5),(49,53)); s.lay(a,WH); 
    for i,(p,c) in enumerate((( [(47,42),(51,40.6),(53.5,48.5),(49.5,50)],BK),([(51.4,40),(55.8,40.6),(54.8,49),(50.8,48.5)],RD),([(56.4,41.4),(60.2,44),(55.8,51.4),(52.3,49.4)],RD))):
        s.lay(P(*p),WH)
    s.px(BK[0],(49,44),(50,44),(50,45)); s.px(RD[2],(53,43),(54,43),(53,44),(57,45),(58,45),(57,46))
    s.lay(O(51.4,51,2.2,2),SK)
    o=s.a[...,3]>0
    return s.a
if __name__=='__main__':
    F=ImageDraw; ims=[Image.fromarray(bunny(k)) for k in('cat','dog','mix')]
    sheet=Image.new('RGB',(3*64*6+80,76*6+40),(38,24,74)); 
    for i,m in enumerate(ims): b=m.resize((384,456),0); sheet.paste(b,(20+i*404,20),b); s1=m
    sheet.save('s.png')
