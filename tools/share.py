"""공유 미리보기 1200x630(300x158의 4배): python3 tools/share.py  (tools/ui.py, heroes 먼저)"""
import os
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__)); I=lambda n:Image.open(os.path.join(D,'../img',n)).convert('RGBA')
im=Image.new('RGBA',(300,158),(12,8,14,255)); st=I('stage.png')
for x in(-162,46,254): im.paste(st,(x,8),st)
w=I('wall.png'); [im.paste(w.crop((0,56,64,64)),(x,0)) for x in range(-10,300,64)]
p=I('poses.png'); 
for (c,r),x in (((1,0),-6),((1,1),94),((1,2),190)): a=p.crop((c*112,r*96,c*112+112,r*96+96)); im.alpha_composite(a,(max(0,x),55),(max(0,-x),0))
from PIL import ImageFont,ImageDraw
import glob
f=ImageFont.truetype((glob.glob('/tmp/t/**/Galmuri11-Bold.ttf',recursive=True)+[''])[0],36); t=Image.new('L',(300,60)); ImageDraw.Draw(t).text((150,28),'REIN SLOTS',font=f,fill=255,anchor='mm'); t=t.point(lambda v:255 if v>120 else 0)
for dx,dy,c in [(x,y,(12,8,14)) for x in(-2,0,2) for y in(-2,0,2,4,6)]+[(0,2,(122,68,22)),(0,0,(255,224,122))]: im.paste(Image.new('RGBA',t.size,(*c,255)),(dx,2+dy),t)
im.resize((1200,632),0).crop((0,0,1200,630)).convert('RGB').save(os.path.join(D,'../icons/share.png'))
