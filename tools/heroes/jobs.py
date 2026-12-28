# 2차 직업 9개의 모습. 얼굴과 머리는 그대로, 옷과 무기와 장식만 바꾼다
# python3 tools/heroes/jobs.py img/heroes.png img/poses.png
import os,sys,re
D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D)
_s=open(os.path.join(D,'poses.py')).read().rsplit("if __name__==",1)[0]
STY=None; COL=None; WN=0
for _a,_b in(("    t=S(*tail); s.lay(t,HB);","    if not STY: t=S(*tail); s.lay(t,HB);"),("    bob(s)\n","    STY[0](s,{0:-14,1:-26,2:16,3:16,4:0}[k]) if STY else bob(s)\n"),("at(*hd); head(s,f1); sakura(s)","at(*hd); head(s,STY[1] if STY else f1); sakura(s)"),("    if q==0: b1(s)\n","    if STY: STY[0](s,{0:0,1:0,2:-20,3:-16,4:0}[k])\n    elif q==0: b1(s)\n"),("head(s,f1); hat(s,c)","head(s,STY[1] if STY else f1); hat(s,c)"),("    if k in(0,1,2):\n","    if STY: STY[0](s,{0:18,1:-20,2:16,3:0,4:0}[k])\n    elif k in(0,1,2):\n"),("SK[2]); f1(s,f); s.art","SK[2]); (STY[1] if STY else f1)(s,f); s.art")):
    assert _a in _s,_a; _s=_s.replace(_a,_b)
exec(_s); _setc=setc
def setc(hair,iris): _setc(COL or hair,iris)
_b3=open(os.path.join(D,'b3.py')).read()
# 112x96 좌표에서 평소 모습 바니도 그리게 다시 읽는다

ns={'__file__':os.path.join(D,'b3.py')}; exec(_b3.rsplit("if __name__==",1)[0],ns); code=ns['src'].split("if __name__")[0]; i=code.index('def bunny3'); body=code[i:].replace('np.mgrid[0:H,0:W][0]','Y_').replace('np.mgrid[0:H,0:W][1]','X_'); exec(body)
BASE={k:globals()[k] for k in('KM0','RD','ST2','NAV','GD','BLU','SU','ST','WH','BK')}
kat0,stf0,sak0,hat0=katana,staff,sakura,hat
CFG={}; NOW=None
GOLD=hx('8a5a14 dc9c2c ffdc62 fff4b8')
def cape(s,k,out,lin,wide=0):   # 몸 뒤에 펄럭이는 망토
    w={None:0,0:-8,1:-20,2:-14,3:8,4:0}[k]
    m=S((22,49),(42,49),(50+wide,60),(59+wide+w*.4,71),(50+w,69),(42+w*.8,74),(32+w,70),(22+w*1.2,74),(14+w*1.2,69),(5-wide+w*1.3,71),(14-wide+w*.5,60)); s.lay(m,out)
    lines(s,m,[((24,54),(18+w*.6,63),(13+w,69)),((40,54),(46+w*.4,63),(50+w*.8,68))],out[1],1.3); lines(s,m,[((21,55),(12+w*.6,66))],out[3],1.2)
    e=m&~sh(m,0,-2); s.f(e,lin[2]); s.f(m&~sh(m,0,-1),lin[1])
def ribbon(s,k,c):  # 날개옷
    w={None:0,0:-6,1:-18,2:-12,3:8,4:0}[k]
    for a in([(20,52),(6+w*.3,46),(-2+w,30),(6+w,14),(2+w*1.4,4)],[(44,52),(58,48),(66+w*.3,32),(58+w*.4,16),(63+w*.6,6)]): s.lay(T(4,*a),c); s.f(T(1.2,*[(x-1,y-.6) for x,y in a]),c[3])
def clock(s,x,y,r):
    s.lay(O(x,y,r+1.4,r+1.4),GOLD); s.f(O(x,y,r,r),(255,252,240)); s.f(T(1,(x,y),(x,y-r+1.6)),(60,30,40)); s.f(T(1,(x,y),(x+r-2.4,y+1)),(200,60,60))
def star5(s,x,y,r,c):
    p=[(x+np.sin(i*np.pi/5)*(r if i%2==0 else r*.46),y-np.cos(i*np.pi/5)*(r if i%2==0 else r*.46)) for i in range(10)]; s.lay(P(*p),c)
def skull(s,x,y): s.art(int(x)-4,int(y)-3,[".kkkkkkk.","kWWWWWWWk","kWKKWKKWk","kWKKWKKWk","kWWWKWWWk",".kWWWWWk.",".kWkWkWk.","..kkkkk.."],dict(k=(60,30,80),W=(244,238,255),K=(30,10,44)))
def spark(s,x,y,c): s.px(c,(x,y),(x-1,y),(x+1,y),(x,y-1),(x,y+1))
# ── 로제
def h_sword(s):
    sak0(s); s.art(26,12,["Y..........Y","YY........YY","yYY..RR..YYy",".yYYRrRRYYy.","..yYYRRYYy..","...yyYYyy..."],dict(Y=GOLD[2],y=GOLD[1],R=RD[2],r=RD[3]))
def h_oni(s):
    H_=hx('4a0c1c 8c1c34 d8384c ffd0a0')
    m=S((20,20.6),(15,16),(11.4,10),(12.4,3),(14.6,1.6),(15.6,7),(19.4,11.4),(26.4,17)); m=m|M(m); s.lay(m,H_); s.f(m&(Y_<=5),GOLD[2]); s.f(m&(Y_>=6)&(Y_<=8),(255,160,110)); lines(s,m,[((14,13),(19,11.6)),((17,17),(23,14.4))],H_[0],1,True)
    s.art(43,19,["..kkkkk..",".kRRRRRk.","kRYkRkYRk","kRRRRRRRk","kRkWkWkRk",".kRRRRRk.","..kkkkk.."],dict(k=(50,8,24),R=(214,44,62),Y=(255,220,98),W=(255,255,255)))
def h_dance(s):
    d=dict(k=(120,60,10),Y=GOLD[2],y=GOLD[3],P=(255,255,255),C=(120,232,240))
    s.art(12,18,[".kk.....kk.","kYYk...kYYk","kYCYk.kYCYk","kYyCYkYCyYk",".kYYYkYYYk.","..kYYkYYk..",".kYCk.kCYk.",".kYk...kYk.","..k.....k.."],d); s.px(d['C'],(15,28),(15,30),(15,32),(19,28),(19,30)); s.px(GOLD[2],(15,29),(15,31),(19,29),(19,31))
def k_dance(s,x,y,a,L=36):
    kat0(s,x,y,a,L)
    if NOW[1]==1: kat0(s,8,51,3.5,30)
    if NOW[1]==2: kat0(s,46,43,-2.1,30)
    if NOW[1]==3: kat0(s,44,60,1.35,24)
# ── 루나 (모자 위 장식은 모자에 얹힌다)
def h_chrono(s): clock(s,32,11.4,5.6); s.lay(T(1.4,(10,28),(10,36)),GOLD); s.lay(O(10,38,2.4,2.4),GOLD)
def h_curse(s):
    c=hx('3a2c50 9c8cbc e8dcf4 ffffff')
    m=S((17,20),(9,18),(3,11),(5,3),(9,1),(8,7),(11,12),(20,14)); s.lay(m,c); s.lay(M(m),c); lines(s,m|M(m),[((6,5),(9,13),(17,17))],c[1],1.2,True); skull(s,32,14)
def h_star(s):
    star5(s,50,5,6.4,GOLD); star5(s,32,13,4.6,GOLD); [spark(s,x,y,GOLD[3]) for x,y in((23,17),(41,15),(12,24),(52,24))]
def st_wrap(orn):
    def f(s,x,y,a,glow=0): stf0(s,x,y,a,glow); c=rot(x,y,a,[(33,0)])[0]; orn(s,min(c[0],W-OX-8),c[1])
    return f
def u_halo(s,k):
    c=GOLD; m=O(32,28,30,29)&~O(32,28,27.6,26.6); s.lay(m,c)
    for i in range(12): a=i*np.pi/6; spark(s,int(32+np.cos(a)*31),int(28+np.sin(a)*30),c[3])
# ── 민트
def h_high(s):
    c=GOLD; s.lay(P((23,17),(22,6),(27,11),(32,3),(37,11),(42,6),(41,17)),c); s.f(B_(23,15,41,16),c[1]); s.px((255,80,96),(32,13),(31,13),(32,12),(31,12)); s.px((110,230,255),(26,13),(37,13)); s.px(c[3],(24,9),(32,6),(40,9))
