"""도트 스프라이트를 찍어 img/sprites.png 한 장으로 묶는다: python3 tools/sprites.py
칸 하나는 32x32, 가로 8칸. 순서는 NAMES이고 js/slot.js의 SPRITES와 같아야 한다."""
import os, numpy as np
from PIL import Image, ImageDraw
S=32
Y,X=np.mgrid[0:S,0:S].astype(float)
def hx(s): return [tuple(int(c[i:i+2],16) for i in (0,2,4)) for c in s.split()]
RED=hx('5a0f2e 9c1836 d92b3a f5594a ffa07a'); YEL=hx('8a4a12 c77a14 f0b020 ffd93c fff3a0')
ORA=hx('8f2f0e c9520f f07d18 ffa733 ffd878'); PUR=hx('2f1458 562390 8440c8 b06cf0 dcaaff')
GRN=hx('0f3d2a 1c6b34 3ba13c 7ccf4a c8f27a'); BLU=hx('123a7a 1f6fc4 38a8f0 7fdcff e0faff')
GRY=hx('23233a 45456a 7a7aa0 b4b4cf f0f0ff'); BRN=hx('3a1a14 66301c 965024 c47a38 e8ae62')
WHT=(255,255,255); INK=(26,10,36)
class Sp:
    def __init__(s): s.a=np.zeros((S,S,4),np.uint8)
    def fill(s,m,c): s.a[m]=(*c,255); return s
    def ball(s,m,ramp,cx,cy,rx,ry,t=(.12,.42,.72,.93)):
        nx,ny=(X-cx)/rx,(Y-cy)/ry; nz=np.sqrt(np.clip(1-nx*nx-ny*ny,0,1))
        l=np.clip(-.5*nx-.6*ny+.63*nz,0,1); i=np.digitize(l,t)
        for k in range(5): s.fill(m&(i==k),ramp[k])
        return s
    def grad(s,m,ramp,ax,ay,lo,hi):
        v=(X*ax+Y*ay-lo)/(hi-lo); i=np.clip((v*len(ramp)).astype(int),0,len(ramp)-1)
        for k,c in enumerate(ramp): s.fill(m&(i==k),c)
        return s
    def px(s,c,*pts):
        for x,y in pts: s.a[y,x]=(*c,255)
        return s
    def out(s,c=INK):
        o=s.a[...,3]>0; p=np.pad(o,1); n=p[:-2,1:-1]|p[2:,1:-1]|p[1:-1,:-2]|p[1:-1,2:]
        s.a[n&~o]=(*c,255); return s
def ell(cx,cy,rx,ry=None): ry=ry or rx; return ((X-cx)/rx)**2+((Y-cy)/ry)**2<=1
def poly(*p):
    i=Image.new('1',(S,S)); ImageDraw.Draw(i).polygon(p,fill=1); return np.array(i)
def line(w,*p):
    i=Image.new('1',(S,S)); ImageDraw.Draw(i).line(p,fill=1,width=w,joint='curve'); return np.array(i)
def box(x0,y0,x1,y1): return (X>=x0)&(X<=x1)&(Y>=y0)&(Y<=y1)
def rbox(x0,y0,x1,y1,r=2):
    m=box(x0,y0,x1,y1); dx=np.minimum(X-x0,x1-X); dy=np.minimum(Y-y0,y1-Y); return m&(dx+dy>=r)
def art(rows,x0,y0,k=1):
    m=np.zeros((S,S),bool)
    for j,r in enumerate(rows):
        for i,ch in enumerate(r):
            if ch=='#': m[y0+j*k:y0+j*k+k,x0+i*k:x0+i*k+k]=True
    return m
def star(cx,cy,R,r,n=5,rot=-90):
    p=[]
    for i in range(n*2):
        a=np.radians(rot+i*180/n); q=R if i%2==0 else r; p.append((cx+q*np.cos(a),cy+q*np.sin(a)))
    return poly(*p)
D={}
def new(n): D[n]=Sp(); return D[n]

s=new('cherry')
s.fill(line(2,(10,18),(13,10),(20,4)),GRN[1]).fill(line(2,(22,20),(21,11),(20,4)),GRN[2])
lf=poly((19,4),(23,2),(29,4),(27,8),(22,8)); s.grad(lf,GRN[1:4][::-1],.2,1,6,13)
s.ball(ell(9.5,21.5,7.2),RED,9.5,21.5,7.2,7.2); s.out()
q=Sp(); q.ball(ell(22,23,6.6),RED,22,23,6.6,6.6).out(); m=q.a[...,3]>0; s.a[m]=q.a[m]
s.px(WHT,(6,18),(7,18),(6,19),(19,20),(20,20),(19,21))

s=new('lemon'); m=ell(16,17,11.6,8.6)|ell(27,13,2.6,2.4)|ell(5,21,2.2,2)
rot=((X-16)*.94-(Y-17)*.34,(X-16)*.34+(Y-17)*.94)
m=((rot[0]/11.5)**2+(rot[1]/8.8)**2<=1)|ell(27,12.5,2.4)|ell(5,21.5,2.2)
s.ball(m,YEL,16,17,13,11); s.fill(poly((25,9),(23,3),(28,3),(30,7)),GRN[2]).px(GRN[3],(25,5),(26,5),(27,6)); s.out()
s.px(WHT,(10,12),(11,12),(12,11),(9,13)); s.px(YEL[1],(18,21),(14,22),(21,17),(22,20))

s=new('orange'); s.ball(ell(16,18,11.4),ORA,16,18,11.4,11.4)
s.fill(box(15,4,16,8),GRN[0]).grad(poly((17,7),(20,3),(27,3),(25,7),(20,9)),GRN[1:4][::-1],.1,1,4,11); s.out()
s.px(ORA[1],(20,14),(23,18),(18,22),(13,24),(22,23),(12,19)); s.px(WHT,(10,12),(11,12),(10,13),(12,11))

