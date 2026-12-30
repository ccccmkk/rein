# 무기 그림: python3 tools/heroes/weapons.py img
# heroes_u.png, poses_u.png: 무기를 내려놓은 모습. weapons.png: 무기만 따로 (무기 15개 x 모습 4단계, 한 줄에 동작 5개와 서 있는 모습), wicon.png: 48x48 그림
import os,sys
_D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,_D); OUT=sys.argv[1]
_t=open(os.path.join(_D,'jobs.py')).read().rsplit("if __name__=='__main__':",1)[0]
a="            {'sage':lambda"; assert a in _t; _t=_t.replace(a,"            0 if UN else {'sage':lambda")
assert "exec(_s); _setc=setc" in _t; _t=_t.replace("exec(_s); _setc=setc","exec(UNARM(_s)); _setc=setc")
def UNARM(s):   # 칼집을 뺀다
    for a,b in(("        s.lay(T(3,(40,60),(20,64),(2,70)),BK)","        hakama(s,(20,68)"),("        s.lay(T(3,(26,60),(10,66),(-6,73)),BK)","hakama(s,(25,73)")):
        i=s.index(a); j=s.index(b,i); s=s[:i]+"        "+s[j:].lstrip()
    return s
UN=1; __file__=os.path.join(_D,'jobs.py'); exec(_t)
# 서 있는 로제와 루나, 민트의 손에서 무기를 뺀다
_s=open(os.path.join(_D,'team.py')).read(); f=_s[_s.index('def samurai('):_s.index('def witch(')]; i=f.index("    s.lay(P((3.4,24)"); j=f.index("    # 버선"); exec(f[:i]+f[j:])
f=_s[_s.index('def witch('):_s.index('def moon(')]; i=f.index("    s.f(T(1.8,(54.6,38)"); j=f.index("    l=S((26.4,52)"); exec(f[:i]+f[j:])
i=body.index("    for p in([(48,42)"); j=body.index("\n",body.index("s.px(BK[0],(50,44)",i)); exec(body[:i]+body[j+1:])
CAP=[]
def cap_k(s,x,y,a,L=36): CAP.append(('k',x,y,a,L,OX,OY))
def cap_s(s,x,y,a,glow=0): CAP.append(('s',x,y,a,glow,OX,OY))
def fan(s,x,y,a,n=3): CAP.append(('f',x,y,a,n,OX,OY))
kat0=cap_k; stf0=cap_s; _setup=setup
def setup(j):
    global staff,katana; _setup(j); staff=cap_s; katana=cap_k
BASE['katana']=cap_k; BASE['staff']=cap_s
# ── 무기
GLD=hx('7a4a10 dc9c2c ffdc62 fff4b8'); WD=hx('3a1c1a 6a3828 a8683c d8a068'); STL=hx('5a6488 aab8d8 e8f0ff ffffff'); DRK=hx('14101f 342c50 5c5080 9c90c8'); WHT=(255,255,255)
def glow(s,m,c,r=2):
    g=np.zeros_like(m)
    for dx in range(-r,r+1):
        for dy in range(-r,r+1):
            if abs(dx)+abs(dy)<=r+1: g|=sh(m,dx,dy)
    s.f(g&(s.a[...,3]==0)&((X_+Y_)%2==0),c)
def spk(s,x,y,c,big=0):
    if big: s.px(c,(x-2,y),(x+2,y),(x,y-2),(x,y+2))
    s.px(c,(x-1,y),(x+1,y),(x,y-1),(x,y+1)); s.px(WHT,(x,y))