def h_magic(s):
    c=hx('8c98d8 1c2248 323c74 7484d0'); s.lay(P((22,3),(42,3),(40.6,15),(23.4,15)),c); s.f(B_(23,11,40,13),(224,52,76)); s.lay(P((17,14.6),(47,14.6),(47,17.4),(17,17.4)),c); s.f(B_(25,4,26,9),c[3]); star5(s,37,12,3,GOLD)
def h_thief(s):
    c=hx('3c2450 c4b4e4 f6f0ff ffffff'); m=S((14.6,22),(23,19),(32,22),(41,19),(49.4,22),(48,29),(41,31),(35,29),(32,27),(29,29),(23,31),(16,29)); s.lay(m,c); e=S((19,24),(24,23),(28,26),(24,28),(20,27)); s.f(e|M(e),(74,30,120)); s.px(GOLD[2],(31,23),(32,23),(31,24),(32,24))
CRIM=hx('4a0818 8c1830 d03048 ff8080')
CFG={
 'sword':(0,dict(KM0=hx('5c74a4 c4d8f4 f6faff ffffff'),RD=hx('0e1c4c 2440a0 4a74e0 a4c8ff'),ST2=hx('2470b8 7cd8ff d4f8ff ffffff')),h_sword,lambda s,k:cape(s,k,hx('5c74a4 b4ccf0 eaf4ff ffffff'),hx('0e1c4c 2440a0 4a74e0 a4c8ff'))),
 'oni':(0,dict(KM0=hx('6a5870 1c1628 362c48 6c5c88'),RD=hx('4a0818 a01830 dc3448 ff9080'),ST2=hx('5a0a1c d03048 ff8070 ffe8c8')),h_oni,lambda s,k:cape(s,k,hx('6a5870 1c1628 2e2440 5c4c78'),CRIM)),
 'dance':(0,dict(KM0=hx('50589c c8c8f8 f8f4ff ffffff'),RD=hx('34186c 7440c4 a878f4 e0ccff'),ST2=hx('287c98 7ce4e8 dcffff ffffff')),h_dance,lambda s,k:ribbon(s,k,hx('1c7088 48c8d4 90f4f0 e4ffff'))),
 'chrono':(1,dict(NAV=hx('6a4830 c4a078 f8ecd0 ffffff'),BLU=hx('14585c 28a8a4 80f0e4 e8fffa')),h_chrono,lambda s,k:cape(s,k,hx('5a1828 9c2c40 d44c5c ff9c98'),GOLD)),
 'curse':(1,dict(NAV=hx('705890 1e1630 382a54 7858ac'),GD=hx('4a0c3c b0208c ff5cc8 ffc4f0'),BLU=hx('0c5034 1cb868 7cffa4 e8ffec')),h_curse,lambda s,k:cape(s,k,hx('705890 1a1228 2c2044 5c4488'),hx('0c5034 1cb868 7cffa4 e8ffec'))),
 'star':(1,dict(NAV=hx('28508c 5c9ce4 a4d8ff f0fbff'),BLU=hx('8a5a14 f0a020 ffe468 fffbd0')),h_star,u_halo),
 'high':(2,dict(SU=hx('5a0a20 a81830 e4384c ff9890'),RD=hx('6a3c08 c88018 ffcc48 fff4b0')),h_high,lambda s,k:cape(s,k,hx('8c6c4c dcc8b0 fff8ec ffffff'),GOLD,2)),
 'magic':(2,dict(SU=hx('14204c 2c489c 5484ec b8d8ff')),h_magic,lambda s,k:cape(s,k,hx('6878b8 c8d4f8 f8faff ffffff'),hx('14204c 2c489c 5484ec b8d8ff'),2)),
 'thief':(2,dict(SU=hx('24103c 4c2484 7c44c0 c49cf8'),WH=hx('8070a8 2a2244 463c6c 8c80bc')),h_thief,lambda s,k:cape(s,k,hx('7c50a8 2c1648 482470 8c58c8'),CRIM,2)),
}
SC=1
_S,_P,_T,_O=S,P,T,O
_q=lambda p:[(32+(x-32)*SC,38+(y-38)*SC) for x,y in p]
S=lambda *p:_S(*(_q(p) if SC!=1 else p))
P=lambda *p:_P(*(_q(p) if SC!=1 else p))
T=lambda w,*p:_T(max(1,w*SC) if SC!=1 else w,*(_q(p) if SC!=1 else p))
O=lambda x,y,rx,ry:_O(*_q([(x,y)])[0],rx*SC,ry*SC) if SC!=1 else _O(x,y,rx,ry)
# ── 3차와 4차: 뒤에 큰 장식(날개, 달, 후광)이 붙는다
def wing(s,k,c,up=0,bat=0):
    d={None:0,0:2,1:-4,2:-3,3:2,4:0}[k]
    m=S((25,54),(14,50),(4,38+up),(-3+d,20+up),(-7+d,22+up),(-5,32+up),(-10,34+up),(-5,42+up),(-9,46+up),(-1,52),(-3,58),(8,60),(18,61)) if not bat else P((25,53),(12,42),(2,24+up),(-9+d,20+up),(-5,34),(-12,40),(-4,46),(-8,56),(4,54),(8,62),(18,60))
    m=m|M(m); s.lay(m,c); L=[((22,54),(10,44),(0,30+up)),((22,56),(8,52),(-4,44+up)),((22,58),(10,57),(0,54))]; lines(s,m,L,c[1],1.2,True); lines(s,m,[tuple((x,y-2) for x,y in l) for l in L[:2]],c[3],1.1,True)
def halo2(s,x,y,r,c,w=3,n=0,t=5):
    s.lay(O(x,y,r,r)&~O(x,y,max(.2,r-w),max(.2,r-w)),c)
    for i in range(n): a=i/n*2*np.pi-np.pi/2; s.lay(P(*[(x+np.cos(a+q)*(r+z),y+np.sin(a+q)*(r+z)) for q,z in((-.11,-.5),(0,t),(.11,-.5))]),c)
def crescentm(s,x,y,r,c): s.lay(O(x,y,r,r)&~O(x+r*.42,y-r*.16,r*.84,r*.84),c)
def swordfan(s,c):
    for a in(-2.5,-2.12,-1.02,-.64): R=lambda p:P(*rot(32,40,a,p)); s.lay(R([(20,-1.8),(46,-2.4),(51,0),(46,2.2),(20,1.8)]),c); s.lay(R([(18,-4),(20,-4),(20,4),(18,4)]),GOLD)
def flames(s,c):
    for x,h in((4,30),(12,16),(52,16),(60,30)): s.lay(S((x-7,66),(x-7,48),(x-3,h+14),(x,h),(x+3,h+14),(x+7,48),(x+7,66)),c); s.f(S((x-3,64),(x-3,52),(x,h+20),(x+3,52),(x+3,64)),c[3])
def cardring(s):
    for i in range(9):
        a=i/9*2*np.pi-np.pi/2; x,y=32+np.cos(a)*35,34+np.sin(a)*32; s.lay(P(*rot(x,y,a+np.pi/2,[(-4,-5.6),(4,-5.6),(4,5.6),(-4,5.6)])),hx('6f639c c6bce6 f3efff ffffff')); s.f(O(x,y,1.8,1.8),(224,52,76) if i%2 else (40,34,80))
def petal(s,x,y,r,c):
    for i in range(5): a=i/5*2*np.pi-np.pi/2; s.lay(O(x+np.cos(a)*r*.62,y+np.sin(a)*r*.62,r*.46,r*.46),c)
    if r>20:
        for i in range(5):
            a=i/5*2*np.pi-np.pi/2; m=T(1,(x,y),(x+np.cos(a)*r*.98,y+np.sin(a)*r*.98)); s.f(m,c[1])
            for q in(-.2,.2): s.f(T(1,(x+np.cos(a)*r*.3,y+np.sin(a)*r*.3),(x+np.cos(a+q)*r*.86,y+np.sin(a+q)*r*.86)),c[3])
            s.f(O(x+np.cos(a)*r*1.06,y+np.sin(a)*r*1.06,r*.09,r*.09),c[1])
    s.f(O(x,y,r*.24,r*.24),(255,220,98))
def h_saint(s): sak0(s); s.lay(P((21,20),(21,11),(26,15),(32,7),(38,15),(43,11),(43,20)),GOLD); s.f(B_(22,18,42,19),GOLD[1]); s.lay(O(32,15,1.8,1.8),BLU)
def h_asura(s):
    h_oni(s); c=hx('6a1408 d8481c ffa83c fff0a0'); m=S((30,20),(28,12),(32,2),(36,12),(34,20)); s.lay(m,c); s.f(O(32,14,1.6,3),c[3])
