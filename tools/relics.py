"""유물 아이콘 31개를 img/relics.png 한 장(가로 8칸, 32x32)으로: python3 tools/relics.py. 순서는 js/slot.js의 RX와 같다"""
import re,numpy as np
from PIL import Image
src=open('tools/sprites.py',encoding='utf8').read(); exec(src[:src.index('def art(')])
PNK=hx('6a1840 b0306c f0609c ff9cc4 ffe0ee'); TEA=hx('0c4448 16787c 28b8b0 74ecdc dcfff8'); GLD=hx('7a4410 b87818 f0b428 ffdc64 fff6c0'); BON=hx('6c5c50 a89880 dccfb4 f4ecd8 ffffff'); DRK=hx('140c20 281c3c 443460 6c5890 a898c8')
W=(255,255,255); K=INK
def spark(s,x,y,c=W): return s.px(c,(x,y),(x+1,y),(x-1,y),(x,y+1),(x,y-1))
def hoop(cx,cy,r,w): return ell(cx,cy,r)&~ell(cx,cy,r-w)
R={}
def d(f): R[f.__name__]=f; return f
@d
def jar(s):
    s.ball(ell(16,18,11,9),PNK,16,18,11,9); s.fill(box(8,25,11,28)|box(20,25,23,28),PNK[1]); s.fill(poly((6,10),(11,7),(12,13)),PNK[1]); s.fill(ell(26,18,3,3),PNK[3]); s.px(K,(26,17),(26,19),(20,15),(20,16)); s.fill(box(12,9,19,10),K); s.fill(line(1,(9,12),(12,16),(10,19),(13,23)),K); s.fill(ell(16,5,3,3),GLD[3])
@d
def even(s):
    s.fill(poly((16,3),(28,9),(16,15),(4,9)),BLU[4]); s.fill(poly((4,9),(16,15),(16,29),(4,23)),BLU[2]); s.fill(poly((28,9),(16,15),(16,29),(28,23)),BLU[1])
    for x,y in((12,9),(20,9)): s.fill(ell(x,y,2.4,1.5),K)
    for x,y in((8,16),(12,24),(8,21),(12,19)): s.fill(ell(x,y,1.4,1.8),W)
    for x,y in((20,18),(24,16),(20,24),(24,21),(20,21),(24,19)): s.fill(ell(x,y,1.1,1.3),W)
@d
def odd(s):
    s.fill(line(2,(22,20),(27,29)),GLD[2]); s.fill(hoop(14,13,11,3),GLD[2]); s.fill(hoop(13.5,12.5,11,1.2)&(Y<13),GLD[4]); s.ball(ell(14,13,8),BLU,14,13,8,8); s.fill(ell(14,13,3.4),K); s.fill(ell(12.5,11.5,1.3),W)
@d
def pot(s):
    s.fill(poly((7,18),(25,18),(22,29),(10,29)),ORA[1]); s.fill(poly((7,18),(12,18),(13,29),(10,29)),ORA[3]); s.fill(box(5,16,27,19),ORA[2]); s.fill(line(2,(16,16),(16,8)),GRN[1]); s.fill(line(1,(16,10),(10,6)),GRN[1]); s.fill(line(1,(16,9),(22,6)),GRN[1]); s.ball(ell(9,10,3.8),RED,9,10,4,4); s.ball(ell(23,10,3.8),RED,23,10,4,4); s.fill(ell(17,5,4,2.5),GRN[3])
@d
def boot(s):
    s.fill(poly((9,4),(20,4),(20,17),(28,21),(28,26),(8,26),(9,15)),BRN[2]); s.fill(poly((9,4),(12,4),(12,26),(8,26),(9,15)),BRN[3]); s.fill(box(7,26,28,28),BRN[0]); s.fill(box(8,3,21,6),BRN[4]); s.fill(box(14,10,20,11)|box(14,14,20,15),GLD[3]); s.fill(poly((1,12),(7,14),(7,16)),W); s.fill(poly((1,19),(7,19),(7,21)),W)
@d
def candle(s):
    s.fill(box(11,14,20,27),BON[3]); s.fill(box(18,14,20,27),BON[1]); s.fill(box(11,14,12,20)|box(15,14,16,18),W); s.fill(box(7,27,24,29),GLD[2]); s.fill(box(15,11,16,14),K); s.ball(poly((16,1),(20,7),(18,12),(13,12),(11,7)),YEL,16,8,5,6); s.fill(ell(15.5,9,1.6,2.4),W)
@d
def cell(s):
    s.fill(box(12,3,19,6),GRY[3]); s.grad(rbox(8,6,23,28,2),GRN,1,0,4,28); s.fill(box(8,6,23,10),GRY[1]); s.fill(poly((17,11),(11,19),(15,19),(13,26),(21,17),(16,17)),YEL[4])
