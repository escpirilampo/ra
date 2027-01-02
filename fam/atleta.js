/* Quem corre e salta em Saltar Décadas: aos movimentos gravados (parar, andar, dançar) juntam-se uma corrida e um salto, também gravados com atletas.
   Os dados originais são de mocap.cs.cmu.edu, base criada com apoio da NSF (EIA-0196217). */
import * as T from 'three';import {figura as veste} from './gente.js';
const cl=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,Qa=new T.Quaternion(),Qb=new T.Quaternion();let GR=null;
export const gravacoes=async u=>{GR=await(await fetch(u)).json()};
/* rotação de um osso no instante u (0 a 1) da gravação */
function em(c,b,u,laco,o){const a=c.b[b],n=a.length/4,f=laco?((u%1)+1)%1*n:cl(u,0,1)*(n-1),i=Math.floor(f)%n,j=laco?(i+1)%n:Math.min(n-1,i+1);return o.fromArray(a,i*4).slerp(Qb.fromArray(a,j*4),f-Math.floor(f)).normalize()}
const alt=(c,u,laco)=>{const n=c.y.length,f=laco?((u%1)+1)%1*n:cl(u,0,1)*(n-1),i=Math.floor(f)%n,j=laco?(i+1)%n:Math.min(n-1,i+1);return lerp(c.y[i],c.y[j],f-Math.floor(f))};
export const AJ={passada:1.36};
export function atleta(nome,mov='pe',v={}){const o=veste(nome,'pe',v,.2);o.b={};o.c.traverse(x=>{const m=x.isBone&&x.name.replace(/[ .]/g,'_').match(/^Bip0\d_(.+)$/);if(m&&GR.corre.b[m[1]])o.b[m[1]]=x});o.cri=/Child/.test(nome)?.72:1;
 o.fase=Math.random();o.w=0;o.sa=0;o.us=0;if(mov!='pe')o.vai(mov);
 o.pose=(dt,{v=0,ar=0,vy=0,imp=0,viv=1})=>{o.mx.update(dt);const a=cl(v/430,0,1.3);
  /* a cadência vem da distância percorrida, para os pés não escorregarem */const esc=o.g.scale.x*o.cri*AJ.passada;if(v>12&&!ar)o.fase=(o.fase+v/100*dt/(GR.corre.passada*esc*lerp(.62,1,cl(a*1.1,0,1))))%1;
  o.w=lerp(o.w,(ar||v>12?1:0)*viv,Math.min(1,dt*(ar?18:13)));o.sa=lerp(o.sa,ar?1:0,Math.min(1,dt*(ar?17:14)));o.us=ar?lerp(o.us,cl((vy+1150)/2300,0,1),Math.min(1,dt*20)):0;
  if(o.w<.01){o.c.position.y=0;return}const k=cl(a*1.35,.35,1);for(const n in o.b){const b=o.b[n],q=em(GR.corre,n,o.fase,1,Qa);if(o.sa>.01){const s=em(GR.salta,n,o.us,0,QS);q.slerp(s,o.sa)}b.quaternion.slerp(q,o.w*(ar||o.sa>.5?1:k))}
  const yc=alt(GR.corre,o.fase,1)*o.cri*k,base=lerp(yc,Math.min(0,alt(GR.salta,o.us,0))*0,o.sa);o.ag=lerp(o.ag||0,imp>0&&!ar?.05:0,Math.min(1,dt*18));o.c.position.y=(base-o.ag)*o.w};
 return o}
const QS=new T.Quaternion();