def h_sage(s): star5(s,32,12,6,hx('1c4a90 3c8ce0 9ce4ff ffffff')); s.lay(O(12,34,2,3),BLU); s.lay(O(52,34,2,3),BLU); s.f(T(1.2,(13,25),(12,31)),GOLD[2]); s.f(T(1.2,(51,25),(52,31)),GOLD[2])
def h_night(s): crescentm(s,31,12,6.4,GOLD); [spark(s,x,y,(220,200,255)) for x,y in((42,10),(22,18),(46,17))]
def h_empress(s):
    c=GOLD; s.lay(P((18,19),(15,3),(23,11),(27,1),(32,9),(37,1),(41,11),(49,3),(46,19)),c); s.f(B_(18,16,46,18),c[1]); [s.lay(O(x,17,1.4,1.4),q) for x,q in((23,RD0),(32,BLU),(41,RD0))]; s.px(c[3],(27,4),(37,4),(16,6),(48,6),(32,12))
def h_phantom(s):
    c=hx('5c6898 b8c8f0 f0f6ff ffffff'); s.lay(P((22,2),(42,2),(41,14),(23,14)),c); s.f(B_(22,10,41,12),(120,90,220)); s.lay(P((15,13.6),(49,13.6),(49,16.6),(15,16.6)),c); s.lay(S((32,31),(40,29),(48,31),(47.6,38),(43,41.6),(37,40),(33,36)),c); s.f(O(40.6,35.6,3.4,2.2),(60,40,120)); s.px((160,230,255),(40,35),(41,35))
def h_bloom(s): petal(s,16,22,8,PINK); petal(s,28,14,5,PINK); petal(s,8,30,4.6,PINK); s.lay(T(1.4,(10,34),(9,44)),PINK)
def h_cosmos(s): s.lay(O(32,12,5,5),hx('3c2c7c 7c5ce0 c0a8ff ffffff')); s.lay(T(1.8,(23,15),(32,12.6),(41,9)),GOLD); [spark(s,x,y,(255,255,255)) for x,y in((22,20),(44,13),(14,24),(50,23),(38,6))]
def h_fate(s):
    c=GOLD; s.lay(S((14,24),(20,17),(32,14.6),(44,17),(50,24),(44,21),(32,18.6),(20,21)),c)
    for x,y,a in((20,16,-.7),(26,12,-.3),(38,12,.3),(44,16,.7)): s.lay(P(*rot(x,y,a,[(-1.8,4),(0,-6),(1.8,4)])),c)
    s.lay(P((32,4),(36.4,11),(32,18),(27.6,11)),hx('14585c 28b0a0 90fff0 ffffff'))
def wheel(s):
    s.lay(O(32,30,36,36),GOLD); cs=[(228,60,84),(60,44,110),(255,204,72),(60,44,110)]
    for i in range(12):
        a=i/12*2*np.pi; s.f(P((32,30),*[(32+np.cos(a+q)*33,30+np.sin(a+q)*33) for q in(0,.17,.35,.5236)])&O(32,30,33,33),cs[i%4])
        s.lay(O(32+np.cos(a)*34.6,30+np.sin(a)*34.6,1.6,1.6),WH0)
RD0=hx('6a1230 c02846 f04c62 ff9a9a'); WH0=hx('6f639c c6bce6 f3efff ffffff'); PINK=hx('a84470 f07cac ffb8d4 ffeaf4'); ICE=hx('2c5c94 78b8ec c8ecff ffffff')
def two(*f):
    def g(s,k): [q(s,k) for q in f]
    return g
CFG.update({
 'saint':(0,dict(KM0=hx('8a7448 e8d8b0 fffaec ffffff'),RD=hx('8a5a14 d89a2c ffd868 fff6c8'),ST2=hx('a87818 ffd860 fffbe0 ffffff')),h_saint,two(lambda s,k:halo2(s,32,28,31,GOLD,3,16,4),lambda s,k:wing(s,k,hx('8890b8 ccd8f4 f8faff ffffff'),4))),
 'asura':(0,dict(KM0=hx('7c4038 2a1018 50202c 9c5048'),RD=hx('5a1008 c83c14 ff7c34 ffd890'),ST2=hx('7a1c08 ff6428 ffd070 ffffff')),h_asura,two(lambda s,k:swordfan(s,hx('5a5468 a8a4c0 e4e0f4 ffffff')),lambda s,k:flames(s,hx('7a1c08 e84c18 ff9434 ffe890')))),
 'sage':(1,dict(NAV=hx('5c7cb0 c0d8f4 f8fcff ffffff'),BLU=hx('1c4a90 3c8ce0 9ce4ff ffffff')),h_sage,two(lambda s,k:halo2(s,32,30,32,hx('2c5c94 58a8ec a8e4ff ffffff'),2.4,8,6),lambda s,k:wing(s,k,ICE,2))),
 'night':(1,dict(NAV=hx('7050a8 1a1030 302050 6c4ca4'),GD=hx('5c5488 a8a0d8 e4dcff ffffff'),BLU=hx('3c1c78 8044d8 c89cff f4e8ff')),h_night,two(lambda s,k:crescentm(s,30,30,36,hx('8a6a24 d8b048 ffe894 fffbe0')),lambda s,k:wing(s,k,hx('7c58b4 241440 40286c 7c58b4'),6,1))),
 'empress':(2,dict(SU=hx('8a5a14 dc9c2c ffdc62 fff8d0'),RD=hx('6a1230 c02846 f04c62 ff9a9a'),ST=hx('5c4020 c8a878 fff0d8 ffffff')),h_empress,two(lambda s,k:halo2(s,32,30,31,GOLD,3,20,5),lambda s,k:cape(s,k,hx('5a0a20 a01830 dc3448 ff8c8c'),WH0,5))),
 'phantom':(2,dict(SU=hx('5c6898 b8c8f0 f0f6ff ffffff'),RD=hx('2c1c60 5c40b8 9c84f0 dcd0ff')),h_phantom,two(lambda s,k:cardring(s),lambda s,k:cape(s,k,hx('5c6898 c0d0f4 f4f8ff ffffff'),hx('2c1c60 5c40b8 9c84f0 dcd0ff'),4))),
 'bloom':(0,dict(KM0=hx('b0688c ffd4e6 fff4fa ffffff'),RD=hx('9c2c64 f060a0 ff9cc8 ffe4f2'),ST2=hx('c03c80 ff9ccc fff0f8 ffffff')),h_bloom,two(lambda s,k:petal(s,32,30,37,PINK),lambda s,k:ribbon(s,k,hx('a8783c f0c868 fff0b0 ffffff')))),
 'cosmos':(1,dict(NAV=hx('6c64d8 1c1858 343098 8c84f4'),BLU=hx('8a5a14 f0a020 ffe468 fffbd0')),h_cosmos,two(lambda s,k:halo2(s,32,29,33,hx('3c2c9c 7c6cf0 c4bcff ffffff'),3,12,5),lambda s,k:wing(s,k,hx('6c64d8 3c38a8 7c74ec d4d0ff'),0),lambda s,k:[star5(s,x,y,5,GOLD) for x,y in((2,12),(62,12),(-4,50),(68,50),(32,-6))])),
 'fate':(2,dict(SU=hx('a08040 e8d8a8 fffbec ffffff'),RD=hx('14585c 28b0a0 7cf0dc e4fffa'),ST=hx('8a7448 e4d8bc fffaf0 ffffff')),h_fate,two(lambda s,k:wing(s,k,hx('a08040 f0dca0 fffbe8 ffffff'),8),lambda s,k:wheel(s))),
})
# ── 갈래를 채우는 3차, 4차 27명 ──
def flake(s,x,y,r,c):
    for i in range(3):
        a=i*np.pi/3+np.pi/2; dx,dy=np.cos(a),np.sin(a); s.lay(T(max(1.4,r*.13),(x-dx*r,y-dy*r),(x+dx*r,y+dy*r)),c)
        for d in(-1,1):
            for q in(.62,.36):
                bx,by=x+dx*r*q*d,y+dy*r*q*d
                for z in(-.8,.8): s.lay(T(max(1.2,r*.09),(bx,by),(bx+np.cos(a+z)*r*.3*d,by+np.sin(a+z)*r*.3*d)),c)
def crystals(s,c):
    for a,l in((-2.75,40),(-2.35,46),(-1.95,42),(-1.2,42),(-.8,46),(-.4,40)): s.lay(P(*rot(32,42,a,[(14,-4),(l-8,-4.6),(l,0),(l-8,4.6),(14,4)])),c); s.f(P(*rot(32,42,a,[(16,-2.6),(l-9,-3),(l-3,-.4),(16,-.6)])),c[3])
