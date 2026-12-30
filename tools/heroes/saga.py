# 이야기 보스 다섯: python3 tools/heroes/saga.py img/mons.png  (앞의 34칸 뒤에 64x64로 붙이고, 전투 화면용 96x80 그림은 img/saga.png로)
import os,sys
_D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,_D); OUT0=sys.argv[1]
_s=open(os.path.join(_D,'weapons.py')).read().rsplit("if __name__=='__main__':",1)[0]; __file__=os.path.join(_D,'weapons.py'); exec(_s); OUT=OUT0
setup(None); at(); STEEL=hx('2c3858 7484a8 c0cce4 ffffff'); INKD=hx('14101f 2a2440 483e68 8478a8'); PAPER=hx('8a7448 e0d0a8 fff8e0 ffffff'); BLD=hx('3c0818 98142c e02c44 ff8c90')
def base(j,e,m,hak,trim,km,hair,iris,back,front,w,acc=lambda s:None):
    setup(None); at(); globals()['KM0']=km; ACC['sakura']=acc
    return samurai(None,lambda s:back(s,0) if w else back(s),front,hak,trim,iris,hair,e=e,m=m,acc='sakura',arm=False,km=km)
def on(a): s=Fig(); s.a=a; return s
def under(a,f):
    u=Fig(); f(u); m=a[...,3]>0; u.a[m]=a[m]; return u
def cutout(a): return Image.fromarray(a).crop((24,30,88,94))
def gate():
    a=base('g',4,1,INKD,STEEL,STEEL,'1c1430 2c2444 4c4070 9484c0','2c3c5c 5470a0 9cbce8 e8f4ff',b1,f1,0)
    def b(u):   # 닫힌 문 모양의 큰 방패와 창
        u.lay(T(2.6,(55,74),(55,14)),WD); u.lay(P((55,8),(60,18),(55,24),(50,18)),STEEL)
        u.lay(S((-8,24),(6,18),(16,24),(18,46),(14,66),(4,75),(-6,66),(-10,44)),STEEL)
        u.f(T(1.4,(4,20),(4,74)),STEEL[0]); u.f(T(1.2,(-6,34),(15,34)),STEEL[1]); u.f(T(1.2,(-6,56),(14,56)),STEEL[1]); u.lay(O(1,46,2.2,2.2),GLD); u.lay(O(8,46,2.2,2.2),GLD)
    s=under(a,b)
    h=S((11.6,30),(12,20),(20,12.6),(32,10.4),(44,12.6),(52,20),(52.4,30),(47,26),(32,24),(17,26)); s.lay(h,STEEL); s.f(T(1.4,(32,11),(32,24)),STEEL[3]); s.f(T(1.2,(16,22),(32,19.6),(48,22)),STEEL[1])
    for x in(13,51): s.lay(P((x-2.4,26),(x+2.4,26),(x+1.8,42),(x-1.8,42)),STEEL)
    s.lay(S((31,12),(34,6),(44,7),(52,13),(46,14),(38,12)),BLD)
    for d in(26,38): s.lay(O(d-6 if d<32 else d+6,54,5,4),STEEL)
    s.lay(P((25,52),(39,52),(38,60),(32,63),(26,60)),STEEL); s.f(T(1.2,(32,53),(32,62)),STEEL[1]); s.lay(O(54.6,58,2.2,2),SK2); return s.a
def rec():
    a=base('r',7,1,INKD,PAPER,hx('241c3c 3c3260 60549c a89ce0'),'5c5870 a8a4bc e0dcec ffffff','3c3448 6c6080 a89cc0 ece4ff',h_long,f2,2)
    def b(u):
        for x,y,r in((2,26,-.4),(-4,46,.3),(3,64,-.2),(62,24,.4),(67,44,-.3),(61,63,.25)):
            m=P(*rot(x,y,r,[(-5,-7),(5,-7),(5,7),(-5,7)])); u.lay(m,PAPER)
            for q in(-3,0,3): u.f(P(*rot(x,y,r,[(-3,q-.5),(3 if q<3 else 0,q-.5),(3 if q<3 else 0,q+.5),(-3,q+.5)])),PAPER[1])
        u.lay(T(1.6,(-1,34),(6,40),(12,38)),BLD); u.lay(T(1.6,(65,34),(58,40),(52,38)),BLD)
    s=under(a,b)
    for x in(24.4,39.6): s.f(O(x,37.4,6.2,6.2)&~O(x,37.4,4.8,4.8),GLD[2])
    s.f(B_(30,37,34,37),GLD[2]); s.lay(P((22,55),(42,55),(43,66),(21,66)),BLD); s.lay(P((23.4,54),(40.6,54),(40.6,57),(23.4,57)),PAPER); s.lay(O(32,61,2.6,2.6),GLD); s.lay(O(21.6,61,2.1,2),SK2); s.lay(O(42.4,61,2.1,2),SK2)
    s.lay(S((44,20),(54,9),(58,11),(52,20),(46,24)),WH); s.f(T(1,(45,22),(56,11)),BLD[2]); return s.a
