"""스테이지 배경 여덟 곳을 도트로 그린다. python3 tools/zones.py img/z
s0..s7.png: 208x300, 땅은 y=257부터. 가로로 이어진다. w0..w7.png: 화면 바탕에 까는 64x64 타일"""
import sys,math,random
from PIL import Image,ImageDraw
W,H,G=208,300,257
OUT=sys.argv[1] if len(sys.argv)>1 else 'img/z'
B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]
hx=lambda s:tuple(int(s[i:i+2],16) for i in(1,3,5))
class Art:
    def __init__(s,sd,w=W,h=H): s.w,s.h=w,h; s.im=Image.new('RGB',(w,h)); s.d=ImageDraw.Draw(s.im); s.r=random.Random(sd)
    def px(s,x,y,c):
        if 0<=y<s.h: s.im.putpixel((int(x)%s.w,int(y)),hx(c))
    def box(s,x,y,w,h,c):
        for k in(-s.w,0,s.w): s.d.rectangle([x+k,y,x+k+w-1,y+h-1],fill=c)
    def poly(s,p,c):
        for k in(-s.w,0,s.w): s.d.polygon([(x+k,y) for x,y in p],fill=c)
    def ell(s,x,y,a,b,c):
        for j in range(int(-b),int(b)+1):
            q=a*math.sqrt(max(0,1-(j/(b+.3))**2)); s.box(round(x-q),int(y+j),max(1,round(q*2)),1,c)
    def grad(s,y0,y1,cs): # 색 띠 사이를 점무늬로 잇는다
        n=len(cs)-1
        for y in range(y0,y1):
            t=(y-y0)/(y1-y0)*n; i=min(n-1,int(t)); f=t-i
            for x in range(s.w): s.im.putpixel((x,y),hx(cs[i+1] if f*16>B[y%4][x%4]+.5 else cs[i]))
    def hill(s,y,a,c,top=None,f=(1,2),ph=0,to=G):
        for x in range(s.w):
            v=round(y-sum(a/(i+1)*math.sin(x/s.w*2*math.pi*k+ph*(i+1)) for i,k in enumerate(f)))
            s.d.line([x,v,x,to],fill=c)
            if top: s.px(x,v,top); s.px(x,v+1,top)
    def cloud(s,x,y,z,c,sh):
        for dx,dy,q in[(-9,2,5),(-3,-1,7),(5,0,6),(11,3,4)]: s.ell(x+dx*z,y+dy*z+1,q*z,q*z*.8,sh)
        for dx,dy,q in[(-9,2,5),(-3,-1,7),(5,0,6),(11,3,4)]: s.ell(x+dx*z-1,y+dy*z-1,q*z-1,q*z*.8-1,c)
        s.box(round(x-13*z),round(y+5*z),round(28*z),2,sh)
    def tuft(s,y0,y1,n,cs):
        for _ in range(n): x,y=s.r.randrange(s.w),s.r.randrange(y0,y1); c=s.r.choice(cs); s.px(x,y,c); s.px(x+1,y-1,c); s.px(x-1,y-1,c)
