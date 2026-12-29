"""자연 스테이지 여섯 곳: python3 tools/zones2.py img/z → s9..s14.png, w9..w14.png
폭포 밀림, 황금 사막, 단풍 계곡, 산호 바다, 구름 언덕, 오로라 호수"""
import math,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from zones import Art,W,H,G,B,OUT
sin=math.sin; tau=6.283
def flowers(a,n,cs,y0=G+3):
    for _ in range(n): x,y=a.r.randrange(W),a.r.randrange(y0,H-2); c=a.r.choice(cs); [a.px(x+i,y+j,c) for i,j in((1,0),(-1,0),(0,1),(0,-1))]; a.px(x,y,'#fff4c0')
def jungle():
    a=Art(21); a.grad(0,G,['#1f8f9c','#38b8a8','#78dcb4','#c4f4c8','#f0ffe0'])
    a.hill(196,20,'#6cc8b0','#8ce0c4',(1,3),.4); a.hill(214,14,'#44a88c','#64c8a0',(2,3),1.7)
    X=128; a.poly([(X-40,G),(X-34,176),(X-18,164),(X+18,164),(X+36,178),(X+42,G)],'#5c7c70'); a.poly([(X-34,176),(X-18,164),(X+18,164),(X+36,178),(X+30,182),(X-28,182)],'#3ca45c'); a.poly([(X+14,G),(X+18,164),(X+36,178),(X+42,G)],'#486458')
    for i in range(-13,14): # 폭포
        for y in range(168,G):
            v=(y*2+i*37+a.r.randrange(3))%23; a.px(X+i+round(sin(y*.2)*.6),y,'#ffffff' if v<5 else '#b8ecfc' if v<13 else '#74c8f0')
    a.box(X-14,166,1,G-166,'#3c8cc8'); a.box(X+14,166,1,G-166,'#3c8cc8')
    for _ in range(70): a.ell(X+a.r.randrange(-24,25),G-a.r.randrange(0,9),a.r.randrange(1,4),1.4,a.r.choice(['#ffffff','#dcf8ff']))
    for y in range(120,176): # 무지개
        for k,c in enumerate(('#ff8c8c','#ffd070','#fff48c','#8cf0a0','#8cc8ff','#c8a0ff')):
            q=(1-((y-186)/(66-k*2))**2)
            if q>0: x=X-6-math.sqrt(q)*(66-k*2); (int(x)+y)%2 and a.px(x,y,c); x2=X-6+math.sqrt(q)*(66-k*2); (int(x2)+y)%2 and a.px(x2,y,c)
    a.hill(246,5,'#2c8c50','#54c068',(3,4),.6)
    def palm(x,h,s):
        for i in range(h): a.box(round(x+sin(i*.05)*5*s),G-i,4 if i<h*.4 else 3,1,'#7c5434' if i%6 else '#5c3c28')
        tx,ty=x+sin(h*.05)*5*s+1,G-h
        for t in(-2.8,-2.2,-1.57,-.9,-.3,.2,2.95):
            for r in range(1,26):
                x2=tx+math.cos(t)*r; y2=ty+sin(t)*r*.8+r*r*.024; a.box(round(x2),round(y2),2,4 if r<18 else 2,'#1c7c48'); a.box(round(x2),round(y2),2,1,'#68d070')
    palm(22,72,1); palm(196,58,-1)
    for x in(48,74,172): # 큰 잎
        for t in(-2.6,-2,-1.57,-1.1,-.5):
            for r in range(2,20): w=3.2*sin(r/20*3.14)+.6; a.ell(x+math.cos(t)*r,G+2+sin(t)*r*.9,w,1.6,'#2ca458'); a.px(x+math.cos(t)*r,G+2+sin(t)*r*.9,'#8cec80')
    for x,l in((8,60),(62,44),(100,34),(178,54),(150,30)): # 넝쿨
        for y in range(l): a.box(round(x+sin(y*.12)*3),y,2,1,'#2c7c44'); y%7==0 and a.ell(x+sin(y*.12)*3+3,y,2.4,1.6,'#58c060')
        a.ell(x+sin(l*.12)*3,l,3,3,'#ff6c9c'); a.ell(x+sin(l*.12)*3,l,1,1,'#ffe070')
    a.box(0,G,W,H-G,'#3c9c4c'); a.box(0,G,W,2,'#7ce070'); a.tuft(G+3,H,120,['#287c40','#6cd064','#1f6c3c']); flowers(a,16,['#ff6c9c','#ffb040','#c878ff'])
    t=Art(211,64,64); t.box(0,0,64,64,'#2f8648'); t.tuft(1,64,70,['#246c3c','#50ac58','#3c9850'])
    for x,y in((12,16),(44,40)):
        for q in(-2.4,-1.57,-.7):
            for r in range(1,11): t.ell(x+math.cos(q)*r,y+sin(q)*r,1.6,1,'#54b85c')
    return a,t