@d
def quiet(s):
    s.ball(poly((16,4),(21,8),(23,18),(27,23),(5,23),(9,18),(11,8)),GRY,16,14,11,12); s.fill(box(5,22,27,24),GRY[1]); s.fill(ell(16,26.5,3,2.5),GRY[1]); s.fill(line(2,(6,6),(26,27)),RED[2]); s.fill(ell(16,3,2,2),GRY[3])
@d
def twin(s):
    for x,r in((4,BLU),(17,PNK)): s.fill(box(x+3,4,x+7,6),GRY[4]); s.grad(rbox(x,6,x+10,27,2),r,1,0,x-3,x+13); s.fill(box(x+1,20,x+9,22),W); s.fill(poly((x+6,9),(x+3,14),(x+5,14),(x+4,18),(x+8,12),(x+6,12)),YEL[4])
@d
def hour(s):
    s.fill(box(6,3,25,6)|box(6,26,25,29),BRN[2]); s.fill(box(6,3,25,3)|box(6,26,25,26),BRN[4]); s.fill(poly((8,7),(23,7),(17,16),(23,25),(8,25),(14,16)),BLU[4]); s.fill(poly((11,10),(20,10),(16,16)),YEL[2]); s.fill(poly((16,20),(21,25),(10,25)),YEL[2]); s.fill(line(1,(22,8),(18,12),(20,14)),K); s.px(W,(10,8),(11,9)); s.fill(poly((25,11),(29,13),(26,16)),BLU[3])
@d
def doll(s):
    for a in range(10):
        t=a/10*6.283; s.fill(poly((16+np.cos(t-.22)*8,15+np.sin(t-.22)*9),(16+np.cos(t)*14,15+np.sin(t)*14),(16+np.cos(t+.22)*8,15+np.sin(t+.22)*9)),BRN[1])
    s.ball(ell(16,15,9,10),BRN,16,15,9,10); s.fill(line(2,(10,12),(13,15))|line(2,(13,12),(10,15)),K); s.fill(ell(21,14,2),K); s.fill(line(1,(12,20),(20,20)),K); s.px(K,(13,19),(13,21),(16,19),(16,21),(19,19),(19,21)); s.fill(ell(26,4,2.4),RED[3]); s.fill(line(1,(25,5),(20,10)),GRY[4])
@d
def mask(s):
    s.ball(poly((5,6),(27,6),(26,19),(16,29),(6,19)),BON,16,15,13,14); s.fill((X>16)&poly((5,6),(27,6),(26,19),(16,29),(6,19)),BLU[2]); s.fill(poly((8,13),(11,10),(14,13)),K); s.fill(poly((18,13),(21,10),(24,13)),K); s.fill(poly((9,18),(23,18),(16,25)),RED[2]); s.fill(line(1,(9,18),(23,18)),K); s.fill(ell(8,17,1.5),PNK[2]); s.fill(ell(24,17,1.5),W)
@d
def snow(s):
    s.ball(ell(16,17,12),BLU,16,17,12,12,(.05,.22,.42,.68)); s.fill(line(1,(9,20),(14,24),(20,23)),BLU[2]); s.fill(ell(11,11,3,2),W); [spark(s,x,y) for x,y in((4,5),(27,4),(28,26))]; s.px(BLU[1],(18,12),(21,16),(13,17))
@d
def hand(s):
    s.fill(line(4,(18,20),(26,29)),PUR[2]); s.fill(ell(13,12,11,11),PUR[2]); s.fill(ell(12.6,11.5,10.4,10.4)&(X+Y<22),PUR[4]); s.ball(ell(13,12,8),BLU,13,12,8,8,(.1,.3,.55,.8)); s.fill(line(2,(9,14),(15,7)),W); s.fill(line(1,(13,16),(18,11)),W); s.fill(ell(13,1.5,2,1.5),GLD[3])
def _ring(s):
    s.fill(ell(16,20,10,9)&~ell(16,20,6.5,5.5),GRY[1]); s.fill((ell(16,20,10,9)&~ell(16,20,8.4,7.4))&(X<16),GRY[3]); s.ball(poly((16,1),(23,6),(20,13),(12,13),(9,6)),PUR,16,7,7,6); s.fill(ell(16,7,2.6,1.6),RED[3]); s.fill(box(16,6,16,8),K); s.px(PUR[3],(5,9),(27,10),(4,14),(28,15))