s=new('grape')
s.fill(box(15,2,16,7),BRN[2]).grad(poly((16,6),(20,2),(27,4),(25,8),(19,9)),GRN[1:4][::-1],.1,1,4,11).out()
for cy,xs in((10,(8,14,20)),(15,(6,12,18,24)),(20,(9,15,21)),(24,(12,18)),(27,(15,))):
    for cx in xs:
        q=Sp(); q.ball(ell(cx+.5,cy+.5,3.5),PUR,cx+.5,cy+.5,3.5,3.5).px((245,225,255),(cx-1,cy-1)); 
        q.out(PUR[0]); m=q.a[...,3]>0; s.a[m]=q.a[m]
s.out()

s=new('bell'); m=poly((13,6),(18,6),(22,10),(23,18),(26,23),(5,23),(8,18),(9,10))
s.grad(m,YEL[::-1],1,.15,8,27); s.fill(rbox(4,22,27,25,1),YEL[2]).fill(box(6,22,14,22),YEL[4]).fill(box(5,25,26,25),YEL[0])
s.fill(ell(15.5,4.5,2.4),YEL[3]).ball(ell(15.5,27.5,3.2,2.6),YEL,15.5,27,3.4,3); s.out(); s.fill(box(12,9,12,18),WHT).px(WHT,(13,8))

s=new('star'); m=star(16,17,14.6,6.6); s.fill(m,YEL[2])
s.fill(m&(X-16<-(Y-17)*.5)&(Y<20),YEL[3]).fill(m&(Y>20)&(X>16),YEL[1]); s.fill(star(15,16,8,4),YEL[3]).fill(star(14,15,4.6,2.4),YEL[4]); s.out()
s.px(WHT,(14,9),(14,10),(13,11),(8,14),(9,14))

s=new('diamond'); T=[(9,6),(22,6),(29,13),(15.5,28),(2,13)]; s.fill(poly(*T),BLU[2])
s.fill(poly((9,6),(2,13),(9,13)),BLU[3]).fill(poly((9,6),(16,6),(9,13)),BLU[4]).fill(poly((16,6),(9,13),(22,13)),BLU[3]).fill(poly((16,6),(22,6),(22,13)),BLU[2]).fill(poly((22,6),(29,13),(22,13)),BLU[1])
s.fill(poly((2,14),(9,14),(15,28)),BLU[2]).fill(poly((9,14),(22,14),(15.5,28)),BLU[3]).fill(poly((22,14),(29,14),(16,28)),BLU[1]).fill(poly((10,14),(14,14),(15,25)),BLU[4])
s.fill(line(1,(3,13),(28,13)),BLU[4]).out(); s.px(WHT,(6,10),(7,9),(7,10),(8,9),(25,4),(25,2),(24,3),(25,3),(26,3))

s=new('money'); m=ell(16,20,11.5,9.4)|poly((11,12),(21,12),(24,17),(8,17)); s.ball(m,BRN,16,19,12.5,11)
s.fill(poly((10,4),(13,6),(16,4),(19,6),(22,4),(20,10),(12,10)),BRN[3]).fill(rbox(10,10,21,12,1),RED[2]).fill(box(11,10,16,10),RED[3]); s.out()
s.fill(ell(16,21,5.6),YEL[1]).fill(ell(15.5,20.5,4.8),YEL[3]).fill(art(['.##.','#..#','#...','#..#','.##.'],14,18),YEL[0])

s=new('crown'); m=poly((3,9),(9,16),(15.5,5),(22,16),(28,9),(26,25),(5,25)); s.grad(m,YEL[::-1],1,.25,8,34)
s.fill(box(5,22,26,26),YEL[2]).fill(box(5,22,26,22),YEL[4]).fill(box(5,26,26,26),YEL[0])
for cx,cy,r in((3.5,8,2.3),(15.5,4,2.4),(27.5,8,2.3)): s.ball(ell(cx,cy,r),RED,cx,cy,r,r)
s.fill(ell(15.5,24,2.3),BLU[2]).px(BLU[4],(15,23)).fill(box(8,23,10,25),RED[2]).fill(box(21,23,23,25),RED[2]).px(RED[4],(8,23),(21,23)); s.out(); s.px(WHT,(7,16),(7,17),(8,18),(14,10),(14,11))

s=new('wild'); s.fill(rbox(5,2,26,29,2),GRY[4]).fill(rbox(7,4,24,27,1),PUR[1]).fill(rbox(8,5,23,26,1),PUR[2])
for i,(c) in enumerate((RED[3],YEL[3],GRN[3],BLU[3])): s.fill(poly((16,15),*[(16+15*np.cos(np.radians(a)),15+15*np.sin(np.radians(a))) for a in(i*90-90,i*90-45,i*90)])&rbox(8,5,23,26,1),c)
s.fill(ell(15.5,15.5,8),INK).fill(art(['#...#','#...#','#.#.#','#.#.#','##.##','#...#'],11,10,2)&box(8,8,23,23),WHT).out()

s=new('bomb'); s.ball(ell(14,19.5,10.6),GRY,14,19.5,10.6,10.6,(.45,.75,.92,.985)); s.fill(poly((18,8),(22,6),(25,10),(21,13)),GRY[2]).fill(line(2,(23,7),(25,4),(28,5)),BRN[3]); s.out()
s.fill(star(28,6,4.2,1.8,4,0),YEL[3]).px(WHT,(28,6),(27,6),(28,5)).px(RED[3],(28,2),(31,6),(28,10)); s.px(WHT,(9,13),(10,13),(9,14),(8,15))

s=new('double'); m=poly((19,1),(6,17),(14,17),(10,30),(26,12),(17,12),(23,1)); s.fill(m,BLU[2]).fill(poly((19,1),(6,17),(10,17),(21,2)),BLU[3]).fill(poly((14,17),(10,30),(16,22),(17,17)),BLU[3]).fill(line(1,(18,4),(9,15)),WHT).out(); s.px(BLU[4],(4,6),(4,8),(3,7),(5,7),(28,22),(28,24),(27,23),(29,23))