def desert():
    a=Art(23); a.grad(0,G,['#3c9ce8','#78c4f4','#c0e4e8','#ffe8b8','#ffd088']); a.ell(56,70,17,17,'#ffe890'); a.ell(56,70,13,13,'#fffbe0')
    for x,y,z in((150,54,1.2),(110,100,1),(20,130,1.1)): a.cloud(x,y,z,'#ffffff','#f4dcc0')
    def pyr(x,h,w): a.poly([(x-w,G),(x,G-h),(x+w*.25,G)],'#f4cc78'); a.poly([(x,G-h),(x+w,G),(x+w*.25,G)],'#c88c48'); [a.box(round(x-w*(j/h)),G-h+j,round(w*(j/h)*1.25),1,'#dcac5c') for j in range(6,h,7)]
    pyr(150,74,58); pyr(98,44,36); a.hill(236,9,'#f0b868','#ffdc98',(1,2),.9); 
    a.ell(170,250,30,6,'#c8945c'); a.ell(170,250,27,4.6,'#38b0d0'); a.ell(166,249,18,2.4,'#90e8f0') # 오아시스
    for X,s in((146,-1),(192,1),(160,1)):
        h=34 if X!=160 else 26
        for i in range(h): a.box(X+round(s*6*(i/h)**2),251-i,3,1,'#9c6438' if i%4 else '#74482c')
        tx,ty=X+s*6+1,251-h
        for t in(-2.9,-2.2,-1.57,-.9,-.2,.35,2.8):
            for r in range(1,15): a.box(round(tx+math.cos(t)*r),round(ty+sin(t)*r*.8+r*r*.03),2,2,'#2c9450'); a.px(tx+math.cos(t)*r,ty+sin(t)*r*.8+r*r*.03,'#78dc70')
    def cac(x,h): 
        a.box(x-3,G-h,7,h,'#2c8c58'); a.box(x-2,G-h,2,h,'#64c878'); a.ell(x,G-h,3,3,'#2c8c58'); a.box(x-10,G-h*2//3,7,4,'#2c8c58'); a.box(x-10,G-h*2//3-9,4,10,'#2c8c58'); a.box(x+4,G-h//2,7,4,'#2c8c58'); a.box(x+7,G-h//2-11,4,12,'#2c8c58'); a.box(x-10,G-h*2//3-9,1,9,'#64c878'); a.ell(x,G-h-4,2,2,'#ff6c9c')
    cac(26,42); cac(66,26); a.hill(250,3,'#e8ac5c','#ffd890',(2,5),2)
    a.box(0,G,W,H-G,'#f0c070'); a.box(0,G,W,2,'#ffe4a0')
    for y in range(G+6,H,7): [a.px(x,y+round(1.6*sin(x/W*tau*4+y)),'#d8a050') for x in range(W)]; [a.px(x,y+1+round(1.6*sin(x/W*tau*4+y)),'#ffdc98') for x in range(W)]
    for x,y in((40,272),(130,286)): a.ell(x,y,5,3.6,'#f8f0dc'); a.box(x-3,y-1,2,2,'#5c3c2c'); a.box(x+1,y-1,2,2,'#5c3c2c'); a.box(x-2,y+3,5,2,'#f8f0dc')
    t=Art(231,64,64); t.box(0,0,64,64,'#dcac60')
    for y in range(4,64,12): [t.px(x,y+round(2*sin(x/64*tau*2+y)),'#c89048') or t.px(x,y+1+round(2*sin(x/64*tau*2+y)),'#f0c880') for x in range(64)]
    return a,t
def maple():
    a=Art(25); a.grad(0,G,['#68a8e8','#a4ccf0','#ffe4c8','#ffc890','#ff9c68'])
    for x,y,z in((40,46,1.3),(150,80,1.2)): a.cloud(x,y,z,'#fff8f0','#f0ccb8')
    a.poly([(0,G),(0,190),(30,166),(60,196),(92,158),(128,200),(160,172),(208,200),(208,G)],'#b890b8'); a.poly([(92,158),(80,172),(88,170),(94,176),(104,171)],'#fff4f0'); a.hill(222,12,'#d87850','#f09c60',(2,3),.6); a.hill(236,8,'#c04c38','#e87048',(3,4),1.9)
    for x in range(0,W,9): a.ell(x+a.r.randrange(-3,4),a.r.randrange(228,240),5,4,a.r.choice(['#e8503c','#f88c30','#ffbc3c','#c83838'])) # 숲
    X=104 # 다리와 개울
    a.poly([(X-12,G-6),(X+12,G-6),(X+34,H),(X-30,H)],'#4ca8d8'); a.poly([(X-6,G-6),(X+2,G-6),(X+8,H),(X-12,H)],'#8cd8f0')
    for i in range(-30,31): y=246-round(math.sqrt(max(0,1-(i/31)**2))*11); a.box(X+i,y,1,4,'#c83838'); a.box(X+i,y+4,1,2,'#7c2028'); i%8==0 and a.box(X+i,y-7,2,8,'#e85048'); a.box(X+i,y-8,1,2,'#ff8064')
    def tree(x,h,s,cs):
        for i in range(h): a.box(round(x+sin(i*.09)*2),G-i,6 if i<8 else 4,1,'#6c3c2c'); a.box(round(x+sin(i*.09)*2),G-i,1,1,'#9c6040')
        for dx,dy,q in((-15,-4,11),(0,-14,14),(15,-4,11),(-7,3,10),(9,4,10)): a.ell(x+dx*s,G-h+dy*s,q*s,q*.85*s,cs[0])
        for dx,dy,q in((-16,-6,9),(-1,-17,12),(14,-6,9),(-8,0,8),(8,1,8)): a.ell(x+dx*s,G-h+dy*s,q*s,q*.75*s,cs[1])
        for _ in range(60): a.box(x+a.r.randrange(-24,24)*s//1,G-h+a.r.randrange(-26,10)*s//1,2,2,cs[2]) if 0 else a.px(x+a.r.gauss(0,10)*s,G-h-6+a.r.gauss(0,8)*s,cs[2])
    tree(26,46,1.15,('#c02c34','#ec5040','#ffa060')); tree(180,52,1.2,('#d87020','#f89c34','#ffdc70')); tree(150,30,.8,('#c02c34','#f06040','#ffb070'))
    a.box(0,G,X-14,H-G,'#c88848'); a.box(X+14,G,W-X-14,H-G,'#c88848')
    for y in range(G,H): q=(y-G)/(H-G); l=round(X-13-q*18); r=round(X+13+q*22); a.box(0,y,l,1,'#c88848'); a.box(r,y,W-r,1,'#c88848'); a.box(l-2,y,2,1,'#8c5c38'); a.box(r,y,2,1,'#8c5c38')
    a.box(0,G,X-14,2,'#f0b868'); a.box(X+14,G,W-X-14,2,'#f0b868')
    for _ in range(170): x,y=a.r.randrange(W),a.r.randrange(110,H); a.box(x,y,2,1,a.r.choice(['#e8503c','#ff8c30','#ffc848','#c83038'])) if y>G or a.r.random()<.35 else 0
    t=Art(251,64,64); t.box(0,0,64,64,'#b87840')
    for _ in range(64): x,y=t.r.randrange(62),t.r.randrange(63); c=t.r.choice(['#d8503c','#e88830','#f0b440','#a06434']); t.box(x,y,3,1,c); t.box(x+1,y-1,1,3,c)
    return a,t
def reef():
    a=Art(27); a.grad(0,G,['#8cf0f8','#48c8ec','#2098dc','#1c6cc0','#1c4c98'])
    for k,(x,w) in enumerate(((16,16),(70,24),(130,18),(180,22))):
        for y in range(0,G-20):
            v=x+y*.24
            for i in range(int(w*(.6+y/400))): B[y%4][int(v+i)%4]<7-y/40 and a.px(v+i,y,'#d8ffff')
    a.hill(222,12,'#1c5ca8','#2c78c0',(1,3),.5); a.hill(238,8,'#244c9c','#3868b4',(2,5),1.4)
    def fan(x,h,c,l): # 산호
        def br(x,y,t,n,w):
            if n<=0: a.ell(x,y,w+.8,w+.8,l); return
            for i in range(round(n)): x+=math.cos(t); y+=sin(t); a.ell(x,y,w,w,c); a.px(x-w,y,l)
            if w>1: br(x,y,t-.5,n*.66,w*.72); br(x,y,t+.5,n*.66,w*.72)
        br(x,G,-1.57,h,3)
    fan(24,17,'#f04c7c','#ff9cb8'); fan(182,20,'#ff8c3c','#ffc880'); fan(66,11,'#a860e8','#d8a8ff'); fan(142,12,'#f0b430','#ffec90')
    for x in(44,50,56,104,110,160,200): 
        for i in range(a.r.randrange(30,58)): a.box(round(x+sin(i*.18+x)*3),G-i,3,1,'#1c9c74' if i%5 else '#58dc98')
    a.ell(108,G-6,19,12,'#5c5c98'); a.ell(104,G-9,13,7,'#8080b8'); a.ell(114,G-3,6,6,'#182850')
    for x,y,s,c,l in((46,96,1,'#ffb030','#fff0a0'),(64,108,1,'#ffb030','#fff0a0'),(150,74,-1,'#ff6c8c','#ffc0cc'),(168,150,-1,'#58e8c0','#d0fff0'),(90,160,1,'#ffb030','#fff0a0')):
        a.ell(x,y,6,3.6,c); a.poly([(x-5*s,y),(x-11*s,y-4),(x-11*s,y+4)],c); a.box(x-1,y-3,2,7,l); a.px(x+4*s,y-1,'#102040')
    for _ in range(60): x,y=a.r.randrange(W),a.r.randrange(30,G); z=a.r.choice((1,1,2)); a.box(x,y,z,z,'#e0ffff')
    a.box(0,G,W,H-G,'#f0dca8'); a.box(0,G,W,2,'#fff8d8')
    for _ in range(120): a.px(a.r.randrange(W),a.r.randrange(G+3,H),a.r.choice(['#d0b880','#fffce8','#e0c890']))
    for x,y,c in((36,274,'#ff7c6c'),(132,284,'#ffb8d8'),(190,270,'#fff4e0')): [a.box(x+i,y+j,1,1,c) for i in range(-4,5) for j in range(-4,5) if abs(i)*abs(j)<3 and abs(i)+abs(j)<6]
    t=Art(271,64,64); t.box(0,0,64,64,'#2468b0')
    for y in range(4,64,10): [t.px(x,y+round(2.4*sin(x/64*tau*2+y*.7)),'#3c88cc') for x in range(64)]
    for x,y in((12,20),(40,44),(52,12)): t.ell(x,y,2.6,2.6,'#8cd8f4'); t.ell(x,y,1.4,1.4,'#2468b0')
    return a,t
def cloudh():
    a=Art(29); a.grad(0,G,['#2c5cd0','#5890f0','#94c4ff','#ffd8ec','#fff0c8']); a.ell(166,58,16,16,'#fff0a8'); a.ell(166,58,12,12,'#fffce8')
    for x,y,z in((30,30,1.4),(100,60,1.7),(190,110,1.5),(60,130,2)): a.cloud(x,y,z,'#ffffff','#c8dcfc')
    def isle(x,y,w,c='#58c070',l='#9cf08c'): # 떠 있는 섬
        a.poly([(x-w,y),(x+w,y),(x+w*.5,y+w*.7),(x+w*.1,y+w*1.2),(x-w*.45,y+w*.75)],'#8c6c98'); a.poly([(x,y),(x+w,y),(x+w*.5,y+w*.7),(x+w*.1,y+w*1.2)],'#6c4c80'); a.ell(x,y,w,4,c); a.ell(x-1,y-1.5,w-2,2,l)
    isle(48,184,28); isle(156,164,22); isle(104,128,14)
    a.box(150,140,12,22,'#fff4e0'); a.box(159,140,3,22,'#d8c4d8'); a.poly([(146,141),(156,130),(166,141)],'#5c7cf0'); a.box(154,150,4,12,'#7c4c6c') # 작은 신전
    for x,y in((38,182),(58,183)): a.box(x,y-10,2,10,'#7c5040'); a.ell(x+1,y-13,6,6,'#40a860'); a.ell(x,y-15,4,3,'#90e880')
    for i in range(30): a.px(40+a.r.randrange(4),188+i*2,'#d8f8ff')
    for x in range(-10,W,17): r=a.r.randrange(11,17); a.ell(x+6,G-4,r,r*.8,'#d0dcfc') # 구름 바닥
    for x in range(-4,W,19): r=a.r.randrange(10,15); a.ell(x+4,G-3,r,r*.75,'#ffffff')
    a.box(0,G,W,H-G,'#f4f8ff')
    for _ in range(26): x,y=a.r.randrange(W),a.r.randrange(G+10,H+4); r=a.r.randrange(7,14); a.ell(x,y+2,r,r*.4,'#ccd8f8'); a.ell(x,y,r-1,r*.38,'#ffffff')
    for _ in range(40): x,y=a.r.randrange(W),a.r.randrange(60,G); a.px(x,y,'#fffce0')
    t=Art(291,64,64); t.box(0,0,64,64,'#a4c0f0')
    for x,y,r in((14,16,9),(46,10,7),(36,42,11),(6,52,7),(58,56,6)): t.ell(x,y+2,r,r*.5,'#8cacec'); t.ell(x,y,r,r*.5,'#c8dcfc')
    return a,t
def aurora():
    a=Art(33); a.grad(0,206,['#081438','#0c2458','#144078','#1c6488','#3898a0'])
    for _ in range(130): x,y=a.r.randrange(W),a.r.randrange(190); a.px(x,y,a.r.choice(['#ffffff','#b0d0ff','#ffe8c0']))
    for k,(c,l) in enumerate((('#38f0a8','#b8ffd8'),('#40c8f0','#c0f4ff'),('#a868f8','#e8c8ff'))):
        for x in range(W):
            y=46+k*30+13*sin(x/W*tau*2+k*1.7)+6*sin(x/W*tau*5+k)
            for j in range(48): (B[int(y+j)%4][x%4]>j*.36) and a.px(x,y+j,l if j<3 else c)
    a.poly([(0,206),(0,176),(26,152),(54,184),(88,144),(120,186),(156,158),(186,190),(208,176),(208,206)],'#1c3c6c'); [a.poly([(x-9,y+13),(x,y),(x+9,y+14),(x+4,y+11),(x,y+16),(x-4,y+11)],'#e8f8ff') for x,y in((26,152),(88,144),(156,158))]
    for x in range(0,W,7): h=a.r.randrange(12,24); a.poly([(x-5,206),(x,206-h),(x+5,206)],'#0c2848')
    a.grad(206,G,['#2c8c98','#1c5c84','#123c6c']) # 호수에 비친 빛
    for y in range(208,G,2):
        for k,c in enumerate(('#58f0b8','#58d0f0','#b480f8')): x=(38+k*66+a.r.randrange(-8,9)); w=a.r.randrange(8,34); a.box(x,y,w,1,c)
    for _ in range(40): a.box(a.r.randrange(W),a.r.randrange(208,G),a.r.randrange(3,10),1,'#0c3060')
    for X,h in((14,64),(34,44),(196,70),(176,48)): # 침엽수
        a.box(X-1,G-6,3,8,'#4c342c')
        for i in range(4): y=G-4-i*h*.22; w=(4-i)*h*.075+3; a.poly([(X-w,y),(X,y-h*.34),(X+w,y)],'#10443c'); a.poly([(X-w,y),(X-w*.4,y-h*.2),(X-w*.1,y-2)],'#e0f8ff')
    a.box(0,G,W,H-G,'#c4e0f0'); a.box(0,G,W,2,'#ffffff')
    for _ in range(90): x,y=a.r.randrange(W),a.r.randrange(G+3,H); a.box(x,y,a.r.randrange(1,6),1,a.r.choice(['#ffffff','#98c4e0','#b0f0d8','#d0c0f8']))
    t=Art(331,64,64); t.box(0,0,64,64,'#1c4470')
    for y in range(6,64,14): [t.box(x,y+round(3*sin(x/64*tau+y)),1,2,'#2c7c90' if (x//8)%2 else '#345c9c') for x in range(64)]
    for _ in range(24): t.px(t.r.randrange(64),t.r.randrange(64),t.r.choice(['#ffffff','#8cf0d0','#c0a0ff']))
    return a,t
Z=[jungle,desert,maple,reef,cloudh,aurora]
if __name__=='__main__':
    for i,f in enumerate(Z): s,t=f(); s.im.quantize(96,dither=0).save(f'{OUT}/s{i+9}.png',optimize=True); t.im.quantize(48,dither=0).save(f'{OUT}/w{i+9}.png',optimize=True)