R['ring']=_ring
@d
def mark(s):
    s.fill(poly((9,2),(23,2),(23,30),(16,25),(9,30)),RED[2]); s.fill(box(9,2,11,27),RED[4]); s.fill(box(21,2,23,27),RED[1])
    for x,y in((13,9),(19,9),(13,15),(19,15)): s.ball(ell(x,y,3.4),GRN,x,y,3.4,3.4)
    s.fill(line(1,(16,12),(17,20)),GRN[0])
@d
def heart(s):
    s.ball(ell(10.5,12,7)|ell(21.5,12,7)|poly((4,14),(28,14),(16,28)),RED,14,13,14,13); s.fill(line(2,(1,17),(9,17),(12,11),(16,22),(19,15),(22,17),(30,17)),W); s.fill(ell(9,9,2.2,1.6),W)
@d
def fang(s):
    s.fill(box(4,4,27,9),RED[1]); s.fill(box(4,4,27,5),RED[3])
    for x in(6,19): s.fill(poly((x,9),(x+7,9),(x+4,26)),BON[3]); s.fill(poly((x+4,9),(x+7,9),(x+4,26)),BON[1])
    s.fill(box(13,9,18,12),BON[4]); s.fill(ell(10,28,1.6,2),RED[2]); s.fill(ell(23,28,1.6,2),RED[2])
@d
def crown(s):
    s.ball(poly((3,9),(10,16),(16,4),(20,13),(24,10),(29,9),(26,26),(6,26)),GLD,14,14,14,13); s.fill(box(6,24,26,27),GLD[1]); s.fill(poly((21,3),(25,10),(20,14),(22,19),(18,13)),K); s.fill(ell(11,21,2),RED[3]); s.fill(ell(17,21,2),BLU[3]); s.fill(ell(23,21,1.6),GRN[3]); s.fill(ell(3.5,8,1.8),GLD[4]); s.fill(ell(16,3.5,1.8),GLD[4])
@d
def chain(s):
    for x,y in((8,8),(16,16),(24,24)): s.fill(ell(x,y,6.4)&~ell(x,y,3.4),GRY[2]); s.fill((ell(x,y,6.4)&~ell(x,y,5))&(X+Y<x+y),GRY[4])
    s.fill(poly((22,1),(13,13),(18,13),(12,24),(27,9),(20,9)),YEL[3]); s.fill(poly((22,1),(15,11),(18,11)),YEL[4])
@d
def coil(s):
    s.fill(box(4,3,27,6)|box(4,26,27,29),GRY[1]); s.fill(box(4,3,27,3)|box(4,26,27,26),GRY[3]); s.fill(box(13,6,18,26),BRN[1])
    for y in range(8,26,4): s.fill(rbox(8,y,23,y+2,1),ORA[2]); s.fill(box(9,y,17,y),ORA[4])
    s.fill(line(1,(2,10),(5,13),(3,16),(6,20)),BLU[3]); s.fill(line(1,(29,9),(26,13),(29,17),(26,21)),BLU[3])
@d
def greed(s):
    s.ball(ell(16,19,11,10),GRN,16,19,11,10); s.fill(box(10,6,21,10),GRN[1]); s.fill(box(8,5,23,7),GRN[3]); s.fill(ell(12,17,2,2.4)|ell(20,17,2,2.4),YEL[3]); s.px(K,(12,17),(20,17),(12,18),(20,18)); s.fill(poly((10,22),(22,22),(19,26),(13,26)),K); s.fill(poly((11,22),(13,22),(12,24))|poly((19,22),(21,22),(20,24)),W); s.fill(ell(12,4,2.6)|ell(17,3,2.6)|ell(21,4,2),GLD[3])
@d
def key(s):
    s.ball(ell(10,10,8)&~ell(10,10,3.2),TEA,10,10,8,8); s.fill(line(3,(15,15),(27,27)),TEA[2]); s.fill(line(1,(14,15),(26,27)),TEA[4]); s.fill(line(3,(22,27),(26,23)),TEA[2]); s.fill(line(3,(18,23),(21,20)),TEA[2]); s.px(TEA[3],(22,5),(25,8),(4,22),(7,26),(28,14))
@d
def echo(s):
    s.ball(poly((16,5),(20,8),(22,18),(25,22),(7,22),(10,18),(12,8)),GLD,16,14,9,10); s.fill(box(7,22,25,23),GLD[1]); s.fill(ell(16,25.5,2.6,2.2),GLD[1]); s.fill(ell(16,4,1.8),GLD[4])
    for r in(14,): s.fill((ell(16,14,r)&~ell(16,14,r-1.4))&((X<5)|(X>27))&(abs(Y-14)<8),BLU[3])
    s.fill((ell(16,14,16.5)&~ell(16,14,15.3))&((X<2.5)|(X>29.5))&(abs(Y-14)<6),BLU[2])