s=new('gift'); s.fill(box(5,14,26,28),GRN[2]).fill(box(5,14,9,28),GRN[3]).fill(box(23,14,26,28),GRN[1]).fill(box(3,9,28,13),GRN[3]).fill(box(3,9,28,9),GRN[4]).fill(box(3,13,28,13),GRN[1])
s.fill(box(13,9,18,28),RED[2]).fill(box(13,9,14,28),RED[3]).fill(ell(10.5,5.5,4.5,3.2),RED[2]).fill(ell(20.5,5.5,4.5,3.2),RED[2]).fill(ell(10.5,5.5,2,1.2),RED[0]).fill(ell(20.5,5.5,2,1.2),RED[0]).fill(rbox(13,4,18,9,1),RED[3]); s.out()

s=new('mega'); s.fill(star(16,16,15.2,8.2,8,-90),RED[3]).fill(star(16,16,13,7.4,8,-67.5),YEL[2]).ball(ell(16,16,8.4),YEL,16,16,8.4,8.4)
s.fill(ell(16,16,6.8),RED[1]).fill(ell(16,16,5.8),RED[2]).out(); s.fill(art(['##....##','###..###','########','##.##.##','##.##.##','##....##','##....##'],12,13),WHT)

# 화면용 아이콘
s=new('coin'); s.fill(ell(16,16,12.6),YEL[1]).fill(ell(15.3,15.3,11.6),YEL[3]).fill(ell(16,16,8.6),YEL[1]).fill(ell(16.6,16.6,7.8),YEL[2]).out(); s.fill(star(16,16.4,7,3.1),YEL[4]); s.px(WHT,(8,8),(9,7),(7,9),(10,7))
s=new('shard'); s.fill(star(16,16,14,4.6,4),PUR[3]).fill(star(16,16,14,4.6,4)&(X>16)&(Y>16),PUR[2]).fill(star(15,15,8,3,4),PUR[4]).fill(ell(15,15,1.6),WHT).out()
for n,k in(('grid4',4),('grid5',5)):
    s=new(n); s.fill(rbox(3,3,28,28,2),YEL[2]).fill(rbox(5,5,26,26,1),INK); w={4:4,5:3}[k]; g=1; o=6 if k==4 else 6
    for i in range(k):
        for j in range(k): s.fill(box(o+i*(w+g),o+j*(w+g),o+i*(w+g)+w-1,o+j*(w+g)+w-1),(RED,YEL,GRN,BLU,PUR)[(i+j)%5][3])
    s.out()