def frame(x,y,a): return lambda *p:[(q[0],q[1]) for q in rot(x,y,a,p)]
def grip(s,F,c,l=8): s.lay(P(*F((-l,-1.3),(2,-1.3),(2,1.3),(-l,1.3))),c)
# 색: 무기마다 단계별 [칼날 4색, 빛]
def C(*h): return [(hx(q),hx(e)[0]) for q,e in zip(h[::2],h[1::2])]
PAL_={
 'sakura':C('8a5a78 f0b8d0 fff0f6 ffffff','ffb0d0','a84070 ff90bc ffd8e8 ffffff','ff8cc0','b02860 ff5c9c ffb8d8 ffffff','ff5ca0','8c1c5c ff3c8c ff9cd0 fff0fa','ffd0ec'),
 'twin':C('3c5c78 90c0dc e0f4ff ffffff','a0e0ff','1c6890 4cc8ec c0f4ff ffffff','6ce8ff','14508c 2c9cf0 90e0ff ffffff','3cc0ff','2c2c94 5c6cff b0c8ff ffffff','a0b8ff'),
 'scythe':C('3c3450 8c84a8 d0c8e8 ffffff','b0a0d8','4c1c50 b04cb0 f0b0f0 ffffff','e080f0','5c0c2c d42450 ff8c9c ffe0e0','ff4c6c','1c0c3c 7c2cd4 d08cff fff0ff','c060ff'),
 'odachi':C('4c5878 a0b0d0 e8f0ff ffffff','d0e0ff','7c3c14 f08c2c ffd880 fffbe0','ffb84c','8c1c0c ff5a20 ffb850 fff4d0','ff8c30','5c0c14 e01c2c ff7c50 fff0c0','ff5030'),
 'dragon':C('145040 2ca078 90ecc0 e8fff4','60e0a8','0c5c50 14c49c 8cffdc ffffff','30ffc0','7c4c08 f0b020 fff080 ffffff','ffe050','7c1408 ff5010 ffd040 ffffff','ffa020'),
 'starrod':C('8a5a14 f0b838 fff08c ffffff','ffe070','9c5c08 ffc82c fff4a0 ffffff','ffe860','a84c14 ff9c2c ffe89c ffffff','ffc050','5c3ca8 b48cff fff0a0 ffffff','fff0a0'),
 'orb':C('1c4a90 3c8ce0 90dcff ffffff','80d0ff','1c5cac 3cb0ff b8f0ff ffffff','70e0ff','4c2ca0 8c6cff d0c8ff ffffff','b0a0ff','a02c80 ff70d0 ffd0f4 ffffff','ffa0e8'),
 'tome':C('4c1c28 98343c e07070 ffd0c0','ff9080','1c3c74 3470c8 88c0ff ffffff','70b0ff','4c1c7c 8c3cdc d49cff ffffff','c080ff','0c4c4c 14a098 78fff0 ffffff','60fff0'),
 'moonmir':C('4c5478 98a4cc e8ecff ffffff','c8d4ff','3c5cac 88b0ff e0f0ff ffffff','a0c8ff','6c3cac b884ff f4e0ff ffffff','d8a8ff','a8882c f4d868 fffce0 ffffff','fff4a0'),
 'nova':C('9c4c14 f0983c ffe090 ffffff','ffc060','b43c14 ff7830 ffd880 ffffff','ff9c40','ac1c50 ff4c8c ffc0c8 ffffff','ff70a0','3c1c9c 7c50ff f0c8ff ffffff','c090ff'),
 'trump':C('6c7090 c4cce0 ffffff ffffff','e0e8ff','1c5c9c 58b4ff ffffff ffffff','80c8ff','a01c34 f04c64 ffffff ffffff','ff7c8c','8a5a14 ffcc40 ffffff ffffff','ffe070'),
 'bones':C('6c5c48 ccb898 fff4dc ffffff','fff0c0','2c6c4c 58c08c dcffe8 ffffff','80ffb0','8c1c2c e84858 ffd8d8 ffffff','ff8080','2c1c5c 7c58dc e4d4ff ffffff','b898ff'),
 'piggy':C('9c4460 f090ac ffd0dc ffffff','ffb0c8','9c3c70 ff80b8 ffd0ec ffffff','ff90d0','8a5a14 f0b030 fff098 ffffff','ffe060','b07808 ffd020 fffbc0 ffffff','fff480'),
 'mallet':C('4a2418 8c4c30 d08c58 f8d0a0','e0a870','7c2430 d8485c ff98a0 ffe8e8','ff8090','2c3c8c 5878e8 b0c8ff ffffff','90b0ff','8a5a14 ffbc2c fff08c ffffff','ffe860'),
 'roulette':C('6a1428 c02c44 ff7c88 ffe0e0','ffc060','6a1428 d83048 ff8c90 ffffff','ffd060','8a5a14 f0a820 ffe880 ffffff','fff080','5c1c8c b04cf0 ffd0ff ffffff','ffe070')}