@d
def phoenix(s):
    s.ball(poly((26,2),(28,11),(22,20),(11,27),(8,24),(10,13),(17,5)),ORA,18,13,11,14); s.fill(poly((26,2),(27,9),(20,16),(14,18),(18,8)),YEL[3]); s.fill(line(1,(26,3),(16,16),(5,29)),RED[1]); s.fill(line(1,(18,13),(12,14))|line(1,(16,16),(20,17)),RED[2]); s.fill(ell(6,10,1.6)|ell(27,22,1.8),YEL[3])
@d
def clock(s):
    s.ball(ell(16,16,13),GLD,16,16,13,13); s.fill(ell(16,16,10),BON[4]); s.fill(box(15,7,16,8)|box(15,24,16,25)|box(7,15,8,16)|box(24,15,25,16),K); s.fill(line(2,(16,16),(16,10)),K); s.fill(line(2,(16,16),(11,18)),RED[2]); s.fill((ell(16,16,8)&~ell(16,16,6.6))&(X<16)&(Y>17),BLU[2]); s.fill(poly((7,14),(10,19),(4+4,20)),BLU[2])
@d
def dice(s):
    s.ball(poly((16,2),(28,10),(28,22),(16,30),(4,22),(4,10)),GLD,16,15,13,14); s.fill(poly((16,8),(24,21),(8,21)),GLD[4]); s.fill(line(1,(16,8),(24,21),(8,21),(16,8)),GLD[0]); s.fill(line(1,(16,2),(16,8))|line(1,(4,10),(16,8),(28,10))|line(1,(4,22),(8,21))|line(1,(28,22),(24,21))|line(1,(16,30),(8,21))|line(1,(16,30),(24,21)),GLD[1]); s.fill(ell(16,17,4,2.4),W); s.fill(ell(16,17,1.8),RED[2]); s.px(K,(16,17))
@d
def book(s):
    s.fill(rbox(5,3,26,28,1),DRK[1]); s.fill(box(5,3,8,28),DRK[3]); s.fill(box(24,5,27,27),BON[3]); s.fill(box(10,5,23,6)|box(10,25,23,26),GLD[2]); s.fill(ell(16.5,15.5,6,4),RED[3]); s.fill(ell(16.5,15.5,2.4,3),K); s.px(W,(15,14)); s.fill(box(21,13,28,18),GLD[2]); s.fill(box(24,15,25,16),K); s.px(PUR[3],(12,9),(20,9),(12,22),(20,22))
@d
def star(s):
    p=[]; [p.append((16+np.cos(i*np.pi/5-np.pi/2)*(15 if i%2==0 else 7),16+np.sin(i*np.pi/5-np.pi/2)*(15 if i%2==0 else 7))) for i in range(10)]
    s.ball(poly(*p),PUR,16,14,14,14,(.05,.25,.5,.75)); s.fill(ell(16,17,7,4.6),W); s.ball(ell(16,17,4),TEA,16,17,4,4); s.fill(ell(16,17,1.8),K); s.px(W,(14,15)); spark(s,4,25,YEL[3]); spark(s,28,4,YEL[3])
@d
def loop(s):
    m=(ell(9.5,16,8,7)&~ell(9.5,16,4.2,3.4))|(ell(22.5,16,8,7)&~ell(22.5,16,4.2,3.4)); s.grad(m,[RED[3],ORA[3],YEL[3],GRN[3],BLU[3],PUR[3]],1,0,1,31); s.fill(m&(Y<11),W); [spark(s,x,y,c) for x,y,c in((16,5,YEL[3]),(16,27,PNK[3]),(4,5,BLU[3]),(28,27,GRN[3]))]
@d
def dragon(s):
    s.fill(line(3,(10,6),(7,1))|line(3,(20,6),(24,1)),RED[1]); s.ball(ell(11,14,7.5)|ell(21,14,7.5)|poly((4,16),(28,16),(16,30)),RED,14,14,14,14); s.fill(poly((16,11),(21,17),(16,24),(11,17)),ORA[3]); s.fill(poly((16,13),(19,17),(16,21),(13,17)),YEL[4])
    for x,y in((8,12),(24,12),(9,18),(23,18),(16,27)): s.fill(line(1,(x-2,y),(x,y+2),(x+2,y)),RED[0])
ids=re.findall(r"^  \['(\w+)',\d,'",open('js/slot.js',encoding='utf8').read(),re.M)
assert len(ids)==31 and set(ids)==set(R),(len(ids),set(ids)^set(R))
sh=Image.new('RGBA',(256,128))
for i,k in enumerate(ids):
    s=Sp(); R[k](s); s.out(); sh.paste(Image.fromarray(s.a),(i%8*32,i//8*32))
sh.save('img/relics.png',optimize=True)