def meadow():
    a=Art(3); a.grad(0,G,['#2c8ce8','#48a8f4','#7cc8fc','#b4e4ff','#e4f8ff']); a.ell(160,196,13,13,'#fff0a0'); a.ell(160,196,10,10,'#fffbe0')
    for x,y,z in[(30,60,1.6),(130,95,1.3),(70,135,1.5),(180,40,1.2),(25,198,1),(98,186,1.25),(190,165,.9)]: a.cloud(x,y,z,'#ffffff','#c4e4f8')
    a.hill(232,8,'#8cd0b8','#a8e4c8',(1,3),.5); a.hill(241,6,'#64bc78','#8cdc8c',(2,3),1.4)
    # 풍차
    X=52; a.poly([(X-7,246),(X-4,218),(X+4,218),(X+7,246)],'#f4ecdc'); a.poly([(X+1,246),(X+1,218),(X+4,218),(X+7,246)],'#d0c0ac'); a.poly([(X-6,219),(X,210),(X+6,219)],'#d84c3c'); a.box(X-2,238,4,8,'#8c5430')
    for q in range(4):
        t=q*math.pi/2+.5
        for r in range(2,15): a.box(round(X+math.cos(t)*r),round(219+math.sin(t)*r),1,1,'#7c5438'); r>4 and [a.box(round(X+math.cos(t)*r+math.cos(t+1.57)*k),round(219+math.sin(t)*r+math.sin(t+1.57)*k),1,1,'#ffffff') for k in(1,2,3)]
    a.hill(249,3,'#48a858','#6cd06c',(3,5),.2)
    for x in(112,136,182): # 둥근 나무
        a.box(x-1,240,3,12,'#7c4c2c'); a.ell(x,234,9,9,'#2c8448'); a.ell(x-1,232,8,7,'#48b058'); a.ell(x-3,229,4,3,'#7cdc74')
    for x in range(0,208,16): a.box(x+4,247,2,9,'#f8f0e0'); a.box(x+6,248,1,8,'#c0a890')
    a.box(0,249,208,1,'#f8f0e0'); a.box(0,253,208,1,'#d8c8b0')
    a.box(0,G,W,H-G,'#58b850'); a.box(0,G,W,2,'#90e070'); a.tuft(G+4,H,90,['#3c9844','#84dc68','#48a848'])
    for _ in range(26): x,y=a.r.randrange(W),a.r.randrange(G+3,H-2); c=a.r.choice(['#ffffff','#ffe05c','#ff8cb4']); [a.px(x+i,y+j,c) for i,j in((1,0),(-1,0),(0,1),(0,-1))]; a.px(x,y,'#ffb020')
    t=Art(31,64,64); t.box(0,0,64,64,'#4ca44c'); [t.box(x*16,y*16,16,16,'#54ac50') for x in range(4) for y in range(4) if(x+y)%2]; t.tuft(1,64,46,['#3c9044','#74cc60'])
    for x,y,c in((10,12,'#ffffff'),(44,30,'#ffe05c'),(20,50,'#ff9cbc')): [t.px(x+i,y+j,c) for i,j in((1,0),(-1,0),(0,1),(0,-1))]; t.px(x,y,'#ffb020')
    return a,t