def bfly(s,k,c,d):
    for side in(1,-1):
        X_f=lambda x:x if side==1 else 64-x
        for pts,cc in([(26,46),(10,40),(-8,20),(-6,8),(8,10),(24,30)],c),([(26,50),(12,48),(-2,56),(0,68),(12,70),(24,58)],d):
            m=S(*[(X_f(x),y) for x,y in pts]); s.lay(m,cc); i_=m&sh(m,3,3)&sh(m,-3,-3)&sh(m,3,-3)&sh(m,-3,3); s.f(m&~i_,cc[1])
        for x,y,r in((2,18,3),(9,24,2),(5,61,2.4)): s.f(O(X_f(x),y,r,r),c[3])
def bolts(s,c):
    for pts in([(8,2),(-2,22),(5,23),(-5,44),(12,20),(4,19),(14,3)],[(56,2),(66,22),(59,23),(69,44),(52,20),(60,19),(50,3)]): s.lay(P(*pts),c)
def drums(s):
    for i in range(7):
        a=-np.pi+i*np.pi/6; x,y=32+np.cos(a)*34,34+np.sin(a)*32; s.lay(O(x,y,5.4,5.4),hx('5a1008 a82c1c e85c3c ffb090')); s.f(O(x,y,3.6,3.6),(255,240,208)); s.f(O(x,y,1.4,1.4),(60,30,70))
def scythe(s,c,fl=1):
    F=lambda p:[(x if fl==1 else 64-x,y) for x,y in p]
    s.lay(T(2.6,*F([(60,70),(12,4)])),hx('1c1018 4c3040 785464 a88894')); s.lay(S(*F([(10,2),(26,-6),(46,-2),(60,12),(46,6),(28,5),(14,11)])),c); s.f(T(1,*F([(16,5),(30,.6),(46,2.4)])),c[3])
def ghosts(s,c,n=4):
    for x,y,z in((-3,20,1),(67,24,1),(2,50,.8),(64,54,.8),(14,-2,.8),(50,-2,.8))[:n]:
        s.lay(S((x-5*z,y+7*z),(x-5.4*z,y),(x-3*z,y-5.4*z),(x+3*z,y-5.4*z),(x+5.4*z,y),(x+5*z,y+7*z),(x+2.4*z,y+4.6*z),(x,y+7.6*z),(x-2.4*z,y+4.6*z)),c); s.f(O(x-1.9,y-.6,1.1,1.6)|O(x+2.1,y-.6,1.1,1.6),c[0])
def gear(s,x,y,r,c):
    for i in range(10): s.lay(P(*rot(x,y,i/10*2*np.pi,[(r-2,-2.6),(r+3.4,-2),(r+3.4,2),(r-2,2.6)])),c)
    s.lay(O(x,y,r,r)&~O(x,y,max(.4,r-4),max(.4,r-4)),c)
def bigclock(s):
    s.lay(O(32,30,36,36),GOLD); s.f(O(32,30,32,32),(40,30,70)); s.f(O(32,30,30.6,30.6),(255,250,232))
    for i in range(12): a=i/12*2*np.pi; s.f(T(1.6 if i%3 else 2.6,(32+np.cos(a)*24,30+np.sin(a)*24),(32+np.cos(a)*29,30+np.sin(a)*29)),(90,60,40))
    s.f(T(2,(32,30),(9,14)),(60,40,60)); s.f(T(2,(32,30),(52,8)),(200,60,80))
def hourglass(s):
    s.lay(S((4,-4),(60,-4),(56,14),(37,34),(56,54),(60,70),(4,70),(8,54),(27,34),(8,14)),hx('4c7cac a8dcf4 e0f8ff ffffff')); s.f(S((14,2),(50,2),(46,10),(34,24),(30,24),(18,10)),(255,212,98)); [s.lay(B_(0,y,64,y+4),GOLD) for y in(-6,68)]
def orbs(s,c):
    for i in range(6): a=i/6*2*np.pi-np.pi/2+.5; s.lay(O(32+np.cos(a)*35,32+np.sin(a)*33,4.4,4.4),c); s.f(O(31+np.cos(a)*35,31+np.sin(a)*33,1.4,1.4),c[3])
def moonfull(s,c): s.lay(O(32,28,34,34),c); [s.f(O(x,y,r,r),c[1]) for x,y,r in((6,18,4),(14,4,2.4),(56,16,3.4),(60,34,2.4),(3,36,2.6),(48,2,2))]
def eclipse(s,c):
    for i in range(16): a=i/16*2*np.pi; s.lay(P(*[(32+np.cos(a+q)*(z),30+np.sin(a+q)*(z)) for q,z in((-.16,29),(0,42 if i%2 else 37),(.16,29))]),c)
    s.lay(O(32,30,32,32),c); s.f(O(32,30,28.6,28.6),(20,10,28)); s.f(O(32,30,28.6,28.6)&~O(35,33,28,28),c[2])
def coinring(s):
    for i in range(12): a=i/12*2*np.pi; x,y=32+np.cos(a)*35,31+np.sin(a)*34; s.lay(O(x,y,5,5),GOLD); s.f(O(x,y,2.2,2.2),GOLD[1])
def cardfan(s):
    for i,a in enumerate((-2.5,-2.05,-1.57,-1.09,-.64)):
        R=lambda p:P(*rot(32,46,a,p)); s.lay(R([(26,-9),(52,-9),(52,9),(26,9)]),hx('6f639c d8ccee f8f4ff ffffff')); x,y=rot(32,46,a,[(44,0)])[0]
        col=(224,52,76) if i%2==0 else (40,34,80); s.f(P((x,y-4),(x+3.4,y),(x,y+4),(x-3.4,y)),col)
def tails(s,c,t):
    for a in(-2.95,-2.55,-2.15,-1.75,-1.39,-.99,-.59,-.19):
        p=rot(32,54,a,[(8,-2.6),(30,-6),(44,-5),(52,3),(44,5),(30,5),(8,3)]); m=S(*p); s.lay(m,c); q=rot(32,54,a,[(40,-5.4),(45,-4.6),(52,3),(44,5),(40,4.6)]); s.f(S(*q)&m,t)
def shipwheel(s):
    c=hx('4a2410 8c4c20 c87c3c f0b878')
    for i in range(8): a=i/8*2*np.pi+.2; s.lay(P(*rot(32,30,a,[(6,-2),(38,-2),(41,-3),(44,0),(41,3),(38,2),(6,2)])),c)
    s.lay(O(32,30,34,34)&~O(32,30,28,28),c); s.f(O(32,30,31.6,31.6)&~O(32,30,30.4,30.4),GOLD[2])
def swirl(s,c):
    for pts in([(20,60),(-4,54),(-8,36),(4,28),(10,36),(4,42),(-1,38)],[(44,60),(68,54),(72,36),(60,28),(54,36),(60,42),(65,38)],[(10,14),(24,-6),(44,-6),(56,8),(48,16),(42,10)]): s.lay(T(3.6,*pts),c)
def clouds(s,c):
    for x,y,r in((-4,58,8),(6,64,9),(18,68,8),(46,68,8),(58,64,9),(68,58,8)): s.lay(O(x,y,r,r*.8),c)
def crys(s,x,y,h,c,w=3): s.lay(P((x,y-h),(x+w,y-h*.35),(x+w*.7,y+2),(x-w*.7,y+2),(x-w,y-h*.35)),c); s.f(T(1,(x-.6,y-h*.7),(x-.8,y)),c[3])
def h_god(s): h_saint(s); s.lay(P((29,9),(32,-1),(35,9),(32,12)),hx('1c4cb0 4c98ff b0e0ff ffffff'))
FROST=hx('2c6ca0 6cc4ec bcf0ff ffffff')
def h_frost(s): flake(s,17,20,8,FROST); flake(s,28,15,4.4,FROST); s.f(O(17,20,1.6,1.6),(255,255,255))
def h_bliz(s): [crys(s,x,19,h,FROST) for x,h in((20,10),(26,14),(32,19),(38,14),(44,10))]; s.lay(T(2,(18,20),(32,17.4),(46,20)),hx('6c84b0 c4d8f4 f4faff ffffff'))
def h_reaper(s): skull(s,17,20); s.lay(T(1.6,(10,24),(8,34),(12,40)),hx('2c1c4c 5c3c9c 9c74e0 d8c0ff')); skull(s,27,14)
def h_yama(s): c=hx('5c3c68 241434 3c2450 6c4c8c'); s.lay(P((20,18),(18,4),(26,7),(32,0),(38,7),(46,4),(44,18)),c); s.lay(B_(18,16,46,19),GOLD); s.lay(O(32,10,3,3),RD); s.f(T(1,(24,8),(24,15)),GOLD[2]); s.f(T(1,(40,8),(40,15)),GOLD[2])
def h_gale(s):
    c=hx('1c5c3c 38a868 8ce8a8 e4ffec')
    for x,y,a in((18,20,-2.4),(18,20,2.6),(27,15,-1.9),(18,20,1.2)): s.lay(S(*rot(x,y,a,[(0,0),(5,-3),(11,0),(5,3)])),c)
    s.lay(O(18,20,2,2),GOLD)
