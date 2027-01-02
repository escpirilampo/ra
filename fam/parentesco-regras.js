/* Bodas de Ouro: pessoas, laços e regras do jogo, sem desenho. Assim também se pode testar sozinho. */
const shuf=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},cl=(v,a,b)=>v<a?a:v>b?b:v,ler=t=>t.trim().split('\n').map(l=>l.split('|').map(s=>s.trim()));
/* m mulher, h homem, r rapariga, z rapaz */
export const LACO={sangue:'Consanguinidade',afin:'Afinidade',adoc:'Adoção',casa:'Casamento'};
export const S1=ler(`
Rui|h|sangue|O Rui e a Inês são filhos dos mesmos pais.|Inês|São irmãos. Descendem dos mesmos pais.
Amélia|m|sangue|A Amélia é a mãe da mãe da Inês.|Inês|É avó da Inês. A Inês descende dela.
Laura|r|sangue|A Laura é filha do irmão da Inês.|Inês|É sobrinha. Ambas descendem dos pais da Inês.
Duarte|h|sangue|O Duarte é irmão da mãe da Inês.|Inês|É tio. Ambos descendem dos avós da Inês.
Sara|m|sangue|A mãe da Sara e a mãe da Inês são irmãs.|Inês|São primas direitas. Têm os mesmos avós maternos.
Vasco|z|sangue|O Vasco é neto de uma irmã do pai da Inês.|Inês|Ambos descendem dos avós paternos da Inês.
Joaquim|h|sangue|O Joaquim é o pai do pai da Inês.|Inês|É avô da Inês. A Inês descende dele.
Clara|r|sangue|A Inês deu à luz a Clara há nove anos.|Inês|É filha da Inês e descende dela.
Marta|m|afin|A Marta é casada com o irmão da Inês.|Inês|É cunhada. O casamento liga a Marta aos parentes do marido.
Helena|m|afin|A Helena é a mãe do marido da Inês.|Inês|É sogra. O casamento liga a Inês aos parentes do marido.
Artur|h|afin|O Artur é o pai do marido da Inês.|Inês|É sogro. O casamento liga a Inês aos parentes do marido.
Nuno|h|afin|O Nuno é irmão do marido da Inês.|Inês|É cunhado. O casamento liga a Inês aos parentes do marido.
Mariana|r|afin|O marido da Inês já tinha uma filha, a Mariana.|Inês|É enteada. O casamento liga a Inês à filha do marido.
Filipe|h|afin|O Filipe é casado com a tia da Inês.|Inês|É tio por afinidade. O casamento liga-o aos parentes da mulher.
Teresa|m|afin|A Teresa é irmã do marido da Inês.|Inês|É cunhada. O casamento liga a Inês aos parentes do marido.
Tomás|z|adoc|O tribunal decidiu que o Tomás passou a ser filho da Inês.|Inês|A adoção faz-se por decisão do tribunal. O Tomás é filho, como qualquer outro.
Leonor|m|adoc|A Leonor tornou-se filha da Amélia por decisão do tribunal.|Amélia|A adoção cria um laço de filha sem precisar de sangue comum.
Rafael|h|adoc|O Duarte adotou o Rafael quando ele era bebé.|Duarte|A adoção fez do Rafael filho do Duarte.
Íris|r|adoc|A Sara foi a tribunal adotar a Íris.|Sara|A adoção fez da Íris filha da Sara.
Simão|z|adoc|O Nuno e o Hugo são os pais adotivos do Simão.|Nuno|A adoção fez do Simão filho do Nuno e do Hugo.
Tiago|h|casa|O Tiago é o marido da Inês.|Inês|Entre marido e mulher, o laço é o casamento.
Hugo|h|casa|O Hugo e o Nuno são marido e marido.|Nuno|Entre cônjuges, o laço é o casamento.
Olga|m|casa|A Olga é a mulher do Duarte.|Duarte|Entre marido e mulher, o laço é o casamento.
Carla|m|casa|A Carla e a Sara casaram no registo civil.|Sara|Entre cônjuges, o laço é o casamento.
Jorge|h|casa|O Jorge é o marido da Leonor.|Leonor|Entre marido e mulher, o laço é o casamento.
`).map(l=>({nome:l[0],mod:l[1],k:l[2],txt:l[3],com:l[4],exp:l[5]}));
export const S3=ler(`
Lúcia|m|1|A Lúcia é a mãe da Inês.|Uma geração para cima. 1.º grau.
Manuel|h|1|O Manuel é o pai da Inês.|Uma geração para cima. 1.º grau.
Clara|r|1|A Clara é filha da Inês.|Uma geração para baixo. 1.º grau.
Tomás|z|1|O Tomás é filho da Inês.|Uma geração para baixo. 1.º grau.
Amélia|m|2|A Amélia é avó da Inês.|Duas gerações para cima. 2.º grau.
Joaquim|h|2|O Joaquim é avô da Inês.|Duas gerações para cima. 2.º grau.
Rui|h|2|O Rui é irmão da Inês.|Sobe 1 até aos pais e desce 1 até ao irmão. 2.º grau.
Sofia|m|2|A Sofia é irmã da Inês.|Sobe 1 até aos pais e desce 1 até à irmã. 2.º grau.
Duarte|h|3|O Duarte é tio da Inês.|Sobe 2 até aos avós e desce 1 até ao tio. 3.º grau.
Alice|m|3|A Alice é tia da Inês.|Sobe 2 até aos avós e desce 1 até à tia. 3.º grau.
Laura|r|3|A Laura é sobrinha da Inês.|Sobe 1 até aos pais e desce 2 até à sobrinha. 3.º grau.
Gil|z|3|O Gil é sobrinho da Inês.|Sobe 1 até aos pais e desce 2 até ao sobrinho. 3.º grau.
Sara|m|4|A Sara é prima direita da Inês.|Sobe 2 até aos avós e desce 2 até à prima. 4.º grau.
Xavier|h|4|O Xavier é primo direito da Inês.|Sobe 2 até aos avós e desce 2 até ao primo. 4.º grau.
Olívia|m|4|A Olívia é irmã da avó da Inês.|Sobe 3 até aos bisavós e desce 1. 4.º grau.
Abel|h|4|O Abel é irmão do avô da Inês.|Sobe 3 até aos bisavós e desce 1. 4.º grau.
Eva|r|4|A Eva é neta do irmão da Inês.|Sobe 1 até aos pais e desce 3. 4.º grau.
Vasco|z|4|O Vasco é neto da irmã da Inês.|Sobe 1 até aos pais e desce 3. 4.º grau.
`).map(l=>({nome:l[0],mod:l[1],k:l[2],txt:l[3],com:'Inês',exp:l[4]}));
/* a árvore da etapa 2: posição no relvado, pais e pistas */
export const ARV={avoaM:{x:-7.6,z:-4.8,mod:'m',t:['A mãe da mãe da Inês.','A avó materna da Inês.'],e:'É a avó materna. Linha reta, 2.º grau.'},avoM:{x:-5.2,z:-4.8,mod:'h',t:['O pai da mãe da Inês.','O avô materno da Inês.'],e:'É o avô materno. Linha reta, 2.º grau.'},avoaP:{x:4.2,z:-4.8,mod:'m',t:['A mãe do pai da Inês.','A avó paterna da Inês.'],e:'É a avó paterna. Linha reta, 2.º grau.'},avoP:{x:6.6,z:-4.8,mod:'h',t:['O pai do pai da Inês.','O avô paterno da Inês.'],e:'É o avô paterno. Linha reta, 2.º grau.'},
 tio:{x:-9.6,z:-1.5,mod:'h',t:['O irmão da mãe da Inês.','O tio materno da Inês.','O filho da avó materna da Inês.'],e:'É o tio materno. Linha colateral, 3.º grau.'},mae:{x:-2.9,z:-1.5,mod:'m',t:['A filha da avó materna da Inês.','A irmã do tio materno da Inês.'],e:'É a mãe. Linha reta, 1.º grau.'},pai:{x:1.9,z:-1.5,mod:'h',t:['O filho da avó paterna da Inês.','O irmão da tia paterna da Inês.'],e:'É o pai. Linha reta, 1.º grau.'},tia:{x:8.8,z:-1.5,mod:'m',t:['A irmã do pai da Inês.','A tia paterna da Inês.','A filha do avô paterno da Inês.'],e:'É a tia paterna. Linha colateral, 3.º grau.'},
 primo:{x:-9.6,z:1.8,mod:'h',t:['O filho do irmão da mãe da Inês.','O primo direito do lado da mãe.'],e:'É primo direito. Linha colateral, 4.º grau.'},ines:{x:-2.9,z:1.8,mod:'m',eu:1,t:[],e:'É a própria Inês.'},irmao:{x:1.9,z:1.8,mod:'h',t:['O outro filho dos pais da Inês.','O irmão da Inês.'],e:'É o irmão. Linha colateral, 2.º grau.'},prima:{x:8.8,z:1.8,mod:'m',t:['A filha da irmã do pai da Inês.','A prima direita do lado do pai.'],e:'É prima direita. Linha colateral, 4.º grau.'},
 filhap:{x:-9.6,z:5,mod:'r',t:['A filha do primo direito da Inês.','A neta do tio materno da Inês.'],e:'É filha de um primo direito. Linha colateral, 5.º grau.'},filha:{x:-2.9,z:5,mod:'r',t:['A neta da mãe da Inês.','A sobrinha do irmão da Inês.'],e:'É a filha da Inês. Linha reta, 1.º grau.'},sobr:{x:1.9,z:5,mod:'z',t:['O filho do irmão da Inês.','O neto do pai da Inês.'],e:'É o sobrinho. Linha colateral, 3.º grau.'}};