def blade(s,F,L,w,c,t,curve=0):
    b=P(*F((2,-1.4-w),(L*.5,-1.8-w-curve),(L-6,-2.6-w-curve),(L,-.6-curve*.5),(L-4,1.2+w-curve*.4),(2,1.4+w))); s.lay(b,c); s.f(P(*F((4,-.5),(L*.5,-.9-curve*.7),(L-6,-1-curve*.7),(L-6,.2-curve*.7),(4,.5))),WHT); return b
def guard(s,F,c,h=4): s.lay(P(*F((.8,-h),(3.4,-h),(3.4,h),(.8,h))),c)
def dots(s,F,L,n,c,h=9):
    for i in range(n): x,y=F((8+i*(L-8)/max(1,n-1),(-h if i%2 else h-1)))[0]; spk(s,int(x),int(y),c,i%3==0)
def heart(s,x,y,c): s.art(int(x)-2,int(y)-2,[".R.R.","RRRRR","RRRRR",".RRR.","..R.."],dict(R=c))
def d_sakura(s,x,y,a,t,k):
    c,e=PAL_['sakura'][t]; F=frame(x,y,a); L=34+t*4; b=blade(s,F,L,[0,.4,.9,1.4][t],c,t,1); guard(s,F,GLD,3.6+t*.6); grip(s,F,RD)
    q=F((2,0))[0]
    for i in range(5): u=i*1.2566+a; s.lay(O(q[0]+np.cos(u)*(2.6+t*.5),q[1]+np.sin(u)*(2.6+t*.5),1.9+t*.3,1.9+t*.3),PAL_['sakura'][min(3,t+1)][0],line=t>1)
    s.f(O(*q,1.2,1.2),GLD[2]); glow(s,b,e) if t else 0; dots(s,F,L,[0,3,5,7][t],e)
def d_twin(s,x,y,a,t,k):
    c,e=PAL_['twin'][t]; L=20+t*3
    for da,o in((0,(0,0)),(-.55 if k!=5 else .5,(-3,-3))):
        F=frame(x+o[0],y+o[1],a+da); b=blade(s,F,L,.5+t*.4,c,t,2+t*.6); guard(s,F,GLD if t>1 else STL,3); grip(s,F,NAV,6); glow(s,b,e) if t else 0; dots(s,F,L,[0,2,3,4][t],e,7)
def d_scythe(s,x,y,a,t,k):
    c,e=PAL_['scythe'][t]; F=frame(x,y,a); L=30+t*2; s.lay(P(*F((-14,-1),(L,-1),(L,1),(-14,1))),DRK if t else WD); r=16+t*3
    m=P(*F((L-4,-1),(L+1,-4),(L,-r*.6),(L-6,-r),(L-16,-r-4),(L-9,-r*.62),(L-6,-r*.3)),*F((L-6,-1))); m=S(*F((L-3,1),(L+3,-4),(L+1,-r*.7),(L-7,-r-1),(L-18-t,-r-2),(L-9,-r*.68),(L-5,-r*.34))); s.lay(m,c); s.f(S(*F((L-1,-4),(L-2,-r*.66),(L-9,-r-.4),(L-4,-r*.6),(L-3,-4)))&m,c[3]); glow(s,m,e) if t else 0
    s.lay(O(*F((L-1,0))[0],2.6+t*.3,2.6+t*.3),GLD if t>1 else STL)
    if t>1: s.lay(S(*F((L-2,2),(L+3,4),(L+1,9),(L-5,12),(L-3,7))),c)
    for i in range([0,3,5,7][t]): q=F((L-18+i*4,-r-6+abs(i-3)*2))[0]; spk(s,int(q[0]),int(q[1]),e,i%2)
def d_odachi(s,x,y,a,t,k):
    c,e=PAL_['odachi'][t]; F=frame(x,y,a); L=40+t*3; w=2.2+t*.8
    b=P(*F((3,-2-w),(L-7,-3-w),(L,-1),(L-5,2+w),(3,1.6+w))); 
    if t>1:
        for i in range(3): q=10+i*8; b|=P(*F((q,-2-w),(q+3,-6-w-t),(q+6,-2-w)))
    s.lay(b,c); s.f(P(*F((5,-w*.3),(L-7,-w*.4),(L-7,w*.25),(5,w*.3))),c[3]); s.f(P(*F((5,w*.5),(L-8,w*.6),(L-8,w*.95),(5,w*.9))),c[1]); guard(s,F,GLD if t else STL,5+t); grip(s,F,RD,10); s.lay(O(*F((-10,0))[0],2,2),GLD); glow(s,b,e,2) if t else 0; dots(s,F,L,[0,3,5,7][t],e,10+t)