s=new('x2'); s.fill(rbox(2,5,29,26,3),RED[2]).fill(rbox(2,5,29,8,3),RED[3]).fill(box(4,25,27,26),RED[1]).out(); s.fill(art(['.....###','#.#....#','.#...##.','#.#.#...','....####'],7,11,2),WHT)
s=new('clover'); s.fill(line(2,(16,17),(19,24),(18,29)),GRN[1])
for cx,cy in((10.5,10.5),(21.5,10.5),(10.5,19.5),(21.5,19.5)): s.ball(ell(cx,cy,5.6),GRN,cx,cy,5.8,5.8)
s.fill(ell(16,15,2.4),GRN[1]).out(); s.px(GRN[4],(8,8),(19,8),(8,17),(19,17))
s=new('shield'); m=poly((16,2),(27,6),(26,18),(16,30),(6,18),(5,6)); s.fill(m,GRY[4]); m=poly((16,5),(24,8),(23,17),(16,26),(9,17),(8,8)); s.fill(m,BLU[1]).fill(m&(X<16),BLU[2]).fill(box(15,8,17,22)&m,YEL[3]).fill(box(9,12,23,14)&m,YEL[3]).out()
s=new('target')
for r,c in((13,RED[2]),(10,GRY[4]),(7,RED[2]),(4,GRY[4]),(2,RED[1])): s.fill(ell(15,17,r),c)
s.fill(line(2,(16,16),(26,6)),BRN[3]).fill(poly((24,7),(24,3),(28,0),(28,4),(31,4),(28,8)),YEL[3]).out()
s=new('magnet'); m=(ell(16,18,12)&~ell(16,18,5.2)&(Y>=17))|box(4,6,10,17)|box(22,6,28,17); s.fill(m,RED[2]).fill(m&(X<7),RED[3]).fill(m&(Y>25),RED[1]).fill(box(4,6,10,10),GRY[4]).fill(box(22,6,28,10),GRY[3]).out(); s.px(YEL[3],(13,4),(14,6),(13,7),(18,4),(19,6),(18,7))
s=new('diag'); s.fill(line(5,(6,26),(22,10)),GRN[2]).fill(poly((13,4),(28,4),(28,19)),GRN[3]).fill(line(1,(6,24),(20,10)),GRN[4]).out()
s=new('blast'); s.fill(star(16,16,15,7,9),RED[2]).fill(star(16,16,11.5,5.4,9,-70),ORA[3]).fill(star(16,16,7.5,4,7),YEL[4]).out()
s=new('flame'); s.fill(poly((16,1),(24,10),(27,19),(24,27),(16,30),(8,27),(5,19),(9,11),(12,14)),RED[2]).fill(poly((16,9),(22,17),(22,25),(16,29),(10,25),(10,18),(14,19)),ORA[3]).fill(poly((16,17),(19,22),(18,28),(14,28),(12,23)),YEL[4]).out()
s=new('battery'); s.fill(rbox(3,9,26,24,2),GRY[2]).fill(box(5,11,24,22),INK).fill(box(27,13,29,20),GRY[3])
for i,c in enumerate((RED[3],ORA[3],YEL[3],GRN[3])): s.fill(box(6+i*5,12,9+i*5,21),c)
s.out()
s=new('fruits'); 
for cx,cy,r in((9.5,11,RED),(22,10,YEL),(10,22,ORA),(22,22,PUR)): s.ball(ell(cx,cy,6.2),r,cx,cy,6.2,6.2)
s.fill(box(9,2,10,5),GRN[2]).fill(box(22,1,23,4),GRN[2]).out(); s.px(WHT,(7,8),(19,7),(7,19),(19,19))
s=new('eye'); s.fill(poly((1,16),(8,9),(16,6),(24,9),(30,16),(24,23),(16,26),(8,23)),GRY[4]).fill(ell(16,16,7.4),PUR[1]).fill(ell(16,16,6),PUR[3]).fill(ell(16,16,3.2),INK).px(WHT,(13,12),(14,12),(13,13),(14,13)).out()
s=new('ticket'); m=rbox(2,8,29,23,1)&~ell(2,15.5,3)&~ell(29,15.5,3); s.fill(m,YEL[3]).fill(m&(Y>21),YEL[1]).fill(box(8,10,8,21)&(Y%3!=0),YEL[0]).fill(art(['####.###','#....#..','###..##.','#....#..','#....###'][0:5],11,13,1),RED[1]).out()
s.fill(box(11,11,24,20),YEL[3]).fill(star(18,16,5,2.2),RED[2])
s=new('mirror'); s.fill(ell(16,12,9.6,11),YEL[2]).fill(ell(16,12,7.4,8.8),BLU[2]).fill(line(2,(12,15),(19,7)),BLU[4]).fill(line(1,(15,18),(21,11)),BLU[4]).fill(box(14,22,17,29),YEL[1]).fill(box(14,22,15,29),YEL[3]).out()
s=new('bag'); s.fill(rbox(3,11,28,27,2),BRN[2]).fill(rbox(3,11,28,14,2),BRN[3]).fill(box(3,18,28,19),BRN[0]).fill(rbox(11,5,20,11,1)&~box(13,7,18,11),BRN[1]).fill(box(14,16,17,21),YEL[3]).fill(box(5,26,26,27),BRN[1]).out()
s=new('chart'); s.fill(rbox(2,3,29,28,2),GRY[0]).fill(box(5,20,9,25),RED[3]).fill(box(12,16,16,25),YEL[3]).fill(box(19,11,23,25),GRN[3]).fill(line(2,(5,15),(12,10),(16,12),(25,5)),WHT).out()
s=new('down'); s.fill(box(12,3,19,17),RED[3]).fill(box(18,3,19,17),RED[1]).fill(poly((4,16),(27,16),(15.5,29)),RED[2]).fill(poly((4,16),(14,16),(15,26)),RED[3]).out()
s=new('trophy'); s.fill(rbox(9,3,22,15,2)|ell(15.5,14,6.6,6),YEL[2]).fill(box(10,4,13,15),YEL[4]).fill(box(20,4,21,15),YEL[1]).fill((ell(8,8,5)&~ell(8,8,2.6)&(X<9))|(ell(23,8,5)&~ell(23,8,2.6)&(X>22)),YEL[1]).fill(box(14,20,17,24),YEL[1]).fill(rbox(9,24,22,28,1),BRN[2]).out()
s=new('sound'); m=poly((3,12),(8,12),(15,5),(15,26),(8,20),(3,20)); s.fill(m,GRY[4]).fill(m&(Y>17),GRY[3])
for r in(6,11): s.fill((ell(15,16,r+2)&~ell(15,16,r))&(X>17)&(abs(Y-16)<(X-13)),YEL[3])
s.out()
s=new('mute'); s.fill(m,GRY[4]).fill(m&(Y>17),GRY[3]).fill(line(3,(19,11),(28,20)),RED[3]).fill(line(3,(28,11),(19,20)),RED[3]).out()
s=new('knob'); s.ball(ell(16,16,14.4),RED,16,16,14.4,14.4).out(); s.fill(box(9,7,12,8),WHT).px(WHT,(8,9),(9,9),(8,10))
s=new('cross'); s.fill(line(5,(6,6),(25,25)),RED[3]).fill(line(5,(25,6),(6,25)),RED[3]).out()
s=new('glass'); s.fill(box(6,3,25,5),BRN[3]).fill(box(6,26,25,28),BRN[2]).fill(poly((9,6),(22,6),(22,10),(17,15),(17,17),(22,22),(22,25),(9,25),(9,22),(14,17),(14,15),(9,10)),BLU[4]).fill(poly((11,9),(20,9),(16,14),(15,14)),YEL[3]).fill(poly((15,18),(16,18),(20,24),(11,24)),YEL[2]).out(); s.px(WHT,(10,7),(10,8),(11,7))
s=new('skull'); s.ball(ell(16,14,11.5,10.5),GRY,16,14,12,11,(.05,.2,.4,.62)).fill(rbox(10,21,21,28,1),GRY[4]).fill(box(17,21,21,28),GRY[3]).fill(ell(11.5,15,3.4),INK).fill(ell(20.5,15,3.4),INK).fill(poly((16,18),(14,21),(18,21)),INK).fill(box(13,24,13,28),INK).fill(box(16,24,16,28),INK).fill(box(19,24,19,28),INK).out(); s.px(RED[3],(11,15),(12,15),(20,15),(21,15))
def ring(a,c):
    o=a[...,3]>0; p=np.pad(o,1); n=(p[:-2,1:-1]|p[2:,1:-1]|p[1:-1,:-2]|p[1:-1,2:])&~o; a[n]=[(*(c(x,y) if callable(c) else c),255) for y,x in zip(*np.where(n))]; return a
def evolve(name,t):
    # 살짝 줄여 자리를 만들고, 단계마다 테두리와 반짝임을 더한다
    im=Image.fromarray(D[name].a); s=Sp(); s.a[1:31,1:31]=np.array(im.resize((30,30),0) if t>1 else im.crop((1,1,31,31)))
    if t<2: s.a=np.array(im)
    a=s.a; m=a[...,3]>0
    if t==3 or t==4: # 색을 밝은 쪽으로 밀어 수정, 우주 느낌을 낸다
        tint=np.array((205,246,255) if t==3 else PUR[3],float); k=.2 if t==3 else .3; dark=a[...,:3].sum(-1)<140; q=m&~dark; a[q,:3]=(a[q,:3]*(1-k)+tint*k).astype(np.uint8)
    rain=lambda x,y:[RED[3],ORA[3],YEL[3],GRN[3],BLU[3],PUR[3]][int((np.arctan2(y-15.5,x-15.5)+np.pi)/np.pi*3)%6]
    if t==1: o=(a[...,:3]==np.array(INK)).all(-1)&m; e=np.pad(m,1); edge=o&~(e[:-2,1:-1]&e[2:,1:-1]&e[1:-1,:-2]&e[1:-1,2:]); a[edge]=(*YEL[3],255)
    if t==2: ring(a,YEL[3])
    if t==3: ring(a,WHT)
    if t==4: ring(a,rain)
    spots=[(4,5),(27,26),(27,5),(4,26)][:t]
    for x,y in spots:
        for dx,dy in((0,0),(1,0),(-1,0),(0,1),(0,-1)): a[y+dy,x+dx]=(*(WHT if dx==dy==0 else YEL[4] if t<3 else BLU[4]),255)
    return s
