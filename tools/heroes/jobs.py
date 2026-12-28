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
    if j=='star': staff=st_wrap(lambda s,x,y:star5(s,x,y,7,GOLD))
def merge(top,j,k):
    if not j: return top
    u=Fig(); at(); CFG[j][3](u,k); m=top[...,3]>0; u.a[m]=top[m]; return u.a
def idle(who,j,e,m):
    global NOW; NOW=(j,None); setup(j); at()
    if who==0:
        a=samurai('high',bob,f1,RD,RD,'7a1c4c d84888 ff9cc4 ffe2f0','a84470 e47ca8 ffb0cc ffe2ec',e=e,m=m,acc='sakura',arm=j in('sword','oni'),km=KM0)
    elif who==1:
        s=Fig; a=witch(b1,f1,NAV,'341a70 6a3cc8 b090ff e8dcff','4a2c88 7a50c4 a880ee dcc4ff',BLU,e=e,m=m)
        if j:
            t=Fig(); t.a=a; CFG[j][2](t)
            {'chrono':lambda:clock(t,54.6,33,4.4),'curse':lambda:skull(t,54,33),'star':lambda:star5(t,54.4,33,7,GOLD)}[j]()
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