def d_dragon(s,x,y,a,t,k):
    c,e=PAL_['dragon'][t]; F=frame(x,y,a); L=36+t*4; w=.8+t*.5; pts=[(3,-2-w)]; n=5
    for i in range(n): q=5+i*(L-12)/n; pts+=[(q,-2-w),(q+(L-12)/n*.6,-5-w-t*.6)]
    pts+=[(L-6,-3-w),(L,-1),(L-4,2+w*.6),(3,1.8+w)]; b=P(*F(*pts)); s.lay(b,c); s.f(P(*F((5,-.7),(L-6,-1.2),(L-6,.3),(5,.6))),c[3])
    g=S(*F((0,-5-t),(5,-7-t),(4,-3),(8,-3.4),(5,0),(8,3.4),(4,3),(5,7+t),(0,5+t),(-1,0))); s.lay(g,GLD); s.f(O(*F((2.4,-1.4))[0],1,1),(255,60,40)); s.f(O(*F((2.4,1.6))[0],1,1),(255,60,40)); grip(s,F,DRK,8); glow(s,b,e) if t else 0; dots(s,F,L,[0,3,5,7][t],e,10)
def rod(s,F,c=WD,l=26): s.lay(T(1.9,*F((-16,0),(l,0))),c)
def star5p(x,y,r,q=.46,rt=0): return P(*[(x+np.sin(i*np.pi/5+rt)*(r if i%2==0 else r*q),y-np.cos(i*np.pi/5+rt)*(r if i%2==0 else r*q)) for i in range(10)])
def clampo(q,r): return (min(q[0],W-OX-r-1),max(q[1],r+1-OY))
def around(s,o,r,n,e):
    for i in range(n): u=i*6.283/n+.5; spk(s,int(o[0]+np.cos(u)*r),int(o[1]+np.sin(u)*r*.9),e,i%2)
def d_starrod(s,x,y,a,t,k):
    c,e=PAL_['starrod'][t]; F=frame(x,y,a); rod(s,F,GLD if t>1 else WD); r=7+t*1.6; o=clampo(F((31,0))[0],r); 
    if t>1: s.lay(O(*o,r+2,r+2)&~O(*o,r,r),GLD)
    m=star5p(*o,r); s.lay(m,c); s.f(O(o[0]-1.4,o[1]-1.6,1.4,1.4),WHT); glow(s,m,e) if t else 0
    if t>2:
        for i in(-1,1): s.lay(star5p(o[0]+i*11,o[1]+5,3.4),c)
    around(s,o,r+5,[0,3,5,7][t],e)
def d_orb(s,x,y,a,t,k):
    c,e=PAL_['orb'][t]; F=frame(x,y,a); rod(s,F,STL if t>1 else WD,24); r=5.4+t*1.4; o=clampo(F((25+r,0))[0],r+1)
    s.lay(S(*F((22,-2),(26,-r-1),(29+r,-r-1),(25,-1.4),(25,1.4),(29+r,r+1),(26,r+1),(22,2))),GLD); m=O(*o,r,r); s.lay(m,c); s.f(O(o[0]-r*.35,o[1]-r*.4,r*.34,r*.28),WHT); s.f(O(o[0]+r*.3,o[1]+r*.4,r*.24,r*.2),c[3]); glow(s,m,e) if t else 0
    if t>1: s.f(O(*o,r+4,(r+4)*.36)&~O(*o,r+2.6,(r+2.6)*.24)&~(m&(Y_<o[1])),e)
    around(s,o,r+6,[0,3,5,7][t],e)
