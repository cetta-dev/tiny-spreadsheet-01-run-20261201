import{mkdirSync as K,readdirSync as S,readFileSync as H,writeFileSync as Z}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const J=v=>v&&typeof v=='object';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},X={e:'#N/A'},U={e:'#NUM!'};
const NR=/^[+-]?[\d.]+([eE][+-]?\d+)? *%?$/;
const N=v=>{if(typeof v!='string')return J(v)?v:typeof v=='number'?v:v?1:0;const s=v.trim(),n=+s.replace(/%$/,'');return NR.test(s)&&n==n?s.endsWith('%')?n/100:n:V};
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>{if(J(v))return v;if(typeof v!='string')return typeof v=='number'?v!==0:v===null?false:v;const s=v.toLowerCase();return s=='true'?true:s=='false'?false:V};
const Q=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function C3(a,b){const r=Q(a),q=Q(b);if(r!==q)return r-q;if(r==2)return a-b;const x=r?a.toLowerCase():a,y=r?b.toLowerCase():b;return x<y?-1:x>y?1:0}
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_]\w*)|(<>|<=|>=|.))/y;
const rc=s=>{const p=s.replace(/\$/g,'').match(/[A-Z]\d+/g).map(t=>[t.charCodeAt(0)-64,+t.slice(1)]),q=p[1]||p[0];return[Math.min(p[0][0],q[0]),Math.min(p[0][1],q[1]),Math.max(p[0][0],q[0]),Math.max(p[0][1],q[1])]};
let ES;
function P(src){const ts=[];let m;TK.lastIndex=0;while(TK.lastIndex<src.length&&(m=TK.exec(src))){let j=1;while(!m[j])j++;ts.push([j,m[j]])}let i=0;
const op=v=>ts[i]?.[1]==v;
const pr=()=>{const t=ts[i++];if(t[0]==1)return['l',+t[1]];if(t[0]==2)return['l',t[1].slice(1,-1).replaceAll('""','"')];if(t[0]==3){const q=rc(t[1]);ES.push(q);return['g',q,t[1].indexOf(':')<0]}if(t[0]==4){const w=t[1].toUpperCase();if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];if(op('(')){i++;const a=[];for(;!op(')');a.push(cm()))op(',')&&i++;op(')')&&i++;return['f',w,a]}return['l',{e:'#NAME?'}]}const e=cm();op(')')&&i++;return e};
const pc=()=>{let a=op('-')||op('+')?(i++,['u',ts[i-1][1],pc()]):pr();while(op('%'))i++,a=['p',a];return a};
const pw=()=>{let a=pc();while(op('^'))i++,a=['b','^',a,pc()];return a};
const bn=(nx,ops)=>()=>{let a=nx(),t;while((t=ts[i])&&ops.includes(t[1]))i++,a=['b',t[1],a,nx()];return a};
const mu=bn(pw,'*/'),ad=bn(mu,'+-'),ct=bn(ad,'&'),cm=bn(ct,'=<> < > <= >=');
return cm()}
function W(text){
const C=[],od=[];
for(const L of text.split('\n')){if(!L)continue;const[r,s]=L.split('\t'),c=r.charCodeAt(0)-64,n=+r.slice(1),k=n*32+c,x={};
if(s[0]=='='){ES=[];x.a=P(s.slice(1));x.g=ES;od.push([r,k])}else if(s[0]=="'")x.v=s.slice(1);else if(s=='TRUE'||s=='FALSE')x.v=s=='TRUE';else if(/^-?\d+(\.\d+)?$/.test(s))x.v=+s;else x.v=s;
C[k]=x}
const A=new Map();
for(const e of od){const s=new Set;for(const q of C[e[1]].g)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)if(C[r*32+c]?.a)s.add(r*32+c);A.set(e[1],s)}
const Y=new Set;
for(const f of A.keys()){const s=new Set,st=[...A.get(f)];while(st.length){const k=st.pop();if(k===f){Y.add(f);break}if(s.has(k))continue;s.add(k);st.push(...A.get(k))}}
const G=(c,r)=>{const k=r*32+c,x=C[k];if(!x)return null;if(!x.a||x.d)return x.v;if(Y.has(k))return(x.a=0,x.v={e:'#CIRC!'});return(x.d=1,x.v=ev(x.a))};
const L=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(G(x,r));return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||J(x)||typeof x!=typeof v)continue;const c=C3(x,v);if(t==0?c==0:t>0?c<=0:c>=0){if(t==0)return k;f=k}else if(t)break}return f};
const ia=a=>{const x=N(ev(a));return J(x)?x:Math.trunc(x)};
const it=(a,f,k=0)=>{for(const x of a){if(x[0]=='g')for(const v of L(x[1])){const r=f(v,1);if(r)return r}else{const v=ev(x);if(J(v)){if(!k)return v}else{const r=f(v,0);if(r)return r}}}};
function eB(op,l,r){const a=ev(l);if(J(a))return a;
if(op=='&'||'<=>'.includes(op[0])){const b=ev(r);if(J(b))return b;if(op=='&')return T(a)+T(b);const g=(x,y)=>x===null?(typeof y=='number'?0:typeof y=='string'?'':false):x,c=C3(g(a,b),g(b,a));return op=='='?c==0:op=='<>'?c!=0:op=='<'?c<0:op=='>'?c>0:op=='<='?c<=0:c>=0}
const u=N(a);if(J(u))return u;const w=N(ev(r));if(J(w))return w;let z;
if(op=='^'){if(u==0){if(w==0)return U;if(w<0)return D}z=u**w;if(z!=z)return U}
else{if(op=='/'&&w==0)return D;z=op=='+'?u+w:op=='-'?u-w:op=='*'?u*w:u/w}
if(!isFinite(z))return U;return z||0}
function eF(nm,a){const n=a.length;
if(nm=='SUM'||nm=='AVERAGE'||nm=='MIN'||nm=='MAX'){const s=[];let t=0;const r=it(a,(v,g)=>{if(J(v))return v;if(g){if(typeof v=='number'){s.push(v);t+=v}}else{const y=N(v);if(J(y))return y;s.push(y);t+=y}});if(r)return r;if(nm=='SUM')return isFinite(t)?t:U;if(nm=='AVERAGE')return s.length?isFinite(t)?t/s.length:U:D;if(!s.length)return 0;return Math[nm=='MIN'?'min':'max'](...s)}
if(nm=='COUNT'){let c=0;it(a,(v,g)=>{if(g)typeof v=='number'&&c++;else if(v!==null&&typeof v!='string')c++;else if(typeof v=='string'&&!J(N(v)))c++},1);return c}
if(nm=='IF'){if(n<2||n>3)return V;const b=B(ev(a[0]));if(J(b))return b;return b?ev(a[1]):n==3?ev(a[2]):false}
if(nm=='VLOOKUP'){if(n<3||n>4)return V;const v=ev(a[0]);if(J(v))return v;if(v===null)return X;if(a[1][0]!='g')return V;const q=a[1][1],col=ia(a[2]);if(J(col))return col;const ap=n==4?B(ev(a[3])):true;if(J(ap))return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return R;const k=lk(v,L([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return X;return G(q[0]+col-1,q[1]+k)}
if(nm=='INDEX'){if(n<2||n>3)return V;if(a[0][0]!='g')return V;const q=a[0][1],h=q[3]-q[1]+1,w=q[2]-q[0]+1;let r=ia(a[1]);if(J(r))return r;let c=1;if(n==3){c=ia(a[2]);if(J(c))return c}else if(h==1&&w>1){c=r;r=1}if(r<1||c<1)return V;if(r>h||c>w)return R;return G(q[0]+c-1,q[1]+r-1)}
if(nm=='MATCH'){if(n<2||n>3)return V;const v=ev(a[0]);if(J(v))return v;if(v===null)return X;if(a[1][0]!='g')return V;const q=a[1][1];let ty=1;if(n==3){const t=ia(a[2]);if(J(t))return t;ty=Math.sign(t)}if(q[3]>q[1]&&q[2]>q[0])return X;const k=lk(v,L(q),ty);return k<0?X:k+1}
if(nm=='CONCAT'){let s='';const r=it(a,v=>{if(J(v))return v;s+=T(v)});if(r)return r;return s}
if(nm=='LEFT'||nm=='RIGHT'){if(n<1||n>2)return V;const t=ev(a[0]);if(J(t))return t;const s=T(t),m=n==2?ia(a[1]):1;if(J(m))return m;if(m<0)return V;return nm=='LEFT'?s.slice(0,m):m?s.slice(-m):''}
if(nm=='LEN'){if(n!=1)return V;const t=ev(a[0]);if(J(t))return t;return T(t).length}
if(nm=='DATE'){if(n!=3)return V;const v=a.map(ia);for(const x of v)if(J(x))return x;const[y,mo,d]=v;if(y<1900||y>9999)return U;const s=Date.UTC(y,mo-1,d)/864e5+25569;return s>=61&&s<=2958465?s:U}
if(nm=='YEAR'||nm=='MONTH'||nm=='DAY'){if(n!=1)return V;const x=N(ev(a[0]));if(J(x))return x;const s=Math.floor(x);if(s<61||s>2958465)return U;const t=new Date((s-25569)*864e5);return nm=='YEAR'?t.getUTCFullYear():nm=='MONTH'?t.getUTCMonth()+1:t.getUTCDate()}
return{e:'#NAME?'}}
function ev(n){if(n[0]=='l')return n[1];if(n[0]=='g')return n[2]?G(n[1][0],n[1][1]):V;if(n[0]=='u'){const a=N(ev(n[2]));if(J(a))return a;return n[1]=='-'?-a||0:a}if(n[0]=='p'){const a=N(ev(n[1]));return J(a)?a:a/100}if(n[0]=='b')return eB(n[1],n[2],n[3]);return eF(n[1],n[2])}
const F=v=>v===null?'0':J(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(v||0);
return od.map(e=>e[0]+'\t'+F(G(e[1]%32,e[1]/32|0))+'\n').join('')}
for(const id of S(I).sort()){const o=O+'/'+id;K(o,{recursive:true});Z(o+'/values.txt',W(H(I+'/'+id+'/workbook.txt','utf8')))}
