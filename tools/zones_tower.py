"""무한의 탑 배경 네 장. 50층마다 바뀐다: 노을, 달밤, 별바다, 공허. 다른 스테이지와 같은 208x300 그림과 64x64 바닥 무늬"""
import numpy as np
from PIL import Image
W,H=208,300; Y,X=np.mgrid[0:H,0:W]; H_=lambda s:np.array([int(s[i:i+2],16) for i in(0,2,4)],float); BAY=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16
P=[ # 하늘(위에서 아래), 돌, 수정, 먼 탑, 창문, 구름
 dict(sky='2c1c5c 5a2c80 a04088 e87078 ffb478 ffe0a0',st='2a2040 4a3c68 6c5c90 9484b4',cr='ff9c50 ffe0a0',far='4a2868 6c3c80',win='ffe07a',cl='ffc8a8 e88c98'),
 dict(sky='080a24 101a48 1c3070 3454a0 5c84c8 98bce8',st='141c38 28365c 445488 6c80b4',cr='58c8ff d8f8ff',far='101c44 1c2c60',win='ffe898',cl='7c9cd8 5474b4'),
 dict(sky='06041a 140c3c 2c1868 5c2c9c 9c4cc8 e08ce0',st='1c1438 382860 5c4490 8c70c0',cr='d070ff ffe0ff',far='1a0e40 2c1a60',win='80ffe0',cl='9c60d0 6c3ca4'),
 dict(sky='020204 0a0408 1c060c 3c0a14 78141c d83c28',st='141014 2c2026 48343c 705058',cr='ffc83c fff4b0',far='0c0608 1c0c10',win='ff5030',cl='702028 40141c')]
def ramp(cols,v,x=X,y=Y):
    c=np.array([H_(q) for q in cols.split()]); i=np.clip(v*(len(c)-1),0,len(c)-1.001); k=i.astype(int)+((i%1)>BAY[y%4,x%4]*.98+.01); return c[np.clip(k,0,len(c)-1)]
