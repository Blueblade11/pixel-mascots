/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
import{$ as ye,A as T,B as C,Da as He,E as K,G as Y,H as X,I as V,Ia as Xt,J as Q,K as pe,Ka as k,L as ue,La as _e,M as de,Ma as Te,N as me,Na as ze,Pa as Be,Qa as Ce,Ra as _t,Sa as Vt,
Ua as Re,V as Ht,W as Ft,Wa as Ue,X as we,Xa as Ie,Z as Gt,_ as ge,aa as Lt,ab as Pe,ba as be,c as ce,ca as ke,d as Nt,da as Wt,e as he,ea as Kt,fa as Yt,ga as Me,h as J,ha as xe,i as I,
ia as Oe,ja as $e,k as P,ka as ve,ma as Se,na as Ae,oa as Ee,q as F,qa as je,r as G,ra as Ne,u as L,y as W,z}from"./shared.js";var xo=["race","goal","hide","snow","ice","chase","tower","heroes","copy","fountain","ride"],Oo=["party","campfire","carol","band","listen","bath","story","photo","sit","lullaby","\
share","yawn","setfree","court","dragon"],$o=Object.fromEntries([...["who","where","does","sound","progress","app"].map(t=>`group_${t}`),...["size","wander","side","surprises","ear\
s","quiet"].flatMap(t=>Lt[t].map(e=>`${t}_${e}`)),"on","onHelp","sWho","whoHelp","size","places","place_chat","wander","side","sideHelp","forget","forgetHelp","forgetDo","surprises\
Often","things","thingsHelp","tidy","sleep","never","bubbles","eyes","company","helpers","sound","ears","earsHelp","quiet","season","earn","hunger","wishes","snail","unlocked","unl\
ockedHelp","backs","backHelp","backLook","backStop","sealed","sealedTip","sealedGo","whatsNew","update","dismiss","updates","reset","resetHelp","resetDo","sAgain","againHelp","agai\
nAll","againYes","againNo","photos","photosHelp","keepNow","keepNobody","book","book_open","book_close","book_note","book_name_edit","book_back","book_on","sTips","tipAsk","tipped",
"tipThanks","sCredits","letterTo","letter"].map(t=>[t,k(t)])),Qt=(t,e,n,o,s)=>Me(e[o].filter(i=>Oe(o,i,n)||$e(o,i,n))).map(i=>{let l=xe(o,i,n,t.settings);return{id:i.id,name:i.name,
rare:Wt[Kt(i)].colour,...l?{}:i.reward?{sealed:!0,about:k("sealed")}:{price:Yt(i,!0),about:[k(`rarity_${Kt(i)}`),i.season&&k(`free_${i.season}`)].filter(Boolean).join(". ")},...s(i)}}),
vo=t=>{let e=Object.values(t.slots||{}).flat();return n=>["head","neck","hand","full"].find(o=>t.slots?.[o]?.includes(n.id))||(t.slots&&!e.includes(n.id)?"full":"head")};function De(t,e){
let{settings:n}=t;return{coins:t.coins,snail:_e(t.snail,we),roomPrice:t.roomPrice,ball:!!t.world?.toy,version:t.version&&k("version",{v:t.version}),newer:t.newer&&{hid:t.newer.hid,
name:k("newer",{v:t.newer.version}),notes:t.newer.notes},audio:!!globalThis.AudioContext,settings:Object.fromEntries(["on","size","wander","side","surprises","quiet","bubbles","eye\
s","company","snail","snacks","hunger","wishes","season","unlocked","sound","volume","ears","pets","things","helpers","tidy","sleep","places","updates","photos"].map(o=>[o,n[o]])),
choices:{...Lt,things:Array.from({length:ge+1},(o,s)=>s),helpers:Array.from({length:ye+1},(o,s)=>s)},words:{...$o,updatesHelp:k("updatesHelp",{who:"GitHub"})},again:[...t.packs.filter(
o=>t.met.includes(o.id)).map(o=>[o.id,t.nameOf(o.id),k("againSure",{name:t.nameOf(o.id)})]),["all",k("againAll"),k("againSureAll")]],seal:{on:_t("seal"),heart:Vt("heart",2)},tips:Te.
map(o=>({...o,stamp:Vt(o.id,3)})),links:ze.map(([o,s])=>({href:s,label:k(o)})),crew:Be(t.packs,t.tipped),tipped:t.tipped,credits:[...t.packs.filter(o=>o.basedOn||o.inspiredBy).map(
o=>[o.basedOn&&k("basedOn",{name:o.name,...o.basedOn}),o.inspiredBy&&k("inspiredBy",{name:o.name,what:o.inspiredBy})].filter(Boolean).join(" ")),k("credits")].join(" "),others:t.met.
length<99?t.packs.filter(o=>!n.pets.includes(o.id)).map(o=>({id:o.id,name:o.name,about:o.about,met:t.met.includes(o.id),looks:[o.wear[0].id,o.colours[0]?.id||""]})):[],scenes:n.pets.
length>1&&t.world?t.world.together.scenes(n.pets).map(o=>[o,t.world.together.nameOf(o)||k(`all_${o}`),t.world.together.nameOf(o)?"yours":xo.includes(o)?"games":Oo.includes(o)?"cosy":
"pranks"]):[],pets:n.pets.map(o=>{let s=t.pack(o),i=t.save.pets[o],l=Se(s,i,n),h=vo(s),a=t.scene(o),c={id:o,name:t.nameOf(o),looks:[t.wears(s),l||""],scene:a.scene};return o!==(n.pets.
includes(e)?e:n.pets[0])?c:{...c,plain:s.wear[0].id,level:be(i.xp),part:Math.round(ke(i.xp)*100)/100,mood:`${n.hunger?`${k(Ae(i,n)?"peckish":"content")} `:""}${k("stats",{fed:i.n.feed||
0,played:i.n.play||0,days:i.days||1})}`,racks:Object.fromEntries(["head","neck","hand","full"].map(r=>[r,s.slotNames?.[r]||k(`wear_${r}`)])),foods:Qt(t,s,i,"foods",r=>({left:i.snacks[r.
id]||0,play:[r.after||r.eat,{item:r.id,...r.skip?{skip:!0}:{}}]})),wear:Qt(t,s,i,"wear",r=>({rack:h(r),alone:Gt(s,s.wear[0].id,r.id),worn:Gt(s,t.wears(s),r.id),...t.isOn(o,r.id)?{on:!0}:
{}})),colours:Qt(t,s,i,"colours",r=>({swatch:r.swatch,...r.id===l?{on:!0}:{}})),backs:t.backs(o).map(r=>({id:r.id,name:Ee(r.scene),scene:r.scene,...r.rarity?{rare:Wt[r.rarity].colour}:
{},...r.open?{}:r.reward?{sealed:!0,about:k("sealed")}:{price:Yt(r,!0),about:`${k(`rarity_${r.rarity}`)}. ${k("backTrip")}`},...r.id===a.id?{on:!0}:{}})),acts:(s.acts||[]).map(r=>[
r.id,r.name,typeof r.play=="string"?r.play:s.anims[r.id]?r.id:"moment"]),secrets:ue(s,i).map(r=>({id:r.id,hint:r.hint,...r.found?{found:!0,name:r.name,wear:r.wear?.[0]||s.wear[0].id,
drawn:!!s.anims[r.id],off:n.muted.includes(`${o}:${r.id}`),always:!!r.on}:{level:r.locked?r.level:0}})),badges:de(s,i).map(r=>({id:r.id,name:r.name,how:r.how,n:r.n,of:r.of,...r.got?
{got:!0,metal:r.metal}:{},...r.done?{done:me(r.at)||"Reached"}:{}}))}})}}var Tt=t=>t.toString(16).padStart(2,"0"),St=(t,e=1)=>{let n=Math.round((t>>>24)*e);return"#"+Tt(t&255)+Tt(t>>>8&255)+Tt(t>>>16&255)+(n<255?Tt(n):"")};function xt(t,e,n){let o=new Map;
for(let f of t)f>>>24&&o.set(f,(o.get(f)||0)+1);let s=f=>f>>>24===255,i=[...o].sort((f,p)=>s(p[0])-s(f[0])||p[1]-f[1]).map(f=>f[0]),l=new Map(i.map((f,p)=>[f,p])),h=new Int32Array(
e*n);for(let f=0;f<h.length;f++)h[f]=t[f]>>>24?l.get(t[f]):-1;let a=i.map(()=>[]);for(let f=0;f<h.length;f++)h[f]>=0&&a[h[f]].push(f);let c=new Uint8Array(e*n),r=[];return i.forEach(
(f,p)=>{let u=s(f),m=w=>h[w]===p||u&&h[w]>p&&s(t[w]);for(let w of a[p]){if(c[w])continue;let M=w%e,x=w/e|0,g=M+1,y=x+1,N=(b,j,U)=>{for(let _=j;_<U;_++)if(!m(_*e+b)||!u&&c[_*e+b])return!1;
return!0},H=(b,j,U)=>{for(let _=j;_<U;_++)if(!m(b*e+_)||!u&&c[b*e+_])return!1;return!0};for(let b=!0;b;)b=!1,g<e&&N(g,x,y)&&(g++,b=!0),y<n&&H(y,M,g)&&(y++,b=!0),M>0&&N(M-1,x,y)&&(M--,
b=!0),x>0&&H(x-1,M,g)&&(x--,b=!0);for(let b=x;b<y;b++)for(let j=M;j<g;j++)h[b*e+j]===p&&(c[b*e+j]=1);r.push([M,x,g,y,f])}}),r}var So=(t,e)=>{let n=2166136261^e;for(let o=0;o<t.length;o++)
t[o]&&(n=Math.imul(n^t[o]^Math.imul(o,2654435761),16777619));return n>>>0},Ao=500,Mt=new Map;function Eo(t){if(t.meshed===t.turn)return t.mesh;let e=`${t.width}x${t.height}:${So(t.
px,t.width)}`,n=Mt.get(e);return n?Mt.delete(e):n=xt(t.px,t.width,t.height),Mt.set(e,n),Mt.size>Ao&&Mt.delete(Mt.keys().next().value),t.meshed=t.turn,t.mesh=n}var Je=t=>{let e=/#[0-9a-f]{3,8}\b/i.
exec(t||"");return e?e[0].length<6?"#"+[...e[0].slice(1)].map(o=>o+o).join(""):e[0]:null};function jo(t,e,n){let o=/inset\(([^)]*)\)/.exec(t||"");if(!o)return null;let s=o[1].trim().
split(/\s+/).map(parseFloat),[i,l=i,h=i,a=l]=s;return[a,i,e-l,n-h]}function Ge(t){let e=[],n=(s,i,l,h)=>{let a=s.style;if(a.visibility==="hidden"||a.display==="none")return;let c=l*
s.opacity(t)*(s.names.has("pxm-art")&&s.parentElement.names.has("pxm-yield")?.3:1),r=I(i,s.matrix());if(c<.02)return;if(s.names.has("pxm-more")){s.parentElement.names.has("pxm-near")&&
e.push({kind:"dots",x:r[4]+4,y:r[5]+4,size:V(s),z:h});return}if(s.names.has("pxm-hit"))return;let f=s.offsetWidth,p=s.offsetHeight;if(s.names.has("pxm-say"))e.push({kind:"say",x:r[4],
y:r[5],w:f,h:p,lines:s.said,tail:s.names.has("pxm-tail")&&parseFloat(a["--at"])||0,o:c,press:s.tagName==="BUTTON",tag:s.names.has("pxm-tag"),z:h});else if(s.px)f&&s.width&&e.push({
kind:"picture",e:s,m:I(r,[f/s.width,0,0,p/s.height,0,0]),cut:jo(a.clipPath,f,p),w:f,h:p,o:c,z:h});else if(s._text)e.push({kind:"word",x:r[4],y:r[5],text:s._text,color:Je(a.color)||
"#ffffff",o:c,z:h});else if(s.names.has("pxm-shade"))e.push({kind:"shade",o:c,z:h});else{let u=Je(a.background);u&&f&&p&&!/gradient/.test(a.background)&&e.push({kind:"box",m:r,w:f,
h:p,color:u,o:c,z:h})}for(let u of s.kids)n(u,r,c,h)},o=z.motion?.now?.m||J;return z.kids.map((s,i)=>({e:s,i,z:s.level})).sort((s,i)=>s.z-i.z||s.i-i.i).forEach(({e:s,z:i})=>n(s,o,1,
i)),e}var Zt=t=>Math.abs(t[1])<.001&&Math.abs(t[2])<.001;function No(t,e){let n=Math.max(.5,Math.hypot(e[0],e[1])),{width:o,height:s,px:i}=t,l=[0,o*e[0],s*e[2],o*e[0]+s*e[2]],h=[0,
o*e[1],s*e[3],o*e[1]+s*e[3]],a=Math.floor(Math.min(...l)/n),c=Math.floor(Math.min(...h)/n),r=Math.ceil(Math.max(...l)/n)-a,f=Math.ceil(Math.max(...h)/n)-c,p=e[0]*e[3]-e[1]*e[2];if(!p||
r*f>6e4)return null;let u=new Uint32Array(r*f);for(let m=0;m<f;m++)for(let w=0;w<r;w++){let M=(w+a+.5)*n,x=(m+c+.5)*n,g=Math.floor((e[3]*M-e[2]*x)/p),y=Math.floor((e[0]*x-e[1]*M)/p);
g>=0&&y>=0&&g<o&&y<s&&(u[m*r+w]=i[y*o+g])}return{px:u,w:r,h:f,cell:n,x:e[4]+a*n,y:e[5]+c*n}}var Z=t=>Math.round(t*1e3)/1e3,Le=(t,e=8)=>{let n="";for(let o of t)n+=o.kind[0]+o.z+(o.
o<1?~~(o.o*50):""),o.m?o.m.forEach((s,i)=>n+=","+~~(s*(i<4?8:e))):n+=","+~~(o.x*e)+","+~~(o.y*e),o.e?n+="#"+o.e.n+"."+o.e.turn+(o.cut||""):n+=o.text||o.lines||o.w||"";return n},Ho=150,
zt="#fffaf0",Fe="#2a2145",_o="#645b80";function We(t,e,n){let{Box:o,Text:s}=t,i=[],l=(a,c,r,f,p,u)=>{let m={position:"absolute",left:Z(a/e.w),top:Z(c/e.h),width:Z(r/e.w),height:Z(f/
e.h)};return p&&(m.backgroundColor=p),u&&(m.children=u),o(m)},h=(a,c=1)=>i.push({what:a,size:c*Ho});for(let a of n)if(a.kind==="picture"){let{m:c}=a,r,f=c[4],p=c[5],u=c[0],m=c[3];if(Zt(
c))r=Eo(a.e);else{let g=No(a.e,c);if(!g)continue;r=xt(g.px,g.w,g.h),{x:f,y:p}=g,u=m=g.cell}let w=a.cut&&Zt(c)?a.cut.map((g,y)=>g/(y%2?a.h/a.e.height:a.w/a.e.width)):null,M=`${u} ${m}\
 ${a.o} ${w} ${e.w} ${e.h}`,x=r.key===M?r.kids:null;if(!x){x=[];let g=Math.min(Math.abs(u),Math.abs(m))*.06;for(let[y,N,H,b,j]of r){if(w&&(y=Math.max(y,w[0]),N=Math.max(N,w[1]),H=Math.
min(H,w[2]),b=Math.min(b,w[3]),y>=H||N>=b))continue;let U=j>>>24===255&&a.o===1?g:0;x.push(l(u<0?H*u:y*u,m<0?b*m:N*m,(H-y)*Math.abs(u)+U,(b-N)*Math.abs(m)+U,St(j,a.o)))}r.key=M,r.kids=
x}x.length&&h(l(f,p,.001,.001,null,x),x.length+1)}else if(a.kind==="box"){let{m:c,w:r,h:f}=a;if(Zt(c))h(l(c[4]+Math.min(0,c[0]*r),c[5]+Math.min(0,c[3]*f),Math.abs(c[0]*r),Math.abs(
c[3]*f),a.color));else{let p=Math.max(1,f*Math.hypot(c[2],c[3])),u=Math.min(160,Math.ceil(r*Math.hypot(c[0],c[1])/p));for(let m=0;m<u;m++){let w=(m+.5)/u*r;h(l(c[4]+c[0]*w+c[2]*f/2-
p/2,c[5]+c[1]*w+c[3]*f/2-p/2,p,p,a.color))}}}else if(a.kind==="say"){let c=[o({position:"absolute",left:0,top:0,width:Z(a.w/e.w),height:Z((a.h+8)/e.h),padding:0,borderStyle:"round",
borderColor:zt,backgroundColor:zt}),...a.lines.map((r,f)=>o({position:"absolute",left:1,top:Z(f+4/e.h),width:r.length+1,height:1,children:[s({color:a.tag&&f?_o:Fe,bold:!!a.press||a.
tag&&!f,wrap:"clip",children:[r]})]}))];if(a.tail)for(let r=0;r<3;r++)c.push(l(a.tail-5+r*2,a.h+8+r*2,10-r*4,2.2,zt));h(l(a.x,a.y-8,a.w,a.h+8,null,c),6+2*a.lines.length)}else if(a.
kind==="word")h(l(a.x,a.y,(a.text.length+1)*e.w,e.h,null,[s({color:a.color,bold:!0,children:[a.text]})]),2);else if(a.kind==="dots"){let c=m=>Math.floor(m/2)*2+1,r=c(a.size),f=c(r/
7),p=(r-f)/2,u=[o({width:Z(r/e.w),height:Z(r/e.h),padding:0,borderStyle:"round",borderColor:"#b9b2a6",backgroundColor:zt}),...[-1,0,1].map(m=>l(p+m*f*2,p,f,f,Fe))];h(l(Math.round(a.
x),Math.round(a.y),r,r,null,u),5)}return i}function Ke(t,e,n=92e3){let o=Array.from({length:e},()=>[]),s=0,i=0;for(let{what:l,size:h}of t){if(i+h>n){if(s===e-1)continue;s++,i=0}h>n||
(o[s].push(l),i+=h)}return o}var yt=2,O={n:null,id:"",f:0,opts:{},pet:"",last:0},Ye=C.createElement("canvas"),R=null,Xe=null,Bt=[],qt="",To=0,Ve=t=>{let e=t.states.idle;Object.assign(O,{id:Math.random()<.7?e[0]:
e[Math.floor(Math.random()*e.length)],f:0,opts:{},asked:!1})};function Qe(t,e,n){R=t;let{Box:o}=e.elements;return Xe!==e&&(Xe=e,qt="",e.every(33,()=>zo(e,n)),e.onPointer(s=>{let i=n.
find(l=>l.id===R.pet);s.type==="down"&&i&&Math.abs(s.x-e.columns/2)<i.body.w*yt/R.cell.w&&Ze(i,"tap",{})})),o({width:e.columns||"100%",height:e.rows||"100%",children:Bt})}function Ze(t,e,n){
t.anims[e]||(e=t.states[e]?.[0]),e&&Object.assign(O,{id:e,opts:n,f:n.skip?t.intro(e):0,asked:!0})}function zo(t,e){let n=e.find(y=>y.id===R.pet),{columns:o,rows:s}=t,i=performance.
now();if(!n||!o||!s)return;let l=t.isMotionReduced,[h=0,a,c]=R.cue||[];if(O.pet!==n.id&&(O.pet=n.id,O.n??=h,Ve(n)),h!==O.n&&(O.n=h,Ze(n,a,c||{}),O.last=0),i-O.last<1e3/n.fps(O.id)-
8)return;O.last=i,l?O.f=O.asked?Math.floor(n.total(O.id)*.55):0:++O.f>=n.total(O.id)&&Ve(n);let r=n.dress(O.opts.wear||R.wear,R.colour),{skip:f,...p}=O.opts,u=`${n.id} ${O.id} ${O.
f} ${R.wear} ${R.colour} ${o} ${s}`;if(u===qt)return;qt=u,Ht(Ye,n.W,n.H,n.draw(O.id,Math.min(O.f,n.total(O.id)-1),{...r,...p,lying:f,cycles:1}));let{w:m,h:w}=R.cell,M=o*m/2-n.feet.
x*yt,x=R.height-R.ground+4-n.feet.y*yt,g=y=>Math.round(y*1e3)/1e3;Bt=xt(Ye.px,n.W,n.H).map(([y,N,H,b,j])=>Bo(t,{position:"absolute",left:g((M+y*yt)/m),top:g((x+N*yt)/w),width:g(((H-
y)*yt+.1)/m),height:g(((b-N)*yt+.1)/w),backgroundColor:St(j)})),Bt.length>620&&(Bt.length=620),t.setState(++To)}var Bo=(t,e)=>t.elements.Box(e);async function qe({w:t,h:e,data:n},o){let s=1+t*o*3,i=new Uint8Array(s*e*o),l=new DataView(new ArrayBuffer(13));for(let a=0;a<e;a++){let c=a*o*s;for(let r=0;r<t*o;r++){let f=(a*t+(r/
o|0))*4;i.set(n.subarray(f,f+3),c+1+r*3)}for(let r=1;r<o;r++)i[c+r*s]=2}l.setUint32(0,t*o),l.setUint32(4,e*o),l.setUint8(8,8),l.setUint8(9,2);let h=[new Uint8Array([137,80,78,71,13,
10,26,10]),Nt("IHDR",new Uint8Array(l.buffer)),Nt("IDAT",await ce(i)),Nt("IEND",new Uint8Array)];return Ie(he(h))}function to(t,e,n,o){let s=Math.min(t.W,t.body.w+n),i=Math.min(t.H,t.body.h+n),l=Math.max(0,Math.min(t.W-s,Math.round(t.feet.x-s/2))),h=Math.max(0,t.feet.y+2-i);if(o){let[c,r]=[l+s,
h+i];e.forEach((f,p)=>{if(!f)return;let u=p%t.W,m=Math.floor(p/t.W);[l,c,h,r]=[Math.min(l,u),Math.max(c,u+1),Math.min(h,m),Math.max(r,m+1)]}),[s,i]=[c-l,r-h]}let a=[];for(let c=0;c<
i;c++)for(let r=0;r<s;r++)a.push(e[(c+h)*t.W+r+l]);return{w:s,h:i,px:a}}var Co=({w:t,h:e,px:n})=>{let o=C.createElement("canvas");return Ht(o,t,e,n),{w:t,h:e,px:o.px}};function Ro({
w:t,h:e,px:n}){let o=t,s=0,i=e,l=0;if(n.forEach((a,c)=>{if(!(a>>>24))return;let r=c%t,f=c/t|0;[o,s,i,l]=[Math.min(o,r),Math.max(s,r+1),Math.min(i,f),Math.max(l,f+1)]}),s<=o)return{
w:t,h:e,px:n};let h=new Uint32Array((s-o)*(l-i));for(let a=i;a<l;a++)for(let c=o;c<s;c++)h[(a-i)*(s-o)+c-o]=n[a*t+c];return{w:s-o,h:l-i,px:h}}function Ct(t){let{w:e,h:n,px:o}=Ro(Co(
t)),s=[];for(let[i,l,h,a,c]of xt(o,e,n)){let r=St(c);s[s.length-1]?.colour!==r&&s.push({colour:r,box:"",line:"",at:null,on:null});let f=s[s.length-1],p=(u,m,w)=>u?`m${m-u[0]}${w<u[1]?
"":" "}${w-u[1]}`:null;a-l===1?(f.line+=`${p(f.on,i,l)||`M${i} ${l}.5`}h${h-i}`,f.on=[h,l]):(f.box+=`${p(f.at,i,l)||`M${i} ${l}`}h${h-i}v${a-l}h${i-h}z`,f.at=[i,l])}return[e,n,s.map(
({colour:i,box:l,line:h})=>(l?`<path fill='${i}' d='${l}'/>`:"")+(h?`<path stroke='${i}' d='${h}'/>`:"")).join("")]}var Uo={wear:(t,e,n)=>Ct(to(t,Ue(t,e,n),20,!0)),thing:(t,e)=>Ct(
t.thing(e,0)),play:(t,e,n)=>Ct(to(t,t.draw(e,Math.floor(t.total(e)*.55),{...t.dress(n,t.colours[0]?.id),solo:1}),14)),badge:(t,e,n)=>Ct(t.badge(e,n!=="none"&&n))};async function eo(t){
let[,e,n,o,s]=t.split(" "),i=new Date,l=Re(e,+n,+o,{season:ve(i),dark:i.getHours()<7||i.getHours()>=18});if(s){let h=(l.w>>1)-Ce("seal")[0],a=l.h-34;for(let[c,r,f,p]of _t("seal")){
let u=[1,3,5].map(m=>parseInt(p.slice(m,m+2),16));for(let m=0;m<4*f;m++)l.data.set(u,((a+2*r+(m&1))*l.w+h+2*c+(m>>1))*4)}}return[+n,+o,await qe(l,2)]}function oo(t,e){let[n,o,...s]=e.
split(" "),i=t.find(l=>l.id===o);try{return Uo[n](i,...s)}catch{return[1,1,""]}}import{createBook as Qo}from"./album.js";import Io,{clock as Po}from"./pack-cobble.js";import Do,{clock as Jo}from"./pack-rollo.js";import Fo from"./pack-bruno.js";import Go from"./pack-gus.js";import Lo from"./pack-moby.js";
import Wo from"./pack-brick.js";import Ko from"./pack-nimbo.js";import Yo from"./pack-nook.js";Po(P);Jo(P);var At=[Io,Do,Fo,Go,Lo,Wo,Ko,Yo];for(let t of At)t.colours||=[],t.achievements=
pe(t),t.badge=(e,n)=>Ne(t.id,e,n),Pe(t);var Xo=(t,e)=>{if(typeof e=="function")throw new TypeError("no name");return e};var Ot=new Map,Vo={cobble:["marshmallow"],moby:["shower","ponder","rush","proud","sulk","shaken"]},S={every:1,together:1,owed:!1};function no(t){let e=null,n=0,o=f=>"cycles"in f&&!f.
steady,s=new Map([[t.moves?.fly?.id,12],[t.moves?.walk?.id,24],[t.states?.idle?.[0],24],[t.hang?.states?.idle?.[0],24]]),i=(f,p)=>o(p)&&e?.id===f&&performance.now()<n&&(S.owed=!0),
l=(f,p,u)=>{let m=performance.now(),w=a(f,p,u),M=performance.now();return o(u)&&(n=M+(M-m)*(2*S.together-1)),w},h=(f,p,u)=>(o(p)&&(e={id:f,px:u}),u),{draw:a}=t,c=new Map,r=f=>{let p=c.
get(f);return p||c.set(f,p={into:t.intro(f),out:t.outro(f),loop:Vo[t.id]?.includes(f)?0:t.total(f,2)-t.total(f,1)}),p};return{...t,draw(f,p,u={}){if(u.from||!t.anims[f])return i(f,
u)?e.px:h(f,u,l(f,p,u));let{into:m,out:w,loop:M}=r(f),{cycles:x,...g}=u,y=t.total(f,x||1)-w,N=M>0&&p>=m+M&&p<y-M,H=N?m+M+(p-m)%M:p,b=o(u)?S.every:!u.steady&&s.get(f)||1,j=H-H%b,U;try{
U=`${t.id} ${f} ${j} ${N?"":x} ${JSON.stringify(g,Xo)}`}catch{return h(f,u,l(f,p,u))}let _=Ot.get(U);if(_)Ot.delete(U);else{if(i(f,u))return e.px;_=l(f,p-(H-j),u)}return Ot.set(U,_),
Ot.size>700&&Ot.delete(Ot.keys().next().value),h(f,u,_)}}}var te="claude-pixel-mascots",d=null,Zo=null,v={},A={w:7.15,h:16},tt=!0,ee=0,oe="",D=null,so=0,$t=null,et=t=>{vt=0,D={...D,...t,kept:t.kept||D?.kept?{...D?.kept,...t.kept}:void 0}},
qo="https://github.com/DumiFlex/pixel-mascots/releases",ro="",E={moment:0,ask:0,state:""},bt=[],ko=(t,e)=>Math.abs(t.left-e.left)<12&&Math.abs(t.right-e.right)<24;function tn(t){let e=new Map;
for(let n of bt)if(n.kind==="chat"){for(let o of t)if(ko(n,o)){let s=Math.round((o.top-n.top)/4)*4;e.set(s,(e.get(s)||0)+1)}}return[...e].sort((n,o)=>o[1]-n[1]||Math.abs(n[0])-Math.
abs(o[0]))[0]?.[0]||0}var io=(t,e,n=0)=>{let o=i=>Math.abs(i.top+n-e.top),s=bt.filter(i=>!i.used&&i.kind===t&&(t==="box"||ko(i,e)&&o(i)<24)).sort((i,l)=>o(i)-o(l))[0];return s||(s=
{kind:t,get isConnected(){return this.used},contains:i=>i===s,checkVisibility:()=>!0,getBoundingClientRect:()=>s,getClientRects:()=>s.used?[s]:[],matches:()=>!1,closest:()=>null},bt.
push(s)),Object.assign(s,e,{kind:t,used:!0,width:e.right-e.left,height:e.bottom-e.top})},It=[],ao="";function en(t,e,n){let o=l=>Math.round(l*10)/10,s=[e,n,...t.slice(0,10).map(l=>[
l.kind[0],l.x,l.y,l.columns,l.rows].map(h=>h.toFixed?o(h):h).join(" "))],i=JSON.stringify(s);i!==ao&&(ao=i,It.push([Math.round(performance.now()),...s]),It.length>24&&It.shift())}var lo=110,
Pt=null,fo="",ne=0,on=350;function nn(t,e,n,o){let s=t.filter(c=>c.kind==="interface"&&c.y<.5&&c.rows>n-1&&c.columns<e*.6),i=s.find(c=>c.x<.5),l=s.find(c=>c.x+c.columns>e-.5),h=((i?
i.x+i.columns:0)-(l?e-l.x:0))/(i&&l?2:1),a=Math.abs(h)<.6?"":`${e} ${h.toFixed(1)}`;a!==fo&&(fo=a,ne=o),!(!a||o-ne<on)&&(ne=o,et({shift:h,at:e}))}function sn(t,e,n){for(let a of bt)
a.used=!1;let o=t.map(a=>({kind:a.kind,left:a.x*A.w,top:a.y*A.h,right:(a.x+a.columns)*A.w,bottom:(a.y+a.rows)*A.h}));T.length=0;let s=o.filter(a=>a.kind==="interface"),i=a=>!s.some(
c=>c.bottom>a.top-lo&&c.top<a.top&&c.left<a.right&&c.right>a.left),l=o.filter(a=>a.kind==="conversation"),h=tn(l);for(let a of l)a.right-a.left<60||a.top<lo||a.top>n-36||!i(a)||l.some(
c=>c!==a&&c.bottom<=a.top+2&&c.bottom>a.top-A.h*1.2&&c.left<a.right&&c.right>a.left)||T.push(io("chat",a,h));Pt&&T.push(io("box",{left:Math.max(0,e/2+Pt[0]*A.w),right:Math.min(e,e/
2+Pt[1]*A.w),top:n,bottom:n+40}));for(let a=bt.length-1;a>=0;a--)bt[a].used||bt.splice(a,1)}function fe(t){return q=t.slice(1),t.slice(0,1)}var rn=()=>!!d&&!d.settings.on&&!d.world?.
raf&&!q.length;function an(t){let e={...v.kept},n=e.settings?.pets||[];n.length>1&&(e.settings={...e.settings,pets:fe(n)}),e.settings?.places?.includes("floor")&&(e.settings={...e.
settings,places:["box",...e.settings.places.filter(o=>o!=="floor")]});for(let o of["save","settings"])e?.[o]&&X.setItem(`${te}.${o}`,JSON.stringify(e[o]));K(2),d=Xt({packs:At.map(no),
key:te,t:k,starter:!v.all,snail:{runsOn:120},still:()=>t.isMotionReduced,onOpen:()=>{},onPanel:(o,s)=>(et({panel:[o,s||"care"]}),!0),quakes:()=>null,naps:()=>!1,glides:!1,places:[{
id:"box",elements:()=>T.filter(o=>o.kind==="box")},{id:"floor"},{id:"chat",high:!0,elements:()=>T.filter(o=>o.kind==="chat")}],defaults:{places:["box","chat"],size:"medium",...v.defaults}}),
Y.onWrite=(o,s)=>{if(tt=!0,q.length)return;let i=o.slice(te.length+1),l=JSON.parse(s);et({kept:{[i]:l}})};for(let[o]of v.moments||[])E.moment=Math.max(E.moment,o);for(let[o]of v.asks||
[])E.ask=Math.max(E.ask,o);E.news=v.news?.[0]||0,E.typed=v.typed||0,Zo=d.mount(z),d.world?.sounds.touch(),d.version=v.version,d.asks="GitHub",d.subscribe(()=>tt=!0),$t=Qo({store:d,
t:k,changed:()=>tt=!0,wake:()=>vt=0})}var ln={feed:(t,e)=>d.pet(t)?.feed(e),trick:t=>d.pet(t)?.trick(),secret:(t,e)=>d.pet(t)?.secret(e),fetch:t=>d.pet(t)?.fetch(),act:(t,e)=>d.pet(
t)?.special(e),ball:t=>d.world.ball(d.pet(t)),scene:(t,e)=>d.world.together.start(t,d.pet(e)),hello:t=>d.hello(t),home:()=>d.goHome(),set:t=>t.on?d.set({on:!0,pets:fe(d.settings.pets)}):
d.set(t),choose:t=>d.choose(t),mute:(t,e,n)=>d.mute(t,e,n),buy:(t,e,n)=>d.buy(t,e,n),put:(t,e)=>d.putOn(t,e),colour:(t,e)=>d.colour(t,e),restart:t=>d.restart(t==="all"?void 0:t),reset:()=>d.
reset(),dismiss:()=>d.dismiss(),thank:()=>d.thank(),book:(...t)=>$t.ask(...t)},fn=3e3,co=0;function cn(t){if(q.length)return;let[e,{save:n,settings:o}={}]=v.news||[0];if(e>(E.news||
0)){if(E.news=e,o&&d.receive("settings",o.on&&!d.settings.on?{...o,pets:fe(o.pets)}:o),n){d.receive("save",n),$t.refresh();let s=JSON.parse(JSON.stringify(d.save));ho(s)!==ho(n)&&et(
{kept:{save:s}})}tt=!0}t-co<fn||(co=t,et({again:!0}))}var ho=t=>JSON.stringify(t,(e,n)=>n&&typeof n=="object"&&!Array.isArray(n)?Object.fromEntries(Object.entries(n).sort(([o],[s])=>o<
s?-1:1)):n);function hn(){let{state:t,moments:e=[],asks:n=[]}=v,o=JSON.stringify(t||null);t&&o!==E.state&&(JSON.parse(E.state||"{}").state==="idle"&&(d.world.touched=performance.now()),
E.state=o,d.world.onState(t)),v.typed>E.typed&&d.world.types("box"),E.typed=v.typed||0;let s=v.newer?.version||"";s!==ro&&(ro=s,d.offer(s?{version:s,notes:qo}:null));for(let[i,l]of e)
i>E.moment&&(E.moment=i,d.world.onMoment(l));for(let[i,l,...h]of n)i>E.ask&&(E.ask=i,ln[l]?.(...h),tt=!0)}var se=new Map,re=!1;function pn(t){let e=(v.wants||[]).filter(i=>!(t-se.get(
i)<1e3));if(!e.length||D)return;let n={},o=performance.now(),s=0;for(let i of e){if(i.startsWith("land ")){if(re||s)continue;re=!0,se.set(i,t),eo(i).then(h=>et({pictures:{...D?.pictures,
[i]:h}})).catch(()=>{}).finally(()=>re=!1);continue}let l=oo(At,i);if(s+=l[2].length,n[i]=l,se.set(i,t),s>4e4||performance.now()-o>12)break}s&&et({pictures:n})}var un=Ft.prototype.
step;Ft.prototype.step=function(...t){return this.id?un.apply(this,t):0};Object.defineProperty(He.prototype,"peak",{get(){let{W:t,feet:e}=this.pack,n=this.player.pic,o=Math.round(e.
y-this.high/this.cell);if(!n)return 0;for(let s=Math.max(0,o-18);s<o;s++){let i=0;for(let l=Math.round(t*.1);l<t*.9;l++)n[s*t+l]&&i++;if(i>1)return(o-s)*this.cell}return 0}});var $={
n:0,drawn:0,step:0,draw:0,worst:0,size:0,t0:0},le=new Map,Et=[],Mo=0,po=0,Rt=0,Jt=[],ie="",jt=0,uo=0,mo=-1/0,ae=3e3,q=[],Dt=0,B=1,dn=0,kt=16,Ut=0,wo=0,vt=0;function mn(t){if(t-Dt<1500)
return;let e=o=>jt/(16.7*o),n=[B,S.every].join();e(B)>.4||kt>24?(S.every<2?S.every++:B<3?B++:S.every<3&&S.every++,n!==[B,S.every].join()&&t-mo<5e3&&(ae=Math.min(6e4,ae*2))):kt<19&&
t-Dt>ae&&(B>1&&e(B-1)<.35?B--:S.every>1&&e(B)<.25&&S.every--,n!==[B,S.every].join()&&(mo=t)),n!==[B,S.every].join()&&(Dt=t,kt=16)}var go="",yo=({beneath:t=[],columns:e,rows:n})=>[e,
n,...t.flatMap(o=>[o.x,o.y,o.columns,o.rows])].join();function wn(t){let e=performance.now(),{columns:n,rows:o}=t;if(Ut&&e-Ut<200&&(kt+=(e-Ut-kt)*.05),Ut=e,++dn%B||!n||!o||!v.surface||
e<wo||e<vt&&yo(t)===go)return;if(Object.assign(z.style,{width:n*A.w+"px",height:o*A.h+"px"}),nn(t.beneath||[],n,o,e),en(t.beneath||[],n,o),sn(t.beneath||[],n*A.w,o*A.h),!d){an(t);return}
S.together=Math.max(1,d.world?.pets.length||1),C.focused=t.isWindowFocused;for(let r of d.world?.pets||[])r.held&&(r.y=Math.max(r.y,Math.min(r.high*1.15+8*r.cell,o*A.h)),r.x=Math.max(
r.half*1.4+15,Math.min(n*A.w-(r.half*1.4+15),r.x)));if(hn(),$t.hear(v.mail||{},e),cn(e),S.owed=!1,G(),q.length){let[r]=q.splice(0,1);d.set({pets:[...d.settings.pets,r]})}v.focus!==
oe&&(oe=v.focus,tt=!0,ee=0),tt&&e-ee>500&&(tt=!1,ee=e,et({menu:{...De(d,oe),book:$t.menu}}));let s=performance.now(),i=Ge(s),l=`${Le(i,8)} ${n} ${o}`;if(n!==po&&(po=n,Rt=ie?S.every+
1:0),Rt)Rt--;else if(l!==ie){ie=l;let r=We(t.elements,A,i),f=Et;Et=Ke(r,le.size),Mo=n,Et.forEach((p,u)=>{(p.length||f[u]?.length)&&(Jt[u]=(Jt[u]||0)+1)}),$.drawn++,$.size=Math.max(
$.size,r.reduce((p,u)=>p+u.size,0))}let h=performance.now();wo=h+(h-e)/2,go=yo(t);let a=d.world;if(vt=a&&!S.owed&&!Rt&&!q.length&&!tt&&!D?Math.min(a.last+je(a,a.last),F()):0,jt+=(h-
e-jt)*.03,q.length||!uo?(q.length||(uo=h),Dt=h,jt=0,kt=16):mn(h),$.n++,$.step+=s-e,$.draw+=h-s,$.worst=Math.max($.worst,h-e),e-$.t0>5e3&&($.t0&&et({facts:{ticks:$.n/(e-$.t0)*1e3,drawn:$.
drawn/(e-$.t0)*1e3,step:$.step/$.n,draw:$.draw/$.n,worst:$.worst,every:S.every,pace:B,late:kt,took:jt,size:$.size,sound:d.settings.sound&&d.settings.volume,speakers:d.world?.sounds.
out?.state||"none",sheets:Et.map(r=>r.length),columns:n,rows:o,who:(d.world?.pets||[]).map(r=>[r.pack.id,Math.round(r.x),Math.round(r.y),r.on,r.status,r.busy,r.player.id]),typed:Math.
round(e-d.world?.company.last),lately:It}}),Object.assign($,{n:0,drawn:0,step:0,draw:0,worst:0,size:0,t0:e})),pn(e),e-so<30)return;let c=!D&&$t.next(e);(D||c)&&(so=e,t.post(JSON.parse(
JSON.stringify(D||{mail:c}))),D=null)}var gn=(t,e)=>{(Jt[e]||0)!==(t.state||0)&&t.setState(Jt[e])},yn=(t,e)=>{let n=!1,o=null,s=()=>{o?.(),o=t.every(n?250:16,()=>{e(),rn()!==n&&(n=
!n,s())})};s()},bo=new WeakMap;function bn({width:t},e){if(!bo.has(e)){let n=0,o=e.every(100,()=>{let{columns:s}=e;!s&&++n<10||(e.post({wide:s?t/(s+.5):null}),o())});bo.set(e,o)}return e.
elements.Box({width:"100%",height:"100%"})}function kn(t){let e=(t.beneath||[]).filter(n=>n.kind==="interface"&&n.columns>t.columns*.3);return e.length&&(Pt=[Math.min(...e.map(n=>n.
x)),Math.max(...e.map(n=>n.x+n.columns))].map(n=>n-t.columns/2)),t.elements.Box({width:"100%",height:"100%"})}function Mn(t,e){if(t?.edge)return kn(e);if(t?.ruler)return bn(t.ruler,
e);if(t?.actor)return Qe(t.actor,e,At);let{sheet:n=0}=t||{},{columns:o,rows:s}=e,{Box:i}=e.elements;return n||(t!==v&&(vt=0),v=t||{},A=v.cell||A,Object.assign(W,A,{most:Math.max(10,
Math.min(34,Math.floor(o*.5)))})),le.get(n)!==e&&(le.set(n,e),yn(e,()=>{n||wn(e),gn(e,n)}),e.onPointer(l=>{if(!d)return;vt=0;let h=(l.fine?.x??l.x+.5)*A.w,a=(l.fine?.y??l.y+.5)*A.h,
c={down:"down",up:"up",move:"move"}[l.type];c?Q(c,h,a,l.button==="right"?2:l.button==="middle"?1:0):l.type==="leave"&&L("pointerout",{relatedTarget:null,pointerType:"mouse"})})),i(
{width:"100%",height:"100%",justifyContent:"center",children:[i({width:Mo||o||"100%",height:s||"100%",flexShrink:0,children:Et[n]||[]})]})}export{Mn as default,Zo as stop};
