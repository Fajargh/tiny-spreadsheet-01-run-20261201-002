import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),F=v=>v&&v.e;
const VE=E('#VALUE!'),DE=E('#DIV/0!'),RE=E('#REF!'),NE=E('#NAME?'),NA=E('#N/A'),NU=E('#NUM!');
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){let t=[],m,i=0;R.lastIndex=0;
while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);
const O=v=>t[i]?.[5]===v,
B=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=[7,t[i++][5],a,n()];return a},
q=()=>{let x=t[i++];
if(x[1]||x[2])return[0,x[1]?+x[1]:x[2].slice(1,-1).replace(/""/g,'"')];
if(x[3]){let s=x[3].replace(/\$/g,''),a=s.split(':'),p=y=>[y.charCodeAt(0)-64,+y.slice(1)],u=p(a[0]),v=a[1]&&p(a[1]);return v?[2,u[0],u[1],v[0],v[1]]:[1,u[0],u[1]]}
if(x[4]){let w=x[4].toUpperCase();
if(O('(')){i++;let a=[];while(!O(')')){a.push(C());if(!O(','))break;i++}i++;return[6,w,a]}
return w=='TRUE'||w=='FALSE'?[0,w=='TRUE']:[3,w]}
let z=C();i++;return z},
U=()=>{let a=O('-')?(i++,[4,U()]):O('+')?(i++,U()):q();for(;O('%');i++)a=[5,a];return a},
C=B(B(B(B(B(U,'^'),'*/'),'+-'),'&'),'=|<>|<|>|<=|>=');
return C()}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
tn=v=>typeof v=='number'?v:v===null?0:F(v)?v:typeof v=='boolean'?+v:((v=NT.exec(v))?v[2]=='%'?+v[1]/100:+v[1]:VE),
tt=v=>typeof v=='string'?v:v===null?'':F(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15)),
tb=v=>typeof v=='boolean'?v:F(v)?v:v===null?false:typeof v=='number'?v!==0:((v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:VE),
rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,
bl=y=>typeof y=='number'?0:typeof y=='string'?'':false,
od=(a,b)=>{if(a===null)a=bl(b);if(b===null)b=bl(a);
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},
lk=(v,l,t)=>{let f=-1;for(const k in l){const x=l[k];if(x===null||F(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return+k}else if(t==1?o<=0:o>=0)f=k;else break}return+f},
fi=x=>Number.isFinite(x)?x:NU,
nb=v=>typeof v=='number',
wh=v=>F(v)?v:Math.trunc(v),
K=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:+s==s&&s!=''?+s:s,
fv=v=>F(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
function S(text){
const at={},Fs=[],wn=a=>wh(tn(ev(a)));
for(const l of text.split('\n')){if(!l)continue;const[rf,s]=l.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),f=s[0]=='=';
const x={ref:rf,c,r,f,a:f?P(s.slice(1)):null,v:f?null:K(s)};at[r*32+c]=x;if(f)Fs.push(x)}
const ad=(o,c,r)=>{const g=at[r*32+c];if(g&&g.f)o.add(g)},
wk=(n,o)=>{if(n[0]==1)ad(o,n[1],n[2]);
else if(n[0]==2){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)ad(o,c,r)}
else{const ch=n[0]==6?n[2]:n[0]==7?[n[2],n[3]]:[n[1]];for(const a of ch)if(a)wk(a,o)}},
cir=new Set(),
G=(c,r)=>{const x=at[r*32+c];if(!x||!x.f)return x?x.v:null;if(cir.has(x))return E('#CIRC!');if(x.v===null)x.v=ev(x.a)??0;return x.v},
rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null,
cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o},
ns=a=>{const o=[];for(const x of a){const q=rc(x);for(let v of q?cs(q):[ev(x)]){if(!q)v=tn(v);if(F(v))return v;if(nb(v))o.push(v)}}return o};
X:for(const x of Fs){const sn=new Set(),w=[x];while(w.length){const v=w.pop(),o=new Set();wk(v.a,o);for(const u of o){if(u===x){cir.add(x);continue X}if(!sn.has(u)){sn.add(u);w.push(u)}}}}
function ev(n){switch(n[0]){
case 0:return n[1];
case 1:return G(n[1],n[2]);
case 2:return VE;
case 3:return NE;
case 4:case 5:{const x=tn(ev(n[1]));return F(x)?x:n[0]==4?-x||0:x/100}
case 6:{const f=FN[n[1]];return f?f(n[2]):NE}
case 7:{const a=ev(n[2]),b=ev(n[3]),op=n[1];
if(op=='&'){const s=tt(a);if(F(s))return s;const t=tt(b);return F(t)?t:s+t}
if(op[0]>='<'&&op[0]<='>'){if(F(a))return a;if(F(b))return b;const o=od(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=tn(a);if(F(x))return x;const y=tn(b);if(F(y))return y;
if(op=='+'||op=='-'||op=='*')return fi(op=='+'?x+y:op=='-'?x-y:x*y);
if(op=='/')return y==0?DE:fi(x/y);
if(x==0)return y==0?NU:y<0?DE:0;return fi(x**y)}}}
const ag=(a,f,i)=>{const x=ns(a);if(F(x))return x;let s=i,c=0;for(const v of x){s=f(s,v);c++}return[s,c]},
pl=(s,v)=>s+v,
FN={
SUM:a=>{const r=ag(a,pl,0);return F(r)?r:fi(r[0])},
AVERAGE:a=>{const r=ag(a,pl,0);return F(r)?r:r[1]?fi(r[0]/r[1]):DE},
MIN:a=>{const r=ag(a,Math.min,Infinity);return F(r)?r:r[1]?r[0]:0},
MAX:a=>{const r=ag(a,Math.max,-Infinity);return F(r)?r:r[1]?r[0]:0},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){if(nb(v)||!q&&(typeof v=='boolean'||(typeof v=='string'&&!F(tn(v)))))n++}}return n},
IF:a=>{if(!a[1]||a[3])return VE;const c=tb(ev(a[0]));if(F(c))return c;if(c)return ev(a[1]);return a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(!a[2]||a[4])return VE;const v=ev(a[0]);if(F(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return VE;const c=wn(a[2]);if(F(c))return c;const p=a[3]?tb(ev(a[3])):true;if(F(p))return p;if(c<1)return VE;if(c>q[3]-q[1]+1)return RE;const k=lk(v,cs([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return NA;return G(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!a[1]||a[3])return VE;const q=rc(a[0]);if(!q)return VE;let r=wn(a[1]);if(F(r))return r;let c=1;if(a[2]){c=wn(a[2]);if(F(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RE;return G(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!a[1]||a[3])return VE;const v=ev(a[0]);if(F(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return VE;let t=1;if(a[2]){t=wn(a[2]);if(F(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return NA;const k=lk(v,cs(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=tt(v);if(F(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(!a[0]||a[1])return VE;const t=tt(ev(a[0]));return F(t)?t:t.length},
DATE:a=>{if(!a[2]||a[3])return VE;const p=[];for(const x of a){const v=wn(x);if(F(v))return v;p.push(v)}if(p[0]<1900||p[0]>9999)return NU;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(!(s>=61&&s<=2958465))return NU;return s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)},
side=(a,l)=>{if(!a[0]||a[2])return VE;const t=tt(ev(a[0]));if(F(t))return t;const n=a[1]?wn(a[1]):1;if(F(n))return n;if(n<0)return VE;return l?t.slice(0,n):n==0?'':t.slice(-n)},
part=(a,k)=>{if(!a[0]||a[1])return VE;let n=tn(ev(a[0]));if(F(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
return Fs.map(x=>x.ref+'\t'+fv(G(x.c,x.r))+'\n').join('');
}
for(const d of fs.readdirSync(I)){
fs.mkdirSync(O+'/'+d,{recursive:!0});
fs.writeFileSync(O+'/'+d+'/values.txt',S(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
