import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',X=c=>{throw[3,c]};
const{readdirSync:rd,readFileSync:rf,writeFileSync:wf,mkdirSync:md,existsSync:ex}=fs;
let C,M,K,Q,J;
const num=v=>{
if(v[0]===0)return v[1];
if(v[0]===2)return v[1]?1:0;
if(v[0]===4)return 0;
let s=v[1].trim(),m=/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?(%)?$/.exec(s);
if(!m)X('#VALUE!');
return Number(m[4]?s.slice(0,-1):s);
};
const tx=v=>v[0]===1?v[1]:v[0]===4?'':v[0]===2?v[1]?'TRUE':'FALSE':''+v[1].toPrecision(15)*1;
const bo=v=>{
if(v[0]===2)return v[1];
if(v[0]===0)return v[1]!==0;
if(v[0]===4)return false;
let s=v[1].toLowerCase();
if(s==='true'||s==='false')return s==='true';
X('#VALUE!');
};
const bl=(a,b)=>a[0]===4?[b[0],b[0]===1?'':b[0]===2?false:0]:a;
const cp=(a,b)=>{
a=bl(a,b);b=bl(b,a);
let x=a[0],y=b[0];
if(x!==y)return x-y;
if(a[0]===0)return Math.sign(a[1]-b[1]);
if(a[0]===1){let u=a[1].toLowerCase(),w=b[1].toLowerCase();return u===w?0:u<w?-1:1;}
return a[1]-b[1];
};
const cl=(c,r)=>{
let k=c+','+r,e=C.get(k);
if(!e)return[4,0];
if(e.v)return e.v;
if(K.has(k))X('#CIRC!');
let v=M.get(k);
if(v!==undefined){if(v[0]===3)throw v;return v;}
try{v=ev(e.f);}catch(x){M.set(k,x);throw x;}
M.set(k,v);
return v;
};
const iv=n=>Math.trunc(num(ev(n)));
const ar=(a,n,m=1/0)=>{if(a.length<n||a.length>m)X('#VALUE!');};
const rr=n=>{
if(n[0]===5)return[[[n[1],n[2]]],1,1,n[1],n[2]];
if(n[0]!==6)return null;
let a=Math.min(n[1],n[3]),b=Math.max(n[1],n[3]),c=Math.min(n[2],n[4]),d=Math.max(n[2],n[4]),e=[];
for(let r=c;r<=d;r++)for(let q=a;q<=b;q++)e.push([q,r]);
return[e,b-a+1,d-c+1,a,c];
};
const lk=(cs,v,ty)=>{
let l=-1;
for(let i=0;i<cs.length;i++){
let x;
try{x=cl(cs[i][0],cs[i][1]);}catch(e){continue;}
if(x[0]!==v[0])continue;
let c=cp(x,v);
if(!ty){if(!c)return i;}
else{if(ty===1?c>0:c<0)break;l=i;}
}
return l;
};
const ag=(f,a)=>{
ar(a,1);
let s=[],x=0;
for(let g of a){let z=rr(g),r=z&&z[0];if(r)for(let q of r){let v=cl(q[0],q[1]);if(v[0]===0)s.push(v[1]);}else s.push(num(ev(g)));}
if(f==='AVERAGE'&&!s.length)X('#DIV/0!');
if(f==='SUM'||f==='AVERAGE'){for(let z of s)x+=z;if(!isFinite(x))X('#NUM!');return[0,f==='SUM'?x:x/s.length];}
return[0,s.length?(f==='MIN'?Math.min(...s):Math.max(...s)):0];
};
const ct=a=>{
ar(a,1);
let n=0;
for(let g of a){
let z=rr(g),r=z&&z[0];
if(r)for(let q of r){let v;try{v=cl(q[0],q[1]);}catch(x){continue;}if(v[0]===0)n++;}
else{let v;try{v=ev(g);}catch(x){continue;}if(v[0]===0||v[0]===2)n++;else if(v[0]===1){try{num(v);n++;}catch(x){}}}
}
return[0,n];
};
const vl=a=>{
ar(a,3,4);
let v=ev(a[0]);if(v[0]===4)X('#N/A');
let t=a[1];if(t[0]!==5&&t[0]!==6)X('#VALUE!');
let c=iv(a[2]),p=true;
if(a.length>3)p=bo(ev(a[3]));
let[cs,w,,c0,r0]=rr(t);
if(c<1)X('#VALUE!');
if(c>w)X('#REF!');
let q=lk(cs.filter((_,i)=>i%w===0),v,p?1:0);
if(q<0)X('#N/A');
return cl(c0+c-1,r0+q);
};
const ix=a=>{
ar(a,2,3);
let t=a[0];if(t[0]!==5&&t[0]!==6)X('#VALUE!');
let[,w,h,c0,r0]=rr(t),r,q=1;
if(a.length>2){r=iv(a[1]);q=iv(a[2]);}
else{let x=iv(a[1]);if(h===1&&w>1){q=x;r=1;}else r=x;}
if(r<1||q<1)X('#VALUE!');
if(r>h||q>w)X('#REF!');
return cl(c0+q-1,r0+r-1);
};
const mt=a=>{
ar(a,2,3);
let v=ev(a[0]);if(v[0]===4)X('#N/A');
let t=a[1];if(t[0]!==5&&t[0]!==6)X('#VALUE!');
let ty=1;
if(a.length>2)ty=Math.sign(iv(a[2]));
let[cs,w,h]=rr(t);
if(h>1&&w>1)X('#N/A');
let q=lk(cs,v,ty);
if(q<0)X('#N/A');
return[0,q+1];
};
const D0=Date.UTC(1899,11,30);
const fn=n=>{
let f=n[1],a=n[2];
switch(f){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':return ag(f,a);
case 'COUNT':return ct(a);
case 'IF':{
ar(a,2,3);
return bo(ev(a[0]))?ev(a[1]):a.length>2?ev(a[2]):[2,false];
}
case 'VLOOKUP':return vl(a);
case 'INDEX':return ix(a);
case 'MATCH':return mt(a);
case 'CONCAT':{
ar(a,1);
let s='';
for(let g of a){let z=rr(g),r=z&&z[0];if(r)for(let q of r)s+=tx(cl(q[0],q[1]));else s+=tx(ev(g));}
return[1,s];
}
case 'LEFT':case 'RIGHT':{
ar(a,1,2);
let s=tx(ev(a[0])),m=1;
if(a.length>1)m=iv(a[1]);
if(m<0)X('#VALUE!');
return[1,f==='LEFT'?s.slice(0,m):m?s.slice(-m):''];
}
case 'LEN':{
ar(a,1,1);
return[0,tx(ev(a[0])).length];
}
case 'DATE':{
ar(a,3,3);
let y=iv(a[0]),m=iv(a[1]),d=iv(a[2]);
if(y<1900||y>9999)X('#NUM!');
let s=(Date.UTC(y,m-1,d)-D0)/86400000;
if(!(s>=61&&s<=2958465))X('#NUM!');
return[0,s];
}
case 'YEAR':case 'MONTH':case 'DAY':{
ar(a,1,1);
let s=Math.floor(num(ev(a[0])));
if(s<61||s>2958465)X('#NUM!');
let d=new Date(D0+s*86400000);
return[0,f==='YEAR'?d.getUTCFullYear():f==='MONTH'?d.getUTCMonth()+1:d.getUTCDate()];
}
default:X('#NAME?');
}
};
const bn=n=>{
let a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o==='&')return[1,tx(a)+tx(b)];
if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){let d=cp(a,b);return[2,{'=':!d,'<>':!!d,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]];}
let x=num(a),y=num(b),r;
if(o==='+')r=x+y;
else if(o==='-')r=x-y;
else if(o==='*')r=x*y;
else if(o==='/')r=y===0?X('#DIV/0!'):x/y;
else if(x===0){if(y===0)X('#NUM!');if(y<0)X('#DIV/0!');r=0;}
else{r=Math.pow(x,y);if(isNaN(r))X('#NUM!');}
if(!isFinite(r))X('#NUM!');
return[0,r];
};
const ev=n=>n[0]===5?cl(n[1],n[2]):n[0]===6?X('#VALUE!'):n[0]===7?fn(n):n[0]===8?bn(n):n;
const tk=s=>s.match(/"([^"]|"")*"|\$?[a-z]\$?\d+|[a-z]+|\d*\.?\d+|<>|<=|>=|[^\s]/gi)||[];
const LV=['<=>=<>','&','+-','*/','^'];
const pb=l=>{
if(l===5){
let t=Q[J],x;
if(t==='-'||t==='+'){J++;x=pb(5);if(t==='-')x=[8,'*',[0,-1],x];}
else x=pp();
while(Q[J]==='%'){J++;x=[8,'*',x,[0,0.01]];}
return x;
}
let x=pb(l+1);
while(J<Q.length){let t=Q[J];if(!LV[l].includes(t))break;J++;let y=pb(l+1);x=[8,t,x,y];}
return x;
};
const pp=()=>{
let t=Q[J++];
if(t==='('){let x=pb(0);J++;return x;}
if(t[0]==='"')return[1,t.slice(1,-1).replace(/""/g,'"')];
if(+t==t)return[0,+t];
let u=t.replace(/\$/g,'').toUpperCase();
if(u==='TRUE'||u==='FALSE')return[2,u==='TRUE'];
let m=/^([A-Z])(\d+)$/.exec(u);
if(m){
let c=m[1].charCodeAt(0)-65,r=+m[2];
if(Q[J]===':'){J++;let v=Q[J++].replace(/\$/g,'').toUpperCase(),n=/^([A-Z])(\d+)$/.exec(v);if(n)return[6,c,r,n[1].charCodeAt(0)-65,+n[2]];}
return[5,c,r];
}
if(Q[J]==='('){
J++;let a=[];
if(Q[J]!==')'){for(;;){a.push(pb(0));if(Q[J]===','){J++;continue;}break;}}
J++;
return[7,u,a];
}
return[7,'#NAME?',[]];
};
const gr=(n,s)=>{
if(!n||typeof n!=='object')return;
if(n[0]===5){let k=n[1]+','+n[2],e=C.get(k);if(e&&e.f)s.add(k);return;}
if(n[0]===6){for(let q of rr(n)[0]){let k=q[0]+','+q[1];if(C.get(k)&&C.get(k).f)s.add(k);}return;}
for(let x of n)gr(x,s);
};
const cyc=()=>{
let g=new Map();
for(let[k,e]of C)if(e.f){let s=new Set();gr(e.f,s);g.set(k,s);}
K=new Set();
for(let[k]of g){
let st=[...g.get(k)],sn=new Set();
while(st.length){let n=st.pop();if(n===k){K.add(k);break;}if(sn.has(n))continue;sn.add(n);st.push(...g.get(n));}
}
};
for(let id of rd(I)){
let p=I+'/'+id+'/workbook.txt';
if(!ex(p))continue;
C=new Map();M=new Map();
let F=[];
for(let ln of rf(p,'utf8').split('\n')){
if(!ln)continue;
let[R,w]=ln.split('\t');
let c=R.charCodeAt(0)-65,r=+R.slice(1),k=c+','+r;
if(w[0]==='='){Q=tk(w.slice(1));J=0;C.set(k,{f:pb(0)});F.push([R,c,r]);}
else if(w[0]==="'")C.set(k,{v:[1,w.slice(1)]});
else if(w==='TRUE'||w==='FALSE')C.set(k,{v:[2,w==='TRUE']});
else if(/^-?\d+(\.\d+)?$/.test(w))C.set(k,{v:[0,+w]});
else C.set(k,{v:[1,w]});
}
cyc();
let o=[];
for(let[R,c,r]of F){
let v;
try{v=cl(c,r);}catch(x){v=x;}
o.push(R+'\t'+(v[0]===0?''+v[1]:v[0]===1?JSON.stringify(v[1]):v[0]===2?v[1]?'TRUE':'FALSE':v[0]===3?v[1]:'0'));
}
md(O+'/'+id,{recursive:true});
wf(O+'/'+id+'/values.txt',o.join('\n')+'\n');
}
