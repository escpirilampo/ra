/* Saltar Décadas: níveis, física e regras, sem desenho. Medidas em píxeis do ecrã de 1920 por 1080. */
const shuf=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},ler=t=>t.trim().split('\n').map(l=>l.split('|').map(s=>s.trim())),aca=(a,b)=>a+Math.random()*(b-a);
export const V=400,GR=2900,SV=1090,Y0=640;
/* etapa 1: o que era verdade antes de 1974 (1) e o que só veio depois (0) */
export const CART=ler(`
1|O marido é o chefe de família|A lei dizia-o até à reforma do Código Civil, em vigor desde 1978.
1|Quem casa pela Igreja não se pode divorciar|A Concordata de 1940 não o permitia. Mudou em 1975.
1|Há filhos a quem chamam ilegítimos|Chamavam assim aos filhos de pais não casados. A Constituição de 1976 acabou com isso.
1|Quase 3 filhos por mulher|Em 1970, a média era de 2,8 filhos por mulher.
1|A maioria dos bebés nasce em casa|Em 1970, cerca de 6 em cada 10 partos foram em casa.
1|Menos de 1 em cada 10 bebés nasce fora do casamento|Fora do casamento nasciam 9,5% dos bebés em 1960 e 7,2% em 1970.
1|Não há consultas públicas de planeamento familiar|As consultas de planeamento familiar só abriram em 1976.
1|O primeiro filho nasce, em média, aos 25 anos da mãe|Em 1960, a idade média ao primeiro filho era 25 anos. Em 2025 foi 30,7.
1|A pílula começa a vender-se em Portugal|A pílula chegou às farmácias nos anos 60.
1|Nasce uma associação para o planeamento da família|A APF foi fundada em 1967.
0|Duas mulheres podem casar uma com a outra|O casamento entre pessoas do mesmo sexo só é possível desde 2010.
0|O centro de saúde tem consulta de planeamento familiar|As consultas de planeamento familiar só abriram em 1976.
0|Nasce o primeiro bebé-proveta português|O primeiro bebé-proveta português nasceu em 1986, em Lisboa.
0|Todos os filhos têm os mesmos direitos|Os filhos só ficaram todos iguais com a Constituição de 1976.
0|Marido e mulher têm direitos iguais|Os cônjuges só ficaram iguais com a Constituição de 1976.
0|A lei protege a união de facto|A primeira lei da união de facto é de 1999.
0|Mulheres sós fazem tratamentos para engravidar|As mulheres sós só podem fazer estes tratamentos desde 2016.
0|Mais de metade dos bebés nasce fora do casamento|Os nascimentos fora do casamento só passaram de metade em 2015.
0|Dois homens podem adotar uma criança|A adoção por casais do mesmo sexo só é possível desde 2016.
0|Há uma lei da procriação medicamente assistida|A lei da procriação medicamente assistida é de 2006.
`).map(l=>({v:+l[0],t:l[1],e:l[2]}));
/* etapa 2: frase verdadeira, frase falsa, explicação */
export const PONT=ler(`
1975. Quem casou pela Igreja passa a poder divorciar-se|1975. O divórcio passa a ser proibido a toda a gente|Um acordo com a Santa Sé, em fevereiro de 1975, mudou a Concordata de 1940.
1976. É proibido discriminar os filhos nascidos fora do casamento|1976. Só os filhos de pais casados têm direitos|Está no artigo 36.º da Constituição.
1976. Os centros de saúde passam a ter planeamento familiar|1976. A pílula passa a ser proibida em todo o país|O despacho é de março de 1976, assinado por Albino Aroso.
1976. Marido e mulher passam a ter direitos iguais|1976. A Constituição faz do marido o chefe de família|A Constituição deu aos dois os mesmos direitos e deveres.
1978. Acaba a figura do chefe de família|1978. A mulher passa a precisar de licença do marido para trabalhar|A reforma do Código Civil entrou em vigor em 1978.
1978. Marido e mulher escolhem juntos a casa da família|1978. Só o marido pode escolher a casa da família|Desde a reforma do Código Civil, a decisão é dos dois.
1975. Em cada 100 bebés, 7 nascem fora do casamento|1975. Em cada 100 bebés, 59 nascem fora do casamento|Foram 7,2%. Os 59% são valores de hoje.
1975. Há mais de 100 mil casamentos num ano|1975. Há menos de 10 mil casamentos num ano|Foram 103 125. Em 2025 foram 37 714.
1980. As mães têm o primeiro filho, em média, aos 23 ou 24 anos|1980. As mães têm o primeiro filho, em média, depois dos 30 anos|A média era de 23,6 anos. Só passou dos 30 já depois de 2010.
1978. As responsabilidades pelos filhos passam a ser iguais para pai e mãe|1978. A mãe passa a dar apenas conselhos ao pai sobre os filhos|Antes da reforma, a mãe era só ouvida. Depois passou a decidir como o pai.
`).map(l=>({c:l[0],f:l[1],e:l[2]}));
/* etapa 3: acontecimentos por ano */
export const EV=ler(`
1967|Nasce a Associação para o Planeamento da Família
1974|Revolução do 25 de Abril
1975|Divórcio para quem casou pela Igreja
1976|A Constituição iguala todos os filhos
1978|Fim do chefe de família na lei
1984|Lei do planeamento familiar e da educação sexual
1986|Primeiro bebé-proveta português
1999|Primeira lei da união de facto
2006|Lei da procriação medicamente assistida
2010|Casamento entre pessoas do mesmo sexo
2015|Mais de metade dos bebés nasce fora do casamento
2016|Adoção por casais do mesmo sexo
`).map(l=>({a:+l[0],t:l[1]}));
/* etapa 4: valores do INE, publicados pela Pordata */
export const GRAF=[{s:'f',a:1970,c:'7,2',f:'38,5'},{s:'f',a:1990,c:'14,7',f:'44,1'},{s:'f',a:2000,c:'22,2',f:'51,6'},{s:'f',a:2010,c:'41,3',f:'12,4'},{s:'f',a:2020,c:'57,9',f:'25,3'},{s:'f',a:2025,c:'59,2',f:'30,8'},{s:'i',a:1980,c:'23,6',f:'31,9'},{s:'i',a:2000,c:'26,5',f:'20,1'},{s:'i',a:2010,c:'28,9',f:'22,8'},{s:'i',a:2025,c:'30,7',f:'24,6'}];
const num=s=>+s.replace(',','.');
/* ---------- construção dos níveis: p = plataforma {x,y,w,h,t}; só se pousa por cima ---------- */
export class Salto{constructor(n){this.n=n;this.t=0;this.ev=[];this.it=0;this.feito=false;this.p=[];this.c=[];this.bi=[];this.po=[];this.cai=n==3?1120:960;this.imu=0;this.err=0;this.per=0;this.J={x:220,y:Y0,vx:0,vy:0,ch:0,coy:0,buf:0,l:1,mov:0};this.ck=[220,Y0];this['n'+n]()}
 chao(x,w,y=Y0,t='chao'){const p={x,y,w,t};this.p.push(p);return p}
 moeda(x,y){this.c.push({x,y})}
 arco(x,y,n=4,l=230,h=110){for(let i=0;i<n;i++){const u=n==1?.5:i/(n-1);this.moeda(x+u*l,y-Math.sin(u*Math.PI)*h)}}
 n0(){this.total=8;this.min=6;const v=shuf(CART.filter(c=>c.v)).slice(0,8),f=shuf(CART.filter(c=>!c.v)).slice(0,5);let L;do{L=shuf([...v,...f])}while(!L[0].v||L.some((c,i)=>i>1&&c.v==L[i-1].v&&c.v==L[i-2].v&&!c.v));let x=-400,ini=-400,X=760;L.forEach((c,i)=>{const pl=i%4==2;this.po.push({...c,x:X,y:Y0-(pl?470:318),w:360,h:118,id:i});if(pl){this.chao(X-250,210,Y0-130,'ban');this.chao(X-10,390,Y0-130,'tol');if(!c.v)this.arco(X-180,Y0-190,2,60,0)}else if(i%4==1)this.chao(X+440,92,Y0-76,'cx');if(c.v==0)this.arco(X+20,Y0-60,4,300,0);X+=620;if(i%3==2){this.chao(ini,X-120-ini,Y0);this.arco(X-130,Y0-120,3,200,80);ini=X+60;X+=230}});this.fim=X+260;this.chao(ini,this.fim+900-ini,Y0);this.porta=this.fim+120}
 vao(X,cima,baixo,o){/* duas plataformas: uma em cima, outra em baixo */const a={x:X+180,y:Y0-152,w:480,t:'ver',...cima},b={x:X+92,y:Y0+72,w:490,t:'ver',...baixo};a.par=b;b.par=a;a.o=b.o=o;a.y0=a.y;b.y0=b.y;this.p.push(a,b);this.g.push({X,a,b,o,ck:X-90})}
 n1(){this.total=6;this.g=[];let X=900;this.chao(-400,X+400);const L=shuf(PONT).slice(0,6);L.forEach((q,i)=>{const s=Math.random()<.5,c={ok:1,txt:q.c},f={ok:0,txt:q.f};this.vao(X,s?c:f,s?f:c,q);const ini=X+760,w=i==5?1500:i%2?760:640;this.chao(ini,w);if(i<5){if(i%2){this.chao(ini+330,96,Y0-78,'cx');this.arco(ini+290,Y0-140,4,210,70)}else this.arco(ini+160,Y0-60,4,260,0)}X=ini+w});this.fim=X-900;this.porta=this.fim}
 n2(){this.total=7;this.g=[];this.v=1;const q=[];let g=0;while(q.length<7&&g++<2000){const[a,b]=shuf(EV);if(Math.abs(a.a-b.a)<3||q.filter(z=>z.some(e=>e==a||e==b)).length>1||q.some(z=>z.includes(a)&&z.includes(b)))continue;q.push([a,b])}this.chao(260,1180,Y0);this.J.x=850;this.ck=[850,Y0];q.forEach((z,i)=>{const y=Y0-i*310-155,ant=z[0].a<z[1].a?z[0]:z[1];const a={x:130,y,w:520,t:'ver',txt:z[0].t,ok:z[0]==ant,ano:z[0].a},b={x:1050,y,w:520,t:'ver',txt:z[1].t,ok:z[1]==ant,ano:z[1].a};const o={e:`${z[0].t}, ${z[0].a}. ${z[1].t}, ${z[1].a}.`};a.par=b;b.par=a;a.o=b.o=o;this.p.push(a,b);const c=this.chao(600,500,y-155,'med');c.niv=i+1;this.g.push({y,a,b,o,ck:[850,i?y+155:Y0]});this.moeda(780,y-215);this.moeda(850,y-235);this.moeda(920,y-215)});this.topo=Y0-7*310;this.mare=Y0+420;this.fim=1e9}
 n3(){this.total=8;this.g=[];let X=880;this.chao(-400,X+400);const L=[...shuf(GRAF.filter(g=>g.s=='f')).slice(0,5).sort((a,b)=>a.a-b.a),...shuf(GRAF.filter(g=>g.s=='i')).slice(0,3).sort((a,b)=>a.a-b.a)];L.forEach((q,i)=>{const C=num(q.c)>num(q.f),c={ok:1,txt:q.c,val:1,s:q.s},f={ok:0,txt:q.f,val:1,s:q.s};q.e=q.s=='f'?`Em ${q.a}, ${q.c} em cada 100 bebés nasceram fora do casamento.`:`Em ${q.a}, a idade média ao primeiro filho era de ${q.c} anos.`;this.vao(X,C?c:f,C?f:c,q);const ini=X+760,w=i==7?1500:520;this.chao(ini,w);if(i<7){if(i%2==0)this.bi.push({x:ini+700,y:Y0-58,x0:ini+40,x1:ini+1000,v:-170,f:i});this.arco(ini+150,Y0-150,3,200,60)}X=ini+w});this.fim=X-900;this.porta=this.fim}
 e(k,o){this.ev.push([k,o])}
 salta(){this.J.buf=.16}
 /* movimento do jogador: usado pelo jogo e pelo jogador automático */
 mexe(J,d,dt,pl=this.p){const al=d*V;J.vx+=(al-J.vx)*Math.min(1,dt*(J.ch?16:9));if(Math.abs(J.vx)<4)J.vx=0;if(d)J.l=d;J.mov=d?1:0;J.coy=J.ch?.1:J.coy-dt;J.buf-=dt;if(J.buf>0&&J.coy>0){J.vy=-SV;J.ch=0;J.coy=0;J.buf=0;J.salt=1}J.vy=Math.min(1500,J.vy+GR*dt);const y=J.y;J.x+=J.vx*dt;J.y+=J.vy*dt;let on=null;if(J.vy>=0)for(const p of pl)if(!p.foi&&J.x>p.x-22&&J.x<p.x+p.w+22&&y<=p.y+7&&J.y>=p.y){if(!on||p.y<on.y)on=p}if(on){J.y=on.y;J.vy=0;J.ch=1;J.on=on}else{J.ch=0;J.on=null}return on}
 passo(dt,d){if(this.feito)return this.sai();this.t+=dt;const J=this.J;if(this.imu>0)this.imu-=dt;const ar=!J.ch,on=this.mexe(J,d,dt);if(J.salt){J.salt=0;this.e('salto')}if(ar&&on)this.e('pousa');J.x=Math.max(this.n==2?150:60,this.n==2?Math.min(1550,J.x):J.x);
  /* plataforma que se desfaz */for(const p of this.p){if(p.pul>0)p.pul-=dt;if(p.parte>0){p.parte-=dt;if(p.parte<=0){p.foi=1;this.e('cai',p)}}if(p.desce&&!p.foi){p.ds=(p.ds||0)+dt;if(p.ds>1.6&&p.y<p.y0+90){p.y+=62*dt;if(J.on==p)J.y=p.y}}}
  if(on&&on.t=='ver'&&!on.vis){on.vis=1;const o=on.par;if(on.ok){on.pul=.5;if(!o.vis&&!on.par.caiu){this.it++;this.per+=this.g.find(g=>g.a==on||g.b==on).err?0:1}else this.it++;if(!o.foi&&!o.parte){o.parte=.5}on.cert=1;if(this.n==3)on.desce=1;this.e('certo',{p:on,o:on.o})}else{on.parte=this.n==2?.05:.2;on.caiu=1;this.err++;this.g.find(g=>g.a==on||g.b==on).err=1;this.imu=2.6;this.e('errado',{p:on,o:on.o})}}
  for(const c of this.c)if(!c.ok&&Math.abs(c.x-J.x)<52&&c.y>J.y-180&&c.y<J.y+10){c.ok=1;this.e('moeda',c)}
  for(const q of this.po)if(!q.ok&&J.x>q.x-26&&J.x<q.x+q.w+26&&J.y-140<q.y+q.h&&J.y>q.y){q.ok=1;if(q.v){this.it++;this.e('certo',{q})}else{this.err++;this.imu=1.5;this.e('errado',{q})}}
  for(const b of this.bi){b.x+=b.v*dt;if(b.x<b.x0)b.v=Math.abs(b.v);if(b.x>b.x1)b.v=-Math.abs(b.v);if(this.imu<=0&&Math.abs(b.x-J.x)<50&&J.y>b.y-30&&J.y-130<b.y+26){this.imu=1.8;this.e('ave',b)}}
  /* ponto de regresso */if(this.n==1||this.n==3){for(const g of this.g)if(J.ch&&J.on&&J.on.t!='ver'&&J.x>g.X-420&&J.x<g.X+10)this.ck=[g.X-150,Y0]}else if(this.n==0&&J.ch&&J.on.t=='chao')this.ck=[Math.min(J.on.x+J.on.w-90,Math.max(J.on.x+90,J.x)),Y0];else if(this.n==2&&J.ch&&(J.on.t=='med'||J.on.t=='chao'))this.ck=[850,J.on.y];
  if(this.n==2){if(this.t>6)this.mare-=(21+this.it*2.5)*dt;this.mare=Math.min(this.mare,J.y+620);if(J.y>this.mare&&this.t>1){if(this.imu<=0)this.e('mare');this.mare=this.ck[1]+330;this.volta()}}
  if(J.y>(this.n==2?this.ck[1]+760:this.cai)){if(this.imu<=0)this.e('queda');this.volta()}
  if(this.n==2){if(J.ch&&J.on.niv==7)this.acaba()}else if(J.x>this.porta){if(this.n==0&&this.it<this.min){J.x=this.porta;J.vx=0;if(!(this.avs>this.t)){this.avs=this.t+4;this.e('falta')}}else this.acaba()}
  return this.sai()}
 volta(){const J=this.J;[J.x,J.y]=this.ck;J.vx=J.vy=0;J.ch=0;J.on=null;this.imu=Math.max(this.imu,1.6);/* as plataformas certas voltam a estar no sítio */for(const p of this.p)if(p.t=='ver'&&p.ok){p.foi=0;p.parte=0;if(p.desce){p.y=p.y0??p.y;p.ds=0}}this.e('volta')}
 acaba(){this.feito=true;this.e('fim')}
 sai(){const e=this.ev;this.ev=[];return e}}
