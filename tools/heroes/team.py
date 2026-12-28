import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'b3.py')).read().rsplit("if __name__==",1)[0])
def setc(hair,iris):
    global HB,D1,D2,D3,D4
    HB=hx(hair); D1,D2,D3,D4=hx(iris)
def bob(s):
    b=S((32,14),(45,16),(52,25),(54,36),(56.5,46),(52,52),(45,51),(32,52),(19,51),(12,52),(7.5,46),(10,36),(12,25),(19,16)); s.lay(b,HB); s.f(b&B_(16,38,48,56),HB[1]); lines(s,b,[((12.6,38),(11,45),(13,50))],HB[1],1,True); lines(s,b,[((10.6,41),(10,45))],HB[3],1.2,True)
def head(s,fr):
    f=S((32,21),(43,23),(47.5,31),(47.5,39),(44,45),(37,48.6),(32,49.2),(27,48.6),(20,45),(16.5,39),(16.5,31),(21,23)); s.lay(f,SK); s.f(f,SK[3]); s.f(f&~sh(f,0,-1),SK[2]); fr(s,f)
KM0=hx('8a7f9c d4cbe4 f6f1ff ffffff'); NV=hx('10122c 1e2350 303a7c 5a6cc0'); ST2=hx('5a6488 aab8d8 e8f0ff ffffff')
def samurai(pony,back,fr,hak,trim,iris,hair,e=4,m=1,km=None,acc='moon',arm=True):
    KM=km or KM0; setc(hair,iris); s=Fig()
    two=acc=='two'
    if pony=='high':
        q=S((43,16),(47,7),(54,6),(60,13),(61,24),(58,34),(62,45),(57,56),(60,63),(52,60),(50,50),(53,38),(50,26),(46,20)); s.lay(q,HB); lines(s,q,[((50,11),(56,20),(55,34),(58,46),(55,57)),((47,14),(53,24),(55,36))],HB[1]); lines(s,q,[((54,9),(58,16)),((59,41),(59.4,46))],HB[3],1.6)
    back(s)
    # 칼: 뒤에 두고 손으로 쥠
    s.lay(P((3.4,24),(6,26),(12.6,53),(10.4,53.6)),ST2); s.lay(P((7.6,53.6),(15.4,51.6),(15.8,53.4),(8,55.4)),GD); s.lay(P((10.8,55),(13,54.4),(14.8,61),(12.6,61.6)),trim)
    if two:
        s.lay(P((60.6,24),(58,26),(51.4,53),(53.6,53.6)),ST2); s.lay(P((56.4,53.6),(48.6,51.6),(48.2,53.4),(56,55.4)),GD); s.lay(P((53.2,55),(51,54.4),(49.2,61),(51.4,61.6)),trim)
    # 버선과 게다
    for q in(P((26,68),(31,68),(31,71),(25.6,71)),): s.lay(q,KM); s.lay(M(q),KM); w=P((25,71),(31.4,71),(31.4,73),(25,73)); s.lay(w,hx('3a1c1a 6a3828 9a5a3a c88a5c')); s.lay(M(w),hx('3a1c1a 6a3828 9a5a3a c88a5c'))
    # 하카마
    h=P((26.6,58),(37.4,58),(42.4,69),(33,70),(32,66),(31,70),(21.6,69)); s.lay(h,hak); lines(s,h,[((29.4,60),(27,68)),((34.6,60),(37,68)),((32,60),(32,66))],hak[1]); lines(s,h,[((27.6,60),(24.6,67))],hak[3])
    # 저고리와 소매
    s.lay(S((26,51),(32,49.4),(38,51),(38,55),(37,60),(27,60),(26,55)),KM)
    s.f(P((31,50),(33,50),(32,55)),SK2[2]); s.f(T(1.2,(29.4,50),(33.6,57.6)),trim[2]); s.f(T(1.2,(34.6,50),(32,54.4)),trim[2])
    s.f(B_(27,57,36,59),trim[2]); s.f(B_(27,59,36,59),trim[1]); s.px(GD[2],(31,58),(32,58))
    l=S((26,51),(21,53),(14.6,54),(15,60.6),(20,63),(26,57)); s.lay(l,KM); s.f(l&~sh(l,1,-1)&B_(0,56,20,70),trim[2])
    r=M(l) if two else S((38,51),(43,54),(47,60),(43,65),(39,63),(38,57)); s.lay(r,KM); s.f(r&~sh(r,0,-1),trim[2])
    s.lay(O(13.6,57,2.1,1.9),SK2); s.lay(O(50.4,57,2.1,1.9) if two else O(41,62.4,1.7,1.5),SK2)
    # 어깨 갑옷
    for d in(0,1) if arm else():
        a=S((37.4,50.4),(42,50.6),(45.6,55),(41,56.6),(38,54)); a=a if d==0 else M(a); s.lay(a,BK); s.f(a&(Y_==53),trim[2])
    head(s,fr)
    # 이마 장식: 초승달
    ACC[acc](s)
    if pony=='high': s.art(43,13,["RR.RR","RRRRR",".RRR.","RR.RR"],dict(R=trim[2]))
    eyes(s,e); mouth(s,m); return s.a
