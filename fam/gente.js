/* pessoas com variações: cabelo grisalho e roupa de outra cor, feitas a partir das mesmas figuras */
import * as T from 'three';import {pessoa} from '../deposito/gente.js';
const C={};
function muda(tex,o){const k=tex.uuid+JSON.stringify(o);if(C[k])return C[k];const im=tex.image,c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height),a=d.data,co=new T.Color(),h={};
 for(let i=0;i<a.length;i+=4){const r=a[i]/255,g=a[i+1]/255,b=a[i+2]/255,M=Math.max(r,g,b),m=Math.min(r,g,b),s=M?(M-m)/M:0;
  if(o.gris){if(M<.5&&M>.03&&(M<.36||s<.45)){const q=Math.min(1,(.5-M)/.16),v=.62+M*.55;a[i]=255*(r+(v-r)*q);a[i+1]=255*(g+(v*.985-g)*q);a[i+2]=255*(b+(v*.96-b)*q)}else if(o.gris==2&&M>.4&&s>.3&&s<.62){/* loiro */const v=.5+M*.42;a[i]=a[i+1]=a[i+2]=255*v}}
  if(o.mat!=null){co.setRGB(r,g,b,T.LinearSRGBColorSpace).getHSL(h,T.LinearSRGBColorSpace);const pele=r>g&&g>b&&h.h>.025&&h.h<.11&&s>.18&&s<.68&&M>.35;if(h.s>.14&&!pele&&(o.de==null||Math.min(Math.abs(h.h-o.de),1-Math.abs(h.h-o.de))<.12)){co.setHSL(o.mat,Math.min(1,h.s*(o.sat||.7)),Math.min(.94,h.l*(o.luz||1)),T.LinearSRGBColorSpace);a[i]=co.r*255;a[i+1]=co.g*255;a[i+2]=co.b*255}}}
 x.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.flipY=tex.flipY;t.colorSpace=tex.colorSpace;t.wrapS=tex.wrapS;t.wrapT=tex.wrapT;t.anisotropy=8;return C[k]=t}
/* v: {gris, mat (matiz da roupa), de (matiz original a trocar), sat, luz} */
export function figura(n,mov,v={},ini){const p=pessoa(n,mov,ini);if(v.gris||v.mat!=null)p.c.traverse(o=>{if(!o.isMesh||!o.material.map)return;const q=o.material.name,cab=q!='body';if(cab&&!v.gris||!cab&&v.mat==null)return;const m=o.material.clone();m.map=muda(o.material.map,cab?{gris:v.gris}:{mat:v.mat,de:v.de,sat:v.sat,luz:v.luz});o.material=m});return p}
