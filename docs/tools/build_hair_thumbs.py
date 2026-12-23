from PIL import Image
A=r'C:\Users\khb00\Desktop\한국어 공부 게임\assets'
N=21; S=88
sh=Image.new('RGBA',(N*S,S),(0,0,0,0))
for i in range(N):
    p=A+(r'\hero-f-0.png' if i==0 else rf'\hair\f{i:02d}-0.png')
    im=Image.open(p).convert('RGBA').crop((10,4,240,234)).resize((S,S),Image.LANCZOS)
    sh.alpha_composite(im,(i*S,0))
sh=sh.quantize(colors=200,method=Image.FASTOCTREE,dither=Image.NONE)
sh.save(A+r'\hair\thumbs.png',optimize=True)
bg=Image.new('RGBA',(N*S,S),(190,220,250,255)); bg.alpha_composite(Image.open(A+r'\hair\thumbs.png').convert('RGBA'))
bg.convert('RGB').save(r'C:\Users\khb00\AppData\Local\Temp\claude\s\241012737525\scratchpad\thumbs_view.png')