def neon():
    a=Art(5); a.grad(0,G,['#140c38','#241454','#442070','#802c88','#d84c90']); 
    for _ in range(70): a.px(a.r.randrange(W),a.r.randrange(170),a.r.choice(['#fff','#a890f0'])if 0 else a.r.choice(['#ffffff','#a890f0']))
    a.ell(40,120,16,16,'#ffd8f0'); a.ell(36,116,5,4,'#f0b4dc'); a.ell(46,126,3,3,'#f0b4dc')
    x=0
    while x<W: w=a.r.randrange(12,22); y=a.r.randrange(166,214); w=min(w,W-x); a.box(x,y,w,G-y,'#38206c'); a.box(x,y,w,1,'#5c389c'); [a.px(i,j,'#ff9cd0') for i in range(x+2,x+w-1,3) for j in range(y+4,G-20,4) if a.r.random()<.35]; x+=w
    x=0
    while x<W:
        w=min(a.r.randrange(26,38),W-x); y=a.r.randrange(196,218); a.box(x,y,w,G-y,'#1c1444'); a.box(x,y,w,2,'#4830a0'); a.box(x+w-2,y,2,G-y,'#120c30')
        for i in range(x+4,x+w-5,6):
            for j in range(y+6,G-16,7): a.box(i,j,3,4,a.r.choice(['#ffe07c','#58e8f0','#2c2060','#2c2060','#ff9c5c']))
        x+=w
    for x,y,c,k in((22,212,'#ff4c9c',0),(84,206,'#40f0e8',1),(140,214,'#ffdc4c',2),(186,208,'#8cff6c',3)): # 간판
        a.box(x-1,y-1,16,24,'#0c0820'); a.box(x,y,14,1,c); a.box(x,y+21,14,1,c); a.box(x,y,1,22,c); a.box(x+13,y,1,22,c)
        if k==0: a.ell(x+5,y+8,2.5,2.5,c); a.ell(x+9,y+8,2.5,2.5,c); a.poly([(x+2,y+9),(x+12,y+9),(x+7,y+16)],c)
        if k==1: a.box(x+4,y+5,6,2,c); a.box(x+8,y+7,2,3,c); a.box(x+6,y+10,2,8,c)
        if k==2: a.poly([(x+7,y+3),(x+11,y+11),(x+7,y+18),(x+3,y+11)],c)
        if k==3: a.ell(x+5,y+14,2.5,2.5,c); a.ell(x+10,y+13,2.5,2.5,c); a.box(x+6,y+5,1,8,c); a.box(x+10,y+5,1,7,c); a.box(x+6,y+4,5,1,c)
        a.box(x+2,G-6,10,6,c)
    a.box(0,G-3,W,3,'#0c0820'); a.box(0,G,W,H-G,'#2a1c54'); a.box(0,G,W,2,'#6c4cc0')
    for x,c in((22,'#ff4c9c'),(84,'#40f0e8'),(140,'#ffdc4c'),(186,'#8cff6c')):
        for y in range(G+3,H,2): w=int(4+(y-G)*.3); a.box(x+7-w+a.r.randrange(-2,3),y,w*2,1,c) if (y//2)%3 else 0
    for y in(268,284): a.box(0,y,W,1,'#3c2c70')
    t=Art(51,64,64); t.box(0,0,64,64,'#2a1c54')
    for y in range(0,64,16):
        for x in range(-8 if y%32 else 0,64,16): t.box(x,y,15,15,'#342468'); t.box(x,y,15,1,'#48348c')
    for x,y,c in((6,20,'#ff4c9c'),(40,8,'#40f0e8'),(52,44,'#ffdc4c'),(22,54,'#8cff6c')): t.box(x,y,3,1,c)
    return a,t
def beach():
    a=Art(7); a.grad(0,228,['#1c9cf0','#3cb8fc','#78d8ff','#b8f0ff','#f0fff8']); a.ell(150,150,15,15,'#fff4a8'); a.ell(150,150,12,12,'#fffce8')
    for x,y,z in[(40,50,1.5),(120,80,1.2),(190,110,1.4),(30,130,1.1),(80,196,1.2),(186,190,1)]: a.cloud(x,y,z,'#ffffff','#bce8f8')
    a.grad(228,251,['#1c90d4','#28b0dc','#4cd4dc','#8cf0e0'])
    for _ in range(46): x,y=a.r.randrange(W),a.r.randrange(229,249); a.box(x,y,a.r.randrange(2,7),1,a.r.choice(['#ffffff','#a8f4f4','#1c84c8']))
    a.box(0,228,W,1,'#d8fcff'); X=112; a.poly([(X-12,230),(X+12,230),(X+8,235),(X-8,235)],'#c84838'); a.box(X,208,1,22,'#7c4c2c'); a.poly([(X+2,209),(X+13,227),(X+2,227)],'#ffffff'); a.poly([(X-2,213),(X-9,227),(X-2,227)],'#ffd468')
    a.poly([(150,228),(160,220),(172,217),(186,221),(196,228)],'#48b078'); a.poly([(172,217),(186,221),(196,228),(176,228)],'#2c8c68')
    a.box(0,250,W,7,'#f0d898')
    for x in range(W): v=round(250+1.6*math.sin(x/W*6.283*3)); a.box(x,v,1,2,'#ffffff'); a.box(x,v+2,1,8,'#f0d898')
    for X,s in((26,1),(196,-1)): # 야자수
        for i in range(44): q=i/44; x=X+s*round(9*q*q); a.box(x,256-i,4 if q<.3 else 3,1,'#a86c3c' if i%5 else '#7c4828'); a.box(x,256-i,1,1,'#d09c60')
        tx,ty=X+s*9+1,212
        for t in(-2.9,-2.3,-1.2,-.5,.1,3.3):
            for r in range(1,21):
                x=tx+math.cos(t)*r; y=ty+math.sin(t)*r*.7+r*r*.028; a.box(round(x),round(y),2,3 if r<15 else 2,'#2c9c50'); a.box(round(x),round(y),2,1,'#6cdc68')
        a.ell(tx-1,ty+3,2,2,'#7c4420'); a.ell(tx+4,ty+3,2,2,'#7c4420')
    a.box(0,G,W,H-G,'#f4dca0'); a.box(0,G,W,1,'#fff0c4')
    for _ in range(120): a.px(a.r.randrange(W),a.r.randrange(G+2,H),a.r.choice(['#dcbc78','#fff4d0','#e8cc88']))
    for x,y in((60,266),(150,276),(96,290)): a.ell(x,y,4,3,'#ff9c84'); a.ell(x,y-1,3,2,'#ffc4ac'); a.box(x-1,y-3,1,5,'#e87c68'); a.box(x+2,y-3,1,5,'#e87c68')
    x,y=176,268; [a.box(x+i,y+j,1,1,'#ffb838') for i in range(-4,5) for j in range(-4,5) if abs(i)*abs(j)<3 and abs(i)+abs(j)<6]
    t=Art(71,64,64); t.box(0,0,64,64,'#e8c888')
    for y in range(6,64,16):
        for x in range(64): v=round(y+2*math.sin(x/64*6.283*2+y)); t.px(x,v%64,'#d4b070'); t.px(x,(v+1)%64,'#f4dca4')
    [t.px(t.r.randrange(64),t.r.randrange(64),t.r.choice(['#d0a868','#fff0c8'])) for _ in range(50)]; t.ell(16,46,3,2,'#ff9c84'); t.ell(48,20,3,2,'#fff4e0')
    return a,t
def shroom():
    a=Art(9); a.grad(0,G,['#1c7c78','#2ca08c','#58c89c','#a4e8a8','#e4fcc0'])
    for k,(x,w) in enumerate([(20,20),(84,26),(150,18),(196,14)]): # 빛줄기
        for y in range(0,G):
            v=x+y*.32
            for i in range(int(w)): (int(v+i)+y)%2 or B[y%4][int(v+i)%4]<8 and a.px(v+i,y,'#f4ffd8')
    for x in(4,40,74,118,160,192): w=a.r.randrange(6,11); a.box(x,0,w,G,'#3c9c80'); a.box(x,0,2,G,'#58b890')
    a.hill(238,5,'#3cac6c','#6cd484',(2,5),.8)
    def m(x,y,h,r,c,l,d):
        a.box(x-r//4-1,y-h,r//2+2,h,'#f8ecd0'); a.box(x+r//4-1,y-h,2,h,'#d4bc98'); 
        for j in range(1,r): q=r*math.sqrt(1-((r-j)/r)**2); a.box(round(x-q),y-h-r+j+2,max(1,round(q*2)),1,c)
        for j in range(r//2): q=r*.7*math.sqrt(max(0,1-((r*.8-j)/r)**2)); a.box(round(x-q-1),y-h-r+j+3,max(1,round(q*1.3)),1,l)
        a.box(x-r+1,y-h+2,r*2-2,2,d); 
        for dx,dy,q in((-.45,-.35,.17),(.2,-.62,.2),(.55,-.22,.14)): a.ell(x+dx*r,y-h+dy*r+2,max(1,q*r),max(1,q*r*.8),'#fff8e8')
    m(150,256,60,26,'#a868d8','#c890f0','#74409c'); m(36,256,40,22,'#f05c4c','#ff8c74','#b03440'); m(96,256,26,15,'#ffb03c','#ffd474','#c87820'); m(190,257,18,11,'#4cb4f0','#8cdcff','#2c78b8'); m(66,257,11,8,'#ff84b4','#ffb4d0','#c85088'); m(120,257,9,6,'#f05c4c','#ff8c74','#b03440')
    a.box(0,G,W,H-G,'#4cac58'); a.box(0,G,W,2,'#98e878'); a.tuft(G+3,H,90,['#348c4c','#7cd868','#2c7c48'])
    for x,y in((20,270),(110,284),(170,274)): a.box(x-1,y,2,4,'#f8ecd0'); a.box(x-3,y-2,6,3,'#ff6c5c'); a.px(x-1,y-2,'#ffffff')
    for _ in range(26): a.px(a.r.randrange(W),a.r.randrange(120,G),'#fffcc8')
    t=Art(91,64,64); t.box(0,0,64,64,'#3c9858'); t.tuft(1,64,60,['#2c8050','#64c068'])
    for x,y,c in((14,18,'#ff6c5c'),(46,46,'#ffc04c')): t.box(x-1,y,2,4,'#f8ecd0'); t.box(x-3,y-2,6,3,c); t.px(x-1,y-2,'#ffffff')
    return a,t
def sakura():
    a=Art(11); a.grad(0,G,['#7cb4f8','#a4ccff','#d4dcff','#ffd8ec','#fff0e8'])
    for x,y,z in[(50,40,1.4),(150,70,1.3),(20,110,1.1),(120,140,1.2)]: a.cloud(x,y,z,'#ffffff','#f0d4ec')
    a.poly([(60,G),(104,196),(112,196),(156,G)],'#9ca8e0'); a.poly([(94,210),(104,196),(112,196),(122,210),(116,207),(111,212),(105,207),(100,212)],'#ffffff'); a.poly([(112,196),(156,G),(118,G)],'#8490d0')
    a.hill(246,4,'#d8a4cc','#f0c4dc',(2,3),1)
    X=74 # 탑
    for i,w in enumerate((17,14,11)): y=246-i*14; a.box(X-w+5,y-6,w*2-10,10,'#fff0e0'); a.box(X-w+5,y-6,2,10,'#c84038'); a.box(X+w-7,y-6,2,10,'#c84038'); a.box(X-1,y-4,3,8,'#7c3c34'); a.poly([(X-w-3,y-5),(X-w+5,y-12),(X+w-5,y-12),(X+w+3,y-5)],'#4c5488'); a.box(X-w-3,y-5,w*2+7,1,'#7480b8')
    a.box(X,200,1,6,'#ffd45c'); a.box(X-18,250,37,7,'#b8a8b8')
    X=136 # 붉은 문
    a.box(X-13,226,4,31,'#e8483c'); a.box(X+10,226,4,31,'#e8483c'); a.box(X-12,226,1,31,'#ff8468'); a.box(X+11,226,1,31,'#ff8468'); a.box(X-19,218,40,4,'#e8483c'); a.box(X-21,216,44,2,'#3c3858'); a.box(X-15,228,32,3,'#e8483c')
    for tx,s in((14,1),(188,1.15)): # 벚나무
        for i in range(34): a.box(round(tx+math.sin(i*.12)*2),256-i,5 if i<8 else 3,1,'#6c4444')
        for dx,dy,q in((-14,-34,9),(0,-42,12),(14,-34,9),(-6,-30,9),(8,-28,8)): a.ell(tx+dx*s,256+dy*s,q*s,q*.85*s,'#f07cac')
        for dx,dy,q in((-14,-35,8),(0,-44,10),(14,-35,8),(-6,-32,7),(8,-30,6)): a.ell(tx+dx*s-1,256+dy*s-1,q*s-1,q*.7*s,'#ffa8cc')
        for dx,dy,q in((-16,-38,3),(-3,-48,4),(12,-38,3)): a.ell(tx+dx*s,256+dy*s,q,q*.7,'#ffdcec')
    a.box(0,G,W,H-G,'#d8c4c8'); a.box(0,G,W,2,'#fff0f0')
    for r,y in enumerate(range(G+3,H,9)):
        for x in range(-(r%2)*12,W,24): a.box(x,y,23,8,'#c8b0bc' if (x//24+r)%2 else '#d0bcc4'); a.box(x,y,23,1,'#ecdce0')
    for _ in range(90): x,y=a.r.randrange(W),a.r.randrange(120,H); a.box(x,y,2,1,a.r.choice(['#ff9cc4','#ffc4dc','#ff80b0']))
    t=Art(111,64,64); t.box(0,0,64,64,'#b498a8')
    for r,y in enumerate(range(0,64,16)):
        for x in range(-(r%2)*16,64,32): t.box(x,y,31,15,'#c0a4b4' if (r+x//32)%2 else '#c8aebc'); t.box(x,y,31,1,'#dcc8d0')
    for _ in range(18): t.box(t.r.randrange(62),t.r.randrange(64),2,1,t.r.choice(['#ff9cc4','#ffd0e4']))
    return a,t
def lava():
    a=Art(13); a.grad(0,G,['#1c0810','#380c14','#64141a','#a4281c','#e8602c'])
    a.hill(206,16,'#4c1418','#742020',(1,3),.4); a.hill(226,12,'#300c14','#5c1c1c',(2,3),2)
    for X,w in((44,9),(152,12)):
        for y in range(196,G):
            for i in range(w): c=['#ffe870','#ffb030','#ff7020'][min(2,abs(i-w//2)*3//w)]; a.px(X+i,y,'#fff8c0' if (y*3+i*7)%23==0 else c)
        a.box(X-2,196,w+4,3,'#5c1c1c')
    def gold(x,r):
        for _ in range(int(r*9)):
            q=a.r.random()*2-1; hgt=(1-q*q)*r*.8; y=G-1-a.r.random()*hgt; a.box(round(x+q*r),round(y),3,2,a.r.choice(['#ffd040','#ffe88c','#d08c20'])); a.px(x+q*r,y,'#fff8d0')
    gold(18,18); gold(100,26); gold(196,16)
    a.box(94,228,13,10,'#b8202c'); a.box(94,228,13,2,'#ff7060'); a.box(99,232,3,3,'#ffe070')
    for X in(76,126): a.box(X,186,8,G-186,'#281018'); a.box(X,186,2,G-186,'#583038'); a.box(X-3,184,14,4,'#d09828'); a.box(X-3,G-5,14,5,'#d09828')
    a.box(0,G,W,H-G,'#2c1018'); a.box(0,G,W,2,'#7c3028')
    for r,y in enumerate(range(G+3,H,10)):
        for x in range(-(r%2)*14,W,28): a.box(x,y,27,9,'#381820'); a.box(x,y,27,1,'#582830')
    for y in range(G+12,H,10): [a.px(x,y,'#ff8030') for x in range(W) if a.r.random()<.55]
    for _ in range(40): a.px(a.r.randrange(W),a.r.randrange(100,G),a.r.choice(['#ffb040','#ff7028','#ffe080']))
    t=Art(131,64,64); t.box(0,0,64,64,'#ff7028')
    for r,y in enumerate(range(0,64,16)):
        for x in range(-(r%2)*16,64,32): t.box(x,y,31,15,'#38161e'); t.box(x,y,31,1,'#5c2830'); t.box(x+8,y+7,3,1,'#26101a')
    for y in range(64):
        for x in range(64):
            if t.im.getpixel((x,y))==hx('#ff7028') and t.r.random()<.55: t.px(x,y,'#7c2820')
    return a,t
def icep():
    a=Art(15); a.grad(0,G,['#3c74d8','#68a0f0','#98ccff','#ccecff','#f4fcff'])
    for k,c in enumerate(('#7cf0d0','#a8f0f8','#c8b8ff')): # 오로라
        for x in range(W):
            y=70+k*20+10*math.sin(x/W*6.283*2+k)
            for j in range(26): B[int(y+j)%4][x%4]>j*.6 and a.px(x,y+j,c)
    a.hill(230,10,'#a8d4f4','#ffffff',(2,3),.3); a.hill(240,6,'#c4e4fc','#ffffff',(3,4),1.3)
    def sp(x,h,w,c=('#e8fcff','#9cdcf8','#5cacе0'.replace('е','e'))): a.poly([(x-w,G),(x-w,G-h*.7),(x,G-h),(x,G)],c[0]); a.poly([(x,G),(x,G-h),(x+w,G-h*.7),(x+w,G)],c[1]); a.box(x+w-1,round(G-h*.7),1,round(h*.7),c[2]); a.box(x-w+2,round(G-h*.6),1,round(h*.4),'#ffffff')
    for x,h,w in((92,50,7),(120,50,7),(106,68,10),(80,34,5),(132,34,5)): sp(x,h,w)
    a.box(74,238,64,G-238,'#b4e4fc'); a.box(74,238,64,2,'#ffffff')
    for x in range(74,138,8): a.box(x,234,5,4,'#d8f4ff')
    a.poly([(99,G),(99,246),(106,239),(113,246),(113,G)],'#3c78c0'); a.poly([(101,G),(101,247),(106,242),(106,G)],'#5ca0e0')
    for x,h,w in((12,38,6),(22,26,5),(186,44,7),(174,28,5),(198,22,4),(48,20,4),(156,18,4)): sp(x,h,w,('#d4f0ff','#7cc4f0','#4c94d0'))
    a.box(0,G,W,H-G,'#e4f4ff'); a.box(0,G,W,2,'#ffffff')
    for _ in range(100): x,y=a.r.randrange(W),a.r.randrange(G+3,H); a.box(x,y,a.r.randrange(1,5),1,a.r.choice(['#ffffff','#c4e0f8','#d0e8fc']))
    for _ in range(70): x,y=a.r.randrange(W),a.r.randrange(0,G); a.box(x,y,1+(x%3==0),1+(x%3==0),'#ffffff')
    t=Art(151,64,64); t.box(0,0,64,64,'#8cbce4')
    for r,y in enumerate(range(0,64,16)):
        for x in range(-(r%2)*16,64,32): t.box(x,y,31,15,'#9ccaee' if (r+x//32)%2 else '#a8d4f4'); t.box(x,y,31,1,'#d4f0ff'); t.box(x,y,1,15,'#c4e8ff'); t.box(x+20,y+4,4,1,'#c4e8ff'); t.box(x+18,y+6,3,1,'#c4e8ff')
    return a,t
def stars():
    a=Art(17); a.grad(0,G,['#0c0828','#1c1048','#3c1c74','#6c30a0','#b05cc4'])
    for _ in range(220): x,y=a.r.randrange(W),a.r.randrange(G-10); a.px(x,y,a.r.choice(['#ffffff','#c8b8ff','#8c78d8','#ffe0a0']))
    for _ in range(12): x,y=a.r.randrange(W),a.r.randrange(G-60); [a.px(x+i,y+j,'#ffffff') for i,j in((0,0),(1,0),(-1,0),(0,1),(0,-1),(2,0),(-2,0),(0,2),(0,-2))]
    for x in range(W): # 은하수
        y=110+36*math.sin(x/W*6.283)
        for j in range(-14,15): a.r.random()<.34*(1-abs(j)/15) and a.px(x,y+j,a.r.choice(['#d8c0ff','#9c78e8','#ffffff']))
    X,Y=146,214; a.ell(X,Y,15,15,'#f08c50'); a.ell(X-2,Y-2,12,12,'#ffb470'); a.ell(X-5,Y-5,6,5,'#ffd8a0'); a.box(X-14,Y+3,27,2,'#d86c40'); a.box(X-12,Y-6,20,1,'#f0a060')
    for t in range(400): q=t/400*6.283; x,y=X+math.cos(q)*25,Y+math.sin(q)*6-math.cos(q)*5; (math.sin(q)>-.1 or abs(x-X)>14) and a.box(round(x),round(y),2,1,'#ffe8b8' if t%7 else '#c89868')
    a.ell(34,206,8,8,'#4ca8d8'); a.ell(32,204,6,6,'#7cd4f0'); a.ell(35,208,3,2,'#58c888'); a.ell(88,190,4,4,'#d8d0f0'); a.ell(87,189,2,2,'#fff')if 0 else a.ell(87,189,2,2,'#ffffff')
    for x,y,w in((64,234,18),(110,242,12),(196,236,15),(14,240,13)): a.poly([(x-w,y),(x+w,y),(x+w*.4,y+9),(x,y+13),(x-w*.5,y+8)],'#4c3884'); a.box(x-w,y-1,w*2,2,'#9c80e0'); 
    for x,y in((60,233),(196,235),(16,239)): a.poly([(x-3,y),(x-2,y-8),(x,y-12),(x+2,y-8),(x+3,y)],'#7cf0f0'); a.poly([(x,y),(x,y-12),(x+2,y-8),(x+3,y)],'#40b0d8')
    a.box(0,G,W,H-G,'#4c3488'); a.box(0,G,W,2,'#b89cf4')
    for _ in range(14): x,y=a.r.randrange(W),a.r.randrange(G+6,H-3); w=a.r.randrange(4,9); a.ell(x,y,w,w*.4,'#382468'); a.box(x-w+1,int(y+w*.4),w*2-2,1,'#7c60c0')
    for _ in range(50): a.px(a.r.randrange(W),a.r.randrange(G+3,H),a.r.choice(['#c8b0ff','#ffe0a0','#7c60c0']))
    t=Art(171,64,64); t.box(0,0,64,64,'#2c1c5c')
    for _ in range(60): t.px(t.r.randrange(64),t.r.randrange(64),t.r.choice(['#ffffff','#8c78d8','#5c44a0','#5c44a0','#ffe0a0']))
    for x,y in((14,20),(46,50)): [t.px(x+i,y+j,'#ffffff') for i,j in((0,0),(1,0),(-1,0),(0,1),(0,-1))]
    return a,t
Z=[meadow,neon,beach,shroom,sakura,lava,icep,stars]
if __name__=='__main__':
    for i,f in enumerate(Z): s,t=f(); s.im.quantize(96,dither=0).save(f'{OUT}/s{i}.png',optimize=True); t.im.quantize(48,dither=0).save(f'{OUT}/w{i}.png',optimize=True)