def h_raijin(s):
    c=hx('8a5a14 ffb020 ffe868 fffce0')
    for f in(1,-1): F=lambda p:[(x if f==1 else 64-x,y) for x,y in p]; s.lay(P(*F([(24,19),(17,13),(21,12),(13,3),(26,10),(22,11.6),(29,17)])),c)
    s.lay(P((32,8),(36,14),(32,19),(28,14)),c)
def h_warp(s): clock(s,32,12,6.4); gear(s,48,9,3.4,GOLD)
def h_eternal(s): clock(s,32,11,7.4); [star5(s,x,y,3,GOLD) for x,y in((20,17),(44,17))]
def h_seer(s): s.lay(S((23,12),(32,6),(41,12),(32,18)),GOLD); s.f(S((25,12),(32,8),(39,12),(32,16)),(255,250,240)); s.lay(O(32,12,3,3),BLU); [s.lay(T(1,(x,26),(x,33)),GOLD) or s.lay(O(x,35,1.8,2.2),BLU) for x in(12,52)]
def h_oracle(s): halo2(s,32,11,6,GOLD,6,10,3.4); s.f(O(32,11,3,3),(255,120,90))
def h_abyss(s): h_curse(s); crescentm(s,31,4,4.4,BLU)
def h_lich(s): c=hx('5c6c80 b8c8d0 f0f8f4 ffffff'); [crys(s,x,17,h,c,2.4) for x,h in((21,9),(27,12),(37,12),(43,9))]; skull(s,32,12); s.lay(T(1.6,(18,18),(32,16.6),(46,18)),c)
def h_moon(s): crescentm(s,31,12,7,hx('5c74a4 b4ccf0 f0f8ff ffffff')); [s.lay(T(1,(x,26),(x,34)),hx('5c74a4 b4ccf0 f0f8ff ffffff')) or crescentm(s,x,37,2.8,hx('5c74a4 b4ccf0 f0f8ff ffffff')) for x in(11,53)]
def h_ecl(s): c=hx('7a2010 e8602c ffc05c fff4c0'); halo2(s,32,11,6.6,c,2.6,12,3.6); s.f(O(32,11,3.8,3.8),(20,10,28))
def h_midas(s): h_empress(s); star5(s,32,2,4.6,GOLD); s.lay(O(12,24,2.4,2.4),GOLD); s.lay(O(52,24,2.4,2.4),GOLD)
def h_gamb(s): c=hx('8078a0 1c1628 342a48 6c5c8c'); s.lay(S((20,16),(21,6),(27,4),(32,6.4),(37,4),(43,6),(44,16)),c); s.f(B_(20,12,44,15),(214,44,62)); s.lay(S((10,18),(20,14.6),(32,17),(44,14.6),(54,18),(44,19.6),(32,20.6),(20,19.6)),c); s.lay(B_(42,5,49,12),WH0); s.f(O(44.4,7.4,1,1)|O(47.4,10.4,1,1),(214,44,62))
def h_dream(s): c=hx('a87cc8 f4c4f0 fff0fc ffffff'); crescentm(s,22,15,7,GOLD); star5(s,36,14,4.6,c); star5(s,45,18,3.4,GOLD)
def h_jest(s):
    a=hx('6a1230 d83050 ff6c7c ffb0b0'); b=hx('1c2c74 3c60d8 7ca4ff d0e0ff')
    s.lay(S((14,22),(16,12),(8,6),(2,14),(0,8),(8,0),(20,4),(32,12),(32,21)),a); s.lay(S((50,22),(48,12),(56,6),(62,14),(64,8),(56,0),(44,4),(32,12),(32,21)),b); s.lay(S((24,18),(26,6),(32,-3),(38,6),(40,18)),GOLD); [s.lay(O(x,y,2.6,2.6),GOLD) for x,y in((1.6,14),(62.4,14),(32,-2))]
def h_grand(s): c=hx('8a7448 14204c 243478 5078d0'); s.lay(P((19,-1),(45,-1),(42.6,14),(21.4,14)),c); s.f(B_(21,10,43,13),GOLD[2]); s.lay(P((13,13.8),(51,13.8),(51,17),(13,17)),c); star5(s,32,6,5.4,GOLD); s.f(B_(23,1,24,8),c[3])
def h_shade(s): c=hx('2c8c90 143438 1c5458 4cc8c4'); s.lay(S((8,26),(12,13),(24,6),(32,4.6),(40,6),(52,13),(56,26),(50,22),(42,17),(32,15.4),(22,17),(14,22)),c); s.lay(P((32,8),(35,12),(32,16),(29,12)),hx('145c60 28c8b8 8cfff0 ffffff'))
def h_fox(s):
    c=hx('8a7448 e8dcc8 fffaf0 ffffff'); s.lay(S((21,20),(20,8),(26,13),(32,12),(38,13),(44,8),(43,20),(37,25),(32,27.6),(27,25)),c); s.f(P((22,11),(25,14),(22.6,16))|P((42,11),(39,14),(41.4,16)),(224,52,76)); s.f(T(1.2,(25,18),(29,20)),(60,20,40)); s.f(T(1.2,(39,18),(35,20)),(60,20,40)); s.f(O(32,25,1.2,1),(60,20,40)); s.f(T(1,(32,14),(32,17)),(224,52,76))
