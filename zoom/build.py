"""Builds ../index.html, one self-contained page. Also writes dev.html, the same page with test hooks. Run: python3 zoom/build.py"""
import base64,re,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
F=['1core.js','2orbit.js','3city.js','4devices.js','5interface.js','6pixels.js','7silicon.js','8data.js','9atom.js','10ui.js']
img=lambda s:re.sub(r"'img:([\w.]+)'",lambda m:"'data:image/jpeg;base64,"+base64.b64encode(open('img/'+m[1],'rb').read()).decode()+"'",s)
def make(dev):
    js='LOAD.at(.42);\n'+'\n'.join(open(f).read()+(f'\nheat({i-1});' if i else '')+f'\nLOAD.at({.42+.02*(i+1):.2f});await breathe();' if f!=F[-1] else open(f).read() for i,f in enumerate(F))
    js=re.sub(r'/\*FILE:([\w.]+)\*/',lambda m:open(m[1]).read(),js)
    js=re.sub(r"'img:([\w.]+)'",lambda m:"'data:image/jpeg;base64,"+base64.b64encode(open('img/'+m[1],'rb').read()).decode()+"'",js)
    js=re.sub(r'(?m)^//DEV (.*)$',(r'\1' if dev else ''),js)
    w=img(open('0words.js').read());return open('page.html').read().replace('/*SIZE*/1',str(len(w)+len(js))).replace('/*WORDS*/',w).replace('/*JS*/',js)
for n,d in(('dev.html',1),('../index.html',0)):
    s=make(d);open(n,'w').write(s);print(n,len(s)//1024,'KB')
import subprocess,re as _r
h=open('dev.html').read();open('_all.mjs','w').write(h[h.rindex('<script type="module">')+22:h.rindex('</script>')])
e=subprocess.run(['node','--check','_all.mjs'],capture_output=True,text=True).stderr;print([l[:200] for l in e.split('\n') if 'Error' in l] or 'syntax ok');os.remove('_all.mjs')