/* ligações desenhadas no chão: casais e descendência */
export const CASAIS=[['avoaM','avoM'],['avoaP','avoP'],['mae','pai']],DESC=[[['avoaM','avoM'],['tio','mae']],[['avoaP','avoP'],['pai','tia']],[['mae','pai'],['ines','irmao']],[['tio'],['primo']],[['tia'],['prima']],[['primo'],['filhap']],[['ines'],['filha']],[['irmao'],['sobr']]];
export const S4=ler(`
Marta|m|Sou casada com o irmão da Inês.|a cunhada da Inês|A mulher do irmão é cunhada.
Helena|m|Sou a mãe do marido da Inês.|a sogra da Inês|A mãe do marido é sogra.
Alice|m|Sou irmã do pai da Inês.|a tia da Inês|A irmã do pai é tia.
Sara|m|O meu pai e a mãe da Inês são irmãos.|a prima direita da Inês|Filhas de irmãos são primas direitas.
Artur|h|Sou o pai do marido da Inês.|o sogro da Inês|O pai do marido é sogro.
Nuno|h|Sou irmão do marido da Inês.|o cunhado da Inês|O irmão do marido é cunhado.
Duarte|h|Sou irmão da mãe da Inês.|o tio da Inês|O irmão da mãe é tio.
Rui|h|A Inês e eu temos os mesmos pais.|o irmão da Inês|Quem tem os mesmos pais é irmão.
Laura|r|O meu pai é irmão da Inês.|a sobrinha da Inês|A filha do irmão é sobrinha.
Mariana|r|O meu pai casou com a Inês. A minha mãe é outra pessoa.|a enteada da Inês|A filha do marido, de outra relação, é enteada.
Tomás|z|Um tribunal decidiu que a Inês é minha mãe.|o filho adotivo da Inês|A decisão do tribunal criou o laço de adoção.
Vasco|z|O meu avô é irmão da Inês.|o sobrinho-neto da Inês|O neto do irmão é sobrinho-neto.
`).map(l=>({nome:l[0],mod:l[1],txt:l[2],quer:l[3],exp:l[4]}));
/* ---------- o recinto ---------- */
export const PORT={x:-12.6,z:.6},FILA=[[-10.6,.6],[-10.6,-1.6],[-10.6,2.8]],MESAS=[[-3.4,-3.3],[4.6,-3.7],[-2.9,3.4],[6,3]],BOLO={x:9.3,z:4.9},FOTO={x:0,z:-4.9},LIM=[-12.4,11.6,-6.1,6.2];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export class Festa{
 constructor(n){this.n=n;this.t=0;this.ev=[];this.it=0;this.feito=false;this.foi=0;this.tr=[];const J=this.J={x:n==1?6.6:n==3?0:-7.4,z:n==1?5.2:n==3?-1.4:.6,vx:0,vz:0,ang:0,tonto:0,mov:0};this.alvo=null;this.dir=null;this.leva=null;this.obst=[];this.mov=[];this.rega=[];this.sent=[0,0,0,0];
  const pat=(t,pts,v,o={})=>this.mov.push({t,pts,v,i:1,x:pts[0][0],z:pts[0][1],ang:0,re:0,...o});
  if(n==0||n==2){for(const[x,z]of MESAS)this.obst.push([x,z,2.05]);this.obst.push([-13,-2.6,.9],[-13,3.8,.9]);this.mesas=n==0?shuf(Object.keys(LACO)):['1','2','3','4'];const T=n==0?S1:S3,ks=n==0?Object.keys(LACO):['1','2','3','4'];let L=[];for(const k of ks)L.push(...shuf(T.filter(p=>p.k==k)).slice(0,2));this.fila=shuf(L);this.total=8;this.esp=[];this.prox=.3;this.pac=n==0?44:36;
   pat('emp',[[10.4,-.3],[-7.6,-.3]],n==0?2.1:2.5);if(n==0)pat('cao',[[1,-6],[1,5.6],[9.6,5.8],[9.8,-5.9]],3.1);else{pat('emp',[[.9,5.8],[.9,-5.9]],2.2);this.rega=[{x:-6.9,z:-3.9,r:1.9,f:0},{x:-6.6,z:4.2,r:1.9,f:3},{x:9.9,z:-.4,r:1.9,f:1.5},{x:1,z:.9,r:1.5,f:4.5}]}}
  if(n==1){for(const k in ARV)this.obst.push([ARV[k].x,ARV[k].z,.55]);this.obst.push([BOLO.x,BOLO.z+.5,.95]);this.ped=shuf(Object.keys(ARV).filter(k=>!ARV[k].eu)).slice(0,6).map(k=>({k,txt:ARV[k].t[Math.random()*ARV[k].t.length|0]}));this.total=6;this.gelo=0;this.der=30;
   pat('cri0',[[-11.2,-3.1],[10.8,-3.1]],3.4);pat('cri1',[[10.8,.2],[-11.2,.2]],3);pat('cao',[[-11.2,3.4],[7.4,3.4]],3.8)}
  if(n==3){this.obst.push([0,-6.4,3.1]);this.gente=shuf(S4);/* dos dois sexos e idades misturados, sem dois pedidos iguais */this.gente=this.gente.slice(0,9).map((p,i)=>{const a=i/9*6.283+.3,x=Math.cos(a)*(i%2?8.6:5.6)+.3,z=Math.sin(a)*(i%2?4.3:3)+1;return{...p,x:cl(x,-11,10.6),z:cl(z,-3.6,5.6),hx:x,hz:z,ang:0,pau:Math.random()*3,ax:x,az:z,onde:'jardim'}});this.ped=shuf(this.gente).slice(0,6);this.total=6;this.sol=100;pat('emp',[[11,2.4],[-11.6,2.4]],2.3);pat('cao',[[-9,-3.4],[-3.4,5.8],[5,-1],[10,5.6]],3)}
  this.tot=this.total}
 e(k,o){this.ev.push([k,o])}
 /* o que o botão faria agora */
 acao(){const J=this.J;if(this.feito||J.tonto>0)return null;if(this.n==0||this.n==2){if(!this.leva)return null;let m=-1,d=3.15;MESAS.forEach((q,i)=>{const e=Math.hypot(q[0]-J.x,q[1]-J.z);if(e<d){d=e;m=i}});return m<0?null:{t:'sentar',i:m}}
  if(this.n==1){if(!this.gelo)return null;let b=null,d=1.75;for(const k in ARV){const e=dist(ARV[k],J);if(!ARV[k].eu&&e<d){d=e;b=k}}return b?{t:'dar',k:b}:null}
  if(this.leva)return null;let b=null,d=1.9;for(const g of this.gente)if(g.onde=='jardim'){const e=dist(g,J);if(e<d){d=e;b=g}}return b?{t:'chamar',g:b}:null}
 age(){const a=this.acao();if(!a)return;if(a.t=='sentar'){const g=this.leva,c=this.mesas[a.i]==g.k;if(c){g.onde='mesa';g.m=a.i;g.lu=this.sent[a.i]++;this.it++;this.leva=null;this.e('certo',{g,exp:g.exp,i:a.i,bon:Math.round(50*g.pac/this.pac)})}else{g.pac=Math.max(g.pac,16);this.e('errado',{g,i:a.i,exp:this.n==0?`${g.nome} e ${g.com} estão ligados por ${LACO[g.k].toLowerCase()}. Leve à mesa certa.`:`${g.exp} Leve à mesa certa.`})}}
  if(a.t=='dar'){const p=this.ped[this.it];if(a.k==p.k){this.gelo=0;this.it++;this.e('certo',{k:a.k,exp:ARV[a.k].e,bon:Math.round(50*this.der/30)})}else this.e('errado',{k:a.k,exp:`${ARV[a.k].e.split('.')[0]}. A pista pede outra pessoa.`})}
  if(a.t=='chamar'){const p=this.ped[this.it];if(a.g===p){a.g.onde='segue';this.leva=a.g;this.e('vem',{g:a.g,exp:a.g.exp})}else this.e('errado',{g:a.g,exp:`${a.g.exp} A fotografia precisa de ${p.quer}.`})}
  if(this.it>=this.total&&!this.feito){this.feito=true;this.e('fim')}}
 passo(dt){if(this.feito)return this.sai();this.t+=dt;const J=this.J;
  if(J.tonto>0){J.tonto-=dt;J.mov=0}else{let dx=0,dz=0;if(this.dir){dx=this.dir[0];dz=this.dir[1]}else if(this.alvo){dx=this.alvo.x-J.x;dz=this.alvo.z-J.z;const d=Math.hypot(dx,dz);if(d<.12){this.alvo=null;dx=dz=0}else{dx/=d;dz/=d}}
   const v=5.6;J.mov=dx||dz?1:0;if(J.mov){const ox=J.x,oz=J.z;J.x+=dx*v*dt;J.z+=dz*v*dt;for(const[x,z,r]of this.obst){const ex=J.x-x,ez=J.z-z,d=Math.hypot(ex,ez),R=r+.35;if(d<R&&d>.001){const nx=ex/d,nz=ez/d;J.x=x+nx*R;J.z=z+nz*R;/* contorna em vez de ficar preso */const s=nx*dz-nz*dx,lado=Math.abs(s)>.04?Math.sign(s):1,fr=-(nx*dx+nz*dz);if(fr>.3){J.x+=-nz*lado*v*dt*.8*fr;J.z+=nx*lado*v*dt*.8*fr}}}
     J.x=cl(J.x,LIM[0],LIM[1]);J.z=cl(J.z,LIM[2],LIM[3]);const mx=J.x-ox,mz=J.z-oz;if(Math.hypot(mx,mz)<v*dt*.1&&this.alvo){this.pres=(this.pres||0)+dt;if(this.pres>.35){this.alvo=null;this.pres=0}}else this.pres=0;J.ang=Math.atan2(dx,dz);this.tr.push([J.x,J.z]);if(this.tr.length>400)this.tr.shift()}}
  /* quem segue anda pelo rasto */if(this.leva){const g=this.leva;let a=1.25,i=this.tr.length-1,px=J.x,pz=J.z;while(i>0){const q=this.tr[i],d=Math.hypot(q[0]-px,q[1]-pz);if(a<d)break;a-=d;px=q[0];pz=q[1];i--}const d=Math.hypot(px-g.x,pz-g.z),s=Math.min(d,7*dt);g.mov=d>.06?1:0;if(d>.01){g.x+=(px-g.x)/d*s;g.z+=(pz-g.z)/d*s;if(d>.06)g.ang=Math.atan2(px-g.x,pz-g.z)}}
  /* quem anda a servir, a correr e a ladrar */for(const m of this.mov){if(m.pa>0){m.pa-=dt;continue}const q=m.pts[m.i],dx=q[0]-m.x,dz=q[1]-m.z,d=Math.hypot(dx,dz);if(d<.15){m.i=(m.i+1)%m.pts.length;if(m.t=='emp')m.pa=.6;continue}m.x+=dx/d*m.v*dt;m.z+=dz/d*m.v*dt;m.ang=Math.atan2(dx,dz);m.re-=dt;
   if(m.re<=0&&J.tonto<=0&&Math.hypot(m.x-J.x,m.z-J.z)<(m.t=='cao'?.75:.85)){m.re=2.4;J.tonto=.9;this.alvo=null;if(this.n==1&&this.gelo){this.gelo=0;this.e('caiu',m)}else this.e('choque',m)}}
  for(const r of this.rega){r.f=(r.f+dt)%7;r.on=r.f>4;r.av=r.f>2.7&&!r.on;if(r.on&&!r.ja&&dist(r,J)<r.r){r.ja=1;this.e('molha',r)}if(!r.on)r.ja=0}
  if(this.n==0||this.n==2){this.prox-=dt;if(this.prox<=0&&this.esp.length<3&&this.fila.length){const g=this.fila.shift();const l=[0,1,2].find(i=>!this.esp.some(e=>e.l==i));Object.assign(g,{onde:'fila',l,pac:this.pac,x:PORT.x-2,z:PORT.z,ang:1.57});this.esp.push(g);this.prox=this.n==0?5.5:5.5;this.e('chega',g)}
   for(const g of this.esp.slice()){const[x,z]=FILA[g.l],d=Math.hypot(x-g.x,z-g.z);g.mov=d>.05?1:0;if(g.mov){const s=Math.min(d,3*dt);g.x+=(x-g.x)/d*s;g.z+=(z-g.z)/d*s;g.ang=Math.atan2(x-g.x,z-g.z)}else g.ang=1.57;g.pac-=dt;if(g.pac<=0){this.esp.splice(this.esp.indexOf(g),1);g.onde='foi';this.foi++;this.total--;this.e('foi',g);if(this.it>=this.total&&!this.feito){this.feito=true;this.e('fim')}continue}if(!this.leva&&J.tonto<=0&&dist(g,J)<1.5){this.esp.splice(this.esp.indexOf(g),1);g.onde='segue';this.leva=g;this.tr=[[g.x,g.z],[J.x,J.z]];this.e('leva',g)}}
   if(this.leva)this.leva.pac=Math.max(1,this.leva.pac-dt*.6)}
  if(this.n==1){if(!this.gelo){if(dist(BOLO,J)<1.95&&J.tonto<=0){this.gelo=1;this.der=30;this.e('bolo')}}else{this.der-=dt;if(this.der<=0){this.gelo=0;this.e('derreteu')}}}
  if(this.n==3){this.sol-=dt;if(this.sol<=0){this.sol=25;this.e('noite')}for(const g of this.gente)if(g.onde=='jardim'){g.pau-=dt;const d=Math.hypot(g.ax-g.x,g.az-g.z),pe=dist(g,J)<2.4;g.mov=0;if(pe){g.ang=Math.atan2(J.x-g.x,J.z-g.z)}else if(d>.1){g.mov=1;g.x+=(g.ax-g.x)/d*.8*dt;g.z+=(g.az-g.z)/d*.8*dt;g.ang=Math.atan2(g.ax-g.x,g.az-g.z)}else if(g.pau<0){g.pau=2+Math.random()*4;g.ax=cl(g.hx+(Math.random()-.5)*3,-11.4,10.8);g.az=cl(g.hz+(Math.random()-.5)*2,-3.2,5.8)}}
   if(this.leva&&J.z<-2.1&&Math.abs(J.x)<4.4){const g=this.leva;this.leva=null;g.onde='foto';g.lu=this.it++;this.e('certo',{g,exp:g.exp,bon:Math.round(this.sol/2)});if(this.it>=this.total){this.feito=true;this.e('fim')}}}
  return this.sai()}
 sai(){const e=this.ev;this.ev=[];return e}
}
/* jogador automático, para testar: sabe a resposta com probabilidade p e pensa um pouco antes de agir */
export class Robo{constructor(f,p=1,pensa=.5){this.f=f;this.p=p;this.w=0;this.pensa=pensa;this.esc=null}
 passo(dt){const f=this.f,J=f.J;this.w-=dt;if(this.w>0)return;let a=null;const ac=f.acao();
  if(f.n==0||f.n==2){if(f.leva){if(this.de!==f.leva){this.de=f.leva;this.esc=Math.random()<this.p?f.mesas.indexOf(f.leva.k):Math.random()*4|0;this.w=this.pensa*2;return}a={x:MESAS[this.esc][0],z:MESAS[this.esc][1]};if(ac&&ac.i==this.esc){f.age();if(f.leva)this.esc=f.mesas.indexOf(f.leva.k);this.w=this.pensa;f.alvo=null;return}}else{const g=f.esp.slice().sort((x,y)=>x.pac-y.pac)[0];a=g?{x:g.x+.6,z:g.z}:{x:-7,z:.6}}}
  if(f.n==1){if(!f.gelo)a={x:BOLO.x-1.3,z:BOLO.z};else{const p=f.ped[f.it];if(this.de!==f.it){this.de=f.it;const o=Object.keys(ARV).filter(k=>!ARV[k].eu);this.esc=Math.random()<this.p?p.k:o[Math.random()*o.length|0];this.w=this.pensa*2;return}a=ARV[this.esc];if(ac&&ac.k==this.esc){f.age();this.esc=f.ped[Math.min(f.it,5)].k;this.w=this.pensa;return}}}
  if(f.n==3){if(f.leva)a={x:0,z:-2.7};else{const p=f.ped[f.it];if(this.de!==f.it){this.de=f.it;const o=f.gente.filter(g=>g.onde=='jardim');this.esc=Math.random()<this.p?p:o[Math.random()*o.length|0];this.w=this.pensa*5;return}a=this.esc;if(ac&&ac.g===this.esc){f.age();this.esc=f.ped[Math.min(f.it,5)];this.w=this.pensa;return}}}
  if(!a)return;
  /* espera antes de atravessar o caminho de alguém ou de uma rega ligada */const d=Math.hypot(a.x-J.x,a.z-J.z)||1,ux=(a.x-J.x)/d,uz=(a.z-J.z)/d;let perigo=false;for(const m of f.mov){const q=m.pts[m.i],e=Math.hypot(q[0]-m.x,q[1]-m.z)||1;for(let s=.05;s<.6;s+=.1){const x=m.x+(q[0]-m.x)/e*m.v*s*(m.pa>0?0:1),z=m.z+(q[1]-m.z)/e*m.v*s*(m.pa>0?0:1);if(Math.hypot(J.x+ux*5.6*s-x,J.z+uz*5.6*s-z)<1.15)perigo=true}}for(const r of f.rega)if((r.on||r.av)&&Math.hypot(J.x+ux*.9-r.x,J.z+uz*.9-r.z)<r.r+.3&&dist(r,J)>r.r)perigo=true;
  if(perigo&&(this.par=(this.par||0)+dt)<2.5){f.alvo=null;return}if(!perigo)this.par=0;f.alvo={x:a.x,z:a.z}}}