def tric(s,c,t): s.lay(S((8,20),(6,10),(18,6),(32,2),(46,6),(58,10),(56,20),(44,15),(32,18),(20,15)),c); lines(s,Y_>-99,[((8,18.6),(20,13.6),(32,16.6),(44,13.6),(56,18.6))],t,1.4)
def h_pir(s): tric(s,hx('a07858 3c2018 5c3424 946048'),GOLD[2]); skull(s,32,10)
def h_cor(s): s.lay(S((46,10),(56,0),(64,-2),(66,8),(58,14),(50,16)),hx('6f639c d8ccee f8f4ff ffffff')); tric(s,hx('8a7448 1c2c5c 2c4890 6c94e0'),GOLD[2]); star5(s,32,10,5,GOLD)
BLK=hx('6a5870 1c1628 2e2440 5c4c78')
CFG.update({
 'swordgod':(0,dict(KM0=hx('5c74a4 d0e0fc fafcff ffffff'),RD=hx('142c84 2c58d8 5c94ff b8dcff'),ST2=hx('2470b8 8ce4ff e8fcff ffffff')),h_god,two(lambda s,k:swordfan(s,hx('a87818 ffd860 fffbe0 ffffff')),lambda s,k:halo2(s,32,28,30,hx('1c4cb0 4c98ff b0e0ff ffffff'),3,14,5),lambda s,k:wing(s,k,hx('8890b8 ccd8f4 f8faff ffffff'),0))),
 'frost':(0,dict(KM0=hx('5c94b8 c8ecfc f4fcff ffffff'),RD=FROST,ST2=hx('3c8cc0 a8ecff f0fcff ffffff')),h_frost,two(lambda s,k:flake(s,32,28,38,FROST),lambda s,k:cape(s,k,hx('5c94b8 c4e8fc f4fcff ffffff'),FROST))),
 'blizzard':(0,dict(KM0=hx('4c80a8 dcf4ff ffffff ffffff'),RD=hx('14406c 2c80b8 6cc8f0 d8f8ff'),ST2=hx('3c8cc0 a8ecff f0fcff ffffff')),h_bliz,two(lambda s,k:crystals(s,FROST),lambda s,k:wing(s,k,hx('4c80a8 a8e0fc e8faff ffffff'),4))),
 'wargod':(0,dict(KM0=hx('a08030 1c1420 38283c 8c7440'),RD=hx('6a1008 d02c1c ff6040 ffc090'),ST2=hx('1c3c9c 50a0ff c0ecff ffffff')),h_asura,two(lambda s,k:swordfan(s,GOLD),lambda s,k:flames(s,hx('1c2c84 2c68e8 6cc0ff e0f8ff')),lambda s,k:halo2(s,32,30,27,GOLD,3,0))),
 'reaper':(0,dict(KM0=hx('5c4c78 14101c 28203c 544474'),RD=hx('2c1c4c 5c3c9c 9c74e0 d8c0ff'),ST2=hx('3c1c78 9c6cf0 dcc8ff ffffff')),h_reaper,two(lambda s,k:scythe(s,hx('4c4468 a8a0d0 e8e4ff ffffff')),lambda s,k:cape(s,k,BLK,hx('2c1c4c 5c3c9c 9c74e0 d8c0ff')))),
 'yama':(0,dict(KM0=hx('8a5a30 30101c 54202c 9c5048'),RD=hx('3c0c4c 7c1c94 c04cd8 f0b0ff'),ST2=hx('5a0a3c e048a0 ffb0dc ffffff')),h_yama,two(lambda s,k:halo2(s,32,30,32,GOLD,4,10,7),lambda s,k:scythe(s,hx('6a1450 d850a8 ffb8e4 ffffff')),lambda s,k:scythe(s,hx('6a1450 d850a8 ffb8e4 ffffff'),-1))),
 'papillon':(0,dict(KM0=hx('7c60a8 dcccf8 faf4ff ffffff'),RD=hx('1c6478 38b4c4 8ceef0 e4ffff'),ST2=hx('287c98 7ce4e8 dcffff ffffff')),h_dance,lambda s,k:bfly(s,k,hx('1c5c90 40a8e8 94e0ff ffffff'),hx('5c2c90 a060e0 d8b0ff ffffff'))),
 'gale':(0,dict(KM0=hx('5c9078 ccf0dc f6fffa ffffff'),RD=hx('1c5c3c 38a868 8ce8a8 e4ffec'),ST2=hx('287c5c 8cf0b8 e8fff0 ffffff')),h_gale,lambda s,k:swirl(s,hx('2c7c5c 74d8a0 c8ffdc ffffff'))),
 'raijin':(0,dict(KM0=hx('6474b8 1c2048 303878 6478d0'),RD=hx('8a5a14 f0a820 ffe050 fffbd0'),ST2=hx('8a6a14 ffe050 fffcd0 ffffff')),h_raijin,two(lambda s,k:drums(s),lambda s,k:bolts(s,hx('8a5a14 ffb820 ffec70 fffce0')))),
 'warp':(1,dict(NAV=hx('2c7074 a0dcd4 ecfffa ffffff'),BLU=hx('8a5a14 f0a820 ffe468 fffbd0')),h_warp,lambda s,k:gear(s,32,29,32,GOLD)),
 'eternal':(1,dict(NAV=hx('8a7448 ecdcb0 fffcf0 ffffff'),BLU=hx('14585c 28b0a0 90fff0 ffffff')),h_eternal,two(lambda s,k:wing(s,k,hx('a08040 f0dca0 fffbe8 ffffff'),6),lambda s,k:bigclock(s))),
 'seer':(1,dict(NAV=hx('6c4cb0 3c2478 5c3ca8 a084f0'),BLU=hx('8c2468 f05ca8 ffb0d8 ffffff')),h_seer,two(lambda s,k:orbs(s,hx('8c2468 f05ca8 ffb0d8 ffffff')),lambda s,k:halo2(s,32,32,28,hx('5c3ca8 a084f0 dcccff ffffff'),2,0))),
 'oracle':(1,dict(NAV=hx('8c4c1c e8a040 ffe09c ffffff'),BLU=hx('5c1c78 b050e0 ecb0ff ffffff')),h_oracle,two(lambda s,k:halo2(s,32,30,33,hx('a8481c ff943c ffd890 ffffff'),2.6,18,7),lambda s,k:hourglass(s))),
 'abyss':(1,dict(NAV=hx('1c7080 0c1824 183440 34687c'),GD=hx('0c4c5c 1ca0a8 5cf0e4 d8fffa'),BLU=hx('4c1c8c 9c4cf0 dca8ff ffffff')),h_abyss,two(lambda s,k:eclipse(s,hx('2c1464 6c34d0 b080ff ecdcff')),lambda s,k:wing(s,k,hx('1c7080 0c1c28 183848 2c6478'),6,1))),
 'necro':(1,dict(NAV=hx('4c8058 142418 244030 4c8060'),GD=hx('5c6c60 b0c8b0 e8fce8 ffffff'),BLU=hx('0c5034 1cb868 7cffa4 e8ffec')),lambda s:skull(s,32,13),lambda s,k:ghosts(s,hx('2c7c5c 8ce8b8 e0fff0 ffffff'),4)),
 'lich':(1,dict(NAV=hx('5c7088 b0c4d0 ecf4f4 ffffff'),GD=hx('0c4c5c 1ca0a8 5cf0e4 d8fffa'),BLU=hx('0c5c6c 20c0c8 90fff8 ffffff')),h_lich,two(lambda s,k:wing(s,k,hx('5c6c80 b8c8d0 f4faf8 ffffff'),6,1),lambda s,k:ghosts(s,hx('1c6c80 70e0e8 dcffff ffffff'),6))),
 'moon':(1,dict(NAV=hx('5c70a8 a8bce4 e8f0ff ffffff'),GD=hx('5c74a4 b4ccf0 f0f8ff ffffff'),BLU=hx('8a7a2c e8d050 fff6b0 ffffff')),h_moon,lambda s,k:moonfull(s,hx('8c8450 e4dca0 fffad8 ffffff'))),
 'eclipse':(1,dict(NAV=hx('a04830 24101c 441c28 984038'),BLU=hx('7a2010 e8602c ffc05c fff4c0')),h_ecl,lambda s,k:eclipse(s,hx('7a2010 f0682c ffc458 fff8c8'))),
 'midas':(2,dict(SU=hx('a08040 f0dca0 fffbe8 ffffff'),RD=hx('8a5a14 dc9c2c ffdc62 fff8d0'),ST=hx('8a7448 e4d8bc fffaf0 ffffff')),h_midas,two(lambda s,k:coinring(s),lambda s,k:wing(s,k,hx('8a5a14 dc9c2c ffdc62 fff8d0'),4))),
 'gambler':(2,dict(SU=hx('7c7098 1c1628 382c50 7c6ca4'),RD=hx('6a1230 c02846 f04c62 ff9a9a')),h_gamb,lambda s,k:cardfan(s)),
 'dream':(2,dict(SU=hx('8c60b8 d4b0f4 f8ecff ffffff'),RD=hx('a84488 f088cc ffc8ec ffffff'),ST=hx('8c70b0 dcc8f4 fcf4ff ffffff')),h_dream,two(lambda s,k:bfly(s,k,hx('8c60b8 d8a8f8 f8e0ff ffffff'),hx('5078c0 a0c8ff e4f4ff ffffff')),lambda s,k:clouds(s,hx('a088c8 e4d4f8 fff8ff ffffff')))),
 'jester':(2,dict(SU=hx('1c2c74 3c60d8 7ca4ff d0e0ff'),RD=hx('6a1230 d83050 ff6c7c ffb0b0')),h_jest,two(lambda s,k:ribbon(s,k,hx('6a1230 d83050 ff6c7c ffb0b0')),lambda s,k:cape(s,k,GOLD,hx('1c2c74 3c60d8 7ca4ff d0e0ff')))),
 'grand':(2,dict(SU=hx('8a7448 1c2c5c 2c4890 6c94e0'),RD=hx('8a5a14 dc9c2c ffdc62 fff8d0')),h_grand,two(lambda s,k:cardring(s),lambda s,k:halo2(s,32,32,27,GOLD,2.6,10,6),lambda s,k:cape(s,k,hx('3c5cb0 142050 203078 5078d0'),GOLD,5))),
 'shade':(2,dict(SU=hx('2c8c90 102428 1c4448 44a8a8'),WH=hx('4c8c90 142c30 24484c 5ca8a8'),RD=hx('145c60 28c8b8 8cfff0 ffffff')),h_shade,two(lambda s,k:crescentm(s,32,30,36,hx('2c7c80 90dcd4 e4fffa ffffff')),lambda s,k:cape(s,k,hx('2c8c90 0c1c20 183438 34787c'),hx('145c60 28c8b8 8cfff0 ffffff'),4))),
 'nightlord':(2,dict(SU=hx('9c4048 24101c 48202c a04850'),WH=hx('8070a8 2a2244 463c6c 8c80bc'),RD=hx('6a1230 d83050 ff6c7c ffb0b0')),h_fox,lambda s,k:tails(s,hx('8c4820 f09c48 ffd49c fff4e0'),(255,252,244))),
 'pirate':(2,dict(SU=hx('6a2418 a84428 e07848 ffc090'),RD=hx('4a2410 8c4c20 c87c3c f0b878'),ST=hx('5c4020 c8a878 fff0d8 ffffff')),h_pir,two(lambda s,k:swordfan(s,hx('5a5468 a8a4c0 e4e0f4 ffffff')),lambda s,k:cape(s,k,hx('5a0a20 a01830 dc3448 ff8c8c'),GOLD,2))),
 'corsair':(2,dict(SU=hx('8a7448 1c2c5c 2c4890 6c94e0'),RD=hx('8a5a14 dc9c2c ffdc62 fff8d0'),ST=hx('8a7448 e4d8bc fffaf0 ffffff')),h_cor,two(lambda s,k:shipwheel(s),lambda s,k:cape(s,k,hx('5c74a4 142050 24407c 6c94e0'),GOLD,5))),
})
LATE=tuple(j for j in CFG if j not in('sword','oni','dance','chrono','curse','star','high','magic','thief'))
TOP={'warp':lambda s,x,y:clock(s,x,y,4.6),'eternal':lambda s,x,y:clock(s,x,y,5.4),'seer':lambda s,x,y:s.lay(O(x,y,5,5),hx('8c2468 f05ca8 ffb0d8 ffffff')),'oracle':lambda s,x,y:halo2(s,x,y,4.6,GOLD,4.6,8,3),'abyss':lambda s,x,y:crescentm(s,x,y,6,hx('4c1c8c 9c4cf0 dca8ff ffffff')),'necro':lambda s,x,y:skull(s,x,y),'lich':lambda s,x,y:(skull(s,x,y),crys(s,x,y-4,6,hx('0c5c6c 20c0c8 90fff8 ffffff'),2)),'moon':lambda s,x,y:crescentm(s,x,y,6,hx('5c74a4 b4ccf0 f0f8ff ffffff')),'eclipse':lambda s,x,y:(halo2(s,x,y,5,hx('7a2010 e8602c ffc05c fff4c0'),2,8,3),s.f(O(x,y,3,3),(20,10,28)))}
# ── 3차부터 바뀌는 머리 ──
def wind(p,w): return [(x+w*max(0,(y-24)/44)**1.25,y-abs(w)*.2*max(0,(y-30)/40)) for x,y in p]
def strand(s,p,w,lo=(),hi=(),mir=True,c=None):
    c=c or HB; mm=lambda q:[(64-x,y) for x,y in q]; m=S(*wind(p,w)); m=m|S(*wind(mm(p),w)) if mir else m; s.lay(m,c)
    for l in lo:
        lines(s,m,[tuple(wind(l,w))],c[1],1.1); mir and lines(s,m,[tuple(wind(mm(l),w))],c[1],1.1)
    for l in hi:
        lines(s,m,[tuple(wind(l,w))],c[3],1.4); mir and lines(s,m,[tuple(wind(mm(l),w))],c[3],1.4)
    return m
