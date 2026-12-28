# 2차 직업 9개의 모습. 얼굴과 머리는 그대로, 옷과 무기와 장식만 바꾼다
# python3 tools/heroes/jobs.py img/heroes.png img/poses.png
import os,sys,re
D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D)
_s=open(os.path.join(D,'poses.py')).read().rsplit("if __name__==",1)[0]; exec(_s)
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
    s.lay(O(x,y,r,r)&~O(x,y,r-w,r-w),c)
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
LATE=('saint','asura','sage','night','empress','phantom','bloom','cosmos','fate')
def setup(j):
    global NOW,katana,staff,sakura,hat; globals().update(BASE); katana,staff,sakura,hat=kat0,stf0,sak0,hat0; ACC['sakura']=sak0
    if not j: return
    who,pal,head_,_=CFG[j]; globals().update(pal)
    if who==0: sakura=head_; ACC['sakura']=head_
    if who==1:
        def hat(s,c): hat0(s,c); head_(s)
    if j=='dance': katana=k_dance
    if j=='chrono': staff=st_wrap(lambda s,x,y:clock(s,x,y,4.4))
    if j=='curse': staff=st_wrap(lambda s,x,y:skull(s,x,y))
    if j=='sage': staff=st_wrap(lambda s,x,y:star5(s,x,y,6,ICE))
    if j=='night': staff=st_wrap(lambda s,x,y:crescentm(s,x,y,6,GOLD))
    if j=='cosmos': staff=st_wrap(lambda s,x,y:(s.lay(O(x,y,4.6,4.6),hx('3c2c7c 7c5ce0 c0a8ff ffffff')),s.lay(T(1.6,(x-7,y+2.4),(x,y),(x+7,y-2.4)),GOLD)))
    if j=='star': staff=st_wrap(lambda s,x,y:star5(s,x,y,7,GOLD))
def merge(top,j,k):
    if not j: return top
    global SC
    u=Fig(); at(); SC=.8 if k is None and j in LATE else 1; CFG[j][3](u,k); SC=1; m=top[...,3]>0; u.a[m]=top[m]; return u.a
def idle(who,j,e,m):
    global NOW; NOW=(j,None); setup(j); at()
    if who==0:
        a=samurai('high',bob,f1,RD,RD,'7a1c4c d84888 ff9cc4 ffe2f0','a84470 e47ca8 ffb0cc ffe2ec',e=e,m=m,acc='sakura',arm=j in('sword','oni','asura','saint'),km=KM0)
    elif who==1:
        s=Fig; a=witch(b1,f1,NAV,'341a70 6a3cc8 b090ff e8dcff','4a2c88 7a50c4 a880ee dcc4ff',BLU,e=e,m=m)
        if j:
            t=Fig(); t.a=a; CFG[j][2](t)
            {'sage':lambda:star5(t,54.4,32,6,ICE),'night':lambda:crescentm(t,54,32,6,GOLD),'cosmos':lambda:(t.lay(O(54.4,33,4.6,4.6),hx('3c2c7c 7c5ce0 c0a8ff ffffff')),t.lay(T(1.6,(47,35.6),(54.4,33.4),(61,30.6)),GOLD)),'chrono':lambda:clock(t,54.6,33,4.4),'curse':lambda:skull(t,54,33),'star':lambda:star5(t,54.4,33,7,GOLD)}[j]()
    else:
        setc('57508c 1d1934 332d54 8d88cf','124652 228e84 78e8c4 ceffe8'); a=bunny3(e,m,1)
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
