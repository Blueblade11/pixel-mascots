/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
import{$ as ws,A as hs,C as us,F as ds,K as Hl,O as ms,R as j1,S as hl,T as T1,U as It,V as Ht,W as N1,X as _1,Y as Lo,Z as D1,_ as ps,ba as Gl,ca as z1,da as W1,e as as,f as m0,fa as gs,
g as I1,ga as P1,h as Bl,i as is,j as Fl,ja as L1,k as cs,ka as C1,l as vt,qa as ks,ra as ys,sa as H1,ta as G1,ua as U1,v as fs,va as bs,w as qs}from"./shared.js";import{
D as C,E as K,F as H,H as oe,V as R1,X as Ul,Y as ul,Z as Co,a as ql,b as S1,ca as B1,e as rs,f as A1,fa as F1,g as E1,h as Cl,ia as wt,k as v1,l as L,m as V,n as G,o as J,p as X,q as Q,
t as ee,u as te,w as U,x as le,y as Z}from"./scenes.js";var Kl=/^[0-9a-f]{12}$/,Ms=/^\d{4}-\d\d-\d\d$/,J1=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,qc=["everyday","season","together","egg"],hc=["card","photo","postcard","airmail"],uc=/^(room:)?[a-z]{2,20}$/,
dc=["as","back","fresh","diary","waits","pic","name","clothes","box","wears","was"],mc=/^[\w:+-]{1,200}$/,pc=["egg","heart","time","star"],k0=(e,t=80)=>typeof e=="string"?e.slice(0,
t):"",E0=(e,t,l)=>Number.isFinite(e)?Math.min(l,Math.max(t,Math.round(e))):t,Gt=(e,t,l)=>Array.isArray(e)?e.slice(0,t).map(l):[],K1=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):
0,Y1=e=>Array.isArray(e)&&e.length===4&&e.map(t=>E0(t,0,300)),wc=e=>Object.fromEntries(Object.entries(e&&typeof e=="object"?e:{}).filter(([t,l])=>t.length<=60&&t!=="__proto__"&&typeof l==
"string"&&mc.test(l)).slice(0,20));function Fo(e){if(!e||typeof e!="object"||!Kl.test(e.id)||!qc.includes(e.kind)||!Number.isFinite(e.at)||!Number.isFinite(new Date(e.at).getTime())||
!Array.isArray(e.box)||e.box.length!==4)return null;let t=Gt(e.who,20,n=>k0(n,60)).filter(Boolean);if(!t.length)return null;let l=wc(e.clothes),o=Y1(e.was?.box);return{id:e.id,at:e.
at,kind:e.kind,of:k0(e.of),by:k0(e.by,60)||t[0],who:t,name:k0(e.name)||"…",names:Gt(e.names,20,n=>k0(n,40)),wears:k0(e.wears,120),said:k0(e.said,160),nr:Array.isArray(e.nr)?[E0(e.
nr[0],0,999),E0(e.nr[1],0,999)]:null,box:Y1(e.box),ground:E0(e.ground,0,400),...typeof e.stage?.scene=="string"&&/^[a-z]{1,30}$/.test(e.stage.scene)&&{stage:{scene:e.stage.scene,x:E0(
e.stage.x,0,400),flip:e.stage.flip===!0}},as:hc.includes(e.as)?e.as:"card",...typeof e.back=="string"&&uc.test(e.back)&&{back:e.back},fresh:e.fresh===!0,...e.diary===!0&&{diary:!0},
...e.first===!0&&{first:!0},...e.waits===!0&&{waits:!0},...e.story>0&&{story:E0(e.story,1,20)},...e.taker&&{taker:k0(e.taker,60)},...Object.keys(l).length&&o&&{clothes:l,was:{box:o,
wears:k0(e.was.wears,120)}},...Number.isFinite(e.pic)&&{pic:E0(e.pic,0,239)}}}function X1(e){let t=Gt(e?.cuts,240,o=>o);if(!t.length||!t.every(o=>typeof o=="string"&&o.length<4e5&&
J1.test(o)))return null;let l=Oc(e.poses,t.length);return{cuts:t,ms:t.map((o,n)=>E0(e.ms?.[n],20,2e3)),still:E0(e.still,0,t.length-1),...Array.isArray(e.on)&&{on:t.map((o,n)=>K1(e.
on[n]??1))},...Array.isArray(e.dark)&&{dark:t.map((o,n)=>K1(e.dark[n]))},...l&&{poses:l},...gc(e.sound)&&{sound:e.sound}}}function gc(e){let t=(l,o)=>typeof l=="string"&&l.length<=
o&&/^[A-Za-z0-9+/]*={0,2}$/.test(l);return!!e&&["aac","opus"].includes(e.kind)&&[e.from,e.rate,e.channels,e.step].every(Number.isInteger)&&e.from>=0&&e.channels>0&&e.channels<3&&t(
e.about,400)&&t(e.data,6e6)&&Array.isArray(e.sizes)&&e.sizes.length>0&&e.sizes.length<2e4&&e.sizes.every(l=>Number.isInteger(l)&&l>0)&&e.sizes.reduce((l,o)=>l+o,0)<=e.data.length*3/
4&&Object.keys(e).length===8}var kc=400,yc=3e3,bc=12e6,Bo=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite),V1=e=>Number.isFinite(e)?Math.min(4e3,Math.max(0,e)):1,Z1=(e,t=0)=>Number.
isFinite(e)||typeof e=="boolean"||typeof e=="string"&&e.length<=80||t<4&&!!e&&typeof e=="object"&&Object.keys(e).length<=40&&Object.values(e).every(l=>Z1(l,t+1)),Mc=e=>{if(!e||typeof e!=
"object"||!Z1(e))return null;let t=(l,o=40)=>Array.isArray(l)&&l.length>0&&l.length<=o&&l.every(Array.isArray);return e.shade&&(!t(e.shade.stops)||!["linear","radial","conic"].includes(
e.shade.kind))||e.shade?.head!==void 0&&typeof e.shade.head!="string"||e.cut&&!t(e.cut)||e.edge&&!Array.isArray(e.edge)||e.shadows&&!(Array.isArray(e.shadows)&&e.shadows.every(l=>Array.
isArray(l?.at)))?null:Object.fromEntries(["colour","shade","cut","round","edge","shadows","light"].filter(l=>l in e).map(l=>[l,e[l]]))};function xc(e,t){if(!e||typeof e!="object"||
!Bo(e.m,6))return null;let l={m:e.m,...Bo(e.clip,4)&&{clip:e.clip},...Bo(e.within,4)&&{within:e.within},...Number.isFinite(e.fade)&&{fade:Math.min(1,Math.max(0,e.fade))}};if(typeof e.
pet=="string"){let[n,s,r]=Array.isArray(e.shown)?e.shown:[];return typeof n!="string"||!Number.isFinite(s)||!r||typeof r!="object"||Array.isArray(r)?null:{pet:k0(e.pet,60),shown:[n,
s,r],wears:Gt(e.wears,2,a=>typeof a=="string"?k0(a,200):null),...l}}if(Number.isInteger(e.thing))return e.thing>=0&&e.thing<t?{thing:e.thing,...l}:null;if(e.look){let n=Mc(e.look);
return n&&{look:n,wide:V1(e.wide),tall:V1(e.tall),...l}}if(typeof e.colour!="string")return null;let o=k0(e.colour,60);return typeof e.text=="string"?{text:k0(e.text),colour:o,size:Number.
isFinite(e.size)?Math.min(200,Math.max(1,e.size)):9,...Bo(e.mid,2)&&{mid:e.mid},...l}:{colour:o,wide:E0(e.wide,1,600),tall:E0(e.tall,1,600),...l}}function Oc(e,t){if(!e||!Array.isArray(
e.things)||!Array.isArray(e.frames)||e.frames.length!==t)return null;let{things:l}=e;if(l.length>yc||!l.every(s=>typeof s=="string"&&s.length<4e5&&J1.test(s)))return null;let o=e.frames.
map(s=>Array.isArray(s)&&s.length<=kc?s.map(r=>xc(r,l.length)):[null]);if(o.some(s=>s.includes(null)))return null;let n={things:l,frames:o};return JSON.stringify(n).length<bc?n:null}
var Ho=e=>Object.fromEntries(Object.entries(e&&typeof e=="object"?e:{}).filter(([t])=>Ms.test(t)).slice(-4e3).map(([t,l])=>[t,{note:k0(l?.note,400),minutes:E0(l?.minutes,0,1440),lines:Gt(
l?.lines,12,o=>[pc.includes(o?.[0])?o[0]:"star",k0(o?.[1],90)]).filter(o=>o[1]),...l?.together>0&&{together:E0(l.together,0,1440)},...l?.eggs>0&&{eggs:E0(l.eggs,0,9999)},...l?.scenes>
0&&{scenes:E0(l.scenes,0,9999)},...Array.isArray(l?.wear)&&l.wear.length&&{wear:Gt(l.wear,40,o=>[k0(o?.[0],60),k0(o?.[1],60)]).filter(o=>o[0]&&o[1])},...Kl.test(l?.lead)&&{lead:l.lead},
...l?.read===!0&&{read:!0}}]).filter(([,t])=>t.minutes||Object.values(t).some(l=>l?.length||l===!0||l>0))),xs=e=>$c(Gt(e,1/0,Fo).filter(Boolean)),$c=e=>[...new Map(e.map(t=>[t.id,t])).
values()].slice(-1e3),Q1=(e,t)=>Fo({...e,...Object.fromEntries(dc.filter(l=>t[l]!==void 0&&(t[l]!==""||l==="wears")).map(l=>[l,t[l]]))}),ea=(e,t,l)=>Ho({...e,[t]:{...e[t],...l}}),ta=(e,t)=>e.
waits&&!e.first&&t-e.at>6048e5;var Ac=6;function la(e,{now:t=Date.now,film:l=X1,locks:o=globalThis.navigator?.locks}={}){let n=d=>`book/${d}.json`,s=async(d,f)=>{let u=await e.get(n(d));return u?u.json().catch(()=>f):
null},r=(d,f)=>e.put(n(d),JSON.stringify(f)),a=async()=>{let d=await s("moments",!1);if(d!==!1)return xs(d);let f=[];for(let u of await e.names())Kl.test(u)&&f.push(await s(u));return xs(
f).sort((u,p)=>u.at-p.at)},i=Promise.resolve(),c=d=>{let f=async(p=1)=>{try{return await d()}catch(y){if(!y?.stale||p===Ac)throw y;return f(p+1)}},u=i.then(()=>o?o.request("pixel-m\
ascots-book",()=>f()):f());return i=u.catch(p=>console.error("Pixel Mascots:",p)),u},q={async add(d){let f=Fo(d),u=l(d),p=await a();return!f||!u||p.length>=1e3||p.some(y=>y.id===f.
id)?!1:(await r(f.id,{...f,...u}),await r("moments",[...p,f]),!0)},async change(d,f){let u=await a();u.some(p=>p.id===d)&&await r("moments",u.map(p=>p.id===d?Q1(p,f):p))},async remove(d){
let f=await a();f.some(u=>u.id===d)&&(await r("moments",f.filter(u=>u.id!==d)),await e.del(n(d)))},async day(d,f){Ms.test(d)&&await r("days",ea(Ho(await s("days")),d,f))}},h=!1;return{
book:()=>c(async()=>{let d=await a(),f=h?[]:d.filter(u=>ta(u,t()));if(h=!0,f.length){await r("moments",d=d.filter(u=>!f.includes(u)));for(let u of f)await e.del(n(u.id))}return{moments:d,
days:Ho(await s("days"))}}),async film(d){let f=Kl.test(d)&&l(await s(d));if(!f)throw new Error("not here");return f},store:d=>c(()=>q.add(d)).then(f=>f,()=>!1),say:(d,f,...u)=>void c(
()=>q[f](...u)).catch(()=>{})}}var Go=65521,oa=32768;async function na({width:e,height:t,px:l},o=async()=>{}){let n=new S1(65536),s=1+e*4,r=new Map,a=1,i=0,c=(u,p)=>{for(;u>0;){let y=Math.min(258,u);u-y&&u-y<3&&
(y-=3),n.again(y,p),u-=y,n.full&&n.part()}},q=0,h=0,d=s<=oa;for(let u=0;u<t;u++){let p=u*e,y=p+e,b=d&&u>0;for(let g=p;b&&g<y;g++)b=l[g]===l[g-e];if(b)c(s,s);else{n.byte(0),q=h=0;for(let g=p;g<
y;){let k=l[g],M=1;for(;g+M<y&&l[g+M]===k;)M++;let[x,A,v,j]=[k&255,k>>>8&255,k>>>16&255,k>>>24],D=x+A+v+j;h+=4*M*q+2*M*(M-1)*D+M*(4*x+3*A+2*v+j),q+=M*D,g+=M}q%=Go,h%=Go;for(let g=p;g<
y;){let k=l[g],M=u*s+1+(g-p)*4,x=0;if(u&&d)for(;g+x<y&&l[g+x]===l[g+x-e];)x++;if(x)c(x*4,s),r.set(l[g+x-1],M+(x-1)*4);else{let A=r.get(k);if(A!==void 0&&M-A<=oa)n.again(4,M-A);else
for(let v of[0,8,16,24])n.byte(k>>>v&255);for(x=1;g+x<y&&l[g+x]===k;)x++;x>1&&c((x-1)*4,4),r.set(k,M+(x-1)*4)}g+=x,n.full&&n.part()}}i=(i+s*a+h)%Go,a=(a+q)%Go,u&15||await o()}let f=n.
end((i<<16|a)>>>0);return await o(),A1([E1(e,t,6),rs("IDAT",f),rs("IEND",new Uint8Array)])}var fa={k:"#2a1a22",a:"#4a4560",b:"#6b6588",c:"#8d87ab",l:"#9fdcff",w:"#ffffff",r:"#ff5f6d",o:"#a06a3a",p:"#c08a4e"},qa=["..krrk..kkk....",".kkkkkkkkwwk...","kccccccckkkkk..","kbbb\
bbbbkaaakk.","kbbkkbbbkaaklk.","kbbkkbbbkaakwk.","kbbbbbbbkaaklk.","kaaaaaaakaaakk.","kkkkkkkkkkkkk.."],Ec=[".....kok.......",".....kok.......","....kopok......","....kokok......",
"...kok.kok.....","...kok.kok.....","..kok...kok....","..kok...kok....",".kok.....kok...",".kok.....kok...","kok.......kok..","kkk.......kkk.."],vc=["kkkkkkkkkkkkkkk","keeeeeekeeee\
eek","kdddddekdddddek","kfffffdkfffffdk","kkkkkkkkkkkkkkk"],ha={k:"#3a1c1c",e:"#e08a6a",d:"#c76a4c",f:"#a65238"},sa=Ht(fa,...qa,...Ec),ra=Ht(fa,...qa),Yl=Ht(ha,...vc),Ic=Ht(ha,".kk\
k.","keeek","kdddk","kkkkk"),jc=Ht({w:"#ffffff",y:"#ffe168"},"..y..","..w..","ywwwy","..w..","..y.."),Tc=Ht({k:"#17131c",g:"#4a4560",s:"#9fdcff",w:"#ffffff"},".kkkk.","kggwgk","kgg\
ggk","kggggk","kggggk","kggggk",".kkkk."),Nc=(e,t)=>t>0?e:{...e,px:e.px.map((l,o)=>e.px[Math.floor(o/e.w)*e.w+e.w-1-o%e.w])},aa={gus:["honk",9],moby:["squirt",22],nimbo:["photo",39]},
_c={gus:44,moby:48,cobble:46,bruno:46,nook:36,nimbo:0,rollo:50,brick:34,noodle:44},ia={cobble:-1},Dc=34,ca=[34,15],zc=async(e,t,l,o)=>{let n=e.pet,s=e.play(t);await e._(It(n,()=>n.
player.id===t&&n.player.f>=l,6e3)),o(),await s},Wc={async bruno(e,t,l){let o=e.u,n=D1(e,e.pet);await n.to([t.x,t.y-9*o],600,16),await e.wait(120),await n.to([t.x,t.y+o],90,0),l(),await e.
wait(450),await n.back()},async cobble(e,t,l){let o=e.pet,n=e.u,s=e.play("cast");await e._(It(o,()=>o.player.id==="cast"&&o.player.f>=25,6e3));let r=o.x+o.dir*58*o.cell,a=o.y-46*o.
cell,i=e.prop(jc,r,a,"pxm-front");await e.carry(260,c=>i.at(m0(r,t.x,c),m0(a,t.y+2*n,c*c))),i.away(0),l(),await s},async nook(e,t,l){let o=e.pet;e.play("switch"),await e._(It(o,()=>o.
player.id==="switch"&&o.player.f>=10,6e3)),l(),await e._(It(o,()=>o.player.id!=="switch"||o.player.f>=23,3e3))},async noodle(e,t,l){let o=e.pet;o.act("take",{rate:1.2,item:hl(o.pack,
"nothing")}),await e.wait(420);let n=0,s=()=>[o.x+o.dir*15*o.cell,o.y-15*o.cell];for(let[r,a]of[["#17131f",3],["#ff9cf9",1]])e.line(r,a*e.u,()=>{if(n<=0)return null;let[i,c]=s();return[
i,c,m0(i,t.x,n),m0(c,t.y,n)]},o);await e.carry(380,r=>n=r),l(),await e.wait(260),await e.carry(320,r=>n=1-r),n=-1},async brick(e,t,l){let o=e.pet,n=e.u,[s,r]=[t.x-o.dir*14*n,o.y-6*
n],a=e.prop(Ic,s,r,"pxm-front");o.act("give",{rate:1.6,item:hl(o.pack,"nothing")}),await e.carry(420,i=>a.at(m0(s,t.x,i),m0(r,t.y+n,i)-22*n*Math.sin(Math.PI*i))),l(),await e.wait(500),
await e.carry(260,i=>a.at(t.x-o.dir*8*n*i,m0(t.y+n,e.ground.y+n,i*i))),a.down(200)},async rollo(e,t,l){let o=e.pet,n=o.pack.tongue;o.loop(n.open),await e.wait(420);let s=0;e.line(n.
colour,3*e.u,()=>{if(s<0)return null;let r=o.x+o.dir*n.at[0]*o.cell,a=o.y-n.at[1]*o.cell;return[r,a,m0(r,t.x,s),m0(a,t.y,s)]},o),await e.carry(150,r=>s=r),l(),await e.wait(90),await e.
carry(260,r=>s=1-r),s=-1}},Rc=async(e,t,l)=>{let o=e.pet;L(()=>e.open&&l(),420),await e._(o.act("take",{rate:1.3,item:o.pack.hands&&hl(o.pack,"nothing")}))};function Pc(e,t){let[l,
o]=j1(e,t),{left:n,bottom:s}=e.world.layer.getBoundingClientRect(),r=e.u,a=e.ground.y+s-e.h;for(let i of e.parts){let c=i.getBoundingClientRect();c.width<6*r||c.width>160*r||c.bottom<
a-12*r||c.right<n+l-90*r||c.left>n+o+90*r||(l=Math.min(l,c.left-n),o=Math.max(o,c.right-n))}return[l,o]}function Os(e,t){let l=Pc(t,e.world.pets);return Number.isFinite(l[0])?ua(e,
l):null}function ua(e,t){let l=e.world.unit,[o,n]=e.range(),s=(_c[e.pack.id]??30)*l,r=e.pack.id==="nimbo";return[-1,1].map(a=>{let i=a<0?t[0]:t[1],c=i+a*(r?Dc:17)*l;return{x:c+a*s,
d:-a,at:c}}).filter(a=>a.x>=o&&a.x<=n&&(!ia[e.pack.id]||ia[e.pack.id]===a.d)).sort((a,i)=>Math.abs(a.x-e.x)-Math.abs(i.x-e.x))[0]||null}async function $s(e,t,l,{scene:o,ready:n=()=>!0}={}){
for(let s=0;t&&e.open;s++){if(await Lc(e,t,l,n,s<2&&o))return;t=Os(e.pet,o)}}async function Lc(e,{x:t,d:l,at:o},n,s,r){let a=e.pet,{id:i}=a.pack,c=e.u,q=i==="brick",h=i==="nimbo";await e.
walk(t,"run"),a.dir=l,a.loop(a.pick("quiet"));let d=[],f=(x,A)=>{let v=e.prop(Nc(x,l),o,e.ground.y+c-A*c,"pxm-stands pxm-snap");return d.push(v),v},u=sa.h;if(q){u=Yl.h*2+ra.h;for(let[
x,A]of[Yl,Yl,ra].entries()){let v=e.ground.y+c-x*(Yl.h-1)*c,j=f(A,x*(Yl.h-1)),D=12*c;a.act("give",{rate:1.6,item:a.pack.hands&&hl(a.pack,"nothing")}),await e.carry(260,R=>{j.at(o-l*
D*(1-R),m0(e.ground.y-6*c,v,R)-9*c*Math.sin(Math.PI*R))}),j.at(o,v),e.sound("tick",{loud:.4}),await e.wait(140)}}else h||await f(sa,0).up(380);let p={x:o-l*4*c,y:e.ground.y+c-(u-1)*
c},y=!1,b=()=>{y||!e.open||(y=!0,e.sound("camera"),h?Lo(e,a.x+l*ca[0]*a.cell,a.y-ca[1]*a.cell):Lo(e,o+l*8*c,p.y+4*c),n())},g=async()=>{await e.wait(300),await e.all(d.reverse().map(
(x,A)=>e.wait(A*90).then(()=>x.down(300))))},k=()=>{let x=r?.open?r.key?.who||[r.pet,...e.world.pets.filter(A=>A.part===r)]:[];return x.length>0&&(x.reduce((A,v)=>A+v.x,0)/x.length-
o)*l<0};if(await e._(It(a,s,12e4)),k()&&(await e._(It(a,()=>!k(),1500)),k()))return g();let M=Wc[i]||(aa[i]?(x,A,v)=>zc(x,...aa[i],v):Rc);return await e.wait(200),await M(e,p,b),b(),
a.loop(a.pick("quiet")),await g(),!0}async function Ss(e,t,l,o=!1){let n=e.pet,s=n.pack.anims.selfie;if(o||await e.gather(t,0),e.each(t,a=>{a.dir=Math.sign(n.x-a.x)||1,a.loop(a.pick(
"party"))}),await e.wait(500),!s)return Cc(e,l);let r=e.play("selfie");await e._(It(n,()=>n.player.id==="selfie"&&n.player.f>=n.pack.intro("selfie")+43,9e3)),l(),await r}async function Cc(e,t){
let l=e.pet;await e._(l.act("take",{rate:1.6,item:l.pack.hands&&hl(l.pack,"phone for a selfie",Tc)})),await e.wait(500);let[o,n]=T1(l);e.sound("camera"),Lo(e,o,n-3*l.cell),t(),await e.
wait(700)}var dl=["hello","happy","sad","scared","yawn","hm","laugh","angry","effort","call"],Uo=[[0,1],[.6,.7],[1,0]],x0=[[0,.3],[.2,1],[.7,.7],[1,0]],at=(e,t,l,o,n,{loud:s=.65,echo:r,ring:a=0}={})=>({
name:e,about:t,tone:l,sing:(i,c,q)=>o(i,0,Math.max(q,a),i.note(c),i.note(c),{env:i.sung(q),sung:!0}),make:Object.fromEntries(dl.map(i=>[i,c=>c.mix(n[i].map(([q,h,d,f={}])=>{let u=[
d].flat(),p=u.length<2?c.note(l+u[0]):u.map((y,b)=>[b/(u.length-1),c.note(l+y)]);return o(c,q,h,p,c.note(l+u[u.length>>1]),f)}),{loud:s,...r&&{echo:r}})]))}),Ko=(e,t,l,o,n,s=e.DOWN)=>e.
chip(t,l,o,{w:"noise",env:s,g:n}),Vl={robot:at("Robot","Clean beeps in small steps, every word a little code",72,(e,t,l,o,n,{env:s=Uo,g:r=1,sung:a})=>[e.chip(t,l,o,{duty:.25,env:s,
g:r}),a?[]:e.chip(t,.012,5200,{w:"metal",g:.3*r})],{hello:[[0,.08,0],[.1,.08,7],[.2,.17,12]],happy:[[0,.06,7],[.07,.06,12],[.14,.06,7],[.21,.06,12],[.28,.15,19]],sad:[[0,.16,3],[.19,
.16,-2],[.38,.36,-7]],scared:[[0,.05,17],[.06,.05,12],[.12,.05,17],[.18,.05,12],[.24,.05,18],[.3,.12,21]],yawn:[[0,.75,[-7,2,7,0,-12],{env:x0}],[.82,.07,-12]],hm:[[0,.09,-5],[.13,.17,
0]],laugh:[[0,.06,12],[.09,.06,9],[.18,.06,12],[.27,.06,9],[.36,.06,7],[.45,.11,4]],angry:[[0,.1,-10],[.13,.1,-10],[.26,.26,[-9,-15]]],effort:[[0,.32,[-12,-5,2],{env:x0}],[.36,.09,
12]],call:[[0,.13,12],[.18,.13,7],[.42,.13,12],[.6,.22,7]]},{loud:.55}),ghost:at("Ghost","A hollow wobble that floats up and down, with an echo",64,(e,t,l,o,n,{env:s=x0,vib:r=[6,.45],
g:a=1})=>[e.chip(t,l,o,{w:e.table(i=>Math.sin(6.2832*i)+.12*Math.sin(18.85*i)),vib:r,env:s,g:a}),Ko(e,t,l,Array.isArray(o)?o.map(([i,c])=>[i,c*5]):o*5,.05*a,s)],{hello:[[0,.6,[0,7,
4]]],happy:[[0,.24,[5,12]],[.22,.42,[9,17,14]]],sad:[[0,.95,[5,6,0,-4]]],scared:[[0,.55,[7,19,17],{vib:[13,1.1]}]],yawn:[[0,1.05,[-3,4,7,-5,-10]]],hm:[[0,.32,[-4,-5,-1],{vib:[5,.2]}]],
laugh:[[0,.17,[9,5]],[.19,.17,[11,6]],[.38,.17,[9,4]],[.57,.3,[7,0]]],angry:[[0,.7,[-5,2,-9],{vib:[9,.9]}]],effort:[[0,.42,[-7,-5,3],{vib:[8,.3]}],[.42,.2,[5,0]]],call:[[0,.32,[0,9]],
[.34,.75,[9,14,12,2]]]},{echo:[.19,.38],loud:.62}),kitten:at("Kitten","Small mews that open and close, and a chirp when it is glad",73,(e,t,l,o,n,{env:s=x0,g:r=1,shut:a,sung:i})=>[
e.chip(t,l,o,{w:e.TRI,env:s,vib:i?[5.5,.2]:[0,0],g:.9*r}),a?[]:e.chip(t+l*.15,l*.8,Array.isArray(o)?o.map(([c,q])=>[Math.max(0,(c-.15)/.8),q]):o,{w:e.throat(n,[[1150,420,1],[2600,700,
.55]],.4),vib:i?[5.5,.2]:[0,0],env:[[0,0],[.3,1],[.65,.7],[1,0]],g:.75*r})],{hello:[[0,.3,[0,6,1]]],happy:[[0,.09,[3,9],{shut:1}],[.1,.09,[5,11],{shut:1}],[.21,.26,[7,13,9]]],sad:[
[0,.62,[4,6,2,-5]]],scared:[[0,.1,[10,17]],[.1,.3,[17,19,12]]],yawn:[[0,.62,[-2,6,8,-4]],[.64,.12,[-3,-7],{shut:1,g:.6}]],hm:[[0,.22,[-5,-3,2],{shut:1}]],laugh:[[0,.08,[9,6]],[.11,
.08,[11,8]],[.22,.08,[9,6]],[.33,.08,[11,8]],[.44,.13,[8,3]]],angry:[[0,.16,[2,8]],[.17,.4,[8,5,-4]]],effort:[[0,.2,[-4,-1],{shut:1}],[.2,.18,[2,7,3]]],call:[[0,.26,[0,5,3]],[.32,.5,
[2,9,7,3]]]}),puppy:at("Puppy","Short yaps and little whines, always a bit too eager",62,(e,t,l,o,n,{env:s=Uo,g:r=1,sung:a,whine:i})=>[e.chip(t,l,o,{w:e.throat(n,[[720,260,1],[1500,
380,.7]],.4),env:i?x0:s,vib:a?[5,.15]:i?[7,.2]:[0,0],g:r}),a||i?[]:Ko(e,t,Math.min(l,.05),3e3,.4*r)],{hello:[[0,.09,[2,9,0]],[.16,.12,[4,12,2]]],happy:[[0,.07,[5,12,4]],[.11,.07,[5,
12,4]],[.22,.07,[7,14,6]],[.33,.12,[9,16,7]]],sad:[[0,.34,[14,16,10],{whine:1}],[.38,.42,[12,13,5],{whine:1}]],scared:[[0,.08,[12,20,14]],[.1,.34,[19,21,13],{whine:1}]],yawn:[[0,.7,
[4,14,17,6],{whine:1}],[.74,.07,[2,-3],{g:.6}]],hm:[[0,.24,[2,0,7],{whine:1}]],laugh:[[0,.05,[6,2],{g:.8}],[.09,.05,[8,4]],[.18,.05,[6,2],{g:.8}],[.27,.05,[8,4]],[.36,.05,[6,2],{g:.8}],
[.45,.09,[9,3]]],angry:[[0,.22,[-9,-7,-8],{g:.7}],[.26,.11,[-2,5,-4]],[.42,.13,[-1,6,-5]]],effort:[[0,.24,[-5,-3,3],{g:.7}],[.27,.08,[3,10,2]]],call:[[0,.1,[2,10,1]],[.15,.1,[2,10,
1]],[.42,.32,[5,13,11,3],{env:x0}]]}),frog:at("Frog","Round croaks in two halves, the second one always higher",50,(e,t,l,o,n,{env:s=Uo,g:r=1,sung:a})=>[e.chip(t,l,o,{w:e.throat(n,
[[430,150,1],[1250,260,.75]],.45),arp:a?[1]:[1,1.07],pace:2,env:s,vib:a?[5,.15]:[0,0],g:r}),e.chip(t,l,o,{w:e.TRI,env:s,g:.7*r})],{hello:[[0,.1,[0,5]],[.13,.15,[7,14]]],happy:[[0,.08,
[2,7]],[.1,.1,[9,16]],[.25,.08,[4,9]],[.35,.14,[11,19]]],sad:[[0,.26,[5,7,2]],[.3,.5,[3,4,-4],{env:x0}]],scared:[[0,.07,[12,20]],[.08,.07,[14,22]],[.17,.18,[16,24,19]]],yawn:[[0,.85,
[-2,7,11,0,-6],{env:x0}]],hm:[[0,.1,[0,-2]],[.13,.16,[0,4]]],laugh:[[0,.08,[7,12]],[.12,.08,[5,10]],[.24,.08,[7,12]],[.36,.08,[5,10]],[.48,.14,[3,8]]],angry:[[0,.14,[2,-3]],[.17,.34,
[6,7,-5]]],effort:[[0,.3,[-3,0,6],{env:x0}],[.32,.12,[12,19]]],call:[[0,.11,[0,5]],[.14,.2,[7,14]],[.48,.11,[0,5]],[.62,.3,[7,15,13]]]},{loud:.68}),monster:at("Little monster","Dee\
p grumbles from something that would like to be bigger",43,(e,t,l,o,n,{env:s=x0,g:r=1,sung:a})=>[e.chip(t,l,o,{w:e.throat(n,[[360,170,1],[820,260,.6]],.55),vib:a?[4.5,.15]:[11,.55],
env:s,g:r}),a?[]:Ko(e,t,l,Array.isArray(o)?o.map(([i,c])=>[i,c*9]):o*9,.16*r,s)],{hello:[[0,.2,[0,4]],[.22,.32,[7,9,2]]],happy:[[0,.13,[5,10]],[.15,.13,[7,12]],[.3,.34,[10,17,12]]],
sad:[[0,.8,[9,10,4,-1]]],scared:[[0,.12,[14,22]],[.13,.32,[22,24,15]]],yawn:[[0,1,[0,9,13,3,-4]]],hm:[[0,.36,[2,0,4]]],laugh:[[0,.13,[5,1]],[.17,.13,[7,3]],[.34,.13,[5,1]],[.51,.26,
[4,-3]]],angry:[[0,.75,[2,8,7,-4],{g:1.2}]],effort:[[0,.4,[-2,0,7]],[.42,.12,[5,0]]],call:[[0,.24,[2,9]],[.26,.62,[9,12,10,1]]]},{loud:.75}),slime:at("Slime","Wet little bubbles th\
at pop at the end of every word",60,(e,t,l,o,n,{env:s=Uo,g:r=1,sung:a})=>[e.chip(t,l,o,{w:e.table(i=>Math.sin(6.2832*i)+.35*Math.sin(12.566*i)),vib:a?[7,.3]:[16,.7],env:s,g:r}),e.chip(
t+l*.8,.045,[[0,n*1.5],[1,n*4]],{w:e.TRI,env:e.DOWN,g:(a?.25:.7)*r})],{hello:[[0,.12,[0,9]],[.18,.16,[4,14]]],happy:[[0,.08,[2,10]],[.12,.08,[5,13]],[.24,.08,[8,16]],[.36,.14,[11,21]]],
sad:[[0,.3,[7,3]],[.36,.44,[4,-7]]],scared:[[0,.06,[10,20]],[.08,.06,[12,22]],[.16,.06,[10,20]],[.24,.16,[14,26]]],yawn:[[0,.8,[-5,5,9,-9],{env:x0}]],hm:[[0,.24,[-2,-6,1]]],laugh:[
[0,.07,[12,7]],[.11,.07,[10,5]],[.22,.07,[12,7]],[.33,.07,[10,5]],[.44,.12,[7,14]]],angry:[[0,.13,[3,-8]],[.16,.13,[4,-7]],[.33,.28,[5,-12]]],effort:[[0,.36,[-10,-7,4],{env:x0}],[.42,
.08,[4,14]]],call:[[0,.2,[0,12]],[.3,.2,[0,12]],[.6,.32,[3,15,10]]]}),fairy:at("Fairy","Tiny bells, a word is a handful of them",79,(e,t,l,o,n,{env:s=e.FADE,g:r=1,sung:a})=>[e.chip(
t,a?l:Math.max(l,.22),o,{w:e.TRI,env:s,g:r}),e.chip(t,Math.min(l,.16),Array.isArray(o)?o.map(([i,c])=>[i,c*3]):o*3,{w:e.TRI,env:e.FADE,g:.32*r})],{hello:[[0,.2,0],[.09,.2,4],[.18,.36,
9]],happy:[[0,.16,0],[.06,.16,4],[.12,.16,7],[.18,.16,12],[.3,.16,9],[.36,.4,16]],sad:[[0,.3,5],[.2,.3,3],[.42,.5,-4]],scared:[[0,.1,12],[.05,.1,13],[.1,.1,12],[.15,.1,13],[.2,.1,15],
[.25,.26,[18,21]]],yawn:[[0,.7,[0,5,7,-5],{env:x0}],[.62,.3,-7,{g:.5}]],hm:[[0,.2,-3],[.14,.3,2]],laugh:[[0,.12,14],[.08,.12,11],[.16,.12,14],[.24,.12,9],[.32,.12,11],[.4,.28,7]],angry:[
[0,.14,-4],[.01,.14,2],[.16,.14,-4],[.17,.14,2],[.32,.3,[-5,-10]]],effort:[[0,.3,[-8,-5,2],{env:x0}],[.3,.12,7],[.36,.26,14]],call:[[0,.3,7],[.16,.34,12],[.44,.3,7],[.6,.44,12]]},{
echo:[.12,.3],loud:.55}),elder:at("Old one","Mumbles through a long beard, and has seen it all before",46,(e,t,l,o,n,{env:s=x0,g:r=1,sung:a,ah:i})=>e.chip(t,l,o,{w:e.throat(n,i?[[640,
170,1],[1080,220,.7]]:[[300,110,1],[2100,420,.22]],.5),vib:a?[5,.2]:[4,.2],env:s,g:r}),{hello:[[0,.16,[2,0]],[.18,.13,[3,5],{ah:1}],[.33,.34,[5,3,-2],{ah:1}]],happy:[[0,.16,[3,7],{
ah:1}],[.19,.12,[5,4]],[.33,.4,[7,12,7],{ah:1}]],sad:[[0,.3,[3,2]],[.34,.62,[4,0,-5],{ah:1}]],scared:[[0,.09,[7,10],{ah:1}],[.12,.09,[8,11],{ah:1}],[.24,.32,[12,17,14],{ah:1}]],yawn:[
[0,.8,[0,7,10,2,-5],{ah:1}],[.84,.24,[-3,-6]]],hm:[[0,.2,[0,-1]],[.24,.3,[2,5,1]]],laugh:[[0,.1,[7,4],{ah:1}],[.15,.1,[6,3],{ah:1}],[.3,.1,[5,2],{ah:1}],[.45,.24,[4,-2]]],angry:[[0,
.12,[4,3],{ah:1}],[.14,.1,[4,3]],[.26,.42,[7,9,-1],{ah:1}]],effort:[[0,.44,[-2,0,4]],[.46,.2,[5,-1],{ah:1}]],call:[[0,.24,[3,4]],[.27,.66,[9,10,6,4],{ah:1}]]},{loud:.75}),whistler:at(
"Whistler","Whistles instead of talking, and every word is a small tune",77,(e,t,l,o,n,{env:s=x0,g:r=1,sung:a})=>[e.chip(t,l,o,{w:e.table(i=>Math.sin(6.2832*i)),vib:l>.2||a?[6,.25]:
[0,0],env:s,g:r}),Ko(e,t,l,9e3,.05*r,s)],{hello:[[0,.14,[-2,0]],[.16,.3,[2,9,7]]],happy:[[0,.09,[0,4]],[.1,.09,[4,7]],[.2,.09,12],[.31,.32,[9,16,12]]],sad:[[0,.28,[4,3]],[.3,.6,[3,
2,-5]]],scared:[[0,.07,[9,14]],[.08,.07,[9,14]],[.16,.07,[9,14]],[.24,.24,[12,19]]],yawn:[[0,.9,[-5,2,7,2,-8]]],hm:[[0,.16,[-3,-5]],[.18,.2,[-3,2]]],laugh:[[0,.07,[12,9]],[.09,.07,
[9,7]],[.18,.07,[12,9]],[.27,.07,[9,7]],[.36,.2,[7,0]]],angry:[[0,.1,[5,0]],[.12,.1,[5,0]],[.25,.32,[7,8,-5]]],effort:[[0,.34,[-7,-5,0]],[.36,.14,[4,12]]],call:[[0,.3,[-5,7]],[.34,
.5,[7,0,12]]]},{loud:.55})};var Ts=1,wl={file:8*1024*1024,unpacked:24*1024*1024,files:40,side:8192,area:16e6,cell:128,frames:400,steps:400,deep:6},Zl={idle:"Standing there",quiet:"Standing there while you typ\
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
ebody took its thing",pour:"Pours water on somebody from above, for `soak`",block:"Stands in the way with its arms out, for `block`",snip:"Cuts or pulls a cable, for `unplug`"};var Is={hop:"Little jumps",nod:"Rocks from side to side",shake:"Trembles",squash:"Squashed and back",droop:"Sinks into itself",fall:"Falls over",getup:"Gets up from lying there",grow:"\
Swells up and back",lean:"Leans forward and back",spin:"Turns a somersault",duck:"Makes itself flat",doze:"Breathes slowly",munch:"Chews"},Bc=["gift","flower","egg","cookie","apple",
"heart","star","note","drop","snowball"],wa={step:"A foot comes down",patter:"Little feet, quickly",gallop:"A few heavy steps",hop:"Jumps off",boing:"Bounces",thump:"Something heav\
y lands",knock:"Knocks",pop:"Pops up or out",whoosh:"Something quick goes by",flap:"Wings",slide:"Slides or drops, whistling",gulp:"Swallows",slurp:"Drinks",tummy:"An empty stomach",
snore:"Asleep",giggle:"Giggles in its own voice",squeak:"Squeaks in its own voice",splash:"Water",drip:"One drop",bubbles:"Under water",waves:"The sea",wind:"Wind",rustle:"Leaves o\
r paper",page:"Turns a page",scribble:"Writes by hand",key:"One key",keys:"Typing",tick:"A clock",camera:"Takes a picture",bell:"A small bell",gong:"A large one",clink:"Glass",clang:"\
Metal",twinkle:"Something magic",coin:"A coin",levelup:"A new level",fanfare:"Ta-da, on trumpets",tada:"Look at that",lose:"Didn’t work",aww:"What a pity",crowd:"People cheer",boo:"\
People don’t",whistle:"Whistles after somebody",drum:"A few beats",drumroll:"What is it going to be?",crack:"Something breaks",crumble:"And falls apart",boom:"An explosion",fire:"\
Fire",crackle:"A small one",laser:"Pew",saber:"A sword made of light",ufo:"Not from here",engine:"An engine",whirr:"A small motor",horn:"A car",creak:"An old door",scrape:"Somethin\
g is pushed along",splat:"Something soft hits a wall",snow:"Steps in the snow",ice:"Skates",buzz:"A bee, humming",moo:"A cow",baa:"A sheep"},en=["heroic","funk","techno","surfrock",
"riff","waltz","ditty","west","lullaby","suspense","organ","strings","spy","march","monster","shanty","banana","disco","lofi","romance","savanna","montage","temple","bossa","news",
"musicbox","toccata","opera","desert","magicshow","chase","arcade","accordion","dojo","space","tiptoe","choir","island","ragtime","snowtune","showdown"],Fc={them:"Beside the other \
one","on-them":"On top of the other one","past-them":"On the other side of the other one",me:"Beside your mascot, for who: them","on-me":"On top of your mascot","past-me":"On the o\
ther side of your mascot",start:"Where it was at the beginning",left:"The left end",right:"The right end",middle:"The middle"},Ge=(e,t,l)=>void e.problems.push({at:t,text:l,level:"\
error"}),Ns=(e,t,l)=>void e.problems.push({at:t,text:l,level:"tip"}),h0=e=>{let t=JSON.stringify(e)??String(e);return t.length>40?t.slice(0,39)+"…":t},ga=e=>e.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g,
" ").trim(),I0=(e=80,t=1)=>({check:(l,o,n)=>{if(typeof l!="string")return Ge(n,o,`should be a text in quotes, not ${h0(l)}`);let s=ga(l);return s.length<t?Ge(n,o,"is empty"):(s.length>
e&&Ns(n,o,`is longer than ${e} letters, the rest is cut off`),s.slice(0,e))},schema:()=>({type:"string",maxLength:e}),says:`text, up to ${e} letters`}),p0=(e,t,l=!1)=>({check:(o,n,s)=>typeof o!=
"number"||!Number.isFinite(o)?Ge(s,n,`should be a number, not ${h0(o)}`):o<e||o>t?Ge(s,n,`is ${o}, but has to be from ${e} to ${t}`):l&&!Number.isInteger(o)?Ge(s,n,`is ${o}, but ha\
s to be a whole number`):o,schema:()=>({type:l?"integer":"number",minimum:e,maximum:t}),says:`${l?"whole number":"number"} from ${e} to ${t}`}),ze=(e,t)=>p0(e,t,!0),J0={check:(e,t,l)=>typeof e==
"boolean"?e:Ge(l,t,`should be true or false, not ${h0(e)}`),schema:()=>({type:"boolean"}),says:"true or false"},Jl={check:(e,t,l)=>typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():
Ge(l,t,`should be a colour like "#ffd45e", not ${h0(e)}`),schema:()=>({type:"string",pattern:"^#[0-9a-fA-F]{6}$"}),says:'colour like "#ffd45e"'},ka=/^[a-z][a-z0-9-]{0,30}$/,Zo=e=>typeof e==
"string"&&ka.test(e)&&!(e in{}),it={check:(e,t,l)=>Zo(e)?e:Ge(l,t,`should be a short name in small letters, digits and dashes, like "big-hat", not ${h0(e)}`),schema:()=>({type:"str\
ing",pattern:ka.source}),says:"short name: small letters, digits, dashes"};function Hc(e,t){let l=(r,a)=>{let i=Array.from({length:a.length+1},(c,q)=>q);for(let c=1;c<=r.length;c++){
let q=[c];for(let h=1;h<=a.length;h++)q[h]=Math.min(i[h]+1,q[h-1]+1,i[h-1]+(r[c-1]===a[h-1]?0:1));i=q}return i[a.length]},o=String(e).slice(0,40),[n,s]=t.filter(r=>typeof r=="strin\
g").map(r=>[r,l(o,r)]).sort((r,a)=>r[1]-a[1])[0]||[];return s<=Math.max(1,Math.floor(o.length/3))?n:""}var _s=(e,t)=>{let l=Hc(e,t);return l?`. Did you mean "${l}"?`:""},Fe=(e,t="")=>({
check:(l,o,n)=>typeof l=="string"&&e.includes(l)?l:Ge(n,o,`can't be ${h0(l)}${_s(l,e)||(e.length>30?". The guide has a list of them":`. It has to be one of: ${e.join(", ")}`)}`),schema:()=>({
enum:e}),says:t||e.map(l=>`\`${l}\``).join(" ")}),a0=(e,t,l=0)=>({check:(o,n,s)=>Array.isArray(o)?(o.length>t&&Ge(s,n,`has ${o.length} entries, ${t} is the most`),o.length<l?Ge(s,n,
`needs at least ${l}`):o.slice(0,t).map((r,a)=>e.check(r,`${n}[${a}]`,s)).filter(r=>r!==void 0)):Ge(s,n,`should be a list in [ ], not ${h0(o)}`),of:[e],schema:()=>({type:"array",items:e.
schema(),maxItems:t,...l&&{minItems:l}}),says:`list of: ${e.says}`}),Ut=(e,t,l)=>({check:(o,n,s)=>{if(!Array.isArray(o)||o.length!==e)return Ge(s,n,`should be ${l}, not ${h0(o)}`);
let r=o.map((a,i)=>t.check(a,`${n}[${i}]`,s));return r.includes(void 0)?void 0:r},schema:()=>({type:"array",items:t.schema(),minItems:e,maxItems:e}),says:l}),pl=(e,t,l=it)=>({check:(o,n,s)=>{
if(!o||typeof o!="object"||Array.isArray(o))return Ge(s,n,`should be names and values in { }, not ${h0(o)}`);let r=Object.keys(o),a=Object.create(null);r.length>t&&Ge(s,n,`has ${r.
length} entries, ${t} is the most`);for(let i of r.slice(0,t)){if(l.check(i,`${n}.${i}`,s)===void 0)continue;let c=e.check(o[i],`${n}.${i}`,s);c!==void 0&&(a[i]=c)}return a},of:[e],
schema:()=>({type:"object",additionalProperties:e.schema()}),says:`names, each with: ${e.says}`}),r0=(e,t)=>({fields:e,check:(l,o,n)=>{if(!l||typeof l!="object"||Array.isArray(l))return Ge(
n,o,`should be ${t||"fields"} in { }, not ${h0(l)}`);let s={},r=o?o+".":"";for(let a of Object.keys(l))!Object.hasOwn(e,a)&&a!=="$schema"&&!a.startsWith("//")&&Ns(n,r+ga(a).slice(0,
40),`is not a field here, so it does nothing${_s(a,Object.keys(e))}`);for(let[a,[i,,c]]of Object.entries(e)){if(!Object.hasOwn(l,a)){c&&Ge(n,r+a,"is missing");continue}let q=i.check(
l[a],r+a,n);q!==void 0&&(s[a]=q)}return s},schema:()=>({type:"object",properties:Object.fromEntries(Object.entries(e).map(([l,[o,n]])=>[l,{...o.schema(),description:n.replace(/`/g,
"")}])),required:Object.keys(e).filter(l=>e[l][2]),additionalProperties:!1,patternProperties:{"^//":{}}}),says:t||"fields"}),Tt=(...e)=>({check:(t,l,o)=>{let n=e.find(([s])=>s(t));
return n?n[1].check(t,l,o):Ge(o,l,`should be ${e.map(s=>s[1].says).join(", or ")}, not ${h0(t)}`)},of:e.map(t=>t[1]),schema:()=>({anyOf:e.map(t=>t[1].schema())}),says:e.map(t=>t[1].
says).join(", or ")}),ya=e=>typeof e=="string",ba=e=>typeof e=="number",Yo=e=>e===!1,Vo={check:()=>!1,schema:()=>({const:!1}),says:"false"},X0={check:(e,t,l)=>{if(!Array.isArray(e))
return Ge(l,t,`should be a list of steps in [ ], not ${h0(e)}`);if((l.deep=(l.deep||0)+1)>wl.deep)return l.deep--,Ge(l,t,`is ${wl.deep+1} lists deep, ${wl.deep} is the most`);let o=[];
return e.slice(0,100).forEach((n,s)=>{let r=`${t}[${s}]`;if(!n||typeof n!="object"||Array.isArray(n))return Ge(l,r,'should be a step like { "do": "wait", "ms": 500 }');if(typeof n.
do!="string"||!Object.hasOwn(Xo,n.do))return Ge(l,`${r}.do`,`can't be ${h0(n.do)}${_s(n.do,Object.keys(Xo))||`. It has to be one of: ${Object.keys(Xo).join(", ")}`}`);let{do:a,...i}=n,
c=Xo[a].type.check(i,r,l);c&&o.push({do:a,...c})}),e.length>100&&Ge(l,t,`has ${e.length} steps, 100 is the most`),l.deep--,o},schema:()=>({$ref:"#/$defs/steps"}),says:"list of step\
s"},v0=[Fe(["me","them"]),"`them` is the other one in a scene. Without it, it is your mascot"],Jo=Tt([ba,p0(-400,400)],[ya,Fe(Object.keys(Fc))]),Xl={...it,says:"name of a picture"},
Qo={...it,says:"name of an animation or a state"},Ds=[...dl,...Object.keys(wa)],Gc=Fe(Ds,"a word of its voice or a noise"),js=r0({level:[ze(1,20),"From this level on"],mood:[Fe(["f\
riends","rivals","neither"]),"How the two get along"],wears:[it,"It has this outfit on"],here:[it,"This mascot is out as well"],hour:[Ut(2,ze(0,24),"two hours like [22, 6]"),"From \
this hour to that one, also over midnight"],season:[Fe(Object.keys(Hl)),"In this season"],room:[ze(0,2e3),"So many drawn pixels free in front of it"],chance:[p0(0,1),"So often, 0.5\
 is every other time"]},"conditions"),l0=(e,t)=>({about:e,type:r0(t)}),Xo={play:l0("Plays an animation to its end",{what:[Qo,"One of your animations, or a state. The other one only\
 knows states",!0],or:[Fe(Object.keys(Zl),"a state"),"For `them`: this instead when it has no such animation"],move:[Fe(Object.keys(Is)),"Moves the drawing as well"],rate:[p0(.25,4),
"How fast, 1 is normal"],times:[ze(1,20),"How often"],who:v0}),keep:l0("Starts an animation and goes on with the next step while it plays",{what:[Qo,"As in `play`",!0],or:[Fe(Object.
keys(Zl),"a state"),"As in `play`"],move:[Fe(Object.keys(Is)),"Moves the drawing as well"],rate:[p0(.25,4),"How fast, 1 is normal"],who:v0}),walk:l0("Walks there",{to:[Jo,"A place,\
 or how many drawn pixels forward",!0],who:v0}),run:l0("Runs there",{to:[Jo,"As in `walk`",!0],who:v0}),jump:l0("Jumps, up and down again where it is, or to a place",{to:[Jo,"As in\
 `walk`"],high:[ze(4,160),"How high, in drawn pixels"],who:v0}),fly:l0("Flies there. One that has no wings jumps",{to:[Jo,"As in `walk`",!0],who:v0}),leave:l0("Goes out of sight by\
 the nearer side",{who:v0}),return:l0("Comes back in",{who:v0}),turn:l0("Turns round",{to:[Fe(["them","me","left","right","round"]),"Which way it looks then",!0],who:v0}),wait:l0("\
Waits",{ms:[ze(0,1e4),"Thousandths of a second",!0]}),say:l0("Says something in a bubble",{text:[Tt([ya,I0(120)],[Array.isArray,a0(I0(120),20,1)]),"The words, or a list to take one\
 from",!0],ms:[ze(500,1e4),"How long it stays there"],who:v0}),burst:l0("Little squares fly off",{colours:[a0(Jl,12,1),"Which colours they have",!0],from:[Fe(["head","middle","feet",
"front"]),"Where they come from"],count:[ze(1,40),"How many"],far:[ze(10,200),"How far they fly"],who:v0}),throw:l0("Throws a picture",{picture:[Xl,"What it throws",!0],at:[Fe(["th\
em","me","ahead","up"]),"Where to"],count:[ze(1,12),"How many, one after another"],who:v0}),show:l0("Puts a picture there. It goes when the scene ends",{picture:[Xl,"What to show",
!0],at:[Fe(["here","front","behind","above","left","right","middle"]),"Where"],ms:[ze(100,3e4),"How long it stays. Without it: to the end"],who:v0}),shake:l0("The ground shakes",{force:[
ze(1,10),"How hard"]}),dark:l0("Darkens the page behind them",{how:[p0(0,.8),"0 is light again",!0]}),grow:l0("Gets bigger or smaller. It is back to normal when the scene ends",{size:[
p0(.4,2.5),"1 is normal",!0],ms:[ze(0,4e3),"How long that takes"],who:v0}),little:l0("Little ones of its own come, do something and go again",{act:[Fe(["happy","jumping","working",
"resting"]),"What they do"],count:[ze(1,5),"How many"],ms:[ze(500,15e3),"How long they stay"]}),sound:l0("Makes a noise. Needs version 1.2.0 of the plugin, an older one refuses the\
 file. For what belongs to a drawing, use `sounds` of that animation",{what:[Fe([...Ds,...en],"a word of its voice, a noise or a tune"),"What is heard",!0],pitch:[p0(.5,2),"Higher \
or lower, 1 is normal"],loud:[p0(.1,1),"How loud. 0.8 without it"],who:v0}),everybody:l0("All who are free join in",{what:[Fe(["party","race","heroes","snow"]),"What they do",!0]}),
repeat:l0("Does some steps several times",{times:[ze(1,20),"How often",!0],steps:[X0,"What",!0]}),all:l0("Does several steps at the same time",{steps:[X0,"What",!0]}),"one-of":l0("\
Takes one of several lists by chance",{lists:[a0(X0,8,1),"The lists of steps",!0]}),if:l0("Only when something is so",{is:[js,"All of these",!0],then:[X0,"What it does then",!0],else:[
X0,"What it does otherwise"]})},gt=Ut(2,p0(-64,512),"two numbers like [24, 45]"),As={check:(e,t,l)=>typeof e=="string"&&/^[\w][\w .()-]{0,60}\.(png|webp)$/i.test(e)?e:Ge(l,t,`shoul\
d be the name of a .png or .webp beside mascot.json, not ${h0(e)}`),schema:()=>({type:"string",pattern:"\\.(png|webp)$"}),says:"name of a .png or .webp"},Uc=(e,t,l)=>/^(0|[1-9]\d{0,2})$/.
test(e)?e:Ge(l,t,`should be the number of a picture like "3", the first one is "0", not ${h0(e)}`),Kc=r0({row:[ze(0,200),"Which row of the sheet, the top one is 0"],from:[ze(0,200),
"The first column, when it isn’t 0"],frames:[Tt([ba,ze(1,60)],[Array.isArray,a0(ze(0,400),120,1)]),"How many pictures, or their columns in the order they play, like `[0, 1, 2, 1]\
`. Without it: all that are drawn in the row"],fps:[p0(1,30),"Pictures per second. 8 without it"],times:[a0(ze(20,5e3),120,1),"How long each picture stays, in ms, instead of `fps`"],
once:[J0,"Ends on its last picture instead of starting over"],intro:[ze(0,60),"So many pictures at the start play only once, such as taking something out"],outro:[ze(0,60),"So many\
 at the end play only once, such as putting it away"],speed:[p0(.05,12),"For walking: drawn pixels it moves per picture, so the feet don’t slide"],for:[a0(Fe(Object.keys(Zl)),40),
"Moments it is used for, on top of the one it is named after"],name:[I0(40),"What it is called in lists"],head:[Tt([Yo,Vo],[Array.isArray,a0(gt,120,1)]),"Where the head is in each \
picture, for hats. `false`: no hat here"],neck:[Tt([Yo,Vo],[Array.isArray,a0(gt,120,1)]),"The same for what goes round the neck"],hand:[Tt([Yo,Vo],[Array.isArray,a0(gt,120,1)]),"Th\
e same for what it holds"],sounds:[Tt([Yo,Vo],[()=>!0,pl(Gc,60,{...ze(0,119),check:Uc})]),'What is heard on which picture, the first one is 0: `{ "0": "step", "3": "happy" }`. With\
out it they are put where the mouth opens and the feet come down. `false`: silent']},"an animation"),jt={id:[it,"A name for the file",!0],name:[I0(40),"What people see",!0]},Es={rarity:[
Fe(Object.keys(us)),"Costs coins: 1, 2, 3, 5 or 8 (6 and 10 for the last two where the snail post comes). Without it, it is there from the start"],season:[Fe(Object.keys(Hl)),"A pr\
esent once this season has begun"]},da={play:[Qo,"One animation, when that is all"],steps:[X0,"Or several steps"]},ml=["anyone","everybody","one-that-flies","one-that-hangs","a-hea\
vy-one","a-light-one"],Yc=["shock","soak","block","unplug"],ma={chase:"runs after somebody",wake:"wakes whoever sleeps",fish:"steals a fish",lullaby:"sings somebody to sleep",tower:"\
they stand on each other",campfire:"lights a fire, with an animation `campfire`",fountain:"plays in the water",bath:"takes a bath with somebody",ride:"gives them a ride",hat:"takes\
 a hat",shock:"rubs its feet and gives somebody a shock",soak:"pours water on somebody, with an animation `pour`",block:"stands in the way, with an animation `block`",unplug:"cuts \
a cable, with an animation `snip`"};var pa={done:"an answer is finished",failed:"something went wrong",thanks:"the helpers are done",tap:"you click it",tickle:"you click it many times",waking:"it wakes up",full:"it h\
as eaten well",hungry:"it is hungry",growing:"it reaches a new level",hello:"it has just arrived",idle:"nothing is going on",arrives:"somebody else arrives",secret:"it watches some\
body else’s easter egg"},Vc={check:(e,t,l)=>{let o=vs.check(e,t,l);return o&&(o.count!==void 0&&o.of===void 0?Ge(l,`${t}.of`,"is missing: how often?"):["count","secrets","secrets\
Of","level","days"].some(n=>o[n]!==void 0)?o:Ge(l,t,"says nothing it could be reached with"))},schema:()=>vs.schema(),says:"what has to be reached",get fields(){return vs.fields}},
vs=r0({count:[{check:(e,t,l)=>typeof e=="string"&&/^[a-z]{2,12}(:[a-z][a-z0-9-]{0,30})?$/.test(e)?e:Ge(l,t,`should be a counter like "tap" or "feed:apple", not ${h0(e)}`),schema:()=>({
type:"string"}),says:"counter"},"`tap` `feed` `play` `wake` `done` `party` `won` `friend`, or `feed:<food>` `item:<thing>` `wear:<outfit>` `anim:<animation>`"],of:[ze(1,1e4),"How o\
ften"],secrets:[ze(1,60),"So many easter eggs found"],secretsOf:[a0(it,60,1),"These easter eggs found"],level:[ze(2,20),"This level"],days:[ze(2,365),"So many days in a row"]}),Ma={
bad:Ge,tip:Ns,text:I0,number:p0,whole:ze,yes:J0,colour:Jl,id:it,word:Fe,list:a0,some:Ut,map:pl,object:r0,either:Tt,steps:X0},N3=r0({format:[ze(1,99),`The version of this format: ${Ts}`,
!0],id:[it,"A name nobody else has. Progress is kept under it, so don’t change it later",!0],name:[I0(24),"What it is called",!0],about:[I0(120),"One line about it"],by:[I0(60),"\
Who made it"],sheet:[r0({file:[As,"The picture with all animations",!0],cell:[Ut(2,ze(8,512),"width and height like [48, 48]"),"Size of one picture in the sheet"],shrink:[ze(1,8),"\
For large drawings: 3 makes one pixel out of 3 by 3"],aseprite:[{check:(e,t,l)=>typeof e=="string"&&/^[\w][\w .()-]{0,60}\.json$/i.test(e)?e:Ge(l,t,`should be the name of a .json, \
not ${h0(e)}`),schema:()=>({type:"string",pattern:"\\.json$"}),says:"name of a .json"},"The JSON that Aseprite exported with it. Every tag is an animation then, and `cell` and `row\
` aren’t needed"]},"the sheet"),"Where the drawings are",!0],feet:[gt,"Where it touches the ground, seen from the top left of a picture. Found by itself without it"],body:[Ut(2,ze(
4,512),"width and height like [36, 38]"),"How large the part is you can press. Found by itself without it"],faces:[Fe(["right","left"]),"Which way it looks in the drawings. `right`\
 without it"],points:[r0({head:[gt,"Where hats sit: the middle of the top of the head"],neck:[gt,"Where scarves sit"],hand:[gt,"Where it holds things"],mouth:[gt,"Where food goes"]},
"points"),"Places on the first standing picture. They move along with it; an animation can say it more exactly"],animations:[pl(Kc,80),"By name. `idle` and `walk` are needed",!0],pictures:[
pl(r0({file:[As,"Another file. Without it, the sheet"],at:[Ut(4,ze(0,8192),"left, top, width, height"),"Which part of it"]},"a picture"),80),`Small pictures for things, food and ou\
tfits. Always there: ${Bc.join(", ")}`],sound:[r0({voice:[Fe([...Object.keys(Vl),"none"]),`How it talks: ${Object.entries(Vl).map(([e,t])=>`\`${e}\` ${t.about[0].toLowerCase()}${t.
about.slice(1)}`).join("; ")}; \`none\` only makes noises. Without it, it gets one of them`],pitch:[p0(-12,12),"Half tones higher, or lower with a minus. 12 is twice as high"],speed:[
p0(.6,1.7),"How fast it talks, 1 is normal"],plays:[Fe([...ms,"voice"]),"Its instrument when they are a band. `microphone`: it is the singer. `voice` without it: it hums along"],enters:[
Fe(en),"The tune when it walks in and steals the show"]},"its sound"),"What it sounds like. People switch sounds on in the settings"],nature:[r0({weight:[Fe(["light","heavy","very-\
heavy"]),"What a heavy one lands on shakes, and the others go up in the air"],flies:[J0,"Has wings. Needs an animation `fly`"],hangs:[J0,"Can hang from the top of the page, upside \
down"],sinks:[J0,"Stays at the bottom when the page is under water"],chased:[Fe(["run","ignore","hide","hit-back"]),"What it does when somebody chases it"],steals:[p0(0,1),"How oft\
en it walks off with somebody else’s thing"],starts:[pl(ze(0,5),16,Fe(Object.keys(ma),"a game")),`What it likes to start with the others, 1 to 5: ${Object.entries(ma).map(([e,t])=>`\
\`${e}\` ${t}`).join(", ")}. ${Yc.map(e=>`\`${e}\``).join(", ")} need version 1.2.0 of the plugin`]},"its nature"),"What it is like"],looks:[r0({eyes:[a0(Ut(4,ze(0,512),"left, top,\
 width, height"),6,1),"Boxes round its eyes on the first standing picture, a little larger than the eyes. What is inside moves towards the pointer"],ahead:[I0(40),"An animation for\
 when the pointer is in front of it, instead of moving the eyes"],up:[I0(40),"The same for above it"],down:[I0(40),"The same for below it"],behind:[I0(40),"The same for behind it. \
It doesn’t turn round for the pointer"],quick:[ze(1,5),"How quick it is about it: 1 is slow, 5 is quick, 3 without it"],off:[J0,"It doesn’t care about the pointer"]},"how it lo\
oks"),"How it looks at the pointer while it has nothing to do. Without it, it leans over a little. Needs version 1.2.0 of the plugin for more"],things:[a0(r0({...jt,picture:[Xl,"Wh\
at it looks like",!0],use:[Qo,"The animation when somebody clicks it"],steps:[X0,"Or several steps"],gives:[Fe(["snack","friend"]),"You get a snack, or a little one comes out"],says:[
J0,"It says one of its `sayings`"]}),16),"What it brings you. Without any: a present, a flower and an egg"],foods:[a0(r0({...jt,picture:[Xl,"What it looks like",!0],...Es}),16),"Wh\
at it eats. Without any: a cookie and an apple"],outfits:[a0(r0({...jt,on:[Fe(["head","neck","hand","full"]),"Where it goes. One of each can be on at once, `full` goes alone",!0],picture:[
Xl,"The hat, scarf or stick"],pin:[gt,"The spot of that picture which sits on the head, neck or hand"],behind:[J0,"Behind the body, such as a cape"],hero:[J0,"Its costume when they\
 are heroes"],sheet:[As,"For `full`: the whole sheet again in other clothes, laid out the same"],auto:[J0,"`false`: it doesn’t put this on by itself in its season"],...Es}),40),"\
Clothes"],colours:[a0(r0({...jt,swatch:[Jl,"The dot in the list",!0],swap:[pl(Jl,64,Jl),"Colours of the drawing and what they turn into",!0],...Es}),24),"Other colours for it"],sayings:[
a0(I0(120),60),"For things with `says`"],secrets:[a0(r0({...jt,hint:[I0(100),"What people read before they have found it",!0],...da,on:[Fe(["wall","space"]),"Found by throwing it a\
t the side of the window, or up out of it"],level:[ze(1,20),"From this level on"],wear:[it,"Only with this outfit on"],others:[Fe(["scared","laugh","dance"]),"How the others take i\
t. They watch without it"],stolen:[r0({by:[{check:(e,t,l)=>ml.includes(e)&&e!=="everybody"||Zo(e)?e:Ge(l,t,`should be ${ml.filter(o=>o!=="everybody").join(", ")}, or the name of a \
mascot, not ${h0(e)}`),schema:()=>({type:"string"}),says:`${ml.filter(e=>e!=="everybody").map(e=>`\`${e}\``).join(" ")}, or the id of a mascot`},"Who can. `anyone` without it"],often:[
p0(0,1),"How often somebody does, when somebody is there. 0.5 without it"],nice:[J0,"It doesn’t mind"],steps:[X0,"What happens instead. `them` is who steals it",!0]},"another end\
ing"),"Another ending: somebody walks in and steals the show"]}),60),"Easter eggs: they happen by themselves now and then. Without any it gets three simple ones"],tricks:[a0(r0({...jt,
...da}),24),"What people can ask it for, a button each"],when:[a0(r0({on:[Fe(Object.keys(pa)),`When: ${Object.entries(pa).map(([e,t])=>`\`${e}\` ${t}`).join(", ")}`,!0],of:[{check:(e,t,l)=>typeof e==
"string"&&/^[a-z][a-z0-9-]{0,30}(:[a-z][a-z0-9-]{0,30})?$/.test(e)?e:Ge(l,t,`should be a mascot like "gus", or one of its easter eggs like "gus:flood", not ${h0(e)}`),schema:()=>({
type:"string"}),says:"mascot, or `mascot:easter-egg`"},"For `arrives` and `secret`: only with this one"],often:[p0(0,1),"How often, 0.5 is every other time. Always without it"],if:[
js,"Only when all of this is so"],steps:[X0,"What it does",!0]}),40),"How it reacts to what happens"],together:[a0(r0({...jt,with:[{check:(e,t,l)=>ml.includes(e)||Zo(e)?e:Ge(l,t,`s\
hould be one of ${ml.join(", ")}, or the name of a mascot, not ${h0(e)}`),schema:()=>({type:"string"}),says:`${ml.map(e=>`\`${e}\``).join(" ")}, or the id of a mascot`},"Who with. \
`anyone` without it"],only:[Fe(["friends","rivals"]),"Only with those"],starts:[Fe(["me","them"]),"`them`: the others walk up and start it, such as using something it offers"],often:[
ze(1,5),"How much it likes to. 2 without it"],mood:[ze(-4,4),"What it does to how they get along: more than 0 makes friends"],if:[js,"Only when all of this is so"],steps:[X0,"What \
happens",!0]}),30),"Scenes with the others"],achievements:[a0(r0({...jt,how:[I0(100),"How to get it",!0],when:[Vc,"What has to be reached",!0]}),40),"On top of the ones everybody h\
as. When it counts to 3, 5, 7, 10, 25, 50 or 100 and `how` says that number, it gets bronze, silver and gold"]},"a mascot");var L3=Math.PI*2;var bu=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,"0"));var Kt={head:[44,32],neck:[44,32]};var{bad:zs,tip:$u,text:tn,whole:Aa,colour:Ea,id:Oa,list:va,some:Ia,map:$a,object:Rs}=Ma;var lf={check:(e,t,l)=>[...e].length===1&&!". ".includes(e)?e:zs(l,t,"should be one letter")},Ws=Rs({rows:[va(tn(Kt.head[0]),Kt.head[1],1),"The picture: a letter is a pixel, a dot \
is nothing",!0],pin:[Ia(2,Aa(-20,60),"two whole numbers like [8, 11]"),"The pixel that sits on top of the head, or at the throat",!0]},"a drawing");Ws.fields.rows[0]={...Ws.fields.
rows[0],check:(e,t,l)=>{if(!Array.isArray(e)||!e.length||e.length>Kt.head[1])return zs(l,t,`should be a list of 1 to ${Kt.head[1]} rows`);let o=e.findIndex(n=>typeof n!="string"||[
...n].length>Kt.head[0]);return o<0?e:zs(l,`${t}[${o}]`,`should be a text of at most ${Kt.head[0]} letters`)}};var Sa=Rs({colours:[$a(Ea,64,lf),"A colour for each letter",!0],fits:[
$a(Ws,40),"The drawing for each mascot",!0]},"a piece"),of=Rs({format:[Aa(1,99),"The version of this format: 1",!0],id:[Oa,"A name no other clothes have. What people wear is kept u\
nder it, so don’t change it later",!0],name:[tn(30),"What it is called",!0],about:[tn(120),"One line about it"],by:[tn(60),"Who made it"],for:[va(Oa,40,1),"Only for these mascots\
. Without it: for everybody, those who come later as well"],head:[Sa,"What is on the head"],neck:[Sa,"What is round the neck"],tones:[Ia(3,Ea,"three colours, from dark to light"),"\
The colours of the body"]},"clothes");var hf=/^(none|normal|auto|0px|)$/,Yt=(e,t=",")=>{let l=[""],o=0;for(let n of e)n==="("&&o++,n===")"&&o--,n===t&&!o?l.push(""):l[l.length-1]+=n;return l.map(n=>n.trim()).filter(Boolean)},
uf=/^(transparent|rgba\([^)]*,\s*0\)|rgb\([^)]*\/\s*0\))$/,ja=/^(rgba?\([^)]*\)|#[0-9a-f]+|[a-z]+)\s*(.*)$/i;function _a(e,t){let l=i=>Math.round(parseFloat(i)/t*100)/100,o=i=>i.endsWith(
"%")?i:l(i),n={};uf.test(e.backgroundColor)||(n.colour=e.backgroundColor);let s=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/.exec(e.backgroundImage||"");if(s){let i=Yt(s[3]),
c=ja.test(i[0])&&!/^(to|circle|ellipse|from|at)\b/.test(i[0])?"":i.shift();n.shade={kind:s[2],...s[1]&&{again:!0},...s[2]==="conic"&&{each:l((e.backgroundSize||"").split(" ")[0])||
4},...c&&{head:c},stops:i.map(q=>{let[,h,d]=ja.exec(q)||[0,q,""];return[h,...Yt(d," ").map(o)]})}}let r=/^polygon\((.*)\)$/.exec(e.clipPath||"");return r&&(n.cut=Yt(r[1]).map(i=>Yt(
i," ").map(o))),parseFloat(e.borderTopLeftRadius)>0&&(n.round=e.borderTopLeftRadius.endsWith("%")?e.borderTopLeftRadius:l(e.borderTopLeftRadius)),parseFloat(e.borderTopWidth)>0&&e.
borderTopStyle!=="none"&&(n.edge=[l(e.borderTopWidth),e.borderTopColor]),hf.test(e.boxShadow||"")||(n.shadows=Yt(e.boxShadow).map(i=>{let c=/ inset$/.test(i),[q,...h]=Yt(i.replace(
/ inset$/,"")," ");return{colour:q,inside:c,at:h.map(l)}})),e.mixBlendMode==="screen"&&(n.light=!0),Object.keys(n).some(i=>["colour","shade","edge","shadows"].includes(i))?n:null}var Vt=(e,t)=>typeof e==
"string"?parseFloat(e)/100*t:e;function Ta(e,t){let l=e.flatMap(([o,...n])=>n.length?n.map(s=>[o,Vt(s,t)/t]):[[o,null]]);l[0][1]===null&&(l[0][1]=0),l.at(-1)[1]===null&&(l.at(-1)[1]=
1);for(let o=1;o<l.length;o++)if(l[o][1]===null){let n=l.findIndex((r,a)=>a>o&&r[1]!==null),s=l[o-1][1];l[o][1]=s+(l[n][1]-s)/(n-o+1)}return l}var Na=(e,t)=>{let l=0;for(let[o,n]of t)
e.addColorStop(l=Math.min(1,Math.max(l,n)),o);return e};function df(e,t,l,{kind:o,head:n="",stops:s,again:r,each:a}){if(o==="conic"){let[u,p]=[s[0][0],s.at(-1)[0]],y=Math.max(1,Math.
round(a/2));for(let b=0;b<l;b+=y)for(let g=0;g<t;g+=y)e.fillStyle=(g/y+b/y)%2?u:p,e.fillRect(g,b,y,y);return}if(o==="radial"){let[u,p="50% 50%"]=n.split(/\s*at\s*/),[y,b=y]=Yt(u.replace(
/ellipse|circle/,"")," "),[g,k]=p.split(" ").map((A,v)=>Vt(A.endsWith("%")?A:parseFloat(A),[t,l][v])),M=y?Vt(y.endsWith("%")?y:parseFloat(y),t):t/2,x=b?Vt(b.endsWith("%")?b:parseFloat(
b),l):l/2;if(!(M>0)||!(x>0))return;e.save(),e.translate(g,k),e.scale(1,x/M),e.fillStyle=Na(e.createRadialGradient(0,0,0,0,0,M),Ta(s,M)),e.fillRect(-g,-k*M/x,t,l*M/x),e.restore();return}
let i={"to top":0,"to right":90,"to bottom":180,"to left":270}[n]??(n?parseFloat(n):180),c=i*Math.PI/180,[q,h]=[Math.sin(c),-Math.cos(c)],d=Math.abs(t*q)+Math.abs(l*h),f=Ta(s,d);if(r){
let u=f[0][1],p=f.at(-1)[1]-u;p>0&&(f=Array.from({length:Math.min(200,Math.ceil(1/p))},(y,b)=>f.map(([g,k])=>[g,k+b*p])).flat()),f=f.filter(([,y])=>y<=1)}e.fillStyle=Na(e.createLinearGradient(
t/2-q*d/2,l/2-h*d/2,t/2+q*d/2,l/2+h*d/2),f),e.fillRect(0,0,t,l)}function Da(e,t,l,o){if(!e.fill)return e.fillStyle=o.colour||"transparent",e.fillRect(0,0,t,l);let{colour:n,shade:s,
cut:r,round:a,edge:i,shadows:c=[],light:q}=o,h=a?Math.min(t/2,l/2,Vt(a,Math.min(t,l))):0,d=(f=0,u=0,p=0)=>{let y=new Path2D,b=[t-2*f,l-2*f];return b[0]>0&&b[1]>0&&(h?y.roundRect(f+
u,f+p,...b,Math.max(0,h-f)):y.rect(f+u,f+p,...b)),y};if(e.save(),q&&(e.globalCompositeOperation="screen"),r){e.beginPath();for(let[f,u]of r)e.lineTo(Vt(f,t),Vt(u,l));e.clip()}for(let f of c.
toReversed())if(!f.inside){let[u=0,p=0,,y=0]=f.at,b=new Path2D;b.addPath(d(-y,u,p)),b.addPath(d()),e.fillStyle=f.colour,e.fill(b,"evenodd")}e.save(),e.clip(d()),n&&(e.fillStyle=n,e.
fillRect(0,0,t,l)),s&&df(e,t,l,s);for(let f of c.toReversed())if(f.inside){let[u=0,p=0,,y=0]=f.at,b=d();b.addPath(d(y,u,p)),e.fillStyle=f.colour,e.fill(b,"evenodd")}if(i){let f=d();
f.addPath(d(i[0])),e.fillStyle=i[1],e.fill(f,"evenodd")}e.restore(),e.restore()}var za=100,Wa=1e4,mf=12e4,pf=[["pxm-back",0],["pxm-behind",1],["pxm-front",5],["pxm-top",3],["pxm-among",2],["pxm-pet",2]],Ps=e=>pf.find(([t])=>e.classList.contains(t))?.[1]??4,wf=(e,t,l)=>e.
replace(/translate([XY]?)\(([^)]*)\)/g,(o,n,s)=>{let r=s.split(",").map((a,i)=>a.trim().endsWith("%")?`${parseFloat(a)/100*(n==="Y"||i?l:t)}px`:a);return`translate${n}(${r.join(",")}\
)`});function Ql(e,t,l,o,n){let s=new U(e.transform==="none"?"":wf(e.transform,t,l)),[r,a]=(e.transformOrigin||"0 0").split(" ").map((h,d)=>h.endsWith("%")?parseFloat(h)/100*[t,l][d]:
parseFloat(h)||0),i=(s.e+r-s.a*r-s.c*a)/o,c=(s.f+a-s.b*r-s.d*a)/o,q=!s.b&&!s.c;return[s.a*n/o,s.b*n/o,s.c*n/o,s.d*n/o,q?Math.round(i):i,q?Math.round(c):c]}function Ra(e,t,l,o){let n=/^inset\(([^)]*)\)/.
exec(e||"")?.[1].split(" ").map(c=>parseFloat(c)/o||0);if(!n)return null;let[s,r=s,a=s,i=r]=n;return[Math.max(0,i),Math.max(0,s),Math.min(t,t-r),Math.min(l,l-a)]}var Pa=e=>e.key?{key:e.
key.who.map(t=>t.id),...e.key.best&&{best:!0}}:{};function Jt(e){let t=e.pets.filter(o=>o.scene?.open),l=o=>(o.guests||[]).filter(n=>n.here&&!o.crowd?.has(n.pet)).map(n=>n.pet.id);
return[...t.filter(o=>o.scene.secret).map(o=>({kind:"egg",id:o.scene.secret.id,by:o.id,run:o.scene,...Pa(o.scene),with:l(o.scene)})),...t.filter(o=>!o.scene.secret&&o.scene.name).map(
o=>({kind:"group",id:o.scene.name,by:o.id,run:o.scene,...Pa(o.scene),with:e.pets.filter(n=>n!==o&&n.part===o.scene).map(n=>n.id)}))]}var La=e=>Jt(e)[0]||null,on=(e,t)=>e.flatMap(l=>{
if(l.on?.run===t)return[l];let o=l.also?.find(n=>n.run===t);return o?[{...l,on:o,said:o.said}]:[]});function gf(e,t,l,o=1){let n=e.intro(t),s=e.total(t,o)-e.outro(t);return l>=n&&l<
s}function kf(e,t){let l=t.on&&e.surface(t.on);if(l)return l.y;let o=e.surfaces().filter(n=>!n.hang&&t.x>=n.x0&&t.x<=n.x1&&n.y>=t.y-2);return o.length?Math.min(...o.map(n=>n.y)):t.
y}function Ca(e,t,l,o,n,s){let r=parseFloat(t.width),a=parseFloat(t.height),i=Number(t.opacity)*n.fade;if(!(r>0)||!(a>0)||i<.02)return[];let c=new U(Ql(t,r,a,o,o)),q=l?l.multiply(new U(
[1,0,0,1,e.offsetLeft/o,e.offsetTop/o])).multiply(c):c,h=[q.a,q.b,q.c,q.d,q.e,q.f],d=_a(t,o),f={wide:r/o,tall:a/o},u=t.overflow==="hidden"?[h[4],h[5],h[4]+f.wide,h[5]+f.tall]:s,p=!e.
children.length&&e.textContent;return[...d?[{...n,look:d,...f,m:h,fade:i,...s&&{within:s}}]:[],...p?[{z:n.z,text:p,mid:!0,colour:t.color,size:parseFloat(t.fontSize)/o,...f,m:h,fade:i}]:
[],...[...e.children].flatMap(y=>Ca(y,K(y),q,o,{...n,fade:i},u))]}var gl=({pack:e,shown:t})=>e.exact?e.exact(...t):e.draw(...t);function yf(e,t){let l=e.unit,[o=null,...n]=Jt(e),s=new Map(
e.pets.map(u=>[u.root,u])),r=[],a=[],i=[],c=new Map(Jt(e).flatMap(u=>(u.run.key?.things||[]).map(p=>[p,u.run]))),q=new Set(e.pets.flatMap(u=>u.scene?.unseen?[...u.scene.parts]:[])),
h="",d=0;for(let u of e.layer.children){let p=s.get(u);if(p){let{player:v,pack:j}=p,D=p.canvas.style;if(p.gone||u.style.visibility==="hidden"||!v.shown)continue;let[R,B,Ie]=v.shown,
$e=p.cell,{from:Ce,mix:_e,...be}=Ie;R==="selfie"&&(be.bare=!0);let Ke=bs(j,R,B,be);Ke&&(be.solo=!0,a.push({by:p.id,x:p.x/l,...Ke})),r.push({z:2+(p.row||0),pack:j,shown:[R,B,be],m:Ql(
D,j.W*$e,j.H*$e,l,$e),clip:Ra(D.clipPath,j.W,j.H,$e),pet:p.id,wears:[String(p.wears),p.colour??null]});let Be=!p.side&&!p.sink&&!p.leaving&&!p.held&&p.x-p.half>=0&&p.x+p.half<=e.layer.
clientWidth;i.push({id:p.id,x:p.x/l,y:p.y/l,floor:kf(e,p)/l,half:p.half/l,high:p.high/l,anim:R,f:B,wear:String(p.wears),whole:Be,good:Be&&gf(j,R,B,Ie.cycles),calm:!p.busy&&!p.air});
continue}if(u.classList.contains("pxm-say"))continue;if(u.classList.contains("pxm-shade")){d=Math.max(d,Math.round(Number(K(u).opacity)*100)/100);continue}if(o&&u.classList.contains(
"pxm-parcel")||q.has(u)||u.classList.contains("pxm-snap"))continue;let y=u.tagName==="CANVAS"?u:u.querySelector("canvas"),b=u.style,g=b.opacity===""?1:Number(b.opacity);if(y){let v=ps(
y);if(v){let B=e.pets.find(be=>be.id===o?.by)?.x??0,[Ie,$e,Ce]=[b.left,b.top,b.width].map(parseFloat);if(B<Ie||B>Ie+Ce)continue;let _e=Ql(y.style,0,0,l,l);_e[4]+=Ie/l,_e[5]+=$e/l,_e[4]+=
Math.max(0,Math.round((B/l-_e[4]-v.w/2)/v.long))*v.long,r.push({z:Ps(u),w:v.w,h:v.h,px:v.px,m:_e,clip:null,fade:1});continue}let j=cs(y),D=j&&parseFloat(y.style.width||b.width)/j.w;
if(!j||!(D>0)||!g)continue;let R=Ql({transform:b.transform,transformOrigin:b.transformOrigin},j.w*D,j.h*D,l,D);r.push({z:Ps(u),w:j.w,h:j.h,px:j.px,m:R,clip:Ra(b.clipPath,j.w,j.h,D),
fade:g,...c.has(u)&&{key:c.get(u)}});continue}let k=K(u),M=parseFloat(k.width),x=parseFloat(k.height),A=u.classList.contains("pxm-shout")&&u.textContent;if(!(!(M>0)||!(x>0)||Number(
k.opacity)<.02))if(A)r.push({z:4,text:A,colour:k.color,size:parseFloat(k.fontSize)/l,m:Ql(k,M,x,l,l),wide:M/l,tall:x/l,fade:Number(k.opacity)});else{let v=Ca(u,k,null,l,{z:Ps(u),fade:1,
...c.has(u)&&{key:c.get(u)}});for(let{look:j,...D}of v)r.push(j&&Object.keys(j).join()==="colour"?{...D,colour:j.colour,wide:Math.max(1,Math.round(D.wide)),tall:Math.max(1,Math.round(
D.tall))}:{...D,...j&&{look:j}})}}let f=u=>u?.bubble&&!u.bubble.own&&!u.asking&&u.bubble.tagName==="DIV"?u.bubble.textContent:"";if(o)for(let u of[o.run.pet,...n.length?[]:e.pets])
h||=f(u);for(let u of n)u.said=f(u.run.pet);return r.sort((u,p)=>u.z-p.z),{t,on:o,...n.length&&{also:n},parts:r,crew:i,said:h,...d&&{dark:d},...a.length&&{stages:a}}}var ln=class{constructor(t,l=null){
this.world=t,this.list=[],this.tape=l}start(){this.timer||=V(()=>this.step(),za)}stop(){this.timer=J(this.timer),this.list=[]}step(t=performance.now()){let l=this.world();if(!l||l.
empty){this.list=[];return}this.tape?.attach(l,()=>l.pets.some(c=>c.scene?.open));let o=this.list.at(-1),n=l.pets.some(c=>c.scene||c.busy);if(o&&!n&&!o.busy&&t-o.t<za*4)return;this.
list.push({...yf(l,t),busy:n});let s=c=>[c.on,...c.also||[]].flatMap(q=>q?.run||[]),r=s(this.list.at(-1)),a=r.length?r:s(this.list.findLast(c=>c.on&&t-c.t<Wa)||{}),i=this.list.find(
c=>s(c).some(q=>a.includes(q)))?.t??1/0;this.list=this.list.filter(c=>t-c.t<Wa||c.t>=i&&(t-c.t<mf||c.on?.key&&a.includes(c.on.run)))}};var Bs={gus:{wall:["dizzy",20],scream:["scream",81],reeds:["reeds",46],golden:["golden",54],snowgoose:["snowgoose",61],thief:["mine",16],crate:["crate",85],migrate:["flap",11],choir:[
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
puppet",92],train:["train",186],bigbad:["bigbad",44]},noodle:{wall:["dizzy",20],prince:["prince",125],grapes:["grapes",145],genie:["genie",65],feather:["feather",85],signal:["signa\
l",85],mirage:["mirage",45],harvest:["harvest",145],count:["count",65],plug:["plug",105],armchair:["armchair",105],horse:["horse",125],sandman:["sandman",105],dream:["dream",125],nine:[
"nine",85],twin:["twin",85],globe:["globe",85],say:["say",105],tomb:["tomb",145],alarm:["alarm",85],pin:["pin",45],theremin:["theremin",105],hourglass:["hourglass",65],anubis:["anu\
bis",65],flake:["flake",65],snowglobe:["snowglobe",105],telemark:["telemark",85],spindle:["spindle",200]}},sn=(e,t)=>Array.isArray(Bs[e]?.[t])?Bs[e][t]:void 0,Ya=(e,t)=>{let l=sn(e.
on?.by,e.on?.id);return l&&(l[0]?t?.anim===l[0]&&Math.abs(t.f-l[1])<(l[2]||3):!t?.anim)},bf={},Va=(e,t)=>!(sn(t.by,t.id)||bf[t.by]?.includes(t.id))||e.some(l=>l.on?.run===t.run&&(l.
on.key||Ya(l,l.crew.find(o=>o.id===t.by)))),Ls=new WeakMap;function Fs(e,t,l){if(Ls.has(e))return Ls.get(e);let o=e;as(e)&&e.fill(o=new Uint32Array(t*l));let[n,s,r,a]=[t,l,-1,-1];for(let c=0,
q=0;c<l;c++)for(let h=0;h<t;h++,q++)o[q]&&(h<n&&(n=h),h>r&&(r=h),c<s&&(s=c),a=c);let i=r<0?null:[n,s,r+1,a+1];return Ls.set(e,i),i}var Ja=e=>e.pack?e.px||=gl(e):e.px;function Z0(e){
let t=e.pack?.W??e.w??e.wide,l=e.pack?.H??e.h??e.tall,o=e.pack||e.px?Fs(Ja(e),t,l):[0,0,t,l];if(!o||(e.clip&&(o=[Math.max(o[0],e.clip[0]),Math.max(o[1],e.clip[1]),Math.min(o[2],e.clip[2]),
Math.min(o[3],e.clip[3])]),o[2]<=o[0]||o[3]<=o[1]))return null;let[n,s,r,a,i,c]=e.m,q=[],h=[];for(let d of[o[0],o[2]])for(let f of[o[1],o[3]])q.push(n*d+r*f+i),h.push(s*d+a*f+c);return[
Math.min(...q),Math.min(...h),Math.max(...q),Math.max(...h)]}var kt=(e,t)=>e&&t?[Math.min(e[0],t[0]),Math.min(e[1],t[1]),Math.max(e[2],t[2]),Math.max(e[3],t[3])]:e||t,Mf=114,Ba=60,
ct=254,xf=24,Of=.4,to=150,rn=(e,t)=>{let l=e.on?[e.on.by,...e.on.with||[]]:[t];return e.crew.filter(o=>l.includes(o.id))},lo=(e,t)=>e.parts.reduce((l,o)=>o.pet===t.id?kt(l,Z0(o)):l,
null)||[t.x-t.half,t.y-t.high,t.x+t.half,t.y],Xa=e=>e.on?.key&&[...e.crew.filter(t=>e.on.key.includes(t.id)).map(t=>lo(e,t)),...e.parts.filter(t=>t.key===e.on.run&&t.fade!==0).map(
Z0)].reduce(kt,null);function Xt(e,t,l=[]){let o=rn(e,t),n=null,s=Xa(e),r=s?o.filter(f=>e.on.key.includes(f.id)):[],a=s?null:o.find(f=>f.id===e.on?.by)||o[0],i=s?(s[0]+s[2])/2:a?.x;
if(a||s){let f=o.filter(u=>!r.includes(u)).map(u=>({c:u,b:lo(e,u)})).sort((u,p)=>Math.abs(u.c.x-i)-Math.abs(p.c.x-i));o=[...r],n=s;for(let{c:u,b:p}of f){let y=kt(n,p),b=l.includes(
u.id)?xf:0;u!==a&&(y[2]-y[0]>ct+b||y[3]-y[1]>to+b)||(n=y,o.push(u))}}let c=new Set(o.map(f=>f.id));if(!n){if(e.on)for(let f of e.parts){let u=f.px&&Z0(f);u&&u[2]-u[0]<ct&&u[3]-u[1]<
to&&(!n||(u[2]-u[0])*(u[3]-u[1])>(n[2]-n[0])*(n[3]-n[1]))&&(n=u)}if(!n)return null}let q=e.on?Ba:3,h=[n[0]-q,n[1]-Ba*1.5,n[2]+q,n[3]+12],d=[];for(let f of e.parts){if(f.pet){c.has(
f.pet)&&d.push(f);continue}let u=Z0(f);if(f.key&&f.key===e.on?.run){d.push(f);continue}if(!u||u[0]>h[2]||u[2]<h[0]||u[1]>h[3]||u[3]<h[1])continue;d.push(f);let p=kt(n,u);f.px&&p[2]-
p[0]<ct&&p[3]-p[1]<to&&(n=p)}return{parts:d,box:n,who:o}}var Fa=9,$f=e=>{let{W:t,H:l}=e.pack,o=Ja(e);if(!as(o))return o;let n=Ha.get(o);return n||(Ha.set(o,n=new Uint32Array(t*l)),
o.fill(n)),n},Ha=new WeakMap;function Za(e,t={}){let l=new Map,o={};for(let n of e){if(!n.pet||!n.pack)continue;let{W:s,H:r,mouth:a,feet:i,body:c}=n.pack,q=$f(n),[h,d,f,u,p,y]=n.m,
[b,g,k,M]=n.clip||[0,0,s,r],[x,A]=a||[c.w*.4,c.h*.5],v=n.shown[2]?.dir===1?1:-1,[j,D]=[i.x+v*x,i.y-A-4],R=o[n.pet]||=[0,0,0,0];for(let B=Math.max(0,g|0);B<Math.min(r,M);B++)for(let Ie=Math.
max(0,b|0);Ie<Math.min(s,k);Ie++){if(!q[B*s+Ie])continue;let $e=Math.round(h*Ie+f*B+p+(t[n.pet]||0))*8192+Math.round(d*Ie+u*B+y),Ce=Math.abs(Ie-j)<=Fa&&Math.abs(B-D)<=Fa,_e=l.get($e);
_e&&_e[0]!==n.pet&&(o[_e[0]][1]++,_e[1]&&o[_e[0]][3]++),R[0]++,Ce&&R[2]++,l.set($e,[n.pet,Ce])}}return Object.fromEntries(Object.entries(o).map(([n,[s,r,a,i]])=>[n,[r/(s||1),i/(a||
1)]]))}var Sf=/^(idle|walk|run|sway|look|roof|stare|sneak)/,Af=/^(sleep|oneleg|nap|hang-sleep)/;function Ef(e,t){let l=Xt(e,t);if(!l)return 0;let[o,n,s,r]=l.box,a=(s-o)*(r-n),i=new Set;
for(let b of l.parts){let g=(b.pack||b.px)&&Z0(b);if(g&&g[2]-g[0]<ct&&g[3]-g[1]<to)for(let k=g[0]>>2;k<g[2]/4;k++)for(let M=g[1]>>2;M<g[3]/4;M++)i.add(k*4096+M)}let c=i.size*16,q=e.
on?.kind==="group",h=q||e.on?.with?.length>0,d=b=>Af.test(b.anim)&&e.on.id!=="lullaby"?0:Sf.test(b.anim)?.35:1,f=l.who.find(b=>b.id===e.on?.by),u=q?(l.who.reduce((b,g)=>b+d(g),0)/l.
who.length+(f?d(f):0))/2:1,p=l.who.length?l.who.filter(b=>b.good).length/l.who.length:1,y=e.on?.key?1:Math.min(1,(h?ct:Mf)/(s-o),to/(r-n));return(.1+p)*(.3+u)*(.3+l.who.length/(rn(
e,t).length||1))*Math.sqrt(c)*(.4+.6*Math.min(1,c/a))*y**2*(q?1.1-Math.min(1,Math.max(0,...Object.values(Za(l.parts)).map(([b,g])=>Math.max(b,g)))):1)*(q&&e.on.id==="tower"?((r-n)/
40)**3:1)*(q&&e.on.id==="carol"&&!e.said?.2:1)*(Ya(e,l.who[0])?99:1)*(e.on?.key?999:1)*(e.on?.best?99*e.on.key.length:1)}var Ga={egg:2,group:1};function*Hs(e,t){if(!e.length)return null;
let l=e.at(-1),o=e.reduce((q,h)=>h.on&&(!q||Ga[h.on.kind]>=Ga[q.kind])?h.on:q,null),n=0,s=e.length-1;if(o){n=e.findIndex(f=>f.on?.run===o.run),s=e.findLastIndex(f=>f.on?.run===o.run);
let q=f=>f?.crew.find(u=>u.id===o.by)?.anim,h=q(e[n-1]),d=e.findIndex((f,u)=>u>n&&u<=s&&q(f)!==h);h&&h===q(e[n])&&h!==o.id&&d>0&&(n=d)}else n=e.findIndex(q=>l.t-q.t<1500);let r=s,a=-1,
i=Bs[o?.by]?.[o?.id],c=i>0?e[n].t+i*(e[s].t-e[n].t):NaN;for(let q=n;q<=s;q++){let h=(Math.abs(e[q].t-c)<400?99:1)*Ef(If(e[q]),t??o?.by);(h>a||!o&&h===a)&&([r,a]=[q,h]),yield}return{
at:r,from:n,to:s,on:o}}function Qa(...e){let t=Hs(...e);for(;;){let{done:l,value:o}=t.next();if(l)return o}}var Ua=[[.06,.02],[.15,.05],[.3,.12],[1,.12]],Ka=(e,t,[l,o])=>Object.entries(
Za(e,t)).filter(([,[n,s]])=>n>l||s>o),eo="*";function Gs(e,t){let l=e[t],o=l.on?.kind==="group"&&Xt(l);if(!o||o.who.length<2)return e;let n=h=>l.on.key?.includes(h)?eo:h,s=new Set(
o.who.map(h=>h.id)),r=o.parts.filter(h=>h.pet&&h.pack&&s.has(h.pet)).map(h=>n(h.pet)===h.pet?h:{...h,pet:eo});if(!Ka(r,{},Ua[0]).length)return e;let a=[...new Set(o.who.map(h=>n(h.
id)))].map(h=>{let d=o.who.find(p=>n(p.id)===h),[f,,u]=r.filter(p=>p.pet===h).reduce((p,y)=>kt(p,Z0(y)),null)||[d.x,0,d.x];return{id:h,x:h===eo?(f+u)/2:d.x,a:f,b:u}}).sort((h,d)=>h.
x-d.x),i=null,c=null;for(let h of Ua){let d={[a[0].id]:0};for(let u=1;u<a.length;u++){let{id:p}=a[u],y=r.filter(b=>b.pet in d||b.pet===p);for(d[p]=d[a[u-1].id];d[p]<ct&&Ka(y,d,h).length;)
d[p]+=2}if(Math.max(...a.map(u=>u.b+d[u.id]))-Math.min(...a.map(u=>u.a+d[u.id]))<=ct){i=d;break}c=d}if(!i&&l.on.key?.length>1)return e;i||=c;let q=Math.round((Math.min(...Object.values(
i))+Math.max(...Object.values(i)))/2);for(let h in i)i[h]-=q;if(eo in i)for(let h of l.on.key)i[h]=i[eo];return e.map(h=>{let d=h.crew.filter(u=>u.id in i).sort((u,p)=>u.x-p.x),f=u=>{
let p=d.findIndex(g=>g.x>=u);if(!d.length)return 0;if(p<1)return i[d.at(p).id];let[y,b]=[d[p-1],d[p]];return Math.round(i[y.id]+(i[b.id]-i[y.id])*(u-y.x)/(b.x-y.x))};return{...h,crew:h.
crew.map(u=>({...u,x:u.x+(i[u.id]||0)})),parts:h.parts.map(u=>{let p=!u.pet&&Z0(u),y=u.pet?i[u.pet]||0:p&&p[2]-p[0]<ct?f((p[0]+p[2])/2):0;return y?{...u,m:[...u.m.slice(0,4),u.m[4]+
y,u.m[5]]}:u})}})}var nn=4,Cs=ct-10;function e4(e){if(!e.on)return null;let t=Xa(e),l=u=>(e.on.key||[e.on.by]).includes(u.id),o=rn(e).filter(u=>e.parts.some(p=>p.pet===u.id)),n=u=>u.
toSorted((p,y)=>p[0]-y[0]).reduce((p,[y,,b])=>{let g=p.at(-1);return g&&y<=g[1]+nn?g[1]=Math.max(g[1],b):p.push([y,b]),p},[]),s=u=>n(u).reduce((y,[b,g])=>y+g-b+nn,-nn)<=Cs,r=[...o.
filter(l).map(u=>lo(e,u)),...t?e.parts.filter(u=>u.key===e.on.run&&u.fade!==0).map(Z0):[]].filter(Boolean);if(!r.length)return null;let a=(Math.min(...r.map(u=>u[0]))+Math.max(...r.
map(u=>u[2])))/2;for(let u of o.filter(p=>!l(p)).sort((p,y)=>Math.abs(p.x-a)-Math.abs(y.x-a))){let p=[...r,lo(e,u)];s(p)&&(r=p)}let i=n(r),c=i.at(-1)[1]-i[0][0];if(c<=Cs)return null;
let q=i.slice(1).map(([u],p)=>u-i[p][1]-nn),h=q.reduce((u,p)=>u+p,0),d=h&&Math.min(1,(c-Cs+2)/h);if(!d)return null;let f=[0];for(let u of q)f.push(f.at(-1)-u*d);return u=>{let p=i.
findLastIndex(([y])=>u>=y);return p<0?0:u<=i[p][1]||p===i.length-1?Math.round(f[p]):Math.round(f[p]+(f[p+1]-f[p])*(u-i[p][1])/(i[p+1][0]-i[p][1]))}}var vf=(e,t)=>{let[l,o,n,s,r,a]=e.
m,i=e.tall/2,c=r+n*i,q=a+s*i,h=c+l*e.wide,d=c+t(c),f=h+t(h)-d,u=o*e.wide,p=Math.hypot(f,u),[y,b]=[f/p,u/p];return{...e,wide:p,m:[y,b,-b,y,d+b*i,q-y*i]}},t4=(e,t)=>{let l=new Map(e.
crew.map(o=>[o.id,t(o.x)]));return{...e,crew:e.crew.map(o=>({...o,x:o.x+l.get(o.id)})),parts:e.parts.map(o=>{if(o.key&&o.wide>8&&o.m[1])return vf(o,t);if(!o.pet&&!o.px&&!o.key&&o.wide>
30&&o.tall<12&&!o.m[1]){let a=o.m[4]+t(o.m[4]),i=o.m[4]+o.wide+t(o.m[4]+o.wide);return i>a?{...o,wide:i-a,m:[...o.m.slice(0,4),a,o.m[5]]}:o}let n=!o.pet&&Z0(o),s=n&&e.crew.find(a=>Math.
abs((n[0]+n[2])/2-a.x)<a.half),r=o.pet?l.get(o.pet)||0:n?s&&!o.key?l.get(s.id):t((n[0]+n[2])/2):0;return r?{...o,m:[...o.m.slice(0,4),o.m[4]+r,o.m[5]]}:o})}},If=e=>{let t=e4(e);return t?
t4(e,t):e};function Us(e,t){if(e[t].on&&e[t].on.id!=="selfie"){let h=e4(e[t]);return h?e.map(d=>t4(d,h)):e}let l=e[t],o=l.on?.id==="selfie"?rn(l):[];if(o.length<2)return e;let n=o.
map(h=>h.x),s=(Math.max(...n)+Math.min(...n))/2,r=o.map(h=>{let[d,,f]=lo(l,h);return{...h,a:d,b:f}}),a=(h,d)=>Math.round((s-h.x)*(1-d)),i=h=>Math.max(...r.map(d=>d.b+a(d,h)))-Math.
min(...r.map(d=>d.a+a(d,h))),c=1;for(;c>Of&&i(c)>ct;)c-=.05;if(c===1)return e;let q=new Map(r.map(h=>[h.id,a(h,c)]));return e.map(h=>({...h,crew:h.crew.map(d=>({...d,x:d.x+(q.get(d.
id)||0)})),parts:h.parts.map(d=>q.get(d.pet)?{...d,m:[...d.m.slice(0,4),d.m[4]+q.get(d.pet),d.m[5]]}:d)}))}var l4=(e,t)=>`${e}’${/s$/i.test(e)?"":"s"} ${t}`;var Pr={};ql(Pr,{KINDS:()=>nh,airmail:()=>fo,backdrop:()=>et,book:()=>$r,clothes:()=>P0,layOut:()=>El,little:()=>Mo,lookOf:()=>T0,moving:()=>Dr,paper:()=>tl,partsOf:()=>gn,png:()=>_r,
ready:()=>Al,show:()=>C0,spanOf:()=>_n,storyPages:()=>Nn,strip:()=>Wr,take:()=>Oo,talking:()=>zr,thumbs:()=>Rr,wornBy:()=>_t});var jf=(e,t)=>{let l=C.createElement("canvas");l.width=e,l.height=t;let o=l.getContext("2d");return o.imageSmoothingEnabled=!1,[l,o]};function kl(e,t,l,o){for(let n of t){let[s,r,a,
i,c,q]=n.m;if(e.save(),e.globalAlpha=n.fade??1,n.within){let[h,d,f,u]=n.within.map(Math.round);e.beginPath(),e.rect(h+l,d+o,f-h,u-d),e.clip()}if(e.setTransform(s,r,a,i,c+l,q+o),n.pack||
n.px||n.sheet){let h=n.pack?.W??n.sheet?.width??n.w,d=n.pack?.H??n.sheet?.height??n.h,f=n.sheet||jf(1,1)[0];n.sheet||vt(f,h,d,n.pack?n.px||=gl(n):n.px);let[u,p,y,b]=n.clip||[0,0,h,
d];y>u&&b>p&&e.drawImage(f,u,p,y-u,b-p,u,p,y-u,b-p)}else n.text?(e.font=`700 ${n.size}px system-ui, sans-serif`,e.textBaseline=n.mid?"middle":"top",n.mid?e.textAlign="center":(e.fillStyle=
"#2a2145",e.fillText(n.text,1,1)),e.fillStyle=n.colour,e.fillText(n.text,n.mid?n.wide/2:0,n.mid?n.tall/2:0)):n.look?Da(e,n.wide,n.tall,n.look):(e.fillStyle=n.colour,e.fillRect(0,0,
n.wide,n.tall));e.restore()}}var Ys="Pixel Mascots",Vs="Pixel Mascots Small",Me="#2b2433",Ks=`'${Vs}', system-ui, sans-serif`,s4=/[^\u0000-\u024f\u1e00-\u206f\u20ac]/,r4=14,Tf=1400/75,o4=e=>[1,3,5].map(t=>parseInt(
e.slice(t,t+2),16)),Ue=(e,t,l)=>"#"+o4(e).map((o,n)=>Math.round(o+(o4(t)[n]-o)*l).toString(16).padStart(2,"0")).join(""),Nf=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],ft=(e,t)=>(Nf[(t&
3)*4+(e&3)]+.5)/16,Q0=e=>()=>(e=Math.imul(e^e>>>15,2246822519)+2654435769|0,((e^e>>>13)>>>0)/4294967296);function Ae(e,t){let l=C.createElement("canvas");l.width=e,l.height=t;let o=l.
getContext("2d",{willReadFrequently:!0});return o.imageSmoothingEnabled=!1,[l,o]}var S=(e,t,l,o,n=1,s=1)=>{e.fillStyle=t,e.fillRect(Math.round(l),Math.round(o),n,s)},Zt=(e,t,l,o)=>{
t?.dark&&(e.globalAlpha=t.dark,S(e,"#07060f",0,0,l,o),e.globalAlpha=1)},y0=(e,t,l,o,n,s)=>{S(e,t,l,o,n,1),S(e,t,l,o+s-1,n,1),S(e,t,l,o,1,s),S(e,t,l+n-1,o,1,s)},i0=(e,t,l,o,n)=>t.forEach(
(s,r)=>[...s].forEach((a,i)=>a!=="."&&S(e,l[a],o+i,n+r))),oo=new Map;function a4(e){if(oo.has(e))return oo.get(e);let t=8,l=`${Tf*t}px '${Ys}'`,[,o]=Ae(1,1);o.font=l;let n=Math.ceil(
o.measureText(e).width/t)+4,s=28,r=20,[,a]=Ae(n*t,s*t);a.font=l,a.fillText(e,t,r*t);let{data:i}=a.getImageData(0,0,n*t,s*t),[c,q]=Ae(n,s),h=n,d=-1;for(let u=0;u<s;u++)for(let p=0;p<
n;p++)i[((u*t+t/2)*n*t+p*t+t/2)*4+3]>127&&(q.fillRect(p,u,1,1),h=Math.min(h,p),d=Math.max(d,p));let f={c,left:h,w:Math.max(0,d-h+1),base:r};return oo.size>200&&oo.clear(),oo.set(e,
f),f}function no(e,t){let[,l]=Ae(1,1);return l.font=`700 ${t}px ${Ks}`,l.measureText(e).width}var Nt=e=>s4.test(e)?no(e,r4):a4(e).w,_f={left:0,center:.5,right:1};function yl(e,t,l,o,{
colour:n=Me,align:s="left",edge:r}={}){let a=a4(t),i=Math.round(l-a.w*_f[s])-a.left,[c,q]=Ae(a.c.width,a.c.height),h=(d,f,u)=>{q.globalCompositeOperation="copy",q.drawImage(a.c,0,0),
q.globalCompositeOperation="source-in",q.fillStyle=d,q.fillRect(0,0,c.width,c.height),e.drawImage(c,i+f,Math.round(o)-a.base+u)};if(r)for(let d=-1;d<=1;d++)for(let f=-1;f<=2;f++)h(
r,d,f);h(n,0,0)}function n4(e,t,l){let o=e.split(" ");if(t<2||o.length<2)return[e];let n=null;for(let s=1;s<o.length;s++){let r=[o.slice(0,s).join(" "),o.slice(s).join(" ")],a=Math.
max(...r.map(l));(!n||a<n.most)&&(n={l:r,most:a})}return n.l}var W0=class{constructor(t,l){[this.c,this.x]=Ae(t,l),this.w=t,this.h=l,this.words=[]}small(t,l,o,{colour:n=Me,align:s="\
left",size:r=7.4,most:a,edge:i}={}){t&&this.words.push({text:t,x:l,y:o-.2,colour:n,align:s,size:r,most:a,edge:i})}title(t,l,o,{most:n=1/0,lines:s=2,align:r="left",step:a=16,...i}={}){
let q=[1,2].slice(0,s).map(d=>n4(t,d,Nt)).find(d=>d.every(f=>Nt(f)<=n));return q&&s4.test(t)?(q.forEach((d,f)=>this.small(d,l,o+f*a,{...i,align:r,size:r4})),q.length):q?(q.forEach(
(d,f)=>yl(this.x,d,l,o+f*a,{...i,align:r})),q.length):(n4(t,2,d=>d.length).forEach((d,f)=>this.small(d,l,o-6+f*10,{...i,align:r,size:9.4,most:n})),2)}window(t,l,o,n){this.hole={x:t,
y:l,w:o.width,h:o.height,under:o,over:n}}};function Js(e,t,l){e.textBaseline="alphabetic";for(let o of t){e.textAlign=o.align;let{size:n}=o;e.font=`700 ${n*l}px ${Ks}`;let s=e.measureText(
o.text).width/l;o.most&&s>o.most&&(e.font=`700 ${(n*=o.most/s)*l}px ${Ks}`),o.edge&&(e.strokeStyle=o.edge,e.lineWidth=2*l,e.lineJoin="round",e.strokeText(o.text,o.x*l,o.y*l)),e.fillStyle=
o.colour,e.fillText(o.text,o.x*l,o.y*l)}}function i4(e,t,l,o,n,s){let{hole:r}=e,[a,i]=s||Ae(e.w*t,e.h*t);if(i.imageSmoothingEnabled=!1,i.drawImage(e.c,0,0,e.w*t,e.h*t),r){let c=Ae(
r.w,r.h),q=t/(e.far||1);c[1].drawImage(r.under,0,0),Zt(c[1],l,r.w,r.h),l&&c[1].drawImage(l,o,n),r.over&&c[1].drawImage(r.over,0,0),i.imageSmoothingEnabled=q%1>0,i.drawImage(c[0],r.
x*t,r.y*t,r.w*q,r.h*q)}return Js(i,e.words,t),[a,i]}var j0={w:264,h:184,most:300},c4=160,Df=2500,Xs=240;function zf(e){if(!e.length)return null;let t=e.filter(l=>Math.abs(l.y-l.floor)<3);return t.length?Math.max(...t.map(l=>l.floor)):
Math.min(...e.map(l=>l.floor))}function Zs(e,t){let l=Xt(e,t);if(!l)return null;let[o,n,s,r]=l.box,a=zf(l.who)??r,i=Math.round(Math.max(a,r-6)),c=Math.round((o+s)/2-j0.w/2),q=Math.
round(Math.min(i-c4,n-10)),h=Math.min(j0.most,Math.max(j0.h,i-q+j0.h-c4));return{left:c,up:q,tall:h,who:l.who.map(d=>d.id),ground:i-q,box:[Math.max(0,o-c),Math.max(0,n-q),Math.min(
j0.w,s-c),Math.min(h,r-q)].map(Math.round)}}function an(e,t,l){let o=e.flatMap(n=>n.stages||[]).filter(n=>t.who.includes(n.by));return o.find(n=>n.by===l)||o[0]}function Qs(e,t,l){
let[o,n]=Ae(j0.w,t.tall),r=Xt(e,l,t.who)?.parts.filter(i=>!i.pet||t.who.includes(i.pet));r&&kl(n,r,-t.left,-t.up),e.dark&&(o.dark=e.dark);let a=an([e],t,l)?.on;return a!==void 0&&(o.
on=a),o}var f4=(e,t,l)=>{let o=e.length/Math.max(1,t);return o<=1?e:e.filter((n,s)=>n===l||!s||Math.floor(s/o)!==Math.floor((s-1)/o)).slice(0,t)};function er(e,t,l=0){let{t:o,on:n}=e[t],
s=e.filter(c=>n?c.on?.run===n.run:Math.abs(c.t-o)<=Df),r=s.filter(c=>c.t<l),a=Math.min(r.length,Xs/6),i=s.length<=Xs?s:[...f4(r,a,e[t]),...f4(s.slice(r.length),Xs-a,e[t])];return{l:i,
still:Math.max(0,i.indexOf(e[t]))}}var tr=new Map,q4=(e,t)=>{let l=gs(),o=`${l} ${JSON.stringify(t)}`;return tr.has(o)||tr.set(o,new Intl[e](l==="en"?"en-GB":l,t)),tr.get(o)},cn=e=>q4("DateTimeFormat",e),fn=e=>cn({day:"\
numeric",month:"long",year:"numeric"}).format(e),h4=e=>cn({month:"long",year:"numeric"}).format(new Date(e)),u4=e=>{let t=cn({weekday:"long"}).format(e);return t[0].toUpperCase()+t.
slice(1)},d4=e=>{let t=cn({month:"short"}).format(e).replace(".","").toUpperCase();return/^\d/.test(t)?t:t.slice(0,3)},m4=e=>q4("ListFormat",{type:"conjunction"}).format(e),qn=e=>gs()===
"de"?e:e.toLowerCase();var Wf=["winter","spring","summer","autumn"],so=e=>Wf[Math.floor((e.getMonth()+1)%12/3)],Rf=e=>e.getHours()<6||e.getHours()>20,p4=(e,t)=>({scene:e,season:so(t),dark:Rf(t)});function et({
w:e,h:t,feet:l,ms:o=0,scene:n,season:s,dark:r,stage:a,on:i=1,aside:c=Math.round((e-j0.w)/2)}){let[q,h]=Ae(e,t);if(a){let f=Math.max(0,Math.min(e-1,c+a.x)),u=wt.stageOf(a.scene,e,t,
{feet:l,middle:a.flip?e-1-f:f,on:i,flip:a.flip}),[p,y]=Ae(e,t);return y.putImageData(new Z(u.data,e,t),0,0),a.flip&&h.setTransform(-1,0,0,1,e,0),h.drawImage(p,0,0),h.setTransform(1,
0,0,1,0,0),q}let d=wt.cut(n,e,t,{feet:l,season:s,dark:r,f:Math.floor(o/1e3*wt.SPEED)});return h.putImageData(new Z(d.data,e,t),0,0),q}var hn=e=>String(e).padStart(2,"0"),w4=e=>`${hn(e.getDate())}/${hn(e.getMonth()+1)}`,Pf=e=>`${w4(e)}/${e.getFullYear()}`,Lf=e=>`${hn(e.getHours())}:${hn(e.getMinutes())}`,Cf={selfie:"\
Selfie!",party:"The party",heroes:"Heroes",race:"The race",snow:"Snowball fight",chase:"After you!",wake:"Good morning!",fish:"My fish!",ice:"On the ice",lullaby:"The lullaby",tower:"\
The tower",campfire:"Around the fire",fountain:"The fountain",bath:"The hot bath",ride:"Hold on tight",hat:"Nice hat!",tongue:"Snack attack",revenge:"Getting even",peck:"Bird attac\
k",nest:"The new nest",spell:"A bit of magic",setfree:"Swim away!",morning:"Good morning!",hatjet:"Up it goes",hide:"Hide and seek",goal:"Goal!",copy:"Copycat",band:"The band",carol:"\
The carol",story:"A scary story",photo:"Say cheese!",yawn:"So sleepy",share:"For you",sit:"Side by side",huff:"Not talking",block:"No way past",unplug:"Lights out",soak:"A bit of r\
ain",shock:"Bzzt!",behind:"It wasn’t me",shove:"Move along",steal:"Mine now",listen:"Good music",housecall:"Come on in",squatter:"That is my nest!",court:"At court",dragon:"The k\
night and the dragon",sorry:"Sorry about that",line:"My side, your side",tellhim:"Pass it on",rub:"The line is gone",shake:"The secret handshake",finish:"Two voices, one sentence",
keep:"Half for a friend",door:"Welcome back!",standup:"Hands off!",sauna:"In the sauna",siesta:"A quiet hour",cycle:"Round it goes",repairs:"Fixing the house",weathercock:"Where th\
e wind blows",fence:"A wall between them",tornmap:"The torn map"},Bf=[[/^(honk|loud)/,"Honk!"],[/^(flap|stretch|preen)/,"A good stretch"],[/^(sleep|oneleg|bathnap|snore|nap|hang-sleep)/,
"Fast asleep"],[/^yawn|^hang-yawn/,"So sleepy"],[/^(eat|drink|crumb|toast|sip|snack|hang-snack)/,"Snack time"],[/^(run|flee|chase)/,"In a hurry"],[/^(walk|sneak)/,"Out for a walk"],
[/^(fly|glide|takeoff|touchdown|hover)/,"Up in the air"],[/^(dance|groove|party|rave)/,"Dancing"],[/^(sing|croon|carols|song|trumpet|marimba|guitar|tuba|drums|keys|squeeze)/,"Music\
!"],[/^(wave|hello|hey|wait-wave)/,"Hello there"],[/^(hearts|nuzzle|tap-hearts|tap-nuzzle|hug)/,"Friends"],[/^(giggle|tickle)/,"That tickles!"],[/^(sneeze|hang-sneeze)/,"Achoo!"],[
/^(coin)/,"A coin!"],[/^(ball|play-ball|hold)/,"With the ball"],[/^(scared|wake-jump|fright)/,"Oh no!"],[/^(sulk|grumpy|tantrum)/,"In a mood"],[/^(jump|leap|roll)/,"Hop!"],[/^(hang)/,
"Just hanging"],[/^(skate|slip|slide)/,"On the ice"],[/^(fish)/,"Gone fishing"],[/^(bath|soak|spa|puddle|shower|rainy|bubbles)/,"Bath time"],[/^(read|story|recital)/,"A good book"],
[/^(cold|snowman|flake|boots)/,"Brrr!"],[/^(campfire|marshmallow|tale)/,"By the fire"]],g4=(e,t)=>e?.wear.filter(l=>t.split("+").includes(l.id)&&l!==e.wear[0])||[],_t=(e,t)=>g4(e,t).
map(l=>qn(l.name)).join(", ");function k4({m:e,at:t,store:l,now:o=new Date}){let{on:n}=e,s=l.line||(u=>u),r=n?.by||t.who[0],a=e.crew.find(u=>u.id===r),i=l.pack(r),c=n?.kind==="egg"&&
i?.secrets.find(u=>u.id===n.id),q=a?.wear||"",h=g4(i,q),d=[...new Set([...t.who,r,...n?.with||[]])].filter(u=>t.who.includes(u)||l.pack(u)),f=c?"egg":d.length>1?"together":h.length?
"season":"everyday";return{at:o.getTime(),kind:f,of:n?.id||a?.anim||"",by:r,who:d,name:c?c.name:n?.kind==="group"?s(Cf[n.id])||l.world.together.nameOf(n.id)||s("All together"):d.length>
1?s("Side by side"):s(Bf.find(([u])=>u.test(a?.anim||""))?.[1])||P1("justOne",{name:l.nameOf(r)}),names:d.map(u=>l.nameOf(u)),wears:_t(i,q),said:e.said||"",back:l.scene(r).scene,...c&&
{nr:[i.secrets.indexOf(c)+1,i.secrets.length]}}}function y4(e,t){let l=new Date(e.at);return{kind:e.kind,name:e.name,who:m4(e.names),date:Pf(l),day:w4(l),clock:Lf(l),wears:e.wears||
t("nothing"),where:b4(e)?Ff(`stage_${e.stage.scene}`,t):t(`back_${T0(e).scene.split(":")[0]}`),nr:e.nr?t("nrOf",{n:e.nr[0],all:e.nr[1]}):e.who.length>1?t("friendsN",{n:e.who.length}):
""}}var Ff=(e,t)=>t(e)===e?t("stage_any"):t(e),b4=e=>wt.STAGES.includes(e.stage?.scene)?e.stage:null,T0=e=>({...p4([e.back,wt.OWN[e.by]].find(t=>wt.SCENES.includes(t))||"meadow",new Date(
e.at)),...b4(e)&&{stage:e.stage}});var fo={};ql(fo,{BLUE:()=>co,CREAM:()=>io,RED:()=>dn,SIZES:()=>$4,around:()=>mn,found:()=>Kf,guard:()=>A4,hash:()=>Mt,meant:()=>Uf,mend:()=>E4,short:()=>S4,stripes:()=>sr,written:()=>v4});var dn=[214,64,60],io=[251,241,220],co=[58,98,190],Hf=[dn,io,co],yt=3,bt=6,ro=4,nr=12,or=8,x4=or+2*ro+nr,O4=1,$4=[[242,210],[316,252]],Mt=e=>{let t=2166136261;for(let l of new TextEncoder().
encode(e))t=Math.imul(t^l,16777619)>>>0;return(t>>>16^t)&65535},un=e=>[e>>8,e&255],S4=e=>{let t="";for(let l of String(e||"").trim()){if(new TextEncoder().encode(t+l).length>nr)break;
t+=l}return t.trim()},xt=new Uint8Array(512),ao=new Uint8Array(256);for(let e=0,t=1;e<255;e++)xt[e]=xt[e+255]=t,ao[t]=e,t=t&128?(t<<1^285)&255:t<<1;var Dt=(e,t)=>e&&t?xt[ao[e]+ao[t]]:
0,M4=(e,t)=>e?xt[ao[e]+255-ao[t]]:0,lr=(e,t)=>e.reduce((l,o)=>Dt(l,t)^o,0),Gf=(e,t)=>{let l=new Array(e.length+t.length-1).fill(0);return e.forEach((o,n)=>t.forEach((s,r)=>l[n+r]^=
Dt(o,s))),l};function A4(e,t){let l=[1];for(let n=0;n<t;n++)l=Gf(l,[1,xt[n]]);let o=[...e,...new Array(t).fill(0)];for(let n=0;n<e.length;n++){let s=o[n];if(s)for(let r=1;r<l.length;r++)
o[n+r]^=Dt(l[r],s)}return[...e,...o.slice(e.length)]}function E4(e,t){let l=e.length,o=f=>Array.from({length:t},(u,p)=>lr(f,xt[p])),n=o(e);if(n.every(f=>!f))return e.slice(0,l-t);let s=[
1],r=[1],a=0,i=1,c=1;for(let f=0;f<t;f++){let u=n[f];for(let b=1;b<=a;b++)u^=Dt(s[b]||0,n[f-b]);if(!u){i++;continue}let p=[...s],y=M4(u,c);r.forEach((b,g)=>s[g+i]=(s[g+i]||0)^Dt(y,
b)),s=Array.from(s,b=>b||0),2*a<=f?(a=f+1-a,r=p,c=u,i=1):i++}if(2*a>t)return null;let q=[];for(let f=0;f<l;f++)lr([...s].reverse(),xt[(255-f)%255])||q.push(f);if(q.length!==a)return null;
let h=Array.from({length:t},(f,u)=>s.reduce((p,y,b)=>b>u?p:p^Dt(y,n[u-b]),0)),d=[...e];for(let f of q){let u=xt[(255-f)%255],p=lr([...h].reverse(),u),y=s.reduce((b,g,k)=>{if(k%2===
0)return b;let M=g;for(let x=1;x<k;x++)M=Dt(M,u);return b^M},0);if(!y)return null;d[l-1-f]^=Dt(xt[f],M4(p,y))}return o(d).every(f=>!f)?d.slice(0,l-t):null}function v4({pack:e,colour:t,
wear:l,scene:o,of:n,nr:s}){let r=new TextEncoder().encode(S4(n)),a=(l||"").split("+").filter(Boolean).slice(0,ro);return[O4,...un(Mt(e)),t?Mt(t)&255||1:0,...un(s&65535),...un(Mt(o||
"")),...Array.from({length:ro},(i,c)=>un(a[c]?Mt(a[c])||1:0)).flat(),...Array.from({length:nr},(i,c)=>r[c]||0)]}function Uf(e,t,l){if(!e||e[0]!==O4)return null;let o=c=>e[c]<<8|e[c+
1],n=t.find(c=>Mt(c.id)===o(1));if(!n)return null;let s=Array.from({length:ro},(c,q)=>o(or+2*q)).filter(Boolean).map(c=>n.wear.find(q=>(Mt(q.id)||1)===c)?.id).filter(Boolean),r=e.slice(
or+2*ro),a=r.indexOf(0),i=new TextDecoder().decode(new Uint8Array(a<0?r:r.slice(0,a)));return{pack:n.id,colour:e[3]&&n.colours?.find(c=>(Mt(c.id)&255||1)===e[3])?.id||"",wear:s.join(
"+"),scene:l.find(c=>Mt(c)===o(6))||"",of:i.replace(/[^\p{L}\p{M}\p{N} .'’-]/gu,"").trim(),nr:o(4)}}function mn(e,t){let l=Math.ceil((e+2)/yt),o=Math.ceil((t+2)/yt),n=l*yt+2*bt,s=o*
yt+2*bt,r=i=>Array.from({length:i},(c,q)=>bt+q*yt),a=[...r(l).map(i=>[i,0,yt,bt]),...r(o).map(i=>[n-bt,i,bt,yt]),...r(l).reverse().map(i=>[i,s-bt,yt,bt]),...r(o).reverse().map(i=>[
0,i,bt,yt])];return{w:n,h:s,x:Math.floor((n-e)/2),y:Math.floor((s-t)/2),cells:a}}var I4=e=>{let t=90;return e.map(l=>l^(t=t*73+41&255)^t>>4)},j4=e=>Math.floor(Math.floor(e.length/2)*
3/8);function sr(e,t){let l=j4(t),o=I4(A4(v4(e),l-x4)),n=s=>(o[s>>3]||0)>>(s&7)&1;return t.map((s,r)=>{let a=(r>>1)*3,i=n(a)|n(a+1)<<1|n(a+2)<<2;return r%2?i%3:Math.floor(i/3)})}function Kf({
data:e,width:t,height:l}){for(let[o,n]of $4){let s=mn(o,n);if(Math.abs(t/l/(s.w/s.h)-1)>.02)continue;let r=([h,d,f,u])=>{let p=Math.min(t-1,Math.floor((h+f/2)*t/s.w)),y=Math.min(l-
1,Math.floor((d+u/2)*l/s.h)),b=4*(y*t+p),g=Hf.map(k=>k.reduce((M,x,A)=>M+(x-e[b+A])**2,0));return g.indexOf(Math.min(...g))},a=s.cells.map(r),i=j4(s.cells),c=new Array(i).fill(0);for(let h=0;h+
1<a.length;h+=2){let d=a[h]*3+a[h+1];for(let f=0;f<3;f++){let u=h/2*3+f;u>>3<i&&(c[u>>3]|=(d>>f&1)<<(u&7))}}let q=E4(I4(c),i-x4);if(q)return q}return null}function Qt(e,t,l,o,n,s=6,r=()=>{}){let{box:a,ground:i}=o,c=l-i;a[1]+c<s&&(c=Math.min(s-a[1],t-4-a[3])),c=Math.round(c);let q=(h,d)=>{let f=et({w:e,h:t,feet:i+c,ms:h,on:d,...n});return r(
f.getContext("2d")),f};return{under:q(0),at:q,dx:Math.round(e/2-j0.w/2),dy:c}}var T4=(e,t,l="#fffdf7",o="#e9e3d6")=>{let n=new W0(e,t);S(n.x,l,0,0,e,t),S(n.x,o,0,t-1,e,1),S(n.x,o,e-
1,0,1,t);for(let[s,r]of[[0,0],[e-1,0],[0,t-1],[e-1,t-1]])n.x.clearRect(s,r,1,1);return n},bl=e=>e.box[2]-e.box[0],pn=e=>e.box[3]-e.box[1];function Yf({facts:e,cut:t,look:l,low:o}){
let n=bl(t)>94?bl(t)>168?254:172:98,s=o?100:Math.max(100,Math.min(236,Math.ceil(t.ground-t.box[1])+18)),r=T4(n+18,s+40),{under:a,...i}=Qt(n,s,s-12,t,l),[c,q]=Ae(n,s);for(let d=0;d<
s;d++){let f=n*.72-d,u=Math.max(0,f);f+22>0&&S(q,"#ffffff26",u,d,Math.round(f+22-u))}S(r.x,"#c9c2b4",8,8,n+2,1),S(r.x,"#c9c2b4",8,8,1,s+2),r.window(9,9,a,c);let h=r.title(e.name,r.
w/2,s+25,{align:"center",colour:"#3b3448",most:n,lines:1});return r.small(e.date,r.w/2,s+(h>1?37:35),{align:"center",colour:"#9a92a6",size:h>1?6.4:7.4}),{print:r,...i}}function Vf(e,t,l,o){
let n=o.width+14,s=o.height+13,r="#e8857a",[a,i]=Ae(n,s),[c,q]=Ae(n,s);S(i,"#ffffff",0,0,n,s);for(let h=2;h<n-1;h+=4)for(let d of[0,s-1])i.clearRect(h,d,2,1);for(let h=2;h<s-1;h+=4)
for(let d of[0,n-1])i.clearRect(d,h,1,2);for(let h=3;h<s-3;h++)for(let d=3;d<n-3;d++)S(i,ft(d,h)<h/s*.8?Ue(r,"#ffffff",.25):r,d,h);y0(i,Ue(r,"#000000",.25),3,3,n-6,s-6),i.drawImage(
o,7,s-6-o.height),q.drawImage(a,0,0),q.globalCompositeOperation="source-in",S(q,"#b79f74",0,0,n,s);for(let[h,d]of[[1,0],[-1,0],[0,-1],[1,1],[0,2],[1,2]])e.drawImage(c,t+h,l+d);e.drawImage(
a,t,l)}function Jf(e,t,l,o,n){let s="#4a4a8c",r=new Set;for(let a of[17,12])for(let i=0;i<720;i++)r.add(`${Math.round(t+a*Math.cos(i/360*Math.PI))},${Math.round(l+a*Math.sin(i/360*
Math.PI))}`);e.x.globalAlpha=.75;for(let[a,i]of[...r].map(c=>c.split(",").map(Number)))a<n&&S(e.x,s,a,i);e.x.globalAlpha=1,e.small(o,t,l+2.6,{align:"center",colour:s,size:6.6})}function N4({
facts:e,cut:t,look:l,face:o}){let n=bl(t)>200||pn(t)>104,[s,r]=n?[300,170]:[226,128],a=T4(s+16,r+82,"#fbf1dc","#dccfb4"),{under:i,...c}=Qt(s,r,r-16,t,l),[q,h]=Ae(s,r);y0(h,"#000000\
14",0,0,s,r),a.window(8,8,i,q);let d=a.w-9-(o?o.width+14:0),f=d-12,u=f-36;return o&&Vf(a.x,d,r+11+Math.round((53-o.height)/2),o),Jf(a,f,r+44,e.day,d+6),a.title(e.name,14,r+32,{colour:"\
#3b3448",most:u}),a.small(e.who,14,r+64,{colour:"#6d6478",size:8,most:u}),a.small(`${e.date}, ${e.where}`,14,r+74,{colour:"#978b86",most:u}),{print:a,...c}}function Xf({visit:e,...t}){
let l=N4(t),{print:o}=l,n=mn(o.w,o.h),s=new W0(n.w,n.h),r=a=>`rgb(${a.join()})`;return S(s.x,r(co),0,0,n.w,n.h),S(s.x,r(io),6,6,n.w-12,n.h-12),sr(e,n.cells).forEach((a,i)=>S(s.x,r(
[dn,io,co][a]),...n.cells[i])),s.x.drawImage(o.c,n.x,n.y),s.hole={...o.hole,x:o.hole.x+n.x,y:o.hole.y+n.y},s.words=o.words.map(a=>({...a,x:a.x+n.x,y:a.y+n.y})),{...l,print:s}}var wn={
everyday:{stars:1,a:"#d9b98a",b:"#c09a68",c:"#f0d9b0",d:"#8d6a42",head:"#9a6f45",low:"#7d5733",plate:"#fff6e2",ink:"#4b3626",soft:"#8a6a47"},season:{stars:2,a:"#b9c6d8",b:"#93a4bd",
c:"#eef4fb",d:"#5e6f8b",head:"#5b7fae",low:"#44628c",plate:"#f4f8fd",ink:"#2b3550",soft:"#5f6f8a"},together:{stars:3,a:"#f3c74b",b:"#d99a2b",c:"#fff0a8",d:"#9a6218",head:"#c9801c",
low:"#a05f10",plate:"#fff7d8",ink:"#4a2f10",soft:"#8f6720"},egg:{stars:4,a:"#c9a2ff",b:"#7f6be0",c:"#ffffff",d:"#4b3b96",head:"#6a4fc4",low:"#4b3699",plate:"#f7f1ff",ink:"#33265f",
soft:"#77679f"}},Zf=Math.max(...Object.values(wn).map(e=>e.stars)),rr=["#ff9fb2","#ffc78f","#fff0a0","#a9ecb4","#9fdcff","#c3b2ff","#f5b0f0"],_4=(e,t,l,o=100)=>{let n=wn[e],s=(t+l*
.9+4*o)%o/o;if(e!=="egg")return s<.12||s>.62&&s<.68?n.c:s<.5?n.a:n.b;let r=Math.floor(s*7);return Ue(rr[r%7],rr[(r+1)%7],Math.floor((s*7-r)*3)/3)},Qf=["...k...","..kyk..","kkkykkk",
"kyyyyyk",".kyyyk.",".kykyk.","kkk.kkk"];function eq(e,t,l,o){if(o!=="everyday"){for(let n=0;n<l;n++){let s=Math.round(t*.72-n*.6);if(o==="season")S(e,"#ffffff29",s,n,14);else for(let r=0;r<
26;r++)S(e,`${rr[Math.floor(r/4)%7]}26`,s+r,n);S(e,"#ffffff29",s+32,n,2)}if(o==="egg")for(let[n,s]of[[.1,.2],[.88,.14],[.8,.62],[.14,.66],[.62,.1]]){let[r,a]=[Math.round(n*t),Math.
round(s*l)];S(e,"#ffffff",r,a-2,1,5),S(e,"#ffffff",r-2,a,5,1)}}}function tq(e,t,l){let[o,n]=Ae(e,t);for(let s=0;s<t;s++)for(let r=0;r<e;r++){let a=Math.hypot(r-e/2,s-l);if(a>=92)continue;
let i=Math.sin(Math.atan2(s-l,r-e/2)*10+.6)>.1,c=Math.floor((1-a/92)*5+(i?1:0))/6;n.globalAlpha=c*(i?.5:.3),S(n,"#ffdf94",r,s)}return o}function lq({facts:e,cut:t,look:l,words:o}){
let{kind:n}=e,s=wn[n],r=Math.max(0,pn(t)-92),a=bl(t)>114?280:140,i=214+r,c=new W0(a,i),{x:q}=c,h=a-16,d=108+r;for(let v=0;v<i;v++){let j=[3,1,1][Math.min(v,i-1-v)]||0;S(q,Me,j,v,a-
2*j,1)}for(let v=2;v<i-2;v++)for(let j=2;j<a-2;j++){let D=Math.min(j,a-1-j)-2,R=Math.min(v,i-1-v)-2;D>=5&&R>=5||D+R<2||S(q,_4(n,j,v),j,v)}let f=Ue(s.c,"#ffffff",.3);S(q,f,5,2,a-10,
1),S(q,s.d,5,i-3,a-10,1),S(q,f,2,5,1,i-10),S(q,s.d,a-3,5,1,i-10),y0(q,Me,7,7,h+2,i-14),S(q,s.plate,8,8,h,i-16),S(q,s.head,8,8,h,19),S(q,Ue(s.head,"#ffffff",.3),8,8,h,1),S(q,s.low,8,
27,h,2),S(q,Me,8,29,h,1);let u={colour:"#ffffff",align:"center",most:h-8};Nt(e.name)>h-8?c.small(e.name,a/2,22,{...u,size:11.5}):c.title(e.name,a/2,24,u);let p=d-14,y=n==="egg"&&!l.
stage&&tq(h,d,p-Math.min(70,8+pn(t)/2)),{under:b,...g}=Qt(h,d,p,t,l,6,v=>y&&v.drawImage(y,0,0)),[k,M]=Ae(h,d);eq(M,h,d,n),c.window(8,30,b,k);let x=30+d;S(q,Me,8,x,h,1),S(q,Ue(s.plate,
s.a,.55),8,x+1,h,12),c.small(e.who,a/2,x+9.6,{align:"center",colour:s.ink,size:8,most:h-10}),x+=24,[["when",`${e.day}, ${e.clock}`],["where",e.where],["wears",e.wears]].forEach(([v,
j],D)=>{if(D)for(let R=15;R<a-15;R+=2)S(q,Ue(s.plate,s.a,.6),R,x-8);c.small(o[v],15,x,{colour:s.soft}),c.small(j,a-15,x,{align:"right",colour:s.ink,most:a-62}),x+=11});let A=Ue(s.plate,
s.a,.45);for(let v=0;v<Zf;v++)i0(q,Qf,v<s.stars?{k:Me,y:"#ffcf3f"}:{k:A,y:A},14+v*9,i-20);return c.small(o[n],53,i-13,{colour:s.ink}),c.small(e.nr,a-14,i-13,{align:"right",colour:s.
soft}),{print:c,...g}}function D4({facts:e,cut:t,look:l}){let o=wn[e.kind],n=bl(t)>112?186:88,s=new W0(n,132),r=[1,1.5,2,3].find(i=>bl(t)<=(n-10)*i&&pn(t)<=74*i)||3;S(s.x,Me,1,0,n-
2,132),S(s.x,Me,0,1,n,130);for(let i=1;i<131;i++)for(let c=1;c<n-1;c++)(c<5||c>n-6||i<5||i>126)&&S(s.x,_4(e.kind,c,i,60),c,i);S(s.x,Me,5,5,n-10,122),S(s.x,o.plate,6,6,n-12,120),S(s.
x,Me,6,92,n-12,1);let a=Qt((n-12)*r,86*r,Math.round(76*r),t,l);return s.window(6,6,a.under),s.far=r,s.small(e.name,n/2,107,{align:"center",colour:o.ink,size:8.6,most:n-18}),s.small(
e.date,n/2,119,{align:"center",colour:o.soft,size:7}),{print:s,...a}}var ar={postcard:N4,airmail:Xf,photo:Yf,card:lq};var tl={};ql(tl,{SHEET_OF_PAPER:()=>uo,inside:()=>sq,paper:()=>ir,story:()=>rq});var qo={egg:["..kkk..",".kwyyk.","kwyyyyk","kryyryk","kyrryrk",".kyyyk.","..kkk.."],heart:[".kk.kk.","kwrkrrk","krrrrrk","krrrrrk",".krrrk.","..krk..","...k..."],time:["..kkk..",".\
kwkwk.","kwwkwwk","kwwkkwk","kwwwwwk",".kwwwk.","..kkk.."],cam:[".......",".kkk...","kkkkkkk","kwkkkgk","kkgggkk","kkgwgkk","kkkkkkk"],hanger:["..kk...","...k...","..kk...",".kggk.\
.","kggggk.","kkkkkk.","......."],star:["...k...","..kyk..","kkkykkk","kyyyyyk",".kyyyk.","kyykyyk","kkk.kkk"]},ho={k:"#2b2433",w:"#ffffff",y:"#ffd45e",r:"#e2495b",g:"#8fb4d8"};var f0="#2f2a2a",qt="#7b746a",z4="#f3efe4",Ye=13,uo={w:300,h:338},el=(e,t,l=1)=>S(e.x,f0,Ye,t,e.w-2*Ye,l),R4=(e,t,l)=>{let o=new W0(e,t),n=Q0(l);S(o.x,z4,0,0,e,t);for(let s=0;s<e*t/
60;s++)S(o.x,Ue(z4,"#b7ab92",.15+.15*n()),n()*e,n()*t,n()>.7?2:1,1);return S(o.x,"#d9d2c0",0,t-1,e,1),S(o.x,"#d9d2c0",e-1,0,1,t),o},oq=(e,t,l)=>{let o=e.w/2,n=Nt(t)/2+9;e.title(t,o,
l,{align:"center",colour:f0,lines:1});for(let s of[-1,1])for(let[r,a]of[[e.w/2-Ye-n,0],[e.w/2-Ye-n-18,3]])S(e.x,f0,s<0?o-n-r:o+n,l-7+a,Math.round(r),1)},nq=(e,[t,l],o,n,s)=>{i0(e.x,
qo[t],ho,o,n-7),e.small(l,o+12,n,{colour:f0,size:8.2,most:s})},P4=(e,t,l,o,n)=>t.forEach(({head:s,word:r},a)=>{let i=Math.min(n/t.length,64),c=Math.round(l+i*(a+.5));e.x.drawImage(
s,Math.round(c-s.width/2),o-s.height),S(e.x,qt,c-Math.floor(i/2)+2,o,Math.floor(i)-4,1),e.small(r,c,o+9,{align:"center",colour:f0,size:6.8,most:i-4})});function ir({facts:e,cut:t,look:l,
issue:o,low:n}){let s=t.box[2]-t.box[0]>168?254:212,r=n?100:Math.max(100,Math.min(236,Math.ceil(t.ground-t.box[1])+18)),a=R4(uo.w,uo.h-100+r,8),i=[1,1.5,2,3].find(p=>t.box[2]-t.box[0]<=
(s-8)*p&&t.ground-t.box[1]<=(r-16)*p)||3,c=a.w/2;a.small(o.nr,Ye,13,{colour:qt,size:7.4}),a.small(o.motto,c,13,{colour:qt,size:7.4,align:"center"}),a.small(o.month,a.w-Ye,13,{colour:qt,
size:7.4,align:"right"}),el(a,18),oq(a,o.name,38),el(a,45,2),el(a,48),a.title(e.name,c,67,{align:"center",colour:f0,most:a.w-2*Ye,lines:1});let q=Math.round((a.w-s)/2),{under:h,...d}=Qt(
s*i,r*i,Math.round((r-11)*i),t,l);y0(a.x,f0,q-1,74,s+2,r+2),a.window(q,75,h),a.far=i;let f=75+r+11;a.small(o.taken,c,f,{align:"center",colour:qt,size:7.6,most:a.w-2*Ye}),el(a,f+=6),
f+=17;let u=a.w-112;return S(a.x,f0,u-8,f-11,1,a.h-f+1),a.title(o.fashion.title,Ye,f,{colour:f0,lines:1,most:u-Ye-12}),P4(a,o.fashion.l,Ye-2,f+66,u-Ye-6),o.fashion.words.forEach((p,y)=>a.
small(p,Ye,f+91+y*11,{colour:f0,size:8,most:u-Ye-12})),a.title(o.title,u,f,{colour:f0,lines:1}),o.numbers.slice(0,5).forEach((p,y)=>nq(a,p,u,f+18+y*17,88)),{print:a,...d}}function W4(e,{
title:t,words:l,by:o},n,s,r,a,i){y0(e.x,f0,n,s,r,a),y0(e.x,f0,n+2,s+2,r-4,a-4);let c=i&&o&&o.height<=a-12&&o,q=n+(c?Math.round((r+c.width+20)/2):r/2),h=c?r-c.width-36:r-12,d=s+Math.
round((a-12-l.length*11)/2);c&&e.x.drawImage(c,n+14,s+a-7-c.height),e.small(t,q,d+9,{colour:f0,size:i?12:9.6,align:"center",most:h}),l.forEach((f,u)=>e.small(f,q,d+23+u*11,{colour:f0,
size:i?9:7.8,align:"center",most:h}))}function sq({issue:e,stories:t}){let l=R4(uo.w,uo.h,21);l.small(e.month,Ye,13,{colour:qt,size:7.4}),l.small("2",l.w-Ye,13,{colour:qt,size:7.4,
align:"right"}),el(l,18);let o=35;if(t.length){l.title(e.also,Ye,o,{colour:f0,lines:1});let a=(l.w-2*Ye+8)/t.length;o+=8,l.room=t.map((i,c)=>{let q=Math.floor(a)-8,h=Math.round(Ye+
c*a);return y0(l.x,f0,h,o,q,74),l.small(i.name,h,o+84,{colour:f0,size:8.4,most:q}),l.small(i.day,h,o+94,{colour:qt,size:7.2}),{x:h+1,y:o+1,w:q-2,h:72}}),el(l,o+101),o+=118}l.title(
e.briefly,Ye,o,{colour:f0,lines:1});let n=e.short.slice(0,t.length?5:11);n.forEach(([a,i,c],q)=>{i0(l.x,qo[a],ho,Ye,o+9+q*13),l.small(i,Ye+12,o+16+q*13,{colour:qt,size:7.6}),l.small(
c,Ye+38,o+16+q*13,{colour:f0,size:8.4,most:l.w-2*Ye-40})}),o+=16+n.length*13,e.rest&&l.small(e.rest,Ye+12,o,{colour:qt,size:8.2,most:l.w-2*Ye-14});let s=l.h-89,r=s-o;return r>70&&W4(
l,e.ads[1],Ye,o+Math.max(4,Math.round((r-100)/2)),l.w-2*Ye,Math.min(92,r-10),!0),el(l,s),l.title(e.most,Ye,s+17,{colour:f0,lines:1}),P4(l,e.stars,Ye-2,s+74,162),W4(l,e.ads[0],l.w-Ye-
108,s+8,108,74),l}function rq(e,{box:t,ground:l},o,{w:n,h:s}){let r=[1,1.5,2,3].find(f=>t[2]-t[0]<=(n-4)*f&&l-t[1]<=(s-10)*f)||3,[a,i]=[Math.round(n*r),Math.round(s*r)],{under:c,dx:q,
dy:h}=Qt(a,i,Math.round((s-7)*r),{box:t,ground:l},o),d=c.getContext("2d");return Zt(d,e,a,i),d.drawImage(e,q,h),c}var L4=e=>e===null||Number.isFinite(e)||["string","boolean","undefined"].includes(typeof e)||typeof e=="object"&&(Array.isArray(e)||Object.getPrototypeOf(e)===Object.prototype)&&Object.
values(e).every(L4),cr=e=>e.map(t=>Math.round(t*1e5)/1e5);function C4(e,t,l){let o=[],n=new Map,s=new WeakMap,r=(i,c,q)=>{if(s.has(i.px))return s.get(i.px);let[h]=Ae(c,q);kl(h.getContext(
"2d"),[{...i,m:[1,0,0,1,0,0],clip:null,fade:1}],0,0);let d=h.toDataURL(),f=d.mark?.()??d;return n.has(f)||n.set(f,o.push(d)-1),s.set(i.px,n.get(f)),n.get(f)},a=e.map(i=>(Xt(i,l,t.who)?.
parts||[]).filter(c=>!c.pet||t.who.includes(c.pet)).map(c=>{let[q,h,d,f,u,p]=c.m,y={m:cr([q,h,d,f,u-t.left,p-t.up]),...c.clip&&{clip:cr(c.clip)},...c.within&&{within:cr(c.within.map(
(b,g)=>b-(g%2?t.up:t.left)))},...(c.fade??1)<1&&{fade:Math.round(c.fade*100)/100}};return c.pack&&c.pet&&L4(c.shown)?{pet:c.pet,shown:c.shown,wears:c.wears,...y}:c.pack?{thing:r(c,
c.pack.W,c.pack.H),...y}:c.px?{thing:r(c,c.w,c.h),...y}:c.text?{text:c.text,colour:c.colour,size:c.size,...c.mid&&{mid:[c.wide,c.tall]},...y}:c.look?{look:c.look,wide:c.wide,tall:c.
tall,...y}:{colour:c.colour,wide:c.wide,tall:c.tall,...y}}));return{things:o,frames:a}}var aq=([e,t,l],o)=>o?.stages?.[e]&&!l.solo?[e,t,{...l,solo:!0,plain:!0}]:[e,t,l],gn=(e,t,l)=>e.
map(o=>o.pet?{...o,shown:aq(o.shown,l(o.pet)),pack:l(o.pet)}:"thing"in o?{...o,sheet:t[o.thing]}:o.mid?{...o,wide:o.mid[0],tall:o.mid[1]}:o);function iq(e,t=255){let l=s=>[s>>16&255,s>>8&255,s&255],o=s=>{let r=[0,0];for(let a=0;a<3;a++){let[i,c]=[255,0];for(let[q]of s){let h=l(q)[a];h<i&&(i=h),h>c&&(c=h)}c-i>r[0]&&(r=[c-
i,a])}return{l:s,long:r[0],k:r[1],n:s.reduce((a,i)=>a+i[1],0)}},n=[o([...e])];for(;n.length<t;){let s=-1,r=0;if(n.forEach((d,f)=>{let u=d.long*Math.sqrt(d.n);d.l.length>1&&u>r&&([r,
s]=[u,f])}),s<0)break;let{l:a,k:i,n:c}=n[s];a.sort((d,f)=>l(d[0])[i]-l(f[0])[i]);let q=0,h=0;for(;h<a.length-1&&q<c/2;)q+=a[h++][1];h=Math.max(1,h),n.splice(s,1,o(a.slice(0,h)),o(a.
slice(h)))}return n.map(({l:s,n:r})=>[0,1,2].map(a=>Math.round(s.reduce((i,[c,q])=>i+l(c)[a]*q,0)/r)))}function cq(e,t){let l=[],o=1<<t,n=t+1,s=n,r=o+2,a=0,i=0,c=new Map,q=d=>{for(a|=
d<<i,i+=s;i>=8;)l.push(a&255),a>>>=8,i-=8};q(o);let h=e[0];for(let d=1;d<e.length;d++){let f=h<<8|e[d],u=c.get(f);if(u!==void 0){h=u;continue}q(h),r<4096?(r===1<<s&&s<12&&s++,c.set(
f,r++)):(q(o),c=new Map,s=n,r=o+2),h=e[d]}return q(h),r===1<<s&&s<12&&s++,q(o+1),i&&l.push(a&255),l}var ll=e=>[e&255,e>>8&255],fq=()=>new Promise(e=>L(e));async function B4(e,t,l,o,n=fq){
let s=[],r=new Map;for(let p=0;;p++){let y=await l(p);if(!y)break;await n();let b=new Uint32Array(e*t),g=-1,k=0;for(let M=0,x=0;M<b.length;M++,x+=4){let A=y[x]<<16|y[x+1]<<8|y[x+2];
b[M]=A,A===g?k++:(k&&r.set(g,(r.get(g)||0)+k),g=A,k=1)}r.set(g,(r.get(g)||0)+k),s.push(b)}let a=iq(r),i=a.length,c=Math.max(2,Math.ceil(Math.log2(i+1))),q=new Map,h=p=>{let y=q.get(
p);if(y!==void 0)return y;let[b,g,k]=[p>>16&255,p>>8&255,p&255],M=1/0;return a.forEach((x,A)=>{let v=2*(x[0]-b)**2+4*(x[1]-g)**2+3*(x[2]-k)**2;v<M&&([M,y]=[v,A])}),q.set(p,y),y},d=[
Uint8Array.from([..."GIF89a".split("").map(p=>p.charCodeAt(0)),...ll(e),...ll(t),240|c-1,0,0,...Array.from({length:1<<c},(p,y)=>a[y]||[0,0,0]).flat(),33,255,11,..."NETSCAPE2.0".split(
"").map(p=>p.charCodeAt(0)),3,1,0,0,0])];for(let p=0;p<s.length;p++){let y=s[p],b=s[p-1],[g,k,M,x]=[0,0,e-1,t-1];if(b){[g,k,M,x]=[e,t,-1,-1];for(let B=0,Ie=0;B<t;B++)for(let $e=0;$e<
e;$e++,Ie++)y[Ie]!==b[Ie]&&($e<g&&(g=$e),$e>M&&(M=$e),B<k&&(k=B),x=B);M<0&&([g,k,M,x]=[0,0,0,0])}let A=M-g+1,v=x-k+1,j=new Uint8Array(A*v);for(let B=0,Ie=0;B<v;B++)for(let $e=0;$e<
A;$e++,Ie++){let Ce=(B+k)*e+$e+g;j[Ie]=b&&y[Ce]===b[Ce]?i:h(y[Ce])}let D=cq(j,c),R=[33,249,4,b?5:4,...ll(Math.max(2,Math.round(o[p]/10))),i,0];R.push(44,...ll(g),...ll(k),...ll(A),
...ll(v),0,c);for(let B=0;B<D.length;B+=255){let Ie=D.slice(B,B+255);R.push(Ie.length,...Ie)}R.push(0),d.push(Uint8Array.from(R)),await n()}d.push(Uint8Array.of(59));let f=new Uint8Array(
d.reduce((p,y)=>p+y.length,0)),u=0;for(let p of d)f.set(p,u),u+=p.length;return f}var Ot=(...e)=>{let t=e.flat(1/0).map(n=>typeof n=="number"?[n]:typeof n=="string"?[...n].map(s=>s.charCodeAt(0)):n),l=new Uint8Array(t.reduce((n,s)=>n+s.length,0)),o=0;for(let n of t)
l.set(n,o),o+=n.length;return l},R0=e=>Uint8Array.of(e>>8,e),Pe=e=>Uint8Array.of(e>>>24,e>>16,e>>8,e),kn=e=>{let t=new Uint8Array(e.length*4),l=new DataView(t.buffer);return e.forEach(
(o,n)=>l.setUint32(n*4,o)),t},N0=(e,...t)=>{let l=Ot(...t);return Ot(Pe(l.length+8),e,l)},O0=(e,t,...l)=>N0(e,Pe(t),...l),o0=e=>new Uint8Array(e),G4=Ot(Pe(65536),o0(12),Pe(65536),o0(
12),Pe(1073741824)),qq=e=>e.reduce((t,l)=>(t.at(-1)?.[1]===l?t.at(-1)[0]++:t.push([1,l]),t),[]),yn=(e,t)=>Ot(e,128|t.length>>>21,128|t.length>>>14,128|t.length>>>7,t.length&127,t);
function hq({kind:e,description:t,channels:l,rate:o,skip:n}){let s=[o0(6),R0(1),o0(8),R0(l),R0(16),o0(4),Pe(o*65536)];if(e==="opus")return N0("Opus",s,N0("dOps",0,l,R0(n),Pe(o),o0(
3)));let r=yn(3,Ot(R0(2),0,yn(4,Ot(64,21,o0(3),Pe(0),Pe(0),yn(5,t))),yn(6,Ot(2))));return N0("mp4a",s,O0("esds",0,r))}function uq(e,{rate:t,l,how:o,w:n=0,h:s=0,skip:r=0},a){let i=l.
reduce((d,f)=>d+f.long,0),c=Math.round((i-r)/t*1e3),q=l.flatMap((d,f)=>d.key?[f+1]:[]),h=qq(l.map(d=>d.long));return N0("trak",O0("tkhd",3,o0(8),Pe(e),o0(4),Pe(c),o0(12),R0(n?0:256),
o0(2),G4,Pe(n*65536),Pe(s*65536)),r?N0("edts",O0("elst",0,Pe(1),Pe(c),Pe(r),Pe(65536))):[],N0("mdia",O0("mdhd",0,o0(8),Pe(t),Pe(i),R0(21956),o0(2)),O0("hdlr",0,o0(4),n?"vide":"soun",
o0(12),"Mascots",0),N0("minf",n?O0("vmhd",1,o0(8)):O0("smhd",0,o0(4)),N0("dinf",O0("dref",0,Pe(1),O0("url ",1))),N0("stbl",O0("stsd",0,Pe(1),o),O0("stts",0,Pe(h.length),kn(h.flat())),
n?O0("stss",0,Pe(q.length),kn(q)):[],O0("stsc",0,Pe(1),Pe(1),Pe(1),Pe(1)),O0("stsz",0,Pe(0),Pe(l.length),kn(l.map(d=>d.data.length))),O0("stco",0,Pe(a.length),kn(a))))))}function dq({
picture:e,sound:t}){let l={...e,rate:9e4,how:N0("avc1",o0(6),R0(1),o0(16),R0(e.w),R0(e.h),Pe(4718592),Pe(4718592),o0(4),R0(1),o0(32),R0(24),R0(65535),N0("avcC",e.description))},o=t&&
{...t,how:hq(t)},n=[l,o].filter(Boolean),s=n.flatMap(q=>{let h=0;return q.l.map((d,f)=>{let u={t:q,i:f,when:h,data:d.data};return h+=d.long/q.rate,u})});s=s.sort((q,h)=>q.when-h.when);
let r=N0("ftyp","isom",Pe(512),"isom","iso2","avc1","mp41"),a=Math.max(...n.map(q=>q.l.reduce((h,d)=>h+d.long,0)/q.rate*1e3)),i=q=>{let h=new Map(n.map(f=>[f,[]])),d=q;for(let{t:f,
i:u,data:p}of s)h.get(f)[u]=d,d+=p.length;return N0("moov",O0("mvhd",0,o0(8),Pe(1e3),Pe(Math.round(a)),Pe(65536),R0(256),o0(10),G4,o0(24),Pe(n.length+1)),n.map((f,u)=>uq(u+1,f,h.get(
f))))},c=r.length+i(0).length+8;return Ot(r,i(c),N0("mdat",s.map(q=>q.data)))}var mq=e=>{let t=new Uint8Array(e.byteLength);return e.copyTo(t),t};async function U4(e,t,l){let o=[],
n,s=null,r=new e({output(c,q){s||=q?.decoderConfig,o.push({data:mq(c),at:c.timestamp,key:c.type==="key",us:c.duration})},error:c=>n=c});try{r.configure(t),await l(r),await r.flush()}finally{
r.state!=="closed"&&r.close()}if(n)throw n;let a=s?.description,i=a&&(ArrayBuffer.isView(a)?new Uint8Array(a.buffer,a.byteOffset,a.byteLength):new Uint8Array(a)).slice();return{l:o,
description:i}}var pq=128e3,wq=[["aac","mp4a.40.2",1024],["opus","opus",960]];async function K4(e,t=0){let{sampleRate:l,numberOfChannels:o}=e,n=Math.round(t*l),s=e.length-n;for(let[
r,a,i]of wq){let c={codec:a,sampleRate:l,numberOfChannels:o,bitrate:pq};try{if(!(await AudioEncoder.isConfigSupported(c)).supported)continue;let{l:q,description:h}=await U4(AudioEncoder,
c,async d=>{for(let f=0;f<s;f+=l){let u=Math.min(l,s-f),p=new Float32Array(u*o);for(let b=0;b<o;b++)p.set(e.getChannelData(b).subarray(n+f,n+f+u),b*u);let y=new AudioData({format:"\
f32-planar",sampleRate:l,numberOfFrames:u,numberOfChannels:o,timestamp:f/l*1e6,data:p});d.encode(y),y.close()}});if(!q.length||r==="aac"&&!h)continue;return{from:Math.round(t*1e3),
kind:r,rate:l,channels:o,step:i,description:h||new Uint8Array,l:q.map(d=>d.data)}}catch(q){console.error(q)}}return null}var F4=e=>{let t="";for(let l=0;l<e.length;l+=8192)t+=String.
fromCharCode(...e.subarray(l,l+8192));return btoa(t)},H4=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),Y4=e=>e&&{from:e.from||0,kind:e.kind,rate:e.rate,channels:e.channels,step:e.
step,about:F4(e.description),sizes:e.l.map(t=>t.length),data:F4(Ot(e.l))};function gq(e){let t=H4(e.data),l=0;return{...e,description:H4(e.about),l:e.sizes.map(o=>t.subarray(l,l+=o))}}
var kq=["avc1.640028","avc1.4d0028","avc1.42e028"],fr=()=>typeof VideoEncoder=="function"&&typeof AudioEncoder=="function";function V4(e,t){let l=0;if(t>6)for(let o of e)if((l+o)/1e3<=
t-3)l+=o;else break;return l/1e3}async function J4({w:e,h:t,draw:l,ms:o,sound:n}){let[s,r]=[e+e%2,t+t%2],a={width:s,height:r,bitrate:6e6,framerate:12,avc:{format:"avc"},latencyMode:"\
quality"},i=new OffscreenCanvas(s,r),c=i.getContext("2d"),q=null;for(let u of["prefer-software","no-preference"])for(let p of kq){let y={...a,codec:p,hardwareAcceleration:u};!q&&(await VideoEncoder.
isConfigSupported(y)).supported&&(q=y)}if(!q)throw new Error("no way to make a video here");let{l:h,description:d}=await U4(VideoEncoder,q,async u=>{let p=0;for(let[y,b]of o.entries()){
c.fillStyle="#2b2638",c.fillRect(0,0,s,r),c.drawImage(l(y),0,0);let g=new VideoFrame(i,{timestamp:p*1e3,duration:b*1e3});for(u.encode(g,{keyFrame:y%48===0}),g.close(),p+=b;u.encodeQueueSize>
4;)await new Promise(k=>L(k,5))}});if(h.length!==o.length||h.some((u,p)=>p&&u.at<=h[p-1].at))throw new Error("pictures are missing");let f=n&&gq(n);return dq({picture:{w:s,h:r,description:d,
l:h.map((u,p)=>({...u,long:o[p]*90}))},sound:f&&{...f,skip:f.kind==="opus"?312:f.step,l:f.l.map(u=>({data:u,long:f.step}))}})}var C0=(e,t,l,o,n)=>(n!==void 0&&e.at&&(e.print.hole.under=e.at(n,t?.on)),i4(e.print,l,t,e.dx,e.dy,o));var $r={};ql($r,{BOOK:()=>Y,FACE:()=>mo,GREEN:()=>Sn,INK:()=>u0,LEFT:()=>Re,PAGE:()=>De,RIGHT:()=>M0,SOFT:()=>q0,TAB:()=>ht,alone:()=>ko,asks:()=>Or,besides:()=>An,blank:()=>On,cardPages:()=>gr,
clip:()=>li,corners:()=>ti,cover:()=>kr,dayPages:()=>pr,doll:()=>yr,drawn:()=>po,face:()=>br,fold:()=>xl,head:()=>xn,label:()=>sl,mark:()=>go,numbers:()=>Ol,open:()=>Wt,paperPages:()=>wr,
pose:()=>ut,printBook:()=>En,ribbon:()=>dt,seatsOf:()=>oi,shelves:()=>Mr,soft:()=>ne,spot:()=>n0,tape:()=>dr,turn:()=>$l,under:()=>zt,wardrobe:()=>xr,whole:()=>wo,write:()=>yo});var u0="#4a3a30",q0="#94806a",Mn="#fdf4df",nl="#eddfc1",X4="#e3d3b2",b0=["#5b2c22","#7d4030","#96523d","#b06b50"],Ve=["#8a5a1c","#d59a34","#f5cf6b","#fff0b3"],Y={w:736,h:452,x:10,y:48,
wide:690,tall:384},{x:$0,y:U0,wide:B0,tall:Ml}=Y,S0=$0+16,xe=U0+10,tt=329,K0=Ml-22,ol=S0+tt,De={x:S0,y:xe,w:tt,h:K0},Re=S0+18,M0=ol+20;function po(e,t,l,o=e.wear[0].id,n=e.colours[0]?.
id){e.anims[t]||(t=[e.states.idle].flat(2).find(f=>e.anims[f]));let[s,r]=Ae(e.W,e.H),a=[e.states.idle].flat(2).includes(t);vt(s,e.W,e.H,a?ks(e,o,n,{id:t,f:l,dir:-1,solo:1}):e.draw(
t,l,{dir:-1,...e.dress?.(o,n),solo:1}));let{data:i}=r.getImageData(0,0,e.W,e.H),[c,q,h,d]=[e.W,e.H,0,0];for(let f=0,u=3;f<e.H;f++)for(let p=0;p<e.W;p++,u+=4)i[u]>90&&(c=Math.min(c,
p),h=Math.max(h,p+1),q=Math.min(q,f),d=f+1);return[s,i,[c,q,h,d]]}function ut(e,t,l,o,n,s){let[r,,a]=po(e,t,l,o,s),[i,c,q,h]=a;n&&(i+=Math.round(n[0]*(q-i)),q=i+Math.min(n[1],q-i),
c+=n[3]||0,h=Math.min(h,c+n[2]));let[d,f]=Ae(q-i,h-c);return f.drawImage(r,-i,-c),d}function xn(e,t,l,o,n){let s=ut(e,"idle",0,o,void 0,n),{width:r,height:a}=s,{data:i}=s.getContext(
"2d").getImageData(0,0,r,a),c=new Int32Array(r*a),q=[0];for(let k=0,M=0;k<r*a;k++){if(c[k]||i[k*4+3]<=90)continue;let x=[k];c[k]=++M;for(let A of x)for(let[v,j]of[[-1,0],[1,0],[0,-1],
[0,1],[-1,-1],[1,-1],[-1,1],[1,1]]){let D=A%r+v,R=Math.floor(A/r)+j,B=R*r+D;D<0||R<0||D>=r||R>=a||c[B]||i[B*4+3]<=90||(c[B]=M,x.push(B))}x.length>q.length&&(q=x)}let h=q.map(k=>k%r),
d=q.map(k=>Math.floor(k/r)),[f,u]=[h,d].map(k=>k.reduce((M,x)=>Math.min(M,x))),[p,y]=[h,d].map(k=>k.reduce((M,x)=>Math.max(M,x))+1),[b,g]=Ae(Math.min(t,p-f),Math.min(l,y-u));return g.
drawImage(s,-f,-u),b}var On=e=>{let{data:t}=e.getContext("2d").getImageData(0,0,e.width,e.height),l=0;for(let o=3;o<t.length;o+=4)t[o]>90&&l++;return l>e.width*e.height*.8},yq=(e,t)=>{
let[l,o]=Ae(e.width,e.height);return o.drawImage(e,0,0),o.globalCompositeOperation="source-in",S(o,t,0,0,l.width,l.height),l},ne=(e,t,l,o,n,s,r=1)=>{for(let a=0;a<r;a++)S(e,t,l+r-a,
o+a,n-2*(r-a),1),S(e,t,l+r-a,o+s-1-a,n-2*(r-a),1);S(e,t,l,o+r,n,s-2*r)},zt=(e,t,l,o,n,s=3)=>{for(let r=1;r<=s;r++)S(e,`rgba(94,62,30,${.2-r*.045})`,t+r,l+r,o,n)};function ei(e,t,l,o,n){
ne(e,Me,t,l,o,n,3),ne(e,b0[1],t+2,l+2,o-4,n-4,2);let s=Q0(5);for(let r=0;r<o*n/26;r++){let a=t+3+s()*(o-8),i=l+3+s()*(n-6);S(e,s()>.5?Ue(b0[1],b0[2],.45):Ue(b0[1],b0[0],.35),a,i,s()>
.6?2:1,1)}S(e,b0[3],t+4,l+2,o-8,1),S(e,b0[2],t+3,l+3,o-6,1),S(e,b0[2],t+2,l+4,1,n-8),S(e,b0[0],t+3,l+n-4,o-6,2),S(e,b0[0],t+o-4,l+4,2,n-8)}function ur(e,t,l,o,n,s=26){for(let r=0;r<
s;r++)for(let a=0;a<s-r;a++){if(a+r<3)continue;let i=a+r>s-4||a<2||r<2,c=(a+r*2)/(s*1.5);S(e,a+r>s-3?Me:i?Ve[2]:a===r+3||a===r+4?Ve[3]:c<.32?Ue(Ve[1],Ve[2],.5):Ve[1],t+o*a,l+n*r)}for(let[
r,a]of[[7,7],[15,4],[4,15]])S(e,Ve[0],t+o*r-1,l+n*a-1,3,3),S(e,Ve[3],t+o*r,l+n*a)}var bq=(e,t,l,o,n)=>{for(let s=t;s<t+o-4;s+=7)for(let r of[l,l+n])S(e,"#e8b98a",s,r,4,1),S(e,b0[0],
s,r+1,4,1);for(let s=l+3;s<l+n-4;s+=7)for(let r of[t,t+o])S(e,"#e8b98a",r,s,1,4),S(e,b0[0],r+1,s,1,4)};function $n(e){e.lies=[],e.spots=[],e.over=Ae(e.w,e.h)[0],e.top=e.over.getContext(
"2d")}var n0=(e,t,l,o,n,s,r,a)=>e.spots.push({does:t,x:l,y:o,w:n,h:s,label:r,...a}),Sn="#5c9a63",Mq={days:["#d9534a",[".w...w.","wwwwwww","w.....w","w.w.w.w","w.....w","w.w.w.w","w\
wwwwww"],0],cards:["#4f83cc",["..wwwww","..w...w","wwwww.w","w...w.w","w...w.w","w...www","wwwww.."],0],stories:[Sn,[".wwwwww..","w.w....w.",".ww....w.","..w.w..w.","..w..w.ww","..\
w.....w","..wwwwww."],1],thanks:["#c98a2b",[".ww.ww.","wwwwwww","wwwwwww","wwwwwww",".wwwww.","..www..","...w..."],0]},wo=e=>{let t;do t=e.next();while(!t.done);return t.value};function*Wt(e,t,l,o){
let n=new W0(Y.w,Y.h),{x:s}=n;$n(n),n.news=o;for(let a=5;a>0;a--)ne(s,"rgba(24,16,40,.07)",$0-2,U0+a+3,B0+4,Ml+1,3);(o?.tabs||["days","cards"]).forEach((a,i)=>{let c=a===e,q=U0+26+
i*50,h=c?34:27,[d,f,u]=Mq[a];ne(s,Me,$0+B0-6,q,h+6,40,2),ne(s,d,$0+B0-6,q+1,h+5,38,2),S(s,Ue(d,"#ffffff",.4),$0+B0,q+1,h-3,1),S(s,Ue(d,"#000000",.25),$0+B0,q+38,h-3,1);for(let p=0;p<
5;p++)S(s,`rgba(20,10,20,${.3-p*.05})`,$0+B0+p,q+1,1,38);i0(s,f,{w:"#ffffff"},$0+B0+(c?12:9)-u,q+8),n0(n,{tab:a},$0+B0,q,h,40,mr(t,t(`book_${a}`),o?.[a]),{on:c,lit:[0,1,1,1]}),n.small(
t(`book_${a}`),$0+B0+(c?16:13),q+28,{colour:"#ffffff",align:"center",size:7.6}),go(n,$0+B0+h-7,q+3,o?.[a])}),yield,ei(s,$0,U0,B0,Ml),yield;for(let[a,i,c,q]of[[$0+2,U0+2,1,1],[$0+B0-
3,U0+2,-1,1],[$0+2,U0+Ml-3,1,-1],[$0+B0-3,U0+Ml-3,-1,-1]])ur(s,a,i,c,q,22);for(let a=4;a>=0;a--)S(s,a%2?"#c9b48a":"#f3e6c6",S0-a*2,xe+a,tt*2+a*4,K0),S(s,"#a58c62",S0-a*2,xe+a+K0-1,
tt*2+a*4,1);S(s,Mn,S0,xe,tt*2,K0);let r=Q0(11);for(let a=0;a<900;a++)S(s,r()>.5?"#f8ebcf":"#fffaeb",S0+r()*(tt*2-2),xe+r()*(K0-1),r()>.7?2:1,1);yield;for(let a=0;a<K0;a++){a%100===
99&&(yield);for(let i=0;i<30;i++){let c=(1-i/30)**2;for(let q of l?[]:[ol-1-i,ol+i])c>ft(q,a)*1.15&&S(s,i<2?"#cbb185":i<6?"#e2cfa8":"#f3e6c8",q,xe+a);if(i<10)for(let q of[S0+i,S0+tt*
2-1-i])(1-i/10)*.55>ft(q,a)&&S(s,"#f3e5c5",q,xe+a)}}if(l)return n;for(let a=0;a<K0;a+=1)S(s,"#a98a5c",ol,xe+a);for(let a=0;a<4;a++){let i=xe+40+a*92;S(s,"#fff8e6",ol-1,i,3,14),S(s,
"#c5aa7c",ol+2,i,1,14)}return n}function dt(e,t="#c8414b",l=ol-14){e.ribbon=t;let{top:o}=e,n=U0+Ml+14;for(let s=xe-1;s<n;s++){let a=Math.max(0,s-n+5);for(let i=0;i<9;i++)Math.abs(i-
4)<a||S(o,i<1||i>7?Ue(t,"#000000",.32):i<3?Ue(t,"#ffffff",.24):t,l+i+0,s);s<xe+K0&&S(e.x,"rgba(94,62,30,.16)",l+9+0,s,2,1)}}var qr={stripes:(e,t)=>(e+t)%8<4?"#f2a6b0":"#fbd9dc",dots:(e,t)=>e%
7===3&&t%6===2||e%7===0&&t%6===5?"#ffffff":"#8fc6b4",check:(e,t)=>["#f7dc8b","#eebf5e","#f2cd74"][Math.floor(e/3)%2+Math.floor(t/3)%2],snow:(e,t)=>e%9===4&&t>2&&t<8||t===5&&e%9>1&&
e%9<7?"#ffffff":"#7fa7dd"};function dr(e,t,l,o=40,n="stripes"){let{top:r}=e;for(let a=0;a<11;a++)for(let i=0;i<o;i++)(i===0||i===o-1)&&a%2||(r.globalAlpha=.9,S(r,a===0?Ue(qr[n](i,a),
"#ffffff",.4):a===10?Ue(qr[n](i,a),"#6b4a3a",.25):qr[n](i,a),t+i,l+a));r.globalAlpha=1}function ti(e,t,l,o,n,s="#3b3448"){for(let[a,i,c,q]of[[t-2,l-2,1,1],[t+o+1,l-2,-1,1],[t-2,l+n+
1,1,-1],[t+o+1,l+n+1,-1,-1]])for(let h=0;h<13;h++)for(let d=0;d<13-h;d++)S(e.top,d+h>10?Ue(s,"#ffffff",.35):s,a+c*d,i+q*h)}function li(e,t,l){let o=["..kkkkk..",".kssssdk.","ksdkkk\
sdk","ksk...ksk","kskkk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk"],n=["ksksk.ksk","kskskkksk",".k.ksssk.","....kkk.."];i0(e.top,[...o,
...n],{k:"#54607c",s:"#dfe7f5",d:"#a9b6d0"},t,l)}function bn(e,t,l,o,n){zt(e.x,o+1,n+1,t.print.w-2,t.print.h-2),e.lies.push({laid:t,cut:l,x:o,y:n})}var xq=["....w....",".w..w..w.",
"..w.w.w..","...www...","wwwwwwwww","...www...","..w.w.w..",".w..w..w.","....w...."];function Oq(e,t,l){let{top:o}=e,n=Q0(3);for(let s=0;s<74;s++){let r=t-s,a=l+Math.round(s*.3+3*Math.
sin(s/16));for(let i of[-1,1]){let c=5+Math.floor(n()*5)-Math.floor(s/20);if(s%2)for(let q=1;q<c;q++)S(o,q>c-3?"#58a37c":q%3?"#2f7a5c":"#24614c",r-Math.round(q*.8),a+i*q)}S(o,"#7a4\
f36",r,a,1,2)}for(let[s,r,a]of[[16,12,"#e2574c"],[40,17,"#f0b93f"],[60,22,"#5f8fd0"]])S(o,"#8a6a47",t-s+3,l+r-3,1,3),ne(o,Me,t-s-1,l+r-1,9,9,2),ne(o,a,t-s,l+r,7,7,2),S(o,Ue(a,"#fff\
fff",.65),t-s+1,l+r+2,2,2),S(o,Ue(a,"#000000",.25),t-s+2,l+r+6,4,1)}var Z4={gus:["...o...","o..o..o","o..o..o","ooooooo",".ooooo.","..ooo..","...o..."],bruno:["..o.o..","o.o.o.o","\
o.....o","..ooo..",".ooooo.",".ooooo.","..o.o.."],rollo:[".oo.oo.",".oo.oo.","..o.o..","..ooo..","...oo..","...o...","......."]};function $q(e,t,l,o,n,s="#e4d2ab"){for(let r=0;r<n;r++){
let a=(Z4[t]||Z4.bruno).map(c=>c),i=a[0].split("").map((c,q)=>a.map(h=>h[q]).reverse().join(""));i0(e.x,i,{o:s},l+r*12,o+(r%2?6:0)-Math.round(4*Math.sin(r/3)))}}var mr=(e,t,l)=>l?`${t}\
. ${e(l>1?"book_new_n":"book_new_1",{n:l})}`:t;function go(e,t,l,o){o&&(ne(e.top,Me,t-8,l-6,15,14,3),ne(e.top,"#e2574c",t-7,l-5,13,12,2),e.high=[...e.high||[],{text:o>9?"9+":String(
o),x:t-.5,y:l+4,colour:"#ffffff",align:"center",size:8.4,most:12}])}function sl(e,t,l,o,n){ne(e.top,Me,l,o,n,13,2),ne(e.top,"#e2574c",l+1,o+1,n-2,11,2),e.high=[...e.high||[],{text:t,
x:l+n/2,y:o+9.2,colour:"#ffffff",align:"center",size:7.4,most:n-6}]}var Sq={winter:[xq,{w:"#a9c4ea"}],spring:[[".pp.pp.","ppppppp",".ppypp.","ppyyypp",".ppypp.","ppppppp",".pp.pp."],
{p:"#f6b9cf",y:"#f3c74b"}],summer:[["...y...",".y...y.","..yyy..","y.yyy.y","..yyy..",".y...y.","...y..."],{y:"#f3b93f"}],autumn:[["...o...",".o.o.o.",".ooooo.","ooorooo",".ooroo.",
"...r...","...r..."],{o:"#e08a45",r:"#b3532b"}]};function*pr(e,t){let l=yield*Wt("days",t,e.half,e.news),{x:o}=l,n=new Date(e.at);yield,zt(o,Re,xe+13,38,42),ne(o,Me,Re-1,xe+12,40,44,
2),ne(o,"#fffdf7",Re,xe+13,38,42,1),ne(o,"#d9534a",Re,xe+13,38,14,1),S(o,"#b53d37",Re,xe+26,38,1);for(let b of[9,27])S(o,Me,Re+b,xe+10,3,6),S(o,"#dfe7f5",Re+b+1,xe+10,1,5);l.small(
d4(e.at),Re+19,xe+24,{colour:"#ffffff",align:"center",size:7.4}),l.title(String(n.getDate()),Re+19,xe+48,{align:"center",colour:u0}),l.title(u4(e.at),Re+48,xe+34,{colour:u0}),l.small(
e.under,Re+48,xe+49,{colour:q0,size:9});let s=(b,g,k,M)=>{bn(l,g.laid,g.cut,k,M),n0(l,{take:b.id},k,M,g.laid.print.w,g.laid.print.h,b.name),b.waits?sl(l,t("book_waits"),k+g.laid.print.
w-34,M-5,40):b.fresh&&sl(l,t("book_new"),k+g.laid.print.w-24,M-7,30)},[r,...a]=e.moments;if(r){let{w:b}=r.laid.print,g=Re+Math.round((284-b)/2);s(r,r,g,xe+68),dr(l,g+Math.round(b/2)-
25,xe+62,50,e.season==="winter"?"snow":"check")}else l.small(t("book_none"),Re+142,xe+140,{colour:q0,size:9,align:"center"});let i=xe+232;e.lines.slice(0,6).forEach(([b,g],k)=>{i0(
o,qo[b],ho,Re+2,i+k*17-7),l.small(g,Re+15,i+k*17,{colour:u0,size:9,most:268})});for(let b=0;e.first&&b<6;b++)for(let g=0;g<284;g+=3)S(o,X4,Re+2+g,i+4+b*17,2,1);$q(l,e.feet,Re+112,i+
85+13,11),yield;let c=a[0]?.wide,[q,h,d]=c?[a[0],null,a[1]]:a;if(q){let b=c?M0+Math.round((292-q.laid.print.w)/2):M0+4;s(q,q,b,xe+(c?30:20)),ti(l,b,xe+(c?30:20),q.laid.print.w,q.laid.
print.h)}h&&(s(h,h.card,M0+148,xe+52),li(l,M0+166,xe+44)),d&&(s(d,d,M0+14,xe+190),dr(l,M0+14+38,xe+185,40,"stripes")),yield;let f=xe+(h?80+h.card.laid.print.h:c||q?214:60),u=d||h?M0+
146:M0+4,p=Math.floor((xe+K0-24-f)/17)+1,y=M0+288-u;for(let b=0;e.first&&b<p;b++)for(let g=0;g<y;g+=3)S(o,X4,u+g,f+4+b*17,2,1);e.first&&(l.note={x:u,y:f-12,w:y,h:p*17,step:17,size:9}),
e.season==="winter"&&Oq(l,S0+tt*2-1,xe+2);for(let[b,g]of[[262,24],[240,38],[276,44]])i0(o,...Sq[e.season],Re+b,xe+g);return Ol(l,e.page),$l(l,e.turns,t,e.news),dt(l),e.sits&&l.top.
drawImage(e.sits,Re+190,U0+3-e.sits.height),l}var Ol=(e,t)=>{e.small(String(t),S0+18,xe+K0-5,{colour:q0,size:8}),e.small(String(t+1),S0+tt*2-18,xe+K0-5,{colour:q0,size:8,align:"rig\
ht"})};function $l(e,[t,l]=[],o,n){t&&xl(e,-1,S0,o,n?.back),l&&xl(e,1,S0+tt*2-1,o,n?.on)}function xl(e,t,l,o,n){let s=xe+K0-1,r=17;for(let a=0;a<r;a++)for(let i=0;i<r-a;i++){let c=i+
a>r-3?"#c5aa7c":i+a>r-6?"#fffaf0":i+a>r-12?"#f1e3c4":"#e6d5b0";S(e.top,c,l-t*i,s-a)}n0(e,{turn:t},t<0?l:l-38,s-38,39,39,mr(o,o(`book_${t<0?"back":"on"}`),n),{fold:t}),go(e,t<0?l+22:
l-14,s-14,n)}function*wr({month:e,front:t,inside:l,name:o,page:n,turns:s,half:r,news:a,fresh:i},c){let q=yield*Wt("days",c,r,a),[h,d,f]=[Re-6,M0-6,xe+12],{print:u}=t.laid;return bn(
q,t.laid,t.cut,h,f),bn(q,{print:l.print},null,d,f),n0(q,{paper:e},h,f,u.w,u.h,o),i&&sl(q,c("book_new"),h+u.w-44,f-9,30),l.stories.forEach((p,y)=>{let b=l.print.room[y];q.lies.push(
{picture:p.picture,x:d+b.x,y:f+b.y,w:b.w,h:b.h}),n0(q,{take:p.id},d+b.x,f+b.y,b.w,b.h,p.name)}),Ol(q,n),$l(q,s,c,a),dt(q),q}function Aq(e,t,l,o=88){let{x:n}=e;S(n,nl,t-4,l-4,o+8,140),
y0(n,"#d5c29a",t-4,l-4,o+8,140),S(n,"#fff9ea",t-3,l+135,o+6,1);for(let s=t-1;s<t+o;s+=5)S(n,"#c3ab7d",s,l+134,3,1);for(let s=l;s<l+130;s+=5)for(let r of[t-3,t+o+2])S(n,"#c3ab7d",r,
s,1,3)}function hr(e,t,l,o=88){let{top:n}=e;for(let s=14;s<133;s++)for(let[r,a,i]of[[o*.9,9,"24"],[o*.9+14,3,"1c"]]){let c=Math.round(r-(s-14)*.55),q=Math.max(0,c),h=Math.min(o,c+a);
h>q&&S(n,`#ffffff${i}`,t+q,l+s,h-q,1)}for(let s=0;s<o;s++){let r=Math.abs(s-o/2+.5),a=r<15?14+Math.round(Math.sqrt(225-r*r)*.5):14;S(n,"#ffffff66",t+s,l+a,1,1)}}var ht={w:46,h:42};
function oi(e,t,l){let o=l?ht.w-2:ht.w,n=l?S0:S0+8,s=l?338:tt*2-16,r=e.length,a=Math.floor((s-o)/Math.max(1,r-1));if(a>=o)return e.map((q,h)=>({a:n+h*Math.min(o+4,a),w:o,seen:o}));
let i=e.indexOf(t),c=Math.floor((s-2*o)/Math.max(1,r-2));return e.map((q,h)=>({a:n+h*c+(h>i?o-c:0),w:o,seen:h===i||h===r-1?o:c}))}function ni(e,t,l,o,n,s,r){let a=o-(s?4:0),i=U0+18-
a;ne(e,Me,l,a,n,i,3),ne(e,Ue(t.colour,"#ffffff",r?.5:.18),l+1,a+1,n-2,i,3),S(e,Ue(t.colour,"#ffffff",.75),l+4,a+1,n-8,1),e.drawImage(t.head,l+Math.round((n-t.head.width)/2),a+3+ht.
h-t.head.height)}var Eq=(e,t,l)=>o=>{let[n,s]=Ae(t,ht.h+6),r={top:s};ni(s,e,0,4,t,!0,!0),go(r,t-9,6,l);let[a,i]=Ae(n.width*o,n.height*o);return i.drawImage(n,0,0,a.width,a.height),
yo(i,o,r.high),a};function*gr({who:e,crew:t,slots:l,kept:o,page:n,turns:s,half:r,news:a},i){let c=yield*Wt("cards",i,r,a),{x:q}=c,h=U0-ht.h-2,d=oi(t.map(k=>k.id),e.id,r),f=Ae(Y.w,Y.
h);t.forEach((k,M)=>{let{a:x,w:A,seen:v}=d[M],j=k.id===e.id,D=!j&&a?.of(k.id);ni(f[1],k,x,h,A,j,j),n0(c,{who:k.id},x,h-4,v,ht.h+6,mr(i,k.name,D),{on:j,...v<A?{rise:Eq(k,A,D)}:{lit:[
1,5,1,0]}})}),yield;let u=Ae(Y.w,Y.h);u[1].drawImage(c.c,0,0),q.clearRect(0,0,Y.w,Y.h),q.drawImage(f[0],0,0),q.drawImage(u[0],0,0),yield,ne(q,Me,Re-1,xe+6,50,49,4),ne(q,Ve[1],Re,xe+
7,48,47,4),ne(q,Ue(e.colour,"#ffffff",.62),Re+2,xe+9,44,43,3),q.drawImage(e.head,Re+2+Math.round((44-e.head.width)/2),xe+52-e.head.height),c.title(e.name,Re+58,xe+29,{colour:u0}),c.
small(e.count,Re+284,xe+28,{colour:q0,size:9,align:"right"});let p=e.all,y=226;ne(q,Me,Re+58,xe+38,y,11,2),ne(q,"#fff9ea",Re+59,xe+39,y-2,9,1);for(let k=0;k<p;k++){let M=Re+60+Math.
round(k*(y-4)/p),x=Re+60+Math.round((k+1)*(y-4)/p)-1,A=["#ff9fb2","#ffc78f","#f7dc74","#a9ecb4","#9fdcff","#c3b2ff"][k%6];S(q,k<e.got?A:"#eadcbb",M,xe+40,x-M,7),k<e.got&&(S(q,"#fff\
fffaa",M,xe+40,x-M,2),S(q,"#00000022",M,xe+46,x-M,1))}let b=(k,M)=>[(k?M0+4:Re)+M%3*98,xe+63+Math.floor(M/3)*144],g=function*(k,M){let x=0;for(let A of M){yield;let[v,j]=b(k,x),D=A?.
laid?A.laid.print.w:88;if(Aq(c,v,j,D),A?.laid)bn(c,A.laid,A.cut,v,j),n0(c,{take:A.id},v,j,D,132,A.name),hr(c,v,j,D),A.fresh&&sl(c,i("book_new"),v+D-24,j-7,30);else if(A?.shape){ne(
q,"#dfcda5",v+4,j+4,80,124,2);for(let $e=0;$e<124;$e++)for(let Ce=0;Ce<80;Ce++)(Ce+$e)%8===0&&(Ce-$e+800)%8===0&&S(q,"#d3bf93",v+4+Ce,j+4+$e);let R=yq(A.shape,"#bda678"),[B,Ie]=Ae(
78,84);Ie.drawImage(R,Math.round(39-R.width/2),82-R.height),q.drawImage(B,v+5,j+6),c.small(A.hint,v+44,j+108,{colour:"#8f7849",align:"center",size:7.6,most:74}),c.small(A.nr,v+44,j+
120,{colour:"#a8925f",align:"center",size:7}),hr(c,v,j,D)}else hr(c,v,j,D);x+=D>100?2:1}};return yield*g(0,l),c.title(i("book_rest"),M0+4,xe+29,{colour:u0}),c.small(e.rest,M0+4,xe+
45,{colour:q0,size:9}),yield*g(1,o),Ol(c,n),$l(c,s,i,a),t.forEach((k,M)=>go(c,d[M].a+d[M].seen-5,h+2,k.id!==e.id&&a?.of(k.id))),dt(c,"#4f83cc"),c}function kr({crew:e,name:t,count:l,
since:o},n){let a=new W0(372,452),{x:i}=a,c=14,q=22,h=332,d=404;$n(a);for(let M=5;M>0;M--)ne(i,"rgba(24,16,40,.07)",c-2,q+M+3,h+6,d+1,3);ne(i,Me,c+6,q+4,h,d-5,3);for(let M=0;M<5;M++)
S(i,M%2?"#c9b48a":"#f3e6c6",c+h+M,q+7,1,d-11);ei(i,c,q,h,d);for(let M=0;M<24;M++)S(i,`rgba(30,10,10,${[.35,.2,.1,.05][Math.min(3,Math.abs(M-21))]??0})`,c+2+M,q+4,1,d-8);for(let M of[
40,120,270,350])S(i,Ve[0],c+2,q+M+5,20,1),S(i,Ve[1],c+2,q+M,20,5),S(i,Ve[3],c+2,q+M+1,20,1);bq(i,c+34,q+12,h-48,d-25),ur(i,c+h-3,q+2,-1,1,40),ur(i,c+h-3,q+d-3,-1,-1,40);let f=c+54,
u=q+108,p=244,y=190;ne(i,b0[0],f-7,u-7,p+14,y+14,5),ne(i,Ve[0],f-5,u-5,p+10,y+10,4),ne(i,Ve[2],f-4,u-4,p+8,y+8,3),ne(i,Ve[1],f-3,u-3,p+6,y+6,3),y0(i,Me,f-1,u-1,p+2,y+2);let b=e.view(
p,y);i.drawImage(b,f,u);for(let M=0;M<y;M++){let x=Math.round(p*.8-M*.7);for(let[A,v]of[[0,20],[28,5]]){let j=Math.max(0,x+A),D=Math.min(p,x+A+v);D>j&&S(i,"#ffffff1c",f+j,u+M,D-j,1)}}
n0(a,{tab:"days"},c,q,h,d,n("book_open"),{lit:[h,0,0,0]});let g=f+p/2;ne(i,b0[0],g-87,q+31,174,52,5),ne(i,Ve[0],g-85,q+33,170,48,4),ne(i,Ve[2],g-84,q+34,168,46,3),ne(i,Ve[1],g-82,q+
36,164,42,3),ne(i,Mn,g-81,q+37,162,40,3),y0(i,nl,g-78,q+40,156,34),a.title(t,g,q+63,{colour:b0[0],align:"center"}),(M=>{for(let x=0;x<70;x++)for(let A of[-1,1])S(i,x%9===8?Ve[3]:Ve[1],
g+A*(12+x),M);i0(i,["...g...","..gwg..",".gwggg.","gwggggg",".ggggg.","..ggg..","...g..."],{g:Ve[1],w:Ve[3]},g-3,M-3)})(q+326),a.small(l,g,q+350,{colour:Ve[2],align:"center",size:9.6}),
a.small(o,g,q+364,{colour:"#d8a583",align:"center",size:8.4});for(let M=q+d-4;M<448;M++)for(let x=0;x<9;x++)Math.abs(x-4)>=M-452+9&&S(i,x<1||x>7?"#8d2c35":x<3?"#dc6d73":"#c8414b",c+
60+x,M);return a}function si({laid:e,cut:t,w:l,tall:o,below:n,foot:s=0}){let{w:r,h:a}=e.print,i=n?a+14:0,c=n?i+o:Math.max(a,o),q=n?36+l:40+r+20+l,h=40+c+s,d=new W0(q,h),{x:f}=d,u=n?
Math.round((q-r)/2):16,p=n?18:16+Math.round((c-a)/2);$n(d);for(let y=4;y>0;y--)ne(f,"rgba(24,16,40,.07)",2-y/2,y+3,q-6,h-8,4);return ne(f,Me,3,2,q-6,h-7,4),ne(f,b0[1],4,3,q-8,h-9,4),
ne(f,b0[3],5,3,q-10,1,0),ne(f,Mn,8,7,q-16,h-17,3),d.lies.push({laid:e,cut:t,x:u,y:p}),zt(f,u+1,p+1,r-2,a-2),{p:d,x:f,W:q,high:c,down:i,left:u,top:p,c:n?18:r+40}}function ri(e,{laid:t,
left:l,top:o},n,s){let{hole:r}=t.print;return n.map(([a,i,c])=>{let q=Math.max(0,c[0]+t.dx),h=Math.max(0,c[1]+t.dy),d=Math.min(r.w,c[2]+t.dx)-q,f=Math.min(r.h,c[3]+t.dy)-h,u=[l+r.x+
q,o+r.y+h,d,f];return d>4&&f>4&&n0(e,s(a),...u,i,{lit:[0,0,0,0]}),[a,u]})}var ai=(e,t,l,o)=>{i0(e.x,["kk...kk",".kk.kk.","..kkk..","..kkk..",".kk.kk.","kk...kk"],{k:q0},t-26,l+18),
n0(e,o,t-31,l+12,18,18,"close")};function ii(e,t,l,o,n,s,r){let a=(r-4)/t.length;ne(e.x,nl,n-1,s,r-2,20,2),t.forEach(([i,c],q)=>{let h=Math.round(n+q*a),d=Math.floor(a);i===l&&(ne(
e.x,Me,h,s+1,d,18,2),ne(e.x,"#fffdf7",h+1,s+2,d-2,16,2)),e.small(c,h+d/2,s+13,{colour:i===l?u0:q0,align:"center",size:9,most:d-6}),n0(e,o(i),h,s+1,d,18,c,{on:i===l,lit:[1,1,1,1]})})}
function ci(e,t,l,o,n){let s=n-2-6*(t.length-1),r=l-1;for(let[a,i,c,q]of t){let h=Math.round(s*c);ne(e.x,Me,r,o,h,24,3),ne(e.x,q?"#d99a2b":nl,r+1,o+1,h-2,22,2),ne(e.x,q?"#f3c74b":"\
#fffdf7",r+1,o+1,h-2,19,2),e.small(a,r+h/2,o+14,{colour:u0,align:"center",size:9.6,most:h-8}),n0(e,i,r,o,h,24,a,{lit:[1,1,1,2]}),r+=h+6}}var yr=(e,t,l)=>ut(e,"idle",0,t,void 0,l);function br(e,t,l,o,n){
let[s,,[r,a]]=po(e,"idle",0,t,l),[i,c]=e.mouth||[e.body.w*.4,e.body.h*.5],[q,h]=Ae(o,n);return S(h,"#fffdf7",0,0,o,n),h.drawImage(s,-Math.max(r-3,Math.round(e.feet.x-i-o*.42)),-Math.
min(e.feet.y+1-n,Math.max(a-2,Math.round(e.feet.y-c-n*.62)))),q}var mo=32,fi=e=>e>6?270:222,An=e=>Math.min(45,Math.floor((fi(e)+2)/e)),Q4=186,Mr=e=>e.every(t=>t.height<=51)?3:2;function xr({
laid:e,cut:t,name:l,under:o,people:n,who:s,kinds:r,kind:a,items:i,rows:c,pages:q,hint:h,keys:d,close:f,below:u}){let{w:p}=e.print,y=u?Math.max(270,p):222,b=si({laid:e,cut:t,w:y,tall:322,
below:u}),{p:g,x:k,W:M,c:x,down:A}=b,v=(y+2)/3,j=Math.floor(v)-4,D=Q4/c-4;g.title(l,x,A+33,{colour:u0,most:y-26,lines:1}),g.small(o,x,A+48,{colour:q0,size:9,most:y-4}),ai(g,M,A,f);
let R=ri(g,{laid:e,...b},n,_e=>({dress:_e})).find(([_e])=>_e===s)?.[1];R&&n.length>1&&i0(g.top,["kkkkkkkkk","kyyyyyyyk",".kyyyyyk.","..kyyyk..","...kyk...","....k...."],{k:Me,y:Ve[2]},
Math.round(R[0]+R[2]/2)-4,Math.max(b.top+e.print.hole.y+1,R[1]-8));let B=A+60;r.length>1&&ii(g,r,a,_e=>({kind:_e}),x,B,y),B+=28,i.forEach(([_e,be,Ke,Be],A0)=>{let s0=Math.round(x-1+
A0%3*v),d0=B+Math.floor(A0/3)*(D+4),{width:Qe,height:w0}=Ke,g0=[1,1.5,2].find(Ze=>Qe<=(j-2)*Ze&&w0<=(D-6)*Ze)||3;ne(k,Me,s0,d0,j,D,2),ne(k,Be?"#fdeeb8":"#fffdf7",s0+1,d0+1,j-2,D-2,
1),S(k,Be?"#f3d98c":nl,s0+2,d0+D-9,j-4,7),g.lies.push({picture:Ke,x:s0+Math.round((j-Qe/g0)/2),y:d0+D-5-Math.round(w0/g0),w:Qe/g0,h:w0/g0}),Be&&[Ve[2],Ve[1]].forEach((Ze,e0)=>y0(g.
top,Ze,s0-e0-1,d0-e0-1,j+2+2*e0,D+2+2*e0)),n0(g,{piece:_e},s0,d0,j,D,be,{on:Be,lit:[1,1,1,1]})}),B+=Q4;let[Ie,$e]=q,Ce=(_e,be,Ke)=>{let Be=_e<0?Ie>0:Ie<$e-1;i0(k,Ke,{k:Be?u0:"#d9cb\
ae"},be,B+4),Be&&n0(g,{turn:_e},be-7,B-2,19,18,String(Ie+_e+1),{lit:[0,0,0,0]})};return h&&g.small(h,x,B+10,{colour:q0,size:8.4,most:y-66}),$e>1&&(Ce(-1,x+y-56,["..kk",".kk.","kk..",
".kk.","..kk"]),g.small(`${Ie+1} / ${$e}`,x+y-30,B+10,{colour:u0,size:9,align:"center"}),Ce(1,x+y-9,["kk..",".kk.","..kk",".kk.","kk.."])),ci(g,d,x,B+20,y),g}function ko({laid:e,cut:t,
name:l,under:o,rows:n,keys:s,more:r,says:a,lines:i=0,strip:c,close:q,renames:h,below:d,people:f=[]}){let{w:u}=e.print,p=d?Math.max(270,u):fi(f.length),y=p<270?5:6,b=([,be,,,Ke])=>Ke?
mo+18:be[0][2]?13+28*Math.ceil(be.length/y):40,g=n.reduce((be,Ke)=>be+b(Ke),0),k=115+g+12*i,M=si({laid:e,cut:t,w:p,tall:k,below:d,foot:c?68:0}),{p:x,x:A,W:v,high:j,down:D,c:R}=M,B=16;
ri(x,{laid:e,...M},f,be=>({dress:be}));let Ie=x.title(l,R,D+33,{colour:u0,most:p-(h?42:26)});h&&(i0(A,[".....kk","....kyk","...kyk.","..kyk..",".kyk...","kwk....","kk....."],{k:q0,
y:"#f3c74b",w:"#fffdf7"},v-46,D+18),x.name={x:R-3,y:D+16,w:p-24,h:22});let $e=D+33+(Ie-1)*14;x.small(o,R,$e+15,{colour:q0,size:9,most:p}),ai(x,v,D,q);let Ce=$e+28;for(let be of n){
let[Ke,Be,A0,s0,d0]=be,Qe=d0?An(Be.length):45,w0=Qe-3,g0=d0?mo:23;if(x.small(Ke,R,Ce+6,{colour:q0,size:8.4}),Be[0][2]){x.small(Be.find(([Ze])=>Ze===A0)?.[1]||"",R+p-3,Ce+6,{colour:u0,
size:8.4,align:"right"}),Be.forEach(([Ze,e0,nt],Bt)=>{let pt=R-1+(d0?Bt:Bt%y)*Qe,St=Ce+11+(d0?0:Math.floor(Bt/y)*28),Io=Ze===A0;ne(A,Me,pt,St,w0,g0+2,1),x.lies.push({picture:nt,x:pt+
1,y:St+1,w:w0-2,h:g0}),Io&&[Ve[2],Ve[1],Me].forEach((Yn,Y0)=>y0(x.top,Yn,pt-Y0+1,St-Y0+1,w0-2+2*Y0,g0+2*Y0)),n0(x,s0(Ze),pt,St,w0,g0+2,e0,{on:Io,lit:[1,1,1,1]})}),Ce+=b(be);continue}
ii(x,Be,A0,s0,R,Ce+11,p),Ce+=b(be)}ci(x,s,R,Ce+6,p);let _e=Ce+46;if(a&&a.forEach((be,Ke)=>x.small(be,R,_e+Ke*12,{colour:q0,size:8.6,most:p})),r){_e+=i*12+10;let be="#b3483f",Ke=Math.
ceil(no(r[0],9))+32;ne(A,be,R,_e-14,Ke,21,3),ne(A,"#fff6ee",R+1,_e-13,Ke-2,19,2),i0(A,["...kkk...","kkkkkkkkk",".........",".kkkkkkk.",".k.k.k.k.",".k.k.k.k.",".k.k.k.k.",".kkkkkkk\
."],{k:be},R+8,_e-8),x.small(r[0],R+22,_e,{colour:be,size:9}),n0(x,r[1],R,_e-14,Ke,21,r[0],{lit:[1,1,1,1]})}if(c){let be=26+j+6,Ke=c.cuts.length,Be=(v-32)/Ke,A0=(Qe,w0)=>{let g0=Math.
round(B+w0*Be),Ze=Math.floor(Be)-3;S(A,Me,g0,be,Ze,38);let[e0,nt]=Ae((Ze-2)*2,72);nt.drawImage(c.back,Math.round((e0.width-c.back.width)/2),0),Zt(nt,Qe,e0.width,72),Qe&&nt.drawImage(
Qe,Math.round(e0.width/2-132),c.down),x.lies.push({picture:e0,x:g0+1,y:be+1,w:Ze-2,h:36})};c.cuts.forEach(A0),A0(c.now,c.at);let s0=Math.round(B+c.at*Be),d0=Math.floor(Be)-3;for(let Qe=1;Qe<
4;Qe++)y0(x.top,Qe===3?Me:Ve[Qe===1?2:1],s0-Qe,be-Qe,d0+2*Qe,38+2*Qe);y0(x.top,Me,s0,be,d0,38),x.strip={x:B,y:be-3,w:v-32,h:44,many:Ke},x.small(c.words[0],B,be+52,{colour:q0,size:8.4}),
x.small(c.words[1],v/2,be+52,{colour:q0,size:8.4,align:"center"}),x.small(c.words[2],v-19,be+52,{colour:q0,size:8.4,align:"right"})}return x}function Or({laid:e,cut:t,word:l,keys:o}){
let{w:n,h:s}=e.print,r=Math.max(176,n+24),a=s+66,i=new W0(r,a),{x:c}=i,q=Math.round((r-n)/2);$n(i),ne(c,Me,0,0,r,a,3),ne(c,Mn,1,1,r-2,a-2,2),S(c,nl,3,a-3,r-6,1),i.title(l,r/2,20,{colour:u0,
align:"center",most:r-16,lines:1}),zt(c,q+1,28,n-2,s-1),i.lies.push({laid:e,cut:t,x:q,y:27});let h=Math.min(r-16,184)-8,d=Math.round((r-h-8)/2);for(let[f,u,p,y]of o){let b=Math.round(
h*p),g=a-31;ne(c,Me,d,g,b,23,3),ne(c,y?"#d99a2b":nl,d+1,g+1,b-2,21,2),ne(c,y?"#f3c74b":"#fffdf7",d+1,g+1,b-2,18,2),i.small(f,d+b/2,g+14,{colour:u0,align:"center",size:9.6,most:b-6}),
n0(i,u,d,g,b,23,f,{lit:[1,1,1,2]}),d+=b+4}return i}function*En(e,t){let[l,o]=Ae(e.w*t,e.h*t);o.drawImage(e.c,0,0,e.w*t,e.h*t),yield;for(let{laid:n,cut:s,picture:r,x:a,y:i,w:c,h:q}of e.
lies)o.imageSmoothingEnabled=!!r&&t%2>0,r?o.drawImage(r,a*t,i*t,c*t,q*t):o.drawImage(C0(n,s,t)[0],a*t,i*t),yield;o.imageSmoothingEnabled=!1,o.drawImage(e.over,0,0,e.w*t,e.h*t),yield;
for(let n of[e.words,e.high||[]])yo(o,t,n);return l}var yo=(e,t,l)=>l?.length&&Js(e,l,t);var Oe=640,Le=344,_0="#4b2f22",gi=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Er=e=>{let t=(o,n)=>{let s=Math.imul(o*374761393+n*668265263+e*69069,1274126177);return s^=s>>>13,s=
Math.imul(s,1103515245),((s^s>>>16)>>>0)/4294967296},l=o=>o*o*(3-2*o);return(o,n)=>{let s=Math.floor(o),r=Math.floor(n),a=l(o-s),i=l(n-r);return(t(s,r)*(1-a)+t(s+1,r)*a)*(1-i)+(t(s,
r+1)*(1-a)+t(s+1,r+1)*a)*i}},qi=(e,t,l,o)=>{let n=Math.max(0,Math.min(.9999,t))*(e.length-1),s=Math.floor(n);return e[n-s>ft(l,o)?s+1:s]},hi=[[.2,.33],[.25,.72],[.49,.47],[.77,.33],
[.76,.74]],Rt=(e,t,l,o,n)=>i0(e,t,{k:_0,...l},Math.round(o-t[0].length/2),Math.round(n-t.length));function Sr(e,t,l,o,n=1,s=["#e3c791","#c39a63","#9a7148"]){let r=Q0(t*7+l),a=0;for(let i=0;i<
o;i++){let c=Math.round(i*.92+1);i%3===0&&(a=Math.round((r()-.5)*3));for(let q=-c;q<=c;q++){let h=Math.abs(q)>=c||i===0,d=q<a+(i%5<2?1:0),f=n&&i<o*.34+(q*7+20)%3*1.4;S(e,h?_0:f?d?"\
#fffaf0":"#cfd9e2":d?q<-c*.55?Ue(s[0],"#fff6d8",.4):s[0]:q>c*.5?s[2]:s[1],t+q,l-o+i)}}}function vq(e,t,l,o=34){for(let n=0;n<5;n++){let s=[4,5,7,6,4][n],r=t+[0,4,9,16,22][n],a=l-o-
[5,10,15,20,22][n];for(let i=-s;i<=s;i++)for(let c=-s;c<=s;c++){let q=Math.hypot(i,c);q<s+.3&&S(e,q>s-.8?"#8b7a78":i+c<-s*.5?"#f1e7dd":"#cbbab2",r+i,a+c)}}for(let n=0;n<o;n++){let s=Math.
round(6+n*.8+n*n/120);for(let r=-s;r<=s;r++)S(e,Math.abs(r)>=s?_0:r<-s*.5?"#8f7f8a":r<0?"#75667a":r<s*.5?"#5e5068":"#4a3d55",t+r,l-o+n)}for(let n=-6;n<=6;n++)for(let s=-2;s<2;s++)Math.
abs(n)<7-Math.abs(s)&&S(e,s===-2||Math.abs(n)>5?_0:s<0?"#ffd76a":"#ff9a3c",t+n,l-o+s);[[-1,24],[3,17],[-4,13]].forEach(([n,s],r)=>{for(let a=0;a<s;a++){let i=t+n*(1+a/14)+Math.round(
1.6*Math.sin(a/3+r));S(e,a>s-3?"#d9452f":"#ff7a35",i,l-o+1+a,2,1),a<s-5&&S(e,"#ffcf5a",i,l-o+1+a)}})}function Ar(e,t,l,o=0){if(o===1){for(let n=0;n<14;n++){let s=n<5?n*.8+.5:n<10?(n-
3)*.85:(n-6)*.9,r=Math.round(s);for(let a=-r;a<=r;a++)S(e,Math.abs(a)===r||n===13?"#27402f":a<0?"#5f9a62":"#3f7a50",t+a,l-17+n)}S(e,_0,t-1,l-3,3,3);return}S(e,_0,t-1,l-5,3,5),S(e,"\
#9a6a42",t,l-5,1,4);for(let n=-6;n<=6;n++)for(let s=-6;s<=6;s++){let r=Math.hypot(s,n*1.08)+.5*Math.sin(Math.atan2(n,s)*5);r<6&&S(e,r>4.9?"#2c4a2f":s+n<-4?"#b5d27a":s+n<2?"#7fb05a":
"#558745",t+s,l-10+n)}}var ui=["...kkk..kkk....","..kggGkkGggk...",".kgGkkgGkkGgk..","kgGkkgGgGk.kGk.","kGk.kGkkGgk.kk.",".k.kGk.kkGGk...","....k..kwk.k...","......kwWk.....","....\
..kwk......",".....kwWk......",".....kwk.......",".....kwWk......","....kkwwkk....."],di={g:"#9ccc62",G:"#5b9348",w:"#c99a5e",W:"#94673c"},Iq=[".....k.....","....krk....","...krrrk\
...","..kkkkkkk..","..kYyyyok..","..kYyyyok..",".kkkkkkkkk.","...kwwsk...","...kwwsk...","...krrRk...","..kRrrrRk..","..kwwwwsk..","..kwwwwsk..","..krrrrRk..","..krrrrRk..",".kwwww\
wssk.",".kwwwwwssk.",".krrrrrRRk.",".krrrkkRRk.","kwwwkddkssk","kwwwkddkssk","kkkkkkkkkkk"],jq={r:"#dc5240",R:"#a83a30",w:"#fff6e4",s:"#d5c6b0",y:"#ffd95e",Y:"#fff3ae",o:"#f0a63a",
d:"#7a4a2c"},mi=["......kkkkk..k..","....kkrrrrrkkmk.","..kkrrrrrrrrkmk.",".krrrrRrrrRrrrk.","krrRrrrrRrrrrrRk","kkkkkkkkkkkkkkkk",".kwwwwwwwwwwssk.",".kwkkkwwkkkwssk.",".kwkbkwwkd\
kwssk.",".kwkkkwwkdkwssk.",".kwwwwwwkdkwssk.",".kkkkkkkkkkkkkk."],pi={r:"#cf6146",R:"#a5452f",w:"#f6e3bd",s:"#d2b98c",b:"#8fd0e0",d:"#8a5530",m:"#b0a79c"},Tq=["............k.......\
.......","...........krrk............","............krrrk..........","............k.kk...........","......kkkkkkkkkkkkkk.......",".....kwwwwwwwwwwwwsk.......",".....kwwwwwkkwwwwssk\
..k....","......kwwwkwwkwwwsk..kwk...","......kwwwkkkkwwwsk..kwwk..",".....kwwwwkwwkwwwssk.kwwsk.",".....kwwwwwwwwwwwssk.kwwwsk",".....kkkkkkkkkkkkkkkkkkkkkk","............kk......\
..k....","kkk.........kk.......kk....","kbbkkkkkkkkkkkkkkkkkkkbkkkk","kbbbbbbbbbbbbbbbbbbbbbbbbk.",".kByBByBByBByBByBByBBbbbk..",".kBBBBBBBBBBBBBBBBBBBBbk...","..kDDDDDDDDDDDDDDDDD\
DDk....","...kkkkkkkkkkkkkkkkkkk....."],Nq={r:"#dc5240",w:"#fff3da",s:"#d8c199",b:"#c98a52",B:"#a4683a",D:"#7a4a2c",y:"#ffd95e"},_q=["....kkkkk.............................","..kkg\
ggggk............................",".kggwkgggGk........kkkkk..............","kgggkkgggGk......kkgggggkk......kkkk..","kgggggggGGk.....kggGGGGGggk....kggGGk.",".kkkkkgggGk....kggGkk\
kkkGggk..kgGkkgk.",".....kgggGk....kgGk.....kgGk..kgGk.kk.",".....kgggGk...kggGk.....kggGkkggGk....",".....kgggGk...kggGk.....kggGGggGk....."],Dq={g:"#7fc08a",G:"#4b8d6c",w:"#fffff\
f"},zq=[".kkkk......kkkk.","kRrrrk....krrrRk","krrrrrk..krrrrrk",".krrrrrkkrrrrrk.","..krrrrrrrrrrk..","...krrrrrrrrk...","....krrrrrrk....","...krrrrrrrrk...","..krrrrkkrrrrk..","\
.krrrrk..krrrrk.","krrrrk....krrrrk","krrRk......kRrrk",".kkk........kkk."];function wi(e,t,l,o=26,n=11,s){for(let r=-n-1;r<=n+1;r++)for(let a=-o-1;a<=o+1;a++){let i=Math.atan2(r*o/
n,a),c=1+.08*Math.sin(i*3+1)+.05*Math.sin(i*7),q=Math.hypot(a/o,r/n)/c;q<1&&S(e,q>.9?r<0?_0:"#6e5236":q>.78&&r<0?s?"#5a98a4":"#4f88b0":(r+40)%5===0&&(a+r*3+90)%13<5?"#e4f8fb":s?"#8\
ed2cd":"#79b9dc",t+a,l+r)}if(s)for(let[r,a]of[[-10,0],[0,2],[11,1]])for(let i=0;i<14;i++)S(e,i>10?"#fdf4dfaa":"#ffffff",t+r+Math.round(2*Math.sin(i/2.4+a)),l-6-i,2,1);else for(let r of[
-o+2,-o+5,o-4])S(e,"#4f7a3c",t+r,l-10,1,9),S(e,"#8a5530",t+r-0,l-12,1,4),S(e,"#4f7a3c",t+r+2,l-6,1,6)}function Wq(e,t,l,o=25){for(let n=-o;n<=o;n++)for(let s=-o;s<=o;s++){let r=Math.
hypot(s,n);r<o-5.5&&r>o-7?S(e,_0,t+s,l+n):r<=o-7&&S(e,r>o-10?"#f7e8c0":"#ecd3a0",t+s,l+n)}for(let[n,s,r]of[[o*.62,"#c08c55","#8a5c36"],[o,"#d9563f","#8f2f28"]])for(let a=0;a<4;a++)
for(let i=0;i<n;i++){let c=(n-i)*.24;for(let q=-Math.ceil(c);q<=Math.ceil(c);q++){if(Math.abs(q)>c+.4)continue;let h=Math.abs(q)>c-.7?_0:q<0==a%2>0?s:r,d=n<o?[[1,1],[1,-1],[-1,1],[
-1,-1]][a]:[[0,-1],[1,0],[0,1],[-1,0]][a];n<o?S(e,h,t+d[0]*(i*.8)+q*.7,l+d[1]*(i*.8)-q*.7*d[0]*d[1],1,1):S(e,h,t+d[0]*i+(d[0]?0:q),l+d[1]*i+(d[1]?0:q))}}S(e,_0,t-2,l-2,5,5),S(e,"#f\
fd95e",t-1,l-1,3,3),yl(e,"N",t+1,l-o-3,{colour:_0,align:"center"})}function Rq(e){let[t,l]=Ae(Oe,Le),o=Er(3),n=Er(9),s=Q0(21),r=(k,M)=>{let x=k/Oe,A=M/Le,v=(D,R,B,Ie)=>1-Math.hypot(
(x-D)/B,(A-R)/Ie),j=26;return Math.max(v(.33,.49,.235,.36),v(.61,.53,.28,.29),v(.73,.42,.16,.27),v(.75,.68,.15,.17),v(.84,.52,.09,.16),v(.47,.33,.18,.2))+(o(k/j,M/j)-.5)*.42+(o(k/j*
3,M/j*3)-.5)*.13-Math.max(0,v(.62,.12,.1,.2))*.9>0||v(.93,.56,.035,.06)+(o(k/9,M/9)-.5)*.6>0},a=new Uint8Array(Oe*Le),i=new Int16Array(Oe*Le).fill(999);for(let k=0;k<Oe*Le;k++)a[k]=
r(k%Oe,Math.floor(k/Oe))?1:0;let c=[];for(let k=0;k<Le;k++)for(let M=0;M<Oe;M++){let x=k*Oe+M;for(let[A,v]of[[1,0],[-1,0],[0,1],[0,-1]]){let j=M+A,D=k+v;if(j>=0&&D>=0&&j<Oe&&D<Le&&
a[D*Oe+j]!==a[x]){i[x]=0,c.push(x);break}}}for(let k=0;k<c.length;k++){let M=c[k]%Oe,x=Math.floor(c[k]/Oe);for(let[A,v]of[[1,0],[-1,0],[0,1],[0,-1]]){let j=M+A,D=x+v,R=D*Oe+j;j>=0&&
D>=0&&j<Oe&&D<Le&&i[R]===999&&(i[R]=i[c[k]]+1,c.push(R))}}let q=l.createImageData(Oe,Le);for(let k=0;k<Le;k++)for(let M=0;M<Oe;M++){let x=k*Oe+M,A=i[x],v=n(M/40,k/40),j;a[x]?j=A===
0?_0:A<3?"#f8e9bd":qi(["#ecd6a0","#e2cf92","#cfcb86","#b9c47c"],(n(M/30+9,k/30)-.3)*1.3+A/160,M,k):(j=A===0?"#8a7250":qi(["#e7efd4","#c4dfd0","#9fcfcb","#8cc2c6","#7fb5bf"],A/46+(v-
.5)*.25,M,k),[4,9].includes(A)&&(M+k)%9<6&&(j="#f4f7e4"));let D=Math.min(M,k,Oe-1-M,Le-1-k),R=(1-D/26)*.8+(n(M/14,k/14+30)-.55)*.55;D<30&&R>ft(M,k)&&(j=Ue(j,"#b98a4c",D<5?.55:.33)),
s()>.985&&(j=Ue(j,"#8a6238",.22)),q.data.set([...gi(j),255],x*4)}l.putImageData(q,0,0);for(let k=0;k<60;k++){let M=Math.floor(12+s()*(Oe-30)),x=Math.floor(12+s()*(Le-24));if(!a[x*Oe+
M]&&i[x*Oe+M]>13)for(let A of[0,6])i0(l,[".ww...","w..w.."],{w:"#5f9fae"},M+A,x)}let h=k=>[Math.round(hi[k][0]*Oe),Math.round(hi[k][1]*Le)],d=[h(0),[.17*Oe,.5*Le],h(1),[.36*Oe,.66*
Le],h(2),[.6*Oe,.33*Le],h(3),[.86*Oe,.55*Le],h(4)],f=(k,M,x,A,v)=>.5*(2*M+(x-k)*v+(2*k-5*M+4*x-A)*v*v+(3*M-k-3*x+A)*v**3),u=0,p;for(let k=0;k<d.length-1;k++)for(let M=0;M<1;M+=.002){
let x=[0,1].map(A=>f((d[k-1]||d[k])[A],d[k][A],d[k+1][A],(d[k+2]||d[k+1])[A],M));p&&(u+=Math.hypot(x[0]-p[0],x[1]-p[1])),p=x,u%9<5&&S(l,"#c3392c",x[0],x[1]+4,3,2)}let y=[],b=(k,M)=>y.
push([k,M]),g=(k,M)=>[Math.round(k*Oe),Math.round(M*Le)];{let[k,M]=h(0);b(M,()=>vq(l,k,M,44));for(let[x,A,v]of[[-34,12,20],[30,16,18],[48,8,14]])b(M+A,()=>Sr(l,k+x,M+A,v,0))}{let[k,
M]=h(1);b(M,()=>wi(l,k,M,26,10,1));for(let[x,A,v]of[[-42,-8,26],[-26,-16,20],[40,-12,18]])b(M+A,()=>Sr(l,k+x,M+A,v))}{let[k,M]=h(2);b(M,()=>wi(l,k,M,30,12)),b(M-16,()=>Rt(l,mi,pi,k+
34,M-14));for(let[x,A]of[[-40,-8],[-48,2],[-36,14],[44,12],[54,4]])b(M+A,()=>Ar(l,Math.round(k+x),Math.round(M+A)))}{let[k,M]=h(3);b(M-8,()=>Rt(l,Iq,jq,k+14,M-6)),b(M+8,()=>Rt(l,mi,
pi,k-24,M+6));for(let[x,A]of[[40,8],[-46,14],[52,18]])b(M+A,()=>Rt(l,ui,di,k+x,M+A))}{let[k,M]=h(4);b(M+7,()=>Rt(l,zq,{r:"#e04a3a",R:"#ff8d78"},k,M+7));for(let[x,A]of[[-34,-16],[-44,
-6],[-52,4],[-36,6],[-22,-24],[28,-20],[38,-10],[34,4],[-46,16],[22,18]])b(M+A,()=>Ar(l,Math.round(k+x),Math.round(M+A),1))}for(let[k,M,x,A]of[[.33,.24,2,15],[.37,.27,2,20],[.41,.24,
2,14],[.34,.5,0],[.32,.54,0],[.355,.55,0],[.44,.74,1],[.46,.77,1],[.425,.78,1],[.6,.62,2,18],[.635,.65,2,24],[.57,.66,2,13],[.66,.27,0],[.64,.3,0],[.13,.6,1],[.15,.64,1],[.58,.47,0],
[.6,.5,0],[.88,.7,3],[.38,.4,0]]){let[v,j]=g(k,M);b(j,()=>x===2?Sr(l,v,j,A):x===3?Rt(l,ui,di,v,j):Ar(l,v,j,x))}y.sort((k,M)=>k[0]-M[0]).forEach(k=>k[1]()),Rt(l,Tq,Nq,.06*Oe,.6*Le),
Rt(l,_q,Dq,.42*Oe,.955*Le),Wq(l,Math.round(.925*Oe),Math.round(.17*Le)+6,23);for(let[k,M]of[[1/4,1],[1/2,1],[3/4,1],[1/2,0]])for(let x=0;x<(M?Le:Oe);x++){let A=Math.round(k*(M?Oe:Le));
M?(S(l,"#6b442820",A,x),S(l,"#fffbe440",A+1,x)):(S(l,"#6b442820",x,A),S(l,"#fffbe440",x,A+1))}{let k=Math.round(.36*Oe),M=12,x=Nt(e)+30,A=k-(x>>1);for(let v of[-1,1])for(let j=0;j<
17;j++)for(let D=0;D<17;D++)D>11+Math.abs(j-8)*.6||S(l,j===0||j===16||D>9+Math.abs(j-8)*.6?_0:"#c98f55",v<0?A-D+3:A+x-4+D,M+6+j);S(l,_0,A,M,x,21),S(l,"#fbeac0",A+1,M+1,x-2,19),S(l,
"#e6c98e",A+1,M+17,x-2,3),yl(l,e,k,M+16,{colour:_0,align:"center"})}return t}function Pq(){let e=Er(17),t=new Int8Array(Oe*Le),l=[[.19,.22],[.22,.8],[.48,.5],[.8,.22],[.79,.8]],o=(s,r,a,i)=>(e(
s/11+a,r/11)-.5)*15+(e(s/4,r/4+i)-.5)*5;for(let s=0;s<Le;s++)for(let r=0;r<Oe;r++){let a=Math.min(r,s,Oe-1-r,Le-1-s),i=r+o(r,s,0,0),c=s+o(r,s,50,60),q=l.map(([h,d],f)=>Math.hypot((i-
h*Oe)*(f===2?1.12:1),(c-d*Le)*1.25));t[s*Oe+r]=a<1+e(r/6,s/6)*4.4?-1:q.indexOf(Math.min(...q))}let n=new Uint8Array(Oe*Le);for(let s=0;s<Oe*Le;s++){if(n[s]||t[s]<0)continue;let r=[
s],a=-1;n[s]=1;for(let i of r)for(let c of[i-1,i+1,i-Oe,i+Oe])t[c]!==void 0&&(t[c]!==t[s]?a=Math.max(a,t[c]):n[c]||r.push(c)&&(n[c]=1));if(r.length<2e3)for(let i of r)t[i]=a}return t}
var vn=new Map,In=null;function ki(e,t){let l=`${e} ${t}`;if(vn.has(l))return vn.get(l);In?.name!==t&&(In={name:t,of:In?.of||Pq(),px:Rq(t).getContext("2d").getImageData(0,0,Oe,Le).
data},vn.clear());let{of:o,px:n}=In,[s,r]=Ae(Oe+4,Le+4),a=r.createImageData(Oe+4,Le+4),i=(c,q)=>{let h=c>=0&&q>=0&&c<Oe&&q<Le?o[q*Oe+c]:-1;return h<e?h:-1};for(let c=0;c<Le+4;c++)for(let q=0;q<
Oe+4;q++){let h=i(q,c),d=(c*(Oe+4)+q)*4;if(h<0){let g=[1,2,3].find(k=>i(q-k,c-k)>=0);g&&a.data.set([94,62,30,[0,77,51,31][g]],d);continue}let f=(g,k)=>g.some(([M,x])=>k(i(q+M,c+x))),
u=[[1,0],[0,1],[-1,0],[0,-1]],p=[[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,-1],[1,-1],[-1,1]],y=f(u,g=>g<0)?"#7b5636":f(u.slice(0,2),g=>g!==h)?"#a47b4a":f(p,g=>g<0)||f(u.slice(2),g=>g!==
h)?"#fff5d8":null,b=(c*Oe+q)*4;a.data.set(y?[...gi(y),255]:n.subarray(b,b+4),d)}return r.putImageData(a,0,0),vn.set(l,s),s}var bo=[De.x+9,De.y+9],Tn=De.x+De.w,vr="#b9a78a",Lq="#c3392c",bi=[[212,150],[226,300],[372,226],[572,146],[452,226],[520,288]],Ir=bi.map(([e])=>bo[0]+e<Tn?0:1),Cq={cobble:["wave",20],
bruno:["dig",88],gus:["stare",18],moby:["stare",20],rollo:["search-glass",31,!0]},Bq={bread:["...kkkkkkkkk....","..k.........kk..",".k..k..k..k...k.","k..k..k..k.....k","k.k..k..k.\
.....k","k..............k",".k............k.","..kkkkkkkkkkkk.."],ask:["..kkkkk..",".kk...kk.","kk.....kk","kk.....kk",".......kk","......kk.",".....kk..","....kk...","....kk...","\
....kk...",".........","....kk...","....kk..."],fish:["....kkkk....k","..kk....kk.kk",".k.k......k.k","k..........kk",".k......k.k.k","..kk....kk.kk","....kkkk....k"],fly:[".kk...k\
k.","k..k.k..k","k...k...k",".kkkkkkk.","...k.k...","..k.k.k..","...kkk..."]},jn=(e,t,l,o)=>i0(e,Bq[t],{k:vr},bo[0]+l,bo[1]+o);function Fq(e){let[t,l]=bo.map(s=>s+4),[o,n]=[Oe-8,Le-
8];for(let s=0;s<o;s++)if(s%6<3)for(let r of[l,l+n-1])S(e,vr,t+s,r);for(let s=0;s<n;s++)if(s%6<3)for(let r of[t,t+o-1])S(e,vr,r,l+s)}function Hq(e){for(let t=0;t<16;t++)for(let l of[
Tn-1-t,Tn+t])S(e,`rgba(96,62,28,${.3*(1-t/16)**2})`,l,De.y,1,De.h);S(e,"rgba(80,50,24,.5)",Tn,De.y,1,De.h)}function Gq(e,t,l,o,n,s){let[r,a]=[t.width+6,t.height+6],{data:i}=t.getContext(
"2d").getImageData(0,0,t.width,t.height),c=(M,x)=>M>=3&&x>=3&&M<r-3&&x<a-3&&i[((x-3)*t.width+M-3)*4+3]>200,[q,h]=Ae(r,a),[d,f]=[l-n-3,o-s-3],[u,p,y,b]=[r,a,0,0];for(let M=0;M<a;M++)
for(let x=0;x<r;x++)if(c(x,M)){for(let A=-2;A<=2;A++)S(h,"#fffdf7",x+A,M-3+Math.max(1,Math.abs(A)),1,7-2*Math.max(1,Math.abs(A)));[u,p,y,b]=[Math.min(u,x-2),Math.min(p,M-2),Math.max(
y,x+3),Math.max(b,M+3)]}let[g,k]=Ae(r,a);k.drawImage(q,0,0),k.globalCompositeOperation="source-in",S(k,"rgba(60,36,16,.38)",0,0,r,a),e.drawImage(g,d+2,f+2),e.drawImage(q,d,f);for(let M=0;M<
a;M++)for(let x=0;x<r;x++)c(x,M)&&e.drawImage(t,x-3,M-3,1,1,d+x,f+M,1,1);return[d+u,f+p,y-u,b-p]}function Uq(e,t,l){let[o,n,s]=Cq[e.id]||["idle",0],[r]=po(e,o,n,t,l);if(!s)return[r,
e.feet.x,e.feet.y];let[a,i]=Ae(r.width,r.height);return i.scale(-1,1),i.drawImage(r,-r.width,0),[a,r.width-e.feet.x,e.feet.y]}function Kq(){let[e,t]=Ae(Gl.w+8,50),l=(o,n)=>o.px.forEach(
(s,r)=>s&&S(t,s,(e.width-o.w>>1)+r%o.w,n-o.h+Math.floor(r/o.w)));return l(z1,50-Gl.h+1),l(W1,50-Gl.h+2),l(Gl,50),[e,e.width>>1,50]}function Yq(e,t,l,o,n,s){let{x:r}=e,a=47;zt(r,o,n,
a,14,2),ne(r,Me,o,n,a,14,1),ne(r,s?"#ffe28a":"#fff9ea",o+1,n+1,a-2,12,1),ne(r,Lq,o+2,n+2,11,10,2),e.small(String(t),o+7.5,n+10,{colour:"#ffffff",align:"center",size:8}),e.small(l,o+
30,n+10,{colour:u0,align:"center",size:8.2})}var yi=(e,t,l,o,n)=>{zt(e,t,l,o,n),ne(e,"#8a6238",t,l,o,n,1),ne(e,"#fffaf0",t+1,l+1,o-2,n-2,1)};function*Nn({parts:e,pieces:t,words:l,half:o,
news:n},s){let r=yield*Wt("stories",s,o,n),{x:a}=r,[i,c]=bo,q=e.length,h=q>=t;if(h||(Fq(a),q<4&&jn(a,"ask",516,40)),a.drawImage(ki(q,l.map),i,c),o||Hq(a),e.forEach(({day:d,pack:f,wear:u,
colour:p,take:y,name:b,fresh:g},k)=>{let[M,x]=bi[k],[A,v,j,D]=Gq(a,...((R,B,Ie)=>[R,i+M,c+x,B,Ie])(...f?Uq(f,u,p):Kq()));Yq(r,k+1,d,i+M-24,c+x+5,k===q-1),y&&n0(r,{take:y},Math.min(
A,i+M-24),v,Math.max(j,47),D+22,b),g&&sl(r,s("book_new"),A+j-22,v-5,30)}),h){let f=i+Oe-14-236;yi(a,f,c+314,236,18),r.small(l.lines.join(" "),f+236/2,c+326,{colour:u0,size:9.2,align:"\
center",most:224})}else{let[d,f]=[i+440,c+(q<4?116:236)];yi(a,d,f,186,88),yl(a,l.title,d+12,f+21,{colour:u0}),l.lines.forEach((u,p)=>r.small(u,d+12,f+37+p*13,{colour:u0,size:9.6,most:164})),
r.small(l.count,d+12,f+79,{colour:q0,size:8.4}),q<4&&(jn(a,"bread",474,262),jn(a,"fly",590,250),jn(a,"fish",556,300),r.small(l.scribble,i+483,c+286,{colour:q0,size:8.4,align:"cente\
r"}))}return o&&dt(r,Sn),r.first=Ir[q-1],r}var Mo={};ql(Mo,{book:()=>Vq,framed:()=>Jq});var Mi=(e,t,l)=>{let[o,n]=Ae(e,t);return l((s,r,a,i=1,c=1)=>S(n,s,r,a,i,c),n),o},Vq=()=>Mi(30,36,e=>{e("#c9b48a",26,4,2,28),e("#f3e6c6",26,5,1,26),e(Me,28,4,1,28),e(Me,26,3,2),e(Me,
26,32,2),e(Me,1,2,25,32),e(Me,2,1,23,34),e("#7d4030",2,2,23,32),e("#96523d",3,2,21),e("#5b2c22",2,32,23,2),e("#5b2c22",2,3,4,30);for(let t of[6,14,24])e("#d59a34",2,t,3,2),e("#f5cf\
6b",2,t,3);for(let t=0;t<5;t++)e(t>3?"#8a5a1c":"#f5cf6b",20+t,2,1,t+1),e(t>3?"#8a5a1c":"#d59a34",20+t,33-t,1,t+1);e("#8a5a1c",8,6,13,6),e("#f5cf6b",8,6,13,5),e("#fdf4df",9,7,11,3),
e("#5b2c22",11,8,7),e("#8a5a1c",8,14,14,13),e("#f5cf6b",8,14,14,12),e("#8fc3ee",9,15,12,6),e("#ffffff",11,16,4),e("#e6f0fa",9,20,12,5),e("#e0662f",10,19,2,4),e("#a8683c",13,20,3,3),
e("#ffffff",17,19,2,4),e("#6cc24a",19,21,2,2),e("#c8414b",10,34,3,2)}),mt=8;function Jq(e,t,l=200){let[o,n,s]=e.box,r=Math.max(72,Math.min(l,s-o+14)),a=Math.max(62,Math.min(130,e.ground-
n+22)),i=a-10,c=r+2*mt,q=a+2*mt;return Mi(c,q+6,(h,d)=>{for(let p of[12,c-20])h(Me,p,q,8,6),h("#8a5a30",p+1,q,6,5);h(Me,1,0,c-2,q),h(Me,0,1,c,q-2),h("#b07a45",1,1,c-2,q-2),h("#d59c\
62",2,1,c-4,2),h("#d59c62",1,2,2,q-5),h("#8a5a30",2,q-4,c-4,3),h("#8a5a30",c-4,3,3,q-5);for(let p of[3,c-5])for(let y of[3,q-5])h("#f5cf6b",p,y,2,2);h("#f5cf6b",mt-2,mt-2,r+4,a+4),
h("#8a5a1c",mt-2,mt+a+1,r+4),h(Me,mt-1,mt-1,r+2,a+2);let[f,u]=Ae(r,a);u.drawImage(et({w:r,h:a,feet:i,...T0(e),aside:Math.round(r/2-(o+s)/2)}),0,0),Zt(u,t,r,a),u.drawImage(t,Math.round(
r/2-(o+s)/2),i-e.ground);for(let p=0;p<a;p++)S(u,"#ffffff2c",r-16-Math.round(p*.3),p,6,1);d.drawImage(f,mt,mt)})}var P0={};ql(P0,{boxWith:()=>oh,change:()=>xi,dressed:()=>lh,instead:()=>$i,parts:()=>Ei,places:()=>Nr,racks:()=>Xq,shows:()=>th,wearing:()=>Tr,wearsIt:()=>Oi,worn:()=>Si});var Sl=e=>String(e).split("+"),jr=["head","neck","hand"],xo=(e,t)=>jr.find(l=>e.slots?.[l]?.includes(t)),Pt=e=>e.wear[0].id;function Xq(e,t,l=""){let o=n=>n.id===Pt(e)||t(n.id)||Sl(
l).includes(n.id);return[...jr,"full"].map(n=>{let s=e.wear.filter(r=>(xo(e,r.id)||"full")===n&&r.id!==Pt(e)&&o(r));return[n,s.length?[e.wear[0],...ds(s)]:[]]}).filter(([,n])=>n.length)}
function xi(e,t,l,o){return o!==Pt(e)?qs(e,t,o):(l==="full"?[]:Sl(t).filter(s=>s!==Pt(e)&&xo(e,s)!==l)).join("+")||Pt(e)}var Oi=(e,t,l,o)=>o===Pt(e)?!Sl(t).some(n=>n!==o&&(xo(e,n)||
"full")===l):Sl(t).includes(o);function $i(e,t,l,o){if(o===t)return l;let n=r=>Sl(r).some(a=>a!==Pt(e)&&!xo(e,a));if([t,l,o].some(n))return o;let s=(r,a)=>Sl(r).find(i=>xo(e,i)===a);
return jr.map(r=>s(o,r)===s(t,r)?s(l,r):s(o,r)).filter(Boolean).join("+")||Pt(e)}var Zq=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function Tr(e,t){let{pack:l,shown:o,wears:n}=e,
[s,r,a]=o,i=l.dress(...n),c=Object.fromEntries(Object.entries(a).filter(([q,h])=>!(q in i&&Zq(h,i[q]))));return{...e,px:null,shown:[s,r,{...l.dress(t,n[1]),...c}],wears:[t,n[1]]}}function Si({
poses:e,still:t}){let l=new Map;for(let o of[e.frames[t],...e.frames])for(let n of o)n.pet&&!l.has(n.pet)&&l.set(n.pet,n.wears);return l}var Qq=(e,t,l)=>e.pet&&l[e.pet]?Tr(e,$i(e.pack,
t.get(e.pet)[0],l[e.pet],e.wears[0])):e,Ai=(e,t,l,o,n)=>{let s=Si(e);return gn(e.poses.frames[t],o,n).map(r=>Qq(r,s,l))};function eh(e,t,l,o){let n=Nr(Ai(e,e.still,t,l,o)).reduce((a,[
,i])=>kt(a,i),null);if(!n)return 0;let[s,r]=[Math.floor(n[0]),Math.floor(j0.w-n[2])];return s<0&&r>0?Math.min(-s,r):r<0&&s>0?-Math.min(-r,s):0}function Ei(e,t,l,o,n){let s=Ai(e,t,l,
o,n),r=Object.keys(l).length?eh(e,l,o,n):0;return r?s.map(a=>({...a,m:a.m.map((i,c)=>c===4?i+r:i)})):s}function th(e,t,l,o){let{pack:n}=e,s=a=>gl(Tr(e,a)),r=s(t);return o.slice(0,4).
some(a=>Oi(n,t,l,a.id)?!1:s(xi(n,t,l,a.id)).some((c,q)=>c!==r[q]))}function lh(e,t,l,o){let n=[];return e.cuts.forEach((s,r)=>Object.defineProperty(n,r,{enumerable:!0,configurable:!0,
get(){let[a,i]=Ae(j0.w,e.cuts[0].height);return kl(i,Ei(e,r,t,l,o),0,0),e.dark?.[r]&&(a.dark=e.dark[r]),e.on&&(a.on=e.on[r]),Object.defineProperty(n,r,{value:a,enumerable:!0}),a}})),
{...e,cuts:n}}function Nr(e){let t=new Map;for(let l of e)l.pet&&t.set(l.pet,kt(t.get(l.pet),Z0(l)));return[...t].filter(([,l])=>l)}var oh=(e,t)=>Nr(t).reduce((l,[,o])=>kt(l,o),e).
map((l,o)=>Math.round(Math.min(o%2?j0.most:j0.w,Math.max(0,l))));var nh=Object.keys(ar),sh=4,Al=()=>Promise.all([C.fonts.load(`19px '${Ys}'`),C.fonts.load(`700 9px '${Vs}'`)]);function Oo({list:e,i:t,only:l,store:o,now:n,film:s=!0,from:r,later:a=i=>i()}){
let i=Gs(Us(e,t),t),c=i[t],q=l||c.on?.by||c.crew[0]?.id,h=Zs(c,q);if(!h)return null;let{l:d,still:f}=s?er(i,t,r):{l:[c],still:0},u=an([c,...d],h,q),p=d.map(y=>an([y],h,q)?.on??1);return{
...k4({m:c,at:h,store:o,now:n}),box:h.box,ground:h.ground,...u&&{stage:{scene:u.scene,x:Math.round(u.x-h.left),flip:u.flip}},cuts:d.map(y=>a(()=>Qs(y,h,q))),ms:d.map((y,b)=>Math.min(
2e3,Math.round((d[b+1]?.t??y.t+100)-y.t))),still:f,...s&&{span:[d[0].t,d.at(-1).t+100]},...d.some(y=>y.dark)&&{dark:d.map(y=>y.dark||0)},...u&&s&&p.some(y=>y<1)&&{on:p},...s&&{poses:C4(
d,h,q)}}}var _n=(e,t)=>{let{l}=er(e,t);return[l[0].t,l.at(-1).t+100]},rh=e=>new Proxy({},{get:(t,l)=>e(`card_${String(l)}`)}),El=(e,t,{t:l,face:o,visit:n,title:s,from:r,low:a,issue:i})=>({
little:D4,paper:ir}[t]||ar[t])({facts:{...y4(e,l),...s&&{name:s},...r&&{who:r}},cut:e,look:T0(e),words:rh(l),face:o,visit:n,low:a,issue:i}),_r=(e,t,l)=>new Promise((o,n)=>C0(El(e,t,
l),e.cuts[e.still],sh)[0].toBlob(s=>s?s.arrayBuffer().then(r=>o(new Uint8Array(r))):n(new Error("no picture")),"image/png")),Dr=(e,t,l)=>{let o=t==="postcard"?2:3,n=El(e,t,l),s=C0(
n,e.cuts[0],o),{width:r,height:a}=s[0],i=0;return B4(r,a,q=>e.cuts[q]?(C0(n,e.cuts[q],o,s,i),i+=e.ms[q],s[1].getImageData(0,0,r,a).data):null,e.ms,l.rest)},zr=(e,t,l)=>{let n=El(e,
t,l),s=C0(n,e.cuts[0],4),r=0,a=0;for(;e.sound&&a<e.sound.from&&r<e.cuts.length-1;)a+=e.ms[r++];let i=c=>(C0(n,e.cuts[r+c],4,s,a),a+=e.ms[r+c],s[0]);return J4({w:s[0].width,h:s[0].height,
draw:i,ms:e.ms.slice(r),sound:e.sound})},Wr=(e,t,l)=>({cuts:Array.from({length:l},(o,n)=>t[Math.round(n/(l-1)*(t.length-1))]),back:et({w:150,h:72,feet:62,...T0(e)}),down:62-e.ground});
function Rr({list:e,at:t,only:l,from:o,to:n,n:s,look:r}){let a=Gs(Us(e,t),t),i=l||a[t].on?.by||a[t].crew[0]?.id,c=Zs(a[t],i),q=62-r.ground,h=d=>Qs(a[d],c,i);return{one:h,cuts:Array.
from({length:s},(d,f)=>h(Math.round(o+f/(s-1)*(n-o)))),back:et({w:150,h:72,feet:62,...T0(r)}),down:q}}var Lr=[[334,668],[26,360]],lt=Y.w-Lr[0][1]+Lr[0][0],Cr=Math.PI*1.4793,vl=22,ah=.145;function ih(e){let t=Y.y+Y.tall/2,l=(o,n,s,r)=>{let a=1-ah*o/vl,i=Math.round(t+(s-t)*a);S(e,n,De.
x-1-o,i,1,Math.round(t+(s+r-t)*a)-i)};for(let o=0;o<vl+3;o++){let n=o/vl,s=o<2?"#b0946a":Ue("#d3bd93","#efe0bf",Math.min(1,n*1.6));for(let r=5;r>0;r--)l(o,"rgba(24,16,40,.07)",Y.y,
Y.tall+r);if(l(o,Me,Y.y,Y.tall),o!==vl+2&&(l(o,o>vl?"#96523d":"#7d4030",Y.y+2,Y.tall-4),l(o,"#b06b50",Y.y+2,1),!(o>vl-4))){for(let r=4;r>0;r--)l(o,r%2?"#a58c62":"#e3d2ac",De.y,De.h+
r);l(o,s,De.y,De.h)}}}function ch(e){for(let t=0;t<26;t++){let l=(1-t/26)**2;for(let o=0;o<De.h;o++)l>ft(De.x+t,o)*1.15&&S(e,t<1?"#a98a5c":t<3?"#cbb185":t<7?"#e2cfa8":"#f3e6c8",De.
x+t,De.y+o)}}function vi(e,t,l,o,n){let[s,r]=Lr[o],[a,i]=Ae(lt*l,Y.h*l),c=(p,y,b,g,k,M=g)=>i.drawImage(t,p*l,g*l,b*l,k*l,y*l,M*l,b*l,k*l);c(0,0,lt,0,Y.y),c(De.x,De.x,s-De.x,Y.y,Y.h-
Y.y),c(r,s,Y.w-r,Y.y,Y.h-Y.y),c(40,De.x,304,Y.y,4);for(let p of[Y.y,De.y+De.h])c(60,De.x,30,p,p===Y.y?De.y-p:Y.h-p);o||(c(r,s,De.x+De.w*2-r,De.y+60,50,De.y),c(300,s,14,De.y-3,3)),i.
save(),i.scale(l,l),ih(i),ch(i),dt({x:i,top:i},e.ribbon,De.x-8),i.restore();let q=e.spots.filter(p=>(p.y<Y.y?p.x<lt:p.x+p.w/2<s||p.x+p.w/2>=r)&&!(p.does.turn&&p.fold===(o?-1:1))).map(
p=>p.y>=Y.y&&p.x+p.w/2>=r?{...p,x:p.x-(r-s)}:p),h={top:i,spots:q};i.save(),i.scale(l,l);let{news:d}=e,f=d&&d[o?"back":"on"]+d.here.filter(p=>p.side!==o&&!p.guest).length;o?xl(h,-1,
De.x,n,f):xl(h,1,De.x+De.w*2-1-(r-s),n,f),i.restore(),yo(i,l,h.high);let{note:u}=e;return{picture:a,p:{...e,w:lt,spots:q,note:u&&o?{...u,x:u.x-(r-s)}:void 0}}}var $o={plain:{colour:"#8d5a34",b:4,tag:"#b99a6c"},carved:{colour:"#c0713c",b:5,tag:"#cb8450"},silver:{colour:"#b4b8c8",b:6,tag:"#c3c7d6"},gold:{colour:"#dca33a",b:7,tag:"#e2b041"}},
fh=[".ooooo...","ohhhmoo..","ohdddmmoo","ohdmddooo","omddo....","omdo.....","oomo.....",".ooo.....","..o......"],qh=[".......mmm.......",".....mmhhhmm.....","....mhohohohm....","..\
m.mhohohohm.m..",".mdmmdhohohdmmdm.","mdhdmmdhohdmmdhdm",".mddddmmmmmddddm."],hh=[".........h.........","....h...hoh...h....","....oh..ogo..ho....",".....oohhGhhoo.....","..mm..ogg\
ogggo..mm.",".mddm.oooooooo.mddm","mdhhdmdddddddmdhhdm",".mdddmmmmmmmmmdddm.","...mmoooooooomm...."],Ii="#d8344a",ji="#3a8fe0",Ti=(e,t)=>{let[l,,o,n]=ul(e);return{o:e,d:l,m:o,h:n,g:t,
G:t&&Ul(t,"#ffffff",.5)}},Br=(e,t,l,o,n,s,r)=>e.part(a=>t.forEach((i,c)=>[...i].forEach((q,h)=>n[q]&&a.put(l+(s?i.length-1-h:h),o+(r?t.length-1-c:c),n[q]))));function uh(e,t,l,o,n,s,r,{
grain:a,line:i}){let[c,,q,h]=ul(r),d=o+2*s,f=n+2*s;e.part(u=>{u.rect(t-s,l-s,d,f,r);for(let p=0;p<s;p++){let y=p/(s-1),b=2*(s-p);u.rect(t-s+p,l-s+p,o+b,1,y<.34?h:y<.67?q:r),u.rect(
t-s+p,l-s+p,1,n+b,y<.34?q:r),u.rect(t-s+p,l+n+s-1-p,o+b,1,y<.34?c:y<.67?r:q),u.rect(t+o+s-1-p,l-s+p,1,n+b,y<.34?c:r)}if(a)for(let p=0;p<d;p++)p*37%23<5&&(u.put(t-s+p,l-s+2,c),u.put(
t-s+p*5%d,l+n+2,c));i&&(u.rect(t-2,l-2,o+4,1,i),u.rect(t-2,l+n+1,o+4,1,i),u.rect(t-2,l-2,1,n+4,i),u.rect(t+o+1,l-2,1,n+4,i))})}function dh(e,t,l,o,n,s,r){let[a,,,i]=ul(r),c=Math.floor(
s/2),q=(h,d)=>{e.rect(h,d,2,2,i),e.put(h+1,d+1,a)};for(let h=2;h<o-3;h+=5)for(let d of[l-c-1,l+n+c-1])q(t+h,d);for(let h=2;h<n-3;h+=5)for(let d of[t-c-1,t+o+c-1])q(d,l+h)}function Fr(e,t,l,o,n,s="\
plain",r=$o[s].b){let{colour:a}=$o[s],i=Object.keys($o).indexOf(s),c=Ti(a);for(let h=0;h<4;h++)e.rect(t-r+3+h,l-r+4+h,o+2*r,n+2*r,"#14081a28");if(uh(e,t,l,o,n,r,a,{grain:!i,line:i>
2&&"#8a1f33"}),i)for(let h of[0,1])for(let d of[0,1])Br(e,fh,h?t+o+r-8:t-r-1,d?l+n+r-8:l-r-1,c,h,d);if(i>1&&dh(e,t,l,o,n,r,a),i>2){let h=Math.ceil(r/2)+1;for(let[d,f,u]of[[t+o/2-1,
l+n+h-3,Ii],[t-h+1,l+n/2-1,ji],[t+o+h-3,l+n/2-1,ji]])e.rect(d-1,f-1,4,4,"#6b4310"),e.rect(d,f,2,2,u),e.put(d,f,Ul(u,"#ffffff",.65))}let q=i>2?hh:i>1&&qh;q&&Br(e,q,Math.round(t+o/2)-
(q[0].length>>1),l-r-q.length+2,Ti(a,Ii)),e.rect(t-1,l-1,o+2,n+2,R1)}var Ni={heart:[".oo.oo.","ohooooo","ohooooo",".ooooo.","..ooo..","...o..."],star:["...o...","..hoo..","ohhoooo",
".ohooo.",".oo.oo.",".o...o."]},_i=(e,t,l,o)=>Ni[o]&&Br(e,Ni[o],t-3,l-3,o==="heart"?{o:"#d8344a",h:"#ff9aa6"}:{o:"#f7d35a",h:"#fff6c8"});var zi="court";var Wi=e=>e.split("-").reverse().join("/"),Gr=(e,t="")=>[...`${t}${e.name}${e.on}`].reduce((l,o)=>Math.imul(l^o.codePointAt(0),16777619)>>>0,2166136261)>>>3,Di=["harbour","beach","\
street","pond","woods","clouds","site","spring","rainforest","moon","cabin","city","cave","desert","meadow"],Ri=(e,t)=>t.find(l=>l.id===e.mascot)||t[Gr(e)%t.length],Pi=(e,t)=>t.includes(
e.place)?e.place:Di[Gr(e,"place")%Di.length],Li=e=>!e.includes(":"),mh=e=>e.wear.map(t=>t.id).filter(t=>t!==zi&&Li(t)),Hr=(e,t)=>[...e].sort()[Math.floor(t*e.length)];function ph(e,t=Math.
random){let{neck:l=[],head:o=[],hand:n=[]}=e.slots||{},s=e.wear[0].id,r=[l,t()<.8||!n.length?o:n].map(i=>i.filter(c=>c!==s&&Li(c))),a=t()<.35&&r.every(i=>i.length)?r.map(i=>Hr(i,t())).
join("+"):Hr(mh(e),t());return{colour:Hr(e.colours.map(i=>i.id),t()),wear:a}}function Ci(e,t){let l=0,o=ph(t,()=>Gr(e,`look${l++}`)%1e3/1e3),n=e.mascot===t.id;return{colour:n&&t.colours.
some(s=>s.id===e.colour)?e.colour:o.colour,wear:n&&e.wear&&fs(t,e.wear)?e.wear:o.wear}}var Bi=(e,t)=>t.find(l=>l.id===e.mascot)||t.find(l=>l.id==="bruno")||t[0],Fi=(e,t)=>{let l=e.
mascot===t.id;return{colour:l&&t.colours.some(o=>o.id===e.colour)?e.colour:t.colours[0].id,wear:l&&e.wear&&fs(t,e.wear)?e.wear:zi}};var Dn=80,So=78,wh=4,gh=e=>e.length<6?`#${[...e.slice(1)].map(t=>t+t).join("")}`:e;function kh(e,t,l,o,{pose:n="idle",wear:s,colour:r,dir:a=-1,centred:i}={}){t.anims[n]||(n=[t.states.
idle].flat(2).find(h=>t.anims[h]));let c=t.draw(n,0,{dir:a,...t.dress(s||t.wear[0].id,r||t.colours[0]?.id)}),q=l-t.feet.x;if(i){let[h,d]=[t.W,0];c.forEach((f,u)=>{f&&(h=Math.min(h,
u%t.W),d=Math.max(d,u%t.W))}),q=Math.round(l-(h+d)/2)}c.forEach((h,d)=>h&&e.put(q+d%t.W,o-t.feet.y+Math.floor(d/t.W),gh(h)))}function Hi(e,t,l,o,n,s,r,a){let i=F1(s,o,n,{feet:n-r});
for(let[c,q,h,d]of a)kh(i,c,Math.round(q),n-r+h+1,d);e.paste(i,t,l);for(let c=0;c<10;c++)e.rect(t,l+c,1,1,"#ffffff30")}var yh=[".kkkkk.","kk...kk",".....kk","....kk.","...kk..","..\
.kk..",".......","...kk..","...kk.."];function Gi(e,t,l,o,n,s=1){e.rect(t,l,o,n,"#e9dcc0");for(let i=0;i<n;i++)for(let c=0;c<o;c++)(c*7+i*3)%11===0&&e.put(t+c,l+i,"#dccba8");let r=t+
Math.round((o-7*s)/2),a=l+Math.round((n-9*s)/2);yh.forEach((i,c)=>[...i].forEach((q,h)=>q==="k"&&e.rect(r+h*s,a+c*s,s,s,"#a58c62")))}function Ui(e,t,l,o,n,s,r,a=9){if(Fr(e,t,l,o,n,
"gold",a),!s)return Gi(e,t,l,o,n,4);let i=Math.round(n*.14),c=r&&Bi(s,r),q=r?["gus","rollo","bruno"].map(f=>r.find(u=>u.id===f)).filter(f=>f&&f!==c):[],h={pose:"proud",wear:"court"},
d=[c,q[0],q[1]].map((f,u)=>f&&[f,o/2+[0,-.33,.33][u]*o,[0,3,4][u],u?h:{...h,...Fi(s,f)}]);Hi(e,t,l,o,n,"throne",i,d.filter(Boolean))}function Ki(e,t,l,o,n,s,r){if(Fr(e,t,l,o,n,s?.frame||
"plain"),!s)return Gi(e,t,l,o,n,2);let a=r&&Ri(s,r);Hi(e,t,l,o,n,Pi(s,B1),wh,a?[[a,(o-1)/2,0,{...Ci(s,a),centred:!0}]]:[])}function Yi(e,t,l,o,n,s){Ur(e,t,l,o,n,$o[s?.frame||"plain"].
tag),_i(e,t+o-1,l+1,s?.sign)}function Ur(e,t,l,o,n,s="#cfa24a"){let[r,,a,i]=ul(s);if(e.part(c=>{c.rect(t+2,l,o-4,n,s),c.rect(t,l+2,o,n-4,s),c.rect(t+1,l+1,o-2,n-2,s),c.rect(t+2,l,o-
4,1,i),c.rect(t,l+2,1,n-4,a),c.rect(t+2,l+n-1,o-4,1,r),c.rect(t+o-1,l+2,1,n-4,r);for(let q=3;q<n-3;q++)for(let h=3;h<o-3;h++){let d=(h+q*.8)%70;(d<7||d>10&&d<12)&&c.put(t+h,l+q,Ul(
s,"#fff6d0",.35))}}),!(n<25)){for(let[c,q,h,d]of[[4,4,o-8,1],[4,n-5,o-8,1],[4,4,1,n-8],[o-5,4,1,n-8]])e.rect(t+c,l+q,h,d,r);for(let c of[7,o-9])for(let q of[7,n-9])e.rect(t+c,l+q,3,
3,r),e.put(t+c,l+q,i)}}var bh=366,Mh=bh-58,$p=Mh+34;var xh="#4a3a30",Vi="#94806a",Kr="#3a2208",ot={x:28,y:22,w:236,h:150,b:10},zn={x:9,y:15,right:98,down:117},Il=9,Yr=e=>1+Math.ceil(Math.max(0,e-Il)/(2*Il)),Ji=e=>e?1+Il+(e-1)*2*Il:0,
Oh=(e,t,l,o)=>/[^ -\u024f]/.test(t)?e.small(t,l,o,{colour:Kr,align:"center",size:13,most:134}):e.title(t,l,o,{colour:Kr,align:"center",most:134,lines:1});function*Xi({donors:e,packs:t,
i:l,says:o,half:n,news:s},r){let a=yield*Wt("thanks",r,n,s),i=De.y+6,c=[],q=(f,u,p)=>a.x.drawImage(f.onto(Ae(1,1)[0]),u,p),h=(f,u,p,y,b,g)=>{c.push(g),f?f.link&&n0(a,{visit:f.link},
u,p,y,b,r("thanks_visit",{name:g})):n0(a,{tip:!0},u,p,y,b,`${g} ${r("thanks_tip")}`)},d=(f,u)=>{let p=new Co(304,354);for(let y=0;y<Il&&u+y<=e.length;y++){let b=e[u+y],g=zn.x+y%3*zn.
right,k=zn.y+Math.floor(y/3)*zn.down,M=b?b.name||r("thanks_somebody"):r("thanks_you");Ki(p,g,k,Dn,So,b,t),Yi(p,g-2,k+So+9,84,13,b),a.small(M,f+g+Dn/2,i+k+So+13,{colour:Kr,align:"ce\
nter",size:8.4,most:76}),h(b,f+g-7,i+k-12,Dn+14,So+29,M)}q(p,f,i-5)};if(l)d(Re-6,Ji(l)),d(M0-3,Ji(l)+Il);else{let[f]=e,u=new Co(292,248),p=Re-4,y=i+42,b=f?f.name||r("thanks_somebod\
y"):o.length?"…":r("thanks_free");a.title(r("thanks_title"),Re,De.y+30,{colour:xh}),a.small(r("thanks_about"),Re,De.y+45,{colour:Vi,size:9,most:284}),Ui(u,ot.x,ot.y,ot.w,ot.h,f,t,
ot.b),Ur(u,66,196,160,40,"#d9a33c"),q(u,p,y),Oh(a,b,p+146,y+216),a.small(f?[r("thanks_first"),f.on&&Wi(f.on)].filter(Boolean).join(" · "):o.length?"":r("thanks_first_free"),p+146,
y+228,{colour:"#5a3508",align:"center",size:8}),(f||!o.length)&&h(f,p+ot.x-ot.b,y+ot.y-ot.b,ot.w+2*ot.b,224,b),o.forEach((g,k)=>a.small(g,Re+142,y+254+k*12,{colour:Vi,align:"center",
size:9,most:284})),f&&d(M0-3,1)}return Ol(a,l*2+1),$l(a,[l>0,l<Yr(e.length)-1],r,s),dt(a,"#c98a2b"),a.names=c,a}var F0={left:26,y:58,w:329,h:362},Rn=F0.left+F0.w,jl={x:16,y:22,w:332,h:404},Ao=Y.wide/2,Wn=44,Zi=1900,$h="#f6ead0",Qi="#7d4030",Lt={x:F0.left,y:F0.y,w:lt-2*F0.left-26,h:F0.h},Pn=e=>e*
e*(3-2*e),Ln=e=>Math.max(0,Math.min(1,e)),e2=e=>({x:e?400:40,y:60});function Cn(e,t,l,o,n,s,r,a,i=0){let c=Math.round(l.w),q=[new Map,new Map],h=l.y+l.h/2,d=0,f=0,u=0;for(let p=0;p<
c;p++){let y=o+(n-o)*((p+.5)/c);d+=Math.cos(y),f+=Math.sin(y);let b=Zi/(Zi-f),g=d*b,k=q[f<-.01||y>1.5*Math.PI?0:1];for(let M=Math.floor(Math.min(u,g));M<Math.max(u,g);M++)k.get(M)?.
z>f||k.set(M,{z:f,i:p,big:b,up:g>u,dim:a*(1-Math.abs(Math.cos(y))**1.5)});u=g}return q.map(p=>()=>{for(let[y,{z:b,i:g,big:k,up:M,dim:x}]of p){let A=Math.round(l.h*k),v=(l.x+y)*t,j=Math.
round(h-A/2-b*.03)*t,D=M?s:r,R=(g+.5)/c;if(D){let Ie=Math.floor(R*D.w),$e=D.k||t;e.drawImage(D.im,(D.x+(M?Ie:D.w-1-Ie))*$e,D.y*$e,$e,D.h*$e,v,j,t,A*t)}else{e.fillStyle=g<c-i?$h:Qi,
e.fillRect(v,j,t,A*t),e.fillStyle=Qi;for(let Ie of i?[j,j+(A-i)*t]:[])e.fillRect(v,Ie,t,i*t)}let B=M?x:x*.6;B>.02&&(e.fillStyle=`rgba(58,34,16,${B})`,e.fillRect(v,j,t,A*t)),g>c-2&&
(e.fillStyle=i?Me:"#c5aa7c",e.fillRect(v,j,t,A*t))}})}var t2=(e,t,l)=>{let[o,n]=[Pn(Ln((e-.16)/.84)),Pn(Ln(e/.86))].map(s=>(t>0?s:1-s)*l);return[o,n]},Ct=(e,t,l,o,n,s,r)=>{e.save(),
e.beginPath(),e.rect(l*t,o*t,n*t,s*t),e.clip(),r(),e.restore()},l2=(e,t,l,o,n,s,r)=>{let a=Math.round(Math.min(n.w,n.w*(s+.3*r)));for(let i=0;i<a;i++)e.fillStyle=`rgba(60,36,16,${.34*
r*Math.min(1,(a-i)/70)})`,e.fillRect((o>0?l+i:l-1-i)*t,n.y*t,t,n.h*t)};function o2(e,t,l,o,n,s){let[r,a]=s>0?[l,o]:[o,l],[i,c]=t2(n,s,Math.PI),q=(i+c)/2,h={x:Rn,y:F0.y,w:F0.w,h:F0.
h},d={...h,x:F0.left},[,f]=Cn(e,t,h,i,c,{im:r,...h},{im:a,...d},.34);e.drawImage(o,0,0),Ct(e,t,d.x,d.y,d.w,d.h,()=>e.drawImage(r,0,0)),Ct(e,t,h.x,h.y,h.w,h.h,()=>e.drawImage(a,0,0)),
l2(e,t,Rn,Math.cos(q)>0?1:-1,h,Math.abs(Math.cos(q)),Math.sin(q)),Ct(e,t,Rn-14,F0.y-1,9,F0.h,()=>e.drawImage(o,0,0)),f()}function n2(e,t,l,o,n,s){let[r,a]=s>0?[l,o]:[o,l],[i,c]=t2(
n,s,Cr),[q,h]=Cn(e,t,Lt,i,c,{im:r,...Lt},null,.34),d=(i+c)/2;e.drawImage(o,0,0),Ct(e,t,Lt.x,Lt.y,Lt.w,Lt.h,()=>e.drawImage(a,0,0)),d<Math.PI&&l2(e,t,Lt.x,1,Lt,Math.max(0,Math.cos(d)),
Math.sin(d)),q(),h()}var s2=(e,t,l,o,n)=>{let s=(r,a)=>Math.round(r+(a-r)*Ln(e*2.5));return{x:t,y:s(Y.h/2+(jl.y-o.h/2)*n,Y.y),w:s(jl.w*n,l),h:s(jl.h*n,Y.tall)}},r2=(e,t,l,o,n,s)=>{
let r=Math.round(Wn*(1-Math.max(0,(o-.7)/.3)));r>=Wn||(Ct(e,t,s,Y.y,Wn,Y.tall,()=>e.drawImage(l,(n-r)*t,0)),Ct(e,t,-Wn,0,Y.w,Y.y-1,()=>e.drawImage(l,n*t,r*t)))};function a2(e,t,l,o,n){
let s=-Math.round((1-Pn(n))*(Ao/2)),r=Rn+s,a=n<.5?0:3,[,i]=Cn(e,t,s2(n,r,Ao,l,l.k/t),n*Math.PI,n*Math.PI,{...l,...jl},{im:o,x:Y.x,y:Y.y,w:Ao,h:Y.tall},.4,7);r2(e,t,o,n,s,r+Ao),Ct(e,
t,r-a,Y.y-1,Ao+1+a,Y.tall+20,()=>e.drawImage(o,s*t,0)),i()}function i2(e,t,l,o,n){let s=F0.left,r=lt-(Y.w-Y.wide)+Y.x-s,a=Math.round((lt-jl.w*l.k/t)/2)-s,i=Math.round((1-Pn(Ln(n*2.5)))*
a),c=n*Cr,[q,h]=Cn(e,t,s2(n,s+i,r,l,l.k/t),c,c,{...l,...jl},null,.4,8);r2(e,t,o,n,i,s+i+r),Ct(e,t,s+i,Y.y-1,r,Y.tall+20,()=>e.drawImage(o,i*t,0)),q(),h()}var Sh=48e3;var Ah=.14;function c2(e){let t=Sh/2,l=Array.from({length:Math.floor(e[0].length/t)},(n,s)=>Math.sqrt(e[0].subarray(s*t,(s+1)*t).reduce((r,a)=>r+a*a,0)/t)),o=l.findIndex((n,s)=>s+4<=l.length&&
l.slice(s,s+4).every(r=>r>Ah/5));return Math.max(0,o)/2}var Vr=e=>String(e).padStart(2,"0"),H0=e=>{let t=new Date(e);return`${t.getFullYear()}-${Vr(t.getMonth()+1)}-${Vr(t.getDate())}`},Eh=5,f2=5,Bn=(e,t)=>e<60?t("minutes",{n:e}):t("boo\
k_hours",{h:Math.floor(e/60),m:Vr(e%60)}),q2=e=>Object.fromEntries(Object.entries(e.pets||{}).map(([t,l])=>[t,{eggs:[...l.secrets||[]],level:hs(l.xp||0),wear:Object.keys(l.bought||
{}).filter(o=>o.startsWith("wear:")),foods:Object.keys(l.n||{}).filter(o=>o.startsWith("feed:")&&l.n[o]>0)}]));function vh(e,t,{pack:l,nameOf:o,t:n}){let s=[];for(let[r,a]of Object.
entries(t)){let i=e[r],c=l(r);if(!i||!c)continue;let q=o(r);for(let h of a.eggs){let d=!i.eggs.includes(h)&&c.secrets.find(f=>f.id===h);d&&s.push(["egg",n("book_found",{name:q,egg:d.
name})])}a.level>i.level&&s.push(["star",n("book_level",{name:q,n:a.level})]);for(let h of a.foods){let d=!i.foods.includes(h)&&c.foods.find(f=>`feed:${f.id}`===h);d&&s.push(["hear\
t",n("book_tried",{name:q,food:qn(d.name)})])}}return s}var Ih=(e,t)=>Object.entries(t).flatMap(([l,o])=>e[l]?o.wear.filter(n=>!e[l].wear.includes(n)).map(n=>[l,n.slice(5)]):[]);function h2({
store:e,t,days:l,write:o,now:n=Date.now}){let s=q2(e.save),r=0,a={secs:0,eggs:0,scenes:0},i="",c=new WeakSet,q=()=>{let f=Math.floor(a.secs/60),u=l()[i]||{},p={...f&&{together:(u.together||
0)+f},...a.eggs&&{eggs:(u.eggs||0)+a.eggs},...a.scenes&&{scenes:(u.scenes||0)+a.scenes}};a={secs:a.secs-f*60,eggs:0,scenes:0},Object.keys(p).length&&o(i,p)},h=()=>{r=0;let f=q2(e.save),
u=vh(s,f,{pack:x=>e.pack(x),nameOf:x=>e.nameOf(x),t}),p=Ih(s,f);if(s=f,p.length){let x=H0(n());o(x,{wear:[...l()[x]?.wear||[],...p]})}if(!u.length)return;let y=H0(n()),b=l()[y]?.lines||
[],g=u.filter(([,x])=>!b.some(([,A])=>A===x)),k=[...b,...g],M=k.length>f2?[...k.filter(x=>x[0]==="egg"),...k.filter(x=>x[0]!=="egg")].slice(0,f2):k;g.length&&o(y,{lines:k.filter(x=>M.
includes(x))})},d=e.subscribe(()=>{r||=L(h,500)});return{look:h,tick(f,u){if(!u?.pets.length||f>=60)return;let p=H0(n());p!==i&&(i&&q(),i=p),a.secs++;for(let{run:y,kind:b}of Jt(u))
c.has(y)||(c.add(y),a[b==="egg"?"eggs":"scenes"]++);a.secs>=Eh*60&&q()},keep:q,stop(){d(),G(r)},worked(f){let u=H0(n());o(u,{minutes:(l()[u]?.minutes||0)+f})}}}var jh=5,Th=11,Nh=3,_h=3,Jr=e=>e.slice(0,7),Dh=e=>{let[t,l]=e.split("-").map(Number);return`${e}-${new Date(t,l,0).getDate()}`},Xr=(e,t,l)=>[...new Set(e.filter(o=>!o.waits).map(o=>Jr(
t(o.at))))].filter(o=>t(l)>=Dh(o)).sort(),u2=e=>({egg:3,together:2,season:1,everyday:0})[e.kind]+Math.min(5,e.who.length)*.6+(e.first?2:0)+(e.said?.3:0)+(e.clothes||Number.isFinite(
e.pic)?1:0),zh=e=>[...e].sort((t,l)=>u2(l)-u2(t)||l.at-t.at);function d2(e,t,l){let o=[t];for(let n of[s=>o.every(r=>r.of!==s.of&&r.by!==s.by),s=>o.every(r=>r.of!==s.of||r.by!==s.by)])
for(let s of e)o.length<=l&&!o.includes(s)&&n(s)&&o.push(s);return o.slice(1)}function Wh(e,t,l){let o=["egg","heart","star","time"].map(s=>e.filter(r=>r[0]===s)).filter(s=>s.length),
n=[];for(;n.length<t&&o.some(s=>s.length);)for(let s of o)s.length&&n.length<t&&n.push(...s.splice(Math.floor(l()*s.length),1));return n.sort((s,r)=>s[1]<r[1]?-1:1)}function m2({month:e,
book:t,dayKey:l,now:o}){let n=t.moments.filter(g=>!g.waits&&Jr(l(g.at))===e),s=zh(n),r=s.find(g=>g.id===t.days[`${e}-01`]?.lead)||s[0];if(!r)return null;let a=Q0([...e].reduce((g,k)=>g*
31+k.charCodeAt(0),7)),i=Object.entries(t.days).filter(([g])=>Jr(g)===e).sort(([g],[k])=>g<k?-1:1),c=d2(s,r,Nh),q=i.flatMap(([g,k])=>(k.lines||[]).map(([M,x])=>[M,g,x])),h=c.length?
jh:Th,d=Wh(q,h,a),f=g=>i.reduce((k,[,M])=>k+(M[g]||0),0),u=i.flatMap(([,g])=>g.wear||[]).reverse(),p=[...u.filter((g,k)=>u.findIndex(M=>M[0]===g[0])===k),...u].filter((g,k,M)=>M.indexOf(
g)===k),y=new Map;for(let g of n)for(let k of g.who)y.set(k,(y.get(k)||0)+1);let b=q.filter(g=>g[0]==="egg").length;return{nr:Xr(t.moments,l,o).indexOf(e)+1,lead:r,best:d2(s,r,4),stories:c,
short:d,rest:q.length-d.length,wear:p.slice(0,_h),looks:u.length,stars:[...y].sort((g,k)=>k[1]-g[1]).slice(0,3),sums:{together:f("together"),minutes:f("minutes"),eggs:Math.max(f("e\
ggs"),b,n.filter(g=>g.kind==="egg").length),found:b,scenes:f("scenes"),levels:q.filter(g=>g[0]==="star").length,pictures:n.length},any:a}}var Eo="bird",Tl=30,$t=24,Zr=17,p2="#17131f",Rh={"#fff0a0":"#d3f3ff","#ffd04f":"#79c8f5","#e09a2b":"#3c83c4","#f3ba41":"#5aa7e4","#906426":"#2b5a92"},Ph=["...rkk...","kkkkkkkkk","k\
llkccccK","kwlkbbbbk","kllkbbbbk","kkkkkkkkk"],w2={k:p2,K:p2,r:"#ff5f6d",l:"#9fdcff",w:"#ffffff",c:"#8d87ab",b:"#6b6588"};function Lh(e,t,{fly:l=!1,up:o=0}={}){let n=e.draw("bird",
t,{colour:"brown",fly:l,shadow:!1}),s=Array(Tl*$t).fill(null),r=(p,y,b)=>{p>=0&&p<Tl&&y>=0&&y<$t&&(s[y*Tl+p]=b)},a=[];n.forEach((p,y)=>p&&a.push([y%e.W,Math.floor(y/e.W),p]));let i=Math.
min(...a.map(p=>p[0])),c=Math.max(...a.map(p=>p[1])),q=Zr-8,h=$t-1-c;for(let[p,y,b]of a)r(q+p-i,h+y,Rh[b]||b);let d=q+Math.round(m0(0,-6,o)),f=Math.round(m0($t-6,$t-12,o)),u=$t-(l?
9:7);if(o<1)for(let[p,y]of[[1,4],[8,9]])for(let b=u;b<f;b++)r(Math.round(m0(q+y,d+p,(b-u)/Math.max(1,f-u))),b,"#d8475c");return Ph.forEach((p,y)=>[...p].forEach((b,g)=>w2[b]&&r(d+g,
f+y,w2[b]))),s}function Ch({x:e,y:t,half:l,high:o,x0:n,x1:s,top:r,u:a}){let i=e-n>s-e?-1:1,c=e+i*(l+58*a);return{x:Math.max(n+24*a,Math.min(s-24*a,c)),y:Math.max(r+($t+6)*a,t-o-6*a),
side:i}}var Fn=class{constructor(t,l){Object.assign(this,{w:t,top:l,dir:-1,up:0,fly:!0}),this.pack=t.packs.find(o=>o.id==="bruno"),this.u=t.unit,this.el=is("canvas","pxm-extra pxm-\
top pxm-snap",t.layer),this.el.style.width=Tl*this.u+"px",this.el.style.transformOrigin="50% 100%"}get high(){return 14*this.u}show(t){let l=Math.floor(t/1e3*30)%60,o=Math.round(this.
up*4)/4,n=[l,this.fly,o].join();n!==this.last&&(this.last=n,vt(this.el,Tl,$t,Lh(this.pack,l,{fly:this.fly,up:o})));let s=this.fly?2*this.u*Math.sin(t/260):0;this.el.style.transform=
`translate(${Fl(this.x-(Zr+.5)*this.u)}px,${Fl(this.y-$t*this.u+s)}px)`+(this.dir>0?" scaleX(-1)":""),this.el.style.transformOrigin=`${(Zr+.5)/Tl*100}% 100%`}face(){let t=this.look?.();
t!=null&&Math.abs(t-this.x)>6*this.u&&(this.dir=t>this.x?1:-1)}over(t,l=()=>{}){let o=performance.now();return new Promise((n,s)=>{let r=()=>{if(this.w.gone||!this.el.isConnected)return s(
new Error("gone"));let a=performance.now(),i=t?Math.min(1,(a-o)/t):0,c=l(i,a);if(!this.off&&!this.holds&&this.face(),this.show(a),i===1||!t&&c)return n();X(r)};r()})}async to(t,l,o,n=12){
let[s,r]=[this.x,this.y];this.fly=this.off=!0,Math.abs(t-s)>4&&(this.dir=t>s?1:-1),this.w.sounds.effect("flap",{x:t,loud:.3}),await this.over(o,a=>{let i=I1(a);this.x=m0(s,t,i),this.
y=m0(r,l,i)-n*this.u*Bl(a),a>.75&&(this.off=!1)})}async come(t,l=[t],o=()=>t.x){let{u:n}=this,s=this.top(t.x,t.y),r=Math.min(...l.map(q=>q.x-q.half)),a=Math.max(...l.map(q=>q.x+q.half)),
i=Math.max(...l.map(q=>t.y-q.y+q.high)),c=this.at=Ch({x:(r+a)/2,y:t.y,half:(a-r)/2,high:i,x0:t.view.x0,x1:t.view.x1,top:s,u:n});this.x=c.x+c.side*90*n,this.y=s-4*n,this.look=o,await this.
to(c.x,c.y,1300,-8)}async click(t=()=>!0,l=()=>!0){await this.over(320,o=>this.up=o),await this.over(260),await this.over(0,t),l()&&await this.flash(),await this.over(320,o=>this.up=
1-o)}async flash(){this.holds=!0;let{u:t,w:l}=this,[{w:o,h:n,px:s}]=N1,r=is("canvas","pxm-extra pxm-front pxm-snap",l.layer),a=i=>vt(r,o,n,i);a(s),r.style.width=o*t+"px",r.style.transform=
`translate(${Fl(this.x+this.dir*14*t-o/2*t)}px,${Fl(this.y-9*t-n/2*t)}px)`,_1(r,a,()=>r.remove()),l.sounds.effect("camera",{x:this.x}),await this.over(420),this.holds=!1}async land(t){
await this.to(this.x,t,700,0),this.fly=!1}async leave(){this.look=null;let t=this.at.side,l=this.top(this.x,this.y);await this.to(this.x+t*110*this.u,l-4*this.u,1200,-10)}gone(){this.
el.remove()}};function g2(e,t){let l=[];for(let o=[...e];o.length||!l.length;){let[n,...s]=o,r=s.length?t(s[0])?s[1]&&!t(s[1])?2:1:[...s.slice(0,3),null].findIndex(a=>!a||t(a)):0;l.push([n,...s.
slice(0,r)].filter(Boolean)),o=s.slice(r)}return l}var Qr=6,y2=e=>e.box[2]-e.box[0],e1=e=>y2(e)>94,b2=e=>y2(e)>112;function M2({moments:e,days:t},l,o=0){let n=new Map;for(let[a,i]of Object.entries(t))(i.note||i.minutes||i.lines?.length)&&
n.set(a,[]);for(let a of e){let i=l(a.at);n.set(i,[...n.get(i)||[],a])}let s=[...n].sort(([a],[i])=>a<i?-1:1).flatMap(([a,i])=>g2(i.sort((c,q)=>c.at-q.at),e1).map(c=>({day:a,moments:c}))),
r=Xr(e,l,o);return r.forEach((a,i)=>{let c=s.findLastIndex(h=>h.day.slice(0,7)<=a),q=i===r.length-1&&!t[`${a}-01`]?.read;s.splice(c+1,0,{day:a,paper:!0,fresh:q,moments:[]})}),s}function k2(e,t=b2){
let l=[...e],o=[[]],n=0;for(;l.length;){n===Qr&&(o.push([]),n=0);let s=n%3===2?l.findIndex(a=>!t(a)):0,[r=null]=s<0?[]:l.splice(s,1);o.at(-1).push(r),n+=r&&t(r)?2:1}for(;n++<Qr;)o.
at(-1).push(null);return o}function t1(e,t,l){let o=new Map;for(let h of e)h.kind==="egg"&&h.by===t&&!o.has(h.of)&&o.set(h.of,h);let n=l.map((h,d)=>({egg:h,nr:d+1,m:o.get(h.id)})),
s=n.filter(h=>h.m).length,r=e.filter(h=>h.who.includes(t)&&!(h.kind==="egg"&&h.by===t&&o.get(h.of)===h)),a=k2(r.reverse()),i=k2(n,h=>!!h.m&&b2(h.m)),c=Array(Qr).fill(null),q=[];for(let h=0;h<
Math.max(i.length,a.length);h++)q.push({eggs:i[h]||c,rest:a[h]||c,got:s,more:r.length});return q}function x2({days:e,kept:t,crew:l,story:o}){let n=(o?.sides||[]).flatMap((s,r)=>r<o.
seen?[]:[{tab:"stories",i:0,side:s,id:`story ${r+1}`}]);e.forEach(({moments:s,day:r,fresh:a},i)=>{a&&n.push({tab:"days",i,side:0,id:r,paper:r}),s.forEach((c,q)=>(c.diary||c.waits)&&
n.push({tab:"days",i,side:q?1:0,id:c.id}))});for(let[s,r]of l)t.some(a=>a.fresh&&a.who.includes(s))&&t1(t,s,r).forEach((a,i)=>[a.eggs.map(c=>c?.m),a.rest].forEach((c,q)=>{for(let h of c)
h?.fresh&&n.push({tab:"cards",who:s,i,side:q,id:h.id,guest:h.by!==s})}));return n}var Bh=40,Fh=20,vo=10,Hh=560,Gh=700,Uh=260,Kh=["cobble","bruno","gus","moby","rollo","brick","nimbo","nook","noodle","mop","dunk","lump"],O2=({lit:e,w:t,h:l},o)=>e&&{"--lit":`${e[0]*
o}px ${e[1]*o}px / ${(t-e[0]-e[2])*o}px ${(l-e[1]-e[3])*o}px`},$2=["days","cards","stories","thanks"],l1=()=>oe("(prefers-reduced-motion: reduce)").matches,Yh={gus:"#f2a23c",rollo:"\
#6cc24a",bruno:"#a8683c",cobble:"#e0662f",moby:"#4a6cf0",brick:"#d9775a",nimbo:"#6f7fe8",nook:"#8d8f99",noodle:"#e0a35c"},S2=["#d98aa8","#5fae9a","#b08ad9","#c9a24a"],A2=e=>new Promise(
(t,l)=>{let o=new le;o.onload=()=>t(o),o.onerror=l,o.src=e}),Vh=["postcard","airmail"];function E2({React:e,store:t,desktop:l,moments:o,shares:n,thanks:s,ours:r=[],called:a=()=>"",
news:i=!1,stills:c,copies:q=!0,later:h,cached:d=Bh,t:f,room:u,changed:p=()=>{}}){let y=e?.createElement,b=(m,w)=>m===Eo?f(w?"shot_Bird":"shot_bird"):t.nameOf(m),g={moments:[],days:{}},
k=null,M="",x=null,A=()=>{},v=new Map,j=0,D=async()=>{let m=j,w=await l.book();!w||m!==j||(g=w,p())},R=D();async function B(m){if(!v.has(m)){let w=l.film(m).then(async O=>{if(!O)return O;
let $=await Promise.all(O.cuts.map(A2));return O.dark?.forEach((E,I)=>E&&($[I].dark=E)),O.on?.forEach((E,I)=>$[I].on=E),{...O,cuts:$}});w.catch(()=>v.delete(m)),v.set(m,w),v.size>d&&
v.delete(v.keys().next().value)}return v.get(m).catch(()=>null)}let Ie=m=>m.things||=Promise.all(m.poses.things.map(A2));async function $e(m){let w=await B(m),{clothes:O}=g.moments.
find(E=>E.id===m)||{};if(!O||!Ce(w))return w;let $=JSON.stringify(O);return w.worn?.key!==$&&(w.worn={key:$,film:P0.dressed(w,O,await Ie(w),t.pack)}),w.worn.film}let Ce=m=>!!m?.poses&&
m.poses.frames.flat().every(w=>!w.pet||t.pack(w.pet)),_e=()=>g.moments.filter(m=>!m.waits),be=(m,w)=>Math.min(w.cuts.length-1,m.pic??w.still),Ke=(m,w)=>{j++,g={...g,days:{...g.days,
[m]:{note:"",lines:[],minutes:0,...g.days[m],...w}}},l.say("book","day",m,w)},Be=(m,w)=>{j++,g={...g,moments:g.moments.map(O=>O.id===m?{...O,...w}:O)},l.say("book","change",m,w)},A0=m=>{
let w=t.pack(m);return w&&ut(w,"idle",0,void 0,[0,80,48])},s0=()=>{let m=Do(Y.w,Y.h);return Do(lt,Y.h)>m||u().w<Y.w*m},d0=m=>{let[w,O]=m.split(":");return O?f("book_room",{name:t.nameOf(
O)}):f(`back_${w}`)},{hash:Qe}=fo,w0=m=>{let w=r.find($=>$.id===m.by),O=m.poses&&P0.worn(m).get(m.by);return w&&{pack:w.id,colour:O?.[1]||t.save.pets[w.id]?.colour||"",wear:m.clothes?.[w.
id]||O?.[0]||"",scene:T0(m).scene,of:a(),nr:Qe(String(m.at))}},g0=(m,w)=>{let O=w==="airmail"?w0(m):null;return{t:f,face:Vh.includes(w)?A0(m.by):null,visit:O,title:O?f("mailTitle"):
"",from:O?.of?l4(O.of,t.pack(O.pack).name):""}},Ze=(m,w)=>w==="airmail"&&!w0(m)?"postcard":w,e0=(m,w,O,$)=>El(m,Ze(m,w),{...g0(m,w),low:O,issue:$}),nt=m=>`${fn(m.at)}, ${new Date(m.
at).toTimeString().slice(0,5)}`;function Bt(){let m=_e(),w=g.moments.length,O=m.filter(I=>I.kind==="egg").length,$=w?f(w>1?"book_new_n":"book_new_1",{n:w}):f("book_empty"),E=t.met.
map(I=>t.pack(I)).filter(Boolean);return kr({name:f("book_name"),count:m.length?m.length===1?f("book_count_1"):f("book_count",{n:m.length,eggs:O}):$,since:m.length?f("book_since",{
day:fn(Math.min(...m.map(I=>I.at)))}):f("book_hint"),crew:{view(I,N){let W=E.map(ve=>ut(ve,"idle",0,t.wears(ve))).sort((ve,Je)=>Je.height-ve.height),z=Math.max(W.length>2?2:1,Math.
ceil(W.length/5)),T=Math.ceil(W.length/z),je=z>1?Math.min(42,42/(z-1)):0,We=N-(z>1?48:28),me=et({w:I,h:N,feet:We,scene:"meadow",season:so(new Date)}),P=me.getContext("2d");for(let ve=0;ve<
z;ve++){let Je=W.slice(ve*T,(ve+1)*T),Te=N-14-Math.round((z-1-ve)*je)-(z>1?0:14),Se=(I-Je.reduce((Xe,c0)=>Xe+c0.width,0))/(Je.length+1),Ne=Se+(z>1?ve%2?6:-6:0);for(let Xe of Je){let c0=Math.
round(Ne);P.fillStyle="#2b243333",P.fillRect(c0+Math.round(Xe.width*.14),Te-1,Math.round(Xe.width*.72),2),P.drawImage(Xe,c0,Te-Xe.height),Ne+=Xe.width+Se}}return me}}},f)}let pt=()=>{
let m=M2(g,H0,i?Date.now():0);return m.length?m:[{day:H0(Date.now()),moments:[]}]},St=()=>{let{story:m}=t;return m?[...m.parts,...m.end?[m.end]:[]]:[]},Io=(m,w)=>_e().findLast(O=>O.
story===m&&H0(O.at)===w);function Yn(m){let w=St();if(!w.length)return null;let O=w.length,{by:$}=w[O-1],E=Vn(m,"stories"),I=Y0({tab:"stories",i:0}),N=O<5&&w.findIndex(W=>W.by===$)===
O-1&&Kh.includes($);return m.i=0,rl(Nn({parts:w.map((W,z)=>{let T=z<5&&(t.pack(W.by)||t.pack(t.met[0])),je=Io(z+1,W.day),We=`story ${z+1}`;return{day:Nl(W.day),...T&&{pack:T,wear:t.
wears(T)},take:je?.id,name:je?.name,fresh:I.here.some(me=>me.id===We)||E.has(We)}}),pieces:5,words:{map:f("story_map"),title:f(`story_${O}`),lines:f(`story_text_${N?$:O}`,{name:t.nameOf(
$)}).split("|"),count:f("story_count",{n:O,all:5}),scribble:f("story_scribble")},half:s0(),news:I},f))}let Y0=m=>{let w=x2({days:pt(),kept:_e(),crew:t.met.map(I=>t.pack(I)).filter(
Boolean).map(I=>[I.id,I.secrets]),story:{sides:St().map((I,N)=>Ir[N]),seen:t.story?.seen||0}}),O=I=>m&&I.tab===m.tab&&I.i===m.i&&(I.tab!=="cards"||I.who===m.who),$=w.filter(I=>!O(I)&&
!I.guest),E=$.filter(I=>m&&I.tab===m.tab&&(I.tab!=="cards"||I.who===m.who));return{tabs:$2.filter(I=>(I!=="thanks"||s)&&(I!=="stories"||St().length)),all:w,here:w.filter(O),days:$.
filter(I=>I.tab==="days").length,cards:$.filter(I=>I.tab==="cards").length,stories:$.filter(I=>I.tab==="stories").length,of:I=>$.filter(N=>N.who===I).length,back:E.filter(I=>I.i<m.
i).length,on:E.filter(I=>I.i>m.i).length}},Vn=(m,w)=>(m.page0!==w&&Object.assign(m,{page0:w,shown:new Set}),m.shown),a1=(m,{here:w},O)=>{let $=w.filter(I=>O===void 0||I.side===O),E=!1;
for(let I of $){if(w.splice(w.indexOf(I),1),I.tab==="stories"){m.shown.add(I.id),t.readStory(),E=!0;continue}if(I.paper){m.shown.add(I.id),Ke(`${I.paper}-01`,{read:!0}),E=!0;continue}
let N=g.moments.find(z=>z.id===I.id),W=I.tab==="days"?"diary":"fresh";m.shown.add(I.id),N?.[W]&&Be(I.id,{[W]:!1}),E=!0}E&&p()};async function C2(m){let w=pt(),O=Math.max(0,Math.min(
w.length-1,m.i??w.findIndex(me=>me.day===w.at(-1).day))),{day:$,moments:E}=w[O],I=new Date(`${$}T12:00`),N=g.days[$],W=!w[O-1]||w[O-1].day!==$,z=Vn(m,`days ${O}`),T=[];if(w[O].paper)
return B2(m,w,O,z);for(let[me,P]of E.entries()){let ve=await $e(P.id);if(!ve)continue;await V0?.();let Je=ve.cuts[be(P,ve)];T.push({id:P.id,name:P.name,waits:P.waits,fresh:P.diary||
z.has(P.id),wide:e1(P),laid:e0(P,"photo",!0),cut:Je,card:me===2&&{laid:e0(P,"card"),cut:Je}})}await V0?.();let je=E.map(me=>me.by).sort((me,P)=>E.filter(ve=>ve.by===P).length-E.filter(
ve=>ve.by===me).length)[0],We=t.pack(je||t.met[0]);return m.i=O,m.day=$,m.note=N?.note||"",m.first=W,rl(pr({at:I,under:`${fn(I)}, ${f(`in_${so(I)}`)}`,page:O*2+1,half:s0(),season:so(
I),feet:je,moments:T,lines:W?[...N?.lines||[],...N?.minutes?[["time",f("book_worked",{time:Bn(N.minutes,f)})]]:[]]:[],sits:We&&ut(We,"idle",4,t.wears(We)),first:W,turns:[O>0,O<w.length-
1],news:Y0({tab:"days",i:O})},f))}let i1=m=>h4(`${m}-15T12:00`),Ft=(m,w,O)=>f(w===1?`${m}_1`:m,{n:w,...O}),Nl=m=>`${m.slice(8)}/${m.slice(5,7)}`,Jn=async(m,w=[])=>{let O={...g,moments:g.
moments.filter(Se=>!w.includes(Se))},$=m2({month:m,book:O,dayKey:H0,now:Date.now()});if(!$)return null;let{lead:E,stars:I,sums:N,any:W}=$,z=await $e(E.id);if(!z)return Jn(m,[...w,E]);
let T=new Map;if(!$.wear.length)for(let Se of[E,...$.stories]){let Ne=Se===E?z:await $e(Se.id);if(Ce(Ne))for(let[Xe,[c0,D0]]of P0.worn(Ne))(!T.has(Xe)||_t(t.pack(Xe),c0))&&T.set(Xe,
[Xe,Se.clothes?.[Xe]||c0,D0])}let je=($.wear.length?$.wear:[...T.values()]).filter(([Se])=>t.pack(Se)).slice(0,3),We=([Se,Ne])=>_t(t.pack(Se),Ne),me=(Se,Ne,Xe,c0)=>xn(t.pack(Ne),Se,
56,Xe,c0??void 0),P=je[Math.floor(W()*je.length)]?.[0]||E.by,ve=t.met.filter(Se=>f(`paper_ad_${Se}`)!==`paper_ad_${Se}`),Je=()=>{let[Se]=ve.length?ve.splice(Math.floor(W()*ve.length),
1):[],Ne=Se?`_${Se}`:"";return{title:f(`paper_ad${Ne}`),words:f(`paper_adText${Ne}`).split("|"),by:Se&&ut(t.pack(Se),"idle",0,t.wears(t.pack(Se)))}},Te=[N.together>9&&["time",f("pa\
per_together",{time:Bn(N.together,f)})],N.eggs&&["egg",Ft("paper_eggs",N.eggs)],N.found>1&&N.found<N.eggs&&["egg",f("paper_first",{n:N.found})],["cam",Ft("paper_pictures",N.pictures)],
N.levels&&["star",Ft("paper_levels",N.levels)],N.scenes&&["heart",Ft("paper_scenes",N.scenes)],N.minutes&&["time",f("paper_focus",{time:Bn(N.minutes,f)})]];return{...$,film:z,name:f(
"paper_name"),motto:f("paper_motto"),month:i1(m),nr:f("paper_nr",{n:$.nr}),taken:E.taker&&!E.who.includes(E.taker)?f("paper_taken",{name:b(E.taker),day:Nl(H0(E.at))}):f("paper_kept",
{day:Nl(H0(E.at))}),fashion:{title:f("paper_fashion"),l:je.map(([Se,Ne,Xe])=>({head:me(54,Se,Ne,Xe),word:We([Se,Ne])||t.nameOf(Se)})),words:[$.wear.length?Ft("paper_new",$.looks):f(
je.some(We)?"paper_worn":"paper_bare"),f(`paper_quip_${Math.floor(W()*6)}`,{name:t.nameOf(P)})]},title:f("paper_numbers"),numbers:Te.filter(Boolean),also:f("paper_also"),briefly:f(
"paper_short"),short:$.short.map(([Se,Ne,Xe])=>[Se,Nl(Ne),Xe]),rest:$.rest>0&&$.short.length?Ft("paper_rest",$.rest):"",most:f("paper_most"),stars:I.filter(([Se])=>t.pack(Se)).map(
([Se,Ne])=>({head:me(51,Se,t.wears(t.pack(Se))),word:Ft("paper_shots",Ne)})),ads:[Je(),Je()]}};async function B2(m,w,O,$){let E=w[O].day,I=await Jn(E);Object.assign(m,{i:O,day:E,note:"",
first:!1});let N=[];for(let z of I?.stories||[]){let T=await $e(z.id);T&&N.push({id:z.id,name:z.name,day:Nl(H0(z.at)),m:z,cut:T.cuts[be(z,T)]})}let W=tl.inside({issue:I,stories:N});
return N.forEach((z,T)=>z.picture=tl.story(z.cut,z.m,T0(z.m),W.room[T])),rl(wr({month:E,front:{laid:e0(I.lead,"paper",!0,I),cut:I.film.cuts[be(I.lead,I.film)]},inside:{print:W,stories:N},
name:f("paper_open",{month:I.month}),page:O*2+1,half:s0(),turns:[O>0,O<w.length-1],fresh:w[O].fresh||$.has(E),news:Y0({tab:"days",i:O})},f))}async function F2(m){let w=await Jn(m.paper);
if(!w)return null;let{lead:O,film:$}=w,E=be(O,$);Object.assign(m,{from:0,to:0,at:E,as:"paper",issue:w,rec:{...O,...$,still:E}});let I=Zn(m),N=M||I,W=[];for(let z of w.best.toSpliced(
0,0,O).sort((T,je)=>T.at-je.at)){let T=await $e(z.id);T&&W.push([z.id,z.name,tl.story(T.cuts[be(z,T)],z,T0(z),{w:80,h:46})])}return zo(ko,{laid:m.laid=e0(O,"paper",!1,w),cut:$.cuts[E],
name:w.name,under:`${w.month}, ${w.nr}`,rows:[(await Qn(m,O))[1],...W.length>1?[[f("paper_lead"),W,O.id,z=>({lead:z})]]:[]],keys:jo(1,!0,m.moving),says:N?_l(N):null,lines:es(m,I),close:{
close:!0}})}async function H2(m){let w=t.met.map(Te=>t.pack(Te)).filter(Boolean).map((Te,Se)=>({id:Te.id,name:t.nameOf(Te.id),colour:Yh[Te.id]||S2[Se%S2.length],head:xn(Te,ht.w-2,ht.
h)})),O=_e(),$=w.find(Te=>Te.id===(m.who||O.at(-1)?.by))||w[0],E=t.pack($.id),I=t1(O,$.id,E.secrets),N=Math.max(0,Math.min(I.length-1,m.i||0)),{eggs:W,rest:z,got:T,more:je}=I[N];m.
who=$.id,m.i=N;let We=Vn(m,`cards ${$.id} ${N}`),me=async Te=>{let Se=await $e(Te.id);return Se&&{id:Te.id,name:Te.name,fresh:Te.fresh||We.has(Te.id),laid:e0(Te,"little"),cut:Se.cuts[be(
Te,Se)]}},P=({egg:Te,nr:Se})=>{let[Ne,Xe]=sn($.id,Te.id)||[],c0=Ne||(E.anims[Te.id]?Te.id:[E.states.idle].flat(2).find(G0=>E.anims[G0])),D0=[.5,.35,.65,.2,.8].map(G0=>Math.round(E.
total(c0)*G0)),z0=G0=>Fs(E.draw(c0,G0,{solo:1}),E.W,E.H),Wo=[Xe,...D0.filter(z0),0].filter(G0=>G0!=null),Pl;for(let G0 of Wo)if(!On(Pl=ut(E,c0,G0)))break;return{shape:On(Pl)?ut(E,"\
idle",0):Pl,hint:"?",nr:`${Se}/${E.secrets.length}`}},ve=await Promise.all(W.map(Te=>Te&&(Te.m?me(Te.m):P(Te)))),Je=await Promise.all(z.map(Te=>Te&&me(Te)));return rl(gr({who:{...$,
got:T,all:E.secrets.length,count:f("book_eggs",{n:T,all:E.secrets.length}),rest:f(je>1?"book_more":`book_more_${je}`,{n:je,name:$.name})},crew:w,slots:ve,kept:Je,page:N*2+1,turns:[
N>0,N<I.length-1],half:s0(),news:Y0({tab:"cards",who:$.id,i:N})},f))}let V0=null,G2=["postcard","airmail","photo","card"];function U2(m){let{donors:w,known:O}=s,$=Math.max(0,Math.min(
Yr(w.length)-1,m.i||0));return m.i=$,s.look(),rl(Xi({donors:w,packs:C1(t.packs),i:$,says:O?[]:_l(f(t.settings.updates?"thanks_soon":"thanks_off")),half:s0(),news:Y0({tab:"thanks",i:$})},
f))}let Xn=new Map,K2=async m=>{let w=m.who.filter(W=>t.pack(W)).flatMap(W=>t.backs(W).filter(z=>z.open)),O=["place","room","meadow","trip","reward"],$=[...w].sort((W,z)=>O.indexOf(
W.kind)-O.indexOf(z.kind)).map(W=>W.scene),{season:E,dark:I}=T0(m),N=[];for(let W of new Set($)){let z=[W,E,I].join();Xn.has(z)||Xn.set(z,et({w:80,h:46,feet:41,scene:W,season:E,dark:I})),
N.push([W,d0(W),Xn.get(z)]),await V0?.()}return N},c1=m=>!!o.tape&&fr()&&(m.shots?o.tape.music(m.shots[m.from].t,m.shots[m.to].t):!!m.rec?.sound),f1=async m=>{let w=null,O=0;try{w=
o.tape&&fr()&&await o.tape.play(..._n(m.list,m.i)),w&&(O=c2([w.getChannelData(0)]))}catch(I){console.error(I)}let $=O>6?_n(m.list,m.i)[0]+(O-3)*1e3:0,E=Oo({...m,from:$});if(!E||!w)
return E;try{return{...E,sound:Y4(await K4(w,V4(E.ms,O)))}}catch(I){return console.error(I),E}},Zn=m=>m.moving==="sound"&&!(t.settings.sound&&t.settings.volume>0)?f("talkingHush"):
"",Qn=async(m,w)=>[[f("book_as"),G2.filter(O=>O!=="airmail"||w0(w)).map(O=>[O,f(`as_${O}`)]),m.as,O=>({as:O})],[f("book_picture"),[[!1,f("still")],[!0,f("moving")],...c1(m)?[["soun\
d",f("talking")]]:[]].slice(0,m.as==="airmail"?1:3),m.moving,O=>({moving:O})],...T0(w).stage?[]:[[f("book_where"),await K2(w),T0(w).scene,O=>({place:O})]]],_l=m=>{let w=[""];for(let O of m.
split(" "))(w.at(-1)+O).length>46&&w.push(""),w[w.length-1]+=`${w.at(-1)?" ":""}${O}`;return w},es=(m,w)=>{let O=m.moving==="sound"?".mp4":m.moving?".gif":".png",$=["makes","copied",
"copiedFile","copiedNot","shareNot","savedNot","dragNow",...m.shots?["keptIn","keptNot"]:[],...c1(m)?["talkingHush"]:[]];return Math.max(...[w,f("savedAs",{file:`Downloads/${Wl(m)}${O}`}),
...$.map(E=>f(E))].map(E=>_l(E||"").length))};async function Y2(m,w,O){if(!Ce(w))return[];let{clothes:$}=Pr,E=$.worn(w),I=$.parts(w,O,m.clothes||{},await Ie(w),t.pack);return $.places(
I).map(([N,W])=>{let z=t.pack(N),[T,je]=E.get(N),We=m.clothes?.[N]||T,me=I.findLast(ve=>ve.pet===N),P=$.racks(z,ve=>t.owns(N,"wear",ve),`${We}+${T}`).filter(([ve,Je])=>$.shows(me,We,
ve,Je));return[N,t.nameOf(N),W,We,je??void 0,P]}).filter(N=>N[5].length)}let ts=new Map,q1=(m,w,O,$,...E)=>{let I=[m.name,w,O,$,...E].join();return ts.has(I)||ts.set(I,m(t.pack(w),
O,$,...E)),ts.get(I)},Dl=n?.4:.52,jo=(m,w,O)=>{let $=[...n?["share"]:[],...!q||c&&O?[]:["copy"],"save"];return $.map((E,I)=>[f(E),{[E]:!0},m/$.length,!!w&&!I])};function V2(m,w,O,$){
let[E,I,,N,W,z]=$.find(Ne=>Ne[0]===m.dress),T=t.pack(E),{wearsIt:je}=P0,[We,me]=z.find(([Ne])=>Ne===m.kind)||z.find(([Ne])=>Ne==="full")||z[0],P=me.map(Ne=>{let Xe=je(T,N,We,Ne.id),
c0=Xe?N:P0.change(T,N,We,Ne.id);return[Ne.id,Ne.name,q1(yr,E,c0,W),Xe]}),ve=Mr(P.map(([,,Ne])=>Ne)),Je=Math.max(1,Math.ceil(P.length/(3*ve))),Te=Math.min(Je-1,Math.max(0,m.page||0));
Object.assign(m,{from:0,to:0,kind:We,page:Te});let Se={laid:m.laid=e0(w,m.as),cut:O.cuts[m.at],name:f("dress_who",{name:I}),under:f("dress_now",{what:_t(T,N)||f("nothing")}),people:$,
who:E,kinds:z.map(([Ne])=>[Ne,T.slotNames?.[Ne]||f(`wear_${Ne}`)]),kind:We,items:P.slice(Te*3*ve,(Te+1)*3*ve),rows:ve,pages:[Te,Je],hint:$.length>1&&f("dress_other"),keys:[[f("dres\
s_done"),{dressed:!0},.6,!0],[f("dress_was"),{undress:E},.4]],close:{close:!0}};return zo(xr,Se)}async function J2(m,w,O){let $=g.moments.find(P=>P.id===m.take),E=await B($.id),I=P0.
worn(E),{[w]:N,...W}=$.clothes||{},z=O&&O!==I.get(w)[0]?{...W,[w]:O}:W,T=$.was||{box:$.box,wears:$.wears};if(!Object.keys(z).length)return Be($.id,{clothes:{},was:null,...T});let je=P0.
parts(E,be($,E),z,await Ie(E),t.pack),We=[$.by,...$.who.filter(P=>P!==$.by)].map(P=>{let ve=t.pack(P);return ve?_t(ve,z[P]||I.get(P)?.[0]||""):""}),me=We.filter(Boolean).join(", ").
split(", ");return Be($.id,{clothes:z,was:T,box:P0.boxWith(T.box,je),wears:me.length>3?`${me.slice(0,3).join(", ")} …`:me.join(", ")})}async function X2(m){let w=g.moments.find(z=>z.
id===m.take),O=w&&await $e(w.id);if(!O)return null;let $=O.cuts.length-1;Object.assign(m,{from:0,to:$,at:Math.min($,m.at??be(w,O))}),m.rec={...w,...O,still:m.at};let E=await Y2(w,await B(
w.id),m.at);if(m.dress&&E.some(z=>z[0]===m.dress))return V2(m,w,O,E);m.dress=null,(!m.thumbs||m.where!==w.back||m.wore!==w.clothes)&&(m.where=w.back,m.wore=w.clothes,m.thumbs=Wr(w,
O.cuts,vo));let I=w.taker&&!w.who.includes(w.taker)?f("shot_by",{name:b(w.taker)}):"",N=Zn(m)||[I,w.waits&&f(w.first?"shot_first":"shot_waits")].filter(Boolean).join(" "),W=M||N;return zo(
ko,{laid:m.laid=e0(w,m.as),cut:O.cuts[m.at],renames:!0,name:w.name,under:`${w.names[0]}${w.names.length>1?` +${w.names.length-1}`:""}, ${nt(w)}`,rows:[...await Qn(m,w),...E.length?
[[f("dress_them"),E.map(([z,T,,je,We])=>[z,T,q1(br,z,je,We,An(E.length)-5,mo)]),null,z=>({dress:z}),!0]]:[]],people:E,keys:w.waits?[[f("keepIn"),{yes:!0},Dl,!0],...jo(1-Dl,!1,m.moving)]:
jo(1,!0,m.moving),more:[f(m.sure?"book_sure":"book_toss"),{remove:!0}],says:W?_l(W):null,lines:es(m,N),close:{close:!0},strip:$>1&&{...m.thumbs,now:O.cuts[m.at],at:m.at/$*(vo-1),words:[
f("before"),f("dragIt"),f("after")]}})}async function Z2(m){let w=m.rec=m.recs[m.at]||=Oo({list:m.shots,i:m.at,only:m.only,store:t,now:m.now,film:!1});if(!w)return null;m.place&&(w.
back=m.place),await V0?.(),m.laid=e0(w,m.as),await V0?.(),(!m.thumbs||m.where!==w.back)&&(m.where=w.back,m.thumbs=Rr({list:m.shots,at:m.at,only:m.only,from:m.from,to:m.to,n:vo,look:w}),
await V0?.());let O=Zn(m)||(m.as==="card"?f(`keep_${w.kind}`):""),$=M||O,E=Math.round((m.shots.at(-1).t-m.shots[m.from].t)/1e3);return zo(ko,{laid:m.laid,cut:w.cuts[w.still],name:f(
"keepNow"),under:`${w.names[0]}${w.names.length>1?` +${w.names.length-1}`:""}, ${nt(w)}`,rows:await Qn(m,w),keys:[m.kept?[f("book_open"),{open:!0},Dl,!0]:[f("keepIn"),{keep:!0},Dl,
!0],...jo(1-Dl,!1,m.moving)],more:m.kept?null:[f("book_toss"),{close:!0}],says:$?_l($):null,lines:es(m,O),close:{close:!0},strip:{...m.thumbs,now:m.thumbs.one(m.at),at:(m.at-m.from)/
Math.max(1,m.to-m.from)*(vo-1),words:[f(E>1?"ago":"ago_1",{n:E}),f("dragIt"),f("pressed")]}})}let h1=async(m,w)=>{if(!w)return wo(m);for(;;){let{done:O,value:$}=m.next();if(O)return $;
await w()}},rl=m=>h1(m,V0),u1=m=>m.shots?Z2(m):m.take?X2(m):m.paper?F2(m):m.tab==="cards"?H2(m):m.tab==="days"?C2(m):m.tab==="stories"?Yn(m):m.tab==="thanks"?U2(m):Bt(),zl=null,He=(m,w="")=>{
M=w,k=m,A()},d1=m=>({list:m.shots,i:m.at,only:m.only,store:t,now:m.now,film:!0,later:h}),m1=(m,w)=>w&&{...w,back:m.place||w.back},p1=m=>m.shots?m1(m,Oo(d1(m))):m.rec,w1=async m=>m.
shots?m1(m,await f1(d1(m))):m.rec,To=async(m,w)=>{let O=w!=="airmail"&&m.moving,$=O==="sound"?await w1(m):p1(m),E={...g0($,w),issue:m.issue};return O==="sound"?zr($,w,E):O?Dr($,w,E):
_r($,Ze($,w),E)},g1=0,Q2=(m,w)=>{g={...g,moments:g.moments.map(O=>O.id===m?{...O,pic:w}:O)},G(g1),g1=L(()=>Be(m,{pic:w}),300)},Wl=m=>m.paper?`${f("paper_name")}, ${i1(m.paper)}`:`${m.
rec.names[0]}, ${m.rec.name} ${H0(m.rec.at)}`,ls=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(m=>m.toString(16).padStart(2,"0")).join("");async function al(m){let w=k;if(!w)
return;if("tab"in m)return He({tab:m.tab});if(m.visit||m.tip)return window.open(m.visit||`${L1[0][1]}support.html`),zl?zl():_o();if("who"in m)return He({tab:"cards",who:m.who});if(w.
dress){if(m.close||m.dressed)return He({...w,dress:null,page:0,moving:w.moved});if(m.turn)return He({...w,page:w.page+m.turn});if(m.kind)return He({...w,kind:m.kind,page:0});if(m.piece||
m.undress){let $=g.moments.find(N=>N.id===w.take),E=await B($.id),I=$.clothes?.[w.dress]||P0.worn(E).get(w.dress)[0];return await J2(w,w.dress,m.piece?P0.change(t.pack(w.dress),I,w.
kind,m.piece):null),k===w&&He({...w})}}if(m.dress)return He({...w,dress:m.dress,page:0,moving:!1,moved:w.dress?w.moved:w.moving,sure:!1});if("turn"in m)return He({...w,i:w.i+m.turn});
if("as"in m||"moving"in m||"place"in m)return!("moving"in m)&&(w.take||w.kept)&&Be(w.take||w.kept,m.place?{back:m.place}:m),He({...w,...m,...m.as==="airmail"&&{moving:!1},sure:!1});
if(m.take){let $=g.moments.find(E=>E.id===m.take);return($.fresh||$.diary)&&Be($.id,{fresh:!1,diary:!1}),He({take:$.id,as:$.as,moving:!$.waits&&$.as!=="airmail",back:w})}if(m.paper)
return He({paper:m.paper,moving:!0,back:w});if(m.lead)return Ke(`${w.paper}-01`,{lead:m.lead}),He({...w});if(m.close)return w.back?He(w.back):zl?zl():_o();if(m.open)return He({tab:"\
days"});if(m.yes)return Rl(w.take,!0),He({...w,sure:!1},f("keptIn"));if(m.name)return Be(w.take,{name:m.name}),He({...w});if(m.remove)return w.sure?(Rl(w.take,!1),He(w.back||{tab:"\
days"})):He({...w,sure:!0});if(w.busy)return;w.busy=!0;let O=($,E)=>{w.busy=!1,k&&(k===w||k.busy)&&He({...k,busy:!1,...E},$)};M?He({...w}):He({...w},f("makes")),await new Promise($=>L(
$,40));try{if(m.keep){let{cuts:N,span:W,...z}=await w1(w),T={...z,id:ls(),as:w.as,fresh:!0,diary:!0},je=await l.store({...T,cuts:N.map(We=>We.toDataURL())});if(je){let{ms:We,still:me,
poses:P,dark:ve,sound:Je,...Te}=T;j++,g={...g,moments:[...g.moments,Te]},p()}return O(f(je?"keptIn":"keptNot"),{kept:je&&T.id})}let $=await To(w,w.as),E=Wl(w);if(m.copy)return O(f(
await l.copy($,E)?w.moving?"copiedFile":"copied":"copiedNot"));if(m.share){let N=C.querySelector(".pxm-out")?.getBoundingClientRect(),W=N&&await l.share($,E,N.left+N.width/2,N.top+
N.height/2);return O(W?"":f("shareNot"))}let I=await l.save($,E);return O(I?f("savedAs",{file:I}):I===!1?f("savedNot"):"")}catch($){return console.error($),O(f("savedNot"))}}let At=null,
il=!1,No=m=>{let w=m.rec,O=JSON.stringify([m.take,m.paper,w.at,m.at,m.as,m.moving,m.place,w.back,w.name,w.clothes]);if(At?.key===O)return At;let $=At={key:O,ready:!1};return $.done=
(async()=>{let E=await To(m,m.as);if(At!==$)return!1;let[I]=C0(m.laid,m.rec.cuts[m.shots?0:m.at],1),N=new Uint8Array(await(await new Promise(W=>I.toBlob(W,"image/png"))).arrayBuffer());
return At===$&&($.ready=await l.hold(E,Wl(m),N))})().catch(E=>(console.error(E),At===$&&(At=null),!1)),$},_o=()=>He(null);function Rl(m,w){w?Be(m,{waits:!1}):(j++,g={...g,moments:g.
moments.filter(O=>O.id!==m)},v.delete(m),l.say("book","remove",m)),p()}let Do=(m,w)=>{let{w:O,h:$}=u(),E=H||1,I=Math.min(O*E/m,$*E/w),N=I<2?Math.floor(I*2)/2:Math.floor(I);return Math.
max(1,Math.min(N,Math.round(2*E)))/E};function ec({of:m,k:w,fine:O}){let $=e.useRef(null);return e.useLayoutEffect(()=>{let E=m(O),I=$.current;I.width=E.width,I.height=E.height,Object.
assign(I.style,{width:`${E.width/O*w}px`,height:`${E.height/O*w}px`}),I.getContext("2d").drawImage(E,0,0)},[m,w,O]),y("canvas",{ref:$,"aria-hidden":!0})}function tc({v:m,k:w}){let O=e.
useRef(null);e.useEffect(()=>{let W=m.shots?p1(m):m.rec,z=H||1,T=O.current;if(!W||!T)return;let je=W.still,We=0,me=0,P=C0(m.laid,W.cuts[je],Math.max(1,Math.round(w*z))),ve=T.getContext(
"2d");T.width=P[0].width,T.height=P[0].height;let Je=()=>{C0(m.laid,W.cuts[je],Math.max(1,Math.round(w*z)),P,We),ve.drawImage(P[0],0,0),We+=W.ms[je],me=L(Je,W.ms[je]),je=(je+1)%W.cuts.
length};return Je(),()=>G(me)},[m.laid,m.at,w]);let{x:$,y:E}=m.print.lies[0],{w:I,h:N}=m.laid.print;return y("canvas",{ref:O,"aria-hidden":!0,style:{left:$*w,top:E*w,width:I*w,height:N*
w}})}let os=(m,w)=>({...m,side:w,...vi(m.both,m.whole,m.fine,w,f)}),zo=async(m,w)=>{await V0?.();let O=m(w);await V0?.();let $=m({...w,below:!0}),[E,I]=[O,$].map(N=>Do(N.w,N.h));return I>
E||I===E&&O.w*E>u().w?$:O},k1=function*(m,w,O,$){let E=w.w===Y.w&&s0(),I=Do(E?lt:w.w,w.h),N=Math.ceil(I*(H||1)),W={v:m,p:w,k:I,half:E,fine:N,book:w.w===Y.w,both:w,picture:yield*En(
w,N)};if(yield,!E)return W;let z=O?.half&&O.v.tab===m.tab&&O.v.who===m.who&&O.v.i===m.i;return os({...W,whole:W.picture},z?O.side:w.first??$)};function lc(){let[,m]=e.useReducer(_=>_+
1,0),[w,O]=e.useState(null),$=e.useRef(null),E=e.useRef(null),I=e.useRef(null),N=e.useRef(null),W=e.useRef(0),z=e.useRef(0);A=m;let T=k;zl=async()=>{let _=k,F=l1()?null:$.current?.
animate([{},{opacity:0,transform:"translateY(24px)"}],{duration:130,fill:"forwards"});await F?.finished.catch(()=>{}),k===_?_o():F?.cancel()},e.useEffect(()=>{let _=++z.current;if(!T){
O(null);return}(async()=>{await Promise.all([R,Al()]);let F=await u1(T);if(_!==z.current)return;if(!F)return He(T.back||null);T.print=F;let t0=wo(k1(T,F,N.current,W.current));O(t0),
t0.half&&(W.current=0)})().catch(F=>{console.error(F),He(null)})},[T]),e.useLayoutEffect(()=>{let _=E.current;if(!_||!w)return;_.width=w.picture.width,_.height=w.picture.height,_.getContext(
"2d").drawImage(w.picture,0,0);let F=N.current;return N.current=w,F?We(F,w):je()},[w]);let je=()=>{let _=$.current,F=x;if(x=null,!F||l1())return;_.style.animation="none";let t0=_.getBoundingClientRect(),
L0=F.left+F.width/2-t0.left-t0.width/2,st=F.top+F.height/2-t0.top-t0.height/2;_.animate([{transform:`translate(${L0}px, ${st}px) scale(${F.height/t0.height})`},{transform:"none"}],
{duration:Uh,easing:"cubic-bezier(0.2, 0.8, 0.3, 1)"})},We=(_,F)=>{let t0=I.current,L0=rt=>rt.v.tab&&rt.v.tab!=="cover",st=_.v.tab==="cover"&&L0(F),Po=L0(_)&&L0(F)&&(_.v.tab!==F.v.
tab||_.v.who!==F.v.who||_.v.i!==F.v.i||_.side!==F.side);if(!t0||!st&&(!F.half!=!_.half||_.fine!==F.fine)||l1()||!(st||Po))return;let cl=F.picture.width/F.p.w,fl=t0.getContext("2d"),
Et=e2(F.half),ac={im:_.picture,h:_.p.h,k:_.fine},[b1,M1]=[_,F].map(rt=>$2.indexOf(rt.v.tab)),ic=b1===M1?_.v.who===F.v.who?Math.sign(F.v.i-_.v.i||F.side-_.side):1:Math.sign(M1-b1),cc=st?
Gh:Hh,fc=performance.now(),x1=0;t0.width=F.picture.width+2*Et.x*cl,t0.height=F.picture.height+2*Et.y*cl,Object.assign(t0.style,{left:`${-Et.x*F.k}px`,top:`${-Et.y*F.k}px`,width:`${(F.
p.w+2*Et.x)*F.k}px`,height:`${(F.p.h+2*Et.y)*F.k}px`}),$.current.classList.add("pxm-turns"),$.current.classList.toggle("pxm-opens",st);let O1=()=>{Q(x1),t0.width=t0.height=0,$.current?.
classList.remove("pxm-opens","pxm-turns")},$1=()=>{let rt=(performance.now()-fc)/cc;if(rt>=1)return O1();fl.imageSmoothingEnabled=!1,fl.setTransform(1,0,0,1,0,0),fl.clearRect(0,0,t0.
width,t0.height),fl.translate(Et.x*cl,Et.y*cl),st?(F.half?i2:a2)(fl,cl,ac,F.picture,rt*rt*(3-2*rt)):(F.half?n2:o2)(fl,cl,_.picture,F.picture,rt,ic),x1=X($1)};return $1(),O1};if(e.useEffect(
()=>{w?.both.news&&a1(w.v,w.both.news,w.half?w.side:void 0)},[w]),e.useEffect(()=>{w||(N.current=null),w&&$.current?.focus({preventScroll:!0})},[!!w]),e.useEffect(()=>{w&&C.activeElement===
C.body&&$.current?.focus({preventScroll:!0})},[w]),!T||!w)return null;let{p:me,k:P,half:ve,side:Je,book:Te}=w,{w:Se}=me,Ne=_=>{if(ve&&Je!==(_>0?1:0))return O(os(w,_>0?1:0));if(w.both.
spots.some(F=>F.does.turn===_))return W.current=_>0?0:1,al({turn:_})},Xe=_=>{if(_.key==="Escape")return _.preventDefault(),al({close:!0});let F={ArrowLeft:-1,ArrowRight:1}[_.key];if(!(!F||
/TEXTAREA|INPUT/.test(_.target.tagName)))return T.to>T.from?ns(T,T.at+F):Ne(F)},c0=_=>{if(!(_.buttons&1)&&_.type!=="pointerdown")return;_.type==="pointerdown"&&_.currentTarget.setPointerCapture(
_.pointerId);let F=_.currentTarget.getBoundingClientRect(),t0=1/vo,L0=((_.clientX-F.left)/F.width-t0/2)/(1-t0);ns(T,T.from+L0*(T.to-T.from))},D0=l.hold&&T.laid&&!T.dress&&me.lies[0],
z0=D0&&{x:D0.x,y:D0.y,w:T.laid.print.w,h:T.laid.print.h},Wo=async _=>{if(_.preventDefault(),il||T.busy)return;let F=No(T);if(il=!0,!F.ready){He({...T},f("makes"));let L0=!1,st=()=>L0=
!0;ee("pointerup",st,{once:!0});let Po=await F.done;if(te("pointerup",st),il=!1,!k||At!==F||(He({...k},Po?L0?f("dragNow"):"":f("copiedNot")),!Po||L0))return;il=!0}let t0=$.current;
t0?.classList.add("pxm-aside"),await new Promise(L0=>L(L0,30)),await l.drag(),il=!1,t0?.classList.remove("pxm-aside")},Pl=_=>z0&&_.does.dress&&_.x>=z0.x&&_.x<z0.x+z0.w&&_.y>=z0.y&&
_.y<z0.y+z0.h,{w:G0,h:ss}=u(),Ll=me.h*P;!Te&&!T.tab&&(T.seat||=[(G0+Se*P)/2,(ss-Ll)/2]);let[oc,nc]=T.seat||[],sc=T.seat&&{left:Math.round(Math.max(0,oc-Se*P)-(G0-Se*P)/2),top:Math.
round(Math.min(ss-Ll,nc)-(ss-Ll)/2)},rc=_=>y("button",{type:"button",className:"pxm-shut","aria-label":f("book_close"),style:_,onClick:()=>al({close:!0})}),Ro=_=>({left:_.x*P,top:_.
y*P,width:_.w*P,height:_.h*P,...O2(_,P)});return y("div",{ref:$,className:`pxm-book${Te?"":" pxm-one"}`,role:"dialog","aria-label":f(T.shots?"keepNow":"book"),tabIndex:-1,onKeyDown:Xe,
style:{width:Se*P,height:Ll,...sc}},y("div",{className:"pxm-leaf",style:{width:Se*P,height:Ll}},y("p",{className:"pxm-said",role:"status"},M),me.names&&y("ol",{className:"pxm-said"},
me.names.map((_,F)=>y("li",{key:F},_))),y("canvas",{ref:E,"aria-hidden":!0,style:{left:0,top:0,width:me.w*P,height:me.h*P}}),T.moving&&w.v===T&&T.laid&&y(tc,{v:T,k:P}),z0&&y("div",
{className:"pxm-out",title:f("dragOut"),draggable:!0,style:{left:z0.x*P,top:z0.y*P,width:z0.w*P,height:z0.h*P},onPointerEnter:()=>No(T),onPointerMove:()=>il||No(T),onDragStart:Wo}),
y("canvas",{ref:I,className:"pxm-over","aria-hidden":!0,width:0,height:0}),me.spots.map((_,F)=>y("button",{key:`${JSON.stringify(_.does)}${F}`,type:"button","aria-label":_.label===
"close"?f("book_close"):_.label,"data-fold":_.fold,"aria-pressed":"on"in _?!!_.on:void 0,title:_.does.take||_.does.paper||_.does.lead||_.does.who||_.does.piece||_.does.dress||_.does.
visit||_.does.tip?_.label:void 0,style:Ro(_),className:_.rise?"pxm-rises":void 0,...Pl(_)&&{draggable:!0,onPointerEnter:()=>No(T),onDragStart:Wo},onClick:()=>_.does.turn?Ne(_.does.
turn):al(_.does)},_.rise&&y(ec,{of:_.rise,k:P,fine:w.fine}))),me.strip&&y("div",{className:"pxm-strip",role:"slider",tabIndex:0,"aria-label":f("dragIt"),"aria-valuemin":0,"aria-val\
uemax":T.to-T.from,"aria-valuenow":T.at-T.from,style:Ro(me.strip),onPointerDown:c0,onPointerMove:c0}),me.name&&y("input",{key:`${T.take} ${T.rec?.name}`,className:"pxm-name",defaultValue:T.
rec?.name,maxLength:40,"aria-label":f("book_name_edit"),title:f("book_name_edit"),spellCheck:!1,style:{...Ro(me.name),fontSize:18.7*P},onKeyDown:_=>{_.key==="Escape"?_.target.value=
T.rec.name:_.stopPropagation(),(_.key==="Escape"||_.key==="Enter")&&(_.stopPropagation(),_.target.blur(),$.current?.focus({preventScroll:!0}))},onBlur:_=>{let F=_.target.value.trim();
F&&F!==T.rec.name&&al({name:F})}}),me.note&&y("textarea",{key:T.day,defaultValue:T.note,maxLength:400,placeholder:f("book_note"),"aria-label":f("book_note"),spellCheck:!1,style:{...Ro(
me.note),fontSize:me.note.size*P,lineHeight:`${me.note.step*P}px`},onKeyDown:_=>_.key!=="Escape"&&_.stopPropagation(),onChange:_=>Ke(T.day,{note:_.target.value})})),Te&&rc({top:44*
P-40,right:ve?0:(Y.w-700)*P}))}let ns=(m,w)=>{let O=Math.max(m.from,Math.min(m.to,Math.round(w)));O!==m.at&&(m.take&&Q2(m.take,O),He({...m,at:O,kept:!1}))},y1={View:lc,flat:{async draw(m,w,O){
await Promise.all([R,Al()]),V0=Cl(E=>L(E));let $=await u1(m);return await V0(),$&&rl(k1(m,m.print=$,w,O))},does:al,move:ns,see:a1,turned:os,writeDay:Ke,get view(){return k},get says(){
return M},hear:m=>A=m,lost:m=>He(m.back||null)},single:{get all(){return[...g.moments].sort((m,w)=>m.at-w.at)},async print(m){await Promise.all([R,Al()]);let w=g.moments.find($=>$.
id===m),O=w&&await $e(m);return O?{laid:e0(w,"photo"),cut:O.cuts[be(w,O)],box:w.box}:null},async save(m,w){let O=g.moments.find(I=>I.id===m),$=O&&await $e(m);if(!$)return!1;let E={
...O,...$,still:be(O,$)};return l.save(await To({rec:E,moving:w},"photo"),Wl({rec:E}))},take:()=>y1.shoot({shots:[...o.list],yours:!0}),seen:m=>Be(m,{fresh:!1,diary:!1}),settle:Rl},
close:_o,get open(){return!!k},get days(){return g.days},get kept(){return _e()},pictured:({kind:m,by:w,id:O})=>g.moments.some($=>$.of===O&&m==="egg"==($.kind==="egg")&&(m!=="egg"||
$.by===w)),get news(){return new Set(Y0().all.map(m=>m.id)).size},writeDay:Ke,fit:()=>k&&He({...k}),loaded:R,refresh:D,async shoot({by:m,shots:w,on:O,last:$,first:E,story:I,yours:N}){
await Promise.all([R,Al()]);let W=h?Cl(D0=>L(D0)):null,z=await h1(Hs(w,O?.by),W);if(!z)return null;let T=await f1({list:w,i:$?w.length-1:z.at,only:O?.by||N&&z.on?.by,store:t,now:new Date,
later:h});if(!T)return null;let{span:je,...We}=T,{cuts:me,ms:P,still:ve,poses:Je,dark:Te,sound:Se,...Ne}={...We,id:ls(),as:"photo",...I?{story:I,name:f(`story_${I}`)}:{fresh:!0,diary:!0,
...E&&{first:E},...!N&&{waits:!0,taker:m}}};if(!await l.store({...Ne,ms:P,still:ve,poses:Je,dark:Te,sound:Se,cuts:me.map(D0=>D0.toDataURL())}))return null;j++,g={...g,moments:[...g.
moments,Ne]},h||v.set(Ne.id,Promise.resolve({cuts:me,ms:P,still:ve,poses:Je,dark:Te,sound:Se}));let c0=g.moments.filter(D0=>D0.waits&&!D0.first);return c0.length>Fh&&Rl(c0[0].id,!1),
p(),Ne},async card(m,w,O,$,E){let I=await $e(m.id),N=H||1,W=b(w,!0),z=E?f("shot_now",{name:W}):f(m.who.includes(w)?m.of==="selfie"?"shot_self":"shot_us":"shot_took",{name:W}),T=Or(
{laid:e0(m,"photo"),cut:I.cuts[be(m,I)],word:z,keys:E?[...n?[[f("shot_share"),"send",.4,!0]]:[],[f("copy"),"copy",n?.3:.5,!n],[f("shot_keep"),"yes",n?.3:.5]]:[[f("shot_share"),"sha\
re",.42,!0],[f("shot_keep"),"yes",.3],[f("shot_no"),"no",.28]]}),je=C.createElement("div"),We=wo(En(T,Math.max(1,Math.round(O*N))));return je.className="pxm-asked",je.setAttribute(
"role","dialog"),je.setAttribute("aria-label",z),Object.assign(je.style,{width:`${T.w*O}px`,height:`${T.h*O}px`}),Object.assign(We.style,{width:"100%",height:"100%"}),je.append(We,
...T.spots.map(me=>{let P=C.createElement("button");return P.type="button",P.setAttribute("aria-label",me.label),Object.assign(P.style,{left:`${me.x*O}px`,top:`${me.y*O}px`,width:`${me.
w*O}px`,height:`${me.h*O}px`}),P.style.setProperty("--lit",O2(me,O)?.["--lit"]||""),P.onclick=()=>$(me.does),P})),je},async out(m,w,O,$){let E=g.moments.find(T=>T.id===m),I=E&&await B(
m);if(!I)return!1;let N={...E,...I,still:be(E,I)},W=await To({rec:N,moving:!1},E.as),z=Wl({rec:N});return w==="copy"?l.copy(W,z):l.share(W,z,O,$)},answer(m,w){w==="share"?He({take:m,
as:"photo",moving:!1}):Rl(m,w==="yes")},async inFrame(m,w,O){let $=m&&await $e(m.id),E=$&&Mo.framed(m,$.cuts[be(m,$)],O);return E?(Object.assign(E.style,{width:`${E.width*w}px`,height:`${E.
height*w}px`}),E):null},thanked:()=>k?.tab==="thanks"&&He({...k}),show:(m,w)=>{x=w,He({tab:m||"cover"})},async put(m){let w={...m,id:ls(),fresh:!0,diary:!0};if(!await l.store({...w,
cuts:m.cuts.map(N=>N.toDataURL())}))return!1;let{ms:O,still:$,cuts:E,...I}=w;return j++,g={...g,moments:[...g.moments,I]},p(),!0},keep(m,w="card"){let O=[...o.list],$=Qa(O,m);return $?
(He({shots:O,only:m||$.on?.by,at:$.at,from:$.from,to:$.to,recs:{},now:new Date,as:w,moving:!1}),!0):!1}};return y1}var Jh=10*6e4,Xh=3,Zh={egg:.35,group:.3},Qh=.15,e3=6e4,o1=[2e3,3600],t3=6e4,l3=12e3,o3=6e4,n3=6e3,n1=["photo","selfie"],v2="tornmap",s3="party heroes race snow campfire fountain ba\
th tower band carol story lullaby ice ride hide goal standoff bathhouse pile tilt vee heist wall shimmer street tempest fountains taller".split(" "),r3=(e,t)=>e.pets.filter(l=>{let o=t.
run.pet,n=l.part?.open&&l.part,s=!n||n.crowd?.has(l);return l!==o&&l.key===o.key&&s&&!(l.scene?.open&&l.scene!==t.run)&&!(l.dead||l.gone||l.leaving||l.parting||l.held||l.air||l.roof||
l.side||l.sink||l.asleep||l.item)&&!["held","drop","thrown","secret","moment","danger","play","leave","sleep"].includes(l.busy)}),a3="race snow wake chase fish ice lullaby tower ca\
mpfire fountain bath ride hat tongue revenge hide goal copy band listen carol story photo yawn share sit huff block unplug soak shock behind shove peck bird spell setfree morning h\
atjet housecall squatter court dragon".split(" "),j2=e=>e?.kind==="group"&&a3.includes(e.id),Gn=e=>j2(e)&&!e.run.shown,Un=e=>e.kind==="egg"?`${e.by}:${e.id}`:`all:${e.id}`,I2=(e,t)=>e.
pets.filter(l=>l===t.run.pet||l.part===t.run),Kn=class{constructor({world:t,list:l,on:o,hush:n=()=>!1,known:s,pictured:r=()=>!0,part:a=()=>{},taken:i,asking:c=()=>!1,missed:q=()=>0,
dice:h=Math.random,clock:d=()=>performance.now(),top:f=()=>0}){Object.assign(this,{world:t,list:l,on:o,hush:n,known:s,pictured:r,part:a,taken:i,asking:c,missed:q,dice:h,clock:d,top:f}),
this.last=-1/0,this.runs=new Map,this.owed=[],this.had=new Map,this.news=new Set,this.shot=new Set,this.hits=[]}get rested(){return this.clock()-this.last>Jh*2**Math.min(Xh,this.missed())}start(){
this.timer||=V(()=>this.step(),250)}stop(){this.timer=J(this.timer),this.runs.clear(),this.owed=[],this.hits=[]}notice(t,l){for(let o of t.pets){let n=o.own?.secrets;if(!n)continue;
let s=this.had.get(o.id),r=s?n.filter(i=>!s.includes(i)):[];if((s?.length!==n.length||r.length)&&this.had.set(o.id,[...n]),r.length!==1)continue;let a={kind:"egg",id:r[0],by:o.id,run:{
pet:o,open:!1}};this.news.add(Un(a)),this.hits.push({on:a,t:l})}}plan(t,l,o){let n=Un(t),s=!this.shot.has(n)&&!this.pictured(t),r=t.kind==="egg"?!this.shot.has(n)&&(!this.known(t.by,
t.id)||this.news.has(n)):s&&s3.includes(t.id),a=s?1:Zh[t.kind],i=!n1.includes(t.id)&&t.id!==v2&&(r||!o&&this.rested&&this.dice()<a);return{...t,on:t,key:n,first:r&&!n1.includes(t.id),
at:i?l+o1[0]+this.dice()*(o1[1]-o1[0]):0}}step(){let t=this.world();if(!t||t.empty||t.still)return;let l=this.clock(),o=this.hush();if(this.notice(t,l),!this.on()){this.runs.clear(),
this.owed=[],this.hits=[];return}let n=Jt(t);for(let s of n)this.runs.has(s.run)||this.runs.set(s.run,this.plan(s,l,o));for(let[s,r]of this.runs){let a=r.who&&!r.pressed&&!(r.who.scene?.
open&&r.who.scene.unseen);if(n.some(i=>i.run===s)){if(a&&Object.assign(r,{who:null,taken:!1,at:l}),!r.at||l<=r.at||o||(r.at=0,this.send(t,r.on,r)))continue;this.out(t,s.pet)||this.
bird&&r.first?r.at=l+500:this.fly(t,r.on,r);continue}if(this.runs.delete(s),r.shots=on(this.list(),s),r.id===v2){s.told&&r.shots.length&&this.part(r.on,r.shots,s.part);continue}if((r.
first||a)&&!Gn(r.on)&&this.owed.push({...r,r,over:l,shots:r.shots}),!o)if(r.id==="photo"){let i=t.pets.find(c=>c.id===r.by);this.show(r.by,r.on),i?.go(()=>this.stay(i),"moment")}else
r.kind==="group"&&r.id!=="selfie"&&!r.taken&&this.rested&&this.dice()<Qh&&this.together(t)}this.hit(t,l),this.pay(t,l,o)}hit(t,l){this.hits=this.hits.filter(o=>{let{on:n}=o,s=Un(n),
r=n.run.pet;return this.shot.has(s)||[...this.runs.values(),...this.owed].some(a=>a.key===s)?!1:(!o.shots&&l-o.t>=1e3&&(o.shots=this.list().filter(a=>a.t>o.t-1500).map(a=>({...a,on:n}))),
l-o.t<n3||["held","drop","thrown"].includes(r.busy)?!0:(this.owed.push({on:n,key:s,r:{},over:l,shots:o.shots||[]}),!1))})}pay(t,l,o){this.owed=this.owed.filter(n=>{let{r:s}=n,r=n.on.
run.pet;return s.done||s.shows||this.shot.has(n.key)||!n.shots.length?!!s.shows&&!s.done:s.flies||s.who?.scene?.open&&s.who.scene.unseen?!0:o||t.gone||l-n.over>o3||!this.flown(t)?(this.
show(Eo,n.on,{shots:n.shots,r:s,quiet:!0}),!0):(!this.bird&&!this.waits&&!this.asking()&&!this.out(t,r)&&this.fly(t,n.on,s,n.shots),!0)})}flown(t){return!!t.packs?.some(l=>l.id==="\
bruno")}async show(t,l,{not:o,last:n,shots:s,who:r,r:a={},quiet:i}={}){let c=this.clock();for(i||(this.last=c),a.shows=this.waits=!0;!n&&!s&&l?.run.open&&this.clock()-c<e3;)await new Promise(
p=>L(p,200));this.waits=!1;let q=l?on(this.list(),l.run):this.list(),h=(s||(a.shots?.length>q.length?a.shots:q)).map(p=>p.on?.with?.includes(o)?{...p,on:{...p.on,with:p.on.with.filter(
y=>y!==o)}}:p),d=l&&!n1.includes(l.id)&&Un(l),f=!!d&&!this.shot.has(d)&&(a.first||this.news.has(d));d&&this.shot.add(d);let u=await this.taken({by:t,shots:h,on:l,last:n,who:r,first:f,
quiet:i});d&&u===null&&this.shot.delete(d),a.done=!0}async stay(t){for(t.loop(t.pack.states.idle[0]);this.waits||this.asking();)await t.wait(250)}ready(t){return t.run.open?t.kind===
"egg"?Va(this.list(),t):!j2(t)||!!t.run.shown:!0}send(t,l,o={}){if(!l)return!1;let n=r3(t,l).map(q=>({p:q,at:Os(q,l.run)})).filter(q=>q.at);if(!n.length)return!1;let s=l.run.pet.x,
r=n.filter(q=>q.p.x<s==q.at.x<s),a=r.length?r:n,{p:i,at:c}=a[Math.floor(this.dice()*a.length)];return Object.assign(o,{taken:!0,who:i}),i.go(async()=>{let q=i.scene=new ws(i);q.unseen=
!0;let h=()=>{o.pressed=!0,Gn(l)||this.show(i.id,l,{not:i.id,r:o})};await q._($s(q,c,h,{scene:l.run,ready:()=>this.ready(l)})),q.close(),await this.stay(i)},"play"),i}out(t,l){let{
x0:o,x1:n}=l.view||{x0:-1/0,x1:1/0};return!!l.gone||l.root?.style.visibility==="hidden"||l.x<o||l.x>n}async fly(t,l,o={},n){if(!l||this.bird)return;let s=l.run.pet;if(!this.flown(t))
return;o.flies=!0;let r=this.bird=new Fn(t,this.top),a=this.clock(),i=n||[],c=()=>{if(Gn(l))return!l.run.open;let q=on(this.list(),l.run);return q.length>=i.length&&(i=q),!l.run.open||
this.clock()-a>t3};try{let q=()=>{let h=(l.run.open?l.run.key?.who||I2(t,l):[s]).filter(d=>!this.out(t,d));return h.length?h.reduce((d,f)=>d+f.x,0)/h.length:null};if(await r.come(s,
I2(t,l),q),n?await r.click():l.run.open&&(await r.click(()=>this.ready(l),()=>!Gn(l)),await r.over(0,c)),i.length&&this.on()){t.pets.some(u=>!u.gone&&Math.abs(u.x-r.x)<u.half+16*t.
unit)||await r.land(s.gone||s.air||s.roof||s.side?s.ground.y:s.y);let d=this.clock(),f=d;await r.over(0,()=>{let u=this.clock();return s.bubble&&!s.bubble.cloud&&(f=u),u-f>600||u-d>
l3}),this.show(Eo,l,{shots:i,who:()=>r,r:o}),await r.over(0,()=>!this.waits&&!this.asking())}await r.leave()}catch{}finally{r.gone(),this.bird=null,o.flies=!1}}together(t){let l=t.
pets.find(o=>o.pack.anims.selfie&&!o.busy&&!o.asleep&&!o.air&&!o.roof&&!o.gone);return l?(l.go(async()=>{let o=l.scene=new ws(l),n=o.invite();n.length&&(o.name="selfie",await o._(Ss(
o,n,()=>this.show(l.id,La(t),{last:!0}))),o.close(),await this.stay(l))},"moment"),l):!1}};var T2={em:75,letters:{" ":[16.1,""],"!":[12.1,"m0-40l8 0l0 28l-8 0m0 4l8 0l0 8l-8 0"],'"':[24.1,"m0-40l8 0l0 12l-8 0m12-12l8 0l0 12l-8 0"],"#":[48.2,"m24-20l4 0l0-8l-8 0l0 8l-4 0l\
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
l0 4l-20 0l0-4l-4 0l0-8l-4 0"]}},N2={em:250,letters:{" ":[67.8,""],"!":[62,"m31-51q-5 0-2-3q-3-3 0-5l-8-96q-1-9 5-6q5-5 9 0q9 0 5 5q5 6-1 9l-8 96q0 5-3 3q-2 3-5 0m0 52q-8 0-5-5q-6-\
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
3 4q3 3 0 4q0 5-3 3q-3 3-4 0l-34 0l4-6q3 14 5 8q6 9 8 4q8 4 10 0q7 0 7-2q6-1 7-5q5-3 4 0q3 0 3 3q2 2 2 3q0 4 0 4q-1 4-4 3q-8 8-12 4q-12 3-12 0"]}};Object.assign(v1,{pixel:T2,small:N2});function i3({picture:e,fine:t},{x:l,y:o,w:n,h:s,step:r,size:a},i,c){let q=e.getContext("2d"),h=[];for(let d of(i||c).split(`
`)){let f="";for(let u of d.split(" ")){let p=f?`${f} ${u}`:u;f&&no(p,a)>n?(h.push(f),f=u):f=p}h.push(f)}q.font=`700 ${a*t}px 'Pixel Mascots Small'`,q.textAlign="left",q.fillStyle=
i?"#5a6fae":"#b9a583",h.slice(0,Math.floor(s/r)).forEach((d,f)=>q.fillText(d,l*t,(o+13+f*r)*t))}function _2({album:e,show:t,words:l}){let{flat:o}=e,n=null,s=[],r=0,a=0,i=({x:d,y:f,
w:u,h:p})=>({x:d*n.k,y:f*n.k,w:u*n.k,h:p*n.k}),c=d=>{n=d;let{v:f,p:u,k:p,picture:y,fine:b}=n;if(s=u.spots.map(g=>({...g,label:g.label==="close"?l("book_close"):g.label})),u.strip&&
f.to>f.from)for(let g=0;g<u.strip.many;g++)s.push({x:u.strip.x+g*u.strip.w/u.strip.many,y:u.strip.y,w:u.strip.w/u.strip.many,h:u.strip.h,label:`${l("dragIt")} ${g+1}`,does:{at:f.from+
g/(u.strip.many-1)*(f.to-f.from)}});u.note&&i3(n,u.note,f.note,l("book_note")),t({picture:y,fine:b,k:p,w:u.w*p,h:u.h*p,book:n.book,spots:s.map((g,k)=>({...i(g),n:k,label:g.label,..."\
on"in g&&{on:!!g.on}})),name:u.name&&{...i(u.name),text:f.rec?.name||""},note:u.note&&{...i(u.note),text:f.note||"",day:f.day,letters:u.note.size*p,line:u.note.step*p},says:o.says,
turns:[-1,1].map(g=>n.half&&n.side!==(g>0?1:0)||u.spots.some(k=>k.does.turn===g))}),n.both.news&&o.see(f,n.both.news,n.half?n.side:void 0)};async function q(){let d=++a,f=o.view;if(!f)
return n=null,t(null);try{let u=await o.draw(f,n,r);return d!==a?void 0:u?(u.half&&(r=0),c(u)):o.lost(f)}catch(u){return console.error(u),d===a&&e.close()}}o.hear(q);function h(d){
if(n){if(n.half&&n.side!==(d>0?1:0))return c(o.turned(n,d>0?1:0));if(n.both.spots.some(f=>f.does.turn===d))return r=d>0?0:1,o.does({turn:d})}}return{step:h,draw:q,press(d){let f=s[d];
if(f)return"at"in f.does?o.move(n.v,f.does.at):f.does.turn?h(f.does.turn):o.does(f.does)},rename(d){let f=String(d).trim().slice(0,40);return f&&f!==n?.v.rec?.name?o.does({name:f}):
void 0},write(d,f){o.writeDay(d,{note:String(f).slice(0,400)}),n?.v.day===d&&(n.v.note=String(f).slice(0,400))},close:()=>o.does({close:!0})}}var D2=e=>{let t=null,l=()=>{let o=e();return t||={width:o.width,height:o.height,dark:o.dark},o};return{get width(){return t?.width??l().width},get height(){return t?.height??l().height},
get dark(){return t?t.dark:l().dark},get px(){return l().px},toDataURL(){return this}}};function z2({store:e,t,keep:l,save:o,show:n,nobody:s,changed:r=()=>{}}){let a=!1,i={w:700,h:560},c={...l,book:()=>l.book().then(b=>(a=!0,r(),b),()=>null),async store({cuts:b,ms:g,still:k,
poses:M,dark:x,on:A,...v}){let j=()=>new Promise(D=>L(D));return a&&l.store({...v,film:await H1({cuts:b,ms:g,still:k,poses:M,dark:x,on:A},j)})},film:async b=>G1((await l.film(b)).film),
save(b,g){let k=b[0]===71?".gif":".png";return o(b,g.endsWith(k)?g:g+k)}},q=new ln(()=>e.world),h=E2({React:null,store:e,desktop:c,moments:q,shares:!1,stills:!0,copies:!1,later:D2,
cached:3,t,room:()=>({w:i.w,h:i.h}),changed:r}),d=_2({album:h,words:t,show:n}),f=new Kn({world:()=>a?e.world:null,list:()=>q.list,on:()=>e.settings.photos,hush:()=>h.open,known:(b,g)=>!!e.
save.pets?.[b]?.secrets?.includes(g),pictured:b=>h.pictured(b),taken:b=>h.shoot(b).catch(g=>(console.error(g),null)),asking:()=>!1,missed:()=>0});q.start(),f.start();let u=h2({store:e,
t,days:()=>h.days,write:h.writeDay}),p=()=>h.refresh().catch(()=>{}),y={open(b){Object.assign(i,b),p(),h.show()},room(b){Object.assign(i,b),h.fit()},close:()=>h.close(),press:b=>d.
press(b),step:b=>d.step(b),rename:b=>d.rename(b),write(b,g,k){d.write(b,g),k&&d.draw()},keep:()=>h.keep()||s()};return{room:i,get menu(){return a?{news:h.news}:void 0},ask:(b,...g)=>Object.
hasOwn(y,b)&&y[b](...g),refresh:p,stop(){q.stop(),f.stop?.(),u?.stop?.()},album:h,photographer:f,moments:q,diary:u}}function W2(e,t=""){let l=0,o=0,n=[];return{get length(){return n.length},send(s){let r=[];for(let a=0;a<s.length||!a;){let i=e;for(;i>1&&JSON.stringify(s.slice(a,a+i)).length>e;)i=
Math.floor(i*.8);r.push(s.slice(a,a+i)),a+=i}o++,n.push(...r.map((a,i)=>({piece:[++l,`${t}${o}`,i,r.length,a],at:-1/0})))},next(s,r=3){let a=n.slice(0,r).find(i=>s-i.at>2500);return a&&
(a.at=s),a?.piece},get first(){return n[0]?.piece},got(s){n=n.filter(r=>!s.includes(r.piece[0]))},clear(){n=[]}}}function R2(){let e=new Map,t=[];return{get seen(){return t},take([
l,o,n,s,r]){if(t.includes(l))return null;t=[...t,l].slice(-24);let a=e.get(o)||[];return a[n]=r,e.set(o,a),Object.keys(a).length<s?null:(e.delete(o),a.join(""))}}}var P2=(e,t="")=>`${JSON.
stringify(e)}
${t}`,L2=e=>{let t=e.indexOf(`
`);return[JSON.parse(e.slice(0,t)),e.slice(t+1)]};var c3=8e4;function a6({store:e,t,changed:l,wake:o}){let n=Math.random().toString(36).slice(2,8),s=W2(c3,`${n}-`),r=R2(),a=new Map,i=0,c=[],q=c,h=0,d=(k,M)=>{s.send(P2({run:n,...k},
M)),o()},f=(k,M)=>new Promise((x,A)=>{a.set(++i,[x,A]),d({re:i,...k},M)}),u=new Map,p={async get(k){let M=r1(k),[{none:x,version:A},v]=await f({do:"get",name:M});return s1.test(M)||
u.set(M,A),x?null:{json:async()=>JSON.parse(v)}},async put(k,M){let x=r1(k),[{stale:A,version:v}]=await f({do:"put",name:x,version:s1.test(x)?void 0:u.get(x)},M);if(A)throw Object.
assign(new Error("somebody else wrote it"),{stale:A});s1.test(x)||u.set(x,v)},del:k=>f({do:"del",name:r1(k)}),names:async()=>(await f({do:"names"}))[0].names},y=0,b="",g=z2({store:e,
t,changed:l,keep:la(p,{film:U1,locks:null}),async save(k,M){let[{called:x}]=await f({do:"save",name:M},ys(k));return`Downloads/${x}`},nobody:()=>d({page:null,nobody:!0}),async show(k){
let M=++y;if(!k)return b="",d({page:null});let{picture:x,w:A,h:v,spots:j,name:D,note:R,says:B,turns:Ie}=k,{cw:$e,ch:Ce}=g.room,_e=Math.max(1,Math.min(255,Math.ceil(A/$e))),be=Math.
max(1,Math.min(255,Math.ceil(v/Ce))),Ke=Cl(Ze=>L(Ze)),Be=x.width/A,A0=Math.max(x.width,Math.round(_e*$e*Be)),s0=Math.max(x.height,Math.round(be*Ce*Be)),d0=new Uint32Array(A0*s0);for(let Ze=0;Ze<
x.height;Ze++)d0.set(x.px.subarray(Ze*x.width,(Ze+1)*x.width),Ze*A0);await Ke();let Qe=ys(await na({width:A0,height:s0,px:d0},Ke));if(M!==y)return;let w0=Qe===b;b=Qe;let g0=({x:Ze,
y:e0,w:nt,h:Bt,...pt})=>({...pt,x:Math.round(Ze),y:Math.round(e0),w:Math.round(nt),h:Math.round(Bt)});return d({page:{columns:_e,rows:be,w:A,h:v,spots:j.map(g0),name:D?.text,note:R&&
[R.day,R.text],says:B,turns:Ie},same:w0},w0?"":Qe)}});return g.room.cw=8,g.room.ch=20,{stand:g,ask(k,...M){k==="open"&&(b=""),g.ask(k,...M)},hear({got:k,down:M},x){if(k&&s.got(k),!M)
return;if(c.includes(M[0])){x-h>1e3&&(q=null);return}c=[...c,M[0]].slice(-8),o();let A=r.take(M);if(A===null)return;let[v,j]=L2(A);if(v.run!==n)return;let[D,R]=a.get(v.re)||[];a.delete(
v.re),v.error?R?.(new Error(v.error)):D?.([v,j])},next(k){let M=s.next(k);return!M&&!(q!==c)?null:(q=c,h=k,{piece:M,got:c})}}}var s1=/^[0-9a-f]{12}$/,r1=e=>e.replace(/^book\/|\.json$/g,
"");export{a6 as createBook};