def witch(back,fr,cl,iris,hair,gem,e=4,m=1):
    setc(hair,iris); s=Fig(); back(s)
    w=hx('3a1c1a 6a3828 a8683c d8a068')
    for q in(P((26.4,67),(31,67),(31,73),(25,73),(25,71.6)),): s.lay(q,BK); s.lay(M(q),BK)
    g=S((27,51),(37,51),(38,57),(43,66),(41,69.6),(32,70.4),(23,69.6),(21,66),(26,57)); s.lay(g,cl); lines(s,g,[((29,58),(26,68)),((35,58),(38,68))],cl[1]); lines(s,g,[((26.4,60),(23.6,66))],cl[3]); s.f(g&(Y_>=68),GD[1]); s.f(g&(Y_==67),GD[2]); s.f(g&(Y_>=57)&(Y_<=58),GD[2])
    s.f(T(1.8,(54.6,38),(54.6,73)),w[2]); s.f(B_(55,38,55,73),w[0]); s.lay(O(54.6,34,3,4),gem); s.px(gem[3],(53,32),(53,33),(54,31)); s.lay(P((51,38),(58.4,38),(56.4,40.4),(53,40.4)),GD)
    l=S((26.4,52),(21,55),(18.6,62),(24,63.6),(27,57)); s.lay(l,cl); s.f(l&~sh(l,0,-1),GD[2]); s.lay(O(21.4,64.4,1.7,1.4),SK2)
    r=S((37.6,52),(44,53),(51,53),(50,60),(44,60),(38,57)); s.lay(r,cl); s.f(r&~sh(r,-1,0)&(X_>46),GD[2]); s.lay(O(53.6,56,2,1.8),SK2)
    c=S((26,50.6),(32,49.6),(38,50.6),(41.4,55.4),(32,57),(22.6,55.4)); s.lay(c,cl); s.f(c&~sh(c,0,-1),GD[2]); s.art(29,51,["RR..RR","RRYYRR",".RYYR."],dict(R=gem[2],Y=GD[2]))
    head(s,fr)
    k=S((15,21),(20,11),(28,4.6),(40,1.6),(50,4),(51.6,8.6),(46,8),(45.6,13),(49,21)); s.lay(k,cl); lines(s,k,[((30,8),(26,14),(24,19)),((44,8),(40,10),(38,15))],cl[1]); s.f(T(1.6,(25,9),(21.6,15))&k,cl[3])
    s.f(k&(Y_>=17)&(Y_<=19),GD[2]); s.f(k&(Y_==19),GD[1])
    b=S((2.6,26),(14,20.6),(32,19.4),(50,20.6),(61.4,26),(56,27.4),(45,25),(32,24.2),(19,25),(8,27.4)); s.lay(b,cl); s.f(b&~sh(b,0,1),cl[3])
    s.art(29,15,[".RRRR.","RrRRRR","RRRRRR",".RRRR."],dict(R=gem[2],r=gem[3]))
    eyes(s,e); mouth(s,m); return s.a
def moon(s): s.art(27,17,["Y........Y","YY......YY",".YY.RR.YY.","..YYRRYY..","...YYYY..."],dict(Y=GD[2],R=RD[2]))
def sakura(s):
    W=(255,255,255); d=dict(k=(168,68,112),P=W,p=(255,214,230),Y=(236,64,112))
    s.art(13,20,["..kkkkk..",".kPPkPPk.","kPPPYPPPk","kPPYYYPPk",".kkPYPkk.",".kPPkPPk.","..kk.kk.."],d); s.art(12,28,[".kkk","kPPk","kpk.",".k.."],d)
def band(s):
    al=s.a[...,3]>0; m=T(2.4,(12.4,28),(20,24.6),(32,23.4),(44,24.6),(51.6,28)); s.f(m&al,(244,240,255)); s.f(m&~sh(m,0,-1)&al,(190,180,216)); s.art(30,22,["RRRR","RRRR","RRRR"],dict(R=RD[2]))
    t=P((13,26.6),(3,23),(5,27),(3,29),(12.6,29.4)); s.lay(t,WH); t=P((13,28),(4,34),(7.4,35),(8,38.6),(13.6,30)); s.lay(t,WH)
def mask(s):      # 머리 옆에 걸친 여우 가면
    g=S((42,18),(43,9),(47.6,14),(52.6,13),(58,8),(58.4,18),(56.6,25),(51,30),(45,26)); s.lay(g,WH)
    s.art(43,12,["R...........R","RR.........RR","R...........R"],dict(R=RD[2])); s.px(RD[2],(46,20),(47,21),(48,21),(55,20),(54,21),(53,21),(50,16),(51,16),(50,17),(51,17),(50,27),(51,27),(46,24),(47,24),(55,24),(54,24))
