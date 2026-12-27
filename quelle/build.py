import glob
s=open('engine.html').read()
c='\n'.join(open(f).read() for f in sorted(glob.glob('src/*.js')))
s=s.replace('/*@@CONTENT@@*/',c)
# neues Layout (Farben von Passo passo)
s=s.replace('</style>',open('pp.css').read()+'\n</style>',1)
assert '<html lang="de">' in s
s=s.replace('<html lang="de">','<html lang="de" class="pp">',1)
open('index.html','w').write(s)
print('built',len(s))