def core(s,w=0,b=50): m=S((32,14),(45,16),(52,25),(53,38),(49,b),(32,b+2),(15,b),(11,38),(12,25),(19,16)); s.lay(m,HB); s.f(m&B_(17,38,46,56),HB[1])
def h_long(s,w): m=strand(s,[(33,14),(19,16),(12,25),(10.4,40),(9,54),(7,68),(12,72),(18,69),(24,71),(33,66)],w,[((13,42),(12.4,56),(11.4,69)),((17.4,48),(17,60),(16.6,68))],[((10.8,46),(10,58)),((15,52),(14.4,64))]); s.f(m&B_(18,42,45,62),HB[1])
def h_wave(s,w): m=strand(s,[(33,14),(19,16),(12,25),(7,35),(4,44),(8,51),(2.4,58),(7,65),(4,71),(13,73),(19,69),(25,71),(33,60)],w,[((12,40),(9,46),(13,52),(8,59),(12,67)),((17,50),(14.6,57),(18,65))],[((8,42),(7,46)),((11,52),(6.6,57)),((12,62),(10,67)),((17.6,57),(16.6,63))]); s.f(m&B_(18,42,45,64),HB[1])
def h_twin(s,w):   # 높은 양갈래
    core(s); strand(s,[(16,20),(8,17),(1,24),(-1,36),(2,46),(-1,56),(3,66),(9,61),(12,50),(10,38),(14,28)],w,[((9,24),(5,36),(7,48),(4,60)),],[((4,26),(2.4,36)),((7,44),(5,53))])
    for q in(14,50): s.lay(O(q,21,2.6,2.6),RD)
def h_low(s,w):    # 낮은 양갈래
    core(s); strand(s,[(15,44),(8,45),(3,52),(5,60),(1,68),(8,73),(15,69),(18,60),(19,50)],w,[((12,50),(9,57),(11,63),(7,70))],[((7,51),(6.6,57)),((8,63),(6,68))])
    for q in(14.6,49.4): s.lay(O(q+w*.3,45.6,2.6,2),RD)
def h_braid(s,w):  # 길게 땋은 머리
    core(s)
    for sg in(0,1):
        for i in range(6):
            x,y=wind([(13-i*.9+(i%2)*1.6,46+i*5)],w)[0]; x0=x
            if sg: x=wind([(51+i*.9-(i%2)*1.6,46+i*5)],w)[0][0]
            r=4.4-i*.3; m=O(x,y,r,r*.86); s.lay(m,HB); s.f(T(1,(x-r*.6,y-r*.5),(x,y+r*.4),(x+r*.6,y-r*.5))&m,HB[1]); s.px(HB[3],(int(x-1),int(y-2)))
        s.lay(O(x,y+4,2.2,1.8),GD)
def h_drill(s,w):  # 롤빵 머리
    core(s)
    for sg in(1,-1):
        for i in range(6):
            y=30+i*7; x=9-i*.4; q=wind([(x,y)],w)[0] if sg==1 else wind([(64-x,y)],w)[0]; r=7.6-i*.9; m=O(q[0],q[1],r,4.6); s.lay(m,HB); s.f(m&(Y_>q[1]+OY+1),HB[1]); s.f(T(1.2,(q[0]-r*.6,q[1]-1.6),(q[0]+r*.2,q[1]-2.4))&m,HB[3])
def h_bob(s,w): m=strand(s,[(33,14),(19,16),(12,25),(9.6,36),(6,46),(4,52),(11,54),(20,53),(33,53)],w*.4,[((12,38),(10,46),(9,52)),((16,44),(15.4,52))],[((9.6,42),(8,48))]); s.f(m&B_(17,38,46,56),HB[1])
def h_wild(s,w):   # 갈기처럼 뻗친 긴 머리
    m=strand(s,[(33,12),(19,14),(10,18),(12,24),(3,27),(8,33),(-1,39),(6,44),(-2,53),(6,55),(0,66),(10,64),(10,72),(19,66),(24,71),(33,60)],w,[((12,32),(8,42)),((13,44),(7,54)),((16,50),(11,62))],[((9,29),(6,32)),((7,40),(3,44)),((9,50),(4,56))]); s.f(m&B_(18,42,45,62),HB[1])
def h_wolf(s,w):   # 짧게 뻗친 울프컷
    m=strand(s,[(33,12),(20,13),(11,17),(12,22),(5,26),(10,31),(4,38),(9,41),(4,49),(12,49),(10,58),(18,54),(20,63),(25,56),(33,55)],w*.6,[((12,30),(9,38)),((14,42),(11,49)),((19,50),(18,57))],[((10,26),(8,29)),((8,36),(6.6,40))]); s.f(m&B_(17,38,46,55),HB[1])
def h_pony(s,w):   # 더 길고 곧은 포니테일
    strand(s,[(42,12),(48,4),(57,5),(62,14),(63,28),(60,44),(63,58),(58,73),(52,66),(53,50),(52,34),(50,22),(45,19)],w,[((50,9),(57,18),(57,36),(57,52),(57,66))],[((54,8),(59.6,18),(60,30)),((55,40),(56,52))],mir=False); core(s); s.lay(O(44.6,14.6,3,3),RD)
def h_side(s,w):   # 한쪽으로 묶어 내린 머리
    core(s); strand(s,[(46,42),(54,42),(61,49),(60,58),(63,66),(57,74),(50,71),(48,62),(45,54)],w,[((52,47),(55,56),(54,64),(56,71))],[((56,48),(58,54)),((58,61),(59,67))],mir=False); s.lay(O(49.4+w*.3,43.6,3,2.2),RD)
def h_bun(s,w):    # 경단 머리와 가는 양갈래
    strand(s,[(14,18),(6,22),(3,34),(5,48),(1,60),(4,73),(9,64),(10,50),(9,36),(14,26)],w,[((9,26),(6.6,40),(7,56))],[((6,28),(5,38))]); core(s)
    for q in(13,51): s.lay(O(q,14,6.4,6),HB); s.f(T(1,(q-3,13),(q,16),(q+3.4,13)),HB[1]); s.f(T(1.2,(q-3,10.6),(q-.4,9.8)),HB[3])