for t in(1,2,3,4):
    for b in('cherry','lemon','orange','grape','bell','star','diamond','money','crown'): D[f'{b}@{t}']=evolve(b,t)
s=new('uni'); s.fill(ell(16,16,12.6),BLU[0]).fill(ell(15.3,15.3,11.6),BLU[2]).fill(ell(16,16,9),PUR[1]).fill(ell(16.6,16.6,8.2),PUR[2]).out(); s.fill(((X-16)/9.5)**2+((Y-16+(X-16)*.3)/3)**2<=1,YEL[3]).fill(ell(16,16,4.8),YEL[4]).fill(ell(17,17,3.6),YEL[3]); s.px(WHT,(8,8),(9,7),(7,9),(10,7))
s=new('medal'); s.fill(poly((7,2),(14,2),(18,14),(13,16)),RED[2]).fill(poly((25,2),(18,2),(14,14),(19,16)),BLU[2]).fill(ell(16,21,8.6),YEL[1]).fill(ell(15.5,20.5,7.6),YEL[3]).fill(star(16,21.3,5.6,2.5),YEL[4]).out()
# 몬스터: 일반 6, 보스 6
s=new('m_slime'); s.ball((ell(16,21,12.5,10)&(Y<29))|box(5,24,27,28),GRN,16,20,13,12).out(); s.fill(box(10,17,12,21),INK).fill(box(20,17,22,21),INK).px(WHT,(10,17),(20,17),(9,13),(10,12)).fill(box(14,24,18,25),INK)
s=new('m_bat'); s.fill(poly((1,8),(10,13),(12,20),(9,18),(7,21),(4,17),(2,19)),PUR[1]).fill(poly((30,8),(21,13),(19,20),(22,18),(24,21),(27,17),(29,19)),PUR[1]).ball(ell(15.5,16,6.6,7),PUR,15.5,16,7,7.5).fill(poly((11,11),(10,5),(14,9)),PUR[2]).fill(poly((20,11),(21,5),(17,9)),PUR[2]).out(); s.fill(box(12,14,13,16),YEL[3]).fill(box(18,14,19,16),YEL[3]).px(WHT,(14,20),(17,20),(14,21),(17,21))
s=new('m_shroom'); s.fill(rbox(11,17,20,28,2),YEL[4]).fill(box(17,18,20,27),YEL[2]).ball(ell(16,13,13,9.5)&(Y<18),RED,16,13,13.5,10).fill(ell(10,10,2.4),GRY[4]).fill(ell(19,7,2.2),GRY[4]).fill(ell(24,13,2.2),GRY[4]).out(); s.fill(box(12,20,13,22),INK).fill(box(17,20,18,22),INK).fill(box(14,25,16,25),INK)
s=new('m_ghost'); m=(ell(16,13,10.5,10.5)|box(6,13,26,27))&~((Y>24)&((X.astype(int)-6)%7>4)); s.fill(m,GRY[4]).fill(m&(X>21),GRY[3]).out(); s.fill(ell(12,13,2.2,3),INK).fill(ell(20,13,2.2,3),INK).fill(ell(16,20,2.6,2),INK).px(RED[4],(9,17),(10,17),(22,17),(23,17))
s=new('m_crab'); s.fill(line(3,(5,14),(8,19)),ORA[1]).fill(line(3,(27,14),(24,19)),ORA[1]).ball(ell(5,10,4.4),ORA,5,10,4.6,4.6).ball(ell(27,10,4.4),ORA,27,10,4.6,4.6).ball(ell(16,20,11,7.4),ORA,16,20,11.5,8).fill(line(2,(8,25),(5,29)),ORA[0]).fill(line(2,(24,25),(27,29)),ORA[0]).fill(box(12,9,13,14),ORA[2]).fill(box(19,9,20,14),ORA[2]).out(); s.fill(ell(12.5,9,2.2),WHT).fill(ell(19.5,9,2.2),WHT).px(INK,(12,9),(13,9),(19,9),(20,9)).fill(box(13,22,19,22),INK)
s=new('m_wisp'); s.fill(poly((16,1),(22,10),(26,19),(22,27),(16,30),(10,27),(6,19),(11,13),(12,7)),BLU[1]).fill(poly((16,8),(21,16),(22,22),(16,28),(10,22),(12,16)),BLU[2]).fill(poly((16,15),(19,20),(16,26),(13,20)),BLU[4]).out(); s.fill(box(11,17,12,20),INK).fill(box(20,17,21,20),INK)
s=new('b_nofruit'); s.ball(ell(16,18,13.5,11.5),ORA,16,18,14,12); s.fill((ell(16,18,13.5,11.5))&((abs(X-9)<.6)|(abs(X-23)<.6)),ORA[1]).fill(box(15,3,17,8),GRN[1]).fill(poly((17,6),(24,2),(24,7)),GRN[2]).out(); s.fill(poly((7,13),(13,16),(8,18)),INK).fill(poly((25,13),(19,16),(24,18)),INK).fill(poly((8,21),(24,21),(21,26),(11,26)),INK).fill(box(11,21,12,23),YEL[4]).fill(box(16,21,17,23),YEL[4]).fill(box(20,21,21,23),YEL[4])
s=new('b_nodiag'); s.fill(rbox(6,4,25,17,1),BRN[3]).fill(rbox(3,16,28,28,1),BRN[2])
for y in range(4,29,4): s.fill(box(3,y,28,y)&(s.a[...,3]>0),BRN[0])
for i,y in enumerate(range(5,29,4)): s.fill(((X.astype(int)+i*4)%8==0)&box(3,y,28,y+2)&(s.a[...,3]>0),BRN[0])
s.out(); s.fill(box(9,9,13,12),INK).fill(box(18,9,22,12),INK).fill(box(10,10,12,11),RED[3]).fill(box(19,10,21,11),RED[3])
s=new('b_short'); s.fill(ell(16,17,12),YEL[1]).fill(ell(16,17,10),GRY[4]).fill(ell(7,5,3.5),YEL[2]).fill(ell(25,5,3.5),YEL[2]).fill(line(2,(16,17),(16,10)),INK).fill(line(2,(16,17),(22,20)),RED[2]).fill(line(2,(8,27),(6,30)),YEL[0]).fill(line(2,(24,27),(26,30)),YEL[0]).out(); s.fill(box(7,12,25,16),INK).fill(box(10,13,12,14),WHT).fill(box(20,13,22,14),WHT)
s=new('b_nowild'); s.fill(poly((5,9),(1,2),(11,5)),RED[2]).fill(poly((27,9),(31,2),(21,5)),BLU[2]).fill(poly((11,7),(16,0),(21,7)),YEL[3]).fill(ell(16,17,11,11.5),GRY[4]).fill(ell(16,17,11,11.5)&(X>16),GRY[3]).out(); s.fill(poly((8,14),(14,14),(11,18)),INK).fill(poly((18,14),(24,14),(21,18)),INK).fill(ell(16,19,2.2),RED[2]).fill(poly((8,21),(24,21),(16,27)),RED[1]).px(BLU[2],(11,20),(11,21))
s=new('b_noscat'); s.fill(rbox(6,5,25,28,3),BRN[2]).fill(box(6,5,11,28)&(s.a[...,3]>0),BRN[3]).fill(box(5,9,26,11),GRY[2]).fill(box(5,22,26,24),GRY[2]).out(); s.fill(box(9,14,12,17),INK).fill(box(19,14,22,17),INK).px(WHT,(9,14),(19,14)).fill(box(13,19,18,19),INK).fill(poly((28,3),(26,7),(30,7)),BLU[3]).fill(poly((3,14),(1,18),(5,18)),BLU[3])
s=new('b_tax'); s.fill(box(9,1,22,9),GRY[0]).fill(box(9,7,22,8),RED[2]).fill(box(5,9,26,11),GRY[0]).ball(ell(16,19,10.5,9.5),hx('8a3a5a c4607e f08ca4 ffb4c0 ffe0e4'),16,19,11,10).out(); s.fill(ell(16,21,4.4,3),(240,140,164)).fill(box(14,20,14,22),INK).fill(box(18,20,18,22),INK).fill(box(10,15,12,17),INK).fill(box(20,15,22,17),INK).px(WHT,(10,15),(20,15))
# 우주 다음의 네 단계: 태양(5) 오로라(6) 심연(7) 태초(8). 밝기는 그대로 두고 빛깔을 새로 입힌 뒤 둘레에 기운을 두른다
def grd(cs,v): # 밝기 0..1을 색 띠로
    c=np.array([[int(h[k:k+2],16) for k in(0,2,4)] for h in cs.split()],float); p=np.clip(v,0,1)*(len(c)-1); i=np.minimum(p.astype(int),len(c)-2); f=(p-i)[...,None]; f=np.round(f*2)/2; return c[i]*(1-f)+c[i+1]*f