def d_tome(s,x,y,a,t,k):
    c,e=PAL_['tome'][t]; o=(x+3,y-10-t); z=7+t*.9; m=P((o[0]-z,o[1]-z*.7),(o[0],o[1]-z*.45),(o[0]+z,o[1]-z*.7),(o[0]+z,o[1]+z*.7),(o[0],o[1]+z),(o[0]-z,o[1]+z*.7)); s.lay(m,c)
    p=P((o[0]-z+1.6,o[1]-z*.8),(o[0],o[1]-z*.45),(o[0],o[1]+z*.75),(o[0]-z+1.6,o[1]+z*.45)); s.lay(p,WH); q=P((o[0]+z-1.6,o[1]-z*.8),(o[0]+.6,o[1]-z*.45),(o[0]+.6,o[1]+z*.75),(o[0]+z-1.6,o[1]+z*.45)); s.lay(q,WH)
    for i in range(3): s.f(B_(int(o[0]-z+3),int(o[1]-3+i*2),int(o[0]-2),int(o[1]-3+i*2)),c[1]); s.f(B_(int(o[0]+2),int(o[1]-3+i*2),int(o[0]+z-4),int(o[1]-3+i*2)),c[1])
    glow(s,m,e) if t else 0
    if t: s.lay(star5p(o[0],o[1]-z-4-t,3+t*.9),PAL_['starrod'][t][0]); around(s,(o[0],o[1]-4),z+7,[0,3,5,7][t],e)
def d_moonmir(s,x,y,a,t,k):
    c,e=PAL_['moonmir'][t]; F=frame(x,y,a); r=7.4+t*1.4; o=clampo(F((18+r,0))[0],r+2); s.lay(T(2,*F((-6,0),(18,0))),GLD if t else STL); s.lay(O(*o,r+2,r+2),GLD if t>1 else STL); m=O(*o,r,r); s.lay(m,hx('1c2858 3c54a8 7c98e8 d0e0ff')); q=m&~O(o[0]+r*.42,o[1]-r*.2,r*.86,r*.86); s.f(q,c[2]); s.f(q&~sh(q,1,1),c[3]); glow(s,O(*o,r+2,r+2),e) if t else 0
    if t>1:
        for i in(-1,1): s.lay(P((o[0]+i*(r+2),o[1]-4),(o[0]+i*(r+8),o[1]-8),(o[0]+i*(r+5),o[1]),(o[0]+i*(r+8),o[1]+6),(o[0]+i*(r+1),o[1]+4)),c)
    around(s,o,r+7,[0,3,5,7][t],e)
def d_nova(s,x,y,a,t,k):
    c,e=PAL_['nova'][t]; F=frame(x,y,a); rod(s,F,GLD,24); r=5+t*1.2; o=clampo(F((29,0))[0],r+7); n=12
    m=P(*[(o[0]+np.sin(i*np.pi/n)*(r+(6+t*1.4 if i%4==0 else 3+t*.5) if i%2==0 else r),o[1]-np.cos(i*np.pi/n)*(r+(6+t*1.4 if i%4==0 else 3+t*.5) if i%2==0 else r)) for i in range(n*2)]); s.lay(m,c); s.lay(O(*o,r-.4,r-.4),hx('fff0c0 ffe890 ffffff ffffff'),line=False); s.f(O(*o,r*.45,r*.45),c[1]); glow(s,m,e) if t else 0
    if t>2: s.f(O(*o,r+12,r+12)&~O(*o,r+10.6,r+10.6),e)
    around(s,o,r+10,[0,3,6,8][t],e)
def d_trump(s,x,y,a,t,k):
    c,e=PAL_['trump'][t]; n=3+t; h=14+t*2
    for i in range(n):
        u=a+(i-(n-1)/2)*(.36-.02*t); F=frame(x,y,u); m=P(*F((-3.8,-h),(4,-h),(4,-2.4),(-3.8,-2.4))); s.lay(m,WH); s.f(m&~sh(m,1,1)|m&~sh(m,-1,-1),c[1]); q=F((0,-h*.62))[0]; col=RD[2] if i%2 else (40,34,70)
        heart(s,q[0],q[1],col) if i%2 else s.f(P((q[0],q[1]-2.6),(q[0]+2.2,q[1]),(q[0],q[1]+2.6),(q[0]-2.2,q[1])),col); glow(s,m,e) if t else 0
    for i in range([0,2,4,6][t]): q=rot(x,y,a+(i-2)*.45,[(0,-h-5)])[0]; spk(s,int(q[0]),int(q[1]),e,i%2)
