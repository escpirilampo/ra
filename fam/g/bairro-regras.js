/* Regras de «Porta a Porta», sem imagem: servem o jogo e as partidas simuladas. */
import {FAM,SIT,serve} from './bairro-dados.js';
export const COL=6,LIN=3,PRACA=[8,9],VERSAO=1;
export const LOTES=Array.from({length:COL*LIN},(_,i)=>i).filter(i=>!PRACA.includes(i));
export const perto=(a,b)=>a!==b&&Math.abs(a%COL-b%COL)<2&&Math.abs((a/COL|0)-(b/COL|0))<2;
export const preco=i=>PRACA.some(p=>perto(i,p))?(i%COL==2||i%COL==3?3:2):i%COL==0||i%COL==5?1:2;
export const sequencia=(n,du)=>du?({2:'MSAMSAMS',3:'MSAMS',4:'MSAM',5:'MSA'})[n]:({2:'MSAMS',3:'MSA',4:'MSA',5:'MA'})[n];
export function nova({n,al,du,seq},r=Math.random){const e=['E','S','J','P','D','M'],bar=a=>{for(let i=a.length;i>1;){const j=r()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};bar(e);const casa={};
 /* quatro serviços à partida, um em cada canto do bairro */
 const g=bar([[1,7],[4,10],[13,14],[15,16]]);g.forEach((z,i)=>{const l=z[r()*z.length|0];casa[l]={e:e[i]}});
 return{versao:VERSAO,n,al,du,seq:seq||sequencia(n,du),tr:!!seq,et:0,vz:0,casa,falta:e.slice(4),eq:Array.from({length:n},()=>({t:4,h:4,p:0,f:[],casas:[]})),luz:[],mm:{},ordem:0}}
export const livres=S=>LOTES.filter(l=>!S.casa[l]);
/* quem começa muda de etapa para etapa */
export const daVez=S=>(S.vz+S.et)%S.n;
export const servidas=(S,l,fam)=>FAM[fam].q.filter(q=>Object.keys(S.casa).some(k=>S.casa[k].e==q&&perto(+k,l)));
export function custo(S,i,l){const c=preco(l),t=S.eq[i].t,m=Math.min(...livres(S).map(preco));return t<m&&c==m?t:c}
export function comecaEtapa(S){const k=S.seq[S.et];S.mm={k,n:0,ok:0};S.vz=0;if(S.et>0)S.eq.forEach(e=>{e.t+=1;e.h+=1})}
export const pode=(S,i,o)=>S.eq[i].t>=o.b&&S.eq[i].h>=o.h;
export function placa(S,i,certo){const e=S.eq[i];if(certo){e.p+=2;e.t+=2}else{S.mm.er=(S.mm.er||0)+1;e.t=Math.max(0,e.t-1)}}
export function constroi(S,i,l,fam){const e=S.eq[i],c=custo(S,i,l),q=servidas(S,l,fam);e.t-=c;S.casa[l]={q:i,fam,n:++S.ordem};e.casas.push(l);e.p+=q.length*2;S.mm.n++;S.mm.nec=(S.mm.nec||0)+q.length;if(Object.keys(S.casa).some(k=>S.casa[k].fam!=null&&+k!==l&&perto(+k,l)&&FAM[S.casa[k].fam].o[0]!==FAM[fam].o[0]))S.mm.viz=(S.mm.viz||0)+1;return q}
/* o argumento convence quando pelo menos metade dos votos é favorável */
export function voto(S,i,v){const s=v.filter(x=>x[1]).length,ok=s*2>=v.length;if(ok){S.eq[i].p+=3;S.mm.ok++}S.mm.tot=(S.mm.tot||0)+1;return{s,ok}}
export function responde(S,i,o){const e=S.eq[i];e.t-=o.b;e.h-=o.h;e.p+=o.p}
export const META=n=>Math.ceil(n*1.5);
export function ergue(S,tipo,l){S.casa[l]={e:tipo};S.falta=S.falta.filter(x=>x!==tipo);const g=[];for(const k in S.casa){const c=S.casa[k];if(c.fam!=null&&perto(+k,l)&&FAM[c.fam].q.includes(tipo)){S.eq[c.q].p+=2;g.push([+k,c.q])}}return g}
export function objetivo(S,et=S.et){const k=S.seq[et],v=S.seq.slice(0,et+1).split('').filter(x=>x==k).length,N=S.n;return({M:[['Perto do que faz falta',`As casas novas têm de ficar, no total, ao lado de pelo menos ${N} dos serviços de que as famílias precisam.`,N,'nec'],['Vizinhança variada',`Pelo menos ${Math.max(1,N-1)} casas novas têm de ter como vizinha uma família de outra forma.`,Math.max(1,N-1),'viz'],['Perto do que faz falta',`As casas novas têm de ficar, no total, ao lado de pelo menos ${N} dos serviços de que as famílias precisam.`,N,'nec']][v-1],S:[['Argumentos que convencem',`Pelo menos ${Math.max(1,N-1)} equipas têm de convencer as outras com o que dizem.`,Math.max(1,N-1),'ok'],['Guardar horas para amanhã',`No fim da etapa, as equipas têm de ter, todas juntas, pelo menos ${N+1} horas guardadas.`,N+1,'hor'],['Todas convencem',`As ${N} equipas têm de convencer as outras com o que dizem.`,N,'ok']][v-1],A:[['Construir em conjunto',`As equipas têm de juntar ${META(N)} horas para erguer um serviço novo.`,1,'obra']][0]})[k]}
export const valorObj=(S,o)=>o[3]=='hor'?S.eq.reduce((a,e)=>a+e.h,0):S.mm[o[3]]||0;
export function fechaEtapa(S){const o=objetivo(S),v=valorObj(S,o);S.luz[S.et]=v>=o[2]?1:0;return{o,v,ok:!!S.luz[S.et]}}
export const precisas=S=>Math.max(1,S.seq.length-1);
export const ganhou=S=>S.luz.reduce((a,b)=>a+b,0)>=precisas(S);
/* situação que sirva a uma casa da equipa; se a equipa não tiver casas, usa uma de outra equipa ou uma família de passagem */
export function escolheSit(S,i,tiraSit){const c=S.eq[i].casas.length?S.eq[i].casas:Object.keys(S.casa).filter(k=>S.casa[k].fam!=null).map(Number),u=S.usadas||(S.usadas=[]),l=c.length?c[(S.et+S.vz)%c.length]:null,f=l==null?null:S.casa[l].fam,ser=p=>k=>!u.includes(k)&&(f==null?SIT[k].g=='*':serve(SIT[k],FAM[f])&&(p?SIT[k].g!='*':true));let k=tiraSit(ser(Math.random()<.85));if(!ser(false)(k))k=SIT.findIndex((_,j)=>ser(false)(j));if(k<0)k=SIT.findIndex(s=>f==null?s.g=='*':serve(s,FAM[f]));u.push(k);return[l,k]}