def grow(m,n=1):
    for _ in range(n): p=np.pad(m,1); m=p[1:-1,1:-1]|p[:-2,1:-1]|p[2:,1:-1]|p[1:-1,:-2]|p[1:-1,2:]
    return m
def evolve2(name,t):
    im=Image.fromarray(D[name].a).resize((26,26),0); s=Sp(); s.a[3:29,3:29]=np.array(im); a=s.a.astype(float); m=a[...,3]>0; rgb=a[...,:3].copy(); L=(rgb*[.3,.55,.15]).sum(-1)/255; ink=m&(rgb.sum(-1)<150); body=m&~ink; lo,hi=(np.percentile(L[body],2),np.percentile(L[body],98)) if body.any() else (0,1); v=np.clip((L-lo)/max(.05,hi-lo),0,1)
    ang=np.arctan2(Y-15.5,X-15.5); rad=np.hypot(X-15.5,Y-15.5); out=np.zeros((32,32,4)); put=lambda q,c:(out.__setitem__((q,slice(0,3)),c[q] if getattr(c,'ndim',1)==3 else c),out.__setitem__((q,3),255))
    base={5:grd('8c1c10 d8401c ff8c24 ffc83c fff4b0 ffffff',v),6:grd('14385c 1c7c88 2cc89c 8cf4b8 e8ffd8 ffffff',v),7:grd('0c0620 24104c 4c2090 9048e0 e0a0ff ffffff',v),8:grd('b08cc8 dcc0e8 f8e4f4 fffaf0 ffffff ffffff',v)}[t]
    if t==6: k=np.clip((Y-4)/24,0,1)[...,None]; base=base*(1-k*.75)+grd('2c1c6c 6c3cc8 a868f8 e0a8ff ffe4ff ffffff',v)*k*.75
    if t==8: h=grd('ff9cb0 ffd890 fff8a0 a8f8c0 a0d8ff d8b0ff ff9cb0',((X+Y)/64*1.6)%1); base=base*.62+h*.38
    k0={5:.12,6:.04,7:.1,8:.12}[t]; keep=(rgb*k0+base*(1-k0)); ring1=grow(m)&~m; ring2=grow(m,2)&~grow(m); 
    if t==5: # 이글거리는 불꽃
        w=2.2+2.4*np.abs(np.sin(ang*6+.6)); far=np.zeros((32,32),bool); q=m
        for n in range(1,5): q2=grow(m,n); far|=(q2&~q)&(w>n-.2); q=q2
        put(far,np.array([232,72,24.])); put(ring2&(w>2.6),np.array([255,150,40.])); put(ring1,np.array([255,226,110.]))
    if t==6:
        for n,c in((3,'a868f8'),(2,'40c8f0'),(1,'b8ffd8')): q=grow(m,n)&~grow(m,n-1) if n>1 else ring1; q=q&((np.sin(ang*4+n*1.3)>-.35)|(n==1)); put(q,np.array([int(c[i:i+2],16) for i in(0,2,4)],float))
    if t==7: # 빛이 휘어 도는 고리
        put(ring2,np.array([92,40,190.])); put(ring1,np.array([232,170,255.])); e=((X-15.5)/15.4)**2+((Y-17+(X-15.5)*.28)/4.4)**2; back=(e<1)&(e>.56)&(Y-17+(X-15.5)*.28<0)&~m; put(back,grd('ff7030 ffc850 fff8d8',1-np.abs(X-15.5)/16))
    if t==8:
        halo=(np.abs(np.hypot(X-15.5,(Y-15.5))-14.6)<.62); rb=grd('ff6c84 ffb450 fff06c 7cf09c 6cc8ff b88cff ff6c84',(ang/6.2832+.5)%1); put(halo,rb); put(ring2,np.array([255,240,190.])); put(ring1,np.array([255,255,255.]))
    put(body,keep); put(ink,np.array({5:[92,14,12.],6:[16,28,72.],7:[10,4,24.],8:[120,76,140.]}[t]))
    if t==7: front=(e<1)&(e>.56)&(Y-17+(X-15.5)*.28>=0); put(front,grd('ff7030 ffc850 fff8d8',1-np.abs(X-15.5)/16))
    s.a=out.astype(np.uint8); spots={5:[(3,3),(28,6)],6:[(4,6),(27,4),(28,25)],7:[(5,4),(26,27),(28,5)],8:[(4,4),(27,4),(4,27),(27,27)]}[t]; c={5:(255,240,150),6:(200,255,240),7:(236,190,255),8:(255,255,255)}[t]
    for x,y in spots:
        for dx,dy in((0,0),(1,0),(-1,0),(0,1),(0,-1))+(((2,0),(-2,0),(0,2),(0,-2)) if t==8 else ()):
            if 0<=y+dy<32 and 0<=x+dx<32: s.a[y+dy,x+dx]=(*((255,255,255) if dx==dy==0 else c),255)
    return s