def cube_(s,x,y,z,c,pip,u=0):
    F=frame(x,y,u); m=P(*F((-z,-z),(z,-z),(z,z),(-z,z))); s.lay(m,c); s.f(m&~sh(m,0,1),c[3]); col=(200,40,60) if len(pip)==1 else c[0]
    for px_,py_ in pip: q=F((px_*z*.52,py_*z*.52))[0]; s.f(O(*q,z*.2+.3,z*.2+.3),col)
def d_bones(s,x,y,a,t,k):
    c,e=PAL_['bones'][t]; z=5+t*1.1; P5=[(-1,-1),(1,-1),(0,0),(-1,1),(1,1)]; o=(x,y-9-t)
    m0=s.a[...,3]>0; cube_(s,o[0]-z*.5,o[1]+1,z,c,P5,-.25); cube_(s,o[0]+z*1.3,o[1]-z*.9,z*.86,c,[(0,0)],.3)
    if t>1: cube_(s,o[0]-z*.7,o[1]-z*1.9,z*.7,c,[(-1,-1),(0,0),(1,1)],.15)
    m=(s.a[...,3]>0)&~m0; glow(s,m,e) if t else 0; around(s,(o[0]+2,o[1]-3),z*2+5,[0,3,5,7][t],e)
def d_piggy(s,x,y,a,t,k):
    c,e=PAL_['piggy'][t]; r=7+t; o=(x,y-r-1); s.lay(P((o[0]-r*.6,o[1]+r*.5),(o[0]-r*.2,o[1]+r*.5),(o[0]-r*.2,o[1]+r+1),(o[0]-r*.6,o[1]+r+1)),c); s.lay(P((o[0]+r*.2,o[1]+r*.5),(o[0]+r*.6,o[1]+r*.5),(o[0]+r*.6,o[1]+r+1),(o[0]+r*.2,o[1]+r+1)),c); m=O(*o,r+1.4,r*.86); s.lay(m,c); s.lay(P((o[0]-r*.7,o[1]-r*.6),(o[0]-r*.9,o[1]-r*1.2),(o[0]-r*.2,o[1]-r*.8)),c); s.lay(O(o[0]-r*.9,o[1]+.6,2.4,2),PAL_['piggy'][min(3,t+1)][0]); s.px(c[0],(int(o[0]-r*.9-1),int(o[1]+.6)),(int(o[0]-r*.9+1),int(o[1]+.6))); s.px((40,20,40),(int(o[0]-r*.45),int(o[1]-2)),(int(o[0]-r*.45),int(o[1]-1))); s.f(B_(int(o[0]),int(o[1]-r*.8),int(o[0]+3),int(o[1]-r*.8)),c[0]); glow(s,m,e) if t else 0
    s.lay(O(o[0]+1.6,o[1]-r-4-t,3+t*.4,3+t*.4),GLD); around(s,(o[0],o[1]-2),r+7,[0,3,5,7][t],e)
def d_mallet(s,x,y,a,t,k):
    c,e=PAL_['mallet'][t]; u=-1.25 if k in(2,4,5) else a-1.57 if k in(0,3) else -.5; F=frame(x,y,u); L=20+t*2; s.lay(T(2.2,*F((-5,0),(L,0))),GLD if t>1 else WD); z=6.4+t*1.2; h=10+t*1.8; m=P(*F((L-z*.6,-h),(L+z*1.2,-h),(L+z*1.2,h),(L-z*.6,h))); s.lay(m,c)
    for q in(-h+1.6,h-1.6): s.f(P(*F((L-z*.6,q-1),(L+z*1.2,q-1),(L+z*1.2,q+1),(L-z*.6,q+1))),GLD[2])
    q=F((L+z*.3,0))[0]; heart(s,q[0],q[1],WHT if t else RD[2]); glow(s,m,e) if t else 0; around(s,q,h+6,[0,3,5,7][t],e)
