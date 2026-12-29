/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
import{A as Ce,B as De,C as te,D as ee,E as oe,F as Ue,G as Pe,H as Le,I as Fe,J as Je,L as Tt,M as Ge,N as We,P as Ye,Q as Xe,a as ve,aa as qe,b as $e,c as Se,d as je,ea as ne,fa as Qe,
ga as x,ha as Ze,ia as to,ja as eo,l as Nt,la as oo,m as Yt,ma as no,n as Ae,na as Rt,o as Ee,oa as se,p as Xt,pa as so,q as Ne,qa as ro,r as Te,ra as Ho,s as qt,t as Re,u as Ie,w as Qt,
wa as ao,x as _e,y as Be,z as Zt}from"./shared.js";import{B as R,C as T,D as _,G as J,I as G,J as W,K,L as Y,O as Ke,c as ke,e as Et,f as Oe,fa as io,i as D,j as B,l as C,
r as U,s as P,v as L,z as F}from"./scenes.js";var b={w:58,h:62,x:66,y:74,gap:5,across:3},ae={best:["#ffd45e","#e0a52e"],friends:["#7fd46a","#4fa342"],rivals:["#f0506a","#c02f4d"]},dt={x:3,y:4,w:52,h:44},re="#241c30",nn=["#c996\
5b","#c08c52","#d3a269","#b7834b"],It=(t,e,n)=>{let o=Xt(e,n);return qt(t,o)?"rivals":Re(t,e)===n?"best":Ne(t,o)>=5?"friends":""},sn=(t,e,n)=>{let o=Math.round((Date.parse(t)-Date.
parse(e))/864e5),s=new Date(`${t}T12:00`),i=o>-2&&o<1?new Intl.RelativeTimeFormat(n,{numeric:"auto"}).format(o,"day"):o>-7&&o<1?s.toLocaleDateString(n,{weekday:"long"}):s.toLocaleDateString(
n,{day:"numeric",month:"long"});return i[0].toLocaleUpperCase(n)+i.slice(1)};function Vo(t,e,n,{t:o,name:s,today:i,lang:V="en",most:f=2}){let H=Xt(e,n),a=Te(t,H),r=qt(t,H),l=V==="e\
n"?"en-GB":V,h=(a?.l||[]).filter(d=>Ie.includes(d[0])===!!r).reverse().slice(0,f).map(([d,c,p])=>{let u={who:s(c),other:s(c===e?n:e)};return`${o(`did_${d}`,u)} ${sn(p,i,l)}.`});return!h.
length&&It(t,e,n)&&h.push(o("did_born")),r?.by&&h.push(r.tries?o("sorryOf",{name:s(r.by),n:r.tries,all:Ee}):o("sorryNone",{name:s(r.by)})),h}var He=(t,e)=>{let n=Math.floor(t/b.across),
o=e-n*b.across,s=o<b.across?(b.across-o)*b.x/2:0;return[b.gap+s+t%b.across*b.x+[0,1,-1,2][t*7%4],b.gap+3+n*b.y+[0,3,1,-2,2][t*3%5]]};function rn(t,e){let n=[...t],o=(i,V)=>He(V.indexOf(
i),V.length),s=i=>e.reduce((V,f)=>{let[H,a]=[o(f.a,i),o(f.b,i)];return V+Math.hypot(H[0]-a[0],(H[1]-a[1])*1.5)**1.5},0);for(let i=!0,V=0;i&&V<12;V++){i=!1;for(let f=0;f<n.length;f++)
for(let H=f+1;H<n.length;H++){let a=s(n);[n[f],n[H]]=[n[H],n[f]],s(n)<a-.01?i=!0:[n[f],n[H]]=[n[H],n[f]]}}return n}function lo(t,e){let n=[];return e.forEach((o,s)=>e.slice(s+1).forEach(
i=>{let V=It(t,o,i);V&&n.push({a:o,b:i,tie:V})})),{...fo(e.length),photos:co(rn(e,n)),strings:n}}var fo=t=>({w:2*b.gap+b.across*b.x-(b.x-b.w),h:2*b.gap+5+Math.ceil(t/b.across)*b.y-
(b.y-b.h)}),co=t=>t.map((e,n)=>({id:e,x:He(n,t.length)[0],y:He(n,t.length)[1]})),ho=(t,e)=>[t.photos.map(n=>n.id).join(","),t.strings.map(n=>[n.a,n.b,n.tie].join("~")).join(","),t.
photos.map(n=>e[n.id].map(encodeURIComponent).join("/")).join(","),""].join(";"),ie=t=>t.split(",").filter(Boolean);function po(t,e,n){let[o,s,i,V]=e.split(";"),f=ie(o),H=Object.fromEntries(
ie(i).map((a,r)=>[f[r],a.split("/").map(decodeURIComponent)]));return an(t,{...fo(f.length),photos:co(f),strings:ie(s).map(a=>a.split("~")).map(([a,r,l])=>({a,b:r,tie:l}))},a=>a.dress(
H[a.id][0],H[a.id][1]||void 0),V,a=>n(H[a][2]))}var Hn=(t,e)=>{let n=so(t,t.draw(t.states.idle[0],0,e)),{W:o,H:s,feet:i,body:V}=t,f=s,H=o,a=0;for(let c=0;c<n.length;c++){if(!n[c])continue;
let p=c%o;f=Math.min(f,Math.floor(c/o)),H=Math.min(H,p),a=Math.max(a,p)}let r=Math.max(1,Math.ceil(Math.max(V.w,V.h)/54)),l=a-H+1,h=Math.round((l<=dt.w*r*1.25?(H+a+1)/2:i.x)-dt.w*r/
2),d=Math.min(i.y+4*r-dt.h*r,Math.max(0,f-3*r));return(c,p)=>{let u=h+c*r,M=d+p*r;return u>=0&&u<o&&M>=0&&M<s?n[M*o+u]:null}};function an(t,e,n,o="",s=null){let{w:i,h:V}=e,f=new Array(
i*V),H=(c,p,u)=>{c=Math.round(c),p=Math.round(p),u&&c>=0&&c<i&&p>=0&&p<V&&(f[p*i+c]=u)},a=(c,p,u,M,y)=>{for(let g=0;g<M;g++)for(let O=0;O<u;O++)H(c+O,p+g,y)};for(let c=0;c<V;c++)for(let p=0;p<
i;p++){let u=((p>>1)*73856093^c*19349663)>>>0;f[c*i+p]=nn[u%23===0?1:u%31===0?2:u%47===0?3:0]}for(let{id:c,x:p,y:u}of e.photos){let M=t.find(z=>z.id===c),y=M&&Hn(M,n(M));a(p+1,u+2,
b.w,b.h,"#96683a"),a(p,u,b.w,b.h,c===o?"#fff0b8":"#fffdf5"),a(p,u+b.h-1,b.w,1,"#d8d2c4");for(let z=0;z<dt.h;z++)for(let w=0;w<dt.w;w++)H(p+dt.x+w,u+dt.y+z,y?.(w,z)||(z>dt.h-7?"#839\
1bd":z>dt.h-8?"#93a1cb":"#a7b4da"));let g=s?.(c),O=g&&p+Math.max(3,Math.round((b.w+1-g.wide)/2));for(let[z,w]of g?.dots||[])O+z<p+b.w-2&&H(O+z,u+b.h-4+w,re)}let r=new Map,l=c=>e.photos.
find(p=>p.id===c),h=(c,p=c)=>{let[u,M]=[l(c),l(p)],y=[u.x+b.w/2,M.y-u.y>b.h/2?u.y+b.h:u.y+1];return r.set(y.join(),y),y};for(let{id:c}of e.photos)h(c);let d=c=>!o||c.a===o||c.b===o;
for(let c of[...e.strings].sort((p,u)=>d(p)-d(u))){let[p,u]=[h(c.a,c.b),h(c.b,c.a)],M=Math.hypot(u[0]-p[0],u[1]-p[1]),y=Math.ceil(M*3),[g,O]=ae[c.tie],z=[];for(let w=0;w<=y;w++){let k=w/
y,A=p[0]+(u[0]-p[0])*k,$=p[1]+(u[1]-p[1])*k;if(c.tie==="rivals"){let en=Math.round(M/9)*2,Kt=k*en,xe=w&&w<y?(Math.floor(Kt)%2?1-Kt%1:Kt%1)*7-3.5:0;A+=-(u[1]-p[1])/M*xe,$+=(u[0]-p[0])/
M*xe}else $+=4*k*(1-k)*Math.min(11,4+M/14);z.push([A,$])}if(!d(c)){for(let[w,k]of z)H(w,k,O);continue}for(let[w,k]of z)for(let[A,$]of[[-1,0],[2,0],[0,-1],[0,2],[1,2],[1,-1],[-1,1],
[2,1]])H(w+A,k+$,re);for(let[w,k]of z)for(let[A,$]of[[0,1],[1,1]])H(w+A,k+$,O);for(let[w,k]of z)for(let A of[0,1])H(w+A,k,g)}for(let[c,p]of r.values())for(let u=-3;u<4;u++)for(let M=-3;M<
4;M++){let y=Math.hypot(M,u);y<3.2&&H(c+M,p+u,y>2.3?re:M<0&&u<0&&y>1?"#ffb3bd":"#e23b52")}return{w:i,h:V,px:f}}var uo=["rivals","best","friends"],mo=t=>t.settings.pets.filter(e=>t.pack(e)),Vn=(t,e)=>mo(t).filter(n=>n!==e).map(n=>({id:n,tie:It(t.save,e,n)})).filter(n=>n.tie).sort((n,o)=>uo.indexOf(
n.tie)-uo.indexOf(o.tie)).map(({id:n,tie:o})=>({id:n,tie:o,name:t.nameOf(n),word:x(`tie_${o}`),ink:ae[o][0],why:Vo(t.save,e,n,{t:x,name:s=>t.nameOf(s),today:Ge(new Date),lang:Qe()})}));
function Mo(t){let e=mo(t);if(e.length<2)return null;let n=lo(t.save,e);return{title:x("board"),help:x("boardHelp"),size:[n.w,n.h],photo:[b.w,b.h],photos:n.photos,name:`board ${ho(
n,Object.fromEntries(e.map(o=>[o,[t.wears(t.pack(o)),Tt(t.pack(o),t.save.pets[o],t.settings)||"",t.nameOf(o)]])))}`,who:e.map(o=>({id:o,name:t.nameOf(o),notes:Vn(t,o),alone:x("boar\
dAlone",{name:t.nameOf(o)})}))}}var ln=["race","goal","hide","snow","ice","chase","tower","heroes","copy","fountain","ride"],fn=["party","campfire","carol","band","listen","bath","story","photo","sit","lullaby","\
share","yawn","setfree","court","dragon","sorry","rub","shake","finish","keep","door","standup","sauna","siesta","cycle","repairs","weathercock"],cn=Object.fromEntries([...["who","\
where","does","sound","progress","app"].map(t=>`group_${t}`),...["size","wander","side","surprises","ears","quiet"].flatMap(t=>Zt[t].map(e=>`${t}_${e}`)),"on","onHelp","sWho","whoH\
elp","size","places","place_chat","wander","side","sideHelp","forget","forgetHelp","forgetDo","surprisesOften","things","thingsHelp","tidy","sleep","never","bubbles","eyes","compan\
y","helpers","sound","ears","earsHelp","quiet","season","earn","hunger","wishes","snail","unlocked","unlockedHelp","backs","backHelp","backLook","backStop","sealed","sealedTip","se\
aledGo","whatsNew","update","dismiss","updates","reset","resetHelp","resetDo","sAgain","againHelp","againAll","againYes","againNo","photos","photosHelp","keepNow","keepNobody","boo\
k","book_open","book_close","book_note","book_name_edit","book_back","book_on","sTips","tipAsk","tipped","tipThanks","sCredits","letterTo","letter"].map(t=>[t,x(t)])),Ve=(t,e,n,o,s)=>Ue(
e[o].filter(i=>Le(o,i,n)||Fe(o,i,n))).map(i=>{let V=Pe(o,i,n,t.settings);return{id:i.id,name:i.name,rare:te[ee(i)].colour,...V?{}:i.reward?{sealed:!0,about:x("sealed")}:{price:oe(i,
!0),about:[x(`rarity_${ee(i)}`),i.season&&x(`free_${i.season}`)].filter(Boolean).join(". ")},...s(i)}}),hn=t=>{let e=Object.values(t.slots||{}).flat();return n=>["head","neck","han\
d","full"].find(o=>t.slots?.[o]?.includes(n.id))||(t.slots&&!e.includes(n.id)?"full":"head")};function wo(t,e){let{settings:n}=t;return{coins:t.coins,snail:Ze(t.snail,Ae),roomPrice:t.
roomPrice,ball:!!t.world?.toy,version:t.version&&x("version",{v:t.version}),newer:t.newer&&{hid:t.newer.hid,name:x("newer",{v:t.newer.version}),notes:t.newer.notes},audio:!!globalThis.
AudioContext,settings:Object.fromEntries(["on","size","wander","side","surprises","quiet","bubbles","eyes","company","snail","snacks","hunger","wishes","season","unlocked","sound",
"volume","ears","pets","things","helpers","tidy","sleep","places","updates","photos"].map(o=>[o,n[o]])),choices:{...Zt,things:Array.from({length:_e+1},(o,s)=>s),helpers:Array.from(
{length:Be+1},(o,s)=>s)},words:{...cn,updatesHelp:x("updatesHelp",{who:"GitHub"})},again:[...t.packs.filter(o=>t.met.includes(o.id)).map(o=>[o.id,t.nameOf(o.id),x("againSure",{name:t.
nameOf(o.id)})]),["all",x("againAll"),x("againSureAll")]],seal:{on:Rt("seal"),heart:se("heart",2)},tips:to.map(o=>({...o,stamp:se(o.id,3)})),links:eo.map(([o,s])=>({href:s,label:x(
o)})),crew:oo(t.packs,t.tipped),tipped:t.tipped,credits:[...t.packs.filter(o=>o.basedOn||o.inspiredBy).map(o=>[o.basedOn&&x("basedOn",{name:o.name,...o.basedOn}),o.inspiredBy&&x("i\
nspiredBy",{name:o.name,what:o.inspiredBy})].filter(Boolean).join(" ")),x("credits")].join(" "),others:t.met.length<99?t.packs.filter(o=>!n.pets.includes(o.id)).map(o=>({id:o.id,name:o.
name,about:o.about,met:t.met.includes(o.id),looks:[o.wear[0].id,o.colours[0]?.id||""]})):[],scenes:n.pets.length>1&&t.world?t.world.together.scenes(n.pets).map(o=>[o,t.world.together.
nameOf(o)||x(`all_${o}`),t.world.together.nameOf(o)?"yours":ln.includes(o)?"games":fn.includes(o)?"cosy":"pranks"]):[],board:Mo(t),pets:n.pets.map(o=>{let s=t.pack(o),i=t.save.pets[o],
V=Tt(s,i,n),f=hn(s),H=t.scene(o),a={id:o,name:t.nameOf(o),looks:[t.wears(s),V||""],scene:H.scene};return o!==(n.pets.includes(e)?e:n.pets[0])?a:{...a,plain:s.wear[0].id,level:Ce(i.
xp),part:Math.round(De(i.xp)*100)/100,mood:`${n.hunger?`${x(We(i,n)?"peckish":"content")} `:""}${x("stats",{fed:i.n.feed||0,played:i.n.play||0,days:i.days||1})}`,racks:Object.fromEntries(
["head","neck","hand","full"].map(r=>[r,s.slotNames?.[r]||x(`wear_${r}`)])),foods:Ve(t,s,i,"foods",r=>({left:i.snacks[r.id]||0,play:[r.after||r.eat,{item:r.id,...r.skip?{skip:!0}:{}}]})),
wear:Ve(t,s,i,"wear",r=>({rack:f(r),alone:Qt(s,s.wear[0].id,r.id),worn:Qt(s,t.wears(s),r.id),...t.isOn(o,r.id)?{on:!0}:{}})),colours:Ve(t,s,i,"colours",r=>({swatch:r.swatch,...r.id===
V?{on:!0}:{}})),backs:t.backs(o).map(r=>({id:r.id,name:Ke(r.scene),scene:r.scene,...r.rarity?{rare:te[r.rarity].colour}:{},...r.open?{}:r.reward?{sealed:!0,about:x("sealed")}:{price:oe(
r,!0),about:`${x(`rarity_${r.rarity}`)}. ${x("backTrip")}`},...r.id===H.id?{on:!0}:{}})),acts:(s.acts||[]).map(r=>[r.id,r.name,typeof r.play=="string"?r.play:s.anims[r.id]?r.id:"mo\
ment"]),secrets:$e(s,i).map(r=>({id:r.id,hint:r.hint,...r.found?{found:!0,name:r.name,wear:r.wear?.[0]||s.wear[0].id,drawn:!!s.anims[r.id],off:n.muted.includes(`${o}:${r.id}`),always:!!r.
on}:{level:r.locked?r.level:0}})),badges:Se(s,i).map(r=>({id:r.id,name:r.name,how:r.how,n:r.n,of:r.of,...r.got?{got:!0,metal:r.metal}:{},...r.done?{done:je(r.at)||"Reached"}:{}}))}})}}var _t=t=>t.toString(16).padStart(2,"0"),St=(t,e=1)=>{let n=Math.round((t>>>24)*e);return"#"+_t(t&255)+_t(t>>>8&255)+_t(t>>>16&255)+(n<255?_t(n):"")};function xt(t,e,n){let o=new Map;
for(let l of t)l>>>24&&o.set(l,(o.get(l)||0)+1);let s=l=>l>>>24===255,i=[...o].sort((l,h)=>s(h[0])-s(l[0])||h[1]-l[1]).map(l=>l[0]),V=new Map(i.map((l,h)=>[l,h])),f=new Int32Array(
e*n);for(let l=0;l<f.length;l++)f[l]=t[l]>>>24?V.get(t[l]):-1;let H=i.map(()=>[]);for(let l=0;l<f.length;l++)f[l]>=0&&H[f[l]].push(l);let a=new Uint8Array(e*n),r=[];return i.forEach(
(l,h)=>{let d=s(l),c=p=>f[p]===h||d&&f[p]>h&&s(t[p]);for(let p of H[h]){if(a[p])continue;let u=p%e,M=p/e|0,y=u+1,g=M+1,O=(w,k,A)=>{for(let $=k;$<A;$++)if(!c($*e+w)||!d&&a[$*e+w])return!1;
return!0},z=(w,k,A)=>{for(let $=k;$<A;$++)if(!c(w*e+$)||!d&&a[w*e+$])return!1;return!0};for(let w=!0;w;)w=!1,y<e&&O(y,M,g)&&(y++,w=!0),g<n&&z(g,u,y)&&(g++,w=!0),u>0&&O(u-1,M,g)&&(u--,
w=!0),M>0&&z(M-1,u,y)&&(M--,w=!0);for(let w=M;w<g;w++)for(let k=u;k<y;k++)f[w*e+k]===h&&(a[w*e+k]=1);r.push([u,M,y,g,l])}}),r}var pn=(t,e)=>{let n=2166136261^e;for(let o=0;o<t.length;o++)
t[o]&&(n=Math.imul(n^t[o]^Math.imul(o,2654435761),16777619));return n>>>0},dn=500,zt=new Map;function un(t){if(t.meshed===t.turn)return t.mesh;let e=`${t.width}x${t.height}:${pn(t.
px,t.width)}`,n=zt.get(e);return n?zt.delete(e):n=xt(t.px,t.width,t.height),zt.set(e,n),zt.size>dn&&zt.delete(zt.keys().next().value),t.meshed=t.turn,t.mesh=n}var yo=t=>{let e=/#[0-9a-f]{3,8}\b/i.
exec(t||"");return e?e[0].length<6?"#"+[...e[0].slice(1)].map(o=>o+o).join(""):e[0]:null};function mn(t,e,n){let o=/inset\(([^)]*)\)/.exec(t||"");if(!o)return null;let s=o[1].trim().
split(/\s+/).map(parseFloat),[i,V=i,f=i,H=V]=s;return[H,i,e-V,n-f]}function bo(t){let e=[],n=(s,i,V,f)=>{let H=s.style;if(H.visibility==="hidden"||H.display==="none")return;let a=V*
s.opacity(t)*(s.names.has("pxm-art")&&s.parentElement.names.has("pxm-yield")?.3:1),r=B(i,s.matrix());if(a<.02)return;if(s.names.has("pxm-more")){s.parentElement.names.has("pxm-near")&&
e.push({kind:"dots",x:r[4]+4,y:r[5]+4,size:K(s),z:f});return}if(s.names.has("pxm-hit"))return;let l=s.offsetWidth,h=s.offsetHeight;if(s.names.has("pxm-say"))e.push({kind:"say",x:r[4],
y:r[5],w:l,h,lines:s.said,tail:s.names.has("pxm-tail")&&parseFloat(H["--at"])||0,o:a,press:s.tagName==="BUTTON",tag:s.names.has("pxm-tag"),z:f});else if(s.px)l&&s.width&&e.push({kind:"\
picture",e:s,m:B(r,[l/s.width,0,0,h/s.height,0,0]),cut:mn(H.clipPath,l,h),w:l,h,o:a,z:f});else if(s._text)e.push({kind:"word",x:r[4],y:r[5],text:s._text,color:yo(H.color)||"#ffffff",
o:a,z:f});else if(s.names.has("pxm-shade"))e.push({kind:"shade",o:a,z:f});else{let d=yo(H.background);d&&l&&h&&!/gradient/.test(H.background)&&e.push({kind:"box",m:r,w:l,h,color:d,
o:a,z:f})}for(let d of s.kids)n(d,r,a,f)},o=R.motion?.now?.m||D;return R.kids.map((s,i)=>({e:s,i,z:s.level})).sort((s,i)=>s.z-i.z||s.i-i.i).forEach(({e:s,z:i})=>n(s,o,1,i)),e}var le=t=>Math.
abs(t[1])<.001&&Math.abs(t[2])<.001;function Mn(t,e){let n=Math.max(.5,Math.hypot(e[0],e[1])),{width:o,height:s,px:i}=t,V=[0,o*e[0],s*e[2],o*e[0]+s*e[2]],f=[0,o*e[1],s*e[3],o*e[1]+
s*e[3]],H=Math.floor(Math.min(...V)/n),a=Math.floor(Math.min(...f)/n),r=Math.ceil(Math.max(...V)/n)-H,l=Math.ceil(Math.max(...f)/n)-a,h=e[0]*e[3]-e[1]*e[2];if(!h||r*l>6e4)return null;
let d=new Uint32Array(r*l);for(let c=0;c<l;c++)for(let p=0;p<r;p++){let u=(p+H+.5)*n,M=(c+a+.5)*n,y=Math.floor((e[3]*u-e[2]*M)/h),g=Math.floor((e[0]*M-e[1]*u)/h);y>=0&&g>=0&&y<o&&g<
s&&(d[c*r+p]=i[g*o+y])}return{px:d,w:r,h:l,cell:n,x:e[4]+H*n,y:e[5]+a*n}}var ut=t=>Math.round(t*1e3)/1e3,zo=(t,e=8)=>{let n="";for(let o of t)n+=o.kind[0]+o.z+(o.o<1?~~(o.o*50):""),
o.m?o.m.forEach((s,i)=>n+=","+~~(s*(i<4?8:e))):n+=","+~~(o.x*e)+","+~~(o.y*e),o.e?n+="#"+o.e.n+"."+o.e.turn+(o.cut||""):n+=o.text||o.lines||o.w||"";return n},wn=150,Bt="#fffaf0",go="\
#2a2145",yn="#645b80";function xo(t,e,n){let{Box:o,Text:s}=t,i=[],V=(H,a,r,l,h,d)=>{let c={position:"absolute",left:ut(H/e.w),top:ut(a/e.h),width:ut(r/e.w),height:ut(l/e.h)};return h&&
(c.backgroundColor=h),d&&(c.children=d),o(c)},f=(H,a=1)=>i.push({what:H,size:a*wn});for(let H of n)if(H.kind==="picture"){let{m:a}=H,r,l=a[4],h=a[5],d=a[0],c=a[3];if(le(a))r=un(H.e);else{
let y=Mn(H.e,a);if(!y)continue;r=xt(y.px,y.w,y.h),{x:l,y:h}=y,d=c=y.cell}let p=H.cut&&le(a)?H.cut.map((y,g)=>y/(g%2?H.h/H.e.height:H.w/H.e.width)):null,u=`${d} ${c} ${H.o} ${p} ${e.
w} ${e.h}`,M=r.key===u?r.kids:null;if(!M){M=[];let y=Math.min(Math.abs(d),Math.abs(c))*.06;for(let[g,O,z,w,k]of r){if(p&&(g=Math.max(g,p[0]),O=Math.max(O,p[1]),z=Math.min(z,p[2]),w=
Math.min(w,p[3]),g>=z||O>=w))continue;let A=k>>>24===255&&H.o===1?y:0;M.push(V(d<0?z*d:g*d,c<0?w*c:O*c,(z-g)*Math.abs(d)+A,(w-O)*Math.abs(c)+A,St(k,H.o)))}r.key=u,r.kids=M}M.length&&
f(V(l,h,.001,.001,null,M),M.length+1)}else if(H.kind==="box"){let{m:a,w:r,h:l}=H;if(le(a))f(V(a[4]+Math.min(0,a[0]*r),a[5]+Math.min(0,a[3]*l),Math.abs(a[0]*r),Math.abs(a[3]*l),H.color));else{
let h=Math.max(1,l*Math.hypot(a[2],a[3])),d=Math.min(160,Math.ceil(r*Math.hypot(a[0],a[1])/h));for(let c=0;c<d;c++){let p=(c+.5)/d*r;f(V(a[4]+a[0]*p+a[2]*l/2-h/2,a[5]+a[1]*p+a[3]*l/
2-h/2,h,h,H.color))}}}else if(H.kind==="say"){let a=[o({position:"absolute",left:0,top:0,width:ut(H.w/e.w),height:ut((H.h+8)/e.h),padding:0,borderStyle:"round",borderColor:Bt,backgroundColor:Bt}),
...H.lines.map((r,l)=>o({position:"absolute",left:1,top:ut(l+4/e.h),width:r.length+1,height:1,children:[s({color:H.tag&&l?yn:go,bold:!!H.press||H.tag&&!l,wrap:"clip",children:[r]})]}))];
if(H.tail)for(let r=0;r<3;r++)a.push(V(H.tail-5+r*2,H.h+8+r*2,10-r*4,2.2,Bt));f(V(H.x,H.y-8,H.w,H.h+8,null,a),6+2*H.lines.length)}else if(H.kind==="word")f(V(H.x,H.y,(H.text.length+
1)*e.w,e.h,null,[s({color:H.color,bold:!0,children:[H.text]})]),2);else if(H.kind==="dots"){let a=c=>Math.floor(c/2)*2+1,r=a(H.size),l=a(r/7),h=(r-l)/2,d=[o({width:ut(r/e.w),height:ut(
r/e.h),padding:0,borderStyle:"round",borderColor:"#b9b2a6",backgroundColor:Bt}),...[-1,0,1].map(c=>V(h+c*l*2,h,l,l,go))];f(V(Math.round(H.x),Math.round(H.y),r,r,null,d),5)}return i}
function ko(t,e,n=92e3){let o=Array.from({length:e},()=>[]),s=0,i=0;for(let{what:V,size:f}of t){if(i+f>n){if(s===e-1)continue;s++,i=0}f>n||(o[s].push(V),i+=f)}return o}var yt=2,v={n:null,id:"",f:0,opts:{},pet:"",last:0},Oo=_.createElement("canvas"),ht=null,vo=null,Ct=[],fe="",gn=0,$o=t=>{let e=t.states.idle;Object.assign(v,{id:Math.random()<.7?e[0]:
e[Math.floor(Math.random()*e.length)],f:0,opts:{},asked:!1})};function So(t,e,n){ht=t;let{Box:o}=e.elements;return vo!==e&&(vo=e,fe="",e.every(33,()=>bn(e,n)),e.onPointer(s=>{let i=n.
find(V=>V.id===ht.pet);s.type==="down"&&i&&Math.abs(s.x-e.columns/2)<i.body.w*yt/ht.cell.w&&jo(i,"tap",{})})),o({width:e.columns||"100%",height:e.rows||"100%",children:Ct})}function jo(t,e,n){
t.anims[e]||(e=t.states[e]?.[0]),e&&Object.assign(v,{id:e,opts:n,f:n.skip?t.intro(e):0,asked:!0})}function bn(t,e){let n=e.find(g=>g.id===ht.pet),{columns:o,rows:s}=t,i=performance.
now();if(!n||!o||!s)return;let V=t.isMotionReduced,[f=0,H,a]=ht.cue||[];if(v.pet!==n.id&&(v.pet=n.id,v.n??=f,$o(n)),f!==v.n&&(v.n=f,jo(n,H,a||{}),v.last=0),i-v.last<1e3/n.fps(v.id)-
8)return;v.last=i,V?v.f=v.asked?Math.floor(n.total(v.id)*.55):0:++v.f>=n.total(v.id)&&$o(n);let r=n.dress(v.opts.wear||ht.wear,ht.colour),{skip:l,...h}=v.opts,d=`${n.id} ${v.id} ${v.
f} ${ht.wear} ${ht.colour} ${o} ${s}`;if(d===fe)return;fe=d,Nt(Oo,n.W,n.H,n.draw(v.id,Math.min(v.f,n.total(v.id)-1),{...r,...h,lying:l,cycles:1}));let{w:c,h:p}=ht.cell,u=o*c/2-n.feet.
x*yt,M=ht.height-ht.ground+4-n.feet.y*yt,y=g=>Math.round(g*1e3)/1e3;Ct=xt(Oo.px,n.W,n.H).map(([g,O,z,w,k])=>zn(t,{position:"absolute",left:y((u+g*yt)/c),top:y((M+O*yt)/p),width:y(((z-
g)*yt+.1)/c),height:y(((w-O)*yt+.1)/p),backgroundColor:St(k)})),Ct.length>620&&(Ct.length=620),t.setState(++gn)}var zn=(t,e)=>t.elements.Box(e);var ce={" ":[4,""],"!":[3,"M0 -10H2V-3H0zM0 -2H2V0H0z"],'"':[6,"M0 -10H2V-7H0zM3 -10H5V-7H3z"],"#":[12,"M6 -5H7V-7H5V-5H4V-3H6zM0 -3H2V-5H3V-7H2V-8H4V-10H6V-8H8V-10H10V-8H11V-7H9V-\
5H8V-3H9V-2H7V0H5V-2H3V0H1V-2H0z"],$:[8,"M5 -4H4V-2H5zM3 0H1V-1H0V-3H2V-2H3V-4H1V-5H0V-9H1V-10H3V-11H4V-10H6V-9H7V-7H5V-8H2V-6H3V-8H4V-6H6V-5H7V-1H6V0H4V1H3z"],"%":[12,"M1 -2H2V-3H\
3V-4H4V-5H5V-6H6V-7H7V-8H8V-9H9V-10H10V-8H9V-7H8V-6H7V-5H6V-4H5V-3H4V-2H3V-1H2V0H1zM0 -8H1V-9H2V-10H3V-9H4V-8H5V-7H4V-6H3V-5H2V-6H1V-7H0zM8 -2H9V-3H8zM3 -7V-8H2V-7zM6 -3H7V-4H8V-5H\
9V-4H10V-3H11V-2H10V-1H9V0H8V-1H7V-2H6z"],"&":[11,"M2 -6H4V-8H2zM0 -5H1V-6H0V-9H1V-10H5V-9H6V-6H5V-5H6V-4H7V-5H9V-3H8V-2H9V-1H10V0H7V-1H6V0H1V-1H0zM2 -2H5V-3H4V-4H2z"],"'":[3,"M0 -\
10H2V-7H0z"],"(":[5,"M0 -8H1V-9H2V-10H4V-9H3V-8H2V0H3V1H4V2H2V1H1V0H0z"],")":[5,"M4 -8V0H3V1H2V2H0V1H1V0H2V-8H1V-9H0V-10H2V-9H3V-8z"],"*":[6,"M2 -10H3V-7H2zM4 -9H5V-8H4zM0 -9H1V-8H\
0zM3 -7H4V-6H3zM1 -7H2V-6H1z"],"+":[7,"M2 -4H0V-6H2V-8H4V-6H6V-4H4V-2H2z"],",":[3,"M1 0H0V-2H2V1H1zM0 1H1V2H0z"],"-":[7,"M0 -6H6V-4H0z"],".":[3,"M0 -2H2V0H0z"],"/":[6,"M0 -1H1V-4H2\
V-7H3V-10H5V-7H4V-4H3V-1H2V2H0z"],0:[7,"M0 -9H1V-10H5V-9H6V-1H5V0H1V-1H0zM4 -8H2V-2H4z"],1:[4,"M0 -10H3V0H1V-8H0z"],2:[8,"M0 -3H1V-4H2V-5H3V-6H4V-7H5V-8H2V-7H0V-9H1V-10H6V-9H7V-6H6\
V-5H5V-4H4V-3H3V-2H7V0H0z"],3:[8,"M0 -3H2V-2H5V-4H2V-6H5V-8H2V-7H0V-9H1V-10H6V-9H7V-6H6V-4H7V-1H6V0H1V-1H0z"],4:[7,"M3 -7V-6H2V-4H4V-7zM0 -6H1V-7H2V-8H3V-9H4V-10H6V0H4V-2H0z"],5:[7,
"M0 -3H2V-2H4V-4H1V-5H0V-10H6V-8H2V-6H5V-5H6V-1H5V0H1V-1H0z"],6:[8,"M5 -4H2V-2H5zM2 -6H6V-5H7V-1H6V0H1V-1H0V-9H1V-10H6V-9H7V-7H5V-8H2z"],7:[7,"M2 -5H3V-6H4V-8H0V-10H6V-5H5V-3H4V0H2\
z"],8:[8,"M0 -5H1V-6H0V-9H1V-10H6V-9H7V-6H6V-5H7V-1H6V0H1V-1H0zM2 -6H5V-8H2zM5 -4H2V-2H5z"],9:[8,"M1 -1H0V-3H2V-2H5V-4H1V-5H0V-9H1V-10H6V-9H7V-1H6V0H1zM2 -6H5V-8H2z"],":":[3,"M0 -8\
H2V-6H0zM0 -2H2V0H0z"],";":[3,"M0 -8H2V-6H0zM1 0H0V-2H2V1H1zM0 1H1V2H0z"],"<":[9,"M1 -3H0V-6H1V-7H3V-8H5V-9H8V-7H6V-6H4V-5H3V-4H4V-3H6V-2H8V0H5V-1H3V-2H1z"],"=":[7,"M0 -7H6V-5H0zM0\
 -4H6V-2H0z"],">":[9,"M0 -2H2V-3H4V-4H5V-5H4V-6H2V-7H0V-9H3V-8H5V-7H7V-6H8V-3H7V-2H5V-1H3V0H0z"],"?":[7,"M2 -6H3V-7H4V-8H2V-7H0V-9H1V-10H5V-9H6V-6H5V-5H4V-3H2zM2 -2H4V0H2z"],"@":[12,
"M1 -1H0V-8H1V-9H2V-10H9V-9H10V-8H11V-3H10V-2H7V-3H6V-2H4V-3H3V-6H4V-7H8V-3H9V-7H8V-8H3V-7H2V-2H3V-1H9V0H8V1H2V0H1zM5 -4H6V-5H5z"],A:[8,"M0 -7H1V-8H2V-9H3V-10H4V-9H5V-8H6V-7H7V0H5V\
-2H2V0H0zM2 -4H5V-6H4V-7H3V-6H2z"],B:[8,"M5 -8H2V-6H5zM2 -2H5V-4H2zM6 -5H7V-1H6V0H0V-10H6V-9H7V-6H6z"],C:[8,"M5 -3H7V-1H6V0H1V-1H0V-9H1V-10H6V-9H7V-7H5V-8H3V-7H2V-3H3V-2H5z"],D:[8,
"M0 -10H6V-9H7V-1H6V0H0zM4 -3H5V-7H4V-8H2V-2H4z"],E:[7,"M2 -2H6V0H0V-10H6V-8H2V-6H5V-4H2z"],F:[7,"M2 -6H5V-4H2V0H0V-10H6V-8H2z"],G:[8,"M3 -6H7V-1H6V0H1V-1H0V-9H1V-10H6V-9H7V-7H5V-8\
H3V-7H2V-3H3V-2H5V-4H3z"],H:[8,"M2 -6H5V-10H7V0H5V-4H2V0H0V-10H2z"],I:[3,"M0 -10H2V0H0z"],J:[7,"M2 -2H3V-3H4V-10H6V-1H5V0H1V-1H0V-3H2z"],K:[7,"M3 -4H2V0H0V-10H2V-6H3V-7H4V-10H6V-7H\
5V-6H4V-5H5V-4H6V0H4V-3H3z"],L:[6,"M2 -2H5V0H0V-10H2z"],M:[10,"M4 -5H3V-6H2V0H0V-10H2V-9H3V-8H4V-7H5V-8H6V-9H7V-10H9V0H7V-6H6V-5H5V-4H4z"],N:[9,"M4 -3H3V-5H2V0H0V-10H3V-8H4V-6H5V-4\
H6V-10H8V0H5V-1H4z"],O:[8,"M0 -9H1V-10H6V-9H7V-1H6V0H1V-1H0zM4 -3H5V-7H4V-8H3V-7H2V-3H3V-2H4z"],P:[8,"M0 -10H6V-9H7V-4H6V-3H2V0H0zM5 -8H2V-5H5z"],Q:[8,"M4 -3H5V-7H4V-8H3V-7H2V-3H3V\
-2H4zM3 0H1V-1H0V-9H1V-10H6V-9H7V-1H5V0H7V2H4V1H3z"],R:[8,"M0 -10H6V-9H7V-5H6V-4H7V0H5V-3H2V0H0zM5 -5V-8H2V-5z"],S:[8,"M0 -3H2V-2H5V-4H1V-5H0V-9H1V-10H6V-9H7V-7H5V-8H2V-6H6V-5H7V-1\
H6V0H1V-1H0z"],T:[7,"M2 -8H0V-10H6V-8H4V0H2z"],U:[8,"M4 -3H5V-10H7V-1H6V0H1V-1H0V-10H2V-3H3V-2H4z"],V:[8,"M4 -4H5V-10H7V-3H6V-2H5V-1H4V0H3V-1H2V-2H1V-3H0V-10H2V-4H3V-3H4z"],W:[11,"\
M0 -10H2V-3H4V-10H6V-3H8V-10H10V-2H9V-1H8V0H7V-1H6V-2H4V-1H3V0H2V-1H1V-2H0z"],X:[8,"M0 -4H1V-5H2V-6H1V-7H0V-10H2V-8H3V-7H4V-8H5V-10H7V-7H6V-6H5V-5H6V-4H7V0H5V-3H4V-4H3V-3H2V0H0z"],
Y:[9,"M3 -3H2V-4H1V-5H0V-10H2V-6H3V-5H5V-6H6V-10H8V-5H7V-4H6V-3H5V0H3z"],Z:[9,"M0 -3H1V-4H2V-5H3V-6H4V-7H5V-8H0V-10H8V-7H7V-6H6V-5H5V-4H4V-3H3V-2H8V0H0z"],"[":[5,"M2 0H4V1H0V-10H4V\
-9H2z"],"\\":[6,"M5 -1V2H3V-1H2V-4H1V-7H0V-10H2V-7H3V-4H4V-1z"],"]":[5,"M2 0V-9H0V-10H4V1H0V0z"],"^":[8,"M0 -7H1V-8H2V-9H5V-8H6V-7H7V-5H5V-6H4V-7H3V-6H2V-5H0z"],_:[8,"M0 2V0H7V2z"],
"`":[3,"M2 -10H3V-9H1V-10H0V-12H1V-11H2z"],a:[8,"M1 -1H0V-4H1V-5H5V-6H0V-7H1V-8H6V-7H7V0H5V-1H4V0H1zM2 -2H5V-3H2z"],b:[8,"M2 -2H5V-6H2zM2 -7H3V-8H6V-7H7V-1H6V0H0V-10H2z"],c:[8,"M5 \
-3H7V-1H6V0H1V-1H0V-7H1V-8H6V-7H7V-5H5V-6H2V-2H5z"],d:[8,"M5 -8V-10H7V0H5V-1H4V0H1V-1H0V-7H1V-8zM5 -2V-6H2V-2z"],e:[8,"M0 -7H1V-8H6V-7H7V-3H2V-2H7V-1H6V0H1V-1H0zM2 -5H5V-6H2z"],f:[
6,"M0 -7H1V-9H2V-10H5V-8H3V-7H5V-5H3V0H1V-5H0z"],g:[8,"M0 0H5V-2H4V-1H1V-2H0V-7H1V-8H7V1H6V2H1V1H0zM2 -3H5V-6H2z"],h:[8,"M2 -7H3V-8H6V-7H7V0H5V-6H2V0H0V-10H2z"],i:[3,"M0 -10H2V-8H0\
zM0 -7H2V0H0z"],j:[4,"M1 -10H3V-8H1zM0 0H1V-7H3V1H2V2H0z"],k:[7,"M3 -4H2V0H0V-10H2V-5H3V-6H4V-8H6V-6H5V-5H4V-4H5V-3H6V0H4V-3H3z"],l:[3,"M0 -10H2V0H0z"],m:[11,"M2 -7H3V-8H5V-7H7V-8H\
9V-7H10V0H8V-6H6V0H4V-6H2V0H0V-8H2z"],n:[8,"M2 -7H3V-8H6V-7H7V0H5V-6H2V0H0V-8H2z"],o:[8,"M0 -7H1V-8H6V-7H7V-1H6V0H1V-1H0zM5 -6H2V-2H5z"],p:[8,"M2 -2H5V-6H2zM2 -7H3V-8H6V-7H7V-1H6V0\
H2V2H0V-8H2z"],q:[8,"M7 -8V2H5V-1H4V0H1V-1H0V-7H1V-8zM5 -2V-6H2V-2z"],r:[7,"M4 -6H3V-5H2V0H0V-8H2V-7H3V-8H5V-7H6V-6H5V-5H4z"],s:[7,"M1 -1H0V-2H4V-3H1V-4H0V-7H1V-8H5V-7H6V-6H2V-5H5V\
-4H6V-1H5V0H1z"],t:[6,"M0 -7H1V-9H2V-10H3V-7H5V-5H3V-2H5V0H2V-1H1V-5H0z"],u:[8,"M4 0H1V-1H0V-8H2V-2H5V-8H7V0H5V-1H4z"],v:[8,"M2 -2H1V-3H0V-8H2V-4H3V-3H4V-4H5V-8H7V-3H6V-2H5V-1H4V0H\
3V-1H2z"],w:[11,"M1 -2H0V-8H2V-3H3V-2H4V-8H6V-2H7V-3H8V-8H10V-2H9V-1H8V0H6V-1H4V0H2V-1H1z"],x:[8,"M0 -3H1V-4H2V-5H1V-6H0V-8H2V-7H3V-6H4V-7H5V-8H7V-6H6V-5H5V-4H6V-3H7V0H5V-2H4V-3H3V\
-2H2V0H0z"],y:[7,"M0 0H1V-1H2V-2H1V-3H0V-8H2V-4H3V-3H4V-8H6V-2H5V-1H4V0H3V1H2V2H0z"],z:[8,"M0 -2H1V-3H2V-4H3V-5H4V-6H0V-8H7V-5H6V-4H5V-3H4V-2H7V0H0z"],"{":[5,"M2 1H1V-3H0V-5H1V-9H2\
V-10H4V-9H3V-5H2V-3H3V1H4V2H2z"],"|":[3,"M0 -10H2V2H0z"],"}":[5,"M1 1V-3H2V-5H1V-9H0V-10H2V-9H3V-5H4V-3H3V1H2V2H0V1z"],"~":[8,"M0 -6H1V-7H4V-6H6V-7H7V-4H6V-3H3V-4H1V-3H0z"]};var xn=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,""),kn=t=>ce[t]||ce["?"],On=10,vn=3,Dt=new Map,$n=t=>{if(Dt.has(t))return Dt.get(t);let[e,n]=kn(t),o=[],s=[],[i,V,f,H]=[0,0,
0,0];for(let[,a,r]of n.matchAll(/([MHVz])([^MHVz]*)/g)){let l=r.trim().split(/[ ,]+/).map(Number);if(a==="M")[i,V,f,H]=[l[0],l[1],l[0],l[1]];else if(a==="H")i=l[0];else{let h=a==="\
V"?l[0]:H;h!==V&&o.push([i,Math.min(V,h),Math.max(V,h)]),V=h,a==="z"&&(i=f)}}for(let a=-On-2;a<vn;a++)for(let r=-1;r<=e;r++)o.filter(([l,h,d])=>l<=r&&h<=a&&d>a).length%2&&s.push([r,
a]);return Dt.set(t,{wide:e,out:s}),Dt.get(t)};function Ao(t){let e=0,n=[];for(let o of[...xn(t)].map($n)){for(let[s,i]of o.out)n.push([e+s,i]);e+=o.wide}return{wide:e,dots:n}}async function he({w:t,h:e,data:n},o){let s=1+t*o*3,i=new Uint8Array(s*e*o),V=new DataView(new ArrayBuffer(13));for(let H=0;H<e;H++){let a=H*o*s;for(let r=0;r<t*o;r++){let l=(H*t+(r/
o|0))*4;i.set(n.subarray(l,l+3),a+1+r*3)}for(let r=1;r<o;r++)i[a+r*s]=2}V.setUint32(0,t*o),V.setUint32(4,e*o),V.setUint8(8,8),V.setUint8(9,2);let f=[new Uint8Array([137,80,78,71,13,
10,26,10]),Et("IHDR",new Uint8Array(V.buffer)),Et("IDAT",await ke(i)),Et("IEND",new Uint8Array)];return Ho(Oe(f))}function Eo(t,e,n,o){let s=Math.min(t.W,t.body.w+n),i=Math.min(t.H,t.body.h+n),V=Math.max(0,Math.min(t.W-s,Math.round(t.feet.x-s/2))),f=Math.max(0,t.feet.y+2-i);if(o){let[a,r]=[V+s,
f+i];e.forEach((l,h)=>{if(!l)return;let d=h%t.W,c=Math.floor(h/t.W);[V,a,f,r]=[Math.min(V,d),Math.max(a,d+1),Math.min(f,c),Math.max(r,c+1)]}),[s,i]=[a-V,r-f]}let H=[];for(let a=0;a<
i;a++)for(let r=0;r<s;r++)H.push(e[(a+f)*t.W+r+V]);return{w:s,h:i,px:H}}var No=({w:t,h:e,px:n})=>{let o=_.createElement("canvas");return Nt(o,t,e,n),{w:t,h:e,px:o.px}};function To({
w:t,h:e,px:n}){let o=t,s=0,i=e,V=0;if(n.forEach((H,a)=>{if(!(H>>>24))return;let r=a%t,l=a/t|0;[o,s,i,V]=[Math.min(o,r),Math.max(s,r+1),Math.min(i,l),Math.max(V,l+1)]}),s<=o)return{
w:t,h:e,px:n};let f=new Uint32Array((s-o)*(V-i));for(let H=i;H<V;H++)for(let a=o;a<s;a++)f[(H-i)*(s-o)+a-o]=n[H*t+a];return{w:s-o,h:V-i,px:f}}function Ut(t){let{w:e,h:n,px:o}=To(No(
t)),s=[];for(let[i,V,f,H,a]of xt(o,e,n)){let r=St(a);s[s.length-1]?.colour!==r&&s.push({colour:r,box:"",line:"",at:null,on:null});let l=s[s.length-1],h=(d,c,p)=>d?`m${c-d[0]}${p<d[1]?
"":" "}${p-d[1]}`:null;H-V===1?(l.line+=`${h(l.on,i,V)||`M${i} ${V}.5`}h${f-i}`,l.on=[f,V]):(l.box+=`${h(l.at,i,V)||`M${i} ${V}`}h${f-i}v${H-V}h${i-f}z`,l.at=[i,V])}return[e,n,s.map(
({colour:i,box:V,line:f})=>(V?`<path fill='${i}' d='${V}'/>`:"")+(f?`<path stroke='${i}' d='${f}'/>`:"")).join("")]}var Sn={wear:(t,e,n)=>Ut(Eo(t,ro(t,e,n),20,!0)),thing:(t,e)=>Ut(
t.thing(e,0)),play:(t,e,n)=>Ut(Eo(t,t.draw(e,Math.floor(t.total(e)*.55),{...t.dress(n,t.colours[0]?.id),solo:1}),14)),badge:(t,e,n)=>Ut(t.badge(e,n!=="none"&&n))};async function Ro(t,e){
if(t.startsWith("board ")){let H=To(No(po(e,t.slice(6),Ao)));return[H.w,H.h,await he({w:H.w,h:H.h,data:new Uint8Array(Uint32Array.from(H.px).buffer)},2)]}let[,n,o,s,i]=t.split(" "),
V=new Date,f=io(n,+o,+s,{season:Je(V),dark:V.getHours()<7||V.getHours()>=18});if(i){let H=(f.w>>1)-no("seal")[0],a=f.h-34;for(let[r,l,h,d]of Rt("seal")){let c=[1,3,5].map(p=>parseInt(
d.slice(p,p+2),16));for(let p=0;p<4*h;p++)f.data.set(c,((a+2*l+(p&1))*f.w+H+2*r+(p>>1))*4)}}return[+o,+s,await he(f,2)]}function Io(t,e){let[n,o,...s]=e.split(" "),i=t.find(V=>V.id===
o);try{return Sn[n](i,...s)}catch{return[1,1,""]}}import{createBook as Ln}from"./album.js";import jn,{clock as An}from"./pack-cobble.js";import En,{clock as Nn}from"./pack-rollo.js";import Tn from"./pack-bruno.js";import Rn from"./pack-gus.js";import In from"./pack-moby.js";
import _n from"./pack-brick.js";import Bn from"./pack-nimbo.js";import Cn from"./pack-nook.js";import Dn from"./pack-noodle.js";An(C);Nn(C);var kt=[jn,En,Tn,Rn,In,_n,Bn,Cn,Dn];for(let t of kt)
t.colours||=[],t.achievements=ve(t),t.badge=(e,n)=>Xe(t.id,e,n),ao(t);var Un=(t,e)=>{if(typeof e=="function")throw new TypeError("no name");return e};var Ot=new Map,Pn={cobble:["marshmallow"],moby:["shower","ponder","rush","proud","sulk","shaken"]},E={every:1,together:1,owed:!1};function _o(t){let e=null,n=0,o=l=>"cycles"in l&&!l.
steady,s=new Map([[t.moves?.fly?.id,12],[t.moves?.walk?.id,24],[t.states?.idle?.[0],24],[t.hang?.states?.idle?.[0],24]]),i=(l,h)=>o(h)&&e?.id===l&&performance.now()<n&&(E.owed=!0),
V=(l,h,d)=>{let c=performance.now(),p=H(l,h,d),u=performance.now();return o(d)&&(n=u+(u-c)*(2*E.together-1)),p},f=(l,h,d)=>(o(h)&&(e={id:l,px:d}),d),{draw:H}=t,a=new Map,r=l=>{let h=a.
get(l);return h||a.set(l,h={into:t.intro(l),out:t.outro(l),loop:Pn[t.id]?.includes(l)?0:t.total(l,2)-t.total(l,1)}),h};return{...t,exact:H,draw(l,h,d={}){if(d.from||!t.anims[l])return i(
l,d)?e.px:f(l,d,V(l,h,d));let{into:c,out:p,loop:u}=r(l),{cycles:M,...y}=d,g=t.total(l,M||1)-p,O=u>0&&h>=c+u&&h<g-u,z=O?c+u+(h-c)%u:h,w=o(d)?E.every:!d.steady&&s.get(l)||1,k=z-z%w,A;
try{A=`${t.id} ${l} ${k} ${O?"":M} ${JSON.stringify(y,Un)}`}catch{return f(l,d,V(l,h,d))}let $=Ot.get(A);if($)Ot.delete(A);else{if(i(l,d))return e.px;$=V(l,h-(z-k),d)}return Ot.set(
A,$),Ot.size>700&&Ot.delete(Ot.keys().next().value),f(l,d,$)}}}var pe="claude-pixel-mascots",m=null,Fn=null,j={},N={w:7.15,h:16},Mt=!0,de=0,ue="",pt=null,Bo=0,vt=null,wt=t=>{$t=0,pt={...pt,...t,kept:t.kept||pt?.kept?{...pt?.kept,...t.kept}:void 0}},
Jn="https://github.com/DumiFlex/pixel-mascots/releases",Co="",I={moment:0,ask:0,state:""},gt=[],Zo=(t,e)=>Math.abs(t.left-e.left)<12&&Math.abs(t.right-e.right)<24;function Gn(t){let e=new Map;
for(let n of gt)if(n.kind==="chat"){for(let o of t)if(Zo(n,o)){let s=Math.round((o.top-n.top)/4)*4;e.set(s,(e.get(s)||0)+1)}}return[...e].sort((n,o)=>o[1]-n[1]||Math.abs(n[0])-Math.
abs(o[0]))[0]?.[0]||0}var Do=(t,e,n=0)=>{let o=i=>Math.abs(i.top+n-e.top),s=gt.filter(i=>!i.used&&i.kind===t&&(t==="box"||Zo(i,e)&&o(i)<24)).sort((i,V)=>o(i)-o(V))[0];return s||(s=
{kind:t,get isConnected(){return this.used},contains:i=>i===s,checkVisibility:()=>!0,getBoundingClientRect:()=>s,getClientRects:()=>s.used?[s]:[],matches:()=>!1,closest:()=>null},gt.
push(s)),Object.assign(s,e,{kind:t,used:!0,width:e.right-e.left,height:e.bottom-e.top})},Ft=[],Uo="";function Wn(t,e,n){let o=V=>Math.round(V*10)/10,s=[e,n,...t.slice(0,10).map(V=>[
V.kind[0],V.x,V.y,V.columns,V.rows].map(f=>f.toFixed?o(f):f).join(" "))],i=JSON.stringify(s);i!==Uo&&(Uo=i,Ft.push([Math.round(performance.now()),...s]),Ft.length>24&&Ft.shift())}var Po=110,
Jt=null,Lo="",me=0,Kn=350;function Yn(t,e,n,o){let s=t.filter(a=>a.kind==="interface"&&a.y<.5&&a.rows>n-1&&a.columns<e*.6),i=s.find(a=>a.x<.5),V=s.find(a=>a.x+a.columns>e-.5),f=((i?
i.x+i.columns:0)-(V?e-V.x:0))/(i&&V?2:1),H=Math.abs(f)<.6?"":`${e} ${f.toFixed(1)}`;H!==Lo&&(Lo=H,me=o),!(!H||o-me<Kn)&&(me=o,wt({shift:f,at:e}))}function Xn(t,e,n){for(let H of gt)
H.used=!1;let o=t.map(H=>({kind:H.kind,left:H.x*N.w,top:H.y*N.h,right:(H.x+H.columns)*N.w,bottom:(H.y+H.rows)*N.h}));T.length=0;let s=o.filter(H=>H.kind==="interface"),i=H=>!s.some(
a=>a.bottom>H.top-Po&&a.top<H.top&&a.left<H.right&&a.right>H.left),V=o.filter(H=>H.kind==="conversation"),f=Gn(V);for(let H of V)H.right-H.left<60||H.top<Po||H.top>n-36||!i(H)||V.some(
a=>a!==H&&a.bottom<=H.top+2&&a.bottom>H.top-N.h*1.2&&a.left<H.right&&a.right>H.left)||T.push(Do("chat",H,f));Jt&&T.push(Do("box",{left:Math.max(0,e/2+Jt[0]*N.w),right:Math.min(e,e/
2+Jt[1]*N.w),top:n,bottom:n+40}));for(let H=gt.length-1;H>=0;H--)gt[H].used||gt.splice(H,1)}function ze(t){return mt=t.slice(1),t.slice(0,1)}var qn=()=>!!m&&!m.settings.on&&!m.world?.
raf&&!mt.length;function Qn(t){let e={...j.kept},n=e.settings?.pets||[];n.length>1&&(e.settings={...e.settings,pets:ze(n)}),e.settings?.places?.includes("floor")&&(e.settings={...e.
settings,places:["box",...e.settings.places.filter(o=>o!=="floor")]});for(let o of["save","settings"])e?.[o]&&W.setItem(`${pe}.${o}`,JSON.stringify(e[o]));J(2),m=ne({packs:kt.map(_o),
key:pe,t:x,starter:!j.all,snail:{runsOn:120},still:()=>t.isMotionReduced,onOpen:()=>{},onPanel:(o,s)=>(wt({panel:[o,s||"care"]}),!0),quakes:()=>null,naps:()=>!1,glides:!1,places:[{
id:"box",elements:()=>T.filter(o=>o.kind==="box")},{id:"floor"},{id:"chat",high:!0,elements:()=>T.filter(o=>o.kind==="chat")}],defaults:{places:["box","chat"],size:"medium",...j.defaults}}),
G.onWrite=(o,s)=>{if(Mt=!0,mt.length)return;let i=o.slice(pe.length+1),V=JSON.parse(s);wt({kept:{[i]:V}})};for(let[o]of j.moments||[])I.moment=Math.max(I.moment,o);for(let[o]of j.asks||
[])I.ask=Math.max(I.ask,o);I.news=j.news?.[0]||0,I.typed=j.typed||0,Fn=m.mount(R),m.world?.sounds.touch(),m.version=j.version,m.asks="GitHub",m.subscribe(()=>Mt=!0),vt=Ln({store:m,
t:x,changed:()=>Mt=!0,wake:()=>$t=0})}var Zn={feed:(t,e)=>m.pet(t)?.feed(e),trick:t=>m.pet(t)?.trick(),secret:(t,e)=>m.pet(t)?.secret(e),fetch:t=>m.pet(t)?.fetch(),act:(t,e)=>m.pet(
t)?.special(e),ball:t=>m.world.ball(m.pet(t)),scene:(t,e)=>m.world.together.start(t,m.pet(e)),hello:t=>m.hello(t),home:()=>m.goHome(),set:t=>t.on?m.set({on:!0,pets:ze(m.settings.pets)}):
m.set(t),choose:t=>m.choose(t),mute:(t,e,n)=>m.mute(t,e,n),buy:(t,e,n)=>m.buy(t,e,n),put:(t,e)=>m.putOn(t,e),colour:(t,e)=>m.colour(t,e),restart:t=>m.restart(t==="all"?void 0:t),reset:()=>m.
reset(),dismiss:()=>m.dismiss(),thank:()=>m.thank(),book:(...t)=>vt.ask(...t)},ts=3e3,Fo=0;function es(t){if(mt.length)return;let[e,{save:n,settings:o}={}]=j.news||[0];if(e>(I.news||
0)){if(I.news=e,o&&m.receive("settings",o.on&&!m.settings.on?{...o,pets:ze(o.pets)}:o),n){m.receive("save",n),vt.stand.refresh();let s=JSON.parse(JSON.stringify(m.save));Jo(s)!==Jo(
n)&&wt({kept:{save:s}})}Mt=!0}t-Fo<ts||(Fo=t,wt({again:!0}))}var Jo=t=>JSON.stringify(t,(e,n)=>n&&typeof n=="object"&&!Array.isArray(n)?Object.fromEntries(Object.entries(n).sort(([
o],[s])=>o<s?-1:1)):n);function os(){let{state:t,moments:e=[],asks:n=[]}=j,o=JSON.stringify(t||null);t&&o!==I.state&&(JSON.parse(I.state||"{}").state==="idle"&&(m.world.touched=performance.
now()),I.state=o,m.world.onState(t)),j.typed>I.typed&&m.world.types("box"),I.typed=j.typed||0;let s=j.newer?.version||"";s!==Co&&(Co=s,m.offer(s?{version:s,notes:Jn}:null));for(let[
i,V]of e)i>I.moment&&(I.moment=i,m.world.onMoment(V));for(let[i,V,...f]of n)i>I.ask&&(I.ask=i,Zn[V]?.(...f),Mt=!0)}var Me=new Map,we=!1;function ns(t){let e=(j.wants||[]).filter(i=>!(t-
Me.get(i)<1e3));if(!e.length||pt)return;let n={},o=performance.now(),s=0;for(let i of e){if(/^(land|board) /.test(i)){if(we||s)continue;we=!0,Me.set(i,t),Ro(i,kt).then(f=>wt({pictures:{
...pt?.pictures,[i]:f}})).catch(()=>{}).finally(()=>we=!1);continue}let V=Io(kt,i);if(s+=V[2].length,n[i]=V,Me.set(i,t),s>4e4||performance.now()-o>12)break}s&&wt({pictures:n})}var ss=Yt.
prototype.step;Yt.prototype.step=function(...t){return this.id?ss.apply(this,t):0};Object.defineProperty(qe.prototype,"peak",{get(){let{W:t,feet:e}=this.pack,n=this.player.pic,o=Math.
round(e.y-this.high/this.cell);if(!n)return 0;for(let s=Math.max(0,o-18);s<o;s++){let i=0;for(let V=Math.round(t*.1);V<t*.9;V++)n[s*t+V]&&i++;if(i>1)return(o-s)*this.cell}return 0}});
var S={n:0,drawn:0,step:0,draw:0,worst:0,size:0,t0:0},be=new Map,jt=[],tn=0,Go=0,Pt=0,Wt=[],ye="",At=0,Wo=0,Ko=-1/0,ge=3e3,mt=[],Gt=0,X=1,rs=0,bt=16,Lt=0,Yo=0,$t=0;function is(t){if(t-
Gt<1500)return;let e=o=>At/(16.7*o),n=[X,E.every].join();e(X)>.4||bt>24?(E.every<2?E.every++:X<3?X++:E.every<3&&E.every++,n!==[X,E.every].join()&&t-Ko<5e3&&(ge=Math.min(6e4,ge*2))):
bt<19&&t-Gt>ge&&(X>1&&e(X-1)<.35?X--:E.every>1&&e(X)<.25&&E.every--,n!==[X,E.every].join()&&(Ko=t)),n!==[X,E.every].join()&&(Gt=t,bt=16)}var Xo="",qo=({beneath:t=[],columns:e,rows:n})=>[
e,n,...t.flatMap(o=>[o.x,o.y,o.columns,o.rows])].join();function Hs(t){let e=performance.now(),{columns:n,rows:o}=t;if(Lt&&e-Lt<200&&(bt+=(e-Lt-bt)*.05),Lt=e,++rs%X||!n||!o||!j.surface||
e<Yo||e<$t&&qo(t)===Xo)return;if(Object.assign(R.style,{width:n*N.w+"px",height:o*N.h+"px"}),Yn(t.beneath||[],n,o,e),Wn(t.beneath||[],n,o),Xn(t.beneath||[],n*N.w,o*N.h),!m){Qn(t);return}
E.together=Math.max(1,m.world?.pets.length||1),_.focused=t.isWindowFocused;for(let r of m.world?.pets||[])r.held&&(r.y=Math.max(r.y,Math.min(r.high*1.15+8*r.cell,o*N.h)),r.x=Math.max(
r.half*1.4+15,Math.min(n*N.w-(r.half*1.4+15),r.x)));if(os(),vt.hear(j.mail||{},e),es(e),E.owed=!1,P(),mt.length){let[r]=mt.splice(0,1);m.set({pets:[...m.settings.pets,r]})}j.focus!==
ue&&(ue=j.focus,Mt=!0,de=0),Mt&&e-de>500&&(Mt=!1,de=e,wt({menu:{...wo(m,ue),book:vt.stand.menu}}));let s=performance.now(),i=bo(s),V=`${zo(i,8)} ${n} ${o}`;if(n!==Go&&(Go=n,Pt=ye?E.
every+1:0),Pt)Pt--;else if(V!==ye){ye=V;let r=xo(t.elements,N,i),l=jt;jt=ko(r,be.size),tn=n,jt.forEach((h,d)=>{(h.length||l[d]?.length)&&(Wt[d]=(Wt[d]||0)+1)}),S.drawn++,S.size=Math.
max(S.size,r.reduce((h,d)=>h+d.size,0))}let f=performance.now();Yo=f+(f-e)/2,Xo=qo(t);let H=m.world;if($t=H&&!E.owed&&!Pt&&!mt.length&&!Mt&&!pt?Math.min(H.last+Ye(H,H.last),U()):0,
At+=(f-e-At)*.03,mt.length||!Wo?(mt.length||(Wo=f),Gt=f,At=0,bt=16):is(f),S.n++,S.step+=s-e,S.draw+=f-s,S.worst=Math.max(S.worst,f-e),e-S.t0>5e3&&(S.t0&&wt({facts:{ticks:S.n/(e-S.t0)*
1e3,drawn:S.drawn/(e-S.t0)*1e3,step:S.step/S.n,draw:S.draw/S.n,worst:S.worst,every:E.every,pace:X,late:bt,took:At,size:S.size,sound:m.settings.sound&&m.settings.volume,speakers:m.world?.
sounds.out?.state||"none",sheets:jt.map(r=>r.length),columns:n,rows:o,who:(m.world?.pets||[]).map(r=>[r.pack.id,Math.round(r.x),Math.round(r.y),r.on,r.status,r.busy,r.player.id]),typed:Math.
round(e-m.world?.company.last),lately:Ft}}),Object.assign(S,{n:0,drawn:0,step:0,draw:0,worst:0,size:0,t0:e})),ns(e),e-Bo<30)return;let a=!pt&&vt.next(e);(pt||a)&&(Bo=e,t.post(JSON.
parse(JSON.stringify(pt||{mail:a}))),pt=null)}var as=(t,e)=>{(Wt[e]||0)!==(t.state||0)&&t.setState(Wt[e])},Vs=(t,e)=>{let n=!1,o=null,s=()=>{o?.(),o=t.every(n?250:16,()=>{e(),qn()!==
n&&(n=!n,s())})};s()},Qo=new WeakMap;function ls({width:t},e){if(!Qo.has(e)){let n=0,o=e.every(100,()=>{let{columns:s}=e;!s&&++n<10||(e.post({wide:s?t/(s+.5):null}),o())});Qo.set(e,
o)}return e.elements.Box({width:"100%",height:"100%"})}function fs(t){let e=(t.beneath||[]).filter(n=>n.kind==="interface"&&n.columns>t.columns*.3);return e.length&&(Jt=[Math.min(...e.
map(n=>n.x)),Math.max(...e.map(n=>n.x+n.columns))].map(n=>n-t.columns/2)),t.elements.Box({width:"100%",height:"100%"})}function cs(t,e){if(t?.edge)return fs(e);if(t?.ruler)return ls(
t.ruler,e);if(t?.actor)return So(t.actor,e,kt);let{sheet:n=0}=t||{},{columns:o,rows:s}=e,{Box:i}=e.elements;return n||(t!==j&&($t=0),j=t||{},N=j.cell||N,Object.assign(F,N,{most:Math.
max(10,Math.min(34,Math.floor(o*.5)))})),be.get(n)!==e&&(be.set(n,e),Vs(e,()=>{n||Hs(e),as(e,n)}),e.onPointer(V=>{if(!m)return;$t=0;let f=(V.fine?.x??V.x+.5)*N.w,H=(V.fine?.y??V.y+
.5)*N.h,a={down:"down",up:"up",move:"move"}[V.type];a?Y(a,f,H,V.button==="right"?2:V.button==="middle"?1:0):V.type==="leave"&&L("pointerout",{relatedTarget:null,pointerType:"mouse"})})),
i({width:"100%",height:"100%",justifyContent:"center",children:[i({width:tn||o||"100%",height:s||"100%",flexShrink:0,children:jt[n]||[]})]})}export{cs as default,Fn as stop};
