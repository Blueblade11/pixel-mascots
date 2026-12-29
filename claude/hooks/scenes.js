/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
var Le=Object.defineProperty;var Ff=(e,f)=>{for(var c in f)Le(e,c,{get:f[c],enumerable:!0})};var Kc={};Ff(Kc,{FEET:()=>Qt,HIGH:()=>_t,NAMES:()=>k1,OWN:()=>A0,REWARDS:()=>j1,SCENES:()=>Hc,SPEED:()=>ve,STAGES:()=>zc,TRIPS:()=>x1,WIDE:()=>Jt,backdrop:()=>E1,backsOf:()=>Pe,cut:()=>Fc,
moving:()=>Ne,nameOf:()=>Re,stageOf:()=>_c});var B0=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],T0=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],F0=[1,2,3,4,5,7,9,13,17,
25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],L0=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],C0=[16,17,18,0,
8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],D0=new Uint8Array(259),A1=e=>{let f=0,c=29;for(;f<c;){let t=f+c+1>>1;F0[t]<=e?f=t:c=t-1}return f};for(let e=0,f=3;f<259;f++){for(;e<28&&B0[e+1]<=
f;)e++;D0[f]=e}var S1=e=>{let f=1,c=0;for(let t=0;t<e.length;){for(let o=Math.min(e.length,t+3800);t<o;t++)c+=f+=e[t];f%=65521,c%=65521}return(c<<16|f)>>>0};function N0(e,f){let c=new Uint8Array(
e.length),t=[...e.keys()].filter(i=>e[i]).map(i=>({n:e[i],all:[i]}));if(t.length<2)return c[t[0]?.all[0]??0]=1,c[t[0]?.all[0]?0:1]=1,c;let o=(i,n)=>i.n-n.n,a=t.sort(o),r=[];for(let i=0;i<
f;i++){t=[];let n=0,l=0;for(;n<a.length||l<r.length;)t.push(l>=r.length||n<a.length&&a[n].n<=r[l].n?a[n++]:r[l++]);if(i===f-1)break;r=[];for(let h=0;h+1<t.length;h+=2)r.push({n:t[h].
n+t[h+1].n,two:[t[h],t[h+1]]})}let s=i=>i.all?c[i.all[0]]++:i.two.forEach(s);return t.slice(0,2*a.length-2).forEach(s),c}function Ce(e){let f=new Uint16Array(17),c=new Uint16Array(
e.length);for(let t of e)t&&f[t+1]++;for(let t=1,o=0;t<17;t++)f[t]=o=o+f[t]<<1;for(let t=0;t<e.length;t++){let o=e[t]?f[e[t]]++:0;for(let a=0;a<e[t];a++,o>>=1)c[t]=c[t]<<1|o&1}return c}
var W0=class{constructor(f){this.a=new Uint8Array(f),this.n=this.v=this.k=0}put(f,c){for(this.v|=f<<this.k,this.k+=c;this.k>7;){if(this.n===this.a.length){let t=new Uint8Array(this.
a.length*2);t.set(this.a),this.a=t}this.a[this.n++]=this.v&255,this.v>>>=8,this.k-=8}}},U0=4e4,De=24,a0=32768;function We(e,f,c,t,o){let a=new Uint32Array(286),r=new Uint32Array(30);
a[256]=1;for(let y=0;y<t;y++)f[y]<256?a[f[y]]++:(a[257+D0[f[y]-256]]++,r[A1(c[y])]++);let s=N0(a,15),i=N0(r,15),n=286,l=30;for(;n>257&&!s[n-1];)n--;for(;l>1&&!i[l-1];)l--;let h=[...s.
subarray(0,n),...i.subarray(0,l)],d=[];for(let y=0;y<h.length;){let j=y;for(;j<h.length&&h[j]===h[y];)j++;let E=j-y;if(h[y]===0)for(;E>2;){let A=Math.min(E,138);d.push(A>10?[18,A-11,
7]:[17,A-3,3]),E-=A}else for(d.push([h[y]]),E--;E>2;){let A=Math.min(E,6);d.push([16,A-3,2]),E-=A}for(;E-- >0;)d.push([h[y]]);y=j}let b=new Uint32Array(19);for(let[y]of d)b[y]++;let u=N0(
b,7),[M,w,p]=[s,i,u].map(Ce),g=19;for(;g>4&&!u[C0[g-1]];)g--;e.put(o?5:4,3),e.put(n-257,5),e.put(l-1,5),e.put(g-4,4);for(let y=0;y<g;y++)e.put(u[C0[y]],3);for(let[y,j,E]of d)e.put(
p[y],u[y]),E&&e.put(j,E);for(let y=0;y<t;y++){let j=f[y];if(j<256){e.put(M[j],s[j]);continue}let E=D0[j-256],A=A1(c[y]);e.put(M[257+E],s[257+E]),T0[E]&&e.put(j-256-B0[E],T0[E]),e.put(
w[A],i[A]),L0[A]&&e.put(c[y]-F0[A],L0[A])}e.put(M[256],s[256])}var H0=class{constructor(f){this.out=new W0(f),this.what=new Uint16Array(U0+300),this.far=new Uint16Array(U0+300),this.
n=0,this.out.put(120,8),this.out.put(156,8)}get full(){return this.n>=U0}byte(f){this.what[this.n++]=f}again(f,c){this.what[this.n]=256+f,this.far[this.n++]=c}part(f=!1){We(this.out,
this.what,this.far,this.n,f),this.n=0}end(f){let{out:c}=this;this.part(!0),c.k&&c.put(0,8-c.k);for(let t of[24,16,8,0])c.put(f>>>t&255,8);return c.a.slice(0,c.n)}};async function R1(e,f=async()=>{}){
let c=new H0(1024+(e.length>>2)),t=new Int32Array(32768).fill(-1),o=new Int32Array(a0),a=s=>{if(s+2>=e.length)return-1;let i=(e[s]<<10^e[s+1]<<5^e[s+2])&32767,n=t[i];return o[s&a0-
1]=n,t[i]=s,n},r=0;for(let s=0;s<e.length;){let i=a(s),n=2,l=0,h=Math.min(258,e.length-s);for(let d=0;i>=0&&s-i<=a0&&d<De&&n<h;d++){if(e[i+n]===e[s+n]){let u=0;for(;u<h&&e[i+u]===e[s+
u];)u++;u>n&&(n=u,l=s-i)}let b=o[i&a0-1];if(b>=i)break;i=b}if(l){c.again(n,l);for(let d=1;d<n;d++)a(s+d);s+=n}else c.byte(e[s++]);c.full?(c.part(),await f()):++r&1023||await f()}return await f(),
c.end(S1(e))}var zf=e=>{let f=new Uint16Array(16),c=new Uint16Array(16),t=new Uint16Array(e.length);for(let o of e)f[o]++;f[0]=0;for(let o=1;o<16;o++)c[o]=c[o-1]+f[o-1];return e.forEach(
(o,a)=>{o&&(t[c[o]++]=a)}),{many:f,list:t}},He=[zf(Uint8Array.from({length:288},(e,f)=>f<144?8:f<256?9:f<280?7:8)),zf(new Uint8Array(30).fill(5))],wf=()=>new Error("not all of it i\
s here");async function Gc(e){let f=new Uint8Array(Math.max(1024,e.length*8)),c=0,t=2,o=0,a=0;if(e.length<6||(e[0]&15)!==8||(e[0]<<8|e[1])%31||e[1]&32)throw new Error("not pressed \
by us");let r=d=>{for(;a<d;){if(t>=e.length)throw wf();o|=e[t++]<<a,a+=8}let b=o&(1<<d)-1;return o>>>=d,a-=d,b},s=({many:d,list:b})=>{let u=0,M=0,w=0;for(let p=1;p<16;p++){u|=r(1);
let g=d[p];if(u-M<g)return b[w+u-M];w+=g,M=M+g<<1,u<<=1}throw wf()},i=d=>{if(c+d<=f.length)return;let b=new Uint8Array(Math.max(f.length*2,c+d));b.set(f),f=b},n=()=>{let d=r(5)+257,
b=r(5)+1,u=r(4)+4,M=new Uint8Array(19);for(let g=0;g<u;g++)M[C0[g]]=r(3);let w=zf(M),p=new Uint8Array(d+b);for(let g=0;g<p.length;){let y=s(w);if(y<16)p[g++]=y;else{let j=y===16?p[g-
1]:0,E=y===16?3+r(2):y===17?3+r(3):11+r(7);if(g+E>p.length||y===16&&!g)throw wf();p.fill(j,g,g+=E)}}return[zf(p.subarray(0,d)),zf(p.subarray(d))]};for(let d=0;!d;){d=r(1);let b=r(2);
if(b===3)throw wf();if(!b){o=a=0;let w=e[t]|e[t+1]<<8;if(t+=4,t+w>e.length)throw wf();i(w),f.set(e.subarray(t,t+w),c),c+=w,t+=w;continue}let[u,M]=b===1?He:n();for(;;){let w=s(u);if(w===
256)break;if(w<256){i(1),f[c++]=w;continue}if(w>285)throw wf();let p=B0[w-257]+r(T0[w-257]),g=s(M),y=g<30?F0[g]+r(L0[g]):0;if(!y||y>c)throw wf();i(p);for(let j=0;j<p;j++,c++)f[c]=f[c-
y]}}let l=S1(f.subarray(0,c)),h=t-(a>>3);if(h+4>e.length||(e[h]<<24|e[h+1]<<16|e[h+2]<<8|e[h+3])>>>0!==l)throw wf();return f.slice(0,c)}var Be=Uint32Array.from({length:256},(e,f)=>{for(let c=0;c<8;c++)f=f&1?f>>>1^3988292384:f>>>1;return f}),Fe=e=>{let f=-1;for(let c=0;c<e.length;c++)f=f>>>8^Be[(f^e[c])&255];return~f},
_f=(e,f)=>{let c=new Uint8Array(12+f.length),t=new DataView(c.buffer);return t.setUint32(0,f.length),c.set([...e].map(o=>o.charCodeAt(0)),4),c.set(f,8),t.setUint32(8+f.length,Fe(c.
subarray(4,8+f.length))),c};function ze(e){let f=new Map,c=new Uint8Array(e.length),t=-1,o=0;for(let a=0;a<e.length;a++){if(e[a]!==t&&(t=e[a],o=f.get(t),o===void 0)){if(f.size===256)
return null;f.set(t,o=f.size)}c[a]=o}return{colours:[...f.keys()],out:c}}var P1=e=>{let f=new Uint8Array(e.reduce((t,o)=>t+o.length,0)),c=0;for(let t of e)f.set(t,c),c+=t.length;return f},
_e=(e,f,c)=>{let t=new DataView(new ArrayBuffer(13));return t.setUint32(0,e),t.setUint32(4,f),t.setUint8(8,8),t.setUint8(9,c),P1([Uint8Array.of(137,80,78,71,13,10,26,10),_f("IHDR",
new Uint8Array(t.buffer))])};async function N1({width:e,height:f,px:c},t=async()=>{}){let o=ze(c),a=o?1:4,r=o?o.out:new Uint8Array(c.buffer,c.byteOffset,c.length*4),s=1+e*a,i=new Uint8Array(
s*f);for(let l=0;l<f;l++){let h=l*s,d=r.subarray(l*e*a,(l+1)*e*a),b=l&&r.subarray((l-1)*e*a,l*e*a),u=!!b;for(let M=0;u&&M<d.length;M++)u=d[M]===b[M];u?i[h]=2:i.set(d,h+1)}await t();
let n=[_e(e,f,o?3:6)];return o&&(n.push(_f("PLTE",Uint8Array.from(o.colours.flatMap(l=>[l&255,l>>>8&255,l>>>16&255])))),n.push(_f("tRNS",Uint8Array.from(o.colours,l=>l>>>24)))),n.push(
_f("IDAT",await R1(i,t)),_f("IEND",new Uint8Array)),P1(n)}var r0=class{set src(f){Promise.resolve().then(()=>f?.width?(this.from=f,this.onload?.()):this.onerror?.(new Error("no picture")))}get width(){return this.from.width}get height(){return this.
from.height}get px(){return this.from.px}},T1=async(e,f)=>{let c=await N1(e,f);return{type:"image/png",arrayBuffer:async()=>c.buffer}},L1=({width:e,height:f,px:c})=>{let t=2166136261,
o=5381;for(let a=0;a<c.length;a++)t=Math.imul(t^c[a],16777619),o=Math.imul(o,33)+c[a]|0;return`${e}x${f} ${t} ${o}`},C1=(e,f)=>class D1{constructor(t=""){let o=typeof t=="string"?e(
t.replace(/^none$/,"")):t;["a","b","c","d","e","f"].forEach((a,r)=>this[a]=o[r])}multiply(t){let o=a=>[a.a,a.b,a.c,a.d,a.e,a.f];return new D1(f(o(this),o(t)))}},U1=/^(#[0-9a-f]{3,8}|rgba?\([^)]*\))$/i,
W1=e=>{let f=e?.style||{},c=[f.backgroundColor,f.background].find(t=>U1.test(t||""))||"transparent";return e?.opacity?{width:`${e.offsetWidth}px`,height:`${e.offsetHeight}px`,opacity:String(
e.opacity()),transform:`matrix(${e.matrix().join()})`,transformOrigin:"0 0",backgroundColor:c,backgroundImage:"none",color:U1.test(f.color||"")?f.color:"#ffffff",fontSize:/px$/.test(
f.fontSize||"")?f.fontSize:"14px",clipPath:"none",borderTopLeftRadius:"0px",borderTopWidth:"0px",boxShadow:"none",overflow:f.overflow||"visible",cursor:"auto"}:{backgroundColor:c,cursor:"\
auto"}};var H1=(e,f=40)=>{let c=performance.now();return async()=>{performance.now()-c<f||(await new Promise(e),c=performance.now())}};var ft=[1,0,0,1,0,0],Y=(e,f)=>[e[0]*f[0]+e[2]*f[1],e[1]*f[0]+e[3]*f[1],e[0]*f[2]+e[2]*f[3],e[1]*f[2]+e[3]*f[3],e[0]*f[4]+e[2]*f[5]+e[4],e[1]*f[4]+e[3]*f[5]+e[5]],Ke=([e,f,c,t,o,a])=>{
let r=e*t-f*c;return r?[t/r,-f/r,-c/r,e/r,(c*a-t*o)/r,(f*o-e*a)/r]:null},n0=new Map,B1=e=>{let f=n0.get(e);if(f!==void 0)return f;let c;if(e[0]==="#"){let s=e.length<6?"#"+[...e.slice(
1)].map(i=>i+i).join(""):e;c=[1,3,5,7].map(i=>parseInt(s.slice(i,i+2)||"ff",16))}else{let s=(e.match(/[\d.]+%?/g)||[]).map((i,n)=>i.endsWith("%")?parseFloat(i)*(n<3?2.55:.01):+i);c=
s.length<3?[0,0,0,e==="transparent"?0:255]:[...s.slice(0,3),(s[3]??1)*255]}let[t,o,a,r]=c.map(s=>Math.max(0,Math.min(255,Math.round(s))));return f=(r<<24|a<<16|o<<8|t)>>>0,n0.size>
4e3&&n0.clear(),n0.set(e,f),f},s0=(e,f)=>{let c=(e>>>24)/255;if(c===1||!f)return e;if(!c)return f;let t=(f>>>24)/255*(1-c),o=c+t,a=r=>Math.round(((e>>>r&255)*c+(f>>>r&255)*t)/o)<<r;
return(Math.round(o*255)<<24|a(16)|a(8)|a(0))>>>0},pf=(e,f)=>f>=1?e:(Math.round((e>>>24)*f)<<24|e&16777215)>>>0,F1={em:1,letters:{"?":[.6,""]}},z1={pixel:F1,small:F1},_1=new Map;function qe(e,f){
let c=e.em+f,t=_1.get(c);if(t)return t;t=[];let o=[0,0],a=o,r=s=>{s[1]!==o[1]&&t.push([...o,...s]),o=s};for(let[,s,i]of(e.letters[f]?.[1]||"").matchAll(/([mlq])([^mlq]*)/g)){let n=(i.
match(/-?\d+/g)||[]).map(Number),l=[o[0]+n[0],o[1]+n[1]];if(s==="m")r(a),o=a=l;else if(s==="l")r(l);else{let h=[l[0]+n[2],l[1]+n[3]],d=o,b=6;for(let u=1;u<=b;u++){let M=u/b,w=1-M;r(
[0,1].map(p=>w*w*d[p]+2*w*M*l[p]+M*M*h[p]))}o=h}}return r(a),_1.set(c,t),t}var l0=new Map;function Ge(e,f,c,t,o,a){let r=[e.em,f,c.toFixed(2),t,o,a].join(),s=l0.get(r);if(s)return s;
let i=c/e.em,n=qe(e,f).map(([l,h,d,b])=>[l*i+t,h*i+o,d*i+t,b*i+o]);if(!n.length)s={x:0,y:0,w:0,h:0,a:[]};else{let l=Math.ceil(a),h=Math.floor(Math.min(...n.flatMap(p=>[p[0],p[2]])))-
l,d=Math.floor(Math.min(...n.flatMap(p=>[p[1],p[3]])))-l,b=Math.ceil(Math.max(...n.flatMap(p=>[p[0],p[2]])))+l+2-h,u=Math.ceil(Math.max(...n.flatMap(p=>[p[1],p[3]])))+l+1-d,M=new Float32Array(
b*u+1);for(let[p,g,y,j]of n){let E=g<j?1:-1;E<0&&([p,g,y,j]=[y,j,p,g]);let A=(y-p)/(j-g);for(let R=Math.floor(g);R<j;R++){let U=Math.max(g,R),L=Math.min(j,R+1),C=(L-U)*E;if(!C)continue;
let K=p+(U-g)*A,G=p+(L-g)*A,[tt,at]=K<G?[K,G]:[G,K],$=(R-d)*b-h,st=Math.floor(tt),Ef=Math.ceil(at);if(Ef<=st+1){let mf=(tt+at)/2-st;M[$+st]+=C*(1-mf),M[$+st+1]+=C*mf}else{let mf=1/
(at-tt),I1=tt-st,Te=at-Ef+1,S0=.5*mf*(1-I1)**2,R0=.5*mf*Te**2;if(M[$+st]+=C*S0,Ef===st+2)M[$+st+1]+=C*(1-S0-R0);else{let O1=mf*(1.5-I1);M[$+st+1]+=C*(O1-S0);for(let P0=st+2;P0<Ef-1;P0++)
M[$+P0]+=C*mf;M[$+Ef-1]+=C*(1-O1-(Ef-st-3)*mf-R0)}M[$+Ef]+=C*R0}}}let w=new Uint8Array(b*u);for(let p=0;p<u;p++){let g=0;for(let y=0;y<b;y++)g+=M[p*b+y],w[p*b+y]=Math.min(255,Math.
round(Math.abs(g)*255))}if(a){let p=new Uint8Array(b*u);for(let g=0;g<u;g++)for(let y=0;y<b;y++){let j=w[g*b+y];if(j)for(let E=Math.max(0,g-l);E<=Math.min(u-1,g+l);E++)for(let A=Math.
max(0,y-l);A<=Math.min(b-1,y+l);A++){let R=a+.5-Math.hypot(A-y,E-g),U=j*Math.max(0,Math.min(1,R));U>p[E*b+A]&&(p[E*b+A]=U)}}w=p}s={x:h,y:d,w:b,h:u,a:w}}return l0.size>6e3&&l0.clear(),
l0.set(r,s),s}var K1=(e,f)=>e.letters[f]?f:"?",q1={m:ft,box:null,globalAlpha:1,globalCompositeOperation:"source-over",fillStyle:"#000000",strokeStyle:"#000000",lineWidth:1,font:"10\
px",textAlign:"left",textBaseline:"alphabetic",imageSmoothingEnabled:!0},i0=class{constructor(f){this.canvas=f,this.fresh()}fresh(){Object.assign(this,q1,{stack:[]})}save(){this.stack.
push(Object.fromEntries(Object.keys(q1).map(f=>[f,this[f]])))}restore(){this.stack.length&&Object.assign(this,this.stack.pop())}translate(f,c){this.m=Y(this.m,[1,0,0,1,f,c])}scale(f,c){
this.m=Y(this.m,[f,0,0,c,0,0])}setTransform(...f){this.m=f}beginPath(){this.path=null}rect(...f){this.path=f}clip(){let f=this.room(...this.path),c=this.box;this.box=c?[Math.max(f[0],
c[0]),Math.max(f[1],c[1]),Math.min(f[2],c[2]),Math.min(f[3],c[3])]:f}room(f,c,t,o){let{m:a}=this;if(!a[1]&&!a[2]&&a[0]>0&&a[3]>0)return[Math.round(a[0]*f+a[4]-1e-6),Math.round(a[3]*
c+a[5]-1e-6),Math.round(a[0]*(f+t)+a[4]-1e-6),Math.round(a[3]*(c+o)+a[5]-1e-6)];let r=[a[0]*f+a[2]*c,a[0]*(f+t)+a[2]*c,a[0]*f+a[2]*(c+o),a[0]*(f+t)+a[2]*(c+o)],s=[a[1]*f+a[3]*c,a[1]*
(f+t)+a[3]*c,a[1]*f+a[3]*(c+o),a[1]*(f+t)+a[3]*(c+o)];return[Math.min(...r)+a[4],Math.min(...s)+a[5],Math.max(...r)+a[4],Math.max(...s)+a[5]].map(i=>Math.round(i-1e-6))}seen([f,c,t,
o]){let{canvas:a,box:r}=this,s=[Math.max(0,f),Math.max(0,c),Math.min(a.width,t),Math.min(a.height,o)];return r?[Math.max(s[0],r[0]),Math.max(s[1],r[1]),Math.min(s[2],r[2]),Math.min(
s[3],r[3])]:s}mixer(){let f=this.globalCompositeOperation;return f==="copy"?c=>c:f==="source-in"?(c,t)=>pf(c,(t>>>24)/255):s0}tint(f,c){let{width:t,px:o}=this.canvas,[a,r,s,i]=this.
seen(f),n=0,l=c;if(c>>>24)for(let h=r;h<i;h++)for(let d=h*t+a,b=h*t+s;d<b;d++)o[d]!==n&&(l=s0(c,n=o[d])),o[d]=l;this.canvas.turn++}lay(f,c,t,o){let{width:a,px:r}=this.canvas,[s,i,n,
l]=this.seen(f),h=f[0],d=n-s,b=-1,u=!1;if(d>0)for(let M=i;M<l;M++){let w=o(M),p=M*a+s;if(w===b&&u){r.copyWithin(p,p-a,p-a+d);continue}b=w,u=!0;for(let g=0,y=s-h;g<d;g++,y++){let j=c[w+
t[y]];j>=4278190080?r[p+g]=j:(u=!1,j>16777215&&(r[p+g]=s0(j,r[p+g])))}}this.canvas.turn++}put(f,c){let{canvas:t}=this,[o,a,r,s]=this.seen(f),i=this.mixer(),n=this.globalCompositeOperation;
if(n!=="source-over"){let[l,h,d,b]=this.seen([0,0,t.width,t.height]);for(let u=h;u<b;u++)for(let M=l;M<d;M++)(M<o||u<a||M>=r||u>=s)&&(t.px[u*t.width+M]=0)}for(let l=a;l<s;l++)for(let h=o,
d=l*t.width+o;h<r;h++,d++){let b=c(h,l);(b>>>24||n!=="source-over")&&(t.px[d]=i(b,t.px[d]))}t.turn++}turned(f,c,t,o,a){let r=Ke(this.m);if(!r)return;let[s,i,n,l]=this.room(f,c,t,o);
this.put([s-1,i-1,n+1,l+1],(h,d)=>{let b=r[0]*(h+.5)+r[2]*(d+.5)+r[4]-f,u=r[1]*(h+.5)+r[3]*(d+.5)+r[5]-c;return b>=0&&u>=0&&b<t&&u<o?a(b,u):0})}fillRect(f,c,t,o){let a=pf(B1(this.fillStyle),
this.globalAlpha);if(this.m[1]||this.m[2])return this.turned(f,c,t,o,()=>a);let r=this.room(f,c,t,o);if(this.globalCompositeOperation==="source-over"){if(a<4278190080)return this.tint(
r,a);let{canvas:s}=this,[i,n,l,h]=this.seen(r);if(l>i)for(let d=n;d<h;d++)s.px.fill(a,d*s.width+i,d*s.width+l);s.turn++;return}return this.put(r,()=>a)}clearRect(f,c,t,o){let{canvas:a}=this,
[r,s,i,n]=this.seen(this.room(f,c,t,o));if(i>r)for(let l=s;l<n;l++)a.px.fill(0,l*a.width+r,l*a.width+i);a.turn++}drawImage(f,...c){let{width:t,px:o}=f,a=f.height,[r,s,i,n,l,h,d,b]=c.
length>4?c:[0,0,t,a,c[0],c[1],c[2]??t,c[3]??a],{m:u,globalAlpha:M}=this;if(!(d>0)||!(b>0)||!(i>0)||!(n>0)||!o)return;let w=(at,$)=>o[Math.min(a-1,Math.floor($))*t+Math.min(t-1,Math.
floor(at))];if(u[1]||u[2])return this.turned(l,h,d,b,(at,$)=>pf(w(r+at/d*i,s+$/b*n),M));let p=this.room(l,h,d,b),[g,y,j,E]=p,A=i/(j-g)*Math.sign(u[0]),R=n/(E-y)*Math.sign(u[3]),U=u[0]<
0?r+i:r,L=u[3]<0?s+n:s;if(this.imageSmoothingEnabled&&(Math.abs(A)%1||Math.abs(R)%1||Math.abs(A)>1))return this.put(p,(at,$)=>pf(Xe(o,t,[U+(at-g)*A,U+(at+1-g)*A],[L+($-y)*R,L+($+1-
y)*R],[r,s,i,n]),M));let C=Int32Array.from({length:Math.max(0,j-g)},(at,$)=>Math.min(t-1,Math.floor(U+($+.5)*A))),K=at=>Math.min(a-1,Math.floor(L+(at-y+.5)*R))*t;if(M===1&&this.globalCompositeOperation===
"source-over")return this.lay(p,o,C,K);let G=-1,tt=0;return this.put(p,(at,$)=>{$!==G&&(G=$,tt=K($));let st=o[tt+C[at-g]];return M===1?st:pf(st,M)})}createImageData(f,c){return{width:f,
height:c,data:new Uint8ClampedArray(f*c*4)}}getImageData(f,c,t,o){let{canvas:a}=this,r=new Uint32Array(t*o);for(let s=0;s<o;s++)if(c+s>=0&&c+s<a.height){let i=(c+s)*a.width+f;r.set(
a.px.subarray(i,Math.min(i+t,(c+s+1)*a.width)),s*t)}return{width:t,height:o,data:new Uint8ClampedArray(r.buffer)}}putImageData(f,c=0,t=0){let{canvas:o}=this,{width:a,height:r,data:s}=f,
i=new Uint32Array(s.buffer,s.byteOffset,a*r);if(!c&&!t&&a===o.width&&r===o.height)o.px=i.slice();else for(let n=Math.max(0,-t);n<Math.min(r,o.height-t);n++)for(let l=Math.max(0,-c);l<
Math.min(a,o.width-c);l++)o.px[(t+n)*o.width+c+l]=i[n*a+l];o.turn++}get type(){let f=+/([\d.]+)px/.exec(this.font)?.[1]||10,c=/'Pixel Mascots'/.test(this.font)?z1.pixel:z1.small;return{
size:f,font:c}}measureText(f){let{size:c,font:t}=this.type;return{width:[...String(f)].reduce((o,a)=>o+t.letters[K1(t,a)][0],0)*c/t.em}}letter({w:f,h:c,a:t},o,a,r){let{width:s,px:i}=this.
canvas,[n,l,h,d]=this.seen([o,a,o+f,a+c]);for(let b=l;b<d;b++)for(let u=n,M=(b-a)*f+n-o,w=b*s+n;u<h;u++,M++,w++)t[M]&&(i[w]=s0(pf(r,t[M]/255),i[w]));this.canvas.turn++}words(f,c,t,o,a=0){
let{font:r,size:s}=this.type,{m:i}=this,n=Math.hypot(i[0],i[1]),l=s*n,h=this.measureText(f).width,d=c-{left:0,start:0,center:h/2,right:h,end:h}[this.textAlign],b=t+({top:.8,middle:.33}[this.
textBaseline]||0)*s,u=pf(B1(o),this.globalAlpha),M=d;for(let w of String(f)){let p=K1(r,w),g=i[0]*M+i[2]*b+i[4],y=i[1]*M+i[3]*b+i[5],[j,E]=[g,y].map(K=>Math.round(K*4)/4),[A,R]=[Math.
floor(j),Math.floor(E)],U=Ge(r,p,l,j-A,E-R,a*n),[L,C]=[A+U.x,R+U.y];U.w&&this.globalCompositeOperation==="source-over"?this.letter(U,L,C,u):U.w&&this.put([L,C,L+U.w,C+U.h],(K,G)=>pf(
u,U.a[(G-C)*U.w+K-L]/255)),M+=r.letters[p][0]*s/r.em}}fillText(f,c,t){this.words(f,c,t,this.fillStyle)}strokeText(f,c,t){this.words(f,c,t,this.strokeStyle,this.lineWidth/2)}};function Xe(e,f,[
c,t],[o,a],[r,s,i,n]){c>t&&([c,t]=[t,c]),o>a&&([o,a]=[a,o]),t-c<1&&([c,t]=[(c+t)/2-.5,(c+t)/2+.5]),a-o<1&&([o,a]=[(o+a)/2-.5,(o+a)/2+.5]);let l=0,h=0,d=0,b=0,u=0;for(let M=Math.floor(
o);M<a;M++){let w=Math.min(M+1,a)-Math.max(M,o),p=Math.max(s,Math.min(s+n-1,M))*f;for(let g=Math.floor(c);g<t;g++){let y=w*(Math.min(g+1,t)-Math.max(g,c)),j=e[p+Math.max(r,Math.min(
r+i-1,g))],E=y*(j>>>24);u+=y,b+=E,l+=E*(j&255),h+=E*(j>>>8&255),d+=E*(j>>>16&255)}}return b?(Math.round(b/u)<<24|Math.round(d/b)<<16|Math.round(h/b)<<8|Math.round(l/b))>>>0:0}var Rf=new Map,b0=new Map,u0=0,Y1=(e,f=0,c=0)=>(Rf.set(++u0,{fn:e,at:performance.now()+(+f||0),every:c}),u0),ut=(e,f)=>Y1(e,f),xt=(e,f)=>Y1(e,f,Math.max(4,f||0)),Mt=e=>{Rf.delete(e)},
jt=Mt,vt=e=>(b0.set(++u0,e),u0),Et=e=>{b0.delete(e)},It=()=>Math.min(...[...Rf.values()].map(e=>e.at));function Ot(e=performance.now()){for(let[c,t]of[...Rf].filter(([,o])=>o.at<=e).
sort((o,a)=>o[1].at-a[1].at))Rf.has(c)&&(t.every?t.at=e+t.every:Rf.delete(c),t.fn());let f=[...b0.values()];b0.clear();for(let c of f)c(e);for(let c of[...d0])c.step(e)}var Kf=new Map,
mt=(e,f)=>{Kf.has(e)||Kf.set(e,new Set),Kf.get(e).add(f)},wt=(e,f)=>{Kf.get(e)?.delete(f)},lt=(e,f={})=>{for(let c of[...Kf.get(e)||[]])c({type:e,preventDefault(){},...f})},d0=new Set,
_0=class{constructor(f,c,t){let o=c.length-1;this.keys=c.map((a,r)=>({at:a.offset??r/o,m:a.transform&&q0(a.transform,f),o:a.opacity})),Object.assign(this,{e:f,ms:t.duration||1,delay:t.
delay||0,fill:t.fill,easing:t.easing,t0:performance.now()}),d0.add(this)}step(f){let c=f-this.t0-this.delay;if(c<0&&this.fill!=="both")return;let t=Math.max(0,Math.min(1,c/this.ms)),
o=t===1;this.easing==="ease-out"?t=1-(1-t)**2:this.easing==="ease-in"?t*=t:/ease/.test(this.easing)&&(t=t*t*(3-2*t));let a=Math.max(0,this.keys.findLastIndex(l=>l.at<=t)),r=this.keys[a],
s=this.keys[Math.min(a+1,this.keys.length-1)],i=s.at>r.at?(t-r.at)/(s.at-r.at):0,n=(l,h)=>l+(h-l)*i;this.now={m:r.m&&r.m.map((l,h)=>n(l,(s.m||r.m)[h])),o:r.o===void 0?void 0:n(+r.o,
+(s.o??r.o))},this.e.motion=this,o&&(d0.delete(this),(!this.fill||this.fill==="none"||this.fill==="backwards")&&this.cancel(),this.onfinish?.())}cancel(){d0.delete(this),this.e.motion===
this&&(this.e.motion=null)}};var h0=new Map;function q0(e,f){if(!e)return ft;let c=h0.get(e);if(c&&!e.includes("%"))return c;c=ft;for(let[,t,o]of e.matchAll(/(\w+)\(([^)]*)\)/g)){let a=o.split(","),r=[f?.offsetWidth||
0,f?.offsetHeight||0],s=a.map((n,l)=>n.includes("%")?parseFloat(n)/100*r[t==="translateY"?1:l]:parseFloat(n)),i=a[0].includes("deg")?s[0]*Math.PI/180:s[0];c=Y(c,t==="translate"?[1,
0,0,1,s[0],s[1]||0]:t==="translateX"?[1,0,0,1,s[0],0]:t==="translateY"?[1,0,0,1,0,s[0]]:t==="rotate"?[Math.cos(i),Math.sin(i),-Math.sin(i),Math.cos(i),0,0]:t==="scale"?[s[0],0,0,s[1]??
s[0],0,0]:t==="scaleX"?[s[0],0,0,1,0,0]:t==="scaleY"?[1,0,0,s[0],0,0]:t==="skewX"?[1,0,Math.tan(i),1,0,0]:t==="matrix"?s:ft)}return h0.size>4e3&&h0.clear(),h0.set(e,c),c}var At=C1(
q0,Y),St=r0,rt=class{constructor(f,c,t=f.length/4/c){Object.assign(this,{width:c,height:t,data:f})}},G1={"pxm-front":5,"pxm-back":0,"pxm-top":3,"pxm-behind":1,"pxm-among":2,"pxm-sh\
ade":0,"pxm-say":6,"pxm-wish":6},X1={"pxm-pet":2,"pxm-thing":4,"pxm-ball":4,"pxm-little":4,"pxm-extra":4},$1=e=>e.startsWith("--")?e:e.replace(/-(\w)/g,(f,c)=>c.toUpperCase()),K0=class{constructor(f){
Object.defineProperty(this,"e",{value:f,enumerable:!1})}setProperty(f,c){this[$1(f)]=c}set cssText(f){for(let c of f.split(";")){let t=c.indexOf(":");t>0&&(this[$1(c.slice(0,t).trim())]=
c.slice(t+1).trim())}}},V={w:8,h:16,most:30};function it(e,f=V.most){let c=String(e).split(`
`);if(c.length>1)return c.flatMap(a=>it(a,f));let t=[],o="";for(let a of c[0].split(/\s+/)){for(;a.length>f;)o&&t.push(o),t.push(a.slice(0,f)),a=a.slice(f),o="";o&&o.length+1+a.length>
f?(t.push(o),o=a):o=o?`${o} ${a}`:a}return o&&t.push(o),t}var $e=0,et=class{constructor(f){Object.assign(this,{tagName:f.toUpperCase(),kids:[],parentElement:null,names:new Set,told:{},
style:new K0(this),n:++$e}),this._text="",this.fades=null,f==="canvas"&&Object.assign(this,{px:new Uint32Array(300*150),_w:300,_h:150,turn:0});let c=this.names;this.classList={add:(...t)=>t.
forEach(o=>this.gets(o)),remove:(...t)=>t.forEach(o=>c.delete(o)),contains:t=>c.has(t),toggle:(t,o=!c.has(t))=>(o?this.gets(t):c.delete(t),o)}}gets(f){!f||this.names.has(f)||(this.
names.add(f),f==="pxm-fade"&&(this.fades={from:this.opacity(),to:0,t0:performance.now(),ms:200}))}get className(){return[...this.names].join(" ")}set className(f){this.names.clear();
for(let c of f.split(/\s+/))c&&this.names.add(c)}get textContent(){return this._text||this.kids.map(f=>f.textContent).join("")}set textContent(f){this.replaceChildren(),this._text=
String(f)}get width(){return this._w}set width(f){this._w=f|0,this.blank()}get height(){return this._h}set height(f){this._h=f|0,this.blank()}blank(){this.px&&(this.px=new Uint32Array(
this._w*this._h),this.pen?.fresh(),this.turn++)}getContext(){return this.pen||=new i0(this)}toDataURL(){return this}mark(){return L1(this)}toBlob(f){T1(this,H1(c=>ut(c))).then(f,()=>f(
null))}put(f,c){f.remove(),this.kids.splice(c,0,f),f.parentElement=this}append(...f){for(let c of f)c.remove(),this.put(c,this.kids.length)}appendChild(f){return this.append(f),f}prepend(f){
this.put(f,0)}before(f){f!==this&&(f.remove(),this.parentElement?.put(f,this.parentElement.kids.indexOf(this)))}after(f){f!==this&&(f.remove(),this.parentElement?.put(f,this.parentElement.
kids.indexOf(this)+1))}remove(){let f=this.parentElement?.kids;f&&f.splice(f.indexOf(this),1),this.parentElement=null}replaceChildren(){for(let f of[...this.kids])f.remove()}get isConnected(){
let f=this;for(;f.parentElement;)f=f.parentElement;return!!f.root}contains(f){for(;f;f=f.parentElement)if(f===this)return!0;return!1}compareDocumentPosition(f){let c=this.parentElement?.
kids||[];return c.indexOf(f)>c.indexOf(this)?4:2}getElementsByTagName(f){let c=[],t=f.toUpperCase(),o=a=>{for(let r of a.kids)r.tagName===t&&c.push(r),o(r)};return o(this),c}get children(){
return this.kids}querySelector(f){return this.getElementsByTagName(f)[0]||null}matches(){return!1}closest(){return null}setAttribute(f,c){this.told[f]=String(c)}getAttribute(f){return this.
told[f]??null}get offsetWidth(){if(this.names.has("pxm-say"))return Math.max(...this.said.map(c=>c.length))*V.w+2*V.w;if(this._text)return this._text.length*V.w;let f=parseFloat(this.
style.width);return Number.isFinite(f)?f:this.px?this._w:0}get offsetHeight(){if(this.names.has("pxm-say"))return this.said.length*V.h;if(this._text)return V.h;let f=parseFloat(this.
style.height);return Number.isFinite(f)?f:this.px&&this._w?this.offsetWidth*this._h/this._w:0}get most(){return V.most+(V.most>33&&this.names.has("pxm-tag")?4:0)}get said(){return(this.
wrapped?.text===this.textContent?this.wrapped:this.wrapped={text:this.textContent,l:it(this.textContent,this.most)}).l}get offsetLeft(){return parseFloat(this.style.left)||0}get offsetTop(){
return parseFloat(this.style.top)||0}get clientWidth(){return this.offsetWidth}get clientHeight(){return this.offsetHeight}get level(){let f=this.style.zIndex;if(f!==void 0&&f!=="")
return+f;for(let c in G1)if(this.names.has(c))return G1[c];for(let c in X1)if(this.names.has(c))return X1[c];return 0}matrix(){let f=this.style,t=this.motion?.now?.m||q0(f.transform,
this);if(f.scale){let[o,a=o]=String(f.scale).split(" ").map(Number);t=Y([o,0,0,a,0,0],t)}if(t!==ft&&f.transformOrigin&&!/^0 0/.test(f.transformOrigin)){let o=[this.offsetWidth,this.
offsetHeight],[a,r]=f.transformOrigin.split(" ").map((s,i)=>s.includes("%")?parseFloat(s)/100*o[i]:parseFloat(s));t=Y(Y([1,0,0,1,a,r],t),[1,0,0,1,-a,-r])}return t}opacity(f=performance.
now()){let c=this.style.opacity,t=c===void 0||c===""?this.names.has("pxm-shade")?0:1:+c;if(this.motion?.now?.o!==void 0)return this.motion.now.o;let o=/opacity ([\d.]+)(ms|s)/.exec(
this.style.transition||""),a=this.names.has("pxm-shade")?700:o?o[1]*(o[2]==="s"?1e3:1):0;this.names.has("pxm-fade")?t=0:a&&this.fades?.to!==t&&(this.fades={from:this.fades?this.shown??
t:this.names.has("pxm-shade")?0:1,to:t,t0:f,ms:a});let r=this.fades;if(r&&(a||this.names.has("pxm-fade"))){let s=Math.min(1,(f-r.t0)/r.ms);t=r.from+(r.to-r.from)*s}return this.shown=
t}getBoundingClientRect(){let f=this.offsetWidth,c=this.offsetHeight,t=this.matrix();for(let l=this.parentElement;l;l=l.parentElement)t=Y(l.matrix(),t);let o=[t[4],t[4]+t[0]*f,t[4]+
t[2]*c,t[4]+t[0]*f+t[2]*c],a=[t[5],t[5]+t[1]*f,t[5]+t[3]*c,t[5]+t[1]*f+t[3]*c],r=Math.min(...o),s=Math.max(...o),i=Math.min(...a),n=Math.max(...a);return{left:r,right:s,top:i,bottom:n,
x:r,y:i,width:s-r,height:n-i}}getClientRects(){return this.isConnected?[this.getBoundingClientRect()]:[]}checkVisibility(){return!0}animate(f,c){return new _0(this,f,typeof c=="num\
ber"?{duration:c}:c)}setPointerCapture(){gf.on=this}},ct=new et("div");ct.root=!0;var Dt=[],pt={hidden:!1,visibilityState:"visible",baseURI:"https://localhost/",fonts:{load:async()=>[]},
body:ct,createElement:e=>new et(e),hasFocus:()=>pt.focused!==!1,addEventListener:mt,removeEventListener:wt,elementsFromPoint:(e,f)=>Dt.filter(c=>e>=c.left&&e<=c.right&&f>=c.top&&f<=
c.bottom)},Rt=W1,gt=2,Pt=e=>{gt=e},Nt=void 0,z0=new Map,yt={onWrite:null},Ut={getItem:e=>z0.get(e)??null,setItem:(e,f)=>{z0.set(e,f),yt.onWrite?.(e,f)},removeItem:e=>z0.delete(e)},
gf={on:null,pressed:null},Ye=["pxm-wish","pxm-hit","pxm-more","pxm-thing","pxm-coin","pxm-ball","pxm-little","pxm-press"];function Ve(e,f,c){if(e.style.pointerEvents==="none"||e.style.
visibility==="hidden"||e.names.has("pxm-more")&&!e.parentElement.names.has("pxm-near")||!(e.names.has("pxm-say")&&e.tagName==="BUTTON")&&!Ye.some(a=>e.names.has(a))||e.names.has("p\
xm-picked"))return!1;let o=e.getBoundingClientRect();return e.kids[0]?.px&&!o.height&&(o=e.kids[0].getBoundingClientRect()),e.names.has("pxm-more")&&(o={...o,right:o.left+ht(e)+8,bottom:o.
top+ht(e)+8}),f>=o.left&&f<=o.right&&c>=o.top&&c<=o.bottom}var ht=e=>parseFloat(e.style["--dots"])||22;function dt(e,f){let c=null,t=(o,a)=>{Ve(o,e,f)&&(!c||a>=c.z)&&(c={e:o,z:a});
for(let r of o.kids)t(r,o===ct?r.level:a)};for(let o of ct.kids)t(o,o.level);return c?.e||null}function Tt(e,f,c,t=0){let o=gf.on||dt(f,c),a={type:"pointer"+e,clientX:f,clientY:c,button:t,
buttons:e==="up"?0:gf.pressed||e==="down"?1:0,pointerType:"mouse",pointerId:1,isTrusted:!0,target:o,preventDefault(){}};if(e==="down"&&(gf.pressed=o),lt(a.type,a),e==="down"&&t===2){
gf.pressed=null,o?.oncontextmenu?.(a);return}if(o?.["on"+a.type]?.(a),e!=="up")return;let r=gf.pressed;gf.on=gf.pressed=null,r&&dt(f,c)===r&&(lt("click",{...a,type:"click"}),r.onclick?.(
a))}var Jt=194,_t=104,Qt=97,x=0,O=194,v=0,P=104,S="#17131c",V1=new Map,qf=e=>{let f=V1.get(e);return f||V1.set(e,f=[1,3,5,7].map(c=>c<e.length?parseInt(e.slice(c,c+2),16):255)),f};function D(e=0,f=0,c=0){x=-e,O=194+e,v=-f,P=104+c;let t=new of(194+e*2,P-v);return t.ox=e,t.oy=f,t}var m=e=>{let f=Math.sin(e*127.1+11.7)*43758.5453;return f-Math.floor(f)},k=(e,f,c)=>{
let t=qf(e),o=qf(f);return"#"+[0,1,2].map(a=>Math.round(t[a]+(o[a]-t[a])*c).toString(16).padStart(2,"0")).join("")},T=e=>[k(e,"#1a1030",.42),e,k(e,"#fff0cf",.28),k(e,"#fff6e0",.58)],
Q1=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],J1=(e,f,c,t)=>Math.floor(e*t+.5+(Q1[c%4*4+f%4]/16-.5)*.45)/t,of=class e{constructor(f,c){this.w=f=Math.ceil(f),this.h=c=Math.ceil(c),this.
ox=this.oy=0,this.only=null,this.data=new Uint8ClampedArray(f*c*4),this.box=[f,c,-1,-1]}put(f,c,t){if(f=Math.round(f)+this.ox,c=Math.round(c)+this.oy,f<0||c<0||f>=this.w||c>=this.h||
this.only&&!this.only((c*this.w+f)*4))return;let o=this.box;f<o[0]&&(o[0]=f),c<o[1]&&(o[1]=c),f>o[2]&&(o[2]=f),c>o[3]&&(o[3]=c);let[a,r,s,i]=qf(t),n=(c*this.w+f)*4,l=this.data;if(i===
255||!l[n+3])l.set([a,r,s,i],n);else{let h=i/255;l[n]+=(a-l[n])*h,l[n+1]+=(r-l[n+1])*h,l[n+2]+=(s-l[n+2])*h,l[n+3]=Math.max(l[n+3],i)}}rect(f,c,t,o,a){for(let r=0;r<o;r++)for(let s=0;s<
t;s++)this.put(Math.round(f)+s,Math.round(c)+r,a)}ell(f,c,t,o,a){for(let r=Math.ceil(c-o);r<=c+o;r++)for(let s=Math.ceil(f-t);s<=f+t;s++)((s-f)/t)**2+((r-c)/o)**2<=1&&this.put(s,r,
a)}line(f,c){for(let t=1;t<f.length;t++){let[o,a]=f[t-1],[r,s]=f[t],i=Math.max(Math.abs(r-o),Math.abs(s-a),1);for(let n=0;n<=i;n++)this.put(o+(r-o)*n/i,a+(s-a)*n/i,c)}}poly(f,c){let t=f.
map(o=>o[1]);for(let o=Math.min(...t);o<=Math.max(...t);o++){let a=[];for(let r=0,s=f.length-1;r<f.length;s=r++){let[i,n]=f[r],[l,h]=f[s];n>o!=h>o&&a.push(i+(o-n)*(l-i)/(h-n))}a.sort(
(r,s)=>r-s);for(let r=0;r+1<a.length;r+=2)for(let s=Math.ceil(a[r]);s<=a[r+1];s++)this.put(s,o,c)}this.line([...f,f[0]],c)}art(f,c,t,o){t.forEach((a,r)=>[...a].forEach((s,i)=>o[s]&&
this.put(f+i,c+r,o[s])))}part(f,c=S){let t=new e(this.w,this.h),{w:o,h:a,ox:r,oy:s}=this;t.ox=r,t.oy=s,f(t),this.ox=this.oy=0;let i=(b,u)=>b>=0&&u>=0&&b<o&&u<a&&t.data[(u*o+b)*4+3],
[n,l,h,d]=t.box;for(let b=Math.max(0,l-1);b<=Math.min(a-1,d+1);b++)for(let u=Math.max(0,n-1);u<=Math.min(o-1,h+1);u++){let M=(b*o+u)*4;t.data[M+3]?this.data.set(t.data.subarray(M,M+
4),M):(i(u-1,b)||i(u+1,b)||i(u,b-1)||i(u,b+1))&&this.put(u,b,c)}this.ox=r,this.oy=s}block(f,c,t,o,a,r){let[s,i,n,l]=T(a);this.part(h=>{h.rect(f,c,t,o,i),h.rect(f,c,t,1,l),h.rect(f,
c+1,1,o-1,n),h.rect(f+t-1,c+1,1,o-1,s),h.rect(f,c+o-1,t,1,s)},r)}wood(f,c,t,o,a,r=0){this.block(f,c,t,o,a);let[s,,i]=T(a);for(let n=1;n<o-1;n++)if(r&&n%r===0)this.rect(f,c+n,t,1,s);else if(m(
f*3+c+n*7)>.45){let l=m(f+n*13+c)*t,h=2+m(f+n*5)*t*.35;for(let d=0;d<h;d++)l+d>1&&l+d<t-2&&this.put(f+l+d,c+n,n%2?k(a,s,.4):k(a,i,.5))}}glow(f,c,t,o,a,r=.5,s=5){f+=this.ox,c+=this.
oy;let[i,n,l]=qf(a),h=this.data;for(let d=Math.max(0,Math.ceil(c-o));d<=Math.min(this.h-1,c+o);d++)for(let b=Math.max(0,Math.ceil(f-t));b<=Math.min(this.w-1,f+t);b++){let u=Math.hypot(
(b-f)/t,(d-c)/o),M=(d*this.w+b)*4;if(u>=1||!h[M+3])continue;let w=J1(1-u,b,d,s)*r*Math.min(1,Math.max(0,(h[M]+h[M+1]+h[M+2]-84)/90));h[M]+=(255-(255-h[M])*(1-i/255)-h[M])*w,h[M+1]+=
(255-(255-h[M+1])*(1-n/255)-h[M+1])*w,h[M+2]+=(255-(255-h[M+2])*(1-l/255)-h[M+2])*w}}shade(f,c="#160c22"){let[t,o,a]=qf(c),r=this.data;for(let s=0;s<this.h;s++)for(let i=0;i<this.w;i++){
let n=(s*this.w+i)*4,l=J1(f(i,s-this.oy),i,s,8);l<=0||!r[n+3]||(r[n]+=(t-r[n])*l,r[n+1]+=(o-r[n+1])*l,r[n+2]+=(a-r[n+2])*l)}}paste(f,c,t){for(let o=0;o<f.h;o++)for(let a=0;a<f.w;a++){
let r=(o*f.w+a)*4;f.data[r+3]&&c+a>=0&&c+a<this.w&&t+o>=0&&t+o<this.h&&this.data.set(f.data.subarray(r,r+4),((t+o)*this.w+c+a)*4)}}onto(f){return f.width=this.w,f.height=this.h,f.getContext(
"2d").putImageData(new rt(this.data,this.w,this.h),0,0),f}},q=(e,f)=>(Q1[(f&3)*4+(e&3)]+.5)/16;function B(e,f,c,t=v*.7){let o=f.length;for(let a=v;a<c;a++){let r=(a-t)/(c-t)*o-.5;for(let s=x;s<
O;s++)e.put(s,a,f[Math.max(0,Math.min(o-1,Math.floor(r+.5+(q(s,a)-.5)*.5)))])}}var kt=(e,f,c)=>{let t=Math.floor(e/c),o=e/c-t,a=o*o*(3-2*o);return m(t+f*57.3)*(1-a)+m(t+1+f*57.3)*a},
N=(e,f,c)=>kt(e,f,c)*.6+kt(e,f+3,c/2.3)*.28+kt(e,f+7,c/5)*.12,nf=(e,f,c,t)=>{let o=Math.floor(f/t),a=f/t-o,r=a*a*(3-2*a);return kt(e,c+o*7.7,t)*(1-r)+kt(e,c+(o+1)*7.7,t)*r},H=(e,f,c,t,o)=>e.
ell(f,c,t+.3,t+.3,o);function Q(e,f,c,t,o=1){f=J(f);for(let a=0;a<f*(1-v/c);a++){let r=nt(m(a*3+o)),s=a<f?m(a*7+o+2)*c:v+m(a*7+o+2)*(3-v),i=m(a*5+o+4);if(e.put(r,s,t[i>.75?0:i>.35?
1:2]),i>.95)for(let[n,l]of[[1,0],[-1,0],[0,1],[0,-1]])e.put(r+n,s+l,t[1])}}function W(e,f,c,t,o=.35){let a=new Map,r=new Map,s=6;f.forEach(([i,n,l])=>{s=Math.max(s,l*2.1);for(let h=-Math.
ceil(l);h<=l;h++)for(let d=-Math.ceil(l);d<=l;d++){if(d*d+h*h>l*l+l*.5||n+h>=t)continue;let b=Math.round(i+d),u=Math.round(n+h);a.set(b+","+u,[d/l,h/l]),r.get(b)<=u||r.set(b,u)}});
for(let[i,[n,l]]of a){let[h,d]=i.split(",").map(Number),b=n*o-l*.62+.42-(d-r.get(h))/s*.9+(q(h,d)-.5)*.14;e.put(h,d,b>.82?c[0]:b>.26?c[1]:b>-.34?c[2]:c[3])}}function Z1(e,f,c,t,o,a,r=1){
let s=[],i=Math.max(2,Math.round(o/7));for(let n=0;n<i;n++){let l=n/i,h=t/2*(1-l)**.75,d=Math.max(2.6,o/i*(1.25-l*.35)),b=Math.max(1,Math.round(h*2/(d*1.25)));for(let u=0;u<b;u++)s.
push([f+(b<2?0:(u/(b-1)*2-1)*(h-d*.7))+(m(u*5+n*11+r)-.5)*d+(m(r+3)-.5)*l*t*.3,c-l*o-d*.3-m(u+n*7+r)*d*.5,d*(.75+m(u*3+n+r*2)*.5)])}W(e,s.reverse(),a,c)}function Z(e,f){for(let c=-8,
t=0;c>v+4;c-=24,t++)for(let o=-1;o<(O-x)/100;o++){if(m(t*11+o*5+3)>.62)continue;let a=x+40+o*100+m(t*7+o)*70,r=Math.max(v+10,c-m(t*3+o*9)*14),s=3.2+m(t*5+o*3+2)*2.6;W(e,[[a,r,s],[a+
s*1.5,r-s*.6,s*1.3],[a+s*3.2,r-s*.1,s*1.05],[a+s*4.4,r+s*.4,s*.7],[a-s*1.2,r+s*.5,s*.6]],f,r+s*.9)}}function ot(e,f,c,t,o,a=1,r=.72){let[s,i,n,l]=T(o),h=k(s,S,.3),d=Math.max(2.6,Math.
min(5.4,t*.34)),b=[],u=t*r;for(let w=-u+d*.8,p=0;w<=u-d*.5;w+=d*.92,p++){let g=t*Math.sqrt(Math.max(0,1-(w/u)**2))-d*.55,y=Math.max(1,Math.round(g*2/(d*1.25))+1);for(let j=0;j<y;j++)
b.push([f+(y<2?0:j/(y-1)*2-1)*g+(m(p*7+j+a)-.5)*d*.8,c+w+(m(p*3+j*5+a)-.5)*d*.8,d*(.82+m(j*3+p*5+a)*.5)])}let M=new Map;b.sort((w,p)=>w[1]-p[1]);for(let[w,p,g]of b)for(let y=-Math.
ceil(g);y<=g;y++)for(let j=-Math.ceil(g);j<=g;j++){let E=Math.round(w+j),A=Math.round(p+y*.92);Math.hypot(j,y)/g+(m(m(E)*97+A)-.5)*.3<=1&&M.set(E*4096+A+1024,[j/g,y/g])}for(let[w,[
p,g]]of M){let y=I(w,4096)-1024,j=Math.round((w-y-1024)/4096),E=(f-j)/t*.26-(y-c)/(u+1)*.46,A=-p*.46-g*.86+E+(m(m(Math.floor((j+(y&1))/2))*97+y)-.5)*.4;e.put(j,y,A>.94?k(n,l,.6):A>
.42?n:A>-.26?i:A>-.74?s:h)}}function M0(e,f,c,t,o,a,{bark:r="#6e4a3a",seed:s=1,flat:i=.72,ink:n}={}){let[l,h,d]=T(r),b=Math.max(1.4,o*.13),u=c-t+o*i;e.part(M=>{for(let w=0;w<t-o*i*
.9;w++){let p=b*(.8+Math.max(0,1-w/(o*.4))**2*.9),g=f+Math.sin(w/9+s)*b*.4;for(let y=-p;y<=p;y++)M.put(g+y,c-1-w,m(Math.round(y)*5+(w>>2))>.8?l:y<-p*.3?d:y>p*.4?l:h)}for(let w of[-1,
1])for(let p=0;p<o*.62;p++)M.rect(f+w*p*.9,u+o*i*.72-p*.7,2,1,w<0?h:l)},n),e.part(M=>ot(M,f,u,o,a,s,i),n)}function G0(e,f,c,t,o=0,a=.5){let r=[9e9,0,0,0],s=9e9,i=Math.floor(e/c),n=Math.
floor(f/t);for(let l=i-1;l<i+3;l++)for(let h=n-1;h<n+3;h++){let d=l*7.3+h*13.1+o,b=e-(l+(m(d)-.5)*a)*c,u=f-(h+I(l,2)/2+(m(d+.7)-.5)*a)*t,M=Math.hypot(b,u*c/t);M<r[0]?[s,r]=[r[0],[M,
d,b,u]]:M<s&&(s=M)}return[s-r[0],m(r[1]+3.3),r[2],r[3]]}function X0(e,f,c,t,o=1,a=15,r=10){let[s,i,n,l]=G0(f+(N(c,o,9)-.5)*5,c+(N(f,o+2,11)-.5)*5,a,r,o,.8),[h,d,b]=T(t),u=-l/r-n/a*
.5+(i-.5)*.5;e.put(f,c,s<1.3?k(h,S,.45):s<3.2&&u>.2?b:u>.34?k(d,b,.5):u>-.3?d:k(h,d,.45))}var F=(e,f,c,t)=>{e.rect(f-t/2,c,t,1,"#17131c70"),e.rect(f-t/2+2,c+1,t-4,1,"#17131c40")};function $t(e,f,c,t,o,a){
let[r,s,i,n]=T(a);e.part(l=>{for(let h=0;h<o;h++){let d=1-h/o,b=t/2*Math.min(1,Math.sqrt(1-d*d*.92)+.06);for(let u=-b;u<=b;u++){let M=u/b*.6-d*.9+(m(u*3.1+h*7+f)-.5)*.22;l.put(f+u,
c-o+h,M<-.72?n:M<-.3?i:M<.32?s:r)}}})}var J=e=>Math.round(e*(O-x)/194),nt=e=>x+e*(O-x),X=(e,f,c,t)=>e.rect(x,f,O-x,c,t),I=(e,f)=>(e%f+f)%f;function Kt(e,f,c,t){let o=f.data;e.only=
a=>c(o[a],o[a+1],o[a+2]),t(),e.only=null}var Je=(e,f,c,t,o,a,r)=>{let[s,i,n,l]=T(a),h=k(s,S,.45),d=Math.max(2,Math.round(c*.27)),b=c-d,u=M=>M<d?Math.floor(M*2/d):M>=b?Math.floor((c-1-M)*2/d):2;for(let M=0;M<c;M++){let w=M<
d?n:M<b?i:s,p=t+u(M);for(let g=t-u(M)+1;g<p;g++)e.put(f+M,g,k(n,l,M<d?.75:.4));e.put(f+M,p,M>=b?i:l);for(let g=p+1;g<o;g++)e.put(f+M,g,M===c-1?h:M===0?k(n,i,.4):w);for(let g=t+9+m(
r)*16,y=0;g<o;y++,g+=9+m(r+y*3+1)*27){let j=Math.round(g)+u(M);if(j>=o-1)break;e.put(f+M,j,h),e.put(f+M,j+1,M<d?l:M<b?n:i)}}for(let M=0;M<(o-t)/26;M++){let w=t+5+m(r*3+M)*(o-t-8);w<
o-3&&e.rect(f+(M%2?b-1:d),w,1,2+m(r+M)*3,M%2?h:l)}},Gf=(e,f,c,t,o,a,r,s)=>{for(let i=Math.floor(f/t)-1;i*t<c;i++){let n=i*t+Math.round(m(i+a)*2),l=r(n+t/2,i);l!==null&&n+t>f&&n<c&&
Je(e,n,t+1,Math.round(l),s,k(o,S,m(i*3+a)*.16),i+a*17)}},Qe=(e,f,c,t,o)=>{for(let a=Math.floor(x/f)-1;a*f<O;a++){let r=a*f,[s,i,n]=T(k(c,S,m(a*7+t)*.2)),l=Math.round(o(r+f/2,a)),h=Math.
max(2,Math.round(f*.27));for(let d=0;d<f;d++){let b=d<h?Math.floor(d*2/h):d>=f-h?Math.floor((f-1-d)*2/h):2;for(let u=v;u<l-b;u++)e.put(r+d,u,d===0?S:d<h?n:d<f-h?i:s);for(let u=l-b;u<
l+b;u++)e.put(r+d,u,k(s,S,.35));e.put(r+d,l+b,S);for(let u=0,M=l-9-m(a+t)*8;M>v;u++,M-=9+m(a+u*5)*12)e.put(r+d,M-b,S)}}},te=(e,f,c,t,o,a,r)=>e.part(s=>{let[i,n,l,h]=T(r);for(let d=0;d<
t;d++){let b=d/t,u=b>.72?o*(1-(b-.72)/.28):o*(.72+b*.4),M=f+a*d;for(let w=-u;w<=u;w++)s.put(M+w,c-d,w<-u*.3?l:w<u*.35?b>.72?h:n:i);s.put(M-u*.3,c-d,h)}},"#1a1028"),bt=124,yf=35,Zt=77,
m0=["#fff6c8","#ffe07a","#ffae38","#f47420","#d2431c"],Xf=56,Ze=[[yf-6,Xf+2,e=>[bt,8.4-Math.min(1.8,Math.max(0,e-yf))+Math.max(0,e-Xf+5)*1.1]],[Xf,Zt+1,e=>[bt-9,4.6+(N(e,5,7)-.5)*1.4+
Math.max(0,e-Zt+4)]],[Xf,Zt+1,e=>[bt+8,5.8+(N(e,9,7)-.5)*1.4+Math.max(0,e-Zt+4)]]],$0=(e,f)=>{for(let[c,t,o]of Ze)for(let a=c;a<t;a++){let[r,s]=o(a);for(let i=Math.ceil(r-s);i<=r+s;i++){
let n=i-bt+60,l=(d,b)=>I(a-f*(2+d)+m(Math.floor(n/2)+d*40)*90+n%2*2,b)/b,h=1.02-(Math.abs(i-r)/s)**2*.85+(l(1,26)<.34?.3:0)-(l(0,34)<.22?.42:0);e.put(i,a,m0[a>t-3||h>1.05?0:h>.72?1:
h>.42?2:h>.14?3:4])}}for(let c=0;c<14;c++){let t=I(f/6+m(c),1),o=c%2?1:-1;e.put(bt+o*(9+m(c+3)*7+t*5),Zt-Math.sin(t*Math.PI)*(3+m(c+8)*6),m0[t<.5?0:2])}};function fe(e,{up:f,down:c}={}){
let t=D(e,f,c),o=()=>Object.assign(new of(t.w,t.h),{ox:t.ox,oy:t.oy});X(t,v,P-v,"#120c1c");for(let h=8;h<yf+2;h++)for(let d=bt-20;d<bt+20;d++){let b=Math.hypot((d-bt)/15,(h-yf+2)/20);
t.put(d,h,b<.3?"#ffb347":b<.48?"#e8662a":b<.68?"#a03a2c":b<.86?"#5c2432":"#34182c")}for(let h=yf-8;h<yf+1;h++){let d=2.5+(h-yf+8)*.75;for(let b=Math.ceil(bt-d);b<=bt+d;b++)t.put(b,
h,m0[Math.abs(b-bt)>d-1.5?3:m(Math.floor(b/3)+h*5)>.5?0:1])}let a=h=>Math.abs(h-bt)<17,r=o(),s=v<-30,i=h=>-26-Math.round(N(h,6,4)*4)*3;if(s){Gf(t,x,O,6,"#2c2040",5,()=>v-6,0);for(let h=0;h<
(O-x)/26;h++){let d=x+12+h*26+m(h)*12;if(Math.abs(d-bt)<26)continue;let b=h%3?"#8a5ad8":"#4aa8d8",u=i(Math.floor(d/8))+3;t.glow(d,u-8,22,22,b,.8);for(let[M,w,p,g]of[[-4,9,1.6,-.4],
[4,7,1.5,.4],[0,14,2.2,.05]])te(t,d+M,u,w,p,g,b)}}Gf(r,x,O,8,"#4a3854",2,(h,d)=>a(h)?null:s?i(d):v-6,84),Qe(r,8,"#4a3854",2,(h,d)=>a(h)?12+Math.max(0,Math.abs(h-bt)-4)*.8:s?-58+N(d,
8,3)*16:v-9),Gf(r,x,O,8,"#54405c",9,h=>a(h)?yf+(Math.abs(h-bt)>9?-3:0):null,84),t.paste(r,0,0);let n=(h,d,b,u,M,w)=>Gf(t,x,O,h,d,b,(p,g)=>{let y=Math.abs(p-bt)-w;return y<0?null:u-
Math.min(1,y/60)*M-Math.round(N(g,b,5)*5)*5},86);n(9,"#5a4460",4,66,26,13),t.glow(bt,58,78,66,"#ff7a30",.66,7),n(10,"#4e3a58",7,78,22,22),Gf(t,bt-16,bt+16,8,"#6a4c60",3,h=>Math.abs(
h-bt)<18?Xf+(Math.abs(h-bt)>12?3:0):null,84),t.glow(bt,78,110,34,"#ff7a30",.5,6),$0(t,0);for(let h=Zt;h<92;h++)for(let d=x;d<O;d++){let b=Math.hypot((d-bt)/46,(h-Zt)/9),u=5+(h-Zt)*
.7,M=m(Math.floor((d+m(h)*40)/u)+h*23),w=M*.75+Math.max(0,1-b)*.8;t.put(d,h,h===Zt&&b>.4?"#ffb040":m0[w>1.02?0:w>.7?1:w>.34?2:w>.1?3:4])}for(let h=0;h<(O-x)/13;h++){let d=x+h*13+m(
h)*9,b=Zt+3+Math.floor(m(h+5)*9),u=6+m(h+9)*10;Math.abs(d+u/2-bt)<17&&b<Zt+9||(t.rect(d+1,b-1,u-2,1,"#8a4a44"),t.rect(d,b,u,1,"#54303a"),t.rect(d+1,b+1,u-2,1,"#3a2030"),t.rect(d+1,
b+2,u-3,1,"#ffe07a"))}for(let h=x;h<O;h++){let d=88+Math.round(N(Math.floor((h+3)/7),31,3)*3);for(let b=d;b<P;b++){let[u,M,,w]=G0(h,b-88,13,8,0,.16),p=k("#5c4660","#46344e",M);t.put(
h,b,b===d?"#e08850":u<1.7?"#231730":w<-2?k(p,"#e8a07a",.32):w>2?k(p,S,.25):p)}}t.glow(bt,88,100,12,"#ff8a3a",.4);let l=(h,d,b,u)=>u.forEach(([M,w,p,g,y])=>te(t,h+M*b,d,w*b,p*b,g,y));
F(t,44,96,34),l(44,96,1,[[-10,17,3,-.42,"#8a5ad8"],[9,20,3.4,.34,"#6f6ae0"],[-3,33,4.6,-.1,"#a56af0"],[5,14,3,.1,"#c98aff"],[-15,9,2.4,-.6,"#6f6ae0"]]),t.glow(42,78,36,38,"#a070ff",
.7),F(t,172,98,26),l(172,98,1,[[7,18,3,.38,"#4aa8d8"],[-6,14,2.8,-.36,"#5ac8e0"],[0,27,4,.05,"#62d8ee"]]),t.glow(172,84,28,30,"#5ad8ff",.55);for(let[h,d,b]of[[64,97,1],[70,99,0]])t.
part(u=>{u.rect(h-1,d-5-b*2,2,5+b*2,"#e6d4d0"),u.rect(h-3-b,d-6-b*2,7+b*2,2,"#58d8b0"),u.rect(h-2-b,d-8-b*2,5+b*2,2,"#8af0cc")});return t.glow(67,92,15,13,"#5affc8",.6),$t(t,148,97,
17,7,"#5e4a5c"),$t(t,147,90,12,6,"#6e586a"),$t(t,148,84,7,5,"#5e4a5c"),t}var t4=e=>e;function Gt(e,{tops:f,base:c,to:t,c:o,seed:a=1,snow:r="#ffffff",cap:s=.42,haze:i,at:n=t4,jag:l=4,cool:h="#4a5a94"}){let d=[k(o,h,.62),k(o,h,.36),o,k(o,"#fff4e0",.24),k(
o,"#fff8ec",.46)].map(M=>n(M)),b=r&&[k(r,h,.5),k(r,h,.3),k(r,o,.2),r,r].map(M=>n(M)),u=i&&n(i[0]);for(let M=x;M<O;M++){let w=null;for(let A of f){let R=A[1]-Math.abs(M-A[0])/A[2]-N(
M,a+2,6)*l-m(M+a)*.8;(!w||R>w[0])&&(w=[R,A])}let[p,[g,y,j]]=w,E=Math.round(c-p);for(let A=E;A<t;A++){let R=A-(c-y),U=M-g-(N(R,a+g,9)-.5)*R*.34,L=U<0?-1:1,C=Math.abs(U)-R*j*.52+N(R,
a+5,13)*7,K=a+g*.13+L,G=kt(C+1.6,K,5.5)-kt(C-1.6,K,5.5)+(kt(C*2+R*.6,K+4,3.4)-.5)*.3,tt=-L*.34+G*L*-.9+(q(M,A)-.5)*.12,at=tt>.62?4:tt>.24?3:tt>-.12?2:tt>-.5?1:0,$=y*s*(.72+kt(C,K+9,
4)*.75)-(G*L>.18?3:0),st=b&&R<$&&!(R>5&&at===0&&m(M*1.7+A*3.1)>.45)?b[at]:d[at];A===E&&(st=b&&R<$?b[3]:d[4]),i&&A>i[1]&&(A-i[1])/(t-i[1])+(q(M,A)-.5)*.35>.5&&(st=k(st,u,.42)),e.put(
M,A,st)}}}var tf=(e,f,c,t=1)=>{let o=[];for(let a=Math.floor(x/c)-1;a*c<O+c;a++)o.push([a*c+(m(a+e)-.5)*c*.6,f*(.62+m(a*3+e)*.55),t*(.85+m(a*7+e)*.5)]);return o},Y0=(e,f,c,t,o,a)=>{
let r=[],s=Math.max(1,Math.min(c,102)-f);for(let i=0;f+i*s<c;i++)for(let n=0;n<J(e);n++){let l=n+i*1e3,h=f+(i+m(l*5.3+t+9))*s;h<=c&&r.push([nt(m(l*3.7+t)),h,l])}for(let[i,n,l]of r.
sort((h,d)=>h[1]-d[1]))o?.(i,n)||a(Math.round(i),Math.round(n),Math.min(1,(n-f)/s),m(l*7.1+t))};function Ft(e,f,c,t,[o,a,r],{seed:s=1,skip:i}={}){Y0(f,c,t,s,i,(n,l,h,d)=>{let b=3+Math.
round(h*2+d*1.4);e.rect(n,l+1,b-1,1,o);for(let u=0;u<b;u++){let M=2+Math.round((1.4+h*2.2)*(1-Math.abs(u/(b-1)-.5))+m(u+d*90)*1.2),w=u<b/3?-1:u>b*2/3-.4?1:0;for(let p=0;p<M;p++)e.put(
n+u+(p===M-1&&M>2?w:0),l-p,p===M-1?r:p?a:o)}})}function ff(e,f,c,t,o,a,{seed:r=1,skip:s,long:i=9}={}){Y0(f,c,t,r,s,(n,l,h,d)=>{let b=Math.round(i*(.6+h*.7+d*.6));for(let u=0;u<b;u++){
let M=u/(b-1)*2-1,w=Math.round(M*M*1.6);s?.(n+u,l+w)||(e.put(n+u,l+w,o),Math.abs(M)<.8&&e.put(n+u,l+w+1,a))}})}function Yt(e,f,c,t,o,{seed:a=1,skip:r}={}){let[s,i,n,l]=T(o);Y0(f,c,
t,a,r,(h,d,b,u)=>{let M=u>.6?4:u>.25?3:2;e.rect(h,d+1,M+1,1,k(s,S,.3)+"90"),M>2&&e.rect(h+1,d-1,M-2,1,l),e.rect(h,d,M,1,i),e.put(h,d,n),e.put(h+M-1,d,s)})}function $f(e,f,c,t,o,a,{
seed:r=1,foot:s="#a89a92"}={}){let[i,n,l]=T(a);e.block(f,c,t,o,a);for(let w=0;w<o;w++)for(let p=0;p<t;p++){let g=m((f+p)*2.3+(c+w)*7.9+r);e.put(f+p,c+w,w<1?k(i,n,.35):w<2?k(i,n,.7):
p>t*.82?k(i,n,g>.85?.45:.66):g>.93?k(i,n,.7):g<.12||p<1?l:n)}let h=f+2+Math.floor(m(r+4)*(t-9)),d=c+3+Math.floor(m(r+8)*Math.max(1,o-9));e.rect(h,d,4,1,k("#b8604a",a,.35)),e.rect(h+
1,d+1,4,1,k("#9c4c3e",a,.35));let[b,u,M]=T(s);for(let w=0;w<t;w++){let p=Math.floor((f+w)/3);e.put(f+w,c+o-2,(f+w)%3===0?b:m(p+r)>.5?M:u),e.put(f+w,c+o-1,(f+w+1)%3===0?b:u)}}var ef=(e,f,c,[
t,o],a=.87)=>{for(let r=f;r<P;r++)for(let s=x;s<O;s++){let i=(r-f)/26+(q(s,r)-.5)*.14,n=m(Math.floor((s+r*9)/(4+(r-f+4)*.22))+r*19);e.put(s,r,r===f?t:n>a?i<.4?t:o:c[Math.min(c.length-
1,Math.max(0,Math.floor(i*c.length)))])}},If=(e,f,c,t,o=5)=>{for(let a=c;a<P;a++){let r=o+(a-c)*.5;for(let s=-r;s<=r;s++)m(Math.floor((s+a*5)/4)+a*7)>.35+Math.abs(s)/r*.6&&e.put(f+
s,a,t)}},Yf=(e,f,[c,t])=>{for(let[o,a,r]of f)e.rect(o,a,r,1,c),e.rect(o+4,a+1,r*.7,1,t)},ee=(e,f,c,t,o,a,r,s,i=4,n=5)=>{for(let l=c+3;l<c+o-2;l+=n)for(let h=f+2;h<f+t-2;h+=i){let d=m(
h*1.3+l*7.7+s);d>.42&&e.rect(h,l,2,n>4?3:2,d>.7?a:k(a,r,.6))}};var Vf=[122,27],qt=[30,88,38,6],Jf=(e,f,c=0)=>((e-qt[0])/(qt[2]+c))**2+((f-qt[1])/(qt[3]+c*.4))**2<1,V0=[["#ff8fb0",[[108,101],[118,101],[130,103],[142,97],[152,92]]],["#ffd45e",[[
122,95],[131,91],[140,94],[152,90]]],["#6cc4f4",[[88,97],[97,100],[110,96],[124,99],[140,99],[152,94]]]],J0=e=>{let f=[],c=t=>e[Math.max(0,Math.min(e.length-1,t))];for(let t=0;t<e.
length-1;t++)for(let o=0;o<16;o++){let a=o/16,[r,s,i,n]=[c(t-1),c(t),c(t+1),c(t+2)],[l,h]=[0,1].map(b=>Math.round(.5*(2*s[b]+(i[b]-r[b])*a+(2*r[b]-5*s[b]+4*i[b]-n[b])*a*a+(3*s[b]-r[b]-
3*i[b]+n[b])*a**3))),d=f[f.length-1];(!d||d[0]!==l||d[1]!==h)&&f.push([l,h])}return f},w0=(e,f,c,t,o,a)=>{F(e,f+2,c+1,18);let r=n=>f+o*(n/t)**1.7,s=r(t),i=c-t;e.part(n=>{let[l,h,d]=T(
"#8a6478");for(let b=0;b<=t;b++){let u=b<4?3:2;for(let M=-u;M<=u-1;M++)n.put(r(b)+M,c-b,b%4===0?l:M>u-3?d:h)}});for(let[n,l,h]of[[-19,6,"#2c5a62"],[19,7,"#2c5a62"],[-13,-4,"#3a7468"],
[15,-3,"#3a7468"],[-8,12,"#3a7468"],[9,13,"#48886c"],[2,-9,"#48886c"]])e.part(d=>{let[b,u,M]=T(h);for(let w=0;w<=14;w++){let p=w/14,g=s+n*p,y=i+l*p*p-Math.sin(p*Math.PI)*5,j=Math.sin(
Math.min(1,p*1.25+.12)*Math.PI)*4+1;for(let E=0;E<j;E++)d.put(g,y+E,E<1?M:(w+E+a)%3?u:b)}});e.part(n=>(n.ell(s-2,i+3,2,2,"#a86a4c"),n.ell(s+2,i+4,2,2,"#c4805a")))};function ce(e,{up:f,
down:c}={}){let t=D(e,f,c);B(t,["#141a4c","#1e2460","#2c2f78","#433c8c","#66499a","#8f5aa0","#c07298","#e89a94"],80),Q(t,90,58,["#ffffff","#c8ccff","#8f94e0"],7),Z(t,["#6a62b8","#5\
a54a8","#433f90","#36347e"]),t.glow(Vf[0],Vf[1],34,30,"#cfd4ff",.3),H(t,...Vf,12,"#f4f0ff");for(let[a,r,s]of[[-4,-3,3],[4,3,2.4],[3,-6,1.6],[-5,5,1.6]])H(t,Vf[0]+a,Vf[1]+r,s,"#d6d2\
f0");let o=(a,r,s,i,n,l)=>{let[h,d,b,u]=T(n),M=k(h,l,.5);for(let w=x;w<O;w++){let p=Math.round(r-kt(w,a,i)*(s-v*.06));for(let g=p;g<P;g++){let y=w+(g-p)*1.7,j=kt(y+2,a,i)-kt(y-2,a,
i)+(q(w,g)-.5)*.02,E=I(g+Math.sin(w/8+g/3)*1.6,5)<1;t.put(w,g,g===p?u:j>.012?E?k(M,d,.4):M:E?k(d,h,.25):g-p<4?b:d)}}};o(6,74,17,58,"#8a5c96","#2c2468"),o(3,80,15,44,"#b0708e","#3a2\
a6c"),o(12,87,9,60,"#cf8d86","#4a3070");for(let a=x;a<O;a++){let r=84+Math.round(N(a,14,40)*4);for(let s=r;s<P;s++){let i=(s-r)/(104-r),n=I(s+Math.sin(a/9+s/4)*1.8,4.5)<1;t.put(a,s,
s===r?"#ffd8b4":n?k("#c98a80","#a8708a",i):k("#e4a88c","#cb8e8c",i)),s>r+4&&m(a*3.7+s*9)>.985&&t.put(a,s,"#ffe6c8")}}Yt(t,14,96,P-2,"#a8708a",{seed:5});for(let a=78;a<98;a++)for(let r=qt[0]-
52;r<qt[0]+52;r++)if(Jf(r,a)){let s=(a-qt[1]+qt[3])/(qt[3]*2);t.put(r,a,Jf(r,a-1)?k("#8a68b0","#2c3c88",s+(q(r,a)-.5)*.3):"#1a2458")}else Jf(r,a,3+N(r,3,6)*3)&&t.put(r,a,m(r+a*5)>.6?
"#4c7a6c":"#3a6464");for(let[a,r]of[[85,5],[87,9],[89,7],[91,4]])t.rect(qt[0]+12-r/2,a,r,1,"#f0ecff");Ft(t,26,82,97,["#2c5458","#4c7a6c","#7fae84"],{seed:8,skip:(a,r)=>!Jf(a,r,9)||
Jf(a,r,1)}),w0(t,8,84,40-Math.round(v*.2),9,1),w0(t,-4,90,28,-8,2),e>24&&(w0(t,236,92,36,8,3),w0(t,-50,96,34,7,4),$t(t,262,99,18,9,"#8a6090")),F(t,165,97,66);for(let[a,r]of[[147,-9],
[178,11]])t.part(s=>{let[i,n,l]=T("#c07c80");for(let h=0;h<34;h++){let d=h/33,b=Math.sin(Math.min(1,d*.9+.06)*Math.PI*.62)*9,u=a+r*(1-d);for(let M=-b;M<=b;M++)s.put(u+M,46+h,M>b-2.5?
i:M<-b+2?l:Math.abs(M)<b-4?"#8c5474":n)}});t.part(a=>{let[r,s,i,n]=T("#d8988a");for(let l=122;l<=212;l++){let h=(l-165)/45,d=97-Math.cos(h*Math.PI/2)**1.25*32-N(l,9,11)*2;for(let b=Math.
round(d);b<97;b++){let u=I(b+Math.sin(l/7+b/3)*1.5,5)<1,M=l-172-(b-66)*.55+N(b,4,6)*3>0;a.put(l,b,b<d+1?n:M?u?k(r,s,.6):k(r,s,.35):b<d+4?i:u?k(s,r,.3):s)}}},"#5a3458"),t.ell(160,84,
14,13,"#7c4a62"),t.ell(160,85,12,12,"#3a2038"),t.ell(160,87,10,10,"#6a3a3c"),t.ell(161,89,7,8,"#b86a40"),t.glow(160,88,26,20,"#ffb45a",.55),t.rect(145,97,31,3,"#cb8e8c");for(let[a,
r,s]of[[181,98,"#6a4fb0"],[172,100,"#e0705a"],[189,101,"#2f8f98"]])F(t,a,r,16),t.part(i=>{let[n,l,h]=T(s);i.ell(a,r-3.4,7.6,3.6,l),i.rect(a-5,r-6,8,1,h),i.rect(a-5,r-1,11,1,n);for(let d of[
-8,8])i.rect(a+d,r-4,1,2,"#ffd86a")});for(let[a,r]of V0){let[s,,i]=T(a),n=J0(r);for(let[d,b]of n)t.rect(d,b+2,1,1,"#7a4a6a80");t.part(d=>n.forEach(([b,u])=>(d.rect(b,u,1,2,a),d.put(
b,u+1,s)))),n.forEach(([d,b],u)=>u%7===3&&t.put(d,b,i));let[l,h]=n[0];t.part(d=>(d.ell(l,h+1,3.4,2,"#e4a88c"),d.rect(l-2,h,4,1,"#ffd8b4")),"#a8708a")}return X(t,P-1,1,"#a8708a"),t}var Bt=66,Uf=97+Bt,Pf=84,zt="#e0a030",Nf="#c02c40",oe="#a8958e",kf="#e4d8cc",ae="#3f4aa8",t1=()=>{let e=[];for(let f=97-Bt/2-Bt*8;f<O+8;f+=Bt)if(f>x-8)for(let c of[-5,0,5])e.push([
f+c,c?40:37]);for(let[f,c]of Z0())for(let t of[-15,-9,0,9,15])e.push([f+t,c-6+(Math.abs(t)===9?2:0)]);return e},Z0=()=>v>-44?[]:[97-Bt,97+Bt,97-Bt*3,97+Bt*3].map(e=>[e,v<-100?v+36+
Math.min(44,Math.round(-v*.32)):Math.round(v*.5)-6]),f4=["g..g..g","gg.g.gg","ggggggg","grgbgrg","ggggggg"],e4={g:"#ffd45e",r:"#ff5a6e",b:"#6ac8ff",d:"#c88a28"},c4=e=>{for(let f=v;f<
Pf;f++){let c=Math.floor((f+400)/9),t=I(f+400,9);for(let o=x;o<O;o++){let a=o+4e3+c%2*11,r=I(a,22),s=m(Math.floor(a/22)*3.1+c*7.7),i=k(oe,s>.6?"#c8b4a4":"#7f6f80",Math.abs(s-.6)*.42),
n=m(o*3.3+f*17.1);e.put(o,f,t===8||r===21?k(oe,"#4a3c54",.42):t===0||r===0?k(i,"#f4e4cc",.3):t===7?k(i,"#5a4a60",.2):n>.965?k(i,"#5a4a60",.26):n<.03?k(i,"#f4e4cc",.24):i)}}},p0=(e,f,c)=>{
let t=f+c*1.732-e;return t<=0?c:Math.sqrt(Math.max(0,4*c*c-t*t))-c},Q0=(e,f,c,t,o,a)=>{let r=c+o*1.732,s=Math.round(c+o*.98),i=o*.38,n=["#fff0b0","#ffe48a","#cfeefc","#a8dcf4","#ff\
d8c0"],l=["#d83a50","#3f62d8","#e8a83a","#2f9a7a"];e.part(d=>{for(let b=Math.floor(c)-3;b<t+3;b++){let u=p0(b,c-3,o+3);for(let M=Math.ceil(-u);M<=u;M++)d.put(f+M,b,M<-u+1.2?"#fff4e\
2":M<0?kf:M>u-1.2?"#a08c90":"#ccbcb4")}});let h=(o*2-2*(a-1))/a;for(let d=Math.floor(c);d<t;d++){let b=p0(d,c,o);for(let u=Math.ceil(-b);u<=b;u++){let M=f+u,w=Math.hypot(u,d-s);if(d>
t-1||u<=-b+.6){e.put(M,d,"#6a5868");continue}if(w<i+1.4){let tt=Math.floor((Math.atan2(d-s,u)+Math.PI)/6.283*12);e.put(M,d,w>i?"#8a7880":w>i-2.6?w>i-.7?"#3a2c48":l[tt%2?1:0]:"#4a3a\
a8");continue}let p=u+o,g=Math.min(a-1,Math.floor(p/(h+2))),y=p-g*(h+2),j=s+i+1+Math.abs(g-(a-1)/2)*-3,E=h/2,A=p0(d,j,E),R=Math.abs(y-E+.5);if(y>=h||d<j+1&&w<o*1.1||R>A){let tt=d<r+
2&&y<h&&R>A+1.5&&w>i+3&&Math.abs(u)<b-2,at=I(M+d*2,9)===0||I(M-d*2,9)===0,$=Math.floor((M+d*2)/9)*3+Math.floor((M-d*2)/9),st=l[I(g+(u>0?2:1)+(m($)>.6?1:0),4)];e.put(M,d,tt?at?"#3a2\
c48":k(st,"#fff4d0",m($*5)*.35):y>=h&&I(Math.round(y),2)?"#8a7880":"#cabab2");continue}let U=A-R,L=I(M+d,8)===0||I(M-d,8)===0,C=Math.floor((M+d)/8)*5+Math.floor((M-d)/8)*11,K=1-(d-
c)/(t-c),G;U<.8?G="#3a2c48":U<2.4?G=I(d,6)===0?"#3a2c48":l[I(Math.floor(d/6)+g,4)]:U<3.2?G="#5a4a68":L?G="#a88c78":G=k(n[Math.floor(m(C+g)*n.length)],"#ffffff",K*.3+(m(C*3)>.7?.25:
0)),e.put(M,d,G)}}o>16?e.art(f-3,s-2,f4,e4):e.rect(f-1,s-1,2,3,"#ffd45e"),e.block(f-o-6,t+1,o*2+12,4,kf)},o4=(e,f,c)=>{e.part(t=>{for(let o=0;o<13;o++){let a=o<7?5:5-(o-6)*.8;t.rect(
f-a,c+o,a,1,o<6?"#d83a50":"#ffd45e"),t.rect(f,c+o,a+1,1,o<6?"#ffd45e":"#3f62d8")}},"#4a3448")},a4=(e,f,c)=>{let[t,o,a,r]=T(kf);e.part(s=>{for(let i=c;i<80;i++)for(let n=-5;n<=5;n++){
let l=I(n+5,3)===2;s.put(f+n,i,l?k(t,o,n<0?.55:.3):n<-3?a:n<-1?"#ffffff":n<2?o:n<4?k(o,t,.35):k(o,t,.62)),Math.abs(n-Math.sin(i/7+f)*4-Math.sin(i/2.7)*.8)<.5&&m(i+f)>.35&&s.put(f+n,
i,k(o,"#9a7f96",.5))}}),e.block(f-6,c+5,13,2,zt),e.part(s=>{for(let i=0;i<6;i++){let n=6+i*0+(5-i)*.6;for(let l=-n;l<=n;l++)s.put(f+l,c-1+i,I(Math.round(l)+20,4)===0?"#9a6420":i<2?
"#ffe08a":l<0?"#f0b840":"#c88a28")}for(let i of[-1,1])s.ell(f+i*8,c,2,2,i<0?"#ffe08a":zt)}),e.block(f-10,c-5,21,4,kf),e.block(f-6,78,13,2,zt),e.block(f-7,80,15,3,kf),e.block(f-9,83,
19,4,k(kf,"#a08c90",.25))},r4=(e,f)=>{e.part(c=>{c.rect(f-1,47,3,8,zt),c.rect(f-1,47,1,8,"#ffe08a"),c.ell(f,55,2,1.6,"#c88a28");for(let t=-5;t<=5;t++)c.rect(f+t,48-(Math.abs(t)>3?1:
0)+(Math.abs(t)<2?1:0),1,1,t<0?"#ffe08a":zt);for(let t of[-5,0,5])c.rect(f+t-1,t?46:43,3,1,"#ffd45e");c.rect(f,44,1,5,zt);for(let t of[-5,0,5])c.rect(f+t,t?42:39,1,4,"#fff8e8"),c.rect(
f+t+1,t?42:39,1,4,"#dccdb8")})},n4=(e,f,c,t,o)=>{let[a,r,s]=T(o);e.part(i=>{for(let n=-11;n<=11;n++){let l=t-(11-Math.abs(n))*-.1-Math.max(0,9-Math.abs(Math.abs(n)-11)*1)*0+Math.abs(
n)/11*7-7,h=Math.sin(n*.62+.6);for(let d=0;d<l;d++){let b=Math.abs(n)>9||d>l-3;i.put(f+n,c+d,b?h>.3?"#ffe08a":h>-.5?"#e8ac3a":"#b47820":h>.45?s:h>-.45?r:k(r,a,.6))}}}),e.art(f-6,c+
Math.round(t*.1)+1,["g.....g.....g","gg...ggg...gg","ggg.ggggg.ggg","ggggggggggggg","gwggggwggggwg","ggggggggggggg",".ddddddddddd.",".............",".ggggggggggg."],{g:"#ffd45e",w:"\
#fff8dc",d:"#c88a28"});for(let i of[.5,.72])for(let n of[-5,0,5])e.art(f+n-1,c+Math.round(t*i),[".g.","ggg",".g."],{g:k("#ffd45e",o,.25)});e.part(i=>{i.rect(f-14,c-2,29,2,zt),i.rect(
f-14,c-2,29,1,"#ffe08a");for(let n of[-15,15])i.ell(f+n,c-1,1.6,1.6,"#ffd45e")})},s4=(e,f)=>{let c="#a4b0c8",[t,o,a,r]=T(c);F(e,f,92,26),e.block(f-11,86,22,6,k(kf,"#a08c90",.3)),e.
block(f+11,34,1,52,"#8a5a38"),e.part(s=>s.art(f+6,24,[".....e....",".....e....",".....e....",".....ed...","....eedb..","e...ee.dbb","dd..ee.ddb",".dddeedddb","..d.ee.ddb","....ee.d\
bb",".....e.bb.",".....e...."],{a:t,b:o,d:a,e:r}));for(let s of[-1,1])e.part(i=>{let n=f+s*4-2;i.rect(n,74,5,10,o),i.rect(n,74,1,10,r),i.rect(n+4,74,1,10,t),i.rect(n-1,76,6,3,a),i.
rect(n,79,5,1,t),i.rect(n-(s<0?2:0),83,7,3,a),i.rect(n-(s<0?2:0),85,7,1,t)});e.oy+=9,e.part(s=>{for(let i=0;i<7;i++){let n=6+i*.45;s.rect(f-n,61+i,n*2+1,1,i%3===2?t:o),s.rect(f-n,61+
i,2,1,a)}for(let i=0;i<16;i++){let n=i<9?8:8-(i-8)*.35;for(let l=-n;l<=n;l++)s.put(f+l,45+i,l<-n+2?a:Math.abs(l)<.6?r:l<0?k(o,a,.4):l>n-2?t:o)}s.rect(f-6,59,13,2,"#8a4a30"),s.rect(
f-1,59,3,2,"#ffd45e");for(let i of[-5,5])s.put(f+i,48,"#ffd45e")}),e.part(s=>{s.ell(f-10,48,3.6,3.6,a),s.ell(f-9,49.5,2.6,2.2,o),s.rect(f-12,52,4,12,o),s.rect(f-12,52,1,12,r),s.rect(
f-12,57,4,1,t),s.rect(f-12,63,5,3,a)}),e.part(s=>{s.ell(f+10,48,3.6,3.6,o),s.ell(f+9,47,2,1.6,a),s.rect(f+9,52,4,7,o),s.rect(f+12,52,1,7,t),s.rect(f+8,58,5,4,a),s.rect(f+8,61,5,1,t)}),
e.part(s=>{for(let i=0;i<11;i++){let n=28-Math.sin(i/10*Math.PI*.8)*5+i*.5;s.rect(f-1-i,n,2,4-Math.abs(i-6)*.25,i%3===2?"#e8566a":"#c8283e")}}),e.part(s=>{s.ell(f,37,6,7,o),s.ell(f-
1.6,35,3.6,4.4,a),s.rect(f-3,31,2,2,r),s.rect(f-6,36,13,3,t),s.rect(f-5,37,11,1,"#20182c"),s.rect(f-6,35,13,1,r);for(let i of[-3,0,3])for(let n of[40,42])s.put(f+i,n,"#3a3450");s.rect(
f-5,44,11,2,a),s.rect(f,30,1,5,"#ffd45e")}),e.oy-=9},l4=(e,f,c)=>{let[t,o,a]=T(Nf);e.part(r=>{for(let s=c+8;s<80;s++)for(let i=-21;i<=21;i++){let n=Math.sin(i*.72);r.put(f+i,s,k(ae,
"#141638",n>.4?.2:n>-.4?.36:.52))}});for(let r=c+14;r<78;r+=9)for(let s of[-15,15])e.art(f+s-1,r,["c.c","ccc"],{c:"#8a7ac0"});for(let r of[-1,1])e.part(s=>{for(let i=c+6;i<80;i++){
let n=i<56?(i-c)/(56-c):1-(i-56)/40,l=12-n*n*6;for(let h=0;h<l;h++){let d=Math.sin(h/l*9+.6);s.put(f+r*(23-h),i,d>.4?a:d>-.3?o:k(o,t,.7))}}s.rect(f+r*20-3,55,6,2,"#ffd45e"),s.rect(
f+r*17-1,57,2,5,zt)});e.part(r=>{for(let s=-25;s<=25;s++){let i=I(s+25,10),n=5+Math.sqrt(Math.max(0,25-(i-5)**2))*.6;for(let l=0;l<n;l++)r.put(f+s,c+3+l,l>n-2?"#ffd45e":i<3?a:i<7?o:
k(o,t,.6))}r.rect(f-26,c,53,4,zt),r.rect(f-26,c,53,1,"#ffe08a"),r.rect(f-26,c+3,53,1,"#9a6420");for(let s=-22;s<=22;s+=4)r.rect(f+s,c+1,2,1,"#fff0b8")});for(let r=-20;r<=20;r+=10)e.
art(f+r-1,c+12,["g","y","g"].map(s=>s+s),{g:zt,y:"#ffe08a"});for(let[r,s,i]of[[86,7,28],[80,6,23]]){e.block(f-i,r,i*2+1,s,kf),e.rect(f-i+1,r+1,i*2-1,1,"#fff8ec"),e.rect(f-i,r+2,i*2+
1,1,"#b8a4a4");for(let n=-i+6;n<i;n+=11)e.rect(f+n,r+3,1,s-4,"#c4b2ae")}for(let[r,s]of[[80,6],[86,7]])for(let i=-12;i<=12;i++)for(let n=0;n<s;n++)e.put(f+i,r+n,Math.abs(i)>10?n<2?"\
#ffe08a":zt:n<2?a:n===2?t:o);e.part(r=>{for(let s=33;s<70;s++){let i=p0(s,26,11);for(let n=Math.ceil(-i);n<=i;n++){let l=i-Math.abs(n);r.put(f+n,s,l<1?n<0?"#ffe08a":"#b47820":l<2.6?
n<0?"#f0b840":zt:l<3.4?"#8a4a20":n<-3?a:n<4?o:k(o,t,.5))}}});for(let r=0;r<4;r++)for(let s=-1;s<=1;s++){let i=f+s*5+(r%2?2.5:0),n=42+r*5;Math.abs(i-f)>6||(e.put(i,n,"#ffd45e"),e.put(
i-1,n+1,t),e.put(i+1,n+1,t),e.put(i,n-1,k(o,t,.5)))}e.part(r=>{r.art(f-5,22,["g....g....g","gg..ggg..gg","ggg.ggg.ggg","ggggggggggg","gbggrrrggbg","ggggrrrgggg",".ddddddddd."],{g:"\
#ffd45e",r:"#ff5a6e",b:"#6ac8ff",d:"#b47820"});for(let s of[-1,1])r.ell(f+s*11,37,1.6,1.6,"#ffe08a")}),e.part(r=>{r.rect(f-11,62,23,5,o),r.rect(f-11,62,23,1,"#f08a90"),r.rect(f-10,
63,21,1,a),r.rect(f-12,67,25,3,zt),r.rect(f-12,67,25,1,"#ffe08a");for(let s=-10;s<=10;s+=5)r.rect(f+s,68,1,1,"#ff5a6e");for(let s of[-1,1])r.rect(f+s*10-1,70,3,9,s<0?"#f0b840":"#b4\
7820"),r.rect(f+s*10-2,77,5,2,"#ffd45e")});for(let r of[-1,1])e.part(s=>{s.rect(f+r*12-1,55,3,12,r<0?"#f0b840":"#b47820"),s.rect(f+r*12-2,53,5,2,"#ffe08a"),s.ell(f+r*12,51.5,2,2,r<
0?"#ffe08a":"#e8ac3a")})},i4=(e,f,c)=>{e.part(t=>{t.rect(f-17,c,35,32,zt),t.rect(f-17,c,35,1,"#ffe08a"),t.rect(f-17,c,1,32,"#ffe08a"),t.rect(f-17,c+31,35,1,"#8a5a1c"),t.rect(f+17,c,
1,32,"#8a5a1c");for(let o=-15;o<17;o+=4)for(let a of[1,29])t.rect(f+o,c+a,2,1,"#fff0b8");for(let o=3;o<29;o+=4)for(let a of[-16,16])t.rect(f+a,c+o,1,2,"#fff0b8");t.rect(f-14,c+3,29,
26,"#7a4a20");for(let o=0;o<24;o++)for(let a=-13;a<=13;a++)t.put(f+a,c+4+o,Math.hypot(a+2,o-10)+q(f+a,c+o)*3<12?"#6a7a68":"#46564e")});for(let t=0;t<9;t++){let o=7+t*.6;e.rect(f-o,
c+19+t,o*2+1,1,t<3?"#fff4ec":Nf),t<3&&e.put(f-4+t*4,c+20+t%2,S)}e.rect(f-7,c+11,13,9,"#b07840"),e.rect(f-6,c+10,11,1,"#c89058"),e.rect(f-9,c+14,6,6,"#8a5a38"),e.rect(f-9,c+14,6,1,"\
#a87048"),e.put(f-8,c+15,S),e.rect(f-2,c+13,3,1,S),e.put(f-1,c+14,S),e.rect(f+4,c+9,2,3,"#8a5a38"),e.art(f-5,c+5,["g..g..g..","gg.g.gg..","ggggggg..","wwwwwwww."],{g:"#ffd45e",w:"#\
fff4ec"})},h4=(e,f)=>{F(e,f,92,30);for(let c=0;c<9;c++)e.line([[f-9+c*2,50+Math.abs(c-3)*.8],[f-7+c*2,86-c*3.6]],"#fff4d8");e.part(c=>{for(let t=0;t<42;t++)c.rect(f-13+(t>36,0),47+
t,3,1,I(t,7)===0?"#9a6420":"#f0b840");for(let t=0;t<42;t++)c.rect(f-13,47+t,1,1,"#ffe08a");for(let t=0;t<24;t++)c.rect(f-11+t,46+Math.sin(t/5.4)*4-t*.1,1,3,t<12?"#ffd45e":zt);for(let t=0;t<
36;t++)c.rect(f+12-t*.56,50+t,4,1,t%9===0?"#ffe08a":"#c88a28");c.ell(f-12,45,3,3,"#ffe08a"),c.ell(f-12,45,1.2,1.2,"#c88a28"),c.rect(f-15,87,18,4,"#c88a28"),c.rect(f-15,87,18,1,"#ff\
e08a")})},d4=(e,f,c)=>{for(let t=v;t<c-14;t++)e.put(f+(t%3===0?1:0),t,t%3?"#8a5a1c":"#ffd45e");e.part(t=>{t.ell(f,c-13,2,2,"#ffe08a"),t.rect(f-1,c-12,3,14,zt),t.rect(f-1,c-12,1,14,
"#ffe08a");for(let o=-16;o<=16;o++)t.rect(f+o,c+3-(o/16)**2*3,1,2,o<0?"#ffd45e":"#c88a28");t.ell(f,c+6,3,2.4,zt);for(let o of[-15,-9,0,9,15]){let a=c+(Math.abs(o)===9?2:0);t.rect(f+
o-1,a,3,1,"#ffe08a"),t.rect(f+o,a-4,1,4,"#fff8e8"),t.rect(f+o+1,a-4,1,4,"#dccdb8")}});for(let t of[-12,-6,0,6,12])e.art(f+t,c+7-Math.round((t/12)**2*2)+(t?0:3),["w","b","w"],{w:"#f\
fffff",b:"#a8dcf4"})};function re(e,{up:f,down:c}={}){let t=D(e,f,c),o=Math.round(v*.62);c4(t);let a=Math.ceil((O-97)/Bt)+1;for(let n=-a;n<=a;n++){let l=97+n*Bt;if(!(l<x-50||l>O+50)){
if(n)n%2&&n!==1?n4(t,l,18+Math.round(v*.4),40-Math.round(v*.22),n%4===3||n%4===-1?Nf:ae):n===-2?i4(t,l,26+Math.round(v*.1)):n!==1&&Q0(t,l,16+o,62,13,2);else{Q0(t,l,8+o,71,21,3);for(let[
h,d]of[[-15,51],[15,51]])o4(t,l+h,d);t.art(l-4,50,["..r...r..",".rrr.rrr.","rrrrrrrrr","rwrrrrrrr",".rrrrrrr.","..rrrrr..","...rrr...","....r...."],{r:"#e8384e",w:"#ffc0c8"})}v<-100&&
n&&(n%2||n===-2)&&Q0(t,l,v+18,v+18+Math.min(44,-v*.32),11,1)}}for(let n=-a;n<=a;n++)a4(t,97+Bt/2+n*Bt,v+11),r4(t,97+Bt/2+n*Bt);t.rect(x,v,O-x,6,"#8a2438"),t.rect(x,v,O-x,1,"#5a1830"),
t.rect(x,v+5,O-x,1,"#ffe08a"),t.rect(x,v+6,O-x,1,S);for(let n=x-I(x,8);n<O;n+=8)t.art(n,v+1,[".g..","ggg.",".g.."],{g:"#e8ac3a"});for(let[n,l]of Z0())d4(t,n,l);for(let n=Pf;n<P;n++){
let l=n-58,h=1500/l;for(let d=x;d<O;d++){let b=(d-97)*30/l/17+500.5,u=(Math.floor(b)+Math.floor(h/9))%2,M=b-Math.floor(b)<.045,w=m(Math.floor(d/3+n*2.3)*1.7+n)>.93,p=u?"#e8dac8":"#\
9c8494";t.put(d,n,M?k(p,"#5a4860",.3):w?k(p,u?"#b8a0a0":"#b8a0b0",.55):p)}}t.rect(x,Pf,O-x,1,"#4a3c50"),t.rect(x,Pf+1,O-x,1,"#c8b4a8");for(let n=Pf+2;n<P;n++)for(let l=58;l<124;l++){
let h=l+(n-Pf)*1.1-70,d=Math.floor(h/7);h>=0&&h<49&&I(h,7)>1&&q(l,n)>.2&&t.put(l,n,["#ff8a8a50","#ffe48a60","#8ac8ff50"][d%3])}l4(t,Uf,9+Math.round(v*.3));for(let n=-a;n<=a;n++){let l=97+
n*Bt;if(n%2&&n!==1)s4(t,l);else if(n&&n!==1&&n!==-2)h4(t,l);else if(n===-2){F(t,l,92,44);for(let h of[-1,1])t.block(l+h*16-1,80,3,11,zt);t.block(l-20,76,41,5,Nf),t.rect(l-19,76,39,
1,"#f08a90"),t.rect(l-20,81,41,1,"#ffd45e");for(let h=-14;h<=14;h+=7)t.put(l+h,78,"#ffd45e")}}let[r,s,i]=T(Nf);for(let n=93;n<102;n++)for(let l=x;l<O;l++){let h=n-93,d=I(l,12),b=m(
l*2.1+n*9.7);t.put(l,n,h===0||h===8?"#6a1428":h===1||h===7?d%3===0?"#b47820":h===1?"#ffd870":"#e0a030":Math.abs(d-6)+Math.abs(h-4)===2||d===6&&h===4?k("#ffd45e",Nf,.3):b>.86?k(s,i,
.6):b<.14?k(s,r,.35):s)}for(let[n,l]of t1())I(n-97-Bt/2,Bt)===0&&t.glow(n,l-2,26,26,"#ffb85a",.34);for(let[n,l]of Z0())t.glow(n,l-4,42,34,"#ffb85a",.36);return t.shade((n,l)=>Math.
max(0,(Math.abs(n-t.w/2)-t.w/2+26)/26)*.24+Math.max(0,1-(l-v)/26)*.22),t}var o1={};Ff(o1,{brink:()=>xf,clouds:()=>u4,floors:()=>Qf,harbour:()=>w4,lantern:()=>y0,pond:()=>m4,rainforest:()=>M4,spring:()=>b4,steam:()=>c1,street:()=>p4,waterfall:()=>g0});var c1=(e,f,c,t,o,a="#fff4f0",r=0)=>{for(let s=0;s<t;s++){let i=s/t,n=Math.round(Math.sin(Math.min(1,i*1.15)*Math.PI)*2.6*(.7+.3*Math.sin(s/3+o-r/4))),l=Math.round(f+Math.sin(s/5.5+
o-r/7)*(1+i*4)),h=i<.35?"9c":i<.7?"74":"44";e.rect(l-n,c-s,n*2+1,1,a+h),n>1&&e.rect(l-n+1,c-s,n,1,a+"50")}};function b4(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#3d3a7c","#5a4590",
"#80529b","#aa649c","#d57d92","#f29d86","#fbc08d","#ffdfa8"],72),Q(t,16,26,["#ffffff","#c9b6ea","#9486c8"],4),H(t,128,50,9,"#ffe9b0"),H(t,128,50,7,"#fff6d8");for(let[n,l,h]of[[20,36,
34],[92,24,26],[140,42,40],[58,46,30]])t.rect(n,l,h,1,"#f6b0a4"),t.rect(n+4,l-1,h*.6,1,"#ffd0b4"),t.rect(n-6,l+1,h*.7,1,"#c97a9a");Z(t,["#e8a8b8","#c98cb4","#a074ac","#7c5c9c"]);let o=26+
Math.round(v*.32);Gt(t,{tops:[[92,78-o,1.55]],base:78,to:78,c:"#8a6ab0",cool:"#3f3478",snow:"#ffe6dc",cap:.4,seed:6,jag:2,haze:["#e0a0b8",56]});for(let[n,l,h,d,b,u]of[[4,66,12,34,"\
#8a6aa2","#c98fae"],[9,72,11,22,"#66538c","#a679a4"]])for(let M=x;M<O;M++){let w=Math.round(l-N(M,n,d)*h);for(let p=w;p<80;p++){let g=(p-w)/(80-w);t.put(M,p,p===w?k(b,"#ffd0c0",.35):
g+(q(M,p)-.5)*.2>.62?u:b)}}for(let n=Math.floor(x/6)-1;n*6<O+6;n++){let l=n*6+Math.round(m(n+9)*3),h=9+Math.round(m(n*3+2)*8);for(let d=0;d<h;d++){let b=Math.round(d%4*.5+d*.24);t.
rect(l-b,80-h+d,b*2+1,1,"#3d3564"),t.rect(l+1,80-h+d,b,1,"#544880")}}let a=142,r=Math.min(O,232);e&&M0(t,262,84,60-v*.4,22-v*.1,"#d8502f",{seed:6,bark:"#5a3a38",ink:"#2a1a28"}),t.wood(
a,46,r-a,34,"#6e4433",0);for(let n=a;n<r;n+=13)t.rect(n,46,2,34,"#472b28");for(let n of[a+4,a+17,a+58,a+71])if(!(n>r-8)){t.rect(n,52,9,17,"#ffdf9a"),t.rect(n,52,9,5,"#fff2c4"),t.rect(
n+4,52,1,17,"#8a5638");for(let l of[57,63])t.rect(n,l,9,1,"#8a5638")}t.rect(a+30,50,22,30,"#2f1f2a"),t.rect(a+32,58,18,22,"#ffc673");for(let n=0;n<4;n++)t.rect(a+30+n*5.5,51,5,13,n%
2?"#2f5d8e":"#356aa0"),t.rect(a+30+n*5.5,51,1,13,"#5b93c4");t.art(a+38,53,[".w..w.w","w..w..w",".w..w.w",".......","w.....w",".wwwww."],{w:"#fff4dc"}),t.part(n=>{for(let l=0;l<13;l++){
let h=a-12+Math.round(18*(1-((l+1)/13)**1.8));for(let d=h;d<Math.min(O,248-(h-a));d++)n.put(d,34+l,l>10?"#2a2440":(d+(l>>2)*2)%5===0?"#332d50":l%4===0?"#6a6796":"#4a4672")}}),t.glow(
a+14,62,34,26,"#ffb35a",.5),t.glow(a+41,70,28,24,"#ffb35a",.5);let s=-v*.42;for(let[n,l,h,d,b]of[[-104,66,25,"#f0a0c0",5],[-46,62,23,"#d8502f",9],[14,74,27,"#ee94b8",4]])n>x-30&&M0(
t,n,80,l+s,h+s*.22,d,{seed:b,bark:"#5a3a44",flat:.66,ink:"#3a1f38"});for(let n=Math.floor(x/4)*4;n<46;n+=4){let l=50+(n%8?1:0);t.rect(n,l,4,30,"#a8874a"),t.rect(n,l,1,30,"#e0c07a"),
t.rect(n+3,l,1,30,"#6d5230");for(let h=l+7+I(n,3)*2;h<78;h+=11)t.rect(n,h,4,1,"#6d5230");t.rect(n,l-1,4,1,S)}t.rect(46,50,1,30,S);for(let n of[56,71]){t.rect(x,n,46-x,2,"#7d5c34"),
t.rect(x,n,46-x,1,"#c49a5a");for(let l=2-Math.floor(e/8)*8;l<46;l+=8)t.rect(l,n-1,1,4,"#33242a")}X(t,78,26,"#6d5a6a");for(let n=78;n<91;n++)for(let l=20;l<176;l++)if(((l-98)/78)**2+
((n-84)/7)**2<1){let d=(n-77)/13;t.put(l,n,d<.3?"#3f8c96":d<.62?"#55aaa8":"#77c6b6"),m(Math.floor(l/5)+n*13)>.78&&t.put(l,n,"#a9e6cc"),Math.abs(l-128+Math.sin(n*2)*3)<6&&n&1&&t.put(
l,n,"#ffe3a8")}for(let n=89;n<P;n++)for(let l=x;l<O;l++){if(((l-98)/80)**2+((n-84)/8.5)**2<1)continue;let d=n<95?0:1,b=Math.floor((l+d*13)/24),u=k("#8a7280","#9d8490",m(b+d*9)),M=I(
l+d*13,24);t.put(l,n,M===0||n===95?"#5b4a5e":M===1||n===96?"#b79ca2":m(l*1.7+n*31)>.95?"#7c6674":u)}for(let[n,l,h,d,b]of[[22,88,17,9,"#77697e"],[39,91,13,6,"#8a7a8a"],[55,92,14,6,"\
#74667a"],[146,92,15,7,"#80708a"],[131,93,13,5,"#6d6076"],[164,91,14,8,"#8a7a8a"],[181,88,16,10,"#74667a"]])$t(t,n,l,h,d,b);let i=53;F(t,i,97,20),t.block(i-6,93,13,4,"#8b8296"),t.block(
i-2,81,5,12,"#7d7488"),t.block(i-5,78,11,3,"#968ca0"),t.block(i-4,69,9,9,"#7d7488"),t.rect(i-2,71,5,5,"#ffd774"),t.rect(i-1,72,3,3,"#fff4c0"),t.part(n=>[5,7,9].forEach((l,h)=>n.rect(
i-l,66+h,l*2+1,1,h?"#756c82":"#a89fb2"))),t.block(i-1,62,3,3,"#968ca0"),t.glow(i,73,34,30,"#ffb04a",.65),F(t,141,101,18),t.wood(134,92,14,9,"#b87c48"),t.rect(134,95,14,1,"#ffd98a"),
t.part(n=>{n.rect(135,89,9,4,"#fff4e4"),n.rect(135,91,9,1,"#e8a0a0")});for(let[n,l]of[[84,86],[76,90],[62,95],[18,96],[106,82],[150,87],[112,98],[30,99]])t.rect(n,l,2,1,"#ffc4d8"),
t.put(n,l+1,"#d87ca4");return t}function u4(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#15143f","#1d1c52","#292766","#38337b","#4e418f","#6d519e","#9365a8","#bd7fae"],78),Q(t,90,62,[
"#ffffff","#b9b4f0","#7a74c0"],8);for(let n=x;n<O;n++)for(let l=-9;l<9;l++){let h=46+v*.5-n*.2+l;m(n*3.3+l*17)>.9+Math.abs(l)*.011&&t.put(n,h,m(n+l)>.6?"#d8ccff":"#7f74c8")}let o=126,
a=29+Math.round(v*.42);for(let[n,l]of[[27,"#8f86ff22"],[22,"#a79cff30"]])t.ell(o,a,n,n,l);for(let n=-15;n<=15;n++)for(let l=-15;l<=15;l++)if(l*l+n*n<=232){let h=Math.hypot(l-3,n+3);
t.put(o+l,a+n,h<9?"#fffbe6":h<15.4?"#fdeebc":"#ecd097")}for(let[n,l,h]of[[-5,-4,3],[4,5,4],[-7,6,2],[6,-7,2],[0,10,2]])H(t,o+n,a+l,h,"#e8cd96"),H(t,o+n+1,a+l+1,h-1,"#f3dcab");let r=(n,l,h,d,b,u)=>{
for(let M=Math.floor((x-d/2)/h);M*h<O+d/2;M++){let w=M*h+m(M+n)*h*.5,p=Math.min(1,Math.abs(w-122)/80);Z1(t,w,l,d*(.8+m(M*3+n)*.5),b*(.4+p*.4+m(M*5+n)*.4),u,n+M)}for(let M=x;M<O;M++)
for(let w=l-2;w<92;w++)t.put(M,w,u[w-l>4+N(M,n,12)*4?3:2])};r(3,68,44,60,26-v*.34,["#a489c6","#7f6bb2","#64579f","#544c90"]),r(11,80,38,52,22-v*.08,["#dcbce0","#b39cd4","#8d7fc0","\
#776bb0"]),W(t,[[34,63,7],[24,69,6],[44,68,6],[14,71,4],[54,71,4]],["#f3e2f6","#cdbce6","#9b8fcc","#7269b0"],74),t.part(n=>{for(let l=30;l<62;l++){let h=1+(l-30)/9;n.put(38-h,l,"#d\
8d4f0"),n.put(38+h,l,"#8f8ac0"),l%6===0?n.rect(38-h,l,h*2,1,"#b4aede"):n.put(38-h+l%6/6*h*2,l,"#8f8ac0")}}),t.block(35,45,5,3,"#8f8ac0");let s=(n,l,h)=>{for(let d=-11;d<=11;d++)for(let b=-11;b<=
11;b++){let u=(b+d*.62)/1.177,M=(d-b*.62)/1.177;(u/(l*.62))**2+(M/l)**2<=1&&n.put(28+b,44+d,typeof h=="function"?h(u/l,M/l):h)}};t.part(n=>{s(n,10,"#ffffff"),s(n,8.7,(l,h)=>Math.abs(
h)<.07||Math.abs(l)<.05?"#b4aede":l+h*.3>.22?"#efeafc":l+h*.3>-.2?"#cfc8ea":"#9d95cc")}),t.part(n=>{for(let l=0;l<9;l++)n.rect(20+l,36+l,2,1,l<5?"#d8d4f0":"#6a639e");n.rect(18,34,4,
4,"#5de0ff"),n.rect(18,34,2,2,"#d8f8ff")}),t.rect(38,27,1,3,S),t.rect(37,25,3,3,"#ff5a6e"),t.glow(38,26,8,8,"#ff5a6e",.7),W(t,[[38,66,6],[30,67,5],[47,68,5],[22,69,4],[55,70,3]],["\
#fbf0fb","#dccdee","#aca0d6","#7d74b8"],73);let i=[];for(let n=0;n<(O-x)/10+2;n++)i.push([x+n*10-4,95+m(n+4)*3-Math.min(9,Math.abs(x+n*10-100)*.09),8+m(n+8)*3]);W(t,i,["#ffffff","#\
e8dff8","#c1b4e4","#968ccb"],P);for(let n=92;n<P;n++)for(let l=x;l<O;l++){let h=(n-91)/13,d=Math.floor((n-90)/5),b=I(l+d*11+N(d*9,3,5)*9,22)-11,u=(n-90-d*5)/5-(1-(b/11)**2)*.55,M=h*
.5+u*.55+(q(l,n)-.5)*.22;t.put(l,n,M<.02?"#ffffff":M<.42?"#e8dff8":M<.72?"#d2c7ee":"#b9addf")}for(let n=0;n<J(20);n++)t.rect(nt(m(n+70)),94+m(n+80)*9,5+m(n)*9,1,n%2?"#ffffff":"#b9a\
ddf");return F(t,134,96,14),t.block(130,91,9,5,"#5a5490"),t.block(133,77,3,14,"#8f8ac0"),t.part(n=>{n.ell(134,72,5,5,"#aef0ff"),n.ell(133,71,3,3,"#f2fdff")}),t.glow(134,73,36,32,"#\
7fe0ff",.45),t}var sf=(e,f,c,t,o,a,r,s=0,i=0)=>e.part(n=>{let[l,h,d,b]=T(r),u=Math.hypot(t,o),M=Math.ceil(u*1.6),w=-o/u,p=t/u;for(let g=0;g<=M;g++){let y=g/M,j=f+t*y,E=c+o*y+s*y*y,
A=Math.sin(Math.min(1,y*.94+.06)*Math.PI)**.75*a;for(let R=-A;R<=A;R+=.5){if(i&&Math.abs(R)>A*.45&&(g+Math.round(Math.abs(R)))%i<2)continue;let U=(g+Math.round(Math.abs(R)*1.2))%7===
0;n.put(j+w*R,E+p*R,U?R<0?h:l:R<-A*.55?d:R<0?k(h,d,.5):R>A*.6?l:h)}}for(let g=0;g<=M;g++)n.put(f+t*g/M,c+o*g/M+s*(g/M)**2,b)},"#10261f"),f1=(e,f,c,t)=>{let[o,a,,r]=T(t);e.part(s=>s.
art(f-3,c-2,[".ee.bb.","eebebbb",".bbyba.","..byb..",".bb.ba."],{a:o,b:a,e:r,y:"#ffe27a"}),"#3a1538")},xf=()=>25+Math.round(v*.5),g0=(e,f,c,t)=>{for(let o=c;o<t;o++){let a=9+(o-c)*
.05+N(o,4,12)*2,r=141+(N(o,3,26)-.5)*4;for(let s=Math.floor(r-a);s<=r+a;s++){let i=Math.abs(s-r)/a,n=Math.floor((s-r)/2),l=m(n*5.7+Math.floor((o-f*2+m(n)*23)/11));e.put(s,o,i>.86?"\
#6fb4c4":l>.6?"#ffffff":l>.28?"#cdf2f4":"#93d6e2")}}};function M4(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#d9f2b0","#b9e4a4","#93d09a","#6fb98f","#559f82","#438a76"],90,v);let o=(s,i,n,l,h)=>{
for(let d=x-6-I(x,i);d<O+6;d+=i*(.7+m(d+s)*.7)){let b=n*(.7+m(d*2+s)*.6);for(let u=v;u<90;u++){let M=d+Math.sin(u/19+d)*1.6,w=b+Math.max(0,u-66)**1.5*.035;if(t.rect(M-w,u,w*2,1,l),
t.rect(M-w,u,Math.max(1,w*.5),1,k(l,"#e8ffc0",.18)),n>2)for(let p=Math.ceil(-w)+1;p<w;p++){let g=m(p*7+Math.floor((u+m(p+d)*9)/6)*3+d);g>.72&&t.put(M+p,u,k(l,g>.9?"#a8e08a":"#1c4c4\
8",g>.9?.4:.3))}}ot(t,d,v+h+m(d+s)*8,17,k(l,"#5fc07a",.35),Math.floor(s+d),.62)}};o(3,25,1.6,"#7fbd92",10);for(let s=40;s<90;s++)for(let i=x;i<O;i++)s>47+N(i,15,30)*14&&t.put(i,s,s>
66+N(i,19,24)*10?"#b4e4b260":"#b4e4b240");o(8,34,2.8,"#4b8c74",3);for(let s=v;s<88;s++)for(let[i,n]of[[52,7],[70,4],[98,9]])for(let l=0;l<n+Math.max(0,s)*.06;l++)t.put(i+l-s*.32,s,
s<40?"#f4ffcf4c":s<66?"#f4ffcf36":"#f4ffcf1e");let a=xf()+(74-xf())*.45,r=s=>s<113?a+N(s,9,9)*5+Math.max(0,100-s)*2.2:xf()-2+N(s,17,15)*8*(Math.abs(s-141)<14?0:1);for(let s=82;s<O;s++){
let i=Math.round(r(s)),n=3+kt(s,2,3)*5;for(let l=i;l<90;l++)l<i+n?t.put(s,l,l===i?"#b4e87a":l<i+2?"#7cc463":"#4f9a55"):X0(t,s,l,"#55776f",5);if(m(s*1.3)>.8&&Math.abs(s-141)>13)for(let l=0;l<
6+m(s)*14;l++)t.put(s+(l>5?1:0),i+n+l,l%3?"#4f9a55":"#8fd062")}g0(t,0,xf(),84);for(let s=130;s<152;s++)t.rect(s,xf()-1,1,2,s%5?"#e4faff":"#a8dfe8");for(let s=80;s<92;s++)for(let i=70;i<
O;i++){if(((i-146)/74)**2+((s-85)/6.4)**2>1&&i<146)continue;let n=(s-80)/12,l=m(Math.floor((i+s*5)/6)+s*17);t.put(i,s,l>.84?"#b8f0e4":n<.35?"#2f8a90":n<.7?"#3fa39c":"#5cbcaa")}W(t,
[[128,83,4],[135,81,5],[142,82,6],[150,81,5],[156,83,4]],["#ffffff","#f0fcff","#cdeff4","#a5dce4"],87);for(let s=x;s<O;s++){let i=Math.round(88+N(s,7,18)*3);for(let n=i;n<P;n++){let l=(n-
i)/16+(q(s,n)-.5)*.3,h=m(s*3.1+n*13);t.put(s,n,n===i?"#b2e070":l<.28?"#6db554":l<.62?"#4b954c":"#357844"),h>.972&&t.rect(s,n,2,1,h>.988?"#c8a050":"#8fd062")}m(s*1.9)>.6&&t.rect(s,i-
1-m(s)*2,1,2,"#8fd062")}Ft(t,40,91,P-2,["#2f6c42","#5aa84e","#a4dc6c"],{seed:5}),Yt(t,8,92,P-2,"#8a9a8c",{seed:3}),F(t,164,98,44),t.part(s=>{for(let i=0;i<40;i++)for(let n=0;n<9;n++)
s.put(143+i,89+n,n===0?"#a8d868":n===1?"#6fb050":(i*3+n*11)%17<2?"#4a3228":n<4?"#a5764c":n<7?"#835838":"#60402e");s.ell(183,93,3,4.3,"#e0b880"),s.ell(183,93,1.6,2.6,"#a87848"),s.put(
183,93,"#e0b880")});for(let[s,i]of[[150,0],[156,1]])t.part(n=>{n.rect(s,84+i,2,5-i,"#ffe8d0"),n.rect(s-2,82+i,6,2,"#ff7a5a"),n.rect(s-1,81+i,4,1,"#ffb08a"),n.put(s,82+i,"#fff4e0")});
for(let[s,i,n]of[[40,38,1],[58,26,4],[104,21,2],[116,30,6],[172,40,3],[x+6,44,5]])for(let l=v;l<i;l++){let h=s+Math.sin(l/9+n)*2;if(t.put(h,l,"#1f4a38"),t.put(h+1,l,"#3f8a50"),I(l,
5)===n%5){let d=l%2?1:-1;t.rect(h+(d>0?2:-3),l,3,2,"#5fb45a"),t.rect(h+(d>0?2:-3),l,3,1,"#96dc6e")}}return F(t,24,98,46),sf(t,22,97,-18,-34,8,"#2f8a58",6),sf(t,24,97,6,-46,9,"#3a9c\
5c",4,9),sf(t,26,97,28,-30,8,"#46ac5e",10),sf(t,20,98,-26,-14,6,"#46ac5e",8),sf(t,28,98,24,-10,5,"#2f8a58",8),f1(t,30,82,"#e86ac0"),f1(t,37,87,"#f08ad0"),f1(t,24,88,"#c85ad8"),sf(t,
O+4,v+26,-36,6,8,"#2f8a58",14,8),sf(t,O+4,v+12,-46,4,8,"#3a9c5c",12),sf(t,x-4,v+6,40,4,8,"#3a9c5c",14,9),sf(t,x-4,v+18,26,4,6,"#2f8a58",14),t}var e1=(e,f,c,t,o,a,r,s=0)=>{let[i,n,l]=T(
r);e.block(f+t*.68,c-o-13,5,12,"#a5685a"),e.rect(f+t*.68,c-o-10,5,1,"#7c4a44"),e.rect(f+t*.68,c-o-7,5,1,"#7c4a44"),$f(e,f,c-o,t,o,a,{seed:s+2}),e.part(d=>{for(let b=0;b<11;b++)for(let u=-3+
(10-b)*.75;u<t+3-(10-b)*.75;u++)d.put(f+u,c-o-9+b,b%3===2||(Math.round(u)+b/3*2)%4<1?i:b<4?l:n)});let h=f+Math.round(t*(s%2?.16:.62));e.part(d=>{d.rect(h,c-11,6,11,"#7a4a38"),d.rect(
h,c-11,2,11,"#a86a4c")}),e.put(h+4,c-5,"#ffd45e");for(let d=f+3;d<f+t-6;d+=9)if(d+5<h-1||d>h+7){e.block(d,c-o+5,5,5,"#8fd0ea"),e.rect(d+2,c-o+5,1,5,"#fff8e8"),e.rect(d-1,c-o+11,7,2,
"#5aa84e");for(let b=0;b<3;b++)e.put(d+b*2+(s&1),c-o+10,b%2?"#ff7a8a":"#ffd45e")}};function m4(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#5cb4f0","#78c4f4","#98d5f7","#b9e4f8","#d9f\
1f4"],66);let o=["#ffffff","#ffffff","#e4f1fa","#c4e0f2"];Z(t,o),W(t,[[70,30,5],[79,27,7],[89,29,6],[97,32,4],[62,33,3]],o,35),W(t,[[150,25,4],[157,23,5],[165,25,4]],o,28);let a=(u,M,w,p,g)=>{
for(let y=x;y<O;y++){let j=Math.round(M-N(y,u,p)*w);for(let E=j;E<84;E++)t.put(y,E,E===j?k(g,"#ffffc0",.4):(y+(E-j)*3)%14===0?k(g,"#205030",.16):g)}};a(4,64,18,46,"#9fd492"),a(9,70,
14,38,"#7cc274");for(let u=x;u<O;u+=11+m(u)*14)ot(t,u,63-m(u+4)*3,4,"#4f9f62",u);let r=Math.round(v*.2);t.block(110,42+r,9,28-r,"#e4dcd0"),t.rect(111,60+r,7,1,"#b8aca4"),t.part(u=>{
for(let M=0;M<14;M++)u.rect(114-M*.45,28+r+M,1+M*.9,1,M%3===2?"#4a5a80":M*.45<1?"#8aa0c4":"#6a80a8")}),t.rect(114,23+r,1,5,S),t.rect(113,24+r,3,1,S),t.part(u=>u.ell(114,48+r,2.4,2.4,
"#fff8e4")),t.put(114,47+r,S),t.put(114,48+r,S),t.put(115,48+r,S);for(let u=55+r;u<66;u+=9)for(let M of[112,116])t.rect(M,u,1,4,"#5a7aa0");if(e>24){t.part(u=>{let[M,w,p]=T("#e8dcc8");
for(let g=0;g<34;g++){let y=5+g*.13;for(let j=-y;j<=y;j++)u.put(-52+j,38+g,j<-y*.4?p:j>y*.45?M:w)}for(let g=0;g<6;g++)u.rect(-54-g*.6,32+g,5+g*1.2,1,g>4?"#5a3a34":"#a8583c");u.rect(
-54,62,5,10,"#7a4a38"),u.rect(-53,46,3,4,"#5aa0c8")});for(let[u,M]of[[1,-1],[-1,-1],[1,1],[-1,1]])t.part(w=>{for(let p=3;p<17;p++)w.rect(-52+u*p,38+M*p,2,1,"#8a6a50"),p>5&&w.rect(-52+
u*p+(u>0?2:-3),38+M*p,3,1,p%3?"#fff6e4":"#d0c0aa")});t.part(u=>u.ell(-52,38,1.4,1.4,"#5a3a34"))}for(let u=0,M=128;M<O+6;u++,M+=37)e1(t,M,72,27,18-u%2*2,u%2?"#f2cf9c":"#f6ead6",u%2?
"#c8603e":"#a8583c",u+1);e1(t,74,71,24,15,"#f2d8a8","#c8743e",0);for(let u=0,M=-30;M>x-30;u++,M-=u===1?64:34)e1(t,M,72,27,17,u%2?"#f6ead6":"#f2cf9c","#b8603e",u);for(let u=x;u<O;u+=
5)ot(t,u,73+m(u)*1.5,4,"#4a9a52",u);X(t,74,30,"#79c25c");for(let u=74;u<P;u++)for(let M=x;M<O;M++){let w=(u-74)/30+(q(M,u)-.5)*.16;t.put(M,u,w<.18?"#9ad868":w<.55?"#80c85c":w<.85?"\
#69b554":"#559f4c"),m(M*2.7+u*19)>.975&&t.rect(M,u-1,1,2,"#4a9448")}let s=(u,M)=>((u-92)/67)**2+((M-84)/9.5)**2<1;Ft(t,58,78,P-1,["#4a9448","#62b052","#c4ee84"],{seed:7,skip:s});for(let u=76;u<
93;u++)for(let M=28;M<156;M++){let w=((M-92)/(62+N(u,3,5)*3))**2+((u-84)/7.4)**2;if(w>=1)continue;let p=m(Math.floor((M+u*7)/6)+u*23),g=(u-77)/14;t.put(M,u,w>.86?u<84?"#8a6a48":"#d\
8c08a":p>.88?"#e4faff":g<.35?"#3f94cc":g<.7?"#58aedd":"#7cc8e8")}for(let[u,M]of[[60,82],[73,87],[122,80],[134,85]])t.rect(u-3,M,7,2,"#3f8f4c"),t.rect(u-3,M,6,1,"#7cd068"),t.put(u+1,
M+1,"#58aedd");t.art(71,84,[".w.w.","wpwpw",".pyp."],{w:"#ffffff",p:"#ffb0cc",y:"#ffe27a"});let i=(u,M,w,p)=>{for(let g=0;g<w;g++){let y=u+g*2.4,j=12+m(g+p)*11,E=(m(g+p+8)-.5)*5;t.
line([[y,M],[y+E,M-j]],g%2?"#3f8a48":"#5fae50"),g%2===0&&(t.rect(y+E-1,M-j-5,2,6,"#7a4a2e"),t.rect(y+E-1,M-j-5,1,6,"#b0764a"))}};i(41,90,8,3),i(140,87,6,11),F(t,164,97,12),t.block(
163,74,2,23,"#9a6a44"),t.block(152,55,25,21,"#fff8ea"),t.part(u=>{u.ell(164,65,8.4,8.4,"#e03c36"),u.ell(164,65,6.4,6.4,"#ffffff")},"#e03c36"),t.art(158,60,["..kk........","okkk....\
....","..kk........","..kk....kk..","..kkkkkkkk..","...kkkkkkk..","...kkkkkk...","....kkkk....",".....k.k....","....oo.oo..."],{k:"#3a3444",o:"#f08a2c"});for(let u=-5;u<=5;u++)t.rect(
164+u,65+u,1,1,"#e03c36");let n=24+Math.round(v*.42),l=13;F(t,l,91,26),t.part(u=>{let[M,w,p]=T("#7a5a44");for(let g=n;g<91;g++){let y=3.4+Math.max(0,g-80)**1.6*.12+Math.max(0,n+12-
g)*.2,j=l+Math.sin(g/13)*1.4;for(let E=-y;E<=y;E++)u.put(j+E,g,m(Math.round(E)*3+Math.floor(g/7))>.72?M:E<-y*.3?p:E>y*.4?M:w)}},"#2c2020");let h=(u,M,w,p,g,y)=>{for(let j=0;j<u;j++){
let E=j/(u-1)*2-1,A=l+E*M,R=w+E*E*13,U=R+p*(.62+m(j+y)*.5)-(1-Math.abs(E))*p*.32;for(let L=Math.round(R);L<U;L++){let C=A+E*Math.min(6,(L-R)*.3)+Math.sin(L/9+j*2)*1.1;t.put(C,L,g[2]),
I(L+j,3)<2&&t.rect(I(L+j,6)<3?C-1:C,L,2,1,g[L-R<p*.4?0:1])}t.put(A+E*6,Math.round(U),g[1])}},d=40-v*.2;h(24,40,n-10,d,["#5a9c4c","#4a8a46","#3c763e"],3),ot(t,l,n-7,32,"#7cbc52",5,.4),
h(20,43,n-9,d+5,["#b4e47a","#8cc85c","#64a64c"],9);let b=8;F(t,b+17,98,44);for(let u of[b,b+32])t.block(u,78,2,20,"#5a5a6e");for(let u of[77,82])t.wood(b-3,u,40,3,"#b87a48");t.wood(
b-4,88,42,4,"#c88850"),t.part(u=>{u.rect(b+17,83,11,2,"#f2c880"),u.rect(b+18,82,9,1,"#fbe2a8"),u.rect(b+17,85,11,1,"#6fc05c"),u.rect(b+17,86,11,2,"#e8b468")});for(let[u,M,w]of[[118,
97,"#ffffff"],[126,101,"#ffe27a"],[62,100,"#ffffff"],[148,100,"#ff9ab8"],[180,95,"#ffffff"],[76,96,"#ffe27a"]])t.rect(u-1,M,3,1,w),t.rect(u,M-1,1,3,w),t.put(u,M,"#f0a030");return t}
var y0=()=>({x:151,y:27+Math.round(v*.42)});function w4(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#4a8fd8","#6aa8e4","#90c2ee","#b8d9f2","#e2e6e8","#fbe4c4","#ffd8a4"],64);let o=["#\
fffaf0","#fff0e0","#e0dcec","#b4c4e4"];Z(t,o),W(t,[[20,40,5],[30,36,8],[42,38,7],[52,42,4],[10,43,4]],o,46),W(t,[[104,29,4],[112,26,6],[121,28,5]],o,32);for(let i=x;i<O;i++){let n=Math.
max(0,N(i,6,34)*13-2.5);for(let l=0;l<n;l++)t.put(i,63-l,l>n-2?"#b4cfe4":"#8fb2d4")}for(let i=64;i<P;i++)for(let n=x;n<O;n++){let l=(i-64)/26+(q(n,i)-.5)*.14,h=m(Math.floor((n+i*9)/
(4+(i-60)*.22))+i*19);t.put(n,i,i===64?"#e8f0e8":h>.87?l<.4?"#a8daf0":"#6fc4e0":l<.25?"#4a98cc":l<.6?"#3480bc":l<.9?"#286aa8":"#1f5894")}t.ox-=38,t.part(i=>{i.poly([[84,64],[104,64],
[100,70],[87,70]],"#3a6a5a"),i.rect(85,65,18,1,"#f2ead8"),i.rect(94,40,1,24,"#7a4a34");for(let n=0;n<20;n++)i.rect(96,42+n,1+n*.42,1,n%6===5?"#c8503c":"#ec7a54"),n>4&&i.rect(93-n*.42,
42+n,n*.42,1,"#fff2dc")}),t.rect(86,67,16,1,"#2a5046"),t.rect(88,69,12,1,"#2a5046");for(let i of[89,93,97])t.put(i,66,"#f2ead8");for(let i of[9,14,19])t.rect(93-i*.42,42+i,i*.42,1,
"#d8c8b8");t.rect(94,37,4,2,"#e8483c"),t.rect(82,71,24,1,"#cdeef8"),t.ox+=38,e&&t.part(i=>{for(let n=0;n<9;n++)i.rect(-34-n*.4,62+n,3+n*.8,1,n>2&&n<6?"#ffffff":"#e2503e");i.rect(-40,
71,15,2,"#a83a38"),i.rect(-33,59,1,3,"#ffe27a")});for(let i=120;i<O;i++){let n=76-Math.sin(Math.min(1,(i-120)/28)*Math.PI*.5)*17+N(i,9,8)*5;for(let l=Math.round(n);l<90;l++){let h=l-
n;h<3+kt(i,4,3)*3?t.put(i,l,h<1?"#cdea8c":h<2?"#94c868":"#6ba658"):X0(t,i,l,l>86?"#55525f":"#8a7e86",3,14,9)}}for(let i=118;i<O;i++)m(i)>.25&&t.rect(i,89+(m(i*2)>.5?1:0),1,2,"#e8fa\
ff");let{x:a,y:r}=y0();t.part(i=>{for(let n=r+5;n<63;n++){let l=5+(n-r-5)*(v<-30?.055:.08),h=I(Math.floor((62-n)/7),2)===1;for(let d=-l;d<=l;d++){let b=d/l,u=b<-.55?0:b<-.1?1:b<.5?
2:3;i.put(a+d,n,(h?["#ff9478","#ee6050","#d8423e","#9c2a3a"]:["#ffffff","#fbf4e8","#ece2d8","#bcb0c0"])[u])}}});for(let i=41-Math.floor((41-r-9)/14)*14;i<50;i+=14)t.block(a-1,i,3,4,
"#3a4a70"),t.put(a-1,i,"#8fb0dc");t.block(a-2,53,5,9,"#3a5a80"),t.put(a+1,58,"#ffd45e"),t.block(a-8,r+3,17,2,"#4a5474");for(let i=a-8;i<a+10;i+=4)t.rect(i,r,1,3,"#2c3450");t.rect(a-
8,r-1,17,1,"#2c3450"),t.part(i=>{i.rect(a-4,r-4,9,7,"#ffe89a"),i.rect(a-1,r-4,3,7,"#fffbe0"),i.rect(a-5,r-6,11,2,"#c43a3c"),i.rect(a-4,r-8,9,2,"#e25a4c"),i.rect(a-2,r-9,5,1,"#ff947\
8"),i.rect(a,r-12,1,3,"#4a5474")});let s=(i,n,l,h)=>{let[d,b,u]=T(h);t.block(i+n-8,38,5,9,"#a5685a"),$f(t,i,50,n,13,l,{seed:i}),t.part(M=>{for(let w=0;w<9;w++)for(let p=-3+(8-w)*.6;p<
n+3-(8-w)*.6;p++)M.put(i+p,42+w,w%3===2?d:I(Math.round(p)+w,5)?w<3?u:b:d)});for(let M=i+4;M<i+n-12;M+=10)t.block(M,54,4,4,"#8fd0ea"),t.put(M,54,"#e4f8ff");t.block(i+n-8,54,5,9,"#3a\
6a86")};if(s(172,28,"#f6efe2","#6476a4"),e>24){s(220,32,"#f2cf9c","#b8603e");for(let i=201;i<218;i+=5)t.block(i,57,1,6,"#f4f0e4");t.rect(200,59,18,1,"#f4f0e4"),M0(t,270,64,36,15,"#\
5aa04e",{seed:4})}for(let i=12-Math.ceil(e/34)*34;i<O;i+=34)t.wood(i,80,5,24,"#7a5440"),t.rect(i,80,5,2,"#f4f0e4"),t.rect(i,82,5,1,"#a8a0a8");for(let i=90;i<P;i++)for(let n=x;n<O;n++){
let l=97+(n-97)/(1+(i-90)*.02),h=Math.floor((l+400)/11),d=(l+400)%11,b=k("#a87c58","#c09468",m(h));t.put(n,i,i===90?"#e0b88a":i>101?i===102?"#4a3038":"#6a4840":d<1?"#5f4038":d<2?"#\
d4ab7c":m(h*9+Math.floor(i/2)*5+Math.floor(l))>.93?"#8e6448":b),i===92&&d>5&&d<6&&t.put(n,i,"#5f4038")}X(t,89,1,S);for(let i=14-Math.ceil(e/34)*34;i<O;i+=34)for(let n=0;n<=34;n++){
let l=84+Math.sin(n/34*Math.PI)*4;t.put(i+n,l,n%3?"#e4cc98":"#a88858"),t.put(i+n,l+1,"#6a4a40")}F(t,32,98,40),t.wood(15,82,20,15,"#b8824e",5),t.wood(30,88,18,9,"#a06c42",4),t.art(33,
83,["..bbb...b.",".bbbbb.bb.","bkbbbbbbb.",".wwwwb.bb.","..www...b."],{b:"#6a9ac8",w:"#dceaf4",k:S}),t.part(i=>{i.ell(22,76,6.4,6.4,"#fffaf0");for(let n=-7;n<=7;n++)for(let l=-7;l<=
7;l++)l*l+n*n<=42&&(Math.abs(l)<2||Math.abs(n)<2)&&i.put(22+l,76+n,"#e8503f")}),t.part(i=>i.ell(22,76,2.4,2.4,"#c8dcea")),t.ox+=17,F(t,146,98,22),t.part(i=>{let n="#5f6a88";i.rect(
145,78,3,19,n),i.rect(140,82,13,2,n),i.ell(146,76,3,3,n);for(let l=-9;l<=9;l++)i.rect(146+l,97-l*l/13,1,3,n);i.rect(135,88,4,2,n),i.rect(154,88,4,2,n),i.rect(145,79,1,17,"#a4b0cc"),
i.rect(140,82,13,1,"#a4b0cc")}),t.rect(146,76,1,1,"#c8dcea"),t.ox-=17,t.ox+=9,F(t,178,99,20);for(let i=0;i<3;i++)t.part(n=>{n.ell(178,96-i*3,8-i,2.4,"#dcc08a");for(let l=-7;l<8;l+=
3)n.rect(178+l,96-i*3,1,2,"#a88858")});return t.ell(178,89.5,3.6,1,"#4a3038"),t.ox-=9,t}var Qf=e=>Math.round(-v/12*(.28+m(e+3)*.3))*12;function p4(e,{up:f,down:c}={}){let t=D(e,f,c);
B(t,["#1c2458","#26306c","#363e80","#504e94","#7a62a0","#ac7aa2","#dc9a9c"],78),Q(t,46,44,["#ffffff","#b8c0f0","#7078b8"],31);for(let l=-6;l<=6;l++)for(let h=-6;h<=6;h++)h*h+l*l<=40&&
(h-3)**2+(l+2)**2>28&&t.put(106+h,20+Math.round(v*.5)+l,"#fff0c8");X(t,78,9,"#3f3c78");for(let l=x-I(x,23),h=0;l<O;h++,l+=15+Math.round(m(h+3)*9)){let d=20+m(h+2)*12-v*.5;t.rect(l,
78-d,17,d,"#3f3c78");for(let b=0;b<8;b++)t.rect(l+8-b-1,70-d+b,b*2+3,1,"#35326c");h%2&&t.rect(l+11,68-d,3,7,"#35326c");for(let b=82-d;b<72;b+=6)for(let u=3;u<14;u+=6)m(u+b+h)>.5&&t.
rect(l+u,b,2,3,"#e8b070")}let o=(l,h,d,b,u,M,w)=>{let p=86-d,[,,,g]=T(b),y=l+h/2-.5;if(M===0&&(t.block(l+h-8,p-12,4,11,"#8a5a68"),t.part(C=>{let K=Math.ceil(h/2)+2;for(let G=0;G<K;G++)
C.rect(y-G,p-K+G+1,G*2+1,1,G<2||G%3===2?k(u,"#fff0cf",.25):u)})),M===1&&t.part(C=>{for(let K=0;K<4;K++)C.rect(l+K*3,p-3-K*3,h-K*6,4,K===3?g:b);for(let K=0;K<4;K++)C.rect(l+K*3,p-3-
K*3,h-K*6,1,"#fff4e0")}),t.block(l,p,h,d,b),M===2){t.block(l-1,p-3,h+2,3,u);for(let C=l;C<l+h;C+=3)t.rect(C,p-2,1,2,k(u,S,.4))}let j=C=>m(w*9+C)>.28,E=Math.max(2,Math.floor((h-2)/9)),
A=(h-E*5)/(E+1),R=0;for(let C=p+5;C<68;C+=12)for(let K=0;K<E;K++){let G=Math.round(l+A+K*(5+A)),tt=j(R++);t.block(G,C,5,7,tt?"#ffcf74":"#4a5a94"),t.rect(G,C,5,2,tt?"#fff0b8":"#6f84\
bc"),t.rect(G+2,C,1,7,"#fff4e0"),t.rect(G,C+3,5,1,"#fff4e0"),t.rect(G-1,C+8,7,1,"#fff4e0"),tt&&t.glow(G+2,C+4,9,9,"#ffb85a",.5)}let U=Math.round(l+A),L=Math.round(l+h-A-8);if(t.part(
C=>{C.rect(U,73,6,13,k(u,"#2a4a80",.35)),C.rect(U,73,6,3,"#ffd884"),C.rect(U,73,1,13,k(u,"#fff0cf",.4))}),t.put(U+4,80,"#ffe27a"),h>20){t.block(L,74,8,8,"#ffcf74"),t.rect(L,74,8,2,
"#fff0b8"),t.rect(L+4,74,1,8,"#fff4e0"),t.part(C=>{for(let K=-1;K<9;K++)C.rect(L+K,71,1,3+(Math.floor((K+1)/2)%2?0:1),Math.floor((K+1)/2)%2?"#fff4e0":"#e0584a")}),t.rect(L-1,83,10,
2,"#4a8a5c");for(let C=0;C<4;C++)t.put(L+C*2.5,82,C%2?"#ff8fb0":"#ffe27a");t.glow(L+4,79,16,13,"#ffb85a",.45)}},a=[[25,38,"#c86a6a","#5a3a68",0],[23,46,"#5f8aa8","#e8dcc8",1],[28,34,
"#e0a868","#8a4a4c",0],[22,42,"#8a6aa8","#e4d4d0",2],[26,36,"#6a9a84","#a85a50",0],[24,47,"#d8867a","#f0e0d0",1],[27,38,"#7484b8","#4a3a6c",0]],r=a.reduce((l,h)=>l+h[0]+1,0);for(let l=-2-
Math.ceil(e/r);l<=2+Math.ceil(e/r);l++){let h=4+l*r;a.forEach(([d,b,u,M,w],p)=>{h+d+6>x&&h-6<O&&o(h,d,b+Qf(p),u,M,w,p+1),h+=d+1})}X(t,86,5,"#8a7f9c"),X(t,86,1,"#b4a8c0");for(let l=x-
I(x,12);l<O;l+=12)t.rect(l,87,1,4,"#665c80");X(t,91,2,"#c0b4c8"),X(t,92,1,"#574e74");for(let l=93;l<P;l++)for(let h=x;h<O;h++){let d=Math.floor((l-93)/4),b=I(h+d*4,8),u=(l-93)%4,M=m(
Math.floor((h+d*4)/8)*5+d*11);t.put(h,l,b===7||u===3?"#3c3660":u===0&&b>0&&b<6?"#8a80a8":k("#5f5684","#736a98",M))}let s=l=>{F(t,l,97,12),t.block(l-3,94,7,3,"#3a3c5c"),t.block(l,50,
1,44,"#4a4e74"),t.block(l-1,70,3,2,"#5a5f88"),t.part(h=>{h.rect(l-3,40,7,9,"#ffd874"),h.rect(l-1,41,3,7,"#fffbe0"),h.rect(l-4,38,9,2,"#4a4e74"),h.rect(l-2,36,5,2,"#4a4e74"),h.rect(
l-3,49,7,1,"#4a4e74")}),t.glow(l,45,26,26,"#ffc060",.5,9),t.glow(l,97,36,7,"#ffc060",.45)};s(148);for(let l=18;l>x;l-=130)l<0&&s(l);F(t,172,98,18),t.block(169,92,6,6,"#7a2f44"),t.part(
l=>{let[h,d,b,u]=T("#e0483f");for(let M=0;M<19;M++){let w=M<4?3+M:7;l.rect(172-w,73+M,w*2+1,1,d),l.rect(172-w,73+M,2,1,b),l.rect(172+w-1,73+M,2,1,h),M<2&&l.rect(172-w+1,73+M,w,1,u)}}),
t.rect(168,80,9,2,S),t.rect(168,82,9,1,"#ff9a86"),t.rect(169,85,7,4,"#fff4e0"),t.rect(170,86,5,1,"#a89cb8"),F(t,30,98,26),t.block(29,78,2,11,"#6a4648"),ot(t,30,68,9,"#3f8a70",6),t.
wood(22,88,17,9,"#a8705a",3);for(let[l,h]of[[25,66],[33,70],[30,62],[36,64],[27,72]])t.rect(l,h,1,1,"#ffe27a");let i=l=>t.part(h=>{for(let d=0;d<40;d++)h.put(l+Math.cos(d/40*6.283)*
6,90+Math.sin(d/40*6.283)*6,"#c4bcd4")});i(52),i(70);let n="#5ad0c0";return t.part(l=>{l.line([[52,90],[57,81],[67,81],[61,90],[52,90]],n),l.line([[57,81],[61,90]],n),l.line([[66,77],
[70,90]],n),l.rect(54,79,5,2,"#7a4a3a"),l.rect(63,76,5,1,"#e8e0f0")}),t}var Zf=(e,f,c,t,o,a,r=0)=>{let[s,i,n]=T(a);for(let l=0;l<o;l++)for(let h=0;h<t;h++){let d=Math.floor(l/4),b=I(f+h+d%2*4,8),u=m(Math.floor((f+h+d%2*4)/8)*3+d*7+r);e.put(f+h,c+l,l%4===
3||b===7?k(s,"#c8a894",.42):l%4===0?k(i,n,.75):u>.7?k(i,n,.42):u<.25?k(i,s,.4):i)}},g4="#aeb8ca",y4="#d8a868",se="#f4b730",Tf=()=>27+Math.round(v*.55),ne=(e,f,c,t,o,a)=>e.part(r=>{
let[s,i,,n]=T(se);for(let l=0;l<t;l++){let h=I(l,o*2)<o?I(l,o*2):o*2-I(l,o*2),d=(b,u)=>a?r.put(f+b,c+l,u):r.put(f+l,c+b,u);if(d(h,k(s,i,.5)),d(0,n),d(o,s),l%(o*2)===0)for(let b=1;b<
o;b++)d(b,i)}},"#5a4030"),a1=(e,f,c,t,o)=>{e.block(f,c,t,o,g4,"#3a4054")},k4=(e,f,c,t,o,a)=>{F(e,f+t/2,c,t+6),e.part(r=>{r.rect(f,c-4,t,1,"#e0b47c");for(let s=0;s<3;s++)r.rect(f+1+
s*(t-4)/2,c-3,3,2,"#a87a4c");r.rect(f,c-1,t,1,"#c89860")}),e.part(r=>Zf(r,f+1,c-5-o*4+1,t-2,o*4,"#cc5c3c",a));for(let r of[.28,.7])e.rect(f+t*r,c-4-o*4,1,o*4,"#f0ead8")},r1={x:160,
y:74,lean:.62},n1=(e,f)=>{let{x:c,y:t,lean:o}=r1,[a,r]=[Math.cos(o),Math.sin(o)];for(let s=-19;s<=19;s++)for(let i=-19;i<=19;i++){let n=-i*r*1-s*a,l=i*a-s*r,h=n<-4?11.6*Math.sqrt(Math.
max(0,1-((n+4)/9.5)**2)*.72+.28):n<3?11.6:11.6-(n-3)*.52;if(n<-12||n>14||Math.abs(l)>h)continue;let d=f(n,l/h);d&&e.put(c+i,t+s,d)}},x4=e=>{let{x:f,y:c}=r1,[t,o,a,r]=T("#f0842a"),s="\
#4c5a78";F(e,f+1,98,44),e.line([[f+3,c+4],[f+9,96]],S),e.part(h=>{for(let d=0;d<20;d++)h.rect(f+6+d*.42,c+4+d,3,1,T(s)[0])}),e.part(h=>n1(h,(d,b)=>d>12.4?"#fbb060":d>-3.4&&d<.6?Math.
abs(d+1.4)<1?"#54505e":I(Math.floor(b*9),2)?"#8a8894":"#34303e":b<-.72?a:b<-.38?r:b<.02?a:b<.55?o:t));let{lean:i}=r1,n=f-Math.sin(i)*14,l=c-Math.cos(i)*14;e.part(h=>{for(let d=-6;d<=
6;d++)for(let b=-7;b<=7;b++){let u=-b*Math.sin(i)-d*Math.cos(i),M=b*Math.cos(i)-d*Math.sin(i),w=(M/6.2)**2+(u/2.6)**2;w<=1&&h.put(n+b,l+d,w>.62?"#ffc888":u<-.4?"#b4aca6":"#3a3240")}}),
e.part(h=>{let[d,b,u]=T(s);for(let M=0;M<20;M++)h.rect(f-1-M*.55,c+2+M,3,1,b),h.rect(f-1-M*.55,c+2+M,1,1,u),h.rect(f+M*.36,c+2+M,3,1,d);h.rect(f-15,93,34,2,b),h.rect(f-15,93,34,1,u),
h.rect(f+15,95,3,3,d),h.ell(f+.5,c+1,3,3,b),h.ell(f+.5,c+1,1.2,1.2,"#d8dcea")}),e.block(f+12,c+9,9,8,"#3f8a78");for(let h of[11,13])e.rect(f+14,c+h,5,1,"#1f4a48");e.part(h=>{h.ell(
f-11,93,5,5,"#3a3444"),h.ell(f-11,93,3,3,"#c4ccd8"),h.ell(f-11,93,1,1,"#54586c")}),e.put(f-13,89,"#6a6478")};function le(e,{up:f,down:c}={}){let t=D(e,f,c),o=Tf();B(t,["#6cb8ec","#\
8ac8f0","#a8d8f4","#c8e6f4","#e8f0ea","#fbeccc"],74);let a=["#ffffff","#ffffff","#e6f0f8","#c8deee"];Z(t,a),W(t,[[72,40,4],[80,37,6],[89,39,5],[96,41,3]],a,43);for(let[d,b,u,M]of[[
3,"#b4d0e6","#c8deee",20],[8,"#98b8d6","#b8d2e8",12]])for(let w=x-I(x,15)-15,p=Math.floor(w/15);w<O;p++,w+=15){let g=Math.round(9+m(p+d)*M),y=12+Math.round(m(p*3+d)*5),j=Math.floor(
m(p*7+d)*3);if(t.rect(w,78-g,y,g,b),t.rect(w,78-g,1,g,u),j)for(let E=0;E<(j>1?5:2);E++)t.rect(w+E*(j>1?1.3:2),77-g-E,y-E*(j>1?2.6:4),1,b);for(let E=81-g;E<74;E+=4)for(let A=2;A<y-2;A+=
3)m(p*5+E+A)>.25&&t.rect(w+A,E,1,2,u)}let r=46-Math.max(0,Math.floor(-v/22))*13;for(let d=72;d>=r;d-=13){for(let b of[44,57,70])t.rect(b,d-10,3,12,"#a4aec2"),t.rect(b,d-10,1,12,"#c\
cd4e2");t.rect(42,d-13,33,3,"#b4bdce"),t.rect(42,d-13,33,1,"#dce2ec"),t.rect(42,d-11,33,1,"#8690a8");for(let b=46;b<74;b+=5)t.put(b,d-12,"#8f99b0");for(let b of[44,57,70])for(let u of[
7,3])t.rect(b+1,d-u,2,1,"#8690a8");for(let b of[50,53,63,66])t.rect(b,d-10,1,10,"#a8a0a4"),t.rect(b-1,d-10,3,1,"#c8c4c8");if(d>r)for(let b=47;b<70;b++)for(let u=0;u<4;u++)(b+u)%2&&
(b<57||b>59)&&t.put(b,d-4+u,"#d8b8a8")}for(let d of[44,46,57,59,70,72])t.rect(d,r-17,1,4,"#8a7468");let s=126;ne(t,s,o+5,84-o,6,!0),t.block(s-5,76,17,5,"#c4c0bc");for(let[d,b]of[[s-
44,0],[s+40,1]])t.line([[s+3+(b?1:-1),o-13],[d,o]],"#5a4030");t.part(d=>{let[b,u,M]=T(se);for(let w=0;w<14;w++){let p=.6+w*.2;d.rect(s+3-p,o-14+w,1.4,1,M),d.rect(s+3+p,o-14+w,1.4,1,
b),w%4===3&&d.rect(s+3-p,o-14+w,p*2+1,1,u)}},"#5a4030"),ne(t,s-62,o,118,4,!1),t.block(s+38,o+5,15,9,"#a8a4a8"),t.rect(s+45,o+6,1,7,"#6a6670"),t.block(s-10,o+5,10,10,"#f6efe0"),t.rect(
s-9,o+7,6,5,"#5aa8d4"),t.rect(s-9,o+7,2,2,"#c4ecff");for(let d=x-I(x,7)-7,b=Math.floor(d/7);d<O;b++,d+=7)t.wood(d,73+(m(b)>.8?1:0),6,15,k("#c49a68","#a87c50",m(b+5)));X(t,77,2,"#e0\
b880"),X(t,79,1,"#7a5638"),t.block(74,74,12,9,"#3f7ac8"),t.art(76,75,["..www...",".wwwww..","wwwwwww.","........",".wwwwww.","..wwww.."],{w:"#ffffff"});for(let d=x;d<O;d++){let b=Math.
round(86+N(d,14,16)*2);for(let u=b;u<P;u++){let M=(u-b)/17+(q(d,u)-.5)*.3,w=m(d*3.3+u*7);t.put(d,u,u===b?"#e8c08c":M<.3?"#cc9c68":M<.7?"#b98858":"#a0724a"),w>.975&&t.rect(d,u,2,1,w>
.987?"#e4be90":"#8a6042");for(let p of[91,100])u>=p&&u<p+3&&t.put(d,u,I(d+(u-p)*2,6)<3?"#8a6040":u===p?"#93683f":"#ab7c50")}}Yt(t,26,88,P-2,"#b09078",{seed:6});let i=46,n=Math.max(
x-9,-86),l="#cc5c3c",h=(d,b,u,M)=>{for(let w=0;w<u;w+=4)Zf(d,n,b+w,M(w)-n,4,l,(b+w)/4%2?3:0)};t.part(d=>{h(d,58,36,b=>b<8?22+b/4*4:b<24?30:i+4+(b>27?4:0)),h(d,34,24,b=>6+Math.floor(
b/4)*2.7-(b%8?0:4))});for(let d=2;d>n+6;d-=38)for(let b of[66,40])b<50&&d>0||(t.block(d-2,b-4,20,3,"#d8d0c4"),t.part(u=>u.rect(d,b,16,15,"#e8c890")),t.rect(d+2,b+2,12,13,"#8ac0e4"),
t.rect(d+2,b+2,12,5,"#b4dcf2"),t.rect(d+7,b+2,2,13,"#e8c890"),t.rect(d+2,b+2,12,1,"#5a4a4c"),t.block(d-2,b+15,20,2,"#c4bcb0"));t.block(n,94,i+14-n,4,"#bdb6b0"),t.wood(31,60,2,34,"#\
e8c890"),t.wood(47,60,2,34,"#e8c890"),t.wood(29,57,22,3,"#e8c890");for(let d=26;d>n-8;d-=34)a1(t,d,22,1,76),t.block(d-1,97,3,1,"#6a7084");a1(t,n-4,27,30-n+4,1),a1(t,n-4,34,30-n+4,1),
t.wood(n-5,54,34-n+5,2,y4);for(let d=26;d>n;d-=34)for(let b of[27,34,53])t.block(d-1,b-1,3,3,"#e8a13c");t.part(d=>{for(let b=40;b<97;b++)d.put(16,b,"#ffd45e"),d.put(22,b,"#c8922a"),
b%5===2&&d.rect(17,b,5,1,"#e8b040")}),t.part(d=>Zf(d,0,48,12,5,"#d86a44",1)),t.part(d=>{d.rect(26,47,7,6,"#5a88b8"),d.rect(26,47,1,6,"#8ab4dc"),d.rect(26,47,7,1,"#e8e4dc")}),F(t,134,
98,16),t.block(128,95,13,2,"#e8602c"),t.part(d=>{for(let b=0;b<15;b++)d.rect(134-b*.3,80+b,1+b*.6,1,b>3&&b<7||b>9&&b<13?"#ffffff":"#ff7a34")});for(let d=2;d<15;d++)t.put(134+d*.3,80+
d,"#c04a2a");if(x4(t),k4(t,186,99,26,4,4),e>24){t.block(252,62,46,32,"#e8c04a");for(let d=255;d<297;d+=4)t.rect(d,64,1,28,"#c49a34");t.block(249,59,52,4,"#f4f0e4"),t.block(258,68,14,
10,"#8ac0e4"),t.rect(259,69,12,3,"#c4e6f8"),t.block(280,68,11,26,"#7a5a44"),t.rect(288,81,1,2,"#ffd45e"),F(t,230,98,40),t.part(d=>{let[b,u,M,w]=T("#e8c078");for(let p=0;p<15;p++){let g=2+
p*1.2+N(p,4,4)*2;for(let y=-g;y<=g;y++)d.put(230+y,83+p,y/g+q(y&15,p)*.3<-.5?w:y/g<.05?M:y/g<.6?u:k(b,u,.5))}}),t.block(238,66,1,22,"#b07a48"),t.block(236,64,5,1,"#b07a48")}return t}var Wt=80,s1=60/2,_=194,Lf=(e,f)=>{let c=e.ox;e.ox=0,_=e.w,f(),e.ox=c};function he(e,{wall:f,skirt:c,floor:t,stone:o,tile:a=1}){let{oy:r}=e;for(let l=Math.ceil(-v/a);l>=0;l--)e.oy=
r-l*a,e.rect(0,0,_,Wt,f[0]),f[1](e,l);e.oy=r;let[s,i,n]=T(t);e.rect(0,Wt,_,P-Wt,i);for(let l=Wt;l<P;l++){let h=(l-Wt)/(104-Wt),d=1+h*.55;o&&[3,9,17].includes(l-Wt)&&e.rect(0,l,_,1,
s);for(let b=-Math.ceil(_/24);b<=_/24;b++){let u=_/2+(b+(o&&h>.4?.5:0))*(o?19:12)*d;e.put(u,l,s),e.put(u+1,l,n)}}for(let l=0;l<_/5.7;l++)e.rect(m(l+3)*_,Wt+3+m(l+50)*20,2+m(l+9)*5,
1,l%2?k(i,s,.45):k(i,n,.5));e.rect(0,Wt-5,_,5,T(c)[1]),e.rect(0,Wt-5,_,1,T(c)[2]),e.rect(0,Wt-1,_,1,T(c)[0]),e.rect(0,Wt,_,1,S)}var af=(e,f=.5)=>Lf(e,()=>e.shade((c,t)=>f*Math.max(
1-c/26,1-(_-1-c)/26,t<v+16?1-(t-v)/16:0)**1.4)),lf=(e,f)=>{Lf(e,()=>e.wood(-2,v-2,_+4,7,f))},z=(e,f,c,t)=>{e.rect(f,c,t,1,"#17131c80"),e.rect(f+1,c+1,t-2,1,"#17131c50")};function rf(e,f,c,t,o,a,r){
e.block(f,c,t,o,a);let s=new of(t-4,o-4);r(s),e.part(i=>i.rect(f+2,c+2,t-4,o-4,"#000000"),T(a)[0]),e.paste(s,f+2+e.ox,c+2+e.oy)}function Vt(e,f,c,t,o,a,r){rf(e,f,c,t,o,a,r);let[,s,
i]=T(a),n=f+(t>>1),l=c+Math.round(o*.45);e.rect(n-1,c+2,2,o-4,s),e.rect(f+2,l,t-4,2,s),e.rect(n-1,c+2,1,o-4,i),e.rect(f+2,l,t-4,1,i),e.block(f-2,c+o,t+4,3,a)}var de=(e,f,c,t,o="#ff\
d98a")=>{e.rect(f,v+5,1,c-v-5,S),e.part(a=>{let[r,s,i]=T(t);for(let n=0;n<7;n++){let l=2+n;a.rect(f-l,c+n,l*2+1,1,s),a.rect(f-l,c+n,2,1,i),a.rect(f+l-1,c+n,2,1,r)}}),e.rect(f-4,c+8,
9,1,"#fff6d8"),e.rect(f-2,c+9,5,1,"#fff6d8"),e.glow(f,c+12,46,52,o,.42)},Xt=(e,f,c,t,o,a=16,r=1)=>{z(e,f-7,c,14);let[s,i,n,l]=T(o);for(let h=0;h<7;h++){let d=(h-3)*3.4+(m(h+r)-.5)*
2,b=a*(.75+m(h+r*7)*.35)-Math.abs(h-3)*1.6;e.part(u=>{for(let M=0;M<=b;M++){let w=M/b,p=Math.sin(Math.min(1,w*1.1)*Math.PI)*2.6;for(let g=-p;g<=p;g++)u.put(f+d*w*w*1.5+g,c-9-M,g<-1?
n:g>1?s:i);u.put(f+d*w*w*1.5,c-9-M,h%2?n:l)}})}e.part(h=>{let[d,b,u]=T(t);for(let M=0;M<9;M++){let w=6-(M>2?Math.floor((M-1)/3):0);h.rect(f-w,c-9+M,w*2,1,M===3?d:b),h.rect(f-w,c-9+
M,2,1,u),h.rect(f+w-2,c-9+M,2,1,d)}})},ie=["#b8402f","#d79a35","#3d6fa3","#4f8a56","#7b4f92","#c96a3a","#d8c9a0","#2f7f86"],Ht=(e,f,c,t,o)=>{for(let a=0;a<t;){let r=ie[Math.floor(m(
o+a)*ie.length)],s=2+Math.round(m(o+a+4)*1.4),i=7+Math.round(m(o+a+9)*3);if(a+s>t)break;if(m(o+a+77)>.1){let[n,l,h,d]=T(r);e.rect(f+a,c-i,s,i,l),e.rect(f+a,c-i,1,i,h),e.rect(f+a+s-
1,c-i,1,i,n),e.rect(f+a,c-i+2,s,1,d)}a+=s}},hf=(e,f,c,t,o,a,r)=>{z(e,f-1,c+o+1,t+2),e.wood(f,c,t,o,a);let[s]=T(a),i=(o-3)/r.length;r.forEach((n,l)=>{let h=Math.round(c+3+l*i),d=Math.
round(c+3+(l+1)*i)-3;e.rect(f+3,h,t-6,d-h,k(s,S,.45)),e.rect(f+3,h,t-6,2,S),n(f+3,d,t-6)})},Of=(e,f,c,t,o)=>{e.rect(f+3,c+3,1,4,S),e.rect(f+t-4,c+3,1,4,S),e.wood(f,c,t,3,o)},l1=(e,f,c,t,o)=>{
let[a,r,s]=T(t);for(let i=0;i<13;i++){let n=c/2+i*.8,l=i<1||i>11;if(e.rect(f-n,88+i,n*2,1,l?a:r),!l)if(e.rect(f-n+2,88+i,2,1,o),e.rect(f+n-4,88+i,2,1,o),i===2||i===10)e.rect(f-n+2,
88+i,n*2-4,1,o);else for(let h=0;h<n*2-14;h+=8)e.rect(f-n+8+h+i%2*1,88+i,i===6?4:2,1,i===6?o:s);i%2&&(e.put(f-n-1,88+i,o),e.put(f+n,88+i,o))}},jf=(e,f)=>f.forEach((c,t)=>e.rect(0,Math.
floor(t*e.h/f.length),e.w,e.h,c)),Af=(e,f,c)=>{e.part(t=>t.ell(f,c,13,13,"#8a6a4c")),e.ell(f,c,11,11,S);for(let t=-10;t<=10;t++)for(let o=-10;o<=10;o++)o*o+t*t<=102&&e.put(f+o,c+t,
t<-3?"#1d2350":t<4?"#2d3270":"#4a4690");e.ell(f+4,c-4,4,4,"#fff0c4"),e.ell(f+2,c-5,3.4,3.4,"#1d2350");for(let[t,o]of[[-7,-5],[-4,4],[7,4],[-1,-8],[-7,2]])e.put(f+t,c+o,"#fff6d8");e.
rect(f-1,c-11,1,22,"#8a6a4c"),e.rect(f-11,c,22,1,"#8a6a4c")},df=(e,f,c)=>{e.block(f,26,16,56,"#3a4058");for(let t=0;t<8;t++){let o=29+t*6.4;e.rect(f+2,o,12,5,"#1c2032"),e.rect(f+2,
o,12,1,"#59617e");for(let a=0;a<3;a++)e.rect(f+3+a*2,o+2,1,2,"#3c445f");for(let a=0;a<2;a++){let r=["#5df08a","#5df08a","#5bc8ff","#ffc04d","#ff6a7a"][Math.floor(m(c+t*3+a)*5)];e.rect(
f+10+a*2,o+2,1,1,r)}}e.glow(f+11,54,18,34,"#5de0c0",.22)},k0=(e,f,c)=>{e.rect(f,v+5,1,c-v,S),e.part(t=>{t.ell(f,c+9,8,9,"#e8583c"),t.ell(f-2,c+7,5,6,"#ff8a5c");for(let o=0;o<5;o++)
t.rect(f-8,c+2+o*3.6,17,1,"#b83a2c");t.rect(f-3,c-1,7,2,"#33242a"),t.rect(f-3,c+18,7,2,"#33242a")}),e.glow(f,c+10,32,32,"#ff9a5a",.55)},cf=(e,f,c,t,o,a)=>{z(e,f-t/2,c,t),e.part(r=>{
let[s,i,n]=T(a);for(let l=0;l<o;l++){let h=t/2-2+Math.sin((l+.5)/o*Math.PI)*2,d=l===3||l===o-4;for(let b=-h;b<h;b++)r.put(f+b,c-o+l,d?b<-h*.4?"#b8bcc8":"#7a7e90":I(Math.round(b),5)===
0?s:b<-h*.4?n:b>h*.6?s:i)}r.ell(f-.5,c-o,t/2-2.5,1.6,T(a)[2])})},vf=(e,f,c,t)=>{e.part(o=>(o.ell(f,c,t,t,"#b88a3c"),o.ell(f-.6,c-.6,t-1,t-1,"#e0b65c"))),e.ell(f,c,t-3,t-3,S);for(let o=-t;o<=
t;o++)for(let a=-t;a<=t;a++)a*a+o*o<(t-4)**2&&e.put(f+a,c+o,o<-t/3?"#4fb0d0":o<t/4?"#3892bc":"#2873a0");for(let o=0;o<8;o++){let a=o/8*Math.PI*2;e.put(f+Math.cos(a)*(t-1.5),c+Math.
sin(a)*(t-1.5),"#6b4a18")}e.line([[f-t/2,c-t/3],[f-t/5,c-t/1.7]],"#d8f6ff"),e.rect(f+t/3,c-3,1,1,"#d8f6ff"),e.rect(f+t/3-1,c+2,1,1,"#d8f6ff"),e.glow(f,c,t*2.6,t*2.6,"#6fd8ff",.3)};var t0=67,j4=153,v4=108,be=(e,f,c)=>{e.ox+=f,c(),e.ox-=f},ge=(e,f)=>{let c=[];for(let o=0;;o++){let a=j4+o*v4,r=t0-a+56>-e.ox,s=t0+a-56<e.w-e.ox;if(!r&&!s)break;r&&c.push([t0-a,o%2]),
s&&c.push([t0+a,1-o%2])}let t=v<-34;t&&be(e,t0,()=>pe[f](e,!0));for(let[o,a]of c)be(e,o,()=>{A4[f][a](e),t&&pe[f](e,!1)})},f0=(e,f,c,t=S)=>e.rect(f,v+5,1,c-v-5,t),ye=(e,f,c,t=6)=>{
e.part(o=>(o.rect(f,c-t,3,t,"#f4e8cc"),o.rect(f+2,c-t,1,t,"#cdb890"))),e.rect(f+1,c-t-3,1,2,"#ffd45e"),e.glow(f+1,c-t-3,12,12,"#ffb84a",.6)},ue=(e,f,c,t,o)=>{e.wood(f-9,c-2,19,2,"#\
6b4228"),e.part(a=>{let[r,s,i]=T(t);for(let n=0;n<32;n++){let l=n>26?n-26:0;for(let h=-7;h<=7;h++)Math.abs(h)>=l&&a.put(f+h,c+n,h<-5?i:h>5?r:s)}}),e.rect(f-5,c+2,11,1,"#e8c05a"),e.
art(f-3,c+8,o,{y:"#ffd86a",d:"#d8983a"})},i1=(e,f,c,t,o="#c98a52")=>{f0(e,f,c-8,"#d8c9a0");for(let i=0;i<9;i++)for(let n of[-1,1])e.put(f+n*i*.7,c-8+i,"#d8c9a0");let[a,r,s]=T(t);e.
part(i=>{for(let n=-7;n<=7;n++)for(let l=0;l<5-Math.abs(n)/3;l++)i.put(f+n,c-1-l,(n+l)%3?r:s);for(let[n,l]of[[-8,13],[-5,7],[5,10],[8,16]])for(let h=0;h<l;h++)i.rect(f+n+(h%4<2?0:1),
c-1+h,2,1,h%3===0?s:h%3===1?r:a)}),e.part(i=>{let[n,l,h]=T(o);for(let d=0;d<7;d++){let b=6-Math.max(0,d-3);i.rect(f-b,c+d,b*2+1,1,d%3===2?n:l),i.rect(f-b,c+d,2,1,h)}})},x0=(e,f,c,t,o,a)=>{
z(e,f-1,c+o,t+2),e.wood(f+2,c+3,4,o-3,a),e.wood(f+t-6,c+3,4,o-3,a),e.wood(f,c,t,4,a)},j0=(e,f,c,t,o,a)=>{for(let r of[1,-1])e.part(s=>{let[i,n,l]=T(a);for(let h=0;h<o;h++){let d=9-
Math.round(3*Math.sin(h/o*Math.PI)),b=r>0?f:f+t-d;s.rect(b,c+h,d,1,n);for(let u=1;u<d;u+=3)s.put(b+u,c+h,l);s.put(b+d-1,c+h,i)}});e.wood(f-4,c-3,t+8,3,"#c99b5a")},Cf=e=>{jf(e,["#8f\
d2e6","#b4e4e2","#d6f0d8"]),e.ell(5,e.h-1,11,8,"#5fa85a"),e.ell(e.w-6,e.h,12,7,"#4b9150"),e.ell(e.w-9,7,4,1.5,"#ffffff"),e.ell(e.w-6,6,2,1.5,"#ffffff")},Me=e=>{jf(e,["#5a4a94","#a8\
608c","#e8886a","#fbc27c"]);for(let f=0;f*5<e.w;f++){let c=6+f*7%5*2;e.rect(f*5,e.h-c,5,c,"#3f3266");for(let t=1;t<c-1;t+=3)(f+t)%4&&e.rect(f*5+1+t%2*2,e.h-c+t,1,1,"#ffd98a")}},E4=(e,f,c)=>e.
part(t=>t.art(f,c,[".....ww......",".....bww.....","......bww.gg.","bwwwwwwwwwggk",".bwwwwwwwwggoo","...bbwwwww...",".....bww.....","....bww......"],{w:"#f4ecdc",b:"#b8a88e",g:"#3f\
8a68",k:"#1c2a28",o:"#f0a030"})),I4=(e,f,c)=>{e.rect(0,0,e.w,e.h,"#a9cbd0"),e.rect(0,e.h-2,e.w,2,"#7fae72");let t=e.w/2;e.poly([[t-5,e.h-7],[t,e.h-12],[t+5,e.h-7]],f),e.rect(t-4,e.
h-7,8,6,c),e.rect(t-1,e.h-4,2,3,"#5b4030")},v0=(e,f,c,t,o)=>{let a=t/2;e.part(r=>{r.ell(f+a-.5,c+a,a,a,"#8a8f98"),r.rect(f,c+a,t,o-a,"#8a8f98")}),e.part(r=>{r.ell(f+a-.5,c+a,a-3,a-
3,"#9fdaf0"),r.rect(f+3,c+a,t-6,o-a-3,"#c4ecf4")}),e.ell(f+a-4,c+a+4,5,2,"#ffffff"),e.ell(f+a-1,c+a+2,3,2,"#ffffff"),e.rect(f+a-1,c+2,2,o-4,"#6a7080"),e.rect(f+3,c+a+6,t-6,2,"#6a70\
80"),e.block(f-2,c+o,t+4,3,"#a4a8b0")},h1=(e,f)=>{for(let[c,t,o,a]of f)e.part(r=>{let[s,i,n]=T(o);r.ell(c,t-5,a,4,i),r.rect(c-a+1,t-7,1,4,n),r.rect(c+a-1,t-6,1,3,s),r.rect(c-2,t-11,
5,2,i),r.rect(c-2,t-11,5,1,n)})},me=(e,f,c,t,o)=>{z(e,f-1,c+1,o*8+2);for(let a=0;a<t;a++)for(let r=0;r<o-a%2;r++)e.block(f+r*8+a%2*4,c-4-a*5,7,4,["#c4633f","#b4553a","#d57a55"][(a*
2+r)%3])},we=["..yyy..",".yyd...","yyd....","yyd....","yyd....",".yyd...","..yyy.."],O4=["...y...","...y...","..yyy..","yyyyyyy","..yyy..",".yy.yy.",".y...y."],pe={cobble(e,f){let c=f?
-8:0,t=-14;f0(e,c,t-9,"#8a8494");for(let o=0;o<9;o++)for(let a of[-1,1])e.put(c+a*o*1.8,t-9+o,"#8a8494");e.wood(c-18,t,37,4,"#7a4a2e");for(let o of[-17,-6,4,15])ye(e,c+o,t,5);e.glow(
c,t-4,44,30,"#ffb84a",.3),ue(e,-47,-42,"#6a4a9a",we),ue(e,f?72:46,-42,"#3f6a8a",O4)},rollo(e,f){i1(e,-40,-16,"#5aa848"),i1(e,2,f?-34:-26,"#7cc45a","#8fb0c4"),i1(e,43,-14,"#4f9f6a",
"#d8a45a")},bruno(e,f){for(let c of f?[-39,-7,25]:[-46,-14,18])rf(e,c,-44,28,24,"#7d4c30",t=>{t.rect(0,0,24,20,"#fdf0d6");for(let o=6;o<24;o+=6)t.rect(o-1,0,1,20,"#b98a60");for(let o=6;o<
20;o+=7)t.rect(0,o,24,1,"#b98a60")});e.glow(0,-30,62,34,"#ffd9a0",.35)},gus(e,f){for(let[c,t]of[[-38,-20],[-20,-31],[-2,-42]])E4(e,c,t);e.part(c=>{for(let t=0;t<21;t++){let o=10-Math.
max(0,6-t,t-14);c.rect(38-o,-44+t,o*2+1,1,"#f4ecdc")}});for(let c=0;c<19;c++){let t=9-Math.max(0,5-c,c-13);e.rect(38-t,-43+c,t*2+1,1,"#d0453c")}e.art(31,-36,["ww.www.w.ww","w...w.w\
.www",".w..w.w.ww.","ww..w.w.w.."],{w:"#ffffff"}),f&&(e.block(-66,-40,22,8,"#3f7a9a"),e.rect(-63,-37,16,1,"#e8f4f8"),e.rect(-63,-35,11,1,"#e8f4f8"))},moby(e){vf(e,-34,-24,15),vf(e,
34,-24,15),e.part(f=>{for(let c=-17;c<=17;c++){let t=-42+Math.round((1-(c/17)**2)*5),o=t+20+Math.round((1-(c/17)**2)*6);for(let a=t;a<=o;a++)((c+a+100)%6===0||(c-a+102)%6===0||a===
t)&&f.put(c,a,"#d8c49a")}},"#1d3f6380");for(let[f,c]of[[-13,-39],[-4,-37],[5,-37],[14,-40]])e.part(t=>(t.ell(f,c,2,2,"#e0763c"),t.put(f-1,c-1,"#ffb884")));e.part(f=>f.art(-5,-26,["\
....o...",".o.ooo.o",".ooohooo","..ooooo.","..oo.oo."],{o:"#f0885c",h:"#ffc4a0"}))},brick(e,f){if(!f){v0(e,-14,-46,28,36);return}v0(e,4,-48,28,36),e.wood(-46,v+7,4,9,"#8a5a3a"),e.part(
c=>(c.ell(-44,v+19,4,4,"#8a93a0"),c.ell(-44,v+19,1.4,1.4,"#3a3f4a"))),e.rect(-48,v+19,1,-26-v,"#d8b878"),e.part(c=>{for(let t=0;t<10;t++)c.rect(-54+t*.3,-6+t,13-t*.6,1,t===3?"#5a64\
72":"#98a4b0");c.rect(-53,-5,2,8,"#d0d8e0"),c.rect(-53,-8,11,2,"#d8ccb4")})},nimbo(e){let f=(c,t)=>f0(e,c,t,"#8a80c4");for(let[c,t,o]of[[-44,-20,1],[6,-30,1.3],[48,-16,1]])f(c,t),e.
part(a=>{a.ell(c,t,6*o,4*o,"#e8ecff"),a.ell(c-6*o,t+2,4*o,3*o,"#e8ecff"),a.ell(c+6*o,t+2,5*o,3*o,"#e8ecff"),a.rect(c-9*o,t+3*o,19*o,2,"#b0b4e4"),a.ell(c-2,t-2,3*o,1.6,"#ffffff")},"\
#2c2858");f(-20,-36),e.part(c=>c.art(-24,-36,we,{y:"#fff0b4",d:"#e8c46a"}),"#2c2858"),e.glow(-21,-33,16,16,"#ffe8a0",.4);for(let[c,t]of[[-32,-42],[-7,-18],[26,-44],[31,-22]])f(c,t),
e.part(o=>o.art(c-2,t,["..y..",".yyy.","yyyyy",".yyy.",".y.y."],{y:"#ffe27a"}),"#2c2858")},noodle(e,f){let c=f?-30:-34;e.rect(-46,c-12,1,12,"#e8d0a8");for(let t of[-1,1])e.wood(t*44-
2,c-14,4,4,"#7a4a48"),e.line([[t*44,c-11],[t*30,c+1]],"#e8d0a8");e.part(t=>{for(let o=-30;o<=30;o++){let a=Math.cos(o/30*1.5)*11,r=["#e0705a","#fff0d8","#2f8f98","#fff0d8"][Math.floor(
(o+30)/4)%4];for(let s=0;s<6;s++)t.put(o,c+a-4+s,s===5?k(r,"#3a2038",.4):r)}}),e.part(t=>(t.ell(-9,c+4,8,3.4,"#8264cf"),t.ell(-10,c+3,6,1.6,"#a98ff0")));for(let t=0;t<7;t++){let o=-42+
t*14;f0(e,o,c+20+t%2*6,"#5a3444"),e.rect(o-1,c+20+t%2*6,3,3,["#ffd86a","#ff9ab8","#8fd8ff"][t%3]),e.glow(o,c+21+t%2*6,10,10,"#ffd890",.4)}},nook(e){let f=[[-46,"#d9785a","#f2e2be",
9],[-33,"#5f8fb0","#e8d0a8",12],[-19,"#6f9a5c","#f0dcc0",8],[-6,"#d0a040","#f4e6d8",11]];Of(e,-52,-14,58,"#8a5a38");for(let[c,t,o,a]of f)e.part(r=>{let[s,i,n]=T(t);r.rect(c+1,-14-a,
9,a,o);for(let l=0;l<6;l++)r.rect(c+5-l,-20-a+l,1+l*2,1,l===5?s:l<2?n:i);r.rect(c+4,-18,3,4,"#5b4030"),r.rect(c+2,-13-a,2,2,"#ffe08a"),r.rect(c+7,-13-a,2,2,"#ffe08a")});e.part(c=>{
for(let t=0;t<9;t++)c.rect(34-t,-46+t,1+t*2,1,t>6?"#5a3220":"#8a5232");c.rect(27,-37,15,15,"#a86a3e"),c.rect(27,-37,2,15,"#c88a58"),c.ell(34,-29,5,5,"#f8efd8"),c.rect(32,-41,5,4,"#\
3a2018")}),e.rect(34,-32,1,4,S),e.rect(34,-29,3,1,S);for(let[c,t]of[[30,11],[38,7]])e.rect(c,-21,1,t,"#6a5a48"),e.part(o=>o.rect(c-1,-21+t,3,6,"#7a5a34"))}},A4={cobble:[e=>{Af(e,6,
27),x0(e,16,60,32,23,"#6e4429"),e.part(f=>{for(let c=0;c<9;c++)f.rect(20+(c%3===2?1:0),60+c,24-(c%3===2?2:0),1,c===7?"#e8c05a":"#7a4a9a")}),e.block(27,56,10,3,"#c99b3e"),e.part(f=>{
f.ell(31.5,49,7,7,"#7a6ad0"),f.ell(30,47,4.5,4.5,"#a89af0"),f.rect(28,45,2,2,"#ffffff")}),e.glow(32,49,20,20,"#a08aff",.5),ye(e,42,60,8),cf(e,-36,86,22,24,"#7a4a30")},e=>{hf(e,-44,
18,34,61,"#6e4429",[(f,c,t)=>Ht(e,f+1,c,t-2,61),(f,c)=>h1(e,[[f+5,c,"#5f8a6a",4],[f+14,c,"#a85a6a",3],[f+23,c,"#6a7ab0",4]]),(f,c,t)=>Ht(e,f+1,c,t-8,87),(f,c,t)=>Ht(e,f+1,c,t-2,17)]),
Af(e,22,27),e.part(f=>{f.rect(6,36,2,34,"#a8713f");for(let c=0;c<14;c++)f.rect(4-c/4,70+c,6+c/2,1,c<2?"#d6453d":c%3?"#e0b45e":"#b8883c")}),cf(e,34,86,22,19,"#7a4a30")}],rollo:[e=>{
Vt(e,-8,14,32,30,"#e2d3ae",Cf),Xt(e,36,86,"#7a6ab0","#4f9f4a",30,11),e.oy+=5,x0(e,-14,64,40,15,"#96653f"),e.part(f=>f.rect(-9,48,30,16,"#b8dcd4")),e.rect(-9,59,30,5,"#7a5236"),e.rect(
-9,58,30,1,"#5aa848");for(let[f,c]of[[-5,6],[0,9],[6,5],[12,8],[17,5]])e.rect(f,58-c,1,c,"#2f7a42"),e.ell(f,58-c,2,2,"#63b552");e.rect(-7,50,1,6,"#ffffff"),e.rect(-9,48,30,1,"#e8ff\
f8"),e.oy-=5,Xt(e,-38,86,"#c4643c","#7fb84a",36,4)},e=>{Xt(e,-38,87,"#d8b26a","#4f9f4a",24,8),Vt(e,-20,14,32,30,"#e2d3ae",Cf),hf(e,22,34,28,47,"#7a5236",[(f,c,t)=>Ht(e,f+1,c,t-2,23),
(f,c)=>h1(e,[[f+5,c,"#e0a45a",4],[f+16,c,"#5fb0c4",4]]),(f,c,t)=>Ht(e,f+1,c,t-6,48)]),z(e,-20,86,32),e.part(f=>{f.ell(-4,78,16,9,"#e0763c"),f.ell(-7,73,10,5,"#ff9a5c"),f.ell(-9,72,
5,2,"#ffc08a"),f.rect(-19,84,31,2,"#b8542a")})}],bruno:[e=>{rf(e,-26,16,60,64,"#7d4c30",f=>{f.rect(0,0,56,60,"#fdf0d6");for(let c=7;c<56;c+=7)f.rect(c,0,1,44,"#b98a60");for(let c=8;c<
44;c+=9)f.rect(0,c,56,1,"#b98a60");f.rect(0,44,56,16,"#a8713f"),f.rect(0,44,56,1,"#7d4c30"),f.rect(27,0,3,60,"#7d4c30"),f.rect(23,28,2,6,"#5a3424"),f.rect(32,28,2,6,"#5a3424")}),e.
glow(4,36,44,38,"#ffd9a0",.3),Xt(e,44,88,"#5a6f86","#5a9a4c",22,5),Xt(e,-40,87,"#8a5736","#6fae58",30,2)},e=>{k0(e,40,12),z(e,-42,86,44),e.part(f=>{let[c,t,o]=T("#c08a50");for(let a=0;a<
26;a++)for(let r=0;r<42;r++)f.put(-41+r,60+a,r%7===0?c:r<7?o:r>35?c:t);f.rect(-41,66,42,2,"#e0b45e"),f.rect(-41,79,42,2,"#e0b45e"),f.rect(-39,60,38,2,"#8fd8e0")}),e.part(f=>f.art(-8,
52,["..yyy..","..yky..","o.yyy..",".yyyyyy",".yyyyy."],{y:"#ffd84a",k:"#33242a",o:"#f08a3c"})),e.wood(-30,14,20,2,"#5a3424"),e.part(f=>f.rect(-28,16,16,34,"#f8efd8")),e.wood(-30,50,
20,2,"#5a3424"),e.ell(-20,24,4,4,"#e0604a"),e.poly([[-27,44],[-21,33],[-14,44]],"#7a86a8"),hf(e,12,48,24,33,"#8a5736",[(f,c,t)=>e.part(o=>(o.rect(f+2,c-4,t-5,4,"#f4ead8"),o.rect(f+
2,c-8,t-5,4,"#7fb4d0"))),(f,c,t)=>e.part(o=>(o.rect(f+2,c-4,t-5,4,"#e08a7a"),o.rect(f+2,c-8,t-5,4,"#f4ead8")))])}],gus:[e=>{Vt(e,-12,14,34,32,"#f6eeda",Cf),j0(e,-17,12,44,38,"#e0a8\
4a"),z(e,24,87,26),e.part(f=>{f.rect(20,58,6,2,"#d0453c");for(let c=0;c<14;c++)for(let t=c/3;t<26-c/4;t++)(c%4===0||Math.round(t)%4===0||c===13)&&f.put(25+t,60+c,"#c8d0dc");f.rect(
28,78,21,2,"#8a93a4"),f.rect(28,73,2,6,"#8a93a4"),f.ell(31,84,2.4,2.4,"#3a3f4a"),f.ell(46,84,2.4,2.4,"#3a3f4a")});for(let[f,c]of[[30,"#e8a24a"],[36,"#6fae58"],[42,"#d8655a"]])e.part(
t=>t.ell(f,58,3.4,4,c));z(e,-42,86,20),e.part(f=>{f.ell(-33,50,8,5,"#e05a4a"),f.rect(-41,50,17,35,"#d0453c"),f.rect(-41,50,3,35,"#f08070"),f.rect(-27,50,3,35,"#9a2f2c"),f.rect(-42,
83,19,3,"#5a2024")}),e.rect(-38,55,11,2,"#33141a"),e.rect(-37,62,9,7,"#f4ecdc")},e=>{z(e,-42,86,24);for(let f=0;f<4;f++)e.part(c=>{if(c.rect(-40,72-f*7,18,3,f%2?"#f0ece0":"#5fae9a"),
c.rect(-40,60-f*7,3,14,f%2?"#f0ece0":"#5fae9a"),!f)for(let t of[-39,-25])c.rect(t,75,2,11,"#c8ccd8")});Vt(e,-8,14,34,32,"#f6eeda",Cf),j0(e,-13,12,44,38,"#d8655a"),z(e,-10,84,40),e.
wood(-8,58,36,25,"#b07a4a",8);for(let f of[62,70,78])e.block(6,f-1,8,2,"#e8c05a");for(let f of[-6,4,14])e.part(c=>c.art(f,51,["..yyy.","o.yky.","..yyy.","yyyyyy",".yyyyy",".yyyy."],
{y:"#ffd84a",k:"#33242a",o:"#f08a3c"}));e.part(f=>{f.rect(42,40,2,44,"#e8e0d0");for(let c=0;c<26;c++)f.rect(43-(3+Math.sin(c/26*3)*2),22+c,7+Math.sin(c/26*3)*4,1,(c>>2)%2?"#e8583c":
"#fff0dc");f.rect(36,84,14,3,"#7a8090")})}],moby:[e=>{vf(e,4,36,14),z(e,16,86,34),e.part(f=>{let c="#8a98a8";f.ell(33,42,5,5,c),f.rect(31,46,5,36,c),f.rect(24,51,19,4,c);for(let t=-15;t<=
15;t++)f.rect(33+t,82-t*t/14,2,5,c);for(let t of[-1,1])f.poly([[33+t*11,66],[33+t*19,66],[33+t*17,74]],c);f.rect(31,46,1,36,"#c4d0dc"),f.rect(24,51,19,1,"#c4d0dc")}),e.ell(33,42,2.4,
2.4,"#2f5f8c"),cf(e,-20,86,24,27,"#a06c42"),cf(e,-42,87,18,18,"#8a5a38"),e.part(f=>{for(let c=0;c<3;c++)for(let t=0;t<6.3;t+=.05)f.put(-30+Math.cos(t)*(6-c),34+Math.sin(t)*(10-c),c%
2?"#a88248":"#e0c080")}),e.block(-32,21,4,4,"#c99b3e")},e=>{vf(e,-6,36,14),e.part(f=>{for(let c=12;c<56;c++){let t=(c-12)/43,o=48+Math.sin(t*Math.PI)*17;f.rect(c,o,1,4+Math.sin(t*Math.
PI)*6,c%6<3?"#e8d8b4":"#d8655a"),c>20&&c<48&&f.rect(c,o-1,1,2,"#fff4dc")}});for(let f of[11,55])e.block(f-1,45,4,4,"#c99b3e");z(e,-43,86,30),e.wood(-42,71,28,15,"#a8713f",5),e.part(
f=>{for(let c=0;c<4;c++)f.art(-40+c*6,65+c%2,[".bbb.b","bwwwbb",".www.b"],{b:"#7aa8cc",w:"#dcecf4"})}),cf(e,0,87,18,16,"#8a5a38")}],brick:[e=>{v0(e,-12,11,28,36),me(e,20,86,6,4),z(
e,-34,87,44),e.part(f=>{for(let c=0;c<14;c++)f.rect(-22+c*.7,64+c,28-c*1.3,1,c<2?"#7fd0a4":"#4f9f78");f.rect(-42,72,24,2,"#a8713f"),f.rect(-20,77,2,9,"#5a6472"),f.ell(4,82,5,5,"#3a\
3f4a"),f.ell(4,82,2,2,"#c8ccd8")}),e.part(f=>(f.ell(-8,63,11,4,"#d8ccb4"),f.ell(-10,61,6,2,"#f4ecd8")))},e=>{me(e,-48,87,4,3),v0(e,-14,11,28,36),Of(e,22,34,28,"#8a5a3a"),h1(e,[[27,
34,"#7f9a90",4],[36,34,"#c4643c",3],[45,34,"#e0a45a",4]]),x0(e,-14,62,58,24,"#a8713f"),e.block(-6,54,14,5,"#6a7486"),e.block(-2,59,6,3,"#4a5262"),e.part(f=>{f.rect(20,58,18,3,"#d0d\
8e0"),f.rect(36,55,6,6,"#d0603c");for(let c=20;c<36;c+=2)f.put(c,61,"#98a4b0")}),e.part(f=>(f.rect(8,76,20,9,"#e8b84a"),f.rect(8,76,20,2,"#ffe08a"),f.rect(15,73,6,3,"#4a5262")))}],
nimbo:[e=>{z(e,12,82,36),df(e,14,12),df(e,31,25),Vt(e,-32,15,38,33,"#d8d4f0",Me),e.glow(-13,34,44,40,"#ffb088",.3),z(e,-36,86,40),e.block(-34,68,22,17,"#c89a68"),e.rect(-25,69,4,15,
"#e8c898"),e.block(-12,73,16,12,"#b88858"),e.rect(-6,74,3,10,"#e8c898"),e.block(-30,57,14,11,"#d8aa78"),e.rect(-25,58,3,9,"#f0d4a8"),Xt(e,-44,87,"#5a6ab0","#6fc4a0",24,6)},e=>{Vt(e,
-40,15,38,33,"#d8d4f0",Me),e.glow(-21,34,44,40,"#ffb088",.3),e.rect(-42,86,42,1,"#2c285880"),e.part(f=>{for(let[c,t,o]of[[-34,76,8],[-22,74,9],[-10,76,8]])f.ell(c,t,o,o*.7,"#e8ecff");
f.rect(-42,77,41,5,"#e8ecff"),f.rect(-40,80,37,2,"#b0b4e4"),f.ell(-24,70,5,2,"#ffffff")},"#2c2858"),e.part(f=>(f.rect(-39,65,13,6,"#ff9ab8"),f.rect(-38,65,11,2,"#ffc4d4"))),z(e,8,82,
36),df(e,10,33),df(e,27,52)}],noodle:[e=>{Af(e,-24,30),z(e,0,86,46),e.part(f=>(f.ell(22,46,24,24,"#6a3a48"),f.rect(-2,46,49,40,"#6a3a48"))),e.glow(22,50,30,34,"#ffb870",.5),e.block(
-1,72,47,14,"#8a5a40"),e.part(f=>(f.rect(2,65,41,8,"#fff0dc"),f.rect(2,71,41,2,"#d8bca4"))),e.part(f=>{for(let c=15;c<45;c++)for(let t=63+Math.round(Math.sin(c/5));t<75;t++)f.put(c,
t,(c+t)%9===0?"#1f6a74":(c-t+90)%9===0?"#5fc0c0":"#2f8f98")}),e.part(f=>(f.ell(9,63,7,4,"#ffd45e"),f.rect(4,60,8,1,"#fff0b0"))),f0(e,22,28),e.part(f=>f.ell(22,32,5,5,"#ffe0a0")),e.
glow(22,32,22,22,"#ffd890",.5),cf(e,-36,86,20,20,"#8a5a40")},e=>{hf(e,-46,24,34,58,"#8a5a40",[(f,c,t)=>Ht(e,f+1,c,t-12,31),(f,c,t)=>["#e0705a","#2f8f98","#e8b84a"].forEach((o,a)=>e.
block(f+3+a*9,c-6,8,6,o)),(f,c,t)=>Ht(e,f+1,c,t-2,77),(f,c,t)=>Ht(e,f+6,c,t-8,12)]),rf(e,0,18,38,30,"#d8a03c",f=>{f.rect(0,0,f.w,f.h,"#8f94c8"),f.ell(17,30,22,8,"#d8988a"),f.poly([
[8,14],[5,2],[14,9]],"#f0bf7c"),f.poly([[24,14],[28,2],[19,9]],"#f0bf7c"),f.ell(16.5,15,9,7,"#f0bf7c"),f.ell(16.5,18,6,3.6,"#fff4e0"),f.rect(11,14,3,1,S),f.rect(19,14,3,1,S),f.rect(
16,16,2,1,S);for(let c=0;c<f.h;c+=2)for(let t=22;t<f.w;t+=2)(t*7+c*13)%11<(t-20)/1.4&&f.rect(t,c,2,2,["#64b5f6","#ff7a7a","#ffd24a","#7fcf8d","#b39ddb","#5b5678"][(t*3+c*5)%6])}),z(
e,4,86,38);for(let[f,c,t]of[[15,86,"#c86a94"],[33,86,"#e8b84a"],[24,77,"#6f9a5c"]])e.part(o=>{let[a,r,s]=T(t);o.ell(f,c-5,11,5,r),o.rect(f-7,c-9,11,1,s),o.rect(f-7,c-1,14,1,a)});Xt(
e,46,86,"#c8784c","#5f8a5a",26,6)}],nook:[e=>{Vt(e,-14,14,34,32,"#a8804e",Cf),j0(e,-19,12,44,38,"#8a9ab0"),x0(e,-14,64,34,20,"#8a5a38"),e.part(f=>{f.ell(3,58,7,5,"#5f8fb0"),f.rect(
1,51,5,2,"#5f8fb0"),f.rect(10,55,4,2,"#5f8fb0"),f.rect(-1,56,2,3,"#b4dcec")});for(let f of[-10,13])e.part(c=>(c.rect(f,60,5,4,"#f4ecdc"),c.rect(f,60,1,4,"#ffffff")));Xt(e,38,86,"#5\
a7a86","#6f9a5c",34,7),hf(e,-50,30,24,53,"#7a4a2e",[(f,c,t)=>Ht(e,f+1,c,t-1,9),(f,c,t)=>Ht(e,f+1,c,t-1,27),(f,c,t)=>Ht(e,f+1,c,t-1,55),(f,c,t)=>Ht(e,f+1,c,t-1,83)])},e=>{Xt(e,-40,87,
"#a85a4a","#6f9a5c",26,9),Vt(e,-24,14,34,32,"#a8804e",Cf),j0(e,-29,12,44,38,"#8a9ab0"),rf(e,22,20,24,20,"#a8804e",f=>I4(f,"#8a6aa0","#f4e6d8")),z(e,14,85,38),e.wood(16,58,34,26,"#8\
f5a38",9);for(let f of[62,71,80])e.rect(30,f,6,1,"#e8c05a");e.block(22,47,20,11,"#c98a52"),e.ell(28,52,3,3,k("#c98a52",S,.6)),e.rect(34,50,6,2,"#ffe8a0"),e.rect(35,54,2,2,"#f4ecdc"),
e.rect(39,42,1,5,"#8a93a0"),z(e,-22,86,26),e.wood(-19,80,3,6,"#7a4a2e"),e.wood(-2,80,3,6,"#7a4a2e"),e.part(f=>(f.rect(-21,72,24,8,"#b8564a"),f.rect(-21,72,24,2,"#dc8070")))}]};var bf=(e,f,c)=>{Lf(e,()=>he(e,c)),H4[f](e),ge(e,f)};function S4(e){bf(e,"cobble",{tile:18,wall:["#4a3a4a",f=>{for(let c=0;c<9;c++)for(let t=-1;t<_/20;t++){let o=t*20+c%2*10,a=c*9,
r=k("#4f3f50","#5d4a5a",m(c*9+t));f.rect(o,a,19,8,r),f.rect(o,a,19,1,k(r,"#d8b0b0",.22)),f.rect(o,a+7,19,1,k(r,S,.3)),f.rect(o+19,a,1,9,"#33273a"),f.rect(o,a+8,20,1,"#33273a"),m(c*
5+t*3)>.7&&f.rect(o+4+m(t)*8,a+3,3,1,k(r,S,.25))}}],skirt:"#3c2f3e",floor:"#4b4450",stone:!0}),lf(e,"#5b3a2a"),Af(e,67,27),hf(e,5,18,34,59,"#6e4429",[(f,c,t)=>{Ht(e,f+1,c,t-12,11),
e.part(o=>o.ell(f+t-6,c-5,4,4,"#6fd0e8")),e.put(f+t-8,c-7,"#ffffff"),e.block(f+t-9,c-2,6,2,"#c99b3e")},(f,c,t)=>{for(let[o,a]of[[2,"#5fd06a"],[10,"#d85fc0"],[18,"#ffb23e"]])e.part(
r=>{r.rect(f+o+1,c-9,2,3,"#cfe6ee"),r.ell(f+o+1.5,c-4,3,3,a),r.rect(f+o,c-5,1,2,"#ffffff")}),e.rect(f+o+1,c-10,2,1,"#8a5a34")},(f,c,t)=>Ht(e,f+1,c,t-2,31),(f,c)=>{for(let t=0;t<4;t++)
e.part(o=>(o.rect(f+2+t*6,c-4,4,4,"#e8d6ac"),o.rect(f+2+t*6,c-4,1,4,"#fff6dc"),o.rect(f+3+t*6,c-3,2,2,"#b99a68")))}]),z(e,84,81,46),e.block(90,v+6,32,36-v,"#5d5564");for(let f=37;f>
v+7;f-=8)e.rect(91,f,30,1,"#3f3946"),e.rect(f%16===5?100:111,f-7,1,7,"#3f3946");e.block(86,48,40,32,"#6b6272");for(let f=0;f<4;f++)for(let c=0;c<5;c++)e.rect(86+c*9+f%2*4,49+f*8,1,
7,"#474050");for(let f=1;f<4;f++)e.rect(86,48+f*8,40,1,"#474050");e.part(f=>{f.ell(106,64,13,11,"#1a1014"),f.rect(93,64,27,16,"#1a1014")}),e.glow(106,78,22,22,"#ff6a20",.9),e.wood(
96,76,20,4,"#5a3420"),e.block(83,42,46,5,"#7c7284");for(let[f,c]of[[88,9],[93,6]])e.part(t=>(t.rect(f,42-c,3,c,"#f4e8cc"),t.rect(f+2,42-c,1,c,"#cdb890"))),e.rect(f+1,39-c,1,2,"#ffd\
45e"),e.glow(f+1,39-c,12,12,"#ffb84a",.6);e.part(f=>f.art(111,32,[".ww.","wwww","wkwk","wwww",".ww.","gggg","gggg"],{w:"#e9e2d2",k:"#3a2f3a",g:"#8a3428"})),e.part(f=>f.art(119,34,[
"..e..",".eee.","eedde",".eee.","ggggg"],{e:"#b48cff",d:"#e6d3ff",g:"#c99b3e"})),e.glow(106,82,60,34,"#ff8a3a",.5),af(e,.42)}function R4(e){bf(e,"rollo",{tile:30,wall:["#2f7258",c=>{
for(let t=0;t<6;t++)for(let o=0;o<_/16+1;o++){let a=o*16+t%2*8,r=t*15+4;for(let[s,i]of[[0,0],[1,-1],[2,-2],[3,-3],[1,0],[2,-1]])c.put(a+s,r+i,"#3f8a68"),c.put(a-s,r+i,"#3f8a68");c.
rect(a,r-1,1,5,"#276349")}}],skirt:"#7a5236",floor:"#a3703f"}),lf(e,"#7a5236"),Vt(e,49,14,32,30,"#e2d3ae",c=>{jf(c,["#8fd2e6","#b4e4e2","#d6f0d8"]),c.ell(7,24,9,8,"#5fa85a"),c.ell(
20,25,11,7,"#4b9150"),c.ell(5,8,3,1.5,"#ffffff")}),z(e,86,81,44),e.wood(88,62,4,19,"#8a5c38"),e.wood(124,62,4,19,"#8a5c38"),e.wood(108,62,16,13,"#96653f"),e.rect(108,68,16,1,"#5b3a\
24"),e.rect(115,65,3,1,"#ffd45e"),e.rect(115,71,3,1,"#ffd45e"),e.wood(84,58,48,4,"#b07a4a"),e.block(105,54,8,4,"#4b5160"),e.block(92,31,35,23,"#4b5160"),e.rect(94,33,31,18,"#16202b");
let f=(c,t,o,a,r)=>(e.rect(c,t,o,a,"#33424f"),e.rect(c,t,o,2,r));e.line([[103,38],[107,38],[108,43],[111,43]],"#ffd45e"),e.line([[103,46],[107,46],[108,44],[111,44]],"#7fd858"),e.line(
[[119,41],[121,41],[121,47]],"#ff8fc0"),f(96,35,7,6,"#7fd858"),f(96,43,7,6,"#5fc8e8"),f(111,39,8,8,"#d79aff"),f(118,47,6,3,"#ff8fc0"),e.glow(109,42,34,26,"#7ff0c0",.25),e.part(c=>(c.
rect(87,53,4,5,"#e85f5f"),c.rect(87,53,1,5,"#ff9a8a"),c.put(91,55,"#e85f5f"))),Xt(e,14,82,"#c4643c","#4f9f4a",34,3),Xt(e,31,84,"#d8b26a","#7fb84a",15,9),Of(e,5,30,26,"#8a5c38"),e.part(
c=>(c.rect(9,24,6,6,"#e8e0cc"),c.rect(9,24,1,6,"#ffffff"),c.rect(14,24,1,6,"#b8ab90")));for(let[c,t]of[[9,21],[11,19],[13,21],[12,22],[10,22]])e.part(o=>o.rect(c,t,2,2,"#63b552"));
e.part(c=>(c.ell(23,26,3.5,3.5,"#e0567a"),c.line([[20,25],[26,28]],"#ff9db4"),c.line([[21,28],[25,23]],"#ff9db4"))),Lf(e,()=>{e.part(c=>{for(let t=0;t<_;t++){let o=v+9+Math.round(1.5*
Math.sin(t/13));c.rect(t,o,1,4,"#6e4a30"),c.put(t,o,"#9a6d48"),c.put(t,o+3,"#4a3022")}});for(let c=0;c<_/12.5;c++){let t=4+c*12.5+m(c)*5,o=c%3===1?15+m(c+3)*10:5+m(c+8)*5;for(let a=0;a<
o;a++){let r=t+Math.sin(a/4+c)*1.4;e.put(r,v+13+a,"#2f6a35"),a%3===1&&e.part(s=>s.rect(r+(a%2?1:-3),v+13+a,2,2,a%2?"#7cc45a":"#5aa848"),"#1d4527")}}}),e.glow(64,26,60,60,"#f4ffc8",
.3),af(e,.38)}function P4(e){bf(e,"bruno",{tile:76,wall:["#c08a58",f=>{for(let c=0;c<_;c+=12){f.rect(c,0,11,Wt,k("#bd8756","#cc9a68",m(c))),f.rect(c,0,1,Wt,"#dcb07c"),f.rect(c+11,0,
1,Wt,"#8d5d38");for(let t=0;t<9;t++)f.rect(c+2+m(c+t)*6,m(c+t*3)*76,1,3+m(t+c)*6,"#a9764a")}}],skirt:"#8a5736",floor:"#b8875a"}),lf(e,"#7d4c30"),rf(e,44,15,56,38,"#7d4c30",f=>{jf(f,
["#f6b98a","#f8cfa0","#fbe3bd"]),f.ell(38,12,6,6,"#fff6dc"),f.poly([[4,34],[22,9],[27,9],[46,34]],"#7f7bb0"),f.poly([[17,16],[22,9],[27,9],[32,16],[29,14],[26,18],[23,14],[20,17]],
"#fdf6f0");for(let c=0;c<9;c++)f.ell(c*7,34,6,5+m(c)*4,c%2?"#5d8a62":"#4b7a58")});for(let f of[46,83]){e.rect(f,17,15,34,"#fdf0d6");for(let c=0;c<=3;c++)e.rect(f+c*5-(c===3?1:0),17,
1,34,"#9a6844");for(let c=0;c<=4;c++)e.rect(f,17+c*8.4,15,1,"#9a6844")}e.glow(72,34,52,44,"#ffd9a0",.4),e.rect(21,v+5,1,7-v,S),e.part(f=>{f.ell(21,21,8,9,"#e8583c"),f.ell(19,19,5,6,
"#ff8a5c");for(let c=0;c<5;c++)f.rect(13,14+c*3.6,17,1,"#b83a2c");f.rect(18,11,7,2,"#33242a"),f.rect(18,30,7,2,"#33242a")}),e.rect(21,33,1,4,"#ffd45e"),e.glow(21,22,32,32,"#ff9a5a",
.55),e.wood(6,46,30,2,"#6b3f28");for(let[f,c]of[[8,"#5f9fc4"],[18,"#f4ead8"],[27,"#e08a7a"]])e.part(t=>{let[o,a,r]=T(c);t.rect(f,46,7,17,a),t.rect(f,46,2,17,r),t.rect(f+6,46,1,17,o),
t.rect(f,58,7,2,r)});z(e,8,83,28),e.wood(9,69,26,14,"#a8713f",5);for(let f=0;f<5;f++)e.part(c=>(c.ell(12+f*5,67-f%2*2,3,3,"#f2b632"),c.put(11+f*5,65-f%2*2,"#fff0a8")));e.part(f=>f.
rect(19,72,6,6,"#f7e6c4")),e.ell(21.5,74.5,2,2,"#f2b632");for(let f=0;f<4;f++){let c=109+f*6,t=14+m(f)*14;e.part(o=>{o.rect(c,t,3,68-t,"#6fae58"),o.rect(c,t,1,68-t,"#a4d67a");for(let a=t+
6;a<66;a+=10)o.rect(c,a,3,1,"#3f7a42")});for(let o=0;o<4;o++){let a=t+4+o*9,r=o%2?1:-1;e.part(s=>s.poly([[c+1+r*2,a],[c+1+r*7,a+2],[c+1+r*8,a+5],[c+1+r*3,a+2]],o%2?"#8cc868":"#5a9a\
4c"),"#2a5230")}}z(e,106,83,27),e.block(107,68,25,15,"#5a6f86"),e.rect(107,72,25,1,"#8fa8bd"),e.ell(119,77,3,3,"#8fa8bd"),af(e,.4)}function N4(e){bf(e,"gus",{tile:14,wall:["#7fa9b8",
f=>{for(let c=0;c<_;c+=14)f.rect(c,0,7,Wt,"#8db7c4"),f.rect(c,0,1,Wt,"#a6cbd4");for(let c=0;c<6;c++)for(let t=0;t<_/14;t++)f.art(t*14+2,c*14+t%2*7+4,[".w.","www",".y."],{w:"#dceef0",
y:"#e8a24a"})}],skirt:"#f0e6d2",floor:"#8d6a4c"}),lf(e,"#e9dcc2"),Vt(e,50,14,34,32,"#f6eeda",f=>{jf(f,["#a8dcee","#c6ecf2","#e2f6ee"]),f.ell(8,26,10,8,"#7fbf6a"),f.ell(24,27,11,8,"\
#68ab5c");for(let c=0;c<6;c++)f.rect(2+c*5,20,2,9,"#e8dcc0"),f.rect(0,23,30,1,"#e8dcc0")});for(let[f,c]of[[46,1],[78,-1]])e.part(t=>{for(let o=0;o<38;o++){let a=10-Math.round(3*Math.
sin(o/38*Math.PI)),r=c>0?f:f+10-a;t.rect(r,12+o,a,1,"#d8655a");for(let s=1;s<a;s+=3)t.put(r+s,12+o,"#ef8a78");t.put(r+a-1,12+o,"#a8423f")}});e.wood(42,9,50,3,"#c99b5a"),e.part(f=>f.
rect(12,14,25,33,"#efdcae")),e.rect(12,14,25,1,"#fff2cc"),e.rect(36,14,1,33,"#c4a870"),e.art(13,17,["w.w.www.ww..www.www.ww.","w.w.w.w.w.w..w..w...w.w","w.w.www.w.w..w..ww..w.w","w\
ww.w.w.w.w..w..w...w.w","w.w.w.w.w.w..w..www.ww."],{w:"#7a4a30"}),e.rect(17,24,15,14,"#c9e0de"),e.part(f=>f.art(19,26,["..www......",".wwkw......","oowww......","..www......","..ww\
w...w..","..wwwwwwww.","..wwwwwwww.","...wwwwww..","....o.o...."],{w:"#ffffff",k:"#17131c",o:"#ff9d3c"}),"#5a7a80"),e.rect(16,41,17,1,"#7a4a30"),e.rect(18,43,13,1,"#a98a5c"),e.rect(
24,15,1,1,"#d6453d"),z(e,90,82,40),e.wood(120,38,3,44,"#a87b4c"),e.part(f=>{f.poly([[121,24],[131,34],[121,44],[111,34]],"#ffcc3a"),f.poly([[121,27],[128,34],[121,41],[114,34]],"#f\
fdc6a")}),e.part(f=>f.art(117,30,[".kk....","kkk....",".kk..k.",".kkkkk.","..kkk..","..k.k.."],{k:"#2b2233"}),"#ffdc6a"),e.part(f=>{for(let c=0;c<20;c++)f.rect(98-c*.3,60+c,3+c*.6,
1,c>5&&c<9||c>13&&c<17?"#ffffff":"#f0702c");f.rect(90,80,19,2,"#d85a1c")}),e.part(f=>{for(let c=0;c<9;c++)f.rect(113-Math.min(5,c*.8),66+c,2+Math.min(10,c*1.6),1,"#e8b83a");f.rect(
107,75,14,2,"#c08c22"),f.rect(110,68,1,6,"#fff0a8"),f.rect(113,64,2,2,"#c08c22"),f.rect(113,77,2,2,"#7a5214")}),e.part(f=>f.art(121,68,[".rr...",".rrr..","rrrrr.","fffff.","fkfkf.",
"wwwww.","wwwww.",".www..","bbbbb.","bbbbb.","bbbbb.","nn.nn.","nn.nn."],{r:"#d6453d",f:"#f4c4a0",k:"#17131c",w:"#ffffff",b:"#3f6fb0",n:"#6b4228"})),z(e,5,84,38),e.block(6,67,35,16,
"#9a5c3c"),e.rect(12,67,3,16,"#6a3c28"),e.rect(32,67,3,16,"#6a3c28"),e.rect(12,74,3,2,"#ffd45e"),e.rect(32,74,3,2,"#ffd45e"),e.part(f=>f.rect(19,71,8,6,"#e9d8b0")),e.rect(20,73,6,1,
"#d6453d"),e.part(f=>{f.ell(23,66,19,6,"#b8923f");for(let c=0;c<46;c++){let t=5+m(c)*34,o=66-m(c+40)*5.5*Math.sin(Math.min(33,t-4)/35*Math.PI);f.line([[t,o],[t+4+m(c+9)*3,o-2+m(c+2)*
4]],["#e2c069","#f2da92","#cfa550"][c%3])}}),e.block(6,67,35,3,"#b8714c"),e.glow(67,34,60,50,"#e8fbff",.32),af(e,.34)}function U4(e){bf(e,"moby",{tile:40,wall:["#2f5f8c",f=>{for(let c=0;c<
Wt;c+=20)for(let t=0;t<_;t+=45){f.rect(t,c,44,19,k("#2d5b88","#356a99",m(t+c))),f.rect(t,c,44,1,"#5a90ba"),f.rect(t,c,1,19,"#477ca8"),f.rect(t,c+19,45,1,"#1d3f63"),f.rect(t+44,c,1,
20,"#1d3f63");for(let[o,a]of[[3,3],[40,3],[3,15],[40,15]])f.rect(t+o,c+a,2,2,"#1f4469"),f.put(t+o,c+a,"#7fb0d2")}}],skirt:"#8a6a3c",floor:"#7a5a42"}),Lf(e,()=>{for(let[f,c]of[[3,"#\
b87a3a"],[10,"#4d7f8a"]]){let[t,o,a,r]=T(c);e.rect(0,v+f-1,_,1,S),e.rect(0,v+f,_,5,o),e.rect(0,v+f+1,_,1,r),e.rect(0,v+f,_,1,a),e.rect(0,v+f+4,_,1,t),e.rect(0,v+f+5,_,1,S);for(let s=20+
f*2;s<_;s+=48)e.block(s,v+f-1,4,7,c)}}),vf(e,38,34,14),vf(e,74,34,14),e.wood(107,54,6,28,"#6b4228"),e.part(f=>{for(let c=0;c<8;c++){let t=c/8*Math.PI*2+.2;for(let o=3;o<19;o++)f.put(
110+Math.cos(t)*o,42+Math.sin(t)*o,"#c08a4c"),f.put(111+Math.cos(t)*o,42+Math.sin(t)*o,"#94622f")}for(let c=0;c<6.3;c+=.04)for(let[t,o]of[[11,"#dba868"],[12,"#b07a40"],[13,"#855328"]])
f.put(110+Math.cos(c)*t,42+Math.sin(c)*t,o);f.ell(110.5,42,3,3,"#e8c05a")}),e.put(109,41,"#fff6c8"),z(e,4,84,36),e.wood(5,68,34,15,"#8a5230",6),e.part(f=>{f.rect(6,60,32,7,"#33201a"),
f.ell(22,60,17,7,"#9a6038"),f.rect(5,60,34,1,"#6b3d22"),f.ell(20,57,10,2,"#bd8050")}),e.rect(6,62,32,6,"#2a1a18");for(let f=0;f<15;f++){let c=8+f*2;e.part(t=>t.rect(c,65-m(f)*4,2,2,
f%4===2?"#7fe0d0":"#ffd45e"),"#8a5c14")}e.art(12,58,["..s",".ss","sss","ss."],{s:"#ff7f9a"});for(let f of[8,33])e.rect(f,68,3,15,"#c99b3e");e.block(19,68,6,6,"#e8c05a"),e.rect(21,70,
2,3,S),Of(e,51,62,32,"#6b4228"),e.part(f=>(f.rect(58,53,16,5,"#cfe8f0"),f.rect(60,51,10,2,"#cfe8f0"),f.rect(74,55,4,2,"#cfe8f0"),f.rect(78,55,2,2,"#a8713f"))),e.rect(61,56,10,1,"#8\
a5230"),e.rect(65,51,1,5,"#5b3a24"),e.poly([[66,52],[69,55],[66,55]],"#fffbe6"),e.art(53,56,[".o.","ooo","ooo","ooo","ooo"],{o:"#e07a5a"}),af(e,.42),e.glow(56,92,60,14,"#6fd8ff",.22)}
function T4(e){bf(e,"brick",{tile:78,wall:["#e2c69a",(f,c)=>{for(let o=0;o<_/2;o++)f.rect(m(o)*_,m(o+100)*Wt,3+m(o+7)*8,1,o%2?"#d6b684":"#eed6ae");let t=["#b4553a","#c4633f","#a84a\
34","#cf7450"];for(let o=c?14:Math.floor(v/6);o<14;o++)for(let a=-1;a<_/11;a++){let r=a*11+o%2*5,s=o*6,i=_/2-58-o*3.4+m(o)*7;if(r>i&&r<_/2+34+o*1.8+m(o+9)*5)continue;let n=t[Math.floor(
m(o*7+a*3)*4)];f.rect(r-1,s-1,12,7,"#8f7a68"),f.rect(r,s,10,5,n),f.rect(r,s,10,1,k(n,"#ffd9b0",.35)),f.rect(r,s+4,10,1,k(n,S,.3))}}],skirt:"#9a6a48",floor:"#a8896a",stone:!0}),lf(e,
"#8a5a3a"),e.part(f=>f.rect(46,15,36,25,"#2f63a0"));for(let f=1;f<6;f++)e.rect(46+f*6,15,1,25,"#3f74b2");for(let f=1;f<4;f++)e.rect(46,15+f*6,36,1,"#3f74b2");e.line([[51,36],[51,25],
[59,19],[67,25],[67,36],[51,36]],"#e6f2ff"),e.line([[57,36],[57,30],[61,30],[61,36]],"#e6f2ff"),e.line([[71,22],[78,22]],"#e6f2ff"),e.line([[71,26],[76,26]],"#a8cbee"),e.line([[71,
30],[78,30]],"#a8cbee");for(let[f,c]of[[47,16],[80,16]])e.rect(f,c,1,1,"#ff8a5a");z(e,86,82,44),e.part(f=>{f.ell(108,62,20,23,"#b85c3e"),f.rect(88,62,41,20,"#b85c3e")});for(let f=40;f<
82;f+=5)for(let c=86;c<130;c++)((c-108)/20)**2+(Math.min(0,f-62)/23)**2<.96&&(e.put(c,f,"#7c3828"),e.put(c,f+1,"#d88058"),(c+f/5%2*5)%10===0&&e.rect(c,f,1,5,"#7c3828"));e.block(103,
v+6,11,34-v,"#9a4a34");for(let f=36;f>v+7;f-=4)e.rect(104,f,9,1,"#7c3828"),e.rect(f%8?107:110,f-3,1,3,"#7c3828");e.part(f=>{f.ell(108,68,11,10,"#22100f"),f.rect(97,68,23,13,"#22100\
f")},"#6a6070"),e.glow(108,80,17,20,"#ff7a2a",1),e.block(94,80,29,3,"#6a6070"),e.glow(108,84,54,34,"#ffa050",.42),Of(e,48,56,32,"#8a5a3a");for(let[f,c,t]of[[53,"#c4643c",4],[63,"#e\
0a45a",3],[73,"#7f9a90",4]])e.part(o=>{let[a,r,s]=T(c);o.ell(f,51,t,4,r),o.rect(f-t+1,49,1,4,s),o.rect(f+t-1,50,1,3,a),o.rect(f-2,45,5,2,r),o.rect(f-2,45,5,1,s),o.rect(f-t+1,52,t*2-
1,1,s)});z(e,5,84,32);for(let f=0;f<5;f++)for(let c=0;c<4-(f>2?f-2:0);c++)e.block(6+c*8+f%2*3-(f%2?1:0),79-f*5,7,4,["#c4633f","#b4553a","#d57a55"][(f+c)%3]);e.part(f=>(f.poly([[28,
57],[36,60],[29,62]],"#b8c2cc"),f.rect(24,58,4,2,"#8a5a3a"))),de(e,64,5,"#4d6a72"),af(e,.36)}function L4(e){bf(e,"nimbo",{tile:28,wall:["#574f96",f=>{for(let c=0;c<_;c+=13)f.rect(c,
0,6,90,"#5c549d"),f.rect(c,0,1,90,"#4f478c");for(let c=0;c<6;c++)for(let t=0;t<_/26;t++){f.art(t*26+c%2*13+16,7+c*14,[".s.","sls",".s."],{s:"#7a70bc",l:"#b4aae4"});let o=t*26+c%2*13,
a=5+c*14;f.art(o,a,["...ww....",".wwwwww..","wwwwwwwww",".ddddddd."],{w:"#665ea8",d:"#4c4486"})}}],skirt:"#3f3a72",floor:"#6a5f8a",stone:!0}),lf(e,"#3f3a72"),Vt(e,48,15,38,33,"#d8d\
4f0",f=>{jf(f,["#5a4a94","#a8608c","#e8886a","#fbc27c"]),f.ell(22,21,6,6,"#fff0b8");for(let c=0;c<8;c++){let t=5+m(c+2)*9;f.rect(c*5,f.h-t,5,t,"#3f3266");for(let o=0;o<t-2;o+=3)m(c*
5+o)>.4&&f.rect(c*5+1+o%2*2,f.h-t+1+o,1,1,"#ffd98a")}f.ell(8,7,5,2,"#d69ab0"),f.ell(12,6,4,2,"#e8b0bc")}),e.glow(67,34,48,44,"#ffb088",.34),z(e,4,82,36),df(e,5,1),df(e,23,40);for(let[
f,c]of[[0,"#ff8fb0"],[3,"#5bc8ff"],[6,"#ffd45e"]])e.line([[12+f,26],[12+f,18-f/3],[30+f/2,15+f/2],[32-f/3,26]],c);z(e,90,81,40),e.wood(93,64,4,18,"#7a5f8a"),e.wood(124,64,4,18,"#7a\
5f8a"),e.wood(89,60,42,4,"#9a7cab"),e.block(96,34,30,26,"#d8cfb8"),e.block(99,37,24,17,"#8f866f"),e.rect(100,38,22,15,"#132a4a"),e.art(104,41,[".w....w.",".w....w.","........","w..\
....w",".wwwwww."],{w:"#9fe8ff"}),e.rect(118,56,4,2,"#6fe06a"),e.rect(99,56,9,2,"#a89d84");for(let f=0;f<15;f+=2)e.rect(100,38+f,22,1,"#ffffff14");e.glow(111,46,34,30,"#6fc0ff",.36),
z(e,46,83,12);for(let[f,c,t]of[[48,"#e8586a",-2],[51,"#5fc0a0",0],[55,"#f2b84a",2]])e.part(o=>{for(let a=0;a<17;a++)o.rect(f+t*(16-a)/8-(a<12?1:0),57+a,a<12?3:1,1,a%5?c:T(c)[2])}),
e.line([[f+t*2,56],[f+t*2,53],[f+t*2+2,53]],"#8a5a3a");e.part(f=>(f.rect(45,70,13,13,"#b8784a"),f.rect(45,70,2,13,"#dca06a"),f.rect(56,70,2,13,"#7a4a2c"),f.rect(45,73,13,1,"#7a4a2c"))),
af(e,.42)}function C4(e){bf(e,"nook",{tile:13,wall:["#c9c0aa",c=>{for(let t=4;t<_;t+=11)c.rect(t,0,1,52,"#b3a88f"),c.rect(t+1,0,1,52,"#ddd5c0");for(let t=0;t<4;t++)for(let o=0;o<_/
11;o++)c.art(o*11+7,t*13+6+o%2*6,[".r.","rrr","w.w","www"],{r:"#b0a084",w:"#d9d0ba"});c.rect(0,52,_,30,"#6d7f7a"),c.rect(0,52,_,2,"#93a69c"),c.rect(0,54,_,1,"#4b5b58");for(let t=2;t<
_;t+=22)c.rect(t,58,18,14,"#64756f"),c.rect(t,58,18,1,"#4b5b58"),c.rect(t,71,18,1,"#8b9d94")}],skirt:"#8b9d94",floor:"#9a7a5a"}),lf(e,"#6d5a48");let f=[[47,13,"#d9785a","#f2e2be"],
[63,13,"#5f8fb0","#e8d0a8"],[79,13,"#6f9a5c","#f0dcc0"],[55,30,"#8a6aa0","#dfe6d0"],[71,30,"#d0a040","#f4e6d8"]];for(let[c,t,o,a]of f)rf(e,c,t,14,14,"#a8804e",r=>{r.rect(0,0,10,10,
"#a9cbd0"),r.rect(0,8,10,2,"#7fae72"),r.poly([[1,4],[5,1],[8,4]],o),r.rect(2,4,6,5,a),r.rect(4,6,2,3,"#5b4030")});z(e,9,82,20),e.wood(12,24,14,58,"#7a4a2e"),e.wood(9,20,20,5,"#8f5a\
38"),e.wood(9,76,20,6,"#8f5a38"),e.part(c=>c.ell(18.5,33,5.5,5.5,"#f8efd8")),e.line([[18,33],[18,30]],S),e.line([[18,33],[21,34]],S),e.rect(15,43,8,28,"#2a1a18"),e.rect(15,43,1,28,
"#6a5148"),z(e,32,84,28),e.part(c=>{let[t,o,a]=T("#b85a4a");c.rect(36,56,20,24,o),c.ell(46,57,10,5,o),c.rect(37,54,3,18,a),c.rect(53,57,3,22,t)}),e.part(c=>(c.rect(32,68,6,14,"#c86\
a56"),c.rect(32,68,6,2,"#e08a70"),c.rect(54,68,6,14,"#a84f42"),c.rect(54,68,6,2,"#d07a64"))),e.part(c=>(c.rect(38,71,16,5,"#d67a64"),c.rect(38,71,16,1,"#f0a088"),c.rect(38,76,16,6,
"#94443a"))),e.part(c=>c.art(42,63,["yyyyyyy","yowowoy","ywowowy","yowowoy","yyyyyyy"],{y:"#e8c05a",o:"#c9902f",w:"#fff0c0"})),z(e,88,82,28),e.wood(90,66,3,16,"#8a5c38"),e.wood(110,
66,3,16,"#8a5c38"),e.wood(87,62,29,4,"#a87148"),e.block(90,41,23,21,"#53565e"),e.rect(92,43,19,14,"#0d1a14");for(let[c,t,o]of[[45,9,"#6fe08a"],[47,13,"#4aa868"],[49,6,"#6fe08a"],[51,
11,"#4aa868"],[53,4,"#6fe08a"]])e.rect(94,c,t,1,o);e.rect(99,53,2,1,"#d8ffe0"),e.rect(108,59,2,1,"#6fe08a"),e.glow(101,50,28,24,"#6fe08a",.32),e.rect(125,38,2,42,"#3a3038"),e.rect(
125,38,1,42,"#7a6a68"),e.block(120,80,12,3,"#4a3f46"),e.part(c=>{for(let t=0;t<12;t++){let o=4+t*.45;c.rect(126-o,26+t,o*2,1,"#f6dca0"),c.rect(126-o,26+t,2,1,"#fff6d8"),c.rect(126+
o-2,26+t,2,1,"#cfa765")}}),e.glow(126,40,46,46,"#ffd68a",.55),l1(e,72,56,"#5a7a86","#e8d6a8"),af(e,.36)}var D4=(e,f,c,t,o,a)=>e.part(r=>{let[s,i,n]=T(a);r.ell(f,c-o/2,t/2,o/2,i),r.
rect(f-t*.34,c-o*.62,t*.68,o*.4,i),r.rect(f-t*.3,c-o+1,t*.5,1,n),r.rect(f-t*.26,c-1,t*.6,1,s),r.put(f,c-o/2,s);for(let l of[-1,1])r.rect(f+l*(t/2)-(l>0?0:1),c-o/2-1,1,2,"#ffd86a")}),
d1=[["#ff8fb0",[[57,19],[61,19],[63,27],[67,27]]],["#ffd45e",[[57,34],[61,34],[63,30],[67,30]]],["#6cc4f4",[[82,28],[86,28],[87,21],[91,21]]]];function W4(e){bf(e,"noodle",{tile:20,
wall:["#c98f74",(f,c)=>{for(let t=0;t<4;t++)for(let o=0;o<_;o++){let a=t*20+9+Math.round(Math.sin(o/17+t*2)*2+Math.sin(o/7)*.8);f.rect(o,a,1,3,"#d8a184"),f.put(o,a+3,"#a9715f")}for(let t=0;t<
_*.7;t++)f.rect(m(t*3+2)*_,m(t*7+4)*Wt,1+m(t)*3,1,t%3?"#b87f69":"#e4b496");if(!c){f.rect(0,64,_,16,"#a56c60");for(let t=0;t<_;t++)f.rect(t,62+Math.round(Math.sin(t/11)*1.5),1,3,"#b\
67a68")}}],skirt:"#8c564e",floor:"#b57a62"}),lf(e,"#7a4a48");for(let f=-30;f<164;f++)e.put(f,11+Math.round(Math.abs(Math.sin((f+30)/14))*5),"#4a2c3c");for(let f=0;f<14;f++){let c=-23+
f*14,t=12+Math.round(Math.abs(Math.sin((c+30)/14))*5);e.rect(c-1,t,2,3,["#ffd86a","#ff9ab8","#8fd8ff","#b8f0a0"][f%4]),e.glow(c,t+2,9,9,"#ffd890",.4)}Af(e,25,31),e.wood(42,9,74,38,
"#8a5a40"),e.rect(44,11,70,34,"#343045");for(let f=13;f<45;f+=4)for(let c=46;c<114;c+=4)e.put(c,f,"#454059");for(let[f,c,t,o,a]of[[46,14,11,9,"#b85a8a"],[46,29,11,9,"#c8963c"],[68,
23,14,12,"#5a6ac0"],[92,15,18,19,"#4a9a78"]])if(e.part(r=>(r.rect(f,c,t,o,"#5c5872"),r.rect(f,c,t,3,a)),"#1c1828"),t<18)for(let r=c+5;r<c+o-1;r+=2)e.rect(f+2,r,t-5,1,"#827e9c");e.rect(
94,20,14,12,"#2a3a6a"),e.art(95,23,["..f....f....",".fpf..fpf...",".ffffffff...",".ffffffffff.",".fkkffkkffff",".wwwwwwfffff","..wwwwffffff"],{f:"#f0bf7c",p:"#f0a090",k:S,w:"#fff4e\
0"});for(let[f,c]of d1){e.line(c.map(([t,o])=>[t,o+1]),"#1c1828"),e.line(c,f);for(let[t,o]of[c[0],c[3]])e.rect(t-1,o-1,2,2,f)}e.block(66,38,18,5,"#e0705a"),e.rect(70,40,10,1,"#fff0\
d8"),z(e,28,86,78);for(let[f,c,t,o,a]of[[41,76,24,14,"#2f8f98"],[62,71,26,15,"#e0705a"],[84,74,26,15,"#6f9a5c"],[52,81,24,13,"#e8b84a"],[94,82,22,13,"#c86a94"],[36,86,20,11,"#8a6ad\
0"]])D4(e,f,c,t,o,a);e.part(f=>{let c=["#8264cf","#64b5f6","#8264cf","#ff7a7a","#ffd24a"];for(let t=44;t<99;t++){let o=(t-44)/55,a=77-Math.sin(o*Math.PI)*6+Math.sin(t/5)*.8;for(let r=Math.
round(a);r<87+Math.round(Math.sin(t/4)*.8);r++){let s=Math.floor((t-44)/11),i=Math.max(0,Math.floor((r-a)/7)),n=c[(s*2+i*3)%5];f.put(t,r,(t-44)%11===0||Math.floor(r-a)%7===6?k(n,"#\
2a1c58",.4):r<a+1?k(n,"#ffffff",.45):n)}}}),z(e,108,84,26),e.block(110,66,22,18,"#8a5a40"),e.rect(112,74,18,1,"#5c3a34"),e.block(111,47,20,16,"#e4d8c8"),e.rect(113,49,16,11,"#1c183\
0"),e.block(118,63,6,3,"#c4b4a4"),e.glow(121,55,26,22,"#a8c8ff",.35),e.part(f=>(f.rect(114,41,14,2,"#e0483c"),f.rect(115,43,12,2,"#e0483c"),f.rect(117,45,8,1,"#a82c34"))),e.rect(115,
42,12,1,"#fff0d8"),e.part(f=>(f.rect(115,39,12,2,"#ffdf9a"),f.line([[125,39],[130,33]],"#a8703c")));for(let f=116;f<126;f+=2)e.put(f,39,"#e8b45e");e.block(3,52,18,11,"#3c3a48"),e.rect(
5,54,14,7,"#1c1018"),e.art(8,55,[".r.rrr","rr...r",".r.rrr",".r.r..","rrrrrr"],{r:"#ff5a4a"}),e.glow(12,58,16,12,"#ff6a5a",.3),e.wood(-1,63,26,3,"#8a5a40"),l1(e,68,62,"#4a4690","#f\
fd890"),af(e,.4)}var H4={cobble(e){z(e,-27,88,26),e.part(f=>{for(let c of[-22,-7])f.rect(c,84,2,5,"#2b2834");for(let c=0;c<15;c++){let t=11.5*Math.sqrt(1-((c-6)/10)**2);for(let o=-t;o<=
t;o++)f.put(-14+o,71+c,o<-t*.5?"#6a6678":o<t*.3?"#494554":"#33303e")}f.rect(-26,69,25,2,"#6a6678"),f.ell(-14,69,10,2,"#5fe06a"),f.rect(-20,68,6,1,"#c8ffb0")}),e.glow(-14,66,22,18,"\
#6aff7a",.45),e.part(f=>{for(let[c,t,o]of[[142,58,-1],[147,54,0],[152,59,1]])for(let a=0;a<16;a++)f.rect(c-o*a/8,t+a,4,1,a<1?"#c4a870":a===7?"#d6453d":"#f0e2bc")}),cf(e,149,86,22,19,
"#7a4a30")},rollo(e){Xt(e,149,86,"#5f9fc4","#3f9a5a",38,6),rf(e,139,20,18,22,"#8a5c38",f=>{f.rect(0,0,14,18,"#f4e8c8"),f.rect(7,8,1,10,"#4f9f4a"),f.rect(4,12,3,2,"#7fc45a");for(let[
c,t]of[[7,3],[4,6],[10,6],[7,9]])f.ell(c,t,2,2,"#e86ab0");f.ell(7,6,1.4,1.4,"#ffd45e")}),z(e,-22,85,14),e.part(f=>{f.rect(-16,40,3,26,"#6b4228"),f.rect(-17,36,5,5,"#4a2c1c"),f.ell(
-15,66,5,5,"#d8883c"),f.ell(-15,76,7,8,"#d8883c"),f.ell(-17,74,3,6,"#f0b05c"),f.ell(-15,71,2,2,"#33241c"),f.rect(-17,79,5,1,"#6b4228"),f.rect(-15,40,1,39,"#fff0cf")})},bruno(e){Xt(
e,-14,88,"#5a6f86","#5a9a4c",26,3),k0(e,148,12),z(e,139,86,20),e.wood(139,74,20,3,"#8a5736"),e.wood(141,77,3,9,"#8a5736"),e.wood(154,77,3,9,"#8a5736"),e.part(f=>{f.rect(143,70,12,4,
"#f4ead8"),f.rect(143,66,12,4,"#7fb4d0"),f.rect(143,66,12,1,"#b4dcec"),f.rect(143,70,12,1,"#ffffff")})},gus(e){z(e,-23,86,18),e.block(-20,83,12,3,"#4a4e5c"),e.block(-15,52,2,31,"#6\
a7080"),e.block(-20,24,12,29,"#3c4250");for(let[f,c,t]of[[29,"#ff5a4a",0],[38,"#ffc93c",0],[47,"#5fe07a",1]])e.ell(-14.5,f,3.4,3.4,t?c:k(c,"#20242e",.62)),t&&e.rect(-16,f-2,2,1,"#e\
0ffd8");e.glow(-14,47,16,16,"#5fe07a",.4),z(e,142,86,14),e.part(f=>{f.rect(148,68,1,18,"#c8743c"),f.rect(152,68,1,18,"#c8743c"),f.ell(151,62,8,6,"#f07aa8"),f.ell(153,60,5,3,"#ffa8c\
8"),f.line([[144,61],[142,54],[146,48],[144,42]],"#f07aa8"),f.line([[145,61],[143,54],[147,48],[145,42]],"#ffa8c8"),f.rect(141,40,5,4,"#f07aa8"),f.rect(138,42,3,2,"#fff0e0"),f.rect(
137,43,2,3,"#33242a")}),e.put(143,41,S)},moby(e){cf(e,-15,86,22,27,"#a06c42"),e.part(f=>{for(let c=0;c<3;c++)f.art(-22+c*5,52+c%2*2,[".b.","bwb","bwb","bwb",".b.","b.b"],{b:"#8ab4d\
0",w:"#dcecf4"})}),e.part(f=>f.rect(136,24,24,22,"#ecd8a4")),e.rect(136,24,24,1,"#fff2cc"),e.ell(143,32,4,3,"#a8b870"),e.ell(153,39,4,3,"#a8b870");for(let f=0;f<6;f++)e.put(144+f*1.6,
34+f*.8+f%2,"#8a5a34");e.rect(152,38,1,3,"#d6453d"),e.rect(151,39,3,1,"#d6453d"),cf(e,149,86,18,15,"#8a5a38"),e.block(145,58,9,11,"#c99b3e"),e.rect(147,60,5,7,"#fff0a8"),e.rect(149,
55,1,3,S),e.glow(149,63,26,24,"#ffc860",.55)},brick(e){z(e,135,87,28);for(let[f,c,t]of[[136,77,25],[138,68,21]])e.part(o=>{o.rect(f,c,t,9,"#d8ccb4"),o.rect(f+1,c,t-2,2,"#f4ecd8"),o.
rect(f,c+7,t,2,"#a89c88"),o.rect(f+t/2-3,c+3,6,3,"#d0603c")});z(e,-26,86,24),e.part(f=>{for(let c of[-24,-13])f.rect(c,26,2,60,"#d8a464");for(let c=32;c<84;c+=9)f.rect(-22,c,9,2,"#\
b87c44")}),e.part(f=>{f.rect(-4,38,2,34,"#a8713f"),f.rect(-6,35,6,3,"#6b4228"),f.rect(-7,71,8,10,"#a4b0bc"),f.rect(-6,81,6,3,"#a4b0bc"),f.rect(-7,71,2,10,"#e0e8f0")})},nimbo(e){z(e,
-25,82,36),df(e,-13,71),z(e,137,85,24),e.block(140,70,18,14,"#4a5070"),e.rect(142,74,14,1,"#2c3048"),e.rect(142,78,14,1,"#2c3048"),e.rect(144,81,2,1,"#5df08a"),e.part(f=>{f.rect(142,
50,14,19,"#8f9ad8"),f.rect(142,50,2,19,"#d8e0ff"),f.rect(141,47,16,3,"#d8cfb8")}),e.ell(150,59,4,3,"#ffffff"),e.ell(147,60,2.4,2,"#ffffff"),e.rect(146,62,8,1,"#c8d0f4"),e.rect(150,
64,1,2,"#ffe27a"),e.rect(149,65,1,2,"#ffe27a"),e.glow(149,60,20,20,"#b8c8ff",.4)},noodle(e){z(e,-27,86,25),e.part(f=>{let[c,t,o]=T("#d8a03c");for(let a=0;a<46;a++)f.rect(-25,39+a,3,
1,a%9===4?o:t);for(let a=0;a<20;a++)f.rect(-24+a,38+Math.round(Math.sin(a/4.2)*3.4),1,4,a%3?t:c);for(let a=0;a<40;a++)f.rect(-5-a*.42,42+a,4,1,a%2?t:c);f.rect(-27,83,15,3,c),f.ell(
-24,37,3,3,o)});for(let f=0;f<7;f++)e.rect(-20+f*2,43+Math.round(Math.sin((f*2+4)/4.2)*3.4),1,34-f*5,"#fff4d8");z(e,138,86,24),e.wood(139,34,22,52,"#8a5a40");for(let f=0;f<4;f++){let c=37+
f*12;e.rect(141,c,18,9,"#4a2c34"),e.rect(141,c+9,18,1,"#b8805a");for(let t=0;t<2;t++){let o=["#ff8fb0","#6cc4f4","#ffd45e","#8fd08a","#b89aff","#ff9a5a","#6cc4f4","#ff8fb0"][f*2+t],
a=145.5+t*9;e.part(r=>(r.ell(a,c+5,3.6,3.4,o),r.ell(a,c+5,1.4,1.4,"#4a2c34"))),e.rect(a-2,c+2,3,1,k(o,"#ffffff",.5))}}},nook(e){z(e,-21,85,14),e.part(f=>{f.rect(-15,32,2,53,"#7a4a2\
e"),f.rect(-20,83,12,2,"#7a4a2e"),f.rect(-21,36,14,2,"#7a4a2e"),f.rect(-22,33,2,4,"#7a4a2e"),f.rect(-8,33,2,4,"#7a4a2e")}),e.part(f=>{for(let c=0;c<27;c++)f.rect(-24-c*.12,39+c,8+c*
.2,1,c%9===8?"#c8942c":"#e8b84a");f.rect(-23,39,2,26,"#ffd87c")}),e.part(f=>{f.ell(-8,33,5,3,"#5a7a86"),f.rect(-14,34,13,2,"#486470")}),hf(e,139,30,22,53,"#7a4a2e",[(f,c,t)=>Ht(e,f+
1,c,t-1,5),(f,c,t)=>Ht(e,f+1,c,t-1,19),(f,c,t)=>Ht(e,f+1,c,t-1,43),(f,c,t)=>Ht(e,f+1,c,t-1,71)])}},B4={cobble:S4,rollo:R4,bruno:P4,gus:N4,moby:U4,brick:T4,nimbo:L4,nook:C4,noodle:W4},
b1=Object.fromEntries(Object.entries(B4).map(([e,f])=>[e,(c,{up:t,down:o}={})=>{let a=D(c,t,o);return a.ox+=s1,f(a),a.ox-=s1,a}]));var u1={};Ff(u1,{aurora:()=>e0,beach:()=>z4,cabin:()=>G4,city:()=>F4,desert:()=>K4,moon:()=>_4,woods:()=>q4});function F4(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#12123a","#1a1a4c","#28245f","#3d2f74","#5b3a84","#83488c","#b45c8e","#e07c88"],84),Q(t,40,36,["#ffffff","#a8a4e6","#6a66b0"],12);
let o=22+Math.round(v*.6);t.ell(120,o,14,14,"#c89adf28"),t.ell(120,o,8.3,8.3,"#fff0c0"),H(t,119,o-1,6,"#fffbe2"),t.rect(121,o+2,2,2,"#ecd49a"),t.rect(116,o-3,2,1,"#ecd49a");let a=(l,h,d,b,u,M,w,p)=>{
let g=-4,y=0;for(;g>x;)g-=Math.round(u*(.7+m(--y*3+l)*.8));for(;g<O;){let j=Math.round(u*(.7+m(y*3+l)*.8)),E=Math.round(d+m(y*5+l)*(b-d)),A=h-E;t.rect(g,A,j,E,M),t.rect(g,A,j,1,k(M,
"#ff9ab0",.3)),t.rect(g+j-1,A,1,E,k(M,S,.35)),t.rect(g,A,1,E,k(M,"#c0a0ff",.18));let R=m(y*11+l);if(R>.72)t.rect(g+j/2,A-9,1,9,M),t.put(g+j/2,A-10,"#ff5a6e");else if(R>.45)t.rect(g+
2,A-3,j-6,3,M);else if(R>.25)for(let U=0;U<4;U++)t.rect(g+U*2,A-1-U*2,j-U*4,2,M);for(let U=A+3;U<h;U+=p)for(let L=g+2;L<g+j-2;L+=3){let C=m(L*1.3+U*7.7+l);C>.55&&t.rect(L,U,p>4?2:1,
p>4?3:2,C>.93?"#7fe0ff":C>.7?w:k(w,M,.55))}g+=j,y++}};a(4,84,26-v*.3,60-v*.75,12,"#4b3878","#d890a8",4),a(17,86,14-v*.12,42-v*.5,17,"#33285e","#ffc877",5),a(29,90,6,26-v*.12,22,"#2\
21c46","#ffd98a",6),X(t,79,8,"#7a5468");for(let l=0;l<2;l++)for(let h=l%2*6-Math.ceil(e/12)*12;h<O;h+=12)t.rect(h,80+l*4,1,3,"#4f3450");X(t,83,1,"#4f3450"),X(t,87,1,S),X(t,75,4,"#a\
98a98"),X(t,75,1,"#dcbcc0"),X(t,78,1,"#6d5268"),X(t,74,1,S),X(t,79,1,"#4a304a");for(let l=88;l<P;l++)for(let h=x;h<O;h++){let d=l<94?0:1,b=I(h+d*9+200+Math.round((h-97)*(104-l)*.004),
19);t.put(h,l,b===0||l===94?"#342a4a":b===1||l===95?"#6e5f84":m(h*3+l*17)>.94?"#4a3e60":"#56496f")}if(e>24){t.block(-60,50,36,37,"#8a6478");for(let l=54;l<86;l+=5)for(let h=-59+(l/
5&1)*5;h<-26;h+=10)t.rect(h,l,5,1,"#6d4c62");t.block(-62,46,40,4,"#a98a98"),t.block(-48,62,13,25,"#4a7a86"),t.rect(-46,65,9,8,"#ffd98a"),t.rect(-42,65,1,8,"#2f5662"),t.rect(-38,76,
1,2,"#ffe27a"),t.block(-43,55,3,3,"#fff2c0"),t.glow(-42,60,22,22,"#ffc870",.6,7),t.block(214,52,1,35,"#5a5478"),t.block(256,52,1,35,"#5a5478");for(let l=215;l<256;l++)t.put(l,54+Math.
sin((l-215)/41*Math.PI)*2,S);for(let[l,h,d,b]of[[218,9,13,"#7fc8e8"],[230,7,10,"#ffd45e"],[240,12,15,"#f2e8f0"]])t.block(l,57,h,d,b),t.rect(l+h-3,59,1,d-3,k(b,"#3d2f74",.35))}let r=32;
for(let l of[r-9,r-1,r+8])t.block(l,60,2,26,"#5a3f50");t.line([[r-8,78],[r+8,63]],"#3a2838"),t.line([[r-8,63],[r+8,78]],"#3a2838"),t.wood(r-13,58,26,3,"#7a5040"),t.part(l=>{for(let h=-11;h<
12;h++){let d=h/11;l.rect(r+h,38,1,20,h%4===0?"#6b4034":d<-.5?"#c08458":d<.3?"#a56a48":"#7c4c3c")}for(let h of[42,51])l.rect(r-11,h,23,1,"#4a3040"),l.rect(r-11,h-1,23,1,"#d8a070");
for(let h=0;h<8;h++)l.rect(r-2-h*1.5,30+h,5+h*3,1,h<2?"#8a80a8":h%3?"#5c5480":"#75709c")});let s=146;t.block(s+3,66,2,20,"#4a4460"),t.block(s+33,66,2,20,"#4a4460"),t.block(s,41,38,
26,"#241d40");let i=["....p...p...p.....","...p...p...p......","....p...p...p.....","..................","cccccccccccccccccc",".cyyyyyyyyyyyyyyc.",".c..............c.","..c........\
....c..","...c..........c...","....cccccccccc....",".....c......c.....",".....cccccccc....."];t.art(s+10,47,i,{p:"#ff7ab8",c:"#6af0ff",y:"#ffe27a"}),t.rect(s+2,43,34,1,"#ff5aa0"),t.
rect(s+2,64,34,1,"#ff5aa0"),t.rect(s+2,43,1,22,"#ff5aa0"),t.rect(s+35,43,1,22,"#ff5aa0"),t.glow(s+19,54,36,30,"#ff5aa8",.55,8);let n;for(let l=45;l<=146;l++){let h=(l-45)/101,d=46+
Math.sin(h*Math.PI)*15;n&&t.line([n,[l,d]],"#17131c"),n=[l,d]}for(let l=1;l<12;l++){let h=l/12,d=45+h*101,b=48+Math.sin(h*Math.PI)*15,u=["#ffd45e","#ff8a6a","#8af0c0","#ffd45e","#7\
fc8ff"][l%5];t.rect(d,b,2,3,u),t.put(d,b,"#ffffff"),t.glow(d,b+1,6,6,u,.55)}F(t,60,96,30),t.wood(46,88,26,8,"#8a5840"),ot(t,53,84,5,"#3f8a62",3),ot(t,65,84,5,"#3f8a62",8);for(let[l,
h,d]of[[50,81,"#ff8fb0"],[55,84,"#ffe27a"],[58,80,"#ffffff"],[63,83,"#ff8fb0"],[68,81,"#ffe27a"]])t.rect(l-1,h,3,1,d),t.rect(l,h-1,1,3,d),t.put(l,h,"#c8742f");F(t,134,98,24),t.block(
123,82,22,16,"#8f8ab0"),t.part(l=>l.ell(131,90,6,6,"#3a3558"));for(let[l,h]of[[-3,-2],[2,-3],[3,2],[-2,3]])t.rect(131+l-1,90+h-1,3,2,"#6f6a98");return t.rect(140,85,3,1,"#4a4568"),
t.rect(140,87,3,1,"#4a4568"),t.rect(140,89,3,1,"#4a4568"),t}function z4(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#3f9ee8","#56b0f0","#74c2f5","#98d5f8","#bfe7fa","#def4f8"],60);let o=24+
Math.round(v*.5);t.ell(150,o,12,12,"#fff8c838"),H(t,150,o,7,"#fff2a8"),H(t,149,o-1,5,"#fffbe0");let a=["#ffffff","#ffffff","#dff0fb","#b9dcf2"];Z(t,a),W(t,[[96,32,6],[105,28,8],[115,
31,7],[87,35,4],[124,34,4]],a,37),W(t,[[172,45,4],[179,42,6],[187,45,5]],a,48),W(t,[[60,47,3],[66,45,4],[73,47,3]],a,49);for(let n=98;n<146;n++){let l=60-Math.max(0,Math.sin((n-98)/
48*Math.PI))**.8*(9+N(n,2,9)*7);for(let h=Math.round(l);h<60;h++)t.put(n,h,h>57?"#f0dca0":q(n,h)<(n-98)/60?"#5cb87a":"#3f9a72")}for(let n=0;n<9;n++){let l=106+n*4+m(n)*2,h=59-Math.
sin((l-98)/48*Math.PI)*(4+m(n+3)*6);t.rect(l,h,3,1,"#8ad88a"),t.rect(l,h+1,4,1,"#2f7f64")}for(let n=60;n<86;n++)for(let l=x;l<O;l++){let h=(n-60)/24+(q(l,n)-.5)*.12,d=m(Math.floor(
(l+n*9)/7)+n*19);t.put(l,n,n===60?"#1f74b8":d>.86?h>.55?"#c4f6ee":"#7fd0ee":h<.2?"#2784c8":h<.45?"#2fa0d4":h<.7?"#45bfd6":"#74dcd4")}t.ox+=36,t.part(n=>{n.poly([[75,62],[90,62],[87,
66],[78,66]],"#e8553f"),n.rect(82,44,1,18,"#7a4a34");for(let l=0;l<15;l++)n.rect(84,45+l,1+l*.6,1,"#ffffff"),l>3&&n.rect(81-l*.42,45+l,l*.42,1,"#ffd9b8")}),t.rect(76,62,14,1,"#ffd0\
a8"),t.rect(78,64,10,1,"#b83c30");for(let n of[5,10])t.rect(84,45+n,1+n*.6,1,"#c8dcec");t.rect(82,41,3,2,"#ffd45e"),t.rect(74,67,18,1,"#e8fbff"),t.ox-=36;let r=n=>81+Math.sin(n/21)*
2+N(n,4,13)*3;for(let n=x;n<O;n++){let l=Math.round(r(n));t.rect(n,l-2,1,1,"#d8fbf4"),t.rect(n,l-1,1,2,"#ffffff"),t.rect(n,l+1,1,3,"#d3a868");for(let h=l+4;h<P;h++){let d=(h-l)/22+
(q(n,h)-.5)*.2;t.put(n,h,d<.42?"#ecc684":d<.8?"#f6d898":"#fbe3aa"),m(n*5.1+h*3.7)>.965&&t.put(n,h,"#d9ae6c")}}ff(t,22,89,P-2,"#fff2c8","#dcb270",{seed:6});for(let n=0;n<J(7);n++){let l=nt(
m(n+81)),h=90+m(n+86)*11;t.rect(l,h,3,1,n%2?"#ffc4b8":"#fff8ec"),t.put(l+1,h-1,n%2?"#ffe4dc":"#ffffff"),t.rect(l,h+1,3,1,"#c8965c")}Yt(t,9,90,P-2,"#d0a878",{seed:14});let s=(n,l,h,d,b)=>{
let u=g=>n+b*13*(g/h)**1.7;F(t,n,l,26*d),t.part(g=>{for(let y=0;y<h;y++){let j=(3.6-y/h*1.5)*d+Math.max(0,4-y)*.3;for(let E=-j;E<=j;E++)g.put(u(y)+E,l-y,y%5===0?"#6e4630":E<-j*.3?"\
#d8a468":E<j*.5?"#b07c4a":"#855637")}});let M=u(h-1),w=l-h+1,p=(g,y,j,E)=>t.part(A=>{let[R,U,L,C]=T(E),K=Math.round(34*d);for(let G=0;G<=K;G++){let tt=G/K,at=M+g*d*tt,$=w+(y*tt+j*tt*
tt)*d,st=Math.sin(Math.min(1,tt*1.05)*Math.PI)**.7*5*d;A.rect(at,$-st*.35,1,st*.35+1,L),A.rect(at,$+1,1,st*(G%3===2?.35:.9),G%3?U:R),A.put(at,$,C)}},"#1d4038");p(-30,-7,24,"#3f9a58"),
p(31,-8,26,"#3f9a58"),p(-22,-14,14,"#54b464"),p(24,-15,15,"#54b464"),p(-15,4,20,"#358a50"),p(17,3,22,"#4aa860");for(let[g,y]of[[-3,3],[3,4],[0,6]])t.part(j=>{j.ell(M+g*d,w+y*d,2.6*
d,2.6*d,"#8a5634"),j.put(M+g*d-1,w+y*d-1,"#d8a070")})};if(e>24){s(-62,91,46-v*.3,.8,-1),s(268,91,50-v*.3,.8,1);for(let n of[214,246])t.block(n,58,2,35,"#a87848");t.wood(213,74,36,18,
"#c8925c",5),t.wood(210,72,42,3,"#e8b878"),t.part(n=>{let[l,h,d]=T("#d8b060");for(let b=0;b<13;b++)for(let u=-9-b*1.1;u<=9+b*1.1;u++)n.put(231+u,47+b,b>10&&Math.round(u)%3===0?l:m(
Math.round(u)*3+(b>>2))>.6?d:b%4===3?l:h)});for(let[n,l]of[[-22,"#ff7a5a"],[-12,"#4ac0c8"]])t.part(h=>{let[d,b,u]=T(l);for(let M=0;M<36;M++){let w=Math.sin((M+2)/40*Math.PI)**.6*4;
for(let p=-w;p<=w;p++)h.put(n+p,59+M,Math.abs(p)<.6||M>14&&M<18?"#fff6e4":p<-w*.4?u:p>w*.5?d:b)}})}s(22,95,58-Math.round(v*.42),1,1),F(t,160,98,44),t.part(n=>{n.poly([[136,95],[172,
95],[178,101],[138,101]],"#4fb0d8");for(let l=0;l<5;l++)n.poly([[139+l*7,95],[142+l*7,95],[145+l*7.4,101],[142+l*7.4,101]],"#ffffff")},"#1c4a68"),t.block(163,58,2,38,"#f4ead8"),t.part(
n=>{for(let l=0;l<17;l++){let h=27*Math.sqrt(1-(1-(l+1)/17)**2);for(let d=-h;d<=h;d++){let b=Math.floor((d/h+1)*3.5);n.put(164+d,49+l,b%2?d>h*.5?"#ecdcc8":"#fffaf0":d>h*.5?"#c8382f":
d<-h*.55?"#ff8a6a":"#ec5342")}}for(let l=-27;l<27;l+=8)n.rect(164+l,66,7,2,"#d8453a")}),t.block(163,45,3,3,"#ffd45e"),F(t,57,97,30);let i="#e2b468";t.block(45,88,24,9,i);for(let n of[
43,65]){t.block(n,81,7,16,i);for(let l=0;l<3;l++)t.rect(n+l*3,79,1,2,S);t.rect(n,80,2,1,T(i)[3]),t.rect(n+5,80,2,1,i)}t.block(53,77,9,12,i);for(let[n,l,h,d]of[[45,88,24,9],[43,81,7,
16],[65,81,7,16],[53,77,9,12]])for(let b=0;b<d;b++)for(let u=0;u<h;u++){let M=m((n+u)*3.1+(l+b)*5.3);b%4===3||I(n+u+(l+b>>2)*3,6)===0?t.put(n+u,l+b,u>h*.7?"#a87c40":"#c89850"):M>.9?
t.put(n+u,l+b,"#ffe4a4"):u>h*.7&&t.put(n+u,l+b,"#cc9c54")}t.part(n=>n.rect(55,91,5,6,"#8a5c34")),t.rect(57,80,2,3,"#8a5c34"),t.rect(57,66,1,10,S),t.part(n=>n.poly([[58,66],[65,68],
[58,71]],"#ff6a5a"));for(let n of[49,63])t.put(n,92,"#ff9ab8");return t.part(n=>n.art(119,96,["...r...","...r...","rrryrrr",".ryyyr.","..rrr..",".rr.rr."],{r:"#ff7a5a",y:"#ffb48a"}),
"#8a3a34"),t}function _4(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#07071c","#0a0a26","#0f0e31","#16143e"],84),Q(t,130,80,["#ffffff","#a8b0ee","#565aa0"],20);for(let l=0;l<J(420);l++){
let h=nt(m(l+5)),d=60-h*.24+(m(l+9)+m(l+29)-1)*26;d<80&&t.put(h,d,l%5?"#2b2560":"#5a4a9a")}let o=23+Math.round(Math.min(9,-v*.13)),a=78,r=32+Math.round(v*.42);t.ell(a,r,o+6,o+6,"#3\
f78e01c"),t.ell(a,r,o+3,o+3,"#5fa0ff30"),t.ell(a,r,o+1,o+1,"#9fd0ff50");for(let l=-o;l<=o;l++)for(let h=-o;h<=o;h++){if(h*h+l*l>o*o+o*.4)continue;let d=Math.sqrt(Math.max(.04,1-(h*
h+l*l)/(o*o+o))),b=(Math.atan2(h/o,d)*20+60)*1.1,u=Math.asin(Math.max(-1,Math.min(1,l/(o+.5))))*20+80,M=nf(b,u,5,15)*.72+nf(b,u,9,6)*.28,w=nf(b*.55+u*.2,u*1.5,21,8)*.7+nf(b,u*2,33,
4)*.3,p=(h*.8-l*.35)/o+(q(a+h,r+l-v)-.5)*.12,g=M>.56?M>.72?"#d8bc7c":M>.64?"#8cc068":"#56a862":M>.52?"#5cb8e4":"#2c78d0";Math.abs(l)>o-3+nf(b,0,3,5)*2&&(g="#f4fbff"),w>.6&&(g=w>.66?
"#ffffff":k(g,"#ffffff",.55)),t.put(a+h,r+l,p<-.6?k(g,"#080824",.86):p<-.36?k(g,"#0a0a34",.62):p<-.14?k(g,"#0a0a40",.3):p>.62?k(g,"#d8f4ff",.3):g)}let s=(l,h,d,b,u)=>{for(let M=x;M<
O;M++){let w=Math.round(l-N(M,d,b)*h),p=N(M+1,d,b)-N(M-1,d,b);for(let g=w;g<P;g++){let y=g-w,j=M+y*.7+N(y,d,9)*6,E=kt(j-1.4,d+6,6)-kt(j+1.4,d+6,6)+p*1.2+(q(M,g)-.5)*.1;t.put(M,g,y<
1?k(u,"#ffffff",.5):E>.2?k(u,"#ffffff",.26):E<-.2?k(u,"#14143a",.3):y<4?k(u,"#ffffff",.12):u)}}};s(82,24,5,44,"#5a5a86"),s(88,13,11,34,"#7c7ca6");for(let l=86;l<P;l++)for(let h=x;h<
O;h++){let d=(l-86)/18+(q(h,l)-.5)*.16+(N(h,6,40)-.5)*.3;l>86+N(h,9,20)*3&&t.put(h,l,d<.32?"#c2c2de":d<.72?"#adadcd":"#9797bc"),l>90&&m(h*2.3+l*11)>.975&&t.put(h,l,"#8080a8")}let i=(l,h,d,b)=>{
t.ell(l,h+.8,d+1.4,b+.9,"#8a8ab2"),t.ell(l,h,d+1,b+.6,"#e8e8f8");for(let u=-Math.ceil(b);u<=b;u++)for(let M=-Math.ceil(d);M<=d;M++){let w=(M/d)**2+(u/b)**2;if(w>1)continue;let p=-M/
d-u/b*.5+(q(l+M,h+u)-.5)*.3;t.put(l+M,h+u,w>.72&&u<0?"#54547e":p>.4?"#b4b4d4":p>-.2?"#8484ac":"#64648e")}};ff(t,12,90,P-2,"#d0d0e8","#9696bc",{seed:8,long:7});for(let l=0;l<J(11);l++)
i(nt(m(l+71)),90+m(l+77)*12,1.6+m(l)*2,.8+m(l)*.6);Yt(t,14,89,P-2,"#a4a4c6",{seed:5}),i(74,98,11,3),i(132,93,7,2),i(20,97,10,3),i(116,101,6,1.6),i(182,101,9,2.4);for(let[l,h,d,b]of[
[104,90,9,5],[112,91,5,3],[40,91,7,4],[186,91,12,8],[-20,92,16,9],[-7,93,8,4],[212,99,10,5]])$t(t,l,h,d,b,"#9a9abc");if(e>24){F(t,-46,97,40),t.block(-60,83,29,4,"#d8d8ea"),t.block(
-58,77,9,6,"#e8b23e"),t.block(-43,76,2,7,"#ec5f4e"),t.block(-43,81,7,2,"#ec5f4e"),t.block(-54,62,1,15,"#c8c8de"),t.part(h=>{for(let d=0;d<4;d++)h.rect(-60+d,58+d,13-d*2,1,d?"#d8d8e\
a":"#ffffff")});for(let h of[-57,-34])t.part(d=>{d.ell(h,92,5.4,5.4,"#6a6a90"),d.ell(h,92,3.4,3.4,"#b8b8d4"),d.ell(h,92,1,1,"#4a4a6c")});for(let h=-68;h>x;h-=4)t.rect(h,97,2,1,"#80\
80a8");i(240,96,24,4)}let n=154;F(t,n,96,42);for(let l of[-1,1])t.line([[n+l*9,77],[n+l*18,94]],"#e8b64a"),t.line([[n+l*9+1,77],[n+l*18+1,94]],"#8a5a24"),t.line([[n+l*8,85],[n+l*15,
88]],"#8a5a24"),t.block(n+l*18-3,94,7,2,"#c8c8de");t.block(n-13,74,27,11,"#e8b23e");for(let l=0;l<27;l++)for(let h=1;h<10;h++)m(l*3+h*9)>.72&&t.put(n-13+l,74+h,l%2?"#fff0a0":"#b87a\
24");t.block(n-4,85,9,4,"#5a5a78"),t.block(n-1,75,3,19,"#c8c8de");for(let l=77;l<94;l+=3)t.rect(n-1,l,3,1,"#5a5a78");t.part(l=>{l.poly([[n-9,73],[n-12,65],[n-8,56],[n+8,56],[n+12,65],
[n+9,73]],"#d4d4e8"),l.poly([[n-9,73],[n-12,65],[n-8,56],[n-4,56],[n-6,73]],"#f6f6ff"),l.poly([[n+9,73],[n+12,65],[n+8,56],[n+6,56],[n+6,73]],"#9a9abc")});for(let[l,h,d]of[[-6,57,72],
[6,57,72]])t.rect(n+l,h,1,d-h,"#8c8cb0");t.rect(n-10,69,21,1,"#a8a8c8"),t.rect(n-7,59,15,1,"#b8b8d4");for(let[l,h]of[[-9,66],[-9,63],[9,63],[9,66],[-4,71],[0,71],[4,71]])t.put(n+l,
h,"#6a6a92");for(let l=-12;l<13;l+=4)t.rect(n+l,75,1,9,"#9c6420");for(let l=-11;l<13;l+=4)t.rect(n+l,76,1,6,"#ffe894");t.part(l=>l.ell(n,64,5,5,"#ffd45e")),t.ell(n,64,3.4,3.4,"#4a9\
ad8"),t.rect(n-2,62,2,2,"#d8f4ff"),t.rect(n+5,45,1,11,"#c8c8de"),H(t,n+5,44,1,"#ff5a6e"),t.rect(n-6,53,1,3,"#c8c8de"),t.part(l=>{l.rect(n-10,49,9,1,"#9a9abc"),l.rect(n-10,50,9,1,"#\
f0f0ff"),l.rect(n-8,51,5,1,"#c8c8de")}),t.glow(n+5,44,12,12,"#ff5a6e",.8),t.ox-=23,F(t,44,97,10),t.block(43,66,1,31,"#e8e8f6"),t.part(l=>{for(let h=0;h<22;h++){let d=66+Math.round(
Math.sin(h/3.4));l.rect(45+h,d,1,14,h%7===5?"#c8443c":"#ec5f4e")}}),t.art(51,69,["..w..w..","..w..w..","w......w","w.wwww.w","..wwww..","..wwww.."],{w:"#ffffff"}),t.ox+=23;for(let l=0;l<
6;l++)t.rect(80+l*8,96+l%2*2+l*.4,3,1,"#7a7aa4");return t}function K4(e,{up:f,down:c}={}){let t=D(e,f,c),o=["#4a5cb0","#7a6cba","#ae7cb8","#de8ea0","#f8a884","#ffc884","#ffe29c"];B(
t,v<-20?["#28316f","#323e84","#3e4d9a",...o]:o,85),Q(t,26,22,["#fff4e4","#c8b8f0","#8f8cd8"],5),Z(t,["#ffc8b0","#e89cb0","#b480b8","#8a6cb4"]),H(t,118,58,15,"#ffeaa8"),H(t,118,58,12,
"#fff8d8");for(let[n,l,h]of[[74,40,34],[30,32,26],[130,34,38],[104,60,40]])t.rect(n,l,h,1,"#ffd8b0"),t.rect(n+5,l+1,h*.7,1,"#f0a0a0");let a=(n,l,h,d,b)=>{h+=Math.round(v*(.1+l*.0045));
let u=h+(82-h)*.56,[M,,w,p]=T(d);for(let g=h;g<84;g++){let y=g<u,j=l/2+(y?(g-h)*.07+(g>h+5?1:0):(u-h)*.07+2+(g-u)*.95);for(let E=Math.round(-j-N(g,b,5)*1.6);E<=j+N(g,b+4,5)*1.6;E++){
let A=E/j,R=kt(g+N(n+E,b,30)*3,b,4),U=m(Math.floor((n+E+N(g,b+2,14)*2)/3)+b),L=k(d,R>.62?"#ffc090":R<.3?"#7a3458":d,R>.62?.3:.24);g===h?L=k(p,"#ffe8c0",.5):g<h+2?L=w:y&&U>.74?L=k(L,
M,.6):y&&U<.2?L=k(L,w,.5):!y&&m(n+E*3.1+g*7)>.9&&(L=k(L,M,.5));let C=n<118?A:-A;L=C>.62?k(L,"#ffd8a0",.34):C<-.2?k(L,"#4a2a5c",.36):L,t.put(n+E,g,L)}}};a(74,30,52,"#b8688a",3),a(166,
38,42,"#c06a78",6),a(12,34,47,"#c06a78",9),a(143,8,48,"#cc7468",5),e>20&&(a(O-12,30,50,"#b8688a",11),a(x+14,26,53,"#b8688a",13));let r=(n,l,h,d,b)=>{let[u,M,w,p]=T(b);for(let g=x;g<
O;g++){let y=Math.round(l-kt(g,n,d)*h);for(let j=y;j<P;j++){let E=g+(j-y)*1.7,A=kt(E+2,n,d)-kt(E-2,n,d)+(q(g,j)-.5)*.02,R=I(j+Math.sin(g/8+j/3)*1.6,5)<1;t.put(g,j,j===y?p:A>.012?R?
M:k(u,M,.55):R?k(M,u,.25):j-y<4?w:M)}}};r(4,82,13,40,"#e0935c"),r(9,90,10,52,"#eca864");for(let n=90;n<P;n++)for(let l=x;l<O;l++){let h=I(n*1+Math.sin(l/9+n/4)*1.8,4.5)<1;n>91+N(l,
2,30)*2&&t.put(l,n,h?"#e0a060":n<97?"#f6c47c":"#eeb46c"),n>93&&m(l*3.7+n*9)>.985&&t.put(l,n,"#fff0c0")}let s=(n,l,h,d)=>{F(t,n+2,l+1,20),t.part(b=>{let[u,M,w,p]=T("#4f9a5a"),g=(y,j,E,A)=>{
for(let R=E;R<=j;R++){let U=R<E+2?A-2+(R-E):A;for(let L=-U;L<=U;L++)b.put(y+L,R,L===U?p:L===U-1?w:(L+A)%2===0?u:M)}};for(let[y,j,E]of d){let A=n+y*10;for(let R=0;R<=10;R++)b.rect(n+
y*R,l-j,1,4,R%2?M:u);g(A,l-j+3,l-j-E,2)}g(n,l,l-h,4)}),t.part(b=>{b.rect(n-1,l-h-2,3,2,"#ff7ab0"),b.put(n,l-h-2,"#ffe27a")})},i=Math.round(-v*.3);s(28,97,46+i,[[-1,22+(i>>1),12+(i>>
2)],[1,28+(i>>1),9+(i>>2)]]),e>24&&(s(-44,95,36+(i>>1),[[1,16,9]]),s(238,96,42+(i>>1),[[-1,18,10],[1,25,6]]),$t(t,-18,94,14,7,"#c0745c"),$t(t,262,99,20,11,"#b86c5c")),s(174,98,30,[
[1,14,8]]);for(let[n,l,h]of[[50,97,6],[152,96,5]])F(t,n,l+1,h*2+4),t.part(d=>{let[b,u,M,w]=T("#6aa85a");for(let p=0;p<h*1.7;p++){let g=Math.sqrt(Math.max(0,1-((p-h*.85)/(h*.95))**2))*
h;for(let y=-g;y<=g;y++)d.put(n+y,l-p,Math.round(y)%3===0?b:y>g*.5?w:y>0?M:u)}}),t.rect(n-1,l-h*1.7,3,1,"#ffd45e");return $t(t,7,99,18,10,"#c0745c"),$t(t,188,100,18,9,"#b86c5c"),F(
t,136,99,18),t.part(n=>n.art(128,89,["h............h","hh..........hh",".hhwwwwwwwwhh.","...wwwwwwww...","...wkkwwkkw...","...wkkwwkkw...","....wwwwwws...","....wwwwss....",".....w\
kkw.....",".....wwss....."],{h:"#fff0d8",w:"#fff8e8",s:"#dcc4a8",k:"#4a3040"})),t}function q4(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#141a4a","#1a2660","#223a78","#2a568c","#3478\
9a","#4a9ca4"],88,v),Q(t,40,40,["#ffffff","#b0d4f4","#5a80b8"],44);let o=40+Math.round(v*.42);t.ell(104,o,15,15,"#c8f4ff30"),H(t,104,o,11,"#dffaff"),H(t,103,o-1,9,"#f8ffff");for(let[
s,i,n]of[[100,-4,2],[108,3,2],[105,-5,1],[99,4,1]])H(t,s,o+i,n,"#c4e8f0");let a=(s,i,n,l,h)=>{for(let d=x-10-I(x,i);d<O+10;d+=i*(.6+m(d+s)*.8)){if(Math.abs(d-104)<h)continue;let b=n*
(.7+m(d*2+s)*.6),u=(m(d*3+s)-.5)*9;for(let M=v;M<92;M++){let w=d+Math.sin(M/17+d)*1.8+u*(1-M/92),p=b+Math.max(0,M-72)**1.6*.05;if(t.rect(w-p,M,p*2,1,l),t.put(w+(d<104?p:-p),M,k(l,"\
#a8f4f0",.35)),n>2)for(let g=-Math.floor(p)+1;g<p-1;g++){let y=m(Math.round(g)*7+Math.floor((M+m(g+d)*9)/7)*3+d);y>.78&&t.put(w+g,M,k(l,y>.9?"#7ad0e0":"#0c1c40",y>.9?.22:.4))}}for(let[
M,w]of[[22+m(d)*12,1],[34+m(d+1)*12,-1]])for(let p=0;p<(Math.abs(d+w*14-104)<20?0:13);p++)t.rect(d+u*(1-M/92)+w*(b+p),M-p*.7,1,Math.max(1,3-p*.2),l)}};a(3,16,1.5,"#2c6088",10),a(7,
25,2.8,"#1f4470",21),X(t,v,14,"#1c4c74");for(let s=x-4;s<O+8;s+=9)ot(t,s,v+5,8,"#1c4c74",s+9);for(let s=x-4;s<O+8;s+=8)ot(t,s,v+14+N(s,5,20)*9+Math.abs(s-104)*-.02,8,"#24608a",s);for(let s=x-
4;s<O+8;s+=10)Math.abs(s-104)>24&&ot(t,s,v+19+N(s,9,20)*14,8,"#2f8088",s+5);for(let s=x;s<O;s++){let i=Math.round(86+N(s,7,18)*3);for(let n=i;n<P;n++){let l=(n-i)/17+(q(s,n)-.5)*.3;
t.put(s,n,n===i?"#84ecc0":l<.3?"#38967e":l<.65?"#2c7870":"#225c64"),m(s*2.7+n*11)>.975&&t.rect(s,n-1,1,2,"#58c49c")}}Ft(t,44,89,P-1,["#1f5a5c","#38967e","#84ecc0"],{seed:4});for(let[
s,i,n]of[[98,89,10],[86,92,13],[106,95,15],[84,100,18],[118,101,14]])t.ell(s,i,n/2,1.6,"#6f8ab4"),t.rect(s-n/2+2,i-1,n-5,1,"#b4d4ec");let r=(s,i,n,l,h,d)=>{let[b,u,M,w]=T(h);F(t,s,
i+1,l*1.1);let p=Math.round(l*.42),g=y=>(d?9:l*.13)+Math.max(0,5-y)*.6+(d?0:Math.max(0,y-n+7)*.3);t.part(y=>{for(let j=0;j<n;j++){let E=g(j);for(let A=-E;A<=E;A++){let R=m(Math.round(
A)*7+Math.floor((j+m(Math.round(A))*6)/6)+s);y.put(s+A,i-j,R>.76?A<0?"#dcc8c4":"#a490ac":A<-E*.4?"#fff6ea":A<E*.45?"#eedcd4":"#b8a4b8")}}for(let j=-g(0);j<=g(0);j++)for(let E=0;E<1+
m(j*3+s)*3;E++)y.put(s+j,i-E,E?"#58c49c":"#38967e")}),!d&&n>16&&t.part(y=>{let j=g(n-8)+2;y.rect(s-j,i-n+8,j*2+1,2,"#f8ece0"),y.rect(s-j+1,i-n+10,j*2-1,1,"#cdb8bc"),y.rect(s+j*.4,i-
n+8,j*.6,2,"#d8c4c8")}),t.part(y=>{for(let A=0;A<p;A++){let R=l/2*Math.sqrt(1-(1-(A+1)/p)**2);for(let U=-R;U<=R;U++){let L=-(U/(l/2))*.62-A/p*.8+.42+(q(s+U,i+A)-.5)*.24+(m((s+U)*1.9+
A*4.7)-.5)*.16;y.put(s+U,i-n-p+A+3,L>.62?w:L>.2?M:L>-.42?u:b)}}let j=l/2-1;for(let A=-j;A<=j;A++)y.put(s+A,i-n+3,k(b,S,.3)),Math.abs(A)<j-2&&y.put(s+A,i-n+4,I(Math.round(A),3)?"#d8\
c0c8":"#8c7490"),Math.abs(A)<j-5&&y.put(s+A,i-n+5,I(Math.round(A),3)?"#b8a0b4":"#74607c");let E=[];for(let A=0;A<60&&E.length<l/4.5;A++){let R=(m(A*2.7+s)-.5)*l*.84,U=2+m(A*3+s+5)*
(p-5),L=l/2*Math.sqrt(1-(1-(U+1)/p)**2),C=Math.min(2.6,(1-Math.abs(R)/(l/2))*l*.07+.5);Math.abs(R)>L-2-C||U>p-2.5-C||E.some(([K,G,tt])=>Math.hypot(K-R,(G-U)*1.2)<tt+C+2.4)||(E.push(
[R,U,C]),y.ell(s+R,i-n-p+U+4,C+.5,C*.8+.4,b),y.ell(s+R,i-n-p+U+3,C+.5,C*.8+.4,"#fff6ea"),C>1.2&&y.put(s+R+1,i-n-p+U+4,"#e0c8cc"))}}),t.glow(s,i-n+6,l*.7,18,k(h,"#ffffff",.3),.4)};r(
166,97,20,46,"#e0508a",!0),t.part(s=>{s.rect(161,85,7,13,"#8a5438"),s.rect(162,84,5,1,"#8a5438"),s.rect(161,85,2,13,"#c08050")}),t.put(166,91,"#ffe27a"),t.block(170,82,4,5,"#ffd874"),
t.rect(170,82,4,2,"#fff4c0"),t.glow(171,85,20,16,"#ffc060",.55),r(24,97,24,34,"#4ac0e8",!1),r(44,98,12,20,"#8a6af0",!1),r(8,99,10,16,"#b05ae8",!1),e>24&&(r(-46,96,34,40,"#f0904a",!1),
r(-20,98,14,22,"#4ac0e8",!1),r(224,97,28,32,"#8a6af0",!1),r(246,99,12,20,"#e0508a",!1));for(let[s,i]of[[140,97],[146,99],[57,100],[188,99]])t.part(n=>{n.rect(s,i-4,1,4,"#eedcd4"),n.
rect(s-1,i-6,3,2,"#7af0d0")});return t}var e0=()=>27+Math.round(v*.42);function G4(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#0c1238","#101a48","#162658","#1e3668","#2a4c7c","#3c688\
e"],78),Q(t,90,60,["#ffffff","#b4c4f0","#5a70b0"],52);for(let[r,s,i,n,l]of[[3,e0(),30-v*.4,"#4af0a0","#3a90d0"],[8,e0()+11-v*.12,22-v*.2,"#7af0c0","#8a6ae8"]])for(let h=x;h<O;h++){
let d=s+Math.sin(h/26+r)*7+N(h,r,20)*7,b=i*(.55+N(h,r+4,9)*.7);for(let u=0;u<b;u++){let M=u/b;t.put(h,d-u,k(n,l,M)+(M<.12?"b0":M<.35?"84":M<.65?"52":"28"))}}let o={c:"#5272a4",cool:"\
#101c4c",snow:"#d4ecf8",haze:["#5c88b0",66],to:90};Gt(t,{...o,tops:tf(4,38-v*.22,52,.95),base:84,seed:4,cap:.55}),Gt(t,{...o,tops:tf(12,20,37,1),base:87,seed:9,c:"#5f80b0",cap:.6});
let a=(r,s,i)=>{t.rect(r-1,s-3,3,4,"#4a3440"),t.part(n=>{for(let l=0;l<i;l++){let h=l/i,d=l%6*.55+h*i*.26;for(let b=-d;b<=d;b++)n.put(r+b,s-3-i+l,l%6<2||b<0&&l%6<3?b<d*.4?"#f4fbff":
"#b0cce4":b<-d*.3?"#3a7a74":b<d*.4?"#2c6068":"#204858")}})};for(let r=x-I(x,9);r<O;r+=7+m(r+3)*6)(r<70||r>112)&&a(r,85,13+m(r)*9);for(let r=x;r<O;r++){let s=Math.round(86-N(r,7,40)*
5);for(let i=s;i<P;i++){let n=(i-s)/20+(q(r,i)-.5)*.2+(N(r,11,26)-.5)*.3;t.put(r,i,i===s?"#ffffff":n<.3?"#dceefa":n<.7?"#c4dcf0":"#accae4"),m(r*3.9+i*7)>.985&&t.put(r,i,"#ffffff")}}
ff(t,20,89,P-2,"#ffffff","#9cbcdc",{seed:5,long:11});for(let r=0;r<14;r++){let s=68+r*5,i=97+Math.round(Math.sin(r/3)*1.4)+r%2*2;t.rect(s,i,2,1,"#8aaccf"),t.rect(s,i+1,2,1,"#f4fbff")}
a(12,97,40-Math.round(v*.45)),a(32,95,26-Math.round(v*.2)),e>24&&(a(-42,97,44-Math.round(v*.45)),a(-20,94,24),a(222,96,36-Math.round(v*.4)),a(246,98,46-Math.round(v*.4))),F(t,164,97,
58),t.block(176,46,7,16,"#7a6a78"),t.part(r=>r.rect(175,43,9,3,"#f4fbff"));for(let r=0;r<6;r++){t.part(s=>{s.rect(140,68+r*5,50,4,"#9a6440"),s.rect(140,68+r*5,50,1,"#cc925c"),s.rect(
140,71+r*5,50,1,"#6c4434")});for(let s of[138,187])t.part(i=>{i.rect(s,68+r*5,5,4,"#e0ac74"),i.rect(s+1,69+r*5,3,2,"#b87c4c")})}t.part(r=>{for(let s=0;s<17;s++)r.rect(156-s*1.35,52+
s,17+s*2.7,1,s<13?s<2?"#ffffff":"#ecf6fd":"#b8d2e8");for(let s=2;s<14;s++)for(let i=-10-s*1.35;i<10+s*1.35;i++){let n=nf(i*.7+s,s*2.2,5,6)+i/40*.5+(q(i+80,s)-.5)*.16;n>.6?r.put(164+
i,52+s,n>.8?"#b4cee6":"#d2e4f2"):n<.3&&r.put(164+i,52+s,"#ffffff")}for(let s=0;s<60;s++)m(s+4)>.45&&r.rect(134+s,69,1,1+m(s)*3,"#d8eaf8")}),t.block(147,78,11,19,"#7a3c3c"),t.rect(148,
79,1,17,"#b0605a"),t.rect(152,79,1,17,"#5c2c34"),t.put(156,88,"#ffe27a"),t.part(r=>r.ell(152,82,3,3,"#3f8a5a")),t.ell(152,82,1,1,"#7a3c3c"),t.rect(151,84,3,1,"#f04a4a"),t.block(166,
77,14,10,"#ffcc6a"),t.rect(166,77,14,3,"#fff0b4"),t.rect(172,77,2,10,"#7a4a34"),t.rect(166,81,14,1,"#7a4a34"),t.rect(165,88,16,2,"#ffffff"),t.glow(173,82,32,24,"#ffb450",.6),t.glow(
170,98,34,6,"#ffb450",.5),F(t,54,98,24),t.part(r=>{for(let[s,i]of[[91,7],[80,5.4],[71,4.4]])for(let n=-i;n<=i;n++)for(let l=-i;l<=i;l++)l*l+n*n<=i*i+2&&r.put(54+l,s+n,l+n<-i*.3?"#f\
fffff":l+n<i*.6?"#e4f0fa":"#b4cce4");r.rect(49,66,11,1,"#3a3450"),r.rect(51,60,7,6,"#3a3450"),r.rect(51,64,7,1,"#e0483f"),r.rect(49,75,11,2,"#e0483f"),r.rect(57,77,2,5,"#e0483f")}),
t.put(52,70,S),t.put(56,70,S),t.rect(54,72,4,1,"#ff8a34");for(let r of[81,84,90])t.put(54,r,S);return t.line([[49,80],[42,75]],"#6a4a40"),t.line([[59,80],[65,77]],"#6a4a40"),F(t,134,
99,26),t.part(r=>{r.rect(122,91,22,2,"#d8503f"),r.rect(122,91,22,1,"#ff8a70");for(let s of[126,138])r.rect(s,93,2,4,"#a86a44");r.rect(120,97,26,1,"#c8d4e4"),r.rect(119,94,1,3,"#c8d\
4e4"),r.rect(120,93,1,1,"#c8d4e4")}),t}var ve=6,ke=60/2,c0=(e,f,c)=>c>e+45,uf=(e,f,c)=>e+f+c<330,X4=(e,f,c)=>e>180&&c<175,Mf=(e,f,c,t,o="#ffffff",a=1)=>{for(let r=0;r<J(c);r++){let s=I(f+m(r+a)*40,40),i=nt(m(r*3+a+200)),
n=m(r*7+a+90)*t;if(!(s>7)&&(e.put(i,n,o),s>2&&s<5))for(let[l,h]of[[1,0],[-1,0],[0,1],[0,-1]])e.put(i+l,n+h,o+"80")}},E0=(e,f,c,[t,o,a,r],s="#ffffff")=>{for(let i=0;i<c;i++){let n=Math.
floor(f/9+m(i)),l=I(f/9+m(i),1),h=m(i*5+n*3)*6.283,d=Math.sqrt(m(i*11+n))*.86,b=l<.25||l>.75?2:4;e.rect(t+Math.cos(h)*a*d-b/2,o+Math.sin(h)*r*d,b,1,s)}},xe=(e,f,c,t,o,a)=>{for(let r=0;r<
J(c);r++){let s=Math.floor(f/11+m(r)),i=I(f/11+m(r),1),n=Math.floor(t+m(r*7+s)*(o-t)),l=(i<.25||i>.75?2:5)+(n-t)*.1;e.rect(nt(m(r*13+s*5))+i*3,n,l,1,a)}},M1=(e,f,c,t,o="#d8dcec",a=20)=>{
for(let r=0;r<5;r++){let s=I(f/26+r/5,1),i=1+s*2.6;e.ell(c+Math.sin(s*5+r)*1.6+s*5,t-s*a,i,i,o+(s<.3?"b0":s<.6?"78":s<.85?"44":"20"))}},w1=(e,f,c,t,o,a,r)=>{for(let s=0;s<o;s++){let i=s/
o,n=Math.sin(s/3-f/2+a)*(.6+i*1.6);I(s-f+a*5,9)<6&&e.rect(c+n,t-s,i<.6?2:1,1,r+(i<.4?"90":i<.7?"60":"30"))}},je=(e,f,c,t,o,a,r)=>{for(let s=0;s<o;s++){let i=r*(.55+m(s+5+Math.floor(
f+m(s)*3)*7)*.55)*(1-Math.abs(s-(o-1)/2)/o*.9);for(let n=0;n<i;n++)e.rect(c+s*a-(n<i/2?1:0)+Math.sin(n/2+s+f)*.8,t-n,n<i/2?3:2,1,n<i*.3?"#fff0b0":n<i*.6?"#ffb43a":"#f0601c")}},Df=(e,f,c,[
t,o,a,r],s)=>{for(let i=0;i<c;i++){let n=I(f/(22+m(i)*20)+m(i+3),1);n<.9&&e.put(t+m(i+7)*a+Math.sin(n*9+i)*2.4,o-n*r,s[Math.floor(n*s.length)])}},o0=(e,f,c,t,o,a)=>{let r=f%2;e.art(
c,t,r?["bb...bb","bcb.bcb",".bbkbb.","..bkb..",".bb.bb."]:[".......","..b.b..","..bkb..","..bkb..","...b..."],{b:o,c:a,k:S})},m1=(e,f,c,t,o="#ffffff")=>{let a=O-x+30,r=O+10-I(f*.7+
c*71,a),s=I(Math.floor(f/2)+c,6)<2;e.art(r,t+Math.sin(f/9+c)*2,s?["w.....w",".w...w.","..wgw.."]:[".......",".ww.ww.","w..g..w"],{w:o,g:"#8a98b0"})},I0=(e,f,c,[t,o,a,r],s)=>{let i=f/
(50+m(c)*26)+m(c+2),n=I(i,1),l=t+m(c*3+Math.floor(i))*a+Math.sin(n*13+c)*5;n>.96||(e.rect(l,o+n*r,Math.sin(n*13+c)>0?2:1,1,s[c%s.length]),e.put(l,o+n*r+1,k(s[c%s.length],S,.3)))},$4=(e,f,c,t,o,a)=>{
let r=I(f/(34+m(c)*20)+m(c+5),1),s=m(c+9)>.5?1:0,i=t+Math.sin(r*12+c)*2,n=o-r*a;if(s)for(let[l,h]of[[1,0],[2,0],[0,1],[3,1],[0,2],[3,2],[1,3],[2,3]])e.put(i+l,n+h,"#c8f4ffb0");else
e.rect(i,n,1,1,"#e8fcffc0")},p1={throne(e,f){t1().forEach(([s,i],n)=>{let l=m(n*5+Math.floor(f/2+m(n)*4)*3),h=l>.74?1:l<.2?-1:0;e.rect(s-1,i-2,3,3,"#ffb04a"),e.rect(s,i-3,1,4,"#fff\
0a8"),e.put(s+h,i-4,"#ffb04a"),l>.5&&e.put(s+h,i-5,"#ff7a3a90")});for(let s=0;s<14;s++){let i=I(f/(90+m(s)*60)+m(s+7),1),n=34+i*52,l=82+m(s*3+1)*32-(n-34)*.3+Math.sin(f/9+s)*2;I(f+
s*7,16)<11&&e.put(l,n,i<.12||i>.88?"#fff4c870":"#fff8dcd0")}let[c,t]=[[Uf-5,23],[Uf+12,51],[Uf-11,37],[Uf+5,23]][Math.floor(f/17)%4],o=I(f,17);if(o<5&&(e.put(c,t,"#ffffff"),o>0&&o<
4))for(let[s,i]of[[1,0],[-1,0],[0,1],[0,-1]])e.put(c+s,t+i,"#fff4c8b0");let a=I(f,150);if(a>96&&a<132&&a!==112&&a!==113){let s=a<106?-1:a<120?0:1;for(let i of[-2,2])e.put(97-Bt+i+s,
46,"#fff6d8")}let r=I(f,210)-60;if(r>0&&r<96){let s=r>=36&&r<58,i=Math.round(66+(r<36?r:s?36:r-22)*.9),n=90;e.part(l=>s?l.art(i,n-4,["pp..","mmm.","mkmn",".mm.","mmm.","mmm."],{m:"\
#a49cb0",p:"#f0a8b0",k:S,n:"#f0a8b0"}):l.art(i,n-1,["..pp.","mmmkn",I(f,2)?"m..m.":".m.m."],{m:"#a49cb0",p:"#f0a8b0",k:S,n:"#f0a8b0"})),e.put(i-2,n+(I(f,4)<2?0:1),"#f0a8b0"),e.put(
i-3,n+1,"#f0a8b0")}},spring(e,f,c){Kt(e,c,c0,()=>E0(e,f,9,[98,84,66,5],"#d4fbe4")),[[72,30,1],[93,36,3],[113,26,0],[130,32,5]].forEach(([t,o,a])=>c1(e,t,82,o,a,"#fff4f0",f));for(let t=0;t<
7;t++)I0(e,f,t,[4,28,80,66],["#ffc4d8","#ff9ec0","#ffe4ee"]);Kt(e,c,uf,()=>Mf(e,f,6,24,"#ffffff",4))},cave(e,f,c){$0(e,f+1);for(let t=0;t<J(16);t++){let o=78+Math.floor(m(t+4)*8),a=x+
I(m(t)*(O-x)+f*(.4+m(t+2)*.4),O-x);Kt(e,c,X4,()=>e.rect(a,o,3+m(t+9)*5,1,t%3?"#ffe694":"#fff6c8"))}Df(e,f,22,[74,82,104,62],["#fff0a8","#ffb04a","#ff8a3a","#d8502a"])},clouds(e,f,c){
Kt(e,c,uf,()=>Mf(e,f,26,58,"#ffffff",8));let t=O-x+60,o=e.ox,a=Math.round(Math.sin(f/14)*1.4+v*.3)-4;e.ox+=Math.round(x-100+I(f*.3+88-x,t)),e.part(s=>{s.ell(88,32+a,12,5,"#e8705a"),
s.rect(77,30+a,23,1,"#ffb08a"),s.ell(86,30+a,8,2,"#ff9a7a"),s.rect(77,34+a,22,1,"#a8425a"),s.poly([[74,28+a],[79,31+a],[79,33+a],[74,36+a]],"#ffd45e")}),e.block(84,39+a,9,3,"#7a4a5\
a"),e.rect(86,40+a,1,1,"#ffe9a0"),e.rect(89,40+a,1,1,"#ffe9a0"),e.ox=o;let r=I(f,30);for(let s=0;s<2;s++){let i=r-s*4+3;if(!(i<4||i>14))for(let n=-i;n<=i;n++)for(let l=-i;l<=0;l++)
n<=0&&Math.round(Math.hypot(n,l))===i&&Math.abs(n-l)<i*.75&&e.put(18+n,34+l,i<9?"#a8f0ff":"#a8f0ff90")}I(f,12)<6?e.rect(37,25,3,3,"#7a2f4a"):e.ell(38,26,5,5,"#ff5a6e50")},rainforest(e,f,c){
g0(e,f,xf(),77),Kt(e,c,c0,()=>E0(e,f,8,[150,87,40,3.4],"#e4fff4")),Df(e,f,9,[126,86,32,12],["#ffffff","#e4faff","#b8e8f0"]),o0(e,f,100+Math.sin(f/17)*26,50+Math.sin(f/7)*8,"#3f8af0",
"#a8dcff"),o0(e,f+1,50+Math.sin(f/23+2)*18,62+Math.sin(f/9+1)*7,"#ff9a3c","#ffe08a")},pond(e,f,c){Kt(e,c,c0,()=>E0(e,f,10,[92,84,50,5],"#f0fcff")),o0(e,f,74+Math.sin(f/19)*40,58+Math.
sin(f/8)*7,"#ffffff","#ffe27a");let t=I(f/40,1);if(t<.3){let o=1+t*22;for(let a=0;a<40;a++)e.put(100+Math.cos(a/6.366)*o,85+Math.sin(a/6.366)*o*.32,"#d8f4ff90")}for(let o=0;o<3;o++)
I0(e,f,o,[x,40,44-x,50],["#a4dc68","#74bc54"])},harbour(e,f,c){Kt(e,c,c0,()=>xe(e,f,18,66,82,"#c8ecf8"));for(let r=0;r<3;r++)m1(e,f,r,34+r*5);let t=I(f,24)<9,{x:o,y:a}=y0();e.rect(
o-1,a-4,3,7,t?"#ffffff":"#ffd86a"),t&&e.ell(o,a-1,11,8,"#fff2b038")},site(e,f){let c=Math.round((1-Math.cos(f/22))*3),t=Math.round(Math.sin(f/9)*1.4),o=88+t,a=Tf()+13+c;e.block(85,
Tf()+5,7,2,"#5a5f74"),e.rect(88,Tf()+8,1,a-Tf()-8,S),e.block(o-1,a-2,3,3,"#e8a13c");for(let[r,s]of[[o-1,o-8],[o+1,o+8]])e.line([[r,a+2],[s,a+7]],S);e.part(r=>Zf(r,o-9,a+8,19,8,"#d0\
603c",5)),e.wood(o-10,a+16,21,2,"#c89058"),n1(e,(r,s)=>{if(Math.abs(s)>.94)return null;let i=I(Math.asin(s)/6.283-f/26+r*.012,.25);return r>-3.4&&r<.6?Math.abs(r+1.4)<1||I(i*24,1)>
.5?null:"#c4c2cc":i<.022&&r>1&&r<11?"#a8501c":i>.022&&i<.04&&r>1&&r<11?"#ffc888":null}),m1(e,f,1,24)},street(e,f,c){Kt(e,c,uf,()=>Mf(e,f,18,40,"#ffffff",31)),M1(e,f,24,32-Qf(0),"#a\
8a4d0",18),M1(e,f+9,76,37-Qf(2),"#a8a4d0",16);for(let t=0;t<3;t++)e.put(148+Math.sin(f/3+t*2)*(5+t*2),45+Math.cos(f/2.3+t*4)*(5+t),"#fff6d8")},meadow(e,f,c,{season:t="summer",dark:o=!1}={}){
if(o&&Kt(e,c,uf,()=>Mf(e,f,16,34,"#ffffff",61)),t==="winter")for(let a=0;a<J(30);a++){let r=I(f/(44+m(a)*40)+m(a+5),1);e.rect(nt(m(a+8))+Math.sin(r*9+a)*4,r*104,a%4?1:2,a%4?1:2,"#f\
fffffe0")}else if(t==="spring"||t==="autumn")for(let a=0;a<J(7);a++)I0(e,f,a,[x,40,O-x,56],t==="spring"?["#ffc4d8","#ffffff","#f7a0c0"]:["#e07b35","#c4532f","#f0b04a"]);else if(o)for(let a=0;a<
J(12);a++)Math.sin(f/5+a*1.7)<0||e.put(nt(m(a+3))+Math.sin(f/(13+a)+a)*8,66+m(a+11)*32+Math.sin(f/9+a*2)*4,"#f4ff9a");else o0(e,f,60+Math.sin(f/21)*30,66+Math.sin(f/8)*7,"#ff9a3c",
"#ffe08a"),o0(e,f+1,138+Math.sin(f/27+2)*20,62+Math.sin(f/9+1)*8,"#ffffff","#ffe27a")},beach(e,f,c){Kt(e,c,c0,()=>xe(e,f,16,62,78,"#e8fffb"));let t=(1-Math.cos(f/9))/2;for(let o=x;o<
O;o++){if(O>218&&(o>-76&&o<-52||o>-28&&o<-6||o>208&&o<253||o>258)||o>16&&o<31||o>41&&o<75||o>160&&o<167)continue;let a=81+Math.sin(o/21)*2+Math.sin(o/7)*.8+t*5;e.rect(o,a,1,1,t>.12?
"#ffffff":"#ffffff80"),t>.2&&e.rect(o,a-2,1,2,"#c4f4ee80")}for(let o=0;o<2;o++)m1(e,f,o,33+o*9)},city(e,f,c){Kt(e,c,uf,()=>Mf(e,f,14,34,"#ffffff",12));for(let o=0;o<3;o++)w1(e,f,160+
o*4,50,7,o,"#ff9ac8");for(let o=1;o<12;o++)I(Math.floor(f/4)+o,3)===0&&e.ell(45+o/12*101,49+Math.sin(o/12*Math.PI)*15,2.4,2.4,"#fff4c070");let t=x-10+I(f*.5,O-x+60);e.put(t,27,I(f,
6)<3?"#ff5a6e":"#ffffff"),e.put(t-2,27,"#d8e0ff")},moon(e,f,c){Kt(e,c,uf,()=>Mf(e,f,28,60,"#ffffff",20)),I(f,14)<7&&e.ell(159,44,3.4,3.4,"#ff5a6e60");let t=I(f,90);if(t>40&&t<48)for(let o=0;o<
9;o++)e.put(100+(t-40)*8-o,24+(t-40)*2.4-o*.3,"#ffffff"+(o<3?"ff":o<6?"90":"40"))},seafloor(e,f){for(let r=0;r<13;r++){let s=O+40-I(f*.9+70-m(r+3)*46,O-x+90),i=30+m(r+30)*17+Math.sin(
f/5+r)*1.2,n=I(f+r,4)<2?1:0;e.rect(s,i,4,2,r%3?"#a8ecf4":"#e0fcff"),e.put(s+4,i+n,"#6cc4e0"),e.put(s+5,i-1+n,"#6cc4e0"),e.put(s+5,i+n+1,"#6cc4e0"),e.put(s,i,"#1c4680")}for(let[r,s,
i]of[[70,20,"#3f9a5c"],[74,13,"#5fb45a"],[134,24,"#3f9a5c"],[130,15,"#5fb45a"],[139,17,"#2f8a58"]])for(let n=0;n<s;n++){let l=r+Math.sin(n/4-f/5+r)*(n/s)*2.6;e.rect(l,96-n,2,1,i),n%
4===1&&e.rect(l+(n%8<4?2:-2),96-n,2,1,k(i,"#e8ffb0",.3))}let c=Math.round(Math.sin(f/7)*1.4);e.part(r=>r.art(57+Math.round(Math.sin(f/13)*3),82+c,["..oowo..o",".oowwoooo","okowwowo\
o",".oowwoooo","..oowo..o"],{o:"#ff8a34",w:"#ffffff",k:S}));let t=e.ox,o=Math.round(Math.sin(f/12)*2),a=Math.sin(f/5)*4;e.ox+=Math.round(x-80+I(f*.35+80-x,O-x+60)),e.part(r=>{r.poly(
[[62,47+o],[67,51+o+a*.8],[63,50+o+a*.7],[58,48+o]],"#a4c878"),r.poly([[50,46+o],[45,51+o-a*.4],[48,47+o]],"#a4c878"),r.ell(58,44+o,9,5.4,"#4f9a5c");for(let s=-5;s<=5;s++)for(let i=-9;i<=
9;i++)(i/9)**2+(s/5.4)**2<.9&&(I(i+s,6)===0||I(i-s,6)===0)&&r.put(58+i,44+o+s,"#2f6a4c");r.rect(53,40+o,7,1,"#9adc8a"),r.ell(69,42+o,3.2,2.6,"#b8d884"),r.put(70,41+o,S)}),e.ox=t;for(let r=0;r<
8;r++)$4(e,f,r,[22,30,41,155,164,118,86,176][r],84,84)},dunes(e,f,c){Kt(e,c,uf,()=>{Mf(e,f,26,50,"#ffffff",31);let t=I(f,97);if(t<7)for(let o=0;o<9;o++)e.put(58-t*6+o,14+t*2.4-o*.4,
o<2?"#ffffff":o<5?"#c8ccff":"#8f94e0")}),E0(e,f,7,[qt[0],qt[1],qt[2]-4,qt[3]-1],"#c8c4f8"),V0.forEach(([t,o],a)=>{let r=J0(o),s=Math.floor(I(f*2.2+a*23,r.length+26));for(let i=0;i<
4;i++){let n=r[s-i];n&&e.rect(n[0],n[1],1,i<2?2:1,i<1?"#ffffff":k(t,"#ffffff",.6-i*.15))}}),m(Math.floor(f/3))>.4&&e.ell(161,90,5,5,"#ffc87a60");for(let t=0;t<J(5);t++){let o=Math.
sin(f/5+t*1.9);o>0&&e.put(qt[0]-30+m(t+2)*60+Math.sin(f/13+t)*6,72+m(t+9)*14+Math.sin(f/8+t*2)*3,o>.5?"#fbffc8":"#c8e870")}},desert(e,f){let c=O-x+120,t=O+20-I(f*1.5+60,c),o=92-Math.
abs(Math.sin(f/5))*6,a=f/4;e.rect(t-5,99,10,1,"#8a523060");for(let r=0;r<3;r++)for(let s=0;s<26;s++){let i=s/26*6.283,n=3+r*1.6+Math.sin(i*3+r*2)*1.4;e.put(t+Math.cos(i+a)*n,o+Math.
sin(i+a)*n,["#7a4a2c","#b07c48","#d8a868"][(s+r)%3])}for(let r=0;r<J(9);r++)e.rect(O-I(f*(1.4+m(r))+m(r+4)*(O-x),O-x),84+m(r+8)*18,4+m(r)*4,1,"#ffe8b880");e.art(74+Math.cos(f/16)*18,
31+Math.sin(f/16)*4,["kk...kk","..kkk.."],{k:"#4a3458"})},woods(e,f,c){Kt(e,c,uf,()=>Mf(e,f,8,30,"#ffffff",44));for(let t=0;t<J(20);t++){let o=nt(m(t+3))+Math.sin(f/(13+t)+t)*9,a=48+
m(t+11)*46+Math.sin(f/(9+t%5)+t*2)*5,r=Math.sin(f/5+t*1.7);r<-.4||(r>.3&&e.ell(o,a,2,2,"#e8ff9040"),e.put(o,a,r>.3?"#fbffc8":"#c8e870"))}Df(e,f,8,[10,70,30,30],["#c8f4ff","#8ad8f8",
"#5aa8e0"]),Df(e,f+11,8,[148,78,36,34],["#ffe0f0","#ff9ac8","#c85a98"])},cabin(e,f,c){Kt(e,c,uf,()=>Mf(e,f,24,46,"#ffffff",52)),M1(e,f,180,41,"#c8d4e8",26);for(let t=0;t<J(8);t++){
let o=x+I(m(t)*(O-x)+f*(.3+m(t+1)*.5),O-x);if(!(Math.sin(f/11+t*2)<0))for(let r=0;r<6;r++){let s=(r<1||r>4?11:r===2?23:17)-v*.2;for(let i=0;i<s;i++)e.put(o+r,e0()+Math.sin((o+r)/26+
3)*7-i,"#b8ffdc"+(i<s*.3?"34":i<s*.7?"22":"12"))}}for(let t=0;t<J(34);t++){let o=I(f/(40+m(t)*40)+m(t+5),1);e.rect(nt(m(t+8))+Math.sin(o*9+t)*4,o*104,t%4?1:2,t%4?1:2,"#ffffffd0")}}},
Y4={cobble(e,f){je(e,f,97,78,9,2.3,15),e.wood(96,76,20,4,"#5a3420"),Df(e,f,5,[98,70,16,12],["#fff0a8","#ffb04a","#ff6a2a"]);for(let c=0;c<4;c++){let t=I(f/16+c/4,1);e.rect(-21+c*4,
67-t*12,t<.5?2:1,t<.5?2:1,t<.6?"#9affa0":"#6ae07a80")}if(I(f,5)<2)for(let[c,t]of[[89,30],[94,33]])e.put(c,t-1,"#fff6c8")},rollo(e,f){let c=I(f,16);c<9&&e.rect(103+c,c<5?38:43,2,1,"\
#ffffff"),I(f,8)<4&&e.rect(119,48,3,1,"#ffffff");let t=I(f/5,26);t<8&&e.ell(56+t*3,24,2,1,"#ffffffc0");for(let o=0;o<2;o++)I0(e,f,o,[20,18,100,70],["#7cc45a","#5aa848"])},bruno(e,f){
for(let c=0;c<4;c++){let t=I(f/(30+c*7)+c/4,1);e.rect(80-t*17+.5,19+t*28+Math.sin(t*9+c)*2,1,1,"#ffc0d0")}for(let c=0;c<3;c++)w1(e,f,145+c*3,64,13,c,"#ffffff")},gus(e,f){let c=I(f,
60),t=c<26?2:c<32?1:0;[[29,"#ff5a4a"],[38,"#ffc93c"],[47,"#5fe07a"]].forEach(([o,a],r)=>{e.ell(-14.5,o,3.4,3.4,r===t?a:k(a,"#20242e",.62)),r===t&&e.rect(-16,o-2,2,1,"#ffffff")})},moby(e,f){
for(let[c,t,o]of[[38,"#ffb23e",0],[74,"#ff8fa0",9]]){let a=Math.sin(f/9+o),r=Math.cos(f/9+o)<0;e.art(c-2+a*4,33+Math.sin(f/5+o)*1.5,r?[".ff.f","fkfff",".ff.f"]:["f.ff.","fffkf","f.\
ff."],{f:t,k:S});for(let s=0;s<2;s++)e.put(c+5-s*9+Math.sin(f/4+s),40-I(f/3+s*6+o,13),"#d8f6ff")}I(f,20)<3&&e.rect(27-I(f,20)*5,60+I(f,2),1,1,"#ffffff")},brick(e,f){je(e,f,100,79,7,
2.5,11),Df(e,f,4,[99,74,16,10],["#fff0a8","#ffb04a","#ff6a2a"])},nimbo(e,f){for(let[c,t]of[[5,1],[23,40],[-13,71]])for(let o=0;o<8;o++)for(let a=0;a<2;a++)m(t+o*3+a+Math.floor(f/2+
m(o+a))*17)>.55&&e.rect(c+10+a*2,29+o*6.4+2,1,1,"#1c2032");I(f,34)<2&&e.rect(104,41,8,2,"#132a4a"),I(f,40)<3&&(e.rect(149,63,1,2,"#ffffff"),e.rect(148,65,1,2,"#ffffff"))},noodle(e,f){
let c=Math.floor(f/2)%30;d1.forEach(([,o],a)=>{let r=c-(a<2?2:13);if(r<0||r>8)return;let s=r/8*3,i=Math.min(2,Math.floor(s)),[n,l]=[0,1].map(h=>o[i][h]+(o[i+1][h]-o[i][h])*(s-i));e.
rect(n-.5,l-.5,2,2,"#ffffff")});let t=I(f,60)/60;for(let o=0;o<5;o++)for(let a=0;a<8;a++){let r=m(a*5+o*11)<t*1.25,s=Math.hypot(a-5,o-1.5)<1.3;e.rect(113+a*2,49+o*2,2,2,r?s?"#fff0c\
0":o>2?"#e0a080":"#6a5ab0":["#64b5f6","#ff7a7a","#ffd24a","#7fcf8d","#b39ddb","#5b5678"][Math.floor(m(a+o*9+Math.floor(f/2)*3)*6)])}for(let o=0;o<2;o++)w1(e,f,118+o*5,37,9,o,"#ffff\
ff");m(Math.floor(f/2))>.7&&e.rect(4,15,2,3,"#7a5a4a")},nook(e,f){let c=18+Math.round(Math.sin(f/3)*2);e.line([[18,43],[c,60]],"#c99b3e"),e.part(t=>t.ell(c+.5,63,2.5,2.5,"#ffd45e"),
"#6b4a18"),I(f,6)<3&&e.rect(99,53,2,1,"#0d1a14")}};for(let[e,f]of Object.entries(Y4))p1["room:"+e]=(c,t,o)=>{c.ox+=ke,f(c,t,o),c.ox-=ke};var V4={spring:{far:"#a4cfd0",near:"#8fd08c",leaf:"#f2a4c0",top:"#93d66c",dots:["#ffffff","#fff3a8","#ffb0cc"]},summer:{far:"#93c8d0",near:"#74c27c",leaf:"#4aa45c",top:"#8ed262",dots:[
"#ffe06b","#ffffff","#ff8a7a"]},autumn:{far:"#cdb3a6",near:"#d9a35d",leaf:"#e07b35",top:"#e0b863",dots:["#c4532f","#e8902f","#a8432c"]},winter:{far:"#9dc1e2",near:"#b4d2e6",leaf:"#\
3a8274",top:"#f2f9ff",dots:["#ffffff","#b3cfe8","#ffffff"]}},J4="#1c1e52";function Ee(e,{season:f="summer",dark:c=!1,up:t,down:o}={}){let a=D(e,t,o),r=(p,g=.6)=>c?k(p,J4,g):p,s=V4[f],
i=f==="winter";B(a,c?["#101238","#181a48","#242760","#353a78","#4b5090"]:i?["#8fbde6","#a8cfee","#c2dff4","#dcedf8","#eff6fa"]:["#5fb0ec","#7fc2f1","#a2d4f5","#c6e6f9","#e4f3f8"],76);
let n=30+Math.round(v*.45);if(c){Q(a,60,56,["#ffffff","#a9adea","#6d71b8"],61);for(let p=-7;p<=7;p++)for(let g=-7;g<=7;g++)g*g+p*p<=54&&(g-4)**2+(p+3)**2>38&&a.put(132+g,n+p,"#fff0\
c2")}else a.ell(132,n,12,12,"#fff8d040"),H(a,132,n,7,"#fff3b5"),H(a,131,n-1,5,"#fffce4");let l=c?["#5a5e9c","#4c508e","#40447e","#363a70"]:["#ffffff","#ffffff","#e6f1fa","#c6def2"];
Z(a,l),W(a,[[34,40,5],[43,36,7],[53,38,6],[62,41,4],[26,42,3]],l,44),W(a,[[96,30,3],[103,28,5],[111,30,4]],l,33),W(a,[[172,48,4],[180,45,6],[189,47,5]],l,51);let h={seed:4,haze:["#\
ffffff",60],at:p=>r(p,.66),to:84};Gt(a,{...h,tops:tf(4,34-v*.28,58,1.05),base:76,c:k(s.far,"#ffffff",.2),cap:i?.8:.44}),Gt(a,{...h,seed:9,tops:tf(9,20-v*.12,43,1.1),base:80,c:k(s.far,
"#5a78a0",.22),snow:i?"#ffffff":null});let d=(p,g,y,j,E)=>{for(let A=x;A<O;A++){let R=Math.round(g-N(A,p,j)*y);for(let U=R;U<P;U++){let L=nf(A*.6,U*2,p,7)+(q(A,U)-.5)*.16;a.put(A,U,
U===R?k(E,"#ffffff",c?.16:.4):L>.62?k(E,"#ffffff",.14):L<.34?k(E,"#205060",.13):E)}}};d(4,80,16,40,r(k(s.near,s.far,.45))),d(9,84,11,34,r(s.near));let b=74,u=Math.round(80-N(b+8,9,
34)*8);a.block(b+14,u-25,4,10,r("#a5685a"),r(S,.1)),a.rect(b+14,u-22,4,1,r("#7c4a44")),a.rect(b+14,u-25,4,1,r(i?"#ffffff":"#c88a78")),$f(a,b,u-11,22,12,r("#f6ead6"),{seed:3,foot:r(
"#a89a92")}),a.part(p=>{let[g,y,j]=T(i?"#dce9f6":"#cc6248").map(E=>r(E));for(let E=0;E<10;E++)for(let A=-3+(9-E)*.75;A<25-(9-E)*.75;A++)p.put(b+A,u-20+E,i?E>7?r("#a84a3a"):m(A*3+E)>
.86||A>15?y:r("#ffffff"):E%3===2||I(Math.round(A)+E/3*2,4)<1?g:E<4?j:y)},r(S,.1)),a.block(b+4,u-8,5,5,c?"#ffd87a":"#8fd0ea",r(S,.1)),a.rect(b+6,u-8,1,5,r("#fff8e8")),a.rect(b+4,u-6,
5,1,r("#fff8e8")),a.block(b+14,u-8,5,9,r("#7a4a38"),r(S,.1)),a.rect(b+14,u-8,2,9,r("#a86a4c")),c&&a.glow(b+6,u-6,12,9,"#ffc060",.7);for(let p=x-I(x,11);p<O;p+=11){let g=Math.round(
85-N(p,9,34)*8);a.rect(p,g-7,2,8,r("#a47c58")),a.rect(p,g-7,1,8,r("#d0a87c")),i&&a.rect(p,g-8,2,1,r("#ffffff"));let y=Math.round(85-N(p+11,9,34)*8);for(let j of[5,2])a.line([[p+2,g-
j],[p+11,y-j]],r("#bc926a"))}let M=(p,g,y,j)=>{i?(a.rect(p-1,g-4,3,5,r("#5f4436")),a.part(E=>{let A=Math.round(y*2.5);for(let R=0;R<A;R++){let U=R%7*.55+R/A*y*.72;for(let L=-U;L<=U;L++)
E.put(p+L,g-3-A+R,r(R%7<2?L<U*.4?"#ffffff":"#c8dcee":L<0?s.leaf:k(s.leaf,"#17334a",.4)))}},r(S,.1))):(a.part(E=>{for(let A=0;A<y*1.1;A++){let R=2+(A<2?1:0)+(y>11?1:0);for(let U=-R;U<
R;U++)E.put(p+U,g-1-A,r(m(U*5+(A>>1))>.78?"#6a4432":U<-R+2?"#b88460":U>R-2?"#6a4432":"#8a5c40"))}}),a.part(E=>ot(E,p+.5,g-y*1.6,y,r(s.leaf),j),r(k(s.leaf,S,.75),.4)))},w=Math.round(
-v*.13);M(38,86,8,8),M(12,89,14+w,3),M(156,86,8,11),M(182,89,15+w,5);for(let p=x-I(x,47)+8;p<O;p+=47)(p<-4||p>198)&&M(p,87,9+m(p)*5+w/2,p);for(let p=x;p<O;p++){let g=Math.round(88+
N(p,15,30)*2);for(let y=g;y<P;y++){let j=(y-g)/16+(q(p,y)-.5)*.2,E=i?j<.35?"#ffffff":j<.75?"#e6f1fa":"#cfe2f2":j<.3?s.top:k(s.top,"#2f7a3c",j<.72?.16:.3);a.put(p,y,r(y===g?k(s.top,
"#ffffff",.45):f==="autumn"&&j>=.3?k(s.top,"#9a6a34",j<.72?.2:.36):E)),!i&&m(p*2.7+y*19)>.97&&a.rect(p,y-1,1,2,r(k(s.top,"#2f6a34",.45)))}}if(i)ff(a,14,92,P-2,r("#ffffff"),r("#b8d0\
e8"),{seed:3});else{let p=s.top;Ft(a,46,91,P-1,[k(p,"#1f5a34",.5),k(p,"#2f7a3c",.24),k(p,"#fdffd0",.45)].map(g=>r(g)),{seed:5})}for(let p=0;p<J(24);p++){let g=nt(m(p+21)),y=93+m(p+
31)*10,j=r(s.dots[p%3],.4);i||f==="autumn"?a.rect(g,y,2+p%2,1,j):(a.rect(g-1,y,3,1,j),a.rect(g,y-1,1,3,j),a.put(g,y,r("#f0a030",.4)))}return!c&&!i&&X(a,P-1,1,k(s.top,"#2f6a34",.4)),
a}var Hf=e=>60-Math.max(0,152-e)**1.7*.034-Math.max(0,e-166)*.03,Ie=e=>120+Math.max(0,e-50)**1.5*.085,Oe=["#a88460","#8c6c52","#7a5c4a","#664c42"],Q4=(e,f,c,t,o)=>{for(let a=f;a<=c;a++){
let r=Math.round(Hf(a));for(let s=r;s<96;s++){if(a<t(s)||a>o(s))continue;let i=s-r,n=Math.floor(i/4),l=m(n*7+Math.floor((a+n*9)/17)),h=i%4===3||I(a+n*9,17)===0,d=i<2?"#d0aa7c":h?"#\
4a3838":Oe[Math.min(3,Math.floor(l*1.6+i/15))];i>9&&i<13&&(d=i===12?"#4a3838":i===10?"#c89a5c":"#a87a48"),!h&&i%4===0&&i>2&&(i<9||i>13)&&(d=k(d,"#e0c498",.22)),i>26&&m(a*1.7+s*3)>.72&&
(d="#5a7a58"),e.put(a,s,k(d,"#2a6a9c",.12))}}},Wf=(e,f,c,t)=>{for(let o=0;o<t;o++){let a=m(f*3+o)**2*9+1;for(let r=0;r<a;r++)e.put(f+o+(r>4?1:0),c+r,r<1?"#8ac86a":o%2?"#3f8a58":"#5\
aa860")}};function Z4(e,f){let c=h=>k(h,"#2a6a9c",.12),[t,o,a,r]=T(c("#8a6a50")),s=Math.min(6,6+Math.round(v*.4)),i=h=>163+Math.round((60-h)/7),n=(h,d,b,u)=>{for(let M=d;M<b;M++){let w=i(
M);h.rect(w,M,u,1,o),h.put(w,M,r),h.put(w+1,M,a),h.put(w+u-1,M,t)}};for(let h=0;h<4;h++)e.line([[146+h*4,Hf(146+h*4)],[i(s+16)+1,s+16]],"#4c5c74");for(let h=s+24;h<57;h+=5){let d=(h-
s-16)/(58-s-16),b=i(s+16)+1;e.rect(b+(146-b)*d,h,Math.max(1,12*d),1,"#4c5c74")}let l=s+9;e.part(h=>{for(let d=-13;d<15;d++){let b=15+N(d+40,6,6)*17-(d>4?(d-4)*1.4:0);for(let u=0;u<
b;u++)m(Math.floor((d+40)/3)*3+Math.floor(u/4)*7)>.9&&u>5||h.put(i(l)+1+d,l+2+u,I(d+40,7)===0?"#8cb0c4":I(d+40,7)<3?"#cfe2e6":"#b0ccd6")}},"#2c4a68"),e.part(h=>n(h,s,62,4)),e.part(
h=>{h.rect(i(l)-15,l,34,2,o),h.rect(i(l)-15,l,34,1,r)});for(let[h,d]of[[0,2],[2,3],[3,1]])e.rect(i(s)+h,s-d,1,d,r);if(e.part(h=>{for(let d=0;d<27;d++)h.rect(124-d,50-Math.round(d/3),
1,3,d>24?r:o),h.put(124-d,50-Math.round(d/3),r)}),f>16&&e.part(h=>{let d=u=>Math.round(u<238?63+(u-216)*.05:u<252?52-(u-238)*.12:41-(u-252)*.16),b=u=>276-Math.max(0,u-58)**1.5*.06;
for(let u=216;u<280;u++){let M=d(u);for(let w=M;w<96;w++){if(u<217+N(w,7,4)*15-(w<70?2:0)||u>b(w))continue;let p=w-60-Math.round((u-216)*-.07),g=Math.floor(p/4),y=m(g*7+Math.floor(
(u+g*9)/17)),j=I(p,4)===3||I(u+g*9,17)===0,E=w-M<2?"#d0aa7c":j?"#4a3838":Oe[Math.min(3,Math.floor(y*1.6+Math.max(0,p)/15))];p>9&&p<13?E=p===12?"#4a3838":p===10?"#c89a5c":"#a87a48":
!j&&I(p,4)===0&&w-M>2&&(E=k(E,"#e0c498",.22)),!j&&m(u*2.1+w*5)>.94&&(E="#5c4640"),w>86&&m(u*1.7+w*3)>.72&&(E="#5a7a58"),u>b(w)-2&&(E="#c89a5c"),h.put(u,w,c(E))}}}),f>16){for(let[h,
d,b]of[[224,238,62],[240,252,51],[254,274,39]]){for(let u=h;u<d;u+=4)m(u+2)>.2&&e.block(u,b-5-(u-h)*.12,1,5,c("#a88460"));for(let u=h;u<d;u++)m(Math.floor(u/5))>.18&&e.rect(u,b-6-Math.
round((u-h)*.12),1,2,c("#c89a5c"))}e.block(253,48,21,2,c("#d8a860")),e.block(253,61,21,2,c("#d8a860"));for(let h of[255,262,269])e.block(h,51,5,9,c("#e0b870")),e.rect(h+1,52,3,7,"#\
16304c"),h!==262?(e.rect(h+2,52,1,7,c("#e0b870")),e.rect(h+1,55,3,1,c("#e0b870")),e.put(h+1,53,"#6ab4d8")):e.rect(h+1,57,1,2,"#6ab4d8");for(let h of[241,256])e.block(h,76,7,6,c("#b\
08a5c")),e.rect(h+1,77,5,4,h>250?c("#7a5c4a"):"#142640"),h>250&&e.rect(h+3,77,1,4,c("#4a3838"));for(let h=80;h<94;h++)for(let d=224;d<240;d++){let b=Math.hypot((d-232)/7,(h-87)/6)+
(m(Math.floor(h/2)*3+(d>232?9:0))-.5)*.36;b<=1&&e.put(d,h,b>.82?"#3a2c34":I(d,5)<2?"#3c4a5c":"#122238")}e.block(276,38,2,8,c("#8c6c52")),e.block(275,32,5,6,c("#e8c46a")),e.rect(276,
33,3,4,"#2c5878"),e.block(272,76,6,19,c("#7a5c4a")),e.rect(272,76,2,19,c("#a88460"));for(let h of[80,88])e.rect(270,h,7,2,c("#5a6474"));Wf(e,240,53,9),Wf(e,258,64,11),Wf(e,226,64,8);
for(let h=214;h<288;h++){let d=3+N(h,9,12)*6*Math.min(1,(h-213)/14,(288-h)/14);for(let b=Math.round(96-d);b<97;b++)e.put(h,b,b<97-d?"#f4ecc0":m(h*3+b*5)>.8?"#ecdca8":"#d2c498")}}for(let h=0;h<
4;h++){let d=182+h*7,b=64+h*5+Math.round(m(h+3)*5);e.part(u=>{for(let M=b;M<96;M++){let w=d+Math.round(((96-M)/34)**2*5);u.rect(w,M,3,1,c("#8c6c52")),u.put(w,M,c("#c8a47a")),u.put(
w+2,M,c("#5c4640"))}})}e.part(h=>{Q4(h,118,188,Ie,d=>176+N(d,11,5)*13-(d<66?2:0)-(d>84?3:0));for(let d=47;d<95;d++){let b=Math.floor(Ie(d));h.rect(b-1,d,3,1,c("#5c4640")),h.put(b-1,
d,c("#c8a47a"))}});for(let h=128;h<176;h+=6){let d=Math.round(Hf(h));h===158||h===164||e.block(h,d-5,1,4,c("#a88460"))}for(let h=127;h<156;h++)e.rect(h,Math.round(Hf(h))-7,1,2,c(h%
9?"#c09a70":"#8c6c52"));for(let h of[134,148]){let d=Math.round(Hf(h+3))+16;e.block(h,d,7,6,c("#b08a5c")),e.rect(h+1,d+1,5,4,"#142640")}e.block(133,Math.round(Hf(137))+11,9,3,c("#8\
c6c52"));for(let h=74;h<90;h++)for(let d=158;d<176;d++){let b=Math.hypot((d-167)/8.5,(h-82)/7.5)+(m(Math.floor(h/2)*3+(d>167?9:0))-.5)*.34;b>1||e.put(d,h,b>.84?"#3a2c34":I(d,6)<2&&
h>75?"#3c4a5c":"#122238")}e.part(h=>h.art(112,50,["..yyy..y",".ywyyyyy","ykyyyoyo",".yyyooyy","..ooo..o"],{y:"#ffd45e",w:"#fff2b8",o:"#d8922a",k:S})),Wf(e,139,57,11),Wf(e,165,60,14),
Wf(e,i(l)-13,l,9);for(let h=134;h<214;h++){let d=3+N(h,9,12)*6*Math.min(1,(h-133)/14,(214-h)/14);for(let b=Math.round(96-d);b<97;b++)e.put(h,b,b<97-d?"#f4ecc0":m(h*3+b*5)>.8?"#ecdc\
a8":"#d2c498")}}function Ae(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#5fd0e0","#45b8d8","#339dcc","#2a82bc","#256aa8","#205694","#1c4680"],92,v);for(let r=Math.floor((x-40)/38);r<O/
38+2;r++){let s=24+r*38+m(r+2)*9,i=4+m(r+5)*8;for(let n=v;n<86;n++)for(let l=0;l<i+(n-v)*.06;l++)t.put(s+l-Math.round(n*.22),n,n<30+v*.4?"#d8fff440":n<60?"#d8fff42a":"#d8fff414")}for(let r=0;r<
(O-x)/9;r++){let s=x+r*9+m(r+2)*7,i=m(r+9)>.6;if(m(Math.floor(r/4)+5)>.62)continue;let n=24+m(r+4)*26+v*(.35+m(r+7)*.55),l=i?"#2a7c92":"#2f86a8";for(let h=Math.round(n);h<92;h++){let d=s+
Math.sin(h/13+r)*2.2;t.put(d,h,l),i&&t.put(d+1,h,k(l,"#205694",.4)),I(h+r,7)<3&&t.rect(I(h+r,14)<7?d+1:d-3+(I(h+r,7)===0?1:0),h,I(h+r,7)===1?4:3,1,i?"#38949c":l)}}let o=(r,s,i,n,l)=>{
for(let h=x;h<O;h++){let d=Math.round(s-N(h,r,n)*i),b=N(h+3,r,n)-N(h-3,r,n);for(let u=d;u<P;u++){let M=u-d,w=b*2.2+(N(h+M*.5,r+3,7)-.5)*1.5+(N(M-h*.2,r+6,5)-.5)*.8-M*.012;t.put(h,u,
M<1?k(l,"#9fe8f0",.36):w>.42?k(l,"#7fd0e8",.2):w<-.4?k(l,"#0c2c60",.34):l)}if(m(h*2.3+r)>.72)for(let u=1;u<2+m(h+r)*5;u++)t.put(h+(u>3?1:0),d-u,k(l,"#3fae9c",.4))}};o(5,84,34,24,"#\
24629e"),o(12,90,26,17,"#1f528c");for(let r=x;r<O;r++){let s=Math.round(87+N(r,8,26)*4);for(let i=s;i<P;i++){let n=Math.sin(r/7+(i-s)*1.7+N(r,3,20)*5),l=(i-s)/17;t.put(r,i,i===s?"#\
f4ecc0":n>.72?"#ecdca8":n<-.8?"#a89c88":l<.4?"#d2c498":"#c0b48e"),m(r*4.1+i*5.3)>.985&&t.put(r,i,"#fff8dc")}}Yt(t,26,90,P-2,"#a89a88",{seed:3}),Z4(t,e),F(t,158,100,30),t.part(r=>{r.
rect(147,82,21,7,"#8a5434"),r.rect(147,82,21,1,"#c88a54"),r.rect(148,83,19,5,"#3a2430");for(let s of[147,157,167])r.rect(s,82,1,7,"#e8c46a")}),t.part(r=>{for(let s=0;s<17;s++)for(let i=0;i<
3+Math.sin(s/16*Math.PI)*3;i++)r.put(149+s,91-i,m(s*3+i*5)>.6?"#fff0a8":m(s+i*7)>.4?"#ffc93c":"#d8922a")}),t.wood(147,91,21,9,"#a5683f",4);for(let r of[148,166])t.rect(r,91,2,9,"#e\
8c46a");t.block(156,92,3,4,"#ffe27a"),t.put(157,94,S);let a=(r,s,i,n)=>{let[l,h,d,b]=T(n),u=(M,w,p,g,y,j)=>{let E=Math.abs(g),A=Math.sign(g),R=w,U=p;for(let L=0;L<E;L++)R=w+A*L,U=p-
Math.round((L/E)**2*E*.7),M.rect(R,U-1,1,j+1,h),M.put(R,U-1,d),M.put(R,U+j-1,l);for(let L=0;L<y;L++){let C=R-(j>>1);L<y-1?(M.rect(C,U-L,j,1,h),M.put(C,U-L,d),M.put(C+j-1,U-L,l)):M.
rect(C+(j>2?1:0),U-L,j>2?j-2:j,1,b),L===y-2&&M.rect(C,U-L,j,1,d)}};t.part(M=>{u(M,r,s-i*.5,-i*.34,i*.26,3),u(M,r,s-i*.3,i*.42,i*.3,3),u(M,r,s-i*.66,i*.2,i*.3,3),u(M,r-i*.2,s-i*.56,
-i*.24,i*.1,2),u(M,r,s,0,i,4);for(let w=0;w<3;w++)M.rect(r-2-(w>>1),s-2+w,5+w,1,h);for(let w=4;w<i-3;w+=5)M.put(r-1+w%2,s-w,b)})};if(F(t,26,98,46),a(15,97,36,"#f0648c"),a(42,97,23,
"#ff9a4a"),t.part(r=>{let[s,i,n,l]=T("#b45ae0");for(let h=0;h<12;h++){let d=Math.sqrt(1-(1-(h+1)/12)**2)*10;for(let b=-d;b<=d;b++)r.put(29+b,86+h,(Math.round(b)+h%3)%4===0?s:b<-d*.5?
l:b<0?n:i)}}),e>16){F(t,-36,98,34),a(-52,97,28,"#f0b848");for(let[r,s,i]of[[-38,26,7],[-29,18,7],[-45,13,6]])t.part(n=>{let[l,h,d]=T("#8a6ae0");for(let b=0;b<s;b++)for(let u=0;u<i;u++)
n.put(r+u,97-b,u<2?d:u>i-3?l:b%4?h:k(l,h,.5));n.rect(r,97-s,i,1,"#c8b0ff"),n.rect(r+1,98-s,i-2,1,"#3a2470")})}return F(t,59,98,18),t.part(r=>{for(let s=0;s<8;s++)for(let i=0;i<10-Math.
abs(s-3.5);i++)r.rect(51+s*2.2+Math.sin(i/2+s)*.8,96-i,2,1,i>6-Math.abs(s-3.5)?"#ffe0f0":s%2?"#f07ab8":"#c8509c")},"#4a1c48"),t.part(r=>r.art(118,98,["...r...","...r...","rrryrrr",
".ryyyr.","..rrr..",".rr.rr."],{r:"#ff7a5a",y:"#ffb48a"}),"#8a3a34"),t}var g1={};Ff(g1,{bay:()=>rc,burning:()=>cc,island:()=>ac,nightsea:()=>sc,pines:()=>lc,prairie:()=>nc,savanna:()=>tc,skyline:()=>ec,sunsea:()=>fc,wetstreet:()=>oc});function tc(e,{up:f,down:c,on:t=1}={}){let o=D(e,f,c);B(o,["#e8606a","#f27a5e","#f8985a","#fcb560","#fed07a","#ffe6a0"],80);let a=Math.round(98-41*t);H(o,70,a,23,"#fed07a"),H(o,70,
a,19,"#ffe9a6"),H(o,70,a,15,"#fffbe0"),Yf(o,[[112,27,30],[58,24,22],[128,44,26],[20,36,28],[150,30,30]],["#ffc7a0","#f8a070"]),Z(o,["#ffd0a8","#fcae88","#f0887a","#d86a78"]);let r=(i,n,l,h)=>{
for(let d=x;d<O;d++){let b=Math.round(i-N(d,n,46)*5);for(let u=b;u<P;u++)o.put(d,u,u===b?h:l)}};r(79,3,"#d89a62","#f0bc80");let s=(i,n,l,h,d)=>{for(let b=0;b<9*l;b++)o.rect(i+Math.
sin(b/4)*l,n-b,Math.max(1,Math.round(1.6*l)),1,h);for(let b of[-1,1])for(let u=0;u<7*l;u++)o.rect(i+b*u*.9,n-7*l-u*.6,l>.8?2:1,1,h);l<.8?(o.ell(i,n-11*l,9*l,1.6,d),o.ell(i+1,n-13*l,
6*l,1.2,k(d,"#ffe0a0",.3))):ot(o,i+1,n-14*l,11*l,d,i,.26),l>.8&&ot(o,i-3*l,n-11*l,8*l,k(d,"#4a3020",.2),i+3,.22)};for(let[i,n]of[[86,.5],[123,.55],[24,.6],[172,.6]])s(i,79,n,"#a86c\
44","#a8904e");r(86,8,"#c07f42","#dca058");for(let[i,n]of[[49,1.15],[137,1.45],[8,1.2],[184,1]])s(i,86,n,"#5c3a2c","#76843a");return r(94,5,"#a4642e","#c4823e"),Ft(o,34,87,P-1,["#7\
e4a24","#d89a4a","#f0c070"],{seed:6}),o}function fc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#5a4a9a","#8a5aa2","#c06a98","#ee8484","#fca878","#ffd08a"],72),Q(t,12,12,["#ffe8f0","#\
c8a8d8","#a088c8"],5),H(t,76,62,19,"#ffc07c"),H(t,76,62,15.5,"#ffe0a0"),H(t,76,62,12,"#fff8dc");let o=["#ffd8c0","#f8b0a8","#c888b0","#9470ac"];return Z(t,o),W(t,[[122,44,5],[130,40,
8],[141,42,7],[150,46,5],[114,47,4]],o,50),W(t,[[40,34,4],[48,31,6],[56,34,5]],o,38),W(t,[[180,40,6],[189,37,8],[12,48,6],[21,45,7]],o,52),ef(t,72,["#e08a86","#b0709a","#7a5a9c","#\
54508e","#3c4480"],["#ffd0a0","#c890b8"],.84),If(t,76,73,"#ffe8b4",6),t}var O0=(e,f,c,t,o,a,r,s,{edge:i,roofs:n,sx:l,sy:h}={})=>{let d=0,b=97-Math.round(a/2);for(;b>x;)b-=Math.round(
a*(.7+m(--d*3+f)*.7));for(;b<O;d++){let u=Math.round(a*(.7+m(d*3+f)*.7)),M=Math.round(t+m(d*5+f)*(o-t)),w=c-M;e.rect(b,w,u,P-w,r),e.rect(b,w,u,1,i||k(r,"#ffffff",.25)),e.rect(b,w,1,
M,k(r,"#ffffff",.14)),e.rect(b+u-1,w,1,M,k(r,S,.35));let p=m(d*11+f);if(n){if(p>.7)e.rect(b+u/2,w-8,1,8,r),e.put(b+u/2,w-9,"#ff5a6e");else if(p>.4)for(let g=0;g<3;g++)e.rect(b+1+g*
2,w-1-g*2,u-2-g*4,2,r)}ee(e,b,w,u,M,s,r,f+d,l,h),b+=u}};function ec(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#0f1236","#171b4a","#22265e","#323072","#4c3c84","#6e4c90"],92),Q(t,44,
60,["#ffffff","#a8b0ea","#6a72b8"],9);for(let[o,a,r]of[[62,-.42,5],[136,.46,5],[172,-.3,5],[18,.36,5]])for(let s=0;s<95-v;s++){let i=1+s*r/60;for(let n=-i;n<=i;n++)q(Math.round(o+a*
s+n),95-s)>.35+s/220&&t.put(o+a*s+n,95-s,"#c8d4ff30")}return t.ell(131,34,13,13,"#c8b0f028"),H(t,131,34,9,"#fff0c0"),H(t,130,33,7,"#fffbe2"),t.rect(132,36,2,2,"#ecd49a"),t.rect(127,
31,2,1,"#ecd49a"),W(t,[[52,47,4],[60,44,6],[69,46,5]],["#8a7cc0","#6458a0","#4a4488","#383674"],50),W(t,[[112,56,4],[120,53,6],[130,55,5]],["#8a7cc0","#6458a0","#4a4488","#383674"],
59),O0(t,4,92,12,34,11,"#3f3a7c","#d8a0c0",{roofs:1,sy:4}),O0(t,21,97,8,24,15,"#2a2a5e","#ffcf7a",{roofs:1}),t}function cc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#3a2450","#5e2c5\
a","#8e3a58","#c25250","#ea7a4c","#ffb060"],88);let o=["#8a5468","#6a4260","#4e3454","#3a2a48"];for(let[a,r]of[[66,1],[148,3],[16,5],[186,7]])for(let s=0;s<9-v/7;s++){let i=74-s*7,
n=a+s*3.4+(m(s+r)-.5)*6,l=3+s*.8;W(t,[[n,i,l],[n+l,i-2,l*.8],[n-l*.8,i+1,l*.7]],o,999)}O0(t,6,88,10,32,12,"#6e3a5c","#ffb878",{roofs:1,sy:4,edge:"#c8687a"}),O0(t,13,95,6,20,17,"#47\
2a4c","#ffd070",{roofs:1,edge:"#9a4a66"});for(let a=93;a<P;a++)for(let r=x;r<O;r++)t.put(r,a,a===93?"#7a6478":m(r*3+a*17)>.93?"#4a3a52":"#54445c");for(let a=97-Math.ceil((97-x)/16)*
16;a<O;a+=16)t.rect(a,99,8,1,"#e8c878");return t}function oc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#141a38","#1c2548","#26325a","#33426c"],60),W(t,[[40,26,7],[54,22,9],[70,25,8],
[84,28,6]],["#4a5a86","#3c4a76","#303c66","#263058"],32),W(t,[[118,22,7],[132,19,9],[146,23,7]],["#4a5a86","#3c4a76","#303c66","#263058"],28);let o=(i,n,l,h,d,b)=>{t.part(u=>{u.rect(
i,l,n,87-l,h);for(let M=l+2;M<86;M+=4)for(let w=M%8/2;w<n;w+=7)u.rect(i+w,M,4,1,k(h,S,.14));u.rect(i,l,n,2,k(h,"#c0d0ff",.3)),u.rect(i+n-2,l,2,87-l,k(h,S,.3))});for(let u=i+4;u<i+n-
6;u+=9)for(let M=l+6;M<62;M+=12){let w=m(u*3+M)>.45;t.rect(u-1,M-1,7,9,S),t.rect(u,M,5,7,w?b:"#2a3560"),t.rect(u+2,M,1,7,k(h,S,.4)),w&&t.rect(u,M,5,1,"#fff6d0"),t.rect(u-1,M+8,7,1,
k(h,"#c0d0ff",.4))}t.rect(i+3,71,n-6,16,S),t.rect(i+4,72,n-8,14,b),t.rect(i+4,80,n-8,6,k(b,"#a05a3a",.5));for(let u=i+9;u<i+n-5;u+=8)t.rect(u,72,1,14,S);t.part(u=>{for(let M=0;M<5;M++)
for(let w=-M*.4;w<n-2+M*.4;w++)u.put(i+1+w,67+M,Math.floor((w+40)/3)%2?"#e8e4ee":d)})},a=[[32,25,"#5a4a70","#c8485a","#ffd88a"],[30,32,"#3f5a78","#3f9a86","#ffe2a0"],[34,21,"#6a465\
8","#d8883c","#ffd88a"]],r=82,s=0;for(;r>x;)r-=a[I(--s,3)][0];for(;r<O;s++){let[i,n,l,h,d]=a[I(s,3)];o(r,i,n,l,h,d),r+=i}for(let i=87;i<P;i++)for(let n=x;n<O;n++){let l=t.data.slice(
((87-(i-87)*2-1+t.oy)*t.w+Math.round(n)+t.ox)*4),h=l[0]>200&&m(Math.floor(n/2)+i*9)>.3;t.put(n,i,i===87?"#8a94b8":i===90?S:h?i<90?"#c8a878":"#a88a78":i<90?"#4e5a80":m(Math.floor((n+
i*7)/6)+i*3)>.84?"#5a6a98":"#303a60")}return t}function ac(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#3f9ee8","#56b0f0","#74c2f5","#98d5f8","#bfe7fa","#def4f8"],72);let o=["#ffffff",
"#ffffff","#dff0fb","#b9dcf2"];return Z(t,o),W(t,[[52,48,5],[61,44,8],[72,46,7],[80,50,4],[44,51,4]],o,53),W(t,[[104,28,4],[112,25,6],[121,28,5]],o,31),W(t,[[166,44,5],[175,40,8],[
186,43,7],[12,34,5],[20,31,7]],o,48),ef(t,72,["#4fb4dc","#38a0d2","#2a8cc6","#2078b4"],["#c8f0f8","#7cd0ea"]),t}function rc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#5a9ad8","#7eb4\
e4","#a6cdec","#cfe2ee","#f2e6d8","#ffdcb4"],70);let o=["#ffffff","#fff4ea","#e4e4f0","#c0cee6"];Z(t,o),W(t,[[36,34,5],[45,30,8],[56,32,7],[65,36,4]],o,38),W(t,[[128,26,5],[137,23,
7],[147,26,5]],o,30);let a=(r,s,i,n,l)=>{for(let h=x;h<O;h++){let d=Math.round(s-N(h,r,40)*i);for(let b=d;b<s+1;b++)t.put(h,b,b===d?l:n)}};a(4,72,22,"#a8bcd8","#c4d4e6"),a(11,72,13,
"#7f9cc0","#a0b8d4");for(let r=74;r<122;r+=3){let s=3+Math.round(m(r)*9*(1-Math.abs(r-98)/30));t.rect(r,72-s,3,s,m(r+4)>.5?"#c8d4e8":"#dde4f0"),s>4&&t.rect(r+1,74-s,1,1,"#8aa0c4")}
ef(t,73,["#6aa8cc","#4e92c0","#3a7eb0","#2c6a9e"],["#d8ecf4","#8cc4e0"]);for(let[r,s]of[[30,6],[44,8],[58,6],[140,7],[154,8],[168,6],[8,7],[186,8]])W(t,[[r,73,s*.6],[r+s,72,s*.5],[
r-s,73.5,s*.45]],["#ffffff","#f4f6fa","#dbe4f0","#c4d2e6"],76);return t}function nc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#3c4450","#4c5660","#5f6b6e","#7d8878","#a8a67c","#d4c4\
84"],82);let o=["#7a8490","#626c7a","#4c5564","#3a4250"];for(let a=Math.floor(x/13)*13;a<O+13;a+=13)W(t,[[a,23+m(a)*6,9],[a+7,27+m(a+2)*6,7]],o,999);v<0&&t.rect(x,v,O-x,-v+16,o[3]),
t.rect(x,0,O-x,20,o[3]);for(let a=Math.floor(x/15)*15;a<O+15;a+=15)W(t,[[a+4,17+m(a+7)*5,8]],o,999);t.line([[54,36],[50,46],[55,47],[49,60]],"#fff6c0"),t.line([[55,36],[51,46],[56,
47],[50,60]],"#ffe07a");for(let a=80;a<P;a++)for(let r=x;r<O;r++){let s=I((r-97)/(1+(a-80)*.22),6)<2;t.put(r,a,a===80?"#c8b868":a>93?a===94?"#8a9a4a":"#5f7038":s?"#a8904a":"#c4a858")}
t.part(a=>{for(let r=0;r<24;r++)for(let s of[-1,1])a.put(143+s*(1+r*.16),58+r,"#6a5444");for(let r=4;r<24;r+=6)a.rect(142-r*.14,58+r,3+r*.28,1,"#6a5444");a.ell(143,57,5,5,"#c8ccd0")});
for(let a=0;a<6.2;a+=.785)t.line([[143,57],[143+Math.cos(a)*5,57+Math.sin(a)*5]],"#5a6470");for(let a=97-Math.ceil((97-x)/12)*12;a<O;a+=12)t.rect(a,86,2,8,"#6a5040"),t.rect(a,86,1,
8,"#94745a");return X(t,88,1,"#7c604a"),X(t,91,1,"#7c604a"),Ft(t,30,95,P-1,["#3f5028","#7a8c42","#a8b460"],{seed:4}),t}function sc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#0c1230",
"#121b44","#1b2a5a","#284070","#3c5a88"],80),Q(t,54,60,["#ffffff","#a8c0f0","#6a82c0"],14),t.ell(62,34,13,13,"#a8c0f028"),H(t,62,34,9,"#f4f0d8"),H(t,61,33,7,"#fffdf0"),t.rect(63,36,
2,2,"#d8d0b0"),t.rect(58,32,2,1,"#d8d0b0");let o=["#7c90c0","#5a70a4","#425688","#304272"];W(t,[[108,40,4],[117,37,6],[127,39,5]],o,43),W(t,[[28,56,5],[38,53,7],[48,56,5]],o,60),W(
t,[[160,54,5],[170,51,7],[181,54,5]],o,58);for(let a=x;a<O;a++)for(let r=0,s=N(a,6,34)*11-3;r<s;r++)t.put(a,80-r,"#1c2c54");ef(t,80,["#2c4a80","#223e72","#1a3264","#142856"],["#6a9\
0c8","#3f64a0"]),If(t,62,81,"#d8e0e8",4);for(let a=93;a<P;a++){let r=25+Math.min(a-93,6)*1.1+Math.max(0,a-99)*.25;for(let s=-r-2;s<=r+2;s++){let i=Math.abs(s)-r+N(s,12+(a>>2),5)*4;
i<2&&t.put(97+s,a,i>.6?"#a8c0e0":a===93?"#8a90b0":m((s>>2)*3+a*5)>.72?"#6a7092":"#4c5274")}}return t}function lc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#3f8fe0","#58a4ea","#78b8f\
0","#9ccdf4","#c4e2f8","#e4f2f8"],84);let o=["#ffffff","#ffffff","#e0ecf8","#b8d0ec"];Z(t,o),W(t,[[122,32,5],[131,28,8],[142,31,7],[150,35,4]],o,37),W(t,[[50,42,4],[58,39,6],[66,42,
5]],o,45),Gt(t,{tops:tf(8,26,30,1.4),base:88,to:92,c:"#8fa4c8",seed:3,snow:null});let a=(r,s,i,n)=>{for(let l=0;l<i;l++){let h=(l%5+1.5+l*.42)*.62;for(let d=-h;d<=h;d++)t.put(r+d,s-
i+l,d<-h*.3?k(n,"#c8f0a0",.22):d>h*.4?k(n,S,.3):n)}};for(let r=Math.floor(x/6)*6;r<O+6;r+=6)a(r+m(r)*4,96,15+m(r+3)*9,"#4f8a74");for(let r=Math.floor(x/9)*9;r<O+9;r+=9)a(r+m(r+1)*5,
P,20+m(r+5)*11,"#2f6a4c");return t}var y1={};Ff(y1,{arctic:()=>Uc,backyard:()=>yc,birches:()=>Pc,boardwalk:()=>Cc,canyon:()=>Tc,chimneys:()=>gc,deck:()=>Wc,dishes:()=>bc,dunes:()=>ic,emerald:()=>Ac,halls:()=>jc,heads:()=>vc,
icesea:()=>pc,lists:()=>Ic,loch:()=>wc,maples:()=>Mc,minarets:()=>kc,moonland:()=>mc,north:()=>Oc,oldtown:()=>Sc,pasture:()=>Dc,piste:()=>xc,rainwood:()=>Ec,starry:()=>Rc,stormsea:()=>Nc,
temple:()=>hc,volcano:()=>Lc,wheat:()=>dc});var Lt=(e,f,c,t,o,a,r,s)=>{for(let i=x;i<O;i++){let n=Math.round(f-N(i,c,o)*t);for(let l=n;l<P;l++)e.put(i,l,l===n?r:s&&m(i*3.1+l*7.7+c)>.93?s:a)}},Ct=(e,f)=>{for(let c=Math.floor(
(x-97)/e);97+c*e<O+e;c++)f(97+c*e,c)},Se=(e,f,c,t,o,{snow:a,wide:r=.62}={})=>{for(let s=0;s<t;s++){let i=(s%5+1.4+s*.42)*r;for(let n=-i;n<=i;n++)e.put(f+n,c-t+s,a&&s%5<2&&n<i*.5?n<
-i*.2?"#ffffff":a:n<-i*.3?k(o,"#c8f0c0",.2):n>i*.4?k(o,S,.3):o)}};function ic(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#58b0e8","#7cc2ec","#a8d4e8","#d4e2d4","#f6e4b4","#ffe2a0"],84),
H(t,128,37,13,"#ffeeb0"),H(t,128,37,10,"#fffbe4");let o=(a,r,s,i,n)=>{for(let l=x;l<O;l++){let h=999,d=0;for(let[u,M,w,p]of a){let g=l-u,y=M+(g<0?(-g)**1.12*w:g**1.12*p);y<h&&([h,d]=
[y,g+N(y,u,9)*0])}let b=Math.round(Math.min(h,r+N(l,5,30)*3));for(let u=b;u<P;u++){let M=d>(u-b)*.5-Math.sin((u-b)/7)*2.5&&h<r;t.put(l,u,u===b?n:M?i:I(u+Math.round(N(l,3,22)*9),7)===
0&&m((l>>2)+u)>.35?n:s)}}};return o([[58,60,.3,.42],[112,64,.26,.4],[160,58,.3,.44],[10,62,.3,.4]],75,"#f0c078","#d89a5c","#ffdc9c"),o([[134,71,.2,.36],[40,74,.24,.3]],86,"#e8ae62",
"#c4844a","#ffd48c"),Lt(t,95,9,4,50,"#dc9c52","#f8c87c"),ff(t,18,95,P-1,"#f4c078","#b87c40",{seed:4}),t}function hc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#24285e","#3c3674","#6a\
4a86","#a8648a","#e08a78","#fcb878"],88),Q(t,26,40,["#ffffff","#c8b8f0","#8a7cc0"],7),t.poly([[97,52],[70,86],[124,86]],"#a8607c"),t.poly([[97,52],[106,86],[124,86]],"#7e4a74"),Lt(
t,86,3,3,40,"#c8845c","#f0b078");let o=a=>{let r="#d8a468",[s,i,n,l]=T(r);t.part(d=>{for(let b=24;b<96;b++)for(let u=-7;u<=7;u++)d.put(a+u,b,u<-4?l:u<-1?n:u<4?i:s);for(let b=0;b<12;b++){
let u=13-b*.5;for(let M=-u;M<=u;M++)d.put(a+M,23+b,I(M+40,4)===0?"#2f7f8c":M<-u*.4?"#f0d08c":M<u*.4?"#4aa49a":"#2f6f80")}d.rect(a-9,92,19,5,i),d.rect(a-9,92,19,1,l)});for(let[d,b]of[
[37,"#c8503c"],[40,"#2f6fa8"],[84,"#2f6fa8"],[87,"#c8503c"]])for(let u=-7;u<=7;u++)t.rect(a+u,d,1,2,u>3?k(b,S,.4):b);let h=[".##.#..#####..#.","#.#..#..#...#...",".#..###..#..#.#.",
"####..#..#..####"];for(let d=0;d<6;d++)for(let b=0;b<16;b++)h[I(d+(a>>3),4)][b]==="#"&&t.put(a-3+b%4*1.6,46+d*6+(b>>2),"#8a5438")};for(let a of[57,137,17,177])o(a);t.rect(x,v,O-x,
23-v,"#c08c58"),t.rect(x,19,O-x,1,"#f0c888"),t.rect(x,22,O-x,1,S),Ct(8,a=>t.rect(a,13,4,4,"#2f7f8c"));for(let a=95;a<P;a++)for(let r=x;r<O;r++)t.put(r,a,a===95?"#f4c88c":I(r+(a>99?
9:0),22)===0||a===99?"#8e5a40":"#c08658");return t}function dc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#3a4a96","#6a62ae","#a878b4","#e492a2","#fcb890","#ffe0a4"],78),Q(t,20,34,["\
#ffffff","#d8c8f4","#a8a0dc"],11),H(t,132,66,14,"#ffd890"),H(t,132,66,11,"#fff4cc"),Yf(t,[[52,42,26],[108,36,30],[70,54,20],[150,48,26],[14,52,26]],["#ffd0b8","#e8a0a8"]),Lt(t,80,4,
6,60,"#b8885c","#e8b878"),Ct(17,(a,r)=>{let s=77-m(r)*3;m(r+5)>.4&&ot(t,a,s,4+m(r+2)*3,"#7a6a50",r,.8)});let o=[["#a8742c","#c8923c","#e0ae50"],["#b8822e","#dca440","#f4c864"],["#c\
8902f","#ecb84c","#ffe08a"]];for(let a=80;a<P+8;a+=2){let[r,s,i]=o[Math.min(2,Math.floor((a-80)/7))],n=4+(a-80)*.2;for(let l=x;l<O;l+=2){let h=Math.round(l+m(l*3+a)*2),d=Math.round(
n*(.7+m(l+a*5)*.6)),b=m(l*2+a)>.6?1:0;t.rect(h,a-d+3,1,d,r),t.rect(h+b,a-d,1,3,m(l*7+a)>.45?s:i),t.put(h+b,a-d-1,i)}}return t}function bc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#\
0a0e2a","#10163c","#1a2150","#2a2f68","#463f7c","#74568c"],90);for(let a=0;a<J(420);a++){let r=nt(m(a*3)),s=62-(r-40)*.42+(m(a*5)+m(a*7)-1)*22;s<76&&t.put(r,s,m(a)>.8?"#c8c0f0":"#5\
a5a9c")}Q(t,60,66,["#ffffff","#b8c0f4","#6a74bc"],21),Lt(t,82,6,9,60,"#2a2a58","#4c4680");let o=(a,r,s,i)=>{t.part(n=>{for(let d=0;d<13*s;d++)for(let b of[-1,1])n.rect(a+b*(1+d*.42),
r-13*s+d,Math.max(1,s),1,b<0?"#c8cce4":"#7c80a8");for(let d=4*s;d<13*s;d+=4*s)n.rect(a-d*.42,r-13*s+d,d*.84+1,1,"#7c80a8");n.rect(a-6*s,r-1,12*s,2,"#9a9ec4");let l=a,h=r-18*s;for(let d=-14*
s;d<=14*s;d++)for(let b=-14*s;b<=14*s;b++){let u=(b*Math.cos(i)+d*Math.sin(i))/s,M=(-b*Math.sin(i)+d*Math.cos(i))/s;Math.abs(u)>13||M>5.5-u*u/26||M<-1-1.8*Math.sqrt(1-(u/13)**2)||n.
put(l+b,h+d,M<1.4*Math.sqrt(1-(u/13)**2)-1?u<-3?"#8a8eb8":u<6?"#b8bcdc":"#dfe2f4":u<0?"#eef0fa":"#a8acd0")}for(let d=0;d<9*s;d++)n.put(l+Math.sin(i)*d,h-s-Math.cos(i)*d,"#dfe2f4")}),
t.rect(a+Math.sin(i)*9*s,r-19*s-Math.cos(i)*9*s,2,2,"#ff5a6e")};return o(84,80,.5,.5),o(110,79,.5,.5),o(166,82,.8,.5),o(22,82,.8,.5),o(58,86,1,.5),o(136,86,1,.5),Lt(t,90,9,5,40,"#1\
c2148","#3e3c74","#2c3060"),Ft(t,26,91,P-1,["#12163a","#38406c","#5a6090"],{seed:6}),t}var uc=(e,f,c)=>{e.glow(f+2,c+3,13,13,"#ffb060",.7),e.part(t=>{t.rect(f,c+1,5,5,"#ff8a4a"),t.
rect(f+1,c,3,7,"#ffb868"),t.rect(f+2,c+2,1,3,"#fff0c0")})};function Mc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#4a4a8c","#7a5c9c","#b4749c","#e8948c","#fcbc8c","#ffdca8"],92),H(t,
97,44,17,"#ffe0b0"),H(t,97,44,15,"#fff4d8"),Gt(t,{tops:[[97,34,1.7],[30,18,2],[170,20,2]],base:82,to:86,c:"#8a78a8",seed:5,cap:.4}),Ct(9,(a,r)=>ot(t,a,80+m(r)*3,7+m(r+3)*4,["#c8603\
c","#d88a3c","#b8483c","#8a6a4c"][I(r*7,4)],r,.8)),Lt(t,90,5,3,40,"#7a5a3c","#b88450");for(let a=0;a<9;a++){let r=20+a*4;t.rect(97-r,86+a*2,r*2,1,"#c8bcc0"),t.rect(97-r,87+a*2,r*2,
1,"#847a8c")}let o=(a,r,s,i,n)=>{t.part(l=>{for(let h=0;h<s;h++)l.rect(a+Math.sin(h/7+n)*2-1,r-h,h<5?5:3,1,"#5a3a34")}),t.part(l=>{ot(l,a+5,r-s-2,15,i,n,.6),ot(l,a-7,r-s+5,11,k(i,"\
#7a2030",.25),n+4,.6)})};o(48,96,36,"#d8483a",2),o(146,96,38,"#e07a34",5),o(8,95,34,"#e89a3c",7),o(186,95,34,"#d8483a",9);for(let a of[66,124])t.part(r=>{r.rect(a+1,82,4,12,"#a8a0b\
0"),r.rect(a-1,93,8,3,"#8c8498"),r.rect(a-2,73,10,2,"#8c8498"),r.rect(a,71,6,2,"#b8b0c0"),r.rect(a-1,81,8,2,"#b8b0c0")}),uc(t,a+1,74);for(let a=0;a<J(40);a++)t.rect(nt(m(a*3)),30+m(
a*7)*72,2,1,["#e8583c","#f0a040","#c83c3c"][a%3]);return t}function mc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#04050f","#070a1a","#0c1026"],80),Q(t,90,76,["#ffffff","#a8b4e8","#5\
65e96"],31),H(t,128,42,18,"#3c7ce830"),H(t,128,42,15,"#2f74d8");for(let[o,a]of[["#57a85c",[[-6,-7,6,4],[-8,-3,4,4],[-2,6,4,5],[-4,3,4,3],[9,-6,5,5],[10,2,4,5]]],["#c8b478",[[-9,-5,
2,2],[9,-3,4,2],[-2,4,2,2]]],["#f0f6fc",[[0,-13,7,2],[2,13,7,2],[2,-1,7,1],[-9,1,5,1],[5,1,5,1],[4,8,6,1],[-6,-10,5,1],[10,-9,4,1]]]])for(let[r,s,i,n]of a)for(let l=-n;l<=n;l++)for(let h=-i;h<=
i;h++)(h/i)**2+(l/n)**2<.8+m(h+l*5+r)*.4&&(r+h)**2+(s+l)**2<230&&t.put(128+r+h,42+s+l,o);for(let o=-15;o<=15;o++)for(let a=-15;a<=15;a++)a*a+o*o<238&&Math.hypot(a+6,o+5)>16&&t.put(
128+a,42+o,"#0a103ca0");Lt(t,78,4,12,40,"#686c86","#a8aec4"),Lt(t,87,9,5,60,"#8c90a8","#ccd0e0","#7a7e98");for(let[o,a,r]of[[56,92,9],[138,90,8],[82,88,5],[118,99,12],[66,101,10],[
20,94,10],[174,96,11]])t.ell(o,a,r,r*.26,"#5c607c"),t.ell(o+1,a+1,r-1.6,r*.17,"#787c96"),t.rect(o-r*.7,a+r*.26,r*1.4,1,"#d8dcea");return Yt(t,14,90,P-2,"#a0a4bc",{seed:5}),t}function wc(e,{
up:f,down:c}={}){let t=D(e,f,c);B(t,["#8a98a4","#9caab2","#b0bcc0","#c6d0d0","#dce2de"],72);let o=["#dfe6e8","#c4ced4","#a8b4be","#909ea8"];Z(t,o),Ct(24,(r,s)=>W(t,[[r,28+m(s)*8,8],
[r+9,26+m(s+2)*8,9],[r+18,30+m(s+1)*6,6]],o,999));let a=(r,s,i,n,l)=>{for(let h=x;h<O;h++){let d=Math.round(73-N(h,r,l)*s);for(let b=d;b<74;b++)t.put(h,b,b===d?n:q(h,b)*14>73-b+8?k(
i,"#dce4e4",.4):i)}};a(3,44,"#8c9ea4","#a4b4b8",54),a(8,28,"#6a8280","#88a09a",40),a(12,13,"#4a6458","#6a8874",26),t.part(r=>{r.rect(58,50,10,20,"#7c7e84"),r.rect(58,50,3,20,"#9ea0\
a4"),r.rect(68,60,14,10,"#6e7078");for(let s of[58,62,66])r.rect(s,47,2,3,"#8a8c92");for(let s of[71,76,80])r.rect(s,58,2,2,"#6e7078")},"#3a4248"),t.rect(62,55,2,4,"#2c3238"),ef(t,
73,["#8ea4aa","#6c858e","#506a76","#3a525f"],["#c0d0d2","#7c969e"]);for(let[r,s,i]of[[44,72,40],[112,74,44],[70,80,26],[150,76,40],[0,75,36]])for(let n=0;n<i;n++)for(let l=0;l<3;l++)
q(r+n,s+l)>.35+Math.abs(n/i-.5)*1.1&&t.put(r+n,s+l,"#e4eaea");return t}function pc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#080c24","#0e1534","#152046","#1f2f5a","#2e446e"],78),Q(
t,80,70,["#ffffff","#b0c8f4","#5c74ac"],41);let o=(a,r)=>{t.part(i=>{i.poly(a,r)},"#1c3054");let s=a.reduce((i,n)=>n[1]<i[1]?n:i);t.poly([s,...a.slice(a.indexOf(s)+1)],k(r,"#3a6aa8",
.45)),t.line([s,a[0]],"#ffffff")};o([[44,77],[50,60],[57,52],[62,40],[68,55],[76,63],[82,77]],"#c8e0f4"),o([[160,77],[168,62],[176,50],[184,64],[192,77]],"#a8c8e4"),o([[4,77],[12,64],
[18,58],[26,70],[32,77]],"#a8c8e4"),t.part(a=>{for(let r=0;r<40;r++){let s=76-r*.3;a.rect(112+r,s-7,1,Math.max(0,77-s+7),r>36?"#3a3a58":"#22243e"),a.put(112+r,s-7,"#e8e0d0"),r>5&&r<
33&&a.rect(112+r,s-12,1,5,"#d8d4e0")}for(let r of[10,17,24,30])a.rect(112+r-1,76-r*.3-21,4,9,"#d88a4a");for(let r of[10,17,24,30])a.rect(112+r-1,76-r*.3-21,4,2,S)},"#0c1028");for(let a=7;a<
33;a+=2)t.put(112+a,76-a*.3-10,"#ffe08a");for(let a=5;a<38;a+=3)t.put(112+a,76-a*.3-4,"#ffd070");ef(t,77,["#24406e","#1a315c","#13264c","#0d1b3c"],["#6a94c8","#325488"]),If(t,130,78,
"#d8a860",5);for(let[a,r,s]of[[52,88,11],[146,92,10],[88,82,6],[20,92,12],[178,86,9]])t.rect(a,r,s,2,"#c8e4f4"),t.rect(a+1,r-1,s-3,1,"#ffffff"),t.rect(a,r+2,s,1,"#4a78ac");return t}
function gc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#3c4a8a","#5c64a4","#8a84b8","#bca0bc","#e8b8ac","#fcd4a0"],88);let o=["#f4d8d8","#d8b4c8","#a890b8","#7c74a8"];Z(t,o),W(t,[[100,
34,5],[109,30,8],[120,33,7],[128,37,4]],o,39),W(t,[[20,44,5],[29,41,7],[170,36,6],[180,33,8]],o,48);let a="#7c78a8",r="#9c94bc";Ct(11,(i,n)=>t.rect(i,80-m(n)*9,11,20,n%2?a:"#7470a0")),
t.rect(68,66,24,20,a),t.ell(80,65,9,9,a),t.ell(78,63,4,6,r),t.rect(79,50,2,8,a),t.rect(76,57,8,2,r),t.part(i=>{i.rect(131,42,11,48,"#a88c74"),i.rect(131,42,3,48,"#c8a888"),i.rect(129,
40,15,3,"#c8a888");for(let n=0;n<14;n++)i.rect(136-(13-n<7?5:2)*(n/13),26+n,1+(13-n<7?10:4)*(n/13),1,"#5a6a7c");i.rect(130,37,13,3,"#5a6a7c")},"#54486c"),H(t,136,49,4,"#fff2c0"),t.
rect(136,46,1,4,S),t.rect(136,49,3,1,S);for(let i=58;i<86;i+=6)for(let n of[134,138])t.rect(n,i,1,4,"#6c5868");let s=(i,n,l,h)=>{t.part(d=>{for(let b=0;b<P-n;b++){let u=Math.min(l/
2,5+b*1.3);for(let M=-u;M<=u;M++)d.put(i+M,n+b,b%4===3?k(h,S,.3):I(M+(b>>2)*3,6)===0?k(h,S,.18):M<0?k(h,"#ffe0c8",.14):h)}}),t.part(d=>{d.rect(i-9,n-9,13,16,"#8c5648"),d.rect(i-9,n-
9,3,16,"#ac7058");for(let b=0;b<14;b+=3)d.rect(i-8+b%2*3,n-7+b,5,1,"#6c4040");d.rect(i-10,n-10,15,2,"#b4886c");for(let b of[-8,-3,2])d.rect(i+b-1,n-16,3,6,"#c8704c"),d.rect(i+b-1,n-
16,1,6,"#e89468")})};s(18,80,58,"#4c4a70"),s(172,80,58,"#4c4a70"),s(60,82,46,"#5a5680"),s(148,84,50,"#5a5680");for(let i=93;i<P;i++)for(let n=x;n<O;n++)t.put(n,i,i===93?"#a8a0c4":i%
4===0?"#2e2c4c":I(n+(i>>2)*4,8)===0?"#38365a":"#46446c");return t}function yc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#0e1434","#161e48","#20295a","#2e386e"],70),Q(t,40,50,["#ffff\
ff","#a8b4ec","#606cb0"],51),t.ell(132,34,15,15,"#c8b8f028"),H(t,132,34,11,"#f8ecb4"),H(t,130,32,8,"#fffbe0"),t.rect(134,37,3,2,"#e4d090"),t.rect(127,30,2,2,"#e4d090");let o=[[38,44,
"#4a4470"],[30,54,"#3c4a72"],[42,48,"#544060"],[34,58,"#404468"]],a=57,r=0;for(;a>x;)a-=o[I(--r,4)][0];for(;a<O;r++){let[s,i,n]=o[I(r,4)];t.part(l=>{l.rect(a,i,s,P-i,n);for(let h=i+
3;h<P;h+=4)for(let d=h%8/2;d<s-4;d+=9)l.rect(a+d,h,4,1,k(n,S,.18));l.rect(a-1,i-2,s+2,3,k(n,"#c0c8ff",.3)),l.rect(a+6,i-9,5,8,k(n,"#804848",.4))});for(let l=i+6;l<84;l+=14)for(let h=a+
5;h<a+s-7;h+=11){let d=m(h*3+l*5)>.62;t.rect(h-1,l-1,8,10,S),t.rect(h,l,6,8,d?"#ffd880":"#222a50"),t.rect(h+3,l,1,8,S),t.rect(h,l+3,6,1,S),d&&t.rect(h,l,6,1,"#fff4c8"),t.rect(h-2,l+
9,10,1,k(n,"#c0c8ff",.4))}a+=s}for(let s=x;s<O;s++)t.put(s,66+Math.sin(I(s-48,98)/98*Math.PI)*5,"#a8b0d8");return Ct(98,s=>{for(let[i,n,l,h]of[[-34,"#e8e4f0",8,9],[-22,"#c85a6a",6,
7],[22,"#7ab0d8",7,9],[34,"#e8e4f0",5,6]])t.rect(s+i,70-(Math.abs(i)>30?1:0),l,h,n),t.rect(s+i+l-2,70,2,h-1,k(n,S,.3))}),Lt(t,92,3,2,40,"#22304c","#486080"),t}function kc(e,{up:f,down:c}={}){
let t=D(e,f,c);B(t,["#120e38","#1e1852","#2e256c","#4a3484","#74468e","#b0608c"],90),Q(t,70,72,["#ffffff","#d0b8f8","#8074c4"],61),H(t,128,36,11,"#fff0c0"),H(t,132,33,10,"#231c5a");
let o=(s,i,n,l,h)=>{for(let d=-l*1.5;d<=l*.7;d++){let b=d<-l*.6?l*.72*((d+l*1.5)/(l*.9))**1.6:l*Math.sqrt(Math.max(0,1-(d/(l*1.1))**2));for(let u=-b;u<=b;u++)s.put(i+u,n+d,u<-b*.35?
k(h,"#ffffff",.35):u>b*.45?k(h,S,.35):h)}s.rect(i,n-l*1.5-4,1,5,"#ffd870")},a=(s,i,n,l,h,d,b)=>Ct(h,(u,M)=>{let w=6+m(M*3+l)*d,p=h+1;m(M*5+l)>.45&&t.part(g=>o(g,u+p/2,s-w,p*.36,b),
k(i,S,.5)),t.rect(u,s-w,p,P,i),t.rect(u,s-w,p,1,k(i,"#ffd0c0",.3));for(let g=4;g<w+4;g+=6)for(let y=3;y<p-3;y+=5)m(M*11+y+g)>.5&&(t.rect(u+y,s-w+g,2,3,n),t.put(u+y,s-w+g,k(n,i,.5)))});
a(80,"#5a3c80","#f0a878",3,16,14,"#8a5a9c");let r=(s,i,n)=>{t.part(l=>{l.rect(s-3,i-n,7,n+20,"#c89a7c"),l.rect(s-3,i-n,2,n+20,"#ecc49c"),l.rect(s+2,i-n,2,n+20,"#8c6474");for(let h of[
.34,.68])l.rect(s-5,i-n*h,11,2,"#ecc49c");o(l,s+.5,i-n-2,5,"#3f9ab0")}),t.rect(s,i-n+4,1,4,"#ffd870")};r(60,84,38),r(146,84,26),r(8,84,30),r(182,84,36),a(93,"#3c2a60","#ffd070",8,21,
12,"#c89a4c");for(let s=96;s<P;s++)for(let i=x;i<O;i++)t.put(i,s,s===96?"#ecc49c":s===100?"#6c4c6c":I(i+(s>100?8:0),16)===0?"#7c5874":"#a87c80");return t}function xc(e,{up:f,down:c}={}){
let t=D(e,f,c);B(t,["#2f86e0","#4c9cea","#70b4f0","#9accf4","#c8e4f8"],78),H(t,58,34,10,"#fff4b8"),H(t,58,34,7.5,"#fffde8"),Gt(t,{tops:[[128,46,1.5],[70,28,1.8],[168,30,1.6],[20,38,
1.6]],base:80,to:88,c:"#7c90b8",seed:6,cap:.75}),Lt(t,84,3,7,60,"#dcecfa","#ffffff","#c4dcf2"),Ct(8,(o,a)=>m(a+2)>.35&&Se(t,o+m(a)*5,86+m(a+4)*3,12+m(a+7)*6,"#3c7a6c",{snow:"#dcecf\
a"}));for(let o of[52,148])t.rect(o,54,2,34,"#5a6480"),t.rect(o-4,54,10,2,"#5a6480");for(let o=x;o<O;o++)t.put(o,55+Math.sin(I(o-52,96)/96*Math.PI)*3,"#4c5670");for(let o of[72,102,
130])t.rect(o,58,1,6,"#4c5670"),t.rect(o-3,64,8,2,"#e8504c"),t.rect(o-3,61,1,4,"#b83840");for(let o=88;o<P;o++)for(let a=x;a<O;a++)t.put(a,o,o===88||m((a>>1)*3+o*11)>.94?"#ffffff":
o>98?"#d4e6f8":"#e8f2fc");for(let[o,a]of[[60,.9],[66,.9],[128,-1.1],[134,-1.1]])for(let r=0;r<16;r++)t.rect(o+a*r*1.6+Math.sin(r/3)*2,88+r,2,1,"#b0cce8");for(let[o,a,r]of[[50,99,"#\
e8504c"],[141,97,"#3c7ce0"],[16,98,"#3c7ce0"],[176,98,"#e8504c"]])t.rect(o,a-15,1,16,r),t.rect(o+1,a-15,6,5,r),t.rect(o+1,a-15,6,1,k(r,"#ffffff",.4));return t}function jc(e,{up:f,down:c}={}){
let t=D(e,f,c);for(let a=v;a<P;a++){let r=a/96;for(let s=x;s<O;s++)t.put(s,a,["#0c0a16","#140e1e","#241426","#40182a","#6e2428","#a83c24"][Math.max(0,Math.min(5,Math.floor(r*5.6+(q(
s,a)-.5)*.6)))])}let o=(a,r,s,i,n,l)=>{for(let h=v;h<95;h++){let d=h>70?k(i,"#e86030",(h-70)/60):i,b=h>84?(h-84)*.5:h<30?Math.min(7,(30-h)*.4):0;for(let u=-r-b;u<=r+b;u++)t.put(a+u,
h,u<-r*.7-b*.8?s:u>r*.6?l:I(Math.round(u),4)===0?n:d)}for(let h of[40,66]){t.rect(a-r-1,h,r*2+3,4,i),t.rect(a-r-1,h,r*2+3,1,s);for(let d=-r+1;d<r;d+=4)t.rect(a+d,h+2,2,1,l)}};Ct(18,
a=>o(a+9,3,"#3a2238","#28182c","#1e1222","#150d1a"));for(let a of[54,140,8,186])o(a,8,"#8a4c44","#4c3044","#38243a","#22162a");for(let a=95;a<P;a++)for(let r=x;r<O;r++)t.put(r,a,a===
95?"#a89aa8":a>101?"#2c2230":I(r+(a>98?7:0),15)===0||a===98?"#443848":"#6c5e70");for(let a=0;a<J(46);a++)t.put(nt(m(a*3)),30+m(a*7)*62,["#ffb050","#ff7038","#ffe090"][a%3]);return t.
glow(97,96,70,34,"#ff7030",.5),t}function vc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#3c8cdc","#58a4e6","#7cbcee","#a8d6f4","#d4ecf4"],70);let o=["#ffffff","#ffffff","#e0eef8","#b\
4d0ea"];Z(t,o),W(t,[[98,36,5],[107,32,8],[118,35,6]],o,40),W(t,[[24,44,6],[33,41,8],[172,40,6],[181,37,8]],o,48),ef(t,70,["#5ab8dc","#3ca0d0","#2c8cc4"],["#c8f0f8","#7cd0ea"]);for(let r=x;r<
O;r++){let s=Math.round(84-16*Math.exp(-(((r-150)/40)**2))-10*Math.exp(-(((r-40)/34)**2))-N(r,4,30)*3);for(let i=s;i<P;i++)t.put(r,i,i===s?"#b4d468":i<s+3||m(r*3+i*7)>.92?"#8cb84c":
"#6e9c40")}let a=(r,s,i,n)=>{let l=h=>r+h*n*i;t.part(h=>{for(let d=0;d<26*i;d++){let b=d/i,u=b<3?5:6,M=b<3?4:b<7?7:b<9?5:b<16?6+(b-9)*.45:b<18?6:b<22?7:5.5;for(let w=-u*i;w<=M*i;w++){
let p=w/i;h.put(r+w*n,s-26*i+d,p<-2.5?"#9a988c":m(w*3+d*5)>.9?"#a8a698":p>M-1.6?"#7a786e":"#8a887c")}}}),t.rect(Math.min(l(3),l(6)),s-19*i,3*i,2*i,"#4c4a46"),t.rect(Math.min(l(3),l(
6)),s-8.4*i,3*i,1,"#4c4a46")};return a(110,79,.45,1),a(84,80,.45,1),a(54,86,1,1),a(148,88,1.2,-1),a(14,88,1.1,1),a(182,88,1,-1),Ft(t,34,88,P-1,["#4c7430","#94bc50","#c4dc7c"],{seed:7}),
t}function Ec(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#0c1a2c","#12263a","#1a3448","#244656"],84),Ct(13,(o,a)=>{let r=2+m(a)*2;t.rect(o+m(a*3)*6,v,r,90-v,"#1a3042")}),Ct(21,(o,a)=>ot(
t,o+m(a)*8,74+m(a*3)*6,12,"#1f4a48",a,.7)),Ct(29,(o,a)=>{let r=o+14+m(a*5)*6;for(let s=v;s<92;s++){let i=3.5+(s>82?(s-82)*.5:0);for(let n=-i;n<=i;n++)t.put(r+n,s,n<-i*.4?"#3c4c54":
n>i*.4?"#141f2a":m(n*3+(s>>2))>.7?"#202e38":"#2a3a44")}});for(let o=0;o*16+x<O+16;o++)ot(t,x+o*16,24+m(o)*5,13,"#2a5a50",o,.62);if(v<14)for(let o=v;o<20;o++)for(let a=x;a<O;a++)m(a*
3.3+o*9.1)>.12&&t.put(a,o,m((a>>1)*5+(o>>1)*3)>.7?"#2a5a50":"#183a3c");Ct(12,(o,a)=>ot(t,o,88+m(a)*2,7,"#2f6650",a+3,.7)),t.glow(136,48,40,48,"#ffe0a0",.75),t.part(o=>{o.rect(148,40,
2,52,"#5c6a78"),o.rect(136,40,14,2,"#5c6a78"),o.rect(132,41,8,3,"#7c8a98")}),t.rect(133,44,6,2,"#fff8d8");for(let o=92;o<P;o++)for(let a=x;a<O;a++)t.put(a,o,o===92?"#8094a0":o<95?"\
#4a5c68":m(Math.floor((a+o*7)/6)+o*3)>.84?Math.abs(a-132)<22?"#d8c088":"#587082":"#2c3c4a");for(let o=0;o<J(150);o++){let a=nt(m(o*3)),r=v+m(o*7)*(92-v);for(let s=0;s<5;s++)t.put(a-
(s>>1),r+s,"#a8c8e07a")}return t}function Ic(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#4a9ce4","#66b0ec","#8cc6f2","#b8def6","#e0f0f4"],86);let o=["#ffffff","#ffffff","#e0eef8","#b\
8d2ec"];Z(t,o),W(t,[[126,32,5],[135,28,8],[146,31,6]],o,36),W(t,[[22,36,6],[31,33,8]],o,41),Lt(t,82,3,10,50,"#8cbc6c","#b4d888"),t.part(r=>{let s=(i,n,l,h)=>{r.rect(i,n,l,h,"#b8b0b\
8"),r.rect(i,n,2,h,"#dcd6da"),r.rect(i+l-2,n,2,h,"#8c8494");for(let d=0;d<l;d+=4)r.rect(i+d,n-2,2,2,"#b8b0b8")};s(58,54,34,24),s(54,44,9,34),s(88,44,9,34),s(70,36,11,42);for(let[i,
n,l]of[[58,42,6],[92,42,6],[75.5,34,7]])for(let h=0;h<11;h++)r.rect(i-l*h/11,n-11+h,2*l*h/11+1,1,"#c8504c")}),t.rect(71,68,9,10,S),t.rect(72,69,7,9,"#5a3c34");for(let[r,s]of[[58,50],
[92,50],[75,44],[75,54]])t.rect(r,s,2,4,"#3a3444");t.rect(75,18,1,6,S),t.rect(76,18,6,3,"#ffd050"),Ct(15,(r,s)=>ot(t,r,85+m(s)*2,6+m(s+2)*3,"#4f8f4c",s,.75));let a=(r,s,i,n)=>{t.part(
l=>{for(let h=0;h<26;h++){let d=h<11?h*1.2+1:12+(h-11)*.16;for(let b=-d;b<=d;b++)l.put(r+b,s-26+h,I(Math.floor(b/d*3+20.5),2)?b>d*.4?k(i,S,.25):i:b>d*.4?k(n,S,.2):n)}l.rect(r-13,s-
15,27,2,"#ffd050")}),t.rect(r,s-34,1,8,S),t.rect(r+1,s-34,6,3,i)};a(142,93,"#3c6cc8","#f0ece4"),a(20,93,"#c8483c","#f0ece4"),a(180,93,"#c8483c","#f0ece4"),Lt(t,92,6,2,40,"#6aa84c",
"#a8d470","#82bc58");for(let r=x;r<O;r++)t.rect(r,86,1,6,I(r-97,16)<8?"#c8483c":"#f0ece4"),t.put(r,86,"#ffd050"),t.put(r,92,S);return Ft(t,24,95,P-1,["#3f7434","#8cc45c","#c4e48c"],
{seed:3}),t}function Oc(e,{up:f,down:c,on:t=1}={}){let o=D(e,f,c),a=Math.round(32*(1-t));B(o,["#5aa8e4","#78bcec","#9cd0f0","#c4e2f2","#ecf0e4"],60+a),Gt(o,{tops:tf(5,18,30,1.6),base:59+
a,to:60+a,c:"#8ca4c4",seed:9,cap:.7});let r=["#6ea84c","#8cbc54","#d8bc58","#4f8c48","#a8c860","#c89c50"];for(let i=57;i+a<P;i++){let n=1+(i-57)*.11;for(let l=x;l<O;l++){let h=(l-97)/
n+200+N(i,3,20)*3,d=Math.log(i-52)*9,b=Math.floor(h/11+Math.floor(d/3.4)*.37),u=Math.floor(d/3.4),M=Math.floor(m(b*3+u*11)*6),w=I(h+u*.37*11,11)<.7||I(d,3.4)<.35,p=w?"#3f7440":r[M];
!w&&M>1&&M!==3&&I(Math.floor(l+i*1.5),4)===0&&(p=k(p,"#5a4020",.16)),M===3&&m(l*3+i*7)>.6&&(p="#3c7440"),o.put(l,i+a,i<60?k(p,"#b8d0dc",.5):p)}}for(let i=58;i<P;i++){let n=1+(i-57)*
.13,l=62+Math.sin((i-58)/7)*11+(i-58)*.4;for(let h=-n*1.5;h<=n*1.5;h++)o.put(l+h,i+a,h<-n?"#d4ecf4":"#5cb0e0")}for(let[i,n,l,h]of[[122,66,14,2],[140,80,17,4],[16,74,14,3],[178,70,13,
3]])o.ell(i,n+a,l+1,h+1,"#3f7440"),o.ell(i,n+a,l,h,"#5cb0e0"),o.rect(i-l*.6,n+a-1,l*.7,1,"#d4ecf4");for(let[i,n]of[[88,74],[104,88],[50,92],[160,92]])o.rect(i,n+a,5,3,"#c8483c"),o.
rect(i,n+a-2,5,2,"#6c4450"),o.put(i+2,n+a+1,"#ffffff");let s=["#ffffff","#ffffff","#e4f0f8","#c0d8ec"];return Z(o,s),W(o,[[124,38,5],[133,34,8],[144,37,6]],s,42),W(o,[[52,46,4],[60,
43,6],[68,46,4]],s,49),W(o,[[20,34,6],[30,31,8],[178,44,7]],s,48),o}function Ac(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#5cb4e8","#7cc6ec","#a4daea","#ccecdc","#f0f8cc"],86),t.ell(
97,66,50,38,"#e8ffb850"),t.ell(97,66,36,30,"#f4ffd060");let o=(a,r,s,i)=>{t.part(n=>{for(let l=-s;l<i;l++){let h=l<0?s/2*((l+s)/s)**.7:s/2;for(let d=-h;d<=h;d++)n.put(a+d,r+l,d<-h*
.45?"#a8f4b8":d>h*.4?"#1f8c60":"#46c880")}n.rect(a,r-s-5,1,6,"#d8ffd0")},"#146048");for(let n=3;n<i-2;n+=5)t.rect(a,r+n,1,3,"#f4ffd0")};for(let[a,r,s]of[[78,60,7],[116,58,7],[86,50,
8],[108,47,8],[97,40,11],[70,68,6],[124,67,6]])o(a,r,s,80-r);Lt(t,80,5,5,50,"#7cc45c","#b0e480"),Lt(t,85,8,3,40,"#5aa84c","#8cd068");for(let a=78;a<P;a++){let r=2+(a-78)*1.45,s=97+
Math.sin((a-78)/4.2)*9*(1-(a-78)/26);for(let i=-r;i<=r;i++){let n=Math.floor(Math.sqrt(a-77)*3.2),l=Math.abs(i)>r-1;t.put(s+i,a,l?"#a87820":I(i/(.5+r*.05)+n*3,6)<1?"#d8a030":m(Math.
floor(i/4)+n*7)>.6?"#ffe888":"#f8d050")}}for(let a=0;a<J(150);a++){let r=84+m(a*5)**.8*(P-85),s=nt(m(a*3)),i=3+(r-78)*1.45,n=97+Math.sin((r-78)/4.2)*9*(1-(r-78)/26);if(Math.abs(s-n)<
i+1)continue;let l=r>93?3:2;t.rect(s,r,l,2,"#e8403c"),t.put(s,r,"#ff8a70"),l>2&&t.put(s+1,r+1,S)}return t}function Sc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#141830","#1e2444","#\
2c3258","#40426c","#5c5480"],84);let o=["#6c6c98","#54567f","#40446a","#303656"];Z(t,o),W(t,[[108,36,6],[119,32,9],[132,35,8],[142,39,5]],o,42),W(t,[[14,40,7],[25,36,9],[176,30,8],
[186,33,7]],o,44),H(t,70,33,9,"#f4ecc4"),H(t,69,32,7,"#fffce4"),W(t,[[60,39,4],[68,38,5],[77,40,4]],o,43);let a=(s,i,n,l,h)=>t.part(d=>{for(let b=0;b<l;b++)d.rect(s-n/2*(b/l)**1.2,
i-l+b,n*(b/l)**1.2+1,1,h);d.rect(s-n/2+1,i,n-1,95-i,"#4a4468"),d.rect(s-n/2+1,i,2,95-i,"#6c648c");for(let b of[-1,1])for(let u=0;u<l*.4;u++)d.rect(s+b*n/2-u/(l*.4)*1.5,i-l*.4+u,u/(l*
.4)*3+1,1,h)},"#1a1a34");a(122,56,11,26,"#2c2c50"),a(136,56,11,26,"#2c2c50"),t.rect(121,60,2,5,"#ffd070"),t.rect(135,60,2,5,"#ffd070"),a(20,60,12,24,"#2c2c50");let r=[["#6a5478","#\
8c4850"],["#4f5c80","#6c3c4c"],["#7a5c6c","#5c4468"],["#5a6a78","#84484c"]];Ct(20,(s,i)=>{let[n,l]=r[I(i*3,4)],h=70-m(i*5)*8,d=20;t.part(b=>{if(b.rect(s,h,d,P-h,n),i%2)for(let u=0;u<
12;u++)b.rect(s+10-((u>>2)*3.4+2),h-12+u,(u>>2)*6.8+4,1,n);else for(let u=0;u<12;u++)b.rect(s+9-u*.86,h-12+u,2+u*1.72,1,u%3===2?k(l,S,.3):l);b.rect(s+d-2,h,2,P-h,k(n,S,.3))}),i%2&&
t.rect(s+9,h-5,2,4,"#ffd880");for(let b=h+4;b<88;b+=9)for(let u of[3,12]){let M=m(i*7+b+u)>.5;t.rect(s+u-1,b-1,6,7,S),t.rect(s+u,b,4,5,M?"#ffd070":"#28304c"),t.rect(s+u+2,b,1,5,S)}});
for(let s=93;s<P;s++)for(let i=x;i<O;i++)t.put(i,s,s===93?"#7c7c9c":I(i+(I(s,6)>2?4:0),8)===0||s%3===0?"#34385a":m((i>>3)+(s>>1)*5)>.7?"#5c6080":"#4a4e70");return t}function Rc(e,{
up:f,down:c,on:t=1}={}){let o=D(e,f,c),a=["#142a6c","#1f4494","#2f62b4","#4c86c8","#7cb0d8","#b8d8e0"],r=[[88,44,15,1],[66,52,9,-1],[118,50,10,-1],[18,40,13,1],[178,50,12,-1]],s=[[
56,32,6],[76,26,4],[108,28,5],[122,38,4],[48,54,4],[8,24,5],[164,28,5],[186,36,4]],i=[140,34,9];for(let l=v;l<90;l++)for(let h=x;h<O;h++){let d=l*.55+Math.sin(h/15+l/22)*4.2,b=0;for(let[
M,w,p,g]of r){let y=Math.hypot(h-M,(l-w)*1.15);if(y<p*1.6){let j=Math.max(0,Math.min(1,(p*1.6-y)/(p*.7)));d=d*(1-j)+(y*.75-Math.atan2(l-w,h-M)*g*1.6+20)*j}}let u=a[Math.min(4,Math.
floor(I(d+N(h+l*3,5,9)*1.4,5)))];for(let[M,w,p]of[...s,i]){let g=Math.hypot(h-M,l-w)/p;g<2&&(b=Math.max(b,2-g)),g<2&&(u=g<.55?"#fffbd0":g<1?"#ffd84c":I(Math.floor(g*5+m(Math.floor(
Math.atan2(l-w,h-M)*3))*2),2)?g<1.5?"#f0e088":"#a8d0c8":a[2+Math.floor(g)])}o.put(h,l,u)}H(o,144,32,6.5,"#e8b83c"),H(o,140,34,1,"#ffd84c");let n=["#1c3a78","#24508c","#183060"];for(let l=0;l<
3;l++)for(let h=x;h<O;h++){let d=Math.round(80+l*5-N(h,l*4+2,34)*14);for(let b=d;b<P;b++)o.put(h,b,b===d?"#5c94c0":I(b+Math.round(N(h,l+3,12)*5),4)===0?k(n[l],"#7cb0d8",.35):n[l])}
Ct(9,(l,h)=>{let d=5+m(h)*4,b=93-m(h+4)*3;o.rect(l,b-d,8,d+3,h%2?"#2c4c78":"#3c5c80");for(let u=0;u<4;u++)o.rect(l-1+u,b-d-u,10-u*2,1,h%3?"#4c3c5c":"#2c3c5c");o.rect(l+2,b-d+3,2,2,
"#ffc848"),m(h+9)>.5&&o.rect(l+5,b-d+3,2,2,"#ffe080")});for(let l=0;l<22;l++)o.rect(108-l/22*1.6,68+l,1+l/22*3.2,1,"#2c4470");Lt(o,97,3,3,24,"#143050","#3c7c8c","#245c6c");for(let[
l,h,d]of[[52,58,7],[60,34,4]])for(let b=0;b<h;b++){let u=b/h,M=d*Math.sin(Math.min(1,u*1.25)*1.5)*(.8+Math.sin(b/3.2)*.16);for(let w=-M;w<=M;w++)o.put(l+w+Math.sin(b/6)*1.4,100-h+b,
I(Math.floor(w*1.3+Math.sin(b/4)*2),3)===0?"#2f5c4c":w>M*.5?"#0c1c24":"#17382f")}if(t<1){let l=24+t*148;for(let h=v;h<P;h++)for(let d=x;d<O;d++){if(d<l+(m(h>>1)-.5)*12)continue;let b=Math.
abs(h-80+N(d,2,34)*14)<.6||Math.abs(h-90+N(d,10,34)*14)<.6,u=Math.abs(Math.hypot(d-i[0],h-i[1])-11)<.6||Math.abs(Math.hypot(d-88,h-44)-12)<.5;o.put(d,h,(b||u)&&m(d*3+h*5)>.25?"#a89\
a88":(d+h)%2===0&&h%2===0?"#e4d8bc":"#efe6cf")}}return o}function Pc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#1c2a44","#2a3c58","#3c546c","#58747c","#7c988c"],94),H(t,122,36,11,"#\
e8e4c0"),H(t,121,35,9,"#faf6da"),Ct(7,(a,r)=>t.rect(a+m(r)*5,v,1+(r&1),90-v,"#486474")),Ct(14,(a,r)=>Se(t,a+m(r)*8,90,26+m(r+3)*16,"#2c4a50",{wide:.7}));let o=(a,r,s)=>{for(let i=v;i<
96;i++){let n=a+Math.sin(i/17+s)*1.5,l=i>90?(i-90)*.4:0;for(let h=-r-l;h<=r+l;h++)t.put(n+h,i,h<-r*.3?"#f4f0e8":h>r*.5?"#98a0a8":"#d4d4d0");t.put(n-r-l-1,i,S),t.put(n+r+l+1,i,S)}for(let i=v;i<
94;i+=5){let n=m(i*3+s),l=a+Math.sin(i/17+s)*1.5;t.rect(l+(n>.5?-r:0),i+n*3,r*(.6+n),1,"#3a3c44"),n>.7&&t.rect(l-1,i+n*3+1,3,1,"#3a3c44")}};for(let[a,r,s]of[[52,3,1],[68,2,4],[140,
3,7],[148,2,2],[30,3,5],[10,3,8],[168,3,3],[188,3,9]])o(a,r,s);for(let a=0;a<J(230);a++){let r=nt(m(a*3)),s=v+m(a*7)**1.3*(34-v);t.rect(r,s,2,1,["#d8b048","#b88c3c","#e8cc6c","#8a8\
c48"][a%4])}Lt(t,92,4,3,30,"#3a4c40","#6c8460","#4c6050"),Ft(t,34,92,P-1,["#24342c","#58744c","#94a868"],{seed:5});for(let[a,r]of[[62,98],[132,97],[20,98],[178,99]])t.part(s=>{s.rect(
a,r-3,3,4,"#f0e8d8"),s.ell(a+1,r-4,4,2.4,"#d84038")}),t.put(a-1,r-5,"#fff0e8"),t.put(a+3,r-4,"#fff0e8");return t}function Nc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#2a3240","#3a4\
654","#50606a","#6e8484","#98a898","#c8c8a4"],76);let o=["#7c8890","#606c78","#485460","#343e4c"];Ct(14,(r,s)=>W(t,[[r,26+m(s)*7,9],[r+7,30+m(s+2)*7,7]],o,999)),t.rect(x,v,O-x,22-v,
o[3]),Ct(15,(r,s)=>W(t,[[r+4,19+m(s+7)*5,8]],o,999));for(let r of[0,1])t.line([[138+r,38],[134+r,47],[139+r,48],[132+r,62]],r?"#ffe890":"#fffbe0");let a=(r,s,i,n,l,h,d)=>{for(let b=x;b<
O;b++){let u=I(b/i+n,1),M=Math.round(r-s*(u<.7?(u/.7)**2:((1-u)/.3)**1.4)-N(b,n,9)*2);for(let w=M;w<P;w++)t.put(b,w,w<M+2?u>.35&&u<.86?"#eef6f8":d:I(w-M+Math.round(N(b,n+4,14)*5),7)===
0?d:w>M+9?l:h)}};a(76,7,34,.2,"#3c5c70","#4c7084","#7ca0ac"),a(83,9,46,.62,"#2c4a62","#3a6078","#6a94a4"),a(93,9,58,.1,"#203a54","#2c5068","#5a8498");for(let r=0;r<J(110);r++){let s=nt(
m(r*3)),i=24+m(r*7)*70;for(let n=0;n<5;n++)t.put(s-n,i+n,"#c0d4dc70")}return t}function Uc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#080e28","#0e1a3c","#142a50","#1c4060","#2a5c74"],
82),Q(t,60,66,["#ffffff","#b0d4f0","#5c80a8"],81);for(let[o,a,r,s]of[[52,26,3,["#50f0a0","#38c890","#2f8c98","#3c5ca8"]],[40,20,8,["#70f4b8","#40b8a0","#4470b0","#5c4c98"]]])for(let i=x;i<
O;i++){let n=o-14+N(i,r,42)*26,l=a*(.5+N(i,r+5,6)*.9);for(let h=0;h<l;h++){let d=h/l;q(i,n-h)>d*1.15-.1&&t.put(i,n-h,s[Math.min(3,Math.floor(d*4))]+(d<.3?"c0":"80"))}}Gt(t,{tops:tf(
12,16,26,1.5),base:84,to:88,c:"#5c7ca8",seed:7,cap:.9,snow:"#d0ecf8"}),Lt(t,88,5,4,60,"#a8cce4","#e4f8fc","#c0dcee"),ff(t,16,90,P-1,"#eefafe","#7ca8cc",{seed:3});for(let[o,a,r,s]of[
[50,93,13,14],[144,94,15,18],[12,94,14,16],[182,94,12,14]])t.part(i=>i.poly([[o-r/2,a],[o-r*.3,a-s*.7],[o,a-s],[o+r*.35,a-s*.5],[o+r/2,a]],"#8cc4e4"),"#2c5078"),t.poly([[o,a-s+1],[
o-r*.26,a-s*.66],[o-r*.36,a-1],[o-1,a-1]],"#d4f0fa");return t}function Tc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#3f94dc","#62aae4","#90c4ea","#c0dce4","#f0e4c4","#ffdca4"],86);let o=[
"#ffffff","#fff4e4","#ecdcd8","#ccc0d0"];Z(t,o),W(t,[[118,30,4],[126,27,7],[136,30,5]],o,34),W(t,[[20,38,5],[29,35,7],[176,40,6]],o,43);let a=(r,s,i,n,l)=>{let h=[l,k(l,"#5a2430",.22),
k(l,"#ffe0b0",.22),k(l,"#5a2430",.1)];for(let d=s;d<n;d++){let b=(d-s)/(n-s),u=i*(b<.55?1:1+(b-.55)*1.7)+N(d,r,5)*2-1;for(let M=-u;M<=u;M++){let w=h[I(Math.floor((d+N(r+M,4,14)*4)/
4),4)],p=b<.6&&I(Math.round(M+N(d,r+3,9)*2),7)===0;t.put(r+M,d,d===s?k(l,"#fff0d0",.5):p?k(w,"#5a2430",.4):M>u*.35?k(w,"#5a2450",.34):M<-u*.7?k(w,"#ffe8c0",.25):w)}}};for(let[r,s,i]of[
[88,62,9],[112,58,6],[160,60,12],[30,60,10]])a(r,s,i,80,"#d8a08c");for(let[r,s,i]of[[58,45,10],[142,42,12],[4,48,12],[190,46,12]])a(r,s,i,86,"#d0704c");Lt(t,84,3,4,50,"#d88c58","#f\
8c488"),Lt(t,93,6,3,40,"#c87444","#f0b070","#b0603a"),ff(t,14,94,P-1,"#e8a468","#a45a38",{seed:8});for(let[r,s,i]of[[66,90,9],[128,89,8],[24,91,10],[172,90,9]])t.rect(r,s-i,2,i,"#4\
c8450"),t.rect(r,s-i,1,i,"#7cb468"),t.rect(r-3,s-i+3,1,3,"#7cb468"),t.rect(r-3,s-i+5,3,1,"#4c8450"),t.rect(r+4,s-i+2,1,3,"#4c8450"),t.rect(r+2,s-i+4,3,1,"#4c8450");return t}function Lc(e,{
up:f,down:c}={}){let t=D(e,f,c);B(t,["#1c1226","#321a34","#541f3c","#842c3e","#bc483a","#ec7c3c"],84);let o=["#a86458","#74424c","#4c2c40","#321e32"];for(let r=0;r<7-v/6;r++){let s=40-
r*6,i=5+r*1.5,n=124+r*3+(m(r)-.5)*6;W(t,[[n,s,i],[n+i,s-3,i*.8],[n-i*.9,s+1,i*.8]],o,999)}let a=(r,s,i,n,l,h)=>{for(let d=s;d<h;d++){let b=7+(d-s)**1.12*i;for(let u=-b;u<=b;u++)t.put(
r+u,d,u<-b*.72+N(d,r,7)*6?k(n,"#ff9a60",.3):m(u*1.7+(d>>1)*5)>.86||u>b*.3?l:n)}};a(40,60,1.1,"#4c2a3c","#3a2030",90),a(178,56,1.1,"#4c2a3c","#3a2030",90),a(124,44,.95,"#3c2434","#2\
a1826",90),t.glow(124,43,24,18,"#ff8030",.8),t.rect(117,43,15,2,"#ffd860");for(let[r,s,i]of[[-3,1,3],[4,4,2],[0,7,2]])for(let n=44;n<90;n++){let l=124+r*(1+(n-44)/12)+Math.sin(n/5+
s)*2;t.rect(l,n,i,1,"#ff7a28"),t.put(l+(i>>1),n,"#ffe070")}for(let r=0;r<26;r++){let s=m(r)*3.1,i=6+m(r*3)*26;t.rect(124+Math.cos(s)*i,42-Math.sin(s)*i*.9,1+r%2,1+r%2,r%3?"#ffb040":
"#fff0a0")}Lt(t,89,4,5,30,"#2c1c2a","#6c3c40","#3c2834");for(let r=95;r<P;r++)for(let s=x;s<O;s++){let i=m(Math.floor((s+r*5)/7)+r*11);t.put(s,r,r===95?"#ffe880":i>.8?"#ffd050":i>.45?
"#ff9434":"#f06a24")}for(let[r,s]of[[54,12],[142,14],[90,8],[16,12],[180,12]])t.ell(r,97,s,2,"#2c1c2a"),t.rect(r-s*.7,95,s*1.2,1,"#7c4844");return t}function Cc(e,{up:f,down:c}={}){
let t=D(e,f,c);B(t,["#24205c","#443078","#7a4090","#b8588c","#f08080","#ffb878"],72),Q(t,24,34,["#ffffff","#d8b8f4","#9080c8"],17),H(t,97,66,15,"#ffd890"),H(t,97,66,12,"#fff2c0"),ef(
t,70,["#c0688c","#84508c","#543c80"],["#ffc8a0","#d888a0"],.82),If(t,97,71,"#ffe0a8",6);let o=(a,r,s,i)=>{for(let l=0;l<s;l++)t.rect(a+Math.sin(l/s)*i*8,r-l,3,1,I(l,4)===0?"#2c1c3c":
"#4c2c4c");let n=a+Math.sin(1)*i*8+1;for(let[l,h]of[[-14,5],[-13,-3],[-6,-9],[6,-9],[13,-3],[14,5]])for(let d=0;d<=14;d++){let b=d/14,u=n+l*b,M=r-s+h*b+b*b*7;t.rect(u,M,2,1,"#3c5c5\
c");for(let w=1;w<4*Math.sin(b*3);w++)t.put(u,M+w,"#24383f")}};for(let a=84;a<P;a++)for(let r=x;r<O;r++)t.put(r,a,a<86-N(r,3,20)*3?"#ffd8c0":m(r*3.1+a*7.3)>.94?"#ffd0a0":a<88?"#c88\
878":"#e0a080");ff(t,14,90,P-1,"#ffc89c","#b87070",{seed:5}),o(50,92,46,1),o(146,92,50,-1),o(6,92,44,1),o(188,92,46,-1);for(let a=x;a<O;a++){let r=42+Math.sin(I(a-57,80)/80*Math.PI)*
9;t.put(a,r,"#2c1c3c"),I(a,8)===0&&(t.glow(a,r+2,5,5,["#ffd860","#70e0ff","#ff80b0"][I(a>>3,3)],.7),t.rect(a,r+1,2,2,["#ffe890","#a8f0ff","#ffb0d0"][I(a>>3,3)]))}return t}function Dc(e,{
up:f,down:c}={}){let t=D(e,f,c);B(t,["#18204c","#242e66","#364480","#5464a0","#8090bc"],80),Q(t,60,60,["#ffffff","#b8c4f8","#7080c0"],71),t.ell(66,34,15,15,"#d8d8ff28"),H(t,66,34,10,
"#fff2c4"),H(t,70,31,8.5,"#2a3670");let o=["#a8b4e0","#8090c8","#6070ac","#4a5894"];Z(t,o),W(t,[[116,36,5],[125,33,8],[136,35,6]],o,40),W(t,[[14,48,5],[23,45,7],[172,48,6],[181,45,
8]],o,52),Lt(t,76,3,14,60,"#3c5c84","#6484a8"),Lt(t,84,8,10,50,"#2f5470","#5c8c98");let a=(r,s)=>{t.ell(r,s,4,2.4,"#dce4f8"),t.rect(r-2,s-2,4,1,"#ffffff"),t.rect(r+3,s-1,2,2,"#2c34\
54"),t.rect(r-2,s+2,1,2,"#2c3454"),t.rect(r+2,s+2,1,2,"#2c3454")};for(let[r,s]of[[54,79],[80,82],[128,76],[144,81],[20,80],[174,79]])a(r,s);Lt(t,92,5,4,40,"#2c5c54","#64a078","#3a6\
c5e"),Ct(11,r=>{t.rect(r,84,3,11,"#8c7c94"),t.rect(r,84,1,11,"#b8a8bc"),t.rect(r,95,3,1,"#1c3c40")});for(let r of[86,90])X(t,r,1,"#a898b0"),X(t,r+1,1,"#6c5c78");return Ft(t,34,95,P-
1,["#1c4040","#4c8468","#88bc88"],{seed:9}),t}function Wc(e,{up:f,down:c}={}){let t=D(e,f,c);B(t,["#2c2a5c","#5a3c74","#98507c","#d86c6c","#f89c5c","#ffd078"],78),H(t,66,62,18,"#ff\
b060"),H(t,66,62,14,"#ffe08c"),H(t,66,62,11,"#fff8d8"),Yf(t,[[44,40,30],[92,32,34],[112,48,26],[10,48,26],[160,38,30]],["#ffb488","#c8687c"]),Z(t,["#ffc8a0","#e88c84","#a85c80","#6\
c4474"]),ef(t,74,["#c86c6c","#84507c","#4c3c70"],["#ffd08c","#e8907c"],.82),If(t,66,75,"#ffe4a0",6),t.part(o=>{o.rect(126,62,22,24,"#5c6480"),o.rect(126,62,5,24,"#8088a4"),o.rect(129,
52,15,10,"#5c6480"),o.rect(129,52,4,10,"#8088a4"),o.rect(135,36,2,16,"#5c6480"),o.rect(130,42,12,2,"#5c6480"),o.rect(131,38,3,3,"#8088a4")}),t.rect(130,55,13,3,"#ffd890");for(let o of[
133,137,141])t.rect(o,55,1,3,S);t.rect(136,34,2,2,"#ff5a5a"),t.part(o=>{o.rect(134,70,2,8,"#f4f0ff"),o.rect(138,70,6,2,"#f4f0ff"),o.rect(142,70,2,8,"#f4f0ff"),o.rect(138,76,6,2,"#f\
4f0ff"),o.rect(138,70,2,8,"#f4f0ff")},"#5c6480");for(let o=86;o<P;o++)for(let a=x;a<O;a++)t.put(a,o,o===86?"#98a0b8":o===87?S:I(a+(o-87)*2,26)===0?"#40465e":m(a*3+o*7)>.95?"#6c7490":
"#50566f");for(let o=97-Math.ceil((97-x)/20)*20;o<O;o+=20)t.rect(o,98,12,2,"#f0e4b8");return Ct(16,o=>{t.glow(o,89,5,4,"#70e0ff",.6),t.rect(o,89,2,1,"#b8f4ff")}),t}var A0={cobble:"cave",rollo:"rainforest",bruno:"spring",gus:"pond",moby:"harbour",brick:"site",nimbo:"clouds",nook:"street",noodle:"dunes"},k1={cave:"Lava cave",rainforest:"Rainfor\
est",spring:"Hot spring",pond:"Village pond",harbour:"Harbour",site:"Building site",clouds:"Above the clouds",street:"Evening street",dunes:"Dunes at night",room:"Room",meadow:"Mea\
dow",beach:"Beach",city:"City roof",desert:"Desert",woods:"Magic forest",cabin:"Northern lights",seafloor:"Sea floor",moon:"Moon",throne:"Throne room"},Re=e=>k1[e.split(":")[0]],x1=[
{id:"beach",rarity:"common"},{id:"city",rarity:"common"},{id:"desert",rarity:"uncommon"},{id:"woods",rarity:"uncommon"},{id:"cabin",rarity:"rare"},{id:"seafloor",rarity:"rare"},{id:"\
moon",rarity:"epic"}],j1=[{id:"throne",reward:"tip"}],Pe=e=>[...!e.custom&&Object.hasOwn(A0,e.id)?[{id:"",kind:"place",scene:A0[e.id]},{id:"room",kind:"room",scene:`room:${e.id}`},
{id:"meadow",kind:"meadow",scene:"meadow"}]:[{id:"",kind:"meadow",scene:"meadow"}],...x1.map(c=>({...c,kind:"trip",scene:c.id})),...j1.map(c=>({...c,kind:"reward",scene:c.id}))];var Sf={meadow:Ee,cave:fe,dunes:ce,seafloor:Ae,site:le,throne:re};for(let e of["rainforest","spring","pond","harbour","clouds","street"])Sf[e]=o1[e];for(let e of["beach","city","de\
sert","woods","cabin","moon"])Sf[e]=u1[e];for(let e in b1)Sf["room:"+e]=b1[e];var Hc=Object.keys(Sf),v1=e=>Math.max(0,Math.ceil((e-194)/2/8)*8),Bc=12,Bf=new Map;function E1(e,{width:f=194,
season:c="summer",dark:t=!1,up:o=0,down:a=0}={}){Sf[e]||(e="meadow");let r=v1(f),s=[e,r,o,a,e==="meadow"&&c,e==="meadow"&&t].join(),i=Bf.get(s);return i?Bf.delete(s):i=Sf[e](r,{season:c,
dark:t,up:o,down:a}),Bf.set(s,i),Bf.size>Bc&&Bf.delete(Bf.keys().next().value),i}function Ne(e,f,c={}){let t=E1(e,c),o=D(v1(c.width||194),c.up,c.down);return p1[Sf[e]?e:"meadow"](o,
f,t,c),o}function Fc(e,f,c,{f:t=0,feet:o=c-7,...a}={}){let r={...a,width:Math.max(f,194),up:Math.max(0,o-97),down:Math.max(0,c-o-7)},s=new of(f,c),i=E1(e,r),n=Ne(e,t,r),l=Math.floor(
(i.w-f)/2),h=r.up+97-o;for(let d=0;d<c;d++)for(let b=0;b<f;b++){let u=((d+h)*i.w+b+l)*4,M=(d*f+b)*4,w=n.data[u+3]/255;for(let p=0;p<3;p++)s.data[M+p]=i.data[u+p]+(n.data[u+p]-i.data[u+
p])*w;s.data[M+3]=255}return s}var Ue={...g1,...y1},zc=Object.keys(Ue);function _c(e,f,c,{feet:t=c-7,middle:o=f>>1,on:a=1,flip:r=!1}={}){let s=Math.max(o,f-o)+1,i=Ue[e](v1(s*2),{up:Math.
max(0,t-97),down:Math.max(0,c-t-7),on:a,flip:r}),n=new of(f,c),l=(i.w>>1)-o,h=Math.max(0,t-97)+97-t;for(let d=0;d<c;d++)n.data.set(i.data.subarray(((d+h)*i.w+l)*4,((d+h)*i.w+l+f)*4),
d*f*4);return n}export{Ff as a,H0 as b,R1 as c,Gc as d,_f as e,P1 as f,_e as g,H1 as h,ft as i,Y as j,z1 as k,ut as l,xt as m,Mt as n,jt as o,vt as p,Et as q,It as r,Ot as s,mt as t,wt as u,lt as v,
At as w,St as x,rt as y,V as z,et as A,ct as B,Dt as C,pt as D,Rt as E,gt as F,Pt as G,Nt as H,yt as I,Ut as J,ht as K,Tt as L,A0 as M,k1 as N,Re as O,x1 as P,j1 as Q,Pe as R,Jt as S,
_t as T,Qt as U,S as V,m as W,k as X,T as Y,of as Z,W as _,ot as $,$t as aa,ve as ba,Hc as ca,E1 as da,Ne as ea,Fc as fa,zc as ga,_c as ha,Kc as ia};
