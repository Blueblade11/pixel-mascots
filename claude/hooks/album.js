/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
import{$a as os,Aa as n1,B,Ba as Zn,C as Z,Ca as Qn,D as Y,Ea as s1,F as a0,Fa as Nl,Ga as ol,Ha as Eo,Ja as es,Ka as r1,Na as a1,O as Hn,Oa as i1,P as ke,Q as Qr,R as vl,S as Bn,T as Il,
Ta as c1,U as Un,Ua as q1,V as $t,Va as ft,Wa as ts,Xa as ls,Y as Gn,Ya as f1,Z as Kn,Za as h1,_a as u1,a as ll,b as Vr,ba as Yn,d as Fn,da as Vn,e as Jr,f as Xr,g as Ao,ga as Jn,j as Zr,
k as C,l as Q,la as jl,m as J,n as e0,o as t0,p as o0,pa as Xn,s as n0,sa as e1,t as s0,ta as Tl,ua as t1,v as X,va as At,w as r0,wa as Rt,x as l0,xa as l1,ya as o1,za as So}from"./shared.js";var _l=/^[0-9a-f]{12}$/,ns=/^\d{4}-\d\d-\d\d$/,w1=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,h2=["everyday","season","together","egg"],u2=["card","photo","postcard","airmail"],m2=/^(room:)?[a-z]{2,20}$/,
d2=["as","back","fresh","diary","waits","pic","name","clothes","box","wears","was"],p2=/^[\w:+-]{1,200}$/,w2=["egg","heart","time","star"],ue=(e,t=80)=>typeof e=="string"?e.slice(0,
t):"",je=(e,t,l)=>Number.isFinite(e)?Math.min(l,Math.max(t,Math.round(e))):t,Pt=(e,t,l)=>Array.isArray(e)?e.slice(0,t).map(l):[],m1=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):
0,d1=e=>Array.isArray(e)&&e.length===4&&e.map(t=>je(t,0,300)),g2=e=>Object.fromEntries(Object.entries(e&&typeof e=="object"?e:{}).filter(([t,l])=>t.length<=60&&t!=="__proto__"&&typeof l==
"string"&&p2.test(l)).slice(0,20));function Io(e){if(!e||typeof e!="object"||!_l.test(e.id)||!h2.includes(e.kind)||!Number.isFinite(e.at)||!Number.isFinite(new Date(e.at).getTime())||
!Array.isArray(e.box)||e.box.length!==4)return null;let t=Pt(e.who,20,n=>ue(n,60)).filter(Boolean);if(!t.length)return null;let l=g2(e.clothes),o=d1(e.was?.box);return{id:e.id,at:e.
at,kind:e.kind,of:ue(e.of),by:ue(e.by,60)||t[0],who:t,name:ue(e.name)||"…",names:Pt(e.names,20,n=>ue(n,40)),wears:ue(e.wears,120),said:ue(e.said,160),nr:Array.isArray(e.nr)?[je(e.
nr[0],0,999),je(e.nr[1],0,999)]:null,box:d1(e.box),ground:je(e.ground,0,400),...typeof e.stage?.scene=="string"&&/^[a-z]{1,30}$/.test(e.stage.scene)&&{stage:{scene:e.stage.scene,x:je(
e.stage.x,0,400),flip:e.stage.flip===!0}},as:u2.includes(e.as)?e.as:"card",...typeof e.back=="string"&&m2.test(e.back)&&{back:e.back},fresh:e.fresh===!0,...e.diary===!0&&{diary:!0},
...e.first===!0&&{first:!0},...e.waits===!0&&{waits:!0},...e.taker&&{taker:ue(e.taker,60)},...Object.keys(l).length&&o&&{clothes:l,was:{box:o,wears:ue(e.was.wears,120)}},...Number.
isFinite(e.pic)&&{pic:je(e.pic,0,239)}}}function g1(e){let t=Pt(e?.cuts,240,o=>o);if(!t.length||!t.every(o=>typeof o=="string"&&o.length<4e5&&w1.test(o)))return null;let l=$2(e.poses,
t.length);return{cuts:t,ms:t.map((o,n)=>je(e.ms?.[n],20,2e3)),still:je(e.still,0,t.length-1),...Array.isArray(e.on)&&{on:t.map((o,n)=>m1(e.on[n]??1))},...Array.isArray(e.dark)&&{dark:t.
map((o,n)=>m1(e.dark[n]))},...l&&{poses:l},...y2(e.sound)&&{sound:e.sound}}}function y2(e){let t=(l,o)=>typeof l=="string"&&l.length<=o&&/^[A-Za-z0-9+/]*={0,2}$/.test(l);return!!e&&
["aac","opus"].includes(e.kind)&&[e.from,e.rate,e.channels,e.step].every(Number.isInteger)&&e.from>=0&&e.channels>0&&e.channels<3&&t(e.about,400)&&t(e.data,6e6)&&Array.isArray(e.sizes)&&
e.sizes.length>0&&e.sizes.length<2e4&&e.sizes.every(l=>Number.isInteger(l)&&l>0)&&e.sizes.reduce((l,o)=>l+o,0)<=e.data.length*3/4&&Object.keys(e).length===8}var k2=400,b2=3e3,M2=12e6,
vo=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite),p1=e=>Number.isFinite(e)?Math.min(4e3,Math.max(0,e)):1,y1=(e,t=0)=>Number.isFinite(e)||typeof e=="boolean"||typeof e==
"string"&&e.length<=80||t<4&&!!e&&typeof e=="object"&&Object.keys(e).length<=40&&Object.values(e).every(l=>y1(l,t+1)),x2=e=>{if(!e||typeof e!="object"||!y1(e))return null;let t=(l,o=40)=>Array.
isArray(l)&&l.length>0&&l.length<=o&&l.every(Array.isArray);return e.shade&&(!t(e.shade.stops)||!["linear","radial","conic"].includes(e.shade.kind))||e.shade?.head!==void 0&&typeof e.
shade.head!="string"||e.cut&&!t(e.cut)||e.edge&&!Array.isArray(e.edge)||e.shadows&&!(Array.isArray(e.shadows)&&e.shadows.every(l=>Array.isArray(l?.at)))?null:Object.fromEntries(["c\
olour","shade","cut","round","edge","shadows","light"].filter(l=>l in e).map(l=>[l,e[l]]))};function O2(e,t){if(!e||typeof e!="object"||!vo(e.m,6))return null;let l={m:e.m,...vo(e.
clip,4)&&{clip:e.clip},...vo(e.within,4)&&{within:e.within},...Number.isFinite(e.fade)&&{fade:Math.min(1,Math.max(0,e.fade))}};if(typeof e.pet=="string"){let[n,s,r]=Array.isArray(e.
shown)?e.shown:[];return typeof n!="string"||!Number.isFinite(s)||!r||typeof r!="object"||Array.isArray(r)?null:{pet:ue(e.pet,60),shown:[n,s,r],wears:Pt(e.wears,2,a=>typeof a=="str\
ing"?ue(a,200):null),...l}}if(Number.isInteger(e.thing))return e.thing>=0&&e.thing<t?{thing:e.thing,...l}:null;if(e.look){let n=x2(e.look);return n&&{look:n,wide:p1(e.wide),tall:p1(
e.tall),...l}}if(typeof e.colour!="string")return null;let o=ue(e.colour,60);return typeof e.text=="string"?{text:ue(e.text),colour:o,size:Number.isFinite(e.size)?Math.min(200,Math.
max(1,e.size)):9,...vo(e.mid,2)&&{mid:e.mid},...l}:{colour:o,wide:je(e.wide,1,600),tall:je(e.tall,1,600),...l}}function $2(e,t){if(!e||!Array.isArray(e.things)||!Array.isArray(e.frames)||
e.frames.length!==t)return null;let{things:l}=e;if(l.length>b2||!l.every(s=>typeof s=="string"&&s.length<4e5&&w1.test(s)))return null;let o=e.frames.map(s=>Array.isArray(s)&&s.length<=
k2?s.map(r=>O2(r,l.length)):[null]);if(o.some(s=>s.includes(null)))return null;let n={things:l,frames:o};return JSON.stringify(n).length<M2?n:null}var jo=e=>Object.fromEntries(Object.
entries(e&&typeof e=="object"?e:{}).filter(([t])=>ns.test(t)).slice(-4e3).map(([t,l])=>[t,{note:ue(l?.note,400),minutes:je(l?.minutes,0,1440),lines:Pt(l?.lines,12,o=>[w2.includes(o?.[0])?
o[0]:"star",ue(o?.[1],90)]).filter(o=>o[1]),...l?.together>0&&{together:je(l.together,0,1440)},...l?.eggs>0&&{eggs:je(l.eggs,0,9999)},...l?.scenes>0&&{scenes:je(l.scenes,0,9999)},...Array.
isArray(l?.wear)&&l.wear.length&&{wear:Pt(l.wear,40,o=>[ue(o?.[0],60),ue(o?.[1],60)]).filter(o=>o[0]&&o[1])},..._l.test(l?.lead)&&{lead:l.lead},...l?.read===!0&&{read:!0}}]).filter(
([,t])=>t.minutes||Object.values(t).some(l=>l?.length||l===!0||l>0))),ss=e=>A2(Pt(e,1/0,Io).filter(Boolean)),A2=e=>[...new Map(e.map(t=>[t.id,t])).values()].slice(-1e3),k1=(e,t)=>Io(
{...e,...Object.fromEntries(d2.filter(l=>t[l]!==void 0&&(t[l]!==""||l==="wears")).map(l=>[l,t[l]]))}),b1=(e,t,l)=>jo({...e,[t]:{...e[t],...l}}),M1=(e,t)=>e.waits&&!e.first&&t-e.at>
6048e5;var E2=6;function x1(e,{now:t=Date.now,film:l=g1,locks:o=globalThis.navigator?.locks}={}){let n=u=>`book/${u}.json`,s=async(u,q)=>{let m=await e.get(n(u));return m?m.json().catch(()=>q):
null},r=(u,q)=>e.put(n(u),JSON.stringify(q)),a=async()=>{let u=await s("moments",!1);if(u!==!1)return ss(u);let q=[];for(let m of await e.names())_l.test(m)&&q.push(await s(m));return ss(
q).sort((m,p)=>m.at-p.at)},i=Promise.resolve(),c=u=>{let q=async(p=1)=>{try{return await u()}catch(g){if(!g?.stale||p===E2)throw g;return q(p+1)}},m=i.then(()=>o?o.request("pixel-m\
ascots-book",()=>q()):q());return i=m.catch(p=>console.error("Pixel Mascots:",p)),m},f={async add(u){let q=Io(u),m=l(u),p=await a();return!q||!m||p.length>=1e3||p.some(g=>g.id===q.
id)?!1:(await r(q.id,{...q,...m}),await r("moments",[...p,q]),!0)},async change(u,q){let m=await a();m.some(p=>p.id===u)&&await r("moments",m.map(p=>p.id===u?k1(p,q):p))},async remove(u){
let q=await a();q.some(m=>m.id===u)&&(await r("moments",q.filter(m=>m.id!==u)),await e.del(n(u)))},async day(u,q){ns.test(u)&&await r("days",b1(jo(await s("days")),u,q))}},h=!1;return{
book:()=>c(async()=>{let u=await a(),q=h?[]:u.filter(m=>M1(m,t()));if(h=!0,q.length){await r("moments",u=u.filter(m=>!q.includes(m)));for(let m of q)await e.del(n(m.id))}return{moments:u,
days:jo(await s("days"))}}),async film(u){let q=_l.test(u)&&l(await s(u));if(!q)throw new Error("not here");return q},store:u=>c(()=>f.add(u)).then(q=>q,()=>!1),say:(u,q,...m)=>void c(
()=>f[q](...m)).catch(()=>{})}}var is={gus:{wall:["dizzy",20],scream:["scream",81],reeds:["reeds",46],golden:["golden",54],snowgoose:["snowgoose",61],thief:["mine",16],crate:["crate",85],migrate:["flap",11],choir:[
"flap",8],flake:["flake",38]},rollo:{disco:["groove",24],lick:["egg-lick",17],snowballs:["egg-snowed",5],plane:["look",7,5],wire:[],chomp:.6,giant:["egg-freeze",24],gold:["idle-fro\
nt",20],ghost:["idle-calm",27],yarn:["egg-run",48,9],shark:["fright",8],dodge:["egg-dodge",40],firefly:["egg-firefly",15]},bruno:{wall:["hearts",20],yuzus:["yuzus",121],trojan:["tr\
ojan",108],flock:["sneeze",20],flood:["float",41],flake:["flake",48],sub:["sub",25],blocks:["blocks",83],noodle:["noodle",81],space:["ride",63],fanfare:["fanfare",106],snowcap:["sn\
owcap",74]},cobble:{saber:["saber",37],chase:["run",58],party:["fireworks",22],pebbles:["tapcall",40],space:["stars",4],wish:["stars",54],boulder:["boulder",41,15]},moby:{wall:["di\
zzy",28],lonely:["sink",63,5],sky:["fly",20,18],birds:["birds",66],balloon:["balloon",76],petunia:["petunia",26],angry:["smash",43],snowwhale:["snowwhale",62],blocks:["blocks",106],
pop:["stare",22],frozen:["frozen",47],rainbow:["rainbow",28],orchestra:["orchestra",51],space:["balloon",71],caught:["caught",21]},brick:{rival:["dance",15],wall:["knock",14],kiln:[
"kiln",63],igloo:["igloo",122],snowcube:["snowcube",117,6],oz:["oz",124],army:["scared",8],tungsten:["tungsten",166],qblock:["qblock",61],portal:["portal",60],thinker:["thinker",136],
rave:["rave",65],anvil:["anvil",60],pyramid:["proud",8]},nimbo:{wall:["dizzy",20],thumbs:["thumbs",91,9],hamster:["hamster",41],snake:["scared",62],clip:["clip",34],dialup:["dialup",
150],corner:["fly",45],shapes:["shapes",94],goblins:["goblins",164],angel:["angel",120],rival:["dance",15],hal:["hal",113]},nook:{wall:["dizzy",20],sudo:["sudo",112],football:["foo\
tball",69],balcony:["balcony",151],rubber:["rubber",172],droste:["droste",70],advent:["advent",170],vim:["vim",111],tumble:["tumble",175],tap:["tap",174],rmrf:["rmrf",98],puppet:["\
puppet",92],train:["train",186],bigbad:["bigbad",44]}},No=(e,t)=>Array.isArray(is[e]?.[t])?is[e][t]:void 0,I1=(e,t)=>{let l=No(e.on?.by,e.on?.id);return l&&(l[0]?t?.anim===l[0]&&Math.
abs(t.f-l[1])<(l[2]||3):!t?.anim)},v2={},j1=(e,t)=>!(No(t.by,t.id)||v2[t.by]?.includes(t.id))||e.some(l=>l.on?.run===t.run&&(l.on.key||I1(l,l.crew.find(o=>o.id===t.by)))),rs=new WeakMap;
function cs(e,t,l){if(rs.has(e))return rs.get(e);let o=e;Hn(e)&&e.fill(o=new Uint32Array(t*l));let[n,s,r,a]=[t,l,-1,-1];for(let c=0,f=0;c<l;c++)for(let h=0;h<t;h++,f++)o[f]&&(h<n&&
(n=h),h>r&&(r=h),c<s&&(s=c),a=c);let i=r<0?null:[n,s,r+1,a+1];return rs.set(e,i),i}var T1=e=>e.pack?e.px||=e.pack.draw(...e.shown):e.px;function Ve(e){let t=e.pack?.W??e.w??e.wide,
l=e.pack?.H??e.h??e.tall,o=e.pack||e.px?cs(T1(e),t,l):[0,0,t,l];if(!o||(e.clip&&(o=[Math.max(o[0],e.clip[0]),Math.max(o[1],e.clip[1]),Math.min(o[2],e.clip[2]),Math.min(o[3],e.clip[3])]),
o[2]<=o[0]||o[3]<=o[1]))return null;let[n,s,r,a,i,c]=e.m,f=[],h=[];for(let u of[o[0],o[2]])for(let q of[o[1],o[3]])f.push(n*u+r*q+i),h.push(s*u+a*q+c);return[Math.min(...f),Math.min(
...h),Math.max(...f),Math.max(...h)]}var ht=(e,t)=>e&&t?[Math.min(e[0],t[0]),Math.min(e[1],t[1]),Math.max(e[2],t[2]),Math.max(e[3],t[3])]:e||t,I2=114,O1=60,lt=254,j2=.4,Wl=150,_o=(e,t)=>{
let l=e.on?[e.on.by,...e.on.with||[]]:[t];return e.crew.filter(o=>l.includes(o.id))},Rl=(e,t)=>e.parts.reduce((l,o)=>o.pet===t.id?ht(l,Ve(o)):l,null)||[t.x-t.half,t.y-t.high,t.x+t.
half,t.y],N1=e=>e.on?.key&&[...e.crew.filter(t=>e.on.key.includes(t.id)).map(t=>Rl(e,t)),...e.parts.filter(t=>t.key===e.on.run&&t.fade!==0).map(Ve)].reduce(ht,null);function Lt(e,t){
let l=_o(e,t),o=null,n=N1(e),s=n?l.filter(u=>e.on.key.includes(u.id)):[],r=n?null:l.find(u=>u.id===e.on?.by)||l[0],a=n?(n[0]+n[2])/2:r?.x;if(r||n){let u=l.filter(q=>!s.includes(q)).
map(q=>({c:q,b:Rl(e,q)})).sort((q,m)=>Math.abs(q.c.x-a)-Math.abs(m.c.x-a));l=[...s],o=n;for(let{c:q,b:m}of u){let p=ht(o,m);q!==r&&(p[2]-p[0]>lt||p[3]-p[1]>Wl)||(o=p,l.push(q))}}let i=new Set(
l.map(u=>u.id));if(!o){if(e.on)for(let u of e.parts){let q=u.px&&Ve(u);q&&q[2]-q[0]<lt&&q[3]-q[1]<Wl&&(!o||(q[2]-q[0])*(q[3]-q[1])>(o[2]-o[0])*(o[3]-o[1]))&&(o=q)}if(!o)return null}
let c=e.on?O1:3,f=[o[0]-c,o[1]-O1*1.5,o[2]+c,o[3]+12],h=[];for(let u of e.parts){if(u.pet){i.has(u.pet)&&h.push(u);continue}let q=Ve(u);if(u.key&&u.key===e.on?.run){h.push(u);continue}
if(!q||q[0]>f[2]||q[2]<f[0]||q[1]>f[3]||q[3]<f[1])continue;h.push(u);let m=ht(o,q);u.px&&m[2]-m[0]<lt&&m[3]-m[1]<Wl&&(o=m)}return{parts:h,box:o,who:l}}var $1=9,T2=e=>{let{W:t,H:l}=e.
pack,o=T1(e);if(!Hn(o))return o;let n=A1.get(o);return n||(A1.set(o,n=new Uint32Array(t*l)),o.fill(n)),n},A1=new WeakMap;function _1(e,t={}){let l=new Map,o={};for(let n of e){if(!n.
pet||!n.pack)continue;let{W:s,H:r,mouth:a,feet:i,body:c}=n.pack,f=T2(n),[h,u,q,m,p,g]=n.m,[k,y,O,A]=n.clip||[0,0,s,r],[x,_]=a||[c.w*.4,c.h*.5],v=n.shown[2]?.dir===1?1:-1,[j,P]=[i.x+
v*x,i.y-_-4],U=o[n.pet]||=[0,0,0,0];for(let G=Math.max(0,y|0);G<Math.min(r,A);G++)for(let z=Math.max(0,k|0);z<Math.min(s,O);z++){if(!f[G*s+z])continue;let R=Math.round(h*z+q*G+p+(t[n.
pet]||0))*8192+Math.round(u*z+m*G+g),V=Math.abs(z-j)<=$1&&Math.abs(G-P)<=$1,c0=l.get(R);c0&&c0[0]!==n.pet&&(o[c0[0]][1]++,c0[1]&&o[c0[0]][3]++),U[0]++,V&&U[2]++,l.set(R,[n.pet,V])}}
return Object.fromEntries(Object.entries(o).map(([n,[s,r,a,i]])=>[n,[r/(s||1),i/(a||1)]]))}var N2=/^(idle|walk|run|sway|look|roof|stare|sneak)/,_2=/^(sleep|oneleg|nap|hang-sleep)/;
function z2(e,t){let l=Lt(e,t);if(!l)return 0;let[o,n,s,r]=l.box,a=(s-o)*(r-n),i=new Set;for(let k of l.parts){let y=(k.pack||k.px)&&Ve(k);if(y&&y[2]-y[0]<lt&&y[3]-y[1]<Wl)for(let O=y[0]>>
2;O<y[2]/4;O++)for(let A=y[1]>>2;A<y[3]/4;A++)i.add(O*4096+A)}let c=i.size*16,f=e.on?.kind==="group",h=f||e.on?.with?.length>0,u=k=>_2.test(k.anim)&&e.on.id!=="lullaby"?0:N2.test(k.
anim)?.35:1,q=l.who.find(k=>k.id===e.on?.by),m=f?(l.who.reduce((k,y)=>k+u(y),0)/l.who.length+(q?u(q):0))/2:1,p=l.who.length?l.who.filter(k=>k.good).length/l.who.length:1,g=e.on?.key?
1:Math.min(1,(h?lt:I2)/(s-o),Wl/(r-n));return(.1+p)*(.3+m)*(.3+l.who.length/(_o(e,t).length||1))*Math.sqrt(c)*(.4+.6*Math.min(1,c/a))*g**2*(f?1.1-Math.min(1,Math.max(0,...Object.values(
_1(l.parts)).map(([k,y])=>Math.max(k,y)))):1)*(f&&e.on.id==="tower"?((r-n)/40)**3:1)*(f&&e.on.id==="carol"&&!e.said?.2:1)*(I1(e,l.who[0])?99:1)*(e.on?.key?999:1)*(e.on?.best?99*e.on.
key.length:1)}var S1={egg:2,group:1};function qs(e,t){if(!e.length)return null;let l=e.at(-1),o=e.reduce((f,h)=>h.on&&(!f||S1[h.on.kind]>=S1[f.kind])?h.on:f,null),n=0,s=e.length-1;
if(o){n=e.findIndex(q=>q.on?.run===o.run),s=e.findLastIndex(q=>q.on?.run===o.run);let f=q=>q?.crew.find(m=>m.id===o.by)?.anim,h=f(e[n-1]),u=e.findIndex((q,m)=>m>n&&m<=s&&f(q)!==h);
h&&h===f(e[n])&&h!==o.id&&u>0&&(n=u)}else n=e.findIndex(f=>l.t-f.t<1500);let r=s,a=-1,i=is[o?.by]?.[o?.id],c=i>0?e[n].t+i*(e[s].t-e[n].t):NaN;for(let f=n;f<=s;f++){let h=(Math.abs(
e[f].t-c)<400?99:1)*z2(R2(e[f]),t??o?.by);(h>a||!o&&h===a)&&([r,a]=[f,h])}return{at:r,from:n,to:s,on:o}}var E1=[[.06,.02],[.15,.05],[.3,.12],[1,.12]],v1=(e,t,[l,o])=>Object.entries(
_1(e,t)).filter(([,[n,s]])=>n>l||s>o),zl="*";function fs(e,t){let l=e[t],o=l.on?.kind==="group"&&Lt(l);if(!o||o.who.length<2)return e;let n=h=>l.on.key?.includes(h)?zl:h,s=new Set(
o.who.map(h=>h.id)),r=o.parts.filter(h=>h.pet&&h.pack&&s.has(h.pet)).map(h=>n(h.pet)===h.pet?h:{...h,pet:zl});if(!v1(r,{},E1[0]).length)return e;let a=[...new Set(o.who.map(h=>n(h.
id)))].map(h=>{let u=o.who.find(p=>n(p.id)===h),[q,,m]=r.filter(p=>p.pet===h).reduce((p,g)=>ht(p,Ve(g)),null)||[u.x,0,u.x];return{id:h,x:h===zl?(q+m)/2:u.x,a:q,b:m}}).sort((h,u)=>h.
x-u.x),i=null,c=null;for(let h of E1){let u={[a[0].id]:0};for(let m=1;m<a.length;m++){let{id:p}=a[m],g=r.filter(k=>k.pet in u||k.pet===p);for(u[p]=u[a[m-1].id];u[p]<lt&&v1(g,u,h).length;)
u[p]+=2}if(Math.max(...a.map(m=>m.b+u[m.id]))-Math.min(...a.map(m=>m.a+u[m.id]))<=lt){i=u;break}c=u}if(!i&&l.on.key?.length>1)return e;i||=c;let f=Math.round((Math.min(...Object.values(
i))+Math.max(...Object.values(i)))/2);for(let h in i)i[h]-=f;if(zl in i)for(let h of l.on.key)i[h]=i[zl];return e.map(h=>{let u=h.crew.filter(m=>m.id in i).sort((m,p)=>m.x-p.x),q=m=>{
let p=u.findIndex(y=>y.x>=m);if(!u.length)return 0;if(p<1)return i[u.at(p).id];let[g,k]=[u[p-1],u[p]];return Math.round(i[g.id]+(i[k.id]-i[g.id])*(m-g.x)/(k.x-g.x))};return{...h,crew:h.
crew.map(m=>({...m,x:m.x+(i[m.id]||0)})),parts:h.parts.map(m=>{let p=!m.pet&&Ve(m),g=m.pet?i[m.pet]||0:p&&p[2]-p[0]<lt?q((p[0]+p[2])/2):0;return g?{...m,m:[...m.m.slice(0,4),m.m[4]+
g,m.m[5]]}:m})}})}var To=4,as=lt-10;function z1(e){if(!e.on)return null;let t=N1(e),l=m=>(e.on.key||[e.on.by]).includes(m.id),o=_o(e).filter(m=>e.parts.some(p=>p.pet===m.id)),n=m=>m.
toSorted((p,g)=>p[0]-g[0]).reduce((p,[g,,k])=>{let y=p.at(-1);return y&&g<=y[1]+To?y[1]=Math.max(y[1],k):p.push([g,k]),p},[]),s=m=>n(m).reduce((g,[k,y])=>g+y-k+To,-To)<=as,r=[...o.
filter(l).map(m=>Rl(e,m)),...t?e.parts.filter(m=>m.key===e.on.run&&m.fade!==0).map(Ve):[]].filter(Boolean);if(!r.length)return null;let a=(Math.min(...r.map(m=>m[0]))+Math.max(...r.
map(m=>m[2])))/2;for(let m of o.filter(p=>!l(p)).sort((p,g)=>Math.abs(p.x-a)-Math.abs(g.x-a))){let p=[...r,Rl(e,m)];s(p)&&(r=p)}let i=n(r),c=i.at(-1)[1]-i[0][0];if(c<=as)return null;
let f=i.slice(1).map(([m],p)=>m-i[p][1]-To),h=f.reduce((m,p)=>m+p,0),u=h&&Math.min(1,(c-as+2)/h);if(!u)return null;let q=[0];for(let m of f)q.push(q.at(-1)-m*u);return m=>{let p=i.
findLastIndex(([g])=>m>=g);return p<0?0:m<=i[p][1]||p===i.length-1?Math.round(q[p]):Math.round(q[p]+(q[p+1]-q[p])*(m-i[p][1])/(i[p+1][0]-i[p][1]))}}var W2=(e,t)=>{let[l,o,n,s,r,a]=e.
m,i=e.tall/2,c=r+n*i,f=a+s*i,h=c+l*e.wide,u=c+t(c),q=h+t(h)-u,m=o*e.wide,p=Math.hypot(q,m),[g,k]=[q/p,m/p];return{...e,wide:p,m:[g,k,-k,g,u+k*i,f-g*i]}},W1=(e,t)=>{let l=new Map(e.
crew.map(o=>[o.id,t(o.x)]));return{...e,crew:e.crew.map(o=>({...o,x:o.x+l.get(o.id)})),parts:e.parts.map(o=>{if(o.key&&o.wide>8&&o.m[1])return W2(o,t);if(!o.pet&&!o.px&&!o.key&&o.wide>
30&&o.tall<12&&!o.m[1]){let a=o.m[4]+t(o.m[4]),i=o.m[4]+o.wide+t(o.m[4]+o.wide);return i>a?{...o,wide:i-a,m:[...o.m.slice(0,4),a,o.m[5]]}:o}let n=!o.pet&&Ve(o),s=n&&e.crew.find(a=>Math.
abs((n[0]+n[2])/2-a.x)<a.half),r=o.pet?l.get(o.pet)||0:n?s&&!o.key?l.get(s.id):t((n[0]+n[2])/2):0;return r?{...o,m:[...o.m.slice(0,4),o.m[4]+r,o.m[5]]}:o})}},R2=e=>{let t=z1(e);return t?
W1(e,t):e};function hs(e,t){if(e[t].on&&e[t].on.id!=="selfie"){let h=z1(e[t]);return h?e.map(u=>W1(u,h)):e}let l=e[t],o=l.on?.id==="selfie"?_o(l):[];if(o.length<2)return e;let n=o.
map(h=>h.x),s=(Math.max(...n)+Math.min(...n))/2,r=o.map(h=>{let[u,,q]=Rl(l,h);return{...h,a:u,b:q}}),a=(h,u)=>Math.round((s-h.x)*(1-u)),i=h=>Math.max(...r.map(u=>u.b+a(u,h)))-Math.
min(...r.map(u=>u.a+a(u,h))),c=1;for(;c>j2&&i(c)>lt;)c-=.05;if(c===1)return e;let f=new Map(r.map(h=>[h.id,a(h,c)]));return e.map(h=>({...h,crew:h.crew.map(u=>({...u,x:u.x+(f.get(u.
id)||0)})),parts:h.parts.map(u=>f.get(u.pet)?{...u,m:[...u.m.slice(0,4),u.m[4]+f.get(u.pet),u.m[5]]}:u)}))}var P1=(e,t)=>`${e}’${/s$/i.test(e)?"":"s"} ${t}`;var fr={};ll(fr,{KINDS:()=>Sq,airmail:()=>Jl,backdrop:()=>Je,book:()=>lr,clothes:()=>We,layOut:()=>wl,little:()=>so,lookOf:()=>Se,moving:()=>ar,paper:()=>Kt,partsOf:()=>tn,png:()=>rr,
ready:()=>ao,show:()=>Le,spanOf:()=>mn,strip:()=>cr,take:()=>io,talking:()=>ir,thumbs:()=>qr,wornBy:()=>vt});var B1={k:"#2a1a22",a:"#4a4560",b:"#6b6588",c:"#8d87ab",l:"#9fdcff",w:"#ffffff",r:"#ff5f6d",o:"#a06a3a",p:"#c08a4e"},U1=["..krrk..kkk....",".kkkkkkkkwwk...","kccccccckkkkk..","kbbb\
bbbbkaaakk.","kbbkkbbbkaaklk.","kbbkkbbbkaakwk.","kbbbbbbbkaaklk.","kaaaaaaakaaakk.","kkkkkkkkkkkkk.."],P2=[".....kok.......",".....kok.......","....kopok......","....kokok......",
"...kok.kok.....","...kok.kok.....","..kok...kok....","..kok...kok....",".kok.....kok...",".kok.....kok...","kok.......kok..","kkk.......kkk.."],L2=["kkkkkkkkkkkkkkk","keeeeeekeeee\
eek","kdddddekdddddek","kfffffdkfffffdk","kkkkkkkkkkkkkkk"],G1={k:"#3a1c1c",e:"#e08a6a",d:"#c76a4c",f:"#a65238"},L1=Rt(B1,...U1,...P2),D1=Rt(B1,...U1),Pl=Rt(G1,...L2),D2=Rt(G1,".kk\
k.","keeek","kdddk","kkkkk"),C2=Rt({w:"#ffffff",y:"#ffe168"},"..y..","..w..","ywwwy","..w..","..y.."),F2=Rt({k:"#17131c",g:"#4a4560",s:"#9fdcff",w:"#ffffff"},".kkkk.","kggwgk","kgg\
ggk","kggggk","kggggk","kggggk",".kkkk."),H2=(e,t)=>t>0?e:{...e,px:e.px.map((l,o)=>e.px[Math.floor(o/e.w)*e.w+e.w-1-o%e.w])},C1={gus:["honk",9],moby:["squirt",22],nimbo:["photo",39]},
B2={gus:44,moby:48,cobble:46,bruno:46,nook:36,nimbo:0,rollo:50,brick:34},F1={cobble:-1},U2=34,H1=[34,15],G2=async(e,t,l,o)=>{let n=e.pet,s=e.play(t);await e._(At(n,()=>n.player.id===
t&&n.player.f>=l,6e3)),o(),await s},K2={async bruno(e,t,l){let o=e.u,n=n1(e,e.pet);await n.to([t.x,t.y-9*o],600,16),await e.wait(120),await n.to([t.x,t.y+o],90,0),l(),await e.wait(
450),await n.back()},async cobble(e,t,l){let o=e.pet,n=e.u,s=e.play("cast");await e._(At(o,()=>o.player.id==="cast"&&o.player.f>=25,6e3));let r=o.x+o.dir*58*o.cell,a=o.y-46*o.cell,
i=e.prop(C2,r,a,"pxm-front");await e.carry(260,c=>i.at(ke(r,t.x,c),ke(a,t.y+2*n,c*c))),i.away(0),l(),await s},async nook(e,t,l){let o=e.pet;e.play("switch"),await e._(At(o,()=>o.player.
id==="switch"&&o.player.f>=10,6e3)),l(),await e._(At(o,()=>o.player.id!=="switch"||o.player.f>=23,3e3))},async brick(e,t,l){let o=e.pet,n=e.u,[s,r]=[t.x-o.dir*14*n,o.y-6*n],a=e.prop(
D2,s,r,"pxm-front");o.act("give",{rate:1.6,item:Tl(o.pack,"nothing")}),await e.carry(420,i=>a.at(ke(s,t.x,i),ke(r,t.y+n,i)-22*n*Math.sin(Math.PI*i))),l(),await e.wait(500),await e.
carry(260,i=>a.at(t.x-o.dir*8*n*i,ke(t.y+n,e.ground.y+n,i*i))),a.down(200)},async rollo(e,t,l){let o=e.pet,n=o.pack.tongue;o.loop(n.open),await e.wait(420);let s=0;e.line(n.colour,
3*e.u,()=>{if(s<0)return null;let r=o.x+o.dir*n.at[0]*o.cell,a=o.y-n.at[1]*o.cell;return[r,a,ke(r,t.x,s),ke(a,t.y,s)]},o),await e.carry(150,r=>s=r),l(),await e.wait(90),await e.carry(
260,r=>s=1-r),s=-1}},Y2=async(e,t,l)=>{let o=e.pet;C(()=>e.open&&l(),420),await e._(o.act("take",{rate:1.3,item:o.pack.hands&&Tl(o.pack,"nothing")}))};function V2(e,t){let[l,o]=e1(
e,t),{left:n,bottom:s}=e.world.layer.getBoundingClientRect(),r=e.u,a=e.ground.y+s-e.h;for(let i of e.parts){let c=i.getBoundingClientRect();c.width<6*r||c.width>160*r||c.bottom<a-12*
r||c.right<n+l-90*r||c.left>n+o+90*r||(l=Math.min(l,c.left-n),o=Math.max(o,c.right-n))}return[l,o]}function us(e,t){let l=V2(t,e.world.pets);return Number.isFinite(l[0])?K1(e,l):null}
function K1(e,t){let l=e.world.unit,[o,n]=e.range(),s=(B2[e.pack.id]??30)*l,r=e.pack.id==="nimbo";return[-1,1].map(a=>{let i=a<0?t[0]:t[1],c=i+a*(r?U2:17)*l;return{x:c+a*s,d:-a,at:c}}).
filter(a=>a.x>=o&&a.x<=n&&(!F1[e.pack.id]||F1[e.pack.id]===a.d)).sort((a,i)=>Math.abs(a.x-e.x)-Math.abs(i.x-e.x))[0]||null}async function ms(e,t,l,{scene:o,ready:n=()=>!0}={}){for(let s=0;t&&
e.open;s++){if(await J2(e,t,l,n,s<2&&o))return;t=us(e.pet,o)}}async function J2(e,{x:t,d:l,at:o},n,s,r){let a=e.pet,{id:i}=a.pack,c=e.u,f=i==="brick",h=i==="nimbo";await e.walk(t,"\
run"),a.dir=l,a.loop(a.pick("quiet"));let u=[],q=(x,_)=>{let v=e.prop(H2(x,l),o,e.ground.y+c-_*c,"pxm-stands pxm-snap");return u.push(v),v},m=L1.h;if(f){m=Pl.h*2+D1.h;for(let[x,_]of[
Pl,Pl,D1].entries()){let v=e.ground.y+c-x*(Pl.h-1)*c,j=q(_,x*(Pl.h-1)),P=12*c;a.act("give",{rate:1.6,item:a.pack.hands&&Tl(a.pack,"nothing")}),await e.carry(260,U=>{j.at(o-l*P*(1-U),
ke(e.ground.y-6*c,v,U)-9*c*Math.sin(Math.PI*U))}),j.at(o,v),e.sound("tick",{loud:.4}),await e.wait(140)}}else h||await q(L1,0).up(380);let p={x:o-l*4*c,y:e.ground.y+c-(m-1)*c},g=!1,
k=()=>{g||!e.open||(g=!0,e.sound("camera"),h?So(e,a.x+l*H1[0]*a.cell,a.y-H1[1]*a.cell):So(e,o+l*8*c,p.y+4*c),n())},y=async()=>{await e.wait(300),await e.all(u.reverse().map((x,_)=>e.
wait(_*90).then(()=>x.down(300))))},O=()=>{let x=r?.open?r.key?.who||[r.pet,...e.world.pets.filter(_=>_.part===r)]:[];return x.length>0&&(x.reduce((_,v)=>_+v.x,0)/x.length-o)*l<0};
if(await e._(At(a,s,12e4)),O()&&(await e._(At(a,()=>!O(),1500)),O()))return y();let A=K2[i]||(C1[i]?(x,_,v)=>G2(x,...C1[i],v):Y2);return await e.wait(200),await A(e,p,k),k(),a.loop(
a.pick("quiet")),await y(),!0}async function ds(e,t,l,o=!1){let n=e.pet,s=n.pack.anims.selfie;if(o||await e.gather(t,0),e.each(t,a=>{a.dir=Math.sign(n.x-a.x)||1,a.loop(a.pick("part\
y"))}),await e.wait(500),!s)return X2(e,l);let r=e.play("selfie");await e._(At(n,()=>n.player.id==="selfie"&&n.player.f>=n.pack.intro("selfie")+43,9e3)),l(),await r}async function X2(e,t){
let l=e.pet;await e._(l.act("take",{rate:1.6,item:l.pack.hands&&Tl(l.pack,"phone for a selfie",F2)})),await e.wait(500);let[o,n]=t1(l);e.sound("camera"),So(e,o,n-3*l.cell),t(),await e.
wait(700)}var nl=["hello","happy","sad","scared","yawn","hm","laugh","angry","effort","call"],zo=[[0,1],[.6,.7],[1,0]],be=[[0,.3],[.2,1],[.7,.7],[1,0]],ot=(e,t,l,o,n,{loud:s=.65,echo:r,ring:a=0}={})=>({
name:e,about:t,tone:l,sing:(i,c,f)=>o(i,0,Math.max(f,a),i.note(c),i.note(c),{env:i.sung(f),sung:!0}),make:Object.fromEntries(nl.map(i=>[i,c=>c.mix(n[i].map(([f,h,u,q={}])=>{let m=[
u].flat(),p=m.length<2?c.note(l+m[0]):m.map((g,k)=>[k/(m.length-1),c.note(l+g)]);return o(c,f,h,p,c.note(l+m[m.length>>1]),q)}),{loud:s,...r&&{echo:r}})]))}),Wo=(e,t,l,o,n,s=e.DOWN)=>e.
chip(t,l,o,{w:"noise",env:s,g:n}),Ll={robot:ot("Robot","Clean beeps in small steps, every word a little code",72,(e,t,l,o,n,{env:s=zo,g:r=1,sung:a})=>[e.chip(t,l,o,{duty:.25,env:s,
g:r}),a?[]:e.chip(t,.012,5200,{w:"metal",g:.3*r})],{hello:[[0,.08,0],[.1,.08,7],[.2,.17,12]],happy:[[0,.06,7],[.07,.06,12],[.14,.06,7],[.21,.06,12],[.28,.15,19]],sad:[[0,.16,3],[.19,
.16,-2],[.38,.36,-7]],scared:[[0,.05,17],[.06,.05,12],[.12,.05,17],[.18,.05,12],[.24,.05,18],[.3,.12,21]],yawn:[[0,.75,[-7,2,7,0,-12],{env:be}],[.82,.07,-12]],hm:[[0,.09,-5],[.13,.17,
0]],laugh:[[0,.06,12],[.09,.06,9],[.18,.06,12],[.27,.06,9],[.36,.06,7],[.45,.11,4]],angry:[[0,.1,-10],[.13,.1,-10],[.26,.26,[-9,-15]]],effort:[[0,.32,[-12,-5,2],{env:be}],[.36,.09,
12]],call:[[0,.13,12],[.18,.13,7],[.42,.13,12],[.6,.22,7]]},{loud:.55}),ghost:ot("Ghost","A hollow wobble that floats up and down, with an echo",64,(e,t,l,o,n,{env:s=be,vib:r=[6,.45],
g:a=1})=>[e.chip(t,l,o,{w:e.table(i=>Math.sin(6.2832*i)+.12*Math.sin(18.85*i)),vib:r,env:s,g:a}),Wo(e,t,l,Array.isArray(o)?o.map(([i,c])=>[i,c*5]):o*5,.05*a,s)],{hello:[[0,.6,[0,7,
4]]],happy:[[0,.24,[5,12]],[.22,.42,[9,17,14]]],sad:[[0,.95,[5,6,0,-4]]],scared:[[0,.55,[7,19,17],{vib:[13,1.1]}]],yawn:[[0,1.05,[-3,4,7,-5,-10]]],hm:[[0,.32,[-4,-5,-1],{vib:[5,.2]}]],
laugh:[[0,.17,[9,5]],[.19,.17,[11,6]],[.38,.17,[9,4]],[.57,.3,[7,0]]],angry:[[0,.7,[-5,2,-9],{vib:[9,.9]}]],effort:[[0,.42,[-7,-5,3],{vib:[8,.3]}],[.42,.2,[5,0]]],call:[[0,.32,[0,9]],
[.34,.75,[9,14,12,2]]]},{echo:[.19,.38],loud:.62}),kitten:ot("Kitten","Small mews that open and close, and a chirp when it is glad",73,(e,t,l,o,n,{env:s=be,g:r=1,shut:a,sung:i})=>[
e.chip(t,l,o,{w:e.TRI,env:s,vib:i?[5.5,.2]:[0,0],g:.9*r}),a?[]:e.chip(t+l*.15,l*.8,Array.isArray(o)?o.map(([c,f])=>[Math.max(0,(c-.15)/.8),f]):o,{w:e.throat(n,[[1150,420,1],[2600,700,
.55]],.4),vib:i?[5.5,.2]:[0,0],env:[[0,0],[.3,1],[.65,.7],[1,0]],g:.75*r})],{hello:[[0,.3,[0,6,1]]],happy:[[0,.09,[3,9],{shut:1}],[.1,.09,[5,11],{shut:1}],[.21,.26,[7,13,9]]],sad:[
[0,.62,[4,6,2,-5]]],scared:[[0,.1,[10,17]],[.1,.3,[17,19,12]]],yawn:[[0,.62,[-2,6,8,-4]],[.64,.12,[-3,-7],{shut:1,g:.6}]],hm:[[0,.22,[-5,-3,2],{shut:1}]],laugh:[[0,.08,[9,6]],[.11,
.08,[11,8]],[.22,.08,[9,6]],[.33,.08,[11,8]],[.44,.13,[8,3]]],angry:[[0,.16,[2,8]],[.17,.4,[8,5,-4]]],effort:[[0,.2,[-4,-1],{shut:1}],[.2,.18,[2,7,3]]],call:[[0,.26,[0,5,3]],[.32,.5,
[2,9,7,3]]]}),puppy:ot("Puppy","Short yaps and little whines, always a bit too eager",62,(e,t,l,o,n,{env:s=zo,g:r=1,sung:a,whine:i})=>[e.chip(t,l,o,{w:e.throat(n,[[720,260,1],[1500,
380,.7]],.4),env:i?be:s,vib:a?[5,.15]:i?[7,.2]:[0,0],g:r}),a||i?[]:Wo(e,t,Math.min(l,.05),3e3,.4*r)],{hello:[[0,.09,[2,9,0]],[.16,.12,[4,12,2]]],happy:[[0,.07,[5,12,4]],[.11,.07,[5,
12,4]],[.22,.07,[7,14,6]],[.33,.12,[9,16,7]]],sad:[[0,.34,[14,16,10],{whine:1}],[.38,.42,[12,13,5],{whine:1}]],scared:[[0,.08,[12,20,14]],[.1,.34,[19,21,13],{whine:1}]],yawn:[[0,.7,
[4,14,17,6],{whine:1}],[.74,.07,[2,-3],{g:.6}]],hm:[[0,.24,[2,0,7],{whine:1}]],laugh:[[0,.05,[6,2],{g:.8}],[.09,.05,[8,4]],[.18,.05,[6,2],{g:.8}],[.27,.05,[8,4]],[.36,.05,[6,2],{g:.8}],
[.45,.09,[9,3]]],angry:[[0,.22,[-9,-7,-8],{g:.7}],[.26,.11,[-2,5,-4]],[.42,.13,[-1,6,-5]]],effort:[[0,.24,[-5,-3,3],{g:.7}],[.27,.08,[3,10,2]]],call:[[0,.1,[2,10,1]],[.15,.1,[2,10,
1]],[.42,.32,[5,13,11,3],{env:be}]]}),frog:ot("Frog","Round croaks in two halves, the second one always higher",50,(e,t,l,o,n,{env:s=zo,g:r=1,sung:a})=>[e.chip(t,l,o,{w:e.throat(n,
[[430,150,1],[1250,260,.75]],.45),arp:a?[1]:[1,1.07],pace:2,env:s,vib:a?[5,.15]:[0,0],g:r}),e.chip(t,l,o,{w:e.TRI,env:s,g:.7*r})],{hello:[[0,.1,[0,5]],[.13,.15,[7,14]]],happy:[[0,.08,
[2,7]],[.1,.1,[9,16]],[.25,.08,[4,9]],[.35,.14,[11,19]]],sad:[[0,.26,[5,7,2]],[.3,.5,[3,4,-4],{env:be}]],scared:[[0,.07,[12,20]],[.08,.07,[14,22]],[.17,.18,[16,24,19]]],yawn:[[0,.85,
[-2,7,11,0,-6],{env:be}]],hm:[[0,.1,[0,-2]],[.13,.16,[0,4]]],laugh:[[0,.08,[7,12]],[.12,.08,[5,10]],[.24,.08,[7,12]],[.36,.08,[5,10]],[.48,.14,[3,8]]],angry:[[0,.14,[2,-3]],[.17,.34,
[6,7,-5]]],effort:[[0,.3,[-3,0,6],{env:be}],[.32,.12,[12,19]]],call:[[0,.11,[0,5]],[.14,.2,[7,14]],[.48,.11,[0,5]],[.62,.3,[7,15,13]]]},{loud:.68}),monster:ot("Little monster","Dee\
p grumbles from something that would like to be bigger",43,(e,t,l,o,n,{env:s=be,g:r=1,sung:a})=>[e.chip(t,l,o,{w:e.throat(n,[[360,170,1],[820,260,.6]],.55),vib:a?[4.5,.15]:[11,.55],
env:s,g:r}),a?[]:Wo(e,t,l,Array.isArray(o)?o.map(([i,c])=>[i,c*9]):o*9,.16*r,s)],{hello:[[0,.2,[0,4]],[.22,.32,[7,9,2]]],happy:[[0,.13,[5,10]],[.15,.13,[7,12]],[.3,.34,[10,17,12]]],
sad:[[0,.8,[9,10,4,-1]]],scared:[[0,.12,[14,22]],[.13,.32,[22,24,15]]],yawn:[[0,1,[0,9,13,3,-4]]],hm:[[0,.36,[2,0,4]]],laugh:[[0,.13,[5,1]],[.17,.13,[7,3]],[.34,.13,[5,1]],[.51,.26,
[4,-3]]],angry:[[0,.75,[2,8,7,-4],{g:1.2}]],effort:[[0,.4,[-2,0,7]],[.42,.12,[5,0]]],call:[[0,.24,[2,9]],[.26,.62,[9,12,10,1]]]},{loud:.75}),slime:ot("Slime","Wet little bubbles th\
at pop at the end of every word",60,(e,t,l,o,n,{env:s=zo,g:r=1,sung:a})=>[e.chip(t,l,o,{w:e.table(i=>Math.sin(6.2832*i)+.35*Math.sin(12.566*i)),vib:a?[7,.3]:[16,.7],env:s,g:r}),e.chip(
t+l*.8,.045,[[0,n*1.5],[1,n*4]],{w:e.TRI,env:e.DOWN,g:(a?.25:.7)*r})],{hello:[[0,.12,[0,9]],[.18,.16,[4,14]]],happy:[[0,.08,[2,10]],[.12,.08,[5,13]],[.24,.08,[8,16]],[.36,.14,[11,21]]],
sad:[[0,.3,[7,3]],[.36,.44,[4,-7]]],scared:[[0,.06,[10,20]],[.08,.06,[12,22]],[.16,.06,[10,20]],[.24,.16,[14,26]]],yawn:[[0,.8,[-5,5,9,-9],{env:be}]],hm:[[0,.24,[-2,-6,1]]],laugh:[
[0,.07,[12,7]],[.11,.07,[10,5]],[.22,.07,[12,7]],[.33,.07,[10,5]],[.44,.12,[7,14]]],angry:[[0,.13,[3,-8]],[.16,.13,[4,-7]],[.33,.28,[5,-12]]],effort:[[0,.36,[-10,-7,4],{env:be}],[.42,
.08,[4,14]]],call:[[0,.2,[0,12]],[.3,.2,[0,12]],[.6,.32,[3,15,10]]]}),fairy:ot("Fairy","Tiny bells, a word is a handful of them",79,(e,t,l,o,n,{env:s=e.FADE,g:r=1,sung:a})=>[e.chip(
t,a?l:Math.max(l,.22),o,{w:e.TRI,env:s,g:r}),e.chip(t,Math.min(l,.16),Array.isArray(o)?o.map(([i,c])=>[i,c*3]):o*3,{w:e.TRI,env:e.FADE,g:.32*r})],{hello:[[0,.2,0],[.09,.2,4],[.18,.36,
9]],happy:[[0,.16,0],[.06,.16,4],[.12,.16,7],[.18,.16,12],[.3,.16,9],[.36,.4,16]],sad:[[0,.3,5],[.2,.3,3],[.42,.5,-4]],scared:[[0,.1,12],[.05,.1,13],[.1,.1,12],[.15,.1,13],[.2,.1,15],
[.25,.26,[18,21]]],yawn:[[0,.7,[0,5,7,-5],{env:be}],[.62,.3,-7,{g:.5}]],hm:[[0,.2,-3],[.14,.3,2]],laugh:[[0,.12,14],[.08,.12,11],[.16,.12,14],[.24,.12,9],[.32,.12,11],[.4,.28,7]],angry:[
[0,.14,-4],[.01,.14,2],[.16,.14,-4],[.17,.14,2],[.32,.3,[-5,-10]]],effort:[[0,.3,[-8,-5,2],{env:be}],[.3,.12,7],[.36,.26,14]],call:[[0,.3,7],[.16,.34,12],[.44,.3,7],[.6,.44,12]]},{
echo:[.12,.3],loud:.55}),elder:ot("Old one","Mumbles through a long beard, and has seen it all before",46,(e,t,l,o,n,{env:s=be,g:r=1,sung:a,ah:i})=>e.chip(t,l,o,{w:e.throat(n,i?[[640,
170,1],[1080,220,.7]]:[[300,110,1],[2100,420,.22]],.5),vib:a?[5,.2]:[4,.2],env:s,g:r}),{hello:[[0,.16,[2,0]],[.18,.13,[3,5],{ah:1}],[.33,.34,[5,3,-2],{ah:1}]],happy:[[0,.16,[3,7],{
ah:1}],[.19,.12,[5,4]],[.33,.4,[7,12,7],{ah:1}]],sad:[[0,.3,[3,2]],[.34,.62,[4,0,-5],{ah:1}]],scared:[[0,.09,[7,10],{ah:1}],[.12,.09,[8,11],{ah:1}],[.24,.32,[12,17,14],{ah:1}]],yawn:[
[0,.8,[0,7,10,2,-5],{ah:1}],[.84,.24,[-3,-6]]],hm:[[0,.2,[0,-1]],[.24,.3,[2,5,1]]],laugh:[[0,.1,[7,4],{ah:1}],[.15,.1,[6,3],{ah:1}],[.3,.1,[5,2],{ah:1}],[.45,.24,[4,-2]]],angry:[[0,
.12,[4,3],{ah:1}],[.14,.1,[4,3]],[.26,.42,[7,9,-1],{ah:1}]],effort:[[0,.44,[-2,0,4]],[.46,.2,[5,-1],{ah:1}]],call:[[0,.24,[3,4]],[.27,.66,[9,10,6,4],{ah:1}]]},{loud:.75}),whistler:ot(
"Whistler","Whistles instead of talking, and every word is a small tune",77,(e,t,l,o,n,{env:s=be,g:r=1,sung:a})=>[e.chip(t,l,o,{w:e.table(i=>Math.sin(6.2832*i)),vib:l>.2||a?[6,.25]:
[0,0],env:s,g:r}),Wo(e,t,l,9e3,.05*r,s)],{hello:[[0,.14,[-2,0]],[.16,.3,[2,9,7]]],happy:[[0,.09,[0,4]],[.1,.09,[4,7]],[.2,.09,12],[.31,.32,[9,16,12]]],sad:[[0,.28,[4,3]],[.3,.6,[3,
2,-5]]],scared:[[0,.07,[9,14]],[.08,.07,[9,14]],[.16,.07,[9,14]],[.24,.24,[12,19]]],yawn:[[0,.9,[-5,2,7,2,-8]]],hm:[[0,.16,[-3,-5]],[.18,.2,[-3,2]]],laugh:[[0,.07,[12,9]],[.09,.07,
[9,7]],[.18,.07,[12,9]],[.27,.07,[9,7]],[.36,.2,[7,0]]],angry:[[0,.1,[5,0]],[.12,.1,[5,0]],[.25,.32,[7,8,-5]]],effort:[[0,.34,[-7,-5,0]],[.36,.14,[4,12]]],call:[[0,.3,[-5,7]],[.34,
.5,[7,0,12]]]},{loud:.55})};var bs=1,al={file:8*1024*1024,unpacked:24*1024*1024,files:40,side:8192,area:16e6,cell:128,frames:400,steps:400,deep:6},Fl={idle:"Standing there",quiet:"Standing there while you typ\
e or in quiet mode",moment:"Something small it does by itself now and then",thinking:"A chat is thinking",writing:"A chat is writing",tool:"A chat uses a tool",subagents:"Helpers a\
re at work",calling:"Calls its helpers",thanks:"Thanks somebody",compacting:"A chat tidies up what it knows",waiting:"A chat needs you",done:"An answer is finished",failed:"Somethi\
ng went wrong",asleep:"Sleeping",waking:"Waking up",tap:"You clicked it",tickle:"You clicked it many times",drag:"You carry it",shaken:"You hold it and shake it. Without it: drag, \
only faster",woozy:"It is dizzy from that. Without it: failed",air:"Falling or jumping",land:"Its feet touch the ground",kick:"Kicks or throws something",hungry:"Dreams of food",full:"\
Has eaten well",growing:"A new level",hello:"Has just arrived",meet:"Says hello to one of the others",give:"Puts down what it brought",coin:"Has found a coin",party:"Dances with th\
e others",scared:"Gets a fright",sing:"Sings along with the others",music:"Plays its instrument. Without it: stands there with the one it `plays`",nod:"Listens to music and nods al\
ong, eight beats in four seconds",listen:"Takes out what it hears its music with. Without it: only nods along",mind:"You are typing: sits quietly and looks down at your text",types:"\
You are typing for a while: takes something out and types along",well:"You have stopped after typing for a while: a small nod",ready:"Waits with its instrument until it is its turn",
faint:"Falls over and stays there",revive:"Gets up again",leap:"Crouches and jumps",hero:"Strikes a pose",slip:"Slips on ice",shout:"Makes a noise",snubbed:"Is offended",take:"Take\
s something in its hand",peek:"Looks in from the side of the page",over:"Looks over the edge in quiet hours. Without it: stands there, only lower",bedtime:"Goes to bed",goodbye:"Le\
aves for good",takeoff:"Runs up before it flies",snowy:"Something it only does in winter",wet:"Somebody poured water on it",catch:"Stands in goal, or catches something",robbed:"Som\
ebody took its thing",pour:"Pours water on somebody from above, for `soak`",block:"Stands in the way with its arms out, for `block`",snip:"Cuts or pulls a cable, for `unplug`"};var ys={hop:"Little jumps",nod:"Rocks from side to side",shake:"Trembles",squash:"Squashed and back",droop:"Sinks into itself",fall:"Falls over",getup:"Gets up from lying there",grow:"\
Swells up and back",lean:"Leans forward and back",spin:"Turns a somersault",duck:"Makes itself flat",doze:"Breathes slowly",munch:"Chews"},Z2=["gift","flower","egg","cookie","apple",
"heart","star","note","drop","snowball"],X1={step:"A foot comes down",patter:"Little feet, quickly",gallop:"A few heavy steps",hop:"Jumps off",boing:"Bounces",thump:"Something heav\
y lands",knock:"Knocks",pop:"Pops up or out",whoosh:"Something quick goes by",flap:"Wings",slide:"Slides or drops, whistling",gulp:"Swallows",slurp:"Drinks",tummy:"An empty stomach",
snore:"Asleep",giggle:"Giggles in its own voice",squeak:"Squeaks in its own voice",splash:"Water",drip:"One drop",bubbles:"Under water",waves:"The sea",wind:"Wind",rustle:"Leaves o\
r paper",page:"Turns a page",scribble:"Writes by hand",key:"One key",keys:"Typing",tick:"A clock",camera:"Takes a picture",bell:"A small bell",gong:"A large one",clink:"Glass",clang:"\
Metal",twinkle:"Something magic",coin:"A coin",levelup:"A new level",fanfare:"Ta-da, on trumpets",tada:"Look at that",lose:"Didn’t work",aww:"What a pity",crowd:"People cheer",boo:"\
People don’t",whistle:"Whistles after somebody",drum:"A few beats",drumroll:"What is it going to be?",crack:"Something breaks",crumble:"And falls apart",boom:"An explosion",fire:"\
Fire",crackle:"A small one",laser:"Pew",saber:"A sword made of light",ufo:"Not from here",engine:"An engine",whirr:"A small motor",horn:"A car",creak:"An old door",scrape:"Somethin\
g is pushed along",splat:"Something soft hits a wall",snow:"Steps in the snow",ice:"Skates",buzz:"A bee, humming",moo:"A cow",baa:"A sheep"},Bo=["heroic","funk","techno","surfrock",
"riff","waltz","ditty","west","lullaby","suspense","organ","strings","spy","march","monster","shanty","banana","disco","lofi","romance","savanna","montage","temple","bossa","news",
"musicbox","toccata","opera","desert","magicshow","chase","arcade","accordion","dojo","space","tiptoe","choir","island","ragtime","snowtune","showdown"],Q2={them:"Beside the other \
one","on-them":"On top of the other one","past-them":"On the other side of the other one",me:"Beside your mascot, for who: them","on-me":"On top of your mascot","past-me":"On the o\
ther side of your mascot",start:"Where it was at the beginning",left:"The left end",right:"The right end",middle:"The middle"},H0=(e,t,l)=>void e.problems.push({at:t,text:l,level:"\
error"}),Z1=(e,t,l)=>void e.problems.push({at:t,text:l,level:"tip"}),re=e=>{let t=JSON.stringify(e)??String(e);return t.length>40?t.slice(0,39)+"…":t},Q1=e=>e.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g,
" ").trim(),Te=(e=80,t=1)=>({check:(l,o,n)=>{if(typeof l!="string")return H0(n,o,`should be a text in quotes, not ${re(l)}`);let s=Q1(l);return s.length<t?H0(n,o,"is empty"):(s.length>
e&&Z1(n,o,`is longer than ${e} letters, the rest is cut off`),s.slice(0,e))},schema:()=>({type:"string",maxLength:e}),says:`text, up to ${e} letters`}),me=(e,t,l=!1)=>({check:(o,n,s)=>typeof o!=
"number"||!Number.isFinite(o)?H0(s,n,`should be a number, not ${re(o)}`):o<e||o>t?H0(s,n,`is ${o}, but has to be from ${e} to ${t}`):l&&!Number.isInteger(o)?H0(s,n,`is ${o}, but ha\
s to be a whole number`):o,schema:()=>({type:l?"integer":"number",minimum:e,maximum:t}),says:`${l?"whole number":"number"} from ${e} to ${t}`}),z0=(e,t)=>me(e,t,!0),nt={check:(e,t,l)=>typeof e==
"boolean"?e:H0(l,t,`should be true or false, not ${re(e)}`),schema:()=>({type:"boolean"}),says:"true or false"},Co={check:(e,t,l)=>typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():
H0(l,t,`should be a colour like "#ffd45e", not ${re(e)}`),schema:()=>({type:"string",pattern:"^#[0-9a-fA-F]{6}$"}),says:'colour like "#ffd45e"'},e4=/^[a-z][a-z0-9-]{0,30}$/,Fo=e=>typeof e==
"string"&&e4.test(e)&&!(e in{}),mt={check:(e,t,l)=>Fo(e)?e:H0(l,t,`should be a short name in small letters, digits and dashes, like "big-hat", not ${re(e)}`),schema:()=>({type:"str\
ing",pattern:e4.source}),says:"short name: small letters, digits, dashes"};function ec(e,t){let l=(r,a)=>{let i=Array.from({length:a.length+1},(c,f)=>f);for(let c=1;c<=r.length;c++){
let f=[c];for(let h=1;h<=a.length;h++)f[h]=Math.min(i[h]+1,f[h-1]+1,i[h-1]+(r[c-1]===a[h-1]?0:1));i=f}return i[a.length]},o=String(e).slice(0,40),[n,s]=t.filter(r=>typeof r=="strin\
g").map(r=>[r,l(o,r)]).sort((r,a)=>r[1]-a[1])[0]||[];return s<=Math.max(1,Math.floor(o.length/3))?n:""}var Ms=(e,t)=>{let l=ec(e,t);return l?`. Did you mean "${l}"?`:""},F0=(e,t="")=>({
check:(l,o,n)=>typeof l=="string"&&e.includes(l)?l:H0(n,o,`can't be ${re(l)}${Ms(l,e)||(e.length>30?". The guide has a list of them":`. It has to be one of: ${e.join(", ")}`)}`),schema:()=>({
enum:e}),says:t||e.map(l=>`\`${l}\``).join(" ")}),oe=(e,t,l=0)=>({check:(o,n,s)=>Array.isArray(o)?(o.length>t&&H0(s,n,`has ${o.length} entries, ${t} is the most`),o.length<l?H0(s,n,
`needs at least ${l}`):o.slice(0,t).map((r,a)=>e.check(r,`${n}[${a}]`,s)).filter(r=>r!==void 0)):H0(s,n,`should be a list in [ ], not ${re(o)}`),of:[e],schema:()=>({type:"array",items:e.
schema(),maxItems:t,...l&&{minItems:l}}),says:`list of: ${e.says}`}),rl=(e,t,l)=>({check:(o,n,s)=>{if(!Array.isArray(o)||o.length!==e)return H0(s,n,`should be ${l}, not ${re(o)}`);
let r=o.map((a,i)=>t.check(a,`${n}[${i}]`,s));return r.includes(void 0)?void 0:r},schema:()=>({type:"array",items:t.schema(),minItems:e,maxItems:e}),says:l}),Dl=(e,t,l=mt)=>({check:(o,n,s)=>{
if(!o||typeof o!="object"||Array.isArray(o))return H0(s,n,`should be names and values in { }, not ${re(o)}`);let r=Object.keys(o),a=Object.create(null);r.length>t&&H0(s,n,`has ${r.
length} entries, ${t} is the most`);for(let i of r.slice(0,t)){if(l.check(i,`${n}.${i}`,s)===void 0)continue;let c=e.check(o[i],`${n}.${i}`,s);c!==void 0&&(a[i]=c)}return a},of:[e],
schema:()=>({type:"object",additionalProperties:e.schema()}),says:`names, each with: ${e.says}`}),le=(e,t)=>({fields:e,check:(l,o,n)=>{if(!l||typeof l!="object"||Array.isArray(l))return H0(
n,o,`should be ${t||"fields"} in { }, not ${re(l)}`);let s={},r=o?o+".":"";for(let a of Object.keys(l))!Object.hasOwn(e,a)&&a!=="$schema"&&!a.startsWith("//")&&Z1(n,r+Q1(a).slice(0,
40),`is not a field here, so it does nothing${Ms(a,Object.keys(e))}`);for(let[a,[i,,c]]of Object.entries(e)){if(!Object.hasOwn(l,a)){c&&H0(n,r+a,"is missing");continue}let f=i.check(
l[a],r+a,n);f!==void 0&&(s[a]=f)}return s},schema:()=>({type:"object",properties:Object.fromEntries(Object.entries(e).map(([l,[o,n]])=>[l,{...o.schema(),description:n.replace(/`/g,
"")}])),required:Object.keys(e).filter(l=>e[l][2]),additionalProperties:!1,patternProperties:{"^//":{}}}),says:t||"fields"}),Dt=(...e)=>({check:(t,l,o)=>{let n=e.find(([s])=>s(t));
return n?n[1].check(t,l,o):H0(o,l,`should be ${e.map(s=>s[1].says).join(", or ")}, not ${re(t)}`)},of:e.map(t=>t[1]),schema:()=>({anyOf:e.map(t=>t[1].schema())}),says:e.map(t=>t[1].
says).join(", or ")}),t4=e=>typeof e=="string",l4=e=>typeof e=="number",Ro=e=>e===!1,Po={check:()=>!1,schema:()=>({const:!1}),says:"false"},st={check:(e,t,l)=>{if(!Array.isArray(e))
return H0(l,t,`should be a list of steps in [ ], not ${re(e)}`);if((l.deep=(l.deep||0)+1)>al.deep)return l.deep--,H0(l,t,`is ${al.deep+1} lists deep, ${al.deep} is the most`);let o=[];
return e.slice(0,100).forEach((n,s)=>{let r=`${t}[${s}]`;if(!n||typeof n!="object"||Array.isArray(n))return H0(l,r,'should be a step like { "do": "wait", "ms": 500 }');if(typeof n.
do!="string"||!Object.hasOwn(Do,n.do))return H0(l,`${r}.do`,`can't be ${re(n.do)}${Ms(n.do,Object.keys(Do))||`. It has to be one of: ${Object.keys(Do).join(", ")}`}`);let{do:a,...i}=n,
c=Do[a].type.check(i,r,l);c&&o.push({do:a,...c})}),e.length>100&&H0(l,t,`has ${e.length} steps, 100 is the most`),l.deep--,o},schema:()=>({$ref:"#/$defs/steps"}),says:"list of step\
s"},$e=[F0(["me","them"]),"`them` is the other one in a scene. Without it, it is your mascot"],Lo=Dt([l4,me(-400,400)],[t4,F0(Object.keys(Q2))]),Cl={...mt,says:"name of a picture"},
Ho={...mt,says:"name of an animation or a state"},xs=[...nl,...Object.keys(X1)],tc=F0(xs,"a word of its voice or a noise"),ks=le({level:[z0(1,20),"From this level on"],mood:[F0(["f\
riends","rivals","neither"]),"How the two get along"],wears:[mt,"It has this outfit on"],here:[mt,"This mascot is out as well"],hour:[rl(2,z0(0,24),"two hours like [22, 6]"),"From \
this hour to that one, also over midnight"],season:[F0(Object.keys(jl)),"In this season"],room:[z0(0,2e3),"So many drawn pixels free in front of it"],chance:[me(0,1),"So often, 0.5\
 is every other time"]},"conditions"),Q0=(e,t)=>({about:e,type:le(t)}),Do={play:Q0("Plays an animation to its end",{what:[Ho,"One of your animations, or a state. The other one only\
 knows states",!0],or:[F0(Object.keys(Fl),"a state"),"For `them`: this instead when it has no such animation"],move:[F0(Object.keys(ys)),"Moves the drawing as well"],rate:[me(.25,4),
"How fast, 1 is normal"],times:[z0(1,20),"How often"],who:$e}),keep:Q0("Starts an animation and goes on with the next step while it plays",{what:[Ho,"As in `play`",!0],or:[F0(Object.
keys(Fl),"a state"),"As in `play`"],move:[F0(Object.keys(ys)),"Moves the drawing as well"],rate:[me(.25,4),"How fast, 1 is normal"],who:$e}),walk:Q0("Walks there",{to:[Lo,"A place,\
 or how many drawn pixels forward",!0],who:$e}),run:Q0("Runs there",{to:[Lo,"As in `walk`",!0],who:$e}),jump:Q0("Jumps, up and down again where it is, or to a place",{to:[Lo,"As in\
 `walk`"],high:[z0(4,160),"How high, in drawn pixels"],who:$e}),fly:Q0("Flies there. One that has no wings jumps",{to:[Lo,"As in `walk`",!0],who:$e}),leave:Q0("Goes out of sight by\
 the nearer side",{who:$e}),return:Q0("Comes back in",{who:$e}),turn:Q0("Turns round",{to:[F0(["them","me","left","right","round"]),"Which way it looks then",!0],who:$e}),wait:Q0("\
Waits",{ms:[z0(0,1e4),"Thousandths of a second",!0]}),say:Q0("Says something in a bubble",{text:[Dt([t4,Te(120)],[Array.isArray,oe(Te(120),20,1)]),"The words, or a list to take one\
 from",!0],ms:[z0(500,1e4),"How long it stays there"],who:$e}),burst:Q0("Little squares fly off",{colours:[oe(Co,12,1),"Which colours they have",!0],from:[F0(["head","middle","feet",
"front"]),"Where they come from"],count:[z0(1,40),"How many"],far:[z0(10,200),"How far they fly"],who:$e}),throw:Q0("Throws a picture",{picture:[Cl,"What it throws",!0],at:[F0(["th\
em","me","ahead","up"]),"Where to"],count:[z0(1,12),"How many, one after another"],who:$e}),show:Q0("Puts a picture there. It goes when the scene ends",{picture:[Cl,"What to show",
!0],at:[F0(["here","front","behind","above","left","right","middle"]),"Where"],ms:[z0(100,3e4),"How long it stays. Without it: to the end"],who:$e}),shake:Q0("The ground shakes",{force:[
z0(1,10),"How hard"]}),dark:Q0("Darkens the page behind them",{how:[me(0,.8),"0 is light again",!0]}),grow:Q0("Gets bigger or smaller. It is back to normal when the scene ends",{size:[
me(.4,2.5),"1 is normal",!0],ms:[z0(0,4e3),"How long that takes"],who:$e}),little:Q0("Little ones of its own come, do something and go again",{act:[F0(["happy","jumping","working",
"resting"]),"What they do"],count:[z0(1,5),"How many"],ms:[z0(500,15e3),"How long they stay"]}),sound:Q0("Makes a noise. Needs version 1.2.0 of the plugin, an older one refuses the\
 file. For what belongs to a drawing, use `sounds` of that animation",{what:[F0([...xs,...Bo],"a word of its voice, a noise or a tune"),"What is heard",!0],pitch:[me(.5,2),"Higher \
or lower, 1 is normal"],loud:[me(.1,1),"How loud. 0.8 without it"],who:$e}),everybody:Q0("All who are free join in",{what:[F0(["party","race","heroes","snow"]),"What they do",!0]}),
repeat:Q0("Does some steps several times",{times:[z0(1,20),"How often",!0],steps:[st,"What",!0]}),all:Q0("Does several steps at the same time",{steps:[st,"What",!0]}),"one-of":Q0("\
Takes one of several lists by chance",{lists:[oe(st,8,1),"The lists of steps",!0]}),if:Q0("Only when something is so",{is:[ks,"All of these",!0],then:[st,"What it does then",!0],else:[
st,"What it does otherwise"]})},ut=rl(2,me(-64,512),"two numbers like [24, 45]"),ps={check:(e,t,l)=>typeof e=="string"&&/^[\w][\w .()-]{0,60}\.(png|webp)$/i.test(e)?e:H0(l,t,`shoul\
d be the name of a .png or .webp beside mascot.json, not ${re(e)}`),schema:()=>({type:"string",pattern:"\\.(png|webp)$"}),says:"name of a .png or .webp"},lc=(e,t,l)=>/^(0|[1-9]\d{0,2})$/.
test(e)?e:H0(l,t,`should be the number of a picture like "3", the first one is "0", not ${re(e)}`),oc=le({row:[z0(0,200),"Which row of the sheet, the top one is 0"],from:[z0(0,200),
"The first column, when it isn’t 0"],frames:[Dt([l4,z0(1,60)],[Array.isArray,oe(z0(0,400),120,1)]),"How many pictures, or their columns in the order they play, like `[0, 1, 2, 1]\
`. Without it: all that are drawn in the row"],fps:[me(1,30),"Pictures per second. 8 without it"],times:[oe(z0(20,5e3),120,1),"How long each picture stays, in ms, instead of `fps`"],
once:[nt,"Ends on its last picture instead of starting over"],intro:[z0(0,60),"So many pictures at the start play only once, such as taking something out"],outro:[z0(0,60),"So many\
 at the end play only once, such as putting it away"],speed:[me(.05,12),"For walking: drawn pixels it moves per picture, so the feet don’t slide"],for:[oe(F0(Object.keys(Fl)),40),
"Moments it is used for, on top of the one it is named after"],name:[Te(40),"What it is called in lists"],head:[Dt([Ro,Po],[Array.isArray,oe(ut,120,1)]),"Where the head is in each \
picture, for hats. `false`: no hat here"],neck:[Dt([Ro,Po],[Array.isArray,oe(ut,120,1)]),"The same for what goes round the neck"],hand:[Dt([Ro,Po],[Array.isArray,oe(ut,120,1)]),"Th\
e same for what it holds"],sounds:[Dt([Ro,Po],[()=>!0,Dl(tc,60,{...z0(0,119),check:lc})]),'What is heard on which picture, the first one is 0: `{ "0": "step", "3": "happy" }`. With\
out it they are put where the mouth opens and the feet come down. `false`: silent']},"an animation"),St={id:[mt,"A name for the file",!0],name:[Te(40),"What people see",!0]},ws={rarity:[
F0(Object.keys(Vn)),"Costs coins: 1, 2, 3, 5 or 8 (6 and 10 for the last two where the snail post comes). Without it, it is there from the start"],season:[F0(Object.keys(jl)),"A pr\
esent once this season has begun"]},Y1={play:[Ho,"One animation, when that is all"],steps:[st,"Or several steps"]},sl=["anyone","everybody","one-that-flies","one-that-hangs","a-hea\
vy-one","a-light-one"],nc=["shock","soak","block","unplug"],V1={chase:"runs after somebody",wake:"wakes whoever sleeps",fish:"steals a fish",lullaby:"sings somebody to sleep",tower:"\
they stand on each other",campfire:"lights a fire, with an animation `campfire`",fountain:"plays in the water",bath:"takes a bath with somebody",ride:"gives them a ride",hat:"takes\
 a hat",shock:"rubs its feet and gives somebody a shock",soak:"pours water on somebody, with an animation `pour`",block:"stands in the way, with an animation `block`",unplug:"cuts \
a cable, with an animation `snip`"};var J1={done:"an answer is finished",failed:"something went wrong",thanks:"the helpers are done",tap:"you click it",tickle:"you click it many times",waking:"it wakes up",full:"it h\
as eaten well",hungry:"it is hungry",growing:"it reaches a new level",hello:"it has just arrived",idle:"nothing is going on",arrives:"somebody else arrives",secret:"it watches some\
body else’s easter egg"},sc={check:(e,t,l)=>{let o=gs.check(e,t,l);return o&&(o.count!==void 0&&o.of===void 0?H0(l,`${t}.of`,"is missing: how often?"):["count","secrets","secrets\
Of","level","days"].some(n=>o[n]!==void 0)?o:H0(l,t,"says nothing it could be reached with"))},schema:()=>gs.schema(),says:"what has to be reached",get fields(){return gs.fields}},
gs=le({count:[{check:(e,t,l)=>typeof e=="string"&&/^[a-z]{2,12}(:[a-z][a-z0-9-]{0,30})?$/.test(e)?e:H0(l,t,`should be a counter like "tap" or "feed:apple", not ${re(e)}`),schema:()=>({
type:"string"}),says:"counter"},"`tap` `feed` `play` `wake` `done` `party` `won` `friend`, or `feed:<food>` `item:<thing>` `wear:<outfit>` `anim:<animation>`"],of:[z0(1,1e4),"How o\
ften"],secrets:[z0(1,60),"So many easter eggs found"],secretsOf:[oe(mt,60,1),"These easter eggs found"],level:[z0(2,20),"This level"],days:[z0(2,365),"So many days in a row"]});var gh=le({format:[z0(1,99),`The version of this format: ${bs}`,!0],id:[mt,"A name nobody else has. Progress is kept under it, so don’t change it later",!0],name:[Te(24),"What it\
 is called",!0],about:[Te(120),"One line about it"],by:[Te(60),"Who made it"],sheet:[le({file:[ps,"The picture with all animations",!0],cell:[rl(2,z0(8,512),"width and height like \
[48, 48]"),"Size of one picture in the sheet"],shrink:[z0(1,8),"For large drawings: 3 makes one pixel out of 3 by 3"],aseprite:[{check:(e,t,l)=>typeof e=="string"&&/^[\w][\w .()-]{0,60}\.json$/i.
test(e)?e:H0(l,t,`should be the name of a .json, not ${re(e)}`),schema:()=>({type:"string",pattern:"\\.json$"}),says:"name of a .json"},"The JSON that Aseprite exported with it. Ev\
ery tag is an animation then, and `cell` and `row` aren’t needed"]},"the sheet"),"Where the drawings are",!0],feet:[ut,"Where it touches the ground, seen from the top left of a p\
icture. Found by itself without it"],body:[rl(2,z0(4,512),"width and height like [36, 38]"),"How large the part is you can press. Found by itself without it"],faces:[F0(["right","l\
eft"]),"Which way it looks in the drawings. `right` without it"],points:[le({head:[ut,"Where hats sit: the middle of the top of the head"],neck:[ut,"Where scarves sit"],hand:[ut,"W\
here it holds things"],mouth:[ut,"Where food goes"]},"points"),"Places on the first standing picture. They move along with it; an animation can say it more exactly"],animations:[Dl(
oc,80),"By name. `idle` and `walk` are needed",!0],pictures:[Dl(le({file:[ps,"Another file. Without it, the sheet"],at:[rl(4,z0(0,8192),"left, top, width, height"),"Which part of i\
t"]},"a picture"),80),`Small pictures for things, food and outfits. Always there: ${Z2.join(", ")}`],sound:[le({voice:[F0([...Object.keys(Ll),"none"]),`How it talks: ${Object.entries(
Ll).map(([e,t])=>`\`${e}\` ${t.about[0].toLowerCase()}${t.about.slice(1)}`).join("; ")}; \`none\` only makes noises. Without it, it gets one of them`],pitch:[me(-12,12),"Half tones\
 higher, or lower with a minus. 12 is twice as high"],speed:[me(.6,1.7),"How fast it talks, 1 is normal"],plays:[F0([...Xn,"voice"]),"Its instrument when they are a band. `micropho\
ne`: it is the singer. `voice` without it: it hums along"],enters:[F0(Bo),"The tune when it walks in and steals the show"]},"its sound"),"What it sounds like. People switch sounds \
on in the settings"],nature:[le({weight:[F0(["light","heavy","very-heavy"]),"What a heavy one lands on shakes, and the others go up in the air"],flies:[nt,"Has wings. Needs an anim\
ation `fly`"],hangs:[nt,"Can hang from the top of the page, upside down"],sinks:[nt,"Stays at the bottom when the page is under water"],chased:[F0(["run","ignore","hide","hit-back"]),
"What it does when somebody chases it"],steals:[me(0,1),"How often it walks off with somebody else’s thing"],starts:[Dl(z0(0,5),16,F0(Object.keys(V1),"a game")),`What it likes to\
 start with the others, 1 to 5: ${Object.entries(V1).map(([e,t])=>`\`${e}\` ${t}`).join(", ")}. ${nc.map(e=>`\`${e}\``).join(", ")} need version 1.2.0 of the plugin`]},"its nature"),
"What it is like"],looks:[le({eyes:[oe(rl(4,z0(0,512),"left, top, width, height"),6,1),"Boxes round its eyes on the first standing picture, a little larger than the eyes. What is i\
nside moves towards the pointer"],ahead:[Te(40),"An animation for when the pointer is in front of it, instead of moving the eyes"],up:[Te(40),"The same for above it"],down:[Te(40),
"The same for below it"],behind:[Te(40),"The same for behind it. It doesn’t turn round for the pointer"],quick:[z0(1,5),"How quick it is about it: 1 is slow, 5 is quick, 3 withou\
t it"],off:[nt,"It doesn’t care about the pointer"]},"how it looks"),"How it looks at the pointer while it has nothing to do. Without it, it leans over a little. Needs version 1.\
2.0 of the plugin for more"],things:[oe(le({...St,picture:[Cl,"What it looks like",!0],use:[Ho,"The animation when somebody clicks it"],steps:[st,"Or several steps"],gives:[F0(["sn\
ack","friend"]),"You get a snack, or a little one comes out"],says:[nt,"It says one of its `sayings`"]}),16),"What it brings you. Without any: a present, a flower and an egg"],foods:[
oe(le({...St,picture:[Cl,"What it looks like",!0],...ws}),16),"What it eats. Without any: a cookie and an apple"],outfits:[oe(le({...St,on:[F0(["head","neck","hand","full"]),"Where\
 it goes. One of each can be on at once, `full` goes alone",!0],picture:[Cl,"The hat, scarf or stick"],pin:[ut,"The spot of that picture which sits on the head, neck or hand"],behind:[
nt,"Behind the body, such as a cape"],hero:[nt,"Its costume when they are heroes"],sheet:[ps,"For `full`: the whole sheet again in other clothes, laid out the same"],auto:[nt,"`fal\
se`: it doesn’t put this on by itself in its season"],...ws}),40),"Clothes"],colours:[oe(le({...St,swatch:[Co,"The dot in the list",!0],swap:[Dl(Co,64,Co),"Colours of the drawing\
 and what they turn into",!0],...ws}),24),"Other colours for it"],sayings:[oe(Te(120),60),"For things with `says`"],secrets:[oe(le({...St,hint:[Te(100),"What people read before the\
y have found it",!0],...Y1,on:[F0(["wall","space"]),"Found by throwing it at the side of the window, or up out of it"],level:[z0(1,20),"From this level on"],wear:[mt,"Only with thi\
s outfit on"],others:[F0(["scared","laugh","dance"]),"How the others take it. They watch without it"],stolen:[le({by:[{check:(e,t,l)=>sl.includes(e)&&e!=="everybody"||Fo(e)?e:H0(l,
t,`should be ${sl.filter(o=>o!=="everybody").join(", ")}, or the name of a mascot, not ${re(e)}`),schema:()=>({type:"string"}),says:`${sl.filter(e=>e!=="everybody").map(e=>`\`${e}\``).
join(" ")}, or the id of a mascot`},"Who can. `anyone` without it"],often:[me(0,1),"How often somebody does, when somebody is there. 0.5 without it"],nice:[nt,"It doesn’t mind"],
steps:[st,"What happens instead. `them` is who steals it",!0]},"another ending"),"Another ending: somebody walks in and steals the show"]}),60),"Easter eggs: they happen by themsel\
ves now and then. Without any it gets three simple ones"],tricks:[oe(le({...St,...Y1}),24),"What people can ask it for, a button each"],when:[oe(le({on:[F0(Object.keys(J1)),`When: ${Object.
entries(J1).map(([e,t])=>`\`${e}\` ${t}`).join(", ")}`,!0],of:[{check:(e,t,l)=>typeof e=="string"&&/^[a-z][a-z0-9-]{0,30}(:[a-z][a-z0-9-]{0,30})?$/.test(e)?e:H0(l,t,`should be a ma\
scot like "gus", or one of its easter eggs like "gus:flood", not ${re(e)}`),schema:()=>({type:"string"}),says:"mascot, or `mascot:easter-egg`"},"For `arrives` and `secret`: only wi\
th this one"],often:[me(0,1),"How often, 0.5 is every other time. Always without it"],if:[ks,"Only when all of this is so"],steps:[st,"What it does",!0]}),40),"How it reacts to wha\
t happens"],together:[oe(le({...St,with:[{check:(e,t,l)=>sl.includes(e)||Fo(e)?e:H0(l,t,`should be one of ${sl.join(", ")}, or the name of a mascot, not ${re(e)}`),schema:()=>({type:"\
string"}),says:`${sl.map(e=>`\`${e}\``).join(" ")}, or the id of a mascot`},"Who with. `anyone` without it"],only:[F0(["friends","rivals"]),"Only with those"],starts:[F0(["me","the\
m"]),"`them`: the others walk up and start it, such as using something it offers"],often:[z0(1,5),"How much it likes to. 2 without it"],mood:[z0(-4,4),"What it does to how they get\
 along: more than 0 makes friends"],if:[ks,"Only when all of this is so"],steps:[st,"What happens",!0]}),30),"Scenes with the others"],achievements:[oe(le({...St,how:[Te(100),"How \
to get it",!0],when:[sc,"What has to be reached",!0]}),40),"On top of the ones everybody has. When it counts to 3, 5, 7, 10, 25, 50 or 100 and `how` says that number, it gets bronz\
e, silver and gold"]},"a mascot");var $h=Math.PI*2;var r3=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,"0"));var wc=/^(none|normal|auto|0px|)$/,Ct=(e,t=",")=>{let l=[""],o=0;for(let n of e)n==="("&&o++,n===")"&&o--,n===t&&!o?l.push(""):l[l.length-1]+=n;return l.map(n=>n.trim()).filter(Boolean)},
gc=/^(transparent|rgba\([^)]*,\s*0\)|rgb\([^)]*\/\s*0\))$/,o4=/^(rgba?\([^)]*\)|#[0-9a-f]+|[a-z]+)\s*(.*)$/i;function r4(e,t){let l=i=>Math.round(parseFloat(i)/t*100)/100,o=i=>i.endsWith(
"%")?i:l(i),n={};gc.test(e.backgroundColor)||(n.colour=e.backgroundColor);let s=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/.exec(e.backgroundImage||"");if(s){let i=Ct(s[3]),
c=o4.test(i[0])&&!/^(to|circle|ellipse|from|at)\b/.test(i[0])?"":i.shift();n.shade={kind:s[2],...s[1]&&{again:!0},...s[2]==="conic"&&{each:l((e.backgroundSize||"").split(" ")[0])||
4},...c&&{head:c},stops:i.map(f=>{let[,h,u]=o4.exec(f)||[0,f,""];return[h,...Ct(u," ").map(o)]})}}let r=/^polygon\((.*)\)$/.exec(e.clipPath||"");return r&&(n.cut=Ct(r[1]).map(i=>Ct(
i," ").map(o))),parseFloat(e.borderTopLeftRadius)>0&&(n.round=e.borderTopLeftRadius.endsWith("%")?e.borderTopLeftRadius:l(e.borderTopLeftRadius)),parseFloat(e.borderTopWidth)>0&&e.
borderTopStyle!=="none"&&(n.edge=[l(e.borderTopWidth),e.borderTopColor]),wc.test(e.boxShadow||"")||(n.shadows=Ct(e.boxShadow).map(i=>{let c=/ inset$/.test(i),[f,...h]=Ct(i.replace(
/ inset$/,"")," ");return{colour:f,inside:c,at:h.map(l)}})),e.mixBlendMode==="screen"&&(n.light=!0),Object.keys(n).some(i=>["colour","shade","edge","shadows"].includes(i))?n:null}var Ft=(e,t)=>typeof e==
"string"?parseFloat(e)/100*t:e;function n4(e,t){let l=e.flatMap(([o,...n])=>n.length?n.map(s=>[o,Ft(s,t)/t]):[[o,null]]);l[0][1]===null&&(l[0][1]=0),l.at(-1)[1]===null&&(l.at(-1)[1]=
1);for(let o=1;o<l.length;o++)if(l[o][1]===null){let n=l.findIndex((r,a)=>a>o&&r[1]!==null),s=l[o-1][1];l[o][1]=s+(l[n][1]-s)/(n-o+1)}return l}var s4=(e,t)=>{let l=0;for(let[o,n]of t)
e.addColorStop(l=Math.min(1,Math.max(l,n)),o);return e};function yc(e,t,l,{kind:o,head:n="",stops:s,again:r,each:a}){if(o==="conic"){let[m,p]=[s[0][0],s.at(-1)[0]],g=Math.max(1,Math.
round(a/2));for(let k=0;k<l;k+=g)for(let y=0;y<t;y+=g)e.fillStyle=(y/g+k/g)%2?m:p,e.fillRect(y,k,g,g);return}if(o==="radial"){let[m,p="50% 50%"]=n.split(/\s*at\s*/),[g,k=g]=Ct(m.replace(
/ellipse|circle/,"")," "),[y,O]=p.split(" ").map((_,v)=>Ft(_.endsWith("%")?_:parseFloat(_),[t,l][v])),A=g?Ft(g.endsWith("%")?g:parseFloat(g),t):t/2,x=k?Ft(k.endsWith("%")?k:parseFloat(
k),l):l/2;if(!(A>0)||!(x>0))return;e.save(),e.translate(y,O),e.scale(1,x/A),e.fillStyle=s4(e.createRadialGradient(0,0,0,0,0,A),n4(s,A)),e.fillRect(-y,-O*A/x,t,l*A/x),e.restore();return}
let i={"to top":0,"to right":90,"to bottom":180,"to left":270}[n]??(n?parseFloat(n):180),c=i*Math.PI/180,[f,h]=[Math.sin(c),-Math.cos(c)],u=Math.abs(t*f)+Math.abs(l*h),q=n4(s,u);if(r){
let m=q[0][1],p=q.at(-1)[1]-m;p>0&&(q=Array.from({length:Math.min(200,Math.ceil(1/p))},(g,k)=>q.map(([y,O])=>[y,O+k*p])).flat()),q=q.filter(([,g])=>g<=1)}e.fillStyle=s4(e.createLinearGradient(
t/2-f*u/2,l/2-h*u/2,t/2+f*u/2,l/2+h*u/2),q),e.fillRect(0,0,t,l)}function a4(e,t,l,o){if(!e.fill)return e.fillStyle=o.colour||"transparent",e.fillRect(0,0,t,l);let{colour:n,shade:s,
cut:r,round:a,edge:i,shadows:c=[],light:f}=o,h=a?Math.min(t/2,l/2,Ft(a,Math.min(t,l))):0,u=(q=0,m=0,p=0)=>{let g=new Path2D,k=[t-2*q,l-2*q];return k[0]>0&&k[1]>0&&(h?g.roundRect(q+
m,q+p,...k,Math.max(0,h-q)):g.rect(q+m,q+p,...k)),g};if(e.save(),f&&(e.globalCompositeOperation="screen"),r){e.beginPath();for(let[q,m]of r)e.lineTo(Ft(q,t),Ft(m,l));e.clip()}for(let q of c.
toReversed())if(!q.inside){let[m=0,p=0,,g=0]=q.at,k=new Path2D;k.addPath(u(-g,m,p)),k.addPath(u()),e.fillStyle=q.colour,e.fill(k,"evenodd")}e.save(),e.clip(u()),n&&(e.fillStyle=n,e.
fillRect(0,0,t,l)),s&&yc(e,t,l,s);for(let q of c.toReversed())if(q.inside){let[m=0,p=0,,g=0]=q.at,k=u();k.addPath(u(g,m,p)),e.fillStyle=q.colour,e.fill(k,"evenodd")}if(i){let q=u();
q.addPath(u(i[0])),e.fillStyle=i[1],e.fill(q,"evenodd")}e.restore(),e.restore()}var kc=(e,t)=>{let l=B.createElement("canvas");l.width=e,l.height=t;let o=l.getContext("2d");return o.imageSmoothingEnabled=!1,[l,o]};function il(e,t,l,o){for(let n of t){let[s,r,a,
i,c,f]=n.m;if(e.save(),e.globalAlpha=n.fade??1,n.within){let[h,u,q,m]=n.within.map(Math.round);e.beginPath(),e.rect(h+l,u+o,q-h,m-u),e.clip()}if(e.setTransform(s,r,a,i,c+l,f+o),n.pack||
n.px||n.sheet){let h=n.pack?.W??n.sheet?.width??n.w,u=n.pack?.H??n.sheet?.height??n.h,q=n.sheet||kc(1,1)[0];n.sheet||$t(q,h,u,n.pack?n.px||=n.pack.draw(...n.shown):n.px);let[m,p,g,
k]=n.clip||[0,0,h,u];g>m&&k>p&&e.drawImage(q,m,p,g-m,k-p,m,p,g-m,k-p)}else n.text?(e.font=`700 ${n.size}px system-ui, sans-serif`,e.textBaseline=n.mid?"middle":"top",n.mid?e.textAlign=
"center":(e.fillStyle="#2a2145",e.fillText(n.text,1,1)),e.fillStyle=n.colour,e.fillText(n.text,n.mid?n.wide/2:0,n.mid?n.tall/2:0)):n.look?a4(e,n.wide,n.tall,n.look):(e.fillStyle=n.
colour,e.fillRect(0,0,n.wide,n.tall));e.restore()}}var $s="Pixel Mascots",As="Pixel Mascots Small",E0="#2b2433",Os=`'${As}', system-ui, sans-serif`,q4=/[^\u0000-\u024f\u1e00-\u206f\u20ac]/,f4=14,bc=1400/75,i4=e=>[1,3,5].map(t=>parseInt(
e.slice(t,t+2),16)),K0=(e,t,l)=>"#"+i4(e).map((o,n)=>Math.round(o+(i4(t)[n]-o)*l).toString(16).padStart(2,"0")).join(""),Mc=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],Ht=(e,t)=>(Mc[(t&
3)*4+(e&3)]+.5)/16,Et=e=>()=>(e=Math.imul(e^e>>>15,2246822519)+2654435769|0,((e^e>>>13)>>>0)/4294967296);function _0(e,t){let l=B.createElement("canvas");l.width=e,l.height=t;let o=l.
getContext("2d",{willReadFrequently:!0});return o.imageSmoothingEnabled=!1,[l,o]}var E=(e,t,l,o,n=1,s=1)=>{e.fillStyle=t,e.fillRect(Math.round(l),Math.round(o),n,s)},Bt=(e,t,l,o)=>{
t?.dark&&(e.globalAlpha=t.dark,E(e,"#07060f",0,0,l,o),e.globalAlpha=1)},de=(e,t,l,o,n,s)=>{E(e,t,l,o,n,1),E(e,t,l,o+s-1,n,1),E(e,t,l,o,1,s),E(e,t,l+n-1,o,1,s)},pe=(e,t,l,o,n)=>t.forEach(
(s,r)=>[...s].forEach((a,i)=>a!=="."&&E(e,l[a],o+i,n+r))),Hl=new Map;function h4(e){if(Hl.has(e))return Hl.get(e);let t=8,l=`${bc*t}px '${$s}'`,[,o]=_0(1,1);o.font=l;let n=Math.ceil(
o.measureText(e).width/t)+4,s=28,r=20,[,a]=_0(n*t,s*t);a.font=l,a.fillText(e,t,r*t);let{data:i}=a.getImageData(0,0,n*t,s*t),[c,f]=_0(n,s),h=n,u=-1;for(let m=0;m<s;m++)for(let p=0;p<
n;p++)i[((m*t+t/2)*n*t+p*t+t/2)*4+3]>127&&(f.fillRect(p,m,1,1),h=Math.min(h,p),u=Math.max(u,p));let q={c,left:h,w:Math.max(0,u-h+1),base:r};return Hl.size>200&&Hl.clear(),Hl.set(e,
q),q}function Bl(e,t){let[,l]=_0(1,1);return l.font=`700 ${t}px ${Os}`,l.measureText(e).width}var cl=e=>q4.test(e)?Bl(e,f4):h4(e).w,xc={left:0,center:.5,right:1};function Oc(e,t,l,o,{
colour:n=E0,align:s="left",edge:r}={}){let a=h4(t),i=Math.round(l-a.w*xc[s])-a.left,[c,f]=_0(a.c.width,a.c.height),h=(u,q,m)=>{f.globalCompositeOperation="copy",f.drawImage(a.c,0,0),
f.globalCompositeOperation="source-in",f.fillStyle=u,f.fillRect(0,0,c.width,c.height),e.drawImage(c,i+q,Math.round(o)-a.base+m)};if(r)for(let u=-1;u<=1;u++)for(let q=-1;q<=2;q++)h(
r,u,q);h(n,0,0)}function c4(e,t,l){let o=e.split(" ");if(t<2||o.length<2)return[e];let n=null;for(let s=1;s<o.length;s++){let r=[o.slice(0,s).join(" "),o.slice(s).join(" ")],a=Math.
max(...r.map(l));(!n||a<n.most)&&(n={l:r,most:a})}return n.l}var Ne=class{constructor(t,l){[this.c,this.x]=_0(t,l),this.w=t,this.h=l,this.words=[]}small(t,l,o,{colour:n=E0,align:s="\
left",size:r=7.4,most:a,edge:i}={}){t&&this.words.push({text:t,x:l,y:o-.2,colour:n,align:s,size:r,most:a,edge:i})}title(t,l,o,{most:n=1/0,lines:s=2,align:r="left",step:a=16,...i}={}){
let f=[1,2].slice(0,s).map(u=>c4(t,u,cl)).find(u=>u.every(q=>cl(q)<=n));return f&&q4.test(t)?(f.forEach((u,q)=>this.small(u,l,o+q*a,{...i,align:r,size:f4})),f.length):f?(f.forEach(
(u,q)=>Oc(this.x,u,l,o+q*a,{...i,align:r})),f.length):(c4(t,2,u=>u.length).forEach((u,q)=>this.small(u,l,o-6+q*10,{...i,align:r,size:9.4,most:n})),2)}window(t,l,o,n){this.hole={x:t,
y:l,w:o.width,h:o.height,under:o,over:n}}};function Ss(e,t,l){e.textBaseline="alphabetic";for(let o of t){e.textAlign=o.align;let{size:n}=o;e.font=`700 ${n*l}px ${Os}`;let s=e.measureText(
o.text).width/l;o.most&&s>o.most&&(e.font=`700 ${(n*=o.most/s)*l}px ${Os}`),o.edge&&(e.strokeStyle=o.edge,e.lineWidth=2*l,e.lineJoin="round",e.strokeText(o.text,o.x*l,o.y*l)),e.fillStyle=
o.colour,e.fillText(o.text,o.x*l,o.y*l)}}function u4(e,t,l,o,n,s){let{hole:r}=e,[a,i]=s||_0(e.w*t,e.h*t);if(i.imageSmoothingEnabled=!1,i.drawImage(e.c,0,0,e.w*t,e.h*t),r){let c=_0(
r.w,r.h),f=t/(e.far||1);c[1].drawImage(r.under,0,0),Bt(c[1],l,r.w,r.h),l&&c[1].drawImage(l,o,n),r.over&&c[1].drawImage(r.over,0,0),i.imageSmoothingEnabled=f%1>0,i.drawImage(c[0],r.
x*t,r.y*t,r.w*f,r.h*f)}return Ss(i,e.words,t),[a,i]}var Ae={w:264,h:184,most:300},m4=160,$c=2500,Es=240;function Ac(e){if(!e.length)return null;let t=e.filter(l=>Math.abs(l.y-l.floor)<3);return t.length?Math.max(...t.map(l=>l.floor)):
Math.min(...e.map(l=>l.floor))}function vs(e,t){let l=Lt(e,t);if(!l)return null;let[o,n,s,r]=l.box,a=Ac(l.who)??r,i=Math.round(Math.max(a,r-6)),c=Math.round((o+s)/2-Ae.w/2),f=Math.
round(Math.min(i-m4,n-10)),h=Math.min(Ae.most,Math.max(Ae.h,i-f+Ae.h-m4));return{left:c,up:f,tall:h,who:l.who.map(u=>u.id),ground:i-f,box:[Math.max(0,o-c),Math.max(0,n-f),Math.min(
Ae.w,s-c),Math.min(h,r-f)].map(Math.round)}}function Uo(e,t,l){let o=e.flatMap(n=>n.stages||[]).filter(n=>t.who.includes(n.by));return o.find(n=>n.by===l)||o[0]}function Is(e,t,l){
let[o,n]=_0(Ae.w,t.tall),r=Lt(e,l)?.parts.filter(i=>!i.pet||t.who.includes(i.pet));r&&il(n,r,-t.left,-t.up),e.dark&&(o.dark=e.dark);let a=Uo([e],t,l)?.on;return a!==void 0&&(o.on=a),
o}var d4=(e,t,l)=>{let o=e.length/Math.max(1,t);return o<=1?e:e.filter((n,s)=>n===l||!s||Math.floor(s/o)!==Math.floor((s-1)/o)).slice(0,t)};function js(e,t,l=0){let{t:o,on:n}=e[t],
s=e.filter(c=>n?c.on?.run===n.run:Math.abs(c.t-o)<=$c),r=s.filter(c=>c.t<l),a=Math.min(r.length,Es/6),i=s.length<=Es?s:[...d4(r,a,e[t]),...d4(s.slice(r.length),Es-a,e[t])];return{l:i,
still:Math.max(0,i.indexOf(e[t]))}}var Ts=new Map,p4=(e,t)=>{let l=es(),o=`${l} ${JSON.stringify(t)}`;return Ts.has(o)||Ts.set(o,new Intl[e](l==="en"?"en-GB":l,t)),Ts.get(o)},Go=e=>p4("DateTimeFormat",e),Ko=e=>Go({day:"\
numeric",month:"long",year:"numeric"}).format(e),w4=e=>Go({month:"long",year:"numeric"}).format(new Date(e)),g4=e=>{let t=Go({weekday:"long"}).format(e);return t[0].toUpperCase()+t.
slice(1)},y4=e=>{let t=Go({month:"short"}).format(e).replace(".","").toUpperCase();return/^\d/.test(t)?t:t.slice(0,3)},k4=e=>p4("ListFormat",{type:"conjunction"}).format(e),Yo=e=>es()===
"de"?e:e.toLowerCase();var Sc=["winter","spring","summer","autumn"],Ul=e=>Sc[Math.floor((e.getMonth()+1)%12/3)],Ec=e=>e.getHours()<6||e.getHours()>20,b4=(e,t)=>({scene:e,season:Ul(t),dark:Ec(t)});function Je({
w:e,h:t,feet:l,ms:o=0,scene:n,season:s,dark:r,stage:a,on:i=1,aside:c=Math.round((e-Ae.w)/2)}){let[f,h]=_0(e,t);if(a){let q=Math.max(0,Math.min(e-1,c+a.x)),m=ft.stageOf(a.scene,e,t,
{feet:l,middle:a.flip?e-1-q:q,on:i,flip:a.flip}),[p,g]=_0(e,t);return g.putImageData(new l0(m.data,e,t),0,0),a.flip&&h.setTransform(-1,0,0,1,e,0),h.drawImage(p,0,0),h.setTransform(
1,0,0,1,0,0),f}let u=ft.cut(n,e,t,{feet:l,season:s,dark:r,f:Math.floor(o/1e3*ft.SPEED)});return h.putImageData(new l0(u.data,e,t),0,0),f}var Vo=e=>String(e).padStart(2,"0"),M4=e=>`${Vo(e.getDate())}/${Vo(e.getMonth()+1)}`,vc=e=>`${M4(e)}/${e.getFullYear()}`,Ic=e=>`${Vo(e.getHours())}:${Vo(e.getMinutes())}`,jc={selfie:"\
Selfie!",party:"The party",heroes:"Heroes",race:"The race",snow:"Snowball fight",chase:"After you!",wake:"Good morning!",fish:"My fish!",ice:"On the ice",lullaby:"The lullaby",tower:"\
The tower",campfire:"Around the fire",fountain:"The fountain",bath:"The hot bath",ride:"Hold on tight",hat:"Nice hat!",tongue:"Snack attack",revenge:"Getting even",peck:"Bird attac\
k",nest:"The new nest",spell:"A bit of magic",setfree:"Swim away!",morning:"Good morning!",hatjet:"Up it goes",hide:"Hide and seek",goal:"Goal!",copy:"Copycat",band:"The band",carol:"\
The carol",story:"A scary story",photo:"Say cheese!",yawn:"So sleepy",share:"For you",sit:"Side by side",huff:"Not talking",block:"No way past",unplug:"Lights out",soak:"A bit of r\
ain",shock:"Bzzt!",behind:"It wasn’t me",shove:"Move along",steal:"Mine now",listen:"Good music",housecall:"Come on in",squatter:"That is my nest!",court:"At court",dragon:"The k\
night and the dragon"},Tc=[[/^(honk|loud)/,"Honk!"],[/^(flap|stretch|preen)/,"A good stretch"],[/^(sleep|oneleg|bathnap|snore|nap|hang-sleep)/,"Fast asleep"],[/^yawn|^hang-yawn/,"S\
o sleepy"],[/^(eat|drink|crumb|toast|sip|snack|hang-snack)/,"Snack time"],[/^(run|flee|chase)/,"In a hurry"],[/^(walk|sneak)/,"Out for a walk"],[/^(fly|glide|takeoff|touchdown|hover)/,
"Up in the air"],[/^(dance|groove|party|rave)/,"Dancing"],[/^(sing|croon|carols|song|trumpet|marimba|guitar|tuba|drums|keys|squeeze)/,"Music!"],[/^(wave|hello|hey|wait-wave)/,"Hell\
o there"],[/^(hearts|nuzzle|tap-hearts|tap-nuzzle|hug)/,"Friends"],[/^(giggle|tickle)/,"That tickles!"],[/^(sneeze|hang-sneeze)/,"Achoo!"],[/^(coin)/,"A coin!"],[/^(ball|play-ball|hold)/,
"With the ball"],[/^(scared|wake-jump|fright)/,"Oh no!"],[/^(sulk|grumpy|tantrum)/,"In a mood"],[/^(jump|leap|roll)/,"Hop!"],[/^(hang)/,"Just hanging"],[/^(skate|slip|slide)/,"On t\
he ice"],[/^(fish)/,"Gone fishing"],[/^(bath|soak|spa|puddle|shower|rainy|bubbles)/,"Bath time"],[/^(read|story|recital)/,"A good book"],[/^(cold|snowman|flake|boots)/,"Brrr!"],[/^(campfire|marshmallow|tale)/,
"By the fire"]],x4=(e,t)=>e?.wear.filter(l=>t.split("+").includes(l.id)&&l!==e.wear[0])||[],vt=(e,t)=>x4(e,t).map(l=>Yo(l.name)).join(", ");function O4({m:e,at:t,store:l,now:o=new Date}){
let{on:n}=e,s=l.line||(m=>m),r=n?.by||t.who[0],a=e.crew.find(m=>m.id===r),i=l.pack(r),c=n?.kind==="egg"&&i?.secrets.find(m=>m.id===n.id),f=a?.wear||"",h=x4(i,f),u=[...new Set([...t.
who,r,...n?.with||[]])].filter(m=>t.who.includes(m)||l.pack(m)),q=c?"egg":u.length>1?"together":h.length?"season":"everyday";return{at:o.getTime(),kind:q,of:n?.id||a?.anim||"",by:r,
who:u,name:c?c.name:n?.kind==="group"?s(jc[n.id])||l.world.together.nameOf(n.id)||s("All together"):u.length>1?s("Side by side"):s(Tc.find(([m])=>m.test(a?.anim||""))?.[1])||r1("ju\
stOne",{name:l.nameOf(r)}),names:u.map(m=>l.nameOf(m)),wears:vt(i,f),said:e.said||"",back:l.scene(r).scene,...c&&{nr:[i.secrets.indexOf(c)+1,i.secrets.length]}}}function $4(e,t){let l=new Date(
e.at);return{kind:e.kind,name:e.name,who:k4(e.names),date:vc(l),day:M4(l),clock:Ic(l),wears:e.wears||t("nothing"),where:A4(e)?Nc(`stage_${e.stage.scene}`,t):t(`back_${Se(e).scene.split(
":")[0]}`),nr:e.nr?t("nrOf",{n:e.nr[0],all:e.nr[1]}):e.who.length>1?t("friendsN",{n:e.who.length}):""}}var Nc=(e,t)=>t(e)===e?t("stage_any"):t(e),A4=e=>ft.STAGES.includes(e.stage?.
scene)?e.stage:null,Se=e=>({...b4([e.back,ft.OWN[e.by]].find(t=>ft.SCENES.includes(t))||"meadow",new Date(e.at)),...A4(e)&&{stage:e.stage}});var Jl={};ll(Jl,{BLUE:()=>Vl,CREAM:()=>Yl,RED:()=>Xo,SIZES:()=>I4,around:()=>Zo,found:()=>Rc,guard:()=>T4,hash:()=>wt,meant:()=>Wc,mend:()=>N4,short:()=>j4,stripes:()=>Ws,written:()=>_4});var Xo=[214,64,60],Yl=[251,241,220],Vl=[58,98,190],_c=[Xo,Yl,Vl],dt=3,pt=6,Gl=4,zs=12,_s=8,E4=_s+2*Gl+zs,v4=1,I4=[[242,210],[316,252]],wt=e=>{let t=2166136261;for(let l of new TextEncoder().
encode(e))t=Math.imul(t^l,16777619)>>>0;return(t>>>16^t)&65535},Jo=e=>[e>>8,e&255],j4=e=>{let t="";for(let l of String(e||"").trim()){if(new TextEncoder().encode(t+l).length>zs)break;
t+=l}return t.trim()},gt=new Uint8Array(512),Kl=new Uint8Array(256);for(let e=0,t=1;e<255;e++)gt[e]=gt[e+255]=t,Kl[t]=e,t=t&128?(t<<1^285)&255:t<<1;var It=(e,t)=>e&&t?gt[Kl[e]+Kl[t]]:
0,S4=(e,t)=>e?gt[Kl[e]+255-Kl[t]]:0,Ns=(e,t)=>e.reduce((l,o)=>It(l,t)^o,0),zc=(e,t)=>{let l=new Array(e.length+t.length-1).fill(0);return e.forEach((o,n)=>t.forEach((s,r)=>l[n+r]^=
It(o,s))),l};function T4(e,t){let l=[1];for(let n=0;n<t;n++)l=zc(l,[1,gt[n]]);let o=[...e,...new Array(t).fill(0)];for(let n=0;n<e.length;n++){let s=o[n];if(s)for(let r=1;r<l.length;r++)
o[n+r]^=It(l[r],s)}return[...e,...o.slice(e.length)]}function N4(e,t){let l=e.length,o=q=>Array.from({length:t},(m,p)=>Ns(q,gt[p])),n=o(e);if(n.every(q=>!q))return e.slice(0,l-t);let s=[
1],r=[1],a=0,i=1,c=1;for(let q=0;q<t;q++){let m=n[q];for(let k=1;k<=a;k++)m^=It(s[k]||0,n[q-k]);if(!m){i++;continue}let p=[...s],g=S4(m,c);r.forEach((k,y)=>s[y+i]=(s[y+i]||0)^It(g,
k)),s=Array.from(s,k=>k||0),2*a<=q?(a=q+1-a,r=p,c=m,i=1):i++}if(2*a>t)return null;let f=[];for(let q=0;q<l;q++)Ns([...s].reverse(),gt[(255-q)%255])||f.push(q);if(f.length!==a)return null;
let h=Array.from({length:t},(q,m)=>s.reduce((p,g,k)=>k>m?p:p^It(g,n[m-k]),0)),u=[...e];for(let q of f){let m=gt[(255-q)%255],p=Ns([...h].reverse(),m),g=s.reduce((k,y,O)=>{if(O%2===
0)return k;let A=y;for(let x=1;x<O;x++)A=It(A,m);return k^A},0);if(!g)return null;u[l-1-q]^=It(gt[q],S4(p,g))}return o(u).every(q=>!q)?u.slice(0,l-t):null}function _4({pack:e,colour:t,
wear:l,scene:o,of:n,nr:s}){let r=new TextEncoder().encode(j4(n)),a=(l||"").split("+").filter(Boolean).slice(0,Gl);return[v4,...Jo(wt(e)),t?wt(t)&255||1:0,...Jo(s&65535),...Jo(wt(o||
"")),...Array.from({length:Gl},(i,c)=>Jo(a[c]?wt(a[c])||1:0)).flat(),...Array.from({length:zs},(i,c)=>r[c]||0)]}function Wc(e,t,l){if(!e||e[0]!==v4)return null;let o=c=>e[c]<<8|e[c+
1],n=t.find(c=>wt(c.id)===o(1));if(!n)return null;let s=Array.from({length:Gl},(c,f)=>o(_s+2*f)).filter(Boolean).map(c=>n.wear.find(f=>(wt(f.id)||1)===c)?.id).filter(Boolean),r=e.slice(
_s+2*Gl),a=r.indexOf(0),i=new TextDecoder().decode(new Uint8Array(a<0?r:r.slice(0,a)));return{pack:n.id,colour:e[3]&&n.colours?.find(c=>(wt(c.id)&255||1)===e[3])?.id||"",wear:s.join(
"+"),scene:l.find(c=>wt(c)===o(6))||"",of:i.replace(/[^\p{L}\p{M}\p{N} .'’-]/gu,"").trim(),nr:o(4)}}function Zo(e,t){let l=Math.ceil((e+2)/dt),o=Math.ceil((t+2)/dt),n=l*dt+2*pt,s=o*
dt+2*pt,r=i=>Array.from({length:i},(c,f)=>pt+f*dt),a=[...r(l).map(i=>[i,0,dt,pt]),...r(o).map(i=>[n-pt,i,pt,dt]),...r(l).reverse().map(i=>[i,s-pt,dt,pt]),...r(o).reverse().map(i=>[
0,i,pt,dt])];return{w:n,h:s,x:Math.floor((n-e)/2),y:Math.floor((s-t)/2),cells:a}}var z4=e=>{let t=90;return e.map(l=>l^(t=t*73+41&255)^t>>4)},W4=e=>Math.floor(Math.floor(e.length/2)*
3/8);function Ws(e,t){let l=W4(t),o=z4(T4(_4(e),l-E4)),n=s=>(o[s>>3]||0)>>(s&7)&1;return t.map((s,r)=>{let a=(r>>1)*3,i=n(a)|n(a+1)<<1|n(a+2)<<2;return r%2?i%3:Math.floor(i/3)})}function Rc({
data:e,width:t,height:l}){for(let[o,n]of I4){let s=Zo(o,n);if(Math.abs(t/l/(s.w/s.h)-1)>.02)continue;let r=([h,u,q,m])=>{let p=Math.min(t-1,Math.floor((h+q/2)*t/s.w)),g=Math.min(l-
1,Math.floor((u+m/2)*l/s.h)),k=4*(g*t+p),y=_c.map(O=>O.reduce((A,x,_)=>A+(x-e[k+_])**2,0));return y.indexOf(Math.min(...y))},a=s.cells.map(r),i=W4(s.cells),c=new Array(i).fill(0);for(let h=0;h+
1<a.length;h+=2){let u=a[h]*3+a[h+1];for(let q=0;q<3;q++){let m=h/2*3+q;m>>3<i&&(c[m>>3]|=(u>>q&1)<<(m&7))}}let f=N4(z4(c),i-E4);if(f)return f}return null}function Ut(e,t,l,o,n,s=6,r=()=>{}){let{box:a,ground:i}=o,c=l-i;a[1]+c<s&&(c=Math.min(s-a[1],t-4-a[3])),c=Math.round(c);let f=(h,u)=>{let q=Je({w:e,h:t,feet:i+c,ms:h,on:u,...n});return r(
q.getContext("2d")),q};return{under:f(0),at:f,dx:Math.round(e/2-Ae.w/2),dy:c}}var R4=(e,t,l="#fffdf7",o="#e9e3d6")=>{let n=new Ne(e,t);E(n.x,l,0,0,e,t),E(n.x,o,0,t-1,e,1),E(n.x,o,e-
1,0,1,t);for(let[s,r]of[[0,0],[e-1,0],[0,t-1],[e-1,t-1]])n.x.clearRect(s,r,1,1);return n},ql=e=>e.box[2]-e.box[0],Qo=e=>e.box[3]-e.box[1];function Pc({facts:e,cut:t,look:l,low:o}){
let n=ql(t)>94?ql(t)>168?254:172:98,s=o?100:Math.max(100,Math.min(236,Math.ceil(t.ground-t.box[1])+18)),r=R4(n+18,s+40),{under:a,...i}=Ut(n,s,s-12,t,l),[c,f]=_0(n,s);for(let u=0;u<
s;u++){let q=n*.72-u,m=Math.max(0,q);q+22>0&&E(f,"#ffffff26",m,u,Math.round(q+22-m))}E(r.x,"#c9c2b4",8,8,n+2,1),E(r.x,"#c9c2b4",8,8,1,s+2),r.window(9,9,a,c);let h=r.title(e.name,r.
w/2,s+25,{align:"center",colour:"#3b3448",most:n,lines:1});return r.small(e.date,r.w/2,s+(h>1?37:35),{align:"center",colour:"#9a92a6",size:h>1?6.4:7.4}),{print:r,...i}}function Lc(e,t,l,o){
let n=o.width+14,s=o.height+13,r="#e8857a",[a,i]=_0(n,s),[c,f]=_0(n,s);E(i,"#ffffff",0,0,n,s);for(let h=2;h<n-1;h+=4)for(let u of[0,s-1])i.clearRect(h,u,2,1);for(let h=2;h<s-1;h+=4)
for(let u of[0,n-1])i.clearRect(u,h,1,2);for(let h=3;h<s-3;h++)for(let u=3;u<n-3;u++)E(i,Ht(u,h)<h/s*.8?K0(r,"#ffffff",.25):r,u,h);de(i,K0(r,"#000000",.25),3,3,n-6,s-6),i.drawImage(
o,7,s-6-o.height),f.drawImage(a,0,0),f.globalCompositeOperation="source-in",E(f,"#b79f74",0,0,n,s);for(let[h,u]of[[1,0],[-1,0],[0,-1],[1,1],[0,2],[1,2]])e.drawImage(c,t+h,l+u);e.drawImage(
a,t,l)}function Dc(e,t,l,o,n){let s="#4a4a8c",r=new Set;for(let a of[17,12])for(let i=0;i<720;i++)r.add(`${Math.round(t+a*Math.cos(i/360*Math.PI))},${Math.round(l+a*Math.sin(i/360*
Math.PI))}`);e.x.globalAlpha=.75;for(let[a,i]of[...r].map(c=>c.split(",").map(Number)))a<n&&E(e.x,s,a,i);e.x.globalAlpha=1,e.small(o,t,l+2.6,{align:"center",colour:s,size:6.6})}function P4({
facts:e,cut:t,look:l,face:o}){let n=ql(t)>200||Qo(t)>104,[s,r]=n?[300,170]:[226,128],a=R4(s+16,r+82,"#fbf1dc","#dccfb4"),{under:i,...c}=Ut(s,r,r-16,t,l),[f,h]=_0(s,r);de(h,"#000000\
14",0,0,s,r),a.window(8,8,i,f);let u=a.w-9-(o?o.width+14:0),q=u-12,m=q-36;return o&&Lc(a.x,u,r+11+Math.round((53-o.height)/2),o),Dc(a,q,r+44,e.day,u+6),a.title(e.name,14,r+32,{colour:"\
#3b3448",most:m}),a.small(e.who,14,r+64,{colour:"#6d6478",size:8,most:m}),a.small(`${e.date}, ${e.where}`,14,r+74,{colour:"#978b86",most:m}),{print:a,...c}}function Cc({visit:e,...t}){
let l=P4(t),{print:o}=l,n=Zo(o.w,o.h),s=new Ne(n.w,n.h),r=a=>`rgb(${a.join()})`;return E(s.x,r(Vl),0,0,n.w,n.h),E(s.x,r(Yl),6,6,n.w-12,n.h-12),Ws(e,n.cells).forEach((a,i)=>E(s.x,r(
[Xo,Yl,Vl][a]),...n.cells[i])),s.x.drawImage(o.c,n.x,n.y),s.hole={...o.hole,x:o.hole.x+n.x,y:o.hole.y+n.y},s.words=o.words.map(a=>({...a,x:a.x+n.x,y:a.y+n.y})),{...l,print:s}}var en={
everyday:{stars:1,a:"#d9b98a",b:"#c09a68",c:"#f0d9b0",d:"#8d6a42",head:"#9a6f45",low:"#7d5733",plate:"#fff6e2",ink:"#4b3626",soft:"#8a6a47"},season:{stars:2,a:"#b9c6d8",b:"#93a4bd",
c:"#eef4fb",d:"#5e6f8b",head:"#5b7fae",low:"#44628c",plate:"#f4f8fd",ink:"#2b3550",soft:"#5f6f8a"},together:{stars:3,a:"#f3c74b",b:"#d99a2b",c:"#fff0a8",d:"#9a6218",head:"#c9801c",
low:"#a05f10",plate:"#fff7d8",ink:"#4a2f10",soft:"#8f6720"},egg:{stars:4,a:"#c9a2ff",b:"#7f6be0",c:"#ffffff",d:"#4b3b96",head:"#6a4fc4",low:"#4b3699",plate:"#f7f1ff",ink:"#33265f",
soft:"#77679f"}},Fc=Math.max(...Object.values(en).map(e=>e.stars)),Rs=["#ff9fb2","#ffc78f","#fff0a0","#a9ecb4","#9fdcff","#c3b2ff","#f5b0f0"],L4=(e,t,l,o=100)=>{let n=en[e],s=(t+l*
.9+4*o)%o/o;if(e!=="egg")return s<.12||s>.62&&s<.68?n.c:s<.5?n.a:n.b;let r=Math.floor(s*7);return K0(Rs[r%7],Rs[(r+1)%7],Math.floor((s*7-r)*3)/3)},Hc=["...k...","..kyk..","kkkykkk",
"kyyyyyk",".kyyyk.",".kykyk.","kkk.kkk"];function Bc(e,t,l,o){if(o!=="everyday"){for(let n=0;n<l;n++){let s=Math.round(t*.72-n*.6);if(o==="season")E(e,"#ffffff29",s,n,14);else for(let r=0;r<
26;r++)E(e,`${Rs[Math.floor(r/4)%7]}26`,s+r,n);E(e,"#ffffff29",s+32,n,2)}if(o==="egg")for(let[n,s]of[[.1,.2],[.88,.14],[.8,.62],[.14,.66],[.62,.1]]){let[r,a]=[Math.round(n*t),Math.
round(s*l)];E(e,"#ffffff",r,a-2,1,5),E(e,"#ffffff",r-2,a,5,1)}}}function Uc(e,t,l){let[o,n]=_0(e,t);for(let s=0;s<t;s++)for(let r=0;r<e;r++){let a=Math.hypot(r-e/2,s-l);if(a>=92)continue;
let i=Math.sin(Math.atan2(s-l,r-e/2)*10+.6)>.1,c=Math.floor((1-a/92)*5+(i?1:0))/6;n.globalAlpha=c*(i?.5:.3),E(n,"#ffdf94",r,s)}return o}function Gc({facts:e,cut:t,look:l,words:o}){
let{kind:n}=e,s=en[n],r=Math.max(0,Qo(t)-92),a=ql(t)>114?280:140,i=214+r,c=new Ne(a,i),{x:f}=c,h=a-16,u=108+r;for(let v=0;v<i;v++){let j=[3,1,1][Math.min(v,i-1-v)]||0;E(f,E0,j,v,a-
2*j,1)}for(let v=2;v<i-2;v++)for(let j=2;j<a-2;j++){let P=Math.min(j,a-1-j)-2,U=Math.min(v,i-1-v)-2;P>=5&&U>=5||P+U<2||E(f,L4(n,j,v),j,v)}let q=K0(s.c,"#ffffff",.3);E(f,q,5,2,a-10,
1),E(f,s.d,5,i-3,a-10,1),E(f,q,2,5,1,i-10),E(f,s.d,a-3,5,1,i-10),de(f,E0,7,7,h+2,i-14),E(f,s.plate,8,8,h,i-16),E(f,s.head,8,8,h,19),E(f,K0(s.head,"#ffffff",.3),8,8,h,1),E(f,s.low,8,
27,h,2),E(f,E0,8,29,h,1);let m={colour:"#ffffff",align:"center",most:h-8};cl(e.name)>h-8?c.small(e.name,a/2,22,{...m,size:11.5}):c.title(e.name,a/2,24,m);let p=u-14,g=n==="egg"&&!l.
stage&&Uc(h,u,p-Math.min(70,8+Qo(t)/2)),{under:k,...y}=Ut(h,u,p,t,l,6,v=>g&&v.drawImage(g,0,0)),[O,A]=_0(h,u);Bc(A,h,u,n),c.window(8,30,k,O);let x=30+u;E(f,E0,8,x,h,1),E(f,K0(s.plate,
s.a,.55),8,x+1,h,12),c.small(e.who,a/2,x+9.6,{align:"center",colour:s.ink,size:8,most:h-10}),x+=24,[["when",`${e.day}, ${e.clock}`],["where",e.where],["wears",e.wears]].forEach(([v,
j],P)=>{if(P)for(let U=15;U<a-15;U+=2)E(f,K0(s.plate,s.a,.6),U,x-8);c.small(o[v],15,x,{colour:s.soft}),c.small(j,a-15,x,{align:"right",colour:s.ink,most:a-62}),x+=11});let _=K0(s.plate,
s.a,.45);for(let v=0;v<Fc;v++)pe(f,Hc,v<s.stars?{k:E0,y:"#ffcf3f"}:{k:_,y:_},14+v*9,i-20);return c.small(o[n],53,i-13,{colour:s.ink}),c.small(e.nr,a-14,i-13,{align:"right",colour:s.
soft}),{print:c,...y}}function D4({facts:e,cut:t,look:l}){let o=en[e.kind],n=ql(t)>112?186:88,s=new Ne(n,132),r=[1,1.5,2,3].find(i=>ql(t)<=(n-10)*i&&Qo(t)<=74*i)||3;E(s.x,E0,1,0,n-
2,132),E(s.x,E0,0,1,n,130);for(let i=1;i<131;i++)for(let c=1;c<n-1;c++)(c<5||c>n-6||i<5||i>126)&&E(s.x,L4(e.kind,c,i,60),c,i);E(s.x,E0,5,5,n-10,122),E(s.x,o.plate,6,6,n-12,120),E(s.
x,E0,6,92,n-12,1);let a=Ut((n-12)*r,86*r,Math.round(76*r),t,l);return s.window(6,6,a.under),s.far=r,s.small(e.name,n/2,107,{align:"center",colour:o.ink,size:8.6,most:n-18}),s.small(
e.date,n/2,119,{align:"center",colour:o.soft,size:7}),{print:s,...a}}var Ps={postcard:P4,airmail:Cc,photo:Pc,card:Gc};var Kt={};ll(Kt,{SHEET_OF_PAPER:()=>Ql,inside:()=>Vc,paper:()=>Ls,story:()=>Jc});var Xl={egg:["..kkk..",".kwyyk.","kwyyyyk","kryyryk","kyrryrk",".kyyyk.","..kkk.."],heart:[".kk.kk.","kwrkrrk","krrrrrk","krrrrrk",".krrrk.","..krk..","...k..."],time:["..kkk..",".\
kwkwk.","kwwkwwk","kwwkkwk","kwwwwwk",".kwwwk.","..kkk.."],cam:[".......",".kkk...","kkkkkkk","kwkkkgk","kkgggkk","kkgwgkk","kkkkkkk"],hanger:["..kk...","...k...","..kk...",".kggk.\
.","kggggk.","kkkkkk.","......."],star:["...k...","..kyk..","kkkykkk","kyyyyyk",".kyyyk.","kyykyyk","kkk.kkk"]},Zl={k:"#2b2433",w:"#ffffff",y:"#ffd45e",r:"#e2495b",g:"#8fb4d8"};var ne="#2f2a2a",rt="#7b746a",C4="#f3efe4",U0=13,Ql={w:300,h:338},Gt=(e,t,l=1)=>E(e.x,ne,U0,t,e.w-2*U0,l),H4=(e,t,l)=>{let o=new Ne(e,t),n=Et(l);E(o.x,C4,0,0,e,t);for(let s=0;s<e*t/
60;s++)E(o.x,K0(C4,"#b7ab92",.15+.15*n()),n()*e,n()*t,n()>.7?2:1,1);return E(o.x,"#d9d2c0",0,t-1,e,1),E(o.x,"#d9d2c0",e-1,0,1,t),o},Kc=(e,t,l)=>{let o=e.w/2,n=cl(t)/2+9;e.title(t,o,
l,{align:"center",colour:ne,lines:1});for(let s of[-1,1])for(let[r,a]of[[e.w/2-U0-n,0],[e.w/2-U0-n-18,3]])E(e.x,ne,s<0?o-n-r:o+n,l-7+a,Math.round(r),1)},Yc=(e,[t,l],o,n,s)=>{pe(e.x,
Xl[t],Zl,o,n-7),e.small(l,o+12,n,{colour:ne,size:8.2,most:s})},B4=(e,t,l,o,n)=>t.forEach(({head:s,word:r},a)=>{let i=Math.min(n/t.length,64),c=Math.round(l+i*(a+.5));e.x.drawImage(
s,Math.round(c-s.width/2),o-s.height),E(e.x,rt,c-Math.floor(i/2)+2,o,Math.floor(i)-4,1),e.small(r,c,o+9,{align:"center",colour:ne,size:6.8,most:i-4})});function Ls({facts:e,cut:t,look:l,
issue:o,low:n}){let s=t.box[2]-t.box[0]>168?254:212,r=n?100:Math.max(100,Math.min(236,Math.ceil(t.ground-t.box[1])+18)),a=H4(Ql.w,Ql.h-100+r,8),i=[1,1.5,2,3].find(p=>t.box[2]-t.box[0]<=
(s-8)*p&&t.ground-t.box[1]<=(r-16)*p)||3,c=a.w/2;a.small(o.nr,U0,13,{colour:rt,size:7.4}),a.small(o.motto,c,13,{colour:rt,size:7.4,align:"center"}),a.small(o.month,a.w-U0,13,{colour:rt,
size:7.4,align:"right"}),Gt(a,18),Kc(a,o.name,38),Gt(a,45,2),Gt(a,48),a.title(e.name,c,67,{align:"center",colour:ne,most:a.w-2*U0,lines:1});let f=Math.round((a.w-s)/2),{under:h,...u}=Ut(
s*i,r*i,Math.round((r-11)*i),t,l);de(a.x,ne,f-1,74,s+2,r+2),a.window(f,75,h),a.far=i;let q=75+r+11;a.small(o.taken,c,q,{align:"center",colour:rt,size:7.6,most:a.w-2*U0}),Gt(a,q+=6),
q+=17;let m=a.w-112;return E(a.x,ne,m-8,q-11,1,a.h-q+1),a.title(o.fashion.title,U0,q,{colour:ne,lines:1,most:m-U0-12}),B4(a,o.fashion.l,U0-2,q+66,m-U0-6),o.fashion.words.forEach((p,g)=>a.
small(p,U0,q+91+g*11,{colour:ne,size:8,most:m-U0-12})),a.title(o.title,m,q,{colour:ne,lines:1}),o.numbers.slice(0,5).forEach((p,g)=>Yc(a,p,m,q+18+g*17,88)),{print:a,...u}}function F4(e,{
title:t,words:l,by:o},n,s,r,a,i){de(e.x,ne,n,s,r,a),de(e.x,ne,n+2,s+2,r-4,a-4);let c=i&&o&&o.height<=a-12&&o,f=n+(c?Math.round((r+c.width+20)/2):r/2),h=c?r-c.width-36:r-12,u=s+Math.
round((a-12-l.length*11)/2);c&&e.x.drawImage(c,n+14,s+a-7-c.height),e.small(t,f,u+9,{colour:ne,size:i?12:9.6,align:"center",most:h}),l.forEach((q,m)=>e.small(q,f,u+23+m*11,{colour:ne,
size:i?9:7.8,align:"center",most:h}))}function Vc({issue:e,stories:t}){let l=H4(Ql.w,Ql.h,21);l.small(e.month,U0,13,{colour:rt,size:7.4}),l.small("2",l.w-U0,13,{colour:rt,size:7.4,
align:"right"}),Gt(l,18);let o=35;if(t.length){l.title(e.also,U0,o,{colour:ne,lines:1});let a=(l.w-2*U0+8)/t.length;o+=8,l.room=t.map((i,c)=>{let f=Math.floor(a)-8,h=Math.round(U0+
c*a);return de(l.x,ne,h,o,f,74),l.small(i.name,h,o+84,{colour:ne,size:8.4,most:f}),l.small(i.day,h,o+94,{colour:rt,size:7.2}),{x:h+1,y:o+1,w:f-2,h:72}}),Gt(l,o+101),o+=118}l.title(
e.briefly,U0,o,{colour:ne,lines:1});let n=e.short.slice(0,t.length?5:11);n.forEach(([a,i,c],f)=>{pe(l.x,Xl[a],Zl,U0,o+9+f*13),l.small(i,U0+12,o+16+f*13,{colour:rt,size:7.6}),l.small(
c,U0+38,o+16+f*13,{colour:ne,size:8.4,most:l.w-2*U0-40})}),o+=16+n.length*13,e.rest&&l.small(e.rest,U0+12,o,{colour:rt,size:8.2,most:l.w-2*U0-14});let s=l.h-89,r=s-o;return r>70&&F4(
l,e.ads[1],U0,o+Math.max(4,Math.round((r-100)/2)),l.w-2*U0,Math.min(92,r-10),!0),Gt(l,s),l.title(e.most,U0,s+17,{colour:ne,lines:1}),B4(l,e.stars,U0-2,s+74,162),F4(l,e.ads[0],l.w-U0-
108,s+8,108,74),l}function Jc(e,{box:t,ground:l},o,{w:n,h:s}){let r=[1,1.5,2,3].find(q=>t[2]-t[0]<=(n-4)*q&&l-t[1]<=(s-10)*q)||3,[a,i]=[Math.round(n*r),Math.round(s*r)],{under:c,dx:f,
dy:h}=Ut(a,i,Math.round((s-7)*r),{box:t,ground:l},o),u=c.getContext("2d");return Bt(u,e,a,i),u.drawImage(e,f,h),c}var U4=e=>e===null||Number.isFinite(e)||["string","boolean","undefined"].includes(typeof e)||typeof e=="object"&&(Array.isArray(e)||Object.getPrototypeOf(e)===Object.prototype)&&Object.
values(e).every(U4),Ds=e=>e.map(t=>Math.round(t*1e5)/1e5);function G4(e,t,l){let o=[],n=new Map,s=new WeakMap,r=(i,c,f)=>{if(s.has(i.px))return s.get(i.px);let[h]=_0(c,f);il(h.getContext(
"2d"),[{...i,m:[1,0,0,1,0,0],clip:null,fade:1}],0,0);let u=h.toDataURL(),q=u.mark?.()??u;return n.has(q)||n.set(q,o.push(u)-1),s.set(i.px,n.get(q)),n.get(q)},a=e.map(i=>(Lt(i,l)?.parts||
[]).filter(c=>!c.pet||t.who.includes(c.pet)).map(c=>{let[f,h,u,q,m,p]=c.m,g={m:Ds([f,h,u,q,m-t.left,p-t.up]),...c.clip&&{clip:Ds(c.clip)},...c.within&&{within:Ds(c.within.map((k,y)=>k-
(y%2?t.up:t.left)))},...(c.fade??1)<1&&{fade:Math.round(c.fade*100)/100}};return c.pack&&c.pet&&U4(c.shown)?{pet:c.pet,shown:c.shown,wears:c.wears,...g}:c.pack?{thing:r(c,c.pack.W,
c.pack.H),...g}:c.px?{thing:r(c,c.w,c.h),...g}:c.text?{text:c.text,colour:c.colour,size:c.size,...c.mid&&{mid:[c.wide,c.tall]},...g}:c.look?{look:c.look,wide:c.wide,tall:c.tall,...g}:
{colour:c.colour,wide:c.wide,tall:c.tall,...g}}));return{things:o,frames:a}}var Xc=([e,t,l],o)=>o?.stages?.[e]&&!l.solo?[e,t,{...l,solo:!0,plain:!0}]:[e,t,l],tn=(e,t,l)=>e.map(o=>o.
pet?{...o,shown:Xc(o.shown,l(o.pet)),pack:l(o.pet)}:"thing"in o?{...o,sheet:t[o.thing]}:o.mid?{...o,wide:o.mid[0],tall:o.mid[1]}:o);function Zc(e,t=255){let l=s=>[s>>16&255,s>>8&255,s&255],o=s=>{let r=[0,0];for(let a=0;a<3;a++){let[i,c]=[255,0];for(let[f]of s){let h=l(f)[a];h<i&&(i=h),h>c&&(c=h)}c-i>r[0]&&(r=[c-
i,a])}return{l:s,long:r[0],k:r[1],n:s.reduce((a,i)=>a+i[1],0)}},n=[o([...e])];for(;n.length<t;){let s=-1,r=0;if(n.forEach((u,q)=>{let m=u.long*Math.sqrt(u.n);u.l.length>1&&m>r&&([r,
s]=[m,q])}),s<0)break;let{l:a,k:i,n:c}=n[s];a.sort((u,q)=>l(u[0])[i]-l(q[0])[i]);let f=0,h=0;for(;h<a.length-1&&f<c/2;)f+=a[h++][1];h=Math.max(1,h),n.splice(s,1,o(a.slice(0,h)),o(a.
slice(h)))}return n.map(({l:s,n:r})=>[0,1,2].map(a=>Math.round(s.reduce((i,[c,f])=>i+l(c)[a]*f,0)/r)))}function Qc(e,t){let l=[],o=1<<t,n=t+1,s=n,r=o+2,a=0,i=0,c=new Map,f=u=>{for(a|=
u<<i,i+=s;i>=8;)l.push(a&255),a>>>=8,i-=8};f(o);let h=e[0];for(let u=1;u<e.length;u++){let q=h<<8|e[u],m=c.get(q);if(m!==void 0){h=m;continue}f(h),r<4096?(r===1<<s&&s<12&&s++,c.set(
q,r++)):(f(o),c=new Map,s=n,r=o+2),h=e[u]}return f(h),r===1<<s&&s<12&&s++,f(o+1),i&&l.push(a&255),l}var Yt=e=>[e&255,e>>8&255],eq=()=>new Promise(e=>C(e));async function K4(e,t,l,o,n=eq){
let s=[],r=new Map;for(let p=0;;p++){let g=await l(p);if(!g)break;await n();let k=new Uint32Array(e*t),y=-1,O=0;for(let A=0,x=0;A<k.length;A++,x+=4){let _=g[x]<<16|g[x+1]<<8|g[x+2];
k[A]=_,_===y?O++:(O&&r.set(y,(r.get(y)||0)+O),y=_,O=1)}r.set(y,(r.get(y)||0)+O),s.push(k)}let a=Zc(r),i=a.length,c=Math.max(2,Math.ceil(Math.log2(i+1))),f=new Map,h=p=>{let g=f.get(
p);if(g!==void 0)return g;let[k,y,O]=[p>>16&255,p>>8&255,p&255],A=1/0;return a.forEach((x,_)=>{let v=2*(x[0]-k)**2+4*(x[1]-y)**2+3*(x[2]-O)**2;v<A&&([A,g]=[v,_])}),f.set(p,g),g},u=[
Uint8Array.from([..."GIF89a".split("").map(p=>p.charCodeAt(0)),...Yt(e),...Yt(t),240|c-1,0,0,...Array.from({length:1<<c},(p,g)=>a[g]||[0,0,0]).flat(),33,255,11,..."NETSCAPE2.0".split(
"").map(p=>p.charCodeAt(0)),3,1,0,0,0])];for(let p=0;p<s.length;p++){let g=s[p],k=s[p-1],[y,O,A,x]=[0,0,e-1,t-1];if(k){[y,O,A,x]=[e,t,-1,-1];for(let G=0,z=0;G<t;G++)for(let R=0;R<e;R++,
z++)g[z]!==k[z]&&(R<y&&(y=R),R>A&&(A=R),G<O&&(O=G),x=G);A<0&&([y,O,A,x]=[0,0,0,0])}let _=A-y+1,v=x-O+1,j=new Uint8Array(_*v);for(let G=0,z=0;G<v;G++)for(let R=0;R<_;R++,z++){let V=(G+
O)*e+R+y;j[z]=k&&g[V]===k[V]?i:h(g[V])}let P=Qc(j,c),U=[33,249,4,k?5:4,...Yt(Math.max(2,Math.round(o[p]/10))),i,0];U.push(44,...Yt(y),...Yt(O),...Yt(_),...Yt(v),0,c);for(let G=0;G<
P.length;G+=255){let z=P.slice(G,G+255);U.push(z.length,...z)}U.push(0),u.push(Uint8Array.from(U)),await n()}u.push(Uint8Array.of(59));let q=new Uint8Array(u.reduce((p,g)=>p+g.length,
0)),m=0;for(let p of u)q.set(p,m),m+=p.length;return q}var yt=(...e)=>{let t=e.flat(1/0).map(n=>typeof n=="number"?[n]:typeof n=="string"?[...n].map(s=>s.charCodeAt(0)):n),l=new Uint8Array(t.reduce((n,s)=>n+s.length,0)),o=0;for(let n of t)
l.set(n,o),o+=n.length;return l},_e=e=>Uint8Array.of(e>>8,e),P0=e=>Uint8Array.of(e>>>24,e>>16,e>>8,e),ln=e=>{let t=new Uint8Array(e.length*4),l=new DataView(t.buffer);return e.forEach(
(o,n)=>l.setUint32(n*4,o)),t},Ee=(e,...t)=>{let l=yt(...t);return yt(P0(l.length+8),e,l)},Me=(e,t,...l)=>Ee(e,P0(t),...l),ee=e=>new Uint8Array(e),J4=yt(P0(65536),ee(12),P0(65536),ee(
12),P0(1073741824)),tq=e=>e.reduce((t,l)=>(t.at(-1)?.[1]===l?t.at(-1)[0]++:t.push([1,l]),t),[]),on=(e,t)=>yt(e,128|t.length>>>21,128|t.length>>>14,128|t.length>>>7,t.length&127,t);
function lq({kind:e,description:t,channels:l,rate:o,skip:n}){let s=[ee(6),_e(1),ee(8),_e(l),_e(16),ee(4),P0(o*65536)];if(e==="opus")return Ee("Opus",s,Ee("dOps",0,l,_e(n),P0(o),ee(
3)));let r=on(3,yt(_e(2),0,on(4,yt(64,21,ee(3),P0(0),P0(0),on(5,t))),on(6,yt(2))));return Ee("mp4a",s,Me("esds",0,r))}function oq(e,{rate:t,l,how:o,w:n=0,h:s=0,skip:r=0},a){let i=l.
reduce((u,q)=>u+q.long,0),c=Math.round((i-r)/t*1e3),f=l.flatMap((u,q)=>u.key?[q+1]:[]),h=tq(l.map(u=>u.long));return Ee("trak",Me("tkhd",3,ee(8),P0(e),ee(4),P0(c),ee(12),_e(n?0:256),
ee(2),J4,P0(n*65536),P0(s*65536)),r?Ee("edts",Me("elst",0,P0(1),P0(c),P0(r),P0(65536))):[],Ee("mdia",Me("mdhd",0,ee(8),P0(t),P0(i),_e(21956),ee(2)),Me("hdlr",0,ee(4),n?"vide":"soun",
ee(12),"Mascots",0),Ee("minf",n?Me("vmhd",1,ee(8)):Me("smhd",0,ee(4)),Ee("dinf",Me("dref",0,P0(1),Me("url ",1))),Ee("stbl",Me("stsd",0,P0(1),o),Me("stts",0,P0(h.length),ln(h.flat())),
n?Me("stss",0,P0(f.length),ln(f)):[],Me("stsc",0,P0(1),P0(1),P0(1),P0(1)),Me("stsz",0,P0(0),P0(l.length),ln(l.map(u=>u.data.length))),Me("stco",0,P0(a.length),ln(a))))))}function nq({
picture:e,sound:t}){let l={...e,rate:9e4,how:Ee("avc1",ee(6),_e(1),ee(16),_e(e.w),_e(e.h),P0(4718592),P0(4718592),ee(4),_e(1),ee(32),_e(24),_e(65535),Ee("avcC",e.description))},o=t&&
{...t,how:lq(t)},n=[l,o].filter(Boolean),s=n.flatMap(f=>{let h=0;return f.l.map((u,q)=>{let m={t:f,i:q,when:h,data:u.data};return h+=u.long/f.rate,m})});s=s.sort((f,h)=>f.when-h.when);
let r=Ee("ftyp","isom",P0(512),"isom","iso2","avc1","mp41"),a=Math.max(...n.map(f=>f.l.reduce((h,u)=>h+u.long,0)/f.rate*1e3)),i=f=>{let h=new Map(n.map(q=>[q,[]])),u=f;for(let{t:q,
i:m,data:p}of s)h.get(q)[m]=u,u+=p.length;return Ee("moov",Me("mvhd",0,ee(8),P0(1e3),P0(Math.round(a)),P0(65536),_e(256),ee(10),J4,ee(24),P0(n.length+1)),n.map((q,m)=>oq(m+1,q,h.get(
q))))},c=r.length+i(0).length+8;return yt(r,i(c),Ee("mdat",s.map(f=>f.data)))}var sq=e=>{let t=new Uint8Array(e.byteLength);return e.copyTo(t),t};async function X4(e,t,l){let o=[],
n,s=null,r=new e({output(c,f){s||=f?.decoderConfig,o.push({data:sq(c),at:c.timestamp,key:c.type==="key",us:c.duration})},error:c=>n=c});try{r.configure(t),await l(r),await r.flush()}finally{
r.state!=="closed"&&r.close()}if(n)throw n;let a=s?.description,i=a&&(ArrayBuffer.isView(a)?new Uint8Array(a.buffer,a.byteOffset,a.byteLength):new Uint8Array(a)).slice();return{l:o,
description:i}}var rq=128e3,aq=[["aac","mp4a.40.2",1024],["opus","opus",960]];async function Z4(e,t=0){let{sampleRate:l,numberOfChannels:o}=e,n=Math.round(t*l),s=e.length-n;for(let[
r,a,i]of aq){let c={codec:a,sampleRate:l,numberOfChannels:o,bitrate:rq};try{if(!(await AudioEncoder.isConfigSupported(c)).supported)continue;let{l:f,description:h}=await X4(AudioEncoder,
c,async u=>{for(let q=0;q<s;q+=l){let m=Math.min(l,s-q),p=new Float32Array(m*o);for(let k=0;k<o;k++)p.set(e.getChannelData(k).subarray(n+q,n+q+m),k*m);let g=new AudioData({format:"\
f32-planar",sampleRate:l,numberOfFrames:m,numberOfChannels:o,timestamp:q/l*1e6,data:p});u.encode(g),g.close()}});if(!f.length||r==="aac"&&!h)continue;return{from:Math.round(t*1e3),
kind:r,rate:l,channels:o,step:i,description:h||new Uint8Array,l:f.map(u=>u.data)}}catch(f){console.error(f)}}return null}var Y4=e=>{let t="";for(let l=0;l<e.length;l+=8192)t+=String.
fromCharCode(...e.subarray(l,l+8192));return btoa(t)},V4=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),Q4=e=>e&&{from:e.from||0,kind:e.kind,rate:e.rate,channels:e.channels,step:e.
step,about:Y4(e.description),sizes:e.l.map(t=>t.length),data:Y4(yt(e.l))};function iq(e){let t=V4(e.data),l=0;return{...e,description:V4(e.about),l:e.sizes.map(o=>t.subarray(l,l+=o))}}
var cq=["avc1.640028","avc1.4d0028","avc1.42e028"],Cs=()=>typeof VideoEncoder=="function"&&typeof AudioEncoder=="function";function ea(e,t){let l=0;if(t>6)for(let o of e)if((l+o)/1e3<=
t-3)l+=o;else break;return l/1e3}async function ta({w:e,h:t,draw:l,ms:o,sound:n}){let[s,r]=[e+e%2,t+t%2],a={width:s,height:r,bitrate:6e6,framerate:12,avc:{format:"avc"},latencyMode:"\
quality"},i=new OffscreenCanvas(s,r),c=i.getContext("2d"),f=null;for(let m of["prefer-software","no-preference"])for(let p of cq){let g={...a,codec:p,hardwareAcceleration:m};!f&&(await VideoEncoder.
isConfigSupported(g)).supported&&(f=g)}if(!f)throw new Error("no way to make a video here");let{l:h,description:u}=await X4(VideoEncoder,f,async m=>{let p=0;for(let[g,k]of o.entries()){
c.fillStyle="#2b2638",c.fillRect(0,0,s,r),c.drawImage(l(g),0,0);let y=new VideoFrame(i,{timestamp:p*1e3,duration:k*1e3});for(m.encode(y,{keyFrame:g%48===0}),y.close(),p+=k;m.encodeQueueSize>
4;)await new Promise(O=>C(O,5))}});if(h.length!==o.length||h.some((m,p)=>p&&m.at<=h[p-1].at))throw new Error("pictures are missing");let q=n&&iq(n);return nq({picture:{w:s,h:r,description:u,
l:h.map((m,p)=>({...m,long:o[p]*90}))},sound:q&&{...q,skip:q.kind==="opus"?312:q.step,l:q.l.map(m=>({data:m,long:q.step}))}})}var Le=(e,t,l,o,n)=>(n!==void 0&&e.at&&(e.print.hole.under=e.at(n,t?.on)),u4(e.print,l,t,e.dx,e.dy,o));var lr={};ll(lr,{BOOK:()=>K,FACE:()=>eo,LEFT:()=>W0,PAGE:()=>B0,RIGHT:()=>ge,TAB:()=>at,alone:()=>oo,asks:()=>tr,besides:()=>hn,blank:()=>cn,cardPages:()=>Vs,clip:()=>ca,corners:()=>ia,
cover:()=>Js,dayPages:()=>Ks,doll:()=>Xs,face:()=>Zs,fold:()=>hl,head:()=>an,mark:()=>lo,numbers:()=>ml,open:()=>ul,paperPages:()=>Ys,pose:()=>it,printBook:()=>un,ribbon:()=>jt,seatsOf:()=>qa,
shelves:()=>Qs,spot:()=>se,tape:()=>Us,turn:()=>dl,wardrobe:()=>er,whole:()=>to,write:()=>no});var rn="#fdf4df",Jt="#eddfc1",ze="#4a3a30",ye="#94806a",la="#e3d3b2",we=["#5b2c22","#7d4030","#96523d","#b06b50"],Y0=["#8a5a1c","#d59a34","#f5cf6b","#fff0b3"],K={w:736,h:452,x:10,y:48,
wide:690,tall:384},{x:xe,y:Be,wide:De,tall:fl}=K,Oe=xe+16,x0=Be+10,Xe=329,Ue=fl-22,Vt=Oe+Xe,B0={x:Oe,y:x0,w:Xe,h:Ue},W0=Oe+18,ge=Vt+20;function ra(e,t,l,o=e.wear[0].id,n=e.colours[0]?.
id){e.anims[t]||(t=[e.states.idle].flat(2).find(q=>e.anims[q]));let[s,r]=_0(e.W,e.H),a=[e.states.idle].flat(2).includes(t);$t(s,e.W,e.H,a?ts(e,o,n,{id:t,f:l,dir:-1,solo:1}):e.draw(
t,l,{dir:-1,...e.dress?.(o,n),solo:1}));let{data:i}=r.getImageData(0,0,e.W,e.H),[c,f,h,u]=[e.W,e.H,0,0];for(let q=0,m=3;q<e.H;q++)for(let p=0;p<e.W;p++,m+=4)i[m]>90&&(c=Math.min(c,
p),h=Math.max(h,p+1),f=Math.min(f,q),u=q+1);return[s,i,[c,f,h,u]]}function it(e,t,l,o,n,s){let[r,,a]=ra(e,t,l,o,s),[i,c,f,h]=a;n&&(i+=Math.round(n[0]*(f-i)),f=i+Math.min(n[1],f-i),
c+=n[3]||0,h=Math.min(h,c+n[2]));let[u,q]=_0(f-i,h-c);return q.drawImage(r,-i,-c),u}function an(e,t,l,o,n){let s=it(e,"idle",0,o,void 0,n),{width:r,height:a}=s,{data:i}=s.getContext(
"2d").getImageData(0,0,r,a),c=new Int32Array(r*a),f=[0];for(let O=0,A=0;O<r*a;O++){if(c[O]||i[O*4+3]<=90)continue;let x=[O];c[O]=++A;for(let _ of x)for(let[v,j]of[[-1,0],[1,0],[0,-1],
[0,1],[-1,-1],[1,-1],[-1,1],[1,1]]){let P=_%r+v,U=Math.floor(_/r)+j,G=U*r+P;P<0||U<0||P>=r||U>=a||c[G]||i[G*4+3]<=90||(c[G]=A,x.push(G))}x.length>f.length&&(f=x)}let h=f.map(O=>O%r),
u=f.map(O=>Math.floor(O/r)),[q,m]=[h,u].map(O=>O.reduce((A,x)=>Math.min(A,x))),[p,g]=[h,u].map(O=>O.reduce((A,x)=>Math.max(A,x))+1),[k,y]=_0(Math.min(t,p-q),Math.min(l,g-m));return y.
drawImage(s,-q,-m),k}var cn=e=>{let{data:t}=e.getContext("2d").getImageData(0,0,e.width,e.height),l=0;for(let o=3;o<t.length;o+=4)t[o]>90&&l++;return l>e.width*e.height*.8},qq=(e,t)=>{
let[l,o]=_0(e.width,e.height);return o.drawImage(e,0,0),o.globalCompositeOperation="source-in",E(o,t,0,0,l.width,l.height),l},O0=(e,t,l,o,n,s,r=1)=>{for(let a=0;a<r;a++)E(e,t,l+r-a,
o+a,n-2*(r-a),1),E(e,t,l+r-a,o+s-1-a,n-2*(r-a),1);E(e,t,l,o+r,n,s-2*r)},qn=(e,t,l,o,n,s=3)=>{for(let r=1;r<=s;r++)E(e,`rgba(94,62,30,${.2-r*.045})`,t+r,l+r,o,n)};function aa(e,t,l,o,n){
O0(e,E0,t,l,o,n,3),O0(e,we[1],t+2,l+2,o-4,n-4,2);let s=Et(5);for(let r=0;r<o*n/26;r++){let a=t+3+s()*(o-8),i=l+3+s()*(n-6);E(e,s()>.5?K0(we[1],we[2],.45):K0(we[1],we[0],.35),a,i,s()>
.6?2:1,1)}E(e,we[3],t+4,l+2,o-8,1),E(e,we[2],t+3,l+3,o-6,1),E(e,we[2],t+2,l+4,1,n-8),E(e,we[0],t+3,l+n-4,o-6,2),E(e,we[0],t+o-4,l+4,2,n-8)}function Bs(e,t,l,o,n,s=26){for(let r=0;r<
s;r++)for(let a=0;a<s-r;a++){if(a+r<3)continue;let i=a+r>s-4||a<2||r<2,c=(a+r*2)/(s*1.5);E(e,a+r>s-3?E0:i?Y0[2]:a===r+3||a===r+4?Y0[3]:c<.32?K0(Y0[1],Y0[2],.5):Y0[1],t+o*a,l+n*r)}for(let[
r,a]of[[7,7],[15,4],[4,15]])E(e,Y0[0],t+o*r-1,l+n*a-1,3,3),E(e,Y0[3],t+o*r,l+n*a)}var fq=(e,t,l,o,n)=>{for(let s=t;s<t+o-4;s+=7)for(let r of[l,l+n])E(e,"#e8b98a",s,r,4,1),E(e,we[0],
s,r+1,4,1);for(let s=l+3;s<l+n-4;s+=7)for(let r of[t,t+o])E(e,"#e8b98a",r,s,1,4),E(e,we[0],r+1,s,1,4)};function fn(e){e.lies=[],e.spots=[],e.over=_0(e.w,e.h)[0],e.top=e.over.getContext(
"2d")}var se=(e,t,l,o,n,s,r,a)=>e.spots.push({does:t,x:l,y:o,w:n,h:s,label:r,...a}),oa={days:[".w...w.","wwwwwww","w.....w","w.w.w.w","w.....w","w.w.w.w","wwwwwww"],cards:["..wwwww",
"..w...w","wwwww.w","w...w.w","w...w.w","w...www","wwwww.."],thanks:[".ww.ww.","wwwwwww","wwwwwww","wwwwwww",".wwwww.","..www..","...w..."]},to=e=>{let t;do t=e.next();while(!t.done);
return t.value};function*ul(e,t,l,o){let n=new Ne(K.w,K.h),{x:s}=n;fn(n),n.news=o;for(let a=5;a>0;a--)O0(s,"rgba(24,16,40,.07)",xe-2,Be+a+3,De+4,fl+1,3);(o?.tabs||Object.keys(oa)).
forEach((a,i)=>{let c=a===e,f=Be+26+i*50,h=c?34:27,u=["#d9534a","#4f83cc","#c98a2b"][i];O0(s,E0,xe+De-6,f,h+6,40,2),O0(s,u,xe+De-6,f+1,h+5,38,2),E(s,K0(u,"#ffffff",.4),xe+De,f+1,h-
3,1),E(s,K0(u,"#000000",.25),xe+De,f+38,h-3,1);for(let q=0;q<5;q++)E(s,`rgba(20,10,20,${.3-q*.05})`,xe+De+q,f+1,1,38);pe(s,oa[a],{w:"#ffffff"},xe+De+(c?12:9),f+8),se(n,{tab:a},xe+De,
f,h,40,Gs(t,t(`book_${a}`),o?.[a]),{on:c,lit:[0,1,1,1]}),n.small(t(`book_${a}`),xe+De+(c?16:13),f+28,{colour:"#ffffff",align:"center",size:7.6}),lo(n,xe+De+h-7,f+3,o?.[a])}),yield,
aa(s,xe,Be,De,fl),yield;for(let[a,i,c,f]of[[xe+2,Be+2,1,1],[xe+De-3,Be+2,-1,1],[xe+2,Be+fl-3,1,-1],[xe+De-3,Be+fl-3,-1,-1]])Bs(s,a,i,c,f,22);for(let a=4;a>=0;a--)E(s,a%2?"#c9b48a":
"#f3e6c6",Oe-a*2,x0+a,Xe*2+a*4,Ue),E(s,"#a58c62",Oe-a*2,x0+a+Ue-1,Xe*2+a*4,1);E(s,rn,Oe,x0,Xe*2,Ue);let r=Et(11);for(let a=0;a<900;a++)E(s,r()>.5?"#f8ebcf":"#fffaeb",Oe+r()*(Xe*2-2),
x0+r()*(Ue-1),r()>.7?2:1,1);yield;for(let a=0;a<Ue;a++){a%100===99&&(yield);for(let i=0;i<30;i++){let c=(1-i/30)**2;for(let f of l?[]:[Vt-1-i,Vt+i])c>Ht(f,a)*1.15&&E(s,i<2?"#cbb185":
i<6?"#e2cfa8":"#f3e6c8",f,x0+a);if(i<10)for(let f of[Oe+i,Oe+Xe*2-1-i])(1-i/10)*.55>Ht(f,a)&&E(s,"#f3e5c5",f,x0+a)}}if(l)return n;for(let a=0;a<Ue;a+=1)E(s,"#a98a5c",Vt,x0+a);for(let a=0;a<
4;a++){let i=x0+40+a*92;E(s,"#fff8e6",Vt-1,i,3,14),E(s,"#c5aa7c",Vt+2,i,1,14)}return n}function jt(e,t="#c8414b",l=Vt-14){e.ribbon=t;let{top:o}=e,n=Be+fl+14;for(let s=x0-1;s<n;s++){
let a=Math.max(0,s-n+5);for(let i=0;i<9;i++)Math.abs(i-4)<a||E(o,i<1||i>7?K0(t,"#000000",.32):i<3?K0(t,"#ffffff",.24):t,l+i+0,s);s<x0+Ue&&E(e.x,"rgba(94,62,30,.16)",l+9+0,s,2,1)}}var Fs={
stripes:(e,t)=>(e+t)%8<4?"#f2a6b0":"#fbd9dc",dots:(e,t)=>e%7===3&&t%6===2||e%7===0&&t%6===5?"#ffffff":"#8fc6b4",check:(e,t)=>["#f7dc8b","#eebf5e","#f2cd74"][Math.floor(e/3)%2+Math.
floor(t/3)%2],snow:(e,t)=>e%9===4&&t>2&&t<8||t===5&&e%9>1&&e%9<7?"#ffffff":"#7fa7dd"};function Us(e,t,l,o=40,n="stripes"){let{top:r}=e;for(let a=0;a<11;a++)for(let i=0;i<o;i++)(i===
0||i===o-1)&&a%2||(r.globalAlpha=.9,E(r,a===0?K0(Fs[n](i,a),"#ffffff",.4):a===10?K0(Fs[n](i,a),"#6b4a3a",.25):Fs[n](i,a),t+i,l+a));r.globalAlpha=1}function ia(e,t,l,o,n,s="#3b3448"){
for(let[a,i,c,f]of[[t-2,l-2,1,1],[t+o+1,l-2,-1,1],[t-2,l+n+1,1,-1],[t+o+1,l+n+1,-1,-1]])for(let h=0;h<13;h++)for(let u=0;u<13-h;u++)E(e.top,u+h>10?K0(s,"#ffffff",.35):s,a+c*u,i+f*h)}
function ca(e,t,l){let o=["..kkkkk..",".kssssdk.","ksdkkksdk","ksk...ksk","kskkk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk"],n=["ksksk\
.ksk","kskskkksk",".k.ksssk.","....kkk.."];pe(e.top,[...o,...n],{k:"#54607c",s:"#dfe7f5",d:"#a9b6d0"},t,l)}function nn(e,t,l,o,n){qn(e.x,o+1,n+1,t.print.w-2,t.print.h-2),e.lies.push(
{laid:t,cut:l,x:o,y:n})}var hq=["....w....",".w..w..w.","..w.w.w..","...www...","wwwwwwwww","...www...","..w.w.w..",".w..w..w.","....w...."];function uq(e,t,l){let{top:o}=e,n=Et(3);
for(let s=0;s<74;s++){let r=t-s,a=l+Math.round(s*.3+3*Math.sin(s/16));for(let i of[-1,1]){let c=5+Math.floor(n()*5)-Math.floor(s/20);if(s%2)for(let f=1;f<c;f++)E(o,f>c-3?"#58a37c":
f%3?"#2f7a5c":"#24614c",r-Math.round(f*.8),a+i*f)}E(o,"#7a4f36",r,a,1,2)}for(let[s,r,a]of[[16,12,"#e2574c"],[40,17,"#f0b93f"],[60,22,"#5f8fd0"]])E(o,"#8a6a47",t-s+3,l+r-3,1,3),O0(o,
E0,t-s-1,l+r-1,9,9,2),O0(o,a,t-s,l+r,7,7,2),E(o,K0(a,"#ffffff",.65),t-s+1,l+r+2,2,2),E(o,K0(a,"#000000",.25),t-s+2,l+r+6,4,1)}var na={gus:["...o...","o..o..o","o..o..o","ooooooo","\
.ooooo.","..ooo..","...o..."],bruno:["..o.o..","o.o.o.o","o.....o","..ooo..",".ooooo.",".ooooo.","..o.o.."],rollo:[".oo.oo.",".oo.oo.","..o.o..","..ooo..","...oo..","...o...","....\
..."]};function mq(e,t,l,o,n,s="#e4d2ab"){for(let r=0;r<n;r++){let a=(na[t]||na.bruno).map(c=>c),i=a[0].split("").map((c,f)=>a.map(h=>h[f]).reverse().join(""));pe(e.x,i,{o:s},l+r*12,
o+(r%2?6:0)-Math.round(4*Math.sin(r/3)))}}var Gs=(e,t,l)=>l?`${t}. ${e(l>1?"book_new_n":"book_new_1",{n:l})}`:t;function lo(e,t,l,o){o&&(O0(e.top,E0,t-8,l-6,15,14,3),O0(e.top,"#e25\
74c",t-7,l-5,13,12,2),e.high=[...e.high||[],{text:o>9?"9+":String(o),x:t-.5,y:l+4,colour:"#ffffff",align:"center",size:8.4,most:12}])}function sn(e,t,l,o,n){O0(e.top,E0,l,o,n,13,2),
O0(e.top,"#e2574c",l+1,o+1,n-2,11,2),e.high=[...e.high||[],{text:t,x:l+n/2,y:o+9.2,colour:"#ffffff",align:"center",size:7.4,most:n-6}]}var dq={winter:[hq,{w:"#a9c4ea"}],spring:[[".\
pp.pp.","ppppppp",".ppypp.","ppyyypp",".ppypp.","ppppppp",".pp.pp."],{p:"#f6b9cf",y:"#f3c74b"}],summer:[["...y...",".y...y.","..yyy..","y.yyy.y","..yyy..",".y...y.","...y..."],{y:"\
#f3b93f"}],autumn:[["...o...",".o.o.o.",".ooooo.","ooorooo",".ooroo.","...r...","...r..."],{o:"#e08a45",r:"#b3532b"}]};function*Ks(e,t){let l=yield*ul("days",t,e.half,e.news),{x:o}=l,
n=new Date(e.at);yield,qn(o,W0,x0+13,38,42),O0(o,E0,W0-1,x0+12,40,44,2),O0(o,"#fffdf7",W0,x0+13,38,42,1),O0(o,"#d9534a",W0,x0+13,38,14,1),E(o,"#b53d37",W0,x0+26,38,1);for(let k of[
9,27])E(o,E0,W0+k,x0+10,3,6),E(o,"#dfe7f5",W0+k+1,x0+10,1,5);l.small(y4(e.at),W0+19,x0+24,{colour:"#ffffff",align:"center",size:7.4}),l.title(String(n.getDate()),W0+19,x0+48,{align:"\
center",colour:ze}),l.title(g4(e.at),W0+48,x0+34,{colour:ze}),l.small(e.under,W0+48,x0+49,{colour:ye,size:9});let s=(k,y,O,A)=>{nn(l,y.laid,y.cut,O,A),se(l,{take:k.id},O,A,y.laid.print.
w,y.laid.print.h,k.name),k.waits?sn(l,t("book_waits"),O+y.laid.print.w-34,A-5,40):k.fresh&&sn(l,t("book_new"),O+y.laid.print.w-24,A-7,30)},[r,...a]=e.moments;if(r){let{w:k}=r.laid.
print,y=W0+Math.round((284-k)/2);s(r,r,y,x0+68),Us(l,y+Math.round(k/2)-25,x0+62,50,e.season==="winter"?"snow":"check")}else l.small(t("book_none"),W0+142,x0+140,{colour:ye,size:9,align:"\
center"});let i=x0+232;e.lines.slice(0,6).forEach(([k,y],O)=>{pe(o,Xl[k],Zl,W0+2,i+O*17-7),l.small(y,W0+15,i+O*17,{colour:ze,size:9,most:268})});for(let k=0;e.first&&k<6;k++)for(let y=0;y<
284;y+=3)E(o,la,W0+2+y,i+4+k*17,2,1);mq(l,e.feet,W0+112,i+85+13,11),yield;let c=a[0]?.wide,[f,h,u]=c?[a[0],null,a[1]]:a;if(f){let k=c?ge+Math.round((292-f.laid.print.w)/2):ge+4;s(f,
f,k,x0+(c?30:20)),ia(l,k,x0+(c?30:20),f.laid.print.w,f.laid.print.h)}h&&(s(h,h.card,ge+148,x0+52),ca(l,ge+166,x0+44)),u&&(s(u,u,ge+14,x0+190),Us(l,ge+14+38,x0+185,40,"stripes")),yield;
let q=x0+(h?80+h.card.laid.print.h:c||f?214:60),m=u||h?ge+146:ge+4,p=Math.floor((x0+Ue-24-q)/17)+1,g=ge+288-m;for(let k=0;e.first&&k<p;k++)for(let y=0;y<g;y+=3)E(o,la,m+y,q+4+k*17,
2,1);e.first&&(l.note={x:m,y:q-12,w:g,h:p*17,step:17,size:9}),e.season==="winter"&&uq(l,Oe+Xe*2-1,x0+2);for(let[k,y]of[[262,24],[240,38],[276,44]])pe(o,...dq[e.season],W0+k,x0+y);return ml(
l,e.page),dl(l,e.turns,t,e.news),jt(l),e.sits&&l.top.drawImage(e.sits,W0+190,Be+3-e.sits.height),l}var ml=(e,t)=>{e.small(String(t),Oe+18,x0+Ue-5,{colour:ye,size:8}),e.small(String(
t+1),Oe+Xe*2-18,x0+Ue-5,{colour:ye,size:8,align:"right"})};function dl(e,[t,l]=[],o,n){t&&hl(e,-1,Oe,o,n?.back),l&&hl(e,1,Oe+Xe*2-1,o,n?.on)}function hl(e,t,l,o,n){let s=x0+Ue-1,r=17;
for(let a=0;a<r;a++)for(let i=0;i<r-a;i++){let c=i+a>r-3?"#c5aa7c":i+a>r-6?"#fffaf0":i+a>r-12?"#f1e3c4":"#e6d5b0";E(e.top,c,l-t*i,s-a)}se(e,{turn:t},t<0?l:l-38,s-38,39,39,Gs(o,o(`b\
ook_${t<0?"back":"on"}`),n),{fold:t}),lo(e,t<0?l+22:l-14,s-14,n)}function*Ys({month:e,front:t,inside:l,name:o,page:n,turns:s,half:r,news:a,fresh:i},c){let f=yield*ul("days",c,r,a),
[h,u,q]=[W0-6,ge-6,x0+12],{print:m}=t.laid;return nn(f,t.laid,t.cut,h,q),nn(f,{print:l.print},null,u,q),se(f,{paper:e},h,q,m.w,m.h,o),i&&sn(f,c("book_new"),h+m.w-44,q-9,30),l.stories.
forEach((p,g)=>{let k=l.print.room[g];f.lies.push({picture:p.picture,x:u+k.x,y:q+k.y,w:k.w,h:k.h}),se(f,{take:p.id},u+k.x,q+k.y,k.w,k.h,p.name)}),ml(f,n),dl(f,s,c,a),jt(f),f}function pq(e,t,l,o=88){
let{x:n}=e;E(n,Jt,t-4,l-4,o+8,140),de(n,"#d5c29a",t-4,l-4,o+8,140),E(n,"#fff9ea",t-3,l+135,o+6,1);for(let s=t-1;s<t+o;s+=5)E(n,"#c3ab7d",s,l+134,3,1);for(let s=l;s<l+130;s+=5)for(let r of[
t-3,t+o+2])E(n,"#c3ab7d",r,s,1,3)}function Hs(e,t,l,o=88){let{top:n}=e;for(let s=14;s<133;s++)for(let[r,a,i]of[[o*.9,9,"24"],[o*.9+14,3,"1c"]]){let c=Math.round(r-(s-14)*.55),f=Math.
max(0,c),h=Math.min(o,c+a);h>f&&E(n,`#ffffff${i}`,t+f,l+s,h-f,1)}for(let s=0;s<o;s++){let r=Math.abs(s-o/2+.5),a=r<15?14+Math.round(Math.sqrt(225-r*r)*.5):14;E(n,"#ffffff66",t+s,l+
a,1,1)}}var at={w:46,h:42};function qa(e,t,l){let o=l?at.w-2:at.w,n=l?Oe:Oe+8,s=l?338:Xe*2-16,r=e.length,a=Math.floor((s-o)/Math.max(1,r-1));if(a>=o)return e.map((f,h)=>({a:n+h*Math.
min(o+4,a),w:o,seen:o}));let i=e.indexOf(t),c=Math.floor((s-2*o)/Math.max(1,r-2));return e.map((f,h)=>({a:n+h*c+(h>i?o-c:0),w:o,seen:h===i||h===r-1?o:c}))}function fa(e,t,l,o,n,s,r){
let a=o-(s?4:0),i=Be+18-a;O0(e,E0,l,a,n,i,3),O0(e,K0(t.colour,"#ffffff",r?.5:.18),l+1,a+1,n-2,i,3),E(e,K0(t.colour,"#ffffff",.75),l+4,a+1,n-8,1),e.drawImage(t.head,l+Math.round((n-
t.head.width)/2),a+3+at.h-t.head.height)}var wq=(e,t,l)=>o=>{let[n,s]=_0(t,at.h+6),r={top:s};fa(s,e,0,4,t,!0,!0),lo(r,t-9,6,l);let[a,i]=_0(n.width*o,n.height*o);return i.drawImage(
n,0,0,a.width,a.height),no(i,o,r.high),a};function*Vs({who:e,crew:t,slots:l,kept:o,page:n,turns:s,half:r,news:a},i){let c=yield*ul("cards",i,r,a),{x:f}=c,h=Be-at.h-2,u=qa(t.map(O=>O.
id),e.id,r),q=_0(K.w,K.h);t.forEach((O,A)=>{let{a:x,w:_,seen:v}=u[A],j=O.id===e.id,P=!j&&a?.of(O.id);fa(q[1],O,x,h,_,j,j),se(c,{who:O.id},x,h-4,v,at.h+6,Gs(i,O.name,P),{on:j,...v<_?
{rise:wq(O,_,P)}:{lit:[1,5,1,0]}})}),yield;let m=_0(K.w,K.h);m[1].drawImage(c.c,0,0),f.clearRect(0,0,K.w,K.h),f.drawImage(q[0],0,0),f.drawImage(m[0],0,0),yield,O0(f,E0,W0-1,x0+6,50,
49,4),O0(f,Y0[1],W0,x0+7,48,47,4),O0(f,K0(e.colour,"#ffffff",.62),W0+2,x0+9,44,43,3),f.drawImage(e.head,W0+2+Math.round((44-e.head.width)/2),x0+52-e.head.height),c.title(e.name,W0+
58,x0+29,{colour:ze}),c.small(e.count,W0+284,x0+28,{colour:ye,size:9,align:"right"});let p=e.all,g=226;O0(f,E0,W0+58,x0+38,g,11,2),O0(f,"#fff9ea",W0+59,x0+39,g-2,9,1);for(let O=0;O<
p;O++){let A=W0+60+Math.round(O*(g-4)/p),x=W0+60+Math.round((O+1)*(g-4)/p)-1,_=["#ff9fb2","#ffc78f","#f7dc74","#a9ecb4","#9fdcff","#c3b2ff"][O%6];E(f,O<e.got?_:"#eadcbb",A,x0+40,x-
A,7),O<e.got&&(E(f,"#ffffffaa",A,x0+40,x-A,2),E(f,"#00000022",A,x0+46,x-A,1))}let k=(O,A)=>[(O?ge+4:W0)+A%3*98,x0+63+Math.floor(A/3)*144],y=function*(O,A){let x=0;for(let _ of A){yield;
let[v,j]=k(O,x),P=_?.laid?_.laid.print.w:88;if(pq(c,v,j,P),_?.laid)nn(c,_.laid,_.cut,v,j),se(c,{take:_.id},v,j,P,132,_.name),Hs(c,v,j,P),_.fresh&&sn(c,i("book_new"),v+P-24,j-7,30);else if(_?.
shape){O0(f,"#dfcda5",v+4,j+4,80,124,2);for(let R=0;R<124;R++)for(let V=0;V<80;V++)(V+R)%8===0&&(V-R+800)%8===0&&E(f,"#d3bf93",v+4+V,j+4+R);let U=qq(_.shape,"#bda678"),[G,z]=_0(78,
84);z.drawImage(U,Math.round(39-U.width/2),82-U.height),f.drawImage(G,v+5,j+6),c.small(_.hint,v+44,j+108,{colour:"#8f7849",align:"center",size:7.6,most:74}),c.small(_.nr,v+44,j+120,
{colour:"#a8925f",align:"center",size:7}),Hs(c,v,j,P)}else Hs(c,v,j,P);x+=P>100?2:1}};return yield*y(0,l),c.title(i("book_rest"),ge+4,x0+29,{colour:ze}),c.small(e.rest,ge+4,x0+45,{
colour:ye,size:9}),yield*y(1,o),ml(c,n),dl(c,s,i,a),t.forEach((O,A)=>lo(c,u[A].a+u[A].seen-5,h+2,O.id!==e.id&&a?.of(O.id))),jt(c,"#4f83cc"),c}function Js({crew:e,name:t,count:l,since:o},n){
let a=new Ne(372,452),{x:i}=a,c=14,f=22,h=332,u=404;fn(a);for(let A=5;A>0;A--)O0(i,"rgba(24,16,40,.07)",c-2,f+A+3,h+6,u+1,3);O0(i,E0,c+6,f+4,h,u-5,3);for(let A=0;A<5;A++)E(i,A%2?"#\
c9b48a":"#f3e6c6",c+h+A,f+7,1,u-11);aa(i,c,f,h,u);for(let A=0;A<24;A++)E(i,`rgba(30,10,10,${[.35,.2,.1,.05][Math.min(3,Math.abs(A-21))]??0})`,c+2+A,f+4,1,u-8);for(let A of[40,120,270,
350])E(i,Y0[0],c+2,f+A+5,20,1),E(i,Y0[1],c+2,f+A,20,5),E(i,Y0[3],c+2,f+A+1,20,1);fq(i,c+34,f+12,h-48,u-25),Bs(i,c+h-3,f+2,-1,1,40),Bs(i,c+h-3,f+u-3,-1,-1,40);let q=c+54,m=f+108,p=244,
g=190;O0(i,we[0],q-7,m-7,p+14,g+14,5),O0(i,Y0[0],q-5,m-5,p+10,g+10,4),O0(i,Y0[2],q-4,m-4,p+8,g+8,3),O0(i,Y0[1],q-3,m-3,p+6,g+6,3),de(i,E0,q-1,m-1,p+2,g+2);let k=e.view(p,g);i.drawImage(
k,q,m);for(let A=0;A<g;A++){let x=Math.round(p*.8-A*.7);for(let[_,v]of[[0,20],[28,5]]){let j=Math.max(0,x+_),P=Math.min(p,x+_+v);P>j&&E(i,"#ffffff1c",q+j,m+A,P-j,1)}}se(a,{tab:"day\
s"},c,f,h,u,n("book_open"),{lit:[h,0,0,0]});let y=q+p/2;O0(i,we[0],y-87,f+31,174,52,5),O0(i,Y0[0],y-85,f+33,170,48,4),O0(i,Y0[2],y-84,f+34,168,46,3),O0(i,Y0[1],y-82,f+36,164,42,3),
O0(i,rn,y-81,f+37,162,40,3),de(i,Jt,y-78,f+40,156,34),a.title(t,y,f+63,{colour:we[0],align:"center"}),(A=>{for(let x=0;x<70;x++)for(let _ of[-1,1])E(i,x%9===8?Y0[3]:Y0[1],y+_*(12+x),
A);pe(i,["...g...","..gwg..",".gwggg.","gwggggg",".ggggg.","..ggg..","...g..."],{g:Y0[1],w:Y0[3]},y-3,A-3)})(f+326),a.small(l,y,f+350,{colour:Y0[2],align:"center",size:9.6}),a.small(
o,y,f+364,{colour:"#d8a583",align:"center",size:8.4});for(let A=f+u-4;A<448;A++)for(let x=0;x<9;x++)Math.abs(x-4)>=A-452+9&&E(i,x<1||x>7?"#8d2c35":x<3?"#dc6d73":"#c8414b",c+60+x,A);
return a}function ha({laid:e,cut:t,w:l,tall:o,below:n,foot:s=0}){let{w:r,h:a}=e.print,i=n?a+14:0,c=n?i+o:Math.max(a,o),f=n?36+l:40+r+20+l,h=40+c+s,u=new Ne(f,h),{x:q}=u,m=n?Math.round(
(f-r)/2):16,p=n?18:16+Math.round((c-a)/2);fn(u);for(let g=4;g>0;g--)O0(q,"rgba(24,16,40,.07)",2-g/2,g+3,f-6,h-8,4);return O0(q,E0,3,2,f-6,h-7,4),O0(q,we[1],4,3,f-8,h-9,4),O0(q,we[3],
5,3,f-10,1,0),O0(q,rn,8,7,f-16,h-17,3),u.lies.push({laid:e,cut:t,x:m,y:p}),qn(q,m+1,p+1,r-2,a-2),{p:u,x:q,W:f,high:c,down:i,left:m,top:p,c:n?18:r+40}}function ua(e,{laid:t,left:l,top:o},n,s){
let{hole:r}=t.print;return n.map(([a,i,c])=>{let f=Math.max(0,c[0]+t.dx),h=Math.max(0,c[1]+t.dy),u=Math.min(r.w,c[2]+t.dx)-f,q=Math.min(r.h,c[3]+t.dy)-h,m=[l+r.x+f,o+r.y+h,u,q];return u>
4&&q>4&&se(e,s(a),...m,i,{lit:[0,0,0,0]}),[a,m]})}var ma=(e,t,l,o)=>{pe(e.x,["kk...kk",".kk.kk.","..kkk..","..kkk..",".kk.kk.","kk...kk"],{k:ye},t-26,l+18),se(e,o,t-31,l+12,18,18,"\
close")};function da(e,t,l,o,n,s,r){let a=(r-4)/t.length;O0(e.x,Jt,n-1,s,r-2,20,2),t.forEach(([i,c],f)=>{let h=Math.round(n+f*a),u=Math.floor(a);i===l&&(O0(e.x,E0,h,s+1,u,18,2),O0(
e.x,"#fffdf7",h+1,s+2,u-2,16,2)),e.small(c,h+u/2,s+13,{colour:i===l?ze:ye,align:"center",size:9,most:u-6}),se(e,o(i),h,s+1,u,18,c,{on:i===l,lit:[1,1,1,1]})})}function pa(e,t,l,o,n){
let s=n-2-6*(t.length-1),r=l-1;for(let[a,i,c,f]of t){let h=Math.round(s*c);O0(e.x,E0,r,o,h,24,3),O0(e.x,f?"#d99a2b":Jt,r+1,o+1,h-2,22,2),O0(e.x,f?"#f3c74b":"#fffdf7",r+1,o+1,h-2,19,
2),e.small(a,r+h/2,o+14,{colour:ze,align:"center",size:9.6,most:h-8}),se(e,i,r,o,h,24,a,{lit:[1,1,1,2]}),r+=h+6}}var Xs=(e,t,l)=>it(e,"idle",0,t,void 0,l);function Zs(e,t,l,o,n){let[
s,,[r,a]]=ra(e,"idle",0,t,l),[i,c]=e.mouth||[e.body.w*.4,e.body.h*.5],[f,h]=_0(o,n);return E(h,"#fffdf7",0,0,o,n),h.drawImage(s,-Math.max(r-3,Math.round(e.feet.x-i-o*.42)),-Math.min(
e.feet.y+1-n,Math.max(a-2,Math.round(e.feet.y-c-n*.62)))),f}var eo=32,wa=e=>e>6?270:222,hn=e=>Math.min(45,Math.floor((wa(e)+2)/e)),sa=186,Qs=e=>e.every(t=>t.height<=51)?3:2;function er({
laid:e,cut:t,name:l,under:o,people:n,who:s,kinds:r,kind:a,items:i,rows:c,pages:f,hint:h,keys:u,close:q,below:m}){let{w:p}=e.print,g=m?Math.max(270,p):222,k=ha({laid:e,cut:t,w:g,tall:322,
below:m}),{p:y,x:O,W:A,c:x,down:_}=k,v=(g+2)/3,j=Math.floor(v)-4,P=sa/c-4;y.title(l,x,_+33,{colour:ze,most:g-26,lines:1}),y.small(o,x,_+48,{colour:ye,size:9,most:g-4}),ma(y,A,_,q);
let U=ua(y,{laid:e,...k},n,c0=>({dress:c0})).find(([c0])=>c0===s)?.[1];U&&n.length>1&&pe(y.top,["kkkkkkkkk","kyyyyyyyk",".kyyyyyk.","..kyyyk..","...kyk...","....k...."],{k:E0,y:Y0[2]},
Math.round(U[0]+U[2]/2)-4,Math.max(k.top+e.print.hole.y+1,U[1]-8));let G=_+60;r.length>1&&da(y,r,a,c0=>({kind:c0}),x,G,g),G+=28,i.forEach(([c0,H,D0,L0],ae)=>{let te=Math.round(x-1+
ae%3*v),ce=G+Math.floor(ae/3)*(P+4),{width:X0,height:he}=D0,qe=[1,1.5,2].find(ie=>X0<=(j-2)*ie&&he<=(P-6)*ie)||3;O0(O,E0,te,ce,j,P,2),O0(O,L0?"#fdeeb8":"#fffdf7",te+1,ce+1,j-2,P-2,
1),E(O,L0?"#f3d98c":Jt,te+2,ce+P-9,j-4,7),y.lies.push({picture:D0,x:te+Math.round((j-X0/qe)/2),y:ce+P-5-Math.round(he/qe),w:X0/qe,h:he/qe}),L0&&[Y0[2],Y0[1]].forEach((ie,J0)=>de(y.
top,ie,te-J0-1,ce-J0-1,j+2+2*J0,P+2+2*J0)),se(y,{piece:c0},te,ce,j,P,H,{on:L0,lit:[1,1,1,1]})}),G+=sa;let[z,R]=f,V=(c0,H,D0)=>{let L0=c0<0?z>0:z<R-1;pe(O,D0,{k:L0?ze:"#d9cbae"},H,G+
4),L0&&se(y,{turn:c0},H-7,G-2,19,18,String(z+c0+1),{lit:[0,0,0,0]})};return h&&y.small(h,x,G+10,{colour:ye,size:8.4,most:g-66}),R>1&&(V(-1,x+g-56,["..kk",".kk.","kk..",".kk.","..kk"]),
y.small(`${z+1} / ${R}`,x+g-30,G+10,{colour:ze,size:9,align:"center"}),V(1,x+g-9,["kk..",".kk.","..kk",".kk.","kk.."])),pa(y,u,x,G+20,g),y}function oo({laid:e,cut:t,name:l,under:o,
rows:n,keys:s,more:r,says:a,lines:i=0,strip:c,close:f,renames:h,below:u,people:q=[]}){let{w:m}=e.print,p=u?Math.max(270,m):wa(q.length),g=p<270?5:6,k=([,H,,,D0])=>D0?eo+18:H[0][2]?
13+28*Math.ceil(H.length/g):40,y=n.reduce((H,D0)=>H+k(D0),0),O=115+y+12*i,A=ha({laid:e,cut:t,w:p,tall:O,below:u,foot:c?68:0}),{p:x,x:_,W:v,high:j,down:P,c:U}=A,G=16;ua(x,{laid:e,...A},
q,H=>({dress:H}));let z=x.title(l,U,P+33,{colour:ze,most:p-(h?42:26)});h&&(pe(_,[".....kk","....kyk","...kyk.","..kyk..",".kyk...","kwk....","kk....."],{k:ye,y:"#f3c74b",w:"#fffdf7"},
v-46,P+18),x.name={x:U-3,y:P+16,w:p-24,h:22});let R=P+33+(z-1)*14;x.small(o,U,R+15,{colour:ye,size:9,most:p}),ma(x,v,P,f);let V=R+28;for(let H of n){let[D0,L0,ae,te,ce]=H,X0=ce?hn(
L0.length):45,he=X0-3,qe=ce?eo:23;if(x.small(D0,U,V+6,{colour:ye,size:8.4}),L0[0][2]){x.small(L0.find(([ie])=>ie===ae)?.[1]||"",U+p-3,V+6,{colour:ze,size:8.4,align:"right"}),L0.forEach(
([ie,J0,Ke],bt)=>{let Ye=U-1+(ce?bt:bt%g)*X0,Re=V+11+(ce?0:Math.floor(bt/g)*28),zt=ie===ae;O0(_,E0,Ye,Re,he,qe+2,1),x.lies.push({picture:Ke,x:Ye+1,y:Re+1,w:he-2,h:qe}),zt&&[Y0[2],Y0[1],
E0].forEach((ve,Mt)=>de(x.top,ve,Ye-Mt+1,Re-Mt+1,he-2+2*Mt,qe+2*Mt)),se(x,te(ie),Ye,Re,he,qe+2,J0,{on:zt,lit:[1,1,1,1]})}),V+=k(H);continue}da(x,L0,ae,te,U,V+11,p),V+=k(H)}pa(x,s,U,
V+6,p);let c0=V+46;if(a&&a.forEach((H,D0)=>x.small(H,U,c0+D0*12,{colour:ye,size:8.6,most:p})),r){c0+=i*12+10;let H="#b3483f",D0=Math.ceil(Bl(r[0],9))+32;O0(_,H,U,c0-14,D0,21,3),O0(
_,"#fff6ee",U+1,c0-13,D0-2,19,2),pe(_,["...kkk...","kkkkkkkkk",".........",".kkkkkkk.",".k.k.k.k.",".k.k.k.k.",".k.k.k.k.",".kkkkkkk."],{k:H},U+8,c0-8),x.small(r[0],U+22,c0,{colour:H,
size:9}),se(x,r[1],U,c0-14,D0,21,r[0],{lit:[1,1,1,1]})}if(c){let H=26+j+6,D0=c.cuts.length,L0=(v-32)/D0,ae=(X0,he)=>{let qe=Math.round(G+he*L0),ie=Math.floor(L0)-3;E(_,E0,qe,H,ie,38);
let[J0,Ke]=_0((ie-2)*2,72);Ke.drawImage(c.back,Math.round((J0.width-c.back.width)/2),0),Bt(Ke,X0,J0.width,72),X0&&Ke.drawImage(X0,Math.round(J0.width/2-132),c.down),x.lies.push({picture:J0,
x:qe+1,y:H+1,w:ie-2,h:36})};c.cuts.forEach(ae),ae(c.now,c.at);let te=Math.round(G+c.at*L0),ce=Math.floor(L0)-3;for(let X0=1;X0<4;X0++)de(x.top,X0===3?E0:Y0[X0===1?2:1],te-X0,H-X0,ce+
2*X0,38+2*X0);de(x.top,E0,te,H,ce,38),x.strip={x:G,y:H-3,w:v-32,h:44,many:D0},x.small(c.words[0],G,H+52,{colour:ye,size:8.4}),x.small(c.words[1],v/2,H+52,{colour:ye,size:8.4,align:"\
center"}),x.small(c.words[2],v-19,H+52,{colour:ye,size:8.4,align:"right"})}return x}function tr({laid:e,cut:t,word:l,keys:o}){let{w:n,h:s}=e.print,r=Math.max(176,n+24),a=s+66,i=new Ne(
r,a),{x:c}=i,f=Math.round((r-n)/2);fn(i),O0(c,E0,0,0,r,a,3),O0(c,rn,1,1,r-2,a-2,2),E(c,Jt,3,a-3,r-6,1),i.title(l,r/2,20,{colour:ze,align:"center",most:r-16,lines:1}),qn(c,f+1,28,n-
2,s-1),i.lies.push({laid:e,cut:t,x:f,y:27});let h=Math.min(r-16,184)-8,u=Math.round((r-h-8)/2);for(let[q,m,p,g]of o){let k=Math.round(h*p),y=a-31;O0(c,E0,u,y,k,23,3),O0(c,g?"#d99a2\
b":Jt,u+1,y+1,k-2,21,2),O0(c,g?"#f3c74b":"#fffdf7",u+1,y+1,k-2,18,2),i.small(q,u+k/2,y+14,{colour:ze,align:"center",size:9.6,most:k-6}),se(i,m,u,y,k,23,q,{lit:[1,1,1,2]}),u+=k+4}return i}
function*un(e,t){let[l,o]=_0(e.w*t,e.h*t);o.drawImage(e.c,0,0,e.w*t,e.h*t),yield;for(let{laid:n,cut:s,picture:r,x:a,y:i,w:c,h:f}of e.lies)o.imageSmoothingEnabled=!!r&&t%2>0,r?o.drawImage(
r,a*t,i*t,c*t,f*t):o.drawImage(Le(n,s,t)[0],a*t,i*t),yield;o.imageSmoothingEnabled=!1,o.drawImage(e.over,0,0,e.w*t,e.h*t),yield;for(let n of[e.words,e.high||[]])no(o,t,n);return l}
var no=(e,t,l)=>l?.length&&Ss(e,l,t);var so={};ll(so,{book:()=>gq,framed:()=>yq});var ga=(e,t,l)=>{let[o,n]=_0(e,t);return l((s,r,a,i=1,c=1)=>E(n,s,r,a,i,c),n),o},gq=()=>ga(30,36,e=>{e("#c9b48a",26,4,2,28),e("#f3e6c6",26,5,1,26),e(E0,28,4,1,28),e(E0,26,3,2),e(E0,
26,32,2),e(E0,1,2,25,32),e(E0,2,1,23,34),e("#7d4030",2,2,23,32),e("#96523d",3,2,21),e("#5b2c22",2,32,23,2),e("#5b2c22",2,3,4,30);for(let t of[6,14,24])e("#d59a34",2,t,3,2),e("#f5cf\
6b",2,t,3);for(let t=0;t<5;t++)e(t>3?"#8a5a1c":"#f5cf6b",20+t,2,1,t+1),e(t>3?"#8a5a1c":"#d59a34",20+t,33-t,1,t+1);e("#8a5a1c",8,6,13,6),e("#f5cf6b",8,6,13,5),e("#fdf4df",9,7,11,3),
e("#5b2c22",11,8,7),e("#8a5a1c",8,14,14,13),e("#f5cf6b",8,14,14,12),e("#8fc3ee",9,15,12,6),e("#ffffff",11,16,4),e("#e6f0fa",9,20,12,5),e("#e0662f",10,19,2,4),e("#a8683c",13,20,3,3),
e("#ffffff",17,19,2,4),e("#6cc24a",19,21,2,2),e("#c8414b",10,34,3,2)}),ct=8;function yq(e,t,l=200){let[o,n,s]=e.box,r=Math.max(72,Math.min(l,s-o+14)),a=Math.max(62,Math.min(130,e.ground-
n+22)),i=a-10,c=r+2*ct,f=a+2*ct;return ga(c,f+6,(h,u)=>{for(let p of[12,c-20])h(E0,p,f,8,6),h("#8a5a30",p+1,f,6,5);h(E0,1,0,c-2,f),h(E0,0,1,c,f-2),h("#b07a45",1,1,c-2,f-2),h("#d59c\
62",2,1,c-4,2),h("#d59c62",1,2,2,f-5),h("#8a5a30",2,f-4,c-4,3),h("#8a5a30",c-4,3,3,f-5);for(let p of[3,c-5])for(let g of[3,f-5])h("#f5cf6b",p,g,2,2);h("#f5cf6b",ct-2,ct-2,r+4,a+4),
h("#8a5a1c",ct-2,ct+a+1,r+4),h(E0,ct-1,ct-1,r+2,a+2);let[q,m]=_0(r,a);m.drawImage(Je({w:r,h:a,feet:i,...Se(e),aside:Math.round(r/2-(o+s)/2)}),0,0),Bt(m,t,r,a),m.drawImage(t,Math.round(
r/2-(o+s)/2),i-e.ground);for(let p=0;p<a;p++)E(m,"#ffffff2c",r-16-Math.round(p*.3),p,6,1);u.drawImage(q,ct,ct)})}var We={};ll(We,{boxWith:()=>Aq,change:()=>ya,dressed:()=>$q,instead:()=>ba,parts:()=>Oa,places:()=>sr,racks:()=>kq,shows:()=>Oq,wearing:()=>nr,wearsIt:()=>ka,worn:()=>Ma});var pl=e=>String(e).split("+"),or=["head","neck","hand"],ro=(e,t)=>or.find(l=>e.slots?.[l]?.includes(t)),Tt=e=>e.wear[0].id;function kq(e,t,l=""){let o=n=>n.id===Tt(e)||t(n.id)||pl(
l).includes(n.id);return[...or,"full"].map(n=>{let s=e.wear.filter(r=>(ro(e,r.id)||"full")===n&&r.id!==Tt(e)&&o(r));return[n,s.length?[e.wear[0],...Jn(s)]:[]]}).filter(([,n])=>n.length)}
function ya(e,t,l,o){return o!==Tt(e)?Kn(e,t,o):(l==="full"?[]:pl(t).filter(s=>s!==Tt(e)&&ro(e,s)!==l)).join("+")||Tt(e)}var ka=(e,t,l,o)=>o===Tt(e)?!pl(t).some(n=>n!==o&&(ro(e,n)||
"full")===l):pl(t).includes(o);function ba(e,t,l,o){if(o===t)return l;let n=r=>pl(r).some(a=>a!==Tt(e)&&!ro(e,a));if([t,l,o].some(n))return o;let s=(r,a)=>pl(r).find(i=>ro(e,i)===a);
return or.map(r=>s(o,r)===s(t,r)?s(l,r):s(o,r)).filter(Boolean).join("+")||Tt(e)}var bq=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function nr(e,t){let{pack:l,shown:o,wears:n}=e,
[s,r,a]=o,i=l.dress(...n),c=Object.fromEntries(Object.entries(a).filter(([f,h])=>!(f in i&&bq(h,i[f]))));return{...e,px:null,shown:[s,r,{...l.dress(t,n[1]),...c}],wears:[t,n[1]]}}function Ma({
poses:e,still:t}){let l=new Map;for(let o of[e.frames[t],...e.frames])for(let n of o)n.pet&&!l.has(n.pet)&&l.set(n.pet,n.wears);return l}var Mq=(e,t,l)=>e.pet&&l[e.pet]?nr(e,ba(e.pack,
t.get(e.pet)[0],l[e.pet],e.wears[0])):e,xa=(e,t,l,o,n)=>{let s=Ma(e);return tn(e.poses.frames[t],o,n).map(r=>Mq(r,s,l))};function xq(e,t,l,o){let n=sr(xa(e,e.still,t,l,o)).reduce((a,[
,i])=>ht(a,i),null);if(!n)return 0;let[s,r]=[Math.floor(n[0]),Math.floor(Ae.w-n[2])];return s<0&&r>0?Math.min(-s,r):r<0&&s>0?-Math.min(-r,s):0}function Oa(e,t,l,o,n){let s=xa(e,t,l,
o,n),r=Object.keys(l).length?xq(e,l,o,n):0;return r?s.map(a=>({...a,m:a.m.map((i,c)=>c===4?i+r:i)})):s}function Oq(e,t,l,o){let{pack:n}=e,s=a=>{let[i,c,f]=nr(e,a).shown;return n.draw(
i,c,f)},r=s(t);return o.slice(0,4).some(a=>ka(n,t,l,a.id)?!1:s(ya(n,t,l,a.id)).some((c,f)=>c!==r[f]))}function $q(e,t,l,o){let n=[];return e.cuts.forEach((s,r)=>Object.defineProperty(
n,r,{enumerable:!0,configurable:!0,get(){let[a,i]=_0(Ae.w,e.cuts[0].height);return il(i,Oa(e,r,t,l,o),0,0),e.dark?.[r]&&(a.dark=e.dark[r]),e.on&&(a.on=e.on[r]),Object.defineProperty(
n,r,{value:a,enumerable:!0}),a}})),{...e,cuts:n}}function sr(e){let t=new Map;for(let l of e)l.pet&&t.set(l.pet,ht(t.get(l.pet),Ve(l)));return[...t].filter(([,l])=>l)}var Aq=(e,t)=>sr(
t).reduce((l,[,o])=>ht(l,o),e).map((l,o)=>Math.round(Math.min(o%2?Ae.most:Ae.w,Math.max(0,l))));var Sq=Object.keys(Ps),Eq=4,ao=()=>Promise.all([B.fonts.load(`19px '${$s}'`),B.fonts.load(`700 9px '${As}'`)]);function io({list:e,i:t,only:l,store:o,now:n,film:s=!0,from:r,later:a=i=>i()}){
let i=fs(hs(e,t),t),c=i[t],f=l||c.on?.by||c.crew[0]?.id,h=vs(c,f);if(!h)return null;let{l:u,still:q}=s?js(i,t,r):{l:[c],still:0},m=Uo([c,...u],h,f),p=u.map(g=>Uo([g],h,f)?.on??1);return{
...O4({m:c,at:h,store:o,now:n}),box:h.box,ground:h.ground,...m&&{stage:{scene:m.scene,x:Math.round(m.x-h.left),flip:m.flip}},cuts:u.map(g=>a(()=>Is(g,h,f))),ms:u.map((g,k)=>Math.min(
2e3,Math.round((u[k+1]?.t??g.t+100)-g.t))),still:q,...s&&{span:[u[0].t,u.at(-1).t+100]},...u.some(g=>g.dark)&&{dark:u.map(g=>g.dark||0)},...m&&s&&p.some(g=>g<1)&&{on:p},...s&&{poses:G4(
u,h,f)}}}var mn=(e,t)=>{let{l}=js(e,t);return[l[0].t,l.at(-1).t+100]},vq=e=>new Proxy({},{get:(t,l)=>e(`card_${String(l)}`)}),wl=(e,t,{t:l,face:o,visit:n,title:s,from:r,low:a,issue:i})=>({
little:D4,paper:Ls}[t]||Ps[t])({facts:{...$4(e,l),...s&&{name:s},...r&&{who:r}},cut:e,look:Se(e),words:vq(l),face:o,visit:n,low:a,issue:i}),rr=(e,t,l)=>new Promise((o,n)=>Le(wl(e,t,
l),e.cuts[e.still],Eq)[0].toBlob(s=>s?s.arrayBuffer().then(r=>o(new Uint8Array(r))):n(new Error("no picture")),"image/png")),ar=(e,t,l)=>{let o=t==="postcard"?2:3,n=wl(e,t,l),s=Le(
n,e.cuts[0],o),{width:r,height:a}=s[0],i=0;return K4(r,a,f=>e.cuts[f]?(Le(n,e.cuts[f],o,s,i),i+=e.ms[f],s[1].getImageData(0,0,r,a).data):null,e.ms,l.rest)},ir=(e,t,l)=>{let n=wl(e,
t,l),s=Le(n,e.cuts[0],4),r=0,a=0;for(;e.sound&&a<e.sound.from&&r<e.cuts.length-1;)a+=e.ms[r++];let i=c=>(Le(n,e.cuts[r+c],4,s,a),a+=e.ms[r+c],s[0]);return ta({w:s[0].width,h:s[0].height,
draw:i,ms:e.ms.slice(r),sound:e.sound})},cr=(e,t,l)=>({cuts:Array.from({length:l},(o,n)=>t[Math.round(n/(l-1)*(t.length-1))]),back:Je({w:150,h:72,feet:62,...Se(e)}),down:62-e.ground});
function qr({list:e,at:t,only:l,from:o,to:n,n:s,look:r}){let a=fs(hs(e,t),t),i=l||a[t].on?.by||a[t].crew[0]?.id,c=vs(a[t],i),f=62-r.ground,h=u=>Is(a[u],c,i);return{one:h,cuts:Array.
from({length:s},(u,q)=>h(Math.round(o+q/(s-1)*(n-o)))),back:Je({w:150,h:72,feet:62,...Se(r)}),down:f}}var hr=[[334,668],[26,360]],Ze=K.w-hr[0][1]+hr[0][0],ur=Math.PI*1.4793,gl=22,Iq=.145;function jq(e){let t=K.y+K.tall/2,l=(o,n,s,r)=>{let a=1-Iq*o/gl,i=Math.round(t+(s-t)*a);E(e,n,B0.
x-1-o,i,1,Math.round(t+(s+r-t)*a)-i)};for(let o=0;o<gl+3;o++){let n=o/gl,s=o<2?"#b0946a":K0("#d3bd93","#efe0bf",Math.min(1,n*1.6));for(let r=5;r>0;r--)l(o,"rgba(24,16,40,.07)",K.y,
K.tall+r);if(l(o,E0,K.y,K.tall),o!==gl+2&&(l(o,o>gl?"#96523d":"#7d4030",K.y+2,K.tall-4),l(o,"#b06b50",K.y+2,1),!(o>gl-4))){for(let r=4;r>0;r--)l(o,r%2?"#a58c62":"#e3d2ac",B0.y,B0.h+
r);l(o,s,B0.y,B0.h)}}}function Tq(e){for(let t=0;t<26;t++){let l=(1-t/26)**2;for(let o=0;o<B0.h;o++)l>Ht(B0.x+t,o)*1.15&&E(e,t<1?"#a98a5c":t<3?"#cbb185":t<7?"#e2cfa8":"#f3e6c8",B0.
x+t,B0.y+o)}}function $a(e,t,l,o,n){let[s,r]=hr[o],[a,i]=_0(Ze*l,K.h*l),c=(p,g,k,y,O,A=y)=>i.drawImage(t,p*l,y*l,k*l,O*l,g*l,A*l,k*l,O*l);c(0,0,Ze,0,K.y),c(B0.x,B0.x,s-B0.x,K.y,K.h-
K.y),c(r,s,K.w-r,K.y,K.h-K.y),c(40,B0.x,304,K.y,4);for(let p of[K.y,B0.y+B0.h])c(60,B0.x,30,p,p===K.y?B0.y-p:K.h-p);o||(c(r,s,B0.x+B0.w*2-r,B0.y+60,50,B0.y),c(300,s,14,B0.y-3,3)),i.
save(),i.scale(l,l),jq(i),Tq(i),jt({x:i,top:i},e.ribbon,B0.x-8),i.restore();let f=e.spots.filter(p=>(p.y<K.y?p.x<Ze:p.x+p.w/2<s||p.x+p.w/2>=r)&&!(p.does.turn&&p.fold===(o?-1:1))).map(
p=>p.y>=K.y&&p.x+p.w/2>=r?{...p,x:p.x-(r-s)}:p),h={top:i,spots:f};i.save(),i.scale(l,l);let{news:u}=e,q=u&&u[o?"back":"on"]+u.here.filter(p=>p.side!==o&&!p.guest).length;o?hl(h,-1,
B0.x,n,q):hl(h,1,B0.x+B0.w*2-1-(r-s),n,q),i.restore(),no(i,l,h.high);let{note:m}=e;return{picture:a,p:{...e,w:Ze,spots:f,note:m&&o?{...m,x:m.x-(r-s)}:void 0}}}var co={plain:{colour:"#8d5a34",b:4,tag:"#b99a6c"},carved:{colour:"#c0713c",b:5,tag:"#cb8450"},silver:{colour:"#b4b8c8",b:6,tag:"#c3c7d6"},gold:{colour:"#dca33a",b:7,tag:"#e2b041"}},
Nq=[".ooooo...","ohhhmoo..","ohdddmmoo","ohdmddooo","omddo....","omdo.....","oomo.....",".ooo.....","..o......"],_q=[".......mmm.......",".....mmhhhmm.....","....mhohohohm....","..\
m.mhohohohm.m..",".mdmmdhohohdmmdm.","mdhdmmdhohdmmdhdm",".mddddmmmmmddddm."],zq=[".........h.........","....h...hoh...h....","....oh..ogo..ho....",".....oohhGhhoo.....","..mm..ogg\
ogggo..mm.",".mddm.oooooooo.mddm","mdhhdmdddddddmdhhdm",".mdddmmmmmmmmmdddm.","...mmoooooooomm...."],Aa="#d8344a",Sa="#3a8fe0",Ea=(e,t)=>{let[l,,o,n]=ol(e);return{o:e,d:l,m:o,h:n,g:t,
G:t&&Nl(t,"#ffffff",.5)}},mr=(e,t,l,o,n,s,r)=>e.part(a=>t.forEach((i,c)=>[...i].forEach((f,h)=>n[f]&&a.put(l+(s?i.length-1-h:h),o+(r?t.length-1-c:c),n[f]))));function Wq(e,t,l,o,n,s,r,{
grain:a,line:i}){let[c,,f,h]=ol(r),u=o+2*s,q=n+2*s;e.part(m=>{m.rect(t-s,l-s,u,q,r);for(let p=0;p<s;p++){let g=p/(s-1),k=2*(s-p);m.rect(t-s+p,l-s+p,o+k,1,g<.34?h:g<.67?f:r),m.rect(
t-s+p,l-s+p,1,n+k,g<.34?f:r),m.rect(t-s+p,l+n+s-1-p,o+k,1,g<.34?c:g<.67?r:f),m.rect(t+o+s-1-p,l-s+p,1,n+k,g<.34?c:r)}if(a)for(let p=0;p<u;p++)p*37%23<5&&(m.put(t-s+p,l-s+2,c),m.put(
t-s+p*5%u,l+n+2,c));i&&(m.rect(t-2,l-2,o+4,1,i),m.rect(t-2,l+n+1,o+4,1,i),m.rect(t-2,l-2,1,n+4,i),m.rect(t+o+1,l-2,1,n+4,i))})}function Rq(e,t,l,o,n,s,r){let[a,,,i]=ol(r),c=Math.floor(
s/2),f=(h,u)=>{e.rect(h,u,2,2,i),e.put(h+1,u+1,a)};for(let h=2;h<o-3;h+=5)for(let u of[l-c-1,l+n+c-1])f(t+h,u);for(let h=2;h<n-3;h+=5)for(let u of[t-c-1,t+o+c-1])f(u,l+h)}function dr(e,t,l,o,n,s="\
plain",r=co[s].b){let{colour:a}=co[s],i=Object.keys(co).indexOf(s),c=Ea(a);for(let h=0;h<4;h++)e.rect(t-r+3+h,l-r+4+h,o+2*r,n+2*r,"#14081a28");if(Wq(e,t,l,o,n,r,a,{grain:!i,line:i>
2&&"#8a1f33"}),i)for(let h of[0,1])for(let u of[0,1])mr(e,Nq,h?t+o+r-8:t-r-1,u?l+n+r-8:l-r-1,c,h,u);if(i>1&&Rq(e,t,l,o,n,r,a),i>2){let h=Math.ceil(r/2)+1;for(let[u,q,m]of[[t+o/2-1,
l+n+h-3,Aa],[t-h+1,l+n/2-1,Sa],[t+o+h-3,l+n/2-1,Sa]])e.rect(u-1,q-1,4,4,"#6b4310"),e.rect(u,q,2,2,m),e.put(u,q,Nl(m,"#ffffff",.65))}let f=i>2?zq:i>1&&_q;f&&mr(e,f,Math.round(t+o/2)-
(f[0].length>>1),l-r-f.length+2,Ea(a,Aa)),e.rect(t-1,l-1,o+2,n+2,s1)}var va={heart:[".oo.oo.","ohooooo","ohooooo",".ooooo.","..ooo..","...o..."],star:["...o...","..hoo..","ohhoooo",
".ohooo.",".oo.oo.",".o...o."]},Ia=(e,t,l,o)=>va[o]&&mr(e,va[o],t-3,l-3,o==="heart"?{o:"#d8344a",h:"#ff9aa6"}:{o:"#f7d35a",h:"#fff6c8"});var Ta="court";var Na=e=>e.split("-").reverse().join("/"),wr=(e,t="")=>[...`${t}${e.name}${e.on}`].reduce((l,o)=>Math.imul(l^o.codePointAt(0),16777619)>>>0,2166136261)>>>3,ja=["harbour","beach","\
street","pond","woods","clouds","site","spring","rainforest","moon","cabin","city","cave","desert","meadow"],_a=(e,t)=>t.find(l=>l.id===e.mascot)||t[wr(e)%t.length],za=(e,t)=>t.includes(
e.place)?e.place:ja[wr(e,"place")%ja.length],Wa=e=>!e.includes(":"),Pq=e=>e.wear.map(t=>t.id).filter(t=>t!==Ta&&Wa(t)),pr=(e,t)=>[...e].sort()[Math.floor(t*e.length)];function Lq(e,t=Math.
random){let{neck:l=[],head:o=[],hand:n=[]}=e.slots||{},s=e.wear[0].id,r=[l,t()<.8||!n.length?o:n].map(i=>i.filter(c=>c!==s&&Wa(c))),a=t()<.35&&r.every(i=>i.length)?r.map(i=>pr(i,t())).
join("+"):pr(Pq(e),t());return{colour:pr(e.colours.map(i=>i.id),t()),wear:a}}function Ra(e,t){let l=0,o=Lq(t,()=>wr(e,`look${l++}`)%1e3/1e3),n=e.mascot===t.id;return{colour:n&&t.colours.
some(s=>s.id===e.colour)?e.colour:o.colour,wear:n&&e.wear&&Gn(t,e.wear)?e.wear:o.wear}}var Pa=(e,t)=>t.find(l=>l.id===e.mascot)||t.find(l=>l.id==="bruno")||t[0],La=(e,t)=>{let l=e.
mascot===t.id;return{colour:l&&t.colours.some(o=>o.id===e.colour)?e.colour:t.colours[0].id,wear:l&&e.wear&&Gn(t,e.wear)?e.wear:Ta}};var dn=80,qo=78,Dq=4,Cq=e=>e.length<6?`#${[...e.slice(1)].map(t=>t+t).join("")}`:e;function Fq(e,t,l,o,{pose:n="idle",wear:s,colour:r,dir:a=-1,centred:i}={}){t.anims[n]||(n=[t.states.
idle].flat(2).find(h=>t.anims[h]));let c=t.draw(n,0,{dir:a,...t.dress(s||t.wear[0].id,r||t.colours[0]?.id)}),f=l-t.feet.x;if(i){let[h,u]=[t.W,0];c.forEach((q,m)=>{q&&(h=Math.min(h,
m%t.W),u=Math.max(u,m%t.W))}),f=Math.round(l-(h+u)/2)}c.forEach((h,u)=>h&&e.put(f+u%t.W,o-t.feet.y+Math.floor(u/t.W),Cq(h)))}function Da(e,t,l,o,n,s,r,a){let i=q1(s,o,n,{feet:n-r});
for(let[c,f,h,u]of a)Fq(i,c,Math.round(f),n-r+h+1,u);e.paste(i,t,l);for(let c=0;c<10;c++)e.rect(t,l+c,1,1,"#ffffff30")}var Hq=[".kkkkk.","kk...kk",".....kk","....kk.","...kk..","..\
.kk..",".......","...kk..","...kk.."];function Ca(e,t,l,o,n,s=1){e.rect(t,l,o,n,"#e9dcc0");for(let i=0;i<n;i++)for(let c=0;c<o;c++)(c*7+i*3)%11===0&&e.put(t+c,l+i,"#dccba8");let r=t+
Math.round((o-7*s)/2),a=l+Math.round((n-9*s)/2);Hq.forEach((i,c)=>[...i].forEach((f,h)=>f==="k"&&e.rect(r+h*s,a+c*s,s,s,"#a58c62")))}function Fa(e,t,l,o,n,s,r,a=9){if(dr(e,t,l,o,n,
"gold",a),!s)return Ca(e,t,l,o,n,4);let i=Math.round(n*.14),c=r&&Pa(s,r),f=r?["gus","rollo","bruno"].map(q=>r.find(m=>m.id===q)).filter(q=>q&&q!==c):[],h={pose:"proud",wear:"court"},
u=[c,f[0],f[1]].map((q,m)=>q&&[q,o/2+[0,-.33,.33][m]*o,[0,3,4][m],m?h:{...h,...La(s,q)}]);Da(e,t,l,o,n,"throne",i,u.filter(Boolean))}function Ha(e,t,l,o,n,s,r){if(dr(e,t,l,o,n,s?.frame||
"plain"),!s)return Ca(e,t,l,o,n,2);let a=r&&_a(s,r);Da(e,t,l,o,n,za(s,c1),Dq,a?[[a,(o-1)/2,0,{...Ra(s,a),centred:!0}]]:[])}function Ba(e,t,l,o,n,s){gr(e,t,l,o,n,co[s?.frame||"plain"].
tag),Ia(e,t+o-1,l+1,s?.sign)}function gr(e,t,l,o,n,s="#cfa24a"){let[r,,a,i]=ol(s);if(e.part(c=>{c.rect(t+2,l,o-4,n,s),c.rect(t,l+2,o,n-4,s),c.rect(t+1,l+1,o-2,n-2,s),c.rect(t+2,l,o-
4,1,i),c.rect(t,l+2,1,n-4,a),c.rect(t+2,l+n-1,o-4,1,r),c.rect(t+o-1,l+2,1,n-4,r);for(let f=3;f<n-3;f++)for(let h=3;h<o-3;h++){let u=(h+f*.8)%70;(u<7||u>10&&u<12)&&c.put(t+h,l+f,Nl(
s,"#fff6d0",.35))}}),!(n<25)){for(let[c,f,h,u]of[[4,4,o-8,1],[4,n-5,o-8,1],[4,4,1,n-8],[o-5,4,1,n-8]])e.rect(t+c,l+f,h,u,r);for(let c of[7,o-9])for(let f of[7,n-9])e.rect(t+c,l+f,3,
3,r),e.put(t+c,l+f,i)}}var Bq=366,Uq=Bq-58,Md=Uq+34;var Gq="#4a3a30",Ua="#94806a",yr="#3a2208",Qe={x:28,y:22,w:236,h:150,b:10},pn={x:9,y:15,right:98,down:117},yl=9,kr=e=>1+Math.ceil(Math.max(0,e-yl)/(2*yl)),Ga=e=>e?1+yl+(e-1)*2*yl:0,
Kq=(e,t,l,o)=>/[^ -\u024f]/.test(t)?e.small(t,l,o,{colour:yr,align:"center",size:13,most:134}):e.title(t,l,o,{colour:yr,align:"center",most:134,lines:1});function*Ka({donors:e,packs:t,
i:l,says:o,half:n,news:s},r){let a=yield*ul("thanks",r,n,s),i=B0.y+6,c=[],f=(q,m,p)=>a.x.drawImage(q.onto(_0(1,1)[0]),m,p),h=(q,m,p,g,k,y)=>{c.push(y),q?q.link&&se(a,{visit:q.link},
m,p,g,k,r("thanks_visit",{name:y})):se(a,{tip:!0},m,p,g,k,`${y} ${r("thanks_tip")}`)},u=(q,m)=>{let p=new Eo(304,354);for(let g=0;g<yl&&m+g<=e.length;g++){let k=e[m+g],y=pn.x+g%3*pn.
right,O=pn.y+Math.floor(g/3)*pn.down,A=k?k.name||r("thanks_somebody"):r("thanks_you");Ha(p,y,O,dn,qo,k,t),Ba(p,y-2,O+qo+9,84,13,k),a.small(A,q+y+dn/2,i+O+qo+13,{colour:yr,align:"ce\
nter",size:8.4,most:76}),h(k,q+y-7,i+O-12,dn+14,qo+29,A)}f(p,q,i-5)};if(l)u(W0-6,Ga(l)),u(ge-3,Ga(l)+yl);else{let[q]=e,m=new Eo(292,248),p=W0-4,g=i+42,k=q?q.name||r("thanks_somebod\
y"):o.length?"…":r("thanks_free");a.title(r("thanks_title"),W0,B0.y+30,{colour:Gq}),a.small(r("thanks_about"),W0,B0.y+45,{colour:Ua,size:9,most:284}),Fa(m,Qe.x,Qe.y,Qe.w,Qe.h,q,t,
Qe.b),gr(m,66,196,160,40,"#d9a33c"),f(m,p,g),Kq(a,k,p+146,g+216),a.small(q?[r("thanks_first"),q.on&&Na(q.on)].filter(Boolean).join(" · "):o.length?"":r("thanks_first_free"),p+146,
g+228,{colour:"#5a3508",align:"center",size:8}),(q||!o.length)&&h(q,p+Qe.x-Qe.b,g+Qe.y-Qe.b,Qe.w+2*Qe.b,224,k),o.forEach((y,O)=>a.small(y,W0+142,g+254+O*12,{colour:Ua,align:"center",
size:9,most:284})),q&&u(ge-3,1)}return ml(a,l*2+1),dl(a,[l>0,l<kr(e.length)-1],r,s),jt(a,"#c98a2b"),a.names=c,a}var Ce={left:26,y:58,w:329,h:362},gn=Ce.left+Ce.w,kl={x:16,y:22,w:332,h:404},fo=K.wide/2,wn=44,Ya=1900,Yq="#f6ead0",Va="#7d4030",Nt={x:Ce.left,y:Ce.y,w:Ze-2*Ce.left-26,h:Ce.h},yn=e=>e*
e*(3-2*e),kn=e=>Math.max(0,Math.min(1,e)),Ja=e=>({x:e?400:40,y:60});function bn(e,t,l,o,n,s,r,a,i=0){let c=Math.round(l.w),f=[new Map,new Map],h=l.y+l.h/2,u=0,q=0,m=0;for(let p=0;p<
c;p++){let g=o+(n-o)*((p+.5)/c);u+=Math.cos(g),q+=Math.sin(g);let k=Ya/(Ya-q),y=u*k,O=f[q<-.01||g>1.5*Math.PI?0:1];for(let A=Math.floor(Math.min(m,y));A<Math.max(m,y);A++)O.get(A)?.
z>q||O.set(A,{z:q,i:p,big:k,up:y>m,dim:a*(1-Math.abs(Math.cos(g))**1.5)});m=y}return f.map(p=>()=>{for(let[g,{z:k,i:y,big:O,up:A,dim:x}]of p){let _=Math.round(l.h*O),v=(l.x+g)*t,j=Math.
round(h-_/2-k*.03)*t,P=A?s:r,U=(y+.5)/c;if(P){let z=Math.floor(U*P.w),R=P.k||t;e.drawImage(P.im,(P.x+(A?z:P.w-1-z))*R,P.y*R,R,P.h*R,v,j,t,_*t)}else{e.fillStyle=y<c-i?Yq:Va,e.fillRect(
v,j,t,_*t),e.fillStyle=Va;for(let z of i?[j,j+(_-i)*t]:[])e.fillRect(v,z,t,i*t)}let G=A?x:x*.6;G>.02&&(e.fillStyle=`rgba(58,34,16,${G})`,e.fillRect(v,j,t,_*t)),y>c-2&&(e.fillStyle=
i?E0:"#c5aa7c",e.fillRect(v,j,t,_*t))}})}var Xa=(e,t,l)=>{let[o,n]=[yn(kn((e-.16)/.84)),yn(kn(e/.86))].map(s=>(t>0?s:1-s)*l);return[o,n]},_t=(e,t,l,o,n,s,r)=>{e.save(),e.beginPath(),
e.rect(l*t,o*t,n*t,s*t),e.clip(),r(),e.restore()},Za=(e,t,l,o,n,s,r)=>{let a=Math.round(Math.min(n.w,n.w*(s+.3*r)));for(let i=0;i<a;i++)e.fillStyle=`rgba(60,36,16,${.34*r*Math.min(
1,(a-i)/70)})`,e.fillRect((o>0?l+i:l-1-i)*t,n.y*t,t,n.h*t)};function Qa(e,t,l,o,n,s){let[r,a]=s>0?[l,o]:[o,l],[i,c]=Xa(n,s,Math.PI),f=(i+c)/2,h={x:gn,y:Ce.y,w:Ce.w,h:Ce.h},u={...h,
x:Ce.left},[,q]=bn(e,t,h,i,c,{im:r,...h},{im:a,...u},.34);e.drawImage(o,0,0),_t(e,t,u.x,u.y,u.w,u.h,()=>e.drawImage(r,0,0)),_t(e,t,h.x,h.y,h.w,h.h,()=>e.drawImage(a,0,0)),Za(e,t,gn,
Math.cos(f)>0?1:-1,h,Math.abs(Math.cos(f)),Math.sin(f)),_t(e,t,gn-14,Ce.y-1,9,Ce.h,()=>e.drawImage(o,0,0)),q()}function ei(e,t,l,o,n,s){let[r,a]=s>0?[l,o]:[o,l],[i,c]=Xa(n,s,ur),[f,
h]=bn(e,t,Nt,i,c,{im:r,...Nt},null,.34),u=(i+c)/2;e.drawImage(o,0,0),_t(e,t,Nt.x,Nt.y,Nt.w,Nt.h,()=>e.drawImage(a,0,0)),u<Math.PI&&Za(e,t,Nt.x,1,Nt,Math.max(0,Math.cos(u)),Math.sin(
u)),f(),h()}var ti=(e,t,l,o,n)=>{let s=(r,a)=>Math.round(r+(a-r)*kn(e*2.5));return{x:t,y:s(K.h/2+(kl.y-o.h/2)*n,K.y),w:s(kl.w*n,l),h:s(kl.h*n,K.tall)}},li=(e,t,l,o,n,s)=>{let r=Math.
round(wn*(1-Math.max(0,(o-.7)/.3)));r>=wn||(_t(e,t,s,K.y,wn,K.tall,()=>e.drawImage(l,(n-r)*t,0)),_t(e,t,-wn,0,K.w,K.y-1,()=>e.drawImage(l,n*t,r*t)))};function oi(e,t,l,o,n){let s=-Math.
round((1-yn(n))*(fo/2)),r=gn+s,a=n<.5?0:3,[,i]=bn(e,t,ti(n,r,fo,l,l.k/t),n*Math.PI,n*Math.PI,{...l,...kl},{im:o,x:K.x,y:K.y,w:fo,h:K.tall},.4,7);li(e,t,o,n,s,r+fo),_t(e,t,r-a,K.y-1,
fo+1+a,K.tall+20,()=>e.drawImage(o,s*t,0)),i()}function ni(e,t,l,o,n){let s=Ce.left,r=Ze-(K.w-K.wide)+K.x-s,a=Math.round((Ze-kl.w*l.k/t)/2)-s,i=Math.round((1-yn(kn(n*2.5)))*a),c=n*
ur,[f,h]=bn(e,t,ti(n,s+i,r,l,l.k/t),c,c,{...l,...kl},null,.4,8);li(e,t,o,n,i,s+i+r),_t(e,t,s+i,K.y-1,r,K.tall+20,()=>e.drawImage(o,i*t,0)),f(),h()}var Vq=48e3;var Jq=.14;function si(e){let t=Vq/2,l=Array.from({length:Math.floor(e[0].length/t)},(n,s)=>Math.sqrt(e[0].subarray(s*t,(s+1)*t).reduce((r,a)=>r+a*a,0)/t)),o=l.findIndex((n,s)=>s+4<=l.length&&
l.slice(s,s+4).every(r=>r>Jq/5));return Math.max(0,o)/2}var ri=100,ai=1e4,Xq=12e4,Zq=[["pxm-back",0],["pxm-behind",1],["pxm-front",5],["pxm-top",3],["pxm-among",2],["pxm-pet",2]],br=e=>Zq.find(([t])=>e.classList.contains(t))?.[1]??4,Qq=(e,t,l)=>e.
replace(/translate([XY]?)\(([^)]*)\)/g,(o,n,s)=>{let r=s.split(",").map((a,i)=>a.trim().endsWith("%")?`${parseFloat(a)/100*(n==="Y"||i?l:t)}px`:a);return`translate${n}(${r.join(",")}\
)`});function ho(e,t,l,o,n){let s=new X(e.transform==="none"?"":Qq(e.transform,t,l)),[r,a]=(e.transformOrigin||"0 0").split(" ").map((h,u)=>h.endsWith("%")?parseFloat(h)/100*[t,l][u]:
parseFloat(h)||0),i=(s.e+r-s.a*r-s.c*a)/o,c=(s.f+a-s.b*r-s.d*a)/o,f=!s.b&&!s.c;return[s.a*n/o,s.b*n/o,s.c*n/o,s.d*n/o,f?Math.round(i):i,f?Math.round(c):c]}function ii(e,t,l,o){let n=/^inset\(([^)]*)\)/.
exec(e||"")?.[1].split(" ").map(c=>parseFloat(c)/o||0);if(!n)return null;let[s,r=s,a=s,i=r]=n;return[Math.max(0,i),Math.max(0,s),Math.min(t,t-r),Math.min(l,l-a)]}var ci=e=>e.key?{key:e.
key.who.map(t=>t.id),...e.key.best&&{best:!0}}:{};function Xt(e){let t=e.pets.filter(o=>o.scene?.open),l=o=>(o.guests||[]).filter(n=>n.here&&!o.crowd?.has(n.pet)).map(n=>n.pet.id);
return[...t.filter(o=>o.scene.secret).map(o=>({kind:"egg",id:o.scene.secret.id,by:o.id,run:o.scene,...ci(o.scene),with:l(o.scene)})),...t.filter(o=>!o.scene.secret&&o.scene.name).map(
o=>({kind:"group",id:o.scene.name,by:o.id,run:o.scene,...ci(o.scene),with:e.pets.filter(n=>n!==o&&n.part===o.scene).map(n=>n.id)}))]}var qi=e=>Xt(e)[0]||null,xn=(e,t)=>e.flatMap(l=>{
if(l.on?.run===t)return[l];let o=l.also?.find(n=>n.run===t);return o?[{...l,on:o,said:o.said}]:[]});function ef(e,t,l,o=1){let n=e.intro(t),s=e.total(t,o)-e.outro(t);return l>=n&&l<
s}function tf(e,t){let l=t.on&&e.surface(t.on);if(l)return l.y;let o=e.surfaces().filter(n=>!n.hang&&t.x>=n.x0&&t.x<=n.x1&&n.y>=t.y-2);return o.length?Math.min(...o.map(n=>n.y)):t.
y}function fi(e,t,l,o,n,s){let r=parseFloat(t.width),a=parseFloat(t.height),i=Number(t.opacity)*n.fade;if(!(r>0)||!(a>0)||i<.02)return[];let c=new X(ho(t,r,a,o,o)),f=l?l.multiply(new X(
[1,0,0,1,e.offsetLeft/o,e.offsetTop/o])).multiply(c):c,h=[f.a,f.b,f.c,f.d,f.e,f.f],u=r4(t,o),q={wide:r/o,tall:a/o},m=t.overflow==="hidden"?[h[4],h[5],h[4]+q.wide,h[5]+q.tall]:s,p=!e.
children.length&&e.textContent;return[...u?[{...n,look:u,...q,m:h,fade:i,...s&&{within:s}}]:[],...p?[{z:n.z,text:p,mid:!0,colour:t.color,size:parseFloat(t.fontSize)/o,...q,m:h,fade:i}]:
[],...[...e.children].flatMap(g=>fi(g,Z(g),f,o,{...n,fade:i},m))]}function lf(e,t){let l=e.unit,[o=null,...n]=Xt(e),s=new Map(e.pets.map(m=>[m.root,m])),r=[],a=[],i=[],c=new Map(Xt(
e).flatMap(m=>(m.run.key?.things||[]).map(p=>[p,m.run]))),f=new Set(e.pets.flatMap(m=>m.scene?.unseen?[...m.scene.parts]:[])),h="",u=0;for(let m of e.layer.children){let p=s.get(m);
if(p){let{player:v,pack:j}=p,P=p.canvas.style;if(p.gone||m.style.visibility==="hidden"||!v.shown)continue;let[U,G,z]=v.shown,R=p.cell,{from:V,mix:c0,...H}=z;U==="selfie"&&(H.bare=!0);
let D0=os(j,U,G,H);D0&&(H.solo=!0,a.push({by:p.id,x:p.x/l,...D0})),r.push({z:2+(p.row||0),pack:j,shown:[U,G,H],m:ho(P,j.W*R,j.H*R,l,R),clip:ii(P.clipPath,j.W,j.H,R),pet:p.id,wears:[
String(p.wears),p.colour??null]});let L0=!p.side&&!p.sink&&!p.leaving&&!p.held&&p.x-p.half>=0&&p.x+p.half<=e.layer.clientWidth;i.push({id:p.id,x:p.x/l,y:p.y/l,floor:tf(e,p)/l,half:p.
half/l,high:p.high/l,anim:U,f:G,wear:String(p.wears),whole:L0,good:L0&&ef(j,U,G,z.cycles),calm:!p.busy&&!p.air});continue}if(m.classList.contains("pxm-say"))continue;if(m.classList.
contains("pxm-shade")){u=Math.max(u,Math.round(Number(Z(m).opacity)*100)/100);continue}if(o&&m.classList.contains("pxm-parcel")||f.has(m)||m.classList.contains("pxm-snap"))continue;
let g=m.tagName==="CANVAS"?m:m.querySelector("canvas"),k=m.style,y=k.opacity===""?1:Number(k.opacity);if(g){let v=Zn(g);if(v){let G=e.pets.find(H=>H.id===o?.by)?.x??0,[z,R,V]=[k.left,
k.top,k.width].map(parseFloat);if(G<z||G>z+V)continue;let c0=ho(g.style,0,0,l,l);c0[4]+=z/l,c0[5]+=R/l,c0[4]+=Math.max(0,Math.round((G/l-c0[4]-v.w/2)/v.long))*v.long,r.push({z:br(m),
w:v.w,h:v.h,px:v.px,m:c0,clip:null,fade:1});continue}let j=Un(g),P=j&&parseFloat(g.style.width||k.width)/j.w;if(!j||!(P>0)||!y)continue;let U=ho({transform:k.transform,transformOrigin:k.
transformOrigin},j.w*P,j.h*P,l,P);r.push({z:br(m),w:j.w,h:j.h,px:j.px,m:U,clip:ii(k.clipPath,j.w,j.h,P),fade:y,...c.has(m)&&{key:c.get(m)}});continue}let O=Z(m),A=parseFloat(O.width),
x=parseFloat(O.height),_=m.classList.contains("pxm-shout")&&m.textContent;if(!(!(A>0)||!(x>0)||Number(O.opacity)<.02))if(_)r.push({z:4,text:_,colour:O.color,size:parseFloat(O.fontSize)/
l,m:ho(O,A,x,l,l),wide:A/l,tall:x/l,fade:Number(O.opacity)});else{let v=fi(m,O,null,l,{z:br(m),fade:1,...c.has(m)&&{key:c.get(m)}});for(let{look:j,...P}of v)r.push(j&&Object.keys(j).
join()==="colour"?{...P,colour:j.colour,wide:Math.max(1,Math.round(P.wide)),tall:Math.max(1,Math.round(P.tall))}:{...P,...j&&{look:j}})}}let q=m=>m?.bubble&&!m.bubble.own&&!m.asking&&
m.bubble.tagName==="DIV"?m.bubble.textContent:"";if(o)for(let m of[o.run.pet,...n.length?[]:e.pets])h||=q(m);for(let m of n)m.said=q(m.run.pet);return r.sort((m,p)=>m.z-p.z),{t,on:o,
...n.length&&{also:n},parts:r,crew:i,said:h,...u&&{dark:u},...a.length&&{stages:a}}}var Mn=class{constructor(t,l=null){this.world=t,this.list=[],this.tape=l}start(){this.timer||=Q(
()=>this.step(),ri)}stop(){this.timer=e0(this.timer),this.list=[]}step(t=performance.now()){let l=this.world();if(!l||l.empty){this.list=[];return}this.tape?.attach(l,()=>l.pets.some(
c=>c.scene?.open));let o=this.list.at(-1),n=l.pets.some(c=>c.scene||c.busy);if(o&&!n&&!o.busy&&t-o.t<ri*4)return;this.list.push({...lf(l,t),busy:n});let s=c=>[c.on,...c.also||[]].flatMap(
f=>f?.run||[]),r=s(this.list.at(-1)),a=r.length?r:s(this.list.findLast(c=>c.on&&t-c.t<ai)||{}),i=this.list.find(c=>s(c).some(f=>a.includes(f)))?.t??1/0;this.list=this.list.filter(c=>t-
c.t<ai||c.t>=i&&(t-c.t<Xq||c.on?.key&&a.includes(c.on.run)))}};var Mr=e=>String(e).padStart(2,"0"),Ge=e=>{let t=new Date(e);return`${t.getFullYear()}-${Mr(t.getMonth()+1)}-${Mr(t.getDate())}`},of=5,hi=5,On=(e,t)=>e<60?t("minutes",{n:e}):t("boo\
k_hours",{h:Math.floor(e/60),m:Mr(e%60)}),ui=e=>Object.fromEntries(Object.entries(e.pets||{}).map(([t,l])=>[t,{eggs:[...l.secrets||[]],level:Yn(l.xp||0),wear:Object.keys(l.bought||
{}).filter(o=>o.startsWith("wear:")),foods:Object.keys(l.n||{}).filter(o=>o.startsWith("feed:")&&l.n[o]>0)}]));function nf(e,t,{pack:l,nameOf:o,t:n}){let s=[];for(let[r,a]of Object.
entries(t)){let i=e[r],c=l(r);if(!i||!c)continue;let f=o(r);for(let h of a.eggs){let u=!i.eggs.includes(h)&&c.secrets.find(q=>q.id===h);u&&s.push(["egg",n("book_found",{name:f,egg:u.
name})])}a.level>i.level&&s.push(["star",n("book_level",{name:f,n:a.level})]);for(let h of a.foods){let u=!i.foods.includes(h)&&c.foods.find(q=>`feed:${q.id}`===h);u&&s.push(["hear\
t",n("book_tried",{name:f,food:Yo(u.name)})])}}return s}var sf=(e,t)=>Object.entries(t).flatMap(([l,o])=>e[l]?o.wear.filter(n=>!e[l].wear.includes(n)).map(n=>[l,n.slice(5)]):[]);function mi({
store:e,t,days:l,write:o,now:n=Date.now}){let s=ui(e.save),r=0,a={secs:0,eggs:0,scenes:0},i="",c=new WeakSet,f=()=>{let q=Math.floor(a.secs/60),m=l()[i]||{},p={...q&&{together:(m.together||
0)+q},...a.eggs&&{eggs:(m.eggs||0)+a.eggs},...a.scenes&&{scenes:(m.scenes||0)+a.scenes}};a={secs:a.secs-q*60,eggs:0,scenes:0},Object.keys(p).length&&o(i,p)},h=()=>{r=0;let q=ui(e.save),
m=nf(s,q,{pack:x=>e.pack(x),nameOf:x=>e.nameOf(x),t}),p=sf(s,q);if(s=q,p.length){let x=Ge(n());o(x,{wear:[...l()[x]?.wear||[],...p]})}if(!m.length)return;let g=Ge(n()),k=l()[g]?.lines||
[],y=m.filter(([,x])=>!k.some(([,_])=>_===x)),O=[...k,...y],A=O.length>hi?[...O.filter(x=>x[0]==="egg"),...O.filter(x=>x[0]!=="egg")].slice(0,hi):O;y.length&&o(g,{lines:O.filter(x=>A.
includes(x))})},u=e.subscribe(()=>{r||=C(h,500)});return{look:h,tick(q,m){if(!m?.pets.length||q>=60)return;let p=Ge(n());p!==i&&(i&&f(),i=p),a.secs++;for(let{run:g,kind:k}of Xt(m))
c.has(g)||(c.add(g),a[k==="egg"?"eggs":"scenes"]++);a.secs>=of*60&&f()},keep:f,stop(){u(),J(r)},worked(q){let m=Ge(n());o(m,{minutes:(l()[m]?.minutes||0)+q})}}}var rf=5,af=11,cf=3,qf=3,xr=e=>e.slice(0,7),ff=e=>{let[t,l]=e.split("-").map(Number);return`${e}-${new Date(t,l,0).getDate()}`},Or=(e,t,l)=>[...new Set(e.filter(o=>!o.waits).map(o=>xr(
t(o.at))))].filter(o=>t(l)>=ff(o)).sort(),di=e=>({egg:3,together:2,season:1,everyday:0})[e.kind]+Math.min(5,e.who.length)*.6+(e.first?2:0)+(e.said?.3:0)+(e.clothes||Number.isFinite(
e.pic)?1:0),hf=e=>[...e].sort((t,l)=>di(l)-di(t)||l.at-t.at);function pi(e,t,l){let o=[t];for(let n of[s=>o.every(r=>r.of!==s.of&&r.by!==s.by),s=>o.every(r=>r.of!==s.of||r.by!==s.by)])
for(let s of e)o.length<=l&&!o.includes(s)&&n(s)&&o.push(s);return o.slice(1)}function uf(e,t,l){let o=["egg","heart","star","time"].map(s=>e.filter(r=>r[0]===s)).filter(s=>s.length),
n=[];for(;n.length<t&&o.some(s=>s.length);)for(let s of o)s.length&&n.length<t&&n.push(...s.splice(Math.floor(l()*s.length),1));return n.sort((s,r)=>s[1]<r[1]?-1:1)}function wi({month:e,
book:t,dayKey:l,now:o}){let n=t.moments.filter(y=>!y.waits&&xr(l(y.at))===e),s=hf(n),r=s.find(y=>y.id===t.days[`${e}-01`]?.lead)||s[0];if(!r)return null;let a=Et([...e].reduce((y,O)=>y*
31+O.charCodeAt(0),7)),i=Object.entries(t.days).filter(([y])=>xr(y)===e).sort(([y],[O])=>y<O?-1:1),c=pi(s,r,cf),f=i.flatMap(([y,O])=>(O.lines||[]).map(([A,x])=>[A,y,x])),h=c.length?
rf:af,u=uf(f,h,a),q=y=>i.reduce((O,[,A])=>O+(A[y]||0),0),m=i.flatMap(([,y])=>y.wear||[]).reverse(),p=[...m.filter((y,O)=>m.findIndex(A=>A[0]===y[0])===O),...m].filter((y,O,A)=>A.indexOf(
y)===O),g=new Map;for(let y of n)for(let O of y.who)g.set(O,(g.get(O)||0)+1);let k=f.filter(y=>y[0]==="egg").length;return{nr:Or(t.moments,l,o).indexOf(e)+1,lead:r,best:pi(s,r,4),stories:c,
short:u,rest:f.length-u.length,wear:p.slice(0,qf),looks:m.length,stars:[...g].sort((y,O)=>O[1]-y[1]).slice(0,3),sums:{together:q("together"),minutes:q("minutes"),eggs:Math.max(q("e\
ggs"),k,n.filter(y=>y.kind==="egg").length),found:k,scenes:q("scenes"),levels:f.filter(y=>y[0]==="star").length,pictures:n.length},any:a}}var uo="bird",bl=30,kt=24,$r=17,gi="#17131f",mf={"#fff0a0":"#d3f3ff","#ffd04f":"#79c8f5","#e09a2b":"#3c83c4","#f3ba41":"#5aa7e4","#906426":"#2b5a92"},df=["...rkk...","kkkkkkkkk","k\
llkccccK","kwlkbbbbk","kllkbbbbk","kkkkkkkkk"],yi={k:gi,K:gi,r:"#ff5f6d",l:"#9fdcff",w:"#ffffff",c:"#8d87ab",b:"#6b6588"};function pf(e,t,{fly:l=!1,up:o=0}={}){let n=e.draw("bird",
t,{colour:"brown",fly:l,shadow:!1}),s=Array(bl*kt).fill(null),r=(p,g,k)=>{p>=0&&p<bl&&g>=0&&g<kt&&(s[g*bl+p]=k)},a=[];n.forEach((p,g)=>p&&a.push([g%e.W,Math.floor(g/e.W),p]));let i=Math.
min(...a.map(p=>p[0])),c=Math.max(...a.map(p=>p[1])),f=$r-8,h=kt-1-c;for(let[p,g,k]of a)r(f+p-i,h+g,mf[k]||k);let u=f+Math.round(ke(0,-6,o)),q=Math.round(ke(kt-6,kt-12,o)),m=kt-(l?
9:7);if(o<1)for(let[p,g]of[[1,4],[8,9]])for(let k=m;k<q;k++)r(Math.round(ke(f+g,u+p,(k-m)/Math.max(1,q-m))),k,"#d8475c");return df.forEach((p,g)=>[...p].forEach((k,y)=>yi[k]&&r(u+y,
q+g,yi[k]))),s}function wf({x:e,y:t,half:l,high:o,x0:n,x1:s,top:r,u:a}){let i=e-n>s-e?-1:1,c=e+i*(l+58*a);return{x:Math.max(n+24*a,Math.min(s-24*a,c)),y:Math.max(r+(kt+6)*a,t-o-6*a),
side:i}}var $n=class{constructor(t,l){Object.assign(this,{w:t,top:l,dir:-1,up:0,fly:!0}),this.pack=t.packs.find(o=>o.id==="bruno"),this.u=t.unit,this.el=Bn("canvas","pxm-extra pxm-\
top pxm-snap",t.layer),this.el.style.width=bl*this.u+"px",this.el.style.transformOrigin="50% 100%"}get high(){return 14*this.u}show(t){let l=Math.floor(t/1e3*30)%60,o=Math.round(this.
up*4)/4,n=[l,this.fly,o].join();n!==this.last&&(this.last=n,$t(this.el,bl,kt,pf(this.pack,l,{fly:this.fly,up:o})));let s=this.fly?2*this.u*Math.sin(t/260):0;this.el.style.transform=
`translate(${Il(this.x-($r+.5)*this.u)}px,${Il(this.y-kt*this.u+s)}px)`+(this.dir>0?" scaleX(-1)":""),this.el.style.transformOrigin=`${($r+.5)/bl*100}% 100%`}face(){let t=this.look?.();
t!=null&&Math.abs(t-this.x)>6*this.u&&(this.dir=t>this.x?1:-1)}over(t,l=()=>{}){let o=performance.now();return new Promise((n,s)=>{let r=()=>{if(this.w.gone||!this.el.isConnected)return s(
new Error("gone"));let a=performance.now(),i=t?Math.min(1,(a-o)/t):0,c=l(i,a);if(!this.off&&!this.holds&&this.face(),this.show(a),i===1||!t&&c)return n();t0(r)};r()})}async to(t,l,o,n=12){
let[s,r]=[this.x,this.y];this.fly=this.off=!0,Math.abs(t-s)>4&&(this.dir=t>s?1:-1),this.w.sounds.effect("flap",{x:t,loud:.3}),await this.over(o,a=>{let i=Qr(a);this.x=ke(s,t,i),this.
y=ke(r,l,i)-n*this.u*vl(a),a>.75&&(this.off=!1)})}async come(t,l=[t],o=()=>t.x){let{u:n}=this,s=this.top(t.x,t.y),r=Math.min(...l.map(f=>f.x-f.half)),a=Math.max(...l.map(f=>f.x+f.half)),
i=Math.max(...l.map(f=>t.y-f.y+f.high)),c=this.at=wf({x:(r+a)/2,y:t.y,half:(a-r)/2,high:i,x0:t.view.x0,x1:t.view.x1,top:s,u:n});this.x=c.x+c.side*90*n,this.y=s-4*n,this.look=o,await this.
to(c.x,c.y,1300,-8)}async click(t=()=>!0,l=()=>!0){await this.over(320,o=>this.up=o),await this.over(260),await this.over(0,t),l()&&await this.flash(),await this.over(320,o=>this.up=
1-o)}async flash(){this.holds=!0;let{u:t,w:l}=this,[{w:o,h:n,px:s}]=l1,r=Bn("canvas","pxm-extra pxm-front pxm-snap",l.layer),a=i=>$t(r,o,n,i);a(s),r.style.width=o*t+"px",r.style.transform=
`translate(${Il(this.x+this.dir*14*t-o/2*t)}px,${Il(this.y-9*t-n/2*t)}px)`,o1(r,a,()=>r.remove()),l.sounds.effect("camera",{x:this.x}),await this.over(420),this.holds=!1}async land(t){
await this.to(this.x,t,700,0),this.fly=!1}async leave(){this.look=null;let t=this.at.side,l=this.top(this.x,this.y);await this.to(this.x+t*110*this.u,l-4*this.u,1200,-10)}gone(){this.
el.remove()}};function ki(e,t){let l=[];for(let o=[...e];o.length||!l.length;){let[n,...s]=o,r=s.length?t(s[0])?s[1]&&!t(s[1])?2:1:[...s.slice(0,3),null].findIndex(a=>!a||t(a)):0;l.push([n,...s.
slice(0,r)].filter(Boolean)),o=s.slice(r)}return l}var Ar=6,Mi=e=>e.box[2]-e.box[0],Sr=e=>Mi(e)>94,xi=e=>Mi(e)>112;function Oi({moments:e,days:t},l,o=0){let n=new Map;for(let[a,i]of Object.entries(t))(i.note||i.minutes||i.lines?.length)&&
n.set(a,[]);for(let a of e){let i=l(a.at);n.set(i,[...n.get(i)||[],a])}let s=[...n].sort(([a],[i])=>a<i?-1:1).flatMap(([a,i])=>ki(i.sort((c,f)=>c.at-f.at),Sr).map(c=>({day:a,moments:c}))),
r=Or(e,l,o);return r.forEach((a,i)=>{let c=s.findLastIndex(h=>h.day.slice(0,7)<=a),f=i===r.length-1&&!t[`${a}-01`]?.read;s.splice(c+1,0,{day:a,paper:!0,fresh:f,moments:[]})}),s}function bi(e,t=xi){
let l=[...e],o=[[]],n=0;for(;l.length;){n===Ar&&(o.push([]),n=0);let s=n%3===2?l.findIndex(a=>!t(a)):0,[r=null]=s<0?[]:l.splice(s,1);o.at(-1).push(r),n+=r&&t(r)?2:1}for(;n++<Ar;)o.
at(-1).push(null);return o}function Er(e,t,l){let o=new Map;for(let h of e)h.kind==="egg"&&h.by===t&&!o.has(h.of)&&o.set(h.of,h);let n=l.map((h,u)=>({egg:h,nr:u+1,m:o.get(h.id)})),
s=n.filter(h=>h.m).length,r=e.filter(h=>h.who.includes(t)&&!(h.kind==="egg"&&h.by===t&&o.get(h.of)===h)),a=bi(r.reverse()),i=bi(n,h=>!!h.m&&xi(h.m)),c=Array(Ar).fill(null),f=[];for(let h=0;h<
Math.max(i.length,a.length);h++)f.push({eggs:i[h]||c,rest:a[h]||c,got:s,more:r.length});return f}function $i({days:e,kept:t,crew:l}){let o=[];e.forEach(({moments:n,day:s,fresh:r},a)=>{
r&&o.push({tab:"days",i:a,side:0,id:s,paper:s}),n.forEach((i,c)=>(i.diary||i.waits)&&o.push({tab:"days",i:a,side:c?1:0,id:i.id}))});for(let[n,s]of l)t.some(r=>r.fresh&&r.who.includes(
n))&&Er(t,n,s).forEach((r,a)=>[r.eggs.map(i=>i?.m),r.rest].forEach((i,c)=>{for(let f of i)f?.fresh&&o.push({tab:"cards",who:n,i:a,side:c,id:f.id,guest:f.by!==n})}));return o}var gf=40,yf=20,mo=10,kf=560,bf=700,Mf=260,Ai=({lit:e,w:t,h:l},o)=>e&&{"--lit":`${e[0]*o}px ${e[1]*o}px / ${(t-e[0]-e[2])*o}px ${(l-e[1]-e[3])*o}px`},Si=["days","cards","thanks"],vr=()=>a0(
"(prefers-reduced-motion: reduce)").matches,xf={gus:"#f2a23c",rollo:"#6cc24a",bruno:"#a8683c",cobble:"#e0662f",moby:"#4a6cf0",brick:"#d9775a",nimbo:"#6f7fe8",nook:"#8d8f99"},Ei=["#\
d98aa8","#5fae9a","#b08ad9","#c9a24a"],vi=e=>new Promise((t,l)=>{let o=new r0;o.onload=()=>t(o),o.onerror=l,o.src=e}),Of=["postcard","airmail"];function Ii({React:e,store:t,desktop:l,
moments:o,shares:n,thanks:s,ours:r=[],called:a=()=>"",news:i=!1,stills:c,copies:f=!0,later:h,cached:u=gf,t:q,room:m,changed:p=()=>{}}){let g=e?.createElement,k=(d,w)=>d===uo?q(w?"s\
hot_Bird":"shot_bird"):t.nameOf(d),y={moments:[],days:{}},O=null,A="",x=null,_=()=>{},v=new Map,j=0,P=async()=>{let d=j,w=await l.book();!w||d!==j||(y=w,p())},U=P();async function G(d){
if(!v.has(d)){let w=l.film(d).then(async b=>{if(!b)return b;let M=await Promise.all(b.cuts.map(vi));return b.dark?.forEach(($,S)=>$&&(M[S].dark=$)),b.on?.forEach(($,S)=>M[S].on=$),
{...b,cuts:M}});w.catch(()=>v.delete(d)),v.set(d,w),v.size>u&&v.delete(v.keys().next().value)}return v.get(d).catch(()=>null)}let z=d=>d.things||=Promise.all(d.poses.things.map(vi));
async function R(d){let w=await G(d),{clothes:b}=y.moments.find($=>$.id===d)||{};if(!b||!V(w))return w;let M=JSON.stringify(b);return w.worn?.key!==M&&(w.worn={key:M,film:We.dressed(
w,b,await z(w),t.pack)}),w.worn.film}let V=d=>!!d?.poses&&d.poses.frames.flat().every(w=>!w.pet||t.pack(w.pet)),c0=()=>y.moments.filter(d=>!d.waits),H=(d,w)=>Math.min(w.cuts.length-
1,d.pic??w.still),D0=(d,w)=>{j++,y={...y,days:{...y.days,[d]:{note:"",lines:[],minutes:0,...y.days[d],...w}}},l.say("book","day",d,w)},L0=(d,w)=>{j++,y={...y,moments:y.moments.map(
b=>b.id===d?{...b,...w}:b)},l.say("book","change",d,w)},ae=d=>{let w=t.pack(d);return w&&it(w,"idle",0,void 0,[0,80,48])},te=()=>{let d=bo(K.w,K.h);return bo(Ze,K.h)>d||m().w<K.w*d},
ce=d=>{let[w,b]=d.split(":");return b?q("book_room",{name:t.nameOf(b)}):q(`back_${w}`)},{hash:X0}=Jl,he=d=>{let w=r.find(M=>M.id===d.by),b=d.poses&&We.worn(d).get(d.by);return w&&{
pack:w.id,colour:b?.[1]||t.save.pets[w.id]?.colour||"",wear:d.clothes?.[w.id]||b?.[0]||"",scene:Se(d).scene,of:a(),nr:X0(String(d.at))}},qe=(d,w)=>{let b=w==="airmail"?he(d):null;return{
t:q,face:Of.includes(w)?ae(d.by):null,visit:b,title:b?q("mailTitle"):"",from:b?.of?P1(b.of,t.pack(b.pack).name):""}},ie=(d,w)=>w==="airmail"&&!he(d)?"postcard":w,J0=(d,w,b,M)=>wl(d,
ie(d,w),{...qe(d,w),low:b,issue:M}),Ke=d=>`${Ko(d.at)}, ${new Date(d.at).toTimeString().slice(0,5)}`;function bt(){let d=c0(),w=y.moments.length,b=d.filter(S=>S.kind==="egg").length,
M=w?q(w>1?"book_new_n":"book_new_1",{n:w}):q("book_empty"),$=t.met.map(S=>t.pack(S)).filter(Boolean);return Js({name:q("book_name"),count:d.length?d.length===1?q("book_count_1"):q(
"book_count",{n:d.length,eggs:b}):M,since:d.length?q("book_since",{day:Ko(Math.min(...d.map(S=>S.at)))}):q("book_hint"),crew:{view(S,T){let L=$.map(I0=>it(I0,"idle",0,t.wears(I0))).
sort((I0,G0)=>G0.height-I0.height),W=Math.max(L.length>2?2:1,Math.ceil(L.length/5)),N=Math.ceil(L.length/W),j0=W>1?Math.min(42,42/(W-1)):0,R0=T-(W>1?48:28),i0=Je({w:S,h:T,feet:R0,scene:"\
meadow",season:Ul(new Date)}),D=i0.getContext("2d");for(let I0=0;I0<W;I0++){let G0=L.slice(I0*N,(I0+1)*N),N0=T-14-Math.round((W-1-I0)*j0)-(W>1?0:14),$0=(S-G0.reduce((V0,fe)=>V0+fe.
width,0))/(G0.length+1),T0=$0+(W>1?I0%2?6:-6:0);for(let V0 of G0){let fe=Math.round(T0);D.fillStyle="#2b243333",D.fillRect(fe+Math.round(V0.width*.14),N0-1,Math.round(V0.width*.72),
2),D.drawImage(V0,fe,N0-V0.height),T0+=V0.width+$0}}return i0}}},q)}let Ye=()=>{let d=Oi(y,Ge,i?Date.now():0);return d.length?d:[{day:Ge(Date.now()),moments:[]}]},Re=d=>{let w=$i({
days:Ye(),kept:c0(),crew:t.met.map(S=>t.pack(S)).filter(Boolean).map(S=>[S.id,S.secrets])}),b=S=>d&&S.tab===d.tab&&S.i===d.i&&(S.tab==="days"||S.who===d.who),M=w.filter(S=>!b(S)&&!S.
guest),$=M.filter(S=>d&&S.tab===d.tab&&(S.tab==="days"||S.who===d.who));return{tabs:Si.filter(S=>S!=="thanks"||s),all:w,here:w.filter(b),days:M.filter(S=>S.tab==="days").length,cards:M.
filter(S=>S.tab==="cards").length,of:S=>M.filter(T=>T.who===S).length,back:$.filter(S=>S.i<d.i).length,on:$.filter(S=>S.i>d.i).length}},zt=(d,w)=>(d.page0!==w&&Object.assign(d,{page0:w,
shown:new Set}),d.shown),ve=(d,{here:w},b)=>{let M=w.filter(S=>b===void 0||S.side===b),$=!1;for(let S of M){if(w.splice(w.indexOf(S),1),S.paper){d.shown.add(S.id),D0(`${S.paper}-01`,
{read:!0}),$=!0;continue}let T=y.moments.find(W=>W.id===S.id),L=S.tab==="days"?"diary":"fresh";d.shown.add(S.id),T?.[L]&&L0(S.id,{[L]:!1}),$=!0}$&&p()};async function Mt(d){let w=Ye(),
b=Math.max(0,Math.min(w.length-1,d.i??w.findIndex(i0=>i0.day===w.at(-1).day))),{day:M,moments:$}=w[b],S=new Date(`${M}T12:00`),T=y.days[M],L=!w[b-1]||w[b-1].day!==M,W=zt(d,`days ${b}`),
N=[];if(w[b].paper)return Hi(d,w,b,W);for(let[i0,D]of $.entries()){let I0=await R(D.id);if(!I0)continue;await Fe?.();let G0=I0.cuts[H(D,I0)];N.push({id:D.id,name:D.name,waits:D.waits,
fresh:D.diary||W.has(D.id),wide:Sr(D),laid:J0(D,"photo",!0),cut:G0,card:i0===2&&{laid:J0(D,"card"),cut:G0}})}await Fe?.();let j0=$.map(i0=>i0.by).sort((i0,D)=>$.filter(I0=>I0.by===
D).length-$.filter(I0=>I0.by===i0).length)[0],R0=t.pack(j0||t.met[0]);return d.i=b,d.day=M,d.note=T?.note||"",d.first=L,Ol(Ks({at:S,under:`${Ko(S)}, ${q(`in_${Ul(S)}`)}`,page:b*2+1,
half:te(),season:Ul(S),feet:j0,moments:N,lines:L?[...T?.lines||[],...T?.minutes?[["time",q("book_worked",{time:On(T.minutes,q)})]]:[]]:[],sits:R0&&it(R0,"idle",4,t.wears(R0)),first:L,
turns:[b>0,b<w.length-1],news:Re({tab:"days",i:b})},q))}let po=d=>w4(`${d}-15T12:00`),qt=(d,w,b)=>q(w===1?`${d}_1`:d,{n:w,...b}),Zt=d=>`${d.slice(8)}/${d.slice(5,7)}`,In=async(d,w=[])=>{
let b={...y,moments:y.moments.filter($0=>!w.includes($0))},M=wi({month:d,book:b,dayKey:Ge,now:Date.now()});if(!M)return null;let{lead:$,stars:S,sums:T,any:L}=M,W=await R($.id);if(!W)
return In(d,[...w,$]);let N=new Map;if(!M.wear.length)for(let $0 of[$,...M.stories]){let T0=$0===$?W:await R($0.id);if(V(T0))for(let[V0,[fe,Wt]]of We.worn(T0))(!N.has(V0)||vt(t.pack(
V0),fe))&&N.set(V0,[V0,$0.clothes?.[V0]||fe,Wt])}let j0=(M.wear.length?M.wear:[...N.values()]).filter(([$0])=>t.pack($0)).slice(0,3),R0=([$0,T0])=>vt(t.pack($0),T0),i0=($0,T0,V0,fe)=>an(
t.pack(T0),$0,56,V0,fe??void 0),D=j0[Math.floor(L()*j0.length)]?.[0]||$.by,I0=t.met.filter($0=>q(`paper_ad_${$0}`)!==`paper_ad_${$0}`),G0=()=>{let[$0]=I0.length?I0.splice(Math.floor(
L()*I0.length),1):[],T0=$0?`_${$0}`:"";return{title:q(`paper_ad${T0}`),words:q(`paper_adText${T0}`).split("|"),by:$0&&it(t.pack($0),"idle",0,t.wears(t.pack($0)))}},N0=[T.together>9&&
["time",q("paper_together",{time:On(T.together,q)})],T.eggs&&["egg",qt("paper_eggs",T.eggs)],T.found>1&&T.found<T.eggs&&["egg",q("paper_first",{n:T.found})],["cam",qt("paper_pictur\
es",T.pictures)],T.levels&&["star",qt("paper_levels",T.levels)],T.scenes&&["heart",qt("paper_scenes",T.scenes)],T.minutes&&["time",q("paper_focus",{time:On(T.minutes,q)})]];return{
...M,film:W,name:q("paper_name"),motto:q("paper_motto"),month:po(d),nr:q("paper_nr",{n:M.nr}),taken:$.taker&&!$.who.includes($.taker)?q("paper_taken",{name:k($.taker),day:Zt(Ge($.at))}):
q("paper_kept",{day:Zt(Ge($.at))}),fashion:{title:q("paper_fashion"),l:j0.map(([$0,T0,V0])=>({head:i0(54,$0,T0,V0),word:R0([$0,T0])||t.nameOf($0)})),words:[M.wear.length?qt("paper_\
new",M.looks):q(j0.some(R0)?"paper_worn":"paper_bare"),q(`paper_quip_${Math.floor(L()*6)}`,{name:t.nameOf(D)})]},title:q("paper_numbers"),numbers:N0.filter(Boolean),also:q("paper_a\
lso"),briefly:q("paper_short"),short:M.short.map(([$0,T0,V0])=>[$0,Zt(T0),V0]),rest:M.rest>0&&M.short.length?qt("paper_rest",M.rest):"",most:q("paper_most"),stars:S.filter(([$0])=>t.
pack($0)).map(([$0,T0])=>({head:i0(51,$0,t.wears(t.pack($0))),word:qt("paper_shots",T0)})),ads:[G0(),G0()]}};async function Hi(d,w,b,M){let $=w[b].day,S=await In($);Object.assign(d,
{i:b,day:$,note:"",first:!1});let T=[];for(let W of S?.stories||[]){let N=await R(W.id);N&&T.push({id:W.id,name:W.name,day:Zt(Ge(W.at)),m:W,cut:N.cuts[H(W,N)]})}let L=Kt.inside({issue:S,
stories:T});return T.forEach((W,N)=>W.picture=Kt.story(W.cut,W.m,Se(W.m),L.room[N])),Ol(Ys({month:$,front:{laid:J0(S.lead,"paper",!0,S),cut:S.film.cuts[H(S.lead,S.film)]},inside:{print:L,
stories:T},name:q("paper_open",{month:S.month}),page:b*2+1,half:te(),turns:[b>0,b<w.length-1],fresh:w[b].fresh||M.has($),news:Re({tab:"days",i:b})},q))}async function Bi(d){let w=await In(
d.paper);if(!w)return null;let{lead:b,film:M}=w,$=H(b,M);Object.assign(d,{from:0,to:0,at:$,as:"paper",issue:w,rec:{...b,...M,still:$}});let S=Tn(d),T=A||S,L=[];for(let W of w.best.
toSpliced(0,0,b).sort((N,j0)=>N.at-j0.at)){let N=await R(W.id);N&&L.push([W.id,W.name,Kt.story(N.cuts[H(W,N)],W,Se(W),{w:80,h:46})])}return Mo(oo,{laid:d.laid=J0(b,"paper",!1,w),cut:M.
cuts[$],name:w.name,under:`${w.month}, ${w.nr}`,rows:[(await Nn(d,b))[1],...L.length>1?[[q("paper_lead"),L,b.id,W=>({lead:W})]]:[]],keys:wo(1,!0,d.moving),says:T?Ml(T):null,lines:_n(
d,S),close:{close:!0}})}async function Ui(d){let w=t.met.map(N0=>t.pack(N0)).filter(Boolean).map((N0,$0)=>({id:N0.id,name:t.nameOf(N0.id),colour:xf[N0.id]||Ei[$0%Ei.length],head:an(
N0,at.w-2,at.h)})),b=c0(),M=w.find(N0=>N0.id===(d.who||b.at(-1)?.by))||w[0],$=t.pack(M.id),S=Er(b,M.id,$.secrets),T=Math.max(0,Math.min(S.length-1,d.i||0)),{eggs:L,rest:W,got:N,more:j0}=S[T];
d.who=M.id,d.i=T;let R0=zt(d,`cards ${M.id} ${T}`),i0=async N0=>{let $0=await R(N0.id);return $0&&{id:N0.id,name:N0.name,fresh:N0.fresh||R0.has(N0.id),laid:J0(N0,"little"),cut:$0.cuts[H(
N0,$0)]}},D=({egg:N0,nr:$0})=>{let[T0,V0]=No(M.id,N0.id)||[],fe=T0||($.anims[N0.id]?N0.id:[$.states.idle].flat(2).find(He=>$.anims[He])),Wt=[.5,.35,.65,.2,.8].map(He=>Math.round($.
total(fe)*He)),Ie=He=>cs($.draw(fe,He,{solo:1}),$.W,$.H),xo=[V0,...Wt.filter(Ie),0].filter(He=>He!=null),Sl;for(let He of xo)if(!cn(Sl=it($,fe,He)))break;return{shape:cn(Sl)?it($,"\
idle",0):Sl,hint:"?",nr:`${$0}/${$.secrets.length}`}},I0=await Promise.all(L.map(N0=>N0&&(N0.m?i0(N0.m):D(N0)))),G0=await Promise.all(W.map(N0=>N0&&i0(N0)));return Ol(Vs({who:{...M,
got:N,all:$.secrets.length,count:q("book_eggs",{n:N,all:$.secrets.length}),rest:q(j0>1?"book_more":`book_more_${j0}`,{n:j0,name:M.name})},crew:w,slots:I0,kept:G0,page:T*2+1,turns:[
T>0,T<S.length-1],half:te(),news:Re({tab:"cards",who:M.id,i:T})},q))}let Fe=null,Gi=["postcard","airmail","photo","card"];function Ki(d){let{donors:w,known:b}=s,M=Math.max(0,Math.min(
kr(w.length)-1,d.i||0));return d.i=M,s.look(),Ol(Ka({donors:w,packs:i1(t.packs),i:M,says:b?[]:Ml(q(t.settings.updates?"thanks_soon":"thanks_off")),half:te(),news:Re({tab:"thanks",i:M})},
q))}let jn=new Map,Yi=async d=>{let w=d.who.filter(L=>t.pack(L)).flatMap(L=>t.backs(L).filter(W=>W.open)),b=["place","room","meadow","trip","reward"],M=[...w].sort((L,W)=>b.indexOf(
L.kind)-b.indexOf(W.kind)).map(L=>L.scene),{season:$,dark:S}=Se(d),T=[];for(let L of new Set(M)){let W=[L,$,S].join();jn.has(W)||jn.set(W,Je({w:80,h:46,feet:41,scene:L,season:$,dark:S})),
T.push([L,ce(L),jn.get(W)]),await Fe?.()}return T},_r=d=>!!o.tape&&Cs()&&(d.shots?o.tape.music(d.shots[d.from].t,d.shots[d.to].t):!!d.rec?.sound),zr=async d=>{let w=null,b=0;try{w=
o.tape&&Cs()&&await o.tape.play(...mn(d.list,d.i)),w&&(b=si([w.getChannelData(0)]))}catch(S){console.error(S)}let M=b>6?mn(d.list,d.i)[0]+(b-3)*1e3:0,$=io({...d,from:M});if(!$||!w)
return $;try{return{...$,sound:Q4(await Z4(w,ea($.ms,b)))}}catch(S){return console.error(S),$}},Tn=d=>d.moving==="sound"&&!(t.settings.sound&&t.settings.volume>0)?q("talkingHush"):
"",Nn=async(d,w)=>[[q("book_as"),Gi.filter(b=>b!=="airmail"||he(w)).map(b=>[b,q(`as_${b}`)]),d.as,b=>({as:b})],[q("book_picture"),[[!1,q("still")],[!0,q("moving")],..._r(d)?[["soun\
d",q("talking")]]:[]].slice(0,d.as==="airmail"?1:3),d.moving,b=>({moving:b})],...Se(w).stage?[]:[[q("book_where"),await Yi(w),Se(w).scene,b=>({place:b})]]],Ml=d=>{let w=[""];for(let b of d.
split(" "))(w.at(-1)+b).length>46&&w.push(""),w[w.length-1]+=`${w.at(-1)?" ":""}${b}`;return w},_n=(d,w)=>{let b=d.moving==="sound"?".mp4":d.moving?".gif":".png",M=["makes","copied",
"copiedFile","copiedNot","shareNot","savedNot","dragNow",...d.shots?["keptIn","keptNot"]:[],..._r(d)?["talkingHush"]:[]];return Math.max(...[w,q("savedAs",{file:`Downloads/${go(d)}${b}`}),
...M.map($=>q($))].map($=>Ml($||"").length))};async function Vi(d,w,b){if(!V(w))return[];let{clothes:M}=fr,$=M.worn(w),S=M.parts(w,b,d.clothes||{},await z(w),t.pack);return M.places(
S).map(([T,L])=>{let W=t.pack(T),[N,j0]=$.get(T),R0=d.clothes?.[T]||N,i0=S.findLast(I0=>I0.pet===T),D=M.racks(W,I0=>t.owns(T,"wear",I0),`${R0}+${N}`).filter(([I0,G0])=>M.shows(i0,R0,
I0,G0));return[T,t.nameOf(T),L,R0,j0??void 0,D]}).filter(T=>T[5].length)}let zn=new Map,Wr=(d,w,b,M,...$)=>{let S=[d.name,w,b,M,...$].join();return zn.has(S)||zn.set(S,d(t.pack(w),
b,M,...$)),zn.get(S)},xl=n?.4:.52,wo=(d,w,b)=>{let M=[...n?["share"]:[],...!f||c&&b?[]:["copy"],"save"];return M.map(($,S)=>[q($),{[$]:!0},d/M.length,!!w&&!S])};function Ji(d,w,b,M){
let[$,S,,T,L,W]=M.find(T0=>T0[0]===d.dress),N=t.pack($),{wearsIt:j0}=We,[R0,i0]=W.find(([T0])=>T0===d.kind)||W.find(([T0])=>T0==="full")||W[0],D=i0.map(T0=>{let V0=j0(N,T,R0,T0.id),
fe=V0?T:We.change(N,T,R0,T0.id);return[T0.id,T0.name,Wr(Xs,$,fe,L),V0]}),I0=Qs(D.map(([,,T0])=>T0)),G0=Math.max(1,Math.ceil(D.length/(3*I0))),N0=Math.min(G0-1,Math.max(0,d.page||0));
Object.assign(d,{from:0,to:0,kind:R0,page:N0});let $0={laid:d.laid=J0(w,d.as),cut:b.cuts[d.at],name:q("dress_who",{name:S}),under:q("dress_now",{what:vt(N,T)||q("nothing")}),people:M,
who:$,kinds:W.map(([T0])=>[T0,N.slotNames?.[T0]||q(`wear_${T0}`)]),kind:R0,items:D.slice(N0*3*I0,(N0+1)*3*I0),rows:I0,pages:[N0,G0],hint:M.length>1&&q("dress_other"),keys:[[q("dres\
s_done"),{dressed:!0},.6,!0],[q("dress_was"),{undress:$},.4]],close:{close:!0}};return Mo(er,$0)}async function Xi(d,w,b){let M=y.moments.find(D=>D.id===d.take),$=await G(M.id),S=We.
worn($),{[w]:T,...L}=M.clothes||{},W=b&&b!==S.get(w)[0]?{...L,[w]:b}:L,N=M.was||{box:M.box,wears:M.wears};if(!Object.keys(W).length)return L0(M.id,{clothes:{},was:null,...N});let j0=We.
parts($,H(M,$),W,await z($),t.pack),R0=[M.by,...M.who.filter(D=>D!==M.by)].map(D=>{let I0=t.pack(D);return I0?vt(I0,W[D]||S.get(D)?.[0]||""):""}),i0=R0.filter(Boolean).join(", ").split(
", ");return L0(M.id,{clothes:W,was:N,box:We.boxWith(N.box,j0),wears:i0.length>3?`${i0.slice(0,3).join(", ")} …`:i0.join(", ")})}async function Zi(d){let w=y.moments.find(W=>W.id===
d.take),b=w&&await R(w.id);if(!b)return null;let M=b.cuts.length-1;Object.assign(d,{from:0,to:M,at:Math.min(M,d.at??H(w,b))}),d.rec={...w,...b,still:d.at};let $=await Vi(w,await G(
w.id),d.at);if(d.dress&&$.some(W=>W[0]===d.dress))return Ji(d,w,b,$);d.dress=null,(!d.thumbs||d.where!==w.back||d.wore!==w.clothes)&&(d.where=w.back,d.wore=w.clothes,d.thumbs=cr(w,
b.cuts,mo));let S=w.taker&&!w.who.includes(w.taker)?q("shot_by",{name:k(w.taker)}):"",T=Tn(d)||[S,w.waits&&q(w.first?"shot_first":"shot_waits")].filter(Boolean).join(" "),L=A||T;return Mo(
oo,{laid:d.laid=J0(w,d.as),cut:b.cuts[d.at],renames:!0,name:w.name,under:`${w.names[0]}${w.names.length>1?` +${w.names.length-1}`:""}, ${Ke(w)}`,rows:[...await Nn(d,w),...$.length?
[[q("dress_them"),$.map(([W,N,,j0,R0])=>[W,N,Wr(Zs,W,j0,R0,hn($.length)-5,eo)]),null,W=>({dress:W}),!0]]:[]],people:$,keys:w.waits?[[q("keepIn"),{yes:!0},xl,!0],...wo(1-xl,!1,d.moving)]:
wo(1,!0,d.moving),more:[q(d.sure?"book_sure":"book_toss"),{remove:!0}],says:L?Ml(L):null,lines:_n(d,T),close:{close:!0},strip:M>1&&{...d.thumbs,now:b.cuts[d.at],at:d.at/M*(mo-1),words:[
q("before"),q("dragIt"),q("after")]}})}async function Qi(d){let w=d.rec=d.recs[d.at]||=io({list:d.shots,i:d.at,only:d.only,store:t,now:d.now,film:!1});if(!w)return null;d.place&&(w.
back=d.place),await Fe?.(),d.laid=J0(w,d.as),await Fe?.(),(!d.thumbs||d.where!==w.back)&&(d.where=w.back,d.thumbs=qr({list:d.shots,at:d.at,only:d.only,from:d.from,to:d.to,n:mo,look:w}),
await Fe?.());let b=Tn(d)||(d.as==="card"?q(`keep_${w.kind}`):""),M=A||b,$=Math.round((d.shots.at(-1).t-d.shots[d.from].t)/1e3);return Mo(oo,{laid:d.laid,cut:w.cuts[w.still],name:q(
"keepNow"),under:`${w.names[0]}${w.names.length>1?` +${w.names.length-1}`:""}, ${Ke(w)}`,rows:await Nn(d,w),keys:[d.kept?[q("book_open"),{open:!0},xl,!0]:[q("keepIn"),{keep:!0},xl,
!0],...wo(1-xl,!1,d.moving)],more:d.kept?null:[q("book_toss"),{close:!0}],says:M?Ml(M):null,lines:_n(d,b),close:{close:!0},strip:{...d.thumbs,now:d.thumbs.one(d.at),at:(d.at-d.from)/
Math.max(1,d.to-d.from)*(mo-1),words:[q($>1?"ago":"ago_1",{n:$}),q("dragIt"),q("pressed")]}})}let Ol=async d=>{if(!Fe)return to(d);for(;;){let{done:w,value:b}=d.next();if(w)return b;
await Fe()}},Rr=d=>d.shots?Qi(d):d.take?Zi(d):d.paper?Bi(d):d.tab==="cards"?Ui(d):d.tab==="days"?Mt(d):d.tab==="thanks"?Ki(d):bt(),$l=null,C0=(d,w="")=>{A=w,O=d,_()},Pr=d=>({list:d.
shots,i:d.at,only:d.only,store:t,now:d.now,film:!0,later:h}),Lr=(d,w)=>w&&{...w,back:d.place||w.back},Dr=d=>d.shots?Lr(d,io(Pr(d))):d.rec,Cr=async d=>d.shots?Lr(d,await zr(Pr(d))):
d.rec,Wn=async(d,w)=>{let b=w!=="airmail"&&d.moving,M=b==="sound"?await Cr(d):Dr(d),$={...qe(M,w),issue:d.issue};return b==="sound"?ir(M,w,$):b?ar(M,w,$):rr(M,ie(M,w),$)},Fr=0,e2=(d,w)=>{
y={...y,moments:y.moments.map(b=>b.id===d?{...b,pic:w}:b)},J(Fr),Fr=C(()=>L0(d,{pic:w}),300)},go=d=>d.paper?`${q("paper_name")}, ${po(d.paper)}`:`${d.rec.names[0]}, ${d.rec.name} ${Ge(
d.rec.at)}`,Rn=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(d=>d.toString(16).padStart(2,"0")).join("");async function Qt(d){let w=O;if(!w)return;if("tab"in d)return C0({
tab:d.tab});if(d.visit||d.tip)return window.open(d.visit||`${a1[0][1]}support.html`),$l?$l():yo();if("who"in d)return C0({tab:"cards",who:d.who});if(w.dress){if(d.close||d.dressed)
return C0({...w,dress:null,page:0,moving:w.moved});if(d.turn)return C0({...w,page:w.page+d.turn});if(d.kind)return C0({...w,kind:d.kind,page:0});if(d.piece||d.undress){let M=y.moments.
find(T=>T.id===w.take),$=await G(M.id),S=M.clothes?.[w.dress]||We.worn($).get(w.dress)[0];return await Xi(w,w.dress,d.piece?We.change(t.pack(w.dress),S,w.kind,d.piece):null),O===w&&
C0({...w})}}if(d.dress)return C0({...w,dress:d.dress,page:0,moving:!1,moved:w.dress?w.moved:w.moving,sure:!1});if("turn"in d)return C0({...w,i:w.i+d.turn});if("as"in d||"moving"in d||
"place"in d)return!("moving"in d)&&(w.take||w.kept)&&L0(w.take||w.kept,d.place?{back:d.place}:d),C0({...w,...d,...d.as==="airmail"&&{moving:!1},sure:!1});if(d.take){let M=y.moments.
find($=>$.id===d.take);return(M.fresh||M.diary)&&L0(M.id,{fresh:!1,diary:!1}),C0({take:M.id,as:M.as,moving:!M.waits&&M.as!=="airmail",back:w})}if(d.paper)return C0({paper:d.paper,moving:!0,
back:w});if(d.lead)return D0(`${w.paper}-01`,{lead:d.lead}),C0({...w});if(d.close)return w.back?C0(w.back):$l?$l():yo();if(d.open)return C0({tab:"days"});if(d.yes)return ko(w.take,
!0),C0({...w,sure:!1},q("keptIn"));if(d.name)return L0(w.take,{name:d.name}),C0({...w});if(d.remove)return w.sure?(ko(w.take,!1),C0(w.back||{tab:"days"})):C0({...w,sure:!0});if(w.busy)
return;w.busy=!0;let b=(M,$)=>{w.busy=!1,O&&(O===w||O.busy)&&C0({...O,busy:!1,...$},M)};A?C0({...w}):C0({...w},q("makes")),await new Promise(M=>C(M,40));try{if(d.keep){let{cuts:T,span:L,
...W}=await Cr(w),N={...W,id:Rn(),as:w.as,fresh:!0,diary:!0},j0=await l.store({...N,cuts:T.map(R0=>R0.toDataURL())});if(j0){let{ms:R0,still:i0,poses:D,dark:I0,sound:G0,...N0}=N;j++,
y={...y,moments:[...y.moments,N0]},p()}return b(q(j0?"keptIn":"keptNot"),{kept:j0&&N.id})}let M=await Wn(w,w.as),$=go(w);if(d.copy)return b(q(await l.copy(M,$)?w.moving?"copiedFile":
"copied":"copiedNot"));if(d.share){let T=B.querySelector(".pxm-out")?.getBoundingClientRect(),L=T&&await l.share(M,$,T.left+T.width/2,T.top+T.height/2);return b(L?"":q("shareNot"))}
let S=await l.save(M,$);return b(S?q("savedAs",{file:S}):S===!1?q("savedNot"):"")}catch(M){return console.error(M),b(q("savedNot"))}}let xt=null,Al=!1,Pn=d=>{let w=d.rec,b=JSON.stringify(
[d.take,d.paper,w.at,d.at,d.as,d.moving,d.place,w.back,w.name,w.clothes]);if(xt?.key===b)return xt;let M=xt={key:b,ready:!1};return M.done=(async()=>{let $=await Wn(d,d.as);if(xt!==
M)return!1;let[S]=Le(d.laid,d.rec.cuts[d.shots?0:d.at],1),T=new Uint8Array(await(await new Promise(L=>S.toBlob(L,"image/png"))).arrayBuffer());return xt===M&&(M.ready=await l.hold(
$,go(d),T))})().catch($=>(console.error($),xt===M&&(xt=null),!1)),M},yo=()=>C0(null);function ko(d,w){w?L0(d,{waits:!1}):(j++,y={...y,moments:y.moments.filter(b=>b.id!==d)},v.delete(
d),l.say("book","remove",d)),p()}let bo=(d,w)=>{let{w:b,h:M}=m(),$=Y||1,S=Math.min(b*$/d,M*$/w),T=S<2?Math.floor(S*2)/2:Math.floor(S);return Math.max(1,Math.min(T,Math.round(2*$)))/
$};function t2({of:d,k:w,fine:b}){let M=e.useRef(null);return e.useLayoutEffect(()=>{let $=d(b),S=M.current;S.width=$.width,S.height=$.height,Object.assign(S.style,{width:`${$.width/
b*w}px`,height:`${$.height/b*w}px`}),S.getContext("2d").drawImage($,0,0)},[d,w,b]),g("canvas",{ref:M,"aria-hidden":!0})}function l2({v:d,k:w}){let b=e.useRef(null);e.useEffect(()=>{
let L=d.shots?Dr(d):d.rec,W=Y||1,N=b.current;if(!L||!N)return;let j0=L.still,R0=0,i0=0,D=Le(d.laid,L.cuts[j0],Math.max(1,Math.round(w*W))),I0=N.getContext("2d");N.width=D[0].width,
N.height=D[0].height;let G0=()=>{Le(d.laid,L.cuts[j0],Math.max(1,Math.round(w*W)),D,R0),I0.drawImage(D[0],0,0),R0+=L.ms[j0],i0=C(G0,L.ms[j0]),j0=(j0+1)%L.cuts.length};return G0(),()=>J(
i0)},[d.laid,d.at,w]);let{x:M,y:$}=d.print.lies[0],{w:S,h:T}=d.laid.print;return g("canvas",{ref:b,"aria-hidden":!0,style:{left:M*w,top:$*w,width:S*w,height:T*w}})}let Ln=(d,w)=>({
...d,side:w,...$a(d.both,d.whole,d.fine,w,q)}),Mo=async(d,w)=>{await Fe?.();let b=d(w);await Fe?.();let M=d({...w,below:!0}),[$,S]=[b,M].map(T=>bo(T.w,T.h));return S>$||S===$&&b.w*
$>m().w?M:b},Hr=function*(d,w,b,M){let $=w.w===K.w&&te(),S=bo($?Ze:w.w,w.h),T=Math.ceil(S*(Y||1)),L={v:d,p:w,k:S,half:$,fine:T,book:w.w===K.w,both:w,picture:yield*un(w,T)};if(yield,
!$)return L;let W=b?.half&&b.v.tab===d.tab&&b.v.who===d.who&&b.v.i===d.i;return Ln({...L,whole:L.picture},W?b.side:M)};function o2(){let[,d]=e.useReducer(I=>I+1,0),[w,b]=e.useState(
null),M=e.useRef(null),$=e.useRef(null),S=e.useRef(null),T=e.useRef(null),L=e.useRef(0),W=e.useRef(0);_=d;let N=O;$l=async()=>{let I=O,F=vr()?null:M.current?.animate([{},{opacity:0,
transform:"translateY(24px)"}],{duration:130,fill:"forwards"});await F?.finished.catch(()=>{}),O===I?yo():F?.cancel()},e.useEffect(()=>{let I=++W.current;if(!N){b(null);return}(async()=>{
await Promise.all([U,ao()]);let F=await Rr(N);if(I!==W.current)return;if(!F)return C0(N.back||null);N.print=F;let Z0=to(Hr(N,F,T.current,L.current));b(Z0),Z0.half&&(L.current=0)})().
catch(F=>{console.error(F),C0(null)})},[N]),e.useLayoutEffect(()=>{let I=$.current;if(!I||!w)return;I.width=w.picture.width,I.height=w.picture.height,I.getContext("2d").drawImage(w.
picture,0,0);let F=T.current;return T.current=w,F?R0(F,w):j0()},[w]);let j0=()=>{let I=M.current,F=x;if(x=null,!F||vr())return;I.style.animation="none";let Z0=I.getBoundingClientRect(),
Pe=F.left+F.width/2-Z0.left-Z0.width/2,et=F.top+F.height/2-Z0.top-Z0.height/2;I.animate([{transform:`translate(${Pe}px, ${et}px) scale(${F.height/Z0.height})`},{transform:"none"}],
{duration:Mf,easing:"cubic-bezier(0.2, 0.8, 0.3, 1)"})},R0=(I,F)=>{let Z0=S.current,Pe=tt=>tt.v.tab&&tt.v.tab!=="cover",et=I.v.tab==="cover"&&Pe(F),$o=Pe(I)&&Pe(F)&&(I.v.tab!==F.v.
tab||I.v.who!==F.v.who||I.v.i!==F.v.i||I.side!==F.side);if(!Z0||!et&&(!F.half!=!I.half||I.fine!==F.fine)||vr()||!(et||$o))return;let el=F.picture.width/F.p.w,tl=Z0.getContext("2d"),
Ot=Ja(F.half),i2={im:I.picture,h:I.p.h,k:I.fine},[Br,Ur]=[I,F].map(tt=>Si.indexOf(tt.v.tab)),c2=Br===Ur?I.v.who===F.v.who?Math.sign(F.v.i-I.v.i||F.side-I.side):1:Math.sign(Ur-Br),q2=et?
bf:kf,f2=performance.now(),Gr=0;Z0.width=F.picture.width+2*Ot.x*el,Z0.height=F.picture.height+2*Ot.y*el,Object.assign(Z0.style,{left:`${-Ot.x*F.k}px`,top:`${-Ot.y*F.k}px`,width:`${(F.
p.w+2*Ot.x)*F.k}px`,height:`${(F.p.h+2*Ot.y)*F.k}px`}),M.current.classList.add("pxm-turns"),M.current.classList.toggle("pxm-opens",et);let Kr=()=>{o0(Gr),Z0.width=Z0.height=0,M.current?.
classList.remove("pxm-opens","pxm-turns")},Yr=()=>{let tt=(performance.now()-f2)/q2;if(tt>=1)return Kr();tl.imageSmoothingEnabled=!1,tl.setTransform(1,0,0,1,0,0),tl.clearRect(0,0,Z0.
width,Z0.height),tl.translate(Ot.x*el,Ot.y*el),et?(F.half?ni:oi)(tl,el,i2,F.picture,tt*tt*(3-2*tt)):(F.half?ei:Qa)(tl,el,I.picture,F.picture,tt,c2),Gr=t0(Yr)};return Yr(),Kr};if(e.
useEffect(()=>{w?.both.news&&ve(w.v,w.both.news,w.half?w.side:void 0)},[w]),e.useEffect(()=>{w||(T.current=null),w&&M.current?.focus({preventScroll:!0})},[!!w]),e.useEffect(()=>{w&&
B.activeElement===B.body&&M.current?.focus({preventScroll:!0})},[w]),!N||!w)return null;let{p:i0,k:D,half:I0,side:G0,book:N0}=w,{w:$0}=i0,T0=I=>{if(I0&&G0!==(I>0?1:0))return b(Ln(w,
I>0?1:0));if(w.both.spots.some(F=>F.does.turn===I))return L.current=I>0?0:1,Qt({turn:I})},V0=I=>{if(I.key==="Escape")return I.preventDefault(),Qt({close:!0});let F={ArrowLeft:-1,ArrowRight:1}[I.
key];if(!(!F||/TEXTAREA|INPUT/.test(I.target.tagName)))return N.to>N.from?Dn(N,N.at+F):T0(F)},fe=I=>{if(!(I.buttons&1)&&I.type!=="pointerdown")return;I.type==="pointerdown"&&I.currentTarget.
setPointerCapture(I.pointerId);let F=I.currentTarget.getBoundingClientRect(),Z0=1/mo,Pe=((I.clientX-F.left)/F.width-Z0/2)/(1-Z0);Dn(N,N.from+Pe*(N.to-N.from))},Wt=l.hold&&N.laid&&!N.
dress&&i0.lies[0],Ie=Wt&&{x:Wt.x,y:Wt.y,w:N.laid.print.w,h:N.laid.print.h},xo=async I=>{if(I.preventDefault(),Al||N.busy)return;let F=Pn(N);if(Al=!0,!F.ready){C0({...N},q("makes"));
let Pe=!1,et=()=>Pe=!0;n0("pointerup",et,{once:!0});let $o=await F.done;if(s0("pointerup",et),Al=!1,!O||xt!==F||(C0({...O},$o?Pe?q("dragNow"):"":q("copiedNot")),!$o||Pe))return;Al=
!0}let Z0=M.current;Z0?.classList.add("pxm-aside"),await new Promise(Pe=>C(Pe,30)),await l.drag(),Al=!1,Z0?.classList.remove("pxm-aside")},Sl=I=>Ie&&I.does.dress&&I.x>=Ie.x&&I.x<Ie.
x+Ie.w&&I.y>=Ie.y&&I.y<Ie.y+Ie.h,{w:He,h:Cn}=m(),El=i0.h*D;!N0&&!N.tab&&(N.seat||=[(He+$0*D)/2,(Cn-El)/2]);let[n2,s2]=N.seat||[],r2=N.seat&&{left:Math.round(Math.max(0,n2-$0*D)-(He-
$0*D)/2),top:Math.round(Math.min(Cn-El,s2)-(Cn-El)/2)},a2=I=>g("button",{type:"button",className:"pxm-shut","aria-label":q("book_close"),style:I,onClick:()=>Qt({close:!0})}),Oo=I=>({
left:I.x*D,top:I.y*D,width:I.w*D,height:I.h*D,...Ai(I,D)});return g("div",{ref:M,className:`pxm-book${N0?"":" pxm-one"}`,role:"dialog","aria-label":q(N.shots?"keepNow":"book"),tabIndex:-1,
onKeyDown:V0,style:{width:$0*D,height:El,...r2}},g("div",{className:"pxm-leaf",style:{width:$0*D,height:El}},g("p",{className:"pxm-said",role:"status"},A),i0.names&&g("ol",{className:"\
pxm-said"},i0.names.map((I,F)=>g("li",{key:F},I))),g("canvas",{ref:$,"aria-hidden":!0,style:{left:0,top:0,width:i0.w*D,height:i0.h*D}}),N.moving&&w.v===N&&N.laid&&g(l2,{v:N,k:D}),Ie&&
g("div",{className:"pxm-out",title:q("dragOut"),draggable:!0,style:{left:Ie.x*D,top:Ie.y*D,width:Ie.w*D,height:Ie.h*D},onPointerEnter:()=>Pn(N),onDragStart:xo}),g("canvas",{ref:S,className:"\
pxm-over","aria-hidden":!0,width:0,height:0}),i0.spots.map((I,F)=>g("button",{key:`${JSON.stringify(I.does)}${F}`,type:"button","aria-label":I.label==="close"?q("book_close"):I.label,
"data-fold":I.fold,"aria-pressed":"on"in I?!!I.on:void 0,title:I.does.take||I.does.paper||I.does.lead||I.does.who||I.does.piece||I.does.dress||I.does.visit||I.does.tip?I.label:void 0,
style:Oo(I),className:I.rise?"pxm-rises":void 0,...Sl(I)&&{draggable:!0,onPointerEnter:()=>Pn(N),onDragStart:xo},onClick:()=>I.does.turn?T0(I.does.turn):Qt(I.does)},I.rise&&g(t2,{of:I.
rise,k:D,fine:w.fine}))),i0.strip&&g("div",{className:"pxm-strip",role:"slider",tabIndex:0,"aria-label":q("dragIt"),"aria-valuemin":0,"aria-valuemax":N.to-N.from,"aria-valuenow":N.
at-N.from,style:Oo(i0.strip),onPointerDown:fe,onPointerMove:fe}),i0.name&&g("input",{key:`${N.take} ${N.rec?.name}`,className:"pxm-name",defaultValue:N.rec?.name,maxLength:40,"aria\
-label":q("book_name_edit"),title:q("book_name_edit"),spellCheck:!1,style:{...Oo(i0.name),fontSize:18.7*D},onKeyDown:I=>{I.key==="Escape"?I.target.value=N.rec.name:I.stopPropagation(),
(I.key==="Escape"||I.key==="Enter")&&(I.stopPropagation(),I.target.blur(),M.current?.focus({preventScroll:!0}))},onBlur:I=>{let F=I.target.value.trim();F&&F!==N.rec.name&&Qt({name:F})}}),
i0.note&&g("textarea",{key:N.day,defaultValue:N.note,maxLength:400,placeholder:q("book_note"),"aria-label":q("book_note"),spellCheck:!1,style:{...Oo(i0.note),fontSize:i0.note.size*
D,lineHeight:`${i0.note.step*D}px`},onKeyDown:I=>I.key!=="Escape"&&I.stopPropagation(),onChange:I=>D0(N.day,{note:I.target.value})})),N0&&a2({top:44*D-40,right:I0?0:(K.w-700)*D}))}
let Dn=(d,w)=>{let b=Math.max(d.from,Math.min(d.to,Math.round(w)));b!==d.at&&(d.take&&e2(d.take,b),C0({...d,at:b,kept:!1}))};return{View:o2,flat:{async draw(d,w,b){await Promise.all(
[U,ao()]),Fe=Ao($=>C($));let M=await Rr(d);return await Fe(),M&&Ol(Hr(d,d.print=M,w,b))},does:Qt,move:Dn,see:ve,turned:Ln,writeDay:D0,get view(){return O},get says(){return A},hear:d=>_=
d,lost:d=>C0(d.back||null)},close:yo,get open(){return!!O},get days(){return y.days},get kept(){return c0()},pictured:({kind:d,by:w,id:b})=>y.moments.some(M=>M.of===b&&d==="egg"==(M.
kind==="egg")&&(d!=="egg"||M.by===w)),get news(){return new Set(Re().all.map(d=>d.id)).size},writeDay:D0,fit:()=>O&&C0({...O}),loaded:U,refresh:P,async shoot({by:d,shots:w,on:b,last:M,
first:$}){await Promise.all([U,ao()]);let S=qs(w,b?.by);if(!S)return null;let T=await zr({list:w,i:M?w.length-1:S.at,only:b?.by,store:t,now:new Date,later:h});if(!T)return null;let{
span:L,...W}=T,{cuts:N,ms:j0,still:R0,poses:i0,dark:D,sound:I0,...G0}={...W,id:Rn(),as:"photo",fresh:!0,diary:!0,waits:!0,...$&&{first:$},taker:d};if(!await l.store({...G0,ms:j0,still:R0,
poses:i0,dark:D,sound:I0,cuts:N.map(T0=>T0.toDataURL())}))return null;j++,y={...y,moments:[...y.moments,G0]},h||v.set(G0.id,Promise.resolve({cuts:N,ms:j0,still:R0,poses:i0,dark:D,sound:I0}));
let $0=y.moments.filter(T0=>T0.waits&&!T0.first);return $0.length>yf&&ko($0[0].id,!1),p(),G0},async card(d,w,b,M,$){let S=await R(d.id),T=Y||1,L=k(w,!0),W=$?q("shot_now",{name:L}):
q(d.who.includes(w)?d.of==="selfie"?"shot_self":"shot_us":"shot_took",{name:L}),N=tr({laid:J0(d,"photo"),cut:S.cuts[H(d,S)],word:W,keys:$?[...n?[[q("shot_share"),"send",.4,!0]]:[],
[q("copy"),"copy",n?.3:.5,!n],[q("shot_keep"),"yes",n?.3:.5]]:[[q("shot_share"),"share",.42,!0],[q("shot_keep"),"yes",.3],[q("shot_no"),"no",.28]]}),j0=B.createElement("div"),R0=to(
un(N,Math.max(1,Math.round(b*T))));return j0.className="pxm-asked",j0.setAttribute("role","dialog"),j0.setAttribute("aria-label",W),Object.assign(j0.style,{width:`${N.w*b}px`,height:`${N.
h*b}px`}),Object.assign(R0.style,{width:"100%",height:"100%"}),j0.append(R0,...N.spots.map(i0=>{let D=B.createElement("button");return D.type="button",D.setAttribute("aria-label",i0.
label),Object.assign(D.style,{left:`${i0.x*b}px`,top:`${i0.y*b}px`,width:`${i0.w*b}px`,height:`${i0.h*b}px`}),D.style.setProperty("--lit",Ai(i0,b)?.["--lit"]||""),D.onclick=()=>M(i0.
does),D})),j0},async out(d,w,b,M){let $=y.moments.find(N=>N.id===d),S=$&&await G(d);if(!S)return!1;let T={...$,...S,still:H($,S)},L=await Wn({rec:T,moving:!1},$.as),W=go({rec:T});return w===
"copy"?l.copy(L,W):l.share(L,W,b,M)},answer(d,w){w==="share"?C0({take:d,as:"photo",moving:!1}):ko(d,w==="yes")},async inFrame(d,w,b){let M=d&&await R(d.id),$=M&&so.framed(d,M.cuts[H(
d,M)],b);return $?(Object.assign($.style,{width:`${$.width*w}px`,height:`${$.height*w}px`}),$):null},thanked:()=>O?.tab==="thanks"&&C0({...O}),show:(d,w)=>{x=w,C0({tab:d||"cover"})},
async put(d){let w={...d,id:Rn(),fresh:!0,diary:!0};if(!await l.store({...w,cuts:d.cuts.map(T=>T.toDataURL())}))return!1;let{ms:b,still:M,cuts:$,...S}=w;return j++,y={...y,moments:[
...y.moments,S]},p(),!0},keep(d,w="card"){let b=[...o.list],M=qs(b,d);return M?(C0({shots:b,only:d||M.on?.by,at:M.at,from:M.from,to:M.to,recs:{},now:new Date,as:w,moving:!1}),!0):!1}}}var ji={em:75,letters:{" ":[16.1,""],"!":[12.1,"m0-40l8 0l0 28l-8 0m0 4l8 0l0 8l-8 0"],'"':[24.1,"m0-40l8 0l0 12l-8 0m12-12l8 0l0 12l-8 0"],"#":[48.2,"m24-20l4 0l0-8l-8 0l0 8l-4 0l\
0 8l8 0m-24 0l8 0l0-8l4 0l0-8l-4 0l0-4l8 0l0-8l8 0l0 8l8 0l0-8l8 0l0 8l4 0l0 4l-8 0l0 8l-4 0l0 8l4 0l0 4l-8 0l0 8l-8 0l0-8l-8 0l0 8l-8 0l0-8l-4 0"],$:[32.1,"m20-16l-4 0l0 8l4 0m-8 \
8l-8 0l0-4l-4 0l0-8l8 0l0 4l4 0l0-8l-8 0l0-4l-4 0l0-16l4 0l0-4l8 0l0-4l4 0l0 4l8 0l0 4l4 0l0 8l-8 0l0-4l-12 0l0 8l4 0l0-8l4 0l0 8l8 0l0 4l4 0l0 16l-4 0l0 4l-8 0l0 4l-4 0"],"%":[48.2,
"m4-8l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 8l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0m-4-32l4 0l0-4l4 0l0-4l4 0\
l0 4l4 0l0 4l4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0-4l-4 0l0-4l-4 0m32 20l4 0l0-4l-4 0m-20-16l0-4l-4 0l0 4m16 16l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0-4l-4 0l0\
-4l-4 0"],"&":[44.2,"m8-24l8 0l0-8l-8 0m-8 12l4 0l0-4l-4 0l0-12l4 0l0-4l16 0l0 4l4 0l0 12l-4 0l0 4l4 0l0 4l4 0l0-4l8 0l0 8l-4 0l0 4l4 0l0 4l4 0l0 4l-12 0l0-4l-4 0l0 4l-20 0l0-4l-4 \
0m8-4l12 0l0-4l-4 0l0-4l-8 0"],"'":[12.1,"m0-40l8 0l0 12l-8 0"],"(":[20.1,"m0-32l4 0l0-4l4 0l0-4l8 0l0 4l-4 0l0 4l-4 0l0 32l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0-4l-4 0"],")":[20.1,"m16-\
32l0 32l-4 0l0 4l-4 0l0 4l-8 0l0-4l4 0l0-4l4 0l0-32l-4 0l0-4l-4 0l0-4l8 0l0 4l4 0l0 4"],"*":[24.1,"m8-40l4 0l0 12l-4 0m8-8l4 0l0 4l-4 0m-16-4l4 0l0 4l-4 0m12 4l4 0l0 4l-4 0m-8-4l4 \
0l0 4l-4 0"],"+":[28.1,"m8-16l-8 0l0-8l8 0l0-8l8 0l0 8l8 0l0 8l-8 0l0 8l-8 0"],",":[12.1,"m4 0l-4 0l0-8l8 0l0 12l-4 0m-4 0l4 0l0 4l-4 0"],"-":[28.1,"m0-24l24 0l0 8l-24 0"],".":[12.1,
"m0-8l8 0l0 8l-8 0"],"/":[24.1,"m0-4l4 0l0-12l4 0l0-12l4 0l0-12l8 0l0 12l-4 0l0 12l-4 0l0 12l-4 0l0 12l-8 0"],0:[28.1,"m0-36l4 0l0-4l16 0l0 4l4 0l0 32l-4 0l0 4l-16 0l0-4l-4 0m16-28\
l-8 0l0 24l8 0"],1:[16.1,"m0-40l12 0l0 40l-8 0l0-32l-4 0"],2:[32.1,"m0-12l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l-12 0l0 4l-8 0l0-8l4 0l0-4l20 0l0 4l4 0l0 12l-4 0l0 4l-4 0l0 4l-4 \
0l0 4l-4 0l0 4l16 0l0 8l-28 0"],3:[32.1,"m0-12l8 0l0 4l12 0l0-8l-12 0l0-8l12 0l0-8l-12 0l0 4l-8 0l0-8l4 0l0-4l20 0l0 4l4 0l0 12l-4 0l0 8l4 0l0 12l-4 0l0 4l-20 0l0-4l-4 0"],4:[28.1,
"m12-28l0 4l-4 0l0 8l8 0l0-12m-16 4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l8 0l0 40l-8 0l0-8l-16 0"],5:[28.1,"m0-12l8 0l0 4l8 0l0-8l-12 0l0-4l-4 0l0-20l24 0l0 8l-16 0l0 8l12 0l0 4l4 0l0 1\
6l-4 0l0 4l-16 0l0-4l-4 0"],6:[32.1,"m20-16l-12 0l0 8l12 0m-12-16l16 0l0 4l4 0l0 16l-4 0l0 4l-20 0l0-4l-4 0l0-32l4 0l0-4l20 0l0 4l4 0l0 8l-8 0l0-4l-12 0"],7:[28.1,"m8-20l4 0l0-4l4 \
0l0-8l-16 0l0-8l24 0l0 20l-4 0l0 8l-4 0l0 12l-8 0"],8:[32.1,"m0-20l4 0l0-4l-4 0l0-12l4 0l0-4l20 0l0 4l4 0l0 12l-4 0l0 4l4 0l0 16l-4 0l0 4l-20 0l0-4l-4 0m8-20l12 0l0-8l-12 0m12 16l-\
12 0l0 8l12 0"],9:[32.1,"m4-4l-4 0l0-8l8 0l0 4l12 0l0-8l-16 0l0-4l-4 0l0-16l4 0l0-4l20 0l0 4l4 0l0 32l-4 0l0 4l-20 0m4-24l12 0l0-8l-12 0"],":":[12.1,"m0-32l8 0l0 8l-8 0m0 16l8 0l0 \
8l-8 0"],";":[12.1,"m0-32l8 0l0 8l-8 0m4 24l-4 0l0-8l8 0l0 12l-4 0m-4 0l4 0l0 4l-4 0"],"<":[36.2,"m4-12l-4 0l0-12l4 0l0-4l8 0l0-4l8 0l0-4l12 0l0 8l-8 0l0 4l-8 0l0 4l-4 0l0 4l4 0l0 \
4l8 0l0 4l8 0l0 8l-12 0l0-4l-8 0l0-4l-8 0"],"=":[28.1,"m0-28l24 0l0 8l-24 0m0 4l24 0l0 8l-24 0"],">":[36.2,"m0-8l8 0l0-4l8 0l0-4l4 0l0-4l-4 0l0-4l-8 0l0-4l-8 0l0-8l12 0l0 4l8 0l0 4\
l8 0l0 4l4 0l0 12l-4 0l0 4l-8 0l0 4l-8 0l0 4l-12 0"],"?":[28.1,"m8-24l4 0l0-4l4 0l0-4l-8 0l0 4l-8 0l0-8l4 0l0-4l16 0l0 4l4 0l0 12l-4 0l0 4l-4 0l0 8l-8 0m0 4l8 0l0 8l-8 0"],"@":[48.2,
"m4-4l-4 0l0-28l4 0l0-4l4 0l0-4l28 0l0 4l4 0l0 4l4 0l0 20l-4 0l0 4l-12 0l0-4l-4 0l0 4l-8 0l0-4l-4 0l0-12l4 0l0-4l16 0l0 16l4 0l0-16l-4 0l0-4l-20 0l0 4l-4 0l0 20l4 0l0 4l24 0l0 4l-4\
 0l0 4l-24 0l0-4l-4 0m16-16l4 0l0-4l-4 0"],A:[32.1,"m0-28l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 28l-8 0l0-8l-12 0l0 8l-8 0m8-16l12 0l0-8l-4 0l0-4l-4 0l0 4l-4 0"],B:[
32.1,"m20-32l-12 0l0 8l12 0m-12 16l12 0l0-8l-12 0m16-4l4 0l0 16l-4 0l0 4l-24 0l0-40l24 0l0 4l4 0l0 12l-4 0"],C:[32.1,"m20-12l8 0l0 8l-4 0l0 4l-20 0l0-4l-4 0l0-32l4 0l0-4l20 0l0 4l4\
 0l0 8l-8 0l0-4l-8 0l0 4l-4 0l0 16l4 0l0 4l8 0"],D:[32.1,"m0-40l24 0l0 4l4 0l0 32l-4 0l0 4l-24 0m16-12l4 0l0-16l-4 0l0-4l-8 0l0 24l8 0"],E:[28.1,"m8-8l16 0l0 8l-24 0l0-40l24 0l0 8l\
-16 0l0 8l12 0l0 8l-12 0"],F:[28.1,"m8-24l12 0l0 8l-12 0l0 16l-8 0l0-40l24 0l0 8l-16 0"],G:[32.1,"m12-24l16 0l0 20l-4 0l0 4l-20 0l0-4l-4 0l0-32l4 0l0-4l20 0l0 4l4 0l0 8l-8 0l0-4l-8\
 0l0 4l-4 0l0 16l4 0l0 4l8 0l0-8l-8 0"],H:[32.1,"m8-24l12 0l0-16l8 0l0 40l-8 0l0-16l-12 0l0 16l-8 0l0-40l8 0"],I:[12.1,"m0-40l8 0l0 40l-8 0"],J:[28.1,"m8-8l4 0l0-4l4 0l0-28l8 0l0 3\
6l-4 0l0 4l-16 0l0-4l-4 0l0-8l8 0"],K:[28.1,"m12-16l-4 0l0 16l-8 0l0-40l8 0l0 16l4 0l0-4l4 0l0-12l8 0l0 12l-4 0l0 4l-4 0l0 4l4 0l0 4l4 0l0 16l-8 0l0-12l-4 0"],L:[24.1,"m8-8l12 0l0 \
8l-20 0l0-40l8 0"],M:[40.2,"m16-20l-4 0l0-4l-4 0l0 24l-8 0l0-40l8 0l0 4l4 0l0 4l4 0l0 4l4 0l0-4l4 0l0-4l4 0l0-4l8 0l0 40l-8 0l0-24l-4 0l0 4l-4 0l0 4l-4 0"],N:[36.2,"m16-12l-4 0l0-8\
l-4 0l0 20l-8 0l0-40l12 0l0 8l4 0l0 8l4 0l0 8l4 0l0-24l8 0l0 40l-12 0l0-4l-4 0"],O:[32.1,"m0-36l4 0l0-4l20 0l0 4l4 0l0 32l-4 0l0 4l-20 0l0-4l-4 0m16-8l4 0l0-16l-4 0l0-4l-4 0l0 4l-4\
 0l0 16l4 0l0 4l4 0"],P:[32.1,"m0-40l24 0l0 4l4 0l0 20l-4 0l0 4l-16 0l0 12l-8 0m20-32l-12 0l0 12l12 0"],Q:[32.1,"m16-12l4 0l0-16l-4 0l0-4l-4 0l0 4l-4 0l0 16l4 0l0 4l4 0m-4 8l-8 0l0\
-4l-4 0l0-32l4 0l0-4l20 0l0 4l4 0l0 32l-8 0l0 4l8 0l0 8l-12 0l0-4l-4 0"],R:[32.1,"m0-40l24 0l0 4l4 0l0 16l-4 0l0 4l4 0l0 16l-8 0l0-12l-12 0l0 12l-8 0m20-20l0-12l-12 0l0 12"],S:[32.1,
"m0-12l8 0l0 4l12 0l0-8l-16 0l0-4l-4 0l0-16l4 0l0-4l20 0l0 4l4 0l0 8l-8 0l0-4l-12 0l0 8l16 0l0 4l4 0l0 16l-4 0l0 4l-20 0l0-4l-4 0"],T:[28.1,"m8-32l-8 0l0-8l24 0l0 8l-8 0l0 32l-8 0"],
U:[32.1,"m16-12l4 0l0-28l8 0l0 36l-4 0l0 4l-20 0l0-4l-4 0l0-36l8 0l0 28l4 0l0 4l4 0"],V:[32.1,"m16-16l4 0l0-24l8 0l0 28l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0-4l-4 0l0-4l-4 0l0-4l-4 0l0\
-28l8 0l0 24l4 0l0 4l4 0"],W:[44.2,"m0-40l8 0l0 28l8 0l0-28l8 0l0 28l8 0l0-28l8 0l0 32l-4 0l0 4l-4 0l0 4l-4 0l0-4l-4 0l0-4l-8 0l0 4l-4 0l0 4l-4 0l0-4l-4 0l0-4l-4 0"],X:[32.1,"m0-16\
l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-12l8 0l0 8l4 0l0 4l4 0l0-4l4 0l0-8l8 0l0 12l-4 0l0 4l-4 0l0 4l4 0l0 4l4 0l0 16l-8 0l0-12l-4 0l0-4l-4 0l0 4l-4 0l0 12l-8 0"],Y:[36.2,"m12-12l-4 0l0-\
4l-4 0l0-4l-4 0l0-20l8 0l0 16l4 0l0 4l8 0l0-4l4 0l0-16l8 0l0 20l-4 0l0 4l-4 0l0 4l-4 0l0 12l-8 0"],Z:[36.2,"m0-12l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l-20 0l0-8l32 0l0 12l-4 0l0\
 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l20 0l0 8l-32 0"],"[":[20.1,"m8 0l8 0l0 4l-16 0l0-44l16 0l0 4l-8 0"],"\\":[24.1,"m20-4l0 12l-8 0l0-12l-4 0l0-12l-4 0l0-12l-4 0l0-12l8 0l0 12l4\
 0l0 12l4 0l0 12"],"]":[20.1,"m8 0l0-36l-8 0l0-4l16 0l0 44l-16 0l0-4"],"^":[32.1,"m0-28l4 0l0-4l4 0l0-4l12 0l0 4l4 0l0 4l4 0l0 8l-8 0l0-4l-4 0l0-4l-4 0l0 4l-4 0l0 4l-8 0"],_:[32.1,
"m0 8l0-8l28 0l0 8"],"`":[12.1,"m8-40l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4 0"],a:[32.1,"m4-4l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4 0l0 4l-12 0m4\
-8l12 0l0-4l-12 0"],b:[32.1,"m8-8l12 0l0-16l-12 0m0-4l4 0l0-4l12 0l0 4l4 0l0 24l-4 0l0 4l-24 0l0-40l8 0"],c:[32.1,"m20-12l8 0l0 8l-4 0l0 4l-20 0l0-4l-4 0l0-24l4 0l0-4l20 0l0 4l4 0l\
0 8l-8 0l0-4l-12 0l0 16l12 0"],d:[32.1,"m20-32l0-8l8 0l0 40l-8 0l0-4l-4 0l0 4l-12 0l0-4l-4 0l0-24l4 0l0-4m16 24l0-16l-12 0l0 16"],e:[32.1,"m0-28l4 0l0-4l20 0l0 4l4 0l0 16l-20 0l0 4\
l20 0l0 4l-4 0l0 4l-20 0l0-4l-4 0m8-16l12 0l0-4l-12 0"],f:[24.1,"m0-28l4 0l0-8l4 0l0-4l12 0l0 8l-8 0l0 4l8 0l0 8l-8 0l0 20l-8 0l0-20l-4 0"],g:[32.1,"m0 0l20 0l0-8l-4 0l0 4l-12 0l0-\
4l-4 0l0-20l4 0l0-4l24 0l0 36l-4 0l0 4l-20 0l0-4l-4 0m8-16l12 0l0-12l-12 0"],h:[32.1,"m8-28l4 0l0-4l12 0l0 4l4 0l0 28l-8 0l0-24l-12 0l0 24l-8 0l0-40l8 0"],i:[12.1,"m0-40l8 0l0 8l-8\
 0m0 4l8 0l0 28l-8 0"],j:[16.1,"m4-40l8 0l0 8l-8 0m-4 32l4 0l0-28l8 0l0 32l-4 0l0 4l-8 0"],k:[28.1,"m12-16l-4 0l0 16l-8 0l0-40l8 0l0 20l4 0l0-4l4 0l0-8l8 0l0 8l-4 0l0 4l-4 0l0 4l4 \
0l0 4l4 0l0 12l-8 0l0-12l-4 0"],l:[12.1,"m0-40l8 0l0 40l-8 0"],m:[44.2,"m8-28l4 0l0-4l8 0l0 4l8 0l0-4l8 0l0 4l4 0l0 28l-8 0l0-24l-8 0l0 24l-8 0l0-24l-8 0l0 24l-8 0l0-32l8 0"],n:[32.1,
"m8-28l4 0l0-4l12 0l0 4l4 0l0 28l-8 0l0-24l-12 0l0 24l-8 0l0-32l8 0"],o:[32.1,"m0-28l4 0l0-4l20 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0m20-20l-12 0l0 16l12 0"],p:[32.1,"m8-8l12 0l0-\
16l-12 0m0-4l4 0l0-4l12 0l0 4l4 0l0 24l-4 0l0 4l-16 0l0 8l-8 0l0-40l8 0"],q:[32.1,"m28-32l0 40l-8 0l0-12l-4 0l0 4l-12 0l0-4l-4 0l0-24l4 0l0-4m16 24l0-16l-12 0l0 16"],r:[28.1,"m16-2\
4l-4 0l0 4l-4 0l0 20l-8 0l0-32l8 0l0 4l4 0l0-4l8 0l0 4l4 0l0 4l-4 0l0 4l-4 0"],s:[28.1,"m4-4l-4 0l0-4l16 0l0-4l-12 0l0-4l-4 0l0-12l4 0l0-4l16 0l0 4l4 0l0 4l-16 0l0 4l12 0l0 4l4 0l0\
 12l-4 0l0 4l-16 0"],t:[24.1,"m0-28l4 0l0-8l4 0l0-4l4 0l0 12l8 0l0 8l-8 0l0 12l8 0l0 8l-12 0l0-4l-4 0l0-16l-4 0"],u:[32.1,"m16 0l-12 0l0-4l-4 0l0-28l8 0l0 24l12 0l0-24l8 0l0 32l-8 \
0l0-4l-4 0"],v:[32.1,"m8-8l-4 0l0-4l-4 0l0-20l8 0l0 16l4 0l0 4l4 0l0-4l4 0l0-16l8 0l0 20l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0-4l-4 0"],w:[44.2,"m4-8l-4 0l0-24l8 0l0 20l4 0l0 4l4 0l0-2\
4l8 0l0 24l4 0l0-4l4 0l0-20l8 0l0 24l-4 0l0 4l-4 0l0 4l-8 0l0-4l-8 0l0 4l-8 0l0-4l-4 0"],x:[32.1,"m0-12l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-8l8 0l0 4l4 0l0 4l4 0l0-4l4 0l0-4l8 0l0 8l-4\
 0l0 4l-4 0l0 4l4 0l0 4l4 0l0 12l-8 0l0-8l-4 0l0-4l-4 0l0 4l-4 0l0 8l-8 0"],y:[28.1,"m0 0l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-20l8 0l0 16l4 0l0 4l4 0l0-20l8 0l0 24l-4 0l0 4l-4 0l0 4l-4\
 0l0 4l-4 0l0 4l-8 0"],z:[32.1,"m0-8l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l-16 0l0-8l28 0l0 12l-4 0l0 4l-4 0l0 4l-4 0l0 4l12 0l0 8l-28 0"],"{":[20.1,"m8 4l-4 0l0-16l-4 0l0-8l4 0l0-16l4 0\
l0-4l8 0l0 4l-4 0l0 16l-4 0l0 8l4 0l0 16l4 0l0 4l-8 0"],"|":[12.1,"m0-40l8 0l0 48l-8 0"],"}":[20.1,"m4 4l0-16l4 0l0-8l-4 0l0-16l-4 0l0-4l8 0l0 4l4 0l0 16l4 0l0 8l-4 0l0 16l-4 0l0 4\
l-8 0l0-4"],"~":[32.1,"m0-24l4 0l0-4l12 0l0 4l8 0l0-4l4 0l0 12l-4 0l0 4l-12 0l0-4l-8 0l0 4l-4 0"],"¡":[12.1,"m8-32l-8 0l0-8l8 0m0 40l-8 0l0-28l8 0"],"¢":[32.1,"m12-4l-8 0l0-4l-4 \
0l0-20l4 0l0-4l8 0l0-4l4 0l0 4l8 0l0 4l4 0l0 8l-8 0l0-4l-4 0l0 12l4 0l0-4l8 0l0 8l-4 0l0 4l-8 0l0 4l-4 0m-4-12l4 0l0-12l-4 0"],"£":[28.1,"m0-12l4 0l0-4l-4 0l0-4l4 0l0-16l4 0l0-4l1\
2 0l0 4l4 0l0 8l-8 0l0-4l-4 0l0 12l8 0l0 4l-8 0l0 4l-4 0l0 4l16 0l0 8l-24 0"],"¥":[36.2,"m4-8l8 0l0-4l-8 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-16l8 0l0 12l4 0l0 4l8 0l0-4l4 0l0-12l8 0l0 1\
6l-4 0l0 4l-4 0l0 4l4 0l0 4l-8 0l0 4l8 0l0 4l-8 0l0 4l-8 0l0-4l-8 0"],"§":[28.1,"m16-20l-8 0l0 8l8 0m-16 8l4 0l0 4l12 0l0-4l-8 0l0-4l-4 0l0-4l-4 0l0-8l4 0l0-8l-4 0l0-8l4 0l0-4l16 \
0l0 4l4 0l0 8l-4 0l0-4l-12 0l0 4l8 0l0 4l4 0l0 4l4 0l0 8l-4 0l0 8l4 0l0 8l-4 0l0 4l-16 0l0-4l-4 0"],"¨":[20.1,"m12-44l8 0l0 8l-8 0m-12-8l8 0l0 8l-8 0"],"©":[48.2,"m8-8l4 0l0 4l20\
 0l0-4l4 0l0-20l-4 0l0-4l-20 0l0 4l-4 0m8 16l-4 0l0-12l4 0l0-4l12 0l0 8l-8 0l0 4l8 0l0 8l-12 0m-12 4l-4 0l0-28l4 0l0-4l4 0l0-4l28 0l0 4l4 0l0 4l4 0l0 28l-4 0l0 4l-4 0l0 4l-28 0l0-4\
l-4 0"],ª:[32.1,"m4-4l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4 0l0 4l-12 0m4-8l12 0l0-4l-12 0"],"«":[44.2,"m16-4l-4 0l0-4l-4 0l0-4l-4 0l0-4l-4 0\
l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l-4 0l0 4l-4 0l0 4l4 0l0 4l4 0l0 4l-4 0m20 4l-4 0l0-4l-4 0l0-4l-4 0l0-4l-4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l-4 0l0 4l-4 0l0\
 4l4 0l0 4l4 0l0 4l-4 0"],"®":[36.2,"m0-36l4 0l0-4l24 0l0 4l4 0l0 24l-4 0l0 4l-24 0l0-4l-4 0m12-16l8 0l0 4l-4 0l0 4l-4 0m12 4l0-16l-16 0l0 16"],"¯":[20.1,"m0-48l20 0l0 8l-20 0"],
"°":[28.1,"m8-28l-4 0l0-4l-4 0l0-8l4 0l0-4l4 0l0-4l8 0l0 4l4 0l0 4l4 0l0 8l-4 0l0 4l-4 0l0 4l-8 0m8-8l0-8l-8 0l0 8"],"´":[12.1,"m0-40l4 0l0-4l4 0l0-4l4 0l0 8l-4 0l0 4l-8 0"],"¶":[
28.1,"m20-40l4 0l0 40l-4 0m-20-36l4 0l0-4l12 0l0 40l-4 0l0-20l-8 0l0-4l-4 0"],"·":[12.1,"m0-24l8 0l0 8l-8 0"],"¸":[8,"m0 0l4 0l0 4l-4 0m4 0l4 0l0 12l-8 0l0-8l4 0"],º:[32.1,"m0-2\
8l4 0l0-4l20 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0m20-20l-12 0l0 16l12 0"],"»":[44.2,"m20-8l0-4l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 4l-4 0l0 4\
l-4 0l0 4l-4 0l0 4l-4 0l0-4m-20 4l0-4l-4 0l0-4l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4"],"¿":[28.1,"m16-32l-8 0l0-8l8 \
0m-4 28l-4 0l0 4l8 0l0-4l8 0l0 8l-4 0l0 4l-16 0l0-4l-4 0l0-12l4 0l0-4l4 0l0-8l8 0l0 12l-4 0"],À:[32.1,"m16-48l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4 0m-8 36l12 0l0-8l-4 0l0-4l-4 0l0 \
4l-4 0m-8-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 28l-8 0l0-8l-12 0l0 8l-8 0"],Á:[32.1,"m20-56l0 8l-4 0l0 4l-4 0l0-8l4 0l0-4m-16 28l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4\
l4 0l0 4l4 0l0 4l4 0l0 28l-8 0l0-8l-12 0l0 8l-8 0m8-16l12 0l0-8l-4 0l0-4l-4 0l0 4l-4 0"],Â:[32.1,"m4-48l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m-4 16l4 0l0-\
4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 28l-8 0l0-8l-12 0l0 8l-8 0m8-16l12 0l0-8l-4 0l0-4l-4 0l0 4l-4 0"],Ã:[32.1,"m16-48l-4 0l0-4l-4 0l0 4l-4 0l0-8l4 0l0-4l4 0l0 4l4 0l0 \
4l4 0l0-4l4 0l0 8l-4 0l0 4l-4 0m-16 16l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 28l-8 0l0-8l-12 0l0 8l-8 0m8-16l12 0l0-8l-4 0l0-4l-4 0l0 4l-4 0"],Ä:[32.1,"m4-52l8 0l0\
 8l-8 0m12-8l8 0l0 8l-8 0m-16 16l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 28l-8 0l0-8l-12 0l0 8l-8 0m8-16l12 0l0-8l-4 0l0-4l-4 0l0 4l-4 0"],Å:[32.1,"m16-48l0-4l-4 0l0\
 4m-12 20l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 28l-8 0l0-8l-12 0l0 8l-8 0m8-56l12 0l0 12l-12 0m0 28l12 0l0-8l-4 0l0-4l-4 0l0 4l-4 0"],Æ:[52.2,"m0-28l4 0l0-4l4 0l0\
-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0-8l24 0l0 8l-16 0l0 8l12 0l0 8l-12 0l0 8l16 0l0 8l-28 0l0-8l-12 0l0 8l-8 0m8-16l12 0l0-8l-4 0l0-4l-4 0l0 4l-4 0"],Ç:[32.1,"m12 0l-8 0l0-4l-4 0l0-32\
l4 0l0-4l20 0l0 4l4 0l0 8l-8 0l0-4l-8 0l0 4l-4 0l0 16l4 0l0 4l8 0l0-4l8 0l0 8l-4 0l0 4l-8 0l0 4l-4 0m0 4l4 0l0-4l4 0l0 12l-8 0"],È:[28.1,"m16-48l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l\
4 0m-8 44l16 0l0 8l-24 0l0-40l24 0l0 8l-16 0l0 8l12 0l0 8l-12 0"],É:[28.1,"m20-56l0 8l-4 0l0 4l-4 0l0-8l4 0l0-4m-8 48l16 0l0 8l-24 0l0-40l24 0l0 8l-16 0l0 8l12 0l0 8l-12 0"],Ê:[28.1,
"m4-48l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m4 36l16 0l0 8l-24 0l0-40l24 0l0 8l-16 0l0 8l12 0l0 8l-12 0"],Ë:[28.1,"m4-52l8 0l0 8l-8 0m12-8l8 0l0 8l-8 0m-8\
 36l16 0l0 8l-24 0l0-40l24 0l0 8l-16 0l0 8l12 0l0 8l-12 0"],Ì:[12.1,"m8-48l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4 0m-8 12l8 0l0 40l-8 0"],Í:[12.1,"m12-56l0 8l-4 0l0 4l-4 0l0-8l4 0l0\
-4m-8 16l8 0l0 40l-8 0"],Î:[16.1,"m0-52l4 0l0-4l8 0l0 4l4 0l0 8l-4 0l0-4l-8 0l0 4l-4 0m4 4l8 0l0 40l-8 0"],Ï:[16.1,"m12-52l8 0l0 8l-8 0m-16-8l8 0l0 8l-8 0m8 4l8 0l0 40l-8 0"],Ð:[
36.2,"m0-24l4 0l0-16l24 0l0 4l4 0l0 32l-4 0l0 4l-24 0l0-16l-4 0m20 4l4 0l0-16l-4 0l0-4l-8 0l0 8l8 0l0 8l-8 0l0 8l8 0"],Ñ:[36.2,"m20-48l-4 0l0-4l-4 0l0 4l-4 0l0-8l4 0l0-4l4 0l0 4l4\
 0l0 4l4 0l0-4l4 0l0 8l-4 0l0 4l-4 0m-4 32l-4 0l0-8l-4 0l0 20l-8 0l0-40l12 0l0 8l4 0l0 8l4 0l0 8l4 0l0-24l8 0l0 40l-12 0l0-4l-4 0"],Ò:[32.1,"m16-48l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0\
 4l4 0m-16 16l4 0l0-4l20 0l0 4l4 0l0 32l-4 0l0 4l-20 0l0-4l-4 0m16-8l4 0l0-16l-4 0l0-4l-4 0l0 4l-4 0l0 16l4 0l0 4l4 0"],Ó:[32.1,"m20-56l0 8l-4 0l0 4l-4 0l0-8l4 0l0-4m-16 20l4 0l0-\
4l20 0l0 4l4 0l0 32l-4 0l0 4l-20 0l0-4l-4 0m16-8l4 0l0-16l-4 0l0-4l-4 0l0 4l-4 0l0 16l4 0l0 4l4 0"],Ô:[32.1,"m4-48l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m-\
4 8l4 0l0-4l20 0l0 4l4 0l0 32l-4 0l0 4l-20 0l0-4l-4 0m16-8l4 0l0-16l-4 0l0-4l-4 0l0 4l-4 0l0 16l4 0l0 4l4 0"],Õ:[32.1,"m16-48l-4 0l0-4l-4 0l0 4l-4 0l0-8l4 0l0-4l4 0l0 4l4 0l0 4l4 \
0l0-4l4 0l0 8l-4 0l0 4l-4 0m-16 8l4 0l0-4l20 0l0 4l4 0l0 32l-4 0l0 4l-20 0l0-4l-4 0m16-8l4 0l0-16l-4 0l0-4l-4 0l0 4l-4 0l0 16l4 0l0 4l4 0"],Ö:[32.1,"m4-52l8 0l0 8l-8 0m12-8l8 0l0 \
8l-8 0m-16 8l4 0l0-4l20 0l0 4l4 0l0 32l-4 0l0 4l-20 0l0-4l-4 0m16-8l4 0l0-16l-4 0l0-4l-4 0l0 4l-4 0l0 16l4 0l0 4l4 0"],"×":[32.1,"m4-4l0-4l-4 0l0-4l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0\
-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l-4 0l0 4l-4 0l0 4l4 0l0 4l4 0l0 4l-4 0l0 4l-4 0l0-4l-4 0l0-4l-4 0l0 4l-4 0l0 4"],Ø:[48.2,"m16-20l4 0l0-4l8 0l0-4l-4 0l0-\
4l-4 0l0 4l-4 0m-16 16l4 0l0-4l4 0l0-20l4 0l0-4l20 0l0 4l4 0l0 4l8 0l0 4l-4 0l0 4l-4 0l0 20l-4 0l0 4l-20 0l0-4l-4 0l0-4l-8 0m24-4l4 0l0-8l-4 0l0 4l-8 0l0 4l4 0l0 4l4 0"],Ù:[32.1,"\
m16-48l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4 0m0 40l4 0l0-28l8 0l0 36l-4 0l0 4l-20 0l0-4l-4 0l0-36l8 0l0 28l4 0l0 4l4 0"],Ú:[32.1,"m20-56l0 8l-4 0l0 4l-4 0l0-8l4 0l0-4m0 44l4 0l0-28\
l8 0l0 36l-4 0l0 4l-20 0l0-4l-4 0l0-36l8 0l0 28l4 0l0 4l4 0"],Û:[32.1,"m4-48l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m12 32l4 0l0-28l8 0l0 36l-4 0l0 4l-20 0l\
0-4l-4 0l0-36l8 0l0 28l4 0l0 4l4 0"],Ü:[32.1,"m4-52l8 0l0 8l-8 0m12-8l8 0l0 8l-8 0m0 32l4 0l0-28l8 0l0 36l-4 0l0 4l-20 0l0-4l-4 0l0-36l8 0l0 28l4 0l0 4l4 0"],Ý:[36.2,"m24-56l0 8l\
-4 0l0 4l-4 0l0-8l4 0l0-4m-8 44l-4 0l0-4l-4 0l0-4l-4 0l0-20l8 0l0 16l4 0l0 4l8 0l0-4l4 0l0-16l8 0l0 20l-4 0l0 4l-4 0l0 4l-4 0l0 12l-8 0"],Þ:[32.1,"m24-28l4 0l0 12l-4 0l0 8l-16 0l0\
 8l-8 0l0-40l8 0l0 8l16 0m-4 8l-12 0l0 8l12 0"],ß:[32.1,"m12-8l8 0l0-8l-8 0l0-8l8 0l0-8l-12 0l0 32l-8 0l0-36l4 0l0-4l20 0l0 4l4 0l0 12l-4 0l0 4l4 0l0 16l-4 0l0 4l-12 0"],à:[32.1,
"m16-40l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4 0m-12 40l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4 0l0 4l-12 0m4-8l12 0l0-4l-12 0"],á:[32.1,"m8-40l4 0\
l0-4l4 0l0-4l4 0l0 8l-4 0l0 4l-8 0m-4 32l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4 0l0 4l-12 0m4-8l12 0l0-4l-12 0"],â:[32.1,"m4-40l4 0l0-4l4 0l0-4\
l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m4 28l12 0l0-4l-12 0m-4 8l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4 0l0 4l-12 0"],ã:[32.1,"m16-40l-\
4 0l0-4l-4 0l0 4l-4 0l0-8l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0-4l4 0l0 8l-4 0l0 4l-4 0m-8 28l12 0l0-4l-12 0m-4 8l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4\
 0l0 4l-12 0"],ä:[32.1,"m4-44l8 0l0 8l-8 0m12-8l8 0l0 8l-8 0m-8 28l12 0l0-4l-12 0m-4 8l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4 0l0 4l-12 0"],å:[
32.1,"m8-48l12 0l0 12l-12 0m0 28l12 0l0-4l-12 0m8-32l-4 0l0 4l4 0m-12 36l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4 0l0 4l-12 0"],æ:[48.2,"m36-24l-\
8 0l0 4l8 0m-28 12l8 0l0-4l-8 0m-4 8l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0-4l12 0l0 4l4 0l0 16l-16 0l0 4l16 0l0 4l-4 0l0 4l-20 0l0-4l-4 0l0 4l-12 0"],ç:[32.1,
"m12 0l-8 0l0-4l-4 0l0-24l4 0l0-4l20 0l0 4l4 0l0 8l-8 0l0-4l-12 0l0 16l12 0l0-4l8 0l0 8l-4 0l0 4l-8 0l0 4l-4 0m0 4l4 0l0-4l4 0l0 12l-8 0"],è:[32.1,"m16-40l4 0l0 4l-8 0l0-4l-4 0l0-\
8l4 0l0 4l4 0m-16 16l4 0l0-4l20 0l0 4l4 0l0 16l-20 0l0 4l20 0l0 4l-4 0l0 4l-20 0l0-4l-4 0m8-16l12 0l0-4l-12 0"],é:[32.1,"m8-40l4 0l0-4l4 0l0-4l4 0l0 8l-4 0l0 4l-8 0m-8 8l4 0l0-4l2\
0 0l0 4l4 0l0 16l-20 0l0 4l20 0l0 4l-4 0l0 4l-20 0l0-4l-4 0m8-16l12 0l0-4l-12 0"],ê:[32.1,"m4-40l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m-4 8l4 0l0-4l20 0l0\
 4l4 0l0 16l-20 0l0 4l20 0l0 4l-4 0l0 4l-20 0l0-4l-4 0m8-16l12 0l0-4l-12 0"],ë:[32.1,"m4-44l8 0l0 8l-8 0m12-8l8 0l0 8l-8 0m-16 8l4 0l0-4l20 0l0 4l4 0l0 16l-20 0l0 4l20 0l0 4l-4 0l\
0 4l-20 0l0-4l-4 0m8-16l12 0l0-4l-12 0"],ì:[12.1,"m8-40l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4 0m-8 16l8 0l0 28l-8 0"],í:[12.1,"m0-40l4 0l0-4l4 0l0-4l4 0l0 8l-4 0l0 4l-8 0m0 8l8 0l0\
 28l-8 0"],î:[16.1,"m0-44l4 0l0-4l8 0l0 4l4 0l0 8l-4 0l0-4l-8 0l0 4l-4 0m4 8l8 0l0 28l-8 0"],ï:[16.1,"m12-44l8 0l0 8l-8 0m-16-8l8 0l0 8l-8 0m8 8l8 0l0 28l-8 0"],ð:[32.1,"m20-40l\
4 0l0 4l-4 0m-12 0l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0l0-16l4 0l0-4l12 0l0-4l-4 0l0-4l-4 0m12 24l0-8l-12 0l0 8"],ñ:[32.1,"m16-40l-4 0l0-4l-4 0l0 4l-4 \
0l0-8l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0-4l4 0l0 8l-4 0l0 4l-4 0m-8 8l4 0l0-4l12 0l0 4l4 0l0 28l-8 0l0-24l-12 0l0 24l-8 0l0-32l8 0"],ò:[32.1,"m16-40l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4\
 0m4 20l-12 0l0 16l12 0m-20-20l4 0l0-4l20 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0"],ó:[32.1,"m8-40l4 0l0-4l4 0l0-4l4 0l0 8l-4 0l0 4l-8 0m12 12l-12 0l0 16l12 0m-20-20l4 0l0-4l20 0l0\
 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0"],ô:[32.1,"m4-40l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m-4 8l4 0l0-4l20 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0m20-20l-1\
2 0l0 16l12 0"],õ:[32.1,"m16-40l-4 0l0-4l-4 0l0 4l-4 0l0-8l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0-4l4 0l0 8l-4 0l0 4l-4 0m-16 8l4 0l0-4l20 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0m20-20l-12 \
0l0 16l12 0"],ö:[32.1,"m4-44l8 0l0 8l-8 0m12-8l8 0l0 8l-8 0m-16 8l4 0l0-4l20 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0m20-20l-12 0l0 16l12 0"],"÷":[28.1,"m8-36l8 0l0 8l-8 0m-8 4l24 \
0l0 8l-24 0m8 4l8 0l0 8l-8 0"],ø:[40.2,"m20-16l0 4l-8 0l0 4l12 0l0-8m-12 0l4 0l0-4l8 0l0-4l-12 0m-12 16l4 0l0-20l4 0l0-4l20 0l0 4l4 0l0-4l4 0l0 8l-4 0l0 20l-4 0l0 4l-20 0l0-4l-4 0\
l0 4l-4 0"],ù:[32.1,"m16-40l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4 0m0 44l-12 0l0-4l-4 0l0-28l8 0l0 24l12 0l0-24l8 0l0 32l-8 0l0-4l-4 0"],ú:[32.1,"m8-40l4 0l0-4l4 0l0-4l4 0l0 8l-4 0\
l0 4l-8 0m8 36l-12 0l0-4l-4 0l0-28l8 0l0 24l12 0l0-24l8 0l0 32l-8 0l0-4l-4 0"],û:[32.1,"m4-40l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m12 36l-12 0l0-4l-4 0l0\
-28l8 0l0 24l12 0l0-24l8 0l0 32l-8 0l0-4l-4 0"],ü:[32.1,"m4-44l8 0l0 8l-8 0m12-8l8 0l0 8l-8 0m0 36l-12 0l0-4l-4 0l0-28l8 0l0 24l12 0l0-24l8 0l0 32l-8 0l0-4l-4 0"],ý:[28.1,"m8-40l\
4 0l0-4l4 0l0-4l4 0l0 8l-4 0l0 4l-8 0m-8 36l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-20l8 0l0 16l4 0l0 4l4 0l0-20l8 0l0 24l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-8 0"],þ:[32.1,"m8-8l12 0l0-1\
6l-12 0m0-4l4 0l0-4l12 0l0 4l4 0l0 24l-4 0l0 4l-16 0l0 8l-8 0l0-48l8 0"],ÿ:[28.1,"m0-48l8 0l0 8l-8 0m16-8l8 0l0 8l-8 0m-16 40l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-20l8 0l0 16l4 0l0 4l4\
 0l0-20l8 0l0 24l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-8 0"],"–":[32.1,"m0-24l28 0l0 8l-28 0"],"—":[44.2,"m0-24l40 0l0 8l-40 0"],"‘":[12.1,"m4-40l4 0l0 4l-4 0m-4 0l4 0l0 4l4 0\
l0 8l-8 0"],"’":[12.1,"m4-32l-4 0l0-8l8 0l0 12l-4 0m-4 0l4 0l0 4l-4 0"],"“":[24.1,"m4-40l4 0l0 4l-4 0m12-4l4 0l0 4l-4 0m-16 0l4 0l0 4l4 0l0 8l-8 0m12-12l4 0l0 4l4 0l0 8l-8 0"],
"”":[24.1,"m4-32l-4 0l0-8l8 0l0 12l-4 0m12-4l-4 0l0-8l8 0l0 12l-4 0m-16 0l4 0l0 4l-4 0m12-4l4 0l0 4l-4 0"],"•":[16.1,"m0-28l12 0l0 12l-12 0"],"…":[36.2,"m12-8l8 0l0 8l-8 0m12\
-8l8 0l0 8l-8 0m-24-8l8 0l0 8l-8 0"],"€":[36.2,"m0-16l4 0l0-4l-4 0l0-4l4 0l0-8l4 0l0-4l20 0l0 4l4 0l0 8l-8 0l0-4l-12 0l0 4l8 0l0 4l-8 0l0 4l8 0l0 4l-8 0l0 4l12 0l0-4l8 0l0 8l-4 0\
l0 4l-20 0l0-4l-4 0l0-8l-4 0"]}},Ti={em:250,letters:{" ":[67.8,""],"!":[62,"m31-51q-5 0-2-3q-3-3 0-5l-8-96q-1-9 5-6q5-5 9 0q9 0 5 5q5 6-1 9l-8 96q0 5-3 3q-2 3-5 0m0 52q-8 0-5-5q-6-\
5 0-9q0-8 6-5q5-5 8 0q9 0 5 5q5 5 0 8q0 9-5 5q-5 5-9 0"],'"':[112,"m30-102q-4 0-3-3q-4-3 0-6l-5-46q-1-8 5-5q5-5 7 0q6 0 3 2q4 2 2 5q2 4 0 5l-5 46q0 6-4 3q-3 3-5 0m52 0q-5 0-3-3q-4-\
3 0-6l-5-46q-1-8 5-5q5-5 8 0q5 0 4 2q3 2 2 5q2 4 0 5l-5 46q0 6-3 3q-4 3-4 0"],"#":[150,"m32 2q-6 0-2-4q-2-3 0-6l7-34l11 2l-18 0q-4 0-3-1q-3-1-1-3q-1-2 0-3q0-5 3-2q3-3 6 0l21 0l-11 \
2l11-57l8 3l-24 0q-4 0-3-1q-2-2-2-2q-1-2 0-4q0-4 3-3q3-2 6 0l28 0l-9 2l7-35q1-5 3-3q3-2 5 0q5 0 3 3q2 3-1 6l-6 31l32 0l6-33q1-5 3-3q4-2 4 0q6 0 2 3q2 3-1 6l-6 33l-8-2l15 0q4 0 3 1q\
3 1 1 2q1 2 0 3q0 5-3 3q-3 3-6 0l-19 0l9-3l-11 57l-8-2l24 0q4 0 3 1q2 1 2 3q1 2 0 3q0 5-3 2q-3 3-6 0l-28 0l9-2l-7 37q-1 5-3 3q-3 2-6 0q-5 0-2-3q-3-4 2-6l6-32l-32 0l-6 35q-1 5-3 3q-\
4 2-4 0m22-65l32 0l10-52l-32 0"],$:[150,"m78 31q-6 0-4-4q-3-3 0-6l0-22l6 6q-17-1-14-4q-13-4-9-5q-5-3-2-4q-1-4 0-5q0-4 3-3q3-3 4-1q4-1 5 3q7 4 11 4q12 3 16 0q12 0 8-2q8-4 3-5q4-5 0-\
7q0-5-2-4q-3-4-6-4q-5-3-10-2l-27-5q-23-6-11-11q-11-12 0-19q0-15 7-11q7-12 14-7q12-7 18-1l-5 3l0-20q0-6 3-3q4-4 6 0q5 0 3 4q4 3 0 6l0 20l-5-4q11 1 12 4q13 4 9 7q4 3 2 4q1 4-1 3q-1 4\
-3 2q-3 3-4 0q-4 1-5-3q-8-5-8-2q-10-3-12 0q-16 0-9 7q-9 8 0 11q0 9 5 5q6 5 13 3l27 6q24 5 11 11q12 12 0 18q0 15-8 11q-7 11-12 7q-13 6-17 2l5-5l0 22q0 6-4 3q-3 4-5 0"],"%":[236.2,"m\
82-2q-2 4-4 2q-4 1-3-1q-4 0-2-3q-3-3 0-4q-1-4 3-4l92-160q2-4 4-2q4-2 3 1q4 1 2 3q3 3 0 4q1 4-3 4m-118 91q-22 0-11-15q-12-14 0-25q0-17 5-12q6-12 10-6q10-7 14 0q20 0 12 15q12 14 0 25\
q0 17-5 12q-5 12-10 6q-10 7-14 0m0-21q6 0 4-4q4-3 2-7q2-8 0-11q0-17-4-8q-6-8-8 0q-6 0-5 4q-4 3-2 7q-3 8 0 11q0 17 6 8q4 8 10 0m125 94q-21 0-12-14q-12-14 0-26q0-16 6-12q5-12 10-7q10\
-6 14 0q21 0 12 14q12 15 0 24q0 17-6 12q-5 13-10 6q-10 6-14 0m0-20q6 0 4-4q5-4 2-7q2-7 0-12q0-16-5-8q-5-8-9 0q-6 0-4 3q-5 4-2 7q-2 7 0 11q0 18 5 8q5 8 9 0"],"&":[181.5,"m75 2q-19 0\
-13-6q-14-6-7-10q-8-11 0-14q0-9 3-7q2-7 5-7q4-6 7-6q7-5 8-5l8-5l-4 6q-11-10-5-10q-5-10 0-11q0-12 6-10q6-9 11-6q11-5 15 0q20 0 12 11q12 10 0 18q0 9-3 9q-4 8-8 8q-9 8-13 7l0-7l43 45l\
-7 0q3-5 2-7q3-7 2-7q2-8 1-8q1-7 3-3q3-3 6 0q7 0 3 4q3 4 0 6q-2 12-3 11q-3 10-4 9q-4 10-5 7l-1-7l24 24q5 4 0 5q0 5-4 3q-3 3-6 0q-6 0-4-2q-3-2-4-4l-16-17l7 0q-10 12-15 7q-15 6-17 0m\
2-24q12 0 9-5q10-5 8-9l-1 8l-52-53l13 1l-7 5q-9 4-5 5q-5 5-2 6q-3 6 0 6q0 12 9 7q8 7 15 0m5-134q-9 0-5 5q-6 5 0 8q0 5 2 4q1 5 4 4q3 5 7 7l-7 0q10-6 7-5q6-5 3-4q2-5 0-6q0-9-5-4q-5-4\
-8 0"],"'":[60.8,"m30-102q-4 0-3-3q-4-3 0-6l-5-46q-1-8 5-5q5-5 7 0q6 0 3 2q4 2 2 5q2 4 0 5l-5 46q0 6-4 3q-3 3-5 0"],"(":[89.5,"m54 41q-15-25-7-27q-7-27 0-28q0-18 3-18q3-19 7-17q6-1\
8 10-16q3-5 5-1q4-1 4 2q4 1 2 5q2 5-2 7q-6 16-4 15q-4 16-2 15q-2 15 0 16q0 16 2 16q2 15 4 15q4 16 6 16q2 7-2 4q-2 5-4 2q-4 2-4-2q-5-1-3-4"],")":[89.5,"m35 41q-3 4-4 1q-5 2-4-2q-4-2\
-2-5q-2-4 3-7q6-16 4-16q3-15 2-15q2-16 0-16q0-16-2-15q-2-15-4-16q-4-15-5-16q-3-7 2-5q2-5 4-1q5-2 4 1q4 1 3 5q15 24 8 27q6 27 0 28q0 19-3 18q-3 18-6 18q-6 17-11 17"],"*":[113.2,"m32\
-90q-5-2-1-4q0-5 3-5l16-24l4 6l-29 2q-6 0-3-2q-4-3 0-5q0-5 4-3q3-3 6 1l29 2l-4 6l-16-25q-3-5 0-4q1-4 5-3q4-3 4 2q4 2 3 6l11 24l-3 0l11-24q3-6 4-2q4-2 5 3q4 3 1 4q1 4-4 6l-16 24l-4-\
6l29-2q6-1 3 3q4 3 0 5q0 5-4 3q-3 2-6 0l-29-2l4-6l16 24q4 5-1 4q-1 5-4 2q-5 3-4-2q-4-2-3-5l-11-24l3 0l-11 24q-3 5-4 2q-4 2-4-3"],"+":[150,"m75-8q-5 0-4-3q-2-3 0-6l0-41l-41 0q-5 0-3\
-3q-3-2 0-6q0-5 3-3q3-3 5 0l41 0l0-39q0-6 2-3q4-3 5 0q6 0 3 3q2 3 0 6l0 39l41 0q5 0 3 3q3 3 0 5q0 6-3 2q-3 3-5 0l-41 0l0 41q0 6-2 3q-3 3-6 0"],",":[62,"m35 27q-3 4-4 0q-3 1-3-2q-3-\
2 0-4q0-3 3-5q5-6 2-6q2-6 0-5l1 8q-9 0-5-5q-6-5 0-9q0-8 6-5q4-5 9 0q9 0 5 6q5 6 0 11q0 6-1 6q-1 7-4 7q-3 7-6 7"],"-":[108.5,"m28-54q-6 0-3-4q-4-4 0-5q0-5 4-4q3-4 6 0l53 0q5 0 4 4q4\
 4 0 5q0 5-4 4q-4 4-5 0"],".":[62,"m31 1q-8 0-5-5q-6-5 0-9q0-8 6-5q5-5 8 0q9 0 5 5q5 5 0 8q0 9-5 5q-5 5-9 0"],"/":[78.2,"m22 7q-2 5-3 2q-3 2-4 0q-4 0-3-2q-3-2-2-3q-1-4 1-5l58-179q2\
-5 3-2q3-2 4 0q4 0 3 2q3 2 2 3q1 4-1 5"],0:[150,"m75 2q-31 0-17-23q-16-24 0-43q0-30 7-20q8-20 14-10q14-11 21 0q31 0 17 23q16 23 0 44q0 29-7 21q-8 20-14 11q-14 10-21 0m0-26q17 0 8-1\
6q8-15 0-34q0-33-8-15q-8-15-17 0q-17 0-8 15q-8 15 0 33q0 34 8 15q8 16 17 0"],1:[150,"m39 0q-7 0-3-4q-4-3 0-7q0-6 4-3q3-3 7 0l28 0l0-123l15 0l-36 22q-5 3-4-1q-4-1-3-2q-3-3-1-4q-1-4 \
2-4q1-5 5-2l35-21q4-3 6-2q4-2 5 0q5 0 4 3q3 3 0 6l0 140l25 0q7 0 4 3q3 3 0 6q0 7-3 3q-4 4-7 0"],2:[150,"m33 0q-8 0-3-4q-4-3 0-7q0-4 2-4q2-4 5-5l50-53q11-12 6-10q4-10 0-10q0-13-7-6q\
-8-7-15 0q-9 0-8 3q-9 2-8 6q-5 3-4-1q-4 0-3-3q-2-3-2-4q0-4 1-4q1-4 5-3q11-7 13-4q13-4 14 0q19 0 13 6q13 6 7 11q6 11 0 15q0 11-3 10q-3 10-7 10q-7 11-11 11l-47 49l0-8l73 0q7 0 4 3q3 \
3 0 6q0 7-3 3q-4 4-7 0"],3:[150,"m72 2q-14 0-14-3q-15-3-11-8q-5-3-1-4q-2-4 1-4q1-4 2-3q3-2 5-1q4-1 5 3q11 6 9 2q9 3 10 0q12 0 7-4q7-2 4-6q4-6 0-9q0-13-8-6q-8-6-16 0l-16 0q-8 0-3-3q\
-4-4 0-6q0-6 4-4q3-3 8 0l12 0q10 0 7-3q7-3 3-6q4-6 0-8q0-12-8-6q-7-6-15 0q-9 0-8 2q-8 2-10 6q-4 3-5-1q-4 0-3-3q-2-3-1-3q-1-4 1-4q2-5 5-2q10-8 13-3q13-4 14 0q18 0 13 6q13 5 7 11q7 1\
0 0 15q0 10-4 9q-4 9-7 6q-7 6-11 2l0-3q18 3 10 12q10 12 0 18q0 15-7 12q-8 11-14 6q-15 6-19 0"],4:[150,"m103 2q-7 0-4-4q-5-4 0-8l0-20l-61 0q-8 0-5-3q-5-3 0-7q0-4 3-5q2-4 5-8l69-100q\
3-5 4-3q5-2 5 0q7 0 4 4q4 4 0 8l0 102l13 0q7 0 3 3q4 4 0 6q0 7-4 3q-3 3-7 0l-13 0l0 20q0 8-4 4q-4 4-8 0m-16-62l0-78l7 0l-58 86l0-8"],5:[150,"m76 2q-13 0-13-3q-14-3-12-8q-4-3-2-4q-2\
-4 1-4q1-4 3-3q3-3 4-1q4 0 5 3q9 5 10 3q9 3 11 0q10 0 8-4q8-4 4-7q4-7 0-8q0-14-9-9q-9-9-14 0q-8 0-8 3q-7 3-7 6q-3 2-3 2q-4 2-4 0q-6 0-3-4q-3-3 0-5l0-82q0-7 3-4q4-3 7 0l82 0q6 0 4 3\
q4 3 0 7q0 6-4 4q-4 3-6 0l-65 0l0 56l-9 0q7-8 11-5q10-5 13 0q17 0 12 7q13 7 7 13q6 13 0 16q0 18-7 13q-8 13-14 7q-15 7-20 0"],6:[150,"m82 2q-22 0-16-10q-15-10-8-20q-8-19 0-28q0-23 5\
-17q5-17 10-12q10-12 14-6q14-7 18 0q11 0 11 4q11 3 10 7q4 2 2 4q1 4-1 4q-1 4-2 3q-3 3-4 0q-4 1-5-3q-8-5-8-2q-7-2-8 0q-14 0-10 7q-10 7-5 13q-5 14 0 20l0 19l-4 0q2-13 7-9q6-9 10-5q10\
-5 13 0q15 0 11 7q12 8 7 12q7 13 0 17q0 16-8 14q-7 13-13 8q-13 7-17 0m-2-25q9 0 7-4q6-4 4-7q4-8 0-9q0-10-4-7q-4-8-6-4q-7-4-9 0q-9 0-7 4q-7 4-4 8q-3 7 0 10q0 9 3 8q4 7 7 4q7 4 9 0"],
7:[150,"m43 2q-6 0-3-3q-4-3-1-4q-1-5 3-5l76-142l0 10l-81 0q-7 0-4-3q-3-3 0-7q0-6 3-4q4-3 7 0l96 0q7 0 5 3q4 4 0 6q0 6-2 4q-1 4-3 5l-71 136q-3 5-4 3q-4 2-7 0"],8:[150,"m75 2q-21 0-1\
4-5q-15-6-8-11q-7-12 0-16q0-12 5-10q5-9 9-6q9-6 11-2l0 5q-16-3-9-12q-10-12 0-16q0-15 8-11q7-11 14-5q13-6 19 0q19 0 14 6q13 5 8 11q7 11 0 15q0 11-4 9q-4 9-8 6q-8 6-11 2l0-5q18 3 11 \
12q10 12 0 18q0 16-7 12q-8 11-15 6q-14 5-21 0m0-24q18 0 9-7q9-7 0-14q0-13-9-7q-9-7-18 0q-17 0-10 7q-9 7 0 13q0 14 9 7q10 7 17 0m0-80q10 0 7-3q7-3 4-6q3-6 0-8q0-12-8-7q-8-7-15 0q-15\
 0-8 7q-8 7 0 12q0 12 8 7q8 7 15 0"],9:[150,"m61 2q-11 0-11-3q-11-3-10-7q-4-3-2-4q-1-4 1-3q1-4 2-3q3-3 4-1q4 0 5 2q8 6 8 2q7 2 8 0q14 0 10-7q10-7 5-14q5-13 0-20l0-19l4 0q-2 12-7 10\
q-6 9-10 5q-10 5-13 0q-14 0-12-7q-12-8-7-13q-7-13 0-16q0-17 8-13q7-14 13-7q14-8 16 0q22 0 16 11q15 10 8 19q8 20 0 28q0 22-5 18q-5 17-10 12q-10 12-14 6q-14 6-18 0m9-91q10 0 6-4q7-4 \
4-7q4-8 0-9q0-10-4-7q-4-8-7-4q-6-4-10 0q-8 0-7 4q-7 4-4 8q-4 7 0 10q0 9 4 8q4 7 7 4q7 4 8 0"],":":[62,"m31 1q-8 0-5-5q-6-5 0-9q0-8 6-5q5-5 8 0q9 0 5 5q5 5 0 8q0 9-5 5q-5 5-9 0m0-87\
q-8 0-5-6q-6-5 0-8q0-8 6-5q5-6 8 0q9 0 5 6q5 5 0 8q0 8-5 5q-5 6-9 0"],";":[62,"m35 27q-3 4-4 0q-3 1-3-2q-3-2 0-4q0-3 3-5q5-6 2-6q2-6 0-5l1 8q-9 0-5-5q-6-5 0-9q0-8 6-5q4-5 9 0q9 0 5\
 6q5 6 0 11q0 6-1 6q-1 7-4 7q-3 7-6 7m-4-113q-8 0-5-6q-6-5 0-8q0-8 6-5q5-6 8 0q9 0 5 6q5 5 0 8q0 8-5 5q-5 6-9 0"],"<":[150,"m124-13l-100-43q-11-4 0-12q0-6 3-4q3-4 5-2l100-42q5-2 3 \
1q4 1 2 2q2 3 0 4q0 3-2 3q-1 3-5 2l-108 46l0-16l108 46q5 2 1 3q2 3 0 4q0 3-2 3q-2 2-4 2q-3 0-5-1"],"=":[150,"m23-86q-5 0-3-3q-3-3 0-5q0-5 3-3q3-3 5 0l104 0q5 0 3 3q3 3 0 5q0 5-3 3q\
-3 3-5 0m-104 50q-5 0-3-3q-3-3 0-5q0-5 3-3q3-3 5 0l104 0q5 0 3 3q3 3 0 5q0 5-3 3q-3 3-5 0"],">":[150,"m26-13q-4 1-4 0q-3-2-2-2q-2-3-1-3q0-4 2-3q2-3 4-2l109-46l0 16l-109-46q-4-2-2-3\
q-2-3 0-3q1-4 2-3q2-2 3-1q4-1 4 2l100 42q11 5 0 11q0 6-3 4q-2 4-6 2"],"?":[114.8,"m56-51q-5 0-3-3q-2-3 0-5q0-8 2-7q2-7 4-7q4-7 7-8q5-6 3-4q3-5 2-4q1-5 0-4q0-8-6-5q-6-5-11 0q-10 0-8\
 3q-8 3-8 4q-6 4-4-1q-4 0-3-3q-3-3-1-4q-1-4 2-4q2-4 6-4q10-7 13-3q13-4 12 0q16 0 12 5q12 6 6 9q7 9 0 13q0 7-2 7q-3 7-4 7q-6 7-8 8q-8 7-5 6q-4 5-2 6q-3 5 0 6q0 3-3 3q-3 2-4 0m-1 52q\
-8 0-5-5q-6-5 0-9q0-8 6-5q5-5 8 0q9 0 5 5q5 5 0 8q0 9-5 5q-5 5-9 0"],"@":[237.5,"m122 41q-24 0-20-7q-20-8-15-14q-14-15-8-20q-7-19 0-25q0-25 8-21q8-20 14-15q16-15 20-8q21-8 25 0q29 \
0 22 12q23 11 12 21q12 21 0 28q0 22-6 16q-6 16-11 9q-11 8-14 0q-16 0-8-8q-8-9-1-14l8-3q-7 17-11 9q-11 8-14 0q-20 0-11-12q-11-13 0-22q0-18 7-14q7-14 12-8q12-9 16 0q13 0 8 7q9 6 3 13\
l-5 0l3-13q1-11 12 0q6 0 2 3q3 4-1 6l-8 48q-1 4-1 3q0 4 0 3q0 7 3 4q3 4 7 0q8 0 6-7q7-6 3-12q3-12 0-16q0-23-9-16q-10-17-17-9q-18-9-24 0q-28 0-20 12q-20 11-12 21q-11 21 0 28q0 28 11\
 20q10 20 20 10q19 11 27 0q16 0 13-4q14-4 11-7q4-3 4 0q4 1 2 3q2 4-1 4q-1 4-4 3q-12 8-16 5q-16 5-20 0m-10-75q10 0 7-6q8-6 4-11q4-10 0-13q0-12-5-7q-6-6-10 0q-10 0-8 6q-7 5-4 10q-5 1\
0 0 12q0 14 6 6q6 8 10 0"],A:[186,"m21 2q-6 0-4-3q-3-3-1-4q-1-5 3-5l66-147q3-7 5-3q4-3 6 0q6 0 5 3q4 3 4 7l66 147q2 5 0 5q-1 5-3 2q-4 3-6 0q-7 0-4-3q-3-4-4-7l-16-38l14 9l-106 0l14-\
9l-16 38q-4 8-3 3q-3 3-7 0m72-144l-35 84l-7-8l84 0l-7 8l-35-84"],B:[172,"m36 0q-8 0-4-4q-5-5 0-8l0-142q0-9 5-4q4-4 8 0l60 0q19 0 13 5q13 6 7 10q6 10 0 15q0 16-9 10q-9 12-16 3l0-3q1\
8 2 11 12q10 11 0 18q0 23-16 13q-16 13-28 0m-49-24l45 0q17 0 8-7q8-7 0-13q0-13-8-7q-8-6-17 0l-45 0m0-25l41 0q16 0 8-6q9-6 0-13q0-12-9-7q-8-6-16 0l-41 0"],C:[170,"m101 2q-27 0-20-11\
q-20-11-10-20q-10-20 0-28q0-21 6-17q6-16 11-12q11-12 16-6q17-7 20 0q14 0 13 4q14 3 10 7q5 3 1 5q2 4-1 5q-1 4-3 3q-3 3-5 0q-4 1-6-4q-7-5-10-2q-8-2-10 0q-18 0-12 7q-12 7-6 14q-6 14 0\
 20q0 20 6 14q6 14 12 7q12 7 18 0q10 0 9-2q9-3 8-5q6-3 4 0q5 1 3 2q3 3 1 4q1 5-2 4q-1 4-5 4q-10 7-14 4q-13 3-15 0"],D:[190.5,"m36 0q-8 0-4-4q-5-5 0-8l0-142q0-9 5-4q4-4 8 0l49 0q44 \
0 24 22q24 23 0 43q0 21-6 16q-6 17-12 11q-12 11-17 6q-17 6-22 0m-34-26l32 0q15 0 12-4q11-4 8-8q7-8 4-11q4-12 0-15q0-31-16-15q-15-16-30 0l-32 0"],E:[149.2,"m36 0q-8 0-4-4q-5-5 0-8l0\
-142q0-9 5-4q4-4 8 0l90 0q6 0 3 3q3 3 0 6q0 6-3 4q-3 3-6 0l-76 0l0 49l70 0q6 0 4 3q3 3 0 6q0 7-3 3q-4 3-6 0l-70 0l0 51l76 0q6 0 3 4q3 3 0 6q0 7-3 3q-3 3-6 0"],F:[140.5,"m36 2q-8 0-\
4-4q-5-5 0-8l0-144q0-9 5-4q4-4 8 0l88 0q6 0 3 3q3 3 0 6q0 6-3 4q-3 3-6 0l-73 0l0 50l67 0q6 0 4 3q3 4 0 6q0 6-3 3q-4 3-6 0l-67 0l0 61q0 17-15 0"],G:[184,"m104 2q-29 0-20-10q-21-12-1\
0-20q-10-20 0-28q0-21 6-17q6-16 11-12q12-12 17-6q16-7 22 0q14 0 14 4q14 3 12 8q5 3 1 4q2 4-2 4q0 4-3 3q-3 3-4 1q-4 0-5-2q-10-6-9-2q-10-3-12 0q-19 0-13 8q-12 7-7 14q-6 14 0 20q0 31 \
15 16q14 16 30 0q10 0 10-2q10-2 10-3l-6 14l0-54l-28 0q-6 0-4-3q-3-3 0-6q0-5 3-3q4-3 6 0l41 0q7 0 3 3q3 4 0 6l0 60q0 6-2 4q-2 4-5 1q-11 4-14 3q-14 2-14 0"],H:[193.2,"m35 2q-7 0-5-4q\
-4-5 0-7l0-148q0-8 4-4q5-4 7 0q8 0 4 4q4 4 0 8l0 59l91 0l0-59q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 148q0 7-4 5q-4 4-8 0q-8 0-4-4q-4-5 0-7l0-62l-91 0l0 62q0 7-4 5q-4 4-8 0"],I:[70.5,"m\
35 2q-7 0-5-4q-4-5 0-7l0-148q0-8 4-4q5-4 7 0q8 0 4 4q4 4 0 8l0 148q0 7-4 5q-4 4-8 0"],J:[88.5,"m12 2q-8 0-4-4q-4-4 0-6q0-5 3-4q3-3 6 0l7-1q11-1 6-6q6-6 0-12l0-112q0-8 4-4q4-4 8 0q7\
 0 4 4q5 4 0 8l0 112q0 16-6 11q-6 11-11 6q-11 6-16 1"],K:[166.2,"m35 2q-7 0-5-4q-4-5 0-7l0-148q0-8 4-4q5-4 7 0q8 0 4 4q4 4 0 8l0 64l1 0l72-72q4-4 4-2q4-2 4 0q8 0 3 4q3 3-1 5q0 5-5 \
5l-72 72l0-15l76 78q5 5 1 5q0 6-4 3q-4 4-6 0q-6 0-4-2q-4-3-4-5l-74-74l-1 0l0 68q0 7-4 5q-4 4-8 0"],L:[140.5,"m36 0q-8 0-4-4q-5-5 0-7l0-145q0-8 4-4q5-4 7 0q8 0 4 4q4 4 0 8l0 134l73 \
0q6 0 4 3q4 4 0 6q0 7-4 3q-4 4-6 0"],M:[217,"m34 2q-7 0-3-4q-4-4 0-7l0-150q0-7 4-4q4-4 7 0q6 0 4 2q3 2 3 6l62 114l-8 0l62-114q3-6 3-2q4-2 6 0q7 0 4 4q4 4 0 7l0 150q0 7-4 4q-4 4-7 0\
q-7 0-4-4q-4-4 0-7l0-116l6 0l-52 96q-3 4-3 2q-2 2-5 0q-5 0-3-2q-3-2-2-4l-53-96l6 0l0 116q0 7-4 4q-3 4-8 0"],N:[187,"m34 2q-7 0-4-4q-4-4 0-8l0-148q0-8 4-4q4-4 6 0q6 0 3 2q3 2 4 5l95\
 124l-6 0l0-118q0-7 4-4q4-4 7 0q7 0 4 4q4 4 0 7l0 150q0 7-4 4q-3 4-6 0q-6 0-3-2q-4-2-4-6l-95-124l6 0l0 118q0 8-4 4q-3 4-8 0"],O:[196.2,"m98 2q-25 0-19-11q-20-11-10-20q-10-21 0-27q0\
-21 6-17q6-16 11-12q11-12 15-6q16-7 19 0q26 0 19 11q19 12 10 20q11 20 0 28q0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14q7-14 0-20q0-30-14-17q-13-16-25 0q-1\
6 0-11 7q-12 8-6 14q-6 14 0 20q0 30 13 16q14 17 24 0"],P:[163,"m35 2q-7 0-5-4q-4-5 0-7l0-146q0-8 5-4q4-4 8 0l60 0q29 0 15 14q16 15 0 26q0 26-16 14q-15 15-29 0l-45 0l0 52q0 7-4 5q-4\
 4-8 0m16-93l40 0q17 0 8-8q9-7 0-15q0-15-9-8q-8-7-17 0l-40 0"],Q:[196.2,"m166 28q3 6-1 4q0 5-4 3q-3 3-5 1q-4 1-5-2q-5-2-3-5l-17-28q-4-6-6-3q-6-3-8 0l25-9q11 0 8 4q6 4 7 10m-57-9q-2\
5 0-19-11q-20-11-10-20q-10-21 0-27q0-21 6-17q6-16 11-12q11-12 15-6q16-7 19 0q26 0 19 11q19 12 10 20q11 20 0 28q0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14\
q7-14 0-20q0-30-14-17q-13-16-25 0q-16 0-11 7q-12 8-6 14q-6 14 0 20q0 30 13 16q14 17 24 0"],R:[171.5,"m35 2q-7 0-5-4q-4-5 0-7l0-146q0-8 5-4q4-4 8 0l60 0q29 0 15 14q16 14 0 24q0 17-7\
 11q-7 12-14 6q-13 7-19 0l2-4l8 0q10 0 8 5q8 5 6 11l18 34q3 6 0 5q0 5-4 3q-3 3-7 0q-7 0-4-3q-4-3-4-6l-25-46q-4-9-6-3q-7-2-9 0l-24 0l0 56q0 7-4 5q-4 4-8 0m16-96l39 0q18 0 8-7q9-7 0-\
15q0-14-9-7q-8-7-18 0l-39 0"],S:[157.8,"m80 2q-11 0-11-1q-11-2-10-3q-9-4-8-4q-5-4-1-4q-2-4 0-4q1-4 3-3q2-3 4-1q4-1 5 3q11 7 12 2q12 4 14 0q20 0 9-7q9-7 0-10q0-9-7-5q-6-5-15-3l-28-6\
q-24-5-11-12q-12-12 0-19q0-12 5-10q5-10 9-8q9-7 13-4q12-4 16 0q15 0 13 4q14 4 10 7q4 3 2 4q1 4-1 4q0 3-3 3q-3 3-4 0q-4 1-5-3q-9-5-10-3q-10-2-10 0q-12 0-8 4q-8 3-5 6q-4 5 0 8q0 10 6\
 5q6 5 14 3l27 6q25 5 12 12q13 11 0 19q0 12-5 9q-5 10-9 7q-9 7-13 4q-13 3-16 0"],T:[155.2,"m78 2q-8 0-4-4q-4-5 0-7l0-136l-49 0q-7 0-3-3q-4-4 0-6q0-7 4-3q3-3 7 0l129 0q7 0 4 3q3 3 0\
 7q0 6-3 4q-4 3-7 0l-48 0l0 136q0 7-4 5q-4 4-8 0"],U:[184.5,"m92 2q-18 0-14-4q-14-5-9-9q-9-10-5-14q-5-14 0-18l0-90q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 90q0 23 11 12q11 12 20 0q21 0 1\
1-12q11-12 0-23l0-90q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 90q0 24-8 17q-8 17-17 8q-16 8-25 0"],V:[178.2,"m89 2q-7 0-4-3q-4-3-3-6l-65-147q-3-6 1-5q2-5 4-3q4-2 5 0q7 0 4 3q4 3 2 6l59 13\
8l-11 0l60-138q2-6 4-3q4-3 6 0q6 0 4 2q3 3 1 5q1 5-3 6l-65 147q-3 6-4 3q-4 3-7 0"],W:[278.2,"m81 2q-7 0-4-3q-4-3-2-8l-52-147q-3-8 4-6q3-5 10 0q6 0 4 3q4 3 2 7l45 133l-10 0l47-133q3\
-7 3-3q4-3 6 0q6 0 4 3q3 3 3 7l45 133l-9 0l46-133q2-7 4-3q4-3 6 0q8 0 4 5q4 6-3 8l-53 148q-2 7-4 3q-4 3-7 0q-7 0-4-3q-4-3-2-8l-44-124l6 0l-44 125q-2 7-4 3q-4 3-7 0"],X:[168,"m25 2q\
-6 0-4-3q-4-4-1-5q0-5 4-5l57-76l0 13l-55-73q-4-5 1-5q1-6 4-3q4-3 6 0q4 0 4 2q4 2 4 6l45 62l-10 0l45-62q4-6 4-2q4-2 5 0q6 0 4 3q4 3 1 5q0 5-4 6l-55 73l0-13l57 76q4 5 0 5q-1 5-4 4q-4\
 3-6 0q-5 0-4-2q-4-3-4-5l-48-66l12 0l-48 66q-4 5-4 3q-4 2-5 0"],Y:[154.5,"m77 2q-7 0-5-4q-4-5 0-8l0-76l7 19l-60-84q-4-5 1-5q0-5 4-4q4-3 7 0q4 0 5 2q4 3 3 5l45 64l-7 0l45-64q4-6 4-2\
q4-2 5 0q7 0 3 3q4 3 0 6q0 4-4 6l-59 84l6-19l0 76q0 17-16 0"],Z:[151.2,"m26 0q-6 0-4-2q-4-3-1-4q-1-5 1-5q1-5 5-6l95-130l0 10l-88 0q-7 0-4-3q-3-3 0-7q0-7 3-3q4-3 7 0l104 0q6 0 4 2q4\
 3 1 4q1 4-1 6q-1 5-5 6l-95 129l0-10l92 0q7 0 3 4q4 3 0 6q0 7-4 3q-3 4-7 0"],"[":[88.5,"m40 45q-6 0-4-4q-4-3 0-6l0-195q0-6 4-4q4-3 6 0l36 0q5 0 3 3q4 3 0 6q0 4-4 4q-3 3-5 0l-18 0l0\
 175l18 0q5 0 3 3q4 3 0 5q0 5-4 4q-3 3-5 0"],"\\":[78.2,"m56 7l-58-179q-1-5 1-4q2-3 3-2q3-2 4 0q4 0 3 2q3 2 2 5l58 179q1 5-1 4q-2 3-3 2q-3 2-4 0q-4 0-3-2q-3-2-2-5"],"]":[88.5,"m13 \
45q-5 0-4-3q-3-4 0-5q0-5 3-3q4-3 5 0l18 0l0-175l-18 0q-5 0-4-3q-3-4 0-4q0-6 3-3q4-3 5 0l36 0q5 0 4 3q4 4 0 6l0 195q0 6-4 3q-4 4-5 0"],"^":[150,"m27-33q-8 0-2-5q-3-4 3-6l43-101q2-5 \
4-3q4-2 5 0q11 0 4 10l43 101q3 6-3 4q-2 5-8 0q-4 0-3-2q-2-2-2-5l-44-106l15 0l-45 106q-2 5-2 2q-3 2-4 0"],_:[125,"m13 19q-4 0-3-3q-3-2 0-4q0-4 3-3q3-3 4 0l99 0q4 0 3 3q3 3 0 4q0 4-3\
 2q-3 3-4 0"],"`":[94.2,"m52-140l-25-35q-3-4 1-4q1-4 3-3q3-2 3-1q4-1 4 1q4 1 2 5l19 37q2 4-1 4q-1 3-4 2q-3 1-3 0q-4 0-2-4"],a:[136.8,"m56 2q-13 0-10-5q-11-5-5-8q-6-9 0-11q0-14 7-8q\
7-8 15-3q16-3 27 0l12 0l0 18l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 6q0 8 6 6q6 5 10 0q8 0 7-4q6-4 4-7q4-6 0-9l0-29q0-12-6-6q-6-5-12 0q-8 0-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4 0-3q0-4 2\
-4q2-3 5-2q11-5 11-2q11-2 8 0q18 0 12 6q12 5 6 11q5 11 0 18l0 60q0 8-3 4q-4 4-7 0q-7 0-4-4q-4-4 0-8l0-12l2 0q-2 9-5 6q-5 7-8 3q-8 3-10 0"],b:[150,"m87 2q-16 0-11-7q-12-8-4-13l3-6l0\
 18q0 8-4 4q-4 4-7 0q-8 0-4-4q-4-4 0-8l0-148q0-8 4-4q4-4 8 0q7 0 4 4q5 4 0 8l0 64l-4 0q4-12 12-7q12-8 15 0q16 0 12 8q12 8 7 14q6 14 0 20q0 19-6 15q-7 14-12 8q-12 7-16 0m-9-23q9 0 7\
-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0"],c:[118,"m73 2q-19 0-15-7q-14-8-8-15q-7-14 0-20q0-14 4-12q4-12 8-8q9-8 11-4q12-5 15 0q8 0 \
10 3q9 2 9 5q4 3 1 3q1 3-1 4q0 4-3 2q-2 3-3 1q-4 0-4-2q-6-3-6-2q-5-1-5 0q-9 0-6 2q-6 3-5 5q-4 4-2 8q-2 7 0 9q0 19 8 11q9 10 17 0q5 0 5-1q6-2 6-3q4-2 3 0q4 1 2 3q2 2 1 4q0 4-1 3q-1 \
4-4 2q-8 5-10 2q-9 2-8 0"],d:[150,"m63 2q-16 0-12-7q-12-8-7-14q-6-15 0-19q0-20 6-14q7-14 12-8q12-8 16 0q15 0 12 8q11 7 4 12l-3 0l0-64q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 148q0 8-4 4q\
-4 4-8 0q-7 0-4-4q-4-4 0-8l0-20l3 8q-4 13-12 8q-11 7-16 0m9-23q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0"],e:[135.5,"m76 2q-20 0\
-15-7q-15-8-8-14q-8-15 0-19q0-19 7-14q8-14 14-9q14-8 18 0q13 0 10 5q10 4 8 8q7 8 4 11q4 11 0 15q0 4-3 3q-3 2-6 0l-80 0l0-18l70 0l-4 4q0-12-3-8q-4-7-6-4q-6-5-10 0q-10 0-8 5q-7 5-4 9\
q-4 9 0 12l0 2q0 20 10 11q9 10 19 0q7 0 8-2q8-1 7-4q5-4 4 1q4 0 3 3q2 2 1 4q0 4-2 3q-2 4-4 3q-9 5-11 3q-12 2-10 0"],f:[91,"m40 2q-7 0-4-4q-5-4 0-8l0-85l-11 0q-6 0-3-3q-4-3 0-5q0-6 \
4-3q3-3 6 0l21 0l-10 8l0-8q0-26 14-13q12-13 25-2l9-1q4-1 4 3q2 2 2 3q0 4 0 3q-1 3-2 3q-3 3-4 0l-3 0q-14 1-7 7q-6 6 0 12l0 10l-4-4l25 0q6 0 3 3q4 3 0 6q0 5-4 3q-3 3-6 0l-21 0l0 85q0\
 16-16 0"],g:[151,"m73 48q-13 0-13-3q-13-3-10-5q-4-2-2-4q-2-3 1-4q1-4 2-2q2-3 4-1q3-1 4 2q11 5 10 2q10 2 7 0q17 0 8-8q8-8 0-16l0-23l2 0q-3 13-12 7q-12 8-15 0q-16 0-13-8q-12-7-7-14q\
-6-14 0-18q0-14 3-11q4-11 7-8q8-8 10-4q10-5 12 0q16 0 11 8q12 7 3 13l-2 6l0-17q0-8 4-4q4-4 7 0q8 0 4 4q4 4 0 8l0 96q0 30-16 14q-16 16-30 0m-1-75q10 0 7-4q7-5 4-8q4-8 0-12q0-17-8-10\
q-9-10-15 0q-9 0-7 5q-7 4-4 8q-4 8 0 12q0 17 9 10q8 10 14 0"],h:[146.2,"m32 2q-8 0-4-4q-4-4 0-8l0-148q0-8 4-4q4-4 8 0q7 0 4 4q5 4 0 8l0 64l-4 0q6-13 11-7q12-7 15 0q14 0 10 6q9 5 5 \
11q5 11 0 18l0 60q0 8-4 4q-4 4-8 0q-7 0-4-4q-4-4 0-8l0-59q0-14-6-7q-5-6-11 0q-14 0-8 8q-8 9 0 14l0 55q0 16-16 0"],i:[63.8,"m32 2q-8 0-4-5q-4-4 0-8l0-92q0-8 4-5q4-4 8 0q7 0 4 4q5 5 \
0 8l0 92q0 8-4 4q-4 5-8 0m0-149q-9 0-5-5q-5-4 0-8q0-8 5-4q5-4 9 0q9 0 5 4q4 4 0 8q0 8-4 4q-5 5-9 0"],j:[64.8,"m1 47q-5 1-4-2q-3-2-2-4q-1-3 0-3q1-4 2-3q3-2 4-1q11 0 5-6q5-5 0-11l0-1\
10q0-8 4-4q5-4 7 0q7 0 4 4q4 4 0 8l0 107q0 16-5 10q-5 11-10 5q-10 5-17 1m32-194q-9 0-5-5q-5-4 0-8q0-8 5-4q5-4 9 0q9 0 4 4q5 4 0 8q0 8-5 4q-4 5-9 0"],k:[134,"m32 2q-8 0-4-4q-4-4 0-8\
l0-148q0-8 4-4q4-4 8 0q7 0 4 4q5 4 0 8l0 92l0 0l41-44q5-5 4-3q4-2 6 0q7 0 3 3q4 3 0 5q0 5-5 5l-43 46l0-13l47 51q5 5-1 5q0 5-4 3q-3 3-6 0q-7 0-4-3q-5-3-4-5l-44-45l0 0l0 40q0 16-16 0"],
l:[79.8,"m58 2q-21 0-10-11q-11-12 0-23l0-118q0-8 4-4q4-4 8 0q7 0 4 4q5 4 0 8l0 116q0 12 4 5q5 6 9 0q2 0 2 0q2-1 2 0q3 0 1 2q2 2 0 8q0 6-3 4q-3 3-5 1q-3 0-2 0q-3 0-3 0"],m:[219.2,"m\
32 2q-7 0-4-4q-4-4 0-8l0-94q0-8 4-4q4-4 7 0q7 0 4 4q4 4 0 8l0 18l-3-8q6-12 10-8q10-7 15 0q15 0 9 7q10 7 3 15l-3 0q5-14 12-7q11-8 15 0q14 0 9 6q9 5 5 11q4 11 0 18l0 60q0 8-4 4q-4 4-\
7 0q-8 0-4-4q-4-4 0-8l0-59q0-14-5-7q-4-6-11 0q-12 0-8 8q-6 9 0 15l0 54q0 8-4 4q-4 4-8 0q-8 0-4-4q-4-4 0-8l0-59q0-14-4-7q-5-6-11 0q-12 0-7 8q-7 9 0 15l0 54q0 16-16 0"],n:[146.2,"m32\
 2q-8 0-4-4q-4-4 0-8l0-94q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 16l-3-6q6-13 11-7q12-7 15 0q14 0 10 6q9 5 5 11q5 11 0 18l0 60q0 8-4 4q-4 4-8 0q-7 0-4-4q-4-4 0-8l0-59q0-14-6-7q-5-6-11 0\
q-14 0-8 8q-8 9 0 14l0 55q0 16-16 0"],o:[144,"m72 2q-19 0-14-7q-14-8-8-14q-7-15 0-19q0-15 4-12q4-11 8-9q9-8 11-4q12-5 14 0q19 0 14 8q14 8 8 14q7 14 0 20q0 15-4 11q-4 12-8 8q-9 9-11\
 4q-12 4-14 0m0-23q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0"],p:[150,"m32 47q-8 0-4-4q-4-4 0-8l0-139q0-8 4-4q4-4 8 0q7 0 4 4q4 \
4 0 8l0 19l-3-7q4-13 12-8q11-8 16 0q16 0 12 8q12 8 7 14q6 14 0 20q0 19-6 15q-7 14-12 8q-12 7-16 0q-15 0-12-7q-12-8-4-12l4 0l0 56q0 8-5 4q-4 4-7 0m46-68q9 0 7-5q7-4 4-9q4-9 0-13q0-2\
0-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0"],q:[150,"m118 47q-8 0-4-4q-4-4 0-8l0-56l3 0q-4 12-11 8q-12 7-15 0q-16 0-12-7q-12-8-7-14q-6-15 0-19q0-20 6-14q7-14\
 12-8q12-8 16 0q16 0 11 8q12 8 4 13l-3 7l0-19q0-8 4-4q4-4 7 0q8 0 4 4q4 4 0 8l0 139q0 8-4 4q-4 4-8 0m-46-68q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 1\
3q0 19 9 11q8 10 14 0"],r:[98,"m32 2q-8 0-4-4q-4-4 0-8l0-94q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 15l-3 0q4-15 10-8q10-7 17-2q5 0 4 3q3 3 0 7q1 6-4 4q-3 4-7 0l-5 1q-15 1-8 8q-8 8 0 14l\
0 52q0 8-4 4q-4 4-8 0"],s:[122,"m61 2q-11 0-12-2q-12-2-9-6q-4-2-2-3q-1-4 0-3q0-4 2-2q2-2 4-1q3-1 4 2q10 5 9 2q9 1 8 0q12 0 6-4q6-4 0-6q0-6-4-3q-4-3-7-2l-26-5q-15-3-8-8q-8-8 0-14q0-\
12 6-8q7-9 12-5q12-5 15 0q11 0 9 3q10 2 9 5q4 2 1 3q1 4 0 3q-1 3-2 3q-3 3-3 0q-3 1-4-2q-8-4-7-2q-7-2-7 0q-12 0-6 5q-6 4 0 7q0 5 3 4q4 3 7 1l25 5q16 3 9 8q8 8 0 14q0 18-14 10q-14 10\
-24 0"],t:[96,"m72 2q-16 0-11-5q-11-5-5-11q-5-11 0-16l0-53l-13 0q-6 0-3-3q-4-3 0-5q0-6 4-3q3-3 6 0l13 0l0-23q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 23l27 0q6 0 3 3q3 3 0 6q0 5-3 3q-3 3-\
6 0l-27 0l0 52q0 12 5 6q6 6 11 0q5 0 3-1q3-1 2 0q4 0 2 2q2 2 0 7q0 4-2 4q-2 4-4 2q-3 1-5 1q-6 0-4 0"],u:[144.8,"m60 2q-15 0-10-5q-10-6-5-11q-4-11 0-17l0-60q0-8 4-4q4-4 7 0q7 0 5 4q\
4 4 0 8l0 60q0 14 5 6q5 6 12 0q12 0 8-9q8-8 0-15l0-54q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 94q0 16-15 0q-7 0-4-4q-4-4 0-8l0-19l4 7q-6 14-10 7q-11 7-15 0"],v:[131.8,"m66 2q-6 0-5-3q-5-\
3-3-7l-39-93q-3-5 1-5q0-4 4-3q4-3 7 0q6 0 3 2q4 3 2 7l34 84l-7 0l35-84q2-7 4-3q4-2 6 0q5 0 3 3q4 3 0 4q1 5-2 5l-41 93q-2 7-5 3q-5 3-6 0"],w:[213.2,"m64 2q-7 0-4-3q-5-3-2-7l-37-93q-\
2-6 1-4q1-5 3-3q4-2 6 0q6 0 4 2q3 3 3 7l30 84l-6 0l31-86q2-5 4-3q3-2 6 0q5 0 3 2q4 3 2 5l30 86l-5 0l31-84q2-7 4-3q4-2 5 0q6 0 3 3q3 3 1 4q0 5-2 5l-36 93q-2 7-5 3q-5 3-6 0q-6 0-5-3q\
-5-3-2-7l-33-87l15 0l-32 87q-3 7-5 3q-4 3-6 0"],x:[136.5,"m25 1q-6 0-3-3q-4-3 0-5q0-5 4-5l40-50l0 14l-38-46q-4-6 0-5q0-5 4-3q4-3 5 0q6 0 4 2q4 2 3 4l30 38l-11 0l30-38q4-4 3-2q4-2 6\
 0q6 0 3 3q3 3 1 5q0 5-5 6l-38 46l0-14l41 50q5 5-1 5q0 5-4 3q-3 3-6 0q-6 0-3-2q-4-2-3-4l-33-41l11 0l-33 41q-3 4-4 2q-4 2-5 0"],y:[131.5,"m47 47q-5 0-4-3q-3-3-1-5q0-4 2-6l17-37l0 13\
l-46-106q-2-5 1-5q0-4 4-3q4-3 7 0q6 0 3 2q4 3 2 7l34 84l-7 0l34-84q3-7 4-3q4-2 6 0q5 0 3 3q4 3 0 4q1 5-2 5l-61 139q-3 7-4 2q-4 3-6 0"],z:[118.5,"m24 0q-5 0-3-2q-3-3-1-3q-1-4 1-5q1-\
4 3-4l65-81l0 7l-59 0q-6 0-3-3q-3-3 0-5q0-6 3-3q3-3 6 0l74 0q6 0 3 2q4 2 1 4q1 4-1 4q-1 4-3 4l-66 83l0-9l62 0q12 0 0 12q0 6-3 3q-3 3-6 0"],"{":[97.8,"m66 45q-10 0-6-3q-7-4-4-7q-3-7\
 0-9l0-49q0-10-4-5q-4-4-9-1q-5 0-2-3q-3-4 0-5q0-5 3-3q2-4 5 0q9 0 4-5q4-5 0-10l0-48q0-14 8-8q8-8 14 0l18 0q6 0 3 3q4 3 0 6q0 4-3 4q-3 3-5 0l-9 0q-5 0-2 3q-3 3 0 5l0 48q0 8-3 6q-4 7\
-5 4q-5 4-7 0l0-1q7 0 5 4q5 4 4 6q3 7 0 7l0 48q0 6 3 3q2 3 5 0l9 0q5 0 3 3q3 3 0 5q0 5-4 4q-3 3-6 0"],"|":[72,"m36 47q-8 0-4-4q-4-4 0-7l0-194q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 194q\
0 15-16 0"],"}":[97.8,"m14 45q-6 0-3-3q-4-4 0-5q0-5 3-3q3-3 5 0l9 0q5 0 2-3q3-3 0-6l0-48q0-7 3-7q3-6 6-4q5-4 7 0l0 1q-7 0-5-4q-6-4-3-7q-3-6 0-8l0-48q0-5-3-3q-2-3-5 0l-9 0q-5 0-3-3q\
-3-4 0-4q0-6 4-3q3-3 6 0l18 0q10 0 6 3q7 4 3 7q4 6 0 10l0 48q0 10 4 5q4 5 9 0q5 0 2 4q3 4 0 4q0 5-3 4q-2 3-5 0q-9 1-4 4q-4 5 0 10l0 49q0 14-8 8q-8 8-14 0"],"~":[150,"m102-52q-6 0-7\
-2q-7-3-9-5q-9-5-6-2q-5-1-3 0q-5 0-4 1q-4 1-3 6q-3 4-4 1q-4 0-3-2q-3-2-1-4q-1-4 3-4q5-9 8-5q8-5 9 0q6 0 7 3q7 2 9 5q8 4 6 2q5 3 4 0q5 0 4-2q4-1 4-6q3-4 3-1q4 0 3 2q3 3 1 3q1 4-3 5q\
-5 8-8 5q-8 5-9 0"],"¡":[62,"m31 47q-9 0-5-6q-5-5 1-10l8-86q0-6 3-3q2-3 5 0q5 0 2 3q3 3 1 6l6 86q1 10-4 5q-5 6-9 0m0-133q-8 0-5-6q-6-5 0-8q0-8 6-5q5-6 8 0q9 0 5 6q5 5 0 8q0 8-5 5q\
-5 6-9 0"],"¢":[150,"m80 31q-5 0-4-4q-3-3 0-6l0-24l4 7q-15-2-12-9q-12-8-6-13q-7-13 0-17q0-12 4-11q4-10 7-8q7-8 9-6q10-5 11-2l-4 8l0-27q0-5 3-4q4-3 5 0q6 0 3 3q4 4 0 5l0 26l-8-8q10\
 0 10 3q10 2 8 5q3 3 2 3q1 4-1 3q0 4-3 3q-2 2-3 1q-4 1-4-3q-6-3-6-2q-6-2-7 0q-8 0-6 3q-7 3-4 5q-5 5-2 7q-3 7 0 8q0 17 10 11q9 11 16 0q6 0 6-2q7-1 6-4q4-2 4 0q4 1 2 3q2 2 0 4q1 4-2 \
4q-1 3-4 3q-8 4-10 3q-10 3-10 0l9-7l0 23q0 6-4 3q-3 4-6 0"],"£":[150,"m22 0q-5 0-4-4q-4-4 0-5q0-6 4-4q4-3 5 0l16 0l-6 5l0-63l6 6l-18 0q-4 0-4-3q-3-3 0-4q0-6 3-2q4-4 4 0l18 0l-6 7l\
0-31q0-17 6-12q7-12 13-7q13-7 20 0q13 0 13 4q13 4 8 6q4 3 2 4q1 4-1 4q-2 4-2 2q-3 2-4 1q-5 0-4-3q-8-5-8-2q-8-2-8 0q-14 0-7 7q-7 7 0 13l0 32l-3-6l35 0q5 0 3 4q4 2 0 6q0 4-4 3q-3 3-5\
 0l-32 0l0 52l65 0q6 0 3 3q4 4 0 6q0 5-4 4q-3 4-6 0"],"¤":[150,"m12 3q-2-3 0-4q0-3 2-3l14-14q-6-8-3-10q-3-9 0-10q0-11 3-9q3-10 6-7l-14-15q-2-3 0-3q0-3 2-4q3-2 4 0q3 0 3 3l14 14q7-\
6 10-3q9-3 10 0q10 0 9 3q9 3 7 5l14-13q2-3 4 0q4 0 3 2q3 3 0 4q0 4-3 3l-13 14q5 8 3 9q3 9 0 11q0 10-3 9q-3 10-6 8l14 14q3 3 0 3q0 4-3 3q-2 3-4 0q-4 0-3-4l-13-14q-8 6-9 4q-9 3-10 0q\
-10 0-9-3q-10-4-7-5l-14 14q-3 3-3 0q-4 0-3-3m63-27q9 0 8-6q8-4 5-9q4-8 0-10q0-11-4-8q-5-8-8-5q-8-5-9 0q-10 0-8 5q-8 5-4 8q-5 8 0 11q0 10 5 8q4 9 8 4q8 6 10 0"],"¥":[150,"m75 2q-8 \
0-4-4q-4-5 0-8l0-25l-32 0q-6 0-3-3q-3-3 0-5q0-5 3-3q3-3 6 0l32 0l0-17l-32 0q-6 0-3-3q-3-2 0-6q0-5 3-3q3-3 6 0l25 0l0 6l-43-63q-3-4 1-5q0-5 4-3q3-3 7 0q5 0 3 2q4 2 3 6l42 63l-6 0l42\
-63q4-6 3-2q4-2 5 0q6 0 4 3q4 3 0 5q0 5-3 5l-43 62l0-6l25 0q6 0 3 3q3 3 0 5q0 6-3 2q-3 3-6 0l-32 0l0 17l32 0q6 0 3 3q3 3 0 5q0 5-3 3q-3 3-6 0l-32 0l0 25q0 17-16 0"],"¦":[72,"m36-9\
1q-8 0-4-4q-4-4 0-8l0-55q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 55q0 16-16 0m0 138q-8 0-4-4q-4-4 0-8l0-55q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 55q0 16-16 0"],"§":[142.5,"m66 48q-13 0-12-3\
q-12-3-9-4q-4-3-1-3q-1-4 0-3q1-3 2-3q3-3 3 0q3-1 4 2q8 4 10 2q9 2 9 0q8 0 6-2q6-3 4-5q4-5 0-6q0-8-4-5q-4-6-11-5l-32-14q-12-6-8-6q-7-6-4-8q-3-8 0-9q0-12 6-10q5-10 11-7l-2 9q-5-5-2-6\
q-3-6 0-8q0-15 7-10q8-11 12-5q13-6 17 0q13 0 11 3q12 2 9 6q3 2 2 3q1 3 0 4q-1 4-2 2q-2 3-4 1q-3 0-5-2q-7-4-9-2q-9-2-9 0q-8 0-6 2q-6 2-4 5q-3 5 0 7q0 7 4 6q4 5 11 5l31 14q13 6 8 7q7\
 6 3 8q4 7 0 10q0 12-6 10q-6 10-11 6l3-8q4 4 3 7q3 6 0 8q0 15-8 10q-7 10-13 6q-13 6-17 0m-30-130q0 7 6 7q5 6 12 6l27 12q7 3 5 4q4 3 4 4l-8 0q4-4 2-5q2-5 0-5q0-8-5-6q-5-7-12-5l-28-1\
3q-6-2-5-4q-5-4-3-3l8-1q-4 4-2 5q-3 5 0 6"],"¨":[128,"m88-148q-8 0-4-4q-4-4 0-8q0-7 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-48 0q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q4 \
4 0 7q0 8-4 4q-4 4-8 0"],"©":[203.8,"m102 2q-19 0-17-6q-16-7-13-13q-12-12-7-16q-7-17 0-19q0-20 7-16q7-16 12-13q13-12 16-7q17-7 19 0q19 0 17 7q16 7 12 12q13 13 7 16q6 16 0 20q0 19-\
6 17q-7 16-13 12q-12 13-16 7q-17 6-19 0m0-13q16 0 14-6q14-5 11-11q10-11 6-14q5-14 0-16q0-17-5-14q-6-14-10-10q-11-11-14-6q-14-6-16 0q-16 0-14 6q-14 6-11 11q-10 10-6 14q-6 14 0 17q0 \
16 6 14q6 14 10 11q11 11 14 5q14 6 16 0m4-23q-24 0-15-15q-15-15 0-25q0-25 15-14q15-14 24 0q8 0 8 2q8 2 7 4q3 2 2 3q1 3-1 3q0 3-2 3q-2 2-3 1q-3 0-4-2q-4-2-6-2q-4-1-5 0q-14 0-8 9q-8 \
8 0 16q0 15 8 9q8 9 14 0q5 0 4-1q5-2 6-2q4-3 4 2q3 1 2 4q1 3-1 4q-1 4-4 3q-7 4-8 2q-8 2-8 0"],ª:[84.8,"m34-102q-13 0-8-7q-7-7 0-10q0-11 10-5q10-5 20 0l13 0l0 11l-12 0q-11 0-5 2q-5\
 3 0 5q0 4 3 3q3 3 7 0q5 0 4-2q4-2 3-5q2-5 0-6l0-14q0-7-4-3q-4-4-9 0q-4 0-4 1q-5 1-6 2q-4 2-3-2q-2-2-1-2q-1-3 1-3q2-3 4-1q6-3 7-1q6-1 6 0q12 0 8 4q7 3 4 6q4 7 0 10l0 37q0 10-9 0q-5\
 0-3-3q-2-3 0-4l0-5l-1 0q-4 7-5 4q-6 4-8 0"],"«":[123.5,"m52-21q-5 2-4-1q-4-1-3-4l-19-31q-3-5 0-5q0-6 3-5l19-31q3-4 4-1q4-1 4 2q5 2 2 5q1 5-3 5l-13 29l13 28q3 6-1 4q-2 5-4 2m51 0q\
-4 2-4-1q-4-1-3-4l-19-31q-3-5 0-5q0-6 3-5l19-31q2-4 5-1q4-1 4 2q5 2 1 5q2 5-3 5l-13 29l13 28q3 6-1 4q-2 5-5 2"],"¬":[150,"m124-33q-5 0-3-3q-3-3 0-6l0-41l-90 0q-5 0-3-3q-3-3 0-5q0-\
5 3-3q3-3 5 0l101 0q6 0 3 3q3 3 0 6l0 51q0 12-12 0"],"®":[203.8,"m102 2q-19 0-17-6q-16-7-13-13q-12-12-7-16q-7-17 0-19q0-20 7-16q7-16 12-13q13-12 16-7q17-7 19 0q19 0 17 7q16 7 12 1\
2q13 13 7 16q6 16 0 20q0 19-6 17q-7 16-13 12q-12 13-16 7q-17 6-19 0m0-13q16 0 14-6q14-5 11-11q10-11 6-14q5-14 0-16q0-17-5-14q-6-14-10-10q-11-11-14-6q-14-6-16 0q-16 0-14 6q-14 6-11 \
11q-10 10-6 14q-6 14 0 17q0 16 6 14q6 14 10 11q11 11 14 5q14 6 16 0m-27-23q-12 0 0-12l0-81q0-7 4-4q3-3 8 0l31 0q18 0 9 8q10 9 0 14q0 14-10 8q-9 8-17 0l6-3q8 0 4 3q5 4 4 10l5 17q3 7\
-4 4q-4 4-6 0q-5 0-2-3q-3-2-1-5l-8-23q-1-5-4-2q-4-2-5 0l-15 0l4-3l0 33q0 12-12 0m12-60l19 0q8 0 4-4q5-3 0-8q0-7-5-4q-4-3-8 0l-19 0"],"¯":[131.2,"m35-154q-10 0 0-9q0-5 3-2q2-2 5 0l\
61 0q10 0 0 9q0 4-2 3q-3 2-5 0"],"°":[94.8,"m48-102q-12 0-9-5q-9-5-5-8q-5-9 0-11q0-11 5-9q5-8 9-6q9-5 12 0q11 0 9 5q8 5 5 9q5 9 0 11q0 11-5 9q-5 8-8 6q-9 4-11 0m0-17q8 0 6-6q5-6 0\
-9q0-9-5-6q-6-6-8 0q-9 0-6 6q-5 6 0 9q0 9 5 6q6 6 9 0"],"±":[150,"m75-33q-5 0-4-3q-2-3 0-5l0-29l-40 0q-6 0-3-3q-3-2 0-6q0-5 3-3q3-3 6 0l40 0l0-28q0-6 2-3q4-3 5 0q6 0 3 3q2 3 0 6l0\
 28l41 0q5 0 3 3q3 3 0 5q0 6-3 2q-3 3-5 0l-41 0l0 29q0 5-2 3q-3 3-6 0m-52 33q-5 0-3-3q-3-3 0-5q0-5 3-3q3-3 5 0l104 0q5 0 3 3q3 3 0 5q0 5-3 3q-3 3-5 0"],"²":[95,"m23-70q-5 0-3-4q-4\
-3 0-5q0-4 2-3q2-3 3-3l25-26q6-7 3-5q2-5 0-6q0-6-3-3q-4-3-7 0q-4 0-5 1q-4 1-4 2q-5 3-3-1q-4-2-2-3q-1-3 0-4q2-4 4-3q6-4 9-2q9-2 8 0q11 0 8 3q8 4 4 7q5 7 0 9q0 8-4 8q-4 8-9 9l-24 25l\
0-3l36 0q11 0 0 11q0 5-3 3q-3 3-5 0"],"³":[95,"m46-69q-10 0-8-2q-8-3-7-4q-5-2-1-4q-1-4 2-4q2-3 4-1q3-2 5 3q6 3 5 1q5 1 5 0q9 0 4-3q5-3 0-7q0-6-4-2q-5-2-7 0l-11 0q-6 0-3-3q-3-3 0-5\
q0-5 3-3q3-2 6 0l8 0q8 0 4-3q4-3 0-5q0-5-4-3q-4-3-8 0q-4 0-5 1q-5 1-4 2q-5 2-4-1q-4-1-2-3q-1-3 0-4q2-4 4-3q7-4 8-2q9-2 8 0q17 0 10 7q9 8 0 12q0 11-6 7q-7 7-9 2l0-3q12 1 6 7q8 6 0 1\
2q0 10-6 7q-5 7-9 3q-8 4-12 0"],"´":[94.2,"m43-140q-3 4-3 0q-4 0-3-1q-3-2-2-3q-1-4 2-4l19-37q2-5 4-1q4-1 4 1q4 1 3 2q2 3 1 4q1 4-3 4"],µ:[150,"m34 47q-7 0-4-4q-4-4 0-8l0-139q0-8 \
4-4q4-4 7 0q8 0 4 4q4 4 0 8l0 60q0 13 5 6q5 7 12 0q12 0 8-9q8-9 0-14l0-54q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 94q0 16-16 0q-7 0-4-4q-4-4 0-6l0-14l1 0q-3 14-8 7q-9 7-11 0q-9 0-6-3q-6-\
3-4-9l2 0l1 44q1 7-4 5q-4 4-8 0"],"¶":[156,"m74 47q-6 0-3-3q-3-3 0-5l0-106q-16 0-12-7q-12-7-6-12q-7-12 0-16q0-15 7-12q6-12 12-7q12-6 17 0l59 0q7 0 4 4q4 4 0 7l0 197q0 11-11 0q-6 0\
-3-3q-3-3 0-5l0-190l-29 0l0 190q0 11-11 0"],"·":[62,"m31-48q-8 0-5-6q-6-5 0-8q0-8 6-5q5-5 8 0q9 0 5 5q5 5 0 8q0 8-5 5q-5 6-9 0"],"¸":[105.2,"m50 49q-4 0-6-1q-5 0-4-2q-4-1-1-3q-2-\
3 1-3q1-3 3-1q3-2 3 2q3 1 4 0q2 1 4 0q6 0 4-2q4-2 0-4q0-2-3-2q-2-2-5 0q-2 0-1 1q-2 0-2 0q-2 1-1 0q-2 0-1-2q-1 0 0-2q0-2 0-2l2-19l17 0l-3 19l-8-3q3-1 3 0q3-1 3 0q10 0 6 5q6 5 0 8q0 \
10-8 6q-8 6-14 0"],"¹":[95,"m26-70q-11 0 0-11q0-5 3-3q3-3 5 0l16 0l0-62l10 0l-20 12q-6 2-4-1q-4-1-2-4q-2-4 1-4q1-4 5-3l21-12q4-2 3-1q3-1 4 0q3 0 3 1q2 2 1 2q1 2 0 4l0 74l10 0q12 0\
 0 11q0 5-3 3q-3 3-6 0"],º:[88.2,"m44-102q-11 0-9-5q-9-5-5-8q-5-9 0-12q0-11 5-9q5-9 9-4q9-5 11 0q12 0 8 5q9 4 5 9q6 9 0 11q0 12-6 9q-5 8-9 5q-8 5-12 0m0-16q9 0 5-6q5-6 0-11q0-11-5\
-6q-5-5-9 0q-8 0-5 5q-5 6 0 11q0 11 5 6q5 6 8 0"],"»":[123.5,"m20-21q-4-2-2-5q-1-4 2-6l14-28l-14-29q-2-5 1-5q2-5 5-2q4-2 4 1q5 1 2 4l19 31q3 5 0 6q0 4-3 6l-19 31q-3 4-4 1q-5 1-4-2\
m52 0q-5-2-1-5q-2-4 3-6l14-28l-14-29q-3-5 2-5q2-5 4-2q5-2 4 1q4 1 3 4l18 31q4 5 0 6q0 4-4 6l-19 31q-2 4-5 1q-4 1-4-2"],"¼":[228,"m26-70q-11 0 0-11q0-5 3-3q3-3 5 0l16 0l0-62l10 0l-\
20 12q-6 2-4-1q-4-1-2-4q-2-4 1-4q1-4 5-3l21-12q4-2 3-1q3-1 4 0q3 0 3 1q2 2 1 2q1 2 0 4l0 74l10 0q12 0 0 11q0 5-3 3q-3 3-6 0m9 68q-3 4-3 2q-3 1-4-1q-4-1-2-3q-2-2-1-4q-1-4 3-4l93-160\
q2-4 4-2q3-1 3 1q4 1 2 2q3 3 1 4q0 4-2 4m20 163q-6 0-3-3q-3-3 0-6l0-7l-35 0q-6 0-3-3q-4-3 0-5q0-3 2-4q2-3 2-4l38-55q2-2 3-4q4-3 7 0q6 0 4 3q3 4 0 6l0 55l5 0q4 0 3 3q3 2 0 6q0 6-3 2\
q-3 2-4 0l-5 0l0 7q0 6-3 3q-4 3-6 0m-12-40l0-41l6 0l-32 46l0-5"],"½":[240,"m26-70q-11 0 0-11q0-5 3-3q3-3 5 0l16 0l0-62l10 0l-20 12q-6 2-4-1q-4-1-2-4q-2-4 1-4q1-4 5-3l21-12q4-2 3-1\
q3-1 4 0q3 0 3 1q2 2 1 2q1 2 0 4l0 74l10 0q12 0 0 11q0 5-3 3q-3 3-6 0m9 68q-3 4-3 2q-3 1-4-1q-4-1-2-3q-2-2-1-4q-1-4 3-4l93-160q2-4 4-2q3-1 3 1q4 1 2 2q3 3 1 4q0 4-2 4m-10 162q-5 0-\
3-3q-4-3 0-5q0-4 2-3q2-3 3-3l25-27q6-6 3-5q3-6 0-5q0-6-4-4q-4-3-7 0q-4 0-5 1q-4 2-4 2q-5 3-3-2q-4-1-2-3q-2-4 2-4q0-4 5-2q7-4 8-3q8-2 9 0q11 0 8 4q8 4 4 7q4 6 0 10q0 8-3 8q-4 7-9 9l\
-24 25l0-2l36 0q11 0 0 11q0 4-3 3q-2 3-6 0"],"¾":[228,"m46-69q-10 0-8-2q-8-3-7-4q-5-2-1-4q-1-4 2-4q2-3 4-1q3-2 5 3q6 3 5 1q5 1 5 0q9 0 4-3q5-3 0-7q0-6-4-2q-5-2-7 0l-11 0q-6 0-3-3q\
-3-3 0-5q0-5 3-3q3-2 6 0l8 0q8 0 4-3q4-3 0-5q0-5-4-3q-4-3-8 0q-4 0-5 1q-5 1-4 2q-5 2-4-1q-4-1-2-3q-1-3 0-4q2-4 4-3q7-4 8-2q9-2 8 0q17 0 10 7q9 8 0 12q0 11-6 7q-7 7-9 2l0-3q12 1 6 7\
q8 6 0 12q0 10-6 7q-5 7-9 3q-8 4-12 0m39 67q-3 4-3 2q-3 1-4-1q-4-1-2-3q-2-2-1-4q-1-4 3-4l93-160q2-4 4-2q3-1 3 1q4 1 2 2q3 3 1 4q0 4-2 4m20 163q-6 0-3-3q-3-3 0-6l0-7l-35 0q-6 0-3-3q\
-4-3 0-5q0-3 2-4q2-3 2-4l38-55q2-2 3-4q4-3 7 0q6 0 4 3q3 4 0 6l0 55l5 0q4 0 3 3q3 2 0 6q0 6-3 2q-3 2-4 0l-5 0l0 7q0 6-3 3q-4 3-6 0m-12-40l0-41l6 0l-32 46l0-5"],"¿":[114.8,"m56 48q\
-15 0-12-5q-12-5-6-9q-7-9 0-12q0-10 5-10q5-9 13-11q8-6 5-6q4-5 2-5q2-5 1-4q1-4 2-2q2-2 5 0q5 0 2 3q3 3 0 5q0 6-2 6q-1 6-5 7q-4 7-7 6q-8 8-3 6q-3 6 0 6q0 7 6 5q6 4 10 0q10 0 8-2q9-2\
 8-4q5-4 5 1q5 1 2 2q3 3 1 4q0 4-2 5q-2 4-5 3q-11 6-12 3q-12 4-14 0m4-134q-9 0-5-6q-5-5 0-8q0-8 5-5q5-6 9 0q8 0 5 6q5 5 0 8q0 8-5 5q-5 6-8 0"],À:[186,"m21 2q-6 0-4-3q-3-3-1-4q-1-5\
 3-5l66-147q3-7 5-3q4-3 6 0q6 0 5 3q4 3 4 7l66 147q2 5 0 5q-1 5-3 2q-4 3-6 0q-7 0-4-3q-3-4-4-7l-16-38l14 9l-106 0l14-9l-16 38q-4 8-3 3q-3 3-7 0m72-144l-35 84l-7-8l84 0l-7 8l-35-84m\
-12-51l-24-26q-3-3 0-4q0-4 2-3q3-3 3-1q4-1 4 1q4 1 3 4l19 28q2 4 0 3q-1 3-3 3q-3 2-4 0q-3-1-3-3"],Á:[186,"m21 2q-6 0-4-3q-3-3-1-4q-1-5 3-5l66-147q3-7 5-3q4-3 6 0q6 0 5 3q4 3 4 7l6\
6 147q2 5 0 5q-1 5-3 2q-4 3-6 0q-7 0-4-3q-3-4-4-7l-16-38l14 9l-106 0l14-9l-16 38q-4 8-3 3q-3 3-7 0m72-144l-35 84l-7-8l84 0l-7 8l-35-84m13-51q-3 3-4 1q-3 0-3-2q-3-3-1-3q-1-3 2-4l20-\
28q3-4 4-1q3-1 4 1q4 1 2 3q3 3 0 4q0 4-3 3"],Â:[186,"m21 2q-6 0-4-3q-3-3-1-4q-1-5 3-5l66-147q3-7 5-3q4-3 6 0q6 0 5 3q4 3 4 7l66 147q2 5 0 5q-1 5-3 2q-4 3-6 0q-7 0-4-3q-3-4-4-7l-16\
-38l14 9l-106 0l14-9l-16 38q-4 8-3 3q-3 3-7 0m72-144l-35 84l-7-8l84 0l-7 8l-35-84m-21-51q-3 3-3 1q-4 0-3-2q-3-2-1-3q-1-3 3-3l18-26q3-5 5-2q5-3 5 0q6 0 5 3q4 2 4 5l18 26q2 3 0 3q-1 \
3-3 2q-3 2-4 0q-3-1-4-3l-21-24"],Ã:[186,"m21 2q-6 0-4-3q-3-3-1-4q-1-5 3-5l66-147q3-7 5-3q4-3 6 0q6 0 5 3q4 3 4 7l66 147q2 5 0 5q-1 5-3 2q-4 3-6 0q-7 0-4-3q-3-4-4-7l-16-38l14 9l-10\
6 0l14-9l-16 38q-4 8-3 3q-3 3-7 0m72-144l-35 84l-7-8l84 0l-7 8l-35-84m-47-50q-4 0-2-3q-2-3 0-4q4-14 8-7q9-8 12 0q7 0 6 3q6 2 6 3q5 3 5 3q5 3 5 0q7 0 4-4q3-3 2-5q1-4 2-1q2-2 3 0q4 1\
 3 2q2 2-1 5q-3 14-8 7q-9 8-12 0q-7 0-6-2q-7-3-5-3q-5-4-6-2q-5-2-5 0q-6 0-4 3q-4 3-1 5q-1 3-2 2q-2 2-4 0"],Ä:[186,"m21 2q-6 0-4-3q-3-3-1-4q-1-5 3-5l66-147q3-7 5-3q4-3 6 0q6 0 5 3q\
4 3 4 7l66 147q2 5 0 5q-1 5-3 2q-4 3-6 0q-7 0-4-3q-3-4-4-7l-16-38l14 9l-106 0l14-9l-16 38q-4 8-3 3q-3 3-7 0m72-144l-35 84l-7-8l84 0l-7 8l-35-84m24-54q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 \
7 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-47 0q-8 0-4-4q-4-4 0-8q0-7 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0"],Å:[186,"m21 2q-6 0-4-3q-3-3-1-4q-1-5 3-5l66-147q3-7 5-3q4-3 6 0q6 0\
 5 3q4 3 4 7l66 147q2 5 0 5q-1 5-3 2q-4 3-6 0q-7 0-4-3q-3-4-4-7l-16-38l14 9l-106 0l14-9l-16 38q-4 8-3 3q-3 3-7 0m72-144l-35 84l-7-8l84 0l-7 8l-35-84m0-47q-9 0-7-4q-7-4-4-7q-4-7 0-9\
q0-8 4-7q4-7 7-4q7-4 9 0q9 0 7 4q7 4 5 7q4 7 0 8q0 9-4 7q-5 7-7 4q-7 4-9 0m0-14q7 0 5-5q5-4 0-8q0-6-5-5q-5-5-7 0q-7 0-4 5q-5 5 0 6q0 8 5 4q4 5 7 0"],Æ:[248.2,"m14 2q-8 0-3-3q-4-3 \
0-4q0-5 3-5l93-150q3-4 4-2q4-2 5 0l113 0q6 0 4 3q3 3 0 6q0 6-3 4q-4 3-6 0l-98 0l7-8l15 65l-11-8l82 0q6 0 4 3q3 3 0 6q0 7-3 3q-4 3-6 0l-77 0l7-9l15 70l-11-10l71 0q6 0 4 4q3 3 0 6q0 \
7-3 3q-4 3-6 0l-73 0q-12 0-3-12l-8-38l11 9l-97 0l12-8l-24 41q-3 5-4 2q-3 3-6 0m94-142l-48 82l-3-8l76 0l-6 8l-18-82"],Ç:[170,"m101 2q-27 0-20-11q-20-11-10-20q-10-20 0-28q0-21 6-17q\
6-16 11-12q11-12 16-6q17-7 20 0q14 0 13 4q14 3 10 7q5 3 1 5q2 4-1 5q-1 4-3 3q-3 3-5 0q-4 1-6-4q-7-5-10-2q-8-2-10 0q-18 0-12 7q-12 7-6 14q-6 14 0 20q0 20 6 14q6 14 12 7q12 7 18 0q10\
 0 9-2q9-3 8-5q6-3 4 0q5 1 3 2q3 3 1 4q1 5-2 4q-1 4-5 4q-10 7-14 4q-13 3-15 0m-3 47q-5 0-5-1q-5 0-5-2q-3-1-2-3q-1-3 1-3q1-3 2-1q3-2 4 2q3 1 3 0q3 1 4 0q6 0 4-2q3-2 0-4q0-2-2-2q-2-2\
-5 0q-2 0-2 1q-2 0-2 0q-2 1-1 0q-1 0-2-2q0 0-1-2q0-2 0-2l3-19l17 0l-3 19l-8-3q2-1 4 0q2-1 3 0q10 0 7 5q6 5 0 8q0 10-8 6q-9 6-13 0"],È:[149.2,"m36 0q-8 0-4-4q-5-5 0-8l0-142q0-9 5-4\
q4-4 8 0l90 0q6 0 3 3q3 3 0 6q0 6-3 4q-3 3-6 0l-76 0l0 49l70 0q6 0 4 3q3 3 0 6q0 7-3 3q-4 3-6 0l-70 0l0 51l76 0q6 0 3 4q3 3 0 6q0 7-3 3q-3 3-6 0m-56-193l-24-26q-4-3 0-4q1-4 2-3q3-3\
 3-1q4-1 4 1q4 1 3 4l19 28q2 4-1 3q0 3-3 3q-3 2-4 0q-4-1-2-3"],É:[149.2,"m36 0q-8 0-4-4q-5-5 0-8l0-142q0-9 5-4q4-4 8 0l90 0q6 0 3 3q3 3 0 6q0 6-3 4q-3 3-6 0l-76 0l0 49l70 0q6 0 4 \
3q3 3 0 6q0 7-3 3q-4 3-6 0l-70 0l0 51l76 0q6 0 3 4q3 3 0 6q0 7-3 3q-3 3-6 0m-31-193q-3 3-4 1q-4 0-2-2q-3-3-1-3q-1-3 2-4l20-28q3-4 3-1q4-1 4 1q4 1 2 3q3 3 0 4q0 4-3 3"],Ê:[149.2,"m\
36 0q-8 0-4-4q-5-5 0-8l0-142q0-9 5-4q4-4 8 0l90 0q6 0 3 3q3 3 0 6q0 6-3 4q-3 3-6 0l-76 0l0 49l70 0q6 0 4 3q3 3 0 6q0 7-3 3q-4 3-6 0l-70 0l0 51l76 0q6 0 3 4q3 3 0 6q0 7-3 3q-3 3-6 0\
m-65-193q-3 3-4 1q-4 0-2-2q-3-2-1-3q-1-3 3-3l18-26q3-5 5-2q4-3 6 0q6 0 4 3q5 2 3 5l18 26q3 3-1 3q0 3-3 2q-3 2-4 0q-4-1-3-3l-21-24"],Ë:[149.2,"m36 0q-8 0-4-4q-5-5 0-8l0-142q0-9 5-4\
q4-4 8 0l90 0q6 0 3 3q3 3 0 6q0 6-3 4q-3 3-6 0l-76 0l0 49l70 0q6 0 4 3q3 3 0 6q0 7-3 3q-4 3-6 0l-70 0l0 51l76 0q6 0 3 4q3 3 0 6q0 7-3 3q-3 3-6 0m-20-196q-8 0-4-4q-4-4 0-8q0-7 4-4q4\
-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-48 0q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q4 4 0 7q0 8-4 4q-4 4-8 0"],Ì:[70.5,"m35 2q-7 0-5-4q-4-5 0-7l0-148q0-8 4-4q5-4 7 0q8 0 4 4q4\
 4 0 8l0 148q0 7-4 5q-4 4-8 0m-12-195l-24-26q-3-3 0-4q0-4 2-3q3-3 3-1q4-1 4 1q4 1 3 4l19 28q2 4 0 3q-1 3-3 3q-3 2-4 0q-3-1-3-3"],Í:[70.5,"m35 2q-7 0-5-4q-4-5 0-7l0-148q0-8 4-4q5-4\
 7 0q8 0 4 4q4 4 0 8l0 148q0 7-4 5q-4 4-8 0m13-195q-3 3-4 1q-3 0-3-2q-3-3-1-3q-1-3 2-4l20-28q3-4 4-1q3-1 4 1q4 1 2 3q3 3 0 4q0 4-3 3"],Î:[70.5,"m35 2q-7 0-5-4q-4-5 0-7l0-148q0-8 4\
-4q5-4 7 0q8 0 4 4q4 4 0 8l0 148q0 7-4 5q-4 4-8 0m-21-195q-3 3-3 1q-4 0-3-2q-3-2-1-3q-1-3 3-3l18-26q3-5 5-2q5-3 5 0q6 0 5 3q4 2 4 5l18 26q2 3 0 3q-1 3-3 2q-3 2-4 0q-3-1-4-3l-21-24"],
Ï:[70.5,"m35 2q-7 0-5-4q-4-5 0-7l0-148q0-8 4-4q5-4 7 0q8 0 4 4q4 4 0 8l0 148q0 7-4 5q-4 4-8 0m24-198q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-47 0q-8 0-\
4-4q-4-4 0-8q0-7 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0"],Ð:[190.5,"m36 0q-8 0-4-4q-5-5 0-8l0-142q0-9 5-4q4-4 8 0l49 0q44 0 24 22q24 23 0 43q0 21-6 16q-6 17-12 11q-12 11-17 \
6q-17 6-22 0m-34-26l32 0q15 0 12-4q11-4 8-8q7-8 4-11q4-12 0-15q0-31-16-15q-15-16-30 0l-32 0m-43 72q-6 0-3-3q-3-3 0-5q0-6 3-3q3-3 6 0l81 0q5 0 4 3q3 3 0 6q0 5-3 3q-4 3-5 0"],Ñ:[187,
"m34 2q-7 0-4-4q-4-4 0-8l0-148q0-8 4-4q4-4 6 0q6 0 3 2q3 2 4 5l95 124l-6 0l0-118q0-7 4-4q4-4 7 0q7 0 4 4q4 4 0 7l0 150q0 7-4 4q-3 4-6 0q-6 0-3-2q-4-2-4-6l-95-124l6 0l0 118q0 8-4 4q\
-3 4-8 0m12-194q-4 0-2-3q-2-3 1-4q3-14 8-7q9-8 12 0q7 0 6 3q6 2 6 3q5 3 5 3q6 3 4 0q7 0 4-4q4-3 1-5q1-4 2-1q3-2 3 0q4 1 2 2q2 2-1 5q-3 14-8 7q-9 8-12 0q-7 0-6-2q-6-3-6-3q-5-4-5-2q-\
5-2-6 0q-6 0-4 3q-4 3-1 5q-1 3-2 2q-2 2-4 0"],Ò:[196.2,"m98 2q-25 0-19-11q-20-11-10-20q-10-21 0-27q0-21 6-17q6-16 11-12q11-12 15-6q16-7 19 0q26 0 19 11q19 12 10 20q11 20 0 28q0 20\
-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14q7-14 0-20q0-30-14-17q-13-16-25 0q-16 0-11 7q-12 8-6 14q-6 14 0 20q0 30 13 16q14 17 24 0m-12-168l-24-26q-4-3 0-4q1-\
4 2-3q3-3 3-1q4-1 4 1q4 1 3 4l19 28q2 4-1 3q0 3-3 3q-3 2-4 0q-4-1-2-3"],Ó:[196.2,"m98 2q-25 0-19-11q-20-11-10-20q-10-21 0-27q0-21 6-17q6-16 11-12q11-12 15-6q16-7 19 0q26 0 19 11q1\
9 12 10 20q11 20 0 28q0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14q7-14 0-20q0-30-14-17q-13-16-25 0q-16 0-11 7q-12 8-6 14q-6 14 0 20q0 30 13 16q14 17 24 0m\
13-168q-3 3-4 1q-4 0-2-2q-3-3-1-3q-1-3 2-4l20-28q3-4 3-1q4-1 4 1q4 1 2 3q3 3 0 4q0 4-3 3"],Ô:[196.2,"m98 2q-25 0-19-11q-20-11-10-20q-10-21 0-27q0-21 6-17q6-16 11-12q11-12 15-6q16-\
7 19 0q26 0 19 11q19 12 10 20q11 20 0 28q0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14q7-14 0-20q0-30-14-17q-13-16-25 0q-16 0-11 7q-12 8-6 14q-6 14 0 20q0 3\
0 13 16q14 17 24 0m-21-168q-3 3-4 1q-4 0-2-2q-3-2-1-3q-1-3 3-3l18-26q3-5 5-2q4-3 6 0q6 0 4 3q5 2 3 5l18 26q3 3-1 3q0 3-3 2q-3 2-4 0q-4-1-3-3l-21-24"],Õ:[196.2,"m98 2q-25 0-19-11q-\
20-11-10-20q-10-21 0-27q0-21 6-17q6-16 11-12q11-12 15-6q16-7 19 0q26 0 19 11q19 12 10 20q11 20 0 28q0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14q7-14 0-20q\
0-30-14-17q-13-16-25 0q-16 0-11 7q-12 8-6 14q-6 14 0 20q0 30 13 16q14 17 24 0m-47-167q-4 0-3-3q-2-3 1-4q3-14 9-7q9-8 12 0q7 0 6 3q6 2 5 3q6 3 5 3q5 3 5 0q7 0 3-4q4-3 1-5q2-4 2-1q2-\
2 3 0q4 1 3 2q2 2-1 5q-3 14-9 7q-8 8-13 0q-6 0-7-2q-6-3-5-3q-6-4-5-2q-5-2-5 0q-6 0-4 3q-4 3-1 5q-2 3-2 2q-2 2-3 0"],Ö:[196.2,"m98 2q-25 0-19-11q-20-11-10-20q-10-21 0-27q0-21 6-17q\
6-16 11-12q11-12 15-6q16-7 19 0q26 0 19 11q19 12 10 20q11 20 0 28q0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14q7-14 0-20q0-30-14-17q-13-16-25 0q-16 0-11 7q\
-12 8-6 14q-6 14 0 20q0 30 13 16q14 17 24 0m24-171q-8 0-4-4q-4-4 0-8q0-7 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-48 0q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q4 4 0 7q0 8-4 \
4q-4 4-8 0"],"×":[150,"m38-20q-4 4-4 0q-4 0-3-3q-3-3 0-5q-1-4 4-4l37-36l-38-37q-3-4 0-3q-1-4 2-3q2-2 3-2q3-2 3 0q4 1 3 3l37 37l37-37q4-4 4 0q5 1 3 3q3 3 0 4q1 5-4 4l-38 37l37 36q3\
 3 0 4q1 3-2 3q-1 3-3 2q-3 1-4 0q-3 0-3-4l-37-36"],Ø:[196.2,"m98 2q-25 0-19-11q-20-11-10-20q-10-21 0-27q0-21 6-17q6-16 11-12q11-12 15-6q16-7 19 0q26 0 19 11q19 12 10 20q11 20 0 28\
q0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14q7-14 0-20q0-30-14-17q-13-16-25 0q-16 0-11 7q-12 8-6 14q-6 14 0 20q0 30 13 16q14 17 24 0m-41 32q-3 5-3 1q-4 1-\
4-1q-3-1-3-3q-3-3 0-3q-1-4 3-5l11-18l9-16l66-112l6-12l12-20q2-4 4-1q3-1 4 1q4 1 2 2q3 3 1 4q0 4-3 4l-11 19l-9 15l-66 113l-6 12"],Ù:[184.5,"m92 2q-18 0-14-4q-14-5-9-9q-9-10-5-14q-5\
-14 0-18l0-90q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 90q0 23 11 12q11 12 20 0q21 0 11-12q11-12 0-23l0-90q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 90q0 24-8 17q-8 17-17 8q-16 8-25 0m-12-195l-24\
-26q-3-3 0-4q0-4 3-3q2-3 4-1q4-1 3 1q4 1 3 4l20 28q2 4-1 3q-1 3-3 3q-3 2-3 0q-4-1-3-3"],Ú:[184.5,"m92 2q-18 0-14-4q-14-5-9-9q-9-10-5-14q-5-14 0-18l0-90q0-8 4-4q4-4 8 0q8 0 4 4q4 4\
 0 8l0 90q0 23 11 12q11 12 20 0q21 0 11-12q11-12 0-23l0-90q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 90q0 24-8 17q-8 17-17 8q-16 8-25 0m13-195q-3 3-3 1q-4 0-3-2q-3-3-1-3q0-3 2-4l19-28q3-4 \
4-1q4-1 4 1q3 1 3 3q2 3 0 4q0 4-3 3"],Û:[184.5,"m92 2q-18 0-14-4q-14-5-9-9q-9-10-5-14q-5-14 0-18l0-90q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 90q0 23 11 12q11 12 20 0q21 0 11-12q11-12 0\
-23l0-90q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 90q0 24-8 17q-8 17-17 8q-16 8-25 0m-20-195q-4 3-3 1q-4 0-3-2q-3-2-1-3q0-3 2-3l18-26q4-5 4-2q5-3 5 0q6 0 5 3q4 2 4 5l18 26q3 3-1 3q-1 3-3 \
2q-3 2-4 0q-3-1-3-3l-22-24"],Ü:[184.5,"m92 2q-18 0-14-4q-14-5-9-9q-9-10-5-14q-5-14 0-18l0-90q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 90q0 23 11 12q11 12 20 0q21 0 11-12q11-12 0-23l0-90q\
0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 90q0 24-8 17q-8 17-17 8q-16 8-25 0m24-198q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q4 4 0 7q0 8-4 4q-4 4-8 0m-47 0q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7\
 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0"],Ý:[154.5,"m77 2q-7 0-5-4q-4-5 0-8l0-76l7 19l-60-84q-4-5 1-5q0-5 4-4q4-3 7 0q4 0 5 2q4 3 3 5l45 64l-7 0l45-64q4-6 4-2q4-2 5 0q7 0 3 3q4 3 0 6q\
0 4-4 6l-59 84l6-19l0 76q0 17-16 0m13-195q-3 3-4 1q-3 0-3-2q-3-3-1-3q-1-3 2-4l20-28q3-4 4-1q3-1 4 1q4 1 2 3q3 3 0 4q0 4-3 3"],Þ:[163.8,"m35 1q-7 0-5-5q-4-4 0-8l0-145q0-8 5-4q4-4 8\
 0q7 0 4 4q4 4 0 7l0 15l45 0q29 0 16 15q16 14 0 26q0 26-16 15q-16 15-29 0l-45 0l0 20q0 8-4 4q-4 5-8 0m16-63l40 0q17 0 9-7q9-8 0-15q0-14-9-8q-9-8-17 0l-40 0"],ß:[163.2,"m109 2q-11 \
0-11-2q-11-3-9-5q-4-3-2-3q-1-4 0-4q1-3 2-3q3-2 3-1q4-1 4 2q8 5 9 2q9 2 7 0q9 0 5-4q5-3 0-8q0-5-5-4q-5-4-13-4q-20-6-8-8q-8-9 0-12q0-5 1-5q2-5 4-5q4-6 7-6q6-7 3-4q3-5 0-5q0-7-5-4q-5-\
4-10 0q-16 0-8 10q-8 9 0 17l0 106q0 8-5 4q-4 4-7 0q-8 0-4-4q-4-4 0-8l0-101q0-31 17-16q17-17 30 0q16 0 11 5q11 4 5 8q6 7 0 11q0 9-4 7q-3 8-10 8q-5 6-3 3q-3 3-1 3q-2 3 0 2q0 6 6 4q5 \
4 14 4q19 5 8 9q8 9 0 14q0 12-6 9q-6 8-11 6q-11 4-15 0"],à:[136.8,"m56 2q-13 0-10-5q-11-5-5-8q-6-9 0-11q0-14 7-8q7-8 15-3q16-3 27 0l12 0l0 18l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 6q0 \
8 6 6q6 5 10 0q8 0 7-4q6-4 4-7q4-6 0-9l0-29q0-12-6-6q-6-5-12 0q-8 0-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4 0-3q0-4 2-4q2-3 5-2q11-5 11-2q11-2 8 0q18 0 12 6q12 5 6 11q5 11 0 18l0 60q0\
 8-3 4q-4 4-7 0q-7 0-4-4q-4-4 0-8l0-12l2 0q-2 9-5 6q-5 7-8 3q-8 3-10 0m2-142l-24-35q-3-4 1-4q0-4 3-3q3-2 4-1q4-1 4 1q4 1 2 5l19 37q2 4-1 4q-2 3-3 2q-3 1-4 0q-3 0-3-4"],á:[136.8,"m\
56 2q-13 0-10-5q-11-5-5-8q-6-9 0-11q0-14 7-8q7-8 15-3q16-3 27 0l12 0l0 18l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 6q0 8 6 6q6 5 10 0q8 0 7-4q6-4 4-7q4-6 0-9l0-29q0-12-6-6q-6-5-12 0q-8 0-8\
 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4 0-3q0-4 2-4q2-3 5-2q11-5 11-2q11-2 8 0q18 0 12 6q12 5 6 11q5 11 0 18l0 60q0 8-3 4q-4 4-7 0q-7 0-4-4q-4-4 0-8l0-12l2 0q-2 9-5 6q-5 7-8 3q-8 3-10 \
0m26-142q-3 4-3 0q-4 0-3-1q-3-2-2-3q-1-4 2-4l19-37q2-5 4-1q4-1 4 1q4 1 2 2q3 3 1 4q0 4-2 4"],â:[136.8,"m56 2q-13 0-10-5q-11-5-5-8q-6-9 0-11q0-14 7-8q7-8 15-3q16-3 27 0l12 0l0 18l-\
12 0q-15 0-10 1q-9 1-4 4q-4 4 0 6q0 8 6 6q6 5 10 0q8 0 7-4q6-4 4-7q4-6 0-9l0-29q0-12-6-6q-6-5-12 0q-8 0-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4 0-3q0-4 2-4q2-3 5-2q11-5 11-2q11-2 8 0q\
18 0 12 6q12 5 6 11q5 11 0 18l0 60q0 8-3 4q-4 4-7 0q-7 0-4-4q-4-4 0-8l0-12l2 0q-2 9-5 6q-5 7-8 3q-8 3-10 0m49-151q3 4-2 3q-1 3-3 2q-3 1-3 0q-4 0-2-4l-20-32l-20 32q-3 4-3 0q-4 0-2-1\
q-4-2-1-3q-1-3 2-4l18-33q3-6 5-3q4-3 6 0q6 0 4 3q4 3 4 6"],ã:[136.8,"m56 2q-13 0-10-5q-11-5-5-8q-6-9 0-11q0-14 7-8q7-8 15-3q16-3 27 0l12 0l0 18l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 6q\
0 8 6 6q6 5 10 0q8 0 7-4q6-4 4-7q4-6 0-9l0-29q0-12-6-6q-6-5-12 0q-8 0-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4 0-3q0-4 2-4q2-3 5-2q11-5 11-2q11-2 8 0q18 0 12 6q12 5 6 11q5 11 0 18l0 60\
q0 8-3 4q-4 4-7 0q-7 0-4-4q-4-4 0-8l0-12l2 0q-2 9-5 6q-5 7-8 3q-8 3-10 0m-27-147q-4-1-2-2q-2-2 1-5q1-5 2-5q3-5 3-4q3-5 6-2q4-3 7 0q7 0 4 2q5 3 4 3q4 4 4 2q4 2 5 0q5 0 4-3q4-4 1-5q0\
-3 2-1q2-2 4 0q4 0 2 3q2 2-1 5q-1 6-4 7q-3 7-6 4q-6 5-9 0q-6 0-5-3q-5-2-4-3q-4-3-4-3q-4-3-4 0q-6 0-3 4q-4 4-1 5q-1 3-2 2q-2 1-4 0"],ä:[136.8,"m56 2q-13 0-10-5q-11-5-5-8q-6-9 0-11q\
0-14 7-8q7-8 15-3q16-3 27 0l12 0l0 18l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 6q0 8 6 6q6 5 10 0q8 0 7-4q6-4 4-7q4-6 0-9l0-29q0-12-6-6q-6-5-12 0q-8 0-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4 \
0-3q0-4 2-4q2-3 5-2q11-5 11-2q11-2 8 0q18 0 12 6q12 5 6 11q5 11 0 18l0 60q0 8-3 4q-4 4-7 0q-7 0-4-4q-4-4 0-8l0-12l2 0q-2 9-5 6q-5 7-8 3q-8 3-10 0m38-150q-8 0-4-4q-4-4 0-8q0-7 4-4q4\
-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-48 0q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q4 4 0 7q0 8-4 4q-4 4-8 0"],å:[136.8,"m56 2q-13 0-10-5q-11-5-5-8q-6-9 0-11q0-14 7-8q7-8 15-3\
q16-3 27 0l12 0l0 18l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 6q0 8 6 6q6 5 10 0q8 0 7-4q6-4 4-7q4-6 0-9l0-29q0-12-6-6q-6-5-12 0q-8 0-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4 0-3q0-4 2-4q2-3 5\
-2q11-5 11-2q11-2 8 0q18 0 12 6q12 5 6 11q5 11 0 18l0 60q0 8-3 4q-4 4-7 0q-7 0-4-4q-4-4 0-8l0-12l2 0q-2 9-5 6q-5 7-8 3q-8 3-10 0m14-138q-9 0-7-5q-8-4-4-7q-4-7 0-8q0-9 4-7q4-7 8-4q7\
-4 9 0q9 0 7 4q7 4 4 7q4 7 0 9q0 8-4 7q-4 7-7 4q-7 5-9 0m0-15q7 0 5-5q4-4 0-7q0-7-4-5q-5-5-7 0q-7 0-5 5q-4 5 0 7q0 7 4 4q5 5 7 0"],æ:[216.2,"m59 2q-15 0-10-5q-11-5-6-8q-6-9 0-11q0\
-14 7-8q7-8 16-3q15-3 28 0l11 0l0 18l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 6q0 8 6 6q6 5 10 0q9 0 6-4q6-4 4-7q4-7 0-9l0-28q0-12-6-6q-6-5-12 0q-8 0-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4 0\
-3q0-4 2-4q2-3 5-2q12-5 10-2q11-2 9 0q17 0 11 7q12 6 5 13l-8 0q7-13 13-6q12-7 14 0q13 0 10 5q11 4 7 8q7 8 4 11q4 11 0 14l0 1q0 5-3 2q-3 2-6 0l-77 0l0-18l67 0l-4 3q0-11-4-8q-3-8-6-4\
q-7-4-9 0q-10 0-7 5q-7 5-4 8q-3 9 0 13l0 2q0 20 8 10q10 11 18 0q7 0 8-2q8-1 7-4q6-4 4 1q4 0 2 3q2 2 1 4q0 4-2 3q-1 4-5 3q-9 5-11 3q-11 2-10 0q-21 0-15-8q-15-9-6-17l5 0q-4 16-12 9q-\
12 9-19 0"],ç:[118,"m73 2q-19 0-15-7q-14-8-8-15q-7-14 0-20q0-14 4-12q4-12 8-8q9-8 11-4q12-5 15 0q8 0 10 3q9 2 9 5q4 3 1 3q1 3-1 4q0 4-3 2q-2 3-3 1q-4 0-4-2q-6-3-6-2q-5-1-5 0q-9 0-\
6 2q-6 3-5 5q-4 4-2 8q-2 7 0 9q0 19 8 11q9 10 17 0q5 0 5-1q6-2 6-3q4-2 3 0q4 1 2 3q2 2 1 4q0 4-1 3q-1 4-4 2q-8 5-10 2q-9 2-8 0m-2 47q-5 0-5-1q-5 0-4-2q-4-1-1-3q-2-3 1-3q1-3 3-1q2-2\
 4 2q3 1 3 0q3 1 4 0q6 0 4-2q3-2 0-4q0-2-2-2q-2-2-5 0q-2 0-2 1q-1 0-2 0q-2 1-2 0q-1 0-1-2q-1 0-1-2q0-2 0-2l3-19l17 0l-3 19l-8-3q3-1 3 0q3-1 2 0q10 0 7 5q6 5 0 8q0 10-8 6q-9 6-13 0"],
è:[135.5,"m76 2q-20 0-15-7q-15-8-8-14q-8-15 0-19q0-19 7-14q8-14 14-9q14-8 18 0q13 0 10 5q10 4 8 8q7 8 4 11q4 11 0 15q0 4-3 3q-3 2-6 0l-80 0l0-18l70 0l-4 4q0-12-3-8q-4-7-6-4q-6-5-1\
0 0q-10 0-8 5q-7 5-4 9q-4 9 0 12l0 2q0 20 10 11q9 10 19 0q7 0 8-2q8-1 7-4q5-4 4 1q4 0 3 3q2 2 1 4q0 4-2 3q-2 4-4 3q-9 5-11 3q-12 2-10 0m-16-142l-25-35q-3-4 1-4q1-4 3-3q3-2 3-1q4-1 \
4 1q4 1 2 5l19 37q2 4-1 4q-1 3-4 2q-3 1-3 0q-4 0-2-4"],é:[135.5,"m76 2q-20 0-15-7q-15-8-8-14q-8-15 0-19q0-19 7-14q8-14 14-9q14-8 18 0q13 0 10 5q10 4 8 8q7 8 4 11q4 11 0 15q0 4-3 3\
q-3 2-6 0l-80 0l0-18l70 0l-4 4q0-12-3-8q-4-7-6-4q-6-5-10 0q-10 0-8 5q-7 5-4 9q-4 9 0 12l0 2q0 20 10 11q9 10 19 0q7 0 8-2q8-1 7-4q5-4 4 1q4 0 3 3q2 2 1 4q0 4-2 3q-2 4-4 3q-9 5-11 3q\
-12 2-10 0m7-142q-3 4-3 0q-4 0-3-1q-3-2-2-3q-1-4 2-4l19-37q2-5 4-1q4-1 4 1q4 1 3 2q2 3 1 4q1 4-3 4"],ê:[135.5,"m76 2q-20 0-15-7q-15-8-8-14q-8-15 0-19q0-19 7-14q8-14 14-9q14-8 18 0\
q13 0 10 5q10 4 8 8q7 8 4 11q4 11 0 15q0 4-3 3q-3 2-6 0l-80 0l0-18l70 0l-4 4q0-12-3-8q-4-7-6-4q-6-5-10 0q-10 0-8 5q-7 5-4 9q-4 9 0 12l0 2q0 20 10 11q9 10 19 0q7 0 8-2q8-1 7-4q5-4 4\
 1q4 0 3 3q2 2 1 4q0 4-2 3q-2 4-4 3q-9 5-11 3q-12 2-10 0m30-151q3 4-1 3q-2 3-3 2q-3 1-3 0q-3 0-3-4l-20-32l-20 32q-3 4-3 0q-3 0-3-1q-3-2-2-3q-1-3 3-4l18-33q2-6 5-3q4-3 6 0q6 0 4 3q5\
 3 3 6"],ë:[135.5,"m76 2q-20 0-15-7q-15-8-8-14q-8-15 0-19q0-19 7-14q8-14 14-9q14-8 18 0q13 0 10 5q10 4 8 8q7 8 4 11q4 11 0 15q0 4-3 3q-3 2-6 0l-80 0l0-18l70 0l-4 4q0-12-3-8q-4-7-6\
-4q-6-5-10 0q-10 0-8 5q-7 5-4 9q-4 9 0 12l0 2q0 20 10 11q9 10 19 0q7 0 8-2q8-1 7-4q5-4 4 1q4 0 3 3q2 2 1 4q0 4-2 3q-2 4-4 3q-9 5-11 3q-12 2-10 0m19-150q-8 0-4-4q-4-4 0-8q0-7 4-4q4-\
4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-47 0q-8 0-4-4q-4-4 0-8q0-7 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0"],ì:[63.8,"m32 2q-8 0-4-5q-4-4 0-8l0-92q0-8 4-5q4-4 8 0q7 0 4 4q5 5\
 0 8l0 92q0 8-4 4q-4 5-8 0m-12-142l-24-35q-3-4 1-4q0-4 3-3q3-2 4-1q4-1 4 1q4 1 2 5l19 37q2 4-1 4q-2 3-3 2q-3 1-4 0q-3 0-3-4"],í:[63.8,"m32 2q-8 0-4-5q-4-4 0-8l0-92q0-8 4-5q4-4 8 0\
q7 0 4 4q5 5 0 8l0 92q0 8-4 4q-4 5-8 0m12-142q-3 4-3 0q-4 0-3-1q-3-2-2-3q-1-4 2-4l19-37q2-5 4-1q4-1 4 1q4 1 2 2q3 3 1 4q0 4-2 4"],î:[63.8,"m32 2q-8 0-4-5q-4-4 0-8l0-92q0-8 4-5q4-4\
 8 0q7 0 4 4q5 5 0 8l0 92q0 8-4 4q-4 5-8 0m35-151q3 4-2 3q-1 3-3 2q-3 1-3 0q-4 0-2-4l-20-32l-20 32q-3 4-3 0q-4 0-2-1q-4-2-1-3q-1-3 2-4l18-33q3-6 5-3q4-3 6 0q6 0 4 3q4 3 4 6"],ï:[63.8,
"m32 2q-8 0-4-5q-4-4 0-8l0-92q0-8 4-5q4-4 8 0q7 0 4 4q5 5 0 8l0 92q0 8-4 4q-4 5-8 0m24-150q-8 0-4-4q-4-4 0-8q0-7 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-48 0q-7 0-4-4q-4-4 0-\
8q0-7 4-4q4-4 7 0q8 0 4 4q4 4 0 7q0 8-4 4q-4 4-8 0"],ð:[145.2,"m71 2q-19 0-13-7q-14-7-8-13q-7-13 0-18q0-16 7-13q7-13 14-7q13-7 17 0q12 0 9 3q9 3 6 8q6 7 3 12l-7 0q0-21-9-16q-9-16-\
14-8l5 0l-36 16q-6 3-4-2q-4-1-2-4q-1-3 1-4q2-5 6-2l24-11l1 4q-4-2-5-2q-5-2-5-1q-6-2-2-4q-3-4 2-4q0-4 4-2q4-2 7 1q11 3 10 4q9 4 9 5l-8 0l30-14q6-3 4 2q4 1 2 4q2 3-2 4q-1 4-6 2l-20 1\
0l1-4q12 10 9 12q8 13 4 14q5 15 0 16q0 18-4 13q-5 14-8 10q-9 9-12 6q-12 4-15 0m1-24q10 0 6-4q8-4 3-8q4-7 0-11q0-15-8-9q-9-9-14 0q-10 0-7 4q-7 4-3 8q-4 7 0 10q0 16 8 10q8 8 15 0"],ñ:[
146.2,"m32 2q-8 0-4-4q-4-4 0-8l0-94q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 16l-3-6q6-13 11-7q12-7 15 0q14 0 10 6q9 5 5 11q5 11 0 18l0 60q0 8-4 4q-4 4-8 0q-7 0-4-4q-4-4 0-8l0-59q0-14-6-7\
q-5-6-11 0q-14 0-8 8q-8 9 0 14l0 55q0 16-16 0m1-147q-4-1-2-2q-2-2 1-5q1-5 2-5q2-5 4-4q3-5 5-2q5-3 7 0q6 0 5 2q5 3 4 3q4 4 4 2q4 2 5 0q5 0 4-3q3-4 2-5q0-3 2-1q2-2 4 0q4 0 2 3q2 2-1 \
5q-1 6-4 7q-3 7-6 4q-6 5-9 0q-6 0-5-3q-5-2-4-3q-4-3-4-3q-4-3-4 0q-6 0-4 4q-3 4-1 5q-1 3-2 2q-2 1-4 0"],ò:[144,"m72 2q-19 0-14-7q-14-8-8-14q-7-15 0-19q0-15 4-12q4-11 8-9q9-8 11-4q1\
2-5 14 0q19 0 14 8q14 8 8 14q7 14 0 20q0 15-4 11q-4 12-8 8q-9 9-11 4q-12 4-14 0m0-23q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0m-\
12-119l-24-35q-2-4 0-4q1-4 3-3q2-2 4-1q4-1 4 1q4 1 2 5l19 37q2 4-1 4q-2 3-3 2q-3 1-4 0q-3 0-3-4"],ó:[144,"m72 2q-19 0-14-7q-14-8-8-14q-7-15 0-19q0-15 4-12q4-11 8-9q9-8 11-4q12-5 1\
4 0q19 0 14 8q14 8 8 14q7 14 0 20q0 15-4 11q-4 12-8 8q-9 9-11 4q-12 4-14 0m0-23q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0m12-119\
q-3 4-3 0q-4 0-3-1q-3-2-2-3q-1-4 2-4l19-37q2-5 4-1q4-1 4 1q4 1 3 2q3 3 0 4q1 4-3 4"],ô:[144,"m72 2q-19 0-14-7q-14-8-8-14q-7-15 0-19q0-15 4-12q4-11 8-9q9-8 11-4q12-5 14 0q19 0 14 8\
q14 8 8 14q7 14 0 20q0 15-4 11q-4 12-8 8q-9 9-11 4q-12 4-14 0m0-23q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0m36-128q2 4-2 3q-1 3\
-3 2q-3 1-3 0q-4 0-2-4l-20-32l-20 32q-2 4-4 0q-3 0-3-1q-3-2-1-3q-2-3 2-4l18-33q4-6 4-3q4-3 6 0q6 0 4 3q5 3 3 6"],õ:[144,"m72 2q-19 0-14-7q-14-8-8-14q-7-15 0-19q0-15 4-12q4-11 8-9q\
9-8 11-4q12-5 14 0q19 0 14 8q14 8 8 14q7 14 0 20q0 15-4 11q-4 12-8 8q-9 9-11 4q-12 4-14 0m0-23q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8\
 10 14 0m-41-124q-3-1-2-2q-2-2 0-5q2-5 2-5q2-5 3-4q4-5 5-2q5-3 7 0q6 0 4 2q5 3 4 3q4 4 4 2q4 2 5 0q5 0 4-3q4-4 1-5q0-3 3-1q2-2 4 0q3 0 2 3q2 2 0 5q-2 6-3 7q-4 7-6 4q-5 5-10 0q-6 0-\
4-3q-5-2-4-3q-5-3-4-3q-4-3-4 0q-5 0-4 4q-4 4-1 5q0 3-3 2q-2 1-4 0"],ö:[144,"m72 2q-19 0-14-7q-14-8-8-14q-7-15 0-19q0-15 4-12q4-11 8-9q9-8 11-4q12-5 14 0q19 0 14 8q14 8 8 14q7 14 0\
 20q0 15-4 11q-4 12-8 8q-9 9-11 4q-12 4-14 0m0-23q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0m24-127q-8 0-4-4q-4-4 0-8q0-7 4-4q4-4\
 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-48 0q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q4 4 0 7q0 8-4 4q-4 4-8 0"],"÷":[150,"m23-61q-5 0-3-3q-3-2 0-6q0-5 3-3q3-3 5 0l104 0q5 0 3 3q3\
 3 0 5q0 6-3 2q-3 3-5 0m-53 52q-7 0-4-3q-3-4 0-6q0-7 3-4q4-3 7 0q6 0 4 3q3 4 0 7q0 6-3 4q-4 3-6 0m0-98q-7 0-4-4q-3-3 0-7q0-7 3-3q4-4 7 0q6 0 4 4q3 3 0 7q0 7-3 3q-4 4-6 0"],ø:[144,
"m72 2q-19 0-14-7q-14-8-8-14q-7-15 0-19q0-15 4-12q4-11 8-9q9-8 11-4q12-5 14 0q19 0 14 8q14 8 8 14q7 14 0 20q0 15-4 11q-4 12-8 8q-9 9-11 4q-12 4-14 0m0-23q9 0 7-5q7-4 4-9q4-9 0-13q0\
-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0m-29 29q-3 5-4 0q-4 1-3-2q-3-2-2-4q-1-4 3-4l76-129q2-4 4-1q4 0 3 2q3 2 2 4q1 3-3 5"],ù:[144.8,"m60 2q-15 0-10-5q\
-10-6-5-11q-4-11 0-17l0-60q0-8 4-4q4-4 7 0q7 0 5 4q4 4 0 8l0 60q0 14 5 6q5 6 12 0q12 0 8-9q8-8 0-15l0-54q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 94q0 16-15 0q-7 0-4-4q-4-4 0-8l0-19l4 7q-\
6 14-10 7q-11 7-15 0m1-142l-25-35q-2-5 0-3q1-4 3-3q3-2 4-2q3 0 4 1q4 1 2 5l19 37q2 4-1 4q-1 3-3 1q-4 2-3 0q-4-1-2-3"],ú:[144.8,"m60 2q-15 0-10-5q-10-6-5-11q-4-11 0-17l0-60q0-8 4-4\
q4-4 7 0q7 0 5 4q4 4 0 8l0 60q0 14 5 6q5 6 12 0q12 0 8-9q8-8 0-15l0-54q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 94q0 16-15 0q-7 0-4-4q-4-4 0-8l0-19l4 7q-6 14-10 7q-11 7-15 0m24-142q-2 3-4\
 1q-4 0-3-2q-3-1-1-3q-2-4 2-4l19-37q2-5 4-1q4-1 4 0q4 2 3 2q3 3 0 4q1 4-3 4"],û:[144.8,"m60 2q-15 0-10-5q-10-6-5-11q-4-11 0-17l0-60q0-8 4-4q4-4 7 0q7 0 5 4q4 4 0 8l0 60q0 14 5 6q5\
 6 12 0q12 0 8-9q8-8 0-15l0-54q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 94q0 16-15 0q-7 0-4-4q-4-4 0-8l0-19l4 7q-6 14-10 7q-11 7-15 0m48-152q2 4-1 4q-1 3-4 2q-2 1-4 0q-3-1-3-3l-20-32l-20 \
32q-2 3-4 1q-3 0-3-1q-3-2-1-3q-2-4 3-4l18-32q3-6 4-3q4-3 6 0q6 0 4 3q5 3 3 6"],ü:[144.8,"m60 2q-15 0-10-5q-10-6-5-11q-4-11 0-17l0-60q0-8 4-4q4-4 7 0q7 0 5 4q4 4 0 8l0 60q0 14 5 6q\
5 6 12 0q12 0 8-9q8-8 0-15l0-54q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 94q0 16-15 0q-7 0-4-4q-4-4 0-8l0-19l4 7q-6 14-10 7q-11 7-15 0m36-150q-8 0-4-4q-4-4 0-8q0-7 4-4q4-4 8 0q7 0 4 4q4 4\
 0 7q0 8-4 4q-3 4-8 0m-47 0q-7 0-5-4q-4-4 0-8q0-7 4-4q5-4 7 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0"],ý:[131.5,"m47 47q-5 0-4-3q-3-3-1-5q0-4 2-6l17-37l0 13l-46-106q-2-5 1-5q0-4 4-3q4-3\
 7 0q6 0 3 2q4 3 2 7l34 84l-7 0l34-84q3-7 4-3q4-2 6 0q5 0 3 3q4 3 0 4q1 5-2 5l-61 139q-3 7-4 2q-4 3-6 0m31-187q-3 4-3 0q-4 0-3-1q-3-2-2-3q-1-4 2-4l19-37q2-5 4-1q4-1 4 1q4 1 3 2q3 3\
 0 4q1 4-3 4"],þ:[150,"m32 47q-8 0-4-4q-4-4 0-8l0-193q0-8 4-4q4-4 8 0q7 0 4 4q5 4 0 8l0 66l-4 0q4-13 12-8q11-8 16 0q16 0 12 8q12 8 7 14q6 14 0 20q0 19-6 15q-7 14-12 8q-12 7-16 0q-\
15 0-12-7q-12-8-4-12l4 0l0 56q0 8-5 4q-4 4-7 0m46-68q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0"],ÿ:[131.5,"m47 47q-5 0-4-3q-3-3\
-1-5q0-4 2-6l17-37l0 13l-46-106q-2-5 1-5q0-4 4-3q4-3 7 0q6 0 3 2q4 3 2 7l34 84l-7 0l34-84q3-7 4-3q4-2 6 0q5 0 3 3q4 3 0 4q1 5-2 5l-61 139q-3 7-4 2q-4 3-6 0m43-195q-8 0-4-4q-4-4 0-8\
q0-7 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-48 0q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q4 4 0 7q0 8-4 4q-4 4-8 0"],"–":[125,"m8-58q-4 0-3-2q-3-3 0-4q0-4 3-3q3-2 4 0l109\
 0q5 0 2 2q3 3 0 4q0 4-3 3q-2 2-5 0"],"—":[250,"m8-58q-4 0-3-2q-3-3 0-4q0-4 3-3q3-2 4 0l234 0q4 0 3 2q3 3 0 4q0 4-3 3q-3 2-4 0"],"‘":[62,"m27-172q3-4 4 0q4-1 2 2q3 2 0 4q1 3-4 \
4q-5 7-2 6q-2 6 0 5l-1-8q9 0 5 5q6 5 0 8q0 8-5 6q-5 5-9 0q-9 0-4-6q-6-6 0-11q0-6 2-6q1-7 3-7q3-6 6-8"],"’":[62,"m35-115q-3 4-4 1q-3 0-3-2q-3-2 0-3q0-4 3-4q5-7 2-6q2-6 0-5l1 9q-9 \
0-5-6q-6-4 0-9q0-8 6-5q4-6 9 0q9 0 5 6q5 6 0 11q0 6-1 7q-1 6-4 7q-3 7-6 7"],"“":[110.8,"m27-172q3-4 4 0q4-1 2 2q3 2 0 4q1 3-4 4q-5 7-2 6q-2 6 0 5l-1-8q9 0 5 5q6 5 0 8q0 8-5 6q-5 \
5-9 0q-9 0-4-6q-6-6 0-11q0-6 2-6q1-7 3-7q3-6 6-8m49 0q3-4 4 0q3-1 3 2q3 2 0 4q0 3-3 4q-5 7-2 6q-2 6 0 5l-1-8q9 0 5 5q5 5 0 8q0 8-4 6q-6 5-8 0q-9 0-5-6q-5-6 0-11q0-6 1-6q2-7 3-7q3-6\
 6-8"],"”":[110.8,"m35-115q-3 4-4 1q-3 0-3-2q-3-2 0-3q0-4 3-4q5-7 2-6q2-6 0-5l1 9q-9 0-5-6q-6-4 0-9q0-8 6-5q4-6 9 0q9 0 5 6q5 6 0 11q0 6-1 7q-1 6-4 7q-3 7-6 7m49 0q-3 4-4 1q-3 0-\
3-2q-3-2 0-3q0-4 3-4q5-7 2-6q2-6 0-5l1 9q-9 0-5-6q-6-4 0-9q0-8 5-5q5-6 9 0q8 0 6 6q4 6 0 11q0 6-1 7q-1 6-3 7q-3 7-6 7"],"•":[131,"m66-22q-13 0-10-6q-10-6-7-10q-6-10 0-12q0-12 6-1\
0q6-10 10-6q10-7 14 0q12 0 10 6q10 6 6 10q7 10 0 13q0 12-6 10q-7 10-10 6q-10 6-12 0"],"…":[186.2,"m94 1q-9 0-5-5q-5-5 0-9q0-8 5-5q5-5 9 0q8 0 5 5q5 5 0 8q0 9-5 5q-5 5-8 0m62 0q-9\
 0-5-5q-5-5 0-9q0-8 5-5q5-5 9 0q8 0 5 5q5 5 0 8q0 9-5 5q-5 5-8 0m-125 0q-8 0-5-5q-6-5 0-9q0-8 6-5q5-5 8 0q9 0 5 5q5 5 0 8q0 9-5 5q-5 5-9 0"],"€":[150,"m97 2q-18 0-15-7q-14-8-9-15\
q-10-15-3-22l4 7l-17 0q-5 0-3-3q-3-3 0-5q0-5 3-3q3-3 5 0l16 0l-5 6q0-8 0-7q0-7 1-7l4 6l-16 0q-5 0-3-3q-3-3 0-5q0-4 3-4q3-3 5 0l19 0l-6 7q3-21 10-15q9-15 14-8q15-8 18 0q12 0 11 4q12\
 3 9 8q3 4 2 4q0 4-1 3q-1 4-2 2q-3 3-4 0q-4 0-4-3q-5-5-8-2q-7-2-7 0q-10 0-8 5q-8 4-6 8q-5 9-3 14l-4-7l34 0q4 0 3 3q3 4 0 4q0 5-3 3q-3 3-4 0l-37 0l5-5q0 6 0 7q0 7 0 7l-5-5l37 0q4 0 \
3 4q3 3 0 4q0 5-3 3q-3 3-4 0l-34 0l4-6q3 14 5 8q6 9 8 4q8 4 10 0q7 0 7-2q6-1 7-5q5-3 4 0q3 0 3 3q2 2 2 3q0 4 0 4q-1 4-4 3q-8 8-12 4q-12 3-12 0"]}};Object.assign(Zr,{pixel:ji,small:Ti});function $f({picture:e,fine:t},{x:l,y:o,w:n,h:s,step:r,size:a},i,c){let f=e.getContext("2d"),h=[];for(let u of(i||c).split(`
`)){let q="";for(let m of u.split(" ")){let p=q?`${q} ${m}`:m;q&&Bl(p,a)>n?(h.push(q),q=m):q=p}h.push(q)}f.font=`700 ${a*t}px 'Pixel Mascots Small'`,f.textAlign="left",f.fillStyle=
i?"#5a6fae":"#b9a583",h.slice(0,Math.floor(s/r)).forEach((u,q)=>f.fillText(u,l*t,(o+13+q*r)*t))}function Ni({album:e,show:t,words:l}){let{flat:o}=e,n=null,s=[],r=0,a=0,i=({x:u,y:q,
w:m,h:p})=>({x:u*n.k,y:q*n.k,w:m*n.k,h:p*n.k}),c=u=>{n=u;let{v:q,p:m,k:p,picture:g,fine:k}=n;if(s=m.spots.map(y=>({...y,label:y.label==="close"?l("book_close"):y.label})),m.strip&&
q.to>q.from)for(let y=0;y<m.strip.many;y++)s.push({x:m.strip.x+y*m.strip.w/m.strip.many,y:m.strip.y,w:m.strip.w/m.strip.many,h:m.strip.h,label:`${l("dragIt")} ${y+1}`,does:{at:q.from+
y/(m.strip.many-1)*(q.to-q.from)}});m.note&&$f(n,m.note,q.note,l("book_note")),t({picture:g,fine:k,k:p,w:m.w*p,h:m.h*p,book:n.book,spots:s.map((y,O)=>({...i(y),n:O,label:y.label,..."\
on"in y&&{on:!!y.on}})),name:m.name&&{...i(m.name),text:q.rec?.name||""},note:m.note&&{...i(m.note),text:q.note||"",day:q.day,letters:m.note.size*p,line:m.note.step*p},says:o.says,
turns:[-1,1].map(y=>n.half&&n.side!==(y>0?1:0)||m.spots.some(O=>O.does.turn===y))}),n.both.news&&o.see(q,n.both.news,n.half?n.side:void 0)};async function f(){let u=++a,q=o.view;if(!q)
return n=null,t(null);try{let m=await o.draw(q,n,r);return u!==a?void 0:m?(m.half&&(r=0),c(m)):o.lost(q)}catch(m){return console.error(m),u===a&&e.close()}}o.hear(f);function h(u){
if(n){if(n.half&&n.side!==(u>0?1:0))return c(o.turned(n,u>0?1:0));if(n.both.spots.some(q=>q.does.turn===u))return r=u>0?0:1,o.does({turn:u})}}return{step:h,draw:f,press(u){let q=s[u];
if(q)return"at"in q.does?o.move(n.v,q.does.at):q.does.turn?h(q.does.turn):o.does(q.does)},rename(u){let q=String(u).trim().slice(0,40);return q&&q!==n?.v.rec?.name?o.does({name:q}):
void 0},write(u,q){o.writeDay(u,{note:String(q).slice(0,400)}),n?.v.day===u&&(n.v.note=String(q).slice(0,400))},close:()=>o.does({close:!0})}}var _i=e=>{let t=null,l=()=>{let o=e();return t||={width:o.width,height:o.height,dark:o.dark},o};return{get width(){return t?.width??l().width},get height(){return t?.height??l().height},
get dark(){return t?t.dark:l().dark},get px(){return l().px},toDataURL(){return this}}};var An=65521,zi=32768;async function Wi({width:e,height:t,px:l},o=async()=>{}){let n=new Vr(65536),s=1+e*4,r=new Map,a=1,i=0,c=(m,p)=>{for(;m>0;){let g=Math.min(258,m);m-g&&m-g<3&&
(g-=3),n.again(g,p),m-=g,n.full&&n.part()}},f=0,h=0,u=s<=zi;for(let m=0;m<t;m++){let p=m*e,g=p+e,k=u&&m>0;for(let y=p;k&&y<g;y++)k=l[y]===l[y-e];if(k)c(s,s);else{n.byte(0),f=h=0;for(let y=p;y<
g;){let O=l[y],A=1;for(;y+A<g&&l[y+A]===O;)A++;let[x,_,v,j]=[O&255,O>>>8&255,O>>>16&255,O>>>24],P=x+_+v+j;h+=4*A*f+2*A*(A-1)*P+A*(4*x+3*_+2*v+j),f+=A*P,y+=A}f%=An,h%=An;for(let y=p;y<
g;){let O=l[y],A=m*s+1+(y-p)*4,x=0;if(m&&u)for(;y+x<g&&l[y+x]===l[y+x-e];)x++;if(x)c(x*4,s),r.set(l[y+x-1],A+(x-1)*4);else{let _=r.get(O);if(_!==void 0&&A-_<=zi)n.again(4,A-_);else
for(let v of[0,8,16,24])n.byte(O>>>v&255);for(x=1;y+x<g&&l[y+x]===O;)x++;x>1&&c((x-1)*4,4),r.set(O,A+(x-1)*4)}y+=x,n.full&&n.part()}}i=(i+s*a+h)%An,a=(a+f)%An,m&15||await o()}let q=n.
end((i<<16|a)>>>0);return await o(),Jr([Xr(e,t,6),Fn("IDAT",q),Fn("IEND",new Uint8Array)])}var Af=10*6e4,Sf=3,Ef={egg:.35,group:.3},vf=.15,If=6e4,Ir=[2e3,3600],jf=6e4,Tf=12e3,Nf=6e4,_f=6e3,jr=["photo","selfie"],zf="party heroes race snow campfire fountain bath tower band\
 carol story lullaby ice ride hide goal standoff bathhouse pile tilt vee heist wall shimmer street tempest fountains taller".split(" "),Wf=(e,t)=>e.pets.filter(l=>{let o=t.run.pet,
n=l.part?.open&&l.part,s=!n||n.crowd?.has(l);return l!==o&&l.key===o.key&&s&&!(l.scene?.open&&l.scene!==t.run)&&!(l.dead||l.gone||l.leaving||l.parting||l.held||l.air||l.roof||l.side||
l.sink||l.asleep||l.item)&&!["held","drop","thrown","secret","moment","danger","play","leave","sleep"].includes(l.busy)}),Rf="race snow wake chase fish ice lullaby tower campfire f\
ountain bath ride hat tongue revenge hide goal copy band listen carol story photo yawn share sit huff block unplug soak shock behind shove peck bird spell setfree morning hatjet ho\
usecall squatter court dragon".split(" "),Pi=e=>e?.kind==="group"&&Rf.includes(e.id),Sn=e=>Pi(e)&&!e.run.shown,En=e=>e.kind==="egg"?`${e.by}:${e.id}`:`all:${e.id}`,Ri=(e,t)=>e.pets.
filter(l=>l===t.run.pet||l.part===t.run),vn=class{constructor({world:t,list:l,on:o,hush:n=()=>!1,known:s,pictured:r=()=>!0,taken:a,asking:i=()=>!1,missed:c=()=>0,dice:f=Math.random,
clock:h=()=>performance.now(),top:u=()=>0}){Object.assign(this,{world:t,list:l,on:o,hush:n,known:s,pictured:r,taken:a,asking:i,missed:c,dice:f,clock:h,top:u}),this.last=-1/0,this.runs=
new Map,this.owed=[],this.had=new Map,this.news=new Set,this.shot=new Set,this.hits=[]}get rested(){return this.clock()-this.last>Af*2**Math.min(Sf,this.missed())}start(){this.timer||=
Q(()=>this.step(),250)}stop(){this.timer=e0(this.timer),this.runs.clear(),this.owed=[],this.hits=[]}notice(t,l){for(let o of t.pets){let n=o.own?.secrets;if(!n)continue;let s=this.
had.get(o.id),r=s?n.filter(i=>!s.includes(i)):[];if((s?.length!==n.length||r.length)&&this.had.set(o.id,[...n]),r.length!==1)continue;let a={kind:"egg",id:r[0],by:o.id,run:{pet:o,open:!1}};
this.news.add(En(a)),this.hits.push({on:a,t:l})}}plan(t,l,o){let n=En(t),s=!this.shot.has(n)&&!this.pictured(t),r=t.kind==="egg"?!this.shot.has(n)&&(!this.known(t.by,t.id)||this.news.
has(n)):s&&zf.includes(t.id),a=s?1:Ef[t.kind],i=!jr.includes(t.id)&&(r||!o&&this.rested&&this.dice()<a);return{...t,on:t,key:n,first:r&&!jr.includes(t.id),at:i?l+Ir[0]+this.dice()*
(Ir[1]-Ir[0]):0}}step(){let t=this.world();if(!t||t.empty||t.still)return;let l=this.clock(),o=this.hush();if(this.notice(t,l),!this.on()){this.runs.clear(),this.owed=[],this.hits=
[];return}let n=Xt(t);for(let s of n)this.runs.has(s.run)||this.runs.set(s.run,this.plan(s,l,o));for(let[s,r]of this.runs){let a=r.who&&!r.pressed&&!(r.who.scene?.open&&r.who.scene.
unseen);if(n.some(i=>i.run===s)){if(a&&Object.assign(r,{who:null,taken:!1,at:l}),!r.at||l<=r.at||o||(r.at=0,this.send(t,r.on,r)))continue;this.out(t,s.pet)||this.bird&&r.first?r.at=
l+500:this.fly(t,r.on,r);continue}if(this.runs.delete(s),r.shots=xn(this.list(),s),(r.first||a)&&!Sn(r.on)&&this.owed.push({...r,r,over:l,shots:r.shots}),!o)if(r.id==="photo"){let i=t.
pets.find(c=>c.id===r.by);this.show(r.by,r.on),i?.go(()=>this.stay(i),"moment")}else r.kind==="group"&&r.id!=="selfie"&&!r.taken&&this.rested&&this.dice()<vf&&this.together(t)}this.
hit(t,l),this.pay(t,l,o)}hit(t,l){this.hits=this.hits.filter(o=>{let{on:n}=o,s=En(n),r=n.run.pet;return this.shot.has(s)||[...this.runs.values(),...this.owed].some(a=>a.key===s)?!1:
(!o.shots&&l-o.t>=1e3&&(o.shots=this.list().filter(a=>a.t>o.t-1500).map(a=>({...a,on:n}))),l-o.t<_f||["held","drop","thrown"].includes(r.busy)?!0:(this.owed.push({on:n,key:s,r:{},over:l,
shots:o.shots||[]}),!1))})}pay(t,l,o){this.owed=this.owed.filter(n=>{let{r:s}=n,r=n.on.run.pet;return s.done||s.shows||this.shot.has(n.key)||!n.shots.length?!!s.shows&&!s.done:s.flies||
s.who?.scene?.open&&s.who.scene.unseen?!0:o||t.gone||l-n.over>Nf||!this.flown(t)?(this.show(uo,n.on,{shots:n.shots,r:s,quiet:!0}),!0):(!this.bird&&!this.waits&&!this.asking()&&!this.
out(t,r)&&this.fly(t,n.on,s,n.shots),!0)})}flown(t){return!!t.packs?.some(l=>l.id==="bruno")}async show(t,l,{not:o,last:n,shots:s,who:r,r:a={},quiet:i}={}){let c=this.clock();for(i||
(this.last=c),a.shows=this.waits=!0;!n&&!s&&l?.run.open&&this.clock()-c<If;)await new Promise(p=>C(p,200));this.waits=!1;let f=l?xn(this.list(),l.run):this.list(),h=(s||(a.shots?.length>
f.length?a.shots:f)).map(p=>p.on?.with?.includes(o)?{...p,on:{...p.on,with:p.on.with.filter(g=>g!==o)}}:p),u=l&&!jr.includes(l.id)&&En(l),q=!!u&&!this.shot.has(u)&&(a.first||this.news.
has(u));u&&this.shot.add(u);let m=await this.taken({by:t,shots:h,on:l,last:n,who:r,first:q,quiet:i});u&&m===null&&this.shot.delete(u),a.done=!0}async stay(t){for(t.loop(t.pack.states.
idle[0]);this.waits||this.asking();)await t.wait(250)}ready(t){return t.run.open?t.kind==="egg"?j1(this.list(),t):!Pi(t)||!!t.run.shown:!0}send(t,l,o={}){if(!l)return!1;let n=Wf(t,
l).map(f=>({p:f,at:us(f,l.run)})).filter(f=>f.at);if(!n.length)return!1;let s=l.run.pet.x,r=n.filter(f=>f.p.x<s==f.at.x<s),a=r.length?r:n,{p:i,at:c}=a[Math.floor(this.dice()*a.length)];
return Object.assign(o,{taken:!0,who:i}),i.go(async()=>{let f=i.scene=new Qn(i);f.unseen=!0;let h=()=>{o.pressed=!0,Sn(l)||this.show(i.id,l,{not:i.id,r:o})};await f._(ms(f,c,h,{scene:l.
run,ready:()=>this.ready(l)})),f.close(),await this.stay(i)},"play"),i}out(t,l){let{x0:o,x1:n}=l.view||{x0:-1/0,x1:1/0};return!!l.gone||l.root?.style.visibility==="hidden"||l.x<o||
l.x>n}async fly(t,l,o={},n){if(!l||this.bird)return;let s=l.run.pet;if(!this.flown(t))return;o.flies=!0;let r=this.bird=new $n(t,this.top),a=this.clock(),i=n||[],c=()=>{if(Sn(l))return!l.
run.open;let f=xn(this.list(),l.run);return f.length>=i.length&&(i=f),!l.run.open||this.clock()-a>jf};try{let f=()=>{let h=(l.run.open?l.run.key?.who||Ri(t,l):[s]).filter(u=>!this.
out(t,u));return h.length?h.reduce((u,q)=>u+q.x,0)/h.length:null};if(await r.come(s,Ri(t,l),f),n?await r.click():l.run.open&&(await r.click(()=>this.ready(l),()=>!Sn(l)),await r.over(
0,c)),i.length&&this.on()){t.pets.some(m=>!m.gone&&Math.abs(m.x-r.x)<m.half+16*t.unit)||await r.land(s.gone||s.air||s.roof||s.side?s.ground.y:s.y);let u=this.clock(),q=u;await r.over(
0,()=>{let m=this.clock();return s.bubble&&!s.bubble.cloud&&(q=m),m-q>600||m-u>Tf}),this.show(uo,l,{shots:i,who:()=>r,r:o}),await r.over(0,()=>!this.waits&&!this.asking())}await r.
leave()}catch{}finally{r.gone(),this.bird=null,o.flies=!1}}together(t){let l=t.pets.find(o=>o.pack.anims.selfie&&!o.busy&&!o.asleep&&!o.air&&!o.roof&&!o.gone);return l?(l.go(async()=>{
let o=l.scene=new Qn(l),n=o.invite();n.length&&(o.name="selfie",await o._(ds(o,n,()=>this.show(l.id,qi(t),{last:!0}))),o.close(),await this.stay(l))},"moment"),l):!1}};function Li(e,t=""){let l=0,o=0,n=[];return{get length(){return n.length},send(s){let r=[];for(let a=0;a<s.length||!a;){let i=e;for(;i>1&&JSON.stringify(s.slice(a,a+i)).length>e;)i=
Math.floor(i*.8);r.push(s.slice(a,a+i)),a+=i}o++,n.push(...r.map((a,i)=>({piece:[++l,`${t}${o}`,i,r.length,a],at:-1/0})))},next(s,r=3){let a=n.slice(0,r).find(i=>s-i.at>2500);return a&&
(a.at=s),a?.piece},get first(){return n[0]?.piece},got(s){n=n.filter(r=>!s.includes(r.piece[0]))},clear(){n=[]}}}function Di(){let e=new Map,t=[];return{get seen(){return t},take([
l,o,n,s,r]){if(t.includes(l))return null;t=[...t,l].slice(-24);let a=e.get(o)||[];return a[n]=r,e.set(o,a),Object.keys(a).length<s?null:(e.delete(o),a.join(""))}}}var Ci=(e,t="")=>`${JSON.
stringify(e)}
${t}`,Fi=e=>{let t=e.indexOf(`
`);return[JSON.parse(e.slice(0,t)),e.slice(t+1)]};var Pf=8e4;function rp({store:e,t,changed:l,wake:o}){let n=Math.random().toString(36).slice(2,8),s=Li(Pf,`${n}-`),r=Di(),a=new Map,i=0,c=[],f=c,h=0,u=!1,q={w:700,h:560,cw:8,ch:20},
m=(z,R)=>{s.send(Ci({run:n,...z},R)),o()},p=(z,R)=>new Promise((V,c0)=>{a.set(++i,[V,c0]),m({re:i,...z},R)}),g=new Map,y=x1({async get(z){let R=Nr(z),[{none:V,version:c0},H]=await p(
{do:"get",name:R});return Tr.test(R)||g.set(R,c0),V?null:{json:async()=>JSON.parse(H)}},async put(z,R){let V=Nr(z),[{stale:c0,version:H}]=await p({do:"put",name:V,version:Tr.test(V)?
void 0:g.get(V)},R);if(c0)throw Object.assign(new Error("somebody else wrote it"),{stale:c0});Tr.test(V)||g.set(V,H)},del:z=>p({do:"del",name:Nr(z)}),names:async()=>(await p({do:"n\
ames"}))[0].names},{film:u1,locks:null}),O={...y,book:()=>y.book().then(z=>(u=!0,l(),z),()=>null),async store({cuts:z,ms:R,still:V,poses:c0,dark:H,on:D0,...L0}){let ae=()=>new Promise(
te=>C(te));return u&&y.store({...L0,film:await f1({cuts:z,ms:R,still:V,poses:c0,dark:H,on:D0},ae)})},film:async z=>h1((await y.film(z)).film),async save(z,R){let V=z[0]===71?".gif":
".png",[{called:c0}]=await p({do:"save",name:R.endsWith(V)?R:R+V},ls(z));return`Downloads/${c0}`}},A=new Mn(()=>e.world),x=Ii({React:null,store:e,desktop:O,moments:A,shares:!1,stills:!0,
copies:!1,later:_i,cached:3,t,room:()=>({w:q.w,h:q.h}),changed:l}),_=0,v="",j=Ni({album:x,words:t,async show(z){let R=++_;if(!z)return v="",m({page:null});let{picture:V,w:c0,h:H,spots:D0,
name:L0,note:ae,says:te,turns:ce}=z,X0=Math.max(1,Math.min(255,Math.ceil(c0/q.cw))),he=Math.max(1,Math.min(255,Math.ceil(H/q.ch))),qe=Ao(ve=>C(ve)),ie=V.width/c0,J0=Math.max(V.width,
Math.round(X0*q.cw*ie)),Ke=Math.max(V.height,Math.round(he*q.ch*ie)),bt=new Uint32Array(J0*Ke);for(let ve=0;ve<V.height;ve++)bt.set(V.px.subarray(ve*V.width,(ve+1)*V.width),ve*J0);
await qe();let Ye=ls(await Wi({width:J0,height:Ke,px:bt},qe));if(R!==_)return;let Re=Ye===v;v=Ye;let zt=({x:ve,y:Mt,w:po,h:qt,...Zt})=>({...Zt,x:Math.round(ve),y:Math.round(Mt),w:Math.
round(po),h:Math.round(qt)});return m({page:{columns:X0,rows:he,w:c0,h:H,spots:D0.map(zt),name:L0?.text,note:ae&&[ae.day,ae.text],says:te,turns:ce},same:Re},Re?"":Ye)}}),P=new vn({
world:()=>u?e.world:null,list:()=>A.list,on:()=>e.settings.photos,hush:()=>x.open,known:(z,R)=>!!e.save.pets?.[z]?.secrets?.includes(R),pictured:z=>x.pictured(z),taken:z=>x.shoot(z).
catch(R=>(console.error(R),null)),asking:()=>!1,missed:()=>0});A.start(),P.start();let U=mi({store:e,t,days:()=>x.days,write:x.writeDay}),G={open(z){q={...q,...z},v="",x.refresh().
catch(()=>{}),x.show()},room(z){q={...q,...z},x.fit()},close:()=>x.close(),press:z=>j.press(z),step:z=>j.step(z),rename:z=>j.rename(z),write(z,R,V){j.write(z,R),V&&j.draw()},keep(){
x.keep()||m({page:null,nobody:!0})}};return{get menu(){return u?{news:x.news}:void 0},ask:(z,...R)=>G[z]?.(...R),hear({got:z,down:R},V){if(z&&s.got(z),!R)return;if(c.includes(R[0])){
V-h>1e3&&(f=null);return}c=[...c,R[0]].slice(-8),o();let c0=r.take(R);if(c0===null)return;let[H,D0]=Fi(c0);if(H.run!==n)return;let[L0,ae]=a.get(H.re)||[];a.delete(H.re),H.error?ae?.(
new Error(H.error)):L0?.([H,D0])},next(z){let R=s.next(z);return!R&&!(f!==c)?null:(f=c,h=z,{piece:R,got:c})},refresh:()=>x.refresh().catch(()=>{}),album:x,photographer:P,moments:A,
diary:U}}var Tr=/^[0-9a-f]{12}$/,Nr=e=>e.replace(/^book\/|\.json$/g,"");export{rp as createBook};