for t in(5,6,7,8):
    for b in('cherry','lemon','orange','grape','bell','star','diamond','money','crown'): D[f'{b}@{t}']=evolve2(b,t)
# 45~70레벨: 성운, 천둥, 용신, 차원, 영겁, 창세
def evolve3(name,t):
    im=Image.fromarray(D[name].a).resize((24,24),0); s=Sp(); s.a[4:28,4:28]=np.array(im); a=s.a.astype(float); m=a[...,3]>0; rgb=a[...,:3].copy(); L=(rgb*[.3,.55,.15]).sum(-1)/255; ink=m&(rgb.sum(-1)<150); body=m&~ink
    lo,hi=(np.percentile(L[body],2),np.percentile(L[body],98)) if body.any() else (0,1); v=np.clip((L-lo)/max(.05,hi-lo),0,1); ang=np.arctan2(Y-15.5,X-15.5); rad=np.hypot(X-15.5,Y-15.5); out=np.zeros((32,32,4)); rs=np.random.RandomState(sum(map(ord,name))+t)
    def put(q,c): out[q,:3]=c[q] if getattr(c,'ndim',1)==3 else c; out[q,3]=255
    P={9:'2c1048 7c2c90 e0569c ff9cb0 ffe0d0 ffffff',10:'5c3400 c88800 ffd000 fff060 ffffc0 ffffff',11:'06382c 0c7850 1cc070 7cf098 e0ffc8 ffffff',12:'101038 2c2ca0 3c70ff 60d0ff d0f8ff ffffff',13:'100c14 2c2430 5c4c50 b09468 f4d890 fffbe0',14:'c89838 f0c860 ffe8a0 fff8d8 ffffff ffffff'}[t]
    ringn=lambda n: grow(m,n)&~(grow(m,n-1) if n>1 else m); H=lambda h:np.array([int(h[i:i+2],16) for i in(0,2,4)],float)
    if t==9: # 별구름이 감싼다
        for n,c in((4,'3c1c6c'),(3,'6c2c98'),(2,'b84cb0'),(1,'ff9cc8')): q=ringn(n); put(q&(np.sin(ang*3+n*.9+X*.25)+np.cos(Y*.4-n)>[-2,-2,-.5,-.1,.35][n]),H(c))
    if t==10: # 갈라지는 번개
        put(ringn(1),H('fff8a0'))
        for k in range(6):
            b=k/6*6.283+.35; x,y=15.5+np.cos(b)*8,15.5+np.sin(b)*8
            for j in range(9):
                x+=np.cos(b)*1.15+rs.uniform(-1.3,1.3); y+=np.sin(b)*1.15+rs.uniform(-1.3,1.3); i0,j0=int(round(y)),int(round(x))
                for dy,dx,c in((0,0,'ffffff'),(0,1,'60b0ff'),(1,0,'3c6cf0')):
                    if 0<=i0+dy<32 and 0<=j0+dx<32 and not m[i0+dy,j0+dx] and (out[i0+dy,j0+dx,3]==0 or c=='ffffff'): out[i0+dy,j0+dx]=(*H(c),255)
    if t==11: # 양쪽 뿔과 비늘 불꽃
        put(ringn(2),H('0c7850')); put(ringn(1),H('b8ff90'))
        for sd in(-1,1):
            for j in range(13): x=15.5+sd*(6+j*.62+np.sin(j*.35)*2.2); y=9-j*.72; w=max(1,int(3.2-j*.2)); 
            for j in range(13):
                x=15.5+sd*(5+j*.78); y=8.5-(j*.95-(j*j)*.03); w=max(1,int(3.6-j*.24))
                for q in range(w):
                    yy,xx=int(round(y+q)),int(round(x))
                    if 0<=yy<32 and 0<=xx<32: out[yy,xx]=(*H('ffe07a' if q==0 else 'd89030'),255)
        far=ringn(3)|ringn(4); put(far&(np.sin(ang*9)>.55)&(Y>14),H('1cc070'))
    if t==12: # 어긋난 차원: 빨강과 파랑으로 갈라진 그림자
        for dx,c in((-3,'ff3c6c'),(3,'20e0ff')): q=np.roll(m,dx,1); put(q&((Y//2)%3!=0),H(c)); q=np.roll(m,dx*2//3,1); put(q&((Y//2)%3==0),H(c))
        put(ringn(1),H('ffffff')); sq=(np.maximum(abs(X-15.5),abs(Y-15.5))>14)&(np.maximum(abs(X-15.5),abs(Y-15.5))<15.6)&((X+Y)%7<4); put(sq,H('8c60ff'))
    if t==13: # 멈춘 시계의 금테
        d=np.abs(rad-14.4); put(d<1.1,H('c89838')); put(d<.5,H('fff0b0'))
        for k in range(12): b=k/12*6.283; q=(np.hypot(X-15.5-np.cos(b)*12.3,Y-15.5-np.sin(b)*12.3)<(1.2 if k%3==0 else .8)); put(q,H('ffe07a'))
        put(ringn(2),H('2c2430')); put(ringn(1),H('ffe07a'))
    if t==14: # 날개와 빛살
        put((np.sin(ang*12)>.35)&(rad<15.6)&(rad>9),H('ffe890'))
        for sd in(-1,1):
            for f in range(4):
                for j in range(11-f): x=15.5+sd*(8+j*.75); y=11+f*3.1-j*(.95-f*.24); [out.__setitem__((int(round(y+q)),int(round(x))),(*H(c),255)) for q,c in((0,'ffffff'),(1,'d8ecff'),(2,'a8c8f8')) if 0<=int(round(y+q))<32 and 0<=int(round(x))<32]
        put(ringn(2),H('ffc850')); put(ringn(1),H('ffffff'))
    base=grd(P,v)
    if t==9: base=base*.7+grd('40206c 8048d0 58a8ff ffb8e0 ffffff ffffff',np.clip((np.sin(X*.42+Y*.2)+1)/2*.6+v*.4,0,1))*.3
    if t==11: base=np.where((((X+(Y//3)%2*2)%4==0)|(Y%3==0))[...,None],base*.8,base)
    if t==12: base=np.where((Y%4==0)[...,None],base*.65+90,base)
    if t==14: base=base*.75+grd('ffb8d0 fff0a0 b8ffd8 b0e0ff e0c0ff ffb8d0',((X+Y)/40)%1)*.25
    k0={9:.1,10:.05,11:.05,12:.08,13:.06,14:.06}[t]; put(body,np.clip(rgb*k0+base*(1-k0),0,255)); put(ink,H({9:'240c38',10:'4c2800',11:'042018',12:'0c0c30',13:'0c0810',14:'a06c20'}[t]))
    s.a=out.astype(np.uint8); c={9:'ffffff',10:'ffffff',11:'e0ffc8',12:'ffffff',13:'fff0b0',14:'ffffff'}[t]; n={9:7,10:3,11:3,12:4,13:3,14:4}[t]; F=[(3,4),(28,5),(4,27),(27,28),(15,1),(1,15),(30,17)]
    for x,y in F[:n]: s.a[y,x]=(*H(c).astype(int),255); [s.a.__setitem__((y+dy,x+dx),(*H(c).astype(int),255)) for dx,dy in((1,0),(-1,0),(0,1),(0,-1)) if 0<=y+dy<32 and 0<=x+dx<32]
    return s
for t in range(9,15):
    for b in('cherry','lemon','orange','grape','bell','star','diamond','money','crown'): D[f'{b}@{t}']=evolve3(b,t)
# 분포를 바꾸는 소모품: 수평추, 공평한 주사위, 파레토 구슬
s=new('ln_narrow'); s.fill(line(2,(16,1),(16,10)),GRY[3]).fill(box(11,2,21,4),GRY[2]).fill(box(11,2,21,2),GRY[4])
s.grad(poly((9,11),(23,11),(23,16),(16,30),(9,16)),YEL[::-1],1,.25,11,28); s.fill(box(9,14,23,15),YEL[0]).out().px(WHT,(11,12),(12,12),(11,13))
s=new('ln_uni'); s.grad(poly((16,2),(29,9),(16,16),(3,9)),GRY[3:],-1,0,-26,-3); s.fill(poly((3,9),(16,16),(16,30),(3,23)),GRY[3]).fill(poly((29,9),(16,16),(16,30),(29,23)),GRY[2])
s.fill(line(1,(3,9),(16,16),(29,9)),WHT).fill(line(1,(16,16),(16,30)),WHT).fill(ell(16,9,2.6,1.6),RED[2])
for x,y in((6.5,14.5),(12.5,24)): s.fill(ell(x,y,1.6,2),INK)
for x,y in((20,18.5),(26,15.5),(20,25.5),(26,22)): s.fill(ell(x,y,1.5,1.9),INK)
s.out()
s=new('ln_pareto'); s.ball(ell(16,15,12),PUR,16,15,12,12); s.fill(poly((9,27),(23,27),(26,31),(6,31)),YEL[1]).fill(box(9,27,22,27),YEL[3])
for x,h in((8,13),(11,6),(14,4),(17,3),(20,2),(23,2)): s.fill(box(x,22-h,x+1,21),YEL[3]).px(WHT,(x,22-h))
s.out().px(WHT,(10,6),(11,6),(9,7))
NAMES=list(D)
if __name__=='__main__':
    root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); os.makedirs(root+'/img',exist_ok=True)
    rows=-(-len(NAMES)//8); sh=Image.new('RGBA',(256,rows*32))
    for i,n in enumerate(NAMES): sh.paste(Image.fromarray(D[n].a),(i%8*32,i//8*32))
    sh.save(root+'/img/sprites.png'); print(rows,NAMES)
    if os.path.isdir('/tmp/t'):
        c=Image.new('RGBA',sh.size,(42,22,80,255)); c.alpha_composite(sh); c.resize((256*5,rows*160),0).convert('RGB').save('/tmp/t/sheet.png')
