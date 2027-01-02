/* Regras de «Ponto por Ponto», sem imagem. */
export const COL=8,LIN=4,TOT=COL*LIN,VERSAO=1,PRECO=5;
export const sequencia=(n,du)=>du?({2:'EOECEOD',3:'EOECED',4:'EOECD',5:'EOCD'})[n]:({2:'EOECD',3:'EOCD',4:'EOD',5:'EOD'})[n];
export function nova({n,al,du,seq},r=Math.random){const esp=[];while(esp.length<6){const k=r()*TOT|0;if(!esp.includes(k)&&!esp.some(e=>viz(e).includes(k)))esp.push(k)}return{versao:VERSAO,n,al,du,seq:seq||sequencia(n,du),tr:!!seq,et:0,eq:Array.from({length:n},()=>({b:10,f:[],dev:0})),manta:{},esp,hist:[]}}
export function viz(k){const x=k%COL,y=k/COL|0,o=[];if(x)o.push(k-1);if(x<COL-1)o.push(k+1);if(y)o.push(k-COL);if(y<LIN-1)o.push(k+COL);return o}
export const livres=S=>Array.from({length:TOT},(_,k)=>k).filter(k=>S.manta[k]==null);
/* o maior conjunto de retalhos da mesma equipa cosidos uns aos outros; os que têm coração valem dois */
export function area(S,i){const v=new Set;let m=0,best=[];for(let k=0;k<TOT;k++){if(S.manta[k]!==i||v.has(k))continue;const p=[k],g=[];v.add(k);while(p.length){const a=p.pop();g.push(a);for(const q of viz(a))if(S.manta[q]===i&&!v.has(q)){v.add(q);p.push(q)}}const s=g.reduce((a,b)=>a+(S.esp.includes(b)?2:1),0);if(s>m){m=s;best=g}}return{n:m,g:best}}
export const retalhos=(S,i)=>Object.values(S.manta).filter(x=>x===i).length;
export const ordem=(S,d=0)=>Array.from({length:S.n},(_,k)=>(k+S.et+d)%S.n);
/* estimativa: dentro da margem ganha o dobro do que apostou; fora, perde a aposta; a mais próxima ganha um retalho */
export function contaEst(S,item,p){const ds=p.map(x=>Math.abs(x.v-item.v)),mn=Math.min(...ds);return p.map((x,k)=>{const d=Math.abs(x.v-item.v),ok=d<=item.m+1e-9,per=Math.abs(d-mn)<1e-9;return{i:x.i,ok,per,g:aposta(S,x.i,x.b,ok),d}}).map(r=>(r.per&&S.eq[r.i].dev++,r))}
export function aposta(S,i,b,ok){const e=S.eq[i],g=ok?b*2:-Math.min(b,e.b);e.b+=g;return g}
/* cada voto vale 2 botões; a explicação mais votada, se não houver empate, vale também um retalho */
export function contaVotos(S,v){const c=Array(S.n).fill(0);v.forEach(j=>{if(j!=null)c[j]++});c.forEach((q,i)=>S.eq[i].b+=q*2);const m=Math.max(...c),t=c.map((q,i)=>i).filter(i=>c[i]===m&&m>0);const so=S.n>2&&t.length===1?t[0]:null;if(so!=null)S.eq[so].dev++;return{c,so}}
export const podeCoser=(S,i)=>livres(S).length>0&&(S.eq[i].dev>0||S.eq[i].b>=PRECO);
export function cose(S,i,k){const e=S.eq[i];if(e.dev>0)e.dev--;else e.b-=PRECO;S.manta[k]=i}
export const classifica=S=>Array.from({length:S.n},(_,i)=>({i,a:area(S,i).n,r:retalhos(S,i),b:S.eq[i].b})).sort((x,y)=>y.a-x.a||y.r-x.r||y.b-x.b);
/* ordenar: a posição está certa se o cartão fica entre os vizinhos certos */
export const certoOrd=(fila,c,pos)=>(pos===0||fila[pos-1].v<=c.v)&&(pos===fila.length||c.v<=fila[pos].v);
export const sitioOrd=(fila,c)=>{let k=0;while(k<fila.length&&fila[k].v<=c.v)k++;return k};
