/* Pessoas do Regresso à Aldeia: aos movimentos gravados (parar, andar, dançar) juntam-se a corrida, o salto e a queda, calculados osso a osso. */
import * as T from 'three';import {pessoa} from '../deposito/gente.js';
const Q=new T.Quaternion(),Z=new T.Vector3(0,0,1),Y=new T.Vector3(0,1,0),X=new T.Vector3(1,0,0),cl=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const NO=['L_Thigh','R_Thigh','L_Calf','R_Calf','L_Foot','R_Foot','L_UpperArm','R_UpperArm','L_Forearm','R_Forearm','Spine1','Spine2','Head'];
export function figura(nome,mov='pe'){const o=pessoa(nome,'pe',.2);o.b={};o.c.traverse(x=>{for(const n of NO)if(x.name.replace(/[ .]/g,'_').endsWith('_'+n)&&/^Bip/.test(x.name))o.b[n]=x;if(/^Bip0\d$/.test(x.name))o.raiz=x});
 o.base={};for(const n in o.b)o.base[n]=o.b[n].quaternion.clone();o.ry=o.raiz.position.clone();o.fase=Math.random()*6;o.w=0;o.pa={};if(mov!='pe')o.vai(mov);
 /* graus de flexão de cada articulação, da corrida ao salto */
 o.pose=(dt,{v=0,ar=0,vy=0,imp=0,viv=1})=>{o.mx.update(dt);const a=cl(v/430,0,1.2);o.fase+=dt*(4.5+a*8.2)*(a>.04?1:0);const f=o.fase,s=Math.sin(f),c=Math.cos(f),g={};
  const pr=(u)=>{/* uma perna: u é a fase */const q=Math.sin(u),k=Math.cos(u);return[q*(26+26*a)+8*a,18+Math.max(0,k)*(50+42*a)+8*a,-q*12]};const L=pr(f),R=pr(f+Math.PI);
  if(!ar){g.L_Thigh=L[0];g.L_Calf=L[1];g.L_Foot=L[2];g.R_Thigh=R[0];g.R_Calf=R[1];g.R_Foot=R[2];g.L_UpperArm=-s*(22+26*a);g.R_UpperArm=s*(22+26*a);g.L_Forearm=48+40*a-s*12;g.R_Forearm=48+40*a+s*12;g.tr=6+9*a;g.alt=Math.abs(c)*.045*a-.02}
  else{const u=cl(vy/900,-1,1),cima=vy<0;g.L_Thigh=lerp(70,34,(u+1)/2);g.L_Calf=lerp(84,40,(u+1)/2);g.R_Thigh=lerp(-16,14,(u+1)/2);g.R_Calf=lerp(52,26,(u+1)/2);g.L_Foot=g.R_Foot=cima?-18:-6;g.L_UpperArm=lerp(34,70,(u+1)/2);g.R_UpperArm=lerp(-40,62,(u+1)/2);g.L_Forearm=60;g.R_Forearm=66;g.abre=lerp(18,52,(u+1)/2);g.tr=cima?10:3;g.alt=0}
  if(imp>0&&!ar){g.L_Thigh+=22;g.R_Thigh+=22;g.L_Calf+=46;g.R_Calf+=46;g.alt-=.1;g.tr+=10}
  const alvo=ar||a>.04||imp>0?1:0;o.w=lerp(o.w,alvo*viv,Math.min(1,dt*(ar?16:12)));const w=o.w;if(w<.01)return;
  for(const k of['L_Thigh','R_Thigh','L_Calf','R_Calf','L_Foot','R_Foot','L_UpperArm','R_UpperArm','L_Forearm','R_Forearm','abre','tr','alt']){const q=g[k]||0;o.pa[k]=o.pa[k]==null?q:lerp(o.pa[k],q,Math.min(1,dt*26))}const p=o.pa,r=Math.PI/180;
  const gira=(n,ang,ab=0)=>{const b=o.b[n];if(!b)return;const q=o.base[n].clone().multiply(Q.setFromAxisAngle(Z,ang*r));if(ab)q.multiply(Q.setFromAxisAngle(Y,ab*r));b.quaternion.slerp(q,w)};
  gira('L_Thigh',SG.coxa*p.L_Thigh);gira('R_Thigh',SG.coxa*p.R_Thigh);gira('L_Calf',SG.perna*p.L_Calf);gira('R_Calf',SG.perna*p.R_Calf);gira('L_Foot',SG.pe*p.L_Foot);gira('R_Foot',SG.pe*p.R_Foot);gira('L_UpperArm',SG.braco*p.L_UpperArm,SG.abre*p.abre);gira('R_UpperArm',SG.braco*p.R_UpperArm,-SG.abre*p.abre);gira('L_Forearm',SG.ante*p.L_Forearm);gira('R_Forearm',SG.ante*p.R_Forearm);gira('Spine1',SG.tronco*p.tr*.6);gira('Spine2',SG.tronco*p.tr*.4);
  o.c.position.y=p.alt*w*1.1};
 return o}
export const SG={coxa:1,perna:-1,pe:1,braco:1,ante:-1,abre:1,tronco:-1};