def kasa(s):      # 삿갓
    w=hx('5a3a18 b07c38 e4b868 fbe0a0'); g=S((3,25.6),(16,15),(30,7.6),(34,7.6),(48,15),(61,25.6),(48,27.4),(32,28),(16,27.4)); s.lay(g,w); lines(s,g,[((32,8),(32,28)),((31,9),(20,27)),((33,9),(44,27)),((29,9),(9,26)),((35,9),(55,26))],w[1]); lines(s,g,[((22,13),(12,21))],w[3],1.4); s.f(g&((Y_==21)|(Y_==15)),w[1])
    for x in(17,46): s.f(B_(x,27,x,44),RD[2])
def none(s): pass
ACC=dict(moon=moon,sakura=sakura,band=band,mask=mask,kasa=kasa,none=none,two=none)
PUR=hx('241040 3e1f70 5e34a4 9870e0'); NAV=hx('0e1440 1c2a6c 2f46a0 6a8cf0'); WIN=hx('3a0c2c 661a48 98306c d868a4')
BLU=hx('1c4a90 3c8ce0 74ccff e4faff'); ROS=hx('7a1c50 e04c8c ff8cc0 ffe0f0')
SAM=[lambda **k:samurai('high',bob,f1,NV,RD,'5a1020 c03040 ff8a78 ffd8c8','7a1c34 a82440 e04658 ff9c94',**k),
     lambda **k:samurai('',b2_,f2,RD,RD,'3a2068 7a4cc8 c0a0ff ece0ff','6c6c98 b4b8d8 e6eafa ffffff',**k),
     lambda **k:samurai('high',b1,f3,RD,NV,'6a3408 d08018 ffd050 fff4b0','4058a8 16204a 283a7c 7894e8',**k)]
KB=hx('0d0a18 1c1832 332d56 6a64a4'); KR=hx('5a0f28 a81e3e d83a50 ff7c80'); KS=hx('2a4c84 5c94d4 98ccf8 dcf2ff'); GR=hx('18141f 3a3450 5c547c 8e86b0'); VIO=hx('241040 4a2a84 7446bc a884ec')
SAM2=[lambda **k:samurai('high',bob,f1,RD,RD,'7a1c4c d84888 ff9cc4 ffe2f0','a84470 e47ca8 ffb0cc ffe2ec',acc='sakura',arm=False,**k),
      lambda **k:samurai('high',bob,f1,NV,NV,'123c7c 2c84d8 7cd4ff dcf8ff','6c74a0 b4bcdc e8ecfc ffffff',acc='band',km=KS,arm=False,**k),
      lambda **k:samurai('',b1,f1,GR,RD,'6a1020 d03048 ff8478 ffd8c8','6c6c98 b4b8d8 e6eafa ffffff',acc='mask',km=KB,arm=False,**k),
      lambda **k:samurai('high',bob,f4,RD,RD,'6a3408 d08018 ffd050 fff4b0','4a2418 7a4028 a86040 dc9c70',acc='moon',km=KB,**k),
      lambda **k:samurai('',b4,f4,VIO,VIO,'341a70 7a48cc c09cff ece0ff','6c3c98 a878d8 d4b0f8 f4e4ff',acc='two',**k),
      lambda **k:samurai('',b1,f1,NV,RD,'145040 28a080 80ecc0 dcfff0','8a5420 d89a3c ffd878 fff4c0',acc='kasa',km=KR,arm=False,**k)]
WIT=[lambda **k:witch(b1,f1,NAV,'341a70 6a3cc8 b090ff e8dcff','4a2c88 7a50c4 a880ee dcc4ff',BLU,**k),
     lambda **k:witch(b4,f4,PUR,'143c80 2c80d0 80d0ff dcf6ff','8a5420 d89a3c ffd878 fff4c0',ROS,**k),
     lambda **k:witch(bob,f2,WIN,'6a1040 c83878 ff98c0 ffe0ee','8c3c68 e080a8 ffb4cc ffe4ee',BLU,**k)]
if __name__=='__main__':
    from PIL import ImageFont; import glob
    F=ImageFont.truetype(glob.glob('/tmp/t/**/Galmuri11-Bold.ttf',recursive=True)[0],32)
    im=Image.new('RGB',(1080,1010),(27,16,51)); d=ImageDraw.Draw(im)
    for j,(fn,t) in enumerate(zip(SAM2,('4 벚꽃 핑크','5 은발 머리띠','6 여우 가면','7 갈색 무장','8 보라 이도류','9 금발 삿갓'))):
            x,y=20+j%3*350,20+j//3*495; d.rectangle((x,y,x+340,y+430),fill=(15,7,32)); b=Image.fromarray(fn()).resize((320,380),0); im.paste(b,(x+10,y+30),b); d.text((x+170,y+458),t,font=F,fill=(255,220,98),anchor='mm')
    im.save('/home/claude/work/사무라이 더 고르기.png')
