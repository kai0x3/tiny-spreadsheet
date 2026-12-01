import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,NT=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/;
const[V,Y,G,H,J,U,Z]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e})),E=v=>v&&typeof v=='object',fi=x=>isFinite(x)?x:U,th=v=>{throw v};
function P(s){const t=[...s.matchAll(TK)];let i=0;const o=v=>t[i]?.[5]===v,B=(n,p)=>()=>{let a=n();while(t[i]&&p.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a},q=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const[u,v]=x[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);return v?['c',Math.min(u[0],v[0]),Math.min(u[1],v[1]),Math.max(u[0],v[0]),Math.max(u[1],v[1])]:['c',u[0],u[1]]}if(x[4]){const w=x[4].toUpperCase();if(o('(')){i++;const a=[];for(;!o(')');i+=o(',')?1:0)a.push(k());i++;return['f',w,a]}return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m',w]}const e=k();i++;return e},u=()=>o('-')||o('+')?['n',t[i++][5],u()]:q(),p=()=>{let a=u();while(o('%')){i++;a=['n','%',a]}return a};let k=p;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])k=B(k,o);return k()}
function wb(text){
 const S=[],od=[];
 for(const l of text.split('\n'))if(l){
  const[f,s]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),x={c,r,f};
  if(s[0]==='='){x.a=P(s.slice(1));od.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  S[r*32+c]=x;
 }
 const Fm=S.filter(x=>x&&x.a);
 let L;
 const nm=n=>{const k=n[0];if(k==='c')L.push(n);else if(k==='f')for(const a of n[2])nm(a);else{if(n[2])nm(n[2]);if(n[3])nm(n[3])}};
 for(const f of Fm){L=[];nm(f.a);const o=new Set();for(const t of L){if(t.length===3){const x=S[t[2]*32+t[1]];if(x&&x.a)o.add(x)}else for(const h of Fm)if(h.c>=t[1]&&h.c<=t[3]&&h.r>=t[2]&&h.r<=t[4])o.add(h)}f.d=o}
 const cy=f=>{const s=new Set([f]),h=[f];while(h.length){const w=h.pop();for(const d of w.d){if(d===f)return true;if(!s.has(d)){s.add(d);h.push(d)}}}return false};
 for(const f of Fm)f.y=cy(f);
 const nu=v=>typeof v=='number',st=v=>typeof v=='string',bl=v=>typeof v=='boolean',
 N=v=>nu(v)?v:v===null?0:E(v)?th(v):bl(v)?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:th(V))(NT.exec(v.trim())),
 T=v=>st(v)?v:v===null?'':E(v)?th(v):bl(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15)),
 B=v=>bl(v)?v:E(v)?th(v):v===null?false:nu(v)?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:th(V),
 rk=v=>nu(v)?0:st(v)?1:2,
 or=(a,b)=>{if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)},
 get=(c,r)=>{const x=S[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.y)return Z;if(x.v===undefined)try{x.v=ev(x.a)??0}catch(e){x.v=e}return x.v},
 rt=n=>n[0]==='c'?(n.length>3?n.slice(1):[n[1],n[2],n[1],n[2]]):null,
 al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o},
 ns=a=>{const o=[];for(const n of a){const q=rt(n);if(q)o.push(...al(q).filter(v=>E(v)?th(v):nu(v)));else o.push(N(ev(n)))}return o},
 lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||rk(x)!==rk(v))continue;const o=or(x,v);if(t===0){if(o===0)return k}else if(o*t<=0)f=k;else break}return f},
 ct=(a,l,h)=>a.length<l||a.length>h,
 vl=a=>{const v=ev(a[0]);return E(v)?th(v):v??J},
 wn=(a,i)=>Math.trunc(N(ev(a[i]))),
 sd=(a,l)=>{if(ct(a,1,2))throw V;const t=T(ev(a[0]));const n=a[1]?wn(a,1):1;if(n<0)throw V;return l?t.slice(0,n):n===0?'':t.slice(-n)},
 pt=(a,k)=>{if(ct(a,1,1))throw V;let n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)throw U;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]},
 F={__proto__:null,
  SUM:a=>fi(ns(a).reduce((s,y)=>s+y,0)),
  AVERAGE:a=>{const x=ns(a);if(!x.length)throw Y;return fi(x.reduce((s,y)=>s+y)/x.length)},
  MIN:a=>{const x=ns(a);return x.length?Math.min(...x):0},
  MAX:a=>{const x=ns(a);return x.length?Math.max(...x):0},
  COUNT:a=>{let n=0;for(const x of a){const q=rt(x);if(q)n+=al(q).filter(nu).length;else try{const v=ev(x);if(nu(v)||bl(v))n++;else if(st(v))N(v),n++}catch{}}return n},
  IF:a=>{if(ct(a,2,3))throw V;const c=B(ev(a[0]));return c?ev(a[1]):a[2]?ev(a[2]):false},
  VLOOKUP:a=>{if(ct(a,3,4))throw V;const v=vl(a);const q=rt(a[1]);if(!q)throw V;const c=wn(a,2);const p=a[3]?B(ev(a[3])):true;if(c<1||c>q[2]-q[0]+1)throw c<1?V:G;const k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)throw J;return get(q[0]+c-1,q[1]+k)},
  INDEX:a=>{if(ct(a,2,3))throw V;const q=rt(a[0]);if(!q)throw V;let r=wn(a,1),c=1;if(a[2])c=wn(a,2);else if(q[1]===q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw r<1||c<1?V:G;return get(q[0]+c-1,q[1]+r-1)},
  MATCH:a=>{if(ct(a,2,3))throw V;const v=vl(a);const q=rt(a[1]);if(!q)throw V;let t=1;if(a[2])t=Math.sign(wn(a,2));if(q[1]!==q[3]&&q[0]!==q[2])throw J;const k=lk(v,al(q),t);return k<0?J:k+1},
  CONCAT:a=>{let s='';for(const x of a){const q=rt(x);s+=(q?al(q):[ev(x)]).map(T).join('')}return s},
  LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
  LEN:a=>{if(ct(a,1,1))throw V;return T(ev(a[0])).length},
  DATE:a=>{if(ct(a,3,3))throw V;const[y,m,d]=a.map((_,i)=>wn(a,i));if(y<1900||y>9999)throw U;const s=Date.UTC(y,m-1,d)/864e5+25569;return s!==s||s<61||s>2958465?U:s},
  YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)},
 bn=(o,a,b)=>{
  if(o==='&')return T(a)+T(b);
  if('<=>'.includes(o[0])){if(E(a))throw a;if(E(b))throw b;const r=or(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
  const x=N(a),y=N(b);
  if(o==='^'){if(x===0&&(y===0||y<0))throw y===0?U:Y;const p=x**y;return p!==p?U:fi(p)}
  return o==='/'?y===0?Y:fi(x/y):fi(o==='+'?x+y:o==='-'?x-y:x*y);
 },
 ev=n=>{
  const k=n[0];
  if(k==='l')return n[1];
  if(k==='c'){if(n.length>3)throw V;const v=get(n[1],n[2]);return E(v)?th(v):v}
  if(k==='m')throw H;
  if(k==='n'){const v=ev(n[2]);return n[1]==='+'?v:n[1]==='%'?N(v)/100:-N(v)||0}
  if(k==='f')return F[n[1]]?F[n[1]](n[2]):H;
  return bn(n[1],ev(n[2]),ev(n[3]));
 },
 fm=v=>st(v)?JSON.stringify(v):bl(v)?v?'TRUE':'FALSE':E(v)?v.e:''+v;
 return od.map(x=>x.f+'\t'+fm(get(x.c,x.r))+'\n').join('');
}
for(const i of b(I)){const o=O+'/'+i;a(o,{recursive:true});d(o+'/values.txt',wb(c(I+'/'+i+'/workbook.txt','utf8')))}