/* jogador automático: experimenta vários comandos no futuro próximo e escolhe o melhor */
export class Robo{constructor(f,p=1,pensa=.4){this.f=f;this.p=p;this.pensa=pensa;this.w=0;this.d=1;this.r=0;this.esc=new Map();}
 quer(p){/* decide uma vez por pergunta */const g=p.o;if(!this.esc.has(g)){this.esc.set(g,Math.random()<this.p);this.w=this.pensa}const c=this.esc.get(g);if(p.caiu)return false;return p.par.caiu?true:c?!!p.ok:!p.ok}
 querC(q){if(!this.esc.has(q)){this.esc.set(q,Math.random()<this.p);this.w=this.pensa}return this.esc.get(q)?!!q.v:!q.v}
 nota(J,d,js){const f=this.f,c={...J};let pts=0,vis=new Set();const pl=f.p;for(let i=0;i<34;i++){if(js===i)c.buf=.1;const on=f.mexe(c,d,1/30,pl);if(c.y>(f.n==2?J.y+300:900)){pts-=900-i;break}for(const b of f.bi)if(f.imu<=0&&Math.abs(b.x+b.v*i/30-c.x)<84&&c.y>b.y-50)pts-=300;for(const q of f.po)if(!q.ok&&!vis.has(q)&&c.x>q.x-26&&c.x<q.x+q.w+26&&c.y-140<q.y+q.h&&c.y>q.y){vis.add(q);pts+=this.querC(q)?260:-600}if(on&&on.t=='ver'&&!vis.has(on)){vis.add(on);if(!on.vis)pts+=this.quer(on)?420:-700}if(on&&on.caiu)pts-=500}
  if(f.n==2){const al=this.alvo();if(al)pts-=Math.abs(c.x-al[0])*.3+Math.abs(c.y-al[1])*1;else pts-=c.y}else{const q=this.falta();pts+=q?-Math.abs(c.x-q.x-q.w/2)*.55+(q.y<Y0-400&&c.ch&&c.y<Y0-100?260:0):(c.x-J.x)*.55};if(c.ch)pts+=25;return pts}
 falta(){const f=this.f;if(f.n!=0)return null;if(this.tr&&!this.tr.ok)return this.tr;this.tr=null;if(f.it>=f.min)return null;if(f.J.x<f.porta-60)return null;const q=f.po.filter(q=>q.v&&!q.ok).pop();if(q)this.esc.set(q,true);return this.tr=q}
 alvo(){const f=this.f,y=f.J.ch?f.J.on.y:this.uy||f.J.y;this.uy=y;const g=f.g.find(g=>g.y<y-10||Math.abs(g.y-y)<5);if(!g)return[850,y-155];if(Math.abs(g.y-y)<5)return[850,g.y-155];const p=this.quer(g.a)?g.a:g.b;return[p.x+p.w/2,p.y]}
 passo(dt){const f=this.f,J=f.J;this.w-=dt;if(this.w>0&&J.ch){this.d=0;return 0}this.r-=dt;if(this.r<=0){this.r=.1;let m=-1e9,bd=1,bj=null;for(const d of[1,-1,0])for(const js of[null,0,2,5,8,12]){if(js!=null&&!J.ch&&js<2)continue;let s=this.nota(J,d,js)-(js!=null?12+js*3:0)-(d==0?6:0);if(s>m){m=s;bd=d;bj=js}}if(this.w>0&&J.ch){this.d=0;return 0}this.d=bd;if(bj===0)f.salta()}return this.d}}