def h_split(s,w):  # 조커: 좌우 색이 다른 양갈래
    core(s); a=hx('6a1230 d83050 ff6c7c ffc0c0'); b=hx('1c2c74 3c60d8 7ca4ff d8e4ff'); p=[(16,22),(7,20),(1,28),(3,38),(-1,48),(7,58),(12,50),(11,40),(14,30)]
    strand(s,p,w,[((9,26),(6,38),(6,50))],[((5,28),(4,35))],mir=False,c=a); strand(s,[(64-x,y) for x,y in p],w,[((55,26),(58,38),(58,50))],[((59,28),(60,35))],mir=False,c=b)
    for q in(14,50): s.lay(O(q,23,2.6,2.6),GD)
V=hx; LOCK={
 'saint':(h_long,2,'9c6c28 e4b45c ffe49c fffbe0'),'swordgod':(h_long,2,'7c84b4 c8d0f4 f0f4ff ffffff'),
 'frost':(h_side,1,'3c78a8 7cc0e8 bce8ff f4fcff'),'blizzard':(h_wave,3,'6c98bc b8dcf0 ecf8ff ffffff'),
 'asura':(h_wild,1,'6a1420 c03038 f05c4c ffb490'),'wargod':(h_wild,4,'8a3c10 e87c1c ffb440 fff0a0'),
 'reaper':(h_bob,2,'5c5480 a49cd0 dcd4f8 ffffff'),'yama':(h_long,2,'7c5c9c 2c1840 4c2c6c a878d0'),
 'papillon':(h_twin,1,'8c3c90 d880d8 f8b8f4 fff0ff'),'bloom':(h_bun,3,'b44c80 f490bc ffc4dc fff4fa'),
 'gale':(h_pony,4,'2c7850 60c88c a8f0b8 f0fff0'),'raijin':(h_wolf,1,'9c6c14 f0b828 ffe468 fffcd8'),
 'warp':(h_braid,1,'1c6468 48b8b4 94ecdc ecfffa'),'eternal':(h_braid,3,'a08444 e8cc8c fff0c4 ffffff'),
 'seer':(h_bob,4,'8c2c70 dc60a8 ff9cd0 ffe8f6'),'oracle':(h_wave,3,'a04c18 f09438 ffc874 fff4d0'),
 'night':(h_long,2,'7c60ac 281838 44305c 8c6cc0'),'abyss':(h_wild,3,'2c7080 0c2430 184450 4c98a4'),
 'necro':(h_low,1,'2c5c3c 6ca070 a8d49c f0ffe8'),'lich':(h_long,3,'6c8494 bcd0d8 f0f8f8 ffffff'),
 'sage':(h_wave,4,'5c74b0 a0bcec d4e8ff ffffff'),'cosmos':(h_wave,3,'5450c0 2c2478 4c40ac 9c98ff'),
 'moon':(h_side,2,'7480b0 b8c4ec ecf0ff ffffff'),'eclipse':(h_wild,1,'7c1c20 c43830 f8704c ffd090'),
 'empress':(h_drill,1,'9c6c20 e8b444 ffe07c fffbd8'),'midas':(h_drill,3,'b08c50 f0d898 fff6d4 ffffff'),
 'gambler':(h_bob,4,'6a1430 b02c4c e85c70 ffb8b8'),'fate':(h_wave,3,'2c8478 70d4bc b8f8e0 f8fffc'),
 'phantom':(h_side,3,'70789c b4bcdc e8ecfc ffffff'),'dream':(h_twin,4,'9c5cac e49ce4 ffd0f4 fff8ff'),
 'jester':(h_split,1,'6c60a0 241c44 3c3068 7c70b8'),'grand':(h_long,2,'5c78c0 1c2c60 304890 7c9ce8'),
 'shade':(h_wolf,4,'3c8c90 143438 205458 58b4b4'),'nightlord':(h_long,3,'a85820 f09c50 ffcc90 fff4dc'),
 'pirate':(h_wave,1,'6a2c14 b8582c e88c50 ffd0a0'),'corsair':(h_pony,4,'24488c 4c80d8 90b8ff ecf4ff'),
}
def style(j):
    global STY,COL
    if j in LOCK: b,f,c=LOCK[j]; STY=(b,{1:f1,2:f2,3:f3,4:f4}[f]); COL=c; HAIR[9]=(lambda s:b(s,0),STY[1])
    else: STY=COL=None
def setup(j):
    style(j)
    global NOW,katana,staff,sakura,hat; globals().update(BASE); katana,staff,sakura,hat=kat0,stf0,sak0,hat0; ACC['sakura']=sak0
    if not j: return
    who,pal,head_,_=CFG[j]; globals().update(pal)
    if who==0: sakura=head_; ACC['sakura']=head_
    if who==1:
        def hat(s,c): hat0(s,c); head_(s)
    if j in('dance','papillon','bloom','gale'): katana=k_dance
    if j=='chrono': staff=st_wrap(lambda s,x,y:clock(s,x,y,4.4))
    if j=='curse': staff=st_wrap(lambda s,x,y:skull(s,x,y))
    if j=='sage': staff=st_wrap(lambda s,x,y:star5(s,x,y,6,ICE))
    if j=='night': staff=st_wrap(lambda s,x,y:crescentm(s,x,y,6,GOLD))
    if j=='cosmos': staff=st_wrap(lambda s,x,y:(s.lay(O(x,y,4.6,4.6),hx('3c2c7c 7c5ce0 c0a8ff ffffff')),s.lay(T(1.6,(x-7,y+2.4),(x,y),(x+7,y-2.4)),GOLD)))
    if j in TOP: staff=st_wrap(TOP[j])
    if j=='star': staff=st_wrap(lambda s,x,y:star5(s,x,y,7,GOLD))
def merge(top,j,k):
    if not j: return top
    global SC
    u=Fig(); at(); SC=.8 if k is None and j in LATE else 1; CFG[j][3](u,k); SC=1; m=top[...,3]>0; u.a[m]=top[m]; return u.a
def idle(who,j,e,m):
    global NOW; NOW=(j,None); setup(j); at()
    if who==0:
        a=samurai(None if STY else 'high',(lambda s:STY[0](s,0)) if STY else bob,STY[1] if STY else f1,RD,RD,'7a1c4c d84888 ff9cc4 ffe2f0','a84470 e47ca8 ffb0cc ffe2ec',e=e,m=m,acc='sakura',arm=j in('sword','oni','asura','saint','swordgod','wargod','frost','blizzard','reaper','yama','raijin'),km=KM0)
    elif who==1:
        s=Fig; a=witch((lambda s:STY[0](s,0)) if STY else b1,STY[1] if STY else f1,NAV,'341a70 6a3cc8 b090ff e8dcff','4a2c88 7a50c4 a880ee dcc4ff',BLU,e=e,m=m)
        if j:
            t=Fig(); t.a=a; CFG[j][2](t)
            {'sage':lambda:star5(t,54.4,32,6,ICE),'night':lambda:crescentm(t,54,32,6,GOLD),**{q:(lambda q=q:TOP[q](t,54.4,32.6)) for q in TOP},'cosmos':lambda:(t.lay(O(54.4,33,4.6,4.6),hx('3c2c7c 7c5ce0 c0a8ff ffffff')),t.lay(T(1.6,(47,35.6),(54.4,33.4),(61,30.6)),GOLD)),'chrono':lambda:clock(t,54.6,33,4.4),'curse':lambda:skull(t,54,33),'star':lambda:star5(t,54.4,33,7,GOLD)}[j]()
    else:
        setc('57508c 1d1934 332d54 8d88cf','124652 228e84 78e8c4 ceffe8'); a=bunny3(e,m,9 if STY else 1)
        if j: t=Fig(); t.a=a; CFG[j][2](t)
    return merge(a,j,None)[20:96,24:88]
def pose(who,j,k):
    global NOW; NOW=(j,k); setup(j); a=(sam,wit,bun)[who](k)
    if j and who==2: t=Fig(); t.a=a; at(*((-4,3),(7,4),(-3,0),(0,1),(0,0))[k]); CFG[j][2](t); at()
    return merge(a,j,k)
LOOKS=[(0,None),(1,None),(2,None)]+[(v[0],j) for j,v in CFG.items()]
FACE=(((4,1),(5,4),(7,1)),((4,1),(5,4),(6,3)),((4,1),(5,4),(6,6)))
if __name__=='__main__':
    H1=Image.new('RGBA',(64*len(LOOKS),228)); P1=Image.new('RGBA',(560,96*len(LOOKS)))
    for i,(w,j) in enumerate(LOOKS):
        for r,(e,m) in enumerate(FACE[w]): H1.paste(Image.fromarray(idle(w,j,e,m)),(i*64,r*76))
        for k in range(5): P1.paste(Image.fromarray(pose(w,j,k)),(k*112,i*96))
    H1.save(sys.argv[1]); P1.save(sys.argv[2])