def make(t):
    p=P[t]; rs=np.random.RandomState(7+t); a=ramp(p['sky'],np.clip(Y/246,0,1)**1.15); st=[H_(q) for q in p['st'].split()]; cr=[H_(q) for q in p['cr'].split()]; far=[H_(q) for q in p['far'].split()]; cl=[H_(q) for q in p['cl'].split()]
    def rect(x0,y0,x1,y1,c):
        for x in range(int(x0),int(x1)+1): a[max(0,int(y0)):max(0,int(y1)+1),x%W]=c
    def disc(cx,cy,r,c,m=None):
        d=np.minimum(abs(X-cx),W-abs(X-cx)); q=d*d+(Y-cy)**2<=r*r; a[q if m is None else q&m]=c
    # 별
    for _ in range([26,70,120,40][t]):
        x,y=rs.randint(W),rs.randint(0,[120,210,236,226][t]); c=[H_('ffffff'),H_('ffe8b0'),cr[0]][rs.randint(3)]; a[y,x]=c
        if rs.rand()<.14:
            for dx,dy in((1,0),(-1,0),(0,1),(0,-1)): a[(y+dy)%H,(x+dx)%W]=c*.7
    # 해, 달, 행성, 검은 해
    cx,cy=138,[214,206,204,206][t]
    if t==0: disc(cx,cy,24,H_('ffc878')); disc(cx,cy,20,H_('ffe8a8')); disc(cx,cy,15,H_('fff8d8'))
    if t==1: disc(cx,cy,22,H_('a8c8f0')); disc(cx,cy,20,H_('e8f4ff')); [disc(cx+dx,cy+dy,r,H_('c4d8f0')) for dx,dy,r in((-8,-5,5),(6,4,4),(3,-11,3),(-5,9,3))]
    if t==2:
        disc(cx,cy,18,H_('7840c0')); disc(cx,cy,18,H_('b070e8'),(X-cx)+(Y-cy)*.6<4); disc(cx,cy,18,H_('e8b0ff'),(X-cx)+(Y-cy)*.6<-10)
        e=((X-cx)/33)**2+(((Y-cy)+(X-cx)*.22)/6.5)**2; a[(abs(e-1)<.24)&~(((X-cx)**2+(Y-cy)**2<18**2)&((Y-cy)+(X-cx)*.22<0))]=H_('ffe0ff')
    if t==3:
        an=np.arctan2(Y-cy,X-cx); r=np.hypot(X-cx,Y-cy); a[(r<30+5*np.sin(an*9))&(r>20)]=H_('ff7030'); a[(r<25)&(r>19)]=H_('ffd860'); disc(cx,cy,20,H_('060204'))
    # 끝없이 솟은 먼 탑. 위로 갈수록 화면 밖까지 이어지고 나선 계단이 감는다
    for bx,w,sh in((62,26,1),(178,16,0),(6,12,0)):
        for x in range(-w//2,w//2+1): a[0:250,(bx+x)%W]=far[1] if x<-w*.1 else far[0]
        for y in range(4,246,2):
            f=(y/34+bx)%2; u=(f if f<1 else 2-f)*w-w/2
            if f<1: rect(bx+u-3,y,bx+u+3,y+1,far[1]*1.5)
        for y in range(10,240,17):
            for k,x in enumerate(range(-w//2+4,w//2-2,7)):
                if (y//17+k+sh)%3: rect(bx+x,y,bx+x+1,y+4,H_(p['win'])); a[y,(bx+x)%W]=H_('ffffff')
        for y in range(28,246,52): rect(bx-w//2-3,y,bx+w//2+3,y+3,far[1]*1.35); rect(bx-w//2-3,y+4,bx+w//2+3,y+4,far[0]*.7)
    # 구름바다: 탑이 구름 위에 있다
    for yy,c,am,fr in((231,cl[1],6,2),(237,cl[0],5,3)):
        h=yy-am*abs(np.sin(X*np.pi*fr*2/W+fr))-3*abs(np.sin(X*np.pi*fr*4/W+1)); m=(Y>=h)&(Y<250); a[m]=c; a[m&(Y<h+1.6)]=np.minimum(255,c*1.18)
    if t==3:
        for _ in range(16): # 부서져 떠오르는 돌
            x,y,s=rs.randint(W),rs.randint(150,234),rs.randint(2,6); rect(x,y,x+s,y+s*.7,st[1]); rect(x,y,x+s,y,st[3])
    # 난간
    rect(0,246,W-1,253,st[1]); rect(0,246,W-1,246,st[3]); rect(0,253,W-1,253,st[0])
    for x in range(0,W,16): rect(x+2,238,x+10,246,st[1]); rect(x+2,238,x+10,238,st[3]); rect(x+2,238,x+2,246,st[2]); rect(x+10,239,x+10,246,st[0])
    # 바닥 돌판
    for j,(y0,y1) in enumerate(((254,261),(262,272),(273,286),(287,299))):
        n=[13,8,8,4][j]; w=W/n
        for i in range(n):
            x0=int(i*w+(j%2)*w/2); x1=int((i+1)*w+(j%2)*w/2)-1; c=st[1]*(.86+.22*rs.rand())+j*3; rect(x0,y0,x1,y1,c); rect(x0,y0,x1,y0,st[2]); rect(x1,y0,x1,y1,st[0]); rect(x0,y1,x1,y1,st[0])
            if rs.rand()<.4: q=rs.randint(x0+3,max(x0+4,x1-6)); rect(q,(y0+y1)//2,q+3,(y0+y1)//2,st[0])
    # 바닥에 새긴 마법진
    e=np.sqrt(((X-104)/66)**2+((Y-274)/15)**2); gl=np.abs(e-1)<.035; gl|=np.abs(e-.72)<.03; an=np.arctan2((Y-274)/15,(X-104)/66); gl|=(e<1)&(e>.72)&(np.abs(np.sin(an*4))<.09); a[gl]=a[gl]*.35+cr[0]*.65
    # 기둥과 떠 있는 수정
    for bx in(0,104):
        rect(bx-7,120,bx+7,253,st[1]); rect(bx-7,120,bx-5,253,st[2]); rect(bx+5,120,bx+7,253,st[0]); rect(bx-2,120,bx-1,253,st[2]*.92)
        for y in(120,247): rect(bx-10,y,bx+10,y+6,st[2]); rect(bx-10,y,bx+10,y,st[3]); rect(bx-10,y+6,bx+10,y+6,st[0])
        for y in range(136,244,18): rect(bx-7,y,bx+7,y,st[0])
        yy,xx=Y-212,np.minimum(abs(X-bx),W-abs(X-bx)); d=abs(xx)/7+abs(yy)/11; g=np.clip(1-np.hypot(xx,yy)/30,0,1); a[:]=a+(cr[0]-a)*(g*.5*(g>BAY[Y%4,X%4]*.8))[...,None]; a[d<=1]=cr[0]; a[(d<=1)&(((X-bx+W//2)%W-W//2)<0)]=cr[0]*.55+cr[1]*.45; a[d<=.45]=cr[1]; a[(d>1)&(d<=1.18)]=st[0]*.6
    Image.fromarray(np.clip(a,0,255).astype(np.uint8)).quantize(128,dither=0).save(f'img/z/s{15+t}.png',optimize=True)
    # 바닥 무늬: 어두운 돌벽돌
    b=np.zeros((64,64,3)); y_,x_=np.mgrid[0:64,0:64]
    for r in range(4):
        for i in range(2):
            x0=(i*32+(r%2)*16); c=st[0]*(.62+.2*rs.rand()); m=(y_//16==r)&(((x_-x0)%64)<32); b[m]=c; b[m&(y_%16==0)]=st[1]*.72; b[m&((x_-x0)%64==0)]=st[1]*.6; b[m&(y_%16==15)]=st[0]*.35; b[m&((x_-x0)%64==31)]=st[0]*.35
    Image.fromarray(np.clip(b,0,255).astype(np.uint8)).quantize(32,dither=0).save(f'img/z/w{15+t}.png',optimize=True)
for t in range(4): make(t)
c=Image.new('RGB',(4*276,300))
for t in range(4): c.paste(Image.open(f'img/z/s{15+t}.png').convert('RGB'),(t*276,0)); c.paste(Image.open(f'img/z/w{15+t}.png').convert('RGB'),(t*276+210,0))
c.save('/tmp/j/tw_bg.png') if __import__('os').path.isdir('/tmp/j') else None
