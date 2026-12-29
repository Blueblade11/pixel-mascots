/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
var C3=Object.defineProperty;var Wr=(a,t)=>{for(var e in t)C3(a,e,{get:t[e],enumerable:!0})};var El=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],Ml=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],jl=[1,2,3,4,5,7,9,13,17,
25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],xl=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],vl=[16,17,18,0,
8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],Ol=new Uint8Array(259),t2=a=>{let t=0,e=29;for(;t<e;){let o=t+e+1>>1;jl[o]<=a?t=o:e=o-1}return t};for(let a=0,t=3;t<259;t++){for(;a<28&&El[a+1]<=
t;)a++;Ol[t]=a}var e2=a=>{let t=1,e=0;for(let o=0;o<a.length;){for(let i=Math.min(a.length,o+3800);o<i;o++)e+=t+=a[o];t%=65521,e%=65521}return(e<<16|t)>>>0};function bl(a,t){let e=new Uint8Array(
a.length),o=[...a.keys()].filter(c=>a[c]).map(c=>({n:a[c],all:[c]}));if(o.length<2)return e[o[0]?.all[0]??0]=1,e[o[0]?.all[0]?0:1]=1,e;let i=(c,h)=>c.n-h.n,s=o.sort(i),r=[];for(let c=0;c<
t;c++){o=[];let h=0,l=0;for(;h<s.length||l<r.length;)o.push(l>=r.length||h<s.length&&s[h].n<=r[l].n?s[h++]:r[l++]);if(c===t-1)break;r=[];for(let f=0;f+1<o.length;f+=2)r.push({n:o[f].
n+o[f+1].n,two:[o[f],o[f+1]]})}let n=c=>c.all?e[c.all[0]]++:c.two.forEach(n);return o.slice(0,2*s.length-2).forEach(n),e}function I3(a){let t=new Uint16Array(17),e=new Uint16Array(
a.length);for(let o of a)o&&t[o+1]++;for(let o=1,i=0;o<17;o++)t[o]=i=i+t[o]<<1;for(let o=0;o<a.length;o++){let i=a[o]?t[a[o]]++:0;for(let s=0;s<a[o];s++,i>>=1)e[o]=e[o]<<1|i&1}return e}
var Wl=class{constructor(t){this.a=new Uint8Array(t),this.n=this.v=this.k=0}put(t,e){for(this.v|=t<<this.k,this.k+=e;this.k>7;){if(this.n===this.a.length){let o=new Uint8Array(this.
a.length*2);o.set(this.a),this.a=o}this.a[this.n++]=this.v&255,this.v>>>=8,this.k-=8}}},gl=4e4,N3=24,Un=32768;function T3(a,t,e,o,i){let s=new Uint32Array(286),r=new Uint32Array(30);
s[256]=1;for(let b=0;b<o;b++)t[b]<256?s[t[b]]++:(s[257+Ol[t[b]-256]]++,r[t2(e[b])]++);let n=bl(s,15),c=bl(r,15),h=286,l=30;for(;h>257&&!n[h-1];)h--;for(;l>1&&!c[l-1];)l--;let f=[...n.
subarray(0,h),...c.subarray(0,l)],k=[];for(let b=0;b<f.length;){let g=b;for(;g<f.length&&f[g]===f[b];)g++;let M=g-b;if(f[b]===0)for(;M>2;){let x=Math.min(M,138);k.push(x>10?[18,x-11,
7]:[17,x-3,3]),M-=x}else for(k.push([f[b]]),M--;M>2;){let x=Math.min(M,6);k.push([16,x-3,2]),M-=x}for(;M-- >0;)k.push([f[b]]);b=g}let d=new Uint32Array(19);for(let[b]of k)d[b]++;let u=bl(
d,7),[w,p,m]=[n,c,u].map(I3),y=19;for(;y>4&&!u[vl[y-1]];)y--;a.put(i?5:4,3),a.put(h-257,5),a.put(l-1,5),a.put(y-4,4);for(let b=0;b<y;b++)a.put(u[vl[b]],3);for(let[b,g,M]of k)a.put(
m[b],u[b]),M&&a.put(g,M);for(let b=0;b<o;b++){let g=t[b];if(g<256){a.put(w[g],n[g]);continue}let M=Ol[g-256],x=t2(e[b]);a.put(w[257+M],n[257+M]),Ml[M]&&a.put(g-256-El[M],Ml[M]),a.put(
p[x],c[x]),xl[x]&&a.put(e[b]-jl[x],xl[x])}a.put(w[256],n[256])}var _l=class{constructor(t){this.out=new Wl(t),this.what=new Uint16Array(gl+300),this.far=new Uint16Array(gl+300),this.
n=0,this.out.put(120,8),this.out.put(156,8)}get full(){return this.n>=gl}byte(t){this.what[this.n++]=t}again(t,e){this.what[this.n]=256+t,this.far[this.n++]=e}part(t=!1){T3(this.out,
this.what,this.far,this.n,t),this.n=0}end(t){let{out:e}=this;this.part(!0),e.k&&e.put(0,8-e.k);for(let o of[24,16,8,0])e.put(t>>>o&255,8);return e.a.slice(0,e.n)}};async function Kn(a,t=async()=>{}){
let e=new _l(1024+(a.length>>2)),o=new Int32Array(32768).fill(-1),i=new Int32Array(Un),s=n=>{if(n+2>=a.length)return-1;let c=(a[n]<<10^a[n+1]<<5^a[n+2])&32767,h=o[c];return i[n&Un-
1]=h,o[c]=n,h},r=0;for(let n=0;n<a.length;){let c=s(n),h=2,l=0,f=Math.min(258,a.length-n);for(let k=0;c>=0&&n-c<=Un&&k<N3&&h<f;k++){if(a[c+h]===a[n+h]){let u=0;for(;u<f&&a[c+u]===a[n+
u];)u++;u>h&&(h=u,l=n-c)}let d=i[c&Un-1];if(d>=c)break;c=d}if(l){e.again(h,l);for(let k=1;k<h;k++)s(n+k);n+=h}else e.byte(a[n++]);e.full?(e.part(),await t()):++r&1023||await t()}return await t(),
e.end(e2(a))}var _r=a=>{let t=new Uint16Array(16),e=new Uint16Array(16),o=new Uint16Array(a.length);for(let i of a)t[i]++;t[0]=0;for(let i=1;i<16;i++)e[i]=e[i-1]+t[i-1];return a.forEach(
(i,s)=>{i&&(o[e[i]++]=s)}),{many:t,list:o}},G3=[_r(Uint8Array.from({length:288},(a,t)=>t<144?8:t<256?9:t<280?7:8)),_r(new Uint8Array(30).fill(5))],ui=()=>new Error("not all of it i\
s here");async function a2(a){let t=new Uint8Array(Math.max(1024,a.length*8)),e=0,o=2,i=0,s=0;if(a.length<6||(a[0]&15)!==8||(a[0]<<8|a[1])%31||a[1]&32)throw new Error("not pressed \
by us");let r=k=>{for(;s<k;){if(o>=a.length)throw ui();i|=a[o++]<<s,s+=8}let d=i&(1<<k)-1;return i>>>=k,s-=k,d},n=({many:k,list:d})=>{let u=0,w=0,p=0;for(let m=1;m<16;m++){u|=r(1);
let y=k[m];if(u-w<y)return d[p+u-w];p+=y,w=w+y<<1,u<<=1}throw ui()},c=k=>{if(e+k<=t.length)return;let d=new Uint8Array(Math.max(t.length*2,e+k));d.set(t),t=d},h=()=>{let k=r(5)+257,
d=r(5)+1,u=r(4)+4,w=new Uint8Array(19);for(let y=0;y<u;y++)w[vl[y]]=r(3);let p=_r(w),m=new Uint8Array(k+d);for(let y=0;y<m.length;){let b=n(p);if(b<16)m[y++]=b;else{let g=b===16?m[y-
1]:0,M=b===16?3+r(2):b===17?3+r(3):11+r(7);if(y+M>m.length||b===16&&!y)throw ui();m.fill(g,y,y+=M)}}return[_r(m.subarray(0,k)),_r(m.subarray(k))]};for(let k=0;!k;){k=r(1);let d=r(2);
if(d===3)throw ui();if(!d){i=s=0;let p=a[o]|a[o+1]<<8;if(o+=4,o+p>a.length)throw ui();c(p),t.set(a.subarray(o,o+p),e),e+=p,o+=p;continue}let[u,w]=d===1?G3:h();for(;;){let p=n(u);if(p===
256)break;if(p<256){c(1),t[e++]=p;continue}if(p>285)throw ui();let m=El[p-257]+r(Ml[p-257]),y=n(w),b=y<30?jl[y]+r(xl[y]):0;if(!b||b>e)throw ui();c(m);for(let g=0;g<m;g++,e++)t[e]=t[e-
b]}}let l=e2(t.subarray(0,e)),f=o-(s>>3);if(f+4>a.length||(a[f]<<24|a[f+1]<<16|a[f+2]<<8|a[f+3])>>>0!==l)throw ui();return t.slice(0,e)}var D3=Uint32Array.from({length:256},(a,t)=>{for(let e=0;e<8;e++)t=t&1?t>>>1^3988292384:t>>>1;return t}),P3=a=>{let t=-1;for(let e=0;e<a.length;e++)t=t>>>8^D3[(t^a[e])&255];return~t},
Er=(a,t)=>{let e=new Uint8Array(12+t.length),o=new DataView(e.buffer);return o.setUint32(0,t.length),e.set([...a].map(i=>i.charCodeAt(0)),4),e.set(t,8),o.setUint32(8+t.length,P3(e.
subarray(4,8+t.length))),e};function Y3(a){let t=new Map,e=new Uint8Array(a.length),o=-1,i=0;for(let s=0;s<a.length;s++){if(a[s]!==o&&(o=a[s],i=t.get(o),i===void 0)){if(t.size===256)
return null;t.set(o,i=t.size)}e[s]=i}return{colours:[...t.keys()],out:e}}var o2=a=>{let t=new Uint8Array(a.reduce((o,i)=>o+i.length,0)),e=0;for(let o of a)t.set(o,e),e+=o.length;return t},
H3=(a,t,e)=>{let o=new DataView(new ArrayBuffer(13));return o.setUint32(0,a),o.setUint32(4,t),o.setUint8(8,8),o.setUint8(9,e),o2([Uint8Array.of(137,80,78,71,13,10,26,10),Er("IHDR",
new Uint8Array(o.buffer))])};async function i2({width:a,height:t,px:e},o=async()=>{}){let i=Y3(e),s=i?1:4,r=i?i.out:new Uint8Array(e.buffer,e.byteOffset,e.length*4),n=1+a*s,c=new Uint8Array(
n*t);for(let l=0;l<t;l++){let f=l*n,k=r.subarray(l*a*s,(l+1)*a*s),d=l&&r.subarray((l-1)*a*s,l*a*s),u=!!d;for(let w=0;u&&w<k.length;w++)u=k[w]===d[w];u?c[f]=2:c.set(k,f+1)}await o();
let h=[H3(a,t,i?3:6)];return i&&(h.push(Er("PLTE",Uint8Array.from(i.colours.flatMap(l=>[l&255,l>>>8&255,l>>>16&255])))),h.push(Er("tRNS",Uint8Array.from(i.colours,l=>l>>>24)))),h.push(
Er("IDAT",await Kn(c,o)),Er("IEND",new Uint8Array)),o2(h)}var Vn=class{set src(t){Promise.resolve().then(()=>t?.width?(this.from=t,this.onload?.()):this.onerror?.(new Error("no picture")))}get width(){return this.from.width}get height(){return this.
from.height}get px(){return this.from.px}},r2=async(a,t)=>{let e=await i2(a,t);return{type:"image/png",arrayBuffer:async()=>e.buffer}},n2=({width:a,height:t,px:e})=>{let o=2166136261,
i=5381;for(let s=0;s<e.length;s++)o=Math.imul(o^e[s],16777619),i=Math.imul(i,33)+e[s]|0;return`${a}x${t} ${o} ${i}`},c2=(a,t)=>class l2{constructor(o=""){let i=typeof o=="string"?a(
o.replace(/^none$/,"")):o;["a","b","c","d","e","f"].forEach((s,r)=>this[s]=i[r])}multiply(o){let i=s=>[s.a,s.b,s.c,s.d,s.e,s.f];return new l2(t(i(this),i(o)))}},s2=/^(#[0-9a-f]{3,8}|rgba?\([^)]*\))$/i,
h2=a=>{let t=a?.style||{},e=[t.backgroundColor,t.background].find(o=>s2.test(o||""))||"transparent";return a?.opacity?{width:`${a.offsetWidth}px`,height:`${a.offsetHeight}px`,opacity:String(
a.opacity()),transform:`matrix(${a.matrix().join()})`,transformOrigin:"0 0",backgroundColor:e,backgroundImage:"none",color:s2.test(t.color||"")?t.color:"#ffffff",fontSize:/px$/.test(
t.fontSize||"")?t.fontSize:"14px",clipPath:"none",borderTopLeftRadius:"0px",borderTopWidth:"0px",boxShadow:"none",overflow:t.overflow||"visible",cursor:"auto"}:{backgroundColor:e,cursor:"\
auto"}};var kt=[1,0,0,1,0,0],ht=(a,t)=>[a[0]*t[0]+a[2]*t[1],a[1]*t[0]+a[3]*t[1],a[0]*t[2]+a[2]*t[3],a[1]*t[2]+a[3]*t[3],a[0]*t[4]+a[2]*t[5]+a[4],a[1]*t[4]+a[3]*t[5]+a[5]],$3=([a,t,e,o,i,s])=>{
let r=a*o-t*e;return r?[o/r,-t/r,-e/r,a/r,(e*s-o*i)/r,(t*i-a*s)/r]:null},Qn=new Map,f2=a=>{let t=Qn.get(a);if(t!==void 0)return t;let e;if(a[0]==="#"){let n=a.length<6?"#"+[...a.slice(
1)].map(c=>c+c).join(""):a;e=[1,3,5,7].map(c=>parseInt(n.slice(c,c+2)||"ff",16))}else{let n=(a.match(/[\d.]+%?/g)||[]).map((c,h)=>c.endsWith("%")?parseFloat(c)*(h<3?2.55:.01):+c);e=
n.length<3?[0,0,0,a==="transparent"?0:255]:[...n.slice(0,3),(n[3]??1)*255]}let[o,i,s,r]=e.map(n=>Math.max(0,Math.min(255,Math.round(n))));return t=(r<<24|s<<16|i<<8|o)>>>0,Qn.size>
4e3&&Qn.clear(),Qn.set(a,t),t},Xn=(a,t)=>{let e=(a>>>24)/255;if(e===1||!t)return a;if(!e)return t;let o=(t>>>24)/255*(1-e),i=e+o,s=r=>Math.round(((a>>>r&255)*e+(t>>>r&255)*o)/i)<<r;
return(Math.round(i*255)<<24|s(16)|s(8)|s(0))>>>0},wi=(a,t)=>t>=1?a:(Math.round((a>>>24)*t)<<24|a&16777215)>>>0,k2={em:1,letters:{"?":[.6,""]}},d2={pixel:k2,small:k2},u2=new Map;function L3(a,t){
let e=a.em+t,o=u2.get(e);if(o)return o;o=[];let i=[0,0],s=i,r=n=>{n[1]!==i[1]&&o.push([...i,...n]),i=n};for(let[,n,c]of(a.letters[t]?.[1]||"").matchAll(/([mlq])([^mlq]*)/g)){let h=(c.
match(/-?\d+/g)||[]).map(Number),l=[i[0]+h[0],i[1]+h[1]];if(n==="m")r(s),i=s=l;else if(n==="l")r(l);else{let f=[l[0]+h[2],l[1]+h[3]],k=i,d=6;for(let u=1;u<=d;u++){let w=u/d,p=1-w;r(
[0,1].map(m=>p*p*k[m]+2*p*w*l[m]+w*w*f[m]))}i=f}}return r(s),u2.set(e,o),o}var Zn=new Map;function F3(a,t,e,o,i,s){let r=[a.em,t,e.toFixed(2),o,i,s].join(),n=Zn.get(r);if(n)return n;
let c=e/a.em,h=L3(a,t).map(([l,f,k,d])=>[l*c+o,f*c+i,k*c+o,d*c+i]);if(!h.length)n={x:0,y:0,w:0,h:0,a:[]};else{let l=Math.ceil(s),f=Math.floor(Math.min(...h.flatMap(m=>[m[0],m[2]])))-
l,k=Math.floor(Math.min(...h.flatMap(m=>[m[1],m[3]])))-l,d=Math.ceil(Math.max(...h.flatMap(m=>[m[0],m[2]])))+l+2-f,u=Math.ceil(Math.max(...h.flatMap(m=>[m[1],m[3]])))+l+1-k,w=new Float32Array(
d*u+1);for(let[m,y,b,g]of h){let M=y<g?1:-1;M<0&&([m,y,b,g]=[b,g,m,y]);let x=(b-m)/(g-y);for(let v=Math.floor(y);v<g;v++){let W=Math.max(y,v),A=Math.min(g,v+1),O=(A-W)*M;if(!O)continue;
let R=m+(W-y)*x,j=m+(A-y)*x,[F,N]=R<j?[R,j]:[j,R],C=(v-k)*d-f,_=Math.floor(F),B=Math.ceil(N);if(B<=_+1){let H=(F+N)/2-_;w[C+_]+=O*(1-H),w[C+_+1]+=O*H}else{let H=1/(N-F),D=F-_,X=N-B+
1,q=.5*H*(1-D)**2,ot=.5*H*X**2;if(w[C+_]+=O*q,B===_+2)w[C+_+1]+=O*(1-q-ot);else{let I=H*(1.5-D);w[C+_+1]+=O*(I-q);for(let et=_+2;et<B-1;et++)w[C+et]+=O*H;w[C+B-1]+=O*(1-I-(B-_-3)*H-
ot)}w[C+B]+=O*ot}}}let p=new Uint8Array(d*u);for(let m=0;m<u;m++){let y=0;for(let b=0;b<d;b++)y+=w[m*d+b],p[m*d+b]=Math.min(255,Math.round(Math.abs(y)*255))}if(s){let m=new Uint8Array(
d*u);for(let y=0;y<u;y++)for(let b=0;b<d;b++){let g=p[y*d+b];if(g)for(let M=Math.max(0,y-l);M<=Math.min(u-1,y+l);M++)for(let x=Math.max(0,b-l);x<=Math.min(d-1,b+l);x++){let v=s+.5-
Math.hypot(x-b,M-y),W=g*Math.max(0,Math.min(1,v));W>m[M*d+x]&&(m[M*d+x]=W)}}p=m}n={x:f,y:k,w:d,h:u,a:p}}return Zn.size>6e3&&Zn.clear(),Zn.set(r,n),n}var w2=(a,t)=>a.letters[t]?t:"?",
p2={m:kt,box:null,globalAlpha:1,globalCompositeOperation:"source-over",fillStyle:"#000000",strokeStyle:"#000000",lineWidth:1,font:"10px",textAlign:"left",textBaseline:"alphabetic",
imageSmoothingEnabled:!0},Jn=class{constructor(t){this.canvas=t,this.fresh()}fresh(){Object.assign(this,p2,{stack:[]})}save(){this.stack.push(Object.fromEntries(Object.keys(p2).map(
t=>[t,this[t]])))}restore(){this.stack.length&&Object.assign(this,this.stack.pop())}translate(t,e){this.m=ht(this.m,[1,0,0,1,t,e])}scale(t,e){this.m=ht(this.m,[t,0,0,e,0,0])}setTransform(...t){
this.m=t}beginPath(){this.path=null}rect(...t){this.path=t}clip(){let t=this.room(...this.path),e=this.box;this.box=e?[Math.max(t[0],e[0]),Math.max(t[1],e[1]),Math.min(t[2],e[2]),Math.
min(t[3],e[3])]:t}room(t,e,o,i){let{m:s}=this;if(!s[1]&&!s[2]&&s[0]>0&&s[3]>0)return[Math.round(s[0]*t+s[4]-1e-6),Math.round(s[3]*e+s[5]-1e-6),Math.round(s[0]*(t+o)+s[4]-1e-6),Math.
round(s[3]*(e+i)+s[5]-1e-6)];let r=[s[0]*t+s[2]*e,s[0]*(t+o)+s[2]*e,s[0]*t+s[2]*(e+i),s[0]*(t+o)+s[2]*(e+i)],n=[s[1]*t+s[3]*e,s[1]*(t+o)+s[3]*e,s[1]*t+s[3]*(e+i),s[1]*(t+o)+s[3]*(e+
i)];return[Math.min(...r)+s[4],Math.min(...n)+s[5],Math.max(...r)+s[4],Math.max(...n)+s[5]].map(c=>Math.round(c-1e-6))}seen([t,e,o,i]){let{canvas:s,box:r}=this,n=[Math.max(0,t),Math.
max(0,e),Math.min(s.width,o),Math.min(s.height,i)];return r?[Math.max(n[0],r[0]),Math.max(n[1],r[1]),Math.min(n[2],r[2]),Math.min(n[3],r[3])]:n}mixer(){let t=this.globalCompositeOperation;
return t==="copy"?e=>e:t==="source-in"?(e,o)=>wi(e,(o>>>24)/255):Xn}tint(t,e){let{width:o,px:i}=this.canvas,[s,r,n,c]=this.seen(t),h=0,l=e;if(e>>>24)for(let f=r;f<c;f++)for(let k=f*
o+s,d=f*o+n;k<d;k++)i[k]!==h&&(l=Xn(e,h=i[k])),i[k]=l;this.canvas.turn++}lay(t,e,o,i){let{width:s,px:r}=this.canvas,[n,c,h,l]=this.seen(t),f=t[0],k=h-n,d=-1,u=!1;if(k>0)for(let w=c;w<
l;w++){let p=i(w),m=w*s+n;if(p===d&&u){r.copyWithin(m,m-s,m-s+k);continue}d=p,u=!0;for(let y=0,b=n-f;y<k;y++,b++){let g=e[p+o[b]];g>=4278190080?r[m+y]=g:(u=!1,g>16777215&&(r[m+y]=Xn(
g,r[m+y])))}}this.canvas.turn++}put(t,e){let{canvas:o}=this,[i,s,r,n]=this.seen(t),c=this.mixer(),h=this.globalCompositeOperation;if(h!=="source-over"){let[l,f,k,d]=this.seen([0,0,
o.width,o.height]);for(let u=f;u<d;u++)for(let w=l;w<k;w++)(w<i||u<s||w>=r||u>=n)&&(o.px[u*o.width+w]=0)}for(let l=s;l<n;l++)for(let f=i,k=l*o.width+i;f<r;f++,k++){let d=e(f,l);(d>>>
24||h!=="source-over")&&(o.px[k]=c(d,o.px[k]))}o.turn++}turned(t,e,o,i,s){let r=$3(this.m);if(!r)return;let[n,c,h,l]=this.room(t,e,o,i);this.put([n-1,c-1,h+1,l+1],(f,k)=>{let d=r[0]*
(f+.5)+r[2]*(k+.5)+r[4]-t,u=r[1]*(f+.5)+r[3]*(k+.5)+r[5]-e;return d>=0&&u>=0&&d<o&&u<i?s(d,u):0})}fillRect(t,e,o,i){let s=wi(f2(this.fillStyle),this.globalAlpha);if(this.m[1]||this.
m[2])return this.turned(t,e,o,i,()=>s);let r=this.room(t,e,o,i);if(this.globalCompositeOperation==="source-over"){if(s<4278190080)return this.tint(r,s);let{canvas:n}=this,[c,h,l,f]=this.
seen(r);if(l>c)for(let k=h;k<f;k++)n.px.fill(s,k*n.width+c,k*n.width+l);n.turn++;return}return this.put(r,()=>s)}clearRect(t,e,o,i){let{canvas:s}=this,[r,n,c,h]=this.seen(this.room(
t,e,o,i));if(c>r)for(let l=n;l<h;l++)s.px.fill(0,l*s.width+r,l*s.width+c);s.turn++}drawImage(t,...e){let{width:o,px:i}=t,s=t.height,[r,n,c,h,l,f,k,d]=e.length>4?e:[0,0,o,s,e[0],e[1],
e[2]??o,e[3]??s],{m:u,globalAlpha:w}=this;if(!(k>0)||!(d>0)||!(c>0)||!(h>0)||!i)return;let p=(N,C)=>i[Math.min(s-1,Math.floor(C))*o+Math.min(o-1,Math.floor(N))];if(u[1]||u[2])return this.
turned(l,f,k,d,(N,C)=>wi(p(r+N/k*c,n+C/d*h),w));let m=this.room(l,f,k,d),[y,b,g,M]=m,x=c/(g-y)*Math.sign(u[0]),v=h/(M-b)*Math.sign(u[3]),W=u[0]<0?r+c:r,A=u[3]<0?n+h:n;if(this.imageSmoothingEnabled&&
(Math.abs(x)%1||Math.abs(v)%1||Math.abs(x)>1))return this.put(m,(N,C)=>wi(z3(i,o,[W+(N-y)*x,W+(N+1-y)*x],[A+(C-b)*v,A+(C+1-b)*v],[r,n,c,h]),w));let O=Int32Array.from({length:Math.max(
0,g-y)},(N,C)=>Math.min(o-1,Math.floor(W+(C+.5)*x))),R=N=>Math.min(s-1,Math.floor(A+(N-b+.5)*v))*o;if(w===1&&this.globalCompositeOperation==="source-over")return this.lay(m,i,O,R);
let j=-1,F=0;return this.put(m,(N,C)=>{C!==j&&(j=C,F=R(C));let _=i[F+O[N-y]];return w===1?_:wi(_,w)})}createImageData(t,e){return{width:t,height:e,data:new Uint8ClampedArray(t*e*4)}}getImageData(t,e,o,i){
let{canvas:s}=this,r=new Uint32Array(o*i);for(let n=0;n<i;n++)if(e+n>=0&&e+n<s.height){let c=(e+n)*s.width+t;r.set(s.px.subarray(c,Math.min(c+o,(e+n+1)*s.width)),n*o)}return{width:o,
height:i,data:new Uint8ClampedArray(r.buffer)}}putImageData(t,e=0,o=0){let{canvas:i}=this,{width:s,height:r,data:n}=t,c=new Uint32Array(n.buffer,n.byteOffset,s*r);if(!e&&!o&&s===i.
width&&r===i.height)i.px=c.slice();else for(let h=Math.max(0,-o);h<Math.min(r,i.height-o);h++)for(let l=Math.max(0,-e);l<Math.min(s,i.width-e);l++)i.px[(o+h)*i.width+e+l]=c[h*s+l];
i.turn++}get type(){let t=+/([\d.]+)px/.exec(this.font)?.[1]||10,e=/'Pixel Mascots'/.test(this.font)?d2.pixel:d2.small;return{size:t,font:e}}measureText(t){let{size:e,font:o}=this.
type;return{width:[...String(t)].reduce((i,s)=>i+o.letters[w2(o,s)][0],0)*e/o.em}}letter({w:t,h:e,a:o},i,s,r){let{width:n,px:c}=this.canvas,[h,l,f,k]=this.seen([i,s,i+t,s+e]);for(let d=l;d<
k;d++)for(let u=h,w=(d-s)*t+h-i,p=d*n+h;u<f;u++,w++,p++)o[w]&&(c[p]=Xn(wi(r,o[w]/255),c[p]));this.canvas.turn++}words(t,e,o,i,s=0){let{font:r,size:n}=this.type,{m:c}=this,h=Math.hypot(
c[0],c[1]),l=n*h,f=this.measureText(t).width,k=e-{left:0,start:0,center:f/2,right:f,end:f}[this.textAlign],d=o+({top:.8,middle:.33}[this.textBaseline]||0)*n,u=wi(f2(i),this.globalAlpha),
w=k;for(let p of String(t)){let m=w2(r,p),y=c[0]*w+c[2]*d+c[4],b=c[1]*w+c[3]*d+c[5],[g,M]=[y,b].map(R=>Math.round(R*4)/4),[x,v]=[Math.floor(g),Math.floor(M)],W=F3(r,m,l,g-x,M-v,s*h),
[A,O]=[x+W.x,v+W.y];W.w&&this.globalCompositeOperation==="source-over"?this.letter(W,A,O,u):W.w&&this.put([A,O,A+W.w,O+W.h],(R,j)=>wi(u,W.a[(j-O)*W.w+R-A]/255)),w+=r.letters[m][0]*
n/r.em}}fillText(t,e,o){this.words(t,e,o,this.fillStyle)}strokeText(t,e,o){this.words(t,e,o,this.strokeStyle,this.lineWidth/2)}};function z3(a,t,[e,o],[i,s],[r,n,c,h]){e>o&&([e,o]=
[o,e]),i>s&&([i,s]=[s,i]),o-e<1&&([e,o]=[(e+o)/2-.5,(e+o)/2+.5]),s-i<1&&([i,s]=[(i+s)/2-.5,(i+s)/2+.5]);let l=0,f=0,k=0,d=0,u=0;for(let w=Math.floor(i);w<s;w++){let p=Math.min(w+1,
s)-Math.max(w,i),m=Math.max(n,Math.min(n+h-1,w))*t;for(let y=Math.floor(e);y<o;y++){let b=p*(Math.min(y+1,o)-Math.max(y,e)),g=a[m+Math.max(r,Math.min(r+c-1,y))],M=b*(g>>>24);u+=b,d+=
M,l+=M*(g&255),f+=M*(g>>>8&255),k+=M*(g>>>16&255)}}return d?(Math.round(d/u)<<24|Math.round(k/d)<<16|Math.round(f/d)<<8|Math.round(l/d))>>>0:0}var Es=new Map,e0=new Map,a0=0,M2=(a,t=0,e=0)=>(Es.set(++a0,{fn:a,at:performance.now()+(+t||0),every:e}),a0),Q=(a,t)=>M2(a,t),bt=(a,t)=>M2(a,t,Math.max(4,t||0)),rt=a=>{Es.delete(a)},
gt=rt,vt=a=>(e0.set(++a0,a),a0),Mt=a=>{e0.delete(a)},Dt=()=>Math.min(...[...Es.values()].map(a=>a.at));function Rt(a=performance.now()){for(let[e,o]of[...Es].filter(([,i])=>i.at<=a).
sort((i,s)=>i[1].at-s[1].at))Es.has(e)&&(o.every?o.at=a+o.every:Es.delete(e),o.fn());let t=[...e0.values()];e0.clear();for(let e of t)e(a);for(let e of[...t0])e.step(a)}var jr=new Map,
dt=(a,t)=>{jr.has(a)||jr.set(a,new Set),jr.get(a).add(t)},ut=(a,t)=>{jr.get(a)?.delete(t)},Ot=(a,t={})=>{for(let e of[...jr.get(a)||[]])e({type:a,preventDefault(){},...t})},t0=new Set,
Sl=class{constructor(t,e,o){let i=e.length-1;this.keys=e.map((s,r)=>({at:s.offset??r/i,m:s.transform&&Rl(s.transform,t),o:s.opacity})),Object.assign(this,{e:t,ms:o.duration||1,delay:o.
delay||0,fill:o.fill,easing:o.easing,t0:performance.now()}),t0.add(this)}step(t){let e=t-this.t0-this.delay;if(e<0&&this.fill!=="both")return;let o=Math.max(0,Math.min(1,e/this.ms)),
i=o===1;this.easing==="ease-out"?o=1-(1-o)**2:this.easing==="ease-in"?o*=o:/ease/.test(this.easing)&&(o=o*o*(3-2*o));let s=Math.max(0,this.keys.findLastIndex(l=>l.at<=o)),r=this.keys[s],
n=this.keys[Math.min(s+1,this.keys.length-1)],c=n.at>r.at?(o-r.at)/(n.at-r.at):0,h=(l,f)=>l+(f-l)*c;this.now={m:r.m&&r.m.map((l,f)=>h(l,(n.m||r.m)[f])),o:r.o===void 0?void 0:h(+r.o,
+(n.o??r.o))},this.e.motion=this,i&&(t0.delete(this),(!this.fill||this.fill==="none"||this.fill==="backwards")&&this.cancel(),this.onfinish?.())}cancel(){t0.delete(this),this.e.motion===
this&&(this.e.motion=null)}};var qn=new Map;function Rl(a,t){if(!a)return kt;let e=qn.get(a);if(e&&!a.includes("%"))return e;e=kt;for(let[,o,i]of a.matchAll(/(\w+)\(([^)]*)\)/g)){let s=i.split(","),r=[t?.offsetWidth||
0,t?.offsetHeight||0],n=s.map((h,l)=>h.includes("%")?parseFloat(h)/100*r[o==="translateY"?1:l]:parseFloat(h)),c=s[0].includes("deg")?n[0]*Math.PI/180:n[0];e=ht(e,o==="translate"?[1,
0,0,1,n[0],n[1]||0]:o==="translateX"?[1,0,0,1,n[0],0]:o==="translateY"?[1,0,0,1,0,n[0]]:o==="rotate"?[Math.cos(c),Math.sin(c),-Math.sin(c),Math.cos(c),0,0]:o==="scale"?[n[0],0,0,n[1]??
n[0],0,0]:o==="scaleX"?[n[0],0,0,1,0,0]:o==="scaleY"?[1,0,0,n[0],0,0]:o==="skewX"?[1,0,Math.tan(c),1,0,0]:o==="matrix"?n:kt)}return qn.size>4e3&&qn.clear(),qn.set(a,e),e}var Ct=c2(
Rl,ht),It=Vn,xt=class{constructor(t,e,o=t.length/4/e){Object.assign(this,{width:e,height:o,data:t})}},y2={"pxm-front":5,"pxm-back":0,"pxm-top":3,"pxm-behind":1,"pxm-among":2,"pxm-s\
hade":0,"pxm-say":6,"pxm-wish":6},m2={"pxm-pet":2,"pxm-thing":4,"pxm-ball":4,"pxm-little":4,"pxm-extra":4},b2=a=>a.startsWith("--")?a:a.replace(/-(\w)/g,(t,e)=>e.toUpperCase()),Bl=class{constructor(t){
Object.defineProperty(this,"e",{value:t,enumerable:!1})}setProperty(t,e){this[b2(t)]=e}set cssText(t){for(let e of t.split(";")){let o=e.indexOf(":");o>0&&(this[b2(e.slice(0,o).trim())]=
e.slice(o+1).trim())}}},lt={w:8,h:16,most:30};function Wt(a,t=lt.most){let e=String(a).split(`
`);if(e.length>1)return e.flatMap(s=>Wt(s,t));let o=[],i="";for(let s of e[0].split(/\s+/)){for(;s.length>t;)i&&o.push(i),o.push(s.slice(0,t)),s=s.slice(t),i="";i&&i.length+1+s.length>
t?(o.push(i),i=s):i=i?`${i} ${s}`:s}return i&&o.push(i),o}var U3=0,wt=class{constructor(t){Object.assign(this,{tagName:t.toUpperCase(),kids:[],parentElement:null,names:new Set,told:{},
style:new Bl(this),n:++U3}),this._text="",this.fades=null,t==="canvas"&&Object.assign(this,{px:new Uint32Array(300*150),_w:300,_h:150,turn:0});let e=this.names;this.classList={add:(...o)=>o.
forEach(i=>this.gets(i)),remove:(...o)=>o.forEach(i=>e.delete(i)),contains:o=>e.has(o),toggle:(o,i=!e.has(o))=>(i?this.gets(o):e.delete(o),i)}}gets(t){!t||this.names.has(t)||(this.
names.add(t),t==="pxm-fade"&&(this.fades={from:this.opacity(),to:0,t0:performance.now(),ms:200}))}get className(){return[...this.names].join(" ")}set className(t){this.names.clear();
for(let e of t.split(/\s+/))e&&this.names.add(e)}get textContent(){return this._text||this.kids.map(t=>t.textContent).join("")}set textContent(t){this.replaceChildren(),this._text=
String(t)}get width(){return this._w}set width(t){this._w=t|0,this.blank()}get height(){return this._h}set height(t){this._h=t|0,this.blank()}blank(){this.px&&(this.px=new Uint32Array(
this._w*this._h),this.pen?.fresh(),this.turn++)}getContext(){return this.pen||=new Jn(this)}toDataURL(){return this}mark(){return n2(this)}toBlob(t){r2(this,g2(e=>Q(e))).then(t,()=>t(
null))}put(t,e){t.remove(),this.kids.splice(e,0,t),t.parentElement=this}append(...t){for(let e of t)e.remove(),this.put(e,this.kids.length)}appendChild(t){return this.append(t),t}prepend(t){
this.put(t,0)}before(t){t!==this&&(t.remove(),this.parentElement?.put(t,this.parentElement.kids.indexOf(this)))}after(t){t!==this&&(t.remove(),this.parentElement?.put(t,this.parentElement.
kids.indexOf(this)+1))}remove(){let t=this.parentElement?.kids;t&&t.splice(t.indexOf(this),1),this.parentElement=null}replaceChildren(){for(let t of[...this.kids])t.remove()}get isConnected(){
let t=this;for(;t.parentElement;)t=t.parentElement;return!!t.root}contains(t){for(;t;t=t.parentElement)if(t===this)return!0;return!1}compareDocumentPosition(t){let e=this.parentElement?.
kids||[];return e.indexOf(t)>e.indexOf(this)?4:2}getElementsByTagName(t){let e=[],o=t.toUpperCase(),i=s=>{for(let r of s.kids)r.tagName===o&&e.push(r),i(r)};return i(this),e}get children(){
return this.kids}querySelector(t){return this.getElementsByTagName(t)[0]||null}matches(){return!1}closest(){return null}setAttribute(t,e){this.told[t]=String(e)}getAttribute(t){return this.
told[t]??null}get offsetWidth(){if(this.names.has("pxm-say"))return Math.max(...this.said.map(e=>e.length))*lt.w+2*lt.w;if(this._text)return this._text.length*lt.w;let t=parseFloat(
this.style.width);return Number.isFinite(t)?t:this.px?this._w:0}get offsetHeight(){if(this.names.has("pxm-say"))return this.said.length*lt.h;if(this._text)return lt.h;let t=parseFloat(
this.style.height);return Number.isFinite(t)?t:this.px&&this._w?this.offsetWidth*this._h/this._w:0}get most(){return lt.most+(lt.most>33&&this.names.has("pxm-tag")?4:0)}get said(){
return(this.wrapped?.text===this.textContent?this.wrapped:this.wrapped={text:this.textContent,l:Wt(this.textContent,this.most)}).l}get offsetLeft(){return parseFloat(this.style.left)||
0}get offsetTop(){return parseFloat(this.style.top)||0}get clientWidth(){return this.offsetWidth}get clientHeight(){return this.offsetHeight}get level(){let t=this.style.zIndex;if(t!==
void 0&&t!=="")return+t;for(let e in y2)if(this.names.has(e))return y2[e];for(let e in m2)if(this.names.has(e))return m2[e];return 0}matrix(){let t=this.style,o=this.motion?.now?.m||
Rl(t.transform,this);if(t.scale){let[i,s=i]=String(t.scale).split(" ").map(Number);o=ht([i,0,0,s,0,0],o)}if(o!==kt&&t.transformOrigin&&!/^0 0/.test(t.transformOrigin)){let i=[this.
offsetWidth,this.offsetHeight],[s,r]=t.transformOrigin.split(" ").map((n,c)=>n.includes("%")?parseFloat(n)/100*i[c]:parseFloat(n));o=ht(ht([1,0,0,1,s,r],o),[1,0,0,1,-s,-r])}return o}opacity(t=performance.
now()){let e=this.style.opacity,o=e===void 0||e===""?this.names.has("pxm-shade")?0:1:+e;if(this.motion?.now?.o!==void 0)return this.motion.now.o;let i=/opacity ([\d.]+)(ms|s)/.exec(
this.style.transition||""),s=this.names.has("pxm-shade")?700:i?i[1]*(i[2]==="s"?1e3:1):0;this.names.has("pxm-fade")?o=0:s&&this.fades?.to!==o&&(this.fades={from:this.fades?this.shown??
o:this.names.has("pxm-shade")?0:1,to:o,t0:t,ms:s});let r=this.fades;if(r&&(s||this.names.has("pxm-fade"))){let n=Math.min(1,(t-r.t0)/r.ms);o=r.from+(r.to-r.from)*n}return this.shown=
o}getBoundingClientRect(){let t=this.offsetWidth,e=this.offsetHeight,o=this.matrix();for(let l=this.parentElement;l;l=l.parentElement)o=ht(l.matrix(),o);let i=[o[4],o[4]+o[0]*t,o[4]+
o[2]*e,o[4]+o[0]*t+o[2]*e],s=[o[5],o[5]+o[1]*t,o[5]+o[3]*e,o[5]+o[1]*t+o[3]*e],r=Math.min(...i),n=Math.max(...i),c=Math.min(...s),h=Math.max(...s);return{left:r,right:n,top:c,bottom:h,
x:r,y:c,width:n-r,height:h-c}}getClientRects(){return this.isConnected?[this.getBoundingClientRect()]:[]}checkVisibility(){return!0}animate(t,e){return new Sl(this,t,typeof e=="num\
ber"?{duration:e}:e)}setPointerCapture(){pi.on=this}},yt=new wt("div");yt.root=!0;var Yt=[],nt={hidden:!1,visibilityState:"visible",baseURI:"https://localhost/",fonts:{load:async()=>[]},
body:yt,createElement:a=>new wt(a),hasFocus:()=>nt.focused!==!1,addEventListener:dt,removeEventListener:ut,elementsFromPoint:(a,t)=>Yt.filter(e=>a>=e.left&&a<=e.right&&t>=e.top&&t<=
e.bottom)},_t=h2,Et=2,Nt=a=>{Et=a},mt=void 0,Al=new Map,At={onWrite:null},jt={getItem:a=>Al.get(a)??null,setItem:(a,t)=>{Al.set(a,t),At.onWrite?.(a,t)},removeItem:a=>Al.delete(a)},
pi={on:null,pressed:null},K3=["pxm-wish","pxm-hit","pxm-more","pxm-thing","pxm-coin","pxm-ball","pxm-little","pxm-press"];function V3(a,t,e){if(a.style.pointerEvents==="none"||a.style.
visibility==="hidden"||a.names.has("pxm-more")&&!a.parentElement.names.has("pxm-near")||!(a.names.has("pxm-say")&&a.tagName==="BUTTON")&&!K3.some(s=>a.names.has(s))||a.names.has("p\
xm-picked"))return!1;let i=a.getBoundingClientRect();return a.kids[0]?.px&&!i.height&&(i=a.kids[0].getBoundingClientRect()),a.names.has("pxm-more")&&(i={...i,right:i.left+St(a)+8,bottom:i.
top+St(a)+8}),t>=i.left&&t<=i.right&&e>=i.top&&e<=i.bottom}var St=a=>parseFloat(a.style["--dots"])||22;function Pt(a,t){let e=null,o=(i,s)=>{V3(i,a,t)&&(!e||s>=e.z)&&(e={e:i,z:s});
for(let r of i.kids)o(r,i===yt?r.level:s)};for(let i of yt.kids)o(i,i.level);return e?.e||null}function Tt(a,t,e,o=0){let i=pi.on||Pt(t,e),s={type:"pointer"+a,clientX:t,clientY:e,button:o,
buttons:a==="up"?0:pi.pressed||a==="down"?1:0,pointerType:"mouse",pointerId:1,isTrusted:!0,target:i,preventDefault(){}};if(a==="down"&&(pi.pressed=i),Ot(s.type,s),a==="down"&&o===2){
pi.pressed=null,i?.oncontextmenu?.(s);return}if(i?.["on"+s.type]?.(s),a!=="up")return;let r=pi.pressed;pi.on=pi.pressed=null,r&&Pt(t,e)===r&&(Ot("click",{...s,type:"click"}),r.onclick?.(
s))}var g2=(a,t=40)=>{let e=performance.now();return async()=>{performance.now()-e<t||(await new Promise(a),e=performance.now())}};var Q3={cobble:["campfire","marshmallow","tale"],moby:["full","load","over","ponder","proud","rush","scribe","shaken","shower","snore","sulk","teach"]},X3={cobble:["flowers","none",
"moss","clay","disco","quartz","cauldron","potion"],bruno:["goldbow","butterfly"],gus:["glitter","peacock","hen","tree"],moby:["scarf","monocle","firework","cupid","meadow","balloo\
ns"],brick:"lights rocket hearts nest squirrel candle clock flowerbox castle telly chimney robot court".split(" "),nimbo:"propeller dish bulb goblin antlers frog chicks owl ghost l\
antern gale thunder".split(" "),nook:"vane aerial cat washing stuck wreath lovebirds stork ears swallows witch stand birdhouse rabbit treehouse haunted gingerbread arcade fridge ca\
ped".split(" ")},x2=["outfit","hat","neck","suit","face"],Z3=[...x2,"colour","lava","dir","flip","shadow","laid"],J3=["gaze","lx","ly","settled"],q3=(a,t)=>Object.keys(t).every(e=>Z3.
includes(e)||t.settled&&J3.includes(e)||t[e]===void 0||t[e]===null||t[e]===!1)&&!x2.some(e=>t[e]&&`${t[e]}`.split("+").some(o=>o.includes(":")||X3[a.id]?.includes(o)))&&!`${t.colour||
""}`.includes(":");function tp(a,t,e,o=1){if(Q3[a.id]?.includes(t))return;let i=a.intro(t),s=a.total(t,2)-a.total(t,1);if(!(!(s>0)||e<i+s||e>=a.total(t,o)-a.outro(t)-s))return i+s+
(e-i)%s}var Cl=a=>{if(a===null||["string","number","boolean","undefined"].includes(typeof a))return typeof a=="string"?JSON.stringify(a):`${a}`;if(Array.isArray(a)){let e=a.map(Cl);
return e.includes("")?"":`[${e}]`}if(typeof a!="object"||Object.getPrototypeOf(a)!==Object.prototype)return"";let t="{";for(let e in a){if(a[e]===void 0)continue;let o=Cl(a[e]);if(!o)
return"";t+=`${e}:${o},`}return t+"}"},ep=a=>{let t={asked:!1},e=[];return a.forEach((o,i)=>Object.defineProperty(e,i,{enumerable:!0,get:()=>(t.asked=!0,o)})),[t,e]},Ar=class{constructor(t,e,o,i,s,r,n){
Object.assign(this,{w:t,h:e,x:o,y:i,wide:s,inks:r,dots:n})}get bytes(){return 120+this.dots.length+this.inks.length*4}fill(t){let{w:e,x:o,y:i,wide:s,inks:r,dots:n}=this;for(let c=0,
h=i*e+o;c<n.length;h+=e)for(let l=0;l<s;l++,c++)t[h+l]=r[n[c]]}like(t){let e=(o,i)=>o.length===i.length&&o.every((s,r)=>s===i[r]);return this.w===t.w&&this.h===t.h&&this.x===t.x&&this.
y===t.y&&this.wide===t.wide&&e(this.inks,t.inks)&&e(this.dots,t.dots)}};function ap(a,t,e,o){let i=t,s=-1,r=e,n=-1;for(let k=0,d=0;k<e;k++)for(let u=0;u<t;u++,d++)a[d]&&(u<i&&(i=u),
u>s&&(s=u),k<r&&(r=k),n=k);if(s<0)return new Ar(t,e,0,0,0,Uint32Array.of(0),new Uint8Array);let c=s-i+1,h=new Uint8Array(c*(n-r+1)),l=[0],f=new Map;for(let k=r,d=0;k<=n;k++)for(let u=i;u<=
s;u++,d++){let w=a[k*t+u];if(!w)continue;let p=f.get(w);if(p===void 0){if(l.length>255)return null;f.set(w,p=l.length),l.push(o(w))}h[d]=p}return new Ar(t,e,i,r,c,Uint32Array.from(
l),h)}var v2=a=>a instanceof Ar,o0=Symbol("it depends on the room"),i0=class{constructor(t,e=6e6){Object.assign(this,{ink:t,most:e,bytes:0,named:new Map,alike:new Map,ids:new WeakMap,
count:0})}clear(){this.named.clear(),this.alike.clear(),this.bytes=0}name(t,e,o,i){let{cycles:s,room:r,from:n,mix:c,...h}=i;if(n||!t.anims[e])return"";let l=Cl(h),f=l&&q3(t,h)?tp(t,
e,o,s):void 0;if(!l)return"";let k=this.ids.get(t);return k||this.ids.set(t,k=++this.count),`${k} ${e} ${f??`${o}!`} ${s} ${l}`}get(t,e,o,i){let s=!i.settled&&(i.gaze||i.lx!==void 0)||
t.custom?"":this.name(t,e,o,i);if(!s)return{drawn:t.draw(e,o,i)};let r=this.find(s);if(r===o0&&(r=this.find(s+=` ${i.room}`)),r)return{kept:r};let[n,c]=i.room?ep(i.room):[],h=t.draw(
e,o,c?{...i,room:c}:i);return n?.asked&&!s.endsWith(` ${i.room}`)&&(this.put(s,o0),s+=` ${i.room}`),{drawn:h,kept:this.put(s,ap(h,t.W,t.H,this.ink))}}find(t){let e=this.named.get(t);
if(e)return this.named.delete(t),this.named.set(t,e),e}put(t,e){if(e){if(e!==o0){let o=e.x*31+e.y;for(let s=0;s<e.dots.length;s++)o=Math.imul(o,31)+e.dots[s]|0;let i=this.alike.get(
o);i?.like(e)?e=i:(e.sum=o,e.names=0,this.alike.set(o,e),this.bytes+=e.bytes),e.names++}for(this.named.set(t,e),this.bytes+=t.length+120;this.bytes>this.most&&this.named.size>1;){let[
o,i]=this.named.entries().next().value;this.named.delete(o),this.bytes-=o.length+120,!(i===o0||--i.names)&&(this.bytes-=i.bytes,this.alike.get(i.sum)===i&&this.alike.delete(i.sum))}
return e}}};var po=new Promise(()=>{});var Y=()=>performance.now(),Il=864e5,G=(a,t,e)=>a+(t-a)*e,it=a=>a*a*(3-2*a),Gt=a=>4*a*(1-a),r0=(a,t)=>{if(!a?.beats)return 0;let e=(t-a.at)/1e3;for(let[o,i,s]of a.beats)if(e>=o&&e<
o+i)return s;return 0},Qi=(a,t,e,o=1/0,i=.92)=>{let s=a.reduce((c,h,l)=>c+(l?h.half+a[l-1].half:0),0)*i,r=s>o?Math.max(0,o/s):1,n=new Map;return a.forEach((c,h)=>{h&&(t+=e*(c.half+
a[h-1].half)*i*r),n.set(c,t)}),n},ee=(a,t,e)=>{let o=nt.createElement(a);return o.className=t,a==="button"&&(o.type="button"),e?.append(o),o},O2=1,yi=()=>{let a=Et;return a>0?O2=a:
O2},ae=a=>{let t=yi();return Math.round(a*t)/t},W2={small:1,medium:1.5,large:2,huge:3};function s0(a){if(a==="compact")return(s0("small")+s0("medium"))/2;let t=yi(),e=0;for(let o in W2)
if(e=Math.max(e+1,Math.round(W2[o]*t)),o===a)break;return e/t}var n0=(a,t=1)=>{let e=yi();return t===1?a:Math.max(1,Math.round(a*t*e))/e};function mi({left:a,wide:t,side:e,edge:o,flip:i,
low:s=0}){if(!e)return s?`inset(-40px -40px ${s}px)`:"";let r=Math.max(0,e>0?a+t-o:o-a),n=e>0!=!!i;return`inset(-40px ${n?r:-40}px ${s}px ${n?-40:r}px)`}var Sr=(a,t)=>{let e=a?a.indexOf(
t):-1;e>=0&&a.splice(e,1)},c0=a=>a?.own||a;var _2=new Map,E2=a=>{let t=_2.get(a);if(t===void 0){let e=a.length<6?"#"+[...a.slice(1)].map(i=>i+i).join(""):a,o=i=>parseInt(e.slice(i,i+2)||"ff",16);_2.set(a,t=(o(7)<<24|o(5)<<16|
o(3)<<8|o(1))>>>0)}return t},j2=new i0(E2),Xi=new WeakMap,r7=a=>Xi.get(a);function Me(a,t,e,o){if(a.show)return a.show(t,e,o);let i=Xi.get(a)?.n||1,s=t*i;Xi.set(a,{w:t,h:e,px:o,n:i}),
(a.width!==s||a.height!==e*i)&&(a.width=s,a.height=e*i);let r=a.getContext("2d"),n=r.createImageData(s,e*i),c=new Uint32Array(n.data.buffer),h=i===1?c:new Uint32Array(t*e);if(v2(o))
o.fill(h);else for(let l=0;l<h.length;l++)h[l]=o[l]?E2(o[l]):0;if(i>1)for(let l=0,f=0;l<e;l++){let k=l*s*i;for(let d=0;d<t;d++,f++)h[f]&&c.fill(h[f],k+d*i,k+d*i+i);for(let d=1;d<i;d++)
c.copyWithin(k+d*s,k,k+s)}r.putImageData(n,0,0)}function op(a,t){let e=Xi.get(a),o=t*yi();if(!e||!(o>0))return;let i=Math.abs(o-Math.round(o))<.01,s=i||o<1?1:Math.abs(o*2-Math.round(
o*2))<.02?Math.round(o*2):Math.ceil(o)*2;a.style.imageRendering=i?"":"auto",s!==e.n&&(e.n=s,Me(a,e.w,e.h,e.px))}function A2(a){for(let t of a.getElementsByTagName("canvas")){let e=Xi.
get(t);e&&op(t,parseFloat(t.style.width)/e.w)}}var ip=5,sp=1e6,js=class{constructor(t,e,o=()=>!1){Object.assign(this,{pack:t,canvas:e,holds:o,dress:{},id:"",opts:{},cycles:0,rate:1,
f:-1,t0:0,mix:1,pic:null,from:null,done:null}),e.addEventListener?.("contextrestored",()=>{Xi.delete(e),this.redraw=!0})}get still(){return this.holds()}get pic(){return this.picture||=
this.shown&&this.pack.draw(...this.shown)}set pic(t){this.picture=t,this.shown=null}play(t,{cycles:e=1,rate:o=1,skip:i=!1,on:s=!1,stay:r=null,at:n=0,...c}={},h=performance.now()){return this.
settle(!1),this.pack.anims[t]||(t=this.pack.states.idle[0]),this.from=this.pic,this.mix=this.pic&&!this.still?0:1,i&&(c.lying=!0),Object.assign(this,{id:t,opts:c,on:s,stay:r,rate:o,
cycles:e||sp,f:n-1,t0:h-(i?this.pack.intro(t):n)/this.pack.fps(t)/o*1e3}),this.begun?.(),new Promise(l=>{this.done=l})}go(t,e=performance.now()){this.stay=null,t!==void 0&&(this.f=
t-1,this.t0=e-t/this.pack.fps(this.id)/this.rate*1e3,this.redraw=!0)}forget(){this.pic=this.from=null,this.mix=1}pace(t,e=performance.now()){t===this.rate||!this.id||(this.t0=e-(e-
this.t0)*this.rate/t,this.rate=t)}settle(t){let e=this.done;this.done=null,e?.(t)}get length(){return this.pack.total(this.id,this.cycles)-(this.on?this.pack.outro(this.id):0)}finish(t=2,e=performance.
now()){if(!this.id||this.opts.laid)return!1;let o=this.pack,[i,s,r=1/0]=o.hold?.(this.id)||[0,1/0],n=o.total(this.id)-o.intro(this.id)-o.outro(this.id),c=o.intro(this.id)+(this.opts.
lying?0:i),h=this.on?0:o.outro(this.id)+Math.max(0,n-s),l=Math.max(0,this.f),f=this.length-h;if(this.still||l>=f||this.opts.undo||!h&&!o.undo)return!1;if(o.undo&&l<c)return this.opts=
{...this.opts,undo:!0},this.cycles=1,this.on=!1,this.stay=null,this.f=this.length-l-1,this.rate=Math.max(this.rate,t),this.t0=e-(this.f+1)/o.fps(this.id)/this.rate*1e3,!0;if(!h)return!1;
if(l-o.intro(this.id)>=r)return this.stay=null,this.cycles=Math.min(this.cycles,Math.floor((l-o.intro(this.id))/n)+1),this.rate=Math.max(this.rate,t),this.t0=e-(l+1)/o.fps(this.id)/
this.rate*1e3,!0;let k=Math.min(1,l/(c||h));return l>=(c||h)&&n>0&&(this.opts={...this.opts,cut:(l-o.intro(this.id))%n}),this.cycles=1,this.stay=null,this.f=this.length-Math.max(1,
Math.round(h*k))-1,this.rate=Math.max(this.rate,t),this.t0=e-(this.f+1)/o.fps(this.id)/this.rate*1e3,!0}step(t,e){let o=this.pack.fps(this.id)*this.rate,i=Math.floor((t-this.t0)/1e3*
o);if(this.stay&&i>=this.stay[1]){let[c,h]=this.stay,l=Math.ceil((i-h+1)/(h-c))*(h-c);this.t0+=l/o*1e3,this.f-=l,i-=l}let s=this.says?.(t)||0;if(s!==this.open&&(this.redraw=!0),this.
open=s,i<=this.f&&!this.redraw)return 0;this.redraw=!1;let r=this.f<0?1:Math.max(0,i-this.f),n=this.length;if(i>this.f&&this.heard?.(this.f+1,Math.min(i,n-1)),this.open=this.says?.(
t)||0,this.f=i,i>=n){let c=this.id;if(this.settle(!0),this.id!==c||this.f!==i)return 0}return this.draw(this.still?Math.min(n-1,this.pack.intro(this.id)+(this.pack.states?.over?.includes(
this.id)?this.up:20)):i<n?i:this.pack.anims[this.id].once||this.pack.outro(this.id)?n-1:i%n,e),r}get up(){let t=this.pack,e=this.id;return Math.round((t.total(e)-t.intro(e)-t.outro(
e))*.55)}draw(t,e){let o={...this.dress,...this.opts,...this.bare,...e,cycles:this.cycles};this.open&&(o.talk=this.open),this.mix<1&&(this.mix=Math.min(1,this.mix+1/ip),o.from=this.
from,o.mix=this.mix);let{W:i,H:s}=this.pack;if(this.canvas.show)return this.pic=this.pack.draw(this.id,t,o),Me(this.canvas,i,s,this.pic);let{drawn:r,kept:n}=j2.get(this.pack,this.id,
t,o);this.pic=r,this.shown=[this.id,t,o],(!n||Xi.get(this.canvas)?.px!==n)&&Me(this.canvas,i,s,n||r)}};var rp=a=>!a.moves.length&&!a.held&&!a.air&&!a.scene&&!a.shake&&!a.side&&!a.leaving&&!a.turning&&!(a.heed&&!a.heed.steady)&&!(a.part&&a.part.open)&&a.busy!=="group"&&!(a.gaze&&(a.gaze.
k>.001||a.gaze.qk>.001||a.gaze.mid.k>.001));function np(a,t){return t-a.stirred>300&&!a.parting.size&&!a.littles.size&&!a.toy&&!a.spots?.moving&&!a.snailpost?.moving&&!a.water&&!a.
tag.on&&!a.together.dangers.size&&!a.together.ice.list.size&&a.things.all.every(e=>!e.by&&!e.vx&&!(e.alt>0))&&a.pets.every(rp)}function S2(a,t){if(!np(a,t))return 0;let e=t+100;for(let{
player:o}of a.pets){let i=1e3/(o.pack.fps(o.id)*o.rate),s=o.t0+(o.f+1)*i,r=Math.ceil(s/i-.01)*i;r-s>1&&(o.t0+=r-s),e=Math.min(e,o.redraw?t:Math.max(s,r))}return e-t>12?e-t:0}function B2(a){
if(typeof ResizeObserver>"u")return null;let t=()=>{a.stirred=performance.now(),a.wake()},e=h=>{a.layer.contains(h.target)||t()},o=h=>{h.buttons&&t()},i=new Set,s=new ResizeObserver(
h=>{let l=!1;for(let{target:f}of h)i.has(f)?l=!0:i.add(f);l&&(a.dozed&&a.step(performance.now()),t())}),r=[["scroll",t],["resize",t],["transitionrun",e],["animationstart",e],["poin\
termove",o]],n={passive:!0,capture:!0};for(let[h,l]of r)dt(h,l,n);let c=new Set;return{see(h){let l=new Set(h.filter(f=>f instanceof wt));for(let f of c)l.has(f)||(s.unobserve(f),i.
delete(f));for(let f of l)c.has(f)||s.observe(f);c=l},stop(){for(let[h,l]of r)ut(h,l,n);s.disconnect()}}}var R2=["..kkkkk..",".khhhyyk.","khyyyyydk","khydydydk","khyyyyydk","kyydddydk","kyyyyyydk",".kyyyddk.","..kkkkk.."],cp={k:"#6d3f17",h:"#fff1a8",y:"#ffd34d",d:"#d99526"},As=R2.length,
aa={w:As,h:As,px:[...R2.join("")].map(a=>cp[a]||null)},Br=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="-1 -1 ${As+
2} ${As+2}" shape-rendering="crispEdges">${aa.px.map((a,t)=>a?`<path fill="${a}" d="M${t%As} ${Math.floor(t/As)}h1v1h-1z"/>`:"").join("")}</svg>`)}`;var lp=["bronze","silver","gold"],C2={3:[3,10,25],5:[5,15,50],7:[7,14,30],10:[5,10,50],25:[5,25,100],50:[10,50,250],100:[25,100,500]},No=[1,5,25],hp=a=>[{id:"first-secret",name:"Fi\
rst secret",how:"Find one secret",when:{secrets:1}},{id:"half-secrets",name:"Halfway there",how:"Find half of the secrets",metal:"silver",when:{secrets:"half"}},{id:"all-secrets",name:"\
Nothing left to hide",how:"Find every secret",metal:"gold",when:{secrets:"all"}},{id:"fed-1",name:"First meal",how:"Give one snack",when:{count:"feed",of:1}},{id:"fed-50",name:"Goo\
d cook",how:"Give 50 snacks",when:{count:"feed",of:50}},{id:"menu",name:"Tried everything",how:"Give every kind of snack",when:{each:a.foods.filter(t=>!t.reward).map(t=>"feed:"+t.id)}},
{id:"things",name:"Show and tell",how:"Use every kind of thing you are given",when:{each:a.things.map(t=>"item:"+t.id)}},{id:"tap-100",name:"Tickle fight",how:"Click 100 times",when:{
count:"tap",of:100}},{id:"play-10",name:"Good throw",how:"Pass the ball 10 times",when:{count:"play",of:10}},{id:"wake-10",name:"Rude awakening",how:"Break off 10 naps",when:{count:"\
wake",of:10}},{id:"crew-5",name:"Full house",how:"See five little helpers at once",metal:"silver",when:{count:"crew",of:5}},{id:"answers-100",name:"Team work",how:"Finish 100 answe\
rs together",when:{count:"done",of:100}},{id:"party-5",name:"Party animal",how:"Be at 5 parties with the others",when:{count:"party",of:5}},{id:"friend",name:"Best friends",how:"Be\
come friends with one of the others",metal:"silver",when:{count:"friend",of:1}},{id:"stage",name:"Thank you, thank you",how:"Steal the show in somebody else's secret",steps:No,when:{
count:"stage",of:1}},{id:"photo",name:"Everybody say cheese",how:"Be in 3 group photos",when:{count:"photo",of:3}},{id:"hidden",name:"Ready or not",how:"Be the last one found at hi\
de and seek",steps:No,when:{count:"hidden",of:1}},{id:"goals",name:"Top scorer",how:"Score 5 goals",when:{count:"goals",of:5}},{id:"bowled",name:"Did not see it coming",how:"Get bo\
wled over by something big",steps:No,when:{count:"bowled",of:1}},{id:"days-7",name:"Good company",how:"Meet on 7 days in a row",when:{days:7}},{id:"wardrobe",name:"Dressed for ever\
ything",how:"Try on every outfit that is there all year",metal:"gold",when:{each:a.wear.map(t=>"wear:"+t.id)}},{id:"coins",name:"Finders keepers",how:"Bring you 10 coins",metal:"si\
lver",steps:[10],when:{count:"coin",of:10}},{id:"grown",name:"All grown up",how:`Reach level ${Cr}`,metal:"gold",when:{level:"max"}},{id:"won",name:"Photo finish",how:"Win a race",
extra:!0,steps:No,when:{count:"won",of:1}},{id:"saves",name:"Safe hands",how:"Save a shot at the goal",extra:!0,steps:No,when:{count:"saves",of:1}},{id:"band",name:"Encore",how:"Pl\
ay in the band",extra:!0,steps:No,when:{count:"band",of:1}},{id:"tower",name:"Top heavy",how:"Be part of a tower",extra:!0,steps:No,when:{count:"tower",of:1}},{id:"heroes",name:"To\
 the rescue",how:"Be heroes together",extra:!0,steps:No,when:{count:"heroes",of:1}},{id:"story",name:"One more page",how:"Listen to a story together",extra:!0,steps:No,when:{count:"\
story",of:1}},{id:"campfire",name:"Round the fire",how:"Sit at the campfire with the others",extra:!0,steps:No,when:{count:"campfire",of:1}}],u7=a=>{let t=a.wear.filter(e=>e.season||
e.reward).map(e=>"wear:"+e.id);return[...hp(a),...a.achievements||[]].map(e=>e.when.each?{...e,when:{...e.when,each:e.when.each.filter(o=>!t.includes(o))}}:e)},fp=a=>a.secrets.filter(
t=>!t.reward),kp=(a,t,e)=>!e.reward||a.wear.some(o=>o.reward===e.reward&&`wear:${o.id}`in t.bought);function I2(a,t,e){let o=fp(a).length;if(e.count)return[Math.min(t.n[e.count]||0,
e.of),e.of];if(e.each)return[e.each.filter(i=>t.n[i]>0).length,e.each.length];if(e.secretsOf)return[e.secretsOf.filter(i=>t.secrets.includes(i)).length,e.secretsOf.length];if(e.secrets){
let i=e.secrets==="all"?o:e.secrets==="half"?Math.ceil(o/2):e.secrets;return[Math.min(t.secrets.filter(s=>!a.secrets.find(r=>r.id===s)?.reward).length,i),i]}if(e.level){let i=e.level===
"max"?Cr:e.level;return[Math.min(Ga(t.xp),i),i]}return e.days?[Math.min(t.days,e.days),e.days]:[0,1]}function Rr(a){let t=a.when.count?a.when.of:a.when.days;return a.steps?a.steps:
C2[t]&&!a.metal&&new RegExp(`(^|\\D)${t}(\\D|$)`).test(a.how)&&C2[t]||(t?[t]:[1])}var l0=a=>Math.max(0,Rr(a).indexOf(a.when.count?a.when.of:a.when.days)),N2=(a,t)=>Rr(a).length>1?lp[t-
1]:a.metal||(a.when.level==="max"||a.when.secrets==="all"?"gold":a.when.each||a.when.secretsOf?"silver":"bronze"),Nl=(a,t)=>Math.max(t.medals?.[a.id]?.step||0,t.badges.includes(a.id)?
l0(a)+1:0);function T2(a,t,e){let o=Rr(e);if(o.length>1){let r=e.when.count?t.n[e.when.count]||0:t.days;return o.filter(n=>r>=n).length}let[i,s]=I2(a,t,e.when);return i>=s?1:0}function G2(a,t,e=new Date){
let o=[];t.medals||={};for(let i of a.achievements){let s=Nl(i,t),r=Math.max(s,T2(a,t,i)),n=r>l0(i)&&!t.badges.includes(i.id);n&&t.badges.push(i.id),r>s&&(t.medals[i.id]={step:r,at:Da(
e)}),(r>s||n)&&o.push({...i,step:r,metal:N2(i,r),earns:n&&!i.extra})}return o}function D2(a,t,e){let o={};for(let i of t.achievements){let s=a?.[i.id],r=Rr(i).length;if(s&&Number.isInteger(
s.step)&&s.step>0)o[i.id]={step:Math.min(s.step,r),at:/^\d{4}-\d\d-\d\d$/.test(s.at)?s.at:""};else if(!a&&r>1){let n=Math.max(T2(t,e,i),Nl(i,e));n&&(o[i.id]={step:n,at:""}),n>l0(i)&&
i.extra&&!e.badges.includes(i.id)&&e.badges.push(i.id)}}return o}var P2=(a={},t={})=>Object.fromEntries([...new Set([...Object.keys(a),...Object.keys(t)])].map(e=>{let[o,i]=[a[e],t[e]];
return!o||!i?[e,o||i]:o.step!==i.step?[e,o.step>i.step?o:i]:[e,!i.at||o.at&&o.at<=i.at?o:i]})),Y2=(a,t,e)=>Object.fromEntries(["name","hint","how"].filter(o=>e[o]).map(o=>[o,h0(e[o],
a.name,t.name||a.name)])),w7=(a,t)=>a.secrets.filter(e=>kp(a,t,e)).map(e=>({...e,...Y2(a,t,e),found:t.secrets.includes(e.id),locked:(e.level||1)>Ga(t.xp)})),p7=(a,t)=>a.achievements.
map(e=>{let o=Rr(e),i=Nl(e,t),s=i>=o.length,r=o[Math.min(i,o.length-1)],[n,c]=o.length>1?[(e.when.count?t.n[e.when.count]:t.days)||0,r]:I2(a,t,e.when),h=f=>String(Math.floor(f*(e.per||
1))),l=Y2(a,t,e);return o.length>1&&(l.how=l.how.replace(h(o[l0(e)]),h(r))),{...e,...l,got:i>0,done:s,step:i,steps:o.length,metal:i?N2(e,i):"",at:t.medals?.[e.id]?.at||"",n:+h(s?c:
Math.min(n,c)),of:+h(c)}});function y7(a,t="en-GB",e=new Date){if(!a)return"";let o=new Date(`${a}T12:00`);return o.toLocaleDateString(t==="en"?"en-GB":t,{day:"numeric",month:"long",
...o.getFullYear()===e.getFullYear()?{}:{year:"numeric"}})}var Tl=a=>new Set(a.achievements.flatMap(t=>[t.when.count,...t.when.each||[]]).filter(t=>t?.startsWith("anim:")).map(t=>t.
slice(5)));var d0={none:0,little:.16,some:.45,lots:1},dp={none:45,little:40,some:20,lots:5},up={none:.25,little:.25,some:.25,lots:.08},L2=(a,t,e=Math.random)=>dp[a]*(1+up[a]*(t-1))*(.6+e()*.9),
Ir={fetch:.12,old:.14,lurk:.04,stroll:.28},f0={egg:{never:1/0,rarely:45,sometimes:15,often:5},fresh:{never:1/0,rarely:960,sometimes:480,often:240},scene:10,steal:90,game:120},wp={none:1.5,
little:1.5,some:1,lots:.25},pp=.15,H2=1/8,yp=180,mp=2,Gl={minutes:15,chance:.6},Dl=12,u0={after:[20,45],stays:4,quiet:5},yo={least:1.5,settle:[2.5,7],first:[45,90],again:[150,300],
along:[12,22],stops:5,pause:10,long:45,nods:180},w0={early:{chance:.25,hours:20},cheat:{chance:.35,hours:6},plug:{chance:.3,hours:20}},xa={sits:[2,5],away:[1,3],empty:[1.5,5],visits:[
1,3],notice:[6,14],looks:[3,9],teases:[1,3],old:20,packs:.2,undoes:.15,spite:.15},bp={egg:8,scene:6,wish:6},F2=60,gp=3600,$2=a=>Number.isFinite(a)&&a>=0&&a<1e10;function Pl(a){let t=a&&
typeof a=="object"?a:{},e=(o,i)=>Object.fromEntries(i.filter(s=>$2(o?.[s])).map(s=>[s,Math.round(o[s])]));return{t:$2(t.t)?Math.round(t.t):0,due:e(t.due,["egg","fresh","scene","ste\
al","game","wish"]),rare:e(t.rare,Object.keys(w0)),past:(Array.isArray(t.past)?t.past:[]).filter(o=>typeof o=="string"&&o.length<80).slice(-F2)}}function z2(a,t){let[e,o]=a.t>=t.t?
[a,t]:[t,a],i={...o.rare};for(let[s,r]of Object.entries(e.rare))i[s]=Math.max(r,i[s]??0);return{...e,rare:i}}var k0=class{constructor(t,e=Math.random){this.world=t,this.rnd=e,this.
t=t.save.pace?.t||0,this.quiet=0,this.lead=""}get pace(){return this.world.save.pace||=Pl()}step(t){return this.t=Math.max(this.t+t,this.pace.t),this.t-this.pace.t<600?!1:(this.pace.
t=Math.round(this.t),!0)}pause(){return this.t-this.pace.t<5?!1:(this.pace.t=Math.round(this.t),!0)}gap(t){let{surprises:e}=this.world.settings;if(t==="fresh"){let{fresh:r,found:n}=this.
world.eggs();return r?f0.fresh[e]*60*Math.min(1,H2*2**n):1/0}let o=Math.max(0,this.world.pets.length-(t==="egg"?1:2)),s=(t==="egg"?f0.egg[e]:f0[t])*60*this.busy/(1+pp*o);return t===
"egg"?Math.max(s,yp*60/Math.max(1,this.world.eggs().known)):s}due(t){let e=this.gap(t),{due:o}=this.pace;return Number.isFinite(e)?(o[t]??=Math.round(this.t+e*(.3+this.rnd()*.7)),o[t]=
Math.min(o[t],Math.round(this.t+e*1.5)),this.t>=o[t]&&(t==="steal"||this.t>=this.quiet)):!1}dawn(){let[t,e]=u0.after;this.pace.due.wish=Math.round(this.t+(t+this.rnd()*(e-t))*60)}took(t,e,o){
let i=this.pace;i.t=Math.round(this.t),o||(i.due[t]=Math.round(this.t+this.gap(t)*(.6+this.rnd()*.8))),e&&(i.past=[...i.past.filter(s=>s!==e),e].slice(-F2)),this.quiet=this.t+mp*60*
this.busy,this.world.store?.()}tried(){this.pace.due.fresh=Math.round(this.t+f0.fresh.sometimes*60*H2)}learnt(){let t=this.gap("fresh");Number.isFinite(t)&&(this.pace.due.fresh=Math.
round(this.t+t*(.6+this.rnd()*.8)))}get busy(){return wp[this.world.settings.wander]}fresh(t,e,o){let i=this.pace.past.filter(n=>n.startsWith(t)),s=Math.min(bp[t.split(":")[0]],e.length-
1),r=s>0?i.slice(-s):[];return e.filter(n=>!r.includes(t+o(n)))}rare(t,e){let{chance:o,hours:i}=w0[t],s=this.pace.rare[t];return!e&&s!==void 0&&this.t-s<i*gp*this.busy||(e||s===void 0)&&
this.rnd()>=o?!1:(e||(this.pace.rare[t]=Math.round(this.t)),!0)}};var Mp={uncommon:2,rare:3,epic:4},K2=[["ok","Thumbs up"],["lul","Laughing"],["love","In love"],["salute","Salute"],["sad","Sad"],["sleep","Asleep"],["pog","Wow",{rarity:"uncommon"}],
["cool","Deal with it",{rarity:"uncommon"}],["sip","Sipping tea",{rarity:"uncommon"}],["think","Thinking",{rarity:"uncommon"}],["sus","Suspicious",{rarity:"uncommon"}],["popcorn","\
Popcorn",{rarity:"rare"}],["cry","Crying",{rarity:"rare"}],["rage","Rage",{rarity:"rare"}],["stonks","Stonks",{rarity:"epic"}],["fine","This is fine",{rarity:"epic"}],["facepalm","\
Facepalm",{rarity:"epic"}],["comfy","Comfy",{level:5}],["clown","Clown",{level:8}],["bigbrain","Big brain",{level:10}]],Yl={cobble:{moai:"Stone face",nope:"You shall not pass"},rollo:{
hide:"Not here",vibe:"Vibing"},bruno:{yuzu:"Unbothered",spa:"Hot spring"},gus:{honk:"Honk",knife:"Knife"},moby:{spout:"Fountain",gulp:"Gulp"},brick:{snap:"Snap",wall:"Talking to a \
wall"},nimbo:{rain:"Raining",crash:"Crashed"},nook:{home:"Nobody home",move:"Moving out"}},xp=[3,8],U2=(a,t,e={})=>({id:a,name:t,...e,price:Mp[e.rarity]||0}),p0=a=>Object.hasOwn(Yl,
a)?[...K2.map(t=>U2(...t)),...Object.entries(Yl[a]).map(([t,e],o)=>U2(t,e,{eggs:xp[o]}))]:[],y0=(a,t,e)=>e.unlocked||ja("emojis",a.id)in t.bought||(a.level?Ga(t.xp)>=a.level:a.eggs?
t.secrets.length>=a.eggs:!a.price),vp=new Set([...K2.map(a=>a[0]),...Object.values(Yl).flatMap(a=>Object.keys(a))].map(a=>`emojis:${a}`)),V2=a=>vp.has(a);var{round:mo,abs:Ua,sqrt:zl,atan2:Op,asin:Wp,PI:Z2}=Math,Zi=(a,t)=>{let e=new Array(a*t).fill(null),o=(r,n,c)=>{r=mo(r),n=mo(n),c!==void 0&&r>=0&&n>=0&&r<a&&n<t&&(e[n*a+r]=c)};return{
w:a,h:t,px:e,put:o,fill:(r,n,c,h,l)=>{for(let f=0;f<h;f++)for(let k=0;k<c;k++){let d=typeof l=="function"?l(k,f):l;d&&o(r+k,n+f,d)}},line:(r,n,c,h,l,f=1)=>{let k=Math.max(Ua(c-r),Ua(
h-n),1);for(let d=0;d<=k;d++)for(let u=0;u<f;u++)o(r+(c-r)*d/k+u,n+(h-n)*d/k,l)}}},Ji=({w:a,h:t,px:e},o)=>{let[i,s,r,n]=[a,t,0,0];e.forEach((h,l)=>{if(!h)return;let f=l%a,k=l/a|0;[
i,s,r,n]=[Math.min(i,f),Math.min(s,k),Math.max(r,f),Math.max(n,k)]});let c=[];for(let h=s;h<=n;h++)for(let l=i;l<=r;l++)c.push(e[h*a+l]);return{w:r-i+1,h:n-s+1,px:c,pin:[o[0]-i,o[1]-
s]}},_p=(a,t)=>{let e=Zi(a.w,a.h+12);return a.px.forEach((o,i)=>o&&e.put(i%a.w,(i/a.w|0)+6+mo((i%a.w-a.pin[0])*t),o)),Ji(e,[a.pin[0],a.pin[1]+6])},Nr={light:"#ff8f9c",mid:"#e2495b",
dark:"#a82c47",band:"#7d2038"},Ss=({w:a,deep:t=0,h:e=mo(a*.42),hang:o=1,aside:i=0,c:s=Nr,badge:r})=>{let n=a/2+1.6,c=mo(2*n)+6,h=(c-1)/2,l=Zi(c,e+6),f=3;l.fill(h-(a-5)/2,f+e-2,a-4,
3,(k,d)=>k>a*.7||d>1?s.band:s.dark);for(let k=0;k<e;k++)for(let d=0;d<c;d++){let u=(d-h)/n,w=(k+.5-e*.52-u*o)/(e*.52);if(Ua(u)**2.3+Ua(w)**2.3>1)continue;let p=((u+.42)/.36)**2+((w+
.42)/.3)**2<1;l.put(d,f+k,w>.5||u>.55&&w>-.1?s.dark:p?s.light:s.mid)}if(l.fill(h-1,f-2,2,3,(k,d)=>k||d>1?s.dark:s.mid),r){let k=h-a*.26;l.fill(k,f+e-4,3,3,(d,u)=>d===1||u===1?r:null),
l.put(k+1,f+e-3,"#ffffff")}return Ji(l,[h-i,f+e-t])},Ep={light:"#ffffff",mid:"#eef1f6",dark:"#c3cad6",fold:"#9aa3b5",ink:"#a9b2c2"},bi=({w:a,deep:t=0,h:e=mo(a*.55),brim:o=3,out:i=2,
c:s=Ep,boat:r,news:n})=>{let c=a+2*i+(r?8:2),h=(c-1)/2,l=Zi(c,e+o+8),f=6,k=a/2-.5;for(let d=0;d<e;d++){let u=k*(d+.6)/e;for(let w=0;w<c;w++){let p=w-h;if(Ua(p)>u)continue;let m=d>3&&
d%2&&Ua(p)<u-1.5&&(mo(p)*5+d*3+60)%7>1;l.put(w,f+d,p>.4?m?s.fold:s.dark:m?s.ink:s.light)}d>1&&l.put(h+.4,f+d,s.fold)}for(let d=0;d<c;d++){let u=(d-h)/(k+i),w=mo(Ua(u)**2*(r?4:2));if(Ua(
u)>1)continue;let p=f+e+o-1-(Ua(u)>.86?1:0)-(r&&Ua(u)>.7?1:0);for(let m=f+e-1-w;m<=p;m++)l.put(d,m,m===f+e-1-w?s.light:m===p||u>.62?s.dark:s.mid);n&&Ua(u)<.66&&(d+40)%4&&l.put(d,f+
e+(o>3?1:0),n)}return r&&(l.fill(h,f-6,1,7,"#8a6236"),l.fill(h+1,f-6,5,3,(d,u)=>d+Ua(u-1)<5?r:null)),Ji(l,[h,f+e+o-1-t])},jp=["#2fb457","#eef3f6"],gi=({w:a,deep:t=0,h:e=mo(a*.45),blade:o=mo(
a*.42),panels:i=jp,blades:s=["#ffd45e","#e2495b"],peak:r=0,band:n})=>{let c=Math.max(a+2*r,2*o+3)+4,h=(c-1)/2,l=Zi(c,e+10),f=7,k=a/2,d=u=>u.replace(/[0-9a-f]{2}/gi,w=>mo(parseInt(w,
16)*.74).toString(16).padStart(2,"0"));for(let u=0;u<e;u++){let w=k*zl(1-(1-(u+.7)/e)**2);for(let p=0;p<c;p++){let m=p-h;if(Ua(m)>w)continue;let y=Wp(Math.max(-1,Math.min(1,m/(w+.4))))/
Z2+.5,b=Math.min(4,y*5|0),g=i[b%i.length];l.put(p,f+u,y>.84||u===e-1&&y>.6?d(g):g)}}n&&l.fill(h-k+.5,f+e-2,a,2,(u,w)=>w||u>a*.8?d(n):n),r&&l.fill(h-k-r+.5,f+e-1,r+3,2,(u,w)=>w&&!u?
null:w?d(n||i[0]):n||i[0]),l.fill(h-.5,f-2,2,2,"#c3ced8");for(let[u,w]of s.entries()){let p=u?1:-1;for(let m=1;m<=o;m++){let y=m<3?1:m===o?2:3;for(let b=0;b<y;b++)l.put(h+p*(m+.5),
f-3-b+(p<0&&m>2?1:0)-0,b||y===1?w:d(w))}}return l.fill(h-.5,f-4,2,2,(u,w)=>u||w?"#c3ced8":"#ffffff"),Ji(l,[h,f+e-1-t])},Ul=(a,t,e,o,[i,s])=>{if(typeof o=="number")return a.fill(t-(o>>
1)+1,e-4,o,3,(r,n)=>!n&&(!r||r===o-1)?null:n>1||r>o*.7?s:i);for(let[r,[[n,c],[h,l]]]of o.entries())a.line(t+n,e+c,t+h,e+l,r?s:i,2)},Ap={light:"#8b94aa",mid:"#5a6274",dark:"#3b4152",
metal:"#dfe6ee",shade:"#a9b4c2"},Mi=({w:a,h:t,c:e=Ap,lens:o=3,glass:i=["#1f3f6b","#4fa8e8","#c9ecff"],strap:s=[],band:r=["#c98a4a","#8f5a2c"],pin:n=[0,0]})=>{let c=Zi(48,40),h=24-(a>>
1),l=16;Ul(c,24,l,s,r),c.fill(h,l,a,t,(u,w)=>(u===0||u===a-1)&&(w===0||w===t-1)?null:w<2?u>a-3?e.shade:e.metal:u===0?e.light:w===t-1||u===a-1?e.dark:e.mid);let f=Math.max(4,a>>1)-((a^
a>>1)&1);c.fill(24-(f>>1),l-2,f,2,(u,w)=>!w&&(u===0||u===f-1)?null:u>f-2?e.shade:e.metal),c.fill(h+a-3,l-1,2,1,"#e2495b");let k=h+(a>>1),d=l+(t+1>>1);for(let u=-o;u<=o;u++)for(let w=-o;w<=
o;w++){let p=zl(w*w+u*u);p>o+.4||d+u<l||d+u>l+t-1||c.put(k+w,d+u,p>o-.6?w+u>1?e.shade:e.metal:p>o-1.5?i[0]:i[1])}return c.put(k-(o>2?1:0),d-(o>2?1:0),i[2]),Ji(c,[24+n[0],l+n[1]])},
Sp=["#1b7f9f","#4fd0e8","#c8f7ff"],xi=({size:a,frame:t=["#c3ced8","#7f8b99"],c:e=Sp,blade:o=["#e6edf4","#97a5b5"],strap:i=[],band:s=["#e2495b","#a82c47"],pin:r=[0,0],bare:n,back:c="\
#232838"})=>{let h=Zi(48,44),l=24-(a>>1),f=16,k=(a-1)/2,d=n?k:k-.6;return Ul(h,24,f,i,s),h.fill(l,f,a,a,(u,w)=>{let p=u-k,m=w-k,y=zl(p*p+m*m),b=u===a-1||w===a-1;if(y>d+.3)return n||
(u===0||u===a-1)&&(w===0||w===a-1)?null:t[b?1:0];if(y>d-.8)return p+m<-d*.7?e[2]:p+m>d*.7?e[0]:e[1];if(y<1.5)return p+m>.5?"#a82c47":"#e2495b";let g=(Op(m,p)/(2*Z2)*3+4.75)%1;return g>
.24&&g<.76?o[g>.56?1:0]:c}),Ji(h,[24+r[0],f+r[1]])},J2={page:"#ffffff",shade:"#d3dbe8",ink:"#a9b4c6",wire:"#2f7fd8",lit:"#8cc6ff"},vi=({w:a,h:t,c:e=J2,wide:o=5,long:i=8,at:s=1,curl:r=2,
strap:n=[],band:c=["#6cb4f0","#2f6fb0"],pin:h=[0,0],lines:l=!0,drawn:f})=>{let k=Zi(48,44),d=24-(a>>1),u=16;Ul(k,24,u,n,c),k.fill(d,u,a,t,(y,b)=>y+b>a+t-2-r?null:y+b>a+t-3-r||y===a-
1?e.shade:l&&b>2&&b%2&&y>0&&y<a-2-(b%4===1?2:0)?e.ink:e.page),f&&f(k,d,u);let w=d+s,p=u-3,m=(y,b,g=e.wire)=>k.put(w+y,p+b,g);for(let y=0;y<i;y++)for(let b=0;b<o;b++){let g=b===0||b===
o-1,M=y===0||y===i-1,x=b===2&&y>1&&y<i-2||y===2&&b>1&&b<o-1;g&&!M||M&&!g?m(b,y,b===0||y===0?e.lit:e.wire):x&&o>4?m(b,y):!g&&y<3&&m(b,y,e.shade)}return Ji(k,[24+h[0],u+h[1]])},Bs=(a,t,e,o=0)=>[
[[-a-1,-t],[-e-1,o]],[[a,-t],[e,o]]],Hl=(a,t,e)=>({w:a[0].length,h:a.length,px:a.flatMap(o=>[...o].map(i=>({m:Nr.mid,l:Nr.light,d:Nr.dark,b:Nr.band})[i]||null)),pin:t,...e}),Ll={"h\
wmon:propeller":{rollo:()=>gi({w:13,h:6,blade:6,panels:["#ff8a3d","#fff3d6"],blades:["#4fd0e8","#e2495b"]}),cobble:()=>gi({w:25,h:10,blade:9,band:"#1f8a40",deep:3}),bruno:()=>gi({w:18,
h:8,blade:8,band:"#1f8a40",peak:4,deep:1}),gus:()=>gi({w:11,h:5,blade:6,peak:3,deep:1}),moby:()=>gi({w:21,h:9,blade:9,panels:["#ffb02e","#fff3d6"],blades:["#e2495b","#35c26a"],band:"\
#e2495b",deep:3}),brick:()=>gi({w:27,h:10,blade:11,panels:["#2f9a9a","#eef3f6"],blades:["#ffd45e","#5b8cff"],band:"#20757a",deep:3}),nimbo:()=>gi({w:27,h:10,blade:11,panels:["#2fb4\
57","#2fb457","#ffd45e"],blades:["#ffffff","#e2495b"],band:"#1f8a40",deep:6}),nook:()=>gi({w:23,h:9,blade:10,band:"#1f8a40",deep:2})},"comfy-chat:beret":{rollo:()=>Hl([".......dm..\
.........","....mmmmmmmm........","..mlllmmmmmmmmm.....",".mllmmmmmmmmmmmmm...",".mmmmmmmmmmmmmmmmmd.","..dmmmmmmmmmmmmmmddd","...bbbbbbbbbmmmddddd","...........dddddddd.",".......\
......dddd..."],[9,6],{flat:!0,front:Hl([".........d.........","........mm.........",".....mmmmmmmmmm....","..mmmllmmmmmmmmmm..","mmmllmmmmmmmmmmmmm.","mmmmmmmmmmmmmmmmmd.","mmmmmm\
mmmmmmmmdddd.",".ddddmmmmmdddddd...","....bbbbbbbbbb....."],[8,6])}),cobble:()=>Ss({w:25,h:10,hang:1.5,deep:3}),bruno:()=>Ss({w:18,h:8,deep:1}),gus:()=>Hl(["......dm.....","..mmmmm\
mmmm..",".mllmmmmmmmm.","mllmmmmmmmmmd","mmmmmmmmmmmdd",".bbbbbbbbdddd","..........dd."],[6,2]),moby:()=>Ss({w:21,h:9,aside:2,badge:"#ffd45e",deep:3}),brick:()=>Ss({w:27,h:10,hang:1.5,
c:{light:"#7f9bff",mid:"#3f5fd0",dark:"#2a3f96",band:"#1d2c6b"},deep:3}),nimbo:()=>Ss({w:27,h:11,hang:1.5,deep:6}),nook:()=>Ss({w:23,h:9,deep:2})},"clean-paste:hat":{rollo:()=>bi({
w:14,h:8,out:1}),cobble:()=>bi({w:26,h:13,brim:5,news:"#e2495b",deep:3}),bruno:()=>bi({w:19,h:10,brim:4,news:"#6b7690",deep:1}),gus:()=>bi({w:11,h:7,out:1,deep:1}),moby:()=>bi({w:20,
h:8,out:4,brim:5,boat:"#e2495b",deep:3}),brick:()=>bi({w:28,h:13,brim:5,news:"#6b7690",deep:3}),nimbo:()=>bi({w:27,h:12,brim:5,news:"#e2495b",deep:6}),nook:()=>bi({w:26,h:11,out:1,
brim:4,news:"#6b7690",deep:2})},"comfy-chat:camera":{rollo:()=>Mi({w:11,h:7,lens:2,strap:[[[9,-9],[4,-1]]],pin:[1,1]}),cobble:()=>Mi({w:15,h:8,strap:Bs(14,3,7,1),pin:[0,1]}),bruno:()=>({
...Mi({w:13,h:8}),cord:{colours:["#35b5ac","#1f7f7a"]}}),gus:()=>({...Mi({w:13,h:8}),cord:{colours:["#35b5ac","#1f7f7a"]}}),moby:()=>({...Mi({w:13,h:8,c:{light:"#ffe58a",mid:"#ffc6\
2e",dark:"#c98a12",metal:"#fff1b8",shade:"#e0a52a"},pin:[0,4]}),back:{x:48,y:40,strap:"#ff8a3d"}}),brick:()=>({...Mi({w:13,h:9}),cord:{at:[5,4.4],colours:["#ffd45e","#d99526"]}}),nimbo:()=>Mi(
{w:15,h:8,strap:Bs(16,2,7,1),pin:[0,3]}),nook:()=>Mi({w:11,h:7,lens:2,pin:[0,-1]})},"hwmon:fan":{rollo:()=>xi({size:9,strap:[[[9,-9],[3,0]]],pin:[1,1]}),cobble:()=>xi({size:11,strap:Bs(
14,3,5,1),pin:[0,3]}),bruno:()=>({...xi({size:11}),cord:{colours:["#e2495b","#a82c47"]}}),gus:()=>({...xi({size:11,pin:[0,2]}),cord:{colours:["#e2495b","#a82c47"]}}),moby:()=>xi({size:15,
bare:!0,c:["#a82c47","#e2495b","#ff8f9c"],back:"#1f5f9e",pin:[0,4]}),brick:()=>({...xi({size:11}),cord:{at:[5,3],colours:["#e2495b","#a82c47"]}}),nimbo:()=>xi({size:11,strap:Bs(16,
2,5,1),pin:[0,4],c:["#8a3fc4","#c77dff","#f0d6ff"]}),nook:()=>xi({size:11,pin:[-14,7]})},"clean-paste:clip":{rollo:()=>vi({w:8,h:9,wide:4,long:6,strap:[[[9,-9],[3,0]]],pin:[1,1]}),
cobble:()=>vi({w:12,h:9,long:7,strap:Bs(14,3,5,1),pin:[0,1]}),bruno:()=>({...vi({w:10,h:11}),cord:{colours:["#6cb4f0","#2f6fb0"]}}),gus:()=>({...vi({w:9,h:9,c:{...J2,page:"#ffe98a",
shade:"#e0b83e",ink:"#c49a2c"},at:2}),cord:{colours:["#6cb4f0","#2f6fb0"]}}),moby:()=>({...vi({w:11,h:10}),back:{x:50,y:37}}),brick:()=>({...vi({w:9,h:8,long:6,pin:[1,0]}),cord:{at:[
5,3],colours:["#7ddb8f","#2f9a55"]}}),nimbo:()=>vi({w:12,h:10,long:7,strap:Bs(16,2,5,1),pin:[0,3]}),nook:()=>vi({w:10,h:8,long:6,pin:[0,-2]})}},Bp="#17131f",Rp=(a,t)=>{let e=a[0].length,
o={k:Bp,...t};return{w:e,h:a.length,px:a.flatMap(i=>[...i].map(s=>o[s]||null))}},Cp={g:"#2fb457",G:"#1f8a40",d:"#2f3440",D:"#4d5566",y:"#ffd45e"},Ip={o:"#d9a05f",O:"#b87b3c",l:"#f0\
c083",r:"#e2495b",y:"#ffd45e",b:"#4fa8e8",g:"#4fb963",w:"#ffffff"},Np={o:"#e8b566",l:"#ffdf9e",O:"#c08a3e",w:"#ffffff",r:"#e2495b"},Fl={"hwmon:ram":[["kkkkkkkkkkk","kgggggggggk","k\
gddgddgddk","kgddgddgddk","kyykyyyyyyk",".kkkkkkkkk."],["kkkkkkkkkkkkkk","kggggggggggggk","kgDDdgDDdgDDdk","kgdddgdddgdddk","kgdddgdddgdddk","kGGGGGGGGGGGGk","kyykyyyyyykyyk",".kkk\
kkkkkkkkk."],["kkkkkkkkkkkkkkk","kgggggggggggggk","kgggggggggggggk","kgDDdgDDdgDDdgk","kgDddgDddgDddgk","kgdddgdddgdddgk","kgdddgdddgdddgk","kGGGGGGGGGGGGGk","kyykyykyykyykyk","kyy\
kyykyykyykyk",".kkkkkkkkkkkkk."],Cp],"comfy-chat:palette":[["..kkkkkk..",".klooooook","klrroyyook","korroyyobk","koooooobbk","kokkoggoOk",".kkkoggOk.","...kkkkk.."],["...kkkkkkk...",
".kklllllookk.","klloyyoorrook","kloyyyyorrrok","koooyyoooooOk","kobbooooggoOk","kobbbookkggOk",".koooookkoOk.","..kkOOOOOkk..","....kkkkk...."],["....kkkkkkk....","..kklllllookk..",
".kllooyyoooook.","kllooyyyyorrrok","klobboyyoorwrok","kobbbbooooorrOk","kobwbooooooooOk","koobbokkkoggoOk",".koooookkgggOk.",".kkOoooooggOkk.","...kkOOOOOkk...",".....kkkkk....."],
Ip],"clean-paste:cookie":[["...kkkkk..",".kklloookk","kloooooook","kooookoooO","kooOkkkoOk",".kkkwwkkk.","...kwrwk..","....kkkk.."],["....kkkkk....","..kklllookk..",".kllooooooOk.",
"klloooooooOOk","koooookoooOOk","kooookkkooOOk","kOOOkwwwkOOk.",".kkkkwrrwkk..","....kwwwwk...",".....kkkk...."],[".....kkkkkk....","...kkllllookk..","..kllloooooOOk.",".kllooooooo\
ooOk","klloooookoooOOk","klooooookkooOOk","kooooookkkooOOk","koooOkwwwwkOOk.",".kOOkkwrrrwkk..","..kkk.kwwwwwk..","......kwrrwwk..",".......kkkkk..."],Np]},Q2={rollo:0,gus:1,cobble:1,
bruno:2,moby:2,brick:2,nimbo:2,nook:1},X2={bruno:-.14,rollo:.12},$l=new Map;function m0(a,t){let e=`${a}/${t}`;if(!$l.has(e)){let o=Object.hasOwn(Ll,a)&&Ll[a][t],i=Object.hasOwn(Fl,
a)&&Object.hasOwn(Q2,t)&&Fl[a],s=o?o():i?Rp(i[Q2[t]],i[3]):null,r=/propeller|beret|hat$/.test(a);$l.set(e,s&&r&&!s.flat&&X2[t]?{..._p(s,X2[t]),front:s}:s)}return $l.get(e)}var W7=[
...Object.keys(Ll),...Object.keys(Fl)];var Kl=new WeakMap;function Tp(a){if(Kl.has(a))return Kl.get(a);let t=Object.create(null),{draw:e,thing:o}=a,[i,s]=a.tailor?.bite||[];a.draw=(n,c,h={})=>{let l=a.hands?.items;if(n!==
i||!s||!t[h.item]||!l?.[h.item])return e(n,c,h);let f=l[s];l[s]=l[h.item];try{return e(n,c,h)}finally{l[s]=f}},a.thing=(n,c)=>t[n]||o(n,c);let r={food:t,base:i};return Kl.set(a,r),
r}function q2(a,t,e){let{food:o,base:i}=Tp(a),s=!a.custom&&a.hands?.items,r=a.foods.find(c=>c.eat===i)||a.foods[0],n=Object.assign(t,{eat:i||r.eat,...r.skip&&{skip:!0}});if(o[t.id]=
e,s){let{rect:c,whole:h}=a.hands,{w:l,h:f,px:k}=e;s[t.id]=(d,u,w)=>{let p=Math.round(u)-(l>>1),m=Math.round(w)-f+1,y=()=>k.forEach((b,g)=>b&&c(d,p+g%l,m+Math.floor(g/l),1,1,b));h?h(
u,w,y):y()}}return a.tailor.food?.(t.id,e),a.foods.push(n),()=>{Sr(a.foods,n),a.tailor.food?.(t.id,null)}}var Gp={k:"#2b2433",r:"#e2495b",R:"#a82c47",p:"#ff8fa8",y:"#ffd45e",Y:"#d99526",w:"#ffffff",c:"#f1e3c4",g:"#6fbf5a",G:"#3f8449",b:"#6cc4ec",B:"#3f86c0",o:"#c98647",O:"#8a5428"},je=(...a)=>{
let t=Math.max(...a.map(e=>e.length));return{w:t,h:a.length,px:a.flatMap(e=>[...e.padEnd(t,".")].map(o=>Gp[o]||null))}},tk={gift:je("..kk.kk..",".kyykyyk.","..kyyyk..","kkkkkkkkk",
"krrryrrrk","kkkkykkkk","krrryrrrk","krrryrrRk","krrryrRRk","kkkkkkkkk"),flower:je("..kkk..",".kpppk.","kppyppk","kpyyypk","kppyppk",".kpppk.","..kgk..",".kkgkk.","kGkgkGk",".kkgkk\
.","..kgk.."),egg:je("...kkk...","..kwwck..",".kwwwcck.",".kwbwcck.","kwwwwbcck","kwwwwwcck","kwbwwwcck","kcwwwbcck",".kccccck.","..kkkkk.."),cookie:je("..kkkkk..",".kooooOk.","koo\
kooook","koooookOk","kokooooOk","kooookoOk","koookooOk",".koooOOk.","..kkkkk.."),apple:je("....kk...","...kGk...",".kkkOkkk.","krrrOrrRk","krwrrrrRk","krwrrrrRk","krrrrrrRk","krrrr\
rRRk",".krrrRRk.","..kkkkk.."),heart:je(".kk...kk.","krrk.krrk","krwrkrrrk","krrrrrrRk","krrrrrrRk",".krrrrRk.","..krrRk..","...kRk...","....k...."),star:je("....k....","...kyk...",
"...kyk...","kkkyyykkk","kyyyyyyYk",".kyyyyYk.","..kyyYk..",".kyyYyYk.",".kyYkkYk.",".kkk..kk."),note:je("...kkkkk","...kbbbk","...kbkbk","...kbkbk","...kbkbk",".kkkbkbk","kbbbkbbk",
"kbbBkbBk",".kkk.kk."),drop:je("...k...","..kbk..","..kbk..",".kbbbk.",".kwbbk.","kbwbbBk","kbbbbBk",".kbbBk.","..kkk.."),snowball:je(".kkkk.","kwwwbk","kwwwbk","kwwbbk","kbbbbk","\
.kkkk.")},Oi=(a,t,e=t)=>({at:a,shots:[je(...t),je(...e)]}),B7={accordion:Oi("hand",[".kkkkkkkkkkkkkk..",".kwRkbBbBbkRRyk..",".kbRkbBbBbkRRRk..",".kwRkbBbBbkRRyk..",".kbRkbBbBbkRRRk\
..",".kwRkbBbBbkRRyk..",".kbRkbBbBbkRRRk..",".kwRkbBbBbkRRyk..",".kkkkkkkkkkkkkk.."],["kkkkkkkkkkkkkkkk.","kwRkbBbBbBbkRRyk.","kbRkbBbBbBbkRRRk.","kwRkbBbBbBbkRRyk.","kbRkbBbBbBbkR\
RRk.","kwRkbBbBbBbkRRyk.","kbRkbBbBbBbkRRRk.","kwRkbBbBbBbkRRyk.","kkkkkkkkkkkkkkkk."]),guitar:Oi("hand",["...............kk","..............kOk","....kkk......kOk.","..kkoookk...k\
Ok..",".koooooookkkOk...",".koookkooOOOk....","koookwwkOOkk.....","kooowOOwook......","koookwwkook......","koooOkkoook......",".kooooooOk.......","..kkooOkk........","....kkk......\
...."]),trumpet:Oi("mouth",["....k...k....kk","....k.k.k...kyk","k..kkkkkkkkkyyk","kyyyyyyyyyyyyyk","k.kYkkkkkkYkyyk","..kYk.....Ykyyk","...kYYYYYYk.kYk","....kkkkkk...kk"],[".....\
.k......kk","....k.k.k...kyk","k..kkkkkkkkkyyk","kyyyyyyyyyyyyyk","k.kYkkkkkkYkyyk","..kYk.....Ykyyk","...kYYYYYYk.kYk","....kkkkkk...kk"]),tuba:Oi("mouth",[".....kkkkkkk....","...\
.kyyyyyyyk...",".....kYyyyYk....","......kYyYk.....","kk....kyYYk.....","kykkkkkyYYkkk...",".kyyyyyyYYyyyk..","..kkkykkkkkkyyk.","....kyk.k.k.kyk.","....kyk.k.k.kyk.","....kyykkkkk\
yYk.",".....kyyyyyyYk..","......kkkkkkk..."]),microphone:Oi("mouth",["..kkkk.",".kwbbbk",".kbBbBk",".kBbBBk",".kkkkk.","kRRk...","kRk....","kk....."]),drums:Oi("floor",[".kkkkkk...\
...............","kyyyyyYk.................",".kkkkkk......kk..........","...k........kok..........","...k.......kok...........","...k......kok....kk......","...k..kkkkkkkkkkkok...\
...","...k.kwwwwwwwwwwwwwk.....","...k.krkkkkkkkkkkkRk.....","...k.krrrrrwwwrrrRRk.....","...k.krrrrwwwwwrrRRk.....","...k.krrrrwwwwwrrRRk.....","...k.krrrrrwwwrrrRRk.....","..kkk.\
kkkkkkkkkkkkk......",".k.k.k.kk.......kk......."],[".kkkkkk..................","kyyyyyYk.........kk......",".kkkkkk.........kok......","...k...........kok.......","...k..........ko\
k........","...k..kk......kk.........","...k..kokkkkkkkkkk.......","...k.kwwwwwwwwwwwwwk.....","...k.krkkkkkkkkkkkRk.....","...k.krrrrrwwwrrrRRk.....","...k.krrrrwwwwwrrRRk.....","\
...k.krrrrwwwwwrrRRk.....","...k.krrrrrwwwrrrRRk.....","..kkk.kkkkkkkkkkkkk......",".k.k.k.kk.......kk......."]),keys:Oi("floor",["kkkkkkkkkkkkkkkkkkkkk","kBBBBBBBBBBBBBBBBBBBk","k\
wkwwkwkwkwwkwkwwkwwk","kwkwwkwkwkwwkwkwwkwwk","kwwwwwwwwwwwwwwwwwwwk","kkkkkkkkkkkkkkkkkkkkk","...kk...........kk...","....kk.........kk....",".....kk.......kk.....","......kk.....\
kk......",".......kk...kk.......","........kkkkk........",".......kk...kk.......","......kk.....kk......"],["kkkkkkkkkkkkkkkkkkkkk","kBBBBBBBBBBBBBBBBBBBk","kwkwwkwkwkwwkwkwwkwwk",
"kbkwwkwkwkwbkwkwwkwwk","kbbwwwwwwwwbwwwwwwwwk","kkkkkkkkkkkkkkkkkkkkk","...kk...........kk...","....kk.........kk....",".....kk.......kk.....","......kk.....kk......",".......kk..\
.kk.......","........kkkkk........",".......kk...kk.......","......kk.....kk......"]),marimba:Oi("floor",["....rr................","....rrk...............",".....kok......rr......",
"......kok....krr......",".......kk...kok.......","kkkkkkkkkkkkkkkkkkkkkk","koOkoOkoOkoOkoOkoOkoOk","koOkoOkoOkoOkoOkoOkoOk","kkkkkkkkkkkkkkkkkkkkkk",".kwk.kwk.kwk.kwk..kk..",".kwk\
.kwk.kwk.kkk..kk..",".kwk.kwk.kkk......kk..",".kwk.kkk..........kk..",".kkk..............kk..",".kk...............kk.."],["..............rr......",".............krr......","......r\
r....kok.......","......rrk..kok........",".......kok.kk.........","kkkkkkkkkkkkkkkkkkkkkk","koOkoOkoOkoOkoOkoOkoOk","koOkoOkoOkoOkoOkoOkoOk","kkkkkkkkkkkkkkkkkkkkkk",".kwk.kwk.kwk\
.kwk..kk..",".kwk.kwk.kwk.kkk..kk..",".kwk.kwk.kkk......kk..",".kwk.kkk..........kk..",".kkk..............kk..",".kk...............kk.."])};var R7={thinking:[je(".....",".....","w...."),je(".....",".....","w.w.."),je(".....",".....","w.w.w"),je(".....",".w...","w.w.w")],writing:[je("...rr","..yyr",".yyy.","cyy..","kc..\
."),je("....rr","...yyr","..yyy.",".cyy..","wkc...")],tool:[je(".b.b.","bBBBb",".BwB.","bBBBb",".b.b."),je("b.b.b",".BBB.","bBwBb",".BBB.","b.b.b")],asleep:[je("ww.",".w.","ww."),je(
"....ww",".....w","....ww","ww....",".w....","ww....")],waiting:[je("yy","yy","yy","..","yy"),je("ww","ww","ww","..","ww")],failed:[je(".b.","bbb","bwb",".b."),je("...",".b.","bbb",
"bwb",".b.")],hungry:[tk.cookie],singing:[tk.note,je("...kk....","...kyk...","...kykk..","...kyYk..",".kkkk....","kyyyk....","kyyYk....",".kkk.....")],tap:[je("r.r","rrr",".r."),je(
"r.r","rrr","rrr",".r.")],done:[je("..y..","..y..","yywyy","..y..","..y.."),je(".....","..y..",".ywy.","..y..",".....")]},ek=a=>({...a,px:a.px.map((t,e)=>a.px[e-e%a.w+a.w-1-e%a.w])});function Vl(a,t,e){let o=e?ek(a):a,i={},s=new Map,r=[];for(let c=0;c<o.h;c++)r.push(o.px.slice(c*o.w,(c+1)*o.w).map(h=>{if(!h)return".";if(!s.has(h)){let l=String.fromCharCode(57344+
s.size);s.set(h,l),i[l]=h.slice(0,7)}return s.get(h)}).join(""));let n=Math.round(t[0]);return{...o,rows:r,pal:i,x:e?o.w-1-n:n,y:Math.round(t[1])}}var Xl=[{at:3,id:"clean-paste:cookie",name:"Fortune cookie",kind:"foods",rarity:"rare"},{at:8,id:"clean-paste:hat",name:"Paper hat",on:"head",rarity:"rare"},{at:15,id:"comfy-chat:p\
alette",name:"Palette cookie",kind:"foods",rarity:"rare"},{at:22,id:"clean-paste:clip",name:"Paper clip",on:"neck",rarity:"rare"},{at:30,id:"comfy-chat:beret",name:"Beret",on:"head",
rarity:"epic"},{at:38,id:"hwmon:ram",name:"Memory stick",kind:"foods",rarity:"epic"},{at:47,id:"comfy-chat:camera",name:"Camera",on:"neck",rarity:"epic"},{at:58,id:"hwmon:fan",name:"\
Little fan",on:"neck",rarity:"epic"},{at:70,id:"hwmon:propeller",name:"Propeller cap",on:"head",rarity:"legendary"}].map(a=>({kind:"wear",...a,reward:`snail-${a.id.replace(":","-")}`})),
Ql=new WeakMap,ak=new WeakMap;function ok(a){if(a.custom||!a.tailor)return;Ql.has(a)||(Ql.set(a,new Map),ak.set(a,{}));let t=Ql.get(a),e=ak.get(a);for(let{id:o,name:i,kind:s,on:r,rarity:n,
reward:c}of Xl){let h=m0(o,a.id);if(!h||a[s].some(u=>u.id===o))continue;let l=e[o]||={id:o,name:i,rarity:n,reward:c,auto:!1};if(s==="foods"){t.set(o,q2(a,l,h));continue}let f=Vl(h,
h.pin),k=a.slots||={},d=k[r]||=[];h.front&&(f.front=Vl(h.front,h.front.pin)),a.tailor[r](o,f),d.push(o),a.wear.push(l),t.set(o,()=>{Sr(a.wear,l),Sr(d,o),a.tailor[r](o,null)})}}function ik(a,t,e){for(let o of Xl){if(o.at>e)return null;if(t.awards.includes(o.reward))continue;let i=a.filter(s=>s[o.kind].some(r=>r.id===o.id&&r.reward));if(i.length)return{award:o.
reward,all:i.map(s=>({pack:s,kind:o.kind,thing:s[o.kind].find(r=>r.id===o.id)}))}}return null}function sk(a,t){let e=Xl.find(o=>!t.awards.includes(o.reward)&&a.some(i=>i[o.kind].some(
s=>s.id===o.id&&s.reward)));return e?Math.max(e.at,t.snail.all+1):0}var b0=60,Qo={each:[15*b0,90*b0],runsOn:30,working:5*b0,alone:5*b0,snacks:[1,3],odds:{coin:15,coins:2.5,common:6,uncommon:3.6,rare:2,epic:.9,legendary:.5},coins:3,sure:15,topUp:.25},
nk=["common","uncommon","rare","epic","legendary"];function Dp(a,t,e,o=!1){let i=Object.fromEntries(nk.map(s=>[s,[]]));for(let s of a){if(o)for(let r of p0(s.id))r.price&&!y0(r,t.pets[s.
id],e)&&i[r.rarity].push({pack:s,kind:"emojis",thing:r});for(let r of qi)for(let n of s[r])ts(n)&&!n.season&&!n.from&&!bo(r,n,t.pets[s.id],e)&&i[Ka(n)].push({pack:s,kind:r,thing:n})}
return i}function ck(a,t,e,o=Math.random,i=!1){let[s,r]=Qo.snacks,n={snacks:s+Math.floor(o()*(r-s+1)),coins:0,find:null},c=ik(a,t,t.snail.all+1);if(c)return{...n,award:c.award,find:c.
all[Math.floor(o()*c.all.length)]};if(e.unlocked)return n;let h=Dp(a,t,e,i),{odds:l}=Qo,f=(w,p)=>w.find(m=>(p-=l[m])<0),k=t.snail.dry+1>=Qo.sure,d=nk.filter(w=>h[w].length),u=k&&d.
length?f(d,o()*d.reduce((w,p)=>w+l[p],0))||d[0]:f(Object.keys(l),o()*100);return u==="coin"||u&&!h[u]?.length&&u!=="coins"?n.coins=1:u==="coins"?n.coins=Qo.coins:u&&(n.find=h[u][Math.
floor(o()*h[u].length)]),n}var g0=a=>Number.isFinite(a)&&a>0?Math.min(1e7,Math.floor(a)):0,rk=a=>/^\d{4}-\d\d-\d\d$/.test(a);function Tr(a){let t=a&&typeof a=="object"?a:{};return{
sec:g0(t.sec),day:rk(t.day)?t.day:"",n:g0(t.n),all:g0(t.all),dry:g0(t.dry),since:rk(t.since)?t.since:"",topped:t.topped===!0}}function lk(a,t){return{...a.all!==t.all?a.all>t.all?a:
t:a.day!==t.day?a.day>t.day?a:t:a.sec>=t.sec?a:t,topped:a.topped||t.topped}}function M0(a,t){let e=a.day===t?a.n:0,o=Qo.each[e];return a.since?{k:1,ready:!0,left:0}:o===void 0?null:
{k:Math.min(1,a.sec/o),ready:a.sec>=o,left:Math.max(0,o-a.sec)}}function hk(a,t,e){return!M0(a,e)||a.since||(a.sec+=t,!M0(a,e).ready)?!1:(a.since=e,!0)}function fk(a,t,e){let o=a.since||
t,i=a.day===o?a.n:0;return Object.assign(a,{sec:0,since:"",day:a.day>o?a.day:o,all:a.all+1,dry:e===null?a.dry:e?0:a.dry+1}),a.day===o&&(a.n=i+1),!i}var kk=(a,{pack:t,kind:e,thing:o})=>{
a.pets[t.id].bought[ja(e,o.id)]=0};function Zl(a,t){if(a.snail.topped)return 0;let e=Math.ceil(t*Qo.topUp);return a.snail.topped=!0,a.purse.made+=e,e}var Gr=["neck","head","hand"],Aa=a=>String(a||"").split("+"),Jl=(a,t)=>t.includes(a)||Aa(a).some(e=>t.includes(e)),Rs=(a,t)=>Gr.findIndex(e=>a.slots?.[e]?.includes(t));function x0(a,t){
let e=Aa(t);if(!e.every(i=>a.wear.some(s=>s.id===i)))return!1;if(e.length===1)return!0;let o=e.map(i=>Rs(a,i));return!e.includes(a.wear[0].id)&&o.every((i,s)=>i>=0&&(!s||i>o[s-1]))}
function Xo(a,t,e){let o=a.wear[0].id,i=Rs(a,e);if(i<0)return e;let s=Gr.map((r,n)=>Aa(t).find(c=>c!==o&&Rs(a,c)===n));return s[i]=e===o||s[i]===e?void 0:e,s.filter(Boolean).join("\
+")||o}function Cs(a,t,e){let o=Aa(t),i=Rs(a,e);return o.includes(e)?!0:e===a.wear[0].id&&i>=0&&o.every(s=>Rs(a,s)>=0&&Rs(a,s)!==i)}var Pp=8,Yp=8,W0=10,Cr=20,Ns=99,dk={on:!0,pets:[],muted:[],places:[],size:"medium",wander:"some",side:"auto",things:3,tidy:5,helpers:4,surprises:"sometimes",sleep:5,quiet:"off",panel:"\
side",quietTyping:!0,company:!0,photos:!0,askMe:!1,snail:!0,quietFrom:"",quietTo:"",bubbles:!0,eyes:!0,through:!1,shake:!1,snacks:!0,hunger:!0,wishes:!0,unlocked:!1,season:!0,sound:!1,
volume:5,ears:"single",updates:!0,post:null,without:[],rival:""},Is=a=>typeof a=="string"&&/^[a-z][a-z0-9-]{0,30}:[a-z][a-z0-9-]{0,30}$/.test(a),uk={size:["small","compact","medium",
"large","huge"],wander:["none","little","some","lots"],side:["auto","left","middle","right"],tidy:[1,5,15,0],surprises:["never","rarely","sometimes","often"],sleep:[1,5,15,0],quiet:[
"off","calm","peek","hidden"],panel:["side","window"],ears:["stereo","single"]},Hp=["on","bubbles","quietTyping","snail","photos","askMe","company","eyes","through","shake","snacks",
"hunger","wishes","season","unlocked","sound","updates"],S=(a,t,e)=>Math.max(t,Math.min(e,a)),_0=(a,t,e,o=0)=>Math.abs(a-t)>o?Math.sign(a-t):e;function gk(a,t){let e=(a^2654435769)>>>
0;for(let o of`${t}`)e=Math.imul(e^o.charCodeAt(0),16777619)>>>0;return e=Math.imul(e^e>>>15,2246822507),e=Math.imul(e^e>>>13,3266489909),((e^e>>>16)>>>0)/2**32}var st=a=>a[Math.floor(
Math.random()*a.length)],$p=a=>typeof a=="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(a),wk=(a,t)=>typeof a=="string"?a.replace(/[\u0000-\u001f\u007f]/g,"").trim().slice(0,t):"",ah=a=>typeof a==
"string"&&/^[a-z][\w-]{0,40}$/i.test(a),Wi=a=>/^[a-z][\w-]{0,40}$/i.test(a),Sa=a=>Number.isFinite(a)?S(Math.floor(a),0,1e7):0,Dr=(a,t)=>t.filter(e=>Array.isArray(a)&&a.includes(e));
function es(a,{ids:t,places:e,defaults:o={},fresh:i=[]}){let s=a&&typeof a=="object"?a:{},r={...dk,pets:t.slice(0,1),places:e.slice(0,1),...o};for(let l in uk)uk[l].includes(s[l])&&
(r[l]=s[l]);s.ears==="stereo"&&s.ownEars!==!0?r.ears=o.ears||dk.ears:s.ears==="stereo"&&(r.ownEars=!0);for(let l of Hp)typeof s[l]=="boolean"&&(r[l]=s[l]);Number.isFinite(s.things)&&
(r.things=S(Math.round(s.things),0,Pp)),Number.isFinite(s.helpers)&&(r.helpers=S(Math.round(s.helpers),0,Yp)),Number.isFinite(s.volume)&&(r.volume=S(Math.round(s.volume),0,W0)),typeof s.
rival=="string"&&/^[a-z]{0,20}$/.test(s.rival)&&(r.rival=s.rival);for(let l of["quietFrom","quietTo"])$p(s[l])&&(r[l]=s[l]);if(s.post&&typeof s.post=="object"&&/^[\w.+-]{1,40}$/.test(
s.post.v)&&(r.post={v:s.post.v,at:s.post.at>0&&Number.isFinite(s.post.at)?s.post.at:0,done:s.post.done===!0,hid:s.post.hid===!0}),Array.isArray(s.pets)){let l=[...new Set(s.pets)].
filter(f=>typeof f=="string"&&Wi(f));r.pets=[...l.filter(f=>t.includes(f)),...l.filter(f=>!t.includes(f)).slice(0,40)]}Array.isArray(s.muted)&&(r.muted=[...new Set(s.muted)].filter(
l=>typeof l=="string"&&/^[\w-]{1,40}:[\w-]{1,40}$/.test(l)).slice(0,2e3)),Array.isArray(s.without)&&(r.without=[...new Set(s.without)].filter(l=>typeof l=="string"&&Wi(l)).slice(0,
40));let n=l=>Array.isArray(l)?[...new Set(l)].filter(f=>Is(f)&&!e.includes(f)).slice(0,60):[],c=Dr(s.places,e),h=e.filter(l=>(Array.isArray(s.knows)?!s.knows.includes(l):i.includes(
l))&&o.places?.includes(l));return c.length&&(r.places=Dr([...c,...h],e)),r.places=[...Dr(r.places,e),...n(s.places)],r.knows=[...e,...n(s.knows)],r}function Hr(a,t,e,o=0){let i=t.
x0+o,s=t.x1-o,r=e.x0+o,n=e.x1-o;return a<=i||s<=i?a+e.x0-t.x0:a>=s?a+e.x1-t.x1:n>r?r+(a-i)/(s-i)*(n-r):(r+n)/2}function Mk(a,t,e,o=0){let i=h=>Math.max(h.x0-a,a-h.x1,0),s=t.parts.reduce(
(h,l)=>i(l)<i(h)?l:h),r=e.parts.find(h=>h.key===s.key);if(r)return Hr(a,s,r,o);let[n,c]=[e.x0+o,e.x1-o];return c>n?Math.min(c,Math.max(n,a)):(n+c)/2}var xk=4,vk={done:6,tool:1,helper:2,
fed:3,play:2,game:6,secret:5,thing:2,badge:8},ql=a=>15*(a-1)**2,Ga=a=>Math.min(Cr,1+Math.floor(Math.sqrt(Math.max(0,a)/15))),o9=a=>{let t=Ga(a);return t>=Cr?1:(a-ql(t))/(ql(t+1)-ql(
t))},v0=[3,7,12,18],Lp=7,oh=a=>v0[a-1]??v0[v0.length-1]+Lp*(a-v0.length),ih=a=>a.met.reduce((t,e)=>t+Ga(a.pets[e].xp),0);function Ok(a){let t=ih(a),e=1;for(;t>=oh(e);)e++;return e}
var $r=(a,t)=>(a.level||1)<=t,Go={common:{price:1,colour:"#667085",ink:"#ffffff",from:2},uncommon:{price:2,colour:"#2e7d4f",ink:"#ffffff",from:4},rare:{price:3,colour:"#2b6cb0",ink:"\
#ffffff",from:6},epic:{price:5,dear:6,colour:"#7c3fc4",ink:"#ffffff",from:8},legendary:{price:8,dear:10,colour:"#f2b632",ink:"#2a1c04",from:9}},pk=Object.keys(Go),Fp=Math.max(...Object.
values(Go).map(a=>a.dear||a.price)),Wk=5,_k=1,qi=["wear","colours","foods"],E0=a=>a-1+2*Math.floor(a/5),Ka=a=>Object.hasOwn(Go,a.rarity||"")?a.rarity:"common",ts=(a,t=!1)=>{let e=Go[Ka(
a)];return a.rarity&&!a.reward?t&&e.dear||e.price:0},i9=a=>[...a].sort((t,e)=>!!t.rarity-!!e.rarity||pk.indexOf(Ka(t))-pk.indexOf(Ka(e))),ja=(a,t)=>`${a}:${t}`,bo=(a,t,e,o)=>ja(a,t.
id)in e.bought||!t.reward&&(o.unlocked||!ts(t)),Ts=(a,t,e)=>!t.reward||ja(a,t.id)in e.bought,s9=(a,t,e)=>t.reward==="tip"&&!Ts(a,t,e);function Gs(a,t,e){let o=qi.flatMap(i=>a[i].filter(
s=>e.includes(s.reward)&&!(ja(i,s.id)in t.bought)).map(s=>[i,s]));for(let[i,s]of o)t.bought[ja(i,s.id)]=0;return o.map(i=>i[1])}var th=a=>Object.values(a).reduce((t,e)=>t+e,0),sh=a=>[
...Object.values(a.pets),...Object.values(a.away)].reduce((t,e)=>t+E0(Ga(e.xp))-th(e.bought||{}),a.purse.found+a.purse.made-th(a.purse.rooms)-th(a.purse.trips)),j0=a=>Math.max(0,sh(
a)),rh=a=>a.getMonth()===11||a.getMonth()===0&&a.getDate()<=6,yk=a=>+a.slice(0,2)*60+ +a.slice(3);function zp(a,t){if(!a.quietFrom||!a.quietTo||a.quietFrom===a.quietTo)return!1;let e=t.
getHours()*60+t.getMinutes(),o=yk(a.quietFrom),i=yk(a.quietTo);return o<i?e>=o&&e<i:e>=o||e<i}var A0=(a,t=new Date)=>a.quiet!=="off"?a.quiet:zp(a,t)?"peek":"off",Ds=a=>[11,0,1].includes(
a.getMonth()),r9=a=>Ds(a)?"winter":["spring","summer","autumn"][Math.floor((a.getMonth()-2)/3)];function Up(a){let t=a%19,e=Math.floor(a/100),o=a%100,i=(19*t+e-Math.floor(e/4)-Math.
floor((e-Math.floor((e+8)/25)+1)/3)+15)%30,s=(32+2*(e%4)+2*Math.floor(o/4)-i-o%4)%7,r=Math.floor((t+11*i+22*s)/451),n=i+s-7*r+114;return new Date(a,Math.floor(n/31)-1,n%31+1)}var To=a=>(a.
getMonth()+1)*100+a.getDate(),mk=a=>Math.round((new Date(a.getFullYear(),a.getMonth(),a.getDate())-Up(a.getFullYear()))/864e5),eh={newyear:{on:!0,is:a=>To(a)>=1231||To(a)<=102,big:()=>!0},
valentine:{on:!0,is:a=>To(a)>=207&&To(a)<=215,big:a=>To(a)===214},easter:{on:!0,is:a=>{let t=mk(a);return t>=-14&&t<=1},big:a=>mk(a)>=0},halloween:{on:!0,is:a=>To(a)>=1015&&To(a)<=
1031,big:a=>To(a)>=1030},christmas:{on:!0,is:rh,big:a=>To(a)>=1224&&To(a)<=1226},winter:{on:!0,is:Ds},spring:{is:a=>[2,3,4].includes(a.getMonth())},summer:{is:a=>[5,6,7].includes(a.
getMonth())},autumn:{is:a=>[8,9,10].includes(a.getMonth())}},Kp=(a,t=new Date)=>!!eh[a.season]?.is(t);function Ek(a,t,e=new Date){let o=qi.flatMap(i=>a[i].filter(s=>ts(s)&&Kp(s,e)&&
!(ja(i,s.id)in t.bought)).map(s=>[i,s]));for(let[i,s]of o)t.bought[ja(i,s.id)]=0;return o.map(i=>i[1])}function Vp(a,t,e=new Date){let o;for(let i of t.season?Object.keys(eh):[]){let{
on:s,is:r,big:n}=eh[i];if(!s||!r(e))continue;let c=a.wear.filter(l=>l.season===i&&l.auto!==!1),h=c.filter(l=>!!a.slots?.full?.includes(l.id)==!!n?.(e));if(h.length)return h[e.getDate()%
h.length];n&&(o||=c[e.getDate()%c.length])}return o}var Qp=(a,t)=>{let e=Aa(t),o=e.filter(i=>!Is(i)||a.wear.some(s=>s.id===i));return e.length<=Gr.length&&(!o.length||x0(a,o.join("\
+")))},bk=45;function Do(a,t,e,o=new Date){let i=Vp(a,e,o),s=c=>{let h=a.wear.find(l=>l.id===c);return!!h&&(h===i||bo("wear",h,t,e))},r=t.wear&&Aa(t.wear).filter(c=>!Is(c)||a.wear.
some(h=>h.id===c));return r&&!r.length?a.wear[0].id:r&&x0(a,r.join("+"))&&r.every(s)?r.join("+"):((t.bare?(o-new Date(`${t.bare}T00:00`))/864e5:bk)<bk?a.wear[0]:i||a.wear[0]).id}var as=(a,t,e)=>a.
colours.find(o=>o.id===t.colour&&bo("colours",o,t,e))?.id||a.colours[0]?.id||"",Da=a=>`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,
"0")}`;function jk(a,t=new Date){let e=Da(t),o=new Date(t);return o.setDate(o.getDate()-1),a.day===e?!1:(a.days=a.day===Da(o)?a.days+1:1,a.day=e,!0)}var S0=90,Ak=(a,t)=>t.hunger&&a.
empty>=S0,Xp=a=>Object.fromEntries(Object.entries(a&&typeof a=="object"?a:{}).filter(([t,e])=>/^[a-z][\w:-]{0,40}$/.test(t)&&Sa(e)>0).slice(0,200).map(([t,e])=>[t,Sa(e)])),Yr=12,Lr=5,
Ps=-5,Ys=(a,t)=>[a,t].sort().join("|");function nh(a,{name:t,xp:e,wear:o,colour:i,place:s,at:r}={}){let n=_i({pets:{[a.id]:{name:t,xp:e,wear:o,colour:i,place:s,at:r}}},[a]).pets[a.
id];for(let[c,h]of[["wear",Aa(n.wear)],["colours",[n.colour]]])for(let l of h)a[c].some(f=>f.id===l)&&(n.bought[ja(c,l)]=0);return n}var B0={"brick|nimbo":-6,"brick|nook":4,"nimbo|\
nook":2},R0=(a,t)=>a.bonds[t]??B0[t]??0,Zp=a=>{let t={};for(let[e,o]of Object.entries(a&&typeof a=="object"?a:{}).slice(0,1e3)){let[i,s]=e.split("|");s&&Wi(i)&&Wi(s)&&i!==s&&Ys(i,s)===
e&&Number.isFinite(o)&&o&&(t[e]=S(Math.round(o),-Yr,Yr))}return t},O0=(a,t)=>Object.fromEntries(Object.entries(a&&typeof a=="object"?a:{}).filter(([e])=>t(e)).map(([e,o])=>[e,Math.
min(Fp,Sa(o))])),Pr=a=>/^\d{4}-\d\d-\d\d$/.test(a),Jp=a=>{let t=a&&typeof a=="object"?a:{};return{found:Sa(t.found),made:Sa(t.made),rooms:O0(t.rooms,Wi),trips:O0(t.trips,Wi),day:Pr(
t.day)?t.day:"",lucky:Sa(t.lucky),won:Pr(t.won)?t.won:""}};function _i(a,t){let e=a&&typeof a=="object"?a:{},o={v:1,met:[],anew:Sa(e.anew),pets:{},away:{},purse:Jp(e.purse),bonds:Zp(
e.bonds)};e.pace&&(o.pace=Pl(e.pace)),e.snail&&(o.snail=Tr(e.snail)),Pr(e.wish?.day)&&(o.wish={day:e.wish.day,had:e.wish.had===!0}),o.awards=Array.isArray(e.awards)?[...new Set(e.awards.
filter(ah))].slice(0,40):[];for(let s of t){let r=e.pets?.[s.id]||e.away?.[s.id]||{};o.pets[s.id]={name:wk(r.name,24),xp:Sa(r.xp),wear:r.wear&&Qp(s,r.wear)?r.wear:"",colour:s.colours.
some(h=>h.id===r.colour)||Is(r.colour)?r.colour:"",back:typeof r.back=="string"&&Wi(r.back)?r.back:"",snacks:{...Object.fromEntries(Object.entries(r.snacks||{}).filter(([h,l])=>Is(
h)&&Sa(l)>0).slice(0,100).map(([h,l])=>[h,Math.min(Ns,Sa(l))])),...Object.fromEntries(s.foods.map((h,l)=>[h.id,r.snacks?Math.min(Ns,Sa(r.snacks[h.id])):l===0?3:0]))},empty:Math.min(
S0,Sa(r.empty)),place:wk(r.place,24),at:Number.isFinite(r.at)?S(r.at,0,1):null,secrets:Dr(r.secrets,s.secrets.map(h=>h.id)),badges:Dr(r.badges,s.achievements.map(h=>h.id)),n:Xp(r.n),
again:Sa(r.again),bare:Pr(r.bare)?r.bare:"",day:Pr(r.day)?r.day:"",days:Sa(r.days)},o.pets[s.id].medals=D2(r.medals,s,o.pets[s.id]);let n=o.pets[s.id],c=Object.fromEntries(qi.flatMap(
h=>s[h].map(l=>[ja(h,l.id),l])));n.bought=r.bought?O0(r.bought,h=>h in c||V2(h)||Is(h.slice(h.indexOf(":")+1))):Object.fromEntries(Object.entries(c).filter(([,h])=>ts(h)&&Ga(n.xp)>=
(h.level||Go[Ka(h)].from)).map(([h])=>[h,0])),Gs(s,n,o.awards)}for(let[s,r]of Object.entries({...e.away,...e.pets}).slice(0,60))!o.pets[s]&&Wi(s)&&r&&typeof r=="object"&&(o.away[s]=
{...r,xp:Sa(r.xp),bought:r.bought&&O0(r.bought,()=>!0),here:r.here??!!e.met?.includes?.(s)});let i=t.filter(s=>!s.custom).map(s=>s.id);return o.met=Array.isArray(e.met)?[...new Set(
[...e.met,...i.filter(s=>e.away?.[s]?.here)])].filter(s=>i.includes(s)):i.some(s=>o.pets[s].xp>0)?i:[],o}function Sk(a,t,e){let o=_i(a,e),i=_i(t,e);o.met=o.anew===i.anew?[...new Set(
[...o.met,...i.met])]:o.anew>i.anew?o.met:i.met;let s=k=>Object.values(k.pets).reduce((d,u)=>d+u.xp,0),r=(k,d)=>d.split("|").reduce((u,w)=>u+(k.pets[w]?.again||k.away[w]?.again||0),
k.anew*1e6),n=s(i)>s(o),[c,h]=[o.bonds,i.bonds];o.bonds={};for(let k of new Set([...Object.keys(c),...Object.keys(h)])){let d=r(i,k)-r(o,k),u=d>0?h[k]:d<0?c[k]:n?h[k]??c[k]:c[k]??h[k];
u&&(o.bonds[k]=u)}if(i.anew>o.anew)o.away=i.away;else if(i.anew===o.anew)for(let[k,d]of Object.entries(i.away))o.away[k]?.xp>=d.xp||(o.away[k]=d);let[l,f]=[o.purse,i.purse];if(i.anew>
o.anew)o.purse=f;else if(i.anew===o.anew){let k=l.day>=f.day?l:f;o.purse={found:Math.max(l.found,f.found),made:Math.max(l.made,f.made),rooms:{...f.rooms,...l.rooms},trips:{...f.trips,
...l.trips},day:k.day,lucky:l.day===f.day?Math.max(l.lucky,f.lucky):k.lucky,won:l.won>=f.won?l.won:f.won}}i.snail&&(!o.snail||i.anew>o.anew)?o.snail={...i.snail,topped:i.snail.topped||
!!o.snail?.topped}:i.snail&&i.anew===o.anew&&(o.snail=lk(o.snail,i.snail)),i.wish&&!(o.wish?.day>i.wish.day)&&(o.wish={day:i.wish.day,had:i.wish.had||o.wish?.day===i.wish.day&&o.wish.
had}),o.pace&&i.pace?o.pace=z2(o.pace,i.pace):i.pace&&(o.pace=i.pace),o.anew=Math.max(o.anew,i.anew);for(let k of e){let d=o.pets[k.id],u=i.pets[k.id],w=o.pets[k.id]=u.xp>d.xp?u:d;
if(d.again!==u.again){o.pets[k.id]=d.again>u.again?d:u;continue}w.n=Object.fromEntries([...new Set([...Object.keys(d.n),...Object.keys(u.n)])].map(m=>[m,Math.max(d.n[m]||0,u.n[m]||
0)]));for(let m of["secrets","badges"])w[m]=k[m==="badges"?"achievements":m].map(y=>y.id).filter(y=>d[m].includes(y)||u[m].includes(y));w.medals=P2(d.medals,u.medals),w.bought={...u.
bought,...d.bought};let p=d.day>u.day?d:d.day<u.day?u:d.days>u.days?d:u;[w.day,w.days]=[p.day,p.days]}o.awards=[...new Set([...o.awards,...i.awards])];for(let k of e)Gs(k,o.pets[k.
id],o.awards);return o}var h0=(a,t,e)=>!a||!t||e===t||e.includes(t)&&a.includes(e)?a:a.replaceAll(t,()=>e).replaceAll(t.toUpperCase(),()=>e.toUpperCase());var qp=/^(happy|done|tap-)/,Bk=24,t5=/^(walking|rolling|jumping)$/,Hs=class{constructor(t,e,{look:o=0,x:i=e.x,surface:s=e.key,sink:r=1,below:n=!1,watch:c=null}={}){Object.assign(this,
{world:t,pet:e,pack:e.pack.little,look:o,x:i,surface:s,sink:r,below:n,watch:c,side:0,pace:1,lift:0,back:0,size:1,dir:-1,state:"resting",opts:{},left:1/0,f:0,seen:-1,start:Y(),moves:[],
alive:!0,done:null}),this.canvas=ee("canvas","pxm-little",t.layer),this.canvas.onclick=()=>{t.touched=Y(),this.onclick?this.onclick():this.lift===0&&!this.leaving&&this.hop()},t.littles.
add(this)}get cell(){return n0(this.world.unit,this.pack.scale)}get ground(){return this.world.surface(this.surface)}set(t,e={},o=1/0){return this.done?.(),this.done=null,Object.assign(
this,{state:t,opts:e,start:Y(),seen:-1,left:o===1/0?1/0:o*this.pack.total(this.look,t)}),this}play(t,e=1,o){return this.set(t,o,e),new Promise(i=>{this.done=i})}tempo(t){let e=Y();
this.start=e-(e-this.start)*this.pace/t,this.pace=t}over(t,e){return new Promise(o=>{this.moves.push({t0:Y(),ms:this.world.still?1:t,fn:e,ok:o}),this.world.wake?.()})}get aside(){return!this.
below&&!this.lift&&!!this.ground&&!this.world.still}get nearer(){return this.world.nearer(this.ground,this.x)}past(t){let e=this.ground,o=this.pack;return t>0?e.x1+o.w*this.cell:e.
x0-o.w*this.cell}async scurry(t){let e=this.x,o=Math.abs(t-e)/(this.pack.speed*this.cell)*1e3;this.dir=t>e?1:-1,this.pace=S(o/1500,1,4),this.set(this.pack.rolls?"rolling":"walking"),
this.canvas.classList.add("pxm-back"),this.way=[e,t],await this.over(Math.min(1500,o),i=>{this.x=G(...this.way,i)}),this.canvas.classList.remove("pxm-back"),this.pace=1}ledge(t){return this.
world.ledge(this.ground,t)}async leap(t,e){let o=this.ground,i=this.pack,s=t>0?o.x1-6:o.x0+6,r=s+t*46*this.world.unit,n=this.world.bottom(r)-o.y+i.h*this.cell,c=S(260+Math.sqrt(n)*
26,420,1e3);this.dir=e?t:-t,this.set("jumping"),this.sink=0,await this.over(c,h=>{let l=e?h:1-h;this.x=G(s,r,l),this.lift=26*this.world.unit*Gt(Math.min(1,l*1.6))-n*Math.max(0,l*1.25-
.25)**2}),e||(this.lift=0)}async rise(t=0){if(!this.aside||this.sink!==1)return this.up();let e=this.x,o=t||this.nearer;if(this.ledge(o)){await this.leap(o,!1),await this.scurry(e),
this.set("resting");return}this.x=this.past(o),this.side=o,this.sink=0,await this.scurry(e),this.side=0,this.set("resting")}async duck(t=0){if(!this.aside||this.sink)return this.under();
let e=this.side||t||this.nearer;if(!this.side&&this.ledge(e)){await this.scurry(e>0?this.ground.x1-6:this.ground.x0+6),this.ground&&await this.leap(e,!0),this.lift=0,this.sink=1;return}
this.side=e,await this.scurry(this.past(e)),this.sink=1,this.side=0}up(){let t=this.sink;return this.over(300,e=>{this.sink=G(t,0,e)})}under(){let t=this.sink;return this.over(300,
e=>{this.sink=G(t,1,e)})}async walk(t,e="walking",o){let i=this.x,s=Math.abs(t-i);s<3||(this.dir=t>i?1:-1,this.set(e,o),this.way=[i,t],await this.over(s/(this.pack.speed*this.cell)*
1e3,r=>{this.x=G(...this.way,r)}),this.set("resting"))}async jump(t,e=0,o=30){let i=this.x,s=this.lift;Math.abs(t-i)>4&&(this.dir=t>i?1:-1),this.set("jumping"),this.world.sounds.effect(
"hop",{x:i,loud:.35,pitch:1.5}),this.way=[i,t],await this.over(420,r=>{this.x=G(...this.way,r),this.lift=G(s,e,r)+o*Gt(r)}),this.set("resting")}async hop(t=22){let e=this.state,o=this.
opts,i=this.lift;this.set("happy"),await this.over(420,s=>{this.lift=i+t*Gt(s)}),this.state==="happy"&&this.set(e,o)}async leave(){if(this.leaving)return;this.leaving=!0,this.moves=
[];let t=this.lift;t&&await this.over(260,e=>{this.lift=t*(1-e*e)}),await this.duck(this.on),this.remove()}remove(){this.alive=!1,this.world.littles.delete(this),this.canvas.remove()}step(t){
if(this.moves.length){let h=this.moves;this.moves=[];for(let l of h){let f=Math.min(1,(t-l.t0)/l.ms);l.fn(f),f<1?this.moves.push(l):l.ok()}}if(!this.alive)return;let e=this.pack,o=this.
world.still?20:Math.max(0,Math.floor((t-this.start)/1e3*e.fps*this.pace)),i=this.cell*this.size,s=this.ground,r=this.canvas.style;if(o>=this.left){let h=this.done;this.done=null,this.
left=1/0,this.set("resting"),h?.();return}if(this.watch&&!t5.test(this.state)&&(this.dir=_0(this.watch(),this.x,this.dir,6*this.world.unit)),o!==this.seen||i!==this.wide||this.dir!==
this.drawn){let h=Math.min(3,Math.floor(o/Bk)+1);qp.test(this.state)&&(this.seen<0||Math.floor(this.seen/Bk)+1<h)&&this.world.sounds.small(this),this.seen=o,this.wide=i,this.drawn=
this.dir;let l=e.draw(this.look,this.state,o,{dir:this.dir,like:this.pet.player?.dress,...this.opts});Me(this.canvas,l.w,l.h,l.px),r.width=l.w*i+"px",this.flip=l.flip}if(!s){r.visibility=
"hidden";return}let n=it(this.sink)*e.feet.y*i,c=this.lift<0?this.world.behind(this.x,s.y-this.lift):0;r.visibility=this.sink>=1?"hidden":"",r.transform=`translate(${ae(this.x-e.feet.
x*i)}px,${ae(s.y-e.feet.y*i-this.lift-this.back+n)}px)${this.flip?` translateX(${2*e.feet.x*i}px) scaleX(-1)`:""}`,r.clipPath=mi({left:this.x-(this.flip?e.w-e.feet.x:e.feet.x)*i,wide:e.
w*i,side:this.side,edge:this.side>0?s.x1:s.x0,flip:this.flip,low:n+c&&Math.max(0,(e.h-e.feet.y)*i+n+c)})}},C0=class{constructor(t){this.world=t,this.jobs=new Map,this.trail=new WeakMap}sync(t){
let e=this.world,o=e.pets[0];for(let[i,s]of this.jobs)(!o||!t.includes(i)||s.pet!==o)&&(this.jobs.delete(i),this.home(s));if(o){for(let i of t)if(!this.jobs.has(i)){let s=[...this.
jobs.values()].map(c=>c.slot),r=0;for(;s.includes(r);)r++;let n=new Hs(e,o,{look:e.nextLook()});n.slot=r,n.on=this.trail.get(o)?.dir?-this.trail.get(o).dir:r%2?-1:1,n.x=o.x+n.on*1e4,
this.jobs.set(i,n),n.due=!0}this.jobs.size&&e.most(o,"crew",this.jobs.size)}}async home(t){t.busy=!0,t.state==="walking"&&this.stop(t),await t.play("done"),await new Promise(e=>Q(e,
(t.slot||0)*160)),await t.leave()}friend(t,e){let o=new Hs(this.world,t,{look:this.world.nextLook(),x:e,below:!0});return o.slot=this.jobs.size,o.on=e<t.x?-1:1,o.friend=Y()+6e4,this.
jobs.set("friend"+o.friend,o),o}places(t){let e=t.ground,o=[...this.jobs.values()].filter(f=>f.pet===t),i=new Map;if(!e||!o.length)return i;let s=o[0].pack.gap*o[0].cell,r=e.x0+s/2,
n=e.x1-s/2,c=f=>t.half+s*(f+.7),h=new Map([-1,1].map(f=>[f,o.filter(k=>k.on===f).sort((k,d)=>(k.x-d.x)*f)])),l=(f,k)=>f>0?t.x+c(k)<=n:t.x-c(k)>=r;if(!this.trail.get(t)?.dir)for(let f of[
-1,1])for(let[k,d]=[h.get(f),h.get(-f)];k.length&&!l(f,k.length-1)&&l(-f,d.length);){let u=k.pop();u.on=-f,d.push(u)}for(let f of[-1,1])h.get(f).forEach((k,d)=>i.set(k,S(t.x+f*c(d),
r,n)));return i}going(t,e){let o=this.trail.get(t),i=o&&o.key===t.key?t.x-o.x:0;return!o||o.key!==t.key?(this.trail.set(t,{key:t.key,x:t.x,way:0,dir:0,speed:0,rest:0}),0):(o.x=t.x,
Math.abs(i)<.05?(o.rest+=e,o.rest>.25&&(o.dir=o.way=o.speed=0)):(o.rest=0,o.way=Math.sign(i)===Math.sign(o.way)?o.way+i:i,o.speed=Math.abs(i)/e,Math.abs(o.way)>5*this.world.unit&&(o.
dir=Math.sign(i))),o.dir)}step(t){let e=S((t-(this.t??t))/1e3,.001,.1);this.t=t;for(let o of new Set([...this.jobs.values()].map(i=>i.pet)))this.follow(o,e,t)}follow(t,e,o){let i=this.
world.unit,s=!t.on||t.held||t.air||t.roof||t.sink,r=this.going(t,e),n=t.ground;if(r&&!s){for(let h of this.jobs.values())if(h.pet===t&&h.on===r){let l=t.x-r*(t.half+h.pack.gap*h.cell*
.7);l>=n.x0&&l<=n.x1&&(h.on=-r)}}let c=this.places(t);for(let[h,l]of this.jobs){if(l.pet!==t)continue;if(l.friend&&o>l.friend){this.jobs.delete(h),this.home(l);continue}if(l.due){if(t.
side)continue;l.due=!1,l.surface=t.key,l.x=c.get(l)??t.x,l.rise(l.on)}if(l.busy||l.moves.length)continue;if(l.surface!==t.key&&t.on&&!t.roof){l.busy=!0,l.duck().then(()=>(l.surface=
t.key,l.x=this.places(t).get(l)??l.x,l.rise(l.on))).then(()=>{l.busy=!1});continue}if(s||!c.has(l)){l.state==="walking"&&this.stop(l);continue}let f=c.get(l)-l.x,k=Math.abs(f),d=Math.
sign(f);if(this.world.still)l.x=c.get(l);else if(k>(l.state==="walking"?1:r?4:l.friend?24:10)){let w=l.pack.speed*l.cell,p=t.half+l.pack.gap*l.cell*.5,m=(l.x-t.x)*l.on,y=m<p,b=Math.
max(w,(this.trail.get(t).speed||0)*1.15,y?w*3.5:Math.min(k*3,w*3));l.state!=="walking"&&l.set("walking"),l.dir=d,l.tempo(S(b/w,1,3)),l.x+=d*Math.min(k,b*e),l.back=y?4*i*Gt(S((m+p)/
(2*p),0,1)):0,l.canvas.classList.toggle("pxm-back",y);continue}if(l.state==="walking"&&this.stop(l),r)continue;l.dir=t.x>l.x?1:-1;let u=l.friend?"resting":"working";l.state!==u&&l.
state!=="happy"&&l.set(u)}}stop(t){t.tempo(1),t.back=0,t.canvas.classList.remove("pxm-back"),t.set("resting")}};var I0=class{constructor(t,e,o){Object.assign(this,{world:t,pack:e,surface:o,x:0,dir:1,lift:0,side:0,alive:!0,moves:[],bubble:null,scene:!0}),this.canvas=ee("canvas","pxm-extra",t.
layer),this.canvas.ariaHidden="true",this.canvas.style.visibility="hidden",this.player=new js(e,this.canvas,()=>t.still),this.pet=this,this.loop(e.states.idle[0]),t.littles.add(this)}get name(){
return this.world.save.pets[this.pack.id]?.name||this.pack.name}get high(){return this.pack.body.h*this.cell}get y(){return this.ground.y-this.lift}get cell(){return this.world.unit}get half(){
return this.pack.body.w/2*this.cell}get ground(){return this.world.surface(this.surface)}hop(){}play(t,e){return this.player.play(t,e,Y())}loop(t,e={}){this.player.play(t,{...e,cycles:0},
Y())}do(t,e=9e3){return Promise.race([Promise.resolve(t(this)),new Promise(o=>Q(o,e))])}over(t,e){return new Promise(o=>{this.moves.push({t0:Y(),ms:this.world.still?1:t,fn:e,ok:o})})}say(t,e,o=4500){
if(this.hush(),!this.world.settings.bubbles||this.leaving)return;let i=this.bubble=ee("div","pxm-say",this.world.layer);i.setAttribute("role","status"),i.textContent=this.world.line(
t),Q(()=>{this.bubble===i&&this.hush()},o)}hush(){let t=this.bubble;this.bubble=null,t&&(t.classList.add("pxm-fade"),Q(()=>t.remove(),200))}ledge(t){return this.world.ledge(this.ground,
t)}past(t){let e=this.ground;return t>0?e.x1+this.pack.feet.x*this.cell:e.x0-this.pack.feet.x*this.cell}async walk(t,e="walk"){let o=this.x,i=this.pack.moves[e]||this.pack.moves.walk;
Math.abs(t-o)<1||(this.dir=t>o?1:-1,this.loop(i.id),this.way=[o,t],await this.over(Math.abs(t-o)/(i.speed*this.cell*this.pack.fps(i.id))*1e3,s=>{this.x=G(...this.way,s)}),this.way=
null,this.loop(this.pack.states.idle[0]))}async leap(t,e){let o=this.ground,i=t>0?o.x1-this.half:o.x0+this.half,s=i+t*80*this.cell,r=this.world.bottom(s)-o.y+this.pack.H*this.cell;
this.dir=e?t:-t,this.loop(this.pack.states.leap[0]),await this.over(S(300+Math.sqrt(r)*28,500,1100),n=>{let c=e?n:1-n;this.x=G(i,s,c),this.lift=34*this.cell*Gt(Math.min(1,c*1.6))-r*
Math.max(0,c*1.25-.25)**2}),e||(this.lift=0)}async arrive(t,e){this.world.still?(this.x=t,this.dir=-e):this.ledge(e)?(this.x=this.past(e),await this.leap(e,!1)):(this.x=this.past(e),
this.side=e),await this.walk(t,"run"),this.side=0,this.dir=-e}async leave(t){if(this.leaving)return;this.leaving=!0,this.moves=[],this.hush();let e=this.ground;e&&!this.world.still&&
(t=this.side||t||this.world.nearer(e,this.x),!this.side&&this.ledge(t)?(await this.walk(t>0?e.x1-this.half:e.x0+this.half),this.ground&&await this.leap(t,!0)):(this.side=t,await this.
walk(this.past(t),"run"))),this.remove()}remove(){this.alive=!1,this.world.littles.delete(this),this.player.settle(!1),this.canvas.remove(),this.hush()}step(t){let e=this.moves;this.
moves=[];for(let l of e){let f=Math.min(1,(t-l.t0)/Math.max(1,l.ms));l.fn(Math.max(0,f)),f<1?this.moves.push(l):l.ok()}if(!this.alive)return;let o=this.pack,i=this.cell,s=this.ground,
r=this.canvas.style,n=s&&this.lift<0?this.world.behind(this.x,s.y-this.lift):0,c=o.turn==="flip"&&this.dir*o.faces<0;if(c!==this.flip&&(this.player.redraw=!0),this.flip=c,this.player.
step(t,{flip:c}),!s)return this.remove();r.visibility=this.world.mode()==="hidden"?"hidden":"",r.width=o.W*i+"px",r.transform=`translate(${ae(this.x-o.feet.x*i)}px,${ae(s.y-o.feet.
y*i-this.lift)}px)${c?` translateX(${2*o.feet.x*i}px) scaleX(-1)`:""}`,r.clipPath=mi({left:this.x-(c?o.W-o.feet.x:o.feet.x)*i,wide:o.W*i,side:this.side,edge:this.side>0?s.x1:s.x0,flip:c,
low:n&&(o.H-o.feet.y)*i+n});let h=this.bubble;if(h){let l=this.world.view(this.x,s.y-1),f=S(this.x-h.offsetWidth/2,l.x0+6,Math.max(l.x0+6,l.x1-h.offsetWidth-6)),k=Math.max(l.y0+6,s.
y-this.lift-(o.body.h+5)*i-h.offsetHeight);h.style.transform=`translate(${Math.round(f)}px,${Math.round(k)}px)`}}};var Va=a=>{if(a.busy!=="secret"&&a.busy!=="group")return null;let t=a.scene?.open?a.scene:a.part?.open?a.part:null;return t&&!t.crowd?.has(a)?t:null},Ck=a=>[...new Set(a.map(Va).filter(
Boolean))],e5=a=>{let t=a.some(Va);return a.map(e=>{let o=Va(e);return o&&e.under&&!e.held?1:e.held||(o?o.thief===e||o.star===e:e.first&&!t)?3:o||!t?2:1})},Rk=new WeakMap,Zo=(a,t)=>{
Rk.get(a)!==t&&(Rk.set(a,t),t.root.after(a));let e=t.tier??2;a.style.zIndex!=e&&(a.style.zIndex=e)},a5=(a,t)=>!a.gone&&!t.gone&&Math.abs(a.x-t.x)<(a.half+t.half)*1.2&&Math.abs(a.y-
t.y)<Math.max(a.high,t.high);function Ik(a){let t=e5(a),e=i=>i.held||Va(i),o=(i,s,r,n)=>i>r||i===r&&s>n;a.forEach((i,s)=>{let r=i.tier??2,n=t[s];r===n||a.some((h,l)=>{let f=h.tier??
2;return h!==i&&!e(i)&&!e(h)&&o(r,s,f,l)!==o(n,s,f,l)&&a5(i,h)})||(i.tier=n,i.root.classList.toggle("pxm-behind",n===1),i.root.classList.toggle("pxm-top",n===3))})}var Fr=a=>Math.max(
a.half,(a.pack.body.reach||0)*a.cell),o5=a=>a.world?.surface(a.key)?.y-a.y>a.high,zr=(a,t)=>{let e=t.filter(r=>Va(r)===a&&!r.gone&&!r.side&&r!==a.apart&&r.key===a.pet.key&&!o5(r)),
o=a.world.unit,i=1/0,s=-1/0;for(let r of e){let n=r===a.pet&&r.busy==="secret"?Math.max(r.half,r.pack.W/2*r.cell*.8):Fr(r)+2*o;i=Math.min(i,r.x-n),s=Math.max(s,r.x+n)}return[i,s]},
N0=(a,[t,e],[o,i])=>a.x+a.half<=t||a.x-a.half>=e?void 0:[t-a.half-4,e+a.half+4].filter(r=>r>=o&&r<=i).sort((r,n)=>Math.abs(r-a.x)-Math.abs(n-a.x))[0];function Tk({w:a,h:t,px:e}){let o=a,i=0,s=t,r=0;e.forEach((h,l)=>{if(!h)return;let f=l%a,k=Math.floor(l/a);o=Math.min(o,f),i=Math.max(i,f),s=Math.min(s,k),r=Math.max(r,k)});let n=i-
o+1,c=r-s+1;return{w:n,h:c,px:Array.from({length:n*c},(h,l)=>e[(s+Math.floor(l/n))*a+o+l%n])}}var Gk=(a,t)=>!!a.hands&&!a.hands.up&&["umbrella","pinwheel","marsh"].includes(t);function $s(a,t,e,o){
let{hands:i}=a;if(!i)return"";if(a===t)return e;let s=o&&t.thing.length>1?Object.values(o).join(",")+" ":"",r=t.id+" "+s+e;return i.items[r]||Qa(a,r,t.thing(e,o)),r}function Qa({hands:a},t,e,o=!1){
let i=e&&Tk(e);return a.items[t]=(s,r,n)=>{if(!i)return;let c=Math.round(r)-(i.w>>1),h=Math.round(n)-i.h+1,l=()=>i.px.forEach((f,k)=>f&&a.rect(s,c+k%i.w,h+Math.floor(k/i.w),1,1,f));
a.whole?a.whole(r,n,l):l()},a.items[t].pulls=o,t}var Xe=a=>{let[t,e]=a.pack.mouth||[a.pack.body.w*.4,a.pack.body.h*.5];return[a.x+a.dir*t*a.cell,a.y-e*a.cell]},Nk=[0,1,-1,2,-2,3,-3,
4,-4].map(a=>[a,"#01020"+(a+5)]),ch=new WeakMap,lh=new WeakMap,T0=a=>{let t=a.hands,e=a.states.give?.[0];if(!lh.has(a)&&e){let o=1/0;t.items.floor=(i,s,r)=>o=Math.round(r),a.draw(e,
a.total(e)-1,{item:"floor",had:!0,steady:!0,dir:a.turn==="dir"?1:a.faces}),lh.set(a,o)}return lh.get(a)??1/0},sa=a=>{let{pack:t}=a,e=t.hands;if(!e)return Xe(a);ch.has(t)||ch.set(t,
{});let o=ch.get(t),i=t.turn==="dir"?a.dir:t.faces;if(!(i in o)){e.items.nothing??=()=>{},e.items.dot??=(c,h,l)=>{let f=()=>Nk.forEach(([k,d])=>e.rect(c,Math.round(h+e.at[0]),Math.
round(l+e.at[1])+k,1,1,d));e.whole?e.whole(h,l,f):f()},e.items.dot.grip=e.at;let r=t.draw(t.moves.carry.id,0,{item:"dot",had:!0,steady:!0,cycles:1e6,dir:i}),n=Nk.map(([c,h])=>[c,r.
indexOf(h)]).find(([,c])=>c>=0);o[i]=n?[n[1]%t.W+.5-t.feet.x,t.feet.y-Math.floor(n[1]/t.W)-.5+n[0]]:null}let s=o[i];return s?[a.x+(a.mirrored?-1:1)*s[0]*a.cell,a.y-s[1]*a.cell]:Xe(
a)};function Dk(a,t){let{pack:e}=a,o=e.turn==="dir"?a.dir:e.faces,i=l=>e.draw(e.moves.carry.id,0,{item:l,had:!0,steady:!0,cycles:1e6,dir:o}),s=i(Qa(e,"nothing")),r=i(t),n=1/0,c=-1,
h=-1;return r.forEach((l,f)=>{if(l===s[f])return;let k=f%e.W;n=Math.min(n,k),c=Math.max(c,k),h=Math.floor(f/e.W)}),c<0?sa(a):[a.x+(a.mirrored?-1:1)*((n+c+1)/2-e.feet.x)*a.cell,a.y-
(e.feet.y-h-1)*a.cell]}var hh=new WeakMap;function Pk(a,t,e,o,i=!1){hh.has(a)||hh.set(a,new Map);let s=hh.get(a),r=a.turn==="dir"?o:a.faces,n=`${t} ${e} ${r} ${i}`;return s.has(n)||
s.set(n,i5(a,t,e,r,i)),s.get(n)}function i5(a,t,e,o,i){let s=Tk(a.thing(e)),r=i?a.draw(t,a.total(t)-1,{item:e,dir:o,had:!0,steady:!0}):a.draw(t,a.intro(t),{item:e,dir:o,lying:!0}),
{W:n,feet:c}=a,h=s.px.filter(Boolean).length,l=0,f=0;for(let k=c.y-s.h-3;k<=c.y-s.h+3;k++)for(let d=0;d<=n-s.w;d++){let u=0;for(let w=0;w<s.px.length;w++)s.px[w]&&r[(k+Math.floor(w/
s.w))*n+d+w%s.w]===s.px[w]&&u++;u<=l||(l=u,f=(d+s.w/2-c.x)*(a.turn==="dir"?1:o))}return l>h*.7&&f>a.body.w*.4?f:0}var fh=new WeakMap;function kh(a,t,e,o,i){fh.has(a)||fh.set(a,new Map);
let s=fh.get(a),r=a.turn==="dir"?i:a.faces,n=`${t} ${e} ${o} ${r}`;if(!s.has(n)){let c=d=>a.draw(t,e,{item:d,dir:r,lying:!0,had:!0,steady:!0,shadow:!1,cycles:1e6}),h=c(Qa(a,"nothin\
g there",null,!!a.hands.items[o]?.pulls)),l=1/0,f=-1,k=-1;c(o).forEach((d,u)=>{d!==h[u]&&(l=Math.min(l,u%a.W),f=Math.max(f,u%a.W),k=Math.floor(u/a.W))}),s.set(n,f<0?null:[(l+f+1)/2-
a.feet.x-.5,a.feet.y-k])}return s.get(n)}var s5={wakes:.7,nosy:.55,shy:.4,own:[]},is=a=>({...s5,...a.pack.onlooker}),ha=(a,t)=>a+Math.random()*(t-a),r5=a=>{let t=Math.random()*Object.values(a).reduce((e,o)=>e+o,0);return Object.
keys(a).find(e=>(t-=a[e])<0)??"look"},n5=8,dh=(a,t,e,o,[i,s],r=1)=>{for(let n=t;n>=i&&n<=s;n+=e*n5*r)if(o.every(([c,h])=>Math.abs(c-n)>h+a.half))return n},Yk=(a,[t,e],o,i=[],s=1)=>{
let r=(t+e)/2,n=f=>f.x+f.half>t&&f.x-f.half<e,c=[...i,...a.filter(f=>!n(f))].map(f=>[f.bound??f.x,f.half]),h=new Map,l=(f,k)=>Math.abs(k-f.x)+((k-r)*(f.x-r)<0?160*s:0);for(let f of a.
filter(n).sort((k,d)=>Math.abs(d.x-r)-Math.abs(k.x-r))){let k=[-1,1].map(d=>dh(f,d<0?t-f.half-4:e+f.half+4,d,c,o(f),s)).filter(d=>d!==void 0).sort((d,u)=>l(f,d)-l(f,u));if(!k.length)
return null;h.set(f,k[0]),c.push([k[0],f.half])}return h},os=class{constructor(t,e,{eyes:o=()=>e.eyes(),like:i}={}){Object.assign(this,{pet:t,scene:e,eyes:o,like:i,mode:"",next:0,pressed:0}),
this.temper=is(t),this.came=this.backed=!1}look(t=this.eyes){let{pet:e,scene:o}=this;e.looks=t&&(()=>o.open?{x:t(),y:o.pet.y-o.pet.high*.5}:null)}face(){let t=this.pet,e=this.eyes()-
t.x;Math.abs(e)>t.half*.6&&(t.dir=Math.sign(e))}stand(t="quiet"){let e=this.pet;e.loop(t==="idle"?e.idle():e.pick(t))}async notice(t=!1){let e=this.pet,{wakes:o,nosy:i}=this.temper;
await e.wait(1e3*(t?ha(.05,.2+o*.45):ha(.25,.5+o*1.3))),this.look(),await e.wait(ha(180,420)),(t||Math.random()<.35+i*.6)&&this.face(),this.set("look",ha(1.2,3)*(.6+i))}set(t,e){this.
mode=t,this.next=Y()+e*1e3}perk(){this.mode!=="own"&&this.set("perk",ha(.1,.3+this.temper.wakes*.5))}async walk(t){let e=this.pet;this.look(null),await e.walk(t,"calm"),this.look(),
this.stand(),await e.wait(ha(60,260)),this.face()}get closer(){let{pet:t,scene:e}=this,o=t.world,i=zr(e,o.pets),[s,r]=e.kept?[Math.min(i[0],e.kept[0]),Math.max(i[1],e.kept[1])]:i,n=t.
x<(s+r)/2?-1:1,c=t.half+ha(4,16)*o.unit,h=o.pets.filter(f=>f!==t&&!f.gone&&f.key===t.key&&f.busy!=="secret").map(f=>[f.bound,f.half]),l=dh(t,n<0?s-c:r+c,n,h,t.range(),o.unit);return Number.
isFinite(l)&&Math.abs(t.x-l)>t.half&&(t.x-l)*n>0?l:void 0}get out(){let{pet:t,scene:e}=this,o=t.world.together.inMiddle(t);if(o===void 0||Math.abs(o-t.x)<t.half*1.5)return o;let i=N0(
t,zr(e,t.world.pets),t.range());return i!==void 0&&Math.abs(i-t.x)<t.half*.7?void 0:o}get further(){let t=this.pet,e=t.world.unit,o=t.x<this.eyes()?-1:1,i=t.world.pets.filter(r=>r!==
t&&!r.gone&&r.key===t.key).map(r=>[r.bound,r.half]),s=t.x+o*ha(16,40)*e;return dh(t,s,o,i,t.range(),e)===s?s:void 0}get mate(){let t=this.pet;return t.world.pets.filter(o=>o!==t&&o.
looks&&!o.gone&&o.key===t.key&&Math.abs(o.x-t.x)<260*t.world.unit).sort((o,i)=>Math.abs(o.x-t.x)-Math.abs(i.x-t.x))[0]}async live(){let{pet:t,scene:e,temper:o}=this,{nosy:i,shy:s,wakes:r}=o,
n=t.world,c=Y(),h=this.out;if(h===void 0)this.pressed=0;else if(!this.pressed)this.pressed=c+ha(250,500+r*500);else if(c>this.pressed+n.together.patience(t,h)){this.pressed=0,await this.
walk(h),this.set("look",ha(1.5,4));return}if(e.passes&&c>(this.brushed||0)&&n.pets.some(w=>w!==t&&Va(w)===e&&Math.abs(w.x-t.x)<(w.half+t.half)*1.3)){this.brushed=c+ha(2500,6e3),this.
look(),Math.random()<.25+s&&(await t.glance("ouch"),this.stand(),this.set("look",ha(1,3)));return}if(c<this.next)return;if(this.like==="dance"&&i>.4&&this.mode!=="dance"){this.stand(
"party"),this.set("dance",ha(3,7));return}let l=this.mate,f=o.own.filter(w=>t.pack.anims[w]),k=n.pets.some(w=>w!==t&&w.hushed),d=this.mode==="perk",u=d?"look":r5({look:this.mode===
"look"?.1:.4+i,away:this.mode==="away"?0:.9-i*.6,own:f.length&&!k&&!n.calm()?1.3*(1-i):0,mate:l&&this.mode==="look"?.35:0,closer:this.came||e.passes||this.like==="scared"?0:i>.4?i*
1.4:0,back:this.backed||this.like!=="scared"?0:s*1.6});if(u==="closer"||u==="back"){let w=this[u==="closer"?"closer":"further"];this.came||=u==="closer",this.backed||=u==="back",w!==
void 0&&await this.walk(w),this.set("look",ha(2,5)*(.6+i))}else u==="own"?(this.look(null),this.set("own",30),t.hushed=!0,await t.play(st(f)),t.hushed=!1,this.stand("idle"),this.set(
"away",ha(.4,1.5))):u==="away"?(this.look(null),this.stand("idle"),this.set("away",ha(1.6,4.5)*(1.3-i*.6))):u==="mate"?(this.look(()=>l.x),this.set("mate",ha(.8,1.7))):(this.look(),
(!d||Math.random()<.5)&&this.face(),this.mode!=="look"&&this.mode!=="mate"&&!d&&this.stand(),this.set("look",ha(2,5)*(.6+i)))}async over(){let t=this.pet;await t.wait(ha(100,500+this.
temper.wakes*900)),t.looks=null}get minds(){return this.mode!=="own"&&this.mode!=="away"&&Math.random()<.4+this.temper.nosy*.55}},Hk=a=>Math.random()>S(is(a).shy*1.3,.1,.95);var Jo=(a,t)=>a+Math.random()*(t-a),go=(a,t)=>!!a.pack.states[t],G0=a=>a.pack.moves.chase||a.pack.moves.flee||a.pack.moves.run||a.pack.moves.walk,Uk=a=>a.pack.moves.flee||a.pack.moves.
run||a.pack.moves.walk,Ur=(a,t)=>a.pack.total(t)/a.pack.fps(t),Po=(a,t,e=.95)=>(a.half+t.half)*e,Oe=(a,t)=>{a.dir=t.x<a.x?-1:1},Ba=(a,t,e=8e3)=>{let o=Y();return a.every(()=>t()||Y()-
o>e)},Y0=a=>a.act(go(a,"shout")?"shout":"hello",{rate:1.3}),uh=(a,t,e,o=()=>!1,i=.95)=>(a.loop(e.id,{rate:e.rate}),a.each(s=>{let r=t.x-a.x,n=Po(a,t,i);return o()||Math.abs(r)<=n+1?
!0:(a.dir=Math.sign(r),a.x=S(a.x+a.dir*Math.min(Math.abs(r)-n,e.speed*a.cell*Math.min(s,4)),...a.range()),a.x===a.range()[a.dir>0?1:0])})),Kr=async(a,t,e=1)=>{await a.fall(t*240*e,
-520*e)},He=(a,t,e)=>{let o=a.invite(!1),i=o.map(n=>n.pet),s=a.world.pets.filter(n=>n!==a.pet&&!i.includes(n)&&!n.gone&&n.key===a.pet.key&&n.part!==a),r=Yk(i,[t,e],n=>n.range(),s,a.
u)||c5(a,o,t,e);a.kept=[t,e];for(let n of o){let c=n.onlooker=new os(n.pet,a),h=r.get(n.pet);a.crowd.add(n.pet),n.do(async l=>{await c.notice(h!==void 0),h!==void 0&&(await l.walk(
h),c.stand(),c.face())}),n.rest=()=>c.live()}return o},c5=(a,t,e,o)=>{let[i,s]=[a.ground.x0,a.ground.x1],r={"-1":e,1:o},n=e-i>60*a.u,c=s-o>60*a.u,h=new Map,l=t.reduce((k,d)=>k+d.pet.
half*2.1,0),f=t.length?S(((n?e-i:0)+(c?s-o:0)-l)/t.length,0,16*a.u):0;for(let{pet:k}of[...t].sort((d,u)=>Math.abs(d.pet.x-(e+o)/2)-Math.abs(u.pet.x-(e+o)/2))){let d=k.x<(e+o)/2?-1:
1,u=d<0?n?-1:c?1:-1:c?1:n?-1:1,w=S(r[u]+u*(k.half+f),...k.range());r[u]=w+u*k.half*1.05,h.set(k,w)}return h},$k={unmoved:async(a,t,e)=>{let o=e.pet;e.do(async i=>{Oe(i,t),i.loop(i.
pick("unmoved")),await i.wait(2e4)},100),await a._(uh(t,o,G0(t))),await a._(Y0(t)),await a.wait(700),await a._(t.walk(t.x+(Math.sign(t.x-o.x)||1)*26*a.u)),Oe(t,o),await a._(t.act(go(
t,"snubbed")?"snubbed":"failed"))},hide:async(a,t,e)=>{let o=e.pet,i=Math.sign(o.x-t.x)||1,s=o.pick("hide"),r=!1,n=e.do(async k=>{r=!0,await k.play(s),await k.act("tickle")},14e3);
await Ba(t,()=>r,1500),await a.wait(500);let c=G0(t),[h,l]=t.range(),f=i>0?l:h;await a._(t.stride(S(o.x+i*Po(t,o,1.6),Math.min(h,f),Math.max(l,f)),c)),t.loop(t.pick("thinking")),await a.
wait(1100),t.dir=-i,await a.wait(900),await a._(n),await a._(t.act("scared",{rate:1.4}))},stomp:async(a,t,e)=>{let o=e.pet;await Lk(a,t,e,1);let i=o.pick("stomp"),s=!1;e.do(async r=>{
Oe(r,t),r.loop(i),await r.wait(Ur(r,i)*400),s=!0,r.pack.quakes?.[i]||r.world.quake(r,Math.max(.5,r.pack.heavy||0)),await r.wait(Ur(r,i)*600),await r.act("tickle")},100),t.loop(t.pick(
"scared")),await a._(Ba(t,()=>s,2500)),await a._(Kr(t,Math.sign(t.x-o.x)||1)),await a._(t.act("failed"))},run:async(a,t,e)=>{await Lk(a,t,e,2+Math.round(Math.random())),e.here&&(Oe(
t,e.pet),e.do(o=>o.act("scared",{rate:1.3})),await a._(t.act("kick",{rate:1.4})),await a._(t.act("done")))}};async function Lk(a,t,e,o){let i=e.pet,s=a.u,r=!0,n=Math.sign(i.x-t.x)||
1;e.do(async l=>{let[f,k]=l.range();(n>0?k-l.x<60*s:l.x-f<60*s)&&(n=-n,l.loop(l.pick("scared")),await l.wait(350),await l.jump(l.ground,l.x+n*Po(l,t,2.4),{high:t.high+14*s}));for(let d=0;d<
o;d++){let[u,w]=l.range(),p=(n>0?w:u)-n*Jo(0,40)*s;if(await l.stride(S(p,u,w),Uk(l)),d===o-1)break;Oe(l,t),l.loop(l.pick("scared")),await Ba(l,()=>Math.abs(t.x-l.x)<Po(l,t,1.5),2500),
n=-n,await l.jump(l.ground,l.x+n*Po(l,t,2.6),{high:t.high+14*s})}Oe(l,t),l.loop(l.pick("scared"))},16e3).then(()=>r=!1);let h=G0(t);for(a.shotWhile(()=>r&&t.player.id===h.id&&!i.air&&
Math.abs(i.x-t.x)<Po(t,i,2),[t,i]);r&&e.here&&(await a._(uh(t,i,h,()=>!r||i.air,1.15)),!!r);)t.loop(t.idle()),await a._(Ba(t,()=>!r||!i.air&&Math.abs(i.x-t.x)>Po(t,i,1.3),1500));e.
here&&await a._(uh(t,i,h))}var D0=a=>{let t=["unmoved","hide","stomp"].filter(e=>go(a,e));return t.length&&(t[0]==="unmoved"||Math.random()<.6)?st(t):"run"},Kk={chase:{lead:a=>!!a.
pack.pranks?.chase,play:async(a,t)=>{let e=a.pet,[o]=a.invite(!0,t);o&&(a.passes=!0,t.key!==e.key&&await a._(o.do(i=>i.jump(e.ground,i.x))),Oe(e,t),o.do(async i=>{i.loop(i.idle()),
await i.wait(700),Oe(i,e)}),await a._(Y0(e)),await a._($k[D0(t)](a,e,o)),a.world.count(e,"chased"))}},wake:{lead:a=>!!a.pack.pranks?.wake,sleepers:!0,play:async(a,t)=>{let e=a.pet;
if(!t.asleep){if(await a._(Ba(e,()=>!t.air,3e3)),t.key!==e.key){let u=!1;if(t.go(async()=>{await t.jump(e.ground,t.x),u=!0},"group"),await a._(Ba(e,()=>u,4e3)),!u)return}t.sleep(),
await a.wait(2200)}let o=Math.sign(e.x-t.x)||1,[i,s]=e.range(),r=t.x+o*Po(e,t)>s?-1:t.x+o*Po(e,t)<i?1:o,n=t.x+r*Po(e,t,1.05),c=t.x+r*(t.half+e.half*2+50*a.u);if(He(a,Math.min(t.x-r*
t.half,c),Math.max(t.x-r*t.half,c)),await a._(e.walk(n+r*45*a.u)),await a._(e.walk(n,"sneak")),Oe(e,t),e.loop(e.idle()),await a.wait(900),!t.asleep)return;let h=e.pick(go(e,"shout")?
"shout":"hello"),l=a.play(h);await a.wait(Ur(e,h)*350);let[f]=t.asleep?a.invite(!0,t):[];if(!f)return;let k=D0(t),d=f.do(async u=>{if(k==="unmoved")return Oe(u,e),u.act("unmoved");
if(a.wait(170).then(()=>a.shot([e,u])),await u.fall(-r*40,-560),await u.wait(300),a.endShot(),await u.act("waking",{rate:1.3}),Oe(u,e),k!=="stomp")return u.act("scared",{rate:1.3})},
12e3);await a._(l),k!=="unmoved"&&e.loop(e.pick("tickle")),await a._(d),k==="unmoved"?await a._(e.act(go(e,"snubbed")?"snubbed":"failed")):k==="stomp"?await a._($k.stomp(a,e,f)):await a.
_(e.stride(e.x+r*60*a.u,Uk(e))),a.world.count(e,"honked")}},fish:{lead:a=>!!a.pack.pranks?.fish,with:a=>!!a.pack.fishes,play:async(a,t)=>{let e=a.pet,o=a.u,i=t.pack.fishes,[s]=a.invite(
!0,t),[r,n]=t.range();if(!s)return;let c=t.pack.turn!=="dir",h=c&&t.x>(r+n)/2?-1:1,l=Math.sign(i.at)*(c?h:1),f=Math.abs(i.at)*o,k=f+e.half*2+70*o,d=S(l>0?Math.min(t.x,n-k):Math.max(
t.x,r+k),r,n);He(a,Math.min(d-l*t.half,d+l*k),Math.max(d-l*t.half,d+l*k));let u=!1,w=!1,p=s.do(async j=>{j.key!==e.key&&await j.jump(e.ground,d),await j.walk(d),j.dir=h;for(let F of i.
first)await j.play(F,{on:!!j.pack.chains?.[F]});u=!0,j.loop(j.pick("catch")),await Ba(j,()=>w,9e3),w?await j.act("robbed"):await j.act("done")},3e4),m=S(d+l*(f+66*o),...e.range());
await a._(e.walk(m)),e.dir=l,e.loop(e.idle());let y=Y();for(;!u&&s.here&&Y()-y<24e3&&(await a.wait(1300),!u);)e.dir=Math.random()<.5?l:-l;if(!u)return;await a.wait(500);let b=d+l*(f+
e.reach*.8);e.dir=-l;let g=e.pack.moves.sneak||e.pack.moves.walk,M=a.music("tiptoe",{loop:!0,loud:.6}),x=a.mute([e]);await a._(e.stride(b+l*14*o,g)),await a._(e.stride(b,G0(e))),e.
dir=-l;let v=go(e,"snatch"),W=v?i.item:"fish",A=v?e.pick("snatch"):e.pick("take"),O=a.play(A,{item:W});await a.wait(Ur(e,A)*1e3*(e.pack.grabs??.45)),w=!0,a.shot([e,t]),M.stop(!0),x(),
await a._(O);let R=a.music("chase",{loop:!0,loud:.65});e.item=W,await a._(e.stride(e.room(S(e.x+l*80*o,...e.range())),{...e.pack.moves.carry,rate:2})),e.item=null,a.endShot(),e.dir=
-l,R.stop(),await a._(v?e.act("gobble",{item:W}):e.act("full")),a.world.count(e,"fishes"),i.item!=="fish"?(s.do(j=>(Oe(j,e),j.act("tickle"))),await a._(e.act(v?"burn":"failed"))):await a.
_(e.act("done")),await a._(p)}},ice:{lead:a=>!!Fk(a),several:!0,play:async(a,t)=>{let e=a.pet,o=Fk(e),[i,s]=e.range(),r=e.x-i<s-e.x,n=r?i:s,c=Math.min(s-i,320*a.u),h=r?1:-1,l=n+h*c,
f=t.map(y=>y.pet),k=Qi(f,n,h,c*.6),d=Qi([e,...f],l,-h,c*.85);for(let y of t)y.pet.clumsy=!1;let u=t.map(y=>y.do(async b=>{b.key!==e.key&&await b.jump(e.ground,n),await b.walk(S(k.get(
b),...b.range()),"run"),b.dir=h,b.loop(b.idle())}));await a._(e.walk(n,"run")),await a.all(u),await a.wait(300),a.shotWhile(()=>e.player.id===o.id,[e]);let w=y=>{let[b,g]=y.player.
shown||[];return["slip","faint","failed"].includes(b)&&g>y.pack.total(b)*.2&&g<y.pack.total(b)*.7},p=!1;a.tick(()=>{let y=f.filter(w);return y.length?a.best([...y,e]):p&&a.endShot(),
p=y.length>0,!0}),await a._(e.stride(l,o)),Oe(e,t[0].pet),e.loop(e.pick("party"));let m=Math.floor(a.luck("falls")*t.length);await a.all(t.map(async(y,b)=>{await a.wait(300+b*900),
y.pet.clumsy=b===m||a.luck("clumsy",y)<.5,await y.do(async g=>{await g.stride(S(d.get(g),...g.range()),g.pack.moves.run||g.pack.moves.walk),g.clumsy=!1,Oe(g,e),g.loop(g.idle())},14e3)})),
await a._(e.act("tickle"))}},lullaby:{lead:a=>!!a.pack.pranks?.lullaby,several:!0,play:async(a,t)=>{let e=a.pet;await a.gather(t),e.loop("song");let o=a.music("musicbox",{loop:!0,loud:.65}),
i=t.map(f=>f.pet),s=a.mute([e,...i]);o.slow(.45,1500+t.length*1100+2600);let r=t.map((f,k)=>f.do(async d=>{Oe(d,e),d.loop(d.idle()),await d.wait(Jo(1800,2600)+k*1100),d.loop(d.pick(
"asleep"))}));await a.all(r),a.shot([e]),await a.wait(2600),a.endShot(),o.stop();let n=0,c=!0;a.every(700,()=>{if(n++,!!c)for(let[f,k]of i.entries())n%2===f%2&&a.sound("snooze",{by:k,
x:k.x,loud:.55,pitch:2**(((k.pack.sounds?.tone??57)-57)/24)})}),await a._(e.act("done")),e.loop(e.idle()),await a.wait(1300),s();let h=e.pick(go(e,"shout")?"shout":"hello"),l=a.play(
h);await a.wait(Ur(e,h)*400),c=!1,await a.all(t.map(f=>f.do(async k=>{await k.fall(0,-Jo(380,520)),await k.act("waking",{rate:1.3}),await k.act("party",{rate:1.1})}))),await a._(l),
a.world.count(e,"sung")}},tower:{lead:a=>!!a.pack.pranks?.tower,several:!0,play:async(a,t)=>{let e=b=>t.find(g=>g.pet===b),o=b=>(b.pack.heavy||0)*1e4+b.pack.body.w*b.pack.body.h,i=[
a.pet,...t.map(b=>b.pet)].sort((b,g)=>o(g)-o(b)),s=(b,g,M)=>b===a.pet?a._(g(b)):e(b).do(g,M),[r]=i,[n,c]=a.pet.range(),h=Math.min(150*a.u,(c-n)/2);await a.walk(S(a.pet.x,n+h,c-h),"\
run"),await a.gather(t),r!==a.pet&&await a._(s(r,b=>b.walk(S(b.x,n+h,c-h)))),Oe(r,i[1]);let l=r.x,f=[0];for(let b of i)f.push(f.at(-1)+(b.pack.body.h-(b.pack.body.over||0))*b.cell*
.86);let k=r.y,d=0,u=Y(),w=!1,p=b=>Math.sin((Y()-u)/230)*d*b*b*2.2*a.u,m=[];for(let b=1;b<i.length;b++){let g=i[b];if(k-f[b+1]<10||g!==a.pet&&!e(g).here)break;let M=!1,x=async W=>{
let A=W.x,O=W.y;Oe(W,r),W.air=!0,W.on="",W.loop(W.pick("leap")),await W.over(620,j=>{W.x=G(A,l+p(b),j),W.y=G(O,k-f[b],j)-40*a.u*Gt(j)}),W.dir=r.dir,W.loop(b===i.length-1?W.pick("pa\
rty"):W.idle()),M=!0,await W.every(()=>(W.x=l+p(b),w)),await W.wait((i.length-b)*40);let R=(b%2?1:-1)*r.dir;await W.fall(R*(90+70*b),-160-60*b)};m.push(s(g,x,2e4));let v=Y();for(;!M&&
Y()-v<1500;)await a.wait(60);await a.wait(260)}let y=i[m.length];a.shot(i.slice(0,m.length+1)),a.burst(l,k-f[m.length+1],["#ffd45e","#ff5f6d","#6cc4ec"],18,70,a.u*2),go(y,"shout")&&
y.loop(y.pick("shout")),await a.wait(1500),r!==a.pet?e(r).do(async b=>b.loop(b.pick("scared"))):r.loop(r.pick("scared")),u=Y(),a.carry(1700,b=>d=it(b)),await a.wait(1750),w=!0,a.endShot(),
await a.all(m);for(let b of i)a.world.count(b,"tower");await a.wait(400),await a.all(i.map(b=>s(b,async g=>{g!==r&&await g.walk(g.room()),await g.act("tickle",{rate:1.2})},9e3)))}},
campfire:{lead:a=>!!a.pack.pranks?.campfire&&!!a.pack.anims.campfire&&!a.world?.spots?.of(a).on,several:!0,play:async(a,t)=>{let e=a.pet,{x1:o}=a.ground;await a.walk(Math.min(e.x,o-
e.half-56*a.u),"run"),await a.gather(t,52*a.u),e.dir=1,a.shade(.4);let i=a.glow(e.x+13*a.u,a.ground.y,.8);t.forEach((r,n)=>r.do(async c=>{Oe(c,e),c.loop(c.pick("quiet")),await c.wait(
5200+n*1500),c.loop(c.pick("asleep"))})),a.little({x:a.inside(e.x+42*a.u),watch:()=>e.x}).rise(),a.wait(2500).then(()=>a.shot([e])),await a.play("marshmallow"),e.loop("campfire"),await a.
wait(6500),a.endShot(),a.shade(0),i(),await a.wait(900),await a.all(t.map(r=>r.do(n=>n.act("waking",{rate:1.2}))));for(let r of[e,...t.map(n=>n.pet)])a.world.count(r,"campfire")}}};
function Fk(a){return Object.values(a.pack.moves).find(t=>t.ice)}var zk=24e3,P0=class{constructor(t){this.world=t,this.list=new Set}lay(t){if(this.world.still||t.roof||!t.on)return;
let e=t.ground,o=[...this.list].find(s=>s.by===t&&s.key===e.key&&!s.shut),i=t.x-e.x0;o||(o={by:t,key:e.key,a:i,b:i,seen:new Map,el:ee("div","pxm-extra pxm-ice",this.world.layer)},this.
list.add(o)),o.a=S(Math.min(o.a,i-t.half*.7),0,e.x1-e.x0),o.b=S(Math.max(o.b,i+t.half*.7),0,e.x1-e.x0),o.t=Y()}at(t,e){return[...this.list].some(o=>o.key===t.key&&e>t.x0+o.a&&e<t.x0+
o.b)}spray(t,e,o=0){let i=this.world.unit;for(let s=0;s<e;s++){let r=ee("div","pxm-extra",this.world.layer),n=t.x+Jo(-.5,.5)*t.half,c=(o*Jo(6,26)+Jo(-10,10))*i;r.style.cssText=`wid\
th:${i}px;height:${i}px;background:${st(["#f4fbff","#bfe4f8","#8fc3e6"])}`,r.animate([{transform:`translate(${n}px,${t.y-i}px)`},{transform:`translate(${n+c*.6}px,${t.y-Jo(5,14)*i}\
px)`,easing:"ease-in"},{transform:`translate(${n+c}px,${t.y}px)`,opacity:0}],{duration:Jo(320,600),easing:"ease-out"}).onfinish=()=>r.remove()}}under(t){if(t.roof||t.item||!t.on||t.
side||t.asleep)return!1;for(let e of this.list){let o=t.x-t.ground.x0;if(e.by===t||e.key!==t.key||t.clumsy===!1||o<e.a+6||o>e.b-6)continue;e.seen.has(t)||e.seen.set(t,t.clumsy||Math.
random()<.45?o+t.dir*Jo(8,Math.min(140*this.world.unit,(e.b-e.a)*.5)):null);let i=e.seen.get(t);if(!(i===null||(i-o)*t.dir>0))return e.seen.set(t,null),!0}return!1}async slip(t){let e=go(
t,"slip"),o=t.x,i=40*this.world.unit*t.dir;t.over(1e3,s=>{t.x=S(o+i*it(s),...t.range())}),await t.act(e?"slip":go(t,"faint")?"faint":"failed",{rate:1.1}),!e&&go(t,"faint")&&await t.
act("revive",{rate:1.3}),this.world.count(t,"slipped")}step(t){let e=this.world.unit;for(let o of this.list){let i=this.world.surface(o.key),s=t-o.t;if(s>400&&(o.shut=!0),!i||s>zk){
o.el.remove(),this.list.delete(o);continue}let r=o.el.style;r.width=Math.max(0,o.b-o.a)+"px",r.height=2*e+"px",r.transform=`translate(${Math.round(i.x0+o.a)}px,${Math.round(i.y-e)}\
px)`,r.opacity=String(S((zk-s)/3e3,0,1))}}};var l5=2600,H0=class{constructor(t){this.world=t,this.set=new Set,this.meals=new Set,this.coins=new Set,this.taken=new Set,this.mail=null,this.kept=new Set}get all(){return[...this.
set,...this.coins,...this.kept,...this.meals,this.mail].filter(Boolean)}get size(){return this.set.size}room(t,e){let o=14*this.world.unit;return S(t,e.x0+o,Math.max(e.x0+o,e.x1-o))}drop(t,e,{
x:o=t.x+t.dir*t.lays,falls:i=!1,meal:s=!1,flip:r=!!t.flip,on:n=t.key,alt:c=i&&!this.world.still?130:0}={}){let h=this.world,l=t.player?.dress,f=e.pic||t.pack.thing(e.id,l),{mail:k,
keeper:d}=e;k?this.lift(this.mail):!s&&!d&&this.trim(Math.max(1,h.settings.things)-1);let u=ee(s?"div":"button","pxm-thing",h.layer),w=ee("canvas","pxm-art",u),p={el:u,c:w,pet:t,thing:e,
dress:l,x:o,surface:n,live:!0,born:Y(),alt:c,v:0,w:f.w,h:f.h};return this.turn(p,r),p.even=f.px.every((m,y)=>(m||null)===(f.px[y-2*(y%f.w)+f.w-1]||null)),Me(w,f.w,f.h,f.px),s?this.
meals.add(p):(u.ariaLabel=e.name,u.onclick=()=>{h.touched=Y(),d?d.open(p):k?h.post.open(p):this.press(p)},u.oncontextmenu=m=>{m.preventDefault(),d?d.toss(p):k?h.post.toss(p):this.lift(
p,!0)},d?this.kept.add(p):k?(this.mail=p,h.post.opens=null):this.set.add(p)),s||Zo(u,t),this.place(p),p}coin(t,e,{on:o=t.key,alt:i=0}={}){let s=this.world,r=ee("button","pxm-thing \
pxm-coin",s.layer),n={el:r,c:ee("canvas","pxm-art",r),pet:t,x:e,surface:o,live:!0,born:Y(),alt:i,v:0,w:aa.w,h:aa.h+1};return Me(n.c,aa.w,aa.h,aa.px),r.ariaLabel=s.t("coin"),r.onclick=
()=>{s.touched=Y(),this.pick(n,!0)},this.coins.add(n),this.place(n),n}pick(t,e){t.live&&(this.world.sounds.effect("coin",{x:t.x,asked:e}),t.live=!1,this.coins.delete(t),t.el.classList.
add("pxm-picked"),Q(()=>t.el.remove(),700))}press(t){let e=this.world,o=e.pets.filter(s=>s!==t.pet&&s.key===t.surface&&!s.held&&!s.air&&!s.silent&&s.busy!=="secret"),i=t.pet.silent||
t.pet.held||t.pet.key!==t.surface;if(t.by){let s=t.by;e.together.put(t),s.go(()=>s.act("scared"))}else(o.length&&Math.random()<(i?.85:.35)?st(o):t.pet).use(t)}kick(t,e,o){t.alt=Math.
max(1,t.alt),t.v=-o,t.vx=e}take(t){t.live&&(this.taken.add(t.el),this.meals.delete(t),this.lift(t,!1,!0))}lift(t,e,o){t?.live&&(t.live=!1,this.set.delete(t),this.coins.delete(t),this.
kept.delete(t),this.meals.delete(t)&&t.pet.giveBack(t.thing),this.mail===t&&(this.mail=null),e&&!this.world.still?(t.el.classList.add("pxm-fade"),Q(()=>t.el.remove(),300)):o||t.el.
remove())}trim(t){t||this.lift(this.mail,!0);for(let e of[...this.set].slice(0,Math.max(0,this.set.size-t)))this.lift(e,!0)}old(t){for(let e of[...this.set])Y()-e.born>t&&this.lift(
e,!0)}turn(t,e){t.flip=e,t.c.style.transformOrigin="50% 50%",t.c.style.transform=e?"scaleX(-1)":""}place(t){let e=this.world,o=e.surface(t.surface),i=e.unit;if(t.by){let s=t.by;Zo(
t.el,s),t.el.style.visibility=s.silent?"hidden":"",t.c.style.width=t.w*i+"px",t.el.style.opacity=t.drawn?0:"",t.drawn&&t.flip!==s.flip&&this.turn(t,s.flip);let[r,n]=t.drawn?sa(s):Xe(
s);t.el.style.transform=`translate(${ae(r+(s.lag||0)-t.w*i/2)}px,${ae(n-i)}px)`;return}if(o&&(e.settings.places.includes(o.place)||o.place!==t.place))t.lost=0,t.on=o,t.place=e.settings.
places.includes(o.place)?o.place:"";else if(t.lost||=e.last,e.last-t.lost>300&&(o||!t.on?.el?.getClientRects().length))return this.loose(t);t.el.style.visibility=o?"":"hidden",t.el.
style.opacity="",o&&(t.x=this.room(t.x,o),(t===this.mail||this.kept.has(t))&&!t.by?t.el.style.zIndex=3:t.el.style.zIndex&&!e.pets.some(s=>!s.gone&&s.key===t.surface&&Math.abs(s.x-t.
x)<s.half+t.w*i/2)&&(t.el.style.zIndex=""),t.c.style.width=t.w*i+"px",t.el.style.transform=`translate(${ae(t.x-t.w*i/2)}px,${ae(o.y-(t.h-1)*i-t.alt)}px)`)}loose(t){let e=this.world,
o=t.on,i=e.surfaces().filter(c=>!c.hang&&c.key!==t.surface&&e.settings.places.includes(c.place)),s=o&&i.filter(c=>c.place===o.place),r=s?.length===1&&!s[0].high&&!s[0].apart&&s[0],
n=r||o&&i.filter(c=>c.y>=o.y-2&&t.x>c.x0&&t.x<c.x1).sort((c,h)=>c.y-h.y)[0];if(!n)return this.lift(t,!0);r?t.x=Hr(t.x,o,n,t.w*e.unit/2):e.still||(t.alt+=n.y-o.y,t.v=0),t.surface=n.
key,t.lost=0,this.place(t)}step(t){for(let e of this.taken)e.remove();this.taken.clear();for(let e of this.coins)Y()-e.born>9e3&&this.pick(e);for(let e of this.all){if(e.by&&(e.by.
dead||e.by.run!==e.held)&&(e.held===void 0&&!e.by.dead?e.held=e.by.run:this.world.together.put(e)),e.by||(e.held=void 0),e.vx){let o=this.world.surface(e.surface);e.x+=e.vx*t,o&&this.
room(e.x,o)!==e.x&&(e.vx*=-.5),e.alt||(e.vx=0)}if(e.alt>0&&(e.v+=l5*t,e.alt-=e.v*t,e.alt<=0)){let o=e.v>300;e.v>160&&this.world.sounds.effect(this.coins.has(e)?"clink":"knock",{x:e.
x,loud:Math.min(1,e.v/900)}),e.alt=o?1:0,e.v=o?-e.v*.3:0}this.place(e)}}clear(){for(let t of this.taken)t.remove();this.trim(0);for(let t of[...this.meals])this.lift(t);this.lift(this.
mail);for(let t of[...this.coins,...this.kept])this.lift(t)}},Mo=9,wh=Array.from({length:Mo*Mo},(a,t)=>{let e=t%Mo,o=Math.floor(t/Mo),i=Math.hypot(e-4,o-4);return i>4.4?null:i>3.5?
"#1d1420":e<3&&o<4?"#ffffff":(e+o)%6<3?"#ff5f6d":"#ffe08a"});var $0=class{constructor(t,e){let o=e.shelf(),[i,s]=e.range(o);Object.assign(this,{world:t,x:S(e.x+(e.x>(i+s)/2?-1:1)*90,i,s),y:o.y-160,vx:(Math.random()-.5)*200,vy:0,surface:o.key,
until:Y()+9e4,kicked:0,turn:0}),this.el=ee("button","pxm-ball",t.layer),this.el.ariaLabel=t.t("ball"),this.c=ee("canvas","pxm-art",this.el),Me(this.c,Mo,Mo,wh),this.grab()}get r(){
return Mo/2*this.world.unit}grab(){let t=this.el,e=this.world.layer,o=null;t.onpointerdown=i=>{t.setPointerCapture(i.pointerId),o=[[i.clientX,i.clientY,Y()]],this.held=!0},t.onpointermove=
i=>{if(!o)return;let s=e.getBoundingClientRect(),r=Y();this.x=i.clientX-s.left,this.y=i.clientY-s.top+this.r,o=[...o.filter(n=>r-n[2]<90),[i.clientX,i.clientY,r]]},t.onpointerup=t.
onpointercancel=()=>{if(!o)return;let[i,s]=[o[0],o[o.length-1]],r=Math.max(.016,(s[2]-i[2])/1e3);this.held=!1,this.vx=S((s[0]-i[0])/r,-1300,1300)||(Math.random()-.5)*500,this.vy=S(
(s[1]-i[1])/r,-1300,900)||-420,this.until=Y()+9e4,o=null}}step(t,e){let o=this.world,i=o.surface(this.surface)||o.surface("floor"),s=this.r;if(!this.held){if(this.vy+=1500*t,this.x+=
this.vx*t,this.y+=this.vy*t,this.turn+=this.vx*t/s,this.y>i.y&&(this.y=i.y,this.vy>90&&o.sounds.effect("boing",{x:this.x,loud:Math.min(1,this.vy/900),pitch:1.3}),this.vy=Math.abs(this.
vy)>90?-this.vy*.62:0,this.vx*=.86),(this.x<i.x0+s||this.x>i.x1-s)&&(this.x=S(this.x,i.x0+s,Math.max(i.x0+s,i.x1-s)),this.vx*=-.7,Math.abs(this.vx)>60&&o.sounds.effect("knock",{x:this.
x,loud:.5})),e>this.until){o.ball();return}this.chase(i,e)}this.c.style.width=Mo*o.unit+"px",this.el.style.transform=`translate(${ae(this.x-s)}px,${ae(this.y-s*2)}px)`,this.c.style.
transform=`rotate(${Math.round(this.turn*4)/4}rad)`}chase(t,e){let o=this.world,i=o.pets.filter(l=>l.key===this.surface&&!l.held&&!l.air&&(!l.busy||l.busy==="play")&&(!l.status||l.
status==="idle")),s=i.sort((l,f)=>Math.abs(l.x-this.x)-Math.abs(f.x-this.x))[0];if(!s)return;let r=Math.abs(s.x-this.x),n=s.half+this.r;if(r>n){s.busy||s.go(()=>s.walk(this.x,"run"),
"play");return}if(this.y<t.y-26*o.unit||e-this.kicked<700)return;let c=i.find(l=>l!==s),h=c?Math.sign(c.x-s.x)||1:s.x>(t.x0+t.x1)/2?-1:1;this.kicked=e,o.sounds.effect("thump",{x:this.
x,pitch:1.5}),this.vx=h*(180+Math.random()*260),this.vy=-480-Math.random()*160,s.dir=h,o.count(s,"play"),o.earn(s,"play"),s.go(()=>s.act("kick",{rate:1.6}),"play")}remove(){this.el.
remove()}};var h5=[[48,[60,64,67]],[45,[60,64,69]],[41,[60,65,69]],[43,[59,62,67]]],Vk=60,Zk=[[0,76,2],[2,79,2],[4,76,2],[6,72,2],[8,74,3],[11,76,3],[14,67,2],[16,72,2],[18,76,2],[20,72,2],[22,
69,2],[24,71,3],[27,72,3],[30,76,2],[32,77,2],[34,81,2],[36,77,2],[38,72,2],[40,74,3],[43,77,3],[46,81,2],[48,79,4],[52,77,2],[54,74,2],[56,71,2],[58,74,2]],Ls=a=>h5.flatMap(([t,e],o)=>a.
map(([i,s,r,n=0])=>[o*16+i,(r<0?t:e[r])+n,s])),Qk=(a,t,e=0)=>Ls(a.flatMap(o=>[0,1,2].map(i=>[o,t,i,e]))),yh=[[0,1],[1,.3]],Xk=[[0,1],[.2,.55],[1,0]],Vr=[[0,.6],[.1,1],[.8,.8],[1,0]],
f5=(a,t,e,o)=>[a.chip(t,e,a.note(o),{duty:.5,env:Vr,vib:e>.3?[6,.25]:[0,0],g:.7}),a.chip(t,e,a.note(o)*1.006,{duty:.25,env:Vr,g:.6}),a.chip(t,e,a.note(o-5),{duty:.25,env:yh,g:.35})],
k5=(a,t,e,o)=>[a.chip(t,.24,a.note(o),{w:a.TRI,env:Xk,g:1.2}),a.chip(t,.05,a.note(o+24),{w:a.TRI,env:Xk,g:.5})],d5=(a,t,e,o)=>{let i=[[0,a.note(o)*.93],[Math.min(.4,.035/e),a.note(
o)],[1,a.note(o)]],s=[[0,.75],[.12,1],[.6,.7],[1,0]];return[a.chip(t,e,i,{duty:.25,env:s,vib:e>.3?[6,.2]:[0,0],g:.8}),a.chip(t,e,i,{w:a.TRI,env:s,g:.6})]},u5=(a,t,e,o)=>[.994,1.006].
map(i=>a.chip(t,e,a.note(o)*i,{duty:.5,env:Vr,vib:e>.3?[7,.2]:[0,0],g:.55})),w5=(a,t,e,o)=>[a.chip(t,e,a.note(o),{w:a.TRI,env:Vr,g:1.5}),a.chip(t,e,a.note(o),{w:a.throat(a.note(o),
[[260,160,1],[620,260,.5]],.5),env:Vr,g:.8})],p5=(a,t,e,o)=>[.996,1.005].map(i=>a.chip(t,e,a.note(o)*i,{w:a.table(s=>1-2*s),env:yh,g:.6})),y5=a=>{let t=(n,c,h,l)=>a.chip(n*.125,c,h,
l),e=(n,c,h,l,f)=>t(n,l,[[0,c],[1,h]],{w:a.TRI,env:a.DOWN,g:f}),o=n=>e(n,180,42,.14,1.8),i=n=>[t(n,.13,4200,{w:"noise",env:a.DOWN,g:.8}),e(n,250,150,.08,.8)],s=n=>t(n,n%4===2?.06:.03,
11e3,{w:"noise",env:a.FADE,g:n%4===2?.35:.22}),r=[];for(let n=0;n<4;n++){let c=n*16,h=n===3;r.push(o(c),o(c+7),o(c+8),i(c+4));for(let l=0;l<(h?8:16);l+=2)r.push(s(c+l));h?r.push([i(
c+8),i(c+9),i(c+10)],[240,190,140].map((l,f)=>e(c+10+f/2,l*1.6,l*.6,.13,1.5)),o(c+11),t(c+11,.12,8e3,{w:"noise",env:a.FADE,g:.6})):r.push(i(c+12),n%2?o(c+14):[])}return r},m5=[[1050,
290,1],[2025,380,.775],[3150,650,.4]],b5=(a,t,e,o,i)=>[a.chip(t,e,[[0,a.note(o)*.84],[Math.min(.3,.04/e),a.note(o)],[.8,a.note(o)],[1,a.note(o)*(i?.8:.94)]],{w:a.throat(a.note(o),m5,
.175),arp:i?[1,1,.93]:[1],vib:e>.3&&!i?[6,.2]:[0,0],env:[[0,.8],[.15,1],[.8,.8],[1,0]],g:1.25}),a.chip(t,.03,2400,{w:"noise",env:yh,g:.2})],ph=[62,67,2.4],g5=Zk.map(([a,t,e])=>a%16?
[a,t-12,e]:[a+1,t-12,e-1]),mh={trumpet:{play:d5,own:Ls([[0,6,1,12],[6,4,2,12],[10,5,1,12]]),up:0,loud:.56},guitar:{play:f5,own:Ls([[0,2,0,-12],[3,2,0,-12],[6,2,2,-12],[8,3,0,-12],[
11,2,2,-12],[14,2,1,-12]]),up:0,loud:.6},keys:{play:p5,own:Qk([2,6,10,14],1.4),up:0,loud:.68},marimba:{play:k5,own:Ls([[0,1,0],[2,1,1],[3,1,2],[5,1,1],[6,1,0],[8,1,2],[10,1,1],[11,
1,0],[13,1,1],[14,1,2]].map(([a,t,e])=>[a,t,e,12])),up:12,loud:.62},tuba:{play:w5,own:Ls([[0,3,-1],[3,2,-1],[6,2,-1,12],[8,3,-1,7],[11,2,-1],[14,2,-1,12]]),up:-24,loud:.75},accordion:{
play:u5,own:Qk([0,8],4),up:0,loud:.5},drums:{loud:1},microphone:{loud:1.3}},M5={bruno:"trumpet",cobble:"guitar",nimbo:"keys",rollo:"marimba",moby:"tuba",brick:"drums",gus:"micropho\
ne",nook:"accordion"},$9=Object.keys(mh),L0=a=>M5[a]||a,F0=a=>L0(a)==="microphone",x5=a=>({play:(t,e,o,i)=>[a(t,i,o)].flat(3).map(s=>({...s,at:s.at+e})),own:Ls([[0,7,0],[8,6,2]]),up:0,
loud:.6}),v5=["trumpet","guitar","accordion","keys","marimba","microphone","tuba"],Jk=a=>v5.map(t=>a.find(e=>L0(e)===t)).find(Boolean)??a[0];function bh(a,t,e,o){let i=L0(t);if(i===
"drums")return y5(a);let s=t==="gus",r=i==="microphone",n=s?{play:b5}:!r&&mh[i]||x5(o);return[...(r?g5:e?Zk.map(([h,l,f])=>[h,l+n.up,f]):n.own).filter(([h])=>h<Vk).map(([h,l,f])=>n.
play(a,h*.125,Math.min(f,Vk-h)*.125*.94,l)),...s?n.play(a,ph[0]*.125,ph[2]*.125,ph[1],!0):[]]}var qk=(a,t,e)=>(mh[L0(a)]?.loud??.6)+(t&&!e?.15:0),gh=(a,t)=>{let e=Math.round(8*t),o=new Float32Array(
e);for(let i=0;i<a.length;i++)o[i%e]+=a[i];return o};var Fs=44,ss=46,O5=22,td="#17131f",W5={yellow:["#ffd43d","#ffe98c","#e0a51c"],red:["#e5343f","#ff7f7f","#a81d2c"]},_5=[12,16],E5=(a,t,{fly:e,card:o,up:i=0,blow:s})=>{let r=a.draw("\
bird",t,{colour:"brown",fly:e,shadow:!1}),n=Array(Fs*ss).fill(null),c=(u,w,p)=>{u>=0&&u<Fs&&w>=0&&w<ss&&(n[Math.round(w)*Fs+Math.round(u)]=p)},h=0,l=1e9;r.forEach((u,w)=>{u&&(h=Math.
max(h,Math.floor(w/a.W)),l=Math.min(l,w%a.W))});let f=O5-8,k=ss-1-h;if(o&&i>0){let[u,w]=_5,p=f+9,m=Math.round(G(ss-10,ss-30,i)),[y,b,g]=W5[o];for(let M=0;M<w;M++)for(let x=0;x<u;x++){
let v=!x||!M||x===u-1||M===w-1;(!x||x===u-1)&&(!M||M===w-1)||c(p+x,m+M,v?td:x===1||M===1?b:x===u-2||M===w-2?g:y)}}r.forEach((u,w)=>{if(!u)return;let p=w%a.W-l,m=Math.floor(w/a.W);c(
f+p,k+m,u!==td&&p>6&&!/^#f/.test(u)?p%4<2?"#f7f7fb":"#34303f":u)});let d=k+h-(e?8:6);for(let[u,w,p]of[[-1,0,"#c9cde4"],[-2,0,"#8e93b5"],[-3,0,"#8e93b5"],[-2,1,"#8e93b5"],[-3,1,"#5c\
617f"]])c(f+u,d+w,p);if(s)for(let[u,w]of[[-6,-1],[-7,1],[-6,3]])c(f+u-(t%6<3?1:0),d+w,"#ffffff");return n},Mh=class{constructor(t,e,o,i){this.s=t,this.pack=e,this.cell=t.u,this.o={
fly:1},this.dir=-1,this.watch=o,this.busy=0,this.el=ee("canvas","pxm-extra pxm-top",t.world.layer),this.el.style.width=Fs*this.cell+"px",t.parts.add(this.el),this.home=(t.shared?i:
t.world.pets).find(r=>r.pack.id==="bruno"&&r.on===t.pet.key)||null,this.home&&this.lone(!0),t.risks.push(()=>this.home&&this.lone(!1));let s="";t.steps.add(r=>{if(this.gone)return!1;
this.watch&&!this.busy&&(this.dir=_0(this.watch(),this.x,this.dir,8*t.u));let n=Math.floor(r/1e3*30),c=this.o,h=JSON.stringify([c.fly?n%12:0,c])+(c.blow?n:"");h!==s&&(s=h,Me(this.el,
Fs,ss,E5(e,n%60,c)));let l=c.fly?2*this.cell*Math.sin(r/260):0;return this.el.style.transformOrigin="50% 100%",this.el.style.transform=`translate(${this.x-Fs*this.cell/2}px,${this.
y-ss*this.cell+l}px) scaleX(${-this.dir})`,!0})}lone(t){let e=this.home;e.player.dress={...e.player.dress,nobird:t},e.player.redraw=!0}async fly(t,e,o){let{s:i}=this,s=this.x,r=this.
y,n=Math.hypot(t-s,e-r);this.o={fly:1},Math.abs(t-s)>4&&(this.dir=t>s?1:-1),this.busy++,await i.carry(o??S(n*2.2,260,1100),c=>{let h=it(c);this.x=G(s,t,h),this.y=G(r,e,h)-Math.min(
40,n*.12)*Gt(c)}),this.busy--}async come(t,e){let{s:o,home:i}=this,{x0:s,x1:r}=o.sky(e);this.x=i?i.x:t<(s+r)/2?s-40:r+40,this.y=i?i.y-i.high*.8:e-60,this.post=[t,e],await this.fly(
t,e)}whistle(){return this.o={...this.o,blow:!0},this.s.world.sounds.effect("referee",{x:this.x,loud:.8,scene:this.s}),this.s.wait(750).then(()=>this.o={...this.o,blow:!1})}async foul(t,e){
let{s:o}=this,i=o.world.together.book,s=o.shared?o.luck("red card")<.3:(i.get(t.id)||0)>0,r=s?"red":"yellow",n=t.x>(t.view.x0+t.view.x1)/2?-1:1,c=(f,k)=>o.world.sounds.effect(f,{x:t.
x,scene:o,...k});o.shared||(s?i.delete(t.id):i.set(t.id,1)),await this.whistle(),this.busy++,e(t,async f=>{f.dir=n,f.loop(f.pick("quiet"))}),await this.fly(t.x+n*(t.half+14*o.u),t.
y+(t.lane||0)-t.high*.55),this.dir=-n,c("drumroll",{loud:.6}),await o.wait(1200),c(s?"redcard":"yellowcard",{loud:.85}),await o.carry(140,f=>this.o={fly:1,card:r,up:Math.ceil(f*5)/
5}),t.pack.sounds?.make?.protest&&Q(()=>o.open&&o.world.sounds.cue(t,"protest"),s?1100:550),s&&Q(()=>o.open&&o.world.sounds.effect("boo",{loud:.5,scene:o}),700);let h=t.pack.id==="\
bruno";h&&o.burst(t.x,t.y-t.high,["#ff7d9c","#ffb3c4"],10,40*o.u,2*o.u);let l=e(t,f=>f.act(h?"tap":"failed",{rate:1.4}),4e3);return await o.wait(1500),await o.carry(180,f=>this.o={
fly:1,card:r,up:Math.ceil((1-f)*5)/5}),await l,await this.fly(...this.post),this.busy--,s}async leave(){let{s:t,home:e}=this;if(e)await this.fly(e.x,e.y-e.high*.75);else{let{x0:o,x1:i}=t.
sky(this.y);await this.fly(this.x<(o+i)/2?o-60:i+60,this.y-60,900)}e&&this.lone(!1),this.home=null,this.gone=!0,t.drop(this.el,0)}},z0=(a,t)=>t.rare("cheat")?t.pickOne("who cheats",
a.flatMap(e=>e.pack.cheats?[e,e,e]:[e])):null,U0=a=>["sulk","grumpy"].find(t=>a.pack.anims[t])||a.pick("quiet"),K0=(a,t,e)=>{let o=a.world.packs.find(i=>i.id==="bruno");return o&&!a.
still?new Mh(a,o,t,e):null};var xh=new WeakMap;function zs(a,t,e=1){let o=a.pack,i=a.pick(t),{dress:s}=a.player,r=xh.get(s)?.[i];if(r)return r;let n=o.total(i,2)-o.total(i,1),[c,h]=[o.W,0];for(let f=0;f<e;f++){
let k=o.draw(i,o.total(i,2)-o.outro(i)+Math.round(n*f/e),{...s,cycles:3});for(let d=0;d<k.length;d++)k[d]&&(c=Math.min(c,d%o.W),h=Math.max(h,d%o.W+1))}let l=c<h?[o.feet.x-c,h-o.feet.
x]:[o.body.w/2,o.body.w/2];return xh.set(s,{...xh.get(s),[i]:l}),l}var xo=.5*4e3,ed=a=>a.mirrored?xo/2:0,vh=(a,t)=>(a%t+t)%t,ad=(a,t)=>{let e=a.pack,o=e.fps(t)/1e3,i=(e.total(t,2)-e.total(t,1))/o;return{into:e.intro(t)/o,out:e.outro(t)/o,round:i,fits:i>
0&&vh(i+1,xo)<2}};function Oh(a){let t=a.pick(a.has("nod")?"nod":"quiet"),{round:e,fits:o}=ad(a,t);if(a.loop(t),!o)return;let i=Y(),s=vh(i-ed(a),e);a.player.t0=i-s,a.player.f=Math.
floor(s/1e3*a.pack.fps(t))-1}async function od(a,t,e,o=()=>!0){let i=a.pick("listen"),{into:s,out:r,round:n}=ad(a,i),c=t+s-ed(a),h=t+vh(-c,xo);if(await a.wait(Math.max(0,h-Y())),!o())
return;a.seen(i);let l=!1,f=Math.max(1,Math.round((e-h-s-r)/n)),k=a.player.play(i,{dir:a.dir,cycles:f}).then(()=>l=!0);for(a.player.t0=Math.min(Y(),h);!l;)if(await Promise.race([k,
a.wait(200)]),!l&&!o())return a.away()}var id=(a,t,e)=>[...a.pets.filter(o=>!t.includes(o)&&!o.gone&&!o.air&&o.key===e),...(a.snailpost?.all||[]).filter(o=>o.surface===e&&o.at).map(o=>({bound:o.x,wide:o.at.w/2*a.unit}))];
function sd(a,{x0:t,x1:e},o,i=[],s=5){let r=[...a].sort((R,j)=>R.x-j.x),n=Math.ceil(r.length/2),c=r.length===1,h=new Map(r.map((R,j)=>[R,c?R.dir:j<n?1:-1])),l=new Set(r.filter(R=>R.
has("listen"))),f=(R,j)=>{let[F,N]=zs(R,j).map(_=>(_+s/2)*R.cell);return R.pack.turn==="flip"&&h.get(R)!==R.pack.faces?[N,F]:[F,N]},k=R=>f(R,l.has(R)?"listen":R.has("nod")?"nod":"q\
uiet"),d=()=>r.reduce((R,j)=>R+k(j)[0]+k(j)[1],0),u=R=>{let[j,F]=f(R,"listen"),[N,C]=f(R,R.has("nod")?"nod":"quiet");return j+F-N-C},w=r.reduce((R,j)=>R+j.x,0)/r.length,p=r.reduce(
(R,j)=>R+f(j,j.has("nod")?"nod":"quiet").reduce((F,N)=>F+N),0),m=d(),y=i.map(R=>[R.bound,R.wide?R.wide+s/2*o:(Math.max(...zs(R,"quiet"))+s/2)*R.cell]).map(([R,j])=>[R-j,R+j]).sort(
(R,j)=>R[0]-j[0]),b=[],g=t;for(let[R,j]of[...y,[e,e]])b.push([g,Math.min(R,e)]),g=Math.max(g,j);let M=([R,j])=>Math.abs(S(w,R+m/2,j-m/2)-w),x=b.filter(([R,j])=>j-R>=m).sort((R,j)=>M(
R)-M(j))[0],v=x||b.reduce((R,j)=>j[1]-j[0]>R[1]-R[0]?j:R);for(v[1]-v[0]>=Math.min(p,e-t)?[t,e]=v:c&&l.clear();l.size>(c?0:1)&&d()>e-t;){let R=[...l].reduce((j,F)=>u(F)>u(j)?F:j);if(u(
R)<=o)break;l.delete(R)}let W=Math.min(1,(e-t)/d()),A=new Map,O=S(w-d()*W/2,t,Math.max(t,e-d()*W));for(let R of r){let[j,F]=k(R);A.set(R,O+j*W),O+=(j+F)*W}return{spots:A,dirs:h,gear:l}}var j5={melody:`G4:1.5 A4:.5 G4 E4:3 | G4:1.5 A4:.5 G4 E4:3 | D5:2 D5 B4:3 | C5:2 C5 G4:3 | A4:2 A4 C5:1.5 B4:.5 A4 | G4:1.5 A4:.5 G4 E4:3
    | A4:2 A4 C5:1.5 B4:.5 A4 | G4:1.5 A4:.5 G4 E4:3 | D5:2 D5 F5:1.5 D5:.5 B4 | C5:3 E5:3 | C5:1.5 G4:.5 E4 G4:1.5 F4:.5 D4 | C4:6`,alto:`E4:1.5 F4:.5 E4 C4:3 | E4:1.5 F4:.5 E4 C4\
:3 | B4:2 B4 G4:3 | E4:2 E4 E4:3 | F4:2 F4 A4:1.5 G4:.5 F4 | E4:1.5 F4:.5 E4 C4:3
    | F4:2 F4 A4:1.5 G4:.5 F4 | E4:1.5 F4:.5 E4 C4:3 | B4:2 B4 D5:1.5 B4:.5 G4 | G4:3 G4:3 | E4:1.5 E4:.5 C4 D4:1.5 D4:.5 B3 | C4:3 E4:3`,bass:`C3:3 G2:3 | C3:3 G2:3 | G2:3 B2:3 | \
C3:3 E3:3 | F3:3 F2:3 | C3:3 G2:3
    | F3:3 F2:3 | C3:3 G2:3 | G2:3 B2:3 | C3:3 C3:3 | G2:3 G2:3 | C3:6`,tenor:`C4:1.5 C4:.5 C4 G3:3 | C4:1.5 C4:.5 C4 G3:3 | F4:2 F4 D4:3 | G3:2 G3 C4:3 | C4:2 C4 C4:1.5 C4:.5 C4 |\
 C4:1.5 C4:.5 C4 G3:3
    | C4:2 C4 C4:1.5 C4:.5 C4 | C4:1.5 C4:.5 C4 G3:3 | G3:2 G3 B3:1.5 B3:.5 D4 | E4:3 C4:3 | C4:1.5 C4:.5 G3 B3:1.5 B3:.5 G3 | G3:6`,bells:`-:3 G5 C6 E6 | -:3 G5 C6 E6 | -:3 G5 B5 \
D6 | -:3 G5 C6 E6 | -:3 A5 C6 F6 | -:3 G5 C6 E6
    | -:3 A5 C6 F6 | -:3 G5 C6 E6 | -:3 G5 B5 D6 | G5 C6 E6 G6:3 | -:3 G5 B5 D6 | E6 G6 C7:4`,high:"-:6 | -:6 | -:6 | -:6 | A5:3 C6:3 | G5:3 E5:3 | A5:3 C6:3 | G5:3 E5:3 | D6:2 D6 \
F6:1.5 D6:.5 B5 | C6:3 E6:3 | C6:3 B5:3 | G5:6",drone:"C3:3 -:3 | C3:3 -:3 | G3:3 -:3 | C3:3 -:3 | F3:3 -:3 | C3:3 -:3 | F3:3 -:3 | C3:3 -:3 | G3:3 -:3 | C3:3 G3:3 | G3:3 G3:3 | C3\
:6"},A5=[[0,"Silent night,"],[1,"holy night"],[2,"All is calm,"],[3,"all is bright"],[4,"Round yon Virgin"],[5,"Mother and Child"],[6,"Holy Infant so"],[7,"tender and mild"],[8,"Sl\
eep in heavenly peace"],[10,"Sleep in heavenly peace"]],Wh={melody:["gus","rollo","brick","nimbo","nook","bruno","cobble","moby"],alto:["brick","nook","rollo","nimbo","cobble","bru\
no","moby","gus"],bass:["moby","bruno","cobble"],tenor:["bruno","nook","cobble","brick","moby"],bells:["nimbo","rollo","brick"],high:["rollo","nimbo","brick","gus"],drone:["cobble",
"moby","bruno"]},S5=["bass","tenor","drone"],B5=["bells","high"],R5={melody:1,alto:.62,bass:.8,tenor:.5,bells:.3,high:.34,drone:.45},C5={C:0,D:2,E:4,F:5,G:7,A:9,B:11},I5=a=>{let t=0;
return a.split(/[\s|]+/).flatMap(e=>{let[o,i=1]=e.split(":"),s=t;return t+=i*.35,o==="-"?[]:[{at:s,d:i*.35,n:12*(+o[1]+1)+C5[o[0]]}]})},N5=Object.fromEntries(Object.entries(j5).map(
([a,t])=>[a,I5(t)]));function _h(a,t={}){let e=[...new Set(a)],o=new Map;for(;e.length;)for(let i of Object.keys(Wh).slice(0,e.length)){let s=e.filter(n=>!Wh.melody.includes(n)),r=Wh[i].
find(n=>e.includes(n))||s.find(n=>S5.includes(i)?t[n]<56:B5.includes(i)&&t[n]>68)||s[0]||e[0];e.splice(e.indexOf(r),1),o.set(r,{part:i,loud:R5[i],notes:N5[i]})}return o}function rd(a,t){
return{length:72*.35,words:A5.map(([e,o])=>[e*6*.35,o]),parts:Object.fromEntries([..._h(a,t)].map(([e,{notes:o}])=>[e,o.map(({at:i,d:s})=>[i,s])]))}}var Qr=(a,t,e)=>a.chip(0,e,a.note(
t),{w:a.TRI,vib:[5,.12],env:a.sung(e)});var T5="#241822",G5="#dfe5ee",Eh=5,Us=9,D5=7,P5=(a,t,e)=>{let o=t<2?5.6:5-(t-2)*.35;return t<0||t>=Us-1||Math.abs(a)>o?null:t<1?e?Math.abs(a+2)<1.2?"#c8ecff":"#6cc4ec":"#3f4a5e":t<
2||t>=4.6&&t<5.6?"#5d6a80":a<2-o?"#dfe5ee":a>o-1.6?"#737f93":"#a3aebf"},nd=(a,t,e)=>{let o=new Map,[i,s]=[Math.sin(t),Math.cos(t)],r=Math.max(a,Math.round(Math.abs(Eh*i))+3),n=(c,h,l)=>o.
set(`${c} ${h}`,[c,h,l]);for(let c=-Us;c<=Us;c++)for(let h=-Us;h<=Us;h++){let l=P5(h*s+c*i,c*s-h*i+.01,e);l&&n(h,r+c,l)}for(let c of[-1,1]){let[h,l]=[c*Eh*s,r+c*Eh*i];for(let f=0;f<=
20;f++){let k=f/20*(Math.PI/2);n(Math.round(h*Math.sin(k)),Math.round(l*(1-Math.cos(k))),G5)}}for(let[c,h]of[...o.values()])for(let[l,f]of[[1,0],[-1,0],[0,1],[0,-1]])o.has(`${c+l} ${h+
f}`)||n(c+l,h+f,T5);return[...o.values()]},jh=(a,t=0,e=!0)=>{let o=a.pack.hands;if(!o)return"";let i=`pail ${t.toFixed(1)} ${e}`;if(!o.items[i]){let[s,r]=o.hook||[0,0],n=a.pack.turn===
"dir"?1:a.pack.faces,c=(a.y-sa(a)[1])/a.cell-r,h=nd(Math.max(2,Math.min(D5,Math.floor(c)-Us)),t*n,e),l=Math.max(...h.map(([,f])=>f));o.items[i]=(f,k,d)=>{let u=Math.round(k+o.at[0])+
s,w=T0(a.pack)-l,p=Math.round(d)>=w+l?w:Math.min(Math.round(d+o.at[1])+r,w),m=()=>h.forEach(([y,b,g])=>o.rect(f,u+y,p+b,1,1,g));o.whole?o.whole(k,d,m):m()},o.items[i].grip=o.at}return i},
Ah=(()=>{let a=nd(2,0,!1),t=13,e=Math.min(...a.map(([,s])=>s)),o=Math.max(...a.map(([,s])=>s))-e+1,i=new Array(t*o).fill(null);for(let[s,r,n]of a)Math.abs(s)<7&&(i[(r-e)*t+s+6]=n);
return{w:t,h:o,px:i}})();var Y5="#05030c",cd="#ff5a2e",H5="#ffc15a";function ld(a,t,e,o){let{W:i,H:s}=a,r=a.draw(t,e,{...o,shadow:!1}),n=new Uint8Array(i*s),c=[];for(let b=0;b<i*s;b++){if(!r[b]||n[b])continue;
let g=[b];n[b]=1;for(let M=0;M<g.length;M++){let x=g[M]%i,v=(g[M]-x)/i;for(let[W,A]of[[x-1,v],[x+1,v],[x,v-1],[x,v+1]]){let O=A*i+W;W<0||A<0||W>=i||A>=s||!r[O]||n[O]||(n[O]=1,g.push(
O))}}g.length>c.length&&(c=g)}let h=c.map(b=>b%i),l=c.map(b=>Math.floor(b/i)),f=Math.min(...h),k=Math.min(...l),d=Math.max(...h)-f+1,u=Math.max(...l)-k+1,w=new Uint8Array(d*u);c.forEach(
(b,g)=>w[(l[g]-k)*d+h[g]-f]=1);let p=new Set,m=[],y=(b,g)=>{let M=g*d+b;b<0||g<0||b>=d||g>=u||w[M]||p.has(M)||(p.add(M),m.push([b,g]))};for(let b=0;b<d;b++)y(b,0),y(b,u-1);for(let b=0;b<
u;b++)y(0,b),y(d-1,b);for(let[b,g]of m)y(b-1,g),y(b+1,g),y(b,g-1),y(b,g+1);for(let b=0;b<d*u;b++)p.has(b)||(w[b]=1);return{w:d,h:u,on:w,foot:a.feet.x-f}}var $5=(a,t,e)=>{let o=Math.
abs(a),i=o-5.6,s=t-27;if(Math.abs(i)<3&&s>-1.7*e&&s<(.7+.5*i)*e)return Math.abs(i)<.9&&s<0?H5:cd;let r=t-(16.5+.05*o*o);return o<9&&Math.abs(r+.9*(Math.abs(o%3-1.5)-.75))<.75*e*(1-
(o/9)**3)?cd:null};function hd({w:a,h:t,foot:e},o,i){return{w:(Math.ceil(Math.max(e,a-e)*o+Math.abs(i))+3)*2,h:Math.ceil(t*o)}}function Sh(a,{w:t,h:e},{size:o,lean:i=0,open:s=0}){let r=new Array(
t*e).fill(null),n=Math.min(e,Math.round(a.h*o));for(let c=0;c<n;c++){let h=(c+.5)/o,l=a.h-1-Math.min(a.h-1,Math.floor(h)),f=t/2+Math.round(i*(c/e));for(let k=0;k<t;k++){let d=(k+.5-
f)/o,u=Math.floor(d+a.foot);u<0||u>=a.w||!a.on[l*a.w+u]||(r[(e-1-c)*t+k]=s>0&&$5(d,h,s)||Y5)}}return r}var fd=3,ye=(a,t)=>a+Math.random()*(t-a),Te=(a,t)=>!!a.pack.states[t],rs=()=>!0,ud=a=>a.pack.heavy||0,qo=a=>ud(a)>=1,Q0=a=>ud(a)*1e4+a.pack.body.w*a.pack.body.h,Z0=a=>(a.pack.body.
h-(a.pack.body.over||0))*a.cell*.86,Bh=a=>a.pack.moves.flee||a.pack.moves.run||a.pack.moves.walk,Re=(a,t)=>{a.dir=t<a.x?-1:1},Xr=a=>a.map(t=>[Math.random(),t]).sort((t,e)=>t[0]-e[0]).
map(t=>t[1]);var de=(a,t,e=8e3)=>{let o=Y();return a.every(()=>t()||Y()-o>e)},Yo=(a,t)=>{let e=Promise.resolve();return(o,i,s)=>o===a.pet?e=e.then(()=>a._(i(o))):t.find(r=>r.pet===o)?.do(i,s)??
Promise.resolve()},F5=a=>Object.fromEntries(a.map(t=>[t.pack.id,t.pack.sounds?.tone])),vo=(a,t)=>[a.pet,...t.map(e=>e.pet)],z5={gus:[16,0],moby:[24,0],rollo:[10,0],cobble:[9,0],brick:[
6,16],bruno:[2,0]},U5=(a,t,{x0:e,x1:o},i)=>{let s=a.filter(d=>d!==t).sort((d,u)=>d.x-u.x),r=s.length>>1;t&&s.splice(r,0,t);let n=new Map(s.map((d,u)=>[d,u<r||d===t&&s.length>1?1:-1])),
c=s.map(d=>{let[u,w]=z5[d.pack.id]||d.pack.stand||[0,0],[p,m]=n.get(d)>0?[w,u]:[u,w];return[d,d.half*1.15+p*i,d.half*1.15+m*i]}),h=c.reduce((d,[,u,w])=>d+u+w,0),l=Math.min(1,(o-e)/
h),f=new Map,k=(e+o-h*l)/2;for(let[d,u,w]of c)f.set(d,k+u*l),k+=(u+w)*l;return{spots:f,dirs:n}},va=async(a,t,e,o="run")=>{a.key!==t.pet.key?await a.jump(t.ground,e):await a.walk(e,
o)},oa=async(a,t,e,o,i=620)=>{let s=a.x,r=a.y;Re(a,t),a.air=!0,a.on="",a.loop(a.pick("leap")),await a.over(i,n=>{a.x=G(s,t,n),a.y=G(r,typeof e=="function"?e():e,n)-o*Gt(n)})},ti=(a,t,e)=>({
w:a,h:t,px:Array.from({length:a*t},(o,i)=>e(i%a,Math.floor(i/a))||null)}),Lo=(a,...t)=>{let e=Math.max(...t.map(o=>o.length));return ti(e,t.length,(o,i)=>a[t[i][o]])},Ph="#2a1a22",
ao=["#c08a4e","#a06a3a","#8a562f","#6e4226"],Gh=17,K5=a=>ti(a,Gh,(t,e)=>{let o=Math.min(t,a-1-t);return o<Math.floor(e/6)?null:o===Math.floor(e/6)||e===Gh-1||e===0&&o>0?Ph:e<3?e===
1?ao[0]:ao[1]:e===6||e===12?"#d9a441":t%9===4||e>12?ao[3]:ao[t%9<4?1:2]}),Rh=ti(46,25,(a,t)=>{let e=[[10,16,10],[23,12,12],[36,16,10]],o=9;for(let[s,r,n]of e)o=Math.min(o,Math.hypot(
a-s,(t-r)*1.05)-n);return t>14&&(o=Math.min(o,a<1||a>44?9:-1)),o>0?null:o>-1.2||t===24?"#173a24":(a*7+t*13)%53===0?"#ff6b6b":t<8||(a+t*3)%11<2?"#7fd46a":(a*5+t*7)%13<3?"#2f7a3c":"#\
49a653"}),kd=ti(42,25,(a,t)=>{let e=Math.min(a,41-a,t,24-t);return e?e<4?e===1?ao[0]:ao[1]:e===4?ao[3]:Math.abs((t-4)*2-(a-4))<4?ao[0]:t%6===2?ao[3]:ao[2]:Ph}),V5=ti(44,23,(a,t)=>{
let e=3+5*Math.abs(Math.sin(a/7.2))*(a/44)+Math.max(0,7-a)*1.6+Math.max(0,a-36)*1.6;return t<e?null:t<e+1?"#7d9cc4":t<e+4?"#ffffff":(a+t)%9===0?"#c9dcf0":t>18?"#b9cfe8":"#e8f1fb"}),
Ch=Lo({k:Ph,a:"#4a4560",b:"#6b6588",l:"#9fdcff",w:"#ffffff",r:"#ff5f6d",o:ao[1]},"....kkkkk......","..kkkaaakkkkkk.",".kaabbbbbbbbark",".kabbkkkkbbbbak",".kabkllwkkbbbak",".kabklll\
kkbbbak",".kabbkkkkbbbbak",".kaaaaaaaaaaaak","..kkkkkkkkkkkk.","......kok......","......kok......",".....kookk.....",".....kokok.....","....kok.kok....","....kok.kok....","...kok..\
.kok...","...kok...kok...","..kok.....kok..","..kok.....kok..",".kok.......kok.",".kkk.......kkk."),Ih={w:"#ffffff",y:"#fff2ad",o:"#ffd76a",h:"#fff6c866"},Dh=[Lo(Ih,"..............\
.","...............","...............","...............",".......y.......","......ywy......",".....ywwwy.....","....ywwwwwy....",".....ywwwy.....","......ywy......",".......y......\
.","...............","...............","...............","..............."),Lo(Ih,".......y.......",".......w.......","..o....w....o..","...y.hhwhh.y...","....whywyhw....","...hhww\
wwwhh...","...hywwwwwyh...","ywwwwwwwwwwwwwy","...hywwwwwyh...","...hhwwwwwhh...","....whywyhw....","...y.hhwhh.y...","..o....w....o..",".......w.......",".......y......."),Lo(Ih,"\
.......o.......","...............",".o.....y.....o.","...............","...............","......yyy......",".....yhwhy.....","o.y..ywwwy..y.o",".....yhwhy.....","......yyy......","\
...............","...............",".o.....y.....o.","...............",".......o.......")],Q5=[40,110,80],X5=(a,t,e)=>{if(typeof mt=="function"&&mt("(prefers-reduced-motion: reduce\
)").matches){a.style.opacity=.4,Q(e,160);return}Q5.reduce((i,s,r)=>(Q(()=>Dh[r+1]?t(Dh[r+1].px):e(),i+s),i+s),0)},Z5=(a,t,e)=>{let[o]=Dh,i=a.prop(o,t,e+o.h/2*a.u,"pxm-front pxm-sna\
p");X5(i.el,i.show,()=>i.away(0))},Zr=ti(26,48,(a,t)=>t<3||a<3?t===0||a===0||t===2&&a>2||a===2&&t>2?"#8e93b5":"#ffffff":a>24-(47-t)*.12?a<26-(47-t)*.12?"#c9cde4":null:(a+t)%5===0||
(a-t+60)%5===0?"#c9cde488":null),ua=async(a,t,e=!0)=>{if(await a.carry(380,o=>{let i=e?1-it(o):it(o);for(let s of t)s.at(s.x,s.y,i*s.h)}),!e)for(let o of t)o.away(0)},J0="pxm-stand\
s",Ho=(a,t,e,o)=>{let i=a.ground.y+(o?.startsWith(J0)?a.u:0),s=a.prop(t,e,i,o);return Object.assign(s,{x:e,y:i}),s.at(e,s.y,s.h),s},X0=async(a,t,e,o,i,s=o.h+6*a.u)=>{let r=t.y,n=t.
y,c=!1;a.tick(()=>c?!1:(n=Math.min(n,t.y),t.y<=n||r-n<s*.7?!0:(t.under=i,!1))),await t.jump(a.ground,e,{high:s}),c=!0,t.under=i},J5=["water","mug","soup","noodles","jar","drop","ba\
ttery","cable"],Nh=(a,t,e,o=.38)=>{let i=a.prop(t,-999,-999),s={by:e,away:()=>(s.by=null,i.away(0)),el:i.el,at:i.at,h:i.h,tilt:0};return a.tick(()=>{let r=s.by;if(!r)return!1;Zo(i.
el,r);let{x0:n,x1:c}=a.ground,h=t.w*a.u,l=r.x+(s.dx?s.dx(r):r.dir*r.reach*.75)-h/2,f=r.y-(s.dy?s.dy(r):r.pack.body.h*r.cell*o+i.h/2);return i.el.style.visibility=r.gone?"hidden":"",
i.el.style.transformOrigin="50% 100%",i.el.style.transform=`translate(${ae(l)}px,${ae(f)}px) rotate(${s.tilt}rad) scaleX(${s.flip?-1:1})`,i.el.style.clipPath=`inset(-40px ${Math.max(
0,l+h-c)}px -40px ${Math.max(0,n-l)}px)`,!0}),s},dd=(a,t,e,o,i=520,s=60)=>(t.by=null,a.carry(i,r=>{t.at(G(e[0],o[0],r),G(e[1],o[1],r)-s*a.u*Gt(r))})),$o=(a,t,e,o=14,i=40)=>a.burst(
t,e,["#6cc4ec","#c8ecff","#4a8fe0"],o,i*a.u,2*a.u),Th=(a,t,e)=>a.bit(t,e,{color:st(["#ffffffcc","#dfe6f0cc"]),size:ye(3,6)*a.u,ms:ye(900,1500),to:[[ye(-6,6)*a.u,-18*a.u,.8],[ye(-12,
12)*a.u,-38*a.u,0]]}),Ks=["#ffd45e","#6cc4ec","#ff7f8f","#8fe07a","#c39bff"],Jr=(a,t)=>a.bit(t.x+ye(-.6,.6)*t.half,t.y-t.high-4*a.u,{text:st(["♪","♫"]),color:st(Ks),size:12+4*a.
u,ms:1300,to:[[ye(-8,8)*a.u,-14*a.u,1],[ye(-18,18)*a.u,-34*a.u,0]]}),q0=a=>Aa(a.wears).find(t=>a.pack.slots?.head?.includes(t))||(a.pack.bald?a.pack.wear[0].id:null),cs=a=>(a.pack.
slots?.head||[]).filter(t=>!t.includes(":")&&t!==a.pack.bald&&t!==a.pack.wear[0].id),Yh=a=>!a.pack.slots?.full?.includes(a.wears)||a.wears===a.pack.wear[0].id,Hh=(a,t)=>{let e=q0({
pack:a.pack,wears:t}),o=Xo(a.pack,t,a.pack.bald||e),i=a.pack.brings?.[e];return i&&!Aa(t).some(s=>a.pack.slots.hand?.includes(s))?Xo(a.pack,o,i):o},q5=(a,t)=>{let e=[],o=new Set;return t.
forEach((i,s)=>{if(!i||o.has(s))return;let r=[s];o.add(s);for(let n of r)for(let c of[-a-1,-a,1-a,-1,1,a-1,a,a+1])t[n+c]&&!o.has(n+c)&&(o.add(n+c),r.push(n+c));r.length>e.length&&(e=
r)}),e},tc=(a,t,e)=>{let o=a.pack,i=o.states.idle[0],s=o.draw(i,0,{...o.dress(t,a.colour),shadow:!1}),r=o.draw(i,0,{...o.dress(e,a.colour),shadow:!1}),n=q5(o.W,s.map((p,m)=>!!p&&p!==
r[m])).map(p=>[p%o.W,Math.floor(p/o.W)]);if(!n.length)return null;let c=new Set(n.map(([p,m])=>m*o.W+p)),h=n.map(p=>p[0]),l=n.map(p=>p[1]),[f,k,d,u]=[Math.min(...h),Math.max(...h),
Math.min(...l),Math.max(...l)],w=k-f+1;return{...ti(w,u-d+1,(p,m)=>{let y=(d+m)*o.W+f+p;return c.has(y)?s[y]:null}),dx:f+w/2-o.feet.x,dy:o.feet.y-u-1}},Oo=a=>a.pack.turn==="flip"?a.
dir*a.pack.faces:1,ec=a=>{let t=cs(a)[0],e=a.pack.bald||a.pack.wear[0].id,o=t&&tc(a,t,e);return o?{x:o.dx,y:o.dy}:{x:0,y:a.pack.body.h}},ty=1.35,ns={edge:"#2a63b8",dark:"#4aa8f0",mid:"\
#8fd6ff",light:"#ffffff"},$h=(a,t)=>{let e=a.u,o=t.pack.fountain,i={sp:0,at:null},s=Y(),r={level:0},n=()=>Math.max(0,r.level*(ty+.11*Math.sin((Y()-s)/230)+.05*Math.sin((Y()-s)/97))),
c=()=>(t.mirrored?-1:1)*t.cell,h=Z0(t)*.92;return r.middle=()=>t.x+(i.at?i.at[0]*c():0),r.foot=()=>t.y-(i.at?i.at[1]*t.cell:h),r.top=()=>t.y-(i.at?i.at[2]*t.cell:h+(22*n()+3)*e),r.
blow=()=>o?t.loop(o,{flow:i}):t.loop(t.pick("party")),r.away=()=>r.level=0,a.tick(()=>(i.sp=n(),!0)),o||ey(a,t,r,n,()=>t.y-h),r},ey=(a,t,e,o,i)=>{let h=0,l=k=>{let d=new Uint8Array(
2132),u=Math.round(22*k),w=42-u,p=Math.min(1,u/9),m=(v,W)=>v>=0&&W>=0&&v<41&&W<52&&d[W*41+v],y=(v,W)=>{v>=0&&W>=0&&v<41&&W<52&&(d[W*41+v]=1)};for(let v=0;v<=u;v++){let W=1.5+(v<3?.6:
0)+.5*Math.sin((v+h*1.6)*.8),A=Math.max(2,Math.round(W*2));for(let O=0;O<A;O++)y(Math.round(20-W)+O,42-v)}let b=[[-7,3.5],[-5,-1.4],[0,-3.4],[5,-1.4],[7,3.5],[3,1.6],[0,2.8],[-3,1.6]].
map(([v,W],A)=>[20+v*p,w+W*p+(A===2?Math.sin(h/2)*.7:0)]),g=b.flatMap((v,W)=>{let[A,O,R,j]=[7,0,1,2].map(F=>b[(W+F)%8]);return Array.from({length:10},(F,N)=>[0,1].map(C=>.5*(2*O[C]+
(R[C]-A[C])*(N/10)+(2*A[C]-5*O[C]+4*R[C]-j[C])*(N/10)**2+(3*O[C]-A[C]-3*R[C]+j[C])*(N/10)**3)))});for(let v=0;v<52;v++)for(let W=0;W<41;W++){let A=!1;g.forEach(([O,R],j)=>{let[F,N]=g[(j+
1)%g.length];R>v!=N>v&&W<(F-O)*(v-R)/(N-R)+O&&(A=!A)}),A&&y(W,v)}let M=new Array(2132).fill(null),x=(v,W,A)=>{v>=0&&W>=0&&v<41&&W<52&&(M[Math.round(W)*41+Math.round(v)]=A)};for(let v=0;v<
52;v++)for(let W=0;W<41;W++)m(W,v)?x(W,v,!m(W,v+1)||!m(W+1,v)||!m(W+1,v+1)?ns.dark:!m(W,v-1)||!m(W-1,v-1)?ns.light:ns.mid):(m(W-1,v)||m(W+1,v)||m(W,v-1)||m(W,v+1))&&x(W,v,ns.edge);
for(let v=1;v<u-1;v++)(v+h*2)%7<3&&x(20,42-v,ns.light);if(u>6)for(let v=0;v<6;v++){let W=(h+v*4)%24/24,A=Math.round(20+(v%2?1:-1)*(6+5*W+v*.5)),O=Math.round(w+2+(u+8)*W*W),R=v%3?ns.
mid:ns.light;if(O<52)for(let[j,F]of[[0,-1],[0,0],[-1,0]])x(A+j,O+F,R)}return M},f=a.prop({w:41,h:52,px:l(0)},t.x,t.y,"",{of:t,behind:!0});a.every(1e3/16,()=>h++),a.tick(()=>{let k=o();
return f.el.style.visibility=k<.05?"hidden":"",k>=.05&&Me(f.el,41,52,l(k)),f.at(e.middle(),i()+9*a.u),!0})},wd={fountain:{lead:a=>!!a.pack.pranks?.fountain,several:!0,mood:2,play:async(a,t)=>{
let e=a.pet,o=a.u,i=t.find(k=>qo(k.pet)),s=[...Xr(t.filter(k=>k!==i)).slice(0,i?2:3),...i?[i]:[]],[r,n]=e.range(),c=Math.min(110*o,(n-r)/2);await a.walk(S(e.x,r+c,n-c),"run"),await a.
gather(t);let h=$h(a,e),{top:l,foot:f}=h;for(let k of s){if(!k.here)continue;let d=k.pet,u=y=>{for(let b of t)b!==k&&b.do(g=>(Re(g,e.x),g.loop(g.pick(y))))};u("quiet"),h.blow();let w=!1,
p=!1,m=k.do(async y=>{await oa(y,h.middle(),()=>l()+4*o,46*o),w=!0,qo(y)&&$o(a,e.x,f(),10),y.loop(y.pick("scared"),{shadow:!1}),await y.every(()=>(y.x=h.middle()+Math.sin(Y()/260)*
3*o*h.level,y.y=l()+4*o,p)),await y.fall(st([-1,1])*ye(170,260),-240),qo(y)||await y.walk(y.room()),Re(y,e.x),await y.act(qo(y)?"failed":"tap",{rate:1.3}),qo(y)&&await y.walk(y.room()),
y.loop(y.pick("quiet"))},2e4);await de(e,()=>w||!k.here,2500),k.here&&(qo(d)?(await a.carry(900,y=>h.level=.14*Math.abs(Math.sin(y*9))),e.loop(e.pick("scared")),a.every(110,()=>h.level&&
Th(a,e.x+ye(-1,1)*d.half,l())),await a.carry(1500,y=>h.level=.1+.05*Math.sin(y*40)),a.burst(e.x,f(),["#ffffff","#c8ecff","#6cc4ec"],26,90*o,3*o),p=!0,h.level=0,e.loop(e.pick("tickl\
e"))):(await a.carry(900,y=>h.level=it(y)),d.loop(d.pick("party"),{shadow:!1}),u("party"),a.shot([e,d]),await a.wait(1900),a.endShot(),p=!0,await a.carry(420,y=>h.level=1-it(y))),await a.
_(m))}h.away(),a.each(t,k=>k.act("tickle",{rate:1.2})),await a._(e.act("done"));for(let k of vo(a,t))a.world.count(k,"fountain")}},bath:{lead:a=>!!a.pack.pranks?.bath,several:!0,mood:2,
play:async(a,t)=>{let e=a.pet,o=a.u,i=Yo(a,t),{x0:s,x1:r,y:n}=a.ground,c=.72,h=[e],l=e.half*2,f=t.map(W=>W.pet).sort((W,A)=>(W.pack.hot?1:0)-(A.pack.hot?1:0)||Q0(A)-Q0(W));for(let W of f)
(l+W.half*2*c<r-s-30*o||W.pack.hot)&&(h.push(W),l+=W.half*2*c);l=Math.min(l,r-s-16*o);let k=S(e.x,s+l/2+8*o,r-l/2-8*o),d=new Map,u=k-l/2,w=[...h].sort((W,A)=>W.x-A.x),p=l/w.reduce(
(W,A)=>W+A.half*2,0);for(let W of w)d.set(W,u+W.half*p),u+=W.half*2*p;let m=W=>W.x<k?k-l/2-W.half*1.1:k+l/2+W.half*1.1;await a.all(w.map(W=>i(W,A=>va(A,a,S(m(A),...A.range())).then(
()=>Re(A,k)))));let y=Ho(a,K5(Math.round(l/o)+16),k,J0);await ua(a,[y]);let b=0,g=n-Gh*o;a.every(260,()=>Th(a,k+ye(-.45,.45)*l,g)),a.every(70,()=>{b&&a.bit(k+ye(-.47,.47)*l,g+o,{color:st(
["#ffb35c","#ff7a33","#ffffff"]),size:ye(2,4)*o,ms:420,to:[[ye(-3,3)*o,-ye(6,16)*o,0]]})});let M=async W=>{let A=d.get(W);await X0(a,W,A,y,!0,44*o),$o(a,W.x,g,12,26),Re(W,k),W.loop(
W.pick(Te(W,"bathing")?"bathing":"quiet"))},x=h.filter(W=>W.pack.hot);for(let W of h.filter(A=>!A.pack.hot))await i(W,M),await a.wait(350);let v=()=>a.shot([e],l<200*o&&y);x.length||
v(),await a.wait(x.length?1200:3e3);for(let W of x){await i(W,M),v(),await a.wait(900),b=1,y.el.animate([0,1,-1,1,0].map(O=>({marginLeft:O*o+"px"})),{duration:160,iterations:16});for(let O of h)
O!==W&&!Te(O,"unmoved")&&(O===e?e.loop(e.pick("scared")):i(O,R=>R.loop(R.pick("scared"))));await a.wait(1300),a.endShot();let A=O=>async R=>{$o(a,R.x,g,10,34);let j=R.x<k?-1:1,F=R.
room(S(k+j*(l/2+ye(.9,1.6)*R.half),...R.range()));await X0(a,R,F,y,!1,90*o),await R.act("scared",{rate:1.3}),Re(R,k),R.loop(R.idle())};await a.all(h.filter(O=>O!==W&&!Te(O,"unmoved")).
map(O=>i(O,A(O)))),await i(W,O=>O.act("done")),b=0}await a.wait(x.length?700:1500),a.endShot(),await ua(a,[y],!1);for(let W of h)W.under=!1,a.world.count(W,"bath");await a.all(h.map(
W=>i(W,A=>A.act("tap"),6e3)))}},ride:{lead:a=>!!a.pack.pranks?.ride,with:a=>!qo(a),mood:3,play:async(a,t)=>{let e=a.pet,[o]=a.invite(!0,t);if(!o)return;let[i,s]=e.range(),r=e.x-i>s-
e.x?i:s,n=r===i?s:i;await a.walk(Math.abs(r-e.x)<200*a.u?n:e.x,"run"),await a._(o.do(d=>va(d,a,S(e.x-Math.sign(r-e.x)*(e.half+d.half),...d.range())))),e.dir=Math.sign(r-e.x)||1,e.loop(
e.idle());let c=!1,h=!1,l=a.luck("sudden")<.5,f=o.do(async d=>{await oa(d,e.x,e.y-Z0(e),34*a.u),d.dir=e.dir,d.loop(d.pick("party")),c=!0,await d.every(()=>(d.x=e.x,d.y=e.y-Z0(e)+Math.
abs(Math.sin(Y()/150))*1.5*a.u,h)),await d.fall(e.dir*(l?-420:-190),l?-420:-200),Re(d,e.x),await d.act(l?"failed":"meet",{rate:1.2}),await d.walk(d.room())},3e4);if(await de(e,()=>c||
!o.here,2500),!o.here)return;a.shotWhile(()=>c&&!h&&o.here,[e,t]),await a.wait(500);let k={...e.pack.moves.walk,rate:1.8};await a._(e.stride(e.x+(r-e.x)*.55,k)),l?(h=!0,await a._(e.
stride(r,e.pack.moves.run||k)),await a._(e.act("thinking"))):(await a._(e.stride(r,k)),h=!0),await a._(f),Re(e,t.x),await a._(e.act("tap")),a.world.count(e,"rides"),a.world.count(t,
"rides")}},hat:{lead:a=>!!a.pack.pranks?.hat,with:a=>!!cs(a).length,mood:-2,play:async(a,t)=>{let e=a.pet,o=a.u,[i]=a.invite(!0,t);if(!i)return;let s=t.wears;(!Yh(t)||!q0(t))&&(s=st(
cs(t)));let r=Hh(t,s),n=tc(t,s,r);if(!n)return;let[c,h]=e.range(),l=t.x-c>h-t.x?1:-1,f=!1,k=!1,d=!1,u=!1,w=i.do(async v=>{v.key!==e.key&&await v.jump(e.ground,v.x),v.dir=-l,s!==v.wears&&
v.costume(s),await v.act("done"),v.loop(v.idle()),await de(v,()=>f,15e3),v.costume(r),await v.act("scared",{rate:1.4}),v.loop(v.pick("thinking")),await de(v,()=>k,5e3),Re(v,e.x);let W={
...Bh(v),rate:(Bh(v).rate||1)*1.1};v.loop(W.id,{rate:W.rate}),await v.each(A=>{let O=e.x-v.x,R=(v.half+e.half)*.95;if(v.dir=Math.sign(O)||1,Math.abs(O)<=R+1)return d;v.x=S(v.x+v.dir*
Math.min(Math.abs(O)-R,W.speed*v.cell*Math.min(A,4)),...v.range())}),v.loop(v.idle()),await de(v,()=>u,9e3),v.costume(s===v.wears?void 0:s),await v.act("tap")},4e4),p=S(t.x+l*(t.half+
e.half)*.95,c,h);await a.walk(S(p+l*60*o,c,h)),await a.wait(700),await a._(e.stride(p,e.pack.moves.sneak||e.pack.moves.walk)),Re(e,t.x);let m=e.pick(Te(e,"snatch")?"snatch":"take"),
y=a.play(m,{item:null});if(await a.wait(e.pack.total(m)/e.pack.fps(m)*1e3*(e.pack.grabs??.45)),!i.here)return;t.costume(r),f=!0;let b=Nh(a,n,e,.6);b.flip=Oo(t)<0,await a._(y);let g=l>
0?c:h;await a.jump(a.ground,S(t.x-l*(t.half+e.half)*1.3,c,h),{high:t.high+12*o}),k=!0,await a._(e.stride(g,e.pack.moves.run||e.pack.moves.walk)),d=!0,e.dir=l;let M=ec(e);if(b.dx=v=>Oo(
v)*M.x*v.cell,b.dy=v=>M.y*v.cell+b.h,e.loop(e.pick("quiet")),a.shot([e,t],b),a.burst(e.x,e.y-e.high,["#ffd45e","#ffffff"],10,30*o,2*o),await de(e,()=>Math.abs(t.x-e.x)<(t.half+e.half)*
1.1||!i.here,9e3),!i.here)return;await a.wait(900),a.shot([e,t],b),a.wait(200).then(()=>a.endShot()),e.loop(e.pick("scared"));let x=[t.x+Oo(t)*n.dx*t.cell,t.y-n.dy*t.cell];b.flip=!1,
b.el.style.clipPath="",await dd(a,b,[e.x+Oo(e)*M.x*e.cell,e.y-M.y*e.cell],x,520,30),u=!0,b.el.remove(),await a._(e.act(Te(e,"snubbed")?"snubbed":"failed")),await a._(w),a.world.count(
e,"hats")}},tongue:{lead:a=>!!a.pack.pranks?.tongue&&!!a.pack.tongue,mood:-1,play:async(a,t)=>{let e=a.pet,o=a.u,i=e.pack.tongue,[s]=a.invite(!0,t);if(!s)return;let[r,n]=e.range(),
c=t.x-r>n-t.x?-1:1,h=st(t.pack.foods.filter(W=>Ts("foods",W,t.own))),l=t.pack.thing(h.id),f=!!t.pack.hands?.items[h.id]&&!!t.pack.states.take;t.key!==e.key&&await a._(s.do(W=>W.jump(
e.ground,W.x)));let k=f?t.x+c*t.apart(h.id):S(t.x+c*(t.half+(l.w/2+4)*o),r,n),d=a.ground.y,u=e.room(S(k+c*ye(120,190)*o,r,n)),w=(u-k)*c>80*o?u:S(k+c*150*o,r,n);s.do(W=>{W.dir=c,W.loop(
W.idle())}),await a.walk(w,"run"),e.dir=-c;let p=a.prop(l,k,d,"pxm-front");await p.up(380);let m=s.do(async W=>{if(!f){await W.act("tap",{rate:1.3}),W.loop(W.pick("quiet"));return}
p.el.style.visibility="hidden",await W.act("take",{item:h.id,dir:c}),W.item=h.id,W.loop(W.pack.moves.carry.id,{item:h.id,rate:.5}),a.says(W,"Yum!",1300);let A=W.y;for(let O=0;O<2;O++)
await W.over(300,R=>W.y=A-9*o*Gt(R));W.y=A,await W.wait(700)});e.loop(e.pick("quiet")),await a._(m),e.loop(i.open),await a.wait(420);let y=()=>[e.x+e.dir*i.at[0]*e.cell,e.y-i.at[1]*
e.cell],b=f?sa(t):[k,d-l.h/2*o],g=0,M=!1,x=a.line(i.colour,3*o,()=>{if(g<0)return null;let[W,A]=y();return[W,A,G(W,b[0],g),G(A,b[1],g)]},e);a.shotWhile(()=>g>.5,[e,t],p,x),await a.
carry(170,W=>g=W),M=!0,p.el.style.visibility="",t.item=null,f&&s.do(W=>W.loop(W.pick("scared"))),await a.carry(300,W=>{g=1-W;let[A,O]=y();p.at(G(A,b[0],g),G(O,b[1],g)+l.h/2*o)}),g=
-1,p.away(0);let v=s.do(async W=>{f||await W.act("scared",{rate:1.4}),a.says(W,"…?",1300);for(let A of[-c,c,-c])W.dir=A,W.loop(W.pick("thinking")),await W.wait(700);W.dir=c,W.loop(
W.idle()),await W.wait(900)},12e3);await a._(e.act("tap",{rate:1.2})),M&&Te(e,"hide")?await a._(e.act("hide")):await a._(e.act("tickle")),await a._(v),await a._(s.do(W=>W.act("fail\
ed",{rate:1.2}))),a.world.count(e,"tongue")}},revenge:{lead:a=>!a.world||a!==a.world.together.culprit(),with:a=>!a.world||a===a.world.together.culprit(),several:!0,mood:1,play:async(a,t)=>{
let e=a.pet,o=a.u,i=a.world.together,s=t.find(C=>C.pet===i.culprit());if(!s)return;let r=s.pet,n=t.filter(C=>C!==s),[c,h]=e.range(),l=e.x<r.x?-1:1,f=S(r.x,c+70*o,Math.max(c+70*o,h-
70*o)),k=C=>Math.sign(sa({pack:e.pack,dir:C,x:0,y:0,cell:1})[0]),d=e.pack.turn==="dir"&&k(1)===k(-1)?-k(1):e.nearer<0?-1:1,u=Qi([r,...n.map(C=>C.pet)],f,-d,d<0?h-f:f-c),w=!1,p=!1,m=!1,
y=s.do(async C=>{if(await va(C,a,f,"walk"),p=!0,C.dir=-l,C.loop(C.pick("asleep")),await de(C,()=>w,4e4),await C.fall(0,-620),C.pack.loves?.includes("rain")&&!C.pack.pranks?.chase){
await C.act("done"),await C.act("party",{rate:1.1}),Re(C,e.x),await C.act("thanks"),m=!0;return}if(qo(C)){a.sound("fire",{x:C.x});for(let _=0;_<26;_++)a.wait(_*60).then(()=>Th(a,C.
x+ye(-1,1)*C.half,C.y-ye(.3,1)*C.high));m=!0,C.loop(C.pick("scared")),await C.wait(1600),Re(C,e.x),await C.act("failed");return}for(let _=0,B=-l;_<2;_++,B=-B){let[H,D]=C.range();await C.
stride(B>0?Math.min(D,C.x+190*o):Math.max(H,C.x-190*o),Bh(C))}await C.walk(C.room()),Re(C,e.x),await C.act("snubbed"in C.pack.states?"snubbed":"failed"),m=!0},6e4);n.forEach(C=>C.do(
async _=>{await va(_,a,S(u.get(_),..._.range()),"run"),Re(_,f),_.loop(_.idle())})),await a.walk(d<0?c:h,"run"),await a.duck(),await a.wait(600);let b=jh(e),g=b?null:Nh(a,Ah,e,.5),M=(C,_)=>e.
loop(e.pack.moves.carry.id,{item:e.item=jh(e,C,_),rate:.01});e.item=b||null,await a._(de(e,()=>p||!s.here,8e3)),await a.rise();let x=S(f+(e.x<f?-1:1)*(b?Fr(r)+Math.abs(sa(e)[0]-e.x)+
10*o:r.half+e.half+8*o),c,h),v=Math.sign(f-x)||1,W=S(x-v*40*o,c,h);if(await(b?a._(e.stride(W,e.pack.moves.carry)):a.walk(W)),await a._(e.stride(x,b?{...e.pack.moves.carry,rate:.5}:
e.pack.moves.sneak||{...e.pack.moves.walk,rate:.6})),e.dir=v,b?M(0,!0):e.loop(e.idle()),await a.wait(900),b){a.sound("creak",{x:e.x,loud:.5});for(let C of[-.3,-.6,-.8])M(C,!0),await a.
wait(110);await a.wait(260),a.sound("whoosh",{x:e.x});for(let C of[-.2,.5])M(C,!0),await a.wait(50);M(1.2,!0)}else g.dy=C=>C.high*.9+g.h*.4,await a.carry(260,C=>{g.tilt=v*1.9*it(C)});
let[A,O]=b?sa(e):[e.x+v*e.reach*.9,e.y-e.high],[R,j]=b?[A+v*7*e.cell,O+6*e.cell]:[A,O],F=b?Math.min(-10*o,a.ground.y-r.high-14*o-j):0;for(let C=0;C<60;C++)a.bit(R+ye(-3,3)*o,j,{color:st(
["#6cc4ec","#c8ecff","#4a8fe0"]),size:ye(2,4)*o,delay:C*5,ms:460,to:[...b?[[(r.x-R)*ye(.45,.6),F+ye(-4,9)*o,1]]:[],[r.x-R+ye(-16,16)*o,a.ground.y-j-ye(0,24)*o,.8]]});b&&a.wait(130).
then(()=>M(1.9,!1)),a.shot([e,r],!b&&g),await a.wait(330),w=!0,a.sound("splash",{x:r.x,loud:1}),$o(a,r.x,a.ground.y-r.high*.5,44,60),a.every(140,()=>{!m&&!r.gone&&a.bit(r.x+ye(-1,1)*
r.half,r.y-ye(.2,.9)*r.high,{color:"#8fd4f5",size:2*o,ms:480,to:[[0,26*o,0]]})});for(let C of n)C.do(_=>_.act("tickle").then(()=>_.loop(_.pick("party"))));await a.wait(500);let N=null;
if(a.endShot(),b){for(let _ of[1.2,.5,0])M(_,!1),await a.wait(70);let C=e.item;e.item=null,await a.play(e.pick("give"),{item:C,dir:v,had:!0,steady:!0}),N=a.prop(Ah,e.x+v*e.lays,a.ground.
y)}else await a.carry(240,C=>g.tilt=v*1.9*(1-it(C))),g.dy=null;e.loop(e.pick("party")),await a.wait(b?1500:2600),b?await N.down(260):g.away(),a.burst(e.x+v*(b?e.lays:e.reach*.75),b?
a.ground.y-6*o:e.y-e.high*.4,["#ffffff","#cfc8d4"],8,24*o,3*o),await a._(y),i.even(r);for(let C of[e,...n.map(_=>_.pet)])a.world.count(C,"revenge")}},hide:{lead:rs,several:!0,mood:1,
play:async(a,t)=>{let e=a.pet,o=a.u,{x0:i,x1:s}=a.ground,[r,n]=e.range(),c=e.x-r<n-e.x,h=c?1:-1,l=Math.max(...t.map(x=>x.pet.half*2))+26*o,f=Math.min(t.length,Math.max(1,Math.floor(
(s-i-e.half*4)/l))),k=Xr(t).slice(0,f),d=(s-i-e.half*3)/f,u=a.world.settings.season&&[11,0,1].includes(new Date().getMonth()),w=k.map((x,v)=>(c?i+e.half*3:s-e.half*3)+h*d*(v+.5));await a.
walk(c?r:n,"run"),e.dir=-h,e.loop(e.pick("quiet"));let p=Xr([Rh,kd,u?V5:Rh,Rh,kd]),m=x=>Te(x.pet,"hide"),y=k.map((x,v)=>m(x)?null:Ho(a,p[v%p.length],w[v],J0));await ua(a,y.filter(Boolean));
let b=new Set,g=new Set;k.forEach((x,v)=>x.do(async W=>{await W.wait(v*200),await va(W,a,w[v],"run"),W.dir=-h;let A=y[v];if(m(x)){for(g.add(x),await de(W,()=>e.dir===h,6e4);!b.has(
x);)await Promise.race([W.act("hide",{rate:.6}),de(W,()=>b.has(x),2e4)]);return}await X0(a,W,w[v],A,!0),W.dir=-h,W.loop(W.pick("quiet")),await W.over(260,O=>W.sink=.85*O),g.add(x),
await de(W,()=>b.has(x),6e4),await W.over(160,O=>W.sink=.85*(1-O)),W.sink=0,await X0(a,W,w[v],A,!1),await W.act("tickle",{rate:1.2}),W.loop(W.idle())},7e4)),a.each(t.filter(x=>!k.includes(
x)),x=>(Re(x,e.x),x.loop(x.pick("quiet"))));for(let x=1;x<=10||x<=30&&k.some(v=>v.here&&!g.has(v));x++)e.say(String(x),null,690),a.world.sounds.effect("tick",{x:e.x,pitch:.8+Math.min(
x,10)*.06}),await a.wait(700);e.dir=h,t.length<3&&await a._(e.act("meet",{rate:1.3}));let M=null;for(let[x,v]of k.entries()){if(!v.here)continue;let W=S(w[x]-h*(v.pet.half+e.half*.7),
r,n);if(await a.walk(W,f>2&&!x?"run":"walk"),e.dir=h,e.loop(e.pick("thinking")),a.sound("giggle",{by:v.pet,loud:.5}),await a.wait(f>2?700:1100),m(v)){M?.here||(M=v),await a.jump(a.
ground,S(w[x]+h*(v.pet.half+e.half),r,n),{high:v.pet.high+14*o});continue}b.add(v),a.shot([e,v.pet],y[x]),a.sound("tada"),y[x].el.animate([0,2,-2,2,0].map(A=>({marginLeft:A*o+"px"})),
{duration:200}),await a._(e.act(Te(e,"shout")?"shout":"meet",{rate:1.5})),a.endShot(),a.world.count(e,"found")}if(await ua(a,y.filter(Boolean),!1),!M?.here)for(let x of k)b.add(x);
if(M?.here){for(let x of[-h,h,-h])e.dir=x,e.loop(e.pick("thinking")),await a.wait(700);for(let x of k)b.add(x);await a.wait(900),a.burst(M.pet.x,M.pet.y-M.pet.high,Ks,20,70*o,2*o),
a.sound("tada",{x:M.pet.x}),a.each(t,(x,v)=>x.act(v===M?"party":"tickle")),a.world.count(M.pet,"hidden"),await a._(e.act("failed",{rate:1.2}))}else a.each(t,x=>x.act("party")),await a.
_(e.act("done"))}},goal:{lead:rs,several:!0,mood:1,play:async(a,t)=>{let e=a.pet,o=a.u,i=Yo(a,t),s=vo(a,t),{x0:r,x1:n,y:c}=a.ground,h=(r+n)/2,l=e.x<h,f=l?1:-1,k=a.pickOne("keeper",
t).pet,d=(l?n:r)-f*(30*o+k.half),u=s.filter(B=>B!==k),w=Math.max(...u.map(B=>B.half)),p=u.reduce((B,H)=>B+H.half*1.8,0),m=n-r-60*o-k.half*2-w*2.2-26*o,y=d-f*S(m-p,90*o,240*o),b=Math.
min(1,Math.max(.4,(m-Math.abs(d-y))/p)),g=new Map,M=y-f*(w*2.2+26*o);for(let B of u)g.set(B,M-f*B.half*.9*b),M-=f*B.half*1.8*b;let x={...Zr};l?x.px=Zr.px.map((B,H)=>Zr.px[H]):x.px=
Zr.px.map((B,H)=>Zr.px[Math.floor(H/26)*26+25-H%26]);let v=Ho(a,x,(l?n:r)-f*15*o,"pxm-back"),W=i(k,async B=>{await va(B,a,d),B.dir=-f,B.loop(B.idle())});await ua(a,[v]),await a.all(
u.map(B=>i(B,async H=>{await va(H,a,S(g.get(H),...H.range())),H.dir=f,H.loop(H.idle())}))),await a._(W);let A=a.prop({w:Mo,h:Mo,px:wh},y,c,"pxm-front");A.up(),A.el.style.transformOrigin=
"50% 50%";let O=A.where,R=a.little({x:a.inside((d+y)/2),watch:O});R.rise();let j=K0(a,O,u.slice(0,3)),F=z0(u.slice(0,3),a);j&&await j.come((l?n:r)-f*15*o,c-x.h*o);let N=0,C=!1;for(let B of u.
slice(0,3)){if(B!==e&&!t.find(et=>et.pet===B)?.here)continue;if(A.at(y,c),B===F&&j){let et=d-f*(k.half+44*o);await i(B,async Vt=>{await Vt.walk(y-f*Vt.half*.8);let Kt=Vt.x,Zt=et-f*
Vt.half*.8,Qt=T=>Math.abs(Zt-Kt)/o/(T.speed*Vt.pack.fps(T.id)*2.4),{sneak:he,walk:$t}=Vt.pack.moves,be=he&&Qt(he)<3?he:$t,xe=!1;a.steps.add(()=>{if(Vt.x===Kt&&A.near===void 0)return!0;
let T=S(Vt.x+f*Vt.half*.8,...l?[y,et]:[et,y]);return A.near=T,A.at(T,c,0,(T-y)/(6*o)),!xe&&R.alive&&Math.abs(T-R.x)<20*o&&(xe=!0,R.hop(34)),!A.stop}),await Vt.stride(Zt,{...be,rate:Math.
max(be.rate||1,Qt(be))}),Vt.loop(Vt.pick("quiet"))}),A.stop=!0;let ie=await j.foul(B,i);if(a.carry(500,Vt=>A.at(G(et,y,Vt),c-20*o*Gt(Vt),0,-8*Vt)),ie){i(B,async Vt=>{await Vt.walk(
S(h-f*9999,...Vt.range())),Vt.dir=f,Vt.loop(U0(Vt))}),await a.wait(700);continue}await i(B,Vt=>Vt.walk(S(g.get(Vt),...Vt.range())))}let H=!C&&k.pack.plugs&&a.rare("plug"),D=H||a.luck(
"save")<.42,X=ye(4,26)*o,q=(l?n:r)-f*12*o,ot=d-f*k.half*.6;if(await i(B,async et=>{await et.walk(S(y-f*(et.half+26*o),...et.range())),et.dir=f,et.loop(et.idle()),await et.wait(400),
await et.stride(y-f*et.half*.95,et.pack.moves.run||et.pack.moves.walk)}),H){C=!0;let{id:et,x:ie,y:Vt,hits:Kt,out:Zt}=k.pack.plugs,Qt=k.cell,he=U=>a._(de(k,()=>k.player.id!==et||k.player.
f>=U,6e3)),$t=()=>[k.x-f*ie*Qt,c-Vt*Qt+(A.h||0)/2];i(k,async U=>{U.dir=-f,await U.play(et),U.loop(U.idle())}),await a._(de(k,()=>k.player.id===et,3e3)),await he(Kt-10),i(B,U=>U.act(
"kick",{rate:1.6})),await a.carry(330,U=>{let[at,pt]=$t();A.at(G(y,at,U),G(c,pt,U)-14*o*Gt(U))}),a.world.sounds.effect("thump",{x:k.x,loud:.6}),a.burst(...$t(),["#ffffff","#ffd45e"],
8,24*o,2*o);let be=!0;a.steps.add(()=>be&&(A.at(...$t()),!0)),await he(Zt),be=!1,a.world.sounds.effect("boing",{x:k.x,loud:.8});let[xe,T]=$t();await a.carry(800,U=>A.at(G(xe,y,U),G(
T,c,U*U)-40*o*Gt(U),0,-f*12*U)),i(B,U=>U.act("failed",{rate:1.6})),a.world.count(k,"saves"),await a.wait(900),i(B,async U=>{await U.walk(S(g.get(U),...U.range())),U.dir=f,U.loop(U.
idle())});continue}i(B,et=>et.act("kick",{rate:1.6})),i(k,async et=>{await et.wait(120),D||Math.random()<.5?await et.jump(a.ground,et.x-f*4*o,{high:24*o}):await et.act("scared",{rate:1.6}),
et.dir=-f,et.loop(et.idle())});let I=D?ot:q;await a.carry(430,et=>A.at(G(y,I,et),c-X*et-16*o*Gt(et))),D?(a.burst(ot,c-X,["#ffffff","#ffd45e"],8,24*o,2*o),a.sound("groan",{x:h}),i(B,
et=>et.act("failed",{rate:1.6})),await a.carry(700,et=>A.at(G(ot,y+f*40*o,et),c-X*(1-et)-50*o*Math.abs(Math.sin(et*7))*(1-et))),a.world.count(k,"saves")):(N++,a.sound("crowd",{x:h}),
a.bit(h,c-96*o,{text:"GOAL!",color:"#ffd45e",size:30,ms:1300,to:[[0,-10,1],[0,-22,0]]}),a.burst(B.x,B.y-B.high,Ks,16,60*o,2*o),i(B,et=>et.act("party",{rate:1.2})),await a.carry(420,
et=>A.at(q,c-X*(1-et)*(1-et))),a.world.count(B,"goals"),a.shot([B,k],v,A)),await a.wait(900),a.endShot(),i(B,async et=>{await et.walk(S(g.get(et),...et.range())),et.dir=f,et.loop(et.
idle())})}A.down();let _=N*2>=Math.min(3,u.length);R.alive&&R.hop(),await a.all(s.map(B=>i(B,H=>H.act(B===k!==_?"party":"failed")))),await a.all([ua(a,[v],!1),j?.leave()])}},copy:{
lead:rs,several:!0,mood:1,play:async(a,t)=>{let e=a.pet;await a.gather(t);let o=(a.ground.x0+a.ground.x1)/2,i=async(s,r,n)=>{let c=t.map((h,l)=>h.do(async f=>{await f.wait(260+l*170),
f.dir=e.dir,await f.act(Te(f,s)?s:"failed",r),!n&&(f.dir=e.dir,f.loop(f.idle()))}));await a._(e.act(s,r)),n||e.loop(e.idle()),await a.all(c)};e.dir=e.x<o?1:-1,await i("hello",{rate:1.3}),
e.dir=-e.dir,e.loop(e.idle()),await a.wait(500),await i("kick",{rate:1.2}),a.each(t,s=>(s.dir=-s.dir,s.loop(s.idle())),260),e.dir=-e.dir,e.loop(e.pick("thinking")),await a.wait(1700),
await i("tickle",{rate:1.2}),a.wait(900+t.length*170).then(()=>a.shot([e])),await i(Te(e,"faint")?"faint":"failed",{rate:1.1},!0),a.endShot(),Te(e,"revive")&&await a._(e.act("reviv\
e",{rate:1.4})),await a._(e.act("done")),await a.all(t.map(s=>s.do(r=>r.act(Te(r,"revive")?"revive":"tap"))))}},band:{lead:a=>Te(a,"music"),several:!0,whole:!0,mood:2,play:async(a,t,{
early:e=a.rare("early")}={})=>{let o=a.pet,i=a.u,s=Yo(a,t),r=vo(a,t),n=r.find(x=>Te(x,"mic"))||r.find(x=>F0(x.pack.sounds?.plays)),c=Xr(r).filter(x=>x!==n),h=Promise.resolve(a.world.
sounds.jam?.(r));a.risks.push(()=>h.then(x=>x?.stop())),await a.gather(t),a.star=n;let{spots:l,dirs:f}=U5(r,n,a.ground,i),k=x=>{x.dir=f.get(x),x.loop(x.pick(Te(x,"ready")?"ready":"\
quiet"))},d=a.all(r.map(x=>s(x,async v=>(await va(v,a,S(l.get(v),...v.range()),"walk"),k(v)))));a.shade(.45);let u=await a._(h);await d,n&&Te(n,"mic")?await s(n,async x=>(await x.act(
"mic"),k(x))):await a.wait(900);let w=8*1e3/4,p=new Map,m=Y()+50,y=x=>x.player.id===p.get(x),b=async(x,v)=>{await a.wait(Math.max(0,m+x*w-90-Y())),u?.join(v),await a.wait(Math.max(
0,m+x*w-Y()));let W=v.pick(Te(v,"music")?"music":"party");return p.set(v,W),s(v,A=>A.loop(W))};u?.again(),a.every(380,()=>{for(let x of p.keys())y(x)&&Math.random()<.7&&Jr(a,x)}),a.
every(120,()=>{for(let x of p.keys())y(x)?u?.join(x):u?.rest(x)});for(let x=0;x<c.length;x++)await b(x,c[x]),e&&n&&Te(n,"early")&&x===Math.min(1,c.length-1)&&s(n,async v=>(await v.
act("early"),k(v)));let g=Math.ceil((c.length+(e?1:0))/4)*4;e&&g<8&&(g=8),n&&await b(g,n),a.shot([n||o]),a.every(520,()=>a.burst(st(r).x+ye(-30,30)*i,a.ground.y-ye(60,110)*i,Ks,10,
40*i,2*i)),await a.wait(m+(g+4)*w-Y()),p.clear(),a.endShot();for(let x of c)s(x,k);let M=n&&s(n,x=>x.act(Te(x,"micdrop")?"micdrop":"done"),7e3);u?.stop(),await a.wait(n?3e3:400),a.
sound("tada"),a.shade(0);for(let x of r)a.world.count(x,"band");await a.all(r.map(x=>x===n?M:s(x,v=>v.act("done"),7e3)))}},listen:{lead:a=>Te(a,"nod"),with:a=>Te(a,"nod"),several:!0,
mood:1,play:async(a,t)=>{let e=a.world,o=vo(a,t),i=Yo(a,t),s=!!e.hears,r=o.reduce((m,y)=>m+y.half*3,0),n=e.together.stage(a.pet,r),{spots:c,dirs:h,gear:l}=sd(o,n,a.u,id(e,o,n.key));
await a.all(o.map(m=>i(m,async y=>{let b=S(c.get(y),...y.range(n));y.key!==n.key?await y.jump(n,b):Math.abs(b-y.x)>3&&await y.walk(b),y.dir=h.get(y),Oh(y)})));let f=0,k=()=>(!s||e.
hears?f=0:f||=Y(),!f||Y()-f<800),d=Math.ceil((Y()+300)/xo)*xo,u=l.size>5?xo/2:xo,w=d+(l.size+1)*u+(s?ye(8,14)*1e3:5*xo);await a.wait(d-Y());let p=!s&&a.asked&&a.music("groove",{loop:!0});
for(a.every(xo/2,()=>{for(let m of o)!Te(m,"listen")&&!m.gone&&m.player.id===m.pick("nod")&&Jr(a,m)}),a.wait(d+(l.size+1)*u+1200-Y()).then(()=>Y()<w&&a.shot([a.pet])),await a.all(Xr(
[...l]).map((m,y)=>i(m,async b=>(await od(b,d+(y+1)*u,w,k),Oh(b)),w-d+9e3)));k()&&Y()<w;)await a.wait(200);a.endShot(),p?.stop?.(),await a.wait(xo/4)}},carol:{lead:()=>!0,several:!0,
whole:!0,mood:2,play:async(a,t)=>{let e=vo(a,t),o=Yo(a,t),i=a.u,s=new Map;await a.gather(t);let r=(Math.min(...e.map(f=>f.x))+Math.max(...e.map(f=>f.x)))/2;a.shade(.45),a.every(110,
()=>{let{x:f,y:k}=a.above(),d=Math.max(a.ground.y,a.world.screen(f,a.ground.y-1).y1)-k;a.bit(f,k,{color:st(["#ffffff","#dbe8f4","#f3f6ff"]),size:st([1,2,2,3])*i,ms:ye(4200,6800),to:[
[ye(-20,20)*i,d*.5,.9],[ye(-30,30)*i,d,.7]]})});for(let f of e)o(f,k=>{Math.abs(r-k.x)>4&&Re(k,r),k.loop(k.pick("quiet"))});await a.wait(1100);let n=rd(e.map(f=>f.pack.id),F5(e)),c=Promise.
resolve(a.world.sounds.sing?.(e));a.risks.push(()=>c.then(f=>f?.stop())),await a._(c);let h=Y(),l=-1;for(a.every(230,()=>{for(let[f,k]of s)k&&Math.random()<.28&&Jr(a,f)});Y()-h<n.length*
1e3;){let f=(Y()-h)/1e3,k=n.words.findLastIndex(d=>d[0]<=f);k>l&&(l=k,a.say(n.words[k][1],1e3*((n.words[k+1]?.[0]??n.length)-n.words[k][0])-150)),f>1&&!a.key&&a.shot([a.pet]);for(let d of e){
let u=(n.parts[d.pack.id]||[]).some(([w,p])=>f>=w&&f<w+p);s.get(d)!==u&&(s.set(d,u),o(d,w=>w.loop(w.pick(u?Te(w,"sing")?"sing":"music":"quiet"))))}await a.wait(50)}s.clear(),a.endShot(),
await a.wait(500),a.shade(0);for(let f of e)a.burst(f.x,f.y-f.high,Ks,14,50*i,2*i),a.world.count(f,"carol");await a.all(e.map(f=>o(f,k=>k.act("party",{rate:1.3}),7e3)))}},story:{lead:a=>!!a.
pack.pranks?.story&&!!a.pack.anims.campfire&&!a.world?.spots?.of(a).on,several:!0,mood:2,play:async(a,t)=>{let e=a.pet,o=a.u,{x1:i,y:s}=a.ground;await a.walk(Math.min(e.x,i-e.half-
56*o),"run"),await a.gather(t,52*o,-22*o),e.dir=1;let r=O=>O.do(R=>(Re(R,e.x),R.loop(R.pick("quiet"))));t.forEach(r),a.shade(.62);let n=a.glow(e.x+8*o,s);await a.play("marshmallow",
{rate:1.8}),e.loop(e.pick(Te(e,"tale")?"tale":"asleep"));let c=ld(e.pack,e.pick("party"),8,e.pack.dress(e.wears,e.colour)),h=(e.x-e.view.x0)/o,l=Math.max(1.2,Math.min(3,(s-e.view.y0-
10)/(c.h*o))),f=S(c.foot*l-h,0,24),k=hd(c,l,f+fd),d={...k,px:Sh(c,k,{size:1})},u=a.prop(d,e.x,s,"pxm-back"),w=1,p=0,m=e.x,y=0,b=u.el.style;a.tick(O=>{if(u.at(m,s),O-y<66)return!0;y=
O;let R=(w-1)/Math.max(.1,l-1);return Me(u.el,k.w,k.h,Sh(c,k,{size:w,lean:R*(f+fd*Math.sin(O/620)),open:p})),!0}),b.opacity=0,b.transition="opacity .8s",u.el.offsetWidth,b.opacity=
.88;for(let[O,R]of[[.35,null],[.7,a.pickOne("scared",t)],[1,a.pickOne("scared",t)]]){let j=w,F=1+(l-1)*O;R?.do(async N=>{await N.act("scared",{rate:1.2}),N.loop(N.pick("quiet"))}),
await a.carry(1500,N=>w=G(j,F,it(N))),await a.wait(500)}a.sound("sting",{x:e.x,loud:.9}),await a.carry(260,O=>p=G(.4,1,O)),a.each(t,O=>O.loop(O.pick("scared")),260),a.wait(500).then(
()=>a.shot([e],u)),await a.wait(1100),a.says({x:e.x+f/2*o,y:s-33*l*o},"BOO!",1300),a.wait(700).then(()=>a.endShot());let g=t.find(O=>Te(O.pet,"unmoved"))||t.reduce((O,R)=>Q0(R.pet)>
Q0(O.pet)?R:O),M=t.filter(O=>O!==g);g.do(O=>(Re(O,e.x),O.loop(O.pick(Te(O,"unmoved")?"unmoved":"scared"))));let x=M.map((O,R)=>O.do(async j=>{await j.fall(0,-ye(420,560));let F=g.pet,
N=F.y-Z0(F);!R&&!qo(j)?(await oa(j,F.x,N,40*o,480),j.loop(j.pick("scared")),await j.wait(2600),await j.fall(-(F.dir||1)*130,-220),await j.walk(j.room())):(await j.jump(a.ground,S(F.
x+(R%2?1:-1)*(F.half+j.half)*.62,...j.range()),{high:50*o}),Re(j,e.x),j.loop(j.pick("scared")),await j.wait(2e3),await j.walk(j.room()))},14e3));await a.wait(1600);let v=w,W=a.inside(
e.x-(e.half+14*o));a.shade(.25),n(),await a.carry(700,O=>{let R=it(O);w=G(v,.4,R),m=G(e.x,W,R),p=Math.max(0,1-3*O)});let A=a.little({x:W,watch:()=>e.x});A.rise().then(()=>A.alive&&
A.set("happy")),u.away(400),await a._(e.act("tickle")),a.shade(0),await a.all(x);for(let O of vo(a,t))a.world.count(O,"story");await a.all(t.map(O=>O.do(R=>R.act("tickle",{rate:1.3}))))}},
photo:{lead:rs,several:!0,whole:!0,mood:2,play:async(a,t)=>{let e=a.pet,o=a.u,i=Yo(a,t),s=vo(a,t),[r,n]=e.range(),c=e.x-r<n-e.x?-1:1;await a.gather(t,0,c*30*o);let h=e.x,l=S(c<0?Math.
min(...s.map(v=>v.x-v.half))-34*o:Math.max(...s.map(v=>v.x+v.half))+34*o,a.ground.x0+10*o,a.ground.x1-10*o),f={...Ch};c<0&&(f.px=Ch.px.map((v,W)=>Ch.px[Math.floor(W/15)*15+14-W%15]));
let k=Ho(a,f,l,`${J0} pxm-snap`);await ua(a,[k]),await a.walk(S(l-c*(e.half+8*o),r,n),"run"),e.dir=c,await a._(e.act("take",{rate:1.3,item:e.pack.hands&&Qa(e.pack,"nothing")})),a.each(
t,v=>(v.dir=c,v.loop(v.pick("party")))),a.every(500,()=>a.bit(l,k.y-23*o,{color:"#ff5f6d",size:3*o,ms:240,to:[[0,0,1]]})),await a.walk(h,"run"),e.dir=c,e.loop(e.pick("party"));let d=t.
length>1&&a.luck("away")<.6?a.pickOne("who looks away",t):null;d?.do(v=>(v.dir=-c,v.loop(v.pick("moment")))),a.shot([e]),await a.wait(1500),a.endShot(),Z5(a,l-c*2*o,k.y-16*o);let u=ay(
a,s);u.el.style.opacity=0,await a.wait(110),await a.wait(500);for(let v of s)i(v,W=>W.loop(W.idle()));let w=u.w*u.k,p=u.h*u.k,m=a.screen,y=(Math.min(...s.map(v=>v.x))+Math.max(...s.
map(v=>v.x)))/2,b=S(y,m.x0+w/2+8,Math.max(m.x0+w/2+8,m.x1-w/2-8)),g=Math.max(m.y0+p/2+w*.026+16,a.ground.y-Math.max(...s.map(v=>v.high))-p/2-26*o),M=(v,W,A,O)=>{u.el.style.transform=
`translate(${ae(v-w/2)}px,${ae(W-p/2)}px) rotate(${O}deg) scale(${A})`};M(l,k.y-18*o,.08,-14),u.el.style.opacity=1,await a.carry(760,v=>M(G(l,b,it(v)),G(k.y-18*o,g,it(v)),.08+.92*it(
v),-14+11*v)),a.burst(b,g,Ks,18,w*.5,2*o),await a.wait(3400);let x=a.all(s.map(v=>i(v,W=>W.act(W===d?.pet?"failed":"tickle"),7e3)));await a.wait(1500),await a.carry(520,v=>{M(b,g-20*
o*it(v),1-.2*v,-3),u.el.style.opacity=1-v}),await x,await ua(a,[k],!1);for(let v of s)a.world.count(v,"photo")}},yawn:{lead:a=>!!a.pack.anims.yawn,several:!0,mood:1,play:async(a,t)=>{
let e=a.pet,o=[...t].sort((n,c)=>Math.abs(n.pet.x-e.x)-Math.abs(c.pet.x-e.x)),i=n=>n.play(n.pack.anims.yawn?"yawn":n.pick("moment"),{rate:1.1}),s=!1;o.forEach((n,c)=>n.do(async h=>{
h.loop(h.idle()),await h.wait(1500+c*1300),await i(h),h.loop(h.pick("asleep")),await de(h,()=>s,4e4),await h.wait(c*250),await h.act("waking",{rate:1.2})},1)),await a._(i(e)),e.loop(
e.idle()),await a.wait(1500+o.length*1300+900);let r=[...a.world.littles].filter(n=>n.pet===e||t.some(c=>c.pet===n.pet)).slice(0,4);for(let n=0;n<4;n++)r[n]&&a.sound("yawn",{by:r[n].
pet,x:r[n].x,loud:.35,pitch:1.9+n*.12}),await a.wait(325);for(let n of[o[0],o.at(-1)])Re(e,n.pet.x),e.loop(e.pick("thinking")),await a.wait(1e3);a.shot([e]),await a._(i(e)),a.endShot(),
e.loop(e.pick("asleep")),await a.wait(6e3),s=!0,await a._(e.act("waking",{rate:1.2})),await a.wait(o.length*250+600)}},share:{lead:rs,mood:4,play:async(a,t)=>{let e=a.pet,o=a.u,[i]=a.
invite(!0,t);if(!i)return;let s=a.world.together.mood(e,t)<-2,r=t.x>e.x?1:-1,n=e.pack.foods.filter(b=>Ts("foods",b,e.own)),c=n.filter(b=>!J5.includes(b.id)),h=st(c.length?c:n),l=e.
pack.thing(h.id);i.do(async b=>{b.key!==e.key&&await b.jump(e.ground,b.x),s?(b.dir=r,await b.act(Te(b,"snubbed")?"snubbed":"failed"),b.dir=r):Re(b,e.x),b.loop(b.idle())}),await a.walk(
e.nearer<0?e.range()[0]:e.range()[1],"run"),await a.duck(),await a.wait(500);let f=Nh(a,l,e,.42);await a.rise();let k=e.x<t.x?-1:1,d=Math.ceil(l.w/2),u=(d/2+3)*o,w=S(t.x+k*(t.apart(
"gift")+u),a.ground.x0,a.ground.x1);await a.walk(S(w+k*(e.apart("gift")+u),...e.range())),Re(e,t.x),e.loop(e.idle()),await dd(a,f,[e.x+e.dir*e.reach*.75,e.y-e.high*.3],[w,a.ground.
y],360,12),await a._(i.do(async b=>{Re(b,e.x),await b.act(s?"thinking":"tap",{rate:1.3}),b.loop(b.idle())})),f.el.remove();let p=[0,1].map(b=>{let g=ti(d,l.h,(M,x)=>l.px[x*l.w+M+b*
(l.w-d)]);return{pet:b===(k>0?1:0)?e:t,picture:g,x:w+(b?u:-u),prop:a.prop(g,w+(b?1:-1)*(d/2)*o,a.ground.y,"pxm-front")}});await a.carry(300,b=>p.forEach((g,M)=>g.prop.at(w+(M?1:-1)*
(d/2+3*b)*o,a.ground.y-8*o*Gt(b)))),a.shot([e,t],p.map(b=>b.prop));let m=(b,g)=>{for(let M=0;M<6;M++)a.bit(b,g,{color:st(l.px.filter(Boolean)),size:2*o,delay:M*40,ms:420,to:[[ye(-6,
6)*o,14*o,0]]})},y=async(b,g)=>{if(await b.wait(250),b.pack.hands&&b.pack.states.take){let{px:v}=g.picture,W=N=>ti(d,l.h,(C,_)=>_<l.h*N/3+(N&&C%4<2?1:0)?null:v[_*d+(b.mirrored?d-1-
C:C)]),A=[0,1,2].map(N=>Qa(b.pack,`half ${N}`,W(N))),O=Qa(b.pack,"nothing"),R=N=>b.loop(b.pack.moves.carry.id,{item:N,rate:.01,had:!0,steady:!0}),j=g.x-b.dir*b.apart("gift");Math.abs(
j-b.x)>2&&await b.stride(S(j,...b.range()),b.pack.moves.walk);let{el:F}=g.prop;if(a.endShot(),b.wait(60).then(()=>F.style.visibility="hidden"),await b.act("take",{item:A[0],rate:1.2}),
R(A[0]),await b.wait(420),b.pack.hands.up){let[N,C]=Dk(b,A[0]),[_,B]=Xe(b),H=l.h/2*o;F.style.visibility="",R(O),await b.over(420,D=>g.prop.at(G(N,_,D),G(C,B+H,D)-16*o*Gt(D),0,0,1-.5*
D*D)),g.prop.away(0),a.sound("crack",{x:b.x,loud:.4}),m(_,B),await b.wait(500)}else for(let N of[A[1],A[2],O])a.sound("crack",{x:b.x,loud:.4}),m(...sa(b)),R(N),await b.wait(420);await b.
act("tap",{rate:1.1});return}let[M,x]=[w+(g.prop===p[1].prop?1:-1)*(d/2+3)*o,a.ground.y];await b.over(200,v=>g.prop.at(G(M,b.x+b.dir*b.half*.8,it(v)),G(x,b.y-b.high*.35,it(v)))),g.
prop.away(0),m(b.x+b.dir*b.half*.8,b.y-b.high*.4),await b.act("tap",{rate:1.1})};await a.all(p.map(b=>b.pet===e?a._(y(e,b)):i.do(g=>y(g,b))));for(let b of[e,t])a.world.count(b,"sha\
red")}},sit:{lead:rs,mood:1,play:async(a,t)=>{let e=a.pet,[o]=a.invite(!0,t);if(!o)return;let i=e.x<t.x?-1:1;t.key!==e.key&&await a.jump(t.ground),o.do(r=>(Re(r,e.x),r.loop(r.idle()))),
await a.walk(S(t.x+i*(t.half+e.half)*.86,...e.range())),Re(e,t.x),await a._(e.act("meet")),await a._(o.do(r=>r.act("tap")));let s=e.x<(a.ground.x0+a.ground.x1)/2?1:-1;o.do(r=>(r.dir=
s,r.loop(r.pick("quiet")))),e.dir=s,e.loop(e.pick("quiet")),a.shot([e,t]),a.every(1500,()=>a.bit((e.x+t.x)/2+ye(-8,8)*a.u,e.y-Math.max(e.high,t.high)-2*a.u,{text:"♥",color:"#ff7f\
9f",size:10+4*a.u,ms:1500,to:[[ye(-6,6)*a.u,-14*a.u,1],[ye(-10,10)*a.u,-30*a.u,0]]})),await a.wait(ye(7e3,11e3))}},huff:{lead:rs,mood:0,play:async(a,t)=>{let e=a.pet,[o]=a.invite(!0,
t);if(!o)return;let i=e.x<t.x?-1:1,s;a.world.together.tie(e.id,t.id)==="rivals"&&(a.mute([e,t]),s=a.music("showdown",{loop:!0})),t.key!==e.key&&await a._(o.do(n=>n.jump(e.ground,n.
x))),o.do(n=>n.loop(n.idle())),await a.walk(S(t.x+i*(t.half+e.half)*1.25,...e.range())),Re(e,t.x),e.loop(e.pick("scared")),o.do(n=>(Re(n,e.x),n.loop(n.pick("scared")))),await a.wait(
900),e.dir=i,e.loop(e.idle()),o.do(n=>(n.dir=-i,n.loop(n.idle()))),a.shot([e,t]),await a.wait(1100);let r=n=>n.act(Te(n,"snubbed")?"snubbed":"waiting",{rate:1.2});await a.all([a._(
r(e)),o.do(r)]),s?.stop(),a.endShot(),o.do(n=>n.walk(n.x-i*ye(50,110)*a.u)),await a.walk(e.x+i*ye(60,130)*a.u)}}};function ay(a,t){let e=a.u,o=4,i=Math.min(...t.map(p=>p.x-p.half))-
10*e,s=Math.max(...t.map(p=>p.x+p.half))+10*e,r=a.ground.y,n=a.screen,c=Math.round((s-i)/e),h=Math.round(Math.max(...t.map(p=>p.high))/e)+16,l=c+o*2,f=h+8+o+12,k=nt.createElement("\
canvas"),d=Math.max(1,Math.min(e*.8,(n.x1-n.x0)*.6/l,(r-n.y0)*.55/f));k.className="pxm-extra pxm-front",k.width=l,k.height=f;let u=k.getContext("2d");u.imageSmoothingEnabled=!1;let w=(p,...m)=>{
u.fillStyle=p,u.fillRect(...m)};w("#fffdf4",0,0,l,f),["#5b6fb8","#8a86cf","#c99bc4","#f2b8a0"].forEach((p,m)=>w(p,o,o+Math.floor(h*m/4),c,Math.ceil(h/4))),w("#4f7a55",o,o+h,c,8),u.
save(),u.beginPath(),u.rect(o,o,c,h+8),u.clip();for(let p of t){let m=p.mirrored,y=p.pack,b=o+Math.round((p.x-i)/e),g=o+h+3;u.save(),u.translate(b,g),u.scale(m?-1:1,1),u.drawImage(
p.canvas,-y.feet.x,-y.feet.y,y.W,y.H),u.restore()}return u.restore(),a.world.layer.append(k),a.parts.add(k),Object.assign(k.style,{width:l*d+"px",filter:"drop-shadow(0 4px 10px #00\
08)",zIndex:6}),{el:k,w:l,h:f,k:d}}var ai=248,en=118,zh=106,oc=124,ic=48,Zh=zh-82,Ei="#1a1424",Fo="#ffffff",ge=["#5a3f9e","#8563d6","#b79cf5"],Xa=["#d9a0b8","#ffd0dc","#fff0f3"],ei=["#1f8f96","#38c4c0","#8cebdf"],Uh=[
"#176a72","#1f8f96","#38c4c0"],gd=["#2a1f45","#3d2f63","#7f6cb5"],qr=["#bf9a6b","#f0dcae","#fffbe8"],tn=["#c9446a","#ff7f9c","#ffb3c1"],Md=["#c9c6da",Fo,Fo],xd=["#5e1a30","#7e2439",
"#7e2439"],vd=["#cfd0e6",Fo,Fo],sc=["#cbbfa8","#f7efe0",Fo],oy=["#8d96b5","#cfd6e8",Fo],Od=["#a8661a","#f2b632","#ffe48a"],Wd="#d62f3f",Vs=(a,t,e)=>{let o=[],i=a.length,s=r=>t?a[(r+
i)%i]:a[S(r,0,i-1)];for(let r=0;r<(t?i:i-1);r++){let[n,c,h,l]=[s(r-1),s(r),s(r+1),s(r+2)];for(let f=0;f<e;f++){let k=f/e;o.push(c.map((d,u)=>.5*(2*c[u]+(h[u]-n[u])*k+(2*n[u]-5*c[u]+
4*h[u]-l[u])*k*k+(3*c[u]-n[u]-3*h[u]+l[u])*k**3)))}}return t||o.push(a[i-1]),o},Qs=class{constructor(t,e){this.w=t,this.h=e,this.px=Array(t*e).fill(null),this.to=o=>o}shape(){return{
on:new Uint8Array(this.w*this.h),x0:this.w,y0:this.h,x1:-1,y1:-1}}mark(t,e,o){e<0||o<0||e>=this.w||o>=this.h||(t.on[o*this.w+e]=1,e<t.x0&&(t.x0=e),e>t.x1&&(t.x1=e),o<t.y0&&(t.y0=o),
o>t.y1&&(t.y1=o))}poly(t,e=this.shape()){let o=t.map(this.to),i=o.map(s=>s[1]);for(let s=Math.max(0,Math.floor(Math.min(...i)));s<Math.min(this.h,Math.max(...i)+1);s++){let r=s+.5,
n=[];for(let c=0,h=o.length-1;c<o.length;h=c++){let[l,f]=o[c],[k,d]=o[h];f>r!=d>r&&n.push(l+(r-f)/(d-f)*(k-l))}n.sort((c,h)=>c-h);for(let c=0;c+1<n.length;c+=2)for(let h=Math.ceil(
n[c]-.5);h<n[c+1]-.5;h++)this.mark(e,h,s)}return e}blob(t,e){return this.poly(Vs(t,!0,10),e)}oval(t,e,o,i=o,s=0,r){let n=Math.cos(s),c=Math.sin(s);return this.poly(Array.from({length:32},
(h,l)=>{let f=l/16*Math.PI,k=o*Math.cos(f),d=i*Math.sin(f);return[t+k*n-d*c,e+k*c+d*n]}),r)}tube(t,e=this.shape()){for(let o of Vs(t,!1,12)){let[i,s]=this.to(o),r=o[2];for(let n=Math.
floor(s-r);n<=s+r;n++)for(let c=Math.floor(i-r);c<=i+r;c++)(c+.5-i)**2+(n+.5-s)**2<=r*r&&this.mark(e,c,n)}return e}part(t,[e,o,i],{deep:s=1,flat:r=!1}={}){let{w:n,h:c,px:h}=this,l=(f,k)=>f>=
0&&k>=0&&f<n&&k<c&&t.on[k*n+f];for(let f=Math.max(0,t.y0-1);f<=Math.min(c-1,t.y1+1);f++)for(let k=Math.max(0,t.x0-1);k<=Math.min(n-1,t.x1+1);k++){let d=f*n+k;if(!t.on[d]){(l(k+1,f)||
l(k-1,f)||l(k,f+1)||l(k,f-1))&&(h[d]=Ei);continue}let u=!1;for(let w=1;w<=s;w++)u||=!l(k+w,f+w)||!l(k,f+w);h[d]=r?o:u?e:!l(k-1,f-1)&&(!l(k,f-1)||!l(k-1,f))?i:o}return t}dot(t,e,o){
t=Math.round(t),e=Math.round(e),t>=0&&e>=0&&t<this.w&&e<this.h&&(this.px[e*this.w+t]=o)}box(t,e,o,i,s){let[r,n]=this.to([t,e]);for(let c=0;c<i;c++)for(let h=0;h<o;h++)this.dot(Math.
round(r)+h,Math.round(n)+c,s)}line(t,e,o){for(let i=0;i+1<t.length;i++){let[s,r]=this.to(t[i]),[n,c]=this.to(t[i+1]),h=Math.max(1,Math.ceil(Math.max(Math.abs(s-n),Math.abs(r-c))));
for(let l=0;l<=h;l++){let f=Math.round(s+(n-s)*l/h),k=Math.round(r+(c-r)*l/h);(!o||o.includes(this.px[k*this.w+f]))&&this.dot(f,k,e)}}}curve(t,e,o){this.line(Vs(t,!1,8),e,o)}swap(t,e,o){
for(let i=t.y0;i<=t.y1;i++)for(let s=t.x0;s<=t.x1;s++){let r=i*this.w+s;t.on[r]&&e.includes(this.px[r])&&(this.px[r]=o)}}join(t,e,o){this.swap(this.oval(t,e,o),[Ei],ge[1])}foot(t,e,o,i,s=0){
let r=Math.cos(s),n=Math.sin(s),c=([h,l])=>[t+2+(h-t-2)*r-(l-e+3)*-n,e-3-(h-t-2)*n+(l-e+3)*r];this.part(this.blob([[t-o,e],[t-o+.5,e-i*.7],[t-o*.2,e-i],[t+o*.7,e-i*.8],[t+o,e]].map(
c)),ge);for(let h=0;h<3;h++)this.box(...c([t-o+1+h*Math.round(o*.62),e-2]),1,2,Fo)}spike(t,e,o,i,s){let r=Math.cos(o),n=Math.sin(o);this.part(this.poly([[-1,i/2],[s,0],[-1,-i/2]].map(
([c,h])=>[t+c*r-h*n,e+c*n+h*r])),ei)}},pd=(a,t,e)=>a.map((o,i)=>o.map((s,r)=>s+(t[i][r]-s)*e)),Kh=[[76,51],[83,43],[91,36],[111,41],[111,51],[103,59],[88,61]],iy=[[76,51],[82,38],[
92,25],[115,13],[120,28],[112,43],[89,58]],sy=[[76,51],[87,48],[98,50],[120,62],[112,69],[102,70],[90,60]],Vh=(a,t,e,o)=>{let[i,s,r,...n]=t,c=n.pop(),h=[i,s,r];n.forEach((l,f)=>{let k=n[f+
1]||c,d=[0,1].map(u=>(l[u]+k[u])/2*.7+r[u]*.3);for(let u=0;u<7;u++){let w=u/7;h.push([0,1].map(p=>(1-w)**2*l[p]+2*w*(1-w)*d[p]+w*w*k[p]))}}),a.part(a.poly([...h,c]),e);for(let l of n.
slice(1))a.line([r,[0,1].map(f=>l[f]+(r[f]-l[f])*.08)],e[0],e);a.part(a.tube([[...i,o?3.4:2],[...s,o?2.5:2],[...r,o?1.9:1.6]]),o||e),o&&a.part(a.tube([[...r,1.2],[(r[0]+n[0][0])/2,
(r[1]+n[0][1])/2-.3,1],[n[0][0]-2,n[0][1],.7]]),o)},_d=(a,t,e,o=0)=>{let i=Math.cos(o),s=Math.sin(o),r=(n,c=0)=>[t-(n-4)*i-c*s,e-(n-4)*s+c*i];a.part(a.poly([r(0,-1.5),r(20,-1.5),r(
20,1.5),r(0,1.5)]),sc);for(let n=0;n<20;n+=8)a.swap(a.poly([r(n,-1.5),r(n+4,-1.5),r(n+4,1.5),r(n,1.5)]),sc,Wd);a.part(a.poly([r(20,2.9),r(26.5),r(20,-2.9)]),oy),a.part(a.oval(...r(
7),2.6),Od)},ji=["#5a3a22","#8a5a34","#b98350"],Qh=["#2f7a3c","#55b04a","#a6e07a"],ls=104,Xs=[10,38],Ed=(a,t,e)=>{let o=ls/2-3;a.part(a.tube([[t+18,e-3,2.6],[t+22,e-11,2],[t+28,e-15,
1.4]]),ji),a.part(a.blob([[t+26,e-15],[t+28,e-22],[t+35,e-23],[t+33,e-16]]),Qh),a.part(a.blob([[t+28,e-13],[t+35,e-15],[t+40,e-10],[t+33,e-9]]),Qh),a.part(a.poly([[t-o,e-6],[t+o-2,
e-5],[t+o,e],[t+o-2,e+5],[t-o,e+6]]),ji,{deep:2});for(let[i,s,r]of[[-38,-2,11],[-20,2,14],[-6,-3,9],[8,1,16],[30,-2,12],[-34,3,7]])a.line([[t+i,e+s],[t+i+r,e+s]],ji[0],ji);a.part(a.
oval(t-o,e,3.6,6.2),["#c99a5c","#ecc88e","#fff0cc"]),a.part(a.oval(t-o,e,1.4,2.6),["#a8743c","#c99a5c","#c99a5c"])},Lh=null,jd=()=>{if(!Lh){let a=new Qs(ls,34);Ed(a,ls/2,26),Lh={w:a.
w,h:a.h,px:a.px}}return Lh},ac=34,Fh=new Map,yd=a=>{let t=Math.round(a*12);if(!Fh.has(t)){let e=new Qs(ac*2,ac*2);_d(e,ac-9*Math.cos(t/12),ac-9*Math.sin(t/12),t/12),Fh.set(t,{w:e.w,
h:e.h,px:e.px})}return Fh.get(t)},rc={walk:{on:.64,reach:12,high:5,first:{hind:[0,.5],front:[.25,.75]}},trot:{on:.46,reach:12,high:7,first:{hind:[0,.5],front:[.5,0]}},gallop:{on:.29,
reach:13,high:9,first:{hind:[0,.1],front:[.44,.56]}}},md=a=>2*rc[a].reach/rc[a].on,Oa=a=>S(a,0,1),Xh=a=>a-Math.floor(a),Wo=(a,t)=>Math.cos((a-t)*2*Math.PI),ry=({gait:a,step:t=0,amp:e=1},o,i)=>{
if(!a)return[0,0,0];let{on:s,reach:r,high:n,first:c}=rc[a],h=Xh(t-c[o?"front":"hind"][i?1:0]),l=a==="gallop"?o?-4:-3:0;if(h<s)return[e*(l-r+2*r*h/s),0,h>s*.8?.35*e:0];let f=(h-s)/(1-
s);return[e*(l+r-2*r*it(f)+(a==="gallop"?7*Gt(Oa(f*2)):2*Gt(Oa(f*2)))),e*n*Gt(f**.8),e*(f<.7?.9*Gt(Oa(f/.7))+.35*(1-f):-.25*Gt((f-.7)/.3))]},Ad=({gait:a,step:t=0,amp:e=1})=>a==="ga\
llop"?{chest:e*(1.5+4.5*Wo(t,.34)),hip:e*(1.5+4.5*Wo(t,.86)),long:e*5*Wo(t,.4),arch:e*3.5*Math.max(0,Wo(t,.93)),head:e*2.4*Wo(t,.4)}:a==="trot"?{chest:e*(1+1.4*Wo(t*2,.96)),hip:e*(1+
1.4*Wo(t*2,.96)),long:0,arch:0,head:e*(1+Wo(t*2,.9))}:a?{chest:.8*e*Wo(t*2,.1),hip:.8*e*Wo(t*2,.6),long:0,arch:0,head:1.2*e*Wo(t*2,.25)}:{chest:0,hip:0,long:0,arch:0,head:0},Jh=a=>{
let{sit:t=1,bow:e=0,low:o=0,brake:i=0,hx:s=0,hy:r=0,lift:n=0}=a,c=1-t,h=Ad(a);return[62-14*c-4*e+5*i+s-h.long*.5,36-2*c+20*e+5*o+2*i+r-n-h.head]},Sd=[[!0,1],[!1,-1],[!0,-1],[!1,1]];
function ny(a){let{yaw:t,face:e=t,feet:o=[],wag:i=0,nod:s=0,eyes:r="look",hold:n,tongue:c="",out:h=1,ly:l=0}=a,f=new Qs(ai,en),k=oc-ic,[d,u]=Jh({...a,sit:0}),w=[],p=([_,B,H],D=t)=>{
let X=H*Math.cos(D)-(_-k)*Math.sin(D);return[k+(_-k)*Math.cos(D)+H*Math.sin(D),B+X*.07*Math.sin(D),X]},[m,y,b]=p([d,u,0]),g=([_,B,H])=>{let D=(_-62)*Math.cos(s)-(B-36)*Math.sin(s),
X=(_-62)*Math.sin(s)+(B-36)*Math.cos(s);return[m+D*Math.cos(e)+H*Math.sin(e),y+X,b+H*Math.cos(e)-D*Math.sin(e)]},M=_=>_.map(([B,H])=>[B,H]),x=_=>_.map(([B,H])=>[B[0],B[1],H]),v=(_,B)=>w.
push([_,B]);f.to=([_,B])=>[_+ic,B+Zh];let W=[69,57,0],A=[100,57,0],O=[[103,57,0,6.4],[116,54,2*i,5],[128,49,8*i,3.9],[137,42,13*i,2.9]].map(([_,B,H,D])=>[p([_,B,H]),D]);v(O[2][0][2],
()=>{let _=Vs(x(O),!1,10),[B,H]=[O[3][0],O[2][0]],D=Math.max(.55,Math.abs(Math.cos(t))),X=Math.max(-.7,Math.min(.7,(B[0]-H[0])*.08));for(let q of[8,14,20,26])f.spike(_[q][0],_[q][1]-
_[q][2],-Math.PI/2+X,5*D,6);f.part(f.poly([[-2,3],[-6,1],[-4,-5],[0,-12],[5,-5],[6,1],[2,3]].map(([q,ot])=>[B[0]+q*D-ot*X,B[1]-1+ot+q*X])),ei),f.part(f.tube(x(O)),ge,{deep:2})}),Sd.
forEach(([_,B],H)=>{let[D,X]=o[H]||[t,0],q=p([_?65:99,58,B*8]),ot=p([_?65:99,79,B*8.5],D),I=p([_?60:105,0,B*9]),et=[ot[0],ot[1]-6*X],ie=[(q[0]+et[0])/2+(I[0]-q[0])*.55,(q[1]+et[1])/
2-2*X],Vt=q[2]<-3;v(q[2]-2,()=>{let Kt=f.tube([[q[0],q[1],_?6:6.8],[...ie,4.9],[...et,4.1]]);f.part(Kt,ge,{deep:Vt?2:1}),Vt&&f.swap(Kt,[ge[1],ge[2]],ge[0]);let Zt=6.2+.8*Math.abs(Math.
cos(D)),Qt=et[0]-2*Math.cos(D),he=et[1]+3;f.part(f.blob([[Qt-Zt,he],[Qt-Zt+.7,he-4],[Qt,he-5.2],[Qt+Zt-.7,he-4],[Qt+Zt,he]]),ge);for(let $t of[-1,0,1])f.box(Qt+$t*3.6-Math.cos(D)*1.6-
.5,he-2,1,2,Fo);Vt||f.join(et[0],et[1]-2,2.2)})});for(let _ of[1,-1]){let B=6*Math.max(0,-_*Math.cos(t)),H=Kh.map(([X,q],ot)=>p([X+2,q-7-B*(ot?1:.5),_*(5+(X-76)*.62)])).map(([X,q,ot])=>[
X+B*Math.sign(Math.cos(t)),q,ot]),D=H[0][2]>-3.5;v(_*Math.cos(t)*20-14*Math.sin(t),()=>Vh(f,M(H),D?ei:Uh,D?ge:[ge[0],ge[0],ge[1]]))}v(0,()=>{let _=[[70,58,12],[60,47,10],[d,u+6,8.4],
[d,u-6,9]].map(([ot,I,et])=>[p([ot,I,0]),et]),B=[[...W,12.4],[84,58,0,11.4],[...A,10.5]].map(([ot,I,et,ie])=>[p([ot,I,et]),ie]),H=f.shape(),D=B[2][0][2]>0?B:[...B].reverse(),X=f.tube(
x(_),f.tube(x(D)));for(let[ot,I,et]of[[d+9,u+2,-.35],[68,43,-.5],[75,45,-1.3],[91,46,-1.5]]){let[ie,Vt]=p([ot,I,0]);f.spike(ie,Vt,-Math.PI/2+(et+Math.PI/2)*Math.cos(t),7*Math.max(.6,
Math.abs(Math.cos(t))),8)}f.part(X,ge,{deep:2}),f.tube(x([[d-5,u+4,6],[57,52,7],[62,64,8.5],[70,68,7.5]].map(([ot,I,et])=>[p([ot,I,0]),et])),H),f.tube(x([[70,69,7.5],[98,69,5]].map(
([ot,I,et])=>[p([ot,I,0]),et])),H);for(let ot=H.y0;ot<=H.y1;ot++)for(let I=H.x0;I<=H.x1;I++){let et=ot*ai+I;!H.on[et]||!X.on[et]||(f.px[et]=ot%5===3?Xa[0]:Xa[1])}let q=f.oval(m,y+6,
11,5);f.swap(q,[ge[1],ge[2]],ge[0]),f.swap(q,[Xa[1],Xa[2]],Xa[0])}),w.sort((_,B)=>_[0]-B[0]).forEach(([,_])=>_());let R=Math.cos(e),j=[],F=(_,B)=>j.push([_,B]);for(let _ of[1,-1]){
let B=61+_*5*R,H=[[B,13,6,3.2],[B+3,5,8,2.6],[B+10,-1,10,1.9],[B+17,-1,10,1.1]].map(([q,ot,I,et])=>[g([q,ot,_*I]),et]),D=a.ear||0,X=[[67,16],[76,14-D],[86,18-4*D],[82,24-2*D],[87,31-
5*D],[80,33-3*D],[80+2*D,41-6*D],[72,35],[66,25]].map(([q,ot])=>g([q,ot,_*(8+(q-66)*.85)]));F(-30+_*R,()=>f.part(f.tube(x(H)),qr)),F(_*R>.25?40:-20+_*R,()=>{let q=_*R>-.25?ei:Uh;f.
part(f.blob(M(X)),q);for(let ot of[2,4,6])f.line([M([X[8]])[0],M([X[ot]])[0]].map((I,et,ie)=>et?[I[0]+(ie[0][0]-I[0])*.15,I[1]+(ie[0][1]-I[1])*.15]:I),q[0],q)})}let N=f.shape();F(0,
()=>{f.part(f.tube(x([[62,37,0,5.6],[46,39,0,4.8],[31,38.5,0,4.4]].map(([_,B,H,D])=>[g([_,B,H]),D]).sort((_,B)=>_[0][2]-B[0][2]))),Xa),f.part(f.tube(x([[56,35,0,3.6],[44,36,0,3.4],
[32,36,0,3.2]].map(([_,B,H,D])=>[g([_,B,H]),D]))),xd,{flat:!0}),f.tube(x([[62,27,0,10],[54,23,0,10.5],[44,27,0,8.4],[32,29.4,0,6.6],[22,28.6,0,6]].map(([_,B,H,D])=>[g([_,B,H]),D])),
N),f.part(N,ge,{deep:2})}),j.push([10,()=>{for(let _ of[1,-1]){if(_*R<-.45)continue;let[B,H]=g([57,31,_*8.5]);f.box(B-2,H,Math.round(5-2*(1-Math.abs(R))),2,"#ff9dbb")}}]);let C=[1,
-1].map(_=>[g([49+_*6*R,14.5-_*R,_*7.4]),6.7+.3*_*R]).sort((_,B)=>_[0][2]-B[0][2]);return F(20,()=>{for(let[[_,B],H]of C){if(r==="happy"||r==="shut"){f.part(f.oval(_,B+1.5,H,H*.95),
ge);let ot=r==="happy"?1:-.6;for(let I of[0,1])f.curve([[_-4,B+2*ot+I],[_-1.6,B-2*ot+I],[_+1.6,B-2*ot+I],[_+4,B+2*ot+I]],Ei);continue}f.part(f.oval(_,B,H,H*1.05),vd);let[D,X]=f.to(
[_-3*R-1.5,B+l*(H-3)-1.5]),q=r==="wide"?2:3;for(let ot=0;ot<q;ot++)for(let I=0;I<q;I++)f.dot(Math.round(D)+I,Math.round(X)+ot,Ei);q>2&&f.dot(Math.round(D),Math.round(X),Fo)}}),F(30,
()=>{let[_,B]=g([20,25,0]);if(Math.abs(R)<.8){let[H,D]=g([27,29,0]);f.part(f.oval(H,D,8.2,7),ge,{deep:2})}if(f.part(f.oval(_,B,7,5.3),gd),f.box(_-3,B-3,3,1,"#efe6ff"),Math.abs(R)<.8)
for(let H of[-3,2])f.box(_+H-2*R,B+1,2,1,"#15102a");if(n==="log"){let[H,D]=[g([34-ls/2+3,40,0]),g([34+ls/2-3,40,0])];f.part(f.poly([[H[0],H[1]-6],[D[0],D[1]-6],[D[0],D[1]+6],[H[0],
H[1]+6]]),ji,{deep:2});for(let[ot,I,et]of[[-38,-2,11],[-20,2,14],[-6,-3,9],[8,1,16],[30,-2,12],[-34,3,7]])f.line([g([34+ot,40+I,0]),g([34+ot+et,40+I,0])],ji[0],ji);let X=ot=>ot.map(
([I,et,ie])=>[...g([34+I,40+et,0]).slice(0,2),ie]),q=Math.max(.6,Math.abs(R));f.part(f.tube(X([[18,-3,2.6],[22,-11,2],[28,-15,1.4]])),ji);for(let[ot,I]of X([[31,-19,0],[34,-12,0]]))
f.part(f.oval(ot,I,4.6*q,3.6,-.3*R),Qh);f.part(f.oval(H[0],H[1],3.4+2.6*Math.abs(Math.sin(e)),6.2),["#c99a5c","#ecc88e","#fff0cc"]),f.part(f.oval(H[0],H[1],1.4+1.2*Math.abs(Math.sin(
e)),2.6),["#a8743c","#c99a5c","#c99a5c"])}else if(n){let H=D=>g([D,38,0]).slice(0,2);f.part(f.tube([[...H(30),1.5],[...H(6),1.5]]),sc);for(let D of[6,14,22])f.swap(f.tube([[...H(D),
1.5],[...H(D+3),1.5]]),sc,Wd);f.part(f.oval(...H(13),2.6),Od)}else if(c){let H=[[36,38,0],[31,44,0],[29,52,0],[29,58,0]].slice(0,1+Math.ceil(3*h)).map((D,X)=>[...g(D).slice(0,2),3.4+
.25*X]);H.length>1&&f.part(f.tube(H),tn)}for(let H of[1,-1])for(let[D,X]of[[26,3.4],[32,4.2],[46,4.2],[52,3.4]]){if(n&&D>40)continue;let[q,ot,I]=g([D,35,H*4.6]);I-b+(D-40)*Math.sin(
e)*.9<2||f.part(f.poly([[q-1.5,ot],[q+1.5,ot],[q,ot+X]]),Md,{flat:!0})}}),j.sort((_,B)=>_[0]-B[0]).forEach(([,_])=>_()),{w:ai,h:en,px:f.px}}function bd(a){if(a.yaw!==void 0)return ny(
a);let{sit:t=1,bow:e=0,low:o=0,brake:i=0,fly:s=0,wag:r=0,wing:n=0,nod:c=0,tongue:h="",eyes:l="look",lx:f=0,ly:k=0,hold:d,gait:u,lift:w=0}=a,p=new Qs(ai,en),m=1-t,y=Ad(a),b=([ft,Ft])=>[
ft+ic,Ft+Zh],g=ft=>[ft[0],ft[1]-w,...ft.slice(2)],[M,x]=Jh(a);p.to=b;let v=(ft,Ft)=>ft+(Ft-ft)*m,W=[v(74,69)-2*e+3*i-y.long*.6,v(63,57)+13*e+5*o+i-w-y.chest],A=[v(87,100)-3*i+y.long*
.6,v(71,57)-4*e+5*o+8*i-w-y.hip],O=[W[0]-74,W[1]-63],R=(n>=0?pd(Kh,iy,n):pd(Kh,sy,-n)).map(([ft,Ft])=>[ft+O[0]+7*m,Ft+O[1]-1*m]);Vh(p,R.map(([ft,Ft],le)=>[ft+(le?6:3),Ft-(le?6:3)]),
Uh,[ge[0],ge[0],ge[1]]);let j=9*r,F=[A[0]+3,A[1]+v(5,0)],N=[[...F,6.4],[F[0]+v(14,13),F[1]+v(1,-3)-5*e,5],[F[0]+v(26,25)+j*.3,F[1]+v(-3,-8)-9*e-Math.abs(j)*.1,3.9],[F[0]+v(30,34)+j,
F[1]+v(-13,-15)-12*e+Math.abs(j)*.35,2.9]],C=Vs(N,!1,10);for(let ft of[8,14,20,26]){let Ft=C[ft],le=C[ft+1],pe=Math.atan2(le[1]-Ft[1],le[0]-Ft[0])-Math.PI/2;p.spike(Ft[0]+Math.cos(
pe)*Ft[2],Ft[1]+Math.sin(pe)*Ft[2],pe,5,6)}let[_,B]=N[3],[H,D]=N[2],X=Math.atan2(B-D,_-H)+Math.PI/2-.25,q=1.15*Math.cos(X),ot=1.15*Math.sin(X);p.part(p.poly([[-2,3],[-6,1],[-4,-5],
[0,-12],[5,-5],[6,1],[2,3]].map(([ft,Ft])=>[_+ft*q-Ft*ot,B-1+ft*ot+Ft*q])),ei),p.part(p.tube(N),ge,{deep:2});let I=(ft,Ft)=>{let[le,pe,Z]=s?[ft?-3*s:6*s,(ft?7:5)*s+(Ft?2:0),.7*s]:ry(
a,ft,Ft),Ut=ft||u?0:5*Gt(Oa(Ft?m*1.6:m*1.6-.6)),[J,Xt]=ft?[W[0]-(Ft?1:6),W[1]+1]:A,se=(ft?v(Ft?71:61,Ft?72:62)-17*e-9*i:v(Ft?90:83,Ft?104:96)-9*i)+le,We=79-pe-Ut-(s?w:0),la=ft?v(8.5,
10.8):12.6,Ea=Math.hypot(se-J,We-Xt)||1,Ws=Math.sqrt(Math.max(ft?2:9,la*la-Ea*Ea/4))*(ft?1:.9),_s=ft?Oa(e*1.6-.4):0,Z1=(J+se)/2+(ft?-1:1)*(We-Xt)*Ws/Ea,J1=(Xt+We)/2+(ft?1:-1)*(se-J)*
Ws/Ea,R3=[Z1+(J-1-Z1)*_s,J1+(78-J1)*_s],ml=Ft?[5,4.4,3.9]:ft?[6,4.8,4.1]:[7,5,4.2],q1=p.tube([[J,Xt+(Ft?2:0),ml[0]],[...R3,ml[1]],[se,We,ml[2]]]);return p.part(q1,ge,{deep:Ft?2:1}),
Ft&&p.swap(q1,[ge[1],ge[2]],ge[0]),p.foot(se-2,We+3,Ft?6.4:7,5.2,Z),Ft||p.join(se,We-2,2.2),[J,Xt]};for(let[ft,Ft,le]of[[M+9,x+2,-.35],[(M+W[0])/2+9,(x+W[1])/2-2,-.5],[W[0]+6,W[1]-
v(11,11),v(-.8,-1.3)],[(W[0]+A[0])/2+6,(W[1]+A[1])/2-v(8,10)-y.arch,v(-.6,-1.5)]])p.spike(ft,Ft,le,7,8);I(!0,!0),t<.6&&I(!1,!0);let et=p.tube([[W[0]+1,W[1]+1,v(12.5,12)],[W[0]*.55+
M*.45,W[1]*.6+x*.4,10],[M,x+6,8.4],[M,x-6,9]]);t>.6?p.blob([[61,60],[74,51],[88,59],[96,75],[91,82],[66,82],[59,72]].map(g),et):p.tube([[...W,12.4],[(W[0]+A[0])/2,(W[1]+A[1])/2+1-y.
arch,11],[...A,10.5]],et),p.part(et,ge,{deep:2});let ie=p.shape(),Vt=t>.6?[[M-10,x],[M-4,x+4],[(M+W[0])/2-6,(x+W[1])/2+1],...[[66,61],[67,72],[64,82],[54,80],[49,62]].map(g)]:[[M-10,
x],[M-3,x+5],[W[0]-4,W[1]-2],[W[0]+8,W[1]+7],[A[0]-2,A[1]+6],[A[0]-4,A[1]+14],[W[0],W[1]+16],[W[0]-16,W[1]+4]];p.blob(Vt,ie);for(let ft=ie.y0;ft<=ie.y1;ft++)for(let Ft=ie.x0;Ft<=ie.
x1;Ft++){let le=ft*ai+Ft;!ie.on[le]||!et.on[le]||(p.px[le]=ft%5===3?Xa[0]:et.on[le-1]?Xa[1]:Xa[2])}if(p.swap(p.oval(M-2,x+6,12,4.6),[ge[1],ge[2]],ge[0]),p.swap(p.oval(M-2,x+6,12,4.6),
[Xa[1],Xa[2]],Xa[0]),t>.6)p.part(p.oval(87,72-w,9.6,9.8,.2),ge,{deep:2}),p.join(85,63-w,2.6),p.join(91,64-w,2.4),p.foot(81,82,8.8,6),p.join(86,78,2.6);else{let[ft,Ft]=I(!1,!1);p.join(
ft,Ft,7)}{let[ft,Ft]=I(!0,!1);p.join(ft+2,Ft-4,5),p.join(ft+3,Ft,3.6)}for(let[ft,Ft]of[[4,-5],[10,5],[5,1]])for(let[le,pe]of[[0,0],[1,1],[2,0]])p.box(W[0]+ft+le,W[1]+Ft+pe,1,1,ge[0]);
Vh(p,R,ei,ge),p.join(R[0][0]-1,R[0][1]+2,3.4);let Kt=Math.cos(c),Zt=Math.sin(c);p.to=([ft,Ft])=>{let le=ft-62,pe=Ft-36,[Z,Ut]=b([M,x]);return[Z+le*Kt-pe*Zt,Ut+le*Zt+pe*Kt]},p.part(
p.tube([[56,12,3],[57,4,2.4],[63,-2,1.8],[69,-3,1]]),qr),p.part(p.tube([[66,14,3.4],[71,6,2.8],[79,1,2],[86,2,1.1]]),qr);for(let ft of[[[68,8],[73,11]],[[74,3],[77,7]]])p.line(ft,qr[0],
qr);let Qt=.4*(a.jaw||0),[he,$t]=[Math.cos(Qt),Math.sin(Qt)],be=([ft,Ft,...le])=>[64+(ft-64)*he+(Ft-33)*$t,33-(ft-64)*$t+(Ft-33)*he,...le];p.part(p.blob([...[[66,31],[46,32],[29,33],
[24,37],[28,42],[42,44],[58,43]].map(be),[69,36]]),Xa),p.part(p.poly([[28,31],[60,31],...[[58,37],[45,40],[31,39]].map(be)]),xd,{flat:!0}),Qt>.15&&!h&&!d&&p.part(p.blob([[34,38],[42,
36.5],[54,36],[54,39],[44,40.5],[35,40]].map(be)),tn);let xe={out:[[38,37,3.4],[35,44,3.8],[35+3*(a.flap||0),53,4.2],[36+5*(a.flap||0),59,4.2]],side:[[38,37,3.4],[46,43,3.8],[55,46+
3*(a.flap||0),4.1],[64,47+7*(a.flap||0),4]],lick:[[38,37,3.4],[26,41,4],[13,40-8*(a.flap||0),4.4],[4,36-22*(a.flap||0),4.6]]}[h];if(xe){let ft=Vs(xe.map((pe,Z)=>Z<2?be(pe):[pe[0],pe[1]+
16*$t,pe[2]]),!1,8),Ft=(ft.length-1)*(a.out??1),le=ft.slice(0,Math.floor(Ft)+1);le.length<ft.length&&le.push(ft[le.length-1].map((pe,Z)=>pe+(ft[le.length][Z]-pe)*(Ft%1))),p.part(p.
tube(le),tn),p.curve(le.filter((pe,Z)=>Z%6===0).map(([pe,Z],Ut)=>Ut?[pe,Z]:[pe-1,Z+2]),tn[0],tn)}let T=p.blob([[70,19],[72,30],[64,37],[48,35],[32,36],[18,34],[14,28],[20,23],[33,23],
[42,17],[53,12],[64,13]]);p.part(p.oval(62,28,9.6,8.6,0,T),ge,{deep:2}),p.curve([[33,24],[25,24],[21,25]],ge[2],ge),p.curve([[52,35],[58,34],[62,31]],Ei),p.part(p.blob([[13,27],[15,
21],[21,19],[27,22],[27,27],[20,30]]),gd),p.box(18,22,3,1,"#efe6ff"),p.box(17,26,2,1,"#15102a");let U=(ft,Ft)=>ft.forEach(([le,pe])=>p.part(p.poly([[le,Ft],[le+3,Ft],[le+1.5,Ft+pe]]),
Md,{flat:!0}));d?(d==="log"?Ed(p,34,40):_d(p,Xs[0],Xs[1],Math.PI),U([[25,3.4],[31,3.4]],34.6)):U([[25,3.4],[30,4.4],[44,4.4],[50,3.4]],34.6),p.box(56,30,5,2,"#ff9dbb");let at=a.ear||
0;p.part(p.blob([[67,16],[76,14-at],[86,18-4*at],[82,24-2*at],[87,31-5*at],[80,33-3*at],[80+2*at,41-6*at],[72,35],[66,25]]),ei);for(let ft of[[[70,21],[83,19-4*at]],[[71,24],[84,30-
5*at]],[[71,27],[78+2*at,38-6*at]]])p.line(ft,ei[0],ei);let pt=[[43,15.5,6.4],[55,13.5,7]];if(l==="happy"||l==="shut"){for(let[Ft,le,pe]of pt)p.part(p.oval(Ft,le+1.5,pe,pe*.95),ge);
p.swap(p.poly([[34,18],[66,16],[66,25],[34,25]]),[Ei],ge[1]);let ft=l==="happy"?1:-.6;for(let[Ft,le]of[[43,16],[55.5,14.5]])for(let pe of[0,1])p.curve([[Ft-4,le+2*ft+pe],[Ft-1.6,le-
2*ft+pe],[Ft+1.6,le-2*ft+pe],[Ft+4,le+2*ft+pe]],Ei)}else pt.forEach(([ft,Ft,le],pe)=>{p.part(p.oval(ft,Ft,le,le*1.05),vd);let Z=l==="wide"?2:3,[Ut,J]=a.lx===void 0?[[-2.4,-1.4],[2.2,
2.2]][pe]:[f*(le-3),k*(le-3)],[Xt,se]=p.to([ft,Ft]);for(let We=0;We<Z;We++)for(let la=0;la<Z;la++)p.dot(Math.round(Xt+Ut-Z/2)+la,Math.round(se+J-Z/2)+We,Ei);Z>2&&p.dot(Xt+Ut-Z/2,se+
J-Z/2,Fo)});return{w:ai,h:en,px:p.px}}var ra=(a,t)=>Math.round(a*t)/t,Bd=(a,t,e,o)=>{let{x0:i,x1:s}=a.sight||=a.world.view((a.ground.x0+a.ground.x1)/2,a.ground.y-1),r=Math.max(0,i-
t),n=Math.max(0,t+e-s);return`inset(0 ${o<0?n:r}px 0 ${o<0?r:n}px)`},Zs=class{constructor(t,e){Object.assign(this,{s:t,x:0,y:0,a:0,dir:1,prop:t.prop(yd(0),0,0,"",{of:e})}),this.hide()}hide(){
this.prop.el.style.visibility="hidden"}show(t=this.x,e=this.y,o=this.a){Object.assign(this,{x:t,y:e,a:o});let i=this.prop.el,{u:s}=this.s,r=yd(o),n=r.w*s/2,c=t+this.dir*Math.cos(o)*
9*s;Me(i,r.w,r.h,r.px),i.style.visibility="",i.style.transformOrigin="50% 50%",i.style.transform=`translate(${ae(c-n)}px,${ae(e-Math.sin(o)*9*s-n)}px) scaleX(${-this.dir})`,i.style.
clipPath=Bd(this.s,c-n,n*2,this.dir)}fly(t,e,o,{high:i=30,a:s=this.a}={}){let[r,n,c]=[this.x,this.y,this.a];return this.s.carry(o,h=>this.show(G(r,t,h),G(n,e,h)-i*this.s.u*Gt(h),G(
c,s,h)))}},cy={yip:[[0,.22,1]],woof:[[0,.14,1],[.2,.14,1]],huh:[[0,.26,.5]],whine:[[0,.42,.35]]},ly=[0,.17,.34],hy=[0,.16],nc=class{joy=0;pants=!1;eyes="look";eye=null;hold="";tongue="";going=null;turning=null;slip=0;lolls="";constructor(t,e,o,i){
let s=bd(this.P={sit:0,bow:0,low:0,brake:0,fly:0,hx:0,hy:0,nod:0,wing:0,ear:0,jaw:0});Object.assign(this,{s:t,x:e,dir:o,y:t.ground.y,prop:t.prop(s,e,t.ground.y,"",{of:i}),kept:new Map,
mind:Math.random()*9}),this.show(),t.tick(()=>!this.gone&&(this.show(),!0))}from(t,e,o){let[i,s]=Jh(t),[r,n]=[Math.cos(t.nod||0),Math.sin(t.nod||0)],[c,h]=[e-62,o-36];return[ic+i+c*
r-h*n-oc,Zh+s+c*n+h*r-zh]}head(t,e,o={...this.P,...this.going}){let{u:i}=this.s,[s,r]=this.from(o,t,e);return[this.x-this.dir*s*i,this.y+r*i]}stand(t,e,o,i,s){return i+s*this.from(
{...this.P,...t},e,o)[0]*this.s.u}get mouth(){return this.head(29,38)}get top(){let t=this;return{get x(){return t.head(46,0)[0]},get y(){return t.head(46,2)[1]}}}says(t){this.voice=
{at:Y(),beats:cy[t]},this.s.sound(t,{x:this.x})}show(){let t=Y()/1e3+this.mind,{P:e,s:o}=this,{u:i}=o,s=r0(this.voice,Y()),r=this.sniffing?this.breathes("sniff",hy,.1,620,.7):0,n=this.
lolls==="out"&&this.pants&&this.slip===1?this.breathes("pant",ly,.14,900,.45):0,c={sit:ra(e.sit,5),bow:ra(e.bow,5),nod:ra(e.nod,20),wing:ra(e.wing+(this.flaps?this.flaps*Math.sin(t*
15):0),6),ear:ra(e.ear,4),low:ra(e.low,4),brake:ra(e.brake,4),fly:ra(e.fly,3),hx:Math.round(e.hx),hy:Math.round(e.hy+(this.pants?1-n:Math.sin(t*2.2)>.3)-2*s-2*r),jaw:ra(Math.max(e.
jaw,s,n*.35),5),wag:ra(this.joy*Math.sin(t*(9+6*this.joy)),4),lift:0,eyes:this.eyes==="look"&&t%3.7<.13?"shut":this.eyes,hold:this.hold,tongue:this.hold?"":this.tongue||(this.pants?
"out":"")};if(this.going){let{gait:u,step:w,amp:p}=this.going;Object.assign(c,{gait:u,step:ra(Xh(w),u==="gallop"?14:16)%1,amp:ra(p,4)}),u==="gallop"&&(c.ear=ra(Math.max(c.ear,.4+.5*
Gt(Xh(w))),4),!this.hold&&p>.5&&(c.tongue="side"))}let h=c.tongue,l=Math.min(60,Y()-(this.shown??Y()));if(this.shown=Y(),this.slip<=0&&(this.lolls=h),this.slip=Oa(this.slip+(h&&h===
this.lolls?l/260:-l/180)),c.tongue=this.hold?"":this.slip>0?this.lolls:"",c.tongue&&(c.out=ra(it(this.slip),10)),c.tongue&&(c.flap=c.tongue==="lick"?ra(this.lap??0,6):c.tongue==="s\
ide"?ra(Math.sin(t*17),2):n),this.eye){let[u,w]=this.head(49,15),p=Math.atan2(this.eye.y-w,(this.eye.x-u)*-this.dir);c.lx=ra(Math.cos(p),3),c.ly=ra(Math.sin(p),3)}if(this.turning){
let{yaw:u,face:w,feet:p}=this.turning,m=y=>(ra(y,26)||0)*Math.PI;Object.assign(c,{yaw:m(u),face:m(w),feet:p.map(([y,b])=>[m(y),ra(b,3)])})}let f=JSON.stringify(c),k=this.prop.el;if(f!==
this.last){let u=this.kept.get(this.last=f);u||this.kept.set(f,u=bd(c)),Me(k,ai,en,u.px)}let d=this.x-this.dir*(this.dir>0?ai-oc:oc)*i*this.dir;k.style.transformOrigin="50% 50%",k.
style.transform=`translate(${ae(d)}px,${ae(this.y-zh*i)}px) scaleX(${-this.dir})`,k.style.clipPath=Bd(o,d,ai*i,this.dir)}breathes(t,e,o,i,s){let r=Y();(!this.breath||this.breath.name!==
t||r-this.breath.at>=i)&&(this.breath={name:t,at:r,n:0});let{breath:n}=this,c=(r-n.at)/1e3;return c>=e[n.n]&&(n.n++,(t!=="sniff"||n.n===1)&&this.s.sound(t,{x:this.x,loud:s,pitch:n.
n%2?1:.8})),e.some(h=>c>=h&&c<h+o)?1:0}to(t,e=260){let o={...this.P};return this.s.carry(e,i=>{for(let s in t)this.P[s]=G(o[s],t[s],it(i))})}async go(t,{gait:e="walk",rounds:o={walk:1.5,
trot:2.1,gallop:2.7}[e],back:i=!1,heavy:s=!1,stop:r=!0}={}){let{s:n}=this,{u:c}=n,h=this.x,l=t<h?-1:1,f=Math.abs(t-h)/c/md(e);if(f<.02)return;!i&&l!==this.dir&&await this.turn(l);let k=l===
this.dir?1:-1,d=.5,u=r?2:1,w=Math.min(1,f/(d*u/2)),p=f/w+d*u/2,m=O=>w*Math.min(1,O/d,r?(p-O)/d:1),y=O=>w*(O<d?O*O/2/d:!r||O<p-d?O-d/2:p-d-(p-O)**2/2/d),b=e==="gallop"?.52-p:.1,{front:g,
hind:M}=rc[e].first,x=[...new Set([...M,...g])],v=O=>x.map(R=>Math.floor(b+k*O-R)),W=Math.floor(b+.5),A=v(0);await n.carry(p/o*1e3,O=>{let R=O*p;this.x=h+l*y(R)*md(e)*c,this.going=
{gait:e,step:b+k*R,amp:Math.max(0,m(R))};let j=v(R);e==="gallop"?(j[0]>A[0]&&n.sound("paws",{loud:s?1:.6,pitch:s?.85:1,x:this.x}),b>=0&&j[2]>A[2]&&this.tread(.6),Math.floor(b+R+.5)>
W&&(W++,this.dust(2))):j.some((F,N)=>F!==A[N])&&this.tread(this.sniffing?.22:.4),A=j}),this.x=t,r&&(this.going=null)}tread(t){let{ground:e}=this.s;this.x>e.x0&&this.x<e.x1&&this.s.
sound("step",{loud:t,pitch:.8,x:this.x})}async turn(t=-this.dir,e=620){if(t===this.dir)return;let o=3,i=0;await this.s.carry(e,s=>{let r=Math.floor((s*1.1-.05)*o*2);r>i&&r<=o*2&&this.
tread(.3),i=Math.max(i,r);let n=it(Oa(s*1.4)),c=it(Oa(s*1.12-.12));this.turning={yaw:c,face:Math.min(n,c+.38),feet:Sd.map((h,l)=>{let f=Oa(s*1.1-.05)*o-(l<2?0:.5),k=S(Math.floor(f),
0,o-1),d=Oa((f-k)*2);return[(k+it(d))/o,f>0?Gt(d):0]})}}),Object.assign(this,{dir:t,turning:null})}async up(t=240){let{P:e}=this;(e.sit||e.bow||e.hx||e.hy||e.nod||e.wing||e.low||e.
brake||e.jaw)&&await this.to({sit:0,bow:0,low:0,brake:0,hx:0,hy:0,nod:0,wing:0,jaw:0},e.sit?t*1.3:t)}async run(t,{rounds:e=2.7,slide:o=0,heavy:i=!1,eye:s=null}={}){let{s:r}=this,{u:n}=r,
c=t<this.x?-1:1;if(await this.up(180),this.eye=s,await this.go(t-c*o*n,{gait:"gallop",rounds:e,heavy:i,stop:!o}),!o)return;r.sound("scrape",{loud:.5,x:t,pitch:S(31/o,1,1.5)});let h=this.
x,l=this.going,f=0;await r.carry(o*13,k=>{this.x=G(h,t,1-(1-k)**2),this.P.brake=Oa(k*5),this.going=k<.2?{...l,amp:1-k*5}:null,k>f/5&&(f++,this.dust(2))}),this.going=null,await this.
to({brake:0},200)}async flies(t,{out:e=!1,high:o=34,loud:i=.6}={}){let{s,P:r}=this,{u:n}=s,c=this.s.ground.y,h=this.x,l=Math.abs(t-h)/n,f=S(l*4.6,420,2600),k=Math.max(1,Math.round(
f/230)),d=Math.min(1,520/f),u=-1;e&&s.sound("hop",{x:h}),this.going=null,this.flaps=0,await s.carry(f,w=>{let p=e?w:1-w,m=w*k;Math.floor(m)>u&&u<k-1&&(u++,s.sound("flap",{x:this.x,
loud:i,pitch:.75})),this.x=G(h,t,w),this.y=c-n*(o*it(Oa(p/d))+5*Math.sin(m*Math.PI*2-1)*Oa(p/d)),r.wing=.5+.5*Math.cos(m*Math.PI*2),r.fly=Oa(p*f/160),r.nod=(e?.12:-.12)*Oa(p/d)}),Object.
assign(r,{wing:0,fly:0,nod:0}),this.x=t,!e&&(this.y=c,s.sound("thump",{x:t,loud:.8}),this.dust(2))}async jump(t=12,e=340){let{s:o,P:i}=this,s=this.y;await this.to({low:1},110),o.sound(
"hop",{x:this.x}),await o.carry(e,r=>{this.y=s-t*o.u*Gt(r),i.fly=Oa(Math.min(r,1-r)*6),i.low=1-i.fly}),this.y=s,i.fly=0,o.sound("thump",{x:this.x,loud:.5}),this.dust(2),i.low=1,await this.
to({low:0},130)}dust(t){let{s:e}=this,{u:o}=e;for(let i=0;i<t;i++){let s=this.x+this.dir*(i*26-20)*o;s>e.ground.x0&&s<e.ground.x1&&e.bit(s,this.y-2*o,{color:["#b8b0c4","#8f8a9a"][i%
2],size:(3-i%2)*o,ms:460,to:[[-this.dir*(6+4*i)*o,-(4+3*i)*o,.7],[-this.dir*(11+5*i)*o,-(5+3*i)*o,0]]})}}async sit(t=420){let e=this.P.sit;await this.to({sit:1,bow:0,hx:0,hy:0,nod:0},
t),e||this.s.sound("thump",{x:this.x,loud:.3})}leave(){this.gone=!0,this.kept.clear(),this.prop.away(0)}};var Ai=(a,t)=>a+Math.random()*(t-a),oo=(a,t=9)=>{let e=a.pet,o=a.world.together.guests(e,a.asked).filter(i=>i.pet.pack===e.pack).sort((i,s)=>Math.abs(i.pet.x-e.x)-Math.abs(s.pet.x-
e.x)).slice(0,t-1);a.guests.push(...o);for(let i of o)i.pet.part=a;return{all:a.shared?a.shared.cast.map(i=>[e,...o.map(s=>s.pet)].find(s=>s.id===i)).filter(Boolean):[e,...o.map(i=>i.
pet)].sort((i,s)=>i.x-s.x),tell:(i,s,r=6e4)=>i===e?a._(s(i)):o.find(n=>n.pet===i).do(s,r)}},io=async(a,{all:t,tell:e},o,i,s=o/2)=>{let r=a.pet,n=a.u,c=t.length-1,h=(c*o+s*2)*n,l=a.
world.together.stage(r,h),f=Math.min(1,(l.x1-l.x0)/h),k=t.reduce((w,p)=>w+p.x,0)/t.length,d=S(k-c/2*o*n*f,l.x0+s*n*f,l.x1-(s+c*o)*n*f),u=t.map((w,p)=>d+p*o*n*f);return await a.all(
t.map((w,p)=>e(w,async m=>{m!==r&&await m.wait(Ai(80,500)),m.key!==l.key?await m.jump(l,u[p]):await m.walk(u[p]),m.dir=i(p),m.loop(m.pick("quiet"))}))),He(a,d-s*n*f,d+(c*o+s)*n*f),
u},so=(a,t,e)=>({lead:o=>o.pack.id===a,with:(o,i)=>o.pack===i.pack,few:t,mood:1,...e}),fy=a=>{let e=Array(13*a).fill(null);for(let o=0;o<a;o++){let i=6+Math.round(4*(2*Math.abs(o/14%
1-.5)-.5)*Math.min(1,(a-o)/8));for(let[s,r]of[[-2,"#e8912d"],[-1,"#ffd84d"],[0,"#fff6c8"],[1,"#ffd84d"],[2,"#e8912d"]])e[o*13+i+s]=r}return{w:13,h:a,px:e}},cc=class a{constructor(t,e){
Object.assign(this,{s:t,p:e,...a.home(e),dir:e.dir,fly:!1});let{pack:o}=e,i=t.u;this.c=t.prop({w:o.W,h:o.H,px:this.draw()},0,0,"",{of:e}),this.c.el.style.zIndex=1,t.tick(()=>{let s=Math.
floor(Y()/1e3*16);s!==this.f&&(this.f=s,this.c.show(this.draw()));let{x:r}=this,n=this.y+34*i,c=Math.max(0,n-t.ground.y);return this.c.el.style.transform=`translate(${Math.round(r-
o.W/2*i)}px,${Math.round(n-o.H*i)}px)${this.dir>0?" scaleX(-1)":""}`,this.c.el.style.clipPath=c?`inset(0 0 ${c}px)`:"",!0})}static home(t){return{x:t.x-t.dir*7*t.cell,y:t.y-38*t.cell}}draw(){
let{pack:t,wears:e,colour:o}=this.p;return t.draw("bird",this.f||0,{colour:o,outfit:e,fly:this.fly,open:this.open,shadow:!1})}async go(t,e,o=10){let{x:i,y:s}=this,r=typeof t=="func\
tion"?t:()=>t;this.fly=!0,Math.abs(r().x-i)>4&&(this.dir=Math.sign(r().x-i)),await this.s.carry(e,n=>{let{x:c,y:h}=r(),l=it(n);this.x=G(i,c,l),this.y=G(s,h,l)-o*this.s.u*Gt(n),this.
has&&this.has.at(this.x+this.dir*5*this.s.u,this.y+6*this.s.u,Math.max(0,this.y+6*this.s.u-this.s.ground.y))}),this.fly=!1}},Rd={standoff:so("bruno",2,{play:async a=>{let t=oo(a,2),
{all:e,tell:o}=t;await io(a,t,150,s=>s?-1:1,40),await a.wait(500);let i=e.map((s,r)=>o(s,n=>n.play("standoff",{stay:[192,239],weed:!r})));await a.wait(17200);for(let s of e)s.player.
id==="standoff"&&s.player.go(s===e[0]?240:243),await a.wait(420);await a.all(i),await a.all(e.map(s=>o(s,r=>r.act("meet",{rate:1.2}))))}}),bathhouse:so("bruno",3,{play:async a=>{let t=oo(
a,5),{all:e,tell:o}=t,i=a.pet.dir;await io(a,t,80,()=>i,46),i>0&&e.reverse();let s=[];for(let n of e)s.push(o(n,c=>c.play("bath",{stay:[48,95]}))),await a.wait(650);await a.wait(4200);
let r=async(n,c,h)=>{a.says(e[n%e.length],c,1700),await a.wait(h)};await r(1,"Mm.",2600),await r(0,"Mm.",3e3),await r(2,"Mm-hm.",4200),await r(0,"Same time tomorrow?",2600),await r(
1,"Mm.",1900);for(let n of e)n.player.id==="bath"&&n.player.go(),await a.wait(260);await a.all(s)}}),pile:so("bruno",4,{longest:9e4,play:async a=>{let t=oo(a,5),{all:e,tell:o}=t,i=a.
u,s=e.length,r=await io(a,t,66,_=>_<s/2?1:-1,40),n=e[s>>1],c=r[s>>1],h=n.dir,l=[n,...e.filter(_=>_!==n).sort((_,B)=>Math.abs(_.x-c)-Math.abs(B.x-c))],f=22*i,k=n.y,d=new Map,u=0,w=0,
p=!1,m=_=>Math.sin((Y()-w)/260)*u*_*_*1.6*i,y=_=>({x:c+m(_)+h*11*i,y:k-_*f-30*i}),b=(_,B)=>B>2?{x:y(_).x+m(1)*(s-1)*.4,y:y(_).y-s*6*i}:{x:c+m(_)-h*(B*12-1)*i,y:k-_*f-(29-B*B*.7)*i},
g=_=>{let B=new cc(a,_);return d.set(_,B),_.player.bare={nobird:!0},_.loop("quiet"),B};n.row=s+1;let M=s-1,x=[];for(let _=1;_<s;_++){let B=g(l[_-1]);a.sound("tweet",{by:l[_-1],x:B.
x,loud:.5}),B.go({x:B.x-h*(30+_*12)*i,y:k-(_+1)*f-40*i},700).then(()=>B.fly=!0),await a.wait(300);let H=l[_],D=!1;for(x.push(o(H,async X=>{X.row=s+1-_,await oa(X,c,k-_*f,26*i,720),
X.dir=h,X.loop("quiet"),D=!0,await X.every(()=>(X.x=c+m(_),p)),await X.fall((_%2?1:-1)*(70+75*_),-120-50*_),X.loop("idle"),await X.wait(500+150*_),X.row=0}));!D;)await a.wait(50);a.
sound("thump",{x:c,loud:.5}),a.sound("hm",{by:l[_-1],x:c,loud:.5}),await a.wait(500)}let v=g(l[M]),W=[];v.go(b(M,0),200,2);let A=n.pack.thing("yuzu"),O=l.map(_=>d.get(_));for(let[_,
B]of O.entries()){let H=_%2?1:-1,D={x:c+H*(64+8*_)*i,y:k+14*i};await B.go(D,620,4);let X=a.prop(A,D.x,k+30*i,"",{of:l[M]});B.has=X,a.sound("pop",{x:D.x,loud:.5}),await B.go(()=>({x:y(
M).x-B.dir*5*i,y:y(M).y-(_*6+6)*i}),1e3,16),B.has=null;let q={y:X,on:!0};W.push(q),a.tick(()=>(q.on&&X.at(y(M).x+m(1)*_*.4,y(M).y-_*6*i),q.on)),a.sound("thump",{x:c,loud:.3}),w||=Y();
let ot=u;a.carry(500,I=>u=G(ot,(_+1)*.12,I)),B.go(()=>b(M,_),520,8).then(()=>(B.dir=h,B.sits=_)),await a.wait(420)}a.tick(()=>{for(let _ of O)_.sits>=0&&Object.assign(_,b(M,_.sits));
return!p}),await a.wait(900);let R=u;a.sound("creak",{x:c}),a.carry(1800,_=>u=G(R,1.25,it(_))),await a.wait(1900),p=!0;for(let[_,B]of O.entries())B.sits=-1,B.go({x:c+(_-(s-1)/2)*34*
i,y:k-s*f-(32+_%2*14)*i},500).then(()=>B.fly=!0);a.sound("alarm",{by:n,x:c,loud:.6});let j=a.pet.view;W.forEach((_,B)=>{_.on=!1;let H=y(M);a.carry(520+B*60,D=>_.y.at(H.x+(B-1.5)*12*
i*D,G(H.y-B*6*i,j.y0-20*i,it(D)),0,0))}),await a.all(x);let F=[...e].sort((_,B)=>_.x-B.x);a.pet.dir=h,await a.all(F.map((_,B)=>o(_,async H=>{await H.walk(r[B]),H.dir=h,H.loop("idle")}))),
await a.wait(500);let N=[...l].sort((_,B)=>_.x-B.x),C=_=>[_.x+_.dir*11*i,_.y-36*i];for(let[_,B]of N.entries()){let[H,D]=C(B),X=W[_].y;await a.carry(420,q=>X.at(H,G(j.y0-20*i,D,q*q))),
a.sound("pop",{x:H,loud:.6}),await a.wait(160)}await a.wait(1100),await a.all(N.map(async(_,B)=>{await a.wait(B*240);let[H,D]=C(_),X=W[B].y,q=d.get(_),ot=q.go(cc.home(_),700);await a.
carry(380,et=>X.at(G(H,_.x+_.dir*35*i,et),G(D,_.y-2*i,et*et)-6*i*Gt(et))),await ot,q.c.away(0),_.player.bare=null;let I=o(_,et=>et.play("eat-yuzu",{at:84}));X.away(0),await I}));for(let _ of e)
a.world.count(_,"tower")}}),tilt:so("gus",2,{play:async a=>{let t=oo(a,2),{all:e,tell:o}=t,i=a.u,[s,r]=e;await io(a,t,170,d=>d?-1:1,46),a.sound("fanfare",{loud:.5}),await a.all(e.map(
(d,u)=>o(d,w=>w.wait(u*160).then(()=>w.play("enguard")))));for(let d of e)d.loop("guard");a.sound("drumroll",{loud:.4}),await a.wait(1300);for(let d of e)d.loop("charge");let[n,c]=[
s.x,r.x],h=(n+c)/2,l=33*i;await a.carry(Math.max(500,(c-n)/2/i/100*1e3),d=>{s.x=G(n,h-l,d*d),r.x=G(c,h+l,d*d)}),a.sound("clang",{x:h,loud:.9}),a.sound("yelp",{by:s,x:s.x}),a.burst(
h,s.y-24*i,["#fff3c4","#ffd166","#ffffff"],14,26*i,1.6*i),a.react("ouch");let f=e.map((d,u)=>{let w=new Zs(a,d);return w.dir=u?-1:1,w.show(h+(u?14:-14)*i,d.y-24*i,.2),w}),k=f.map((d,u)=>d.
fly(h+(u?41:-41)*i,s.y-2*i,1100,{high:74,a:Math.PI*4}).then(()=>a.sound("clatter",{x:d.x,loud:.6})));await a.all([...k,...e.map((d,u)=>o(d,w=>w.fall((u?1:-1)*230,-260)))]);for(let[
d,u]of e.entries())u.dir=d?-1:1,u.loop("idle");await a.wait(500);for(let d=0;d<6;d++){let u=e[d%2];await o(u,w=>w.play("honk",{rate:1.7+d*.35})),u.loop("idle")}await a.wait(900),await a.
all(e.map((d,u)=>o(d,async w=>{await w.walk(f[u].x-(u?-1:1)*32*i),w.dir=u?-1:1;let p=w.play("picks");await w.wait(460),f[u].hide(),await p,await w.play("sheathe"),w.dir=u?1:-1,await w.
act("snubbed")})))}}),vee:so("gus",3,{play:async a=>{let t=oo(a,7),{all:e,tell:o}=t,i=a.u,s=a.side(200*i),r=await io(a,t,62,()=>s,34),n=e.length,c=e[n>>1],h=[c,...e.filter(W=>W!==c).
sort((W,A)=>Math.abs(W.x-c.x)-Math.abs(A.x-c.x))],l=c.view,f=c.y,k=n>>1,d=Math.max(l.y0+(58+k*20)*i,f-150*i),u=(60+k*44)*i,w=(W,A)=>[-A*Math.ceil(W/2)*44*i,(W%2?-1:1)*Math.ceil(W/2)*
20*i];a.says(c,"Honk.",900,{as:"honk"}),await a.wait(700);let p=c.x,m=f-70*i,y=s,b=!1,g=h.map((W,A)=>o(W,async O=>{await O.wait(A*240),await O.play("takeoff"),O.air=!0,O.on="",O.loop(
"fly");let[R,j]=[O.x,O.y];await O.over(1100,F=>{let[N,C]=w(A,y);O.x=G(R,p+N,it(F)),O.y=G(j,m+C,it(F))}),await O.every(()=>{let[F,N]=w(A,y);return O.x=p+F,O.y=m+N+Math.sin(Y()/300+A)*
1.5*i,O.dir=y,b}),await O.over(900+A*160,((F,N)=>C=>{O.x=G(F,r[e.indexOf(O)],it(C)),O.y=G(N,f,C*C)})(O.x,O.y)),O.land(a.ground,O.x),await O.play("touchdown"),O.loop("idle")}));await a.
wait(1500+n*240);let M=async(W,A,O,R,j)=>{y=j;let F=Math.abs(A-W)/i/165*1e3,N=0;await a.carry(F,C=>{if(p=G(W,A,C),m=G(O,R,it(C)),C*F>300+N*330&&p>l.x0&&p<l.x1){let _=h[N%n];a.sound(
"honk",{by:_,x:_.x,pitch:1.05-N%n*.06,loud:.45}),N++}})},x=l.x0-u,v=l.x1+u;await M(p,s>0?v:x,m,d,s),await a.wait(120),await M(s>0?v:x,s>0?x:v,d,d,-s),await a.wait(120),await M(s>0?
x:v,r[n>>1]-s*60*i,d,f-80*i,s),b=!0,await a.all(g),a.says(c,"Honk.",1e3,{as:"honk"}),await a.wait(1200)}}),heist:so("gus",4,{longest:9e4,play:async a=>{let t=oo(a,5),{all:e,tell:o}=t,
i=a.u,s=a.ground,r=a.pet.x>(s.x0+s.x1)/2?1:-1,n=await io(a,t,58,w=>w%2?1:-1,34),c=r>0?e.at(-1):e[0],h=e.filter(w=>w!==c),l=r>0?s.x1-c.half-4*i:s.x0+c.half+4*i,f=r>0?s.x0+c.half+4*i:
s.x1-c.half-4*i;for(let w of[1,-1,1])e.forEach((p,m)=>p.dir=m%2?w:-w),await a.wait(520);a.says(h[1],"Psst. Now.",1100,{as:"mutter"}),await a.wait(900);let k=new Set,d=!1;for(let[w,
p]of h.entries())o(p,m=>{let y=Y()+w*300;return m.every(()=>(Y()>y&&!k.has(m)&&(y=Y()+Ai(700,1500),m.dir=-m.dir),d))});let u=o(c,async w=>{await w.walk(l,"sneak"),await w.duck(),a.
sound("rummage",{x:l,loud:.5}),a.sound("rustle",{x:l,loud:.5}),w.item="gift",await w.wait(1200),await w.rise(),w.loop("carry",{rate:.01,item:"gift"}),await w.wait(500),await w.walk(
f,"carry"),await w.duck(),w.item=null,await w.wait(700),a.sound("thump",{x:f,loud:.4}),await w.wait(900),await w.rise(),d=!0},6e4);a.tick(()=>{if(d)return!1;if(c.player.id==="carry")
for(let w of h)!k.has(w)&&Math.abs(w.x-c.x)<50*i&&(k.add(w),a.says(w,st(["Nice weather.","I saw nothing.","What goose?","La la la."]),1300,{as:"mutter"}),w.dir=-Math.sign(c.x-w.x)||
1);return!0}),await u,await a.all([o(c,w=>w.walk(r>0?n[0]-58*i:n.at(-1)+58*i,"run")),...h.map(w=>o(w,async p=>void(p.dir=-r)))]),await a.wait(300),a.says(c,"What present?",1300,{as:"\
honk"}),await a.all(e.map((w,p)=>o(w,m=>m.wait(p*140).then(()=>m.act("laugh"in m.pack.states?"laugh":"tickle")))))}}),wall:so("brick",3,{play:async a=>{let t=oo(a,7),{all:e,tell:o}=t,
i=a.u,s=e.length,r=37,n=Math.ceil((Math.sqrt(8*s+1)-1)/2),c=await io(a,t,r,()=>1,40),h=s-n>>1,l=e.slice(h,h+n),f=[...e.slice(0,h),...e.slice(h+n)],k=a.pet.y,d=31*i,u=[l.map((x,v)=>[
x,c[h+v]])];for(;f.length;){let x=u.at(-1),v=f.splice(0,Math.max(1,x.length-1));u.push(v.map((W,A)=>[W,(x[A][1]+(x[A+1]||x[A])[1])/2]))}let w=!1,p=[];for(let[x,v]of u.entries())if(x)
for(let[W,A]of v){let O=!1;for(p.push(o(W,async R=>{await R.walk(S(A,...R.range()),"run").catch(()=>{}),await oa(R,A,k-x*d,22*i,560),R.dir=1,R.loop("stare"),O=!0,await R.every(()=>w),
await R.fall((A<(c[0]+c.at(-1))/2?-1:1)*Ai(140,240),-Ai(180,300)),R.loop("idle")}));!O;)await a.wait(50);a.sound("clang",{by:W,x:A,loud:.5,pitch:.9+x*.1}),await a.wait(260)}for(let[
x]of u[0])x.loop("stare");await a.wait(500),a.says(u.at(-1)[0][0],"Solid.",1300),await a.wait(1900);let m=a.pickOne("sneezes",l),y=o(m,x=>x.play("sneeze",{rate:.8}));await a.wait(900),
w=!0,a.sound("boom",{x:m.x,loud:.6}),a.sound("clatter",{x:m.x,loud:.7}),a.shake(4),a.react("ouch"),await a.all([y,...p]);let b=[...e].sort((x,v)=>x.x-v.x),g=(s-1)/2*52*i+30*i,M=S((c[0]+
c.at(-1))/2,a.ground.x0+g,Math.max(a.ground.x0+g,a.ground.x1-g));await a.all(b.map((x,v)=>o(x,W=>W.walk(S(M+(v-(s-1)/2)*52*i,...W.range())))));for(let x of e)x.dir=Math.sign(m.x-x.
x)||1,x.loop("stare");await a.wait(900),a.says(m,"Sorry.",1500,{as:"sad"}),await a.wait(1500)}}),shimmer:so("rollo",3,{play:async a=>{let t=oo(a,7),{all:e,tell:o}=t,i=a.u,s=e.length,
r=["coral","amber","green","teal","blue","violet","pink"];await io(a,t,72,k=>k<s/2?1:-1,40);let n=!1,c=new Map(e.map(k=>[k,[]]));for(let k of e)o(k,async d=>{d.loop("idle"),await d.
every(()=>{let u=c.get(d),w=u.length?(Y()-u[0].at)/u[0].ms:1;return d.lane=w<1?-u[0].high*i*Gt(w):0,u.length&&w>=1&&u.shift(),n}),d.lane=0});let h=(k,d,u,w,p)=>{k.player.bare=d?{colour:d}:
null,c.get(k).push({at:Y(),ms:w,high:p}),a.sound("pop",{x:k.x,loud:.4,pitch:.8+u*.14})},l=420,f=0;for(let k=0;k<7;k++){let d=k%2?[...e].reverse():e;for(let[u,w]of d.entries())h(w,r[f%
r.length],u,340,9),await a.wait(l);f++,l*=.7,k<3&&await a.wait(l)}e.forEach((k,d)=>h(k,r[Math.round(d/Math.max(1,s-1)*(r.length-1))],d,620,20)),a.sound("tada",{loud:.5});for(let k of e)
a.burst(k.x,k.y-k.high,["#ff7a6b","#ffb84d","#6fd08c","#5aa9f0","#b48cf2"],10,34*i,1.6*i);await a.wait(1900);for(let[k,d]of e.entries())h(d,null,s-k,340,6),await a.wait(150);await a.
wait(400),n=!0,await a.wait(60),await a.all(e.map((k,d)=>o(k,u=>u.wait(d*90).then(()=>u.act("laugh"in u.pack.states?"laugh":"tickle")))))}}),street:so("nook",3,{play:async a=>{let t=oo(
a,8),{all:e,tell:o}=t,i=a.u,s=e.length;await io(a,t,56,()=>1,30);let r=!0,n=new Set,c=e.map(f=>o(f,async k=>{k.loop("evening",{lit:!1}),await k.every(()=>(k.player.bare={lit:n.has(
k)},!r)),k.player.bare=null},6e4));a.shade(.6),a.sound("cricket",{loud:.4});let h=(f,k)=>{k?n.add(f):n.delete(f),a.sound("click",{by:f,x:f.x,loud:.6,pitch:k?1.1:.9})};await a.wait(
1300);for(let f of e)h(f,!0),await a.wait(480);await a.wait(700);let l=a.pickOne("last",e);a.says(e[0],"Evening.",1200,{as:"hm"}),await a.wait(1300),a.says(e.at(-1),"Evening.",1200,
{as:"hm"}),await a.wait(1500),a.sound("yawn",{by:e[s>>1],x:e[s>>1].x}),await a.wait(900);for(let f of e)f!==l&&(h(f,!1),await a.wait(520));a.sound("cricket",{loud:.4}),await a.wait(
1600),a.says(e.find(f=>f!==l),"Psst. Your light.",1500,{as:"grumble"}),await a.wait(1700),h(l,!1),await a.wait(1300),a.shade(0),r=!1,await a.all(c),await a.all(e.map((f,k)=>o(f,d=>d.
wait(k*120).then(()=>d.act("waking")))))}}),tempest:so("nimbo",3,{play:async a=>{let t=oo(a,6),{all:e,tell:o}=t,i=a.u,s=e.length,r=await io(a,t,62,()=>1,40),n=(r[0]+r.at(-1))/2,c=a.
pet.y,h=a.pet.view,l=Math.min(96,(c-h.y0)/i-62),f="up",k=!1,d=e.map((p,m)=>o(p,async y=>{let b=(m-(s-1)/2)*27*i,g=(m%2?12:0)*i;y.row=m%2?1:2,y.air=!0,y.on="",y.loop("pour"),a.sound(
"wisp",{by:y,x:y.x,loud:.5}),await y.over(1500+m*120,((M,x)=>v=>{y.x=G(M,n+b,it(v)),y.y=G(x,c-l*i-g,it(v))})(y.x,y.y)),await y.every(()=>{let M=Y()/420;return y.x=n+b+Math.sin(M)*2*
i,y.y=c-l*i-g+Math.sin(M*1.3+m)*1.2*i,k!==(y.player.id==="storm")&&y.loop(k?"storm":"pour",{high:!0}),f==="down"}),y.loop("pour"),await y.over(1300+m*120,((M,x)=>v=>{y.x=G(M,r[m],it(
v)),y.y=G(x,c,it(v))})(y.x,y.y)),y.land(a.ground,y.x),y.row=0,y.loop("idle")},6e4));await a.wait(1900+s*120),a.shade(.35);let u=Math.max(150*i,(r.at(-1)-r[0])*1.1),w=p=>{for(let m=0;m<
p;m++)a.bit(n+Ai(-.5,.5)*u,c-(l+Ai(0,10))*i,{color:st(["#7fc4ff","#a8dcff","#5aa6ee"]),size:1.6*i,to:[[-6*i,l*i,.9]],ms:Ai(420,640),easing:"ease-in"})};a.sound("rain",{by:a.pet,x:n,
loud:.6});for(let p=0;p<9;p++)w(3+p*1.5),await a.wait(150);a.react("warn"),k=!0;for(let p=0;p<3;p++){let m=n+Ai(-.35,.35)*u,y=a.prop(fy(Math.round(l)-4),m,c);a.sound("zap",{by:a.pet,
x:m,loud:.6}),a.burst(m,c-2*i,["#fff3a8","#ffd84d"],8,16*i,1.4*i),w(8),await a.wait(170),y.away(120),await a.wait(230),a.sound("thunder",{by:a.pet,x:m,loud:.7}),a.shake(3),a.react(
"ouch",{most:2});for(let b=0;b<7;b++)w(15),await a.wait(130)}k=!1;for(let p=8;p>0;p--)w(p),await a.wait(150);a.shade(0),f="down",await a.all(d),a.sound("tada",{loud:.4}),await a.all(
e.map((p,m)=>o(p,y=>y.wait(m*110).then(()=>y.act("party",{rate:1.2})))))}}),fountains:so("moby",3,{play:async a=>{let t=oo(a,6),{all:e,tell:o}=t,i=e.length;await io(a,t,78,()=>a.pet.
dir,44),a.sound("fanfare",{loud:.4}),await a.wait(900);let s=(l,f=1.25)=>o(l,k=>k.play("spout",{at:10,rate:f}).then(()=>k.loop("idle"))),r=async(l,f,k)=>{let d=[];for(let[u,w]of l.
entries())d.push(s(w,k)),u<l.length-1&&await a.wait(f);await a.all(d)};await r(e,520,1.3),await r([...e].reverse(),380,1.5);let n=(i-1)/2,c=[...new Set(e.map((l,f)=>Math.abs(f-n)))].
sort((l,f)=>f-l);for(let l of c){let f=e.filter((k,d)=>Math.abs(d-n)===l).map(k=>s(k,1.7));await a.wait(1250),l===c.at(-1)&&await a.all(f)}a.sound("drumroll",{loud:.4}),await a.wait(
900);let h=e.map(l=>o(l,f=>f.play("spout",{at:10,rate:.8,big:1.45}).then(()=>f.loop("idle"))));await a.wait(500),a.sound("tada",{loud:.6}),a.react("gotcha"),await a.all(h),await a.
all(e.map((l,f)=>o(l,k=>k.wait(f*90).then(()=>k.act("party",{rate:1.2})))))}}),taller:so("cobble",2,{longest:9e4,play:async a=>{let t=oo(a,4),{all:e,tell:o}=t,i=e.length,s=Math.ceil(
i/2);await io(a,t,58,f=>f<s?1:-1,34),a.shade(.5);let r=null,n=0,c=!1,h=e[s-1],l=e.map(f=>o(f,async k=>{k.player.bare={hush:!0,cold:k!==h},k.loop("tale"),await k.every(()=>{let d=r!==
k;return(k.player.bare?.hush!==d||k.player.bare?.big!==n)&&(k.player.bare={hush:d,big:n,cold:k!==h}),c}),k.player.bare=null},8e4));a.sound("fire",{x:h.x,loud:.5}),await a.wait(1500);
for(let f=0;f<4;f++)r=e[f%i],n=f,a.says(r,["I met a dragon once. THIS big.","Mine was as big as a house.","Mine ate the house.","Mine ate yours."][f],2300,{as:f%2?"grunt":"hello",pitch:1-
f*.05}),await a.wait(2700);r=null,await a.wait(1300),a.says(e[0],"It was a small house.",2e3,{as:"mutter"}),await a.wait(2300),a.shade(0),c=!0,await a.all(l),await a.all(e.map((f,k)=>o(
f,d=>d.wait(k*100).then(()=>d.act("laugh"in d.pack.states?"laugh":"tickle")))))}})};var oi=(a,t)=>a+Math.random()*(t-a),no=(a,t)=>!!a.pack.states[t],an=a=>a.pack.heavy||0;var Cd=a=>a.pack.moves.flee||a.pack.moves.run||a.pack.moves.walk,lc=a=>a.pack.moves.sneak||a.pack.moves.walk,Si=(a,t,e=.95)=>(a.half+t.half)*e,ro=(a,t)=>{a.dir=t<a.x?-1:1},Js=a=>a.
act(no(a,"snubbed")?"snubbed":"failed",{rate:1.2}),qh=async(a,t,e,o)=>{t.dir=e,t.loop(t.pick("quiet"));for(let i=0;i<o;i+=380)a.bit(t.x+t.dir*t.half*.8,t.y-t.high,{text:st(["♪","\
♫"]),color:st(["#ffd45e","#6cc4ec","#ff7f8f"]),size:12+4*a.u,ms:1e3,to:[[t.dir*6*a.u,-12*a.u,1],[t.dir*14*a.u,-28*a.u,0]]}),await a.wait(Math.min(380,o-i))},hc=(a,[t,e])=>a.x-t>e-
a.x?-1:1,Id={block:{lead:a=>no(a,"block")&&!!a.pack.pranks?.block,mood:-1,play:async(a,t)=>{let e=a.pet,o=a.u,[i]=a.invite(!0,t),[s,r]=e.range();if(!i)return;let n=t.x<e.x?1:-1,c=Math.
min((r-s)/2,130*o),h=S(e.x,s+c,r-c),l=h-n*c,f=t.half+30*o;He(a,Math.min(l-n*t.half,h+n*c),Math.max(l-n*t.half,h+n*c));let k=h-n*(f+44*o),d=i.do(y=>va(y,a,S(y.x,Math.min(l,k),Math.max(
l,k))));if(await a.walk(h,"run"),e.dir=-n,e.loop(e.pick("quiet")),await a._(d),await a._(i.do(y=>y.walk(h-n*(f+22*o)))),e.loop(e.pick("block")),await a._(i.do(y=>y.walk(h-n*f))),!i.
here)return;if(i.do(y=>(y.dir=n,y.loop(y.pick("waiting")))),await a.wait(900),a.say("No.",1400),a.shot([e,t]),await a.wait(1200),a.endShot(),an(t)>an(e)){let y=h+n*Math.max(0,c-e.half),
b={...t.pack.moves.walk,rate:.7};e.loop(no(e,"unmoved")?e.pick("unmoved"):e.idle());let g=!0,M=i.do(x=>x.stride(y-n*Si(e,t,1.12),b).then(()=>g=!1),12e3);await a._(de(e,()=>(e.x=S(n>
0?Math.max(e.x,t.x+Si(e,t,1.12)):Math.min(e.x,t.x-Si(e,t,1.12)),s,r),Math.random()<.25&&a.bit(e.x+n*e.half*.6,e.y,{color:"#cfc8d4",size:3*o,to:[[n*8*o,-6*o,0]],ms:400}),!g||!i.here),
12e3)),await a._(M),i.do(x=>x.act("done",{rate:1.3})),await a._(e.act("failed"));return}let u=e.pack.anims.tall?"tall":e.pick("block"),w=i.do(async y=>{await y.walk(h-n*(f+26*o)),y.
dir=n,y.loop(y.idle()),await y.wait(450)});if(await a._(w),!i.here)return;let p=a.play(u),m=i.do(async y=>{await y.wait(260);let b=y.x,g=y.y;y.air=!0,y.on="",y.loop(y.pick("leap")),
await y.over(430,M=>{y.x=G(b,h-n*Si(e,t,.8),M),y.y=g-46*o*Math.sin(M*Math.PI/2)}),a.burst(y.x+n*y.half/2,y.y-y.high/2,["#ffd45e","#ffffff"],10,34*o,2*o),y.on=a.ground.key,await y.fall(
-n*150,-120,a.ground.key),await y.act("failed",{rate:1.2})},14e3);await a._(p),e.dir=-n,e.loop(e.pick("block")),await a._(m),i.here&&i.do(y=>y.walk(l-n*40*o)),await a.wait(700),await a.
walk(h+n*oi(50,110)*o)}},unplug:{lead:a=>no(a,"snip")&&!!a.pack.pranks?.unplug,with:a=>!!a.pack.charges,mood:-2,play:async(a,t)=>{let e=a.pet,o=a.u,i=t.pack.charges,[s]=a.invite(!0,
t),[r,n]=e.range();if(!s)return;let c=hc(t,[r,n]),h=i.at*t.cell,l=h+30*o,f=l+40*o,k=S(t.x,c>0?r:Math.min(n,r+f),c>0?Math.max(r,n-f):n);He(a,Math.min(k-c*t.half,k+c*f),Math.max(k-c*
t.half,k+c*f));let d=.8,u=D=>D/t.pack.fps(i.play)/d*1e3,w=e.pick("snip"),p=S(k+c*f,r,n),m=0,y=!1,b=!1,g=s.do(async D=>{if(D.key!==e.key&&await D.jump(e.ground,k),await D.walk(k),D.
dir=c,D.loop(D.idle()),await de(D,()=>Math.abs(e.x-p)<70*o&&!e.air,6e3),m=Y(),D.play(i.play,{rate:d}),await de(D,()=>y||Y()-m>u(i.to),2e4),!y){b=!0;return}await D.play(i.cut,{skip:!0,
rate:1.6}),ro(D,e.x)},4e4);if(Math.abs(e.x-p)>5&&((e.x-t.x)*c<0?await a.jump(a.ground,p,{high:t.high+20*o}):await a.walk(p,"run")),await a._(de(e,()=>m||!s.here,9e3)),!s.here)return;
let M=1600;await qh(a,e,c,Math.max(400,u(i.from)-(Y()-m)-M)),e.dir=-c,e.loop(lc(e).id,{rate:2});let[x,v]=[e.x,S(k+c*l,r,n)];await a.carry(M,D=>e.x=G(x,v,D)),e.loop(e.idle()),await a.
_(de(e,()=>Y()-m>u(i.from+4),3e3));let W=a.play(w);if(await a.wait(17/e.pack.fps(w)*1e3),!s.here)return;if(b){await a._(W),await a._(Js(e));return}y=!0;let A=t.pack.thing(i.item),O=a.
prop(A,k+c*h,a.ground.y,"pxm-front"),R=(D,X,q=0)=>{O.el.style.transformOrigin="50% 100%",O.el.style.transform=`translate(${ae(D-A.w*o/2)}px,${ae(X-A.h*o)}px) rotate(${q}rad) scaleX\
(${t.pack.faces*c})`},j=null,F=0,N=[k+c*h,a.ground.y],C=[...N];R(...N),a.tick(()=>{if(j){Zo(O.el,j),F=Math.min(1,F+.05);let D=it(F);N=[G(C[0],j.x+j.dir*(j.half+5*o),D),G(C[1],j.y-j.
pack.body.h*j.cell*.2,D)]}return R(...N),!0}),a.burst(k+c*(h-10*o),a.ground.y-5*o,["#ffe168","#ffffff"],12,30*o,2*o),a.shot([e,t],O),await a._(W);let _=a.play(w,{rate:1.3});if(await a.
wait(24/e.pack.fps(w)/1.3*1e3),j=e,await a._(_),a.endShot(),await a._(e.stride(S(k+c*(f+30*o),r,n),{...e.pack.moves.walk,rate:1.5})),e.dir=-c,e.loop(e.idle()),await a._(g),!s.here)
return O.away();await a._(s.do(async D=>{await D.walk(e.x-c*(Si(e,D)+34*o),"run"),ro(D,e.x),await D.act(no(D,"shout")?"shout":"kick",{rate:1.2}),D.loop(D.pick("waiting"))})),a.say(
"It was blinking.",1700),await a.wait(1400);let B=[t.x+c*t.apart(i.item),a.ground.y];a.play(w,{rate:1.6}),await a.wait(14/e.pack.fps(w)/1.6*1e3),j=null;let H=[...N];await a.carry(480,
D=>{N=[G(H[0],B[0],D),G(H[1],B[1],D)-34*o*Gt(D)]}),await a._(s.do(async D=>{ro(D,B[0]);let X=D.pick("take"),q=D.play(X,{item:i.item});await D.wait(60),O.away(0),await q})),s.do(D=>Js(
D)),await a._(e.act("done"))}},soak:{lead:a=>no(a,"pour")&&!!a.pack.pranks?.soak,mood:-2,play:async(a,t)=>{let e=a.pet,o=a.u,[i]=a.invite(!0,t),s=!!t.pack.loves?.includes("rain"),r=s||
no(t,"wet");if(!i)return;t.key!==e.key&&await a._(i.do(x=>x.jump(e.ground,x.x)));let[n,c]=t.range();r&&He(a,t.x-t.half,t.x+t.half);let h=!1,l=!1,f=!1,k=i.do(async x=>{if(x.loop(x.idle()),
await de(x,()=>h||f,8e3),await x.wait(500),s){x.loop(x.pick("party")),await de(x,()=>f,12e3);return}if(r){x.loop(x.pick("unmoved"in x.pack.states?"unmoved":"quiet")),await x.wait(1500),
await x.act("wet"),l=!0;return}await x.act("scared",{rate:1.4});let v=hc(x,[n,c]);for(let W=0;W<2;W++,v=-v)await x.stride(S(x.x+v*oi(130,190)*o,n,c),Cd(x)),x.loop(x.pick("quiet")),
await x.wait(700);l=!0,await x.act("failed",{rate:1.1})},3e4),d=()=>Math.max(e.high+4*o,t.y-t.high-20*o),[u,w]=[e.x,e.y];ro(e,t.x),e.air=!0,e.on="",e.loop(e.pack.moves.fly?.id||e.pick(
"leap")),await a.carry(1100,x=>{let v=it(x);e.x=G(u,t.x,v),e.y=G(w,d(),Math.min(1,v*1.25))}),e.loop(e.pick("pour")),a.every(45,()=>{if(!h||f)return;let x=e.x+oi(-.7,.7)*e.half,v=Math.
abs(x-t.x)<t.half*.9,W=v&&!t.air?t.y-t.high*oi(.75,.95):a.ground.y;a.bit(x,e.y-2*o,{color:st(["#5bb8ff","#8fd4ff","#3f8fe0"]),size:2*o,ms:330,to:[[0,W-e.y,1]],easing:"ease-in"}),Math.
random()<.4&&a.bit(x,W,{color:"#c8ecff",size:1.6*o,delay:330,ms:220,to:[[oi(-6,6)*o,-5*o,0]]})}),h=!0,a.shotWhile(()=>!f&&Math.abs(e.x-t.x)<t.half*.6,[e,t]);let p=Y(),m=s?3600:15e3;
await a._(e.each(x=>(e.x+=(t.x-e.x)*(1-.86**Math.min(x,4)),e.y+=(d()-e.y)*.12,!i.here||Y()-p>m||l&&Y()-p>2600))),s||await a.wait(500),f=!0;let y=hc(t,[n,c]),[b,g,M]=[e.x,e.y,S(t.x+
y*Si(e,t,1.4),n,c)];e.dir=y,e.loop(e.pack.moves.fly?.id||e.pick("leap")),await a.carry(800,x=>{e.x=G(b,M,Math.min(1,it(x)*1.3)),e.y=G(g,a.ground.y,it(x)**2)}),e.land(a.ground,M),e.
loop(e.idle()),ro(e,t.x),s?(i.do(x=>(ro(x,e.x),x.act("done"))),await a.wait(600),await a._(Js(e))):(i.do(x=>(ro(x,e.x),Js(x))),await a._(e.act("done"))),await a._(k)}},shock:{lead:a=>!!a.
pack.pranks?.shock&&no(a,"kick"),mood:-2,play:async(a,t)=>{let e=a.pet,o=a.u,[i]=a.invite(!0,t),[s,r]=e.range();if(!i)return;t.key!==e.key&&await a._(i.do(p=>p.jump(e.ground,p.x)));
let n=e.x<t.x?-1:1,c=t.half*.6+40*o,h=t.x+n*c<s||t.x+n*c>r?-n:n,l=S(t.x+h*c,s,r);He(a,Math.min(t.x-h*t.half,l+h*60*o),Math.max(t.x-h*t.half,l+h*60*o)),i.do(p=>(p.dir=-h,p.loop(p.idle()))),
h!==n?await a.jump(a.ground,S(l+h*60*o,s,r),{high:t.high+20*o}):await a.walk(S(l+h*60*o,s,r)),e.dir=h,a.every(170,()=>{f&&a.bit(e.x+oi(-1,1)*e.half,e.y-oi(.2,1)*e.high,{color:st(["\
#ffe168","#ffffff"]),size:2*o,ms:260,to:[[oi(-7,7)*o,oi(-7,7)*o,0]]})});let f=!0;await a.play(e.pack.anims.fluff?"fluff":e.pick("tickle"),{rate:2.2}),await a._(e.stride(l,{...lc(e),
rate:1.8})),ro(e,t.x);let k=i.do(async p=>{ro(p,e.x),await p.act("hello",{rate:1.4})});await a._(k);let d=async()=>{let p=e.pick("kick"),m=a.play(p);return await a.wait(13/e.pack.fps(
p)*1e3),m},u=d();if(await a.wait(13/e.pack.fps(e.pick("kick"))*1e3),f=!1,!i.here)return;if(t.pack.insulated){a.shot([e,t]),a.wait(900).then(()=>a.endShot()),i.do(p=>p.loop(no(p,"un\
moved")?p.pick("unmoved"):p.pick("quiet"))),await a._(u),await a.wait(700),await a._(d()),await a.wait(900),e.loop(e.pick("thinking")),await a.wait(1100),a.burst(e.x,e.y-e.high*.4,
["#ffe168","#ffffff"],18,44*o,2*o),await a._(e.fall(0,-520)),await a._(e.act("failed",{rate:1.1}));return}a.burst(t.x,t.y-t.high*.5,["#ffe168","#ffffff"],18,48*o,2*o),a.shot([e,t]),
a.wait(420).then(()=>a.endShot());let w=i.do(async p=>{await p.fall(-h*60,-640),await p.act("scared",{rate:1.3}),ro(p,e.x),await Js(p)},14e3);await a._(u),await a._(e.act("done",{rate:1.1})),
e.loop(e.idle()),await a._(w)}},behind:{lead:a=>an(a)<.5,mood:-1,play:async(a,t)=>{let e=a.pet,o=a.u,[i]=a.invite(!0,t),[s,r]=e.range();if(!i)return;t.key!==e.key&&await a._(i.do(l=>l.
jump(e.ground,l.x)));let n=t.half+Math.max(e.half,e.reach)+10*o,c=S(t.x,s+n,Math.max(s+n,r-n)),h=e.x<c?-1:1;He(a,c-n-e.half,c+n+e.half),await a._(i.do(async l=>{await l.walk(c),l.dir=
-h,l.loop(l.idle())})),await a.walk(S(c+h*(n+30*o),s,r)),await a._(e.stride(S(c+h*n,s,r),{...lc(e),rate:1.6}));for(let l=0;l<3&&i.here;l++){ro(e,t.x),e.loop(e.idle()),await a.wait(
450);let f=e.x,k=a.carry(420,w=>e.x=f-h*14*o*Gt(w));await a.wait(200);let d=t.x+h*t.half*.7;if(a.burst(d,t.y-t.pack.body.h*t.cell*.5,["#ffffff"],5,14*o,2*o),l===2){i.do(w=>(w.dir=h,
w.loop(w.pick(no(w,"unmoved")?"unmoved":"quiet")))),await a._(k);break}await a._(k);let u=h;i.do(async w=>{w.loop(w.idle()),await w.wait(330),w.dir=u,a.says(w,"?",1e3),w.loop(w.pick(
"thinking"))}),await a.jump(a.ground,S(c-h*n,s,r),{high:t.high+14*o}),h=-h,a.shot([e,t]),await qh(a,e,h,900),a.endShot()}i.here&&(e.dir=-h,a.says(e,"!",1e3),await a._(e.act("scared",
{rate:1.3})),i.do(async l=>{await l.act(no(l,"shout")?"shout":"kick",{rate:1.3}),await l.act("done",{rate:1.3})}),await a.wait(500),await a._(e.stride(S(e.x+h*120*o,s,r),Cd(e))),await a.
_(e.act("done",{rate:1.2})))}},shove:{lead:()=>!0,mood:-2,play:async(a,t)=>{let e=a.pet,o=a.u,[i]=a.invite(!0,t),[s,r]=e.range();if(!i)return;t.key!==e.key&&await a._(i.do(p=>p.jump(
e.ground,p.x)));let n=hc(t,[s,r]),c=Math.min(132*o,Math.abs((n>0?r:s)-t.x)-e.half),h=Si(e,t,1.04),l=an(t)>an(e)+.2,f=S(t.x,s+(n>0?h:0),r-(n>0?0:h));He(a,Math.min(f-n*(h+e.half),f+n*
(c+h)),Math.max(f-n*(h+e.half),f+n*(c+h))),await a._(i.do(async p=>{await p.walk(f),p.dir=n,p.loop(p.idle())}));let k=()=>t.x-n*h;(t.x-e.x)*n<0?await a.jump(a.ground,k(),{high:t.high+
16*o}):await a.walk(k());let d=async(p,m)=>{let y=t.x;e.dir=n,e.loop(e.pack.moves.walk.id,{rate:1.2}),a.shot([e,t]),a.wait(p).then(()=>a.endShot()),await a.carry(p,b=>{i.here&&(t.x=
S(y+n*m*it(b),s,r),e.x=S(k(),s,r),Math.random()<.3&&a.bit(m?t.x+n*t.half*.7:e.x-n*e.half*.6,e.y,{color:"#cfc8d4",size:3*o,ms:380,to:[[-n*8*o,-7*o,0]]}))})};if(l){i.do(p=>p.loop(p.pick(
no(p,"unmoved")?"unmoved":"quiet"))),await d(1700,0),i.do(p=>(p.dir=-n,p.loop(p.pick("quiet")))),e.loop(e.pick("quiet")),await a.wait(900),await d(1300,0),await a._(e.act("failed")),
i.do(p=>p.act("done",{rate:1.3})),await a.wait(1200);return}for(let p=0;p<2&&i.here;p++)await d(700,c/3),i.do(async m=>{await m.wait(250),m.dir=-n,p&&a.says(m,"?",1e3),m.loop(m.pick(
"quiet")),await m.wait(1e3),m.dir=n,m.loop(m.idle())}),await a._(e.stride(S(e.x-n*30*o,s,r),{...e.pack.moves.walk,rate:1.6})),await qh(a,e,-n,900),await a._(e.stride(S(k(),s,r),{...lc(
e),rate:2}));if(!i.here)return;let u=i.do(async p=>{await p.jump(a.ground,S(e.x-n*Si(e,p,1.3),s,r),{high:e.high+18*o}),ro(p,e.x),p.loop(p.idle())});await a.wait(180);let w=e.x;a.carry(
700,p=>e.x=S(w+n*54*o*it(p),s,r)),e.dir=n,await a._(e.act("slip")),await a._(u),i.do(p=>p.act("done",{rate:1.1})),await a._(Js(e))}}};var Pa=(a,t)=>a+Math.random()*(t-a),$d=(a,t)=>!!a.pack.states[t],Nd=a=>a.pack.moves.flee||a.pack.moves.run||a.pack.moves.walk,Td=(a,t)=>a.pack.total(t)/a.pack.fps(t),hs=(a,t,e=1)=>(a.
half+t.half)*e,Ze=(a,t)=>{a.dir=t<a.x?-1:1},tf=a=>a.act($d(a,"snubbed")?"snubbed":"failed",{rate:1.2}),ky=(a,t=a.x)=>{let[e,o]=a.range();return t-e>o-t?-1:1},ef=(a,t,e,o=0)=>{let[i,
s]=a.range(),r=o||ky(a),n=Math.max(0,s-i-e)/2,[c,h]=r>0?[i,Math.max(i,s-e)]:[Math.min(s,i+e),s],l=Math.min(n,60*a.world.unit);return[r,S(a.x,c+Math.min(l,(h-c)/2),h-Math.min(l,(h-c)/
2))]},Ld=(a,t,e,o,i="#ffd23f",s=15,r=900)=>a.bit(t,e,{text:o,color:i,size:s,ms:r,to:[[0,-8,1],[0,-10,1],[0,-14,0]]}),dy=a=>[a.x,a.y-a.high-14*a.world.unit],af=(a,t,e,o=1,i=["#fffff\
f","#e4d3ff","#b496f5"])=>{a.world.sounds.effect("pop",{x:t});for(let s=0;s<22;s++)a.bit(t+Pa(-9,9)*a.u*o,e+Pa(-9,9)*a.u*o,{color:st(i),size:Pa(4,9)*a.u,ms:Pa(420,800),to:[[Pa(-20,
20)*a.u*o,Pa(-22,8)*a.u*o,0]]})},Bi=(a,t,e,o=e.cell)=>{let i=a.prop(t,-999,-999,"",{cell:o}),s={x:-999,y:-999,turn:0,flip:!1,over:!1,size:1,by:e,pic:t,k:o,el:i.el,away:r=>(s.gone=!0,
i.away(r))};return a.tick(()=>s.gone?!1:(s.follow?.(),s.by&&Zo(i.el,s.by),i.el.style.transformOrigin="50% 100%",i.el.style.transform=`translate(${ae(s.x-t.w*o/2)}px,${ae(s.y-t.h*o)}\
px) rotate(${s.turn}rad) scale(${s.flip?-s.size:s.size},${s.size})${s.over?" translateY(-100%) scaleY(-1)":""}`,!0)),s},Gd=(a,t)=>{let[e,o,i,s]=[a.W,a.H,0,0];for(let r of t)r.forEach(
(n,c)=>{if(!n)return;let h=c%a.W,l=Math.floor(c/a.W);[e,o,i,s]=[Math.min(e,h),Math.min(o,l),Math.max(i,h),Math.max(s,l)]});return[e,o,i-e+1,s-o+1]},Dd=(a,t)=>{let e=t.pack,{id:o,without:i}=e.
rider,s=e.dress(t.wears,t.colour),r={...s,shadow:!1},n=e.states.idle[0],c=e.draw(n,0,r),h=e.draw(n,0,{...r,[i]:1}),[l,f,k,d]=Gd(e,[c.map((W,A)=>W!==h[A]&&(W||h[A]))]),[u,w,p,m]=Gd(
e,[0,2,4].flatMap(W=>[e.draw(o,W,{...r,fly:1}),e.draw(o,W,{...r,open:1,eye:"mad"})])),y=W=>e.draw(o,Math.floor(Y()/60),{...r,...W}).filter((A,O)=>{let R=O%e.W,j=Math.floor(O/e.W);return R>=
u&&R<u+p&&j>=w&&j<w+m}),b=()=>[t.x+Oo(t)*(l+k/2-e.feet.x)*t.cell,t.y-(e.feet.y-f-d)*t.cell],g=Bi(a,{w:p,h:m,px:y({})},t),M=e.faces||1;Object.assign(g,{dir:t.dir,fly:0,eye:"open",open:0}),
[g.x,g.y]=b();let x=W=>{t.player.dress=W?{...e.dress(t.wears,t.colour),[i]:1}:e.dress(t.wears,t.colour),t.player.redraw=!0};x(!0),a.risks.push(()=>x(!1));let v="";return a.tick(()=>{
if(g.gone)return!1;g.flip=g.dir!==M;let W=[g.fly&&Math.floor(Y()/60),g.eye,g.open].join();return W!==v&&(v=W,Me(g.el,p,m,y({fly:g.fly,eye:g.eye,open:g.open}))),!0}),g.to=async(W,A=500,O=14)=>{
A>250&&a.sound("flap",{x:g.x,loud:.5});let R=typeof W=="function"?W:()=>W,[j,F]=[g.x,g.y];g.fly=1,Math.abs(R()[0]-j)>4&&(g.dir=R()[0]<j?-1:1),await a.carry(A,N=>{let[C,_]=R(),B=it(
N);g.x=G(j,C,B),g.y=G(F,_,B)-O*a.u*Gt(N)})},g.tweet=(W="TWEET!")=>{g.open=1,a.sound(W==="♪"?"song":"alarm",{x:g.x,by:t}),W==="Mine!"?a.says({get x(){return g.x},get y(){return g.
y-m*t.cell}},W,1100):Ld(a,g.x,g.y-m*t.cell-6*a.u,W),a.wait(420).then(()=>g.open=0)},g.back=async()=>{g.eye="open",await g.to(b,700,22),x(!1),g.away(0)},g},Pd=async(a,t,e,o)=>{let[i,
s]=e();t.dir=o,t.eye="mad",await t.to([i-o*16*a.u,s-8*a.u],200,0),t.dir=o,await t.to(e,110,0),a.world.sounds.effect("knock",{x:i}),a.burst(i+o*5*a.u,s-6*a.u,["#ffd23f","#ffffff"],7,
16*a.u,2*a.u)},Yd=a=>{let t=a.wears;(!Yh(a)||!q0(a))&&(t=st(cs(a)));let e=Hh(a,t);return{on:t,bare:e,hat:tc(a,t,e),wear:o=>a.costume(o===a.wears?void 0:o)}},qs=(a,t)=>[a.x+Oo(a)*t.
dx*a.cell,a.y-t.dy*a.cell],uy=Lo({o:"#5a2410",a:"#ff9a3d",b:"#e8702a",c:"#ffc27a"},".....oooo","..oooaaab","ooaacabab","oaaaababb",".oobaaabb","...oooooo"),wy=["#ffe168","#ff9a3d",
"#ffffff","#c39bff"],Hd={tiny:async(a,t)=>{a.sound("slide",{x:t.x});for(let e of[.7,1.1,.5,.8,.36])t.size=e,await t.wait(90);return t.act("scared",{rate:1.4}).then(()=>t.size<1&&t.
loop(t.pick("scared"))),async()=>{a.sound("whistle",{x:t.x});for(let e of[.6,.45,.85,.7,1.15,1])t.size=e,await t.wait(80)}},float:async(a,t)=>{let e=t.y;t.air=!0,t.on="",t.loop(t.pick(
"scared")),a.sound("ufo",{x:t.x});let o=0,i=!0;t.over(900,r=>o=it(r));let s=Y();return t.every(()=>(i&&(t.y=e-o*(46+5*Math.sin((Y()-s)/330))*a.u),!i)),await t.wait(900),async()=>{i=
!1,await t.fall(0,0)}},carrot:async(a,t)=>{let e=Bi(a,uy,t,a.u*1.15);return e.follow=()=>{let[o,i]=Xe(t);e.flip=t.dir>0,e.x=o+t.dir*5*a.u,e.y=i},e.size=0,a.sound("boing",{x:t.x}),await t.
over(260,o=>e.size=1.5*Gt(o*.7)),e.size=1.2,t.act("scared",{rate:1.4}).then(()=>t.loop(t.pick("thinking"))),async()=>e.away(0)}},Fd={peck:{lead:a=>!!a.pack.pranks?.peck&&!!a.pack.rider,
mood:-1,play:async(a,t)=>{let e=a.pet,o=a.u,[i]=a.invite(!0,t);if(!i)return;let[s,r]=e.range(),n=t.x<e.x?-1:1,c=hs(e,t,1.3),h=S(e.x,s+(n<0?c:0),Math.max(s,r-(n>0?c:0)));He(a,h-e.half-
(n<0?t.half*2:0),h+e.half+(n>0?t.half*2:0));let l=i.do(async y=>{await va(y,a,S(h+n*c,...y.range()),"walk"),Ze(y,h),await y.act("hello",{rate:1.3}),y.loop(y.pick("quiet"))});await a.
walk(h),Ze(e,t.x),e.loop("idle"in e.pack.anims?"idle":e.idle()),await a._(l);let f=Dd(a,e),k=()=>[t.x-Math.sign(t.x-f.x||1)*t.half*.5,t.y-t.high*.8];f.eye="mad",await f.to([f.x,f.y-
16*o],350,0),await f.to([t.x-n*(t.half+12*o),t.y-t.high*.95],420,6),f.dir=n,f.tweet(),await a.wait(900),f.tweet(),await a.wait(700),a.eyes=()=>t.x,a.react("notice"),await Pd(a,f,k,
n),i.do(y=>y.loop(y.pick("scared"))),await Pd(a,f,k,n);let d=!0,u=i.do(async y=>{let b=n;for(let g=0;g<3;g++){let[M,x]=y.range(),v=b>0?x:M;g&&await y.jump(y.ground,S(y.x+b*70*o,M,x),
{high:34*o}),(e.x-y.x)*b>0&&(await y.stride(e.x-b*hs(e,y,1.25),Nd(y)),await y.jump(y.ground,S(e.x+b*hs(e,y,1.25),M,x),{high:e.high+16*o})),await y.stride(v,Nd(y)),b=-b}Ze(y,e.x),y.
loop(y.pick("scared"))},22e3);u.then(()=>d=!1),f.fly=1;let w=Y()+300,p=()=>[t.x-t.dir*(t.half*.6+7*o),t.y-t.high*.95];a.tick(()=>{if(!d)return!1;let[y,b]=p(),g=.16;return f.dir=t.x<
f.x?-1:1,f.x+=(y-f.x)*g,f.y+=(b+Math.sin(Y()/70)*4*o-f.y)*g,Y()>w&&Math.abs(y-f.x)<26*o&&(w=Y()+620,a.world.sounds.effect("knock",{x:f.x}),a.burst(f.x+f.dir*8*o,f.y-4*o,["#ffd23f",
"#ffffff"],6,16*o,2*o),Math.random()<.3&&f.tweet()),!0}),a.shotWhile(()=>d&&!t.air&&Math.abs(t.x-f.x)<t.half+22*o,[t],f),a.passes=!0,await a._(u),a.passes=!1,a.react("laugh");let m=py(
t);await f.to(m,420,12),f.follow=()=>[f.x,f.y]=m(),f.fly=0,f.eye="happy";for(let y=0;y<3;y++)f.tweet("♪"),await a.wait(520);a.says(e,"?",1300);for(let y of[-1,1])e.dir=y,e.loop(e.
pick("quiet")),await a.wait(480);Ze(e,t.x),a.says(e,"!",1e3),await a.wait(650),await a.walk(t.x-Math.sign(t.x-e.x)*hs(e,t,1.02),"run"),Ze(e,t.x),i.do(y=>(Ze(y,e.x),y.loop(y.pick("q\
uiet")))),e.act("tap",{rate:1.2}),await a.wait(900),a.says(e,"Sorry!",1400),await a.wait(900),f.follow=null,await f.back(),e.loop(e.idle()),await a._(i.do(y=>y.act("tap",{rate:1.3})))}},
nest:{lead:a=>!!a.pack.pranks?.nest&&!!a.pack.rider,with:a=>!!cs(a).length,mood:-1,play:async(a,t)=>{let e=a.pet,o=a.u,[i]=a.invite(!0,t),{on:s,bare:r,hat:n,wear:c}=Yd(t);if(!i||!n)
return;let h=hs(e,t)+Math.max(n.w,20)*t.cell+40*o,[l,f]=ef(e,t,h),k=f+l*(e.half+14*o+n.w*t.cell/2);He(a,Math.min(f-l*e.half,f+l*(h+t.half)),Math.max(f-l*e.half,f+l*(h+t.half)));let d=!1,
u=i.do(async O=>{await va(O,a,S(f+l*h,...O.range()),"walk"),s!==O.wears&&O.costume(s),Ze(O,f),await O.act("done",{rate:1.3}),O.loop(O.idle())});await a.walk(f),Ze(e,k),e.loop("idle"in
e.pack.anims?"idle":e.idle()),await a._(u),await a.wait(300);let w=Dd(a,e),p=()=>{let[O,R]=qs(t,n);return[O,R-n.h*t.cell]};await w.to(p,900,22),w.eye="happy",await a.wait(350);let m=Bi(
a,n,t);m.flip=Oo(t)<0,[m.x,m.y]=qs(t,n),t.costume(r),d=!0;let y=()=>{m.x=w.x,m.y=w.y+n.h*t.cell};m.follow=y,a.eyes=()=>m.x,a.react("notice"),await w.to([w.x+3*o,w.y-22*o],520,0),i.
do(O=>O.act("scared",{rate:1.3}));let b=a.ground.y;await w.to([k,b-n.h*t.cell-20*o],900,6),m.follow=null,m.by=e,a.sound("whoosh",{x:k,loud:.5}),await a.carry(240,O=>{m.turn=Math.PI*
O,m.y=G(b-20*o,b,O)-(O<1?n.h*t.cell*Gt(O):0)}),m.turn=0,m.over=!0,m.y=b,a.world.sounds.effect("thump",{x:k,loud:.4}),m.el.before(w.el);let g=[k,b-Math.max(3,n.h-9)*t.cell],M=[k,g[1]-
7*o];await w.to([k,b-(n.h+5)*t.cell],300,8),await w.to(g,260,0),w.fly=0,a.shot([e,t],m,w);for(let O=0;O<3;O++)w.tweet("♪"),await a.wait(480);let x=k+l*(n.w/2*t.cell+t.half+4*o);for(let O=0;O<
2;O++){let R=i.do(async F=>{await F.walk(S(x,...F.range())),Ze(F,k),F.loop(F.pick("quiet"))});await a._(R),await a.wait(300),w.eye="mad",w.dir=l,await w.to(M,120,0),w.fly=0,w.tweet(
"Mine!");let j=i.do(async F=>{let N=F.x;F.loop(F.pick("scared")),await F.over(260,C=>F.x=S(N+l*34*o*it(C),...F.range()))});await a._(j),await a.wait(500),await w.to(g,160,0),w.fly=
0,w.eye=O?"shut":"happy",await a.wait(400)}a.react("laugh"),await a._(i.do(O=>tf(O))),a.endShot(),await a.walk(k-l*(n.w/2*t.cell+e.half*1.05)),Ze(e,k),await a._(e.act("tap",{rate:1.3})),
w.eye="open",w.fly=1,await w.back();let v=e.x;await a._(i.do(O=>O.walk(S(x,...O.range())))),Ze(t,v);let[W,A]=[m.x,m.y];m.by=t,m.over=!1,m.turn=0,await a.carry(420,O=>{let[R,j]=qs(t,
n);m.x=G(W,R,O),m.y=G(A,j,O)-16*o*Gt(O),m.turn=Math.PI*(1-O)}),m.away(0),a.sound("pop",{x:t.x}),d&&c(s);for(let O=0;O<4;O++)a.bit(t.x+Pa(-4,4)*o,t.y-t.high,{color:st(["#ffd23f","#f\
ff0b0"]),size:2.5*o,delay:O*160,ms:1500,to:[[9*o,14*o,1],[-7*o,28*o,1],[5*o,44*o,0]]});await a._(i.do(O=>O.act("tap",{rate:1.3}))),e.loop(e.idle())}},spell:{lead:a=>!!a.pack.pranks?.
spell&&!!a.pack.spell,mood:1,play:async(a,t,e=st(Object.keys(Hd)))=>{let o=a.pet,i=a.u,s=o.pack.spell,[r]=a.invite(!0,t),n=st(t.pack.foods.filter(O=>Ts("foods",O,t.own))),c=t.pack.
thing(n.id);if(!r)return;let h=hs(o,t)+62*i,[l,f]=ef(o,t,h,s.side);He(a,Math.min(f-l*o.half,f+l*(h+t.half)),Math.max(f-l*o.half,f+l*(h+t.half)));let k=r.do(async O=>{await va(O,a,S(
f+l*h,...O.range()),"walk"),Ze(O,f),O.loop(O.pick("quiet"))});await a.walk(f),Ze(o,f+l),o.loop(o.pick("quiet")),await a._(k);let d=Bi(a,c,t,i),[u,w]=[t.x,t.y-t.high-12*i],p=a.box(u-
17*i,w-28*i,34*i,32*i,"background:#fff;border-radius:50%;box-shadow:0 0 0 2px #241822"),m=[[6,5],[3,9]].map(([O,R])=>a.box(u-10*i,w+R*i-3*i,O*i,O*i,"background:#fff;border-radius:5\
0%;box-shadow:0 0 0 2px #241822"));p.el.after(d.el),d.by=null,d.x=u,d.y=w-12*i+c.h/2*i,a.sound("pop",{x:t.x,loud:.5}),await a.wait(1700),await a._(o.act("hello",{rate:1.4}));for(let O of[
p,d,...m])O.away(200);let y=async()=>{let O=a.play(s.play);await a.wait(s.f/o.pack.fps(s.play)*1e3-180),a.sound("magic"),await a.wait(180);let[R,j]=[o.x+o.dir*s.at[0]*o.cell,o.y-s.
at[1]*o.cell],F=[t.x,t.y-t.high*.55];for(let N=0;N<26;N++){let C=Pa(-7,7)*i;a.bit(R,j,{color:st(wy),size:Pa(2,4.5)*i,delay:N*14,ms:520,to:[[(F[0]-R)*.35,(F[1]-j)*.3-16*i+C,1],[(F[0]-
R)*.7,(F[1]-j)*.7-12*i-C,1],[F[0]-R,F[1]-j,1]]})}return await a.wait(560),{done:O}},b=null,g=!1,M=await y();af(a,t.x,t.y-t.high*.5,1.3);let x=r.do(async O=>{O.loop(O.pick("scared")),
b=await Hd[e](a,O),await de(O,()=>g,16e3),af(a,O.x,O.y-t.high*.5,1.3),await b(),O.loop(O.pick("quiet"))},24e3);await a._(M.done),o.loop(o.pick("scared")),a.eyes=()=>t.x,a.react("ou\
ch"),a.sound("sting"),a.says(o,"Oops!",1300),a.wait(900).then(()=>a.shot([o,t])),await a.wait(2600),o.loop(o.pick("thinking")),await a.wait(1300),M=await y(),a.endShot(),g=!0,await a.
_(x);let v=t.x+t.dir*t.apart(n.id,n.eat),W=Bi(a,c,t,i);W.x=v,af(a,v,a.ground.y-78*i,.8),await a.carry(430,O=>W.y=a.ground.y-70*i*(1-O*O)),a.world.sounds.effect("thump",{x:v,loud:.4}),
await a.carry(200,O=>W.y=a.ground.y-7*i*Gt(O)),await a._(M.done);let A=r.do(async O=>{await O.wait(350),a.wait(60).then(()=>W.away(0));let R=await O.grab(n.id,n.eat);await O.play(n.
eat,{item:n.id,skip:R||n.skip,rate:1.2}),await O.act("thanks")},16e3);o.loop(o.pick("quiet")),await a.wait(900),await a._(o.act("done")),a.react("laugh"),o.loop(o.pick("quiet")),await a.
_(A)}},setfree:{lead:a=>!!a.pack.pranks?.setfree&&!!a.pack.foods.some(t=>t.id==="fish"),with:a=>!!a.pack.fishes,mood:1,play:async(a,t)=>{let e=a.pet,o=a.u,i=t.pack.fishes,[s]=a.invite(
!0,t),[r,n]=t.range();if(!s)return;let c=t.pack.turn!=="dir",h=c&&t.x>(r+n)/2?-1:1,l=Math.sign(i.at)*(c?h:1),f=Math.abs(i.at)*o,k=f+e.half*2+60*o,d=S(l>0?Math.min(t.x,n-k):Math.max(
t.x,r+k),r,n);He(a,Math.min(d-l*t.half,d+l*k),Math.max(d-l*t.half,d+l*k));let u=!1,w=!1,p=s.do(async O=>{await va(O,a,d,"walk"),O.dir=h;for(let R of i.first)await O.play(R,{on:!!O.
pack.chains?.[R]});u=!0,O.loop(O.pick("catch")),await de(O,()=>w,14e3),await O.act("robbed"),Ze(O,e.x),O.loop(O.pick("quiet"))},4e4);if(await a._(e.walk(S(d+l*(f+58*o),...e.range()))),
e.dir=-l,e.loop(e.pick("quiet")),await a._(de(e,()=>u||!s.here,26e3)),!u)return;await a.wait(500),e.loop(e.pick("scared")),a.says(e,"Oh no!",1200),await a.wait(1200);let m=t.pack.thing(
i.item),y=[d+l*f,a.ground.y];await a.walk(d+l*(f+e.half*1.15)),e.dir=-l,e.pack.hands&&(e.pack.hands.items.nothing??=()=>{});let b=a.play(e.pick("take"),{item:"nothing"});await a.wait(
Td(e,e.pick("take"))*340);let g=Bi(a,m,e,o);g.follow=()=>{let[O,R]=Xe(e);g.x=O+e.dir*3*o,g.y=R+m.h/2*o+Math.sin(Y()/60)*o},w=!0,await a._(b),e.loop(e.pick("quiet")),await a.wait(700),
g.follow=null;let[M,x]=[g.x,g.y];await a.carry(620,O=>{g.x=G(M,y[0],O),g.y=G(x,y[1]+2*o,O)-34*o*Gt(O),g.turn=-l*O*2.6}),g.el.style.visibility="hidden";let v=i.item==="fish"?void 0:
["#ff9a3d","#ffe168","#f0503c"];a.sound(v?"fire":"splash",{x:y[0]}),v?a.burst(...y,v,16,30*o,2*o):$o(a,...y,16,30),await a.wait(420),a.sound("twinkle",{x:y[0]}),g.el.style.visibility=
"",a.bit(y[0],y[1]-34*o,{text:"♥",color:"#ff6f91",size:20,ms:1300,to:[[0,-12*o,1],[0,-20*o,0]]}),a.shot([e,t],g),await a.carry(760,O=>{g.x=y[0]+l*6*o*(O-.5),g.y=y[1]+2*o-30*o*Gt(
O),g.turn=-l*G(-1.4,1.4,O)}),a.endShot(),g.away(0),a.sound(v?"crackle":"drip",{x:y[0]}),v?a.burst(...y,v,10,22*o,2*o):$o(a,...y,10,22),a.react("gotcha",{most:1}),await a._(e.act("t\
ickle",{rate:1.3})),await a._(p),await a.walk(d+l*(t.half+e.lays+14*o)),Ze(e,t.x),await a._(e.play("give",{item:"shell"}));let W=Bi(a,e.pack.thing("shell"),e,o);W.x=e.x+e.dir*e.laid(
"shell"),W.y=a.ground.y,e.loop(e.pick("quiet"));let A=$s(t.pack,e.pack,"shell");await a._(s.do(async O=>{Ze(O,W.x),await O.walk(W.x-O.dir*O.apart("gift")),Ze(O,W.x),A&&(W.away(0),await O.
play(O.pick("take"),{item:A}),O.item=A,O.loop(O.pack.moves.carry.id,{item:A,rate:.01}),await O.wait(500),Ld(a,...dy(O),"♥","#ff6f91",22,1200),await O.wait(900),O.item=null),await O.
act("thanks")},16e3)),await a._(e.act("done"))}},morning:{lead:a=>!!a.pack.pranks?.morning&&$d(a,"shout"),several:!0,mood:-1,play:async(a,t)=>{let e=a.pet;await a.gather(t),a.shade(
.42),t.forEach((s,r)=>s.do(async n=>{Ze(n,e.x),await n.wait(200+r*260),n.loop(n.pick("asleep"))})),await a.wait(500),e.loop(e.pick("asleep")),a.sound("cricket",{loud:.4}),await a.wait(
2600),a.shade(0),a.sound("bell",{loud:.5}),await a.wait(700),await a._(e.act("waking",{rate:1.2})),Ze(e,t[0].pet.x),await a._(e.act("done",{rate:1.2})),e.loop(e.pick("quiet")),a.says(
e,"Good morning…",1300),await a.wait(1300);let o=e.pick("shout"),i=a.play(o);await a.wait(Td(e,o)*260),a.quake(.8),a.shot([e]),a.wait(700).then(()=>a.endShot()),a.shake(7),await a.
all(t.map(s=>s.do(async r=>{await r.fall(0,-Pa(560,700)),r.loop(r.pick("scared"))}))),await a._(i),e.loop(e.pick("quiet")),await a.wait(500);for(let s of t)s.do(r=>{Ze(r,e.x),r.loop(
r.pick("quiet"))}),await a.wait(180);a.sound("sting"),await a.wait(700),a.says(e,"…is it early?",1500),await a.wait(600),a.sound("cricket"),await a.wait(900),e.loop(e.pick("aslee\
p")),await a.wait(900),await a.all(t.map(s=>s.do(r=>tf(r)))),await a.wait(900),await a._(e.act("waking",{rate:1.4}))}},hatjet:{lead:a=>!!a.pack.pranks?.hatjet,with:a=>!!cs(a).length,
mood:-1,play:async(a,t)=>{let e=a.pet,o=a.u,[i]=a.invite(!0,t),{on:s,bare:r,hat:n,wear:c}=Yd(t);if(!i||!n)return;let h=hs(e,t,1.25),[l,f]=ef(e,t,h);He(a,Math.min(f-l*e.half,f+l*(h+
t.half)),Math.max(f-l*e.half,f+l*(h+t.half)));let k=i.do(async O=>{await va(O,a,S(f+l*h,...O.range()),"walk"),s!==O.wears&&O.costume(s),Ze(O,f),await O.act("done",{rate:1.3}),O.loop(
O.idle())});await a.walk(f),Ze(e,f+l),e.loop(e.pick("quiet")),await a._(k);let d=$h(a,e);a.play("spout"),await a.wait(15/e.pack.fps("spout")*1e3|0);let u=[d.middle(),d.foot()-10*o],
w=qs(t,n);a.world.sounds.effect("splash",{x:e.x});for(let O=0;O<46;O++)a.bit(...u,{color:st(["#8fd8ff","#5bb6f2","#d8f3ff"]),size:Pa(2,4)*o,delay:O*12,ms:420,to:[[(w[0]-u[0])*.35,-20*
o+Pa(-3,3)*o,1],[(w[0]-u[0])*.75,-14*o+Pa(-3,3)*o,1],[w[0]-u[0]+Pa(-4,4)*o,w[1]-u[1]-n.h/2*t.cell,.9]]});await a.wait(420);let p=Bi(a,n,t);p.flip=Oo(t)<0,[p.x,p.y]=w,t.costume(r),$o(
a,w[0],w[1],16,26),i.do(async O=>{O.loop(O.pick("scared"))}),a.eyes=()=>p.x,a.react("ouch"),p.by=e,d.blow(),a.carry(900,O=>d.level=.7+.3*it(O));let m=Y(),y=()=>[d.middle()+Math.sin(
(Y()-m)/300)*o,d.top()+3*o];await a.carry(900,O=>{let[R,j]=y();p.x=G(w[0],R,it(O)),p.y=G(w[1],j,it(O))-34*o*Gt(O),p.turn=-l*Math.PI*2*it(O)}),p.follow=()=>{let O=(Y()-m)/1e3;[p.x,p.
y]=y(),p.turn=Math.sin(O*5)*.16},a.shot([e,t],p),a.every(420,()=>d.level>.5&&Jr(a,e)),await a.wait(1300),a.react("laugh"),await a._(i.do(async O=>{for(let R=0;R<2;R++){let j=O.y;O.
air=!0,O.loop(O.pick("leap")),await O.over(620,F=>O.y=j-38*o*Gt(F)),O.land(a.ground,O.x),await O.wait(260)}await tf(O),O.loop(O.pick("quiet"))},14e3)),await a.wait(300),a.endShot(),
p.follow=null;let b=ec(e),g=()=>[e.x+Oo(e)*b.x*e.cell,e.y-b.y*e.cell],[M,x,v]=[p.x,p.y,p.turn];a.carry(700,O=>d.level=1-it(O)),a.sound("slide"),await a.carry(760,O=>{let[R,j]=g();p.
x=G(M,R,O),p.y=G(x,j,O*O),p.turn=v*(1-O)}),e.loop(e.pick("quiet")),p.follow=()=>[p.x,p.y]=g(),await a._(e.act("done",{rate:1.2})),e.loop(e.pick("quiet")),await a.wait(500),p.follow=
null,a.sound("whoosh",{loud:.5});let[W,A]=[p.x,p.y];p.by=t,await a.carry(520,O=>{let[R,j]=qs(t,n);p.x=G(W,R,O),p.y=G(A,j,O)-24*o*Gt(O),p.turn=l*Math.PI*2*O}),p.away(0),c(s),a.sound(
"pop",{x:t.x}),a.burst(...qs(t,n),["#8fd8ff","#d8f3ff"],8,14*o,2*o),d.away(),await a._(i.do(O=>O.act("tap",{rate:1.3}))),await a._(e.act("tickle",{rate:1.2}))}}},py=a=>{let t=ec(a);
return()=>[a.x+Oo(a)*t.x*a.cell,a.y-Math.min(a.high,Math.max(t.y*a.cell,a.high*.72))]};var fs=(a,t)=>{a.dir=t.x<a.x?-1:1},zd=a=>[a.x+a.dir*2*a.cell,a.y-(a.pack.mouth?.[1]??14)*a.cell],of=a=>(a.pack.body.h-(a.pack.body.over||0))*a.cell,on=(a,t,e,o=2e3)=>{t.say(e,null,
o),a.voice(t)},Ud=async(a,t,e)=>{let[o,i]=zd(e),s=t.x,r=t.y;fs(t,e),t.air=!0,t.on="",t.loop(t.pick("leap")),a.wait(160).then(()=>a.shot([e,t])),await t.over(620,n=>{n>.62&&a.endShot(),
t.x=G(s,o,n),t.y=G(r,i+t.pack.body.h*.1*e.cell,n)-26*a.u*Gt(n),t.size=1-.85*it(Math.max(0,n*1.6-.6))}),t.gone=!0,a.sound("gulp",{x:o})},Kd=async(a,t,e,o)=>{let[i,s]=zd(e),r=S(e.x+o*
(e.half+t.half+18*a.u),...t.range(a.ground));t.gone=!1,t.dir=o,t.x=i,t.y=s,t.size=.15,t.loop(t.pick("leap")),a.sound("pop",{x:i}),await t.over(680,n=>{t.x=G(i,r,n),t.y=G(s,a.ground.
y,n*n)-24*a.u*Gt(n),t.size=.15+.85*it(Math.min(1,n*1.5))}),t.size=1,t.land(a.ground,r)},yy=["It has a cellar.","There is a second kitchen.","I took the wrong stairs.","He has a pia\
no in there.","I counted nine doors."],Vd={housecall:{lead:a=>!!a.pack.pranks?.housecall,play:async(a,t)=>{let e=a.pet,[o]=a.invite(!0,t);if(!o)return;await a.gather([o],14),fs(e,t);
let i=!1,s=!1,r=e.dir,n=o.do(async c=>{fs(c,e),await c.act("hello"),a.sound("knock",{x:e.x}),await c.wait(700),await Ud(a,c,e),i=!0,await c.every(()=>s),await Kd(a,c,e,r),fs(c,e),on(
a,c,st(yy)),await c.act("done")},24e3);if(await a.wait(900),on(a,e,"It is open. Mind the step."),await a._(de(e,()=>i||!o.here,9e3)),!!i){e.loop(e.pick("party")),a.shake(3);for(let c=0;c<
6;c++)a.bit(e.x+(c%2?9:-9)*a.u,e.y-of(e)*.7,{text:"♪",color:["#ffd45e","#ff9ec4","#a6e2ff"][c%3],size:9*a.u,delay:c*420,ms:1100,to:[[(c%2?12:-12)*a.u,-24*a.u,0]]});a.react("notic\
e"),await a.wait(3e3),s=!0,e.loop(e.idle()),await a._(n),a.world.together.bond(e,t,1),await a._(e.act("tap"))}}}},Qd={passenger:{for:["nook:train","nook:lighthouse"],by:a=>(a.pack.
heavy||0)<1,nice:!0,play:async(a,t,e)=>{let o=a.pet,i=t.pet,s=!1,r=!1,n=t.do(async c=>{Math.abs(c.x-o.x)>o.half+c.half+30*a.u&&await c.walk(S(o.x+Math.sign(c.x-o.x)*(o.half+c.half+
12*a.u),...c.range()),"run"),await oa(c,o.x,o.y-of(o),34*a.u),a.sound("thump",{x:o.x}),c.dir=o.dir,c.loop(c.pick("party")),s=!0,a.rides=()=>{r||(c.x=o.x,c.y=o.y-of(o),c.dir=o.dir)},
await c.every(()=>(a.rides(),r)),await oa(c,S(o.x-o.dir*(o.half+c.half+8*a.u),...c.range(a.ground)),a.ground.y,18*a.u,520),c.land(a.ground,c.x),await c.act("meet")},34e3);await a._(
de(o,()=>s||!t.here,9e3)),await(typeof e=="function"?e(a):a.play(e)),r=!0,await a._(n),fs(o,i),s&&on(a,o,"That was two tickets."),await a.wait(2200)}},lodger:{for:["nook:rooms","no\
ok:narnia"],by:a=>(a.pack.heavy||0)<1,nice:!0,play:async(a,t,e)=>{let o=a.pet,i=t.pet,s=Math.sign(i.x-o.x)||1,r=a.play(e),n=!1,c=!1,h=t.do(async l=>{await l.wait(2200),await l.walk(
S(o.x+s*(o.half+l.half+14*a.u),...l.range()),"run"),fs(l,o),await l.act("thinking",{rate:1.5}),await Ud(a,l,o),n=!0,await l.every(()=>c),await Kd(a,l,o,-s),on(a,l,"That was not the\
 bathroom.",2400),await l.act("done")},3e4);await r,await a._(de(o,()=>n||!t.here,9e3)),n&&(await a.play(o.pick("scared")),on(a,o,"There is somebody in here.",2200),await a.wait(2300),
c=!0,await a._(h),a.react("laugh"),fs(o,i),await a.play(o.pick("tap")))}}};var Ie=["#a8661a","#f2b632","#ffe48a"],my="#2a1a22",Ya=["#8f1d33","#c8283f","#ec5b62"],ks=["#3d2470","#5e3aa3","#8560cf"],fc=["#bcae9c","#fbf4e4","#ffffff"],dc=a=>!a.suits||a.suits(
["court"]),zo=a=>t=>t.pack.id===a&&dc(t),ar=(a,t,e)=>{let o=Array(a*t).fill(null),i=(l,f)=>l>=0&&f>=0&&l<a&&f<t,s=(l,f,k=my)=>{let d=[];for(let u=-1;u<=t;u++)for(let w=-1;w<=a;w++)
l(w,u)&&d.push([w,u]);if(k)for(let[u,w]of d)for(let[p,m]of[[1,0],[-1,0],[0,1],[0,-1]])i(u+p,w+m)&&!l(u+p,w+m)&&(o[(w+m)*a+u+p]=k);for(let[u,w]of d)i(u,w)&&(o[w*a+u]=typeof f=="stri\
ng"?f:f(u,w)||o[w*a+u])};return e({shape:s,box:(l,f,k,d,u,w)=>s((p,m)=>p>=l&&m>=f&&p<l+k&&m<f+d,sf(u,l,f,k,d),w),soft:(l,f,k,d,u,w)=>s((p,m)=>p>=l&&m>=f&&p<l+k&&m<f+d&&!((p===l||p===
l+k-1)&&(m===f||m===f+d-1)),sf(u,l,f,k,d),w),ball:(l,f,k,d,u,w)=>s((p,m)=>((p-l)/k)**2+((m-f)/d)**2<=1,(p,m)=>typeof u=="string"?u:u[(p-l)/k+(m-f)/d>.75?0:(p-l)/k+(m-f)/d<-.8?2:1],
w),dot:(l,f,k,d=1,u=1)=>{for(let w=f;w<f+u;w++)for(let p=l;p<l+d;p++)i(p,w)&&(o[w*a+p]=k)}}),{w:a,h:t,px:o}},sf=(a,t,e,o,i)=>typeof a=="string"||typeof a=="function"?a:(s,r)=>r===e+
i-1||s===t+o-1?a[0]:r===e||s===t?a[2]:a[1],Xd=11,by=ar(66,66,({shape:a,box:t,soft:e,ball:o,dot:i})=>{let s=(r,n,c)=>r>=12+c&&r<=53-c&&n>=18+c+Math.abs(r-32.5)**2/46&&n<58;a((r,n)=>s(
r,n,0),(r,n)=>r+n<44?Ie[2]:r>50?Ie[0]:Ie[1]),a((r,n)=>s(r,n,4),(r,n)=>!s(r,n-2,4)||!s(r+1,n,5)?ks[0]:ks[1]);for(let r=27;r<52;r+=6)for(let n=20+(r/3%2?0:4);n<48;n+=8)i(n,r,ks[2],2,
1),i(n,r+1,ks[0],2,1);for(let r of[9,51])t(r,24,5,35,Ie),t(r-1,32,7,2,Ie,null),t(r-1,46,7,2,Ie,null),o(r+2,20,3.4,3.4,Ya),i(r+1,18,"#ffb3b8");o(32.5,17,4.4,3.4,Ie),i(31,16,Ya[1],3,
2),i(31,16,"#ffb3b8"),t(5,61,56,5,Ie);for(let r=9;r<58;r+=6)i(r,63,Ie[0],2,1);e(6,55,54,6,Ya),i(9,56,Ya[2],46,1);for(let r of[5,58])e(r,56,3,4,Ie),i(r,60,Ie[1],1,3),i(r+2,60,Ie[1],
1,3)}),Zd=(a,t=0)=>ar(21,58,({shape:e,box:o,ball:i,dot:s})=>{o(9,6,2,52,["#5a3a22","#8a5a34","#b98350"]);let r=h=>h>34?7-(h-34):7,n=h=>Math.round(Math.sin(t/5+h/9)*Math.min(1,(h-12)/
16));e((h,l)=>l>=12&&l<=40&&Math.abs(h-9.5-n(l))<=r(l)+.6,(h,l)=>{let f=h-9.5-n(l);return Math.abs(f)>r(l)-1.5?Ie[1]:f<-3?a[2]:f>4?a[0]:a[1]});let c=n(22);for(let[h,l]of["#.#.#","#\
####","#####"].entries())[...l].forEach((f,k)=>f==="#"&&s(7+k+c,20+h*2,Ie[h?1:2],1,2));o(1,9,18,2,Ie),i(9.5,3.5,2.6,2.6,Ie)}),Jd=(a,t)=>{let e=Math.ceil(a)*2+3,o=(e-1)/2;return ar(
e,e,({shape:i})=>i((s,r)=>Math.hypot(s-o,r-o)<=a,(s,r)=>{let n=Math.hypot(s-o,r-o),c=Math.atan2(r-o,s-o)/Math.PI/2;return(n/2.6-c+t+9)%1<.36?Ie[1]:s-o+r-o<-a*.4?Ya[2]:Ya[1]}))},qd=3,
gy=a=>({w:a,h:qd,px:Array.from({length:a*qd},(t,e)=>[e%8<4?Ya[2]:Ya[1],Ya[1],Ie[1]][Math.floor(e/a)])}),er=({soft:a},t,e)=>a(t-6,e-2,13,2,["#8d93a8","#dfe5f0","#ffffff"]),au=[(a,t,e,o)=>{
er(a,t,e);let i=[11,8,4][o];a.soft(t-5,e-6,i,4,["#a86a30","#e0a050","#f8cf86"]),a.soft(t-5,e-9,i-1,3,["#c98a3c","#f0b860","#ffe0a0"]);for(let s=t-3;s<t-6+i;s+=3)a.dot(s,e-8,"#a86a3\
0",1,1);o&&a.dot(t-6+i,e-6,"#9c2f4a",1,3)},(a,t,e,o)=>{er(a,t,e);let i=[[0,-4],[-4,-4],[4,-4],[-2,-7],[2,-7],[0,-10]].slice(0,[6,4,2][o]);for(let[s,r]of i)a.ball(t+s,e+r,2.3,2.3,["\
#4d2a72","#7d4bb0","#b98ae0"]),a.dot(t+s-1,e+r-1,"#e0c8f8");o||(a.dot(t,e-14,"#6a4a2a",1,2),a.dot(t+1,e-14,"#58a848",3,2))},(a,t,e,o)=>{er(a,t,e),a.ball(t,e-6,7,4.8,["#c25a18","#f0\
8a2c","#ffbe6a"]);for(let i of[-3,0,3])a.dot(t+i,e-9,"#c25a18",1,6);if(o&&a.shape((i,s)=>i>t+(o>1?-3:1)&&i<t+8&&s>e-12&&s<e-2&&Math.hypot((i-t)/7,(s-e+6)/4.8)<=1,"#ffd98a"),o)for(let[
i,s]of[[3,-7],[5,-5],[2,-4]])a.dot(t+i,e+s,"#c98a3c");o<2&&(a.dot(t-1,e-13,"#5a7a30",2,3),a.dot(t+1,e-13,"#5a7a30",2,1))},(a,t,e,o)=>{er(a,t,e);let i=[12,8,4][o];a.shape((s,r)=>s>=
t-5&&s<t-5+i&&r<e-2&&r>=e-3-(s-t+7)*.6,sf(["#d9961e","#ffd04a","#fff0a8"],t-5,e-11,i,9));for(let[s,r,n]of[[-2,-4,2],[2,-6,2],[4,-4,1]])s<i-7&&a.dot(t+s,e+r,"#d9961e",n,n)},(a,t,e,o)=>{
er(a,t,e);let i=[13,9,5][o];a.shape((s,r)=>s>=t-6&&s<t-6+i&&Math.hypot((s-t)/7,(r-e+3)/5.4)<=1&&r<e-2,(s,r)=>r<e-6?"#f2c078":"#c9843c");for(let s of[-3,0,3])s<i-7&&(a.dot(t+s,e-7,"\
#fff0c8",1,2),a.dot(t+s+1,e-6,"#fff0c8"));o&&a.dot(t-6+i-1,e-6,"#fff0c8",1,4)}],My=(a,t,e,o)=>{a.soft(t-3,e-2,7,2,Ie),a.box(t-1,e-10,3,8,fc),a.box(t,e-14+o%2,1,4-o%2,"#ffb03a","#f0\
702a"),a.dot(t,e-12,"#fff6c0",1,2)},rf=15,co=17,nf=12,tu=(a,t,e,o)=>ar(a,rf+co,i=>{for(let s of[6,a-10])i.box(s,co+10,4,5,["#5a3a22","#8a5a34","#b98350"]);i.shape((s,r)=>s>=1&&s<a-
1&&r>=co&&r<=co+8+(Math.abs(s%10-4.5)<3.4?2:0),(s,r)=>r===co?fc[2]:r>co+6&&r<co+9?Ie[1]:s%10===9&&r>co+2?fc[0]:fc[1]);for(let s of e)My(i,s,co,o+s%2);for(let{x:s,kind:r,left:n}of t)
n>2?er(i,s,co):au[r](i,s,co,n)}),xy=a=>ar(a,nf,({box:t,soft:e,dot:o})=>{for(let i of[8,Math.round(a/2)-2,a-12])t(i,4,4,nf-4,["#5a3a22","#8a5a34","#b98350"]);e(1,1,a-2,4,Ya);for(let i=6;i<
a-4;i+=8)o(i,3,Ie[1],2,1)}),ds=84,tr=ds/2,kc=25,eu=(a,t,e,o,i)=>{let s=a.draw("bird",e,{...t,nobird:!1,fly:1,shadow:!1,open:i}),r=1e9,n=0;return s.forEach((c,h)=>{c&&h%a.W<r&&([r,n]=
[h%a.W,Math.floor(h/a.W)])}),ar(ds,ds,({shape:c,dot:h})=>{if(s.forEach((u,w)=>u&&h(w%a.W-r+tr,Math.floor(w/a.W)-n+tr,u)),o===void 0)return;let l=Math.cos(o*Math.PI/180),f=Math.sin(
o*Math.PI/180),k=(u,w)=>[-(u-tr+1)*l-(w-tr)*f,(u-tr+1)*f-(w-tr)*l],d=(u,w)=>c((p,m)=>u(...k(p,m)),(p,m)=>w(...k(p,m)));d((u,w)=>u>4&&u<=kc&&Math.abs(w)<=Math.min(1.5,(kc-u)*.6+.3),
(u,w)=>w>.3?"#ffffff":w<-.7?"#93a0bd":"#d5deec"),d((u,w)=>u>=-3.4&&u<3&&Math.abs(w)<1.2,()=>Ya[1]),d((u,w)=>u>=2.6&&u<4.8&&Math.abs(w)<5,(u,w)=>w>1?Ie[2]:Ie[1]),d((u,w)=>Math.hypot(
u+5,w)<2,()=>Ie[1])})},cf=(a,t,e,o,i)=>[e+a*Math.cos(i*Math.PI/180)*(kc-2)*t,o-Math.sin(-i*Math.PI/180)*(kc-2)*t],sn=class{constructor(t,e){Object.assign(this,{s:t,king:e,dir:e.dir,
x:e.x,y:e.y-e.high*.75,a:void 0,bob:0});let o=eu(e.pack,e.player.dress,0);this.prop=t.prop(o,this.x,this.y,"",{of:e}),this.prop.el.style.transformOrigin="50% 50%",this.lone(!0),t.risks.
push(()=>this.lone(!1));let i="";t.tick(()=>{if(this.gone)return!1;let s=Math.floor(Y()/1e3*24)%12,r=this.a===void 0?void 0:Math.round(this.a/3)*3,n=`${s} ${r} ${this.open}`,c=this.
prop.el;n!==i&&Me(c,ds,ds,eu(e.pack,e.player.dress,(i=n)&&s,r,this.open).px);let h=t.u,l=this.y+this.bob*1.5*h*Math.sin(Y()/170);return c.style.transform=`translate(${Math.round(this.
x-ds*h/2)}px,${Math.round(l-ds*h/2)}px) scaleX(${-this.dir})`,!0})}lone(t){let{player:e}=this.king;e.dress={...e.dress,nobird:t},e.redraw=!0}fly(t,e,o,{high:i=0,a:s=this.a}={}){let r=this.
x,n=this.y,c=this.a??s;return this.s.carry(o,h=>{let l=it(h);this.x=G(r,t,l),this.y=G(n,e,l)-i*this.s.u*Gt(l),s!==void 0&&(this.a=G(c,s,l))})}layer(t){this.prop.el.style.zIndex=this.
king.tier??2,this.king.root[t?"before":"after"](this.prop.el)}home(){this.gone=!0,this.lone(!1),this.prop.away(0)}},vy={lead:a=>zo("bruno")(a)&&(!a.world||a.world.pets.filter(dc).length>
2),several:!0,whole:!0,mood:3,play:async(a,t)=>{let e=a.pet,o=a.u,i=Yo(a,t),s=vo(a,t),r=Kt=>s.find(zo(Kt)),[n,c,h,l,f]=["brick","nook","nimbo","rollo","gus"].map(r),k=[e,n,c,h,l,f],
d=s.filter(Kt=>!k.includes(Kt)),u=(Kt,Zt,Qt)=>i(Kt,he=>he.play(Zt,Qt)),w=Kt=>Kt.loop(Kt.pick("quiet")),p=Kt=>i(Kt,async Zt=>(await Zt.act("homage"),w(Zt)));a.star=e;let{x0:m,x1:y}=a.
ground,b=[n,c,...d,h,l,f].filter(Boolean),g=[[e,e.half*2],...b.map(Kt=>[Kt,Kt.half*2.35+3*o]),["throne",74*o]],M=g.reduce((Kt,Zt)=>Kt+Zt[1],0),x=Math.min(1,(y-m-20*o)/M),v=e.x>(m+y)/
2?-1:1,W=new Map,A=(m+y)/2-v*M*x/2;for(let[Kt,Zt]of g)W.set(Kt,A+v*Zt*x/2),A+=v*Zt*x;let O=W.get(e)-v*e.half*x,R=W.get("throne"),j=R-v*24*o;await a.all(s.map(Kt=>i(Kt,async Zt=>{await(Zt.
key===a.pet.key?Zt.walk(W.get(Zt),"run"):Zt.jump(a.ground,W.get(Zt))),Zt.dir=Zt===e?v:-v,w(Zt)})));let N=c&&u(c,"decree",{rate:1.35}),C=[O-v*2*o,R+v*38*o].map((Kt,Zt)=>{let Qt=Ho(a,
Zd([Ya,ks][Zt]),S(Kt,m+10*o,y-10*o),"pxm-back"),he=0;return a.every(130,()=>Me(Qt.el,21,58,Zd([Ya,ks][Zt],++he*1.3+Zt*4).px)),Qt}),_=Ho(a,by,R,"pxm-back");a.sound("drumroll",{loud:.5}),
await a.wait(c?900:200),await ua(a,C),await ua(a,[_]);let B=Math.abs(j-O)/o,H=a.prop(gy(Math.round(B)),(O+j)/2,a.ground.y,"pxm-back"),D=7,X=Kt=>Math.sqrt(G(D**2,5,Kt)),q=Ho(a,Jd(D,
0),O,"pxm-back"),ot=Kt=>H.el.style.clipPath=v>0?`inset(0 ${(1-Kt)*100}% 0 0)`:`inset(0 0 0 ${(1-Kt)*100}%)`,I=(Kt,Zt)=>a.carry(Kt,Qt=>{let he=Zt?1-it(Qt):it(Qt),$t=X(he),be=Jd($t,-v*
he*B/(2*Math.PI*5)%1);Me(q.el,be.w,be.h,be.px),q.el.style.width=be.w*o+"px",q.x=G(O,j,he),q.el.style.transform=`translate(${Math.round(q.x-be.w*o/2)}px,${Math.round(a.ground.y-be.h*
o)}px)`,ot(he)});ot(0),await ua(a,[q]),a.sound("rolling",{loud:.6}),await I(1500),await a._(N),c&&i(c,w);let et=a.music("royal",{loud:.6}),ie=new Set;a.tick(()=>{if(ie.size===b.length)
return!1;for(let Kt of b)!ie.has(Kt)&&(Kt.x-e.x)*v<e.half+Kt.half+26*o&&(ie.add(Kt),p(Kt));return!0}),await a.walk(R-v*44*o),e.dir=v,await a._(oa(e,R,a.ground.y-Xd*o,16*o,520)),a.sound(
"thump",{loud:.5}),await a.carry(260,Kt=>e.y=a.ground.y-(Xd-3*Gt(Kt))*o),e.dir=-v,a.set(e.pick("quiet")),et.stop(),await a._(e.act("homage")),a.set(e.pick("quiet")),f&&await Oy(a,{
king:e,knight:f,tell:i,still:w,d:v,seat:R,line:b}),await Wy(a,{king:e,guard:n,crier:c,guests:d,minstrel:h,jester:l,knight:f,line:b,tell:i,say:u,still:w,d:v}),a.sound("tada");for(let Kt of s)
a.world.count(Kt,"court");let Vt=s.map(Kt=>Kt.x);for(let Kt=0;Kt<4;Kt++)Q(()=>a.open&&a.burst(G(Math.min(...Vt),Math.max(...Vt),(Kt+.5)/4),a.ground.y-70*o,[Ie[1],Ie[2],Ya[1],ks[2]],
14,34*o,2*o),Kt*260);await a.all(b.map(Kt=>i(Kt,async Zt=>(await Zt.act("done"),w(Zt)),7e3))),await a.jump(a.ground,R-v*52*o),a.sound("rolling",{loud:.5}),await I(1e3,!0),H.away(0),
await ua(a,[q],!1),await ua(a,[_,...C],!1)}},Oy=async(a,{king:t,knight:e,tell:o,still:i,d:s,seat:r,line:n})=>{let c=a.u,h=r-s*64*c,l=e.x;await o(e,async y=>{await y.walk(h),y.dir=s,
await y.act("homage",{rate:1.6}),y.loop("kneel")});for(let y of n)y!==e&&o(y,b=>(Re(b,h),i(b)));let f=new sn(a,t);f.dir=-s;let k=[t.x+s*14*c,t.y-14*c],d=(y,b,g)=>cf(s,c,y,b,g),u=[h+
s*3*c,a.ground.y-19*c],w=[h-s*9*c,a.ground.y-20*c];a.sound("flap",{loud:.5}),await f.fly(t.x+s*16*c,t.y-58*c,420),f.layer(!0),await f.fly(...k,420),f.a=84,a.sound("saber",{loud:.35}),
await a.wait(160),await f.fly(t.x+s*12*c,t.y-62*c,620,{a:84}),f.layer(!1),a.sound("drumroll",{loud:.5}),await f.fly(...d(u[0],u[1]-12*c,-36),760,{a:-36,high:8});let p=async([y,b])=>{
await f.fly(...d(y,b,-36),200,{a:-36}),a.sound("clink",{loud:.7,x:y});for(let[g,M]of[[-1,-.4],[-.3,-1],[.8,-.6]])a.bit(y,b-2*c,{color:"#fff0a0",size:2*c,ms:420,to:[[g*13*c,M*13*c,0]]});
await a.wait(420),await f.fly(...d(y,b-14*c,-30),240,{a:-30})};a.shot([t,e]),await p(u),await f.fly(...d(w[0],w[1]-14*c,-30),460,{a:-30,high:14}),await p(w),a.endShot(),f.fly(t.x-s*
4*c,t.y-62*c,700,{a:50,high:8}),a.sound("fanfare",{loud:.7});let m=o(e,async y=>(await y.play("knighted"),i(y)));await a.wait(700);for(let y of n)y!==e&&o(y,async b=>(await b.act("\
party",{rate:1.2}),i(b)),2600);await f.fly(t.x+s*12*c,t.y-62*c,320,{a:84}),f.layer(!0),await f.fly(...k,480,{a:84}),f.a=void 0,await f.fly(t.x+s*16*c,t.y-56*c,380),f.layer(!1),await f.
fly(t.x+s*9*c,t.y-34*c,380),f.home(),await a._(m),await o(e,async y=>(await y.walk(l),y.dir=-s,i(y)))},Wy=async(a,{king:t,guard:e,crier:o,guests:i,minstrel:s,jester:r,knight:n,line:c,
tell:h,say:l,still:f,d:k})=>{let d=a.u,u=[o,...i,...s||r?[]:[n]].filter(Boolean),w=u.length?u:c.filter(_=>_!==e).slice(0,3),p=Math.min(...w.map(_=>_.x-_.half))-4*d,m=Math.max(...w.
map(_=>_.x+_.half))+4*d,y=Math.round((m-p)/d),b=S(Math.floor(y/19),2,9),g=y/b,M=[],x=[];for(let _=0;_<b;_++){let B=Math.round((_+.5)*g);b>4&&_%4===2?M.push(B):x.push({x:B,kind:x.length%
au.length,left:0})}let v=0,W=Ho(a,tu(y,x,M,0),(p+m)/2,"pxm-front"),A=()=>Me(W.el,y,rf+co,tu(y,x,M,v).px);a.every(170,()=>(v++,A()));let O=Ho(a,xy(y-6),(p+m)/2,"pxm-back");await ua(
a,[O]);for(let[_,B]of w.entries())h(B,async H=>{await H.wait(_*160),H.dir=-k,await oa(H,H.x,a.ground.y-nf*d,14*d,420),a.sound("hop",{loud:.4,x:H.x}),f(H)});await a.wait(700),await ua(
a,[W]),a.sound("bell",{loud:.5});let R=a.music("banquet",{loud:s?.35:.5,loop:!0}),j=[s&&h(s,async _=>(_.dir=-k,await _.play("ballad",{rate:1.1}),f(_))),r&&h(r,async _=>(_.dir=-k,await _.
play("egg-juggle",{rate:1.05}),f(_)))],F=async _=>{let B=x.filter(X=>X.left<3).sort((X,q)=>Math.abs(p+X.x*d-_.x)-Math.abs(p+q.x*d-_.x))[0];if(!B)return!1;let H=p+B.x*d;Re(_,H);let D=_.
act("dine");await _.wait(520),B.left++,A(),a.sound("tick",{loud:.3,x:H});for(let X=0;X<5;X++)a.bit(H+(X-2)*2*d,a.ground.y-(rf+7)*d,{color:["#f0b860","#7d4bb0","#f08a2c","#ffd04a","\
#e0a050"][B.kind],size:2*d,delay:X*40,ms:420,to:[[(X-2)*4*d,-7*d],[(X-2)*6*d,9*d,0]]});return await D,f(_),!0},N=(_,B)=>h(_,async H=>{await H.wait(B*330);for(let D=0;D<4&&await F(H);D++)
await H.wait(120+(B*7+D*5)%4*110);f(H)},14e3);n||a.shot([t,...w],W);let C=w.map(N);e&&h(e,async _=>{let B=_.x;await _.wait(2600),await _.walk(p-k*6*d*(k>0?1:-1),"sneak"),await F(_),
await _.walk(B,"run"),_.dir=-k,await _.play("stare"),f(_)},9e3),await a.all([...C,...j.filter(Boolean)]),R.stop(),n||a.endShot(),a.set(t.pick("quiet")),await ua(a,[W],!1),await a.all(
w.map(_=>h(_,async B=>(await B.jump(a.ground,B.x),B.dir=-k,f(B))))),await ua(a,[O],!1)},ou={court:vy};var lf={bow:.45,hx:-5,hy:21,nod:-.3},iu={bow:1,hx:0,hy:3,nod:0},su={jaw:.9},ru={bow:.3,hx:-6,hy:25,nod:-.2},or=230,hf=(a,t,e)=>[a.x-a.dir*(t-38)*a.cell,a.y+(e-56)*a.cell],_y=[16,53],
Ey=a=>{let{together:t,unit:e}=a.world,o=t.stage(a,or*1.3*e);return o.x1-o.x0>or*e},jy={lead:a=>zo("gus")(a)&&(!a.world||Ey(a)),several:!0,whole:!0,mood:2,longest:11e4,play:async(a,t)=>{
let e=a.pet,o=a.u,{world:i}=a;a.star=e;let s=i.together.stage(e,or*1.3*o);e.key!==s.key&&await a.jump(s,S(e.x,s.x0+e.half,s.x1-e.half));let r=Yo(a,t),n=vo(a,t).slice(1),{x0:c,x1:h}=a.
ground,l=e.x>(c+h)/2?-1:1,f=!i.exits(a.ground,l)&&i.exits(a.ground,-l)?-l:l,k=f>0?h:c,d=i.view((c+h)/2,a.ground.y-1),u=f>0?Math.max(d.x1,h):Math.min(d.x0,c),w=u+f*110*o,p=Math.abs(
u-k)>12?k-f*24*o:null,m=J=>J.loop(J.pick("quiet")),y=J=>a.play(J),b=n.reduce((J,Xt)=>J+Xt.half*2,0),g=Math.max(0,h-c-or*o-e.half),M=Math.min(b,g),x=k-f*S(or*o+Math.max(0,g-M)*.6,0,
or*1.4*o),v=J=>a.shake(2+6*J);for(let J of[.35,.6,.9]){if(v(J),J>.5)for(let Xt of n)r(Xt,se=>(se.dir=f,se.loop(se.pick("scared"))));await a.wait(560)}let W=a.mute(n);await a.walk(x,
"run"),e.dir=f,a.set("stare");let A=[...n].sort((J,Xt)=>(Xt.x-J.x)*f),O=Qi(A,x-f*(e.half+(A[0]?.half||0))*.95,-f,Math.max(1,M-e.half));for(let[J,Xt]of O)r(J,async se=>{se.key!==a.pet.
key?await se.jump(a.ground,S(Xt,...se.range())):await se.walk(S(Xt,...se.range()),"run"),se.dir=f,se.loop(se.pick("scared"))});a.says(e,"A dragon! Stand behind me!",1900,{as:"yelp"}),
await y("enguard"),a.set("guard");let R=hf({x,y:e.y,dir:f,cell:e.cell},..._y),j=new nc(a,w,-f,[e,...n]),F=new Zs(a,[e]),N=j.stand(lf,...Xs,R[0],-f),C=async({eye:J=null,rounds:Xt,gait:se="\
gallop"}={})=>{se==="gallop"?await j.up(180):await j.turn(f),j.eye=J;let We={gait:se,rounds:Xt,stop:!1},la=w+(j.hold==="log"?f*ls*o/2:0);if(p===null)return j.go(la,We);(p-j.x)*f>0&&
await j.go(p,We),await j.flies(la,{out:!0,high:j.hold==="log"?20:34})},_=async(J,{sniffs:Xt,...se}={})=>{j.dir=-f,p!==null&&(await j.flies(p,{high:j.hold==="log"?20:34}),se.heavy&&
v(.8)),J!==void 0&&await j.run(J,se)};a.risks.push(()=>j.gone=!0),a.eyes=()=>j.x,F.prop.el.style.zIndex=6,j.eyes="wide",W(),await a._(_(N+f*26*o,{slide:34,heavy:!0})),W=a.mute(n),j.
eye=e,a.sound("drumroll",{loud:.5}),await a._(j.to({wing:1,nod:.35,hy:-4,hx:5},620)),await a.wait(420),j.to({wing:.2,nod:-.05,hy:3,hx:-5},120).then(()=>j.jump(4,200)),j.says("yip"),
a.says(j.top,"Woof!",1100),j.eyes="look",await a.wait(500),j.pants=!0,j.joy=1,await a._(j.to({wing:0,nod:0,hy:0,hx:0},300)),await a.wait(700),j.to({...iu,...su,wing:.3},300),a.set(
"charge"),await a.carry(340,()=>{}),j.pants=!1;let B=e.x,[H]=hf({x:0,y:0,dir:f,cell:e.cell},12.5,33.4),D=j.head(...Xs,{...j.P,...iu})[0]-H;await a.carry(Math.max(260,Math.abs(D-B)/
o/95*1e3),J=>e.x=B+(D-B)*J),(J=>{F.hide(),j.hold=J,j.P.jaw=0,a.sound("snap",{x:j.x})})("lance");let q=y("robbed");j.eyes="wide",await a.wait(260),await a._(j.to({bow:0,hy:-3,nod:.15,
wing:0},240)),j.eyes="happy",j.flaps=.5,await a._(j.to({nod:0,hy:0},160)),await a._(j.jump(7,260)),await a._(j.jump(9,280)),j.flaps=0,j.eyes="look",j.eye=e,await a._(q),a.set(e.pick(
"quiet"));let ot=async(J=1)=>{await a._(j.to({sit:0,...lf},380)),await a.wait(120),j.hold="",F.dir=f,F.show(...j.head(...Xs),-lf.nod),j.P.jaw=.8,j.eye=F,await a._(F.fly(...R,100,{high:0,
a:0})),a.sound("clatter",{x:R[0],loud:.5}),await a._(j.up(260)),await a._(j.go(N+f*13*o,{back:!0})),j.joy=1,await a._(j.sit()),j.pants=!0;for(let Xt of[e,F,e].slice(0,J))j.eye=Xt,await a.
wait(360)},I=async()=>{await a.walk(x),e.dir=f;let J=y("picks");await a.wait(690),F.hide(),await a._(J),j.eye=e},et=async(J,Xt,se)=>{let We=y("hurls");j.joy=1;let la=j.up(180).then(
()=>j.go(N+f*34*o,{back:!0,rounds:2.9})).then(()=>j.to({bow:1,hy:5},150));await a.wait(860),F.dir=f,F.show(...hf(e,10,28),.5),j.eye=F,j.pants=!1;let Ea=a._(F.fly(J,e.y-3*o,Xt,{high:se,
a:-Math.PI*3}));return await a._(la),await a.wait(170),await a._(j.to({bow:0,hy:0,nod:.2},160)),{lands:Ea,has:We}};a.set(e.pick("quiet"));let ie=a.walk(x);await a._(j.go(N,{back:j.
x*f<N*f})),await ie,e.dir=f,await ot(3),W();for(let J of n)r(J,Xt=>(Xt.dir=f,m(Xt)));await I(),a.says(e,"Shoo!",1100,{as:"cross"});let Vt=Math.abs(u-e.x)/o,Kt=J=>et(u+f*60*o,S(700+
Vt*1.1,1050,2200),J),Zt=await Kt(146),Qt=a._(j.turn(f).then(()=>C({eye:F})));await Zt.lands,F.hide(),a.sound("clatter",{x:u,loud:.5}),await Zt.has,e.dir=f,a.set(e.pick("quiet")),await Qt,
await a.wait(500),j.hold="lance",j.flaps=.4,await a._(_(N,{slide:20})),j.flaps=0,j.eye=e,await ot(),await I();let he=y("feints");j.up().then(()=>j.to({bow:.9},220)),await a.wait(1320),
j.pants=!1;let $t=C();await a._(he),a.set("sniggers");for(let[J,Xt]of n.entries())r(Xt,async se=>(await se.wait(J*140),await se.act("tickle",{rate:1.2}),m(se)),3500);await a._($t),
await a.wait(900),j.joy=0,j.eyes="look",await a._(_()),j.dir=-f,p===null?Object.assign(j.P,ru):await a._(j.to(ru,260)),j.eye={x,y:e.y},j.sniffing=!0;for(let[J,Xt]of[[104,420],[84,300],
[56,380]])await a._(j.go(N+f*J*o,{rounds:1.8})),await a.wait(Xt);j.sniffing=!1,await a._(j.up(280)),a.says(j.top,"?",1e3),j.says("huh"),j.eye=e,await a._(j.sit()),await a._(j.to({nod:.22,
hx:3},200)),await a.wait(600),await y("enguard"),a.set("guard"),j.joy=1,j.eyes="wide",j.P.ear=.6,await a._(j.to({nod:0,hx:0,hy:-3},120)),await a.wait(380),j.eyes="look",j.P.ear=0,await a.
_(j.run(N,{slide:16})),j.eye=e,await a.wait(300);let be=await Kt(170),xe=a._(C({eye:F}));await a.all([be.lands,be.has]),F.hide(),e.dir=f;let T=a.play("proud",{rate:1.7});await xe,await T,
a.set("stare"),await a.wait(250),a.sound("cricket",{loud:.6}),await a.wait(1300);for(let J of[.4,.7])v(J),await a.wait(420);j.hold="log",j.joy=1;let U=N+f*26*o;await a._(_(U,{slide:26,
heavy:!0})),j.eye=e,await a.wait(380),await a._(j.to({hy:9,hx:-4,bow:.8},340)),j.hold="",j.P.jaw=.8;let at=a.prop(jd(),0,0,"pxm-back"),[pt,ft]=j.head(34,40);at.el.style.transformOrigin=
"50% 50%";let Ft=(J,Xt)=>{at.at(J,Xt),f>0?at.el.style.transform+=" scaleX(1)":at.el.style.transform+=" scaleX(-1)",at.el.style.clipPath=""};await a.carry(240,J=>Ft(pt,ft+8*o+(e.y-ft-
8*o)*J*J)),v(.8),a.sound("knock",{x:pt}),e.dir=f,await a.carry(200,J=>Ft(pt,e.y-5*o*Gt(J))),Ft(pt,e.y),await a._(j.to({hy:0,hx:0,bow:0,jaw:0},220)),await a._(j.sit()),j.pants=!0,await a.
wait(600),a.says(e,"That is not my lance.",1800),j.pants=!1,j.joy=0,j.to({hy:7,ear:-.3},400),a.wait(450).then(()=>j.says("whine")),await a.wait(1200),j.to({hy:0,ear:.6},160),j.eyes=
"wide",j.says("yip"),a.says(j.top,"!",800),await a.wait(500),j.eyes="look",j.P.ear=0,await a._(C({rounds:2.9})),await a.wait(500),j.hold="lance",j.joy=1,await a._(_(N,{slide:20})),
j.eye=e,await ot(),await I(),a.set("guard"),a.says(e,"Good boy.",1700),await a.wait(700),j.pants=!1,j.eyes="happy",j.joy=.5,await a._(j.up()),await a._(j.go(N)),await a._(j.sit()),
await a._(j.to({hy:13,hx:-6},420)),a.sound("drumroll",{loud:.5}),a.shot([e],j.prop);let le=y("dubs");for(let J of[1080,1370]){await a.wait(J);let[Xt,se]=j.head(22,18);for(let[We,la]of[
[-1,-.4],[-.3,-1],[.8,-.6]])a.bit(Xt,se,{color:"#fff0a0",size:2*o,ms:420,to:[[We*13*o,la*13*o,0]]})}await a._(le),a.endShot();let pe=y("sheathes").then(()=>a.set(e.pick("quiet")));
a.sound("fanfare",{loud:.7}),a.burst(j.x-f*20*o,a.ground.y-80*o,["#f2b632","#ffe48a","#d62f3f","#8563d6"],18,34*o,2*o),j.joy=1,j.flaps=.9;for(let J of n)r(J,async Xt=>(await Xt.act(
"party",{rate:1.2}),m(Xt)),3200);await a._(j.up());for(let J=0;J<2;J++)await a._(j.jump(15,380));j.flaps=0,j.eyes="look",await a._(pe),j.eye=e,await a._(j.go(N-f*14*o)),await a._(j.
to({hy:8,hx:-7,bow:.7,jaw:.6},260)),j.prop.el.style.zIndex=6,j.eyes="happy",j.tongue="lick",j.lap=-.6,await a.wait(150);let Z=y("licked");await a.carry(520,J=>(j.lap=-.6+1.5*it(J),
j.P.hy=8-6*it(J),j.P.bow=.7*(1-it(J)))),j.tongue="",j.pants=!0,await a._(j.to({hy:0,hx:0,jaw:0},220)),j.prop.el.style.zIndex="",Z.then(()=>a.set(e.pick("quiet"))),await a.wait(1500),
j.pants=!1,j.eyes="look",a.says(j.top,"Woof!",1e3),j.says("woof"),await a.wait(700),await a._(j.go(U,{back:!0})),await a._(j.to({...su,hy:14,hx:-4,bow:.9},340)),j.hold="log",j.P.jaw=
0,at.away(0),a.sound("snap",{x:j.x}),await a._(j.to({hy:0,hx:0,bow:0},260));let Ut=C({gait:"trot"});await a.wait(500);for(let J of[e,...n])r(J,async Xt=>(await Xt.act("hello",{rate:1.2}),
m(Xt)),3e3);await a._(Ut),j.leave();for(let J of[e,...n])i.count(J,"dragon");await a.wait(500)}},nu={dragon:jy};var cu=(a,t)=>a.do(async e=>{await Kr(e,t,1.1),await e.act("failed",{rate:1.4}),Ay(e)?await uc(e,t):e.loop(e.idle())},9e3),Ay=a=>{let t=a.world.spots.fought;return!!t&&Math.abs(a.x-
t.x)<t.half+a.half+20*a.world.unit},uc=async(a,t)=>{let e=a.world.spots.fought;e&&(e.has(a)&&await e.out(a,t),await a.walk(S(e.x+t*(e.half+a.half+22*a.world.unit),...a.range())),Oe(
a,e),a.loop(a.idle()))},lu={sweep:async(a,t,e,o,i)=>{let s=a.world.spots.of(t);await a._(t.walk(s.x+o*47*a.u)),Oe(t,s),e.do(n=>(Oe(n,t),n.loop(n.pick("scared"))));let r=a.play("swe\
ep");for(let[n,c]of i.entries())if(await a._(Ba(t,()=>t.player.f>=c||t.player.id!=="sweep")),a.sound("thump",{x:s.x,loud:.5+n*.2}),n<i.length-1)e.pet.wobble(.35+n*.2);else if(!a.firm){
let h=cu(e,-o);return a.react("laugh"),await a._(r),a._(h)}await a._(r)},loud:async(a,t,e,o,i)=>{let s=a.world.spots.of(t);await a._(t.walk(s.x+o*62*a.u)),Oe(t,s),e.do(n=>(Oe(n,t),
n.loop(n.idle())));let r=a.play("loud");for(let[n,c]of i.entries())if(await a._(Ba(t,()=>t.player.f>=c||t.player.id!=="loud")),n<i.length-1)e.pet.wobble(.25+n*.2),n||e.do(h=>h.loop(
h.pick("scared")));else{let h=cu(e,-o);return a.react("ouch"),await a._(r),a._(h)}},knife:async(a,t,e,o,i)=>{let s=a.world.spots.of(t);await a._(t.walk(s.x+o*(e.pet.half+49*a.u))),
Oe(t,s),e.do(c=>(Oe(c,t),c.loop(c.idle())));let r=a.play("knife");await a._(Ba(t,()=>t.player.f>=i[0]||t.player.id!=="knife")),e.do(c=>c.loop(c.pick("scared"))),a.react("ouch"),await a.
_(Ba(t,()=>t.player.f>=i[1]||t.player.id!=="knife")),a.says(e.pet,"I was just leaving.");let n=e.do(async c=>{await c.wait(700),await s.out(c,-o),await c.stride(S(c.x-o*90*a.u,...c.
range()),c.pack.moves.flee||c.pack.moves.run||c.pack.moves.walk),Oe(c,t),c.loop(c.pick("scared"))},9e3);await a._(r),await a._(n)}},hu={squatter:{lead:a=>!!a.pack.spot?.tools,pick:a=>{
let t=a.world.spots.of(a);return t.on&&t.sitter&&t.sitter!==a?[t.sitter]:null},play:async(a,t)=>{let e=a.pet,o=a.world,i=o.spots.of(e),s=e.pack.spot,r=a.u,n=null;if(!i.sitter||i.sitter===
e){if([n]=a.invite(!0,t),!n||(n.do(async M=>{M.key!==e.key&&await M.jump(e.ground,M.x),M.loop(M.idle())}),!i.on&&!await a._(i.build(e))))return;await a.wait(900);let[p,m]=e.range(),
y=t.x<i.x?1:-1,b=M=>M>0?m-i.x:i.x-p,g=b(y)>80*r?y:b(-y)>b(y)?-y:y;if(await a._(i.out(e,g)),await a._(e.walk(S(i.x+g*96*r,p,m))),e.dir=g,e.loop(e.pick("quiet")),await a._(n.do(M=>i.
enter(M),12e3)),i.sitter!==t)return;n.do(M=>M.loop(M.pick("quiet"))),await a.wait(1600)}e.key!==i.key&&await a._(e.jump(i.surface,S(i.x+(e.x<i.x?-1:1)*100*r,...e.range(i.surface)))),
a.star=e,i.keeps=t,a.risks.push(()=>{i.keeps===t&&(i.keeps=null)});let[c,h]=e.range(),l=e.x<i.x?-1:1,f=i.x+l*74*r>=c&&i.x+l*74*r<=h?l:-l,k=[i.x+f*(74*r+e.half),i.x-f*100*r];if(Oe(e,
i),t.asleep||(n||=a.invite(!0,t)[0]),He(a,Math.min(...k),Math.max(...k)),await a._(e.glance("notice")),a.says(e,st(s.mine),1800),await a.wait(900),await a._(e.walk(i.x+f*64*r,"run")),
Oe(e,i),n||=a.invite(!0,t)[0],!n||i.sitter!==t)return;await a._(Y0(e));let d=D0(t),u=Object.keys(s.tools).filter(p=>p!==i.last),w=st(u);if(i.last=w,d==="unmoved")await By(a,e,n,f);else if(d===
"hide"&&Math.random()<.5)await Ry(a,e,n,f);else{if(Math.random()<xa.spite)return Cy(a,e,n,f);d==="stomp"&&await Sy(a,e,n,f),n.here&&i.sitter===t&&(a.shot([e,t],i.front),await lu[w](
a,e,n,f,s.tools[w]),a.endShot())}i.keeps=null,i.sitter===t&&n.here&&await a._(n.do(p=>uc(p,-f))),!(!i.on||i.sitter&&i.sitter!==e)&&(o.count(e,"squatter"),await a._(i.enter(e))&&(i.
rest(e),a.says(e,st(s.back),1800),await a.wait(2e3)))}}};async function Sy(a,t,e,o){let i=e.pet.pick("stomp"),s=e.pet.pack.total(i)/e.pet.pack.fps(i)*1e3,r=!1;t.loop(t.idle()),e.do(
async n=>{Oe(n,t),n.loop(i),await n.wait(s*.4),r=!0,n.pack.quakes?.[i]||n.world.quake(n,Math.max(.5,n.pack.heavy||0)),await n.wait(s*.6),n.loop(n.idle())}),await a._(Ba(t,()=>r,3e3)),
a.react("ouch"),await a._(Kr(t,o,.9)),await a._(t.act("failed",{rate:1.4}))}async function By(a,t,e,o){let i=a.world.spots.of(t),s=e.pet,r=t.pack.spot,n=()=>e.do(f=>(Oe(f,t),f.loop(
f.pick("unmoved"))));n(),a.firm=!0,await lu.sweep(a,t,{...e,pet:s,do:n},o,r.tools.sweep),await a._(t.act("snubbed",{rate:1.3}));let{body:c}=s.pack,h=i.lift(s)+(c.back??(c.h-(c.over||
0))*.86)*s.cell;await a._(t.walk(i.x+o*(i.half+t.half*.75))),await a._(t.jump(i.surface,i.x,{high:s.high+10*a.u,seat:h,on:s})),t.loop(t.pick("quiet")),a.says(t,st(r.top),2200),a.react(
"laugh"),a.shot([t,s],i.front),await a.wait(5200),a.endShot(),a.says(s,"…",900),await a.wait(900),i.keeps=null;let l=e.do(f=>uc(f,-o));t.loop(t.pick("scared")),await a.wait(140),
await a._(t.jump(i.surface,i.x,{high:12*a.u,seat:i.lift(t)})),await a._(l)}async function Ry(a,t,e,o){let i=a.world.spots.of(t),s=e.pet,r=s.pick("hide"),n=!1;e.do(async c=>{n=!0,await c.
play(r),c.loop(c.idle())},14e3),await a._(Ba(t,()=>n,2e3)),await a.wait(600),t.loop(t.pick("thinking")),await a.wait(1500),a.says(t,"Hm. Nobody.",1200),await a._(t.walk(i.x+o*(i.half+
t.half*.75))),await a._(t.jump(i.surface,i.x,{high:40*a.u,seat:i.lift(s)+s.pack.body.h*s.cell*.5,on:s})),a.sound("squeak",{by:s,x:s.x}),a.shot([t,s],i.front),a.wait(900).then(()=>a.
endShot()),a.react("laugh"),e.do(c=>c.act("tickle",{rate:1.2})),await a._(Kr(t,o,1)),await a._(t.act("scared",{rate:1.3})),i.keeps=null,await a._(e.do(c=>uc(c,-o)))}async function Cy(a,t,e,o){
let i=a.world.spots.of(t);a.says(t,st(t.pack.spot.spite),1800),e.do(r=>(Oe(r,t),r.loop(r.pick("scared")))),await a.wait(700),await a._(t.walk(i.x+o*(t.pack.spot.gap+4)*a.u)),a.shot(
[t,e.pet],i.front);let s=i.takeApart(t);e.do(async r=>{await Ba(t,()=>t.player.id===t.pack.spot.apart&&t.player.f>=24,3e3),i.keeps=null,await i.out(r,-o),Oe(r,t),r.loop(r.pick("sca\
red"))}),await a._(s),a.endShot(),e.do(async r=>{await r.act("failed",{rate:1.3}),await r.walk(r.room(r.x-o*60*a.u))}),a.react("laugh"),await a._(t.act("done"))}var wa=async(a,t,e,o=1900)=>{t.say(e,null,o),a.voice(t),await a.wait(o)},Ra=a=>a.loop(a.pick("quiet")),Iy=a=>{let{W:t,feet:e}=a.pack,o=c0(a.player.pic);for(let i=0;o&&i<e.y;i++)if(o[i*
t+e.x])return(e.y-i-2)*a.cell;return a.high},ff=async(a,t,e,o=460)=>{await oa(a,S(e,...a.range()),t.ground.y,16*t.u,o),a.land(t.ground,a.x)},fu={bridge:{nice:!0,for:["brick:bridge"],
play:async(a,t)=>{let e=a.pet,o=t.pet,i=33*e.cell,s=36*e.cell,r=47*e.cell+o.half;await a.walk(a.inside(e.x,r+o.half));let n=o.x<e.x?-1:1,c=a.play("bridge",{stay:[76,98],closed:!0});
await a._(t.do(async f=>{await Ue(f,a,S(e.x+n*r,...f.range()),"walk"),f.dir=-n,Ra(f)})),await $e(a,74);let h=!1,l=t.do(async f=>{await oa(f,e.x+n*s,e.y-i,24*a.u),f.dir=-n;let k=async d=>{
let u=f.x;f.loop(f.pack.moves.walk.id),await f.over(Math.abs(d-u)/(26*a.u)*1e3,w=>{f.x=G(u,d,w)})};await k(e.x),Ra(f),a.best([e,f]),await f.wait(500);for(let d=0;d<2;d++)await f.over(
380,u=>{f.y=e.y-i-9*a.u*Gt(u)}),a.shake(3),a.sound("thump",{x:f.x,loud:.8}),a.sound("creak",{x:e.x,loud:.5});await f.wait(700),a.endShot(),await k(e.x-n*s),await ff(f,a,e.x-n*r),f.
dir=n,h=!0,Ra(f)},24e3);await a._(de(e,()=>h,2e4)),await a._(l),e.player.go(100),await a.wait(3700),await c,fa(e,o),a.react("laugh"),a.set(e.pick("unmoved")),await wa(a,e,"That is \
two coins."),await a._(t.do(async f=>{await f.act("scared",{rate:1.3}),f.dir=-n,await f.stride(n<0?f.range()[1]:f.range()[0],df(f))}))}},statue:{for:["brick:thinker"],play:async(a,t,e)=>{
let o=a.pet,i=t.pet,s=34.5*o.cell,[r,n]=Ha(o,i,De(o,i,1.4)),c=a.play(e,{stay:[78,100],seat:!0});await a._(t.do(async l=>{await Ue(l,a,n,"walk"),l.dir=-r,Ra(l)})),await $e(a,78),await a.
_(t.do(async l=>{await oa(l,o.x,o.y-s,26*a.u),l.dir=o.dir,Ra(l),await l.wait(1100),await l.act("thinking"),Ra(l)},14e3)),o.player.go(102),await $e(a,134);let h=t.do(async l=>{l.loop(
l.pick("scared")),await l.wait(260),await ff(l,a,n),l.dir=-r,Ra(l)});await c,await a._(h),a.react("ouch"),fa(o,i),a.set(o.pick("unmoved")),await wa(a,o,"I nearly had it. Since 1904\
.",2300),await a._(t.do(l=>l.act("tickle")))}},dance:{nice:!0,for:["brick:shuffle"],play:async(a,t,e)=>{let o=a.pet,i=t.pet,s=De(o,i,1)+26*o.cell;await a.walk(a.inside(o.x,o.half+20*
o.cell));let[r,n]=Ha(o,i,s),c=a.play(e,{stay:[44,92],duel:!0});await a._(t.do(async k=>{await Ue(k,a,n,"walk"),k.dir=-r,Ra(k),await k.wait(900),k.loop(k.pick("party"))})),await a.wait(
2200);let[h,l]=i.range(),f=o.x-r*s;f>=h&&f<=l&&await a._(t.do(async k=>{await k.jump(a.ground,f,{high:o.high+18*a.u}),k.dir=r,k.loop(k.pick("party"))})),await a.wait(2e3),await $e(
a,88),o.player.go(93),await $e(a,97),t.do(Ra),await c,fa(o,i),await a.all([a._(o.act("done")),t.do(k=>k.act("done"))]),a.world.together.bond(o,i,2)}},agree:{for:["brick:right"],play:async(a,t,e)=>{
let o=a.pet,i=t.pet,[s,r]=Ha(o,i,De(o,i,1.5));o.dir=s;let n=a.play(e,{stay:[26,46],asked:!0});await a._(t.do(async c=>{await Ue(c,a,r,"walk"),c.dir=-s,Ra(c)})),o.player.opts={...o.
player.opts,dir:void 0},await wa(a,i,"The moon is a lamp."),o.player.go(48),o.player.stay=[96,114],await a.wait(3e3),await wa(a,i,"You owe me ten coins."),o.player.go(117),await $e(
a,160),o.player.go(94),o.player.stay=[96,114],await a.wait(500),await wa(a,i,"You are always wrong."),await a.wait(1700),a.react("laugh"),o.player.go(117),await n,await a._(t.do(c=>c.
act("tickle"))),a.set(o.pick("unmoved")),await a.wait(900)}},count:{for:["nimbo:strawberry"],by:a=>!!a.pack.hands,play:async(a,t,e)=>{let o=a.pet,i=t.pet,s=o.pack.props.berry,r=34.5*
o.cell,n=r+20*o.cell+i.half,[c,h]=i.range(),l=i.x<o.x?-1:1;(l>0?o.x+n>h:o.x-n<c)&&(l=-l),(l>0?o.x+n>h:o.x-n<c)&&await a.walk(S(l>0?h-n:c+n,...o.range())),o.dir=l;let f=a.play(e,{stay:[
203,206],kept:!0});await a.wait(4200);let k=t.do(async g=>{await Ue(g,a,S(o.x+l*n,...g.range()),"walk"),g.dir=-l,Ra(g)});await $e(a,203),await a._(k),await wa(a,i,"Three.",1700);let d=o.
x+l*r,u=o.y,w=i.pack.hands.at[1]>-3,p=w?[8,s.h-2]:[8,3],m=wc(i,"berry",{...s,grip:p}),y=a.prop(s,d,u,"",{of:[o,i],cell:o.cell});o.player.opts={...o.player.opts,taken:!0};let b=t.do(
async g=>{g.dir=-l;let M=Math.abs(sa(g)[0]-g.x);await g.walk(S(d+l*M,...g.range())),g.dir=-l,g.loop(g.pack.moves.carry.id,{item:"nothing",stay:[0,1]}),await g.wait(320),await g.over(
380,x=>{let[v,W]=sa(g),A=G(1,g.cell/o.cell,it(x));y.at(G(d,v,it(x)),G(u,W+(s.h-p[1]-.5)*o.cell,it(x)),0,0,A)}),m&&(g.item="berry",g.loop(g.pack.moves.carry.id,{item:"berry",stay:[0,
1]})),y.away(0),a.sound("pop",{x:g.x}),await g.wait(500),g.say("And now there are none.",null,2200),a.voice(g),await g.wait(900),g.dir=l,await g.stride(l>0?g.range()[1]:g.range()[0],
{...g.pack.moves.carry,rate:3}),await g.duck(),g.item=null,await g.wait(700),await g.rise(),await g.act("tickle")},26e3);await a._(de(o,()=>i.dir===l,9e3)),o.player.go(207),await f,
a.react("laugh"),a.set(o.pick("thinking")),await a.wait(1900),a.set(o.idle()),await wa(a,o,"Two."),await a._(b)}},ride:{nice:!0,for:["nimbo:kinto"],play:async(a,t,e)=>{let o=a.pet,
i=t.pet,s=a.u,[r,n]=Ha(o,i,De(o,i,1.3)),c=a.world.together.mood(o,i)>-3&&(i.pack.heavy||0)<1,h=a.play(e,{stay:[58,118],rider:!0});await a._(t.do(async p=>{await Ue(p,a,n,"walk"),p.
dir=-r,Ra(p)})),await $e(a,52);let l=()=>o.y-Iy(o);if(await a._(t.do(async p=>{await oa(p,o.x,l,26*s),p.dir=o.dir,p.loop(p.pick(c?"party":"done"))})),!c){let p=i.y;await a.carry(420,
y=>{p=l(),i.y=p,i.x=G(i.x,o.x,y)}),await a._(t.do(async y=>{a.sound("slide",{x:y.x}),y.loop(y.pick("scared")),await y.over(520,b=>{y.y=G(p,a.ground.y,b*b)}),y.land(a.ground,y.x)})),
a.react("ouch"),a.quake(.5);let m=t.do(async y=>{await y.wait(700),await y.walk(n),y.dir=-r,await kf(y)});await wa(a,o,"Only for the pure of heart.",2300),o.player.go(120),await h,
await a._(m),a.world.together.bond(o,i,-1);return}let f=!0;a.tick(()=>f?(i.x=o.x,i.y=l(),i.dir=o.dir,!0):!1);let[k,d]=o.range(),u=o.x,w=o.dir;Math.abs((w>0?d:k)-o.x)<60*s&&(w=-w);for(let p of[
w>0?d:k,S(u-w*30*s,k,d),u]){let m=o.x;Math.abs(p-m)<4*s||(o.dir=p<m?-1:1,a.sound("wind"),await a.carry(Math.max(700,Math.abs(p-m)/(95*s)*1e3),y=>{o.x=G(m,p,it(y))}))}f=!1,await a._(
t.do(async p=>{await ff(p,a,Ha(o,p,De(o,p,1.25))[1]),fa(p,o),Ra(p)})),o.player.go(120),await h,fa(o,i),await a.all([a._(o.act("thanks")),t.do(p=>p.act("done"))]),a.world.together.bond(
o,i,3)}},hydrants:{nice:!0,for:["nimbo:captcha"],by:a=>a.pack.id==="brick",play:async(a,t,e)=>{let o=a.pet,i=t.pet,s=o.cell,r=o.pack.props.hydrants,n=36*s,c=n+2*Math.max(o.half,i.half),
h=S(o.x+(i.x<o.x?-1:1)*(n+o.half),a.ground.x0+c,Math.max(a.ground.x0+c,a.ground.x1-c)),l=i.x<o.x?-1:1,f=S(h-l*(n+o.half),...o.range()),k=S(h+l*(n+i.half),...i.range()),d=()=>{o.dir=
l,a.set(o.pick("quiet")),t.do(y=>{y.dir=-l,Ra(y)})},u=()=>{a.set("stare"),t.do(y=>y.loop("stare"))},w=null,p=y=>{let b=w;w=a.prop(r(y),h,a.ground.y,"",{of:[o,i],cell:s}),b?.away(0),
a.world.sounds.effect(y.on?"tick":"pop",{x:h})};await a.all([a.walk(f),a._(t.do(async y=>Ue(y,a,k,"walk")))]),d(),w=a.prop(r({}),h,a.ground.y,"",{of:[o,i],cell:s}),w.at(h,a.ground.
y,w.h),await a.carry(700,y=>w.at(h,a.ground.y,w.h*(1-it(y)))),await a.wait(900);let m=[];a.play(e,{at:44,stay:[104,105],board:!0});for(let[y,b]of[6,5,4,1].entries())y===3&&o.player.
go(84),await $e(a,[61,79,97,97][y]),m.push(b),p({on:m}),await a.wait(120);o.player.stay=[104,105],await wa(a,o,"Four.",1300),await wa(a,i,"Five.",1300),await wa(a,o,"That one is a \
bin.",1700),t.do(y=>y.loop("knock",{side:!0})),await a.wait(420),p({on:[...m,8]}),await wa(a,i,"It has a hat.",1500),o.player.play(e,{at:90,stay:[92,102],board:!0,rate:2}),t.do(y=>y.
loop("knock",{side:!0,at:5,stay:[5,23],rate:1.6}));for(let[y,b]of[600,480,340,240,180,140,120,120].entries())p({on:y%2?[...m,8]:m}),await a.wait(b);p({page:"wrong"}),a.sound("buzz",
{x:h}),a.shake(3),d(),await a.wait(900),u(),await a.wait(1500),await wa(a,o,"It was never three.",1700),await wa(a,i,"Finally we agree.",1700),p({page:"robot"}),d(),await a.wait(1300),
u(),a.sound("sting"),a.wait(900).then(()=>a.sound("cricket")),await a.wait(1900),await wa(a,i,"I am a brick.",1500),await wa(a,o,"I am the weather.",1600),p({page:"ok"}),a.sound("b\
ell",{x:h}),d(),await a.wait(1500),await a.carry(600,y=>w.at(h,a.ground.y,w.h*it(y))),w.away(0),await a.all([a._(o.act("done")),t.do(y=>y.act("done"))]),a.world.together.bond(o,i,2)}},
bolt:{for:["nimbo:zeus"],play:async(a,t)=>{let e=a.pet,o=t.pet,i=a.u,s=40*e.cell+o.half*.3,[r,n]=o.range(),c=o.x<e.x?-1:1;(c>0?e.x+s>n:e.x-s<r)&&(c=-c),(c>0?e.x+s>n:e.x-s<r)&&await a.
walk(S(c>0?n-s:r+s,...e.range())),e.dir=c;let h=a.play("zeus",{stay:[38,54],guest:!0}),l=S(e.x+c*s,...o.range());await a._(t.do(async f=>{await Ue(f,a,l,"walk"),f.dir=-c,Ra(f)})),await $e(
a,38);for(let f=0;f<2;f++)e.player.go(f?56:void 0),o.pack.insulated?(await $e(a,87),a.sound("crackle",{x:o.x}),a.burst(o.x,o.y-o.high*.5,["#ffe168","#ffffff"],16,48*i,2*i),t.do(k=>k.
loop(k.pick("unmoved"))),await a.wait(700),await wa(a,o,f?"Was that the second one?":"That tickled.",1600)):(await $e(a,78),await a._(t.do(async k=>{k.loop(k.pick("leap")),k.air=!0,
k.on="",a.sound("hop",{x:k.x}),await k.over(900,d=>{k.y=a.ground.y-48*i*Math.min(1,1.5*Gt(d))}),k.land(a.ground,k.x),k.loop(k.pick(f?"party":"quiet"))})),await wa(a,o,f?"Missed aga\
in.":"Missed.",1300)),f||await $e(a,104);await h,a.react("laugh"),await a._(e.act("failed")),await a._(t.do(f=>f.act("tickle")))}}};var ia=(a,t)=>a+Math.random()*(t-a),_o=(a,t)=>!!a.pack.states[t],$a=(a,t)=>!!a.pack.anims[t],ku=a=>a.act(_o(a,"shout")?"shout":"hello",{rate:1.3}),kf=a=>a.act(_o(a,"snubbed")?"snub\
bed":"failed"),df=a=>a.pack.moves.flee||a.pack.moves.run||a.pack.moves.walk,fa=(a,t)=>{a.dir=t.x<a.x?-1:1},De=(a,t,e=1)=>(a.half+t.half)*e,Ny=(a,t)=>a.pack.total(t)/a.pack.fps(t),$e=(a,t,e=a.
pet)=>a._(de(e,()=>e.player.f>=t,2e4)),du=(a,t)=>[a.x+t.from[0]*a.cell,a.y-t.from[1]*a.cell],Ty=({w:a,h:t,px:e,grip:[o,i]})=>({w:t,h:a,px:Array.from({length:a*t},(s,r)=>e[(t-1-r%t)*
a+Math.floor(r/t)]),grip:[t-1-i,o]}),Gy=({w:a,h:t,px:e,grip:[o,i]})=>({w:a,h:t,px:[...e].reverse(),grip:[a-1-o,t-1-i]}),Dy=(a,t)=>a.pack.hands?.up?Gy(t):Ty(t),wc=(a,t,e)=>{let o=a.
pack.hands;return o?(o.items[t]??=(i,s,r)=>{let n=Math.round(s+o.at[0])-e.grip[0],c=Math.round(r)>=T0(a.pack)?Math.round(r)-e.h+1:Math.round(r+o.at[1])-e.grip[1],h=()=>{let l=(k,d)=>o.
cell&&Math.abs(d-e.grip[1])<3&&o.cell(i,n+k,c+d);e.px.map((k,d)=>k&&!l(d%e.w,Math.floor(d/e.w))&&k).forEach((k,d)=>k&&o.rect(i,n+d%e.w,c+Math.floor(d/e.w),1,1,k))};o.whole?o.whole(
s,r,h):h()},o.items[t].grip=o.at,!0):!1},Ha=(a,t,e)=>{let[o,i]=a.range(),s=t.x<a.x?-1:1;return(s>0?a.x+e>i:a.x-e<o)&&(s=-s),[s,S(a.x+s*e,...t.range())]},Ue=async(a,t,e,o="run")=>(t.
enter(a),a.key!==t.pet.key?a.jump(t.ground,e):Math.sign(e-t.pet.x)!==Math.sign(a.x-t.pet.x)?a.jump(t.ground,e,{high:t.pet.high+14*t.u}):a.walk(e,o)),uu=async(a,t)=>{let e=a.pet;await $e(
a,80),$o(a,e.x+e.dir*36*e.cell,a.ground.y-2*a.u,14,18),wc(e,"minnow",{...pu,grip:[4,2]}),await a.play(e.pick("take"),{item:"minnow",dir:e.dir}),e.loop(e.pack.moves.carry.id,{item:"\
minnow",rate:.6}),a.says(e,"Got it!",1500);for(let o=0;o<2;o++){let i=e.y;a.sound("hop"),await a._(e.over(330,s=>e.y=i-12*a.u*Gt(s))),e.y=i}return await a.wait(700),o=>a.play(t,{at:80,
stay:[84,108],had:!0,steady:!0,dry:!0,...o})},Py=(a,t,e,o,i=["#8fd8ff","#5bb6f2","#d8f3ff"])=>{let s=Y(),r=0;a.tick(n=>{if(n-r<34)return n-s<o;r=n;let[c,h]=t(),[l,f]=e(),k=l-c+ia(-14,
14)*a.u,d=f-h;return a.bit(c,h,{color:st(i),size:2*a.u,ms:620,to:[[k*.3,Math.min(0,d)-16*a.u],[k*.7,Math.min(0,d)-14*a.u],[k,d,.8]]}),n-s<o})},Yy=(a,t,e=16)=>{for(let o=0;o<e;o++)a.
bit(t.x+ia(-1,1)*t.half,t.y-ia(0,.5)*t.high,{color:st(["#ffffff","#dfe6ee","#c3ccd6"]),size:ia(3,6)*a.u,delay:ia(0,900),ms:ia(700,1300),to:[[ia(-10,10)*a.u,-ia(20,44)*a.u,0]]})},Uo="\
#8b97c9",lo="#241822",wu=["#ffe168","#ff9a3d","#f0503c"],Hy=Lo({o:"#241822",m:"#9aa0b8",l:"#e4e7f4"},"...ooo...","...o.o...","...ooo...","...olo...","oo.olo.oo","olooloolo","omolol\
omo",".ommlmmo.","..ooooo.."),pu=Lo({o:"#5a3a10",a:"#ffd23f",b:"#e8a02a",k:"#241822"},".oooo.oo","oaaaaoao","oakaabbo","obbbboao",".oooo.oo"),$y=Lo({o:"#241822",w:"#f4f1ea",d:"#c9c\
2b6",y:"#f2c14e",Y:"#d99a2b",r:"#d8483f"},"......rryyrr......","....yyYyyyYyyy....","...yyyyYyyyYyyy...","owwwwwwwwwwwwwwwwo",".oddddddddddddddo.","...oooooooooooo...");var uf={...fu,...Qd,spotlight:{nice:!0,play:async(a,t,e)=>{let o=a.pet,i=t.pet,s=a.u,r=Math.max(o.half,i.half)*3,n=Math.min(a.ground.y-a.screen.y0,Math.max(o.high,i.high)*2.6),c=a.
ground.y;a.shade(.4);let h=a.box(0,0,r,n,"background:linear-gradient(#fff6c800,#fff6c84d);clip-path:polygon(42% 0,58% 0,100% 96%,92% 100%,8% 100%,0 96%);transform-origin:50% 0"),l={
x:o.x};h.el.classList.add("pxm-back");let f=()=>o.x;a.tick(()=>(l.x+=(f()-l.x)*.14,h.at(l.x-r/2,c-n),!0)),a.sound("key",{loud:.9}),a.set(e),await a.wait(Math.min(3200,Ny(o,e)*450));
let[k,d]=Ha(o,i,De(o,i,1.5));await a._(t.do(async p=>{await Ue(p,a,d,"walk"),p.dir=-k,await p.act("hello",{rate:1.3})})),f=()=>i.x,await a.wait(350),t.do(p=>p.loop(p.pick("party"))),
await a.wait(900),o.dir=k,await a.play(o.pick("scared"),{rate:1.3});for(let p=0;p<2;p++){let m=i.x;await a.walk(S(m-(p%2?-k:k)*De(o,i,.75),...o.range()),"run"),a.set(o.pick("done")),
await a.wait(420);let y=p%2?k:-k,[b,g]=i.range(),M=S(o.x+y*De(o,i,1.5),b,g);await a._(t.do(async x=>{await x.jump(a.ground,M,{high:o.high+16*s}),x.dir=-y,x.loop(x.pick("party"))})),
a.set(o.idle()),await a.wait(650),fa(o,i)}let u=Math.sign(i.x-o.x)||1;if(a.world.together.mood(o,i)>-3&&a.luck("room for two")<.6){await a.walk(S(i.x-u*De(o,i,.9),...o.range()),"ru\
n"),f=()=>(o.x+i.x)/2,o.dir=-u,await a.wait(300),a.sound("tada"),a.burst(l.x,c-n*.6,["#ffd45e","#ffffff","#ff9ec4"],24,100,2*s),await a.all([a._(o.act("done")),t.do(p=>p.act("done"))]),
a.world.together.bond(o,i,2);return}a.world.together.bond(o,i,-1),await a.walk(S(i.x-u*De(o,i,.6),...o.range()),"run");let w=t.do(async p=>{p.dir=-u,await p.fall(u*320,-320),await kf(
p)});await a.walk(i.x-u*De(o,i,.7),"run"),f=()=>o.x,await a.all([a._(o.act("done")),w])}},sword:{for:["cobble:sword"],play:async(a,t,e)=>{let o=a.pet,i=t.pet,s=a.u,r=o.pack.props.sword,
n=Dy(i,r),[c,h]=Ha(o,i,De(o,i,1.25)),l=a.play(e,{stay:[60,80],taken:!0,to:c});await $e(a,34),await a._(t.do(async M=>{await Ue(M,a,h,"walk"),M.dir=-c,await M.act("thinking")},14e3)),
await $e(a,60);let[f,k]=i.range(),d=De(o,i,1.25)+14*s,u=o.x-c*d>f&&o.x-c*d<k?-c:c,w=S(o.x+u*d,f,k),[p,m]=du(o,r),y=[p,m-(r.h-r.grip[1]-.5)*o.cell],b=null,g=t.do(async M=>{let x=M.x,
v=Math.max(20*s,a.ground.y-y[1]-(M.y-sa(M)[1])),W=u===c?o.x+c*De(o,i,.5):o.x;M.air=!0,M.on="",M.loop(M.pick("leap"));let A=wc(M,"sword",n),O=0;await M.over(900,R=>{M.x=G(x,w,R)+(u===
c?(W-x)*Gt(R):0),M.y=a.ground.y-v*Gt(R);let[j,F]=sa(M);if(!b&&(R>.5||R>.3&&Math.abs(j-y[0])<5*s)&&(O=R,b=a.prop(r,p,m,"",{of:[o,M],cell:o.cell}),o.player.go(81),a.react("notice"),a.
sound("clang",{x:p}),a.burst(p,y[1],["#ffe08a","#ffffff","#ffc53d"],22,90,2*s),M.pack.hands?.up&&(M.dir=-Math.sign(w-x)),A&&M.loop(M.pack.moves.carry.id,{item:"nothing"})),!b)return;
let N=it(Math.min(1,(R-O)/.3)),C=M.mirrored?-1:1,_=C*Math.PI*(M.pack.hands?.up?1:.5)*-N,B=G(1,M.cell/o.cell,N),H=(r.w/2-r.grip[0]-.5)*o.cell*B,D=(r.h/2-r.grip[1]-.5)*o.cell*B,X=G(y[0],
j,N)+H*Math.cos(_)-D*Math.sin(_),q=G(y[1],F,N)+H*Math.sin(_)+D*Math.cos(_);b.at(X,q+r.h/2*o.cell,0,_,B),N===1&&A&&!M.item&&(M.item="sword",M.loop(M.pack.moves.carry.id,{item:"sword"}),
b.away(0))}),M.land(a.ground,M.x),M.dir=M.x<o.x?1:-1,A?(M.item="sword",M.loop(M.pack.moves.carry.id,{item:"sword",rate:.01}),b.away(0)):(M.loop(M.pick("party")),a.tick(()=>{if(!b.el.
isConnected||!M.pack)return!1;let[R,j]=Xe(M);return b.at(R+M.dir*r.h*M.cell/4,j+r.h/2*o.cell,0,-M.dir*Math.PI/2,M.cell/o.cell),!M.gone})),await M.wait(500),a.sound("tada",{x:M.x}),
await M.over(420,R=>M.y=a.ground.y-10*s*Gt(R)),M.y=a.ground.y,await M.wait(900),M.dir=u,await M.stride(u>0?M.range()[1]:M.range()[0],M.pack.hands?{...M.pack.moves.carry,rate:1.8}:df(
M)),await M.duck(),M.item=null,b.away(0),await M.wait(900),await M.rise(),await M.act("tickle")},3e4);await a._(de(o,()=>!!b,9e3)),o.player.opts={...o.player.opts,to:u},await l,o.dir=
u,i.gone||await a.walk(S(i.x-u*De(o,i,1.3),...o.range()),"run"),await a._(o.act("failed")),await a._(g)}},hat:{for:["rollo:magic"],by:a=>(a.pack.heavy||0)<1,play:async(a,t,e)=>{let o=a.
pet,i=t.pet,s=a.u;await a.walk(a.inside(o.x,150)),o.dir=-1;let r=o.x-24.5*s,n=a.ground.y-9*s;a.set("egg-magic"),await a.wait(1500);let c=t.do(async l=>{await Ue(l,a,S(r-l.half-26*s,
...l.range())),fa(l,o),await l.act("thinking",{rate:1.6}),l.dir=1,l.air=!0,l.on="";let f=l.x;l.loop(l.pick("leap")),await l.over(620,k=>{l.x=G(f,r,k),l.y=G(a.ground.y,n,k)-46*s*Gt(
k),l.size=1-.85*it(Math.max(0,k*2-1))}),l.gone=!0,a.sound("gulp",{x:r})},14e3);if(await a._(c),!i.gone)return;for(let l=0;l<8;l++)a.bit(r,n,{color:"#ffffff",size:2*s,delay:l*30,to:[
[ia(-14,14)*s,-ia(8,24)*s,0]]});await a.wait(1700);let h=t.do(async l=>{l.gone=!1,l.dir=-1,l.loop(l.pick("party")),await l.over(900,k=>{l.x=r,l.size=.15+.85*it(k),l.y=n-6*s*it(k)}),
await l.over(1300,()=>{});let f=S(r-l.half*1.3-14*s,...l.range());await oa(l,f,a.ground.y,22*s,480),l.land(a.ground,f),l.size=1,await l.act("done")},12e3);a.react("notice"),a.sound(
"tada",{x:r}),a.burst(r,n-10*s,["#ffd45e","#ff9ec4","#7fd46a","#ffffff"],30,120,2*s),await a._(de(o,()=>!i.air&&i.size===1,9e3)),await a.play(o.pick("scared")),await a._(h),a.react(
"laugh"),await a.play("stuck-shrug")}},zen:{for:["bruno:zen"],by:a=>_o(a,"shout"),play:async(a,t,e)=>{let o=a.pet,i=t.pet,[s,r]=Ha(o,i,De(o,i,1.5));a.play(e,{stay:[58,106],waits:!0});
let n=t.do(async h=>{await Ue(h,a,r,"walk"),h.dir=-s,h.loop(h.pick("quiet"))});await $e(a,58),await a._(n),await a.wait(500);let c=t.do(ku);await a.wait(420),o.dir=s,await a._(o.fall(
0,-260)),a.react("ouch"),a.quake(.35),await a._(c),_o(o,"unmoved")?await a.play(o.pick("unmoved")):await a.play(o.pick("waking")),await a._(t.do(async h=>{await h.act("scared"),h.dir=
s,await h.walk(S(h.x+s*90*a.u,...h.range()),"run")}))}},ballet:{for:["gus:ballet"],by:a=>$a(a,"steal-ballet"),play:async(a,t,e)=>{let o=a.pet,i=t.pet,s=a.u,[r,n]=Ha(o,i,De(o,i,1.35)),
c=a.play(e,{stay:[24,72]});await $e(a,24);let h=i.pack.intro("steal-ballet"),l=t.do(async u=>{await Ue(u,a,n,"walk"),u.dir=-r,await u.act("hello",{rate:1.4}),await u.play("steal-ba\
llet")},24e3);await a._(de(o,()=>i.player.id==="steal-ballet"&&i.player.f>=h+28,14e3));let f=(o.x+i.x)/2,k=Math.abs(o.x-i.x)/2;a.sound("waltz"),await a.carry(1800,u=>{o.x=S(f-r*k*Math.
cos(Math.PI*it(u)),...o.range()),i.x=S(f+r*k*Math.cos(Math.PI*it(u)),...i.range())}),o.player.go(),await c,a.set(o.pick("quiet")),await a._(l),fa(o,i),a.set(o.pick("done")),await a.
_(t.do(async u=>{let w=Math.sign(u.x-o.x)||1;await u.walk(S(o.x+w*De(o,i,2),...u.range())),a.sound("whistle",{x:u.x}),await oa(u,o.x,a.ground.y,60*s,760),u.land(a.ground,u.x)})),a.
react("ouch"),a.quake(.6);let d=a.play(o.pick(_o(o,"flat")?"flat":"faint"));await a._(t.do(async u=>{await u.act("scared");let w=u.x>(u.range()[0]+u.range()[1])/2?-1:1;await u.walk(
S(o.x+w*De(o,i,1.2),...u.range())),fa(u,o)})),await d,_o(o,"revive")&&await a.play(o.pick("revive"))}},mirror:{for:["gus:mirror"],by:a=>$a(a,"steal-mirror"),play:async(a,t,e)=>{let o=a.
pet,i=t.pet,s=a.u,{mirror:r}=o.pack.props,n=r(o.player.dress,82),c=-n.from[0]*o.cell,[h,l]=o.range(),f=Math.max(c+14*s,i.half+c);o.x-f<h-o.half&&await a.walk(S(h-o.half+f,h,l)),o.dir=
-1;let k=a.play(e,{stay:[74,89]});await $e(a,60),await a._(t.do(async b=>{await Ue(b,a,S(o.x-c-b.half-16*s,...b.range()),"walk"),b.dir=1,b.loop(b.pick("quiet"))},14e3)),await $e(a,
74),await a.wait(500);let[d,u]=[o.x-c,o.y],w=b=>a.prop(r({...o.player.dress,...b},82),d,u-n.from[1]*o.cell,"",{of:[o,i],cell:o.cell}),p=w(),m=w({empty:2});o.player.stay=null,a.set(
o.pick("quiet")),await a._(t.do(b=>b.walk(S(d,...b.range()),"sneak"))),t.do(async b=>{b.dir=1,b.loop(b.pick("quiet"))}),a.sound("twinkle",{x:d}),p.away(420),await a.wait(900);for(let b=0;b<
2;b++)await a._(o.player.finish()?o.away():null),a.set(o.pick(b?"tickle":"hello")),await a.wait(450),t.do(g=>g.act(b?"tickle":"hello",{rate:1.2})),await a.wait(1700),a.set(o.pick("\
thinking")),await a.wait(350),t.do(g=>g.loop(g.pick("thinking"))),await a.wait(1100);a.react("laugh");let y=t.do(b=>b.act("tickle"));await a.wait(500),await a.play(o.pick("scared")),
await a._(o.fall(90,-300)),await a._(y),a.sound("slide",{x:d}),await a.carry(420,b=>m.at(d,u-n.from[1]*o.cell,m.h*it(b))),m.away(0),await a.play(o.pick(_o(o,"shout")?"shout":"faile\
d"))}},fire:{nice:!0,for:["bruno:fine","cobble:melt"],by:a=>$a(a,"spout")||$a(a,"steal-fine"),play:async(a,t,e)=>{let o=a.pet,i=t.pet,s=a.u,[r,n]=Ha(o,i,De(o,i,$a(i,"spout")?1.7:1.3)),
[c,h]=o.pack.id==="cobble"?[[46,64],65]:[[63,87],112],l=a.play(e,{stay:c});if(await a.wait(2600),$a(i,"spout")){let k=t.do(async d=>{await Ue(d,a,n),d.dir=-r,await d.act("scared"),
await d.play("spout")},2e4);await a._(de(o,()=>i.player.id==="spout",9e3)),await a.wait(900),a.sound("splash",{x:o.x}),a.react("notice"),Py(a,()=>[i.x-r*2*s,i.y-i.high*1.1],()=>[o.
x,o.y-o.high*.5],1700),await a.wait(700),a.sound("fire",{x:o.x}),Yy(a,o,30),await $e(a,c[0]),o.player.go(h),await a.all([l,a._(k)]),a.set(o.pick("quiet")),await a._(t.do(d=>d.act("\
done"))),o.dir=r,await a._(o.act("thanks")),a.world.together.bond(o,i,2);return}let f=t.do(async k=>{await Ue(k,a,n,"walk"),k.dir=-r,await k.play("steal-fine")},24e3);await a._(f),
await $e(a,c[0]),o.player.go(h),t.do(k=>k.loop(k.pick("quiet"))),await l,await a.all([a._(o.act("tickle")),t.do(k=>k.act("tickle"))]),a.world.together.bond(o,i,2)}},duel:{nice:!0,for:[
"cobble:saber"],by:a=>$a(a,"steal-saber"),play:async(a,t,e)=>{let o=a.pet,i=t.pet,s=a.u,r=De(o,i,1)+14*s,n=-1;o.x-r<i.range()[0]&&await a.walk(S(i.range()[0]+r,...o.range()));let c=o.
x-r;o.dir=n;let h=a.play(e,{stay:[38,40],duel:!0}),l=!1,f=t.do(async w=>{await Ue(w,a,c),w.dir=-n,l=!0,await w.play("steal-saber",{stay:[31,33],duel:!0}),w.loop(w.pick("quiet"))},3e4);
await a._(de(o,()=>l&&i.player.id==="steal-saber"&&i.player.f>=31,12e3)),await $e(a,38),await a.wait(300),a.sound("saber");let k=o.x,d=i.x,u=[[31,27],[45,37],[59,47]];for(let w=0;w<
7;w++){let p=w%2?1:-1;o.player.go(u[w%3][0]),i.player.go(u[w%3][1]),a.wait(90).then(()=>{a.sound("clang",{x:(o.x+i.x)/2,loud:.6,pitch:1.1+w%3*.18}),a.burst((o.x+i.x)/2,a.ground.y-ia(
18,30)*s,["#ffffff","#8fe3ff","#ff9ec4","#ffe08a"],9,46,1.5*s)}),await a.carry(260,m=>{o.x=S(k+n*p*5*s*Gt(m),...o.range()),i.x=S(d+n*p*5*s*Gt(m),...i.range())}),await a.wait(150)}a.
react("laugh"),o.player.go(98),i.player.go(66),await a._(Promise.all([h,f])),await a.all([a._(o.act("thanks")),t.do(w=>w.act("done"))])}},noodle:{nice:!0,for:["bruno:noodle","moby:\
noodle"],play:async(a,t)=>{let e=a.pet,o=t.pet,i=a.u,s=De(e,o,1)+26*i,[r,n]=Ha(e,o,s);e.dir=r;let c=(e.x+n)/2,h=a.ground.y,l=a.prop($y,c,h,"",{of:[e,o]});a.set(e.idle()),await a.carry(
420,M=>l.at(c,h,(1-it(M))*l.h)),a.sound("clink",{x:c}),await a.wait(500),await a.walk(S(c-r*(e.half+10*i),...e.range())),e.dir=r,a.set(e.pick("quiet")),await a.wait(500),await a._(
t.do(async M=>{await Ue(M,a,S(c+r*(M.half+10*i),...M.range()),"walk"),M.dir=-r,M.loop(M.pick("quiet"))})),e.dir=r,a.set(e.pick("quiet"));let f=()=>{let[M,x]=Xe(e),[v,W]=Xe(o);return[
M,x,v,W]},k=!0,d=[.25,.5,.75],u=M=>{let[x,v,W,A]=f(),O=Math.abs(W-x);return[G(x,W,M),G(v,A,M)+Gt(M)*Math.min(12*i,O*.22)]};[0,...d].forEach((M,x)=>a.line("#f2c14e",1.5*i,()=>k?[...u(
M),...u([...d,1][x])]:null,[e,o])),await a.wait(700),l.down();let w=e.x,p=o.x,m=Math.max(0,Math.abs(Xe(o)[0]-Xe(e)[0])/2-1.5*i);if(a.world.together.mood(e,o)>-3&&a.luck("fond")<.65){
for(let M=1;M<=4;M++)a.sound("slurp",{x:c,pitch:1+M*.12}),await a.carry(420,x=>{let v=(M-1+it(x))/4*m;e.x=S(w+r*v,...e.range()),o.x=S(p-r*v,...o.range())}),await a.wait(240);k=!1,a.
react("laugh"),a.sound("twinkle",{x:c});for(let M=0;M<7;M++)a.bit((e.x+o.x)/2+ia(-10,10)*i,a.ground.y-e.high*.8,{text:"♥",color:st(["#ff5f8a","#ff9ec4"]),size:ia(8,14)*i*.7,delay:M*
120,ms:1300,to:[[ia(-12,12)*i,-ia(22,46)*i,0]]});await a.wait(700),await a.all([a._(e.act("tickle")),t.do(M=>M.act("tickle"))]),a.world.together.bond(e,o,3);return}let b=t.do(async M=>{
M.loop(M.pick("quiet"),{rate:2}),await M.wait(520)});a.sound("creak",{x:c}),a.set(e.pick("scared")),await a.carry(520,M=>{e.x=S(w+r*m*1.7*it(M),...e.range())}),k=!1,await a._(b),a.
react("ouch"),a.sound("twang",{x:c}),a.burst((e.x+o.x)/2,a.ground.y-e.high*.5,["#ffffff","#ffe08a"],12,60,2*i);let g=t.do(M=>M.act(_o(M,"full")?"full":"done"));await a._(e.fall(-r*
160,-240)),await a._(e.act("failed")),await a._(g)}},bow:{nice:!0,for:["bruno:bow"],by:a=>(a.pack.heavy||0)>=.4&&(a.pack.heavy||0)<1,play:async(a,t,e)=>{let o=a.pet,i=t.pet,s=a.u,[
r,n]=Ha(o,i,De(o,i,1.1));o.dir=r;let c=a.play(e,{stay:[36,86]});await $e(a,40),await a._(t.do(async p=>{await Ue(p,a,n),p.dir=r,p.loop(p.pick("quiet"))})),o.player.go(100),await c;
let h=(i.pack.body.h-(i.pack.body.over||0))*i.cell*.86;o.air=!0,o.on="",a.set(o.pick("scared"));let l=o.x;a.sound("hop"),await a.carry(560,p=>{o.x=G(l,i.x,it(p)),o.y=a.ground.y-h*it(
p)-18*s*Gt(p)}),a.react("laugh"),o.dir=r,a.set(o.pick("party"));let[f,k]=i.range(),d=t.do(async p=>{let m=r>0?k:f;Math.abs(m-p.x)<120*s&&(m=m===k?f:k),a.sound("waves",{x:p.x}),await p.
stride(m,p.pack.moves.run||p.pack.moves.walk),p.dir*=-1,a.sound("waves",{x:p.x}),await p.stride(S((f+k)/2,f,k),p.pack.moves.run||p.pack.moves.walk),p.loop(p.idle())},2e4),u=!0;a.tick(
p=>u?(o.x=i.x,o.dir=i.dir,o.y=a.ground.y-h-Math.abs(Math.sin(p/130))*2*s,!0):!1),await a._(d),u=!1;let w=i.x>(f+k)/2?-1:1;await a._(oa(o,S(i.x+w*De(o,i,1.1),...o.range()),a.ground.
y,16*s,460)),o.land(a.ground,o.x),fa(o,i),await a.all([a._(o.act("thanks")),t.do(p=>p.act("done"))]),a.world.together.bond(o,i,3)}},catch:{for:["moby:caught"],by:a=>_o(a,"snatch")&&
_o(a,"gobble"),play:async(a,t,e)=>{let o=a.pet,i=t.pet,s=a.u,r=40*s,[n,c]=o.range(),h=o.x+r+i.half*2>c?-1:o.x-r-i.half*2<n?1:o.dir;o.dir=h,a.play(e);let l=t.do(async d=>{await Ue(d,
a,S(o.x+h*(r+d.half*2.2),...d.range()),"walk"),d.dir=-h,d.loop(d.pick("quiet"))}),f=await uu(a,e);await a._(l),await a.play(o.pick("give"),{item:"minnow",dir:o.dir}),f(),await a.wait(
700);let k=t.do(async d=>{await d.walk(S(o.x+h*(r+d.reach*.6),...d.range()),"sneak"),d.dir=-h,await d.act("snatch",{item:"minnow"}),d.dir=h,d.item="minnow",await d.stride(h>0?d.range()[1]-
24*s:d.range()[0]+24*s,{...d.pack.moves.carry,rate:1.8}),d.item=null,await d.act("gobble",{item:"minnow"})},2e4);await a._(de(o,()=>i.player.id===i.pack.states.snatch[0]&&i.player.
f>=14,9e3)),a.react("warn",{most:1}),await a.play(o.pick("robbed"in o.pack.states?"robbed":"scared")),await a.play($a(o,"tantrum")?"tantrum":o.pick("failed")),a.react("laugh"),await a.
_(k)}},lash:{for:["moby:caught"],by:a=>!!a.pack.tongue,play:async(a,t,e)=>{let o=a.pet,i=t.pet,s=a.u,r=i.pack.tongue,[n,c]=o.range(),h=34*o.cell,l=h+60*s+i.half*2,f=o.x+l>c?o.x-l<n&&
c-o.x>o.x-n?1:-1:o.x-l<n?1:o.dir;o.dir=f,a.play(e);let k=t.do(async g=>{await Ue(g,a,S(o.x+f*(h+96*s),...g.range()),"walk"),g.dir=-f,g.loop(g.pick("quiet"))}),d=await uu(a,e);await a.
_(k);let u=sa(o),w=()=>[i.x+i.dir*r.at[0]*i.cell,i.y-r.at[1]*i.cell];t.do(g=>g.loop(r.open)),await a.wait(420);let p=0;a.line(r.colour,3*s,()=>{if(p<0)return null;let[g,M]=w();return[
g,M,G(g,u[0],p),G(M,u[1],p)]},i),a.sound("whoosh",{x:i.x}),await a.carry(200,g=>p=g),a.sound("splat",{x:u[0],loud:.6}),await a.wait(160),a.react("notice"),a.sound("slurp",{x:i.x}),
a.set(o.pick("scared"));let m=a.prop(pu,...u,"",{of:i});f<0&&(m.el.style.scale="-1 1"),await a.carry(420,g=>{p=1-it(g);let[M,x]=w();m.at(G(M,u[0],p),G(x,u[1],p)+3*s)}),p=-1,m.away(
0);let y=t.do(async g=>{await g.play($a(g,"tap-blep")?"tap-blep":g.pick("tap")),g.loop(g.pick("quiet"))});a.says(o,"…?!",1100),await a.wait(1200),d({bare:1}),a.says(o,"It was THI\
S big!",1700),await a._(y),await a.wait(1500);let b=t.do(async g=>{await g.wait(300),await g.act(_o(g,"hide")?"hide":"tickle"),g.loop(g.pick("quiet"))},14e3);o.dir=-f,a.set(o.pick(
"quiet")),await a.wait(600),o.dir=f,await a.play($a(o,"tantrum")?"tantrum":o.pick("failed")),await a._(b)}},snap:{for:["cobble:snap"],by:a=>$a(a,"steal-snap")&&!!a.pack.tongue,play:async(a,t,e)=>{
let o=a.pet,i=t.pet,s=a.u,r=i.pack.tongue,[n,c]=o.range(),h=De(o,i,1)+34*s,l=14*s;o.x+h+l>c&&await a.walk(S(c-h-l,n,c)),o.dir=1;let f=o.pack.props.glove;a.play(e,{stay:[57,58]});let k=t.
do(async O=>{await Ue(O,a,S(o.x+h,...O.range()),"walk"),O.dir=-1,O.loop(O.pick("quiet"))});await a._(k),await $e(a,57),await a.wait(250);let[d,u]=du(o,f),w=[d,u-f.h/2*o.cell],p=0,m=!0,
y=()=>[i.x+i.dir*r.at[0]*i.cell,i.y-r.at[1]*i.cell];t.do(O=>O.loop(r.open)),a.line(r.colour,3*s,()=>{if(!m)return null;let[O,R]=y();return[O,R,G(O,w[0],p),G(R,w[1],p)]},[o,i]),a.sound(
"whoosh",{x:i.x}),await a.carry(150,O=>p=O),a.sound("splat",{x:w[0],loud:.6});let b=a.prop(f,d,u,"",{of:[o,i],cell:o.cell}),g=f.h/2*o.cell;a.set(o.pick("scared")),await a.carry(230,
O=>{p=1-O;let[R,j]=y();b.at(G(w[0],R,O),G(w[1],j,O)+g)}),m=!1;let[M,x]=y(),[v,W]=i.pack.gloved;await a.carry(220,O=>b.at(G(M,i.x+i.dir*v*i.cell,O),G(x,i.y-W*i.cell,O)+g)),b.away(0);
let A=t.do(O=>O.play("steal-snap",{skip:!0}),2e4);await a.wait(1e3),o.dir=1,a.set(o.pick("thinking")),await a._(A),a.react("laugh"),await a._(o.act("tickle"))}},wire:{for:["rollo:w\
ire"],by:a=>!!a.pack.cuts,play:async(a,t)=>{let e=a.pet,o=t.pet,i=a.ground,s=e.cell,r=o.pack.cuts,[n,c]=r.at,h=n*o.cell,l=e.half+(r.eats?22:12)*a.u,f=(Z,Ut=.7,J=e.x)=>a.world.sounds.
effect(Z,{x:J,loud:Ut}),[k,d]=r.side?[r.side,S(e.x+r.side*(l+h),...o.range())]:Ha(e,o,l+h),u=S(d-k*(l+h),...e.range()),w=u+k*l,p=a.world.above(u)?.y??0,m=[w,p],y=a.prop(e.pack.thing(
"cookie"),u-k*13*s,i.y,"",{of:e});a.set(e.idle()),await y.up(),await a.wait(400),await a.duck();let b,g,M=()=>{let Z=a.world.pets.filter(J=>J!==e&&J!==o&&J.key===i.key&&!J.gone&&J.
busy!=="secret"),Ut=Z.find(J=>J.pack.blamed)||Z.find(J=>a.guests.some(Xt=>Xt.pet===J))||Z[0];b=Ut&&(a.guests.find(J=>J.pet===Ut)||a.invite(!0,Ut)[0]),g=b?.pet,g&&(a.crowd.delete(g),
a.apart=g,b.rest=null,b.do(async J=>{let Xt=Math.sign(J.x-u)||1;for(let se=0;se<2;se++){let We=a.guests.filter(Ea=>Ea!==b).map(Ea=>Ea.pet.x+Xt*(De(Ea.pet,J,1)+12*a.u)),la=S(Xt>0?Math.
max(J.x,...We):Math.min(J.x,...We),...J.range());Math.abs(la-J.x)>4&&await J.walk(la),J.dir=-Xt,J.loop(J.pick("quiet")),await J.wait(700)}}))};M(),await a.wait(300);let x=a.prop(Hy,
w,p,"",{of:o}),v=!0,W=3,A=null,O=[-99,-99,-99,-99],R=(Z,Ut)=>()=>{if(!m)return null;let[J,Xt]=m,se=Math.hypot(J-w,Xt-p)||1,We=A?r.eats?se-9*a.u:se*S((A[1]-p)/(Xt-p),0,1):se,la=_s=>S(
_s===0?0:_s===3?se:We+(_s===1?-3.5:3.5)*a.u,0,se)/se,[Ea,Ws]=[la(Z),la(Ut)];return Ws>Ea?[G(w,J,Ea),G(p,Xt,Ea),G(w,J,Ws),G(p,Xt,Ws)]:O};a.line(Uo,a.u,R(0,1),o,lo),a.line(Uo,a.u,R(2,
3),o,lo);let j=R(1,2);a.line(Uo,a.u,()=>W>2?j():m&&O,o,lo),a.line(lo,2*a.u,()=>W===2?j():m&&O,o),a.line(lo,a.u,()=>W===1?j():m&&O,o),await a.carry(380,Z=>{m[1]=G(p,i.y,Z*Z)-5*a.u,v&&
x.at(w,m[1]+5*a.u)}),f("clink",.6,w),await a.wait(150);let F=i.y-11*s,N=Math.max(p+34*s,i.y-62*s),C=p-4*s,_=null;e.dir=-k,a.show(u,C),e.dir=-k,a.set("egg-wire"),a.line(Uo,a.u,()=>_===
!1?null:[u+k*5.5*s,_??p,u+k*5.5*s,e.y-18*s],e,lo),a.react("notice",{most:2}),await a.carry(800,Z=>e.y=G(C,G(C,F,.6),it(Z)));let B=()=>a.guests.filter(Z=>Z!==b&&Z!==t),H=t.do(async Z=>{
await Ue(Z,a,S(w+k*h,...Z.range()),"walk"),Z.dir=-k,Z.loop(Z.pick("quiet"))});await a.wait(350);let D=e.y;await a.carry(700,Z=>e.y=G(D,F,it(Z))),await a.wait(250);let X=(Z,Ut)=>{e.
player.opts={...e.player.opts,lick:Z,got:Ut},e.player.redraw=!0};await a.carry(260,Z=>X(8*Z,!1)),y.away(0),await a.carry(320,Z=>X(8*(1-Z),!0)),X(0,!1),await a._(H);let q=()=>[o.x+o.
dir*n*o.cell,o.y-c*o.cell],ot=0;if(r.eats){let[Z,Ut]=m;await a.carry(300,J=>{let[Xt,se]=q();m[0]=G(Z,Xt,J),m[1]=G(Ut,se,J)}),v=!1,await a._(t.do(J=>{let Xt=J.x,se=S(Xt+k*16*a.u,...J.
range());return J.over(500,We=>{J.x=G(Xt,se,it(We)),m=q()})}))}b||M(),await a.carry(900,Z=>e.y=G(F,N,it(Z))),await a.wait(250);let I=r.sparks?["#ffe168","#ffffff","#8ff0ff"]:r.burns?
wu:[Uo,"#ffffff",lo],et=()=>r.eats?[G(m[0],w,.1),m[1]-9*a.u]:[w,q()[1]],ie=t.do(Z=>Z.play(r.play),12e3);await a._(de(o,()=>o.player.id===r.play,2e3)),A=et(),r.burns&&a.every(60,()=>{
if(W>2&&o.player.f<r.bites[0]-14||W<1)return;let[Z,Ut]=et();for(let J=0;J<6-W;J++)a.bit(Z+ia(-2,2)*a.u,Ut+ia(-2,2)*a.u,{color:st(wu),size:(5-W)*a.u,to:[[ia(-3,3)*a.u,-ia(9,20)*a.u,
0]],ms:380})}),r.eats&&a.tick(()=>W>0&&o.player.id===r.play&&(m=q(),!0));let Vt=N;for(let[Z,Ut]of r.bites.entries()){await a._(de(o,()=>o.player.f>=Ut,3e3)),W=2-Z;let[J,Xt]=et();a.
bit(J+k*16*a.u,Xt-16*a.u,{text:W?r.word:`${r.word}!`,color:"#ffd23f",size:14,ms:620,to:[[0,-8,1],[0,-10,1],[0,-14,0]]});for(let We=0;We<6;We++)a.bit(J,Xt,{color:st(I),size:1.5*a.u,
to:[[ia(-11,11)*a.u,ia(-9,9)*a.u,0]],ms:360});if(Z<2&&a.react(Z?"warn":"notice",{most:Z?2:1,gap:250}),!W)break;Z&&(e.player.play("egg-cut",{dir:e.dir,cycles:0}),a.says(e,"!",900));
let se=Vt;f("creak",.5),Vt+=(r.eats?-9:3)*s,await a.carry(r.eats?320:130,We=>e.y=G(se,Vt,We)+(r.eats?0:Gt(We)*2*s))}let Kt=et(),[Zt,Qt]=Kt;if(f("twang",.9,Zt),f("whoosh",.5,Zt),a.burst(
Zt,Qt,I,12,20*a.u,2*a.u),e.player.play("egg-cut",{dir:e.dir,cycles:0}),_=p,r.eats){ot=1;let Z=Ut=>()=>{if(ot<=0)return null;let[J,Xt]=q(),se=i.y-1.5*a.u,We=J+o.dir*4*a.u;return Ut?
[We,se,We+o.dir*34*a.u*ot,se]:[J,Xt,We,se]};a.line(Uo,a.u,Z(0),o,lo),a.line(Uo,a.u,Z(1),o,lo),a.carry(2800,Ut=>ot=1-.8*Ut)}else{let Z=i.y-2.5*a.u,Ut=Z-Qt,J=0;a.line(Uo,a.u,()=>[w,Z,
w+k*Ut*Math.sin(J),Z-Ut*Math.cos(J)],o,lo),a.carry(520,Xt=>J=1.57*Xt*Xt+.12*Math.sin(Xt*9)*(1-Xt))}m=null;{let Z=[Zt,Qt];a.line(Uo,a.u,()=>Z&&[w,p,G(w,Z[0],.55)-(Z[0]-w)*.3,G(p,Z[1],
.55)],o,lo),a.line(Uo,a.u,()=>Z&&[G(w,Z[0],.55)-(Z[0]-w)*.3,G(p,Z[1],.55),...Z],o,lo),a.carry(520,Ut=>Z=[w+(Zt-w)*(1-Ut)+Math.sin(Ut*11)*16*a.u*(1-Ut*.6),G(Qt,p,Ut*Ut)]).then(()=>Z=
null)}await a.wait(600);let he=e.y,[$t,be]=[e.x-k*15*s,he-12*s],xe=g?g.x+Math.sign(e.x-g.x)*(g.half+5*a.u):e.x-k*(e.half+9*a.u),T=a.prop(e.pack.thing("cookie"),$t,be,"",{of:g?[e,g]:
e});await a.carry(S((i.y-he)/s*6.5,160,460),Z=>{e.y=G(he,i.y,Z*Z),_=G(p,i.y-40*s,Z),T.at($t,G(be,i.y-14*s,Z*Z))}),f("rolling",.6,xe);let U=$t,at=!0,pt=a.carry(S(Math.abs(xe-$t)*3,420,
1500),Z=>{let Ut=1-(1-Z)**2;U=G($t,xe,Ut),at=Z<1,T.at(G($t,xe,Ut),G(i.y-14*s,i.y,Math.min(1,Z*5))-Math.abs(Math.sin(Z*Math.PI*3))*(1-Z)*14*s,0,(xe-$t)/(5*s)*Ut)});a.land(i,u),e.dir=
-k,a.shake(4);let ft=_;a.carry(260,Z=>_=G(ft,e.y-18*s,Z)).then(()=>_=!1),a.react("ouch",{gap:160}),a.eyes=()=>at?U:e.x,await a.play("egg-cut-end",{skip:!0,rate:1.35}),await a._(pt),
await a._(ie);let Ft=async(Z,Ut)=>{a.eyes=()=>Z.x;for(let J of B())Math.abs(Z.x-J.pet.x)>4&&!J.doing&&fa(J.pet,Z),await a.wait(120);a.react(Ut,{most:3,who:Z})};if(g){fa(e,g),a.set(
e.pick("quiet")),a.says(e,`${g.name}!`);let Z=t.do(async Ut=>{fa(Ut,g),Ut.loop(Ut.pick("quiet"))});await Ft(g,"blame"),await a._(Z),f("sting",.9,g.x),await a._(b.do(async Ut=>{fa(Ut,
e),Ut.loop(Ut.pick("quiet")),await Ut.wait(700),f("cricket",.6,Ut.x),await Ut.wait(1e3),Ut.pack.blamed?await ku(Ut):(a.says(Ut,"Me?!",1300),await Ut.act("scared")),Ut.loop(Ut.pick(
"quiet"))})),await a.wait(300)}else{let Z=[J=>$a(J,"stare")?"stare":$a(J,"idle-front")?"idle-front":J.pick("quiet"),{stay:[20,76]}];fa(e,o),a.set(e.pick("quiet")),a.says(e,"?!"),await a.
wait(1e3),t.do(async J=>J.loop(Z[0](J),Z[1])),await a.wait(500),a.says(o,"It was YOU!",1700),f("knock",.7,o.x),await a.wait(900),a.set(Z[0](e),Z[1]),await a.wait(500),f("sting",.9);
let Ut=J=>e.size=o.size=1+.35*J;a.risks.push(()=>Ut(0)),await a.carry(180,J=>Ut(it(J))),await a.wait(900),f("cricket",.6),await a.wait(1500),await a.carry(320,J=>Ut(1-it(J)))}let le=t.
do(async Z=>{Z.dir=-k,r.eats&&await Z.over(500,Ut=>ot=.2*(1-Ut)),await Z.play($a(Z,r.tell)?r.tell:Z.pick("hello"),{rate:1.35}),Z.loop(Z.pick("quiet"))},12e3);await a.wait(700),fa(e,
o),a.set(e.pick("quiet")),b?.do(Z=>{fa(Z,o),Z.loop(Z.pick("quiet"))}),await Ft(o,"gotcha"),a.says(e,"?!"),await a._(le);let pe=t.do(async Z=>{fa(Z,e),await Z.act("scared"),Z.dir=k,
Z.loop(Z.pick("quiet"))});if(await a.wait(500),g){a.wait(1300).then(()=>(a.eyes=()=>g.x,a.react("laugh")));let Z=a.wait(900).then(()=>a._(e.act("tickle")));await a._(b.do(async Ut=>{
Ut.dir=xe<Ut.x?-1:1,Ut.loop(Ut.pick("quiet")),Ut.pack.blamed&&Ut.play("snap"),await Ut.wait(260);let[J,Xt]=Xe(Ut);await Ut.over(140,se=>T.at(G(xe,J,se),G(i.y,Xt+4*s,Gt(se/2)),0,0,1-
se/2)),T.away(0),f("crack",.6,J),a.burst(J,Xt,["#dba45c","#5a3420"],8,14*a.u,1.5*a.u),await Ut.wait(500),await Ut.act("thanks")})),await Z}else{e.dir=-k;let{eat:Z}=e.pack.foods.find(
Xt=>Xt.id==="cookie"),Ut=e.apart("cookie",Z);await a.carry(200,Xt=>T.at(G(xe,e.x-k*Ut,Xt),i.y-Gt(Xt)*10*s)),T.away(0);let J=await a._(e.grab("cookie",Z));await a.play(Z,{item:"cook\
ie",skip:J})}await a._(pe)}}};var yu=["#ff5f6d","#ffd45e","#5fd0c0","#c39bff","#7fd46a","#6cc4ec"],pa=(a,t)=>a+Math.random()*(t-a),mu=(a,t)=>{if(t.pack.costume)for(let e=0;e<12;e++)a.bit(t.x+pa(-1,1)*t.half,t.y-
pa(.1,1)*t.high,{color:st(["#ffffff","#cfc8d4","#a59fae"]),size:pa(4,8)*a.u,to:[[pa(-14,14)*a.u,pa(-16,-4)*a.u,0]],ms:pa(350,650)})},gf=700;function Ly(a,t){let e=a.map(i=>({...i,late:0,
time:gf/i.pace+i.fall}));if(!t)return e;let o=[...e].sort((i,s)=>i.time-s.time||i.at-s.at);return o[0].fall&&o[1]&&o.splice(0,2,o[1],o[0]),o.reduce((i,s)=>{let r=Math.max(s.time,i.
time*1.06);return s.fall?s.late=r-s.time:s.pace=gf/r,s.time=r,s}),e}var wf=["party","heroes","race"],pf=["held","drop","thrown","secret","moment","group","danger","play"],Mf=class{constructor(t,e){
this.pet=t,this.list=[],this.rest=null,t.go(async()=>{for(t.cast=e;!this.over;){let o=this.list.shift();o?(this.doing=!0,await o(t),this.doing=!1):(await t.wait(60),await this.rest?.(
t))}await this.onlooker?.over(),await t.back(),await t.settle()},"group"),this.run=t.run}get here(){return!this.pet.dead&&this.run===this.pet.run}do(t,e=9e3){let o=Y(),i=!1;return this.
list.push(async s=>{await t(s),i=!0}),new Promise(s=>{let r=()=>i||!this.here||Y()-o>e?s():Q(r,50);r()})}free(t=!1){this.over=!0;let e=()=>{let o=this.pet;!this.here||!t&&!this.doing||
o.go(async()=>{await o.back(),await o.settle()})};t?e():Q(e,5e3)}},ii={party:async(a,t)=>{let e=[a.pet,...t.map(i=>i.pet)];a.every(430,()=>{let i=st(e);a.burst(i.x+pa(-60,60),i.y-i.
high-pa(10,90),yu,14,60,a.u*2)});let o=[-1,1].map(i=>{let s=i<0?Math.min(...e.map(r=>r.x-r.half)):Math.max(...e.map(r=>r.x+r.half));return a.little({x:a.inside(s+i*14*a.u),watch:()=>a.
pet.x})});for(let i of o)i.rise().then(()=>i.alive&&i.set("happy"));a.every(700,()=>{let i=st(o);i.alive&&!i.moves.length&&i.hop()}),a.each(t,i=>i.loop(i.pick("party"))),a.set(a.pet.
pick("party")),await a.wait(7500);for(let i of e)a.world.count(i,"party")},heroes:async(a,t)=>{let e=[a.pet,...t.map(s=>s.pet)].sort((s,r)=>s.x-r.x),o=a.pet.x;for(let s of e)s.dir=
s.x>o?-1:1;a.shade(.35);let i=e.map(async(s,r)=>{await a.wait(r*260);let n=t.find(h=>h.pet===s),c=async h=>{mu(a,h),h.costume(h.pack.costume);let l=Math.min(...h.pack.states.hero.map(
f=>h.pack.total(f)/h.pack.fps(f)));await h.act("hero",l<1.6?{cycles:Math.ceil(2.6/l)}:{}),mu(a,h),h.costume()};await(n?n.do(c,12e3):a._(c(s)))});await a.all(i),a.shade(0);for(let s of e)
a.world.count(s,"heroes")},race:async(a,t)=>{let e=a.pet,{x0:o,x1:i}=a.ground,s=e.x-o>i-e.x,r=s?-1:1,n=a.u,c=[e,...t.map(C=>C.pet)].sort((C,_)=>_.high-C.high),h=c.length,l=a.ground.
y-a.screen.y0,f=S(Math.min(l*.26,l-c[0].high*1.3)/h,0,8*n),k=C=>C.pack.moves.run||C.pack.moves.walk,d=new Map(c.map(C=>[C,(C.dir=r,C.front(k(C).id,0))])),u=Math.max(...c.map(C=>C.half+
d.get(C))),w=(s?i:o)+r*u,p=C=>r*(h-1-C)*f*.9,m=(s?o:i)-r*Math.min((i-o)*.3,60*n+f*h),y=(C,_)=>{let B=t.find(H=>H.pet===C);return B?B.do(_,15e3):a._(_(C))},b=f*(h-1)+3*n,g=a.box(o,a.
ground.y-b,i-o,b,"z-index:0;overflow:hidden").el.appendChild(ee("div","pxm-track"));g.style.setProperty("--lane",f+"px");for(let C of[w,m]){let _=g.appendChild(ee("div","pxm-line"));
_.style.transform=`skewX(${-r*42}deg)`,_.style.left=C-o-1.5*n+"px",_.style.width=3*n+"px"}if(await a.all(c.map((C,_)=>y(C,async B=>{B.row=_+1,B.over(700,H=>B.lane=-f*(h-1-_)*H),await B.
walk(w+p(_)-r*d.get(B),"run"),B.dir=r,B.loop(B.idle())}))),a.shared)for(let C of c)C.clumsy=!1;let M=null,x=K0(a,()=>r*Math.max(...c.filter(C=>C!==M).map(C=>r*C.x)),c),v=z0(c,a);x&&
await x.come(w+r*34*n,a.ground.y-c[0].high*1.15-10*n);for(let C of["3","2","1"]){if(C==="1"&&v){let _=B=>w+p(c.indexOf(B))-r*d.get(B);await y(v,async B=>{let H=k(B);if(await B.stride(
_(B)+r*80*n,{...H,rate:(H.rate||1)*2}),x)return B.loop(B.pick("quiet"));await B.wait(700),await B.act(B.has("shout")?"shout":"failed",{rate:1.5})}),await x?.foul(v,y)?(M=v,y(v,async B=>{
let H=B.lane;B.over(500,D=>B.lane=H*(1-D)),await B.walk(S(w-r*B.half*2,...B.range())),B.dir=r,B.loop(U0(B))})):await y(v,async B=>{await B.stride(_(B),{...B.pack.moves.walk,rate:2}),
B.dir=r,B.loop(B.idle())})}x?a.says({x:x.x,y:x.y-12*n},C,540):a.bit((o+i)/2,a.ground.y-e.high*1.4,{text:C,color:"#ffd45e",size:34,to:[[0,-8,1],[0,-26,0]],ms:700}),await a.wait(600)}
let W=null,A=null,O=0;a.shotWhile(()=>c.filter(C=>C!==M&&C.player.id===k(C).id).length>c.length/2);let R=a.luck("slips")<.35?a.pickOne("who slips",c.filter(C=>C!==M&&C.has("slip"))):
null,j=C=>k(C).speed*C.pack.fps(k(C).id)*(k(C).rate||1),F=c.filter(C=>C!==M),N=Ly(F.map(C=>({pace:a.between(62,82,"pace",C)+S((j(C)-70)*.1,-5,5),fall:C===R?C.pack.total("slip")/C.pack.
fps("slip")/1.7:0,at:a.shared?a.shared.cast.indexOf(C.id):0})),!!a.shared);await a.all(c.filter(C=>C!==M).map(C=>y(C,async _=>{let B=k(_),{pace:H,late:D}=N[F.indexOf(C)],X={...B,through:!0,
rate:(B.rate||1)*H/j(_)},q=m+p(c.indexOf(_))-r*d.get(_);if(_===R){let et=_.x,ie=Y();await _.stride(G(et,q,pa(.35,.65)),X);let Vt=Y()-ie,Kt=Math.abs(_.x-et),Zt=Y();await _.act("slip",
{rate:1.7});let Qt=Math.abs(q-_.x)*Vt/Math.max(1,Kt),he=Math.abs(q-et)/(gf*n),$t=(Y()-Zt)*(he-1)+D*he*1e3;X.rate*=S(Qt/Math.max(1,Qt+$t),.6,2.2)}await _.stride(q,X),W||a.burst(m,_.
y-_.high,yu,22,80,a.u*2),W||=_,A&&(O+=(A.half+_.half)*.85),A=_;let ot=S((s?o:i)-r*(W.half+O),..._.range()),I=_.lane;_.over(500,et=>_.lane=I*(1-et)),await _.stride(ot,k(_)),_.dir=-r,
_.loop(_===W?_.pick("party"):_.idle())})));for(let C of c)C.clumsy=void 0;g.classList.add("pxm-gone"),await a.all([a.wait(1300),x?.leave()]),W&&a.world.count(W,"won")},snow:async(a,t)=>{
let e=[a.pet,...t.map(i=>i.pet)],o=(i,s)=>{let r=t.find(n=>n.pet===i);r?r.do(s):s(i)};for(let i=0;i<9;i++){let s=e[i%e.length],r=a.pickOne("hit",e.filter(f=>f!==s)),n=Math.sign(r.x-
s.x)||1,c=[s.x+n*s.half*.7,s.y-s.high*.55],h=[r.x+pa(-8,8),r.y-r.pack.body.h*r.cell*pa(.4,.8)];o(s,f=>{f.dir=n,f.loop(f.pick("kick"))}),await a.wait(260),a.bit(...c,{color:"#f3f6ff",
size:5*a.u,ms:460,to:Array.from({length:8},(f,k)=>{let d=(k+1)/8;return[(h[0]-c[0])*d,(h[1]-c[1])*d-60*Gt(d)]})}),await a.wait(460),a.burst(...h,["#fff","#dbe8f4"],9,36,2*a.u),a.shot(
[s,r]),a.wait(260).then(()=>a.endShot());let l=r.x;o(r,f=>{f.dir=-n,f.loop(f.pick(i>5?"tickle":"scared")),f.over(160,k=>{f.x=S(l+n*5*a.u*k,...f.range())})}),await a.wait(320)}a.each(
t,i=>i.loop(i.pick("tickle"))),await a.play(a.pet.pick("tickle"))}},bu={...Rd,...Kk,...wd,...Id,...Fd,...Vd,...ou,...nu,...hu},vu={anyone:()=>!0,everybody:()=>!0,"one-that-flies":a=>!!a.
pack.moves.fly,"one-that-hangs":a=>!!a.pack.hang,"a-heavy-one":a=>(a.pack.heavy||0)>0,"a-light-one":a=>!a.pack.heavy},gu=a=>new Map(a.flatMap(t=>(t.scenes||[]).map(e=>{let o=c=>c.pack.
id===t.id,i=c=>!o(c)&&(vu[e.with]?.(c)??c.pack.id===e.with),s=e.starts==="them",r=e.with==="everybody",n=(c,h)=>!c.world||(!e.only||c.world.together.tie(c.id,h.id)===e.only)&&(!e.if||
t.ok(e.if,c,h));return[`${t.id}:${e.id}`,{name:e.name,often:e.often,mood:e.mood??0,several:r,lead:s?i:o,with:(c,h)=>s?o(c)&&n(c,h):i(c)&&n(h,c),play:async(c,h)=>{let l=r?h:c.invite(
!0,h)[0];l&&await(s?e.play(c,l,c.pet):e.play(c,void 0,l))}}]}))),Mu={party:1,heroes:1,snow:1,campfire:2,tower:1,lullaby:1,chase:-2,wake:-2,fish:-2,squatter:-1},yf=75e3,mf=380,xu=.4,
bf=(a,t)=>{let e=Math.random()*a.reduce((o,i)=>o+t(i),0);return a.find(o=>(e-=t(o))<0)??a[0]},pc=class{book=new Map;constructor(t){this.world=t,this.dangers=new Set,this.ice=new P0(
t),this.brought=gu(t.packs),this.score=new Map,this.spots=new WeakMap}know(){this.brought=gu(this.world.packs)}scene(t){return bu[t]||this.brought.get(t)}nameOf(t){return this.brought.
get(t)?.name}others(t,e=!1){let o=this.world,i=this.sharing(t);return(i?i.cast.map(r=>o.pets.find(n=>n.id===r)).filter(Boolean):o.pets).filter(r=>r!==t&&this.inRoom(r)===this.inRoom(
t)&&!this.resting(r)&&!r.held&&!r.air&&!r.silent&&r.status==="idle"&&o.standing(r).some(n=>n.key===t.key)&&(e?!["held","drop","thrown"].includes(r.busy):!pf.includes(r.busy)&&!r.asleep&&
r.key===t.key))}inRoom(t){return!!this.room?.ids.includes(t.id)}resting(t){return this.inRoom(t)&&!!this.room.rests?.includes(t.id)}sharing(t){let e=t.shared;return e&&(t.scene?.shared===
e||Y()<e.until)?e:null}async perform(t,e,o){let i=this.next={};for(let s=0;s<50&&this.next===i;s++){let r=e.map(c=>this.world.pets.find(h=>h.id===c)),[n]=r;if(r.includes(void 0)||this.
world.still||!(ii[t]||this.scene(t)))return!1;if(!n.held&&!n.air&&!n.silent){if(n.shared={cast:e,luck:o,until:Y()+15e3},this.others(n,!0).length===r.length-1&&this.ready(t,n,!0))return this.
play(t,n,!0),!0;n.shared=null}await new Promise(c=>Q(c,200))}return!1}get choices(){let t=this.world.settings;return Object.keys(ii).filter(e=>e!=="snow"||t.season&&Ds(new Date))}scenes(t=this.
world.pets.map(e=>e.id)){return t.length<2?[]:[...this.choices,...Object.keys(bu),...this.brought.keys(),"steal"].filter(e=>ii[e]||this.possible(e,t))}tie(t,e){let o=R0(this.world.
save,Ys(t,e));return o>=Lr?"friends":o<=Ps?"rivals":""}mood(t,e){return this.inRoom(t)&&this.inRoom(e)?B0[Ys(t.pack.id,e.pack.id)]??0:R0(this.world.save,Ys(t.id,e.id))}bond(t,e,o){
if(!o||t===e||t.friend||e.friend)return;let i=this.world,s=Ys(t.id,e.id),r=R0(i.save,s),n=S(r+o,-Yr,Yr)||(s in B0?Math.sign(o):0);if(n?i.save.bonds[s]=n:delete i.save.bonds[s],n>=Lr&&
r<Lr)for(let c of[t,e])i.count(c,"friend");i.store()}after(t,e,o){let i=this.scene(t)?.mood??Mu[t]??0;for(let s of o)this.bond(e,s,i),i<0&&this.tricked(e);for(let s of[e,...o])this.
world.wishes?.saw(s,`scene:${t}`)}tricked(t){this.score.set(t.id,(this.score.get(t.id)||0)+1),this.last=t.id}culprit(){let t=this.world.pets,e=o=>(this.score.get(o.id)?1e3+(o.id===
this.last?1e3:0):0)+(o.pack.pranks?.chase?100:0)+t.length-t.indexOf(o);return t.reduce((o,i)=>e(i)>e(o)?i:o,t[0])}even(t){this.score.delete(t.id)}any(t){let e=this.others(t),{odds:o}=this.
world;if(!e.length||o.lead===t.id||this.inRoom(t)&&!this.room.host)return!1;let i=l=>this.ready(l,t),s=e.some(l=>this.mood(t,l)>=Lr),r=e.some(l=>this.mood(t,l)<=Ps),n=e.some(l=>l===
this.culprit()&&(this.score.get(l.id)||0)>=2),c=[...Object.entries(t.pack.pranks||{}).map(([l,f])=>[l,l==="wake"?0:f*4]),["revenge",n?30:0],["share",s?8:r?5:2],["sit",s?8:0],["huff",
r?8:0],...["hide","goal","copy","band","photo","yawn"].map(l=>[l,3]),...["behind","shove"].map(l=>[l,r?6:2]),["ice",3],["court",8],["dragon",5],["carol",rh(new Date)&&this.world.settings.
season?9:0],...[...this.brought].map(([l,f])=>[l,f.lead(t)?f.often*2:0])].filter(([l,f])=>f>0&&i(l));c.push(["",5],...this.choices.filter(l=>!wf.includes(l)||i(l)).map(l=>[l,2]));let[
h]=bf(o.fresh("scene:",c,l=>l[0]),l=>l[1]);return h?this.play(h,t):this.world.meet(),this.world.pets.some(l=>l.busy&&(l===t||!h&&e.includes(l)))?(o.lead=t.id,o.took("scene","scene:"+
h),!0):!1}rouse(t){return!t.pack.pranks?.wake||this.world.odds.t<(this.roused||0)||!this.ready("wake",t)?!1:(this.roused=this.world.odds.t+Gl.minutes*60*this.world.odds.busy,Math.random()<
Gl.chance&&this.play("wake",t),t.busy==="group")}ready(t,e,o=!1){if(t==="steal")return this.world.family.length>1;let i=this.scene(t);return(i?.whole||wf.includes(t))&&!o&&this.world.
pets.some(r=>r.air||pf.includes(r.busy))?!1:i?(e?[e]:this.world.pets).some(r=>!r.held&&i.lead(r)&&this.partners(t,r,o).length>(i.few||2)-2):!!ii[t]&&!!e&&this.others(e,o).length>0}possible(t,e){
if(t==="steal")return e.length>1;let o=this.scene(t);if(o.few)return this.world.pets.filter(s=>e.includes(s.id)&&o.lead(s)).length>=o.few;let i=this.world.packs.filter(s=>e.includes(
s.id)).map(s=>({pack:s}));return i.some(s=>o.lead(s)&&i.some(r=>r!==s&&(!o.with||o.with(r,s))))}partners(t,e,o){let i=this.scene(t),s=i.pick?.(e);return s?s.filter(r=>!r.held&&!r.air&&
r.status==="idle"):(i.sleepers&&!o?this.asleep(e):this.others(e,o)).filter(r=>!i.with||i.with(r,e))}asleep(t){return this.world.pets.filter(e=>e!==t&&e.asleep&&!e.roof&&!e.held&&e.
key===t.key)}play(t,e,o=!1,i=null){if(e&&this.inRoom(e)&&!this.sharing(e)){if(!o&&!this.room.host||this.resting(e))return;t!=="steal"&&this.ready(t,e,o)&&this.room.start(t,e,[e,...this.
others(e,o)]);return}if(t==="steal")return this.steal(e,o);if(this.scene(t))return this.prank(t,e,o,i);!ii[t]||this.world.still||!e||e.go(async()=>{await e.down(),e.cast=e;let s=e.
scene=new Le(e);s.asked=o,s.name=t;let r=wf.includes(t)?await this.everybody(s):s.invite(o);r.length&&(await s.gather(r),await s._(Promise.race([ii[t](s,r),s.wait(yf)])),this.after(
t,e,r.map(n=>n.pet)),e.scene.close(),await e.settle())},"group")}start(t,e){this.play(t,ii[t]||this.scene(t)&&this.ready(t,e,!0)?e:null,!0)}prank(t,e,o=!1,i=null){e||=st(this.world.
pets.filter(s=>this.ready(t,s,o))),!(!e||this.world.still||!this.ready(t,e,o)||this.inRoom(e)&&!this.sharing(e))&&e.go(async()=>{await e.down(),e.cast=e,await this.act(t,e.scene=new Le(
e),o,i),e.scene?.close(),await e.settle()},"group")}async act(t,e,o,i){let s=this.scene(t);e.asked=o,e.name=t,s.whole&&(o=!0,await this.land(e));let r=this.partners(t,e.pet,o);if(!r.
length)return;let n=s.mood??Mu[t]??0,c=s.several?e.invite(o):r.includes(i)?i:bf(r,h=>Math.max(1,6+Math.sign(n)*this.mood(e.pet,h)));await e._(Promise.race([s.play(e,c),e.wait(s.longest??
yf)])),this.after(t,e.pet,s.several?c.map(h=>h.pet).filter(h=>!s.with||s.with(h,e.pet)):[c])}async land(t){this.hush=t;let e=o=>o!==t.pet&&(o.air||["held","drop","thrown"].includes(
o.busy));for(let o=0;o<30&&this.world.pets.some(e);o++)await t.wait(100)}async everybody(t){return await this.land(t),t.invite(!0)}guests(t,e,o){return this.others(t,e).filter(i=>!o||
i===o).map(i=>new Mf(i,t))}stage(t,e){let o=t.ground,i=n=>n.x1-n.x0;if(i(o)>=e*.9)return o;let s=this.world.reach(t).filter(n=>!n.hang&&!n.high&&i(n)>i(o));return s.filter(n=>i(n)>=
e*.9).sort((n,c)=>Math.abs(n.y-o.y)-Math.abs(c.y-o.y))[0]||s.sort((n,c)=>i(c)-i(n))[0]||o}async gather(t,e,o=0,i=0){let s=t.pet,r=[s,...e.map(u=>u.pet)].sort((u,w)=>u.x-w.x),n=r.reduce(
(u,w)=>u+w.half*2.7,o+Math.abs(i)),c=this.stage(s,n),h=Math.min(1,(c.x1-c.x0)/n),l=S(s.x-n*h/2,c.x0,Math.max(c.x0,c.x1-n*h));i<0&&(l-=i*h);let f=new Map;for(let u of r)f.set(u,l+u.
half*1.35*h),l+=(u.half*2.7+(u===s?o:0))*h;let k=(c.x0+c.x1)/2,d=async u=>{let w=f.get(u);u!==s&&(u.looks=()=>t.open?{x:s.x,y:s.y-s.high*.5}:null,await u.wait(60+Math.random()*(160+
420*is(u).wakes)),u.looks=null),u.key!==c.key?await u.jump(c,w):await u.walk(w,"run"),u.dir=u===s?w>k?-1:1:w>f.get(s)?-1:1,u.loop(u.idle())};await t.all([d(s),...e.map(u=>u.do(d))])}onStage(t,e){
let o=this.world;o.still||this.others(t).filter(i=>Math.abs(i.x-t.x)<mf*o.unit+t.half+i.half).forEach(i=>{let{wakes:s,nosy:r}=is(i);Q(()=>{if(!e.open)return;if(Math.abs(i.x-t.x)<this.
beside(i,t)-4||Math.random()<.3+r*.7)return this.watch(i,t,e);if(i.busy)return;let n=Y()+1500+Math.random()*3e3,c=()=>e.open&&Y()<n?{x:t.x,y:t.y-t.high*.5}:null;i.looks=c},300+Math.
random()*(700+s*1600))})}gape(t){let e=this.world;if(!e.still)for(let o of e.pets)o===t||o.busy||o.asleep||o.held||o.air||o.silent||o.roof||o.status!=="idle"||Math.abs(o.x-t.x)>mf*
e.unit+t.half+o.half||o.go(async()=>{o.loop(o.pick("quiet")),o.looks=()=>({x:t.x,y:t.y-t.high*.5}),await o.wait(200+Math.random()*(300+700*is(o).wakes)),o.dir=t.x<o.x?-1:1,await o.
wait(200+Math.random()*400),await o.act(this.mood(o,t)<=Ps||Math.random()<.4?"tickle":"scared")},"watch")}show(t){return Ck(this.world.pets).find(e=>e.pet.key===t.key&&!e.pet.gone)}inMiddle(t){
let e=this.show(t);if(!e||e.passes||Va(t))return;let o=this.world.pets,[i,s]=t.range(),[r,n]=zr(e,o),c=N0(t,[r,n],[i,s]);if(c===void 0)return;let h=c<(r+n)/2?-1:1,l=f=>o.every(k=>k===
t||k.gone||k.key!==t.key||Va(k)&&k!==e.apart||Math.abs(k.bound-f)>(k.half+t.half)*.9);for(let f=c;f>=i&&f<=s;f+=h*8*this.world.unit)if(l(f))return f;return c}patience(t,e){let[o,i]=[
t.x,e].sort((r,n)=>r-n);return i-o>t.half*4&&this.world.pets.some(r=>r!==t&&!r.gone&&r.key===t.key&&!Va(r)&&r.x>o&&r.x<i)?5e3:this.passing(t)?2e3:0}passing(t){let e=this.show(t),o=Y(),
i=!1;for(let s of e?this.world.pets.filter(r=>Va(r)===e):[]){let r=this.spots.get(s);!r||o-r.t>400?this.spots.set(s,{x:s.x,t:o,moves:!0}):o-r.t>90&&this.spots.set(s,{x:s.x,t:o,moves:Math.
abs(s.x-r.x)>2*this.world.unit}),i||=!!s.way||this.spots.get(s).moves}return i}beside(t,e){return e.pack.W/2*e.cell*.9+t.half}seat(t,e){let o=this.beside(t,e),[i,s]=t.range(),r=t.x<
e.x?-1:1,n=h=>this.world.pets.every(l=>l===t||l===e||l.gone||l.key!==t.key||Math.abs(l.bound-h)>(Va(l)?Fr(l)+t.half:(l.half+t.half)*.85));return Math.abs(t.x-e.x)>=o-4&&n(t.x)?t.x:
[r,-r].flatMap(h=>Array.from({length:12},(l,f)=>e.x+h*(o+f*24*this.world.unit))).filter(h=>h>=i&&h<=s).find(n)??t.x}attend(t){let e=this.show(t);if(!e||e.pet.busy!=="group"||e.missed?.
has(t)||this.hush?.open||this.world.still||this.world.calm())return!1;let o=new os(t,e);return t.go(async()=>{await o.notice(this.inMiddle(t)!==void 0);let i=Y()+1e3*(8+22*o.temper.
nosy)*(.7+Math.random()*.6);for(;e.open&&Y()<i;)await t.wait(100),await o.live();(e.missed||=new Set).add(t),await o.over(),await t.back()},"watch"),!0}watch(t,e,o){if(!o.open||!this.
others(e).includes(t))return;let i=e.pack.crowd?.[o.secret?.id],s=this.mood(t,e),r=new os(t,o,{eyes:()=>e.gone?t.x:e.x,like:i});t.go(async()=>{let n=Math.abs(t.x-e.x)<this.beside(t,
e)-4;if(await r.notice(n),n){let d=this.seat(t,e);Math.abs(d-t.x)>4&&await r.walk(d)}else r.stand();let c=t.reaction("secret",e,o.secret?.id);c&&(t.looks=null,await t.respond(c,e),
r.look());let h=Y()+1e3*(6+16*r.temper.nosy)*(.7+Math.random()*.6),l=Y()+1500+Math.random()*1500;for(;o.open&&Y()<h;)await t.wait(100),await r.live(),!(Y()<l||i==="dance")&&(l=Y()+
3500+Math.random()*3e3,!(!r.minds||!o.open)&&(await t.act(i==="laugh"?"tickle":i==="scared"?"scared":"meet"),r.stand()));let f=!o.open;if(await r.over(),!f)return t.back();!e.gone&&
Math.abs(e.x-t.x)>8&&(t.dir=e.x<t.x?-1:1),!e.gone&&s<=Ps?await t.act(t.pack.states.snubbed?"snubbed":"failed"):r.minds&&await t.act(i==="scared"?st(["scared","waking"]):i==="laugh"?
"tickle":st(["done","tickle","thanks"])),s>Ps&&Math.random()<.3&&this.bond(t,e,1);let k=t.pack.copies?.[`${e.pack.id}:${o.secret?.id}`];k&&Math.random()<xu&&await t.play(k),await t.
back()},"watch")}turns(t,e,o=!1){if(e.on||e.byHand||this.world.still||t.roof)return[];let i=e.like||!e.play||typeof e.play=="string",s=this.others(t,o);return(e.stolen?s.filter(n=>vu[e.
stolen.by]?.(n)??n.pack.id===e.stolen.by).map(n=>({id:"own",egg:e,by:n,often:e.stolen.often})):[]).concat(Object.entries(uf).flatMap(([n,c])=>(c.for?c.for.includes(`${t.pack.id}:${e.
id}`):i)?s.filter(h=>!c.by||c.by(h)).map(h=>({id:n,egg:e,by:h,often:c.for?1:.1})):[]))}showing(t){return this.world.pets.some(e=>e!==t&&e.busy==="secret"&&e.key===t.key&&Math.abs(e.
x-t.x)<mf*1.5*this.world.unit+t.half+e.half)}turn(t,e){let{odds:o}=this.world;if(!o.due("steal"))return null;let i=e.flatMap(n=>this.turns(t,n)),s=i.filter(n=>n.by.id!==this.thief),
r=this.whose(t,s.length?s:i);return r?(this.thief=r.by.id,o.took("steal"),r):null}chance(t,e){let o=this.turns(t,e);return o.length&&Math.random()<=xu*Math.max(...o.map(i=>i.often))?
this.whose(t,o):null}whose(t,e){return e.length&&bf(e,o=>o.often*(2-Math.sign(this.mood(t,o.by))))}async twist(t,{id:e,egg:o,by:i}){let s=t.pet,r=e==="own"?o.stolen:uf[e],[n]=t.invite(
!0,i);if(!n)return!1;s.cast=s,t.thief=i;let[c,h]=s.range(),l=this.world.pets.filter(d=>d!==s&&d!==i&&!d.gone&&d.on===s.key),f=Math.min(s.half+i.half*2+34*this.world.unit,(h-c-l.reduce(
(d,u)=>d+u.half*2,0))/2);f>s.half&&He(t,s.x-f,s.x+f),e==="own"&&t.enter(i);let k=[o.like||o.play||o.id,o.id];return t.shotWhile(()=>!i.gone&&Math.abs(i.x-s.x)<(s.half+i.half)*1.3&&
(k.includes(s.player.id)||k.includes(i.player.id)),[s,i]),await t._(Promise.race([r.play(t,n,o.like||o.play||o.id),t.wait(yf)])),this.world.count(i,"stage"),r.nice||(this.bond(s,i,
-1),this.tricked(i)),!0}steal(t,e=!0){let o=this.world.pets.filter(n=>(!t||n===t)&&!n.held).flatMap(n=>n.pack.secrets.filter(c=>!n.muted(c.id)&&n.dressed(c)).flatMap(c=>this.turns(
n,c,e).map(h=>({...h,star:n}))));if(!o.length)return;let i=[...new Set(o.map(n=>n.id))],s=st(i.filter(n=>n!==this.stole))||i[0],r=st(o.filter(n=>n.id===s));this.stole=s,r.star.secret(
r.egg.id,r)}danger({from:t,surface:e,x:o,half:i,luck:s=.35}){let r={from:t,surface:e,at:o,half:i,luck:s,x:o(),v:0,dir:0,on:!0,t:Y(),seen:new Set};return this.dangers.add(r),()=>{r.
on=!1,this.dangers.delete(r)}}step(t){let e=this.world;this.ice.step(t);for(let o of this.dangers){let i=o.at(),s=(t-o.t)/1e3;if(!(!Number.isFinite(i)||s<=0)&&(o.v=o.v*.7+.3*(i-o.x)/
s,o.x=i,o.t=t,!(Math.abs(o.v)<30))){o.dir=Math.sign(o.v);for(let r of e.littles)!r.lift&&!r.leaving&&!o.seen.has(r)&&Math.abs(r.x-i)<o.half*1.6&&!r.scene&&(o.seen.add(r),r.hop(o.half*
2.2));for(let r of e.things.set)r.surface===o.surface&&!o.seen.has(r)&&Math.abs(r.x-i)<o.half&&(o.seen.add(r),e.things.kick(r,o.dir*pa(120,420),pa(380,620)));for(let r of e.pets){let n=(r.
x-i)*o.dir-o.half-r.half;r===o.from||o.seen.has(r)||r.key!==o.surface||r.roof||r.held||r.air||r.silent||n<-o.half||["held","drop","thrown","secret","group"].includes(r.busy)||(o.seen.
add(r),r.go(async()=>{await this.dodge(r,o),await r.back()},"danger"))}}}}async dodge(t,e){let o=this.world.unit,i=t.pack,s=()=>(t.x-e.x)*e.dir-e.half-t.half*.8,r=()=>!e.on||s()<Math.
max(6*o,Math.abs(e.v)*.12);t.hush();let n=Math.max(0,s())/Math.max(60,Math.abs(e.v));t.loop(t.pick("quiet")),t.looks=()=>e.on?{x:e.x,y:t.y-e.half}:null,await t.wait(1e3*Math.min(n*
.3,pa(.1,.2+is(t).wakes))),t.dir=-e.dir,(n<.8||!Hk(t))&&t.loop(t.pick("scared"));let c=pa(50,130)*o;if(await t.every(()=>!e.on||s()<c),e.on){let h=i.moves.flee||i.moves.run||i.moves.
walk,l=()=>t.range()[e.dir>0?1:0];Math.abs(l()-t.x)>12&&(t.dir=e.dir,t.loop(h.id,{rate:h.rate}),await t.each(f=>{let k=l()-t.x;return t.x+=Math.sign(k)*Math.min(Math.abs(k),h.speed*
t.cell*Math.min(f,4)),r()||Math.abs(l()-t.x)<1}),r()||(t.dir=-e.dir,t.loop(t.pick("scared")))),await t.every(r)}if(e.on){if(Math.random()<e.luck){await this.bowl(t,e.dir);return}await this.
over(t,e),t.dir=e.dir,await t.act("meet")}}async over(t,e){let o=this.world.unit,i=t.y,s=S((e.half+t.half)*2/Math.max(120,Math.abs(e.v))*1e3+200,520,1300),r=e.half*2+16*o,n=t.key;t.
air=!0,t.on="",t.loop(t.flies?t.pack.moves.fly.id:t.pick("air")),await t.over(s,c=>{t.y=i-r*Math.min(1,Gt(c)*1.25)}),t.land(this.world.surface(n)||t.fallback(),t.x),await t.touch()}async bowl(t,e){
let o=this.world.unit,i=t.x,s=t.pack.states.flat&&Math.random()<.5;t.dir=-e,s||t.over(520,r=>{t.x=S(i+e*34*o*it(r),...t.range())}),await t.act(s?"flat":t.pack.states.faint?"faint":
"failed"),this.world.count(t,"bowled"),!(s||!t.pack.states.faint)&&(await t.wait(pa(700,1800)),await t.act("revive"))}fiddle(t,e){if(!e.live||e.by)return;let o=this.world,i=e.pet,s=r=>!r.
dead&&!pf.includes(r.busy)&&!r.asleep&&!r.held&&!r.air&&!r.roof&&r.status==="idle"&&r.key===e.surface;t.go(async()=>{let r=o.surface(e.surface);await t.down(),r&&t.key!==r.key&&await t.
jump(r);let n=t.x<e.x?-1:1;if(await t.walk(e.x+n*(t.half+4*o.unit)),!(!e.live||e.by))if(t.dir=e.x>t.x?1:-1,Math.random()<(t.pack.steals??.3))await this.grab(t,e,i,s);else{let c=s(i)&&
i!==t&&Math.sign(i.x-e.x)||t.dir;if(c!==t.dir&&(await t.walk(e.x-c*(t.half+4*o.unit)),t.dir=c),!e.live)return;let h=t.act("kick",{rate:1.4});await t.wait(220);let l=i!==t&&i.key===
e.surface?Math.abs(i.x-e.x):pa(80,200);o.things.kick(e,c*S(l*1.5,120,620),pa(380,520)),await h,i!==t&&s(i)&&e.live&&i.use(e)}})}async grab(t,e,o,i){this.bond(t,o,-1);let s=this.world,
r=$s(t.pack,e.pet.pack,e.thing.id,e.dress);if(r){let m=t.x<e.x?-1:1,[y,b]=t.range(),g=t.apart(e.pet.pack===t.pack?e.thing.id:"gift"),M=A=>e.x+A*g,x=A=>M(A)>=y&&M(A)<=b,v=A=>(t.pack.
turn==="flip"&&-A!==t.pack.faces)==!!e.flip,W=[-1,1].sort((A,O)=>x(O)-x(A)||v(O)-v(A)||(O===m)-(A===m))[0];if(await t.walk(M(W)),!e.live||e.by)return;t.dir=-W}let[n,c]=t.range(),h=t.
x-n>c-t.x?n:c,l=o!==t&&i(o);e.by=t,s.things.set.delete(e),s.things.set.add(e),t.hush(),r&&(e.drawn=r,await t.act("take",{item:r,rate:1.5}),t.item=r);let f=!1;l&&o.go(async()=>{o.dir=
Math.sign(t.x-o.x)||1,await o.act("scared",{rate:1.5});let m=o.pack.moves.run||o.pack.moves.walk;o.loop(m.id,{rate:(m.rate||1)*1.25}),await o.each(y=>{let b=t.x-o.x,g=(o.half+t.half)*
.9;return o.dir=Math.sign(b)||1,Math.abs(b)<=g+1||e.by!==t?!0:(o.x=S(o.x+o.dir*Math.min(Math.abs(b)-g,m.speed*o.cell*1.25*Math.min(y,4)),...o.range()),o.x===o.range()[o.dir>0?1:0])}),
f=!0,await o.wait(500),e.live&&o.use(e)});let{sneak:k,run:d,walk:u,carry:w}=t.pack.moves,p=r?w:k||u;await t.stride(h,l?r?{...w,rate:2}:d||p:p),r&&t.loop(w.id,{item:r,rate:.01});for(let m=0;l&&
m<40&&!f;m++)await t.wait(100);r&&!f&&await t.act("give",{item:r,rate:1.3}),this.put(e,r&&!f),await t.act(f?"scared":"tickle")}put(t,e){let o=t.by;if(!o)return;let[i,s]=t.drawn?sa(
o):Xe(o);t.by=null,t.surface=o.shelf().key,t.x=e?o.x+o.dir*o.laid(t.pet.pack===o.pack?t.thing.id:"gift"):i,t.alt=e?0:Math.max(1,o.y-s-t.h*this.world.unit/2),t.v=0,t.drawn&&(o.player.
opts.item===t.drawn&&(o.player.opts={...o.player.opts,item:"nothing"},o.player.redraw=!0),o.item===t.drawn&&(o.item=null),!e&&Gk(o.pack,t.thing.id)&&!this.world.still&&t.c.animate?.(
[{rotate:o.dir*90+"deg"},{rotate:"0deg"}],{duration:220,easing:"ease-in"}),t.drawn="")}};var xf=150,ho=48,Fy=(a,t)=>Math.round(t*(.5+.5*Math.sin(a/ho*2*Math.PI)*.7+.15*Math.sin(a/ho*6*Math.PI))),vf=["#7cc4ee6e","#5aa6e472","#3f86d478","#2f6bbe80","#25549f88"],zy=Array.
from({length:256},(a,t)=>t.toString(16).padStart(2,"0")),Uy=ho*10,yc=new WeakMap,lv=a=>{if(yc.get(a)===null){let e=Math.min(Uy,a.width),o=a.getContext("2d").getImageData(0,0,e,a.height).
data,i=Array.from({length:e*a.height},(s,r)=>o[r*4+3]&&"#"+[0,1,2,3].map(n=>zy[o[r*4+n]]).join(""));yc.set(a,{w:e,h:a.height,px:i,long:ho})}return yc.get(a)},mc=class{constructor(t,e){
Object.assign(this,{world:t,star:e,swims:new Map,up:0,open:!0,t:0,way:null,parts:[]}),this.bits=new Set,this.draw()}basins(){let t=this.world,{clientWidth:e,clientHeight:o}=t.layer;
return t.screens?.()?.length&&t.surfaces().filter(i=>i.place==="floor")||[{x0:0,x1:e,y:o}]}basin(t,e){let o=i=>Math.max(i.x0-t,t-i.x1,0)*1e4+(i.y<e-4?1e3:0)+Math.abs(i.y-e);return this.
pools.reduce((i,s)=>o(s)<o(i)?s:i)}line(t,e){return this.basin(t,e).y-this.up}get deep(){let t=this.world,e=t.unit,o=Math.min(...(t.screens?.()||[]).map(i=>i.y1-i.y0),t.layer.clientHeight);
return S(o*.28,24*e,74*e)}draw(){let t=this.world.unit,e=this.deep;this.pools=this.basins(),this.size=this.key();for(let{box:o}of this.parts)o.remove();this.parts=this.pools.flatMap(
o=>{let i=e+12*t,s=o.x1-o.x0;return[0,1].map(r=>{let n=ee("div",`pxm-extra ${r?"pxm-front":"pxm-back"}`,this.world.layer);n.style.cssText=`left:${o.x0}px;top:${o.y-i}px;width:${s}p\
x;height:${i}px;overflow:hidden`;let c=ee("canvas","",n);return this.waves(c,r,Math.ceil(s/t)+ho*2,Math.ceil(e/t)+10,t),{box:n,c,front:r,high:i}})})}key(){return[this.world.unit,this.
deep,...this.basins().flatMap(t=>[t.x0,t.x1,t.y])].map(Math.round).join()}waves(t,e,o,i,s){t.width=o,t.height=e?i:8,yc.set(t,null),t.style.cssText=`position:absolute;left:0;top:0;w\
idth:${o*s}px`;let r=t.getContext("2d"),n=(c,h,l,f=1,k=1)=>{r.fillStyle=l,r.fillRect(c,h,f,k)};for(let c=0;c<o;c++){let h=5-Fy(e?c:c+ho/2,e?4:5);if(!e){n(c,h,"#c9ecfb99"),n(c,h+1,"\
#6fb3e688",1,7-h);continue}n(c,h,"#e9f9ffee"),n(c,h+1,"#a5dcf6b0");for(let l=h+2;l<i;l++){let f=(l-h)/(i-8)*vf.length,k=[0,.5,.75,.25][c%2+2*(l%2)];n(c,l,vf[S(Math.floor(f+(k-.4)*.45),
0,vf.length-1)])}[9,10,11,30,31].includes(c%ho)&&n(c,h+5+(c%ho>20?4:0),"#d6f3ff66")}}to(t,e){return new Promise(o=>{this.way?.ok(),this.way={from:this.up,to:t,t0:Y(),ms:this.world.
still?1:e,ok:o}})}rise(t=2800){return this.to(this.deep,t)}async drain(t=2400){this.ebbs=!0,await this.to(-8*this.world.unit,t),this.end()}end(){if(this.open){this.open=!1,this.way?.
ok();for(let t of[...this.parts.map(e=>e.box),...this.bits])t.remove();this.world.water===this&&(this.world.water=null);for(let t of[...this.swims.keys()])this.dry(t)}}has(t){return this.
swims.has(t)}holds(t){return this.open&&!!this.swims.get(t)?.up}how(t){return{id:t.pack.swim?.sinks?"":t.pack.moves.walk.id,deep:t.pack.body.h*.2,...t.pack.swim}}floor(t,e){let o=this.
world;return o.surface(e.key)||o.surface("floor",t.x)}join(t){let e=this.how(t),o={key:t.key,how:e,up:!e.sinks,bob:Math.random()*6,way:Math.random()<.5?-1:1,next:0};this.swims.set(
t,o),t!==this.star&&this.swim(t,o,!0),o.up&&(t.air=!0,t.on="")}swim(t,e,o){t.go(async()=>{o&&e.how.say&&t.say(e.how.say,null,3200),t.loop(e.how.sinks?e.how.id||t.pick("quiet"):e.how.
id,{shadow:!!e.how.sinks}),await t.every(()=>!this.swims.has(t));let i=e.how.after||"tickle";await(t.pack.states[i]?t.act(i):t.play(i)),await t.back()},"swim")}dry(t){let e=this.swims.
get(t);this.swims.delete(t),e?.up&&t.air&&!t.held&&t.land(this.floor(t,e),t.x)}step(t){let e=this.world,o=e.unit;if(this.t+=t,this.size!==this.key()&&(this.draw(),this.way&&!this.ebbs?
this.way.to=this.deep:this.way||(this.up=this.deep)),this.way){let{from:i,to:s,t0:r,ms:n,ok:c}=this.way,h=Math.min(1,(Y()-r)/n);this.up=G(i,s,it(h)),h===1&&(this.way=null,c())}if(this.
open){this.parts.forEach(({c:i,front:s,high:r})=>{let n=this.t*(s?11:-7)%ho-ho;i.style.transform=`translate(${ae((s?n:n+ho/2-ho/2)*o)}px,${ae(r-this.up-(s?5:7)*o)}px)`});for(let i of[
...e.pets])this.carry(i,t,o);for(let i of this.swims.keys())e.pets.includes(i)||this.swims.delete(i);for(let i of e.things.set){let s=!i.by&&e.surface(i.surface),r=s?s.y-this.line(
i.x,s.y)-5*o:0;r>0&&(i.alt=Math.max(i.alt>0&&i.alt<1?1:i.alt,Math.min(r,i.alt+xf*o*t)),i.v=0)}for(let i of e.littles){let s=e.surface(i.surface),r=s?s.y-this.line(i.x,s.y)-6*o:0;i.
leaving||r<=0&&!i.wet||(i.wet=r>0,i.lift=Math.max(0,Math.min(r+Math.sin(this.t*3+i.x)*o,i.lift+xf*o*t)),i.wet||(i.lift=0))}}}carry(t,e,o){let i=this.swims.get(t),s=this.line(t.x,t.
y);if(!i){if(t.held||t.air||t.gone||t.silent||t.sink||t.side||t.roof||!t.on)return;let{sinks:n,deep:c}=this.how(t);t.y-s>(n?t.pack.body.h*.6:c)*t.cell&&this.join(t);return}if(t.held||
t.gone||t.side){this.swims.delete(t);return}let r=this.floor(t,i);if(i.how.sinks){if(t.y-s<t.pack.body.h*.5*t.cell)return this.dry(t);this.t>i.next&&(i.next=this.t+.25+Math.random()*
.9,this.bubble(t.x+(Math.random()-.5)*t.half,t.y-t.pack.body.h*t.cell*.55,o))}else{let n=Math.sin(this.t*2.6+i.bob)*1.4*o,c=s+i.how.deep*t.cell+n;if(t.y=t.y>c?Math.max(c,t.y-xf*o*e):
Math.min(c,r.y),s+i.how.deep*t.cell>=r.y)return this.dry(t);if(t.busy==="swim"&&t.player.id===i.how.id){let[h,l]=t.range(r);(t.x<=h+2||t.x>=l-2)&&(i.way=t.x<=h+2?1:-1);for(let f of this.
swims.keys())f!==t&&this.swims.get(f).up&&Math.abs(f.x-t.x)<(t.half+f.half)*1.15&&(i.way=Math.sign(t.x-f.x)||i.way);t.dir=i.way,t.x=S(t.x+i.way*13*o*e,h,l)}}!t.busy&&t!==this.star&&
this.swim(t,i)}bubble(t,e,o){let i=ee("div","pxm-extra",this.world.layer),s=(Math.random()<.4?3:2)*o,r=Math.max(0,e-this.line(t,e)-3*o);i.style.cssText=`width:${s}px;height:${s}px;\
box-sizing:border-box;border:${o}px solid #e6f8ff;background:#9fd8f566`,this.bits.add(i),i.animate([0,.25,.5,.75,1].map((n,c)=>({transform:`translate(${ae(t+(c%2?2:-2)*o)}px,${ae(e-
r*n)}px)`})),{duration:500+r*7,easing:"linear"}).onfinish=()=>{this.bits.delete(i),i.remove()}}};var Ky={notice:["meet","!"],warn:["hello","$!"],ouch:["scared"],blame:["snubbed","Again?"],gotcha:["meet","Aha!"],laugh:["tickle"]},Le=class{constructor(t){this.pet=t,this.world=t.
world,this.run=t.run,this.open=!0,this.parts=new Set,this.extras=new Set,this.guests=[],this.crowd=new Set,this.kept=null,this.thief=null,this.eyes=()=>t.x,this.apart=null,this.key=
null,this.risks=[],this.steps=new Set,this.timers=new Set,this.shared=this.world.together.sharing(t),this.drawn={}}luck(t,e=null){if(!this.shared)return Math.random();let o=`${t}:${e?
this.shared.cast.indexOf((e.pet||e).id):""}`;return this.drawn[o]=(this.drawn[o]||0)+1,gk(this.shared.luck,`${o}:${this.drawn[o]}`)}between(t,e,o,i){return t+this.luck(o,i)*(e-t)}pickOne(t,e){
let o=s=>this.shared.cast.indexOf((s.pet||s).id),i=this.shared?[...e].sort((s,r)=>o(s)-o(r)):e;return i[Math.floor(this.luck(t)*i.length)]}rare(t){return this.shared?this.luck(t)<w0[t].
chance:this.world.odds.rare(t,this.asked)}get still(){return this.world.still}get u(){return this.world.unit}get w(){return this.world.layer.clientWidth}get h(){return this.world.layer.
clientHeight}get ground(){return this.pet.ground}shot(t=[],...e){this.key={who:[t].flat().filter(Boolean),things:e.flat().filter(Boolean).map(o=>o.el||o)},this.shown=!0}endShot(){this.
key=null}best(t,...e){this.shot(t,...e),this.key.best=!0}shotWhile(t,...e){let o=!1;this.tick(()=>{let i=!!t();return i&&!o&&this.shot(...e),!i&&o&&this.endShot(),o=i,!0})}get screen(){
return this.world.screen(this.pet.x,this.ground.y-1)}sky(t,e){let{y0:o,y1:i}=this.screen;return this.world.view(this.pet.x,S(t,o+1,i-1),e)}down(t){return G(this.screen.y0,this.ground.
y,t)}above(){let t=Math.random()*this.w,e=this.world.screen(t,this.ground.y-1);return{x:S(t,e.x0,e.x1),y:e.y0}}get grounds(){let t=this.world,e=this.ground;return t.screens?.()?.length?
e.place==="floor"?t.surfaces().filter(o=>o.place==="floor"):[e]:[{x0:0,x1:this.w,y:e.y}]}get wall(){let{x0:t,x1:e}=this.pet.view;return this.pet.x<(t+e)/2?-1:1}get busy(){return!!(this.
parts.size||this.extras.size||this.guests.length||this.steps.size||this.risks.length)}found(){}used(){this.pet.holding=null}_(t){return Promise.resolve(t).then(e=>this.open?e:po)}all(t){
return this._(Promise.all(t))}wait(t){return this._(new Promise(e=>Q(e,this.still?Math.min(t,300):t)))}every(t,e){this.still||this.timers.add(bt(e,t))}sound(t,e){this.world.sounds.
effect(t,{x:this.pet.x,asked:this.pet.answers,scene:this,...e})}voice(t,{as:e,...o}={}){let i=t.pack.sounds?.make||{},s=e||["hm","mutter","coo","grunt"].find(r=>i[r]);s&&this.sound(
s,{by:t,x:t.x,loud:.6,...o})}music(t,e){let o=this.world.sounds.score(t,{asked:this.pet.answers,...e});return this.risks.push(()=>o.stop()),o}mute(t){let{muted:e}=this.world.sounds,
o=()=>t.forEach(i=>e.delete(i));for(let i of t)e.add(i);return this.risks.push(o),o}enter(t){this.entered||(this.entered=t,this.world.sounds.enter(t,this.pet.answers))}play(t,e){return this.
_(this.pet.play(t,e))}set(t,e){this.pet.loop(t,e)}walk(t,e){return this._(this.pet.walk(t,e))}jump(t,e,o){return this._(this.pet.jump(t,e,o))}duck(){return this._(this.pet.duck())}rise(){
return this._(this.pet.rise())}fly(t,e){return this.pet.air=!0,this.pet.on="",this._(this.pet.flap(t,e))}pane(){return this._(this.pet.pane())}async soar(t,{up:e=80,along:o=90,ms:i=2200,
big:s=t,side:r=this.side(o*this.u+this.pet.half*2)}={}){let n=this.pet,{x:c,y:h}=n,l=Math.max(n.half,n.front(t,0)),f=this.inside(c+r*o*this.u,l),k=Math.min(h,Math.max(n.view.y0+n.crestOf(
s)+2*this.u,h-e*this.u));return n.dir=r,this.show(c,h),this.set(t),await this.carry(i,d=>{n.x=G(c,f,d),n.y=G(h,k,it(d))}),r}async glass(t,{up:e=60,speed:o=110,pace:i=n=>n,big:s=t,clear:r=this.
pet.half*5}={}){let n=this.pet,{x:c,y:h}=n,{x0:l,x1:f}=n.view,k=f-c<c-l?[1,-1]:[-1,1],d=k.find(m=>(m>0?f-c:c-l)>r)||k[1],u=(m,y)=>(d>0?n.view.x1:n.view.x0)-d*n.front(m,y),w=n.air?h:
Math.min(h,Math.max(n.view.y0+n.crestOf(s)+2*this.u,h-e*this.u));n.dir=d,this.show(c,h),this.set(t);let p=Math.abs(u(t,0)-c);return await this.carry(S(p/this.u/o*1e3,700,6e3),m=>{let y=n.
player.id;n.x=G(c,u(y,Math.floor(n.player.f)%n.pack.total(y)),i(m)),n.y=G(h,w,it(Math.min(1,m*1.6)))}),{side:d,hold:u}}async cling(t,e,o){let i=this.pet,s=null;return i.play(t,{stay:[
i.pack.total(t)-8,i.pack.total(t)-1]}),await this._(i.each(r=>{if(i.player.id!==t)return!0;let n=Math.floor(i.player.f),c=i.y,h=o(Math.min(n,i.pack.total(t)-1),r);return i.x=e(t,Math.
min(n,i.pack.total(t)-1)),h===!0?!0:(i.y+=(h||0)*this.u,s=this.world.standing(i).filter(l=>!l.hang&&i.x>=l.x0-4&&i.x<=l.x1+4&&c<=l.y+3&&i.y>=l.y).sort((l,f)=>l.y-f.y)[0],!!s||i.y>this.
world.bottom(i.x))})),s&&i.land(s,i.x),s}async beside(t,e,o){let i=this.pet,s=i.pack.total(t),r=i.x,[n,c]=i.range(),h=S(r,n,c),l=i.play(t);i.x=e>0?Math.min(r,o(t,0)):Math.max(r,o(t,
0)),i.each(()=>{if(!this.open||i.player.id!==t)return!0;let f=Math.min(s-1,Math.floor(i.player.f)),k=o(t,f),d=G(r,h,it(S((f-s*.55)/(s*.35),0,1)));return i.x=e>0?Math.min(d,k):Math.
max(d,k),!1}),await this._(l),i.x=h}async descend(t,{fast:e=1e9,stay:o}={}){let i=this.pet,s=i.y,r=0,n=null;return o?i.play(t,{stay:o}):t&&this.set(t),await this._(i.every(c=>{let h=i.
y;return r=Math.min(r+2400*c,e*this.u),i.y+=r*c,n=this.world.standing(i).filter(l=>!l.hang&&i.x>=l.x0-4&&i.x<=l.x1+4&&h<=l.y+3&&i.y>=l.y).sort((l,f)=>l.y-f.y)[0],!!n||i.y>this.world.
bottom(i.x)})),i.land(n||this.world.surface("floor",i.x),i.x),(i.y-s)/this.u}quake(t=1){this.world.sounds.effect("boom",{x:this.pet.x}),this.world.quake(this.pet,t,!0)}stand(){return this.
_(this.pet.down())}say(t,e){this.pet.say(this.pet.called(t),null,e)}says(t,e,o=1400,i){if(t.say){t.say(e,null,o),this.voice(t,i);return}let s=this.world;if(!s.settings.bubbles)return;
let r=ee("div","pxm-extra pxm-say pxm-tail",s.layer);r.setAttribute("role","status"),r.textContent=s.line(e),r.style.setProperty("--far","7px"),this.parts.add(r),this.tick(()=>{let n=r.
offsetWidth,c=s.view(t.x,t.y),h=S(t.x-n/2,c.x0+6,Math.max(c.x0,c.x1-n-12)+6);return r.style.setProperty("--at",`${S(t.x-h,14,n-14)}px`),r.style.transform=`translate(${Math.round(h)}\
px,${Math.round(Math.max(c.y0+6,t.y-r.offsetHeight-8))}px)`,r.isConnected}),this.wait(o).then(()=>this.drop(r,200))}hide(){this.pet.gone=!0}show(t,e){let o=this.pet;o.gone&&o.player.
forget(),o.gone=!1,o.sink=0,o.side=0,t!==void 0&&(o.x=t),e!==void 0&&(o.y=e,o.air=!0,o.on="")}land(t,e){this.pet.land(t,e)}carry(t,e){return this._(this.pet.over(t,e))}async sizes(t,e=110){
for(let o of t)this.pet.size=o,await this.wait(this.still?0:e)}side(t=90){let e=this.ground;return this.pet.x+t>e.x1?-1:this.pet.x-t<e.x0?1:this.pet.x>(e.x0+e.x1)/2?-1:1}inside(t,e=20){
let o=this.ground;return S(t,o.x0+e,Math.max(o.x0+e,o.x1-e))}floor(t,e){let o=this.world.standing(this.pet).filter(i=>!i.hang&&t>=i.x0&&t<=i.x1&&i.y>=e-6);return Math.min(this.world.
bottom(t),...o.map(i=>i.y))}over(){return this.world.above(this.pet.x)}little(t={}){let e=new Hs(this.world,this.pet,{surface:this.pet.key,look:this.world.nextLook(),...t});return this.
extras.add(e),e.onclick=()=>e.set("happy",{},1),e}invite(t,e){let o=this.world.together.guests(this.pet,t,e);this.guests.push(...o);for(let i of o)i.pet.part=this;return o}react(t,{
most:e=9,gap:o=380,who:i=this.pet}={}){let s=this.guests.filter(n=>this.crowd.has(n.pet)&&n.here&&n.rest&&!n.doing&&!n.list.length&&!n.pet.hushed).sort((n,c)=>(n.reacted||0)-(c.reacted||
0)||Math.random()-.5),r=s.filter(n=>!n.onlooker||n.onlooker.minds);!r.length&&s.length&&r.push(s[0]);for(let n of s)r.includes(n)||n.onlooker.perk();r.slice(0,e).forEach((n,c)=>{n.
reacted=Y()+c,n.do(async h=>{if(await h.wait(c*o*(.7+Math.random()*.8)+Math.random()*220),!this.open)return;let l=h.pack,[f,k]=l.watches?.[t]||Ky[t]||[],d=l.anims[f]?f:h.pick(f),u=Math.
sign(this.eyes()-h.x);u&&(h.dir=u),k&&this.says(h,this.world.line(k).replace("$",i.name),1500,{loud:.35}),await h.play(d,{rate:S(l.total(d)/l.fps(d)/2.2,1,1.9)}),h.loop(h.pick("qui\
et")),n.onlooker?.set("look",1+Math.random()*3)})})}aside(t,e){return He(this,t,e)}each(t,e,o=380){for(let i of t)i.do(async s=>{await s.wait(Math.random()*o),await e(s,i)})}gather(t,e,o){
return this._(this.world.together.gather(this,t,e,o))}async visit(t,e=20){let o=this.world,i=[...o.packs,...o.cast].find(u=>u.id===t),s=this.pet;if(!i||o.pets.some(u=>u.pack.id===t))
return null;let r=2*s.half+i.body.w*this.u,n=o.together.stage(s,r+e*3*this.u);e=S((n.x1-n.x0-r)/3/this.u,4,e);let c=e*this.u,h=r+c*3-s.half,l=s.half+c+i.body.w/2*this.u,f=s.x>(n.x0+
n.x1)/2?-1:1,k=S(s.x,n.x0+(f<0?h-c:s.half+c),n.x1-(f>0?h-c:s.half+c));s.key!==n.key?await this.jump(n,k):await this.walk(k),s.dir=f,s.loop(s.idle());let d=new I0(o,i,n.key);return this.
extras.add(d),await this._(d.arrive(s.x+f*l,f)),d}async prank(t){let e=this.world.together;return this.still||!e.ready(t,this.pet,!0)?!1:(this.pet.cast=this.pet,await this._(e.act(
t,this,!0)),!0)}async everybody(t){let e=this.still?[]:await this.world.together.everybody(this);e.length&&(await this.gather(e),await this._(ii[t](this,e)))}danger(t,e){if(this.still)
return()=>{};let o=this.world.together.danger({from:this.pet,surface:this.pet.key,x:t,half:e});return this.risks.push(o),o}water(){return this.world.water?.end(),this.sea=this.world.
water=new mc(this.world,this.pet)}swim(t,e=30){let o=this.pet,i=o.x,{x0:s,x1:r}=this.sea?this.sea.basin(o.x,o.y):{x0:0,x1:this.w},n=S(t,s+o.half,Math.max(s+o.half,r-o.half));return o.
dir=n<i?-1:1,this.set(o.pack.swim?.id||o.pack.moves.walk.id,{shadow:!1}),this.carry(Math.abs(n-i)/(e*this.u)*1e3,c=>{o.x=G(i,n,c)})}actor(t,e,o,{onclick:i,near:s=0,...r}={},n=1){if(this.
still)return this.wait(200);let c=this.pet.pack,h=ee("canvas","pxm-extra",this.world.layer),l=n0(this.u,n),f=c.W*l,k=c.H*l,d=Y(),u="";h.style.width=f+"px",this.parts.add(h);let w=!1,
p=null,m=null;return i&&(h.classList.add("pxm-press"),h.onclick=()=>{w=i(p)}),this._(new Promise(y=>{this.steps.add(b=>{let g=Math.min(1,(b-d)/e),M=p=o(g),x=Math.floor((b-d)/1e3*c.
fps(t)),v=x+JSON.stringify(M.o||0),W=M.size||1,A=h.style;if(v!==u&&(u=v,Me(h,c.W,c.H,c.draw(t,x,{shadow:!1,cycles:1e6,...r,...M.o}))),A.transformOrigin="50% 50%",A.transform=`trans\
late(${ae(M.x-f/2)}px,${ae(M.y-k/2)}px) rotate(${M.turn||0}rad) scale(${M.flip?-W:W},${W})`,A.opacity=M.fade??1,M.cut){let j=Math.max(0,M.cut[0]-M.x+f/2),F=Math.max(0,M.x+f/2-M.cut[1]);
M.flip&&([j,F]=[F,j]),A.clipPath=`inset(0 ${F}px 0 ${j}px)`}let O=g<1&&!w,R=O&&s&&M.x>0&&M.x<this.w&&Math.abs(M.x-this.pet.x)<s*this.u;return R&&!this.key&&(this.shot(this.pet,h),m=
this.key),!R&&m&&(this.key===m&&this.endShot(),m=null),O?!0:(this.drop(h,0),y(),!1)})}))}among(t,e,o){let i=[e].flat(),s=i.find(n=>n===this.thief),r=s?s.root:i.map(n=>n.root).reduce(
(n,c)=>n.compareDocumentPosition(c)&4?c:n);t.classList.add(s?"pxm-top":"pxm-among"),r[o?"before":"after"](t)}prop(t,e,o,i="",{of:s,behind:r,cell:n}={}){let c=ee("canvas","pxm-extra\
 "+i,this.world.layer),h=n||this.u;Me(c,t.w,t.h,t.px),s&&this.among(c,s,r),c.style.width=t.w*h+"px",this.parts.add(c);let l=[e,o],f=(u,w,p=0,m=0,y=1)=>{l=[u,w],c.style.transform=`t\
ranslate(${ae(u-t.w*h/2)}px,${ae(w-t.h*h+p)}px)`+(m||y!==1?` rotate(${m}rad) scale(${y})`:""),c.style.transformOrigin="50% 50%",c.style.clipPath=p?`inset(0 0 ${p}px)`:""};f(e,o);let k=t.
h*h,d=(u=200)=>this.drop(c,u);return{el:c,at:f,h:k,where:()=>l[0],away:d,show:u=>Me(c,t.w,t.h,u),up:(u=320)=>this.carry(u,w=>f(...l,k*(1-it(w)))),down:(u=320)=>this.carry(u,w=>f(...l,
k*it(w))).then(()=>d(0))}}box(t,e,o,i,s){let r=ee("div","pxm-extra",this.world.layer);r.style.cssText=`width:${o}px;height:${i}px;${s}`,this.parts.add(r);let n=(c,h)=>{r.style.transform=
`translate(${ae(c)}px,${ae(h)}px)`};return n(t,e),{el:r,at:n,away:(c=200)=>this.drop(r,c)}}glow(t,e,o=1){let i=this.u*o,s=this.box(t-210*i,e-190*i,420*i,200*i,"").el;return s.classList.
add("pxm-back"),s.style.background="radial-gradient(ellipse 50% 95% at 50% 96%, #ffb05c70, #ff8a3d38 45%, #ff7a3000 72%)",s.style.opacity=0,s.style.transition="opacity .9s",s.offsetWidth,
s.style.opacity=1,()=>{s.style.opacity=0}}line(t,e,o,i,s=""){let r=ee("div","pxm-extra",this.world.layer);r.style.cssText=`height:${e}px;background:${t};transform-origin:0 50%${s&&
`;box-shadow:0 ${e}px ${s},0 -${e}px ${s}`}`,this.parts.add(r),i&&this.among(r,i);let n=()=>{let c=o();if(!c)return this.drop(r,0),!1;let[h,l,f,k]=c;return r.style.width=Math.hypot(
f-h,k-l)+"px",r.style.transform=`translate(${h}px,${l-e/2}px) rotate(${Math.atan2(k-l,f-h)}rad)`,!0};return n()&&this.steps.add(n),r}bit(t,e,{color:o="#fff",size:i=6,to:s=[[0,40,0]],
ms:r=700,delay:n=0,text:c,easing:h="linear"}={}){if(this.still)return;let l=ee("div",c?"pxm-extra pxm-shout":"pxm-extra",this.world.layer);c?(l.textContent=c,l.style.color=o,l.style.
fontSize=i+"px"):(l.style.width=l.style.height=i+"px",l.style.background=o);let f=c?1/0:Math.max(0,this.floor(t,e)-i/2-e),k=(d,u)=>`translate(${ae(t+d-(c?0:i/2))}px,${ae(e+Math.min(
u,f)-(c?0:i/2))}px)${c?" translateX(-50%)":""}`;this.parts.add(l),n&&(l.style.opacity=0),l.animate([{transform:k(0,0),opacity:1},...s.map(([d,u,w=1])=>({transform:k(d,u),opacity:w}))],
{duration:r,delay:n,easing:h,fill:"both"}).onfinish=()=>this.drop(l,0)}burst(t,e,o,i=20,s=90,r=6){this.world.sounds.effect("pop",{x:t,loud:Math.min(1,.4+i/50)});for(let n=0;n<i;n++){
let c=Math.random()*7,h=s*(.4+Math.random()*.6);this.bit(t,e,{color:st(o),size:r,to:[[Math.cos(c)*h,Math.sin(c)*h-s*.4],[Math.cos(c)*h*1.2,Math.sin(c)*h+s*.7,0]],ms:700+Math.random()*
500})}}shade(t=.4){this.dark||(this.dark=ee("div","pxm-extra pxm-shade",this.world.layer),this.parts.add(this.dark),this.dark.offsetWidth),this.dark.style.opacity=t}shake(t=5){this.
world.sounds.effect(t>6?"boom":"thump",{loud:.8}),this.still||this.world.layer.animate([0,t,-t/2,t/3,0].map(e=>({transform:`translateY(${e}px)`})),{duration:240})}tick(t){this.steps.
add(t)}drop(t,e=200){if(this.parts.delete(t),!e||this.still){t.remove();return}t.style.transition=`opacity ${e}ms`,t.style.opacity=0,Q(()=>t.remove(),e)}step(t){for(let e of[...this.
steps])e(t)||this.steps.delete(e)}close(t=!1){if(this.open){this.open=!1,t&&this.world.sounds.cut(this),this.sea?.open&&!this.sea.ebbs&&this.sea.drain(900);for(let e of this.timers)
gt(e);this.steps.clear();for(let e of[...this.parts])this.drop(e,e===this.dark?600:180);for(let e of this.guests)e.free(t);for(let e of this.risks)e();for(let e of this.extras)e.alive&&
e.leave()}}};var Wf=360,Ou=160,Vy={speed:5,patience:14},Qy=25,Of=(a,t)=>1-Math.exp(-a*t),bc=class{constructor(t){this.temper={...Vy,...t},this.k=this.qk=this.x=this.y=this.qx=this.qy=0,this.mid=
{k:0,x:0,y:0},this.spent=this.rest=0}step(t,e,o){let{speed:i,patience:s}=this.temper,r=e&&Math.hypot(e.dx,e.dy)<Wf*Math.max(1,o);this.rest>0?this.rest=Math.max(0,this.rest-t):r?(this.
spent+=t,this.spent>s&&([this.rest,this.spent]=[Qy,0])):this.spent=Math.max(0,this.spent-t/2);let n=r&&!this.rest,{mid:c}=this,h=Of(t,i*2);if(n){let l=S(e.dx/Ou,-1,1),f=S(e.dy/Ou,-1,
1);this.k<.02&&c.k<.02&&(Object.assign(c,{x:l,y:f}),Object.assign(this,{x:l,y:f,qx:l,qy:f}));let k=Of(t,i*3);this.qx+=(l-this.qx)*k,this.qy+=(f-this.qy)*k,c.x+=(l-c.x)*h,c.y+=(f-c.
y)*h}this.x+=(c.x-this.x)*h,this.y+=(c.y-this.y)*h,this.qk+=((n?1:0)-this.qk)*Of(t,i*3),c.k+=((n?1:0)-c.k)*h,this.k+=(c.k-this.k)*h}stop(){this.k=this.qk=this.mid.k=0}view(t){if(this.
k<.01&&this.qk<.01)return;let e=t?-1:1;return{k:this.k,x:this.x*e,y:this.y,qk:this.qk,qx:this.qx*e,qy:this.qy}}};var Wu=14,_u=330,Xy=3,Zy=7,Eu=[9,24],si=(a,t)=>a+Math.random()*(t-a),gc=class{constructor(t){this.pet=t,this.row=0,this.n=0,this.on=!1,this.last=0}move(t,e){let o=this.far||={x:t,y:e},
i=[t-o.x,e-o.y],s=Math.hypot(...i);if(s<(this.way?6:Wu))return;let r=[i[0]/s,i[1]/s];if((this.way?r[0]*this.way[0]+r[1]*this.way[1]:1)>-.4)this.far={x:t,y:e};else if(s>Wu)this.far=
{x:t,y:e},this.turn();else return;this.way=r}turn(){let t=Y();if(this.row=t-this.last<_u?this.row+1:1,this.last=t,this.row<Xy)return;let{pet:e}=this,o=e.pack.shake||{};this.n++,this.
on||(this.on=!0,e.loop(e.pick(e.has("shaken")?"shaken":"drag"),e.has("shaken")?{}:{rate:1.8}),this.n===1&&(this.loot=e.world.lucky(1/8)?"coin":"",e.world.count(e,"shaken"),e.world.
together.gape(e))),o.flicker&&e.pack.colours.length>1&&(this.colour=st(e.pack.colours.filter(i=>i.id!==this.colour)).id,e.player.dress=e.pack.dress(e.wears,this.colour),e.player.redraw=
!0),o.bits&&this.crumbs(typeof o.bits=="function"?o.bits(e.player.dress):o.bits,o.from),Eu.includes(this.n)&&this.spill(o)}step(){this.on&&Y()-this.last>_u&&(this.on=!1,this.calm(),
this.pet.loop(this.pet.pick("drag")))}calm(){this.colour&&(this.colour="",this.pet.player.dress=this.pet.pack.dress(this.pet.wears,this.pet.colour),this.pet.player.redraw=!0)}get dizzy(){
return this.n>=Zy}spot(t){let e=this.pet,{mouth:o,feet:i,body:s}=e.pack;return t==="mouth"&&o?[e.x+(o[0]-i.x)*e.cell*(e.mirrored?-1:1),e.y-(i.y-o[1])*e.cell]:[e.x+si(-.4,.4)*s.w*e.
cell,e.y-si(.2,.8)*s.h*e.cell]}crumbs(t,e){let o=this.pet.scene,i=this.pet.world.unit;if(o)for(let s=0;s<3;s++){let r=si(-1,1)*26*i;o.bit(...this.spot(e),{color:st(t),size:Math.round(
si(1,2.4))*i,to:[[r*.6,-si(4,14)*i],[r,si(8,20)*i],[r*1.2,si(50,80)*i,0]],ms:si(500,800)})}}spill({out:t,from:e}){let o=this.pet,i=o.world,[s,r]=this.spot(e),n=i.standing(o).filter(
l=>!l.hang&&s>=l.x0&&s<=l.x1&&l.y>=o.y-4).sort((l,f)=>l.y-f.y)[0];if(!n)return;let c={on:n.key,x:s,alt:i.still?0:Math.max(1,n.y-r)},h;if(this.loot==="coin")this.loot="",i.save.purse.
found++,i.store(),i.count(o,"coin"),h=i.things.coin(o,s,c);else{let l=o.pack.things.filter(f=>t?t.includes(f.id):!0);if(!i.settings.things||!l.length||!t&&this.n>Eu[0])return;h=i.things.
drop(o,st(l),c)}i.still||([h.v,h.vx]=[-260,si(-90,90)])}async after(){let t=this.pet,e=t.pack.shake||{};await t.act(t.has("woozy")?"woozy":"failed"),e.after&&await t.play(st(e.after))}},
ju=async a=>{a.scene=new Le(a),await po};var Jy=.42,Au=(a,t,e,o)=>{let i=[];for(let s=t;s<e;s++)for(let r=0;r<a.w;r++)i.push(a.px[s*a.w+(o?a.w-1-r:r)]);return{w:a.w,h:e-t,px:i}},Su=a=>{let t=new Map;for(let o of a.px)o&&t.
set(o,(t.get(o)||0)+1);let e=[...t].sort((o,i)=>i[1]-o[1]).map(o=>o[0]);return e.length>2?e.filter(o=>parseInt(o.slice(1,3),16)+parseInt(o.slice(3,5),16)>110).slice(0,5):e};async function _f(a,t,e,o){
let i=a.pet,s=a.u,r=t.thing.pic||t.pet.pack.thing(t.thing.id),n=Math.max(1,Math.round(r.h*Jy)),c=t.x,h=a.ground.y+s,l=Math.sign(c-i.x)||1,f=i.x,k=Au(r,n,r.h,t.flip),d=Au(r,0,n,t.flip);
a.world.things.lift(t);let u=a.prop(k,c,h),w=a.prop(d,c,h-u.h),p=M=>{u.at(c+M*s*.5,h),w.at(c+M*s,h-u.h)};a.set(i.idle());for(let M of[4,6])await a.carry(260,x=>{i.x=f+l*M*s*Gt(x),p(
x>.4?l*2*Gt((x-.4)/.6):0)}),i.x=f,p(0),await a.wait(140);await a.carry(620,M=>p(M<1?1.6*Math.sin(M*34)*(.4+M*.6):0)),e();let m=h-u.h,y=l*(r.w*.5+7)*s;a.burst(c,m,Su(r),10,26*s,2*s);
let b=a.carry(760,M=>{w.at(c+y*M,G(m,h,M*M)-34*s*Gt(M)),w.el.style.transform+=` rotate(${M<1?l*M*Math.PI*2:0}rad)`});await o({x:c,y:m,dir:l}),await b;let g=Su(r);for(let[M,x]of[[u,
c],[w,c+y]])for(let v=0;v<(a.still?0:10);v++){let W=M.h*(v<5?.7:.3),A=(v%5-2+Math.random()-.5)*s;a.bit(x+(v%5-2)*r.w*.2*s,h-W,{color:g[v%g.length],size:2*s,to:[[A*5,-(4+Math.random()*
9)*s],[A*8,W-s],[A*8,W-s,0]],ms:700+Math.random()*500})}u.away(0),w.away(0)}function Bu(a,t,{x:e,y:o}){let i=a.pet,s=i.pack.thing(t.id),r=a.prop(s,e,o);return i.dir=Math.sign(e-i.x)||
i.dir,a.carry(620,n=>{let c=it(n),h=i.y-i.pack.body.h*i.cell*.3;r.at(G(e,i.x,c),G(o,h,c)-30*a.u*Gt(n)),n>.6&&r.el.classList.add("pxm-back")}).then(()=>r.away(0))}async function Ru(a,{
x:t,y:e}){let o=a.world.crew.friend(a.pet,t),i=a.ground.y-e;return o.sink=0,o.lift=i,o.size=.3,o.set("happy"),await a._(o.over(620,s=>{o.size=G(.3,1,it(Math.min(1,s*1.5))),o.lift=i*
(1-s*s)+26*a.u*Gt(s)})),o.below=!1,o.set("resting"),o}var qy={k:"#5a3a1c",c:"#c98f4e",d:"#a8723a",r:"#e2483f"},t8=["....rr.rr....","...r..r..r...","....rrrrr....","kkkkkkrkkkkkk","kcccccrccccck","kcccccrccccdk","krrrrrrrrrrrk","kccccc\
rccccdk","kcccccrccccdk","kcddddrdddddk","kkkkkkkkkkkkk"],Gu={w:13,h:11,px:t8.flatMap(a=>[...a].map(t=>qy[t]||null))},e8={id:"post",thing:()=>Gu},a8=2e4,Cu=6e4,Iu=6e5,Nu=[45e3,18e4,
6e5,18e5];var Tu=({pet:a,run:t})=>a.dead||a.run!==t,Mc=class{constructor(t,e){this.world=t,this.mail=e,this.next=0,this.way=null,this.points=null,this.opens=null}get thing(){let{version:t}=this.
mail.due()||{},{t:e}=this.world;return{id:"parcel",name:t?e("version",{v:t}):e("parcelNew"),pic:Gu,mail:!0}}step(t){let e=this.world,o=e.things.mail;if(!this.mail?.due()){o&&e.things.
lift(o,!0);return}if(this.opens&&Tu(this.opens))if(o)this.opens=null;else return this.show(this.opens.pet);if(o){this.next=t+Iu,this.way=null,this.remind(o,t);return}if(this.way){if(!Tu(
this.way))return;this.way=null,this.next=t+Iu/30}this.opens||t<this.next||t-e.born<a8||t-e.touched>Cu||e.calm()||!e.settings.things||this.bring()}remind(t,e){let o=this.world;this.
points?.of!==t&&(this.points={of:t,n:0,at:e+Nu[0],by:t.pet});let{points:i}=this;if(e<i.at||this.opens||t.by||o.still||o.calm()||e-o.touched>Cu)return;let s=o.pets.filter(n=>o.free(
n)&&!n.busy&&!n.asleep&&!n.roof&&n.key===t.surface),r=s.find(n=>Math.abs(n.x-t.x)<n.half*3)||st(s.filter(n=>n!==i.by))||s[0];r&&(i.by=r,i.at=e+(Nu[++i.n]??1/0),r.present(t))}bring(){
let t=this.world,e=t.pets.filter(i=>t.free(i)&&!i.busy&&!i.asleep&&!i.roof),o=st(e.filter(i=>i.pack.hands))||st(e);return!o||t.things.mail||!this.mail?.due()?null:(this.mail.brought(),
t.still?t.things.drop(o,this.thing):(o.deliver(this.thing,$s(o.pack,e8,"parcel")),this.way={pet:o,run:o.run}),o)}open(t){let e=this.world,o=s=>Math.abs(s.x-t.x)+(s.key===t.surface?
0:1e4),i=!this.opens&&!e.still&&e.pets.filter(s=>e.free(s,!0)&&s.key===t.surface).sort((s,r)=>o(s)-o(r))[0];if(i){i.unwrap(t),this.opens={pet:i,run:i.run};return}e.things.lift(t,!0),
this.show(this.opens?.pet||t.pet)}show(t){let e=this.world,o=e.pets.includes(t)?t:e.pets[0];this.opens=null,this.mail.opened(),o&&e.onPanel(o.id,"care")}toss(t){this.world.things.lift(
t,!0),this.mail.opened()}},Du=["#ff5f6d","#ffd34d","#5fd38a","#6ea0ff","#ffffff"];var Pu=170,o8=.35,Yu=1.4,Ef=1.7,rn=2600,Hu=1500,i8=12,$u=["idle","quiet"],s8=["done","tap","tickle","failed","thanks","thinking","full","meet"],Lu=1.1,r8=34.5,nn=class{constructor(t,e,o=null){
Object.assign(this,{world:t,pack:e,friend:o,id:o?.id||e.id,x:0,y:0,dir:1,sink:0,side:0,perch:0,inFront:"",size:1,on:"",run:0,busy:"",status:"idle",asleep:!1,air:!1,gone:!1,held:!1,
fresh:!0,taps:0,meals:0,moves:[],bubble:null,scene:null,asking:null}),this.root=ee("div","pxm-pet",t.layer),this.canvas=ee("canvas","pxm-art",this.root),this.canvas.ariaHidden="tru\
e",this.hit=ee("button","pxm-hit",this.root),this.more=ee("button","pxm-more",this.root),this.more.tabIndex=-1,ee("i","",this.more),this.player=new js(e,this.canvas,()=>t.still),this.
player.begun=()=>{t.wake?.(),t.sounds.prepare(this,this.player.id)},this.player.heard=(i,s)=>{t.sounds.frames(this,i,s),this.strikes(i,s)},this.player.says=i=>r0(this.voice,i),this.
nextAt=Y()+4e3,this.dressUp(),this.pointer(),this.arrive()}get own(){return this.friend?.own||this.world.save.pets[this.id]}get name(){return this.own.name||this.pack.name}called(t){
return h0(this.world.line(t),this.pack.name,this.name)}get peckish(){return Ak(this.own,this.world.settings)}get level(){return Ga(this.own.xp)}get cell(){return this.world.unit*this.
size}get high(){return(this.roof?this.pack.body.h:this.tall)*this.cell}get crest(){return this.crestOf(this.pack.moves.fly.id)}crestOf(t){let e=this.player.dress,o=this.pack;if(this.
crested?.dress!==e||this.crested.id!==t){let i=o.feet.y;for(let s=0;s<o.total(t);s+=3){let r=o.draw(t,s,e);for(let n=0;n<i;n++){let c=0;for(let h=0;h<o.W;h++)r[n*o.W+h]&&c++;c>2&&(i=
n)}}this.crested={dress:e,id:t,rows:o.feet.y-i+1}}return this.crested.rows*this.cell}get peak(){let{W:t,feet:e,body:o}=this.pack,i=c0(this.player.pic),[s,r]=[Math.max(0,Math.round(
e.x-o.w/4)),Math.min(t-1,Math.round(e.x+o.w/4))],n=Math.round(e.y-this.high/this.cell);if(!i)return 0;for(let c=Math.max(0,n-12);c<n;c++){let h=0;for(let l=s;l<=r;l++)i[c*t+l]&&h++;
if(h>5)return(n-c)*this.cell}return 0}front(t,e){let o=this.pack,i=o.draw(t,e,this.player.dress),s=0;for(;s<o.feet.x&&!i.some((r,n)=>r&&n%o.W===s);)s++;return(o.feet.x-s)*this.cell}get reach(){
return(this.pack.body.reach??this.pack.body.w*.625)*this.cell}get lays(){return this.pack.body.lays?this.pack.body.lays*this.cell:this.reach}get half(){return this.pack.body.w/2*this.
cell}get ground(){return this.world.surface(this.on)||this.fallback()}get key(){return this.ground.key}get roof(){return!this.air&&!!this.ground.hang}fallback(){let t=this.world.reach(
this).filter(o=>!o.hang),e=t.filter(o=>this.world.roomy(this,o));for(let o of[e,t]){let i=o.find(s=>s.place===this.own.place)||o.find(s=>!s.high);if(i)return i}return this.world.surface(
"floor")}shelf(){let t=this.ground;return t.hang||t.high?this.world.reach(this).find(e=>!e.hang&&!e.high)||this.world.surface("floor"):t}range(t=this.ground){let[e,o]=t.pad||[0,0],
i=t.x0+this.half+e,s=t.x1-this.half-o;return i<s?[i,s]:[(t.x0+t.x1)/2,(t.x0+t.x1)/2]}homeX(t=this.ground){let[e,o]=this.range(t),i=this.world.pets.indexOf(this),s=this.world.pets.slice(
0,Math.max(0,i)),r=s.length?s.reduce((h,l)=>h+l.half*2+14*this.world.unit,this.half-s[0].half):0,n=this.world.settings.side,c=this.own.at;return c!==null&&t.place===this.own.place?
e+(o-e)*c:n==="middle"?S((e+o)/2+r,e,o):(n==="auto"?this.world.homeSide(t.place):n)==="left"?Math.min(o,e+18+r):Math.max(e,o-18-r)}free(t,e=this.ground){let o=this.world;return o.covers(
this,t,e)||o.crowded(this,t,e)?o.clear(this,e,t)??(e.key===this.key?this.room(t):t):t}get bound(){return this.way?.key===(this.heading||this.on)?this.way.x:this.x}room(t=this.x){let[
e,o]=this.range(),i=this.world.pets.filter(c=>c!==this&&!c.gone&&(c.heading||c.on)===this.key),s=c=>i.reduce((h,l)=>Math.min(h,Math.abs(l.bound-c)/(l.half+this.half)),Lu),r=S(t,e,o),
n=s(r);for(let c=8;n<Lu&&c<o-e;c+=8)for(let h of[t-c,t+c])h>=e&&h<=o&&s(h)>n+.02&&(r=h,n=s(h));return r}async settle(){if(this.status!=="idle"||this.roof||this.air||this.world.spots.
under(this))return;let t=this.room(d0[this.world.settings.wander]>.2?this.x:this.homeX());Math.abs(t-this.x)>8&&await this.walk(t)}arrive(){let t=this.fallback();this.on=t.key,this.
heading="",this.x=this.free(this.homeX(t),t),this.y=t.y;let e=this.world,o=this.aside&&!this.ledge(this.nearer)&&(e.settings.pets.length===1||e.last-e.born>5e3)&&Math.random()<.5;this.
go(async()=>{if(o){let{x:i}=this,s=this.nearer;this.x=this.past(s),await this.peep(s),await this.stride(i,Math.abs(i-this.x)>260&&this.pack.moves.run||this.pack.moves.walk),this.side=
0}else this.world.still||(this.y=t.y-120,this.air=!0,await this.fall(0,0,t.key));await this.act("hello")},"hello")}stay(){let t=this.ground,[e,o]=this.range(t);this.stray=0,this.own.
place=t.place,this.perched=Y()+(t.high||t.hang?6e5:0),this.own.at=o>e?S((this.x-e)/(o-e),0,1):0,this.world.store()}get invited(){return this.asked||!!this.cast?.asked}get answers(){
return this.invited||!!this.held||["tap","drop"].includes(this.busy)||this.pack.foods.some(t=>t.eat===this.player.id)}async go(t,e="act"){if(this.parting&&e!=="leave")return this.remove();
this.heading="";let o=++this.run,i=this.asleep;if(this.moves=[],this.way=this.errand=null,this.letGo(),this.world.spots.dropped(this,e==="held"||e==="thrown"),this.scene?.close(!0),
this.scene=null,this.busy=e,this.asked=this.world.sounds.clicked,this.clumsy=void 0,this.cast=null,this.part=null,this.item=null,this.looks=null,this.hushed=!1,this.played&&this.costume(),
this.asleep=!1,this.leaving=!1,this.root.classList.remove("pxm-asleep"),!(e!=="held"&&(await this.recover(),o!==this.run||(i&&!["tap","sleep","thrown","over"].includes(e)&&await this.
act("waking",{rate:1.5}),await this.world.spots.parts(this,e),o!==this.run)))){try{await t()}catch(s){console.error("pixel mascots:",s)}o!==this.run||this.world.gone||(this.scene?.
close(),this.scene=null,await this.recover(),this.busy="",this.cast=this.part=null,this.asked=!1,this.nextAt=Y()+L2(this.world.settings.wander,this.world.pets.length)*1e3,this.status!==
"idle"&&e!=="work"?this.go(()=>this.work(),"work"):this.rest())}}wobble(t){let e=2+22*t;this.root.animate?.([0,-e,0,-e*.4,0].map((o,i)=>({translate:`0 ${o}px`,rotate:`${[0,1.6,-1.6,
.8,0][i]}deg`})),{duration:420,easing:"ease-out"})}letGo(){let t=this.holding,e=this.world;this.holding=null;for(let s of this.served||[])this.giveBack(s);if(this.served=null,!t||e.
gone||this.dead)return;if(t.meal){(!t.eats||this.player.f<this.player.length/4)&&this.giveBack(t.meal);return}if(t.carried?this.side||this.sink:t.using&&this.player.f>this.player.length*
.7)return;let o=e.surface(t.on||this.key);if(!o)return;this.player.on=!0;let i=e.things.drop(this,t.thing,{on:o.key,x:t.x??this.x+this.dir*this.lays,alt:t.x===void 0&&!e.still?this.
pack.body.h*this.cell*.38:0});i.known=t.known}async recover(){this.size=this.flat=1,this.lane=this.row=0,this.player.bare=null,this.under=!1,this.air&&!this.world.water?.holds(this)&&
await this.fall(),this.gone&&(this.gone=!1,this.sink=1),this.side?await this.enter(this.side):this.sink&&(this.loop(this.idle()),await this.rise())}_(t){let e=this.run;return Promise.
resolve(t).then(o=>e===this.run&&!this.world.gone?o:po)}wait(t){return this._(new Promise(e=>Q(e,t)))}over(t,e){return this._(new Promise(o=>{this.moves.push({t0:Y(),ms:this.world.
still?1:t,fn:e,ok:o}),this.world.wake?.()}))}every(t){return this._(new Promise(e=>{this.moves.push({tick:t,ok:e}),this.world.wake?.()}))}each(t){return this._(new Promise(e=>{this.
moves.push({frames:t,ok:e}),this.world.wake?.()}))}has(t){return!!(this.roof?this.pack.hang?.states[t]:this.pack.states[t])}pick(t){return t==="quiet"&&!this.quietly()?(this.roof&&
this.pack.hang?.states.idle||this.pack.states.idle)[0]:st(this.roof&&this.pack.hang?.states[t]||this.pack.states[t]||this.pack.states.idle)}idle(){return this.pick(this.world.calm()||
this.world.together?.hush?.open?"quiet":"idle")}quietly(){return!!this.world.calm()&&!(this.scene||this.cast||this.part)}rest(){if(this.world.gone)return;let t=this.world.spots.under(
this);t?t.rest(this):this.loop(this.idle())}loop(t,e={}){let o=e.item&&e.item===this.item;this.player.play(t,{dir:this.dir,...o&&{had:o,steady:!0},...this.empty(t===this.pack.moves.
carry?.id,e),cycles:0})}empty(t,e={}){return t&&!e.item&&this.pack.hands?{...e,item:Qa(this.pack,"nothing")}:e}async play(t,e={}){this.settles(t,e)&&await this.nests(e)||(this.pack.
chains?.[this.player.id]?.includes(t)||await this.away(),this.seen(t),await this._(this.player.play(t,{dir:this.dir,...e})))}settles(t,e){let{spot:o}=this.pack;return!!o&&(t===o.build||
!!o.leads?.includes(t)&&!e.skip&&!e.item&&!["secret","group"].includes(this.busy))}async nests(t){let e=this.world.spots.of(this);if(e.on&&(e.def.tools&&e.sitter?e.sitter===this:e.
reached(this)))await e.enter(this);else if(!await e.build(this))return t.cycles??=4,!1;return t.cycles&&await this.wait(4e3),!0}away(){return this.player.finish()?this._(new Promise(
t=>{this.player.done=t})):this._()}reaction(t,e,o){let i=this.pack.reacts?.filter(s=>s.on===t&&(!s.of||s.of===e?.id||s.of===`${e?.id}:${o}`)&&Math.random()<s.often&&(!s.if||this.pack.
ok(s.if,this,e)));return i?.length?st(i):null}async respond(t,e){let o=this.scene=new Le(this);await o._(t.play(o,e)),o.close(),this.scene===o&&(this.scene=null),await this.recover()}act(t,e){
let o=this.pack.reacts&&!this.scene&&!this.cast&&!this.roof&&this.reaction(t);if(o)return this._(this.respond(o));let i=t==="waking"&&this.pack.wakes?.[this.player.id];if(i)return this.
play(i,{skip:!0,...e});let s=this.pick(t);return e=this.empty(["take","give"].includes(t),e),this.cast&&s8.includes(t)&&(e={rate:S(this.pack.total(s)/this.pack.fps(s)/3.2,1,1.8),...e}),
!this.scene&&!this.cast&&this.inwards(s),this.play(s,e)}get spread(){let t=this.pack,e=t.feet.x*this.cell,o=(t.W-t.feet.x)*this.cell;return t.faces<0?[e,o]:[o,e]}inwards(t){let e=this.
pack,{x0:o,x1:i}=this.view,s=r=>r>0?i-this.x:this.x-o;e.turn!=="flip"||this.air||this.side||this.leaving||this.gone||this.item||t===e.states.takeoff?.[0]||s(this.dir)<this.spread[0]&&
s(-this.dir)>s(this.dir)&&(this.dir=-this.dir)}proscenium(t,e,o,i){let[s,r]=this.range(),n=Math.max(s,e),c=Math.min(r,o),h=this.world.pets.filter(d=>d!==this&&!d.gone&&(d.heading||
d.on)===this.key),l=d=>h.reduce((u,w)=>Math.min(u,Math.abs(w.bound-d)-w.half),i);if(n>=c)return t;let f=S(t,n,c),k=l(f);for(let d=8;k<i&&d<c-n;d+=8)for(let u of[t-d,t+d])u>=n&&u<=c&&
l(u)>k+1&&(f=u,k=l(u));return f}async stage(t=this.x,e){if(this.roof||this.air)return;let[o,i]=this.spread,[s,r]=this.pack.turn==="flip"?[o,o]:this.pack.faces<0?[o,i]:[i,o],{x0:n,x1:c}=this.
view,h=n+s<c-r?S(t,n+s,c-r):(n+c)/2,l=this.pack.stages?.[e]?this.proscenium(h,n+s,c-r,Math.max(s,r)):h===t?h:this.free(h);Math.abs(l-this.x)>5&&await this.walk(l),this.inwards()}seen(t){
this.world.watched[this.pack.id]?.has(t)&&this.world.count(this,"anim:"+t)}async walk(t,e){let o=this.ground,[i,s]=this.range(o);t=S(t,i,s);let r=Math.abs(t-this.x);if(r<5)return;if(await this.
world.spots.out(this,Math.sign(t-this.x)),this.world.still){this.x=t;return}this.way={key:o.key,x:t};let n=this.pack,c=this.roof?n.hang.walk:n.moves[e]||r>260&&!e&&n.moves.run||n.moves.
walk;await this.away(),await this.stride(t,this.cast&&!this.roof&&e!=="calm"?this.hurry(r,c):c)}hurry(t,e){let{walk:o,run:i,carry:s}=this.pack.moves,r=h=>t/(h.speed*this.cell*this.
pack.fps(h.id)*(h.rate||1));if(![o,i,s].includes(e))return e;e===o&&i&&r(e)>Ef&&(e=i);let n=S(r(e)/Ef,1,7),c=Math.min(n,3);return n>1?{...e,rate:(e.rate||1)*c,speed:e.speed*n/c}:e}slide(t,e){
if(this.way?.key===t&&(this.way.x=e(this.way.x,this.half)),this.held||this.air||this.on!==t)return;let o=this.x;this.x=e(o,this.half),this.scene?.busy?(this.moved=(this.moved||0)+Math.
abs(this.x-o),this.moved>24&&this.go(()=>this.back())):this.moved=0}speedUp(t,e,o){let i=S(this.half*.9,12,60),s=(r,n)=>n+(1-n)*it(S(r/i,0,1));return Math.min(s(t,.45),o?1:s(e,.5))}async stride(t,e){
if(Math.abs(t-this.x)<1)return;this.dir=t>this.x?1:-1;let o=this.way={key:this.on,x:t},i=()=>this.side||this.leaving||this.air?o.x:S(o.x,...this.range()),s=this.world.together.ice,
r=this.x,n=e.speed*this.cell*this.pack.fps(e.id)*(e.rate||1)<45*this.world.unit,c=e.ice||this.side||this.leaving,h=e.rate||1;for(let k=!0;k;)this.loop(e.id,{rate:h*(e.ice||n?1:this.
speedUp(Math.abs(this.x-r),1/0)),item:this.item}),k=!1,await this.each(d=>{let u=i()-this.x,w=Math.min(Math.abs(u),e.speed*this.cell*Math.min(d,4));return this.x+=Math.sign(u)*w,e.
ice?s.lay(this):k=s.under(this),e.ice||this.player.pace(h*this.speedUp(Math.abs(this.x-r),u?Math.abs(u)-w:0,c||e.through)),k||Math.abs(i()-this.x)<1}),k&&await s.slip(this);this.way===
o&&(this.way=null);let l=this.run,f=this.x;Q(()=>{l===this.run&&this.player.id===e.id&&!this.item&&!this.air&&!this.side&&!this.gone&&!this.leaving&&Math.abs(this.x-f)<1&&this.rest()},
150)}get aside(){return!this.world.still&&!this.roof&&!this.air&&!!this.world.surface(this.on)&&this.world.mode()==="off"}get nearer(){return this.world.nearer(this.ground,this.x)}past(t){
let e=this.ground;return t>0?e.x1+this.half+10*this.cell:e.x0-this.half-10*this.cell}ledge(t){return this.world.ledge(this.ground,t)}loopLeap(){this.loop(this.item?this.pack.moves.
carry.id:this.pack.states.leap?this.pick("leap"):this.pick("air"),{item:this.item})}async exit(){let t=this.nearer,e=this.pack.moves;if(await this.away(),this.ledge(t)){await this.
leapOut(t);return}this.side=t,await this.stride(this.past(t),this.item&&e.carry||this.parting&&e.leave||Math.abs(this.past(t)-this.x)>260&&e.run||e.walk),this.gone=!0,this.sink=1,this.
side=0,this.x=S(this.x,...this.range())}async leapOut(t){let e=this.ground,o=this.pack,i=t>0?e.x1:e.x0;this.leaving=!0;let s=this.flies&&!this.item,r=i-t*(this.half*.5+(s?this.runup:
0));if((r-this.x)*t>0&&await this.stride(r,o.moves.run&&Math.abs(i-this.x)>200?o.moves.run:o.moves.walk),this.dir=t,s)await this.flap(this.outside(t),Math.max(Math.min(this.sky,e.y),
e.y-180));else{let n=-560;this.loopLeap(),!this.item&&this.pack.states.leap&&await this.wait(420),this.leaving=!1,this.air=!0,this.on="",await this.every(c=>(n+=rn*c,this.y+=n*c,this.
x+=t*210*c,this.y>this.world.bottom(this.x)+this.high*1.3))}this.gone=!0,this.sink=1,this.land(e,this.x)}async leapIn(t){let e=this.ground,[o,i]=this.range(e),s=t>0?i-6:o+6,r=this.
world.view(s,e.y),n=S(s+t*(this.half+70),r.x0+this.half,Math.max(r.x0,r.x1-this.half*2)+this.half),c=this.world.bottom(n)+this.high*1.2,h=this.item;if(this.sink=0,this.gone=!1,this.
player.forget(),this.air=!0,this.on="",this.dir=-t,this.flies&&!h)this.y=Math.max(Math.min(r.y0+this.crest,e.y),e.y-180),this.x=this.outside(t,r),await this.flap(s,e.y);else{this.x=
n,this.y=c,this.loop(h?this.pack.moves.carry.id:this.pick("air"),{item:h});let l=34*this.world.unit;await this.over(S(300+Math.sqrt(c-e.y)*24,460,1e3),f=>{let k=1-f;this.x=G(n,s,f),
this.y=e.y-l*Gt(Math.min(1,k*1.6))+(c-e.y)*Math.max(0,k*1.25-.25)**2})}this.land(e,s),h||await this.touch()}get view(){return this.world.view(this.x,this.y)}get sky(){return this.view.
y0+this.crest}outside(t,{x0:e,x1:o}=this.view){return t>0?o+this.half*2:e-this.half*2}get flies(){return!!this.pack.moves.fly&&!this.world.still&&this.world.layer.clientHeight>this.
crest*1.15}get runup(){let t=this.pack.lifts;return t?.run===void 0?0:(t.at-t.run)*this.pack.moves.run.speed*this.cell}async flap(t,e,o=!1){let i=typeof t=="object"?t:{x:t},s=this.
pack.moves.fly,r=this.pack.lifts,n=this.air?null:this.ground;Math.abs(i.x-this.x)>4&&(this.dir=i.x>this.x?1:-1);let c=n&&(this.dir>0?n.x1-this.x:this.x-n.x0);await this.away(),this.
leaving=!1,this.air=!0,this.on="";let h=this.cast?S(Math.hypot(i.x-this.x,e-this.y)/(s.speed*this.cell*this.pack.fps(s.id)*(s.rate||1)*1.6)/Ef,1,2.6):1,l=!1,f=0;r&&n&&this.has("tak\
eoff")&&c>=this.runup?(this.act("takeoff",{rate:Yu}).then(()=>l&&this.loop(s.id,{rate:h*(s.rate||1)})),await this.each(y=>{let b=this.player.f;return r.run!==void 0&&b>r.run&&(this.
x+=this.dir*this.pack.moves.run.speed*this.cell*Math.min(y,4)),b>=r.at}),l=!0,f=this.runup?this.pack.moves.run.speed*this.cell*this.pack.fps("takeoff")*Yu:0):this.loop(s.id,{rate:h*
(s.rate||1)});let k=this.x,d=this.y,u=Math.hypot(i.x-k,e-d),w=Math.min(60*this.world.unit,u*.25),p=S(u/(s.speed*this.cell*this.pack.fps(s.id)*(s.rate||1)*1.6*h),l?1.3/h:.5,5),m=Math.
min(2.5,f*p/Math.max(1,Math.abs(i.x-k)));await this.over(1e3*p,y=>{let b=it(y);this.x=G(k,i.x,y*y*(o?2-y:3-2*y)+m*y*(1-y)**2);let g=G(d,e,b);this.y=Math.max(Math.min(this.sky,g),g-
w*Gt(b)+3*this.cell*Math.sin(y*u*.03)*Gt(y))}),l=!1}async enter(t=0){let[e,o]=this.range(),i=S(this.x,e,o),s=this.pack.moves;if(!t&&this.ledge(this.nearer)){t=this.nearer,await this.
leapIn(t);let n=110+this.half;await this.stride(t>0?Math.max(i,o-n):Math.min(i,e+n),this.item?s.carry:s.walk),this.item||this.loop(this.idle());return}t||(t=this.nearer,this.x=this.
past(t),!this.item&&!this.scene&&!this.asked&&this.status==="idle"&&Math.random()<o8&&await this.peep(t)),this.side=t,this.sink=0,this.gone=!1;let r=150;await this.stride(t>0?Math.
max(i,o-r):Math.min(i,e+r),this.item?s.carry:s.walk),this.side=0,this.item||this.loop(this.idle())}async peep(t){let e=this.ground,o=this.pack.moves;this.side=t,this.sink=0,this.gone=
!1,await this.stride((t>0?e.x1:e.x0)+t*(this.pack.peeks??.1)*this.pack.body.w*this.cell,o.sneak&&!o.sneak.holds?o.sneak:o.walk),this.dir=-t,await this.play(this.pick("peek"))}corner(){
let t=e=>this.world.exits(e,-1)||this.world.exits(e,1);return this.aside?[this.ground,...this.world.reach(this).filter(e=>!e.hang&&!e.high)].find(t):null}lurk(t){this.go(async()=>{
t.key!==this.on&&await this.jump(t,S(this.x,t.x0,t.x1));let e=h=>this.world.exits(this.ground,h),o=e(this.nearer)?this.nearer:-this.nearer,i=this.x;if(!e(o))return;let s=this.pack.
moves;this.side=o,await this.stride(this.past(o),Math.abs(this.past(o)-this.x)>260&&s.run||s.walk),await this.wait(500+Math.random()*900),await this.peep(o),Math.random()<.35&&(await this.
stride(this.past(o),s.walk),await this.wait(400+Math.random()*600),await this.peep(o));let r=this.half+60+Math.random()*160,[n,c]=this.range(t);await this.stride(o>0?Math.max(n,Math.
min(i,c-r)):Math.min(c,Math.max(i,n+r)),s.walk),this.side=0})}duck(t){if(!t&&this.aside&&!this.sink)return this.exit();let e=this.sink;return this.air=!1,this.over(340*(1-e),o=>{this.
sink=G(e,1,o)}).then(o=>(this.gone=!0,o))}rise(t){if(!t&&this.aside&&this.sink===1)return this.enter();let e=this.sink;return this.gone=!1,this.over(340*e,o=>{this.sink=G(e,0,o)})}strikes(t,e){
let o=this.pack.quakes?.[this.player.id];o===void 0||o<t||o>e||this.roof||this.air||this.sink||this.side||this.held||this.world.quake(this,this.pack.heavy||.5,!0)}async fall(t=0,e=0,o=null,i=1/0){
let s=this.world,r=this.on;if(o===!1?o="":o||=this.air?this.hopped:this.on&&!this.ground.hang?this.on:"",this.hopped=o,this.jumps="",this.air=!0,this.side=0,this.on="",s.still){this.
land(this.fallback(),this.x);return}this.loop(this.pick("air"));let n=!1,c=!1,h=0,l=null,f=!1,k=null,d=Math.sqrt(3*rn*this.high),u=y=>y.pack.heavy||0,w=y=>y.pack.body.w*y.pack.body.
h,p=y=>u(y)>u(this)||u(y)===u(this)&&w(y)>w(this)*1.4,m=this.busy!=="thrown"&&!this.scene&&!this.cast;if(await this.every(y=>{let b=this.y,g=s.bottom(this.x),{x0:M,x1:x}=this.view;
e+=rn*y,this.y+=e*y,this.x+=t*y;let v=m&&!l&&!f&&e>d*.45&&this.below(b);if(v){let O=this.x<v.x?-1:1;if(p(v))return f=!0,this.y=v.y-v.high,e=-Math.max(d*.35,e*.45),t=O*(v.half+this.
half)*1.6,s.sounds.effect("boing",{x:this.x,loud:.7}),v.busy||v.go(()=>v.act(v.has("unmoved")?"unmoved":"land")),!1;l={pet:v,off:!1},v.flat=.99,v.go(()=>v.flatten(l),"thrown")}(this.
x<M+this.half||this.x>x-this.half)&&(Math.abs(t)>900&&this.meet("wall"),this.x=S(this.x,M+this.half,Math.max(M+this.half,x-this.half)),t*=-.45);let W=o&&s.surface(o);if(W){let[O,R]=this.
range(W);(this.x<O||this.x>R)&&(this.x=S(this.x,O,R),t*=-.45)}if(this.y<-this.pack.body.h*this.cell*1.5&&e<-200&&this.meet("space"),k=s.standing(this).filter(O=>!O.hang&&(!W||O.key===
o)&&this.x>=O.x0-4&&this.x<=O.x1+4&&b<=O.y+3&&this.y>=O.y).sort((O,R)=>O.y-R.y)[0]||null,!k&&this.y<g)return c=e>i&&!this.met&&this.y>this.high*1.3&&this.above()>this.high*.8;if(this.
y=k?k.y:g,l&&!l.off){let O=(l.pet.half+this.half)*1.15,[R,j]=this.range(k||s.surface("floor",this.x)),F=this.x<l.pet.x?-1:1,N=this.x+F*O<R||this.x+F*O>j?-F:F;return l.off=!0,n=!0,s.
sounds.effect("thump",{x:this.x,loud:.9}),u(this)&&s.quake(this,u(this)*Math.min(1,(e/d)**2),!1,k?.key||"floor"),e=-d*.6,t=N*O*rn/(-2*e),!1}if(k&&Math.abs(t)>Math.max(90,e*.2)&&s.together.
ice.at(k,this.x))return h=t*(.45+.55*Math.abs(t)/Math.hypot(t,e)),!0;let A=u(this)*Math.min(1,(e/d)**2);return A>.04&&!n&&s.quake(this,A,!1,k?.key||"floor"),e<d||n?!0:(n=!0,s.sounds.
effect("thump",{x:this.x,loud:.6}),e*=-.22,t*=.4,!1)}),c){await this.remember(t,e);return}if(k)this.land(k,this.x);else{let y=s.surface("floor",this.x);if(this.x<y.x0-this.half||this.
x>y.x1+this.half)return this.climb(y);this.land(y,this.x)}r&&r!==this.on&&(this.stray=Y()+5e3+Math.random()*9e3),h?await this.glide(h):await this.touch(),f&&await this.act(this.has(
"woozy")?"woozy":"failed"),!k&&!s.standing(this).includes(this.ground)&&await this.jump(this.fallback())}async climb(t){let e=this.x>t.x1?1:-1,o=700;await this.every(i=>(o+=rn*i,this.
y+=o*i,this.y>this.world.bottom(this.x)+this.high*1.3)),this.gone=!0,this.sink=1,this.land(t,S(e>0?t.x1:t.x0,...this.range(t))),await this.wait(400),await this.enter()}below(t){return this.
world.pets.find(e=>e!==this&&!(e.held||e.air||e.silent||e.roof||e.gone||e.sink||e.side||e.dead)&&t<=e.y-e.high*.75&&this.y>=e.y-e.high*.85&&Math.abs(e.x-this.x)<(e.half+this.half)*
.55)}async flatten(t){this.loop(this.pick("scared")),await this.over(80,o=>this.flat=1-.68*o);let e=Y();await this.every(()=>t.off||Y()-e>1500),await this.wait(450),this.world.sounds.
effect("boing",{x:this.x,loud:.6,pitch:1.2}),await this.over(520,o=>this.flat=1-.68*Math.cos(o*11)*(1-o)**2),this.flat=1,this.world.count(this,"squashed"),await this.act(this.has("\
woozy")?"woozy":"failed"),await this.back()}async glide(t){let e=this.world,o=this.ground,i=e.unit,s=this.pack.glide,r=new Set([this]),n=d=>d.pack.heavy||0,c=Y(),h=0,l=0,f=!1;this.
dir=Math.sign(t);let k=s&&this.player.play(this.pick("slip"),{dir:this.dir,at:s[0],stay:s});if(s||this.loop(this.pick("air")),e.together.ice.at(o,this.x)&&e.together.ice.spray(this,
12,this.dir),await this.every(d=>{let u=e.together.ice.at(o,this.x),w=(u?95:520)*i*d,p=e.surface(o.key)||o;u&&Y()>h&&(e.sounds.effect("ice",{x:this.x,loud:S(Math.abs(t)/900,.25,.8),
pitch:.8+Math.abs(t)/2500}),h=Y()+420),u&&Y()>l&&(e.together.ice.spray(this,2,-this.dir),l=Y()+70),this.x+=t*d,t=Math.abs(t)<=w?0:t-Math.sign(t)*w;for(let g of e.pets){if(r.has(g)||
g.key!==o.key||g.held||g.air||g.roof||g.gone||g.sink||g.side||g.silent)continue;let M=(g.x-this.x)*Math.sign(t);if(M<0||M>(g.half+this.half)*.8||Math.abs(t)<60)continue;r.add(g);let x=n(
g)>n(this)?.4:.8,v=t*x;t*=1-x*.75,e.sounds.effect("thump",{x:g.x,loud:.6}),g.go(async()=>{await g.glide(v),await g.back()},"thrown")}for(let g of e.littles)!g.lift&&!g.leaving&&g.surface===
o.key&&Math.abs(g.x-this.x)<this.half&&g.hop(18);let[m,y]=[p.x0,p.x1],b=Math.sign(t);if(this.leaving=!!b&&this.ledge(b),b&&(b<0?this.x<m-6:this.x>y+6)&&this.ledge(b))return f=!0;if(!this.
ledge(b)||!b){let[g,M]=this.range(p);(this.x<g&&t<0||this.x>M&&t>0)&&(t*=-.45),this.x=S(this.x,g,M)}return!t||Y()-c>6e3}),this.leaving=!1,this.world.count(this,"slipped"),f){this.stray=
Y()+5e3+Math.random()*9e3,await this.fall(t,0,!1);return}if(this.x=S(this.x,...this.range()),!k)return this.touch();await this.wait(250),this.player.go(),await this._(k)}above(){let t=this.
world.standing(this).filter(e=>!e.hang&&this.x>=e.x0&&this.x<=e.x1&&e.y>=this.y);return Math.min(this.world.bottom(this.x),...t.map(e=>e.y))-this.y}async remember(t,e){let o=this.world,
i=this.pack.moves.fly,{lines:s}=this.pack.recalls,r=Y();Math.abs(t)>60&&(this.dir=Math.sign(t)),this.loop(i.id,{rate:1.8}),await this.every(f=>{e+=(-110*o.unit-e)*Math.min(1,f*9),t*=
Math.exp(-f*3);let{x0:k,x1:d}=this.view;return this.y=Math.max(this.y+e*f,Math.min(this.y,this.sky)),this.x=S(this.x+t*f,k+this.half,d-this.half),Y()-r>650}),s&&this.say(st(s),null,
2200),this.loop(i.id);let n=o.standing(this).filter(f=>!f.hang),c=o.settings.wander==="none",h=n.filter(f=>this.x>=f.x0&&this.x<=f.x1&&f.y>=this.y).sort((f,k)=>f.y-k.y)[0],l=c&&h||
st(n)||this.fallback();await this.wing(l,this.free(this.x+this.dir*(c?40:90+Math.random()*260),l))}async wing(t,e){let o=this.way={key:t.key,x:S(e,...this.range(t))};this.heading=t.
key,await this.flap(o,t.y),this.land(this.world.surface(t.key)||t,o.x),this.way=null,await this.touch(this.pack.states.touchdown?"touchdown":"land")}async pane(){let t=this.world,e=this.
pack.pane,o=this.ground,{x0:i,x1:s}=this.view,r=u=>u>0?s-this.x:this.x-i,n=[-1,1].filter(u=>r(u)>this.half*5),c=n.length?st(n):r(1)>r(-1)?1:-1,h=()=>c>0?this.view.x1:this.view.x0,l=(u,w)=>h()-
c*this.front(u,w),f=Math.min(this.sky,o.y);await this.flap(l(this.pack.moves.fly.id,0),S(o.y-(60+Math.random()*60)*t.unit,f,o.y),!0),this.dir=c;let k=0,d=null;if(this.play(e.hit,{stay:[
e.round,this.pack.total(e.hit)-1]}),await this.each(u=>{if(this.player.id!==e.hit)return!0;let w=Math.floor(this.player.f),p=this.y;return this.x=l(e.hit,w),w<e.slide?!1:(this.y+=k=
Math.min(2*this.cell,k+.1*this.cell*u),d=t.standing(this).filter(m=>!m.hang&&this.x>=m.x0-4&&this.x<=m.x1+4&&p<=m.y+3&&this.y>=m.y).sort((m,y)=>m.y-y.y)[0],!!d||this.y>t.bottom(this.
x)-4*this.cell)}),!d)await this.fall(0,60,!1);else{let u=Math.max(...e.after.flatMap(b=>Array.from({length:this.pack.total(b)},(g,M)=>this.front(b,M)))),[w,p]=e.hop,m=null;this.y=d.
y;let y=this.play(e.off);await this.each(()=>{if(this.player.id!==e.off)return!0;let b=Math.floor(this.player.f);if(d=t.surface(d.key)||d,this.y=d.y,b<w){let M=l(e.off,b);return this.
x=c>0?Math.min(this.x,M):Math.max(this.x,M),!1}m??=this.x;let g=S(h()-c*(u+3*this.cell),...this.range(d));return this.x=m+(g-m)*S((b-w)/(p-w),0,1),b>=p}),this.land(d,this.x),await y}
for(let u of e.after.slice(0,-1))await this.play(u);e.lines&&this.say(st(e.lines),null,3200),this.dir=c,await this.play(e.after.at(-1))}async mishap(){let t=this.scene=new Le(this);
await t._(this.pack.mishap.play(t))}async drop(){if(this.world.still){let t=this.fallback();this.land(t,this.free(this.homeX(t),t));return}await this.fall(),this.world.standing(this).
some(t=>t.key===this.key)||await this.jump(this.fallback())}touch(t="land"){return this._(Promise.race([this.act(t,{rate:1.5}),this.wait(1200)]))}land(t,e=this.x){let[o,i]=this.range(
t);this.on!==t.key&&(this.since=Y()),this.on=t.key,this.hopped="",this.stray=0,this.perch=0,this.heading="",this.jumps="",this.air=!1,this.side=0,this.x=S(e,o,i),this.y=t.y}async near(t,e){
let o=this.world,i=new Set,s=(r,n)=>Math.abs(r-n)>Math.max(160,this.half*2.6);for(;;){let r=this.ground;if(t=o.surface(t.key),!t)return null;if(t.key===r.key)return await this.walk(
e),null;if(!s(S(e,...this.range(t)),this.x))return e;if(this.roof){await this.down();continue}let n=S(e,...this.range(r)),c=S(n,...this.range(t));if(i.add(r.key),s(n,c)){let h=o.surfaces().
filter(u=>u.place==="floor"&&!i.has(u.key)&&u.key!==t.key),l=(u,w)=>Math.max(u.x0-w,w-u.x1,0),[f,k]=[Math.min(n,c),Math.max(n,c)],d=r.place==="floor"?h.filter(u=>u.x1>f&&u.x0<k).sort(
(u,w)=>l(u,n)-l(w,n))[0]:h.sort((u,w)=>l(u,this.x)-l(w,this.x))[0];if(d){await this.jump(d,S(n,d.x0,d.x1));continue}}if(await this.walk(n),this.key===r.key)return c}}onward(){let t=this.
way?.x??this.x,e=this.errand;return()=>{let o=e&&this.world.surface(e.key);return o?this.jump(o,e.x):this.walk(t)}}async jump(t,e,{anim:o,high:i,seat:s,on:r}={}){if(!t)return;let n=e;
if(!o&&s===void 0&&i===void 0&&!this.flies&&!this.world.still&&this.on&&t.key!==this.key){let y=!this.errand;if(y&&(this.errand={key:t.key,x:n??this.x}),e=await this.near(t,e??this.
x),y&&(this.errand=null),t=this.world.surface(t.key),e===null||!t)return}let[c,h]=this.range(t),l=this.x,f=this.roof?this.y+this.pack.body.h*this.cell:this.y,k=!!t.hang;e=S(e??this.
x,c,h);let d=()=>{s&&(this.perch=s,this.y-=s,r||this.world.spots.sits(this))};if(this.world.still){this.land(t,e),d();return}let u=this.way={key:t.key,x:e};if(this.heading=t.key,await this.
away(),Math.abs(e-l)>4&&(this.dir=e>l?1:-1),this.flies&&!o&&!k&&s===void 0&&(Math.abs(e-l)>220||f-t.y>90)){await this.wing(t,e);return}this.air=!0,this.on="";let w=o||(k?this.pack.
hang.up:this.pick("air"));this.jumps=o?"":w,this.loop(w),o||this.world.sounds.cue(this,"hop");let p=k?t.y+this.pack.body.h*this.cell:t.y-(s||0),m=k?10:i??Math.max(46,(f-p)*.25+46);
await this.over(1e3*S(Math.hypot(e-l,p-f)/700,.42,1),y=>{this.x=G(l,u.x,y),this.y=G(f,p,y)-m*Gt(y)}),this.land(this.world.surface(t.key)||t,u.x),this.way=null,d(),k?await this.act(
"tap"):!o&&s===void 0&&(this.pack.heavy&&this.world.quake(this,this.pack.heavy*.5),await this.touch()),n!==void 0&&Math.abs(S(n,c,h)-e)>4&&await this.walk(n)}async down(){this.roof&&
await this.fall()}react(t){let e=this.status;if(t===e||(this.status=t,t==="tool"&&(this.tooled=!0),this.turned=Y()+Math.random()*450,e==="idle"&&(this.alert=this===this.world.pets[0]),
this.held||(this.busy==="moment"||this.busy==="secret")&&t!=="waiting")||this.busy==="over"&&t!=="waiting")return;if(t==="idle"){this.busy==="work"&&this.go(async()=>{e==="subagent\
s"&&await this.act("thanks")});return}if(this.busy==="work"&&t!=="waiting"&&e!=="waiting"||this.busy==="act"&&e!=="idle"&&t!=="waiting")return;let o=this.busy==="mind";this.go(async()=>{
o&&t!=="waiting"&&await this.world.company.nod(this),await this.work()},"work")}get doing(){return this.tooled&&["thinking","writing"].includes(this.status)?"tool":this.status}turnTo(t){
let e=this.round;this.busy!=="work"||!e||e.state===this.doing||t<e.until||t<this.turned+250||(this.round=null,e.pacing?this.way&&(this.way.x=this.x):this.player.finish()||this.player.
settle(!0))}async pace(){let{world:t,ground:e,pack:o}=this,[i,s]=this.range(e),r=this.half*3,n=[-1,1].map(l=>{let f=this.x;for(let k=f+l*12;k>=i&&k<=s&&Math.abs(k-this.x)<=r&&!(t.covers(
this,k,e)||t.crowded(this,k,e));k+=l*12)f=k;return f});if(t.still||this.roof||n[1]-n[0]<this.half*1.5)return!1;let c=this.round;c.pacing=!0,this.seen("pace");let h=n[1]-this.x>this.
x-n[0]?1:0;for(let l=0;l<3&&this.round===c&&(await this.stride(S(n[h],...this.range()),o.pace),this.round===c);l++,h=1-h)this.loop(this.pick("quiet")),await this.wait(350);return!0}async glance(t){
let e=this.pack.watches?.[t]?.[0];e&&this.pack.anims[e]&&!this.roof&&await this.play(e,{rate:S(this.pack.total(e)/this.pack.fps(e)/1.6,1,2.4)})}wince(){this.busy!=="work"||this.air||
Y()<(this.winced||0)||!this.pack.watches?.ouch||(this.winced=Y()+8e3,this.go(()=>this.glance("ouch")))}async work(){this.alert&&(this.alert=!1,this.status!=="waiting"&&await this.glance(
"notice"));for(let t="";this.status!=="idle";){let e=this.doing;e==="tool"&&(this.tooled=!1),this.has(e)||await this.down(),e==="subagents"&&t!==e&&await this.act("calling"),t=e;let o=this.
pack,i=this.pick(e),s=o.total(i)/o.fps(i),r=(o.total(i)-o.intro(i)-o.outro(i))/o.fps(i);if(this.round={state:e,until:Y()+Math.max(1600,o.intro(i)/o.fps(i)*1e3+1200)},i==="pace"&&o.
pace){await this.pace()||await this.play(o.states[e].find(n=>n!==i),{cycles:2});continue}this.inwards(i),await this.play(i,{cycles:o.anims[i].once?1:Math.max(1,Math.round((5-s)/r)+
1)})}}async back(){this.status!=="idle"&&(this.busy="work",await this.work())}moment(t,e){if(this.pack.states[t]){if(this.held||this.air){this.owed={kind:t,news:e,till:Y()+8e3};return}
this.owed=null,this.go(async()=>{this.has(t)||await this.down(),await this.act(t),e&&(this.say(e),await this.wait(600)),await this.back()},"moment")}}get ducks(){return this.world.
mode()==="peek"&&!!this.pack.states.over&&this.status!=="waiting"&&!this.roof&&!this.held&&!this.air&&!this.gone&&!this.side}duckDown(){this.go(async()=>{await this.away(),this.loop(
this.pick("over")),await this.every(()=>!this.ducks),await this.away(),await this.back()},"over")}think(t){let e=this.world,o=e.settings;if(this.held||this.air||e.water?.has(this))
return;if(this.owed&&!["drop","thrown"].includes(this.busy)){let{kind:u,news:w,till:p}=this.owed;if(this.owed=null,t<p)return this.moment(u,w)}this.turnTo(t);let i=e.surface(this.on),
s=["secret","moment"].includes(this.busy);if(this.lostAt=this.on&&!i?this.lostAt||t:0,this.on&&!e.standing(this).some(u=>u.key===this.on)&&(!s||!i&&t-this.lostAt>250)){let u=this.fallback();
if(!i&&(this.gone||this.sink||this.side)){this.on=u.key,this.x=S(this.x,...this.range(u)),this.go(()=>this.back());return}if(u.key!==this.on){this.go(async()=>{e.surface(this.on)?await this.
jump(u):await this.drop()});return}}if(this.ducks&&(["","work","sleep","mind"].includes(this.busy)||e.spots.rests(this)))return this.duckDown();if(!this.asleep&&t-(this.ate??=t)>=6e4&&
(this.ate=t,this.own.empty<S0&&(this.own.empty++,e.store())),!this.busy&&this.status==="idle"&&!this.roof&&e.together.attend(this))return;let r=this.busy||this.status!=="idle"||this.
roof||t<(this.outAt||0)?void 0:e.together.inMiddle(this);if(this.pressed=r===void 0?0:this.pressed||t,this.pressed&&t<this.pressed+e.together.patience(this,r))return;if(r!==void 0){
this.outAt=t+1500,this.pressed=0,this.go(async()=>{await this.wait(Math.random()*500),await this.walk(r),this.loop(this.idle())});return}if(e.spots.thinks(this,t)||this.makeWay(t)||
this.busy||this.status!=="idle")return;if(this.food){this.go(()=>this.dine());return}if(t<this.nextAt)return;if(o.sleep&&t-e.touched>o.sleep*6e4){if(!e.calm()&&!e.still&&!e.together.
hush?.open&&e.together.rouse(this))return;this.sleep();return}if(this.nextAt=t+2e3,e.calm()||e.still||e.together.hush?.open||e.together.show(this))return;let n=d0[o.wander],c=this.
stray&&t>this.stray,h=st([...e.things.set].filter(u=>!u.by&&u.surface===this.key&&t-u.born>15e3));if(c){let u=e.reach(this).filter(p=>p.key!==this.on&&!p.hang),w=n>0?st(u.filter(p=>e.
roomy(this,p)))||st(u):this.fallback();if(this.stray=0,w&&w.key!==this.on){this.go(()=>this.jump(w,n>0?this.x:this.free(this.homeX(w),w)));return}}let l=this.due(t);if(l){l.tried=t,
this.use(l);return}if(!e.together.showing(this)&&((e.odds.due("fresh")||e.odds.due("egg"))&&this.secret()||n>0&&e.odds.due("scene")&&e.together.any(this)))return;let f=Math.random(),
k=null,d=(u,w=!0)=>w?(f-=u,f<0):!1;this.peckish&&this.has("hungry")&&e.odds.t>=(this.begs??=e.odds.t+Dl*60*Math.random())?(this.begs=e.odds.t+Dl*60,this.go(()=>this.act("hungry"))):
d(Ir.fetch,e.things.size<o.things)?this.fetch():d(Ir.old,!!h)?this.use(h):d(Ir.lurk,n>0&&!!(k=this.corner()))?this.lurk(k):d(Ir.stroll,n>0)?this.stroll(n):this.idly()}due(t){let e=this.
world,o=Math.min(75e3,(e.settings.tidy||5)*3e4);return[...e.things.set].find(i=>{let s=t-i.born,r=i.surface===this.key;return i.by||s<o||t-(i.tried||0)<15e3||!e.surface(i.surface)?
!1:i.pet===this?r||e.reach(this).some(n=>n.key===i.surface):r&&s>o*1.5})}makeWay(t){if(this.busy&&!["work","sleep","hello","mind"].includes(this.busy)||this.gone||this.passing===this.
run)return this.inWay=0,!1;if(t-(this.lookedAt||0)<600)return!1;this.lookedAt=t;let e=this.world,o=this.ground;if(!e.covers(this,this.x,o)&&!(this!==e.pets[0]&&e.crowded(this,this.
x,o)))return this.inWay=0,!1;if(this.inWay||=t,t-this.inWay<600)return!1;let i=e.clear(this,o),s=this!==e.pets[0]&&!e.roomy(this,o);if(this.inWay=i===void 0?t+8e3:0,(i===void 0||s)&&
!o.hang){let r=e.reach(this).find(n=>n.key!==o.key&&!n.hang&&e.roomy(this,n)&&e.clear(this,n,this.x)!==void 0);if(r)return this.go(async()=>{await this.jump(r,e.clear(this,r,this.x)),
await this.back()}),!0}return i===void 0||Math.abs(i-this.x)<5?!1:(this.go(async()=>{await this.walk(i),await this.back()}),!0)}idly(){let t=!this.roof&&this.reaction("idle");if(t)
return void this.go(()=>this.respond(t));let e=Object.values(this.pack.moments||{});!e.length||this.roof||Math.random()<.85?this.go(()=>this.act(!this.roof&&this.wintry&&Math.random()<
.2?"snowy":"moment")):this.go(async()=>{let o=this.scene=new Le(this);await o._(st(e)(o))})}suits(t){let e=o=>["winter","christmas"].includes(this.pack.wear.find(i=>i.id===o)?.season);
return Jl(this.wears,t)||t.some(e)&&String(this.wears).split("+").some(e)}get wintry(){return!!this.pack.states.snowy&&this.world.settings.season&&Ds(new Date)}sleep(){this.go(async()=>{
let t=this.world.spots.under(this),e=!this.roof&&!t&&this.has("bedtime")&&Math.random()<.5;e&&await this.act("bedtime"),this.asleep=!0,this.root.classList.add("pxm-asleep"),this.loop(
e?this.pack.states.asleep[0]:this.pick("asleep"),t?{laid:!0}:{}),await po},"sleep")}stroll(t){this.go(async()=>{if(this.pack.pane&&this.flies&&!this.roof&&t>.3&&Math.random()<this.
pack.pane.odds)return this.pane();let e=this.pack.mishap;if(e&&!this.world.still&&!this.roof&&!this.item&&t>.3&&$r(e,this.level)&&Math.random()<e.odds)return this.mishap();let o=this.
world,i=Y()<this.perched?[]:o.reach(this).filter(d=>d.key!==this.on&&(d.hang||o.roomy(this,d))),s=i.filter(d=>d.high||d.hang),r=this.flies||this.pack.hang?.3:.15;if(i.length&&Math.
random()<(t===1?.4:t>.4?Math.max(.24,r):.08)+(Y()-this.since>6e4?t*.8:0)){let d=s.length&&Math.random()<.6?s:i,u=st([...new Set(d.map(p=>p.place))]),w=st(d.filter(p=>p.place===u));
this.has("edge")&&!w.hang&&w.y>this.ground.y+40&&await this.peer(w),await this.jump(w,S(this.x,w.x0,w.x1)),(w.high||w.hang)&&(this.perched=Y()+9e4+Math.random()*18e4)}let n=this.ground,
[c,h]=this.range(n),l=this.homeX(n),f=l;for(let d=0;d<8&&(Math.abs(f-this.x)<60||o.covers(this,f,n));d++)f=S(l+(Math.random()-.5)*2*(h-c)*t,c,h);let k=Object.keys(this.pack.moves).
filter(d=>{let u=this.pack.moves[d];return!["walk","run","carry"].includes(d)&&!u.hidden&&$r(u,this.level)&&(!u.wear||this.suits(u.wear))});await this.walk(this.free(f),this.roof||
!k.length||Math.random()<.7?void 0:st(k))})}async peer(t){let[e,o]=this.range(),i=Math.abs(this.x-e)<Math.abs(this.x-o)?-1:1;(i>0?this.ground.x1:this.ground.x0)===S(i>0?this.ground.
x1:this.ground.x0,t.x0,t.x1)&&(await this.walk(i>0?o:e),this.dir=i,await this.play(this.pick("edge")))}muted(t){return this.own.secrets.includes(t)&&this.world.settings.muted.includes(
`${this.pack.id}:${t}`)}dressed(t){return!t.reward||this.suits(t.wear)}secrets(){let t=this.world;return this.pack.secrets.filter(e=>!e.on&&!this.muted(e.id)&&$r(e,this.level)&&(!e.
wear||this.suits(e.wear))&&(!e.needs||e.needs!=="ceiling"||t.above(this.x)))}secret(t,e){let o=this.world,i=`egg:${this.id}:`,s=o.save.pets[this.pack.id]?.secrets||[],r=h=>!s.includes(
h.id),n=t&&this.pack.secrets.find(h=>h.id===t),c=!1;if(!t){let h=this.secrets();if(c=!this.friend&&o.odds.due("fresh")&&h.some(r),!c&&!o.odds.due("egg"))return!1;let l=o.odds.fresh(
i,h.filter(f=>r(f)===c),f=>f.id);e=o.together.turn(this,l),n=e?.egg||st(l)}return n?(c&&o.odds.tried(),o.odds.took("egg",i+n.id,!!t),this.go(async()=>{this.roof&&!n.anywhere&&await this.
down(),n.byHand||await this.stage(o.crowded(this,this.x,this.ground)?this.free(this.x):this.x,n.id);let h=this.scene=new Le(this),l=()=>{if(!h.open)return;let d=!this.friend&&r(n);
o.found(this,n),d&&o.odds.learnt()},f=n.byHand?0:Q(l,5e3);h.found=l,h.secret=n,t&&(e||=o.together.chance(this,n)),e||o.together.onStage(this,h),e&&await h._(o.together.twist(h,e))||
await(typeof n.play=="function"?h._(n.play(h)):this.play(n.play||n.id)),rt(f),n.byHand||l()},"secret"),this.asked||=!!t,!0):!1}special(t){let e=this.pack.acts?.find(o=>o.id===t);e&&
(this.go(async()=>{await this.down(),await this.stage();let o=this.scene=new Le(this);typeof e.play=="function"?await o._(e.play(o)):await this.play(e.play),this.world.wishes?.saw(
this,`act:${t}`)}),this.asked=!0)}meet(t){let e=this.pack.secrets.find(o=>o.on===t);e&&$r(e,this.level)&&!this.muted(e.id)&&(this.met=e,this.world.found(this,e))}trick(){let t=this.
own.secrets.filter(e=>{let o=this.pack.secrets.find(i=>i.id===e);return!this.muted(e)&&!o.on&&this.dressed(o)});t.length&&Math.random()<.5?this.secret(st(t)):this.idly()}coin(t){this.
go(async()=>{await this.down();let e=this.world,o=(this.pack.coinAt??r8)*this.cell,[i,s]=this.range();this.pack.turn!=="dir"?await this.walk(S(this.x,i,Math.max(i,s-o))):(this.x+this.
dir*o>s||this.x+this.dir*o<i)&&(this.dir*=-1);let r=this.pack.turn==="dir"?this.dir:1;this.dir=r,await this.act(this.has("coin")?"coin":"give"),this.dir=r,e.things.coin(this,this.x+
this.dir*o),this.say(t,()=>e.onPanel(this.id,"looks"),5e3,null,Br),await this.act("done")},"moment")}fetch(t){if(!t&&this.world.lucky())return this.world.coin(this,this.world.t("co\
inFound"));this.go(async()=>{await this.down();let e=this.pack.things.find(o=>o.id===t)||st(this.pack.things);await this.bring(e,e.id)})}deliver(t,e){this.go(async()=>{await this.down(),
await this.bring(t,e),t.mail&&await this.offer()})}async offer(){this.say(st(this.pack.post||["A parcel for you!"])),await this.act("waiting")}present(t){this.go(async()=>{await this.
approach(t,this.pack.body.reach?this.reach:this.half+6)&&(this.world.things.kick(t,0,190),await this.offer())})}async bring(t,e,o){let i=this.world,[s,r]=this.range(),n=this.x,c=o?.
left??n-s<r-n,h=(r-s)*Math.max(.12,d0[i.settings.wander]*.5),l=this.lets(c),f=e?this.laid(e):this.lays,k=u=>i.things.room(u+l*f,this.ground)-l*f;await this.walk(c?s:r,"run"),await this.
duck(),await this.wait(700),this.dir=c?1:-1;let d=null;e?(this.item=e,this.holding={thing:t,carried:!0}):(d=i.things.drop(this,t),d.by=this,i.things.place(d)),this.loop(this.pack.moves.
carry.id,e?{item:e}:{}),await this.rise(),await this.walk(o?.x()??S(k(this.free(S(n+(c?1:-1)*Math.random()*h,s+20,r-20))),s,r),"carry"),this.dir=l,this.item=null,await this._(this.
player.play(this.pick("give"),this.empty(!0,{...e&&{item:e},dir:this.dir}))),this.holding=null,d?i.together.put(d,!0):i.things.drop(this,t,{x:this.x+this.dir*f})}lets(t){return this.
pack.turn==="dir"||t?1:-1}async approach(t,e,o=0){let i=this.world.surface(t.surface);await this.down(),i&&this.key!==i.key&&await this.jump(i);let[s,r]=this.range(),n=h=>t.x+h*e>=
s-4&&t.x+h*e<=r+4,c=o||(this.pack.turn==="dir"||this.x<t.x?-1:1);return!n(c)&&n(-c)&&(c=-c),await this.walk(t.x+c*e),!t.live||t.by?!1:(this.dir=t.x>this.x?1:-1,!0)}unwrap(t){this.go(
async()=>{let e=this.world,{post:o}=e;if(!await this.approach(t,this.pack.body.reach?this.reach:this.half+6))return;let{version:i}=o.mail.due()||{},s=this.scene=new Le(this);this.holding=
{thing:t.thing,on:t.surface,x:t.x},await s._(_f(s,t,()=>this.holding=null,async({x:r,y:n})=>{let{u:c}=s;s.burst(r,n,Du,26,60*c,2.5*c),i&&s.bit(r,n-4*c,{text:i,color:"#ffe08a",size:Math.
max(16,12*c),to:[[0,-34*c],[0,-38*c],[0,-40*c,0]],ms:2200,easing:"ease-out"}),s.set(this.has("happy")?"happy":this.idle()),await s.wait(1500),o.show(this)})),await this.act("party")},
"secret"),this.asked=!0}use(t){if(!t.live)return;let e=this.pack.things.find(o=>o.id===t.thing.id);if(!e||!(e.gives||this.same(t))){this.world.together.fiddle(this,t);return}this.go(
async()=>{let o=this.world,i=e,s=this.apart(i.id,i.gives?null:i.use),r=this.pack.turn==="flip"&&!t.even&&!i.gives&&this.pack.faces*(t.flip?1:-1);if(!await this.approach(t,s,r))return;
t.known||(o.count(this,"item:"+i.id),o.earn(this,"thing"),t.known=!0);let n=this.holding={thing:t.thing,on:t.surface,x:t.x,known:!0};if(i.gives&&typeof i.use!="function"){let c=this.
scene=new Le(this),h=i.gives==="snack"&&o.treat(this),l="";await c._(_f(c,t,()=>{this.holding=null,h&&(l=o.snack(this,h))},f=>h?Bu(c,h,f).then(()=>this.say(l)):Ru(c,f))),await(h?this.
play(i.use):this.act("tap"));return}if(o.things.take(t),i.quick||await this.grab(i.id,i.use),typeof i.use=="function"){let c=this.scene=new Le(this);await c._(i.use(c,t.x))}else n.
using=!0,await this._(this.player.play(i.use,{skip:!0,item:i.id,dir:this.dir}));this.holding=null,i.gives==="snack"?this.say(o.snack(this)):i.says&&this.say(this.called(st(this.pack.
sayings)),null,6e3)})}same(t){if(t.pet.pack===this.pack)return!0;let[e,o]=[t.pet,this].map(i=>i.pack.thing(t.thing.id));return e.w===o.w&&e.h===o.h&&e.px.every((i,s)=>(i||null)===(o.
px[s]||null))}feed(t){let e=this.pack.foods.find(i=>i.id===t),o=this.own;return!e||!o.snacks[t]||this.held?!1:(this.wanted=this.peckish,o.snacks[t]--,o.empty=0,this.meals++,this.world.
store(),this.dining===this.run&&this.busy?(this.served?this.served.push(e):this.serve(e),!0):(this.go(async()=>{await this.down();for(let i of this.served)this.serve(i);this.served=
null,await this.wait(this.world.still?0:650),await this.dine()}),this.dining=this.run,this.served=[e],!0))}serve(t){let e=this.world,[o,i]=this.range(),s=this.pack.turn!=="dir"&&this.
x+this.half*2.2>i?-1:1,r=this.pack.thing(t.id).w*e.unit,n=[...e.things.meals,...e.things.set].filter(w=>w.surface===this.key),c=w=>n.every(p=>Math.abs(p.x-w)>(p.w*e.unit+r)/2+2*e.unit),
h=[s,-s].flatMap(w=>Array.from({length:24},(p,m)=>[this.x+w*(this.half*1.6+m*r/2),w])),l=h.filter(([w])=>w>=o&&w<=i&&c(w)),f=e.pets.filter(w=>w!==this&&w.key===this.key),k=([w])=>f.
every(p=>Math.abs(p.x-w)>p.half+r/2&&w>p.x==this.x>p.x),[d,u]=l.find(k)||l[0]||[S(h[0][0],o,i),s];e.things.drop(this,t,{x:d,falls:!0,meal:!0,flip:this.pack.turn==="flip"&&u*this.pack.
faces<0})}get food(){let t=this.world;return[...t.things.meals].filter(e=>e.pet===this&&t.surface(e.surface)).sort((e,o)=>(o.surface===this.key)-(e.surface===this.key)||Math.abs(e.
x-this.x)-Math.abs(o.x-this.x))[0]}async dine(){for(this.dining=this.run;this.food;){for(let t;t=this.food;)await this.eat(t);(this.wanted||this.meals%3===0)&&await this.act("full"),
this.wanted=!1}}giveBack(t){let{snacks:e}=this.own;e[t.id]=Math.min(Ns,e[t.id]+1),this.world.store()}apart(t,e){let o=this.lying(t,e)||this.lying(t,st(this.pack.states.take||[""]));
return o?o*this.cell:this.pack.body.reach?this.reach:this.half+6}lying(t,e,o){return this.pack.anims[e]?Pk(this.pack,e,t,this.dir,o):0}laid(t){return this.lying(t,this.pack.states.
give?.[0],!0)*this.cell||this.lays}async grab(t,e){let{take:o}=this.pack.states;return this.lying(t,e)?!0:(o&&await this._(this.player.play(st(o),{item:t,dir:this.dir})),!!o)}async eat(t){
let e=this.world,o=t.thing,i=e.surface(t.surface),s=this.apart(o.id,o.eat);await this.down(),i&&this.key!==i.key&&await this.jump(i);let[r,n]=this.range(),c=this.pack.turn==="dir"?
1:Math.sign(t.x-this.x)||1;for(this.pack.turn!=="dir"&&(t.x-c*s<r-4||t.x-c*s>n+4)&&(c=-c),await this.walk(t.x-c*s);t.live&&t.alt>0;)await this.wait(60);if(!t.live)return;this.dir=c,
e.things.take(t),this.holding={meal:o};let h=await this.grab(o.id,o.eat);this.holding.eats=!0,await this._(this.player.play(o.eat,{item:o.id,dir:c,skip:h||o.skip})),this.holding=null,
e.count(this,"feed"),e.count(this,"feed:"+o.id),e.earn(this,"fed"),o.after&&await this.play(o.after)}growUp(t,e){this.go(async()=>{this.has("growing")||await this.down(),await this.
act("growing");for(let o of[1.12,1,1.18,1])this.size=this.world.still?1:o,await this.wait(90);this.say(this.world.t(e?"levelCoins":"level",{n:t,coins:e}),()=>this.world.onPanel(this.
id,e?"looks":"care"),9e3,null,e?Br:""),await this.act("done"),await this.back()},"moment")}dressUp(){this.hit.ariaLabel=this.more.ariaLabel=this.world.t("open",{name:this.name});let t=this.
world.settings,e=[Do(this.pack,this.own,t),as(this.pack,this.own,t)];this.tries&&e.join()!==this.tries.over.join()&&(this.tries=null);let[o,i]=this.tries?.look||e;o===this.wears&&i===
this.colour||(this.wears=o,this.colour=i,this.player.dress=this.pack.dress(o,i),this.measure(),this.player.redraw=!0)}tryOn(t){let e=this.world.settings;this.tries=t&&{look:t,over:[
Do(this.pack,this.own,e),as(this.pack,this.own,e)]},this.dressUp()}costume(t){this.played=!!t,this.player.dress=this.pack.dress(t||this.wears,this.colour),this.player.redraw=!0}measure(){
let t=this.pack,e=t.states.idle[0],o=t.draw(e,Math.min(6,t.total(e)-1),this.player.dress),i=Math.round(t.body.w*.35),s=0;t:for(;s<t.feet.y;s++)for(let r=t.feet.x-i;r<=t.feet.x+i;r++)
if(o[s*t.W+r])break t;this.tall=S(t.feet.y-s,t.body.h*.6,t.body.h+16)}renew(){this.meals=0,this.dressUp(),this.go(()=>this.act("hello"),"hello")}say(t,e,o=4500,i=null,s=""){if(this.
dead||this.asking&&!i||(this.hush(),!this.world.settings.bubbles&&!e))return;this.asking=i;let r=Array.isArray(e),n=ee(e&&!r?"button":"div","pxm-say",this.world.layer);if(e&&!r?n.onclick=
()=>{e(),this.hush()}:n.setAttribute("role","status"),n.textContent=this.world.line(t),r){n.own=!0;let c=ee("div","pxm-answers",n);for(let[h,l]of e)Object.assign(ee("button","",c),
{textContent:h}).onclick=()=>{l(),this.hush()}}s&&n.prepend(Object.assign(ee("img","pxm-pic"),{src:s,alt:""})),this.bubble=n,o&&Q(()=>{this.bubble===n&&(i&&!r&&(this.world.answered=
i),this.hush())},o),this.placeBubble()}hush(){let t=this.bubble;this.bubble=null,this.asking=null,t&&(t.classList.add("pxm-fade"),Q(()=>t.remove(),200))}get silent(){return this.gone||
this.held||!!this.side||this.sink>.5}get beside(){return!!this.asking&&!this.bubble?.own}bubbleAt(t,e){let o=this.bubble,i=this.world.view(t,e?e.y:this.y),s=o.offsetWidth,r=o.offsetHeight,
n=this.high*(1-Math.max(this.sink,this.busy==="over"?.5:0)),c=!!e?.hang,h=e?e.y:this.y,[l,f,k]=[i.x0+6,i.x1-6,i.y0+6],d=y=>S(y,l,Math.max(l,f-s)),u=y=>y>=l&&y+s<=f&&!this.world.pets.
some(b=>b!==this&&b.x+b.half>y&&b.x-b.half<y+s&&Math.abs(b.y-this.y)<n);if(this.beside){let y=this.half+10,b=[t+y,t-y-s].find(u);if(b!==void 0)return{x:b,y:c?h+n*.3:h-n*.5-r/2}}let w=c?
h+n+8:h-n-5*this.world.unit-r;if(w>=k)return{x:d(t-s/2),y:w};let p=this.half+10,m=t+p+s<=f?t+p:t-p-s;return{x:d(m),y:Math.max(k,h-n)}}inTheWay(t){let e=[];for(let o of this.world.pets){
if(o===this)continue;!o.silent&&!this.roof&&e.push({x0:o.x-o.half*.85,x1:o.x+o.half*.85,y0:o.y-o.high,y1:o.y-o.high*.2});let i=o.bubble&&o.said;i&&o.bubble.since<t.since&&e.push({x0:i.
x-4,x1:i.x+i.w+4,y0:i.y-4,y1:i.y+i.h+4})}return e}placeBubble(){let t=this.bubble,e=this.bubbleAt(this.x,this.roof?this.ground:null),[o,i]=[t.offsetWidth,t.offsetHeight],s=this.view,
r=s.y0+6;!this.beside&&!this.ground.hang&&!this.sink&&(t.up=Math.max(t.up||0,this.peak),e.y=Math.max(r,e.y-t.up));let n=e.y,c=this.inTheWay(t),h=(f,k)=>c.some(d=>f<d.x1&&f+o>d.x0&&
k<d.y1&&k+i>d.y0);if(t.since??=Y(),h(e.x,e.y)){let f=w=>S(w,s.x0+6,Math.max(s.x0+6,s.x1-o-6)),k=[e.x,f(this.x-16),f(this.x+16-o),f(this.x-o*.25),f(this.x-o*.75)],d=([w,p])=>e.y-p>=
r&&!h(k[w],e.y-p),u=t.place&&d(t.place)?t.place:null;for(let w=0;!u&&e.y-w>=r;w+=6){let p=k.findIndex((m,y)=>d([y,w]));p>=0&&(u=[p,w])}t.place=u,u&&Object.assign(e,{x:k[u[0]],y:e.y-
u[1]})}else t.place=null;this.said={x:e.x,y:e.y,w:o,h:i},t.style.transform=`translate(${Math.round(e.x+(this.lag||0))}px,${Math.round(e.y)}px)`;let l=!this.beside&&!this.ground.hang&&
e.y+i<this.y-this.high&&this.x>e.x&&this.x<e.x+o;t.cloud?t.lead(l?this.x-e.x:null):t.classList.toggle("pxm-tail",l),l&&!t.cloud&&(t.style.setProperty("--at",`${Math.round(S(this.x-
e.x,14,o-14))}px`),t.style.setProperty("--far",`${Math.round(n-e.y)+7}px`))}pointer(){let t=this.hit,e=this.world,o=null;t.onpointerdown=s=>{s.button||(this.pulled=!1,o={x:s.clientX,
y:s.clientY,ox:this.x,oy:this.roof?this.y+this.pack.body.h*this.cell:this.y,path:[]},t.setPointerCapture(s.pointerId))},t.onpointermove=s=>{if(!o)return;let r=s.clientX-o.x,n=s.clientY-
o.y,c=Y();!o.go&&Math.hypot(r,n)>6&&(o.go=this.held=!0,this.hush(),this.go(async()=>{this.air=!0,this.on="",this.hopped="",this.gone=!1,this.sink=0,this.side=0,this.size=this.flat=
1,this.root.classList.add("pxm-held"),this.loop(this.pick("drag")),o.shake=new gc(this),this.shake=o.shake,await ju(this)},"held")),o.go&&(this.x=o.ox+r,this.y=o.oy+n,o.shake?.move(
s.clientX,s.clientY),o.path=[...o.path.filter(h=>c-h[2]<90),[s.clientX,s.clientY,c]])};let i=()=>{let s=o;if(o=null,!s)return;if(e.touched=Y(),!s.go){this.tap();return}let r=s.path[0],
n=s.path[s.path.length-1],c=r&&n&&Y()-n[2]<60?(n[2]-r[2])/1e3:0,h=u=>c>.01?S((n[u]-r[u])/c,-Hu,Hu):0;this.held=!1,this.shake=null,s.shake?.calm(),this.root.classList.remove("pxm-he\
ld"),this.air=!1;let l=u=>this.y-this.pack.body.h*this.cell-u.y,f=this.pack.hang&&e.standing(this).filter(u=>u.hang&&this.x>=u.x0&&this.x<=u.x1&&l(u)>-160&&l(u)<80).sort((u,w)=>Math.
abs(l(u))-Math.abs(l(w)))[0],k=this.y,d=this.x;this.go(async()=>{if(this.met=null,f)await this.jump(f,d);else{this.y=k;let w=e.behind(this.x,k);w&&(this.air=this.pulled=!0,await this.
over(120,m=>{this.y=k-w*it(m)}),this.pulled=!1);let p=this.flies&&!s.shake?.dizzy&&this.pack.recalls;await this.fall(h(0),h(1),null,p&&Math.random()<p.odds?150+Math.random()*350:1/0)}
await e.spots.catches(this)?.caught(this),this.stay();let u=this.met;u?.play&&(this.scene=new Le(this),this.scene.secret=u,await this.scene._(u.play(this.scene))),s.shake?.dizzy&&!f&&
await s.shake.after(),await this.back()},"drop")};t.onpointerup=i,t.onpointercancel=i,t.onkeydown=s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),e.menu(this,!0))},t.oncontextmenu=
s=>{s.preventDefault(),e.menu(this)},this.more.onclick=()=>e.menu(this)}tap(){let t=this.world;if(this.asking){t.answer();return}if(rt(this.tapT),this.taps++,this.tapT=Q(()=>{this.
taps=0},900),t.count(this,"tap"),t.games.has(this)||this.air||this.busy==="secret"||this.busy==="moment"||this.busy==="tap"&&this.taps<4)return;let e=this.asleep;e&&t.count(this,"w\
ake"),!(this.taps>=4&&t.manners.dub(this))&&this.go(async()=>{await this.act(e?"waking":this.taps>=4?"tickle":"tap"),await this.back()},"tap")}step(t,e,o){let i=this.looks?.();i&&(o=
i);let s=this.world.company?.look(this,e),r=o&&this.busy!=="mind"&&!this.asleep&&this.pack.gaze?.eyes?{lx:S((o.x-this.x)/160,-1.4,1.4)*(this.pack.turn==="flip"&&this.flip?-1:1),ly:S(
(o.y-this.y+this.pack.body.h*this.cell*.6)/160,-1,1)}:void 0,n=this.swung(t,this.mirrored),c=this.watch(e,o);n!==this.flip&&(this.player.redraw=!0),this.flip=n,!this.part||this.part.
open||this.busy!=="group"?this.late=0:t-(this.late||=t)>9e3&&this.go(()=>this.back());let h=this.perch&&this.world.spots.under(this)?.def.floats?{shadow:!1}:null,l=this.player.step(
t,{...r,gaze:c&&c.view(n),...s,...h,flip:n,room:this.margins}),f=this.x+this.behind(t),k=!1;if(this.moves.length){let d=this.moves,u=this.run;this.moves=[];let w=[];for(let p of d){
let m;if(p.fn){let y=Math.min(1,(t-p.t0)/Math.max(1,p.ms));p.fn(y),m=y>=1}else p.tick?m=p.tick(e):l>0&&(m=p.frames(l),k=!0);m?p.ok():w.push(p)}u===this.run&&(this.moves=[...w,...this.
moves]),k&&(this.trail=this.follow(t,f-this.x))}if(!this.held&&!this.air){let d=this.world.surface(this.on);if(d){this.y=d.y-this.perch;let[u,w]=this.range(d);this.stood===d.key&&Math.
abs(d.y-this.wasY)>70&&!this.gone&&!this.side&&!this.world.still&&!d.hang?(this.y=this.wasY-this.perch,this.stood="",this.go(async()=>{d.y>this.y?await this.fall():(this.air=!0,await this.
jump(d,this.x)),await this.back()},"drop")):this.stood=d.key,this.wasY=d.y,!this.side&&!this.leaving&&(this.x<u||this.x>w)&&(d.cut&&!this.gone&&!this.world.still&&(this.x<d.x0-this.
half||this.x>d.x1+this.half)?(this.stood="",this.go(async()=>{await this.fall(0,-240,!1),await this.back()},"thrown")):this.x=S(this.x,u,w))}}this.shake?.step(),this.scene?.step(t),
this.put(e)}follow(t,e){return!this.world.glides||this.world.still||!e||Math.abs(e)>i8*this.cell?null:{off:e,since:t,ms:1e3/(this.pack.fps(this.player.id)*this.player.rate)}}behind(t){
let e=this.trail;if(!e)return 0;let o=1-(t-e.since)/e.ms;return o>0&&!this.held?e.off*Math.min(1,o):(this.trail=null,0)}watch(t,e){let{pack:o}=this;if(o.gaze===!1)return;let i=this.
gaze||=new bc(o.gaze),s=!this.held&&!this.air&&!this.asleep&&!this.roof&&!this.gone&&!this.world.still&&$u.some(c=>o.states[c]?.includes(this.player.id)),r=s&&this.looks?.();if(r)return i.
rest=i.spent=0,i.step(t,{dx:S(r.x-this.x,-240,240),dy:S(r.y-(this.y-o.body.h*this.cell*.75),-160,160)},1),i;if(s&&this.busy&&(i.k>.01||i.qk>.01))return i.step(t,null,1),i;if(!(!this.
busy&&!this.scene&&!this.item&&!this.held&&!this.air&&!this.asleep&&!this.roof&&!this.gone&&!this.side&&this.status==="idle"&&o.states.idle.includes(this.player.id)&&!this.world.still&&
!this.world.calm())){i.stop();return}return i.step(t,e&&{dx:e.x-this.x,dy:e.y-(this.y-o.body.h*this.cell*.75)},this.half/45),i}get margins(){if(this.roof)return;let t=this.cell,{x0:e,
y0:o,x1:i}=this.view,s=Math.max(this.x-e,this.half)/t,r=Math.max(i-this.x,this.half)/t;return[...this.mirrored?[r,s]:[s,r],(this.y-o)/t].map(Math.floor)}swung(t,e){let{pack:o}=this,
i=this.player.id,s=this.turning;if(this.flip===void 0||this.pack.turn!=="flip")return e;if(s?s.to!==e:this.flip!==e){if(!(!this.world.still&&!this.item&&!this.held&&!this.air&&!this.
gone&&!this.roof&&!this.scene?.busy&&(o.moves.walk.id===i||o.moves.run?.id===i||$u.some(h=>o.states[h]?.includes(i)))))return this.turning=null,e;this.turning={to:e,since:s?t-Math.
max(0,Pu-(t-s.since)):t,thin:1}}let r=this.turning;if(!r)return e;let n=(t-r.since)/Pu;return n>=1?(this.turning=null,e):(r.thin=Math.round((.55+.45*Math.abs(2*n-1))*20)/20,n<.5?!r.
to:r.to)}get mirrored(){return this.pack.turn==="flip"&&this.dir*this.pack.faces<0}put(t){let e=this.pack,o=this.world,i=this.cell,s=this.roof,r=s?e.hang.feet:e.feet,n=this.flat??1,
c=this.lane||0,h=this.busy==="over",l=o.mode()==="peek"&&this.status!=="waiting"&&!this.held&&!this.air&&(s||!e.states.over)?.55:0;this.low=(this.low??l)+(l-(this.low??l))*Math.min(
1,t*6),Math.abs(l-this.low)<.01&&(this.low=l);let f=Math.max(it(this.sink),this.low),k=f*(s?e.H-r.y:r.y)*i*(this.low===f&&f?e.body.h/r.y:1),d=this.flip,u=this.side,w=u&&(u>0?this.ground.
x1:this.ground.x0),p=this.air&&!this.held&&!this.pulled?o.behind(this.x,this.y):0,m=this.gone||o.mode()==="hidden",y=this.turning?this.turning.thin:1,b=this.lag=this.behind(o.last),
g=this.x+b;t>0&&(this.going=Math.hypot(g-(this.was?.[0]??g),this.y-(this.was?.[1]??this.y))/t),this.was=[g,this.y];let M=[this.close,ae(g),ae(this.y),i,this.high,m,d,k,p,s,u,w,n,c,
this.row,h,y].join();if(M!==this.drawn){this.drawn=M,o.stirred=Y();let x=this.canvas.style,v=this.hit.style,W=e.body.w*i,A=h?e.body.h*i*.5:k,O=Math.max(0,this.high-A),R=s?this.y:this.
y-O;this.root.style.visibility=m?"hidden":"",this.root.style.zIndex=this.row||this.inFront||"",x.width=e.W*i+"px",x.height=e.H*i+"px",x.transform=`translate(${ae(g-r.x*i)}px,${ae(this.
y-r.y*i+(s?-k:k)+c)}px)${d?` translateX(${2*r.x*i}px) scaleX(-1)`:""}${y===1?"":` translateX(${r.x*i}px) scaleX(${y}) translateX(${-r.x*i}px)`}${n===1?"":` translate(${r.x*i}px,${r.
y*i}px) scale(${1+(1-n)*.45},${n}) translate(${-r.x*i}px,${-r.y*i}px)`}`,x.clipPath=s&&k>=1?`inset(${r.y*i+k}px -40px -40px)`:mi({left:g-(d?e.W-r.x:r.x)*i,wide:e.W*i,side:u,edge:w,
flip:d,low:k+p<1?0:Math.max(0,(e.H-r.y)*i+k+p)});let j=u<0?Math.max(g-W/2,w):g-W/2,F=u>0?Math.min(g+W/2,w):g+W/2;v.width=Math.max(0,F-j)+"px",v.height=Math.max(14,O)+"px",v.transform=
`translate(${ae(j)}px,${ae(R)}px)`,this.close&&this.dots(A,c)}this.bubble&&this.silent?this.hush():this.bubble&&this.placeBubble()}get rim(){let{dress:t}=this.player,e=this.pack,o=this.
roof&&!!e.hang;if(this.rims?.dress!==t||this.rims.roof!==o){let i=new Array(e.W).fill(0),s=o?e.hang.feet:e.feet;for(let r of o?[e.hang.states.idle[0]]:[e.states.idle[0],e.moves.walk.
id])for(let n=0;n<Math.min(e.total(r),96);n+=3)e.draw(r,n,t).forEach((c,h)=>{if(!c)return;let l=h%e.W,f=(h-l)/e.W;i[l]=Math.max(i[l],o?f-s.y+1:s.y-f)});this.rims={dress:t,roof:o,far:i,
x:s.x}}return this.rims}dots(t,e){let o=this.cell,{roof:i,far:s,x:r}=this.rim,n=this.view,c=2*Math.round(7+1.75*o),h=c/2,l=c+8,f=this.mirrored?-1:1,k=x=>{let v=x*this.half*.85,W=0;
for(let A=-h;A<=h;A++){let O=s[Math.floor(r+f*(v+A)/o)]||0;W=Math.max(W,O*o+Math.sqrt(h*h-A*A))}return{side:x,x:this.x+v,up:W+2}},d=x=>x.x>n.x0+l/2&&x.x<n.x1-l/2,u=[-1,1].map(k),w=u.
find(x=>x.side===this.dotted);if(!w||!d(w)){let x=this.pack.turn==="flip"?-this.dir:u[0].up<u[1].up?-1:1;w=u.find(v=>v.side===x),d(w)||(w=u.find(d)||w),this.dotted=w.side}let p=this.
more.style,[m,y]=[n.x0+l/2,Math.max(n.x0,n.x1-l)+l/2],b=S(w.x,m,y),g=i?this.y+w.up-t:this.y-w.up+t+e,M=0;if(g<n.y0+l/2)for(g=n.y0+l/2;s.some((x,v)=>x&&Math.abs(f*(v-r)*o-(b+w.side*
M-this.x))<h+2);)M+=o;p.setProperty("--dots",c+"px"),p.transform=`translate(${ae(S(b+w.side*M,m,y)-l/2)}px,${ae(g-l/2)}px)`}leave(){if(this.world.still||this.world.mode()!=="off"||
this.gone||this.dead||nt.hidden)return this.remove();this.hush(),this.status="idle",this.parting=!0,this.hit.style.pointerEvents="none",this.go(async()=>{await this.down();let{spots:t}=this.
world,e=this.pack.spot&&t.of(this);e?.on&&e.key===this.on?await e.takeApart(this):await t.out(this),this.has("goodbye")&&Math.random()<.5?await this.act("goodbye"):await this.exit(),
this.remove()},"leave")}remove(){this.world.parting.delete(this),this.dead=!0,this.run++,this.moves=[],this.scene?.close(!0),this.hush(),this.root.remove()}};var xc={cobble:"cave",rollo:"rainforest",bruno:"spring",gus:"pond",moby:"harbour",brick:"site",nimbo:"clouds",nook:"street"},Je={cave:"Lava cave",rainforest:"Rainforest",spring:"Ho\
t spring",pond:"Village pond",harbour:"Harbour",site:"Building site",clouds:"Above the clouds",street:"Evening street",room:"Room",meadow:"Meadow",beach:"Beach",city:"City roof",desert:"\
Desert",woods:"Magic forest",cabin:"Northern lights",seafloor:"Sea floor",moon:"Moon",throne:"Throne room"},Fu=a=>Je[a.split(":")[0]],cn=[{id:"beach",rarity:"common"},{id:"city",rarity:"\
common"},{id:"desert",rarity:"uncommon"},{id:"woods",rarity:"uncommon"},{id:"cabin",rarity:"rare"},{id:"seafloor",rarity:"rare"},{id:"moon",rarity:"epic"}],jf=[{id:"throne",reward:"\
tip"}],vc=a=>[...!a.custom&&Object.hasOwn(xc,a.id)?[{id:"",kind:"place",scene:xc[a.id]},{id:"room",kind:"room",scene:`room:${a.id}`},{id:"meadow",kind:"meadow",scene:"meadow"}]:[{id:"",
kind:"meadow",scene:"meadow"}],...cn.map(e=>({...e,kind:"trip",scene:e.id})),...jf.map(e=>({...e,kind:"reward",scene:e.id}))];var zu=()=>({list:[],avoid:()=>[],fit(){},strip(){},tune:()=>!1,extend(){throw new Error("Not in Claude")}});var Uu=({chip:a,mix:t,note:e,TRI:o,DOWN:i,FADE:s,SWELL:r})=>{let n={C:0,D:2,E:4,F:5,G:7,A:9,B:11},c=k=>12*(+k.at(-1)+1)+n[k[0]]+(k[1]==="#"?1:k[1]==="b"?-1:0),h=(k,d,u)=>{let w=0;return k.
split(/\s+/).flatMap(p=>{let[m,y=1]=p.split(":"),b=y*d,g=w;return w+=b,m==="-"?[]:[a(g,b*(u.short||.95),e(c(m)),{env:i,...u})]})},l={k:k=>a(k,.11,[[0,170],[1,45]],{w:o,env:i,g:1.5}),
s:k=>a(k,.11,3400,{w:"noise",env:i,g:.6}),h:k=>a(k,.035,9e3,{w:"noise",env:i,g:.3})},f=(k,d,u,{drums:w="",lead2:p,loud:m=.65,echo:y,low:b={},...g}={})=>t([h(d,k,{duty:.25,vib:[6,.12],
...g}),p?h(p,k,{duty:.125,g:.45,...g}):[],u?h(u,k,{w:o,g:1.2,...b}):[],[...w].flatMap((M,x)=>l[M]?[l[M](x*k)]:[])],{loud:m,echo:y});return{"enter-cobble":()=>f(.1,"E3:2 E3 G3:2 A3:\
3 E3 G3 E4:5","E2:5 A2:4 E2:6",{duty:.5,drums:"k.ss.k.ss.k",loud:.7}),"enter-rollo":()=>f(.09,"E5 G5 B5 A5:2 F#5 G5 E6:2 - C#6 D6:5","E3:3 A3:3 E3:3 D3:6",{duty:.25,vib:[8,.5],drums:"\
h.kh.hk.h",loud:.6}),"enter-bruno":()=>f(.14,"C4:2 E4:2 G4:3 - F4 E4:4","C3:2 G3:2 C3:4 C3:5",{w:o,lead2:"-:9 C7 - C7:2",loud:.65}),"enter-gus":()=>f(.09,"G4 G4 - G4 - Bb4:2 A4 - G\
4 F#4 - C5:5","G2:3 D3:3 G2:3 D3:3 C3:5",{duty:.125,drums:"k.sk.sk.sk.k",loud:.7}),"enter-moby":()=>f(.16,"C3:2 G3:3 F3 E3:2 C4:5","C2:5 G2:3 C2:5",{w:o,vib:[4,.4],g:1.3,loud:.65,echo:[
.16,.3]}),"enter-brick":()=>f(.11,"C4 C4 - F4 - C4 - G4 F4 - F4:5","F2:3 C2:3 F2:4 F2:5",{duty:.5,drums:"kk.s.k.kk.s",loud:.65}),"enter-nimbo":()=>f(.08,"C5 E5 G5 B5 E6 B5 G5 B5 D6\
 F#6 A6:2 G6:6","C3:5 D3:5 G3:7",{duty:.125,loud:.55,echo:[.12,.35]}),"enter-nook":()=>f(.1,"E5 C5 - E5 C5 - G4 C5 E5 G5:2 F5 E5:4","C3:3 C3:3 E3:2 G2:4 C3:3",{duty:.25,drums:"k.kk\
.k.s.s.h",loud:.6}),spy:()=>f(.13,"E4 G4 -:2 Bb4 A4 -:2 E4 G4 -:2 C5:2 B4:2 Bb4 -:3 E5 -:3 E4:4","E2:2 E3:2 F2:2 F3:2 F#2:2 F#3:2 F2:2 F3:2 E2:2 E3:2 F2:2 F3:2 E2:4",{duty:.125,drums:"\
h.hhh.hhh.hhh.hhh.hhh.hh"}),march:()=>f(.12,"D4:3 D4 D4:2 F4:2 E4:3 C#4 D4:4 D4:3 F4 A4:2 G4:2 F4:2 E4:2 D4:6","D2:4 D2:4 A2:4 D2:4 Bb2:4 G2:4 A2:4 D2:6",{duty:.5,drums:"k.ssk.k.k.\
ssk.k.k.ssk.k.k.ssk.k.",loud:.7}),royal:()=>f(.13,"D5:3 D5 D5:2 A4:2 D5:2 E5:2 F#5:4 E5:3 E5 E5:2 A4:2 E5:2 F#5:2 G5:4 F#5:3 G5 A5:4 D5:2 E5:2 F#5:4 E5:4 D5:8","D3:4 D3:4 D3:4 D3:4\
 A2:4 A2:4 A2:4 A2:4 D3:4 B2:4 G2:4 A2:4 D2:8",{duty:.5,lead2:"F#4:3 F#4 F#4:2 F#4:2 A4:2 A4:2 A4:4 C#5:3 C#5 C#5:2 A4:2 C#5:2 D5:2 E5:4 D5:3 E5 F#5:4 A4:2 C#5:2 D5:4 C#5:4 A4:8",drums:"\
k...s.ssk...s...k...s.ssk...s...k...s.ssk.s.s.s.k",loud:.6}),banquet:()=>f(.13,"A4:2 C5:2 D5:2 E5:3 F5 E5:2 D5:2 B4:2 G4:2 A4:3 B4 C5:2 A4:2 C5:2 D5:2 E5:3 F5 E5:2 D5:2 B4:2 G#4:2 \
A4:6","A2:4 E3:2 A2:4 E3:2 G2:4 D3:2 F2:4 C3:2 A2:4 E3:2 A2:4 E3:2 E2:4 E3:2 A2:6",{w:o,env:s,duty:.5,drums:"k..hk.k..hk.k..hk.k..hk.k..hk.k..hk.k..hk.k..hk.",loud:.6}),monster:()=>f(
.15,"C3:3 -  C3:3 - Eb3:2 D3:2 C#3:4 C3:3 - F#3:3 - F3:2 E3:2 C3:6","C2:4 C2:4 Eb2:4 C#2:4 C2:4 F#2:4 F2:4 C2:6",{duty:.5,drums:"k...k...k...k...k...k...k...k",loud:.75}),shanty:()=>f(
.11,"D5:2 A4 D5:2 E5 F5:2 E5 D5:3 C5:2 G4 C5:2 D5 E5:2 D5 C5:3 D5:2 A4 D5:2 E5 F5:2 G5 A5:3 G5:2 E5 C5:2 E5 D5:6","D3:3 A2:3 D3:3 A2:3 C3:3 G2:3 C3:3 G2:3 D3:3 A2:3 F3:3 D3:3 C3:3 \
A2:3 D3:6",{duty:.5,loud:.6}),banana:()=>f(.1,"G4 - C5 - E5 E5 - C5 D5 - B4 - G4:3 - G4 - B4 - D5 D5 - B4 C5 - E5 - G5:3 - G5 G5 - E5 F5 - D5 - C5 - E5 - C5:4","C3:3 C3 G2:2 C3:2 G\
2:3 G2 D3:2 G2:2 G2:3 G2 D3:2 G2:2 C3:3 C3 G2:2 C3:2 G2:3 G2 D3:2 G2:2 C3:3 C3 C3:4",{duty:.5,drums:"k.hsk.shk.hsk.shk.hsk.shk.hsk.shk.hsk.sh",loud:.6}),disco:()=>f(.12,"A4 - C5 D5\
 - E5 - D5 C5 - A4:2 -:4 A4 - C5 D5 - E5 - G5 A5:3 G5 E5:4 A5:4","A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2:4",{drums:"k.h.\
s.h.k.h.s.h.k.h.s.h.k.h.s.h.k",loud:.7}),groove:()=>f(.125,"E5:2 - D5 C5:2 D5 - C5:2 - A4 C5:2 - - E5:2 - G5 E5:2 D5 - D5:2 - C5 A4:2 - -","A2:2 - A2 A3:2 - A2 F2:2 - F2 F3:2 - F2 \
C3:2 - C3 C3:2 - C3 G2:2 - G2 G3:2 G2:2",{duty:.25,vib:[5,.08],short:.8,g:.5,low:{short:1},drums:"k.h.s.h.k.hks.h.k.h.s.h.k.hks.hh",loud:.5}),lofi:()=>f(.19,"E5:3 D5 B4:2 G4:2 A4:3\
 B4 G4:4 E5:3 D5 B4:2 D5:2 A4:6","C3:4 B2:4 A2:4 E2:4 C3:4 G2:4 D3:6",{w:o,drums:"k..hs..hk.khs..hk..hs..hk.khs",loud:.5,echo:[.19,.25]}),romance:()=>f(.24,"E5:3 F5 G5:2 C5:2 A5:3 \
G5 E5:4 D5:3 E5 F5:2 B4:2 C5:5","C3:4 E3:4 F3:4 C3:4 G2:4 G2:4 C3:5",{w:o,vib:[5,.35],loud:.6,echo:[.24,.3],low:{duty:.5,w:"pulse",g:.35}}),savanna:()=>f(.17,"G4:4 A4:2 C5:6 D5:2 C\
5:2 A4:4 G4:4 A4:2 C5:2 E5:4 D5:2 C5:6","C3:2 G3:2 C3:2 G3:2 F3:2 C4:2 F3:2 C4:2 F3:2 C4:2 C3:2 G3:2 F3:2 C4:2 G3:2 D4:2 C3:8",{duty:.5,drums:"k..k.hk..k.hk..k.hk..k.hk..k.hk..k.h",
loud:.6,echo:[.17,.2]}),montage:()=>f(.12,"E4 - E4 G4 - A4:3 E4 - E4 G4 - B4:3 E4 - E4 G4 - A4 - B4 D5:3 B4 A4:2 G4:2 E5:5","E2 E2 E2 E2 E2 E2 E2 E2 G2 G2 G2 G2 G2 G2 G2 G2 A2 A2 A\
2 A2 A2 A2 A2 A2 B2 B2 B2 B2 B2 B2 B2 B2 E2:5",{duty:.5,drums:"k.h.s.hkk.h.s.h.k.h.s.hkk.h.s.ssk",loud:.7}),temple:()=>f(.12,"A4:2 A4 C5:3 E5:2 D5:2 D5 F5:3 A5:2 G5:2 E5 C5:3 D5:2 \
E5:6","A2:3 A2:3 A2:2 D3:3 D3:3 D3:2 C3:3 C3:3 G2:2 A2:6",{drums:"k..k..s.k..k..s.k..k..s.k",loud:.7}),bossa:()=>f(.14,"E5:2 G5 - E5:3 D5 - C5:2 A4 C5:4 D5:2 F5 - D5:3 C5 - B4:2 G4\
 B4:4 C5:5","C3:3 G2 G2:2 C3:2 A2:3 E2 E2:2 A2:2 D3:3 A2 A2:2 D3:2 G2:3 D3 D3:2 G2:2 C3:5",{w:o,drums:"h.kh.hkhh.kh.hkhh.kh.hkhh.kh.hkh",loud:.5}),news:()=>f(.1,"G5 G5 G5 - C6:2 G5\
:2 A5 A5 A5 - D6:2 A5:2 B5 B5 C6 - D6 - E6:6","C3:4 C3:4 D3:4 D3:4 G2:3 G2:3 C3:6",{duty:.5,drums:"k.hhk.hhk.hhk.hhk.hk.k",loud:.6}),musicbox:()=>f(.2,"E6:2 G6 C6:2 G5 A5 B5 C6 D6:\
3 F6:2 D6 B5:2 G5 A5 B5 D6 C6:4","C4:3 E4:3 F4:3 G4:3 D4:3 G4:3 G4:3 C4:4",{w:o,env:s,vib:[0,0],loud:.5,echo:[.2,.3],low:{g:.6,env:s}}),toccata:()=>f(.11,"E5 D5 E5:5 - B4 C5 D5 C5 \
B4 A4:4 - G#4 A4 B4 C5 D5 E5 F5 E5:3 D5 C5 B4 A4:7","A2:8 E3:6 A2:6 E2:4 A2:4 E2:3 A2:7",{duty:.5,loud:.65,echo:[.11,.35],low:{duty:.25,w:"pulse",g:.6}}),opera:()=>f(.2,"C5:2 E5 G5\
:4 F5 E5 F5:2 A5:5 G5:2 F5 E5:2 D5:2 G5:2 C6:7","C3 E3 G3 C3 E3 G3 C3 E3 G3 F3 A3 C4 F3 A3 C4 F3 G2 B2 D3 C3 E3 G2 B2 D3 G2 C3:7",{duty:.125,vib:[6,.8],loud:.65,echo:[.2,.25]}),desert:()=>f(
.15,"E4:3 F4 G#4:2 A4:2 G#4:2 F4:2 E4:4 B4:2 C5 B4 A4 G#4 F4:2 G#4 F4 E4:6","E2:3 E3 E2:2 E3:2 E2:3 E3 E2:4 A2:3 A3 F2:2 F3:2 F2:2 E2:6",{drums:"k..hk.h.k..hk.h.k..hk.h.k",loud:.6,
vib:[6,.5]}),magicshow:()=>f(.12,"C5 - G4 - C5 - E5 - Eb5 - C5 - Eb5:3 - D5 - B4 - D5 - F5 - E5:2 G5:2 C6:5","C3:2 G2:2 C3:2 G2:2 Ab2:2 Eb3:2 Ab2:2 Eb3:2 G2:2 D3:2 G2:2 D3:2 C3:2 G\
2:2 C3:5",{duty:.5,drums:"k.s.k.s.k.s.k.s.k.s.k.s.ssssk",loud:.6}),chase:()=>f(.075,"E5 D#5 E5 B4 E5 D#5 E5 B4 G5 F#5 E5 D#5 E5:3 - A5 G#5 A5 E5 A5 G#5 A5 E5 C6 B5 A5 G5 F#5 - B5 -\
 E6:5","E3 - B2 - E3 - B2 - E3 - B2 - E3 - B2 - A2 - E3 - A2 - E3 - B2 - F#3 - B2 - B2 - E3:5",{duty:.125,drums:"k.s.k.s.k.s.k.s.k.s.k.s.k.s.ssssk",loud:.6}),arcade:()=>f(.09,"C5 E\
5 G5 E5 A5:2 G5:2 F5 A5 C6 A5 G5:4 D5 F5 A5 F5 B5:2 A5:2 G5 B5 D6 B5 C6:4 E6 C6 G5 E5 C6:5","C3:2 C4:2 C3:2 C4:2 F3:2 F4:2 C3:2 C4:2 D3:2 D4:2 G3:2 G4:2 G3:2 G4:2 C3:2 C4:2 C3:2 G3\
:2 C3:5",{duty:.5,loud:.55}),accordion:()=>f(.17,"E5:2 D#5 E5:3 C5:2 A4 E4:3 F4 A4 D5 C5:3 B4:2 G#4 A4:5","A2 E3 E3 A2 E3 E3 A2 E3 E3 A2 E3 E3 D3 A3 A3 D3 A3 A3 E3 B3 B3 A2:5",{duty:.5,
vib:[7,.5],lead2:"C5:2 C5 C5:3 A4:2 E4 C4:3 D4 F4 F4 F4:3 E4:2 E4 E4:5",loud:.55}),record:()=>f(.15,"G4:2 C5:2 E5:2 G5:4 E5:2 F5:2 D5:2 B4:2 A5:4 F5:2 E5:2 D5:2 B4:2 C5:4","C3:2 G3\
:2 G3:2 C3:2 G3:2 G3:2 G2:2 G3:2 G3:2 F2:2 A3:2 A3:2 G2:2 G3:2 G3:2 C3:4",{duty:.5,vib:[5,.2],drums:"h..h....h.h.....h...h..h......h.h",loud:.5,low:{g:.9}}),solo:()=>f(.08333333333333333,
"E4 G4 A4:2 - C5 D5:2 E5:3 G5 E5:2 D5 C5:2 A4 - C5 D5 C5 A4:2 G4:2 E4 G4 A4:4","A2:4 A2:4 C3:4 D3:4 F2:4 G2:4 A2:8",{duty:.5,vib:[6,.2],drums:"k.h.s.h.k.h.s.h.k.h.s.h.k.h.s.h.",loud:.6}),
dojo:()=>f(.17,"A4:2 C5 D5:3 E5:2 G5 E5:3 D5:2 C5 A4 G4 A4:8","A2:6 A2:6 D3:3 G2:2 A2:8",{duty:.125,vib:[5,.6],drums:"k.....k.....k..k.k",loud:.6,echo:[.17,.3]}),space:()=>f(.22,"B\
4:2 F#5:4 E5 D5 C#5:4 G#5:3 F#5 E5:6","B2:6 A2:6 E2:4 F#2:6",{w:o,vib:[7,.9],loud:.6,echo:[.22,.45]}),tiptoe:()=>f(.14,"C5 - Eb5 - D5 - B4 - C5 - G4 - Ab4 - G4 - C5 - Eb5 - F#5 - G\
5 - Ab5 - B4 - C5:3","C3 -:3 G2 -:3 C3 -:3 F2 - G2 - C3 -:3 Eb3 - D3 - Ab2 - G2 - C3:3",{duty:.125,short:.55,loud:.5}),choir:()=>f(.3,"G4:2 C5:2 E5:4 D5:2 F5:2 E5:5","C3:4 C3:4 G2:\
4 C3:5",{duty:.5,vib:[5,.25],env:r,lead2:"E4:2 G4:2 C5:4 B4:2 D5:2 C5:5",loud:.55,echo:[.15,.4]}),island:()=>f(.16,"G4 B4 D5 G5:2 F#5 E5:2 D5:4 - C5 E5 A5:2 G5 E5:2 D5:5","G2:2 D3 \
D3 G2:2 D3 D3 G2:2 D3 D3 C3:2 G3 G3 C3:2 G3 G3 G2:5",{w:o,loud:.55}),ragtime:()=>f(.1,"E5 F5 F#5 G5:2 C6 - G5 A5 G5 E5 C5:3 -:2 D5 E5 F5 A5:2 D6 - C6 B5 G5 A5 B5 C6:4","C3 G3 C3 G3\
 E3 G3 C3 G3 A2 E3 A2 E3 A2 E3 A2 E3 D3 A3 D3 A3 F3 A3 D3 A3 G2 G3 G2 G3 C3:4",{duty:.25,short:.8,loud:.6}),snowtune:()=>f(.15,"G5 E5 C5 E5 G5:2 A5 G5 F5 D5:3 F5 D5 B4 D5 F5:2 G5 F\
5 E5 C5:3 C6:4","C3:3 G2:3 F2:3 G2:3 G2:3 D3:3 C3:3 G2:3 C3:4",{w:o,env:s,loud:.5,echo:[.15,.25],drums:"h.hh.hh.hh.hh.hh.hh.hh.hh"}),showdown:()=>f(.16,"A4 -  E5:3 D5 C5 B4:5 G4 - \
D5:3 C5 B4 A4:7","A2:2 A2 A2 A2:2 A2 A2 E2:2 E2:2 G2:2 G2 G2 G2:2 G2 A2:7",{w:o,vib:[5,.5],loud:.65,echo:[.24,.45],drums:"k.hhk.hhk.hhk.hhk.hhk"})}};var Za=44100,aw=Math.PI*2,Ku=(a,t,e)=>{if(!Array.isArray(a))return a;let o=0;for(;o<a.length-1&&a[o+1][0]<=t;)o++;let i=a[o],s=a[o+1];if(!s||t<=i[0])return i[1];let r=(t-i[0])/(s[0]-
i[0]);return e?i[1]*(s[1]/i[1])**r:i[1]+(s[1]-i[1])*r},n8=(a,t,e,o)=>Math.min(1,a/(e*Za+1),(t-a)/(o*Za+1)),Wc=1/60,_c=15,ln=32,Cf=a=>{let t=Array.from({length:ln},(o,i)=>a(i/ln)),e=Math.
max(...t.map(Math.abs));return t.map(o=>Math.round((o/e+1)/2*_c)/_c*2-1)},Lt=Cf(a=>1-4*Math.abs(a-.5)),Rf=(a,t,e=.6)=>{let o=Array.from({length:15},(i,s)=>t.reduce((r,[n,c,h])=>r+h/
(1+(((s+1)*a-n)/c)**2),.03)/(s+1)**e);return Cf(i=>o.reduce((s,r,n)=>s+r*Math.sin(aw*(n+1)*i+n*n*.35),0))},Vu=(a,t)=>a<t?2*(a/t)-(a/t)**2-1:a>1-t?((a-1)/t)**2+2*(a-1)/t+1:0,c8=(a,t,e)=>{
let o=Math.floor(t*ln);return e?a[o]+(a[(o+1)%ln]-a[o])*(t*ln-o)*e:a[o]};function L(a,t,e,{w:o="pulse",duty:i=.5,arp:s=[1],pace:r=1,vib:n=[0,0],env:c,g:h=1}={}){let l=Math.round(t*
Za),f=new Float32Array(l),k=[i].flat(),d=Math.round(Wc*Za),u=o==="noise"||o==="metal",w=0,p=32767,m=0,y=0,b=.5,g=0,M=0,x=0;for(let v=0;v<l;v++){if(v%d===0){let A=v/d,O=Math.min(1,v/
l);m=Ku(e,O,!0)*s[Math.floor(A/r)%s.length]*2**(n[1]*Math.sin(aw*n[0]*A*Wc)/12)/Za,M=S((280-m*Za)/100,0,1),b=k[Math.min(A,k.length-1)],g=Math.round(S(c?Ku(c,O):1,0,1)*_c)/_c}if(x+=
(g-x)*.02,w+=m,u)for(;w>=1;){w-=1;let A=(p^p>>1)&1;p=p>>1|A<<14,o==="metal"&&(p=p&-65|A<<6),y=p&1?1:-1}else w-=Math.floor(w);let W=u?y:o==="pulse"?(w<b?1:-1)+Vu(w,m)-Vu((w+1-b)%1,m)+
1-2*b:c8(o,w,M);f[v]=W*h*x*Math.min(1,(l-v)/90)}return{at:a,x:f}}var _e=(a,t,e={})=>{let o=a;return t.flatMap(([i,s])=>{let r=o;return o+=s*Wc,i==null?[]:[L(r,s*Wc,Ae(i),{env:te,...e})]})},
Ae=a=>440*2**((a-69)/12),te=[[0,1],[1,.35]],oe=[[0,1],[1,0]],ce=[[0,.2],[.4,1],[1,0]];function ct(a,{loud:t=1,echo:e}={}){a=[a].flat(3);let o=Math.max(...a.map(w=>Math.round(w.at*Za)+
w.x.length)),i=e?Math.round(e[0]*Za):0,s=new Float32Array(o+2*i);for(let{at:w,x:p}of a)for(let m=0,y=Math.round(w*Za);m<p.length;m++)s[y+m]+=p[m];for(let w=i;i&&w<s.length;w++)s[w]+=
s[w-i]*e[1];let r=Za/20,n=new Float32Array(s.length),c=0,h=0,l=0,f=0,k=1e-6,d=1e-6;for(let w=0;w<s.length;w++){let p=h;c+=(s[w]-c)*.68,h=c-l+.995*h,l=c,s[w]=h,n[w]=3*(h-.86*p)**2,f+=
n[w]-(w>=r?n[w-r]:0),k=Math.max(k,f/r),d=Math.max(d,Math.abs(h))}let u=Math.min(.1*t/Math.sqrt(k),1.5/d);for(let w=0;w<s.length;w++)s[w]=Math.tanh(s[w]*u*1.1)*.82*n8(w,s.length,0,.01);
return s}var l8=a=>[[0,.25],[Math.min(.3,.06/a),1],[Math.max(.5,1-.12/a),.8],[1,0]],hn={sung:l8,chip:L,tune:_e,mix:ct,throat:Rf,table:Cf,note:Ae,TRI:Lt,DOWN:te,FADE:oe,SWELL:ce},ow={
...Uu(hn),scratch:()=>ct([L(0,.14,[[0,900],[1,4200]],{w:"metal",env:ce}),L(.13,.2,[[0,3800],[1,420]],{w:"metal",env:ce,g:1.2}),L(.05,.28,[[0,240],[.3,760],[1,90]],{duty:.25,env:te,
g:.6})],{loud:.7}),feedback:()=>ct([L(0,.32,[[0,1250],[.7,1720],[1,1650]],{w:Lt,vib:[9,.3],env:[[0,0],[.45,1],[.7,.8],[1,0]]})],{loud:.4}),micdrop:()=>ct([L(0,.13,[[0,260],[1,60]],
{w:Lt,env:te,g:1.8}),L(0,.06,2600,{w:"noise",env:te,g:.7}),L(.5,.08,[[0,230],[1,80]],{w:Lt,env:te,g:.9}),L(.81,.06,[[0,210],[1,90]],{w:Lt,env:te,g:.5})],{loud:.8,echo:[.13,.2]}),referee:()=>ct(
[[0,.09],[.13,.34]].map(([a,t])=>[L(a,t,[[0,2450],[.15,2900],[1,2800]],{w:Lt,vib:[27,1.1],env:[[0,.3],[.1,1],[.85,.8],[1,0]]}),L(a,t,6200,{w:"noise",env:ce,g:.14})]),{loud:.62,echo:[
.09,.15]}),twang:()=>ct([L(0,.03,7e3,{w:"metal",env:te,g:.8}),L(.01,.42,[[0,1180],[.12,760],[1,590]],{w:Lt,vib:[19,1.5],env:te,g:1.2}),L(.01,.2,[[0,2360],[1,1300]],{duty:.25,vib:[19,
1.5],env:oe,g:.35}),L(.05,.16,[[0,2200],[.5,7600],[1,3400]],{w:"noise",env:ce,g:.35})],{loud:.65}),rolling:()=>ct([[0,.07,.145,.225,.315,.415,.525,.65].map((a,t)=>[L(a,.045,[[0,(t%
2?390:440)-12*t],[1,210]],{w:Lt,env:te}),L(a,.03,3200-150*t,{w:"noise",env:oe,g:.25})]),[.8,.9,.98,1.04,1.085,1.12].map((a,t)=>L(a,.04,[[0,t%2?620:540],[1,300]],{w:Lt,env:te,g:.9-.12*
t}))],{loud:.55}),cricket:()=>ct([0,.62].map(a=>[0,.05,.1].map(t=>L(a+t,.035,[[0,4100],[1,4350]],{w:Lt,env:ce}))),{loud:.42}),sting:()=>ct([L(0,.34,[[0,150],[.15,82],[1,52]],{w:Lt,
env:te,g:1.5}),L(0,.16,[[0,620],[.3,430],[1,330]],{w:Lt,env:te,g:.7}),L(0,.07,[[0,2400],[1,700]],{w:"noise",env:oe,g:.8})],{loud:.9}),magic:()=>ct([L(0,.2,[[0,260],[1,1560]],{duty:.25,
env:ce,g:.7}),L(.17,.12,[[0,8e3],[1,2600]],{w:"noise",env:oe,g:.5}),[84,91,88,96].map((a,t)=>L(.18+t*.055,.15,Ae(a),{w:Lt,env:oe}))],{loud:.6,echo:[.09,.22]}),drumroll:()=>ct([Array.
from({length:26},(a,t)=>L(t*.045,.05,2300+t%2*500,{w:"noise",env:te,g:.25+t*.022})),Array.from({length:13},(a,t)=>L(t*.09,.06,[[0,210],[1,150]],{w:Lt,env:te,g:.3+t*.03}))],{loud:.6}),
yellowcard:()=>ct([L(0,.09,Ae(67),{duty:.25,env:te}),L(.11,.34,Ae(63),{duty:.25,vib:[6,.25],env:te}),L(.11,.3,Ae(48),{w:Lt,env:te})],{loud:.6}),redcard:()=>ct([[[60,63,66],0,.16],[
[59,62,65],.2,.16],[[54,57,60],.4,.75]].map(([a,t,e])=>a.map(o=>L(t,e,Ae(o),{duty:.25,vib:e>.3?[5,.3]:[0,0],env:te,g:.6}))).concat([L(.4,.5,[[0,120],[1,40]],{w:Lt,env:te,g:1.8}),L(
.4,.4,5e3,{w:"noise",env:oe,g:.4})]),{loud:.75}),boo:()=>ct([0,1,2,3,4,5].map(a=>L(a*.05,1-a*.03,[[0,150+a*17],[.25,172+a*19],[1,118+a*14]],{w:Rf(160+a*17,[[330,130,1],[780,240,.4]],
.6),vib:[4+a*.6,.35],env:ce,g:.6})),{loud:.65,echo:[.07,.25]}),tada:()=>ct([[60,64,67,72].map(a=>L(0,.1,Ae(a),{duty:.25,env:te})),[65,69,72,77].map(a=>L(.14,.6,Ae(a),{duty:.25,vib:[
6,.2],env:te})),L(.14,.5,9e3,{w:"noise",env:oe,g:.5})],{loud:.75}),powerdown:()=>ct([L(0,1.3,[[0,520],[.25,430],[1,38]],{duty:.25,env:[[0,1],[.7,.8],[1,0]]}),L(.05,1.2,[[0,262],[1,
30]],{w:Lt,vib:[5,.8],env:te})],{loud:.7}),startup:()=>ct([_e(0,[[60,6],[67,6],[72,6],[76,6],[79,30]],{w:Lt,env:oe}),L(.4,.7,Ae(84),{duty:.125,env:oe,g:.4}),L(.4,.7,Ae(88),{duty:.125,
env:oe,g:.4})],{loud:.7,echo:[.14,.3]}),snooze:()=>ct([L(0,.42,[[0,88],[.6,112],[1,96]],{w:Lt,arp:[1,1.3],pace:2,env:ce,g:1.4}),L(.02,.4,[[0,900],[1,1500]],{w:"noise",env:ce,g:.3})],
{loud:.6}),crowd:()=>ct([L(0,1.7,[[0,1500],[.2,3600],[.6,3e3],[1,1400]],{w:"noise",env:ce,g:.9}),[0,1,2,3,4,5].map(a=>L(.05+a*.07,1.2-a*.08,[[0,330+47*a],[.3,520+61*a],[1,430+40*a]],
{duty:.25,vib:[7+a,.7],env:ce,g:.3})),[.2,.55,.95].map(a=>L(a,.16,[[0,1500],[1,2300]],{w:Lt,env:ce,g:.5}))],{loud:.7}),groan:()=>ct([L(0,1.1,[[0,1700],[1,600]],{w:"noise",env:ce,g:.5}),
[0,1,2,3,4].map(a=>L(a*.03,1.1,[[0,300+36*a],[.25,290+34*a],[1,170+22*a]],{duty:.25,vib:[5+a,.4],env:ce,g:.45}))],{loud:.65}),coin:()=>ct([_e(0,[[81,5],[88,18]],{env:oe,duty:.5})],
{loud:.7}),snailbell:()=>ct([[0,91],[.16,95],[.34,98]].map(([a,t])=>[L(a,.4,Ae(t),{w:Lt,env:oe}),L(a,.14,Ae(t+12),{duty:.25,env:oe,g:.25})]),{loud:.5,echo:[.15,.22]}),bundle:()=>ct(
[L(0,.2,[[0,150],[1,48]],{w:Lt,g:1.7,env:te}),L(0,.13,[[0,1500],[1,380]],{w:"noise",env:oe,g:.9}),L(.11,.06,1900,{w:"noise",env:ce,g:.3}),L(.17,.05,[[0,210],[1,120]],{w:Lt,env:te,g:.7})],
{loud:.8}),strain:()=>ct([[0,.09],[.1,.08],[.19,.07],[.27,.1]].map(([a,t],e)=>[L(a,t,[[0,230+45*e],[1,300+60*e]],{duty:.125,arp:[1,0],env:ce,g:.8}),L(a,t,2600+500*e,{w:"noise",env:ce,
g:.3})]),{loud:.42}),unknot:()=>ct([L(0,.03,7600,{w:"noise"}),L(.01,.13,[[0,1250],[1,300]],{duty:.5,env:oe,g:.8}),L(.03,.26,[[0,1600],[.4,6800],[1,2400]],{w:"noise",env:ce,g:.6}),L(
.02,.16,[[0,260],[1,520]],{w:Lt,env:te})],{loud:.75}),unfold:()=>ct([L(0,.2,[[0,1300],[.5,3600],[1,1500]],{w:"noise",env:ce}),L(.15,.09,[[0,900],[1,420]],{w:"noise",env:oe,g:.8}),L(
.15,.08,[[0,130],[1,70]],{w:Lt,env:te,g:.8})],{loud:.5}),dressed:()=>ct([L(0,.09,[[0,1800],[1,4200]],{w:"noise",env:ce,g:.7}),L(.07,.07,[[0,260],[1,170]],{w:Lt,env:te,g:1.2}),_e(.11,
[[83,4],[90,12]],{w:Lt,env:oe})],{loud:.6}),find1:()=>ct([_e(0,[[79,5],[84,14]],{w:Lt,env:oe,g:1.1})],{loud:.6,echo:[.12,.2]}),find2:()=>ct([_e(0,[[76,5],[79,5],[84,18]],{w:Lt,env:oe,
g:1.1}),L(.17,.25,Ae(91),{duty:.25,env:oe,g:.3})],{loud:.62,echo:[.12,.22]}),find3:()=>ct([_e(0,[[72,5],[76,5],[79,5],[84,8],[88,22]],{duty:.25}),_e(0,[[60,15],[67,30]],{w:Lt,g:1.1}),
[96,100,103].map((a,t)=>L(.42+t*.07,.16,Ae(a),{w:Lt,env:oe,g:.5}))],{loud:.68,echo:[.13,.25]}),find4:()=>ct([_e(0,[[67,5],[72,5],[76,5],[79,8],[76,5],[79,5],[84,32]],{duty:.25,vib:[
6,.15]}),_e(0,[[55,15],[60,18],[64,32]],{w:Lt,g:1.2}),[76,79].map(a=>L(.55,.55,Ae(a),{duty:.125,env:oe,g:.4})),[96,100,103,108].map((a,t)=>L(.62+t*.07,.18,Ae(a),{w:Lt,env:oe,g:.5}))],
{loud:.74,echo:[.14,.28]}),find5:()=>ct([L(0,.3,[[0,3200],[.2,8800],[1,3e3]],{w:"noise",env:oe,g:.4}),L(0,.4,[[0,120],[1,48]],{w:Lt,env:te,g:1.5}),_e(0,[[72,6],[null,1],[72,4],[72,
4],[79,15],[77,5],[76,5],[74,5],[84,46]],{duty:.25,vib:[6,.15]}),_e(0,[[60,15],[64,15],[65,8],[67,7],[72,46]],{w:Lt,g:1.3}),[76,79].map(a=>L(.76,.75,Ae(a),{duty:.125,env:oe,g:.45})),
[96,100,103,108,112,115].map((a,t)=>L(.84+t*.065,.2,Ae(a),{w:Lt,env:oe,g:.5}))],{loud:.82,echo:[.15,.3]}),hop:()=>ct([L(0,.17,[[0,210],[.3,260],[1,620]],{duty:.25,env:te})],{loud:.65}),
thump:()=>ct([L(0,.17,[[0,190],[1,45]],{w:Lt,g:1.6,env:te}),L(0,.1,[[0,2400],[1,500]],{w:"noise",env:oe})],{loud:.85}),knock:()=>ct([L(0,.06,[[0,420],[1,210]],{w:Lt,g:1.5,env:oe}),
L(0,.02,5200,{w:"metal",g:.5})],{loud:.75}),pop:()=>ct([L(0,.03,9e3,{w:"noise"}),L(.02,.09,[[0,900],[1,260]],{duty:.5,env:oe,g:.7})],{loud:.75}),gulp:()=>ct([L(0,.1,[[0,300],[1,130]],
{w:Lt}),L(.12,.1,[[0,150],[1,420]],{w:Lt,env:te})],{loud:.75}),splash:()=>ct([L(0,.34,[[0,9e3],[.25,4200],[1,1300]],{w:"noise",env:oe}),[0,1,2].map(a=>L(.1+a*.07,.05,[[0,500+170*a],
[1,1e3+260*a]],{w:Lt,g:.7}))],{loud:.7}),flap:()=>ct([0,1,2].map(a=>L(a*.13,.09,[[0,900],[.5,2600],[1,1e3]],{w:"noise",env:ce})),{loud:.5}),whoosh:()=>ct([L(0,.36,[[0,700],[.6,5200],
[1,1500]],{w:"noise",env:ce})],{loud:.5}),tummy:()=>ct([[1,1],[4,.45]].map(([a,t])=>L(0,.7,[[0,70*a],[.25,104*a],[.5,66*a],[.75,116*a],[1,72*a]],{w:Lt,arp:[1,1.19],pace:2,env:[[0,.5],
[.3,1],[.8,.9],[1,.1]],g:t})),{loud:.95}),levelup:()=>ct([_e(0,[[67,5],[71,5],[74,5],[79,5],[83,5],[86,22]],{duty:.25}),_e(0,[[55,15],[62,10],[67,22]],{w:Lt,g:1.2})],{loud:.85}),fanfare:()=>ct(
[_e(0,[[72,6],[null,1],[72,4],[null,1],[72,4],[76,9],[79,24]],{duty:.25}),_e(0,[[60,7],[null,9],[64,9],[60,24]],{w:Lt,g:1.2})],{loud:.8}),step:()=>ct([L(0,.04,[[0,300],[1,140]],{w:Lt,
env:te}),L(0,.03,[[0,900],[1,600]],{w:Lt,env:oe,g:.5})],{loud:.5}),patter:()=>ct([0,.09,.18,.27].flatMap((a,t)=>[L(a,.05,[[0,t%2?420:360],[1,150]],{w:Lt,g:1.3,env:te}),L(a,.03,2600,
{w:"noise",g:.5,env:oe})]),{loud:.6}),gallop:()=>ct([0,.1,.24].map((a,t)=>L(a,.09,[[0,t>1?230:190],[1,60]],{w:Lt,g:t>1?1.6:1.2,env:te})).concat([0,.1,.24].map(a=>L(a,.05,[[0,760],[
1,480]],{w:Lt,g:.7,env:oe})),[0,.1,.24].map(a=>L(a,.03,2300,{w:"noise",g:.8,env:oe}))),{loud:.7}),key:()=>ct([L(0,.02,5200,{w:"metal",env:oe}),L(0,.03,[[0,900],[1,500]],{duty:.25,g:.3})],
{loud:.6}),keys:()=>ct([0,.09,.15,.26,.33].map((a,t)=>L(a,.02,4300+500*(t*3%4),{w:"metal",env:oe})),{loud:.4}),scribble:()=>ct([0,.1,.2,.31].map((a,t)=>L(a,.07,t%2?[[0,5200],[1,8e3]]:
[[0,8e3],[1,5e3]],{w:"noise",env:ce})),{loud:.42}),page:()=>ct([L(0,.16,[[0,3e3],[.6,9e3],[1,5e3]],{w:"noise",env:ce}),L(.15,.03,2600,{w:"noise",env:oe})],{loud:.55}),rustle:()=>ct(
[0,.07,.17,.25].map((a,t)=>L(a,.06,3200+1400*(t%3),{w:"noise",env:ce})),{loud:.5}),snore:()=>ct([L(0,.75,[[0,700],[.7,1500],[1,900]],{w:"noise",env:ce,g:.5}),L(0,.7,[[0,131],[.6,185],
[1,165]],{w:Lt,env:ce}),L(.85,.5,[[0,1500],[1,700]],{w:"noise",env:ce,g:.4})],{loud:.45}),camera:()=>ct([L(0,.025,7e3,{w:"metal",env:oe}),L(.07,.05,[[0,9e3],[1,3e3]],{w:"noise",env:oe}),
L(.2,.22,[[0,1500],[1,4200]],{duty:.125,env:oe,g:.35})],{loud:.7}),bell:()=>ct([L(0,.5,Ae(88),{w:Lt,env:oe}),L(0,.3,Ae(100),{duty:.25,env:oe,g:.3})],{loud:.55,echo:[.16,.25]}),gong:()=>ct(
[L(0,1.1,[[0,224],[1,214]],{w:Lt,vib:[5,.2],env:oe,g:1.2}),L(0,.8,[[0,604],[1,590]],{w:Lt,env:oe,g:.35}),L(0,.12,900,{w:"metal",env:te,g:.4})],{loud:.7,echo:[.21,.3]}),twinkle:()=>ct(
[91,95,98,103].map((a,t)=>L(t*.07,.12,Ae(a),{duty:.5,env:oe,g:.8})),{loud:.45,echo:[.13,.35]}),tick:()=>ct([L(0,.02,1800,{duty:.5}),L(.25,.02,1350,{duty:.5})],{loud:.35}),crackle:()=>ct(
[0,.06,.19,.24,.41,.52].map((a,t)=>L(a,.03,2400+1300*(t*2%5),{w:"noise",env:oe,g:1-t%3*.25})),{loud:.4}),crumble:()=>ct([0,.05,.12,.2,.29,.4].flatMap((a,t)=>[L(a,.07,2200-t*260,{w:"\
noise",env:oe}),L(a,.06,[[0,210-t*16],[1,90]],{w:Lt,g:1.2})]),{loud:.8}),crack:()=>ct([0,.05].map((a,t)=>L(a,.05,8e3-t*3500,{w:"noise",env:te})).concat(L(.01,.05,[[0,500],[1,180]],
{w:Lt})),{loud:.7}),boom:()=>ct([L(0,.9,[[0,5e3],[.15,1300],[1,200]],{w:"noise",env:oe,g:1.2}),L(0,.5,[[0,130],[1,32]],{w:Lt,g:1.6,env:te})],{loud:1}),clink:()=>ct([L(0,.13,2350,{duty:.5,
env:oe}),L(.03,.16,3130,{duty:.25,env:oe,g:.6})],{loud:.5}),clang:()=>ct([L(0,.35,1500,{w:"metal",env:oe}),L(0,.3,[[0,740],[1,730]],{duty:.125,env:oe,g:.8})],{loud:.7,echo:[.12,.2]}),
drip:()=>ct([L(0,.07,[[0,620],[1,1500]],{w:Lt,env:te})],{loud:.45,echo:[.15,.3]}),bubbles:()=>ct([0,.09,.21,.29].map((a,t)=>L(a,.06,[[0,380+130*(t*3%4)],[1,900+200*(t*3%4)]],{w:Lt,
env:te})),{loud:.5}),waves:()=>ct([L(0,1.2,[[0,1400],[.45,5200],[1,1100]],{w:"noise",env:ce})],{loud:.4}),wind:()=>ct([L(0,1.1,[[0,900],[.3,2300],[.6,1500],[.8,2600],[1,800]],{w:"n\
oise",env:ce})],{loud:.4}),engine:()=>ct([...[0,.13,.25,.36,.47,.58].map((a,t)=>L(a,.09,[[0,1500-60*t],[1,700]],{w:"noise",env:te,g:.8})),...[0,.13,.25,.36,.47,.58].map(a=>L(a,.1,[
[0,210],[1,120]],{w:Lt,env:te,g:1.2}))],{loud:.55}),whirr:()=>ct([L(0,.75,[[0,330],[.25,620],[.8,660],[1,390]],{w:Lt,env:ce}),L(0,.75,[[0,660],[.25,1240],[.8,1320],[1,780]],{w:Lt,env:ce,
g:.3}),L(0,.75,[[0,2200],[.3,4200],[1,2400]],{w:"noise",env:ce,g:.3})],{loud:.36}),boing:()=>ct([L(0,.4,[[0,180],[.12,520],[.3,260],[.5,430],[.75,300],[1,360]],{duty:.25,env:te})],
{loud:.6}),whistle:()=>ct([L(0,.18,[[0,1100],[1,1900]],{w:Lt}),L(.22,.32,[[0,1900],[.3,2100],[1,1250]],{w:Lt,env:te})],{loud:.5}),slide:()=>ct([L(0,.6,[[0,1500],[1,240]],{w:Lt,env:te})],
{loud:.55}),drum:()=>ct([0,.16,.24,.4].map((a,t)=>L(a,.1,[[0,t%3?260:170],[1,60]],{w:Lt,g:1.4,env:te})).concat([.08,.32].map(a=>L(a,.04,9e3,{w:"noise",env:oe,g:.5}))),{loud:.7}),saber:()=>ct(
[...[1,1.012].map(a=>L(0,.6,[[0,165*a],[.3,330*a],[.7,220*a],[1,233*a]],{w:Lt,env:ce})),L(0,.6,[[0,330],[.3,660],[.7,440],[1,466]],{duty:.5,env:ce,g:.18}),L(0,.3,[[0,2e3],[1,7e3]],
{w:"noise",g:.2,env:ce})],{loud:.55}),laser:()=>ct([L(0,.26,[[0,2600],[1,260]],{duty:.25,env:te})],{loud:.5}),creak:()=>ct([L(0,.6,[[0,430],[.35,700],[.55,590],[1,930]],{w:Lt,vib:[
7,.5],env:ce}),L(0,.6,[[0,860],[.35,1400],[.55,1180],[1,1860]],{w:Lt,vib:[7,.5],env:ce,g:.25}),L(0,.05,1900,{w:"noise",env:te,g:.35})],{loud:.34}),snow:()=>ct([0,.05,.1].map((a,t)=>L(
a,.07,1500+500*t,{w:"noise",env:oe})),{loud:.45}),ice:()=>ct([L(0,.5,[[0,5e3],[.5,8500],[1,4e3]],{w:"noise",env:ce,g:.6}),L(.05,.3,[[0,1900],[1,2300]],{duty:.125,env:ce,g:.2})],{loud:.65}),
fire:()=>ct([L(0,.8,[[0,700],[.2,2400],[1,900]],{w:"noise",vib:[9,2],env:oe})],{loud:.6}),splat:()=>ct([L(0,.14,[[0,2600],[1,500]],{w:"noise",env:oe}),L(.02,.14,[[0,380],[1,90]],{w:Lt,
env:te})],{loud:.7}),squeak:()=>ct([L(0,.09,[[0,1300],[1,2300]],{duty:.5}),L(.12,.09,[[0,2200],[1,1300]],{duty:.5,env:te})],{loud:.45}),ufo:()=>ct([L(0,1,[[0,620],[1,760]],{w:Lt,vib:[
7,3.5],env:ce})],{loud:.5,echo:[.17,.3]}),organ:()=>ct([[45,57,60,64],[44,56,59,64]].flatMap((a,t)=>a.map(e=>L(t*.4,t?.7:.38,Ae(e+12),{duty:.5,env:te,g:.6}))),{loud:.75,echo:[.18,.3]}),
suspense:()=>ct([_e(0,[[57,10],[60,10],[58,10],[63,26]],{w:Lt,g:1.2}),_e(0,[[69,10],[72,10],[70,10],[75,26]],{duty:.5,g:.16})],{loud:.6,echo:[.2,.3]}),waltz:()=>ct([_e(0,[[76,12],[
79,6],[83,12],[81,6],[79,18]],{duty:.5}),_e(0,[[52,6],[64,6],[64,6],[50,6],[62,6],[62,24]],{w:Lt})],{loud:.55}),riff:()=>ct([_e(0,[[64,6],[67,6],[null,3],[69,6],[67,3],[72,14]],{duty:.25}),
_e(0,[[40,9],[40,6],[45,9],[43,14]],{w:Lt,g:1.4})],{loud:.6}),ditty:()=>ct([_e(0,[[72,9],[74,5],[76,9],[81,5],[79,14],[76,5],[77,9],[74,5],[72,9],[71,5],[72,30]],{w:Lt,vib:[6,.25],
g:1.2}),_e(0,[48,60,53,57,55,59,48].map(a=>[a,14]),{duty:.125,g:.4})],{loud:.6}),funk:()=>ct([_e(0,[[41,7],[null,7],[41,4],[44,7],[46,7],[null,5],[41,5],[51,7],[48,7],[null,4],[46,
5],[41,24]],{w:Lt,g:1.6}),...[0,.47,.93,1.4].map((a,t)=>t%2?L(a,.12,3200,{w:"noise",env:te,g:.7}):L(a,.12,[[0,180],[1,45]],{w:Lt,env:te,g:1.6})),L(.7,.07,Ae(75),{duty:.25,arp:[1,1.2,
1.5]}),L(1.17,.07,Ae(75),{duty:.25,arp:[1,1.2,1.5]})],{loud:.75}),techno:()=>ct([...[0,1,2,3,4,5].map(a=>L(a*.44,.13,[[0,190],[1,42]],{w:Lt,env:te,g:1.7})),...[0,1,2,3,4,5].map(a=>L(
a*.44+.22,.05,9e3,{w:"noise",env:te,g:.4})),...[57,57,60,57,64,57,62,60,57,57,60,57,67,64,62,60,57,57,60,57,64,69].map((a,t)=>L(t*.11,.09,Ae(a),{duty:.25,env:te,g:.7}))],{loud:.7}),
surfrock:()=>ct([_e(0,[[64,5],[64,5],[67,5],[67,5],[71,5],[71,5],[74,5],[74,5],[73,5],[73,5],[69,5],[69,5],[71,28]],{duty:.125,vib:[9,.3]}),_e(0,[[40,10],[47,10],[43,10],[47,10],[45,
10],[45,10],[40,28]],{w:Lt,g:1.4})],{loud:.65,echo:[.14,.3]}),moo:()=>ct([L(0,.9,[[0,196],[.2,247],[.7,233],[1,165]],{w:Rf(233,[[420,180,1],[900,260,.3]],.9),vib:[5,.25],env:ce})],
{loud:.6}),baa:()=>ct([L(0,.6,[[0,360],[.2,420],[1,350]],{duty:.125,vib:[9,1.2],env:te})],{loud:.5}),lullaby:()=>ct([_e(0,[[79,12],[76,12],[74,12],[72,26]],{w:Lt})],{loud:.45,echo:[
.2,.35]}),strings:()=>ct([L(0,.5,Ae(69),{duty:.5,vib:[6,.4],env:ce}),L(.42,.5,Ae(68),{duty:.5,vib:[6,.4],env:ce}),L(.84,.9,Ae(64),{duty:.5,vib:[6,.4],env:ce})],{loud:.5,echo:[.17,.25]}),
heroic:()=>ct([_e(0,[[67,8],[64,5],[69,8],[71,5],[76,33]],{duty:.25}),_e(0,[[48,16],[55,13],[60,30]],{w:Lt,g:1.2})],{loud:.7,echo:[.15,.2]}),west:()=>ct([_e(0,[[76,10],[83,5],[81,5],
[78,10],[71,26]],{w:Lt,vib:[6,.3]})],{loud:.55,echo:[.24,.45]}),bleeps:()=>ct([_e(0,[[72,4],[79,4],[76,4],[84,8]],{duty:.5})],{loud:.45}),lose:()=>ct([_e(0,[[71,7],[67,7],[64,7],[59,
20]],{duty:.5})],{loud:.55}),aww:()=>ct([_e(0,[[62,14],[61,14],[60,14]],{duty:.25,vib:[5,.2]}),L(.7,.7,[[0,Ae(59)],[1,Ae(56)]],{duty:.25,vib:[7,.8],env:te})],{loud:.55}),woof:()=>ct(
[0,.2].flatMap(a=>[L(a,.13,[[0,190],[.25,340],[1,120]],{duty:.25,arp:[1,1.06],env:te}),L(a,.09,[[0,1500],[1,600]],{w:"noise",env:oe,g:.6})]),{loud:.65}),yip:()=>ct([L(0,.11,[[0,620],
[.4,1500],[1,900]],{duty:.5,env:te}),L(.1,.12,[[0,900],[.3,1250],[1,700]],{duty:.25,env:te,g:.5})],{loud:.55}),pant:()=>ct([L(0,.12,[[0,1100],[1,2100]],{w:"noise",env:ce})],{loud:.28}),
slurp:()=>ct([L(0,.4,[[0,900],[.8,3800],[1,5200]],{w:"noise",arp:[1,.6],env:ce}),L(.04,.4,[[0,190],[.7,420],[1,900]],{w:Lt,vib:[22,2],env:ce,g:.9})],{loud:.5}),sniff:()=>ct([0,.16].
map(a=>L(a,.1,[[0,2600],[1,5600]],{w:"noise",env:ce})),{loud:.36}),whine:()=>ct([L(0,.42,[[0,620],[.3,940],[.6,860],[1,540]],{w:Lt,vib:[9,.35],env:ce}),L(0,.42,[[0,1240],[.3,1880],
[.6,1720],[1,1080]],{duty:.25,vib:[9,.35],env:ce,g:.16})],{loud:.55}),huh:()=>ct([L(0,.26,[[0,430],[.4,460],[1,860]],{w:Lt,env:ce}),L(0,.26,[[0,860],[.4,920],[1,1720]],{duty:.25,env:ce,
g:.16})],{loud:.55}),paws:()=>ct([0,.04,.16,.2].map((a,t)=>[L(a,.08,[[0,t>1?175:150],[1,52]],{w:Lt,env:te,g:t>1?1:1.3}),L(a,.035,[[0,1300],[1,500]],{w:"noise",env:oe,g:.3})]),{loud:.6}),
snap:()=>ct([L(0,.03,4200,{w:"noise",env:oe,g:.6}),L(.015,.07,[[0,760],[1,150]],{w:Lt,env:te,g:1.5})],{loud:.7}),clatter:()=>ct([[0,1],[.13,.6],[.21,.35]].map(([a,t],e)=>[L(a,.07,[
[0,520-60*e],[1,240]],{w:Lt,env:oe,g:1.4*t}),L(a,.02,3800,{w:"metal",g:.35*t})]).concat([[L(.01,.2,2350,{duty:.25,env:oe,g:.3})]]),{loud:.65}),scrape:()=>ct([L(0,.4,[[0,900],[.5,1500],
[1,800]],{w:"metal",arp:[1,.8],env:ce})],{loud:.4}),buzz:()=>ct([L(0,.5,[[0,370],[.5,440],[1,350]],{w:Lt,vib:[7,.6],env:ce}),L(.03,.44,[[0,745],[.5,884],[1,704]],{w:Lt,vib:[7,.6],env:ce,
g:.25})],{loud:.36}),horn:()=>ct([L(0,.16,392,{duty:.25}),L(0,.16,494,{duty:.25}),L(.22,.3,392,{duty:.25,env:te}),L(.22,.3,494,{duty:.25,env:te})],{loud:.65})},Qu=12,h8=1500,f8=6e4,
k8=4,Af=4,Xu=[.6,.4,.25,.12],Zu=[1,.8,.6,.45,.35],d8=[1,.75,.55,.4],u8=15e3,w8=["groove"],Ju=2.4,p8=.8,qu=a=>p8*(S(a,0,W0)/W0)**1.6,iw=4,y8=a=>{let t=Math.abs(a);return t<=.6?a:Math.
sign(a)*(.6+.37*Math.tanh((t-.6)/.37))},m8=Float32Array.from({length:8193},(a,t)=>y8((t/4096-1)*iw)),tw=(a,t)=>a[Math.min(t,a.length-1)],Oc=a=>!!(a.scene||a.cast||a.part),sw=(a,t)=>t===
"pace"||t===a.hang?.walk?.id||Object.values(a.moves||{}).some(e=>e.id===t);function b8(a,t,e,o,i=1/0){let s=a.sounds?.cues[t],r=s||a.sounds?.soft?.[t],n=s?2:4,c=a.sounds?.ends?.[t];
if(!r&&!c)return[];let h=a.intro(t),l=a.outro(t),f=a.total(t)-h-l,k=[],d=i-l,{bag:u}=a.sounds;for(let w=e;(c||u)&&w<=o;w++){let p;w<h?p=c?.first?c.first[w]:h>=Qu&&u?.first?.[w]:w>=
d&&(p=c?.last?c.last[w-d]:l>=Qu&&u?.last?.[i-w]),p&&k.push(p)}for(let w=Math.max(h,e);r&&w<=o&&w<d;w++){let p=Math.floor((w-h)/f),m=r[(w-h)%f],y=sw(a,t)&&a.sounds.calls?.includes(m);
m&&(a.anims[t].once?!p:y||p<k8||p%n===0)&&k.push(m)}return k}var ew={giggle:[[0,.08,0],[.11,.08,4],[.22,.08,0],[.33,.08,5],[.44,.14,2]],squeak:[[0,.06,7],[.07,.12,14]]},g8=({sing:a=Qr,
tone:t=60}={},e)=>ew[e]&&(o=>o.mix(ew[e].flatMap(([i,s,r])=>[a(o,t+r,s)].flat(3).map(n=>({...n,at:n.at+i}))))),ir=({id:a,sounds:t})=>t?.key||a,Sf=new Map,M8=a=>{let{id:t,sounds:e}=a,
o=ir(a);return Sf.has(o)||Sf.set(o,()=>gh(ct(bh(hn,e?.plays||t,!1,e?.sing||Qr),{loud:.7}),Za)),Sf.get(o)},x8=(a,t)=>(t==="part"&&a.id?M8(a):0)||a.sounds?.make?.[t]||a.id&&g8(a.sounds,
t)||ow[t],Bf=(a=0)=>new Promise(t=>Q(t,a)),sr=class{constructor(t,{Context:e=globalThis.AudioContext||globalThis.webkitAudioContext,time:o=()=>performance.now()}={}){Object.assign(
this,{world:t,Context:e,time:o,ready:new Map,last:new Map,muted:new Set,ways:new WeakMap,music:new WeakMap,out:null,tune:null}),this.voices=[],this.pressed=-1/0}get on(){return!!this.
Context&&this.world.settings.on!==!1&&this.world.settings.sound&&this.world.settings.volume>0}get may(){return this.free||=this.out?.state==="running",this.touched||!!globalThis.navigator?.
userActivation?.hasBeenActive||this.free}probe(){if(!(this.probed||this.may)&&(this.probed=!0,globalThis.navigator?.getAutoplayPolicy?.("audiocontext")!=="disallowed"))try{this.out||=
new this.Context}catch{this.Context=null}}touch(t){t?.isTrusted!==!1&&(this.touched=!0,t&&t.type!=="keydown"&&(this.pressed=this.time()),this.on&&this.wake())}get clicked(){return this.
time()-this.pressed<250}quiet(t){let{heard:e}=this.world;return this.world.calm(t?.answers)||nt.hidden||!((e?e():nt.hasFocus())||t?.answers)}frames(t,e,o){if(!this.on)return;let{player:i}=t,
s=this.tune;if(s?.pet===t&&(s.id!==i.id||this.quiet(t))&&this.end(.08),s?.pet===t&&(s.seen=this.time()),this.settle(t),this.resume(t),t.jumps===i.id||i.id===t.pack.moves?.sneak?.id&&
!Oc(t)&&!t.answers)return;let{pack:r}=t,n=r.total(i.id)-r.intro(i.id)-r.outro(i.id),c=r.anims[i.id].once?0:Math.max(0,Math.floor((o-r.intro(i.id))/n)),h=sw(r,i.id)&&this.under(t);for(let l of b8(
r,i.id,Math.max(e,o-4),o,i.on?1/0:i.length))this.cue(t,l,h&&r.sounds.calls?.includes(l)?this.calling(t):h||l==="step"?this.tread(t):t.answers||Oc(t)?1:tw(d8,c))}under(t){let e=this.
time(),o=this.ways.get(t);return(!o||e-o.t>u8)&&this.ways.set(t,o={n:0}),o.t=e,o}tread(t){let e=this.under(t).n++,o=t.answers?1:1+.25*Math.max(0,this.world.pets.length-1);return t.
answers||Oc(t)?tw(Zu,e)/o:(e&&t.player.id===t.pack.moves?.run?.id?0:Xu[e]||0)/o}calling(t){return(t.answers||Oc(t)?Zu[1]:Xu[0])/(t.answers?1:1+.25*Math.max(0,this.world.pets.length-
1))}settle(t){let{id:e}=t.player,o=this.packing(t);for(let i of this.voices)i.pet===t&&this.leave(i,i.id!==e?.35:o&&!i.packing?.8:1/0);o&&this.tune?.pet===t&&this.tune.id===e&&this.
leave(this.tune,.2)}packing({pack:t,player:{id:e,f:o,on:i,length:s=t.total(e)}}){let r=i?0:t.outro(e);return r>0&&o+1>=s-r}resume(t){let e=this.music.get(t);e&&(e.id!==t.player.id?
this.music.delete(t):!this.tune&&!this.song&&this.lasts(t)&&this.cue(t,e.name))}leave(t,e){t.left||!(t.over-t.c.currentTime>e)||(t.left=!0,t===this.tune&&(this.tune=null),this.fade(
t,.12))}obey(){let t=this.silent;this.silent=!this.on||!!this.world.calm(!0)||nt.hidden,this.silent&&t===!1&&this.hush()}cut(t){for(let e of this.voices)e.scene===t&&this.leave(e,.2)}cue(t,e,o=1){
if(!this.on||this.sings(t)||!this.may||this.quiet(t))return;let{pack:i,player:s}=t,{soft:r}=i.sounds||{},n=t.answers,c=[...i.states.idle,...i.states.quiet||[]].includes(s.id),h=this.
ready.get(`${ir(i)} ${e}`)?.duration>Ju;h&&this.world.hears&&w8.includes(e)||!n&&(c&&r?.[s.id]||!h&&this.voices.length>=Af-1)||this.play(i,e,this.side(t),{loud:r?.[s.id]&&!n?.65:1,
ease:o,pet:t})&&this.speaks(t,e)}effect(t,{x:e,by:o,loud:i=.7,pitch:s,asked:r=o?.answers,scene:n}={}){let c=this.time(),h=o?`${o.pack.id} ${t}`:t;if(!this.on||!this.may||this.quiet(
{answers:r})||c-(this.last.get(h)??-1e9)<90||this.voices.length>=Af&&!r)return;this.last.set(h,c),this.play(o?.pack||{id:""},t,o||e!==void 0?this.side({x:e??o.x}):0,{loud:i,pitch:s,
scene:n})&&o&&this.speaks(o,t)}speaks(t,e){let o=t.pack.sounds?.mouth?.[e];o&&(t.voice={at:performance.now(),beats:o},this.world.wake?.())}enter(t,e){this.end(),this.music=new WeakMap,
this.effect("scratch",{x:t.x,loud:.9,asked:e});let o=t.pack.sounds?.enters||`enter-${t.pack.id}`;Q(()=>this.effect(ow[o]?o:"fanfare",{x:t.x,loud:.8,asked:e}),380)}small(t){let e=this.
time(),{pack:o}=t.pet,i=o.sounds?.little;if(!i||this.sings(t.pet)||!this.on||!this.may||this.quiet(t.pet))return;let s=Math.max(e,this.chatter||0);if(s-e>600)return;this.chatter=s+
150;let r=()=>this.on&&!this.quiet(t.pet)&&this.play(o,i,this.side(t),{pitch:.88+t.look%5*.09,loud:.8});s>e?Q(r,s-e):r()}stage(t,e){let o=t.createGain(),i=()=>this.on&&!this.quiet(
{answers:!0})?qu(this.world.settings.volume)*e:0,s=bt(()=>{o.gain.setTargetAtTime(i(),t.currentTime,.08),this.ears()},200);return o.gain.value=i(),o.connect(this.desk(t)),rt(this.nap),
{add:(c,{loud:h=1,side:l=0,loop:f=!1,at:k=0}={})=>{let d=t.createBufferSource(),u=t.createGain(),w=t.createStereoPanner?.();return Object.assign(d,{buffer:c,loop:f}),u.gain.value=h,
w&&(w.pan.value=l),d.connect(u),(w?u.connect(w):u).connect(o),d.start(k),Object.assign(d,{loud:u.gain})},end:()=>{gt(s),o.gain.setTargetAtTime(0,t.currentTime,.1),t===this.out&&this.
wake()}}}async clear(t,e){if(this.song?.stop(),!this.on||!this.may||!t.pets.size)return null;this.song=t,this.hush();let o=this.wake();o&&await e(o);for(let i=0;o&&o.state!=="runni\
ng"&&i<20;i++)await Bf(50);return this.song!==t?null:o&&o===this.out&&!this.world.gone?o:(this.song=null,null)}async sing(t){let e=_h(t.map(f=>f.pack.id),Object.fromEntries(t.map(f=>[
f.pack.id,f.pack.sounds?.tone]))),o={pets:new Set(t),stop(){}},i=[],s=await this.clear(o,async f=>{for(let k of t){let{notes:d,loud:u}=e.get(k.pack.id)||{notes:[]},w=k.pack.sounds?.
sing||Qr;for(let{at:p,d:m,n:y}of d){let b=`${ir(k.pack)} sings ${y} ${m.toFixed(3)}`;this.ready.has(b)||(this.ready.set(b,this.buffer(f,ct(w(hn,y,m),{loud:.8}))),await Bf()),i.push(
{at:p,buffer:this.ready.get(b),loud:u,side:this.side(k)})}}});if(!s)return{stop(){}};let{add:r,end:n}=this.stage(s,1/(1+.16*(e.size-1))),c=s.currentTime+.05,h=i.map(({at:f,buffer:k,
loud:d,side:u})=>r(k,{loud:d,side:u,at:c+f})),l=Q(()=>o.stop(),Math.max(...i.map(f=>f.at+f.buffer.duration))*1e3+200);return o.stop=()=>{if(this.song===o){this.song=null,rt(l),n();
for(let f of h)f.stop(s.currentTime+.6)}},o}async jam(t){let e={join(){},rest(){},again(){},stop(){}},o={...e,pets:new Set(t)},i=t.map(d=>d.pack.sounds?.plays||d.pack.id),s=i.indexOf(
Jk(i)),r=[],n=new Map,c=await this.clear(o,async d=>{o.pets.clear();for(let[u,w]of t.entries()){let{sounds:p}=w.pack,m=u===s,y=`${ir(w.pack)} in the band ${m}`;if(!this.ready.has(y)){
let b=ct(bh(hn,i[u],m,p?.sing||Qr),{loud:.8});this.ready.set(y,this.buffer(d,gh(b,Za))),await Bf()}r.push(y),n.set(w,{x:this.ready.get(y),loud:qk(i[u],m,i.some(F0))})}});if(!c)return e;
let{add:h,end:l}=this.stage(c,1/(1+.14*(t.length-1))),f=()=>Math.max(k,c.currentTime),k;return o.again=()=>{if(this.song===o){k=c.currentTime+.05,o.pets.clear();for(let[d,u]of n)u.
play?.stop(k),u.play=h(u.x,{loud:0,side:this.side(d),loop:!0,at:k})}},o.again(),o.join=d=>{let u=n.get(d);!u||this.song!==o||o.pets.has(d)||(o.pets.add(d),u.play.loud.setTargetAtTime(
u.loud,k+Math.ceil((f()-k)/.5-.1)*.5,.004))},o.rest=d=>{o.pets.delete(d)&&n.get(d).play.loud.setTargetAtTime(0,c.currentTime,.02)},o.stop=()=>{if(this.song===o){this.song=null,l();
for(let{play:d}of n.values())d.stop(c.currentTime+.6);for(let d of r)this.ready.delete(d)}},o}score(t,{loud:e=.7,loop:o=!1,asked:i}={}){let s={stop(){},slow(){}};if(this.song||!this.
on||!this.may||this.quiet({answers:i}))return s;let r=this.samples({id:""},t),n=r&&this.wake();if(!n)return s;this.end(),this.music=new WeakMap;let{add:c,end:h}=this.stage(n,e),l=c(
r,{loop:o}),f={name:t},k=(d=!1)=>{f.over||(f.over=!0,this.tune===f&&(this.tune=null),h(),d&&l.loud.setTargetAtTime(0,n.currentTime,.006),l.stop(n.currentTime+(d?.05:.5)))};return f.
quit=k,l.onended=()=>k(),this.tune=f,{stop:k,slow:(d,u)=>l.playbackRate.setTargetAtTime(d,n.currentTime,u/3)}}sings(t){return!!(this.song?.pets.has(t)||this.muted.has(t)||t.hushed)}desk(t){
if(this.table?.c===t)return this.ears(),this.table.into;let e=t.createGain(),o=t.createWaveShaper?.();return o?(e.gain.value=1/iw,o.curve=m8,e.connect(o).connect(t.destination)):e.
connect(t.destination),this.table={c:t,into:e},this.ears(),e}ears(){let t=this.table?.into,e=this.world.settings.ears==="single"?1:2;!t||t.channelCount===e||(t.channelCount=e,t.channelCountMode=
"explicit")}side(t){let e=this.world.layer?.clientWidth;return e?S(t.x/e*2-1,-1,1)*.5:0}lasts(t){let e=t.player,o=e.length-(e.on?0:t.pack.outro(e.id))-e.f;return!t.gone&&!t.pack.anims[e.
id].once&&o/(t.pack.fps(e.id)*e.rate)>=1}goes({pet:t,id:e,seen:o}){return t?.player.id===e&&this.time()-o<=500&&this.lasts(t)}play(t,e,o=0,{pitch:i=1,loud:s=1,ease:r=1,pet:n,scene:c}={}){
if(!this.on)return 0;let h=this.samples(t,e),l=h?.duration>Ju;l||(s*=r);let f=h&&s>0&&this.wake();if(!f)return 0;let k=this.tune;if(l&&this.song||l&&k&&(k.pet===n?k.name===e:!n?.answers))
return 0;if(l)this.end();else for(;this.voices.length>=Af;)this.fade(this.voices.shift());if(f.state!=="running")for(let m of this.voices.splice(0))m.gain.disconnect?.();let d=f.createBufferSource(),
u=f.createGain(),w=f.createStereoPanner?.(),p={from:d,gain:u,c:f,packing:!!n&&this.packing(n)};return d.buffer=h,d.playbackRate.value=i*(l?1:.96+Math.random()*.08),u.gain.value=s*qu(
this.world.settings.volume)/(1+this.voices.length*.3),w&&(w.pan.value=o),d.connect(u),(w?u.connect(w):u).connect(this.desk(f)),l&&n&&this.music.set(n,{id:n.player.id,name:e}),l?this.
tune=Object.assign(p,{pet:n,name:e,id:n?.player.id,seen:this.time()}):this.voices.push(Object.assign(p,{pet:n,id:n?.player.id,scene:c})),d.onended=()=>{let m=this.tune===p;m&&(this.
tune=null),this.voices=this.voices.filter(y=>y!==p),m&&this.goes(p)&&this.cue(n,e)},p.over=f.currentTime+h.duration/d.playbackRate.value,d.start(),p.late=f.state!=="running"&&Q(()=>f.
state!=="running"&&this.lost(f),h8),h.duration/d.playbackRate.value}wake(){if(!this.may)return null;let t=this.time(),e=this.out;if(e?.state==="running"&&this.seen&&t-this.seen.t>1e3&&
(e.currentTime<=this.seen.at?(this.lost(e),e=null):this.seen={t,at:e.currentTime}),!e)try{e=this.out=new this.Context}catch{return this.Context=null,null}return e.state!=="running"||
this.napping?(this.napping=!1,this.seen=null,e.resume().then(()=>e===this.out&&!this.napping&&(this.seen={t:this.time(),at:e.currentTime}),()=>{})):this.seen||={t,at:e.currentTime},
rt(this.nap),this.nap=Q(()=>{this.napping=!0,this.seen=null,e.suspend?.().catch(()=>{})},f8),e}lost(t){t===this.out&&(rt(this.nap),this.voices=[],this.tune=this.out=this.seen=null,
this.napping=!1,t.close?.().catch(()=>{}))}fade({from:t,gain:e,c:o,late:i},s=.02){rt(i),e.gain.setTargetAtTime(0,o.currentTime,s),t.stop(o.currentTime+6*s)}end(t){this.tune?.quit?this.
tune.quit():this.tune&&this.fade(this.tune,t),this.tune=null}hush(){this.end(),this.music=new WeakMap;for(let t of this.voices.splice(0))this.fade(t)}buffer(t,e){let o=t.createBuffer(
1,e.length,Za);return o.copyToChannel(e,0),o}samples(t,e){let o=`${ir(t)} ${e}`,i=x8(t,e);if(!this.ready.has(o)&&i){let s=this.wake();if(!s)return null;let r=i(hn),n=this.buffer(s,
r);this.ready.set(o,n)}return this.ready.get(o)}prepare(t,e){let{pack:o}=t;if(!this.on||this.quiet(t)||(this.probe(),!this.may))return;let{cues:i,soft:s,ends:r}=o.sounds||{},n=[i?.[e],
s?.[e],r?.[e]?.first,r?.[e]?.last].flatMap(f=>Object.values(f||{}));if(!n.length)return;this.wake();let c=[...new Set(n)].filter(f=>!this.ready.has(`${ir(o)} ${f}`));if(!c.length)return;
let h=(f=>Q(f,30)),l=()=>{let f=c.shift();!f||!this.on||this.world.gone||(this.samples(o,f),c.length&&h(l,{timeout:200}))};h(l,{timeout:200})}sample(){rt(this.soon),this.on&&(this.
touch(),this.soon=Q(()=>{let t=st(this.world.pets.filter(o=>o.pack.sounds)),e=t?.pack||this.world.packs.find(o=>o.sounds);!this.on||!e||this.world.calm(!0)||(this.hush(),this.play(
e,e.sounds.hello,t?this.side(t):0))},150))}hello(t){let e=t?.sounds?.hello;!e||!this.on||this.world.calm(!0)||nt.hidden||(rt(this.soon),this.touch(),!this.song&&(this.hush(),this.play(
t,e)))}close(){this.song?.stop(),rt(this.nap),rt(this.soon);for(let t of[...this.voices,...this.tune?[this.tune]:[]])rt(t.late);this.hush(),this.out?.close?.().catch(()=>{}),this.out=
this.seen=null,this.napping=!1,this.ready.clear()}};var If={k:"#1b1524",w:"#ffffff",W:"#cdd5ea",h:"#969fbd",H:"#626a8c",j:"#3b3f5c",r:"#ee4f55",R:"#b02c46",q:"#ff9fb6",Q:"#dd6a90",o:"#ff9440",O:"#cc5e28",y:"#ffd552",Y:"#dc9a2a",c:"#\
fff3c8",n:"#5cc873",N:"#2f8a58",l:"#b8ec78",b:"#4fa2f3",B:"#2d66c0",a:"#aee6ff",v:"#a07cf4",V:"#6545b6",u:"#d9c6ff",m:"#b0703e",M:"#71422b",t:"#e8ba80",z:"#4a4558",Z:"#6b6678"},rw={
finds:"#7a4fc0",food:"#c4574a",play:"#2f8a86",work:"#3f5fa8",together:"#b0508a",grown:"#7a3550",cobble:"#5f468a",rollo:"#2f7a4c",bruno:"#8f5a36",gus:"#a04a60",moby:"#1f6d94",brick:"\
#7d5f43",nimbo:"#3f4c94",nook:"#55525e"},fn={shared:{"first-secret":"finds 111.2k29.k2yk28.k2yk24.4k4y4k19.k12yk19.k2yc6yYk21.kyc5yYk22.k6y2Yk22.k3y2Y2yYk21.k2yY4k2Yyk21.3k4.3k56.k\
4.k25.kqk2.kqk21.k.k3q2k3qk.k17.kqk5qk3qQkQk16.k11q3Qk16.k11w3Wk16.k11w3Wk17.k9q3Qk18.k12vk19.k6q4Qk21.k5q3Qk23.2k4q2k26.4k","half-secrets":"finds 140.5k25.2k5y2k21.2k9y2k18.k4y3a6\
yk16.k3y7ab4yk15.k2y4a3k2ab3yk14.k3y3akq2Qka2b3yk13.k2y3ak2q3Qka2byYk12.k3y2ak3q4Qk2b3yk11.k3y2ak3w4Wk2b2yYk11.k3y2ak3w4Wk2b2yYk11.k3y2ak3q4Qk2b2yYk11.k3ybak3q4Qk2b2yYk12.k2y2bk7vk\
2byYk13.k3y2bk2q3Qk2b2yYk14.k3y2bkq2Qk2b2yYk15.k4y2b3k2b2y2Yk16.k11y2Ykmk16.2kyY5y2Y2kM2mk17.2ky4Y2k2.kM2mk18.5k5.kM2mk28.kM2mk28.kMmk29.2k","all-secrets":"finds *110.4k25.3k4m3k21\
.k10mk19.k12mk17.k4m6k4mk15.k4m3k2y3k4mk14.km4k4y2Y4kmk13.kmk3qky2c3Yk3bkmk12.2kqwqk2y2c4Yk3b2k12.2kq2wk2y2c4Yk3b2k12.2kq2wk4y4Yk4bk12.2kq2wk4y4Yk4bk12.2k3vk4y4Yk4lk12.20k11.k20ck1\
0.k20ck11.k14t4mk12.k2tm3tm3tm3t4mk12.k13t5mk13.k3tm3tm3t5mk14.k12t4mk14.k2tm3tm3tmt4mk15.k10t4mk16.k10t4mk17.14k","fed-1":"food 173.4k9.t15.3k4tk23.k8tk5.t15.k10tk19.kt3c7tk18.kt5\
c7tk6.t9.k2t5c7t2k15.k2t5c4tzM3t3k12.k3t3c5t2M5tmk10.k6tzM11t2mk9.k6t2M11t2mk9.k17tzM2mk9.k17t2M2mk9.k3tzM7tzM4t3mk10.k2t2M7t2M4t2mk11.k16t3mk11.k6tzM8t3mk12.k5t2M7t3mk14.k11t4mk16\
.kt2m5t5mk18.kt10mk20.3k5m3k24.5k","fed-50":"food 110.4k26.2k4w2k23.k8wk21.k10wk18.3k10w3k15.k16w2k12.k19wk10.k17w2Wwk10.k15w5Wwk8.k16w6Wk9.k15w6Wk9.k6wW3wW2w7Wk11.k5wW3wW2w7Wk12.k\
4wW3wW2w5W2k14.2k2wW3wW2w3W2k17.k2wW3wW2w3Wk18.k9w3Wk18.k12qk18.k9r3Rk18.k9r3Rk18.k9r3Rk18.k9r3Rk19.12k",menu:"food 174.4k27.k3yYk26.k3yYk26.k3yYk24.2k4W2h2k21.k8W2hk19.k3w7W2hk17.\
kW3w8W2hk15.kW5w8W2hk14.kW5w8W2hk13.k2W5w8W3hk12.k2W5w9W2hk12.k3W3w10W2hk11.k4W3w10W3hk10.k20hk9.24k7.ky8c6y9Yk6.k15y9Yk6.k15y9Yk7.24k46.12W",things:"play 105.3k27.2k3r2k6.k17.k7rk\
4.kyk16.kr2q4rk3.k2yk15.k2r2q5r4k3y3k12.k8rk10yk11.k9rk2yc4yYk13.k7rk.k5yYk14.k7rk.k5yYk15.2k3r2k.k3y2Y2yYk16.kWk3.kyY4k2Yk16.kWk4.2k4.2k13.22k8.2k2ck16Mk2t2k5.k5ck15Mk4tk5.k4ck4t4\
c2t4mk5tk5.k5ck3t4c2t4mk4tk7.k4ck3t4c2t3mk5tk7.k2c2k4t4c2t4m2k2tk9.2k12t6m2k11.k12t6mk12.k12t6mk12.k12t6mk12.k12t6mk13.18k","tap-100":"play 118.2k28.2k2q2k15.y9.k6qk15.y6.2k5qwqk15\
.y5.k6qwQ2qk15.y3.k6qw4Qk18.k7qw4Qk9.y7.k7qw4Qqk10.2y4.k7qw5Qk13.y3.k6qw6Qk16.k6qw4Q3k17.3k4qw6Qk16.k6qw6Qk11.5y.k5qw6Qk18.k4qwq3Q2kQk18.kqk2qw6Qk20.k2qwq5Qk21.2kqw4Q2k22.khkq2Q2k4\
.y18.kh5k7.2y16.khk13.y14.khk6.y21.khk8.y19.khk9.y18.khk11.y18.k","play-10":"play 175.7k24.kn2w4rk21.2k2n2w5r2k18.kn2w2nw7rk17.k4wnw7rk16.kn4wnw8rk14.k3n2w3n9rk13.kw7n7r2wk13.k4w3n\
3w2r5wk13.k4w3b3wy6wk13.k7b3w5y2wk13.k8b9yk13.k8bw8yk10.2c2.k6b2w7yk8.3c5.k5b2w6yk17.k4b3w5yYk15.c2.2k2b3w4y2k15.c5.k5wyYk15.2c7.7k15.c38.c30.c30.c","wake-10":"play 110.4k22.4k.k4h\
k.4k15.k4y2k4h2k4yk13.ky2c3y2k2h2k6yk11.ky4c2y6k7yk10.k2y2cy2k6r2ky3Yyk10.k4yk10rk3Yyk11.k2yk4rw2hw4rk2Yk13.2k3r8w3r2k14.k3r4w2k4wrRrk14.k2r5w2k3wWwrRk13.k3r5w2k4wWr2Rk12.k2r6w2k4w\
2W2Rk12.k2rh5w5kwWhWRk12.k2rh5w5kwWhWRk12.k2r12w3WRk12.k3r10w4WRk13.k2r9w5Wk14.k3rwW5w5WRk15.k3rw9WRk17.krR2rW2h4WRk17.khkr3R5WRkhk15.khk.2k6R2k.khk14.khk3.6k3.khk13.khk14.khk13.k1\
6.k",wardrobe:"play *47.2k28.2k2W2k25.k2W2k2Wk25.2k2.kWk27.2k2Wk26.k2W2k27.4k25.3k4W3k20.2kakW4kWka2k17.k3ba6ka3Bk14.2k5b6a5B2k10.2k13b7B2k7.k15b9Bk5.k16b10Bk5.k15b9Bk6.k5ba9b9Bk7.\
k4ba9b8Bk8.k4ba9b8Bk9.k2bka9b4Bk2Bk11.3k10y4Y3k14.k10y4Yk16.k10y4Yk16.ka9b4Bk16.ka9b4Bk16.ka9b4Bk16.k10b4Bk17.14k",coins:"play 109.6k25.k6yk23.k8yk3.c17.k4c6yk.cwc15.ky2c4Y3y2Yk.c1\
6.k2y2cy2Y4yYk17.k6y2Y4y2Yk16.k6y2Y4y2Yk16.k6y2Y4y2Yk17.k5y2Y3y2Yk18.k5y2Y2y3Yk19.k7y3Yk21.k8Yk23.k6Yk25.14k21.k4c6yk20.k10yk9.10k.k10Yk8.k4c6y2k4c6yk8.k10y2k10yk8.k10Y2k10Yk8.k4c6\
y2k4c6yk8.k10y2k10yk8.k10Y2k10Yk9.10k2.10k","crew-5":"work 207.2k28.2k2y2k25.k6yk20.4k8y4k15.k3nk2yk2yk2yk3bk13.k4nk2yk2yk2yk4bk11.k5nk2yk2yk2yk5bk10.k2nkn2k3y2R3y2kbk2bk10.k2nkn2k\
8y2kbk2bk10.k4n3k6y3k4bk10.k2n2k3rk4yk3v2k2bk10.knk6rk2yk6vkbk10.knk6rR2k7vkbk10.2k2rk2rkrR2k2vk2vkvV2k11.k2rk2rkrR2k2vk2vkvVk12.k7rR2k7vVk12.k7rR2k7vVk12.k7rR2k7vVk12.k7rR2k7vVk12\
.k7rR2k7vVk13.8k2.8k","answers-100":"work 141.13k18.k13bk16.k15bk15.k12b3Bk15.k12b3Bk10.13k5b3Bk9.k13wk4b3Bk8.k15wk3b3Bk8.k15wk3b3Bk8.k10wn4wk3b3Bk8.k9wnN4wk3b3Bk8.k4wn3wnNn4wk3b3B\
k8.k4wNnwnNn5wk3b3Bk8.k4wnNnNn6wk3b2Bk9.k5wnNn7wk3b2Bk9.k6wn8w2k2b2Bk9.k15wk.2k2Bk9.kw13Wwk3.kBk10.k13Wk5.k12.k5w7k19.k4wk26.k2w2k27.kwk30.k","days-7":"work 138.2k8.2k19.k2hk6.k2hk\
18.k2hk6.k2hk15.4k2h8k2h4k11.k3qk2hk6qk2hk3qk10.k3rk2hk6rk2hk3rk10.k3rk2hk6rk2hk3rk10.k4r2k8r2k4rk10.k20rk10.k18w2Wk10.k3w2rw2rw2rw2rwr2w2Wk10.k3w2rw2rw2rw2rwr2w2Wk10.k18w2Wk10.k3w\
2rw2r8wnw2Wk10.k3w2rw2r7wnNw2Wk10.k14wnN2w2Wk10.k3w2r4wn3wnN3w2Wk10.k3w2r4wNnwnN4w2Wk10.k10wNnN5w2Wk10.k11wN6w2Wk10.k20Wk10.k20Wk11.20k",grown:"grown *138.12k16.4k9y3Y4k11.k3yky2c6\
y3Yk3yk10.k3yky2c6y3Yk3yk10.k3yky2c2y2w2y3Yk3yk10.k2y2ky2c6w3Y2k2yk10.k2y2ky2cy4wy3Y2k2yk10.k2y2ky2cyw2ywy3Y2k2yk10.k3yky2c6y3Yk3yk11.k2yky2c6y3Yk2yk12.k2yk9y3Yk2yk13.3k9y3Y3k17.k8\
y2Yk20.k8y2Yk21.3k4y3k24.k4yk26.k4yk23.12k19.k12mk18.k3M6y3Mk18.k3M6y3Mk18.k12Mk19.12k","party-5":"together 78.4k27.k4yk25.ky2c3yk24.ky2c3yk3.2l19.k6yk3.2l13.2q4.k6yk18.2q5.2k2y3k2\
5.kv2k2Vk25.k4vVk21.a2.k5v2Vk.w21.k4vyVYk22.k2v3y4Yk4.2o15.k5y4Yk4.2o9.2a4.k5y4Yk15.2a3.k7y4Yk19.k7y2Y2Vk19.k6y2v2VRk4.q13.k4y3v2r4Rk.2q14.k2y2v5r4Rk12.y3.k2v8rV4Rk12.2y.k11r4Rk15.\
k11r2R2Vk14.k11rv5Vk13.k8r4v5Vk14.17k",friend:"together 111.3k3.3k22.k3qk.k3qk20.k5qk5qk18.k2q2w9qk17.k2qw9qQk17.k12qQk17.k12qQk18.k10qQk13.3k3.3k7qQk13.k3rk.k3rk5qQk13.k5rk5rk3qQk\
13.k2r2w9rkqQk14.kr2w9rRkQk15.krw10rR2k16.k11r2Rk17.k11r2Rk18.k9r2Rk20.k7r2Rk22.k5r2Rk24.k3r2Rk26.kr2Rk28.kRk30.k",stage:"together 110.4k26.2k4W2k17.y5.kWw6Wk15.3y3.kW3wHWH3Wk15.y4\
.k8W2hk3.y16.kWHWHWHWH2hk2.3y15.k8W2hk3.y16.k2WHWHWH3hk20.k2Wh2W5hk20.2kW7h2k19.k2y2k4h2k2Yk18.k4y4k4Yk18.k8y4Yk19.12k22.k4h3Hk17.c5.k4h2Hk17.3c4.k4h2Hk5.c12.c5.k4h2Hk4.3c17.k4h2Hk\
5.c18.k4h2Hk25.k3h2Hk25.k3hHk26.k3hHk26.k3hHk27.4k",photo:"together 120.w29.w.w.w28.3w17.10k7w14.k7h3Hk.3w16.k7h3Hkw.w.w10.19kw2k9.k22hk8.k8h6k8hk8.k2H2r3Hk6WkH3yH2jk8.k6Hk2W2bB2hW\
k3yH2jk8.k5Hk2W2w3bB2hk3H2jk8.k5HkWb2w2kb2Bhk3H2jk8.k4Hk2W2b4k2B2hk2H2jk8.k4HkWh2b4k2B2hk2H2jk8.k4HkWhBb4k2B2hk2H2jk8.k5Hkh2Bb2k3Bhk3H2jk8.k5HkWh6B2hk3H2jk8.k6Hk3h2B3hk4H2jk8.k7jk6\
hk7jk8.k8j6k8jk8.k22jk9.22k",hidden:"together 142.4k26.2k4n2k23.k2nl5nk20.2k10n2k16.2k3nl4nl3n2Nk2q12.k14n2Nqy2q10.k15n2N4q10.k4nl9nl3N2qk9.k3nl15n3Nk8.k4n14kn3Nk8.k4n2k4w2k4w2kn3N\
k9.k3n2k2w4k2w4kn2Nk9.k4n2k2w4k2w4k3Nk9.k3nl2k2w4k2w4k4Nk7.k2nl2n14k4Nk7.k17n7Nk6.k17n7Nk6.kN4nM11n7Nk7.k9NM5NM6Nk8.k7NM5NM8Nk9.k20Nk11.k17N2k13.17k",goals:"together 172.8k22.2k2w5\
kw2k19.k5w3k4wk17.k6w2h6wk15.k7w2h7wk13.k8w2h8wk12.k8w2h8wk11.k8w4k5w2Wwk10.2k6w7k4wW2k10.2k2h2w10k2w2h2k10.3kw3h8k3hw3k10.2k5w8k4wW2k10.2k5w8k3w2W2k10.k6w8k3w3Wk10.k6wh6kh2w4Wk11.\
k4wh8whw3Wk12.k4wh8wh4Wk13.k2wh8w2Wh2Wk15.4kW4w3W4k17.4k6W4k19.3kw5W3k22.8k",bowled:"together 115.4k23.y3.k3wWk22.y3.k3wWk16.y6.y.k4w2Wk16.y5.y.k4w2Wk17.y6.k4w2Wk18.y6.k4rk26.k3wWk\
12.2y12.k5rk13.2y.5k3.k4w2Wk14.2k4bB2k.k4w3Wk12.k7b2Bk5w3Wk11.kb3ab2k2b2Bk4w4Wk10.kb3ab2kb2kBk4w4Wk9.k9b2k2Bk3w4Wk9.k6b2k3b2Bk3w4Wk9.k6b2k3b2Bk3w4Wk9.k10b3Bk2w5Wk9.kB9b3Bk2w4Wk11.k\
B7b3Bk3w4Wk11.k3B3b5Bk3w4Wk12.k9Bk4w4Wk13.2k5B2k.8k16.5k",won:"together 103.2k29.k2yk3.4k8.2k10.k4y4k3w2k3.3k2wk10.k2y5k4w4k5wk10.8k4w4k5wk10.kWhk4w4k4w6k10.kWhk4w4k4w6k10.kWhk4w4k\
4w6k10.kWhk4w4k4w6k10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWhk4w4k4w6k10.kWhk4w4k4w6k10.kWhk3w5k4w5k11.kWh4k4.2k3w3k13.kWhk9.3k16.kWhk28.kWhk28.kWhk28.kWhk2\
8.kWhk28.kWhk28.kWhk29.2k",saves:"together 140.3k.3k24.kc2okc2ok23.kc2okc2o4k17.4kc2okc2ok3Ok15.kc2okc2okc2ok3Ok15.kc2okc2okc2ok3Ok15.kc2okc2okc2ok3Ok15.kc2okc2okc2ok3Ok.k13.kc2okc\
2okc2ok3O2ko2k11.kc2ok3ok3ok3O2k3ok10.k3o9c3Ok4ok10.k3o9c3Ok4ok10.k3o2c5o2c3O4ok11.k3o2c5o2c3O4ok11.k3o9c3O4ok11.k3o9c3O3ok12.k12o3O2ok13.k12o3Ook15.14kok16.k9b4Bk17.k13wk17.k9b4Bk\
17.k9b4Bk18.13k",band:"together 102.k18.k11.kck16.kck9.k3ck14.k3ck9.kctmk12.kmtck11.2ktmk10.kmt2k14.ktmk8.kmtk17.ktm8kmtk18.3k8W3k16.2k14W2k13.k3W12w3Wk11.k2W16w2Wk10.k2W16w2Wk10.k\
3W14w3Wk10.kr4W10w4WRk10.kryr14WRyRk10.k2ry3r3Wy4Wr2Ry2Rk10.k2ry5ryry4r2Ry2Rk10.k3ry4ry2ry3rRy3Rk10.ky2ry3ry4ry2rRy2Ryk10.kry2ryry5ry2ry2RyRk10.k2ryryry6ryryRy2Rk11.k2ryry8ryRy2Rk1\
3.2kr3y6r3yR2k16.3kr6yr3k21.8k",tower:"together 47.k2n3k25.kW5nk24.kW4nk25.kW2n2k24.3kW4k23.k3yk2y2Yk22.k6y2Yk22.k2yk2yk2Yk22.k2yk2yk2Yk22.k6y2Yk21.2k6y2Y2k19.k2r8k2Rk18.k9r3Rk18.k\
3rk3rkr3Rk18.k3rk3rkr3Rk18.k9r3Rk18.k9r3Rk17.2k9r3R2k15.k2b12k2Bk14.k12b4Bk14.k4b2k4b2k4Bk14.k4b2k4b2k4Bk14.k4b2k4b2k4Bk14.k7b2k3b4Bk14.k12b4Bk14.k12b4Bk15.16k",heroes:"together 47\
.k30.kyk28.k3yk26.k5yk17.c8.k3yk23.2k2.kykyk4.k4.c11.2k2v2k.k.k3.2kV2k12.2k2vu3v2k3.2kv2u2V2k9.k2v2uv2u3v3kv2u3v3Vk7.kv2u5v2u3v2u5v4Vk6.k10v3u7v4Vk6.k5v4w6v4wv4Vk6.k4v6w5v5w4Vk7.k3\
v6w5v5w3Vk8.k4v4w6v4w4Vk8.k14v8Vk8.k11vk10Vk9.k8v4k8Vk11.2k5vk2.krk5V3k13.2k2vk3.k2r2kV2kR2rk14.2k4.k4rk4Rrk20.k5r4R2rk8.c11.k4r5Rrk20.k5r5Rk12.c7.k5r2k3Rrk19.k3r2k2.2k2Rk19.kr2k6.\
2k21.k",story:"together 198.4k12.4k11.k4w4k4.4k4wk9.2k8wk2.k8w2k7.kBk9w2kwW7wkBk6.kBk9wh3W7wkBk6.kBk2w2h5wh3Wwy5wkBk6.kBk4w3h2wh3Wwy5wkBk6.kBk9wh2W5y3wkBk6.kBk2w2h5wh3W3y4wkBk6.kBk\
4w3h2wh3Wywy4wkBk6.kBk9wh3W7wkBk6.kBk2w2h5wh3W7wkBk6.kBk4w3h2wh3W7wkBk6.kBk9wh3W7wkBk6.kBk9wh3W7wkBk6.kBk9wh3W7wkBk6.k2B4k5wh3W3w4k2Bk6.k6B4kwh2W4k6Bk6.k10B4k10Bk7.11k2B11k19.kBk30\
.k",campfire:"together 79.k30.krk29.krk28.k3rk3.o19.o3.k3rk26.k5rk25.k2ro2rk5.o19.k2r2o2r2k18.o4.kr3o4rk20.2k2r4o4rk18.krk2r4o4rk18.k4r2oy2o4rk16.k4r2o2y3o3rk16.k4r2o3y3o2rk15.k4r2\
o4y3o3rk14.k4r2o5y2o3rk15.k2r2o6y2o2rk15.2k3ro2y2c2y2o2r2k13.k2mk2ro2y2c2y2ork2mk11.k2M2k3ro5yo2r2k2Mk11.2k2Mk2r5o3rk2M2k12.k.16k.k11.ktk4m8M4mktk9.k3t4M8k4M3tk8.k3t4k8.4k3tk9.3k16\
.3k"},cobble:{movies:"cobble 119.3k25.4k2w2k20.4k4w4k16.4k3w2k3w5k11.5k3w5k2w6k8.8k3w4k3w6k7.k3w4k3w5k2w6k8.k2w5k3w4k2w4k12.kwy3k3w7k16.k3y2k2w4k20.k3y19k9.2kyk16j4k8.k19j4k8.k19j4\
k8.k3j9h2j5y4k8.k14j5y4k8.k14j5y4k8.k3j6h5j5y4k8.k19j4k8.k19j4k8.24k8.24k8.24k9.22k","lava-10":"cobble 109.k30.krk29.k2rk25.y.kry2rk2.o23.kry2rk2.o22.kr3y2rk24.kr3y2rk21.15k16.k15y\
k15.k15y4k12.k3o2Zoyo2Z2o3zk3hk11.k3o2Zoyo2Z2o3zk3hk11.k3o2Zoyo2Z2o3z2k2hk11.k3o2Zoyo3Z4z2k2hk11.k2h3Zoyo3Z4z2k2hk11.k2h3Zoyo3Z4z2k2hk11.k2h3Z3o3Z4z2k2hk11.k2h9Z4z2k2hk11.k2h9Z4zk3\
hk11.k2h9Z4zk3hk11.k2h9Z4z4k12.k2h9Z4zk15.k2h9Z4zk16.15k","marsh-5":"cobble 113.k9.k19.2kwk7.kmk17.k3wWk4.2kmkMk14.2k4w2Wk2.k2mkMk14.k7wWk.kmk2Mk14.k8w2WkmkM2k16.k3t4w3WkMk18.k4t4w\
WtWk20.k4t3w3tk21.ktMtw6tk20.k5tM3tk20.3k2tM4tk20.k2m2k5tk20.kmkM2k3t2k19.2km3kr2kt2k19.k2m2k4r3krk17.3k2Mk4rk3rk16.2kr3k3ro5rk17.k3rk3r2o5rk16.k6r3o5rk15.k7r6o2rk15.k3r10ork17.k2r\
3o3y3o2rk18.k2ro5y2ork20.kr2o3y2ork22.9k","pebble-5":"cobble 117.5w30.2w29.2w29.2w29.5w55.3w30.w30.3w55.7k22.3k5W2h3k17.2k11W2h2k14.k2W5w7W3hk12.k3W5w8W3hk11.k6W8h2W3hk10.kh3W17hk9\
.k2hWhk3hk3hk3hk4hk9.k5h3k5h3k5hk10.k16hq2hk11.k2hq6hk8hHk12.k2H13h2Hk14.2k2H9h2H2k17.3k7H3k22.7k","cairn-3":"cobble 111.2k28.2k2W2k25.k6Wk24.k4w2Wk24.k6Wk24.k6hk24.2k4Wkh2k21.k2W4\
kW3hk20.kh5W4hk20.k10hk20.k10Hk19.4k6h2k18.2k4h6kZ2k2n14.kZ9h4Znln14.k3Z5h5ZN2n15.k13ZNZk16.2k11z2k18.4k5Z5k16.2k4W5k5h2k13.k13W5hk11.k3h9W8hk10.k20hk11.k18Hk13.3k12h3k17.12k",thrown:"\
cobble 90.3k23.6k3rk19.3k5r2o2rk11.u6.k6r4ork8.w9.k4r4oyo2rk17.k3r4o2y2o2rk15.2k3r3o4yo3rk14.k4r3o4y2o2rk14.k4r2o5y2o3rk13.k3r2o6y3o3rk12.7k6y2o3rk12.k5W2hk4y3o3rk11.k4Wo3Whk2y3o3r\
k11.k2Ww2Wo3W2hk3o4rk10.k2W3w2Wo3W2hko4rk11.k7Wyo2W2hk4rk11.kho5W3h2o3hk2rk12.khW2o2W5ho3hk2rk12.kh3Wy6ho3hkrk13.kh3Wo6ho3h2k15.kh2Wo9h2k6.w9.k2h2W2o7hk18.k5ho5hk20.k9hk6.u15.k7hk2\
4.7k"},rollo:{hats:"rollo 101.22k9.k9ak2yk9qk8.k9ak2yk9qk8.k9bk2yk9Qk9.22k16.2kyk2Hky2k21.kr3y2k3yrk19.kqr8yrbk17.krqr8yr2bk15.krq2r8yr3bk14.krq2r8yr3bk13.krq3r8yr4bk12.k5r8yr4bk12\
.k4r10y4bk12.k4r10y4bk12.k4r10y4bk12.k4r10y4bk11.2k4r10y4b2k9.k22bk8.k22Bk8.k22Bk9.22k",hat:"rollo 84.k21.3k5.2kwk19.k3wk3.k3wk19.k3wk3.kwqwk3.y15.kw2qk3.k2qwk2.3y12.y.kw2qwk.kw2qw\
k3.y15.kw2qwk.kw2qwk15.y3.kw2qwk.kw2q2wk17.k2w3qk.k3q2wk17.k2w3qk.k3q2wk17.k2w3qwkw3q2wk14.22k9.k3H16k3Hk8.k3H16k3Hk9.3k2H11j6k12.k2H11j4k14.k13r3Rk14.k13r3Rk14.k13r3Rk14.k2H11j4k1\
4.k2H11j4k14.k2H11j4k14.k2H11j4k14.k2H11j4k14.k2H11j4k15.16k","coffee-10":"rollo 107.w5.w25.w5.w24.w5.w26.w5.w25.w5.w25.w5.w24.w5.w53.16k15.kw14MWk14.kw14MW5k10.k12w4Wk4wk9.k12w4Wk\
4wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4Wk4wk9.k12w4Wk4wk9.k12w4W5k10.k12w4Wk14.k12w4Wk15.16k","fish-1":"rollo 68.k30.kWk\
29.kWk29.kWk29.kWk29.kWk10.3k16.kWk7.3k3bk15.kWk6.k6bk15.kWk7.k6bk6.k7.kWk5.4k5bk5.kBk6.kWk3.2k6bB2b2k3.k2Bk6.kWk2.kb7aBa3bk.k3Bk6.kWk.k2b7aBa4bk4Bk6.kWk.kb3w4a2bB5b4Bk6.kW2k2b2kw6\
bB5b4Bk6.kW2k2b2kw6bB5b4Bk7.kWkbk9bB5b4Bk7.kW2kWk8aB5b4Bk8.k2W2k7aB4abk4Bk9.3k8aB4a2k4Bk12.k7aB3ak2.k3Bk13.k9ak4.k2Bk14.9k6.kBk30.k","fish-huff-5":"rollo 110.a30.a6.2r.2r19.a8.3r21\
.a6.2r.2r21.a89.2k17.k11.k2w3k.2k10.kwk9.k6wk2wk.2k5.k2wk8.k7wk2w2k2w3k.k3wk8.4k4wk2w2k2wk2w2k3wk7.kw3k4wk2w2k2wk2wk4wk6.k2w3k19wk6.k9w15Wk6.k9wk2W2k2Wk2Wk4Wk7.k8Wk2W2k2Wk2W2k3Wk8.\
k7Wk2W2k2W3k2.k2Wk9.k6Wk2Wk.2k5.k2Wk10.k3W2k.2k10.kWk11.3k16.k",colours:"rollo 204.8k22.2k8t2k18.2k5t2y5t2k15.k6tyw2y5tmk13.k7t4y6tmk12.kt3r4t2y4t3ntk11.ktrw3r8tnw3nmk10.kt5r8t5nmk\
9.k3t3r10t3n2tmk8.k21tmk8.k21tmk8.k3t2b15t2mk8.kmtbw2b14t2mk9.kt4b7t3k4tmk10.kmt3b2t2v2tk3.k2t2mk11.km4tvw2vtk3.kt2mk12.k2m3t4v2t3kt3mk13.k3mt4v4t4mk15.2k3m2v7m2k18.2k8m2k22.8k"},bruno:{
"baths-10":"bruno 111.a24.3a3.3a22.aw3a3.a6.w2a14.5a3.3k4.3a15.3a2.2k3w2k2.3a15.3k.k7wk17.2k3wk9wk15.k15w5k11.k20wk9.k11w5a6wk8.k7w13a2wk8.k6w15awk8.2k7w2k3a2k3a3w2k8.kt2k3w2ktm3kt\
m6kmk8.k3t3k3tm4tm2t5mk8.k22Hk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk8.k22Hk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk9.22k","tea-10":"bruno 107.w9.w21.w4.w4.w\
20.w5.w3.w22.w3.w5.w21.w4.w4.w21.w4.w4.w20.w5.w3.w26.w21.22k9.k2w18l2wk8.k2w18l2wk8.k17w5Bk8.k17b5Bk8.k17b5Bk9.k2bwbw2bwbw2bwbwb4Bk10.k3bw4bw4bw2b4Bk11.k15b3Bk12.k15b3Bk13.k14b2Bk1\
5.k13bBk17.2k10b2k19.k10Bk20.k10Bk20.k10Bk21.10k","pups-5":"bruno 109.6k24.2k6M2k21.k10Mk18.2k12M2k15.k5M6k5Mk14.k3M2k6.2k3Mk13.kM3k10.3kMk11.kMk2m3k6.3k2MkMk10.kMk2m3t2k2.2k3m2MkM\
k10.kMk7t2k7mkMk10.kMkt2k2tkt2kmk2m2kmkMk9.kMk2t2k2tktk2mk2m2k2mkMk8.kMk4t2M2tk3m2M4mkMk9.2k8tk9m2k10.22k9.k22ck8.k18c4mk9.k17t4mk9.k2tm3tm3tm3tmt4mk10.k16t4mk10.k4tm3tm3tm3t4mk11.\
k15t4mk11.k2tm3tm3tm3t4mk12.k14t4mk13.18k","sit-5":"bruno 148.4k15.3k4.4k.k4Mk13.k3M4k4m3k3Mk13.k3Mk10mk2Mk13.k2Mk9t3mkMk14.2k11t3mk15.k12t3mMk13.k2m9t5m2Mk12.k16m2Mk11.k3m4k6m4k3M\
k10.k3m4k6m4k3Mk10.k17m3Mk10.k7m6M4m3Mk10.k6m8M3m3Mk10.k2m2q2mM2k2M2kM2m2q2Mk10.k6mM2k2M2kM3m3Mk10.k6m8M3m3Mk10.k6m2M4k2M3m3Mk11.k5m8M3m2Mk12.k6m6M4m2Mk13.k15mMk15.2k12m2k18.3k6m3k\
23.6k",thrown:"bruno 109.6k24.2k6W2k20.2k10W2k17.kW3k6B3kWk15.kWk3Mk4Bk3MkWk13.k2Wkw2M6k3MkhWk12.k2Wk3Mk4mk3Mk2hk11.k2W2B2k6t2m2k2B2hk10.k2W2Bk8t2mk2B2hk10.k2WBk2m5t5mkB2hk9.k2W2Bk\
m3k4m3kmk2B2hk8.k2W2Bk12mk2B2hk8.k2W2Bk12mk2B2hk9.k2WBk3m6M3mkB2hk10.k2WBk3mMk2MkM3mkB2hk10.k2W2Bk2m6M2mk2B2hk11.kWh2Bkm6Mmk2B2hk12.k2Wh2Bk6mk2B3hk13.kW2h2B6k2B3hk15.kW3h6B4hk17.14\
k17.k14Wk16.k3h2rh2yh2n3hk16.k14hk17.14k",movies:"bruno 79.2k29.k2yk28.k2yk27.k4yk26.kyc2yk25.k2yc2yYk16.9kyc3yY9k7.k24yk7.k2y2c17yYk9.k2y16k2Yk11.k2yk2a3k2yk2a3k2Yk13.kyk2a3k2yk2a\
3kYk15.7k2y7k16.7k2y7k16.k12y2Yk15.k14y2Yk14.k6y4k4y2Yk14.k7y2Y5y2Yk13.k6y2Y2k2Y4y2Yk12.k4y2Y2k2.2k2Y2y2Yk12.k2y2Y2k6.2k4Yk13.4k10.4k",furs:"bruno 166.17k14.k14w3Qk12.kh14w3Qhk11.k\
h14q3Qh3k9.kh14q3Qk3hk8.kh14q3Qh2khk8.kh17Qh2khk9.k17Qk.khk10.k2q2kq7k2q2k2.khk11.2q2.q2.5k2q5khk11.2q2.q.k5h2q6hk11.2q4.kh12k12.2q4.3k28.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2\
mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk28.3k",hats:"bruno 110.4k27.k4yk25.k6yk23.k8yk22.k8bk20.2k10b2k17.k7y7Yk16.k7y7Yk17.14k21.2k4y2k22.2k3c5y2k19.ky4c5y2Yk18.ky4c5y2Yk17.k3y3c5y3Yk1\
6.k3y2c6y3Yk15.k12r4Rk14.k12r4Rk10.26k5.k2y8c16yk4.k26yk4.k26yk4.k26Yk5.2k22Y2k8.22k"},gus:{"honk-25":"gus 92.y30.y45.7k6.4k14.k7wk.4k4ok12.k9wk9ok10.k5wk3wk9oOk10.k4w2k2wk7o3Ok11.\
k4w2k2wk3o6Ok12.k9wk6O2k13.k9wk2O4k15.k7w2W2k3r6.3y9.k6wWk3o3k17.k5w2Wk6ok16.k5w2Wko2O4ok15.k5w2W2k4O3ok14.k5w2Wk.2k6Ok13.k5w2Wk3.2k3Ok14.k5w2Wk5.3k14.k5r4Rk9.y11.k5r4Rk10.y10.k5r4\
Rk11.y10.k5w2Wk23.k5w2Wk23.k5w2Wk24.7k","shoes-5":"gus 261.8k23.k8wk22.k8wrk21.k5R4rk21.k5R5rk20.k5R4rw2k19.k5R3rw3r2k17.k5R6r2wr3k14.k5R5rw4rwr2k12.k5R8r2wrw2rk11.k5R3r3yrw3r3wr2k\
9.k4R8y4r5wrk8.k4R9y3r7wk7.k4R10y2r7wk7.k5R11r7wk7.25k6.k24wk6.k24Wk6.k24Wk7.24k","eggs-5":"gus 78.k3.k26.kyk.kyk26.kykyk27.2kyk26.2k4y2k23.k8yk21.ky4c5yk19.k2y4c6yk18.k3y2c7yk18.k\
2ywk4ywk2yk18.k2y2k4y2k2yk18.k2y2k4o2k2yk18.k4yO2oO4yk18.k12yk16.k2.kyk5yk2yk2.k13.kwk2.kwk3ykw2k2.kwk12.kwk.k3wkyk2wWk.k2wk12.k2wk5wk4wWk2Wwk12.k13wq4Wk13.k12w4Wk14.k2w2q7w5Wk14.k\
10wq5Wk15.k9w5Wk17.k4wqw6Wk19.k6w4Wk21.3k4w3k25.4k","keys-5":"gus 78.4k26.2k4y2k23.k8yk21.ky2c7yk16.c3.ky3c6yk3.c15.k4y4k4yk18.k4yk2.k3yYk18.k4yk2.k3yYk18.k4y4k2y2Yk18.k10y2Yk19.k8\
y2Yk20.k7y3Yk17.c3.k5y3Yk3.c19.2k2yY4yk23.k2yY4yk23.k2yY4k24.k2yY3yk24.k2yY3yk22.10k20.2k10m2k16.2k2m10M2m2k13.k2m14M2mk11.k8Mt11Mk9.k4Mt10Mt6Mk7.k8Mt11Mt3Mk5.k26Mk5.26k",thrown:"g\
us 47.k30.krk22.k6.k2rk6.k13.kr2k3.k3rk4.2krk12.k3r2k.kry2rk.2k3rk12.k5rk2r2yr2k5rk13.k2ry4r2ky4ry2rk13.k2r2y3k2w3k3yrk13.2k2ryk8wk2yr2k8.4k4rk10wk4r4k3.k7rkwkwk4wkwkwk7rk3.k3r3yk2\
wk6wk2wky5rk5.k3ryk2wkwk4wkwkWwk3yrk6.k4rk12w2Wk2y2rk7.k3rk5w4k3w2Wky2rk9.k2rk4wk4ok2w2Wk2rk9.k3rk3wk6ok3Wk3rk7.k3r2yk3wk4Ok3Wk2y2rk7.k2r4yk3w4k3Wk3y3rk5.k8rk2w6Wk2r3y3rk3.k9ry2kw3\
W2k9rk4.4k5r3y4k2y3r3k4rk7.3kr4y3r3y2rk3.4k10.kr2y5r2y3rk17.kry4rk2ry3rk17.k4r2k.k5rk17.k3rk4.2k2rk18.kr2k7.krk19.k10.k",trouble:"gus 68.2k29.k2W2k9.3k15.kw3Wk7.k3w3k12.kw3Wk5.2k3w\
4Wk4.k6.kw4Wk3.k5w5Wk.4k5.kw4Wk2.k6w5W6k5.kw4Wk2.17k6.kw4Wk2.4kw4kw7k6.kw4Wk.5kw4kw6k7.kw4Wk.18k6.kw4Wk.3k10w5k6.kw4W3k2ok9wk.4k5.kw3kWk4ok4w5Wk3.k7.k2mMk5Ok4w4Wk12.k2mMk5Ok4w4Wk12\
.k2mMk2O3k5w3Wk13.k2mM3k2.k5w3Wk13.k2mMk4.k5w3Wk13.k2mMk4.k5w3Wk13.k2mMk4.k5w3Wk14.3k5.k5w3Wk22.k5w3Wk22.k5w3Wk22.k5w3Wk22.k5w3Wk23.8k",feathers:"gus 79.3k28.k2wWk26.k3w2Wk24.k2wh3\
Wk16.4k4.k2wh4Wk3.4k7.k3yYk2.k3wh4Wk2.k3bBk6.kycy2Y2k4wh5W2k3baBk6.k2ycyY2k4wh5W2k3baBk6.k2ycy2Yk4wh5Wk3ba2Bk6.k3yc2Yk4wh5Wk3ba2Bk6.k3ycyYk4wh5Wk2ba3Bk7.k3ycYk4wh5WkbBa2Bk8.k3ycYk4\
wh5Wkba3Bk9.k3yck4wh5WkBa2Bk11.k2ycYk3wh4WkBa2Bk12.k3ycYk2wh3WkbBa2Bk13.k2ycYk2wh3WkBa2Bk15.k2ycYkwh2WkbBaBk17.3kY6kB3k19.khk.khHk.khk21.kh2khH2khk22.kh2khH2khk23.khkhHkhk24.khkhHk\
hk25.k2hHhk27.khHk29.2k",hats:"gus 141.6k22.4k2wk3w4k17.k5wkyk4w2Wk14.2k5wk3yk3w3W2k11.k7w2ky2k3w5Wk10.k6wkykykyk2w5Wk9.k8wk3yk3w6Wk8.k9wkyk4w6Wk8.k10wk5w6Wk8.k16w6Wk8.k16w6Wk9.kw1\
8kWk11.k14w4Wk12.k14w4Wk12.k18Bk12.k18Bk12.k15w4k12.k14ykBbBk13.15kBbBk27.kBkbBk27.kBbBk27.kBbkBk26.kB2kBk27.k2.k"},moby:{"spout-25":"moby 105.k6.k23.kak4.kak21.2k2a4k2a2k19.k2ak2a\
2w2ak2ak18.kak.ka2wak.2kak16.kak3.k2wk3.kak17.k4.k2wk4.k23.k2ak13.k9.a3.ak2ak4.a6.2kbk13.k2ak9.2k3bk13.k2ak8.k5bk12.8k5.k5bk10.2k8b2k2.k6bk8.2kb9a2b3k6bk7.k2b11a9bk7.k23bk7.k3b2k17\
bk7.k4b2k16bk8.k22bk9.2kb2Wk8W5bkbk10.kW3k12W2b2k12.k16Wk15.2k12W2k18.2k8W2k22.8k","krill-10":"moby 110.5k17.2k6.2kQ3qQ2k14.k2rk3.2k2qQ3qQ2q2k13.2krk.k4qQ3qQ4qk13.kr2k5qQ2qQ4qQqk10\
.4kr2k4qQ2qQ3q2Qqk9.k4r2qk7qQ3q3Qqk9.4k7qk5qQq3Qk12.k4q3k.3kqQ2q3Qk13.3kqk5.k2q5Qk16.k7.k2q4Qk24.kq4Qk25.k5Qk12.22k9.k22wk9.k15w5bk10.k15a5bk10.k15a5bk11.kaB3aB3aB4a4bk12.k3aB3aB3a\
B2a4bk13.k13a3bk15.k12a2bk17.2k10a2k19.k10bk20.k10bk21.10k","bottles-5":"moby 78.5k26.k3m2Mk25.k3m2Mk25.k3m2Mk25.k3m2Mk25.7k18.w6.k5nk17.3w5.k5nk18.w5.k7nk22.2k8nk20.k8n3Nk19.knl6n\
3Nk19.knl4c3t2Nk19.knl4c3t2Nk19.knl2cmc3t2Nk19.knl4c3t2Nk19.knl2c2m3t2Nk19.knl4c3t2Nk19.knl2cmc3t2Nk19.knl4c3t2Nk15.a3.knl3cm3t2Nk3.a10.a.a2.knl4c3t2Nk2.a.a8.a3.a.knl4c3t2Nk.a3.a13\
.k8n3Nk19.k8n3Nk20.11k","clams-5":"moby 88.w20.6k4.3w16.3k2u2v2u3k2.w16.k5u2v5uk17.kv5u2v5uvk15.k2uv4u2v4uv2uk13.k3uv4u2v4uv3uk11.k5uv3u2v3uv5uk10.k5uv3u2v3uv5uk9.kuv4uv3u2v3uv4uvu\
k8.k2uv4uvu4kuv4uv2uk8.k3uv3uvk4wkv3uv3uk8.ku7k6w7kuk9.k6jk6wk6jk10.k6jk3w3Wk6jk10.kj5Qk2w4Wk5Qjk10.8k2w4W8k9.k8uk2w2Wk2u6vk8.k4uv4u4k3uvV4vk8.k4uv5uv5uvV4vk9.k4uv4uv5uV4vk11.k3uv4\
uv5uV3vk13.k3uv3uv4uV3vk15.2kuv3uv4uVv2k18.3k2uv3u3k23.6k",hats:"moby 174.4k27.k4yk26.ky2jyk25.ky4jyk24.ky4jyk23.ky6jyk17.3k2.ky5wjyk2.3k11.k3y2ky7wjy2k3yk10.ky2j3yw2kw2kwj3y2jyk9.\
ky6j3wk3w7jyk8.ky7j5w8jyk8.ky7jwjwjw8jyk8.ky6jw6jw6jyk7.ky5j2w8j2w5jyk6.ky4jw12jw4jyk6.k24jk6.k25jk4.k17y9Yk4.k17y9Yk5.26k",bath:"moby 169.6k25.k6yk23.k5c3yk21.ky5c4yk19.k4ywk5yk19\
.k4y2k6yk16.4k3y2k6yk15.k4ok10yk9.k5.k4ok9yk8.2kyk5.k3Ok9y3k5.k3yk6.4k12y5k4yk10.k19yk10.k10y2Y8yk9.k9y6Y6yk8.k9y8Y5yk8.k9y8Y5yk8.k10y7Y4yk9.k5y13Y3yk10.k2y16Ykyk11.k16Yk.k13.k14Yk\
14.3a3k3a3Y3a2k.2a10.2a3.3a3k3a2k.3a",thrown:"moby 142.u4.2k16.w12.6k2.w23.k5bk25.k5bk15.10k6b2k13.k3baba3bk5bk2yk11.k16bk3yk9.k2b2k13bk3yk8.k3b2k12bk5yk7.k16bk6yk7.3k4bW9bk4yYyk8.\
kW2k8W3bk5yYyk9.k11Wbk6y2Yk10.k9W2k7y2Yk11.10k7y3Yk11.w6.2k8y2Yk11.3w5k9y3Yk12.w14y3Yk14.k12y3Yk11.w4.k8y5Yk18.k3y8Yk20.2k3y4Y2k23.7k4.u",inside:"moby 139.4w3k2wk20.wk3wRkRk4wk17.2\
w2R2wkMk4w2Rw14.4w2RwRkMk2wk3R2w12.5w3RkWMk3wk2R4w9.6w2Rk2WMk3wk2R5w8.k6Rk3WMk3wWk5Rk8.k6Rk3WMk2w3Wk4Rk8.k5Rk4WMkw5Wk3Rk7.k5Rk5WMk6Wk4Rk6.k4Rk6WMk7Wk3Rk6.k5R6kM8k4Rk6.k3R8kM9k3Rk6.\
k2Rk18tk2Rk6.k3Rk16mk3Rk7.k3Rk15mk2Rk8.k3Rk14Mk3Rk8.k3Rqk12Mkq3Rk9.k2R2q12k2q2Rk11.kRq2w10Q2wqRk12.5w10Q5w13.4w10q4w15.3w10R3w18.w10kw",kinds:"moby 173.6k24.2k6r2k20.2k10r2k17.k5r4\
o5rk15.k3r10o3rk13.k3r4o4y4o3rk12.k2r3o8y3o2rk11.k2r3o3y4n3y3o2rk10.k2r2o2y8n2y2o2rk9.k2r2o2y3n4v3n2y2o2rk8.k2rko2y2nkv2k2vkn2y2okrk8.3ka2kn2ka2k.2ka2ky2ka2k8.k2ab2ak2ab2ak2ab2ak2a\
bak7.ka5ba5ba5ba4bak6.k24bk6.k24bk7.k3b2a5b2a4b2a5bk7.k22Bk8.k22Bk8.k7Ba5Ba8Bk9.k20Bk11.2k16B2k14.2k12B2k18.12k"},brick:{"click-25":"brick 45.w3.w25.2k.w.w24.2k2ok6.2k18.k4ok3.3k2o\
k16.k5ok.wk6o2k13.k5ok2.w.k7ok11.k6ok2.w.k8ok9.k2o2t3ok2.w2.k8ok8.k2o2t3ok5.k6oOok8.k2o2t4ok4.k6o2Ok8.k2o2t4ok4.k5o3Ook6.k3o2t4ok3.k6o4Ok6.k3o2t5ok2.k6o4Ok6.k10oM2k6o5Ok7.k10ok7o4O\
k8.k17o5Ok9.k15o5Ok10.k14o6Ok11.k12o6Ok13.k10o6Ok15.2k6o6O2k18.2k2o6O2k22.k7Ok23.k7Mk23.k7Ok23.k7Ok23.k7Ok24.7k","lump-5":"brick 151.3k28.k3ok27.k3ok16.k9.k5ok9.o2.3ko3k7.k3ok12.k7\
ok5.tk3ok11.ko4t4ok.2ktk.3k11.ko6t4ok4ok4.o8.k3o4t11ok12.k19ok11.k16o2O2ok10.k4o2k3o2k4o4Ook11.k3o2k3o2k2o7Ok10.k11o2Oo6Ok10.k14o6Ok10.k14o5Ok11.k7o12Ok11.k4o15Ok12.k2o15Ok14.ko14O\
k16.ko12Ok18.3k7O3k22.7k","bricks-10":"brick 171.3k4.3k21.k3bk2.k2bBk20.k3b4k2bBk20.k9bBk20.12k19.k12yk18.k12yk18.k12Yk17.kq13k17.k13rk17.k13rk17.k13rk17.k13rk17.k13Rk13.5k13R6k7.k\
5q13k6qk6.k11rk12rk6.k11rk12rk6.k11rk12rk6.k11rk12rk6.k11Rk12Rk6.k11Rk12Rk7.11k.12k","cactus-5":"brick 78.4k27.k4qk26.kqy2qk26.k4qk25.kn4kNk23.k4ncn2Nk2.4k16.knc4n2Nk.k4nk15.k6n2Nk\
.k2n2Nk9.4k2.k6n2Nk.knc2Nk8.k4nk.k4ncn2N3k2n2Nk8.k4nk.knc4n3N4n2Nk8.knc2nk.k6n3N4n2Nk8.k4n3k6n3N4n2Nk8.k11ncn3N4n2Nk8.k8nc4n2N7k9.k13n2Nk15.k8N5n2Nk16.19k15.k16tk14.k16tk15.k10o4Ok\
16.k10o4Ok16.k10o4Ok16.k10o4Ok17.k8o4Ok18.k8o4Ok19.12k",hats:"brick 173.6k25.k2c2y2Yk24.k2c2y2Yk23.2k2c2y2Y2k21.k2y2c2y2Y2yk19.k3y2c2y2Y2yYk17.k2c2y2c2y2Y2y2Yk15.ky2c2y2c2y2Y2y3Yk1\
3.k2y2c2y2c2y2Y2y4Yk12.k2y2c2y2c2y2Y2y4Yk12.k2y2c2y2c2y2Y2y4Yk11.k7y2c2y2Y2y5Yk10.k7y2c2y2Y2y5Yk10.k7y2c2y2Y2y5Yk9.24k7.ky7c16yk6.k24yk6.k24yk6.k24Yk7.24k",thrown:"brick 86.k30.kyk\
28.k2yk28.k2yk27.k4yk25.k5yk2.3k20.k3ywy3k3yk8.14k2w6yk8.k12t2Okw5yk5.4wk12o2Okw5yk9.k12o2Ok5wk10.k3okok2okoko2Ok4wk11.k4ok4ok2o2Ok2w3yk5.5wk3okok2okoko2Ok3w2yk10.k12o2Ok4w2yk9.k5o\
4k3o2Okwy3w2yk8.k14Okw6yk4.4wk14Ok2y2k4yk7.k14Ok2yk.4k9.14kw2yk25.k5yk26.k3yk28.k2yk28.k2yk29.kyk30.k",museum:"brick 111.2k28.2k2c2k25.k6ck22.2k7ct2k18.2k5c2r3c2t2k15.k7c2r3c3tck12\
.2k8c2r4c4t2k9.k22tk7.k24tk7.24k9.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2t\
k10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk9.24k7.k24ck6.k24ck6.k24tk6.k24tk7.24k",glazes:"brick 107.10k21.k10bk21.k6w3Wk21.k5w3Wk23.k4w3Wk23.k3w3W\
k23.k5w3Wk21.k7w3Wk20.k7w4Wk18.k9w3Wk17.k10bW3Bk15.k11bW4Bk14.k12w4Wk14.k12w4Wk14.kwb5wb4w4Wk14.kwBb3wbBb3w4Wk14.k2wBbwbBwBbwb4Wk14.k3wBbB3wBb5Wk15.k3wB5wB4Wk16.k10w4Wk17.k8B4Wk19.\
k7B3Wk20.k6w4Wk21.k5w3Wk23.8k"},nimbo:{"drizzle-25":"nimbo 110.5k25.2kw4W2k22.k6w3Wk20.k8w3Wk16.3k9w4Wk14.k4W7w6W2k11.k6W5w9Wk9.kW5w16Wk7.k2W5wW2k4W2k8Wk6.k3W3w2W2k4W2k8Wk6.k11W2k1\
1Wk6.k24Wk7.k22hk9.k20hk11.2k3h10k4hk14.3k10.4k48.a5.a5.a19.a5.a5.a18.a5.a5.a55.b5.b5.b19.b5.b5.b18.b5.b5.b","cookies-10":"nimbo 139.5k25.2k5t2k21.2k9t2k18.k13tk16.k2t3c4t2M4tk15.k\
t5c3t2M4tk14.k3t3c9tmtk13.k4t2M10tmk12.k5t2M10t2mk11.k15t2M2mk11.k10t2M3tM4k11.k10t2M2t2k4n2k9.k13tk8nk9.k3t2M6tk10nk8.k3t2M6tk8nwnk9.k9tk8n2wNnk8.k9tk7n2wn2Nk9.k2t2m3tmk2nw3n2w2n2\
Nk10.2kt5mk2n2wn2w2n3Nk12.2k4mk3n3w3n3Nk14.6k3nw3n3Nk20.k2n8Nk21.k2n6Nk23.2kn3N2k26.4k","plant-5":"nimbo 79.2k29.k2yk27.k4yk24.3k4y3k21.k2yky2myk2yk19.k4y4m4yk18.k4y4m4yk18.k4y4m4y\
k19.k4y2m4yk20.k10yk20.k10y3k16.4k3y2k3yk3N2k13.k4n3kNn3k4n2Nk11.k5l2nkNn2N4n3Nk10.k2n3l4nNnk8Nk11.k7nkNn2k5N2k13.k5n2kNnk.5k16.16k15.k16tk14.k16tk15.k10o4Ok16.k10o4Ok16.k10o4Ok16.\
k10o4Ok17.k8o4Ok18.k8o4Ok19.12k","pad-5":"nimbo 108.y2.y2.y25.2y.y.2y25.7y86.14k17.k14uk14.2k15uv2k11.k20vk9.k4v3w9v2r3vVk8.k4v3w9v2r3vVk8.k2v2w3W2w4v2b4v2yVk7.k3v2w3W2w4v2b4v2y2Vk\
6.k5v3w9v2n2v3Vk6.k5v3w9v2nv4Vk6.k20v4Vk6.k18v6Vk6.k16v8Vk5.k8v10k8Vk4.k7vk10.k7Vk4.k7vk10.k7Vk5.k5vk12.k5Vk7.2k2vk14.k2V2k10.2k16.2k",hats:"nimbo 42.12k19.k2H6j5k18.k2H6j5k18.k2H6\
j5k18.k2H6j5k18.k2H6j5k18.k2H6j5k18.k12rk18.k12rk18.k12rk15.4k8j8k11.k20jk10.k20jk11.20k15.kb7a4bk15.4k2b5a5b4k11.k20bk9.k22bk8.k6b3w4b3w7bk7.k6bw2k4bw2k7bk7.k6bw2k4bw2k7bk7.k23bk7\
.k9b4k9bk9.k21Bk10.2k17B2k13.17k",thrown:"nimbo 45.5k25.2k5W2k22.kW4w4Wk20.k7w4Wk19.k8w3Wk17.2kW8w4W3k13.k4W6w8W2k10.k6W4w11Wk8.k22Wk8.k23Wk6.k24Wk7.k8W6k9Wk7.k7Wk4n2Nk7Wk9.k6hk4n2\
Nk7hk10.k5hk4n2Nk5h2k12.6k4n2N6k19.k3n3Nk20.5k3n3N5k15.k8n8Nk15.k7n7Nk17.k6n6Nk19.k5n5Nk21.k4n4Nk23.k3n3Nk25.k2n2Nk27.knNk29.kNk30.k",retro:"nimbo 133.19k12.k2a3b8W3h3bk11.k2a3b6W3\
j2h4bk10.k2a3b6W3j2h3b2Bk9.k2a3b6W3j2h3b3Bk8.k2a3b6W3j2h3b3Bk8.k2a3b6W3j2h3b3Bk8.k2a3b8W3h3b3Bk8.k2a17b3Bk8.k2a17b3Bk8.k2a17b3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2\
a2b2w10r2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b2w10h2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b2w7h3w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk9.22k",skies:"nimbo 42.kyk23.k5.k\
yk5.k16.kyk3.5k3.kyk16.kyk.k5yk.kyk18.k.k7yk.k20.ky4c4yk20.ky5c5yk18.k2y6c5yk15.3k2y6c5yk14.k2yk2y5c4y5k13.3k4y2c3y2k3w2W2k13.k8yk7w2Wk13.k5y3k7w2Wk14.k2y2k4W5w4W2k13.2k17Wk12.k19W\
k11.k20Wk10.k20Wk10.k20Wk10.k20Wk11.k8h5k5hk13.2k5hk5yk2h2k16.5k5y4k21.k5y2k19.a3.k8yk.a16.a2.k8yk2.a15.a4.3k4yk2.a23.k3yk26.k2y2k27.kyk"},nook:{"pies-10":"nook 74.w5.w5.w20.w5.w5.\
w19.w5.w5.w19.w5.w5.w18.w5.w5.w53.8k21.3k5c3t3k17.k6c2R2c3tmk15.k3c2R2c2R2c2Rt2mk13.kt3c2R2c2R2c2Rt3mk11.k4tc2R2c2R2t2Rt4mk9.k6t2R6t2Rt5mk8.k17t5mk8.24k7.k24Wk7.k18W5Hk7.k5hW4hW4hH\
2h4Hk9.k4hW4hW4hHh5Hk9.k4hW4hW4hHh4Hk11.k4hW3hW3hHh5Hk11.k4hW3hW3hHh4Hk13.k3hW3hW3h6Hk13.k12h4Hk15.16k","rings-25":"nook 105.14k17.k14tk16.k2t10m2Mk16.k2t10m2Mk16.k2t2m6c2m2Mk16.k2\
t2mc4mc2m2Mk16.k2t2m6c2m2Mk16.k2t3m4k3m2Mk16.k2t2mk4yk2m2Mk13.w2.k2tmk6ykm2Mk2.w10.w2.k2tk8yk2Mk2.w8.a.w2.ktk4y2r2yYykMk2.w.a6.a.w2.ktk3yrq2ry2YkMk2.w.a6.a.w2.ktk3y4ry2YkMk2.w.a6.a\
.w2.ktk3y4r3YkMk2.w.a6.a.w2.ktk4y2ry3YkMk2.w.a8.w2.k2tk2y6Yk2Mk2.w10.w2.k2tmky5Ykm2Mk2.w13.k2t2mk2y2Yk2m2Mk16.k2t3m4k3m2Mk16.k2t10m2Mk16.k2t10m2Mk16.k2t10m2Mk16.k2t10m2Mk16.k2t10m2\
Mk17.14k","mats-5":"nook 136.6k5.6k14.k6ok3.k6ok13.k6ok3.k6ok13.k6ok3.k6ok13.k4r2Rk3.k4r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.kr\
q2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk10.4k4r2R5k4r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2R2k8.k10wk10w2k9.10kt10k2mk8.k3m3trtrtrtrtrtr3t2mk8.k2m18t3mk6.k3m3tm2tm2tm2t\
m2tm3t2mk6.k2m20t3mk4.k26Mk5.26k","garden-5":"nook 110.4k27.k4yk25.k6yk23.k3y2m3yk18.3k.k3y2m3yk.3k13.k3q2k3y2m3y2k3bk11.k5q2k6y2k5bk9.k3qw3q2k4y2k3bw3bk8.k2q3w2qk.4k.k2b3w2bk8.k3q\
w3qk.k2Nk.k3bw3bk9.k5qk2.k2Nk2.k5bk11.k3qk3.k2Nk.3k3bk13.3k.k2.k2N2k2n4k14.kN2knk.k2Nk4nkNk14.kNk3n2k2N2k2n2kNk14.kN2knk.k2Nk.2k.kNk11.24k7.k24tk6.k24tk6.k20o4Ok6.k20o4Ok6.k20o4Ok6\
.k24Ok6.k24Ok7.24k",hats:"nook 43.10k21.k2H5j4k20.k2H5j4k20.k2H5j4k20.k2H5j4k20.k2H5j4k20.k10rk20.k10rk18.3k7j6k15.k16jk14.k16jk15.16k16.2k8h4H2k15.k10h6Hk12.2k12h6H2k9.k14h8Hk7.k1\
6h8Hk7.24k10.k14w4Wk12.k6w6k2w4Wk12.k6wk2wk4w4Wk12.k6wk2wk4w4Wk12.k6w6k2w4Wk12.k6w6k2w4Wk12.k6w6k2w4Wk12.k6w6k2w4Wk13.18k",thrown:"nook 145.k30.kRk27.2kr2R2k24.k4r3Rk22.k5r4Rk19.2k\
6r5R2k16.k9r6Rk14.kr15kRk8.5a.k11w4Wk15.k11w4Wk15.k4w7j4Wk15.k4w7j4Wk8.6w.k4wj2wj2wj4Wk15.k4wjwkjwkj4Wk15.k4wj2wj2wj4Wk15.k4w7j4Wk9.5a.k4w7j4Wk15.k4w7j4Wk15.k3wk7jk3Wk16.3kH7kH3k18\
.kHk7.kHk19.kHk7.kHk18.kHk9.kHk18.k11.k",shell:"nook 164.24k7.k24hk6.k2h2rh2yh2n14hk6.k2h2rh2yh2n14hk6.k24hk6.k22j3k6.k22j3k6.k22j3k6.k3j2l17j3k6.k4j2l16j3k6.k5j2l8j2h5j3k6.k6j2l7j\
2h5j3k6.k5j2l15j3k6.k4j2l10j3w3j3k6.k3j2l4j6lj3w3j3k6.k9j6lj3w3j3k6.k22j3k6.k22j3k6.k22j3k6.k22j3k6.k22j3k7.24k",painted:"nook 109.6k25.k6hk7.2k14.kh6khk5.kmMk8.18k2.kmMk7.k14n4N2k\
mMk8.k14n4N2kmMk8.k14n4N2kmMk8.k14n4N2kmMk8.k4W2n3Wn8WkmMk10.4k2n3kn9kmMk10.k2wk2nk2wk3w4W2kmMk10.k2wk2nk6w4WkmMk11.k3w2kr3y3b4W4k11.k3w3r3y3b3Wk3nNk10.k3w3r3y3b3Wk3nNk10.k3w3r3y3b\
3Wk3nNk10.k3w3r3y3b3Wk3nNk10.k12w3Wk3nNk10.k12w4W4k11.k2W10h4Hk14.k2W10h4Hk14.k2W10h4Hk14.k2W10h4Hk14.k2W10h4Hk15.16k"},unknown:{unknown:"finds 143.2k29.k2yk28.k2yk27.k4yk26.kyc2yk\
25.k2yc2yYk16.9kyc3yY9k7.k9yc14yk7.k2y6c13yYk9.k18y2Yk11.k16y2Yk13.k14y2Yk15.k12y2Yk16.k12y2Yk16.k12y2Yk15.k14y2Yk14.k14y2Yk14.k7y2Y5y2Yk13.k6y2Y2k2Y4y2Yk12.k4y2Y2k2.2k2Y2y2Yk12.k2\
y2Y2k6.2k4Yk13.4k10.4k"}};var ya=40,Ri=32,rr=(ya-Ri)/2,Tf="#1b1524",nw={bronze:["#ffc79c","#cd7f4f","#84482e"],silver:["#ffffff","#b9c4de","#6f7a9b"],gold:["#fff3b0","#ffc93f","#c07a1c"],none:["#6a7085","#4\
b5064","#353946"]},v8="#2b2f3d",nr=(a,t)=>a&&Object.hasOwn(a,t)?a[t]:void 0,cw=(a,t)=>nr(nr(fn,a),t)||nr(fn.shared,t);var Gf=a=>[1,3,5].map(t=>parseInt(a.slice(t,t+2),16)),lw=a=>"#"+a.map(t=>Math.round(t).toString(16).padStart(2,"0")).join(""),Df=(a,t,e)=>{let[o,i]=[Gf(a),Gf(t)];return lw(o.map((s,r)=>s+
(i[r]-s)*e))},O8=a=>{let[t,e,o]=Gf(a),i=.2+(t*.3+e*.59+o*.11)/255*.36;return lw([235,240,255].map(s=>i*s))};function hw(a){let t=[],e=[];for(let[,o,i]of a.matchAll(/(\d*)(\D)/g))for(let s=0;s<
(+o||1);s++)t.push(i);for(let o=0;o<Ri*Ri;o++){let i=t[o]||".";if(i!=="k"){e.push(i==="."?"":If[i]);continue}let s=[o+1,o+Ri,o-1,o-Ri].map(r=>t[r]).find(r=>r&&r!=="."&&r!=="k");e.push(
s?Df(Tf,If[s],.16):Tf)}return e}function Pf(a,t){let e=cw(a,t);return e?{w:Ri,h:Ri,px:hw(e.slice(e.indexOf(" ")+1).replace(/^\*/,""))}:null}function W8(a,t,e=!0){let o=cw(a,t)||fn.
unknown.unknown,i=o.indexOf(" "),s=o[i+1]==="*",r=!!e,n=nw[r?nr(nw,e)&&e||(s?"gold":"silver"):"none"],c=r?rw[o.slice(0,i)]:v8,h=hw(o.slice(i+(s?2:1))),l=!!nr(nr(fn,a),t),f=(ya-1)/2,
[k,d]=[Df(c,"#ffffff",r?.16:.07),Df(c,"#000000",.4)],u=Array.from({length:ya*ya},(w,p)=>{let m=p%ya,y=p/ya|0,[b,g]=[m-f,y-f],M=l?Math.max(Math.abs(b),Math.abs(b)*.5+Math.abs(g)*.92)*
1.06:Math.hypot(b,g),x=ya/2-M,v=b+g,W=h[(y-rr)*Ri+m-rr];return m>=rr&&y>=rr&&m<ya-rr&&y<ya-rr&&W?r?W:O8(W):x<.3?"":x<1.4?Tf:x<2.5?v<-3?n[0]:v>6?n[2]:n[1]:x<3.6?n[1]:x<4.6?v<-3?n[2]:
v>6?n[0]:n[1]:x<5.6?d:v<-5?k:c});return{w:ya,h:ya,px:u}}function _8(a,t,e){let{px:o}=W8(a,t,e),i=new Map;for(let r=0;r<ya;r++)for(let n=0,c;n<ya;n+=c){let h=o[r*ya+n];for(c=1;n+c<ya&&
o[r*ya+n+c]===h;)c++;h&&i.set(h,`${i.get(h)||""}M${n} ${r}h${c}v1h-${c}z`)}let s=[...i].map(([r,n])=>`<path fill="${r}" d="${n}"/>`).join("");return`data:image/svg+xml,${encodeURIComponent(
`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 ${ya} ${ya}" shape-rendering="crispEdges">${s}</svg>`)}`}var Nf=new Map;function fw(a,t,e=!0){let o=`${a}\
:${t}:${e||""}`;return Nf.has(o)||Nf.set(o,_8(a,t,e)),Nf.get(o)}var Ec="#2b1b33",kw=[-2,-1,0,1,2];function E8(a,t){let e=kw.flatMap(s=>kw.map(r=>s*t+r)),o=new Set,i=[];return a.forEach((s,r)=>{if(!s||o.has(r))return;let n=[],c=[r];for(o.add(r);c.
length;){let h=c.pop();n.push(h);for(let l of e)a[h+l]&&!o.has(h+l)&&(o.add(h+l),c.push(h+l))}i.push(n)}),i.sort((s,r)=>r.length-s.length)}function Hf(a,t,e){let o=a.states.idle[0],
i=r=>a.draw(o,0,{...a.dress(r,e),shadow:!1,steady:!0,nobird:1,dir:a.faces}),s=i(a.wear[0].id);return i(t).map((r,n)=>r&&r!==s[n]?r:null)}function j8(a,t){let{W:e,feet:o}=a,i=Hf(a,t,
a.colours[0]?.id||""),s=E8(i,e),r=s[0].length<40,n=a.slots?.hand?.includes(t),c=m=>Math.floor(Math.min(...m)/e),h=r?s[0]:s.filter(m=>m.length>30).sort((m,y)=>c(m)-c(y))[0],l=new Set(
r||n?s.filter(m=>m===h||m.length>(n?1:Math.max(6,h.length*.25))).flat():h),f=e,k=0,d=a.H,u=0;for(let m of l){let y=m%e,b=Math.floor(m/e);f=Math.min(f,y),k=Math.max(k,y),d=Math.min(
d,b),u=Math.max(u,b)}if(n){for(let m=d+1;m<=u;m++)if(!i.slice(m*e+f,m*e+k+1).some((y,b)=>l.has(m*e+f+b)))for(let y=(m-1)*e+f;y<=(m-1)*e+k;y++)l.has(y)&&(i[y+e]=i[y],l.add(y+e))}let w=k-
f+1,p=u-d+1;return{w,h:p,px:Array.from({length:w*p},(m,y)=>{let b=(d+Math.floor(y/w))*e+f+y%w;return l.has(b)?i[b]:null}),at:[(f+k+1)/2-o.x-.5,o.y-u]}}var $f=(a,t)=>({w:a[0].length,
h:a.length,px:a.flatMap(e=>[...e].map(o=>t[o]||null))}),A8=a=>parseInt(a.slice(1,3),16)+parseInt(a.slice(3,5),16)+parseInt(a.slice(5,7),16);function S8(a,t,e){let o=new Map;for(let n of Hf(
a,t,a.colours[0]?.id||""))n&&A8(n)>150&&o.set(n,(o.get(n)||0)+1);let[i="#dfe3f2",s=i,r=s]=[...o].sort((n,c)=>c[1]-n[1]).map(n=>n[0]);return $f([".......RR.RR.......",".......R.R.R.\
......",".kkkkkkkRRRkkkkkkk.","kaaaaaaaRRRaaaaaaak","kaaaaaaaRRRaaaaaaak","kkkkkkkkRRRkkkkkkkk","kbbbbbbbRRRbbbbbbbk","kbbbbbbbRRRbbbbbbbk","kkkkkkkkRRRkkkkkkkk","kcccccccRRRcccccc\
ck",".kkkkkkkRRRkkkkkkk."],{k:Ec,a:i,b:s,c:r,R:e})}var B8=a=>$f(["....hhhhh....","..hh.....hh..",".hkkkkkkkkkh.",".kccwwccccck.","kkkkkkkkkkkkk","kccmcccccmcsk","kccmcccccmssk","kc\
mmmcccmmssk","kcmmmcmcmmssk","kmmmmmmcmmssk","kmmmmmmmmmssk",".kkkkkkkkkkk."],{k:Ec,h:"#5b6480",c:a,w:"#ffffff",m:"#c9d3e6",s:"#8a93ab"});function R8(a,t){let e=m0(t.id,a.id);if(!e)
return null;let{W:o,H:i,feet:s}=a,r=Hf(a,t.id,a.colours[0]?.id||""),n=e.px.flatMap((k,d)=>k?[[d%e.w,Math.floor(d/e.w),k]]:[]),c=[-1,0,0];for(let k=0;k<=i-e.h;k++)for(let d=0;d<=o-e.
w;d++){let u=0;for(let[w,p,m]of n)r[(k+p)*o+d+w]===m&&u++;u>c[0]&&(c=[u,d,k])}let h=e.w+2,l=e.h+2,f=Array(h*l).fill(null);for(let[k,d]of n)for(let u of[1,h,h+2,2*h+1])f[d*h+k+u]=Ec;
for(let[k,d,u]of n)f[(d+1)*h+k+1]=u;return{w:h,h:l,px:f,at:[c[1]+e.w/2-s.x-.5,s.y-c[2]-e.h]}}var Yf=new Map,C8=a=>$f([".kkkkkkkkkkkkk.","kwwwwwwwwwwwwwk","kwwwwkkkkkwwwwk","kwwwkyy\
yyykwwwk","kwwkyyyyyyykwwk","kwkyykyyykyykwk","kwkyykyyykyykwk","kwkyyyyyyyyykwk","kwkyykyyykyykwk","kwwkyykkkyykwwk","kwwwkyyyyykwwwk","kwwwwkkkkkwwwwk","kRRRRRRRRRRRRRk",".kkkkkk\
kkkkkkk."],{k:Ec,w:"#fffdf7",y:"#ffc93f",R:a});function Lf(a,t,e){let o=`${a.id} ${t} ${e.id}`;return Yf.has(o)||Yf.set(o,t==="foods"?{...a.thing(e.id),how:t}:t==="emojis"?{...C8(Go[Ka(
e)].colour),how:t}:t==="colours"?{...B8(e.swatch),how:t}:a.slots?.full?.includes(e.id)?{...S8(a,e.id,Go[Ka(e)].colour),how:"costume"}:{...R8(a,e)||j8(a,e.id),how:"worn"}),Yf.get(o)}var jc=Math.PI*2;function Bc(a,t,e){let o=Array(a*t).fill(null);return e((r,n,c,h,l)=>{r=Math.round(r),n=Math.round(n);for(let f=Math.max(0,n);f<Math.min(t,n+h);f++)for(let k=Math.
max(0,r);k<Math.min(a,r+c);k++)o[f*a+k]=l},(r,n,c)=>{for(let h=0;h<t;h++)for(let l=0;l<a;l++)r(l,h)&&(o[h*a+l]=c&&(!r(l-1,h)||!r(l+1,h)||!r(l,h-1)||!r(l,h+1))?c:n(l,h))}),{w:a,h:t,
px:o}}var Rc={w:66,h:60,x:27},{w:I8,h:uw,x:Ke}=Rc,La=uw-1,ba="#2a2140",kn=["#ffb09a","#f56a5a","#d8443f","#a82d38","#7a2032"],fo=["#ffe3b8","#fbc286","#dc9660","#ad6c48"],dw="#ff8c\
86",Ge={a:"#7d99f2",b:"#4562c8",c:"#30459c",d:"#22306f",g:"#ffd34d",h:"#d99526",k:"#1d1c40",w:"#fff6dc",o:"#b9802e"},N8=["....KKKKKKK.....","..KKaaabbbbKK...",".KaaabbbohhoobK.","K\
aabbbbbhohohbcK","KabbbbbbhhohhbcK",".KbbbbbbbbbbccK.","..KggggggggwK...","..KddddddddddKK.","..KKKKKKdavvvvsK",".........KKKKKK."],T8={K:Ge.k,a:Ge.a,b:Ge.b,c:Ge.c,d:Ge.d,g:Ge.g,h:Ge.
w,w:Ge.w,o:Ge.o,v:"#2c2f55",s:"#8ea2dc"},Ac=15.6,Ff=1.95,zf=.62,dn=a=>Ac*Ff**-(((zf-a)%jc+jc)%jc/jc),ww=({s:a=0,q:t=0,f:e=0,load:o="",sway:i=0,sag:s=0,cap:r=0,peek:n=0,eyes:c="open",
look:h=0}={})=>Bc(I8,uw,(l,f)=>{let k=1-t,d=Math.round(a*4),u=La-13+Math.round(S((t-.35)/.65,0,1)*4)+s,w=Ke+Math.cos(zf)*Ac*.76,p=u+Math.sin(zf)*Ac*.7,m=S(k*1.1,0,1),y=G(w-1,Ke+22+
d,m),b=G(p+1,La-17-(a>.5?0:1),m),g=5.6,M=G(Ke-4,Ke-19-d,S(k*1.15,0,1)),x=G(w,Ke+20+d,m),v=Array.from({length:9},(C,_)=>{let B=_/8;return[G(w-2,y,B**.75),G(La-4,b,B*B),G(5,g,B)]}),W=t<
.45;if(t<.98){let C=(H,D)=>D>=La-5+Math.max(0,(M+9-H)*.55)&&H>=M&&H<=x-(D<La-3?1:0),_=M+6+2*m,B=H=>{let D=S((_+8-H)/8,0,1),X=S((H-x+4)/5,0,1);return La-2-Math.round(3.4*(1-Math.sqrt(
1-D*D))+2*X*X)};f((H,D)=>D<=La&&(C(H,D)||W&&v.some(([X,q,ot])=>Math.hypot(H-X,D-q)<=ot)),(H,D)=>{let X=Math.hypot(H-y,D-b);if(W&&X<=g){let q=(H-y)*.5+(D-b);return q<-3?fo[0]:q<2.6?
fo[1]:fo[2]}return D>=La-1?(H+Math.round(e*.6))%6<2?fo[2]:fo[3]:H>=_&&D<=B(H)?W&&X<g+1.5?H>y-1?"#ffffff":"#d9e2ff":D===B(H)||H<_+8&&D>B(H-1)?Ge.g:H>y-1||H<Ke-8?Ge.a:H<y-6?Ge.c:Ge.b:
D===La-4?fo[0]:D>La-3?fo[2]:fo[1]},ba)}if(W){let C=Math.round(y-1),_=Math.round(b+g);for(let ot of[3,6])_+ot<La-4&&(l(C-(ot>3),_+ot,2,2,Ge.g),l(C+1-(ot>3),_+ot+1,1,1,Ge.h));let B=S(
k*1.5-.45,0,1),H=Math.round((c==="wide"?14:12)*B),D=Math.round(Math.sin(e*.35)*.8*B);for(let[ot,I]of[[-1,H],[1,H-1]]){let et=y+ot*4,ie=Math.round(y+ot*(5+3*B)+D),Vt=Math.round(b-g-
I+1);for(let[Kt,Zt]of[[3,ba],[1,0]])for(let Qt=0;Qt<=I+1;Qt++){let he=Math.round(G(et,ie,Qt/(I+1))),$t=Math.round(b-g+1-Qt);l(he-(Kt>>1),$t,Kt,1,Zt||fo[Qt<2||ot>0?1:0])}A(ie,Vt)}let X=Math.
round(y),q=Math.round(b);c==="wide"?(l(X+1,q+1,3,3,ba),l(X+2,q+2,1,1,"#a8323c")):(l(X+1,q+1,1,1,ba),l(X+2,q+2,2,1,ba),l(X+4,q+1,1,1,ba)),l(X-2,q,2,2,dw)}function A(C,_){let B=c==="\
wide"?4.3:3.3,H=c==="shut"||c==="glad";if(f((D,X)=>Math.hypot(D-C,X-_)<=B,(D,X)=>H?fo[D+X<C+_?0:1]:D+X>C+_+2?"#dfe3f2":"#ffffff",ba),c==="shut")l(C-2,_+1,5,1,ba);else if(c==="glad")
l(C-2,_+1,1,1,ba),l(C-1,_,3,1,ba),l(C+2,_+1,1,1,ba);else{let D=C+Math.round(h);l(D,_-1,2,c==="wide"?2:3,"#241733"),c!=="wide"&&l(D,_-1,1,1,"#ffffff")}}f((C,_)=>_<=La&&Math.hypot(C-
Ke,_-u)<=dn(Math.atan2(_-u,C-Ke)),(C,_)=>{let B=C-Ke,H=_-u,D=Math.hypot(B,H)||.01,X=Math.atan2(H,B),q=Math.log(dn(X)/D)/Math.log(Ff),ot=Math.floor(q),I=q-ot;if(D<2)return kn[2];if(ot<
2&&D-dn(X)/Ff**(ot+1)<1)return kn[4];if(ot>=2)return kn[X>0?2:1];let et=(-B*.55-H*.85)/Ac*1.15+(I>.18&&I<.55?.34:I<.16?-.28:-.05);return kn[et>.88?0:et>.18?1:et>-.42?2:3]},ba);let O=Math.
round(w),R=Math.round(Math.min(p,La-6)),j=Math.round(u-dn(-Math.PI/2));if(G8(l,j,Math.round(u-1.5),Math.round(u-8),u),!W)if(f((C,_)=>_<=La&&Math.hypot(C-O,_-R)<=7.3,(C,_)=>Math.hypot(
C-O,_-R)<=5.3?"#241531":kn[C+_<O+R-3?0:C+_<O+R+4?1:2],ba),t<=.85){let C=O+2,_=R-1;f((B,H)=>Math.hypot(B-C,H-_)<=4.6,(B,H)=>fo[B+H<C+_-2?0:B+H>C+_+4?2:1],ba);for(let B of[-1,2])l(C+
B,_-1,2,1,ba);l(C-3,_+1,2,1,dw),l(C-3,_+4,7,1,Ge.a),l(C-2,_+5,5,1,Ge.b),l(C+1,_+4,1,2,Ge.g),l(C+1,_+2,1,1,ba)}else{l(O-3,R+4,6,1,Ge.b),l(O-2,R+5,4,1,Ge.c),l(O-1,R+4,2,1,Ge.g);let C=R-
(n>.6?1:0);for(let _ of[O-4,O+1])c==="shut"?l(_,C+1,3,1,fo[1]):(l(_,C-1,3,4,"#ffffff"),l(_,C-1,1,1,"#241531"),l(_+2,C+2,1,1,"#241531"),l(_+1+(h>0?1:0),C,1,2,"#241733"))}let[F,N]=W?
[Math.round(y),Math.round(b-g+1)]:[O,R-6-(n>.6?1:0)+r];N8.forEach((C,_)=>[...C].forEach((B,H)=>B!=="."&&l(F-7+H,N-7+_,1,1,T8[B]))),o==="bundle"?pw(l,f,Ke-1+Math.round(i),j+2,{sway:i}):
o==="cloth"&&yw(l,Ke-1+Math.round(i),j+1)});function G8(a,t,e,o,i){for(let s=Ke-8;s<=Ke+6;s++){let r=t-1;for(;r<e&&Math.hypot(s-Ke,r-i)>dn(Math.atan2(r-i,s-Ke));)r++;for(let n=r;n<=
e;n++)a(s,n,1,1,s===Ke-8||s===Ke+6||n===e||n===r?ba:n===e-1||s===Ke-7||s===Ke+5?Ge.g:s<Ke-3?Ge.a:s>Ke+2?Ge.c:Ge.b)}a(Ke-5,o,9,5,Ge.d),a(Ke-4,o,7,4,Ge.w);for(let[s,r,n]of[[-4,0,1],[
2,0,1],[-3,1,1],[1,1,1],[-2,2,3]])a(Ke+s,o+r,n,1,Ge.o)}var ue={k:"#143a44",a:"#8fe9da",b:"#46bfb4",c:"#2b8f92",d:"#1f6a74",w:"#fff6dc"},Sc=(a,t)=>(a+21+Math.floor((t+8)/4)%2*3)%6===
1&&(t+8)%4===1;function pw(a,t,e,o,{sway:i=0,flat:s=0,ears:r=0,light:n=""}={}){let c=6-s/2,h=9.6+s*.7,l=o-c,f=Math.round(o-2*c);t((d,u)=>{let w=d-e-Math.round(i*(o-u)/14),p=u-l;return p<=
c&&p>=-c&&Math.abs(w)<=(p<0?Math.sqrt(1-p*p/(c*c*1.11))*h:p<c-1?h+.2:h-.8)},(d,u)=>{let w=d-e,p=Math.round(u-l);return Sc(w,p)?ue.w:p>c-2||w>h-3.6?ue.c:w<-3&&p<0&&p>-c+1&&w>-8?ue.a:
ue.b},ue.k);let k=e+Math.round(i);for(let[d,u]of[[-4,2],[-2,4],[2,4],[4,2]])a(k+d,f+1,1,u,n||ue.d);a(k-5,f,11,1,ko[1]),a(k-5,f+1,11,1,n||ko[2]);for(let d of[-1,1]){let u=(w,p,m,y,b)=>a(
d<0?k-w-m+1:k+w,f+p+(i*d>0?1:0)+r*(w>4),m,y,b);u(2,-5,4,6,ue.k),u(5,-7,5,7,ue.k),u(3,-4,3,3,ue.b),u(6,-6,3,5,d<0?ue.a:ue.b),u(6,-2,3,1,ue.c),u(3,-2,2,1,ue.d)}a(k-2,f-4,5,5,ue.k),a(
k-1,f-3,3,3,n||ue.b),a(k-1,f-3,2,1,n?"#ffffff":ue.a)}function yw(a,t,e){a(t-8,e-6,17,7,ue.k),a(t-7,e-5,15,5,ue.b),a(t-7,e-5,15,1,ue.a),a(t-7,e-3,15,1,ue.d),a(t-7,e-1,15,1,ue.c);for(let o of[
-5,4])a(t+o,e-4,1,1,ue.w);a(t-1,e-6,2,7,ko[1]),a(t-2,e-8,4,2,ko[1]),a(t-1,e-8,2,1,ko[0])}var ko=["#ffe08a","#f2b84a","#8a4a1c"],wn=25,D8=[[5,11,4],[8,10,2],[10,9,1],[11,7,1],[11,8,
1],[12,5,1],[12,6,1],[12,4,1],[13,3,1],[13,2,2],[14,1,3],[16,0,8]],us={w:73,h:40,x:36},Cc=({open:a=-1,inside:t=!1,folds:e=0,string:o=0,...i}={})=>Bc(us.w,us.h,(s,r)=>{let{h:n,x:c}=us,
h=n-1;if(e){if(e>2)return yw(s,c,h);let p=e>1?11:16,m=e>1?6:4;s(c-p,h-m,2*p+1,m+1,ue.k),s(c-p+1,h-m+1,2*p-1,m-1,ue.b),s(c-p+1,h-m+1,2*p-1,1,ue.a),s(c-p+1,h-1,2*p-1,1,ue.c),e>1&&s(c-
p+1,h-3,2*p-1,1,ue.d);for(let y=-p+3;y<p-1;y+=6)s(c+y,h-m+2,1,1,ue.w);return}if(a<0){if(pw(s,r,c,h,i),o){let p=(m,y,b,g)=>s(o<0?c-m-b+1:c+m,h-y,b,1,g);for(let[m,y,b]of D8)p(m,y,b,ko[2]),
p(m,y+1,b,ko[1]);un.px.forEach((m,y)=>m&&s(c+o*wn-3+y%un.w,h-3+Math.floor(y/un.w),1,1,m))}return}let l=Math.round(G(13,3,a)),f=G(9,24,a),k=G(8.6,23,a**1.6),d=G(1.6,2.6,a),u=p=>d*Math.
min(.85,Math.sqrt(Math.max(0,1-((p-c)/f)**2)));if(t){r((p,m)=>Math.abs(p-c)<=f&&m>=h-l-u(p)-.4&&m<=h-l+4&&m<=h,(p,m)=>Sc(p-c,m-h)?ue.b:ue.d,ue.k);return}r((p,m)=>{let y=(h-m)/l;return m<=
h&&m>=h-l+u(p)&&Math.abs(p-c)<=G(k,f,S(y,0,1)**1.5)},(p,m)=>Sc(p-c,m-h)?ue.w:m>h-2||p>c+f*.6?ue.c:p<c-f*.45&&m<h-2?ue.a:ue.b,ue.k);let w=Math.min(l,8);for(let p of[-1,1])r((m,y)=>{
let b=(m-c)*p-f+2,g=y-(h-l);return b>=-2&&g>=-1&&y<=h&&b<=6&&g<=w&&b+Math.abs(g-w*.45)*(.9+a)<=5.5},(m,y)=>y>h-l+w*.6?ue.c:p<0?ue.a:ue.b,ue.k);l>4&&r((p,m)=>{let y=m-(h-l+d-1);return y>=
0&&y<=l*.62&&Math.abs(p-c)<=(l*.62-y)*1.1+.4},(p,m)=>Sc(p-c,m-h)?ue.w:p<c?ue.a:ue.b,ue.d)}),pn=Bc(19,4,a=>{for(let[t,e,o]of[[0,2,8],[6,1,5],[9,0,4],[11,1,3],[8,2,10]])a(t,e,o,2,ko[2]),
a(t,e,o,1,ko[1])}),un=Bc(6,4,a=>{a(0,0,6,4,ko[2]),a(1,1,4,2,ko[1]),a(1,1,3,1,ko[0])});var mw=8,P8=500,Y8=100,H8=150,bw=2600,$8=1500,L8=500,F8=5e3,gw=62,Ic=23,Mw=8e3,yn="snail post",Uf=Object.keys(Go),z8=[{rays:0,sparks:6,ms:620},{rays:0,sparks:10,ms:700},{rays:24,sparks:14,
ms:850},{rays:32,sparks:20,ms:1150},{rays:38,sparks:34,ms:1600}],Kf=["#ffffff","#8fe8a8","#86c5ff","#d3a4ff","#ffd34d"],xw=a=>1+2.7*(a-1)**3+1.7*(a-1)**2,U8=(a,t,e)=>{let o=2*a+1,i=Array(
o*o).fill(null),s=Math.PI/6;for(let r=0;r<o;r++)for(let n=0;n<o;n++){let c=n-a,h=r-a,l=Math.hypot(c,h)/a,f=((Math.atan2(h,c)+t)%s+s)%s;l>1||f>s*.5||(l>.72?(n+r)%2||l>.88&&n%2:l>.5&&
(n+2*r)%5===0)||(i[r*o+n]=l<.36?"#fff6dc":e)}return{w:o,h:o,px:i}},vw=[9,7,3,1,3,7].map(a=>({w:a,h:aa.h,px:Array.from({length:a*aa.h},(t,e)=>aa.px[Math.floor(e/a)*aa.w+Math.floor((e%
a+.5)/a*aa.w)])})),Ci=class{constructor(t,{surface:e,x:o,look:i={},pic:s,mid:r,press:n,carry:c,name:h,z:l=1}){Object.assign(this,{world:t,surface:e,x:o,look:i,pic:s,mid:r,lift:0,side:0,
sink:0,flip:!1,seen:"",moves:[]}),this.y=null,this.low=null,this.stood=0,this.el=ee(n?"button":"div",n?"pxm-parcel pxm-press":"pxm-parcel",t.layer),this.c=ee("canvas","pxm-art",this.
el),this.el.style.zIndex=l,this.c.style.transformOrigin="50% 50%",n&&(this.el.ariaLabel=h,this.el.onclick=()=>{this.dragged||n()},c&&this.carried(c))}carried(t){let e=this.el,o=null;
e.classList.add("pxm-carry"),e.onpointerdown=i=>{i.button||(this.dragged=!1,o={x:i.clientX,y:i.clientY},e.setPointerCapture(i.pointerId))},e.onpointermove=i=>{if(!o)return;let s=i.
clientX-o.x,r=i.clientY-o.y;if(!o.go){if(Math.hypot(s,r)<=6||!this.ground||!t.can())return;Object.assign(o,{go:!0,ox:this.x,oy:this.y??this.ground.y}),this.dragged=!0,t.up()}t.move(
o.ox+s,o.oy+r)},e.onpointerup=e.onpointercancel=()=>{let i=o;o=null,i?.go&&(t.down(),Q(()=>this.dragged=!1))}}get ground(){return this.world.surface(this.surface)}over(t,e){return new Promise(
o=>{this.moves.push({t0:Y(),ms:this.world.still?1:t,fn:e,ok:o}),this.world.wake()})}step(t){let e=this.moves;this.moves=[];for(let k of e){let d=Math.min(1,(t-k.t0)/k.ms);k.fn(d),d<
1?this.moves.push(k):k.ok()}let o=this.ground,i=this.world.unit,s=JSON.stringify(this.look);s!==this.seen&&(this.seen=s,this.at=this.pic(this.look),Me(this.c,this.at.w,this.at.h,this.
at.px));let{w:r,h:n}=this.at,c=this.flip?r-1-this.mid:this.mid,h=this.x-(c+.5)*i,l=it(this.sink)*n*i,f=this.y??o?.y??(t-this.stood<L8?this.low??void 0:void 0);o&&Object.assign(this,
{low:o.y,stood:t}),this.el.style.visibility=f!==void 0&&this.sink<1?"":"hidden",f!==void 0&&(this.c.style.width=r*i+"px",this.c.style.transform=this.flip?"scaleX(-1)":"",this.el.style.
transform=`translate(${ae(h)}px,${ae(f-(n-1)*i-this.lift+l)}px)`,this.c.style.clipPath=mi({left:h,flip:this.flip,wide:r*i,side:this.side,edge:this.side>0?o?.x1:o?.x0,low:l&&l+i}))}remove(){
this.el.remove();for(let t of this.moves)t.ok();this.moves=[]}},Nc=class a{constructor(t,e){Object.assign(this,{world:t,box:e,snail:null,bundle:null,state:"",busy:!1,opens:null,blinks:0,
round:1,had:0,waited:0,wish:0,held:!1,asked:!1,trial:null,way:-1,stays:0,folds:0,lay:0,opener:null,off:null})}get on(){return!!this.box&&this.world.settings.snail}active(t){let e=this.
world,o=(t-e.touched)/1e3,{state:i}=e.state;return o<this.box.runsOn||!["idle","waiting"].includes(i)&&o<Qo.working}count(t){let e=Math.min(2,(t-(this.last||t))/1e3);if(this.last=t,
!this.active(t))return;this.state==="here"&&(this.waited+=e),this.had+=e;let o=Math.floor(this.had);o<5||(this.had-=o,this.box.gather(o))}get all(){return[...this.here,...this.off?.
here||[]]}get here(){return[this.snail,this.inside,this.bundle,this.string].filter(Boolean)}get moving(){return this.acts||!!this.off?.acts}get acts(){return this.busy||this.held||
!!this.opens||this.here.some(t=>t.moves.length)}clear(){this.off?.clear(),this.off=null,this.empty()}empty(){for(let t of this.here)t.remove();Object.assign(this,{snail:null,inside:null,
bundle:null,string:null,state:"",busy:!1,opens:null,held:!1,asked:!1}),this.trial?.q.tryOn(null),this.trial=null,this.waited=this.wish=this.folds=this.lay=0,this.opener=null,this.way=
-1,this.round++}slide(t,e){for(let o of this.all)o.surface===t&&(o.x=e(o.x,0));for(let o of[this,this.off])o?.route?.key===t&&(o.route.to=e(o.route.to,0))}step(t){for(let e of this.
all)e.step(t)}async run(t){let e=this.round;this.busy=!0,this._=o=>Promise.resolve(o).then(i=>this.round===e?i:po),await this._(t()),this.busy=!1}stop(){let t=this.snail;this.round++,
this.busy=!1,t.moves=[],t.sink=0,t.look={...t.look,s:0,sway:0,sag:0}}wait(t){return this._(new Promise(e=>Q(e,this.world.still?0:t)))}think(t){let e=this.world;if(this.trial&&this.
tried(t),!this.on||e.empty){this.all.length&&this.clear();return}if(this.off&&!this.off.snail&&(this.off=null),this.count(t),this.opens&&(this.opens.pet.dead||this.opens.pet.run!==
this.opens.run))return this.hurry();if(this.acts||!e.family.length||t-e.born<F8)return;let o=this.box.due();if(!this.here.length){o?.ready&&!this.off&&this.enter();return}if(!(this.
snail||this.bundle).ground){if(!this.snail&&this.state==="here")return this.fall();this.lost||=t,t-this.lost>3e3&&this.empty();return}if(this.lost=0,this.state==="way")this.crawl(o);else if(this.
state==="cloth")this.tidy(t);else if(this.state==="here"){if(this.asked)return this.asked=!1,this.open(!0);if(this.wish&&(t>this.wish||e.family.some(i=>i.pack.hands&&e.free(i,!0))))
return this.open(!0);o?.ready?!e.calm()&&!this.box.hush()&&this.waited>Qo.alone?this.open():this.snail&&t>this.stays?this.leave():this.snail&&this.rest(t):this.run(()=>this.home())}}enter(){
let t=this.world,e=t.standing(t.pets[0]).filter(l=>!l.hang&&!l.high&&l.x1-l.x0>190*t.unit),o=e.find(l=>l.key===t.pets[0].key)||e[0];if(!o)return;let i=t.unit,s=t.exits(o,1),r=s?o.x1+
26*i:o.x1-30*i,n=Math.max(o.x0+this.needs(),G(o.x0,o.x1,.52));this.route={key:o.key,to:Math.min(o.x1-40*i,Math.max(n,o.x1-Y8*i)),out:s};let c=()=>this.off?.snail===h?this.off:this,
h=new Ci(t,{surface:o.key,x:r,look:{load:"bundle",q:0,eyes:"open",cap:0},pic:ww,mid:Rc.x,press:()=>c().take(),carry:{can:()=>c().loose,up:()=>c().lift(),move:(l,f)=>c().move(l,f),down:()=>c().
drop()},name:t.t("snailParcel"),z:3});this.snail=h,h.flip=!0,this.tucked=!1,this.state="way",this.edges(),!s&&(this.snail.sink=1,this.run(()=>this._(this.snail.over(900,l=>this.snail.
sink=1-l))))}needs(){let t=this.world.unit;return(gw+wn)*t+Math.max(...this.world.pets.map(e=>this.far(e)+e.half))+4*t}far(t){let e=t.pack.hands&&t.pack.states.take?.[0];return e?(Qa(
t.pack,yn,un,!0),Math.abs(kh(t.pack,e,0,yn,this.snail&&!this.bundle?this.snail.flip?1:-1:-this.way)?.[0]||t.lays/t.cell)*t.cell):t.lays}edges(){let t=this.snail,e=t.ground,o=Rc.w*this.
world.unit;t.side=!e||!this.route.out?0:t.x+o>e.x1?1:t.x-o<e.x0?-1:0}crawl(t){let e=this.world,o=this.snail;if(!t?.ready)return this.run(()=>this.home());if(this.asked)return this.
run(()=>this.unload());if(o.x-this.route.to>4*e.unit)return this.run(()=>this.steps(Math.min(4,Math.ceil((o.x-this.route.to)/(mw*e.unit)))));this.run(()=>this.unload())}rest(t){let e=this.
snail;if(t<this.blinks||this.world.still||(this.blinks=t+2600+Math.random()*3400,this.tucked))return;let o=Math.random()<.4?st([-1,1]):0;e.look={...e.look,eyes:"shut"},e.over(130,i=>i===
1&&this.snail===e&&(e.look={...e.look,eyes:"open",look:o}))}async steps(t,e=1){let o=this.snail,i=o.flip?-1:1;for(let s=0;s<t;s++){let r=o.x,n=this.world.unit;await this._(o.over(P8/
e,c=>{let h=Math.round((1-Math.cos((c<.5?c*2:2-c*2)*Math.PI))*2);o.x=r+i*n*(c<.5?h:mw-h),o.look={...o.look,s:h/4,f:Math.floor(Y()/80)%60,sway:c>.2&&c<.45?-1:c>.7&&c<.95?1:0},this.edges()}))}
o.look={...o.look,s:0,sway:0}}async wakes(){this.tucked=!1,await this.pose({cap:0,peek:1,eyes:"open"},420),await this.pose({look:1},260);for(let[t,e]of[[.65,130],[.35,130],[.2,110],
[0,60]])await this.pose({q:t,look:0,peek:0},e)}async turn(){let t=this.snail;for(let[e,o]of[[.2,90],[.35,90]])await this.pose({q:e},o);t.flip=!t.flip,await this.pose({q:.2},90),t.look=
{...t.look,q:0}}take(){let t=this.world;if(t.touched=Y(),!this.held){if(this.state==="here")return this.open(!0);this.state!=="way"||this.asked||(this.asked=!0,!(this.bundle||!this.
box.due()?.ready||this.snail.y!==null)&&(this.stop(),this.run(()=>this.unload())))}}get loose(){return!this.opens&&(this.state==="here"?!this.busy:!this.bundle)}lift(){let t=this.world,
e=this.snail,o=this.bundle,i=e.y??e.ground.y;if(this.stop(),Object.assign(this,{held:!0,tucked:!0}),Object.assign(e,{y:i,side:0}),e.el.classList.add("pxm-held"),e.el.style.zIndex=5,
t.sounds.effect("hop",{x:e.x,loud:.4,pitch:1.2}),o){this.state="way",this.wish=0;let s=o.x;o.el.style.pointerEvents="none",o.look={flat:0,sway:0,ears:0,string:0},o.over(150,r=>{o.x=
G(s,e.x,r),o.lift=(o.ground.y-e.y+Ic*t.unit)*r,r===1&&this.pack()})}this.run(async()=>{for(let[s,r]of[[.35,50],[.65,60]])await this.pose({q:s,eyes:"wide",look:0},r);await this.pose(
{q:1,eyes:"open",cap:4},500),await this.pose({cap:0,peek:1},0)})}pack(){this.bundle&&(this.bundle.remove(),this.bundle=null,this.snail.look={...this.snail.look,load:"bundle"})}move(t,e){
let o=this.snail;this.held&&(o.look={...o.look,sway:Math.abs(t-o.x)>2?Math.sign(o.x-t)*(o.flip?-1:1):0},Object.assign(o,{x:t,y:e}),this.world.wake())}under(t,e){let o=this.world,i=o.
standing(o.pets[0]).filter(r=>!r.hang&&r.x1-r.x0>60*o.unit),s=r=>Math.max(r.x0-t,t-r.x1,0);return i.filter(r=>!s(r)&&r.y>=e-3).sort((r,n)=>r.y-n.y)[0]||i.sort((r,n)=>s(r)-s(n)||Math.
abs(r.y-e)-Math.abs(n.y-e))[0]}drop(){let t=this.world,e=this.snail,o=t.unit;if(!this.held)return;t.touched=Y(),this.stop(),this.pack(),this.held=!1,e.el.classList.remove("pxm-held"),
e.el.style.zIndex=this.state==="home"?0:3;let i=this.under(e.x,e.y);if(!i)return this.clear();e.surface=i.key;let s={x:e.x,y:e.y},r=S(e.x,i.x0+24*o,Math.max(i.x0+24*o,i.x1-24*o)),n=Math.
max(0,i.y-e.y);this.route={key:i.key,to:r,out:t.exits(i,1)},this.run(async()=>{await this._(e.over(Math.max(80,Math.sqrt(2*n/bw)*1e3),c=>{e.x=G(s.x,r,Math.min(1,c*1.5)),e.y=G(s.y,e.
ground?.y??i.y,n?c*c:c)})),e.y=null,t.sounds.effect(n>60?"bundle":"step",{x:e.x,loud:.5}),n>60&&this.dust(e.x,7);for(let[c,h]of[[3,60],[2,60],[-1,70],[0,60]])await this.pose({sag:c,
cap:0,peek:0,q:1},h);await this.wakes(),this.state==="home"&&await this.home()})}pose(t,e){return this.snail.look={...this.snail.look,...t},this.wait(e)}async unload(){let t=this.world,
e=this.snail,o=t.unit,i={flat:0,sway:0,ears:0,string:0},s=f=>f<0?e.x-e.ground.x0:e.ground.x1-e.x;t.sounds.effect("snailbell",{x:e.x,loud:.6}),this.tucked&&await this.wakes(),await this.
pose({eyes:"glad"},this.asked?160:520),s(e.flip?-1:1)<this.needs()&&s(e.flip?1:-1)>s(e.flip?-1:1)&&await this.turn();let r=this.way=e.flip?-1:1,n=S(e.x+r*gw*o,e.ground.x0+16*o,e.ground.
x1-16*o);await this.room(n,r),await this.pose({eyes:"open",sag:1,sway:-1},110),await this.pose({sag:2,sway:-2,eyes:"shut"},230),this.put(e.x-r*o,i);let c=this.bundle;c.lift=Ic*o,e.
look={...e.look,load:"",sag:-1,sway:0,eyes:"open",look:1},t.sounds.effect("whoosh",{x:e.x,loud:.4,pitch:1.5});let h=c.x;await this._(c.over(500,f=>{c.x=G(h,n,f),c.lift=o*(G(Ic,0,f*
f)+42*Gt(f)*(1-f*.3)),c.look={...i,sway:(f<.6?-2:1)*-r,flat:f>.15&&f<.85?-2:0,ears:f>.55?-2:1},f>.25&&e.look.sag&&(e.look={...e.look,sag:0})})),t.sounds.effect("bundle",{x:n,loud:.8}),
this.dust(n,9);for(let[f,k,d]of[[5,0,60],[4,3,60],[1,4,50],[-2,1,70],[-1,-2,60],[1,-1,60],[0,0,60]])c.look={...i,flat:f,ears:k,string:f<5?r:0},await this.wait(d);c.look={...i,string:r},
this.state="here",this.asked||await this.pose({eyes:"glad"},700),this.stays=Y()+$8,e.look={...e.look,eyes:"open",look:1};let l=t.family.filter(f=>t.free(f)&&f.key===e.surface).sort(
(f,k)=>Math.abs(f.x-n)-Math.abs(k.x-n))[0];l&&!l.busy&&!this.asked&&l.say(t.t("snailHere"),null,2600)}leave(){let t=new a(this.world,null),{snail:e,route:o,tucked:i}=this;Object.assign(
t,{snail:e,route:{...o},tucked:i}),this.snail=null,this.off=t,t.run(()=>t.home())}fall(){let t=this.world,e=this.bundle,o=t.unit,i=e.low??0,s=this.under(e.x,i);if(!s)return;let r=e.
x,n=S(e.x,s.x0+16*o,Math.max(s.x0+16*o,s.x1-16*o)),c=Math.max(0,s.y-i);e.surface=s.key,e.y=i,this.run(async()=>{await this._(e.over(Math.max(80,Math.sqrt(2*c/bw)*1e3),l=>{e.x=G(r,n,
Math.min(1,l*1.5)),e.y=G(i,e.ground?.y??s.y,c?l*l:l)})),e.y=null,t.sounds.effect("bundle",{x:n,loud:.6}),this.dust(n,7);let{look:h}=e;for(let[l,f]of[[4,60],[1,50],[-2,70],[0,0]])e.
look={...h,flat:l},await this.wait(f)})}async room(t,e){let o=this.world,i=o.family.filter(r=>r.key===this.snail.surface&&o.free(r,!0)&&Math.abs(r.x-t)<r.half+34*o.unit);if(!i.length||
o.still)return;let s=i.map((r,n)=>new Promise(c=>r.go(async()=>{let[h,l]=r.range();await r.walk(S(t+e*(r.half+(42+24*n)*o.unit),h,l)),r.dir=-e,c(),r.loop(r.pick("quiet")),await r.wait(
2600)},"moment")));await Promise.race([this._(Promise.all(s)),this.wait(2500)])}put(t,e){let o=this.world,i={surface:this.snail.surface,x:t,look:e,pic:Cc,mid:us.x};this.bundle=new Ci(
o,{...i,press:()=>{o.touched=Y(),this.open(!0)},name:o.t("snailParcel"),z:3})}dust(t,e=8){let o=(this.bundle||this.snail).ground,i=this.world,s=i.unit;if(!(!o||i.still))for(let r=0;r<
e;r++){let n=ee("div","pxm-extra",i.layer),c=r%2?1:-1,h=(12+Math.random()*12)*s,l=(f,k)=>`translate(${ae(t+c*f)}px,${ae(o.y-k)}px)`;n.style.cssText=`width:${2*s}px;height:${2*s}px;\
background:${r%3?"#e9edf5":"#b9c2d4"}`,n.animate([{transform:l(8*s,2*s),opacity:1},{transform:l(h*.8,(4+Math.random()*4)*s),opacity:1},{transform:l(h,3*s),opacity:0}],{duration:380+
Math.random()*200,easing:"ease-out"}).onfinish=()=>n.remove()}}open(t=!1){let e=this.world,o=this.bundle;if(this.state!=="here"||this.busy&&!this.opens)return;if(this.opens)return this.
hurry();let i=(k,d)=>Math.abs(k.x-o.x)-Math.abs(d.x-o.x),{x0:s=o.x,x1:r=o.x}=o.ground||{},n=(this.way<0?o.x-s:r-o.x)-wn*e.unit,c=e.family.filter(k=>k.pack.hands&&k.pack.states.take&&
!k.gone&&n>this.far(k)+k.half-4&&e.reach(k).some(d=>d.key===o.surface)),h=c.filter(k=>e.free(k,!0)).sort(i);if(!h.length&&c.length&&!e.still&&!this.wish){if(!t)return;this.wish=Y()+
5e3,o.over(420,k=>o.look={...o.look,sway:k<1?Math.round(2*Math.sin(k*4*Math.PI)):0});return}this.wish=0;let l=null,f=this.box.open(k=>(l=h.find(d=>d.pack===k)||h.find(d=>d.key===o.
surface)||h[0],l||e.family.find(d=>d.pack===k)||e.family[0]));if(this.opener=l,this.opens={loot:f,pet:f.pet,run:0,given:!1},!l||e.still)return this.hurry();l.go(async()=>{if(!await this.
meet(l))return this.hurry();let k=l.scene=new Le(l);await k._(this.unpack(k,f));let d=f.find?Uf.indexOf(Ka(f.find.thing)):-1;k.close(),l.scene===k&&(l.scene=null),this.opens=null,this.
run(()=>this.home()),await l.act(d>0?"party":"happy")},"secret"),l.asked=t,this.opens.run=l.run}async meet(t){let e=this.bundle,{way:o}=this,i=e.x+o*wn*this.world.unit;return t.approach(
{surface:e.surface,x:i,live:!0},this.far(t),o)}async unpack(t,e){let o=this.world,i=t.pet,s=this.bundle,r=this.snail,{u:n}=t,{find:c}=e,h=c?Uf.indexOf(Ka(c.thing)):-1,l=h>1?Kf[h]:"",
f=Math.sign(i.x-s.x),k=t.ground.y+n,d=i.pack.states.take[0],u=N=>s.look={flat:0,sway:0,ears:0,string:0,...N},w=N=>r&&(r.look={...r.look,load:"",...N});w({eyes:"open",look:1}),i.hush(),
i.dir=-f;let p=!0,m=()=>{let{id:N,f:C}=i.player,_=i.pack.total(N),B=kh(i.pack,N,N===d?S(C,0,_-1):C%_,yn,i.dir);return B&&[i.x+(i.mirrored?-1:1)*B[0]*i.cell,i.y-(B[1]+1)*i.cell]};t.
line("#f2b84a",n,()=>{if(!p)return null;let N=m(),C=N&&k-N[1]>5*n;return C&&s.look.string&&u({...s.look,string:0}),C?[s.x+(s.look.sway+f*4)*n,k-(13-s.look.flat)*n,...N]:[0,-90,1,-90]},
null,"#8a4a1c"),await t.play(d,{item:yn,skip:!0,rate:1.6}),t.set(i.pack.moves.carry.id,{item:yn,had:!0,steady:!0,rate:.7});let y=i.x,b=async(N,C,_)=>{o.sounds.effect("strain",{x:s.
x,loud:.5,pitch:1+C/30,asked:i.asked}),await t.carry(N,B=>{let H=it(Math.min(1,B*1.5));i.x=y+f*C*n*H;let D=_&&B>.45?Math.floor(B*N/45)%2?1:-1:0;u({sway:f*Math.round(3*H)+D,flat:-Math.
round(3*H),light:l&&B>.3?l:""})})},g=async()=>{o.sounds.effect("boing",{x:s.x,loud:.4,pitch:1.4});let N=i.x;t.carry(200,C=>i.x=G(N,y,it(C)));for(let[C,_,B]of[[-3,2,60],[2,-1,60],[-2,
1,60],[1,0,60],[0,0,60]])u({sway:C*f,flat:_,light:l}),await t.wait(B)},M=h>1?this.audience(i,s.x):[];if(h>1){w({eyes:"wide"});let N=this.shine(t,s.x,k-12*n,l,h);if(await b(420,4),await g(),
h>3){o.sounds.effect("drumroll",{x:s.x,loud:.7,asked:i.asked});for(let C of[4,7])await t.carry(210,_=>{s.lift=C*n*Gt(_),u({flat:_>.1&&_<.9?-2:0,ears:_>.5?-2:2,light:l})}),o.sounds.
effect("bundle",{x:s.x,loud:.5}),u({flat:4,ears:2,light:l}),await t.wait(80);await b(620,7,!0),await t.wait(170)}else await b(h>2?520:380,6,h>2);N()}else await b(360,5);p=!1,o.sounds.
effect("unknot",{x:s.x,loud:.8,asked:i.asked});let x=m()||[i.x,i.y-12*n];this.string=new Ci(o,{surface:s.surface,x:x[0],pic:()=>pn,mid:pn.w>>1,z:1});let{string:v}=this,W=k-x[1];v.over(
420,N=>{v.x=G(x[0],s.x+f*34*n,N),v.lift=G(W,0,N*N)+10*n*Gt(N)}),t.set(i.has("happy")?"happy":i.idle());let A=i.x;t.carry(300,N=>i.x=G(A,y,N)+f*4*n*Gt(N)),u({flat:5,ears:4,light:l}),
t.burst(s.x,k-16*n,["#8fe9da","#46bfb4","#fff6dc"],6+3*Math.max(0,h),(22+6*Math.max(0,h))*n,2*n),await t.wait(70),this.inside=new Ci(o,{surface:s.surface,x:s.x,look:{open:0,inside:!0},
pic:Cc,mid:us.x,z:3}),s.el.before(this.inside.el);let O=N=>{this.inside.look={open:N,inside:!0},s.look={open:N}};for(let[N,C]of[[0,60],[.22,50],[.5,50],[.62,70],[.5,60],[.55,90]])O(
N),await t.wait(C);let R=N=>k-G(13,3,N)*n+n,j=async(N,C)=>{let _=N.h*n,B=t.prop(N,s.x,R(.55));return this.inside.el.after(B.el),B.el.style.zIndex=3,B.at(s.x,R(.55),_),O(.62),o.sounds.
effect("hop",{x:s.x,loud:.45,pitch:C,asked:i.asked}),await t.carry(130,H=>B.at(s.x,R(.55),_*(1-it(H)))),O(.5),B.el.style.zIndex=5,B},F=[];for(let N=0;N<e.snacks.length;N++){let C=await j(
i.pack.thing(e.snacks[N].id),1.1+N*.16);F.push(this.keep(t,C,i,R(.55))),await t.wait(110)}for(let N=0;N<e.coins;N++){let C=await j(aa,1.5+N*.12);F.push(this.toss(t,C,N,f,R(.55),k)),
await t.wait(120)}if(c&&t.set(i.pick("quiet")),c)await this.reveal(t,c,h,{base:k,wide:O,lip:R,watch:M,eyes:w});else{o.sounds.effect("unfold",{x:s.x,loud:.5});for(let[N,C]of[[.75,60],
[1,70],[.88,60],[1,60]])O(N),await t.wait(C);w({eyes:"glad"})}await t.all(F),e.coins&&await t.wait(250)}keep(t,e,o,i,s=this.bundle.x,r=!1){let{u:n}=t;return t.carry(480,c=>{let h=it(
c),l=o.y-o.pack.body.h*o.cell*.3;e.at(G(s,o.x,h),G(i,l,h)-26*n*Gt(c)),r&&(e.el.style.transform+=" scaleX(-1)"),c>.62&&(e.el.style.zIndex=0)}).then(()=>e.away(0))}async toss(t,e,o,i,s,r){
let n=this.world,{u:c}=t,h=this.bundle.x,l=h-i*(26+o*9)*c,f=-1;await t.carry(560,d=>{let u=Math.floor(d*14)%vw.length;if(u!==f){let w=vw[f=u];Me(e.el,aa.w,aa.h,Array.from({length:aa.
w*aa.h},(p,m)=>{let y=m%aa.w-(aa.w-w.w>>1);return y>=0&&y<w.w?w.px[Math.floor(m/aa.w)*w.w+y]:null}))}e.at(G(h,l,d),G(s,r,d*d)-40*c*Gt(d))}),e.away(0);let k=n.things.coin(t.pet,l,{on:this.
bundle.surface,alt:1});n.things.kick(k,0,150),Q(()=>n.things.pick(k,t.pet.asked),520+o*130)}audience(t,e){let o=this.world.pets.filter(i=>i!==t&&this.world.free(i)&&!i.roof&&!i.asleep);
for(let i of o)i.go(async()=>{i.dir=Math.sign(e-i.x)||i.dir,i.loop(i.pick("quiet")),await i.wait(9e3)},"moment");return o}shine(t,e,o,i,s){let r=!0,n=0;return(async()=>{for(;r;)this.
spark(t,e,o,st([i,"#fff6dc","#ffffff"]),14),await t.wait(Math.max(45,150-12*++n-10*s))})(),()=>r=!1}spark(t,e,o,i,s){let{u:r}=t,n=Math.random()*Math.PI,c=s*(.6+Math.random()*.8)*r;
t.bit(e,o,{color:i,size:st([r,2*r]),to:[[Math.cos(n)*c,-Math.sin(n)*c-4*r],[Math.cos(n)*c*1.3,-Math.sin(n)*c-2*r,0]],ms:420+Math.random()*380,easing:"ease-out"})}async reveal(t,e,o,{
base:i,wide:s,lip:r,watch:n,eyes:c}){let h=this.world,l=t.pet,{u:f}=t,{x:k}=this.bundle,d=Kf[o],u=Lf(e.pack,e.kind,e.thing),w=u.h*f,p=z8[o],m=Math.round(Math.max(12,u.h*.55)),y=t.prop(
u,k,r(.55));this.inside.el.after(y.el),y.el.style.zIndex=3,y.at(k,r(.55),w),await t.wait(o>2?200:90),p.rays&&this.rays(t,k,m,p.rays,d,p.ms+500),h.sounds.effect(`find${o+1}`,{x:k,loud:.65+
o*.05,asked:l.asked});let b=!1;await t.carry(o>2?520:400,g=>{let M=xw(g),x=G(.55,1,S(g*1.4-.2,0,1));s(x),y.at(k,r(x)-(5+o)*f*Gt(g),w*Math.max(0,1-Math.min(1,M*1.05))),g>.55&&!b&&(b=
!0,h.sounds.effect("unfold",{x:k,loud:.45}),y.el.style.zIndex=5)}),s(1),y.at(k,r(1));for(let g=0;g<p.sparks;g++)t.wait(g*(p.ms/p.sparks)*.7).then(()=>this.spark(t,k+(Math.random()-
.5)*u.w*f,i-Math.random()*w,st([d,"#fff6dc","#ffffff"]),12+4*o));if(o>2){h.sounds.effect("pop",{x:k,asked:l.asked});for(let g=0;g<(o>3?46:24);g++){let M=i-w*.6,x=(Math.random()-.5)*
(o>3?190:130)*f,v=(30+Math.random()*(o>3?70:40))*f,W=i-M-1.25*f;t.bit(k,M,{color:st([d,"#ffd34d","#ff5f6d","#5fd38a","#6ea0ff","#ffffff"]),size:2.5*f,to:[[x*.45,-v*.85],[x*.65,-v],
[x*.82,-v*.7],[x,W],[x,W,0]],ms:1100+Math.random()*700})}}t.bit(k,i-Math.max(w+15*f,(m+p.rays*.9)*f),{text:h.line(e.thing.name),color:o>3?"#ffffff":d,size:Math.max(15,9*f),to:[[0,-9*
f],[0,-11*f],[0,-12*f,0]],ms:p.ms+900,easing:"ease-out"}),c({eyes:o>2?"wide":"glad"});for(let g of n)g.go(()=>g.act(o>2?"party":"happy"),"moment");await t.wait(p.ms),await this.give(
t,y,u,e,r(1)),c({eyes:"glad"})}rays(t,e,o,i,s,r){if(t.still)return;let n=2*i+1,c=i+o,h=()=>Array(n*c).fill(null),l=t.prop({w:n,h:c,px:h()},e,t.ground.y+t.u);l.el.style.zIndex=0;let f="";
t.carry(r,k=>{let d=Math.round(i*Math.min(1,xw(Math.min(1,k*5)),(1-k)*6)),u=Math.floor(k*r/90),w=`${d} ${u}`;if(w===f||d<4)return;f=w;let p=U8(d,u*.05,s),m=h(),y=i-d;p.px.forEach((b,g)=>{
let M=y+Math.floor(g/p.w);b&&M<c&&(m[M*n+y+g%p.w]=b)}),Me(l.el,n,c,m)}).then(()=>l.away(0))}place(t,e){let[o,i]=e.at||[0,t.pack.body.h*(e.how==="colours"?1.15:.8)];return[t.x+(t.mirrored?
-1:1)*o*t.cell,t.y-(i-1)*t.cell]}async give(t,e,o,i,s){let r=this.world,{u:n}=t,{x:c}=this.bundle,h=r.family.find(p=>p.pack===i.pack)||t.pet,l=!h.gone&&!h.roof&&this.box.look(i),f=()=>{
this.opens.given=!0,this.tries(h,i,l)};if(!l)return this.opens.given=!0,this.keep(t,e,h,s);let k=()=>this.place(h,o),d=h.mirrored;r.sounds.effect("hop",{x:c,loud:.45,pitch:.9,asked:t.
pet.asked}),await t.carry(o.how==="worn"?480:560,p=>{let[m,y]=k();e.at(G(c,m,it(p)),G(s,y,it(p))-30*n*Gt(p)),d&&p>.5&&(e.el.style.transform+=" scaleX(-1)")});let[u,w]=k();if(o.how===
"colours"){let p=i.thing.swatch;await t.carry(220,m=>e.at(u,w,0,Math.PI*.8*it(m))),r.sounds.effect("splash",{x:u,loud:.6});for(let m=0;m<22;m++){let y=(Math.random()-.5)*h.half*1.6;
t.bit(u+y*.4,w,{color:p,size:st([2,3])*n,delay:m*14,to:[[y,h.pack.body.h*h.cell*.6],[y*1.1,w===void 0?0:h.y-w,1],[y*1.1,h.y-w,0]],ms:480,easing:"ease-in"})}await t.wait(230),f(),t.
carry(260,m=>e.at(u,w,0,Math.PI*.8*(1-it(m)))).then(()=>(e.el.style.zIndex=0,t.carry(300,m=>e.at(u,G(w,h.y-h.pack.body.h*h.cell*.3,m*m))).then(()=>e.away(0))));return}r.sounds.effect(
"dressed",{x:u,loud:.6}),o.how==="costume"&&t.burst(u,h.y-h.pack.body.h*h.cell*.5,["#ffffff","#e9edf5",Kf[Uf.indexOf(Ka(i.thing))]],26,34*n,3*n),f(),e.away(0),h.wobble(.1)}hurry(){
let{loot:t,pet:e,run:o,given:i}=this.opens,s=this.world,{find:r}=t;if(this.opens=null,r&&!i){let c=s.family.find(l=>l.pack===r.pack),h=c&&!c.gone&&this.box.look(r);h&&this.tries(c,
r,h)}e?.run===o&&o&&!e.dead&&e.go(()=>e.act(r?"party":"happy"),"moment");let n=[r&&r.thing.name,t.coins&&s.t("coins",{n:t.coins}),...t.snacks.map(c=>c.name)].filter(Boolean);if(e&&
!e.dead&&s.news(e,s.t("snailBrought",{what:n.map(c=>s.line(c)).join(", ")}),"looks"),!!this.bundle){if(this.bundle.look={open:1},s.sounds.effect("unfold",{x:this.bundle.x,loud:.5}),
this.inside?this.inside.look={open:1,inside:!0}:(this.inside=new Ci(s,{surface:this.bundle.surface,x:this.bundle.x,look:{open:1,inside:!0},pic:Cc,mid:us.x,z:3}),this.bundle.el.before(
this.inside.el)),!this.string){let{surface:c,x:h}=this.bundle;this.string=new Ci(s,{surface:c,x:h+this.way*34*s.unit,pic:()=>pn,mid:pn.w>>1})}this.run(()=>this.home())}}tries(t,e,o){
t.tryOn(o),this.trial={q:t,find:e,until:Y()+Mw}}tried(t){let{q:e,find:o,until:i}=this.trial,s=this.world;if(e.dead||!e.tries)return this.trial=null;if(!(t<i||!s.free(e,!0)&&t<i+4*Mw)){
if(this.trial=null,!s.free(e,!0)||s.still)return e.tryOn(null),this.kept(e,o);e.go(async()=>{let r=e.scene=new Le(e);await r._(this.change(r,e,o)),r.close(),e.scene===r&&(e.scene=null),
this.kept(e,o),await e.act("happy")},"moment")}}kept(t,e){let o=this.world;o.news(t,o.t("snailKept",{what:o.line(e.thing.name)}),"looks","",()=>this.box.wear(e))}async change(t,e,o){
let i=this.world,{u:s}=t,r=Lf(o.pack,o.kind,o.thing),[n,c]=this.place(e,r),h=e.y-e.pack.body.h*e.cell*.5;if(r.how==="colours"){e.wobble(.2),i.sounds.effect("splash",{x:n,loud:.5,pitch:1.2});
for(let f=0;f<26;f++){let k=f%2?1:-1,d=e.half+(6+Math.random()*22)*s;t.bit(e.x+k*e.half*.7,h-Math.random()*e.half*.6,{color:o.thing.swatch,size:st([2,3])*s,delay:f*9,to:[[k*d*.5,-10*
s],[k*d*.8,e.y-h],[k*d*.8,e.y-h,0]],ms:460,easing:"ease-in"})}return e.tryOn(null),t.wait(540)}let l=t.prop(r,n,c);l.at(n,c),r.how==="costume"&&t.burst(e.x,h,["#ffffff","#e9edf5","\
#cfd6e6"],22,30*s,3*s),i.sounds.effect("dressed",{x:n,loud:.45,pitch:.85}),e.tryOn(null),await this.keep(t,l,e,c,n,r.how==="worn"&&e.mirrored)}async home(){let t=this.world,e=this.
snail,o=this.bundle,i=t.unit;if(this.asked=!1,!e){this.state="cloth";return}if(this.state="home",e.el.style.zIndex=0,e.el.ariaLabel=t.t("snail"),this.tucked&&await this.wakes(),o){
let c=e.flip?-1:1;o.lift=0,o.el.style.pointerEvents="none",await this.wait(350),e.look={...e.look,eyes:"open",look:1},await this.steps(1,1.8),await this.wrap(),e.look={...e.look,sag:1};
let h=o.x;t.sounds.effect("hop",{x:o.x,loud:.4}),await this._(o.over(500,l=>{o.x=G(h,e.x-c*i,l),o.lift=i*((Ic+1)*l+40*Gt(l))})),o.remove(),this.bundle=null,e.look={...e.look,load:"\
cloth",sag:2,eyes:"shut"},await this.wait(110),await this.pose({sag:0,eyes:"glad"},650)}else e.look={...e.look,load:""};e.look={...e.look,eyes:"open",look:0};let s=e.ground;if(!s)return this.
empty();let r=t.exits(s,1)||!t.exits(s,-1)?1:-1;r>0===e.flip&&await this.turn(),this.route.out=t.exits(s,r);let n=()=>r>0?e.x>(e.ground?.x1??-1)+34*i*(this.route.out?1:-1):e.x<(e.ground?.
x0??1e9)-34*i*(this.route.out?1:-1);for((r>0?s.x1-e.x:e.x-s.x0)>H8*i&&await this.slideOff(r);!n();)await this.steps(1,1.3);this.route.out||await this._(e.over(700,c=>e.sink=c)),this.
empty()}async wrap(){let t=this.world,e=this.bundle,o=t.unit;this.inside?.remove(),this.inside=null;for(let s of[1,2])t.sounds.effect("page",{x:e.x,loud:.35,pitch:.9+s*.15}),e.look=
{folds:s},await this.wait(150);let{string:i}=this;if(i){let s=i.x;await this._(i.over(240,r=>(i.x=G(s,e.x,r),i.lift=14*o*Gt(r)+5*o*r))),i.remove(),this.string=null}e.look={folds:3},
await this.wait(140)}tidy(t){let e=this.world,o=this.bundle,i=e.family.filter(n=>e.free(n)&&(!n.busy||n.busy==="act")&&e.reach(n).some(c=>c.key===o.surface)),s=i.sort((n,c)=>(n.key!==
o.surface)-(c.key!==o.surface)||Math.abs(n.x-o.x)-Math.abs(c.x-o.x))[0];if(o.el.style.pointerEvents="none",e.still)return this.empty();if(this.lay||=t,this.opener&&!i.includes(this.
opener)&&!this.opener.dead&&t-this.lay<6e3)return;let r=i.includes(this.opener)?this.opener:s;!r||this.folds>t||(this.folds=t+12e3,r.go(async()=>{!await r.approach({surface:o.surface,
x:o.x,live:!0},r.half+28*e.unit,Math.sign(r.x-o.x))||this.bundle!==o||(r.loop(r.pick("quiet")),this.run(()=>this.fold(r)),await r.wait(1300),this.folds=0)},"moment"))}async fold(t){
let e=this.world,o=this.bundle,i=e.unit;await this.wrap();let{x:s,y:r}={x:o.x,y:o.ground?.y??t.y};e.sounds.effect("hop",{x:s,loud:.4}),await this._(o.over(480,n=>{let c=it(n);o.x=G(
s,t.x,c),o.lift=G(0,r-t.y+t.pack.body.h*t.cell*.3,c)+26*i*Gt(n),n>.62&&(o.el.style.zIndex=0)})),this.empty()}async slideOff(t){let e=this.snail,o=this.world.unit,{x:i}=e,s=()=>(t>0?
e.ground?.x1??i:e.ground?.x0??i)+t*36*o*(this.route.out?1:-1);for(let[r,n]of[[.35,70],[.65,80],[1,160]])await this.pose({q:r},n);this.world.sounds.effect("whoosh",{x:i,loud:.4,pitch:.8}),
await this._(e.over(S(Math.abs(s()-i)/o*5,900,2600),r=>{e.x=G(i,s(),r*r),this.edges()}))}};function Ow(a,{from:t,up:e,move:o,down:i}){let s=a.onclick,r=null,n=!1;a.onclick=c=>{n||s?.(c)},a.onpointerdown=c=>{c.button||(n=!1,r={x:c.clientX,y:c.clientY,at:null},a.setPointerCapture(
c.pointerId))},a.onpointermove=c=>{if(!r)return;let h=c.clientX-r.x,l=c.clientY-r.y;if(!r.at){if(Math.hypot(h,l)<=6||(n=!0,r.at=t(),!r.at))return;e()}o(r.at.x+h,r.at.y+l)},a.onpointerup=
a.onpointercancel=()=>{let c=r;r=null,c?.at&&i(),Q(()=>n=!1)}}var uo=194,Ia=104,Eo=97,$=0,K=194,z=0,Bt=104,tt="#17131c",Ww=new Map,mn=a=>{let t=Ww.get(a);return t||Ww.set(a,t=[1,3,5,7].map(e=>e<a.length?parseInt(a.slice(e,e+2),16):255)),t};function Jt(a=0,t=0,e=0){$=-a,K=194+a,z=-t,Bt=104+e;let o=new Ca(194+a*2,Bt-z);return o.ox=a,o.oy=t,o}var E=a=>{let t=Math.sin(a*127.1+11.7)*43758.5453;return t-Math.floor(t)},P=(a,t,e)=>{
let o=mn(a),i=mn(t);return"#"+[0,1,2].map(s=>Math.round(o[s]+(i[s]-o[s])*e).toString(16).padStart(2,"0")).join("")},zt=a=>[P(a,"#1a1030",.42),a,P(a,"#fff0cf",.28),P(a,"#fff6e0",.58)],
Ew=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],_w=(a,t,e,o)=>Math.floor(a*o+.5+(Ew[e%4*4+t%4]/16-.5)*.45)/o,Ca=class a{constructor(t,e){this.w=t=Math.ceil(t),this.h=e=Math.ceil(e),this.
ox=this.oy=0,this.only=null,this.data=new Uint8ClampedArray(t*e*4),this.box=[t,e,-1,-1]}put(t,e,o){if(t=Math.round(t)+this.ox,e=Math.round(e)+this.oy,t<0||e<0||t>=this.w||e>=this.h||
this.only&&!this.only((e*this.w+t)*4))return;let i=this.box;t<i[0]&&(i[0]=t),e<i[1]&&(i[1]=e),t>i[2]&&(i[2]=t),e>i[3]&&(i[3]=e);let[s,r,n,c]=mn(o),h=(e*this.w+t)*4,l=this.data;if(c===
255||!l[h+3])l.set([s,r,n,c],h);else{let f=c/255;l[h]+=(s-l[h])*f,l[h+1]+=(r-l[h+1])*f,l[h+2]+=(n-l[h+2])*f,l[h+3]=Math.max(l[h+3],c)}}rect(t,e,o,i,s){for(let r=0;r<i;r++)for(let n=0;n<
o;n++)this.put(Math.round(t)+n,Math.round(e)+r,s)}ell(t,e,o,i,s){for(let r=Math.ceil(e-i);r<=e+i;r++)for(let n=Math.ceil(t-o);n<=t+o;n++)((n-t)/o)**2+((r-e)/i)**2<=1&&this.put(n,r,
s)}line(t,e){for(let o=1;o<t.length;o++){let[i,s]=t[o-1],[r,n]=t[o],c=Math.max(Math.abs(r-i),Math.abs(n-s),1);for(let h=0;h<=c;h++)this.put(i+(r-i)*h/c,s+(n-s)*h/c,e)}}poly(t,e){let o=t.
map(i=>i[1]);for(let i=Math.min(...o);i<=Math.max(...o);i++){let s=[];for(let r=0,n=t.length-1;r<t.length;n=r++){let[c,h]=t[r],[l,f]=t[n];h>i!=f>i&&s.push(c+(i-h)*(l-c)/(f-h))}s.sort(
(r,n)=>r-n);for(let r=0;r+1<s.length;r+=2)for(let n=Math.ceil(s[r]);n<=s[r+1];n++)this.put(n,i,e)}this.line([...t,t[0]],e)}art(t,e,o,i){o.forEach((s,r)=>[...s].forEach((n,c)=>i[n]&&
this.put(t+c,e+r,i[n])))}part(t,e=tt){let o=new a(this.w,this.h),{w:i,h:s,ox:r,oy:n}=this;o.ox=r,o.oy=n,t(o),this.ox=this.oy=0;let c=(d,u)=>d>=0&&u>=0&&d<i&&u<s&&o.data[(u*i+d)*4+3],
[h,l,f,k]=o.box;for(let d=Math.max(0,l-1);d<=Math.min(s-1,k+1);d++)for(let u=Math.max(0,h-1);u<=Math.min(i-1,f+1);u++){let w=(d*i+u)*4;o.data[w+3]?this.data.set(o.data.subarray(w,w+
4),w):(c(u-1,d)||c(u+1,d)||c(u,d-1)||c(u,d+1))&&this.put(u,d,e)}this.ox=r,this.oy=n}block(t,e,o,i,s,r){let[n,c,h,l]=zt(s);this.part(f=>{f.rect(t,e,o,i,c),f.rect(t,e,o,1,l),f.rect(t,
e+1,1,i-1,h),f.rect(t+o-1,e+1,1,i-1,n),f.rect(t,e+i-1,o,1,n)},r)}wood(t,e,o,i,s,r=0){this.block(t,e,o,i,s);let[n,,c]=zt(s);for(let h=1;h<i-1;h++)if(r&&h%r===0)this.rect(t,e+h,o,1,n);else if(E(
t*3+e+h*7)>.45){let l=E(t+h*13+e)*o,f=2+E(t+h*5)*o*.35;for(let k=0;k<f;k++)l+k>1&&l+k<o-2&&this.put(t+l+k,e+h,h%2?P(s,n,.4):P(s,c,.5))}}glow(t,e,o,i,s,r=.5,n=5){t+=this.ox,e+=this.
oy;let[c,h,l]=mn(s),f=this.data;for(let k=Math.max(0,Math.ceil(e-i));k<=Math.min(this.h-1,e+i);k++)for(let d=Math.max(0,Math.ceil(t-o));d<=Math.min(this.w-1,t+o);d++){let u=Math.hypot(
(d-t)/o,(k-e)/i),w=(k*this.w+d)*4;if(u>=1||!f[w+3])continue;let p=_w(1-u,d,k,n)*r*Math.min(1,Math.max(0,(f[w]+f[w+1]+f[w+2]-84)/90));f[w]+=(255-(255-f[w])*(1-c/255)-f[w])*p,f[w+1]+=
(255-(255-f[w+1])*(1-h/255)-f[w+1])*p,f[w+2]+=(255-(255-f[w+2])*(1-l/255)-f[w+2])*p}}shade(t,e="#160c22"){let[o,i,s]=mn(e),r=this.data;for(let n=0;n<this.h;n++)for(let c=0;c<this.w;c++){
let h=(n*this.w+c)*4,l=_w(t(c,n-this.oy),c,n,8);l<=0||!r[h+3]||(r[h]+=(o-r[h])*l,r[h+1]+=(i-r[h+1])*l,r[h+2]+=(s-r[h+2])*l)}}paste(t,e,o){for(let i=0;i<t.h;i++)for(let s=0;s<t.w;s++){
let r=(i*t.w+s)*4;t.data[r+3]&&e+s>=0&&e+s<this.w&&o+i>=0&&o+i<this.h&&this.data.set(t.data.subarray(r,r+4),((o+i)*this.w+e+s)*4)}}onto(t){return t.width=this.w,t.height=this.h,t.getContext(
"2d").putImageData(new xt(this.data,this.w,this.h),0,0),t}},me=(a,t)=>(Ew[(t&3)*4+(a&3)]+.5)/16;function re(a,t,e,o=z*.7){let i=t.length;for(let s=z;s<e;s++){let r=(s-o)/(e-o)*i-.5;
for(let n=$;n<K;n++)a.put(n,s,t[Math.max(0,Math.min(i-1,Math.floor(r+.5+(me(n,s)-.5)*.5)))])}}var na=(a,t,e)=>{let o=Math.floor(a/e),i=a/e-o,s=i*i*(3-2*i);return E(o+t*57.3)*(1-s)+
E(o+1+t*57.3)*s},Ht=(a,t,e)=>na(a,t,e)*.6+na(a,t+3,e/2.3)*.28+na(a,t+7,e/5)*.12,ri=(a,t,e,o)=>{let i=Math.floor(t/o),s=t/o-i,r=s*s*(3-2*s);return na(a,e+i*7.7,o)*(1-r)+na(a,e+(i+1)*
7.7,o)*r},ne=(a,t,e,o,i)=>a.ell(t,e,o+.3,o+.3,i);function Pe(a,t,e,o,i=1){t=Ce(t);for(let s=0;s<t*(1-z/e);s++){let r=Fe(E(s*3+i)),n=s<t?E(s*7+i+2)*e:z+E(s*7+i+2)*(3-z),c=E(s*5+i+4);
if(a.put(r,n,o[c>.75?0:c>.35?1:2]),c>.95)for(let[h,l]of[[1,0],[-1,0],[0,1],[0,-1]])a.put(r+h,n+l,o[1])}}function qt(a,t,e,o,i=.35){let s=new Map,r=new Map,n=6;t.forEach(([c,h,l])=>{
n=Math.max(n,l*2.1);for(let f=-Math.ceil(l);f<=l;f++)for(let k=-Math.ceil(l);k<=l;k++){if(k*k+f*f>l*l+l*.5||h+f>=o)continue;let d=Math.round(c+k),u=Math.round(h+f);s.set(d+","+u,[k/
l,f/l]),r.get(d)<=u||r.set(d,u)}});for(let[c,[h,l]]of s){let[f,k]=c.split(",").map(Number),d=h*i-l*.62+.42-(k-r.get(f))/n*.9+(me(f,k)-.5)*.14;a.put(f,k,d>.82?e[0]:d>.26?e[1]:d>-.34?
e[2]:e[3])}}function jw(a,t,e,o,i,s,r=1){let n=[],c=Math.max(2,Math.round(i/7));for(let h=0;h<c;h++){let l=h/c,f=o/2*(1-l)**.75,k=Math.max(2.6,i/c*(1.25-l*.35)),d=Math.max(1,Math.round(
f*2/(k*1.25)));for(let u=0;u<d;u++)n.push([t+(d<2?0:(u/(d-1)*2-1)*(f-k*.7))+(E(u*5+h*11+r)-.5)*k+(E(r+3)-.5)*l*o*.3,e-l*i-k*.3-E(u+h*7+r)*k*.5,k*(.75+E(u*3+h+r*2)*.5)])}qt(a,n.reverse(),
s,e)}function Ye(a,t){for(let e=-8,o=0;e>z+4;e-=24,o++)for(let i=-1;i<(K-$)/100;i++){if(E(o*11+i*5+3)>.62)continue;let s=$+40+i*100+E(o*7+i)*70,r=Math.max(z+10,e-E(o*3+i*9)*14),n=3.2+
E(o*5+i*3+2)*2.6;qt(a,[[s,r,n],[s+n*1.5,r-n*.6,n*1.3],[s+n*3.2,r-n*.1,n*1.05],[s+n*4.4,r+n*.4,n*.7],[s-n*1.2,r+n*.5,n*.6]],t,r+n*.9)}}function Ne(a,t,e,o,i,s=1,r=.72){let[n,c,h,l]=zt(
i),f=P(n,tt,.3),k=Math.max(2.6,Math.min(5.4,o*.34)),d=[],u=o*r;for(let p=-u+k*.8,m=0;p<=u-k*.5;p+=k*.92,m++){let y=o*Math.sqrt(Math.max(0,1-(p/u)**2))-k*.55,b=Math.max(1,Math.round(
y*2/(k*1.25))+1);for(let g=0;g<b;g++)d.push([t+(b<2?0:g/(b-1)*2-1)*y+(E(m*7+g+s)-.5)*k*.8,e+p+(E(m*3+g*5+s)-.5)*k*.8,k*(.82+E(g*3+m*5+s)*.5)])}let w=new Map;d.sort((p,m)=>p[1]-m[1]);
for(let[p,m,y]of d)for(let b=-Math.ceil(y);b<=y;b++)for(let g=-Math.ceil(y);g<=y;g++){let M=Math.round(p+g),x=Math.round(m+b*.92);Math.hypot(g,b)/y+(E(E(M)*97+x)-.5)*.3<=1&&w.set(M*
4096+x+1024,[g/y,b/y])}for(let[p,[m,y]]of w){let b=V(p,4096)-1024,g=Math.round((p-b-1024)/4096),M=(t-g)/o*.26-(b-e)/(u+1)*.46,x=-m*.46-y*.86+M+(E(E(Math.floor((g+(b&1))/2))*97+b)-.5)*
.4;a.put(g,b,x>.94?P(h,l,.6):x>.42?h:x>-.26?c:x>-.74?n:f)}}function Tc(a,t,e,o,i,s,{bark:r="#6e4a3a",seed:n=1,flat:c=.72,ink:h}={}){let[l,f,k]=zt(r),d=Math.max(1.4,i*.13),u=e-o+i*c;
a.part(w=>{for(let p=0;p<o-i*c*.9;p++){let m=d*(.8+Math.max(0,1-p/(i*.4))**2*.9),y=t+Math.sin(p/9+n)*d*.4;for(let b=-m;b<=m;b++)w.put(y+b,e-1-p,E(Math.round(b)*5+(p>>2))>.8?l:b<-m*
.3?k:b>m*.4?l:f)}for(let p of[-1,1])for(let m=0;m<i*.62;m++)w.rect(t+p*m*.9,u+i*c*.72-m*.7,2,1,p<0?f:l)},h),a.part(w=>Ne(w,t,u,i,s,n,c),h)}function Vf(a,t,e,o,i=0,s=.5){let r=[9e9,
0,0,0],n=9e9,c=Math.floor(a/e),h=Math.floor(t/o);for(let l=c-1;l<c+3;l++)for(let f=h-1;f<h+3;f++){let k=l*7.3+f*13.1+i,d=a-(l+(E(k)-.5)*s)*e,u=t-(f+V(l,2)/2+(E(k+.7)-.5)*s)*o,w=Math.
hypot(d,u*e/o);w<r[0]?[n,r]=[r[0],[w,k,d,u]]:w<n&&(n=w)}return[n-r[0],E(r[1]+3.3),r[2],r[3]]}function Qf(a,t,e,o,i=1,s=15,r=10){let[n,c,h,l]=Vf(t+(Ht(e,i,9)-.5)*5,e+(Ht(t,i+2,11)-.5)*
5,s,r,i,.8),[f,k,d]=zt(o),u=-l/r-h/s*.5+(c-.5)*.5;a.put(t,e,n<1.3?P(f,tt,.45):n<3.2&&u>.2?d:u>.34?P(k,d,.5):u>-.3?k:P(f,k,.45))}var fe=(a,t,e,o)=>{a.rect(t-o/2,e,o,1,"#17131c70"),a.
rect(t-o/2+2,e+1,o-4,1,"#17131c40")};function Fa(a,t,e,o,i,s){let[r,n,c,h]=zt(s);a.part(l=>{for(let f=0;f<i;f++){let k=1-f/i,d=o/2*Math.min(1,Math.sqrt(1-k*k*.92)+.06);for(let u=-d;u<=
d;u++){let w=u/d*.6-k*.9+(E(u*3.1+f*7+t)-.5)*.22;l.put(t+u,e-i+f,w<-.72?h:w<-.3?c:w<.32?n:r)}}})}var Ce=a=>Math.round(a*(K-$)/194),Fe=a=>$+a*(K-$),Ee=(a,t,e,o)=>a.rect($,t,K-$,e,o),
V=(a,t)=>(a%t+t)%t;function Na(a,t,e,o){let i=t.data;a.only=s=>e(i[s],i[s+1],i[s+2]),o(),a.only=null}var ws=184,bn=132,gn=ws/2,Ja=bn-6,Aw=new Map,Xf=(a,t,e,o)=>{let i=(a<<24|t<<16|e<<8|o)>>>0,s=Aw.get(i);return s||Aw.set(i,s="#"+i.toString(16).padStart(8,"0").slice(0,o===255?6:8)),
s},ps=a=>Math.max(0,Math.min(1,a)),Se=(a,t,e)=>ps((a-t)/(e-t)),qe=a=>a*a*(3-2*a),Ve=a=>4*a*(1-a),ve=(a,t,e)=>a+(t-a)*e;function Be(a){let t=new Ca(ws,bn);t.ox=gn,t.oy=Ja,a(t);let[e,
o,i,s]=t.box;if(s=Math.min(s,Ja+1),i<e||s<o)return null;let r=i-e+1,n=s-o+1,c=Array(r*n);for(let h=0;h<n;h++)for(let l=0;l<r;l++){let f=((h+o)*ws+l+e)*4,k=t.data;c[h*r+l]=k[f+3]?Xf(
k[f],k[f+1],k[f+2],k[f+3]):null}return{w:r,h:n,px:c,x:gn-e,y:Ja-o}}function ys(a,t,e){let o=new Ca(ws,bn);o.ox=gn,o.oy=Ja+Math.round(t),e(o),o.data.fill(0,ws*4*(Ja+2)),a.paste(o,0,
0);let[i,s,r,n]=o.box;r>=i&&(a.box=[Math.min(a.box[0],i),Math.min(a.box[1],s),Math.max(a.box[2],r),Math.max(a.box[3],Math.min(n,Ja+1))])}function Mn(a,t,e){if(t<=.02)return;let o=new Ca(
ws,bn);o.ox=gn,o.oy=Ja,e(o);let[i,s,r,n]=o.box;for(let c=Math.floor(s*t+Ja*(1-t));c<=Math.max(n,Ja);c++){let h=c>Ja?c:Math.round(Ja+(c-Ja)/t);if(!(h<0||h>=bn))for(let l=i;l<=r;l++){
let f=(h*ws+l)*4,k=o.data;k[f+3]&&a.put(l-gn,c-Ja,Xf(k[f],k[f+1],k[f+2],k[f+3]))}}}function ni(a,t=40){let e=null;return(o,i,s,r=0)=>{e||(e=new Ca(t*2,t*2),e.ox=e.oy=t,a(e));let n=Math.
cos(r),c=Math.sin(r);i=Math.round(i),s=Math.round(s);for(let h=-t;h<t;h++)for(let l=-t;l<t;l++){let f=Math.round(l*n+h*c)+t,k=Math.round(h*n-l*c)+t,d=(k*e.w+f)*4;if(f<0||k<0||f>=e.
w||k>=e.h||!e.data[d+3])continue;let u=e.data;o.put(i+l,s+h,Xf(u[d],u[d+1],u[d+2],u[d+3]))}}}function Sw(a,t,e,o,i,s){for(let r=0;r<t.length;r++)if(t[r]){let n=r%e;a.put(o+(s?e-1-n:
n),i+Math.floor(r/e),t[r])}}var Wa=(a,t,e,o,i,s)=>a.ell(t,e,o>1.5?o+.35:o,i>1.5?i+.35:i,s);function xn(a,t,e,o,i,s,r=0){for(let n=0;n<2;n++){let c=((i/s+n/2+r*.37)%1+1)%1,h=e-c*o,l=Math.
round(5*Math.sin(Math.PI*c));for(let f=0;f<l;f++)a.rect(t+Math.round(Math.sin((h-f)/2.6+r)*1.6),h-f,c<.6?2:1,1,c<.55?"#ffffffcc":"#ffffff77")}}function Bw(a,t,e,o,i,s){let r=(n,c,h)=>{
for(let l=0;l<=i*c;l++){let f=l/(i*c),k=o/2*c*Math.sin(Math.PI*Math.min(1,.3+f*.7)),d=Math.sin(f*4+s)*f*2.2;k>.3&&n.rect(Math.round(t+d-k),Math.round(e-l),Math.max(1,Math.round(k*2)),
1,h)}};a.part(n=>{r(n,1,"#e2542a"),r(n,.74,"#ff9a35"),r(n,.45,"#ffe07a")},"#8a2f1c")}var Zf=15,jo=35,K8=31,Ii=5,vn=16,ga=-Zf-Ii,V8=a=>{a.part(t=>Wa(t,0,ga,jo+1,Ii+1,"#8a5a34")),Wa(a,0,ga,jo-1,Ii-1,"#7cc8de")},Q8=(a,t,e)=>{let o=Math.floor((a+1)*8),i=(a+1)*8-o<.13,s="\
#b97a48";return e===5||e===6||e===12||e===13?a<-.5?"#e8c070":a>.5?"#8a6430":"#c09448":i?P(s,tt,.45):a<-.55?P(s,"#fff0cf",.3):a>.6?P(s,tt,.3):o%2?s:P(s,"#fff0cf",.1)},X8=a=>{a.part(
t=>{for(let e=ga;e<=0;e++)for(let o=-jo;o<=jo;o++){let i=(e-ga)/-ga,s=o/ve(jo,K8,i);if(Math.abs(s)>1)continue;let r=Math.sqrt(1-s*s)*Ii,n=ga+r,c=(r-Ii)/2;e>=n&&e<=c-.15&&t.put(o,e,
Q8(s,o,Math.round((e-n)/(c-n)*Zf)))}}),a.part(t=>{for(let e=-jo-1;e<=jo+1;e++){let o=e/(jo+1),i=Math.sqrt(Math.max(0,1-o*o))*Ii;for(let s=0;s<3;s++)t.put(e,ga+i+s-1,s===0?"#ecc08a":
o>.5?"#96603a":"#d69a62")}}),a.part(t=>{t.rect(11,-16,10,11,"#f6f1f4"),t.rect(11,-16,2,11,"#ffffff"),t.rect(11,-9,10,2,"#6cc4ec"),t.rect(19,-16,2,11,"#d5cfe0")})},Z8=(a,t,e)=>a.part(
o=>{Wa(o,t,e,2.6,2.2,"#ffc83d"),o.put(t-1,e-1,"#fff0b0"),o.put(t,e-2,"#6fbf5a")},"#8a5a1c"),J8=(a,t,e,o,i=0)=>{for(let s=0;s<o;s++){let r=E(s*3+o)*2-1,n=E(s*7+o)*2-1,c=Math.round((1.5+
i*2)*Math.sin((t+s*5)/vn*Math.PI*2));r*r+n*n<.8&&a.rect(r*30+c,e+n*3,2+E(s)*4,1,s%3?"#bfeaf4":"#ffffff")}},q8=(a,t)=>Math.round(.8*Math.sin(a/vn*Math.PI*2+t)),Cw=(a,t,e)=>{V8(a),J8(
a,t,ga,13,e)},Iw=(a,t,e)=>{for(let o=-jo+2;o<=jo-2;o++){let i=Math.sqrt(1-(o/(jo-1))**2)*(Ii-1);i>1&&a.rect(o,ga+i-2,1,3,"#8ed6e6")}for(let[o,i]of[[-28,0],[20,2],[27,4]])Z8(a,o,ga+
2+(o===20?2:0)+q8(t,i)+(e?1:0));X8(a)},Rw=Zf+Ii+9,Jf=[.26,.38,.5,.62],tm=a=>Rw-Jf.reduce((t,e)=>t+qe(Se(a,e,e+.08))*(Rw/4+.75),0)+3*Se(a,.72,.75)**2,em=(a,t)=>{let e=Se(t,.76,.9);if(!(e<=
0||e>=1))for(let o=0;o<9;o++){let i=o%2?1:-1;a.rect(i*(8+o*3+12*e),ga-14*Ve(e)*(.5+E(o)*.7)+14*e*e,1,2,o%3?"#8ed6e6":"#ffffff")}},am=(a,[t,e],o)=>{let i=ga-25+o;if(a<.13)return[ve(
t,0,qe(Se(a,0,.13))),e-12*Ve(Se(a,0,.13))-10*Se(a,0,.13)];if(a<.2)return[0,ve(e-10,14,Se(a,.13,.2)**2)];if(a<.26)return[0,ve(14,i,qe(Se(a,.21,.26)))];if(a<.8)return[0,i-3*Ve(Jf.reduce(
(r,n)=>r||(a>n&&a<n+.09?(a-n)/.09:0),0))];let s=qe(Se(a,.8,1));return[ve(0,t,s),ve(i,e,s)-10*Ve(s)]},om=({t:a,f:t,bird:e})=>{let o=tm(a),i=a>.24,s=a>.24&&a<.79,[r,n]=e?am(a,e.at,o):
[0,0],c=h=>{e&&ys(h,0,l=>{s&&l.line([[r,n+5],[r,Math.min(ga+o,0)]],"#a5743f");let f=e.draw(t*2);Sw(l,f.px,f.w,r-f.x,n-f.y,a<.8?e.at[0]<0:e.at[0]>0)})};return{far:Be(h=>{i&&ys(h,o,l=>Cw(
l,t,1)),c(h)}),near:Be(h=>{i&&ys(h,o,l=>Iw(l,t,1)),em(h,a)})}},Nw={ends:[36,36],wall:-ga-5,hop:34,seats:[{x:0,up:8,shared:-4},{x:19,up:12}],hit:[-36,ga-5,36,1],sound:"splash",ms:{in:5200,
out:4200},cues:{in:[[600,"flap"],[1e3,"splash"],...Jf.map(a=>[a*5200,"creak"]),[3900,"thump"],[4e3,"splash"],[4400,"flap"]],out:[[300,"flap"],[1300,"creak"],[2100,"creak"],[3e3,"sp\
lash"],[3500,"flap"]]},loop:vn,calls:()=>({id:"quiet",nobird:!0}),with:(a,t,e)=>{let{pack:o}=a,i={fly:1,...a.player.dress},s=a.dir*-o.faces<0?1:-1,[r,n]=o.spot.bird(i);return{bird:()=>e()&&
{at:[t+s*r,n],draw:c=>({px:o.draw("bird",c%60,i),w:o.W,x:52,y:41})}}},pic:a=>a.k?om(a):{far:Be(t=>Cw(t,a.f,0)),near:Be(t=>{Iw(t,a.f,0),!a.low&&(xn(t,-31,ga-5,18,a.f,vn,1),xn(t,30,ga-
5,20,a.f,vn,2))})}};var ka=31,Gc=-33,lr=12,Tw=6200,Gw=ni(a=>{a.wood(-23,-4,46,8,"#8a5a3a"),a.part(t=>Wa(t,-23,0,3,4,"#c99a63")),Wa(a,-23,0,1.6,2.2,"#a87848")}),Pc=[[-12,5],[12,5],[-6,5],[7,5],[0,6]],Dw=Pc.
map(([,a])=>ni(t=>Fa(t,0,2,a,4,"#8b8794"),9)),Pw=ni(a=>a.wood(-9,-1,18,3,"#7a4a30"),14),Dc=(a,t,e,o,i)=>{let s=t<o?1:-1;a.line([[t,e],[o,i]],"#8a5a3a"),a.line([[t+s,e],[o+s,i]],"#6\
e4530")},Yw=(a,t,e,o,i=0)=>{if(i)return Hw(a,t,e-16,i);let s=Math.round(13*o);a.part(r=>{Dc(r,t-s,e,t-1,e+Gc),Dc(r,t+s,e,t+1,e+Gc)})},Hw=ni(a=>{a.part(t=>{Dc(t,-1,16,-1,-17),Dc(t,1,
16,1,-17)}),a.rect(-2,-8,5,1,"#d8c08a")},24),$w=ni(a=>{a.part(t=>{Wa(t,0,0,5,4,"#4a4e5c"),t.rect(-5,-3,11,2,"#6d7282"),t.rect(5,-1,3,1,"#6d7282"),t.rect(-3,1,1,2,"#7b8192")}),a.line(
[[-4,-4],[-2,-6],[2,-6],[4,-4]],"#9aa0ae")},12),On=-21,im=a=>a.line([[ka,Gc+1],[ka,On-6]],"#9aa0ae"),Lw=(a,t)=>{let e=20+Math.round(1.5*Math.sin(t/lr*Math.PI*4));for(let o=-e;o<=e;o++)
E(o*3)<1.15-Math.abs(o)/e&&a.put(ka+o,1,"#ff9a3555")},Fw=(a,t,e)=>{if(e<=0)return;let o=t/lr*Math.PI*2,i=(13+1.6*Math.sin(o*2)+.8*Math.sin(o*3))*e;Lw(a,t),i>3&&Bw(a,ka,-3,13*Math.min(
1,.4+e*.6),i,o);for(let s=0;s<3;s++){let r=(t/lr+s/3)%1;e>.6&&r>.15&&a.put(ka+(E(s)-.5)*12+Math.sin(r*6+s*2)*2,-12-r*20,r<.6?"#ffd45e":"#ff8a35")}},sm=(a,t)=>{Lw(a,0);for(let e=-6;e<=
6;e++)a.rect(ka+e,-5-(E(e)>.5?1:0),1,3,Math.sin(t/lr*Math.PI*2+e*2)>0?"#ff8a35":"#a83a22")},rm=(a,t,{low:e,swing:o=0})=>{Yw(a,ka,0,1),im(a),$w(a,ka+o,On),e||Fw(a,t,1),Pw(a,ka,-3),e&&
sm(a,t),Pc.forEach(([i],s)=>Dw[s](a,ka+i,-1)),e||xn(a,ka+9,On-3,14,t,lr,1)},nm={log:[500,700],stones:[1400,520,130],sticks:[2350,560],poles:[2950,640],kettle:[3850,620],spark:[4750,
380]},cr=(a,[t,e],[o,i],[s,r],n)=>{let c=(a-t)/e;return c<=0?null:c>=1?{x:s,y:r,t:1,since:a-t-e}:{x:ve(o,s,c),y:ve(i,r,c*c*.6+c*.4)-n*Ve(c),t:c,since:0}},cm=(a,t,e,o)=>{if(o<=0||o>
380)return;let i=o/380;for(let s of[-1,1])Wa(a,t+s*(e+8*i),-1-3*i,2.4*(1-i)+.6,2*(1-i)+.6,"#b9b2c6")},lm=({t:a,f:t,at:e})=>{let o=a*Tw,i=nm,s=[e[0],e[1]],r=cr(o,i.log,s,[0,-5],30),
n=cr(o,i.sticks,s,[ka,-3],26),c=cr(o,i.poles,s,[ka,0],20),h=cr(o,i.kettle,s,[ka,On],26),l=cr(o,i.spark,s,[ka,-6],18),f=(k,d)=>k<1?-Math.PI/2+qe(k)*Math.PI*(d-.5):0;return{far:Be(k=>{
r&&(Gw(k,r.x,r.y-(r.since&&r.since<180?3*Ve(r.since/180):0),f(r.t,1)),cm(k,0,24,r.since))}),near:Be(k=>{if(c&&(c.t<1?Hw(k,c.x,c.y-16*c.t,(1-c.t)*-Math.PI*2):Yw(k,ka,0,qe(Se(c.since,
60,260)))),h){let d=h.t<1?0:3*Math.sin(h.since/90)*ps(1-h.since/900);h.t===1&&k.line([[ka,Gc+1],[ka+d,On-6]],"#9aa0ae"),$w(k,h.x+d,h.y,h.t<1?h.t*Math.PI*2:0)}if(l?.t===1&&Fw(k,t,qe(
ps(l.since/700))*(1+.35*Ve(ps(l.since/700)))),n&&Pw(k,n.x,n.y,f(n.t,1)),Pc.forEach(([d],u)=>{let[w,p,m]=i.stones,y=cr(o,[w+u*m,p],s,[ka+d,-1],24+u*3);y&&Dw[u](k,y.x,y.y-(y.since<140?
3*Ve(y.since/140):0))}),l&&l.t<1){Wa(k,l.x,l.y,1.6,1.6,"#ff9a35"),k.put(l.x,l.y,"#fff6cf");for(let d=1;d<5;d++)k.put(l.x-d*2,l.y-d*.6+d%2,d<3?"#ffd45e":"#ff8a35")}})}},zw={ends:[27,
46],wall:0,hop:22,side:-1,seats:[{x:0,up:6,own:!0,dir:1},{x:49,beside:!0,dir:-1},{x:-80,beside:!0,dir:1},{x:49,beside:!0,dir:-1,next:1}],treat:{f:78,from:[20,18],pic:Be(a=>a.part(t=>t.
rect(-2,-4,4,4,"#c8935a")))},hit:[-28,-14,47,1],sound:"knock",ms:{in:Tw,out:5200},cues:{in:[[500,"pop"],[1200,"thump"],...Pc.map((a,t)=>[1920+t*130,"step"]),[2350,"pop"],[2910,"kno\
ck"],[2950,"pop"],[3650,"knock"],[3850,"pop"],[4470,"clink"],[4750,"whoosh"],[5130,"fire"]],out:[[300,"whoosh"],[900,"clink"],[1500,"pop"],[2200,"pop"],[2700,"pop"],[3300,"pop"],[4700,
"pop"]]},loop:lr,calls:(a,t)=>({id:a.pack.spot.unpacks[t],cycles:1}),asks:[8,25],with:(a,t)=>({at:[t,-40]}),pic:a=>a.k?lm(a):{far:Be(t=>{Gw(t,0,-5),rm(t,a.f,a)})}};var ci=-9,Ni=34,qa=-60,Wn=-19,Uw=[15,-12],Vw=24,hm=6400,[fm,km,dm,um]=zt("#a89a8a"),Qw=a=>{a.part(t=>{for(let e=0;e<=9;e++){let o=30-Math.max(0,2-e)*2.5+Math.min(e,5)*.5;for(let i=-o;i<=
o;i++)t.put(i,ci+e,e<2?um:i<-o*.6&&e<6?dm:e>6||i>o*.7||E(i*3+e*11)>.9?fm:km)}}),a.rect(-14,-5,9,1,"#80725f"),a.rect(8,-4,12,1,"#80725f")},wm=a=>{a.part(t=>{t.rect(Ni,qa+4,2,-qa-5,"\
#9aa0ae"),t.rect(Ni,qa+4,1,-qa-5,"#d5d9e4"),t.rect(10,qa,25,2,"#9aa0ae"),t.rect(10,qa,25,1,"#d5d9e4"),t.rect(Ni-1,qa,3,4,"#9aa0ae")}),a.block(28,-2,14,3,"#4a5568")},pm=(a,t)=>{a.part(
e=>{for(let o=0;o<8;o++){let i=3+o*1.15;for(let s=-i;s<=i;s++)e.put(2+s,qa-2+o,s<-i*.4?"#ff9a78":s>i*.5?"#a83a42":"#e2495b")}}),a.rect(-6,qa+6,17,1,t?"#fff0b0":"#7a2c36"),a.part(e=>e.
ell(2,qa+7,3,1.6,t?"#fff6cf":"#8a8698"),t?"#e0a030":void 0)},ym=(a,t)=>{a.part(e=>e.rect(Ni-1,Wn-3,4,7,"#f1ecf4")),a.rect(Ni,t?Wn-2:Wn+1,2,2,t?"#6fdc7a":"#c8485a")},mm=(a,t)=>{let e=qa+
8;a.poly([[-9,e],[13,e],[30,ci],[-28,ci]],"#ffe58a55"),a.poly([[-5,e],[9,e],[18,ci],[-16,ci]],"#fff0b055");for(let o=0;o<7;o++){let i=(t/Vw+E(o))%1,s=.15+.75*E(o*5),r=ve(8,24,s);i<
.8&&a.put(2+(E(o*3)*2-1)*r+2*Math.sin(i*6.3+o),ve(e,ci,s)-5*i,i>.15&&i<.65?"#ffffff":"#fff6cf99")}},Xw=(a,t,e)=>{e&&mm(a,t),wm(a),pm(a,e),ym(a,e)},Yc=(a,[t,e],[o,i],s)=>{if(s<=0)return;
let r=[ve(t,o,.55),Math.min(e,i)-10],n=h=>[0,1].map(l=>(1-h)**2*[t,e][l]+2*h*(1-h)*r[l]+h*h*[o,i][l]),c=Math.ceil(Math.hypot(o-t,i-e)*1.6);a.part(h=>{for(let k=0;k<=c*s;k++)h.rect(
...n(k/c).map(Math.round),2,2,"#ff6f91");let[l,f]=n(s).map(Math.round);h.rect(l-1,f-1,4,4,"#ff6f91"),h.rect(l-1,f-1,2,1,"#ffc2d2")},"#8a2450")},Kw=(a,t,e,o)=>{let i=0;for(let s=0;s<
o;s++)i+=qe(Se(a,t+(e-t)*s/o,t+(e-t)*(s+.6)/o))/o;return 1-i},bm=[[.04,.36],[.42,.78],[.84,.92]],gm=(a,[t,e])=>Math.min(qe(Se(a,t,t+.05)),1-qe(Se(a,e-.04,e))),Mm=({t:a,f:t,at:e})=>{
let o=16*Kw(a,.12,.31,3),i=(4-qa)*Kw(a,.5,.73,4),s=a>.89;return{far:Be(r=>{if(a>.49&&ys(r,i,l=>Xw(l,t,s)),a>.11&&ys(r,o,Qw),!e)return;let[n,c,h]=bm.map(l=>gm(a,l));n>0&&Yc(r,e,[-26,
Math.min(4,ci+o)],n),c>0&&Yc(r,e,[8,Math.min(4,qa+i)],c),h>0&&Yc(r,e,[Ni-2,Wn],h)})}},Zw={ends:[33,42],wall:0,hop:20,side:-1,seats:[{x:-1,up:9,own:!0,dir:1},{x:-36,beside:!0,dir:1}],
hit:[-33,ci-1,42,1],sound:"knock",ms:{in:hm,out:5600},cues:{in:[[250,"whoosh"],[800,"scrape"],[1210,"scrape"],[1620,"scrape"],[2050,"thump"],[2700,"whoosh"],[3220,"creak"],[3580,"c\
reak"],[3950,"creak"],[4320,"creak"],[4700,"clang"],[5450,"whoosh"],[5700,"tick"]],out:[[450,"whoosh"],[620,"tick"],[1300,"whoosh"],[1700,"creak"],[2100,"creak"],[2500,"creak"],[3600,
"whoosh"],[4e3,"scrape"],[4500,"scrape"]]},loop:Vw,flicks:{plays:"flick",ms:700,off:.5,cue:"tick"},tease:{by:"gus",plays:"snap",times:1,at:9,x:Ni,when:a=>a.dark,mood:"lit",cue:"tic\
k"},calls:(a,t)=>({id:a.pack.spot.unpacks[t],cycles:1}),with:(a,t)=>({at:[t-Math.sign(t)*Uw[0],Uw[1]]}),pic:a=>a.k?Mm(a):{far:Be(t=>{Xw(t,a.f,a.mood==="lit"||!a.asleep&&a.mood!=="o\
ff"),Qw(t)}),near:a.flick?Be(t=>Yc(t,[14,ci-12],[Ni-2,Wn],a.flick)):null}};var wo=41,Ao=12,to=5,Jw=[21,-10],e1=16,qf=7600,Hc=["#f0567a","#fff6ea","#38b2c0"],qw=a=>Math.sqrt(Math.max(0,1-(a/wo)**2))*to,t4=(a,t,e,o,i)=>{let s=-t-to;if(a.part(n=>Wa(n,0,s,wo*
e,to,"#ffd45e")),e<1||(Wa(a,0,s,wo-3,to-1.4,"#e8a83e"),o<=0))return;let r=.35+.65*o;Wa(a,0,s+(1-o)*1.5,(wo-3)*r,(to-1.4)*r,"#6cc4ec");for(let n=0;n<14;n++){let c=E(n*3+14)*2-1,h=E(
n*7+14)*2-1,l=Math.round(1.6*Math.sin((i+n*5)/e1*Math.PI*2));c*c+h*h<.75&&a.rect(c*34*r+l,s+h*2.6*r,2+E(n)*4,1,n%3?"#bfeaf8":"#ffffff")}},e4=(a,t,e)=>{let o=Math.round(wo*e),i=Math.
max(1,t/3);a.part(s=>Hc.forEach((r,n)=>{for(let c=-o;c<=o;c++){let h=qw(c/e),l=Math.round(-t-to+h+n*i),f=Math.round(i)+1;for(let k=0;k<f;k++)s.put(c,Math.min(0,l+k),k===0?P(r,"#fff\
fff",.65):k===1?P(r,"#ffffff",.3):k>=f-1||c/o>.88?P(r,"#3a1a50",.3):r)}})),t>9&&(a.rect(-24,-8,4,1,"#ffffff"),a.rect(-30,-9,2,1,"#ffffff"))},t1=(a,t,e)=>{a.part(o=>{Wa(o,t,e,3.2,2.2,
"#ffd45e"),Wa(o,t+2,e-4,2.2,2,"#ffd45e"),o.rect(t+4,e-4,2,1,"#ff8a35")},"#9a5a12"),a.put(t+3,e-5,tt),a.put(t-1,e-1,"#ffe99a")},a4=a=>Math.round(.8*Math.sin(a/e1*Math.PI*2)),xm=a=>{
for(let t=-wo+4;t<=wo-4;t++)a.rect(t,-Ao-to+qw(t)-2,1,3,"#8edaf4")},vm=(a,t,e)=>{a.part(o=>{o.rect(t-5,e-3,10,2,Hc[0]),o.rect(t-5,e-1,10,2,Hc[1]),o.rect(t-5,e+1,10,2,Hc[2])}),a.rect(
t-1,e-3,2,6,"#ffd45e")},fr=[.26,.35,.44,.53],$c=.05,hr=[.66,.86],Om=a=>{let t=0;for(let o of fr)t+=qe(Se(a,o,o+$c))/fr.length;let e=fr.findLast(o=>a>o+$c*.6);return t+(e?.05*Math.sin(
(a-e)*170)*(1-Se(a,e,e+.09)):0)},Wm=({t:a,f:t,at:e})=>{let[o,i]=e||[-60,-12],s=Math.sign(o),r=Se(a,.05,.12),n=qe(Se(a,.15,.22)),c=ve(1,Ao,Math.max(0,Om(a))),h=Se(a,hr[0]+.03,hr[1]),
l=Se(a,.85,.93);return{far:Be(f=>{a>.15&&t4(f,c,Math.max(.15,n),h,t),l>0&&l<1&&t1(f,ve(o,-32,l),ve(i,-Ao-to-1,l)-26*Ve(l))}),near:Be(f=>{if(r>0&&a<=.15&&vm(f,ve(o,0,r),ve(i,-3,r*r)-
16*Ve(r)),a>.15&&e4(f,c,Math.max(.15,n)),l>=1&&t1(f,-32,-Ao-to+2+a4(t)),e)for(let k of fr){let d=Se(a,k,k+$c);if(d>0&&d<1)for(let u=0;u<3;u++)f.rect(ve(o,s*(wo+1),(d*1.6+u*.3)%1),i-
2+u*2,4,1,"#ffffff")}if(e&&f.part(k=>{for(let d=0;d<40;d++){let u=d/39;a>hr[0]+u*.03&&a<hr[1]+u*.03&&k.rect(ve(o,s*14,u),ve(i,-Ao-to+1,u)-15*Ve(u),2,2,(d+t*3)%7<3?"#ffffff":"#7cd0f\
8")}},"#2a78c0"),a>hr[0]+.03&&a<hr[1]+.03)for(let k=0;k<6;k++){let d=(t/7+k/6)%1;f.rect(s*14+(k-2.5)*4*d,-Ao-to-9*Ve(d),1,2,k%2?"#ffffff":"#8edaf4")}})}},o4={ends:[wo+1,wo+1],wall:Ao+
2,hop:30,seats:[{x:0,up:7,shared:-10},{x:23,up:9}],hit:[-wo-1,-Ao-to*2,wo+1,1],sound:"splash",ms:{in:qf,out:5e3},cues:{in:[[380,"pop"],[900,"flap"],[1200,"unfold"],...fr.map(a=>[a*
qf,"whoosh"]),...fr.map(a=>[(a+$c)*qf,"squeak"]).slice(-1),[5e3,"drip"],[5400,"bubbles"],[6100,"bubbles"],[6480,"pop"],[7080,"splash"]].sort((a,t)=>a[0]-t[0]),out:[[300,"pop"],[800,
"slurp"],[1500,"slurp"],[2300,"whoosh"],[2800,"whoosh"],[3900,"unfold"],[4600,"gulp"]]},loop:e1,calls:(a,t)=>({id:a.pack.spot.unpacks[t],cycles:1}),with:(a,t)=>({at:[t-Math.sign(t)*
Jw[0],Jw[1]]}),pic:a=>a.k?Wm(a):{far:Be(t=>t4(t,Ao,1,1,a.f)),near:Be(t=>{xm(t),e4(t,Ao,1),t1(t,-32,-Ao-to+2+a4(a.f))})}};var i4=[32,-30],_m=8,s4=7e3,c4=(a,t,e,o,i)=>{a.rect(t,e,o,5,i),a.rect(t,e,o,1,P(i,"#fff0cf",.35)),a.rect(t,e+4,o,1,P(i,tt,.25))},bs=[],Em=[-18,17];for(let a=0;a<6;a++){let t=-6-a*6,
e=a%2?6:0,[o,i]=Em;for(let s=-4;s<4;s++){let r=s*12+e,n=r+11;if(a<4&&n>o&&r<i){let c=Math.max(o+1,r),h=Math.min(i,n);if(h-c>1&&bs.push({x:c,y:t,w:h-c,c:P("#6b3f34","#7c4a3c",E(s*5+
a)),dark:!0}),r>=o&&n<=i)continue;r<o?n=o:r=i+1}a<4&&r>i&&r-i<6&&(r=i+1),a<4&&n<o&&o-n<6&&(n=o),!(a===5&&(s===-4||s>1)||r<-42||n>44||n-r<4)&&bs.push({x:r,y:t,w:n-r,c:P("#c8603f","#\
e08a68",E(s*7+a*3)*.7)})}}var l4=(a,t)=>{for(let e of[!0,!1])a.part(o=>{for(let i of t)!!i.dark===e&&o.rect(i.x-1,i.y-1,i.w+2,7,e?"#5a3a34":"#d8c4b4");for(let i of t)!!i.dark===e&&
c4(o,i.x,i.y,i.w,i.c)})},a1=ni(a=>{a.part(t=>{t.poly([[-8,0],[2,0],[-1,3],[-8,3]],"#b8c0cc"),t.rect(-8,0,9,1,"#eef2f8"),t.rect(2,0,5,2,"#a87044")})},12),jm=bs.map(a=>ni(t=>t.part(e=>c4(
e,-(a.w>>1),-2,a.w,a.c)),9)),Lc=[30,-40],ms=Array.from({length:14},(a,t)=>.06+t*.062),_n=.055,r4=Math.ceil(bs.length/(ms.length-1)),n4=a=>ms[Math.floor(a/r4)]+a%r4*.012,Am=({t:a,at:t})=>{
let[e,o]=t||[-60,-20],i=bs.filter((r,n)=>a>=n4(n)+_n),s=(a-ms.at(-1))/_n;return{far:i.length||s>0?Be(r=>{l4(r,i),s>=1&&a1(r,...Lc)}):null,near:Be(r=>{bs.forEach((n,c)=>{let h=(a-n4(
c))/_n;if(h<=0||h>=1)return;let l=n.x+(n.w>>1);jm[c](r,ve(e,l,h),ve(o,n.y+2,h)-12*Ve(h),(1-h)*-Math.PI*(c%2?2:1))}),s>0&&s<1&&a1(r,ve(e,Lc[0],s),ve(o,Lc[1],s)-14*Ve(s),(1-s)*-Math.
PI*2)})}},h4={ends:[43,44],wall:0,hop:0,walks:!0,side:-1,seats:[{x:0,up:0,own:!0,dir:1},{x:46,beside:!0,dir:-1},{x:-46,beside:!0,dir:1}],hit:a=>[-43,-38,44,a?-25:1],sound:"thump",ms:{
in:s4,out:5e3},cues:{in:ms.map((a,t)=>[(a+_n)*s4,t===ms.length-1?"clink":t%2?"knock":"thump"]),out:ms.map((a,t)=>[(1-a-_n)*5e3,t===ms.length-1?"clink":"knock"]).reverse()},loop:_m,
calls:(a,t)=>({id:a.pack.spot.unpacks[t],cycles:1}),with:(a,t)=>({at:[t-Math.sign(t)*i4[0],i4[1]]}),pic:a=>a.k?Am(a):{far:Be(t=>{l4(t,bs),a1(t,...Lc)})}};var r1=-8,f4=[14,-14],n1=24,Fc=6600,k4=[[-9,-16,8.5],[4,-17,8.5],[0,-11,8],[-12,-11,7],[12,-11,7],[-21,-18,8],[17,-18,8.5],[-24,-11,6],[24,-11,6],[-31,-14,6],[29,-14,7]],Sm=[-22,-14,
-8,-1,5,11,17,24],d4=(a,t,e=()=>1)=>{let o=k4.map(([i,s,r],n)=>{let c=e(n);return[i*(1+t*.012),s+(1-c)*4+t*.6,r*c]}).filter(i=>i[2]>.8);o.length&&a.part(i=>qt(i,o,["#ffffff","#f2f4\
ff","#ccd4f4","#a3addc"],r1+t,-.35))},u4=(a,t,e)=>{Sm.forEach((o,i)=>{if(e&&i%2)return;let s=(t/n1+E(i*3))%1,r=r1+1+9*s*s;r<-2?(a.rect(o,r,1,3,"#6cc4ec"),a.put(o,r+3,"#3f86c0")):(a.
put(o-1-(s>.96?1:0),0,"#8edaf4"),a.put(o+1+(s>.96?1:0),0,"#8edaf4"))})},Bm=a=>Math.sin(a/n1*Math.PI*2)>.3?1:0,s1=[.1,.27,.44,.61],Rm=.1,o1=.09,i1=a=>s1[Math.floor(a/3)]+a%3*.028,Cm=({
t:a,f:t,at:e})=>{let[o,i]=e||[-50,-20];return{far:null,near:Be(s=>{a>.86&&u4(s,t,a<.93),d4(s,0,r=>{let n=Se(a,i1(r)+o1,i1(r)+o1+.09);return n<=0?0:.45+.55*qe(n)+.12*Ve(n)}),k4.forEach(
([r,n,c],h)=>{let l=(a-i1(h))/o1;l>0&&l<1&&s.part(f=>qt(f,[[ve(o,r,qe(l)),ve(i,n+2,l)-5*Ve(l),ve(1.4,c*.45,l)]],["#ffffff","#f2f4ff","#ccd4f4","#a3addc"],99,-.35))})})}},w4={ends:[
38,37],wall:22,hop:26,floats:!0,bounces:24,seats:[{x:0,up:15,shared:-17},{x:25,up:19}],hit:[-38,-27,37,r1+1],sound:"whoosh",ms:{in:Fc,out:4600},cues:{in:[...s1.map(a=>[a*Fc,"whoosh"]),
[.87*Fc,"drip"],[.94*Fc,"drip"]],out:[[300,"drip"],...s1.map(a=>[(1-a-Rm)*4600,"whoosh"]).reverse()]},loop:n1,calls:(a,t)=>({id:a.pack.spot.unpacks[t],cycles:1}),with:(a,t)=>({at:[
t-Math.sign(t)*f4[0],f4[1]]}),pic:a=>a.k?Cm(a):{far:null,near:Be(t=>{u4(t,a.f,a.low),d4(t,a.sinks||Bm(a.f))})}};var En=-41,Uc=41,p4=[4,-12],y4=24,Im=6200,Nm=[[-22,"#ff8fa8"],[-16,"#ffd45e"],[20,"#ffd45e"],[32,"#ff8fa8"]],g4=(a,t)=>a.part(e=>{for(let o=En;o<=t;o++){let i=4+E(o)*1.4;e.rect(o,-i,
1,i+1,E(o*3)>.6?"#7cc864":"#5fae50")}}),M4=(a,t)=>{t<-11||a.part(e=>{for(let o=-11;o<=Math.min(7,t);o++)e.rect(o,-2,1,3,(o+30)%6===0?"#9a94a4":"#c4bccc")})},x4=(a,t)=>{a.part(e=>{e.
rect(27,-24,3,22,"#7a5638"),e.rect(27,-24,1,22,"#a67c52")}),a.part(e=>Ne(e,28+t,-32,11,"#4f9f4a",2,.95));for(let[e,o]of[[23,-34],[31,-37],[29,-28],[35,-30]])a.ell(e+t,o,1.2,1.2,"#e\
2495b")},v4=a=>{a.part(t=>t.rect(-37,-24,2,24,"#8a5f3c")),a.part(t=>{t.rect(-43,-31,13,8,"#3f86c0"),t.rect(-43,-31,13,1,"#8ed0f4"),t.rect(-32,-30,2,7,"#2b5f90")}),a.part(t=>{t.rect(
-30,-35,1,6,"#e2495b"),t.rect(-30,-35,3,2,"#e2495b")}),a.rect(-40,-28,6,1,"#1c3a60")},Kc=([a,t])=>e=>{e.part(o=>{o.rect(a,-10,t-a,2,"#f6f1f4"),o.rect(a,-5,t-a,2,"#d5cfe0")});for(let o=a;o<=
t-3;o+=6)e.part(i=>{i.rect(o,-13,3,14,"#ffffff"),i.rect(o+2,-12,1,13,"#cfc8da"),i.put(o+1,-14,"#ffffff")})},Tm=(a,t,e,o)=>{if(o<=0)return;let i=Math.round(-12-7*o);if(a.rect(t,i+2,
1,-11-i,"#3f8449"),o<.6)return a.part(s=>s.rect(t,i,1,2,P(e,"#3f8449",.4)));a.part(s=>{s.rect(t-1,i,3,1,e),s.rect(t,i-1,1,3,e)}),a.put(t,i,"#fff6ea")},Gm=(a,t)=>{a.rect(t,-14,1,2,"\
#3f8449");for(let e=0;e<4;e++)a.put(t-2+e*1.4,-11+E(t+e)*8,"#7a5230");a.part(e=>e.rect(t-2,-1,5,2,"#7a5230"))},O4=(a,t)=>Nm.forEach(([e,o],i)=>{let s=t(i);s!==null&&(s>0?Tm(a,e,o,s):
Gm(a,e))}),m4=(a,t,e,o=-e)=>{a.part(i=>{i.ell(t,o,e+.35,e+.35,"#5fae50"),e>2.5&&i.ell(t,o,e-1.4,e-1.4,"#a07850"),e>4&&i.ell(t,o,e-3,e-3,"#5fae50")})},zc=[.06,.13],b4=.6,Dm=({t:a,at:t})=>{
let[e,o]=t||[-60,-12],i=Se(a,...zc),s=Se(a,zc[1]+.03,b4),r=Math.round(ve(En,Uc,s)),n=c=>{let h=zc[1]+.03+(b4-zc[1]-.03)*ps((c-En)/(Uc-En))+.05,l=Se(a,h,h+.07);return l<=0?0:qe(l)+.12*
Ve(l)};return{far:Be(c=>{i<1||(Mn(c,n(28),h=>x4(h,0)),g4(c,r))}),near:Be(c=>{i>0&&i<1&&m4(c,ve(e,En,i),6,ve(o,-6,i*i)-6*Ve(i)),!(i<1)&&(M4(c,r),Mn(c,n(-26),Kc([-40,-14])),Mn(c,n(26),
Kc([12,40])),Mn(c,n(-37),v4),O4(c,h=>qe(Se(a,.76+h*.04,.84+h*.04))||null),s<1&&m4(c,r,ve(6,1.5,s)))})}},W4={ends:[44,42],wall:13,hop:26,side:-1,seats:[{x:-1,up:2,own:!0,dir:-1},{x:46,
beside:!0,dir:-1},{x:-50,beside:!0,dir:1}],hit:[-44,-13,41,1],sound:"rustle",ms:{in:Im,out:4800},cues:{in:[[400,"whoosh"],[820,"thump"],[1100,"rustle"],[1500,"pop"],[2100,"pop"],[3300,
"pop"],[3700,"rustle"],[4900,"pop"],[5200,"pop"],[5500,"pop"]],out:[[300,"pop"],[900,"pop"],[1900,"rustle"],[2600,"pop"],[3300,"pop"],[4200,"whoosh"]]},loop:y4,tease:{by:"gus",plays:"\
snap",times:3,at:9,x:32,when:a=>a.mood!=="bare",mood:"bare",cue:"pop"},tends:{plays:"garden",at:.5,mood:""},calls:(a,t)=>({id:a.pack.spot.unpacks[t],cycles:1}),with:(a,t)=>({at:[t-
Math.sign(t)*p4[0],p4[1]]}),pic:a=>a.k?Dm(a):{far:Be(t=>{x4(t,a.low?0:Math.round(.7*Math.sin(a.f/y4*Math.PI*2))),g4(t,Uc)}),near:Be(t=>{M4(t,Uc),Kc([-40,-14])(t),Kc([12,40])(t),v4(
t),O4(t,e=>a.mood==="bare"?e<2?1:0:1)})}};var _4=2600,Pm=["nest","tap","sleep","thrown","held","leave"],Ym={tub:Nw,camp:zw,lamp:Zw,pool:o4,wall:h4,cloud:w4,garden:W4},Hm=2,$m=150,Lm={ends:[22,22],wall:a=>a,hop:16,seats:[{x:0}],
sound:"rustle"},E4={w:1,h:1,px:new Uint32Array(1),x:0,y:0},Fm=a=>a>0&&a<1?Math.min(1,6*a*(1-a)):0,Ko=([a,t])=>a+Math.random()*(t-a),jn=(a,t="")=>{a.inFront=t,a.root&&(a.root.style.
zIndex=t)},gs=class{constructor(t){this.world=t,this.clear()}clear(){this.far?.remove(),this.near?.remove(),this.flies?.el.remove();let t=[...this.sat?.keys()||[]],e=this.held||this.
falls;for(let{p:o}of this.hops||[])jn(o);Object.assign(this,{on:!1,owner:null,sat:new Map,hops:[],going:null,flies:null,mood:"",moodTill:0,flick:0,sinks:0,keeps:null,far:null,near:null,
alt:0,v:0,yields:!1,held:!1,falls:null,placed:!1,wish:null});for(let o of t)o.perch=0,jn(o),e&&o.held&&this.spill(o)}get el(){return this.near}get c(){return this.front}get def(){return An(
this.owner)}get inside(){return[...this.sat.keys()].filter(t=>!this.seat(t).beside)}get sitter(){let t=this.inside;return t.includes(this.owner)?this.owner:t[0]||null}get hop(){return this.
hops[0]||null}has(t){return this.sat.has(t)}seat(t){return this.def.seats[this.sat.get(t)?.i??0]}spotOf(t){let e=this.seat(t);return e.beside?this.x+(this.sat.get(t)?.x??this.aside(
t,e)):this.x+(e.shared!==void 0&&this.inside.length>1?e.shared:e.x)*this.u}aside(t,e){let o=Math.sign(e.x),i=e.next&&[...this.sat].find(([,s])=>s.i===e.next);return(i?i[1].x+o*i[0].
half*1.3:e.x*this.u)+o*t.half*(i?1.05:.9)}get u(){return this.world.unit}get half(){return Math.max(...this.def.ends)*this.u}end(t){return this.def.ends[t<0?0:1]*this.u}wide(t=this.
def){return(t.ends[0]+t.ends[1]+10)*this.u}get surface(){return this.world.surface(this.key)}room(t,e,o=this.def){let[i,s]=e.pad||[0,0],[r,n]=o.ends,c=e.x0+i+(r+5)*this.u,h=e.x1-s-
(n+5)*this.u;return c<h?S(t,c,h):(e.x0+e.x1)/2}fits(t){let e=t.ground,o=this.world.pets.filter(i=>!i.gone&&(i.heading||i.on)===e.key);return!e.hang&&o.reduce((i,s)=>i+s.half*1.7,this.
wide(An(t)))<=e.x1-e.x0}crowds(t,e,o){return this.on&&!this.sat.has(t)&&t!==this.owner&&this.key===o.key&&Math.abs(e-this.x)<(this.end(e-this.x)+t.half)*.8}lift(t){let{up:e,beside:o}=this.
seat(t);return o?0:e!==void 0?e*this.u:Math.min(t.pack.body.seat??6,this.high)*t.cell}lay(t,e,o){let i=this.world;this.clear();let s=ee("button","pxm-thing pxm-nest",i.layer);Object.
assign(this,{on:!0,owner:t,key:t.on||t.ground.key,high:e,near:s,x:this.room(o,t.ground,An(t)),place:t.ground.place}),this.ground=t.ground,this.front=ee("canvas","pxm-art",s),this.far=
ee("canvas","pxm-extra pxm-nest",i.layer),this.far.ariaHidden="true",s.ariaLabel=i.line(this.def.name),s.onclick=()=>this.press(),s.oncontextmenu=r=>{r.preventDefault(),!this.held&&
!this.falls&&this.call(n=>this.takeApart(n),!0)},Ow(s,{from:()=>!this.busy&&{x:this.x,y:this.y-this.alt},up:()=>this.lifted(),move:(r,n)=>this.moved(r,n),down:()=>this.letGo()}),this.
old=i.odds.t+xa.old*60,this.back=i.odds.t+Ko(xa.away)*60,this.guest=i.odds.t+Ko(xa.empty)*60,this.shown=this.at=this.drawn="",this.firm=null,this.show(),this.order()}show(){let t=this.
def,e=this.world,{going:o}=this;if(t.build){if(this.shown===this.high)return;this.shown=this.high;let{far:u,near:w}=t.pic(this.high);return this.paint({...t,...u},{...t,...w})}if(o){
let u=Math.min(1,(e.last-o.t0)/t.ms[o.k]);this.shown="";let{far:w,near:p}=t.pic({k:o.k,t:o.k==="in"?u:1-u,f:Math.floor((e.last-o.t0)/62),at:o.at,bird:o.bird?.()});return this.paint(
w,p)}let i=!!e.calm()||this.owner.asleep,s=e.still?0:Math.floor(e.last/$m)%t.loop,r=this.flick&&t.flicks?Math.round(6*Fm((e.last-this.flick)/t.flicks.ms))/6:0,n=!!this.owner.asleep,
{mood:c,sinks:h}=this,l=[i,s,c,h,r,n].join();if(this.shown===l)return;this.shown=l;let f=t.kept??={},{far:k,near:d}=f[l]??=t.pic({f:s,low:i,mood:c,sinks:h,flick:r,asleep:n});this.paint(
k,d,!0)}paint(t,e,o){t||=E4,e||=E4,this.pics=[t,e],Me(this.far,t.w,t.h,t.px),Me(this.front,e.w,e.h,e.px),this.drawn="",o||(this.world.stirred=Y())}press(){let t=this.sitter;this.held||
this.falls||(t===this.owner?this.call(e=>this.out(e),!0):!t||!this.def.tools?this.call(e=>this.enter(e)):this.call(null))}call(t,e=!1){let o=this.owner,i=this.world;if(i.touched=Y(),
this.wish=null,!(this.busy||!this.on)){if(!this.reached(o)){t&&e&&this.fade();return}if(!i.free(o,e)){this.wish={fn:t,soon:e,till:i.last+2e4};return}if(!t){this.sitter&&this.sitter!==
o&&i.together.prank("squatter",o);return}o.go(()=>t(o),"nest"),o.asked=!0}}get busy(){let{owner:t,sitter:e}=this;return!!(this.hops.length||this.keeps||this.falls||this.going||t.busy&&
this.def.apart&&t.player.id===this.def.apart||e&&this.inside.some(o=>o.gone||o.side||o.leaving||["secret","group"].includes(o.busy)))}tips(t){let{name:e}=this.owner.pack,o=this.sitter;
return[t(o===this.owner?"nestOut":o&&this.def.tools?"nestBack":"nestIn",{name:e}),t("nestPack",{name:e}),t("nestDrag")]}box(){let t=this.near.getBoundingClientRect(),e=this.inside;
return e.length?{left:t.left,right:t.right,bottom:t.bottom,top:Math.min(t.top,...e.map(o=>t.bottom-o.perch-o.high))}:t}lifted(){let t=this.world,e=this.owner,o=this.inside;t.touched=
Y();for(let i of[...this.sat.keys()])o.includes(i)||this.leaves(i);this.y-=this.alt,Object.assign(this,{held:!0,key:"",alt:0,v:0,lost:0,wish:null}),this.noise(.8);for(let i of o)i.
hush(),i.go(async()=>{Object.assign(i,{held:!0,air:!0,on:"",hopped:""}),i===e?this.rest(i):i.loop(i.pick("scared")),await po},"held");!o.includes(e)&&!e.busy&&t.free(e)&&!e.roof&&e.
go(async()=>{Oe(e,this),this.grumble(e),await e.glance("notice")},"moment")}grumble(t){this.def.moved&&t.say(this.world.line(st(this.def.moved)),null,1800)}moved(t,e){this.held&&(Object.
assign(this,{x:t,y:e}),this.follow(),this.world.wake())}follow(){for(let t of this.inside)Object.assign(t,{x:this.spotOf(t),y:this.y-t.perch})}noise(t){this.world.sounds.effect(this.
def.sound,{by:this.owner,x:this.x,loud:t})}below(){let t=this.world.standing(this.owner).filter(i=>i&&!i.hang),e=t.filter(i=>i.x1-i.x0>=this.wide()),o=i=>Math.max(i.x0-this.x,this.
x-i.x1,0);return e.filter(i=>!o(i)&&i.y>=this.y-3).sort((i,s)=>i.y-s.y)[0]||(e.length?e:t).sort((i,s)=>o(i)-o(s)||Math.abs(i.y-this.y)-Math.abs(s.y-this.y))[0]}letGo(){if(!this.held&&
!this.falls)return;let t=this.world,e=this.below();if(!e)return this.fade();let o=Math.max(0,e.y-this.y);Object.assign(this,{held:!1,placed:!0,key:e.key,ground:e,place:e.place,falls:{
t0:t.last,ms:t.still?1:Math.max(90,Math.sqrt(2*o/_4)*1e3),x:this.x,y:this.y,high:o}}),this.makeRoom(e)}makeRoom(t){let e=this.world,o=this.room(this.x,t);if(!e.still)for(let i of e.
pets){let s=this.end(i.x-o)+i.half+4*this.u;if(i===this.owner||this.sat.has(i)||i.key!==t.key||Math.abs(i.x-o)>s*(this.def.build?.8:1)||!e.free(i,!0))continue;let[r,n]=i.range(t),c=i.
x<o?-1:1,h=this.owner,l=k=>h.key===t.key&&!this.sat.has(h)&&Math.abs(k-h.x)<(h.half+i.half)*.8,f=[o+c*s,o-c*s].find(k=>k>=r&&k<=n&&!l(k));f!==void 0&&i.go(async()=>{await i.walk(f),
Oe(i,this)},"moment")}}ride(){this.falls?this.falling():this.held&&this.follow()}falling(){let t=this.world,e=this.falls,o=this.surface;if(!o)return this.letGo();let i=Math.min(1,(t.
last-e.t0)/e.ms);if(this.x=G(e.x,this.room(e.x,o),Math.min(1,i*1.5)),this.y=G(e.y,o.y,e.high?i*i:i),this.follow(),i<1)return;this.falls=null,this.ground=o,this.noise(e.high>60?1:.6);
let{t:s}=t.odds;if(!this.inside.length){this.back=Math.min(this.back,s+Ko(xa.looks));return}for(let r of this.inside){Object.assign(r,{held:!1,air:!1,on:o.key,stood:o.key,wasY:o.y});
let n=this.sat.get(r);n.till=Math.max(n.till,s+30),e.high>60&&r.wobble(Math.min(.6,e.high/700)),r.stay(),r.go(async()=>{r===this.owner?(this.rest(r),this.grumble(r)):r.loop(r.pick(
e.high>200?"scared":"quiet")),await r.wait(1200)},"nest")}}spill(t){Object.assign(t,{held:!1,air:!1}),!t.dead&&t.go(async()=>{await t.fall(0,0,null,1/0),t.stay(),await t.back()},"d\
rop")}reached(t){return t.key===this.key||this.world.reach(t).some(e=>e.key===this.key)}order(){if(this.solid(),this.held||this.falls){let l=this.sitter?this.sitter.tier??2:5;this.
at="",this.far.style.zIndex=this.near.style.zIndex=l;return}let{hops:t,high:e,def:o}=this,i=typeof o.wall=="function"?o.wall(e):o.wall,s=this.inside;for(let l of t)l.p.y<=this.y-i*
this.u&&(l.inside=l.into),!l.into&&Math.abs(l.p.x-this.x)>this.end(l.p.x-this.x)+l.p.half&&(l.inside=!1),!l.into&&l.p.y>this.y-this.alt-3*this.u&&(l.inside=!1),l.inside&&!s.includes(
l.p)&&s.push(l.p);let r=[...s,...t.map(l=>l.p).filter(l=>!s.includes(l))],n=r.length?Math.max(...r.map(l=>l.tier??2)):1,c=r.length>1?r.filter(l=>l!==this.owner||!s.includes(l)):[],
h=[r.map(l=>l.id),s.length,n].join();if(h!==this.at){this.at=h;for(let l of this.raised||[])c.includes(l)||jn(l);for(let l of c)jn(l,n+(s.includes(l)?1:2));if(this.raised=c,this.far.
style.zIndex=n,this.near.style.zIndex=s.length&&c.length?n+1:n,r.length){let l=[...r].sort((k,d)=>k.root.compareDocumentPosition(d.root)&4?-1:1),f=l.filter(k=>s.includes(k)).at(-1);
l[0].root.before(this.far),f?f.root.after(this.near):l[0].root.before(this.near)}else for(let l of[this.near,this.far])this.world.layer.prepend(l)}}solid(){let t=!this.held&&this.busy;
t!==this.firm&&(this.near.style.pointerEvents=(this.firm=t)?"none":"")}put(){let t=this.u,e=this.def,o=!this.surface&&this.lost&&this.world.last-this.lost>250,i=this.owner.pack.feet.
x,s=ae(this.x-i*t)+i*t,r=this.y-this.alt,n=typeof e.hit=="function"?e.hit(!!this.sitter):e.hit,c=[s,r,t,!!o,n].join();if(c===this.drawn&&this.near.style.transform)return;c!==this.was&&
(this.world.stirred=Y()),this.drawn=this.was=c;let[h,l]=this.pics,f=(p,m)=>`translate(${s+p*t}px,${ae(r-m*t)}px)`,[k,d,u,w]=n||[];this.far.style.transform=f(-h.x,h.y),n?(Object.assign(
this.near.style,{width:(u-k)*t+"px",height:(w-d)*t+"px",transform:f(k,-d)}),this.front.style.transform=`translate(${(-l.x-k)*t}px,${(-l.y-d)*t}px)`,Object.assign(this.front.style,{
position:"absolute",left:0,top:0,pointerEvents:"none"})):this.near.style.transform=f(-l.x,l.y);for(let p of[this.far,this.near])p.style.visibility=o?"hidden":"",p.style.opacity=o?"\
0":"";this.far.style.width=h.w*t+"px",this.front.style.width=l.w*t+"px"}slide(t,e){this.on&&t===this.key&&(this.x=e(this.x,this.half+5*this.u))}step(t){if(!this.on)return;let e=this.
world,o=this.surface;if(this.owner.dead&&!e.pets.some(s=>s.id===this.owner.id))return this.fade();if(this.held||this.falls){for(let s of this.inside)(s.dead||!s.held)&&(s.perch=0,this.
sat.delete(s));return this.show(),this.order(),this.put()}if(o&&e.settings.places.includes(o.place))this.lost=0,this.ground=o,this.y=o.y,this.x=this.room(this.x,o);else if(this.lost||=
e.last,e.last-this.lost>250&&(o||!this.ground?.el?.getClientRects().length)&&!this.loose())return;if(this.alt>0&&(this.v+=_4*t,this.alt=Math.max(0,this.alt-this.v*t),this.alt||(this.
v>160&&this.noise(.8),this.v=0)),this.arrives(),this.flying(),!this.on)return;for(let s of[...this.sat.keys()]){let r=this.seat(s),n=this.spotOf(s);if(s.held||s.air||s.dead||s.gone||
s.on!==this.key||r.beside&&Math.abs(s.x-n)>14*this.u)this.release(s);else if(!r.beside){let c=45*this.u*t;s.x=Math.abs(s.x-n)<=Math.max(c,.5)||e.still?n:s.x+Math.sign(n-s.x)*c,s.perch=
this.lift(s)+(this.springs(s)?this.bounces(s):0)}}this.sinks&&!this.inside.some(s=>this.springs(s))&&(this.sinks=0),this.moodTill&&e.last>this.moodTill&&this.settles(),this.hops=this.
hops.filter(s=>{let r=s.p.dead||!(s.p.air||s.p.held)&&Y()-s.t0>60;return r&&!this.sat.has(s.p)&&jn(s.p),!r});let i=this.owner;this.sat.has(i)&&this.def.build&&this.high<this.def.rim&&
i.busy==="nest"&&e.last-(this.grew||0)>160&&(this.grew=e.last,this.high=this.high<3?3:this.high+1,e.sounds.effect("rustle",{by:i,x:this.x,loud:.4}),i.perch=this.lift(i)),this.show(),
this.order(),this.put()}springs(t){return this.def.bounces&&t!==this.owner&&!this.seat(t).beside}bounces(t){let e=this.world,o=this.def.bounces,i=this.sat.get(t),s=e.last-(i.t0??=e.
last),r=Math.floor(s/640),n=s%640/640,c=r%18;if(e.still||e.calm()||t.busy!=="nest"||t.asleep||c>6)return this.sinks=0,i.n=r,0;i.n!==r&&(i.n=r,e.sounds.effect("boing",{by:t,x:t.x,loud:.5-
c*.06}));let h=.16,l=o*.84**c;if(this.sinks=n<h?Math.round(5*.84**c*4*(n/h)*(1-n/h)):0,e.stirred=Y(),n<h)return-this.sinks*.6*this.u;let f=(n-h)/(1-h);return l*4*f*(1-f)*this.u}settles(){
let t=this.owner,e=this.def;if(this.moodTill=0,e.flicks&&this.mood==="lit"&&this.sat.has(t)&&t.asleep&&this.world.free(t,!0)){t.go(async()=>{await this.flicks(t),t.sleep()},"nest");
return}this.mood=""}async flicks(t){let{plays:e,ms:o,off:i,cue:s}=this.def.flicks,r=this.world;this.mood="lit",this.flick=r.last,t.player.play(e,{dir:t.dir,cycles:0,laid:!0}),await t.
each(()=>r.last-this.flick>o*i||!this.on),this.mood="off",this.moodTill=r.last+4e3,r.sounds.effect(s,{by:t,x:this.x,loud:.8}),await t.each(()=>r.last-this.flick>o||!this.on),this.flick=
0}teases(t){let e=this.def.tease,o=e.x*this.u,[i,s]=t.range(),r=(t.pack.mouth?.[0]??t.pack.body.w/2)*1.35*t.cell,n=this.x+o+r;return n<i||n>s||this.world.crowded(t,n,t.ground)?!1:(t.
go(async()=>{await t.walk(n);for(let c=0;c<e.times;c++){if(!this.on||this.busy||t.key!==this.key||Math.abs(this.x+o+r-t.x)>8*this.u)return;t.dir=-1;let h=t.player.play(e.plays,{dir:-1});
if(await t.each(()=>t.player.id!==e.plays||t.player.f>=e.at),t.player.id!==e.plays||!this.on)return;this.world.sounds.effect(e.cue,{by:t,x:t.x,loud:.7}),this.mood=e.mood,this.def.flicks&&
(this.moodTill=this.world.last+6e3),await t._(h)}await t.act("done")},"act"),!0)}arrives(){let{going:t,def:e}=this,o=this.world;if(!t)return;let i=o.last-t.t0;for(let[n,c]of e.cues[t.
k].slice(t.heard)){if(n>i)break;t.heard++,o.sounds.effect(c,{by:this.owner,x:this.x,loud:.7})}if(i<e.ms[t.k])return;this.going=null;let{player:s,dir:r}=this.owner;s.opts?.brings&&s.
id!==e.unpacks?.[t.k]&&(s.play(this.owner.pick("quiet"),{dir:r,cycles:0}),s.step(Y())),t.k==="out"&&this.clear()}loose(){let t=this.world,e=this.ground,o=t.surfaces().filter(n=>!n.
hang&&n.key!==this.key&&t.settings.places.includes(n.place)),i=o.filter(n=>n.place===e.place),s=i.length===1&&!i[0].high&&!i[0].apart&&i[0],r=s||o.filter(n=>n.y>=e.y-2&&this.x>n.x0&&
this.x<n.x1).sort((n,c)=>n.y-c.y)[0];return r?(s?this.x=Hr(this.x,e,r,this.half+5*this.u):t.still||(this.alt+=r.y-e.y),this.key=r.key,this.ground=r,this.y=r.y,this.lost=0,!0):this.
fade()}fade(){let t=[this.far,this.near];this.far=this.near=null,this.clear();for(let e of t)e.classList.add("pxm-fade"),Q(()=>e.remove(),300);return!1}release(t){let e=this.seat(t).
beside;this.leaves(t),e||this.hops.push({p:t,into:!1,inside:!0,t0:Y()})}leaves(t){this.sat.delete(t)&&(t.perch=0,this.empty())}empty(){let{t}=this.world.odds;this.back=t+Ko(xa.away)*
60,this.guest=t+Ko(xa.empty)*60}yield(t,e,o){if(!this.on)return;let i=t&&!t.down&&Math.abs(e-this.x)<this.end(e-this.x)+6&&o>this.y-12*this.u&&o<this.y+2,s=!!i&&!!this.world.control(
e,o,!0);s!==this.yields&&(this.yields=s,this.near.classList.toggle("pxm-yield",s),this.far.classList.toggle("pxm-yield",s))}parts(t,e){return this.sat.has(t)&&this.keeps!==t&&!Pm.includes(
e)}swap(t,e){t.player.opts={...t.player.opts,laid:e},t.player.redraw=!0,t.player.step(Y())}free(t){let{seats:e,tools:o}=this.def;if(t===this.owner)return o&&this.sitter&&this.sitter!==
t?-1:0;let i=[...this.sat.values()].map(n=>n.i),s=[...this.inside,...this.hops.filter(n=>n.into&&n.p!==t).map(n=>n.p)],r=s.includes(this.owner);return e.findIndex((n,c)=>{if(i.includes(
c)||n.own)return!1;if(!n.beside)return s.length===+r&&c===+r;if(n.next&&!i.includes(n.next))return!1;let h=this.x+this.aside(t,n),[l,f]=t.range(this.surface);return h>=l&&h<=f&&!this.
world.pets.some(k=>k!==t&&!k.gone&&k.key===this.key&&Math.abs(k.bound-h)<(k.half+t.half)*.7)})}async enter(t){if(!this.on||this.held||this.falls||this.going)return!1;if(this.sat.has(
t))return!0;let e=this.free(t);if(e<0)return!1;let o=this.surface,i=this.def.seats[e],[s,r]=t.range(o);if(i.beside){let d=this.x+this.aside(t,i);return t.key!==this.key&&await t.jump(
o,d),await t.walk(d),!this.on||this.held||this.falls||Math.abs(t.x-(this.x+this.aside(t,i)))>14*this.u||this.free(t)!==e?!1:(this.sits(t,e),t.dir=i.dir,t.loop(t.pick("quiet")),!0)}
let n=d=>this.end(d)+t.half*.75,c=this.def.side||(t.key===this.key&&t.x<this.x?-1:1),h=[c,-c].map(d=>this.x+d*n(d)).find(d=>d>=s&&d<=r)??S(this.x+c*n(c),s,r);if(t.key!==this.key?await t.
jump(o,h):await t.walk(h),!this.on||this.held||this.falls||this.going||this.free(t)<0)return!1;if(t.key!==this.key||Math.abs(this.x-t.x)>n(c)*1.5)return this.enter(t);if(this.def.walks)
return await t.walk(this.x+i.x*this.u),this.on&&!this.held&&!this.falls&&Math.abs(t.x-this.x)<8*this.u&&this.sits(t,e),this.sat.has(t);this.hops.push({p:t,into:!0,inside:!1,t0:Y()});
let l=t===this.owner&&[...this.sat.keys()].find(d=>this.sat.get(d).i===0);l&&(this.sat.get(l).i=1),this.sat.set(t,{i:this.free(t),till:1/0});let{x:f}=this.seat(t),k=this.lift(t);return this.
sat.delete(t),await t.jump(this.surface,this.x+f*this.u,{high:this.def.hop*this.u,seat:k}),this.sat.has(t)}sits(t,e=this.free(t)){if(!this.on||t.on!==this.key||this.sat.has(t)||e<0)
return;let o=t===this.owner,{t:i}=this.world.odds;this.hops=this.hops.filter(n=>n.p!==t),this.sat.set(t,{i:e,till:i+Ko(o?xa.sits:xa.visits)*60,x:t.x-this.x}),this.notice=i+Ko(xa.notice),
this.def.asks&&this.sat.has(this.owner)&&(this.guest=i+Ko(this.def.asks));let{beside:s,dir:r}=this.seat(t);s||(t.perch=this.lift(t),t.x=this.def.seats[e].x*this.u+this.x,t.y=this.y-
t.perch,r&&(t.dir=r),this.noise(.7),!this.world.still&&(this.world.stirred=Y()))}async out(t,e=0){if(!this.sat.has(t))return;if(this.seat(t).beside)return this.leaves(t);let[o,i]=t.
range(),s=f=>this.end(f)+t.half+3*this.u,r=f=>this.x+f*s(f)>=o&&this.x+f*s(f)<=i,n=f=>r(f)&&!this.world.crowded(t,this.x+f*s(f),t.ground),c=this.def.side,h=c?[c,-c]:e?[e,-e]:[t.dir,
-t.dir],l=h.find(n)??h.find(r)??h[0];if(this.sat.delete(t),this.def.walks)return t.perch=0,this.empty(),void await t.walk(this.x+l*s(l));this.hops.push({p:t,into:!1,inside:!0,t0:Y()}),
this.empty(),await t.jump(t.ground,this.x+l*s(l),{high:this.def.hop*this.u,seat:0})}rests(t){return this.sat.has(t)&&t.busy==="nest"&&!this.busy&&!this.held}rest(t){if(t===this.owner&&
!this.world.still){let[o]=this.def.sits;t.loop(o,{at:t.pack.intro(o),laid:!0})}else t.loop(t.pick("quiet"))}sit(t){let{beside:e,dir:o}=this.seat(t);e&&(t.dir=o),t.go(async()=>{for(let i=0;;i++)
if(t===this.owner){i%3===1&&await this.treats(t);let s=this.def.sits[i%this.def.sits.length],r=(t.pack.anims[s]&&t.pack.total(s,2)-t.pack.total(s,1))/t.pack.fps(s);(i||t.player.id!==
s)&&t.loop(s,{at:t.pack.intro(s),laid:!0});let{tends:n}=this.def;n?.plays===s&&this.mood?(await t.wait(r*1e3*n.at),this.mood="",await t.wait(r*1e3*(1-n.at))):await t.wait(r*1e3*(i%
2?2:1))}else t.loop(t.pick(["quiet","idle","asleep"][i%3])),await t.wait(9e3+Math.random()*9e3)},"nest")}async treats(t){let{treat:e,treats:o}=this.def,i=e?[...this.sat.keys()].filter(
s=>s!==t&&!s.asleep):[];for(let s of i){if(!this.sat.has(s))continue;let r=t.player.play(o,{dir:t.dir,laid:!0});if(await t.each(()=>t.player.id!==o||t.player.f>=e.f),t.player.id!==
o)return;this.tosses(t,s,e),await t._(r)}}tosses(t,e,o){let i=ee("canvas","pxm-extra",this.world.layer);Me(i,o.pic.w,o.pic.h,o.pic.px),i.style.width=o.pic.w*this.u+"px",i.style.zIndex=
(t.tier??2)+1,this.flies?.el.remove(),this.flies={el:i,q:e,pic:o.pic,t0:this.world.last,from:[t.x+o.from[0]*this.u,t.y-o.from[1]*this.u]},this.world.sounds.effect("whoosh",{by:t,x:t.
x,loud:.4})}flying(){let t=this.flies,e=this.world;if(!t)return;let o=(e.last-t.t0)/720,{q:i,pic:s,from:r}=t,n=Xe(i);if(e.stirred=Y(),o<1&&this.sat.has(i)){let c=G(r[0],n[0],o),h=G(
r[1],n[1],o)-4*o*(1-o)*34*this.u;t.el.style.transform=`translate(${ae(c-s.w/2*this.u)}px,${ae(h-s.h/2*this.u)}px)`;return}t.el.remove(),this.flies=null,!(!this.sat.has(i)||i.busy!==
"nest")&&(e.sounds.effect("gulp",{by:i,x:i.x,loud:.6}),i.go(async()=>{await i.act("thanks"),i.loop(i.pick("quiet")),await i.wait(1500)},"nest"))}async build(t){let e=this.world,o=An(
t),i=t.ground;if(this.on||!e.spots.room(this)||e.still||t.roof||!this.fits(t))return!1;let s=this.room(t.room(t.x),i,o);if(e.covers(t,s,i)&&(s=this.room(e.clear(t,i,s)??s,i,o)),!o.
build)return this.bring(t,s);if(Math.abs(s-t.x)>4&&await t.walk(s),this.on||!e.spots.room(this))return!1;let r=t.pack.intro(o.build);return t.seen(o.build),t.player.play(o.build,{dir:t.
dir,cycles:0}),await t.each(()=>t.player.id!==o.build?!0:t.player.f<r?!1:(this.lay(t,o.rim,t.x),this.sits(t),this.swap(t,!0),!0)),!0}async bring(t,e){let o=this.world,i=An(t),s=this.
beside(t,e,i);if(s===void 0||(await t.walk(s),this.on||!o.spots.room(this)))return!1;t.dir=e>t.x?1:-1,Object.assign(this,{owner:t,x:e,key:t.ground.key}),this.makeRoom(t.ground);let r=n=>n!==
t&&!n.gone&&n.key===this.key&&Math.abs(n.x-e)<this.end(n.x-e)+n.half*.8;for(let n=0;n<25&&o.pets.some(c=>c.busy==="moment"&&r(c));n++)await t.wait(100);return this.on||!o.spots.room(
this)?!1:(this.lay(t,1,e),this.goes("in",t),await this.watches(t,"in"),await t.wait(300),await this.enter(t),!0)}beside(t,e=this.x,o=this.def){let[i,s]=t.range(),r=c=>e+c*(o.ends[c<
0?0:1]*this.u+t.half+2*this.u);return(o.side?[o.side]:[t.x<e?-1:1,t.x<e?1:-1]).map(r).find(c=>c>=i&&c<=s)}goes(t,e){let o=this.def;this.going={k:t,t0:this.world.last,heard:0,...o.with?.(
e,(e.x-this.x)/this.u,()=>e.player.opts.brings)},this.show(),this.put()}async watches(t,e){let{id:o,...i}=this.def.calls(t,e);t.player.play(o,{dir:t.dir,cycles:0,...i,brings:!0}),await t.
each(()=>!this.going)}async fold(t){if(this.going)return;for(let o of[...this.sat.keys()])o!==t&&(this.seat(o).beside?this.leaves(o):o.go(()=>this.out(o),"act"));let e=this.beside(
t);if(await this.out(t),e===void 0)return this.fade();t.key!==this.key&&await t.jump(this.surface,e),await t.walk(e);for(let o=0;this.on&&(this.sat.size||this.hops.length)&&o<30;o++)
await t.wait(100);!this.on||this.held||this.falls||(t.dir=this.x>t.x?1:-1,this.goes("out",t),await this.watches(t,"out"))}async packUp(t){let{build:e}=this.def;if(!e)return this.fold(
t);t.loop(e,{at:t.pack.intro(e),laid:!0}),await t.wait(500),await t.each(()=>(this.clear(),t.player.opts={...t.player.opts,laid:!1},t.player.finish(1),t.player.step(Y()),!0)),t.player.
done&&await t._(new Promise(o=>t.player.done=o))}async takeApart(t){if(!this.on)return!1;if(this.sitter===t||!this.def.build)return await this.packUp(t),!0;let e=this.def,o=e.gap*this.
u,i=this.surface;t.key!==this.key&&await t.jump(i,this.x+o*2);let[s,r]=t.range(),n=[t.x<this.x?-1:1,t.x<this.x?1:-1].find(l=>this.x+l*o>=s&&this.x+l*o<=r);if(!n)return this.fade();
let{x:c}=this;if(await t.walk(c+n*o),!this.on||this.held||this.falls||this.key!==t.key||this.x!==c)return!1;t.x=this.x+n*o,t.dir=-n,t.seen(e.apart);let h=t.player.play(e.apart,{dir:t.
dir,laid:!0});return await t.each(()=>{let l=Math.max(0,t.player.f);return!this.on||t.player.id!==e.apart?!0:l<e.flat?(this.high=Math.max(3,Math.round(e.torn(l))),this.sitter&&(this.
sitter.perch=this.lift(this.sitter)),this.show(),!1):(this.clear(),this.swap(t,!1),!0)}),await t._(h),!0}dropped(t,e){let o=t.pack.spot,i=t.player;if(!o?.build||this.on||!this.world.
spots.room(this)||i.opts.laid||this.world.still||t.roof||t.air||(i.id===o.build?!e:i.id!==o.apart))return;let s=i.opts.undo?i.length-1-i.f:i.f,r=t.pack.total(i.id,2)-t.pack.total(i.
id,1),n=t.pack.intro(i.id),c=s<n||!(r>0)?s:s<i.length-t.pack.outro(i.id)?n:t.pack.total(i.id)-(i.length-s),h=o.left(i.id,c);h&&this.lay(t,h.high,t.x+t.dir*h.ahead*t.cell)}thinks(t,e){
if(!this.on||this.held||this.falls||this.going)return!1;let o=this.world,{odds:i}=o,s=t===this.owner,r=!t.busy&&t.status==="idle";if(s&&this.wish){let{fn:c,soon:h,till:l}=this.wish;
if(o.last>l)this.wish=null;else if(o.free(t,h)&&!this.busy)return this.call(c,h),!0}if(this.sat.has(t)){if(r)return this.sit(t),!0;if(!["nest","sleep"].includes(t.busy)||o.still)return!1;
if(e-(this.checked||0)>1500&&(this.checked=e,this.hides=!this.placed&&s&&o.covers(t,this.x,t.ground)?(this.hides||0)+1:0,this.hides>1))return this.hides=0,t.go(()=>s?this.packUp(t):
this.out(t),"nest"),!0;if(t.busy==="sleep")return!0;let{sleep:c}=o.settings;if(c&&e-o.touched>c*6e4)return s&&this.def.flicks&&!o.calm()?t.go(async()=>{await this.flicks(t),t.sleep()},
"nest"):t.sleep(),!0;if(o.calm())return!0;let h=t===o.pets[0]&&(i.due("egg")||i.due("fresh")||o.pets.length>1&&i.due("scene"));return(i.t>this.sat.get(t).till||h)&&t.go(()=>s&&(i.t>
this.old||Math.random()<xa.packs)?this.packUp(t):this.out(t),"nest"),!0}if(!r||t.roof||o.calm()||o.still||this.hops.length||o.together.hush?.open||o.together.show(t))return!1;if(s){
if(!this.reached(t))return!1;if(this.sitter&&this.def.tools)return i.t<this.notice?!1:(this.notice=i.t+15,o.together.prank("squatter",t),!!t.busy);let c=!this.placed&&e-(this.checked||
0)>3e3&&(this.checked=e,!!o.control(this.x,this.y-6*this.u));return i.t<this.back&&!c?!1:(t.go(async()=>{c||i.t>this.old||Math.random()<xa.undoes?await this.takeApart(t):await this.
enter(t)},"nest"),!0)}let{tease:n}=this.def;return n?.by===t.id&&t.key===this.key&&!this.busy&&!this.sat.has(t)&&i.t>(this.teased??0)&&n.when({mood:this.mood,dark:!!this.owner.asleep&&
this.sat.has(this.owner)&&this.mood!=="lit"})&&(this.teased=i.t+Ko(xa.teases)*60,this.teases(t))?!0:t.key!==this.key||i.t<this.guest||this.free(t)<0||this.def.build&&this.high<this.
def.rim||(this.guest=i.t+Ko(xa.empty)*60,o.settings.wander==="none"||o.covers(t,this.x,t.ground))?!1:(t.go(()=>this.enter(t),"nest"),!0)}under(t){return this.on&&!this.held&&!this.
falls&&!this.going&&!this.sitter&&this.free(t)>=0&&!this.def.seats[this.free(t)].beside&&!this.world.still&&t.on===this.key&&!t.roof&&Math.abs(t.x-this.x)<this.end(t.x-this.x)*1.2}async caught(t){
this.hops.push({p:t,into:!0,inside:!1,t0:Y()}),await t.jump(this.surface,this.x,{high:(this.def.hop-2)*this.u,seat:this.lift(t)})}},j4=new WeakMap;function An(a){let{spot:t}=a.pack;
if(!t)return null;let e=j4.get(t);return e||j4.set(t,e={...Lm,...Ym[t.kind],...t}),e}var Vc=class{constructor(t){this.world=t,this.list=new Map}get all(){return[...this.list.values()].
filter(t=>t.on)}room(t){return this.all.filter(e=>e!==t).length<Hm}of(t){let e=this.list.get(t.id);return e||this.list.set(t.id,e=new gs(this.world)),e}under(t){return this.all.find(
e=>e.has(t))}get fought(){return this.all.find(t=>t.def.tools)}sits(t){let e=this.all.filter(o=>o.key===t.on);(e.find(o=>o.hops.some(i=>i.p===t))||e.sort((o,i)=>Math.abs(o.x-t.x)-Math.
abs(i.x-t.x))[0])?.sits(t)}async parts(t,e){let o=this.under(t);o?.parts(t,e)&&await o.out(t)}async out(t,e){await this.under(t)?.out(t,e)}dropped(t,e){t.pack.spot?.build&&this.of(
t).dropped(t,e)}rests(t){return!!this.under(t)?.rests(t)}catches(t){return this.all.find(e=>e.under(t))}thinks(t,e){let o=this.all,i=s=>s.has(t)?0:s.owner===t?1:2;return o.sort((s,r)=>i(
s)-i(r)).some(s=>s.thinks(t,e))}crowds(t,e,o){return this.all.some(i=>i.crowds(t,e,o))}taken(t){return this.all.filter(e=>e.key===t&&!e.sitter).reduce((e,o)=>e+(o.wide()-10*o.u)*.85,
0)}slide(t,e){for(let o of this.all)o.slide(t,e)}yield(t,e,o){for(let i of this.all)i.yield(t,e,o)}ride(){for(let t of this.all)t.ride()}step(t){for(let e of this.all)e.step(t)}get moving(){
return this.all.some(t=>t.hops.length||t.alt>0||t.held||t.falls||t.going)}};var zm=550,Um=90,Km=500,Qc=class{constructor(t){this.world=t,this.on=this.done=this.el=null,this.warm=-1e9}all(){let{things:t,toy:e,spots:o,wishes:i}=this.world;return[...t.set,...t.
coins,...t.kept,...t.mail?[t.mail]:[],...e?[e]:[],...o?.all||[],...i?.on?.el?.cloud?[i.on]:[]]}word(t,e){let o=this.world.t(t,e);return o&&o!==t?o:""}text(t){let e=this.world;if(t instanceof
gs)return[e.line(t.def.name),...t.tips((s,r)=>this.word(s,r))].filter(Boolean).join(`
`);let[o,i]=t===e.wishes?.on?[t.words,this.word("wishTip")]:t===e.toy?[this.word("ball"),this.word("ballTip")]:e.things.coins.has(t)?[this.word("coin"),this.word("coinTip")]:t.thing.
keeper?[t.thing.name,t.thing.keeper.tip()]:t===e.things.mail?[t.thing.name,this.word("parcelTip")]:[t.thing.name,!e.things.meals.has(t)&&this.word("thingTip",{name:t.pet.name})];return[
o,i].filter(Boolean).join(`
`)}box(t){if(t instanceof gs)return t.box();let e=t.el.getBoundingClientRect();return e.height?e:t.c.getBoundingClientRect()}under(t){let e=this.world.pointer,o=e&&this.box(t);return!!o&&
e.x>=o.left-2&&e.x<=o.right+2&&e.y>=o.top-2&&e.y<=o.bottom+2}point(t){let e=this.world,o=e.pointer,i=null;o&&!o.touch&&!o.down&&(i=this.all().find(s=>s.el===t||s.el.contains(t))||[
...e.things.meals].find(s=>this.under(s))||null),i!==this.done&&(this.done=null),!(i===this.on||i&&i===this.done)&&(this.hide(),this.on=i,this.at=Y()+(Y()-this.warm<Km?Um:zm))}press(){
this.done=this.on,this.hide()}hide(){this.el&&(this.warm=Y()),this.el?.remove(),this.el=this.on=null}step(t){let e=this.on;if(!e)return;if(e.live===!1||e.held===!0||e.falls||e.on===
!1||!e.el?.isConnected||e.el.style.visibility==="hidden"||!this.under(e))return this.hide();if(t<this.at)return;let o=this.world;if(this.el){if(e instanceof gs){let d=this.text(e);
d!==this.el.textContent&&(this.el.textContent=d)}}else{let d=this.text(e);if(!d)return;this.el=ee("div","pxm-extra pxm-say pxm-tag",o.layer),this.el.setAttribute("role","tooltip"),
this.el.textContent=d}let i=this.box(e),s=o.layer.getBoundingClientRect(),[r,n]=[(i.left+i.right)/2-s.left,i.top-s.top],{offsetWidth:c,offsetHeight:h}=this.el,l=o.view(r,n),f=n-h-8,
k=f<l.y0+6?i.bottom-s.top+8:f;this.el.style.transform=`translate(${Math.round(S(r-c/2,l.x0+6,Math.max(l.x0,l.x1-c-12)+6))}px,${Math.round(k)}px)`}};var Vm={bow:75e3,halt:2e5,mimic:24e4,knight:15e4,guest:15e4,rival:3e5,ninja:24e4,same:9e5},Qm={top:"tophat",beanie:"warm",winter:"warm",woolly:"warm",bowtie:"bow"},Xm=["santa","top\
hat","party","straw","crown","postie","bow","scarf","flowers","bunny","shades","warm"],l1=a=>String(a.wears||"").split("+").map(t=>Qm[t]||t).filter(t=>Xm.includes(t)),A4=(a,t)=>l1(
a).find(e=>l1(t).includes(e)),h1=a=>!a.held&&!a.air&&!a.gone&&!a.side&&!a.sink&&!a.asleep&&!a.roof&&!a.parting,S4=a=>h1(a)&&!a.busy&&a.status==="idle",Zm=a=>h1(a)&&a.busy==="act"&&
a.status==="idle"&&!a.scene&&!a.part&&a.way?.key===a.key,Ti=(a,t)=>Math.abs(a.x-t.x)-a.half-t.half,kr=(a,t)=>(t.x-a.x)*Math.sign(a.way.x-a.x)>0,Gi=(a,t)=>a.dir=t.x<a.x?-1:1,ta=a=>a.
loop(a.pick("quiet")),Xc=class{constructor(t){this.world=t,this.next=new Map}may(t,...e){let o=[t,...e.map(i=>i.id)].join();return Y()<(this.next.get(o)||0)?!1:(this.next.set(o,Y()+
Vm[t]),!0)}step(){let t=this.world,e=t.pets.filter(n=>n.pack.wear.some(c=>c.id==="court")&&dc(n));for(let n of t.pets)n.first=t.pets.length>1&&e.includes(n)&&zo("bruno")(n);if(t.still||
t.calm()||t.together.hush?.open||t.pets.some(n=>n.busy==="group"))return;let o=e.find(zo("bruno")),i=e.find(zo("brick")),s=e.find(zo("rollo")),r=t.unit;for(let n of t.pets){if(!Zm(
n))continue;let c=f=>f&&f!==n&&S4(f)&&f.key===n.key&&!t.together.show(f),h=f=>f!==o&&l1(f).includes("crown");if(o){let f=n===o?t.pets.find(k=>h(k)&&c(k)):h(n)&&c(o)&&o;if(f&&kr(n,f)&&
Ti(n,f)<26*r&&this.may("rival",n===o?f:n))return this.rival(n,f)}if(n===o){for(let k of e)c(k)&&kr(n,k)&&Ti(n,k)<54*r&&this.may("bow",k)&&this.bow(k,o);for(let k of t.pets)!e.includes(
k)&&!h(k)&&c(k)&&!kr(n,k)&&Ti(n,k)<14*r&&this.may("guest",k)&&this.late(k,o);let f=Math.abs(n.way.x-n.x);c(s)&&!kr(n,s)&&Ti(n,s)<90*r&&f>45*r&&this.may("mimic",s)&&this.mimic(s,o);
continue}if(c(i)&&kr(n,i)&&Math.abs(n.way.x-n.x)>Math.abs(i.x-n.x)){let f=n.pack.id==="rollo"&&n.suits(["ninja"]);if(f&&Ti(n,i)<40*r&&this.may("ninja",n))return this.ninja(i,n);if(!f&&
Ti(n,i)<20*r&&this.may("halt",n))return this.halt(i,n)}let l=t.pets.find(f=>c(f)&&kr(n,f)&&Ti(n,f)<24*r&&A4(n,f));if(l&&this.may("same",...[n,l].sort((f,k)=>f.id<k.id?-1:1)))return this.
same(n,l,A4(n,l))}}late(t,e){t.go(async()=>{Gi(t,e),t.say("Oh! The king!",null,1500),await t.play(t.pick("scared"),{cycles:1,rate:2}),Gi(t,e),await t.act("homage",{rate:2.1}),ta(t),
await t.wait(500),await t.act("homage",{rate:2.1}),ta(t),await t.wait(600)})}rival(t,e){let o=t.onward(),i=async(s,r,n,c)=>{Gi(s,r),ta(s),await s.wait(700+n),s.say(c,null,1500),await s.
wait(3600-n),await s.wait(500);let h=s.pack.total(s.pick("homage"))/s.pack.fps(s.pick("homage"));await s.act("homage",{rate:h/2.4}),ta(s),await s.wait(400),s.say("Hm.",null,1300),await s.
wait(1500)};e.go(()=>i(e,t,1700,"No, you first.")),t.go(async()=>{await i(t,e,0,"You first."),await o()})}ninja(t,e){let o=e.way.x,i=e.errand&&e.onward(),s=this.world.unit,r=Math.sign(
t.x-e.x)||1,n={...e.pack.moves.sneak,rate:1.7},c=t.x-r*(t.half+e.half+12*s);e.go(async()=>{e.dir=r,ta(e),await e.wait(300),(c-e.x)*r>0&&await e.stride(c,n),ta(e),t.go(async()=>{t.dir=
-r,ta(t),t.say("?",null,900),await t.wait(1500),t.dir=r,ta(t),await de(t,()=>(e.x-t.x)*r>t.half+e.half+14*s||e.busy!=="act"),await t.wait(500),t.dir=r,t.say("Halt! Who went there?",
null,1900),await t.play("stomp",{cycles:1,rate:1.3}),ta(t),await t.wait(1600)}),await e.wait(2e3);let h=t.x+r*(t.half+e.half+26*s);await e.walk(S(r>0?Math.max(o,h):Math.min(o,h),...e.
range()),n),ta(e),await e.wait(500),await e.play("tickle-giggle",{rate:1.1}),await i?.()})}same(t,e,o){let i=t.onward(),s=o==="santa",[r,n]=s?["I am the real one!","No, I am!"]:["Y\
ou have good taste.","So do you."],c=async(h,l,f,k)=>{Gi(h,l),ta(h),await h.wait(500+f),h.say(k,null,1700),await h.wait(2300-f),s?(h.dir=-h.dir,await h.act("snubbed",{rate:1.3})):await h.
act("done",{rate:1.3}),ta(h),await h.wait(300)};e.go(()=>c(e,t,1300,n)),t.go(async()=>{await c(t,e,0,r),await i()})}bow(t,e){t.go(async()=>{Gi(t,e),await t.act("homage"),Gi(t,e),ta(
t),await t.wait(700)})}halt(t,e){let o=e.onward();t.go(async()=>{Gi(t,e),t.say("Halt! Who goes there?",null,1700),await t.play("stomp",{cycles:1,rate:1.3}),ta(t),await t.wait(1700),
t.say("Oh, it is you. You may pass.",null,2200),await t.act("homage"),ta(t),await t.wait(1500)}),e.go(async()=>{Gi(e,t),ta(e),await e.wait(1900),e.say("Me!",null,1300),await e.act(
"hello"),ta(e),await e.wait(900),await o()})}mimic(t,e){let o=this.world.unit,i=e.run,s=()=>e.run===i&&e.way&&!e.air&&e.key===t.key,r=(n,c)=>{let h=Object.values(n.pack.moves).find(
l=>l.id===c)||n.pack.moves.walk;return{m:h,v:h.speed*n.cell*n.pack.fps(h.id)*(h.rate||1)}};t.go(async()=>{let{m:n,v:c}=r(t),h=S(r(e,e.player.id).v/c*1.2,.8,3),l=e.half+t.half+17*o;
if(t.dir=e.dir,t.loop(n.id,{rate:(n.rate||1)*h}),await t.each(k=>{let d=S(e.x-e.dir*l,...t.range())-t.x;return d*e.dir>0&&(t.x+=Math.sign(d)*Math.min(Math.abs(d),n.speed*t.cell*Math.
min(k,4))),!s()&&(Math.abs(d)<2||e.key!==t.key||e.busy==="group")}),ta(t),await t.wait(350),!S4(e)||e.key!==t.key||Ti(e,t)>55*o)return;let f=Math.sign(e.x-t.x)||1;t.dir=f,e.go(async()=>{
e.dir=f,ta(e),await e.wait(1150),e.dir=-f,e.say("Hm.",null,1500),ta(e),await e.wait(2500),e.dir=f,ta(e),await e.wait(2200)}),t.play("tap-blep").catch(()=>{}),await t.wait(1150),await t.
act("homage"),ta(t),await t.wait(500),await t.play("tickle-giggle",{rate:1.1})})}dub(t){return this.world.still||!zo("bruno")(t)||!h1(t)||!this.may("knight",t)?!1:(t.hush(),t.go(async()=>{
let e=t.scene=new Le(t),o=this.world,i=e.u,s=-t.dir,r=()=>{let d=o.pointer&&!o.pointer.touch&&o.look?o.look:{x:t.x-s*26*i,y:t.y-34*i},u=o.view(d.x,d.y);return[S(d.x,u.x0+30*i,u.x1-
30*i),S(d.y,u.y0+34*i,u.y1-8*i)]},n=s>0?17:-5,c=s>0?-5:17,h=[t.x+s*14*i,t.y-14*i];e.set(t.pick("quiet"));let l=new sn(e,t);l.dir=-s,e.sound("flap",{loud:.5}),await l.fly(t.x+s*16*i,
t.y-58*i,420),l.layer(!0),await l.fly(...h,420),l.a=84,e.sound("saber",{loud:.35}),await e.wait(160),await l.fly(t.x+s*12*i,t.y-62*i,560,{a:84}),l.layer(!1),e.sound("drumroll",{loud:.5});
let f=(d,u,w)=>{let[p,m]=r();return cf(s,i,p+d,m+8-u*i,w)};await l.fly(...f(n,14,-36),760,{a:-36,high:8});let k=async d=>{await l.fly(...f(d,0,-36),200,{a:-36});let[u,w]=r();e.sound(
"clink",{loud:.7,x:u});for(let[p,m]of[[-1,-.4],[-.3,-1],[.8,-.6]])e.bit(u+d,w+6,{color:"#fff0a0",size:2*i,ms:420,to:[[p*13*i,m*13*i,0]]});await e.wait(420),await l.fly(...f(d,14,-30),
240,{a:-30})};await k(n),await l.fly(...f(c,14,-30),420,{a:-30,high:14}),await k(c),e.sound("fanfare",{loud:.7}),e.burst(...r(),[Ie[1],Ie[2],"#ffffff"],18,30*i,2*i),t.say("Arise! F\
rom now on you are a knight.",null,3600),await l.fly(t.x+s*12*i,t.y-62*i,620,{a:84,high:8}),l.layer(!0),await l.fly(...h,480,{a:84}),l.a=void 0,await l.fly(t.x+s*16*i,t.y-56*i,380),
l.layer(!1),await l.fly(t.x+s*9*i,t.y-34*i,380),l.home(),await e._(t.act("homage")),e.close(),t.scene=null,await t.back()},"moment"),!0)}};var Zc=([a,t])=>a+Math.random()*(t-a),Jm=900,B4=8,qm=120,R4=a=>Math.round(a*2)/2,Jc=class{constructor(t){Object.assign(this,{world:t,start:0,last:-1e9,place:null,next:0,nodded:-1e9,
who:null,before:null,sized:new WeakMap})}note(t=null,e=Y()){(!this.start||e-this.last>yo.pause*1e3)&&(this.start=e,this.next=e+Zc(yo.first)*1e3),this.last=e,this.place=t}get on(){let t=this.
world;return t.settings.company&&t.mode()==="off"&&!t.still}get writing(){return this.on&&this.last-this.start>yo.least*1e3&&Y()-this.last<yo.pause*1e3}far(t){let e=this.place?.screen;
return this.place===!1?!0:!!e&&(t.x<e.x0||t.x>e.x1||t.y<e.y0-40||t.y>e.y1+80)}long(t){return t.has("well")&&this.last-this.start>yo.long*1e3&&(t.nodded??-1e9)<this.last-yo.nods*1e3}ready(t){
let e=this.world.pets.find(i=>i.has(t)&&!this.sized.get(i.player.dress)?.includes(i.pack.id+t));if(!e)return!0;let{dress:o}=e.player;return zs(e,t,B4),this.sized.set(o,[...this.sized.
get(o)||[],e.pack.id+t]),!1}step(t){if(!this.writing||!this.ready("mind"))return;let{pets:e,together:o}=this.world;for(let r of e)!(!r.busy&&r.status==="idle"&&!r.roof&&!r.held&&!r.
air&&!r.gone&&!r.side&&!r.asleep)||!r.has("mind")||r.food||o.hush?.open||this.far(r)?r.settles=0:t>(r.settles||=t+Zc(yo.settle)*1e3)&&(r.settles=0,r.go(()=>this.sit(r),"mind"));if(t<
this.next||this.who||!this.ready("types"))return;let i=e.filter(r=>r.busy==="mind"&&r.has("types")&&!this.far(r)&&this.spot(r)),s=i.filter(r=>r!==this.before);i.length&&(this.who=this.
before=st(s.length?s:i)),this.next=t+Zc(yo.again)*1e3}async sit(t){let e=t.pick("mind");this.face(t);let o=this.spot(t,"mind",qm);o&&await this.go(t,o.x),o&&(t.dir=o.d),t.tight=!o,
t.loop(e);try{for(;this.writing&&!this.far(t);)await t.wait(250),this.who===t?(await this.along(t),this.who=null,t.loop(e)):this.face(t)&&t.loop(e)}finally{this.who===t&&(this.who=
null)}await t.wait(Math.random()*600),await this.nod(t),await t.back()}async nod(t){this.long(t)&&(t.nodded=this.last,await t.act("well"))}async along(t){let e=t.pick("types"),{pack:o}=t,
i=o.fps(e),s=(o.total(e,2)-o.total(e,1))/i,r=this.spot(t);if(!r)return;await this.go(t,r.x);let n=this.side(t);if(!n)return;t.dir=n,t.seen(e);let c=!1,h=Math.max(1,Math.round(Zc(yo.
along)/s)),l=t.player.play(e,{dir:n,cycles:h}).then(()=>c=!0);for(;!c;)if(await Promise.race([l,t.wait(200)]),!c&&(!this.writing||this.far(t)||Y()-this.last>yo.stops*1e3))return t.
away()}async go(t,e){Math.abs(e-t.x)<=3||(t.passing=t.run,await t.walk(e),t.passing=0)}spot(t,e="types",o=Jm){let i=t.ground,[s,r]=t.range(i),n=this.side(t,e);if(n)return{x:t.x,d:n};
if(this.world.settings.wander==="none")return null;for(let c=12;c<=o;c+=12)for(let h of[t.x-c,t.x+c]){let l=h>=s&&h<=r&&!this.world.covers(t,h,i)&&this.side(t,e,h);if(l)return{x:h,
d:l}}return null}side(t,e="types",o=t.x){let i=t.ground,{x0:s,x1:r}=t.view,n=(f,k,d,u=f.x)=>{let[w,p]=zs(f,d,B4).map(m=>(m+2)*f.cell);return f.pack.turn==="flip"&&k!==f.pack.faces?
[u-p,u+w]:[u-w,u+p]},c=this.world.pets.filter(f=>f!==t&&!f.gone&&!f.air&&f.key===t.key).map(f=>n(f,f.dir,f.has("mind")?"mind":"quiet")),h=f=>{let[k,d]=n(t,f,e,o);return k>=Math.max(
i.x0,s)&&d<=Math.min(i.x1,r)&&c.every(([u,w])=>d<u||k>w)};return(t.pack.turn==="flip"?[t.dir,-t.dir]:[t.dir]).find(h)||0}face(t){let e=this.at(t);if(!e||Math.abs(e.x)<.5||t.pack.gaze?.
turns===!1||Math.sign(e.x)===t.dir)return!1;let o=t.dir;return t.dir=-o,this.side(t,"mind")===-o?!0:(t.dir=o,!1)}at(t){let e=this.place,o=t.tight?{x:0,y:1}:null;if(!e||e.y0>t.y-16&&
t.x>e.x0-t.half&&t.x<e.x1+t.half)return o;let s=(e.x0+e.x1)/2-t.x,r=(e.y0+e.y1)/2-(t.y-t.pack.body.h*t.cell*.75);return{x:R4(S(s/280,-1,1)),y:R4(S(r/180,-1,1))}}look(t,e){let o=t.busy===
"mind"&&t.pack.states.mind?.includes(t.player.id),i=o&&this.at(t);if(!o||!i&&!t.heed){t.heed=null;return}let s=t.heed||={k:0,x:i.x,y:i.y,steady:!1},r=1-Math.exp(-e*(t.pack.gaze?.speed||
5)),n={k:i?1:0,x:i?i.x:s.x,y:i?i.y:s.y};s.steady=!0;for(let k in n)Math.abs(n[k]-s[k])<.02?s[k]=n[k]:(s[k]+=(n[k]-s[k])*r,s.steady=!1);if(!s.k){t.heed=null;return}let c=s.x*(t.mirrored?
-1:1),{k:h,y:l,steady:f}=s;return t.pack.gaze?.eyes?{lx:c*h*1.4,ly:t6(l,h),settled:f}:{gaze:{k:h,x:c,y:l,qk:h,qx:c,qy:l},settled:f}}},t6=(a,t)=>1+(a-1)*t;var li="#1d1420",Ms=(a,t)=>({w:a[0].length,h:a.length,px:[...a.join("")].map(e=>e==="#"?li:t[e]||null)}),f1=[Ms(["...........","....####...","..##ggg##..",".#gGGggg##.","#gGgggggd#\
.","#ggggggdd##","#gggggggdd#","#dggggdddd#",".##ddddd##.","...#####...","..........."],{g:"#8a90a0",G:"#b9bfcc",d:"#646a7a"}),Ms(["...........",".#######...",".#wwwww##..",".#wlll\
w#w#.",".#wwwww###.",".#wlllllw#.",".#wwwwwww#.",".#wlllllw#.",".#wwwwwww#.",".#########.","..........."],{w:"#fffdf7",l:"#aab6cc"}),Ms([".##.....##.","#ss#...#ss#","#sss#.#sss#","\
.#sss#sss#.","..#sssss#..","...#sSs#...","..###S###..",".#rr###rr#.","#r##r#r##r#","#r##r#r##r#",".#rr#.#rr#."],{s:"#c9d2e0",S:"#8b9bb0",r:"#e0453c"})],Sn=Ms([".####........","#yyy\
y########","#y##yyyyyyyy#","#y##yy###y#y#","#yyyy#..#y#y#",".####...####."],{y:"#ffc93f"}),e6=Ms([".........##..","........#e#..","......###e#..","....##rrre#..","..##rRrrrr#..",".\
#rrrrrrrd#..","#rrrrrrrd#...",".##rrddd#....","...####......"],{r:"#f0503c",R:"#ff9a80",d:"#b9342a",e:"#3f9a3a"}),a6=Ms(["..######...","..#rrrr#...","..#wwww#...","..#rrrr#...","..\
#wwww#...","..#wwww##..",".#wwwwwwr#.","#wwwwwwrr#.","#wwwwwrr#..",".#######..."],{w:"#e9e2d2",r:"#6f8fd8"}),qW=Ms([".########.","#wwwwwwww#","#wrrwwrrw#","#wrrwwrrw#","#wwwrrwww#",
"#wwwrrwww#","#wrrwwrrw#","#wrrwwrrw#","#wwwwwwww#",".########."],{w:"#fffdf7",r:"#e0453c"}),el=[19,21];function C4(a){let[t,e]=el,o=Array(t*e).fill(null),i=(s,r,n)=>o[r*t+s]=n;for(let s=0;s<
18;s++)for(let r=0;r<t;r++){let n=r===0||r===t-1||s===0||s===17;(r===0||r===t-1)&&(s===0||s===17)||i(r,s,n?li:"#fffdf7")}[[8,"#fffdf7",10],[9,"#fffdf7",9]].forEach(([,s])=>[8,9,10].
forEach(r=>i(r,17,s)));for(let[s,r,n]of[[7,18,li],[8,18,"#fffdf7"],[9,18,"#fffdf7"],[10,18,"#fffdf7"],[11,18,li],[8,19,li],[9,19,"#fffdf7"],[10,19,li],[9,20,li]])i(s,r,n);if(typeof a==
"number")for(let s=0;s<a;s++)for(let[r,n]of[[0,0],[1,0],[0,1],[1,1]])i(4+s*5+r,8+n,li);else a.px.forEach((s,r)=>s&&i(4+r%a.w,3+Math.floor(r/a.w),s));return{w:t,h:e,px:o}}var Bn=a=>(a+
1)%3,p1=(a,t)=>a===t?0:a===Bn(t)?1:-1,o6=a=>[0,1,2].map(t=>a.filter(e=>e===t).length).reduce((t,e,o,i)=>e>i[t]?o:t,0),k1={turns:a=>a.length?(a.at(-1)+1)%3:0,copies:(a,t)=>t.at(-1)??
1,stays:(a,t)=>a.length?p1(a.at(-1),t.at(-1))<0?Bn(a.at(-1)):a.at(-1):1,late:(a,t)=>t.length?Bn(t.at(-1)):2,rock:(a,t,e)=>e()<.67?0:e()<.5?1:2,counts:(a,t)=>t.length?Bn(o6(t)):1,changes:(a,t,e)=>a.
length?(a.at(-1)+(e()<.5?1:2))%3:2},i6=a=>{let t=Object.keys(k1);return k1[a.games?.hand]||k1[t[[...a.id].reduce((e,o)=>e+o.charCodeAt(0),0)%t.length]]},qc=48,s6=8;function m1(a,t,e){
let o=ee("div","pxm-extra pxm-score",a.world.layer),i=ee("span","",o),s=ee("button","",o);o.setAttribute("role","status"),s.textContent="×",s.ariaLabel=a.world.t("game_stop"),s.onclick=
()=>t.stop(),a.parts.add(o);let r="",n=()=>{let{x:c,y:h}=e(),l=a.screen,f=o.offsetWidth,k=S(c-f/2,l.x0+6,Math.max(l.x0+6,l.x1-f-6));return o.style.transform=`translate(${Math.round(
k)}px,${Math.round(Math.max(l.y0+6,h-o.offsetHeight))}px)`,o.isConnected};return a.tick(n),{el:o,off(){let c=o.animate?.({opacity:[1,0]},250);c?c.onfinish=()=>o.remove():o.remove()},
set(c){c!==r&&(i.textContent=r=c,n())}}}var r6=({w:a,h:t,px:e},o)=>{let i=ee("canvas",""),s=i.getContext("2d");return Object.assign(i,{width:a,height:t}),i.style.width=`${a*o}px`,e.
forEach((r,n)=>{r&&(s.fillStyle=r,s.fillRect(n%a,Math.floor(n/a),1,1))}),i},T4=(a,t,e)=>a.play(t,{rate:Math.max(1,a.pack.total(t)/a.pack.fps(t)/e)}),y1=(a,t,e=5)=>{a.still||t.root.
animate?.([0,e,0].map((o,i)=>({translate:`0 ${-o*a.u}px`,easing:i?"ease-in":"ease-out"})),{duration:240})},I4=2,n6=25e3;async function c6(a,t){let{pet:e,world:o,u:i}=a,s=o.t,r=3*qc+
2*s6,n=a.screen,c=e.half+14*i+r,h=e.pack.turn!=="dir"&&e.x+c>n.x1-6||e.x+c>n.x1-6?-1:1,l=()=>S(e.x+h*(e.half+14*i+r/2),n.x0+r/2+6,n.x1-r/2-6),f=()=>e.y-Math.max(6,(e.high-qc)/2),k=c+
12*i,d=h>0?[e.x-e.half,e.x+k]:[e.x-k,e.x+e.half];t.kept=He(a,...d),e.dir=h,e.loop(e.pick("quiet")),e.looks=()=>({x:l(),y:e.y-e.high/2});let u=ee("div","pxm-extra pxm-hand",o.layer);
u.setAttribute("role","group"),u.ariaLabel=s("game_rps"),a.parts.add(u);let w=null,p=f1.map((j,F)=>{let N=ee("button","",u);return N.append(r6(j,3)),N.ariaLabel=N.title=s(`game_sig\
n${F}`),N.onclick=()=>w?.(F),N});a.tick(()=>(u.style.transform=`translate(${Math.round(l()-r/2)}px,${Math.round(f()-qc)}px)`,u.isConnected));let m=[0,0],y=m1(a,t,()=>({x:l(),y:f()-
qc-10})),b=()=>y.set(s("game_score",{you:m[0],them:m[1],name:e.name})),g=2*i,M=a.prop(C4(0),0,0),{mine:x,yours:v}=e.fists||={mine:[],yours:[]},W=j=>{M.show(C4(j).px),M.el.style.opacity=
1},A=()=>Math.max(n.y0+4,e.y-e.high-4*i-el[1]*g);M.el.style.width=`${el[0]*g}px`,M.el.style.opacity=0,a.tick(()=>{let j=A();return M.el.style.transform=`translate(${Math.round(e.x-
el[0]*g/2)}px,${Math.round(j)}px)`,!0}),b(),a.say("Rock, paper or scissors?",6e3),a.voice(e);let O=!1,R=0;for(;Math.max(...m)<I4;){let j=0;u.classList.add("pxm-on");let F=await a._(
new Promise(_=>{w=_,j=Q(()=>_(null),n6)}));if(rt(j),w=null,u.classList.remove("pxm-on"),F===null)return null;e.hush(),p.forEach((_,B)=>_.classList.toggle("pxm-mine",B===F)),await a.
wait(200);let N=R>1?Math.floor(Math.random()*3):i6(e.pack)(x,v,Math.random);for(let _ of[1,2,3])W(_),y1(a,e),a.sound("tick",{loud:.8,pitch:1+_*.06}),await a.wait(330);W(f1[N]),a.sound(
"pop"),await a.wait(750),e.pack.games?.cheats&&!O&&p1(F,N)>0&&m[0]<I4-1&&(O=!0,await a.wait(350),e.dir=-h,a.sound("huh",{loud:.4}),await a.wait(500),N=Bn(F),W(f1[N]),a.sound("flap",
{loud:.7}),await a.wait(250),e.dir=h,a.react("gotcha"),a.says({x:e.x,y:A()},"It was that all along.",1700),a.voice(e),await a.wait(1700)),x.push(N),v.push(F);for(let _ of[x,v])_.splice(
0,_.length-12);let C=p1(F,N);R=C?0:R+1,C&&m[C>0?0:1]++,b(),p[F].dataset.is=C>0?"won":C<0?"lost":"same",a.sound(C>0?"coin":C<0?"lose":"twang",{loud:.5}),C<0&&y1(a,e,9),await a.wait(
1e3),M.el.style.opacity=0,p.forEach(_=>{_.classList.remove("pxm-mine"),delete _.dataset.is})}return u.classList.add("pxm-over"),m[0]>m[1]}var dr=20,d1=12,N4=620;async function l6(a,t){
let{pet:e,world:o,u:i}=a,s=e.pack,r=o.together.stage(e,N4*i);r.key!==e.key&&await a.jump(r,S(e.x,...e.range(r)));let n=a.screen,[c,h]=e.range(),[l,f]=[Math.max(c,n.x0+e.half),Math.
min(h,n.x1-e.half)],k=Math.min(f-l,N4*i),d=S(e.x-k/2,l,f-k),u=d+k,w=e.y;t.kept=He(a,d-e.half,u+e.half),a.eyes=()=>e.x;let p=s.moves.run||s.moves.walk,m=190*i,y=S(m/(p.speed*e.cell*
s.fps(p.id)),.8,3),b=s.states.dine?.[0],[g,M,x]=s.games?.bite||[...s.mouth||[s.body.w*.4,s.body.h*.5],7],v=s.foods.some(ie=>ie.id==="chilli"),W=v?a6:o.packs.flatMap(ie=>ie.foods.some(
Vt=>Vt.id==="chilli")?[ie.thing("chilli")]:[])[0]||e6,A=s.foods.filter(ie=>!ie.reward).map(ie=>s.thing(ie.id)),O=()=>({x:e.x+e.dir*g*e.cell,y:e.y-M*e.cell}),R=new Set,j=m1(a,t,()=>({
x:(d+u)/2,y:w-e.high-70*i})),F=ie=>j.set(N("game_caught",{n:C,of:d1,time:`0:${String(Math.ceil(ie)).padStart(2,"0")}`})),N=o.t,C=0,_=0,B=0,H=0,D=e.x,X=0,q=0,ot=0;F(dr),e.loop(e.pick(
"quiet")),a.say("You point, I run!",1900),a.voice(e),await a.wait(2e3),e.hush(),a.sound("whistle",{loud:.5}),e.looks=()=>{let ie=[...R].filter(Vt=>!Vt.done).sort((Vt,Kt)=>Kt.y-Vt.y)[0];
return ie?{x:ie.x,y:ie.y}:{x:e.x+e.dir*60*i,y:n.y0}};let I=(ie,Vt)=>{let Kt=ot>2&&Math.random()<.2,Zt=Kt?W:st(A),Qt=G(1.05,.68,ie/dr),he=m*Qt*.95,$t=S(D+(Math.random()*2-1)*he,d,u);
D=S($t,d,u),ot++,H=Vt+Qt*1e3;let be=Zt.h*i,xe=a.prop(Zt,$t,n.y0,"pxm-falls");R.add({q:xe,thing:Zt,nasty:Kt,x:$t,y:n.y0-be/2,h:be,v:(w-n.y0+be)/G(2.9,2.1,ie/dr),at:0})},et=(ie,Vt)=>{
a.sound(ie.nasty?"slurp":"gulp",{loud:.8});let Kt=ie.thing.px.filter(Qt=>Qt&&Qt!==li&&!/^#[0-3]/.test(Qt)),Zt=O();for(let Qt=0;Qt<6;Qt++)a.bit(Zt.x,Zt.y,{color:st(Kt)||"#fff",size:2*
i,to:[[(Math.random()-.5)*26*i,-8*i*Math.random()],[(Math.random()-.5)*40*i,40*i]],ms:520});ie.nasty?(C=Math.max(0,C-1),q=Vt+1500,X=q,a.react("laugh")):(C++,C===d1&&a.sound("fanfar\
e",{loud:.5}))};return await a._(new Promise(ie=>{a.tick(Vt=>{B||=Vt;let Kt=Math.min(.05,_?(Vt-_)/1e3:0),Zt=(Vt-B)/1e3;if(_=Vt,e.air||e.held)return!0;Zt<dr-2.4&&Vt>=H&&I(Zt,Vt);let Qt=S(
o.look?.x??e.x,d,u),he=Qt-e.x;if(Vt>=X){if(Math.abs(he)>5*i||e.player.id===p.id&&Math.abs(he)>i){let $t=Math.sign(he);(e.player.id!==p.id||e.dir!==$t)&&(e.dir=$t,e.loop(p.id,{rate:y})),
e.x+=$t*Math.min(Math.abs(he),m*Kt)}else(e.player.id===p.id||q||e.player.id===b)&&e.loop(e.pick("quiet"));q=0}else if(q&&Math.random()<Kt*26){let[$t,be]=Xe(e);a.bit($t,be,{color:st(
["#ff5a3c","#ffb340","#ffe08a"]),size:3*i,to:[[e.dir*(14+26*Math.random())*i,-(4+14*Math.random())*i,0]],ms:480})}for(let $t of R){if($t.eat){let xe=S((Vt-$t.eat)/$t.ms,0,1),T=O();
if($t.q.at(G($t.x,T.x,Math.sqrt(xe)),G($t.y,T.y,xe*xe)+$t.h/2),xe<1)continue;$t.q.el.style.clipPath="inset(0 0 50% 0)",$t.bit?Vt-$t.bit>90&&($t.q.away(0),R.delete($t)):($t.bit=Vt,et(
$t,Vt),$t.nasty&&e.loop(e.pick("scared"),{rate:2}));continue}if($t.done){let xe=(Vt-$t.done)/1e3;xe<.34?$t.q.at($t.x+$t.way*xe*40*i,w-Gt(xe/.34)*9*i):xe<.8?$t.q.at($t.x+$t.way*.34*
40*i,w,$t.h*it((xe-.34)/.46)):($t.q.away(0),R.delete($t));continue}$t.y+=$t.v*Kt,$t.q.at($t.x,$t.y+$t.h/2);let be=(w-M*e.cell-$t.y)/$t.v;if(Vt>=X&&be<.24&&be>-.08&&Math.abs($t.x-e.
x)<e.half*.95){let xe=$t.x-e.x;Math.abs(xe)>e.half*.4&&(e.dir=Math.sign(xe)),$t.eat=Vt,$t.ms=Math.max(90,be*1e3),X=Vt+$t.ms+190,b&&e.player.play(b,{dir:e.dir,at:Math.max(0,x-3),rate:3/
s.fps(b)/($t.ms/1e3)})}else $t.y+$t.h/2>=w&&($t.done=Vt,$t.way=Math.random()<.5?-1:1,a.sound("step",{x:$t.x,loud:.5}))}return F(Math.max(0,dr-Zt)),Zt<dr||R.size?!0:(ie(),!1)})})),a.
sound("whistle",{loud:.5}),o.most(e,"caught",C),C>=d1}var tl=240,h6=560,f6=3,k6=5e4;async function d6(a,t){let{pet:e,world:o,u:i}=a,s=e.pack,r=o.t,n=o.together.stage(e,560*i);n.key!==
e.key&&await a.jump(n,S(e.x,...e.range(n)));let c=Qa(s,"your key",Sn),h=a.screen,l=m1(a,t,()=>({x:e.x,y:e.y-e.high-46-4*i})),f=()=>o.look||{x:e.x,y:e.y},k=Y()+k6,d=(N,C)=>a.says(e,
N,C),u=()=>f().x<e.x?-1:1,w=()=>s.turn==="dir"?1:u(),p=w(),m=null,y=f6,b=!1,g=!1;t.sign=l,l.set(r("game_has",{name:e.name})),t.kept=[];let M=async()=>{let[N,C]=e.range(),_=Math.max(
N,h.x0+e.half),B=Math.max(_,Math.min(C,h.x1-(s.turn==="dir"?e.laid(c)+8*i:e.half))),{x:H}=f(),D=s.turn==="dir"?[H-tl*i,B]:[H-tl*i,H+tl*i].filter(I=>I>=_&&I<=B),X=[...D].sort((I,et)=>Math.
abs(I-e.x)-Math.abs(et-e.x))[0]??(H-_>B-H?_:B),q=S(X,_,B);e.item=c,e.loop(s.moves.carry.id,{item:c}),await a.walk(q,"carry"),p=w(),e.dir=p,e.item=null,await a._(e.player.play(e.pick(
"give"),{item:c,dir:p,rate:2,had:!0}));let ot=e.x+p*e.laid(c);e.loop(e.pick("quiet")),m={q:a.prop(Sn,ot,e.y,"",{of:e}),x:ot,y:e.y},a.sound("clink",{loud:.4})},x=async()=>{if(b){b=!1;
let[H,D]=e.range(),X=e.apart(c,null),q=m.x,ot=S(q,Math.max(H,h.x0)+(s.turn==="dir"?X:0),Math.min(D,h.x1)),I=Math.min(m.y,e.y);await a.carry(Math.max(160,Math.sqrt(Math.max(0,e.y-I)/
1400)*1e3),et=>{m.x=G(q,ot,et),m.y=G(I,e.y,et*et),m.q.at(m.x,m.y)}),a.sound("clink",{loud:.6})}let[N,C]=e.range(),_=e.apart(c,null),B=s.turn==="dir"?1:Math.sign(m.x-e.x)||p;(m.x-B*
_<N-4||m.x-B*_>C+4)&&(B=-B),s.turn==="dir"&&(B=1),await a.walk(m.x-B*_,"run"),e.dir=B,m.q.away(0),m=null,await a._(e.player.play(e.pick("take"),{item:c,dir:B,rate:2}))},v=()=>{b=!0,
a.sound("keys",{loud:.8}),l.set(r("game_got")),a.react("notice",{most:1})},W=[],A=!1,O=null,R=!1;a.tick(()=>{let N=f(),C=Y();for(W.push([C,N.x,N.y]);W[0][0]<C-140;)W.shift();let[_,
B,H]=W[0];return A=C-_>60&&Math.hypot(N.x-B,N.y-H)/((C-_)/1e3)>h6*Math.max(1,i/1.5),O&&Math.hypot(N.x-O.x,N.y-O.y)>5&&(R=!0),m&&(b?(m.x=N.x+14+4*i,m.y=N.y+18+4*i,m.q.at(m.x,m.y),m.
q.el.classList.contains("pxm-among")&&m.q.el.classList.remove("pxm-among")):g&&Math.hypot(N.x-m.x,N.y-(m.y-3*i))<15*i&&v()),!0});let j=()=>b&&Math.hypot(f().x-e.x,f().y-e.y)>tl*.8*
i;for(e.item=c,e.loop(s.moves.carry.id,{item:c}),d("Look what I have!",1500),await a.wait(1500),await M();Y()<k;){O=null,g=!0;let N=-u();e.dir=N,e.looks=()=>({x:e.x+N*300*i,y:e.y-e.
high}),l.set(b?r("game_got"):r("game_away",{name:e.name})),l.el.classList.remove("pxm-watch");let C=1e3+Math.random()*1500;for(let B=0;B<C&&!(A&&B>250);B+=40){if(j())return F();await a.
_(new Promise(H=>Q(H,40)))}if(d("?",700),await a._(new Promise(B=>Q(B,420))),j())return F();g=!1,e.dir=u(),e.looks=f,l.set(r("game_looks",{name:e.name})),l.el.classList.add("pxm-wa\
tch"),R=!1,await a._(new Promise(B=>Q(B,260))),O={...f()};let _=900+Math.random()*1100;for(let B=0;B<_&&!R;B+=40)await a._(new Promise(H=>Q(H,40)));if(R){if(O=null,y--,l.set(r(y?"g\
ame_seen":"game_lost",{n:y})),a.react("laugh"),e.pack.states.shout?await a._(T4(e,e.pick("shout"),1.5)):(a.voice(e,{as:s.sounds?.make?.angry?"angry":void 0,loud:.9}),y1(a,e,9),d("S\
aw you!",1e3),await a.wait(700)),e.looks=null,await x(),!y)break;await M()}}return m&&await x(),e.dir=w(),e.item=c,e.loop(s.moves.carry.id,{item:c}),await a.wait(500),e.item=null,await a.
_(e.away()),!1;async function F(){O=null,g=!1,l.set(r("game_yours"));let{x:N,y:C,q:_}=m,B=o.bottom(N)+Sn.h*i;return m=null,e.dir=u(),e.looks=null,l.el.classList.remove("pxm-watch"),
await a._(new Promise(H=>{let D=Y();a.tick(X=>{let q=C+700*((X-D)/1e3)**2;return _.at(N,Math.min(q,B)-Math.max(0,q-(B-Sn.h*i)),Math.max(0,q-(B-Sn.h*i))),q<B?!0:(_.away(0),H(),!1)})})),
a.sound("coin",{loud:.6}),!0}}var u1={rps:{play:c6,ok:()=>!0},catch:{play:l6,ok:(a,t)=>t.points},sneak:{play:d6,ok:(a,t)=>t.points&&!!a.pack.hands&&!!a.pack.states.take&&!!a.pack.states.
give}};var w1=9e3,u6=420,al=class{constructor(t,e=()=>!1){this.world=t,this.invites=e,this.now=null}get on(){return this.now?.scene.open?this.now:null}has(t){return this.on?.pet===t}list(t){
return Object.keys(u1).filter(e=>u1[e].ok(t,this.world))}start(t,e){let o=this.world,i=u1[t];return!i||!e||e.dead||e.held||o.still||o.mode()!=="off"||!i.ok(e,o)?!1:(this.stop(),e.hush(),
e.go(async()=>{await e.down(),e.cast=e;let s=e.scene=new Le(e),r=this.now={id:t,pet:e,scene:s,stop:()=>this.stop(),since:Y(),typed:o.typed};s.asked=!0,s.name=t,e.root.classList.add(
"pxm-plays"),s.risks.push(()=>e.root.classList.remove("pxm-plays"));let n=await s._(i.play(s,r));e.looks=null,e.item=null,await s._(this.over(r,n)),s.close(),await e.settle()},"gro\
up"),!0)}async over({id:t,pet:e,scene:o,sign:i},s){let r=this.world;if(i?.off(),s===null)return void o.say("Another time, then.",1800);if(r.count(e,"played"),s){r.count(e,"beaten"),
r.earn(e,"game"),o.sound("tada",{loud:.6});let l=Da(new Date);r.save.purse.won!==l&&(r.save.purse.won=l,r.news(e,r.t("game_prize",{what:r.snack(e)}),"care"))}else o.sound("lose",{loud:.5});
let{glad:n,sad:c}=e.pack.games||{},h=t==="catch"||!s;t==="catch"?o.say(s?"That was tasty!":"A few got away.",2200):t==="sneak"?o.say(s?"Fine. Have it back.":"Mine now!",2200):o.say(
s?"You win!":"I win!",2200),o.react(s?"notice":"laugh"),await T4(e,h?n||e.pick("party"):c||e.pick("tickle"),2.6)}stop(){let t=this.on;if(!t)return;this.now=null;let e=t.pet;e.go(async()=>{
await e.away(),await e.back()})}press(t){let e=this.on;!e||Y()-e.since<400||t.target.closest?.(".pxm-hand, .pxm-score")||e.pet.root.contains(t.target)||e.id==="sneak"&&this.world.layer.
contains(t.target)||this.stop()}think(){let t=this.world,e=this.on;if(e){(t.typed>e.typed||t.mode()!=="off"||t.still||t.state.waiting)&&this.stop();return}if(!this.invites()||t.settings.
surprises==="never"||t.still||t.calm()||t.state.waiting||!t.pointer||!t.odds.due("game"))return;let o=t.pets.filter(i=>!i.busy&&!i.roof&&!i.bubble&&t.free(i)&&Y()-t.touched<4e3&&Math.
hypot(t.look.x-i.x,t.look.y-i.y)<u6*Math.max(1,t.unit));!o.length||t.pets.some(i=>i.scene)||this.ask(st(o))}ask(t){let e=this.world,o=st(this.list(t));e.odds.took("game");let i=[[e.
t("game_yes"),()=>this.start(o,t)],[e.t("game_no"),()=>{}]];o==="catch"?t.say("I could eat. Help me catch something?",i,w1):o==="sneak"?t.say("I have your key. Come and get it!",i,
w1):t.say("Rock, paper, scissors?",i,w1),e.sounds.effect(t.pack.sounds?.make?.call?"call":"hm",{by:t,x:t.x,loud:.5})}};var Rn=52,Cn=38,b1=2,D4="#2a2433",w6="#dfe4f4",p6=[[12,13,11],[24,11,11],[38,12,11],[42,23,10],[30,27,11],[14,25,11]],Di={w:12,h:14,puffs:[[7,4,3.4],[3.5,11,2.6]]};function P4(a,t,e,o=1){
let i=(r,n,c)=>e.some(([h,l,f])=>(r-h)**2+(n-l)**2<(f+c)**2),s=[];for(let r=0;r<t*o;r++)for(let n=0;n<a*o;n++){let c=Math.floor(n/o),h=Math.floor(r/o);s.push(i(c,h,-1)?i(c+1,h+2,-1)?
"#ffffff":w6:i(c,h,.3)?D4:null)}return s}function g1({w:a,h:t,px:e}){let[o,i,s,r]=[a,-1,t,-1];e.forEach((h,l)=>{if(!h)return;let f=l%a,k=Math.floor(l/a);o=Math.min(o,f),i=Math.max(
i,f),s=Math.min(s,k),r=Math.max(r,k)});let[n,c]=[Math.max(0,i-o+1),Math.max(0,r-s+1)];return{w:n,h:c,px:Array.from({length:n*c},(h,l)=>e[(s+Math.floor(l/n))*a+o+l%n]||null)}}function G4({
w:a,h:t,px:e},o,i){let s=Math.max(1,Math.floor(Math.min(o/a,i/t)));return s===1?{w:a,h:t,px:e}:{w:a*s,h:t*s,px:Array.from({length:a*t*s*s},(r,n)=>e[Math.floor(n/(a*s*s))*a+Math.floor(
n%(a*s)/s)])}}function y6(a,t){let e=Rn*b1,o=Cn*b1,i=P4(Rn,Cn,p6,b1),s=i.map(h=>h&&h!==D4),r=(h,l,f)=>h.px.forEach((k,d)=>{let u=l+d%h.w,w=f+Math.floor(d/h.w);k&&u>=0&&u<e&&w<o&&s[w*
e+u]&&(i[w*e+u]=k)}),n=t?G4(g1(a),32,32):G4(g1(a),72,50),c=e/2+1;if(t){let h=g1(t);r(h,Math.round(33-h.w/2),Math.max(9,o-10-h.h)),c=75}return r(n,Math.round(c-n.w/2),Math.round(o/2-
n.h/2)),{w:e,h:o,px:i}}function Y4(a,t,e,o){let i=ee("button","pxm-wish",a),s=(n,c,h)=>{let l=ee("canvas","",i);return Me(l,n.w,n.h,n.px),l.style.width=`${c*t}px`,l.style.height=`${h*
t}px`,l};i.style.width=`${Rn*t}px`,i.style.height=`${(Cn+Di.h)*t}px`,s(y6(e,o),Rn,Cn);let r=s({w:Di.w,h:Di.h,px:P4(Di.w,Di.h,Di.puffs)},Di.w,Di.h);return i.cloud=!0,i.lead=n=>{r.style.
visibility=n===null?"hidden":"",n!==null&&(r.style.transform=`translate(${Math.round(Math.max(8*t,Math.min((Rn-18)*t,n-2*t)))}px,${Math.round(Cn*t)}px)`)},i}var H4=6e4,$4=4e3,F4=(a,t,e)=>({w:a,h:t.length,px:[...t.join("")].map(o=>e[o]||null)}),z4={k:"#2a2433",w:"#ffffff",y:"#ffd34d"},m6=F4(12,["..kk........",".kwwk.......",".kwwk......\
.",".kwwkkk.....",".kwwkwwkkk..","kkwwkwwkwwk.","kwkwwwwwwwk.","kwwwwwwwwwk.",".kwwwwwwwk..","..kwwwwwk...","..kkkkkkk..."],z4),b6=F4(10,["...kkkk...",".kkyyk....",".kyyk.....","ky\
yk......","kyyk......","kyyk.....k","kyyykk.kkk",".kyyyyyyk.",".kkyyyykk.","...kkkk..."],z4),g6=[{id:"photo",words:"wishPhoto",all:"wishPhotoAll",two:!0,pic:"photo"},{id:"party",words:"\
wishDance",pic:"party-5"},{id:"band",words:"wishBand",pic:"band"},{id:"hide",words:"wishHide",pic:"hidden"},{id:"goal",words:"wishGoal",pic:"goals"},{id:"sit",words:"wishSit",two:!0},
{id:"race",words:"wishRace",pic:"won"},{id:"story",words:"wishStory",two:!0,told:!0,pic:"story"}],L4=a=>{let{pack:t}=a,e=t.states.idle[0];return{w:t.W,h:t.H,px:t.draw(e,0,{...a.player.
dress,shadow:!1})}},M6=(a,t)=>{let{pack:e}=a,[o,i]=[e.wear[0].id,t].map(s=>e.draw(e.states.idle[0],0,{...e.dress(s,a.colour),shadow:!1}));return{w:e.W,h:e.H,px:Array.from(i,(s,r)=>s!==
o[r]?s:null)}},x6=(a,t)=>{let{pack:e}=a;return{w:e.W,h:e.H,px:e.draw(e.states.idle[0],0,{...e.dress(a.wears,t),shadow:!1})}},ol=class{constructor(t){this.world=t,this.on=null,this.
hushed=0,this.last=Y()}get may(){let{settings:t,still:e,empty:o}=this.world;return t.wishes&&t.bubbles&&!t.unlocked&&!t.through&&!e&&!o}words(t,e){let o=this.world.t(t,e);return o&&
o!==t?o:""}of(t){let e=this.world,{together:o,settings:i}=e,{pack:s}=t,r=[],n=(f,k,d,u,w,p={})=>k&&d&&r.push({id:f,pet:t,words:k,pic:d,needs:u,go:w,...p});for(let f of g6){let k=f.
told?e.pets.find(w=>w!==t&&o.ready(f.id,w,!0)&&o.partners(f.id,w,!0).includes(t)):t;if(!k||!o.ready(f.id,k,!0))continue;let d=f.all&&o.others(t,!0).length>1,u=f.told?k:f.two&&!d?this.
friend(t,o.partners(f.id,t,!0)):null;f.two&&!d&&!u||n(f.id,this.words(d?f.all:f.words,{name:u?.name}),f.pic?Pf("shared",f.pic):L4(u),`scene:${f.id}`,()=>o.play(f.id,k,!0,u),{who:u,
face:f.pic?u:null,ok:()=>o.ready(f.id,k,!0)&&(!u||e.pets.includes(u))})}let c=st(s.foods.filter(f=>t.own.snacks[f.id]>0));c&&n(`feed:${c.id}`,this.words("wishSnack",{what:c.name}),
s.thing(c.id),`feed:${c.id}`,()=>t.feed(c.id),{ok:()=>t.own.snacks[c.id]>0});let h=Do(s,t.own,i),l=st(s.wear.slice(1).filter(f=>bo("wear",f,t.own,i)&&!Cs(s,h,f.id)));return l&&n(`w\
ear:${l.id}`,this.words("wishWear",{what:l.name}),M6(t,l.id),`wear:${l.id}`,()=>{t.own.wear=Xo(s,Do(s,t.own,i),l.id),t.dressUp(),e.count(t,`wear:${l.id}`)},{ok:()=>!Cs(s,Do(s,t.own,
e.settings),l.id)}),n("tap",this.words("wishStroke"),m6,"tap",()=>{t.taps=3,t.tap()}),i.quiet==="off"&&n("quiet",this.words("wishQuiet"),b6,"quiet",()=>this.quiet(t)),this.own(t,n),
r}own(t,e){let{together:o,settings:i}=this.world,{pack:s}=t,r=s.wish,n={own:!0},c=r&&Pf(t.id,r.pic);if(r){if(r.act){let h=s.acts?.find(l=>l.id===r.act);h&&e(`${t.id}:${r.act}`,h.name,
c,`act:${r.act}`,()=>t.special(r.act),n)}else if(r.scene)o.ready(r.scene,t,!0)&&e(`${t.id}:${r.scene}`,this.words(r.words),c,`scene:${r.scene}`,()=>o.play(r.scene,t,!0),{...n,ok:()=>o.
ready(r.scene,t,!0)});else if(r.colour){let h=as(s,t.own,i),l=st(s.colours.filter(f=>f.id!==h&&bo("colours",f,t.own,i)));l&&e(`${t.id}:colour`,this.words("wishColour",{what:l.name}),
x6(t,l.id),`colour:${l.id}`,()=>{t.own.colour=l.id,t.dressUp(),this.world.count(t,`colour:${l.id}`)},n)}}}friend(t,e){let o=this.world.together,i=e.filter(r=>o.tie(t.id,r.id)==="fr\
iends"),s=e.filter(r=>o.tie(t.id,r.id)!=="rivals");return st(i.length&&Math.random()<.6?i:s)}start(t,e){let o=this.world,i=t||st(o.pets.filter(h=>!h.friend&&this.clear(h)));if(!i||
this.on)return!1;let s=this.of(i),r=o.odds.fresh("wish:",s,h=>h.id),n=e?s.filter(h=>h.id===e||h.id.startsWith(`${e}:`)):r.length?r:s,c=st(n.flatMap(h=>h.own?[h,h,h]:h.who?[h,h]:[h]));
return c?(o.odds.took("wish",`wish:${c.id}`,!0),this.on=Object.assign(c,{left:u0.stays*6e4,el:null,asked:0}),i.go(()=>i.act("thinking")),!0):!1}clear(t){let e=this.world;return e.free(
t)&&!t.asleep&&!t.roof&&!t.scene&&!t.part&&!t.busy&&!t.sink&&!t.side&&!e.together.hush?.open}think(t){let e=this.world,o=t-this.last;if(this.last=t,!this.may)return this.drop();if(this.
on)return this.keep(t,o);let i=Da(new Date),s=e.save;s.wish?.day!==i&&(s.wish={day:i,had:!1},e.odds.dawn(),e.store()),!(s.wish.had||e.odds.t<(e.odds.pace.due.wish??0)||e.odds.t<e.odds.
quiet)&&(e.calm()||e.games?.on||e.state.waiting||t-e.touched>H4||e.pets.some(r=>["group","secret","held"].includes(r.busy))||this.start()&&(s.wish.had=!0,e.store()))}keep(t,e){let o=this.
world,i=this.on,s=i.pet;if(!o.pets.includes(s))return this.drop();if(i.needs==="quiet"&&o.settings.quiet!=="off")return this.saw(s,"quiet");if(i.asked){if(t-i.asked<$4||s.busy)return;
i.asked=0}let r=o.mode()==="off"&&!o.games?.on&&!o.state.waiting&&this.clear(s);if(i.who&&!o.pets.includes(i.who))return this.drop();if(i.off=r&&i.ok&&!i.ok()?i.off||t:0,i.off&&t-i.
off>$4/2)return this.hide();if(!r)return this.hide();i.off&&!i.el||s.bubble&&s.bubble!==i.el||((s.bubble!==i.el||!i.el)&&this.show(),t-o.touched<H4&&o.tag.on!==i&&(i.left-=e),i.left<=
0&&this.drop())}show(){let t=this.world,e=this.on,o=e.pet;if(t.clouds){let i=Y4(t.layer,t.unit,e.pic,e.face&&L4(e.face));i.setAttribute("aria-label",t.line(e.words)),i.onclick=()=>this.
grant(),o.hush(),o.bubble=i,o.placeBubble()}else o.say(e.words,()=>this.grant(),0);e.el=o.bubble,e.heard||t.sounds.effect("pop",{by:o,loud:.35,pitch:1.5}),e.heard=!0}hide(){let t=this.
on;t?.el&&(this.world.tag.on===t&&this.world.tag.hide(),t.pet.bubble===t.el&&t.pet.hush(),t.el=null)}drop(){this.on&&(this.hide(),this.on=null)}grant(){let t=this.on;!t||t.asked||(this.
hide(),this.world.tag.press(),t.asked=Y(),t.go(),this.on===t&&(t.pet.asked=!0))}saw(t,e){let o=this.on;!o||o.pet!==t||o.needs!==e||(this.drop(),this.world.count(t,"wish"),this.world.
coin(t,this.words("wishThanks")))}quiet(t){this.hushed=Y()+u0.quiet*6e4,this.saw(t,"quiet"),t.sleep()}};var v6=28,U4=6,O6=(a,t)=>a.parts.length!==t.parts.length||t.parts.some((e,o)=>{let i=a.parts[o];return e.key!==i.key||Math.abs(e.x0-i.x0)>=.1||Math.abs(e.x1-i.x1)>=.1}),W6="textare\
a, [contenteditable]:not([contenteditable=false]), input:not([type=range], [type=checkbox], [type=radio], [type=color], [type=file])",_6="button, input, select, textarea, [role=but\
ton], [role=radio], [role=checkbox], [role=option], [role=menuitem], [role=tab], [contenteditable=true]",il=class{constructor({layer:t,packs:e,cast:o=[],places:i,settings:s,save:r,
t:n,line:c=F=>F,onSave:h=()=>{},onLevel:l=()=>{},onPanel:f=()=>{},onMenu:k=()=>!1,onOpen:d=()=>{},homeSide:u=()=>"right",still:w,quakes:p=()=>t,lands:m=()=>{},screens:y,heard:b,avoid:g=()=>[],
taken:M=null,mail:x=null,parcels:v=null,naps:W=null,glides:A=!0,points:O=!0,invites:R,clouds:j=!0}){Object.assign(this,{layer:t,packs:e,cast:o,places:i,settings:s,save:r,t:n,line:c,
onSave:h,onLevel:l,onPanel:f,onMenu:k,onOpen:d,homeSide:u,quakes:p,lands:m,screens:y,heard:b,avoid:g,taken:M,naps:W,points:O,glides:A,clouds:j,stirred:Y(),pets:[],parting:new Set,friends:new Map,
littles:new Set,toy:null,gone:!1,touched:Y(),typed:-1e9,last:Y(),born:Y(),thought:0,looks:Math.floor(Math.random()*60),state:{state:"idle",helpers:[],waiting:null},ids:new WeakMap,
seen:new WeakMap,count_:0,steps:0,ends:new Map,told:new Set,tops:{}});let F=typeof mt=="function"?mt("(prefers-reduced-motion: reduce)"):null;this.holds=w||(()=>!!F?.matches),this.
watched=Object.fromEntries(e.map(D=>[D.id,Tl(D)])),this.odds=new k0(this),this.things=new H0(this),this.tag=new Qc(this),this.spots=new Vc(this),this.post=new Mc(this,x),this.snailpost=
new Nc(this,v),this.crew=new C0(this),this.together=new pc(this),this.manners=new Xc(this),this.sounds=new sr(this),this.company=new Jc(this),this.games=new al(this,R),this.wishes=
new ol(this),this.offs=[];let N=(D,X,q)=>{dt(D,X,q),this.offs.push(()=>ut(D,X,q))},C=()=>{this.touched=Y()};t.onmousedown=D=>D.preventDefault(),N("pointermove",D=>{C();let X=t.getBoundingClientRect();
this.look={x:D.clientX-X.left,y:D.clientY-X.top},this.pointer={x:D.clientX,y:D.clientY,down:D.buttons>0,touch:D.pointerType==="touch"},this.yield(),this.tag.point(D.target);let{x:q,
y:ot}=this.look;(this.tag.on||this.pets.some(I=>Math.hypot(I.x-q,I.y-ot)<Wf*Math.max(1,this.unit)+I.high))&&this.wake()},{passive:!0}),N("pointerdown",D=>{C(),this.tag.press(),this.
games.press(D);let X=t.getBoundingClientRect();for(let q of this.pets){let ot=q.bubble&&!q.asking&&q.said;ot&&D.clientX-X.left>ot.x&&D.clientX-X.left<ot.x+ot.w&&D.clientY-X.top>ot.
y&&D.clientY-X.top<ot.y+ot.h&&(q.bubble.contains(D.target)||q.hush())}},{passive:!0});let _=D=>{this.pointer&&(this.pointer.down=!1),this.yield(),D.pointerType==="touch"&&(this.pointer=
null)};N("pointerup",_,{passive:!0}),N("pointercancel",_,{passive:!0}),N("visibilitychange",()=>this.sounds.obey()),N("blur",()=>{this.pointer=null,this.yield()}),N("pointerout",D=>{
!D.relatedTarget&&D.pointerType!=="touch"&&(this.pointer=null)},{passive:!0}),N("keydown",C,!0);for(let D of["pointerup","click","keydown"])N(D,X=>this.sounds.touch(X),{passive:!0,
capture:!0});N("input",D=>{C(),this.typed=Y();let X=D.target?.closest?.(W6);if(!X||this.layer.contains(X))return;let q=X.getBoundingClientRect(),ot=t.getBoundingClientRect();this.company.
note({x0:q.left-ot.left,x1:q.right-ot.left,y0:q.top-ot.top,y1:q.bottom-ot.top})},!0);let B=W?null:B2(this);B&&this.offs.push(B.stop);let H=D=>{if(this.raf=vt(H),this.step(this.dozed?
Math.max(D,Y()):D),this.dozed=!1,this.empty&&!this.parting.size)return this.rest();let X=this.naps?this.naps():B?0:!1,q=X===!1?0:S2(this,this.last);if(!q)return;B?.see([t,...this.surfaces().
flatMap(I=>I.el||[])]),Mt(this.raf),this.raf=0,this.dozed=!0;let ot=this.last+q-X;this.dozes=Q(()=>this.dozes=Q(this.wake,ot-Y()),ot-Y()-25)};this.wake=()=>{rt(this.dozes),this.gone||
(this.raf||=vt(H))},this.apply(s),this.wake()}get empty(){return this.settings.on===!1}rest(){rt(this.dozes),Mt(this.raf),this.raf=0,this.sounds.close(),this.layer.classList.add("p\
xm-hidden")}get pace(){let t=[...this.pets,...this.parting].filter(e=>e.air||e.player.id!==e.pack.moves.walk.id);return Math.max(0,...t.map(e=>e.going||0))*yi()}get still(){return this.
holds()}apply(t){this.settings=t;let e=this.empty?[]:t.pets;this.empty||this.wake(),this.unit=s0(t.size),this.layer.classList.toggle("pxm-through",t.through),this.layer.classList.toggle(
"pxm-hidden",this.mode()==="hidden"),this.measured=0;for(let o of[...this.pets])if(o.friend?this.empty||this.friends.get(o.id)!==o.friend:!e.includes(o.id)){for(let i of this.things.
all)i.by===o&&this.together.put(i);this.parting.add(o),o.leave(),this.pets.splice(this.pets.indexOf(o),1);for(let i of[...this.things.set,...this.things.meals])i.pet===o&&this.things.
lift(i,!0)}for(let o of e.map(i=>this.packs.find(s=>s.id===i)))if(o&&!this.pets.some(i=>i.id===o.id)){for(let s of[...this.parting])s.id===o.id&&s.remove();let i=new nn(this,o);this.
pets.push(i),i.x=i.free(i.homeX()),this.last-this.born>5e3&&Q(()=>this.greet(i),2600)}if(!this.empty){for(let o of this.friends.values())if(!this.pets.some(i=>i.friend===o)){let i=new nn(
this,o.pack,o);this.pets.push(i),i.x=i.free(i.homeX()),Q(()=>this.greet(i),2600)}}for(let o of this.pets)o.dressUp(),!t.bubbles&&!o.asking&&o.hush();this.share(),this.things.trim(this.
empty?0:t.things),this.sounds.on||this.sounds.close(),this.sync()}get family(){return this.pets.filter(t=>!t.friend)}welcome(t,e,{of:o="",...i}={}){let s=this.packs.find(n=>n.id===
e);if(!s||this.empty||this.packs.some(n=>n.id===t))return null;let r=this.friends.get(t);if(r?.pack===s){Object.assign(r,{of:o,own:nh(s,i)});for(let n of this.pets)n.friend===r&&n.
dressUp()}else r||(this.friends.set(t,{id:t,pack:s,of:o,own:nh(s,i)}),this.apply(this.settings));return this.pets.find(n=>n.id===t)||null}farewell(t){for(let e of[...this.friends.keys()])
(!t||e===t)&&this.friends.delete(e);this.apply(this.settings)}know(){this.watched=Object.fromEntries(this.packs.map(t=>[t.id,Tl(t)])),this.together.know()}greet(t){if(!(this.gone||
t.dead))for(let e of this.pets){if(e===t||e.busy||e.status!=="idle"||e.roof||e.key!==t.key)continue;let o=e.reaction("arrives",t);o&&e.go(()=>e.respond(o,t))}}mode(){return A0(this.
settings)}types(t){if(typeof t=="string"){let e=this.surfaces().find(o=>o.place===t);t=e&&{x0:e.x0,x1:e.x1,y0:e.y,y1:e.y+40}}this.touched=this.typed=Y(),this.company.note(t)}calm(t){
return this.mode()!=="off"||!t&&(Y()<this.wishes.hushed||this.settings.quietTyping&&Y()-this.typed<2500)}surfaces(){if(this.measured===this.last)return this.all;this.measured=this.
last,this.off=(this.avoid?.()||[]).filter(i=>i.isConnected&&this.shown(i)).map(i=>({e:i,r:i.getBoundingClientRect()}));let t=this.layer.getBoundingClientRect(),e=[],o=(i,s,r,n,c,{hang:h,
high:l,of:f,apart:k,shut:d}={},u=null)=>{let w=u&&f?.(u),p=w?{key:s,x0:w.x0-t.left,x1:w.x1-t.left,y:c}:{key:s,x0:r,x1:n,y:c};e.push({place:i,key:s,x0:r,x1:n,y:c,hang:!!h,high:!!l,cut:!!w,
apart:!!k,shut:u&&d?.(u)||[!1,!1],el:u,pad:u?.pad,parts:[p]})};for(let i of this.places)for(let s of i.elements?.()||[]){let r=s.isConnected&&this.shown(s)?s.getBoundingClientRect():
null;if(!r||!s.drawn&&this.off.some(h=>h.e!==s&&h.e.contains(s))||r.width<60||r.right<t.left+60||r.left>t.right-60)continue;let n=(i.at?.(s)??(i.hang?r.bottom:r.top))-t.top;if(n<0||
n>t.height+1||!i.hang&&n<40)continue;let c=this.ids.get(s);c||this.ids.set(s,c=++this.count_),o(i.id,`${i.id}#${c}`,Math.max(0,r.left-t.left),Math.min(t.width,r.right-t.left),n,i,s)}
return this.join(e),e.some(i=>i.place==="floor")||o("floor","floor",0,t.width,t.height),e.some(i=>i.place==="ceiling")||o("ceiling","ceiling",0,t.width,0,{hang:!0}),this.all=e}join(t){
let e=[...t].filter(o=>!o.hang&&!o.high&&!o.apart).sort((o,i)=>o.x0-i.x0);for(let o of e){let i=e.find(s=>s!==o&&!s.gone&&s.place===o.place&&Math.abs(s.parts[0].y-o.y)<U4&&s.x0<=o.
x0&&o.x0-s.x1<=v6&&o.x0-s.x1>-U4);i&&(i.x1=Math.max(i.x1,o.x1),i.y=Math.max(i.y,o.y),i.parts.push(...o.parts),o.gone=!0,t.splice(t.indexOf(o),1))}}slide(){for(let t of this.surfaces()){
let e=this.ends.get(t.key);if(this.ends.set(t.key,t),!e||!O6(e,t))continue;let o=(i,s)=>Mk(i,e,t,s);for(let i of this.pets)i.slide(t.key,o);this.spots.slide(t.key,o),this.snailpost.
slide(t.key,o);for(let i of this.littles)i.surface===t.key&&(i.x=o(i.x,0),i.way&&(i.way=i.way.map(s=>o(s,0))));for(let i of this.things.all)!this.things.coins.has(i)&&i.surface===t.
key&&!i.by&&(i.x=o(i.x,i.w*this.unit/2));this.toy&&this.toy.surface===t.key&&!this.toy.held&&(this.toy.x=o(this.toy.x,0))}}shown(t){if(t.drawn)return!0;let e=this.seen.get(t);if(e&&
this.last-e.at<250)return e.ok;let o=t.getBoundingClientRect(),i=[.1,.35,.65,.9].map(r=>{let n=nt.elementsFromPoint?.(o.left+o.width*r,o.top+Math.min(4,o.height/2))||[],c=n.find(h=>!this.
layer.contains(h));return!c||t.contains(c)||c.contains(t)||!this.solid(c,t)}),s=t.checkVisibility?.({opacityProperty:!0,visibilityProperty:!0})!==!1&&(o.height<2||i.some(Boolean));
return this.seen.set(t,{at:this.last,ok:s}),s}solid(t,e){for(let o=t;o&&!o.contains(e);o=o.parentElement){if(o.matches("dialog, [role=dialog], [role=menu], [role=listbox], [aria-mo\
dal=true]"))return!1;let i=_t(o).backgroundColor;if(!/^(transparent|rgba|.*\/)/.test(i))return!0}return!1}surface(t,e){let o=this.surfaces(),i=o.find(r=>r.key===t);if(i||t!=="floor")
return i;let s=r=>e===void 0?0:Math.max(r.x0-e,e-r.x1,0);return o.filter(r=>r.place==="floor").reduce((r,n)=>!r||s(n)<s(r)?n:r,void 0)}bottom(t){let e=(this.screens?.()||[]).filter(
o=>t>=o.x0&&t<=o.x1);return e.length?Math.max(...e.map(o=>o.work?.y1??o.y1)):this.layer.clientHeight}behind(t,e){return this.screens?.()?.length?Math.max(0,e-this.bottom(t)):0}view(t,e,o=0){
let i=this.screen(t,e),s=(this.screens?.()||[]).filter(r=>r.y0<e-o&&r.y1>=e+o);for(let r=0;r<s.length;r++)for(let n of s)Math.abs(n.x0-i.x1)<2&&(i.x1=n.x1),Math.abs(n.x1-i.x0)<2&&(i.
x0=n.x0);return i}screen(t,e){let o=this.screens?.();if(!o?.length)return{x0:0,y0:0,x1:this.layer.clientWidth,y1:this.layer.clientHeight};let i=h=>Math.hypot(Math.max(h.x0-t,t-h.x1,
0),Math.max(h.y0-e,e-h.y1,0)),{x0:s,y0:r,x1:n,y1:c}=o.reduce((h,l)=>i(l)<i(h)?l:h);return{x0:s,y0:r,x1:n,y1:c}}ledge(t,e){let o=this.screens?.(),i=e>0?t.x1:t.x0;return o?.length?o.
some(s=>i+e*14>s.x0&&i+e*14<s.x1&&t.y-20>s.y0&&t.y-20<s.y1):t.place!=="floor"&&(e>0?i<this.layer.clientWidth-12:i>12)}nearer(t,e){let o=e-t.x0<t.x1-e?-1:1,[i,s]=t.shut||[];return t.
place==="floor"&&!this.exits(t,o)&&this.exits(t,-o)||(o<0?i&&!s:s&&!i)?-o:o}exits(t,e){return!t.shut?.[e<0?0:1]&&!this.ledge(t,e)}reach(t){return this.standing(t).filter(e=>e.hang||
(!e.high||t.flies)&&e.y-this.view((e.x0+e.x1)/2,e.y).y0>(t.flies?t.crest:t.tall*t.cell*.9))}roomy(t,e){let o=this.pets.filter(s=>s!==t&&!s.gone&&(s.heading||s.on)===e.key),i=this.spots.
taken(e.key);return o.reduce((s,r)=>s+r.half*1.7,t.half*1.7+i)<=e.x1-e.x0}standing(t){let e=this.surfaces().filter(o=>this.settings.places.includes(o.place)&&(!o.hang||t.pack.hang));
return e.some(o=>!o.hang)?e:[...e,this.surface("floor")]}kept(t,e,o,i){if(this.surfaces(),!this.off.length)return null;let{left:s,top:r}=this.layer.getBoundingClientRect();return this.
off.find(({r:n})=>n.left<o+s&&n.right>t+s&&n.top<i+r&&n.bottom>e+r)?.e||null}control(t,e,o=!1){let i=this.kept(t,e,t,e);if(i)return i;let s=this.layer.getBoundingClientRect(),r=nt.
elementsFromPoint?.(t+s.left,e+s.top).find(c=>!this.layer.contains(c)),n=r?.closest("a[href]");return!r||n?o&&n?n:null:r.closest(_6)||(_t(r).cursor==="pointer"?r:null)}yield(){let t=this.
pointer,e=t&&this.layer.getBoundingClientRect(),o=t&&t.x-e.left,i=t&&t.y-e.top,s=Y();this.spots.yield(t,o,i);for(let r of this.pets){let n=t&&(r.roof?i-r.y:r.y-i),c=t&&o-r.x,h=t&&Math.
abs(c)<r.half+6&&n>-2&&n<r.high+6,l=!!h&&!r.held&&!t.down&&!!this.control(o,i,!0);t&&!t.down&&!r.silent&&!r.air&&Math.abs(c)<r.half+36&&n>-8&&n<r.high+34&&(r.nearTo=s+(t.touch?3e3:
400));let f=!r.held&&!r.silent&&!this.settings.through&&s<(r.nearTo||0);l!==!!r.yields&&r.root.classList.toggle("pxm-yield",r.yields=l),f&&!r.close&&(r.dotted=0),f!==!!r.close&&r.root.
classList.toggle("pxm-near",r.close=f)}}covers(t,e,o,i=!0){let s=t.pack.body.h*t.cell,r=t.half+4*this.unit;if(this.kept(e-r,o.hang?o.y+2:o.y-s,e+r,o.hang?o.y+s:o.y-2))return!0;for(let h of[
.12,.5,.92,1+(t.pack.body.over??8)/t.pack.body.h])for(let l of[-1,0,1])if(this.control(e+l*r,o.hang?o.y+s*h:o.y-s*h))return!0;let n=t.asking&&t.bubble;if(!n||!i)return!1;let c=t.bubbleAt(
e,o);return[.1,.5,.9].some(h=>[.15,.85].some(l=>this.control(c.x+h*n.offsetWidth,c.y+l*n.offsetHeight)))}clear(t,e,o=t.x){let[i,s]=t.range(e),r=[];for(let f=i;f<=s;f+=24)r.push(f);
r.sort((f,k)=>Math.abs(f-o)-Math.abs(k-o));let{left:n,top:c}=this.layer.getBoundingClientRect(),h=f=>this.taken?.(f-t.half+n,(e.hang?e.y+2:e.y-t.high)+c,f+t.half+n,(e.hang?e.y+t.high:
e.y-2)+c),l=f=>{let k=this.taken?3:1/0;return r.find(d=>!this.crowded(t,d,e)&&!h(d)&&k-- >0&&!this.covers(t,d,e,f))};return l(!0)??l(!1)}crowded(t,e,o){return this.spots.crowds(t,e,
o)?!0:this.pets.some(i=>i!==t&&!i.gone&&(!i.air||i.busy==="hello")&&i.key===o.key&&Math.abs(i.bound-e)<(i.half+t.half)*.8)}above(t){return this.surfaces().filter(e=>e.hang&&t>e.x0+
30&&t<e.x1-30).sort((e,o)=>o.y-e.y)[0]}onState(t){this.state=t,this.share(),this.sync()}share(){let{state:t,crew:e=1/0}=this.state;this.pets.forEach((o,i)=>o.react(i<e?t:"idle"))}onMoment(t,e){
let o=this.pets[0];if(this.steps=t==="tool"||t==="slip"?this.steps+1:0,!o)return;t==="tool"&&this.steps<=xk&&this.earn(o,"tool"),t==="slip"&&o.wince(),e?.name&&this.settings.bubbles&&
(t==="done"||t==="failed")&&this.news(o,this.t(t==="done"?"doneIn":"failedIn",{name:e.name}),"","",()=>this.onOpen(e.id));let i=e?[o]:this.pets;if(t==="failed")for(let s of i)s.moment(
"failed");if(t==="done"){let s=this.settings.snacks?this.snack(o):"";for(let r of this.pets)i.includes(r)&&r.moment("done",r===o&&!e?.name?s:""),this.count(r,"done"),this.earn(r,"d\
one")}}sync(){this.crew.sync(this.empty||this.mode()==="hidden"?[]:this.state.helpers.slice(0,this.settings.helpers)),this.ask()}ask(){let t=this.pets[0],{waiting:e,here:o,name:i}=this.
state;e!==this.answered&&(this.answered=null);let s=!!e&&!this.answered;for(let r of this.pets)r.asking&&!r.bubble?.own&&(r!==t||!s||r.asking!==e)&&r.hush();s&&t&&!t.asking&&!t.silent&&
!t.air&&!t.scene&&t.say(i&&!o?this.t("needsYouIn",{name:i}):this.t("needsYou"),()=>this.answer(),o?5e3:0,e)}answer(){let t=this.state.waiting;this.answered=t,this.ask(),t&&this.onOpen(
t)}nextLook(){return this.looks++}store(){this.onSave(this.save)}treat(t){return st(t.pack.foods.filter(e=>bo("foods",e,t.own,this.settings)))}snack(t,e=this.treat(t)){return t.friend?
"":(t.own.snacks[e.id]=Math.min(Ns,t.own.snacks[e.id]+1),this.store(),this.t("snack",{name:e.name}))}coin(t,e){if(t.friend)return;this.save.purse.found++,this.store(),this.count(t,
"coin");let o=(i=0)=>{this.gone||t.dead||(this.still||this.mode()!=="off"||i>40?this.news(t,e,"looks",Br):Y()<this.wishes.hushed?Q(()=>o(i),1500):t.held||t.air||t.silent||t.status!==
"idle"||t.busy&&t.busy!=="sleep"?Q(()=>o(i+1),1500):t.coin(e))};o()}lucky(t=1/15){let{purse:e}=this.save;return this.snailpost.on||this.settings.unlocked||e.lucky>=_k||Math.random()>
t?!1:(e.lucky++,!0)}count(t,e){t.friend||(t.own.n[e]=(t.own.n[e]||0)+1,this.check(t),this.wishes?.saw(t,e))}most(t,e,o){!t.friend&&o>(t.own.n[e]||0)&&(t.own.n[e]=o,this.check(t))}found(t,e){
t.friend||t.own.secrets.includes(e.id)||(t.own.secrets.push(e.id),this.earn(t,"secret"),this.news(t,this.t("found",{name:t.called(e.name)})),this.check(t))}eggs(){let t=0,e=0;for(let o of this.
pets.filter(i=>!i.friend))for(let i of o.secrets())o.own.secrets.includes(i.id)?t++:e++;return{known:t,fresh:e,found:Object.values(this.save.pets).reduce((o,i)=>o+(i.secrets?.length||
0),0)}}free(t,e=!1){return(e?t.status!=="waiting"&&!t.asking:t.status==="idle")&&!t.held&&!t.air&&!t.silent&&!t.gone&&!["secret","group"].includes(t.busy)}scene(t,{lead:e,name:o,busy:i}={}){
let s=e?this.free(e,i)&&e:st(this.pets.filter(r=>this.free(r)));return!s||this.mode()!=="off"?!1:(s.go(async()=>{await s.down();let r=s.scene=new Le(s);await r._(t(r)),o&&(this.earn(
s,"secret"),this.news(s,this.t("found",{name:o})))},"secret"),!0)}check(t){if(t.friend)return;let e=G2(t.pack,t.own);for(let o of e)o.earns&&this.earn(t,"badge"),this.news(t,this.t(
"badge",{name:t.called(o.name)}),"finds",fw(t.id,o.id,o.metal));this.store()}news(t,e,o="finds",i="",s=null){if(t.friend||((t.queue??=[]).push([e,o,i,s]),t.telling))return;t.telling=
!0;let r=()=>{let n=t.queue.shift();if(!n||this.gone||t.dead){t.telling=!1;return}if(t.scene||t.air||t.silent){t.queue.unshift(n),Q(r,400);return}t.asking||t.say(n[0],n[3]===!1?null:
n[3]||(()=>this.onPanel(t.id,n[1])),5e3,null,n[2]),Q(r,5300)};Q(r,700)}earn(t,e){if(t.friend)return;let o=t.own,i=Ga(o.xp);o.xp+=vk[e]||0;let s=Ga(o.xp);if(this.store(),s===i)return;
this.onLevel(t);let r=this.settings.unlocked?0:E0(s)-E0(i),n=(c=0)=>{this.gone||t.dead||c>40||(t.held||t.air||t.busy==="secret"||t.busy==="moment"?Q(()=>n(c+1),1500):t.growUp(s,r))};
Q(n,1500)}ball(t=this.pets[0]){this.touched=Y(),this.toy?(this.toy.remove(),this.toy=null):t&&(t.roof&&t.go(()=>t.down()),this.toy=new $0(this,t))}quake(t,e=1,o=!1,i=t.key){if(this.
still)return;if(this.lands({on:i,force:e}),this.settings.shake){let l=1.5+10.5*e;this.quakes({on:i,force:e})?.animate([0,l,-l*.6,l*.35,-l*.2,0].map(f=>({transform:`translateY(${f}p\
x)`})),{duration:340})}let s=160+640*e,r=(l,f)=>e*Math.max(0,1-Math.max(0,Math.hypot(l-t.x,f-t.y)-t.half)/s),n=l=>this.surface(l)?.y??t.y;for(let l of this.things.set){let f=l.by?0:
r(l.x,n(l.surface));f<.02||(l.alt=Math.max(1,l.alt),l.v=-(Math.min(260,520*f)+260*f*Math.random()),f>.3&&(l.vx=Math.sign(l.x-t.x||1)*160*f))}for(let l of this.littles){let f=r(l.x,
n(l.surface));!l.lift&&!l.leaving&&f>.02&&l.hop(16+26*f)}if(this.toy&&!this.toy.held){let l=r(this.toy.x,n(this.toy.surface));this.toy.vy=-500*l,this.toy.vx+=Math.sign(this.toy.x-t.
x||1)*260*l}let c=l=>l.pack.heavy||0,h=0;for(let l of this.pets){if(l===t||l.held||l.air||l.silent||l.roof||l.sink||l.side||l.flat<1||c(l)>c(t)||t.cast&&l.cast===t.cast)continue;let f=r(
l.x,l.y)*(1-.6*c(l));if(f<.01)continue;if(f<.08||f<.25&&l.busy){l.wobble(f);continue}!h&&!o&&this.sounds.effect("thump",{x:t.x,loud:1,pitch:.6,asked:t.answers}),Q(()=>this.gone||this.
sounds.effect("squeak",{by:l,loud:.8}),120+130*h++);let k=l.asleep,d=f<.3?50*f:60+260*f;l.go(async()=>{await l.fall(Math.sign(l.x-t.x||1)*d,-Math.min(380,160+900*f)-420*f,!1),k&&await l.
act("waking",{rate:1.3}),await l.back()},"thrown")}}menu(t,e=!1){!this.onMenu(t.id,e)&&!t.friend&&this.onPanel(t.id)}meet(){let t=this.pets.filter(n=>!n.busy&&!n.roof&&n.status==="\
idle").slice(0,2).sort((n,c)=>n.x-c.x),[e,o]=t;if(!o||e.key!==o.key)return;let i=(e.x+o.x)/2,s=(e.half+o.half)*.6+8,r=0;t.forEach((n,c)=>n.go(async()=>{await n.walk(i+(c?s:-s)),r++;
for(let h=0;r<2&&h<80;h++)await n.wait(100);n.dir=c?-1:1;for(let h=0;h<2;h++)await n.act("meet");await n.walk(n.free(n.homeX()))}))}safely(t,e){try{t()}catch(o){let i=String(o?.message||
o);if(this.told.has(i)||(this.told.add(i),(globalThis.reportError||console.error)(o)),!e||e.parting||e.held||this.last-(e.tripped||-5e3)<5e3)return;e.tripped=this.last,Promise.resolve(
e.go(()=>e.back())).catch(()=>{})}}step(t){let e=Math.max(0,(t-this.last)/1e3),o=Math.min(.05,e);if(this.last=t,this.safely(()=>this.sounds.obey()),nt.hidden)return;this.pets.length&&
this.odds.step(Math.min(1,e))&&this.store();let i=this.settings.eyes&&t-this.touched<4e3?this.look:null;this.safely(()=>this.slide()),this.safely(()=>this.spots.ride());for(let c of[
...this.pets,...this.parting])this.safely(()=>c.step(t,o,i),c);this.safely(()=>Ik(this.pets)),this.safely(()=>this.spots.step(o)),this.safely(()=>this.crew.step(t)),this.safely(()=>this.
together.step(t));for(let c of[...this.littles])this.safely(()=>c.step(t));this.safely(()=>this.snailpost.step(t)),this.safely(()=>this.toy?.step(o,t)),this.safely(()=>this.things.
step(o)),this.safely(()=>this.tag.step(t)),this.safely(()=>this.water?.step(o));let s=this.unit*yi()%1,r=s>.01&&s<.99;if((r||this.between)&&A2(this.layer),this.between=r,t-this.thought<
300)return;this.thought=t,this.yield();for(let c of this.pets)this.safely(()=>c.think(t),c);this.safely(()=>this.manners.step()),this.safely(()=>this.company.step(t)),this.safely(()=>this.
games.think()),this.ask(),this.safely(()=>this.post.step(t)),this.safely(()=>this.snailpost.think(t)),this.safely(()=>this.wishes.think(t)),this.settings.tidy&&this.things.old(this.
settings.tidy*6e4);let n=this.mode()==="hidden";n!==this.layer.classList.contains("pxm-hidden")&&(this.layer.classList.toggle("pxm-hidden",n),this.sync())}dispose(){this.water?.end(),
this.sounds.close(),this.snailpost.clear();for(let t of[...this.things.meals])this.things.lift(t);this.gone=!0,rt(this.dozes),Mt(this.raf);for(let t of this.offs)t();for(let t of[...this.
pets,...this.parting])t.remove();this.layer.replaceChildren()}};var E6=45e3,M1=(a,t)=>JSON.stringify(a)===JSON.stringify(t);function Q_({packs:a,places:t,key:e="pixel-mascots",defaults:o={},t:i,line:s,homeSide:r,onOpen:n,onPanel:c,onMenu:h,points:l,
invites:f,still:k,quakes:d,lands:u,screens:w,heard:p,naps:m,glides:y,avoid:b,taken:g,elsewhere:M=null,clouds:x,snail:v=null,emojis:W=!1,starter:A=!1,cast:O=[]}){a=[...a];for(let T of a)
ok(T);t=[...t],o={...o,...o.places&&{places:[...o.places]}};let R=()=>a.filter(T=>!T.custom),j=()=>R().filter(T=>I.met.includes(T.id)).length,F=new Set,N={ids:a.map(T=>T.id),places:t.
map(T=>T.id),fresh:t.filter(T=>T.fresh).map(T=>T.id),defaults:o},C=T=>{try{return JSON.parse(jt.getItem(`${e}.${T}`))}catch{return null}},_=(T,U)=>{try{jt.setItem(`${e}.${T}`,JSON.
stringify(U))}catch{}},B=_i(C("save"),a);v&&(B.snail||=Tr(),Zl(B,j0(B)));let H=null,D=null,X=0,q=0,ot=!1,I={packs:a,places:t,open:null,tab:"care",offered:null,newest:!1,world:null,
writable:!0,settings:null,save:B,line:s,subscribe:T=>(F.add(T),()=>F.delete(T)),tell:()=>{for(let T of[...F])T()},get met(){return A&&!I.settings.unlocked?a.filter(T=>T.custom||I.save.
met.includes(T.id)).map(T=>T.id):N.ids},get room(){return j()<Math.min(R().length,Ok(I.save))},get roomPrice(){return j()>=R().length?null:I.room?0:Wk},get coins(){return j0(I.save)},
get snail(){if(!v||!I.settings.snail)return null;let T=M0(I.save.snail,Da(new Date));return{...T?{...T,done:!1}:{k:0,ready:!1,left:0,done:!0},had:I.save.snail.all,next:sk(a,I.save)}},
priceOf:T=>ts(T,!!v),owns(T,U,at){let pt=I.pack(T)[U].find(ft=>ft.id===at);return!!pt&&bo(U,pt,I.save.pets[T],I.settings)},buy(T,U,at){let pt=qi.includes(U)&&I.pack(T)?.[U].find(ft=>ft.
id===at);return!pt||pt.reward||!I.writable||I.owns(T,U,at)||I.priceOf(pt)>I.coins?!1:(I.edit(ft=>{ft.pets[T].bought[ja(U,at)]=I.priceOf(pt)}),I.push(),!0)},emojis(T){let U=I.save.pets[T];
return W&&U?p0(T).map(at=>({...at,open:y0(at,U,I.settings)})):[]},buyEmoji(T,U){let at=I.emojis(T).find(pt=>pt.id===U);return!at||at.open||!at.price||!I.writable||at.price>I.coins?
!1:(I.edit(pt=>{pt.pets[T].bought[ja("emojis",U)]=at.price}),I.push(),!0)},backs(T){let{unlocked:U}=I.settings,at=I.save.purse.trips;return vc(I.pack(T)).map(pt=>({...pt,open:pt.reward?
I.save.awards.includes(pt.reward):pt.kind!=="trip"||U||pt.id in at||!I.priceOf(pt)}))},scene(T){let U=I.backs(T);return U.find(at=>at.id===I.save.pets[T].back&&at.open)||U[0]},back(T,U){
return!I.writable||!I.backs(T).some(at=>at.id===U&&at.open)?!1:(I.edit(at=>{at.pets[T].back=U}),!0)},travel(T){let U=cn.find(at=>at.id===T);return!U||!I.writable||I.settings.unlocked||
T in I.save.purse.trips||I.priceOf(U)>I.coins?!1:(I.edit(at=>{at.purse.trips[T]=I.priceOf(U)}),I.push(),!0)},award(T){if(!ah(T)||I.save.awards.includes(T))return!1;let U=new Map;I.
edit(pt=>{pt.awards.push(T);for(let ft of a)U.set(ft.id,Gs(ft,pt.pets[ft.id],pt.awards))}),I.push();let at=I.world?.pets.find(pt=>U.get(pt.id)?.length);return at&&I.world.news(at,i(
"rewardNew",{what:U.get(at.id).map(pt=>pt.name).join(", ")}),"looks"),[...U.values()].some(pt=>pt.length)},get tipped(){return I.save.awards.includes("tip")},thank(){if(I.tipped)return!1;
I.award("tip");for(let T of a){let U=T.wear.find(at=>at.reward==="tip");U&&I.met.includes(T.id)&&I.wear(T.id,U.id)}for(let T of I.world?.pets||[])!T.gone&&!T.held&&T.go(async()=>{await T.
down(),await T.act("party")});return!0},get next(){return j()<R().length?{n:ih(I.save),of:oh(Math.max(1,j()))}:null},choose(T){let U=I.roomPrice;U===null||U>I.coins||I.met.includes(
T)||!I.pack(T)||(I.edit(at=>{U&&(at.purse.rooms[T]=U),at.met.push(T)}),I.set({pets:[...I.settings.pets,T]}),I.hello(T),Zt(),I.push())},set(T){let U=(at,pt)=>[...T[at]||I.settings[at],
...Qt[at].filter(ft=>!pt.includes(ft))];"ears"in T&&(T={...T,ownEars:!0}),Qt=es({...Qt,...T,pets:U("pets",N.ids),places:U("places",N.places)},N),_("settings",Qt),H?.write("settings",
Qt),$t(),I.settings.sound||D?.close(),("sound"in T||"volume"in T||"ears"in T)&&I.world?.sounds.sample(),I.open&&!I.settings.pets.includes(I.open)&&(I.open=I.settings.pets[0]||I.open),
I.tell()},hello(T){let U=I.world;U||(D||=new sr({get settings(){return I.settings},calm:()=>A0(I.settings)!=="off",pets:[],packs:a})),(U?.sounds||D).hello(I.pack(T))},add(T,U=!1){let at=I.
pack(T.id);if(at&&!at.custom)return!1;at&&Kt(T.id),a.push(T),N.ids.push(T.id),he.fit(T);let pt=_i(I.save,a);return I.save.pets[T.id]=pt.pets[T.id],delete I.save.away[T.id],I.world?.
know(),U&&!Qt.pets.includes(T.id)?I.set({pets:[...I.settings.pets,T.id]}):($t(),I.tell()),Zt(),!0},remove(T,U=!0){I.pack(T)?.custom&&(Kt(T),U&&(Qt={...Qt,pets:Qt.pets.filter(at=>at!==
T)},_("settings",Qt),H?.write("settings",Qt),I.keep()),$t(),I.open===T&&(I.open=I.settings.pets[0]||null),I.tell())},mute(T,U,at=!0){let pt=`${T}:${U}`,ft=I.settings.muted.filter(Ft=>Ft!==
pt);I.set({muted:at?[...ft,pt]:ft})},restart(T){let U=_i(null,a);I.edit(at=>{T||(at.away={}),T||(at.purse={...U.purse,day:at.purse.day,lucky:at.purse.lucky});for(let pt of a)(!T||pt.
id===T)&&(at.pets[pt.id]={...U.pets[pt.id],name:at.pets[pt.id].name,again:at.pets[pt.id].again+1,bare:Da(new Date)});for(let pt of Object.keys(at.bonds))(!T||pt.split("|").includes(
T))&&delete at.bonds[pt];for(let pt of a)Gs(pt,at.pets[pt.id],at.awards);at.purse.made+=Math.max(0,-sh(at))});for(let at of I.world?.pets||[])(!T||at.id===T)&&at.renew();A&&!T&&(I.
save.met=[],I.save.anew++,ot=!0,$t(),I.tell()),I.push()},reset(){let{pets:T,rival:U,post:at}=I.settings;I.set({...es({},N),pets:T,rival:U,post:at})},offer(T){let U=T&&{...T,key:T.version||
T.key};M1(U,I.offered)&&I.newest===!U||(I.newest=!U,I.offered=U,I.tell())},get newer(){let T=I.settings.updates?I.offered:null;return T&&{...T,hid:et(T).hid}},dismiss(){I.set({post:{
...et(I.offered),done:!0,hid:!0}})},edit(T){T(I.save);for(let U of I.world?.pets||[])U.dressUp();I.keep(),I.tell()},keep(){ot=!0,X||=Q(()=>{X=0,_("save",I.save),I.tell()},400),q||=
Q(()=>{q=0,I.push()},E6)},push(){ot&&(_("save",I.save),H&&(ot=!1,H.write("save",I.save)))},pet:T=>I.world?.pets.find(U=>U.id===T),hand:T=>I.pet(T)||M?.hand(T),pack:T=>a.find(U=>U.id===
T),wears:T=>Do(T,I.save.pets[T.id],I.settings),nameOf:T=>I.save.pets[T].name||I.pack(T).name,show(T,U){I.open=T,U&&(I.tab=U),I.tell()},putOn(T,U){let at=I.pack(T);I.wear(T,Xo(at,I.
wears(at),U))},isOn:(T,U)=>Cs(I.pack(T),I.wears(I.pack(T)),U),wear(T,U){I.edit(pt=>{pt.pets[T].wear=U});let at=I.pet(T);if(at)for(let pt of Aa(U))I.world.count(at,"wear:"+pt)},colour(T,U){
I.edit(pt=>{pt.pets[T].colour=U});let at=I.pet(T);at&&I.world.count(at,"colour:"+U)},goHome(){I.edit(T=>{for(let U of Object.values(T.pets))U.at=null,U.place=""});for(let T of I.world?.
pets||[])if(!T.held){let U=T.fallback();T.go(()=>T.jump(U,T.free(T.homeX(U),U)))}},mount(T){T.classList.add("pxm-layer"),D?.close(),D=null;let U=I.world=new il({layer:T,packs:a,cast:O,
places:t,settings:be(),save:I.save,t:i,line:s,homeSide:r,still:k,onOpen:n,onSave:I.keep,onLevel:Ft=>{A&&I.room&&U.news(Ft,i("room"),"care")},onPanel:(Ft,le)=>{c?.(Ft,le)||I.show(Ft,
le)},onMenu:h,points:l,invites:f,quakes:d,lands:u,screens:w,heard:p,avoid:b?()=>[...he.avoid(),...b()]:he.avoid,mail:ie,naps:m,taken:g,glides:y,clouds:x,parcels:Vt});Zt();let at=bt(
Zt,6e5),pt=()=>{U.pets.length&&U.odds.pause()&&(ot=!0),I.push()},ft=()=>{nt.visibilityState==="hidden"&&pt()};return dt("storage",xe),dt("pagehide",pt),nt.addEventListener("visibil\
itychange",ft),I.tell(),()=>{gt(at),ut("storage",xe),ut("pagehide",pt),nt.removeEventListener("visibilitychange",ft),rt(X),rt(q),X=q=0,pt(),U.dispose(),I.world===U&&(I.world=null)}},
link(T){H=T},get addons(){return he.list},extend:T=>he.extend(T),retune(){Qt=es(Qt,N),$t(),I.tell()},receive(T,U){if(T==="settings"){let at=es(U,N);if(M1(at,Qt))return;Qt=at,_("set\
tings",at),$t()}else{let at=_i(U,a);v&&(at.snail||=Tr(),Zl(at,j0(at)));let pt=Sk(I.save,at,a);if(M1(pt,I.save))return;for(let ft of a)I.save.pets[ft.id]=pt.pets[ft.id];I.save.met=pt.
met,I.save.awards=pt.awards,I.save.anew=pt.anew,I.save.bonds=pt.bonds,I.save.purse=pt.purse,pt.pace&&(I.save.pace=pt.pace),pt.snail&&(I.save.snail=pt.snail),pt.wish&&(I.save.wish=pt.
wish),I.save.away=pt.away,$t()}I.tell()}},et=({key:T})=>I.settings.post?.v===T?I.settings.post:{v:T,at:0,done:!1,hid:!1},ie={due(){let T=I.settings.updates&&I.writable&&I.offered,U=T&&
et(T);return T&&!U.done&&!U.hid&&(!U.at||Date.now()-U.at<Il)?T:null},brought(){let T=et(I.offered);T.at||I.set({post:{...T,at:Date.now()}})},opened(){I.set({post:{...et(I.offered),
done:!0,hid:!1}})}},Vt=v&&{runsOn:v.runsOn,hush:v.hush||(()=>!1),due:()=>I.snail?.done?null:I.snail,gather(T){let U=I.save.snail.since;hk(I.save.snail,T,Da(new Date)),I.keep(),I.save.
snail.since!==U&&I.push()},open(T){let{save:U,settings:at}=I,pt=ck(I.world.family.map(Z=>Z.pack),U,at,Math.random,W),ft=Da(new Date),Ft=U.snail.since||ft;if(fk(U.snail,ft,pt.award?
null:!!pt.find)&&!at.unlocked&&U.purse.day<Ft&&(pt.coins++,Object.assign(U.purse,{day:Ft,lucky:0})),U.purse.found+=pt.coins,pt.award){U.awards.push(pt.award);for(let Z of a)for(let Ut of Gs(
Z,U.pets[Z.id],U.awards))Z.foods.includes(Ut)&&(U.pets[Z.id].snacks[Ut.id]=Math.max(1,U.pets[Z.id].snacks[Ut.id]||0))}else pt.find&&kk(U,pt.find);let pe=T(pt.find?.pack);return pt.
snacks=Array.from({length:pt.snacks},()=>{let Z=I.world.treat(pe);return I.world.snack(pe,Z),Z}),pt.coins&&I.world.count(pe,"coin"),I.keep(),I.push(),I.tell(),{...pt,pet:pe}},look({
pack:T,kind:U,thing:at}){let pt=I.save.pets[T.id],ft=Do(T,pt,I.settings);return U==="wear"?[Xo(T,ft,at.id),as(T,pt,I.settings)]:U==="colours"&&!Aa(ft).some(Ft=>T.slots?.full?.includes(
Ft))?[ft,at.id]:null},wear({pack:T,kind:U,thing:at}){U==="colours"?I.colour(T.id,at.id):I.putOn(T.id,at.id)}},Kt=T=>{let U=I.pack(T);I.save.away[T]={...I.save.pets[T],here:!1},I.world?.
apply({...be(),pets:be().pets.filter(at=>at!==T)}),a.splice(a.indexOf(U),1),he.strip(U),N.ids.splice(N.ids.indexOf(T),1),delete I.save.pets[T],I.world?.know()},Zt=()=>{let T=I.world,
U=Da(new Date);if(T){for(let at of T.pets)jk(at.own)&&T.check(at);if(!I.settings.unlocked){for(let at of I.met){let pt=Ek(I.pack(at),I.save.pets[at]);if(!pt.length)continue;T.store();
let ft=I.pet(at);ft&&T.news(ft,i("seasonNew",{what:pt.slice(0,3).map(Ft=>Ft.name).join(", ")+(pt.length>3?" …":"")}),"looks")}for(let at of T.pets)at.dressUp();I.save.purse.day===
U||!T.pets.length||I.snail||(Object.assign(I.save.purse,{day:U,lucky:0}),T.coin(T.family[Math.floor(Math.random()*T.family.length)],i("coinToday")))}}},Qt=es(C("settings"),N),he=zu(
{store:I,places:t,rules:N}),$t=()=>{he.tune(Qt.without)&&(Qt=es(Qt,N)),I.settings=Qt;let T=Qt.places.filter(U=>N.places.includes(U));I.settings={...Qt,pets:Qt.pets.filter(U=>I.met.
includes(U)),places:T.length?T:N.places.slice(0,1)},I.world?.apply(be())},be=()=>{let T=M?.ids()||[];return T.length?{...I.settings,pets:I.settings.pets.filter(U=>!T.includes(U))}:
I.settings};$t();let xe=T=>{for(let U of["save","settings"])T.key===`${e}.${U}`&&T.newValue&&I.receive(U,C(U))};return I}var j6={found:"You found a secret: {name}",badge:"Achievement: {name}",snack:"I got a snack: {name}",level:"Level {n}!",levelCoins:"Level {n}! Coins for you: {coins}",coin:"A coin",
coinTip:"Click to pick it up",coinToday:"Your coin for today",coinFound:"Look what I found!",wishThanks:"Thank you! This is for you.",wishTip:"Click and it happens. There is a coin\
 in it for you.",wishPhoto:"A picture with {name}",wishPhotoAll:"A picture of all of us",wishDance:"Everybody dances",wishBand:"Make music together",wishHide:"Play hide and seek",wishGoal:"\
Play football",wishSit:"Sit down beside {name}",wishRace:"Have a race",wishStory:"Hear a story from {name}",wishSnack:"A snack: {what}",wishWear:"Put this on: {what}",wishStroke:"B\
e stroked",wishQuiet:"Five quiet minutes",wishColour:"Another colour: {what}",wishTower:"Build a tower of friends",snailParcel:"A bundle from the snail post: open it",snailHere:"Th\
e snail post!",snailBrought:"From the snail post: {what}",snailKept:"New among the outfits: {what}. Click here to put it on.",seasonNew:"New for the season: {what}",rewardNew:"A pr\
esent for you: {what}",coins:"Coins: {n}",coinsHelp:"Every new level brings a coin, and so does the first bundle of the snail post each day. The rarer something is, the more it cos\
ts. Season clothes are free once their season is here.",buyFor:"Buy {name} for {n}",buy:"Buy",short:"{n} coins short",shortOne:"1 coin short",free_newyear:"Free at New Year",free_valentine:"\
Free on Valentine's",free_spring:"Free in spring",free_easter:"Free at Easter",free_summer:"Free in summer",free_autumn:"Free in autumn",free_halloween:"Free at Halloween",free_christmas:"\
Free at Christmas",free_winter:"Free in winter",needsYou:"A chat needs you",needsYouIn:"“{name}” needs you",doneIn:"“{name}” is done",failedIn:"“{name}” ran into a problem",
open:"Open {name}'s panel",ball:"Ball",ballTip:"Drag it to throw it",thingTip:`Brought by {name}
Click to use, right-click to remove`,nestIn:"Click: {name} sits down",nestOut:"Click: {name} gets up",nestBack:"Click: {name} takes it back",nestPack:"Right-click: {name} packs it \
away",nestDrag:"Drag: put it somewhere else",version:"Version {v}",parcelNew:"A new version",parcelTip:"Click to unpack, right-click to remove",newer:"Version {v} is here",newerNew:"\
A new version is here",whatsNew:"What is new",update:"Update",download:"Download",dismiss:"Hide this until the next version",newest:"This is the newest one.",updates:"Tell me about\
 new versions",updatesHelp:"Once a day {who} is asked for the newest version. Nothing about you is sent.",care:"Care",finds:"Finds",looks:"Outfits",settings:"Settings",about:"About",
close:"Close",name:"Name",rename:"Click to give it another name",levelLine:"Level {n}, {pct}% to the next",topLevel:"Level {n}, as high as it goes",snacks:"Snacks",snacksHelp:"Fini\
shed answers earn more",snackNew:"Answers will earn these too",left:"{n} left",atLevel:"Level {n}",fromLevel:"Not found yet, from level {n}",notYet:"Not found yet",with:"With {name\
}",poke:"Tickle {name}",playBall:"Play ball",ballAway:"Put the ball away",game:"Small games",gameHelp:"Under a minute each, only with the mouse. A win brings experience, the first \
one of the day a snack.",game_rps:"Rock, paper, scissors",game_catch:"Catch the snack",game_sneak:"Get it back",game_sign0:"Rock",game_sign1:"Paper",game_sign2:"Scissors",game_score:"\
You {you} : {them} {name}",game_caught:"{n} of {of} · {time}",game_has:"{name} has your key",game_away:"{name} looks away. Sneak up!",game_looks:"{name} is looking. Hold still!",game_seen:"\
Seen! Tries left: {n}",game_lost:"Seen again",game_got:"You have it! Now away with it",game_yours:"Yours again",game_prize:"First win of the day. {what}",game_stop:"Stop playing",game_yes:"\
Play",game_no:"Not now",bring:"Bring me something",trick:"Show a trick",room:"There is room for one more!",first:"Who moves in first?",firstHelp:"The others follow later, once you \
know each other better.",more:"Somebody new can move in",moreHelp:"There is room for one more. Pick who comes next.",moreDo:"Choose",sooner:"Somebody new",soonerHelp:"Somebody new \
moves in for free when your mascots have {of} levels together. Now: {n}. Or right away, for coins.",on:"Show mascots",onHelp:"All of them at once. Levels and finds stay",away:"Nobo\
dy is out, and nothing runs. This switch is also on the Plugins page, under Pixel mascots.",whoHelp:"Click one to let it in or send it out for a while.",free:"Free",take:"Take {nam\
e}",later:"Later",rival:"Claude Style's own mascot",rivalHelp:"The little one the Claude Style plugin puts on the message box.",rivalAsk:"One mascot too many?",rivalWhy:"Claude Sty\
le also puts a mascot on the message box, right where yours like to be. You can change this later in our settings.",rivalOff:"Turn off Claude Style's",rivalKeep:"Keep both",everybody:"\
All together",surprise:"Surprise me",kind_games:"Games",kind_cosy:"Cosy",kind_pranks:"Pranks",kind_yours:"Your own",all_party:"Have a party",all_heroes:"Heroes, assemble",all_race:"\
Run a race",all_snow:"Snowball fight",all_chase:"Chase somebody",all_wake:"Wake a sleeper",all_fish:"Steal a fish",all_ice:"Slide on the ice",all_lullaby:"Sing a lullaby",all_tower:"\
Build a tower",all_campfire:"Light a campfire",all_fountain:"Ride the fountain",all_bath:"Share a hot bath",all_ride:"Give a ride",all_hat:"Swap a hat",all_tongue:"Snatch a snack",
all_revenge:"Get even",all_peck:"Set the bird on somebody",all_nest:"Move into a hat",all_squatter:"Take over a nest",all_spell:"Enchant a snack",all_setfree:"Let the fish go",all_morning:"\
Say good morning",all_hatjet:"Juggle a hat",all_hide:"Hide and seek",all_goal:"Play football",all_copy:"Copycat",all_band:"Start a band",all_listen:"Listen to music",all_housecall:"\
Visit the small house",all_carol:"Sing a carol",all_story:"Tell a scary story",all_photo:"Take a group photo",all_yawn:"Pass on a yawn",all_share:"Share something",all_sit:"Sit tog\
ether",all_huff:"Have a sulk",all_block:"Stand in the way",all_unplug:"Pull the plug",all_soak:"Rain on somebody",all_shock:"Give a small shock",all_behind:"Tap and hide",all_shove:"\
Shove somebody along",all_steal:"Steal the show",all_court:"Spend a day at court",all_dragon:"Meet the dragon",all_standoff:"Have a slow duel",all_bathhouse:"Open the bath",all_pile:"\
Climb on each other",all_tilt:"Hold a joust",all_vee:"Fly in formation",all_heist:"Pull off a heist",all_wall:"Build a wall",all_shimmer:"Pass a colour on",all_street:"Light up the\
 street",all_tempest:"Make a real storm",all_fountains:"Put on a fountain show",all_taller:"Tell tall tales",friendsWith:"Friends with {names}.",rivalsWith:"Not on speaking terms w\
ith {names}.",noTies:"Nobody is a friend or a rival yet. That comes with what they do together.",hush:"Quiet for now, they only peek over the edge",unhush:"End quiet",stats:"Fed {f\
ed} times, played {played} times, days in a row: {days}.",peckish:"Could eat something.",content:"Well fed.",secrets:"Secrets",secretsHelp:"They happen by themselves, or when you d\
o something clever. The switch says whether one may play by itself.",secretsNone:"They happen by themselves, or when you do something clever. Here is a hint for each.",toGo:"{n} to\
 go",allFound:"All found",play:"Play",byItself:"By itself",byItselfOf:"{name} plays by itself",replay:"Show {name} again",achievements:"Achievements",achievementsHelp:"Every one is\
 a medal. Most start in bronze and go on to silver and gold.",medal_none:"Not earned yet",medal_bronze:"Bronze",medal_silver:"Silver",medal_gold:"Gold",reached:"Reached",progressOf:"\
{n} of {all}",wardrobe:"Outfits",tryOn:"Try on {name}",tryStop:"Take off",sealed:"A thank-you for a tip",sealedTip:"Tip",sealedGo:"Read their letter",wearsNow:"Wears: {what}",tryHelp:"\
Click something to try it on. You pay only to keep it.",pickHelp:"A hat, a scarf and more can go together.",rarity_common:"Common",rarity_uncommon:"Uncommon",rarity_rare:"Rare",rarity_epic:"\
Epic",rarity_legendary:"Legendary",wear_head:"Head",wear_neck:"Neck",wear_hand:"Hand",wear_full:"Costumes",colours:"Colours",backs:"Backgrounds",backLook:"Look at {name}",backNow:"\
Background: {what}",backHelp:"It is behind them here. Each mascot has its own.",backTrip:"A trip is paid for once, and then all of them can go.",backStop:"Go back",back_cave:Je.cave,
back_rainforest:Je.rainforest,back_spring:Je.spring,back_pond:Je.pond,back_harbour:Je.harbour,back_site:Je.site,back_clouds:Je.clouds,back_street:Je.street,back_room:Je.room,back_meadow:Je.
meadow,back_beach:Je.beach,back_city:Je.city,back_desert:Je.desert,back_woods:Je.woods,back_cabin:Je.cabin,back_seafloor:Je.seafloor,back_moon:Je.moon,back_throne:Je.throne,hiddenNow:"\
Quiet mode is hiding them right now.",group_who:"Mascots",group_where:"Places",group_does:"Behaviour",group_sound:"Sound",group_progress:"Progress",group_app:"App",sWho:"Who is her\
e",sCredits:"Credits",sTips:"Leave a tip",letterTo:"Dear you,",letter:"we live here for free, and that stays so. DumiFlex draws us, builds our toys and cleans up after Gus. If you \
like having us around, a tip makes all of us very proud.",letterFrom:"From all of us",tipAsk:"Did you leave one? Then we dress up for you.",tipped:"I left a tip",tipThanks:"Thank y\
ou! We put on our finest: a royal costume for each of us, under Outfits.",website:"Website",gallery:"Who left a tip",problem:"Report a problem",impressum:"Impressum",sOwn:"Your own\
 mascots",ownHelp:"Add one that somebody made, or make one yourself: a picture with a few animations and a list of what it can do. No programming.",ownAdd:"Add a mascot",ownDrop:"o\
r drop its file here: a .mascot, a Codex pet, or a sheet from Aseprite with its JSON",ownGuide:"How to make one",ownLooking:"Looking at it...",ownBy:"by {name}",ownFrom_codex:"From\
 a Codex pet",ownFrom_aseprite:"From Aseprite",ownHas:"Drawn: {n} animations. The rest is played with those.",ownHasOne:"Drawn: 1 animation. The rest is played with it.",ownExtras:"\
Brings {list}.",ownN_wear:"outfits",ownN_things:"things",ownN_foods:"snacks",ownN_secrets:"secrets",ownN_scenes:"scenes with the others",ownN_acts:"special moves",ownShow:"Show",ownShow_idle:"\
Standing",ownShow_walk:"Walking",ownShow_writing:"Working",ownShow_waiting:"Needs you",ownShow_done:"Finished",ownShow_failed:"Went wrong",ownShow_asleep:"Sleeping",ownShow_party:"\
Dancing",ownIn:"Let {name} move in",ownInstead:"Replace {name}",ownInsteadHelp:"{name} is here already. The new one keeps its level, snacks and secrets.",ownNo:"Not now",ownBad:"Th\
is one can’t move in yet",ownBadHelp:"Fix this in the file, then drop it here again:",ownTips:"It works. Something could be better:",ownMore:"And {n} more.",ownFull:"It couldn’t \
be kept: {why}",ownHere:"Kept in this browser only. Save it as a file to use it somewhere else.",ownSave:"Save as file",ownSaveOf:"Save {name} as a file",ownOut:"Remove",ownOutOf:"\
Remove {name}",ownSure:"Remove {name}? Its level and secrets are kept in case it comes back, the file is not.",ownYes:"Yes, remove",ownKeep:"Keep it",ownBroken:"{file} is kept, but\
 can’t be used:",sSound:"Sound",soundOn:"Turn sound on",soundOff:"Turn sound off",sound:"Volume",soundHelp:"How loud all of them are. All the way down is off, and they make no so\
und while you type or in quiet mode.",ears:"Stereo or single",earsHelp:"Stereo comes from the side they are on. Single sounds the same in both ears.",ears_stereo:"Stereo",ears_single:"\
Single",volume:"Volume",size:"Size",size_small:"Tiny",size_compact:"Small",size_medium:"Medium",size_large:"Large",size_huge:"Huge",places:"Where they may go",place_box:"Message bo\
x",place_floor:"Bottom of the window",place_sidebar:"Sidebar",place_chat:"Your messages in the chat",place_cards:"Cards on the start page and in the sidebar",place_panel:"Cards bes\
ide the chat",place_ceiling:"Under the title bar and the cards beside the chat (only those who can hang)",placesHelp:"Click where they may go. Messages and the start page are for t\
hose who fly, but you can put anybody there.",lastPlace:"They need at least one place",map_box:"Message box",map_floor:"Bottom of the window",map_sidebar:"Sidebar",map_chat:"Messag\
es",map_cards:"Start page",map_panel:"Beside the chat",map_ceiling:"Title bar",wander:"How much they wander",wander_none:"Stay put",wander_little:"A little",wander_some:"Some",wander_lots:"\
Everywhere",side:"Home side",side_auto:"Automatic",side_left:"Left",side_middle:"Middle",side_right:"Right",sideHelp:"Drag a mascot to give it its own spot.",things:"Things lying a\
round",thingsHelp:"All mascots together.",shake:"Shake the window too when something heavy lands",shakeHelp:"The mascots are thrown in the air either way.",panel:"Open this panel i\
n",panel_side:"The sidebar",panel_window:"A small window",panelHelp:"Without an open chat there is no sidebar, so it opens as a window.",tabTitle:"Mascots",tabHelp:"Feed them, dres\
s them, see their secrets",tidy:"Tidied up after",helpers:"Helpers for subagents",min:"{n} min",never:"Never",surprisesOften:"Secrets happen",surprises_never:"Never",surprises_rarely:"\
Rarely",surprises_sometimes:"Sometimes",surprises_often:"Often",quiet:"Quiet mode",quiet_off:"Off",quiet_calm:"Sit still",quiet_peek:"Only peek",quiet_hidden:"Hide",quietTyping:"Ho\
ld still while I type",quietHours:"Quiet hours",quietHoursHelp:"They peek over the edge between these times.",from:"From",to:"To",bubbles:"Speech bubbles",eyes:"Look at the pointer",
company:"Keep me company while I type",through:"Clicks go through them",throughHelp:"You can still open this from Plugins.",season:"Dress for the season",unlocked:"Open everything \
now",unlockedHelp:"Every mascot, outfit, colour and snack",snail:"Snail post",snailHelp:"While you work, a snail brings a bundle, at most twice a day. The first one of a day has yo\
ur coin of the day in it.",snailLeft:"The next bundle is {n} active minutes away.",snailReady:"A bundle is waiting to be opened.",snailDone:"That was all for today. The snail sets \
out again tomorrow.",snailNext:"Bundle {next} has something in it that can’t be bought. You have had {had}.",snailOdds:"Always {a} to {b} snacks. On top: coins {coins} %, common \
{common} %, uncommon {uncommon} %, rare {rare} %, epic {epic} %, legendary {legendary} %. Nothing comes twice, and at least one bundle in {sure} has something to keep.",hunger:"Get\
 peckish now and then",wishes:"Wish for something now and then",earn:"Earn snacks",sleep:"Fall asleep after",reset:"Reset settings",resetHelp:"Back to how they came. Mascots and pr\
ogress stay.",resetDo:"Reset",sAgain:"Start over",againHelp:"Wipes level, snacks, outfits, secrets and achievements. Names and settings stay. Starting over with all of them also em\
pties the purse and lets you choose your first one again.",againAll:"All of them",againSure:"Start over with {name}? This cannot be undone.",againSureAll:"Start over with every mas\
cot? This cannot be undone.",againYes:"Yes, start over",againNo:"Keep everything",basedOn:"{name} is a fan-made mascot based on {what}. Not affiliated with {owner}.",inspiredBy:"So\
me of {name}'s tricks are inspired by {what}. Not affiliated with them.",credits:"Many easter eggs and costumes are a nod to films, games and memes.",creditsAll:"All credits",fromPlugin:"\
From the plugin {name}",addons:"From other plugins",addonsHelp:"Switch one off and nothing of it is here. What you bought is kept.",addonTells:"Tells them what is going on.",brings_places:"\
places",brings_outfits:"outfits",brings_colours:"colours",brings_snacks:"snacks",brings_tricks:"tricks",brings_mascots:"mascots",forget:"Everybody back home",forgetHelp:"After you \
dragged them around",forgetDo:"Send",minutes:"{n} min",nothing:"nothing special",nrOf:"{n} of {all}",justOne:"Just {name}",friendsN:"{n} friends",card_when:"When",card_wears:"Wears",
card_where:"Where",card_everyday:"Everyday",card_season:"Dressed up",card_together:"Together",card_egg:"Easter egg",stage_any:"Somewhere special",in_winter:"winter",in_spring:"spri\
ng",in_summer:"summer",in_autumn:"autumn",book:"The book of moments",book_open:"Open the book",book_days:"Days",book_cards:"Cards",book_name:"Our moments",book_close:"Close",book_new:"\
new",book_rest:"Everyday and together",book_since:"since {day}",book_count:"{n} moments, {eggs} easter eggs",book_count_1:"1 moment",book_empty:"Nothing in it yet",book_none:"No pi\
cture on this day.",book_hint:"Say yes when one of them has taken a picture.",book_found:"{name} found {egg}. First time!",book_level:"{name} is level {n} now.",book_tried:"{name} \
tried {food}.",book_hours:"{h} h {m}",book_worked:"You worked side by side for {time}.",book_note:"Write something about this day",book_eggs:"{n} of {all} easter eggs",book_more:"{\
n} more cards of {name}",book_more_1:"1 more card of {name}",book_more_0:"The other cards of {name} go here",book_back:"Back",book_on:"Turn the page",book_sure:"Really? Press once \
more",book_as:"Save it as",book_where:"Background",book_room:"{name}’s room",book_picture:"Picture",book_waits:"Keep it?",book_name_edit:"The name of this moment",book_new_n:"{n}\
 new pictures in it",book_new_1:"A new picture in it",book_toss:"Discard this picture",dress_them:"What they wear",dress_who:"What does {name} wear?",dress_now:"Now: {what}",dress_other:"\
Click somebody else to dress them",dress_done:"Done",dress_was:"As it was",as_postcard:"Postcard",as_photo:"Photo",as_card:"Card",still:"Still",moving:"Moving",save:"Save",copy:"Co\
py",before:"a moment before",after:"a moment after",pressed:"when you pressed",makes:"One moment …",ago:"{n} seconds ago",ago_1:"A second ago",dragIt:"Drag to choose the moment",
shot_took:"{name} took a picture!",shot_self:"We took a selfie!",shot_us:"We took a picture!",shot_by:"Taken by {name}.",shot_bird:"a little bird",shot_Bird:"A bird",shot_waits:"It\
 stays here for a week, unless you keep it.",shot_first:"The first time! It stays here until you decide.",shot_share:"Share …",shot_keep:"Keep",shot_no:"Discard",shot_now:"{name}\
, just now",shot_copied:"Copied! Paste me into a chat.",photos:"They take pictures",photosHelp:"Now and then one of them takes a picture of something special. It waits in the book \
for a week, unless you keep it. Only the mascots are in it.",askMe:"Ask me about each picture",askMeHelp:"A small window shows it right away. Without it, a number on the book says \
how many are waiting for you.",keepNow:"Keep this moment",keepNowHelp:"The last ten seconds are still there. Only the mascots get into the picture, never your screen.",keepNobody:"\
There is nobody to see right now.",keepIn:"Keep in the book",keep_egg:"An easter egg, so the card shines.",keep_together:"They are together, so the card is gold.",keep_season:"Dres\
sed up, so the card is silver.",keep_everyday:"Only the mascots are in it, never your screen.",keptIn:"It is in the book now.",keptNot:"The book is full. Take something out first.",
savedAs:"Saved as {file}",savedNot:"That didn’t work. Try another folder.",copied:"Copied. Paste it into a chat or a picture.",copiedNot:"That didn’t work. Try Save.",share:"Sh\
are"},A6={},S6="en";var q_=()=>S6,ur=(a,t={})=>(A6[a]??j6[a]??a).replace(/\{(\w+)\}/g,(e,o)=>t[o]??"");function tE(a,{odds:t,snacks:[e,o],sure:i}){let s=a&&Math.max(1,Math.ceil(a.left/60)),r=a&&(a.ready?
ur("snailReady"):a.done?ur("snailDone"):ur("snailLeft",{n:s}));return[ur("snailHelp"),r,a?.next&&ur("snailNext",a),ur("snailOdds",{a:e,b:o,sure:i,...t,coins:t.coin+t.coins})].filter(
Boolean).join(" ")}var V4=1,B6=36e5,R6=a=>Uint8Array.from(atob(a),t=>t.charCodeAt(0)),C6=a=>{let t="";for(let e=0;e<a.length;e+=8192)t+=String.fromCharCode(...a.subarray(e,e+8192));return btoa(t)},x1=class{constructor(){
this.a=new Uint8Array(65536),this.n=0}put(t){if(this.n+5>this.a.length){let e=new Uint8Array(this.a.length*2);e.set(this.a),this.a=e}for(;t>127;)this.a[this.n++]=t&127|128,t>>>=7;this.
a[this.n++]=t}};function K4(a,t,e,o){let i=0,s=t.length,r=e?n=>e[n]:()=>0;for(;i<s;){let n=i;for(;i<s&&t[i]===r(i);)i++;let c=i;for(;i<s&&t[i]!==r(i);)i++;a.put(c-n),a.put(i-c);for(let h=c;h<
i;h++){let l=o.get(t[h]);l===void 0&&o.set(t[h],l=o.size),a.put(l)}}}async function iE({cuts:a,poses:t,...e},o=async()=>{}){let i=new x1,s=new Map,r=a[0].width,n=a[0].height,c=null;
for(let k of a){let{px:d}=k;K4(i,d,c,s),c=d,await o()}let h=(t?.things||[]).map(k=>(K4(i,k.px,null,s),[k.width,k.height])),l=new TextEncoder().encode(JSON.stringify({...e,v:V4,n:a.
length,w:r,h:n,things:h,frames:t?.frames,colours:[...s.keys()]})),f=new Uint8Array(4+l.length+i.n);return new DataView(f.buffer).setUint32(0,l.length),f.set(l,4),f.set(i.a.subarray(
0,i.n),4+l.length),C6(await Kn(f,o))}async function sE(a){let t=await a2(R6(a)),e=new DataView(t.buffer).getUint32(0),{v:o,n:i,w:s,h:r,things:n,frames:c,colours:h,...l}=JSON.parse(
new TextDecoder().decode(t.subarray(4,4+e)));if(o!==V4||!(i>0)||!(s*r>0)||s*r>1e6)throw new Error("not one of our pictures");let f=[4+e],k=0,d=()=>{let g=0,M=0,x;do x=t[k++],g|=(x&
127)<<M,M+=7;while(x>127);return g},u=(g,M,x)=>{k=g;for(let v=0;v<M;){v+=d();for(let W=d();W>0;W--,v++){let A=d();x&&(x[v]=h[A])}if(k>t.length)throw new Error("not all of it is her\
e")}return k};for(let g=0;g<i;g++)f.push(u(f[g],s*r));let w=-1,p=null,m=g=>{if(g===w)return p;p=g>w&&p?p.slice():new Uint32Array(s*r);for(let M=g>w?w+1:0;M<=g;M++)u(f[M],s*r,p);return w=
g,p},y=[],b=f[i];for(let[g,M]of n||[]){let x=new Uint32Array(g*M);b=u(b,g*M,x),y.push({width:g,height:M,px:x})}return{...l,cuts:Array.from({length:i},(g,M)=>({width:s,height:r,get px(){
return m(M)}})),...c&&{poses:{things:y,frames:c}}}}var rE=a=>typeof a?.film=="string"&&a.film.length<B6&&/^[A-Za-z0-9+/]+=*$/.test(a.film)?{film:a.film}:null;var lE=[{id:"github",name:"GitHub Sponsors",short:"Sponsors",url:"https://github.com/sponsors/DumiFlex"},{id:"kofi",name:"Ko-fi",short:"Ko-fi",url:"https://ko-fi.com/dumiflex"},{id:"\
paypal",name:"PayPal",short:"PayPal",url:"https://paypal.me/DumiFlex"}],hE=[["website","https://mascots.dumiflex.dev/"],["gallery","https://mascots.dumiflex.dev/gallery.html"],["pr\
oblem","https://github.com/DumiFlex/pixel-mascots/issues"],["creditsAll","https://github.com/DumiFlex/pixel-mascots/blob/main/CREDITS.md"],["impressum","https://wp.dumiflex.dev/imp\
ressum"]],I6=a=>a.filter(t=>!t.custom&&!t.from),N6=(a,t)=>(t&&a.wear.find(e=>e.reward==="tip")||a.wear[0]).id,fE=(a,t)=>I6(a).map(e=>({id:e.id,name:e.name,looks:[N6(e,t),e.colours[0]?.
id||""]})),T6={k:"#33202c",r:"#e8435a",p:"#ff9aa8",d:"#b02840",c:"#fff2dc",s:"#d9c3a4",b:"#6b3f24",g:"#f7c234",y:"#fff0a8",o:"#c98a1b",v:"#c9d3e6"},v1={github:["..kkk..kkk..",".krr\
rkkrrrk.","krpprrrrrrrk","krprrrrrrrrk","krrrrrrrrrdk",".krrrrrrrdk.","..krrrrrdk..","...krrrdk...","....krdk....",".....kk.....","............"],kofi:["...v..v.....","..v..v......",
"...v..v.....","kkkkkkkkk...","kbbbbbbbkkk.","kccccccck.k.","kccrcrcck.k.","kccrrrcckkk.","kcccrcssk...",".kcccssk....","..kkkkk....."],paypal:["...kkkkkk...","..kyygggok..",".kyyg\
gggook.","kyggggggggok","kygoggggogok","kygoggggogok","kyggggggggok","kygoooooogok",".kggggggook.","..kggggook..","...kkkkkk..."],seal:[".....ccccc.....","...cckkkkkcc...","..ckkrr\
rrrkkc..",".ckrrprrrrrrkc.",".ckrprrrrrrrkc.","ckrrgrrgrrgrrkc","ckrrggrgrggrrkc","ckrrgggggggrrkc","ckrrgggggggrdkc","ckrrooooooordkc",".ckrrrrrrrrdkc.",".ckrrrrrrrddkc.","..ckkrr\
dddkkc..","...cckkkkkcc...",".....ccccc....."],heart:[".kk.kk.","krpkrrk","krrrrrk","krrrrrk",".krrrk.","..krk..","...k..."]},G6=a=>[v1[a][0].length,v1[a].length],D6=a=>v1[a].flatMap(
(t,e)=>[...t.matchAll(/(\w)\1*/g)].map(o=>[o.index,e,o[0].length,T6[o[1]]])),kE=(a,t)=>{let[e,o]=G6(a),i=D6(a).map(([s,r,n,c])=>`<path fill='${c}' d='M${s} ${r}h${n}v1h-${n}z'/>`);
return`<svg xmlns='http://www.w3.org/2000/svg' width='${e*t}' height='${o*t}' viewBox='0 0 ${e} ${o}' shape-rendering='crispEdges'>${i.join("")}</svg>`};var Ag={};Wr(Ag,{FEET:()=>Eo,HIGH:()=>Ia,NAMES:()=>Je,OWN:()=>xc,REWARDS:()=>jf,SCENES:()=>Wg,SPEED:()=>n3,STAGES:()=>jg,TRIPS:()=>cn,WIDE:()=>uo,backdrop:()=>Q1,backsOf:()=>vc,cut:()=>Eg,
moving:()=>_3,nameOf:()=>Fu,stageOf:()=>X1});var P6=(a,t,e,o,i,s,r)=>{let[n,c,h,l]=zt(s),f=P(n,tt,.45),k=Math.max(2,Math.round(e*.27)),d=e-k,u=w=>w<k?Math.floor(w*2/k):w>=d?Math.floor((e-1-w)*2/k):2;for(let w=0;w<e;w++){let p=w<
k?h:w<d?c:n,m=o+u(w);for(let y=o-u(w)+1;y<m;y++)a.put(t+w,y,P(h,l,w<k?.75:.4));a.put(t+w,m,w>=d?c:l);for(let y=m+1;y<i;y++)a.put(t+w,y,w===e-1?f:w===0?P(h,c,.4):p);for(let y=o+9+E(
r)*16,b=0;y<i;b++,y+=9+E(r+b*3+1)*27){let g=Math.round(y)+u(w);if(g>=i-1)break;a.put(t+w,g,f),a.put(t+w,g+1,w<k?l:w<d?h:c)}}for(let w=0;w<(i-o)/26;w++){let p=o+5+E(r*3+w)*(i-o-8);p<
i-3&&a.rect(t+(w%2?d-1:k),p,1,2+E(r+w)*3,w%2?f:l)}},In=(a,t,e,o,i,s,r,n)=>{for(let c=Math.floor(t/o)-1;c*o<e;c++){let h=c*o+Math.round(E(c+s)*2),l=r(h+o/2,c);l!==null&&h+o>t&&h<e&&
P6(a,h,o+1,Math.round(l),n,P(i,tt,E(c*3+s)*.16),c+s*17)}},Y6=(a,t,e,o,i)=>{for(let s=Math.floor($/t)-1;s*t<K;s++){let r=s*t,[n,c,h]=zt(P(e,tt,E(s*7+o)*.2)),l=Math.round(i(r+t/2,s)),
f=Math.max(2,Math.round(t*.27));for(let k=0;k<t;k++){let d=k<f?Math.floor(k*2/f):k>=t-f?Math.floor((t-1-k)*2/f):2;for(let u=z;u<l-d;u++)a.put(r+k,u,k===0?tt:k<f?h:k<t-f?c:n);for(let u=l-
d;u<l+d;u++)a.put(r+k,u,P(n,tt,.35));a.put(r+k,l+d,tt);for(let u=0,w=l-9-E(s+o)*8;w>z;u++,w-=9+E(s+u*5)*12)a.put(r+k,w-d,tt)}}},Q4=(a,t,e,o,i,s,r)=>a.part(n=>{let[c,h,l,f]=zt(r);for(let k=0;k<
o;k++){let d=k/o,u=d>.72?i*(1-(d-.72)/.28):i*(.72+d*.4),w=t+s*k;for(let p=-u;p<=u;p++)n.put(w+p,e-k,p<-u*.3?l:p<u*.35?d>.72?f:h:c);n.put(w-u*.3,e-k,f)}},"#1a1028"),ze=124,Pi=35,So=77,
sl=["#fff6c8","#ffe07a","#ffae38","#f47420","#d2431c"],Nn=56,H6=[[Pi-6,Nn+2,a=>[ze,8.4-Math.min(1.8,Math.max(0,a-Pi))+Math.max(0,a-Nn+5)*1.1]],[Nn,So+1,a=>[ze-9,4.6+(Ht(a,5,7)-.5)*
1.4+Math.max(0,a-So+4)]],[Nn,So+1,a=>[ze+8,5.8+(Ht(a,9,7)-.5)*1.4+Math.max(0,a-So+4)]]],O1=(a,t)=>{for(let[e,o,i]of H6)for(let s=e;s<o;s++){let[r,n]=i(s);for(let c=Math.ceil(r-n);c<=
r+n;c++){let h=c-ze+60,l=(k,d)=>V(s-t*(2+k)+E(Math.floor(h/2)+k*40)*90+h%2*2,d)/d,f=1.02-(Math.abs(c-r)/n)**2*.85+(l(1,26)<.34?.3:0)-(l(0,34)<.22?.42:0);a.put(c,s,sl[s>o-3||f>1.05?
0:f>.72?1:f>.42?2:f>.14?3:4])}}for(let e=0;e<14;e++){let o=V(t/6+E(e),1),i=e%2?1:-1;a.put(ze+i*(9+E(e+3)*7+o*5),So-Math.sin(o*Math.PI)*(3+E(e+8)*6),sl[o<.5?0:2])}};function X4(a,{up:t,
down:e}={}){let o=Jt(a,t,e),i=()=>Object.assign(new Ca(o.w,o.h),{ox:o.ox,oy:o.oy});Ee(o,z,Bt-z,"#120c1c");for(let f=8;f<Pi+2;f++)for(let k=ze-20;k<ze+20;k++){let d=Math.hypot((k-ze)/
15,(f-Pi+2)/20);o.put(k,f,d<.3?"#ffb347":d<.48?"#e8662a":d<.68?"#a03a2c":d<.86?"#5c2432":"#34182c")}for(let f=Pi-8;f<Pi+1;f++){let k=2.5+(f-Pi+8)*.75;for(let d=Math.ceil(ze-k);d<=ze+
k;d++)o.put(d,f,sl[Math.abs(d-ze)>k-1.5?3:E(Math.floor(d/3)+f*5)>.5?0:1])}let s=f=>Math.abs(f-ze)<17,r=i(),n=z<-30,c=f=>-26-Math.round(Ht(f,6,4)*4)*3;if(n){In(o,$,K,6,"#2c2040",5,()=>z-
6,0);for(let f=0;f<(K-$)/26;f++){let k=$+12+f*26+E(f)*12;if(Math.abs(k-ze)<26)continue;let d=f%3?"#8a5ad8":"#4aa8d8",u=c(Math.floor(k/8))+3;o.glow(k,u-8,22,22,d,.8);for(let[w,p,m,y]of[
[-4,9,1.6,-.4],[4,7,1.5,.4],[0,14,2.2,.05]])Q4(o,k+w,u,p,m,y,d)}}In(r,$,K,8,"#4a3854",2,(f,k)=>s(f)?null:n?c(k):z-6,84),Y6(r,8,"#4a3854",2,(f,k)=>s(f)?12+Math.max(0,Math.abs(f-ze)-
4)*.8:n?-58+Ht(k,8,3)*16:z-9),In(r,$,K,8,"#54405c",9,f=>s(f)?Pi+(Math.abs(f-ze)>9?-3:0):null,84),o.paste(r,0,0);let h=(f,k,d,u,w,p)=>In(o,$,K,f,k,d,(m,y)=>{let b=Math.abs(m-ze)-p;return b<
0?null:u-Math.min(1,b/60)*w-Math.round(Ht(y,d,5)*5)*5},86);h(9,"#5a4460",4,66,26,13),o.glow(ze,58,78,66,"#ff7a30",.66,7),h(10,"#4e3a58",7,78,22,22),In(o,ze-16,ze+16,8,"#6a4c60",3,f=>Math.
abs(f-ze)<18?Nn+(Math.abs(f-ze)>12?3:0):null,84),o.glow(ze,78,110,34,"#ff7a30",.5,6),O1(o,0);for(let f=So;f<92;f++)for(let k=$;k<K;k++){let d=Math.hypot((k-ze)/46,(f-So)/9),u=5+(f-
So)*.7,w=E(Math.floor((k+E(f)*40)/u)+f*23),p=w*.75+Math.max(0,1-d)*.8;o.put(k,f,f===So&&d>.4?"#ffb040":sl[p>1.02?0:p>.7?1:p>.34?2:p>.1?3:4])}for(let f=0;f<(K-$)/13;f++){let k=$+f*13+
E(f)*9,d=So+3+Math.floor(E(f+5)*9),u=6+E(f+9)*10;Math.abs(k+u/2-ze)<17&&d<So+9||(o.rect(k+1,d-1,u-2,1,"#8a4a44"),o.rect(k,d,u,1,"#54303a"),o.rect(k+1,d+1,u-2,1,"#3a2030"),o.rect(k+
1,d+2,u-3,1,"#ffe07a"))}for(let f=$;f<K;f++){let k=88+Math.round(Ht(Math.floor((f+3)/7),31,3)*3);for(let d=k;d<Bt;d++){let[u,w,,p]=Vf(f,d-88,13,8,0,.16),m=P("#5c4660","#46344e",w);
o.put(f,d,d===k?"#e08850":u<1.7?"#231730":p<-2?P(m,"#e8a07a",.32):p>2?P(m,tt,.25):m)}}o.glow(ze,88,100,12,"#ff8a3a",.4);let l=(f,k,d,u)=>u.forEach(([w,p,m,y,b])=>Q4(o,f+w*d,k,p*d,m*
d,y,b));fe(o,44,96,34),l(44,96,1,[[-10,17,3,-.42,"#8a5ad8"],[9,20,3.4,.34,"#6f6ae0"],[-3,33,4.6,-.1,"#a56af0"],[5,14,3,.1,"#c98aff"],[-15,9,2.4,-.6,"#6f6ae0"]]),o.glow(42,78,36,38,
"#a070ff",.7),fe(o,172,98,26),l(172,98,1,[[7,18,3,.38,"#4aa8d8"],[-6,14,2.8,-.36,"#5ac8e0"],[0,27,4,.05,"#62d8ee"]]),o.glow(172,84,28,30,"#5ad8ff",.55);for(let[f,k,d]of[[64,97,1],[
70,99,0]])o.part(u=>{u.rect(f-1,k-5-d*2,2,5+d*2,"#e6d4d0"),u.rect(f-3-d,k-6-d*2,7+d*2,2,"#58d8b0"),u.rect(f-2-d,k-8-d*2,5+d*2,2,"#8af0cc")});return o.glow(67,92,15,13,"#5affc8",.6),
Fa(o,148,97,17,7,"#5e4a5c"),Fa(o,147,90,12,6,"#6e586a"),Fa(o,148,84,7,5,"#5e4a5c"),o}var da=66,yr=97+da,wr=84,ma="#e0a030",pr="#c02c40",Z4="#a8958e",Yi="#e4d8cc",J4="#3f4aa8",E1=()=>{let a=[];for(let t=97-da/2-da*8;t<K+8;t+=da)if(t>$-8)for(let e of[-5,0,5])a.push([
t+e,e?40:37]);for(let[t,e]of _1())for(let o of[-15,-9,0,9,15])a.push([t+o,e-6+(Math.abs(o)===9?2:0)]);return a},_1=()=>z>-44?[]:[97-da,97+da,97-da*3,97+da*3].map(a=>[a,z<-100?z+36+
Math.min(44,Math.round(-z*.32)):Math.round(z*.5)-6]),$6=["g..g..g","gg.g.gg","ggggggg","grgbgrg","ggggggg"],L6={g:"#ffd45e",r:"#ff5a6e",b:"#6ac8ff",d:"#c88a28"},F6=a=>{for(let t=z;t<
wr;t++){let e=Math.floor((t+400)/9),o=V(t+400,9);for(let i=$;i<K;i++){let s=i+4e3+e%2*11,r=V(s,22),n=E(Math.floor(s/22)*3.1+e*7.7),c=P(Z4,n>.6?"#c8b4a4":"#7f6f80",Math.abs(n-.6)*.42),
h=E(i*3.3+t*17.1);a.put(i,t,o===8||r===21?P(Z4,"#4a3c54",.42):o===0||r===0?P(c,"#f4e4cc",.3):o===7?P(c,"#5a4a60",.2):h>.965?P(c,"#5a4a60",.26):h<.03?P(c,"#f4e4cc",.24):c)}}},rl=(a,t,e)=>{
let o=t+e*1.732-a;return o<=0?e:Math.sqrt(Math.max(0,4*e*e-o*o))-e},W1=(a,t,e,o,i,s)=>{let r=e+i*1.732,n=Math.round(e+i*.98),c=i*.38,h=["#fff0b0","#ffe48a","#cfeefc","#a8dcf4","#ff\
d8c0"],l=["#d83a50","#3f62d8","#e8a83a","#2f9a7a"];a.part(k=>{for(let d=Math.floor(e)-3;d<o+3;d++){let u=rl(d,e-3,i+3);for(let w=Math.ceil(-u);w<=u;w++)k.put(t+w,d,w<-u+1.2?"#fff4e\
2":w<0?Yi:w>u-1.2?"#a08c90":"#ccbcb4")}});let f=(i*2-2*(s-1))/s;for(let k=Math.floor(e);k<o;k++){let d=rl(k,e,i);for(let u=Math.ceil(-d);u<=d;u++){let w=t+u,p=Math.hypot(u,k-n);if(k>
o-1||u<=-d+.6){a.put(w,k,"#6a5868");continue}if(p<c+1.4){let F=Math.floor((Math.atan2(k-n,u)+Math.PI)/6.283*12);a.put(w,k,p>c?"#8a7880":p>c-2.6?p>c-.7?"#3a2c48":l[F%2?1:0]:"#4a3aa8");
continue}let m=u+i,y=Math.min(s-1,Math.floor(m/(f+2))),b=m-y*(f+2),g=n+c+1+Math.abs(y-(s-1)/2)*-3,M=f/2,x=rl(k,g,M),v=Math.abs(b-M+.5);if(b>=f||k<g+1&&p<i*1.1||v>x){let F=k<r+2&&b<
f&&v>x+1.5&&p>c+3&&Math.abs(u)<d-2,N=V(w+k*2,9)===0||V(w-k*2,9)===0,C=Math.floor((w+k*2)/9)*3+Math.floor((w-k*2)/9),_=l[V(y+(u>0?2:1)+(E(C)>.6?1:0),4)];a.put(w,k,F?N?"#3a2c48":P(_,
"#fff4d0",E(C*5)*.35):b>=f&&V(Math.round(b),2)?"#8a7880":"#cabab2");continue}let W=x-v,A=V(w+k,8)===0||V(w-k,8)===0,O=Math.floor((w+k)/8)*5+Math.floor((w-k)/8)*11,R=1-(k-e)/(o-e),j;
W<.8?j="#3a2c48":W<2.4?j=V(k,6)===0?"#3a2c48":l[V(Math.floor(k/6)+y,4)]:W<3.2?j="#5a4a68":A?j="#a88c78":j=P(h[Math.floor(E(O+y)*h.length)],"#ffffff",R*.3+(E(O*3)>.7?.25:0)),a.put(w,
k,j)}}i>16?a.art(t-3,n-2,$6,L6):a.rect(t-1,n-1,2,3,"#ffd45e"),a.block(t-i-6,o+1,i*2+12,4,Yi)},z6=(a,t,e)=>{a.part(o=>{for(let i=0;i<13;i++){let s=i<7?5:5-(i-6)*.8;o.rect(t-s,e+i,s,
1,i<6?"#d83a50":"#ffd45e"),o.rect(t,e+i,s+1,1,i<6?"#ffd45e":"#3f62d8")}},"#4a3448")},U6=(a,t,e)=>{let[o,i,s,r]=zt(Yi);a.part(n=>{for(let c=e;c<80;c++)for(let h=-5;h<=5;h++){let l=V(
h+5,3)===2;n.put(t+h,c,l?P(o,i,h<0?.55:.3):h<-3?s:h<-1?"#ffffff":h<2?i:h<4?P(i,o,.35):P(i,o,.62)),Math.abs(h-Math.sin(c/7+t)*4-Math.sin(c/2.7)*.8)<.5&&E(c+t)>.35&&n.put(t+h,c,P(i,"\
#9a7f96",.5))}}),a.block(t-6,e+5,13,2,ma),a.part(n=>{for(let c=0;c<6;c++){let h=6+c*0+(5-c)*.6;for(let l=-h;l<=h;l++)n.put(t+l,e-1+c,V(Math.round(l)+20,4)===0?"#9a6420":c<2?"#ffe08\
a":l<0?"#f0b840":"#c88a28")}for(let c of[-1,1])n.ell(t+c*8,e,2,2,c<0?"#ffe08a":ma)}),a.block(t-10,e-5,21,4,Yi),a.block(t-6,78,13,2,ma),a.block(t-7,80,15,3,Yi),a.block(t-9,83,19,4,P(
Yi,"#a08c90",.25))},K6=(a,t)=>{a.part(e=>{e.rect(t-1,47,3,8,ma),e.rect(t-1,47,1,8,"#ffe08a"),e.ell(t,55,2,1.6,"#c88a28");for(let o=-5;o<=5;o++)e.rect(t+o,48-(Math.abs(o)>3?1:0)+(Math.
abs(o)<2?1:0),1,1,o<0?"#ffe08a":ma);for(let o of[-5,0,5])e.rect(t+o-1,o?46:43,3,1,"#ffd45e");e.rect(t,44,1,5,ma);for(let o of[-5,0,5])e.rect(t+o,o?42:39,1,4,"#fff8e8"),e.rect(t+o+1,
o?42:39,1,4,"#dccdb8")})},V6=(a,t,e,o,i)=>{let[s,r,n]=zt(i);a.part(c=>{for(let h=-11;h<=11;h++){let l=o-(11-Math.abs(h))*-.1-Math.max(0,9-Math.abs(Math.abs(h)-11)*1)*0+Math.abs(h)/
11*7-7,f=Math.sin(h*.62+.6);for(let k=0;k<l;k++){let d=Math.abs(h)>9||k>l-3;c.put(t+h,e+k,d?f>.3?"#ffe08a":f>-.5?"#e8ac3a":"#b47820":f>.45?n:f>-.45?r:P(r,s,.6))}}}),a.art(t-6,e+Math.
round(o*.1)+1,["g.....g.....g","gg...ggg...gg","ggg.ggggg.ggg","ggggggggggggg","gwggggwggggwg","ggggggggggggg",".ddddddddddd.",".............",".ggggggggggg."],{g:"#ffd45e",w:"#fff\
8dc",d:"#c88a28"});for(let c of[.5,.72])for(let h of[-5,0,5])a.art(t+h-1,e+Math.round(o*c),[".g.","ggg",".g."],{g:P("#ffd45e",i,.25)});a.part(c=>{c.rect(t-14,e-2,29,2,ma),c.rect(t-
14,e-2,29,1,"#ffe08a");for(let h of[-15,15])c.ell(t+h,e-1,1.6,1.6,"#ffd45e")})},Q6=(a,t)=>{let e="#a4b0c8",[o,i,s,r]=zt(e);fe(a,t,92,26),a.block(t-11,86,22,6,P(Yi,"#a08c90",.3)),a.
block(t+11,34,1,52,"#8a5a38"),a.part(n=>n.art(t+6,24,[".....e....",".....e....",".....e....",".....ed...","....eedb..","e...ee.dbb","dd..ee.ddb",".dddeedddb","..d.ee.ddb","....ee.d\
bb",".....e.bb.",".....e...."],{a:o,b:i,d:s,e:r}));for(let n of[-1,1])a.part(c=>{let h=t+n*4-2;c.rect(h,74,5,10,i),c.rect(h,74,1,10,r),c.rect(h+4,74,1,10,o),c.rect(h-1,76,6,3,s),c.
rect(h,79,5,1,o),c.rect(h-(n<0?2:0),83,7,3,s),c.rect(h-(n<0?2:0),85,7,1,o)});a.oy+=9,a.part(n=>{for(let c=0;c<7;c++){let h=6+c*.45;n.rect(t-h,61+c,h*2+1,1,c%3===2?o:i),n.rect(t-h,61+
c,2,1,s)}for(let c=0;c<16;c++){let h=c<9?8:8-(c-8)*.35;for(let l=-h;l<=h;l++)n.put(t+l,45+c,l<-h+2?s:Math.abs(l)<.6?r:l<0?P(i,s,.4):l>h-2?o:i)}n.rect(t-6,59,13,2,"#8a4a30"),n.rect(
t-1,59,3,2,"#ffd45e");for(let c of[-5,5])n.put(t+c,48,"#ffd45e")}),a.part(n=>{n.ell(t-10,48,3.6,3.6,s),n.ell(t-9,49.5,2.6,2.2,i),n.rect(t-12,52,4,12,i),n.rect(t-12,52,1,12,r),n.rect(
t-12,57,4,1,o),n.rect(t-12,63,5,3,s)}),a.part(n=>{n.ell(t+10,48,3.6,3.6,i),n.ell(t+9,47,2,1.6,s),n.rect(t+9,52,4,7,i),n.rect(t+12,52,1,7,o),n.rect(t+8,58,5,4,s),n.rect(t+8,61,5,1,o)}),
a.part(n=>{for(let c=0;c<11;c++){let h=28-Math.sin(c/10*Math.PI*.8)*5+c*.5;n.rect(t-1-c,h,2,4-Math.abs(c-6)*.25,c%3===2?"#e8566a":"#c8283e")}}),a.part(n=>{n.ell(t,37,6,7,i),n.ell(t-
1.6,35,3.6,4.4,s),n.rect(t-3,31,2,2,r),n.rect(t-6,36,13,3,o),n.rect(t-5,37,11,1,"#20182c"),n.rect(t-6,35,13,1,r);for(let c of[-3,0,3])for(let h of[40,42])n.put(t+c,h,"#3a3450");n.rect(
t-5,44,11,2,s),n.rect(t,30,1,5,"#ffd45e")}),a.oy-=9},X6=(a,t,e)=>{let[o,i,s]=zt(pr);a.part(r=>{for(let n=e+8;n<80;n++)for(let c=-21;c<=21;c++){let h=Math.sin(c*.72);r.put(t+c,n,P(J4,
"#141638",h>.4?.2:h>-.4?.36:.52))}});for(let r=e+14;r<78;r+=9)for(let n of[-15,15])a.art(t+n-1,r,["c.c","ccc"],{c:"#8a7ac0"});for(let r of[-1,1])a.part(n=>{for(let c=e+6;c<80;c++){
let h=c<56?(c-e)/(56-e):1-(c-56)/40,l=12-h*h*6;for(let f=0;f<l;f++){let k=Math.sin(f/l*9+.6);n.put(t+r*(23-f),c,k>.4?s:k>-.3?i:P(i,o,.7))}}n.rect(t+r*20-3,55,6,2,"#ffd45e"),n.rect(
t+r*17-1,57,2,5,ma)});a.part(r=>{for(let n=-25;n<=25;n++){let c=V(n+25,10),h=5+Math.sqrt(Math.max(0,25-(c-5)**2))*.6;for(let l=0;l<h;l++)r.put(t+n,e+3+l,l>h-2?"#ffd45e":c<3?s:c<7?i:
P(i,o,.6))}r.rect(t-26,e,53,4,ma),r.rect(t-26,e,53,1,"#ffe08a"),r.rect(t-26,e+3,53,1,"#9a6420");for(let n=-22;n<=22;n+=4)r.rect(t+n,e+1,2,1,"#fff0b8")});for(let r=-20;r<=20;r+=10)a.
art(t+r-1,e+12,["g","y","g"].map(n=>n+n),{g:ma,y:"#ffe08a"});for(let[r,n,c]of[[86,7,28],[80,6,23]]){a.block(t-c,r,c*2+1,n,Yi),a.rect(t-c+1,r+1,c*2-1,1,"#fff8ec"),a.rect(t-c,r+2,c*2+
1,1,"#b8a4a4");for(let h=-c+6;h<c;h+=11)a.rect(t+h,r+3,1,n-4,"#c4b2ae")}for(let[r,n]of[[80,6],[86,7]])for(let c=-12;c<=12;c++)for(let h=0;h<n;h++)a.put(t+c,r+h,Math.abs(c)>10?h<2?"\
#ffe08a":ma:h<2?s:h===2?o:i);a.part(r=>{for(let n=33;n<70;n++){let c=rl(n,26,11);for(let h=Math.ceil(-c);h<=c;h++){let l=c-Math.abs(h);r.put(t+h,n,l<1?h<0?"#ffe08a":"#b47820":l<2.6?
h<0?"#f0b840":ma:l<3.4?"#8a4a20":h<-3?s:h<4?i:P(i,o,.5))}}});for(let r=0;r<4;r++)for(let n=-1;n<=1;n++){let c=t+n*5+(r%2?2.5:0),h=42+r*5;Math.abs(c-t)>6||(a.put(c,h,"#ffd45e"),a.put(
c-1,h+1,o),a.put(c+1,h+1,o),a.put(c,h-1,P(i,o,.5)))}a.part(r=>{r.art(t-5,22,["g....g....g","gg..ggg..gg","ggg.ggg.ggg","ggggggggggg","gbggrrrggbg","ggggrrrgggg",".ddddddddd."],{g:"\
#ffd45e",r:"#ff5a6e",b:"#6ac8ff",d:"#b47820"});for(let n of[-1,1])r.ell(t+n*11,37,1.6,1.6,"#ffe08a")}),a.part(r=>{r.rect(t-11,62,23,5,i),r.rect(t-11,62,23,1,"#f08a90"),r.rect(t-10,
63,21,1,s),r.rect(t-12,67,25,3,ma),r.rect(t-12,67,25,1,"#ffe08a");for(let n=-10;n<=10;n+=5)r.rect(t+n,68,1,1,"#ff5a6e");for(let n of[-1,1])r.rect(t+n*10-1,70,3,9,n<0?"#f0b840":"#b4\
7820"),r.rect(t+n*10-2,77,5,2,"#ffd45e")});for(let r of[-1,1])a.part(n=>{n.rect(t+r*12-1,55,3,12,r<0?"#f0b840":"#b47820"),n.rect(t+r*12-2,53,5,2,"#ffe08a"),n.ell(t+r*12,51.5,2,2,r<
0?"#ffe08a":"#e8ac3a")})},Z6=(a,t,e)=>{a.part(o=>{o.rect(t-17,e,35,32,ma),o.rect(t-17,e,35,1,"#ffe08a"),o.rect(t-17,e,1,32,"#ffe08a"),o.rect(t-17,e+31,35,1,"#8a5a1c"),o.rect(t+17,e,
1,32,"#8a5a1c");for(let i=-15;i<17;i+=4)for(let s of[1,29])o.rect(t+i,e+s,2,1,"#fff0b8");for(let i=3;i<29;i+=4)for(let s of[-16,16])o.rect(t+s,e+i,1,2,"#fff0b8");o.rect(t-14,e+3,29,
26,"#7a4a20");for(let i=0;i<24;i++)for(let s=-13;s<=13;s++)o.put(t+s,e+4+i,Math.hypot(s+2,i-10)+me(t+s,e+i)*3<12?"#6a7a68":"#46564e")});for(let o=0;o<9;o++){let i=7+o*.6;a.rect(t-i,
e+19+o,i*2+1,1,o<3?"#fff4ec":pr),o<3&&a.put(t-4+o*4,e+20+o%2,tt)}a.rect(t-7,e+11,13,9,"#b07840"),a.rect(t-6,e+10,11,1,"#c89058"),a.rect(t-9,e+14,6,6,"#8a5a38"),a.rect(t-9,e+14,6,1,
"#a87048"),a.put(t-8,e+15,tt),a.rect(t-2,e+13,3,1,tt),a.put(t-1,e+14,tt),a.rect(t+4,e+9,2,3,"#8a5a38"),a.art(t-5,e+5,["g..g..g..","gg.g.gg..","ggggggg..","wwwwwwww."],{g:"#ffd45e",
w:"#fff4ec"})},J6=(a,t)=>{fe(a,t,92,30);for(let e=0;e<9;e++)a.line([[t-9+e*2,50+Math.abs(e-3)*.8],[t-7+e*2,86-e*3.6]],"#fff4d8");a.part(e=>{for(let o=0;o<42;o++)e.rect(t-13+(o>36,0),
47+o,3,1,V(o,7)===0?"#9a6420":"#f0b840");for(let o=0;o<42;o++)e.rect(t-13,47+o,1,1,"#ffe08a");for(let o=0;o<24;o++)e.rect(t-11+o,46+Math.sin(o/5.4)*4-o*.1,1,3,o<12?"#ffd45e":ma);for(let o=0;o<
36;o++)e.rect(t+12-o*.56,50+o,4,1,o%9===0?"#ffe08a":"#c88a28");e.ell(t-12,45,3,3,"#ffe08a"),e.ell(t-12,45,1.2,1.2,"#c88a28"),e.rect(t-15,87,18,4,"#c88a28"),e.rect(t-15,87,18,1,"#ff\
e08a")})},q6=(a,t,e)=>{for(let o=z;o<e-14;o++)a.put(t+(o%3===0?1:0),o,o%3?"#8a5a1c":"#ffd45e");a.part(o=>{o.ell(t,e-13,2,2,"#ffe08a"),o.rect(t-1,e-12,3,14,ma),o.rect(t-1,e-12,1,14,
"#ffe08a");for(let i=-16;i<=16;i++)o.rect(t+i,e+3-(i/16)**2*3,1,2,i<0?"#ffd45e":"#c88a28");o.ell(t,e+6,3,2.4,ma);for(let i of[-15,-9,0,9,15]){let s=e+(Math.abs(i)===9?2:0);o.rect(t+
i-1,s,3,1,"#ffe08a"),o.rect(t+i,s-4,1,4,"#fff8e8"),o.rect(t+i+1,s-4,1,4,"#dccdb8")}});for(let o of[-12,-6,0,6,12])a.art(t+o,e+7-Math.round((o/12)**2*2)+(o?0:3),["w","b","w"],{w:"#f\
fffff",b:"#a8dcf4"})};function q4(a,{up:t,down:e}={}){let o=Jt(a,t,e),i=Math.round(z*.62);F6(o);let s=Math.ceil((K-97)/da)+1;for(let h=-s;h<=s;h++){let l=97+h*da;if(!(l<$-50||l>K+50)){
if(h)h%2&&h!==1?V6(o,l,18+Math.round(z*.4),40-Math.round(z*.22),h%4===3||h%4===-1?pr:J4):h===-2?Z6(o,l,26+Math.round(z*.1)):h!==1&&W1(o,l,16+i,62,13,2);else{W1(o,l,8+i,71,21,3);for(let[
f,k]of[[-15,51],[15,51]])z6(o,l+f,k);o.art(l-4,50,["..r...r..",".rrr.rrr.","rrrrrrrrr","rwrrrrrrr",".rrrrrrr.","..rrrrr..","...rrr...","....r...."],{r:"#e8384e",w:"#ffc0c8"})}z<-100&&
h&&(h%2||h===-2)&&W1(o,l,z+18,z+18+Math.min(44,-z*.32),11,1)}}for(let h=-s;h<=s;h++)U6(o,97+da/2+h*da,z+11),K6(o,97+da/2+h*da);o.rect($,z,K-$,6,"#8a2438"),o.rect($,z,K-$,1,"#5a1830"),
o.rect($,z+5,K-$,1,"#ffe08a"),o.rect($,z+6,K-$,1,tt);for(let h=$-V($,8);h<K;h+=8)o.art(h,z+1,[".g..","ggg.",".g.."],{g:"#e8ac3a"});for(let[h,l]of _1())q6(o,h,l);for(let h=wr;h<Bt;h++){
let l=h-58,f=1500/l;for(let k=$;k<K;k++){let d=(k-97)*30/l/17+500.5,u=(Math.floor(d)+Math.floor(f/9))%2,w=d-Math.floor(d)<.045,p=E(Math.floor(k/3+h*2.3)*1.7+h)>.93,m=u?"#e8dac8":"#\
9c8494";o.put(k,h,w?P(m,"#5a4860",.3):p?P(m,u?"#b8a0a0":"#b8a0b0",.55):m)}}o.rect($,wr,K-$,1,"#4a3c50"),o.rect($,wr+1,K-$,1,"#c8b4a8");for(let h=wr+2;h<Bt;h++)for(let l=58;l<124;l++){
let f=l+(h-wr)*1.1-70,k=Math.floor(f/7);f>=0&&f<49&&V(f,7)>1&&me(l,h)>.2&&o.put(l,h,["#ff8a8a50","#ffe48a60","#8ac8ff50"][k%3])}X6(o,yr,9+Math.round(z*.3));for(let h=-s;h<=s;h++){let l=97+
h*da;if(h%2&&h!==1)Q6(o,l);else if(h&&h!==1&&h!==-2)J6(o,l);else if(h===-2){fe(o,l,92,44);for(let f of[-1,1])o.block(l+f*16-1,80,3,11,ma);o.block(l-20,76,41,5,pr),o.rect(l-19,76,39,
1,"#f08a90"),o.rect(l-20,81,41,1,"#ffd45e");for(let f=-14;f<=14;f+=7)o.put(l+f,78,"#ffd45e")}}let[r,n,c]=zt(pr);for(let h=93;h<102;h++)for(let l=$;l<K;l++){let f=h-93,k=V(l,12),d=E(
l*2.1+h*9.7);o.put(l,h,f===0||f===8?"#6a1428":f===1||f===7?k%3===0?"#b47820":f===1?"#ffd870":"#e0a030":Math.abs(k-6)+Math.abs(f-4)===2||k===6&&f===4?P("#ffd45e",pr,.3):d>.86?P(n,c,
.6):d<.14?P(n,r,.35):n)}for(let[h,l]of E1())V(h-97-da/2,da)===0&&o.glow(h,l-2,26,26,"#ffb85a",.34);for(let[h,l]of _1())o.glow(h,l-4,42,34,"#ffb85a",.36);return o.shade((h,l)=>Math.
max(0,(Math.abs(h-o.w/2)-o.w/2+26)/26)*.24+Math.max(0,1-(l-z)/26)*.22),o}var R1={};Wr(R1,{brink:()=>Hi,clouds:()=>ab,floors:()=>Dn,harbour:()=>sb,lantern:()=>cl,pond:()=>ib,rainforest:()=>ob,spring:()=>eb,steam:()=>B1,street:()=>rb,waterfall:()=>nl});var tb=a=>a;function Ta(a,{tops:t,base:e,to:o,c:i,seed:s=1,snow:r="#ffffff",cap:n=.42,haze:c,at:h=tb,jag:l=4,cool:f="#4a5a94"}){let k=[P(i,f,.62),P(i,f,.36),i,P(i,"#fff4e0",.24),P(
i,"#fff8ec",.46)].map(w=>h(w)),d=r&&[P(r,f,.5),P(r,f,.3),P(r,i,.2),r,r].map(w=>h(w)),u=c&&h(c[0]);for(let w=$;w<K;w++){let p=null;for(let x of t){let v=x[1]-Math.abs(w-x[0])/x[2]-Ht(
w,s+2,6)*l-E(w+s)*.8;(!p||v>p[0])&&(p=[v,x])}let[m,[y,b,g]]=p,M=Math.round(e-m);for(let x=M;x<o;x++){let v=x-(e-b),W=w-y-(Ht(v,s+y,9)-.5)*v*.34,A=W<0?-1:1,O=Math.abs(W)-v*g*.52+Ht(
v,s+5,13)*7,R=s+y*.13+A,j=na(O+1.6,R,5.5)-na(O-1.6,R,5.5)+(na(O*2+v*.6,R+4,3.4)-.5)*.3,F=-A*.34+j*A*-.9+(me(w,x)-.5)*.12,N=F>.62?4:F>.24?3:F>-.12?2:F>-.5?1:0,C=b*n*(.72+na(O,R+9,4)*
.75)-(j*A>.18?3:0),_=d&&v<C&&!(v>5&&N===0&&E(w*1.7+x*3.1)>.45)?d[N]:k[N];x===M&&(_=d&&v<C?d[3]:k[4]),c&&x>c[1]&&(x-c[1])/(o-c[1])+(me(w,x)-.5)*.35>.5&&(_=P(_,u,.42)),a.put(w,x,_)}}}
var Bo=(a,t,e,o=1)=>{let i=[];for(let s=Math.floor($/e)-1;s*e<K+e;s++)i.push([s*e+(E(s+a)-.5)*e*.6,t*(.62+E(s*3+a)*.55),o*(.85+E(s*7+a)*.5)]);return i},j1=(a,t,e,o,i,s)=>{let r=[],
n=Math.max(1,Math.min(e,102)-t);for(let c=0;t+c*n<e;c++)for(let h=0;h<Ce(a);h++){let l=h+c*1e3,f=t+(c+E(l*5.3+o+9))*n;f<=e&&r.push([Fe(E(l*3.7+o)),f,l])}for(let[c,h,l]of r.sort((f,k)=>f[1]-
k[1]))i?.(c,h)||s(Math.round(c),Math.round(h),Math.min(1,(h-t)/n),E(l*7.1+o))};function _a(a,t,e,o,[i,s,r],{seed:n=1,skip:c}={}){j1(t,e,o,n,c,(h,l,f,k)=>{let d=3+Math.round(f*2+k*1.4);
a.rect(h,l+1,d-1,1,i);for(let u=0;u<d;u++){let w=2+Math.round((1.4+f*2.2)*(1-Math.abs(u/(d-1)-.5))+E(u+k*90)*1.2),p=u<d/3?-1:u>d*2/3-.4?1:0;for(let m=0;m<w;m++)a.put(h+u+(m===w-1&&
w>2?p:0),l-m,m===w-1?r:m?s:i)}})}function Ro(a,t,e,o,i,s,{seed:r=1,skip:n,long:c=9}={}){j1(t,e,o,r,n,(h,l,f,k)=>{let d=Math.round(c*(.6+f*.7+k*.6));for(let u=0;u<d;u++){let w=u/(d-
1)*2-1,p=Math.round(w*w*1.6);n?.(h+u,l+p)||(a.put(h+u,l+p,i),Math.abs(w)<.8&&a.put(h+u,l+p+1,s))}})}function Co(a,t,e,o,i,{seed:s=1,skip:r}={}){let[n,c,h,l]=zt(i);j1(t,e,o,s,r,(f,k,d,u)=>{
let w=u>.6?4:u>.25?3:2;a.rect(f,k+1,w+1,1,P(n,tt,.3)+"90"),w>2&&a.rect(f+1,k-1,w-2,1,l),a.rect(f,k,w,1,c),a.put(f,k,h),a.put(f+w-1,k,n)})}function Tn(a,t,e,o,i,s,{seed:r=1,foot:n="\
#a89a92"}={}){let[c,h,l]=zt(s);a.block(t,e,o,i,s);for(let p=0;p<i;p++)for(let m=0;m<o;m++){let y=E((t+m)*2.3+(e+p)*7.9+r);a.put(t+m,e+p,p<1?P(c,h,.35):p<2?P(c,h,.7):m>o*.82?P(c,h,y>
.85?.45:.66):y>.93?P(c,h,.7):y<.12||m<1?l:h)}let f=t+2+Math.floor(E(r+4)*(o-9)),k=e+3+Math.floor(E(r+8)*Math.max(1,i-9));a.rect(f,k,4,1,P("#b8604a",s,.35)),a.rect(f+1,k+1,4,1,P("#9\
c4c3e",s,.35));let[d,u,w]=zt(n);for(let p=0;p<o;p++){let m=Math.floor((t+p)/3);a.put(t+p,e+i-2,(t+p)%3===0?d:E(m+r)>.5?w:u),a.put(t+p,e+i-1,(t+p+1)%3===0?d:u)}}var Io=(a,t,e,[o,i],s=.87)=>{
for(let r=t;r<Bt;r++)for(let n=$;n<K;n++){let c=(r-t)/26+(me(n,r)-.5)*.14,h=E(Math.floor((n+r*9)/(4+(r-t+4)*.22))+r*19);a.put(n,r,r===t?o:h>s?c<.4?o:i:e[Math.min(e.length-1,Math.max(
0,Math.floor(c*e.length)))])}},xs=(a,t,e,o,i=5)=>{for(let s=e;s<Bt;s++){let r=i+(s-e)*.5;for(let n=-r;n<=r;n++)E(Math.floor((n+s*5)/4)+s*7)>.35+Math.abs(n)/r*.6&&a.put(t+n,s,o)}},Gn=(a,t,[
e,o])=>{for(let[i,s,r]of t)a.rect(i,s,r,1,e),a.rect(i+4,s+1,r*.7,1,o)},t3=(a,t,e,o,i,s,r,n,c=4,h=5)=>{for(let l=e+3;l<e+i-2;l+=h)for(let f=t+2;f<t+o-2;f+=c){let k=E(f*1.3+l*7.7+n);
k>.42&&a.rect(f,l,2,h>4?3:2,k>.7?s:P(s,r,.6))}};var B1=(a,t,e,o,i,s="#fff4f0",r=0)=>{for(let n=0;n<o;n++){let c=n/o,h=Math.round(Math.sin(Math.min(1,c*1.15)*Math.PI)*2.6*(.7+.3*Math.sin(n/3+i-r/4))),l=Math.round(t+Math.sin(n/5.5+
i-r/7)*(1+c*4)),f=c<.35?"9c":c<.7?"74":"44";a.rect(l-h,e-n,h*2+1,1,s+f),h>1&&a.rect(l-h+1,e-n,h,1,s+"50")}};function eb(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#3d3a7c","#5a4590",
"#80529b","#aa649c","#d57d92","#f29d86","#fbc08d","#ffdfa8"],72),Pe(o,16,26,["#ffffff","#c9b6ea","#9486c8"],4),ne(o,128,50,9,"#ffe9b0"),ne(o,128,50,7,"#fff6d8");for(let[h,l,f]of[[20,
36,34],[92,24,26],[140,42,40],[58,46,30]])o.rect(h,l,f,1,"#f6b0a4"),o.rect(h+4,l-1,f*.6,1,"#ffd0b4"),o.rect(h-6,l+1,f*.7,1,"#c97a9a");Ye(o,["#e8a8b8","#c98cb4","#a074ac","#7c5c9c"]);
let i=26+Math.round(z*.32);Ta(o,{tops:[[92,78-i,1.55]],base:78,to:78,c:"#8a6ab0",cool:"#3f3478",snow:"#ffe6dc",cap:.4,seed:6,jag:2,haze:["#e0a0b8",56]});for(let[h,l,f,k,d,u]of[[4,66,
12,34,"#8a6aa2","#c98fae"],[9,72,11,22,"#66538c","#a679a4"]])for(let w=$;w<K;w++){let p=Math.round(l-Ht(w,h,k)*f);for(let m=p;m<80;m++){let y=(m-p)/(80-p);o.put(w,m,m===p?P(d,"#ffd\
0c0",.35):y+(me(w,m)-.5)*.2>.62?u:d)}}for(let h=Math.floor($/6)-1;h*6<K+6;h++){let l=h*6+Math.round(E(h+9)*3),f=9+Math.round(E(h*3+2)*8);for(let k=0;k<f;k++){let d=Math.round(k%4*.5+
k*.24);o.rect(l-d,80-f+k,d*2+1,1,"#3d3564"),o.rect(l+1,80-f+k,d,1,"#544880")}}let s=142,r=Math.min(K,232);a&&Tc(o,262,84,60-z*.4,22-z*.1,"#d8502f",{seed:6,bark:"#5a3a38",ink:"#2a1a\
28"}),o.wood(s,46,r-s,34,"#6e4433",0);for(let h=s;h<r;h+=13)o.rect(h,46,2,34,"#472b28");for(let h of[s+4,s+17,s+58,s+71])if(!(h>r-8)){o.rect(h,52,9,17,"#ffdf9a"),o.rect(h,52,9,5,"#\
fff2c4"),o.rect(h+4,52,1,17,"#8a5638");for(let l of[57,63])o.rect(h,l,9,1,"#8a5638")}o.rect(s+30,50,22,30,"#2f1f2a"),o.rect(s+32,58,18,22,"#ffc673");for(let h=0;h<4;h++)o.rect(s+30+
h*5.5,51,5,13,h%2?"#2f5d8e":"#356aa0"),o.rect(s+30+h*5.5,51,1,13,"#5b93c4");o.art(s+38,53,[".w..w.w","w..w..w",".w..w.w",".......","w.....w",".wwwww."],{w:"#fff4dc"}),o.part(h=>{for(let l=0;l<
13;l++){let f=s-12+Math.round(18*(1-((l+1)/13)**1.8));for(let k=f;k<Math.min(K,248-(f-s));k++)h.put(k,34+l,l>10?"#2a2440":(k+(l>>2)*2)%5===0?"#332d50":l%4===0?"#6a6796":"#4a4672")}}),
o.glow(s+14,62,34,26,"#ffb35a",.5),o.glow(s+41,70,28,24,"#ffb35a",.5);let n=-z*.42;for(let[h,l,f,k,d]of[[-104,66,25,"#f0a0c0",5],[-46,62,23,"#d8502f",9],[14,74,27,"#ee94b8",4]])h>$-
30&&Tc(o,h,80,l+n,f+n*.22,k,{seed:d,bark:"#5a3a44",flat:.66,ink:"#3a1f38"});for(let h=Math.floor($/4)*4;h<46;h+=4){let l=50+(h%8?1:0);o.rect(h,l,4,30,"#a8874a"),o.rect(h,l,1,30,"#e\
0c07a"),o.rect(h+3,l,1,30,"#6d5230");for(let f=l+7+V(h,3)*2;f<78;f+=11)o.rect(h,f,4,1,"#6d5230");o.rect(h,l-1,4,1,tt)}o.rect(46,50,1,30,tt);for(let h of[56,71]){o.rect($,h,46-$,2,"\
#7d5c34"),o.rect($,h,46-$,1,"#c49a5a");for(let l=2-Math.floor(a/8)*8;l<46;l+=8)o.rect(l,h-1,1,4,"#33242a")}Ee(o,78,26,"#6d5a6a");for(let h=78;h<91;h++)for(let l=20;l<176;l++)if(((l-
98)/78)**2+((h-84)/7)**2<1){let k=(h-77)/13;o.put(l,h,k<.3?"#3f8c96":k<.62?"#55aaa8":"#77c6b6"),E(Math.floor(l/5)+h*13)>.78&&o.put(l,h,"#a9e6cc"),Math.abs(l-128+Math.sin(h*2)*3)<6&&
h&1&&o.put(l,h,"#ffe3a8")}for(let h=89;h<Bt;h++)for(let l=$;l<K;l++){if(((l-98)/80)**2+((h-84)/8.5)**2<1)continue;let k=h<95?0:1,d=Math.floor((l+k*13)/24),u=P("#8a7280","#9d8490",E(
d+k*9)),w=V(l+k*13,24);o.put(l,h,w===0||h===95?"#5b4a5e":w===1||h===96?"#b79ca2":E(l*1.7+h*31)>.95?"#7c6674":u)}for(let[h,l,f,k,d]of[[22,88,17,9,"#77697e"],[39,91,13,6,"#8a7a8a"],[
55,92,14,6,"#74667a"],[146,92,15,7,"#80708a"],[131,93,13,5,"#6d6076"],[164,91,14,8,"#8a7a8a"],[181,88,16,10,"#74667a"]])Fa(o,h,l,f,k,d);let c=53;fe(o,c,97,20),o.block(c-6,93,13,4,"\
#8b8296"),o.block(c-2,81,5,12,"#7d7488"),o.block(c-5,78,11,3,"#968ca0"),o.block(c-4,69,9,9,"#7d7488"),o.rect(c-2,71,5,5,"#ffd774"),o.rect(c-1,72,3,3,"#fff4c0"),o.part(h=>[5,7,9].forEach(
(l,f)=>h.rect(c-l,66+f,l*2+1,1,f?"#756c82":"#a89fb2"))),o.block(c-1,62,3,3,"#968ca0"),o.glow(c,73,34,30,"#ffb04a",.65),fe(o,141,101,18),o.wood(134,92,14,9,"#b87c48"),o.rect(134,95,
14,1,"#ffd98a"),o.part(h=>{h.rect(135,89,9,4,"#fff4e4"),h.rect(135,91,9,1,"#e8a0a0")});for(let[h,l]of[[84,86],[76,90],[62,95],[18,96],[106,82],[150,87],[112,98],[30,99]])o.rect(h,l,
2,1,"#ffc4d8"),o.put(h,l+1,"#d87ca4");return o}function ab(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#15143f","#1d1c52","#292766","#38337b","#4e418f","#6d519e","#9365a8","#bd7fae"],
78),Pe(o,90,62,["#ffffff","#b9b4f0","#7a74c0"],8);for(let h=$;h<K;h++)for(let l=-9;l<9;l++){let f=46+z*.5-h*.2+l;E(h*3.3+l*17)>.9+Math.abs(l)*.011&&o.put(h,f,E(h+l)>.6?"#d8ccff":"#\
7f74c8")}let i=126,s=29+Math.round(z*.42);for(let[h,l]of[[27,"#8f86ff22"],[22,"#a79cff30"]])o.ell(i,s,h,h,l);for(let h=-15;h<=15;h++)for(let l=-15;l<=15;l++)if(l*l+h*h<=232){let f=Math.
hypot(l-3,h+3);o.put(i+l,s+h,f<9?"#fffbe6":f<15.4?"#fdeebc":"#ecd097")}for(let[h,l,f]of[[-5,-4,3],[4,5,4],[-7,6,2],[6,-7,2],[0,10,2]])ne(o,i+h,s+l,f,"#e8cd96"),ne(o,i+h+1,s+l+1,f-1,
"#f3dcab");let r=(h,l,f,k,d,u)=>{for(let w=Math.floor(($-k/2)/f);w*f<K+k/2;w++){let p=w*f+E(w+h)*f*.5,m=Math.min(1,Math.abs(p-122)/80);jw(o,p,l,k*(.8+E(w*3+h)*.5),d*(.4+m*.4+E(w*5+
h)*.4),u,h+w)}for(let w=$;w<K;w++)for(let p=l-2;p<92;p++)o.put(w,p,u[p-l>4+Ht(w,h,12)*4?3:2])};r(3,68,44,60,26-z*.34,["#a489c6","#7f6bb2","#64579f","#544c90"]),r(11,80,38,52,22-z*.08,
["#dcbce0","#b39cd4","#8d7fc0","#776bb0"]),qt(o,[[34,63,7],[24,69,6],[44,68,6],[14,71,4],[54,71,4]],["#f3e2f6","#cdbce6","#9b8fcc","#7269b0"],74),o.part(h=>{for(let l=30;l<62;l++){
let f=1+(l-30)/9;h.put(38-f,l,"#d8d4f0"),h.put(38+f,l,"#8f8ac0"),l%6===0?h.rect(38-f,l,f*2,1,"#b4aede"):h.put(38-f+l%6/6*f*2,l,"#8f8ac0")}}),o.block(35,45,5,3,"#8f8ac0");let n=(h,l,f)=>{
for(let k=-11;k<=11;k++)for(let d=-11;d<=11;d++){let u=(d+k*.62)/1.177,w=(k-d*.62)/1.177;(u/(l*.62))**2+(w/l)**2<=1&&h.put(28+d,44+k,typeof f=="function"?f(u/l,w/l):f)}};o.part(h=>{
n(h,10,"#ffffff"),n(h,8.7,(l,f)=>Math.abs(f)<.07||Math.abs(l)<.05?"#b4aede":l+f*.3>.22?"#efeafc":l+f*.3>-.2?"#cfc8ea":"#9d95cc")}),o.part(h=>{for(let l=0;l<9;l++)h.rect(20+l,36+l,2,
1,l<5?"#d8d4f0":"#6a639e");h.rect(18,34,4,4,"#5de0ff"),h.rect(18,34,2,2,"#d8f8ff")}),o.rect(38,27,1,3,tt),o.rect(37,25,3,3,"#ff5a6e"),o.glow(38,26,8,8,"#ff5a6e",.7),qt(o,[[38,66,6],
[30,67,5],[47,68,5],[22,69,4],[55,70,3]],["#fbf0fb","#dccdee","#aca0d6","#7d74b8"],73);let c=[];for(let h=0;h<(K-$)/10+2;h++)c.push([$+h*10-4,95+E(h+4)*3-Math.min(9,Math.abs($+h*10-
100)*.09),8+E(h+8)*3]);qt(o,c,["#ffffff","#e8dff8","#c1b4e4","#968ccb"],Bt);for(let h=92;h<Bt;h++)for(let l=$;l<K;l++){let f=(h-91)/13,k=Math.floor((h-90)/5),d=V(l+k*11+Ht(k*9,3,5)*
9,22)-11,u=(h-90-k*5)/5-(1-(d/11)**2)*.55,w=f*.5+u*.55+(me(l,h)-.5)*.22;o.put(l,h,w<.02?"#ffffff":w<.42?"#e8dff8":w<.72?"#d2c7ee":"#b9addf")}for(let h=0;h<Ce(20);h++)o.rect(Fe(E(h+
70)),94+E(h+80)*9,5+E(h)*9,1,h%2?"#ffffff":"#b9addf");return fe(o,134,96,14),o.block(130,91,9,5,"#5a5490"),o.block(133,77,3,14,"#8f8ac0"),o.part(h=>{h.ell(134,72,5,5,"#aef0ff"),h.ell(
133,71,3,3,"#f2fdff")}),o.glow(134,73,36,32,"#7fe0ff",.45),o}var hi=(a,t,e,o,i,s,r,n=0,c=0)=>a.part(h=>{let[l,f,k,d]=zt(r),u=Math.hypot(o,i),w=Math.ceil(u*1.6),p=-i/u,m=o/u;for(let y=0;y<=
w;y++){let b=y/w,g=t+o*b,M=e+i*b+n*b*b,x=Math.sin(Math.min(1,b*.94+.06)*Math.PI)**.75*s;for(let v=-x;v<=x;v+=.5){if(c&&Math.abs(v)>x*.45&&(y+Math.round(Math.abs(v)))%c<2)continue;let W=(y+
Math.round(Math.abs(v)*1.2))%7===0;h.put(g+p*v,M+m*v,W?v<0?f:l:v<-x*.55?k:v<0?P(f,k,.5):v>x*.6?l:f)}}for(let y=0;y<=w;y++)h.put(t+o*y/w,e+i*y/w+n*(y/w)**2,d)},"#10261f"),A1=(a,t,e,o)=>{
let[i,s,,r]=zt(o);a.part(n=>n.art(t-3,e-2,[".ee.bb.","eebebbb",".bbyba.","..byb..",".bb.ba."],{a:i,b:s,e:r,y:"#ffe27a"}),"#3a1538")},Hi=()=>25+Math.round(z*.5),nl=(a,t,e,o)=>{for(let i=e;i<
o;i++){let s=9+(i-e)*.05+Ht(i,4,12)*2,r=141+(Ht(i,3,26)-.5)*4;for(let n=Math.floor(r-s);n<=r+s;n++){let c=Math.abs(n-r)/s,h=Math.floor((n-r)/2),l=E(h*5.7+Math.floor((i-t*2+E(h)*23)/
11));a.put(n,i,c>.86?"#6fb4c4":l>.6?"#ffffff":l>.28?"#cdf2f4":"#93d6e2")}}};function ob(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#d9f2b0","#b9e4a4","#93d09a","#6fb98f","#559f82",
"#438a76"],90,z);let i=(n,c,h,l,f)=>{for(let k=$-6-V($,c);k<K+6;k+=c*(.7+E(k+n)*.7)){let d=h*(.7+E(k*2+n)*.6);for(let u=z;u<90;u++){let w=k+Math.sin(u/19+k)*1.6,p=d+Math.max(0,u-66)**
1.5*.035;if(o.rect(w-p,u,p*2,1,l),o.rect(w-p,u,Math.max(1,p*.5),1,P(l,"#e8ffc0",.18)),h>2)for(let m=Math.ceil(-p)+1;m<p;m++){let y=E(m*7+Math.floor((u+E(m+k)*9)/6)*3+k);y>.72&&o.put(
w+m,u,P(l,y>.9?"#a8e08a":"#1c4c48",y>.9?.4:.3))}}Ne(o,k,z+f+E(k+n)*8,17,P(l,"#5fc07a",.35),Math.floor(n+k),.62)}};i(3,25,1.6,"#7fbd92",10);for(let n=40;n<90;n++)for(let c=$;c<K;c++)
n>47+Ht(c,15,30)*14&&o.put(c,n,n>66+Ht(c,19,24)*10?"#b4e4b260":"#b4e4b240");i(8,34,2.8,"#4b8c74",3);for(let n=z;n<88;n++)for(let[c,h]of[[52,7],[70,4],[98,9]])for(let l=0;l<h+Math.max(
0,n)*.06;l++)o.put(c+l-n*.32,n,n<40?"#f4ffcf4c":n<66?"#f4ffcf36":"#f4ffcf1e");let s=Hi()+(74-Hi())*.45,r=n=>n<113?s+Ht(n,9,9)*5+Math.max(0,100-n)*2.2:Hi()-2+Ht(n,17,15)*8*(Math.abs(
n-141)<14?0:1);for(let n=82;n<K;n++){let c=Math.round(r(n)),h=3+na(n,2,3)*5;for(let l=c;l<90;l++)l<c+h?o.put(n,l,l===c?"#b4e87a":l<c+2?"#7cc463":"#4f9a55"):Qf(o,n,l,"#55776f",5);if(E(
n*1.3)>.8&&Math.abs(n-141)>13)for(let l=0;l<6+E(n)*14;l++)o.put(n+(l>5?1:0),c+h+l,l%3?"#4f9a55":"#8fd062")}nl(o,0,Hi(),84);for(let n=130;n<152;n++)o.rect(n,Hi()-1,1,2,n%5?"#e4faff":
"#a8dfe8");for(let n=80;n<92;n++)for(let c=70;c<K;c++){if(((c-146)/74)**2+((n-85)/6.4)**2>1&&c<146)continue;let h=(n-80)/12,l=E(Math.floor((c+n*5)/6)+n*17);o.put(c,n,l>.84?"#b8f0e4":
h<.35?"#2f8a90":h<.7?"#3fa39c":"#5cbcaa")}qt(o,[[128,83,4],[135,81,5],[142,82,6],[150,81,5],[156,83,4]],["#ffffff","#f0fcff","#cdeff4","#a5dce4"],87);for(let n=$;n<K;n++){let c=Math.
round(88+Ht(n,7,18)*3);for(let h=c;h<Bt;h++){let l=(h-c)/16+(me(n,h)-.5)*.3,f=E(n*3.1+h*13);o.put(n,h,h===c?"#b2e070":l<.28?"#6db554":l<.62?"#4b954c":"#357844"),f>.972&&o.rect(n,h,
2,1,f>.988?"#c8a050":"#8fd062")}E(n*1.9)>.6&&o.rect(n,c-1-E(n)*2,1,2,"#8fd062")}_a(o,40,91,Bt-2,["#2f6c42","#5aa84e","#a4dc6c"],{seed:5}),Co(o,8,92,Bt-2,"#8a9a8c",{seed:3}),fe(o,164,
98,44),o.part(n=>{for(let c=0;c<40;c++)for(let h=0;h<9;h++)n.put(143+c,89+h,h===0?"#a8d868":h===1?"#6fb050":(c*3+h*11)%17<2?"#4a3228":h<4?"#a5764c":h<7?"#835838":"#60402e");n.ell(183,
93,3,4.3,"#e0b880"),n.ell(183,93,1.6,2.6,"#a87848"),n.put(183,93,"#e0b880")});for(let[n,c]of[[150,0],[156,1]])o.part(h=>{h.rect(n,84+c,2,5-c,"#ffe8d0"),h.rect(n-2,82+c,6,2,"#ff7a5a"),
h.rect(n-1,81+c,4,1,"#ffb08a"),h.put(n,82+c,"#fff4e0")});for(let[n,c,h]of[[40,38,1],[58,26,4],[104,21,2],[116,30,6],[172,40,3],[$+6,44,5]])for(let l=z;l<c;l++){let f=n+Math.sin(l/9+
h)*2;if(o.put(f,l,"#1f4a38"),o.put(f+1,l,"#3f8a50"),V(l,5)===h%5){let k=l%2?1:-1;o.rect(f+(k>0?2:-3),l,3,2,"#5fb45a"),o.rect(f+(k>0?2:-3),l,3,1,"#96dc6e")}}return fe(o,24,98,46),hi(
o,22,97,-18,-34,8,"#2f8a58",6),hi(o,24,97,6,-46,9,"#3a9c5c",4,9),hi(o,26,97,28,-30,8,"#46ac5e",10),hi(o,20,98,-26,-14,6,"#46ac5e",8),hi(o,28,98,24,-10,5,"#2f8a58",8),A1(o,30,82,"#e\
86ac0"),A1(o,37,87,"#f08ad0"),A1(o,24,88,"#c85ad8"),hi(o,K+4,z+26,-36,6,8,"#2f8a58",14,8),hi(o,K+4,z+12,-46,4,8,"#3a9c5c",12),hi(o,$-4,z+6,40,4,8,"#3a9c5c",14,9),hi(o,$-4,z+18,26,4,
6,"#2f8a58",14),o}var S1=(a,t,e,o,i,s,r,n=0)=>{let[c,h,l]=zt(r);a.block(t+o*.68,e-i-13,5,12,"#a5685a"),a.rect(t+o*.68,e-i-10,5,1,"#7c4a44"),a.rect(t+o*.68,e-i-7,5,1,"#7c4a44"),Tn(a,
t,e-i,o,i,s,{seed:n+2}),a.part(k=>{for(let d=0;d<11;d++)for(let u=-3+(10-d)*.75;u<o+3-(10-d)*.75;u++)k.put(t+u,e-i-9+d,d%3===2||(Math.round(u)+d/3*2)%4<1?c:d<4?l:h)});let f=t+Math.
round(o*(n%2?.16:.62));a.part(k=>{k.rect(f,e-11,6,11,"#7a4a38"),k.rect(f,e-11,2,11,"#a86a4c")}),a.put(f+4,e-5,"#ffd45e");for(let k=t+3;k<t+o-6;k+=9)if(k+5<f-1||k>f+7){a.block(k,e-i+
5,5,5,"#8fd0ea"),a.rect(k+2,e-i+5,1,5,"#fff8e8"),a.rect(k-1,e-i+11,7,2,"#5aa84e");for(let d=0;d<3;d++)a.put(k+d*2+(n&1),e-i+10,d%2?"#ff7a8a":"#ffd45e")}};function ib(a,{up:t,down:e}={}){
let o=Jt(a,t,e);re(o,["#5cb4f0","#78c4f4","#98d5f7","#b9e4f8","#d9f1f4"],66);let i=["#ffffff","#ffffff","#e4f1fa","#c4e0f2"];Ye(o,i),qt(o,[[70,30,5],[79,27,7],[89,29,6],[97,32,4],[
62,33,3]],i,35),qt(o,[[150,25,4],[157,23,5],[165,25,4]],i,28);let s=(u,w,p,m,y)=>{for(let b=$;b<K;b++){let g=Math.round(w-Ht(b,u,m)*p);for(let M=g;M<84;M++)o.put(b,M,M===g?P(y,"#ff\
ffc0",.4):(b+(M-g)*3)%14===0?P(y,"#205030",.16):y)}};s(4,64,18,46,"#9fd492"),s(9,70,14,38,"#7cc274");for(let u=$;u<K;u+=11+E(u)*14)Ne(o,u,63-E(u+4)*3,4,"#4f9f62",u);let r=Math.round(
z*.2);o.block(110,42+r,9,28-r,"#e4dcd0"),o.rect(111,60+r,7,1,"#b8aca4"),o.part(u=>{for(let w=0;w<14;w++)u.rect(114-w*.45,28+r+w,1+w*.9,1,w%3===2?"#4a5a80":w*.45<1?"#8aa0c4":"#6a80a\
8")}),o.rect(114,23+r,1,5,tt),o.rect(113,24+r,3,1,tt),o.part(u=>u.ell(114,48+r,2.4,2.4,"#fff8e4")),o.put(114,47+r,tt),o.put(114,48+r,tt),o.put(115,48+r,tt);for(let u=55+r;u<66;u+=9)
for(let w of[112,116])o.rect(w,u,1,4,"#5a7aa0");if(a>24){o.part(u=>{let[w,p,m]=zt("#e8dcc8");for(let y=0;y<34;y++){let b=5+y*.13;for(let g=-b;g<=b;g++)u.put(-52+g,38+y,g<-b*.4?m:g>
b*.45?w:p)}for(let y=0;y<6;y++)u.rect(-54-y*.6,32+y,5+y*1.2,1,y>4?"#5a3a34":"#a8583c");u.rect(-54,62,5,10,"#7a4a38"),u.rect(-53,46,3,4,"#5aa0c8")});for(let[u,w]of[[1,-1],[-1,-1],[1,
1],[-1,1]])o.part(p=>{for(let m=3;m<17;m++)p.rect(-52+u*m,38+w*m,2,1,"#8a6a50"),m>5&&p.rect(-52+u*m+(u>0?2:-3),38+w*m,3,1,m%3?"#fff6e4":"#d0c0aa")});o.part(u=>u.ell(-52,38,1.4,1.4,
"#5a3a34"))}for(let u=0,w=128;w<K+6;u++,w+=37)S1(o,w,72,27,18-u%2*2,u%2?"#f2cf9c":"#f6ead6",u%2?"#c8603e":"#a8583c",u+1);S1(o,74,71,24,15,"#f2d8a8","#c8743e",0);for(let u=0,w=-30;w>
$-30;u++,w-=u===1?64:34)S1(o,w,72,27,17,u%2?"#f6ead6":"#f2cf9c","#b8603e",u);for(let u=$;u<K;u+=5)Ne(o,u,73+E(u)*1.5,4,"#4a9a52",u);Ee(o,74,30,"#79c25c");for(let u=74;u<Bt;u++)for(let w=$;w<
K;w++){let p=(u-74)/30+(me(w,u)-.5)*.16;o.put(w,u,p<.18?"#9ad868":p<.55?"#80c85c":p<.85?"#69b554":"#559f4c"),E(w*2.7+u*19)>.975&&o.rect(w,u-1,1,2,"#4a9448")}let n=(u,w)=>((u-92)/67)**
2+((w-84)/9.5)**2<1;_a(o,58,78,Bt-1,["#4a9448","#62b052","#c4ee84"],{seed:7,skip:n});for(let u=76;u<93;u++)for(let w=28;w<156;w++){let p=((w-92)/(62+Ht(u,3,5)*3))**2+((u-84)/7.4)**
2;if(p>=1)continue;let m=E(Math.floor((w+u*7)/6)+u*23),y=(u-77)/14;o.put(w,u,p>.86?u<84?"#8a6a48":"#d8c08a":m>.88?"#e4faff":y<.35?"#3f94cc":y<.7?"#58aedd":"#7cc8e8")}for(let[u,w]of[
[60,82],[73,87],[122,80],[134,85]])o.rect(u-3,w,7,2,"#3f8f4c"),o.rect(u-3,w,6,1,"#7cd068"),o.put(u+1,w+1,"#58aedd");o.art(71,84,[".w.w.","wpwpw",".pyp."],{w:"#ffffff",p:"#ffb0cc",y:"\
#ffe27a"});let c=(u,w,p,m)=>{for(let y=0;y<p;y++){let b=u+y*2.4,g=12+E(y+m)*11,M=(E(y+m+8)-.5)*5;o.line([[b,w],[b+M,w-g]],y%2?"#3f8a48":"#5fae50"),y%2===0&&(o.rect(b+M-1,w-g-5,2,6,
"#7a4a2e"),o.rect(b+M-1,w-g-5,1,6,"#b0764a"))}};c(41,90,8,3),c(140,87,6,11),fe(o,164,97,12),o.block(163,74,2,23,"#9a6a44"),o.block(152,55,25,21,"#fff8ea"),o.part(u=>{u.ell(164,65,8.4,
8.4,"#e03c36"),u.ell(164,65,6.4,6.4,"#ffffff")},"#e03c36"),o.art(158,60,["..kk........","okkk........","..kk........","..kk....kk..","..kkkkkkkk..","...kkkkkkk..","...kkkkkk...",".\
...kkkk....",".....k.k....","....oo.oo..."],{k:"#3a3444",o:"#f08a2c"});for(let u=-5;u<=5;u++)o.rect(164+u,65+u,1,1,"#e03c36");let h=24+Math.round(z*.42),l=13;fe(o,l,91,26),o.part(u=>{
let[w,p,m]=zt("#7a5a44");for(let y=h;y<91;y++){let b=3.4+Math.max(0,y-80)**1.6*.12+Math.max(0,h+12-y)*.2,g=l+Math.sin(y/13)*1.4;for(let M=-b;M<=b;M++)u.put(g+M,y,E(Math.round(M)*3+
Math.floor(y/7))>.72?w:M<-b*.3?m:M>b*.4?w:p)}},"#2c2020");let f=(u,w,p,m,y,b)=>{for(let g=0;g<u;g++){let M=g/(u-1)*2-1,x=l+M*w,v=p+M*M*13,W=v+m*(.62+E(g+b)*.5)-(1-Math.abs(M))*m*.32;
for(let A=Math.round(v);A<W;A++){let O=x+M*Math.min(6,(A-v)*.3)+Math.sin(A/9+g*2)*1.1;o.put(O,A,y[2]),V(A+g,3)<2&&o.rect(V(A+g,6)<3?O-1:O,A,2,1,y[A-v<m*.4?0:1])}o.put(x+M*6,Math.round(
W),y[1])}},k=40-z*.2;f(24,40,h-10,k,["#5a9c4c","#4a8a46","#3c763e"],3),Ne(o,l,h-7,32,"#7cbc52",5,.4),f(20,43,h-9,k+5,["#b4e47a","#8cc85c","#64a64c"],9);let d=8;fe(o,d+17,98,44);for(let u of[
d,d+32])o.block(u,78,2,20,"#5a5a6e");for(let u of[77,82])o.wood(d-3,u,40,3,"#b87a48");o.wood(d-4,88,42,4,"#c88850"),o.part(u=>{u.rect(d+17,83,11,2,"#f2c880"),u.rect(d+18,82,9,1,"#f\
be2a8"),u.rect(d+17,85,11,1,"#6fc05c"),u.rect(d+17,86,11,2,"#e8b468")});for(let[u,w,p]of[[118,97,"#ffffff"],[126,101,"#ffe27a"],[62,100,"#ffffff"],[148,100,"#ff9ab8"],[180,95,"#fff\
fff"],[76,96,"#ffe27a"]])o.rect(u-1,w,3,1,p),o.rect(u,w-1,1,3,p),o.put(u,w,"#f0a030");return o}var cl=()=>({x:151,y:27+Math.round(z*.42)});function sb(a,{up:t,down:e}={}){let o=Jt(
a,t,e);re(o,["#4a8fd8","#6aa8e4","#90c2ee","#b8d9f2","#e2e6e8","#fbe4c4","#ffd8a4"],64);let i=["#fffaf0","#fff0e0","#e0dcec","#b4c4e4"];Ye(o,i),qt(o,[[20,40,5],[30,36,8],[42,38,7],
[52,42,4],[10,43,4]],i,46),qt(o,[[104,29,4],[112,26,6],[121,28,5]],i,32);for(let c=$;c<K;c++){let h=Math.max(0,Ht(c,6,34)*13-2.5);for(let l=0;l<h;l++)o.put(c,63-l,l>h-2?"#b4cfe4":"\
#8fb2d4")}for(let c=64;c<Bt;c++)for(let h=$;h<K;h++){let l=(c-64)/26+(me(h,c)-.5)*.14,f=E(Math.floor((h+c*9)/(4+(c-60)*.22))+c*19);o.put(h,c,c===64?"#e8f0e8":f>.87?l<.4?"#a8daf0":"\
#6fc4e0":l<.25?"#4a98cc":l<.6?"#3480bc":l<.9?"#286aa8":"#1f5894")}o.ox-=38,o.part(c=>{c.poly([[84,64],[104,64],[100,70],[87,70]],"#3a6a5a"),c.rect(85,65,18,1,"#f2ead8"),c.rect(94,40,
1,24,"#7a4a34");for(let h=0;h<20;h++)c.rect(96,42+h,1+h*.42,1,h%6===5?"#c8503c":"#ec7a54"),h>4&&c.rect(93-h*.42,42+h,h*.42,1,"#fff2dc")}),o.rect(86,67,16,1,"#2a5046"),o.rect(88,69,
12,1,"#2a5046");for(let c of[89,93,97])o.put(c,66,"#f2ead8");for(let c of[9,14,19])o.rect(93-c*.42,42+c,c*.42,1,"#d8c8b8");o.rect(94,37,4,2,"#e8483c"),o.rect(82,71,24,1,"#cdeef8"),
o.ox+=38,a&&o.part(c=>{for(let h=0;h<9;h++)c.rect(-34-h*.4,62+h,3+h*.8,1,h>2&&h<6?"#ffffff":"#e2503e");c.rect(-40,71,15,2,"#a83a38"),c.rect(-33,59,1,3,"#ffe27a")});for(let c=120;c<
K;c++){let h=76-Math.sin(Math.min(1,(c-120)/28)*Math.PI*.5)*17+Ht(c,9,8)*5;for(let l=Math.round(h);l<90;l++){let f=l-h;f<3+na(c,4,3)*3?o.put(c,l,f<1?"#cdea8c":f<2?"#94c868":"#6ba65\
8"):Qf(o,c,l,l>86?"#55525f":"#8a7e86",3,14,9)}}for(let c=118;c<K;c++)E(c)>.25&&o.rect(c,89+(E(c*2)>.5?1:0),1,2,"#e8faff");let{x:s,y:r}=cl();o.part(c=>{for(let h=r+5;h<63;h++){let l=5+
(h-r-5)*(z<-30?.055:.08),f=V(Math.floor((62-h)/7),2)===1;for(let k=-l;k<=l;k++){let d=k/l,u=d<-.55?0:d<-.1?1:d<.5?2:3;c.put(s+k,h,(f?["#ff9478","#ee6050","#d8423e","#9c2a3a"]:["#ff\
ffff","#fbf4e8","#ece2d8","#bcb0c0"])[u])}}});for(let c=41-Math.floor((41-r-9)/14)*14;c<50;c+=14)o.block(s-1,c,3,4,"#3a4a70"),o.put(s-1,c,"#8fb0dc");o.block(s-2,53,5,9,"#3a5a80"),o.
put(s+1,58,"#ffd45e"),o.block(s-8,r+3,17,2,"#4a5474");for(let c=s-8;c<s+10;c+=4)o.rect(c,r,1,3,"#2c3450");o.rect(s-8,r-1,17,1,"#2c3450"),o.part(c=>{c.rect(s-4,r-4,9,7,"#ffe89a"),c.
rect(s-1,r-4,3,7,"#fffbe0"),c.rect(s-5,r-6,11,2,"#c43a3c"),c.rect(s-4,r-8,9,2,"#e25a4c"),c.rect(s-2,r-9,5,1,"#ff9478"),c.rect(s,r-12,1,3,"#4a5474")});let n=(c,h,l,f)=>{let[k,d,u]=zt(
f);o.block(c+h-8,38,5,9,"#a5685a"),Tn(o,c,50,h,13,l,{seed:c}),o.part(w=>{for(let p=0;p<9;p++)for(let m=-3+(8-p)*.6;m<h+3-(8-p)*.6;m++)w.put(c+m,42+p,p%3===2?k:V(Math.round(m)+p,5)?
p<3?u:d:k)});for(let w=c+4;w<c+h-12;w+=10)o.block(w,54,4,4,"#8fd0ea"),o.put(w,54,"#e4f8ff");o.block(c+h-8,54,5,9,"#3a6a86")};if(n(172,28,"#f6efe2","#6476a4"),a>24){n(220,32,"#f2cf9\
c","#b8603e");for(let c=201;c<218;c+=5)o.block(c,57,1,6,"#f4f0e4");o.rect(200,59,18,1,"#f4f0e4"),Tc(o,270,64,36,15,"#5aa04e",{seed:4})}for(let c=12-Math.ceil(a/34)*34;c<K;c+=34)o.wood(
c,80,5,24,"#7a5440"),o.rect(c,80,5,2,"#f4f0e4"),o.rect(c,82,5,1,"#a8a0a8");for(let c=90;c<Bt;c++)for(let h=$;h<K;h++){let l=97+(h-97)/(1+(c-90)*.02),f=Math.floor((l+400)/11),k=(l+400)%
11,d=P("#a87c58","#c09468",E(f));o.put(h,c,c===90?"#e0b88a":c>101?c===102?"#4a3038":"#6a4840":k<1?"#5f4038":k<2?"#d4ab7c":E(f*9+Math.floor(c/2)*5+Math.floor(l))>.93?"#8e6448":d),c===
92&&k>5&&k<6&&o.put(h,c,"#5f4038")}Ee(o,89,1,tt);for(let c=14-Math.ceil(a/34)*34;c<K;c+=34)for(let h=0;h<=34;h++){let l=84+Math.sin(h/34*Math.PI)*4;o.put(c+h,l,h%3?"#e4cc98":"#a888\
58"),o.put(c+h,l+1,"#6a4a40")}fe(o,32,98,40),o.wood(15,82,20,15,"#b8824e",5),o.wood(30,88,18,9,"#a06c42",4),o.art(33,83,["..bbb...b.",".bbbbb.bb.","bkbbbbbbb.",".wwwwb.bb.","..www.\
..b."],{b:"#6a9ac8",w:"#dceaf4",k:tt}),o.part(c=>{c.ell(22,76,6.4,6.4,"#fffaf0");for(let h=-7;h<=7;h++)for(let l=-7;l<=7;l++)l*l+h*h<=42&&(Math.abs(l)<2||Math.abs(h)<2)&&c.put(22+l,
76+h,"#e8503f")}),o.part(c=>c.ell(22,76,2.4,2.4,"#c8dcea")),o.ox+=17,fe(o,146,98,22),o.part(c=>{let h="#5f6a88";c.rect(145,78,3,19,h),c.rect(140,82,13,2,h),c.ell(146,76,3,3,h);for(let l=-9;l<=
9;l++)c.rect(146+l,97-l*l/13,1,3,h);c.rect(135,88,4,2,h),c.rect(154,88,4,2,h),c.rect(145,79,1,17,"#a4b0cc"),c.rect(140,82,13,1,"#a4b0cc")}),o.rect(146,76,1,1,"#c8dcea"),o.ox-=17,o.
ox+=9,fe(o,178,99,20);for(let c=0;c<3;c++)o.part(h=>{h.ell(178,96-c*3,8-c,2.4,"#dcc08a");for(let l=-7;l<8;l+=3)h.rect(178+l,96-c*3,1,2,"#a88858")});return o.ell(178,89.5,3.6,1,"#4a\
3038"),o.ox-=9,o}var Dn=a=>Math.round(-z/12*(.28+E(a+3)*.3))*12;function rb(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#1c2458","#26306c","#363e80","#504e94","#7a62a0","#ac7aa2","#\
dc9a9c"],78),Pe(o,46,44,["#ffffff","#b8c0f0","#7078b8"],31);for(let l=-6;l<=6;l++)for(let f=-6;f<=6;f++)f*f+l*l<=40&&(f-3)**2+(l+2)**2>28&&o.put(106+f,20+Math.round(z*.5)+l,"#fff0c\
8");Ee(o,78,9,"#3f3c78");for(let l=$-V($,23),f=0;l<K;f++,l+=15+Math.round(E(f+3)*9)){let k=20+E(f+2)*12-z*.5;o.rect(l,78-k,17,k,"#3f3c78");for(let d=0;d<8;d++)o.rect(l+8-d-1,70-k+d,
d*2+3,1,"#35326c");f%2&&o.rect(l+11,68-k,3,7,"#35326c");for(let d=82-k;d<72;d+=6)for(let u=3;u<14;u+=6)E(u+d+f)>.5&&o.rect(l+u,d,2,3,"#e8b070")}let i=(l,f,k,d,u,w,p)=>{let m=86-k,[
,,,y]=zt(d),b=l+f/2-.5;if(w===0&&(o.block(l+f-8,m-12,4,11,"#8a5a68"),o.part(O=>{let R=Math.ceil(f/2)+2;for(let j=0;j<R;j++)O.rect(b-j,m-R+j+1,j*2+1,1,j<2||j%3===2?P(u,"#fff0cf",.25):
u)})),w===1&&o.part(O=>{for(let R=0;R<4;R++)O.rect(l+R*3,m-3-R*3,f-R*6,4,R===3?y:d);for(let R=0;R<4;R++)O.rect(l+R*3,m-3-R*3,f-R*6,1,"#fff4e0")}),o.block(l,m,f,k,d),w===2){o.block(
l-1,m-3,f+2,3,u);for(let O=l;O<l+f;O+=3)o.rect(O,m-2,1,2,P(u,tt,.4))}let g=O=>E(p*9+O)>.28,M=Math.max(2,Math.floor((f-2)/9)),x=(f-M*5)/(M+1),v=0;for(let O=m+5;O<68;O+=12)for(let R=0;R<
M;R++){let j=Math.round(l+x+R*(5+x)),F=g(v++);o.block(j,O,5,7,F?"#ffcf74":"#4a5a94"),o.rect(j,O,5,2,F?"#fff0b8":"#6f84bc"),o.rect(j+2,O,1,7,"#fff4e0"),o.rect(j,O+3,5,1,"#fff4e0"),o.
rect(j-1,O+8,7,1,"#fff4e0"),F&&o.glow(j+2,O+4,9,9,"#ffb85a",.5)}let W=Math.round(l+x),A=Math.round(l+f-x-8);if(o.part(O=>{O.rect(W,73,6,13,P(u,"#2a4a80",.35)),O.rect(W,73,6,3,"#ffd\
884"),O.rect(W,73,1,13,P(u,"#fff0cf",.4))}),o.put(W+4,80,"#ffe27a"),f>20){o.block(A,74,8,8,"#ffcf74"),o.rect(A,74,8,2,"#fff0b8"),o.rect(A+4,74,1,8,"#fff4e0"),o.part(O=>{for(let R=-1;R<
9;R++)O.rect(A+R,71,1,3+(Math.floor((R+1)/2)%2?0:1),Math.floor((R+1)/2)%2?"#fff4e0":"#e0584a")}),o.rect(A-1,83,10,2,"#4a8a5c");for(let O=0;O<4;O++)o.put(A+O*2.5,82,O%2?"#ff8fb0":"#\
ffe27a");o.glow(A+4,79,16,13,"#ffb85a",.45)}},s=[[25,38,"#c86a6a","#5a3a68",0],[23,46,"#5f8aa8","#e8dcc8",1],[28,34,"#e0a868","#8a4a4c",0],[22,42,"#8a6aa8","#e4d4d0",2],[26,36,"#6a\
9a84","#a85a50",0],[24,47,"#d8867a","#f0e0d0",1],[27,38,"#7484b8","#4a3a6c",0]],r=s.reduce((l,f)=>l+f[0]+1,0);for(let l=-2-Math.ceil(a/r);l<=2+Math.ceil(a/r);l++){let f=4+l*r;s.forEach(
([k,d,u,w,p],m)=>{f+k+6>$&&f-6<K&&i(f,k,d+Dn(m),u,w,p,m+1),f+=k+1})}Ee(o,86,5,"#8a7f9c"),Ee(o,86,1,"#b4a8c0");for(let l=$-V($,12);l<K;l+=12)o.rect(l,87,1,4,"#665c80");Ee(o,91,2,"#c\
0b4c8"),Ee(o,92,1,"#574e74");for(let l=93;l<Bt;l++)for(let f=$;f<K;f++){let k=Math.floor((l-93)/4),d=V(f+k*4,8),u=(l-93)%4,w=E(Math.floor((f+k*4)/8)*5+k*11);o.put(f,l,d===7||u===3?
"#3c3660":u===0&&d>0&&d<6?"#8a80a8":P("#5f5684","#736a98",w))}let n=l=>{fe(o,l,97,12),o.block(l-3,94,7,3,"#3a3c5c"),o.block(l,50,1,44,"#4a4e74"),o.block(l-1,70,3,2,"#5a5f88"),o.part(
f=>{f.rect(l-3,40,7,9,"#ffd874"),f.rect(l-1,41,3,7,"#fffbe0"),f.rect(l-4,38,9,2,"#4a4e74"),f.rect(l-2,36,5,2,"#4a4e74"),f.rect(l-3,49,7,1,"#4a4e74")}),o.glow(l,45,26,26,"#ffc060",.5,
9),o.glow(l,97,36,7,"#ffc060",.45)};n(148);for(let l=18;l>$;l-=130)l<0&&n(l);fe(o,172,98,18),o.block(169,92,6,6,"#7a2f44"),o.part(l=>{let[f,k,d,u]=zt("#e0483f");for(let w=0;w<19;w++){
let p=w<4?3+w:7;l.rect(172-p,73+w,p*2+1,1,k),l.rect(172-p,73+w,2,1,d),l.rect(172+p-1,73+w,2,1,f),w<2&&l.rect(172-p+1,73+w,p,1,u)}}),o.rect(168,80,9,2,tt),o.rect(168,82,9,1,"#ff9a86"),
o.rect(169,85,7,4,"#fff4e0"),o.rect(170,86,5,1,"#a89cb8"),fe(o,30,98,26),o.block(29,78,2,11,"#6a4648"),Ne(o,30,68,9,"#3f8a70",6),o.wood(22,88,17,9,"#a8705a",3);for(let[l,f]of[[25,66],
[33,70],[30,62],[36,64],[27,72]])o.rect(l,f,1,1,"#ffe27a");let c=l=>o.part(f=>{for(let k=0;k<40;k++)f.put(l+Math.cos(k/40*6.283)*6,90+Math.sin(k/40*6.283)*6,"#c4bcd4")});c(52),c(70);
let h="#5ad0c0";return o.part(l=>{l.line([[52,90],[57,81],[67,81],[61,90],[52,90]],h),l.line([[57,81],[61,90]],h),l.line([[66,77],[70,90]],h),l.rect(54,79,5,2,"#7a4a3a"),l.rect(63,
76,5,1,"#e8e0f0")}),o}var Pn=(a,t,e,o,i,s,r=0)=>{let[n,c,h]=zt(s);for(let l=0;l<i;l++)for(let f=0;f<o;f++){let k=Math.floor(l/4),d=V(t+f+k%2*4,8),u=E(Math.floor((t+f+k%2*4)/8)*3+k*7+r);a.put(t+f,e+l,l%4===
3||d===7?P(n,"#c8a894",.42):l%4===0?P(c,h,.75):u>.7?P(c,h,.42):u<.25?P(c,n,.4):c)}},nb="#aeb8ca",cb="#d8a868",a3="#f4b730",mr=()=>27+Math.round(z*.55),e3=(a,t,e,o,i,s)=>a.part(r=>{
let[n,c,,h]=zt(a3);for(let l=0;l<o;l++){let f=V(l,i*2)<i?V(l,i*2):i*2-V(l,i*2),k=(d,u)=>s?r.put(t+d,e+l,u):r.put(t+l,e+d,u);if(k(f,P(n,c,.5)),k(0,h),k(i,n),l%(i*2)===0)for(let d=1;d<
i;d++)k(d,c)}},"#5a4030"),C1=(a,t,e,o,i)=>{a.block(t,e,o,i,nb,"#3a4054")},lb=(a,t,e,o,i,s)=>{fe(a,t+o/2,e,o+6),a.part(r=>{r.rect(t,e-4,o,1,"#e0b47c");for(let n=0;n<3;n++)r.rect(t+1+
n*(o-4)/2,e-3,3,2,"#a87a4c");r.rect(t,e-1,o,1,"#c89860")}),a.part(r=>Pn(r,t+1,e-5-i*4+1,o-2,i*4,"#cc5c3c",s));for(let r of[.28,.7])a.rect(t+o*r,e-4-i*4,1,i*4,"#f0ead8")},I1={x:160,
y:74,lean:.62},N1=(a,t)=>{let{x:e,y:o,lean:i}=I1,[s,r]=[Math.cos(i),Math.sin(i)];for(let n=-19;n<=19;n++)for(let c=-19;c<=19;c++){let h=-c*r*1-n*s,l=c*s-n*r,f=h<-4?11.6*Math.sqrt(Math.
max(0,1-((h+4)/9.5)**2)*.72+.28):h<3?11.6:11.6-(h-3)*.52;if(h<-12||h>14||Math.abs(l)>f)continue;let k=t(h,l/f);k&&a.put(e+c,o+n,k)}},hb=a=>{let{x:t,y:e}=I1,[o,i,s,r]=zt("#f0842a"),
n="#4c5a78";fe(a,t+1,98,44),a.line([[t+3,e+4],[t+9,96]],tt),a.part(f=>{for(let k=0;k<20;k++)f.rect(t+6+k*.42,e+4+k,3,1,zt(n)[0])}),a.part(f=>N1(f,(k,d)=>k>12.4?"#fbb060":k>-3.4&&k<
.6?Math.abs(k+1.4)<1?"#54505e":V(Math.floor(d*9),2)?"#8a8894":"#34303e":d<-.72?s:d<-.38?r:d<.02?s:d<.55?i:o));let{lean:c}=I1,h=t-Math.sin(c)*14,l=e-Math.cos(c)*14;a.part(f=>{for(let k=-6;k<=
6;k++)for(let d=-7;d<=7;d++){let u=-d*Math.sin(c)-k*Math.cos(c),w=d*Math.cos(c)-k*Math.sin(c),p=(w/6.2)**2+(u/2.6)**2;p<=1&&f.put(h+d,l+k,p>.62?"#ffc888":u<-.4?"#b4aca6":"#3a3240")}}),
a.part(f=>{let[k,d,u]=zt(n);for(let w=0;w<20;w++)f.rect(t-1-w*.55,e+2+w,3,1,d),f.rect(t-1-w*.55,e+2+w,1,1,u),f.rect(t+w*.36,e+2+w,3,1,k);f.rect(t-15,93,34,2,d),f.rect(t-15,93,34,1,
u),f.rect(t+15,95,3,3,k),f.ell(t+.5,e+1,3,3,d),f.ell(t+.5,e+1,1.2,1.2,"#d8dcea")}),a.block(t+12,e+9,9,8,"#3f8a78");for(let f of[11,13])a.rect(t+14,e+f,5,1,"#1f4a48");a.part(f=>{f.ell(
t-11,93,5,5,"#3a3444"),f.ell(t-11,93,3,3,"#c4ccd8"),f.ell(t-11,93,1,1,"#54586c")}),a.put(t-13,89,"#6a6478")};function o3(a,{up:t,down:e}={}){let o=Jt(a,t,e),i=mr();re(o,["#6cb8ec",
"#8ac8f0","#a8d8f4","#c8e6f4","#e8f0ea","#fbeccc"],74);let s=["#ffffff","#ffffff","#e6f0f8","#c8deee"];Ye(o,s),qt(o,[[72,40,4],[80,37,6],[89,39,5],[96,41,3]],s,43);for(let[k,d,u,w]of[
[3,"#b4d0e6","#c8deee",20],[8,"#98b8d6","#b8d2e8",12]])for(let p=$-V($,15)-15,m=Math.floor(p/15);p<K;m++,p+=15){let y=Math.round(9+E(m+k)*w),b=12+Math.round(E(m*3+k)*5),g=Math.floor(
E(m*7+k)*3);if(o.rect(p,78-y,b,y,d),o.rect(p,78-y,1,y,u),g)for(let M=0;M<(g>1?5:2);M++)o.rect(p+M*(g>1?1.3:2),77-y-M,b-M*(g>1?2.6:4),1,d);for(let M=81-y;M<74;M+=4)for(let x=2;x<b-2;x+=
3)E(m*5+M+x)>.25&&o.rect(p+x,M,1,2,u)}let r=46-Math.max(0,Math.floor(-z/22))*13;for(let k=72;k>=r;k-=13){for(let d of[44,57,70])o.rect(d,k-10,3,12,"#a4aec2"),o.rect(d,k-10,1,12,"#c\
cd4e2");o.rect(42,k-13,33,3,"#b4bdce"),o.rect(42,k-13,33,1,"#dce2ec"),o.rect(42,k-11,33,1,"#8690a8");for(let d=46;d<74;d+=5)o.put(d,k-12,"#8f99b0");for(let d of[44,57,70])for(let u of[
7,3])o.rect(d+1,k-u,2,1,"#8690a8");for(let d of[50,53,63,66])o.rect(d,k-10,1,10,"#a8a0a4"),o.rect(d-1,k-10,3,1,"#c8c4c8");if(k>r)for(let d=47;d<70;d++)for(let u=0;u<4;u++)(d+u)%2&&
(d<57||d>59)&&o.put(d,k-4+u,"#d8b8a8")}for(let k of[44,46,57,59,70,72])o.rect(k,r-17,1,4,"#8a7468");let n=126;e3(o,n,i+5,84-i,6,!0),o.block(n-5,76,17,5,"#c4c0bc");for(let[k,d]of[[n-
44,0],[n+40,1]])o.line([[n+3+(d?1:-1),i-13],[k,i]],"#5a4030");o.part(k=>{let[d,u,w]=zt(a3);for(let p=0;p<14;p++){let m=.6+p*.2;k.rect(n+3-m,i-14+p,1.4,1,w),k.rect(n+3+m,i-14+p,1.4,
1,d),p%4===3&&k.rect(n+3-m,i-14+p,m*2+1,1,u)}},"#5a4030"),e3(o,n-62,i,118,4,!1),o.block(n+38,i+5,15,9,"#a8a4a8"),o.rect(n+45,i+6,1,7,"#6a6670"),o.block(n-10,i+5,10,10,"#f6efe0"),o.
rect(n-9,i+7,6,5,"#5aa8d4"),o.rect(n-9,i+7,2,2,"#c4ecff");for(let k=$-V($,7)-7,d=Math.floor(k/7);k<K;d++,k+=7)o.wood(k,73+(E(d)>.8?1:0),6,15,P("#c49a68","#a87c50",E(d+5)));Ee(o,77,
2,"#e0b880"),Ee(o,79,1,"#7a5638"),o.block(74,74,12,9,"#3f7ac8"),o.art(76,75,["..www...",".wwwww..","wwwwwww.","........",".wwwwww.","..wwww.."],{w:"#ffffff"});for(let k=$;k<K;k++){
let d=Math.round(86+Ht(k,14,16)*2);for(let u=d;u<Bt;u++){let w=(u-d)/17+(me(k,u)-.5)*.3,p=E(k*3.3+u*7);o.put(k,u,u===d?"#e8c08c":w<.3?"#cc9c68":w<.7?"#b98858":"#a0724a"),p>.975&&o.
rect(k,u,2,1,p>.987?"#e4be90":"#8a6042");for(let m of[91,100])u>=m&&u<m+3&&o.put(k,u,V(k+(u-m)*2,6)<3?"#8a6040":u===m?"#93683f":"#ab7c50")}}Co(o,26,88,Bt-2,"#b09078",{seed:6});let c=46,
h=Math.max($-9,-86),l="#cc5c3c",f=(k,d,u,w)=>{for(let p=0;p<u;p+=4)Pn(k,h,d+p,w(p)-h,4,l,(d+p)/4%2?3:0)};o.part(k=>{f(k,58,36,d=>d<8?22+d/4*4:d<24?30:c+4+(d>27?4:0)),f(k,34,24,d=>6+
Math.floor(d/4)*2.7-(d%8?0:4))});for(let k=2;k>h+6;k-=38)for(let d of[66,40])d<50&&k>0||(o.block(k-2,d-4,20,3,"#d8d0c4"),o.part(u=>u.rect(k,d,16,15,"#e8c890")),o.rect(k+2,d+2,12,13,
"#8ac0e4"),o.rect(k+2,d+2,12,5,"#b4dcf2"),o.rect(k+7,d+2,2,13,"#e8c890"),o.rect(k+2,d+2,12,1,"#5a4a4c"),o.block(k-2,d+15,20,2,"#c4bcb0"));o.block(h,94,c+14-h,4,"#bdb6b0"),o.wood(31,
60,2,34,"#e8c890"),o.wood(47,60,2,34,"#e8c890"),o.wood(29,57,22,3,"#e8c890");for(let k=26;k>h-8;k-=34)C1(o,k,22,1,76),o.block(k-1,97,3,1,"#6a7084");C1(o,h-4,27,30-h+4,1),C1(o,h-4,34,
30-h+4,1),o.wood(h-5,54,34-h+5,2,cb);for(let k=26;k>h;k-=34)for(let d of[27,34,53])o.block(k-1,d-1,3,3,"#e8a13c");o.part(k=>{for(let d=40;d<97;d++)k.put(16,d,"#ffd45e"),k.put(22,d,
"#c8922a"),d%5===2&&k.rect(17,d,5,1,"#e8b040")}),o.part(k=>Pn(k,0,48,12,5,"#d86a44",1)),o.part(k=>{k.rect(26,47,7,6,"#5a88b8"),k.rect(26,47,1,6,"#8ab4dc"),k.rect(26,47,7,1,"#e8e4dc")}),
fe(o,134,98,16),o.block(128,95,13,2,"#e8602c"),o.part(k=>{for(let d=0;d<15;d++)k.rect(134-d*.3,80+d,1+d*.6,1,d>3&&d<7||d>9&&d<13?"#ffffff":"#ff7a34")});for(let k=2;k<15;k++)o.put(134+
k*.3,80+k,"#c04a2a");if(hb(o),lb(o,186,99,26,4,4),a>24){o.block(252,62,46,32,"#e8c04a");for(let k=255;k<297;k+=4)o.rect(k,64,1,28,"#c49a34");o.block(249,59,52,4,"#f4f0e4"),o.block(
258,68,14,10,"#8ac0e4"),o.rect(259,69,12,3,"#c4e6f8"),o.block(280,68,11,26,"#7a5a44"),o.rect(288,81,1,2,"#ffd45e"),fe(o,230,98,40),o.part(k=>{let[d,u,w,p]=zt("#e8c078");for(let m=0;m<
15;m++){let y=2+m*1.2+Ht(m,4,4)*2;for(let b=-y;b<=y;b++)k.put(230+b,83+m,b/y+me(b&15,m)*.3<-.5?p:b/y<.05?w:b/y<.6?u:P(d,u,.5))}}),o.block(238,66,1,22,"#b07a48"),o.block(236,64,5,1,
"#b07a48")}return o}var T1={};Wr(T1,{aurora:()=>Yn,beach:()=>kb,cabin:()=>pb,city:()=>fb,desert:()=>ub,moon:()=>db,woods:()=>wb});function fb(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#12123a","#1a1a4c","#28245f","#3d2f74","#5b3a84","#83488c","#b45c8e","#e07c88"],84),Pe(o,40,36,["#ffffff","#a8a4e6","#6a66b0"],
12);let i=22+Math.round(z*.6);o.ell(120,i,14,14,"#c89adf28"),o.ell(120,i,8.3,8.3,"#fff0c0"),ne(o,119,i-1,6,"#fffbe2"),o.rect(121,i+2,2,2,"#ecd49a"),o.rect(116,i-3,2,1,"#ecd49a");let s=(l,f,k,d,u,w,p,m)=>{
let y=-4,b=0;for(;y>$;)y-=Math.round(u*(.7+E(--b*3+l)*.8));for(;y<K;){let g=Math.round(u*(.7+E(b*3+l)*.8)),M=Math.round(k+E(b*5+l)*(d-k)),x=f-M;o.rect(y,x,g,M,w),o.rect(y,x,g,1,P(w,
"#ff9ab0",.3)),o.rect(y+g-1,x,1,M,P(w,tt,.35)),o.rect(y,x,1,M,P(w,"#c0a0ff",.18));let v=E(b*11+l);if(v>.72)o.rect(y+g/2,x-9,1,9,w),o.put(y+g/2,x-10,"#ff5a6e");else if(v>.45)o.rect(
y+2,x-3,g-6,3,w);else if(v>.25)for(let W=0;W<4;W++)o.rect(y+W*2,x-1-W*2,g-W*4,2,w);for(let W=x+3;W<f;W+=m)for(let A=y+2;A<y+g-2;A+=3){let O=E(A*1.3+W*7.7+l);O>.55&&o.rect(A,W,m>4?2:
1,m>4?3:2,O>.93?"#7fe0ff":O>.7?p:P(p,w,.55))}y+=g,b++}};s(4,84,26-z*.3,60-z*.75,12,"#4b3878","#d890a8",4),s(17,86,14-z*.12,42-z*.5,17,"#33285e","#ffc877",5),s(29,90,6,26-z*.12,22,"\
#221c46","#ffd98a",6),Ee(o,79,8,"#7a5468");for(let l=0;l<2;l++)for(let f=l%2*6-Math.ceil(a/12)*12;f<K;f+=12)o.rect(f,80+l*4,1,3,"#4f3450");Ee(o,83,1,"#4f3450"),Ee(o,87,1,tt),Ee(o,75,
4,"#a98a98"),Ee(o,75,1,"#dcbcc0"),Ee(o,78,1,"#6d5268"),Ee(o,74,1,tt),Ee(o,79,1,"#4a304a");for(let l=88;l<Bt;l++)for(let f=$;f<K;f++){let k=l<94?0:1,d=V(f+k*9+200+Math.round((f-97)*
(104-l)*.004),19);o.put(f,l,d===0||l===94?"#342a4a":d===1||l===95?"#6e5f84":E(f*3+l*17)>.94?"#4a3e60":"#56496f")}if(a>24){o.block(-60,50,36,37,"#8a6478");for(let l=54;l<86;l+=5)for(let f=-59+
(l/5&1)*5;f<-26;f+=10)o.rect(f,l,5,1,"#6d4c62");o.block(-62,46,40,4,"#a98a98"),o.block(-48,62,13,25,"#4a7a86"),o.rect(-46,65,9,8,"#ffd98a"),o.rect(-42,65,1,8,"#2f5662"),o.rect(-38,
76,1,2,"#ffe27a"),o.block(-43,55,3,3,"#fff2c0"),o.glow(-42,60,22,22,"#ffc870",.6,7),o.block(214,52,1,35,"#5a5478"),o.block(256,52,1,35,"#5a5478");for(let l=215;l<256;l++)o.put(l,54+
Math.sin((l-215)/41*Math.PI)*2,tt);for(let[l,f,k,d]of[[218,9,13,"#7fc8e8"],[230,7,10,"#ffd45e"],[240,12,15,"#f2e8f0"]])o.block(l,57,f,k,d),o.rect(l+f-3,59,1,k-3,P(d,"#3d2f74",.35))}
let r=32;for(let l of[r-9,r-1,r+8])o.block(l,60,2,26,"#5a3f50");o.line([[r-8,78],[r+8,63]],"#3a2838"),o.line([[r-8,63],[r+8,78]],"#3a2838"),o.wood(r-13,58,26,3,"#7a5040"),o.part(l=>{
for(let f=-11;f<12;f++){let k=f/11;l.rect(r+f,38,1,20,f%4===0?"#6b4034":k<-.5?"#c08458":k<.3?"#a56a48":"#7c4c3c")}for(let f of[42,51])l.rect(r-11,f,23,1,"#4a3040"),l.rect(r-11,f-1,
23,1,"#d8a070");for(let f=0;f<8;f++)l.rect(r-2-f*1.5,30+f,5+f*3,1,f<2?"#8a80a8":f%3?"#5c5480":"#75709c")});let n=146;o.block(n+3,66,2,20,"#4a4460"),o.block(n+33,66,2,20,"#4a4460"),
o.block(n,41,38,26,"#241d40");let c=["....p...p...p.....","...p...p...p......","....p...p...p.....","..................","cccccccccccccccccc",".cyyyyyyyyyyyyyyc.",".c..............\
c.","..c............c..","...c..........c...","....cccccccccc....",".....c......c.....",".....cccccccc....."];o.art(n+10,47,c,{p:"#ff7ab8",c:"#6af0ff",y:"#ffe27a"}),o.rect(n+2,43,34,
1,"#ff5aa0"),o.rect(n+2,64,34,1,"#ff5aa0"),o.rect(n+2,43,1,22,"#ff5aa0"),o.rect(n+35,43,1,22,"#ff5aa0"),o.glow(n+19,54,36,30,"#ff5aa8",.55,8);let h;for(let l=45;l<=146;l++){let f=(l-
45)/101,k=46+Math.sin(f*Math.PI)*15;h&&o.line([h,[l,k]],"#17131c"),h=[l,k]}for(let l=1;l<12;l++){let f=l/12,k=45+f*101,d=48+Math.sin(f*Math.PI)*15,u=["#ffd45e","#ff8a6a","#8af0c0",
"#ffd45e","#7fc8ff"][l%5];o.rect(k,d,2,3,u),o.put(k,d,"#ffffff"),o.glow(k,d+1,6,6,u,.55)}fe(o,60,96,30),o.wood(46,88,26,8,"#8a5840"),Ne(o,53,84,5,"#3f8a62",3),Ne(o,65,84,5,"#3f8a62",
8);for(let[l,f,k]of[[50,81,"#ff8fb0"],[55,84,"#ffe27a"],[58,80,"#ffffff"],[63,83,"#ff8fb0"],[68,81,"#ffe27a"]])o.rect(l-1,f,3,1,k),o.rect(l,f-1,1,3,k),o.put(l,f,"#c8742f");fe(o,134,
98,24),o.block(123,82,22,16,"#8f8ab0"),o.part(l=>l.ell(131,90,6,6,"#3a3558"));for(let[l,f]of[[-3,-2],[2,-3],[3,2],[-2,3]])o.rect(131+l-1,90+f-1,3,2,"#6f6a98");return o.rect(140,85,
3,1,"#4a4568"),o.rect(140,87,3,1,"#4a4568"),o.rect(140,89,3,1,"#4a4568"),o}function kb(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#3f9ee8","#56b0f0","#74c2f5","#98d5f8","#bfe7fa","\
#def4f8"],60);let i=24+Math.round(z*.5);o.ell(150,i,12,12,"#fff8c838"),ne(o,150,i,7,"#fff2a8"),ne(o,149,i-1,5,"#fffbe0");let s=["#ffffff","#ffffff","#dff0fb","#b9dcf2"];Ye(o,s),qt(
o,[[96,32,6],[105,28,8],[115,31,7],[87,35,4],[124,34,4]],s,37),qt(o,[[172,45,4],[179,42,6],[187,45,5]],s,48),qt(o,[[60,47,3],[66,45,4],[73,47,3]],s,49);for(let h=98;h<146;h++){let l=60-
Math.max(0,Math.sin((h-98)/48*Math.PI))**.8*(9+Ht(h,2,9)*7);for(let f=Math.round(l);f<60;f++)o.put(h,f,f>57?"#f0dca0":me(h,f)<(h-98)/60?"#5cb87a":"#3f9a72")}for(let h=0;h<9;h++){let l=106+
h*4+E(h)*2,f=59-Math.sin((l-98)/48*Math.PI)*(4+E(h+3)*6);o.rect(l,f,3,1,"#8ad88a"),o.rect(l,f+1,4,1,"#2f7f64")}for(let h=60;h<86;h++)for(let l=$;l<K;l++){let f=(h-60)/24+(me(l,h)-.5)*
.12,k=E(Math.floor((l+h*9)/7)+h*19);o.put(l,h,h===60?"#1f74b8":k>.86?f>.55?"#c4f6ee":"#7fd0ee":f<.2?"#2784c8":f<.45?"#2fa0d4":f<.7?"#45bfd6":"#74dcd4")}o.ox+=36,o.part(h=>{h.poly([
[75,62],[90,62],[87,66],[78,66]],"#e8553f"),h.rect(82,44,1,18,"#7a4a34");for(let l=0;l<15;l++)h.rect(84,45+l,1+l*.6,1,"#ffffff"),l>3&&h.rect(81-l*.42,45+l,l*.42,1,"#ffd9b8")}),o.rect(
76,62,14,1,"#ffd0a8"),o.rect(78,64,10,1,"#b83c30");for(let h of[5,10])o.rect(84,45+h,1+h*.6,1,"#c8dcec");o.rect(82,41,3,2,"#ffd45e"),o.rect(74,67,18,1,"#e8fbff"),o.ox-=36;let r=h=>81+
Math.sin(h/21)*2+Ht(h,4,13)*3;for(let h=$;h<K;h++){let l=Math.round(r(h));o.rect(h,l-2,1,1,"#d8fbf4"),o.rect(h,l-1,1,2,"#ffffff"),o.rect(h,l+1,1,3,"#d3a868");for(let f=l+4;f<Bt;f++){
let k=(f-l)/22+(me(h,f)-.5)*.2;o.put(h,f,k<.42?"#ecc684":k<.8?"#f6d898":"#fbe3aa"),E(h*5.1+f*3.7)>.965&&o.put(h,f,"#d9ae6c")}}Ro(o,22,89,Bt-2,"#fff2c8","#dcb270",{seed:6});for(let h=0;h<
Ce(7);h++){let l=Fe(E(h+81)),f=90+E(h+86)*11;o.rect(l,f,3,1,h%2?"#ffc4b8":"#fff8ec"),o.put(l+1,f-1,h%2?"#ffe4dc":"#ffffff"),o.rect(l,f+1,3,1,"#c8965c")}Co(o,9,90,Bt-2,"#d0a878",{seed:14});
let n=(h,l,f,k,d)=>{let u=y=>h+d*13*(y/f)**1.7;fe(o,h,l,26*k),o.part(y=>{for(let b=0;b<f;b++){let g=(3.6-b/f*1.5)*k+Math.max(0,4-b)*.3;for(let M=-g;M<=g;M++)y.put(u(b)+M,l-b,b%5===
0?"#6e4630":M<-g*.3?"#d8a468":M<g*.5?"#b07c4a":"#855637")}});let w=u(f-1),p=l-f+1,m=(y,b,g,M)=>o.part(x=>{let[v,W,A,O]=zt(M),R=Math.round(34*k);for(let j=0;j<=R;j++){let F=j/R,N=w+
y*k*F,C=p+(b*F+g*F*F)*k,_=Math.sin(Math.min(1,F*1.05)*Math.PI)**.7*5*k;x.rect(N,C-_*.35,1,_*.35+1,A),x.rect(N,C+1,1,_*(j%3===2?.35:.9),j%3?W:v),x.put(N,C,O)}},"#1d4038");m(-30,-7,24,
"#3f9a58"),m(31,-8,26,"#3f9a58"),m(-22,-14,14,"#54b464"),m(24,-15,15,"#54b464"),m(-15,4,20,"#358a50"),m(17,3,22,"#4aa860");for(let[y,b]of[[-3,3],[3,4],[0,6]])o.part(g=>{g.ell(w+y*k,
p+b*k,2.6*k,2.6*k,"#8a5634"),g.put(w+y*k-1,p+b*k-1,"#d8a070")})};if(a>24){n(-62,91,46-z*.3,.8,-1),n(268,91,50-z*.3,.8,1);for(let h of[214,246])o.block(h,58,2,35,"#a87848");o.wood(213,
74,36,18,"#c8925c",5),o.wood(210,72,42,3,"#e8b878"),o.part(h=>{let[l,f,k]=zt("#d8b060");for(let d=0;d<13;d++)for(let u=-9-d*1.1;u<=9+d*1.1;u++)h.put(231+u,47+d,d>10&&Math.round(u)%
3===0?l:E(Math.round(u)*3+(d>>2))>.6?k:d%4===3?l:f)});for(let[h,l]of[[-22,"#ff7a5a"],[-12,"#4ac0c8"]])o.part(f=>{let[k,d,u]=zt(l);for(let w=0;w<36;w++){let p=Math.sin((w+2)/40*Math.
PI)**.6*4;for(let m=-p;m<=p;m++)f.put(h+m,59+w,Math.abs(m)<.6||w>14&&w<18?"#fff6e4":m<-p*.4?u:m>p*.5?k:d)}})}n(22,95,58-Math.round(z*.42),1,1),fe(o,160,98,44),o.part(h=>{h.poly([[136,
95],[172,95],[178,101],[138,101]],"#4fb0d8");for(let l=0;l<5;l++)h.poly([[139+l*7,95],[142+l*7,95],[145+l*7.4,101],[142+l*7.4,101]],"#ffffff")},"#1c4a68"),o.block(163,58,2,38,"#f4e\
ad8"),o.part(h=>{for(let l=0;l<17;l++){let f=27*Math.sqrt(1-(1-(l+1)/17)**2);for(let k=-f;k<=f;k++){let d=Math.floor((k/f+1)*3.5);h.put(164+k,49+l,d%2?k>f*.5?"#ecdcc8":"#fffaf0":k>
f*.5?"#c8382f":k<-f*.55?"#ff8a6a":"#ec5342")}}for(let l=-27;l<27;l+=8)h.rect(164+l,66,7,2,"#d8453a")}),o.block(163,45,3,3,"#ffd45e"),fe(o,57,97,30);let c="#e2b468";o.block(45,88,24,
9,c);for(let h of[43,65]){o.block(h,81,7,16,c);for(let l=0;l<3;l++)o.rect(h+l*3,79,1,2,tt);o.rect(h,80,2,1,zt(c)[3]),o.rect(h+5,80,2,1,c)}o.block(53,77,9,12,c);for(let[h,l,f,k]of[[
45,88,24,9],[43,81,7,16],[65,81,7,16],[53,77,9,12]])for(let d=0;d<k;d++)for(let u=0;u<f;u++){let w=E((h+u)*3.1+(l+d)*5.3);d%4===3||V(h+u+(l+d>>2)*3,6)===0?o.put(h+u,l+d,u>f*.7?"#a8\
7c40":"#c89850"):w>.9?o.put(h+u,l+d,"#ffe4a4"):u>f*.7&&o.put(h+u,l+d,"#cc9c54")}o.part(h=>h.rect(55,91,5,6,"#8a5c34")),o.rect(57,80,2,3,"#8a5c34"),o.rect(57,66,1,10,tt),o.part(h=>h.
poly([[58,66],[65,68],[58,71]],"#ff6a5a"));for(let h of[49,63])o.put(h,92,"#ff9ab8");return o.part(h=>h.art(119,96,["...r...","...r...","rrryrrr",".ryyyr.","..rrr..",".rr.rr."],{r:"\
#ff7a5a",y:"#ffb48a"}),"#8a3a34"),o}function db(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#07071c","#0a0a26","#0f0e31","#16143e"],84),Pe(o,130,80,["#ffffff","#a8b0ee","#565aa0"],20);
for(let l=0;l<Ce(420);l++){let f=Fe(E(l+5)),k=60-f*.24+(E(l+9)+E(l+29)-1)*26;k<80&&o.put(f,k,l%5?"#2b2560":"#5a4a9a")}let i=23+Math.round(Math.min(9,-z*.13)),s=78,r=32+Math.round(z*
.42);o.ell(s,r,i+6,i+6,"#3f78e01c"),o.ell(s,r,i+3,i+3,"#5fa0ff30"),o.ell(s,r,i+1,i+1,"#9fd0ff50");for(let l=-i;l<=i;l++)for(let f=-i;f<=i;f++){if(f*f+l*l>i*i+i*.4)continue;let k=Math.
sqrt(Math.max(.04,1-(f*f+l*l)/(i*i+i))),d=(Math.atan2(f/i,k)*20+60)*1.1,u=Math.asin(Math.max(-1,Math.min(1,l/(i+.5))))*20+80,w=ri(d,u,5,15)*.72+ri(d,u,9,6)*.28,p=ri(d*.55+u*.2,u*1.5,
21,8)*.7+ri(d,u*2,33,4)*.3,m=(f*.8-l*.35)/i+(me(s+f,r+l-z)-.5)*.12,y=w>.56?w>.72?"#d8bc7c":w>.64?"#8cc068":"#56a862":w>.52?"#5cb8e4":"#2c78d0";Math.abs(l)>i-3+ri(d,0,3,5)*2&&(y="#f\
4fbff"),p>.6&&(y=p>.66?"#ffffff":P(y,"#ffffff",.55)),o.put(s+f,r+l,m<-.6?P(y,"#080824",.86):m<-.36?P(y,"#0a0a34",.62):m<-.14?P(y,"#0a0a40",.3):m>.62?P(y,"#d8f4ff",.3):y)}let n=(l,f,k,d,u)=>{
for(let w=$;w<K;w++){let p=Math.round(l-Ht(w,k,d)*f),m=Ht(w+1,k,d)-Ht(w-1,k,d);for(let y=p;y<Bt;y++){let b=y-p,g=w+b*.7+Ht(b,k,9)*6,M=na(g-1.4,k+6,6)-na(g+1.4,k+6,6)+m*1.2+(me(w,y)-
.5)*.1;o.put(w,y,b<1?P(u,"#ffffff",.5):M>.2?P(u,"#ffffff",.26):M<-.2?P(u,"#14143a",.3):b<4?P(u,"#ffffff",.12):u)}}};n(82,24,5,44,"#5a5a86"),n(88,13,11,34,"#7c7ca6");for(let l=86;l<
Bt;l++)for(let f=$;f<K;f++){let k=(l-86)/18+(me(f,l)-.5)*.16+(Ht(f,6,40)-.5)*.3;l>86+Ht(f,9,20)*3&&o.put(f,l,k<.32?"#c2c2de":k<.72?"#adadcd":"#9797bc"),l>90&&E(f*2.3+l*11)>.975&&o.
put(f,l,"#8080a8")}let c=(l,f,k,d)=>{o.ell(l,f+.8,k+1.4,d+.9,"#8a8ab2"),o.ell(l,f,k+1,d+.6,"#e8e8f8");for(let u=-Math.ceil(d);u<=d;u++)for(let w=-Math.ceil(k);w<=k;w++){let p=(w/k)**
2+(u/d)**2;if(p>1)continue;let m=-w/k-u/d*.5+(me(l+w,f+u)-.5)*.3;o.put(l+w,f+u,p>.72&&u<0?"#54547e":m>.4?"#b4b4d4":m>-.2?"#8484ac":"#64648e")}};Ro(o,12,90,Bt-2,"#d0d0e8","#9696bc",
{seed:8,long:7});for(let l=0;l<Ce(11);l++)c(Fe(E(l+71)),90+E(l+77)*12,1.6+E(l)*2,.8+E(l)*.6);Co(o,14,89,Bt-2,"#a4a4c6",{seed:5}),c(74,98,11,3),c(132,93,7,2),c(20,97,10,3),c(116,101,
6,1.6),c(182,101,9,2.4);for(let[l,f,k,d]of[[104,90,9,5],[112,91,5,3],[40,91,7,4],[186,91,12,8],[-20,92,16,9],[-7,93,8,4],[212,99,10,5]])Fa(o,l,f,k,d,"#9a9abc");if(a>24){fe(o,-46,97,
40),o.block(-60,83,29,4,"#d8d8ea"),o.block(-58,77,9,6,"#e8b23e"),o.block(-43,76,2,7,"#ec5f4e"),o.block(-43,81,7,2,"#ec5f4e"),o.block(-54,62,1,15,"#c8c8de"),o.part(f=>{for(let k=0;k<
4;k++)f.rect(-60+k,58+k,13-k*2,1,k?"#d8d8ea":"#ffffff")});for(let f of[-57,-34])o.part(k=>{k.ell(f,92,5.4,5.4,"#6a6a90"),k.ell(f,92,3.4,3.4,"#b8b8d4"),k.ell(f,92,1,1,"#4a4a6c")});for(let f=-68;f>
$;f-=4)o.rect(f,97,2,1,"#8080a8");c(240,96,24,4)}let h=154;fe(o,h,96,42);for(let l of[-1,1])o.line([[h+l*9,77],[h+l*18,94]],"#e8b64a"),o.line([[h+l*9+1,77],[h+l*18+1,94]],"#8a5a24"),
o.line([[h+l*8,85],[h+l*15,88]],"#8a5a24"),o.block(h+l*18-3,94,7,2,"#c8c8de");o.block(h-13,74,27,11,"#e8b23e");for(let l=0;l<27;l++)for(let f=1;f<10;f++)E(l*3+f*9)>.72&&o.put(h-13+
l,74+f,l%2?"#fff0a0":"#b87a24");o.block(h-4,85,9,4,"#5a5a78"),o.block(h-1,75,3,19,"#c8c8de");for(let l=77;l<94;l+=3)o.rect(h-1,l,3,1,"#5a5a78");o.part(l=>{l.poly([[h-9,73],[h-12,65],
[h-8,56],[h+8,56],[h+12,65],[h+9,73]],"#d4d4e8"),l.poly([[h-9,73],[h-12,65],[h-8,56],[h-4,56],[h-6,73]],"#f6f6ff"),l.poly([[h+9,73],[h+12,65],[h+8,56],[h+6,56],[h+6,73]],"#9a9abc")});
for(let[l,f,k]of[[-6,57,72],[6,57,72]])o.rect(h+l,f,1,k-f,"#8c8cb0");o.rect(h-10,69,21,1,"#a8a8c8"),o.rect(h-7,59,15,1,"#b8b8d4");for(let[l,f]of[[-9,66],[-9,63],[9,63],[9,66],[-4,71],
[0,71],[4,71]])o.put(h+l,f,"#6a6a92");for(let l=-12;l<13;l+=4)o.rect(h+l,75,1,9,"#9c6420");for(let l=-11;l<13;l+=4)o.rect(h+l,76,1,6,"#ffe894");o.part(l=>l.ell(h,64,5,5,"#ffd45e")),
o.ell(h,64,3.4,3.4,"#4a9ad8"),o.rect(h-2,62,2,2,"#d8f4ff"),o.rect(h+5,45,1,11,"#c8c8de"),ne(o,h+5,44,1,"#ff5a6e"),o.rect(h-6,53,1,3,"#c8c8de"),o.part(l=>{l.rect(h-10,49,9,1,"#9a9ab\
c"),l.rect(h-10,50,9,1,"#f0f0ff"),l.rect(h-8,51,5,1,"#c8c8de")}),o.glow(h+5,44,12,12,"#ff5a6e",.8),o.ox-=23,fe(o,44,97,10),o.block(43,66,1,31,"#e8e8f6"),o.part(l=>{for(let f=0;f<22;f++){
let k=66+Math.round(Math.sin(f/3.4));l.rect(45+f,k,1,14,f%7===5?"#c8443c":"#ec5f4e")}}),o.art(51,69,["..w..w..","..w..w..","w......w","w.wwww.w","..wwww..","..wwww.."],{w:"#ffffff"}),
o.ox+=23;for(let l=0;l<6;l++)o.rect(80+l*8,96+l%2*2+l*.4,3,1,"#7a7aa4");return o}function ub(a,{up:t,down:e}={}){let o=Jt(a,t,e),i=["#4a5cb0","#7a6cba","#ae7cb8","#de8ea0","#f8a884",
"#ffc884","#ffe29c"];re(o,z<-20?["#28316f","#323e84","#3e4d9a",...i]:i,85),Pe(o,26,22,["#fff4e4","#c8b8f0","#8f8cd8"],5),Ye(o,["#ffc8b0","#e89cb0","#b480b8","#8a6cb4"]),ne(o,118,58,
15,"#ffeaa8"),ne(o,118,58,12,"#fff8d8");for(let[h,l,f]of[[74,40,34],[30,32,26],[130,34,38],[104,60,40]])o.rect(h,l,f,1,"#ffd8b0"),o.rect(h+5,l+1,f*.7,1,"#f0a0a0");let s=(h,l,f,k,d)=>{
f+=Math.round(z*(.1+l*.0045));let u=f+(82-f)*.56,[w,,p,m]=zt(k);for(let y=f;y<84;y++){let b=y<u,g=l/2+(b?(y-f)*.07+(y>f+5?1:0):(u-f)*.07+2+(y-u)*.95);for(let M=Math.round(-g-Ht(y,d,
5)*1.6);M<=g+Ht(y,d+4,5)*1.6;M++){let x=M/g,v=na(y+Ht(h+M,d,30)*3,d,4),W=E(Math.floor((h+M+Ht(y,d+2,14)*2)/3)+d),A=P(k,v>.62?"#ffc090":v<.3?"#7a3458":k,v>.62?.3:.24);y===f?A=P(m,"#\
ffe8c0",.5):y<f+2?A=p:b&&W>.74?A=P(A,w,.6):b&&W<.2?A=P(A,p,.5):!b&&E(h+M*3.1+y*7)>.9&&(A=P(A,w,.5));let O=h<118?x:-x;A=O>.62?P(A,"#ffd8a0",.34):O<-.2?P(A,"#4a2a5c",.36):A,o.put(h+M,
y,A)}}};s(74,30,52,"#b8688a",3),s(166,38,42,"#c06a78",6),s(12,34,47,"#c06a78",9),s(143,8,48,"#cc7468",5),a>20&&(s(K-12,30,50,"#b8688a",11),s($+14,26,53,"#b8688a",13));let r=(h,l,f,k,d)=>{
let[u,w,p,m]=zt(d);for(let y=$;y<K;y++){let b=Math.round(l-na(y,h,k)*f);for(let g=b;g<Bt;g++){let M=y+(g-b)*1.7,x=na(M+2,h,k)-na(M-2,h,k)+(me(y,g)-.5)*.02,v=V(g+Math.sin(y/8+g/3)*1.6,
5)<1;o.put(y,g,g===b?m:x>.012?v?w:P(u,w,.55):v?P(w,u,.25):g-b<4?p:w)}}};r(4,82,13,40,"#e0935c"),r(9,90,10,52,"#eca864");for(let h=90;h<Bt;h++)for(let l=$;l<K;l++){let f=V(h*1+Math.
sin(l/9+h/4)*1.8,4.5)<1;h>91+Ht(l,2,30)*2&&o.put(l,h,f?"#e0a060":h<97?"#f6c47c":"#eeb46c"),h>93&&E(l*3.7+h*9)>.985&&o.put(l,h,"#fff0c0")}let n=(h,l,f,k)=>{fe(o,h+2,l+1,20),o.part(d=>{
let[u,w,p,m]=zt("#4f9a5a"),y=(b,g,M,x)=>{for(let v=M;v<=g;v++){let W=v<M+2?x-2+(v-M):x;for(let A=-W;A<=W;A++)d.put(b+A,v,A===W?m:A===W-1?p:(A+x)%2===0?u:w)}};for(let[b,g,M]of k){let x=h+
b*10;for(let v=0;v<=10;v++)d.rect(h+b*v,l-g,1,4,v%2?w:u);y(x,l-g+3,l-g-M,2)}y(h,l,l-f,4)}),o.part(d=>{d.rect(h-1,l-f-2,3,2,"#ff7ab0"),d.put(h,l-f-2,"#ffe27a")})},c=Math.round(-z*.3);
n(28,97,46+c,[[-1,22+(c>>1),12+(c>>2)],[1,28+(c>>1),9+(c>>2)]]),a>24&&(n(-44,95,36+(c>>1),[[1,16,9]]),n(238,96,42+(c>>1),[[-1,18,10],[1,25,6]]),Fa(o,-18,94,14,7,"#c0745c"),Fa(o,262,
99,20,11,"#b86c5c")),n(174,98,30,[[1,14,8]]);for(let[h,l,f]of[[50,97,6],[152,96,5]])fe(o,h,l+1,f*2+4),o.part(k=>{let[d,u,w,p]=zt("#6aa85a");for(let m=0;m<f*1.7;m++){let y=Math.sqrt(
Math.max(0,1-((m-f*.85)/(f*.95))**2))*f;for(let b=-y;b<=y;b++)k.put(h+b,l-m,Math.round(b)%3===0?d:b>y*.5?p:b>0?w:u)}}),o.rect(h-1,l-f*1.7,3,1,"#ffd45e");return Fa(o,7,99,18,10,"#c0\
745c"),Fa(o,188,100,18,9,"#b86c5c"),fe(o,136,99,18),o.part(h=>h.art(128,89,["h............h","hh..........hh",".hhwwwwwwwwhh.","...wwwwwwww...","...wkkwwkkw...","...wkkwwkkw...",".\
...wwwwwws...","....wwwwss....",".....wkkw.....",".....wwss....."],{h:"#fff0d8",w:"#fff8e8",s:"#dcc4a8",k:"#4a3040"})),o}function wb(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#141\
a4a","#1a2660","#223a78","#2a568c","#34789a","#4a9ca4"],88,z),Pe(o,40,40,["#ffffff","#b0d4f4","#5a80b8"],44);let i=40+Math.round(z*.42);o.ell(104,i,15,15,"#c8f4ff30"),ne(o,104,i,11,
"#dffaff"),ne(o,103,i-1,9,"#f8ffff");for(let[n,c,h]of[[100,-4,2],[108,3,2],[105,-5,1],[99,4,1]])ne(o,n,i+c,h,"#c4e8f0");let s=(n,c,h,l,f)=>{for(let k=$-10-V($,c);k<K+10;k+=c*(.6+E(
k+n)*.8)){if(Math.abs(k-104)<f)continue;let d=h*(.7+E(k*2+n)*.6),u=(E(k*3+n)-.5)*9;for(let w=z;w<92;w++){let p=k+Math.sin(w/17+k)*1.8+u*(1-w/92),m=d+Math.max(0,w-72)**1.6*.05;if(o.
rect(p-m,w,m*2,1,l),o.put(p+(k<104?m:-m),w,P(l,"#a8f4f0",.35)),h>2)for(let y=-Math.floor(m)+1;y<m-1;y++){let b=E(Math.round(y)*7+Math.floor((w+E(y+k)*9)/7)*3+k);b>.78&&o.put(p+y,w,
P(l,b>.9?"#7ad0e0":"#0c1c40",b>.9?.22:.4))}}for(let[w,p]of[[22+E(k)*12,1],[34+E(k+1)*12,-1]])for(let m=0;m<(Math.abs(k+p*14-104)<20?0:13);m++)o.rect(k+u*(1-w/92)+p*(d+m),w-m*.7,1,Math.
max(1,3-m*.2),l)}};s(3,16,1.5,"#2c6088",10),s(7,25,2.8,"#1f4470",21),Ee(o,z,14,"#1c4c74");for(let n=$-4;n<K+8;n+=9)Ne(o,n,z+5,8,"#1c4c74",n+9);for(let n=$-4;n<K+8;n+=8)Ne(o,n,z+14+
Ht(n,5,20)*9+Math.abs(n-104)*-.02,8,"#24608a",n);for(let n=$-4;n<K+8;n+=10)Math.abs(n-104)>24&&Ne(o,n,z+19+Ht(n,9,20)*14,8,"#2f8088",n+5);for(let n=$;n<K;n++){let c=Math.round(86+Ht(
n,7,18)*3);for(let h=c;h<Bt;h++){let l=(h-c)/17+(me(n,h)-.5)*.3;o.put(n,h,h===c?"#84ecc0":l<.3?"#38967e":l<.65?"#2c7870":"#225c64"),E(n*2.7+h*11)>.975&&o.rect(n,h-1,1,2,"#58c49c")}}
_a(o,44,89,Bt-1,["#1f5a5c","#38967e","#84ecc0"],{seed:4});for(let[n,c,h]of[[98,89,10],[86,92,13],[106,95,15],[84,100,18],[118,101,14]])o.ell(n,c,h/2,1.6,"#6f8ab4"),o.rect(n-h/2+2,c-
1,h-5,1,"#b4d4ec");let r=(n,c,h,l,f,k)=>{let[d,u,w,p]=zt(f);fe(o,n,c+1,l*1.1);let m=Math.round(l*.42),y=b=>(k?9:l*.13)+Math.max(0,5-b)*.6+(k?0:Math.max(0,b-h+7)*.3);o.part(b=>{for(let g=0;g<
h;g++){let M=y(g);for(let x=-M;x<=M;x++){let v=E(Math.round(x)*7+Math.floor((g+E(Math.round(x))*6)/6)+n);b.put(n+x,c-g,v>.76?x<0?"#dcc8c4":"#a490ac":x<-M*.4?"#fff6ea":x<M*.45?"#eed\
cd4":"#b8a4b8")}}for(let g=-y(0);g<=y(0);g++)for(let M=0;M<1+E(g*3+n)*3;M++)b.put(n+g,c-M,M?"#58c49c":"#38967e")}),!k&&h>16&&o.part(b=>{let g=y(h-8)+2;b.rect(n-g,c-h+8,g*2+1,2,"#f8\
ece0"),b.rect(n-g+1,c-h+10,g*2-1,1,"#cdb8bc"),b.rect(n+g*.4,c-h+8,g*.6,2,"#d8c4c8")}),o.part(b=>{for(let x=0;x<m;x++){let v=l/2*Math.sqrt(1-(1-(x+1)/m)**2);for(let W=-v;W<=v;W++){let A=-(W/
(l/2))*.62-x/m*.8+.42+(me(n+W,c+x)-.5)*.24+(E((n+W)*1.9+x*4.7)-.5)*.16;b.put(n+W,c-h-m+x+3,A>.62?p:A>.2?w:A>-.42?u:d)}}let g=l/2-1;for(let x=-g;x<=g;x++)b.put(n+x,c-h+3,P(d,tt,.3)),
Math.abs(x)<g-2&&b.put(n+x,c-h+4,V(Math.round(x),3)?"#d8c0c8":"#8c7490"),Math.abs(x)<g-5&&b.put(n+x,c-h+5,V(Math.round(x),3)?"#b8a0b4":"#74607c");let M=[];for(let x=0;x<60&&M.length<
l/4.5;x++){let v=(E(x*2.7+n)-.5)*l*.84,W=2+E(x*3+n+5)*(m-5),A=l/2*Math.sqrt(1-(1-(W+1)/m)**2),O=Math.min(2.6,(1-Math.abs(v)/(l/2))*l*.07+.5);Math.abs(v)>A-2-O||W>m-2.5-O||M.some(([
R,j,F])=>Math.hypot(R-v,(j-W)*1.2)<F+O+2.4)||(M.push([v,W,O]),b.ell(n+v,c-h-m+W+4,O+.5,O*.8+.4,d),b.ell(n+v,c-h-m+W+3,O+.5,O*.8+.4,"#fff6ea"),O>1.2&&b.put(n+v+1,c-h-m+W+4,"#e0c8cc"))}}),
o.glow(n,c-h+6,l*.7,18,P(f,"#ffffff",.3),.4)};r(166,97,20,46,"#e0508a",!0),o.part(n=>{n.rect(161,85,7,13,"#8a5438"),n.rect(162,84,5,1,"#8a5438"),n.rect(161,85,2,13,"#c08050")}),o.put(
166,91,"#ffe27a"),o.block(170,82,4,5,"#ffd874"),o.rect(170,82,4,2,"#fff4c0"),o.glow(171,85,20,16,"#ffc060",.55),r(24,97,24,34,"#4ac0e8",!1),r(44,98,12,20,"#8a6af0",!1),r(8,99,10,16,
"#b05ae8",!1),a>24&&(r(-46,96,34,40,"#f0904a",!1),r(-20,98,14,22,"#4ac0e8",!1),r(224,97,28,32,"#8a6af0",!1),r(246,99,12,20,"#e0508a",!1));for(let[n,c]of[[140,97],[146,99],[57,100],
[188,99]])o.part(h=>{h.rect(n,c-4,1,4,"#eedcd4"),h.rect(n-1,c-6,3,2,"#7af0d0")});return o}var Yn=()=>27+Math.round(z*.42);function pb(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#0c\
1238","#101a48","#162658","#1e3668","#2a4c7c","#3c688e"],78),Pe(o,90,60,["#ffffff","#b4c4f0","#5a70b0"],52);for(let[r,n,c,h,l]of[[3,Yn(),30-z*.4,"#4af0a0","#3a90d0"],[8,Yn()+11-z*.12,
22-z*.2,"#7af0c0","#8a6ae8"]])for(let f=$;f<K;f++){let k=n+Math.sin(f/26+r)*7+Ht(f,r,20)*7,d=c*(.55+Ht(f,r+4,9)*.7);for(let u=0;u<d;u++){let w=u/d;o.put(f,k-u,P(h,l,w)+(w<.12?"b0":
w<.35?"84":w<.65?"52":"28"))}}let i={c:"#5272a4",cool:"#101c4c",snow:"#d4ecf8",haze:["#5c88b0",66],to:90};Ta(o,{...i,tops:Bo(4,38-z*.22,52,.95),base:84,seed:4,cap:.55}),Ta(o,{...i,
tops:Bo(12,20,37,1),base:87,seed:9,c:"#5f80b0",cap:.6});let s=(r,n,c)=>{o.rect(r-1,n-3,3,4,"#4a3440"),o.part(h=>{for(let l=0;l<c;l++){let f=l/c,k=l%6*.55+f*c*.26;for(let d=-k;d<=k;d++)
h.put(r+d,n-3-c+l,l%6<2||d<0&&l%6<3?d<k*.4?"#f4fbff":"#b0cce4":d<-k*.3?"#3a7a74":d<k*.4?"#2c6068":"#204858")}})};for(let r=$-V($,9);r<K;r+=7+E(r+3)*6)(r<70||r>112)&&s(r,85,13+E(r)*
9);for(let r=$;r<K;r++){let n=Math.round(86-Ht(r,7,40)*5);for(let c=n;c<Bt;c++){let h=(c-n)/20+(me(r,c)-.5)*.2+(Ht(r,11,26)-.5)*.3;o.put(r,c,c===n?"#ffffff":h<.3?"#dceefa":h<.7?"#c\
4dcf0":"#accae4"),E(r*3.9+c*7)>.985&&o.put(r,c,"#ffffff")}}Ro(o,20,89,Bt-2,"#ffffff","#9cbcdc",{seed:5,long:11});for(let r=0;r<14;r++){let n=68+r*5,c=97+Math.round(Math.sin(r/3)*1.4)+
r%2*2;o.rect(n,c,2,1,"#8aaccf"),o.rect(n,c+1,2,1,"#f4fbff")}s(12,97,40-Math.round(z*.45)),s(32,95,26-Math.round(z*.2)),a>24&&(s(-42,97,44-Math.round(z*.45)),s(-20,94,24),s(222,96,36-
Math.round(z*.4)),s(246,98,46-Math.round(z*.4))),fe(o,164,97,58),o.block(176,46,7,16,"#7a6a78"),o.part(r=>r.rect(175,43,9,3,"#f4fbff"));for(let r=0;r<6;r++){o.part(n=>{n.rect(140,68+
r*5,50,4,"#9a6440"),n.rect(140,68+r*5,50,1,"#cc925c"),n.rect(140,71+r*5,50,1,"#6c4434")});for(let n of[138,187])o.part(c=>{c.rect(n,68+r*5,5,4,"#e0ac74"),c.rect(n+1,69+r*5,3,2,"#b8\
7c4c")})}o.part(r=>{for(let n=0;n<17;n++)r.rect(156-n*1.35,52+n,17+n*2.7,1,n<13?n<2?"#ffffff":"#ecf6fd":"#b8d2e8");for(let n=2;n<14;n++)for(let c=-10-n*1.35;c<10+n*1.35;c++){let h=ri(
c*.7+n,n*2.2,5,6)+c/40*.5+(me(c+80,n)-.5)*.16;h>.6?r.put(164+c,52+n,h>.8?"#b4cee6":"#d2e4f2"):h<.3&&r.put(164+c,52+n,"#ffffff")}for(let n=0;n<60;n++)E(n+4)>.45&&r.rect(134+n,69,1,1+
E(n)*3,"#d8eaf8")}),o.block(147,78,11,19,"#7a3c3c"),o.rect(148,79,1,17,"#b0605a"),o.rect(152,79,1,17,"#5c2c34"),o.put(156,88,"#ffe27a"),o.part(r=>r.ell(152,82,3,3,"#3f8a5a")),o.ell(
152,82,1,1,"#7a3c3c"),o.rect(151,84,3,1,"#f04a4a"),o.block(166,77,14,10,"#ffcc6a"),o.rect(166,77,14,3,"#fff0b4"),o.rect(172,77,2,10,"#7a4a34"),o.rect(166,81,14,1,"#7a4a34"),o.rect(
165,88,16,2,"#ffffff"),o.glow(173,82,32,24,"#ffb450",.6),o.glow(170,98,34,6,"#ffb450",.5),fe(o,54,98,24),o.part(r=>{for(let[n,c]of[[91,7],[80,5.4],[71,4.4]])for(let h=-c;h<=c;h++)for(let l=-c;l<=
c;l++)l*l+h*h<=c*c+2&&r.put(54+l,n+h,l+h<-c*.3?"#ffffff":l+h<c*.6?"#e4f0fa":"#b4cce4");r.rect(49,66,11,1,"#3a3450"),r.rect(51,60,7,6,"#3a3450"),r.rect(51,64,7,1,"#e0483f"),r.rect(49,
75,11,2,"#e0483f"),r.rect(57,77,2,5,"#e0483f")}),o.put(52,70,tt),o.put(56,70,tt),o.rect(54,72,4,1,"#ff8a34");for(let r of[81,84,90])o.put(54,r,tt);return o.line([[49,80],[42,75]],"\
#6a4a40"),o.line([[59,80],[65,77]],"#6a4a40"),fe(o,134,99,26),o.part(r=>{r.rect(122,91,22,2,"#d8503f"),r.rect(122,91,22,1,"#ff8a70");for(let n of[126,138])r.rect(n,93,2,4,"#a86a44");
r.rect(120,97,26,1,"#c8d4e4"),r.rect(119,94,1,3,"#c8d4e4"),r.rect(120,93,1,1,"#c8d4e4")}),o}var n3=6,i3=60/2,Hn=(a,t,e)=>e>a+45,$i=(a,t,e)=>a+t+e<330,yb=(a,t,e)=>a>180&&e<175,Li=(a,t,e,o,i="#ffffff",s=1)=>{for(let r=0;r<Ce(e);r++){let n=V(t+E(r+s)*40,40),c=Fe(E(r*3+s+200)),
h=E(r*7+s+90)*o;if(!(n>7)&&(a.put(c,h,i),n>2&&n<5))for(let[l,f]of[[1,0],[-1,0],[0,1],[0,-1]])a.put(c+l,h+f,i+"80")}},G1=(a,t,e,[o,i,s,r],n="#ffffff")=>{for(let c=0;c<e;c++){let h=Math.
floor(t/9+E(c)),l=V(t/9+E(c),1),f=E(c*5+h*3)*6.283,k=Math.sqrt(E(c*11+h))*.86,d=l<.25||l>.75?2:4;a.rect(o+Math.cos(f)*s*k-d/2,i+Math.sin(f)*r*k,d,1,n)}},s3=(a,t,e,o,i,s)=>{for(let r=0;r<
Ce(e);r++){let n=Math.floor(t/11+E(r)),c=V(t/11+E(r),1),h=Math.floor(o+E(r*7+n)*(i-o)),l=(c<.25||c>.75?2:5)+(h-o)*.1;a.rect(Fe(E(r*13+n*5))+c*3,h,l,1,s)}},D1=(a,t,e,o,i="#d8dcec",s=20)=>{
for(let r=0;r<5;r++){let n=V(t/26+r/5,1),c=1+n*2.6;a.ell(e+Math.sin(n*5+r)*1.6+n*5,o-n*s,c,c,i+(n<.3?"b0":n<.6?"78":n<.85?"44":"20"))}},c3=(a,t,e,o,i,s,r)=>{for(let n=0;n<i;n++){let c=n/
i,h=Math.sin(n/3-t/2+s)*(.6+c*1.6);V(n-t+s*5,9)<6&&a.rect(e+h,o-n,c<.6?2:1,1,r+(c<.4?"90":c<.7?"60":"30"))}},r3=(a,t,e,o,i,s,r)=>{for(let n=0;n<i;n++){let c=r*(.55+E(n+5+Math.floor(
t+E(n)*3)*7)*.55)*(1-Math.abs(n-(i-1)/2)/i*.9);for(let h=0;h<c;h++)a.rect(e+n*s-(h<c/2?1:0)+Math.sin(h/2+n+t)*.8,o-h,h<c/2?3:2,1,h<c*.3?"#fff0b0":h<c*.6?"#ffb43a":"#f0601c")}},br=(a,t,e,[
o,i,s,r],n)=>{for(let c=0;c<e;c++){let h=V(t/(22+E(c)*20)+E(c+3),1);h<.9&&a.put(o+E(c+7)*s+Math.sin(h*9+c)*2.4,i-h*r,n[Math.floor(h*n.length)])}},$n=(a,t,e,o,i,s)=>{let r=t%2;a.art(
e,o,r?["bb...bb","bcb.bcb",".bbkbb.","..bkb..",".bb.bb."]:[".......","..b.b..","..bkb..","..bkb..","...b..."],{b:i,c:s,k:tt})},P1=(a,t,e,o,i="#ffffff")=>{let s=K-$+30,r=K+10-V(t*.7+
e*71,s),n=V(Math.floor(t/2)+e,6)<2;a.art(r,o+Math.sin(t/9+e)*2,n?["w.....w",".w...w.","..wgw.."]:[".......",".ww.ww.","w..g..w"],{w:i,g:"#8a98b0"})},ll=(a,t,e,[o,i,s,r],n)=>{let c=t/
(50+E(e)*26)+E(e+2),h=V(c,1),l=o+E(e*3+Math.floor(c))*s+Math.sin(h*13+e)*5;h>.96||(a.rect(l,i+h*r,Math.sin(h*13+e)>0?2:1,1,n[e%n.length]),a.put(l,i+h*r+1,P(n[e%n.length],tt,.3)))},
mb=(a,t,e,o,i,s)=>{let r=V(t/(34+E(e)*20)+E(e+5),1),n=E(e+9)>.5?1:0,c=o+Math.sin(r*12+e)*2,h=i-r*s;if(n)for(let[l,f]of[[1,0],[2,0],[0,1],[3,1],[0,2],[3,2],[1,3],[2,3]])a.put(c+l,h+
f,"#c8f4ffb0");else a.rect(c,h,1,1,"#e8fcffc0")},Y1={throne(a,t){E1().forEach(([n,c],h)=>{let l=E(h*5+Math.floor(t/2+E(h)*4)*3),f=l>.74?1:l<.2?-1:0;a.rect(n-1,c-2,3,3,"#ffb04a"),a.
rect(n,c-3,1,4,"#fff0a8"),a.put(n+f,c-4,"#ffb04a"),l>.5&&a.put(n+f,c-5,"#ff7a3a90")});for(let n=0;n<14;n++){let c=V(t/(90+E(n)*60)+E(n+7),1),h=34+c*52,l=82+E(n*3+1)*32-(h-34)*.3+Math.
sin(t/9+n)*2;V(t+n*7,16)<11&&a.put(l,h,c<.12||c>.88?"#fff4c870":"#fff8dcd0")}let[e,o]=[[yr-5,23],[yr+12,51],[yr-11,37],[yr+5,23]][Math.floor(t/17)%4],i=V(t,17);if(i<5&&(a.put(e,o,"\
#ffffff"),i>0&&i<4))for(let[n,c]of[[1,0],[-1,0],[0,1],[0,-1]])a.put(e+n,o+c,"#fff4c8b0");let s=V(t,150);if(s>96&&s<132&&s!==112&&s!==113){let n=s<106?-1:s<120?0:1;for(let c of[-2,2])
a.put(97-da+c+n,46,"#fff6d8")}let r=V(t,210)-60;if(r>0&&r<96){let n=r>=36&&r<58,c=Math.round(66+(r<36?r:n?36:r-22)*.9),h=90;a.part(l=>n?l.art(c,h-4,["pp..","mmm.","mkmn",".mm.","mm\
m.","mmm."],{m:"#a49cb0",p:"#f0a8b0",k:tt,n:"#f0a8b0"}):l.art(c,h-1,["..pp.","mmmkn",V(t,2)?"m..m.":".m.m."],{m:"#a49cb0",p:"#f0a8b0",k:tt,n:"#f0a8b0"})),a.put(c-2,h+(V(t,4)<2?0:1),
"#f0a8b0"),a.put(c-3,h+1,"#f0a8b0")}},spring(a,t,e){Na(a,e,Hn,()=>G1(a,t,9,[98,84,66,5],"#d4fbe4")),[[72,30,1],[93,36,3],[113,26,0],[130,32,5]].forEach(([o,i,s])=>B1(a,o,82,i,s,"#f\
ff4f0",t));for(let o=0;o<7;o++)ll(a,t,o,[4,28,80,66],["#ffc4d8","#ff9ec0","#ffe4ee"]);Na(a,e,$i,()=>Li(a,t,6,24,"#ffffff",4))},cave(a,t,e){O1(a,t+1);for(let o=0;o<Ce(16);o++){let i=78+
Math.floor(E(o+4)*8),s=$+V(E(o)*(K-$)+t*(.4+E(o+2)*.4),K-$);Na(a,e,yb,()=>a.rect(s,i,3+E(o+9)*5,1,o%3?"#ffe694":"#fff6c8"))}br(a,t,22,[74,82,104,62],["#fff0a8","#ffb04a","#ff8a3a",
"#d8502a"])},clouds(a,t,e){Na(a,e,$i,()=>Li(a,t,26,58,"#ffffff",8));let o=K-$+60,i=a.ox,s=Math.round(Math.sin(t/14)*1.4+z*.3)-4;a.ox+=Math.round($-100+V(t*.3+88-$,o)),a.part(n=>{n.
ell(88,32+s,12,5,"#e8705a"),n.rect(77,30+s,23,1,"#ffb08a"),n.ell(86,30+s,8,2,"#ff9a7a"),n.rect(77,34+s,22,1,"#a8425a"),n.poly([[74,28+s],[79,31+s],[79,33+s],[74,36+s]],"#ffd45e")}),
a.block(84,39+s,9,3,"#7a4a5a"),a.rect(86,40+s,1,1,"#ffe9a0"),a.rect(89,40+s,1,1,"#ffe9a0"),a.ox=i;let r=V(t,30);for(let n=0;n<2;n++){let c=r-n*4+3;if(!(c<4||c>14))for(let h=-c;h<=c;h++)
for(let l=-c;l<=0;l++)h<=0&&Math.round(Math.hypot(h,l))===c&&Math.abs(h-l)<c*.75&&a.put(18+h,34+l,c<9?"#a8f0ff":"#a8f0ff90")}V(t,12)<6?a.rect(37,25,3,3,"#7a2f4a"):a.ell(38,26,5,5,"\
#ff5a6e50")},rainforest(a,t,e){nl(a,t,Hi(),77),Na(a,e,Hn,()=>G1(a,t,8,[150,87,40,3.4],"#e4fff4")),br(a,t,9,[126,86,32,12],["#ffffff","#e4faff","#b8e8f0"]),$n(a,t,100+Math.sin(t/17)*
26,50+Math.sin(t/7)*8,"#3f8af0","#a8dcff"),$n(a,t+1,50+Math.sin(t/23+2)*18,62+Math.sin(t/9+1)*7,"#ff9a3c","#ffe08a")},pond(a,t,e){Na(a,e,Hn,()=>G1(a,t,10,[92,84,50,5],"#f0fcff")),$n(
a,t,74+Math.sin(t/19)*40,58+Math.sin(t/8)*7,"#ffffff","#ffe27a");let o=V(t/40,1);if(o<.3){let i=1+o*22;for(let s=0;s<40;s++)a.put(100+Math.cos(s/6.366)*i,85+Math.sin(s/6.366)*i*.32,
"#d8f4ff90")}for(let i=0;i<3;i++)ll(a,t,i,[$,40,44-$,50],["#a4dc68","#74bc54"])},harbour(a,t,e){Na(a,e,Hn,()=>s3(a,t,18,66,82,"#c8ecf8"));for(let r=0;r<3;r++)P1(a,t,r,34+r*5);let o=V(
t,24)<9,{x:i,y:s}=cl();a.rect(i-1,s-4,3,7,o?"#ffffff":"#ffd86a"),o&&a.ell(i,s-1,11,8,"#fff2b038")},site(a,t){let e=Math.round((1-Math.cos(t/22))*3),o=Math.round(Math.sin(t/9)*1.4),
i=88+o,s=mr()+13+e;a.block(85,mr()+5,7,2,"#5a5f74"),a.rect(88,mr()+8,1,s-mr()-8,tt),a.block(i-1,s-2,3,3,"#e8a13c");for(let[r,n]of[[i-1,i-8],[i+1,i+8]])a.line([[r,s+2],[n,s+7]],tt);
a.part(r=>Pn(r,i-9,s+8,19,8,"#d0603c",5)),a.wood(i-10,s+16,21,2,"#c89058"),N1(a,(r,n)=>{if(Math.abs(n)>.94)return null;let c=V(Math.asin(n)/6.283-t/26+r*.012,.25);return r>-3.4&&r<
.6?Math.abs(r+1.4)<1||V(c*24,1)>.5?null:"#c4c2cc":c<.022&&r>1&&r<11?"#a8501c":c>.022&&c<.04&&r>1&&r<11?"#ffc888":null}),P1(a,t,1,24)},street(a,t,e){Na(a,e,$i,()=>Li(a,t,18,40,"#fff\
fff",31)),D1(a,t,24,32-Dn(0),"#a8a4d0",18),D1(a,t+9,76,37-Dn(2),"#a8a4d0",16);for(let o=0;o<3;o++)a.put(148+Math.sin(t/3+o*2)*(5+o*2),45+Math.cos(t/2.3+o*4)*(5+o),"#fff6d8")},meadow(a,t,e,{
season:o="summer",dark:i=!1}={}){if(i&&Na(a,e,$i,()=>Li(a,t,16,34,"#ffffff",61)),o==="winter")for(let s=0;s<Ce(30);s++){let r=V(t/(44+E(s)*40)+E(s+5),1);a.rect(Fe(E(s+8))+Math.sin(
r*9+s)*4,r*104,s%4?1:2,s%4?1:2,"#ffffffe0")}else if(o==="spring"||o==="autumn")for(let s=0;s<Ce(7);s++)ll(a,t,s,[$,40,K-$,56],o==="spring"?["#ffc4d8","#ffffff","#f7a0c0"]:["#e07b35",
"#c4532f","#f0b04a"]);else if(i)for(let s=0;s<Ce(12);s++)Math.sin(t/5+s*1.7)<0||a.put(Fe(E(s+3))+Math.sin(t/(13+s)+s)*8,66+E(s+11)*32+Math.sin(t/9+s*2)*4,"#f4ff9a");else $n(a,t,60+
Math.sin(t/21)*30,66+Math.sin(t/8)*7,"#ff9a3c","#ffe08a"),$n(a,t+1,138+Math.sin(t/27+2)*20,62+Math.sin(t/9+1)*8,"#ffffff","#ffe27a")},beach(a,t,e){Na(a,e,Hn,()=>s3(a,t,16,62,78,"#e\
8fffb"));let o=(1-Math.cos(t/9))/2;for(let i=$;i<K;i++){if(K>218&&(i>-76&&i<-52||i>-28&&i<-6||i>208&&i<253||i>258)||i>16&&i<31||i>41&&i<75||i>160&&i<167)continue;let s=81+Math.sin(
i/21)*2+Math.sin(i/7)*.8+o*5;a.rect(i,s,1,1,o>.12?"#ffffff":"#ffffff80"),o>.2&&a.rect(i,s-2,1,2,"#c4f4ee80")}for(let i=0;i<2;i++)P1(a,t,i,33+i*9)},city(a,t,e){Na(a,e,$i,()=>Li(a,t,
14,34,"#ffffff",12));for(let i=0;i<3;i++)c3(a,t,160+i*4,50,7,i,"#ff9ac8");for(let i=1;i<12;i++)V(Math.floor(t/4)+i,3)===0&&a.ell(45+i/12*101,49+Math.sin(i/12*Math.PI)*15,2.4,2.4,"#\
fff4c070");let o=$-10+V(t*.5,K-$+60);a.put(o,27,V(t,6)<3?"#ff5a6e":"#ffffff"),a.put(o-2,27,"#d8e0ff")},moon(a,t,e){Na(a,e,$i,()=>Li(a,t,28,60,"#ffffff",20)),V(t,14)<7&&a.ell(159,44,
3.4,3.4,"#ff5a6e60");let o=V(t,90);if(o>40&&o<48)for(let i=0;i<9;i++)a.put(100+(o-40)*8-i,24+(o-40)*2.4-i*.3,"#ffffff"+(i<3?"ff":i<6?"90":"40"))},seafloor(a,t){for(let r=0;r<13;r++){
let n=K+40-V(t*.9+70-E(r+3)*46,K-$+90),c=30+E(r+30)*17+Math.sin(t/5+r)*1.2,h=V(t+r,4)<2?1:0;a.rect(n,c,4,2,r%3?"#a8ecf4":"#e0fcff"),a.put(n+4,c+h,"#6cc4e0"),a.put(n+5,c-1+h,"#6cc4e\
0"),a.put(n+5,c+h+1,"#6cc4e0"),a.put(n,c,"#1c4680")}for(let[r,n,c]of[[70,20,"#3f9a5c"],[74,13,"#5fb45a"],[134,24,"#3f9a5c"],[130,15,"#5fb45a"],[139,17,"#2f8a58"]])for(let h=0;h<n;h++){
let l=r+Math.sin(h/4-t/5+r)*(h/n)*2.6;a.rect(l,96-h,2,1,c),h%4===1&&a.rect(l+(h%8<4?2:-2),96-h,2,1,P(c,"#e8ffb0",.3))}let e=Math.round(Math.sin(t/7)*1.4);a.part(r=>r.art(57+Math.round(
Math.sin(t/13)*3),82+e,["..oowo..o",".oowwoooo","okowwowoo",".oowwoooo","..oowo..o"],{o:"#ff8a34",w:"#ffffff",k:tt}));let o=a.ox,i=Math.round(Math.sin(t/12)*2),s=Math.sin(t/5)*4;a.
ox+=Math.round($-80+V(t*.35+80-$,K-$+60)),a.part(r=>{r.poly([[62,47+i],[67,51+i+s*.8],[63,50+i+s*.7],[58,48+i]],"#a4c878"),r.poly([[50,46+i],[45,51+i-s*.4],[48,47+i]],"#a4c878"),r.
ell(58,44+i,9,5.4,"#4f9a5c");for(let n=-5;n<=5;n++)for(let c=-9;c<=9;c++)(c/9)**2+(n/5.4)**2<.9&&(V(c+n,6)===0||V(c-n,6)===0)&&r.put(58+c,44+i+n,"#2f6a4c");r.rect(53,40+i,7,1,"#9ad\
c8a"),r.ell(69,42+i,3.2,2.6,"#b8d884"),r.put(70,41+i,tt)}),a.ox=o;for(let r=0;r<8;r++)mb(a,t,r,[22,30,41,155,164,118,86,176][r],84,84)},desert(a,t){let e=K-$+120,o=K+20-V(t*1.5+60,
e),i=92-Math.abs(Math.sin(t/5))*6,s=t/4;a.rect(o-5,99,10,1,"#8a523060");for(let r=0;r<3;r++)for(let n=0;n<26;n++){let c=n/26*6.283,h=3+r*1.6+Math.sin(c*3+r*2)*1.4;a.put(o+Math.cos(
c+s)*h,i+Math.sin(c+s)*h,["#7a4a2c","#b07c48","#d8a868"][(n+r)%3])}for(let r=0;r<Ce(9);r++)a.rect(K-V(t*(1.4+E(r))+E(r+4)*(K-$),K-$),84+E(r+8)*18,4+E(r)*4,1,"#ffe8b880");a.art(74+Math.
cos(t/16)*18,31+Math.sin(t/16)*4,["kk...kk","..kkk.."],{k:"#4a3458"})},woods(a,t,e){Na(a,e,$i,()=>Li(a,t,8,30,"#ffffff",44));for(let o=0;o<Ce(20);o++){let i=Fe(E(o+3))+Math.sin(t/(13+
o)+o)*9,s=48+E(o+11)*46+Math.sin(t/(9+o%5)+o*2)*5,r=Math.sin(t/5+o*1.7);r<-.4||(r>.3&&a.ell(i,s,2,2,"#e8ff9040"),a.put(i,s,r>.3?"#fbffc8":"#c8e870"))}br(a,t,8,[10,70,30,30],["#c8f4\
ff","#8ad8f8","#5aa8e0"]),br(a,t+11,8,[148,78,36,34],["#ffe0f0","#ff9ac8","#c85a98"])},cabin(a,t,e){Na(a,e,$i,()=>Li(a,t,24,46,"#ffffff",52)),D1(a,t,180,41,"#c8d4e8",26);for(let o=0;o<
Ce(8);o++){let i=$+V(E(o)*(K-$)+t*(.3+E(o+1)*.5),K-$);if(!(Math.sin(t/11+o*2)<0))for(let r=0;r<6;r++){let n=(r<1||r>4?11:r===2?23:17)-z*.2;for(let c=0;c<n;c++)a.put(i+r,Yn()+Math.sin(
(i+r)/26+3)*7-c,"#b8ffdc"+(c<n*.3?"34":c<n*.7?"22":"12"))}}for(let o=0;o<Ce(34);o++){let i=V(t/(40+E(o)*40)+E(o+5),1);a.rect(Fe(E(o+8))+Math.sin(i*9+o)*4,i*104,o%4?1:2,o%4?1:2,"#ff\
ffffd0")}}},bb={cobble(a,t){r3(a,t,97,78,9,2.3,15),a.wood(96,76,20,4,"#5a3420"),br(a,t,5,[98,70,16,12],["#fff0a8","#ffb04a","#ff6a2a"]);for(let e=0;e<4;e++){let o=V(t/16+e/4,1);a.rect(
-21+e*4,67-o*12,o<.5?2:1,o<.5?2:1,o<.6?"#9affa0":"#6ae07a80")}if(V(t,5)<2)for(let[e,o]of[[89,30],[94,33]])a.put(e,o-1,"#fff6c8")},rollo(a,t){let e=V(t,16);e<9&&a.rect(103+e,e<5?38:
43,2,1,"#ffffff"),V(t,8)<4&&a.rect(119,48,3,1,"#ffffff");let o=V(t/5,26);o<8&&a.ell(56+o*3,24,2,1,"#ffffffc0");for(let i=0;i<2;i++)ll(a,t,i,[20,18,100,70],["#7cc45a","#5aa848"])},bruno(a,t){
for(let e=0;e<4;e++){let o=V(t/(30+e*7)+e/4,1);a.rect(80-o*17+.5,19+o*28+Math.sin(o*9+e)*2,1,1,"#ffc0d0")}for(let e=0;e<3;e++)c3(a,t,145+e*3,64,13,e,"#ffffff")},gus(a,t){let e=V(t,
60),o=e<26?2:e<32?1:0;[[29,"#ff5a4a"],[38,"#ffc93c"],[47,"#5fe07a"]].forEach(([i,s],r)=>{a.ell(-14.5,i,3.4,3.4,r===o?s:P(s,"#20242e",.62)),r===o&&a.rect(-16,i-2,2,1,"#ffffff")})},moby(a,t){
for(let[e,o,i]of[[38,"#ffb23e",0],[74,"#ff8fa0",9]]){let s=Math.sin(t/9+i),r=Math.cos(t/9+i)<0;a.art(e-2+s*4,33+Math.sin(t/5+i)*1.5,r?[".ff.f","fkfff",".ff.f"]:["f.ff.","fffkf","f.\
ff."],{f:o,k:tt});for(let n=0;n<2;n++)a.put(e+5-n*9+Math.sin(t/4+n),40-V(t/3+n*6+i,13),"#d8f6ff")}V(t,20)<3&&a.rect(27-V(t,20)*5,60+V(t,2),1,1,"#ffffff")},brick(a,t){r3(a,t,100,79,
7,2.5,11),br(a,t,4,[99,74,16,10],["#fff0a8","#ffb04a","#ff6a2a"])},nimbo(a,t){for(let[e,o]of[[5,1],[23,40],[-13,71]])for(let i=0;i<8;i++)for(let s=0;s<2;s++)E(o+i*3+s+Math.floor(t/
2+E(i+s))*17)>.55&&a.rect(e+10+s*2,29+i*6.4+2,1,1,"#1c2032");V(t,34)<2&&a.rect(104,41,8,2,"#132a4a"),V(t,40)<3&&(a.rect(149,63,1,2,"#ffffff"),a.rect(148,65,1,2,"#ffffff"))},nook(a,t){
let e=18+Math.round(Math.sin(t/3)*2);a.line([[18,43],[e,60]],"#c99b3e"),a.part(o=>o.ell(e+.5,63,2.5,2.5,"#ffd45e"),"#6b4a18"),V(t,6)<3&&a.rect(99,53,2,1,"#0d1a14")}};for(let[a,t]of Object.
entries(bb))Y1["room:"+a]=(e,o,i)=>{e.ox+=i3,t(e,o,i),e.ox-=i3};var gb={spring:{far:"#a4cfd0",near:"#8fd08c",leaf:"#f2a4c0",top:"#93d66c",dots:["#ffffff","#fff3a8","#ffb0cc"]},summer:{far:"#93c8d0",near:"#74c27c",leaf:"#4aa45c",top:"#8ed262",dots:[
"#ffe06b","#ffffff","#ff8a7a"]},autumn:{far:"#cdb3a6",near:"#d9a35d",leaf:"#e07b35",top:"#e0b863",dots:["#c4532f","#e8902f","#a8432c"]},winter:{far:"#9dc1e2",near:"#b4d2e6",leaf:"#\
3a8274",top:"#f2f9ff",dots:["#ffffff","#b3cfe8","#ffffff"]}},Mb="#1c1e52";function l3(a,{season:t="summer",dark:e=!1,up:o,down:i}={}){let s=Jt(a,o,i),r=(m,y=.6)=>e?P(m,Mb,y):m,n=gb[t],
c=t==="winter";re(s,e?["#101238","#181a48","#242760","#353a78","#4b5090"]:c?["#8fbde6","#a8cfee","#c2dff4","#dcedf8","#eff6fa"]:["#5fb0ec","#7fc2f1","#a2d4f5","#c6e6f9","#e4f3f8"],
76);let h=30+Math.round(z*.45);if(e){Pe(s,60,56,["#ffffff","#a9adea","#6d71b8"],61);for(let m=-7;m<=7;m++)for(let y=-7;y<=7;y++)y*y+m*m<=54&&(y-4)**2+(m+3)**2>38&&s.put(132+y,h+m,"\
#fff0c2")}else s.ell(132,h,12,12,"#fff8d040"),ne(s,132,h,7,"#fff3b5"),ne(s,131,h-1,5,"#fffce4");let l=e?["#5a5e9c","#4c508e","#40447e","#363a70"]:["#ffffff","#ffffff","#e6f1fa","#c\
6def2"];Ye(s,l),qt(s,[[34,40,5],[43,36,7],[53,38,6],[62,41,4],[26,42,3]],l,44),qt(s,[[96,30,3],[103,28,5],[111,30,4]],l,33),qt(s,[[172,48,4],[180,45,6],[189,47,5]],l,51);let f={seed:4,
haze:["#ffffff",60],at:m=>r(m,.66),to:84};Ta(s,{...f,tops:Bo(4,34-z*.28,58,1.05),base:76,c:P(n.far,"#ffffff",.2),cap:c?.8:.44}),Ta(s,{...f,seed:9,tops:Bo(9,20-z*.12,43,1.1),base:80,
c:P(n.far,"#5a78a0",.22),snow:c?"#ffffff":null});let k=(m,y,b,g,M)=>{for(let x=$;x<K;x++){let v=Math.round(y-Ht(x,m,g)*b);for(let W=v;W<Bt;W++){let A=ri(x*.6,W*2,m,7)+(me(x,W)-.5)*
.16;s.put(x,W,W===v?P(M,"#ffffff",e?.16:.4):A>.62?P(M,"#ffffff",.14):A<.34?P(M,"#205060",.13):M)}}};k(4,80,16,40,r(P(n.near,n.far,.45))),k(9,84,11,34,r(n.near));let d=74,u=Math.round(
80-Ht(d+8,9,34)*8);s.block(d+14,u-25,4,10,r("#a5685a"),r(tt,.1)),s.rect(d+14,u-22,4,1,r("#7c4a44")),s.rect(d+14,u-25,4,1,r(c?"#ffffff":"#c88a78")),Tn(s,d,u-11,22,12,r("#f6ead6"),{seed:3,
foot:r("#a89a92")}),s.part(m=>{let[y,b,g]=zt(c?"#dce9f6":"#cc6248").map(M=>r(M));for(let M=0;M<10;M++)for(let x=-3+(9-M)*.75;x<25-(9-M)*.75;x++)m.put(d+x,u-20+M,c?M>7?r("#a84a3a"):
E(x*3+M)>.86||x>15?b:r("#ffffff"):M%3===2||V(Math.round(x)+M/3*2,4)<1?y:M<4?g:b)},r(tt,.1)),s.block(d+4,u-8,5,5,e?"#ffd87a":"#8fd0ea",r(tt,.1)),s.rect(d+6,u-8,1,5,r("#fff8e8")),s.rect(
d+4,u-6,5,1,r("#fff8e8")),s.block(d+14,u-8,5,9,r("#7a4a38"),r(tt,.1)),s.rect(d+14,u-8,2,9,r("#a86a4c")),e&&s.glow(d+6,u-6,12,9,"#ffc060",.7);for(let m=$-V($,11);m<K;m+=11){let y=Math.
round(85-Ht(m,9,34)*8);s.rect(m,y-7,2,8,r("#a47c58")),s.rect(m,y-7,1,8,r("#d0a87c")),c&&s.rect(m,y-8,2,1,r("#ffffff"));let b=Math.round(85-Ht(m+11,9,34)*8);for(let g of[5,2])s.line(
[[m+2,y-g],[m+11,b-g]],r("#bc926a"))}let w=(m,y,b,g)=>{c?(s.rect(m-1,y-4,3,5,r("#5f4436")),s.part(M=>{let x=Math.round(b*2.5);for(let v=0;v<x;v++){let W=v%7*.55+v/x*b*.72;for(let A=-W;A<=
W;A++)M.put(m+A,y-3-x+v,r(v%7<2?A<W*.4?"#ffffff":"#c8dcee":A<0?n.leaf:P(n.leaf,"#17334a",.4)))}},r(tt,.1))):(s.part(M=>{for(let x=0;x<b*1.1;x++){let v=2+(x<2?1:0)+(b>11?1:0);for(let W=-v;W<
v;W++)M.put(m+W,y-1-x,r(E(W*5+(x>>1))>.78?"#6a4432":W<-v+2?"#b88460":W>v-2?"#6a4432":"#8a5c40"))}}),s.part(M=>Ne(M,m+.5,y-b*1.6,b,r(n.leaf),g),r(P(n.leaf,tt,.75),.4)))},p=Math.round(
-z*.13);w(38,86,8,8),w(12,89,14+p,3),w(156,86,8,11),w(182,89,15+p,5);for(let m=$-V($,47)+8;m<K;m+=47)(m<-4||m>198)&&w(m,87,9+E(m)*5+p/2,m);for(let m=$;m<K;m++){let y=Math.round(88+
Ht(m,15,30)*2);for(let b=y;b<Bt;b++){let g=(b-y)/16+(me(m,b)-.5)*.2,M=c?g<.35?"#ffffff":g<.75?"#e6f1fa":"#cfe2f2":g<.3?n.top:P(n.top,"#2f7a3c",g<.72?.16:.3);s.put(m,b,r(b===y?P(n.top,
"#ffffff",.45):t==="autumn"&&g>=.3?P(n.top,"#9a6a34",g<.72?.2:.36):M)),!c&&E(m*2.7+b*19)>.97&&s.rect(m,b-1,1,2,r(P(n.top,"#2f6a34",.45)))}}if(c)Ro(s,14,92,Bt-2,r("#ffffff"),r("#b8d\
0e8"),{seed:3});else{let m=n.top;_a(s,46,91,Bt-1,[P(m,"#1f5a34",.5),P(m,"#2f7a3c",.24),P(m,"#fdffd0",.45)].map(y=>r(y)),{seed:5})}for(let m=0;m<Ce(24);m++){let y=Fe(E(m+21)),b=93+E(
m+31)*10,g=r(n.dots[m%3],.4);c||t==="autumn"?s.rect(y,b,2+m%2,1,g):(s.rect(y-1,b,3,1,g),s.rect(y,b-1,1,3,g),s.put(y,b,r("#f0a030",.4)))}return!e&&!c&&Ee(s,Bt-1,1,P(n.top,"#2f6a34",
.4)),s}var ca=80,H1=60/2,we=194,gr=(a,t)=>{let e=a.ox;a.ox=0,we=a.w,t(),a.ox=e};function f3(a,{wall:t,skirt:e,floor:o,stone:i,tile:s=1}){let{oy:r}=a;for(let l=Math.ceil(-z/s);l>=0;l--)a.oy=
r-l*s,a.rect(0,0,we,ca,t[0]),t[1](a,l);a.oy=r;let[n,c,h]=zt(o);a.rect(0,ca,we,Bt-ca,c);for(let l=ca;l<Bt;l++){let f=(l-ca)/(104-ca),k=1+f*.55;i&&[3,9,17].includes(l-ca)&&a.rect(0,l,
we,1,n);for(let d=-Math.ceil(we/24);d<=we/24;d++){let u=we/2+(d+(i&&f>.4?.5:0))*(i?19:12)*k;a.put(u,l,n),a.put(u+1,l,h)}}for(let l=0;l<we/5.7;l++)a.rect(E(l+3)*we,ca+3+E(l+50)*20,2+
E(l+9)*5,1,l%2?P(c,n,.45):P(c,h,.5));a.rect(0,ca-5,we,5,zt(e)[1]),a.rect(0,ca-5,we,1,zt(e)[2]),a.rect(0,ca-1,we,1,zt(e)[0]),a.rect(0,ca,we,1,tt)}var fi=(a,t=.5)=>gr(a,()=>a.shade((e,o)=>t*
Math.max(1-e/26,1-(we-1-e)/26,o<z+16?1-(o-z)/16:0)**1.4)),Fi=(a,t)=>{gr(a,()=>a.wood(-2,z-2,we+4,7,t))},ke=(a,t,e,o)=>{a.rect(t,e,o,1,"#17131c80"),a.rect(t+1,e+1,o-2,1,"#17131c50")};
function ki(a,t,e,o,i,s,r){a.block(t,e,o,i,s);let n=new Ca(o-4,i-4);r(n),a.part(c=>c.rect(t+2,e+2,o-4,i-4,"#000000"),zt(s)[0]),a.paste(n,t+2+a.ox,e+2+a.oy)}function eo(a,t,e,o,i,s,r){
ki(a,t,e,o,i,s,r);let[,n,c]=zt(s),h=t+(o>>1),l=e+Math.round(i*.45);a.rect(h-1,e+2,2,i-4,n),a.rect(t+2,l,o-4,2,n),a.rect(h-1,e+2,1,i-4,c),a.rect(t+2,l,o-4,1,c),a.block(t-2,e+i,o+4,3,
s)}var k3=(a,t,e,o,i="#ffd98a")=>{a.rect(t,z+5,1,e-z-5,tt),a.part(s=>{let[r,n,c]=zt(o);for(let h=0;h<7;h++){let l=2+h;s.rect(t-l,e+h,l*2+1,1,n),s.rect(t-l,e+h,2,1,c),s.rect(t+l-1,e+
h,2,1,r)}}),a.rect(t-4,e+8,9,1,"#fff6d8"),a.rect(t-2,e+9,5,1,"#fff6d8"),a.glow(t,e+12,46,52,i,.42)},za=(a,t,e,o,i,s=16,r=1)=>{ke(a,t-7,e,14);let[n,c,h,l]=zt(i);for(let f=0;f<7;f++){
let k=(f-3)*3.4+(E(f+r)-.5)*2,d=s*(.75+E(f+r*7)*.35)-Math.abs(f-3)*1.6;a.part(u=>{for(let w=0;w<=d;w++){let p=w/d,m=Math.sin(Math.min(1,p*1.1)*Math.PI)*2.6;for(let y=-m;y<=m;y++)u.
put(t+k*p*p*1.5+y,e-9-w,y<-1?h:y>1?n:c);u.put(t+k*p*p*1.5,e-9-w,f%2?h:l)}})}a.part(f=>{let[k,d,u]=zt(o);for(let w=0;w<9;w++){let p=6-(w>2?Math.floor((w-1)/3):0);f.rect(t-p,e-9+w,p*
2,1,w===3?k:d),f.rect(t-p,e-9+w,2,1,u),f.rect(t+p-2,e-9+w,2,1,k)}})},h3=["#b8402f","#d79a35","#3d6fa3","#4f8a56","#7b4f92","#c96a3a","#d8c9a0","#2f7f86"],Ma=(a,t,e,o,i)=>{for(let s=0;s<
o;){let r=h3[Math.floor(E(i+s)*h3.length)],n=2+Math.round(E(i+s+4)*1.4),c=7+Math.round(E(i+s+9)*3);if(s+n>o)break;if(E(i+s+77)>.1){let[h,l,f,k]=zt(r);a.rect(t+s,e-c,n,c,l),a.rect(t+
s,e-c,1,c,f),a.rect(t+s+n-1,e-c,1,c,h),a.rect(t+s,e-c+2,n,1,k)}s+=n}},zi=(a,t,e,o,i,s,r)=>{ke(a,t-1,e+i+1,o+2),a.wood(t,e,o,i,s);let[n]=zt(s),c=(i-3)/r.length;r.forEach((h,l)=>{let f=Math.
round(e+3+l*c),k=Math.round(e+3+(l+1)*c)-3;a.rect(t+3,f,o-6,k-f,P(n,tt,.45)),a.rect(t+3,f,o-6,2,tt),h(t+3,k,o-6)})},vs=(a,t,e,o,i)=>{a.rect(t+3,e+3,1,4,tt),a.rect(t+o-4,e+3,1,4,tt),
a.wood(t,e,o,3,i)},d3=(a,t,e,o,i)=>{let[s,r,n]=zt(o);for(let c=0;c<13;c++){let h=e/2+c*.8,l=c<1||c>11;if(a.rect(t-h,88+c,h*2,1,l?s:r),!l)if(a.rect(t-h+2,88+c,2,1,i),a.rect(t+h-4,88+
c,2,1,i),c===2||c===10)a.rect(t-h+2,88+c,h*2-4,1,i);else for(let f=0;f<h*2-14;f+=8)a.rect(t-h+8+f+c%2*1,88+c,c===6?4:2,1,c===6?i:n);c%2&&(a.put(t-h-1,88+c,i),a.put(t+h,88+c,i))}},Ui=(a,t)=>t.
forEach((e,o)=>a.rect(0,Math.floor(o*a.h/t.length),a.w,a.h,e)),Ln=(a,t,e)=>{a.part(o=>o.ell(t,e,13,13,"#8a6a4c")),a.ell(t,e,11,11,tt);for(let o=-10;o<=10;o++)for(let i=-10;i<=10;i++)
i*i+o*o<=102&&a.put(t+i,e+o,o<-3?"#1d2350":o<4?"#2d3270":"#4a4690");a.ell(t+4,e-4,4,4,"#fff0c4"),a.ell(t+2,e-5,3.4,3.4,"#1d2350");for(let[o,i]of[[-7,-5],[-4,4],[7,4],[-1,-8],[-7,2]])
a.put(t+o,e+i,"#fff6d8");a.rect(t-1,e-11,1,22,"#8a6a4c"),a.rect(t-11,e,22,1,"#8a6a4c")},di=(a,t,e)=>{a.block(t,26,16,56,"#3a4058");for(let o=0;o<8;o++){let i=29+o*6.4;a.rect(t+2,i,
12,5,"#1c2032"),a.rect(t+2,i,12,1,"#59617e");for(let s=0;s<3;s++)a.rect(t+3+s*2,i+2,1,2,"#3c445f");for(let s=0;s<2;s++){let r=["#5df08a","#5df08a","#5bc8ff","#ffc04d","#ff6a7a"][Math.
floor(E(e+o*3+s)*5)];a.rect(t+10+s*2,i+2,1,1,r)}}a.glow(t+11,54,18,34,"#5de0c0",.22)},hl=(a,t,e)=>{a.rect(t,z+5,1,e-z,tt),a.part(o=>{o.ell(t,e+9,8,9,"#e8583c"),o.ell(t-2,e+7,5,6,"#\
ff8a5c");for(let i=0;i<5;i++)o.rect(t-8,e+2+i*3.6,17,1,"#b83a2c");o.rect(t-3,e-1,7,2,"#33242a"),o.rect(t-3,e+18,7,2,"#33242a")}),a.glow(t,e+10,32,32,"#ff9a5a",.55)},Vo=(a,t,e,o,i,s)=>{
ke(a,t-o/2,e,o),a.part(r=>{let[n,c,h]=zt(s);for(let l=0;l<i;l++){let f=o/2-2+Math.sin((l+.5)/i*Math.PI)*2,k=l===3||l===i-4;for(let d=-f;d<f;d++)r.put(t+d,e-i+l,k?d<-f*.4?"#b8bcc8":
"#7a7e90":V(Math.round(d),5)===0?n:d<-f*.4?h:d>f*.6?n:c)}r.ell(t-.5,e-i,o/2-2.5,1.6,zt(s)[2])})},Ki=(a,t,e,o)=>{a.part(i=>(i.ell(t,e,o,o,"#b88a3c"),i.ell(t-.6,e-.6,o-1,o-1,"#e0b65c"))),
a.ell(t,e,o-3,o-3,tt);for(let i=-o;i<=o;i++)for(let s=-o;s<=o;s++)s*s+i*i<(o-4)**2&&a.put(t+s,e+i,i<-o/3?"#4fb0d0":i<o/4?"#3892bc":"#2873a0");for(let i=0;i<8;i++){let s=i/8*Math.PI*
2;a.put(t+Math.cos(s)*(o-1.5),e+Math.sin(s)*(o-1.5),"#6b4a18")}a.line([[t-o/2,e-o/3],[t-o/5,e-o/1.7]],"#d8f6ff"),a.rect(t+o/3,e-3,1,1,"#d8f6ff"),a.rect(t+o/3-1,e+2,1,1,"#d8f6ff"),a.
glow(t,e,o*2.6,o*2.6,"#6fd8ff",.3)};var Fn=67,xb=153,vb=108,u3=(a,t,e)=>{a.ox+=t,e(),a.ox-=t},g3=(a,t)=>{let e=[];for(let i=0;;i++){let s=xb+i*vb,r=Fn-s+56>-a.ox,n=Fn+s-56<a.w-a.ox;if(!r&&!n)break;r&&e.push([Fn-s,i%2]),
n&&e.push([Fn+s,1-i%2])}let o=z<-34;o&&u3(a,Fn,()=>b3[t](a,!0));for(let[i,s]of e)u3(a,i,()=>{Eb[t][s](a),o&&b3[t](a,!1)})},F1=(a,t,e,o=tt)=>a.rect(t,z+5,1,e-z-5,o),M3=(a,t,e,o=6)=>{
a.part(i=>(i.rect(t,e-o,3,o,"#f4e8cc"),i.rect(t+2,e-o,1,o,"#cdb890"))),a.rect(t+1,e-o-3,1,2,"#ffd45e"),a.glow(t+1,e-o-3,12,12,"#ffb84a",.6)},w3=(a,t,e,o,i)=>{a.wood(t-9,e-2,19,2,"#\
6b4228"),a.part(s=>{let[r,n,c]=zt(o);for(let h=0;h<32;h++){let l=h>26?h-26:0;for(let f=-7;f<=7;f++)Math.abs(f)>=l&&s.put(t+f,e+h,f<-5?c:f>5?r:n)}}),a.rect(t-5,e+2,11,1,"#e8c05a"),a.
art(t-3,e+8,i,{y:"#ffd86a",d:"#d8983a"})},$1=(a,t,e,o,i="#c98a52")=>{F1(a,t,e-8,"#d8c9a0");for(let c=0;c<9;c++)for(let h of[-1,1])a.put(t+h*c*.7,e-8+c,"#d8c9a0");let[s,r,n]=zt(o);a.
part(c=>{for(let h=-7;h<=7;h++)for(let l=0;l<5-Math.abs(h)/3;l++)c.put(t+h,e-1-l,(h+l)%3?r:n);for(let[h,l]of[[-8,13],[-5,7],[5,10],[8,16]])for(let f=0;f<l;f++)c.rect(t+h+(f%4<2?0:1),
e-1+f,2,1,f%3===0?n:f%3===1?r:s)}),a.part(c=>{let[h,l,f]=zt(i);for(let k=0;k<7;k++){let d=6-Math.max(0,k-3);c.rect(t-d,e+k,d*2+1,1,k%3===2?h:l),c.rect(t-d,e+k,2,1,f)}})},fl=(a,t,e,o,i,s)=>{
ke(a,t-1,e+i,o+2),a.wood(t+2,e+3,4,i-3,s),a.wood(t+o-6,e+3,4,i-3,s),a.wood(t,e,o,4,s)},kl=(a,t,e,o,i,s)=>{for(let r of[1,-1])a.part(n=>{let[c,h,l]=zt(s);for(let f=0;f<i;f++){let k=9-
Math.round(3*Math.sin(f/i*Math.PI)),d=r>0?t:t+o-k;n.rect(d,e+f,k,1,h);for(let u=1;u<k;u+=3)n.put(d+u,e+f,l);n.put(d+k-1,e+f,c)}});a.wood(t-4,e-3,o+8,3,"#c99b5a")},Mr=a=>{Ui(a,["#8f\
d2e6","#b4e4e2","#d6f0d8"]),a.ell(5,a.h-1,11,8,"#5fa85a"),a.ell(a.w-6,a.h,12,7,"#4b9150"),a.ell(a.w-9,7,4,1.5,"#ffffff"),a.ell(a.w-6,6,2,1.5,"#ffffff")},p3=a=>{Ui(a,["#5a4a94","#a8\
608c","#e8886a","#fbc27c"]);for(let t=0;t*5<a.w;t++){let e=6+t*7%5*2;a.rect(t*5,a.h-e,5,e,"#3f3266");for(let o=1;o<e-1;o+=3)(t+o)%4&&a.rect(t*5+1+o%2*2,a.h-e+o,1,1,"#ffd98a")}},Ob=(a,t,e)=>a.
part(o=>o.art(t,e,[".....ww......",".....bww.....","......bww.gg.","bwwwwwwwwwggk",".bwwwwwwwwggoo","...bbwwwww...",".....bww.....","....bww......"],{w:"#f4ecdc",b:"#b8a88e",g:"#3f\
8a68",k:"#1c2a28",o:"#f0a030"})),Wb=(a,t,e)=>{a.rect(0,0,a.w,a.h,"#a9cbd0"),a.rect(0,a.h-2,a.w,2,"#7fae72");let o=a.w/2;a.poly([[o-5,a.h-7],[o,a.h-12],[o+5,a.h-7]],t),a.rect(o-4,a.
h-7,8,6,e),a.rect(o-1,a.h-4,2,3,"#5b4030")},dl=(a,t,e,o,i)=>{let s=o/2;a.part(r=>{r.ell(t+s-.5,e+s,s,s,"#8a8f98"),r.rect(t,e+s,o,i-s,"#8a8f98")}),a.part(r=>{r.ell(t+s-.5,e+s,s-3,s-
3,"#9fdaf0"),r.rect(t+3,e+s,o-6,i-s-3,"#c4ecf4")}),a.ell(t+s-4,e+s+4,5,2,"#ffffff"),a.ell(t+s-1,e+s+2,3,2,"#ffffff"),a.rect(t+s-1,e+2,2,i-4,"#6a7080"),a.rect(t+3,e+s+6,o-6,2,"#6a70\
80"),a.block(t-2,e+i,o+4,3,"#a4a8b0")},L1=(a,t)=>{for(let[e,o,i,s]of t)a.part(r=>{let[n,c,h]=zt(i);r.ell(e,o-5,s,4,c),r.rect(e-s+1,o-7,1,4,h),r.rect(e+s-1,o-6,1,3,n),r.rect(e-2,o-11,
5,2,c),r.rect(e-2,o-11,5,1,h)})},y3=(a,t,e,o,i)=>{ke(a,t-1,e+1,i*8+2);for(let s=0;s<o;s++)for(let r=0;r<i-s%2;r++)a.block(t+r*8+s%2*4,e-4-s*5,7,4,["#c4633f","#b4553a","#d57a55"][(s*
2+r)%3])},m3=["..yyy..",".yyd...","yyd....","yyd....","yyd....",".yyd...","..yyy.."],_b=["...y...","...y...","..yyy..","yyyyyyy","..yyy..",".yy.yy.",".y...y."],b3={cobble(a,t){let e=t?
-8:0,o=-14;F1(a,e,o-9,"#8a8494");for(let i=0;i<9;i++)for(let s of[-1,1])a.put(e+s*i*1.8,o-9+i,"#8a8494");a.wood(e-18,o,37,4,"#7a4a2e");for(let i of[-17,-6,4,15])M3(a,e+i,o,5);a.glow(
e,o-4,44,30,"#ffb84a",.3),w3(a,-47,-42,"#6a4a9a",m3),w3(a,t?72:46,-42,"#3f6a8a",_b)},rollo(a,t){$1(a,-40,-16,"#5aa848"),$1(a,2,t?-34:-26,"#7cc45a","#8fb0c4"),$1(a,43,-14,"#4f9f6a",
"#d8a45a")},bruno(a,t){for(let e of t?[-39,-7,25]:[-46,-14,18])ki(a,e,-44,28,24,"#7d4c30",o=>{o.rect(0,0,24,20,"#fdf0d6");for(let i=6;i<24;i+=6)o.rect(i-1,0,1,20,"#b98a60");for(let i=6;i<
20;i+=7)o.rect(0,i,24,1,"#b98a60")});a.glow(0,-30,62,34,"#ffd9a0",.35)},gus(a,t){for(let[e,o]of[[-38,-20],[-20,-31],[-2,-42]])Ob(a,e,o);a.part(e=>{for(let o=0;o<21;o++){let i=10-Math.
max(0,6-o,o-14);e.rect(38-i,-44+o,i*2+1,1,"#f4ecdc")}});for(let e=0;e<19;e++){let o=9-Math.max(0,5-e,e-13);a.rect(38-o,-43+e,o*2+1,1,"#d0453c")}a.art(31,-36,["ww.www.w.ww","w...w.w\
.www",".w..w.w.ww.","ww..w.w.w.."],{w:"#ffffff"}),t&&(a.block(-66,-40,22,8,"#3f7a9a"),a.rect(-63,-37,16,1,"#e8f4f8"),a.rect(-63,-35,11,1,"#e8f4f8"))},moby(a){Ki(a,-34,-24,15),Ki(a,
34,-24,15),a.part(t=>{for(let e=-17;e<=17;e++){let o=-42+Math.round((1-(e/17)**2)*5),i=o+20+Math.round((1-(e/17)**2)*6);for(let s=o;s<=i;s++)((e+s+100)%6===0||(e-s+102)%6===0||s===
o)&&t.put(e,s,"#d8c49a")}},"#1d3f6380");for(let[t,e]of[[-13,-39],[-4,-37],[5,-37],[14,-40]])a.part(o=>(o.ell(t,e,2,2,"#e0763c"),o.put(t-1,e-1,"#ffb884")));a.part(t=>t.art(-5,-26,["\
....o...",".o.ooo.o",".ooohooo","..ooooo.","..oo.oo."],{o:"#f0885c",h:"#ffc4a0"}))},brick(a,t){if(!t){dl(a,-14,-46,28,36);return}dl(a,4,-48,28,36),a.wood(-46,z+7,4,9,"#8a5a3a"),a.part(
e=>(e.ell(-44,z+19,4,4,"#8a93a0"),e.ell(-44,z+19,1.4,1.4,"#3a3f4a"))),a.rect(-48,z+19,1,-26-z,"#d8b878"),a.part(e=>{for(let o=0;o<10;o++)e.rect(-54+o*.3,-6+o,13-o*.6,1,o===3?"#5a64\
72":"#98a4b0");e.rect(-53,-5,2,8,"#d0d8e0"),e.rect(-53,-8,11,2,"#d8ccb4")})},nimbo(a){let t=(e,o)=>F1(a,e,o,"#8a80c4");for(let[e,o,i]of[[-44,-20,1],[6,-30,1.3],[48,-16,1]])t(e,o),a.
part(s=>{s.ell(e,o,6*i,4*i,"#e8ecff"),s.ell(e-6*i,o+2,4*i,3*i,"#e8ecff"),s.ell(e+6*i,o+2,5*i,3*i,"#e8ecff"),s.rect(e-9*i,o+3*i,19*i,2,"#b0b4e4"),s.ell(e-2,o-2,3*i,1.6,"#ffffff")},"\
#2c2858");t(-20,-36),a.part(e=>e.art(-24,-36,m3,{y:"#fff0b4",d:"#e8c46a"}),"#2c2858"),a.glow(-21,-33,16,16,"#ffe8a0",.4);for(let[e,o]of[[-32,-42],[-7,-18],[26,-44],[31,-22]])t(e,o),
a.part(i=>i.art(e-2,o,["..y..",".yyy.","yyyyy",".yyy.",".y.y."],{y:"#ffe27a"}),"#2c2858")},nook(a){let t=[[-46,"#d9785a","#f2e2be",9],[-33,"#5f8fb0","#e8d0a8",12],[-19,"#6f9a5c","#\
f0dcc0",8],[-6,"#d0a040","#f4e6d8",11]];vs(a,-52,-14,58,"#8a5a38");for(let[e,o,i,s]of t)a.part(r=>{let[n,c,h]=zt(o);r.rect(e+1,-14-s,9,s,i);for(let l=0;l<6;l++)r.rect(e+5-l,-20-s+l,
1+l*2,1,l===5?n:l<2?h:c);r.rect(e+4,-18,3,4,"#5b4030"),r.rect(e+2,-13-s,2,2,"#ffe08a"),r.rect(e+7,-13-s,2,2,"#ffe08a")});a.part(e=>{for(let o=0;o<9;o++)e.rect(34-o,-46+o,1+o*2,1,o>
6?"#5a3220":"#8a5232");e.rect(27,-37,15,15,"#a86a3e"),e.rect(27,-37,2,15,"#c88a58"),e.ell(34,-29,5,5,"#f8efd8"),e.rect(32,-41,5,4,"#3a2018")}),a.rect(34,-32,1,4,tt),a.rect(34,-29,3,
1,tt);for(let[e,o]of[[30,11],[38,7]])a.rect(e,-21,1,o,"#6a5a48"),a.part(i=>i.rect(e-1,-21+o,3,6,"#7a5a34"))}},Eb={cobble:[a=>{Ln(a,6,27),fl(a,16,60,32,23,"#6e4429"),a.part(t=>{for(let e=0;e<
9;e++)t.rect(20+(e%3===2?1:0),60+e,24-(e%3===2?2:0),1,e===7?"#e8c05a":"#7a4a9a")}),a.block(27,56,10,3,"#c99b3e"),a.part(t=>{t.ell(31.5,49,7,7,"#7a6ad0"),t.ell(30,47,4.5,4.5,"#a89af\
0"),t.rect(28,45,2,2,"#ffffff")}),a.glow(32,49,20,20,"#a08aff",.5),M3(a,42,60,8),Vo(a,-36,86,22,24,"#7a4a30")},a=>{zi(a,-44,18,34,61,"#6e4429",[(t,e,o)=>Ma(a,t+1,e,o-2,61),(t,e)=>L1(
a,[[t+5,e,"#5f8a6a",4],[t+14,e,"#a85a6a",3],[t+23,e,"#6a7ab0",4]]),(t,e,o)=>Ma(a,t+1,e,o-8,87),(t,e,o)=>Ma(a,t+1,e,o-2,17)]),Ln(a,22,27),a.part(t=>{t.rect(6,36,2,34,"#a8713f");for(let e=0;e<
14;e++)t.rect(4-e/4,70+e,6+e/2,1,e<2?"#d6453d":e%3?"#e0b45e":"#b8883c")}),Vo(a,34,86,22,19,"#7a4a30")}],rollo:[a=>{eo(a,-8,14,32,30,"#e2d3ae",Mr),za(a,36,86,"#7a6ab0","#4f9f4a",30,
11),a.oy+=5,fl(a,-14,64,40,15,"#96653f"),a.part(t=>t.rect(-9,48,30,16,"#b8dcd4")),a.rect(-9,59,30,5,"#7a5236"),a.rect(-9,58,30,1,"#5aa848");for(let[t,e]of[[-5,6],[0,9],[6,5],[12,8],
[17,5]])a.rect(t,58-e,1,e,"#2f7a42"),a.ell(t,58-e,2,2,"#63b552");a.rect(-7,50,1,6,"#ffffff"),a.rect(-9,48,30,1,"#e8fff8"),a.oy-=5,za(a,-38,86,"#c4643c","#7fb84a",36,4)},a=>{za(a,-38,
87,"#d8b26a","#4f9f4a",24,8),eo(a,-20,14,32,30,"#e2d3ae",Mr),zi(a,22,34,28,47,"#7a5236",[(t,e,o)=>Ma(a,t+1,e,o-2,23),(t,e)=>L1(a,[[t+5,e,"#e0a45a",4],[t+16,e,"#5fb0c4",4]]),(t,e,o)=>Ma(
a,t+1,e,o-6,48)]),ke(a,-20,86,32),a.part(t=>{t.ell(-4,78,16,9,"#e0763c"),t.ell(-7,73,10,5,"#ff9a5c"),t.ell(-9,72,5,2,"#ffc08a"),t.rect(-19,84,31,2,"#b8542a")})}],bruno:[a=>{ki(a,-26,
16,60,64,"#7d4c30",t=>{t.rect(0,0,56,60,"#fdf0d6");for(let e=7;e<56;e+=7)t.rect(e,0,1,44,"#b98a60");for(let e=8;e<44;e+=9)t.rect(0,e,56,1,"#b98a60");t.rect(0,44,56,16,"#a8713f"),t.
rect(0,44,56,1,"#7d4c30"),t.rect(27,0,3,60,"#7d4c30"),t.rect(23,28,2,6,"#5a3424"),t.rect(32,28,2,6,"#5a3424")}),a.glow(4,36,44,38,"#ffd9a0",.3),za(a,44,88,"#5a6f86","#5a9a4c",22,5),
za(a,-40,87,"#8a5736","#6fae58",30,2)},a=>{hl(a,40,12),ke(a,-42,86,44),a.part(t=>{let[e,o,i]=zt("#c08a50");for(let s=0;s<26;s++)for(let r=0;r<42;r++)t.put(-41+r,60+s,r%7===0?e:r<7?
i:r>35?e:o);t.rect(-41,66,42,2,"#e0b45e"),t.rect(-41,79,42,2,"#e0b45e"),t.rect(-39,60,38,2,"#8fd8e0")}),a.part(t=>t.art(-8,52,["..yyy..","..yky..","o.yyy..",".yyyyyy",".yyyyy."],{y:"\
#ffd84a",k:"#33242a",o:"#f08a3c"})),a.wood(-30,14,20,2,"#5a3424"),a.part(t=>t.rect(-28,16,16,34,"#f8efd8")),a.wood(-30,50,20,2,"#5a3424"),a.ell(-20,24,4,4,"#e0604a"),a.poly([[-27,44],
[-21,33],[-14,44]],"#7a86a8"),zi(a,12,48,24,33,"#8a5736",[(t,e,o)=>a.part(i=>(i.rect(t+2,e-4,o-5,4,"#f4ead8"),i.rect(t+2,e-8,o-5,4,"#7fb4d0"))),(t,e,o)=>a.part(i=>(i.rect(t+2,e-4,o-
5,4,"#e08a7a"),i.rect(t+2,e-8,o-5,4,"#f4ead8")))])}],gus:[a=>{eo(a,-12,14,34,32,"#f6eeda",Mr),kl(a,-17,12,44,38,"#e0a84a"),ke(a,24,87,26),a.part(t=>{t.rect(20,58,6,2,"#d0453c");for(let e=0;e<
14;e++)for(let o=e/3;o<26-e/4;o++)(e%4===0||Math.round(o)%4===0||e===13)&&t.put(25+o,60+e,"#c8d0dc");t.rect(28,78,21,2,"#8a93a4"),t.rect(28,73,2,6,"#8a93a4"),t.ell(31,84,2.4,2.4,"#\
3a3f4a"),t.ell(46,84,2.4,2.4,"#3a3f4a")});for(let[t,e]of[[30,"#e8a24a"],[36,"#6fae58"],[42,"#d8655a"]])a.part(o=>o.ell(t,58,3.4,4,e));ke(a,-42,86,20),a.part(t=>{t.ell(-33,50,8,5,"#\
e05a4a"),t.rect(-41,50,17,35,"#d0453c"),t.rect(-41,50,3,35,"#f08070"),t.rect(-27,50,3,35,"#9a2f2c"),t.rect(-42,83,19,3,"#5a2024")}),a.rect(-38,55,11,2,"#33141a"),a.rect(-37,62,9,7,
"#f4ecdc")},a=>{ke(a,-42,86,24);for(let t=0;t<4;t++)a.part(e=>{if(e.rect(-40,72-t*7,18,3,t%2?"#f0ece0":"#5fae9a"),e.rect(-40,60-t*7,3,14,t%2?"#f0ece0":"#5fae9a"),!t)for(let o of[-39,
-25])e.rect(o,75,2,11,"#c8ccd8")});eo(a,-8,14,34,32,"#f6eeda",Mr),kl(a,-13,12,44,38,"#d8655a"),ke(a,-10,84,40),a.wood(-8,58,36,25,"#b07a4a",8);for(let t of[62,70,78])a.block(6,t-1,
8,2,"#e8c05a");for(let t of[-6,4,14])a.part(e=>e.art(t,51,["..yyy.","o.yky.","..yyy.","yyyyyy",".yyyyy",".yyyy."],{y:"#ffd84a",k:"#33242a",o:"#f08a3c"}));a.part(t=>{t.rect(42,40,2,
44,"#e8e0d0");for(let e=0;e<26;e++)t.rect(43-(3+Math.sin(e/26*3)*2),22+e,7+Math.sin(e/26*3)*4,1,(e>>2)%2?"#e8583c":"#fff0dc");t.rect(36,84,14,3,"#7a8090")})}],moby:[a=>{Ki(a,4,36,14),
ke(a,16,86,34),a.part(t=>{let e="#8a98a8";t.ell(33,42,5,5,e),t.rect(31,46,5,36,e),t.rect(24,51,19,4,e);for(let o=-15;o<=15;o++)t.rect(33+o,82-o*o/14,2,5,e);for(let o of[-1,1])t.poly(
[[33+o*11,66],[33+o*19,66],[33+o*17,74]],e);t.rect(31,46,1,36,"#c4d0dc"),t.rect(24,51,19,1,"#c4d0dc")}),a.ell(33,42,2.4,2.4,"#2f5f8c"),Vo(a,-20,86,24,27,"#a06c42"),Vo(a,-42,87,18,18,
"#8a5a38"),a.part(t=>{for(let e=0;e<3;e++)for(let o=0;o<6.3;o+=.05)t.put(-30+Math.cos(o)*(6-e),34+Math.sin(o)*(10-e),e%2?"#a88248":"#e0c080")}),a.block(-32,21,4,4,"#c99b3e")},a=>{Ki(
a,-6,36,14),a.part(t=>{for(let e=12;e<56;e++){let o=(e-12)/43,i=48+Math.sin(o*Math.PI)*17;t.rect(e,i,1,4+Math.sin(o*Math.PI)*6,e%6<3?"#e8d8b4":"#d8655a"),e>20&&e<48&&t.rect(e,i-1,1,
2,"#fff4dc")}});for(let t of[11,55])a.block(t-1,45,4,4,"#c99b3e");ke(a,-43,86,30),a.wood(-42,71,28,15,"#a8713f",5),a.part(t=>{for(let e=0;e<4;e++)t.art(-40+e*6,65+e%2,[".bbb.b","bw\
wwbb",".www.b"],{b:"#7aa8cc",w:"#dcecf4"})}),Vo(a,0,87,18,16,"#8a5a38")}],brick:[a=>{dl(a,-12,11,28,36),y3(a,20,86,6,4),ke(a,-34,87,44),a.part(t=>{for(let e=0;e<14;e++)t.rect(-22+e*
.7,64+e,28-e*1.3,1,e<2?"#7fd0a4":"#4f9f78");t.rect(-42,72,24,2,"#a8713f"),t.rect(-20,77,2,9,"#5a6472"),t.ell(4,82,5,5,"#3a3f4a"),t.ell(4,82,2,2,"#c8ccd8")}),a.part(t=>(t.ell(-8,63,
11,4,"#d8ccb4"),t.ell(-10,61,6,2,"#f4ecd8")))},a=>{y3(a,-48,87,4,3),dl(a,-14,11,28,36),vs(a,22,34,28,"#8a5a3a"),L1(a,[[27,34,"#7f9a90",4],[36,34,"#c4643c",3],[45,34,"#e0a45a",4]]),
fl(a,-14,62,58,24,"#a8713f"),a.block(-6,54,14,5,"#6a7486"),a.block(-2,59,6,3,"#4a5262"),a.part(t=>{t.rect(20,58,18,3,"#d0d8e0"),t.rect(36,55,6,6,"#d0603c");for(let e=20;e<36;e+=2)t.
put(e,61,"#98a4b0")}),a.part(t=>(t.rect(8,76,20,9,"#e8b84a"),t.rect(8,76,20,2,"#ffe08a"),t.rect(15,73,6,3,"#4a5262")))}],nimbo:[a=>{ke(a,12,82,36),di(a,14,12),di(a,31,25),eo(a,-32,
15,38,33,"#d8d4f0",p3),a.glow(-13,34,44,40,"#ffb088",.3),ke(a,-36,86,40),a.block(-34,68,22,17,"#c89a68"),a.rect(-25,69,4,15,"#e8c898"),a.block(-12,73,16,12,"#b88858"),a.rect(-6,74,
3,10,"#e8c898"),a.block(-30,57,14,11,"#d8aa78"),a.rect(-25,58,3,9,"#f0d4a8"),za(a,-44,87,"#5a6ab0","#6fc4a0",24,6)},a=>{eo(a,-40,15,38,33,"#d8d4f0",p3),a.glow(-21,34,44,40,"#ffb088",
.3),a.rect(-42,86,42,1,"#2c285880"),a.part(t=>{for(let[e,o,i]of[[-34,76,8],[-22,74,9],[-10,76,8]])t.ell(e,o,i,i*.7,"#e8ecff");t.rect(-42,77,41,5,"#e8ecff"),t.rect(-40,80,37,2,"#b0b\
4e4"),t.ell(-24,70,5,2,"#ffffff")},"#2c2858"),a.part(t=>(t.rect(-39,65,13,6,"#ff9ab8"),t.rect(-38,65,11,2,"#ffc4d4"))),ke(a,8,82,36),di(a,10,33),di(a,27,52)}],nook:[a=>{eo(a,-14,14,
34,32,"#a8804e",Mr),kl(a,-19,12,44,38,"#8a9ab0"),fl(a,-14,64,34,20,"#8a5a38"),a.part(t=>{t.ell(3,58,7,5,"#5f8fb0"),t.rect(1,51,5,2,"#5f8fb0"),t.rect(10,55,4,2,"#5f8fb0"),t.rect(-1,
56,2,3,"#b4dcec")});for(let t of[-10,13])a.part(e=>(e.rect(t,60,5,4,"#f4ecdc"),e.rect(t,60,1,4,"#ffffff")));za(a,38,86,"#5a7a86","#6f9a5c",34,7),zi(a,-50,30,24,53,"#7a4a2e",[(t,e,o)=>Ma(
a,t+1,e,o-1,9),(t,e,o)=>Ma(a,t+1,e,o-1,27),(t,e,o)=>Ma(a,t+1,e,o-1,55),(t,e,o)=>Ma(a,t+1,e,o-1,83)])},a=>{za(a,-40,87,"#a85a4a","#6f9a5c",26,9),eo(a,-24,14,34,32,"#a8804e",Mr),kl(a,
-29,12,44,38,"#8a9ab0"),ki(a,22,20,24,20,"#a8804e",t=>Wb(t,"#8a6aa0","#f4e6d8")),ke(a,14,85,38),a.wood(16,58,34,26,"#8f5a38",9);for(let t of[62,71,80])a.rect(30,t,6,1,"#e8c05a");a.
block(22,47,20,11,"#c98a52"),a.ell(28,52,3,3,P("#c98a52",tt,.6)),a.rect(34,50,6,2,"#ffe8a0"),a.rect(35,54,2,2,"#f4ecdc"),a.rect(39,42,1,5,"#8a93a0"),ke(a,-22,86,26),a.wood(-19,80,3,
6,"#7a4a2e"),a.wood(-2,80,3,6,"#7a4a2e"),a.part(t=>(t.rect(-21,72,24,8,"#b8564a"),t.rect(-21,72,24,2,"#dc8070")))}]};var Vi=(a,t,e)=>{gr(a,()=>f3(a,e)),Tb[t](a),g3(a,t)};function jb(a){Vi(a,"cobble",{tile:18,wall:["#4a3a4a",t=>{for(let e=0;e<9;e++)for(let o=-1;o<we/20;o++){let i=o*20+e%2*10,s=e*9,
r=P("#4f3f50","#5d4a5a",E(e*9+o));t.rect(i,s,19,8,r),t.rect(i,s,19,1,P(r,"#d8b0b0",.22)),t.rect(i,s+7,19,1,P(r,tt,.3)),t.rect(i+19,s,1,9,"#33273a"),t.rect(i,s+8,20,1,"#33273a"),E(e*
5+o*3)>.7&&t.rect(i+4+E(o)*8,s+3,3,1,P(r,tt,.25))}}],skirt:"#3c2f3e",floor:"#4b4450",stone:!0}),Fi(a,"#5b3a2a"),Ln(a,67,27),zi(a,5,18,34,59,"#6e4429",[(t,e,o)=>{Ma(a,t+1,e,o-12,11),
a.part(i=>i.ell(t+o-6,e-5,4,4,"#6fd0e8")),a.put(t+o-8,e-7,"#ffffff"),a.block(t+o-9,e-2,6,2,"#c99b3e")},(t,e,o)=>{for(let[i,s]of[[2,"#5fd06a"],[10,"#d85fc0"],[18,"#ffb23e"]])a.part(
r=>{r.rect(t+i+1,e-9,2,3,"#cfe6ee"),r.ell(t+i+1.5,e-4,3,3,s),r.rect(t+i,e-5,1,2,"#ffffff")}),a.rect(t+i+1,e-10,2,1,"#8a5a34")},(t,e,o)=>Ma(a,t+1,e,o-2,31),(t,e)=>{for(let o=0;o<4;o++)
a.part(i=>(i.rect(t+2+o*6,e-4,4,4,"#e8d6ac"),i.rect(t+2+o*6,e-4,1,4,"#fff6dc"),i.rect(t+3+o*6,e-3,2,2,"#b99a68")))}]),ke(a,84,81,46),a.block(90,z+6,32,36-z,"#5d5564");for(let t=37;t>
z+7;t-=8)a.rect(91,t,30,1,"#3f3946"),a.rect(t%16===5?100:111,t-7,1,7,"#3f3946");a.block(86,48,40,32,"#6b6272");for(let t=0;t<4;t++)for(let e=0;e<5;e++)a.rect(86+e*9+t%2*4,49+t*8,1,
7,"#474050");for(let t=1;t<4;t++)a.rect(86,48+t*8,40,1,"#474050");a.part(t=>{t.ell(106,64,13,11,"#1a1014"),t.rect(93,64,27,16,"#1a1014")}),a.glow(106,78,22,22,"#ff6a20",.9),a.wood(
96,76,20,4,"#5a3420"),a.block(83,42,46,5,"#7c7284");for(let[t,e]of[[88,9],[93,6]])a.part(o=>(o.rect(t,42-e,3,e,"#f4e8cc"),o.rect(t+2,42-e,1,e,"#cdb890"))),a.rect(t+1,39-e,1,2,"#ffd\
45e"),a.glow(t+1,39-e,12,12,"#ffb84a",.6);a.part(t=>t.art(111,32,[".ww.","wwww","wkwk","wwww",".ww.","gggg","gggg"],{w:"#e9e2d2",k:"#3a2f3a",g:"#8a3428"})),a.part(t=>t.art(119,34,[
"..e..",".eee.","eedde",".eee.","ggggg"],{e:"#b48cff",d:"#e6d3ff",g:"#c99b3e"})),a.glow(106,82,60,34,"#ff8a3a",.5),fi(a,.42)}function Ab(a){Vi(a,"rollo",{tile:30,wall:["#2f7258",e=>{
for(let o=0;o<6;o++)for(let i=0;i<we/16+1;i++){let s=i*16+o%2*8,r=o*15+4;for(let[n,c]of[[0,0],[1,-1],[2,-2],[3,-3],[1,0],[2,-1]])e.put(s+n,r+c,"#3f8a68"),e.put(s-n,r+c,"#3f8a68");e.
rect(s,r-1,1,5,"#276349")}}],skirt:"#7a5236",floor:"#a3703f"}),Fi(a,"#7a5236"),eo(a,49,14,32,30,"#e2d3ae",e=>{Ui(e,["#8fd2e6","#b4e4e2","#d6f0d8"]),e.ell(7,24,9,8,"#5fa85a"),e.ell(
20,25,11,7,"#4b9150"),e.ell(5,8,3,1.5,"#ffffff")}),ke(a,86,81,44),a.wood(88,62,4,19,"#8a5c38"),a.wood(124,62,4,19,"#8a5c38"),a.wood(108,62,16,13,"#96653f"),a.rect(108,68,16,1,"#5b3\
a24"),a.rect(115,65,3,1,"#ffd45e"),a.rect(115,71,3,1,"#ffd45e"),a.wood(84,58,48,4,"#b07a4a"),a.block(105,54,8,4,"#4b5160"),a.block(92,31,35,23,"#4b5160"),a.rect(94,33,31,18,"#16202\
b");let t=(e,o,i,s,r)=>(a.rect(e,o,i,s,"#33424f"),a.rect(e,o,i,2,r));a.line([[103,38],[107,38],[108,43],[111,43]],"#ffd45e"),a.line([[103,46],[107,46],[108,44],[111,44]],"#7fd858"),
a.line([[119,41],[121,41],[121,47]],"#ff8fc0"),t(96,35,7,6,"#7fd858"),t(96,43,7,6,"#5fc8e8"),t(111,39,8,8,"#d79aff"),t(118,47,6,3,"#ff8fc0"),a.glow(109,42,34,26,"#7ff0c0",.25),a.part(
e=>(e.rect(87,53,4,5,"#e85f5f"),e.rect(87,53,1,5,"#ff9a8a"),e.put(91,55,"#e85f5f"))),za(a,14,82,"#c4643c","#4f9f4a",34,3),za(a,31,84,"#d8b26a","#7fb84a",15,9),vs(a,5,30,26,"#8a5c38"),
a.part(e=>(e.rect(9,24,6,6,"#e8e0cc"),e.rect(9,24,1,6,"#ffffff"),e.rect(14,24,1,6,"#b8ab90")));for(let[e,o]of[[9,21],[11,19],[13,21],[12,22],[10,22]])a.part(i=>i.rect(e,o,2,2,"#63b\
552"));a.part(e=>(e.ell(23,26,3.5,3.5,"#e0567a"),e.line([[20,25],[26,28]],"#ff9db4"),e.line([[21,28],[25,23]],"#ff9db4"))),gr(a,()=>{a.part(e=>{for(let o=0;o<we;o++){let i=z+9+Math.
round(1.5*Math.sin(o/13));e.rect(o,i,1,4,"#6e4a30"),e.put(o,i,"#9a6d48"),e.put(o,i+3,"#4a3022")}});for(let e=0;e<we/12.5;e++){let o=4+e*12.5+E(e)*5,i=e%3===1?15+E(e+3)*10:5+E(e+8)*
5;for(let s=0;s<i;s++){let r=o+Math.sin(s/4+e)*1.4;a.put(r,z+13+s,"#2f6a35"),s%3===1&&a.part(n=>n.rect(r+(s%2?1:-3),z+13+s,2,2,s%2?"#7cc45a":"#5aa848"),"#1d4527")}}}),a.glow(64,26,
60,60,"#f4ffc8",.3),fi(a,.38)}function Sb(a){Vi(a,"bruno",{tile:76,wall:["#c08a58",t=>{for(let e=0;e<we;e+=12){t.rect(e,0,11,ca,P("#bd8756","#cc9a68",E(e))),t.rect(e,0,1,ca,"#dcb07\
c"),t.rect(e+11,0,1,ca,"#8d5d38");for(let o=0;o<9;o++)t.rect(e+2+E(e+o)*6,E(e+o*3)*76,1,3+E(o+e)*6,"#a9764a")}}],skirt:"#8a5736",floor:"#b8875a"}),Fi(a,"#7d4c30"),ki(a,44,15,56,38,
"#7d4c30",t=>{Ui(t,["#f6b98a","#f8cfa0","#fbe3bd"]),t.ell(38,12,6,6,"#fff6dc"),t.poly([[4,34],[22,9],[27,9],[46,34]],"#7f7bb0"),t.poly([[17,16],[22,9],[27,9],[32,16],[29,14],[26,18],
[23,14],[20,17]],"#fdf6f0");for(let e=0;e<9;e++)t.ell(e*7,34,6,5+E(e)*4,e%2?"#5d8a62":"#4b7a58")});for(let t of[46,83]){a.rect(t,17,15,34,"#fdf0d6");for(let e=0;e<=3;e++)a.rect(t+e*
5-(e===3?1:0),17,1,34,"#9a6844");for(let e=0;e<=4;e++)a.rect(t,17+e*8.4,15,1,"#9a6844")}a.glow(72,34,52,44,"#ffd9a0",.4),a.rect(21,z+5,1,7-z,tt),a.part(t=>{t.ell(21,21,8,9,"#e8583c"),
t.ell(19,19,5,6,"#ff8a5c");for(let e=0;e<5;e++)t.rect(13,14+e*3.6,17,1,"#b83a2c");t.rect(18,11,7,2,"#33242a"),t.rect(18,30,7,2,"#33242a")}),a.rect(21,33,1,4,"#ffd45e"),a.glow(21,22,
32,32,"#ff9a5a",.55),a.wood(6,46,30,2,"#6b3f28");for(let[t,e]of[[8,"#5f9fc4"],[18,"#f4ead8"],[27,"#e08a7a"]])a.part(o=>{let[i,s,r]=zt(e);o.rect(t,46,7,17,s),o.rect(t,46,2,17,r),o.rect(
t+6,46,1,17,i),o.rect(t,58,7,2,r)});ke(a,8,83,28),a.wood(9,69,26,14,"#a8713f",5);for(let t=0;t<5;t++)a.part(e=>(e.ell(12+t*5,67-t%2*2,3,3,"#f2b632"),e.put(11+t*5,65-t%2*2,"#fff0a8")));
a.part(t=>t.rect(19,72,6,6,"#f7e6c4")),a.ell(21.5,74.5,2,2,"#f2b632");for(let t=0;t<4;t++){let e=109+t*6,o=14+E(t)*14;a.part(i=>{i.rect(e,o,3,68-o,"#6fae58"),i.rect(e,o,1,68-o,"#a4\
d67a");for(let s=o+6;s<66;s+=10)i.rect(e,s,3,1,"#3f7a42")});for(let i=0;i<4;i++){let s=o+4+i*9,r=i%2?1:-1;a.part(n=>n.poly([[e+1+r*2,s],[e+1+r*7,s+2],[e+1+r*8,s+5],[e+1+r*3,s+2]],i%
2?"#8cc868":"#5a9a4c"),"#2a5230")}}ke(a,106,83,27),a.block(107,68,25,15,"#5a6f86"),a.rect(107,72,25,1,"#8fa8bd"),a.ell(119,77,3,3,"#8fa8bd"),fi(a,.4)}function Bb(a){Vi(a,"gus",{tile:14,
wall:["#7fa9b8",t=>{for(let e=0;e<we;e+=14)t.rect(e,0,7,ca,"#8db7c4"),t.rect(e,0,1,ca,"#a6cbd4");for(let e=0;e<6;e++)for(let o=0;o<we/14;o++)t.art(o*14+2,e*14+o%2*7+4,[".w.","www",
".y."],{w:"#dceef0",y:"#e8a24a"})}],skirt:"#f0e6d2",floor:"#8d6a4c"}),Fi(a,"#e9dcc2"),eo(a,50,14,34,32,"#f6eeda",t=>{Ui(t,["#a8dcee","#c6ecf2","#e2f6ee"]),t.ell(8,26,10,8,"#7fbf6a"),
t.ell(24,27,11,8,"#68ab5c");for(let e=0;e<6;e++)t.rect(2+e*5,20,2,9,"#e8dcc0"),t.rect(0,23,30,1,"#e8dcc0")});for(let[t,e]of[[46,1],[78,-1]])a.part(o=>{for(let i=0;i<38;i++){let s=10-
Math.round(3*Math.sin(i/38*Math.PI)),r=e>0?t:t+10-s;o.rect(r,12+i,s,1,"#d8655a");for(let n=1;n<s;n+=3)o.put(r+n,12+i,"#ef8a78");o.put(r+s-1,12+i,"#a8423f")}});a.wood(42,9,50,3,"#c9\
9b5a"),a.part(t=>t.rect(12,14,25,33,"#efdcae")),a.rect(12,14,25,1,"#fff2cc"),a.rect(36,14,1,33,"#c4a870"),a.art(13,17,["w.w.www.ww..www.www.ww.","w.w.w.w.w.w..w..w...w.w","w.w.www.\
w.w..w..ww..w.w","www.w.w.w.w..w..w...w.w","w.w.w.w.w.w..w..www.ww."],{w:"#7a4a30"}),a.rect(17,24,15,14,"#c9e0de"),a.part(t=>t.art(19,26,["..www......",".wwkw......","oowww......",
"..www......","..www...w..","..wwwwwwww.","..wwwwwwww.","...wwwwww..","....o.o...."],{w:"#ffffff",k:"#17131c",o:"#ff9d3c"}),"#5a7a80"),a.rect(16,41,17,1,"#7a4a30"),a.rect(18,43,13,
1,"#a98a5c"),a.rect(24,15,1,1,"#d6453d"),ke(a,90,82,40),a.wood(120,38,3,44,"#a87b4c"),a.part(t=>{t.poly([[121,24],[131,34],[121,44],[111,34]],"#ffcc3a"),t.poly([[121,27],[128,34],[
121,41],[114,34]],"#ffdc6a")}),a.part(t=>t.art(117,30,[".kk....","kkk....",".kk..k.",".kkkkk.","..kkk..","..k.k.."],{k:"#2b2233"}),"#ffdc6a"),a.part(t=>{for(let e=0;e<20;e++)t.rect(
98-e*.3,60+e,3+e*.6,1,e>5&&e<9||e>13&&e<17?"#ffffff":"#f0702c");t.rect(90,80,19,2,"#d85a1c")}),a.part(t=>{for(let e=0;e<9;e++)t.rect(113-Math.min(5,e*.8),66+e,2+Math.min(10,e*1.6),
1,"#e8b83a");t.rect(107,75,14,2,"#c08c22"),t.rect(110,68,1,6,"#fff0a8"),t.rect(113,64,2,2,"#c08c22"),t.rect(113,77,2,2,"#7a5214")}),a.part(t=>t.art(121,68,[".rr...",".rrr..","rrrrr\
.","fffff.","fkfkf.","wwwww.","wwwww.",".www..","bbbbb.","bbbbb.","bbbbb.","nn.nn.","nn.nn."],{r:"#d6453d",f:"#f4c4a0",k:"#17131c",w:"#ffffff",b:"#3f6fb0",n:"#6b4228"})),ke(a,5,84,
38),a.block(6,67,35,16,"#9a5c3c"),a.rect(12,67,3,16,"#6a3c28"),a.rect(32,67,3,16,"#6a3c28"),a.rect(12,74,3,2,"#ffd45e"),a.rect(32,74,3,2,"#ffd45e"),a.part(t=>t.rect(19,71,8,6,"#e9d\
8b0")),a.rect(20,73,6,1,"#d6453d"),a.part(t=>{t.ell(23,66,19,6,"#b8923f");for(let e=0;e<46;e++){let o=5+E(e)*34,i=66-E(e+40)*5.5*Math.sin(Math.min(33,o-4)/35*Math.PI);t.line([[o,i],
[o+4+E(e+9)*3,i-2+E(e+2)*4]],["#e2c069","#f2da92","#cfa550"][e%3])}}),a.block(6,67,35,3,"#b8714c"),a.glow(67,34,60,50,"#e8fbff",.32),fi(a,.34)}function Rb(a){Vi(a,"moby",{tile:40,wall:[
"#2f5f8c",t=>{for(let e=0;e<ca;e+=20)for(let o=0;o<we;o+=45){t.rect(o,e,44,19,P("#2d5b88","#356a99",E(o+e))),t.rect(o,e,44,1,"#5a90ba"),t.rect(o,e,1,19,"#477ca8"),t.rect(o,e+19,45,
1,"#1d3f63"),t.rect(o+44,e,1,20,"#1d3f63");for(let[i,s]of[[3,3],[40,3],[3,15],[40,15]])t.rect(o+i,e+s,2,2,"#1f4469"),t.put(o+i,e+s,"#7fb0d2")}}],skirt:"#8a6a3c",floor:"#7a5a42"}),gr(
a,()=>{for(let[t,e]of[[3,"#b87a3a"],[10,"#4d7f8a"]]){let[o,i,s,r]=zt(e);a.rect(0,z+t-1,we,1,tt),a.rect(0,z+t,we,5,i),a.rect(0,z+t+1,we,1,r),a.rect(0,z+t,we,1,s),a.rect(0,z+t+4,we,1,
o),a.rect(0,z+t+5,we,1,tt);for(let n=20+t*2;n<we;n+=48)a.block(n,z+t-1,4,7,e)}}),Ki(a,38,34,14),Ki(a,74,34,14),a.wood(107,54,6,28,"#6b4228"),a.part(t=>{for(let e=0;e<8;e++){let o=e/
8*Math.PI*2+.2;for(let i=3;i<19;i++)t.put(110+Math.cos(o)*i,42+Math.sin(o)*i,"#c08a4c"),t.put(111+Math.cos(o)*i,42+Math.sin(o)*i,"#94622f")}for(let e=0;e<6.3;e+=.04)for(let[o,i]of[
[11,"#dba868"],[12,"#b07a40"],[13,"#855328"]])t.put(110+Math.cos(e)*o,42+Math.sin(e)*o,i);t.ell(110.5,42,3,3,"#e8c05a")}),a.put(109,41,"#fff6c8"),ke(a,4,84,36),a.wood(5,68,34,15,"#\
8a5230",6),a.part(t=>{t.rect(6,60,32,7,"#33201a"),t.ell(22,60,17,7,"#9a6038"),t.rect(5,60,34,1,"#6b3d22"),t.ell(20,57,10,2,"#bd8050")}),a.rect(6,62,32,6,"#2a1a18");for(let t=0;t<15;t++){
let e=8+t*2;a.part(o=>o.rect(e,65-E(t)*4,2,2,t%4===2?"#7fe0d0":"#ffd45e"),"#8a5c14")}a.art(12,58,["..s",".ss","sss","ss."],{s:"#ff7f9a"});for(let t of[8,33])a.rect(t,68,3,15,"#c99b\
3e");a.block(19,68,6,6,"#e8c05a"),a.rect(21,70,2,3,tt),vs(a,51,62,32,"#6b4228"),a.part(t=>(t.rect(58,53,16,5,"#cfe8f0"),t.rect(60,51,10,2,"#cfe8f0"),t.rect(74,55,4,2,"#cfe8f0"),t.rect(
78,55,2,2,"#a8713f"))),a.rect(61,56,10,1,"#8a5230"),a.rect(65,51,1,5,"#5b3a24"),a.poly([[66,52],[69,55],[66,55]],"#fffbe6"),a.art(53,56,[".o.","ooo","ooo","ooo","ooo"],{o:"#e07a5a"}),
fi(a,.42),a.glow(56,92,60,14,"#6fd8ff",.22)}function Cb(a){Vi(a,"brick",{tile:78,wall:["#e2c69a",(t,e)=>{for(let i=0;i<we/2;i++)t.rect(E(i)*we,E(i+100)*ca,3+E(i+7)*8,1,i%2?"#d6b684":
"#eed6ae");let o=["#b4553a","#c4633f","#a84a34","#cf7450"];for(let i=e?14:Math.floor(z/6);i<14;i++)for(let s=-1;s<we/11;s++){let r=s*11+i%2*5,n=i*6,c=we/2-58-i*3.4+E(i)*7;if(r>c&&r<
we/2+34+i*1.8+E(i+9)*5)continue;let h=o[Math.floor(E(i*7+s*3)*4)];t.rect(r-1,n-1,12,7,"#8f7a68"),t.rect(r,n,10,5,h),t.rect(r,n,10,1,P(h,"#ffd9b0",.35)),t.rect(r,n+4,10,1,P(h,tt,.3))}}],
skirt:"#9a6a48",floor:"#a8896a",stone:!0}),Fi(a,"#8a5a3a"),a.part(t=>t.rect(46,15,36,25,"#2f63a0"));for(let t=1;t<6;t++)a.rect(46+t*6,15,1,25,"#3f74b2");for(let t=1;t<4;t++)a.rect(
46,15+t*6,36,1,"#3f74b2");a.line([[51,36],[51,25],[59,19],[67,25],[67,36],[51,36]],"#e6f2ff"),a.line([[57,36],[57,30],[61,30],[61,36]],"#e6f2ff"),a.line([[71,22],[78,22]],"#e6f2ff"),
a.line([[71,26],[76,26]],"#a8cbee"),a.line([[71,30],[78,30]],"#a8cbee");for(let[t,e]of[[47,16],[80,16]])a.rect(t,e,1,1,"#ff8a5a");ke(a,86,82,44),a.part(t=>{t.ell(108,62,20,23,"#b85\
c3e"),t.rect(88,62,41,20,"#b85c3e")});for(let t=40;t<82;t+=5)for(let e=86;e<130;e++)((e-108)/20)**2+(Math.min(0,t-62)/23)**2<.96&&(a.put(e,t,"#7c3828"),a.put(e,t+1,"#d88058"),(e+t/
5%2*5)%10===0&&a.rect(e,t,1,5,"#7c3828"));a.block(103,z+6,11,34-z,"#9a4a34");for(let t=36;t>z+7;t-=4)a.rect(104,t,9,1,"#7c3828"),a.rect(t%8?107:110,t-3,1,3,"#7c3828");a.part(t=>{t.
ell(108,68,11,10,"#22100f"),t.rect(97,68,23,13,"#22100f")},"#6a6070"),a.glow(108,80,17,20,"#ff7a2a",1),a.block(94,80,29,3,"#6a6070"),a.glow(108,84,54,34,"#ffa050",.42),vs(a,48,56,32,
"#8a5a3a");for(let[t,e,o]of[[53,"#c4643c",4],[63,"#e0a45a",3],[73,"#7f9a90",4]])a.part(i=>{let[s,r,n]=zt(e);i.ell(t,51,o,4,r),i.rect(t-o+1,49,1,4,n),i.rect(t+o-1,50,1,3,s),i.rect(t-
2,45,5,2,r),i.rect(t-2,45,5,1,n),i.rect(t-o+1,52,o*2-1,1,n)});ke(a,5,84,32);for(let t=0;t<5;t++)for(let e=0;e<4-(t>2?t-2:0);e++)a.block(6+e*8+t%2*3-(t%2?1:0),79-t*5,7,4,["#c4633f",
"#b4553a","#d57a55"][(t+e)%3]);a.part(t=>(t.poly([[28,57],[36,60],[29,62]],"#b8c2cc"),t.rect(24,58,4,2,"#8a5a3a"))),k3(a,64,5,"#4d6a72"),fi(a,.36)}function Ib(a){Vi(a,"nimbo",{tile:28,
wall:["#574f96",t=>{for(let e=0;e<we;e+=13)t.rect(e,0,6,90,"#5c549d"),t.rect(e,0,1,90,"#4f478c");for(let e=0;e<6;e++)for(let o=0;o<we/26;o++){t.art(o*26+e%2*13+16,7+e*14,[".s.","sl\
s",".s."],{s:"#7a70bc",l:"#b4aae4"});let i=o*26+e%2*13,s=5+e*14;t.art(i,s,["...ww....",".wwwwww..","wwwwwwwww",".ddddddd."],{w:"#665ea8",d:"#4c4486"})}}],skirt:"#3f3a72",floor:"#6a\
5f8a",stone:!0}),Fi(a,"#3f3a72"),eo(a,48,15,38,33,"#d8d4f0",t=>{Ui(t,["#5a4a94","#a8608c","#e8886a","#fbc27c"]),t.ell(22,21,6,6,"#fff0b8");for(let e=0;e<8;e++){let o=5+E(e+2)*9;t.rect(
e*5,t.h-o,5,o,"#3f3266");for(let i=0;i<o-2;i+=3)E(e*5+i)>.4&&t.rect(e*5+1+i%2*2,t.h-o+1+i,1,1,"#ffd98a")}t.ell(8,7,5,2,"#d69ab0"),t.ell(12,6,4,2,"#e8b0bc")}),a.glow(67,34,48,44,"#f\
fb088",.34),ke(a,4,82,36),di(a,5,1),di(a,23,40);for(let[t,e]of[[0,"#ff8fb0"],[3,"#5bc8ff"],[6,"#ffd45e"]])a.line([[12+t,26],[12+t,18-t/3],[30+t/2,15+t/2],[32-t/3,26]],e);ke(a,90,81,
40),a.wood(93,64,4,18,"#7a5f8a"),a.wood(124,64,4,18,"#7a5f8a"),a.wood(89,60,42,4,"#9a7cab"),a.block(96,34,30,26,"#d8cfb8"),a.block(99,37,24,17,"#8f866f"),a.rect(100,38,22,15,"#132a\
4a"),a.art(104,41,[".w....w.",".w....w.","........","w......w",".wwwwww."],{w:"#9fe8ff"}),a.rect(118,56,4,2,"#6fe06a"),a.rect(99,56,9,2,"#a89d84");for(let t=0;t<15;t+=2)a.rect(100,
38+t,22,1,"#ffffff14");a.glow(111,46,34,30,"#6fc0ff",.36),ke(a,46,83,12);for(let[t,e,o]of[[48,"#e8586a",-2],[51,"#5fc0a0",0],[55,"#f2b84a",2]])a.part(i=>{for(let s=0;s<17;s++)i.rect(
t+o*(16-s)/8-(s<12?1:0),57+s,s<12?3:1,1,s%5?e:zt(e)[2])}),a.line([[t+o*2,56],[t+o*2,53],[t+o*2+2,53]],"#8a5a3a");a.part(t=>(t.rect(45,70,13,13,"#b8784a"),t.rect(45,70,2,13,"#dca06a"),
t.rect(56,70,2,13,"#7a4a2c"),t.rect(45,73,13,1,"#7a4a2c"))),fi(a,.42)}function Nb(a){Vi(a,"nook",{tile:13,wall:["#c9c0aa",e=>{for(let o=4;o<we;o+=11)e.rect(o,0,1,52,"#b3a88f"),e.rect(
o+1,0,1,52,"#ddd5c0");for(let o=0;o<4;o++)for(let i=0;i<we/11;i++)e.art(i*11+7,o*13+6+i%2*6,[".r.","rrr","w.w","www"],{r:"#b0a084",w:"#d9d0ba"});e.rect(0,52,we,30,"#6d7f7a"),e.rect(
0,52,we,2,"#93a69c"),e.rect(0,54,we,1,"#4b5b58");for(let o=2;o<we;o+=22)e.rect(o,58,18,14,"#64756f"),e.rect(o,58,18,1,"#4b5b58"),e.rect(o,71,18,1,"#8b9d94")}],skirt:"#8b9d94",floor:"\
#9a7a5a"}),Fi(a,"#6d5a48");let t=[[47,13,"#d9785a","#f2e2be"],[63,13,"#5f8fb0","#e8d0a8"],[79,13,"#6f9a5c","#f0dcc0"],[55,30,"#8a6aa0","#dfe6d0"],[71,30,"#d0a040","#f4e6d8"]];for(let[
e,o,i,s]of t)ki(a,e,o,14,14,"#a8804e",r=>{r.rect(0,0,10,10,"#a9cbd0"),r.rect(0,8,10,2,"#7fae72"),r.poly([[1,4],[5,1],[8,4]],i),r.rect(2,4,6,5,s),r.rect(4,6,2,3,"#5b4030")});ke(a,9,
82,20),a.wood(12,24,14,58,"#7a4a2e"),a.wood(9,20,20,5,"#8f5a38"),a.wood(9,76,20,6,"#8f5a38"),a.part(e=>e.ell(18.5,33,5.5,5.5,"#f8efd8")),a.line([[18,33],[18,30]],tt),a.line([[18,33],
[21,34]],tt),a.rect(15,43,8,28,"#2a1a18"),a.rect(15,43,1,28,"#6a5148"),ke(a,32,84,28),a.part(e=>{let[o,i,s]=zt("#b85a4a");e.rect(36,56,20,24,i),e.ell(46,57,10,5,i),e.rect(37,54,3,18,
s),e.rect(53,57,3,22,o)}),a.part(e=>(e.rect(32,68,6,14,"#c86a56"),e.rect(32,68,6,2,"#e08a70"),e.rect(54,68,6,14,"#a84f42"),e.rect(54,68,6,2,"#d07a64"))),a.part(e=>(e.rect(38,71,16,
5,"#d67a64"),e.rect(38,71,16,1,"#f0a088"),e.rect(38,76,16,6,"#94443a"))),a.part(e=>e.art(42,63,["yyyyyyy","yowowoy","ywowowy","yowowoy","yyyyyyy"],{y:"#e8c05a",o:"#c9902f",w:"#fff0\
c0"})),ke(a,88,82,28),a.wood(90,66,3,16,"#8a5c38"),a.wood(110,66,3,16,"#8a5c38"),a.wood(87,62,29,4,"#a87148"),a.block(90,41,23,21,"#53565e"),a.rect(92,43,19,14,"#0d1a14");for(let[e,
o,i]of[[45,9,"#6fe08a"],[47,13,"#4aa868"],[49,6,"#6fe08a"],[51,11,"#4aa868"],[53,4,"#6fe08a"]])a.rect(94,e,o,1,i);a.rect(99,53,2,1,"#d8ffe0"),a.rect(108,59,2,1,"#6fe08a"),a.glow(101,
50,28,24,"#6fe08a",.32),a.rect(125,38,2,42,"#3a3038"),a.rect(125,38,1,42,"#7a6a68"),a.block(120,80,12,3,"#4a3f46"),a.part(e=>{for(let o=0;o<12;o++){let i=4+o*.45;e.rect(126-i,26+o,
i*2,1,"#f6dca0"),e.rect(126-i,26+o,2,1,"#fff6d8"),e.rect(126+i-2,26+o,2,1,"#cfa765")}}),a.glow(126,40,46,46,"#ffd68a",.55),d3(a,72,56,"#5a7a86","#e8d6a8"),fi(a,.36)}var Tb={cobble(a){
ke(a,-27,88,26),a.part(t=>{for(let e of[-22,-7])t.rect(e,84,2,5,"#2b2834");for(let e=0;e<15;e++){let o=11.5*Math.sqrt(1-((e-6)/10)**2);for(let i=-o;i<=o;i++)t.put(-14+i,71+e,i<-o*.5?
"#6a6678":i<o*.3?"#494554":"#33303e")}t.rect(-26,69,25,2,"#6a6678"),t.ell(-14,69,10,2,"#5fe06a"),t.rect(-20,68,6,1,"#c8ffb0")}),a.glow(-14,66,22,18,"#6aff7a",.45),a.part(t=>{for(let[
e,o,i]of[[142,58,-1],[147,54,0],[152,59,1]])for(let s=0;s<16;s++)t.rect(e-i*s/8,o+s,4,1,s<1?"#c4a870":s===7?"#d6453d":"#f0e2bc")}),Vo(a,149,86,22,19,"#7a4a30")},rollo(a){za(a,149,86,
"#5f9fc4","#3f9a5a",38,6),ki(a,139,20,18,22,"#8a5c38",t=>{t.rect(0,0,14,18,"#f4e8c8"),t.rect(7,8,1,10,"#4f9f4a"),t.rect(4,12,3,2,"#7fc45a");for(let[e,o]of[[7,3],[4,6],[10,6],[7,9]])
t.ell(e,o,2,2,"#e86ab0");t.ell(7,6,1.4,1.4,"#ffd45e")}),ke(a,-22,85,14),a.part(t=>{t.rect(-16,40,3,26,"#6b4228"),t.rect(-17,36,5,5,"#4a2c1c"),t.ell(-15,66,5,5,"#d8883c"),t.ell(-15,
76,7,8,"#d8883c"),t.ell(-17,74,3,6,"#f0b05c"),t.ell(-15,71,2,2,"#33241c"),t.rect(-17,79,5,1,"#6b4228"),t.rect(-15,40,1,39,"#fff0cf")})},bruno(a){za(a,-14,88,"#5a6f86","#5a9a4c",26,
3),hl(a,148,12),ke(a,139,86,20),a.wood(139,74,20,3,"#8a5736"),a.wood(141,77,3,9,"#8a5736"),a.wood(154,77,3,9,"#8a5736"),a.part(t=>{t.rect(143,70,12,4,"#f4ead8"),t.rect(143,66,12,4,
"#7fb4d0"),t.rect(143,66,12,1,"#b4dcec"),t.rect(143,70,12,1,"#ffffff")})},gus(a){ke(a,-23,86,18),a.block(-20,83,12,3,"#4a4e5c"),a.block(-15,52,2,31,"#6a7080"),a.block(-20,24,12,29,
"#3c4250");for(let[t,e,o]of[[29,"#ff5a4a",0],[38,"#ffc93c",0],[47,"#5fe07a",1]])a.ell(-14.5,t,3.4,3.4,o?e:P(e,"#20242e",.62)),o&&a.rect(-16,t-2,2,1,"#e0ffd8");a.glow(-14,47,16,16,"\
#5fe07a",.4),ke(a,142,86,14),a.part(t=>{t.rect(148,68,1,18,"#c8743c"),t.rect(152,68,1,18,"#c8743c"),t.ell(151,62,8,6,"#f07aa8"),t.ell(153,60,5,3,"#ffa8c8"),t.line([[144,61],[142,54],
[146,48],[144,42]],"#f07aa8"),t.line([[145,61],[143,54],[147,48],[145,42]],"#ffa8c8"),t.rect(141,40,5,4,"#f07aa8"),t.rect(138,42,3,2,"#fff0e0"),t.rect(137,43,2,3,"#33242a")}),a.put(
143,41,tt)},moby(a){Vo(a,-15,86,22,27,"#a06c42"),a.part(t=>{for(let e=0;e<3;e++)t.art(-22+e*5,52+e%2*2,[".b.","bwb","bwb","bwb",".b.","b.b"],{b:"#8ab4d0",w:"#dcecf4"})}),a.part(t=>t.
rect(136,24,24,22,"#ecd8a4")),a.rect(136,24,24,1,"#fff2cc"),a.ell(143,32,4,3,"#a8b870"),a.ell(153,39,4,3,"#a8b870");for(let t=0;t<6;t++)a.put(144+t*1.6,34+t*.8+t%2,"#8a5a34");a.rect(
152,38,1,3,"#d6453d"),a.rect(151,39,3,1,"#d6453d"),Vo(a,149,86,18,15,"#8a5a38"),a.block(145,58,9,11,"#c99b3e"),a.rect(147,60,5,7,"#fff0a8"),a.rect(149,55,1,3,tt),a.glow(149,63,26,24,
"#ffc860",.55)},brick(a){ke(a,135,87,28);for(let[t,e,o]of[[136,77,25],[138,68,21]])a.part(i=>{i.rect(t,e,o,9,"#d8ccb4"),i.rect(t+1,e,o-2,2,"#f4ecd8"),i.rect(t,e+7,o,2,"#a89c88"),i.
rect(t+o/2-3,e+3,6,3,"#d0603c")});ke(a,-26,86,24),a.part(t=>{for(let e of[-24,-13])t.rect(e,26,2,60,"#d8a464");for(let e=32;e<84;e+=9)t.rect(-22,e,9,2,"#b87c44")}),a.part(t=>{t.rect(
-4,38,2,34,"#a8713f"),t.rect(-6,35,6,3,"#6b4228"),t.rect(-7,71,8,10,"#a4b0bc"),t.rect(-6,81,6,3,"#a4b0bc"),t.rect(-7,71,2,10,"#e0e8f0")})},nimbo(a){ke(a,-25,82,36),di(a,-13,71),ke(
a,137,85,24),a.block(140,70,18,14,"#4a5070"),a.rect(142,74,14,1,"#2c3048"),a.rect(142,78,14,1,"#2c3048"),a.rect(144,81,2,1,"#5df08a"),a.part(t=>{t.rect(142,50,14,19,"#8f9ad8"),t.rect(
142,50,2,19,"#d8e0ff"),t.rect(141,47,16,3,"#d8cfb8")}),a.ell(150,59,4,3,"#ffffff"),a.ell(147,60,2.4,2,"#ffffff"),a.rect(146,62,8,1,"#c8d0f4"),a.rect(150,64,1,2,"#ffe27a"),a.rect(149,
65,1,2,"#ffe27a"),a.glow(149,60,20,20,"#b8c8ff",.4)},nook(a){ke(a,-21,85,14),a.part(t=>{t.rect(-15,32,2,53,"#7a4a2e"),t.rect(-20,83,12,2,"#7a4a2e"),t.rect(-21,36,14,2,"#7a4a2e"),t.
rect(-22,33,2,4,"#7a4a2e"),t.rect(-8,33,2,4,"#7a4a2e")}),a.part(t=>{for(let e=0;e<27;e++)t.rect(-24-e*.12,39+e,8+e*.2,1,e%9===8?"#c8942c":"#e8b84a");t.rect(-23,39,2,26,"#ffd87c")}),
a.part(t=>{t.ell(-8,33,5,3,"#5a7a86"),t.rect(-14,34,13,2,"#486470")}),zi(a,139,30,22,53,"#7a4a2e",[(t,e,o)=>Ma(a,t+1,e,o-1,5),(t,e,o)=>Ma(a,t+1,e,o-1,19),(t,e,o)=>Ma(a,t+1,e,o-1,43),
(t,e,o)=>Ma(a,t+1,e,o-1,71)])}},Gb={cobble:jb,rollo:Ab,bruno:Sb,gus:Bb,moby:Rb,brick:Cb,nimbo:Ib,nook:Nb},z1=Object.fromEntries(Object.entries(Gb).map(([a,t])=>[a,(e,{up:o,down:i}={})=>{
let s=Jt(e,o,i);return s.ox+=H1,t(s),s.ox-=H1,s}]));var vr=a=>60-Math.max(0,152-a)**1.7*.034-Math.max(0,a-166)*.03,x3=a=>120+Math.max(0,a-50)**1.5*.085,v3=["#a88460","#8c6c52","#7a5c4a","#664c42"],Db=(a,t,e,o,i)=>{for(let s=t;s<=e;s++){
let r=Math.round(vr(s));for(let n=r;n<96;n++){if(s<o(n)||s>i(n))continue;let c=n-r,h=Math.floor(c/4),l=E(h*7+Math.floor((s+h*9)/17)),f=c%4===3||V(s+h*9,17)===0,k=c<2?"#d0aa7c":f?"#\
4a3838":v3[Math.min(3,Math.floor(l*1.6+c/15))];c>9&&c<13&&(k=c===12?"#4a3838":c===10?"#c89a5c":"#a87a48"),!f&&c%4===0&&c>2&&(c<9||c>13)&&(k=P(k,"#e0c498",.22)),c>26&&E(s*1.7+n*3)>.72&&
(k="#5a7a58"),a.put(s,n,P(k,"#2a6a9c",.12))}}},xr=(a,t,e,o)=>{for(let i=0;i<o;i++){let s=E(t*3+i)**2*9+1;for(let r=0;r<s;r++)a.put(t+i+(r>4?1:0),e+r,r<1?"#8ac86a":i%2?"#3f8a58":"#5\
aa860")}};function Pb(a,t){let e=f=>P(f,"#2a6a9c",.12),[o,i,s,r]=zt(e("#8a6a50")),n=Math.min(6,6+Math.round(z*.4)),c=f=>163+Math.round((60-f)/7),h=(f,k,d,u)=>{for(let w=k;w<d;w++){
let p=c(w);f.rect(p,w,u,1,i),f.put(p,w,r),f.put(p+1,w,s),f.put(p+u-1,w,o)}};for(let f=0;f<4;f++)a.line([[146+f*4,vr(146+f*4)],[c(n+16)+1,n+16]],"#4c5c74");for(let f=n+24;f<57;f+=5){
let k=(f-n-16)/(58-n-16),d=c(n+16)+1;a.rect(d+(146-d)*k,f,Math.max(1,12*k),1,"#4c5c74")}let l=n+9;a.part(f=>{for(let k=-13;k<15;k++){let d=15+Ht(k+40,6,6)*17-(k>4?(k-4)*1.4:0);for(let u=0;u<
d;u++)E(Math.floor((k+40)/3)*3+Math.floor(u/4)*7)>.9&&u>5||f.put(c(l)+1+k,l+2+u,V(k+40,7)===0?"#8cb0c4":V(k+40,7)<3?"#cfe2e6":"#b0ccd6")}},"#2c4a68"),a.part(f=>h(f,n,62,4)),a.part(
f=>{f.rect(c(l)-15,l,34,2,i),f.rect(c(l)-15,l,34,1,r)});for(let[f,k]of[[0,2],[2,3],[3,1]])a.rect(c(n)+f,n-k,1,k,r);if(a.part(f=>{for(let k=0;k<27;k++)f.rect(124-k,50-Math.round(k/3),
1,3,k>24?r:i),f.put(124-k,50-Math.round(k/3),r)}),t>16&&a.part(f=>{let k=u=>Math.round(u<238?63+(u-216)*.05:u<252?52-(u-238)*.12:41-(u-252)*.16),d=u=>276-Math.max(0,u-58)**1.5*.06;
for(let u=216;u<280;u++){let w=k(u);for(let p=w;p<96;p++){if(u<217+Ht(p,7,4)*15-(p<70?2:0)||u>d(p))continue;let m=p-60-Math.round((u-216)*-.07),y=Math.floor(m/4),b=E(y*7+Math.floor(
(u+y*9)/17)),g=V(m,4)===3||V(u+y*9,17)===0,M=p-w<2?"#d0aa7c":g?"#4a3838":v3[Math.min(3,Math.floor(b*1.6+Math.max(0,m)/15))];m>9&&m<13?M=m===12?"#4a3838":m===10?"#c89a5c":"#a87a48":
!g&&V(m,4)===0&&p-w>2&&(M=P(M,"#e0c498",.22)),!g&&E(u*2.1+p*5)>.94&&(M="#5c4640"),p>86&&E(u*1.7+p*3)>.72&&(M="#5a7a58"),u>d(p)-2&&(M="#c89a5c"),f.put(u,p,e(M))}}}),t>16){for(let[f,
k,d]of[[224,238,62],[240,252,51],[254,274,39]]){for(let u=f;u<k;u+=4)E(u+2)>.2&&a.block(u,d-5-(u-f)*.12,1,5,e("#a88460"));for(let u=f;u<k;u++)E(Math.floor(u/5))>.18&&a.rect(u,d-6-Math.
round((u-f)*.12),1,2,e("#c89a5c"))}a.block(253,48,21,2,e("#d8a860")),a.block(253,61,21,2,e("#d8a860"));for(let f of[255,262,269])a.block(f,51,5,9,e("#e0b870")),a.rect(f+1,52,3,7,"#\
16304c"),f!==262?(a.rect(f+2,52,1,7,e("#e0b870")),a.rect(f+1,55,3,1,e("#e0b870")),a.put(f+1,53,"#6ab4d8")):a.rect(f+1,57,1,2,"#6ab4d8");for(let f of[241,256])a.block(f,76,7,6,e("#b\
08a5c")),a.rect(f+1,77,5,4,f>250?e("#7a5c4a"):"#142640"),f>250&&a.rect(f+3,77,1,4,e("#4a3838"));for(let f=80;f<94;f++)for(let k=224;k<240;k++){let d=Math.hypot((k-232)/7,(f-87)/6)+
(E(Math.floor(f/2)*3+(k>232?9:0))-.5)*.36;d<=1&&a.put(k,f,d>.82?"#3a2c34":V(k,5)<2?"#3c4a5c":"#122238")}a.block(276,38,2,8,e("#8c6c52")),a.block(275,32,5,6,e("#e8c46a")),a.rect(276,
33,3,4,"#2c5878"),a.block(272,76,6,19,e("#7a5c4a")),a.rect(272,76,2,19,e("#a88460"));for(let f of[80,88])a.rect(270,f,7,2,e("#5a6474"));xr(a,240,53,9),xr(a,258,64,11),xr(a,226,64,8);
for(let f=214;f<288;f++){let k=3+Ht(f,9,12)*6*Math.min(1,(f-213)/14,(288-f)/14);for(let d=Math.round(96-k);d<97;d++)a.put(f,d,d<97-k?"#f4ecc0":E(f*3+d*5)>.8?"#ecdca8":"#d2c498")}}for(let f=0;f<
4;f++){let k=182+f*7,d=64+f*5+Math.round(E(f+3)*5);a.part(u=>{for(let w=d;w<96;w++){let p=k+Math.round(((96-w)/34)**2*5);u.rect(p,w,3,1,e("#8c6c52")),u.put(p,w,e("#c8a47a")),u.put(
p+2,w,e("#5c4640"))}})}a.part(f=>{Db(f,118,188,x3,k=>176+Ht(k,11,5)*13-(k<66?2:0)-(k>84?3:0));for(let k=47;k<95;k++){let d=Math.floor(x3(k));f.rect(d-1,k,3,1,e("#5c4640")),f.put(d-
1,k,e("#c8a47a"))}});for(let f=128;f<176;f+=6){let k=Math.round(vr(f));f===158||f===164||a.block(f,k-5,1,4,e("#a88460"))}for(let f=127;f<156;f++)a.rect(f,Math.round(vr(f))-7,1,2,e(
f%9?"#c09a70":"#8c6c52"));for(let f of[134,148]){let k=Math.round(vr(f+3))+16;a.block(f,k,7,6,e("#b08a5c")),a.rect(f+1,k+1,5,4,"#142640")}a.block(133,Math.round(vr(137))+11,9,3,e("\
#8c6c52"));for(let f=74;f<90;f++)for(let k=158;k<176;k++){let d=Math.hypot((k-167)/8.5,(f-82)/7.5)+(E(Math.floor(f/2)*3+(k>167?9:0))-.5)*.34;d>1||a.put(k,f,d>.84?"#3a2c34":V(k,6)<2&&
f>75?"#3c4a5c":"#122238")}a.part(f=>f.art(112,50,["..yyy..y",".ywyyyyy","ykyyyoyo",".yyyooyy","..ooo..o"],{y:"#ffd45e",w:"#fff2b8",o:"#d8922a",k:tt})),xr(a,139,57,11),xr(a,165,60,14),
xr(a,c(l)-13,l,9);for(let f=134;f<214;f++){let k=3+Ht(f,9,12)*6*Math.min(1,(f-133)/14,(214-f)/14);for(let d=Math.round(96-k);d<97;d++)a.put(f,d,d<97-k?"#f4ecc0":E(f*3+d*5)>.8?"#ecd\
ca8":"#d2c498")}}function O3(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#5fd0e0","#45b8d8","#339dcc","#2a82bc","#256aa8","#205694","#1c4680"],92,z);for(let r=Math.floor(($-40)/38);r<
K/38+2;r++){let n=24+r*38+E(r+2)*9,c=4+E(r+5)*8;for(let h=z;h<86;h++)for(let l=0;l<c+(h-z)*.06;l++)o.put(n+l-Math.round(h*.22),h,h<30+z*.4?"#d8fff440":h<60?"#d8fff42a":"#d8fff414")}
for(let r=0;r<(K-$)/9;r++){let n=$+r*9+E(r+2)*7,c=E(r+9)>.6;if(E(Math.floor(r/4)+5)>.62)continue;let h=24+E(r+4)*26+z*(.35+E(r+7)*.55),l=c?"#2a7c92":"#2f86a8";for(let f=Math.round(
h);f<92;f++){let k=n+Math.sin(f/13+r)*2.2;o.put(k,f,l),c&&o.put(k+1,f,P(l,"#205694",.4)),V(f+r,7)<3&&o.rect(V(f+r,14)<7?k+1:k-3+(V(f+r,7)===0?1:0),f,V(f+r,7)===1?4:3,1,c?"#38949c":
l)}}let i=(r,n,c,h,l)=>{for(let f=$;f<K;f++){let k=Math.round(n-Ht(f,r,h)*c),d=Ht(f+3,r,h)-Ht(f-3,r,h);for(let u=k;u<Bt;u++){let w=u-k,p=d*2.2+(Ht(f+w*.5,r+3,7)-.5)*1.5+(Ht(w-f*.2,
r+6,5)-.5)*.8-w*.012;o.put(f,u,w<1?P(l,"#9fe8f0",.36):p>.42?P(l,"#7fd0e8",.2):p<-.4?P(l,"#0c2c60",.34):l)}if(E(f*2.3+r)>.72)for(let u=1;u<2+E(f+r)*5;u++)o.put(f+(u>3?1:0),k-u,P(l,"\
#3fae9c",.4))}};i(5,84,34,24,"#24629e"),i(12,90,26,17,"#1f528c");for(let r=$;r<K;r++){let n=Math.round(87+Ht(r,8,26)*4);for(let c=n;c<Bt;c++){let h=Math.sin(r/7+(c-n)*1.7+Ht(r,3,20)*
5),l=(c-n)/17;o.put(r,c,c===n?"#f4ecc0":h>.72?"#ecdca8":h<-.8?"#a89c88":l<.4?"#d2c498":"#c0b48e"),E(r*4.1+c*5.3)>.985&&o.put(r,c,"#fff8dc")}}Co(o,26,90,Bt-2,"#a89a88",{seed:3}),Pb(
o,a),fe(o,158,100,30),o.part(r=>{r.rect(147,82,21,7,"#8a5434"),r.rect(147,82,21,1,"#c88a54"),r.rect(148,83,19,5,"#3a2430");for(let n of[147,157,167])r.rect(n,82,1,7,"#e8c46a")}),o.
part(r=>{for(let n=0;n<17;n++)for(let c=0;c<3+Math.sin(n/16*Math.PI)*3;c++)r.put(149+n,91-c,E(n*3+c*5)>.6?"#fff0a8":E(n+c*7)>.4?"#ffc93c":"#d8922a")}),o.wood(147,91,21,9,"#a5683f",
4);for(let r of[148,166])o.rect(r,91,2,9,"#e8c46a");o.block(156,92,3,4,"#ffe27a"),o.put(157,94,tt);let s=(r,n,c,h)=>{let[l,f,k,d]=zt(h),u=(w,p,m,y,b,g)=>{let M=Math.abs(y),x=Math.sign(
y),v=p,W=m;for(let A=0;A<M;A++)v=p+x*A,W=m-Math.round((A/M)**2*M*.7),w.rect(v,W-1,1,g+1,f),w.put(v,W-1,k),w.put(v,W+g-1,l);for(let A=0;A<b;A++){let O=v-(g>>1);A<b-1?(w.rect(O,W-A,g,
1,f),w.put(O,W-A,k),w.put(O+g-1,W-A,l)):w.rect(O+(g>2?1:0),W-A,g>2?g-2:g,1,d),A===b-2&&w.rect(O,W-A,g,1,k)}};o.part(w=>{u(w,r,n-c*.5,-c*.34,c*.26,3),u(w,r,n-c*.3,c*.42,c*.3,3),u(w,
r,n-c*.66,c*.2,c*.3,3),u(w,r-c*.2,n-c*.56,-c*.24,c*.1,2),u(w,r,n,0,c,4);for(let p=0;p<3;p++)w.rect(r-2-(p>>1),n-2+p,5+p,1,f);for(let p=4;p<c-3;p+=5)w.put(r-1+p%2,n-p,d)})};if(fe(o,
26,98,46),s(15,97,36,"#f0648c"),s(42,97,23,"#ff9a4a"),o.part(r=>{let[n,c,h,l]=zt("#b45ae0");for(let f=0;f<12;f++){let k=Math.sqrt(1-(1-(f+1)/12)**2)*10;for(let d=-k;d<=k;d++)r.put(
29+d,86+f,(Math.round(d)+f%3)%4===0?n:d<-k*.5?l:d<0?h:c)}}),a>16){fe(o,-36,98,34),s(-52,97,28,"#f0b848");for(let[r,n,c]of[[-38,26,7],[-29,18,7],[-45,13,6]])o.part(h=>{let[l,f,k]=zt(
"#8a6ae0");for(let d=0;d<n;d++)for(let u=0;u<c;u++)h.put(r+u,97-d,u<2?k:u>c-3?l:d%4?f:P(l,f,.5));h.rect(r,97-n,c,1,"#c8b0ff"),h.rect(r+1,98-n,c-2,1,"#3a2470")})}return fe(o,59,98,18),
o.part(r=>{for(let n=0;n<8;n++)for(let c=0;c<10-Math.abs(n-3.5);c++)r.rect(51+n*2.2+Math.sin(c/2+n)*.8,96-c,2,1,c>6-Math.abs(n-3.5)?"#ffe0f0":n%2?"#f07ab8":"#c8509c")},"#4a1c48"),o.
part(r=>r.art(118,98,["...r...","...r...","rrryrrr",".ryyyr.","..rrr..",".rr.rr."],{r:"#ff7a5a",y:"#ffb48a"}),"#8a3a34"),o}var U1={};Wr(U1,{bay:()=>Ub,burning:()=>Lb,island:()=>zb,nightsea:()=>Vb,pines:()=>Qb,prairie:()=>Kb,savanna:()=>Yb,skyline:()=>$b,sunsea:()=>Hb,wetstreet:()=>Fb});function Yb(a,{up:t,down:e,on:o=1}={}){let i=Jt(a,t,e);re(i,["#e8606a","#f27a5e","#f8985a","#fcb560","#fed07a","#ffe6a0"],80);let s=Math.round(98-41*o);ne(i,70,s,23,"#fed07a"),ne(i,
70,s,19,"#ffe9a6"),ne(i,70,s,15,"#fffbe0"),Gn(i,[[112,27,30],[58,24,22],[128,44,26],[20,36,28],[150,30,30]],["#ffc7a0","#f8a070"]),Ye(i,["#ffd0a8","#fcae88","#f0887a","#d86a78"]);let r=(c,h,l,f)=>{
for(let k=$;k<K;k++){let d=Math.round(c-Ht(k,h,46)*5);for(let u=d;u<Bt;u++)i.put(k,u,u===d?f:l)}};r(79,3,"#d89a62","#f0bc80");let n=(c,h,l,f,k)=>{for(let d=0;d<9*l;d++)i.rect(c+Math.
sin(d/4)*l,h-d,Math.max(1,Math.round(1.6*l)),1,f);for(let d of[-1,1])for(let u=0;u<7*l;u++)i.rect(c+d*u*.9,h-7*l-u*.6,l>.8?2:1,1,f);l<.8?(i.ell(c,h-11*l,9*l,1.6,k),i.ell(c+1,h-13*l,
6*l,1.2,P(k,"#ffe0a0",.3))):Ne(i,c+1,h-14*l,11*l,k,c,.26),l>.8&&Ne(i,c-3*l,h-11*l,8*l,P(k,"#4a3020",.2),c+3,.22)};for(let[c,h]of[[86,.5],[123,.55],[24,.6],[172,.6]])n(c,79,h,"#a86c\
44","#a8904e");r(86,8,"#c07f42","#dca058");for(let[c,h]of[[49,1.15],[137,1.45],[8,1.2],[184,1]])n(c,86,h,"#5c3a2c","#76843a");return r(94,5,"#a4642e","#c4823e"),_a(i,34,87,Bt-1,["#\
7e4a24","#d89a4a","#f0c070"],{seed:6}),i}function Hb(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#5a4a9a","#8a5aa2","#c06a98","#ee8484","#fca878","#ffd08a"],72),Pe(o,12,12,["#ffe8f0",
"#c8a8d8","#a088c8"],5),ne(o,76,62,19,"#ffc07c"),ne(o,76,62,15.5,"#ffe0a0"),ne(o,76,62,12,"#fff8dc");let i=["#ffd8c0","#f8b0a8","#c888b0","#9470ac"];return Ye(o,i),qt(o,[[122,44,5],
[130,40,8],[141,42,7],[150,46,5],[114,47,4]],i,50),qt(o,[[40,34,4],[48,31,6],[56,34,5]],i,38),qt(o,[[180,40,6],[189,37,8],[12,48,6],[21,45,7]],i,52),Io(o,72,["#e08a86","#b0709a","#\
7a5a9c","#54508e","#3c4480"],["#ffd0a0","#c890b8"],.84),xs(o,76,73,"#ffe8b4",6),o}var ul=(a,t,e,o,i,s,r,n,{edge:c,roofs:h,sx:l,sy:f}={})=>{let k=0,d=97-Math.round(s/2);for(;d>$;)d-=
Math.round(s*(.7+E(--k*3+t)*.7));for(;d<K;k++){let u=Math.round(s*(.7+E(k*3+t)*.7)),w=Math.round(o+E(k*5+t)*(i-o)),p=e-w;a.rect(d,p,u,Bt-p,r),a.rect(d,p,u,1,c||P(r,"#ffffff",.25)),
a.rect(d,p,1,w,P(r,"#ffffff",.14)),a.rect(d+u-1,p,1,w,P(r,tt,.35));let m=E(k*11+t);if(h){if(m>.7)a.rect(d+u/2,p-8,1,8,r),a.put(d+u/2,p-9,"#ff5a6e");else if(m>.4)for(let y=0;y<3;y++)
a.rect(d+1+y*2,p-1-y*2,u-2-y*4,2,r)}t3(a,d,p,u,w,n,r,t+k,l,f),d+=u}};function $b(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#0f1236","#171b4a","#22265e","#323072","#4c3c84","#6e4c9\
0"],92),Pe(o,44,60,["#ffffff","#a8b0ea","#6a72b8"],9);for(let[i,s,r]of[[62,-.42,5],[136,.46,5],[172,-.3,5],[18,.36,5]])for(let n=0;n<95-z;n++){let c=1+n*r/60;for(let h=-c;h<=c;h++)
me(Math.round(i+s*n+h),95-n)>.35+n/220&&o.put(i+s*n+h,95-n,"#c8d4ff30")}return o.ell(131,34,13,13,"#c8b0f028"),ne(o,131,34,9,"#fff0c0"),ne(o,130,33,7,"#fffbe2"),o.rect(132,36,2,2,"\
#ecd49a"),o.rect(127,31,2,1,"#ecd49a"),qt(o,[[52,47,4],[60,44,6],[69,46,5]],["#8a7cc0","#6458a0","#4a4488","#383674"],50),qt(o,[[112,56,4],[120,53,6],[130,55,5]],["#8a7cc0","#6458a\
0","#4a4488","#383674"],59),ul(o,4,92,12,34,11,"#3f3a7c","#d8a0c0",{roofs:1,sy:4}),ul(o,21,97,8,24,15,"#2a2a5e","#ffcf7a",{roofs:1}),o}function Lb(a,{up:t,down:e}={}){let o=Jt(a,t,
e);re(o,["#3a2450","#5e2c5a","#8e3a58","#c25250","#ea7a4c","#ffb060"],88);let i=["#8a5468","#6a4260","#4e3454","#3a2a48"];for(let[s,r]of[[66,1],[148,3],[16,5],[186,7]])for(let n=0;n<
9-z/7;n++){let c=74-n*7,h=s+n*3.4+(E(n+r)-.5)*6,l=3+n*.8;qt(o,[[h,c,l],[h+l,c-2,l*.8],[h-l*.8,c+1,l*.7]],i,999)}ul(o,6,88,10,32,12,"#6e3a5c","#ffb878",{roofs:1,sy:4,edge:"#c8687a"}),
ul(o,13,95,6,20,17,"#472a4c","#ffd070",{roofs:1,edge:"#9a4a66"});for(let s=93;s<Bt;s++)for(let r=$;r<K;r++)o.put(r,s,s===93?"#7a6478":E(r*3+s*17)>.93?"#4a3a52":"#54445c");for(let s=97-
Math.ceil((97-$)/16)*16;s<K;s+=16)o.rect(s,99,8,1,"#e8c878");return o}function Fb(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#141a38","#1c2548","#26325a","#33426c"],60),qt(o,[[40,26,
7],[54,22,9],[70,25,8],[84,28,6]],["#4a5a86","#3c4a76","#303c66","#263058"],32),qt(o,[[118,22,7],[132,19,9],[146,23,7]],["#4a5a86","#3c4a76","#303c66","#263058"],28);let i=(c,h,l,f,k,d)=>{
o.part(u=>{u.rect(c,l,h,87-l,f);for(let w=l+2;w<86;w+=4)for(let p=w%8/2;p<h;p+=7)u.rect(c+p,w,4,1,P(f,tt,.14));u.rect(c,l,h,2,P(f,"#c0d0ff",.3)),u.rect(c+h-2,l,2,87-l,P(f,tt,.3))});
for(let u=c+4;u<c+h-6;u+=9)for(let w=l+6;w<62;w+=12){let p=E(u*3+w)>.45;o.rect(u-1,w-1,7,9,tt),o.rect(u,w,5,7,p?d:"#2a3560"),o.rect(u+2,w,1,7,P(f,tt,.4)),p&&o.rect(u,w,5,1,"#fff6d0"),
o.rect(u-1,w+8,7,1,P(f,"#c0d0ff",.4))}o.rect(c+3,71,h-6,16,tt),o.rect(c+4,72,h-8,14,d),o.rect(c+4,80,h-8,6,P(d,"#a05a3a",.5));for(let u=c+9;u<c+h-5;u+=8)o.rect(u,72,1,14,tt);o.part(
u=>{for(let w=0;w<5;w++)for(let p=-w*.4;p<h-2+w*.4;p++)u.put(c+1+p,67+w,Math.floor((p+40)/3)%2?"#e8e4ee":k)})},s=[[32,25,"#5a4a70","#c8485a","#ffd88a"],[30,32,"#3f5a78","#3f9a86","\
#ffe2a0"],[34,21,"#6a4658","#d8883c","#ffd88a"]],r=82,n=0;for(;r>$;)r-=s[V(--n,3)][0];for(;r<K;n++){let[c,h,l,f,k]=s[V(n,3)];i(r,c,h,l,f,k),r+=c}for(let c=87;c<Bt;c++)for(let h=$;h<
K;h++){let l=o.data.slice(((87-(c-87)*2-1+o.oy)*o.w+Math.round(h)+o.ox)*4),f=l[0]>200&&E(Math.floor(h/2)+c*9)>.3;o.put(h,c,c===87?"#8a94b8":c===90?tt:f?c<90?"#c8a878":"#a88a78":c<90?
"#4e5a80":E(Math.floor((h+c*7)/6)+c*3)>.84?"#5a6a98":"#303a60")}return o}function zb(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#3f9ee8","#56b0f0","#74c2f5","#98d5f8","#bfe7fa","#d\
ef4f8"],72);let i=["#ffffff","#ffffff","#dff0fb","#b9dcf2"];return Ye(o,i),qt(o,[[52,48,5],[61,44,8],[72,46,7],[80,50,4],[44,51,4]],i,53),qt(o,[[104,28,4],[112,25,6],[121,28,5]],i,
31),qt(o,[[166,44,5],[175,40,8],[186,43,7],[12,34,5],[20,31,7]],i,48),Io(o,72,["#4fb4dc","#38a0d2","#2a8cc6","#2078b4"],["#c8f0f8","#7cd0ea"]),o}function Ub(a,{up:t,down:e}={}){let o=Jt(
a,t,e);re(o,["#5a9ad8","#7eb4e4","#a6cdec","#cfe2ee","#f2e6d8","#ffdcb4"],70);let i=["#ffffff","#fff4ea","#e4e4f0","#c0cee6"];Ye(o,i),qt(o,[[36,34,5],[45,30,8],[56,32,7],[65,36,4]],
i,38),qt(o,[[128,26,5],[137,23,7],[147,26,5]],i,30);let s=(r,n,c,h,l)=>{for(let f=$;f<K;f++){let k=Math.round(n-Ht(f,r,40)*c);for(let d=k;d<n+1;d++)o.put(f,d,d===k?l:h)}};s(4,72,22,
"#a8bcd8","#c4d4e6"),s(11,72,13,"#7f9cc0","#a0b8d4");for(let r=74;r<122;r+=3){let n=3+Math.round(E(r)*9*(1-Math.abs(r-98)/30));o.rect(r,72-n,3,n,E(r+4)>.5?"#c8d4e8":"#dde4f0"),n>4&&
o.rect(r+1,74-n,1,1,"#8aa0c4")}Io(o,73,["#6aa8cc","#4e92c0","#3a7eb0","#2c6a9e"],["#d8ecf4","#8cc4e0"]);for(let[r,n]of[[30,6],[44,8],[58,6],[140,7],[154,8],[168,6],[8,7],[186,8]])qt(
o,[[r,73,n*.6],[r+n,72,n*.5],[r-n,73.5,n*.45]],["#ffffff","#f4f6fa","#dbe4f0","#c4d2e6"],76);return o}function Kb(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#3c4450","#4c5660","#5f\
6b6e","#7d8878","#a8a67c","#d4c484"],82);let i=["#7a8490","#626c7a","#4c5564","#3a4250"];for(let s=Math.floor($/13)*13;s<K+13;s+=13)qt(o,[[s,23+E(s)*6,9],[s+7,27+E(s+2)*6,7]],i,999);
z<0&&o.rect($,z,K-$,-z+16,i[3]),o.rect($,0,K-$,20,i[3]);for(let s=Math.floor($/15)*15;s<K+15;s+=15)qt(o,[[s+4,17+E(s+7)*5,8]],i,999);o.line([[54,36],[50,46],[55,47],[49,60]],"#fff6\
c0"),o.line([[55,36],[51,46],[56,47],[50,60]],"#ffe07a");for(let s=80;s<Bt;s++)for(let r=$;r<K;r++){let n=V((r-97)/(1+(s-80)*.22),6)<2;o.put(r,s,s===80?"#c8b868":s>93?s===94?"#8a9a\
4a":"#5f7038":n?"#a8904a":"#c4a858")}o.part(s=>{for(let r=0;r<24;r++)for(let n of[-1,1])s.put(143+n*(1+r*.16),58+r,"#6a5444");for(let r=4;r<24;r+=6)s.rect(142-r*.14,58+r,3+r*.28,1,
"#6a5444");s.ell(143,57,5,5,"#c8ccd0")});for(let s=0;s<6.2;s+=.785)o.line([[143,57],[143+Math.cos(s)*5,57+Math.sin(s)*5]],"#5a6470");for(let s=97-Math.ceil((97-$)/12)*12;s<K;s+=12)
o.rect(s,86,2,8,"#6a5040"),o.rect(s,86,1,8,"#94745a");return Ee(o,88,1,"#7c604a"),Ee(o,91,1,"#7c604a"),_a(o,30,95,Bt-1,["#3f5028","#7a8c42","#a8b460"],{seed:4}),o}function Vb(a,{up:t,
down:e}={}){let o=Jt(a,t,e);re(o,["#0c1230","#121b44","#1b2a5a","#284070","#3c5a88"],80),Pe(o,54,60,["#ffffff","#a8c0f0","#6a82c0"],14),o.ell(62,34,13,13,"#a8c0f028"),ne(o,62,34,9,
"#f4f0d8"),ne(o,61,33,7,"#fffdf0"),o.rect(63,36,2,2,"#d8d0b0"),o.rect(58,32,2,1,"#d8d0b0");let i=["#7c90c0","#5a70a4","#425688","#304272"];qt(o,[[108,40,4],[117,37,6],[127,39,5]],i,
43),qt(o,[[28,56,5],[38,53,7],[48,56,5]],i,60),qt(o,[[160,54,5],[170,51,7],[181,54,5]],i,58);for(let s=$;s<K;s++)for(let r=0,n=Ht(s,6,34)*11-3;r<n;r++)o.put(s,80-r,"#1c2c54");Io(o,
80,["#2c4a80","#223e72","#1a3264","#142856"],["#6a90c8","#3f64a0"]),xs(o,62,81,"#d8e0e8",4);for(let s=93;s<Bt;s++){let r=25+Math.min(s-93,6)*1.1+Math.max(0,s-99)*.25;for(let n=-r-2;n<=
r+2;n++){let c=Math.abs(n)-r+Ht(n,12+(s>>2),5)*4;c<2&&o.put(97+n,s,c>.6?"#a8c0e0":s===93?"#8a90b0":E((n>>2)*3+s*5)>.72?"#6a7092":"#4c5274")}}return o}function Qb(a,{up:t,down:e}={}){
let o=Jt(a,t,e);re(o,["#3f8fe0","#58a4ea","#78b8f0","#9ccdf4","#c4e2f8","#e4f2f8"],84);let i=["#ffffff","#ffffff","#e0ecf8","#b8d0ec"];Ye(o,i),qt(o,[[122,32,5],[131,28,8],[142,31,7],
[150,35,4]],i,37),qt(o,[[50,42,4],[58,39,6],[66,42,5]],i,45),Ta(o,{tops:Bo(8,26,30,1.4),base:88,to:92,c:"#8fa4c8",seed:3,snow:null});let s=(r,n,c,h)=>{for(let l=0;l<c;l++){let f=(l%
5+1.5+l*.42)*.62;for(let k=-f;k<=f;k++)o.put(r+k,n-c+l,k<-f*.3?P(h,"#c8f0a0",.22):k>f*.4?P(h,tt,.3):h)}};for(let r=Math.floor($/6)*6;r<K+6;r+=6)s(r+E(r)*4,96,15+E(r+3)*9,"#4f8a74");
for(let r=Math.floor($/9)*9;r<K+9;r+=9)s(r+E(r+1)*5,Bt,20+E(r+5)*11,"#2f6a4c");return o}var K1={};Wr(K1,{arctic:()=>bg,backyard:()=>rg,birches:()=>yg,boardwalk:()=>xg,canyon:()=>gg,chimneys:()=>sg,deck:()=>Og,dishes:()=>qb,dunes:()=>Xb,emerald:()=>ug,halls:()=>lg,heads:()=>hg,
icesea:()=>ig,lists:()=>kg,loch:()=>og,maples:()=>eg,minarets:()=>ng,moonland:()=>ag,north:()=>dg,oldtown:()=>wg,pasture:()=>vg,piste:()=>cg,rainwood:()=>fg,starry:()=>pg,stormsea:()=>mg,
temple:()=>Zb,volcano:()=>Mg,wheat:()=>Jb});var Qe=(a,t,e,o,i,s,r,n)=>{for(let c=$;c<K;c++){let h=Math.round(t-Ht(c,e,i)*o);for(let l=h;l<Bt;l++)a.put(c,l,l===h?r:n&&E(c*3.1+l*7.7+e)>.93?n:s)}},ea=(a,t)=>{for(let e=Math.floor(
($-97)/a);97+e*a<K+a;e++)t(97+e*a,e)},W3=(a,t,e,o,i,{snow:s,wide:r=.62}={})=>{for(let n=0;n<o;n++){let c=(n%5+1.4+n*.42)*r;for(let h=-c;h<=c;h++)a.put(t+h,e-o+n,s&&n%5<2&&h<c*.5?h<
-c*.2?"#ffffff":s:h<-c*.3?P(i,"#c8f0c0",.2):h>c*.4?P(i,tt,.3):i)}};function Xb(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#58b0e8","#7cc2ec","#a8d4e8","#d4e2d4","#f6e4b4","#ffe2a0"],
84),ne(o,128,37,13,"#ffeeb0"),ne(o,128,37,10,"#fffbe4");let i=(s,r,n,c,h)=>{for(let l=$;l<K;l++){let f=999,k=0;for(let[u,w,p,m]of s){let y=l-u,b=w+(y<0?(-y)**1.12*p:y**1.12*m);b<f&&
([f,k]=[b,y+Ht(b,u,9)*0])}let d=Math.round(Math.min(f,r+Ht(l,5,30)*3));for(let u=d;u<Bt;u++){let w=k>(u-d)*.5-Math.sin((u-d)/7)*2.5&&f<r;o.put(l,u,u===d?h:w?c:V(u+Math.round(Ht(l,3,
22)*9),7)===0&&E((l>>2)+u)>.35?h:n)}}};return i([[58,60,.3,.42],[112,64,.26,.4],[160,58,.3,.44],[10,62,.3,.4]],75,"#f0c078","#d89a5c","#ffdc9c"),i([[134,71,.2,.36],[40,74,.24,.3]],
86,"#e8ae62","#c4844a","#ffd48c"),Qe(o,95,9,4,50,"#dc9c52","#f8c87c"),Ro(o,18,95,Bt-1,"#f4c078","#b87c40",{seed:4}),o}function Zb(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#24285e",
"#3c3674","#6a4a86","#a8648a","#e08a78","#fcb878"],88),Pe(o,26,40,["#ffffff","#c8b8f0","#8a7cc0"],7),o.poly([[97,52],[70,86],[124,86]],"#a8607c"),o.poly([[97,52],[106,86],[124,86]],
"#7e4a74"),Qe(o,86,3,3,40,"#c8845c","#f0b078");let i=s=>{let r="#d8a468",[n,c,h,l]=zt(r);o.part(k=>{for(let d=24;d<96;d++)for(let u=-7;u<=7;u++)k.put(s+u,d,u<-4?l:u<-1?h:u<4?c:n);for(let d=0;d<
12;d++){let u=13-d*.5;for(let w=-u;w<=u;w++)k.put(s+w,23+d,V(w+40,4)===0?"#2f7f8c":w<-u*.4?"#f0d08c":w<u*.4?"#4aa49a":"#2f6f80")}k.rect(s-9,92,19,5,c),k.rect(s-9,92,19,1,l)});for(let[
k,d]of[[37,"#c8503c"],[40,"#2f6fa8"],[84,"#2f6fa8"],[87,"#c8503c"]])for(let u=-7;u<=7;u++)o.rect(s+u,k,1,2,u>3?P(d,tt,.4):d);let f=[".##.#..#####..#.","#.#..#..#...#...",".#..###..\
#..#.#.","####..#..#..####"];for(let k=0;k<6;k++)for(let d=0;d<16;d++)f[V(k+(s>>3),4)][d]==="#"&&o.put(s-3+d%4*1.6,46+k*6+(d>>2),"#8a5438")};for(let s of[57,137,17,177])i(s);o.rect(
$,z,K-$,23-z,"#c08c58"),o.rect($,19,K-$,1,"#f0c888"),o.rect($,22,K-$,1,tt),ea(8,s=>o.rect(s,13,4,4,"#2f7f8c"));for(let s=95;s<Bt;s++)for(let r=$;r<K;r++)o.put(r,s,s===95?"#f4c88c":
V(r+(s>99?9:0),22)===0||s===99?"#8e5a40":"#c08658");return o}function Jb(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#3a4a96","#6a62ae","#a878b4","#e492a2","#fcb890","#ffe0a4"],78),
Pe(o,20,34,["#ffffff","#d8c8f4","#a8a0dc"],11),ne(o,132,66,14,"#ffd890"),ne(o,132,66,11,"#fff4cc"),Gn(o,[[52,42,26],[108,36,30],[70,54,20],[150,48,26],[14,52,26]],["#ffd0b8","#e8a0\
a8"]),Qe(o,80,4,6,60,"#b8885c","#e8b878"),ea(17,(s,r)=>{let n=77-E(r)*3;E(r+5)>.4&&Ne(o,s,n,4+E(r+2)*3,"#7a6a50",r,.8)});let i=[["#a8742c","#c8923c","#e0ae50"],["#b8822e","#dca440",
"#f4c864"],["#c8902f","#ecb84c","#ffe08a"]];for(let s=80;s<Bt+8;s+=2){let[r,n,c]=i[Math.min(2,Math.floor((s-80)/7))],h=4+(s-80)*.2;for(let l=$;l<K;l+=2){let f=Math.round(l+E(l*3+s)*
2),k=Math.round(h*(.7+E(l+s*5)*.6)),d=E(l*2+s)>.6?1:0;o.rect(f,s-k+3,1,k,r),o.rect(f+d,s-k,1,3,E(l*7+s)>.45?n:c),o.put(f+d,s-k-1,c)}}return o}function qb(a,{up:t,down:e}={}){let o=Jt(
a,t,e);re(o,["#0a0e2a","#10163c","#1a2150","#2a2f68","#463f7c","#74568c"],90);for(let s=0;s<Ce(420);s++){let r=Fe(E(s*3)),n=62-(r-40)*.42+(E(s*5)+E(s*7)-1)*22;n<76&&o.put(r,n,E(s)>
.8?"#c8c0f0":"#5a5a9c")}Pe(o,60,66,["#ffffff","#b8c0f4","#6a74bc"],21),Qe(o,82,6,9,60,"#2a2a58","#4c4680");let i=(s,r,n,c)=>{o.part(h=>{for(let k=0;k<13*n;k++)for(let d of[-1,1])h.
rect(s+d*(1+k*.42),r-13*n+k,Math.max(1,n),1,d<0?"#c8cce4":"#7c80a8");for(let k=4*n;k<13*n;k+=4*n)h.rect(s-k*.42,r-13*n+k,k*.84+1,1,"#7c80a8");h.rect(s-6*n,r-1,12*n,2,"#9a9ec4");let l=s,
f=r-18*n;for(let k=-14*n;k<=14*n;k++)for(let d=-14*n;d<=14*n;d++){let u=(d*Math.cos(c)+k*Math.sin(c))/n,w=(-d*Math.sin(c)+k*Math.cos(c))/n;Math.abs(u)>13||w>5.5-u*u/26||w<-1-1.8*Math.
sqrt(1-(u/13)**2)||h.put(l+d,f+k,w<1.4*Math.sqrt(1-(u/13)**2)-1?u<-3?"#8a8eb8":u<6?"#b8bcdc":"#dfe2f4":u<0?"#eef0fa":"#a8acd0")}for(let k=0;k<9*n;k++)h.put(l+Math.sin(c)*k,f-n-Math.
cos(c)*k,"#dfe2f4")}),o.rect(s+Math.sin(c)*9*n,r-19*n-Math.cos(c)*9*n,2,2,"#ff5a6e")};return i(84,80,.5,.5),i(110,79,.5,.5),i(166,82,.8,.5),i(22,82,.8,.5),i(58,86,1,.5),i(136,86,1,
.5),Qe(o,90,9,5,40,"#1c2148","#3e3c74","#2c3060"),_a(o,26,91,Bt-1,["#12163a","#38406c","#5a6090"],{seed:6}),o}var tg=(a,t,e)=>{a.glow(t+2,e+3,13,13,"#ffb060",.7),a.part(o=>{o.rect(
t,e+1,5,5,"#ff8a4a"),o.rect(t+1,e,3,7,"#ffb868"),o.rect(t+2,e+2,1,3,"#fff0c0")})};function eg(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#4a4a8c","#7a5c9c","#b4749c","#e8948c","#fc\
bc8c","#ffdca8"],92),ne(o,97,44,17,"#ffe0b0"),ne(o,97,44,15,"#fff4d8"),Ta(o,{tops:[[97,34,1.7],[30,18,2],[170,20,2]],base:82,to:86,c:"#8a78a8",seed:5,cap:.4}),ea(9,(s,r)=>Ne(o,s,80+
E(r)*3,7+E(r+3)*4,["#c8603c","#d88a3c","#b8483c","#8a6a4c"][V(r*7,4)],r,.8)),Qe(o,90,5,3,40,"#7a5a3c","#b88450");for(let s=0;s<9;s++){let r=20+s*4;o.rect(97-r,86+s*2,r*2,1,"#c8bcc0"),
o.rect(97-r,87+s*2,r*2,1,"#847a8c")}let i=(s,r,n,c,h)=>{o.part(l=>{for(let f=0;f<n;f++)l.rect(s+Math.sin(f/7+h)*2-1,r-f,f<5?5:3,1,"#5a3a34")}),o.part(l=>{Ne(l,s+5,r-n-2,15,c,h,.6),
Ne(l,s-7,r-n+5,11,P(c,"#7a2030",.25),h+4,.6)})};i(48,96,36,"#d8483a",2),i(146,96,38,"#e07a34",5),i(8,95,34,"#e89a3c",7),i(186,95,34,"#d8483a",9);for(let s of[66,124])o.part(r=>{r.rect(
s+1,82,4,12,"#a8a0b0"),r.rect(s-1,93,8,3,"#8c8498"),r.rect(s-2,73,10,2,"#8c8498"),r.rect(s,71,6,2,"#b8b0c0"),r.rect(s-1,81,8,2,"#b8b0c0")}),tg(o,s+1,74);for(let s=0;s<Ce(40);s++)o.
rect(Fe(E(s*3)),30+E(s*7)*72,2,1,["#e8583c","#f0a040","#c83c3c"][s%3]);return o}function ag(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#04050f","#070a1a","#0c1026"],80),Pe(o,90,76,
["#ffffff","#a8b4e8","#565e96"],31),ne(o,128,42,18,"#3c7ce830"),ne(o,128,42,15,"#2f74d8");for(let[i,s]of[["#57a85c",[[-6,-7,6,4],[-8,-3,4,4],[-2,6,4,5],[-4,3,4,3],[9,-6,5,5],[10,2,
4,5]]],["#c8b478",[[-9,-5,2,2],[9,-3,4,2],[-2,4,2,2]]],["#f0f6fc",[[0,-13,7,2],[2,13,7,2],[2,-1,7,1],[-9,1,5,1],[5,1,5,1],[4,8,6,1],[-6,-10,5,1],[10,-9,4,1]]]])for(let[r,n,c,h]of s)
for(let l=-h;l<=h;l++)for(let f=-c;f<=c;f++)(f/c)**2+(l/h)**2<.8+E(f+l*5+r)*.4&&(r+f)**2+(n+l)**2<230&&o.put(128+r+f,42+n+l,i);for(let i=-15;i<=15;i++)for(let s=-15;s<=15;s++)s*s+i*
i<238&&Math.hypot(s+6,i+5)>16&&o.put(128+s,42+i,"#0a103ca0");Qe(o,78,4,12,40,"#686c86","#a8aec4"),Qe(o,87,9,5,60,"#8c90a8","#ccd0e0","#7a7e98");for(let[i,s,r]of[[56,92,9],[138,90,8],
[82,88,5],[118,99,12],[66,101,10],[20,94,10],[174,96,11]])o.ell(i,s,r,r*.26,"#5c607c"),o.ell(i+1,s+1,r-1.6,r*.17,"#787c96"),o.rect(i-r*.7,s+r*.26,r*1.4,1,"#d8dcea");return Co(o,14,
90,Bt-2,"#a0a4bc",{seed:5}),o}function og(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#8a98a4","#9caab2","#b0bcc0","#c6d0d0","#dce2de"],72);let i=["#dfe6e8","#c4ced4","#a8b4be","#90\
9ea8"];Ye(o,i),ea(24,(r,n)=>qt(o,[[r,28+E(n)*8,8],[r+9,26+E(n+2)*8,9],[r+18,30+E(n+1)*6,6]],i,999));let s=(r,n,c,h,l)=>{for(let f=$;f<K;f++){let k=Math.round(73-Ht(f,r,l)*n);for(let d=k;d<
74;d++)o.put(f,d,d===k?h:me(f,d)*14>73-d+8?P(c,"#dce4e4",.4):c)}};s(3,44,"#8c9ea4","#a4b4b8",54),s(8,28,"#6a8280","#88a09a",40),s(12,13,"#4a6458","#6a8874",26),o.part(r=>{r.rect(58,
50,10,20,"#7c7e84"),r.rect(58,50,3,20,"#9ea0a4"),r.rect(68,60,14,10,"#6e7078");for(let n of[58,62,66])r.rect(n,47,2,3,"#8a8c92");for(let n of[71,76,80])r.rect(n,58,2,2,"#6e7078")},
"#3a4248"),o.rect(62,55,2,4,"#2c3238"),Io(o,73,["#8ea4aa","#6c858e","#506a76","#3a525f"],["#c0d0d2","#7c969e"]);for(let[r,n,c]of[[44,72,40],[112,74,44],[70,80,26],[150,76,40],[0,75,
36]])for(let h=0;h<c;h++)for(let l=0;l<3;l++)me(r+h,n+l)>.35+Math.abs(h/c-.5)*1.1&&o.put(r+h,n+l,"#e4eaea");return o}function ig(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#080c24",
"#0e1534","#152046","#1f2f5a","#2e446e"],78),Pe(o,80,70,["#ffffff","#b0c8f4","#5c74ac"],41);let i=(s,r)=>{o.part(c=>{c.poly(s,r)},"#1c3054");let n=s.reduce((c,h)=>h[1]<c[1]?h:c);o.
poly([n,...s.slice(s.indexOf(n)+1)],P(r,"#3a6aa8",.45)),o.line([n,s[0]],"#ffffff")};i([[44,77],[50,60],[57,52],[62,40],[68,55],[76,63],[82,77]],"#c8e0f4"),i([[160,77],[168,62],[176,
50],[184,64],[192,77]],"#a8c8e4"),i([[4,77],[12,64],[18,58],[26,70],[32,77]],"#a8c8e4"),o.part(s=>{for(let r=0;r<40;r++){let n=76-r*.3;s.rect(112+r,n-7,1,Math.max(0,77-n+7),r>36?"#\
3a3a58":"#22243e"),s.put(112+r,n-7,"#e8e0d0"),r>5&&r<33&&s.rect(112+r,n-12,1,5,"#d8d4e0")}for(let r of[10,17,24,30])s.rect(112+r-1,76-r*.3-21,4,9,"#d88a4a");for(let r of[10,17,24,30])
s.rect(112+r-1,76-r*.3-21,4,2,tt)},"#0c1028");for(let s=7;s<33;s+=2)o.put(112+s,76-s*.3-10,"#ffe08a");for(let s=5;s<38;s+=3)o.put(112+s,76-s*.3-4,"#ffd070");Io(o,77,["#24406e","#1a\
315c","#13264c","#0d1b3c"],["#6a94c8","#325488"]),xs(o,130,78,"#d8a860",5);for(let[s,r,n]of[[52,88,11],[146,92,10],[88,82,6],[20,92,12],[178,86,9]])o.rect(s,r,n,2,"#c8e4f4"),o.rect(
s+1,r-1,n-3,1,"#ffffff"),o.rect(s,r+2,n,1,"#4a78ac");return o}function sg(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#3c4a8a","#5c64a4","#8a84b8","#bca0bc","#e8b8ac","#fcd4a0"],88);
let i=["#f4d8d8","#d8b4c8","#a890b8","#7c74a8"];Ye(o,i),qt(o,[[100,34,5],[109,30,8],[120,33,7],[128,37,4]],i,39),qt(o,[[20,44,5],[29,41,7],[170,36,6],[180,33,8]],i,48);let s="#7c78\
a8",r="#9c94bc";ea(11,(c,h)=>o.rect(c,80-E(h)*9,11,20,h%2?s:"#7470a0")),o.rect(68,66,24,20,s),o.ell(80,65,9,9,s),o.ell(78,63,4,6,r),o.rect(79,50,2,8,s),o.rect(76,57,8,2,r),o.part(c=>{
c.rect(131,42,11,48,"#a88c74"),c.rect(131,42,3,48,"#c8a888"),c.rect(129,40,15,3,"#c8a888");for(let h=0;h<14;h++)c.rect(136-(13-h<7?5:2)*(h/13),26+h,1+(13-h<7?10:4)*(h/13),1,"#5a6a7\
c");c.rect(130,37,13,3,"#5a6a7c")},"#54486c"),ne(o,136,49,4,"#fff2c0"),o.rect(136,46,1,4,tt),o.rect(136,49,3,1,tt);for(let c=58;c<86;c+=6)for(let h of[134,138])o.rect(h,c,1,4,"#6c5\
868");let n=(c,h,l,f)=>{o.part(k=>{for(let d=0;d<Bt-h;d++){let u=Math.min(l/2,5+d*1.3);for(let w=-u;w<=u;w++)k.put(c+w,h+d,d%4===3?P(f,tt,.3):V(w+(d>>2)*3,6)===0?P(f,tt,.18):w<0?P(
f,"#ffe0c8",.14):f)}}),o.part(k=>{k.rect(c-9,h-9,13,16,"#8c5648"),k.rect(c-9,h-9,3,16,"#ac7058");for(let d=0;d<14;d+=3)k.rect(c-8+d%2*3,h-7+d,5,1,"#6c4040");k.rect(c-10,h-10,15,2,"\
#b4886c");for(let d of[-8,-3,2])k.rect(c+d-1,h-16,3,6,"#c8704c"),k.rect(c+d-1,h-16,1,6,"#e89468")})};n(18,80,58,"#4c4a70"),n(172,80,58,"#4c4a70"),n(60,82,46,"#5a5680"),n(148,84,50,
"#5a5680");for(let c=93;c<Bt;c++)for(let h=$;h<K;h++)o.put(h,c,c===93?"#a8a0c4":c%4===0?"#2e2c4c":V(h+(c>>2)*4,8)===0?"#38365a":"#46446c");return o}function rg(a,{up:t,down:e}={}){
let o=Jt(a,t,e);re(o,["#0e1434","#161e48","#20295a","#2e386e"],70),Pe(o,40,50,["#ffffff","#a8b4ec","#606cb0"],51),o.ell(132,34,15,15,"#c8b8f028"),ne(o,132,34,11,"#f8ecb4"),ne(o,130,
32,8,"#fffbe0"),o.rect(134,37,3,2,"#e4d090"),o.rect(127,30,2,2,"#e4d090");let i=[[38,44,"#4a4470"],[30,54,"#3c4a72"],[42,48,"#544060"],[34,58,"#404468"]],s=57,r=0;for(;s>$;)s-=i[V(
--r,4)][0];for(;s<K;r++){let[n,c,h]=i[V(r,4)];o.part(l=>{l.rect(s,c,n,Bt-c,h);for(let f=c+3;f<Bt;f+=4)for(let k=f%8/2;k<n-4;k+=9)l.rect(s+k,f,4,1,P(h,tt,.18));l.rect(s-1,c-2,n+2,3,
P(h,"#c0c8ff",.3)),l.rect(s+6,c-9,5,8,P(h,"#804848",.4))});for(let l=c+6;l<84;l+=14)for(let f=s+5;f<s+n-7;f+=11){let k=E(f*3+l*5)>.62;o.rect(f-1,l-1,8,10,tt),o.rect(f,l,6,8,k?"#ffd\
880":"#222a50"),o.rect(f+3,l,1,8,tt),o.rect(f,l+3,6,1,tt),k&&o.rect(f,l,6,1,"#fff4c8"),o.rect(f-2,l+9,10,1,P(h,"#c0c8ff",.4))}s+=n}for(let n=$;n<K;n++)o.put(n,66+Math.sin(V(n-48,98)/
98*Math.PI)*5,"#a8b0d8");return ea(98,n=>{for(let[c,h,l,f]of[[-34,"#e8e4f0",8,9],[-22,"#c85a6a",6,7],[22,"#7ab0d8",7,9],[34,"#e8e4f0",5,6]])o.rect(n+c,70-(Math.abs(c)>30?1:0),l,f,h),
o.rect(n+c+l-2,70,2,f-1,P(h,tt,.3))}),Qe(o,92,3,2,40,"#22304c","#486080"),o}function ng(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#120e38","#1e1852","#2e256c","#4a3484","#74468e",
"#b0608c"],90),Pe(o,70,72,["#ffffff","#d0b8f8","#8074c4"],61),ne(o,128,36,11,"#fff0c0"),ne(o,132,33,10,"#231c5a");let i=(n,c,h,l,f)=>{for(let k=-l*1.5;k<=l*.7;k++){let d=k<-l*.6?l*
.72*((k+l*1.5)/(l*.9))**1.6:l*Math.sqrt(Math.max(0,1-(k/(l*1.1))**2));for(let u=-d;u<=d;u++)n.put(c+u,h+k,u<-d*.35?P(f,"#ffffff",.35):u>d*.45?P(f,tt,.35):f)}n.rect(c,h-l*1.5-4,1,5,
"#ffd870")},s=(n,c,h,l,f,k,d)=>ea(f,(u,w)=>{let p=6+E(w*3+l)*k,m=f+1;E(w*5+l)>.45&&o.part(y=>i(y,u+m/2,n-p,m*.36,d),P(c,tt,.5)),o.rect(u,n-p,m,Bt,c),o.rect(u,n-p,m,1,P(c,"#ffd0c0",
.3));for(let y=4;y<p+4;y+=6)for(let b=3;b<m-3;b+=5)E(w*11+b+y)>.5&&(o.rect(u+b,n-p+y,2,3,h),o.put(u+b,n-p+y,P(h,c,.5)))});s(80,"#5a3c80","#f0a878",3,16,14,"#8a5a9c");let r=(n,c,h)=>{
o.part(l=>{l.rect(n-3,c-h,7,h+20,"#c89a7c"),l.rect(n-3,c-h,2,h+20,"#ecc49c"),l.rect(n+2,c-h,2,h+20,"#8c6474");for(let f of[.34,.68])l.rect(n-5,c-h*f,11,2,"#ecc49c");i(l,n+.5,c-h-2,
5,"#3f9ab0")}),o.rect(n,c-h+4,1,4,"#ffd870")};r(60,84,38),r(146,84,26),r(8,84,30),r(182,84,36),s(93,"#3c2a60","#ffd070",8,21,12,"#c89a4c");for(let n=96;n<Bt;n++)for(let c=$;c<K;c++)
o.put(c,n,n===96?"#ecc49c":n===100?"#6c4c6c":V(c+(n>100?8:0),16)===0?"#7c5874":"#a87c80");return o}function cg(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#2f86e0","#4c9cea","#70b4f\
0","#9accf4","#c8e4f8"],78),ne(o,58,34,10,"#fff4b8"),ne(o,58,34,7.5,"#fffde8"),Ta(o,{tops:[[128,46,1.5],[70,28,1.8],[168,30,1.6],[20,38,1.6]],base:80,to:88,c:"#7c90b8",seed:6,cap:.75}),
Qe(o,84,3,7,60,"#dcecfa","#ffffff","#c4dcf2"),ea(8,(i,s)=>E(s+2)>.35&&W3(o,i+E(s)*5,86+E(s+4)*3,12+E(s+7)*6,"#3c7a6c",{snow:"#dcecfa"}));for(let i of[52,148])o.rect(i,54,2,34,"#5a6\
480"),o.rect(i-4,54,10,2,"#5a6480");for(let i=$;i<K;i++)o.put(i,55+Math.sin(V(i-52,96)/96*Math.PI)*3,"#4c5670");for(let i of[72,102,130])o.rect(i,58,1,6,"#4c5670"),o.rect(i-3,64,8,
2,"#e8504c"),o.rect(i-3,61,1,4,"#b83840");for(let i=88;i<Bt;i++)for(let s=$;s<K;s++)o.put(s,i,i===88||E((s>>1)*3+i*11)>.94?"#ffffff":i>98?"#d4e6f8":"#e8f2fc");for(let[i,s]of[[60,.9],
[66,.9],[128,-1.1],[134,-1.1]])for(let r=0;r<16;r++)o.rect(i+s*r*1.6+Math.sin(r/3)*2,88+r,2,1,"#b0cce8");for(let[i,s,r]of[[50,99,"#e8504c"],[141,97,"#3c7ce0"],[16,98,"#3c7ce0"],[176,
98,"#e8504c"]])o.rect(i,s-15,1,16,r),o.rect(i+1,s-15,6,5,r),o.rect(i+1,s-15,6,1,P(r,"#ffffff",.4));return o}function lg(a,{up:t,down:e}={}){let o=Jt(a,t,e);for(let s=z;s<Bt;s++){let r=s/
96;for(let n=$;n<K;n++)o.put(n,s,["#0c0a16","#140e1e","#241426","#40182a","#6e2428","#a83c24"][Math.max(0,Math.min(5,Math.floor(r*5.6+(me(n,s)-.5)*.6)))])}let i=(s,r,n,c,h,l)=>{for(let f=z;f<
95;f++){let k=f>70?P(c,"#e86030",(f-70)/60):c,d=f>84?(f-84)*.5:f<30?Math.min(7,(30-f)*.4):0;for(let u=-r-d;u<=r+d;u++)o.put(s+u,f,u<-r*.7-d*.8?n:u>r*.6?l:V(Math.round(u),4)===0?h:k)}
for(let f of[40,66]){o.rect(s-r-1,f,r*2+3,4,c),o.rect(s-r-1,f,r*2+3,1,n);for(let k=-r+1;k<r;k+=4)o.rect(s+k,f+2,2,1,l)}};ea(18,s=>i(s+9,3,"#3a2238","#28182c","#1e1222","#150d1a"));
for(let s of[54,140,8,186])i(s,8,"#8a4c44","#4c3044","#38243a","#22162a");for(let s=95;s<Bt;s++)for(let r=$;r<K;r++)o.put(r,s,s===95?"#a89aa8":s>101?"#2c2230":V(r+(s>98?7:0),15)===
0||s===98?"#443848":"#6c5e70");for(let s=0;s<Ce(46);s++)o.put(Fe(E(s*3)),30+E(s*7)*62,["#ffb050","#ff7038","#ffe090"][s%3]);return o.glow(97,96,70,34,"#ff7030",.5),o}function hg(a,{
up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#3c8cdc","#58a4e6","#7cbcee","#a8d6f4","#d4ecf4"],70);let i=["#ffffff","#ffffff","#e0eef8","#b4d0ea"];Ye(o,i),qt(o,[[98,36,5],[107,32,8],[118,
35,6]],i,40),qt(o,[[24,44,6],[33,41,8],[172,40,6],[181,37,8]],i,48),Io(o,70,["#5ab8dc","#3ca0d0","#2c8cc4"],["#c8f0f8","#7cd0ea"]);for(let r=$;r<K;r++){let n=Math.round(84-16*Math.
exp(-(((r-150)/40)**2))-10*Math.exp(-(((r-40)/34)**2))-Ht(r,4,30)*3);for(let c=n;c<Bt;c++)o.put(r,c,c===n?"#b4d468":c<n+3||E(r*3+c*7)>.92?"#8cb84c":"#6e9c40")}let s=(r,n,c,h)=>{let l=f=>r+
f*h*c;o.part(f=>{for(let k=0;k<26*c;k++){let d=k/c,u=d<3?5:6,w=d<3?4:d<7?7:d<9?5:d<16?6+(d-9)*.45:d<18?6:d<22?7:5.5;for(let p=-u*c;p<=w*c;p++){let m=p/c;f.put(r+p*h,n-26*c+k,m<-2.5?
"#9a988c":E(p*3+k*5)>.9?"#a8a698":m>w-1.6?"#7a786e":"#8a887c")}}}),o.rect(Math.min(l(3),l(6)),n-19*c,3*c,2*c,"#4c4a46"),o.rect(Math.min(l(3),l(6)),n-8.4*c,3*c,1,"#4c4a46")};return s(
110,79,.45,1),s(84,80,.45,1),s(54,86,1,1),s(148,88,1.2,-1),s(14,88,1.1,1),s(182,88,1,-1),_a(o,34,88,Bt-1,["#4c7430","#94bc50","#c4dc7c"],{seed:7}),o}function fg(a,{up:t,down:e}={}){
let o=Jt(a,t,e);re(o,["#0c1a2c","#12263a","#1a3448","#244656"],84),ea(13,(i,s)=>{let r=2+E(s)*2;o.rect(i+E(s*3)*6,z,r,90-z,"#1a3042")}),ea(21,(i,s)=>Ne(o,i+E(s)*8,74+E(s*3)*6,12,"#\
1f4a48",s,.7)),ea(29,(i,s)=>{let r=i+14+E(s*5)*6;for(let n=z;n<92;n++){let c=3.5+(n>82?(n-82)*.5:0);for(let h=-c;h<=c;h++)o.put(r+h,n,h<-c*.4?"#3c4c54":h>c*.4?"#141f2a":E(h*3+(n>>2))>
.7?"#202e38":"#2a3a44")}});for(let i=0;i*16+$<K+16;i++)Ne(o,$+i*16,24+E(i)*5,13,"#2a5a50",i,.62);if(z<14)for(let i=z;i<20;i++)for(let s=$;s<K;s++)E(s*3.3+i*9.1)>.12&&o.put(s,i,E((s>>
1)*5+(i>>1)*3)>.7?"#2a5a50":"#183a3c");ea(12,(i,s)=>Ne(o,i,88+E(s)*2,7,"#2f6650",s+3,.7)),o.glow(136,48,40,48,"#ffe0a0",.75),o.part(i=>{i.rect(148,40,2,52,"#5c6a78"),i.rect(136,40,
14,2,"#5c6a78"),i.rect(132,41,8,3,"#7c8a98")}),o.rect(133,44,6,2,"#fff8d8");for(let i=92;i<Bt;i++)for(let s=$;s<K;s++)o.put(s,i,i===92?"#8094a0":i<95?"#4a5c68":E(Math.floor((s+i*7)/
6)+i*3)>.84?Math.abs(s-132)<22?"#d8c088":"#587082":"#2c3c4a");for(let i=0;i<Ce(150);i++){let s=Fe(E(i*3)),r=z+E(i*7)*(92-z);for(let n=0;n<5;n++)o.put(s-(n>>1),r+n,"#a8c8e07a")}return o}
function kg(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#4a9ce4","#66b0ec","#8cc6f2","#b8def6","#e0f0f4"],86);let i=["#ffffff","#ffffff","#e0eef8","#b8d2ec"];Ye(o,i),qt(o,[[126,32,5],
[135,28,8],[146,31,6]],i,36),qt(o,[[22,36,6],[31,33,8]],i,41),Qe(o,82,3,10,50,"#8cbc6c","#b4d888"),o.part(r=>{let n=(c,h,l,f)=>{r.rect(c,h,l,f,"#b8b0b8"),r.rect(c,h,2,f,"#dcd6da"),
r.rect(c+l-2,h,2,f,"#8c8494");for(let k=0;k<l;k+=4)r.rect(c+k,h-2,2,2,"#b8b0b8")};n(58,54,34,24),n(54,44,9,34),n(88,44,9,34),n(70,36,11,42);for(let[c,h,l]of[[58,42,6],[92,42,6],[75.5,
34,7]])for(let f=0;f<11;f++)r.rect(c-l*f/11,h-11+f,2*l*f/11+1,1,"#c8504c")}),o.rect(71,68,9,10,tt),o.rect(72,69,7,9,"#5a3c34");for(let[r,n]of[[58,50],[92,50],[75,44],[75,54]])o.rect(
r,n,2,4,"#3a3444");o.rect(75,18,1,6,tt),o.rect(76,18,6,3,"#ffd050"),ea(15,(r,n)=>Ne(o,r,85+E(n)*2,6+E(n+2)*3,"#4f8f4c",n,.75));let s=(r,n,c,h)=>{o.part(l=>{for(let f=0;f<26;f++){let k=f<
11?f*1.2+1:12+(f-11)*.16;for(let d=-k;d<=k;d++)l.put(r+d,n-26+f,V(Math.floor(d/k*3+20.5),2)?d>k*.4?P(c,tt,.25):c:d>k*.4?P(h,tt,.2):h)}l.rect(r-13,n-15,27,2,"#ffd050")}),o.rect(r,n-
34,1,8,tt),o.rect(r+1,n-34,6,3,c)};s(142,93,"#3c6cc8","#f0ece4"),s(20,93,"#c8483c","#f0ece4"),s(180,93,"#c8483c","#f0ece4"),Qe(o,92,6,2,40,"#6aa84c","#a8d470","#82bc58");for(let r=$;r<
K;r++)o.rect(r,86,1,6,V(r-97,16)<8?"#c8483c":"#f0ece4"),o.put(r,86,"#ffd050"),o.put(r,92,tt);return _a(o,24,95,Bt-1,["#3f7434","#8cc45c","#c4e48c"],{seed:3}),o}function dg(a,{up:t,
down:e,on:o=1}={}){let i=Jt(a,t,e),s=Math.round(32*(1-o));re(i,["#5aa8e4","#78bcec","#9cd0f0","#c4e2f2","#ecf0e4"],60+s),Ta(i,{tops:Bo(5,18,30,1.6),base:59+s,to:60+s,c:"#8ca4c4",seed:9,
cap:.7});let r=["#6ea84c","#8cbc54","#d8bc58","#4f8c48","#a8c860","#c89c50"];for(let c=57;c+s<Bt;c++){let h=1+(c-57)*.11;for(let l=$;l<K;l++){let f=(l-97)/h+200+Ht(c,3,20)*3,k=Math.
log(c-52)*9,d=Math.floor(f/11+Math.floor(k/3.4)*.37),u=Math.floor(k/3.4),w=Math.floor(E(d*3+u*11)*6),p=V(f+u*.37*11,11)<.7||V(k,3.4)<.35,m=p?"#3f7440":r[w];!p&&w>1&&w!==3&&V(Math.floor(
l+c*1.5),4)===0&&(m=P(m,"#5a4020",.16)),w===3&&E(l*3+c*7)>.6&&(m="#3c7440"),i.put(l,c+s,c<60?P(m,"#b8d0dc",.5):m)}}for(let c=58;c<Bt;c++){let h=1+(c-57)*.13,l=62+Math.sin((c-58)/7)*
11+(c-58)*.4;for(let f=-h*1.5;f<=h*1.5;f++)i.put(l+f,c+s,f<-h?"#d4ecf4":"#5cb0e0")}for(let[c,h,l,f]of[[122,66,14,2],[140,80,17,4],[16,74,14,3],[178,70,13,3]])i.ell(c,h+s,l+1,f+1,"#\
3f7440"),i.ell(c,h+s,l,f,"#5cb0e0"),i.rect(c-l*.6,h+s-1,l*.7,1,"#d4ecf4");for(let[c,h]of[[88,74],[104,88],[50,92],[160,92]])i.rect(c,h+s,5,3,"#c8483c"),i.rect(c,h+s-2,5,2,"#6c4450"),
i.put(c+2,h+s+1,"#ffffff");let n=["#ffffff","#ffffff","#e4f0f8","#c0d8ec"];return Ye(i,n),qt(i,[[124,38,5],[133,34,8],[144,37,6]],n,42),qt(i,[[52,46,4],[60,43,6],[68,46,4]],n,49),qt(
i,[[20,34,6],[30,31,8],[178,44,7]],n,48),i}function ug(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#5cb4e8","#7cc6ec","#a4daea","#ccecdc","#f0f8cc"],86),o.ell(97,66,50,38,"#e8ffb850"),
o.ell(97,66,36,30,"#f4ffd060");let i=(s,r,n,c)=>{o.part(h=>{for(let l=-n;l<c;l++){let f=l<0?n/2*((l+n)/n)**.7:n/2;for(let k=-f;k<=f;k++)h.put(s+k,r+l,k<-f*.45?"#a8f4b8":k>f*.4?"#1f\
8c60":"#46c880")}h.rect(s,r-n-5,1,6,"#d8ffd0")},"#146048");for(let h=3;h<c-2;h+=5)o.rect(s,r+h,1,3,"#f4ffd0")};for(let[s,r,n]of[[78,60,7],[116,58,7],[86,50,8],[108,47,8],[97,40,11],
[70,68,6],[124,67,6]])i(s,r,n,80-r);Qe(o,80,5,5,50,"#7cc45c","#b0e480"),Qe(o,85,8,3,40,"#5aa84c","#8cd068");for(let s=78;s<Bt;s++){let r=2+(s-78)*1.45,n=97+Math.sin((s-78)/4.2)*9*(1-
(s-78)/26);for(let c=-r;c<=r;c++){let h=Math.floor(Math.sqrt(s-77)*3.2),l=Math.abs(c)>r-1;o.put(n+c,s,l?"#a87820":V(c/(.5+r*.05)+h*3,6)<1?"#d8a030":E(Math.floor(c/4)+h*7)>.6?"#ffe8\
88":"#f8d050")}}for(let s=0;s<Ce(150);s++){let r=84+E(s*5)**.8*(Bt-85),n=Fe(E(s*3)),c=3+(r-78)*1.45,h=97+Math.sin((r-78)/4.2)*9*(1-(r-78)/26);if(Math.abs(n-h)<c+1)continue;let l=r>
93?3:2;o.rect(n,r,l,2,"#e8403c"),o.put(n,r,"#ff8a70"),l>2&&o.put(n+1,r+1,tt)}return o}function wg(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#141830","#1e2444","#2c3258","#40426c",
"#5c5480"],84);let i=["#6c6c98","#54567f","#40446a","#303656"];Ye(o,i),qt(o,[[108,36,6],[119,32,9],[132,35,8],[142,39,5]],i,42),qt(o,[[14,40,7],[25,36,9],[176,30,8],[186,33,7]],i,44),
ne(o,70,33,9,"#f4ecc4"),ne(o,69,32,7,"#fffce4"),qt(o,[[60,39,4],[68,38,5],[77,40,4]],i,43);let s=(n,c,h,l,f)=>o.part(k=>{for(let d=0;d<l;d++)k.rect(n-h/2*(d/l)**1.2,c-l+d,h*(d/l)**
1.2+1,1,f);k.rect(n-h/2+1,c,h-1,95-c,"#4a4468"),k.rect(n-h/2+1,c,2,95-c,"#6c648c");for(let d of[-1,1])for(let u=0;u<l*.4;u++)k.rect(n+d*h/2-u/(l*.4)*1.5,c-l*.4+u,u/(l*.4)*3+1,1,f)},
"#1a1a34");s(122,56,11,26,"#2c2c50"),s(136,56,11,26,"#2c2c50"),o.rect(121,60,2,5,"#ffd070"),o.rect(135,60,2,5,"#ffd070"),s(20,60,12,24,"#2c2c50");let r=[["#6a5478","#8c4850"],["#4f\
5c80","#6c3c4c"],["#7a5c6c","#5c4468"],["#5a6a78","#84484c"]];ea(20,(n,c)=>{let[h,l]=r[V(c*3,4)],f=70-E(c*5)*8,k=20;o.part(d=>{if(d.rect(n,f,k,Bt-f,h),c%2)for(let u=0;u<12;u++)d.rect(
n+10-((u>>2)*3.4+2),f-12+u,(u>>2)*6.8+4,1,h);else for(let u=0;u<12;u++)d.rect(n+9-u*.86,f-12+u,2+u*1.72,1,u%3===2?P(l,tt,.3):l);d.rect(n+k-2,f,2,Bt-f,P(h,tt,.3))}),c%2&&o.rect(n+9,
f-5,2,4,"#ffd880");for(let d=f+4;d<88;d+=9)for(let u of[3,12]){let w=E(c*7+d+u)>.5;o.rect(n+u-1,d-1,6,7,tt),o.rect(n+u,d,4,5,w?"#ffd070":"#28304c"),o.rect(n+u+2,d,1,5,tt)}});for(let n=93;n<
Bt;n++)for(let c=$;c<K;c++)o.put(c,n,n===93?"#7c7c9c":V(c+(V(n,6)>2?4:0),8)===0||n%3===0?"#34385a":E((c>>3)+(n>>1)*5)>.7?"#5c6080":"#4a4e70");return o}function pg(a,{up:t,down:e,on:o=1}={}){
let i=Jt(a,t,e),s=["#142a6c","#1f4494","#2f62b4","#4c86c8","#7cb0d8","#b8d8e0"],r=[[88,44,15,1],[66,52,9,-1],[118,50,10,-1],[18,40,13,1],[178,50,12,-1]],n=[[56,32,6],[76,26,4],[108,
28,5],[122,38,4],[48,54,4],[8,24,5],[164,28,5],[186,36,4]],c=[140,34,9];for(let l=z;l<90;l++)for(let f=$;f<K;f++){let k=l*.55+Math.sin(f/15+l/22)*4.2,d=0;for(let[w,p,m,y]of r){let b=Math.
hypot(f-w,(l-p)*1.15);if(b<m*1.6){let g=Math.max(0,Math.min(1,(m*1.6-b)/(m*.7)));k=k*(1-g)+(b*.75-Math.atan2(l-p,f-w)*y*1.6+20)*g}}let u=s[Math.min(4,Math.floor(V(k+Ht(f+l*3,5,9)*1.4,
5)))];for(let[w,p,m]of[...n,c]){let y=Math.hypot(f-w,l-p)/m;y<2&&(d=Math.max(d,2-y)),y<2&&(u=y<.55?"#fffbd0":y<1?"#ffd84c":V(Math.floor(y*5+E(Math.floor(Math.atan2(l-p,f-w)*3))*2),
2)?y<1.5?"#f0e088":"#a8d0c8":s[2+Math.floor(y)])}i.put(f,l,u)}ne(i,144,32,6.5,"#e8b83c"),ne(i,140,34,1,"#ffd84c");let h=["#1c3a78","#24508c","#183060"];for(let l=0;l<3;l++)for(let f=$;f<
K;f++){let k=Math.round(80+l*5-Ht(f,l*4+2,34)*14);for(let d=k;d<Bt;d++)i.put(f,d,d===k?"#5c94c0":V(d+Math.round(Ht(f,l+3,12)*5),4)===0?P(h[l],"#7cb0d8",.35):h[l])}ea(9,(l,f)=>{let k=5+
E(f)*4,d=93-E(f+4)*3;i.rect(l,d-k,8,k+3,f%2?"#2c4c78":"#3c5c80");for(let u=0;u<4;u++)i.rect(l-1+u,d-k-u,10-u*2,1,f%3?"#4c3c5c":"#2c3c5c");i.rect(l+2,d-k+3,2,2,"#ffc848"),E(f+9)>.5&&
i.rect(l+5,d-k+3,2,2,"#ffe080")});for(let l=0;l<22;l++)i.rect(108-l/22*1.6,68+l,1+l/22*3.2,1,"#2c4470");Qe(i,97,3,3,24,"#143050","#3c7c8c","#245c6c");for(let[l,f,k]of[[52,58,7],[60,
34,4]])for(let d=0;d<f;d++){let u=d/f,w=k*Math.sin(Math.min(1,u*1.25)*1.5)*(.8+Math.sin(d/3.2)*.16);for(let p=-w;p<=w;p++)i.put(l+p+Math.sin(d/6)*1.4,100-f+d,V(Math.floor(p*1.3+Math.
sin(d/4)*2),3)===0?"#2f5c4c":p>w*.5?"#0c1c24":"#17382f")}if(o<1){let l=24+o*148;for(let f=z;f<Bt;f++)for(let k=$;k<K;k++){if(k<l+(E(f>>1)-.5)*12)continue;let d=Math.abs(f-80+Ht(k,2,
34)*14)<.6||Math.abs(f-90+Ht(k,10,34)*14)<.6,u=Math.abs(Math.hypot(k-c[0],f-c[1])-11)<.6||Math.abs(Math.hypot(k-88,f-44)-12)<.5;i.put(k,f,(d||u)&&E(k*3+f*5)>.25?"#a89a88":(k+f)%2===
0&&f%2===0?"#e4d8bc":"#efe6cf")}}return i}function yg(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#1c2a44","#2a3c58","#3c546c","#58747c","#7c988c"],94),ne(o,122,36,11,"#e8e4c0"),ne(
o,121,35,9,"#faf6da"),ea(7,(s,r)=>o.rect(s+E(r)*5,z,1+(r&1),90-z,"#486474")),ea(14,(s,r)=>W3(o,s+E(r)*8,90,26+E(r+3)*16,"#2c4a50",{wide:.7}));let i=(s,r,n)=>{for(let c=z;c<96;c++){
let h=s+Math.sin(c/17+n)*1.5,l=c>90?(c-90)*.4:0;for(let f=-r-l;f<=r+l;f++)o.put(h+f,c,f<-r*.3?"#f4f0e8":f>r*.5?"#98a0a8":"#d4d4d0");o.put(h-r-l-1,c,tt),o.put(h+r+l+1,c,tt)}for(let c=z;c<
94;c+=5){let h=E(c*3+n),l=s+Math.sin(c/17+n)*1.5;o.rect(l+(h>.5?-r:0),c+h*3,r*(.6+h),1,"#3a3c44"),h>.7&&o.rect(l-1,c+h*3+1,3,1,"#3a3c44")}};for(let[s,r,n]of[[52,3,1],[68,2,4],[140,
3,7],[148,2,2],[30,3,5],[10,3,8],[168,3,3],[188,3,9]])i(s,r,n);for(let s=0;s<Ce(230);s++){let r=Fe(E(s*3)),n=z+E(s*7)**1.3*(34-z);o.rect(r,n,2,1,["#d8b048","#b88c3c","#e8cc6c","#8a\
8c48"][s%4])}Qe(o,92,4,3,30,"#3a4c40","#6c8460","#4c6050"),_a(o,34,92,Bt-1,["#24342c","#58744c","#94a868"],{seed:5});for(let[s,r]of[[62,98],[132,97],[20,98],[178,99]])o.part(n=>{n.
rect(s,r-3,3,4,"#f0e8d8"),n.ell(s+1,r-4,4,2.4,"#d84038")}),o.put(s-1,r-5,"#fff0e8"),o.put(s+3,r-4,"#fff0e8");return o}function mg(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#2a3240",
"#3a4654","#50606a","#6e8484","#98a898","#c8c8a4"],76);let i=["#7c8890","#606c78","#485460","#343e4c"];ea(14,(r,n)=>qt(o,[[r,26+E(n)*7,9],[r+7,30+E(n+2)*7,7]],i,999)),o.rect($,z,K-
$,22-z,i[3]),ea(15,(r,n)=>qt(o,[[r+4,19+E(n+7)*5,8]],i,999));for(let r of[0,1])o.line([[138+r,38],[134+r,47],[139+r,48],[132+r,62]],r?"#ffe890":"#fffbe0");let s=(r,n,c,h,l,f,k)=>{for(let d=$;d<
K;d++){let u=V(d/c+h,1),w=Math.round(r-n*(u<.7?(u/.7)**2:((1-u)/.3)**1.4)-Ht(d,h,9)*2);for(let p=w;p<Bt;p++)o.put(d,p,p<w+2?u>.35&&u<.86?"#eef6f8":k:V(p-w+Math.round(Ht(d,h+4,14)*5),
7)===0?k:p>w+9?l:f)}};s(76,7,34,.2,"#3c5c70","#4c7084","#7ca0ac"),s(83,9,46,.62,"#2c4a62","#3a6078","#6a94a4"),s(93,9,58,.1,"#203a54","#2c5068","#5a8498");for(let r=0;r<Ce(110);r++){
let n=Fe(E(r*3)),c=24+E(r*7)*70;for(let h=0;h<5;h++)o.put(n-h,c+h,"#c0d4dc70")}return o}function bg(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#080e28","#0e1a3c","#142a50","#1c4060",
"#2a5c74"],82),Pe(o,60,66,["#ffffff","#b0d4f0","#5c80a8"],81);for(let[i,s,r,n]of[[52,26,3,["#50f0a0","#38c890","#2f8c98","#3c5ca8"]],[40,20,8,["#70f4b8","#40b8a0","#4470b0","#5c4c9\
8"]]])for(let c=$;c<K;c++){let h=i-14+Ht(c,r,42)*26,l=s*(.5+Ht(c,r+5,6)*.9);for(let f=0;f<l;f++){let k=f/l;me(c,h-f)>k*1.15-.1&&o.put(c,h-f,n[Math.min(3,Math.floor(k*4))]+(k<.3?"c0":
"80"))}}Ta(o,{tops:Bo(12,16,26,1.5),base:84,to:88,c:"#5c7ca8",seed:7,cap:.9,snow:"#d0ecf8"}),Qe(o,88,5,4,60,"#a8cce4","#e4f8fc","#c0dcee"),Ro(o,16,90,Bt-1,"#eefafe","#7ca8cc",{seed:3});
for(let[i,s,r,n]of[[50,93,13,14],[144,94,15,18],[12,94,14,16],[182,94,12,14]])o.part(c=>c.poly([[i-r/2,s],[i-r*.3,s-n*.7],[i,s-n],[i+r*.35,s-n*.5],[i+r/2,s]],"#8cc4e4"),"#2c5078"),
o.poly([[i,s-n+1],[i-r*.26,s-n*.66],[i-r*.36,s-1],[i-1,s-1]],"#d4f0fa");return o}function gg(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#3f94dc","#62aae4","#90c4ea","#c0dce4","#f0e\
4c4","#ffdca4"],86);let i=["#ffffff","#fff4e4","#ecdcd8","#ccc0d0"];Ye(o,i),qt(o,[[118,30,4],[126,27,7],[136,30,5]],i,34),qt(o,[[20,38,5],[29,35,7],[176,40,6]],i,43);let s=(r,n,c,h,l)=>{
let f=[l,P(l,"#5a2430",.22),P(l,"#ffe0b0",.22),P(l,"#5a2430",.1)];for(let k=n;k<h;k++){let d=(k-n)/(h-n),u=c*(d<.55?1:1+(d-.55)*1.7)+Ht(k,r,5)*2-1;for(let w=-u;w<=u;w++){let p=f[V(
Math.floor((k+Ht(r+w,4,14)*4)/4),4)],m=d<.6&&V(Math.round(w+Ht(k,r+3,9)*2),7)===0;o.put(r+w,k,k===n?P(l,"#fff0d0",.5):m?P(p,"#5a2430",.4):w>u*.35?P(p,"#5a2450",.34):w<-u*.7?P(p,"#f\
fe8c0",.25):p)}}};for(let[r,n,c]of[[88,62,9],[112,58,6],[160,60,12],[30,60,10]])s(r,n,c,80,"#d8a08c");for(let[r,n,c]of[[58,45,10],[142,42,12],[4,48,12],[190,46,12]])s(r,n,c,86,"#d0\
704c");Qe(o,84,3,4,50,"#d88c58","#f8c488"),Qe(o,93,6,3,40,"#c87444","#f0b070","#b0603a"),Ro(o,14,94,Bt-1,"#e8a468","#a45a38",{seed:8});for(let[r,n,c]of[[66,90,9],[128,89,8],[24,91,
10],[172,90,9]])o.rect(r,n-c,2,c,"#4c8450"),o.rect(r,n-c,1,c,"#7cb468"),o.rect(r-3,n-c+3,1,3,"#7cb468"),o.rect(r-3,n-c+5,3,1,"#4c8450"),o.rect(r+4,n-c+2,1,3,"#4c8450"),o.rect(r+2,n-
c+4,3,1,"#4c8450");return o}function Mg(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#1c1226","#321a34","#541f3c","#842c3e","#bc483a","#ec7c3c"],84);let i=["#a86458","#74424c","#4c2c\
40","#321e32"];for(let r=0;r<7-z/6;r++){let n=40-r*6,c=5+r*1.5,h=124+r*3+(E(r)-.5)*6;qt(o,[[h,n,c],[h+c,n-3,c*.8],[h-c*.9,n+1,c*.8]],i,999)}let s=(r,n,c,h,l,f)=>{for(let k=n;k<f;k++){
let d=7+(k-n)**1.12*c;for(let u=-d;u<=d;u++)o.put(r+u,k,u<-d*.72+Ht(k,r,7)*6?P(h,"#ff9a60",.3):E(u*1.7+(k>>1)*5)>.86||u>d*.3?l:h)}};s(40,60,1.1,"#4c2a3c","#3a2030",90),s(178,56,1.1,
"#4c2a3c","#3a2030",90),s(124,44,.95,"#3c2434","#2a1826",90),o.glow(124,43,24,18,"#ff8030",.8),o.rect(117,43,15,2,"#ffd860");for(let[r,n,c]of[[-3,1,3],[4,4,2],[0,7,2]])for(let h=44;h<
90;h++){let l=124+r*(1+(h-44)/12)+Math.sin(h/5+n)*2;o.rect(l,h,c,1,"#ff7a28"),o.put(l+(c>>1),h,"#ffe070")}for(let r=0;r<26;r++){let n=E(r)*3.1,c=6+E(r*3)*26;o.rect(124+Math.cos(n)*
c,42-Math.sin(n)*c*.9,1+r%2,1+r%2,r%3?"#ffb040":"#fff0a0")}Qe(o,89,4,5,30,"#2c1c2a","#6c3c40","#3c2834");for(let r=95;r<Bt;r++)for(let n=$;n<K;n++){let c=E(Math.floor((n+r*5)/7)+r*
11);o.put(n,r,r===95?"#ffe880":c>.8?"#ffd050":c>.45?"#ff9434":"#f06a24")}for(let[r,n]of[[54,12],[142,14],[90,8],[16,12],[180,12]])o.ell(r,97,n,2,"#2c1c2a"),o.rect(r-n*.7,95,n*1.2,1,
"#7c4844");return o}function xg(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#24205c","#443078","#7a4090","#b8588c","#f08080","#ffb878"],72),Pe(o,24,34,["#ffffff","#d8b8f4","#9080c8"],
17),ne(o,97,66,15,"#ffd890"),ne(o,97,66,12,"#fff2c0"),Io(o,70,["#c0688c","#84508c","#543c80"],["#ffc8a0","#d888a0"],.82),xs(o,97,71,"#ffe0a8",6);let i=(s,r,n,c)=>{for(let l=0;l<n;l++)
o.rect(s+Math.sin(l/n)*c*8,r-l,3,1,V(l,4)===0?"#2c1c3c":"#4c2c4c");let h=s+Math.sin(1)*c*8+1;for(let[l,f]of[[-14,5],[-13,-3],[-6,-9],[6,-9],[13,-3],[14,5]])for(let k=0;k<=14;k++){let d=k/
14,u=h+l*d,w=r-n+f*d+d*d*7;o.rect(u,w,2,1,"#3c5c5c");for(let p=1;p<4*Math.sin(d*3);p++)o.put(u,w+p,"#24383f")}};for(let s=84;s<Bt;s++)for(let r=$;r<K;r++)o.put(r,s,s<86-Ht(r,3,20)*
3?"#ffd8c0":E(r*3.1+s*7.3)>.94?"#ffd0a0":s<88?"#c88878":"#e0a080");Ro(o,14,90,Bt-1,"#ffc89c","#b87070",{seed:5}),i(50,92,46,1),i(146,92,50,-1),i(6,92,44,1),i(188,92,46,-1);for(let s=$;s<
K;s++){let r=42+Math.sin(V(s-57,80)/80*Math.PI)*9;o.put(s,r,"#2c1c3c"),V(s,8)===0&&(o.glow(s,r+2,5,5,["#ffd860","#70e0ff","#ff80b0"][V(s>>3,3)],.7),o.rect(s,r+1,2,2,["#ffe890","#a8\
f0ff","#ffb0d0"][V(s>>3,3)]))}return o}function vg(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#18204c","#242e66","#364480","#5464a0","#8090bc"],80),Pe(o,60,60,["#ffffff","#b8c4f8",
"#7080c0"],71),o.ell(66,34,15,15,"#d8d8ff28"),ne(o,66,34,10,"#fff2c4"),ne(o,70,31,8.5,"#2a3670");let i=["#a8b4e0","#8090c8","#6070ac","#4a5894"];Ye(o,i),qt(o,[[116,36,5],[125,33,8],
[136,35,6]],i,40),qt(o,[[14,48,5],[23,45,7],[172,48,6],[181,45,8]],i,52),Qe(o,76,3,14,60,"#3c5c84","#6484a8"),Qe(o,84,8,10,50,"#2f5470","#5c8c98");let s=(r,n)=>{o.ell(r,n,4,2.4,"#d\
ce4f8"),o.rect(r-2,n-2,4,1,"#ffffff"),o.rect(r+3,n-1,2,2,"#2c3454"),o.rect(r-2,n+2,1,2,"#2c3454"),o.rect(r+2,n+2,1,2,"#2c3454")};for(let[r,n]of[[54,79],[80,82],[128,76],[144,81],[20,
80],[174,79]])s(r,n);Qe(o,92,5,4,40,"#2c5c54","#64a078","#3a6c5e"),ea(11,r=>{o.rect(r,84,3,11,"#8c7c94"),o.rect(r,84,1,11,"#b8a8bc"),o.rect(r,95,3,1,"#1c3c40")});for(let r of[86,90])
Ee(o,r,1,"#a898b0"),Ee(o,r+1,1,"#6c5c78");return _a(o,34,95,Bt-1,["#1c4040","#4c8468","#88bc88"],{seed:9}),o}function Og(a,{up:t,down:e}={}){let o=Jt(a,t,e);re(o,["#2c2a5c","#5a3c7\
4","#98507c","#d86c6c","#f89c5c","#ffd078"],78),ne(o,66,62,18,"#ffb060"),ne(o,66,62,14,"#ffe08c"),ne(o,66,62,11,"#fff8d8"),Gn(o,[[44,40,30],[92,32,34],[112,48,26],[10,48,26],[160,38,
30]],["#ffb488","#c8687c"]),Ye(o,["#ffc8a0","#e88c84","#a85c80","#6c4474"]),Io(o,74,["#c86c6c","#84507c","#4c3c70"],["#ffd08c","#e8907c"],.82),xs(o,66,75,"#ffe4a0",6),o.part(i=>{i.
rect(126,62,22,24,"#5c6480"),i.rect(126,62,5,24,"#8088a4"),i.rect(129,52,15,10,"#5c6480"),i.rect(129,52,4,10,"#8088a4"),i.rect(135,36,2,16,"#5c6480"),i.rect(130,42,12,2,"#5c6480"),
i.rect(131,38,3,3,"#8088a4")}),o.rect(130,55,13,3,"#ffd890");for(let i of[133,137,141])o.rect(i,55,1,3,tt);o.rect(136,34,2,2,"#ff5a5a"),o.part(i=>{i.rect(134,70,2,8,"#f4f0ff"),i.rect(
138,70,6,2,"#f4f0ff"),i.rect(142,70,2,8,"#f4f0ff"),i.rect(138,76,6,2,"#f4f0ff"),i.rect(138,70,2,8,"#f4f0ff")},"#5c6480");for(let i=86;i<Bt;i++)for(let s=$;s<K;s++)o.put(s,i,i===86?
"#98a0b8":i===87?tt:V(s+(i-87)*2,26)===0?"#40465e":E(s*3+i*7)>.95?"#6c7490":"#50566f");for(let i=97-Math.ceil((97-$)/20)*20;i<K;i+=20)o.rect(i,98,12,2,"#f0e4b8");return ea(16,i=>{o.
glow(i,89,5,4,"#70e0ff",.6),o.rect(i,89,2,1,"#b8f4ff")}),o}var Os={meadow:l3,cave:X4,seafloor:O3,site:o3,throne:q4};for(let a of["rainforest","spring","pond","harbour","clouds","street"])Os[a]=R1[a];for(let a of["beach","city","desert","wo\
ods","cabin","moon"])Os[a]=T1[a];for(let a in z1)Os["room:"+a]=z1[a];var Wg=Object.keys(Os),V1=a=>Math.max(0,Math.ceil((a-194)/2/8)*8),_g=12,Or=new Map;function Q1(a,{width:t=194,season:e="\
summer",dark:o=!1,up:i=0,down:s=0}={}){Os[a]||(a="meadow");let r=V1(t),n=[a,r,i,s,a==="meadow"&&e,a==="meadow"&&o].join(),c=Or.get(n);return c?Or.delete(n):c=Os[a](r,{season:e,dark:o,
up:i,down:s}),Or.set(n,c),Or.size>_g&&Or.delete(Or.keys().next().value),c}function _3(a,t,e={}){let o=Q1(a,e),i=Jt(V1(e.width||194),e.up,e.down);return Y1[Os[a]?a:"meadow"](i,t,o,e),
i}function Eg(a,t,e,{f:o=0,feet:i=e-7,...s}={}){let r={...s,width:Math.max(t,194),up:Math.max(0,i-97),down:Math.max(0,e-i-7)},n=new Ca(t,e),c=Q1(a,r),h=_3(a,o,r),l=Math.floor((c.w-
t)/2),f=r.up+97-i;for(let k=0;k<e;k++)for(let d=0;d<t;d++){let u=((k+f)*c.w+d+l)*4,w=(k*t+d)*4,p=h.data[u+3]/255;for(let m=0;m<3;m++)n.data[w+m]=c.data[u+m]+(h.data[u+m]-c.data[u+m])*
p;n.data[w+3]=255}return n}var E3={...U1,...K1},jg=Object.keys(E3);function X1(a,t,e,{feet:o=e-7,middle:i=t>>1,on:s=1,flip:r=!1}={}){let n=Math.max(i,t-i)+1,c=E3[a](V1(n*2),{up:Math.
max(0,o-97),down:Math.max(0,e-o-7),on:s,flip:r}),h=new Ca(t,e),l=(c.w>>1)-i,f=Math.max(0,o-97)+97-o;for(let k=0;k<e;k++)h.data.set(c.data.subarray(((k+f)*c.w+l)*4,((k+f)*c.w+l+t)*4),
k*t*4);return h}function Sg(a,t){let{W:e}=a,o=new Int32Array(t.length),i=[];if(t.forEach((n,c)=>{if(!n||o[c])return;let h={l:[c],x0:e,x1:0,y0:a.H,y1:0};o[c]=i.push(h);for(let l of h.l){let f=l%e,k=(l-
f)/e;[h.x0,h.x1,h.y0,h.y1]=[Math.min(h.x0,f),Math.max(h.x1,f),Math.min(h.y0,k),Math.max(h.y1,k)];for(let d=-1;d<2;d++)for(let u=-1;u<2;u++){let w=l+d*e+u;f+u<0||f+u>=e||!t[w]||o[w]||
(o[w]=o[c],h.l.push(w))}}}),i.length<2)return t;let s=i.reduce((n,c)=>c.l.length>n.l.length?c:n),r=[...t];for(let n of i)if(n.l.length<s.l.length*.05&&(n.y1<s.y0||n.x1<s.x0||n.x0>s.
x1))for(let c of n.l)r[c]=null;return r}function Aj(a,t,e,{id:o=a.states.idle[0],f:i=0,...s}={}){return Sg(a,a.draw(o,i,{...a.dress?.(t,e),clean:!0,...s}))}var A3="#17131c",Bg=1,wl=a=>a.toString(16).padStart(2,"0"),pl=(a,[t,e])=>Math.max(0,Math.min(1,(a-t)/(e-t))),yl=a=>a*a*(3-2*a),Rg=(a,t)=>yl(pl(t,a.up))*(1-yl(pl(t,a.down))),S3=(a,t)=>{
if(!a.moves)return 1;let[e,o,i,s]=a.moves,r=yl(pl(t,[e,o]))*(s?1-yl(pl(t,[i,s])):1);return Math.round(r*24)/24},B3=(a,t)=>a.turn!=="dir"&&!!(t.flip??t.dir>0),Cj=(a,t,e,o={})=>{let i=a.
stages?.[t];return i?{scene:i.scene,on:S3(i,e-a.intro(t)),flip:B3(a,o)}:null},Cg=(a,t)=>{let{W:e,H:o,feet:i}=a,[s,r]=t.sides||[e,e],n=Math.min(o-1,i.y+Bg);return{x0:Math.max(1,Math.
round(i.x-s)),x1:Math.min(e-2,Math.round(i.x+r)),y0:Math.max(1,Math.round(i.y-(t.high||o))),y1:n}},zn=new Map,Ig=26;function Ng(a,t,e,o){let i=[a.id,t.scene,t.sides,t.high,e,o].join(),
s=zn.get(i);if(s)return s;let{x0:r,x1:n,y0:c,y1:h}=Cg(a,t),l=n-r+1,f=h-c+1,k=X1(t.scene,l,f,{feet:a.feet.y-c,middle:a.feet.x-r,on:e,flip:o}),d=new Array(l*f);for(let u=0,w=0;u<f;u++)
for(let p=0;p<l;p++,w++){let m=w*4,y=k.data;d[w]=!p||!u||p===l-1||u===f-1?A3:`#${wl(y[m])}${wl(y[m+1])}${wl(y[m+2])}`}return zn.set(i,s={x0:r,y0:c,y1:h,w:l,h:f,px:d}),zn.size>Ig&&zn.
delete(zn.keys().next().value),s}var Tg=(a,t)=>{let e=parseInt(a.slice(7,9),16)/255,o=(i,s)=>parseInt(i.slice(s,s+2),16);return"#"+[1,3,5].map(i=>wl(Math.round(o(a,i)*e+o(t,i)*(1-e)))).
join("")};function j3(a,t,e,o,i,s){let{x0:r,y0:n,y1:c,w:h,h:l,px:f}=Ng(t,e,i,s),{W:k}=t,d=Math.round(l*(1-o));for(let u=n+d;u<=c;u++)for(let w=0;w<h;w++){let p=u*k+r+w,m=f[(u-n-d)*
h+w],y=a[p];a[p]=y?y.length>7?Tg(y,m):y:m}for(let u=n+d;u<a.length/k;u++)for(let w=0;w<k;w++){let p=u*k+w;u>c||w<r||w>=r+h?a[p]=null:(u===c||w===r||w===r+h-1)&&(a[p]=A3)}}function Ij(a){
let{draw:t,stages:e}=a;return!e||a.staged||(a.staged=!0,a.draw=(o,i,s={})=>{let r=e[o],n=s.from?.stage,c=t(o,i,a.loose&&r?{...s,plain:1}:s);if(s.solo||a.loose)return c;if(n&&s.mix<
1&&n.id!==o&&!r){let d=n.k*(1-s.mix);d>0&&j3(c,a,e[n.id],Math.min(d,.999),n.on,n.flip)}if(!r)return c;let h=i-a.intro(o),l=Rg(r,h),f=S3(r,h),k=B3(a,s);return l>0&&(c.own=c.slice(),
j3(c,a,r,l,f,k),c.stage={id:o,k:l,on:f,flip:k}),c}),a}export{Wr as a,_l as b,Kn as c,Er as d,o2 as e,H3 as f,g2 as g,kt as h,ht as i,d2 as j,Q as k,bt as l,rt as m,gt as n,vt as o,Mt as p,Dt as q,Rt as r,dt as s,ut as t,Ot as u,Ct as v,
It as w,xt as x,lt as y,yt as z,Yt as A,nt as B,_t as C,Et as D,Nt as E,mt as F,At as G,jt as H,St as I,Tt as J,u7 as K,w7 as L,p7 as M,y7 as N,v2 as O,G as P,it as Q,Gt as R,ee as S,
ae as T,r7 as U,Me as V,js as W,Qo as X,x0 as Y,Xo as Z,Pp as _,Yp as $,uk as aa,Ga as ba,o9 as ca,Go as da,Ka as ea,ts as fa,i9 as ga,bo as ha,Ts as ia,s9 as ja,r9 as ka,eh as la,
as as ma,Ak as na,Fu as oa,$9 as pa,S2 as qa,W8 as ra,zr as sa,Qa as ta,sa as ua,de as va,Lo as wa,Dh as xa,X5 as ya,Z5 as za,Dd as Aa,lv as Ba,Le as Ca,nn as Da,tt as Ea,P as Fa,zt as Ga,
Ca as Ha,Q_ as Ia,q_ as Ja,ur as Ka,tE as La,lE as Ma,hE as Na,I6 as Oa,fE as Pa,G6 as Qa,D6 as Ra,kE as Sa,Wg as Ta,Eg as Ua,Ag as Va,Aj as Wa,C6 as Xa,iE as Ya,sE as Za,rE as _a,
Cj as $a,Ij as ab};