def me():
    a=idle(0,None,4,1).copy(); full=np.zeros((H,W,4),np.uint8); full[20:96,24:88]=a; s=on(full); m=s.a[...,3]>0; l=s.a[...,:3].mean(2)/255; R=[(14,8,28),(34,18,60),(62,36,104),(104,72,160)]
    for i,c in enumerate(R): s.f(m&(l>=[0,.35,.62,.86][i]),c)
    for x in(23,41): s.f(O(x,37.6,3.4,3.8),(255,60,90)); s.f(O(x,37,1.4,1.8),(255,230,230))
    d_sakura(s,11.6,54.4,np.arctan2(-29,-7.4),2,5); glow(s,m,(150,90,255)); return s.a
def fanr(u,c):
    for i in range(5):
        F=frame(32,52,-1.15+i*.575); m=P(*F((-6,-47),(6,-47),(6,-28),(-6,-28))); u.lay(m,WH); q=F((0,-37))[0]; u.f(P((q[0],q[1]-4),(q[0]+3,q[1]),(q[0],q[1]+4),(q[0]-3,q[1])),c if i%2==0 else (40,30,60))
def tux(e,m,back,hair,iris):
    a=base('d',e,m,INKD,BLD,WH,hair,iris,back,f1,2 if back is h_long else 0); s=on(a)
    s.lay(P((25,52),(30,52),(32,58),(34,52),(39,52),(38.4,61),(25.6,61)),INKD); s.art(28,51,["RR..RR","RRYYRR","RR..RR"],dict(R=BLD[2],Y=GLD[2])); return s
def deal():
    s=tux(7,1,b1,'141020 2a2440 4a4270 8c80bc','5c1020 c02040 ff6c7c ffe0e0'); s=under(s.a,lambda u:fanr(u,BLD[2]))
    f=S((32,25),(43,26),(47.6,33),(46.6,41),(41,47),(32,49.4),(23,47),(17.4,41),(16.4,33),(21,26)); s.lay(f,WH)
    for x in(24.6,39.4): s.f(S((x-4.6,37),(x,33.6),(x+4.6,37),(x,38.2)),(26,16,40))
    s.f(T(1.3,(24,42),(28,45),(32,45.8),(36,45),(40,42)),BLD[2]); s.f(P((23,39.6),(25,39.6),(24,45)),BLD[2]); s.f(P((32,28),(34,31),(32,34),(30,31)),BLD[2])
    s.lay(S((12,24),(20,18),(32,16.4),(44,18),(52,24),(49,26.6),(32,23.6),(15,26.6)),hx('0c4030 1c8458 4cd090 c0ffe0')); s.lay(O(14,57,2.4,2.2),WH); s.lay(O(41,62.4,2.2,2),WH); return s.a
def rein():
    s=tux(4,5,h_long,'8c90b8 d0d0f0 f8f6ff ffffff','6a0818 e02040 ff8090 fff0f0')
    def b(u):
        for i in range(12): v=i/12*6.283; u.lay(T(1.3,(32+np.cos(v)*20,40+np.sin(v)*18),(32+np.cos(v+.12)*50,38+np.sin(v+.12)*44)),BLD)
        u.lay(O(32,34,31,29)&~O(32,34,26.6,24.6),GLD)
        for i in range(8): v=i/8*6.283+.2; q=(32+np.cos(v)*28.8,34+np.sin(v)*26.8); u.lay(O(*q,4.4,4.4),WH); u.f(O(*q,2.2,2.2),BLD[2] if i%2 else (40,30,60))
    s=under(s.a,b); s.lay(P((19,19),(18,10.6),(24,14.6),(27,10.4),(32,14),(35,10.4),(39,15.6),(46,11.4),(45,20),(32,17.4)),GLD); s.px(BLD[2],(32,16),(24,17),(40,17))
    for x,y in((14,57),(41,62.4)): s.lay(T(1.5,(x,y),(x-6 if x<32 else x+12,y+8),(x-14 if x<32 else x+20,y+4)),BLD); s.lay(O(x,y,2.3,2.1),WH)
    return s.a
src=Image.open(OUT).convert('RGBA').crop((0,0,2176,64)); im=Image.new('RGBA',(2176+320,64)); im.paste(src,(0,0)); big=Image.new('RGBA',(480,80))
for i,f in enumerate((gate,rec,me,deal,rein)): a=f(); im.paste(cutout(a),(2176+i*64,0)); big.paste(Image.fromarray(a).crop((8,14,104,94)),(i*96,0))
im.save(OUT,optimize=True)
big.save(os.path.join(os.path.dirname(OUT),'saga.png'),optimize=True)
