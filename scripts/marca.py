"""Desenha o símbolo: um i minúsculo. O pingo é um círculo e a haste é o ponteiro do mouse, simétrico em torno de um eixo de 60 graus."""
import math
c,s=math.cos(math.radians(60)),math.sin(math.radians(60)); L,F,W=158,178,21   # lado, ponta da cauda, meia largura da cauda
r=33; tx,ty=61,96
P=lambda a,b:(tx+a*c-b*s, ty+a*s+b*c)          # a: ao longo do eixo; b: para o lado
q=math.radians(30); A,B=(L*math.cos(q),L*math.sin(q)),(L*math.cos(q),-L*math.sin(q))
k=lambda w:A[0]-(A[1]-w)/math.tan(q*2)          # a base das abas fica na horizontal e a 120 graus
pts=[P(0,0),P(*A),P(k(W),W),P(F,W),P(F,-W),P(k(W),-W),P(*B)]
corpo='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)+'Z'
cx,cy=tx+r,ty-r+2
pingo=f'M{cx+r} {cy}A{r} {r} 0 1 1 {cx-r} {cy}A{r} {r} 0 1 1 {cx+r} {cy}Z'
xs=[p[0] for p in pts]; ys=[cy-r]+[p[1] for p in pts]; dx=128-(min(xs)+max(xs))/2; dy=128-(min(ys)+max(ys))/2
corpo='M'+'L'.join(f'{x+dx:.1f} {y+dy:.1f}' for x,y in pts)+'Z'; cx+=dx; cy+=dy
pingo=f'M{cx+r:.1f} {cy:.1f}A{r} {r} 0 1 1 {cx-r:.1f} {cy:.1f}A{r} {r} 0 1 1 {cx+r:.1f} {cy:.1f}Z'
E,O='#12131a','#ff9960'
svg=lambda a,b:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="Informática Básica"><title>Informática Básica</title><path fill="{a}" d="{corpo}"/><path fill="{b}" d="{pingo}"/></svg>'
w=lambda n,x:open(n,'w').write(x)
w('docs/marca/simbolo.svg',svg(E,O)); w('docs/marca/simbolo-escuro.svg',svg('#ffffff',O)); w('docs/marca/simbolo-preto.svg',svg('#000','#000'))
ic=lambda rx,k:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><title>Informática Básica</title><rect width="512" height="512" rx="{rx}" fill="{E}"/><g transform="translate({256-128*k:.1f} {256-128*k:.1f}) scale({k})"><path fill="#fff" d="{corpo}"/><path fill="{O}" d="{pingo}"/></g></svg>'
w('docs/marca/icone.svg',ic(116,1.6)); w('app/icon.svg',ic(116,1.86)); w('docs/marca/icone-apple.svg',ic(0,1.45))
w('components/marca.tsx',f'''/** Marca: um i minúsculo em que a haste é o ponteiro do mouse. Desenho em docs/marca, gerado por scripts/marca.py. */
export const CORPO = "{corpo}";
export const PINGO = "{pingo}";
export function Simbolo({{ className, cor = "currentColor", pingo = "{O}" }}: {{ className?: string; cor?: string; pingo?: string }}) {{ return <svg viewBox="0 0 256 256" className={{className}} aria-hidden><path className="marca-corpo" fill={{cor}} d={{CORPO}} /><path className="marca-pingo" fill={{pingo}} d={{PINGO}} /></svg>; }}
''')
print(corpo,pingo)
