# 캐릭터 3명 x 표정 3개(평소, 잭팟, 필살기): python3 tools/heroes/heroes_out.py img/heroes.png
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'team.py')).read().rsplit("if __name__==",1)[0])
def bun(e,m):
    setc('57508c 1d1934 332d54 8d88cf','124652 228e84 78e8c4 ceffe8'); return bunny3(e,m,1)
sam=lambda e,m:SAM2[0](e=e,m=m); wit=lambda e,m:WIT[0](e=e,m=m)
im=Image.new('RGBA',(192,228))
for i,(fn,fr) in enumerate(((sam,((4,1),(5,4),(7,1))),(wit,((4,1),(5,4),(6,3))),(bun,((4,1),(5,4),(6,6))))):
    for j,(e,m) in enumerate(fr): im.paste(Image.fromarray(fn(e,m)),(i*64,j*76))
import sys; im.save(sys.argv[1])
