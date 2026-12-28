"""보스 방: 원래 지하감옥 그림을 다른 스테이지와 같은 크기로 늘린다"""
from PIL import Image
st=Image.open('img/stage.png').convert('RGB'); wl=Image.open('img/wall.png').convert('RGB'); im=Image.new('RGB',(208,300))
for y in range(145-64*3,300,64):
    for x in range(0,208,64): im.paste(wl,(x,y))
im.paste(st,(0,145)); im.quantize(128,dither=0).save('img/z/s8.png',optimize=True); wl.quantize(64,dither=0).save('img/z/w8.png',optimize=True)