def d_roulette(s,x,y,a,t,k):
    c,e=PAL_['roulette'][t]; r=8.4+t*1.4; o=(x,y-r+1); 
    if t>1:
        for i in range(8): u=i*np.pi/4; s.lay(O(o[0]+np.cos(u)*(r+2.6),o[1]+np.sin(u)*(r+2.6),1.8,1.8),GLD)
    s.lay(O(*o,r+1.6,r+1.6),GLD); m=O(*o,r,r); an=(np.arctan2(Y_-o[1],X_-o[0])+6.4)%6.2832; w=(an/6.2832*12).astype(int); s.f(m,c[1]); s.f(m&(w%2==0),(36,28,56)); s.f(m&(w==4),(60,190,110)); s.lay(O(*o,r*.42,r*.42),GLD); s.f(O(*o,r*.18,r*.18),WHT); s.f(O(o[0]+r*.62,o[1]-r*.35,1.3,1.3),WHT); glow(s,O(*o,r+2,r+2),e) if t else 0; around(s,o,r+7,[0,3,5,7][t],e)
IDS=['sakura','twin','scythe','odachi','dragon','starrod','orb','tome','moonmir','nova','trump','bones','piggy','mallet','roulette']
HOLD={0:{k:None for k in range(6)}}
def places(who):
    out={}
    for k in range(5):
        CAP.clear(); pose(who,None,k); q=CAP[0] if CAP else None; out[k]=q
    if who==0: q=out[1]; out[1]=(*q[:3],-.62,*q[4:])
    if who==0: out[0]=('k',46,59,.18,34,25,25); out[4]=('k',24,61,2.55,34,24,20)
    if who==0: out[5]=('k',11.6,54.4,np.arctan2(-29,-7.4),30,24,20)
    if who==1: out[5]=('s',54.6,64,-1.57,0,24,20)
    if who==2:
        out[5]=('f',51,52,.12,3,24,20); d=[(-1,3),(2,3),(0,0),(0,0),(0,0)]; out[1]=('f',59,50,.35,3,24+2,20+3); out[2]=('f',53.6,40,.1,3,24,20)
    return out
if __name__=='__main__':
    n=len(LOOKS); H1=Image.new('RGBA',(64*n,228)); P1=Image.new('RGBA',(560,96*n))
    for i,(w,j) in enumerate(LOOKS):
        for r,(e,m) in enumerate(FACE[w]): H1.paste(Image.fromarray(idle(w,j,e,m)),(i*64,r*76))
        for k in range(5): P1.paste(Image.fromarray(pose(w,j,k)),(k*112,i*96))
    H1.save(OUT+'/heroes_u.png',optimize=True); P1.save(OUT+'/poses_u.png',optimize=True); setup(None)
    WI=Image.new('RGBA',(6*112,60*96)); IC=Image.new('RGBA',(15*48,4*48)); PL=[places(w) for w in range(3)]
    for i,d in enumerate(IDS):
        fn=globals()['d_'+d]
        for t in range(4):
            for k in range(6):
                q=PL[i//5][k]; OX,OY=q[5],q[6]; grid(); s=Fig(); s.a[:]=0; fn(s,q[1],q[2],q[3],t,k)
                if k==5: OX,OY=24,20
                if i//5<2: s.lay(O(q[1],q[2],2.1,1.9),SK2)
                elif k in(1,2): s.lay(O(q[1],q[2],2,1.8),SK2)
                WI.paste(Image.fromarray(s.a),(k*112,(i*4+t)*96))
            OX,OY=0,0; grid(); s=Fig(); s.a[:]=0; big=dict(sakura=(8,42,-.8),twin=(12,38,-.7),scythe=(12,42,-.95),odachi=(8,42,-.8),dragon=(8,42,-.8)).get(d); 
            if big: fn(s,big[0]+4,big[1]+6,big[2],t,9)
            elif i//5==1: fn(s,18,40,-1.05,t,9) if d!='tome' else fn(s,25,38,0,t,9)
            elif d=='mallet': fn(s,16,44,0,t,2)
            else: fn(s,26,46 if d in('trump','roulette','piggy') else 42,0,t,9)
            a=Image.fromarray(s.a); bb=a.getbbox(); a=a.crop(bb); z=min(1,48/max(a.size)); a=a if z==1 else a.resize((max(1,int(a.width*z)),max(1,int(a.height*z))),0); IC.paste(a,(i*48+(48-a.width)//2,t*48+(48-a.height)//2))
    WI.save(OUT+'/weapons.png',optimize=True); IC.save(OUT+'/wicon.png',optimize=True)
