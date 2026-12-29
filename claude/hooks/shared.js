/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
import{$ as Uk,A as ut,D as it,E as kt,F as wt,H as nt,J as ft,N as Ie,P as Fk,R as zk,V as ii,W as le,X as Re,Y as Cl,Z as $s,_ as Nl,aa as Kk,c as $k,d as Lk,ha as Vk,l as V,m as rt,
n as at,o as ht,p as ct,q as lt,t as ot,u as st}from"./scenes.js";var pp={cobble:["campfire","marshmallow","tale"],moby:["full","load","over","ponder","proud","rush","scribe","shaken","shower","snore","sulk","teach"]},yp={noodle:"bandana bell tic\
ket wires scarf locket hearts chick bat noise node court".split(" "),cobble:["flowers","none","moss","clay","disco","quartz","cauldron","potion"],bruno:["goldbow","butterfly"],gus:[
"glitter","peacock","hen","tree"],moby:["scarf","monocle","firework","cupid","meadow","balloons"],brick:"lights rocket hearts nest squirrel candle clock flowerbox castle telly chim\
ney robot court".split(" "),nimbo:"propeller dish bulb goblin antlers frog chicks owl ghost lantern gale thunder".split(" "),nook:"vane aerial cat washing stuck wreath lovebirds st\
ork ears swallows witch stand birdhouse rabbit treehouse haunted gingerbread arcade fridge caped".split(" ")},Qk=["outfit","hat","neck","suit","face"],mp=[...Qk,"colour","lava","di\
r","flip","shadow","laid"],gp=["gaze","lx","ly","settled"],bp=(e,t)=>Object.keys(t).every(a=>mp.includes(a)||t.settled&&gp.includes(a)||t[a]===void 0||t[a]===null||t[a]===!1)&&!Qk.
some(a=>t[a]&&`${t[a]}`.split("+").some(i=>i.includes(":")||yp[e.id]?.includes(i)))&&!`${t.colour||""}`.includes(":");function xp(e,t,a,i=1){if(pp[e.id]?.includes(t))return;let o=e.
intro(t),s=e.total(t,2)-e.total(t,1);if(!(!(s>0)||a<o+s||a>=e.total(t,i)-e.outro(t)-s))return o+s+(a-o)%s}var Tl=e=>{if(e===null||["string","number","boolean","undefined"].includes(
typeof e))return typeof e=="string"?JSON.stringify(e):`${e}`;if(Array.isArray(e)){let a=e.map(Tl);return a.includes("")?"":`[${a}]`}if(typeof e!="object"||Object.getPrototypeOf(e)!==
Object.prototype)return"";let t="{";for(let a in e){if(e[a]===void 0)continue;let i=Tl(e[a]);if(!i)return"";t+=`${a}:${i},`}return t+"}"},Mp=e=>{let t={asked:!1},a=[];return e.forEach(
(i,o)=>Object.defineProperty(a,o,{enumerable:!0,get:()=>(t.asked=!0,i)})),[t,a]},Ls=class{constructor(t,a,i,o,s,n,r){Object.assign(this,{w:t,h:a,x:i,y:o,wide:s,inks:n,dots:r})}get bytes(){
return 120+this.dots.length+this.inks.length*4}fill(t){let{w:a,x:i,y:o,wide:s,inks:n,dots:r}=this;for(let h=0,c=o*a+i;h<r.length;c+=a)for(let l=0;l<s;l++,h++)t[c+l]=n[r[h]]}like(t){
let a=(i,o)=>i.length===o.length&&i.every((s,n)=>s===o[n]);return this.w===t.w&&this.h===t.h&&this.x===t.x&&this.y===t.y&&this.wide===t.wide&&a(this.inks,t.inks)&&a(this.dots,t.dots)}};
function vp(e,t,a,i){let o=t,s=-1,n=a,r=-1;for(let f=0,u=0;f<a;f++)for(let d=0;d<t;d++,u++)e[u]&&(d<o&&(o=d),d>s&&(s=d),f<n&&(n=f),r=f);if(s<0)return new Ls(t,a,0,0,0,Uint32Array.of(
0),new Uint8Array);let h=s-o+1,c=new Uint8Array(h*(r-n+1)),l=[0],k=new Map;for(let f=n,u=0;f<=r;f++)for(let d=o;d<=s;d++,u++){let w=e[f*t+d];if(!w)continue;let p=k.get(w);if(p===void 0){
if(l.length>255)return null;k.set(w,p=l.length),l.push(i(w))}c[u]=p}return new Ls(t,a,o,n,h,Uint32Array.from(l),c)}var Xk=e=>e instanceof Ls,nr=Symbol("it depends on the room"),rr=class{constructor(t,a=6e6){
Object.assign(this,{ink:t,most:a,bytes:0,named:new Map,alike:new Map,ids:new WeakMap,count:0})}clear(){this.named.clear(),this.alike.clear(),this.bytes=0}name(t,a,i,o){let{cycles:s,
room:n,from:r,mix:h,...c}=o;if(r||!t.anims[a])return"";let l=Tl(c),k=l&&bp(t,c)?xp(t,a,i,s):void 0;if(!l)return"";let f=this.ids.get(t);return f||this.ids.set(t,f=++this.count),`${f}\
 ${a} ${k??`${i}!`} ${s} ${l}`}get(t,a,i,o){let s=!o.settled&&(o.gaze||o.lx!==void 0)||t.custom?"":this.name(t,a,i,o);if(!s)return{drawn:t.draw(a,i,o)};let n=this.find(s);if(n===nr&&
(n=this.find(s+=` ${o.room}`)),n)return{kept:n};let[r,h]=o.room?Mp(o.room):[],c=t.draw(a,i,h?{...o,room:h}:o);return r?.asked&&!s.endsWith(` ${o.room}`)&&(this.put(s,nr),s+=` ${o.room}`),
{drawn:c,kept:this.put(s,vp(c,t.W,t.H,this.ink))}}find(t){let a=this.named.get(t);if(a)return this.named.delete(t),this.named.set(t,a),a}put(t,a){if(a){if(a!==nr){let i=a.x*31+a.y;
for(let s=0;s<a.dots.length;s++)i=Math.imul(i,31)+a.dots[s]|0;let o=this.alike.get(i);o?.like(a)?a=o:(a.sum=i,a.names=0,this.alike.set(i,a),this.bytes+=a.bytes),a.names++}for(this.
named.set(t,a),this.bytes+=t.length+120;this.bytes>this.most&&this.named.size>1;){let[i,o]=this.named.entries().next().value;this.named.delete(i),this.bytes-=i.length+120,!(o===nr||
--o.names)&&(this.bytes-=o.bytes,this.alike.get(o.sum)===o&&this.alike.delete(o.sum))}return a}}};var za=new Promise(()=>{});var I=()=>performance.now(),Il=864e5,N=(e,t,a)=>e+(t-e)*a,Q=e=>e*e*(3-2*e),q=e=>4*e*(1-e),lr=(e,t)=>{if(!e?.beats)return 0;let a=(t-e.at)/1e3;for(let[i,o,s]of e.beats)if(a>=i&&a<i+
o)return s;return 0},ko=(e,t,a,i=1/0,o=.92)=>{let s=e.reduce((h,c,l)=>h+(l?c.half+e[l-1].half:0),0)*o,n=s>i?Math.max(0,i/s):1,r=new Map;return e.forEach((h,c)=>{c&&(t+=a*(h.half+e[c-
1].half)*o*n),r.set(h,t)}),r},Ft=(e,t,a)=>{let i=it.createElement(e);return i.className=t,e==="button"&&(i.type="button"),a?.append(i),i},Zk=1,Di=()=>{let e=wt;return e>0?Zk=e:Zk},
zt=e=>{let t=Di();return Math.round(e*t)/t},Jk={small:1,medium:1.5,large:2,huge:3};function hr(e){if(e==="compact")return(hr("small")+hr("medium"))/2;let t=Di(),a=0;for(let i in Jk)
if(a=Math.max(a+1,Math.round(Jk[i]*t)),i===e)break;return a/t}var cr=(e,t=1)=>{let a=Di();return t===1?e:Math.max(1,Math.round(e*t*a))/a};function Gi({left:e,wide:t,side:a,edge:i,flip:o,
low:s=0}){if(!a)return s?`inset(-40px -40px ${s}px)`:"";let n=Math.max(0,a>0?e+t-i:i-e),r=a>0!=!!o;return`inset(-40px ${r?n:-40}px ${s}px ${r?-40:n}px)`}var Fs=(e,t)=>{let a=e?e.indexOf(
t):-1;a>=0&&e.splice(a,1)},kr=e=>e?.own||e;var qk=new Map,tf=e=>{let t=qk.get(e);if(t===void 0){let a=e.length<6?"#"+[...e.slice(1)].map(o=>o+o).join(""):e,i=o=>parseInt(a.slice(o,o+2)||"ff",16);qk.set(e,t=(i(7)<<24|i(5)<<16|
i(3)<<8|i(1))>>>0)}return t},ef=new rr(tf),Hi=new WeakMap,yb=e=>Hi.get(e);function re(e,t,a,i){if(e.show)return Hi.set(e,{w:t,h:a,px:i,n:1}),e.show(t,a,i);let o=Hi.get(e)?.n||1,s=t*
o;Hi.set(e,{w:t,h:a,px:i,n:o}),(e.width!==s||e.height!==a*o)&&(e.width=s,e.height=a*o);let n=e.getContext("2d"),r=n.createImageData(s,a*o),h=new Uint32Array(r.data.buffer),c=o===1?
h:new Uint32Array(t*a);if(Xk(i))i.fill(c);else for(let l=0;l<c.length;l++)c[l]=i[l]?tf(i[l]):0;if(o>1)for(let l=0,k=0;l<a;l++){let f=l*s*o;for(let u=0;u<t;u++,k++)c[k]&&h.fill(c[k],
f+u*o,f+u*o+o);for(let u=1;u<o;u++)h.copyWithin(f+u*s,f,f+s)}n.putImageData(r,0,0)}function Op(e,t){let a=Hi.get(e),i=t*Di();if(!a||!(i>0)||e.show)return;let o=Math.abs(i-Math.round(
i))<.01,s=o||i<1?1:Math.abs(i*2-Math.round(i*2))<.02?Math.round(i*2):Math.ceil(i)*2;e.style.imageRendering=o?"":"auto",s!==a.n&&(a.n=s,re(e,a.w,a.h,a.px))}function af(e){for(let t of e.
getElementsByTagName("canvas")){let a=Hi.get(t);a&&Op(t,parseFloat(t.style.width)/a.w)}}var _p=5,Wp=1e6,zo=class{constructor(t,a,i=()=>!1){Object.assign(this,{pack:t,canvas:a,holds:i,
dress:{},id:"",opts:{},cycles:0,rate:1,f:-1,t0:0,mix:1,pic:null,from:null,done:null}),a.addEventListener?.("contextrestored",()=>{Hi.delete(a),this.redraw=!0})}get still(){return this.
holds()}get pic(){return this.picture||=this.shown&&this.pack.draw(...this.shown)}set pic(t){this.picture=t,this.shown=null}play(t,{cycles:a=1,rate:i=1,skip:o=!1,on:s=!1,stay:n=null,
at:r=0,...h}={},c=performance.now()){return this.settle(!1),this.pack.anims[t]||(t=this.pack.states.idle[0]),this.from=this.pic,this.mix=this.pic&&!this.still?0:1,o&&(h.lying=!0),Object.
assign(this,{id:t,opts:h,on:s,stay:n,rate:i,cycles:a||Wp,f:r-1,t0:c-(o?this.pack.intro(t):r)/this.pack.fps(t)/i*1e3}),this.begun?.(),new Promise(l=>{this.done=l})}go(t,a=performance.
now()){this.stay=null,t!==void 0&&(this.f=t-1,this.t0=a-t/this.pack.fps(this.id)/this.rate*1e3,this.redraw=!0)}forget(){this.pic=this.from=null,this.mix=1}pace(t,a=performance.now()){
t===this.rate||!this.id||(this.t0=a-(a-this.t0)*this.rate/t,this.rate=t)}settle(t){let a=this.done;this.done=null,a?.(t)}get length(){return this.pack.total(this.id,this.cycles)-(this.
on?this.pack.outro(this.id):0)}finish(t=2,a=performance.now()){if(!this.id||this.opts.laid)return!1;let i=this.pack,[o,s,n=1/0]=i.hold?.(this.id)||[0,1/0],r=i.total(this.id)-i.intro(
this.id)-i.outro(this.id),h=i.intro(this.id)+(this.opts.lying?0:o),c=this.on?0:i.outro(this.id)+Math.max(0,r-s),l=Math.max(0,this.f),k=this.length-c;if(this.still||l>=k||this.opts.
undo||!c&&!i.undo)return!1;if(i.undo&&l<h)return this.opts={...this.opts,undo:!0},this.cycles=1,this.on=!1,this.stay=null,this.f=this.length-l-1,this.rate=Math.max(this.rate,t),this.
t0=a-(this.f+1)/i.fps(this.id)/this.rate*1e3,!0;if(!c)return!1;if(l-i.intro(this.id)>=n)return this.stay=null,this.cycles=Math.min(this.cycles,Math.floor((l-i.intro(this.id))/r)+1),
this.rate=Math.max(this.rate,t),this.t0=a-(l+1)/i.fps(this.id)/this.rate*1e3,!0;let f=Math.min(1,l/(h||c));return l>=(h||c)&&r>0&&(this.opts={...this.opts,cut:(l-i.intro(this.id))%
r}),this.cycles=1,this.stay=null,this.f=this.length-Math.max(1,Math.round(c*f))-1,this.rate=Math.max(this.rate,t),this.t0=a-(this.f+1)/i.fps(this.id)/this.rate*1e3,!0}step(t,a){let i=this.
pack.fps(this.id)*this.rate,o=Math.floor((t-this.t0)/1e3*i);if(this.stay&&o>=this.stay[1]){let[h,c]=this.stay,l=Math.ceil((o-c+1)/(c-h))*(c-h);this.t0+=l/i*1e3,this.f-=l,o-=l}let s=this.
says?.(t)||0;if(s!==this.open&&(this.redraw=!0),this.open=s,o<=this.f&&!this.redraw)return 0;this.redraw=!1;let n=this.f<0?1:Math.max(0,o-this.f),r=this.length;if(o>this.f&&this.heard?.(
this.f+1,Math.min(o,r-1)),this.open=this.says?.(t)||0,this.f=o,o>=r){let h=this.id;if(this.settle(!0),this.id!==h||this.f!==o)return 0}return this.draw(this.still?Math.min(r-1,this.
pack.intro(this.id)+(this.pack.states?.over?.includes(this.id)?this.up:20)):o<r?o:this.pack.anims[this.id].once||this.pack.outro(this.id)?r-1:o%r,a),n}get up(){let t=this.pack,a=this.
id;return Math.round((t.total(a)-t.intro(a)-t.outro(a))*.55)}draw(t,a){let i={...this.dress,...this.opts,...this.bare,...a,cycles:this.cycles};this.open&&(i.talk=this.open),this.mix<
1&&(this.mix=Math.min(1,this.mix+1/_p),i.from=this.from,i.mix=this.mix);let{W:o,H:s}=this.pack;if(this.canvas.show)return this.pic=this.pack.draw(this.id,t,i),this.shown=[this.id,t,
i],re(this.canvas,o,s,this.pic);let{drawn:n,kept:r}=ef.get(this.pack,this.id,t,i);this.pic=n,this.shown=[this.id,t,i],(!r||Hi.get(this.canvas)?.px!==r)&&re(this.canvas,o,s,r||n)}};var Ep=e=>!e.moves.length&&!e.held&&!e.air&&!e.scene&&!e.shake&&!e.side&&!e.leaving&&!e.turning&&!(e.heed&&!e.heed.steady)&&!(e.part&&e.part.open)&&e.busy!=="group"&&!(e.gaze&&(e.gaze.
k>.001||e.gaze.qk>.001||e.gaze.mid.k>.001));function Ap(e,t){return t-e.stirred>300&&!e.parting.size&&!e.littles.size&&!e.toy&&!e.spots?.moving&&!e.snailpost?.moving&&!e.water&&!e.
tag.on&&!e.together.dangers.size&&!e.together.ice.list.size&&e.things.all.every(a=>!a.by&&!a.vx&&!(a.alt>0))&&e.pets.every(Ep)}function of(e,t){if(!Ap(e,t))return 0;let a=t+100;for(let{
player:i}of e.pets){let o=1e3/(i.pack.fps(i.id)*i.rate),s=i.t0+(i.f+1)*o,n=Math.ceil(s/o-.01)*o;n-s>1&&(i.t0+=n-s),a=Math.min(a,i.redraw?t:Math.max(s,n))}return a-t>12?a-t:0}function sf(e){
if(typeof ResizeObserver>"u")return null;let t=()=>{e.stirred=performance.now(),e.wake()},a=c=>{e.layer.contains(c.target)||t()},i=c=>{c.buttons&&t()},o=new Set,s=new ResizeObserver(
c=>{let l=!1;for(let{target:k}of c)o.has(k)?l=!0:o.add(k);l&&(e.dozed&&e.step(performance.now()),t())}),n=[["scroll",t],["resize",t],["transitionrun",a],["animationstart",a],["poin\
termove",i]],r={passive:!0,capture:!0};for(let[c,l]of n)ot(c,l,r);let h=new Set;return{see(c){let l=new Set(c.filter(k=>k instanceof ut));for(let k of h)l.has(k)||(s.unobserve(k),o.
delete(k));for(let k of l)h.has(k)||s.observe(k);h=l},stop(){for(let[c,l]of n)st(c,l,r);s.disconnect()}}}var nf=["..kkkkk..",".khhhyyk.","khyyyyydk","khydydydk","khyyyyydk","kyydddydk","kyyyyyydk",".kyyyddk.","..kkkkk.."],Sp={k:"#6d3f17",h:"#fff1a8",y:"#ffd34d",d:"#d99526"},Uo=nf.length,
Ne={w:Uo,h:Uo,px:[...nf.join("")].map(e=>Sp[e]||null)},zs=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="-1 -1 ${Uo+
2} ${Uo+2}" shape-rendering="crispEdges">${Ne.px.map((e,t)=>e?`<path fill="${e}" d="M${t%Uo} ${Math.floor(t/Uo)}h1v1h-1z"/>`:"").join("")}</svg>`)}`;var Rp=["bronze","silver","gold"],rf={3:[3,10,25],5:[5,15,50],7:[7,14,30],10:[5,10,50],25:[5,25,100],50:[10,50,250],100:[25,100,500]},oi=[1,5,25],Bp=e=>[{id:"first-secret",name:"Fi\
rst secret",how:"Find one secret",when:{secrets:1}},{id:"half-secrets",name:"Halfway there",how:"Find half of the secrets",metal:"silver",when:{secrets:"half"}},{id:"all-secrets",name:"\
Nothing left to hide",how:"Find every secret",metal:"gold",when:{secrets:"all"}},{id:"fed-1",name:"First meal",how:"Give one snack",when:{count:"feed",of:1}},{id:"fed-50",name:"Goo\
d cook",how:"Give 50 snacks",when:{count:"feed",of:50}},{id:"menu",name:"Tried everything",how:"Give every kind of snack",when:{each:e.foods.filter(t=>!t.reward).map(t=>"feed:"+t.id)}},
{id:"things",name:"Show and tell",how:"Use every kind of thing you are given",when:{each:e.things.map(t=>"item:"+t.id)}},{id:"tap-100",name:"Tickle fight",how:"Click 100 times",when:{
count:"tap",of:100}},{id:"play-10",name:"Good throw",how:"Pass the ball 10 times",when:{count:"play",of:10}},{id:"wake-10",name:"Rude awakening",how:"Break off 10 naps",when:{count:"\
wake",of:10}},{id:"crew-5",name:"Full house",how:"See five little helpers at once",metal:"silver",when:{count:"crew",of:5}},{id:"answers-100",name:"Team work",how:"Finish 100 answe\
rs together",when:{count:"done",of:100}},{id:"party-5",name:"Party animal",how:"Be at 5 parties with the others",when:{count:"party",of:5}},{id:"friend",name:"Best friends",how:"Be\
come friends with one of the others",metal:"silver",when:{count:"friend",of:1}},{id:"stage",name:"Thank you, thank you",how:"Steal the show in somebody else's secret",steps:oi,when:{
count:"stage",of:1}},{id:"photo",name:"Everybody say cheese",how:"Be in 3 group photos",when:{count:"photo",of:3}},{id:"hidden",name:"Ready or not",how:"Be the last one found at hi\
de and seek",steps:oi,when:{count:"hidden",of:1}},{id:"goals",name:"Top scorer",how:"Score 5 goals",when:{count:"goals",of:5}},{id:"bowled",name:"Did not see it coming",how:"Get bo\
wled over by something big",steps:oi,when:{count:"bowled",of:1}},{id:"days-7",name:"Good company",how:"Meet on 7 days in a row",when:{days:7}},{id:"wardrobe",name:"Dressed for ever\
ything",how:"Try on every outfit that is there all year",metal:"gold",when:{each:e.wear.map(t=>"wear:"+t.id)}},{id:"coins",name:"Finders keepers",how:"Bring you 10 coins",metal:"si\
lver",steps:[10],when:{count:"coin",of:10}},{id:"grown",name:"All grown up",how:`Reach level ${Ks}`,metal:"gold",when:{level:"max"}},{id:"won",name:"Photo finish",how:"Win a race",
extra:!0,steps:oi,when:{count:"won",of:1}},{id:"saves",name:"Safe hands",how:"Save a shot at the goal",extra:!0,steps:oi,when:{count:"saves",of:1}},{id:"band",name:"Encore",how:"Pl\
ay in the band",extra:!0,steps:oi,when:{count:"band",of:1}},{id:"tower",name:"Top heavy",how:"Be part of a tower",extra:!0,steps:oi,when:{count:"tower",of:1}},{id:"heroes",name:"To\
 the rescue",how:"Be heroes together",extra:!0,steps:oi,when:{count:"heroes",of:1}},{id:"story",name:"One more page",how:"Listen to a story together",extra:!0,steps:oi,when:{count:"\
story",of:1}},{id:"campfire",name:"Round the fire",how:"Sit at the campfire with the others",extra:!0,steps:oi,when:{count:"campfire",of:1}}],_b=e=>{let t=e.wear.filter(a=>a.season||
a.reward||a.from?.made).map(a=>"wear:"+a.id);return[...Bp(e),...e.achievements||[]].map(a=>a.when.each?{...a,when:{...a.when,each:a.when.each.filter(i=>!t.includes(i))}}:a)},jp=e=>e.
secrets.filter(t=>!t.reward),Cp=(e,t,a)=>!a.reward||e.wear.some(i=>i.reward===a.reward&&`wear:${i.id}`in t.bought);function hf(e,t,a){let i=jp(e).length;if(a.count)return[Math.min(
t.n[a.count]||0,a.of),a.of];if(a.each)return[a.each.filter(o=>t.n[o]>0).length,a.each.length];if(a.secretsOf)return[a.secretsOf.filter(o=>t.secrets.includes(o)).length,a.secretsOf.
length];if(a.secrets){let o=a.secrets==="all"?i:a.secrets==="half"?Math.ceil(i/2):a.secrets;return[Math.min(t.secrets.filter(s=>!e.secrets.find(n=>n.id===s)?.reward).length,o),o]}if(a.
level){let o=a.level==="max"?Ks:a.level;return[Math.min(ka(t.xp),o),o]}return a.days?[Math.min(t.days,a.days),a.days]:[0,1]}function Us(e){let t=e.when.count?e.when.of:e.when.days;
return e.steps?e.steps:rf[t]&&!e.metal&&new RegExp(`(^|\\D)${t}(\\D|$)`).test(e.how)&&rf[t]||(t?[t]:[1])}var fr=e=>Math.max(0,Us(e).indexOf(e.when.count?e.when.of:e.when.days)),lf=(e,t)=>Us(
e).length>1?Rp[t-1]:e.metal||(e.when.level==="max"||e.when.secrets==="all"?"gold":e.when.each||e.when.secretsOf?"silver":"bronze"),Yl=(e,t)=>Math.max(t.medals?.[e.id]?.step||0,t.badges.
includes(e.id)?fr(e)+1:0);function cf(e,t,a){let i=Us(a);if(i.length>1){let n=a.when.count?t.n[a.when.count]||0:t.days;return i.filter(r=>n>=r).length}let[o,s]=hf(e,t,a.when);return o>=
s?1:0}function kf(e,t,a=new Date){let i=[];t.medals||={};for(let o of e.achievements){let s=Yl(o,t),n=Math.max(s,cf(e,t,o)),r=n>fr(o)&&!t.badges.includes(o.id);r&&t.badges.push(o.id),
n>s&&(t.medals[o.id]={step:n,at:ze(a)}),(n>s||r)&&i.push({...o,step:n,metal:lf(o,n),earns:r&&!o.extra})}return i}function ff(e,t,a){let i={};for(let o of t.achievements){let s=e?.[o.
id],n=Us(o).length;if(s&&Number.isInteger(s.step)&&s.step>0)i[o.id]={step:Math.min(s.step,n),at:/^\d{4}-\d\d-\d\d$/.test(s.at)?s.at:""};else if(!e&&n>1){let r=Math.max(cf(t,a,o),Yl(
o,a));r&&(i[o.id]={step:r,at:""}),r>fr(o)&&o.extra&&!a.badges.includes(o.id)&&a.badges.push(o.id)}}return i}var df=(e={},t={})=>Object.fromEntries([...new Set([...Object.keys(e),...Object.
keys(t)])].map(a=>{let[i,o]=[e[a],t[a]];return!i||!o?[a,i||o]:i.step!==o.step?[a,i.step>o.step?i:o]:[a,!o.at||i.at&&i.at<=o.at?i:o]})),uf=(e,t,a)=>Object.fromEntries(["name","hint",
"how"].filter(i=>a[i]).map(i=>[i,dr(a[i],e.name,t.name||e.name)])),Wb=(e,t)=>e.secrets.filter(a=>Cp(e,t,a)).map(a=>({...a,...uf(e,t,a),found:t.secrets.includes(a.id),locked:(a.level||
1)>ka(t.xp)})),Eb=(e,t)=>e.achievements.map(a=>{let i=Us(a),o=Yl(a,t),s=o>=i.length,n=i[Math.min(o,i.length-1)],[r,h]=i.length>1?[(a.when.count?t.n[a.when.count]:t.days)||0,n]:hf(e,
t,a.when),c=k=>String(Math.floor(k*(a.per||1))),l=uf(e,t,a);return i.length>1&&(l.how=l.how.replace(c(i[fr(a)]),c(n))),{...a,...l,got:o>0,done:s,step:o,steps:i.length,metal:o?lf(a,
o):"",at:t.medals?.[a.id]?.at||"",n:+c(s?h:Math.min(r,h)),of:+c(h)}});function Ab(e,t="en-GB",a=new Date){if(!e)return"";let i=new Date(`${e}T12:00`);return i.toLocaleDateString(t===
"en"?"en-GB":t,{day:"numeric",month:"long",...i.getFullYear()===a.getFullYear()?{}:{year:"numeric"}})}var Dl=e=>new Set(e.achievements.flatMap(t=>[t.when.count,...t.when.each||[]]).
filter(t=>t?.startsWith("anim:")).map(t=>t.slice(5)));var pr={none:0,little:.16,some:.45,lots:1},Np={none:45,little:40,some:20,lots:5},Tp={none:.25,little:.25,some:.25,lots:.08},yf=(e,t,a=Math.random)=>Np[e]*(1+Tp[e]*(t-1))*(.6+a()*.9),
Vs={fetch:.12,old:.14,lurk:.04,stroll:.28},ur={egg:{never:1/0,rarely:45,sometimes:15,often:5},fresh:{never:1/0,rarely:960,sometimes:480,often:240},scene:10,steal:90,game:120},Ip={none:1.5,
little:1.5,some:1,lots:.25},Yp=.15,wf=1/8,Dp=180,Gp=2,Gl={minutes:15,chance:.6},Hl=12,yr={after:[20,45],stays:4,quiet:5},Ua={least:1.5,settle:[2.5,7],first:[45,90],again:[150,300],
along:[12,22],stops:5,pause:10,long:45,nods:180},mr={early:{chance:.25,hours:20},cheat:{chance:.35,hours:6},plug:{chance:.3,hours:20}},ea={sits:[2,5],away:[1,3],empty:[1.5,5],visits:[
1,3],notice:[6,14],looks:[3,9],teases:[1,3],old:20,packs:.2,undoes:.15,spite:.15},Hp={egg:8,scene:6,wish:6},mf=60,Pp=3600,pf=e=>Number.isFinite(e)&&e>=0&&e<1e10;function Pl(e){let t=e&&
typeof e=="object"?e:{},a=(i,o)=>Object.fromEntries(o.filter(s=>pf(i?.[s])).map(s=>[s,Math.round(i[s])]));return{t:pf(t.t)?Math.round(t.t):0,due:a(t.due,["egg","fresh","scene","ste\
al","game","wish"]),rare:a(t.rare,Object.keys(mr)),past:(Array.isArray(t.past)?t.past:[]).filter(i=>typeof i=="string"&&i.length<80).slice(-mf)}}function gf(e,t){let[a,i]=e.t>=t.t?
[e,t]:[t,e],o={...i.rare};for(let[s,n]of Object.entries(a.rare))o[s]=Math.max(n,o[s]??0);return{...a,rare:o}}var wr=class{constructor(t,a=Math.random){this.world=t,this.rnd=a,this.
t=t.save.pace?.t||0,this.quiet=0,this.lead=""}get pace(){return this.world.save.pace||=Pl()}step(t){return this.t=Math.max(this.t+t,this.pace.t),this.t-this.pace.t<600?!1:(this.pace.
t=Math.round(this.t),!0)}pause(){return this.t-this.pace.t<5?!1:(this.pace.t=Math.round(this.t),!0)}gap(t){let{surprises:a}=this.world.settings;if(t==="fresh"){let{fresh:n,found:r}=this.
world.eggs();return n?ur.fresh[a]*60*Math.min(1,wf*2**r):1/0}let i=Math.max(0,this.world.pets.length-(t==="egg"?1:2)),s=(t==="egg"?ur.egg[a]:ur[t])*60*this.busy/(1+Yp*i);return t===
"egg"?Math.max(s,Dp*60/Math.max(1,this.world.eggs().known)):s}due(t){let a=this.gap(t),{due:i}=this.pace;return Number.isFinite(a)?(i[t]??=Math.round(this.t+a*(.3+this.rnd()*.7)),i[t]=
Math.min(i[t],Math.round(this.t+a*1.5)),this.t>=i[t]&&(t==="steal"||this.t>=this.quiet)):!1}dawn(){let[t,a]=yr.after;this.pace.due.wish=Math.round(this.t+(t+this.rnd()*(a-t))*60)}took(t,a,i){
let o=this.pace;o.t=Math.round(this.t),i||(o.due[t]=Math.round(this.t+this.gap(t)*(.6+this.rnd()*.8))),a&&(o.past=[...o.past.filter(s=>s!==a),a].slice(-mf)),this.quiet=this.t+Gp*60*
this.busy,this.world.store?.()}tried(){this.pace.due.fresh=Math.round(this.t+ur.fresh.sometimes*60*wf)}learnt(){let t=this.gap("fresh");Number.isFinite(t)&&(this.pace.due.fresh=Math.
round(this.t+t*(.6+this.rnd()*.8)))}get busy(){return Ip[this.world.settings.wander]}fresh(t,a,i){let o=this.pace.past.filter(r=>r.startsWith(t)),s=Math.min(Hp[t.split(":")[0]],a.length-
1),n=s>0?o.slice(-s):[];return a.filter(r=>!n.includes(t+i(r)))}rare(t,a){let{chance:i,hours:o}=mr[t],s=this.pace.rare[t];return!a&&s!==void 0&&this.t-s<o*Pp*this.busy||(a||s===void 0)&&
this.rnd()>=i?!1:(a||(this.pace.rare[t]=Math.round(this.t)),!0)}};var $p={uncommon:2,rare:3,epic:4},xf=[["ok","Thumbs up"],["lul","Laughing"],["love","In love"],["salute","Salute"],["sad","Sad"],["sleep","Asleep"],["pog","Wow",{rarity:"uncommon"}],
["cool","Deal with it",{rarity:"uncommon"}],["sip","Sipping tea",{rarity:"uncommon"}],["think","Thinking",{rarity:"uncommon"}],["sus","Suspicious",{rarity:"uncommon"}],["popcorn","\
Popcorn",{rarity:"rare"}],["cry","Crying",{rarity:"rare"}],["rage","Rage",{rarity:"rare"}],["stonks","Stonks",{rarity:"epic"}],["fine","This is fine",{rarity:"epic"}],["facepalm","\
Facepalm",{rarity:"epic"}],["comfy","Comfy",{level:5}],["clown","Clown",{level:8}],["bigbrain","Big brain",{level:10}]],$l={cobble:{moai:"Stone face",nope:"You shall not pass"},rollo:{
hide:"Not here",vibe:"Vibing"},bruno:{yuzu:"Unbothered",spa:"Hot spring"},gus:{honk:"Honk",knife:"Knife"},moby:{spout:"Fountain",gulp:"Gulp"},brick:{snap:"Snap",wall:"Talking to a \
wall"},nimbo:{rain:"Raining",crash:"Crashed"},nook:{home:"Nobody home",move:"Moving out"},noodle:{nap:"Taking a nap",wire:"Not a noodle"}},Lp=[3,8],bf=(e,t,a={})=>({id:e,name:t,...a,
price:$p[a.rarity]||0}),gr=e=>Object.hasOwn($l,e)?[...xf.map(t=>bf(...t)),...Object.entries($l[e]).map(([t,a],i)=>bf(t,a,{eggs:Lp[i]}))]:[],br=(e,t,a)=>a.unlocked||sa("emojis",e.id)in
t.bought||(e.level?ka(t.xp)>=e.level:e.eggs?t.secrets.length>=e.eggs:!e.price),Fp=new Set([...xf.map(e=>e[0]),...Object.values($l).flatMap(e=>Object.keys(e))].map(e=>`emojis:${e}`)),
Mf=e=>Fp.has(e);var{round:Xe,abs:fa,sqrt:Kl,atan2:zp,asin:Up,PI:_f}=Math,Pi=(e,t)=>{let a=new Array(e*t).fill(null),i=(n,r,h)=>{n=Xe(n),r=Xe(r),h!==void 0&&n>=0&&r>=0&&n<e&&r<t&&(a[r*e+n]=h)};return{
w:e,h:t,px:a,put:i,fill:(n,r,h,c,l)=>{for(let k=0;k<c;k++)for(let f=0;f<h;f++){let u=typeof l=="function"?l(f,k):l;u&&i(n+f,r+k,u)}},line:(n,r,h,c,l,k=1)=>{let f=Math.max(fa(h-n),fa(
c-r),1);for(let u=0;u<=f;u++)for(let d=0;d<k;d++)i(n+(h-n)*u/f+d,r+(c-r)*u/f,l)}}},$i=({w:e,h:t,px:a},i)=>{let[o,s,n,r]=[e,t,0,0];a.forEach((c,l)=>{if(!c)return;let k=l%e,f=l/e|0;[
o,s,n,r]=[Math.min(o,k),Math.min(s,f),Math.max(n,k),Math.max(r,f)]});let h=[];for(let c=s;c<=r;c++)for(let l=o;l<=n;l++)h.push(a[c*e+l]);return{w:n-o+1,h:r-s+1,px:h,pin:[i[0]-o,i[1]-
s]}},Kp=(e,t)=>{let a=Pi(e.w,e.h+12);return e.px.forEach((i,o)=>i&&a.put(o%e.w,(o/e.w|0)+6+Xe((o%e.w-e.pin[0])*t),i)),$i(a,[e.pin[0],e.pin[1]+6])},Qs={light:"#ff8f9c",mid:"#e2495b",
dark:"#a82c47",band:"#7d2038"},fo=({w:e,deep:t=0,h:a=Xe(e*.42),hang:i=1,aside:o=0,c:s=Qs,badge:n})=>{let r=e/2+1.6,h=Xe(2*r)+6,c=(h-1)/2,l=Pi(h,a+6),k=3;l.fill(c-(e-5)/2,k+a-2,e-4,
3,(f,u)=>f>e*.7||u>1?s.band:s.dark);for(let f=0;f<a;f++)for(let u=0;u<h;u++){let d=(u-c)/r,w=(f+.5-a*.52-d*i)/(a*.52);if(fa(d)**2.3+fa(w)**2.3>1)continue;let p=((d+.42)/.36)**2+((w+
.42)/.3)**2<1;l.put(u,k+f,w>.5||d>.55&&w>-.1?s.dark:p?s.light:s.mid)}if(l.fill(c-1,k-2,2,3,(f,u)=>f||u>1?s.dark:s.mid),n){let f=c-e*.26;l.fill(f,k+a-4,3,3,(u,d)=>u===1||d===1?n:null),
l.put(f+1,k+a-3,"#ffffff")}return $i(l,[c-o,k+a-t])},Vp={light:"#ffffff",mid:"#eef1f6",dark:"#c3cad6",fold:"#9aa3b5",ink:"#a9b2c2"},pi=({w:e,deep:t=0,h:a=Xe(e*.55),brim:i=3,out:o=2,
c:s=Vp,boat:n,news:r})=>{let h=e+2*o+(n?8:2),c=(h-1)/2,l=Pi(h,a+i+8),k=6,f=e/2-.5;for(let u=0;u<a;u++){let d=f*(u+.6)/a;for(let w=0;w<h;w++){let p=w-c;if(fa(p)>d)continue;let m=u>3&&
u%2&&fa(p)<d-1.5&&(Xe(p)*5+u*3+60)%7>1;l.put(w,k+u,p>.4?m?s.fold:s.dark:m?s.ink:s.light)}u>1&&l.put(c+.4,k+u,s.fold)}for(let u=0;u<h;u++){let d=(u-c)/(f+o),w=Xe(fa(d)**2*(n?4:2));if(fa(
d)>1)continue;let p=k+a+i-1-(fa(d)>.86?1:0)-(n&&fa(d)>.7?1:0);for(let m=k+a-1-w;m<=p;m++)l.put(u,m,m===k+a-1-w?s.light:m===p||d>.62?s.dark:s.mid);r&&fa(d)<.66&&(u+40)%4&&l.put(u,k+
a+(i>3?1:0),r)}return n&&(l.fill(c,k-6,1,7,"#8a6236"),l.fill(c+1,k-6,5,3,(u,d)=>u+fa(d-1)<5?n:null)),$i(l,[c,k+a+i-1-t])},Qp={light:"#4a4d66",mid:"#2b2d3e",dark:"#1b1c28",gold:"#ff\
c93f",brass:"#d9952a",bone:"#fff6e4",cloth:"#d8323f",shade:"#a3202f"},Xp=[[".www.","wkwkw","wwkww",".www.","w...w",".www.","w...w"],["..www..",".wwwww.","wkkwkkw","wkkwkkw",".wwkww\
.","..www..","w..w..w",".wwwww.","w.....w"]],Ka=({w:e,deep:t=0,h:a=Xe(e*.6),c:i=Qp})=>{let o=e+4,s=(o-1)/2,n=s-.5,r=a>12?1:0,h=Xp[r],c=r?3:2,l=Pi(o,a+c+2);for(let u=0;u<o;u++){let d=fa(
u-s)/n;if(d>1)continue;let w=Xe((a-3)*d**1.7),p=a-1-Xe(d**2*(a*.16));for(let m=w;m<=p;m++)l.put(u,m,m===w||m===p?u<s+n*.3?i.gold:i.brass:u>s+n*.5?i.dark:u<s-n*.4&&m<w+4?i.light:i.mid);
if(d<.84)for(let m=p+1;m<=a-1+c-Xe(d**2);m++)l.put(u,m,u>s+n*.45||m===a-1+c?i.shade:i.cloth)}let k=Xe(s-h[0].length/2),f=Xe((a-h.length)/2)+(r?0:1);return h.forEach((u,d)=>[...u].forEach(
(w,p)=>w!=="."&&l.put(k+p,f+d,w==="w"?i.bone:i.dark))),$i(l,[s,a-1+c-t])},Zp=["#2fb457","#eef3f6"],yi=({w:e,deep:t=0,h:a=Xe(e*.45),blade:i=Xe(e*.42),panels:o=Zp,blades:s=["#ffd45e",
"#e2495b"],peak:n=0,band:r})=>{let h=Math.max(e+2*n,2*i+3)+4,c=(h-1)/2,l=Pi(h,a+10),k=7,f=e/2,u=d=>d.replace(/[0-9a-f]{2}/gi,w=>Xe(parseInt(w,16)*.74).toString(16).padStart(2,"0"));
for(let d=0;d<a;d++){let w=f*Kl(1-(1-(d+.7)/a)**2);for(let p=0;p<h;p++){let m=p-c;if(fa(m)>w)continue;let y=Up(Math.max(-1,Math.min(1,m/(w+.4))))/_f+.5,g=Math.min(4,y*5|0),b=o[g%o.
length];l.put(p,k+d,y>.84||d===a-1&&y>.6?u(b):b)}}r&&l.fill(c-f+.5,k+a-2,e,2,(d,w)=>w||d>e*.8?u(r):r),n&&l.fill(c-f-n+.5,k+a-1,n+3,2,(d,w)=>w&&!d?null:w?u(r||o[0]):r||o[0]),l.fill(
c-.5,k-2,2,2,"#c3ced8");for(let[d,w]of s.entries()){let p=d?1:-1;for(let m=1;m<=i;m++){let y=m<3?1:m===i?2:3;for(let g=0;g<y;g++)l.put(c+p*(m+.5),k-3-g+(p<0&&m>2?1:0)-0,g||y===1?w:
u(w))}}return l.fill(c-.5,k-4,2,2,(d,w)=>d||w?"#c3ced8":"#ffffff"),$i(l,[c,k+a-1-t])},Vl=(e,t,a,i,[o,s])=>{if(typeof i=="number")return e.fill(t-(i>>1)+1,a-4,i,3,(n,r)=>!r&&(!n||n===
i-1)?null:r>1||n>i*.7?s:o);for(let[n,[[r,h],[c,l]]]of i.entries())e.line(t+r,a+h,t+c,a+l,n?s:o,2)},Jp={light:"#8b94aa",mid:"#5a6274",dark:"#3b4152",metal:"#dfe6ee",shade:"#a9b4c2"},
mi=({w:e,h:t,c:a=Jp,lens:i=3,glass:o=["#1f3f6b","#4fa8e8","#c9ecff"],strap:s=[],band:n=["#c98a4a","#8f5a2c"],pin:r=[0,0]})=>{let h=Pi(48,40),c=24-(e>>1),l=16;Vl(h,24,l,s,n),h.fill(
c,l,e,t,(d,w)=>(d===0||d===e-1)&&(w===0||w===t-1)?null:w<2?d>e-3?a.shade:a.metal:d===0?a.light:w===t-1||d===e-1?a.dark:a.mid);let k=Math.max(4,e>>1)-((e^e>>1)&1);h.fill(24-(k>>1),l-
2,k,2,(d,w)=>!w&&(d===0||d===k-1)?null:d>k-2?a.shade:a.metal),h.fill(c+e-3,l-1,2,1,"#e2495b");let f=c+(e>>1),u=l+(t+1>>1);for(let d=-i;d<=i;d++)for(let w=-i;w<=i;w++){let p=Kl(w*w+
d*d);p>i+.4||u+d<l||u+d>l+t-1||h.put(f+w,u+d,p>i-.6?w+d>1?a.shade:a.metal:p>i-1.5?o[0]:o[1])}return h.put(f-(i>2?1:0),u-(i>2?1:0),o[2]),$i(h,[24+r[0],l+r[1]])},qp=["#1b7f9f","#4fd0\
e8","#c8f7ff"],gi=({size:e,frame:t=["#c3ced8","#7f8b99"],c:a=qp,blade:i=["#e6edf4","#97a5b5"],strap:o=[],band:s=["#e2495b","#a82c47"],pin:n=[0,0],bare:r,back:h="#232838"})=>{let c=Pi(
48,44),l=24-(e>>1),k=16,f=(e-1)/2,u=r?f:f-.6;return Vl(c,24,k,o,s),c.fill(l,k,e,e,(d,w)=>{let p=d-f,m=w-f,y=Kl(p*p+m*m),g=d===e-1||w===e-1;if(y>u+.3)return r||(d===0||d===e-1)&&(w===
0||w===e-1)?null:t[g?1:0];if(y>u-.8)return p+m<-u*.7?a[2]:p+m>u*.7?a[0]:a[1];if(y<1.5)return p+m>.5?"#a82c47":"#e2495b";let b=(zp(m,p)/(2*_f)*3+4.75)%1;return b>.24&&b<.76?i[b>.56?
1:0]:h}),$i(c,[24+n[0],k+n[1]])},Wf={page:"#ffffff",shade:"#d3dbe8",ink:"#a9b4c6",wire:"#2f7fd8",lit:"#8cc6ff"},bi=({w:e,h:t,c:a=Wf,wide:i=5,long:o=8,at:s=1,curl:n=2,strap:r=[],band:h=[
"#6cb4f0","#2f6fb0"],pin:c=[0,0],lines:l=!0,drawn:k})=>{let f=Pi(48,44),u=24-(e>>1),d=16;Vl(f,24,d,r,h),f.fill(u,d,e,t,(y,g)=>y+g>e+t-2-n?null:y+g>e+t-3-n||y===e-1?a.shade:l&&g>2&&
g%2&&y>0&&y<e-2-(g%4===1?2:0)?a.ink:a.page),k&&k(f,u,d);let w=u+s,p=d-3,m=(y,g,b=a.wire)=>f.put(w+y,p+g,b);for(let y=0;y<o;y++)for(let g=0;g<i;g++){let b=g===0||g===i-1,v=y===0||y===
o-1,_=g===2&&y>1&&y<o-2||y===2&&g>1&&g<i-1;b&&!v||v&&!b?m(g,y,g===0||y===0?a.lit:a.wire):_&&i>4?m(g,y):!b&&y<3&&m(g,y,a.shade)}return $i(f,[24+c[0],d+c[1]])},Ko=(e,t,a,i=0)=>[[[-e-
1,-t],[-a-1,i]],[[e,-t],[a,i]]],Ll=(e,t,a)=>({w:e[0].length,h:e.length,px:e.flatMap(i=>[...i].map(o=>({m:Qs.mid,l:Qs.light,d:Qs.dark,b:Qs.band})[o]||null)),pin:t,...a}),zl={"hwmon:\
propeller":{rollo:()=>yi({w:13,h:6,blade:6,panels:["#ff8a3d","#fff3d6"],blades:["#4fd0e8","#e2495b"]}),cobble:()=>yi({w:25,h:10,blade:9,band:"#1f8a40",deep:3}),bruno:()=>yi({w:18,h:8,
blade:8,band:"#1f8a40",peak:4,deep:1}),gus:()=>yi({w:11,h:5,blade:6,peak:3,deep:1}),moby:()=>yi({w:21,h:9,blade:9,panels:["#ffb02e","#fff3d6"],blades:["#e2495b","#35c26a"],band:"#e\
2495b",deep:3}),brick:()=>yi({w:27,h:10,blade:11,panels:["#2f9a9a","#eef3f6"],blades:["#ffd45e","#5b8cff"],band:"#20757a",deep:3}),nimbo:()=>yi({w:27,h:10,blade:11,panels:["#2fb457",
"#2fb457","#ffd45e"],blades:["#ffffff","#e2495b"],band:"#1f8a40",deep:6}),nook:()=>yi({w:23,h:9,blade:10,band:"#1f8a40",deep:2}),noodle:()=>yi({w:12,h:6,blade:7,panels:["#e2495b","\
#fff3d6"],blades:["#4fd0e8","#ffd45e"],band:"#a82c47",deep:3})},"comfy-chat:beret":{rollo:()=>Ll([".......dm...........","....mmmmmmmm........","..mlllmmmmmmmmm.....",".mllmmmmmmmm\
mmmmm...",".mmmmmmmmmmmmmmmmmd.","..dmmmmmmmmmmmmmmddd","...bbbbbbbbbmmmddddd","...........dddddddd.",".............dddd..."],[9,6],{flat:!0,front:Ll([".........d.........","......\
..mm.........",".....mmmmmmmmmm....","..mmmllmmmmmmmmmm..","mmmllmmmmmmmmmmmmm.","mmmmmmmmmmmmmmmmmd.","mmmmmmmmmmmmmmdddd.",".ddddmmmmmdddddd...","....bbbbbbbbbb....."],[8,6])}),cobble:()=>fo(
{w:25,h:10,hang:1.5,deep:3}),bruno:()=>fo({w:18,h:8,deep:1}),gus:()=>Ll(["......dm.....","..mmmmmmmmm..",".mllmmmmmmmm.","mllmmmmmmmmmd","mmmmmmmmmmmdd",".bbbbbbbbdddd","..........\
dd."],[6,2]),moby:()=>fo({w:21,h:9,aside:2,badge:"#ffd45e",deep:3}),brick:()=>fo({w:27,h:10,hang:1.5,c:{light:"#7f9bff",mid:"#3f5fd0",dark:"#2a3f96",band:"#1d2c6b"},deep:3}),nimbo:()=>fo(
{w:27,h:11,hang:1.5,deep:6}),nook:()=>fo({w:23,h:9,deep:2}),noodle:()=>fo({w:12,h:6,hang:1,deep:3})},"clean-paste:hat":{rollo:()=>pi({w:14,h:8,out:1}),cobble:()=>pi({w:26,h:13,brim:5,
news:"#e2495b",deep:3}),bruno:()=>pi({w:19,h:10,brim:4,news:"#6b7690",deep:1}),gus:()=>pi({w:11,h:7,out:1,deep:1}),moby:()=>pi({w:20,h:8,out:4,brim:5,boat:"#e2495b",deep:3}),brick:()=>pi(
{w:28,h:13,brim:5,news:"#6b7690",deep:3}),nimbo:()=>pi({w:27,h:12,brim:5,news:"#e2495b",deep:6}),nook:()=>pi({w:26,h:11,out:1,brim:4,news:"#6b7690",deep:2}),noodle:()=>pi({w:11,h:8,
out:0,brim:3,news:"#6b7690",deep:3})},"story:pirate":{rollo:()=>Ka({w:17,h:11}),cobble:()=>Ka({w:30,h:18,deep:3}),bruno:()=>Ka({w:23,h:14,deep:1}),gus:()=>Ka({w:14,h:10,deep:1}),brick:()=>Ka(
{w:32,h:18,deep:3}),nimbo:()=>Ka({w:31,h:18,deep:6}),nook:()=>Ka({w:30,h:17,deep:2}),noodle:()=>Ka({w:13,h:10,deep:3}),mop:()=>Ka({w:21,h:14,deep:5}),dunk:()=>Ka({w:16,h:10,deep:2}),
lump:()=>Ka({w:23,h:14,deep:2})},"comfy-chat:camera":{rollo:()=>mi({w:11,h:7,lens:2,strap:[[[9,-9],[4,-1]]],pin:[1,1]}),cobble:()=>mi({w:15,h:8,strap:Ko(14,3,7,1),pin:[0,1]}),bruno:()=>({
...mi({w:13,h:8}),cord:{colours:["#35b5ac","#1f7f7a"]}}),gus:()=>({...mi({w:13,h:8}),cord:{colours:["#35b5ac","#1f7f7a"]}}),moby:()=>({...mi({w:13,h:8,c:{light:"#ffe58a",mid:"#ffc6\
2e",dark:"#c98a12",metal:"#fff1b8",shade:"#e0a52a"},pin:[0,4]}),back:{x:48,y:40,strap:"#ff8a3d"}}),brick:()=>({...mi({w:13,h:9}),cord:{at:[5,4.4],colours:["#ffd45e","#d99526"]}}),nimbo:()=>mi(
{w:15,h:8,strap:Ko(16,2,7,1),pin:[0,3]}),nook:()=>mi({w:11,h:7,lens:2,pin:[0,-1]}),noodle:()=>({...mi({w:13,h:8}),cord:{colours:["#ffd45e","#d99526"]}})},"hwmon:fan":{rollo:()=>gi(
{size:9,strap:[[[9,-9],[3,0]]],pin:[1,1]}),cobble:()=>gi({size:11,strap:Ko(14,3,5,1),pin:[0,3]}),bruno:()=>({...gi({size:11}),cord:{colours:["#e2495b","#a82c47"]}}),gus:()=>({...gi(
{size:11,pin:[0,2]}),cord:{colours:["#e2495b","#a82c47"]}}),moby:()=>gi({size:15,bare:!0,c:["#a82c47","#e2495b","#ff8f9c"],back:"#1f5f9e",pin:[0,4]}),brick:()=>({...gi({size:11}),cord:{
at:[5,3],colours:["#e2495b","#a82c47"]}}),nimbo:()=>gi({size:11,strap:Ko(16,2,5,1),pin:[0,4],c:["#8a3fc4","#c77dff","#f0d6ff"]}),nook:()=>gi({size:11,pin:[-14,7]}),noodle:()=>({...gi(
{size:11}),cord:{colours:["#6cb4f0","#2f6fb0"]}})},"clean-paste:clip":{rollo:()=>bi({w:8,h:9,wide:4,long:6,strap:[[[9,-9],[3,0]]],pin:[1,1]}),cobble:()=>bi({w:12,h:9,long:7,strap:Ko(
14,3,5,1),pin:[0,1]}),bruno:()=>({...bi({w:10,h:11}),cord:{colours:["#6cb4f0","#2f6fb0"]}}),gus:()=>({...bi({w:9,h:9,c:{...Wf,page:"#ffe98a",shade:"#e0b83e",ink:"#c49a2c"},at:2}),cord:{
colours:["#6cb4f0","#2f6fb0"]}}),moby:()=>({...bi({w:11,h:10}),back:{x:50,y:37}}),brick:()=>({...bi({w:9,h:8,long:6,pin:[1,0]}),cord:{at:[5,3],colours:["#7ddb8f","#2f9a55"]}}),nimbo:()=>bi(
{w:12,h:10,long:7,strap:Ko(16,2,5,1),pin:[0,3]}),nook:()=>bi({w:10,h:8,long:6,pin:[0,-2]}),noodle:()=>({...bi({w:10,h:9,at:2}),cord:{colours:["#6cb4f0","#2f6fb0"]}})}},ty="#17131f",
ey=(e,t)=>{let a=e[0].length,i={k:ty,...t};return{w:a,h:e.length,px:e.flatMap(o=>[...o].map(s=>i[s]||null))}},ay={g:"#2fb457",G:"#1f8a40",d:"#2f3440",D:"#4d5566",y:"#ffd45e"},iy={o:"\
#d9a05f",O:"#b87b3c",l:"#f0c083",r:"#e2495b",y:"#ffd45e",b:"#4fa8e8",g:"#4fb963",w:"#ffffff"},oy={o:"#e8b566",l:"#ffdf9e",O:"#c08a3e",w:"#ffffff",r:"#e2495b"},Ul={"hwmon:ram":[["kk\
kkkkkkkkk","kgggggggggk","kgddgddgddk","kgddgddgddk","kyykyyyyyyk",".kkkkkkkkk."],["kkkkkkkkkkkkkk","kggggggggggggk","kgDDdgDDdgDDdk","kgdddgdddgdddk","kgdddgdddgdddk","kGGGGGGGGGG\
GGk","kyykyyyyyykyyk",".kkkkkkkkkkkk."],["kkkkkkkkkkkkkkk","kgggggggggggggk","kgggggggggggggk","kgDDdgDDdgDDdgk","kgDddgDddgDddgk","kgdddgdddgdddgk","kgdddgdddgdddgk","kGGGGGGGGGGG\
GGk","kyykyykyykyykyk","kyykyykyykyykyk",".kkkkkkkkkkkkk."],ay],"comfy-chat:palette":[["..kkkkkk..",".klooooook","klrroyyook","korroyyobk","koooooobbk","kokkoggoOk",".kkkoggOk.",".\
..kkkkk.."],["...kkkkkkk...",".kklllllookk.","klloyyoorrook","kloyyyyorrrok","koooyyoooooOk","kobbooooggoOk","kobbbookkggOk",".koooookkoOk.","..kkOOOOOkk..","....kkkkk...."],["....\
kkkkkkk....","..kklllllookk..",".kllooyyoooook.","kllooyyyyorrrok","klobboyyoorwrok","kobbbbooooorrOk","kobwbooooooooOk","koobbokkkoggoOk",".koooookkgggOk.",".kkOoooooggOkk.","...k\
kOOOOOkk...",".....kkkkk....."],iy],"clean-paste:cookie":[["...kkkkk..",".kklloookk","kloooooook","kooookoooO","kooOkkkoOk",".kkkwwkkk.","...kwrwk..","....kkkk.."],["....kkkkk....",
"..kklllookk..",".kllooooooOk.","klloooooooOOk","koooookoooOOk","kooookkkooOOk","kOOOkwwwkOOk.",".kkkkwrrwkk..","....kwwwwk...",".....kkkk...."],[".....kkkkkk....","...kkllllookk..",
"..kllloooooOOk.",".klloooooooooOk","klloooookoooOOk","klooooookkooOOk","kooooookkkooOOk","koooOkwwwwkOOk.",".kOOkkwrrrwkk..","..kkk.kwwwwwk..","......kwrrwwk..",".......kkkkk..."],
oy]},vf={rollo:0,gus:1,cobble:1,bruno:2,moby:2,brick:2,nimbo:2,nook:1,noodle:1},Of={bruno:-.14,rollo:.12},Fl=new Map;function xr(e,t){let a=`${e}/${t}`;if(!Fl.has(a)){let i=Object.
hasOwn(zl,e)&&zl[e][t],o=Object.hasOwn(Ul,e)&&Object.hasOwn(vf,t)&&Ul[e],s=i?i():o?ey(o[vf[t]],o[3]):null,n=/propeller|beret|pirate|hat$/.test(e);Fl.set(a,s&&n&&!s.flat&&Of[t]?{...Kp(
s,Of[t]),front:s}:s)}return Fl.get(a)}var Ib=[...Object.keys(zl),...Object.keys(Ul)];var Ql=new WeakMap;function sy(e){if(Ql.has(e))return Ql.get(e);let t=Object.create(null),{draw:a,thing:i}=e,[o,s]=e.tailor?.bite||[];e.draw=(r,h,c={})=>{let l=e.hands?.items;if(r!==
o||!s||!t[c.item]||!l?.[c.item])return a(r,h,c);let k=l[s];l[s]=l[c.item];try{return a(r,h,c)}finally{l[s]=k}},e.thing=(r,h)=>t[r]||i(r,h);let n={food:t,base:o};return Ql.set(e,n),
n}function Ef(e,t,a){let{food:i,base:o}=sy(e),s=!e.custom&&e.hands?.items,n=e.foods.find(h=>h.eat===o)||e.foods[0],r=Object.assign(t,{eat:o||n.eat,...n.skip&&{skip:!0}});if(i[t.id]=
a,s){let{rect:h,whole:c}=e.hands,{w:l,h:k,px:f}=a;s[t.id]=(u,d,w)=>{let p=Math.round(d)-(l>>1),m=Math.round(w)-k+1,y=()=>f.forEach((g,b)=>g&&h(u,p+b%l,m+Math.floor(b/l),1,1,g));c?c(
d,w,y):y()}}return e.tailor.food?.(t.id,a),e.foods.push(r),()=>{Fs(e.foods,r),e.tailor.food?.(t.id,null)}}var ny={k:"#2b2433",r:"#e2495b",R:"#a82c47",p:"#ff8fa8",y:"#ffd45e",Y:"#d99526",w:"#ffffff",c:"#f1e3c4",g:"#6fbf5a",G:"#3f8449",b:"#6cc4ec",B:"#3f86c0",o:"#c98647",O:"#8a5428"},ue=(...e)=>{
let t=Math.max(...e.map(a=>a.length));return{w:t,h:e.length,px:e.flatMap(a=>[...a.padEnd(t,".")].map(i=>ny[i]||null))}},Af={gift:ue("..kk.kk..",".kyykyyk.","..kyyyk..","kkkkkkkkk",
"krrryrrrk","kkkkykkkk","krrryrrrk","krrryrrRk","krrryrRRk","kkkkkkkkk"),flower:ue("..kkk..",".kpppk.","kppyppk","kpyyypk","kppyppk",".kpppk.","..kgk..",".kkgkk.","kGkgkGk",".kkgkk\
.","..kgk.."),egg:ue("...kkk...","..kwwck..",".kwwwcck.",".kwbwcck.","kwwwwbcck","kwwwwwcck","kwbwwwcck","kcwwwbcck",".kccccck.","..kkkkk.."),cookie:ue("..kkkkk..",".kooooOk.","koo\
kooook","koooookOk","kokooooOk","kooookoOk","koookooOk",".koooOOk.","..kkkkk.."),apple:ue("....kk...","...kGk...",".kkkOkkk.","krrrOrrRk","krwrrrrRk","krwrrrrRk","krrrrrrRk","krrrr\
rRRk",".krrrRRk.","..kkkkk.."),heart:ue(".kk...kk.","krrk.krrk","krwrkrrrk","krrrrrrRk","krrrrrrRk",".krrrrRk.","..krrRk..","...kRk...","....k...."),star:ue("....k....","...kyk...",
"...kyk...","kkkyyykkk","kyyyyyyYk",".kyyyyYk.","..kyyYk..",".kyyYyYk.",".kyYkkYk.",".kkk..kk."),note:ue("...kkkkk","...kbbbk","...kbkbk","...kbkbk","...kbkbk",".kkkbkbk","kbbbkbbk",
"kbbBkbBk",".kkk.kk."),drop:ue("...k...","..kbk..","..kbk..",".kbbbk.",".kwbbk.","kbwbbBk","kbbbbBk",".kbbBk.","..kkk.."),snowball:ue(".kkkk.","kwwwbk","kwwwbk","kwwbbk","kbbbbk","\
.kkkk.")},xi=(e,t,a=t)=>({at:e,shots:[ue(...t),ue(...a)]}),$b={accordion:xi("hand",[".kkkkkkkkkkkkkk..",".kwRkbBbBbkRRyk..",".kbRkbBbBbkRRRk..",".kwRkbBbBbkRRyk..",".kbRkbBbBbkRRRk\
..",".kwRkbBbBbkRRyk..",".kbRkbBbBbkRRRk..",".kwRkbBbBbkRRyk..",".kkkkkkkkkkkkkk.."],["kkkkkkkkkkkkkkkk.","kwRkbBbBbBbkRRyk.","kbRkbBbBbBbkRRRk.","kwRkbBbBbBbkRRyk.","kbRkbBbBbBbkR\
RRk.","kwRkbBbBbBbkRRyk.","kbRkbBbBbBbkRRRk.","kwRkbBbBbBbkRRyk.","kkkkkkkkkkkkkkkk."]),harp:xi("hand",["..kkkk.....",".kOOOOkk...","kOkwkwOOkk.","kOkwkwkwOOk","kOkwkwkwkOk","kOkwk\
wkwOk.","kOkwkwkOk..","kOkwkwOk...","kOkwkOk....","kOkwOk.....","kOkOk......","kOOk.......",".kk........"],["..kkkk.....",".kOOOOkk...","kOkwkbOOkk.","kOkwkbkwOOk","kOkwkbkwkOk","k\
OkkwbkwOk.","kOkkwbkOk..","kOkkwbOk...","kOkwkOk....","kOkwOk.....","kOkOk......","kOOk.......",".kk........"]),guitar:xi("hand",["...............kk","..............kOk","....kkk..\
....kOk.","..kkoookk...kOk..",".koooooookkkOk...",".koookkooOOOk....","koookwwkOOkk.....","kooowOOwook......","koookwwkook......","koooOkkoook......",".kooooooOk.......","..kkooOkk\
........","....kkk.........."]),trumpet:xi("mouth",["....k...k....kk","....k.k.k...kyk","k..kkkkkkkkkyyk","kyyyyyyyyyyyyyk","k.kYkkkkkkYkyyk","..kYk.....Ykyyk","...kYYYYYYk.kYk",".\
...kkkkkk...kk"],["......k......kk","....k.k.k...kyk","k..kkkkkkkkkyyk","kyyyyyyyyyyyyyk","k.kYkkkkkkYkyyk","..kYk.....Ykyyk","...kYYYYYYk.kYk","....kkkkkk...kk"]),tuba:xi("mouth",
[".....kkkkkkk....","....kyyyyyyyk...",".....kYyyyYk....","......kYyYk.....","kk....kyYYk.....","kykkkkkyYYkkk...",".kyyyyyyYYyyyk..","..kkkykkkkkkyyk.","....kyk.k.k.kyk.","....kyk\
.k.k.kyk.","....kyykkkkkyYk.",".....kyyyyyyYk..","......kkkkkkk..."]),microphone:xi("mouth",["..kkkk.",".kwbbbk",".kbBbBk",".kBbBBk",".kkkkk.","kRRk...","kRk....","kk....."]),drums:xi(
"floor",[".kkkkkk..................","kyyyyyYk.................",".kkkkkk......kk..........","...k........kok..........","...k.......kok...........","...k......kok....kk......","..\
.k..kkkkkkkkkkkok......","...k.kwwwwwwwwwwwwwk.....","...k.krkkkkkkkkkkkRk.....","...k.krrrrrwwwrrrRRk.....","...k.krrrrwwwwwrrRRk.....","...k.krrrrwwwwwrrRRk.....","...k.krrrrrwww\
rrrRRk.....","..kkk.kkkkkkkkkkkkk......",".k.k.k.kk.......kk......."],[".kkkkkk..................","kyyyyyYk.........kk......",".kkkkkk.........kok......","...k...........kok......\
.","...k..........kok........","...k..kk......kk.........","...k..kokkkkkkkkkk.......","...k.kwwwwwwwwwwwwwk.....","...k.krkkkkkkkkkkkRk.....","...k.krrrrrwwwrrrRRk.....","...k.krr\
rrwwwwwrrRRk.....","...k.krrrrwwwwwrrRRk.....","...k.krrrrrwwwrrrRRk.....","..kkk.kkkkkkkkkkkkk......",".k.k.k.kk.......kk......."]),keys:xi("floor",["kkkkkkkkkkkkkkkkkkkkk","kBBBB\
BBBBBBBBBBBBBBBk","kwkwwkwkwkwwkwkwwkwwk","kwkwwkwkwkwwkwkwwkwwk","kwwwwwwwwwwwwwwwwwwwk","kkkkkkkkkkkkkkkkkkkkk","...kk...........kk...","....kk.........kk....",".....kk.......kk.\
....","......kk.....kk......",".......kk...kk.......","........kkkkk........",".......kk...kk.......","......kk.....kk......"],["kkkkkkkkkkkkkkkkkkkkk","kBBBBBBBBBBBBBBBBBBBk","kwk\
wwkwkwkwwkwkwwkwwk","kbkwwkwkwkwbkwkwwkwwk","kbbwwwwwwwwbwwwwwwwwk","kkkkkkkkkkkkkkkkkkkkk","...kk...........kk...","....kk.........kk....",".....kk.......kk.....","......kk.....kk\
......",".......kk...kk.......","........kkkkk........",".......kk...kk.......","......kk.....kk......"]),marimba:xi("floor",["....rr................","....rrk...............","...\
..kok......rr......","......kok....krr......",".......kk...kok.......","kkkkkkkkkkkkkkkkkkkkkk","koOkoOkoOkoOkoOkoOkoOk","koOkoOkoOkoOkoOkoOkoOk","kkkkkkkkkkkkkkkkkkkkkk",".kwk.kwk\
.kwk.kwk..kk..",".kwk.kwk.kwk.kkk..kk..",".kwk.kwk.kkk......kk..",".kwk.kkk..........kk..",".kkk..............kk..",".kk...............kk.."],["..............rr......","...........\
..krr......","......rr....kok.......","......rrk..kok........",".......kok.kk.........","kkkkkkkkkkkkkkkkkkkkkk","koOkoOkoOkoOkoOkoOkoOk","koOkoOkoOkoOkoOkoOkoOk","kkkkkkkkkkkkkkkk\
kkkkkk",".kwk.kwk.kwk.kwk..kk..",".kwk.kwk.kwk.kkk..kk..",".kwk.kwk.kkk......kk..",".kwk.kkk..........kk..",".kkk..............kk..",".kk...............kk.."])};var Lb={thinking:[ue(".....",".....","w...."),ue(".....",".....","w.w.."),ue(".....",".....","w.w.w"),ue(".....",".w...","w.w.w")],writing:[ue("...rr","..yyr",".yyy.","cyy..","kc..\
."),ue("....rr","...yyr","..yyy.",".cyy..","wkc...")],tool:[ue(".b.b.","bBBBb",".BwB.","bBBBb",".b.b."),ue("b.b.b",".BBB.","bBwBb",".BBB.","b.b.b")],asleep:[ue("ww.",".w.","ww."),ue(
"....ww",".....w","....ww","ww....",".w....","ww....")],waiting:[ue("yy","yy","yy","..","yy"),ue("ww","ww","ww","..","ww")],failed:[ue(".b.","bbb","bwb",".b."),ue("...",".b.","bbb",
"bwb",".b.")],hungry:[Af.cookie],singing:[Af.note,ue("...kk....","...kyk...","...kykk..","...kyYk..",".kkkk....","kyyyk....","kyyYk....",".kkk.....")],tap:[ue("r.r","rrr",".r."),ue(
"r.r","rrr","rrr",".r.")],done:[ue("..y..","..y..","yywyy","..y..","..y.."),ue(".....","..y..",".ywy.","..y..",".....")]},Sf=e=>({...e,px:e.px.map((t,a)=>e.px[a-a%e.w+e.w-1-a%e.w])});function Xl(e,t,a){let i=a?Sf(e):e,o={},s=new Map,n=[];for(let h=0;h<i.h;h++)n.push(i.px.slice(h*i.w,(h+1)*i.w).map(c=>{if(!c)return".";if(!s.has(c)){let l=String.fromCharCode(57344+
s.size);s.set(c,l),o[l]=c.slice(0,7)}return s.get(c)}).join(""));let r=Math.round(t[0]);return{...i,rows:n,pal:o,x:a?i.w-1-r:r,y:Math.round(t[1])}}var Jl=[{at:3,id:"clean-paste:cookie",name:"Fortune cookie",kind:"foods",rarity:"rare"},{at:8,id:"clean-paste:hat",name:"Paper hat",on:"head",rarity:"rare"},{at:15,id:"comfy-chat:p\
alette",name:"Palette cookie",kind:"foods",rarity:"rare"},{at:22,id:"clean-paste:clip",name:"Paper clip",on:"neck",rarity:"rare"},{at:30,id:"comfy-chat:beret",name:"Beret",on:"head",
rarity:"epic"},{at:38,id:"hwmon:ram",name:"Memory stick",kind:"foods",rarity:"epic"},{at:47,id:"comfy-chat:camera",name:"Camera",on:"neck",rarity:"epic"},{at:58,id:"hwmon:fan",name:"\
Little fan",on:"neck",rarity:"epic"},{at:70,id:"hwmon:propeller",name:"Propeller cap",on:"head",rarity:"legendary"}].map(e=>({kind:"wear",...e,reward:`snail-${e.id.replace(":","-")}`})),
ry=[{id:"story:pirate",name:"Pirate hat",kind:"wear",on:"head",rarity:"epic",reward:"story-map"}],Zl=new WeakMap,Rf=new WeakMap;function Bf(e){if(e.custom||!e.tailor)return;Zl.has(
e)||(Zl.set(e,new Map),Rf.set(e,{}));let t=Zl.get(e),a=Rf.get(e);for(let{id:i,name:o,kind:s,on:n,rarity:r,reward:h}of[...Jl,...ry]){let c=xr(i,e.id);if(!c||e[s].some(d=>d.id===i))continue;
let l=a[i]||={id:i,name:o,rarity:r,reward:h,auto:!1};if(s==="foods"){t.set(i,Ef(e,l,c));continue}let k=Xl(c,c.pin),f=e.slots||={},u=f[n]||=[];c.front&&(k.front=Xl(c.front,c.front.pin)),
e.tailor[n](i,k),u.push(i),e.wear.push(l),t.set(i,()=>{Fs(e.wear,l),Fs(u,i),e.tailor[n](i,null)})}}function jf(e,t,a){for(let i of Jl){if(i.at>a)return null;if(t.awards.includes(i.reward))continue;let o=e.filter(s=>s[i.kind].some(n=>n.id===i.id&&n.reward));if(o.length)return{award:i.
reward,all:o.map(s=>({pack:s,kind:i.kind,thing:s[i.kind].find(n=>n.id===i.id)}))}}return null}function Cf(e,t){let a=Jl.find(i=>!t.awards.includes(i.reward)&&e.some(o=>o[i.kind].some(
s=>s.id===i.id&&s.reward)));return a?Math.max(a.at,t.snail.all+1):0}var Mr=60,Mi={each:[15*Mr,90*Mr],runsOn:30,working:5*Mr,alone:5*Mr,snacks:[1,3],odds:{coin:15,coins:2.5,common:6,uncommon:3.6,rare:2,epic:.9,legendary:.5},coins:3,sure:15,topUp:.25},
Tf=["common","uncommon","rare","epic","legendary"];function hy(e,t,a,i=!1){let o=Object.fromEntries(Tf.map(s=>[s,[]]));for(let s of e){if(i)for(let n of gr(s.id))n.price&&!br(n,t.pets[s.
id],a)&&o[n.rarity].push({pack:s,kind:"emojis",thing:n});for(let n of uo)for(let r of s[n])wo(r)&&!r.season&&!r.from&&!Va(n,r,t.pets[s.id],a)&&o[ba(r)].push({pack:s,kind:n,thing:r})}
return o}function If(e,t,a,i=Math.random,o=!1){let[s,n]=Mi.snacks,r={snacks:s+Math.floor(i()*(n-s+1)),coins:0,find:null},h=jf(e,t,t.snail.all+1);if(h)return{...r,award:h.award,find:h.
all[Math.floor(i()*h.all.length)]};if(a.unlocked)return r;let c=hy(e,t,a,o),{odds:l}=Mi,k=(w,p)=>w.find(m=>(p-=l[m])<0),f=t.snail.dry+1>=Mi.sure,u=Tf.filter(w=>c[w].length),d=f&&u.
length?k(u,i()*u.reduce((w,p)=>w+l[p],0))||u[0]:k(Object.keys(l),i()*100);return d==="coin"||d&&!c[d]?.length&&d!=="coins"?r.coins=1:d==="coins"?r.coins=Mi.coins:d&&(r.find=c[d][Math.
floor(i()*c[d].length)]),r}var vr=e=>Number.isFinite(e)&&e>0?Math.min(1e7,Math.floor(e)):0,Nf=e=>/^\d{4}-\d\d-\d\d$/.test(e);function Xs(e){let t=e&&typeof e=="object"?e:{};return{
sec:vr(t.sec),day:Nf(t.day)?t.day:"",n:vr(t.n),all:vr(t.all),dry:vr(t.dry),since:Nf(t.since)?t.since:"",topped:t.topped===!0}}function Yf(e,t){return{...e.all!==t.all?e.all>t.all?e:
t:e.day!==t.day?e.day>t.day?e:t:e.sec>=t.sec?e:t,topped:e.topped||t.topped}}function Or(e,t){let a=e.day===t?e.n:0,i=Mi.each[a];return e.since?{k:1,ready:!0,left:0}:i===void 0?null:
{k:Math.min(1,e.sec/i),ready:e.sec>=i,left:Math.max(0,i-e.sec)}}function Df(e,t,a){return!Or(e,a)||e.since||(e.sec+=t,!Or(e,a).ready)?!1:(e.since=a,!0)}function Gf(e,t,a){let i=e.since||
t,o=e.day===i?e.n:0;return Object.assign(e,{sec:0,since:"",day:e.day>i?e.day:i,all:e.all+1,dry:a===null?e.dry:a?0:e.dry+1}),e.day===i&&(e.n=o+1),!o}var Hf=(e,{pack:t,kind:a,thing:i})=>{
e.pets[t.id].bought[sa(a,i.id)]=0};function ql(e,t){if(e.snail.topped)return 0;let a=Math.ceil(t*Mi.topUp);return e.snail.topped=!0,e.purse.made+=a,a}var ly=[2,1],Pf=2,cy=7,ky=10,fy=5,t0=3,Ye=(e,t)=>[e,t].sort().join("|"),Xo={"brick|nimbo":-6,"brick|nook":4,"nimbo|nook":2,"nook|noodle":5},dy=["play","cosy","share","music","help",
"trick","rob","stage","sorry","over"],uy=864e5,Vo=e=>typeof e=="string"&&/^\d{4}-\d\d-\d\d$/.test(e),Wr=e=>typeof e=="string"&&/^[a-z][\w-]{0,40}$/i.test(e),Sr=(e,t,a)=>Math.max(t,
Math.min(a,e)),$f=(e,t)=>Number.isFinite(e)?Sr(Math.floor(e),0,t):0,e0=(e,t)=>Math.round((Date.parse(t)-Date.parse(e))/uy),_r=e=>e&&typeof e=="object"?e:{},na=(e,t)=>e.bonds[t]??Xo[t]??
0,Qo=(e,t)=>e.ties?.[t],Rr=(e,t)=>na(e,t)<=-5?Qo(e,t)?.f||{by:"",day:"",tries:0,last:""}:null,wy=(e,t)=>e.split("|").includes(t),Lf=e=>[...new Set([...Object.keys(e.bonds),...Object.
keys(Xo)])],Zs=(e,t)=>Lf(e).filter(a=>wy(a,t)&&na(e,a)>=5).sort((a,i)=>na(e,i)-na(e,a)||(a<i?-1:1)).map(a=>a.split("|").find(i=>i!==t)),Er=(e,t)=>{let[a]=Zs(e,t);return a&&na(e,Ye(
t,a))>=10&&Zs(e,a)[0]===t?a:""},Ff=(e,t)=>Lf(e).filter(a=>na(e,a)<=-5&&(!t||a.split("|").every(i=>t.includes(i)))),zf=e=>{let t={};for(let[a,i]of Object.entries(_r(e)).slice(0,1e3)){
let[o,s]=a.split("|");s&&Wr(o)&&Wr(s)&&o!==s&&Ye(o,s)===a&&Number.isFinite(i)&&i&&(t[a]=Sr(Math.round(i),-12,12))}return t},Uf=e=>{let t={};for(let[a,i]of Object.entries(_r(e)).slice(
0,1e3)){let[o,s]=a.split("|"),n=_r(i),r=n.f&&_r(n.f);if(!Wr(o)||!Wr(s)||o===s||Ye(o,s)!==a)continue;let h={l:Vf((Array.isArray(n.l)?n.l:[]).filter(c=>Array.isArray(c)&&dy.includes(
c[0])&&[o,s].includes(c[1])&&Vo(c[2])).map(c=>c.slice(0,3)))};Vo(n.up)&&Object.assign(h,{up:n.up,got:$f(n.got,9)}),Vo(n.down)&&(h.down=n.down),r&&Vo(r.day)&&(h.f={by:[o,s].includes(
r.by)?r.by:"",day:r.day,tries:$f(r.tries,t0),last:Vo(r.last)?r.last:""}),t[a]=h}return t};function Kf(e){let t={},a={};for(let[i,o]of Object.entries(e).sort((s,n)=>n[1]-s[1])){let s=i.
split("|");if(a[i]=o,!(o<5)&&(a[i]=s.some(n=>(t[n]||0)>=3)?4:5,a[i]===5))for(let n of s)t[n]=(t[n]||0)+1}return a}var Js=(e,t)=>(e.ties||={})[t]||={l:[]},Ar=(e,t,a)=>{let i=Sr(a,-12,
12)||(t in Xo?1:0);i?e.bonds[t]=i:delete e.bonds[t]},py=["trick","rob","stage"],Vf=e=>{let t=o=>py.includes(o[0]),[a,i]=[e.filter(o=>!t(o)).slice(-3),e.filter(t).slice(-3)];return e.
filter(o=>a.includes(o)||i.includes(o))};function Qf(e,t,a,i,o){let s=Js(e,t);s.l=Vf([...s.l.filter(n=>n[0]!==a||n[1]!==i),[a,i,o]])}function Xf(e,t,a,{kind:i,who:o,today:s,here:n,
temper:r=!1,small:h=!1,sorry:c=!1}){if(!a)return"";let l=na(e,t),k=t.split("|");if(l<=-5||h&&l>=2)return"";let f=Js(e,t),u=k.map(y=>Zs(e,y).length);if(i&&Qf(e,t,i,o,s),a<0)return r&&
yy(e,t,s,n,c?Pf:Pf-1)?(my(e,t,o,s),"feud"):(f.down===s||(f.down=s,Ar(e,t,Math.max(-4,l-1))),"");let d=f.up===s&&f.got||0,w=ly[l>=5?1:0],p=Math.min(l+Sr(w-d,0,a),12);p>=5&&l<5&&u.some(
y=>y>=3)&&(p=Math.max(l,4)),l<5&&(p=Math.min(p,5)),Object.assign(f,{up:s,got:d+p-l});let m=Er(e,k[0])===k[1];return Ar(e,t,p),p>=5&&l<5?"friends":!m&&Er(e,k[0])===k[1]?"best":""}var yy=(e,t,a,i,o)=>{
let s=Ff(e,i),n=Qo(e,t)?.l.find(r=>r[0]==="sorry"||r[0]==="over");return na(e,t)<5&&s.length<o&&!s.some(r=>Qo(e,r)?.f?.day===a&&Qo(e,r).f.by)&&!(n&&e0(n[2],a)<fy)};function my(e,t,a,i){
Ar(e,t,-6),Js(e,t).f={by:a,day:i,tries:0,last:""}}function Zf(e,t,a,i){let o=Rr(e,Ye(t,a));return o&&o.by===t&&o.day!==i&&o.last!==i&&o.tries<t0?o.tries+1:0}function Jf(e,t,a,i){let o=Qo(
e,Ye(t,a))?.f;return!o||(o.last=i,++o.tries<t0)?!1:(Br(e,Ye(t,a),"sorry",t,i),!0)}var qf=(e,t,a)=>{let i=Rr(e,t);return!!i&&Vo(i.day)&&e0(i.day,a)>=cy};function Br(e,t,a,i,o){delete Js(
e,t).f,Ar(e,t,1),Qf(e,t,a,i,o)}function a0(e,t){let a=!1;for(let i of Ff(e)){let o=Qo(e,i)?.f;if(!o)Js(e,i).f={by:"",day:t,tries:0,last:""};else if(e0(o.day,t)>=ky)Br(e,i,"over",i.
split("|")[0],t);else if(o.day>t)o.day=t;else continue;a=!0}return a}var jr="story-map",ed=e=>typeof e=="string"&&e.length>0&&e.length<60,gy=e=>/^\d{4}-\d\d-\d\d$/.test(e),i0=e=>({by:e.by,day:e.day,...ed(e.egg)&&{egg:e.egg}}),td=e=>!!e&&ed(e.by)&&gy(
e.day);function Cr(e){let t=e&&typeof e=="object"?e:{},a={id:"map",parts:[]};if(t.id!=="map"||!Array.isArray(t.parts))return a;for(let o of t.parts.slice(0,5)){if(!td(o))break;a.parts.
push(i0(o))}a.parts.length===5&&td(t.end)&&(a.end=i0(t.end));let i=Math.min(Li(a),Math.floor(t.seen));return i>0&&(a.seen=i),a}var Li=e=>e.parts.length+(e.end?1:0);function ad(e,t){
let a=s=>(s.end||s.parts.at(-1))?.day||"",i=Li(e)!==Li(t)?Li(e)>Li(t)?e:t:a(t)<a(e)?t:e,o=Math.max(e.seen||0,t.seen||0);return o?{...i,seen:o}:i}function id(e,t,a){if(e.end)return 0;
let i=e.parts.length;return i?e.parts[i-1].day<t?i+1:0:a>=5?1:0}function od(e,{by:t,egg:a,day:i}){let o=i0({by:t,egg:a,day:i});e.parts.length<5?e.parts.push(o):e.end||=o}var sd=(e,t,a,i)=>e.
parts.length<5&&i<3&&e.parts.some(o=>o.by===t)&&a.some(o=>!e.parts.some(s=>s.by===o));var qs=["neck","head","hand"],ra=e=>String(e||"").split("+"),o0=(e,t)=>t.includes(e)||ra(e).some(a=>t.includes(a)),Zo=(e,t)=>qs.findIndex(a=>e.slots?.[a]?.includes(t));function Nr(e,t){
let a=ra(t);if(!a.every(o=>e.wear.some(s=>s.id===o)))return!1;if(a.length===1)return!0;let i=a.map(o=>Zo(e,o));return!a.includes(e.wear[0].id)&&i.every((o,s)=>o>=0&&(!s||o>i[s-1]))}
function Qa(e,t,a){let i=e.wear[0].id,o=Zo(e,a);if(o<0)return a;let s=qs.map((n,r)=>ra(t).find(h=>h!==i&&Zo(e,h)===r));return s[o]=a===i||s[o]===a?void 0:a,s.filter(Boolean).join("\
+")||i}function Jo(e,t,a){let i=ra(t),o=Zo(e,a);return i.includes(a)?!0:a===e.wear[0].id&&o>=0&&i.every(s=>Zo(e,s)>=0&&Zo(e,s)!==o)}var by=8,xy=8,Yr=10,Ks=20,ts=99,nd={on:!0,pets:[],muted:[],places:[],size:"medium",wander:"some",side:"auto",things:3,tidy:5,helpers:4,surprises:"sometimes",sleep:5,quiet:"off",panel:"\
side",quietTyping:!0,company:!0,photos:!0,askMe:!1,snail:!0,stories:!0,quietFrom:"",quietTo:"",bubbles:!0,eyes:!0,through:!1,shake:!1,snacks:!0,hunger:!0,wishes:!0,unlocked:!1,season:!0,
sound:!1,volume:5,ears:"single",updates:!0,post:null,without:[],rival:""},qo=e=>typeof e=="string"&&/^[a-z][a-z0-9-]{0,30}:[a-z][a-z0-9-]{0,30}$/.test(e),rd={size:["small","compact",
"medium","large","huge"],wander:["none","little","some","lots"],side:["auto","left","middle","right"],tidy:[1,5,15,0],surprises:["never","rarely","sometimes","often"],sleep:[1,5,15,
0],quiet:["off","calm","peek","hidden"],panel:["side","window"],ears:["stereo","single"]},My=["on","bubbles","quietTyping","snail","photos","askMe","stories","company","eyes","thro\
ugh","shake","snacks","hunger","wishes","season","unlocked","sound","updates"],A=(e,t,a)=>Math.max(t,Math.min(a,e)),Dr=(e,t,a,i=0)=>Math.abs(e-t)>i?Math.sign(e-t):a;function dd(e,t){
let a=(e^2654435769)>>>0;for(let i of`${t}`)a=Math.imul(a^i.charCodeAt(0),16777619)>>>0;return a=Math.imul(a^a>>>15,2246822507),a=Math.imul(a^a>>>13,3266489909),((a^a>>>16)>>>0)/2**
32}var Z=e=>e[Math.floor(Math.random()*e.length)],vy=e=>typeof e=="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(e),hd=(e,t)=>typeof e=="string"?e.replace(/[\u0000-\u001f\u007f]/g,"").
trim().slice(0,t):"",h0=e=>typeof e=="string"&&/^[a-z][\w-]{0,40}$/i.test(e),es=e=>/^[a-z][\w-]{0,40}$/i.test(e),ha=e=>Number.isFinite(e)?A(Math.floor(e),0,1e7):0,tn=(e,t)=>t.filter(
a=>Array.isArray(e)&&e.includes(a));function po(e,{ids:t,places:a,defaults:i={},fresh:o=[]}){let s=e&&typeof e=="object"?e:{},n={...nd,pets:t.slice(0,1),places:a.slice(0,1),...i};for(let l in rd)
rd[l].includes(s[l])&&(n[l]=s[l]);s.ears==="stereo"&&s.ownEars!==!0?n.ears=i.ears||nd.ears:s.ears==="stereo"&&(n.ownEars=!0);for(let l of My)typeof s[l]=="boolean"&&(n[l]=s[l]);Number.
isFinite(s.things)&&(n.things=A(Math.round(s.things),0,by)),Number.isFinite(s.helpers)&&(n.helpers=A(Math.round(s.helpers),0,xy)),Number.isFinite(s.volume)&&(n.volume=A(Math.round(
s.volume),0,Yr)),typeof s.rival=="string"&&/^[a-z]{0,20}$/.test(s.rival)&&(n.rival=s.rival);for(let l of["quietFrom","quietTo"])vy(s[l])&&(n[l]=s[l]);if(s.post&&typeof s.post=="obj\
ect"&&/^[\w.+-]{1,40}$/.test(s.post.v)&&(n.post={v:s.post.v,at:s.post.at>0&&Number.isFinite(s.post.at)?s.post.at:0,done:s.post.done===!0,hid:s.post.hid===!0}),Array.isArray(s.pets)){
let l=[...new Set(s.pets)].filter(k=>typeof k=="string"&&es(k));n.pets=[...l.filter(k=>t.includes(k)),...l.filter(k=>!t.includes(k)).slice(0,40)]}Array.isArray(s.muted)&&(n.muted=[
...new Set(s.muted)].filter(l=>typeof l=="string"&&/^[\w-]{1,40}:[\w-]{1,40}$/.test(l)).slice(0,2e3)),Array.isArray(s.without)&&(n.without=[...new Set(s.without)].filter(l=>typeof l==
"string"&&es(l)).slice(0,40));let r=l=>Array.isArray(l)?[...new Set(l)].filter(k=>qo(k)&&!a.includes(k)).slice(0,60):[],h=tn(s.places,a),c=a.filter(l=>(Array.isArray(s.knows)?!s.knows.
includes(l):o.includes(l))&&i.places?.includes(l));return h.length&&(n.places=tn([...h,...c],a)),n.places=[...tn(n.places,a),...r(s.places)],n.knows=[...a,...r(s.knows)],n}function on(e,t,a,i=0){
let o=t.x0+i,s=t.x1-i,n=a.x0+i,r=a.x1-i;return e<=o||s<=o?e+a.x0-t.x0:e>=s?e+a.x1-t.x1:r>n?n+(e-o)/(s-o)*(r-n):(n+r)/2}function ud(e,t,a,i=0){let o=c=>Math.max(c.x0-e,e-c.x1,0),s=t.
parts.reduce((c,l)=>o(l)<o(c)?l:c),n=a.parts.find(c=>c.key===s.key);if(n)return on(e,s,n,i);let[r,h]=[a.x0+i,a.x1-i];return h>r?Math.min(h,Math.max(r,e)):(r+h)/2}var wd=4,pd={done:6,
tool:1,helper:2,fed:3,play:2,game:6,secret:5,thing:2,badge:8},s0=e=>15*(e-1)**2,ka=e=>Math.min(Ks,1+Math.floor(Math.sqrt(Math.max(0,e)/15))),x6=e=>{let t=ka(e);return t>=Ks?1:(e-s0(
t))/(s0(t+1)-s0(t))},Tr=[3,7,12,18],Oy=7,l0=e=>Tr[e-1]??Tr[Tr.length-1]+Oy*(e-Tr.length),c0=e=>e.met.reduce((t,a)=>t+ka(e.pets[a].xp),0);function yd(e){let t=c0(e),a=1;for(;t>=l0(a);)
a++;return a}var sn=(e,t)=>(e.level||1)<=t,ni={common:{price:1,colour:"#667085",ink:"#ffffff",from:2},uncommon:{price:2,colour:"#2e7d4f",ink:"#ffffff",from:4},rare:{price:3,colour:"\
#2b6cb0",ink:"#ffffff",from:6},epic:{price:5,dear:6,colour:"#7c3fc4",ink:"#ffffff",from:8},legendary:{price:8,dear:10,colour:"#f2b632",ink:"#2a1c04",from:9}},ld=Object.keys(ni),_y=Math.
max(...Object.values(ni).map(e=>e.dear||e.price)),md=5,gd=1,uo=["wear","colours","foods"],Gr=e=>e-1+2*Math.floor(e/5),ba=e=>Object.hasOwn(ni,e.rarity||"")?e.rarity:"common",wo=(e,t=!1)=>{
let a=ni[ba(e)];return e.rarity&&!e.reward?t&&a.dear||a.price:0},M6=e=>[...e].sort((t,a)=>!!t.rarity-!!a.rarity||ld.indexOf(ba(t))-ld.indexOf(ba(a))),sa=(e,t)=>`${e}:${t}`,Va=(e,t,a,i)=>sa(
e,t.id)in a.bought||!t.reward&&(i.unlocked||!wo(t)),Ui=(e,t,a)=>!t.reward||sa(e,t.id)in a.bought,v6=(e,t,a)=>t.reward==="tip"&&!Ui(e,t,a);function as(e,t,a){let i=uo.flatMap(o=>e[o].
filter(s=>(a.includes(s.reward)||a.includes(s.gift))&&!(sa(o,s.id)in t.bought)).map(s=>[o,s]));for(let[o,s]of i)t.bought[sa(o,s.id)]=0;return i.map(o=>o[1])}var n0=e=>Object.values(
e).reduce((t,a)=>t+a,0),k0=e=>[...Object.values(e.pets),...Object.values(e.away)].reduce((t,a)=>t+Gr(ka(a.xp))-n0(a.bought||{}),e.purse.found+e.purse.made-n0(e.purse.rooms)-n0(e.purse.
trips)),Hr=e=>Math.max(0,k0(e)),f0=e=>e.getMonth()===11||e.getMonth()===0&&e.getDate()<=6,cd=e=>+e.slice(0,2)*60+ +e.slice(3);function Wy(e,t){if(!e.quietFrom||!e.quietTo||e.quietFrom===
e.quietTo)return!1;let a=t.getHours()*60+t.getMinutes(),i=cd(e.quietFrom),o=cd(e.quietTo);return i<o?a>=i&&a<o:a>=i||a<o}var Pr=(e,t=new Date)=>e.quiet!=="off"?e.quiet:Wy(e,t)?"pee\
k":"off",is=e=>[11,0,1].includes(e.getMonth()),O6=e=>is(e)?"winter":["spring","summer","autumn"][Math.floor((e.getMonth()-2)/3)];function Ey(e){let t=e%19,a=Math.floor(e/100),i=e%100,
o=(19*t+a-Math.floor(a/4)-Math.floor((a-Math.floor((a+8)/25)+1)/3)+15)%30,s=(32+2*(a%4)+2*Math.floor(i/4)-o-i%4)%7,n=Math.floor((t+11*o+22*s)/451),r=o+s-7*n+114;return new Date(e,Math.
floor(r/31)-1,r%31+1)}var si=e=>(e.getMonth()+1)*100+e.getDate(),kd=e=>Math.round((new Date(e.getFullYear(),e.getMonth(),e.getDate())-Ey(e.getFullYear()))/864e5),r0={newyear:{on:!0,
is:e=>si(e)>=1231||si(e)<=102,big:()=>!0},valentine:{on:!0,is:e=>si(e)>=207&&si(e)<=215,big:e=>si(e)===214},easter:{on:!0,is:e=>{let t=kd(e);return t>=-14&&t<=1},big:e=>kd(e)>=0},halloween:{
on:!0,is:e=>si(e)>=1015&&si(e)<=1031,big:e=>si(e)>=1030},christmas:{on:!0,is:f0,big:e=>si(e)>=1224&&si(e)<=1226},winter:{on:!0,is},spring:{is:e=>[2,3,4].includes(e.getMonth())},summer:{
is:e=>[5,6,7].includes(e.getMonth())},autumn:{is:e=>[8,9,10].includes(e.getMonth())}},Ay=(e,t=new Date)=>!!r0[e.season]?.is(t);function bd(e,t,a=new Date){let i=uo.flatMap(o=>e[o].
filter(s=>wo(s)&&Ay(s,a)&&!(sa(o,s.id)in t.bought)).map(s=>[o,s]));for(let[o,s]of i)t.bought[sa(o,s.id)]=0;return i.map(o=>o[1])}function Sy(e,t,a=new Date){let i;for(let o of t.season?
Object.keys(r0):[]){let{on:s,is:n,big:r}=r0[o];if(!s||!n(a))continue;let h=e.wear.filter(l=>l.season===o&&l.auto!==!1),c=h.filter(l=>!!e.slots?.full?.includes(l.id)==!!r?.(a));if(c.
length)return c[a.getDate()%c.length];r&&(i||=h[a.getDate()%h.length])}return i}var Ry=(e,t)=>{let a=ra(t),i=a.filter(o=>!qo(o)||e.wear.some(s=>s.id===o));return a.length<=qs.length&&
(!i.length||Nr(e,i.join("+")))},fd=45;function ri(e,t,a,i=new Date){let o=Sy(e,a,i),s=h=>{let c=e.wear.find(l=>l.id===h);return!!c&&(c===o||Va("wear",c,t,a))},n=t.wear&&ra(t.wear).
filter(h=>!qo(h)||e.wear.some(c=>c.id===h));return n&&!n.length?e.wear[0].id:n&&Nr(e,n.join("+"))&&n.every(s)?n.join("+"):((t.bare?(i-new Date(`${t.bare}T00:00`))/864e5:fd)<fd?e.wear[0]:
o||e.wear[0]).id}var yo=(e,t,a)=>e.colours.find(i=>i.id===t.colour&&Va("colours",i,t,a))?.id||e.colours[0]?.id||"",ze=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}\
-${String(e.getDate()).padStart(2,"0")}`;function xd(e,t=new Date){let a=ze(t),i=new Date(t);return i.setDate(i.getDate()-1),e.day===a?!1:(e.days=e.day===ze(i)?e.days+1:1,e.day=a,!0)}
var $r=90,Md=(e,t)=>t.hunger&&e.empty>=$r,By=e=>Object.fromEntries(Object.entries(e&&typeof e=="object"?e:{}).filter(([t,a])=>/^[a-z][\w:-]{0,40}$/.test(t)&&ha(a)>0).slice(0,200).map(
([t,a])=>[t,ha(a)]));function d0(e,{name:t,xp:a,wear:i,colour:o,place:s,at:n}={}){let r=Fi({pets:{[e.id]:{name:t,xp:a,wear:i,colour:o,place:s,at:n}}},[e]).pets[e.id];for(let[h,c]of[
["wear",ra(r.wear)],["colours",[r.colour]]])for(let l of c)e[h].some(k=>k.id===l)&&(r.bought[sa(h,l)]=0);return r}var Ir=(e,t)=>Object.fromEntries(Object.entries(e&&typeof e=="obje\
ct"?e:{}).filter(([a])=>t(a)).map(([a,i])=>[a,Math.min(_y,ha(i))])),en=e=>/^\d{4}-\d\d-\d\d$/.test(e),jy=e=>{let t=e&&typeof e=="object"?e:{};return{found:ha(t.found),made:ha(t.made),
rooms:Ir(t.rooms,es),trips:Ir(t.trips,es),day:en(t.day)?t.day:"",lucky:ha(t.lucky),won:en(t.won)?t.won:""}};function Fi(e,t){let a=e&&typeof e=="object"?e:{},i={v:1,met:[],anew:ha(
a.anew),pets:{},away:{},purse:jy(a.purse),bonds:zf(a.bonds),ties:Uf(a.ties)};a.ties||(i.bonds=Kf(i.bonds)),a.pace&&(i.pace=Pl(a.pace)),a.snail&&(i.snail=Xs(a.snail)),en(a.wish?.day)&&
(i.wish={day:a.wish.day,had:a.wish.had===!0}),a.story&&(i.story=Cr(a.story)),i.awards=Array.isArray(a.awards)?[...new Set(a.awards.filter(h0))].slice(0,40):[];for(let s of t){let n=a.
pets?.[s.id]||a.away?.[s.id]||{};i.pets[s.id]={name:hd(n.name,24),xp:ha(n.xp),wear:n.wear&&Ry(s,n.wear)?n.wear:"",colour:s.colours.some(c=>c.id===n.colour)||qo(n.colour)?n.colour:"",
back:typeof n.back=="string"&&es(n.back)?n.back:"",snacks:{...Object.fromEntries(Object.entries(n.snacks||{}).filter(([c,l])=>qo(c)&&ha(l)>0).slice(0,100).map(([c,l])=>[c,Math.min(
ts,ha(l))])),...Object.fromEntries(s.foods.map((c,l)=>[c.id,n.snacks?Math.min(ts,ha(n.snacks[c.id])):l===0?3:0]))},empty:Math.min($r,ha(n.empty)),place:hd(n.place,24),at:Number.isFinite(
n.at)?A(n.at,0,1):null,secrets:tn(n.secrets,s.secrets.map(c=>c.id)),badges:tn(n.badges,s.achievements.map(c=>c.id)),n:By(n.n),again:ha(n.again),bare:en(n.bare)?n.bare:"",day:en(n.day)?
n.day:"",days:ha(n.days)},i.pets[s.id].medals=ff(n.medals,s,i.pets[s.id]);let r=i.pets[s.id],h=Object.fromEntries(uo.flatMap(c=>s[c].map(l=>[sa(c,l.id),l])));r.bought=n.bought?Ir(n.
bought,c=>c in h||Mf(c)||qo(c.slice(c.indexOf(":")+1))):Object.fromEntries(Object.entries(h).filter(([,c])=>wo(c)&&ka(r.xp)>=(c.level||ni[ba(c)].from)).map(([c])=>[c,0])),as(s,r,i.
awards)}for(let[s,n]of Object.entries({...a.away,...a.pets}).slice(0,60))!i.pets[s]&&es(s)&&n&&typeof n=="object"&&(i.away[s]={...n,xp:ha(n.xp),bought:n.bought&&Ir(n.bought,()=>!0),
here:n.here??!!a.met?.includes?.(s)});let o=t.filter(s=>!s.custom).map(s=>s.id);return i.met=Array.isArray(a.met)?[...new Set([...a.met,...o.filter(s=>a.away?.[s]?.here)])].filter(
s=>o.includes(s)):o.some(s=>i.pets[s].xp>0)?o:[],i}function vd(e,t,a){let i=Fi(e,a),o=Fi(t,a);i.met=i.anew===o.anew?[...new Set([...i.met,...o.met])]:i.anew>o.anew?i.met:o.met;let s=d=>Object.
values(d.pets).reduce((w,p)=>w+p.xp,0),n=(d,w)=>w.split("|").reduce((p,m)=>p+(d.pets[m]?.again||d.away[m]?.again||0),d.anew*1e6),r=s(o)>s(i),[h,c]=[i.bonds,o.bonds],[l,k]=[i.ties,o.
ties];i.bonds={},i.ties={};for(let d of new Set([h,c,l,k].flatMap(Object.keys))){let w=n(o,d)-n(i,d),p=w?w>0:r?d in c||d in k:!(d in h||d in l),[m,y]=p?[c[d],k[d]]:[h[d],l[d]];m&&(i.
bonds[d]=m),y&&(i.ties[d]=y)}if(o.anew>i.anew)i.away=o.away;else if(o.anew===i.anew)for(let[d,w]of Object.entries(o.away))i.away[d]?.xp>=w.xp||(i.away[d]=w);let[f,u]=[i.purse,o.purse];
if(o.anew>i.anew)i.purse=u;else if(o.anew===i.anew){let d=f.day>=u.day?f:u;i.purse={found:Math.max(f.found,u.found),made:Math.max(f.made,u.made),rooms:{...u.rooms,...f.rooms},trips:{
...u.trips,...f.trips},day:d.day,lucky:f.day===u.day?Math.max(f.lucky,u.lucky):d.lucky,won:f.won>=u.won?f.won:u.won}}o.snail&&(!i.snail||o.anew>i.anew)?i.snail={...o.snail,topped:o.
snail.topped||!!i.snail?.topped}:o.snail&&o.anew===i.anew&&(i.snail=Yf(i.snail,o.snail)),o.wish&&!(i.wish?.day>o.wish.day)&&(i.wish={day:o.wish.day,had:o.wish.had||i.wish?.day===o.
wish.day&&i.wish.had}),o.story&&(!i.story||o.anew>i.anew)?i.story=o.story:o.story&&o.anew===i.anew&&(i.story=ad(i.story,o.story)),i.pace&&o.pace?i.pace=gf(i.pace,o.pace):o.pace&&(i.
pace=o.pace),i.anew=Math.max(i.anew,o.anew);for(let d of a){let w=i.pets[d.id],p=o.pets[d.id],m=i.pets[d.id]=p.xp>w.xp?p:w;if(w.again!==p.again){i.pets[d.id]=w.again>p.again?w:p;continue}
m.n=Object.fromEntries([...new Set([...Object.keys(w.n),...Object.keys(p.n)])].map(g=>[g,Math.max(w.n[g]||0,p.n[g]||0)]));for(let g of["secrets","badges"])m[g]=d[g==="badges"?"achi\
evements":g].map(b=>b.id).filter(b=>w[g].includes(b)||p[g].includes(b));m.medals=df(w.medals,p.medals),m.bought={...p.bought,...w.bought};let y=w.day>p.day?w:w.day<p.day?p:w.days>p.
days?w:p;[m.day,m.days]=[y.day,y.days]}i.awards=[...new Set([...i.awards,...o.awards])];for(let d of a)as(d,i.pets[d.id],i.awards);return i}var dr=(e,t,a)=>!e||!t||a===t||a.includes(
t)&&e.includes(a)?e:e.replaceAll(t,()=>a).replaceAll(t.toUpperCase(),()=>a.toUpperCase());var Cy=/^(happy|done|tap-)/,Od=24,Ny=/^(walking|rolling|jumping)$/,os=class{constructor(t,a,{look:i=0,x:o=a.x,surface:s=a.key,sink:n=1,below:r=!1,watch:h=null}={}){Object.assign(this,
{world:t,pet:a,pack:a.pack.little,look:i,x:o,surface:s,sink:n,below:r,watch:h,side:0,pace:1,lift:0,back:0,size:1,dir:-1,state:"resting",opts:{},left:1/0,f:0,seen:-1,start:I(),moves:[],
alive:!0,done:null}),this.canvas=Ft("canvas","pxm-little",t.layer),this.canvas.onclick=()=>{t.touched=I(),this.onclick?this.onclick():this.lift===0&&!this.leaving&&this.hop()},t.littles.
add(this)}get cell(){return cr(this.world.unit,this.pack.scale)}get ground(){return this.world.surface(this.surface)}set(t,a={},i=1/0){return this.done?.(),this.done=null,Object.assign(
this,{state:t,opts:a,start:I(),seen:-1,left:i===1/0?1/0:i*this.pack.total(this.look,t)}),this}play(t,a=1,i){return this.set(t,i,a),new Promise(o=>{this.done=o})}tempo(t){let a=I();
this.start=a-(a-this.start)*this.pace/t,this.pace=t}over(t,a){return new Promise(i=>{this.moves.push({t0:I(),ms:this.world.still?1:t,fn:a,ok:i}),this.world.wake?.()})}get aside(){return!this.
below&&!this.lift&&!!this.ground&&!this.world.still}get nearer(){return this.world.nearer(this.ground,this.x)}past(t){let a=this.ground,i=this.pack;return t>0?a.x1+i.w*this.cell:a.
x0-i.w*this.cell}async scurry(t){let a=this.x,i=Math.abs(t-a)/(this.pack.speed*this.cell)*1e3;this.dir=t>a?1:-1,this.pace=A(i/1500,1,4),this.set(this.pack.rolls?"rolling":"walking"),
this.canvas.classList.add("pxm-back"),this.way=[a,t],await this.over(Math.min(1500,i),o=>{this.x=N(...this.way,o)}),this.canvas.classList.remove("pxm-back"),this.pace=1}ledge(t){return this.
world.ledge(this.ground,t)}async leap(t,a){let i=this.ground,o=this.pack,s=t>0?i.x1-6:i.x0+6,n=s+t*46*this.world.unit,r=this.world.bottom(n)-i.y+o.h*this.cell,h=A(260+Math.sqrt(r)*
26,420,1e3);this.dir=a?t:-t,this.set("jumping"),this.sink=0,await this.over(h,c=>{let l=a?c:1-c;this.x=N(s,n,l),this.lift=26*this.world.unit*q(Math.min(1,l*1.6))-r*Math.max(0,l*1.25-
.25)**2}),a||(this.lift=0)}async rise(t=0){if(!this.aside||this.sink!==1)return this.up();let a=this.x,i=t||this.nearer;if(this.ledge(i)){await this.leap(i,!1),await this.scurry(a),
this.set("resting");return}this.x=this.past(i),this.side=i,this.sink=0,await this.scurry(a),this.side=0,this.set("resting")}async duck(t=0){if(!this.aside||this.sink)return this.under();
let a=this.side||t||this.nearer;if(!this.side&&this.ledge(a)){await this.scurry(a>0?this.ground.x1-6:this.ground.x0+6),this.ground&&await this.leap(a,!0),this.lift=0,this.sink=1;return}
this.side=a,await this.scurry(this.past(a)),this.sink=1,this.side=0}up(){let t=this.sink;return this.over(300,a=>{this.sink=N(t,0,a)})}under(){let t=this.sink;return this.over(300,
a=>{this.sink=N(t,1,a)})}async walk(t,a="walking",i){let o=this.x,s=Math.abs(t-o);s<3||(this.dir=t>o?1:-1,this.set(a,i),this.way=[o,t],await this.over(s/(this.pack.speed*this.cell)*
1e3,n=>{this.x=N(...this.way,n)}),this.set("resting"))}async jump(t,a=0,i=30){let o=this.x,s=this.lift;Math.abs(t-o)>4&&(this.dir=t>o?1:-1),this.set("jumping"),this.world.sounds.effect(
"hop",{x:o,loud:.35,pitch:1.5}),this.way=[o,t],await this.over(420,n=>{this.x=N(...this.way,n),this.lift=N(s,a,n)+i*q(n)}),this.set("resting")}async hop(t=22){let a=this.state,i=this.
opts,o=this.lift;this.set("happy"),await this.over(420,s=>{this.lift=o+t*q(s)}),this.state==="happy"&&this.set(a,i)}async leave(){if(this.leaving)return;this.leaving=!0,this.moves=
[];let t=this.lift;t&&await this.over(260,a=>{this.lift=t*(1-a*a)}),await this.duck(this.on),this.remove()}remove(){this.alive=!1,this.world.littles.delete(this),this.canvas.remove()}step(t){
if(this.moves.length){let c=this.moves;this.moves=[];for(let l of c){let k=Math.min(1,(t-l.t0)/l.ms);l.fn(k),k<1?this.moves.push(l):l.ok()}}if(!this.alive)return;let a=this.pack,i=this.
world.still?20:Math.max(0,Math.floor((t-this.start)/1e3*a.fps*this.pace)),o=this.cell*this.size,s=this.ground,n=this.canvas.style;if(i>=this.left){let c=this.done;this.done=null,this.
left=1/0,this.set("resting"),c?.();return}if(this.watch&&!Ny.test(this.state)&&(this.dir=Dr(this.watch(),this.x,this.dir,6*this.world.unit)),i!==this.seen||o!==this.wide||this.dir!==
this.drawn){let c=Math.min(3,Math.floor(i/Od)+1);Cy.test(this.state)&&(this.seen<0||Math.floor(this.seen/Od)+1<c)&&this.world.sounds.small(this),this.seen=i,this.wide=o,this.drawn=
this.dir;let l=a.draw(this.look,this.state,i,{dir:this.dir,like:this.pet.player?.dress,...this.opts});re(this.canvas,l.w,l.h,l.px),n.width=l.w*o+"px",this.flip=l.flip}if(!s){n.visibility=
"hidden";return}let r=Q(this.sink)*a.feet.y*o,h=this.lift<0?this.world.behind(this.x,s.y-this.lift):0;n.visibility=this.sink>=1?"hidden":"",n.transform=`translate(${zt(this.x-a.feet.
x*o)}px,${zt(s.y-a.feet.y*o-this.lift-this.back+r)}px)${this.flip?` translateX(${2*a.feet.x*o}px) scaleX(-1)`:""}`,n.clipPath=Gi({left:this.x-(this.flip?a.w-a.feet.x:a.feet.x)*o,wide:a.
w*o,side:this.side,edge:this.side>0?s.x1:s.x0,flip:this.flip,low:r+h&&Math.max(0,(a.h-a.feet.y)*o+r+h)})}},Lr=class{constructor(t){this.world=t,this.jobs=new Map,this.trail=new WeakMap}sync(t){
let a=this.world,i=a.pets[0];for(let[o,s]of this.jobs)(!i||!t.includes(o)||s.pet!==i)&&(this.jobs.delete(o),this.home(s));if(i){for(let o of t)if(!this.jobs.has(o)){let s=[...this.
jobs.values()].map(h=>h.slot),n=0;for(;s.includes(n);)n++;let r=new os(a,i,{look:a.nextLook()});r.slot=n,r.on=this.trail.get(i)?.dir?-this.trail.get(i).dir:n%2?-1:1,r.x=i.x+r.on*1e4,
this.jobs.set(o,r),r.due=!0}this.jobs.size&&a.most(i,"crew",this.jobs.size)}}async home(t){t.busy=!0,t.state==="walking"&&this.stop(t),await t.play("done"),await new Promise(a=>V(a,
(t.slot||0)*160)),await t.leave()}friend(t,a){let i=new os(this.world,t,{look:this.world.nextLook(),x:a,below:!0});return i.slot=this.jobs.size,i.on=a<t.x?-1:1,i.friend=I()+6e4,this.
jobs.set("friend"+i.friend,i),i}places(t){let a=t.ground,i=[...this.jobs.values()].filter(k=>k.pet===t),o=new Map;if(!a||!i.length)return o;let s=i[0].pack.gap*i[0].cell,n=a.x0+s/2,
r=a.x1-s/2,h=k=>t.half+s*(k+.7),c=new Map([-1,1].map(k=>[k,i.filter(f=>f.on===k).sort((f,u)=>(f.x-u.x)*k)])),l=(k,f)=>k>0?t.x+h(f)<=r:t.x-h(f)>=n;if(!this.trail.get(t)?.dir)for(let k of[
-1,1])for(let[f,u]=[c.get(k),c.get(-k)];f.length&&!l(k,f.length-1)&&l(-k,u.length);){let d=f.pop();d.on=-k,u.push(d)}for(let k of[-1,1])c.get(k).forEach((f,u)=>o.set(f,A(t.x+k*h(u),
n,r)));return o}going(t,a){let i=this.trail.get(t),o=i&&i.key===t.key?t.x-i.x:0;return!i||i.key!==t.key?(this.trail.set(t,{key:t.key,x:t.x,way:0,dir:0,speed:0,rest:0}),0):(i.x=t.x,
Math.abs(o)<.05?(i.rest+=a,i.rest>.25&&(i.dir=i.way=i.speed=0)):(i.rest=0,i.way=Math.sign(o)===Math.sign(i.way)?i.way+o:o,i.speed=Math.abs(o)/a,Math.abs(i.way)>5*this.world.unit&&(i.
dir=Math.sign(o))),i.dir)}step(t){let a=A((t-(this.t??t))/1e3,.001,.1);this.t=t;for(let i of new Set([...this.jobs.values()].map(o=>o.pet)))this.follow(i,a,t)}follow(t,a,i){let o=this.
world.unit,s=!t.on||t.held||t.air||t.roof||t.sink,n=this.going(t,a),r=t.ground;if(n&&!s){for(let c of this.jobs.values())if(c.pet===t&&c.on===n){let l=t.x-n*(t.half+c.pack.gap*c.cell*
.7);l>=r.x0&&l<=r.x1&&(c.on=-n)}}let h=this.places(t);for(let[c,l]of this.jobs){if(l.pet!==t)continue;if(l.friend&&i>l.friend){this.jobs.delete(c),this.home(l);continue}if(l.due){if(t.
side)continue;l.due=!1,l.surface=t.key,l.x=h.get(l)??t.x,l.rise(l.on)}if(l.busy||l.moves.length)continue;if(l.surface!==t.key&&t.on&&!t.roof){l.busy=!0,l.duck().then(()=>(l.surface=
t.key,l.x=this.places(t).get(l)??l.x,l.rise(l.on))).then(()=>{l.busy=!1});continue}if(s||!h.has(l)){l.state==="walking"&&this.stop(l);continue}let k=h.get(l)-l.x,f=Math.abs(k),u=Math.
sign(k);if(this.world.still)l.x=h.get(l);else if(f>(l.state==="walking"?1:n?4:l.friend?24:10)){let w=l.pack.speed*l.cell,p=t.half+l.pack.gap*l.cell*.5,m=(l.x-t.x)*l.on,y=m<p,g=Math.
max(w,(this.trail.get(t).speed||0)*1.15,y?w*3.5:Math.min(f*3,w*3));l.state!=="walking"&&l.set("walking"),l.dir=u,l.tempo(A(g/w,1,3)),l.x+=u*Math.min(f,g*a),l.back=y?4*o*q(A((m+p)/(2*
p),0,1)):0,l.canvas.classList.toggle("pxm-back",y);continue}if(l.state==="walking"&&this.stop(l),n)continue;l.dir=t.x>l.x?1:-1;let d=l.friend?"resting":"working";l.state!==d&&l.state!==
"happy"&&l.set(d)}}stop(t){t.tempo(1),t.back=0,t.canvas.classList.remove("pxm-back"),t.set("resting")}};var Fr=class{constructor(t,a,i){Object.assign(this,{world:t,pack:a,surface:i,x:0,dir:1,lift:0,side:0,alive:!0,moves:[],bubble:null,scene:!0}),this.canvas=Ft("canvas","pxm-extra",t.
layer),this.canvas.ariaHidden="true",this.canvas.style.visibility="hidden",this.player=new zo(a,this.canvas,()=>t.still),this.pet=this,this.loop(a.states.idle[0]),t.littles.add(this)}get name(){
return this.world.save.pets[this.pack.id]?.name||this.pack.name}get high(){return this.pack.body.h*this.cell}get y(){return this.ground.y-this.lift}get cell(){return this.world.unit}get half(){
return this.pack.body.w/2*this.cell}get ground(){return this.world.surface(this.surface)}hop(){}play(t,a){return this.player.play(t,a,I())}loop(t,a={}){this.player.play(t,{...a,cycles:0},
I())}do(t,a=9e3){return Promise.race([Promise.resolve(t(this)),new Promise(i=>V(i,a))])}over(t,a){return new Promise(i=>{this.moves.push({t0:I(),ms:this.world.still?1:t,fn:a,ok:i})})}say(t,a,i=4500){
if(this.hush(),!this.world.settings.bubbles||this.leaving)return;let o=this.bubble=Ft("div","pxm-say",this.world.layer);o.setAttribute("role","status"),o.textContent=this.world.line(
t),V(()=>{this.bubble===o&&this.hush()},i)}hush(){let t=this.bubble;this.bubble=null,t&&(t.classList.add("pxm-fade"),V(()=>t.remove(),200))}ledge(t){return this.world.ledge(this.ground,
t)}past(t){let a=this.ground;return t>0?a.x1+this.pack.feet.x*this.cell:a.x0-this.pack.feet.x*this.cell}async walk(t,a="walk"){let i=this.x,o=this.pack.moves[a]||this.pack.moves.walk;
Math.abs(t-i)<1||(this.dir=t>i?1:-1,this.loop(o.id),this.way=[i,t],await this.over(Math.abs(t-i)/(o.speed*this.cell*this.pack.fps(o.id))*1e3,s=>{this.x=N(...this.way,s)}),this.way=
null,this.loop(this.pack.states.idle[0]))}async leap(t,a){let i=this.ground,o=t>0?i.x1-this.half:i.x0+this.half,s=o+t*80*this.cell,n=this.world.bottom(s)-i.y+this.pack.H*this.cell;
this.dir=a?t:-t,this.loop(this.pack.states.leap[0]),await this.over(A(300+Math.sqrt(n)*28,500,1100),r=>{let h=a?r:1-r;this.x=N(o,s,h),this.lift=34*this.cell*q(Math.min(1,h*1.6))-n*
Math.max(0,h*1.25-.25)**2}),a||(this.lift=0)}async arrive(t,a){this.world.still?(this.x=t,this.dir=-a):this.ledge(a)?(this.x=this.past(a),await this.leap(a,!1)):(this.x=this.past(a),
this.side=a),await this.walk(t,"run"),this.side=0,this.dir=-a}async leave(t){if(this.leaving)return;this.leaving=!0,this.moves=[],this.hush();let a=this.ground;a&&!this.world.still&&
(t=this.side||t||this.world.nearer(a,this.x),!this.side&&this.ledge(t)?(await this.walk(t>0?a.x1-this.half:a.x0+this.half),this.ground&&await this.leap(t,!0)):(this.side=t,await this.
walk(this.past(t),"run"))),this.remove()}remove(){this.alive=!1,this.world.littles.delete(this),this.player.settle(!1),this.canvas.remove(),this.hush()}step(t){let a=this.moves;this.
moves=[];for(let l of a){let k=Math.min(1,(t-l.t0)/Math.max(1,l.ms));l.fn(Math.max(0,k)),k<1?this.moves.push(l):l.ok()}if(!this.alive)return;let i=this.pack,o=this.cell,s=this.ground,
n=this.canvas.style,r=s&&this.lift<0?this.world.behind(this.x,s.y-this.lift):0,h=i.turn==="flip"&&this.dir*i.faces<0;if(h!==this.flip&&(this.player.redraw=!0),this.flip=h,this.player.
step(t,{flip:h}),!s)return this.remove();n.visibility=this.world.mode()==="hidden"?"hidden":"",n.width=i.W*o+"px",n.transform=`translate(${zt(this.x-i.feet.x*o)}px,${zt(s.y-i.feet.
y*o-this.lift)}px)${h?` translateX(${2*i.feet.x*o}px) scaleX(-1)`:""}`,n.clipPath=Gi({left:this.x-(h?i.W-i.feet.x:i.feet.x)*o,wide:i.W*o,side:this.side,edge:this.side>0?s.x1:s.x0,flip:h,
low:r&&(i.H-i.feet.y)*o+r});let c=this.bubble;if(c){let l=this.world.view(this.x,s.y-1),k=A(this.x-c.offsetWidth/2,l.x0+6,Math.max(l.x0+6,l.x1-c.offsetWidth-6)),f=Math.max(l.y0+6,s.
y-this.lift-(i.body.h+5)*o-c.offsetHeight);c.style.transform=`translate(${Math.round(k)}px,${Math.round(f)}px)`}}};var xa=e=>{if(e.busy!=="secret"&&e.busy!=="group")return null;let t=e.scene?.open?e.scene:e.part?.open?e.part:null;return t&&!t.crowd?.has(e)?t:null},Wd=e=>[...new Set(e.map(xa).filter(
Boolean))],Ty=e=>{let t=e.some(xa);return e.map(a=>{let i=xa(a);return i&&a.under&&!a.held?1:a.held||(i?i.thief===a||i.star===a:a.first&&!t)?3:i||!t?2:1})},_d=new WeakMap,vi=(e,t)=>{
_d.get(e)!==t&&(_d.set(e,t),t.root.after(e));let a=t.tier??2;e.style.zIndex!=a&&(e.style.zIndex=a)},Iy=(e,t)=>!e.gone&&!t.gone&&Math.abs(e.x-t.x)<(e.half+t.half)*1.2&&Math.abs(e.y-
t.y)<Math.max(e.high,t.high);function Ed(e){let t=Ty(e),a=o=>o.held||xa(o),i=(o,s,n,r)=>o>n||o===n&&s>r;e.forEach((o,s)=>{let n=o.tier??2,r=t[s];n===r||e.some((c,l)=>{let k=c.tier??
2;return c!==o&&!a(o)&&!a(c)&&i(n,s,k,l)!==i(r,s,k,l)&&Iy(o,c)})||(o.tier=r,o.root.classList.toggle("pxm-behind",r===1),o.root.classList.toggle("pxm-top",r===3))})}var nn=e=>Math.max(
e.half,(e.pack.body.reach||0)*e.cell),Yy=e=>e.world?.surface(e.key)?.y-e.y>e.high,rn=(e,t)=>{let a=t.filter(n=>xa(n)===e&&!n.gone&&!n.side&&n!==e.apart&&n.key===e.pet.key&&!Yy(n)),
i=e.world.unit,o=1/0,s=-1/0;for(let n of a){let r=n===e.pet&&n.busy==="secret"?Math.max(n.half,n.pack.W/2*n.cell*.8):nn(n)+2*i;o=Math.min(o,n.x-r),s=Math.max(s,n.x+r)}return[o,s]},
zr=(e,[t,a],[i,o])=>e.x+e.half<=t||e.x-e.half>=a?void 0:[t-e.half-4,a+e.half+4].filter(n=>n>=i&&n<=o).sort((n,r)=>Math.abs(n-e.x)-Math.abs(r-e.x))[0];function Sd({w:e,h:t,px:a}){let i=e,o=0,s=t,n=0;a.forEach((c,l)=>{if(!c)return;let k=l%e,f=Math.floor(l/e);i=Math.min(i,k),o=Math.max(o,k),s=Math.min(s,f),n=Math.max(n,f)});let r=o-
i+1,h=n-s+1;return{w:r,h,px:Array.from({length:r*h},(c,l)=>a[(s+Math.floor(l/r))*e+i+l%r])}}var Rd=(e,t)=>!!e.hands&&!e.hands.up&&["umbrella","pinwheel","marsh"].includes(t);function ss(e,t,a,i){
let{hands:o}=e;if(!o)return"";if(e===t)return a;let s=i&&t.thing.length>1?Object.values(i).join(",")+" ":"",n=t.id+" "+s+a;return o.items[n]||Ze(e,n,t.thing(a,i)),n}function Ze({hands:e},t,a,i=!1){
let o=a&&Sd(a);return e.items[t]=(s,n,r)=>{if(!o)return;let h=Math.round(n)-(o.w>>1),c=Math.round(r)-o.h+1,l=()=>o.px.forEach((k,f)=>k&&e.rect(s,h+f%o.w,c+Math.floor(f/o.w),1,1,k));
e.whole?e.whole(n,r,l):l()},e.items[t].pulls=i,t}var Oe=e=>{let[t,a]=e.pack.mouth||[e.pack.body.w*.4,e.pack.body.h*.5];return[e.x+e.dir*t*e.cell,e.y-a*e.cell]},Ad=[0,1,-1,2,-2,3,-3,
4,-4].map(e=>[e,"#01020"+(e+5)]),u0=new WeakMap,w0=new WeakMap,Ur=e=>{let t=e.hands,a=e.states.give?.[0];if(!w0.has(e)&&a){let i=1/0;t.items.floor=(o,s,n)=>i=Math.round(n),e.draw(a,
e.total(a)-1,{item:"floor",had:!0,steady:!0,dir:e.turn==="dir"?1:e.faces}),w0.set(e,i)}return w0.get(e)??1/0},De=e=>{let{pack:t}=e,a=t.hands;if(!a)return Oe(e);u0.has(t)||u0.set(t,
{});let i=u0.get(t),o=t.turn==="dir"?e.dir:t.faces;if(!(o in i)){a.items.nothing??=()=>{},a.items.dot??=(h,c,l)=>{let k=()=>Ad.forEach(([f,u])=>a.rect(h,Math.round(c+a.at[0]),Math.
round(l+a.at[1])+f,1,1,u));a.whole?a.whole(c,l,k):k()},a.items.dot.grip=a.at;let n=t.draw(t.moves.carry.id,0,{item:"dot",had:!0,steady:!0,cycles:1e6,dir:o}),r=Ad.map(([h,c])=>[h,n.
indexOf(c)]).find(([,h])=>h>=0);i[o]=r?[r[1]%t.W+.5-t.feet.x,t.feet.y-Math.floor(r[1]/t.W)-.5+r[0]]:null}let s=i[o];return s?[e.x+(e.mirrored?-1:1)*s[0]*e.cell,e.y-s[1]*e.cell]:Oe(
e)};function Kr(e,t){let{pack:a}=e,i=a.turn==="dir"?e.dir:a.faces,o=l=>a.draw(a.moves.carry.id,0,{item:l,had:!0,steady:!0,cycles:1e6,dir:i}),s=o(Ze(a,"nothing")),n=o(t),r=1/0,h=-1,
c=-1;return n.forEach((l,k)=>{if(l===s[k])return;let f=k%a.W;r=Math.min(r,f),h=Math.max(h,f),c=Math.floor(k/a.W)}),h<0?De(e):[e.x+(e.mirrored?-1:1)*((r+h+1)/2-a.feet.x)*e.cell,e.y-
(a.feet.y-c-1)*e.cell]}var p0=new WeakMap;function Bd(e,t,a,i,o=!1){p0.has(e)||p0.set(e,new Map);let s=p0.get(e),n=e.turn==="dir"?i:e.faces,r=`${t} ${a} ${n} ${o}`;return s.has(r)||
s.set(r,Dy(e,t,a,n,o)),s.get(r)}function Dy(e,t,a,i,o){let s=Sd(e.thing(a)),n=o?e.draw(t,e.total(t)-1,{item:a,dir:i,had:!0,steady:!0}):e.draw(t,e.intro(t),{item:a,dir:i,lying:!0}),
{W:r,feet:h}=e,c=s.px.filter(Boolean).length,l=0,k=0;for(let f=h.y-s.h-3;f<=h.y-s.h+3;f++)for(let u=0;u<=r-s.w;u++){let d=0;for(let w=0;w<s.px.length;w++)s.px[w]&&n[(f+Math.floor(w/
s.w))*r+u+w%s.w]===s.px[w]&&d++;d<=l||(l=d,k=(u+s.w/2-h.x)*(e.turn==="dir"?1:i))}return l>c*.7&&k>e.body.w*.4?k:0}var y0=new WeakMap;function ns(e,t,a,i,o){y0.has(e)||y0.set(e,new Map);
let s=y0.get(e),n=e.turn==="dir"?o:e.faces,r=`${t} ${a} ${i} ${n}`;if(!s.has(r)){let h=u=>e.draw(t,a,{item:u,dir:n,lying:!0,had:!0,steady:!0,shadow:!1,cycles:1e6}),c=h(Ze(e,"nothin\
g there",null,!!e.hands.items[i]?.pulls)),l=1/0,k=-1,f=-1;h(i).forEach((u,d)=>{u!==c[d]&&(l=Math.min(l,d%e.W),k=Math.max(k,d%e.W),f=Math.floor(d/e.W))}),s.set(r,k<0?null:[(l+k+1)/2-
e.feet.x-.5,e.feet.y-f])}return s.get(r)}var Gy={wakes:.7,nosy:.55,shy:.4,own:[]},go=e=>({...Gy,...e.pack.onlooker}),$e=(e,t)=>e+Math.random()*(t-e),Hy=e=>{let t=Math.random()*Object.values(e).reduce((a,i)=>a+i,0);return Object.
keys(e).find(a=>(t-=e[a])<0)??"look"},Py=8,m0=(e,t,a,i,[o,s],n=1)=>{for(let r=t;r>=o&&r<=s;r+=a*Py*n)if(i.every(([h,c])=>Math.abs(h-r)>c+e.half))return r},jd=(e,[t,a],i,o=[],s=1)=>{
let n=(t+a)/2,r=k=>k.x+k.half>t&&k.x-k.half<a,h=[...o,...e.filter(k=>!r(k))].map(k=>[k.bound??k.x,k.half]),c=new Map,l=(k,f)=>Math.abs(f-k.x)+((f-n)*(k.x-n)<0?160*s:0);for(let k of e.
filter(r).sort((f,u)=>Math.abs(u.x-n)-Math.abs(f.x-n))){let f=[-1,1].map(u=>m0(k,u<0?t-k.half-4:a+k.half+4,u,h,i(k),s)).filter(u=>u!==void 0).sort((u,d)=>l(k,u)-l(k,d));if(!f.length)
return null;c.set(k,f[0]),h.push([f[0],k.half])}return c},mo=class{constructor(t,a,{eyes:i=()=>a.eyes(),like:o}={}){Object.assign(this,{pet:t,scene:a,eyes:i,like:o,mode:"",next:0,pressed:0}),
this.temper=go(t),this.came=this.backed=!1}look(t=this.eyes){let{pet:a,scene:i}=this;a.looks=t&&(()=>i.open?{x:t(),y:i.pet.y-i.pet.high*.5}:null)}face(){let t=this.pet,a=this.eyes()-
t.x;Math.abs(a)>t.half*.6&&(t.dir=Math.sign(a))}stand(t="quiet"){let a=this.pet;a.loop(t==="idle"?a.idle():a.pick(t))}async notice(t=!1){let a=this.pet,{wakes:i,nosy:o}=this.temper;
await a.wait(1e3*(t?$e(.05,.2+i*.45):$e(.25,.5+i*1.3))),this.look(),await a.wait($e(180,420)),(t||Math.random()<.35+o*.6)&&this.face(),this.set("look",$e(1.2,3)*(.6+o))}set(t,a){this.
mode=t,this.next=I()+a*1e3}perk(){this.mode!=="own"&&this.set("perk",$e(.1,.3+this.temper.wakes*.5))}async walk(t){let a=this.pet;this.look(null),await a.walk(t,"calm"),this.look(),
this.stand(),await a.wait($e(60,260)),this.face()}get closer(){let{pet:t,scene:a}=this,i=t.world,o=rn(a,i.pets),[s,n]=a.kept?[Math.min(o[0],a.kept[0]),Math.max(o[1],a.kept[1])]:o,r=t.
x<(s+n)/2?-1:1,h=t.half+$e(4,16)*i.unit,c=i.pets.filter(k=>k!==t&&!k.gone&&k.key===t.key&&k.busy!=="secret").map(k=>[k.bound,k.half]),l=m0(t,r<0?s-h:n+h,r,c,t.range(),i.unit);return Number.
isFinite(l)&&Math.abs(t.x-l)>t.half&&(t.x-l)*r>0?l:void 0}get out(){let{pet:t,scene:a}=this,i=t.world.together.inMiddle(t);if(i===void 0||Math.abs(i-t.x)<t.half*1.5)return i;let o=zr(
t,rn(a,t.world.pets),t.range());return o!==void 0&&Math.abs(o-t.x)<t.half*.7?void 0:i}get further(){let t=this.pet,a=t.world.unit,i=t.x<this.eyes()?-1:1,o=t.world.pets.filter(n=>n!==
t&&!n.gone&&n.key===t.key).map(n=>[n.bound,n.half]),s=t.x+i*$e(16,40)*a;return m0(t,s,i,o,t.range(),a)===s?s:void 0}get mate(){let t=this.pet;return t.world.pets.filter(i=>i!==t&&i.
looks&&!i.gone&&i.key===t.key&&Math.abs(i.x-t.x)<260*t.world.unit).sort((i,o)=>Math.abs(i.x-t.x)-Math.abs(o.x-t.x))[0]}async live(){let{pet:t,scene:a,temper:i}=this,{nosy:o,shy:s,wakes:n}=i,
r=t.world,h=I(),c=this.out;if(c===void 0)this.pressed=0;else if(!this.pressed)this.pressed=h+$e(250,500+n*500);else if(h>this.pressed+r.together.patience(t,c)){this.pressed=0,await this.
walk(c),this.set("look",$e(1.5,4));return}if(a.passes&&h>(this.brushed||0)&&r.pets.some(w=>w!==t&&xa(w)===a&&Math.abs(w.x-t.x)<(w.half+t.half)*1.3)){this.brushed=h+$e(2500,6e3),this.
look(),Math.random()<.25+s&&(await t.glance("ouch"),this.stand(),this.set("look",$e(1,3)));return}if(h<this.next)return;if(this.like==="dance"&&o>.4&&this.mode!=="dance"){this.stand(
"party"),this.set("dance",$e(3,7));return}let l=this.mate,k=i.own.filter(w=>t.pack.anims[w]),f=r.pets.some(w=>w!==t&&w.hushed),u=this.mode==="perk",d=u?"look":Hy({look:this.mode===
"look"?.1:.4+o,away:this.mode==="away"?0:.9-o*.6,own:k.length&&!f&&!r.calm()?1.3*(1-o):0,mate:l&&this.mode==="look"?.35:0,closer:this.came||a.passes||this.like==="scared"?0:o>.4?o*
1.4:0,back:this.backed||this.like!=="scared"?0:s*1.6});if(d==="closer"||d==="back"){let w=this[d==="closer"?"closer":"further"];this.came||=d==="closer",this.backed||=d==="back",w!==
void 0&&await this.walk(w),this.set("look",$e(2,5)*(.6+o))}else d==="own"?(this.look(null),this.set("own",30),t.hushed=!0,await t.play(Z(k)),t.hushed=!1,this.stand("idle"),this.set(
"away",$e(.4,1.5))):d==="away"?(this.look(null),this.stand("idle"),this.set("away",$e(1.6,4.5)*(1.3-o*.6))):d==="mate"?(this.look(()=>l.x),this.set("mate",$e(.8,1.7))):(this.look(),
(!u||Math.random()<.5)&&this.face(),this.mode!=="look"&&this.mode!=="mate"&&!u&&this.stand(),this.set("look",$e(2,5)*(.6+o)))}async over(){let t=this.pet;await t.wait($e(100,500+this.
temper.wakes*900)),t.looks=null}get minds(){return this.mode!=="own"&&this.mode!=="away"&&Math.random()<.4+this.temper.nosy*.55}},Cd=e=>Math.random()>A(go(e).shy*1.3,.1,.95);var Oi=(e,t)=>e+Math.random()*(t-e),Xa=(e,t)=>!!e.pack.states[t],Vr=e=>e.pack.moves.chase||e.pack.moves.flee||e.pack.moves.run||e.pack.moves.walk,Dd=e=>e.pack.moves.flee||e.pack.moves.
run||e.pack.moves.walk,hn=(e,t)=>e.pack.total(t)/e.pack.fps(t),hi=(e,t,a=.95)=>(e.half+t.half)*a,ee=(e,t)=>{e.dir=t.x<e.x?-1:1},la=(e,t,a=8e3)=>{let i=I();return e.every(()=>t()||I()-
i>a)},Zr=e=>e.act(Xa(e,"shout")?"shout":"hello",{rate:1.3}),g0=(e,t,a,i=()=>!1,o=.95)=>(e.loop(a.id,{rate:a.rate}),e.each(s=>{let n=t.x-e.x,r=hi(e,t,o);return i()||Math.abs(n)<=r+1?
!0:(e.dir=Math.sign(n),e.x=A(e.x+e.dir*Math.min(Math.abs(n)-r,a.speed*e.cell*Math.min(s,4)),...e.range()),e.x===e.range()[e.dir>0?1:0])})),ln=async(e,t,a=1)=>{await e.fall(t*240*a,
-520*a)},de=(e,t,a)=>{let i=e.invite(!1),o=i.map(r=>r.pet),s=e.world.pets.filter(r=>r!==e.pet&&!o.includes(r)&&!r.gone&&r.key===e.pet.key&&r.part!==e),n=jd(o,[t,a],r=>r.range(),s,e.
u)||$y(e,i,t,a);e.kept=[t,a];for(let r of i){let h=r.onlooker=new mo(r.pet,e),c=n.get(r.pet);e.crowd.add(r.pet),r.do(async l=>{await h.notice(c!==void 0),c!==void 0&&(await l.walk(
c),h.stand(),h.face())}),r.rest=()=>h.live()}return i},$y=(e,t,a,i)=>{let[o,s]=[e.ground.x0,e.ground.x1],n={"-1":a,1:i},r=a-o>60*e.u,h=s-i>60*e.u,c=new Map,l=t.reduce((f,u)=>f+u.pet.
half*2.1,0),k=t.length?A(((r?a-o:0)+(h?s-i:0)-l)/t.length,0,16*e.u):0;for(let{pet:f}of[...t].sort((u,d)=>Math.abs(u.pet.x-(a+i)/2)-Math.abs(d.pet.x-(a+i)/2))){let u=f.x<(a+i)/2?-1:
1,d=u<0?r?-1:h?1:-1:h?1:r?-1:1,w=A(n[d]+d*(f.half+k),...f.range());n[d]=w+d*f.half*1.05,c.set(f,w)}return c},Nd={unmoved:async(e,t,a)=>{let i=a.pet;a.do(async o=>{ee(o,t),o.loop(o.
pick("unmoved")),await o.wait(2e4)},100),await e._(g0(t,i,Vr(t))),await e._(Zr(t)),await e.wait(700),await e._(t.walk(t.x+(Math.sign(t.x-i.x)||1)*26*e.u)),ee(t,i),await e._(t.act(Xa(
t,"snubbed")?"snubbed":"failed"))},hide:async(e,t,a)=>{let i=a.pet,o=Math.sign(i.x-t.x)||1,s=i.pick("hide"),n=!1,r=a.do(async f=>{n=!0,await f.play(s),await f.act("tickle")},14e3);
await la(t,()=>n,1500),await e.wait(500);let h=Vr(t),[c,l]=t.range(),k=o>0?l:c;await e._(t.stride(A(i.x+o*hi(t,i,1.6),Math.min(c,k),Math.max(l,k)),h)),t.loop(t.pick("thinking")),await e.
wait(1100),t.dir=-o,await e.wait(900),await e._(r),await e._(t.act("scared",{rate:1.4}))},stomp:async(e,t,a)=>{let i=a.pet;await Td(e,t,a,1);let o=i.pick("stomp"),s=!1;a.do(async n=>{
ee(n,t),n.loop(o),await n.wait(hn(n,o)*400),s=!0,n.pack.quakes?.[o]||n.world.quake(n,Math.max(.5,n.pack.heavy||0)),await n.wait(hn(n,o)*600),await n.act("tickle")},100),t.loop(t.pick(
"scared")),await e._(la(t,()=>s,2500)),await e._(ln(t,Math.sign(t.x-i.x)||1)),await e._(t.act("failed"))},run:async(e,t,a)=>{await Td(e,t,a,2+Math.round(Math.random())),a.here&&(ee(
t,a.pet),a.do(i=>i.act("scared",{rate:1.3})),await e._(t.act("kick",{rate:1.4})),await e._(t.act("done")))}};async function Td(e,t,a,i){let o=a.pet,s=e.u,n=!0,r=Math.sign(o.x-t.x)||
1;a.do(async l=>{let[k,f]=l.range();(r>0?f-l.x<60*s:l.x-k<60*s)&&(r=-r,l.loop(l.pick("scared")),await l.wait(350),await l.jump(l.ground,l.x+r*hi(l,t,2.4),{high:t.high+14*s}));for(let u=0;u<
i;u++){let[d,w]=l.range(),p=(r>0?w:d)-r*Oi(0,40)*s;if(await l.stride(A(p,d,w),Dd(l)),u===i-1)break;ee(l,t),l.loop(l.pick("scared")),await la(l,()=>Math.abs(t.x-l.x)<hi(l,t,1.5),2500),
r=-r,await l.jump(l.ground,l.x+r*hi(l,t,2.6),{high:t.high+14*s})}ee(l,t),l.loop(l.pick("scared"))},16e3).then(()=>n=!1);let c=Vr(t);for(e.shotWhile(()=>n&&t.player.id===c.id&&!o.air&&
Math.abs(o.x-t.x)<hi(t,o,2),[t,o]);n&&a.here&&(await e._(g0(t,o,c,()=>!n||o.air,1.15)),!!n);)t.loop(t.idle()),await e._(la(t,()=>!n||!o.air&&Math.abs(o.x-t.x)>hi(t,o,1.3),1500));a.
here&&await e._(g0(t,o,c))}var Qr=e=>{let t=["unmoved","hide","stomp"].filter(a=>Xa(e,a));return t.length&&(t[0]==="unmoved"||Math.random()<.6)?Z(t):"run"},Gd={chase:{lead:e=>!!e.pack.
pranks?.chase,play:async(e,t)=>{let a=e.pet,[i]=e.invite(!0,t);i&&(e.passes=!0,t.key!==a.key&&await e._(i.do(o=>o.jump(a.ground,o.x))),ee(a,t),i.do(async o=>{o.loop(o.idle()),await o.
wait(700),ee(o,a)}),await e._(Zr(a)),await e._(Nd[Qr(t)](e,a,i)),e.world.count(a,"chased"))}},wake:{lead:e=>!!e.pack.pranks?.wake,sleepers:!0,play:async(e,t)=>{let a=e.pet;if(!t.asleep){
if(await e._(la(a,()=>!t.air,3e3)),t.key!==a.key){let d=!1;if(t.go(async()=>{await t.jump(a.ground,t.x),d=!0},"group"),await e._(la(a,()=>d,4e3)),!d)return}t.sleep(),await e.wait(2200)}
let i=Math.sign(a.x-t.x)||1,[o,s]=a.range(),n=t.x+i*hi(a,t)>s?-1:t.x+i*hi(a,t)<o?1:i,r=t.x+n*hi(a,t,1.05),h=t.x+n*(t.half+a.half*2+50*e.u);if(de(e,Math.min(t.x-n*t.half,h),Math.max(
t.x-n*t.half,h)),await e._(a.walk(r+n*45*e.u)),await e._(a.walk(r,"sneak")),ee(a,t),a.loop(a.idle()),await e.wait(900),!t.asleep)return;let c=a.pick(Xa(a,"shout")?"shout":"hello"),
l=e.play(c);await e.wait(hn(a,c)*350);let[k]=t.asleep?e.invite(!0,t):[];if(!k)return;let f=Qr(t),u=k.do(async d=>{if(f==="unmoved")return ee(d,a),d.act("unmoved");if(e.wait(170).then(
()=>e.shot([a,d])),await d.fall(-n*40,-560),await d.wait(300),e.endShot(),await d.act("waking",{rate:1.3}),ee(d,a),f!=="stomp")return d.act("scared",{rate:1.3})},12e3);await e._(l),
f!=="unmoved"&&a.loop(a.pick("tickle")),await e._(u),f==="unmoved"?await e._(a.act(Xa(a,"snubbed")?"snubbed":"failed")):f==="stomp"?await e._(Nd.stomp(e,a,k)):await e._(a.stride(a.
x+n*60*e.u,Dd(a))),e.world.count(a,"honked")}},fish:{lead:e=>!!e.pack.pranks?.fish,with:e=>!!e.pack.fishes,play:async(e,t)=>{let a=e.pet,i=e.u,o=t.pack.fishes,[s]=e.invite(!0,t),[n,
r]=t.range();if(!s)return;let h=t.pack.turn!=="dir",c=h&&t.x>(n+r)/2?-1:1,l=Math.sign(o.at)*(h?c:1),k=Math.abs(o.at)*i,f=k+a.half*2+70*i,u=A(l>0?Math.min(t.x,r-f):Math.max(t.x,n+f),
n,r);de(e,Math.min(u-l*t.half,u+l*f),Math.max(u-l*t.half,u+l*f));let d=!1,w=!1,p=s.do(async S=>{S.key!==a.key&&await S.jump(a.ground,u),await S.walk(u),S.dir=c;for(let F of o.first)
await S.play(F,{on:!!S.pack.chains?.[F]});d=!0,S.loop(S.pick("catch")),await la(S,()=>w,9e3),w?await S.act("robbed"):await S.act("done")},3e4),m=A(u+l*(k+66*i),...a.range());await e.
_(a.walk(m)),a.dir=l,a.loop(a.idle());let y=I();for(;!d&&s.here&&I()-y<24e3&&(await e.wait(1300),!d);)a.dir=Math.random()<.5?l:-l;if(!d)return;await e.wait(500);let g=u+l*(k+a.reach*
.8);a.dir=-l;let b=a.pack.moves.sneak||a.pack.moves.walk,v=e.music("tiptoe",{loop:!0,loud:.6}),_=e.mute([a]);await e._(a.stride(g+l*14*i,b)),await e._(a.stride(g,Vr(a))),a.dir=-l;let O=Xa(
a,"snatch"),x=O?o.item:"fish",j=O?a.pick("snatch"):a.pick("take"),M=e.play(j,{item:x});await e.wait(hn(a,j)*1e3*(a.pack.grabs??.45)),w=!0,e.shot([a,t]),v.stop(!0),_(),await e._(M);
let C=e.music("chase",{loop:!0,loud:.65});a.item=x,await e._(a.stride(a.room(A(a.x+l*80*i,...a.range())),{...a.pack.moves.carry,rate:2})),a.item=null,e.endShot(),a.dir=-l,C.stop(),
await e._(O?a.act("gobble",{item:x}):a.act("full")),e.world.count(a,"fishes"),o.item!=="fish"?(s.do(S=>(ee(S,a),S.act("tickle"))),await e._(a.act(O?"burn":"failed"))):await e._(a.act(
"done")),await e._(p)}},ice:{lead:e=>!!Id(e),several:!0,play:async(e,t)=>{let a=e.pet,i=Id(a),[o,s]=a.range(),n=a.x-o<s-a.x,r=n?o:s,h=Math.min(s-o,320*e.u),c=n?1:-1,l=r+c*h,k=t.map(
y=>y.pet),f=ko(k,r,c,h*.6),u=ko([a,...k],l,-c,h*.85);for(let y of t)y.pet.clumsy=!1;let d=t.map(y=>y.do(async g=>{g.key!==a.key&&await g.jump(a.ground,r),await g.walk(A(f.get(g),...g.
range()),"run"),g.dir=c,g.loop(g.idle())}));await e._(a.walk(r,"run")),await e.all(d),await e.wait(300),e.shotWhile(()=>a.player.id===i.id,[a]);let w=y=>{let[g,b]=y.player.shown||[];
return["slip","faint","failed"].includes(g)&&b>y.pack.total(g)*.2&&b<y.pack.total(g)*.7},p=!1;e.tick(()=>{let y=k.filter(w);return y.length?e.best([...y,a]):p&&e.endShot(),p=y.length>
0,!0}),await e._(a.stride(l,i)),ee(a,t[0].pet),a.loop(a.pick("party"));let m=Math.floor(e.luck("falls")*t.length);await e.all(t.map(async(y,g)=>{await e.wait(300+g*900),y.pet.clumsy=
g===m||e.luck("clumsy",y)<.5,await y.do(async b=>{await b.stride(A(u.get(b),...b.range()),b.pack.moves.run||b.pack.moves.walk),b.clumsy=!1,ee(b,a),b.loop(b.idle())},14e3)})),await e.
_(a.act("tickle"))}},lullaby:{lead:e=>!!e.pack.pranks?.lullaby,several:!0,play:async(e,t)=>{let a=e.pet;await e.gather(t),a.loop("song");let i=e.music("musicbox",{loop:!0,loud:.65}),
o=t.map(k=>k.pet),s=e.mute([a,...o]);i.slow(.45,1500+t.length*1100+2600);let n=t.map((k,f)=>k.do(async u=>{ee(u,a),u.loop(u.idle()),await u.wait(Oi(1800,2600)+f*1100),u.loop(u.pick(
"asleep"))}));await e.all(n),e.shot([a]),await e.wait(2600),e.endShot(),i.stop();let r=0,h=!0;e.every(700,()=>{if(r++,!!h)for(let[k,f]of o.entries())r%2===k%2&&e.sound("snooze",{by:f,
x:f.x,loud:.55,pitch:2**(((f.pack.sounds?.tone??57)-57)/24)})}),await e._(a.act("done")),a.loop(a.idle()),await e.wait(1300),s();let c=a.pick(Xa(a,"shout")?"shout":"hello"),l=e.play(
c);await e.wait(hn(a,c)*400),h=!1,await e.all(t.map(k=>k.do(async f=>{await f.fall(0,-Oi(380,520)),await f.act("waking",{rate:1.3}),await f.act("party",{rate:1.1})}))),await e._(l),
e.world.count(a,"sung")}},tower:{lead:e=>!!e.pack.pranks?.tower,several:!0,play:async(e,t)=>{let a=g=>t.find(b=>b.pet===g),i=g=>(g.pack.heavy||0)*1e4+g.pack.body.w*g.pack.body.h,o=[
e.pet,...t.map(g=>g.pet)].sort((g,b)=>i(b)-i(g)),s=(g,b,v)=>g===e.pet?e._(b(g)):a(g).do(b,v),[n]=o,[r,h]=e.pet.range(),c=Math.min(150*e.u,(h-r)/2);await e.walk(A(e.pet.x,r+c,h-c),"\
run"),await e.gather(t),n!==e.pet&&await e._(s(n,g=>g.walk(A(g.x,r+c,h-c)))),ee(n,o[1]);let l=n.x,k=[0];for(let g of o)k.push(k.at(-1)+(g.pack.body.h-(g.pack.body.over||0))*g.cell*
.86);let f=n.y,u=0,d=I(),w=!1,p=g=>Math.sin((I()-d)/230)*u*g*g*2.2*e.u,m=[];for(let g=1;g<o.length;g++){let b=o[g];if(f-k[g+1]<10||b!==e.pet&&!a(b).here)break;let v=!1,_=async x=>{
let j=x.x,M=x.y;ee(x,n),x.air=!0,x.on="",x.loop(x.pick("leap")),await x.over(620,S=>{x.x=N(j,l+p(g),S),x.y=N(M,f-k[g],S)-40*e.u*q(S)}),x.dir=n.dir,x.loop(g===o.length-1?x.pick("par\
ty"):x.idle()),v=!0,await x.every(()=>(x.x=l+p(g),w)),await x.wait((o.length-g)*40);let C=(g%2?1:-1)*n.dir;await x.fall(C*(90+70*g),-160-60*g)};m.push(s(b,_,2e4));let O=I();for(;!v&&
I()-O<1500;)await e.wait(60);await e.wait(260)}let y=o[m.length];e.shot(o.slice(0,m.length+1)),e.burst(l,f-k[m.length+1],["#ffd45e","#ff5f6d","#6cc4ec"],18,70,e.u*2),Xa(y,"shout")&&
y.loop(y.pick("shout")),await e.wait(1500),n!==e.pet?a(n).do(async g=>g.loop(g.pick("scared"))):n.loop(n.pick("scared")),d=I(),e.carry(1700,g=>u=Q(g)),await e.wait(1750),w=!0,e.endShot(),
await e.all(m);for(let g of o)e.world.count(g,"tower");await e.wait(400),await e.all(o.map(g=>s(g,async b=>{b!==n&&await b.walk(b.room()),await b.act("tickle",{rate:1.2})},9e3)))}},
campfire:{lead:e=>!!e.pack.pranks?.campfire&&!!e.pack.anims.campfire&&!e.world?.spots?.of(e).on,several:!0,play:async(e,t)=>{let a=e.pet,{x1:i}=e.ground;await e.walk(Math.min(a.x,i-
a.half-56*e.u),"run"),await e.gather(t,52*e.u),a.dir=1,e.shade(.4);let o=e.glow(a.x+13*e.u,e.ground.y,.8);t.forEach((n,r)=>n.do(async h=>{ee(h,a),h.loop(h.pick("quiet")),await h.wait(
5200+r*1500),h.loop(h.pick("asleep"))})),e.little({x:e.inside(a.x+42*e.u),watch:()=>a.x}).rise(),e.wait(2500).then(()=>e.shot([a])),await e.play("marshmallow"),a.loop("campfire"),await e.
wait(6500),e.endShot(),e.shade(0),o(),await e.wait(900),await e.all(t.map(n=>n.do(r=>r.act("waking",{rate:1.2}))));for(let n of[a,...t.map(r=>r.pet)])e.world.count(n,"campfire")}}};
function Id(e){return Object.values(e.pack.moves).find(t=>t.ice)}var Yd=24e3,Xr=class{constructor(t){this.world=t,this.list=new Set}lay(t){if(this.world.still||t.roof||!t.on)return;
let a=t.ground,i=[...this.list].find(s=>s.by===t&&s.key===a.key&&!s.shut),o=t.x-a.x0;i||(i={by:t,key:a.key,a:o,b:o,seen:new Map,el:Ft("div","pxm-extra pxm-ice",this.world.layer)},this.
list.add(i)),i.a=A(Math.min(i.a,o-t.half*.7),0,a.x1-a.x0),i.b=A(Math.max(i.b,o+t.half*.7),0,a.x1-a.x0),i.t=I()}at(t,a){return[...this.list].some(i=>i.key===t.key&&a>t.x0+i.a&&a<t.x0+
i.b)}spray(t,a,i=0){let o=this.world.unit;for(let s=0;s<a;s++){let n=Ft("div","pxm-extra",this.world.layer),r=t.x+Oi(-.5,.5)*t.half,h=(i*Oi(6,26)+Oi(-10,10))*o;n.style.cssText=`wid\
th:${o}px;height:${o}px;background:${Z(["#f4fbff","#bfe4f8","#8fc3e6"])}`,n.animate([{transform:`translate(${r}px,${t.y-o}px)`},{transform:`translate(${r+h*.6}px,${t.y-Oi(5,14)*o}p\
x)`,easing:"ease-in"},{transform:`translate(${r+h}px,${t.y}px)`,opacity:0}],{duration:Oi(320,600),easing:"ease-out"}).onfinish=()=>n.remove()}}under(t){if(t.roof||t.item||!t.on||t.
side||t.asleep)return!1;for(let a of this.list){let i=t.x-t.ground.x0;if(a.by===t||a.key!==t.key||t.clumsy===!1||i<a.a+6||i>a.b-6)continue;a.seen.has(t)||a.seen.set(t,t.clumsy||Math.
random()<.45?i+t.dir*Oi(8,Math.min(140*this.world.unit,(a.b-a.a)*.5)):null);let o=a.seen.get(t);if(!(o===null||(o-i)*t.dir>0))return a.seen.set(t,null),!0}return!1}async slip(t){let a=Xa(
t,"slip"),i=t.x,o=40*this.world.unit*t.dir;t.over(1e3,s=>{t.x=A(i+o*Q(s),...t.range())}),await t.act(a?"slip":Xa(t,"faint")?"faint":"failed",{rate:1.1}),!a&&Xa(t,"faint")&&await t.
act("revive",{rate:1.3}),this.world.count(t,"slipped")}step(t){let a=this.world.unit;for(let i of this.list){let o=this.world.surface(i.key),s=t-i.t;if(s>400&&(i.shut=!0),!o||s>Yd){
i.el.remove(),this.list.delete(i);continue}let n=i.el.style;n.width=Math.max(0,i.b-i.a)+"px",n.height=2*a+"px",n.transform=`translate(${Math.round(o.x0+i.a)}px,${Math.round(o.y-a)}\
px)`,n.opacity=String(A((Yd-s)/3e3,0,1))}}};var Ly=2600,Jr=class{constructor(t){this.world=t,this.set=new Set,this.meals=new Set,this.coins=new Set,this.taken=new Set,this.mail=null,this.kept=new Set}get all(){return[...this.
set,...this.coins,...this.kept,...this.meals,this.mail].filter(Boolean)}get size(){return this.set.size}room(t,a){let i=14*this.world.unit;return A(t,a.x0+i,Math.max(a.x0+i,a.x1-i))}drop(t,a,{
x:i=t.x+t.dir*t.lays,falls:o=!1,meal:s=!1,flip:n=!!t.flip,on:r=t.key,alt:h=o&&!this.world.still?130:0}={}){let c=this.world,l=t.player?.dress,k=a.pic||t.pack.thing(a.id,l),{mail:f,
keeper:u}=a;f?this.lift(this.mail):!s&&!u&&this.trim(Math.max(1,c.settings.things)-1);let d=Ft(s?"div":"button","pxm-thing",c.layer),w=Ft("canvas","pxm-art",d),p={el:d,c:w,pet:t,thing:a,
dress:l,x:i,surface:r,live:!0,born:I(),alt:h,v:0,w:k.w,h:k.h};return this.turn(p,n),p.even=k.px.every((m,y)=>(m||null)===(k.px[y-2*(y%k.w)+k.w-1]||null)),re(w,k.w,k.h,k.px),s?this.
meals.add(p):(d.ariaLabel=a.name,d.onclick=()=>{c.touched=I(),u?u.open(p):f?c.post.open(p):this.press(p)},d.oncontextmenu=m=>{m.preventDefault(),u?u.toss(p):f?c.post.toss(p):this.lift(
p,!0)},u?this.kept.add(p):f?(this.mail=p,c.post.opens=null):this.set.add(p)),s||vi(d,t),this.place(p),p}coin(t,a,{on:i=t.key,alt:o=0}={}){let s=this.world,n=Ft("button","pxm-thing \
pxm-coin",s.layer),r={el:n,c:Ft("canvas","pxm-art",n),pet:t,x:a,surface:i,live:!0,born:I(),alt:o,v:0,w:Ne.w,h:Ne.h+1};return re(r.c,Ne.w,Ne.h,Ne.px),n.ariaLabel=s.t("coin"),n.onclick=
()=>{s.touched=I(),this.pick(r,!0)},this.coins.add(r),this.place(r),r}pick(t,a){t.live&&(this.world.sounds.effect("coin",{x:t.x,asked:a}),t.live=!1,this.coins.delete(t),t.el.classList.
add("pxm-picked"),V(()=>t.el.remove(),700))}press(t){let a=this.world,i=a.pets.filter(s=>s!==t.pet&&s.key===t.surface&&!s.held&&!s.air&&!s.silent&&s.busy!=="secret"),o=t.pet.silent||
t.pet.held||t.pet.key!==t.surface;if(t.by){let s=t.by;a.together.put(t),s.go(()=>s.act("scared"))}else(i.length&&Math.random()<(o?.85:.35)?Z(i):t.pet).use(t)}kick(t,a,i){t.alt=Math.
max(1,t.alt),t.v=-i,t.vx=a}take(t){t.live&&(this.taken.add(t.el),this.meals.delete(t),this.lift(t,!1,!0))}lift(t,a,i){t?.live&&(t.live=!1,this.set.delete(t),this.coins.delete(t),this.
kept.delete(t),this.meals.delete(t)&&t.pet.giveBack(t.thing),this.mail===t&&(this.mail=null),a&&!this.world.still?(t.el.classList.add("pxm-fade"),V(()=>t.el.remove(),300)):i||t.el.
remove())}trim(t){t||this.lift(this.mail,!0);for(let a of[...this.set].slice(0,Math.max(0,this.set.size-t)))this.lift(a,!0)}old(t){for(let a of[...this.set])I()-a.born>t&&this.lift(
a,!0)}turn(t,a){t.flip=a,t.c.style.transformOrigin="50% 50%",t.c.style.transform=a?"scaleX(-1)":""}place(t){let a=this.world,i=a.surface(t.surface),o=a.unit;if(t.by){let s=t.by;vi(
t.el,s),t.el.style.visibility=s.silent?"hidden":"",t.c.style.width=t.w*o+"px",t.el.style.opacity=t.drawn?0:"",t.drawn&&t.flip!==s.flip&&this.turn(t,s.flip);let[n,r]=t.drawn?De(s):Oe(
s);t.el.style.transform=`translate(${zt(n+(s.lag||0)-t.w*o/2)}px,${zt(r-o)}px)`;return}if(i&&(a.settings.places.includes(i.place)||i.place!==t.place))t.lost=0,t.on=i,t.place=a.settings.
places.includes(i.place)?i.place:"";else if(t.lost||=a.last,a.last-t.lost>300&&(i||!t.on?.el?.getClientRects().length))return this.loose(t);t.el.style.visibility=i?"":"hidden",t.el.
style.opacity="",i&&(t.x=this.room(t.x,i),(t===this.mail||this.kept.has(t))&&!t.by?t.el.style.zIndex=3:t.el.style.zIndex&&!a.pets.some(s=>!s.gone&&s.key===t.surface&&Math.abs(s.x-t.
x)<s.half+t.w*o/2)&&(t.el.style.zIndex=""),t.c.style.width=t.w*o+"px",t.el.style.transform=`translate(${zt(t.x-t.w*o/2)}px,${zt(i.y-(t.h-1)*o-t.alt)}px)`)}loose(t){let a=this.world,
i=t.on,o=a.surfaces().filter(h=>!h.hang&&h.key!==t.surface&&a.settings.places.includes(h.place)),s=i&&o.filter(h=>h.place===i.place),n=s?.length===1&&!s[0].high&&!s[0].apart&&s[0],
r=n||i&&o.filter(h=>h.y>=i.y-2&&t.x>h.x0&&t.x<h.x1).sort((h,c)=>h.y-c.y)[0];if(!r)return this.lift(t,!0);n?t.x=on(t.x,i,r,t.w*a.unit/2):a.still||(t.alt+=r.y-i.y,t.v=0),t.surface=r.
key,t.lost=0,this.place(t)}step(t){for(let a of this.taken)a.remove();this.taken.clear();for(let a of this.coins)I()-a.born>9e3&&this.pick(a);for(let a of this.all){if(a.by&&(a.by.
dead||a.by.run!==a.held)&&(a.held===void 0&&!a.by.dead?a.held=a.by.run:this.world.together.put(a)),a.by||(a.held=void 0),a.vx){let i=this.world.surface(a.surface);a.x+=a.vx*t,i&&this.
room(a.x,i)!==a.x&&(a.vx*=-.5),a.alt||(a.vx=0)}if(a.alt>0&&(a.v+=Ly*t,a.alt-=a.v*t,a.alt<=0)){let i=a.v>300;a.v>160&&this.world.sounds.effect(this.coins.has(a)?"clink":"knock",{x:a.
x,loud:Math.min(1,a.v/900)}),a.alt=i?1:0,a.v=i?-a.v*.3:0}this.place(a)}}clear(){for(let t of this.taken)t.remove();this.trim(0);for(let t of[...this.meals])this.lift(t);this.lift(this.
mail);for(let t of[...this.coins,...this.kept])this.lift(t)}},Za=9,b0=Array.from({length:Za*Za},(e,t)=>{let a=t%Za,i=Math.floor(t/Za),o=Math.hypot(a-4,i-4);return o>4.4?null:o>3.5?
"#1d1420":a<3&&i<4?"#ffffff":(a+i)%6<3?"#ff5f6d":"#ffe08a"});var qr=class{constructor(t,a){let i=a.shelf(),[o,s]=a.range(i);Object.assign(this,{world:t,x:A(a.x+(a.x>(o+s)/2?-1:1)*90,o,s),y:i.y-160,vx:(Math.random()-.5)*200,vy:0,surface:i.key,
until:I()+9e4,kicked:0,turn:0}),this.el=Ft("button","pxm-ball",t.layer),this.el.ariaLabel=t.t("ball"),this.c=Ft("canvas","pxm-art",this.el),re(this.c,Za,Za,b0),this.grab()}get r(){
return Za/2*this.world.unit}grab(){let t=this.el,a=this.world.layer,i=null;t.onpointerdown=o=>{t.setPointerCapture(o.pointerId),i=[[o.clientX,o.clientY,I()]],this.held=!0},t.onpointermove=
o=>{if(!i)return;let s=a.getBoundingClientRect(),n=I();this.x=o.clientX-s.left,this.y=o.clientY-s.top+this.r,i=[...i.filter(r=>n-r[2]<90),[o.clientX,o.clientY,n]]},t.onpointerup=t.
onpointercancel=()=>{if(!i)return;let[o,s]=[i[0],i[i.length-1]],n=Math.max(.016,(s[2]-o[2])/1e3);this.held=!1,this.vx=A((s[0]-o[0])/n,-1300,1300)||(Math.random()-.5)*500,this.vy=A(
(s[1]-o[1])/n,-1300,900)||-420,this.until=I()+9e4,i=null}}step(t,a){let i=this.world,o=i.surface(this.surface)||i.surface("floor"),s=this.r;if(!this.held){if(this.vy+=1500*t,this.x+=
this.vx*t,this.y+=this.vy*t,this.turn+=this.vx*t/s,this.y>o.y&&(this.y=o.y,this.vy>90&&i.sounds.effect("boing",{x:this.x,loud:Math.min(1,this.vy/900),pitch:1.3}),this.vy=Math.abs(this.
vy)>90?-this.vy*.62:0,this.vx*=.86),(this.x<o.x0+s||this.x>o.x1-s)&&(this.x=A(this.x,o.x0+s,Math.max(o.x0+s,o.x1-s)),this.vx*=-.7,Math.abs(this.vx)>60&&i.sounds.effect("knock",{x:this.
x,loud:.5})),a>this.until){i.ball();return}this.chase(o,a)}this.c.style.width=Za*i.unit+"px",this.el.style.transform=`translate(${zt(this.x-s)}px,${zt(this.y-s*2)}px)`,this.c.style.
transform=`rotate(${Math.round(this.turn*4)/4}rad)`}chase(t,a){let i=this.world,o=i.pets.filter(l=>l.key===this.surface&&!l.held&&!l.air&&(!l.busy||l.busy==="play")&&(!l.status||l.
status==="idle")),s=o.sort((l,k)=>Math.abs(l.x-this.x)-Math.abs(k.x-this.x))[0];if(!s)return;let n=Math.abs(s.x-this.x),r=s.half+this.r;if(n>r){s.busy||s.go(()=>s.walk(this.x,"run"),
"play");return}if(this.y<t.y-26*i.unit||a-this.kicked<700)return;let h=o.find(l=>l!==s),c=h?Math.sign(h.x-s.x)||1:s.x>(t.x0+t.x1)/2?-1:1;this.kicked=a,i.sounds.effect("thump",{x:this.
x,pitch:1.5}),this.vx=c*(180+Math.random()*260),this.vy=-480-Math.random()*160,s.dir=c,i.count(s,"play"),i.earn(s,"play"),s.go(()=>s.act("kick",{rate:1.6}),"play")}remove(){this.el.
remove()}};var Fy=[[48,[60,64,67]],[45,[60,64,69]],[41,[60,65,69]],[43,[59,62,67]]],Hd=60,Ld=[[0,76,2],[2,79,2],[4,76,2],[6,72,2],[8,74,3],[11,76,3],[14,67,2],[16,72,2],[18,76,2],[20,72,2],[22,
69,2],[24,71,3],[27,72,3],[30,76,2],[32,77,2],[34,81,2],[36,77,2],[38,72,2],[40,74,3],[43,77,3],[46,81,2],[48,79,4],[52,77,2],[54,74,2],[56,71,2],[58,74,2]],bo=e=>Fy.flatMap(([t,a],i)=>e.
map(([o,s,n,r=0])=>[i*16+o,(n<0?t:a[n])+r,s])),Pd=(e,t,a=0)=>bo(e.flatMap(i=>[0,1,2].map(o=>[i,t,o,a]))),th=[[0,1],[1,.3]],$d=[[0,1],[.2,.55],[1,0]],cn=[[0,.6],[.1,1],[.8,.8],[1,0]],
zy=(e,t,a,i)=>[e.chip(t,a,e.note(i),{duty:.5,env:cn,vib:a>.3?[6,.25]:[0,0],g:.7}),e.chip(t,a,e.note(i)*1.006,{duty:.25,env:cn,g:.6}),e.chip(t,a,e.note(i-5),{duty:.25,env:th,g:.35})],
Uy=(e,t,a,i)=>[e.chip(t,.24,e.note(i),{w:e.TRI,env:$d,g:1.2}),e.chip(t,.05,e.note(i+24),{w:e.TRI,env:$d,g:.5})],Ky=(e,t,a,i)=>{let o=[[0,e.note(i)*.93],[Math.min(.4,.035/a),e.note(
i)],[1,e.note(i)]],s=[[0,.75],[.12,1],[.6,.7],[1,0]];return[e.chip(t,a,o,{duty:.25,env:s,vib:a>.3?[6,.2]:[0,0],g:.8}),e.chip(t,a,o,{w:e.TRI,env:s,g:.6})]},Vy=(e,t,a,i)=>{let o=Math.
max(.35,Math.min(a*1.6,.8)),s=[[0,1],[.08,.7],[.4,.28],[1,0]];return[e.chip(t,o,e.note(i),{w:e.TRI,env:s,g:1.35}),e.chip(t,o*.6,e.note(i+12),{w:e.TRI,env:s,g:.4}),e.chip(t,.04,e.note(
i+19),{duty:.25,env:th,g:.3})]},Qy=(e,t,a,i)=>[.994,1.006].map(o=>e.chip(t,a,e.note(i)*o,{duty:.5,env:cn,vib:a>.3?[7,.2]:[0,0],g:.55})),Xy=(e,t,a,i)=>[e.chip(t,a,e.note(i),{w:e.TRI,
env:cn,g:1.5}),e.chip(t,a,e.note(i),{w:e.throat(e.note(i),[[260,160,1],[620,260,.5]],.5),env:cn,g:.8})],Zy=(e,t,a,i)=>[.996,1.005].map(o=>e.chip(t,a,e.note(i)*o,{w:e.table(s=>1-2*s),
env:th,g:.6})),Jy=e=>{let t=(r,h,c,l)=>e.chip(r*.125,h,c,l),a=(r,h,c,l,k)=>t(r,l,[[0,h],[1,c]],{w:e.TRI,env:e.DOWN,g:k}),i=r=>a(r,180,42,.14,1.8),o=r=>[t(r,.13,4200,{w:"noise",env:e.
DOWN,g:.8}),a(r,250,150,.08,.8)],s=r=>t(r,r%4===2?.06:.03,11e3,{w:"noise",env:e.FADE,g:r%4===2?.35:.22}),n=[];for(let r=0;r<4;r++){let h=r*16,c=r===3;n.push(i(h),i(h+7),i(h+8),o(h+
4));for(let l=0;l<(c?8:16);l+=2)n.push(s(h+l));c?n.push([o(h+8),o(h+9),o(h+10)],[240,190,140].map((l,k)=>a(h+10+k/2,l*1.6,l*.6,.13,1.5)),i(h+11),t(h+11,.12,8e3,{w:"noise",env:e.FADE,
g:.6})):n.push(o(h+12),r%2?i(h+14):[])}return n},qy=[[1050,290,1],[2025,380,.775],[3150,650,.4]],tm=(e,t,a,i,o)=>[e.chip(t,a,[[0,e.note(i)*.84],[Math.min(.3,.04/a),e.note(i)],[.8,e.
note(i)],[1,e.note(i)*(o?.8:.94)]],{w:e.throat(e.note(i),qy,.175),arp:o?[1,1,.93]:[1],vib:a>.3&&!o?[6,.2]:[0,0],env:[[0,.8],[.15,1],[.8,.8],[1,0]],g:1.25}),e.chip(t,.03,2400,{w:"no\
ise",env:th,g:.2})],x0=[62,67,2.4],em=Ld.map(([e,t,a])=>e%16?[e,t-12,a]:[e+1,t-12,a-1]),M0={trumpet:{play:Ky,own:bo([[0,6,1,12],[6,4,2,12],[10,5,1,12]]),up:0,loud:.56},guitar:{play:zy,
own:bo([[0,2,0,-12],[3,2,0,-12],[6,2,2,-12],[8,3,0,-12],[11,2,2,-12],[14,2,1,-12]]),up:0,loud:.6},keys:{play:Zy,own:Pd([2,6,10,14],1.4),up:0,loud:.68},marimba:{play:Uy,own:bo([[0,1,
0],[2,1,1],[3,1,2],[5,1,1],[6,1,0],[8,1,2],[10,1,1],[11,1,0],[13,1,1],[14,1,2]].map(([e,t,a])=>[e,t,a,12])),up:12,loud:.62},tuba:{play:Xy,own:bo([[0,3,-1],[3,2,-1],[6,2,-1,12],[8,3,
-1,7],[11,2,-1],[14,2,-1,12]]),up:-24,loud:.75},accordion:{play:Qy,own:Pd([0,8],4),up:0,loud:.5},harp:{play:Vy,own:bo([[0,2,0,12],[1,2,1,12],[2,2,2,12],[3,4,0,24],[8,2,2,12],[9,2,1,
12],[10,4,0,12],[14,2,1,12]]),up:0,loud:.66},drums:{loud:1},microphone:{loud:1.3}},am={bruno:"trumpet",cobble:"guitar",nimbo:"keys",rollo:"marimba",moby:"tuba",brick:"drums",gus:"m\
icrophone",nook:"accordion",noodle:"harp"},rx=Object.keys(M0),eh=e=>am[e]||e,ah=e=>eh(e)==="microphone",im=e=>({play:(t,a,i,o)=>[e(t,o,i)].flat(3).map(s=>({...s,at:s.at+a})),own:bo(
[[0,7,0],[8,6,2]]),up:0,loud:.6}),om=["trumpet","guitar","accordion","harp","keys","marimba","microphone","tuba"],Fd=e=>om.map(t=>e.find(a=>eh(a)===t)).find(Boolean)??e[0];function v0(e,t,a,i){
let o=eh(t);if(o==="drums")return Jy(e);let s=t==="gus",n=o==="microphone",r=s?{play:tm}:!n&&M0[o]||im(i);return[...(n?em:a?Ld.map(([c,l,k])=>[c,l+r.up,k]):r.own).filter(([c])=>c<Hd).
map(([c,l,k])=>r.play(e,c*.125,Math.min(k,Hd-c)*.125*.94,l)),...s?r.play(e,x0[0]*.125,x0[2]*.125,x0[1],!0):[]]}var zd=(e,t,a)=>(M0[eh(e)]?.loud??.6)+(t&&!a?.15:0),O0=(e,t)=>{let a=Math.
round(8*t),i=new Float32Array(a);for(let o=0;o<e.length;o++)i[o%a]+=e[o];return i};var rs=44,xo=46,sm=22,Ud="#17131f",nm={yellow:["#ffd43d","#ffe98c","#e0a51c"],red:["#e5343f","#ff7f7f","#a81d2c"]},rm=[12,16],hm=(e,t,{fly:a,card:i,up:o=0,blow:s})=>{let n=e.draw("\
bird",t,{colour:"brown",fly:a,shadow:!1}),r=Array(rs*xo).fill(null),h=(d,w,p)=>{d>=0&&d<rs&&w>=0&&w<xo&&(r[Math.round(w)*rs+Math.round(d)]=p)},c=0,l=1e9;n.forEach((d,w)=>{d&&(c=Math.
max(c,Math.floor(w/e.W)),l=Math.min(l,w%e.W))});let k=sm-8,f=xo-1-c;if(i&&o>0){let[d,w]=rm,p=k+9,m=Math.round(N(xo-10,xo-30,o)),[y,g,b]=nm[i];for(let v=0;v<w;v++)for(let _=0;_<d;_++){
let O=!_||!v||_===d-1||v===w-1;(!_||_===d-1)&&(!v||v===w-1)||h(p+_,m+v,O?Ud:_===1||v===1?g:_===d-2||v===w-2?b:y)}}n.forEach((d,w)=>{if(!d)return;let p=w%e.W-l,m=Math.floor(w/e.W);h(
k+p,f+m,d!==Ud&&p>6&&!/^#f/.test(d)?p%4<2?"#f7f7fb":"#34303f":d)});let u=f+c-(a?8:6);for(let[d,w,p]of[[-1,0,"#c9cde4"],[-2,0,"#8e93b5"],[-3,0,"#8e93b5"],[-2,1,"#8e93b5"],[-3,1,"#5c\
617f"]])h(k+d,u+w,p);if(s)for(let[d,w]of[[-6,-1],[-7,1],[-6,3]])h(k+d-(t%6<3?1:0),u+w,"#ffffff");return r},_0=class{constructor(t,a,i,o){this.s=t,this.pack=a,this.cell=t.u,this.o={
fly:1},this.dir=-1,this.watch=i,this.busy=0,this.el=Ft("canvas","pxm-extra pxm-top",t.world.layer),this.el.style.width=rs*this.cell+"px",t.parts.add(this.el),this.home=(t.shared?o:
t.world.pets).find(n=>n.pack.id==="bruno"&&n.on===t.pet.key)||null,this.home&&this.lone(!0),t.risks.push(()=>this.home&&this.lone(!1));let s="";t.steps.add(n=>{if(this.gone)return!1;
this.watch&&!this.busy&&(this.dir=Dr(this.watch(),this.x,this.dir,8*t.u));let r=Math.floor(n/1e3*30),h=this.o,c=JSON.stringify([h.fly?r%12:0,h])+(h.blow?r:"");c!==s&&(s=c,re(this.el,
rs,xo,hm(a,r%60,h)));let l=h.fly?2*this.cell*Math.sin(n/260):0;return this.el.style.transformOrigin="50% 100%",this.el.style.transform=`translate(${this.x-rs*this.cell/2}px,${this.
y-xo*this.cell+l}px) scaleX(${-this.dir})`,!0})}lone(t){let a=this.home;a.player.dress={...a.player.dress,nobird:t},a.player.redraw=!0}async fly(t,a,i){let{s:o}=this,s=this.x,n=this.
y,r=Math.hypot(t-s,a-n);this.o={fly:1},Math.abs(t-s)>4&&(this.dir=t>s?1:-1),this.busy++,await o.carry(i??A(r*2.2,260,1100),h=>{let c=Q(h);this.x=N(s,t,c),this.y=N(n,a,c)-Math.min(40,
r*.12)*q(h)}),this.busy--}async come(t,a){let{s:i,home:o}=this,{x0:s,x1:n}=i.sky(a);this.x=o?o.x:t<(s+n)/2?s-40:n+40,this.y=o?o.y-o.high*.8:a-60,this.post=[t,a],await this.fly(t,a)}whistle(){
return this.o={...this.o,blow:!0},this.s.world.sounds.effect("referee",{x:this.x,loud:.8,scene:this.s}),this.s.wait(750).then(()=>this.o={...this.o,blow:!1})}async foul(t,a){let{s:i}=this,
o=i.world.together.book,s=i.shared?i.luck("red card")<.3:(o.get(t.id)||0)>0,n=s?"red":"yellow",r=t.x>(t.view.x0+t.view.x1)/2?-1:1,h=(k,f)=>i.world.sounds.effect(k,{x:t.x,scene:i,...f});
i.shared||(s?o.delete(t.id):o.set(t.id,1)),await this.whistle(),this.busy++,a(t,async k=>{k.dir=r,k.loop(k.pick("quiet"))}),await this.fly(t.x+r*(t.half+14*i.u),t.y+(t.lane||0)-t.high*
.55),this.dir=-r,h("drumroll",{loud:.6}),await i.wait(1200),h(s?"redcard":"yellowcard",{loud:.85}),await i.carry(140,k=>this.o={fly:1,card:n,up:Math.ceil(k*5)/5}),t.pack.sounds?.make?.
protest&&V(()=>i.open&&i.world.sounds.cue(t,"protest"),s?1100:550),s&&V(()=>i.open&&i.world.sounds.effect("boo",{loud:.5,scene:i}),700);let c=t.pack.id==="bruno";c&&i.burst(t.x,t.y-
t.high,["#ff7d9c","#ffb3c4"],10,40*i.u,2*i.u);let l=a(t,k=>k.act(c?"tap":"failed",{rate:1.4}),4e3);return await i.wait(1500),await i.carry(180,k=>this.o={fly:1,card:n,up:Math.ceil(
(1-k)*5)/5}),await l,await this.fly(...this.post),this.busy--,s}async leave(){let{s:t,home:a}=this;if(a)await this.fly(a.x,a.y-a.high*.75);else{let{x0:i,x1:o}=t.sky(this.y);await this.
fly(this.x<(i+o)/2?i-60:o+60,this.y-60,900)}a&&this.lone(!1),this.home=null,this.gone=!0,t.drop(this.el,0)}},ih=(e,t)=>t.rare("cheat")?t.pickOne("who cheats",e.flatMap(a=>a.pack.cheats?
[a,a,a]:[a])):null,oh=e=>["sulk","grumpy"].find(t=>e.pack.anims[t])||e.pick("quiet"),sh=(e,t,a)=>{let i=e.world.packs.find(o=>o.id==="bruno");return i&&!e.still?new _0(e,i,t,a):null};var W0=new WeakMap;function hs(e,t,a=1){let i=e.pack,o=e.pick(t),{dress:s}=e.player,n=W0.get(s)?.[o];if(n)return n;let r=i.total(o,2)-i.total(o,1),[h,c]=[i.W,0];for(let k=0;k<a;k++){
let f=i.draw(o,i.total(o,2)-i.outro(o)+Math.round(r*k/a),{...s,cycles:3});for(let u=0;u<f.length;u++)f[u]&&(h=Math.min(h,u%i.W),c=Math.max(c,u%i.W+1))}let l=h<c?[i.feet.x-h,c-i.feet.
x]:[i.body.w/2,i.body.w/2];return W0.set(s,{...W0.get(s),[o]:l}),l}var Ja=.5*4e3,Kd=e=>e.mirrored?Ja/2:0,E0=(e,t)=>(e%t+t)%t,Vd=(e,t)=>{let a=e.pack,i=a.fps(t)/1e3,o=(a.total(t,2)-a.total(t,1))/i;return{into:a.intro(t)/i,out:a.outro(t)/i,round:o,fits:o>
0&&E0(o+1,Ja)<2}};function A0(e){let t=e.pick(e.has("nod")?"nod":"quiet"),{round:a,fits:i}=Vd(e,t);if(e.loop(t),!i)return;let o=I(),s=E0(o-Kd(e),a);e.player.t0=o-s,e.player.f=Math.
floor(s/1e3*e.pack.fps(t))-1}async function Qd(e,t,a,i=()=>!0){let o=e.pick("listen"),{into:s,out:n,round:r}=Vd(e,o),h=t+s-Kd(e),c=t+E0(-h,Ja);if(await e.wait(Math.max(0,c-I())),!i())
return;e.seen(o);let l=!1,k=Math.max(1,Math.round((a-c-s-n)/r)),f=e.player.play(o,{dir:e.dir,cycles:k}).then(()=>l=!0);for(e.player.t0=Math.min(I(),c);!l;)if(await Promise.race([f,
e.wait(200)]),!l&&!i())return e.away()}var Xd=(e,t,a)=>[...e.pets.filter(i=>!t.includes(i)&&!i.gone&&!i.air&&i.key===a),...(e.snailpost?.all||[]).filter(i=>i.surface===a&&i.at).map(i=>({bound:i.x,wide:i.at.w/2*e.unit}))];
function Zd(e,{x0:t,x1:a},i,o=[],s=5){let n=[...e].sort((C,S)=>C.x-S.x),r=Math.ceil(n.length/2),h=n.length===1,c=new Map(n.map((C,S)=>[C,h?C.dir:S<r?1:-1])),l=new Set(n.filter(C=>C.
has("listen"))),k=(C,S)=>{let[F,H]=hs(C,S).map(W=>(W+s/2)*C.cell);return C.pack.turn==="flip"&&c.get(C)!==C.pack.faces?[H,F]:[F,H]},f=C=>k(C,l.has(C)?"listen":C.has("nod")?"nod":"q\
uiet"),u=()=>n.reduce((C,S)=>C+f(S)[0]+f(S)[1],0),d=C=>{let[S,F]=k(C,"listen"),[H,B]=k(C,C.has("nod")?"nod":"quiet");return S+F-H-B},w=n.reduce((C,S)=>C+S.x,0)/n.length,p=n.reduce(
(C,S)=>C+k(S,S.has("nod")?"nod":"quiet").reduce((F,H)=>F+H),0),m=u(),y=o.map(C=>[C.bound,C.wide?C.wide+s/2*i:(Math.max(...hs(C,"quiet"))+s/2)*C.cell]).map(([C,S])=>[C-S,C+S]).sort(
(C,S)=>C[0]-S[0]),g=[],b=t;for(let[C,S]of[...y,[a,a]])g.push([b,Math.min(C,a)]),b=Math.max(b,S);let v=([C,S])=>Math.abs(A(w,C+m/2,S-m/2)-w),_=g.filter(([C,S])=>S-C>=m).sort((C,S)=>v(
C)-v(S))[0],O=_||g.reduce((C,S)=>S[1]-S[0]>C[1]-C[0]?S:C);for(O[1]-O[0]>=Math.min(p,a-t)?[t,a]=O:h&&l.clear();l.size>(h?0:1)&&u()>a-t;){let C=[...l].reduce((S,F)=>d(F)>d(S)?F:S);if(d(
C)<=i)break;l.delete(C)}let x=Math.min(1,(a-t)/u()),j=new Map,M=A(w-u()*x/2,t,Math.max(t,a-u()*x));for(let C of n){let[S,F]=f(C);j.set(C,M+S*x),M+=(S+F)*x}return{spots:j,dirs:c,gear:l}}var lm={melody:`G4:1.5 A4:.5 G4 E4:3 | G4:1.5 A4:.5 G4 E4:3 | D5:2 D5 B4:3 | C5:2 C5 G4:3 | A4:2 A4 C5:1.5 B4:.5 A4 | G4:1.5 A4:.5 G4 E4:3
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
:6"},cm=[[0,"Silent night,"],[1,"holy night"],[2,"All is calm,"],[3,"all is bright"],[4,"Round yon Virgin"],[5,"Mother and Child"],[6,"Holy Infant so"],[7,"tender and mild"],[8,"Sl\
eep in heavenly peace"],[10,"Sleep in heavenly peace"]],S0={melody:["gus","rollo","brick","nimbo","nook","noodle","bruno","cobble","moby"],alto:["brick","nook","noodle","rollo","ni\
mbo","cobble","bruno","moby","gus"],bass:["moby","bruno","cobble"],tenor:["bruno","nook","cobble","brick","moby"],bells:["nimbo","rollo","brick"],high:["noodle","rollo","nimbo","br\
ick","gus"],drone:["cobble","moby","bruno"]},km=["bass","tenor","drone"],fm=["bells","high"],dm={melody:1,alto:.62,bass:.8,tenor:.5,bells:.3,high:.34,drone:.45},um={C:0,D:2,E:4,F:5,
G:7,A:9,B:11},wm=e=>{let t=0;return e.split(/[\s|]+/).flatMap(a=>{let[i,o=1]=a.split(":"),s=t;return t+=o*.35,i==="-"?[]:[{at:s,d:o*.35,n:12*(+i[1]+1)+um[i[0]]}]})},pm=Object.fromEntries(
Object.entries(lm).map(([e,t])=>[e,wm(t)]));function R0(e,t={}){let a=[...new Set(e)],i=new Map;for(;a.length;)for(let o of Object.keys(S0).slice(0,a.length)){let s=a.filter(r=>!S0.
melody.includes(r)),n=S0[o].find(r=>a.includes(r))||s.find(r=>km.includes(o)?t[r]<56:fm.includes(o)&&t[r]>68)||s[0]||a[0];a.splice(a.indexOf(n),1),i.set(n,{part:o,loud:dm[o],notes:pm[o]})}
return i}function Jd(e,t){return{length:72*.35,words:cm.map(([a,i])=>[a*6*.35,i]),parts:Object.fromEntries([...R0(e,t)].map(([a,{notes:i}])=>[a,i.map(({at:o,d:s})=>[o,s])]))}}var kn=(e,t,a)=>e.
chip(0,a,e.note(t),{w:e.TRI,vib:[5,.12],env:e.sung(a)});var ym="#241822",mm="#dfe5ee",B0=5,ls=9,gm=7,bm=(e,t,a)=>{let i=t<2?5.6:5-(t-2)*.35;return t<0||t>=ls-1||Math.abs(e)>i?null:t<1?a?Math.abs(e+2)<1.2?"#c8ecff":"#6cc4ec":"#3f4a5e":t<
2||t>=4.6&&t<5.6?"#5d6a80":e<2-i?"#dfe5ee":e>i-1.6?"#737f93":"#a3aebf"},qd=(e,t,a)=>{let i=new Map,[o,s]=[Math.sin(t),Math.cos(t)],n=Math.max(e,Math.round(Math.abs(B0*o))+3),r=(h,c,l)=>i.
set(`${h} ${c}`,[h,c,l]);for(let h=-ls;h<=ls;h++)for(let c=-ls;c<=ls;c++){let l=bm(c*s+h*o,h*s-c*o+.01,a);l&&r(c,n+h,l)}for(let h of[-1,1]){let[c,l]=[h*B0*s,n+h*B0*o];for(let k=0;k<=
20;k++){let f=k/20*(Math.PI/2);r(Math.round(c*Math.sin(f)),Math.round(l*(1-Math.cos(f))),mm)}}for(let[h,c]of[...i.values()])for(let[l,k]of[[1,0],[-1,0],[0,1],[0,-1]])i.has(`${h+l} ${c+
k}`)||r(h+l,c+k,ym);return[...i.values()]},j0=(e,t=0,a=!0)=>{let i=e.pack.hands;if(!i)return"";let o=`pail ${t.toFixed(1)} ${a}`;if(!i.items[o]){let[s,n]=i.hook||[0,0],r=e.pack.turn===
"dir"?1:e.pack.faces,h=(e.y-De(e)[1])/e.cell-n,c=qd(Math.max(2,Math.min(gm,Math.floor(h)-ls)),t*r,a),l=Math.max(...c.map(([,k])=>k));i.items[o]=(k,f,u)=>{let d=Math.round(f+i.at[0])+
s,w=Ur(e.pack)-l,p=Math.round(u)>=w+l?w:Math.min(Math.round(u+i.at[1])+n,w),m=()=>c.forEach(([y,g,b])=>i.rect(k,d+y,p+g,1,1,b));i.whole?i.whole(f,u,m):m()},i.items[o].grip=i.at}return o},
C0=(()=>{let e=qd(2,0,!1),t=13,a=Math.min(...e.map(([,s])=>s)),i=Math.max(...e.map(([,s])=>s))-a+1,o=new Array(t*i).fill(null);for(let[s,n,r]of e)Math.abs(s)<7&&(o[(n-a)*t+s+6]=r);
return{w:t,h:i,px:o}})();var xm="#05030c",tu="#ff5a2e",Mm="#ffc15a";function eu(e,t,a,i){let{W:o,H:s}=e,n=e.draw(t,a,{...i,shadow:!1}),r=new Uint8Array(o*s),h=[];for(let g=0;g<o*s;g++){if(!n[g]||r[g])continue;
let b=[g];r[g]=1;for(let v=0;v<b.length;v++){let _=b[v]%o,O=(b[v]-_)/o;for(let[x,j]of[[_-1,O],[_+1,O],[_,O-1],[_,O+1]]){let M=j*o+x;x<0||j<0||x>=o||j>=s||!n[M]||r[M]||(r[M]=1,b.push(
M))}}b.length>h.length&&(h=b)}let c=h.map(g=>g%o),l=h.map(g=>Math.floor(g/o)),k=Math.min(...c),f=Math.min(...l),u=Math.max(...c)-k+1,d=Math.max(...l)-f+1,w=new Uint8Array(u*d);h.forEach(
(g,b)=>w[(l[b]-f)*u+c[b]-k]=1);let p=new Set,m=[],y=(g,b)=>{let v=b*u+g;g<0||b<0||g>=u||b>=d||w[v]||p.has(v)||(p.add(v),m.push([g,b]))};for(let g=0;g<u;g++)y(g,0),y(g,d-1);for(let g=0;g<
d;g++)y(0,g),y(u-1,g);for(let[g,b]of m)y(g-1,b),y(g+1,b),y(g,b-1),y(g,b+1);for(let g=0;g<u*d;g++)p.has(g)||(w[g]=1);return{w:u,h:d,on:w,foot:e.feet.x-k}}var vm=(e,t,a)=>{let i=Math.
abs(e),o=i-5.6,s=t-27;if(Math.abs(o)<3&&s>-1.7*a&&s<(.7+.5*o)*a)return Math.abs(o)<.9&&s<0?Mm:tu;let n=t-(16.5+.05*i*i);return i<9&&Math.abs(n+.9*(Math.abs(i%3-1.5)-.75))<.75*a*(1-
(i/9)**3)?tu:null};function au({w:e,h:t,foot:a},i,o){return{w:(Math.ceil(Math.max(a,e-a)*i+Math.abs(o))+3)*2,h:Math.ceil(t*i)}}function N0(e,{w:t,h:a},{size:i,lean:o=0,open:s=0}){let n=new Array(
t*a).fill(null),r=Math.min(a,Math.round(e.h*i));for(let h=0;h<r;h++){let c=(h+.5)/i,l=e.h-1-Math.min(e.h-1,Math.floor(c)),k=t/2+Math.round(o*(h/a));for(let f=0;f<t;f++){let u=(f+.5-
k)/i,d=Math.floor(u+e.foot);d<0||d>=e.w||!e.on[l*e.w+d]||(n[(a-1-h)*t+f]=s>0&&vm(u,c,s)||xm)}}return n}var iu=3,ie=(e,t)=>e+Math.random()*(t-e),ye=(e,t)=>!!e.pack.states[t],Mo=()=>!0,su=e=>e.pack.heavy||0,_i=e=>su(e)>=1,rh=e=>su(e)*1e4+e.pack.body.w*e.pack.body.h,lh=e=>(e.pack.body.
h-(e.pack.body.over||0))*e.cell*.86,T0=e=>e.pack.moves.flee||e.pack.moves.run||e.pack.moves.walk,Gt=(e,t)=>{e.dir=t<e.x?-1:1},fn=e=>e.map(t=>[Math.random(),t]).sort((t,a)=>t[0]-a[0]).
map(t=>t[1]);var Xt=(e,t,a=8e3)=>{let i=I();return e.every(()=>t()||I()-i>a)},Na=(e,t)=>{let a=Promise.resolve();return(i,o,s)=>i===e.pet?a=a.then(()=>e._(o(i))):t.find(n=>n.pet===i)?.do(o,s)??
Promise.resolve()},_m=e=>Object.fromEntries(e.map(t=>[t.pack.id,t.pack.sounds?.tone])),da=(e,t)=>[e.pet,...t.map(a=>a.pet)],Wm={gus:[16,0],moby:[24,0],rollo:[10,0],cobble:[9,0],brick:[
6,16],bruno:[2,0],noodle:[12,0]},Em=(e,t,{x0:a,x1:i},o)=>{let s=e.filter(u=>u!==t).sort((u,d)=>u.x-d.x),n=s.length>>1;t&&s.splice(n,0,t);let r=new Map(s.map((u,d)=>[u,d<n||u===t&&s.
length>1?1:-1])),h=s.map(u=>{let[d,w]=Wm[u.pack.id]||u.pack.stand||[0,0],[p,m]=r.get(u)>0?[w,d]:[d,w];return[u,u.half*1.15+p*o,u.half*1.15+m*o]}),c=h.reduce((u,[,d,w])=>u+d+w,0),l=Math.
min(1,(i-a)/c),k=new Map,f=(a+i-c*l)/2;for(let[u,d,w]of h)k.set(u,f+d*l),f+=(d+w)*l;return{spots:k,dirs:r}},Be=async(e,t,a,i="run")=>{e.key!==t.pet.key?await e.jump(t.ground,a):await e.
walk(a,i)},_e=async(e,t,a,i,o=620)=>{let s=e.x,n=e.y;Gt(e,t),e.air=!0,e.on="",e.loop(e.pick("leap")),await e.over(o,r=>{e.x=N(s,t,r),e.y=N(n,typeof a=="function"?a():a,r)-i*q(r)})},
Se=(e,t,a)=>({w:e,h:t,px:Array.from({length:e*t},(i,o)=>a(o%e,Math.floor(o/e))||null)}),Je=(e,...t)=>{let a=Math.max(...t.map(i=>i.length));return Se(a,t.length,(i,o)=>e[t[o][i]])},
L0="#2a1a22",Ta=["#c08a4e","#a06a3a","#8a562f","#6e4226"],P0=17,Am=e=>Se(e,P0,(t,a)=>{let i=Math.min(t,e-1-t);return i<Math.floor(a/6)?null:i===Math.floor(a/6)||a===P0-1||a===0&&i>
0?L0:a<3?a===1?Ta[0]:Ta[1]:a===6||a===12?"#d9a441":t%9===4||a>12?Ta[3]:Ta[t%9<4?1:2]}),I0=Se(46,25,(e,t)=>{let a=[[10,16,10],[23,12,12],[36,16,10]],i=9;for(let[s,n,r]of a)i=Math.min(
i,Math.hypot(e-s,(t-n)*1.05)-r);return t>14&&(i=Math.min(i,e<1||e>44?9:-1)),i>0?null:i>-1.2||t===24?"#173a24":(e*7+t*13)%53===0?"#ff6b6b":t<8||(e+t*3)%11<2?"#7fd46a":(e*5+t*7)%13<3?
"#2f7a3c":"#49a653"}),ou=Se(42,25,(e,t)=>{let a=Math.min(e,41-e,t,24-t);return a?a<4?a===1?Ta[0]:Ta[1]:a===4?Ta[3]:Math.abs((t-4)*2-(e-4))<4?Ta[0]:t%6===2?Ta[3]:Ta[2]:L0}),Sm=Se(44,
23,(e,t)=>{let a=3+5*Math.abs(Math.sin(e/7.2))*(e/44)+Math.max(0,7-e)*1.6+Math.max(0,e-36)*1.6;return t<a?null:t<a+1?"#7d9cc4":t<a+4?"#ffffff":(e+t)%9===0?"#c9dcf0":t>18?"#b9cfe8":
"#e8f1fb"}),Y0=Je({k:L0,a:"#4a4560",b:"#6b6588",l:"#9fdcff",w:"#ffffff",r:"#ff5f6d",o:Ta[1]},"....kkkkk......","..kkkaaakkkkkk.",".kaabbbbbbbbark",".kabbkkkkbbbbak",".kabkllwkkbbba\
k",".kabklllkkbbbak",".kabbkkkkbbbbak",".kaaaaaaaaaaaak","..kkkkkkkkkkkk.","......kok......","......kok......",".....kookk.....",".....kokok.....","....kok.kok....","....kok.kok...\
.","...kok...kok...","...kok...kok...","..kok.....kok..","..kok.....kok..",".kok.......kok.",".kkk.......kkk."),D0={w:"#ffffff",y:"#fff2ad",o:"#ffd76a",h:"#fff6c866"},$0=[Je(D0,"..\
.............","...............","...............","...............",".......y.......","......ywy......",".....ywwwy.....","....ywwwwwy....",".....ywwwy.....","......ywy......","..\
.....y.......","...............","...............","...............","..............."),Je(D0,".......y.......",".......w.......","..o....w....o..","...y.hhwhh.y...","....whywyhw..\
..","...hhwwwwwhh...","...hywwwwwyh...","ywwwwwwwwwwwwwy","...hywwwwwyh...","...hhwwwwwhh...","....whywyhw....","...y.hhwhh.y...","..o....w....o..",".......w.......",".......y.....\
.."),Je(D0,".......o.......","...............",".o.....y.....o.","...............","...............","......yyy......",".....yhwhy.....","o.y..ywwwy..y.o",".....yhwhy.....","......\
yyy......","...............","...............",".o.....y.....o.","...............",".......o.......")],Rm=[40,110,80],Bm=(e,t,a)=>{if(typeof nt=="function"&&nt("(prefers-reduced-mo\
tion: reduce)").matches){e.style.opacity=.4,V(a,160);return}Rm.reduce((o,s,n)=>(V(()=>$0[n+1]?t($0[n+1].px):a(),o+s),o+s),0)},jm=(e,t,a)=>{let[i]=$0,o=e.prop(i,t,a+i.h/2*e.u,"pxm-f\
ront pxm-snap");Bm(o.el,o.show,()=>o.away(0))},dn=Se(26,48,(e,t)=>t<3||e<3?t===0||e===0||t===2&&e>2||e===2&&t>2?"#8e93b5":"#ffffff":e>24-(47-t)*.12?e<26-(47-t)*.12?"#c9cde4":null:(e+
t)%5===0||(e-t+60)%5===0?"#c9cde488":null),Ue=async(e,t,a=!0)=>{if(await e.carry(380,i=>{let o=a?1-Q(i):Q(i);for(let s of t)s.at(s.x,s.y,o*s.h)}),!a)for(let i of t)i.away(0)},ch="p\
xm-stands",li=(e,t,a,i)=>{let o=e.ground.y+(i?.startsWith(ch)?e.u:0),s=e.prop(t,a,o,i);return Object.assign(s,{x:a,y:o}),s.at(a,s.y,s.h),s},hh=async(e,t,a,i,o,s=i.h+6*e.u)=>{let n=t.
y,r=t.y,h=!1;e.tick(()=>h?!1:(r=Math.min(r,t.y),t.y<=r||n-r<s*.7?!0:(t.under=o,!1))),await t.jump(e.ground,a,{high:s}),h=!0,t.under=o},kh=["water","mug","soup","noodles","jar","dro\
p","battery","cable"],Wi=(e,t,a,i=.38)=>{let o=e.prop(t,-999,-999),s={by:a,away:()=>(s.by=null,o.away(0)),el:o.el,at:o.at,h:o.h,tilt:0};return e.tick(()=>{let n=s.by;if(!n)return!1;
vi(o.el,n);let{x0:r,x1:h}=e.ground,c=t.w*e.u,l=n.x+(s.dx?s.dx(n):n.dir*n.reach*.75)-c/2,k=n.y-(s.dy?s.dy(n):n.pack.body.h*n.cell*i+o.h/2);return o.el.style.visibility=n.gone?"hidde\
n":"",o.el.style.transformOrigin="50% 100%",o.el.style.transform=`translate(${zt(l)}px,${zt(k)}px) rotate(${s.tilt}rad) scaleX(${s.flip?-1:1})`,o.el.style.clipPath=`inset(-40px ${Math.
max(0,l+c-h)}px -40px ${Math.max(0,r-l)}px)`,!0}),s},G0=(e,t,a,i)=>{let o=e.u;for(let s=0;s<6;s++)e.bit(a,i,{color:Z(t.px.filter(Boolean)),size:2*o,delay:s*40,ms:420,to:[[ie(-6,6)*
o,14*o,0]]})},Ei=async(e,t,a)=>{let i=e.u,{w:o,h:s}=a.picture;if(await t.wait(250),t.pack.hands&&t.pack.states.take){let{px:h}=a.picture,c=w=>Se(o,s,(p,m)=>m<s*w/3+(w&&p%4<2?1:0)?null:
h[m*o+(t.mirrored?o-1-p:p)]),l=[0,1,2].map(w=>Ze(t.pack,`half ${w}`,c(w))),k=Ze(t.pack,"nothing"),f=w=>t.loop(t.pack.moves.carry.id,{item:w,rate:.01,had:!0,steady:!0}),u=a.x-t.dir*
t.apart("gift");Math.abs(u-t.x)>2&&await t.stride(A(u,...t.range()),t.pack.moves.walk);let{el:d}=a.prop;if(e.endShot(),t.wait(60).then(()=>d.style.visibility="hidden"),await t.act(
"take",{item:l[0],rate:1.2}),f(l[0]),await t.wait(420),t.pack.hands.up){let[w,p]=Kr(t,l[0]),[m,y]=Oe(t),g=s/2*i;d.style.visibility="",f(k),await t.over(420,b=>a.prop.at(N(w,m,b),N(
p,y+g,b)-16*i*q(b),0,0,1-.5*b*b)),a.prop.away(0),e.sound("crack",{x:t.x,loud:.4}),G0(e,a.picture,m,y),await t.wait(500)}else for(let w of[l[1],l[2],k])e.sound("crack",{x:t.x,loud:.4}),
G0(e,a.picture,...De(t)),f(w),await t.wait(420);await t.act("tap",{rate:1.1});return}let[n,r]=[a.x,e.ground.y];await t.over(200,h=>a.prop.at(N(n,t.x+t.dir*t.half*.8,Q(h)),N(r,t.y-t.
high*.35,Q(h)))),a.prop.away(0),G0(e,a.picture,t.x+t.dir*t.half*.8,t.y-t.high*.4),await t.act("tap",{rate:1.1})},Ki=(e,t,a,i,o=520,s=60)=>(t.by=null,e.carry(o,n=>{t.at(N(a[0],i[0],
n),N(a[1],i[1],n)-s*e.u*q(n))})),Ma=(e,t,a,i=14,o=40)=>e.burst(t,a,["#6cc4ec","#c8ecff","#4a8fe0"],i,o*e.u,2*e.u),H0=(e,t,a)=>e.bit(t,a,{color:Z(["#ffffffcc","#dfe6f0cc"]),size:ie(
3,6)*e.u,ms:ie(900,1500),to:[[ie(-6,6)*e.u,-18*e.u,.8],[ie(-12,12)*e.u,-38*e.u,0]]}),cs=["#ffd45e","#6cc4ec","#ff7f8f","#8fe07a","#c39bff"],un=(e,t)=>e.bit(t.x+ie(-.6,.6)*t.half,t.
y-t.high-4*e.u,{text:Z(["♪","♫"]),color:Z(cs),size:12+4*e.u,ms:1300,to:[[ie(-8,8)*e.u,-14*e.u,1],[ie(-18,18)*e.u,-34*e.u,0]]}),fh=e=>ra(e.wears).find(t=>e.pack.slots?.head?.includes(
t))||(e.pack.bald?e.pack.wear[0].id:null),Oo=e=>(e.pack.slots?.head||[]).filter(t=>!t.includes(":")&&t!==e.pack.bald&&t!==e.pack.wear[0].id),wn=e=>!e.pack.slots?.full?.includes(e.wears)||
e.wears===e.pack.wear[0].id,pn=(e,t)=>{let a=fh({pack:e.pack,wears:t}),i=Qa(e.pack,t,e.pack.bald||a),o=e.pack.brings?.[a];return o&&!ra(t).some(s=>e.pack.slots.hand?.includes(s))?Qa(
e.pack,i,o):i},Cm=(e,t)=>{let a=[],i=new Set;return t.forEach((o,s)=>{if(!o||i.has(s))return;let n=[s];i.add(s);for(let r of n)for(let h of[-e-1,-e,1-e,-1,1,e-1,e,e+1])t[r+h]&&!i.has(
r+h)&&(i.add(r+h),n.push(r+h));n.length>a.length&&(a=n)}),a},ks=(e,t,a)=>{let i=e.pack,o=i.states.idle[0],s=i.draw(o,0,{...i.dress(t,e.colour),shadow:!1}),n=i.draw(o,0,{...i.dress(
a,e.colour),shadow:!1}),r=Cm(i.W,s.map((p,m)=>!!p&&p!==n[m])).map(p=>[p%i.W,Math.floor(p/i.W)]);if(!r.length)return null;let h=new Set(r.map(([p,m])=>m*i.W+p)),c=r.map(p=>p[0]),l=r.
map(p=>p[1]),[k,f,u,d]=[Math.min(...c),Math.max(...c),Math.min(...l),Math.max(...l)],w=f-k+1;return{...Se(w,d-u+1,(p,m)=>{let y=(u+m)*i.W+k+p;return h.has(y)?s[y]:null}),dx:k+w/2-i.
feet.x,dy:i.feet.y-d-1}},ua=e=>e.pack.turn==="flip"?e.dir*e.pack.faces:1,dh=e=>{let t=Oo(e)[0],a=e.pack.bald||e.pack.wear[0].id,i=t&&ks(e,t,a);return i?{x:i.dx,y:i.dy}:{x:0,y:e.pack.
body.h}},Nm=1.35,vo={edge:"#2a63b8",dark:"#4aa8f0",mid:"#8fd6ff",light:"#ffffff"},yn=(e,t)=>{let a=e.u,i=t.pack.fountain,o={sp:0,at:null},s=I(),n={level:0},r=()=>Math.max(0,n.level*
(Nm+.11*Math.sin((I()-s)/230)+.05*Math.sin((I()-s)/97))),h=()=>(t.mirrored?-1:1)*t.cell,c=lh(t)*.92;return n.middle=()=>t.x+(o.at?o.at[0]*h():0),n.foot=()=>t.y-(o.at?o.at[1]*t.cell:
c),n.top=()=>t.y-(o.at?o.at[2]*t.cell:c+(22*r()+3)*a),n.blow=()=>i?t.loop(i,{flow:o}):t.loop(t.pick("party")),n.away=()=>n.level=0,e.tick(()=>(o.sp=r(),!0)),i||Tm(e,t,n,r,()=>t.y-c),
n},Tm=(e,t,a,i,o)=>{let c=0,l=f=>{let u=new Uint8Array(2132),d=Math.round(22*f),w=42-d,p=Math.min(1,d/9),m=(O,x)=>O>=0&&x>=0&&O<41&&x<52&&u[x*41+O],y=(O,x)=>{O>=0&&x>=0&&O<41&&x<52&&
(u[x*41+O]=1)};for(let O=0;O<=d;O++){let x=1.5+(O<3?.6:0)+.5*Math.sin((O+c*1.6)*.8),j=Math.max(2,Math.round(x*2));for(let M=0;M<j;M++)y(Math.round(20-x)+M,42-O)}let g=[[-7,3.5],[-5,
-1.4],[0,-3.4],[5,-1.4],[7,3.5],[3,1.6],[0,2.8],[-3,1.6]].map(([O,x],j)=>[20+O*p,w+x*p+(j===2?Math.sin(c/2)*.7:0)]),b=g.flatMap((O,x)=>{let[j,M,C,S]=[7,0,1,2].map(F=>g[(x+F)%8]);return Array.
from({length:10},(F,H)=>[0,1].map(B=>.5*(2*M[B]+(C[B]-j[B])*(H/10)+(2*j[B]-5*M[B]+4*C[B]-S[B])*(H/10)**2+(3*M[B]-j[B]-3*C[B]+S[B])*(H/10)**3)))});for(let O=0;O<52;O++)for(let x=0;x<
41;x++){let j=!1;b.forEach(([M,C],S)=>{let[F,H]=b[(S+1)%b.length];C>O!=H>O&&x<(F-M)*(O-C)/(H-C)+M&&(j=!j)}),j&&y(x,O)}let v=new Array(2132).fill(null),_=(O,x,j)=>{O>=0&&x>=0&&O<41&&
x<52&&(v[Math.round(x)*41+Math.round(O)]=j)};for(let O=0;O<52;O++)for(let x=0;x<41;x++)m(x,O)?_(x,O,!m(x,O+1)||!m(x+1,O)||!m(x+1,O+1)?vo.dark:!m(x,O-1)||!m(x-1,O-1)?vo.light:vo.mid):
(m(x-1,O)||m(x+1,O)||m(x,O-1)||m(x,O+1))&&_(x,O,vo.edge);for(let O=1;O<d-1;O++)(O+c*2)%7<3&&_(20,42-O,vo.light);if(d>6)for(let O=0;O<6;O++){let x=(c+O*4)%24/24,j=Math.round(20+(O%2?
1:-1)*(6+5*x+O*.5)),M=Math.round(w+2+(d+8)*x*x),C=O%3?vo.mid:vo.light;if(M<52)for(let[S,F]of[[0,-1],[0,0],[-1,0]])_(j+S,M+F,C)}return v},k=e.prop({w:41,h:52,px:l(0)},t.x,t.y,"",{of:t,
behind:!0});e.every(1e3/16,()=>c++),e.tick(()=>{let f=i();return k.el.style.visibility=f<.05?"hidden":"",f>=.05&&re(k.el,41,52,l(f)),k.at(a.middle(),o()+9*e.u),!0})},nu={fountain:{
lead:e=>!!e.pack.pranks?.fountain,several:!0,mood:2,play:async(e,t)=>{let a=e.pet,i=e.u,o=t.find(f=>_i(f.pet)),s=[...fn(t.filter(f=>f!==o)).slice(0,o?2:3),...o?[o]:[]],[n,r]=a.range(),
h=Math.min(110*i,(r-n)/2);await e.walk(A(a.x,n+h,r-h),"run"),await e.gather(t);let c=yn(e,a),{top:l,foot:k}=c;for(let f of s){if(!f.here)continue;let u=f.pet,d=y=>{for(let g of t)g!==
f&&g.do(b=>(Gt(b,a.x),b.loop(b.pick(y))))};d("quiet"),c.blow();let w=!1,p=!1,m=f.do(async y=>{await _e(y,c.middle(),()=>l()+4*i,46*i),w=!0,_i(y)&&Ma(e,a.x,k(),10),y.loop(y.pick("sc\
ared"),{shadow:!1}),await y.every(()=>(y.x=c.middle()+Math.sin(I()/260)*3*i*c.level,y.y=l()+4*i,p)),await y.fall(Z([-1,1])*ie(170,260),-240),_i(y)||await y.walk(y.room()),Gt(y,a.x),
await y.act(_i(y)?"failed":"tap",{rate:1.3}),_i(y)&&await y.walk(y.room()),y.loop(y.pick("quiet"))},2e4);await Xt(a,()=>w||!f.here,2500),f.here&&(_i(u)?(await e.carry(900,y=>c.level=
.14*Math.abs(Math.sin(y*9))),a.loop(a.pick("scared")),e.every(110,()=>c.level&&H0(e,a.x+ie(-1,1)*u.half,l())),await e.carry(1500,y=>c.level=.1+.05*Math.sin(y*40)),e.burst(a.x,k(),[
"#ffffff","#c8ecff","#6cc4ec"],26,90*i,3*i),p=!0,c.level=0,a.loop(a.pick("tickle"))):(await e.carry(900,y=>c.level=Q(y)),u.loop(u.pick("party"),{shadow:!1}),d("party"),e.shot([a,u]),
await e.wait(1900),e.endShot(),p=!0,await e.carry(420,y=>c.level=1-Q(y))),await e._(m))}c.away(),e.each(t,f=>f.act("tickle",{rate:1.2})),await e._(a.act("done"));for(let f of da(e,
t))e.world.count(f,"fountain")}},bath:{lead:e=>!!e.pack.pranks?.bath,several:!0,mood:2,play:async(e,t)=>{let a=e.pet,i=e.u,o=Na(e,t),{x0:s,x1:n,y:r}=e.ground,h=.72,c=[a],l=a.half*2,
k=t.map(x=>x.pet).sort((x,j)=>(x.pack.hot?1:0)-(j.pack.hot?1:0)||rh(j)-rh(x));for(let x of k)(l+x.half*2*h<n-s-30*i||x.pack.hot)&&(c.push(x),l+=x.half*2*h);l=Math.min(l,n-s-16*i);let f=A(
a.x,s+l/2+8*i,n-l/2-8*i),u=new Map,d=f-l/2,w=[...c].sort((x,j)=>x.x-j.x),p=l/w.reduce((x,j)=>x+j.half*2,0);for(let x of w)u.set(x,d+x.half*p),d+=x.half*2*p;let m=x=>x.x<f?f-l/2-x.half*
1.1:f+l/2+x.half*1.1;await e.all(w.map(x=>o(x,j=>Be(j,e,A(m(j),...j.range())).then(()=>Gt(j,f)))));let y=li(e,Am(Math.round(l/i)+16),f,ch);await Ue(e,[y]);let g=0,b=r-P0*i;e.every(
260,()=>H0(e,f+ie(-.45,.45)*l,b)),e.every(70,()=>{g&&e.bit(f+ie(-.47,.47)*l,b+i,{color:Z(["#ffb35c","#ff7a33","#ffffff"]),size:ie(2,4)*i,ms:420,to:[[ie(-3,3)*i,-ie(6,16)*i,0]]})});
let v=async x=>{let j=u.get(x);await hh(e,x,j,y,!0,44*i),Ma(e,x.x,b,12,26),Gt(x,f),x.loop(x.pick(ye(x,"bathing")?"bathing":"quiet"))},_=c.filter(x=>x.pack.hot);for(let x of c.filter(
j=>!j.pack.hot))await o(x,v),await e.wait(350);let O=()=>e.shot([a],l<200*i&&y);_.length||O(),await e.wait(_.length?1200:3e3);for(let x of _){await o(x,v),O(),await e.wait(900),g=1,
y.el.animate([0,1,-1,1,0].map(M=>({marginLeft:M*i+"px"})),{duration:160,iterations:16});for(let M of c)M!==x&&!ye(M,"unmoved")&&(M===a?a.loop(a.pick("scared")):o(M,C=>C.loop(C.pick(
"scared"))));await e.wait(1300),e.endShot();let j=M=>async C=>{Ma(e,C.x,b,10,34);let S=C.x<f?-1:1,F=C.room(A(f+S*(l/2+ie(.9,1.6)*C.half),...C.range()));await hh(e,C,F,y,!1,90*i),await C.
act("scared",{rate:1.3}),Gt(C,f),C.loop(C.idle())};await e.all(c.filter(M=>M!==x&&!ye(M,"unmoved")).map(M=>o(M,j(M)))),await o(x,M=>M.act("done")),g=0}await e.wait(_.length?700:1500),
e.endShot(),await Ue(e,[y],!1);for(let x of c)x.under=!1,e.world.count(x,"bath");await e.all(c.map(x=>o(x,j=>j.act("tap"),6e3)))}},ride:{lead:e=>!!e.pack.pranks?.ride,with:e=>!_i(e),
mood:3,play:async(e,t)=>{let a=e.pet,[i]=e.invite(!0,t);if(!i)return;let[o,s]=a.range(),n=a.x-o>s-a.x?o:s,r=n===o?s:o;await e.walk(Math.abs(n-a.x)<200*e.u?r:a.x,"run"),await e._(i.
do(u=>Be(u,e,A(a.x-Math.sign(n-a.x)*(a.half+u.half),...u.range())))),a.dir=Math.sign(n-a.x)||1,a.loop(a.idle());let h=!1,c=!1,l=e.luck("sudden")<.5,k=i.do(async u=>{await _e(u,a.x,
a.y-lh(a),34*e.u),u.dir=a.dir,u.loop(u.pick("party")),h=!0,await u.every(()=>(u.x=a.x,u.y=a.y-lh(a)+Math.abs(Math.sin(I()/150))*1.5*e.u,c)),await u.fall(a.dir*(l?-420:-190),l?-420:
-200),Gt(u,a.x),await u.act(l?"failed":"meet",{rate:1.2}),await u.walk(u.room())},3e4);if(await Xt(a,()=>h||!i.here,2500),!i.here)return;e.shotWhile(()=>h&&!c&&i.here,[a,t]),await e.
wait(500);let f={...a.pack.moves.walk,rate:1.8};await e._(a.stride(a.x+(n-a.x)*.55,f)),l?(c=!0,await e._(a.stride(n,a.pack.moves.run||f)),await e._(a.act("thinking"))):(await e._(a.
stride(n,f)),c=!0),await e._(k),Gt(a,t.x),await e._(a.act("tap")),e.world.count(a,"rides"),e.world.count(t,"rides")}},hat:{lead:e=>!!e.pack.pranks?.hat,with:e=>!!Oo(e).length,mood:-2,
play:async(e,t)=>{let a=e.pet,i=e.u,[o]=e.invite(!0,t);if(!o)return;let s=t.wears;(!wn(t)||!fh(t))&&(s=Z(Oo(t)));let n=pn(t,s),r=ks(t,s,n);if(!r)return;let[h,c]=a.range(),l=t.x-h>c-
t.x?1:-1,k=!1,f=!1,u=!1,d=!1,w=o.do(async O=>{O.key!==a.key&&await O.jump(a.ground,O.x),O.dir=-l,s!==O.wears&&O.costume(s),await O.act("done"),O.loop(O.idle()),await Xt(O,()=>k,15e3),
O.costume(n),await O.act("scared",{rate:1.4}),O.loop(O.pick("thinking")),await Xt(O,()=>f,5e3),Gt(O,a.x);let x={...T0(O),rate:(T0(O).rate||1)*1.1};O.loop(x.id,{rate:x.rate}),await O.
each(j=>{let M=a.x-O.x,C=(O.half+a.half)*.95;if(O.dir=Math.sign(M)||1,Math.abs(M)<=C+1)return u;O.x=A(O.x+O.dir*Math.min(Math.abs(M)-C,x.speed*O.cell*Math.min(j,4)),...O.range())}),
O.loop(O.idle()),await Xt(O,()=>d,9e3),O.costume(s===O.wears?void 0:s),await O.act("tap")},4e4),p=A(t.x+l*(t.half+a.half)*.95,h,c);await e.walk(A(p+l*60*i,h,c)),await e.wait(700),await e.
_(a.stride(p,a.pack.moves.sneak||a.pack.moves.walk)),Gt(a,t.x);let m=a.pick(ye(a,"snatch")?"snatch":"take"),y=e.play(m,{item:null});if(await e.wait(a.pack.total(m)/a.pack.fps(m)*1e3*
(a.pack.grabs??.45)),!o.here)return;t.costume(n),k=!0;let g=Wi(e,r,a,.6);g.flip=ua(t)<0,await e._(y);let b=l>0?h:c;await e.jump(e.ground,A(t.x-l*(t.half+a.half)*1.3,h,c),{high:t.high+
12*i}),f=!0,await e._(a.stride(b,a.pack.moves.run||a.pack.moves.walk)),u=!0,a.dir=l;let v=dh(a);if(g.dx=O=>ua(O)*v.x*O.cell,g.dy=O=>v.y*O.cell+g.h,a.loop(a.pick("quiet")),e.shot([a,
t],g),e.burst(a.x,a.y-a.high,["#ffd45e","#ffffff"],10,30*i,2*i),await Xt(a,()=>Math.abs(t.x-a.x)<(t.half+a.half)*1.1||!o.here,9e3),!o.here)return;await e.wait(900),e.shot([a,t],g),
e.wait(200).then(()=>e.endShot()),a.loop(a.pick("scared"));let _=[t.x+ua(t)*r.dx*t.cell,t.y-r.dy*t.cell];g.flip=!1,g.el.style.clipPath="",await Ki(e,g,[a.x+ua(a)*v.x*a.cell,a.y-v.y*
a.cell],_,520,30),d=!0,g.el.remove(),await e._(a.act(ye(a,"snubbed")?"snubbed":"failed")),await e._(w),e.world.count(a,"hats")}},tongue:{lead:e=>!!e.pack.pranks?.tongue&&!!e.pack.tongue,
mood:-1,play:async(e,t)=>{let a=e.pet,i=e.u,o=a.pack.tongue,[s]=e.invite(!0,t);if(!s)return;let[n,r]=a.range(),h=t.x-n>r-t.x?-1:1,c=Z(t.pack.foods.filter(x=>Ui("foods",x,t.own))),l=t.
pack.thing(c.id),k=!!t.pack.hands?.items[c.id]&&!!t.pack.states.take;t.key!==a.key&&await e._(s.do(x=>x.jump(a.ground,x.x)));let f=k?t.x+h*t.apart(c.id):A(t.x+h*(t.half+(l.w/2+4)*i),
n,r),u=e.ground.y,d=a.room(A(f+h*ie(120,190)*i,n,r)),w=(d-f)*h>80*i?d:A(f+h*150*i,n,r);s.do(x=>{x.dir=h,x.loop(x.idle())}),await e.walk(w,"run"),a.dir=-h;let p=e.prop(l,f,u,"pxm-fr\
ont");await p.up(380);let m=s.do(async x=>{if(!k){await x.act("tap",{rate:1.3}),x.loop(x.pick("quiet"));return}p.el.style.visibility="hidden",await x.act("take",{item:c.id,dir:h}),
x.item=c.id,x.loop(x.pack.moves.carry.id,{item:c.id,rate:.5}),e.says(x,"Yum!",1300);let j=x.y;for(let M=0;M<2;M++)await x.over(300,C=>x.y=j-9*i*q(C));x.y=j,await x.wait(700)});a.loop(
a.pick("quiet")),await e._(m),a.loop(o.open),await e.wait(420);let y=()=>[a.x+a.dir*o.at[0]*a.cell,a.y-o.at[1]*a.cell],g=k?De(t):[f,u-l.h/2*i],b=0,v=!1,_=e.line(o.colour,3*i,()=>{if(b<
0)return null;let[x,j]=y();return[x,j,N(x,g[0],b),N(j,g[1],b)]},a);e.shotWhile(()=>b>.5,[a,t],p,_),await e.carry(170,x=>b=x),v=!0,p.el.style.visibility="",t.item=null,k&&s.do(x=>x.
loop(x.pick("scared"))),await e.carry(300,x=>{b=1-x;let[j,M]=y();p.at(N(j,g[0],b),N(M,g[1],b)+l.h/2*i)}),b=-1,p.away(0);let O=s.do(async x=>{k||await x.act("scared",{rate:1.4}),e.says(
x,"…?",1300);for(let j of[-h,h,-h])x.dir=j,x.loop(x.pick("thinking")),await x.wait(700);x.dir=h,x.loop(x.idle()),await x.wait(900)},12e3);await e._(a.act("tap",{rate:1.2})),v&&ye(
a,"hide")?await e._(a.act("hide")):await e._(a.act("tickle")),await e._(O),await e._(s.do(x=>x.act("failed",{rate:1.2}))),e.world.count(a,"tongue")}},revenge:{lead:e=>!e.world||e!==
e.world.together.culprit(),with:e=>!e.world||e===e.world.together.culprit(),several:!0,mood:1,play:async(e,t)=>{let a=e.pet,i=e.u,o=e.world.together,s=t.find(B=>B.pet===o.culprit());
if(!s)return;let n=s.pet,r=t.filter(B=>B!==s),[h,c]=a.range(),l=a.x<n.x?-1:1,k=A(n.x,h+70*i,Math.max(h+70*i,c-70*i)),f=B=>Math.sign(De({pack:a.pack,dir:B,x:0,y:0,cell:1})[0]),u=a.pack.
turn==="dir"&&f(1)===f(-1)?-f(1):a.nearer<0?-1:1,d=ko([n,...r.map(B=>B.pet)],k,-u,u<0?c-k:k-h),w=!1,p=!1,m=!1,y=s.do(async B=>{if(await Be(B,e,k,"walk"),p=!0,B.dir=-l,B.loop(B.pick(
"asleep")),await Xt(B,()=>w,4e4),await B.fall(0,-620),B.pack.loves?.includes("rain")&&!B.pack.pranks?.chase){await B.act("done"),await B.act("party",{rate:1.1}),Gt(B,a.x),await B.act(
"thanks"),m=!0;return}if(_i(B)){e.sound("fire",{x:B.x});for(let W=0;W<26;W++)e.wait(W*60).then(()=>H0(e,B.x+ie(-1,1)*B.half,B.y-ie(.3,1)*B.high));m=!0,B.loop(B.pick("scared")),await B.
wait(1600),Gt(B,a.x),await B.act("failed");return}for(let W=0,R=-l;W<2;W++,R=-R){let[D,P]=B.range();await B.stride(R>0?Math.min(P,B.x+190*i):Math.max(D,B.x-190*i),T0(B))}await B.walk(
B.room()),Gt(B,a.x),await B.act("snubbed"in B.pack.states?"snubbed":"failed"),m=!0},6e4);r.forEach(B=>B.do(async W=>{await Be(W,e,A(d.get(W),...W.range()),"run"),Gt(W,k),W.loop(W.idle())})),
await e.walk(u<0?h:c,"run"),await e.duck(),await e.wait(600);let g=j0(a),b=g?null:Wi(e,C0,a,.5),v=(B,W)=>a.loop(a.pack.moves.carry.id,{item:a.item=j0(a,B,W),rate:.01});a.item=g||null,
await e._(Xt(a,()=>p||!s.here,8e3)),await e.rise();let _=A(k+(a.x<k?-1:1)*(g?nn(n)+Math.abs(De(a)[0]-a.x)+10*i:n.half+a.half+8*i),h,c),O=Math.sign(k-_)||1,x=A(_-O*40*i,h,c);if(await(g?
e._(a.stride(x,a.pack.moves.carry)):e.walk(x)),await e._(a.stride(_,g?{...a.pack.moves.carry,rate:.5}:a.pack.moves.sneak||{...a.pack.moves.walk,rate:.6})),a.dir=O,g?v(0,!0):a.loop(
a.idle()),await e.wait(900),g){e.sound("creak",{x:a.x,loud:.5});for(let B of[-.3,-.6,-.8])v(B,!0),await e.wait(110);await e.wait(260),e.sound("whoosh",{x:a.x});for(let B of[-.2,.5])
v(B,!0),await e.wait(50);v(1.2,!0)}else b.dy=B=>B.high*.9+b.h*.4,await e.carry(260,B=>{b.tilt=O*1.9*Q(B)});let[j,M]=g?De(a):[a.x+O*a.reach*.9,a.y-a.high],[C,S]=g?[j+O*7*a.cell,M+6*
a.cell]:[j,M],F=g?Math.min(-10*i,e.ground.y-n.high-14*i-S):0;for(let B=0;B<60;B++)e.bit(C+ie(-3,3)*i,S,{color:Z(["#6cc4ec","#c8ecff","#4a8fe0"]),size:ie(2,4)*i,delay:B*5,ms:460,to:[
...g?[[(n.x-C)*ie(.45,.6),F+ie(-4,9)*i,1]]:[],[n.x-C+ie(-16,16)*i,e.ground.y-S-ie(0,24)*i,.8]]});g&&e.wait(130).then(()=>v(1.9,!1)),e.shot([a,n],!g&&b),await e.wait(330),w=!0,e.sound(
"splash",{x:n.x,loud:1}),Ma(e,n.x,e.ground.y-n.high*.5,44,60),e.every(140,()=>{!m&&!n.gone&&e.bit(n.x+ie(-1,1)*n.half,n.y-ie(.2,.9)*n.high,{color:"#8fd4f5",size:2*i,ms:480,to:[[0,26*
i,0]]})});for(let B of r)B.do(W=>W.act("tickle").then(()=>W.loop(W.pick("party"))));await e.wait(500);let H=null;if(e.endShot(),g){for(let W of[1.2,.5,0])v(W,!1),await e.wait(70);let B=a.
item;a.item=null,await e.play(a.pick("give"),{item:B,dir:O,had:!0,steady:!0}),H=e.prop(C0,a.x+O*a.lays,e.ground.y)}else await e.carry(240,B=>b.tilt=O*1.9*(1-Q(B))),b.dy=null;a.loop(
a.pick("party")),await e.wait(g?1500:2600),g?await H.down(260):b.away(),e.burst(a.x+O*(g?a.lays:a.reach*.75),g?e.ground.y-6*i:a.y-a.high*.4,["#ffffff","#cfc8d4"],8,24*i,3*i),await e.
_(y),o.even(n);for(let B of[a,...r.map(W=>W.pet)])e.world.count(B,"revenge")}},hide:{lead:Mo,several:!0,mood:1,play:async(e,t)=>{let a=e.pet,i=e.u,{x0:o,x1:s}=e.ground,[n,r]=a.range(),
h=a.x-n<r-a.x,c=h?1:-1,l=Math.max(...t.map(_=>_.pet.half*2))+26*i,k=Math.min(t.length,Math.max(1,Math.floor((s-o-a.half*4)/l))),f=fn(t).slice(0,k),u=(s-o-a.half*3)/k,d=e.world.settings.
season&&[11,0,1].includes(new Date().getMonth()),w=f.map((_,O)=>(h?o+a.half*3:s-a.half*3)+c*u*(O+.5));await e.walk(h?n:r,"run"),a.dir=-c,a.loop(a.pick("quiet"));let p=fn([I0,ou,d?Sm:
I0,I0,ou]),m=_=>ye(_.pet,"hide"),y=f.map((_,O)=>m(_)?null:li(e,p[O%p.length],w[O],ch));await Ue(e,y.filter(Boolean));let g=new Set,b=new Set;f.forEach((_,O)=>_.do(async x=>{await x.
wait(O*200),await Be(x,e,w[O],"run"),x.dir=-c;let j=y[O];if(m(_)){for(b.add(_),await Xt(x,()=>a.dir===c,6e4);!g.has(_);)await Promise.race([x.act("hide",{rate:.6}),Xt(x,()=>g.has(_),
2e4)]);return}await hh(e,x,w[O],j,!0),x.dir=-c,x.loop(x.pick("quiet")),await x.over(260,M=>x.sink=.85*M),b.add(_),await Xt(x,()=>g.has(_),6e4),await x.over(160,M=>x.sink=.85*(1-M)),
x.sink=0,await hh(e,x,w[O],j,!1),await x.act("tickle",{rate:1.2}),x.loop(x.idle())},7e4)),e.each(t.filter(_=>!f.includes(_)),_=>(Gt(_,a.x),_.loop(_.pick("quiet"))));for(let _=1;_<=
10||_<=30&&f.some(O=>O.here&&!b.has(O));_++)a.say(String(_),null,690),e.world.sounds.effect("tick",{x:a.x,pitch:.8+Math.min(_,10)*.06}),await e.wait(700);a.dir=c,t.length<3&&await e.
_(a.act("meet",{rate:1.3}));let v=null;for(let[_,O]of f.entries()){if(!O.here)continue;let x=A(w[_]-c*(O.pet.half+a.half*.7),n,r);if(await e.walk(x,k>2&&!_?"run":"walk"),a.dir=c,a.
loop(a.pick("thinking")),e.sound("giggle",{by:O.pet,loud:.5}),await e.wait(k>2?700:1100),m(O)){v?.here||(v=O),await e.jump(e.ground,A(w[_]+c*(O.pet.half+a.half),n,r),{high:O.pet.high+
14*i});continue}g.add(O),e.shot([a,O.pet],y[_]),e.sound("tada"),y[_].el.animate([0,2,-2,2,0].map(j=>({marginLeft:j*i+"px"})),{duration:200}),await e._(a.act(ye(a,"shout")?"shout":"\
meet",{rate:1.5})),e.endShot(),e.world.count(a,"found")}if(await Ue(e,y.filter(Boolean),!1),!v?.here)for(let _ of f)g.add(_);if(v?.here){for(let _ of[-c,c,-c])a.dir=_,a.loop(a.pick(
"thinking")),await e.wait(700);for(let _ of f)g.add(_);await e.wait(900),e.burst(v.pet.x,v.pet.y-v.pet.high,cs,20,70*i,2*i),e.sound("tada",{x:v.pet.x}),e.each(t,(_,O)=>_.act(O===v?
"party":"tickle")),e.world.count(v.pet,"hidden"),await e._(a.act("failed",{rate:1.2}))}else e.each(t,_=>_.act("party")),await e._(a.act("done"))}},goal:{lead:Mo,several:!0,mood:1,play:async(e,t)=>{
let a=e.pet,i=e.u,o=Na(e,t),s=da(e,t),{x0:n,x1:r,y:h}=e.ground,c=(n+r)/2,l=a.x<c,k=l?1:-1,f=e.pickOne("keeper",t).pet,u=(l?r:n)-k*(30*i+f.half),d=s.filter(R=>R!==f),w=Math.max(...d.
map(R=>R.half)),p=d.reduce((R,D)=>R+D.half*1.8,0),m=r-n-60*i-f.half*2-w*2.2-26*i,y=u-k*A(m-p,90*i,240*i),g=Math.min(1,Math.max(.4,(m-Math.abs(u-y))/p)),b=new Map,v=y-k*(w*2.2+26*i);
for(let R of d)b.set(R,v-k*R.half*.9*g),v-=k*R.half*1.8*g;let _={...dn};l?_.px=dn.px.map((R,D)=>dn.px[D]):_.px=dn.px.map((R,D)=>dn.px[Math.floor(D/26)*26+25-D%26]);let O=li(e,_,(l?
r:n)-k*15*i,"pxm-back"),x=o(f,async R=>{await Be(R,e,u),R.dir=-k,R.loop(R.idle())});await Ue(e,[O]),await e.all(d.map(R=>o(R,async D=>{await Be(D,e,A(b.get(D),...D.range())),D.dir=
k,D.loop(D.idle())}))),await e._(x);let j=e.prop({w:Za,h:Za,px:b0},y,h,"pxm-front");j.up(),j.el.style.transformOrigin="50% 50%";let M=j.where,C=e.little({x:e.inside((u+y)/2),watch:M});
C.rise();let S=sh(e,M,d.slice(0,3)),F=ih(d.slice(0,3),e);S&&await S.come((l?r:n)-k*15*i,h-_.h*i);let H=0,B=!1;for(let R of d.slice(0,3)){if(R!==a&&!t.find(E=>E.pet===R)?.here)continue;
if(j.at(y,h),R===F&&S){let E=u-k*(f.half+44*i);await o(R,async Yt=>{await Yt.walk(y-k*Yt.half*.8);let It=Yt.x,Ht=E-k*Yt.half*.8,Qt=fe=>Math.abs(Ht-It)/i/(fe.speed*Yt.pack.fps(fe.id)*
2.4),{sneak:Zt,walk:dt}=Yt.pack.moves,Kt=Zt&&Qt(Zt)<3?Zt:dt,te=!1;e.steps.add(()=>{if(Yt.x===It&&j.near===void 0)return!0;let fe=A(Yt.x+k*Yt.half*.8,...l?[y,E]:[E,y]);return j.near=
fe,j.at(fe,h,0,(fe-y)/(6*i)),!te&&C.alive&&Math.abs(fe-C.x)<20*i&&(te=!0,C.hop(34)),!j.stop}),await Yt.stride(Ht,{...Kt,rate:Math.max(Kt.rate||1,Qt(Kt))}),Yt.loop(Yt.pick("quiet"))}),
j.stop=!0;let $t=await S.foul(R,o);if(e.carry(500,Yt=>j.at(N(E,y,Yt),h-20*i*q(Yt),0,-8*Yt)),$t){o(R,async Yt=>{await Yt.walk(A(c-k*9999,...Yt.range())),Yt.dir=k,Yt.loop(oh(Yt))}),await e.
wait(700);continue}await o(R,Yt=>Yt.walk(A(b.get(Yt),...Yt.range())))}let D=!B&&f.pack.plugs&&e.rare("plug"),P=D||e.luck("save")<.42,L=ie(4,26)*i,X=(l?r:n)-k*12*i,J=u-k*f.half*.6;if(await o(
R,async E=>{await E.walk(A(y-k*(E.half+26*i),...E.range())),E.dir=k,E.loop(E.idle()),await E.wait(400),await E.stride(y-k*E.half*.95,E.pack.moves.run||E.pack.moves.walk)}),D){B=!0;
let{id:E,x:$t,y:Yt,hits:It,out:Ht}=f.pack.plugs,Qt=f.cell,Zt=ae=>e._(Xt(f,()=>f.player.id!==E||f.player.f>=ae,6e3)),dt=()=>[f.x-k*$t*Qt,h-Yt*Qt+(j.h||0)/2];o(f,async ae=>{ae.dir=-k,
await ae.play(E),ae.loop(ae.idle())}),await e._(Xt(f,()=>f.player.id===E,3e3)),await Zt(It-10),o(R,ae=>ae.act("kick",{rate:1.6})),await e.carry(330,ae=>{let[Me,T]=dt();j.at(N(y,Me,
ae),N(h,T,ae)-14*i*q(ae))}),e.world.sounds.effect("thump",{x:f.x,loud:.6}),e.burst(...dt(),["#ffffff","#ffd45e"],8,24*i,2*i);let Kt=!0;e.steps.add(()=>Kt&&(j.at(...dt()),!0)),await Zt(
Ht),Kt=!1,e.world.sounds.effect("boing",{x:f.x,loud:.8});let[te,fe]=dt();await e.carry(800,ae=>j.at(N(te,y,ae),N(fe,h,ae*ae)-40*i*q(ae),0,-k*12*ae)),o(R,ae=>ae.act("failed",{rate:1.6})),
e.world.count(f,"saves"),await e.wait(900),o(R,async ae=>{await ae.walk(A(b.get(ae),...ae.range())),ae.dir=k,ae.loop(ae.idle())});continue}o(R,E=>E.act("kick",{rate:1.6})),o(f,async E=>{
await E.wait(120),P||Math.random()<.5?await E.jump(e.ground,E.x-k*4*i,{high:24*i}):await E.act("scared",{rate:1.6}),E.dir=-k,E.loop(E.idle())});let et=P?J:X;await e.carry(430,E=>j.
at(N(y,et,E),h-L*E-16*i*q(E))),P?(e.burst(J,h-L,["#ffffff","#ffd45e"],8,24*i,2*i),e.sound("groan",{x:c}),o(R,E=>E.act("failed",{rate:1.6})),await e.carry(700,E=>j.at(N(J,y+k*40*i,E),
h-L*(1-E)-50*i*Math.abs(Math.sin(E*7))*(1-E))),e.world.count(f,"saves")):(H++,e.sound("crowd",{x:c}),e.bit(c,h-96*i,{text:"GOAL!",color:"#ffd45e",size:30,ms:1300,to:[[0,-10,1],[0,-22,
0]]}),e.burst(R.x,R.y-R.high,cs,16,60*i,2*i),o(R,E=>E.act("party",{rate:1.2})),await e.carry(420,E=>j.at(X,h-L*(1-E)*(1-E))),e.world.count(R,"goals"),e.shot([R,f],O,j)),await e.wait(
900),e.endShot(),o(R,async E=>{await E.walk(A(b.get(E),...E.range())),E.dir=k,E.loop(E.idle())})}j.down();let W=H*2>=Math.min(3,d.length);C.alive&&C.hop(),await e.all(s.map(R=>o(R,
D=>D.act(R===f!==W?"party":"failed")))),await e.all([Ue(e,[O],!1),S?.leave()])}},copy:{lead:Mo,several:!0,mood:1,play:async(e,t)=>{let a=e.pet;await e.gather(t);let i=(e.ground.x0+
e.ground.x1)/2,o=async(s,n,r)=>{let h=t.map((c,l)=>c.do(async k=>{await k.wait(260+l*170),k.dir=a.dir,await k.act(ye(k,s)?s:"failed",n),!r&&(k.dir=a.dir,k.loop(k.idle()))}));await e.
_(a.act(s,n)),r||a.loop(a.idle()),await e.all(h)};a.dir=a.x<i?1:-1,await o("hello",{rate:1.3}),a.dir=-a.dir,a.loop(a.idle()),await e.wait(500),await o("kick",{rate:1.2}),e.each(t,s=>(s.
dir=-s.dir,s.loop(s.idle())),260),a.dir=-a.dir,a.loop(a.pick("thinking")),await e.wait(1700),await o("tickle",{rate:1.2}),e.wait(900+t.length*170).then(()=>e.shot([a])),await o(ye(
a,"faint")?"faint":"failed",{rate:1.1},!0),e.endShot(),ye(a,"revive")&&await e._(a.act("revive",{rate:1.4})),await e._(a.act("done")),await e.all(t.map(s=>s.do(n=>n.act(ye(n,"reviv\
e")?"revive":"tap"))))}},band:{lead:e=>ye(e,"music"),several:!0,whole:!0,mood:2,play:async(e,t,{early:a=e.rare("early")}={})=>{let i=e.pet,o=e.u,s=Na(e,t),n=da(e,t),r=n.find(_=>ye(
_,"mic"))||n.find(_=>ah(_.pack.sounds?.plays)),h=fn(n).filter(_=>_!==r),c=Promise.resolve(e.world.sounds.jam?.(n));e.risks.push(()=>c.then(_=>_?.stop())),await e.gather(t),e.star=r;
let{spots:l,dirs:k}=Em(n,r,e.ground,o),f=_=>{_.dir=k.get(_),_.loop(_.pick(ye(_,"ready")?"ready":"quiet"))},u=e.all(n.map(_=>s(_,async O=>(await Be(O,e,A(l.get(O),...O.range()),"wal\
k"),f(O)))));e.shade(.45);let d=await e._(c);await u,r&&ye(r,"mic")?await s(r,async _=>(await _.act("mic"),f(_))):await e.wait(900);let w=8*1e3/4,p=new Map,m=I()+50,y=_=>_.player.id===
p.get(_),g=async(_,O)=>{await e.wait(Math.max(0,m+_*w-90-I())),d?.join(O),await e.wait(Math.max(0,m+_*w-I()));let x=O.pick(ye(O,"music")?"music":"party");return p.set(O,x),s(O,j=>j.
loop(x))};d?.again(),e.every(380,()=>{for(let _ of p.keys())y(_)&&Math.random()<.7&&un(e,_)}),e.every(120,()=>{for(let _ of p.keys())y(_)?d?.join(_):d?.rest(_)});for(let _=0;_<h.length;_++)
await g(_,h[_]),a&&r&&ye(r,"early")&&_===Math.min(1,h.length-1)&&s(r,async O=>(await O.act("early"),f(O)));let b=Math.ceil((h.length+(a?1:0))/4)*4;a&&b<8&&(b=8),r&&await g(b,r),e.shot(
[r||i]),e.every(520,()=>e.burst(Z(n).x+ie(-30,30)*o,e.ground.y-ie(60,110)*o,cs,10,40*o,2*o)),await e.wait(m+(b+4)*w-I()),p.clear(),e.endShot();for(let _ of h)s(_,f);let v=r&&s(r,_=>_.
act(ye(_,"micdrop")?"micdrop":"done"),7e3);d?.stop(),await e.wait(r?3e3:400),e.sound("tada"),e.shade(0);for(let _ of n)e.world.count(_,"band");await e.all(n.map(_=>_===r?v:s(_,O=>O.
act("done"),7e3)))}},listen:{lead:e=>ye(e,"nod"),with:e=>ye(e,"nod"),several:!0,mood:1,play:async(e,t)=>{let a=e.world,i=da(e,t),o=Na(e,t),s=!!a.hears,n=i.reduce((m,y)=>m+y.half*3,
0),r=a.together.stage(e.pet,n),{spots:h,dirs:c,gear:l}=Zd(i,r,e.u,Xd(a,i,r.key));await e.all(i.map(m=>o(m,async y=>{let g=A(h.get(y),...y.range(r));y.key!==r.key?await y.jump(r,g):
Math.abs(g-y.x)>3&&await y.walk(g),y.dir=c.get(y),A0(y)})));let k=0,f=()=>(!s||a.hears?k=0:k||=I(),!k||I()-k<800),u=Math.ceil((I()+300)/Ja)*Ja,d=l.size>5?Ja/2:Ja,w=u+(l.size+1)*d+(s?
ie(8,14)*1e3:5*Ja);await e.wait(u-I());let p=!s&&e.asked&&e.music("groove",{loop:!0});for(e.every(Ja/2,()=>{for(let m of i)!ye(m,"listen")&&!m.gone&&m.player.id===m.pick("nod")&&un(
e,m)}),e.wait(u+(l.size+1)*d+1200-I()).then(()=>I()<w&&e.shot([e.pet])),await e.all(fn([...l]).map((m,y)=>o(m,async g=>(await Qd(g,u+(y+1)*d,w,f),A0(g)),w-u+9e3)));f()&&I()<w;)await e.
wait(200);e.endShot(),p?.stop?.(),await e.wait(Ja/4)}},carol:{lead:()=>!0,several:!0,whole:!0,mood:2,play:async(e,t)=>{let a=da(e,t),i=Na(e,t),o=e.u,s=new Map;await e.gather(t);let n=(Math.
min(...a.map(k=>k.x))+Math.max(...a.map(k=>k.x)))/2;e.shade(.45),e.every(110,()=>{let{x:k,y:f}=e.above(),u=Math.max(e.ground.y,e.world.screen(k,e.ground.y-1).y1)-f;e.bit(k,f,{color:Z(
["#ffffff","#dbe8f4","#f3f6ff"]),size:Z([1,2,2,3])*o,ms:ie(4200,6800),to:[[ie(-20,20)*o,u*.5,.9],[ie(-30,30)*o,u,.7]]})});for(let k of a)i(k,f=>{Math.abs(n-f.x)>4&&Gt(f,n),f.loop(f.
pick("quiet"))});await e.wait(1100);let r=Jd(a.map(k=>k.pack.id),_m(a)),h=Promise.resolve(e.world.sounds.sing?.(a));e.risks.push(()=>h.then(k=>k?.stop())),await e._(h);let c=I(),l=-1;
for(e.every(230,()=>{for(let[k,f]of s)f&&Math.random()<.28&&un(e,k)});I()-c<r.length*1e3;){let k=(I()-c)/1e3,f=r.words.findLastIndex(u=>u[0]<=k);f>l&&(l=f,e.say(r.words[f][1],1e3*((r.
words[f+1]?.[0]??r.length)-r.words[f][0])-150)),k>1&&!e.key&&e.shot([e.pet]);for(let u of a){let d=(r.parts[u.pack.id]||[]).some(([w,p])=>k>=w&&k<w+p);s.get(u)!==d&&(s.set(u,d),i(u,
w=>w.loop(w.pick(d?ye(w,"sing")?"sing":"music":"quiet"))))}await e.wait(50)}s.clear(),e.endShot(),await e.wait(500),e.shade(0);for(let k of a)e.burst(k.x,k.y-k.high,cs,14,50*o,2*o),
e.world.count(k,"carol");await e.all(a.map(k=>i(k,f=>f.act("party",{rate:1.3}),7e3)))}},story:{lead:e=>!!e.pack.pranks?.story&&!!e.pack.anims.campfire&&!e.world?.spots?.of(e).on,several:!0,
mood:2,play:async(e,t)=>{let a=e.pet,i=e.u,{x1:o,y:s}=e.ground;await e.walk(Math.min(a.x,o-a.half-56*i),"run"),await e.gather(t,52*i,-22*i),a.dir=1;let n=M=>M.do(C=>(Gt(C,a.x),C.loop(
C.pick("quiet"))));t.forEach(n),e.shade(.62);let r=e.glow(a.x+8*i,s);await e.play("marshmallow",{rate:1.8}),a.loop(a.pick(ye(a,"tale")?"tale":"asleep"));let h=eu(a.pack,a.pick("par\
ty"),8,a.pack.dress(a.wears,a.colour)),c=(a.x-a.view.x0)/i,l=Math.max(1.2,Math.min(3,(s-a.view.y0-10)/(h.h*i))),k=A(h.foot*l-c,0,24),f=au(h,l,k+iu),u={...f,px:N0(h,f,{size:1})},d=e.
prop(u,a.x,s,"pxm-back"),w=1,p=0,m=a.x,y=0,g=d.el.style;e.tick(M=>{if(d.at(m,s),M-y<66)return!0;y=M;let C=(w-1)/Math.max(.1,l-1);return re(d.el,f.w,f.h,N0(h,f,{size:w,lean:C*(k+iu*
Math.sin(M/620)),open:p})),!0}),g.opacity=0,g.transition="opacity .8s",d.el.offsetWidth,g.opacity=.88;for(let[M,C]of[[.35,null],[.7,e.pickOne("scared",t)],[1,e.pickOne("scared",t)]]){
let S=w,F=1+(l-1)*M;C?.do(async H=>{await H.act("scared",{rate:1.2}),H.loop(H.pick("quiet"))}),await e.carry(1500,H=>w=N(S,F,Q(H))),await e.wait(500)}e.sound("sting",{x:a.x,loud:.9}),
await e.carry(260,M=>p=N(.4,1,M)),e.each(t,M=>M.loop(M.pick("scared")),260),e.wait(500).then(()=>e.shot([a],d)),await e.wait(1100),e.says({x:a.x+k/2*i,y:s-33*l*i},"BOO!",1300),e.wait(
700).then(()=>e.endShot());let b=t.find(M=>ye(M.pet,"unmoved"))||t.reduce((M,C)=>rh(C.pet)>rh(M.pet)?C:M),v=t.filter(M=>M!==b);b.do(M=>(Gt(M,a.x),M.loop(M.pick(ye(M,"unmoved")?"unm\
oved":"scared"))));let _=v.map((M,C)=>M.do(async S=>{await S.fall(0,-ie(420,560));let F=b.pet,H=F.y-lh(F);!C&&!_i(S)?(await _e(S,F.x,H,40*i,480),S.loop(S.pick("scared")),await S.wait(
2600),await S.fall(-(F.dir||1)*130,-220),await S.walk(S.room())):(await S.jump(e.ground,A(F.x+(C%2?1:-1)*(F.half+S.half)*.62,...S.range()),{high:50*i}),Gt(S,a.x),S.loop(S.pick("sca\
red")),await S.wait(2e3),await S.walk(S.room()))},14e3));await e.wait(1600);let O=w,x=e.inside(a.x-(a.half+14*i));e.shade(.25),r(),await e.carry(700,M=>{let C=Q(M);w=N(O,.4,C),m=N(
a.x,x,C),p=Math.max(0,1-3*M)});let j=e.little({x,watch:()=>a.x});j.rise().then(()=>j.alive&&j.set("happy")),d.away(400),await e._(a.act("tickle")),e.shade(0),await e.all(_);for(let M of da(
e,t))e.world.count(M,"story");await e.all(t.map(M=>M.do(C=>C.act("tickle",{rate:1.3}))))}},photo:{lead:Mo,several:!0,whole:!0,mood:2,play:async(e,t)=>{let a=e.pet,i=e.u,o=Na(e,t),s=da(
e,t),[n,r]=a.range(),h=a.x-n<r-a.x?-1:1;await e.gather(t,0,h*30*i);let c=a.x,l=A(h<0?Math.min(...s.map(O=>O.x-O.half))-34*i:Math.max(...s.map(O=>O.x+O.half))+34*i,e.ground.x0+10*i,
e.ground.x1-10*i),k={...Y0};h<0&&(k.px=Y0.px.map((O,x)=>Y0.px[Math.floor(x/15)*15+14-x%15]));let f=li(e,k,l,`${ch} pxm-snap`);await Ue(e,[f]),await e.walk(A(l-h*(a.half+8*i),n,r),"\
run"),a.dir=h,await e._(a.act("take",{rate:1.3,item:a.pack.hands&&Ze(a.pack,"nothing")})),e.each(t,O=>(O.dir=h,O.loop(O.pick("party")))),e.every(500,()=>e.bit(l,f.y-23*i,{color:"#f\
f5f6d",size:3*i,ms:240,to:[[0,0,1]]})),await e.walk(c,"run"),a.dir=h,a.loop(a.pick("party"));let u=t.length>1&&e.luck("away")<.6?e.pickOne("who looks away",t):null;u?.do(O=>(O.dir=
-h,O.loop(O.pick("moment")))),e.shot([a]),await e.wait(1500),e.endShot(),jm(e,l-h*2*i,f.y-16*i);let d=Im(e,s);d.el.style.opacity=0,await e.wait(110),await e.wait(500);for(let O of s)
o(O,x=>x.loop(x.idle()));let w=d.w*d.k,p=d.h*d.k,m=e.screen,y=(Math.min(...s.map(O=>O.x))+Math.max(...s.map(O=>O.x)))/2,g=A(y,m.x0+w/2+8,Math.max(m.x0+w/2+8,m.x1-w/2-8)),b=Math.max(
m.y0+p/2+w*.026+16,e.ground.y-Math.max(...s.map(O=>O.high))-p/2-26*i),v=(O,x,j,M)=>{d.el.style.transform=`translate(${zt(O-w/2)}px,${zt(x-p/2)}px) rotate(${M}deg) scale(${j})`};v(l,
f.y-18*i,.08,-14),d.el.style.opacity=1,await e.carry(760,O=>v(N(l,g,Q(O)),N(f.y-18*i,b,Q(O)),.08+.92*Q(O),-14+11*O)),e.burst(g,b,cs,18,w*.5,2*i),await e.wait(3400);let _=e.all(s.map(
O=>o(O,x=>x.act(x===u?.pet?"failed":"tickle"),7e3)));await e.wait(1500),await e.carry(520,O=>{v(g,b-20*i*Q(O),1-.2*O,-3),d.el.style.opacity=1-O}),await _,await Ue(e,[f],!1);for(let O of s)
e.world.count(O,"photo")}},yawn:{lead:e=>!!e.pack.anims.yawn,several:!0,mood:1,play:async(e,t)=>{let a=e.pet,i=[...t].sort((r,h)=>Math.abs(r.pet.x-a.x)-Math.abs(h.pet.x-a.x)),o=r=>r.
play(r.pack.anims.yawn?"yawn":r.pick("moment"),{rate:1.1}),s=!1;i.forEach((r,h)=>r.do(async c=>{c.loop(c.idle()),await c.wait(1500+h*1300),await o(c),c.loop(c.pick("asleep")),await Xt(
c,()=>s,4e4),await c.wait(h*250),await c.act("waking",{rate:1.2})},1)),await e._(o(a)),a.loop(a.idle()),await e.wait(1500+i.length*1300+900);let n=[...e.world.littles].filter(r=>r.
pet===a||t.some(h=>h.pet===r.pet)).slice(0,4);for(let r=0;r<4;r++)n[r]&&e.sound("yawn",{by:n[r].pet,x:n[r].x,loud:.35,pitch:1.9+r*.12}),await e.wait(325);for(let r of[i[0],i.at(-1)])
Gt(a,r.pet.x),a.loop(a.pick("thinking")),await e.wait(1e3);e.shot([a]),await e._(o(a)),e.endShot(),a.loop(a.pick("asleep")),await e.wait(6e3),s=!0,await e._(a.act("waking",{rate:1.2})),
await e.wait(i.length*250+600)}},share:{lead:Mo,not:"rivals",mood:4,play:async(e,t)=>{let a=e.pet,i=e.u,[o]=e.invite(!0,t);if(!o)return;let s=e.world.together.mood(a,t)<-2,n=t.x>a.
x?1:-1,r=a.pack.foods.filter(m=>Ui("foods",m,a.own)),h=r.filter(m=>!kh.includes(m.id)),c=Z(h.length?h:r),l=a.pack.thing(c.id);o.do(async m=>{m.key!==a.key&&await m.jump(a.ground,m.
x),s?(m.dir=n,await m.act(ye(m,"snubbed")?"snubbed":"failed"),m.dir=n):Gt(m,a.x),m.loop(m.idle())}),await e.walk(a.nearer<0?a.range()[0]:a.range()[1],"run"),await e.duck(),await e.
wait(500);let k=Wi(e,l,a,.42);await e.rise();let f=a.x<t.x?-1:1,u=Math.ceil(l.w/2),d=(u/2+3)*i,w=A(t.x+f*(t.apart("gift")+d),e.ground.x0,e.ground.x1);await e.walk(A(w+f*(a.apart("g\
ift")+d),...a.range())),Gt(a,t.x),a.loop(a.idle()),await Ki(e,k,[a.x+a.dir*a.reach*.75,a.y-a.high*.3],[w,e.ground.y],360,12),await e._(o.do(async m=>{Gt(m,a.x),await m.act(s?"think\
ing":"tap",{rate:1.3}),m.loop(m.idle())})),k.el.remove();let p=[0,1].map(m=>{let y=Se(u,l.h,(g,b)=>l.px[b*l.w+g+m*(l.w-u)]);return{pet:m===(f>0?1:0)?a:t,picture:y,x:w+(m?d:-d),prop:e.
prop(y,w+(m?1:-1)*(u/2)*i,e.ground.y,"pxm-front")}});await e.carry(300,m=>p.forEach((y,g)=>y.prop.at(w+(g?1:-1)*(u/2+3*m)*i,e.ground.y-8*i*q(m)))),e.shot([a,t],p.map(m=>m.prop)),await e.
all(p.map(m=>m.pet===a?e._(Ei(e,a,m)):o.do(y=>Ei(e,y,m))));for(let m of[a,t])e.world.count(m,"shared")}},sit:{lead:Mo,mood:1,play:async(e,t)=>{let a=e.pet,[i]=e.invite(!0,t);if(!i)
return;let o=a.x<t.x?-1:1;t.key!==a.key&&await e.jump(t.ground),i.do(n=>(Gt(n,a.x),n.loop(n.idle()))),await e.walk(A(t.x+o*(t.half+a.half)*.86,...a.range())),Gt(a,t.x),await e._(a.
act("meet")),await e._(i.do(n=>n.act("tap")));let s=a.x<(e.ground.x0+e.ground.x1)/2?1:-1;i.do(n=>(n.dir=s,n.loop(n.pick("quiet")))),a.dir=s,a.loop(a.pick("quiet")),e.shot([a,t]),e.
every(1500,()=>e.bit((a.x+t.x)/2+ie(-8,8)*e.u,a.y-Math.max(a.high,t.high)-2*e.u,{text:"♥",color:"#ff7f9f",size:10+4*e.u,ms:1500,to:[[ie(-6,6)*e.u,-14*e.u,1],[ie(-10,10)*e.u,-30*e.
u,0]]})),await e.wait(ie(7e3,11e3))}},huff:{lead:Mo,mood:0,play:async(e,t)=>{let a=e.pet,[i]=e.invite(!0,t);if(!i)return;let o=a.x<t.x?-1:1,s;e.world.together.tie(a.id,t.id)==="riv\
als"&&(e.mute([a,t]),s=e.music("showdown",{loop:!0})),t.key!==a.key&&await e._(i.do(r=>r.jump(a.ground,r.x))),i.do(r=>r.loop(r.idle())),await e.walk(A(t.x+o*(t.half+a.half)*1.25,...a.
range())),Gt(a,t.x),a.loop(a.pick("scared")),i.do(r=>(Gt(r,a.x),r.loop(r.pick("scared")))),await e.wait(900),a.dir=o,a.loop(a.idle()),i.do(r=>(r.dir=-o,r.loop(r.idle()))),e.shot([a,
t]),await e.wait(1100);let n=r=>r.act(ye(r,"snubbed")?"snubbed":"waiting",{rate:1.2});await e.all([e._(n(a)),i.do(n)]),s?.stop(),e.endShot(),i.do(r=>r.walk(r.x-o*ie(50,110)*e.u)),await e.
walk(a.x+o*ie(60,130)*e.u)}}};function Im(e,t){let a=e.u,i=4,o=Math.min(...t.map(p=>p.x-p.half))-10*a,s=Math.max(...t.map(p=>p.x+p.half))+10*a,n=e.ground.y,r=e.screen,h=Math.round(
(s-o)/a),c=Math.round(Math.max(...t.map(p=>p.high))/a)+16,l=h+i*2,k=c+8+i+12,f=it.createElement("canvas"),u=Math.max(1,Math.min(a*.8,(r.x1-r.x0)*.6/l,(n-r.y0)*.55/k));f.className="\
pxm-extra pxm-front",f.width=l,f.height=k;let d=f.getContext("2d");d.imageSmoothingEnabled=!1;let w=(p,...m)=>{d.fillStyle=p,d.fillRect(...m)};w("#fffdf4",0,0,l,k),["#5b6fb8","#8a8\
6cf","#c99bc4","#f2b8a0"].forEach((p,m)=>w(p,i,i+Math.floor(c*m/4),h,Math.ceil(c/4))),w("#4f7a55",i,i+c,h,8),d.save(),d.beginPath(),d.rect(i,i,h,c+8),d.clip();for(let p of t){let m=p.
mirrored,y=p.pack,g=i+Math.round((p.x-o)/a),b=i+c+3;d.save(),d.translate(g,b),d.scale(m?-1:1,1),d.drawImage(p.canvas,-y.feet.x,-y.feet.y,y.W,y.H),d.restore()}return d.restore(),e.world.
layer.append(f),e.parts.add(f),Object.assign(f.style,{width:l*u+"px",filter:"drop-shadow(0 4px 10px #0008)",zIndex:6}),{el:f,w:l,h:k,k:u}}var Si=248,bn=118,U0=106,wh=124,ph=48,J0=U0-82,Vi="#1a1424",ci="#ffffff",oe=["#5a3f9e","#8563d6","#b79cf5"],va=["#d9a0b8","#ffd0dc","#fff0f3"],Ai=["#1f8f96","#38c4c0","#8cebdf"],K0=[
"#176a72","#1f8f96","#38c4c0"],ku=["#2a1f45","#3d2f63","#7f6cb5"],mn=["#bf9a6b","#f0dcae","#fffbe8"],gn=["#c9446a","#ff7f9c","#ffb3c1"],fu=["#c9c6da",ci,ci],du=["#5e1a30","#7e2439",
"#7e2439"],uu=["#cfd0e6",ci,ci],yh=["#cbbfa8","#f7efe0",ci],Ym=["#8d96b5","#cfd6e8",ci],wu=["#a8661a","#f2b632","#ffe48a"],pu="#d62f3f",fs=(e,t,a)=>{let i=[],o=e.length,s=n=>t?e[(n+
o)%o]:e[A(n,0,o-1)];for(let n=0;n<(t?o:o-1);n++){let[r,h,c,l]=[s(n-1),s(n),s(n+1),s(n+2)];for(let k=0;k<a;k++){let f=k/a;i.push(h.map((u,d)=>.5*(2*h[d]+(c[d]-r[d])*f+(2*r[d]-5*h[d]+
4*c[d]-l[d])*f*f+(3*h[d]-r[d]-3*c[d]+l[d])*f**3)))}}return t||i.push(e[o-1]),i},ds=class{constructor(t,a){this.w=t,this.h=a,this.px=Array(t*a).fill(null),this.to=i=>i}shape(){return{
on:new Uint8Array(this.w*this.h),x0:this.w,y0:this.h,x1:-1,y1:-1}}mark(t,a,i){a<0||i<0||a>=this.w||i>=this.h||(t.on[i*this.w+a]=1,a<t.x0&&(t.x0=a),a>t.x1&&(t.x1=a),i<t.y0&&(t.y0=i),
i>t.y1&&(t.y1=i))}poly(t,a=this.shape()){let i=t.map(this.to),o=i.map(s=>s[1]);for(let s=Math.max(0,Math.floor(Math.min(...o)));s<Math.min(this.h,Math.max(...o)+1);s++){let n=s+.5,
r=[];for(let h=0,c=i.length-1;h<i.length;c=h++){let[l,k]=i[h],[f,u]=i[c];k>n!=u>n&&r.push(l+(n-k)/(u-k)*(f-l))}r.sort((h,c)=>h-c);for(let h=0;h+1<r.length;h+=2)for(let c=Math.ceil(
r[h]-.5);c<r[h+1]-.5;c++)this.mark(a,c,s)}return a}blob(t,a){return this.poly(fs(t,!0,10),a)}oval(t,a,i,o=i,s=0,n){let r=Math.cos(s),h=Math.sin(s);return this.poly(Array.from({length:32},
(c,l)=>{let k=l/16*Math.PI,f=i*Math.cos(k),u=o*Math.sin(k);return[t+f*r-u*h,a+f*h+u*r]}),n)}tube(t,a=this.shape()){for(let i of fs(t,!1,12)){let[o,s]=this.to(i),n=i[2];for(let r=Math.
floor(s-n);r<=s+n;r++)for(let h=Math.floor(o-n);h<=o+n;h++)(h+.5-o)**2+(r+.5-s)**2<=n*n&&this.mark(a,h,r)}return a}part(t,[a,i,o],{deep:s=1,flat:n=!1}={}){let{w:r,h,px:c}=this,l=(k,f)=>k>=
0&&f>=0&&k<r&&f<h&&t.on[f*r+k];for(let k=Math.max(0,t.y0-1);k<=Math.min(h-1,t.y1+1);k++)for(let f=Math.max(0,t.x0-1);f<=Math.min(r-1,t.x1+1);f++){let u=k*r+f;if(!t.on[u]){(l(f+1,k)||
l(f-1,k)||l(f,k+1)||l(f,k-1))&&(c[u]=Vi);continue}let d=!1;for(let w=1;w<=s;w++)d||=!l(f+w,k+w)||!l(f,k+w);c[u]=n?i:d?a:!l(f-1,k-1)&&(!l(f,k-1)||!l(f-1,k))?o:i}return t}dot(t,a,i){
t=Math.round(t),a=Math.round(a),t>=0&&a>=0&&t<this.w&&a<this.h&&(this.px[a*this.w+t]=i)}box(t,a,i,o,s){let[n,r]=this.to([t,a]);for(let h=0;h<o;h++)for(let c=0;c<i;c++)this.dot(Math.
round(n)+c,Math.round(r)+h,s)}line(t,a,i){for(let o=0;o+1<t.length;o++){let[s,n]=this.to(t[o]),[r,h]=this.to(t[o+1]),c=Math.max(1,Math.ceil(Math.max(Math.abs(s-r),Math.abs(n-h))));
for(let l=0;l<=c;l++){let k=Math.round(s+(r-s)*l/c),f=Math.round(n+(h-n)*l/c);(!i||i.includes(this.px[f*this.w+k]))&&this.dot(k,f,a)}}}curve(t,a,i){this.line(fs(t,!1,8),a,i)}swap(t,a,i){
for(let o=t.y0;o<=t.y1;o++)for(let s=t.x0;s<=t.x1;s++){let n=o*this.w+s;t.on[n]&&a.includes(this.px[n])&&(this.px[n]=i)}}join(t,a,i){this.swap(this.oval(t,a,i),[Vi],oe[1])}foot(t,a,i,o,s=0){
let n=Math.cos(s),r=Math.sin(s),h=([c,l])=>[t+2+(c-t-2)*n-(l-a+3)*-r,a-3-(c-t-2)*r+(l-a+3)*n];this.part(this.blob([[t-i,a],[t-i+.5,a-o*.7],[t-i*.2,a-o],[t+i*.7,a-o*.8],[t+i,a]].map(
h)),oe);for(let c=0;c<3;c++)this.box(...h([t-i+1+c*Math.round(i*.62),a-2]),1,2,ci)}spike(t,a,i,o,s){let n=Math.cos(i),r=Math.sin(i);this.part(this.poly([[-1,o/2],[s,0],[-1,-o/2]].map(
([h,c])=>[t+h*n-c*r,a+h*r+c*n])),Ai)}},ru=(e,t,a)=>e.map((i,o)=>i.map((s,n)=>s+(t[o][n]-s)*a)),V0=[[76,51],[83,43],[91,36],[111,41],[111,51],[103,59],[88,61]],Dm=[[76,51],[82,38],[
92,25],[115,13],[120,28],[112,43],[89,58]],Gm=[[76,51],[87,48],[98,50],[120,62],[112,69],[102,70],[90,60]],Q0=(e,t,a,i)=>{let[o,s,n,...r]=t,h=r.pop(),c=[o,s,n];r.forEach((l,k)=>{let f=r[k+
1]||h,u=[0,1].map(d=>(l[d]+f[d])/2*.7+n[d]*.3);for(let d=0;d<7;d++){let w=d/7;c.push([0,1].map(p=>(1-w)**2*l[p]+2*w*(1-w)*u[p]+w*w*f[p]))}}),e.part(e.poly([...c,h]),a);for(let l of r.
slice(1))e.line([n,[0,1].map(k=>l[k]+(n[k]-l[k])*.08)],a[0],a);e.part(e.tube([[...o,i?3.4:2],[...s,i?2.5:2],[...n,i?1.9:1.6]]),i||a),i&&e.part(e.tube([[...n,1.2],[(n[0]+r[0][0])/2,
(n[1]+r[0][1])/2-.3,1],[r[0][0]-2,r[0][1],.7]]),i)},yu=(e,t,a,i=0)=>{let o=Math.cos(i),s=Math.sin(i),n=(r,h=0)=>[t-(r-4)*o-h*s,a-(r-4)*s+h*o];e.part(e.poly([n(0,-1.5),n(20,-1.5),n(
20,1.5),n(0,1.5)]),yh);for(let r=0;r<20;r+=8)e.swap(e.poly([n(r,-1.5),n(r+4,-1.5),n(r+4,1.5),n(r,1.5)]),yh,pu);e.part(e.poly([n(20,2.9),n(26.5),n(20,-2.9)]),Ym),e.part(e.oval(...n(
7),2.6),wu)},Qi=["#5a3a22","#8a5a34","#b98350"],X0=["#2f7a3c","#55b04a","#a6e07a"],_o=104,us=[10,38],mu=(e,t,a)=>{let i=_o/2-3;e.part(e.tube([[t+18,a-3,2.6],[t+22,a-11,2],[t+28,a-15,
1.4]]),Qi),e.part(e.blob([[t+26,a-15],[t+28,a-22],[t+35,a-23],[t+33,a-16]]),X0),e.part(e.blob([[t+28,a-13],[t+35,a-15],[t+40,a-10],[t+33,a-9]]),X0),e.part(e.poly([[t-i,a-6],[t+i-2,
a-5],[t+i,a],[t+i-2,a+5],[t-i,a+6]]),Qi,{deep:2});for(let[o,s,n]of[[-38,-2,11],[-20,2,14],[-6,-3,9],[8,1,16],[30,-2,12],[-34,3,7]])e.line([[t+o,a+s],[t+o+n,a+s]],Qi[0],Qi);e.part(e.
oval(t-i,a,3.6,6.2),["#c99a5c","#ecc88e","#fff0cc"]),e.part(e.oval(t-i,a,1.4,2.6),["#a8743c","#c99a5c","#c99a5c"])},F0=null,gu=()=>{if(!F0){let e=new ds(_o,34);mu(e,_o/2,26),F0={w:e.
w,h:e.h,px:e.px}}return F0},uh=34,z0=new Map,hu=e=>{let t=Math.round(e*12);if(!z0.has(t)){let a=new ds(uh*2,uh*2);yu(a,uh-9*Math.cos(t/12),uh-9*Math.sin(t/12),t/12),z0.set(t,{w:a.w,
h:a.h,px:a.px})}return z0.get(t)},mh={walk:{on:.64,reach:12,high:5,first:{hind:[0,.5],front:[.25,.75]}},trot:{on:.46,reach:12,high:7,first:{hind:[0,.5],front:[.5,0]}},gallop:{on:.29,
reach:13,high:9,first:{hind:[0,.1],front:[.44,.56]}}},lu=e=>2*mh[e].reach/mh[e].on,aa=e=>A(e,0,1),Z0=e=>e-Math.floor(e),qa=(e,t)=>Math.cos((e-t)*2*Math.PI),Hm=({gait:e,step:t=0,amp:a=1},i,o)=>{
if(!e)return[0,0,0];let{on:s,reach:n,high:r,first:h}=mh[e],c=Z0(t-h[i?"front":"hind"][o?1:0]),l=e==="gallop"?i?-4:-3:0;if(c<s)return[a*(l-n+2*n*c/s),0,c>s*.8?.35*a:0];let k=(c-s)/(1-
s);return[a*(l+n-2*n*Q(k)+(e==="gallop"?7*q(aa(k*2)):2*q(aa(k*2)))),a*r*q(k**.8),a*(k<.7?.9*q(aa(k/.7))+.35*(1-k):-.25*q((k-.7)/.3))]},bu=({gait:e,step:t=0,amp:a=1})=>e==="gallop"?
{chest:a*(1.5+4.5*qa(t,.34)),hip:a*(1.5+4.5*qa(t,.86)),long:a*5*qa(t,.4),arch:a*3.5*Math.max(0,qa(t,.93)),head:a*2.4*qa(t,.4)}:e==="trot"?{chest:a*(1+1.4*qa(t*2,.96)),hip:a*(1+1.4*
qa(t*2,.96)),long:0,arch:0,head:a*(1+qa(t*2,.9))}:e?{chest:.8*a*qa(t*2,.1),hip:.8*a*qa(t*2,.6),long:0,arch:0,head:1.2*a*qa(t*2,.25)}:{chest:0,hip:0,long:0,arch:0,head:0},q0=e=>{let{
sit:t=1,bow:a=0,low:i=0,brake:o=0,hx:s=0,hy:n=0,lift:r=0}=e,h=1-t,c=bu(e);return[62-14*h-4*a+5*o+s-c.long*.5,36-2*h+20*a+5*i+2*o+n-r-c.head]},xu=[[!0,1],[!1,-1],[!0,-1],[!1,1]];function Pm(e){
let{yaw:t,face:a=t,feet:i=[],wag:o=0,nod:s=0,eyes:n="look",hold:r,tongue:h="",out:c=1,ly:l=0}=e,k=new ds(Si,bn),f=wh-ph,[u,d]=q0({...e,sit:0}),w=[],p=([W,R,D],P=t)=>{let L=D*Math.cos(
P)-(W-f)*Math.sin(P);return[f+(W-f)*Math.cos(P)+D*Math.sin(P),R+L*.07*Math.sin(P),L]},[m,y,g]=p([u,d,0]),b=([W,R,D])=>{let P=(W-62)*Math.cos(s)-(R-36)*Math.sin(s),L=(W-62)*Math.sin(
s)+(R-36)*Math.cos(s);return[m+P*Math.cos(a)+D*Math.sin(a),y+L,g+D*Math.cos(a)-P*Math.sin(a)]},v=W=>W.map(([R,D])=>[R,D]),_=W=>W.map(([R,D])=>[R[0],R[1],D]),O=(W,R)=>w.push([W,R]);
k.to=([W,R])=>[W+ph,R+J0];let x=[69,57,0],j=[100,57,0],M=[[103,57,0,6.4],[116,54,2*o,5],[128,49,8*o,3.9],[137,42,13*o,2.9]].map(([W,R,D,P])=>[p([W,R,D]),P]);O(M[2][0][2],()=>{let W=fs(
_(M),!1,10),[R,D]=[M[3][0],M[2][0]],P=Math.max(.55,Math.abs(Math.cos(t))),L=Math.max(-.7,Math.min(.7,(R[0]-D[0])*.08));for(let X of[8,14,20,26])k.spike(W[X][0],W[X][1]-W[X][2],-Math.
PI/2+L,5*P,6);k.part(k.poly([[-2,3],[-6,1],[-4,-5],[0,-12],[5,-5],[6,1],[2,3]].map(([X,J])=>[R[0]+X*P-J*L,R[1]-1+J+X*L])),Ai),k.part(k.tube(_(M)),oe,{deep:2})}),xu.forEach(([W,R],D)=>{
let[P,L]=i[D]||[t,0],X=p([W?65:99,58,R*8]),J=p([W?65:99,79,R*8.5],P),et=p([W?60:105,0,R*9]),E=[J[0],J[1]-6*L],$t=[(X[0]+E[0])/2+(et[0]-X[0])*.55,(X[1]+E[1])/2-2*L],Yt=X[2]<-3;O(X[2]-
2,()=>{let It=k.tube([[X[0],X[1],W?6:6.8],[...$t,4.9],[...E,4.1]]);k.part(It,oe,{deep:Yt?2:1}),Yt&&k.swap(It,[oe[1],oe[2]],oe[0]);let Ht=6.2+.8*Math.abs(Math.cos(P)),Qt=E[0]-2*Math.
cos(P),Zt=E[1]+3;k.part(k.blob([[Qt-Ht,Zt],[Qt-Ht+.7,Zt-4],[Qt,Zt-5.2],[Qt+Ht-.7,Zt-4],[Qt+Ht,Zt]]),oe);for(let dt of[-1,0,1])k.box(Qt+dt*3.6-Math.cos(P)*1.6-.5,Zt-2,1,2,ci);Yt||k.
join(E[0],E[1]-2,2.2)})});for(let W of[1,-1]){let R=6*Math.max(0,-W*Math.cos(t)),D=V0.map(([L,X],J)=>p([L+2,X-7-R*(J?1:.5),W*(5+(L-76)*.62)])).map(([L,X,J])=>[L+R*Math.sign(Math.cos(
t)),X,J]),P=D[0][2]>-3.5;O(W*Math.cos(t)*20-14*Math.sin(t),()=>Q0(k,v(D),P?Ai:K0,P?oe:[oe[0],oe[0],oe[1]]))}O(0,()=>{let W=[[70,58,12],[60,47,10],[u,d+6,8.4],[u,d-6,9]].map(([J,et,
E])=>[p([J,et,0]),E]),R=[[...x,12.4],[84,58,0,11.4],[...j,10.5]].map(([J,et,E,$t])=>[p([J,et,E]),$t]),D=k.shape(),P=R[2][0][2]>0?R:[...R].reverse(),L=k.tube(_(W),k.tube(_(P)));for(let[
J,et,E]of[[u+9,d+2,-.35],[68,43,-.5],[75,45,-1.3],[91,46,-1.5]]){let[$t,Yt]=p([J,et,0]);k.spike($t,Yt,-Math.PI/2+(E+Math.PI/2)*Math.cos(t),7*Math.max(.6,Math.abs(Math.cos(t))),8)}k.
part(L,oe,{deep:2}),k.tube(_([[u-5,d+4,6],[57,52,7],[62,64,8.5],[70,68,7.5]].map(([J,et,E])=>[p([J,et,0]),E])),D),k.tube(_([[70,69,7.5],[98,69,5]].map(([J,et,E])=>[p([J,et,0]),E])),
D);for(let J=D.y0;J<=D.y1;J++)for(let et=D.x0;et<=D.x1;et++){let E=J*Si+et;!D.on[E]||!L.on[E]||(k.px[E]=J%5===3?va[0]:va[1])}let X=k.oval(m,y+6,11,5);k.swap(X,[oe[1],oe[2]],oe[0]),
k.swap(X,[va[1],va[2]],va[0])}),w.sort((W,R)=>W[0]-R[0]).forEach(([,W])=>W());let C=Math.cos(a),S=[],F=(W,R)=>S.push([W,R]);for(let W of[1,-1]){let R=61+W*5*C,D=[[R,13,6,3.2],[R+3,
5,8,2.6],[R+10,-1,10,1.9],[R+17,-1,10,1.1]].map(([X,J,et,E])=>[b([X,J,W*et]),E]),P=e.ear||0,L=[[67,16],[76,14-P],[86,18-4*P],[82,24-2*P],[87,31-5*P],[80,33-3*P],[80+2*P,41-6*P],[72,
35],[66,25]].map(([X,J])=>b([X,J,W*(8+(X-66)*.85)]));F(-30+W*C,()=>k.part(k.tube(_(D)),mn)),F(W*C>.25?40:-20+W*C,()=>{let X=W*C>-.25?Ai:K0;k.part(k.blob(v(L)),X);for(let J of[2,4,6])
k.line([v([L[8]])[0],v([L[J]])[0]].map((et,E,$t)=>E?[et[0]+($t[0][0]-et[0])*.15,et[1]+($t[0][1]-et[1])*.15]:et),X[0],X)})}let H=k.shape();F(0,()=>{k.part(k.tube(_([[62,37,0,5.6],[46,
39,0,4.8],[31,38.5,0,4.4]].map(([W,R,D,P])=>[b([W,R,D]),P]).sort((W,R)=>W[0][2]-R[0][2]))),va),k.part(k.tube(_([[56,35,0,3.6],[44,36,0,3.4],[32,36,0,3.2]].map(([W,R,D,P])=>[b([W,R,
D]),P]))),du,{flat:!0}),k.tube(_([[62,27,0,10],[54,23,0,10.5],[44,27,0,8.4],[32,29.4,0,6.6],[22,28.6,0,6]].map(([W,R,D,P])=>[b([W,R,D]),P])),H),k.part(H,oe,{deep:2})}),S.push([10,()=>{
for(let W of[1,-1]){if(W*C<-.45)continue;let[R,D]=b([57,31,W*8.5]);k.box(R-2,D,Math.round(5-2*(1-Math.abs(C))),2,"#ff9dbb")}}]);let B=[1,-1].map(W=>[b([49+W*6*C,14.5-W*C,W*7.4]),6.7+
.3*W*C]).sort((W,R)=>W[0][2]-R[0][2]);return F(20,()=>{for(let[[W,R],D]of B){if(n==="happy"||n==="shut"){k.part(k.oval(W,R+1.5,D,D*.95),oe);let J=n==="happy"?1:-.6;for(let et of[0,
1])k.curve([[W-4,R+2*J+et],[W-1.6,R-2*J+et],[W+1.6,R-2*J+et],[W+4,R+2*J+et]],Vi);continue}k.part(k.oval(W,R,D,D*1.05),uu);let[P,L]=k.to([W-3*C-1.5,R+l*(D-3)-1.5]),X=n==="wide"?2:3;
for(let J=0;J<X;J++)for(let et=0;et<X;et++)k.dot(Math.round(P)+et,Math.round(L)+J,Vi);X>2&&k.dot(Math.round(P),Math.round(L),ci)}}),F(30,()=>{let[W,R]=b([20,25,0]);if(Math.abs(C)<.8){
let[D,P]=b([27,29,0]);k.part(k.oval(D,P,8.2,7),oe,{deep:2})}if(k.part(k.oval(W,R,7,5.3),ku),k.box(W-3,R-3,3,1,"#efe6ff"),Math.abs(C)<.8)for(let D of[-3,2])k.box(W+D-2*C,R+1,2,1,"#1\
5102a");if(r==="log"){let[D,P]=[b([34-_o/2+3,40,0]),b([34+_o/2-3,40,0])];k.part(k.poly([[D[0],D[1]-6],[P[0],P[1]-6],[P[0],P[1]+6],[D[0],D[1]+6]]),Qi,{deep:2});for(let[J,et,E]of[[-38,
-2,11],[-20,2,14],[-6,-3,9],[8,1,16],[30,-2,12],[-34,3,7]])k.line([b([34+J,40+et,0]),b([34+J+E,40+et,0])],Qi[0],Qi);let L=J=>J.map(([et,E,$t])=>[...b([34+et,40+E,0]).slice(0,2),$t]),
X=Math.max(.6,Math.abs(C));k.part(k.tube(L([[18,-3,2.6],[22,-11,2],[28,-15,1.4]])),Qi);for(let[J,et]of L([[31,-19,0],[34,-12,0]]))k.part(k.oval(J,et,4.6*X,3.6,-.3*C),X0);k.part(k.oval(
D[0],D[1],3.4+2.6*Math.abs(Math.sin(a)),6.2),["#c99a5c","#ecc88e","#fff0cc"]),k.part(k.oval(D[0],D[1],1.4+1.2*Math.abs(Math.sin(a)),2.6),["#a8743c","#c99a5c","#c99a5c"])}else if(r){
let D=P=>b([P,38,0]).slice(0,2);k.part(k.tube([[...D(30),1.5],[...D(6),1.5]]),yh);for(let P of[6,14,22])k.swap(k.tube([[...D(P),1.5],[...D(P+3),1.5]]),yh,pu);k.part(k.oval(...D(13),
2.6),wu)}else if(h){let D=[[36,38,0],[31,44,0],[29,52,0],[29,58,0]].slice(0,1+Math.ceil(3*c)).map((P,L)=>[...b(P).slice(0,2),3.4+.25*L]);D.length>1&&k.part(k.tube(D),gn)}for(let D of[
1,-1])for(let[P,L]of[[26,3.4],[32,4.2],[46,4.2],[52,3.4]]){if(r&&P>40)continue;let[X,J,et]=b([P,35,D*4.6]);et-g+(P-40)*Math.sin(a)*.9<2||k.part(k.poly([[X-1.5,J],[X+1.5,J],[X,J+L]]),
fu,{flat:!0})}}),S.sort((W,R)=>W[0]-R[0]).forEach(([,W])=>W()),{w:Si,h:bn,px:k.px}}function cu(e){if(e.yaw!==void 0)return Pm(e);let{sit:t=1,bow:a=0,low:i=0,brake:o=0,fly:s=0,wag:n=0,
wing:r=0,nod:h=0,tongue:c="",eyes:l="look",lx:k=0,ly:f=0,hold:u,gait:d,lift:w=0}=e,p=new ds(Si,bn),m=1-t,y=bu(e),g=([Y,$])=>[Y+ph,$+J0],b=Y=>[Y[0],Y[1]-w,...Y.slice(2)],[v,_]=q0(e);
p.to=g;let O=(Y,$)=>Y+($-Y)*m,x=[O(74,69)-2*a+3*o-y.long*.6,O(63,57)+13*a+5*i+o-w-y.chest],j=[O(87,100)-3*o+y.long*.6,O(71,57)-4*a+5*i+8*o-w-y.hip],M=[x[0]-74,x[1]-63],C=(r>=0?ru(V0,
Dm,r):ru(V0,Gm,-r)).map(([Y,$])=>[Y+M[0]+7*m,$+M[1]-1*m]);Q0(p,C.map(([Y,$],z)=>[Y+(z?6:3),$-(z?6:3)]),K0,[oe[0],oe[0],oe[1]]);let S=9*n,F=[j[0]+3,j[1]+O(5,0)],H=[[...F,6.4],[F[0]+
O(14,13),F[1]+O(1,-3)-5*a,5],[F[0]+O(26,25)+S*.3,F[1]+O(-3,-8)-9*a-Math.abs(S)*.1,3.9],[F[0]+O(30,34)+S,F[1]+O(-13,-15)-12*a+Math.abs(S)*.35,2.9]],B=fs(H,!1,10);for(let Y of[8,14,20,
26]){let $=B[Y],z=B[Y+1],Dt=Math.atan2(z[1]-$[1],z[0]-$[0])-Math.PI/2;p.spike($[0]+Math.cos(Dt)*$[2],$[1]+Math.sin(Dt)*$[2],Dt,5,6)}let[W,R]=H[3],[D,P]=H[2],L=Math.atan2(R-P,W-D)+Math.
PI/2-.25,X=1.15*Math.cos(L),J=1.15*Math.sin(L);p.part(p.poly([[-2,3],[-6,1],[-4,-5],[0,-12],[5,-5],[6,1],[2,3]].map(([Y,$])=>[W+Y*X-$*J,R-1+Y*J+$*X])),Ai),p.part(p.tube(H),oe,{deep:2});
let et=(Y,$)=>{let[z,Dt,K]=s?[Y?-3*s:6*s,(Y?7:5)*s+($?2:0),.7*s]:Hm(e,Y,$),Rt=Y||d?0:5*q(aa($?m*1.6:m*1.6-.6)),[U,Bt]=Y?[x[0]-($?1:6),x[1]+1]:j,Lt=(Y?O($?71:61,$?72:62)-17*a-9*o:O(
$?90:83,$?104:96)-9*o)+z,ce=79-Dt-Rt-(s?w:0),Pe=Y?O(8.5,10.8):12.6,oa=Math.hypot(Lt-U,ce-Bt)||1,Lo=Math.sqrt(Math.max(Y?2:9,Pe*Pe-oa*oa/4))*(Y?1:.9),Fo=Y?aa(a*1.6-.4):0,Gk=(U+Lt)/2+
(Y?-1:1)*(ce-Bt)*Lo/oa,Hk=(Bt+ce)/2+(Y?1:-1)*(Lt-U)*Lo/oa,wp=[Gk+(U-1-Gk)*Fo,Hk+(78-Hk)*Fo],jl=$?[5,4.4,3.9]:Y?[6,4.8,4.1]:[7,5,4.2],Pk=p.tube([[U,Bt+($?2:0),jl[0]],[...wp,jl[1]],[
Lt,ce,jl[2]]]);return p.part(Pk,oe,{deep:$?2:1}),$&&p.swap(Pk,[oe[1],oe[2]],oe[0]),p.foot(Lt-2,ce+3,$?6.4:7,5.2,K),$||p.join(Lt,ce-2,2.2),[U,Bt]};for(let[Y,$,z]of[[v+9,_+2,-.35],[(v+
x[0])/2+9,(_+x[1])/2-2,-.5],[x[0]+6,x[1]-O(11,11),O(-.8,-1.3)],[(x[0]+j[0])/2+6,(x[1]+j[1])/2-O(8,10)-y.arch,O(-.6,-1.5)]])p.spike(Y,$,z,7,8);et(!0,!0),t<.6&&et(!1,!0);let E=p.tube(
[[x[0]+1,x[1]+1,O(12.5,12)],[x[0]*.55+v*.45,x[1]*.6+_*.4,10],[v,_+6,8.4],[v,_-6,9]]);t>.6?p.blob([[61,60],[74,51],[88,59],[96,75],[91,82],[66,82],[59,72]].map(b),E):p.tube([[...x,12.4],
[(x[0]+j[0])/2,(x[1]+j[1])/2+1-y.arch,11],[...j,10.5]],E),p.part(E,oe,{deep:2});let $t=p.shape(),Yt=t>.6?[[v-10,_],[v-4,_+4],[(v+x[0])/2-6,(_+x[1])/2+1],...[[66,61],[67,72],[64,82],
[54,80],[49,62]].map(b)]:[[v-10,_],[v-3,_+5],[x[0]-4,x[1]-2],[x[0]+8,x[1]+7],[j[0]-2,j[1]+6],[j[0]-4,j[1]+14],[x[0],x[1]+16],[x[0]-16,x[1]+4]];p.blob(Yt,$t);for(let Y=$t.y0;Y<=$t.y1;Y++)
for(let $=$t.x0;$<=$t.x1;$++){let z=Y*Si+$;!$t.on[z]||!E.on[z]||(p.px[z]=Y%5===3?va[0]:E.on[z-1]?va[1]:va[2])}if(p.swap(p.oval(v-2,_+6,12,4.6),[oe[1],oe[2]],oe[0]),p.swap(p.oval(v-
2,_+6,12,4.6),[va[1],va[2]],va[0]),t>.6)p.part(p.oval(87,72-w,9.6,9.8,.2),oe,{deep:2}),p.join(85,63-w,2.6),p.join(91,64-w,2.4),p.foot(81,82,8.8,6),p.join(86,78,2.6);else{let[Y,$]=et(
!1,!1);p.join(Y,$,7)}{let[Y,$]=et(!0,!1);p.join(Y+2,$-4,5),p.join(Y+3,$,3.6)}for(let[Y,$]of[[4,-5],[10,5],[5,1]])for(let[z,Dt]of[[0,0],[1,1],[2,0]])p.box(x[0]+Y+z,x[1]+$+Dt,1,1,oe[0]);
Q0(p,C,Ai,oe),p.join(C[0][0]-1,C[0][1]+2,3.4);let It=Math.cos(h),Ht=Math.sin(h);p.to=([Y,$])=>{let z=Y-62,Dt=$-36,[K,Rt]=g([v,_]);return[K+z*It-Dt*Ht,Rt+z*Ht+Dt*It]},p.part(p.tube(
[[56,12,3],[57,4,2.4],[63,-2,1.8],[69,-3,1]]),mn),p.part(p.tube([[66,14,3.4],[71,6,2.8],[79,1,2],[86,2,1.1]]),mn);for(let Y of[[[68,8],[73,11]],[[74,3],[77,7]]])p.line(Y,mn[0],mn);
let Qt=.4*(e.jaw||0),[Zt,dt]=[Math.cos(Qt),Math.sin(Qt)],Kt=([Y,$,...z])=>[64+(Y-64)*Zt+($-33)*dt,33-(Y-64)*dt+($-33)*Zt,...z];p.part(p.blob([...[[66,31],[46,32],[29,33],[24,37],[28,
42],[42,44],[58,43]].map(Kt),[69,36]]),va),p.part(p.poly([[28,31],[60,31],...[[58,37],[45,40],[31,39]].map(Kt)]),du,{flat:!0}),Qt>.15&&!c&&!u&&p.part(p.blob([[34,38],[42,36.5],[54,
36],[54,39],[44,40.5],[35,40]].map(Kt)),gn);let te={out:[[38,37,3.4],[35,44,3.8],[35+3*(e.flap||0),53,4.2],[36+5*(e.flap||0),59,4.2]],side:[[38,37,3.4],[46,43,3.8],[55,46+3*(e.flap||
0),4.1],[64,47+7*(e.flap||0),4]],lick:[[38,37,3.4],[26,41,4],[13,40-8*(e.flap||0),4.4],[4,36-22*(e.flap||0),4.6]]}[c];if(te){let Y=fs(te.map((Dt,K)=>K<2?Kt(Dt):[Dt[0],Dt[1]+16*dt,Dt[2]]),
!1,8),$=(Y.length-1)*(e.out??1),z=Y.slice(0,Math.floor($)+1);z.length<Y.length&&z.push(Y[z.length-1].map((Dt,K)=>Dt+(Y[z.length][K]-Dt)*($%1))),p.part(p.tube(z),gn),p.curve(z.filter(
(Dt,K)=>K%6===0).map(([Dt,K],Rt)=>Rt?[Dt,K]:[Dt-1,K+2]),gn[0],gn)}let fe=p.blob([[70,19],[72,30],[64,37],[48,35],[32,36],[18,34],[14,28],[20,23],[33,23],[42,17],[53,12],[64,13]]);p.
part(p.oval(62,28,9.6,8.6,0,fe),oe,{deep:2}),p.curve([[33,24],[25,24],[21,25]],oe[2],oe),p.curve([[52,35],[58,34],[62,31]],Vi),p.part(p.blob([[13,27],[15,21],[21,19],[27,22],[27,27],
[20,30]]),ku),p.box(18,22,3,1,"#efe6ff"),p.box(17,26,2,1,"#15102a");let ae=(Y,$)=>Y.forEach(([z,Dt])=>p.part(p.poly([[z,$],[z+3,$],[z+1.5,$+Dt]]),fu,{flat:!0}));u?(u==="log"?mu(p,34,
40):yu(p,us[0],us[1],Math.PI),ae([[25,3.4],[31,3.4]],34.6)):ae([[25,3.4],[30,4.4],[44,4.4],[50,3.4]],34.6),p.box(56,30,5,2,"#ff9dbb");let Me=e.ear||0;p.part(p.blob([[67,16],[76,14-
Me],[86,18-4*Me],[82,24-2*Me],[87,31-5*Me],[80,33-3*Me],[80+2*Me,41-6*Me],[72,35],[66,25]]),Ai);for(let Y of[[[70,21],[83,19-4*Me]],[[71,24],[84,30-5*Me]],[[71,27],[78+2*Me,38-6*Me]]])
p.line(Y,Ai[0],Ai);let T=[[43,15.5,6.4],[55,13.5,7]];if(l==="happy"||l==="shut"){for(let[$,z,Dt]of T)p.part(p.oval($,z+1.5,Dt,Dt*.95),oe);p.swap(p.poly([[34,18],[66,16],[66,25],[34,
25]]),[Vi],oe[1]);let Y=l==="happy"?1:-.6;for(let[$,z]of[[43,16],[55.5,14.5]])for(let Dt of[0,1])p.curve([[$-4,z+2*Y+Dt],[$-1.6,z-2*Y+Dt],[$+1.6,z-2*Y+Dt],[$+4,z+2*Y+Dt]],Vi)}else T.
forEach(([Y,$,z],Dt)=>{p.part(p.oval(Y,$,z,z*1.05),uu);let K=l==="wide"?2:3,[Rt,U]=e.lx===void 0?[[-2.4,-1.4],[2.2,2.2]][Dt]:[k*(z-3),f*(z-3)],[Bt,Lt]=p.to([Y,$]);for(let ce=0;ce<K;ce++)
for(let Pe=0;Pe<K;Pe++)p.dot(Math.round(Bt+Rt-K/2)+Pe,Math.round(Lt+U-K/2)+ce,Vi);K>2&&p.dot(Bt+Rt-K/2,Lt+U-K/2,ci)});return{w:Si,h:bn,px:p.px}}var Ge=(e,t)=>Math.round(e*t)/t,Mu=(e,t,a,i)=>{
let{x0:o,x1:s}=e.sight||=e.world.view((e.ground.x0+e.ground.x1)/2,e.ground.y-1),n=Math.max(0,o-t),r=Math.max(0,t+a-s);return`inset(0 ${i<0?r:n}px 0 ${i<0?n:r}px)`},ws=class{constructor(t,a){
Object.assign(this,{s:t,x:0,y:0,a:0,dir:1,prop:t.prop(hu(0),0,0,"",{of:a})}),this.hide()}hide(){this.prop.el.style.visibility="hidden"}show(t=this.x,a=this.y,i=this.a){Object.assign(
this,{x:t,y:a,a:i});let o=this.prop.el,{u:s}=this.s,n=hu(i),r=n.w*s/2,h=t+this.dir*Math.cos(i)*9*s;re(o,n.w,n.h,n.px),o.style.visibility="",o.style.transformOrigin="50% 50%",o.style.
transform=`translate(${zt(h-r)}px,${zt(a-Math.sin(i)*9*s-r)}px) scaleX(${-this.dir})`,o.style.clipPath=Mu(this.s,h-r,r*2,this.dir)}fly(t,a,i,{high:o=30,a:s=this.a}={}){let[n,r,h]=[
this.x,this.y,this.a];return this.s.carry(i,c=>this.show(N(n,t,c),N(r,a,c)-o*this.s.u*q(c),N(h,s,c)))}},$m={yip:[[0,.22,1]],woof:[[0,.14,1],[.2,.14,1]],huh:[[0,.26,.5]],whine:[[0,.42,
.35]]},Lm=[0,.17,.34],Fm=[0,.16],gh=class{joy=0;pants=!1;eyes="look";eye=null;hold="";tongue="";going=null;turning=null;slip=0;lolls="";constructor(t,a,i,o){let s=cu(this.P={sit:0,
bow:0,low:0,brake:0,fly:0,hx:0,hy:0,nod:0,wing:0,ear:0,jaw:0});Object.assign(this,{s:t,x:a,dir:i,y:t.ground.y,prop:t.prop(s,a,t.ground.y,"",{of:o}),kept:new Map,mind:Math.random()*
9}),this.show(),t.tick(()=>!this.gone&&(this.show(),!0))}from(t,a,i){let[o,s]=q0(t),[n,r]=[Math.cos(t.nod||0),Math.sin(t.nod||0)],[h,c]=[a-62,i-36];return[ph+o+h*n-c*r-wh,J0+s+h*r+
c*n-U0]}head(t,a,i={...this.P,...this.going}){let{u:o}=this.s,[s,n]=this.from(i,t,a);return[this.x-this.dir*s*o,this.y+n*o]}stand(t,a,i,o,s){return o+s*this.from({...this.P,...t},a,
i)[0]*this.s.u}get mouth(){return this.head(29,38)}get top(){let t=this;return{get x(){return t.head(46,0)[0]},get y(){return t.head(46,2)[1]}}}says(t){this.voice={at:I(),beats:$m[t]},
this.s.sound(t,{x:this.x})}show(){let t=I()/1e3+this.mind,{P:a,s:i}=this,{u:o}=i,s=lr(this.voice,I()),n=this.sniffing?this.breathes("sniff",Fm,.1,620,.7):0,r=this.lolls==="out"&&this.
pants&&this.slip===1?this.breathes("pant",Lm,.14,900,.45):0,h={sit:Ge(a.sit,5),bow:Ge(a.bow,5),nod:Ge(a.nod,20),wing:Ge(a.wing+(this.flaps?this.flaps*Math.sin(t*15):0),6),ear:Ge(a.
ear,4),low:Ge(a.low,4),brake:Ge(a.brake,4),fly:Ge(a.fly,3),hx:Math.round(a.hx),hy:Math.round(a.hy+(this.pants?1-r:Math.sin(t*2.2)>.3)-2*s-2*n),jaw:Ge(Math.max(a.jaw,s,r*.35),5),wag:Ge(
this.joy*Math.sin(t*(9+6*this.joy)),4),lift:0,eyes:this.eyes==="look"&&t%3.7<.13?"shut":this.eyes,hold:this.hold,tongue:this.hold?"":this.tongue||(this.pants?"out":"")};if(this.going){
let{gait:d,step:w,amp:p}=this.going;Object.assign(h,{gait:d,step:Ge(Z0(w),d==="gallop"?14:16)%1,amp:Ge(p,4)}),d==="gallop"&&(h.ear=Ge(Math.max(h.ear,.4+.5*q(Z0(w))),4),!this.hold&&
p>.5&&(h.tongue="side"))}let c=h.tongue,l=Math.min(60,I()-(this.shown??I()));if(this.shown=I(),this.slip<=0&&(this.lolls=c),this.slip=aa(this.slip+(c&&c===this.lolls?l/260:-l/180)),
h.tongue=this.hold?"":this.slip>0?this.lolls:"",h.tongue&&(h.out=Ge(Q(this.slip),10)),h.tongue&&(h.flap=h.tongue==="lick"?Ge(this.lap??0,6):h.tongue==="side"?Ge(Math.sin(t*17),2):r),
this.eye){let[d,w]=this.head(49,15),p=Math.atan2(this.eye.y-w,(this.eye.x-d)*-this.dir);h.lx=Ge(Math.cos(p),3),h.ly=Ge(Math.sin(p),3)}if(this.turning){let{yaw:d,face:w,feet:p}=this.
turning,m=y=>(Ge(y,26)||0)*Math.PI;Object.assign(h,{yaw:m(d),face:m(w),feet:p.map(([y,g])=>[m(y),Ge(g,3)])})}let k=JSON.stringify(h),f=this.prop.el;if(k!==this.last){let d=this.kept.
get(this.last=k);d||this.kept.set(k,d=cu(h)),re(f,Si,bn,d.px)}let u=this.x-this.dir*(this.dir>0?Si-wh:wh)*o*this.dir;f.style.transformOrigin="50% 50%",f.style.transform=`translate(${zt(
u)}px,${zt(this.y-U0*o)}px) scaleX(${-this.dir})`,f.style.clipPath=Mu(i,u,Si*o,this.dir)}breathes(t,a,i,o,s){let n=I();(!this.breath||this.breath.name!==t||n-this.breath.at>=o)&&(this.
breath={name:t,at:n,n:0});let{breath:r}=this,h=(n-r.at)/1e3;return h>=a[r.n]&&(r.n++,(t!=="sniff"||r.n===1)&&this.s.sound(t,{x:this.x,loud:s,pitch:r.n%2?1:.8})),a.some(c=>h>=c&&h<c+
i)?1:0}to(t,a=260){let i={...this.P};return this.s.carry(a,o=>{for(let s in t)this.P[s]=N(i[s],t[s],Q(o))})}async go(t,{gait:a="walk",rounds:i={walk:1.5,trot:2.1,gallop:2.7}[a],back:o=!1,
heavy:s=!1,stop:n=!0}={}){let{s:r}=this,{u:h}=r,c=this.x,l=t<c?-1:1,k=Math.abs(t-c)/h/lu(a);if(k<.02)return;!o&&l!==this.dir&&await this.turn(l);let f=l===this.dir?1:-1,u=.5,d=n?2:
1,w=Math.min(1,k/(u*d/2)),p=k/w+u*d/2,m=M=>w*Math.min(1,M/u,n?(p-M)/u:1),y=M=>w*(M<u?M*M/2/u:!n||M<p-u?M-u/2:p-u-(p-M)**2/2/u),g=a==="gallop"?.52-p:.1,{front:b,hind:v}=mh[a].first,
_=[...new Set([...v,...b])],O=M=>_.map(C=>Math.floor(g+f*M-C)),x=Math.floor(g+.5),j=O(0);await r.carry(p/i*1e3,M=>{let C=M*p;this.x=c+l*y(C)*lu(a)*h,this.going={gait:a,step:g+f*C,amp:Math.
max(0,m(C))};let S=O(C);a==="gallop"?(S[0]>j[0]&&r.sound("paws",{loud:s?1:.6,pitch:s?.85:1,x:this.x}),g>=0&&S[2]>j[2]&&this.tread(.6),Math.floor(g+C+.5)>x&&(x++,this.dust(2))):S.some(
(F,H)=>F!==j[H])&&this.tread(this.sniffing?.22:.4),j=S}),this.x=t,n&&(this.going=null)}tread(t){let{ground:a}=this.s;this.x>a.x0&&this.x<a.x1&&this.s.sound("step",{loud:t,pitch:.8,
x:this.x})}async turn(t=-this.dir,a=620){if(t===this.dir)return;let i=3,o=0;await this.s.carry(a,s=>{let n=Math.floor((s*1.1-.05)*i*2);n>o&&n<=i*2&&this.tread(.3),o=Math.max(o,n);let r=Q(
aa(s*1.4)),h=Q(aa(s*1.12-.12));this.turning={yaw:h,face:Math.min(r,h+.38),feet:xu.map((c,l)=>{let k=aa(s*1.1-.05)*i-(l<2?0:.5),f=A(Math.floor(k),0,i-1),u=aa((k-f)*2);return[(f+Q(u))/
i,k>0?q(u):0]})}}),Object.assign(this,{dir:t,turning:null})}async up(t=240){let{P:a}=this;(a.sit||a.bow||a.hx||a.hy||a.nod||a.wing||a.low||a.brake||a.jaw)&&await this.to({sit:0,bow:0,
low:0,brake:0,hx:0,hy:0,nod:0,wing:0,jaw:0},a.sit?t*1.3:t)}async run(t,{rounds:a=2.7,slide:i=0,heavy:o=!1,eye:s=null}={}){let{s:n}=this,{u:r}=n,h=t<this.x?-1:1;if(await this.up(180),
this.eye=s,await this.go(t-h*i*r,{gait:"gallop",rounds:a,heavy:o,stop:!i}),!i)return;n.sound("scrape",{loud:.5,x:t,pitch:A(31/i,1,1.5)});let c=this.x,l=this.going,k=0;await n.carry(
i*13,f=>{this.x=N(c,t,1-(1-f)**2),this.P.brake=aa(f*5),this.going=f<.2?{...l,amp:1-f*5}:null,f>k/5&&(k++,this.dust(2))}),this.going=null,await this.to({brake:0},200)}async flies(t,{
out:a=!1,high:i=34,loud:o=.6}={}){let{s,P:n}=this,{u:r}=s,h=this.s.ground.y,c=this.x,l=Math.abs(t-c)/r,k=A(l*4.6,420,2600),f=Math.max(1,Math.round(k/230)),u=Math.min(1,520/k),d=-1;
a&&s.sound("hop",{x:c}),this.going=null,this.flaps=0,await s.carry(k,w=>{let p=a?w:1-w,m=w*f;Math.floor(m)>d&&d<f-1&&(d++,s.sound("flap",{x:this.x,loud:o,pitch:.75})),this.x=N(c,t,
w),this.y=h-r*(i*Q(aa(p/u))+5*Math.sin(m*Math.PI*2-1)*aa(p/u)),n.wing=.5+.5*Math.cos(m*Math.PI*2),n.fly=aa(p*k/160),n.nod=(a?.12:-.12)*aa(p/u)}),Object.assign(n,{wing:0,fly:0,nod:0}),
this.x=t,!a&&(this.y=h,s.sound("thump",{x:t,loud:.8}),this.dust(2))}async jump(t=12,a=340){let{s:i,P:o}=this,s=this.y;await this.to({low:1},110),i.sound("hop",{x:this.x}),await i.carry(
a,n=>{this.y=s-t*i.u*q(n),o.fly=aa(Math.min(n,1-n)*6),o.low=1-o.fly}),this.y=s,o.fly=0,i.sound("thump",{x:this.x,loud:.5}),this.dust(2),o.low=1,await this.to({low:0},130)}dust(t){let{
s:a}=this,{u:i}=a;for(let o=0;o<t;o++){let s=this.x+this.dir*(o*26-20)*i;s>a.ground.x0&&s<a.ground.x1&&a.bit(s,this.y-2*i,{color:["#b8b0c4","#8f8a9a"][o%2],size:(3-o%2)*i,ms:460,to:[
[-this.dir*(6+4*o)*i,-(4+3*o)*i,.7],[-this.dir*(11+5*o)*i,-(5+3*o)*i,0]]})}}async sit(t=420){let a=this.P.sit;await this.to({sit:1,bow:0,hx:0,hy:0,nod:0},t),a||this.s.sound("thump",
{x:this.x,loud:.3})}leave(){this.gone=!0,this.kept.clear(),this.prop.away(0)}};var Xi=(e,t)=>e+Math.random()*(t-e),Oa=(e,t=9)=>{let a=e.pet,i=e.world.together.guests(a,e.asked).filter(o=>o.pet.pack===a.pack).sort((o,s)=>Math.abs(o.pet.x-a.x)-Math.abs(s.pet.x-
a.x)).slice(0,t-1);e.guests.push(...i);for(let o of i)o.pet.part=e;return{all:e.shared?e.shared.cast.map(o=>[a,...i.map(s=>s.pet)].find(s=>s.id===o)).filter(Boolean):[a,...i.map(o=>o.
pet)].sort((o,s)=>o.x-s.x),tell:(o,s,n=6e4)=>o===a?e._(s(o)):i.find(r=>r.pet===o).do(s,n)}},_a=async(e,{all:t,tell:a},i,o,s=i/2)=>{let n=e.pet,r=e.u,h=t.length-1,c=(h*i+s*2)*r,l=e.
world.together.stage(n,c),k=Math.min(1,(l.x1-l.x0)/c),f=t.reduce((w,p)=>w+p.x,0)/t.length,u=A(f-h/2*i*r*k,l.x0+s*r*k,l.x1-(s+h*i)*r*k),d=t.map((w,p)=>u+p*i*r*k);return await e.all(
t.map((w,p)=>a(w,async m=>{m!==n&&await m.wait(Xi(80,500)),m.key!==l.key?await m.jump(l,d[p]):await m.walk(d[p]),m.dir=o(p),m.loop(m.pick("quiet"))}))),de(e,u-s*r*k,u+(h*i+s)*r*k),
d},Wa=(e,t,a)=>({lead:i=>i.pack.id===e,with:(i,o)=>i.pack===o.pack,few:t,mood:1,...a}),zm=e=>{let a=Array(13*e).fill(null);for(let i=0;i<e;i++){let o=6+Math.round(4*(2*Math.abs(i/14%
1-.5)-.5)*Math.min(1,(e-i)/8));for(let[s,n]of[[-2,"#e8912d"],[-1,"#ffd84d"],[0,"#fff6c8"],[1,"#ffd84d"],[2,"#e8912d"]])a[i*13+o+s]=n}return{w:13,h:e,px:a}},bh=class e{constructor(t,a){
Object.assign(this,{s:t,p:a,...e.home(a),dir:a.dir,fly:!1});let{pack:i}=a,o=t.u;this.c=t.prop({w:i.W,h:i.H,px:this.draw()},0,0,"",{of:a}),this.c.el.style.zIndex=1,t.tick(()=>{let s=Math.
floor(I()/1e3*16);s!==this.f&&(this.f=s,this.c.show(this.draw()));let{x:n}=this,r=this.y+34*o,h=Math.max(0,r-t.ground.y);return this.c.el.style.transform=`translate(${Math.round(n-
i.W/2*o)}px,${Math.round(r-i.H*o)}px)${this.dir>0?" scaleX(-1)":""}`,this.c.el.style.clipPath=h?`inset(0 0 ${h}px)`:"",!0})}static home(t){return{x:t.x-t.dir*7*t.cell,y:t.y-38*t.cell}}draw(){
let{pack:t,wears:a,colour:i}=this.p;return t.draw("bird",this.f||0,{colour:i,outfit:a,fly:this.fly,open:this.open,shadow:!1})}async go(t,a,i=10){let{x:o,y:s}=this,n=typeof t=="func\
tion"?t:()=>t;this.fly=!0,Math.abs(n().x-o)>4&&(this.dir=Math.sign(n().x-o)),await this.s.carry(a,r=>{let{x:h,y:c}=n(),l=Q(r);this.x=N(o,h,l),this.y=N(s,c,l)-i*this.s.u*q(r),this.has&&
this.has.at(this.x+this.dir*5*this.s.u,this.y+6*this.s.u,Math.max(0,this.y+6*this.s.u-this.s.ground.y))}),this.fly=!1}},vu={standoff:Wa("bruno",2,{play:async e=>{let t=Oa(e,2),{all:a,
tell:i}=t;await _a(e,t,150,s=>s?-1:1,40),await e.wait(500);let o=a.map((s,n)=>i(s,r=>r.play("standoff",{stay:[192,239],weed:!n})));await e.wait(17200);for(let s of a)s.player.id===
"standoff"&&s.player.go(s===a[0]?240:243),await e.wait(420);await e.all(o),await e.all(a.map(s=>i(s,n=>n.act("meet",{rate:1.2}))))}}),bathhouse:Wa("bruno",3,{play:async e=>{let t=Oa(
e,5),{all:a,tell:i}=t,o=e.pet.dir;await _a(e,t,80,()=>o,46),o>0&&a.reverse();let s=[];for(let r of a)s.push(i(r,h=>h.play("bath",{stay:[48,95]}))),await e.wait(650);await e.wait(4200);
let n=async(r,h,c)=>{e.says(a[r%a.length],h,1700),await e.wait(c)};await n(1,"Mm.",2600),await n(0,"Mm.",3e3),await n(2,"Mm-hm.",4200),await n(0,"Same time tomorrow?",2600),await n(
1,"Mm.",1900);for(let r of a)r.player.id==="bath"&&r.player.go(),await e.wait(260);await e.all(s)}}),pile:Wa("bruno",4,{longest:9e4,play:async e=>{let t=Oa(e,5),{all:a,tell:i}=t,o=e.
u,s=a.length,n=await _a(e,t,66,W=>W<s/2?1:-1,40),r=a[s>>1],h=n[s>>1],c=r.dir,l=[r,...a.filter(W=>W!==r).sort((W,R)=>Math.abs(W.x-h)-Math.abs(R.x-h))],k=22*o,f=r.y,u=new Map,d=0,w=0,
p=!1,m=W=>Math.sin((I()-w)/260)*d*W*W*1.6*o,y=W=>({x:h+m(W)+c*11*o,y:f-W*k-30*o}),g=(W,R)=>R>2?{x:y(W).x+m(1)*(s-1)*.4,y:y(W).y-s*6*o}:{x:h+m(W)-c*(R*12-1)*o,y:f-W*k-(29-R*R*.7)*o},
b=W=>{let R=new bh(e,W);return u.set(W,R),W.player.bare={nobird:!0},W.loop("quiet"),R};r.row=s+1;let v=s-1,_=[];for(let W=1;W<s;W++){let R=b(l[W-1]);e.sound("tweet",{by:l[W-1],x:R.
x,loud:.5}),R.go({x:R.x-c*(30+W*12)*o,y:f-(W+1)*k-40*o},700).then(()=>R.fly=!0),await e.wait(300);let D=l[W],P=!1;for(_.push(i(D,async L=>{L.row=s+1-W,await _e(L,h,f-W*k,26*o,720),
L.dir=c,L.loop("quiet"),P=!0,await L.every(()=>(L.x=h+m(W),p)),await L.fall((W%2?1:-1)*(70+75*W),-120-50*W),L.loop("idle"),await L.wait(500+150*W),L.row=0}));!P;)await e.wait(50);e.
sound("thump",{x:h,loud:.5}),e.sound("hm",{by:l[W-1],x:h,loud:.5}),await e.wait(500)}let O=b(l[v]),x=[];O.go(g(v,0),200,2);let j=r.pack.thing("yuzu"),M=l.map(W=>u.get(W));for(let[W,
R]of M.entries()){let D=W%2?1:-1,P={x:h+D*(64+8*W)*o,y:f+14*o};await R.go(P,620,4);let L=e.prop(j,P.x,f+30*o,"",{of:l[v]});R.has=L,e.sound("pop",{x:P.x,loud:.5}),await R.go(()=>({x:y(
v).x-R.dir*5*o,y:y(v).y-(W*6+6)*o}),1e3,16),R.has=null;let X={y:L,on:!0};x.push(X),e.tick(()=>(X.on&&L.at(y(v).x+m(1)*W*.4,y(v).y-W*6*o),X.on)),e.sound("thump",{x:h,loud:.3}),w||=I();
let J=d;e.carry(500,et=>d=N(J,(W+1)*.12,et)),R.go(()=>g(v,W),520,8).then(()=>(R.dir=c,R.sits=W)),await e.wait(420)}e.tick(()=>{for(let W of M)W.sits>=0&&Object.assign(W,g(v,W.sits));
return!p}),await e.wait(900);let C=d;e.sound("creak",{x:h}),e.carry(1800,W=>d=N(C,1.25,Q(W))),await e.wait(1900),p=!0;for(let[W,R]of M.entries())R.sits=-1,R.go({x:h+(W-(s-1)/2)*34*
o,y:f-s*k-(32+W%2*14)*o},500).then(()=>R.fly=!0);e.sound("alarm",{by:r,x:h,loud:.6});let S=e.pet.view;x.forEach((W,R)=>{W.on=!1;let D=y(v);e.carry(520+R*60,P=>W.y.at(D.x+(R-1.5)*12*
o*P,N(D.y-R*6*o,S.y0-20*o,Q(P)),0,0))}),await e.all(_);let F=[...a].sort((W,R)=>W.x-R.x);e.pet.dir=c,await e.all(F.map((W,R)=>i(W,async D=>{await D.walk(n[R]),D.dir=c,D.loop("idle")}))),
await e.wait(500);let H=[...l].sort((W,R)=>W.x-R.x),B=W=>[W.x+W.dir*11*o,W.y-36*o];for(let[W,R]of H.entries()){let[D,P]=B(R),L=x[W].y;await e.carry(420,X=>L.at(D,N(S.y0-20*o,P,X*X))),
e.sound("pop",{x:D,loud:.6}),await e.wait(160)}await e.wait(1100),await e.all(H.map(async(W,R)=>{await e.wait(R*240);let[D,P]=B(W),L=x[R].y,X=u.get(W),J=X.go(bh.home(W),700);await e.
carry(380,E=>L.at(N(D,W.x+W.dir*35*o,E),N(P,W.y-2*o,E*E)-6*o*q(E))),await J,X.c.away(0),W.player.bare=null;let et=i(W,E=>E.play("eat-yuzu",{at:84}));L.away(0),await et}));for(let W of a)
e.world.count(W,"tower")}}),tilt:Wa("gus",2,{play:async e=>{let t=Oa(e,2),{all:a,tell:i}=t,o=e.u,[s,n]=a;await _a(e,t,170,u=>u?-1:1,46),e.sound("fanfare",{loud:.5}),await e.all(a.map(
(u,d)=>i(u,w=>w.wait(d*160).then(()=>w.play("enguard")))));for(let u of a)u.loop("guard");e.sound("drumroll",{loud:.4}),await e.wait(1300);for(let u of a)u.loop("charge");let[r,h]=[
s.x,n.x],c=(r+h)/2,l=33*o;await e.carry(Math.max(500,(h-r)/2/o/100*1e3),u=>{s.x=N(r,c-l,u*u),n.x=N(h,c+l,u*u)}),e.sound("clang",{x:c,loud:.9}),e.sound("yelp",{by:s,x:s.x}),e.burst(
c,s.y-24*o,["#fff3c4","#ffd166","#ffffff"],14,26*o,1.6*o),e.react("ouch");let k=a.map((u,d)=>{let w=new ws(e,u);return w.dir=d?-1:1,w.show(c+(d?14:-14)*o,u.y-24*o,.2),w}),f=k.map((u,d)=>u.
fly(c+(d?41:-41)*o,s.y-2*o,1100,{high:74,a:Math.PI*4}).then(()=>e.sound("clatter",{x:u.x,loud:.6})));await e.all([...f,...a.map((u,d)=>i(u,w=>w.fall((d?1:-1)*230,-260)))]);for(let[
u,d]of a.entries())d.dir=u?-1:1,d.loop("idle");await e.wait(500);for(let u=0;u<6;u++){let d=a[u%2];await i(d,w=>w.play("honk",{rate:1.7+u*.35})),d.loop("idle")}await e.wait(900),await e.
all(a.map((u,d)=>i(u,async w=>{await w.walk(k[d].x-(d?-1:1)*32*o),w.dir=d?-1:1;let p=w.play("picks");await w.wait(460),k[d].hide(),await p,await w.play("sheathe"),w.dir=d?1:-1,await w.
act("snubbed")})))}}),vee:Wa("gus",3,{play:async e=>{let t=Oa(e,7),{all:a,tell:i}=t,o=e.u,s=e.side(200*o),n=await _a(e,t,62,()=>s,34),r=a.length,h=a[r>>1],c=[h,...a.filter(x=>x!==h).
sort((x,j)=>Math.abs(x.x-h.x)-Math.abs(j.x-h.x))],l=h.view,k=h.y,f=r>>1,u=Math.max(l.y0+(58+f*20)*o,k-150*o),d=(60+f*44)*o,w=(x,j)=>[-j*Math.ceil(x/2)*44*o,(x%2?-1:1)*Math.ceil(x/2)*
20*o];e.says(h,"Honk.",900,{as:"honk"}),await e.wait(700);let p=h.x,m=k-70*o,y=s,g=!1,b=c.map((x,j)=>i(x,async M=>{await M.wait(j*240),await M.play("takeoff"),M.air=!0,M.on="",M.loop(
"fly");let[C,S]=[M.x,M.y];await M.over(1100,F=>{let[H,B]=w(j,y);M.x=N(C,p+H,Q(F)),M.y=N(S,m+B,Q(F))}),await M.every(()=>{let[F,H]=w(j,y);return M.x=p+F,M.y=m+H+Math.sin(I()/300+j)*
1.5*o,M.dir=y,g}),await M.over(900+j*160,((F,H)=>B=>{M.x=N(F,n[a.indexOf(M)],Q(B)),M.y=N(H,k,B*B)})(M.x,M.y)),M.land(e.ground,M.x),await M.play("touchdown"),M.loop("idle")}));await e.
wait(1500+r*240);let v=async(x,j,M,C,S)=>{y=S;let F=Math.abs(j-x)/o/165*1e3,H=0;await e.carry(F,B=>{if(p=N(x,j,B),m=N(M,C,Q(B)),B*F>300+H*330&&p>l.x0&&p<l.x1){let W=c[H%r];e.sound(
"honk",{by:W,x:W.x,pitch:1.05-H%r*.06,loud:.45}),H++}})},_=l.x0-d,O=l.x1+d;await v(p,s>0?O:_,m,u,s),await e.wait(120),await v(s>0?O:_,s>0?_:O,u,u,-s),await e.wait(120),await v(s>0?
_:O,n[r>>1]-s*60*o,u,k-80*o,s),g=!0,await e.all(b),e.says(h,"Honk.",1e3,{as:"honk"}),await e.wait(1200)}}),heist:Wa("gus",4,{longest:9e4,play:async e=>{let t=Oa(e,5),{all:a,tell:i}=t,
o=e.u,s=e.ground,n=e.pet.x>(s.x0+s.x1)/2?1:-1,r=await _a(e,t,58,w=>w%2?1:-1,34),h=n>0?a.at(-1):a[0],c=a.filter(w=>w!==h),l=n>0?s.x1-h.half-4*o:s.x0+h.half+4*o,k=n>0?s.x0+h.half+4*o:
s.x1-h.half-4*o;for(let w of[1,-1,1])a.forEach((p,m)=>p.dir=m%2?w:-w),await e.wait(520);e.says(c[1],"Psst. Now.",1100,{as:"mutter"}),await e.wait(900);let f=new Set,u=!1;for(let[w,
p]of c.entries())i(p,m=>{let y=I()+w*300;return m.every(()=>(I()>y&&!f.has(m)&&(y=I()+Xi(700,1500),m.dir=-m.dir),u))});let d=i(h,async w=>{await w.walk(l,"sneak"),await w.duck(),e.
sound("rummage",{x:l,loud:.5}),e.sound("rustle",{x:l,loud:.5}),w.item="gift",await w.wait(1200),await w.rise(),w.loop("carry",{rate:.01,item:"gift"}),await w.wait(500),await w.walk(
k,"carry"),await w.duck(),w.item=null,await w.wait(700),e.sound("thump",{x:k,loud:.4}),await w.wait(900),await w.rise(),u=!0},6e4);e.tick(()=>{if(u)return!1;if(h.player.id==="carry")
for(let w of c)!f.has(w)&&Math.abs(w.x-h.x)<50*o&&(f.add(w),e.says(w,Z(["Nice weather.","I saw nothing.","What goose?","La la la."]),1300,{as:"mutter"}),w.dir=-Math.sign(h.x-w.x)||
1);return!0}),await d,await e.all([i(h,w=>w.walk(n>0?r[0]-58*o:r.at(-1)+58*o,"run")),...c.map(w=>i(w,async p=>void(p.dir=-n)))]),await e.wait(300),e.says(h,"What present?",1300,{as:"\
honk"}),await e.all(a.map((w,p)=>i(w,m=>m.wait(p*140).then(()=>m.act("laugh"in m.pack.states?"laugh":"tickle")))))}}),wall:Wa("brick",3,{play:async e=>{let t=Oa(e,7),{all:a,tell:i}=t,
o=e.u,s=a.length,n=37,r=Math.ceil((Math.sqrt(8*s+1)-1)/2),h=await _a(e,t,n,()=>1,40),c=s-r>>1,l=a.slice(c,c+r),k=[...a.slice(0,c),...a.slice(c+r)],f=e.pet.y,u=31*o,d=[l.map((_,O)=>[
_,h[c+O]])];for(;k.length;){let _=d.at(-1),O=k.splice(0,Math.max(1,_.length-1));d.push(O.map((x,j)=>[x,(_[j][1]+(_[j+1]||_[j])[1])/2]))}let w=!1,p=[];for(let[_,O]of d.entries())if(_)
for(let[x,j]of O){let M=!1;for(p.push(i(x,async C=>{await C.walk(A(j,...C.range()),"run").catch(()=>{}),await _e(C,j,f-_*u,22*o,560),C.dir=1,C.loop("stare"),M=!0,await C.every(()=>w),
await C.fall((j<(h[0]+h.at(-1))/2?-1:1)*Xi(140,240),-Xi(180,300)),C.loop("idle")}));!M;)await e.wait(50);e.sound("clang",{by:x,x:j,loud:.5,pitch:.9+_*.1}),await e.wait(260)}for(let[
_]of d[0])_.loop("stare");await e.wait(500),e.says(d.at(-1)[0][0],"Solid.",1300),await e.wait(1900);let m=e.pickOne("sneezes",l),y=i(m,_=>_.play("sneeze",{rate:.8}));await e.wait(900),
w=!0,e.sound("boom",{x:m.x,loud:.6}),e.sound("clatter",{x:m.x,loud:.7}),e.shake(4),e.react("ouch"),await e.all([y,...p]);let g=[...a].sort((_,O)=>_.x-O.x),b=(s-1)/2*52*o+30*o,v=A((h[0]+
h.at(-1))/2,e.ground.x0+b,Math.max(e.ground.x0+b,e.ground.x1-b));await e.all(g.map((_,O)=>i(_,x=>x.walk(A(v+(O-(s-1)/2)*52*o,...x.range())))));for(let _ of a)_.dir=Math.sign(m.x-_.
x)||1,_.loop("stare");await e.wait(900),e.says(m,"Sorry.",1500,{as:"sad"}),await e.wait(1500)}}),shimmer:Wa("rollo",3,{play:async e=>{let t=Oa(e,7),{all:a,tell:i}=t,o=e.u,s=a.length,
n=["coral","amber","green","teal","blue","violet","pink"];await _a(e,t,72,f=>f<s/2?1:-1,40);let r=!1,h=new Map(a.map(f=>[f,[]]));for(let f of a)i(f,async u=>{u.loop("idle"),await u.
every(()=>{let d=h.get(u),w=d.length?(I()-d[0].at)/d[0].ms:1;return u.lane=w<1?-d[0].high*o*q(w):0,d.length&&w>=1&&d.shift(),r}),u.lane=0});let c=(f,u,d,w,p)=>{f.player.bare=u?{colour:u}:
null,h.get(f).push({at:I(),ms:w,high:p}),e.sound("pop",{x:f.x,loud:.4,pitch:.8+d*.14})},l=420,k=0;for(let f=0;f<7;f++){let u=f%2?[...a].reverse():a;for(let[d,w]of u.entries())c(w,n[k%
n.length],d,340,9),await e.wait(l);k++,l*=.7,f<3&&await e.wait(l)}a.forEach((f,u)=>c(f,n[Math.round(u/Math.max(1,s-1)*(n.length-1))],u,620,20)),e.sound("tada",{loud:.5});for(let f of a)
e.burst(f.x,f.y-f.high,["#ff7a6b","#ffb84d","#6fd08c","#5aa9f0","#b48cf2"],10,34*o,1.6*o);await e.wait(1900);for(let[f,u]of a.entries())c(u,null,s-f,340,6),await e.wait(150);await e.
wait(400),r=!0,await e.wait(60),await e.all(a.map((f,u)=>i(f,d=>d.wait(u*90).then(()=>d.act("laugh"in d.pack.states?"laugh":"tickle")))))}}),street:Wa("nook",3,{play:async e=>{let t=Oa(
e,8),{all:a,tell:i}=t,o=e.u,s=a.length;await _a(e,t,56,()=>1,30);let n=!0,r=new Set,h=a.map(k=>i(k,async f=>{f.loop("evening",{lit:!1}),await f.every(()=>(f.player.bare={lit:r.has(
f)},!n)),f.player.bare=null},6e4));e.shade(.6),e.sound("cricket",{loud:.4});let c=(k,f)=>{f?r.add(k):r.delete(k),e.sound("click",{by:k,x:k.x,loud:.6,pitch:f?1.1:.9})};await e.wait(
1300);for(let k of a)c(k,!0),await e.wait(480);await e.wait(700);let l=e.pickOne("last",a);e.says(a[0],"Evening.",1200,{as:"hm"}),await e.wait(1300),e.says(a.at(-1),"Evening.",1200,
{as:"hm"}),await e.wait(1500),e.sound("yawn",{by:a[s>>1],x:a[s>>1].x}),await e.wait(900);for(let k of a)k!==l&&(c(k,!1),await e.wait(520));e.sound("cricket",{loud:.4}),await e.wait(
1600),e.says(a.find(k=>k!==l),"Psst. Your light.",1500,{as:"grumble"}),await e.wait(1700),c(l,!1),await e.wait(1300),e.shade(0),n=!1,await e.all(h),await e.all(a.map((k,f)=>i(k,u=>u.
wait(f*120).then(()=>u.act("waking")))))}}),tempest:Wa("nimbo",3,{play:async e=>{let t=Oa(e,6),{all:a,tell:i}=t,o=e.u,s=a.length,n=await _a(e,t,62,()=>1,40),r=(n[0]+n.at(-1))/2,h=e.
pet.y,c=e.pet.view,l=Math.min(96,(h-c.y0)/o-62),k="up",f=!1,u=a.map((p,m)=>i(p,async y=>{let g=(m-(s-1)/2)*27*o,b=(m%2?12:0)*o;y.row=m%2?1:2,y.air=!0,y.on="",y.loop("pour"),e.sound(
"wisp",{by:y,x:y.x,loud:.5}),await y.over(1500+m*120,((v,_)=>O=>{y.x=N(v,r+g,Q(O)),y.y=N(_,h-l*o-b,Q(O))})(y.x,y.y)),await y.every(()=>{let v=I()/420;return y.x=r+g+Math.sin(v)*2*o,
y.y=h-l*o-b+Math.sin(v*1.3+m)*1.2*o,f!==(y.player.id==="storm")&&y.loop(f?"storm":"pour",{high:!0}),k==="down"}),y.loop("pour"),await y.over(1300+m*120,((v,_)=>O=>{y.x=N(v,n[m],Q(O)),
y.y=N(_,h,Q(O))})(y.x,y.y)),y.land(e.ground,y.x),y.row=0,y.loop("idle")},6e4));await e.wait(1900+s*120),e.shade(.35);let d=Math.max(150*o,(n.at(-1)-n[0])*1.1),w=p=>{for(let m=0;m<p;m++)
e.bit(r+Xi(-.5,.5)*d,h-(l+Xi(0,10))*o,{color:Z(["#7fc4ff","#a8dcff","#5aa6ee"]),size:1.6*o,to:[[-6*o,l*o,.9]],ms:Xi(420,640),easing:"ease-in"})};e.sound("rain",{by:e.pet,x:r,loud:.6});
for(let p=0;p<9;p++)w(3+p*1.5),await e.wait(150);e.react("warn"),f=!0;for(let p=0;p<3;p++){let m=r+Xi(-.35,.35)*d,y=e.prop(zm(Math.round(l)-4),m,h);e.sound("zap",{by:e.pet,x:m,loud:.6}),
e.burst(m,h-2*o,["#fff3a8","#ffd84d"],8,16*o,1.4*o),w(8),await e.wait(170),y.away(120),await e.wait(230),e.sound("thunder",{by:e.pet,x:m,loud:.7}),e.shake(3),e.react("ouch",{most:2});
for(let g=0;g<7;g++)w(15),await e.wait(130)}f=!1;for(let p=8;p>0;p--)w(p),await e.wait(150);e.shade(0),k="down",await e.all(u),e.sound("tada",{loud:.4}),await e.all(a.map((p,m)=>i(
p,y=>y.wait(m*110).then(()=>y.act("party",{rate:1.2})))))}}),fountains:Wa("moby",3,{play:async e=>{let t=Oa(e,6),{all:a,tell:i}=t,o=a.length;await _a(e,t,78,()=>e.pet.dir,44),e.sound(
"fanfare",{loud:.4}),await e.wait(900);let s=(l,k=1.25)=>i(l,f=>f.play("spout",{at:10,rate:k}).then(()=>f.loop("idle"))),n=async(l,k,f)=>{let u=[];for(let[d,w]of l.entries())u.push(
s(w,f)),d<l.length-1&&await e.wait(k);await e.all(u)};await n(a,520,1.3),await n([...a].reverse(),380,1.5);let r=(o-1)/2,h=[...new Set(a.map((l,k)=>Math.abs(k-r)))].sort((l,k)=>k-l);
for(let l of h){let k=a.filter((f,u)=>Math.abs(u-r)===l).map(f=>s(f,1.7));await e.wait(1250),l===h.at(-1)&&await e.all(k)}e.sound("drumroll",{loud:.4}),await e.wait(900);let c=a.map(
l=>i(l,k=>k.play("spout",{at:10,rate:.8,big:1.45}).then(()=>k.loop("idle"))));await e.wait(500),e.sound("tada",{loud:.6}),e.react("gotcha"),await e.all(c),await e.all(a.map((l,k)=>i(
l,f=>f.wait(k*90).then(()=>f.act("party",{rate:1.2})))))}}),taller:Wa("cobble",2,{longest:9e4,play:async e=>{let t=Oa(e,4),{all:a,tell:i}=t,o=a.length,s=Math.ceil(o/2);await _a(e,t,
58,k=>k<s?1:-1,34),e.shade(.5);let n=null,r=0,h=!1,c=a[s-1],l=a.map(k=>i(k,async f=>{f.player.bare={hush:!0,cold:f!==c},f.loop("tale"),await f.every(()=>{let u=n!==f;return(f.player.
bare?.hush!==u||f.player.bare?.big!==r)&&(f.player.bare={hush:u,big:r,cold:f!==c}),h}),f.player.bare=null},8e4));e.sound("fire",{x:c.x,loud:.5}),await e.wait(1500);for(let k=0;k<4;k++)
n=a[k%o],r=k,e.says(n,["I met a dragon once. THIS big.","Mine was as big as a house.","Mine ate the house.","Mine ate yours."][k],2300,{as:k%2?"grunt":"hello",pitch:1-k*.05}),await e.
wait(2700);n=null,await e.wait(1300),e.says(a[0],"It was a small house.",2e3,{as:"mutter"}),await e.wait(2300),e.shade(0),h=!0,await e.all(l),await e.all(a.map((k,f)=>i(k,u=>u.wait(
f*100).then(()=>u.act("laugh"in u.pack.states?"laugh":"tickle")))))}}),yawns:Wa("noodle",3,{longest:9e4,play:async e=>{let t=Oa(e,7),{all:a,tell:i}=t,o=a.length;await _a(e,t,62,()=>1,
40);let s=0,n=!1,r=a.map((c,l)=>i(c,async k=>{k.loop("idle"),await k.wait(700+l*420),await k.play("yawn"),await k.wait(300),k.loop("sleep"),s++,await k.every(()=>n)},8e4));for(;s<o;)
await e.wait(100);e.shade(.45),e.sound("cricket",{loud:.4}),await e.wait(2600);let h=async(c,l,k,f="hm")=>{e.says(a[c%o],l,1700,{as:f}),await e.wait(k)};await h(0,"Are you asleep?",
2100);for(let c=1;c<o;c++)await h(c,c<o-1?"Yes.":"Me too.",c<o-1?900:2300);await h(0,"Good.",2200),e.sound("cricket",{loud:.4}),await e.wait(1800),e.shade(0),e.sound("tada",{loud:.25,
pitch:1.3}),await e.wait(1e3),await h(1,"Is it morning?",2100),await h(o-1,"Five more minutes.",2e3,"mutter"),await h(0,"Ten.",1500,"mutter"),await h(1,"Until spring.",2400,"mutter"),
n=!0,await e.all(r),await e.all(a.map((c,l)=>i(c,k=>k.wait(l*160).then(()=>k.act("waking")))))}})};var Ri=(e,t)=>e+Math.random()*(t-e),Ya=(e,t)=>!!e.pack.states[t],xn=e=>e.pack.heavy||0;var Ou=e=>e.pack.moves.flee||e.pack.moves.run||e.pack.moves.walk,xh=e=>e.pack.moves.sneak||e.pack.moves.walk,Zi=(e,t,a=.95)=>(e.half+t.half)*a,Ia=(e,t)=>{e.dir=t<e.x?-1:1},ps=e=>e.
act(Ya(e,"snubbed")?"snubbed":"failed",{rate:1.2}),tc=async(e,t,a,i)=>{t.dir=a,t.loop(t.pick("quiet"));for(let o=0;o<i;o+=380)e.bit(t.x+t.dir*t.half*.8,t.y-t.high,{text:Z(["♪","♫"]),
color:Z(["#ffd45e","#6cc4ec","#ff7f8f"]),size:12+4*e.u,ms:1e3,to:[[t.dir*6*e.u,-12*e.u,1],[t.dir*14*e.u,-28*e.u,0]]}),await e.wait(Math.min(380,i-o))},Mh=(e,[t,a])=>e.x-t>a-e.x?-1:
1,_u={block:{lead:e=>Ya(e,"block")&&!!e.pack.pranks?.block,mood:-1,play:async(e,t)=>{let a=e.pet,i=e.u,[o]=e.invite(!0,t),[s,n]=a.range();if(!o)return;let r=t.x<a.x?1:-1,h=Math.min(
(n-s)/2,130*i),c=A(a.x,s+h,n-h),l=c-r*h,k=t.half+30*i;de(e,Math.min(l-r*t.half,c+r*h),Math.max(l-r*t.half,c+r*h));let f=c-r*(k+44*i),u=o.do(y=>Be(y,e,A(y.x,Math.min(l,f),Math.max(l,
f))));if(await e.walk(c,"run"),a.dir=-r,a.loop(a.pick("quiet")),await e._(u),await e._(o.do(y=>y.walk(c-r*(k+22*i)))),a.loop(a.pick("block")),await e._(o.do(y=>y.walk(c-r*k))),!o.here)
return;if(o.do(y=>(y.dir=r,y.loop(y.pick("waiting")))),await e.wait(900),e.say("No.",1400),e.shot([a,t]),await e.wait(1200),e.endShot(),xn(t)>xn(a)){let y=c+r*Math.max(0,h-a.half),
g={...t.pack.moves.walk,rate:.7};a.loop(Ya(a,"unmoved")?a.pick("unmoved"):a.idle());let b=!0,v=o.do(_=>_.stride(y-r*Zi(a,t,1.12),g).then(()=>b=!1),12e3);await e._(Xt(a,()=>(a.x=A(r>
0?Math.max(a.x,t.x+Zi(a,t,1.12)):Math.min(a.x,t.x-Zi(a,t,1.12)),s,n),Math.random()<.25&&e.bit(a.x+r*a.half*.6,a.y,{color:"#cfc8d4",size:3*i,to:[[r*8*i,-6*i,0]],ms:400}),!b||!o.here),
12e3)),await e._(v),o.do(_=>_.act("done",{rate:1.3})),await e._(a.act("failed"));return}let d=a.pack.anims.tall?"tall":a.pick("block"),w=o.do(async y=>{await y.walk(c-r*(k+26*i)),y.
dir=r,y.loop(y.idle()),await y.wait(450)});if(await e._(w),!o.here)return;let p=e.play(d),m=o.do(async y=>{await y.wait(260);let g=y.x,b=y.y;y.air=!0,y.on="",y.loop(y.pick("leap")),
await y.over(430,v=>{y.x=N(g,c-r*Zi(a,t,.8),v),y.y=b-46*i*Math.sin(v*Math.PI/2)}),e.burst(y.x+r*y.half/2,y.y-y.high/2,["#ffd45e","#ffffff"],10,34*i,2*i),y.on=e.ground.key,await y.fall(
-r*150,-120,e.ground.key),await y.act("failed",{rate:1.2})},14e3);await e._(p),a.dir=-r,a.loop(a.pick("block")),await e._(m),o.here&&o.do(y=>y.walk(l-r*40*i)),await e.wait(700),await e.
walk(c+r*Ri(50,110)*i)}},unplug:{lead:e=>Ya(e,"snip")&&!!e.pack.pranks?.unplug,with:e=>!!e.pack.charges,mood:-2,play:async(e,t)=>{let a=e.pet,i=e.u,o=t.pack.charges,[s]=e.invite(!0,
t),[n,r]=a.range();if(!s)return;let h=Mh(t,[n,r]),c=o.at*t.cell,l=c+30*i,k=l+40*i,f=A(t.x,h>0?n:Math.min(r,n+k),h>0?Math.max(n,r-k):r);de(e,Math.min(f-h*t.half,f+h*k),Math.max(f-h*
t.half,f+h*k));let u=.8,d=P=>P/t.pack.fps(o.play)/u*1e3,w=a.pick("snip"),p=A(f+h*k,n,r),m=0,y=!1,g=!1,b=s.do(async P=>{if(P.key!==a.key&&await P.jump(a.ground,f),await P.walk(f),P.
dir=h,P.loop(P.idle()),await Xt(P,()=>Math.abs(a.x-p)<70*i&&!a.air,6e3),m=I(),P.play(o.play,{rate:u}),await Xt(P,()=>y||I()-m>d(o.to),2e4),!y){g=!0;return}await P.play(o.cut,{skip:!0,
rate:1.6}),Ia(P,a.x)},4e4);if(Math.abs(a.x-p)>5&&((a.x-t.x)*h<0?await e.jump(e.ground,p,{high:t.high+20*i}):await e.walk(p,"run")),await e._(Xt(a,()=>m||!s.here,9e3)),!s.here)return;
let v=1600;await tc(e,a,h,Math.max(400,d(o.from)-(I()-m)-v)),a.dir=-h,a.loop(xh(a).id,{rate:2});let[_,O]=[a.x,A(f+h*l,n,r)];await e.carry(v,P=>a.x=N(_,O,P)),a.loop(a.idle()),await e.
_(Xt(a,()=>I()-m>d(o.from+4),3e3));let x=e.play(w);if(await e.wait(17/a.pack.fps(w)*1e3),!s.here)return;if(g){await e._(x),await e._(ps(a));return}y=!0;let j=t.pack.thing(o.item),M=e.
prop(j,f+h*c,e.ground.y,"pxm-front"),C=(P,L,X=0)=>{M.el.style.transformOrigin="50% 100%",M.el.style.transform=`translate(${zt(P-j.w*i/2)}px,${zt(L-j.h*i)}px) rotate(${X}rad) scaleX\
(${t.pack.faces*h})`},S=null,F=0,H=[f+h*c,e.ground.y],B=[...H];C(...H),e.tick(()=>{if(S){vi(M.el,S),F=Math.min(1,F+.05);let P=Q(F);H=[N(B[0],S.x+S.dir*(S.half+5*i),P),N(B[1],S.y-S.
pack.body.h*S.cell*.2,P)]}return C(...H),!0}),e.burst(f+h*(c-10*i),e.ground.y-5*i,["#ffe168","#ffffff"],12,30*i,2*i),e.shot([a,t],M),await e._(x);let W=e.play(w,{rate:1.3});if(await e.
wait(24/a.pack.fps(w)/1.3*1e3),S=a,await e._(W),e.endShot(),await e._(a.stride(A(f+h*(k+30*i),n,r),{...a.pack.moves.walk,rate:1.5})),a.dir=-h,a.loop(a.idle()),await e._(b),!s.here)
return M.away();await e._(s.do(async P=>{await P.walk(a.x-h*(Zi(a,P)+34*i),"run"),Ia(P,a.x),await P.act(Ya(P,"shout")?"shout":"kick",{rate:1.2}),P.loop(P.pick("waiting"))})),e.say(
"It was blinking.",1700),await e.wait(1400);let R=[t.x+h*t.apart(o.item),e.ground.y];e.play(w,{rate:1.6}),await e.wait(14/a.pack.fps(w)/1.6*1e3),S=null;let D=[...H];await e.carry(480,
P=>{H=[N(D[0],R[0],P),N(D[1],R[1],P)-34*i*q(P)]}),await e._(s.do(async P=>{Ia(P,R[0]);let L=P.pick("take"),X=P.play(L,{item:o.item});await P.wait(60),M.away(0),await X})),s.do(P=>ps(
P)),await e._(a.act("done"))}},soak:{lead:e=>Ya(e,"pour")&&!!e.pack.pranks?.soak,mood:-2,play:async(e,t)=>{let a=e.pet,i=e.u,[o]=e.invite(!0,t),s=!!t.pack.loves?.includes("rain"),n=s||
Ya(t,"wet");if(!o)return;t.key!==a.key&&await e._(o.do(_=>_.jump(a.ground,_.x)));let[r,h]=t.range();n&&de(e,t.x-t.half,t.x+t.half);let c=!1,l=!1,k=!1,f=o.do(async _=>{if(_.loop(_.idle()),
await Xt(_,()=>c||k,8e3),await _.wait(500),s){_.loop(_.pick("party")),await Xt(_,()=>k,12e3);return}if(n){_.loop(_.pick("unmoved"in _.pack.states?"unmoved":"quiet")),await _.wait(1500),
await _.act("wet"),l=!0;return}await _.act("scared",{rate:1.4});let O=Mh(_,[r,h]);for(let x=0;x<2;x++,O=-O)await _.stride(A(_.x+O*Ri(130,190)*i,r,h),Ou(_)),_.loop(_.pick("quiet")),
await _.wait(700);l=!0,await _.act("failed",{rate:1.1})},3e4),u=()=>Math.max(a.high+4*i,t.y-t.high-20*i),[d,w]=[a.x,a.y];Ia(a,t.x),a.air=!0,a.on="",a.loop(a.pack.moves.fly?.id||a.pick(
"leap")),await e.carry(1100,_=>{let O=Q(_);a.x=N(d,t.x,O),a.y=N(w,u(),Math.min(1,O*1.25))}),a.loop(a.pick("pour")),e.every(45,()=>{if(!c||k)return;let _=a.x+Ri(-.7,.7)*a.half,O=Math.
abs(_-t.x)<t.half*.9,x=O&&!t.air?t.y-t.high*Ri(.75,.95):e.ground.y;e.bit(_,a.y-2*i,{color:Z(["#5bb8ff","#8fd4ff","#3f8fe0"]),size:2*i,ms:330,to:[[0,x-a.y,1]],easing:"ease-in"}),Math.
random()<.4&&e.bit(_,x,{color:"#c8ecff",size:1.6*i,delay:330,ms:220,to:[[Ri(-6,6)*i,-5*i,0]]})}),c=!0,e.shotWhile(()=>!k&&Math.abs(a.x-t.x)<t.half*.6,[a,t]);let p=I(),m=s?3600:15e3;
await e._(a.each(_=>(a.x+=(t.x-a.x)*(1-.86**Math.min(_,4)),a.y+=(u()-a.y)*.12,!o.here||I()-p>m||l&&I()-p>2600))),s||await e.wait(500),k=!0;let y=Mh(t,[r,h]),[g,b,v]=[a.x,a.y,A(t.x+
y*Zi(a,t,1.4),r,h)];a.dir=y,a.loop(a.pack.moves.fly?.id||a.pick("leap")),await e.carry(800,_=>{a.x=N(g,v,Math.min(1,Q(_)*1.3)),a.y=N(b,e.ground.y,Q(_)**2)}),a.land(e.ground,v),a.loop(
a.idle()),Ia(a,t.x),s?(o.do(_=>(Ia(_,a.x),_.act("done"))),await e.wait(600),await e._(ps(a))):(o.do(_=>(Ia(_,a.x),ps(_))),await e._(a.act("done"))),await e._(f)}},shock:{lead:e=>!!e.
pack.pranks?.shock&&Ya(e,"kick"),mood:-2,play:async(e,t)=>{let a=e.pet,i=e.u,[o]=e.invite(!0,t),[s,n]=a.range();if(!o)return;t.key!==a.key&&await e._(o.do(p=>p.jump(a.ground,p.x)));
let r=a.x<t.x?-1:1,h=t.half*.6+40*i,c=t.x+r*h<s||t.x+r*h>n?-r:r,l=A(t.x+c*h,s,n);de(e,Math.min(t.x-c*t.half,l+c*60*i),Math.max(t.x-c*t.half,l+c*60*i)),o.do(p=>(p.dir=-c,p.loop(p.idle()))),
c!==r?await e.jump(e.ground,A(l+c*60*i,s,n),{high:t.high+20*i}):await e.walk(A(l+c*60*i,s,n)),a.dir=c,e.every(170,()=>{k&&e.bit(a.x+Ri(-1,1)*a.half,a.y-Ri(.2,1)*a.high,{color:Z(["#\
ffe168","#ffffff"]),size:2*i,ms:260,to:[[Ri(-7,7)*i,Ri(-7,7)*i,0]]})});let k=!0;await e.play(a.pack.anims.fluff?"fluff":a.pick("tickle"),{rate:2.2}),await e._(a.stride(l,{...xh(a),
rate:1.8})),Ia(a,t.x);let f=o.do(async p=>{Ia(p,a.x),await p.act("hello",{rate:1.4})});await e._(f);let u=async()=>{let p=a.pick("kick"),m=e.play(p);return await e.wait(13/a.pack.fps(
p)*1e3),m},d=u();if(await e.wait(13/a.pack.fps(a.pick("kick"))*1e3),k=!1,!o.here)return;if(t.pack.insulated){e.shot([a,t]),e.wait(900).then(()=>e.endShot()),o.do(p=>p.loop(Ya(p,"un\
moved")?p.pick("unmoved"):p.pick("quiet"))),await e._(d),await e.wait(700),await e._(u()),await e.wait(900),a.loop(a.pick("thinking")),await e.wait(1100),e.burst(a.x,a.y-a.high*.4,
["#ffe168","#ffffff"],18,44*i,2*i),await e._(a.fall(0,-520)),await e._(a.act("failed",{rate:1.1}));return}e.burst(t.x,t.y-t.high*.5,["#ffe168","#ffffff"],18,48*i,2*i),e.shot([a,t]),
e.wait(420).then(()=>e.endShot());let w=o.do(async p=>{await p.fall(-c*60,-640),await p.act("scared",{rate:1.3}),Ia(p,a.x),await ps(p)},14e3);await e._(d),await e._(a.act("done",{rate:1.1})),
a.loop(a.idle()),await e._(w)}},behind:{lead:e=>xn(e)<.5,mood:-1,play:async(e,t)=>{let a=e.pet,i=e.u,[o]=e.invite(!0,t),[s,n]=a.range();if(!o)return;t.key!==a.key&&await e._(o.do(l=>l.
jump(a.ground,l.x)));let r=t.half+Math.max(a.half,a.reach)+10*i,h=A(t.x,s+r,Math.max(s+r,n-r)),c=a.x<h?-1:1;de(e,h-r-a.half,h+r+a.half),await e._(o.do(async l=>{await l.walk(h),l.dir=
-c,l.loop(l.idle())})),await e.walk(A(h+c*(r+30*i),s,n)),await e._(a.stride(A(h+c*r,s,n),{...xh(a),rate:1.6}));for(let l=0;l<3&&o.here;l++){Ia(a,t.x),a.loop(a.idle()),await e.wait(
450);let k=a.x,f=e.carry(420,w=>a.x=k-c*14*i*q(w));await e.wait(200);let u=t.x+c*t.half*.7;if(e.burst(u,t.y-t.pack.body.h*t.cell*.5,["#ffffff"],5,14*i,2*i),l===2){o.do(w=>(w.dir=c,
w.loop(w.pick(Ya(w,"unmoved")?"unmoved":"quiet")))),await e._(f);break}await e._(f);let d=c;o.do(async w=>{w.loop(w.idle()),await w.wait(330),w.dir=d,e.says(w,"?",1e3),w.loop(w.pick(
"thinking"))}),await e.jump(e.ground,A(h-c*r,s,n),{high:t.high+14*i}),c=-c,e.shot([a,t]),await tc(e,a,c,900),e.endShot()}o.here&&(a.dir=-c,e.says(a,"!",1e3),await e._(a.act("scared",
{rate:1.3})),o.do(async l=>{await l.act(Ya(l,"shout")?"shout":"kick",{rate:1.3}),await l.act("done",{rate:1.3})}),await e.wait(500),await e._(a.stride(A(a.x+c*120*i,s,n),Ou(a))),await e.
_(a.act("done",{rate:1.2})))}},shove:{lead:()=>!0,mood:-2,play:async(e,t)=>{let a=e.pet,i=e.u,[o]=e.invite(!0,t),[s,n]=a.range();if(!o)return;t.key!==a.key&&await e._(o.do(p=>p.jump(
a.ground,p.x)));let r=Mh(t,[s,n]),h=Math.min(132*i,Math.abs((r>0?n:s)-t.x)-a.half),c=Zi(a,t,1.04),l=xn(t)>xn(a)+.2,k=A(t.x,s+(r>0?c:0),n-(r>0?0:c));de(e,Math.min(k-r*(c+a.half),k+r*
(h+c)),Math.max(k-r*(c+a.half),k+r*(h+c))),await e._(o.do(async p=>{await p.walk(k),p.dir=r,p.loop(p.idle())}));let f=()=>t.x-r*c;(t.x-a.x)*r<0?await e.jump(e.ground,f(),{high:t.high+
16*i}):await e.walk(f());let u=async(p,m)=>{let y=t.x;a.dir=r,a.loop(a.pack.moves.walk.id,{rate:1.2}),e.shot([a,t]),e.wait(p).then(()=>e.endShot()),await e.carry(p,g=>{o.here&&(t.x=
A(y+r*m*Q(g),s,n),a.x=A(f(),s,n),Math.random()<.3&&e.bit(m?t.x+r*t.half*.7:a.x-r*a.half*.6,a.y,{color:"#cfc8d4",size:3*i,ms:380,to:[[-r*8*i,-7*i,0]]}))})};if(l){o.do(p=>p.loop(p.pick(
Ya(p,"unmoved")?"unmoved":"quiet"))),await u(1700,0),o.do(p=>(p.dir=-r,p.loop(p.pick("quiet")))),a.loop(a.pick("quiet")),await e.wait(900),await u(1300,0),await e._(a.act("failed")),
o.do(p=>p.act("done",{rate:1.3})),await e.wait(1200);return}for(let p=0;p<2&&o.here;p++)await u(700,h/3),o.do(async m=>{await m.wait(250),m.dir=-r,p&&e.says(m,"?",1e3),m.loop(m.pick(
"quiet")),await m.wait(1e3),m.dir=r,m.loop(m.idle())}),await e._(a.stride(A(a.x-r*30*i,s,n),{...a.pack.moves.walk,rate:1.6})),await tc(e,a,-r,900),await e._(a.stride(A(f(),s,n),{...xh(
a),rate:2}));if(!o.here)return;let d=o.do(async p=>{await p.jump(e.ground,A(a.x-r*Zi(a,p,1.3),s,n),{high:a.high+18*i}),Ia(p,a.x),p.loop(p.idle())});await e.wait(180);let w=a.x;e.carry(
700,p=>a.x=A(w+r*54*i*Q(p),s,n)),a.dir=r,await e._(a.act("slip")),await e._(d),o.do(p=>p.act("done",{rate:1.1})),await e._(ps(a))}}};var wa=(e,t)=>e+Math.random()*(t-e),Cu=(e,t)=>!!e.pack.states[t],Wu=e=>e.pack.moves.flee||e.pack.moves.run||e.pack.moves.walk,Eu=(e,t)=>e.pack.total(t)/e.pack.fps(t),Wo=(e,t,a=1)=>(e.
half+t.half)*a,je=(e,t)=>{e.dir=t<e.x?-1:1},ec=e=>e.act(Cu(e,"snubbed")?"snubbed":"failed",{rate:1.2}),Um=(e,t=e.x)=>{let[a,i]=e.range();return t-a>i-t?-1:1},ac=(e,t,a,i=0)=>{let[o,
s]=e.range(),n=i||Um(e),r=Math.max(0,s-o-a)/2,[h,c]=n>0?[o,Math.max(o,s-a)]:[Math.min(s,o+a),s],l=Math.min(r,60*e.world.unit);return[n,A(e.x,h+Math.min(l,(c-h)/2),c-Math.min(l,(c-h)/
2))]},Nu=(e,t,a,i,o="#ffd23f",s=15,n=900)=>e.bit(t,a,{text:i,color:o,size:s,ms:n,to:[[0,-8,1],[0,-10,1],[0,-14,0]]}),Km=e=>[e.x,e.y-e.high-14*e.world.unit],ic=(e,t,a,i=1,o=["#fffff\
f","#e4d3ff","#b496f5"])=>{e.world.sounds.effect("pop",{x:t});for(let s=0;s<22;s++)e.bit(t+wa(-9,9)*e.u*i,a+wa(-9,9)*e.u*i,{color:Z(o),size:wa(4,9)*e.u,ms:wa(420,800),to:[[wa(-20,20)*
e.u*i,wa(-22,8)*e.u*i,0]]})},Ji=(e,t,a,i=a.cell)=>{let o=e.prop(t,-999,-999,"",{cell:i}),s={x:-999,y:-999,turn:0,flip:!1,over:!1,size:1,by:a,pic:t,k:i,el:o.el,away:n=>(s.gone=!0,o.
away(n))};return e.tick(()=>s.gone?!1:(s.follow?.(),s.by&&vi(o.el,s.by),o.el.style.transformOrigin="50% 100%",o.el.style.transform=`translate(${zt(s.x-t.w*i/2)}px,${zt(s.y-t.h*i)}p\
x) rotate(${s.turn}rad) scale(${s.flip?-s.size:s.size},${s.size})${s.over?" translateY(-100%) scaleY(-1)":""}`,!0)),s},Au=(e,t)=>{let[a,i,o,s]=[e.W,e.H,0,0];for(let n of t)n.forEach(
(r,h)=>{if(!r)return;let c=h%e.W,l=Math.floor(h/e.W);[a,i,o,s]=[Math.min(a,c),Math.min(i,l),Math.max(o,c),Math.max(s,l)]});return[a,i,o-a+1,s-i+1]},Su=(e,t)=>{let a=t.pack,{id:i,without:o}=a.
rider,s=a.dress(t.wears,t.colour),n={...s,shadow:!1},r=a.states.idle[0],h=a.draw(r,0,n),c=a.draw(r,0,{...n,[o]:1}),[l,k,f,u]=Au(a,[h.map((x,j)=>x!==c[j]&&(x||c[j]))]),[d,w,p,m]=Au(
a,[0,2,4].flatMap(x=>[a.draw(i,x,{...n,fly:1}),a.draw(i,x,{...n,open:1,eye:"mad"})])),y=x=>a.draw(i,Math.floor(I()/60),{...n,...x}).filter((j,M)=>{let C=M%a.W,S=Math.floor(M/a.W);return C>=
d&&C<d+p&&S>=w&&S<w+m}),g=()=>[t.x+ua(t)*(l+f/2-a.feet.x)*t.cell,t.y-(a.feet.y-k-u)*t.cell],b=Ji(e,{w:p,h:m,px:y({})},t),v=a.faces||1;Object.assign(b,{dir:t.dir,fly:0,eye:"open",open:0}),
[b.x,b.y]=g();let _=x=>{t.player.dress=x?{...a.dress(t.wears,t.colour),[o]:1}:a.dress(t.wears,t.colour),t.player.redraw=!0};_(!0),e.risks.push(()=>_(!1));let O="";return e.tick(()=>{
if(b.gone)return!1;b.flip=b.dir!==v;let x=[b.fly&&Math.floor(I()/60),b.eye,b.open].join();return x!==O&&(O=x,re(b.el,p,m,y({fly:b.fly,eye:b.eye,open:b.open}))),!0}),b.to=async(x,j=500,M=14)=>{
j>250&&e.sound("flap",{x:b.x,loud:.5});let C=typeof x=="function"?x:()=>x,[S,F]=[b.x,b.y];b.fly=1,Math.abs(C()[0]-S)>4&&(b.dir=C()[0]<S?-1:1),await e.carry(j,H=>{let[B,W]=C(),R=Q(H);
b.x=N(S,B,R),b.y=N(F,W,R)-M*e.u*q(H)})},b.tweet=(x="TWEET!")=>{b.open=1,e.sound(x==="♪"?"song":"alarm",{x:b.x,by:t}),x==="Mine!"?e.says({get x(){return b.x},get y(){return b.y-m*
t.cell}},x,1100):Nu(e,b.x,b.y-m*t.cell-6*e.u,x),e.wait(420).then(()=>b.open=0)},b.back=async()=>{b.eye="open",await b.to(g,700,22),_(!1),b.away(0)},b},Ru=async(e,t,a,i)=>{let[o,s]=a();
t.dir=i,t.eye="mad",await t.to([o-i*16*e.u,s-8*e.u],200,0),t.dir=i,await t.to(a,110,0),e.world.sounds.effect("knock",{x:o}),e.burst(o+i*5*e.u,s-6*e.u,["#ffd23f","#ffffff"],7,16*e.u,
2*e.u)},Bu=e=>{let t=e.wears;(!wn(e)||!fh(e))&&(t=Z(Oo(e)));let a=pn(e,t);return{on:t,bare:a,hat:ks(e,t,a),wear:i=>e.costume(i===e.wears?void 0:i)}},ys=(e,t)=>[e.x+ua(e)*t.dx*e.cell,
e.y-t.dy*e.cell],Vm=Je({o:"#5a2410",a:"#ff9a3d",b:"#e8702a",c:"#ffc27a"},".....oooo","..oooaaab","ooaacabab","oaaaababb",".oobaaabb","...oooooo"),Qm=["#ffe168","#ff9a3d","#ffffff",
"#c39bff"],ju={tiny:async(e,t)=>{e.sound("slide",{x:t.x});for(let a of[.7,1.1,.5,.8,.36])t.size=a,await t.wait(90);return t.act("scared",{rate:1.4}).then(()=>t.size<1&&t.loop(t.pick(
"scared"))),async()=>{e.sound("whistle",{x:t.x});for(let a of[.6,.45,.85,.7,1.15,1])t.size=a,await t.wait(80)}},float:async(e,t)=>{let a=t.y;t.air=!0,t.on="",t.loop(t.pick("scared")),
e.sound("ufo",{x:t.x});let i=0,o=!0;t.over(900,n=>i=Q(n));let s=I();return t.every(()=>(o&&(t.y=a-i*(46+5*Math.sin((I()-s)/330))*e.u),!o)),await t.wait(900),async()=>{o=!1,await t.
fall(0,0)}},carrot:async(e,t)=>{let a=Ji(e,Vm,t,e.u*1.15);return a.follow=()=>{let[i,o]=Oe(t);a.flip=t.dir>0,a.x=i+t.dir*5*e.u,a.y=o},a.size=0,e.sound("boing",{x:t.x}),await t.over(
260,i=>a.size=1.5*q(i*.7)),a.size=1.2,t.act("scared",{rate:1.4}).then(()=>t.loop(t.pick("thinking"))),async()=>a.away(0)}},Tu={peck:{lead:e=>!!e.pack.pranks?.peck&&!!e.pack.rider,mood:-1,
play:async(e,t)=>{let a=e.pet,i=e.u,[o]=e.invite(!0,t);if(!o)return;let[s,n]=a.range(),r=t.x<a.x?-1:1,h=Wo(a,t,1.3),c=A(a.x,s+(r<0?h:0),Math.max(s,n-(r>0?h:0)));de(e,c-a.half-(r<0?
t.half*2:0),c+a.half+(r>0?t.half*2:0));let l=o.do(async y=>{await Be(y,e,A(c+r*h,...y.range()),"walk"),je(y,c),await y.act("hello",{rate:1.3}),y.loop(y.pick("quiet"))});await e.walk(
c),je(a,t.x),a.loop("idle"in a.pack.anims?"idle":a.idle()),await e._(l);let k=Su(e,a),f=()=>[t.x-Math.sign(t.x-k.x||1)*t.half*.5,t.y-t.high*.8];k.eye="mad",await k.to([k.x,k.y-16*i],
350,0),await k.to([t.x-r*(t.half+12*i),t.y-t.high*.95],420,6),k.dir=r,k.tweet(),await e.wait(900),k.tweet(),await e.wait(700),e.eyes=()=>t.x,e.react("notice"),await Ru(e,k,f,r),o.do(
y=>y.loop(y.pick("scared"))),await Ru(e,k,f,r);let u=!0,d=o.do(async y=>{let g=r;for(let b=0;b<3;b++){let[v,_]=y.range(),O=g>0?_:v;b&&await y.jump(y.ground,A(y.x+g*70*i,v,_),{high:34*
i}),(a.x-y.x)*g>0&&(await y.stride(a.x-g*Wo(a,y,1.25),Wu(y)),await y.jump(y.ground,A(a.x+g*Wo(a,y,1.25),v,_),{high:a.high+16*i})),await y.stride(O,Wu(y)),g=-g}je(y,a.x),y.loop(y.pick(
"scared"))},22e3);d.then(()=>u=!1),k.fly=1;let w=I()+300,p=()=>[t.x-t.dir*(t.half*.6+7*i),t.y-t.high*.95];e.tick(()=>{if(!u)return!1;let[y,g]=p(),b=.16;return k.dir=t.x<k.x?-1:1,k.
x+=(y-k.x)*b,k.y+=(g+Math.sin(I()/70)*4*i-k.y)*b,I()>w&&Math.abs(y-k.x)<26*i&&(w=I()+620,e.world.sounds.effect("knock",{x:k.x}),e.burst(k.x+k.dir*8*i,k.y-4*i,["#ffd23f","#ffffff"],
6,16*i,2*i),Math.random()<.3&&k.tweet()),!0}),e.shotWhile(()=>u&&!t.air&&Math.abs(t.x-k.x)<t.half+22*i,[t],k),e.passes=!0,await e._(d),e.passes=!1,e.react("laugh");let m=Xm(t);await k.
to(m,420,12),k.follow=()=>[k.x,k.y]=m(),k.fly=0,k.eye="happy";for(let y=0;y<3;y++)k.tweet("♪"),await e.wait(520);e.says(a,"?",1300);for(let y of[-1,1])a.dir=y,a.loop(a.pick("quie\
t")),await e.wait(480);je(a,t.x),e.says(a,"!",1e3),await e.wait(650),await e.walk(t.x-Math.sign(t.x-a.x)*Wo(a,t,1.02),"run"),je(a,t.x),o.do(y=>(je(y,a.x),y.loop(y.pick("quiet")))),
a.act("tap",{rate:1.2}),await e.wait(900),e.says(a,"Sorry!",1400),await e.wait(900),k.follow=null,await k.back(),a.loop(a.idle()),await e._(o.do(y=>y.act("tap",{rate:1.3})))}},nest:{
lead:e=>!!e.pack.pranks?.nest&&!!e.pack.rider,with:e=>!!Oo(e).length,mood:-1,play:async(e,t)=>{let a=e.pet,i=e.u,[o]=e.invite(!0,t),{on:s,bare:n,hat:r,wear:h}=Bu(t);if(!o||!r)return;
let c=Wo(a,t)+Math.max(r.w,20)*t.cell+40*i,[l,k]=ac(a,t,c),f=k+l*(a.half+14*i+r.w*t.cell/2);de(e,Math.min(k-l*a.half,k+l*(c+t.half)),Math.max(k-l*a.half,k+l*(c+t.half)));let u=!1,d=o.
do(async M=>{await Be(M,e,A(k+l*c,...M.range()),"walk"),s!==M.wears&&M.costume(s),je(M,k),await M.act("done",{rate:1.3}),M.loop(M.idle())});await e.walk(k),je(a,f),a.loop("idle"in a.
pack.anims?"idle":a.idle()),await e._(d),await e.wait(300);let w=Su(e,a),p=()=>{let[M,C]=ys(t,r);return[M,C-r.h*t.cell]};await w.to(p,900,22),w.eye="happy",await e.wait(350);let m=Ji(
e,r,t);m.flip=ua(t)<0,[m.x,m.y]=ys(t,r),t.costume(n),u=!0;let y=()=>{m.x=w.x,m.y=w.y+r.h*t.cell};m.follow=y,e.eyes=()=>m.x,e.react("notice"),await w.to([w.x+3*i,w.y-22*i],520,0),o.
do(M=>M.act("scared",{rate:1.3}));let g=e.ground.y;await w.to([f,g-r.h*t.cell-20*i],900,6),m.follow=null,m.by=a,e.sound("whoosh",{x:f,loud:.5}),await e.carry(240,M=>{m.turn=Math.PI*
M,m.y=N(g-20*i,g,M)-(M<1?r.h*t.cell*q(M):0)}),m.turn=0,m.over=!0,m.y=g,e.world.sounds.effect("thump",{x:f,loud:.4}),m.el.before(w.el);let b=[f,g-Math.max(3,r.h-9)*t.cell],v=[f,b[1]-
7*i];await w.to([f,g-(r.h+5)*t.cell],300,8),await w.to(b,260,0),w.fly=0,e.shot([a,t],m,w);for(let M=0;M<3;M++)w.tweet("♪"),await e.wait(480);let _=f+l*(r.w/2*t.cell+t.half+4*i);for(let M=0;M<
2;M++){let C=o.do(async F=>{await F.walk(A(_,...F.range())),je(F,f),F.loop(F.pick("quiet"))});await e._(C),await e.wait(300),w.eye="mad",w.dir=l,await w.to(v,120,0),w.fly=0,w.tweet(
"Mine!");let S=o.do(async F=>{let H=F.x;F.loop(F.pick("scared")),await F.over(260,B=>F.x=A(H+l*34*i*Q(B),...F.range()))});await e._(S),await e.wait(500),await w.to(b,160,0),w.fly=0,
w.eye=M?"shut":"happy",await e.wait(400)}e.react("laugh"),await e._(o.do(M=>ec(M))),e.endShot(),await e.walk(f-l*(r.w/2*t.cell+a.half*1.05)),je(a,f),await e._(a.act("tap",{rate:1.3})),
w.eye="open",w.fly=1,await w.back();let O=a.x;await e._(o.do(M=>M.walk(A(_,...M.range())))),je(t,O);let[x,j]=[m.x,m.y];m.by=t,m.over=!1,m.turn=0,await e.carry(420,M=>{let[C,S]=ys(t,
r);m.x=N(x,C,M),m.y=N(j,S,M)-16*i*q(M),m.turn=Math.PI*(1-M)}),m.away(0),e.sound("pop",{x:t.x}),u&&h(s);for(let M=0;M<4;M++)e.bit(t.x+wa(-4,4)*i,t.y-t.high,{color:Z(["#ffd23f","#fff\
0b0"]),size:2.5*i,delay:M*160,ms:1500,to:[[9*i,14*i,1],[-7*i,28*i,1],[5*i,44*i,0]]});await e._(o.do(M=>M.act("tap",{rate:1.3}))),a.loop(a.idle())}},spell:{lead:e=>!!e.pack.pranks?.
spell&&!!e.pack.spell,mood:1,play:async(e,t,a=Z(Object.keys(ju)))=>{let i=e.pet,o=e.u,s=i.pack.spell,[n]=e.invite(!0,t),r=Z(t.pack.foods.filter(M=>Ui("foods",M,t.own))),h=t.pack.thing(
r.id);if(!n)return;let c=Wo(i,t)+62*o,[l,k]=ac(i,t,c,s.side);de(e,Math.min(k-l*i.half,k+l*(c+t.half)),Math.max(k-l*i.half,k+l*(c+t.half)));let f=n.do(async M=>{await Be(M,e,A(k+l*c,
...M.range()),"walk"),je(M,k),M.loop(M.pick("quiet"))});await e.walk(k),je(i,k+l),i.loop(i.pick("quiet")),await e._(f);let u=Ji(e,h,t,o),[d,w]=[t.x,t.y-t.high-12*o],p=e.box(d-17*o,
w-28*o,34*o,32*o,"background:#fff;border-radius:50%;box-shadow:0 0 0 2px #241822"),m=[[6,5],[3,9]].map(([M,C])=>e.box(d-10*o,w+C*o-3*o,M*o,M*o,"background:#fff;border-radius:50%;bo\
x-shadow:0 0 0 2px #241822"));p.el.after(u.el),u.by=null,u.x=d,u.y=w-12*o+h.h/2*o,e.sound("pop",{x:t.x,loud:.5}),await e.wait(1700),await e._(i.act("hello",{rate:1.4}));for(let M of[
p,u,...m])M.away(200);let y=async()=>{let M=e.play(s.play);await e.wait(s.f/i.pack.fps(s.play)*1e3-180),e.sound("magic"),await e.wait(180);let[C,S]=[i.x+i.dir*s.at[0]*i.cell,i.y-s.
at[1]*i.cell],F=[t.x,t.y-t.high*.55];for(let H=0;H<26;H++){let B=wa(-7,7)*o;e.bit(C,S,{color:Z(Qm),size:wa(2,4.5)*o,delay:H*14,ms:520,to:[[(F[0]-C)*.35,(F[1]-S)*.3-16*o+B,1],[(F[0]-
C)*.7,(F[1]-S)*.7-12*o-B,1],[F[0]-C,F[1]-S,1]]})}return await e.wait(560),{done:M}},g=null,b=!1,v=await y();ic(e,t.x,t.y-t.high*.5,1.3);let _=n.do(async M=>{M.loop(M.pick("scared")),
g=await ju[a](e,M),await Xt(M,()=>b,16e3),ic(e,M.x,M.y-t.high*.5,1.3),await g(),M.loop(M.pick("quiet"))},24e3);await e._(v.done),i.loop(i.pick("scared")),e.eyes=()=>t.x,e.react("ou\
ch"),e.sound("sting"),e.says(i,"Oops!",1300),e.wait(900).then(()=>e.shot([i,t])),await e.wait(2600),i.loop(i.pick("thinking")),await e.wait(1300),v=await y(),e.endShot(),b=!0,await e.
_(_);let O=t.x+t.dir*t.apart(r.id,r.eat),x=Ji(e,h,t,o);x.x=O,ic(e,O,e.ground.y-78*o,.8),await e.carry(430,M=>x.y=e.ground.y-70*o*(1-M*M)),e.world.sounds.effect("thump",{x:O,loud:.4}),
await e.carry(200,M=>x.y=e.ground.y-7*o*q(M)),await e._(v.done);let j=n.do(async M=>{await M.wait(350),e.wait(60).then(()=>x.away(0));let C=await M.grab(r.id,r.eat);await M.play(r.
eat,{item:r.id,skip:C||r.skip,rate:1.2}),await M.act("thanks")},16e3);i.loop(i.pick("quiet")),await e.wait(900),await e._(i.act("done")),e.react("laugh"),i.loop(i.pick("quiet")),await e.
_(j)}},setfree:{lead:e=>!!e.pack.pranks?.setfree&&!!e.pack.foods.some(t=>t.id==="fish"),with:e=>!!e.pack.fishes,mood:1,play:async(e,t)=>{let a=e.pet,i=e.u,o=t.pack.fishes,[s]=e.invite(
!0,t),[n,r]=t.range();if(!s)return;let h=t.pack.turn!=="dir",c=h&&t.x>(n+r)/2?-1:1,l=Math.sign(o.at)*(h?c:1),k=Math.abs(o.at)*i,f=k+a.half*2+60*i,u=A(l>0?Math.min(t.x,r-f):Math.max(
t.x,n+f),n,r);de(e,Math.min(u-l*t.half,u+l*f),Math.max(u-l*t.half,u+l*f));let d=!1,w=!1,p=s.do(async M=>{await Be(M,e,u,"walk"),M.dir=c;for(let C of o.first)await M.play(C,{on:!!M.
pack.chains?.[C]});d=!0,M.loop(M.pick("catch")),await Xt(M,()=>w,14e3),await M.act("robbed"),je(M,a.x),M.loop(M.pick("quiet"))},4e4);if(await e._(a.walk(A(u+l*(k+58*i),...a.range()))),
a.dir=-l,a.loop(a.pick("quiet")),await e._(Xt(a,()=>d||!s.here,26e3)),!d)return;await e.wait(500),a.loop(a.pick("scared")),e.says(a,"Oh no!",1200),await e.wait(1200);let m=t.pack.thing(
o.item),y=[u+l*k,e.ground.y];await e.walk(u+l*(k+a.half*1.15)),a.dir=-l,a.pack.hands&&(a.pack.hands.items.nothing??=()=>{});let g=e.play(a.pick("take"),{item:"nothing"});await e.wait(
Eu(a,a.pick("take"))*340);let b=Ji(e,m,a,i);b.follow=()=>{let[M,C]=Oe(a);b.x=M+a.dir*3*i,b.y=C+m.h/2*i+Math.sin(I()/60)*i},w=!0,await e._(g),a.loop(a.pick("quiet")),await e.wait(700),
b.follow=null;let[v,_]=[b.x,b.y];await e.carry(620,M=>{b.x=N(v,y[0],M),b.y=N(_,y[1]+2*i,M)-34*i*q(M),b.turn=-l*M*2.6}),b.el.style.visibility="hidden";let O=o.item==="fish"?void 0:[
"#ff9a3d","#ffe168","#f0503c"];e.sound(O?"fire":"splash",{x:y[0]}),O?e.burst(...y,O,16,30*i,2*i):Ma(e,...y,16,30),await e.wait(420),e.sound("twinkle",{x:y[0]}),b.el.style.visibility=
"",e.bit(y[0],y[1]-34*i,{text:"♥",color:"#ff6f91",size:20,ms:1300,to:[[0,-12*i,1],[0,-20*i,0]]}),e.shot([a,t],b),await e.carry(760,M=>{b.x=y[0]+l*6*i*(M-.5),b.y=y[1]+2*i-30*i*q(M),
b.turn=-l*N(-1.4,1.4,M)}),e.endShot(),b.away(0),e.sound(O?"crackle":"drip",{x:y[0]}),O?e.burst(...y,O,10,22*i,2*i):Ma(e,...y,10,22),e.react("gotcha",{most:1}),await e._(a.act("tick\
le",{rate:1.3})),await e._(p),await e.walk(u+l*(t.half+a.lays+14*i)),je(a,t.x),await e._(a.play("give",{item:"shell"}));let x=Ji(e,a.pack.thing("shell"),a,i);x.x=a.x+a.dir*a.laid("\
shell"),x.y=e.ground.y,a.loop(a.pick("quiet"));let j=ss(t.pack,a.pack,"shell");await e._(s.do(async M=>{je(M,x.x),await M.walk(x.x-M.dir*M.apart("gift")),je(M,x.x),j&&(x.away(0),await M.
play(M.pick("take"),{item:j}),M.item=j,M.loop(M.pack.moves.carry.id,{item:j,rate:.01}),await M.wait(500),Nu(e,...Km(M),"♥","#ff6f91",22,1200),await M.wait(900),M.item=null),await M.
act("thanks")},16e3)),await e._(a.act("done"))}},morning:{lead:e=>!!e.pack.pranks?.morning&&Cu(e,"shout"),several:!0,mood:-1,play:async(e,t)=>{let a=e.pet;await e.gather(t),e.shade(
.42),t.forEach((s,n)=>s.do(async r=>{je(r,a.x),await r.wait(200+n*260),r.loop(r.pick("asleep"))})),await e.wait(500),a.loop(a.pick("asleep")),e.sound("cricket",{loud:.4}),await e.wait(
2600),e.shade(0),e.sound("bell",{loud:.5}),await e.wait(700),await e._(a.act("waking",{rate:1.2})),je(a,t[0].pet.x),await e._(a.act("done",{rate:1.2})),a.loop(a.pick("quiet")),e.says(
a,"Good morning…",1300),await e.wait(1300);let i=a.pick("shout"),o=e.play(i);await e.wait(Eu(a,i)*260),e.quake(.8),e.shot([a]),e.wait(700).then(()=>e.endShot()),e.shake(7),await e.
all(t.map(s=>s.do(async n=>{await n.fall(0,-wa(560,700)),n.loop(n.pick("scared"))}))),await e._(o),a.loop(a.pick("quiet")),await e.wait(500);for(let s of t)s.do(n=>{je(n,a.x),n.loop(
n.pick("quiet"))}),await e.wait(180);e.sound("sting"),await e.wait(700),e.says(a,"…is it early?",1500),await e.wait(600),e.sound("cricket"),await e.wait(900),a.loop(a.pick("aslee\
p")),await e.wait(900),await e.all(t.map(s=>s.do(n=>ec(n)))),await e.wait(900),await e._(a.act("waking",{rate:1.4}))}},hatjet:{lead:e=>!!e.pack.pranks?.hatjet,with:e=>!!Oo(e).length,
mood:-1,play:async(e,t)=>{let a=e.pet,i=e.u,[o]=e.invite(!0,t),{on:s,bare:n,hat:r,wear:h}=Bu(t);if(!o||!r)return;let c=Wo(a,t,1.25),[l,k]=ac(a,t,c);de(e,Math.min(k-l*a.half,k+l*(c+
t.half)),Math.max(k-l*a.half,k+l*(c+t.half)));let f=o.do(async M=>{await Be(M,e,A(k+l*c,...M.range()),"walk"),s!==M.wears&&M.costume(s),je(M,k),await M.act("done",{rate:1.3}),M.loop(
M.idle())});await e.walk(k),je(a,k+l),a.loop(a.pick("quiet")),await e._(f);let u=yn(e,a);e.play("spout"),await e.wait(15/a.pack.fps("spout")*1e3|0);let d=[u.middle(),u.foot()-10*i],
w=ys(t,r);e.world.sounds.effect("splash",{x:a.x});for(let M=0;M<46;M++)e.bit(...d,{color:Z(["#8fd8ff","#5bb6f2","#d8f3ff"]),size:wa(2,4)*i,delay:M*12,ms:420,to:[[(w[0]-d[0])*.35,-20*
i+wa(-3,3)*i,1],[(w[0]-d[0])*.75,-14*i+wa(-3,3)*i,1],[w[0]-d[0]+wa(-4,4)*i,w[1]-d[1]-r.h/2*t.cell,.9]]});await e.wait(420);let p=Ji(e,r,t);p.flip=ua(t)<0,[p.x,p.y]=w,t.costume(n),Ma(
e,w[0],w[1],16,26),o.do(async M=>{M.loop(M.pick("scared"))}),e.eyes=()=>p.x,e.react("ouch"),p.by=a,u.blow(),e.carry(900,M=>u.level=.7+.3*Q(M));let m=I(),y=()=>[u.middle()+Math.sin(
(I()-m)/300)*i,u.top()+3*i];await e.carry(900,M=>{let[C,S]=y();p.x=N(w[0],C,Q(M)),p.y=N(w[1],S,Q(M))-34*i*q(M),p.turn=-l*Math.PI*2*Q(M)}),p.follow=()=>{let M=(I()-m)/1e3;[p.x,p.y]=
y(),p.turn=Math.sin(M*5)*.16},e.shot([a,t],p),e.every(420,()=>u.level>.5&&un(e,a)),await e.wait(1300),e.react("laugh"),await e._(o.do(async M=>{for(let C=0;C<2;C++){let S=M.y;M.air=
!0,M.loop(M.pick("leap")),await M.over(620,F=>M.y=S-38*i*q(F)),M.land(e.ground,M.x),await M.wait(260)}await ec(M),M.loop(M.pick("quiet"))},14e3)),await e.wait(300),e.endShot(),p.follow=
null;let g=dh(a),b=()=>[a.x+ua(a)*g.x*a.cell,a.y-g.y*a.cell],[v,_,O]=[p.x,p.y,p.turn];e.carry(700,M=>u.level=1-Q(M)),e.sound("slide"),await e.carry(760,M=>{let[C,S]=b();p.x=N(v,C,M),
p.y=N(_,S,M*M),p.turn=O*(1-M)}),a.loop(a.pick("quiet")),p.follow=()=>[p.x,p.y]=b(),await e._(a.act("done",{rate:1.2})),a.loop(a.pick("quiet")),await e.wait(500),p.follow=null,e.sound(
"whoosh",{loud:.5});let[x,j]=[p.x,p.y];p.by=t,await e.carry(520,M=>{let[C,S]=ys(t,r);p.x=N(x,C,M),p.y=N(j,S,M)-24*i*q(M),p.turn=l*Math.PI*2*M}),p.away(0),h(s),e.sound("pop",{x:t.x}),
e.burst(...ys(t,r),["#8fd8ff","#d8f3ff"],8,14*i,2*i),u.away(),await e._(o.do(M=>M.act("tap",{rate:1.3}))),await e._(a.act("tickle",{rate:1.2}))}}},Xm=e=>{let t=dh(e);return()=>[e.x+
ua(e)*t.x*e.cell,e.y-Math.min(e.high,Math.max(t.y*e.cell,e.high*.72))]};var Eo=(e,t)=>{e.dir=t.x<e.x?-1:1},Iu=e=>[e.x+e.dir*2*e.cell,e.y-(e.pack.mouth?.[1]??14)*e.cell],oc=e=>(e.pack.body.h-(e.pack.body.over||0))*e.cell,Mn=(e,t,a,i=2e3)=>{t.say(a,null,
i),e.voice(t)},Yu=async(e,t,a)=>{let[i,o]=Iu(a),s=t.x,n=t.y;Eo(t,a),t.air=!0,t.on="",t.loop(t.pick("leap")),e.wait(160).then(()=>e.shot([a,t])),await t.over(620,r=>{r>.62&&e.endShot(),
t.x=N(s,i,r),t.y=N(n,o+t.pack.body.h*.1*a.cell,r)-26*e.u*q(r),t.size=1-.85*Q(Math.max(0,r*1.6-.6))}),t.gone=!0,e.sound("gulp",{x:i})},Du=async(e,t,a,i)=>{let[o,s]=Iu(a),n=A(a.x+i*(a.
half+t.half+18*e.u),...t.range(e.ground));t.gone=!1,t.dir=i,t.x=o,t.y=s,t.size=.15,t.loop(t.pick("leap")),e.sound("pop",{x:o}),await t.over(680,r=>{t.x=N(o,n,r),t.y=N(s,e.ground.y,
r*r)-24*e.u*q(r),t.size=.15+.85*Q(Math.min(1,r*1.5))}),t.size=1,t.land(e.ground,n)},Zm=["It has a cellar.","There is a second kitchen.","I took the wrong stairs.","He has a piano i\
n there.","I counted nine doors."],Gu={housecall:{lead:e=>!!e.pack.pranks?.housecall,play:async(e,t)=>{let a=e.pet,[i]=e.invite(!0,t);if(!i)return;await e.gather([i],14),Eo(a,t);let o=!1,
s=!1,n=a.dir,r=i.do(async h=>{Eo(h,a),await h.act("hello"),e.sound("knock",{x:a.x}),await h.wait(700),await Yu(e,h,a),o=!0,await h.every(()=>s),await Du(e,h,a,n),Eo(h,a),Mn(e,h,Z(Zm)),
await h.act("done")},24e3);if(await e.wait(900),Mn(e,a,"It is open. Mind the step."),await e._(Xt(a,()=>o||!i.here,9e3)),!!o){a.loop(a.pick("party")),e.shake(3);for(let h=0;h<6;h++)
e.bit(a.x+(h%2?9:-9)*e.u,a.y-oc(a)*.7,{text:"♪",color:["#ffd45e","#ff9ec4","#a6e2ff"][h%3],size:9*e.u,delay:h*420,ms:1100,to:[[(h%2?12:-12)*e.u,-24*e.u,0]]});e.react("notice"),await e.
wait(3e3),s=!0,a.loop(a.idle()),await e._(r),e.world.together.bond(a,t,1),await e._(a.act("tap"))}}}},Hu={passenger:{for:["nook:train","nook:lighthouse"],by:e=>(e.pack.heavy||0)<1,
nice:!0,play:async(e,t,a)=>{let i=e.pet,o=t.pet,s=!1,n=!1,r=t.do(async h=>{Math.abs(h.x-i.x)>i.half+h.half+30*e.u&&await h.walk(A(i.x+Math.sign(h.x-i.x)*(i.half+h.half+12*e.u),...h.
range()),"run"),await _e(h,i.x,i.y-oc(i),34*e.u),e.sound("thump",{x:i.x}),h.dir=i.dir,h.loop(h.pick("party")),s=!0,e.rides=()=>{n||(h.x=i.x,h.y=i.y-oc(i),h.dir=i.dir)},await h.every(
()=>(e.rides(),n)),await _e(h,A(i.x-i.dir*(i.half+h.half+8*e.u),...h.range(e.ground)),e.ground.y,18*e.u,520),h.land(e.ground,h.x),await h.act("meet")},34e3);await e._(Xt(i,()=>s||!t.
here,9e3)),await(typeof a=="function"?a(e):e.play(a)),n=!0,await e._(r),Eo(i,o),s&&Mn(e,i,"That was two tickets."),await e.wait(2200)}},lodger:{for:["nook:rooms","nook:narnia"],by:e=>(e.
pack.heavy||0)<1,nice:!0,play:async(e,t,a)=>{let i=e.pet,o=t.pet,s=Math.sign(o.x-i.x)||1,n=e.play(a),r=!1,h=!1,c=t.do(async l=>{await l.wait(2200),await l.walk(A(i.x+s*(i.half+l.half+
14*e.u),...l.range()),"run"),Eo(l,i),await l.act("thinking",{rate:1.5}),await Yu(e,l,i),r=!0,await l.every(()=>h),await Du(e,l,i,-s),Mn(e,l,"That was not the bathroom.",2400),await l.
act("done")},3e4);await n,await e._(Xt(i,()=>r||!t.here,9e3)),r&&(await e.play(i.pick("scared")),Mn(e,i,"There is somebody in here.",2200),await e.wait(2300),h=!0,await e._(c),e.react(
"laugh"),Eo(i,o),await e.play(i.pick("tap")))}}};var pe=["#a8661a","#f2b632","#ffe48a"],Jm="#2a1a22",pa=["#8f1d33","#c8283f","#ec5b62"],Ao=["#3d2470","#5e3aa3","#8560cf"],vh=["#bcae9c","#fbf4e4","#ffffff"],_h=e=>!e.suits||e.suits(
["court"]),ki=e=>t=>t.pack.id===e&&_h(t),bs=(e,t,a)=>{let i=Array(e*t).fill(null),o=(l,k)=>l>=0&&k>=0&&l<e&&k<t,s=(l,k,f=Jm)=>{let u=[];for(let d=-1;d<=t;d++)for(let w=-1;w<=e;w++)
l(w,d)&&u.push([w,d]);if(f)for(let[d,w]of u)for(let[p,m]of[[1,0],[-1,0],[0,1],[0,-1]])o(d+p,w+m)&&!l(d+p,w+m)&&(i[(w+m)*e+d+p]=f);for(let[d,w]of u)o(d,w)&&(i[w*e+d]=typeof k=="stri\
ng"?k:k(d,w)||i[w*e+d])};return a({shape:s,box:(l,k,f,u,d,w)=>s((p,m)=>p>=l&&m>=k&&p<l+f&&m<k+u,sc(d,l,k,f,u),w),soft:(l,k,f,u,d,w)=>s((p,m)=>p>=l&&m>=k&&p<l+f&&m<k+u&&!((p===l||p===
l+f-1)&&(m===k||m===k+u-1)),sc(d,l,k,f,u),w),ball:(l,k,f,u,d,w)=>s((p,m)=>((p-l)/f)**2+((m-k)/u)**2<=1,(p,m)=>typeof d=="string"?d:d[(p-l)/f+(m-k)/u>.75?0:(p-l)/f+(m-k)/u<-.8?2:1],
w),dot:(l,k,f,u=1,d=1)=>{for(let w=k;w<k+d;w++)for(let p=l;p<l+u;p++)o(p,w)&&(i[w*e+p]=f)}}),{w:e,h:t,px:i}},sc=(e,t,a,i,o)=>typeof e=="string"||typeof e=="function"?e:(s,n)=>n===a+
o-1||s===t+i-1?e[0]:n===a||s===t?e[2]:e[1],Pu=11,qm=bs(66,66,({shape:e,box:t,soft:a,ball:i,dot:o})=>{let s=(n,r,h)=>n>=12+h&&n<=53-h&&r>=18+h+Math.abs(n-32.5)**2/46&&r<58;e((n,r)=>s(
n,r,0),(n,r)=>n+r<44?pe[2]:n>50?pe[0]:pe[1]),e((n,r)=>s(n,r,4),(n,r)=>!s(n,r-2,4)||!s(n+1,r,5)?Ao[0]:Ao[1]);for(let n=27;n<52;n+=6)for(let r=20+(n/3%2?0:4);r<48;r+=8)o(r,n,Ao[2],2,
1),o(r,n+1,Ao[0],2,1);for(let n of[9,51])t(n,24,5,35,pe),t(n-1,32,7,2,pe,null),t(n-1,46,7,2,pe,null),i(n+2,20,3.4,3.4,pa),o(n+1,18,"#ffb3b8");i(32.5,17,4.4,3.4,pe),o(31,16,pa[1],3,
2),o(31,16,"#ffb3b8"),t(5,61,56,5,pe);for(let n=9;n<58;n+=6)o(n,63,pe[0],2,1);a(6,55,54,6,pa),o(9,56,pa[2],46,1);for(let n of[5,58])a(n,56,3,4,pe),o(n,60,pe[1],1,3),o(n+2,60,pe[1],
1,3)}),$u=(e,t=0)=>bs(21,58,({shape:a,box:i,ball:o,dot:s})=>{i(9,6,2,52,["#5a3a22","#8a5a34","#b98350"]);let n=c=>c>34?7-(c-34):7,r=c=>Math.round(Math.sin(t/5+c/9)*Math.min(1,(c-12)/
16));a((c,l)=>l>=12&&l<=40&&Math.abs(c-9.5-r(l))<=n(l)+.6,(c,l)=>{let k=c-9.5-r(l);return Math.abs(k)>n(l)-1.5?pe[1]:k<-3?e[2]:k>4?e[0]:e[1]});let h=r(22);for(let[c,l]of["#.#.#","#\
####","#####"].entries())[...l].forEach((k,f)=>k==="#"&&s(7+f+h,20+c*2,pe[c?1:2],1,2));i(1,9,18,2,pe),o(9.5,3.5,2.6,2.6,pe)}),Lu=(e,t)=>{let a=Math.ceil(e)*2+3,i=(a-1)/2;return bs(
a,a,({shape:o})=>o((s,n)=>Math.hypot(s-i,n-i)<=e,(s,n)=>{let r=Math.hypot(s-i,n-i),h=Math.atan2(n-i,s-i)/Math.PI/2;return(r/2.6-h+t+9)%1<.36?pe[1]:s-i+n-i<-e*.4?pa[2]:pa[1]}))},Fu=3,
t3=e=>({w:e,h:Fu,px:Array.from({length:e*Fu},(t,a)=>[a%8<4?pa[2]:pa[1],pa[1],pe[1]][Math.floor(a/e)])}),gs=({soft:e},t,a)=>e(t-6,a-2,13,2,["#8d93a8","#dfe5f0","#ffffff"]),Ku=[(e,t,a,i)=>{
gs(e,t,a);let o=[11,8,4][i];e.soft(t-5,a-6,o,4,["#a86a30","#e0a050","#f8cf86"]),e.soft(t-5,a-9,o-1,3,["#c98a3c","#f0b860","#ffe0a0"]);for(let s=t-3;s<t-6+o;s+=3)e.dot(s,a-8,"#a86a3\
0",1,1);i&&e.dot(t-6+o,a-6,"#9c2f4a",1,3)},(e,t,a,i)=>{gs(e,t,a);let o=[[0,-4],[-4,-4],[4,-4],[-2,-7],[2,-7],[0,-10]].slice(0,[6,4,2][i]);for(let[s,n]of o)e.ball(t+s,a+n,2.3,2.3,["\
#4d2a72","#7d4bb0","#b98ae0"]),e.dot(t+s-1,a+n-1,"#e0c8f8");i||(e.dot(t,a-14,"#6a4a2a",1,2),e.dot(t+1,a-14,"#58a848",3,2))},(e,t,a,i)=>{gs(e,t,a),e.ball(t,a-6,7,4.8,["#c25a18","#f0\
8a2c","#ffbe6a"]);for(let o of[-3,0,3])e.dot(t+o,a-9,"#c25a18",1,6);if(i&&e.shape((o,s)=>o>t+(i>1?-3:1)&&o<t+8&&s>a-12&&s<a-2&&Math.hypot((o-t)/7,(s-a+6)/4.8)<=1,"#ffd98a"),i)for(let[
o,s]of[[3,-7],[5,-5],[2,-4]])e.dot(t+o,a+s,"#c98a3c");i<2&&(e.dot(t-1,a-13,"#5a7a30",2,3),e.dot(t+1,a-13,"#5a7a30",2,1))},(e,t,a,i)=>{gs(e,t,a);let o=[12,8,4][i];e.shape((s,n)=>s>=
t-5&&s<t-5+o&&n<a-2&&n>=a-3-(s-t+7)*.6,sc(["#d9961e","#ffd04a","#fff0a8"],t-5,a-11,o,9));for(let[s,n,r]of[[-2,-4,2],[2,-6,2],[4,-4,1]])s<o-7&&e.dot(t+s,a+n,"#d9961e",r,r)},(e,t,a,i)=>{
gs(e,t,a);let o=[13,9,5][i];e.shape((s,n)=>s>=t-6&&s<t-6+o&&Math.hypot((s-t)/7,(n-a+3)/5.4)<=1&&n<a-2,(s,n)=>n<a-6?"#f2c078":"#c9843c");for(let s of[-3,0,3])s<o-7&&(e.dot(t+s,a-7,"\
#fff0c8",1,2),e.dot(t+s+1,a-6,"#fff0c8"));i&&e.dot(t-6+o-1,a-6,"#fff0c8",1,4)}],e3=(e,t,a,i)=>{e.soft(t-3,a-2,7,2,pe),e.box(t-1,a-10,3,8,vh),e.box(t,a-14+i%2,1,4-i%2,"#ffb03a","#f0\
702a"),e.dot(t,a-12,"#fff6c0",1,2)},nc=15,Da=17,rc=12,zu=(e,t,a,i)=>bs(e,nc+Da,o=>{for(let s of[6,e-10])o.box(s,Da+10,4,5,["#5a3a22","#8a5a34","#b98350"]);o.shape((s,n)=>s>=1&&s<e-
1&&n>=Da&&n<=Da+8+(Math.abs(s%10-4.5)<3.4?2:0),(s,n)=>n===Da?vh[2]:n>Da+6&&n<Da+9?pe[1]:s%10===9&&n>Da+2?vh[0]:vh[1]);for(let s of a)e3(o,s,Da,i+s%2);for(let{x:s,kind:n,left:r}of t)
r>2?gs(o,s,Da):Ku[n](o,s,Da,r)}),a3=e=>bs(e,rc,({box:t,soft:a,dot:i})=>{for(let o of[8,Math.round(e/2)-2,e-12])t(o,4,4,rc-4,["#5a3a22","#8a5a34","#b98350"]);a(1,1,e-2,4,pa);for(let o=6;o<
e-4;o+=8)i(o,3,pe[1],2,1)}),So=84,ms=So/2,Oh=25,Uu=(e,t,a,i,o)=>{let s=e.draw("bird",a,{...t,nobird:!1,fly:1,shadow:!1,open:o}),n=1e9,r=0;return s.forEach((h,c)=>{h&&c%e.W<n&&([n,r]=
[c%e.W,Math.floor(c/e.W)])}),bs(So,So,({shape:h,dot:c})=>{if(s.forEach((d,w)=>d&&c(w%e.W-n+ms,Math.floor(w/e.W)-r+ms,d)),i===void 0)return;let l=Math.cos(i*Math.PI/180),k=Math.sin(
i*Math.PI/180),f=(d,w)=>[-(d-ms+1)*l-(w-ms)*k,(d-ms+1)*k-(w-ms)*l],u=(d,w)=>h((p,m)=>d(...f(p,m)),(p,m)=>w(...f(p,m)));u((d,w)=>d>4&&d<=Oh&&Math.abs(w)<=Math.min(1.5,(Oh-d)*.6+.3),
(d,w)=>w>.3?"#ffffff":w<-.7?"#93a0bd":"#d5deec"),u((d,w)=>d>=-3.4&&d<3&&Math.abs(w)<1.2,()=>pa[1]),u((d,w)=>d>=2.6&&d<4.8&&Math.abs(w)<5,(d,w)=>w>1?pe[2]:pe[1]),u((d,w)=>Math.hypot(
d+5,w)<2,()=>pe[1])})},hc=(e,t,a,i,o)=>[a+e*Math.cos(o*Math.PI/180)*(Oh-2)*t,i-Math.sin(-o*Math.PI/180)*(Oh-2)*t],vn=class{constructor(t,a){Object.assign(this,{s:t,king:a,dir:a.dir,
x:a.x,y:a.y-a.high*.75,a:void 0,bob:0});let i=Uu(a.pack,a.player.dress,0);this.prop=t.prop(i,this.x,this.y,"",{of:a}),this.prop.el.style.transformOrigin="50% 50%",this.lone(!0),t.risks.
push(()=>this.lone(!1));let o="";t.tick(()=>{if(this.gone)return!1;let s=Math.floor(I()/1e3*24)%12,n=this.a===void 0?void 0:Math.round(this.a/3)*3,r=`${s} ${n} ${this.open}`,h=this.
prop.el;r!==o&&re(h,So,So,Uu(a.pack,a.player.dress,(o=r)&&s,n,this.open).px);let c=t.u,l=this.y+this.bob*1.5*c*Math.sin(I()/170);return h.style.transform=`translate(${Math.round(this.
x-So*c/2)}px,${Math.round(l-So*c/2)}px) scaleX(${-this.dir})`,!0})}lone(t){let{player:a}=this.king;a.dress={...a.dress,nobird:t},a.redraw=!0}fly(t,a,i,{high:o=0,a:s=this.a}={}){let n=this.
x,r=this.y,h=this.a??s;return this.s.carry(i,c=>{let l=Q(c);this.x=N(n,t,l),this.y=N(r,a,l)-o*this.s.u*q(l),s!==void 0&&(this.a=N(h,s,l))})}layer(t){this.prop.el.style.zIndex=this.
king.tier??2,this.king.root[t?"before":"after"](this.prop.el)}home(){this.gone=!0,this.lone(!1),this.prop.away(0)}},i3={lead:e=>ki("bruno")(e)&&(!e.world||e.world.pets.filter(_h).length>
2),several:!0,whole:!0,mood:3,play:async(e,t)=>{let a=e.pet,i=e.u,o=Na(e,t),s=da(e,t),n=It=>s.find(ki(It)),[r,h,c,l,k]=["brick","nook","nimbo","rollo","gus"].map(n),f=[a,r,h,c,l,k],
u=s.filter(It=>!f.includes(It)),d=(It,Ht,Qt)=>o(It,Zt=>Zt.play(Ht,Qt)),w=It=>It.loop(It.pick("quiet")),p=It=>o(It,async Ht=>(await Ht.act("homage"),w(Ht)));e.star=a;let{x0:m,x1:y}=e.
ground,g=[r,h,...u,c,l,k].filter(Boolean),b=[[a,a.half*2],...g.map(It=>[It,It.half*2.35+3*i]),["throne",74*i]],v=b.reduce((It,Ht)=>It+Ht[1],0),_=Math.min(1,(y-m-20*i)/v),O=a.x>(m+y)/
2?-1:1,x=new Map,j=(m+y)/2-O*v*_/2;for(let[It,Ht]of b)x.set(It,j+O*Ht*_/2),j+=O*Ht*_;let M=x.get(a)-O*a.half*_,C=x.get("throne"),S=C-O*24*i;await e.all(s.map(It=>o(It,async Ht=>{await(Ht.
key===e.pet.key?Ht.walk(x.get(Ht),"run"):Ht.jump(e.ground,x.get(Ht))),Ht.dir=Ht===a?O:-O,w(Ht)})));let H=h&&d(h,"decree",{rate:1.35}),B=[M-O*2*i,C+O*38*i].map((It,Ht)=>{let Qt=li(e,
$u([pa,Ao][Ht]),A(It,m+10*i,y-10*i),"pxm-back"),Zt=0;return e.every(130,()=>re(Qt.el,21,58,$u([pa,Ao][Ht],++Zt*1.3+Ht*4).px)),Qt}),W=li(e,qm,C,"pxm-back");e.sound("drumroll",{loud:.5}),
await e.wait(h?900:200),await Ue(e,B),await Ue(e,[W]);let R=Math.abs(S-M)/i,D=e.prop(t3(Math.round(R)),(M+S)/2,e.ground.y,"pxm-back"),P=7,L=It=>Math.sqrt(N(P**2,5,It)),X=li(e,Lu(P,
0),M,"pxm-back"),J=It=>D.el.style.clipPath=O>0?`inset(0 ${(1-It)*100}% 0 0)`:`inset(0 0 0 ${(1-It)*100}%)`,et=(It,Ht)=>e.carry(It,Qt=>{let Zt=Ht?1-Q(Qt):Q(Qt),dt=L(Zt),Kt=Lu(dt,-O*
Zt*R/(2*Math.PI*5)%1);re(X.el,Kt.w,Kt.h,Kt.px),X.el.style.width=Kt.w*i+"px",X.x=N(M,S,Zt),X.el.style.transform=`translate(${Math.round(X.x-Kt.w*i/2)}px,${Math.round(e.ground.y-Kt.h*
i)}px)`,J(Zt)});J(0),await Ue(e,[X]),e.sound("rolling",{loud:.6}),await et(1500),await e._(H),h&&o(h,w);let E=e.music("royal",{loud:.6}),$t=new Set;e.tick(()=>{if($t.size===g.length)
return!1;for(let It of g)!$t.has(It)&&(It.x-a.x)*O<a.half+It.half+26*i&&($t.add(It),p(It));return!0}),await e.walk(C-O*44*i),a.dir=O,await e._(_e(a,C,e.ground.y-Pu*i,16*i,520)),e.sound(
"thump",{loud:.5}),await e.carry(260,It=>a.y=e.ground.y-(Pu-3*q(It))*i),a.dir=-O,e.set(a.pick("quiet")),E.stop(),await e._(a.act("homage")),e.set(a.pick("quiet")),k&&await o3(e,{king:a,
knight:k,tell:o,still:w,d:O,seat:C,line:g}),await s3(e,{king:a,guard:r,crier:h,guests:u,minstrel:c,jester:l,knight:k,line:g,tell:o,say:d,still:w,d:O}),e.sound("tada");for(let It of s)
e.world.count(It,"court");let Yt=s.map(It=>It.x);for(let It=0;It<4;It++)V(()=>e.open&&e.burst(N(Math.min(...Yt),Math.max(...Yt),(It+.5)/4),e.ground.y-70*i,[pe[1],pe[2],pa[1],Ao[2]],
14,34*i,2*i),It*260);await e.all(g.map(It=>o(It,async Ht=>(await Ht.act("done"),w(Ht)),7e3))),await e.jump(e.ground,C-O*52*i),e.sound("rolling",{loud:.5}),await et(1e3,!0),D.away(0),
await Ue(e,[X],!1),await Ue(e,[W,...B],!1)}},o3=async(e,{king:t,knight:a,tell:i,still:o,d:s,seat:n,line:r})=>{let h=e.u,c=n-s*64*h,l=a.x;await i(a,async y=>{await y.walk(c),y.dir=s,
await y.act("homage",{rate:1.6}),y.loop("kneel")});for(let y of r)y!==a&&i(y,g=>(Gt(g,c),o(g)));let k=new vn(e,t);k.dir=-s;let f=[t.x+s*14*h,t.y-14*h],u=(y,g,b)=>hc(s,h,y,g,b),d=[c+
s*3*h,e.ground.y-19*h],w=[c-s*9*h,e.ground.y-20*h];e.sound("flap",{loud:.5}),await k.fly(t.x+s*16*h,t.y-58*h,420),k.layer(!0),await k.fly(...f,420),k.a=84,e.sound("saber",{loud:.35}),
await e.wait(160),await k.fly(t.x+s*12*h,t.y-62*h,620,{a:84}),k.layer(!1),e.sound("drumroll",{loud:.5}),await k.fly(...u(d[0],d[1]-12*h,-36),760,{a:-36,high:8});let p=async([y,g])=>{
await k.fly(...u(y,g,-36),200,{a:-36}),e.sound("clink",{loud:.7,x:y});for(let[b,v]of[[-1,-.4],[-.3,-1],[.8,-.6]])e.bit(y,g-2*h,{color:"#fff0a0",size:2*h,ms:420,to:[[b*13*h,v*13*h,0]]});
await e.wait(420),await k.fly(...u(y,g-14*h,-30),240,{a:-30})};e.shot([t,a]),await p(d),await k.fly(...u(w[0],w[1]-14*h,-30),460,{a:-30,high:14}),await p(w),e.endShot(),k.fly(t.x-s*
4*h,t.y-62*h,700,{a:50,high:8}),e.sound("fanfare",{loud:.7});let m=i(a,async y=>(await y.play("knighted"),o(y)));await e.wait(700);for(let y of r)y!==a&&i(y,async g=>(await g.act("\
party",{rate:1.2}),o(g)),2600);await k.fly(t.x+s*12*h,t.y-62*h,320,{a:84}),k.layer(!0),await k.fly(...f,480,{a:84}),k.a=void 0,await k.fly(t.x+s*16*h,t.y-56*h,380),k.layer(!1),await k.
fly(t.x+s*9*h,t.y-34*h,380),k.home(),await e._(m),await i(a,async y=>(await y.walk(l),y.dir=-s,o(y)))},s3=async(e,{king:t,guard:a,crier:i,guests:o,minstrel:s,jester:n,knight:r,line:h,
tell:c,say:l,still:k,d:f})=>{let u=e.u,d=[i,...o,...s||n?[]:[r]].filter(Boolean),w=d.length?d:h.filter(W=>W!==a).slice(0,3),p=Math.min(...w.map(W=>W.x-W.half))-4*u,m=Math.max(...w.
map(W=>W.x+W.half))+4*u,y=Math.round((m-p)/u),g=A(Math.floor(y/19),2,9),b=y/g,v=[],_=[];for(let W=0;W<g;W++){let R=Math.round((W+.5)*b);g>4&&W%4===2?v.push(R):_.push({x:R,kind:_.length%
Ku.length,left:0})}let O=0,x=li(e,zu(y,_,v,0),(p+m)/2,"pxm-front"),j=()=>re(x.el,y,nc+Da,zu(y,_,v,O).px);e.every(170,()=>(O++,j()));let M=li(e,a3(y-6),(p+m)/2,"pxm-back");await Ue(
e,[M]);for(let[W,R]of w.entries())c(R,async D=>{await D.wait(W*160),D.dir=-f,await _e(D,D.x,e.ground.y-rc*u,14*u,420),e.sound("hop",{loud:.4,x:D.x}),k(D)});await e.wait(700),await Ue(
e,[x]),e.sound("bell",{loud:.5});let C=e.music("banquet",{loud:s?.35:.5,loop:!0}),S=[s&&c(s,async W=>(W.dir=-f,await W.play("ballad",{rate:1.1}),k(W))),n&&c(n,async W=>(W.dir=-f,await W.
play("egg-juggle",{rate:1.05}),k(W)))],F=async W=>{let R=_.filter(L=>L.left<3).sort((L,X)=>Math.abs(p+L.x*u-W.x)-Math.abs(p+X.x*u-W.x))[0];if(!R)return!1;let D=p+R.x*u;Gt(W,D);let P=W.
act("dine");await W.wait(520),R.left++,j(),e.sound("tick",{loud:.3,x:D});for(let L=0;L<5;L++)e.bit(D+(L-2)*2*u,e.ground.y-(nc+7)*u,{color:["#f0b860","#7d4bb0","#f08a2c","#ffd04a","\
#e0a050"][R.kind],size:2*u,delay:L*40,ms:420,to:[[(L-2)*4*u,-7*u],[(L-2)*6*u,9*u,0]]});return await P,k(W),!0},H=(W,R)=>c(W,async D=>{await D.wait(R*330);for(let P=0;P<4&&await F(D);P++)
await D.wait(120+(R*7+P*5)%4*110);k(D)},14e3);r||e.shot([t,...w],x);let B=w.map(H);a&&c(a,async W=>{let R=W.x;await W.wait(2600),await W.walk(p-f*6*u*(f>0?1:-1),"sneak"),await F(W),
await W.walk(R,"run"),W.dir=-f,await W.play("stare"),k(W)},9e3),await e.all([...B,...S.filter(Boolean)]),C.stop(),r||e.endShot(),e.set(t.pick("quiet")),await Ue(e,[x],!1),await e.all(
w.map(W=>c(W,async R=>(await R.jump(e.ground,R.x),R.dir=-f,k(R))))),await Ue(e,[M],!1)},Vu={court:i3};var lc={bow:.45,hx:-5,hy:21,nod:-.3},Qu={bow:1,hx:0,hy:3,nod:0},Xu={jaw:.9},Zu={bow:.3,hx:-6,hy:25,nod:-.2},xs=230,cc=(e,t,a)=>[e.x-e.dir*(t-38)*e.cell,e.y+(a-56)*e.cell],n3=[16,53],
r3=e=>{let{together:t,unit:a}=e.world,i=t.stage(e,xs*1.3*a);return i.x1-i.x0>xs*a},h3={lead:e=>ki("gus")(e)&&(!e.world||r3(e)),several:!0,whole:!0,mood:2,longest:11e4,play:async(e,t)=>{
let a=e.pet,i=e.u,{world:o}=e;e.star=a;let s=o.together.stage(a,xs*1.3*i);a.key!==s.key&&await e.jump(s,A(a.x,s.x0+a.half,s.x1-a.half));let n=Na(e,t),r=da(e,t).slice(1),{x0:h,x1:c}=e.
ground,l=a.x>(h+c)/2?-1:1,k=!o.exits(e.ground,l)&&o.exits(e.ground,-l)?-l:l,f=k>0?c:h,u=o.view((h+c)/2,e.ground.y-1),d=k>0?Math.max(u.x1,c):Math.min(u.x0,h),w=d+k*110*i,p=Math.abs(
d-f)>12?f-k*24*i:null,m=U=>U.loop(U.pick("quiet")),y=U=>e.play(U),g=r.reduce((U,Bt)=>U+Bt.half*2,0),b=Math.max(0,c-h-xs*i-a.half),v=Math.min(g,b),_=f-k*A(xs*i+Math.max(0,b-v)*.6,0,
xs*1.4*i),O=U=>e.shake(2+6*U);for(let U of[.35,.6,.9]){if(O(U),U>.5)for(let Bt of r)n(Bt,Lt=>(Lt.dir=k,Lt.loop(Lt.pick("scared"))));await e.wait(560)}let x=e.mute(r);await e.walk(_,
"run"),a.dir=k,e.set("stare");let j=[...r].sort((U,Bt)=>(Bt.x-U.x)*k),M=ko(j,_-k*(a.half+(j[0]?.half||0))*.95,-k,Math.max(1,v-a.half));for(let[U,Bt]of M)n(U,async Lt=>{Lt.key!==e.pet.
key?await Lt.jump(e.ground,A(Bt,...Lt.range())):await Lt.walk(A(Bt,...Lt.range()),"run"),Lt.dir=k,Lt.loop(Lt.pick("scared"))});e.says(a,"A dragon! Stand behind me!",1900,{as:"yelp"}),
await y("enguard"),e.set("guard");let C=cc({x:_,y:a.y,dir:k,cell:a.cell},...n3),S=new gh(e,w,-k,[a,...r]),F=new ws(e,[a]),H=S.stand(lc,...us,C[0],-k),B=async({eye:U=null,rounds:Bt,
gait:Lt="gallop"}={})=>{Lt==="gallop"?await S.up(180):await S.turn(k),S.eye=U;let ce={gait:Lt,rounds:Bt,stop:!1},Pe=w+(S.hold==="log"?k*_o*i/2:0);if(p===null)return S.go(Pe,ce);(p-
S.x)*k>0&&await S.go(p,ce),await S.flies(Pe,{out:!0,high:S.hold==="log"?20:34})},W=async(U,{sniffs:Bt,...Lt}={})=>{S.dir=-k,p!==null&&(await S.flies(p,{high:S.hold==="log"?20:34}),
Lt.heavy&&O(.8)),U!==void 0&&await S.run(U,Lt)};e.risks.push(()=>S.gone=!0),e.eyes=()=>S.x,F.prop.el.style.zIndex=6,S.eyes="wide",x(),await e._(W(H+k*26*i,{slide:34,heavy:!0})),x=e.
mute(r),S.eye=a,e.sound("drumroll",{loud:.5}),await e._(S.to({wing:1,nod:.35,hy:-4,hx:5},620)),await e.wait(420),S.to({wing:.2,nod:-.05,hy:3,hx:-5},120).then(()=>S.jump(4,200)),S.says(
"yip"),e.says(S.top,"Woof!",1100),S.eyes="look",await e.wait(500),S.pants=!0,S.joy=1,await e._(S.to({wing:0,nod:0,hy:0,hx:0},300)),await e.wait(700),S.to({...Qu,...Xu,wing:.3},300),
e.set("charge"),await e.carry(340,()=>{}),S.pants=!1;let R=a.x,[D]=cc({x:0,y:0,dir:k,cell:a.cell},12.5,33.4),P=S.head(...us,{...S.P,...Qu})[0]-D;await e.carry(Math.max(260,Math.abs(
P-R)/i/95*1e3),U=>a.x=R+(P-R)*U),(U=>{F.hide(),S.hold=U,S.P.jaw=0,e.sound("snap",{x:S.x})})("lance");let X=y("robbed");S.eyes="wide",await e.wait(260),await e._(S.to({bow:0,hy:-3,nod:.15,
wing:0},240)),S.eyes="happy",S.flaps=.5,await e._(S.to({nod:0,hy:0},160)),await e._(S.jump(7,260)),await e._(S.jump(9,280)),S.flaps=0,S.eyes="look",S.eye=a,await e._(X),e.set(a.pick(
"quiet"));let J=async(U=1)=>{await e._(S.to({sit:0,...lc},380)),await e.wait(120),S.hold="",F.dir=k,F.show(...S.head(...us),-lc.nod),S.P.jaw=.8,S.eye=F,await e._(F.fly(...C,100,{high:0,
a:0})),e.sound("clatter",{x:C[0],loud:.5}),await e._(S.up(260)),await e._(S.go(H+k*13*i,{back:!0})),S.joy=1,await e._(S.sit()),S.pants=!0;for(let Bt of[a,F,a].slice(0,U))S.eye=Bt,await e.
wait(360)},et=async()=>{await e.walk(_),a.dir=k;let U=y("picks");await e.wait(690),F.hide(),await e._(U),S.eye=a},E=async(U,Bt,Lt)=>{let ce=y("hurls");S.joy=1;let Pe=S.up(180).then(
()=>S.go(H+k*34*i,{back:!0,rounds:2.9})).then(()=>S.to({bow:1,hy:5},150));await e.wait(860),F.dir=k,F.show(...cc(a,10,28),.5),S.eye=F,S.pants=!1;let oa=e._(F.fly(U,a.y-3*i,Bt,{high:Lt,
a:-Math.PI*3}));return await e._(Pe),await e.wait(170),await e._(S.to({bow:0,hy:0,nod:.2},160)),{lands:oa,has:ce}};e.set(a.pick("quiet"));let $t=e.walk(_);await e._(S.go(H,{back:S.
x*k<H*k})),await $t,a.dir=k,await J(3),x();for(let U of r)n(U,Bt=>(Bt.dir=k,m(Bt)));await et(),e.says(a,"Shoo!",1100,{as:"cross"});let Yt=Math.abs(d-a.x)/i,It=U=>E(d+k*60*i,A(700+Yt*
1.1,1050,2200),U),Ht=await It(146),Qt=e._(S.turn(k).then(()=>B({eye:F})));await Ht.lands,F.hide(),e.sound("clatter",{x:d,loud:.5}),await Ht.has,a.dir=k,e.set(a.pick("quiet")),await Qt,
await e.wait(500),S.hold="lance",S.flaps=.4,await e._(W(H,{slide:20})),S.flaps=0,S.eye=a,await J(),await et();let Zt=y("feints");S.up().then(()=>S.to({bow:.9},220)),await e.wait(1320),
S.pants=!1;let dt=B();await e._(Zt),e.set("sniggers");for(let[U,Bt]of r.entries())n(Bt,async Lt=>(await Lt.wait(U*140),await Lt.act("tickle",{rate:1.2}),m(Lt)),3500);await e._(dt),
await e.wait(900),S.joy=0,S.eyes="look",await e._(W()),S.dir=-k,p===null?Object.assign(S.P,Zu):await e._(S.to(Zu,260)),S.eye={x:_,y:a.y},S.sniffing=!0;for(let[U,Bt]of[[104,420],[84,
300],[56,380]])await e._(S.go(H+k*U*i,{rounds:1.8})),await e.wait(Bt);S.sniffing=!1,await e._(S.up(280)),e.says(S.top,"?",1e3),S.says("huh"),S.eye=a,await e._(S.sit()),await e._(S.
to({nod:.22,hx:3},200)),await e.wait(600),await y("enguard"),e.set("guard"),S.joy=1,S.eyes="wide",S.P.ear=.6,await e._(S.to({nod:0,hx:0,hy:-3},120)),await e.wait(380),S.eyes="look",
S.P.ear=0,await e._(S.run(H,{slide:16})),S.eye=a,await e.wait(300);let Kt=await It(170),te=e._(B({eye:F}));await e.all([Kt.lands,Kt.has]),F.hide(),a.dir=k;let fe=e.play("proud",{rate:1.7});
await te,await fe,e.set("stare"),await e.wait(250),e.sound("cricket",{loud:.6}),await e.wait(1300);for(let U of[.4,.7])O(U),await e.wait(420);S.hold="log",S.joy=1;let ae=H+k*26*i;await e.
_(W(ae,{slide:26,heavy:!0})),S.eye=a,await e.wait(380),await e._(S.to({hy:9,hx:-4,bow:.8},340)),S.hold="",S.P.jaw=.8;let Me=e.prop(gu(),0,0,"pxm-back"),[T,Y]=S.head(34,40);Me.el.style.
transformOrigin="50% 50%";let $=(U,Bt)=>{Me.at(U,Bt),k>0?Me.el.style.transform+=" scaleX(1)":Me.el.style.transform+=" scaleX(-1)",Me.el.style.clipPath=""};await e.carry(240,U=>$(T,
Y+8*i+(a.y-Y-8*i)*U*U)),O(.8),e.sound("knock",{x:T}),a.dir=k,await e.carry(200,U=>$(T,a.y-5*i*q(U))),$(T,a.y),await e._(S.to({hy:0,hx:0,bow:0,jaw:0},220)),await e._(S.sit()),S.pants=
!0,await e.wait(600),e.says(a,"That is not my lance.",1800),S.pants=!1,S.joy=0,S.to({hy:7,ear:-.3},400),e.wait(450).then(()=>S.says("whine")),await e.wait(1200),S.to({hy:0,ear:.6},
160),S.eyes="wide",S.says("yip"),e.says(S.top,"!",800),await e.wait(500),S.eyes="look",S.P.ear=0,await e._(B({rounds:2.9})),await e.wait(500),S.hold="lance",S.joy=1,await e._(W(H,{
slide:20})),S.eye=a,await J(),await et(),e.set("guard"),e.says(a,"Good boy.",1700),await e.wait(700),S.pants=!1,S.eyes="happy",S.joy=.5,await e._(S.up()),await e._(S.go(H)),await e.
_(S.sit()),await e._(S.to({hy:13,hx:-6},420)),e.sound("drumroll",{loud:.5}),e.shot([a],S.prop);let z=y("dubs");for(let U of[1080,1370]){await e.wait(U);let[Bt,Lt]=S.head(22,18);for(let[
ce,Pe]of[[-1,-.4],[-.3,-1],[.8,-.6]])e.bit(Bt,Lt,{color:"#fff0a0",size:2*i,ms:420,to:[[ce*13*i,Pe*13*i,0]]})}await e._(z),e.endShot();let Dt=y("sheathes").then(()=>e.set(a.pick("qu\
iet")));e.sound("fanfare",{loud:.7}),e.burst(S.x-k*20*i,e.ground.y-80*i,["#f2b632","#ffe48a","#d62f3f","#8563d6"],18,34*i,2*i),S.joy=1,S.flaps=.9;for(let U of r)n(U,async Bt=>(await Bt.
act("party",{rate:1.2}),m(Bt)),3200);await e._(S.up());for(let U=0;U<2;U++)await e._(S.jump(15,380));S.flaps=0,S.eyes="look",await e._(Dt),S.eye=a,await e._(S.go(H-k*14*i)),await e.
_(S.to({hy:8,hx:-7,bow:.7,jaw:.6},260)),S.prop.el.style.zIndex=6,S.eyes="happy",S.tongue="lick",S.lap=-.6,await e.wait(150);let K=y("licked");await e.carry(520,U=>(S.lap=-.6+1.5*Q(
U),S.P.hy=8-6*Q(U),S.P.bow=.7*(1-Q(U)))),S.tongue="",S.pants=!0,await e._(S.to({hy:0,hx:0,jaw:0},220)),S.prop.el.style.zIndex="",K.then(()=>e.set(a.pick("quiet"))),await e.wait(1500),
S.pants=!1,S.eyes="look",e.says(S.top,"Woof!",1e3),S.says("woof"),await e.wait(700),await e._(S.go(ae,{back:!0})),await e._(S.to({...Xu,hy:14,hx:-4,bow:.9},340)),S.hold="log",S.P.jaw=
0,Me.away(0),e.sound("snap",{x:S.x}),await e._(S.to({hy:0,hx:0,bow:0},260));let Rt=B({gait:"trot"});await e.wait(500);for(let U of[a,...r])n(U,async Bt=>(await Bt.act("hello",{rate:1.2}),
m(Bt)),3e3);await e._(Rt),S.leave();for(let U of[a,...r])o.count(U,"dragon");await e.wait(500)}},Ju={dragon:h3};var qu=(e,t)=>e.do(async a=>{await ln(a,t,1.1),await a.act("failed",{rate:1.4}),l3(a)?await Wh(a,t):a.loop(a.idle())},9e3),l3=e=>{let t=e.world.spots.fought;return!!t&&Math.abs(e.x-
t.x)<t.half+e.half+20*e.world.unit},Wh=async(e,t)=>{let a=e.world.spots.fought;a&&(a.has(e)&&await a.out(e,t),await e.walk(A(a.x+t*(a.half+e.half+22*e.world.unit),...e.range())),ee(
e,a),e.loop(e.idle()))},tw={sweep:async(e,t,a,i,o)=>{let s=e.world.spots.of(t);await e._(t.walk(s.x+i*47*e.u)),ee(t,s),a.do(r=>(ee(r,t),r.loop(r.pick("scared"))));let n=e.play("swe\
ep");for(let[r,h]of o.entries())if(await e._(la(t,()=>t.player.f>=h||t.player.id!=="sweep")),e.sound("thump",{x:s.x,loud:.5+r*.2}),r<o.length-1)a.pet.wobble(.35+r*.2);else if(!e.firm){
let c=qu(a,-i);return e.react("laugh"),await e._(n),e._(c)}await e._(n)},loud:async(e,t,a,i,o)=>{let s=e.world.spots.of(t);await e._(t.walk(s.x+i*62*e.u)),ee(t,s),a.do(r=>(ee(r,t),
r.loop(r.idle())));let n=e.play("loud");for(let[r,h]of o.entries())if(await e._(la(t,()=>t.player.f>=h||t.player.id!=="loud")),r<o.length-1)a.pet.wobble(.25+r*.2),r||a.do(c=>c.loop(
c.pick("scared")));else{let c=qu(a,-i);return e.react("ouch"),await e._(n),e._(c)}},knife:async(e,t,a,i,o)=>{let s=e.world.spots.of(t);await e._(t.walk(s.x+i*(a.pet.half+49*e.u))),
ee(t,s),a.do(h=>(ee(h,t),h.loop(h.idle())));let n=e.play("knife");await e._(la(t,()=>t.player.f>=o[0]||t.player.id!=="knife")),a.do(h=>h.loop(h.pick("scared"))),e.react("ouch"),await e.
_(la(t,()=>t.player.f>=o[1]||t.player.id!=="knife")),e.says(a.pet,"I was just leaving.");let r=a.do(async h=>{await h.wait(700),await s.out(h,-i),await h.stride(A(h.x-i*90*e.u,...h.
range()),h.pack.moves.flee||h.pack.moves.run||h.pack.moves.walk),ee(h,t),h.loop(h.pick("scared"))},9e3);await e._(n),await e._(r)}},ew={squatter:{lead:e=>!!e.pack.spot?.tools,pick:e=>{
let t=e.world.spots.of(e);return t.on&&t.sitter&&t.sitter!==e?[t.sitter]:null},play:async(e,t)=>{let a=e.pet,i=e.world,o=i.spots.of(a),s=a.pack.spot,n=e.u,r=null;if(!o.sitter||o.sitter===
a){if([r]=e.invite(!0,t),!r||(r.do(async v=>{v.key!==a.key&&await v.jump(a.ground,v.x),v.loop(v.idle())}),!o.on&&!await e._(o.build(a))))return;await e.wait(900);let[p,m]=a.range(),
y=t.x<o.x?1:-1,g=v=>v>0?m-o.x:o.x-p,b=g(y)>80*n?y:g(-y)>g(y)?-y:y;if(await e._(o.out(a,b)),await e._(a.walk(A(o.x+b*96*n,p,m))),a.dir=b,a.loop(a.pick("quiet")),await e._(r.do(v=>o.
enter(v),12e3)),o.sitter!==t)return;r.do(v=>v.loop(v.pick("quiet"))),await e.wait(1600)}a.key!==o.key&&await e._(a.jump(o.surface,A(o.x+(a.x<o.x?-1:1)*100*n,...a.range(o.surface)))),
e.star=a,o.keeps=t,e.risks.push(()=>{o.keeps===t&&(o.keeps=null)});let[h,c]=a.range(),l=a.x<o.x?-1:1,k=o.x+l*74*n>=h&&o.x+l*74*n<=c?l:-l,f=[o.x+k*(74*n+a.half),o.x-k*100*n];if(ee(a,
o),t.asleep||(r||=e.invite(!0,t)[0]),de(e,Math.min(...f),Math.max(...f)),await e._(a.glance("notice")),e.says(a,Z(s.mine),1800),await e.wait(900),await e._(a.walk(o.x+k*64*n,"run")),
ee(a,o),r||=e.invite(!0,t)[0],!r||o.sitter!==t)return;await e._(Zr(a));let u=Qr(t),d=Object.keys(s.tools).filter(p=>p!==o.last),w=Z(d);if(o.last=w,u==="unmoved")await k3(e,a,r,k);else if(u===
"hide"&&Math.random()<.5)await f3(e,a,r,k);else{if(Math.random()<ea.spite)return d3(e,a,r,k);u==="stomp"&&await c3(e,a,r,k),r.here&&o.sitter===t&&(e.shot([a,t],o.front),await tw[w](
e,a,r,k,s.tools[w]),e.endShot())}o.keeps=null,o.sitter===t&&r.here&&await e._(r.do(p=>Wh(p,-k))),!(!o.on||o.sitter&&o.sitter!==a)&&(i.count(a,"squatter"),await e._(o.enter(a))&&(o.
rest(a),e.says(a,Z(s.back),1800),await e.wait(2e3)))}}};async function c3(e,t,a,i){let o=a.pet.pick("stomp"),s=a.pet.pack.total(o)/a.pet.pack.fps(o)*1e3,n=!1;t.loop(t.idle()),a.do(
async r=>{ee(r,t),r.loop(o),await r.wait(s*.4),n=!0,r.pack.quakes?.[o]||r.world.quake(r,Math.max(.5,r.pack.heavy||0)),await r.wait(s*.6),r.loop(r.idle())}),await e._(la(t,()=>n,3e3)),
e.react("ouch"),await e._(ln(t,i,.9)),await e._(t.act("failed",{rate:1.4}))}async function k3(e,t,a,i){let o=e.world.spots.of(t),s=a.pet,n=t.pack.spot,r=()=>a.do(k=>(ee(k,t),k.loop(
k.pick("unmoved"))));r(),e.firm=!0,await tw.sweep(e,t,{...a,pet:s,do:r},i,n.tools.sweep),await e._(t.act("snubbed",{rate:1.3}));let{body:h}=s.pack,c=o.lift(s)+(h.back??(h.h-(h.over||
0))*.86)*s.cell;await e._(t.walk(o.x+i*(o.half+t.half*.75))),await e._(t.jump(o.surface,o.x,{high:s.high+10*e.u,seat:c,on:s})),t.loop(t.pick("quiet")),e.says(t,Z(n.top),2200),e.react(
"laugh"),e.shot([t,s],o.front),await e.wait(5200),e.endShot(),e.says(s,"…",900),await e.wait(900),o.keeps=null;let l=a.do(k=>Wh(k,-i));t.loop(t.pick("scared")),await e.wait(140),
await e._(t.jump(o.surface,o.x,{high:12*e.u,seat:o.lift(t)})),await e._(l)}async function f3(e,t,a,i){let o=e.world.spots.of(t),s=a.pet,n=s.pick("hide"),r=!1;a.do(async h=>{r=!0,await h.
play(n),h.loop(h.idle())},14e3),await e._(la(t,()=>r,2e3)),await e.wait(600),t.loop(t.pick("thinking")),await e.wait(1500),e.says(t,"Hm. Nobody.",1200),await e._(t.walk(o.x+i*(o.half+
t.half*.75))),await e._(t.jump(o.surface,o.x,{high:40*e.u,seat:o.lift(s)+s.pack.body.h*s.cell*.5,on:s})),e.sound("squeak",{by:s,x:s.x}),e.shot([t,s],o.front),e.wait(900).then(()=>e.
endShot()),e.react("laugh"),a.do(h=>h.act("tickle",{rate:1.2})),await e._(ln(t,i,1)),await e._(t.act("scared",{rate:1.3})),o.keeps=null,await e._(a.do(h=>Wh(h,-i)))}async function d3(e,t,a,i){
let o=e.world.spots.of(t);e.says(t,Z(t.pack.spot.spite),1800),a.do(n=>(ee(n,t),n.loop(n.pick("scared")))),await e.wait(700),await e._(t.walk(o.x+i*(t.pack.spot.gap+4)*e.u)),e.shot(
[t,a.pet],o.front);let s=o.takeApart(t);a.do(async n=>{await la(t,()=>t.player.id===t.pack.spot.apart&&t.player.f>=24,3e3),o.keeps=null,await o.out(n,-i),ee(n,t),n.loop(n.pick("sca\
red"))}),await e._(s),e.endShot(),a.do(async n=>{await n.act("failed",{rate:1.3}),await n.walk(n.room(n.x-i*60*e.u))}),e.react("laugh"),await e._(t.act("done"))}var He=(e,t)=>e+Math.random()*(t-e),Ga=(e,t)=>!!e.pack.states[t],jo="#241c30",nw=e=>(e.pack.body.h-(e.pack.body.over||0))*e.cell*.86,u3=e=>["sulk","stuck-shrug","grumpy"].find(t=>e.
pack.anims[t])||e.pick(Ga(e,"snubbed")?"snubbed":"waiting"),Aa=(e,t=2600)=>{let a=u3(e);return e.play(a,{rate:A(e.pack.total(a)/e.pack.fps(a)/t*1e3,.8,2)})},se=(e,t,a=1800)=>{let i=e.
pick(t);return e.play(i,{rate:A(e.pack.total(i)/e.pack.fps(i)/a*1e3,.8,2.4)})},pc=e=>e.world?Zs(e.world.save,e.id).filter(t=>!e.world.pets.some(a=>a.id===t)).flatMap(t=>e.world.packs.
find(a=>a.id===t)||[]):[],Wn=(e,t=()=>!0)=>{let a=e.world,i=a.pets.filter(s=>s!==e&&!s.gone&&!s.held&&!s.air&&!s.roof&&s.key===e.key&&t(s)),o=s=>na(a.save,Ye(e.id,s.id));return i.filter(
s=>o(s)>=5).sort((s,n)=>o(n)-o(s))[0]},rw=e=>{let t=e.world;return t.pets.find(a=>a!==e&&!a.gone&&a.key===e.key&&Math.abs(a.x-e.x)<(a.half+e.half)*1.5+40*t.unit&&na(t.save,Ye(e.id,
a.id))<=-5)},Sa=async(e,t,a=10,{room:i=0,move:o}={})=>{let s=e.pet,n=t.pet,r=e.u,{x0:h,x1:c}=e.ground,l=n.x<s.x?-1:1,k=Math.min(2*s.half+2*n.half+a*r,c-h),f=A((c-h-k)/2,0,i*r),u=A(
(s.x+n.x)/2,h+k/2+f,c-k/2-f),d=u-l*(k/2-s.half),w=u+l*(k/2-n.half);de(e,u-k/2-f,u+k/2+f);let p=t.do(async m=>{await Be(m,e,w,o),Gt(m,d),m.loop(m.idle())});return await e.walk(d,o),
s.dir=l,s.loop(s.idle()),await e._(p),l},w3=e=>Se(e.w,e.h,(t,a)=>e.px[a*e.w+e.w-1-t]),p3=0,En=(e,t,a,i)=>{let{pack:o}=t,s=o.turn==="flip"&&i*o.faces<0,n=t.pick("give");if(!o.hands||
!Ga(t,"give")||!Ga(t,"take")||o.turn==="dir"&&i<0){let l=Wi(e,a,t,.42),k=t.half+(a.w/2+3)*e.u;return{picture:a,far:()=>k,down:async()=>{let f=[t.x+t.dir*t.reach*.75,t.y-t.high*.3],
u=t.x+i*k;return await Ki(e,l,f,[u,e.ground.y],340,10),l.away(),e.prop(a,u,e.ground.y,"",{of:t})},gone:()=>l.away()}}let r=Ze(o,`load ${p3++%12}`,s?w3(a):a),h=ns(o,n,o.total(n)-1,r,
i),c=()=>i*Math.abs(h?h[0]:t.half/t.cell+6)*t.cell;return t.item=r,{picture:a,name:r,far:()=>Math.abs(c()),down:async()=>{t.dir=i,await t.play(n,{item:r,had:!0}),t.item=null;let l=e.
prop(a,t.x+c(),e.ground.y,"",{of:t});return t.loop(t.idle()),l},gone:()=>{t.item=null,t.loop(t.idle())}}},fi=async(e,t,a,i)=>{let[o,s]=t.range();await t.walk(i<0?o:s,"run"),await t.
duck(),await t.wait(450),t.dir=-i;let n=En(e,t,a,-i);return await t.rise(),n},_n=async(e,t,a,i)=>{let o=a.where(),s=Math.sign(o-t.x)||1;t.dir=s;let n=En(e,t,i,s);if(n.name){let r=t.
pick("take"),h=ns(t.pack,r,t.pack.intro(r),n.name,s);h&&await t.walk(o-s*Math.abs(h[0])*t.cell,"calm"),t.dir=s,t.wait(60).then(()=>a.away(0)),await t.play(r,{item:n.name}),t.loop(t.
pack.moves.carry.id,{item:n.name,rate:.01,had:!0,steady:!0})}else a.away(0);return n},Ms=async(e,t,a,i)=>{let[o,s]=t.range();await t.walk(i<0?o:s,"carry"),await t.duck(),a.gone(),await t.
wait(500),t.dir=-i,await t.rise()},fc=e=>{let t=e.pack.foods.filter(i=>Ui("foods",i,e.own)),a=t.filter(i=>!kh.includes(i.id));return e.pack.thing(Z(a.length?a:t).id)},On=(e,t)=>{let a=Math.
ceil(e.w/2);return Se(a,e.h,(i,o)=>e.px[o*e.w+i+(t?e.w-a:0)])},Ah=(e,t,a=0)=>{let i=Math.max(e.w,t.w),o=Math.max(e.h,t.h+a),s=(n,r,h)=>{let c=r-(i-n.w>>1);return c>=0&&c<n.w&&h>=0&&
h<n.h?n.px[h*n.w+c]:null};return Se(i,o,(n,r)=>s(t,n,r-(o-t.h-a))||s(e,n,r-(o-e.h)))},Ro=Je({k:jo,a:"#ffffff",b:"#c3c9dc"},"kkkkkkkkkkkkkkkkkkkk","kaaaaaaaaaaaaaaaaaak",".kkbbbbbbb\
bbbbbbbkk.","...kkkkkkkkkkkkkk..."),y3=e=>{let t=Math.max(3,e.h*.34);return Se(e.w,e.h,(a,i)=>{let o=e.px[i*e.w+a],s=Math.min(Math.hypot(a-e.w,i-e.h*.2),Math.hypot(a-e.w-1,i-e.h*.72))-
t;return!o||s<0?null:s<1?jo:o})},dc="#8a5fe0",m3=e=>{let t=Je({k:jo,r:dc,l:"#b79bff"},".kkk.kkk.","klrrkrrlk","krrrkrrrk",".kkkrkkk."),a=e.w>>1;return Ah(Se(e.w,e.h,(i,o)=>{let s=e.
px[o*e.w+i];return s&&Math.abs(i-a)<1.5?dc:s}),t,e.h-1)},aw=Je({k:jo,r:dc,l:"#b79bff"},".kkk.kkk.","klrrkrrlk","krrrkrrrk",".kkkrkkk.","..krkrk..","..kk.kk.."),g3=["###.###.##..#.#",
"#...#.#.#.#.#.#","###.#.#.##...#.","..#.#.#.#.#..#.","###.###.#.#..#."],kc=Se(21,17,(e,t)=>!e||!t||e===20||t===16?jo:g3[t-4]?.[e-3]==="#"?"#c0392f":t===12&&e>2&&e<9?"#b9b2c4":"#ff\
faf0"),Bo=(e,t,a=5)=>{for(let i=0;i<a;i++)e.bit(t.x+He(-.6,.6)*t.half,t.y-t.high*.9,{text:"♥",color:Z(["#ff7f9f","#ff5f6d","#ffb0c4"]),size:He(7,11)*e.u,delay:i*220,ms:1300,to:[[
He(-6,6)*e.u,-14*e.u,1],[He(-12,12)*e.u,-30*e.u,0]]})},uc=(e,t,a,i=6,o=["#ffffff","#dfe3f2"])=>{for(let s=0;s<i;s++)e.bit(t+He(-5,5)*e.u,a-He(0,5)*e.u,{color:Z(o),size:He(1,2.2)*e.
u,ms:He(400,800),to:[[He(-14,14)*e.u,He(-10,-2)*e.u,0]]})},hw={five:async(e,t,{mid:a,top:i})=>{e.wait(230).then(()=>e.burst(a,i,["#ffd45e","#ffffff","#ff9ec4"],9,34*e.u,2*e.u)),await t(
o=>o.jump(o.ground,o.x,{high:26*e.u}))},bump:async(e,t,{mid:a,low:i})=>{await t(async o=>{let s=o.x,n=Math.sign(a-o.x),r=a-n*o.half*.92;o.dir=n,o.loop(o.pick("quiet")),await o.over(
260,h=>o.x=N(s,r,h*h)),n>0&&(e.sound("thump",{x:a}),e.burst(a,i,["#ffffff","#ffd45e"],7,26*e.u,2*e.u)),await o.over(240,h=>o.x=N(r,s,Q(h)))})},spin:async(e,t)=>{e.sound("whoosh"),await t(
async a=>{a.loop(a.idle());for(let i=0;i<6;i++)a.dir=-a.dir,await a.wait(110)})},bow:(e,t)=>t(a=>se(a,Ga(a,"homage")?"homage":"meet",1700)),hops:async(e,t)=>{await t(async(a,i)=>{i||
await a.wait(260);for(let o=0;o<2;o++){a.loop(a.pick("leap")),e.sound("hop",{x:a.x,loud:.6});let s=a.y;await a.over(300,n=>a.y=s-14*e.u*q(n)),a.y=s,a.loop(a.idle()),await a.wait(230)}})},
wiggle:(e,t)=>t(a=>se(a,"tickle",1300))},b3=(e,t)=>{let a=Object.keys(hw),i=[],o=[...Ye(e,t)].reduce((s,n)=>Math.imul(s,31)+n.charCodeAt(0)>>>0,7);for(;i.length<3;)i.push(...a.splice(
o%a.length,1)),o=Math.floor(o/7)+11;return i},iw=async(e,t,a)=>{let i=e.pet,o=t.pet,s={mid:(i.x+a*i.half+o.x-a*o.half)/2,top:i.y-Math.min(i.high,o.high)-12*e.u,low:i.y-Math.min(i.high,
o.high)*.5},n=r=>e.all([e._(r(i,!0)),t.do(h=>r(h,!1))]);for(let r of b3(i.pack.id,o.pack.id))await hw[r](e,n,s),n(async h=>{Gt(h,s.mid),h.loop(h.idle())}),await e.wait(160)},wc=Se(
17,11,(e,t)=>Math.abs(16-e-t*1.5)<1.6&&t%4!==3?e%3?"#ffffff":"#dfe3f2":null),x3=Je({k:"#8a8fa8",w:"#ffffff"},"kkkk","kwwk","kwwk","kwwk","kwwk","kkkk"),ow=(e,t)=>{let a=e.prop(wc,t,
e.ground.y,"pxm-back"),i=wc.h*e.u;return{x:t,show:(o,s=0)=>a.el.style.clipPath=`inset(${i*(1-o)}px 0 ${i*s}px 0)`,away:()=>a.away(0)}},Eh=async(e,t,a,i,o)=>{let s=t.x,n=t.dir;t.loop(
t.pack.moves.walk.id,{rate:1.6});for(let r=0;r<4;r++){let h=i+(o-i)*(r+1)/4;e.sound("scrape",{x:a.x,loud:.35}),await t.over(230,c=>t.x=s+n*(r%2?3:-3)*e.u*Math.sin(Math.PI*c)),a.show(
1,h),uc(e,a.x,e.ground.y)}t.x=s,t.loop(t.idle())},Ea={story:[["Once upon a time","there was a whale."],["He was very","hungry."],["So he ate","the story."]],end:"The end.",leaks:["\
Tell him he leaks.","Tell him he is a wall."],tell:["Tell him I am not here.","Tell him I can see him."],peace:"He says you look nice today.",mine:["My side.","MY side."],line:["Wh\
at line?","I see no line."],back:["There you are!","You are late.","I counted the minutes."]},M3=0,sw=[async(e,t,a)=>{let i=e.pet,o=t.pet,s=await e._(fi(e,i,kc,-a));await e.walk(o.
x-a*(o.half+14*e.u+kc.w*.5*e.u+s.far()),"carry");let n=await e._(s.down());await e.walk(i.x-a*16*e.u,"calm"),i.dir=a,i.loop(i.pick("quiet")),e.sound("page",{x:o.x}),await e._(t.do(
async h=>{Gt(h,i.x),await se(h,"thinking",2200),e.says(h,"It is one letter short.",2400),h.loop(h.idle()),await h.wait(1500)},12e3)),e.best?.([i,o],n),i.loop(i.pick("thinking")),await e.
_(t.do(async h=>{h.dir=a,await Aa(h),h.dir=a,h.loop(h.idle())}));let r=await e._(_n(e,i,n,kc));i.dir=-a,await e._(Ms(e,i,r,-a))},async(e,t,a)=>{let i=e.pet,o=t.pet,s=y3(fc(o)),n=await e.
_(fi(e,i,s,-a));await e.walk(o.x-a*(o.half+10*e.u+s.w*.5*e.u+n.far()),"carry");let r=await e._(n.down());await e._(t.do(async h=>{Gt(h,i.x),await se(h,"thinking",1600),e.says(h,"..\
.",1900),h.loop(h.idle()),await h.wait(1700),e.says(h,"There is a bite in it.",2200),await h.wait(1300)},12e3)),e.best?.([i,o],r),i.loop(i.pick("thinking")),await e.wait(1100),e.says(
i,"It came like that.",2e3),await e.wait(1500),t.do(async h=>{h.dir=a,await Aa(h),h.dir=a,h.loop(h.idle())}),await e.wait(900),await e._(Ei(e,i,{picture:s,x:r.where(),prop:r})),e.react(
"blame"),await e.wait(700)},async(e,t,a)=>{let i=e.pet,o=t.pet,s=e.u,n=i.pack.thing((i.pack.foods.find(g=>!kh.includes(g.id))||i.pack.foods[0]).id),r=m3(n),h=await e._(fi(e,i,r,-a));
await e.walk(o.x-a*(o.apart("gift")+(n.w/4+3)*s+h.far()),"carry");let c=await e._(h.down());i.pack.anims.kneel?i.loop("kneel"):i.loop(i.pick("quiet")),await e._(t.do(async g=>{g.dir=
a,g.loop(g.idle()),await g.wait(1400),Gt(g,i.x),await se(g,"thinking",2200),g.loop(g.idle()),await g.wait(500),e.says(g,"Fine.",1500),await g.wait(900)},14e3)),e.best?.([i,o],c);let l=c.
where(),k=Math.ceil(n.w/2),f=(k/2+3)*s,u=e.ground.y;c.away(0),e.sound("unknot",{x:l});let d=e.prop(aw,l,u-n.h*s),w=[0,1].map(g=>{let b=On(n,g);return{picture:b,k:g,x:l+(g?f:-f),prop:e.
prop(b,l+(g?1:-1)*k*s/2,u)}});e.sound("crack",{x:l,loud:.5}),await e.carry(360,g=>{for(let b of w)b.prop.at(l+(b.k?1:-1)*(k/2+3*g)*s,u-6*s*q(g));d.at(l,u-n.h*s*(1-g*g)-10*s*q(g))});
let p=w[a>0?0:1],m=w[a>0?1:0];i.loop(i.idle()),await e.all([e._(Ei(e,i,p)),t.do(g=>Ei(e,g,m))]),e.best?.([i,o]),Bo(e,o),e.react("laugh"),t.do(g=>se(g,"tap",2400)),await e._(se(i,"d\
one",2600));let y=await e._(_n(e,i,d,aw));await e._(Ms(e,i,y,i.nearer))}],lw={sorry:{lead:e=>!!e.pack.sorry,first:(e,t)=>t.world.together.owes(t,e)>0,mood:0,longest:9e4,play:async(e,t)=>{
let a=e.pet,i=e.world.together,[o]=e.invite(!0,t);if(!o)return;let s=i.owes(a,t),n=await Sa(e,o,60,{room:6}),r=s||M3++%sw.length+1;o.do(async h=>{await h.wait(500),h.dir=n,h.loop(h.
idle())}),await e.wait(700),r<3&&Ga(a,"thinking")&&await e._(se(a,"thinking",1500)),await sw[r-1](e,o,n),s&&i.sorry(a,t)}},line:{lead:()=>!0,only:"rivals",mood:0,play:async(e,t)=>{
let a=e.pet,i=e.u,[o]=e.invite(!0,t);if(!o)return;let s=await Sa(e,o,74,{room:4}),n=(a.x+s*a.half+t.x-s*t.half)/2,r=a.x,h=await e._(fi(e,a,x3,-s));await e.walk(n-s*(h.far()+2*i),"c\
arry"),a.dir=s;let c=ow(e,n);c.show(0),o.do(d=>(Gt(d,a.x),d.loop(d.pick("quiet")))),a.loop(a.pack.moves.carry.id,{item:h.name,rate:.01,had:!0,steady:!0});let l=a.x;for(let d=0;d<6;d++)
e.sound("scratch",{x:n,loud:.4}),await e.carry(210,w=>{a.x=l+s*(d%2?-2:2)*i*Math.sin(Math.PI*w),c.show((d+w)/6)}),uc(e,n,e.ground.y-d/6*wc.h*i,2);a.x=l,e.sound("crack",{x:n,loud:.5}),
uc(e,a.x+s*a.half,e.ground.y-a.high*.3,10),h.gone(),await e._(a.stride(r,a.pack.moves.walk)),a.dir=s,a.loop(a.idle()),e.says(a,Ea.mine[0],1600),await e.wait(1300),e.says(t,Ea.mine[1],
1700),e.best?.([a,t]),await e.wait(1700);let k=o.do(async d=>{d.dir=s,await Aa(d),d.dir=s,d.loop(d.pick("quiet"))});a.dir=-s,await e._(Aa(a)),a.dir=-s,a.loop(a.pick("quiet")),await e.
_(k);let f=e.guests.find(d=>d!==o&&d.here&&!d.pet.roof&&d.pet.key===a.key),u=async d=>{e.kept=null;let w=Math.sign(n-d.x)||1;return await d.walk(n,"calm"),d.dir=w,await Eh(e,d,c,0,
1),c.away(),e.says(d,"Is this yours?",1700),await d.wait(1500),w};if(f){let d=f.do(async w=>{await u(w),await w.walk(w.room())},16e3);await Xt(a,()=>Math.abs(f.pet.x-n)<8*i||!f.here,
6e3),await e.wait(900),a.dir=s,a.loop(a.pick("scared")),o.do(w=>(Gt(w,n),w.loop(w.pick("scared")))),await e._(d)}else a.dir=s,await e.walk(n,"calm"),await e._(Eh(e,a,c,0,1)),c.away(),
await e._(se(a,"thinking",1500)),await e.walk(r,"run");o.do(async d=>{d.dir=s,await Aa(d)}),a.dir=-s,await e._(Aa(a))}},tellhim:{lead:()=>!0,only:"rivals",needs:3,mood:0,play:async(e,t)=>{
let a=e.pet,i=e.u,o=e.world.together,s=e.pickOne("who passes it on",o.others(a,!0).filter(x=>x!==t)),[n]=e.invite(!0,t),[r]=s?e.invite(!0,s):[];if(!n||!r)return;let h=r.pet,c=a.half+
t.half+2*h.half+24*i,{x0:l,x1:k}=e.ground,f=t.x<a.x?-1:1,u=Math.min(c+a.half+t.half,k-l),d=A((a.x+t.x)/2,l+u/2,k-u/2),w=d-f*(u/2-a.half),p=d+f*(u/2-t.half),m=(w+f*a.half+p-f*t.half)/
2;de(e,d-u/2,d+u/2);let y=[n.do(async x=>(await Be(x,e,p),Gt(x,m),x.loop(x.idle()))),r.do(async x=>(await Be(x,e,m),Gt(x,w),x.loop(x.idle())))];await e.walk(w),a.dir=f,a.loop(a.idle()),
await e.all(y);let g=Ye(a.pack.id,t.pack.id)==="brick|nimbo",b=g?Ea.leaks:Ea.tell,v=[a.pack.id==="nimbo"?1:0,a.pack.id==="nimbo"?0:1],_=x=>r.do(async j=>(Gt(j,x),j.loop(j.idle())));
e.says(a,b[v[0]],2400),await e.wait(1500),_(p),await e.wait(1300),e.says(t,b[v[1]],2400),await e.wait(1500),_(w),await e.wait(1300),e.says(h,Ea.peace,2600),await e.wait(1500),_(p),
e.says(h,Ea.peace,2400),e.best?.([a,h,t]),a.loop(a.pick("scared")),n.do(x=>x.loop(x.pick("scared"))),await e.wait(2300);let O=n.do(async x=>{x.dir=f,await Aa(x)});a.dir=-f,await e.
_(Aa(a)),await e._(O),r.do(x=>se(x,"tickle",1500)),await e.wait(1400)}},rub:{lead:()=>!0,only:"rivals",first:(e,t)=>t.world.together.tired(t,e),mood:0,play:async(e,t)=>{let a=e.pet,
i=e.u,o=e.world.together,[s]=e.invite(!0,t);if(!s)return;let n=!!o.feud(a,t),r=await Sa(e,s,40,{room:30}),h=t.x,c=ow(e,h);await e._(s.do(async f=>{f.dir=r,await f.walk(A(h+r*(f.half+
30*i),...f.range()),"calm"),f.dir=r,f.loop(f.idle())})),await e.wait(500);for(let f of[-r,r])a.dir=f,a.loop(a.pick("quiet")),await e.wait(750);let l=a.pack.moves.sneak?{...a.pack.moves.
sneak,rate:2}:a.pack.moves.walk,k=e.music("tiptoe",{loop:!0,loud:.5});await e._(a.stride(h-r*3*i,l)),a.dir=r,await e._(Eh(e,a,c,0,.55)),k.stop(!0),await e._(s.do(async f=>(Gt(f,a.x),
f.loop(f.idle()),await f.wait(500)))),a.loop(a.pick("scared")),await e.wait(900),e.says(a,Ea.line[0],1700),await e._(a.stride(h-r*(a.half+9*i),a.pack.moves.walk)),a.dir=r,a.loop(a.
idle()),await e.wait(700),await e._(s.do(async f=>{await f.walk(h+r*3*i,"calm"),f.dir=-r,await Eh(e,f,c,.55,1),c.away(),await f.walk(h+r*(f.half+9*i),"calm"),Gt(f,a.x),f.loop(f.idle())},
14e3)),e.says(t,Ea.line[1],1800),await e.wait(1500),n&&o.settle(a,t),e.best?.([a,t]),Bo(e,a,3),Bo(e,t,3),s.do(f=>se(f,"tap",2400)),await e._(se(a,"tap",2400))}},shake:{lead:()=>!0,
only:"friends",mood:1,play:async(e,t)=>{let a=e.pet,[i]=e.invite(!0,t);if(!i)return;let o=await Sa(e,i,16);await e.wait(350),e.wait(500).then(()=>e.best?.([a,t])),await iw(e,i,o),i.
do(n=>se(n,"done",2e3)),await e._(se(a,"done",2e3));let s=e.guests.find(n=>n!==i&&n.here&&e.crowd.has(n.pet)&&!n.pet.roof);s&&(await e._(s.do(async n=>{for(let r=0;r<9;r++)n.dir=-n.
dir,await n.wait(90);await se(n,Ga(n,"woozy")?"woozy":"failed",1900)})),Gt(a,s.pet.x),i.do(n=>(Gt(n,s.pet.x),se(n,"tickle",1500))),await e._(se(a,"tickle",1500)))}},finish:{lead:()=>!0,
only:"friends",mood:1,play:async(e,t)=>{let a=e.pet,[i]=e.invite(!0,t);if(!i)return;let o=await Sa(e,i,56);e.react("notice"),await e.wait(400);for(let[s,n]of Ea.story)e.says(a,s,2700),
a.loop(a.pick(Ga(a,"tale")?"tale":"quiet")),await e.wait(1200),e.says(t,n,1900),n===Ea.story[0][1]&&e.best?.([a,t]),await e.wait(1900);a.dir=-o,i.do(s=>(s.dir=o,s.loop(s.idle()))),
a.loop(a.idle()),e.says(a,Ea.end,1700),e.says(t,Ea.end,1700),await e.wait(900),e.react("laugh"),i.do(s=>se(s,"done",2200)),await e._(se(a,"done",2200))}},keep:{lead:()=>!0,mood:0,play:async(e,t)=>{
let a=e.pet,i=e.u,[o]=e.invite(!0,t);if(!o)return;let s=await Sa(e,o,66,{room:4}),n=fc(a),[r,h]=s>0?[On(n,!1),On(n,!0)]:[On(n,!0),On(n,!1)],c=Ah(Ro,n,2),l=Ah(Ro,h,2);o.do(g=>(Gt(g,
a.x),g.loop(g.pick("quiet"))));let k=await e._(fi(e,a,c,-s));await e.walk(a.x+s*Math.max(0,(t.x-a.x)*s-t.half-26*i-k.far()),"carry");let f=await e._(k.down()),u=f.where();await e.wait(
300),f.away(0);let d=e.prop(l,u,e.ground.y,"",{of:a}),w=e.prop(r,u-s*4*i,e.ground.y-2*i,"",{of:a}),p=u-s*(Ro.w/2+r.w/2+2)*i;e.sound("crack",{x:u,loud:.5}),await e.walk(p-s*a.apart(
"gift"),"calm"),a.dir=s,await e.carry(320,g=>w.at(N(u-s*4*i,p,g),e.ground.y-2*i*(1-g)-9*i*q(g))),await e._(Ei(e,a,{picture:r,x:p,prop:w})),a.dir=s,a.loop(a.pick("quiet")),await e._(
o.do(async g=>{await g.walk(u+s*(g.half+(Ro.w/2+2)*i),"sneak"),Gt(g,u),await se(g,Ga(g,"hungry")?"hungry":"thinking",1800),g.loop(g.pick("quiet"))})),e.says(a,"That half is not for\
 you.",2200),e.best?.([a,t],d),await e.wait(1700),await e._(o.do(async g=>{g.dir=s,await g.walk(g.x+s*34*i),Gt(g,u),await Aa(g,2e3)})),a.loop(a.pick("asleep")),await e.wait(3200),await e.
_(se(a,"waking",1500));let m=pc(a)[0];m&&e.world.together.kept.set(a.id,{id:m.id,picture:h});let y=await e._(_n(e,a,d,l));await e._(Ms(e,a,y,-s))}},door:{lead:()=>!0,only:"friends",
mood:0,play:async(e,t)=>{let a=e.pet,i=e.u,o=e.world.together.kept.get(a.id),[s]=e.invite(!0,t);if(!s)return;let n=a.pack.moves.run||a.pack.moves.walk,r=t.x<a.x?-1:1;if(e.says(a,e.
pickOne("hello",Ea.back),1900),s.do(w=>(Gt(w,a.x),w.loop(w.pick("party")))),await e._(a.stride(A(t.x-r*(t.half+a.half)*1.05,...a.range()),{...n,rate:(n.rate||1)*1.7})),e.sound("thu\
mp",{x:a.x,loud:.4}),Gt(a,t.x),e.best?.([a,t]),s.do(w=>w.jump(w.ground,w.x,{high:18*i})),await e._(a.jump(a.ground,a.x,{high:24*i})),Gt(a,t.x),s.do(w=>(Gt(w,a.x),se(w,"tap",2400))),
await e._(se(a,"tap",2400)),o?.id!==t.id)return iw(e,s,Math.sign(t.x-a.x)||r);e.world.together.kept.delete(a.id);let h=t.x<a.x?-1:1,c=await e._(fi(e,a,Ah(Ro,o.picture,2),-h));e.says(
a,"I kept you half.",2200),await e.walk(t.x-h*(t.apart("gift")+c.far()),"carry");let l=await e._(c.down()),k=l.where();l.away(0);let f=e.prop(Ro,k,e.ground.y,"",{of:a}),u=e.prop(o.
picture,k,e.ground.y-2*i,"",{of:t});await e._(s.do(w=>(Gt(w,k),Ei(e,w,{picture:o.picture,x:k,prop:u})),12e3)),Bo(e,t);let d=await e._(_n(e,a,f,Ro));await e._(Ms(e,a,d,-h))}},standup:{
lead:e=>!!e.pack.sorry,needs:3,first:(e,t)=>t.world.together.others(t).some(a=>a!==e&&t.world.together.tie(e.id,a.id)==="friends"),mood:0,play:async(e,t)=>{let a=e.pet,i=e.u,o=e.world.
together,s=o.others(a,!0).filter(j=>j!==t),n=s.sort((j,M)=>o.mood(M,t)-o.mood(j,t))[0],[r]=e.invite(!0,t),[h]=n?e.invite(!0,n):[];if(!r||!h)return;let c=h.pet,[l,k]=a.range(),f=t.x-
l<k-t.x?1:-1,u=fc(t),d=A(t.x,l+t.half+(f<0?150*i:40*i),Math.max(l,k-t.half-(f>0?150*i:40*i)));de(e,Math.min(d-f*60*i,d+f*190*i),Math.max(d-f*60*i,d+f*190*i));let w=null,p=!1,m=null,
y=r.do(async j=>{await Be(j,e,d);let M=await fi(e,j,u,-f);await j.walk(d-f*M.far(),"carry"),w=await M.down(),await j.wait(500),await Xt(j,()=>p,9e3),await se(j,"scared",1500),j.loop(
j.pick("scared"))},3e4);if(h.do(async j=>{await Be(j,e,A(d+f*170*i,j.range()[0]+2*a.half+14*i,j.range()[1]-2*a.half-14*i),"walk"),j.dir=f,j.loop(j.idle())},12e3),await e.walk(A(d+f*
74*i,l,k)),a.dir=-f,a.loop(a.pick("quiet")),await Xt(a,()=>w||!r.here,16e3),!w)return;await e.wait(300);let g=e.music("chase",{loop:!0,loud:.6}),b=await e._(_n(e,a,w,u));p=!0;let v=h.
do(async j=>{Gt(j,a.x),j.loop(j.idle())}),_=c.x-f*(c.half+a.half+20*i);b.gone(),a.dir=f;let O=En(e,a,u,f);await e._(a.stride(_,{...a.pack.moves.carry,rate:2})),await e._(v),g.stop(),
e.sound("thump",{x:c.x}),e.quake?.(.3),a.loop(a.pack.moves.carry.id,{item:O.name,rate:.01,had:!0,steady:!0}),h.do(async j=>{e.says(j,"Give it back.",2e3),await(Ga(j,"stomp")?se(j,"\
stomp",2e3):Aa(j,2e3)),j.loop(j.idle())}),e.best?.([a,c]),await e.wait(2100),m=await e._(O.down()),a.loop(a.pick("scared")),await e.wait(700),e.react("gotcha");let x=m.where();e.kept=
null,await e._(a.jump(a.ground,A(c.x+f*(c.half+a.half+14*i),l,k),{high:c.high+12*i})),a.dir=f,a.loop(a.idle()),await e._(y),await e._(r.do(async j=>{await j.walk(x-f*j.apart("gift"),
"run"),j.dir=f,await Ei(e,j,{picture:u,x,prop:m}),Gt(j,c.x),await se(j,"tap",1800)},16e3)),Bo(e,c,4),h.do(j=>(Gt(j,t.x),se(j,"tap",2e3))),o.bond(c,t,1,{kind:"help"}),o.bond(a,t,-1,
{kind:"rob"}),await e._(Aa(a))}}};var vs=(e,t,a,i)=>({lead:o=>[e,t].includes(o.pack.id),with:(o,s)=>[e,t].includes(o.pack.id)&&o.pack.id!==s.pack.id,only:"friends",mood:1,play:async(o,s)=>{let[n]=o.invite(!0,s);if(!n)
return;let r=[o.pet,s];await a(o,r.find(h=>h.pack.id===e),r.find(h=>h.pack.id===t),Na(o,[n]),n)},...i}),v3=Se(46,26,(e,t)=>{let a=Math.min(...[[23,13,12],[11,17,9],[35,16,10],[17,9,
8],[30,8,7]].map(([i,o,s])=>Math.hypot(e-i,t-o)-s));return a>0?null:a>-2||t>21?"#d9d8eaE0":"#f3f1faF0"}),O3=(e,t,a,i=10,o=26)=>{for(let s=0;s<i;s++){let n=[t[0]+He(-3,3)*e.u,t[1]],
r=[a[0]+He(-8,8)*e.u-n[0],a[1]+He(-4,4)*e.u-n[1]];e.bit(...n,{color:Z(["#5bb8ff","#8fd4ff","#c8ecff"]),size:2*e.u,delay:s*60,ms:620,to:Array.from({length:6},(h,c)=>{let l=(c+1)/6;return[
r[0]*l,r[1]*l-o*e.u*q(l)]})})}},cw=(e,t,a,i)=>e.every(45,()=>{if(!a())return;let o=t.x+He(-.7,.7)*t.half,s=i(o);e.bit(o,t.y-2*e.u,{color:Z(["#5bb8ff","#8fd4ff","#3f8fe0"]),size:2*e.
u,ms:330,to:[[0,s-t.y,1]],easing:"ease-in"}),Math.random()<.4&&e.bit(o,s,{color:"#c8ecff",size:1.6*e.u,delay:330,ms:220,to:[[He(-6,6)*e.u,-5*e.u,0]]})}),Sh=(e,t,a,i=900)=>{let[o,s]=[
e.x,e.y];return Gt(e,t),e.air=!0,e.on="",e.loop(e.pack.moves.fly?.id||e.pick("leap")),e.over(i,n=>{e.x=N(o,t,Q(n)),e.y=N(s,a,Q(Math.min(1,n*1.2)))})},_3=["#c25a3c","#d16a48","#b54f\
35"],yc=9,qi=5,Bh=3,Os=6,jh=86,Rh=(e,t=0)=>{let a=jh,i=Os*qi,o=Se(a,i,()=>null),s=34,n=(c,l,k)=>{for(let f=0;f<yc;f++)for(let u=0;u<qi;u++){let d=Math.round(c)+f,w=l+u;d<0||d>=a||w<
0||w>=i||(o.px[w*a+d]=f===yc-1||u===qi-1?"#3a2320":u?_3[k%3]:"#e58a66")}};for(let c=0;c<e;c++){let l=Math.floor(c/Bh);n(s+c%Bh*yc+(l%2?4:0),i-(l+1)*qi,c*2+l)}let r=[[0,0],[10,0],[20,
0],[4,1],[14,1],[9,2]];for(let c=0;c<Math.ceil((Bh*Os-e)/3);c++)n(r[c][0],i-(r[c][1]+1)*qi,c);return t?Se(a,i,(c,l)=>{let k=Math.round(i*t*(.88+.12*Math.sin(c*.55)*(1-t))),f=l>=k?o.
px[(l-k)*a+c]:null,u=Math.abs(c-s-15)/(8+24*t);return u<1&&i-1-l<(1-u*u)*6*t?u>.86||l===i-1?"#8a3d29":(c+l)%7?"#c0603f":"#d97f5c":f}):o},W3=Je({k:jo,y:"#ffd45e",o:"#d9a441"},"..kk.\
............kkk....",".kyykk...........kyykk..","kyyyykkkkkkkkkkkkkyyyykk","kyyyyyyyyyyyyyyyyyyyyyyk","kooookkkkkkkkkkkkkooookk",".kookk...........kookk..","..kk.............kkk...\
."),mc={sauna:vs("cobble","moby",async(e,t,a,i,o)=>{let s=e.u;await Sa(e,o,34,{room:14});let n=(t.x+a.x)/2,r=Math.abs(t.x-a.x)+t.half+a.half,h=[];i(t,c=>(Gt(c,a.x),c.loop("glow"))),
e.sound("fire",{x:t.x,loud:.6}),await e.wait(900);for(let c=0;c<3;c++){let l=i(a,f=>(Gt(f,t.x),f.play("spout",{rate:1.7})));await e.wait(800);let k=[t.x,t.y-t.high*.8];O3(e,[a.x,a.
y-a.high],k,12),await e.wait(600),e.sound("splash",{x:t.x,loud:.5}),e.sound("groan",{x:t.x,loud:.2,pitch:2});for(let f=0;f<4;f++){let u=c*4+f,d=e.prop(v3,...k,"pxm-front"),w=[n+((u*
5%12+.5)/12-.5)*(r+40*s),e.ground.y-[0,14,30,6][u%4]*s+4*s],p={e:d,to:w,k:u};h.push(p),e.wait(f*170).then(()=>e.carry(1300,m=>d.at(N(k[0],w[0],Q(m)),N(k[1],w[1],Q(m)),0,0,.15+1.15*
Q(m)))),d.at(...k,0,0,.15)}await e._(l),i(a,f=>f.loop(f.idle()))}e.tick(c=>{if(h.over)return!1;for(let{e:l,to:k,k:f}of h)I()>h.from&&l.at(k[0]+Math.sin(c/900+f)*4*s,k[1],0,0,1.3);return!0}),
h.from=I()+900,await e.wait(700),e.says(a,"Aaah.",1700),await e.wait(1300),e.says(t,"Aaah.",1700),e.best?.([t,a]),await e.wait(1100),e.react("notice"),await e.wait(2600),h.over=!0,
e.sound("whoosh",{x:n,loud:.4}),e.carry(1900,c=>{for(let{e:l,to:k,k:f}of h)l.at(k[0]+(k[0]-n)*.4*c,k[1]-(30+f%4*9)*s*c*c,0,0,1.3),l.el.style.opacity=1-Q(Math.max(0,c*1.3-.3))}),await e.
wait(1500),i(t,c=>se(c,"thanks",2400)),await i(a,c=>se(c,"done",2400)),e.world.count(t,"sauna")}),siesta:vs("bruno","gus",async(e,t,a,i,o)=>{let s=e.u;e.star=a,await Sa(e,o,14,{room:20}),
i(t,k=>(Gt(k,a.x),k.loop("bathnap"))),await e.wait(700),await i(a,k=>(Gt(k,t.x),se(k,"thinking",1500))),await i(a,k=>k.play("yawn",{rate:1.3}));let n=[t.x-t.dir*9*s,t.y-21*s],r=!0,
h=i(a,async k=>{await _e(k,...n,26*s),e.sound("thump",{x:t.x,loud:.3}),k.dir=t.dir,k.loop("sleep",{shadow:!1}),await k.every(()=>([k.x,k.y]=n,!r)),await k.play("stretch",{rate:1.4,
shadow:!1}),await _e(k,A(t.x-t.dir*(t.half+k.half+8*s),...k.range(e.ground)),e.ground.y,16*s,520),k.land(e.ground,k.x),Gt(k,t.x),await se(k,"tap",2e3)},3e4);await e.wait(1600);let c=e.
music("musicbox",{loop:!0,loud:.35});e.best?.([t,a]);let l=e.guests.find(k=>k!==o&&k.here&&e.crowd.has(k.pet)&&!k.pet.roof&&k.pet.key===e.pet.key);l&&(e.kept=null,l.do(async k=>{let f=Math.
sign(t.x-k.x)||1;e.says(k,"Shh.",1500,{loud:.3}),await k.wait(900),await k.walk(A(t.x-f*(t.half+k.half+(f===t.dir?2*a.half+24*s:30*s)),...k.range()),"sneak"),Gt(k,t.x),e.says(k,"He\
 is asleep. Finally.",2300,{loud:.3}),k.loop(k.pick("quiet"))},14e3)),await e.wait(l?8500:6e3),c.stop(),r=!1,await h,await i(t,k=>k.act("waking",{rate:1.2}))}),cycle:vs("nimbo","mo\
by",async(e,t,a,i,o)=>{let s=e.u;await Sa(e,o,10,{room:10});let n=yn(e,a),r=0,h=!1,c=!1,l=!1;i(a,f=>(Gt(f,t.x),n.blow()));let k=i(t,async f=>{await Sh(f,a.x,a.y-a.high-26*s),h=!0,f.
loop("hover",{shadow:!1}),await f.every(()=>(f.x+=(n.middle()-f.x)*.2,f.y+=(Math.min(n.top(),a.y-a.high-14*s)+3*s-f.y)*.16,c));let u=f.x<(e.ground.x0+e.ground.x1)/2?1:-1;await Sh(f,
A(a.x+u*(a.half+f.half+8*s),...f.range(e.ground)),e.ground.y,800),f.land(e.ground,f.x),Gt(f,a.x)},32e3);if(cw(e,t,()=>l,()=>a.y-a.high*.85),await e._(Xt(e.pet,()=>h||!o.here,4e3)),
!h)return n.away();for(let f=0;f<3;f++){e.sound("splash",{x:a.x,loud:.5});let u=r;await e.carry(1e3,d=>n.level=r=N(u,.95,Q(d))),await e.wait(500),f===1&&e.best?.([t,a]),l=!0,i(t,d=>d.
pack.anims.pour&&(d.air=!0)),t.loop("pour",{shadow:!1}),await e.carry(1500,d=>n.level=r=N(.95,.15,Q(d))),l=!1,t.loop("hover",{shadow:!1}),await e.wait(250),f===0&&e.says(a,"Again!",
1500)}await e.carry(300,f=>n.level=r*(1-f)),n.away(),c=!0,i(a,f=>f.loop(f.idle())),await k,Ma(e,a.x,a.y-a.high,12),i(t,f=>se(f,"tap",2200)),await i(a,f=>se(f,"tickle",2200))}),repairs:vs(
"brick","nook",async(e,t,a,i,o)=>{await Sa(e,o,26),i(a,c=>(Gt(c,t.x),c.loop("idle"))),await i(t,c=>(Gt(c,a.x),c.play("knock",{rate:1.5}))),e.says(t,"Load-bearing?",2200),i(t,c=>c.loop(
c.idle())),await e.wait(1700),e.says(a,"Always was.",2e3),await e.wait(1500);let s=i(t,c=>c.play("hammer",{rate:2}),12e3);if(e.wait(2300).then(()=>e.best?.([t,a])),await s,await i(
t,c=>se(c,"done",2e3)),!Ga(a,"give")||!a.pack.foods.some(c=>c.id==="soup"))return;let n=a.pack.thing("soup"),r=t.pack.foods.find(c=>c.id==="soup"),h;await i(a,async c=>{Gt(c,t.x),h=
await En(e,c,n,c.dir).down(),c.loop(c.idle())}),await i(t,async c=>{let l=h.where(),k=Math.sign(l-c.x)||1;await c.walk(l-k*c.apart("soup",r.eat),"calm"),c.dir=k,h.away(0);let f=await c.
grab("soup",r.eat);await c.play(r.eat,{item:"soup",dir:k,skip:f||r.skip,rate:1.6})},16e3),e.says(t,"Load-bearing soup.",2300),Bo(e,a,4),i(t,c=>c.loop(c.idle())),await i(a,c=>se(c,"\
tap",2400))}),weathercock:vs("rollo","nook",async(e,t,a,i,o)=>{let s=e.u;e.star=t,await Sa(e,o,20,{room:20}),i(a,m=>(Gt(m,t.x),m.loop("idle")));let n=Math.sign(a.x-t.x)||1,r=()=>a.
y-nw(a),h=!1,c=!1,l,k=i(t,async m=>{l=await fi(e,m,W3,-n),await m.walk(a.x-n*(a.half+m.half+6*s),"carry");let[y,g]=[m.x,m.y];m.air=!0,m.on="",m.dir=n,m.loopLeap(),e.sound("hop",{x:m.
x}),await m.over(620,v=>{m.x=N(y,a.x,v),m.y=N(g,r(),v)-26*s*q(v)}),e.sound("thump",{x:a.x,loud:.4}),m.loop(m.pack.moves.carry.id,{item:m.item,rate:.01,had:!0,steady:!0,shadow:!1}),
h=!0,await m.every(()=>(m.x=a.x,m.y=r(),c)),m.dir=-n;let b=A(a.x-n*(a.half+m.half+12*s),...m.range(e.ground));m.loopLeap(),await m.over(560,v=>{m.x=N(a.x,b,v),m.y=N(r(),e.ground.y,
v*v)-14*s*q(v)}),m.land(e.ground,b),await Ms(e,m,l,-n)},4e4),f=I();for(;!h&&o.here&&I()-f<2e4;)await e.wait(100);if(!h)return;let u=m=>{e.sound("wind",{x:a.x,loud:.5});for(let y=0;y<
9;y++)e.bit(a.x-m*He(40,90)*s,r()-He(-20,40)*s,{color:Z(["#ffffffb0","#dfe8ffb0"]),size:1.5*s,delay:y*45,ms:700,to:[[m*He(90,160)*s,He(-5,5)*s,0]]})};await e.wait(500),e.best?.([t,
a]);for(let m of[-n,n,-n])u(m),await e.wait(380),t.dir=m,e.sound("squeak",{x:t.x,loud:.4}),await e.wait(900);u(n);for(let m=0;m<9;m++)t.dir=-t.dir,await e.wait(80+m*22);e.says(t,"I\
t will rain.",2100),await e.wait(2500);let[d,w]=[t.x+t.dir*5*s,t.y-t.high],p=Math.max(e.screen.y0,w-130*s);e.bit(d,p,{color:"#5bb8ff",size:3*s,ms:620,to:[[0,w-p,1]],easing:"ease-in"}),
await e.wait(620),e.sound("drip",{x:d}),Ma(e,d,w,7,14),await e.wait(500),e.says(t,"See?",1500),await e.wait(1300),c=!0,await k,await i(a,m=>(Gt(m,t.x),se(m,"tap",2200)))}),fence:vs(
"brick","nimbo",async(e,t,a,i,o)=>{let s=e.u;await Sa(e,o,92,{room:4});let n=Math.sign(a.x-t.x)||1,r=y=>n>0?y:Se(y.w,y.h,(g,b)=>y.px[b*y.w+y.w-1-g]),h=Bh*Os,c=Se(29,15,(y,g)=>Rh(0).
px[(g+Os*qi-15)*jh+y]),l;i(a,y=>(Gt(y,t.x),y.loop(y.pick("quiet"))));let k=t.x;await i(t,async y=>{let g=await fi(e,y,c,-n);await y.walk(k,"carry");let b=await g.down();e.sound("cl\
atter",{x:y.x});let v=b.where()+n*(jh/2-14.5)*s;l=e.prop(r(Rh(0)),v,e.ground.y,"",{of:y}),b.away(0)},2e4);let f={n:0};await i(t,async y=>{y.dir=n;for(let g=1;g<=h;g++){let b=y.y;y.
loop(y.pick("quiet")),await y.over(g<7?260:170,v=>y.y=b-4*s*q(v)),y.y=b,l.show(r(Rh(f.n=g)).px),e.sound("clink",{x:l.where(),loud:.4,pitch:.9+g*.02})}},2e4),e.says(t,"Finally. Peac\
e.",1900),await i(t,y=>se(y,"done",2e3));let u=l.where()+n*(49-jh/2)*s,d=!1,w=0,p="wall";await i(a,y=>Sh(y,u,e.ground.y-(Os*qi+24)*s),5e3),a.loop("hover",{shadow:!1}),await e.wait(
900),cw(e,a,()=>d,()=>p==="wall"?e.ground.y-Os*qi*s*(1-w):t.y-t.high*.85),a.loop("pour",{shadow:!1}),e.sound("splash",{x:u,loud:.5}),d=!0,i(t,y=>y.loop(y.pick("scared"))),await e.wait(
700),e.best?.([t,a],l);let m=0;await e.carry(2600,y=>{w=y,!(y-m<.06&&y<1)&&(m=y,l.show(r(Rh(h,Math.max(.01,y))).px))}),p="him",await i(a,y=>{let g=y.x;return y.over(900,b=>y.x=N(g,
t.x,Q(b)))}),await i(t,y=>y.act(Ga(y,"wet")?"wet":"failed",{rate:1.6}),8e3),d=!1,await i(a,async y=>{await Sh(y,A(t.x+n*(t.half+60*s),...y.range(e.ground)),e.ground.y),y.land(e.ground,
y.x),Gt(y,t.x),y.loop(y.idle())}),e.says(t,"That was a wall.",2e3),await e.wait(1700),e.says(a,"Now it is a puddle.",2100),await e.wait(1500),e.react("laugh"),i(a,y=>se(y,"tickle",
2e3)),await i(t,y=>(y.dir=-n,Aa(y)))},{only:"rivals",mood:0,longest:9e4})};var Ke=async(e,t,a,i=1900)=>{t.say(a,null,i),e.voice(t),await e.wait(i)},ca=e=>e.loop(e.pick("quiet")),E3=e=>{let{W:t,feet:a}=e.pack,i=kr(e.player.pic);for(let o=0;i&&o<a.y;o++)if(i[o*
t+a.x])return(a.y-o-2)*e.cell;return e.high},gc=async(e,t,a,i=460)=>{await _e(e,A(a,...e.range()),t.ground.y,16*t.u,i),e.land(t.ground,e.x)},kw={bridge:{nice:!0,for:["brick:bridge"],
play:async(e,t)=>{let a=e.pet,i=t.pet,o=33*a.cell,s=36*a.cell,n=47*a.cell+i.half;await e.walk(e.inside(a.x,n+i.half));let r=i.x<a.x?-1:1,h=e.play("bridge",{stay:[76,98],closed:!0});
await e._(t.do(async k=>{await We(k,e,A(a.x+r*n,...k.range()),"walk"),k.dir=-r,ca(k)})),await ve(e,74);let c=!1,l=t.do(async k=>{await _e(k,a.x+r*s,a.y-o,24*e.u),k.dir=-r;let f=async u=>{
let d=k.x;k.loop(k.pack.moves.walk.id),await k.over(Math.abs(u-d)/(26*e.u)*1e3,w=>{k.x=N(d,u,w)})};await f(a.x),ca(k),e.best([a,k]),await k.wait(500);for(let u=0;u<2;u++)await k.over(
380,d=>{k.y=a.y-o-9*e.u*q(d)}),e.shake(3),e.sound("thump",{x:k.x,loud:.8}),e.sound("creak",{x:a.x,loud:.5});await k.wait(700),e.endShot(),await f(a.x-r*s),await gc(k,e,a.x-r*n),k.dir=
r,c=!0,ca(k)},24e3);await e._(Xt(a,()=>c,2e4)),await e._(l),a.player.go(100),await e.wait(3700),await h,Le(a,i),e.react("laugh"),e.set(a.pick("unmoved")),await Ke(e,a,"That is two \
coins."),await e._(t.do(async k=>{await k.act("scared",{rate:1.3}),k.dir=-r,await k.stride(r<0?k.range()[1]:k.range()[0],xc(k))}))}},statue:{for:["brick:thinker"],play:async(e,t,a)=>{
let i=e.pet,o=t.pet,s=34.5*i.cell,[n,r]=ya(i,o,be(i,o,1.4)),h=e.play(a,{stay:[78,100],seat:!0});await e._(t.do(async l=>{await We(l,e,r,"walk"),l.dir=-n,ca(l)})),await ve(e,78),await e.
_(t.do(async l=>{await _e(l,i.x,i.y-s,26*e.u),l.dir=i.dir,ca(l),await l.wait(1100),await l.act("thinking"),ca(l)},14e3)),i.player.go(102),await ve(e,134);let c=t.do(async l=>{l.loop(
l.pick("scared")),await l.wait(260),await gc(l,e,r),l.dir=-n,ca(l)});await h,await e._(c),e.react("ouch"),Le(i,o),e.set(i.pick("unmoved")),await Ke(e,i,"I nearly had it. Since 1904\
.",2300),await e._(t.do(l=>l.act("tickle")))}},dance:{nice:!0,for:["brick:shuffle"],play:async(e,t,a)=>{let i=e.pet,o=t.pet,s=be(i,o,1)+26*i.cell;await e.walk(e.inside(i.x,i.half+20*
i.cell));let[n,r]=ya(i,o,s),h=e.play(a,{stay:[44,92],duel:!0});await e._(t.do(async f=>{await We(f,e,r,"walk"),f.dir=-n,ca(f),await f.wait(900),f.loop(f.pick("party"))})),await e.wait(
2200);let[c,l]=o.range(),k=i.x-n*s;k>=c&&k<=l&&await e._(t.do(async f=>{await f.jump(e.ground,k,{high:i.high+18*e.u}),f.dir=n,f.loop(f.pick("party"))})),await e.wait(2e3),await ve(
e,88),i.player.go(93),await ve(e,97),t.do(ca),await h,Le(i,o),await e.all([e._(i.act("done")),t.do(f=>f.act("done"))]),e.world.together.bond(o,i,2)}},agree:{for:["brick:right"],play:async(e,t,a)=>{
let i=e.pet,o=t.pet,[s,n]=ya(i,o,be(i,o,1.5));i.dir=s;let r=e.play(a,{stay:[26,46],asked:!0});await e._(t.do(async h=>{await We(h,e,n,"walk"),h.dir=-s,ca(h)})),i.player.opts={...i.
player.opts,dir:void 0},await Ke(e,o,"The moon is a lamp."),i.player.go(48),i.player.stay=[96,114],await e.wait(3e3),await Ke(e,o,"You owe me ten coins."),i.player.go(117),await ve(
e,160),i.player.go(94),i.player.stay=[96,114],await e.wait(500),await Ke(e,o,"You are always wrong."),await e.wait(1700),e.react("laugh"),i.player.go(117),await r,await e._(t.do(h=>h.
act("tickle"))),e.set(i.pick("unmoved")),await e.wait(900)}},count:{for:["nimbo:strawberry"],by:e=>!!e.pack.hands,play:async(e,t,a)=>{let i=e.pet,o=t.pet,s=i.pack.props.berry,n=34.5*
i.cell,r=n+20*i.cell+o.half,[h,c]=o.range(),l=o.x<i.x?-1:1;(l>0?i.x+r>c:i.x-r<h)&&(l=-l),(l>0?i.x+r>c:i.x-r<h)&&await e.walk(A(l>0?c-r:h+r,...i.range())),i.dir=l;let k=e.play(a,{stay:[
203,206],kept:!0});await e.wait(4200);let f=t.do(async b=>{await We(b,e,A(i.x+l*r,...b.range()),"walk"),b.dir=-l,ca(b)});await ve(e,203),await e._(f),await Ke(e,o,"Three.",1700);let u=i.
x+l*n,d=i.y,w=o.pack.hands.at[1]>-3,p=w?[8,s.h-2]:[8,3],m=Ch(o,"berry",{...s,grip:p}),y=e.prop(s,u,d,"",{of:[i,o],cell:i.cell});i.player.opts={...i.player.opts,taken:!0};let g=t.do(
async b=>{b.dir=-l;let v=Math.abs(De(b)[0]-b.x);await b.walk(A(u+l*v,...b.range())),b.dir=-l,b.loop(b.pack.moves.carry.id,{item:"nothing",stay:[0,1]}),await b.wait(320),await b.over(
380,_=>{let[O,x]=De(b),j=N(1,b.cell/i.cell,Q(_));y.at(N(u,O,Q(_)),N(d,x+(s.h-p[1]-.5)*i.cell,Q(_)),0,0,j)}),m&&(b.item="berry",b.loop(b.pack.moves.carry.id,{item:"berry",stay:[0,1]})),
y.away(0),e.sound("pop",{x:b.x}),await b.wait(500),b.say("And now there are none.",null,2200),e.voice(b),await b.wait(900),b.dir=l,await b.stride(l>0?b.range()[1]:b.range()[0],{...b.
pack.moves.carry,rate:3}),await b.duck(),b.item=null,await b.wait(700),await b.rise(),await b.act("tickle")},26e3);await e._(Xt(i,()=>o.dir===l,9e3)),i.player.go(207),await k,e.react(
"laugh"),e.set(i.pick("thinking")),await e.wait(1900),e.set(i.idle()),await Ke(e,i,"Two."),await e._(g)}},ride:{nice:!0,for:["nimbo:kinto"],play:async(e,t,a)=>{let i=e.pet,o=t.pet,
s=e.u,[n,r]=ya(i,o,be(i,o,1.3)),h=e.world.together.mood(i,o)>-3&&(o.pack.heavy||0)<1,c=e.play(a,{stay:[58,118],rider:!0});await e._(t.do(async p=>{await We(p,e,r,"walk"),p.dir=-n,ca(
p)})),await ve(e,52);let l=()=>i.y-E3(i);if(await e._(t.do(async p=>{await _e(p,i.x,l,26*s),p.dir=i.dir,p.loop(p.pick(h?"party":"done"))})),!h){let p=o.y;await e.carry(420,y=>{p=l(),
o.y=p,o.x=N(o.x,i.x,y)}),await e._(t.do(async y=>{e.sound("slide",{x:y.x}),y.loop(y.pick("scared")),await y.over(520,g=>{y.y=N(p,e.ground.y,g*g)}),y.land(e.ground,y.x)})),e.react("\
ouch"),e.quake(.5);let m=t.do(async y=>{await y.wait(700),await y.walk(r),y.dir=-n,await bc(y)});await Ke(e,i,"Only for the pure of heart.",2300),i.player.go(120),await c,await e._(
m),e.world.together.bond(o,i,-1);return}let k=!0;e.tick(()=>k?(o.x=i.x,o.y=l(),o.dir=i.dir,!0):!1);let[f,u]=i.range(),d=i.x,w=i.dir;Math.abs((w>0?u:f)-i.x)<60*s&&(w=-w);for(let p of[
w>0?u:f,A(d-w*30*s,f,u),d]){let m=i.x;Math.abs(p-m)<4*s||(i.dir=p<m?-1:1,e.sound("wind"),await e.carry(Math.max(700,Math.abs(p-m)/(95*s)*1e3),y=>{i.x=N(m,p,Q(y))}))}k=!1,await e._(
t.do(async p=>{await gc(p,e,ya(i,p,be(i,p,1.25))[1]),Le(p,i),ca(p)})),i.player.go(120),await c,Le(i,o),await e.all([e._(i.act("thanks")),t.do(p=>p.act("done"))]),e.world.together.bond(
o,i,3)}},hydrants:{nice:!0,for:["nimbo:captcha"],by:e=>e.pack.id==="brick",play:async(e,t,a)=>{let i=e.pet,o=t.pet,s=i.cell,n=i.pack.props.hydrants,r=36*s,h=r+2*Math.max(i.half,o.half),
c=A(i.x+(o.x<i.x?-1:1)*(r+i.half),e.ground.x0+h,Math.max(e.ground.x0+h,e.ground.x1-h)),l=o.x<i.x?-1:1,k=A(c-l*(r+i.half),...i.range()),f=A(c+l*(r+o.half),...o.range()),u=()=>{i.dir=
l,e.set(i.pick("quiet")),t.do(y=>{y.dir=-l,ca(y)})},d=()=>{e.set("stare"),t.do(y=>y.loop("stare"))},w=null,p=y=>{let g=w;w=e.prop(n(y),c,e.ground.y,"",{of:[i,o],cell:s}),g?.away(0),
e.world.sounds.effect(y.on?"tick":"pop",{x:c})};await e.all([e.walk(k),e._(t.do(async y=>We(y,e,f,"walk")))]),u(),w=e.prop(n({}),c,e.ground.y,"",{of:[i,o],cell:s}),w.at(c,e.ground.
y,w.h),await e.carry(700,y=>w.at(c,e.ground.y,w.h*(1-Q(y)))),await e.wait(900);let m=[];e.play(a,{at:44,stay:[104,105],board:!0});for(let[y,g]of[6,5,4,1].entries())y===3&&i.player.
go(84),await ve(e,[61,79,97,97][y]),m.push(g),p({on:m}),await e.wait(120);i.player.stay=[104,105],await Ke(e,i,"Four.",1300),await Ke(e,o,"Five.",1300),await Ke(e,i,"That one is a \
bin.",1700),t.do(y=>y.loop("knock",{side:!0})),await e.wait(420),p({on:[...m,8]}),await Ke(e,o,"It has a hat.",1500),i.player.play(a,{at:90,stay:[92,102],board:!0,rate:2}),t.do(y=>y.
loop("knock",{side:!0,at:5,stay:[5,23],rate:1.6}));for(let[y,g]of[600,480,340,240,180,140,120,120].entries())p({on:y%2?[...m,8]:m}),await e.wait(g);p({page:"wrong"}),e.sound("buzz",
{x:c}),e.shake(3),u(),await e.wait(900),d(),await e.wait(1500),await Ke(e,i,"It was never three.",1700),await Ke(e,o,"Finally we agree.",1700),p({page:"robot"}),u(),await e.wait(1300),
d(),e.sound("sting"),e.wait(900).then(()=>e.sound("cricket")),await e.wait(1900),await Ke(e,o,"I am a brick.",1500),await Ke(e,i,"I am the weather.",1600),p({page:"ok"}),e.sound("b\
ell",{x:c}),u(),await e.wait(1500),await e.carry(600,y=>w.at(c,e.ground.y,w.h*Q(y))),w.away(0),await e.all([e._(i.act("done")),t.do(y=>y.act("done"))]),e.world.together.bond(o,i,2)}},
bolt:{for:["nimbo:zeus"],play:async(e,t)=>{let a=e.pet,i=t.pet,o=e.u,s=40*a.cell+i.half*.3,[n,r]=i.range(),h=i.x<a.x?-1:1;(h>0?a.x+s>r:a.x-s<n)&&(h=-h),(h>0?a.x+s>r:a.x-s<n)&&await e.
walk(A(h>0?r-s:n+s,...a.range())),a.dir=h;let c=e.play("zeus",{stay:[38,54],guest:!0}),l=A(a.x+h*s,...i.range());await e._(t.do(async k=>{await We(k,e,l,"walk"),k.dir=-h,ca(k)})),await ve(
e,38);for(let k=0;k<2;k++)a.player.go(k?56:void 0),i.pack.insulated?(await ve(e,87),e.sound("crackle",{x:i.x}),e.burst(i.x,i.y-i.high*.5,["#ffe168","#ffffff"],16,48*o,2*o),t.do(f=>f.
loop(f.pick("unmoved"))),await e.wait(700),await Ke(e,i,k?"Was that the second one?":"That tickled.",1600)):(await ve(e,78),await e._(t.do(async f=>{f.loop(f.pick("leap")),f.air=!0,
f.on="",e.sound("hop",{x:f.x}),await f.over(900,u=>{f.y=e.ground.y-48*o*Math.min(1,1.5*q(u))}),f.land(e.ground,f.x),f.loop(f.pick(k?"party":"quiet"))})),await Ke(e,i,k?"Missed agai\
n.":"Missed.",1300)),k||await ve(e,104);await c,e.react("laugh"),await e._(a.act("failed")),await e._(t.do(k=>k.act("tickle")))}}};var Te=(e,t)=>e+Math.random()*(t-e),ti=(e,t)=>!!e.pack.states[t],ma=(e,t)=>!!e.pack.anims[t],fw=e=>e.act(ti(e,"shout")?"shout":"hello",{rate:1.3}),bc=e=>e.act(ti(e,"snubbed")?"snub\
bed":"failed"),xc=e=>e.pack.moves.flee||e.pack.moves.run||e.pack.moves.walk,Le=(e,t)=>{e.dir=t.x<e.x?-1:1},be=(e,t,a=1)=>(e.half+t.half)*a,A3=(e,t)=>e.pack.total(t)/e.pack.fps(t),ve=(e,t,a=e.
pet)=>e._(Xt(a,()=>a.player.f>=t,2e4)),dw=(e,t)=>[e.x+t.from[0]*e.cell,e.y-t.from[1]*e.cell],S3=({w:e,h:t,px:a,grip:[i,o]})=>({w:t,h:e,px:Array.from({length:e*t},(s,n)=>a[(t-1-n%t)*
e+Math.floor(n/t)]),grip:[t-1-o,i]}),R3=({w:e,h:t,px:a,grip:[i,o]})=>({w:e,h:t,px:[...a].reverse(),grip:[e-1-i,t-1-o]}),B3=(e,t)=>e.pack.hands?.up?R3(t):S3(t),Ch=(e,t,a)=>{let i=e.
pack.hands;return i?(i.items[t]??=(o,s,n)=>{let r=Math.round(s+i.at[0])-a.grip[0],h=Math.round(n)>=Ur(e.pack)?Math.round(n)-a.h+1:Math.round(n+i.at[1])-a.grip[1],c=()=>{let l=(f,u)=>i.
cell&&Math.abs(u-a.grip[1])<3&&i.cell(o,r+f,h+u);a.px.map((f,u)=>f&&!l(u%a.w,Math.floor(u/a.w))&&f).forEach((f,u)=>f&&i.rect(o,r+u%a.w,h+Math.floor(u/a.w),1,1,f))};i.whole?i.whole(
s,n,c):c()},i.items[t].grip=i.at,!0):!1},ya=(e,t,a)=>{let[i,o]=e.range(),s=t.x<e.x?-1:1;return(s>0?e.x+a>o:e.x-a<i)&&(s=-s),[s,A(e.x+s*a,...t.range())]},We=async(e,t,a,i="run")=>(t.
enter(e),e.key!==t.pet.key?e.jump(t.ground,a):Math.sign(a-t.pet.x)!==Math.sign(e.x-t.pet.x)?e.jump(t.ground,a,{high:t.pet.high+14*t.u}):e.walk(a,i)),uw=async(e,t)=>{let a=e.pet;await ve(
e,80),Ma(e,a.x+a.dir*36*a.cell,e.ground.y-2*e.u,14,18),Ch(a,"minnow",{...pw,grip:[4,2]}),await e.play(a.pick("take"),{item:"minnow",dir:a.dir}),a.loop(a.pack.moves.carry.id,{item:"\
minnow",rate:.6}),e.says(a,"Got it!",1500);for(let i=0;i<2;i++){let o=a.y;e.sound("hop"),await e._(a.over(330,s=>a.y=o-12*e.u*q(s))),a.y=o}return await e.wait(700),i=>e.play(t,{at:80,
stay:[84,108],had:!0,steady:!0,dry:!0,...i})},j3=(e,t,a,i,o=["#8fd8ff","#5bb6f2","#d8f3ff"])=>{let s=I(),n=0;e.tick(r=>{if(r-n<34)return r-s<i;n=r;let[h,c]=t(),[l,k]=a(),f=l-h+Te(-14,
14)*e.u,u=k-c;return e.bit(h,c,{color:Z(o),size:2*e.u,ms:620,to:[[f*.3,Math.min(0,u)-16*e.u],[f*.7,Math.min(0,u)-14*e.u],[f,u,.8]]}),r-s<i})},C3=(e,t,a=16)=>{for(let i=0;i<a;i++)e.
bit(t.x+Te(-1,1)*t.half,t.y-Te(0,.5)*t.high,{color:Z(["#ffffff","#dfe6ee","#c3ccd6"]),size:Te(3,6)*e.u,delay:Te(0,900),ms:Te(700,1300),to:[[Te(-10,10)*e.u,-Te(20,44)*e.u,0]]})},di="\
#8b97c9",Ha="#241822",ww=["#ffe168","#ff9a3d","#f0503c"],N3=Je({o:"#241822",m:"#9aa0b8",l:"#e4e7f4"},"...ooo...","...o.o...","...ooo...","...olo...","oo.olo.oo","olooloolo","omolol\
omo",".ommlmmo.","..ooooo.."),pw=Je({o:"#5a3a10",a:"#ffd23f",b:"#e8a02a",k:"#241822"},".oooo.oo","oaaaaoao","oakaabbo","obbbboao",".oooo.oo"),T3=Je({o:"#241822",w:"#f4f1ea",d:"#c9c\
2b6",y:"#f2c14e",Y:"#d99a2b",r:"#d8483f"},"......rryyrr......","....yyYyyyYyyy....","...yyyyYyyyYyyy...","owwwwwwwwwwwwwwwwo",".oddddddddddddddo.","...oooooooooooo...");var Mc={...kw,...Hu,spotlight:{nice:!0,play:async(e,t,a)=>{let i=e.pet,o=t.pet,s=e.u,n=Math.max(i.half,o.half)*3,r=Math.min(e.ground.y-e.screen.y0,Math.max(i.high,o.high)*2.6),h=e.
ground.y;e.shade(.4);let c=e.box(0,0,n,r,"background:linear-gradient(#fff6c800,#fff6c84d);clip-path:polygon(42% 0,58% 0,100% 96%,92% 100%,8% 100%,0 96%);transform-origin:50% 0"),l={
x:i.x};c.el.classList.add("pxm-back");let k=()=>i.x;e.tick(()=>(l.x+=(k()-l.x)*.14,c.at(l.x-n/2,h-r),!0)),e.sound("key",{loud:.9}),e.set(a),await e.wait(Math.min(3200,A3(i,a)*450));
let[f,u]=ya(i,o,be(i,o,1.5));await e._(t.do(async p=>{await We(p,e,u,"walk"),p.dir=-f,await p.act("hello",{rate:1.3})})),k=()=>o.x,await e.wait(350),t.do(p=>p.loop(p.pick("party"))),
await e.wait(900),i.dir=f,await e.play(i.pick("scared"),{rate:1.3});for(let p=0;p<2;p++){let m=o.x;await e.walk(A(m-(p%2?-f:f)*be(i,o,.75),...i.range()),"run"),e.set(i.pick("done")),
await e.wait(420);let y=p%2?f:-f,[g,b]=o.range(),v=A(i.x+y*be(i,o,1.5),g,b);await e._(t.do(async _=>{await _.jump(e.ground,v,{high:i.high+16*s}),_.dir=-y,_.loop(_.pick("party"))})),
e.set(i.idle()),await e.wait(650),Le(i,o)}let d=Math.sign(o.x-i.x)||1;if(e.world.together.mood(i,o)>-3&&e.luck("room for two")<.6){await e.walk(A(o.x-d*be(i,o,.9),...i.range()),"ru\
n"),k=()=>(i.x+o.x)/2,i.dir=-d,await e.wait(300),e.sound("tada"),e.burst(l.x,h-r*.6,["#ffd45e","#ffffff","#ff9ec4"],24,100,2*s),await e.all([e._(i.act("done")),t.do(p=>p.act("done"))]),
e.world.together.bond(o,i,2);return}e.world.together.bond(o,i,-1),await e.walk(A(o.x-d*be(i,o,.6),...i.range()),"run");let w=t.do(async p=>{p.dir=-d,await p.fall(d*320,-320),await bc(
p)});await e.walk(o.x-d*be(i,o,.7),"run"),k=()=>i.x,await e.all([e._(i.act("done")),w])}},sword:{for:["cobble:sword"],play:async(e,t,a)=>{let i=e.pet,o=t.pet,s=e.u,n=i.pack.props.sword,
r=B3(o,n),[h,c]=ya(i,o,be(i,o,1.25)),l=e.play(a,{stay:[60,80],taken:!0,to:h});await ve(e,34),await e._(t.do(async v=>{await We(v,e,c,"walk"),v.dir=-h,await v.act("thinking")},14e3)),
await ve(e,60);let[k,f]=o.range(),u=be(i,o,1.25)+14*s,d=i.x-h*u>k&&i.x-h*u<f?-h:h,w=A(i.x+d*u,k,f),[p,m]=dw(i,n),y=[p,m-(n.h-n.grip[1]-.5)*i.cell],g=null,b=t.do(async v=>{let _=v.x,
O=Math.max(20*s,e.ground.y-y[1]-(v.y-De(v)[1])),x=d===h?i.x+h*be(i,o,.5):i.x;v.air=!0,v.on="",v.loop(v.pick("leap"));let j=Ch(v,"sword",r),M=0;await v.over(900,C=>{v.x=N(_,w,C)+(d===
h?(x-_)*q(C):0),v.y=e.ground.y-O*q(C);let[S,F]=De(v);if(!g&&(C>.5||C>.3&&Math.abs(S-y[0])<5*s)&&(M=C,g=e.prop(n,p,m,"",{of:[i,v],cell:i.cell}),i.player.go(81),e.react("notice"),e.sound(
"clang",{x:p}),e.burst(p,y[1],["#ffe08a","#ffffff","#ffc53d"],22,90,2*s),v.pack.hands?.up&&(v.dir=-Math.sign(w-_)),j&&v.loop(v.pack.moves.carry.id,{item:"nothing"})),!g)return;let H=Q(
Math.min(1,(C-M)/.3)),B=v.mirrored?-1:1,W=B*Math.PI*(v.pack.hands?.up?1:.5)*-H,R=N(1,v.cell/i.cell,H),D=(n.w/2-n.grip[0]-.5)*i.cell*R,P=(n.h/2-n.grip[1]-.5)*i.cell*R,L=N(y[0],S,H)+
D*Math.cos(W)-P*Math.sin(W),X=N(y[1],F,H)+D*Math.sin(W)+P*Math.cos(W);g.at(L,X+n.h/2*i.cell,0,W,R),H===1&&j&&!v.item&&(v.item="sword",v.loop(v.pack.moves.carry.id,{item:"sword"}),g.
away(0))}),v.land(e.ground,v.x),v.dir=v.x<i.x?1:-1,j?(v.item="sword",v.loop(v.pack.moves.carry.id,{item:"sword",rate:.01}),g.away(0)):(v.loop(v.pick("party")),e.tick(()=>{if(!g.el.
isConnected||!v.pack)return!1;let[C,S]=Oe(v);return g.at(C+v.dir*n.h*v.cell/4,S+n.h/2*i.cell,0,-v.dir*Math.PI/2,v.cell/i.cell),!v.gone})),await v.wait(500),e.sound("tada",{x:v.x}),
await v.over(420,C=>v.y=e.ground.y-10*s*q(C)),v.y=e.ground.y,await v.wait(900),v.dir=d,await v.stride(d>0?v.range()[1]:v.range()[0],v.pack.hands?{...v.pack.moves.carry,rate:1.8}:xc(
v)),await v.duck(),v.item=null,g.away(0),await v.wait(900),await v.rise(),await v.act("tickle")},3e4);await e._(Xt(i,()=>!!g,9e3)),i.player.opts={...i.player.opts,to:d},await l,i.dir=
d,o.gone||await e.walk(A(o.x-d*be(i,o,1.3),...i.range()),"run"),await e._(i.act("failed")),await e._(b)}},hat:{for:["rollo:magic"],by:e=>(e.pack.heavy||0)<1,play:async(e,t,a)=>{let i=e.
pet,o=t.pet,s=e.u;await e.walk(e.inside(i.x,150)),i.dir=-1;let n=i.x-24.5*s,r=e.ground.y-9*s;e.set("egg-magic"),await e.wait(1500);let h=t.do(async l=>{await We(l,e,A(n-l.half-26*s,
...l.range())),Le(l,i),await l.act("thinking",{rate:1.6}),l.dir=1,l.air=!0,l.on="";let k=l.x;l.loop(l.pick("leap")),await l.over(620,f=>{l.x=N(k,n,f),l.y=N(e.ground.y,r,f)-46*s*q(f),
l.size=1-.85*Q(Math.max(0,f*2-1))}),l.gone=!0,e.sound("gulp",{x:n})},14e3);if(await e._(h),!o.gone)return;for(let l=0;l<8;l++)e.bit(n,r,{color:"#ffffff",size:2*s,delay:l*30,to:[[Te(
-14,14)*s,-Te(8,24)*s,0]]});await e.wait(1700);let c=t.do(async l=>{l.gone=!1,l.dir=-1,l.loop(l.pick("party")),await l.over(900,f=>{l.x=n,l.size=.15+.85*Q(f),l.y=r-6*s*Q(f)}),await l.
over(1300,()=>{});let k=A(n-l.half*1.3-14*s,...l.range());await _e(l,k,e.ground.y,22*s,480),l.land(e.ground,k),l.size=1,await l.act("done")},12e3);e.react("notice"),e.sound("tada",
{x:n}),e.burst(n,r-10*s,["#ffd45e","#ff9ec4","#7fd46a","#ffffff"],30,120,2*s),await e._(Xt(i,()=>!o.air&&o.size===1,9e3)),await e.play(i.pick("scared")),await e._(c),e.react("laugh"),
await e.play("stuck-shrug")}},zen:{for:["bruno:zen"],by:e=>ti(e,"shout"),play:async(e,t,a)=>{let i=e.pet,o=t.pet,[s,n]=ya(i,o,be(i,o,1.5));e.play(a,{stay:[58,106],waits:!0});let r=t.
do(async c=>{await We(c,e,n,"walk"),c.dir=-s,c.loop(c.pick("quiet"))});await ve(e,58),await e._(r),await e.wait(500);let h=t.do(fw);await e.wait(420),i.dir=s,await e._(i.fall(0,-260)),
e.react("ouch"),e.quake(.35),await e._(h),ti(i,"unmoved")?await e.play(i.pick("unmoved")):await e.play(i.pick("waking")),await e._(t.do(async c=>{await c.act("scared"),c.dir=s,await c.
walk(A(c.x+s*90*e.u,...c.range()),"run")}))}},ballet:{for:["gus:ballet"],by:e=>ma(e,"steal-ballet"),play:async(e,t,a)=>{let i=e.pet,o=t.pet,s=e.u,[n,r]=ya(i,o,be(i,o,1.35)),h=e.play(
a,{stay:[24,72]});await ve(e,24);let c=o.pack.intro("steal-ballet"),l=t.do(async d=>{await We(d,e,r,"walk"),d.dir=-n,await d.act("hello",{rate:1.4}),await d.play("steal-ballet")},24e3);
await e._(Xt(i,()=>o.player.id==="steal-ballet"&&o.player.f>=c+28,14e3));let k=(i.x+o.x)/2,f=Math.abs(i.x-o.x)/2;e.sound("waltz"),await e.carry(1800,d=>{i.x=A(k-n*f*Math.cos(Math.PI*
Q(d)),...i.range()),o.x=A(k+n*f*Math.cos(Math.PI*Q(d)),...o.range())}),i.player.go(),await h,e.set(i.pick("quiet")),await e._(l),Le(i,o),e.set(i.pick("done")),await e._(t.do(async d=>{
let w=Math.sign(d.x-i.x)||1;await d.walk(A(i.x+w*be(i,o,2),...d.range())),e.sound("whistle",{x:d.x}),await _e(d,i.x,e.ground.y,60*s,760),d.land(e.ground,d.x)})),e.react("ouch"),e.quake(
.6);let u=e.play(i.pick(ti(i,"flat")?"flat":"faint"));await e._(t.do(async d=>{await d.act("scared");let w=d.x>(d.range()[0]+d.range()[1])/2?-1:1;await d.walk(A(i.x+w*be(i,o,1.2),...d.
range())),Le(d,i)})),await u,ti(i,"revive")&&await e.play(i.pick("revive"))}},mirror:{for:["gus:mirror"],by:e=>ma(e,"steal-mirror"),play:async(e,t,a)=>{let i=e.pet,o=t.pet,s=e.u,{mirror:n}=i.
pack.props,r=n(i.player.dress,82),h=-r.from[0]*i.cell,[c,l]=i.range(),k=Math.max(h+14*s,o.half+h);i.x-k<c-i.half&&await e.walk(A(c-i.half+k,c,l)),i.dir=-1;let f=e.play(a,{stay:[74,
89]});await ve(e,60),await e._(t.do(async g=>{await We(g,e,A(i.x-h-g.half-16*s,...g.range()),"walk"),g.dir=1,g.loop(g.pick("quiet"))},14e3)),await ve(e,74),await e.wait(500);let[u,
d]=[i.x-h,i.y],w=g=>e.prop(n({...i.player.dress,...g},82),u,d-r.from[1]*i.cell,"",{of:[i,o],cell:i.cell}),p=w(),m=w({empty:2});i.player.stay=null,e.set(i.pick("quiet")),await e._(t.
do(g=>g.walk(A(u,...g.range()),"sneak"))),t.do(async g=>{g.dir=1,g.loop(g.pick("quiet"))}),e.sound("twinkle",{x:u}),p.away(420),await e.wait(900);for(let g=0;g<2;g++)await e._(i.player.
finish()?i.away():null),e.set(i.pick(g?"tickle":"hello")),await e.wait(450),t.do(b=>b.act(g?"tickle":"hello",{rate:1.2})),await e.wait(1700),e.set(i.pick("thinking")),await e.wait(
350),t.do(b=>b.loop(b.pick("thinking"))),await e.wait(1100);e.react("laugh");let y=t.do(g=>g.act("tickle"));await e.wait(500),await e.play(i.pick("scared")),await e._(i.fall(90,-300)),
await e._(y),e.sound("slide",{x:u}),await e.carry(420,g=>m.at(u,d-r.from[1]*i.cell,m.h*Q(g))),m.away(0),await e.play(i.pick(ti(i,"shout")?"shout":"failed"))}},fire:{nice:!0,for:["b\
runo:fine","cobble:melt"],by:e=>ma(e,"spout")||ma(e,"steal-fine"),play:async(e,t,a)=>{let i=e.pet,o=t.pet,s=e.u,[n,r]=ya(i,o,be(i,o,ma(o,"spout")?1.7:1.3)),[h,c]=i.pack.id==="cobbl\
e"?[[46,64],65]:[[63,87],112],l=e.play(a,{stay:h});if(await e.wait(2600),ma(o,"spout")){let f=t.do(async u=>{await We(u,e,r),u.dir=-n,await u.act("scared"),await u.play("spout")},2e4);
await e._(Xt(i,()=>o.player.id==="spout",9e3)),await e.wait(900),e.sound("splash",{x:i.x}),e.react("notice"),j3(e,()=>[o.x-n*2*s,o.y-o.high*1.1],()=>[i.x,i.y-i.high*.5],1700),await e.
wait(700),e.sound("fire",{x:i.x}),C3(e,i,30),await ve(e,h[0]),i.player.go(c),await e.all([l,e._(f)]),e.set(i.pick("quiet")),await e._(t.do(u=>u.act("done"))),i.dir=n,await e._(i.act(
"thanks")),e.world.together.bond(o,i,2);return}let k=t.do(async f=>{await We(f,e,r,"walk"),f.dir=-n,await f.play("steal-fine")},24e3);await e._(k),await ve(e,h[0]),i.player.go(c),t.
do(f=>f.loop(f.pick("quiet"))),await l,await e.all([e._(i.act("tickle")),t.do(f=>f.act("tickle"))]),e.world.together.bond(o,i,2)}},duel:{nice:!0,for:["cobble:saber"],by:e=>ma(e,"st\
eal-saber"),play:async(e,t,a)=>{let i=e.pet,o=t.pet,s=e.u,n=be(i,o,1)+14*s,r=-1;i.x-n<o.range()[0]&&await e.walk(A(o.range()[0]+n,...i.range()));let h=i.x-n;i.dir=r;let c=e.play(a,
{stay:[38,40],duel:!0}),l=!1,k=t.do(async w=>{await We(w,e,h),w.dir=-r,l=!0,await w.play("steal-saber",{stay:[31,33],duel:!0}),w.loop(w.pick("quiet"))},3e4);await e._(Xt(i,()=>l&&o.
player.id==="steal-saber"&&o.player.f>=31,12e3)),await ve(e,38),await e.wait(300),e.sound("saber");let f=i.x,u=o.x,d=[[31,27],[45,37],[59,47]];for(let w=0;w<7;w++){let p=w%2?1:-1;i.
player.go(d[w%3][0]),o.player.go(d[w%3][1]),e.wait(90).then(()=>{e.sound("clang",{x:(i.x+o.x)/2,loud:.6,pitch:1.1+w%3*.18}),e.burst((i.x+o.x)/2,e.ground.y-Te(18,30)*s,["#ffffff","#\
8fe3ff","#ff9ec4","#ffe08a"],9,46,1.5*s)}),await e.carry(260,m=>{i.x=A(f+r*p*5*s*q(m),...i.range()),o.x=A(u+r*p*5*s*q(m),...o.range())}),await e.wait(150)}e.react("laugh"),i.player.
go(98),o.player.go(66),await e._(Promise.all([c,k])),await e.all([e._(i.act("thanks")),t.do(w=>w.act("done"))])}},noodle:{nice:!0,for:["bruno:noodle","moby:noodle"],play:async(e,t)=>{
let a=e.pet,i=t.pet,o=e.u,s=be(a,i,1)+26*o,[n,r]=ya(a,i,s);a.dir=n;let h=(a.x+r)/2,c=e.ground.y,l=e.prop(T3,h,c,"",{of:[a,i]});e.set(a.idle()),await e.carry(420,v=>l.at(h,c,(1-Q(v))*
l.h)),e.sound("clink",{x:h}),await e.wait(500),await e.walk(A(h-n*(a.half+10*o),...a.range())),a.dir=n,e.set(a.pick("quiet")),await e.wait(500),await e._(t.do(async v=>{await We(v,
e,A(h+n*(v.half+10*o),...v.range()),"walk"),v.dir=-n,v.loop(v.pick("quiet"))})),a.dir=n,e.set(a.pick("quiet"));let k=()=>{let[v,_]=Oe(a),[O,x]=Oe(i);return[v,_,O,x]},f=!0,u=[.25,.5,
.75],d=v=>{let[_,O,x,j]=k(),M=Math.abs(x-_);return[N(_,x,v),N(O,j,v)+q(v)*Math.min(12*o,M*.22)]};[0,...u].forEach((v,_)=>e.line("#f2c14e",1.5*o,()=>f?[...d(v),...d([...u,1][_])]:null,
[a,i])),await e.wait(700),l.down();let w=a.x,p=i.x,m=Math.max(0,Math.abs(Oe(i)[0]-Oe(a)[0])/2-1.5*o);if(e.world.together.mood(a,i)>-3&&e.luck("fond")<.65){for(let v=1;v<=4;v++)e.sound(
"slurp",{x:h,pitch:1+v*.12}),await e.carry(420,_=>{let O=(v-1+Q(_))/4*m;a.x=A(w+n*O,...a.range()),i.x=A(p-n*O,...i.range())}),await e.wait(240);f=!1,e.react("laugh"),e.sound("twink\
le",{x:h});for(let v=0;v<7;v++)e.bit((a.x+i.x)/2+Te(-10,10)*o,e.ground.y-a.high*.8,{text:"♥",color:Z(["#ff5f8a","#ff9ec4"]),size:Te(8,14)*o*.7,delay:v*120,ms:1300,to:[[Te(-12,12)*
o,-Te(22,46)*o,0]]});await e.wait(700),await e.all([e._(a.act("tickle")),t.do(v=>v.act("tickle"))]),e.world.together.bond(i,a,3);return}let g=t.do(async v=>{v.loop(v.pick("quiet"),
{rate:2}),await v.wait(520)});e.sound("creak",{x:h}),e.set(a.pick("scared")),await e.carry(520,v=>{a.x=A(w+n*m*1.7*Q(v),...a.range())}),f=!1,await e._(g),e.react("ouch"),e.sound("t\
wang",{x:h}),e.burst((a.x+i.x)/2,e.ground.y-a.high*.5,["#ffffff","#ffe08a"],12,60,2*o);let b=t.do(v=>v.act(ti(v,"full")?"full":"done"));await e._(a.fall(-n*160,-240)),await e._(a.act(
"failed")),await e._(b)}},bow:{nice:!0,for:["bruno:bow"],by:e=>(e.pack.heavy||0)>=.4&&(e.pack.heavy||0)<1,play:async(e,t,a)=>{let i=e.pet,o=t.pet,s=e.u,[n,r]=ya(i,o,be(i,o,1.1));i.
dir=n;let h=e.play(a,{stay:[36,86]});await ve(e,40),await e._(t.do(async p=>{await We(p,e,r),p.dir=n,p.loop(p.pick("quiet"))})),i.player.go(100),await h;let c=(o.pack.body.h-(o.pack.
body.over||0))*o.cell*.86;i.air=!0,i.on="",e.set(i.pick("scared"));let l=i.x;e.sound("hop"),await e.carry(560,p=>{i.x=N(l,o.x,Q(p)),i.y=e.ground.y-c*Q(p)-18*s*q(p)}),e.react("laugh"),
i.dir=n,e.set(i.pick("party"));let[k,f]=o.range(),u=t.do(async p=>{let m=n>0?f:k;Math.abs(m-p.x)<120*s&&(m=m===f?k:f),e.sound("waves",{x:p.x}),await p.stride(m,p.pack.moves.run||p.
pack.moves.walk),p.dir*=-1,e.sound("waves",{x:p.x}),await p.stride(A((k+f)/2,k,f),p.pack.moves.run||p.pack.moves.walk),p.loop(p.idle())},2e4),d=!0;e.tick(p=>d?(i.x=o.x,i.dir=o.dir,
i.y=e.ground.y-c-Math.abs(Math.sin(p/130))*2*s,!0):!1),await e._(u),d=!1;let w=o.x>(k+f)/2?-1:1;await e._(_e(i,A(o.x+w*be(i,o,1.1),...i.range()),e.ground.y,16*s,460)),i.land(e.ground,
i.x),Le(i,o),await e.all([e._(i.act("thanks")),t.do(p=>p.act("done"))]),e.world.together.bond(o,i,3)}},catch:{for:["moby:caught"],by:e=>ti(e,"snatch")&&ti(e,"gobble"),play:async(e,t,a)=>{
let i=e.pet,o=t.pet,s=e.u,n=40*s,[r,h]=i.range(),c=i.x+n+o.half*2>h?-1:i.x-n-o.half*2<r?1:i.dir;i.dir=c,e.play(a);let l=t.do(async u=>{await We(u,e,A(i.x+c*(n+u.half*2.2),...u.range()),
"walk"),u.dir=-c,u.loop(u.pick("quiet"))}),k=await uw(e,a);await e._(l),await e.play(i.pick("give"),{item:"minnow",dir:i.dir}),k(),await e.wait(700);let f=t.do(async u=>{await u.walk(
A(i.x+c*(n+u.reach*.6),...u.range()),"sneak"),u.dir=-c,await u.act("snatch",{item:"minnow"}),u.dir=c,u.item="minnow",await u.stride(c>0?u.range()[1]-24*s:u.range()[0]+24*s,{...u.pack.
moves.carry,rate:1.8}),u.item=null,await u.act("gobble",{item:"minnow"})},2e4);await e._(Xt(i,()=>o.player.id===o.pack.states.snatch[0]&&o.player.f>=14,9e3)),e.react("warn",{most:1}),
await e.play(i.pick("robbed"in i.pack.states?"robbed":"scared")),await e.play(ma(i,"tantrum")?"tantrum":i.pick("failed")),e.react("laugh"),await e._(f)}},lash:{for:["moby:caught"],
by:e=>!!e.pack.tongue,play:async(e,t,a)=>{let i=e.pet,o=t.pet,s=e.u,n=o.pack.tongue,[r,h]=i.range(),c=34*i.cell,l=c+60*s+o.half*2,k=i.x+l>h?i.x-l<r&&h-i.x>i.x-r?1:-1:i.x-l<r?1:i.dir;
i.dir=k,e.play(a);let f=t.do(async b=>{await We(b,e,A(i.x+k*(c+96*s),...b.range()),"walk"),b.dir=-k,b.loop(b.pick("quiet"))}),u=await uw(e,a);await e._(f);let d=De(i),w=()=>[o.x+o.
dir*n.at[0]*o.cell,o.y-n.at[1]*o.cell];t.do(b=>b.loop(n.open)),await e.wait(420);let p=0;e.line(n.colour,3*s,()=>{if(p<0)return null;let[b,v]=w();return[b,v,N(b,d[0],p),N(v,d[1],p)]},
o),e.sound("whoosh",{x:o.x}),await e.carry(200,b=>p=b),e.sound("splat",{x:d[0],loud:.6}),await e.wait(160),e.react("notice"),e.sound("slurp",{x:o.x}),e.set(i.pick("scared"));let m=e.
prop(pw,...d,"",{of:o});k<0&&(m.el.style.scale="-1 1"),await e.carry(420,b=>{p=1-Q(b);let[v,_]=w();m.at(N(v,d[0],p),N(_,d[1],p)+3*s)}),p=-1,m.away(0);let y=t.do(async b=>{await b.play(
ma(b,"tap-blep")?"tap-blep":b.pick("tap")),b.loop(b.pick("quiet"))});e.says(i,"…?!",1100),await e.wait(1200),u({bare:1}),e.says(i,"It was THIS big!",1700),await e._(y),await e.wait(
1500);let g=t.do(async b=>{await b.wait(300),await b.act(ti(b,"hide")?"hide":"tickle"),b.loop(b.pick("quiet"))},14e3);i.dir=-k,e.set(i.pick("quiet")),await e.wait(600),i.dir=k,await e.
play(ma(i,"tantrum")?"tantrum":i.pick("failed")),await e._(g)}},snap:{for:["cobble:snap"],by:e=>ma(e,"steal-snap")&&!!e.pack.tongue,play:async(e,t,a)=>{let i=e.pet,o=t.pet,s=e.u,n=o.
pack.tongue,[r,h]=i.range(),c=be(i,o,1)+34*s,l=14*s;i.x+c+l>h&&await e.walk(A(h-c-l,r,h)),i.dir=1;let k=i.pack.props.glove;e.play(a,{stay:[57,58]});let f=t.do(async M=>{await We(M,
e,A(i.x+c,...M.range()),"walk"),M.dir=-1,M.loop(M.pick("quiet"))});await e._(f),await ve(e,57),await e.wait(250);let[u,d]=dw(i,k),w=[u,d-k.h/2*i.cell],p=0,m=!0,y=()=>[o.x+o.dir*n.at[0]*
o.cell,o.y-n.at[1]*o.cell];t.do(M=>M.loop(n.open)),e.line(n.colour,3*s,()=>{if(!m)return null;let[M,C]=y();return[M,C,N(M,w[0],p),N(C,w[1],p)]},[i,o]),e.sound("whoosh",{x:o.x}),await e.
carry(150,M=>p=M),e.sound("splat",{x:w[0],loud:.6});let g=e.prop(k,u,d,"",{of:[i,o],cell:i.cell}),b=k.h/2*i.cell;e.set(i.pick("scared")),await e.carry(230,M=>{p=1-M;let[C,S]=y();g.
at(N(w[0],C,M),N(w[1],S,M)+b)}),m=!1;let[v,_]=y(),[O,x]=o.pack.gloved;await e.carry(220,M=>g.at(N(v,o.x+o.dir*O*o.cell,M),N(_,o.y-x*o.cell,M)+b)),g.away(0);let j=t.do(M=>M.play("st\
eal-snap",{skip:!0}),2e4);await e.wait(1e3),i.dir=1,e.set(i.pick("thinking")),await e._(j),e.react("laugh"),await e._(i.act("tickle"))}},wire:{for:["rollo:wire"],by:e=>!!e.pack.cuts,
play:async(e,t)=>{let a=e.pet,i=t.pet,o=e.ground,s=a.cell,n=i.pack.cuts,[r,h]=n.at,c=r*i.cell,l=a.half+(n.eats?22:12)*e.u,k=(K,Rt=.7,U=a.x)=>e.world.sounds.effect(K,{x:U,loud:Rt}),
[f,u]=n.side?[n.side,A(a.x+n.side*(l+c),...i.range())]:ya(a,i,l+c),d=A(u-f*(l+c),...a.range()),w=d+f*l,p=e.world.above(d)?.y??0,m=[w,p],y=e.prop(a.pack.thing("cookie"),d-f*13*s,o.y,
"",{of:a});e.set(a.idle()),await y.up(),await e.wait(400),await e.duck();let g,b,v=()=>{let K=e.world.pets.filter(U=>U!==a&&U!==i&&U.key===o.key&&!U.gone&&U.busy!=="secret"),Rt=K.find(
U=>U.pack.blamed)||K.find(U=>e.guests.some(Bt=>Bt.pet===U))||K[0];g=Rt&&(e.guests.find(U=>U.pet===Rt)||e.invite(!0,Rt)[0]),b=g?.pet,b&&(e.crowd.delete(b),e.apart=b,g.rest=null,g.do(
async U=>{let Bt=Math.sign(U.x-d)||1;for(let Lt=0;Lt<2;Lt++){let ce=e.guests.filter(oa=>oa!==g).map(oa=>oa.pet.x+Bt*(be(oa.pet,U,1)+12*e.u)),Pe=A(Bt>0?Math.max(U.x,...ce):Math.min(
U.x,...ce),...U.range());Math.abs(Pe-U.x)>4&&await U.walk(Pe),U.dir=-Bt,U.loop(U.pick("quiet")),await U.wait(700)}}))};v(),await e.wait(300);let _=e.prop(N3,w,p,"",{of:i}),O=!0,x=3,
j=null,M=[-99,-99,-99,-99],C=(K,Rt)=>()=>{if(!m)return null;let[U,Bt]=m,Lt=Math.hypot(U-w,Bt-p)||1,ce=j?n.eats?Lt-9*e.u:Lt*A((j[1]-p)/(Bt-p),0,1):Lt,Pe=Fo=>A(Fo===0?0:Fo===3?Lt:ce+
(Fo===1?-3.5:3.5)*e.u,0,Lt)/Lt,[oa,Lo]=[Pe(K),Pe(Rt)];return Lo>oa?[N(w,U,oa),N(p,Bt,oa),N(w,U,Lo),N(p,Bt,Lo)]:M};e.line(di,e.u,C(0,1),i,Ha),e.line(di,e.u,C(2,3),i,Ha);let S=C(1,2);
e.line(di,e.u,()=>x>2?S():m&&M,i,Ha),e.line(Ha,2*e.u,()=>x===2?S():m&&M,i),e.line(Ha,e.u,()=>x===1?S():m&&M,i),await e.carry(380,K=>{m[1]=N(p,o.y,K*K)-5*e.u,O&&_.at(w,m[1]+5*e.u)}),
k("clink",.6,w),await e.wait(150);let F=o.y-11*s,H=Math.max(p+34*s,o.y-62*s),B=p-4*s,W=null;a.dir=-f,e.show(d,B),a.dir=-f,e.set("egg-wire"),e.line(di,e.u,()=>W===!1?null:[d+f*5.5*s,
W??p,d+f*5.5*s,a.y-18*s],a,Ha),e.react("notice",{most:2}),await e.carry(800,K=>a.y=N(B,N(B,F,.6),Q(K)));let R=()=>e.guests.filter(K=>K!==g&&K!==t),D=t.do(async K=>{await We(K,e,A(w+
f*c,...K.range()),"walk"),K.dir=-f,K.loop(K.pick("quiet"))});await e.wait(350);let P=a.y;await e.carry(700,K=>a.y=N(P,F,Q(K))),await e.wait(250);let L=(K,Rt)=>{a.player.opts={...a.
player.opts,lick:K,got:Rt},a.player.redraw=!0};await e.carry(260,K=>L(8*K,!1)),y.away(0),await e.carry(320,K=>L(8*(1-K),!0)),L(0,!1),await e._(D);let X=()=>[i.x+i.dir*r*i.cell,i.y-
h*i.cell],J=0;if(n.eats){let[K,Rt]=m;await e.carry(300,U=>{let[Bt,Lt]=X();m[0]=N(K,Bt,U),m[1]=N(Rt,Lt,U)}),O=!1,await e._(t.do(U=>{let Bt=U.x,Lt=A(Bt+f*16*e.u,...U.range());return U.
over(500,ce=>{U.x=N(Bt,Lt,Q(ce)),m=X()})}))}g||v(),await e.carry(900,K=>a.y=N(F,H,Q(K))),await e.wait(250);let et=n.sparks?["#ffe168","#ffffff","#8ff0ff"]:n.burns?ww:[di,"#ffffff",
Ha],E=()=>n.eats?[N(m[0],w,.1),m[1]-9*e.u]:[w,X()[1]],$t=t.do(K=>K.play(n.play),12e3);await e._(Xt(i,()=>i.player.id===n.play,2e3)),j=E(),n.burns&&e.every(60,()=>{if(x>2&&i.player.
f<n.bites[0]-14||x<1)return;let[K,Rt]=E();for(let U=0;U<6-x;U++)e.bit(K+Te(-2,2)*e.u,Rt+Te(-2,2)*e.u,{color:Z(ww),size:(5-x)*e.u,to:[[Te(-3,3)*e.u,-Te(9,20)*e.u,0]],ms:380})}),n.eats&&
e.tick(()=>x>0&&i.player.id===n.play&&(m=X(),!0));let Yt=H;for(let[K,Rt]of n.bites.entries()){await e._(Xt(i,()=>i.player.f>=Rt,3e3)),x=2-K;let[U,Bt]=E();e.bit(U+f*16*e.u,Bt-16*e.u,
{text:x?n.word:`${n.word}!`,color:"#ffd23f",size:14,ms:620,to:[[0,-8,1],[0,-10,1],[0,-14,0]]});for(let ce=0;ce<6;ce++)e.bit(U,Bt,{color:Z(et),size:1.5*e.u,to:[[Te(-11,11)*e.u,Te(-9,
9)*e.u,0]],ms:360});if(K<2&&e.react(K?"warn":"notice",{most:K?2:1,gap:250}),!x)break;K&&(a.player.play("egg-cut",{dir:a.dir,cycles:0}),e.says(a,"!",900));let Lt=Yt;k("creak",.5),Yt+=
(n.eats?-9:3)*s,await e.carry(n.eats?320:130,ce=>a.y=N(Lt,Yt,ce)+(n.eats?0:q(ce)*2*s))}let It=E(),[Ht,Qt]=It;if(k("twang",.9,Ht),k("whoosh",.5,Ht),e.burst(Ht,Qt,et,12,20*e.u,2*e.u),
a.player.play("egg-cut",{dir:a.dir,cycles:0}),W=p,n.eats){J=1;let K=Rt=>()=>{if(J<=0)return null;let[U,Bt]=X(),Lt=o.y-1.5*e.u,ce=U+i.dir*4*e.u;return Rt?[ce,Lt,ce+i.dir*34*e.u*J,Lt]:
[U,Bt,ce,Lt]};e.line(di,e.u,K(0),i,Ha),e.line(di,e.u,K(1),i,Ha),e.carry(2800,Rt=>J=1-.8*Rt)}else{let K=o.y-2.5*e.u,Rt=K-Qt,U=0;e.line(di,e.u,()=>[w,K,w+f*Rt*Math.sin(U),K-Rt*Math.cos(
U)],i,Ha),e.carry(520,Bt=>U=1.57*Bt*Bt+.12*Math.sin(Bt*9)*(1-Bt))}m=null;{let K=[Ht,Qt];e.line(di,e.u,()=>K&&[w,p,N(w,K[0],.55)-(K[0]-w)*.3,N(p,K[1],.55)],i,Ha),e.line(di,e.u,()=>K&&
[N(w,K[0],.55)-(K[0]-w)*.3,N(p,K[1],.55),...K],i,Ha),e.carry(520,Rt=>K=[w+(Ht-w)*(1-Rt)+Math.sin(Rt*11)*16*e.u*(1-Rt*.6),N(Qt,p,Rt*Rt)]).then(()=>K=null)}await e.wait(600);let Zt=a.
y,[dt,Kt]=[a.x-f*15*s,Zt-12*s],te=b?b.x+Math.sign(a.x-b.x)*(b.half+5*e.u):a.x-f*(a.half+9*e.u),fe=e.prop(a.pack.thing("cookie"),dt,Kt,"",{of:b?[a,b]:a});await e.carry(A((o.y-Zt)/s*
6.5,160,460),K=>{a.y=N(Zt,o.y,K*K),W=N(p,o.y-40*s,K),fe.at(dt,N(Kt,o.y-14*s,K*K))}),k("rolling",.6,te);let ae=dt,Me=!0,T=e.carry(A(Math.abs(te-dt)*3,420,1500),K=>{let Rt=1-(1-K)**2;
ae=N(dt,te,Rt),Me=K<1,fe.at(N(dt,te,Rt),N(o.y-14*s,o.y,Math.min(1,K*5))-Math.abs(Math.sin(K*Math.PI*3))*(1-K)*14*s,0,(te-dt)/(5*s)*Rt)});e.land(o,d),a.dir=-f,e.shake(4);let Y=W;e.carry(
260,K=>W=N(Y,a.y-18*s,K)).then(()=>W=!1),e.react("ouch",{gap:160}),e.eyes=()=>Me?ae:a.x,await e.play("egg-cut-end",{skip:!0,rate:1.35}),await e._(T),await e._($t);let $=async(K,Rt)=>{
e.eyes=()=>K.x;for(let U of R())Math.abs(K.x-U.pet.x)>4&&!U.doing&&Le(U.pet,K),await e.wait(120);e.react(Rt,{most:3,who:K})};if(b){Le(a,b),e.set(a.pick("quiet")),e.says(a,`${b.name}\
!`);let K=t.do(async Rt=>{Le(Rt,b),Rt.loop(Rt.pick("quiet"))});await $(b,"blame"),await e._(K),k("sting",.9,b.x),await e._(g.do(async Rt=>{Le(Rt,a),Rt.loop(Rt.pick("quiet")),await Rt.
wait(700),k("cricket",.6,Rt.x),await Rt.wait(1e3),Rt.pack.blamed?await fw(Rt):(e.says(Rt,"Me?!",1300),await Rt.act("scared")),Rt.loop(Rt.pick("quiet"))})),await e.wait(300)}else{let K=[
U=>ma(U,"stare")?"stare":ma(U,"idle-front")?"idle-front":U.pick("quiet"),{stay:[20,76]}];Le(a,i),e.set(a.pick("quiet")),e.says(a,"?!"),await e.wait(1e3),t.do(async U=>U.loop(K[0](U),
K[1])),await e.wait(500),e.says(i,"It was YOU!",1700),k("knock",.7,i.x),await e.wait(900),e.set(K[0](a),K[1]),await e.wait(500),k("sting",.9);let Rt=U=>a.size=i.size=1+.35*U;e.risks.
push(()=>Rt(0)),await e.carry(180,U=>Rt(Q(U))),await e.wait(900),k("cricket",.6),await e.wait(1500),await e.carry(320,U=>Rt(1-Q(U)))}let z=t.do(async K=>{K.dir=-f,n.eats&&await K.over(
500,Rt=>J=.2*(1-Rt)),await K.play(ma(K,n.tell)?n.tell:K.pick("hello"),{rate:1.35}),K.loop(K.pick("quiet"))},12e3);await e.wait(700),Le(a,i),e.set(a.pick("quiet")),g?.do(K=>{Le(K,i),
K.loop(K.pick("quiet"))}),await $(i,"gotcha"),e.says(a,"?!"),await e._(z);let Dt=t.do(async K=>{Le(K,a),await K.act("scared"),K.dir=f,K.loop(K.pick("quiet"))});if(await e.wait(500),
b){e.wait(1300).then(()=>(e.eyes=()=>b.x,e.react("laugh")));let K=e.wait(900).then(()=>e._(a.act("tickle")));await e._(g.do(async Rt=>{Rt.dir=te<Rt.x?-1:1,Rt.loop(Rt.pick("quiet")),
Rt.pack.blamed&&Rt.play("snap"),await Rt.wait(260);let[U,Bt]=Oe(Rt);await Rt.over(140,Lt=>fe.at(N(te,U,Lt),N(o.y,Bt+4*s,q(Lt/2)),0,0,1-Lt/2)),fe.away(0),k("crack",.6,U),e.burst(U,Bt,
["#dba45c","#5a3420"],8,14*e.u,1.5*e.u),await Rt.wait(500),await Rt.act("thanks")})),await K}else{a.dir=-f;let{eat:K}=a.pack.foods.find(Bt=>Bt.id==="cookie"),Rt=a.apart("cookie",K);
await e.carry(200,Bt=>fe.at(N(te,a.x-f*Rt,Bt),o.y-q(Bt)*10*s)),fe.away(0);let U=await e._(a.grab("cookie",K));await e.play(K,{item:"cookie",skip:U})}await e._(Dt)}}};var Oc=(e,t)=>!!e.pack.states[t],vc=e=>!!e.pack.anims.tailrest&&!!e.pack.anims.listen,yw=e=>e.act(Oc(e,"snubbed")?"snubbed":"failed"),mw=e=>e.pack.moves.sneak||e.pack.moves.walk,Bi=async(e,t,a,i=1900)=>{
t.say(a,null,i),e.voice(t),await e.wait(i)},gw=[["#8b62e0","#c9b2ff"],["#3fa7a0","#9be8dc"],["#e08a3c","#ffcf94"],["#d9588c","#ffb0cf"],["#5b8cff","#b4ccff"]],I3=(e,t,[a,i])=>{let o=Math.
max(4,Math.round(Math.abs(e)))+4,s=A(o/5,3,12),n=f=>[2+(o-5)*(e<0?1-f:f),N(0,t,f)+s*q(f)],r=Math.min(0,t),h=Math.ceil(Math.abs(t)+s)+6,c=Array(o*h).fill(null),l=Array.from({length:o*
3},(f,u)=>n(u/(o*3-1))).map(([f,u])=>[Math.round(f),Math.round(u-r)+2]),k=(f,u)=>{for(let[d,w]of l)for(let p=-f;p<=f;p++)for(let m=-f;m<=f;m++)Math.abs(m)+Math.abs(p)<=f+(f>1?1:0)&&
d+m>=0&&d+m<o&&w+p>=0&&w+p<h&&(c[(w+p)*o+d+m]=u)};k(2,"#17131f"),k(1,a);for(let[f,u]of l)c[Math.max(0,u-1)*o+f]=i;return{pic:{w:o,h,px:c},path:n,low:r}},Y3={w:5,h:5,px:[..."..y...y\
wy.ywwwy.ywy...y.."].map(e=>({y:"#ffd45e",w:"#ffffff"})[e]||null)},bw=["You are the model.","You are the prompt. Keep it short.","You are the noise.","You just load.","You are the \
seed. Don't change.","You are the step everybody forgets.","You are an upscaler. Grow a little.","You were red a moment ago."],xw={wiring:{lead:e=>!!e.pack.pranks?.wiring&&vc(e),several:!0,
mood:1,longest:6e4,play:async(e,t)=>{let a=e.pet,i=e.u;await e.gather(t,14*i);let o=t.filter(u=>u.pet.x<a.x),s=t.filter(u=>u.pet.x>=a.x),n=o.length<=s.length?-1:1,r=n<0?o:s,h=[...t].
sort((u,d)=>(u.pet.x-d.pet.x)*-n);if(await Bi(e,a,"Stand still, please. I have to connect you.",2200),r.length){let u=h.map(p=>p.pet.x).concat(a.x);u.sort((p,m)=>(p-m)*-n);let[d,...w]=u;
await e.all([e._(a.walk(A(d,...a.range()))),...h.map((p,m)=>p.do(async y=>(await y.walk(A(w[m],...y.range())),y.loop(y.idle())),9e3))])}a.dir=-n,h.forEach(u=>u.do(async d=>(ee(d,a),
d.loop(d.idle()))));let c=[...h].reverse(),l=(u,d)=>[u.x+Math.sign(d.x-u.x)*u.half*.62,u.y-Math.min(u.high*.42,17*i)],k=[];e.set("ears");for(let[u,d]of c.entries()){if(!d.here)continue;
let w=d.pet,p=c.slice(u+1).find(x=>x.here)?.pet||a,[m,y]=l(w,p),[g,b]=l(p,w),v=I3((g-m)/i,(b-y)/i,gw[u%gw.length]),_=v.pic.h*i,O=e.prop(v.pic,(m+g)/2,Math.min(y,b)-2*i+_,"",{of:[w,
p]});e.sound("snap",{x:m}),k.push({q:w,next:p,at:x=>[m+(g-m)*x,Math.min(y,b)+(v.path(x)[1]-v.low)*i],prop:O}),e.says(a,bw[u%bw.length],1250),await e.wait(c.length>5?900:1350)}await Bi(
e,a,"And I am the output. I just have to wait.",2100),e.set("idle"),e.sound("tick");let f=c.find(u=>u.here);f&&await e._(f.do(u=>u.act("writing",{rate:1.6}),2600));for(let u of k){
let d=e.prop(Y3,...u.at(0),"",{of:[u.q,u.next]});e.sound("whirr",{x:u.q.x,loud:.5}),await e.carry(A(Math.abs(u.at(1)[0]-u.at(0)[0])*5,260,900),p=>{let[m,y]=u.at(p);d.at(m,y+2.5*i)}),
d.away(0);let w=c.find(p=>p.pet===u.next);w?.here&&(w.do(async p=>(await p.act(Oc(p,"thinking")?"thinking":"done",{rate:1.7}),p.loop(p.idle())),3e3),await e.wait(620))}Math.random()<
.6?(e.sound("tada"),e.says(a,"Four hundred and seven tries. This is the one.",2600),t.forEach((u,d)=>u.do(async w=>(await w.wait(500+d*160),await w.act("party")))),await e.play("pr\
oud")):(await e.play("drop"),e.set("sleep"),await e.wait(1500),t.forEach((u,d)=>u.do(async w=>(await w.wait(d*180),await yw(w)))),await e.wait(1900),await e._(a.act("waking",{rate:1.3})),
await Bi(e,a,"Is it done? I heard nothing.",2e3)),e.sound("unknot");for(let u of k)u.prop.away(260);e.world.count(a,"wired")}},pillow:{lead:e=>!!e.pack.pranks?.pillow&&vc(e),several:!0,
mood:1,longest:5e4,play:async(e,t)=>{let a=e.pet;await e.gather(t),await Bi(e,a,"Is anybody else tired? There is room.",2100),e.set("tailrest");let i=[-1,1].map(h=>t.filter(c=>(c.pet.
x-a.x)*h>0).sort((c,l)=>(c.pet.x-l.pet.x)*h)),o=i.flatMap((h,c)=>{let l=a.x,k=a;return h.map(f=>(l+=(c?1:-1)*(k.half+f.pet.half)*.86,k=f.pet,[f,l]))});await e.all(o.map(([h,c],l)=>h.
do(async k=>{await k.wait(400+l*320),await k.walk(A(c,...k.range())),ee(k,a),k.loop(k.pick("asleep"))},12e3))),e.set("sleep");let s=e.mute([a,...t.map(h=>h.pet)]),n=0,r=!0;e.every(
720,()=>{let h=[a,...t.map(l=>l.pet)],c=h[n++%h.length];r&&e.sound("snooze",{by:c,x:c.x,loud:.5,pitch:2**(((c.pack.sounds?.tone??57)-57)/24)})}),await e.wait(4600),e.set("chew"),await e.
wait(2600),e.sound("flap"),await e.all(i.flatMap((h,c)=>h.map((l,k)=>l.do(async f=>{await f.wait(k*210),k<2&&e.sound("boing",{x:f.x,loud:.6}),await f.fall((c?1:-1)*70,-300),await f.
act("waking",{rate:1.5}),ee(f,a),f.loop(f.idle())},9e3)))),r=!1,s(),e.set("sleep"),t.forEach((h,c)=>h.do(async l=>(await l.wait(300+c*220),await yw(l),l.loop(l.idle())))),await e.wait(
2500),await e._(a.act("waking",{rate:1.2})),await Bi(e,a,"Why is everybody up? Did something happen?",2300),await e.play("plump"),e.world.count(a,"pillowed")}},overhear:{lead:e=>!!e.
pack.pranks?.overhear&&vc(e),mood:1,longest:5e4,play:async(e,t)=>{let a=e.pet,i=e.u,[o]=e.invite(!0,t);if(!o)return;let[s,n]=a.range();t.key!==a.key&&await e._(o.do(d=>d.jump(a.ground,
d.x)));let r=Math.sign(t.x-a.x)||1,h=r>0?n-t.x>40*i||a.x-s<60*i?1:-1:t.x-s>40*i||n-a.x<60*i?-1:1,c=A(t.x+h*(a.half+t.half+6*i)*(h===r?0:1),s,n),l=A(a.x+h*(a.half+t.half+130*i),s,n);
de(e,Math.min(a.x,l)-a.half,Math.max(a.x,l)+a.half),h!==r&&await e._(o.do(d=>d.walk(A(a.x+h*(a.half+d.half+6*i),s,n)))),a.dir=h,o.do(async d=>(ee(d,a),d.loop(d.idle()))),e.set("ear\
s"),await Bi(e,a,"You had soup.",1600),await e._(o.do(d=>d.act("scared",{rate:1.3}),4e3));let k=o.do(async d=>{let w=d.x||c,p=N(w,l,.55);await d.stride(p,mw(d)),d.loop(d.pick("quie\
t"))},9e3);e.set("listen"),await e.wait(700),e.says(a,"Left foot.",1100),await e.wait(1300),e.says(a,"Right foot. That is the heavy one.",1700),await e._(k),await e.wait(700),e.set(
"ears"),await Bi(e,a,"Now you have stopped.",1700),await e._(o.do(async d=>(await d.stride(l,mw(d)),ee(d,a),d.loop(d.pick("quiet"))),9e3)),await Bi(e,a,"You are holding your breath\
. Don't, that is loud.",2300),await e._(o.do(d=>d.act("failed",{rate:1.3}),4e3)),await Bi(e,a,"And that is your heart. It is a good one.",2200);let f=o.do(async d=>{await d.walk(A(
a.x+h*(a.half+d.half+8*i),s,n)),ee(d,a),d.loop(d.pick(Oc(d,"nod")?"nod":"party")),await d.wait(3600),await d.act("done")},14e3);e.set("nod");let u=0;e.every(420,()=>{u++<14&&e.sound(
"drum",{loud:u%2?.7:.4})}),await e._(f),await e.play("hearts"),e.world.count(a,"overheard")}}};var Mw=["#ff5f6d","#ffd45e","#5fd0c0","#c39bff","#7fd46a","#6cc4ec"],Ve=(e,t)=>e+Math.random()*(t-e),vw=(e,t)=>{if(t.pack.costume)for(let a=0;a<12;a++)e.bit(t.x+Ve(-1,1)*t.half,t.y-
Ve(.1,1)*t.high,{color:Z(["#ffffff","#cfc8d4","#a59fae"]),size:Ve(4,8)*e.u,to:[[Ve(-14,14)*e.u,Ve(-16,-4)*e.u,0]],ms:Ve(350,650)})},Rc=700;function D3(e,t){let a=e.map(o=>({...o,late:0,
time:Rc/o.pace+o.fall}));if(!t)return a;let i=[...a].sort((o,s)=>o.time-s.time||o.at-s.at);return i[0].fall&&i[1]&&i.splice(0,2,i[1],i[0]),i.reduce((o,s)=>{let n=Math.max(s.time,o.
time*1.06);return s.fall?s.late=n-s.time:s.pace=Rc/n,s.time=n,s}),a}var _c=["party","heroes","race"],Wc=["held","drop","thrown","secret","moment","group","danger","play"],Bc=class{constructor(t,a){
this.pet=t,this.list=[],this.rest=null,t.go(async()=>{for(t.cast=a;!this.over;){let i=this.list.shift();i?(this.doing=!0,await i(t),this.doing=!1):(await t.wait(60),await this.rest?.(
t))}await this.onlooker?.over(),await t.back(),await t.settle()},"group"),this.run=t.run}get here(){return!this.pet.dead&&this.run===this.pet.run}do(t,a=9e3){let i=I(),o=!1;return this.
list.push(async s=>{await t(s),o=!0}),new Promise(s=>{let n=()=>o||!this.here||I()-i>a?s():V(n,50);n()})}free(t=!1){this.over=!0;let a=()=>{let i=this.pet;!this.here||!t&&!this.doing||
i.go(async()=>{await i.back(),await i.settle()})};t?a():V(a,5e3)}},ji={party:async(e,t)=>{let a=[e.pet,...t.map(o=>o.pet)];e.every(430,()=>{let o=Z(a);e.burst(o.x+Ve(-60,60),o.y-o.
high-Ve(10,90),Mw,14,60,e.u*2)});let i=[-1,1].map(o=>{let s=o<0?Math.min(...a.map(n=>n.x-n.half)):Math.max(...a.map(n=>n.x+n.half));return e.little({x:e.inside(s+o*14*e.u),watch:()=>e.
pet.x})});for(let o of i)o.rise().then(()=>o.alive&&o.set("happy"));e.every(700,()=>{let o=Z(i);o.alive&&!o.moves.length&&o.hop()}),e.each(t,o=>o.loop(o.pick("party"))),e.set(e.pet.
pick("party")),await e.wait(7500);for(let o of a)e.world.count(o,"party")},heroes:async(e,t)=>{let a=[e.pet,...t.map(s=>s.pet)].sort((s,n)=>s.x-n.x),i=e.pet.x;for(let s of a)s.dir=
s.x>i?-1:1;e.shade(.35);let o=a.map(async(s,n)=>{await e.wait(n*260);let r=t.find(c=>c.pet===s),h=async c=>{vw(e,c),c.costume(c.pack.costume);let l=Math.min(...c.pack.states.hero.map(
k=>c.pack.total(k)/c.pack.fps(k)));await c.act("hero",l<1.6?{cycles:Math.ceil(2.6/l)}:{}),vw(e,c),c.costume()};await(r?r.do(h,12e3):e._(h(s)))});await e.all(o),e.shade(0);for(let s of a)
e.world.count(s,"heroes")},race:async(e,t)=>{let a=e.pet,{x0:i,x1:o}=e.ground,s=a.x-i>o-a.x,n=s?-1:1,r=e.u,h=[a,...t.map(B=>B.pet)].sort((B,W)=>W.high-B.high),c=h.length,l=e.ground.
y-e.screen.y0,k=A(Math.min(l*.26,l-h[0].high*1.3)/c,0,8*r),f=B=>B.pack.moves.run||B.pack.moves.walk,u=new Map(h.map(B=>[B,(B.dir=n,B.front(f(B).id,0))])),d=Math.max(...h.map(B=>B.half+
u.get(B))),w=(s?o:i)+n*d,p=B=>n*(c-1-B)*k*.9,m=(s?i:o)-n*Math.min((o-i)*.3,60*r+k*c),y=(B,W)=>{let R=t.find(D=>D.pet===B);return R?R.do(W,15e3):e._(W(B))},g=k*(c-1)+3*r,b=e.box(i,e.
ground.y-g,o-i,g,"z-index:0;overflow:hidden").el.appendChild(Ft("div","pxm-track"));b.style.setProperty("--lane",k+"px");for(let B of[w,m]){let W=b.appendChild(Ft("div","pxm-line"));
W.style.transform=`skewX(${-n*42}deg)`,W.style.left=B-i-1.5*r+"px",W.style.width=3*r+"px"}if(await e.all(h.map((B,W)=>y(B,async R=>{R.row=W+1,R.over(700,D=>R.lane=-k*(c-1-W)*D),await R.
walk(w+p(W)-n*u.get(R),"run"),R.dir=n,R.loop(R.idle())}))),e.shared)for(let B of h)B.clumsy=!1;let v=null,_=sh(e,()=>n*Math.max(...h.filter(B=>B!==v).map(B=>n*B.x)),h),O=ih(h,e);_&&
await _.come(w+n*34*r,e.ground.y-h[0].high*1.15-10*r);for(let B of["3","2","1"]){if(B==="1"&&O){let W=R=>w+p(h.indexOf(R))-n*u.get(R);await y(O,async R=>{let D=f(R);if(await R.stride(
W(R)+n*80*r,{...D,rate:(D.rate||1)*2}),_)return R.loop(R.pick("quiet"));await R.wait(700),await R.act(R.has("shout")?"shout":"failed",{rate:1.5})}),await _?.foul(O,y)?(v=O,y(O,async R=>{
let D=R.lane;R.over(500,P=>R.lane=D*(1-P)),await R.walk(A(w-n*R.half*2,...R.range())),R.dir=n,R.loop(oh(R))})):await y(O,async R=>{await R.stride(W(R),{...R.pack.moves.walk,rate:2}),
R.dir=n,R.loop(R.idle())})}_?e.says({x:_.x,y:_.y-12*r},B,540):e.bit((i+o)/2,e.ground.y-a.high*1.4,{text:B,color:"#ffd45e",size:34,to:[[0,-8,1],[0,-26,0]],ms:700}),await e.wait(600)}
let x=null,j=null,M=0;e.shotWhile(()=>h.filter(B=>B!==v&&B.player.id===f(B).id).length>h.length/2);let C=e.luck("slips")<.35?e.pickOne("who slips",h.filter(B=>B!==v&&B.has("slip"))):
null,S=B=>f(B).speed*B.pack.fps(f(B).id)*(f(B).rate||1),F=h.filter(B=>B!==v),H=D3(F.map(B=>({pace:e.between(62,82,"pace",B)+A((S(B)-70)*.1,-5,5),fall:B===C?B.pack.total("slip")/B.pack.
fps("slip")/1.7:0,at:e.shared?e.shared.cast.indexOf(B.id):0})),!!e.shared);await e.all(h.filter(B=>B!==v).map(B=>y(B,async W=>{let R=f(W),{pace:D,late:P}=H[F.indexOf(B)],L={...R,through:!0,
rate:(R.rate||1)*D/S(W)},X=m+p(h.indexOf(W))-n*u.get(W);if(W===C){let E=W.x,$t=I();await W.stride(N(E,X,Ve(.35,.65)),L);let Yt=I()-$t,It=Math.abs(W.x-E),Ht=I();await W.act("slip",{
rate:1.7});let Qt=Math.abs(X-W.x)*Yt/Math.max(1,It),Zt=Math.abs(X-E)/(Rc*r),dt=(I()-Ht)*(Zt-1)+P*Zt*1e3;L.rate*=A(Qt/Math.max(1,Qt+dt),.6,2.2)}await W.stride(X,L),x||e.burst(m,W.y-
W.high,Mw,22,80,e.u*2),x||=W,j&&(M+=(j.half+W.half)*.85),j=W;let J=A((s?i:o)-n*(x.half+M),...W.range()),et=W.lane;W.over(500,E=>W.lane=et*(1-E)),await W.stride(J,f(W)),W.dir=-n,W.loop(
W===x?W.pick("party"):W.idle())})));for(let B of h)B.clumsy=void 0;b.classList.add("pxm-gone"),await e.all([e.wait(1300),_?.leave()]),x&&e.world.count(x,"won")},snow:async(e,t)=>{let a=[
e.pet,...t.map(o=>o.pet)],i=(o,s)=>{let n=t.find(r=>r.pet===o);n?n.do(s):s(o)};for(let o=0;o<9;o++){let s=a[o%a.length],n=e.pickOne("hit",a.filter(k=>k!==s)),r=Math.sign(n.x-s.x)||
1,h=[s.x+r*s.half*.7,s.y-s.high*.55],c=[n.x+Ve(-8,8),n.y-n.pack.body.h*n.cell*Ve(.4,.8)];i(s,k=>{k.dir=r,k.loop(k.pick("kick"))}),await e.wait(260),e.bit(...h,{color:"#f3f6ff",size:5*
e.u,ms:460,to:Array.from({length:8},(k,f)=>{let u=(f+1)/8;return[(c[0]-h[0])*u,(c[1]-h[1])*u-60*q(u)]})}),await e.wait(460),e.burst(...c,["#fff","#dbe8f4"],9,36,2*e.u),e.shot([s,n]),
e.wait(260).then(()=>e.endShot());let l=n.x;i(n,k=>{k.dir=-r,k.loop(k.pick(o>5?"tickle":"scared")),k.over(160,f=>{k.x=A(l+r*5*e.u*f,...k.range())})}),await e.wait(320)}e.each(t,o=>o.
loop(o.pick("tickle"))),await e.play(e.pet.pick("tickle"))}},Ow={...vu,...Gd,...nu,..._u,...Tu,...Gu,...Vu,...Ju,...ew,...xw,...lw,...mc},Aw={anyone:()=>!0,everybody:()=>!0,"one-th\
at-flies":e=>!!e.pack.moves.fly,"one-that-hangs":e=>!!e.pack.hang,"a-heavy-one":e=>(e.pack.heavy||0)>0,"a-light-one":e=>!e.pack.heavy},_w=e=>new Map(e.flatMap(t=>(t.scenes||[]).map(
a=>{let i=h=>h.pack.id===t.id,o=h=>!i(h)&&(Aw[a.with]?.(h)??h.pack.id===a.with),s=a.starts==="them",n=a.with==="everybody",r=(h,c)=>!h.world||(!a.only||h.world.together.tie(h.id,c.
id)===a.only)&&(!a.if||t.ok(a.if,h,c));return[`${t.id}:${a.id}`,{name:a.name,often:a.often,mood:a.mood??0,several:n,lead:s?o:i,with:(h,c)=>s?i(h)&&r(h,c):o(h)&&r(c,h),play:async(h,c)=>{
let l=n?c:h.invite(!0,c)[0];l&&await(s?a.play(h,l,h.pet):a.play(h,void 0,l))}}]}))),Ww={party:1,heroes:1,snow:1,campfire:2,tower:1,lullaby:1,chase:-2,wake:-2,fish:-2,squatter:-1},G3={
...Object.fromEntries(["campfire","lullaby","bath","sit","yawn","morning","story","housecall","photo","nap"].map(e=>[e,"cosy"])),...Object.fromEntries(["band","listen","carol"].map(
e=>[e,"music"])),...Object.fromEntries(["ride","fountain","setfree","spell"].map(e=>[e,"help"])),share:"share",...Object.fromEntries(["sauna","siesta","cycle"].map(e=>[e,"cosy"])),
repairs:"help",fish:"rob",tongue:"rob"},H3=.1,P3=.35,Ec=75e3,Ac=380,Ew=.4,Sc=(e,t)=>{let a=Math.random()*e.reduce((i,o)=>i+t(o),0);return e.find(i=>(a-=t(i))<0)??e[0]},Nh=class{book=new Map;kept=new Map;constructor(t){
this.world=t,a0(t.save,this.today),this.dangers=new Set,this.ice=new Xr(t),this.brought=_w(t.packs),this.score=new Map,this.spots=new WeakMap}know(){this.brought=_w(this.world.packs)}scene(t){
return Ow[t]||this.brought.get(t)}nameOf(t){return this.brought.get(t)?.name}others(t,a=!1){let i=this.world,o=this.sharing(t);return(o?o.cast.map(n=>i.pets.find(r=>r.id===n)).filter(
Boolean):i.pets).filter(n=>n!==t&&this.inRoom(n)===this.inRoom(t)&&!this.resting(n)&&!n.held&&!n.air&&!n.silent&&n.status==="idle"&&i.standing(n).some(r=>r.key===t.key)&&(a?!["held",
"drop","thrown"].includes(n.busy):!Wc.includes(n.busy)&&!n.asleep&&n.key===t.key))}inRoom(t){return!!this.room?.ids.includes(t.id)}resting(t){return this.inRoom(t)&&!!this.room.rests?.
includes(t.id)}sharing(t){let a=t.shared;return a&&(t.scene?.shared===a||I()<a.until)?a:null}async perform(t,a,i){let o=this.next={};for(let s=0;s<50&&this.next===o;s++){let n=a.map(
h=>this.world.pets.find(c=>c.id===h)),[r]=n;if(n.includes(void 0)||this.world.still||!(ji[t]||this.scene(t)))return!1;if(!r.held&&!r.air&&!r.silent){if(r.shared={cast:a,luck:i,until:I()+
15e3},this.others(r,!0).length===n.length-1&&this.ready(t,r,!0))return this.play(t,r,!0),!0;r.shared=null}await new Promise(h=>V(h,200))}return!1}get choices(){let t=this.world.settings;
return Object.keys(ji).filter(a=>a!=="snow"||t.season&&is(new Date))}scenes(t=this.world.pets.map(a=>a.id)){return t.length<2?[]:[...this.choices,...Object.keys(Ow),...this.brought.
keys(),"steal"].filter(a=>ji[a]||this.possible(a,t))}tie(t,a){let i=na(this.world.save,Ye(t,a));return i>=5?"friends":i<=-5?"rivals":""}mood(t,a){return this.inRoom(t)&&this.inRoom(
a)?Xo[Ye(t.pack.id,a.pack.id)]??0:na(this.world.save,Ye(t.id,a.id))}bond(t,a,i,{kind:o=i>0?"help":"trick",temper:s=!1,small:n=!1}={}){if(!i||t===a||t.friend||a.friend)return;let r=this.
world;if(Xf(r.save,Ye(t.id,a.id),i,{kind:n?"":o,who:t.id,today:this.today,here:r.pets.map(c=>c.id),temper:s&&Math.random()<(t.pack.sorry?P3:H3),small:n,sorry:!!t.pack.sorry})==="fr\
iends")for(let c of[t,a])r.count(c,"friend");r.store()}get today(){return ze(new Date)}feud(t,a){return Rr(this.world.save,Ye(t.id,a.id))}owes(t,a){return t.pack.sorry?Zf(this.world.
save,t.id,a.id,this.today):0}owing(t){return this.others(t).some(a=>this.owes(t,a))}sorry(t,a){if(t.friend||a.friend)return!1;let i=Jf(this.world.save,t.id,a.id,this.today);return this.
world.store(),i}tired(t,a){return!!this.feud(t,a)&&qf(this.world.save,Ye(t.id,a.id),this.today)}settle(t,a){t.friend||a.friend||(Br(this.world.save,Ye(t.id,a.id),"over",t.id,this.today),
this.world.store())}best(t){return Er(this.world.save,t.id)}after(t,a,i){let o=this.scene(t)?.mood??Ww[t]??0;for(let s of i)this.bond(a,s,o,{kind:G3[t]||(o>0?"play":"trick"),temper:o<
-1}),o<0&&this.tricked(a);for(let s of[a,...i])this.world.wishes?.saw(s,`scene:${t}`)}tricked(t){this.score.set(t.id,(this.score.get(t.id)||0)+1),this.last=t.id}culprit(){let t=this.
world.pets,a=i=>(this.score.get(i.id)?1e3+(i.id===this.last?1e3:0):0)+(i.pack.pranks?.chase?100:0)+t.length-t.indexOf(i);return t.reduce((i,o)=>a(o)>a(i)?o:i,t[0])}even(t){this.score.
delete(t.id)}any(t){a0(this.world.save,this.today)&&this.world.store();let{odds:a}=this.world,i=this.world.pets.find(f=>f.pack.sorry&&(f===t||!f.busy&&!f.asleep&&!f.held&&!f.air)&&
this.ready("sorry",f)&&this.owing(f));i&&(t=i);let o=this.others(t);if(!o.length||a.lead===t.id&&!i||this.inRoom(t)&&!this.room.host)return!1;let s=f=>this.ready(f,t),n=o.some(f=>this.
mood(t,f)>=5),r=o.some(f=>this.mood(t,f)<=-5),h=o.some(f=>this.tired(t,f)),c=o.some(f=>f===this.culprit()&&(this.score.get(f.id)||0)>=2),l=[...Object.entries(t.pack.pranks||{}).map(
([f,u])=>[f,f==="wake"?0:u*4]),["revenge",c?30:0],["share",n?8:2],["sit",n?6:0],["huff",r?4:0],["rub",h?60:0],...["line","tellhim"].map(f=>[f,r?7:0]),...["shake","finish"].map(f=>[
f,n?9:0]),["keep",pc(t).length?6:0],["standup",t.pack.sorry?3:0],...Object.keys(mc).map(f=>[f,16]),...["hide","goal","copy","band","photo","yawn"].map(f=>[f,3]),...["behind","shove"].
map(f=>[f,r?6:2]),["ice",3],["court",8],["dragon",5],["carol",f0(new Date)&&this.world.settings.season?9:0],...[...this.brought].map(([f,u])=>[f,u.lead(t)?u.often*2:0])].filter(([f,
u])=>u>0&&s(f));l.push(["",5],...this.choices.filter(f=>!_c.includes(f)||s(f)).map(f=>[f,2]));let[k]=i?["sorry"]:Sc(a.fresh("scene:",l,f=>f[0]),f=>f[1]);return k?this.play(k,t):this.
world.meet(),this.world.pets.some(f=>f.busy&&(f===t||!k&&o.includes(f)))?(a.lead=t.id,a.took("scene","scene:"+k),!0):!1}rouse(t){return!t.pack.pranks?.wake||this.world.odds.t<(this.
roused||0)||!this.ready("wake",t)?!1:(this.roused=this.world.odds.t+Gl.minutes*60*this.world.odds.busy,Math.random()<Gl.chance&&this.play("wake",t),t.busy==="group")}ready(t,a,i=!1){
if(t==="steal")return this.world.family.length>1;let o=this.scene(t);return(o?.whole||_c.includes(t))&&!i&&this.world.pets.some(n=>n.air||Wc.includes(n.busy))?!1:o?(a?[a]:this.world.
pets).some(n=>!n.held&&o.lead(n)&&this.partners(t,n,i).length>(o.few||2)-2):!!ji[t]&&!!a&&this.others(a,i).length>0}possible(t,a){if(t==="steal")return a.length>1;let i=this.scene(
t);if(i.few)return this.world.pets.filter(s=>a.includes(s.id)&&i.lead(s)).length>=i.few;let o=this.world.packs.filter(s=>a.includes(s.id)).map(s=>({pack:s}));return o.length>=(i.needs||
2)&&o.some(s=>i.lead(s)&&o.some(n=>n!==s&&(!i.with||i.with(n,s))))}partners(t,a,i){let o=this.scene(t),s=o.pick?.(a);if(s)return s.filter(h=>!h.held&&!h.air&&h.status==="idle");let n=(o.
sleepers&&!i?this.asleep(a):this.others(a,i)).filter(h=>(!o.with||o.with(h,a))&&(i||!o.only||this.tie(a.id,h.id)===o.only)&&(i||!o.not||this.tie(a.id,h.id)!==o.not));if(n.length+1<
(o.needs||2)&&this.others(a,i).length+1<o.needs)return[];let r=o.first&&n.filter(h=>o.first(h,a));return r?.length?r:n}asleep(t){return this.world.pets.filter(a=>a!==t&&a.asleep&&!a.
roof&&!a.held&&a.key===t.key)}play(t,a,i=!1,o=null){if(a&&this.inRoom(a)&&!this.sharing(a)){if(!i&&!this.room.host||this.resting(a))return;t!=="steal"&&this.ready(t,a,i)&&this.room.
start(t,a,[a,...this.others(a,i)]);return}if(t==="steal")return this.steal(a,i);if(this.scene(t))return this.prank(t,a,i,o);!ji[t]||this.world.still||!a||a.go(async()=>{await a.down(),
a.cast=a;let s=a.scene=new me(a);s.asked=i,s.name=t;let n=_c.includes(t)?await this.everybody(s):s.invite(i);n.length&&(await s.gather(n),await s._(Promise.race([ji[t](s,n),s.wait(
Ec)])),this.after(t,a,n.map(r=>r.pet)),a.scene.close(),await a.settle())},"group")}start(t,a){this.play(t,ji[t]||this.scene(t)&&this.ready(t,a,!0)?a:null,!0)}prank(t,a,i=!1,o=null){
a||=Z(this.world.pets.filter(s=>this.ready(t,s,i))),!(!a||this.world.still||!this.ready(t,a,i)||this.inRoom(a)&&!this.sharing(a))&&a.go(async()=>{await a.down(),a.cast=a,await this.
act(t,a.scene=new me(a),i,o),a.scene?.close(),await a.settle()},"group")}async act(t,a,i,o){let s=this.scene(t);a.asked=i,a.name=t,s.whole&&(i=!0,await this.land(a));let n=this.partners(
t,a.pet,i);if(!n.length)return;let r=s.mood??Ww[t]??0,h=s.several?a.invite(i):n.includes(o)?o:Sc(n,c=>Math.max(1,6+Math.sign(r)*this.mood(a.pet,c)));await a._(Promise.race([s.play(
a,h),a.wait(s.longest??Ec)])),this.after(t,a.pet,s.several?h.map(c=>c.pet).filter(c=>!s.with||s.with(c,a.pet)):[h])}async land(t){this.hush=t;let a=i=>i!==t.pet&&(i.air||["held","d\
rop","thrown"].includes(i.busy));for(let i=0;i<30&&this.world.pets.some(a);i++)await t.wait(100)}async everybody(t){return await this.land(t),t.invite(!0)}guests(t,a,i){return this.
others(t,a).filter(o=>!i||o===i).map(o=>new Bc(o,t))}stage(t,a){let i=t.ground,o=r=>r.x1-r.x0;if(o(i)>=a*.9)return i;let s=this.world.reach(t).filter(r=>!r.hang&&!r.high&&o(r)>o(i));
return s.filter(r=>o(r)>=a*.9).sort((r,h)=>Math.abs(r.y-i.y)-Math.abs(h.y-i.y))[0]||s.sort((r,h)=>o(h)-o(r))[0]||i}async gather(t,a,i=0,o=0){let s=t.pet,n=[s,...a.map(d=>d.pet)].sort(
(d,w)=>d.x-w.x),r=n.reduce((d,w)=>d+w.half*2.7,i+Math.abs(o)),h=this.stage(s,r),c=Math.min(1,(h.x1-h.x0)/r),l=A(s.x-r*c/2,h.x0,Math.max(h.x0,h.x1-r*c));o<0&&(l-=o*c);let k=new Map;
for(let d of n)k.set(d,l+d.half*1.35*c),l+=(d.half*2.7+(d===s?i:0))*c;let f=(h.x0+h.x1)/2,u=async d=>{let w=k.get(d);d!==s&&(d.looks=()=>t.open?{x:s.x,y:s.y-s.high*.5}:null,await d.
wait(60+Math.random()*(160+420*go(d).wakes)),d.looks=null),d.key!==h.key?await d.jump(h,w):await d.walk(w,"run"),d.dir=d===s?w>f?-1:1:w>k.get(s)?-1:1,d.loop(d.idle())};await t.all(
[u(s),...a.map(d=>d.do(u))])}onStage(t,a){let i=this.world;i.still||this.others(t).filter(o=>Math.abs(o.x-t.x)<Ac*i.unit+t.half+o.half).forEach(o=>{let{wakes:s,nosy:n}=go(o);V(()=>{
if(!a.open)return;if(Math.abs(o.x-t.x)<this.beside(o,t)-4||Math.random()<.3+n*.7)return this.watch(o,t,a);if(o.busy)return;let r=I()+1500+Math.random()*3e3,h=()=>a.open&&I()<r?{x:t.
x,y:t.y-t.high*.5}:null;o.looks=h},300+Math.random()*(700+s*1600))})}welcome(t){let a=this.world,i=!a.still&&a.settings.wander!=="none"&&Wn(t,o=>!o.busy&&!o.asleep&&o.status==="idl\
e");return!i||t.busy||!this.ready("door",i)?!1:(this.play("door",i,!1,t),!0)}gape(t){let a=this.world;if(!a.still)for(let i of a.pets)i===t||i.busy||i.asleep||i.held||i.air||i.silent||
i.roof||i.status!=="idle"||Math.abs(i.x-t.x)>Ac*a.unit+t.half+i.half||i.go(async()=>{i.loop(i.pick("quiet")),i.looks=()=>({x:t.x,y:t.y-t.high*.5}),await i.wait(200+Math.random()*(300+
700*go(i).wakes)),i.dir=t.x<i.x?-1:1,await i.wait(200+Math.random()*400),await i.act(this.mood(i,t)<=-5||Math.random()<.4?"tickle":"scared")},"watch")}show(t){return Wd(this.world.
pets).find(a=>a.pet.key===t.key&&!a.pet.gone)}inMiddle(t){let a=this.show(t);if(!a||a.passes||xa(t))return;let i=this.world.pets,[o,s]=t.range(),[n,r]=rn(a,i),h=zr(t,[n,r],[o,s]);if(h===
void 0)return;let c=h<(n+r)/2?-1:1,l=k=>i.every(f=>f===t||f.gone||f.key!==t.key||xa(f)&&f!==a.apart||Math.abs(f.bound-k)>(f.half+t.half)*.9);for(let k=h;k>=o&&k<=s;k+=c*8*this.world.
unit)if(l(k))return k;return h}patience(t,a){let[i,o]=[t.x,a].sort((n,r)=>n-r);return o-i>t.half*4&&this.world.pets.some(n=>n!==t&&!n.gone&&n.key===t.key&&!xa(n)&&n.x>i&&n.x<o)?5e3:
this.passing(t)?2e3:0}passing(t){let a=this.show(t),i=I(),o=!1;for(let s of a?this.world.pets.filter(n=>xa(n)===a):[]){let n=this.spots.get(s);!n||i-n.t>400?this.spots.set(s,{x:s.x,
t:i,moves:!0}):i-n.t>90&&this.spots.set(s,{x:s.x,t:i,moves:Math.abs(s.x-n.x)>2*this.world.unit}),o||=!!s.way||this.spots.get(s).moves}return o}beside(t,a){return a.pack.W/2*a.cell*
.9+t.half}seat(t,a){let i=this.beside(t,a),[o,s]=t.range(),n=t.x<a.x?-1:1,r=c=>this.world.pets.every(l=>l===t||l===a||l.gone||l.key!==t.key||Math.abs(l.bound-c)>(xa(l)?nn(l)+t.half:
(l.half+t.half)*.85));return Math.abs(t.x-a.x)>=i-4&&r(t.x)?t.x:[n,-n].flatMap(c=>Array.from({length:12},(l,k)=>a.x+c*(i+k*24*this.world.unit))).filter(c=>c>=o&&c<=s).find(r)??t.x}attend(t){
let a=this.show(t);if(!a||a.pet.busy!=="group"||a.missed?.has(t)||this.hush?.open||this.world.still||this.world.calm())return!1;let i=new mo(t,a);return t.go(async()=>{await i.notice(
this.inMiddle(t)!==void 0);let o=I()+1e3*(8+22*i.temper.nosy)*(.7+Math.random()*.6);for(;a.open&&I()<o;)await t.wait(100),await i.live();(a.missed||=new Set).add(t),await i.over(),
await t.back()},"watch"),!0}watch(t,a,i){if(!i.open||!this.others(a).includes(t))return;let o=a.pack.crowd?.[i.secret?.id],s=this.mood(t,a),n=new mo(t,i,{eyes:()=>a.gone?t.x:a.x,like:o});
t.go(async()=>{let r=Math.abs(t.x-a.x)<this.beside(t,a)-4;if(await n.notice(r),r){let u=this.seat(t,a);Math.abs(u-t.x)>4&&await n.walk(u)}else n.stand();let h=t.reaction("secret",a,
i.secret?.id);h&&(t.looks=null,await t.respond(h,a),n.look());let c=I()+1e3*(6+16*n.temper.nosy)*(.7+Math.random()*.6),l=I()+1500+Math.random()*1500;for(;i.open&&I()<c;)await t.wait(
100),await n.live(),!(I()<l||o==="dance")&&(l=I()+3500+Math.random()*3e3,!(!n.minds||!i.open)&&(await t.act(o==="laugh"?"tickle":o==="scared"?"scared":"meet"),n.stand()));let k=!i.
open;if(await n.over(),!k)return t.back();!a.gone&&Math.abs(a.x-t.x)>8&&(t.dir=a.x<t.x?-1:1),!a.gone&&s<=-5?await t.act(t.pack.states.snubbed?"snubbed":"failed"):n.minds&&await t.act(
o==="scared"?Z(["scared","waking"]):o==="laugh"?"tickle":Z(["done","tickle","thanks"])),s>-5&&Math.random()<.3&&this.bond(t,a,1,{small:!0});let f=t.pack.copies?.[`${a.pack.id}:${i.
secret?.id}`];f&&Math.random()<Ew&&await t.play(f),await t.back()},"watch")}turns(t,a,i=!1){if(a.on||a.byHand||this.world.still||t.roof)return[];let o=a.like||!a.play||typeof a.play==
"string",s=this.others(t,i);return(a.stolen?s.filter(r=>Aw[a.stolen.by]?.(r)??r.pack.id===a.stolen.by).map(r=>({id:"own",egg:a,by:r,often:a.stolen.often})):[]).concat(Object.entries(
Mc).flatMap(([r,h])=>(h.for?h.for.includes(`${t.pack.id}:${a.id}`):o)?s.filter(c=>!h.by||h.by(c)).map(c=>({id:r,egg:a,by:c,often:h.for?1:.1})):[]))}showing(t){return this.world.pets.
some(a=>a!==t&&a.busy==="secret"&&a.key===t.key&&Math.abs(a.x-t.x)<Ac*1.5*this.world.unit+t.half+a.half)}turn(t,a){let{odds:i}=this.world;if(!i.due("steal"))return null;let o=a.flatMap(
r=>this.turns(t,r)),s=o.filter(r=>r.by.id!==this.thief),n=this.whose(t,s.length?s:o);return n?(this.thief=n.by.id,i.took("steal"),n):null}chance(t,a){let i=this.turns(t,a);return i.
length&&Math.random()<=Ew*Math.max(...i.map(o=>o.often))?this.whose(t,i):null}whose(t,a){return a.length&&Sc(a,i=>i.often*(2-Math.sign(this.mood(t,i.by))))}async twist(t,{id:a,egg:i,
by:o}){let s=t.pet,n=a==="own"?i.stolen:Mc[a],[r]=t.invite(!0,o);if(!r)return!1;s.cast=s,t.thief=o;let[h,c]=s.range(),l=this.world.pets.filter(u=>u!==s&&u!==o&&!u.gone&&u.on===s.key),
k=Math.min(s.half+o.half*2+34*this.world.unit,(c-h-l.reduce((u,d)=>u+d.half*2,0))/2);k>s.half&&de(t,s.x-k,s.x+k),a==="own"&&t.enter(o);let f=[i.like||i.play||i.id,i.id];return t.shotWhile(
()=>!o.gone&&Math.abs(o.x-s.x)<(s.half+o.half)*1.3&&(f.includes(s.player.id)||f.includes(o.player.id)),[s,o]),await t._(Promise.race([n.play(t,r,i.like||i.play||i.id),t.wait(Ec)])),
this.world.count(o,"stage"),n.nice||(this.bond(o,s,-1,{kind:"stage",temper:!0}),this.tricked(o)),!0}steal(t,a=!0){let i=this.world.pets.filter(r=>(!t||r===t)&&!r.held).flatMap(r=>r.
pack.secrets.filter(h=>!r.muted(h.id)&&r.dressed(h)).flatMap(h=>this.turns(r,h,a).map(c=>({...c,star:r}))));if(!i.length)return;let o=[...new Set(i.map(r=>r.id))],s=Z(o.filter(r=>r!==
this.stole))||o[0],n=Z(i.filter(r=>r.id===s));this.stole=s,n.star.secret(n.egg.id,n)}danger({from:t,surface:a,x:i,half:o,luck:s=.35}){let n={from:t,surface:a,at:i,half:o,luck:s,x:i(),
v:0,dir:0,on:!0,t:I(),seen:new Set};return this.dangers.add(n),()=>{n.on=!1,this.dangers.delete(n)}}step(t){let a=this.world;this.ice.step(t);for(let i of this.dangers){let o=i.at(),
s=(t-i.t)/1e3;if(!(!Number.isFinite(o)||s<=0)&&(i.v=i.v*.7+.3*(o-i.x)/s,i.x=o,i.t=t,!(Math.abs(i.v)<30))){i.dir=Math.sign(i.v);for(let n of a.littles)!n.lift&&!n.leaving&&!i.seen.has(
n)&&Math.abs(n.x-o)<i.half*1.6&&!n.scene&&(i.seen.add(n),n.hop(i.half*2.2));for(let n of a.things.set)n.surface===i.surface&&!i.seen.has(n)&&Math.abs(n.x-o)<i.half&&(i.seen.add(n),
a.things.kick(n,i.dir*Ve(120,420),Ve(380,620)));for(let n of a.pets){let r=(n.x-o)*i.dir-i.half-n.half;n===i.from||i.seen.has(n)||n.key!==i.surface||n.roof||n.held||n.air||n.silent||
r<-i.half||["held","drop","thrown","secret","group"].includes(n.busy)||(i.seen.add(n),n.go(async()=>{await this.dodge(n,i),await n.back()},"danger"))}}}}async dodge(t,a){let i=this.
world.unit,o=t.pack,s=()=>(t.x-a.x)*a.dir-a.half-t.half*.8,n=()=>!a.on||s()<Math.max(6*i,Math.abs(a.v)*.12);t.hush();let r=Math.max(0,s())/Math.max(60,Math.abs(a.v));t.loop(t.pick(
"quiet")),t.looks=()=>a.on?{x:a.x,y:t.y-a.half}:null,await t.wait(1e3*Math.min(r*.3,Ve(.1,.2+go(t).wakes))),t.dir=-a.dir,(r<.8||!Cd(t))&&t.loop(t.pick("scared"));let h=Ve(50,130)*i;
if(await t.every(()=>!a.on||s()<h),a.on){let c=o.moves.flee||o.moves.run||o.moves.walk,l=()=>t.range()[a.dir>0?1:0];Math.abs(l()-t.x)>12&&(t.dir=a.dir,t.loop(c.id,{rate:c.rate}),await t.
each(k=>{let f=l()-t.x;return t.x+=Math.sign(f)*Math.min(Math.abs(f),c.speed*t.cell*Math.min(k,4)),n()||Math.abs(l()-t.x)<1}),n()||(t.dir=-a.dir,t.loop(t.pick("scared")))),await t.
every(n)}if(a.on){if(Math.random()<a.luck){await this.bowl(t,a.dir);return}await this.over(t,a),t.dir=a.dir,await t.act("meet")}}async over(t,a){let i=this.world.unit,o=t.y,s=A((a.
half+t.half)*2/Math.max(120,Math.abs(a.v))*1e3+200,520,1300),n=a.half*2+16*i,r=t.key;t.air=!0,t.on="",t.loop(t.flies?t.pack.moves.fly.id:t.pick("air")),await t.over(s,h=>{t.y=o-n*Math.
min(1,q(h)*1.25)}),t.land(this.world.surface(r)||t.fallback(),t.x),await t.touch()}async bowl(t,a){let i=this.world.unit,o=t.x,s=t.pack.states.flat&&Math.random()<.5;t.dir=-a,s||t.
over(520,n=>{t.x=A(o+a*34*i*Q(n),...t.range())}),await t.act(s?"flat":t.pack.states.faint?"faint":"failed"),this.world.count(t,"bowled"),!(s||!t.pack.states.faint)&&(await t.wait(Ve(
700,1800)),await t.act("revive"))}fiddle(t,a){if(!a.live||a.by)return;let i=this.world,o=a.pet,s=n=>!n.dead&&!Wc.includes(n.busy)&&!n.asleep&&!n.held&&!n.air&&!n.roof&&n.status==="\
idle"&&n.key===a.surface;t.go(async()=>{let n=i.surface(a.surface);await t.down(),n&&t.key!==n.key&&await t.jump(n);let r=t.x<a.x?-1:1;if(await t.walk(a.x+r*(t.half+4*i.unit)),!(!a.
live||a.by))if(t.dir=a.x>t.x?1:-1,Math.random()<(t.pack.steals??.3))await this.grab(t,a,o,s);else{let h=s(o)&&o!==t&&Math.sign(o.x-a.x)||t.dir;if(h!==t.dir&&(await t.walk(a.x-h*(t.
half+4*i.unit)),t.dir=h),!a.live)return;let c=t.act("kick",{rate:1.4});await t.wait(220);let l=o!==t&&o.key===a.surface?Math.abs(o.x-a.x):Ve(80,200);i.things.kick(a,h*A(l*1.5,120,620),
Ve(380,520)),await c,o!==t&&s(o)&&a.live&&o.use(a)}})}async grab(t,a,i,o){this.bond(t,i,-1,{kind:"rob",temper:!0});let s=this.world,n=ss(t.pack,a.pet.pack,a.thing.id,a.dress);if(n){
let m=t.x<a.x?-1:1,[y,g]=t.range(),b=t.apart(a.pet.pack===t.pack?a.thing.id:"gift"),v=j=>a.x+j*b,_=j=>v(j)>=y&&v(j)<=g,O=j=>(t.pack.turn==="flip"&&-j!==t.pack.faces)==!!a.flip,x=[-1,
1].sort((j,M)=>_(M)-_(j)||O(M)-O(j)||(M===m)-(j===m))[0];if(await t.walk(v(x)),!a.live||a.by)return;t.dir=-x}let[r,h]=t.range(),c=t.x-r>h-t.x?r:h,l=i!==t&&o(i);a.by=t,s.things.set.
delete(a),s.things.set.add(a),t.hush(),n&&(a.drawn=n,await t.act("take",{item:n,rate:1.5}),t.item=n);let k=!1;l&&i.go(async()=>{i.dir=Math.sign(t.x-i.x)||1,await i.act("scared",{rate:1.5});
let m=i.pack.moves.run||i.pack.moves.walk;i.loop(m.id,{rate:(m.rate||1)*1.25}),await i.each(y=>{let g=t.x-i.x,b=(i.half+t.half)*.9;return i.dir=Math.sign(g)||1,Math.abs(g)<=b+1||a.
by!==t?!0:(i.x=A(i.x+i.dir*Math.min(Math.abs(g)-b,m.speed*i.cell*1.25*Math.min(y,4)),...i.range()),i.x===i.range()[i.dir>0?1:0])}),k=!0,await i.wait(500),a.live&&i.use(a)});let{sneak:f,
run:u,walk:d,carry:w}=t.pack.moves,p=n?w:f||d;await t.stride(c,l?n?{...w,rate:2}:u||p:p),n&&t.loop(w.id,{item:n,rate:.01});for(let m=0;l&&m<40&&!k;m++)await t.wait(100);n&&!k&&await t.
act("give",{item:n,rate:1.3}),this.put(a,n&&!k),await t.act(k?"scared":"tickle")}put(t,a){let i=t.by;if(!i)return;let[o,s]=t.drawn?De(i):Oe(i);t.by=null,t.surface=i.shelf().key,t.x=
a?i.x+i.dir*i.laid(t.pet.pack===i.pack?t.thing.id:"gift"):o,t.alt=a?0:Math.max(1,i.y-s-t.h*this.world.unit/2),t.v=0,t.drawn&&(i.player.opts.item===t.drawn&&(i.player.opts={...i.player.
opts,item:"nothing"},i.player.redraw=!0),i.item===t.drawn&&(i.item=null),!a&&Rd(i.pack,t.thing.id)&&!this.world.still&&t.c.animate?.([{rotate:i.dir*90+"deg"},{rotate:"0deg"}],{duration:220,
easing:"ease-in"}),t.drawn="")}};var jc=150,Pa=48,$3=(e,t)=>Math.round(t*(.5+.5*Math.sin(e/Pa*2*Math.PI)*.7+.15*Math.sin(e/Pa*6*Math.PI))),Cc=["#7cc4ee6e","#5aa6e472","#3f86d478","#2f6bbe80","#25549f88"],L3=Array.
from({length:256},(e,t)=>t.toString(16).padStart(2,"0")),F3=Pa*10,Th=new WeakMap,av=e=>{if(Th.get(e)===null){let a=Math.min(F3,e.width),i=e.getContext("2d").getImageData(0,0,a,e.height).
data,o=Array.from({length:a*e.height},(s,n)=>i[n*4+3]&&"#"+[0,1,2,3].map(r=>L3[i[n*4+r]]).join(""));Th.set(e,{w:a,h:e.height,px:o,long:Pa})}return Th.get(e)},Ih=class{constructor(t,a){
Object.assign(this,{world:t,star:a,swims:new Map,up:0,open:!0,t:0,way:null,parts:[]}),this.bits=new Set,this.draw()}basins(){let t=this.world,{clientWidth:a,clientHeight:i}=t.layer;
return t.screens?.()?.length&&t.surfaces().filter(o=>o.place==="floor")||[{x0:0,x1:a,y:i}]}basin(t,a){let i=o=>Math.max(o.x0-t,t-o.x1,0)*1e4+(o.y<a-4?1e3:0)+Math.abs(o.y-a);return this.
pools.reduce((o,s)=>i(s)<i(o)?s:o)}line(t,a){return this.basin(t,a).y-this.up}get deep(){let t=this.world,a=t.unit,i=Math.min(...(t.screens?.()||[]).map(o=>o.y1-o.y0),t.layer.clientHeight);
return A(i*.28,24*a,74*a)}draw(){let t=this.world.unit,a=this.deep;this.pools=this.basins(),this.size=this.key();for(let{box:i}of this.parts)i.remove();this.parts=this.pools.flatMap(
i=>{let o=a+12*t,s=i.x1-i.x0;return[0,1].map(n=>{let r=Ft("div",`pxm-extra ${n?"pxm-front":"pxm-back"}`,this.world.layer);r.style.cssText=`left:${i.x0}px;top:${i.y-o}px;width:${s}p\
x;height:${o}px;overflow:hidden`;let h=Ft("canvas","",r);return this.waves(h,n,Math.ceil(s/t)+Pa*2,Math.ceil(a/t)+10,t),{box:r,c:h,front:n,high:o}})})}key(){return[this.world.unit,
this.deep,...this.basins().flatMap(t=>[t.x0,t.x1,t.y])].map(Math.round).join()}waves(t,a,i,o,s){t.width=i,t.height=a?o:8,Th.set(t,null),t.style.cssText=`position:absolute;left:0;to\
p:0;width:${i*s}px`;let n=t.getContext("2d"),r=(h,c,l,k=1,f=1)=>{n.fillStyle=l,n.fillRect(h,c,k,f)};for(let h=0;h<i;h++){let c=5-$3(a?h:h+Pa/2,a?4:5);if(!a){r(h,c,"#c9ecfb99"),r(h,
c+1,"#6fb3e688",1,7-c);continue}r(h,c,"#e9f9ffee"),r(h,c+1,"#a5dcf6b0");for(let l=c+2;l<o;l++){let k=(l-c)/(o-8)*Cc.length,f=[0,.5,.75,.25][h%2+2*(l%2)];r(h,l,Cc[A(Math.floor(k+(f-
.4)*.45),0,Cc.length-1)])}[9,10,11,30,31].includes(h%Pa)&&r(h,c+5+(h%Pa>20?4:0),"#d6f3ff66")}}to(t,a){return new Promise(i=>{this.way?.ok(),this.way={from:this.up,to:t,t0:I(),ms:this.
world.still?1:a,ok:i}})}rise(t=2800){return this.to(this.deep,t)}async drain(t=2400){this.ebbs=!0,await this.to(-8*this.world.unit,t),this.end()}end(){if(this.open){this.open=!1,this.
way?.ok();for(let t of[...this.parts.map(a=>a.box),...this.bits])t.remove();this.world.water===this&&(this.world.water=null);for(let t of[...this.swims.keys()])this.dry(t)}}has(t){
return this.swims.has(t)}holds(t){return this.open&&!!this.swims.get(t)?.up}how(t){return{id:t.pack.swim?.sinks?"":t.pack.moves.walk.id,deep:t.pack.body.h*.2,...t.pack.swim}}floor(t,a){
let i=this.world;return i.surface(a.key)||i.surface("floor",t.x)}join(t){let a=this.how(t),i={key:t.key,how:a,up:!a.sinks,bob:Math.random()*6,way:Math.random()<.5?-1:1,next:0};this.
swims.set(t,i),t!==this.star&&this.swim(t,i,!0),i.up&&(t.air=!0,t.on="")}swim(t,a,i){t.go(async()=>{i&&a.how.say&&t.say(a.how.say,null,3200),t.loop(a.how.sinks?a.how.id||t.pick("qu\
iet"):a.how.id,{shadow:!!a.how.sinks}),await t.every(()=>!this.swims.has(t));let o=a.how.after||"tickle";await(t.pack.states[o]?t.act(o):t.play(o)),await t.back()},"swim")}dry(t){let a=this.
swims.get(t);this.swims.delete(t),a?.up&&t.air&&!t.held&&t.land(this.floor(t,a),t.x)}step(t){let a=this.world,i=a.unit;if(this.t+=t,this.size!==this.key()&&(this.draw(),this.way&&!this.
ebbs?this.way.to=this.deep:this.way||(this.up=this.deep)),this.way){let{from:o,to:s,t0:n,ms:r,ok:h}=this.way,c=Math.min(1,(I()-n)/r);this.up=N(o,s,Q(c)),c===1&&(this.way=null,h())}
if(this.open){this.parts.forEach(({c:o,front:s,high:n})=>{let r=this.t*(s?11:-7)%Pa-Pa;o.style.transform=`translate(${zt((s?r:r+Pa/2-Pa/2)*i)}px,${zt(n-this.up-(s?5:7)*i)}px)`});for(let o of[
...a.pets])this.carry(o,t,i);for(let o of this.swims.keys())a.pets.includes(o)||this.swims.delete(o);for(let o of a.things.set){let s=!o.by&&a.surface(o.surface),n=s?s.y-this.line(
o.x,s.y)-5*i:0;n>0&&(o.alt=Math.max(o.alt>0&&o.alt<1?1:o.alt,Math.min(n,o.alt+jc*i*t)),o.v=0)}for(let o of a.littles){let s=a.surface(o.surface),n=s?s.y-this.line(o.x,s.y)-6*i:0;o.
leaving||n<=0&&!o.wet||(o.wet=n>0,o.lift=Math.max(0,Math.min(n+Math.sin(this.t*3+o.x)*i,o.lift+jc*i*t)),o.wet||(o.lift=0))}}}carry(t,a,i){let o=this.swims.get(t),s=this.line(t.x,t.
y);if(!o){if(t.held||t.air||t.gone||t.silent||t.sink||t.side||t.roof||!t.on)return;let{sinks:r,deep:h}=this.how(t);t.y-s>(r?t.pack.body.h*.6:h)*t.cell&&this.join(t);return}if(t.held||
t.gone||t.side){this.swims.delete(t);return}let n=this.floor(t,o);if(o.how.sinks){if(t.y-s<t.pack.body.h*.5*t.cell)return this.dry(t);this.t>o.next&&(o.next=this.t+.25+Math.random()*
.9,this.bubble(t.x+(Math.random()-.5)*t.half,t.y-t.pack.body.h*t.cell*.55,i))}else{let r=Math.sin(this.t*2.6+o.bob)*1.4*i,h=s+o.how.deep*t.cell+r;if(t.y=t.y>h?Math.max(h,t.y-jc*i*a):
Math.min(h,n.y),s+o.how.deep*t.cell>=n.y)return this.dry(t);if(t.busy==="swim"&&t.player.id===o.how.id){let[c,l]=t.range(n);(t.x<=c+2||t.x>=l-2)&&(o.way=t.x<=c+2?1:-1);for(let k of this.
swims.keys())k!==t&&this.swims.get(k).up&&Math.abs(k.x-t.x)<(t.half+k.half)*1.15&&(o.way=Math.sign(t.x-k.x)||o.way);t.dir=o.way,t.x=A(t.x+o.way*13*i*a,c,l)}}!t.busy&&t!==this.star&&
this.swim(t,o)}bubble(t,a,i){let o=Ft("div","pxm-extra",this.world.layer),s=(Math.random()<.4?3:2)*i,n=Math.max(0,a-this.line(t,a)-3*i);o.style.cssText=`width:${s}px;height:${s}px;\
box-sizing:border-box;border:${i}px solid #e6f8ff;background:#9fd8f566`,this.bits.add(o),o.animate([0,.25,.5,.75,1].map((r,h)=>({transform:`translate(${zt(t+(h%2?2:-2)*i)}px,${zt(a-
n*r)}px)`})),{duration:500+n*7,easing:"linear"}).onfinish=()=>{this.bits.delete(o),o.remove()}}};var z3={notice:["meet","!"],warn:["hello","$!"],ouch:["scared"],blame:["snubbed","Again?"],gotcha:["meet","Aha!"],laugh:["tickle"]},me=class{constructor(t){this.pet=t,this.world=t.
world,this.run=t.run,this.open=!0,this.parts=new Set,this.extras=new Set,this.guests=[],this.crowd=new Set,this.kept=null,this.thief=null,this.eyes=()=>t.x,this.apart=null,this.key=
null,this.risks=[],this.steps=new Set,this.timers=new Set,this.shared=this.world.together.sharing(t),this.drawn={}}luck(t,a=null){if(!this.shared)return Math.random();let i=`${t}:${a?
this.shared.cast.indexOf((a.pet||a).id):""}`;return this.drawn[i]=(this.drawn[i]||0)+1,dd(this.shared.luck,`${i}:${this.drawn[i]}`)}between(t,a,i,o){return t+this.luck(i,o)*(a-t)}pickOne(t,a){
let i=s=>this.shared.cast.indexOf((s.pet||s).id),o=this.shared?[...a].sort((s,n)=>i(s)-i(n)):a;return o[Math.floor(this.luck(t)*o.length)]}rare(t){return this.shared?this.luck(t)<mr[t].
chance:this.world.odds.rare(t,this.asked)}get still(){return this.world.still}get u(){return this.world.unit}get w(){return this.world.layer.clientWidth}get h(){return this.world.layer.
clientHeight}get ground(){return this.pet.ground}shot(t=[],...a){this.key={who:[t].flat().filter(Boolean),things:a.flat().filter(Boolean).map(i=>i.el||i)},this.shown=!0}endShot(){this.
key=null}best(t,...a){this.shot(t,...a),this.key.best=!0}shotWhile(t,...a){let i=!1;this.tick(()=>{let o=!!t();return o&&!i&&this.shot(...a),!o&&i&&this.endShot(),i=o,!0})}get screen(){
return this.world.screen(this.pet.x,this.ground.y-1)}sky(t,a){let{y0:i,y1:o}=this.screen;return this.world.view(this.pet.x,A(t,i+1,o-1),a)}down(t){return N(this.screen.y0,this.ground.
y,t)}above(){let t=Math.random()*this.w,a=this.world.screen(t,this.ground.y-1);return{x:A(t,a.x0,a.x1),y:a.y0}}get grounds(){let t=this.world,a=this.ground;return t.screens?.()?.length?
a.place==="floor"?t.surfaces().filter(i=>i.place==="floor"):[a]:[{x0:0,x1:this.w,y:a.y}]}get wall(){let{x0:t,x1:a}=this.pet.view;return this.pet.x<(t+a)/2?-1:1}get busy(){return!!(this.
parts.size||this.extras.size||this.guests.length||this.steps.size||this.risks.length)}found(){}used(){this.pet.holding=null}_(t){return Promise.resolve(t).then(a=>this.open?a:za)}all(t){
return this._(Promise.all(t))}wait(t){return this._(new Promise(a=>V(a,this.still?Math.min(t,300):t)))}every(t,a){this.still||this.timers.add(rt(a,t))}sound(t,a){this.world.sounds.
effect(t,{x:this.pet.x,asked:this.pet.answers,scene:this,...a})}voice(t,{as:a,...i}={}){let o=t.pack.sounds?.make||{},s=a||["hm","mutter","coo","grunt"].find(n=>o[n]);s&&this.sound(
s,{by:t,x:t.x,loud:.6,...i})}music(t,a){let i=this.world.sounds.score(t,{asked:this.pet.answers,...a});return this.risks.push(()=>i.stop()),i}mute(t){let{muted:a}=this.world.sounds,
i=()=>t.forEach(o=>a.delete(o));for(let o of t)a.add(o);return this.risks.push(i),i}enter(t){this.entered||(this.entered=t,this.world.sounds.enter(t,this.pet.answers))}play(t,a){return this.
_(this.pet.play(t,a))}set(t,a){this.pet.loop(t,a)}walk(t,a){return this._(this.pet.walk(t,a))}jump(t,a,i){return this._(this.pet.jump(t,a,i))}duck(){return this._(this.pet.duck())}rise(){
return this._(this.pet.rise())}fly(t,a){return this.pet.air=!0,this.pet.on="",this._(this.pet.flap(t,a))}pane(){return this._(this.pet.pane())}async soar(t,{up:a=80,along:i=90,ms:o=2200,
big:s=t,side:n=this.side(i*this.u+this.pet.half*2)}={}){let r=this.pet,{x:h,y:c}=r,l=Math.max(r.half,r.front(t,0)),k=this.inside(h+n*i*this.u,l),f=Math.min(c,Math.max(r.view.y0+r.crestOf(
s)+2*this.u,c-a*this.u));return r.dir=n,this.show(h,c),this.set(t),await this.carry(o,u=>{r.x=N(h,k,u),r.y=N(c,f,Q(u))}),n}async glass(t,{up:a=60,speed:i=110,pace:o=r=>r,big:s=t,clear:n=this.
pet.half*5}={}){let r=this.pet,{x:h,y:c}=r,{x0:l,x1:k}=r.view,f=k-h<h-l?[1,-1]:[-1,1],u=f.find(m=>(m>0?k-h:h-l)>n)||f[1],d=(m,y)=>(u>0?r.view.x1:r.view.x0)-u*r.front(m,y),w=r.air?c:
Math.min(c,Math.max(r.view.y0+r.crestOf(s)+2*this.u,c-a*this.u));r.dir=u,this.show(h,c),this.set(t);let p=Math.abs(d(t,0)-h);return await this.carry(A(p/this.u/i*1e3,700,6e3),m=>{let y=r.
player.id;r.x=N(h,d(y,Math.floor(r.player.f)%r.pack.total(y)),o(m)),r.y=N(c,w,Q(Math.min(1,m*1.6)))}),{side:u,hold:d}}async cling(t,a,i){let o=this.pet,s=null;return o.play(t,{stay:[
o.pack.total(t)-8,o.pack.total(t)-1]}),await this._(o.each(n=>{if(o.player.id!==t)return!0;let r=Math.floor(o.player.f),h=o.y,c=i(Math.min(r,o.pack.total(t)-1),n);return o.x=a(t,Math.
min(r,o.pack.total(t)-1)),c===!0?!0:(o.y+=(c||0)*this.u,s=this.world.standing(o).filter(l=>!l.hang&&o.x>=l.x0-4&&o.x<=l.x1+4&&h<=l.y+3&&o.y>=l.y).sort((l,k)=>l.y-k.y)[0],!!s||o.y>this.
world.bottom(o.x))})),s&&o.land(s,o.x),s}async beside(t,a,i){let o=this.pet,s=o.pack.total(t),n=o.x,[r,h]=o.range(),c=A(n,r,h),l=o.play(t);o.x=a>0?Math.min(n,i(t,0)):Math.max(n,i(t,
0)),o.each(()=>{if(!this.open||o.player.id!==t)return!0;let k=Math.min(s-1,Math.floor(o.player.f)),f=i(t,k),u=N(n,c,Q(A((k-s*.55)/(s*.35),0,1)));return o.x=a>0?Math.min(u,f):Math.max(
u,f),!1}),await this._(l),o.x=c}async descend(t,{fast:a=1e9,stay:i}={}){let o=this.pet,s=o.y,n=0,r=null;return i?o.play(t,{stay:i}):t&&this.set(t),await this._(o.every(h=>{let c=o.
y;return n=Math.min(n+2400*h,a*this.u),o.y+=n*h,r=this.world.standing(o).filter(l=>!l.hang&&o.x>=l.x0-4&&o.x<=l.x1+4&&c<=l.y+3&&o.y>=l.y).sort((l,k)=>l.y-k.y)[0],!!r||o.y>this.world.
bottom(o.x)})),o.land(r||this.world.surface("floor",o.x),o.x),(o.y-s)/this.u}quake(t=1){this.world.sounds.effect("boom",{x:this.pet.x}),this.world.quake(this.pet,t,!0)}stand(){return this.
_(this.pet.down())}say(t,a){this.pet.say(this.pet.called(t),null,a)}says(t,a,i=1400,o){if(t.say){t.say(a,null,i),this.voice(t,o);return}let s=this.world;if(!s.settings.bubbles)return;
let n=Ft("div","pxm-extra pxm-say pxm-tail",s.layer);n.setAttribute("role","status"),n.textContent=s.line(a),n.style.setProperty("--far","7px"),this.parts.add(n),this.tick(()=>{let r=n.
offsetWidth,h=s.view(t.x,t.y),c=A(t.x-r/2,h.x0+6,Math.max(h.x0,h.x1-r-12)+6);return n.style.setProperty("--at",`${A(t.x-c,14,r-14)}px`),n.style.transform=`translate(${Math.round(c)}\
px,${Math.round(Math.max(h.y0+6,t.y-n.offsetHeight-8))}px)`,n.isConnected}),this.wait(i).then(()=>this.drop(n,200))}hide(){this.pet.gone=!0}show(t,a){let i=this.pet;i.gone&&i.player.
forget(),i.gone=!1,i.sink=0,i.side=0,t!==void 0&&(i.x=t),a!==void 0&&(i.y=a,i.air=!0,i.on="")}land(t,a){this.pet.land(t,a)}carry(t,a){return this._(this.pet.over(t,a))}async sizes(t,a=110){
for(let i of t)this.pet.size=i,await this.wait(this.still?0:a)}side(t=90){let a=this.ground;return this.pet.x+t>a.x1?-1:this.pet.x-t<a.x0?1:this.pet.x>(a.x0+a.x1)/2?-1:1}inside(t,a=20){
let i=this.ground;return A(t,i.x0+a,Math.max(i.x0+a,i.x1-a))}floor(t,a){let i=this.world.standing(this.pet).filter(o=>!o.hang&&t>=o.x0&&t<=o.x1&&o.y>=a-6);return Math.min(this.world.
bottom(t),...i.map(o=>o.y))}over(){return this.world.above(this.pet.x)}little(t={}){let a=new os(this.world,this.pet,{surface:this.pet.key,look:this.world.nextLook(),...t});return this.
extras.add(a),a.onclick=()=>a.set("happy",{},1),a}invite(t,a){let i=this.world.together.guests(this.pet,t,a);this.guests.push(...i);for(let o of i)o.pet.part=this;return i}react(t,{
most:a=9,gap:i=380,who:o=this.pet}={}){let s=this.guests.filter(r=>this.crowd.has(r.pet)&&r.here&&r.rest&&!r.doing&&!r.list.length&&!r.pet.hushed).sort((r,h)=>(r.reacted||0)-(h.reacted||
0)||Math.random()-.5),n=s.filter(r=>!r.onlooker||r.onlooker.minds);!n.length&&s.length&&n.push(s[0]);for(let r of s)n.includes(r)||r.onlooker.perk();n.slice(0,a).forEach((r,h)=>{r.
reacted=I()+h,r.do(async c=>{if(await c.wait(h*i*(.7+Math.random()*.8)+Math.random()*220),!this.open)return;let l=c.pack,[k,f]=l.watches?.[t]||z3[t]||[],u=l.anims[k]?k:c.pick(k),d=Math.
sign(this.eyes()-c.x);d&&(c.dir=d),f&&this.says(c,this.world.line(f).replace("$",o.name),1500,{loud:.35}),await c.play(u,{rate:A(l.total(u)/l.fps(u)/2.2,1,1.9)}),c.loop(c.pick("qui\
et")),r.onlooker?.set("look",1+Math.random()*3)})})}aside(t,a){return de(this,t,a)}each(t,a,i=380){for(let o of t)o.do(async s=>{await s.wait(Math.random()*i),await a(s,o)})}gather(t,a,i){
return this._(this.world.together.gather(this,t,a,i))}async visit(t,a=20){let i=this.world,o=[...i.packs,...i.cast].find(d=>d.id===t),s=this.pet;if(!o||i.pets.some(d=>d.pack.id===t))
return null;let n=2*s.half+o.body.w*this.u,r=i.together.stage(s,n+a*3*this.u);a=A((r.x1-r.x0-n)/3/this.u,4,a);let h=a*this.u,c=n+h*3-s.half,l=s.half+h+o.body.w/2*this.u,k=s.x>(r.x0+
r.x1)/2?-1:1,f=A(s.x,r.x0+(k<0?c-h:s.half+h),r.x1-(k>0?c-h:s.half+h));s.key!==r.key?await this.jump(r,f):await this.walk(f),s.dir=k,s.loop(s.idle());let u=new Fr(i,o,r.key);return this.
extras.add(u),await this._(u.arrive(s.x+k*l,k)),u}async prank(t){let a=this.world.together;return this.still||!a.ready(t,this.pet,!0)?!1:(this.pet.cast=this.pet,await this._(a.act(
t,this,!0)),!0)}async everybody(t){let a=this.still?[]:await this.world.together.everybody(this);a.length&&(await this.gather(a),await this._(ji[t](this,a)))}danger(t,a){if(this.still)
return()=>{};let i=this.world.together.danger({from:this.pet,surface:this.pet.key,x:t,half:a});return this.risks.push(i),i}water(){return this.world.water?.end(),this.sea=this.world.
water=new Ih(this.world,this.pet)}swim(t,a=30){let i=this.pet,o=i.x,{x0:s,x1:n}=this.sea?this.sea.basin(i.x,i.y):{x0:0,x1:this.w},r=A(t,s+i.half,Math.max(s+i.half,n-i.half));return i.
dir=r<o?-1:1,this.set(i.pack.swim?.id||i.pack.moves.walk.id,{shadow:!1}),this.carry(Math.abs(r-o)/(a*this.u)*1e3,h=>{i.x=N(o,r,h)})}actor(t,a,i,{onclick:o,near:s=0,...n}={},r=1){if(this.
still)return this.wait(200);let h=this.pet.pack,c=Ft("canvas","pxm-extra",this.world.layer),l=cr(this.u,r),k=h.W*l,f=h.H*l,u=I(),d="";c.style.width=k+"px",this.parts.add(c);let w=!1,
p=null,m=null;return o&&(c.classList.add("pxm-press"),c.onclick=()=>{w=o(p)}),this._(new Promise(y=>{this.steps.add(g=>{let b=Math.min(1,(g-u)/a),v=p=i(b),_=Math.floor((g-u)/1e3*h.
fps(t)),O=_+JSON.stringify(v.o||0),x=v.size||1,j=c.style;if(O!==d&&(d=O,re(c,h.W,h.H,h.draw(t,_,{shadow:!1,cycles:1e6,...n,...v.o}))),j.transformOrigin="50% 50%",j.transform=`trans\
late(${zt(v.x-k/2)}px,${zt(v.y-f/2)}px) rotate(${v.turn||0}rad) scale(${v.flip?-x:x},${x})`,j.opacity=v.fade??1,v.cut){let S=Math.max(0,v.cut[0]-v.x+k/2),F=Math.max(0,v.x+k/2-v.cut[1]);
v.flip&&([S,F]=[F,S]),j.clipPath=`inset(0 ${F}px 0 ${S}px)`}let M=b<1&&!w,C=M&&s&&v.x>0&&v.x<this.w&&Math.abs(v.x-this.pet.x)<s*this.u;return C&&!this.key&&(this.shot(this.pet,c),m=
this.key),!C&&m&&(this.key===m&&this.endShot(),m=null),M?!0:(this.drop(c,0),y(),!1)})}))}among(t,a,i){let o=[a].flat(),s=o.find(r=>r===this.thief),n=s?s.root:o.map(r=>r.root).reduce(
(r,h)=>r.compareDocumentPosition(h)&4?h:r);t.classList.add(s?"pxm-top":"pxm-among"),n[i?"before":"after"](t)}prop(t,a,i,o="",{of:s,behind:n,cell:r}={}){let h=Ft("canvas","pxm-extra\
 "+o,this.world.layer),c=r||this.u;re(h,t.w,t.h,t.px),s&&this.among(h,s,n),h.style.width=t.w*c+"px",this.parts.add(h);let l=[a,i],k=(d,w,p=0,m=0,y=1)=>{l=[d,w],h.style.transform=`t\
ranslate(${zt(d-t.w*c/2)}px,${zt(w-t.h*c+p)}px)`+(m||y!==1?` rotate(${m}rad) scale(${y})`:""),h.style.transformOrigin="50% 50%",h.style.clipPath=p?`inset(0 0 ${p}px)`:""};k(a,i);let f=t.
h*c,u=(d=200)=>this.drop(h,d);return{el:h,at:k,h:f,where:()=>l[0],away:u,show:d=>re(h,t.w,t.h,d),up:(d=320)=>this.carry(d,w=>k(...l,f*(1-Q(w)))),down:(d=320)=>this.carry(d,w=>k(...l,
f*Q(w))).then(()=>u(0))}}box(t,a,i,o,s){let n=Ft("div","pxm-extra",this.world.layer);n.style.cssText=`width:${i}px;height:${o}px;${s}`,this.parts.add(n);let r=(h,c)=>{n.style.transform=
`translate(${zt(h)}px,${zt(c)}px)`};return r(t,a),{el:n,at:r,away:(h=200)=>this.drop(n,h)}}glow(t,a,i=1){let o=this.u*i,s=this.box(t-210*o,a-190*o,420*o,200*o,"").el;return s.classList.
add("pxm-back"),s.style.background="radial-gradient(ellipse 50% 95% at 50% 96%, #ffb05c70, #ff8a3d38 45%, #ff7a3000 72%)",s.style.opacity=0,s.style.transition="opacity .9s",s.offsetWidth,
s.style.opacity=1,()=>{s.style.opacity=0}}line(t,a,i,o,s=""){let n=Ft("div","pxm-extra",this.world.layer);n.style.cssText=`height:${a}px;background:${t};transform-origin:0 50%${s&&
`;box-shadow:0 ${a}px ${s},0 -${a}px ${s}`}`,this.parts.add(n),o&&this.among(n,o);let r=()=>{let h=i();if(!h)return this.drop(n,0),!1;let[c,l,k,f]=h;return n.style.width=Math.hypot(
k-c,f-l)+"px",n.style.transform=`translate(${c}px,${l-a/2}px) rotate(${Math.atan2(f-l,k-c)}rad)`,!0};return r()&&this.steps.add(r),n}bit(t,a,{color:i="#fff",size:o=6,to:s=[[0,40,0]],
ms:n=700,delay:r=0,text:h,easing:c="linear"}={}){if(this.still)return;let l=Ft("div",h?"pxm-extra pxm-shout":"pxm-extra",this.world.layer);h?(l.textContent=h,l.style.color=i,l.style.
fontSize=o+"px"):(l.style.width=l.style.height=o+"px",l.style.background=i);let k=h?1/0:Math.max(0,this.floor(t,a)-o/2-a),f=(u,d)=>`translate(${zt(t+u-(h?0:o/2))}px,${zt(a+Math.min(
d,k)-(h?0:o/2))}px)${h?" translateX(-50%)":""}`;this.parts.add(l),r&&(l.style.opacity=0),l.animate([{transform:f(0,0),opacity:1},...s.map(([u,d,w=1])=>({transform:f(u,d),opacity:w}))],
{duration:n,delay:r,easing:c,fill:"both"}).onfinish=()=>this.drop(l,0)}burst(t,a,i,o=20,s=90,n=6){this.world.sounds.effect("pop",{x:t,loud:Math.min(1,.4+o/50)});for(let r=0;r<o;r++){
let h=Math.random()*7,c=s*(.4+Math.random()*.6);this.bit(t,a,{color:Z(i),size:n,to:[[Math.cos(h)*c,Math.sin(h)*c-s*.4],[Math.cos(h)*c*1.2,Math.sin(h)*c+s*.7,0]],ms:700+Math.random()*
500})}}shade(t=.4){this.dark||(this.dark=Ft("div","pxm-extra pxm-shade",this.world.layer),this.parts.add(this.dark),this.dark.offsetWidth),this.dark.style.opacity=t}shake(t=5){this.
world.sounds.effect(t>6?"boom":"thump",{loud:.8}),this.still||this.world.layer.animate([0,t,-t/2,t/3,0].map(a=>({transform:`translateY(${a}px)`})),{duration:240})}tick(t){this.steps.
add(t)}drop(t,a=200){if(this.parts.delete(t),!a||this.still){t.remove();return}t.style.transition=`opacity ${a}ms`,t.style.opacity=0,V(()=>t.remove(),a)}step(t){for(let a of[...this.
steps])a(t)||this.steps.delete(a)}close(t=!1){if(this.open){this.open=!1,t&&this.world.sounds.cut(this),this.sea?.open&&!this.sea.ebbs&&this.sea.drain(900);for(let a of this.timers)
ht(a);this.steps.clear();for(let a of[...this.parts])this.drop(a,a===this.dark?600:180);for(let a of this.guests)a.free(t);for(let a of this.risks)a();for(let a of this.extras)a.alive&&
a.leave()}}};var Tc=360,Sw=160,U3={speed:5,patience:14},K3=25,Nc=(e,t)=>1-Math.exp(-e*t),Yh=class{constructor(t){this.temper={...U3,...t},this.k=this.qk=this.x=this.y=this.qx=this.qy=0,this.mid=
{k:0,x:0,y:0},this.spent=this.rest=0}step(t,a,i){let{speed:o,patience:s}=this.temper,n=a&&Math.hypot(a.dx,a.dy)<Tc*Math.max(1,i);this.rest>0?this.rest=Math.max(0,this.rest-t):n?(this.
spent+=t,this.spent>s&&([this.rest,this.spent]=[K3,0])):this.spent=Math.max(0,this.spent-t/2);let r=n&&!this.rest,{mid:h}=this,c=Nc(t,o*2);if(r){let l=A(a.dx/Sw,-1,1),k=A(a.dy/Sw,-1,
1);this.k<.02&&h.k<.02&&(Object.assign(h,{x:l,y:k}),Object.assign(this,{x:l,y:k,qx:l,qy:k}));let f=Nc(t,o*3);this.qx+=(l-this.qx)*f,this.qy+=(k-this.qy)*f,h.x+=(l-h.x)*c,h.y+=(k-h.
y)*c}this.x+=(h.x-this.x)*c,this.y+=(h.y-this.y)*c,this.qk+=((r?1:0)-this.qk)*Nc(t,o*3),h.k+=((r?1:0)-h.k)*c,this.k+=(h.k-this.k)*c}stop(){this.k=this.qk=this.mid.k=0}view(t){if(this.
k<.01&&this.qk<.01)return;let a=t?-1:1;return{k:this.k,x:this.x*a,y:this.y,qk:this.qk,qx:this.qx*a,qy:this.qy}}};var Rw=14,Bw=330,V3=3,Q3=7,jw=[9,24],Ci=(e,t)=>e+Math.random()*(t-e),Dh=class{constructor(t){this.pet=t,this.row=0,this.n=0,this.on=!1,this.last=0}move(t,a){let i=this.far||={x:t,y:a},
o=[t-i.x,a-i.y],s=Math.hypot(...o);if(s<(this.way?6:Rw))return;let n=[o[0]/s,o[1]/s];if((this.way?n[0]*this.way[0]+n[1]*this.way[1]:1)>-.4)this.far={x:t,y:a};else if(s>Rw)this.far=
{x:t,y:a},this.turn();else return;this.way=n}turn(){let t=I();if(this.row=t-this.last<Bw?this.row+1:1,this.last=t,this.row<V3)return;let{pet:a}=this,i=a.pack.shake||{};this.n++,this.
on||(this.on=!0,a.loop(a.pick(a.has("shaken")?"shaken":"drag"),a.has("shaken")?{}:{rate:1.8}),this.n===1&&(this.loot=a.world.lucky(1/8)?"coin":"",a.world.count(a,"shaken"),a.world.
together.gape(a))),i.flicker&&a.pack.colours.length>1&&(this.colour=Z(a.pack.colours.filter(o=>o.id!==this.colour)).id,a.player.dress=a.pack.dress(a.wears,this.colour),a.player.redraw=
!0),i.bits&&this.crumbs(typeof i.bits=="function"?i.bits(a.player.dress):i.bits,i.from),jw.includes(this.n)&&this.spill(i)}step(){this.on&&I()-this.last>Bw&&(this.on=!1,this.calm(),
this.pet.loop(this.pet.pick("drag")))}calm(){this.colour&&(this.colour="",this.pet.player.dress=this.pet.pack.dress(this.pet.wears,this.pet.colour),this.pet.player.redraw=!0)}get dizzy(){
return this.n>=Q3}spot(t){let a=this.pet,{mouth:i,feet:o,body:s}=a.pack;return t==="mouth"&&i?[a.x+(i[0]-o.x)*a.cell*(a.mirrored?-1:1),a.y-(o.y-i[1])*a.cell]:[a.x+Ci(-.4,.4)*s.w*a.
cell,a.y-Ci(.2,.8)*s.h*a.cell]}crumbs(t,a){let i=this.pet.scene,o=this.pet.world.unit;if(i)for(let s=0;s<3;s++){let n=Ci(-1,1)*26*o;i.bit(...this.spot(a),{color:Z(t),size:Math.round(
Ci(1,2.4))*o,to:[[n*.6,-Ci(4,14)*o],[n,Ci(8,20)*o],[n*1.2,Ci(50,80)*o,0]],ms:Ci(500,800)})}}spill({out:t,from:a}){let i=this.pet,o=i.world,[s,n]=this.spot(a),r=o.standing(i).filter(
l=>!l.hang&&s>=l.x0&&s<=l.x1&&l.y>=i.y-4).sort((l,k)=>l.y-k.y)[0];if(!r)return;let h={on:r.key,x:s,alt:o.still?0:Math.max(1,r.y-n)},c;if(this.loot==="coin")this.loot="",o.save.purse.
found++,o.store(),o.count(i,"coin"),c=o.things.coin(i,s,h);else{let l=i.pack.things.filter(k=>t?t.includes(k.id):!0);if(!o.settings.things||!l.length||!t&&this.n>jw[0])return;c=o.things.
drop(i,Z(l),h)}o.still||([c.v,c.vx]=[-260,Ci(-90,90)])}async after(){let t=this.pet,a=t.pack.shake||{};await t.act(t.has("woozy")?"woozy":"failed"),a.after&&await t.play(Z(a.after))}},
Cw=async e=>{e.scene=new me(e),await za};var X3=.42,Nw=(e,t,a,i)=>{let o=[];for(let s=t;s<a;s++)for(let n=0;n<e.w;n++)o.push(e.px[s*e.w+(i?e.w-1-n:n)]);return{w:e.w,h:a-t,px:o}},Tw=e=>{let t=new Map;for(let i of e.px)i&&t.
set(i,(t.get(i)||0)+1);let a=[...t].sort((i,o)=>o[1]-i[1]).map(i=>i[0]);return a.length>2?a.filter(i=>parseInt(i.slice(1,3),16)+parseInt(i.slice(3,5),16)>110).slice(0,5):a};async function Ic(e,t,a,i){
let o=e.pet,s=e.u,n=t.thing.pic||t.pet.pack.thing(t.thing.id),r=Math.max(1,Math.round(n.h*X3)),h=t.x,c=e.ground.y+s,l=Math.sign(h-o.x)||1,k=o.x,f=Nw(n,r,n.h,t.flip),u=Nw(n,0,r,t.flip);
e.world.things.lift(t);let d=e.prop(f,h,c),w=e.prop(u,h,c-d.h),p=v=>{d.at(h+v*s*.5,c),w.at(h+v*s,c-d.h)};e.set(o.idle());for(let v of[4,6])await e.carry(260,_=>{o.x=k+l*v*s*q(_),p(
_>.4?l*2*q((_-.4)/.6):0)}),o.x=k,p(0),await e.wait(140);await e.carry(620,v=>p(v<1?1.6*Math.sin(v*34)*(.4+v*.6):0)),a();let m=c-d.h,y=l*(n.w*.5+7)*s;e.burst(h,m,Tw(n),10,26*s,2*s);
let g=e.carry(760,v=>{w.at(h+y*v,N(m,c,v*v)-34*s*q(v)),w.el.style.transform+=` rotate(${v<1?l*v*Math.PI*2:0}rad)`});await i({x:h,y:m,dir:l}),await g;let b=Tw(n);for(let[v,_]of[[d,h],
[w,h+y]])for(let O=0;O<(e.still?0:10);O++){let x=v.h*(O<5?.7:.3),j=(O%5-2+Math.random()-.5)*s;e.bit(_+(O%5-2)*n.w*.2*s,c-x,{color:b[O%b.length],size:2*s,to:[[j*5,-(4+Math.random()*
9)*s],[j*8,x-s],[j*8,x-s,0]],ms:700+Math.random()*500})}d.away(0),w.away(0)}function Iw(e,t,{x:a,y:i}){let o=e.pet,s=o.pack.thing(t.id),n=e.prop(s,a,i);return o.dir=Math.sign(a-o.x)||
o.dir,e.carry(620,r=>{let h=Q(r),c=o.y-o.pack.body.h*o.cell*.3;n.at(N(a,o.x,h),N(i,c,h)-30*e.u*q(r)),r>.6&&n.el.classList.add("pxm-back")}).then(()=>n.away(0))}async function Yw(e,{
x:t,y:a}){let i=e.world.crew.friend(e.pet,t),o=e.ground.y-a;return i.sink=0,i.lift=o,i.size=.3,i.set("happy"),await e._(i.over(620,s=>{i.size=N(.3,1,Q(Math.min(1,s*1.5))),i.lift=o*
(1-s*s)+26*e.u*q(s)})),i.below=!1,i.set("resting"),i}var Z3={k:"#5a3a1c",c:"#c98f4e",d:"#a8723a",r:"#e2483f"},J3=["....rr.rr....","...r..r..r...","....rrrrr....","kkkkkkrkkkkkk","kcccccrccccck","kcccccrccccdk","krrrrrrrrrrrk","kccccc\
rccccdk","kcccccrccccdk","kcddddrdddddk","kkkkkkkkkkkkk"],$w={w:13,h:11,px:J3.flatMap(e=>[...e].map(t=>Z3[t]||null))},q3={id:"post",thing:()=>$w},tg=2e4,Dw=6e4,Gw=6e5,Hw=[45e3,18e4,
6e5,18e5];var Pw=({pet:e,run:t})=>e.dead||e.run!==t,Gh=class{constructor(t,a){this.world=t,this.mail=a,this.next=0,this.way=null,this.points=null,this.opens=null}get thing(){let{version:t}=this.
mail.due()||{},{t:a}=this.world;return{id:"parcel",name:t?a("version",{v:t}):a("parcelNew"),pic:$w,mail:!0}}step(t){let a=this.world,i=a.things.mail;if(!this.mail?.due()){i&&a.things.
lift(i,!0);return}if(this.opens&&Pw(this.opens))if(i)this.opens=null;else return this.show(this.opens.pet);if(i){this.next=t+Gw,this.way=null,this.remind(i,t);return}if(this.way){if(!Pw(
this.way))return;this.way=null,this.next=t+Gw/30}this.opens||t<this.next||t-a.born<tg||t-a.touched>Dw||a.calm()||!a.settings.things||this.bring()}remind(t,a){let i=this.world;this.
points?.of!==t&&(this.points={of:t,n:0,at:a+Hw[0],by:t.pet});let{points:o}=this;if(a<o.at||this.opens||t.by||i.still||i.calm()||a-i.touched>Dw)return;let s=i.pets.filter(r=>i.free(
r)&&!r.busy&&!r.asleep&&!r.roof&&r.key===t.surface),n=s.find(r=>Math.abs(r.x-t.x)<r.half*3)||Z(s.filter(r=>r!==o.by))||s[0];n&&(o.by=n,o.at=a+(Hw[++o.n]??1/0),n.present(t))}bring(){
let t=this.world,a=t.pets.filter(o=>t.free(o)&&!o.busy&&!o.asleep&&!o.roof),i=Z(a.filter(o=>o.pack.hands))||Z(a);return!i||t.things.mail||!this.mail?.due()?null:(this.mail.brought(),
t.still?t.things.drop(i,this.thing):(i.deliver(this.thing,ss(i.pack,q3,"parcel")),this.way={pet:i,run:i.run}),i)}open(t){let a=this.world,i=s=>Math.abs(s.x-t.x)+(s.key===t.surface?
0:1e4),o=!this.opens&&!a.still&&a.pets.filter(s=>a.free(s,!0)&&s.key===t.surface).sort((s,n)=>i(s)-i(n))[0];if(o){o.unwrap(t),this.opens={pet:o,run:o.run};return}a.things.lift(t,!0),
this.show(this.opens?.pet||t.pet)}show(t){let a=this.world,i=a.pets.includes(t)?t:a.pets[0];this.opens=null,this.mail.opened(),i&&a.onPanel(i.id,"care")}toss(t){this.world.things.lift(
t,!0),this.mail.opened()}},Lw=["#ff5f6d","#ffd34d","#5fd38a","#6ea0ff","#ffffff"];var Fw=170,eg=.35,zw=1.4,Yc=1.7,An=2600,Uw=1500,ag=12,Kw=["idle","quiet"],ig=["done","tap","tickle","failed","thanks","thinking","full","meet"],Vw=1.1,og=34.5,Sn=class{constructor(t,a,i=null){
Object.assign(this,{world:t,pack:a,friend:i,id:i?.id||a.id,x:0,y:0,dir:1,sink:0,side:0,perch:0,inFront:"",size:1,on:"",run:0,busy:"",status:"idle",asleep:!1,air:!1,gone:!1,held:!1,
fresh:!0,taps:0,meals:0,moves:[],bubble:null,scene:null,asking:null}),this.root=Ft("div","pxm-pet",t.layer),this.canvas=Ft("canvas","pxm-art",this.root),this.canvas.ariaHidden="tru\
e",this.hit=Ft("button","pxm-hit",this.root),this.more=Ft("button","pxm-more",this.root),this.more.tabIndex=-1,Ft("i","",this.more),this.player=new zo(a,this.canvas,()=>t.still),this.
player.begun=()=>{t.wake?.(),t.sounds.prepare(this,this.player.id)},this.player.heard=(o,s)=>{t.sounds.frames(this,o,s),this.strikes(o,s)},this.player.says=o=>lr(this.voice,o),this.
nextAt=I()+4e3,this.dressUp(),this.pointer(),this.arrive()}get own(){return this.friend?.own||this.world.save.pets[this.id]}get name(){return this.own.name||this.pack.name}called(t){
return dr(this.world.line(t),this.pack.name,this.name)}get peckish(){return Md(this.own,this.world.settings)}get level(){return ka(this.own.xp)}get cell(){return this.world.unit*this.
size}get high(){return(this.roof?this.pack.body.h:this.tall)*this.cell}get crest(){return this.crestOf(this.pack.moves.fly.id)}crestOf(t){let a=this.player.dress,i=this.pack;if(this.
crested?.dress!==a||this.crested.id!==t){let o=i.feet.y;for(let s=0;s<i.total(t);s+=3){let n=i.draw(t,s,a);for(let r=0;r<o;r++){let h=0;for(let c=0;c<i.W;c++)n[r*i.W+c]&&h++;h>2&&(o=
r)}}this.crested={dress:a,id:t,rows:i.feet.y-o+1}}return this.crested.rows*this.cell}get peak(){let{W:t,feet:a,body:i}=this.pack,o=kr(this.player.pic),[s,n]=[Math.max(0,Math.round(
a.x-i.w/4)),Math.min(t-1,Math.round(a.x+i.w/4))],r=Math.round(a.y-this.high/this.cell);if(!o)return 0;for(let h=Math.max(0,r-12);h<r;h++){let c=0;for(let l=s;l<=n;l++)o[h*t+l]&&c++;
if(c>5)return(r-h)*this.cell}return 0}front(t,a){let i=this.pack,o=i.draw(t,a,this.player.dress),s=0;for(;s<i.feet.x&&!o.some((n,r)=>n&&r%i.W===s);)s++;return(i.feet.x-s)*this.cell}get reach(){
return(this.pack.body.reach??this.pack.body.w*.625)*this.cell}get lays(){return this.pack.body.lays?this.pack.body.lays*this.cell:this.reach}get half(){return this.pack.body.w/2*this.
cell}get ground(){return this.world.surface(this.on)||this.fallback()}get key(){return this.ground.key}get roof(){return!this.air&&!!this.ground.hang}fallback(){let t=this.world.reach(
this).filter(i=>!i.hang),a=t.filter(i=>this.world.roomy(this,i));for(let i of[a,t]){let o=i.find(s=>s.place===this.own?.place)||i.find(s=>!s.high);if(o)return o}return this.world.surface(
"floor")}shelf(){let t=this.ground;return t.hang||t.high?this.world.reach(this).find(a=>!a.hang&&!a.high)||this.world.surface("floor"):t}range(t=this.ground){let[a,i]=t.pad||[0,0],
o=t.x0+this.half+a,s=t.x1-this.half-i;return o<s?[o,s]:[(t.x0+t.x1)/2,(t.x0+t.x1)/2]}homeX(t=this.ground){let[a,i]=this.range(t),o=this.world.pets.indexOf(this),s=this.world.pets.slice(
0,Math.max(0,o)),n=s.length?s.reduce((c,l)=>c+l.half*2+14*this.world.unit,this.half-s[0].half):0,r=this.world.settings.side,h=this.own.at;return h!==null&&t.place===this.own.place?
a+(i-a)*h:r==="middle"?A((a+i)/2+n,a,i):(r==="auto"?this.world.homeSide(t.place):r)==="left"?Math.min(i,a+18+n):Math.max(a,i-18-n)}free(t,a=this.ground){let i=this.world;return i.covers(
this,t,a)||i.crowded(this,t,a)?i.clear(this,a,t)??(a.key===this.key?this.room(t):t):t}get bound(){return this.way?.key===(this.heading||this.on)?this.way.x:this.x}room(t=this.x){let[
a,i]=this.range(),o=this.world.pets.filter(h=>h!==this&&!h.gone&&(h.heading||h.on)===this.key),s=h=>o.reduce((c,l)=>Math.min(c,Math.abs(l.bound-h)/(l.half+this.half)),Vw),n=A(t,a,i),
r=s(n);for(let h=8;r<Vw&&h<i-a;h+=8)for(let c of[t-h,t+h])c>=a&&c<=i&&s(c)>r+.02&&(n=c,r=s(c));return n}async settle(){if(this.status!=="idle"||this.roof||this.air||this.world.spots.
under(this))return;let t=this.room(pr[this.world.settings.wander]>.2?this.x:this.homeX());Math.abs(t-this.x)>8&&await this.walk(t)}arrive(){let t=this.fallback();this.on=t.key,this.
heading="",this.x=this.free(this.homeX(t),t),this.y=t.y;let a=this.world,i=this.aside&&!this.ledge(this.nearer)&&(a.settings.pets.length===1||a.last-a.born>5e3)&&Math.random()<.5;this.
go(async()=>{if(i){let{x:o}=this,s=this.nearer;this.x=this.past(s),await this.peep(s),await this.stride(o,Math.abs(o-this.x)>260&&this.pack.moves.run||this.pack.moves.walk),this.side=
0}else this.world.still||(this.y=t.y-120,this.air=!0,await this.fall(0,0,t.key));await this.act("hello")},"hello")}stay(){let t=this.ground,[a,i]=this.range(t);this.stray=0,this.own.
place=t.place,this.perched=I()+(t.high||t.hang?6e5:0),this.own.at=i>a?A((this.x-a)/(i-a),0,1):0,this.world.store()}get invited(){return this.asked||!!this.cast?.asked}get answers(){
return this.invited||!!this.held||["tap","drop"].includes(this.busy)||this.pack.foods.some(t=>t.eat===this.player.id)}async go(t,a="act"){if(this.parting&&a!=="leave")return this.remove();
this.heading="";let i=++this.run,o=this.asleep;if(this.moves=[],this.way=this.errand=null,this.letGo(),this.world.spots.dropped(this,a==="held"||a==="thrown"),this.scene?.close(!0),
this.scene=null,this.busy=a,this.asked=this.world.sounds.clicked,this.clumsy=void 0,this.cast=null,this.part=null,this.item=null,this.looks=null,this.hushed=!1,this.played&&this.costume(),
this.asleep=!1,this.leaving=!1,this.root.classList.remove("pxm-asleep"),!(a!=="held"&&(await this.recover(),i!==this.run||(o&&!["tap","sleep","thrown","over"].includes(a)&&await this.
act("waking",{rate:1.5}),await this.world.spots.parts(this,a),i!==this.run)))){try{await t()}catch(s){console.error("pixel mascots:",s)}i!==this.run||this.world.gone||(this.scene?.
close(),this.scene=null,await this.recover(),this.busy="",this.cast=this.part=null,this.asked=!1,this.nextAt=I()+yf(this.world.settings.wander,this.world.pets.length)*1e3,this.status!==
"idle"&&a!=="work"?this.go(()=>this.work(),"work"):this.rest())}}wobble(t){let a=2+22*t;this.root.animate?.([0,-a,0,-a*.4,0].map((i,o)=>({translate:`0 ${i}px`,rotate:`${[0,1.6,-1.6,
.8,0][o]}deg`})),{duration:420,easing:"ease-out"})}letGo(){let t=this.holding,a=this.world;this.holding=null;for(let s of this.served||[])this.giveBack(s);if(this.served=null,!t||a.
gone||this.dead)return;if(t.meal){(!t.eats||this.player.f<this.player.length/4)&&this.giveBack(t.meal);return}if(t.carried?this.side||this.sink:t.using&&this.player.f>this.player.length*
.7)return;let i=a.surface(t.on||this.key);if(!i)return;this.player.on=!0;let o=a.things.drop(this,t.thing,{on:i.key,x:t.x??this.x+this.dir*this.lays,alt:t.x===void 0&&!a.still?this.
pack.body.h*this.cell*.38:0});o.known=t.known}async recover(){this.size=this.flat=1,this.lane=this.row=0,this.player.bare=null,this.under=!1,this.air&&!this.world.water?.holds(this)&&
await this.fall(),this.gone&&(this.gone=!1,this.sink=1),this.side?await this.enter(this.side):this.sink&&(this.loop(this.idle()),await this.rise())}_(t){let a=this.run;return Promise.
resolve(t).then(i=>a===this.run&&!this.world.gone?i:za)}wait(t){return this._(new Promise(a=>V(a,t)))}over(t,a){return this._(new Promise(i=>{this.moves.push({t0:I(),ms:this.world.
still?1:t,fn:a,ok:i}),this.world.wake?.()}))}every(t){return this._(new Promise(a=>{this.moves.push({tick:t,ok:a}),this.world.wake?.()}))}each(t){return this._(new Promise(a=>{this.
moves.push({frames:t,ok:a}),this.world.wake?.()}))}has(t){return!!(this.roof?this.pack.hang?.states[t]:this.pack.states[t])}pick(t){return t==="quiet"&&!this.quietly()?(this.roof&&
this.pack.hang?.states.idle||this.pack.states.idle)[0]:Z(this.roof&&this.pack.hang?.states[t]||this.pack.states[t]||this.pack.states.idle)}idle(){return this.pick(this.world.calm()||
this.world.together?.hush?.open?"quiet":"idle")}quietly(){return!!this.world.calm()&&!(this.scene||this.cast||this.part)}rest(){if(this.world.gone)return;let t=this.world.spots.under(
this);t?t.rest(this):this.loop(this.idle())}loop(t,a={}){let i=a.item&&a.item===this.item;this.player.play(t,{dir:this.dir,...i&&{had:i,steady:!0},...this.empty(t===this.pack.moves.
carry?.id,a),cycles:0})}empty(t,a={}){return t&&!a.item&&this.pack.hands?{...a,item:Ze(this.pack,"nothing")}:a}async play(t,a={}){this.settles(t,a)&&await this.nests(a)||(this.pack.
chains?.[this.player.id]?.includes(t)||await this.away(),this.seen(t),await this._(this.player.play(t,{dir:this.dir,...a})))}settles(t,a){let{spot:i}=this.pack;return!!i&&(t===i.build||
!!i.leads?.includes(t)&&!a.skip&&!a.item&&!["secret","group"].includes(this.busy))}async nests(t){let a=this.world.spots.of(this);if(a.on&&(a.def.tools&&a.sitter?a.sitter===this:a.
reached(this)))await a.enter(this);else if(!await a.build(this))return t.cycles??=4,!1;return t.cycles&&await this.wait(4e3),!0}away(){return this.player.finish()?this._(new Promise(
t=>{this.player.done=t})):this._()}reaction(t,a,i){let o=this.pack.reacts?.filter(s=>s.on===t&&(!s.of||s.of===a?.id||s.of===`${a?.id}:${i}`)&&Math.random()<s.often&&(!s.if||this.pack.
ok(s.if,this,a)));return o?.length?Z(o):null}async respond(t,a){let i=this.scene=new me(this);await i._(t.play(i,a)),i.close(),this.scene===i&&(this.scene=null),await this.recover()}act(t,a){
let i=this.pack.reacts&&!this.scene&&!this.cast&&!this.roof&&this.reaction(t);if(i)return this._(this.respond(i));let o=t==="waking"&&this.pack.wakes?.[this.player.id];if(o)return this.
play(o,{skip:!0,...a});let s=this.pick(t);return a=this.empty(["take","give"].includes(t),a),this.cast&&ig.includes(t)&&(a={rate:A(this.pack.total(s)/this.pack.fps(s)/3.2,1,1.8),...a}),
!this.scene&&!this.cast&&this.inwards(s),this.play(s,a)}get spread(){let t=this.pack,a=t.feet.x*this.cell,i=(t.W-t.feet.x)*this.cell;return t.faces<0?[a,i]:[i,a]}inwards(t){let a=this.
pack,{x0:i,x1:o}=this.view,s=n=>n>0?o-this.x:this.x-i;a.turn!=="flip"||this.air||this.side||this.leaving||this.gone||this.item||t===a.states.takeoff?.[0]||s(this.dir)<this.spread[0]&&
s(-this.dir)>s(this.dir)&&(this.dir=-this.dir)}proscenium(t,a,i,o){let[s,n]=this.range(),r=Math.max(s,a),h=Math.min(n,i),c=this.world.pets.filter(u=>u!==this&&!u.gone&&(u.heading||
u.on)===this.key),l=u=>c.reduce((d,w)=>Math.min(d,Math.abs(w.bound-u)-w.half),o);if(r>=h)return t;let k=A(t,r,h),f=l(k);for(let u=8;f<o&&u<h-r;u+=8)for(let d of[t-u,t+u])d>=r&&d<=h&&
l(d)>f+1&&(k=d,f=l(d));return k}async stage(t=this.x,a){if(this.roof||this.air)return;let[i,o]=this.spread,[s,n]=this.pack.turn==="flip"?[i,i]:this.pack.faces<0?[i,o]:[o,i],{x0:r,x1:h}=this.
view,c=r+s<h-n?A(t,r+s,h-n):(r+h)/2,l=this.pack.stages?.[a]?this.proscenium(c,r+s,h-n,Math.max(s,n)):c===t?c:this.free(c);Math.abs(l-this.x)>5&&await this.walk(l),this.inwards()}seen(t){
this.world.watched[this.pack.id]?.has(t)&&this.world.count(this,"anim:"+t)}async walk(t,a){let i=this.ground,[o,s]=this.range(i);t=A(t,o,s);let n=Math.abs(t-this.x);if(n<5)return;if(await this.
world.spots.out(this,Math.sign(t-this.x)),this.world.still){this.x=t;return}this.way={key:i.key,x:t};let r=this.pack,h=this.roof?r.hang.walk:r.moves[a]||n>260&&!a&&r.moves.run||r.moves.
walk;await this.away(),await this.stride(t,this.cast&&!this.roof&&a!=="calm"?this.hurry(n,h):h)}hurry(t,a){let{walk:i,run:o,carry:s}=this.pack.moves,n=c=>t/(c.speed*this.cell*this.
pack.fps(c.id)*(c.rate||1));if(![i,o,s].includes(a))return a;a===i&&o&&n(a)>Yc&&(a=o);let r=A(n(a)/Yc,1,7),h=Math.min(r,3);return r>1?{...a,rate:(a.rate||1)*h,speed:a.speed*r/h}:a}slide(t,a){
if(this.way?.key===t&&(this.way.x=a(this.way.x,this.half)),this.held||this.air||this.on!==t)return;let i=this.x;this.x=a(i,this.half),this.scene?.busy?(this.moved=(this.moved||0)+Math.
abs(this.x-i),this.moved>24&&this.go(()=>this.back())):this.moved=0}speedUp(t,a,i){let o=A(this.half*.9,12,60),s=(n,r)=>r+(1-r)*Q(A(n/o,0,1));return Math.min(s(t,.45),i?1:s(a,.5))}async stride(t,a){
if(Math.abs(t-this.x)<1)return;this.dir=t>this.x?1:-1;let i=this.way={key:this.on,x:t},o=()=>this.side||this.leaving||this.air?i.x:A(i.x,...this.range()),s=this.world.together.ice,
n=this.x,r=a.speed*this.cell*this.pack.fps(a.id)*(a.rate||1)<45*this.world.unit,h=a.ice||this.side||this.leaving,c=a.rate||1;for(let f=!0;f;)this.loop(a.id,{rate:c*(a.ice||r?1:this.
speedUp(Math.abs(this.x-n),1/0)),item:this.item}),f=!1,await this.each(u=>{let d=o()-this.x,w=Math.min(Math.abs(d),a.speed*this.cell*Math.min(u,4));return this.x+=Math.sign(d)*w,a.
ice?s.lay(this):f=s.under(this),a.ice||this.player.pace(c*this.speedUp(Math.abs(this.x-n),d?Math.abs(d)-w:0,h||a.through)),f||Math.abs(o()-this.x)<1}),f&&await s.slip(this);this.way===
i&&(this.way=null);let l=this.run,k=this.x;V(()=>{l===this.run&&this.player.id===a.id&&!this.item&&!this.air&&!this.side&&!this.gone&&!this.leaving&&Math.abs(this.x-k)<1&&this.rest()},
150)}get aside(){return!this.world.still&&!this.roof&&!this.air&&!!this.world.surface(this.on)&&this.world.mode()==="off"}get nearer(){return this.world.nearer(this.ground,this.x)}past(t){
let a=this.ground;return t>0?a.x1+this.half+10*this.cell:a.x0-this.half-10*this.cell}ledge(t){return this.world.ledge(this.ground,t)}loopLeap(){this.loop(this.item?this.pack.moves.
carry.id:this.pack.states.leap?this.pick("leap"):this.pick("air"),{item:this.item})}async exit(){let t=this.nearer,a=this.pack.moves;if(await this.away(),this.ledge(t)){await this.
leapOut(t);return}this.side=t,await this.stride(this.past(t),this.item&&a.carry||this.parting&&a.leave||Math.abs(this.past(t)-this.x)>260&&a.run||a.walk),this.gone=!0,this.sink=1,this.
side=0,this.x=A(this.x,...this.range())}async leapOut(t){let a=this.ground,i=this.pack,o=t>0?a.x1:a.x0;this.leaving=!0;let s=this.flies&&!this.item,n=o-t*(this.half*.5+(s?this.runup:
0));if((n-this.x)*t>0&&await this.stride(n,i.moves.run&&Math.abs(o-this.x)>200?i.moves.run:i.moves.walk),this.dir=t,s)await this.flap(this.outside(t),Math.max(Math.min(this.sky,a.y),
a.y-180));else{let r=-560;this.loopLeap(),!this.item&&this.pack.states.leap&&await this.wait(420),this.leaving=!1,this.air=!0,this.on="",await this.every(h=>(r+=An*h,this.y+=r*h,this.
x+=t*210*h,this.y>this.world.bottom(this.x)+this.high*1.3))}this.gone=!0,this.sink=1,this.land(a,this.x)}async leapIn(t){let a=this.ground,[i,o]=this.range(a),s=t>0?o-6:i+6,n=this.
world.view(s,a.y),r=A(s+t*(this.half+70),n.x0+this.half,Math.max(n.x0,n.x1-this.half*2)+this.half),h=this.world.bottom(r)+this.high*1.2,c=this.item;if(this.sink=0,this.gone=!1,this.
player.forget(),this.air=!0,this.on="",this.dir=-t,this.flies&&!c)this.y=Math.max(Math.min(n.y0+this.crest,a.y),a.y-180),this.x=this.outside(t,n),await this.flap(s,a.y);else{this.x=
r,this.y=h,this.loop(c?this.pack.moves.carry.id:this.pick("air"),{item:c});let l=34*this.world.unit;await this.over(A(300+Math.sqrt(h-a.y)*24,460,1e3),k=>{let f=1-k;this.x=N(r,s,k),
this.y=a.y-l*q(Math.min(1,f*1.6))+(h-a.y)*Math.max(0,f*1.25-.25)**2})}this.land(a,s),c||await this.touch()}get view(){return this.world.view(this.x,this.y)}get sky(){return this.view.
y0+this.crest}outside(t,{x0:a,x1:i}=this.view){return t>0?i+this.half*2:a-this.half*2}get flies(){return!!this.pack.moves.fly&&!this.world.still&&this.world.layer.clientHeight>this.
crest*1.15}get runup(){let t=this.pack.lifts;return t?.run===void 0?0:(t.at-t.run)*this.pack.moves.run.speed*this.cell}async flap(t,a,i=!1){let o=typeof t=="object"?t:{x:t},s=this.
pack.moves.fly,n=this.pack.lifts,r=this.air?null:this.ground;Math.abs(o.x-this.x)>4&&(this.dir=o.x>this.x?1:-1);let h=r&&(this.dir>0?r.x1-this.x:this.x-r.x0);await this.away(),this.
leaving=!1,this.air=!0,this.on="";let c=this.cast?A(Math.hypot(o.x-this.x,a-this.y)/(s.speed*this.cell*this.pack.fps(s.id)*(s.rate||1)*1.6)/Yc,1,2.6):1,l=!1,k=0;n&&r&&this.has("tak\
eoff")&&h>=this.runup?(this.act("takeoff",{rate:zw}).then(()=>l&&this.loop(s.id,{rate:c*(s.rate||1)})),await this.each(y=>{let g=this.player.f;return n.run!==void 0&&g>n.run&&(this.
x+=this.dir*this.pack.moves.run.speed*this.cell*Math.min(y,4)),g>=n.at}),l=!0,k=this.runup?this.pack.moves.run.speed*this.cell*this.pack.fps("takeoff")*zw:0):this.loop(s.id,{rate:c*
(s.rate||1)});let f=this.x,u=this.y,d=Math.hypot(o.x-f,a-u),w=Math.min(60*this.world.unit,d*.25),p=A(d/(s.speed*this.cell*this.pack.fps(s.id)*(s.rate||1)*1.6*c),l?1.3/c:.5,5),m=Math.
min(2.5,k*p/Math.max(1,Math.abs(o.x-f)));await this.over(1e3*p,y=>{let g=Q(y);this.x=N(f,o.x,y*y*(i?2-y:3-2*y)+m*y*(1-y)**2);let b=N(u,a,g);this.y=Math.max(Math.min(this.sky,b),b-w*
q(g)+3*this.cell*Math.sin(y*d*.03)*q(y))}),l=!1}async enter(t=0){let[a,i]=this.range(),o=A(this.x,a,i),s=this.pack.moves;if(!t&&this.ledge(this.nearer)){t=this.nearer,await this.leapIn(
t);let r=110+this.half;await this.stride(t>0?Math.max(o,i-r):Math.min(o,a+r),this.item?s.carry:s.walk),this.item||this.loop(this.idle());return}t||(t=this.nearer,this.x=this.past(t),
!this.item&&!this.scene&&!this.asked&&this.status==="idle"&&Math.random()<eg&&await this.peep(t)),this.side=t,this.sink=0,this.gone=!1;let n=150;await this.stride(t>0?Math.max(o,i-
n):Math.min(o,a+n),this.item?s.carry:s.walk),this.side=0,this.item||this.loop(this.idle())}async peep(t){let a=this.ground,i=this.pack.moves;this.side=t,this.sink=0,this.gone=!1,await this.
stride((t>0?a.x1:a.x0)+t*(this.pack.peeks??.1)*this.pack.body.w*this.cell,i.sneak&&!i.sneak.holds?i.sneak:i.walk),this.dir=-t,await this.play(this.pick("peek"))}corner(){let t=a=>this.
world.exits(a,-1)||this.world.exits(a,1);return this.aside?[this.ground,...this.world.reach(this).filter(a=>!a.hang&&!a.high)].find(t):null}lurk(t){this.go(async()=>{t.key!==this.on&&
await this.jump(t,A(this.x,t.x0,t.x1));let a=c=>this.world.exits(this.ground,c),i=a(this.nearer)?this.nearer:-this.nearer,o=this.x;if(!a(i))return;let s=this.pack.moves;this.side=i,
await this.stride(this.past(i),Math.abs(this.past(i)-this.x)>260&&s.run||s.walk),await this.wait(500+Math.random()*900),await this.peep(i),Math.random()<.35&&(await this.stride(this.
past(i),s.walk),await this.wait(400+Math.random()*600),await this.peep(i));let n=this.half+60+Math.random()*160,[r,h]=this.range(t);await this.stride(i>0?Math.max(r,Math.min(o,h-n)):
Math.min(h,Math.max(o,r+n)),s.walk),this.side=0})}duck(t){if(!t&&this.aside&&!this.sink)return this.exit();let a=this.sink;return this.air=!1,this.over(340*(1-a),i=>{this.sink=N(a,
1,i)}).then(i=>(this.gone=!0,i))}rise(t){if(!t&&this.aside&&this.sink===1)return this.enter();let a=this.sink;return this.gone=!1,this.over(340*a,i=>{this.sink=N(a,0,i)})}strikes(t,a){
let i=this.pack.quakes?.[this.player.id];i===void 0||i<t||i>a||this.roof||this.air||this.sink||this.side||this.held||this.world.quake(this,this.pack.heavy||.5,!0)}async fall(t=0,a=0,i=null,o=1/0){
let s=this.world,n=this.on;if(i===!1?i="":i||=this.air?this.hopped:this.on&&!this.ground.hang?this.on:"",this.hopped=i,this.jumps="",this.air=!0,this.side=0,this.on="",s.still){this.
land(this.fallback(),this.x);return}this.loop(this.pick("air"));let r=!1,h=!1,c=0,l=null,k=!1,f=null,u=Math.sqrt(3*An*this.high),d=y=>y.pack.heavy||0,w=y=>y.pack.body.w*y.pack.body.
h,p=y=>d(y)>d(this)||d(y)===d(this)&&w(y)>w(this)*1.4,m=this.busy!=="thrown"&&!this.scene&&!this.cast;if(await this.every(y=>{let g=this.y,b=s.bottom(this.x),{x0:v,x1:_}=this.view;
a+=An*y,this.y+=a*y,this.x+=t*y;let O=m&&!l&&!k&&a>u*.45&&this.below(g);if(O){let M=this.x<O.x?-1:1;if(p(O))return k=!0,this.y=O.y-O.high,a=-Math.max(u*.35,a*.45),t=M*(O.half+this.
half)*1.6,s.sounds.effect("boing",{x:this.x,loud:.7}),O.busy||O.go(()=>O.act(O.has("unmoved")?"unmoved":"land")),!1;l={pet:O,off:!1},O.flat=.99,O.go(()=>O.flatten(l),"thrown")}(this.
x<v+this.half||this.x>_-this.half)&&(Math.abs(t)>900&&this.meet("wall"),this.x=A(this.x,v+this.half,Math.max(v+this.half,_-this.half)),t*=-.45);let x=i&&s.surface(i);if(x){let[M,C]=this.
range(x);(this.x<M||this.x>C)&&(this.x=A(this.x,M,C),t*=-.45)}if(this.y<-this.pack.body.h*this.cell*1.5&&a<-200&&this.meet("space"),f=s.standing(this).filter(M=>!M.hang&&(!x||M.key===
i)&&this.x>=M.x0-4&&this.x<=M.x1+4&&g<=M.y+3&&this.y>=M.y).sort((M,C)=>M.y-C.y)[0]||null,!f&&this.y<b)return h=a>o&&!this.met&&this.y>this.high*1.3&&this.above()>this.high*.8;if(this.
y=f?f.y:b,l&&!l.off){let M=(l.pet.half+this.half)*1.15,[C,S]=this.range(f||s.surface("floor",this.x)),F=this.x<l.pet.x?-1:1,H=this.x+F*M<C||this.x+F*M>S?-F:F;return l.off=!0,r=!0,s.
sounds.effect("thump",{x:this.x,loud:.9}),d(this)&&s.quake(this,d(this)*Math.min(1,(a/u)**2),!1,f?.key||"floor"),a=-u*.6,t=H*M*An/(-2*a),!1}if(f&&Math.abs(t)>Math.max(90,a*.2)&&s.together.
ice.at(f,this.x))return c=t*(.45+.55*Math.abs(t)/Math.hypot(t,a)),!0;let j=d(this)*Math.min(1,(a/u)**2);return j>.04&&!r&&s.quake(this,j,!1,f?.key||"floor"),a<u||r?!0:(r=!0,s.sounds.
effect("thump",{x:this.x,loud:.6}),a*=-.22,t*=.4,!1)}),h){await this.remember(t,a);return}if(f)this.land(f,this.x);else{let y=s.surface("floor",this.x);if(this.x<y.x0-this.half||this.
x>y.x1+this.half)return this.climb(y);this.land(y,this.x)}n&&n!==this.on&&(this.stray=I()+5e3+Math.random()*9e3),c?await this.glide(c):await this.touch(),k&&await this.act(this.has(
"woozy")?"woozy":"failed"),!f&&!s.standing(this).includes(this.ground)&&await this.jump(this.fallback())}async climb(t){let a=this.x>t.x1?1:-1,i=700;await this.every(o=>(i+=An*o,this.
y+=i*o,this.y>this.world.bottom(this.x)+this.high*1.3)),this.gone=!0,this.sink=1,this.land(t,A(a>0?t.x1:t.x0,...this.range(t))),await this.wait(400),await this.enter()}below(t){return this.
world.pets.find(a=>a!==this&&!(a.held||a.air||a.silent||a.roof||a.gone||a.sink||a.side||a.dead)&&t<=a.y-a.high*.75&&this.y>=a.y-a.high*.85&&Math.abs(a.x-this.x)<(a.half+this.half)*
.55)}async flatten(t){this.loop(this.pick("scared")),await this.over(80,i=>this.flat=1-.68*i);let a=I();await this.every(()=>t.off||I()-a>1500),await this.wait(450),this.world.sounds.
effect("boing",{x:this.x,loud:.6,pitch:1.2}),await this.over(520,i=>this.flat=1-.68*Math.cos(i*11)*(1-i)**2),this.flat=1,this.world.count(this,"squashed"),await this.act(this.has("\
woozy")?"woozy":"failed"),await this.back()}async glide(t){let a=this.world,i=this.ground,o=a.unit,s=this.pack.glide,n=new Set([this]),r=u=>u.pack.heavy||0,h=I(),c=0,l=0,k=!1;this.
dir=Math.sign(t);let f=s&&this.player.play(this.pick("slip"),{dir:this.dir,at:s[0],stay:s});if(s||this.loop(this.pick("air")),a.together.ice.at(i,this.x)&&a.together.ice.spray(this,
12,this.dir),await this.every(u=>{let d=a.together.ice.at(i,this.x),w=(d?95:520)*o*u,p=a.surface(i.key)||i;d&&I()>c&&(a.sounds.effect("ice",{x:this.x,loud:A(Math.abs(t)/900,.25,.8),
pitch:.8+Math.abs(t)/2500}),c=I()+420),d&&I()>l&&(a.together.ice.spray(this,2,-this.dir),l=I()+70),this.x+=t*u,t=Math.abs(t)<=w?0:t-Math.sign(t)*w;for(let b of a.pets){if(n.has(b)||
b.key!==i.key||b.held||b.air||b.roof||b.gone||b.sink||b.side||b.silent)continue;let v=(b.x-this.x)*Math.sign(t);if(v<0||v>(b.half+this.half)*.8||Math.abs(t)<60)continue;n.add(b);let _=r(
b)>r(this)?.4:.8,O=t*_;t*=1-_*.75,a.sounds.effect("thump",{x:b.x,loud:.6}),b.go(async()=>{await b.glide(O),await b.back()},"thrown")}for(let b of a.littles)!b.lift&&!b.leaving&&b.surface===
i.key&&Math.abs(b.x-this.x)<this.half&&b.hop(18);let[m,y]=[p.x0,p.x1],g=Math.sign(t);if(this.leaving=!!g&&this.ledge(g),g&&(g<0?this.x<m-6:this.x>y+6)&&this.ledge(g))return k=!0;if(!this.
ledge(g)||!g){let[b,v]=this.range(p);(this.x<b&&t<0||this.x>v&&t>0)&&(t*=-.45),this.x=A(this.x,b,v)}return!t||I()-h>6e3}),this.leaving=!1,this.world.count(this,"slipped"),k){this.stray=
I()+5e3+Math.random()*9e3,await this.fall(t,0,!1);return}if(this.x=A(this.x,...this.range()),!f)return this.touch();await this.wait(250),this.player.go(),await this._(f)}above(){let t=this.
world.standing(this).filter(a=>!a.hang&&this.x>=a.x0&&this.x<=a.x1&&a.y>=this.y);return Math.min(this.world.bottom(this.x),...t.map(a=>a.y))-this.y}async remember(t,a){let i=this.world,
o=this.pack.moves.fly,{lines:s}=this.pack.recalls,n=I();Math.abs(t)>60&&(this.dir=Math.sign(t)),this.loop(o.id,{rate:1.8}),await this.every(k=>{a+=(-110*i.unit-a)*Math.min(1,k*9),t*=
Math.exp(-k*3);let{x0:f,x1:u}=this.view;return this.y=Math.max(this.y+a*k,Math.min(this.y,this.sky)),this.x=A(this.x+t*k,f+this.half,u-this.half),I()-n>650}),s&&this.say(Z(s),null,
2200),this.loop(o.id);let r=i.standing(this).filter(k=>!k.hang),h=i.settings.wander==="none",c=r.filter(k=>this.x>=k.x0&&this.x<=k.x1&&k.y>=this.y).sort((k,f)=>k.y-f.y)[0],l=h&&c||
Z(r)||this.fallback();await this.wing(l,this.free(this.x+this.dir*(h?40:90+Math.random()*260),l))}async wing(t,a){let i=this.way={key:t.key,x:A(a,...this.range(t))};this.heading=t.
key,await this.flap(i,t.y),this.land(this.world.surface(t.key)||t,i.x),this.way=null,await this.touch(this.pack.states.touchdown?"touchdown":"land")}async pane(){let t=this.world,a=this.
pack.pane,i=this.ground,{x0:o,x1:s}=this.view,n=d=>d>0?s-this.x:this.x-o,r=[-1,1].filter(d=>n(d)>this.half*5),h=r.length?Z(r):n(1)>n(-1)?1:-1,c=()=>h>0?this.view.x1:this.view.x0,l=(d,w)=>c()-
h*this.front(d,w),k=Math.min(this.sky,i.y);await this.flap(l(this.pack.moves.fly.id,0),A(i.y-(60+Math.random()*60)*t.unit,k,i.y),!0),this.dir=h;let f=0,u=null;if(this.play(a.hit,{stay:[
a.round,this.pack.total(a.hit)-1]}),await this.each(d=>{if(this.player.id!==a.hit)return!0;let w=Math.floor(this.player.f),p=this.y;return this.x=l(a.hit,w),w<a.slide?!1:(this.y+=f=
Math.min(2*this.cell,f+.1*this.cell*d),u=t.standing(this).filter(m=>!m.hang&&this.x>=m.x0-4&&this.x<=m.x1+4&&p<=m.y+3&&this.y>=m.y).sort((m,y)=>m.y-y.y)[0],!!u||this.y>t.bottom(this.
x)-4*this.cell)}),!u)await this.fall(0,60,!1);else{let d=Math.max(...a.after.flatMap(g=>Array.from({length:this.pack.total(g)},(b,v)=>this.front(g,v)))),[w,p]=a.hop,m=null;this.y=u.
y;let y=this.play(a.off);await this.each(()=>{if(this.player.id!==a.off)return!0;let g=Math.floor(this.player.f);if(u=t.surface(u.key)||u,this.y=u.y,g<w){let v=l(a.off,g);return this.
x=h>0?Math.min(this.x,v):Math.max(this.x,v),!1}m??=this.x;let b=A(c()-h*(d+3*this.cell),...this.range(u));return this.x=m+(b-m)*A((g-w)/(p-w),0,1),g>=p}),this.land(u,this.x),await y}
for(let d of a.after.slice(0,-1))await this.play(d);a.lines&&this.say(Z(a.lines),null,3200),this.dir=h,await this.play(a.after.at(-1))}async mishap(){let t=this.scene=new me(this);
await t._(this.pack.mishap.play(t))}async drop(){if(this.world.still){let t=this.fallback();this.land(t,this.free(this.homeX(t),t));return}await this.fall(),this.world.standing(this).
some(t=>t.key===this.key)||await this.jump(this.fallback())}touch(t="land"){return this._(Promise.race([this.act(t,{rate:1.5}),this.wait(1200)]))}land(t,a=this.x){let[i,o]=this.range(
t);this.on!==t.key&&(this.since=I()),this.on=t.key,this.hopped="",this.stray=0,this.perch=0,this.heading="",this.jumps="",this.air=!1,this.side=0,this.x=A(a,i,o),this.y=t.y}async near(t,a){
let i=this.world,o=new Set,s=(n,r)=>Math.abs(n-r)>Math.max(160,this.half*2.6);for(;;){let n=this.ground;if(t=i.surface(t.key),!t)return null;if(t.key===n.key)return await this.walk(
a),null;if(!s(A(a,...this.range(t)),this.x))return a;if(this.roof){await this.down();continue}let r=A(a,...this.range(n)),h=A(r,...this.range(t));if(o.add(n.key),s(r,h)){let c=i.surfaces().
filter(d=>d.place==="floor"&&!o.has(d.key)&&d.key!==t.key),l=(d,w)=>Math.max(d.x0-w,w-d.x1,0),[k,f]=[Math.min(r,h),Math.max(r,h)],u=n.place==="floor"?c.filter(d=>d.x1>k&&d.x0<f).sort(
(d,w)=>l(d,r)-l(w,r))[0]:c.sort((d,w)=>l(d,this.x)-l(w,this.x))[0];if(u){await this.jump(u,A(r,u.x0,u.x1));continue}}if(await this.walk(r),this.key===n.key)return h}}onward(){let t=this.
way?.x??this.x,a=this.errand;return()=>{let i=a&&this.world.surface(a.key);return i?this.jump(i,a.x):this.walk(t)}}async jump(t,a,{anim:i,high:o,seat:s,on:n}={}){if(!t)return;let r=a;
if(!i&&s===void 0&&o===void 0&&!this.flies&&!this.world.still&&this.on&&t.key!==this.key){let y=!this.errand;if(y&&(this.errand={key:t.key,x:r??this.x}),a=await this.near(t,a??this.
x),y&&(this.errand=null),t=this.world.surface(t.key),a===null||!t)return}let[h,c]=this.range(t),l=this.x,k=this.roof?this.y+this.pack.body.h*this.cell:this.y,f=!!t.hang;a=A(a??this.
x,h,c);let u=()=>{s&&(this.perch=s,this.y-=s,n||this.world.spots.sits(this))};if(this.world.still){this.land(t,a),u();return}let d=this.way={key:t.key,x:a};if(this.heading=t.key,await this.
away(),Math.abs(a-l)>4&&(this.dir=a>l?1:-1),this.flies&&!i&&!f&&s===void 0&&(Math.abs(a-l)>220||k-t.y>90)){await this.wing(t,a);return}this.air=!0,this.on="";let w=i||(f?this.pack.
hang.up:this.pick("air"));this.jumps=i?"":w,this.loop(w),i||this.world.sounds.cue(this,"hop");let p=f?t.y+this.pack.body.h*this.cell:t.y-(s||0),m=f?10:o??Math.max(46,(k-p)*.25+46);
await this.over(1e3*A(Math.hypot(a-l,p-k)/700,.42,1),y=>{this.x=N(l,d.x,y),this.y=N(k,p,y)-m*q(y)}),this.land(this.world.surface(t.key)||t,d.x),this.way=null,u(),f?await this.act("\
tap"):!i&&s===void 0&&(this.pack.heavy&&this.world.quake(this,this.pack.heavy*.5),await this.touch()),r!==void 0&&Math.abs(A(r,h,c)-a)>4&&await this.walk(r)}async down(){this.roof&&
await this.fall()}react(t){let a=this.status;if(t===a||(this.status=t,t==="tool"&&(this.tooled=!0),this.turned=I()+Math.random()*450,a==="idle"&&(this.alert=this===this.world.pets[0]),
this.held||(this.busy==="moment"||this.busy==="secret")&&t!=="waiting")||this.busy==="over"&&t!=="waiting")return;if(t==="idle"){this.busy==="work"&&this.go(async()=>{a==="subagent\
s"&&await this.act("thanks")});return}if(this.busy==="work"&&t!=="waiting"&&a!=="waiting"||this.busy==="act"&&a!=="idle"&&t!=="waiting")return;let i=this.busy==="mind";this.go(async()=>{
i&&t!=="waiting"&&await this.world.company.nod(this),await this.work()},"work")}get doing(){return this.tooled&&["thinking","writing"].includes(this.status)?"tool":this.status}turnTo(t){
let a=this.round;this.busy!=="work"||!a||a.state===this.doing||t<a.until||t<this.turned+250||(this.round=null,a.pacing?this.way&&(this.way.x=this.x):this.player.finish()||this.player.
settle(!0))}async pace(){let{world:t,ground:a,pack:i}=this,[o,s]=this.range(a),n=this.half*3,r=[-1,1].map(l=>{let k=this.x;for(let f=k+l*12;f>=o&&f<=s&&Math.abs(f-this.x)<=n&&!(t.covers(
this,f,a)||t.crowded(this,f,a));f+=l*12)k=f;return k});if(t.still||this.roof||r[1]-r[0]<this.half*1.5)return!1;let h=this.round;h.pacing=!0,this.seen("pace");let c=r[1]-this.x>this.
x-r[0]?1:0;for(let l=0;l<3&&this.round===h&&(await this.stride(A(r[c],...this.range()),i.pace),this.round===h);l++,c=1-c)this.loop(this.pick("quiet")),await this.wait(350);return!0}async glance(t){
let a=this.pack.watches?.[t]?.[0];a&&this.pack.anims[a]&&!this.roof&&await this.play(a,{rate:A(this.pack.total(a)/this.pack.fps(a)/1.6,1,2.4)})}wince(){this.busy!=="work"||this.air||
I()<(this.winced||0)||!this.pack.watches?.ouch||(this.winced=I()+8e3,this.go(()=>this.glance("ouch")))}async work(){this.alert&&(this.alert=!1,this.status!=="waiting"&&await this.glance(
"notice"));for(let t="";this.status!=="idle";){let a=this.doing;a==="tool"&&(this.tooled=!1),this.has(a)||await this.down(),a==="subagents"&&t!==a&&await this.act("calling"),t=a;let i=this.
pack,o=this.pick(a),s=i.total(o)/i.fps(o),n=(i.total(o)-i.intro(o)-i.outro(o))/i.fps(o);if(this.round={state:a,until:I()+Math.max(1600,i.intro(o)/i.fps(o)*1e3+1200)},o==="pace"&&i.
pace){await this.pace()||await this.play(i.states[a].find(r=>r!==o),{cycles:2});continue}this.inwards(o),await this.play(o,{cycles:i.anims[o].once?1:Math.max(1,Math.round((5-s)/n)+
1)})}}async back(){this.status!=="idle"&&(this.busy="work",await this.work())}moment(t,a){if(this.pack.states[t]){if(this.held||this.air){this.owed={kind:t,news:a,till:I()+8e3};return}
this.owed=null,this.go(async()=>{this.has(t)||await this.down(),await this.act(t),a&&(this.say(a),await this.wait(600)),await this.back()},"moment")}}get ducks(){return this.world.
mode()==="peek"&&!!this.pack.states.over&&this.status!=="waiting"&&!this.roof&&!this.held&&!this.air&&!this.gone&&!this.side}duckDown(){this.go(async()=>{await this.away(),this.loop(
this.pick("over")),await this.every(()=>!this.ducks),await this.away(),await this.back()},"over")}think(t){let a=this.world,i=a.settings;if(this.held||this.air||a.water?.has(this))
return;if(this.owed&&!["drop","thrown"].includes(this.busy)){let{kind:d,news:w,till:p}=this.owed;if(this.owed=null,t<p)return this.moment(d,w)}this.turnTo(t);let o=a.surface(this.on),
s=["secret","moment"].includes(this.busy);if(this.lostAt=this.on&&!o?this.lostAt||t:0,this.on&&!a.standing(this).some(d=>d.key===this.on)&&(!s||!o&&t-this.lostAt>250)){let d=this.fallback();
if(!o&&(this.gone||this.sink||this.side)){this.on=d.key,this.x=A(this.x,...this.range(d)),this.go(()=>this.back());return}if(d.key!==this.on){this.go(async()=>{a.surface(this.on)?await this.
jump(d):await this.drop()});return}}if(this.ducks&&(["","work","sleep","mind"].includes(this.busy)||a.spots.rests(this)))return this.duckDown();if(!this.asleep&&t-(this.ate??=t)>=6e4&&
(this.ate=t,this.own.empty<$r&&(this.own.empty++,a.store())),!this.busy&&this.status==="idle"&&!this.roof&&a.together.attend(this))return;let n=this.busy||this.status!=="idle"||this.
roof||t<(this.outAt||0)?void 0:a.together.inMiddle(this);if(this.pressed=n===void 0?0:this.pressed||t,this.pressed&&t<this.pressed+a.together.patience(this,n))return;if(n!==void 0){
this.outAt=t+1500,this.pressed=0,this.go(async()=>{await this.wait(Math.random()*500),await this.walk(n),this.loop(this.idle())});return}if(a.spots.thinks(this,t)||this.makeWay(t)||
this.busy||this.status!=="idle")return;if(this.food){this.go(()=>this.dine());return}if(t<this.nextAt)return;if(i.sleep&&t-a.touched>i.sleep*6e4){if(!a.calm()&&!a.still&&!a.together.
hush?.open&&a.together.rouse(this))return;this.sleep();return}if(this.nextAt=t+2e3,a.calm()||a.still||a.together.hush?.open||a.together.show(this))return;let r=pr[i.wander],h=this.
stray&&t>this.stray,c=Z([...a.things.set].filter(d=>!d.by&&d.surface===this.key&&t-d.born>15e3));if(h){let d=a.reach(this).filter(p=>p.key!==this.on&&!p.hang),w=r>0?Z(d.filter(p=>a.
roomy(this,p)))||Z(d):this.fallback();if(this.stray=0,w&&w.key!==this.on){this.go(()=>this.jump(w,r>0?this.x:this.free(this.homeX(w),w)));return}}let l=this.due(t);if(l){l.tried=t,
this.use(l);return}if(!a.together.showing(this)&&((a.odds.due("fresh")||a.odds.due("egg"))&&this.secret()||r>0&&a.odds.due("scene")&&a.together.any(this)))return;let k=Math.random(),
f=null,u=(d,w=!0)=>w?(k-=d,k<0):!1;this.peckish&&this.has("hungry")&&a.odds.t>=(this.begs??=a.odds.t+Hl*60*Math.random())?(this.begs=a.odds.t+Hl*60,this.go(()=>this.act("hungry"))):
u(Vs.fetch,a.things.size<i.things)?this.fetch():u(Vs.old,!!c)?this.use(c):u(Vs.lurk,r>0&&!!(f=this.corner()))?this.lurk(f):u(Vs.stroll,r>0)?this.stroll(r):this.idly()}due(t){let a=this.
world,i=Math.min(75e3,(a.settings.tidy||5)*3e4);return[...a.things.set].find(o=>{let s=t-o.born,n=o.surface===this.key;return o.by||s<i||t-(o.tried||0)<15e3||!a.surface(o.surface)?
!1:o.pet===this?n||a.reach(this).some(r=>r.key===o.surface):n&&s>i*1.5})}makeWay(t){if(this.busy&&!["work","sleep","hello","mind"].includes(this.busy)||this.gone||this.passing===this.
run)return this.inWay=0,!1;if(t-(this.lookedAt||0)<600)return!1;this.lookedAt=t;let a=this.world,i=this.ground;if(!a.covers(this,this.x,i)&&!(this!==a.pets[0]&&a.crowded(this,this.
x,i)))return this.inWay=0,!1;if(this.inWay||=t,t-this.inWay<600)return!1;let o=a.clear(this,i),s=this!==a.pets[0]&&!a.roomy(this,i);if(this.inWay=o===void 0?t+8e3:0,(o===void 0||s)&&
!i.hang){let n=a.reach(this).find(r=>r.key!==i.key&&!r.hang&&a.roomy(this,r)&&a.clear(this,r,this.x)!==void 0);if(n)return this.go(async()=>{await this.jump(n,a.clear(this,n,this.x)),
await this.back()}),!0}return o===void 0||Math.abs(o-this.x)<5?!1:(this.go(async()=>{await this.walk(o),await this.back()}),!0)}idly(){let t=!this.roof&&rw(this);t&&(this.dir=t.x<this.
x?1:-1);let a=!this.roof&&this.reaction("idle");if(a)return void this.go(()=>this.respond(a));let i=Object.values(this.pack.moments||{});!i.length||this.roof||Math.random()<.85?this.
go(()=>this.act(!this.roof&&this.wintry&&Math.random()<.2?"snowy":"moment")):this.go(async()=>{let o=this.scene=new me(this);await o._(Z(i)(o))})}suits(t){let a=i=>["winter","chris\
tmas"].includes(this.pack.wear.find(o=>o.id===i)?.season);return o0(this.wears,t)||t.some(a)&&String(this.wears).split("+").some(a)}get wintry(){return!!this.pack.states.snowy&&this.
world.settings.season&&is(new Date)}sleep(){this.go(async()=>{let t=!this.roof&&this.world.settings.wander!=="none"&&!this.world.spots.under(this)&&Wn(this);t&&Math.random()<.8&&await this.
joins(t);let a=this.world.spots.under(this),i=!this.roof&&!a&&this.has("bedtime")&&Math.random()<.5;i&&await this.act("bedtime"),this.asleep=!0,this.root.classList.add("pxm-asleep"),
this.loop(i?this.pack.states.asleep[0]:this.pick("asleep"),a?{laid:!0}:{}),await za},"sleep")}async joins(t){let a=this.world,i=(this.half+t.half)*1.02,o=this.x<t.x?-1:1,[s,n]=this.
range(),r=[o,-o].map(h=>t.x+h*i).find(h=>h>=s&&h<=n&&!a.covers(this,h,this.ground)&&a.pets.every(c=>c===this||c===t||c.key!==this.key||Math.abs((c.bound??c.x)-h)>(c.half+this.half)*
.9));return r===void 0?!1:(await this.walk(r),this.dir=t.x<this.x?-1:1,!0)}stroll(t){this.go(async()=>{let a=!this.roof&&Math.random()<.4&&Wn(this);if(a&&Math.abs(a.x-this.x)>(this.
half+a.half)*1.2&&await this.joins(a))return this.act("quiet");if(this.pack.pane&&this.flies&&!this.roof&&t>.3&&Math.random()<this.pack.pane.odds)return this.pane();let i=this.pack.
mishap;if(i&&!this.world.still&&!this.roof&&!this.item&&t>.3&&sn(i,this.level)&&Math.random()<i.odds)return this.mishap();let o=this.world,s=I()<this.perched?[]:o.reach(this).filter(
d=>d.key!==this.on&&(d.hang||o.roomy(this,d))),n=s.filter(d=>d.high||d.hang),r=this.flies||this.pack.hang?.3:.15;if(s.length&&Math.random()<(t===1?.4:t>.4?Math.max(.24,r):.08)+(I()-
this.since>6e4?t*.8:0)){let d=n.length&&Math.random()<.6?n:s,w=Z([...new Set(d.map(m=>m.place))]),p=Z(d.filter(m=>m.place===w));this.has("edge")&&!p.hang&&p.y>this.ground.y+40&&await this.
peer(p),await this.jump(p,A(this.x,p.x0,p.x1)),(p.high||p.hang)&&(this.perched=I()+9e4+Math.random()*18e4)}let h=this.ground,[c,l]=this.range(h),k=this.homeX(h),f=k;for(let d=0;d<8&&
(Math.abs(f-this.x)<60||o.covers(this,f,h));d++)f=A(k+(Math.random()-.5)*2*(l-c)*t,c,l);let u=Object.keys(this.pack.moves).filter(d=>{let w=this.pack.moves[d];return!["walk","run",
"carry"].includes(d)&&!w.hidden&&sn(w,this.level)&&(!w.wear||this.suits(w.wear))});await this.walk(this.free(f),this.roof||!u.length||Math.random()<.7?void 0:Z(u))})}async peer(t){
let[a,i]=this.range(),o=Math.abs(this.x-a)<Math.abs(this.x-i)?-1:1;(o>0?this.ground.x1:this.ground.x0)===A(o>0?this.ground.x1:this.ground.x0,t.x0,t.x1)&&(await this.walk(o>0?i:a),this.
dir=o,await this.play(this.pick("edge")))}muted(t){return this.own.secrets.includes(t)&&this.world.settings.muted.includes(`${this.pack.id}:${t}`)}dressed(t){return!t.reward||this.
suits(t.wear)}secrets(){let t=this.world;return this.pack.secrets.filter(a=>!a.on&&!this.muted(a.id)&&sn(a,this.level)&&(!a.wear||this.suits(a.wear))&&(!a.needs||a.needs!=="ceiling"||
t.above(this.x)))}secret(t,a){let i=this.world,o=`egg:${this.id}:`,s=i.save.pets[this.pack.id]?.secrets||[],n=c=>!s.includes(c.id),r=t&&this.pack.secrets.find(c=>c.id===t),h=!1;if(!t){
let c=this.secrets();if(h=!this.friend&&i.odds.due("fresh")&&c.some(n),!h&&!i.odds.due("egg"))return!1;let l=i.odds.fresh(o,c.filter(k=>n(k)===h),k=>k.id);a=i.together.turn(this,l),
r=a?.egg||Z(l)}return r?(h&&i.odds.tried(),i.odds.took("egg",o+r.id,!!t),this.go(async()=>{this.roof&&!r.anywhere&&await this.down(),r.byHand||await this.stage(i.crowded(this,this.
x,this.ground)?this.free(this.x):this.x,r.id);let c=this.scene=new me(this),l=()=>{if(!c.open)return;let u=!this.friend&&n(r);i.found(this,r),u&&i.odds.learnt()},k=r.byHand?0:V(l,5e3);
c.found=l,c.secret=r,t&&(a||=i.together.chance(this,r)),a||i.together.onStage(this,c),a&&await c._(i.together.twist(c,a))||await(typeof r.play=="function"?c._(r.play(c)):this.play(
r.play||r.id)),at(k),r.byHand||l(),!t&&!r.byHand&&await i.stories.follow(this,r.id)},"secret"),this.asked||=!!t,!0):!1}special(t){let a=this.pack.acts?.find(i=>i.id===t);a&&(this.go(
async()=>{await this.down(),await this.stage();let i=this.scene=new me(this);typeof a.play=="function"?await i._(a.play(i)):await this.play(a.play),this.world.wishes?.saw(this,`act\
:${t}`)}),this.asked=!0)}meet(t){let a=this.pack.secrets.find(i=>i.on===t);a&&sn(a,this.level)&&!this.muted(a.id)&&(this.met=a,this.world.found(this,a))}trick(){let t=this.own.secrets.
filter(a=>{let i=this.pack.secrets.find(o=>o.id===a);return!this.muted(a)&&!i.on&&this.dressed(i)});t.length&&Math.random()<.5?this.secret(Z(t)):this.idly()}coin(t){this.go(async()=>{
await this.down();let a=this.world,i=(this.pack.coinAt??og)*this.cell,[o,s]=this.range();this.pack.turn!=="dir"?await this.walk(A(this.x,o,Math.max(o,s-i))):(this.x+this.dir*i>s||this.
x+this.dir*i<o)&&(this.dir*=-1);let n=this.pack.turn==="dir"?this.dir:1;this.dir=n,await this.act(this.has("coin")?"coin":"give"),this.dir=n,a.things.coin(this,this.x+this.dir*i),this.
say(t,()=>a.onPanel(this.id,"looks"),5e3,null,zs),await this.act("done")},"moment")}fetch(t){if(!t&&this.world.lucky())return this.world.coin(this,this.world.t("coinFound"));this.go(
async()=>{await this.down();let a=this.pack.things.find(i=>i.id===t)||Z(this.pack.things);await this.bring(a,a.id)})}deliver(t,a){this.go(async()=>{await this.down(),await this.bring(
t,a),t.mail&&await this.offer()})}async offer(){this.say(Z(this.pack.post||["A parcel for you!"])),await this.act("waiting")}present(t){this.go(async()=>{await this.approach(t,this.
pack.body.reach?this.reach:this.half+6)&&(this.world.things.kick(t,0,190),await this.offer())})}async bring(t,a,i){let o=this.world,[s,n]=this.range(),r=this.x,h=i?.left??r-s<n-r,c=(n-
s)*Math.max(.12,pr[o.settings.wander]*.5),l=this.lets(h),k=a?this.laid(a):this.lays,f=d=>o.things.room(d+l*k,this.ground)-l*k;await this.walk(h?s:n,"run"),await this.duck(),await this.
wait(700),this.dir=h?1:-1;let u=null;a?(this.item=a,this.holding={thing:t,carried:!0}):(u=o.things.drop(this,t),u.by=this,o.things.place(u)),this.loop(this.pack.moves.carry.id,a?{item:a}:
{}),await this.rise(),await this.walk(i?.x()??A(f(this.free(A(r+(h?1:-1)*Math.random()*c,s+20,n-20))),s,n),"carry"),this.dir=l,this.item=null,await this._(this.player.play(this.pick(
"give"),this.empty(!0,{...a&&{item:a},dir:this.dir}))),this.holding=null,u?o.together.put(u,!0):o.things.drop(this,t,{x:this.x+this.dir*k})}lets(t){return this.pack.turn==="dir"||t?
1:-1}async approach(t,a,i=0){let o=this.world.surface(t.surface);await this.down(),o&&this.key!==o.key&&await this.jump(o);let[s,n]=this.range(),r=c=>t.x+c*a>=s-4&&t.x+c*a<=n+4,h=i||
(this.pack.turn==="dir"||this.x<t.x?-1:1);return!r(h)&&r(-h)&&(h=-h),await this.walk(t.x+h*a),!t.live||t.by?!1:(this.dir=t.x>this.x?1:-1,!0)}unwrap(t){this.go(async()=>{let a=this.
world,{post:i}=a;if(!await this.approach(t,this.pack.body.reach?this.reach:this.half+6))return;let{version:o}=i.mail.due()||{},s=this.scene=new me(this);this.holding={thing:t.thing,
on:t.surface,x:t.x},await s._(Ic(s,t,()=>this.holding=null,async({x:n,y:r})=>{let{u:h}=s;s.burst(n,r,Lw,26,60*h,2.5*h),o&&s.bit(n,r-4*h,{text:o,color:"#ffe08a",size:Math.max(16,12*
h),to:[[0,-34*h],[0,-38*h],[0,-40*h,0]],ms:2200,easing:"ease-out"}),s.set(this.has("happy")?"happy":this.idle()),await s.wait(1500),i.show(this)})),await this.act("party")},"secret"),
this.asked=!0}use(t){if(!t.live)return;let a=this.pack.things.find(i=>i.id===t.thing.id);if(!a||!(a.gives||this.same(t))){this.world.together.fiddle(this,t);return}this.go(async()=>{
let i=this.world,o=a,s=this.apart(o.id,o.gives?null:o.use),n=this.pack.turn==="flip"&&!t.even&&!o.gives&&this.pack.faces*(t.flip?1:-1);if(!await this.approach(t,s,n))return;t.known||
(i.count(this,"item:"+o.id),i.earn(this,"thing"),t.known=!0);let r=this.holding={thing:t.thing,on:t.surface,x:t.x,known:!0};if(o.gives&&typeof o.use!="function"){let h=this.scene=new me(
this),c=o.gives==="snack"&&i.treat(this),l="";await h._(Ic(h,t,()=>{this.holding=null,c&&(l=i.snack(this,c))},k=>c?Iw(h,c,k).then(()=>this.say(l)):Yw(h,k))),await(c?this.play(o.use):
this.act("tap"));return}if(i.things.take(t),o.quick||await this.grab(o.id,o.use),typeof o.use=="function"){let h=this.scene=new me(this);await h._(o.use(h,t.x))}else r.using=!0,await this.
_(this.player.play(o.use,{skip:!0,item:o.id,dir:this.dir}));this.holding=null,o.gives==="snack"?this.say(i.snack(this)):o.says&&this.say(this.called(Z(this.pack.sayings)),null,6e3)})}same(t){
if(t.pet.pack===this.pack)return!0;let[a,i]=[t.pet,this].map(o=>o.pack.thing(t.thing.id));return a.w===i.w&&a.h===i.h&&a.px.every((o,s)=>(o||null)===(i.px[s]||null))}feed(t){let a=this.
pack.foods.find(o=>o.id===t),i=this.own;return!a||!i.snacks[t]||this.held?!1:(this.wanted=this.peckish,i.snacks[t]--,i.empty=0,this.meals++,this.world.store(),this.dining===this.run&&
this.busy?(this.served?this.served.push(a):this.serve(a),!0):(this.go(async()=>{await this.down();for(let o of this.served)this.serve(o);this.served=null,await this.wait(this.world.
still?0:650),await this.dine()}),this.dining=this.run,this.served=[a],!0))}serve(t){let a=this.world,[i,o]=this.range(),s=this.pack.turn!=="dir"&&this.x+this.half*2.2>o?-1:1,n=this.
pack.thing(t.id).w*a.unit,r=[...a.things.meals,...a.things.set].filter(w=>w.surface===this.key),h=w=>r.every(p=>Math.abs(p.x-w)>(p.w*a.unit+n)/2+2*a.unit),c=[s,-s].flatMap(w=>Array.
from({length:24},(p,m)=>[this.x+w*(this.half*1.6+m*n/2),w])),l=c.filter(([w])=>w>=i&&w<=o&&h(w)),k=a.pets.filter(w=>w!==this&&w.key===this.key),f=([w])=>k.every(p=>Math.abs(p.x-w)>
p.half+n/2&&w>p.x==this.x>p.x),[u,d]=l.find(f)||l[0]||[A(c[0][0],i,o),s];a.things.drop(this,t,{x:u,falls:!0,meal:!0,flip:this.pack.turn==="flip"&&d*this.pack.faces<0})}get food(){let t=this.
world;return[...t.things.meals].filter(a=>a.pet===this&&t.surface(a.surface)).sort((a,i)=>(i.surface===this.key)-(a.surface===this.key)||Math.abs(a.x-this.x)-Math.abs(i.x-this.x))[0]}async dine(){
for(this.dining=this.run;this.food;){for(let t;t=this.food;)await this.eat(t);(this.wanted||this.meals%3===0)&&await this.act("full"),this.wanted=!1}}giveBack(t){let{snacks:a}=this.
own;a[t.id]=Math.min(ts,a[t.id]+1),this.world.store()}apart(t,a){let i=this.lying(t,a)||this.lying(t,Z(this.pack.states.take||[""]));return i?i*this.cell:this.pack.body.reach?this.
reach:this.half+6}lying(t,a,i){return this.pack.anims[a]?Bd(this.pack,a,t,this.dir,i):0}laid(t){return this.lying(t,this.pack.states.give?.[0],!0)*this.cell||this.lays}async grab(t,a){
let{take:i}=this.pack.states;return this.lying(t,a)?!0:(i&&await this._(this.player.play(Z(i),{item:t,dir:this.dir})),!!i)}async eat(t){let a=this.world,i=t.thing,o=a.surface(t.surface),
s=this.apart(i.id,i.eat);await this.down(),o&&this.key!==o.key&&await this.jump(o);let[n,r]=this.range(),h=this.pack.turn==="dir"?1:Math.sign(t.x-this.x)||1;for(this.pack.turn!=="d\
ir"&&(t.x-h*s<n-4||t.x-h*s>r+4)&&(h=-h),await this.walk(t.x-h*s);t.live&&t.alt>0;)await this.wait(60);if(!t.live)return;this.dir=h,a.things.take(t),this.holding={meal:i};let c=await this.
grab(i.id,i.eat);this.holding.eats=!0,await this._(this.player.play(i.eat,{item:i.id,dir:h,skip:c||i.skip})),this.holding=null,a.count(this,"feed"),a.count(this,"feed:"+i.id),a.earn(
this,"fed"),i.after&&await this.play(i.after)}growUp(t,a){this.go(async()=>{this.has("growing")||await this.down(),await this.act("growing");for(let i of[1.12,1,1.18,1])this.size=this.
world.still?1:i,await this.wait(90);this.say(this.world.t(a?"levelCoins":"level",{n:t,coins:a}),()=>this.world.onPanel(this.id,a?"looks":"care"),9e3,null,a?zs:""),await this.act("d\
one"),await this.back()},"moment")}dressUp(){this.hit.ariaLabel=this.more.ariaLabel=this.world.t("open",{name:this.name});let t=this.world.settings,a=[ri(this.pack,this.own,t),yo(this.
pack,this.own,t)];this.tries&&a.join()!==this.tries.over.join()&&(this.tries=null);let[i,o]=this.tries?.look||a;i===this.wears&&o===this.colour||(this.wears=i,this.colour=o,this.player.
dress=this.pack.dress(i,o),this.measure(),this.player.redraw=!0)}tryOn(t){let a=this.world.settings;this.tries=t&&{look:t,over:[ri(this.pack,this.own,a),yo(this.pack,this.own,a)]},
this.dressUp()}costume(t){this.played=!!t,this.player.dress=this.pack.dress(t||this.wears,this.colour),this.player.redraw=!0}measure(){let t=this.pack,a=t.states.idle[0],i=t.draw(a,
Math.min(6,t.total(a)-1),this.player.dress),o=Math.round(t.body.w*.35),s=0;t:for(;s<t.feet.y;s++)for(let n=t.feet.x-o;n<=t.feet.x+o;n++)if(i[s*t.W+n])break t;this.tall=A(t.feet.y-s,
t.body.h*.6,t.body.h+16)}renew(){this.meals=0,this.dressUp(),this.go(()=>this.act("hello"),"hello")}say(t,a,i=4500,o=null,s=""){if(this.dead||this.asking&&!o||(this.hush(),!this.world.
settings.bubbles&&!a))return;this.asking=o;let n=Array.isArray(a),r=Ft(a&&!n?"button":"div","pxm-say",this.world.layer);if(a&&!n?r.onclick=()=>{a(),this.hush()}:r.setAttribute("rol\
e","status"),r.textContent=this.world.line(t),n){r.own=!0;let h=Ft("div","pxm-answers",r);for(let[c,l]of a)Object.assign(Ft("button","",h),{textContent:c}).onclick=()=>{l(),this.hush()}}
s&&r.prepend(Object.assign(Ft("img","pxm-pic"),{src:s,alt:""})),this.bubble=r,i&&V(()=>{this.bubble===r&&(o&&!n&&(this.world.answered=o),this.hush())},i),this.placeBubble()}hush(){
let t=this.bubble;this.bubble=null,this.asking=null,t&&(t.classList.add("pxm-fade"),V(()=>t.remove(),200))}get silent(){return this.gone||this.held||!!this.side||this.sink>.5}get beside(){
return!!this.asking&&!this.bubble?.own}bubbleAt(t,a){let i=this.bubble,o=this.world.view(t,a?a.y:this.y),s=i.offsetWidth,n=i.offsetHeight,r=this.high*(1-Math.max(this.sink,this.busy===
"over"?.5:0)),h=!!a?.hang,c=a?a.y:this.y,[l,k,f]=[o.x0+6,o.x1-6,o.y0+6],u=y=>A(y,l,Math.max(l,k-s)),d=y=>y>=l&&y+s<=k&&!this.world.pets.some(g=>g!==this&&g.x+g.half>y&&g.x-g.half<y+
s&&Math.abs(g.y-this.y)<r);if(this.beside){let y=this.half+10,g=[t+y,t-y-s].find(d);if(g!==void 0)return{x:g,y:h?c+r*.3:c-r*.5-n/2}}let w=h?c+r+8:c-r-5*this.world.unit-n;if(w>=f)return{
x:u(t-s/2),y:w};let p=this.half+10,m=t+p+s<=k?t+p:t-p-s;return{x:u(m),y:Math.max(f,c-r)}}inTheWay(t){let a=[];for(let i of this.world.pets){if(i===this)continue;!i.silent&&!this.roof&&
a.push({x0:i.x-i.half*.85,x1:i.x+i.half*.85,y0:i.y-i.high,y1:i.y-i.high*.2});let o=i.bubble&&i.said;o&&i.bubble.since<t.since&&a.push({x0:o.x-4,x1:o.x+o.w+4,y0:o.y-4,y1:o.y+o.h+4})}
return a}placeBubble(){let t=this.bubble,a=this.bubbleAt(this.x,this.roof?this.ground:null),[i,o]=[t.offsetWidth,t.offsetHeight],s=this.view,n=s.y0+6;!this.beside&&!this.ground.hang&&
!this.sink&&(t.up=Math.max(t.up||0,this.peak),a.y=Math.max(n,a.y-t.up));let r=a.y,h=this.inTheWay(t),c=(k,f)=>h.some(u=>k<u.x1&&k+i>u.x0&&f<u.y1&&f+o>u.y0);if(t.since??=I(),c(a.x,a.
y)){let k=w=>A(w,s.x0+6,Math.max(s.x0+6,s.x1-i-6)),f=[a.x,k(this.x-16),k(this.x+16-i),k(this.x-i*.25),k(this.x-i*.75)],u=([w,p])=>a.y-p>=n&&!c(f[w],a.y-p),d=t.place&&u(t.place)?t.place:
null;for(let w=0;!d&&a.y-w>=n;w+=6){let p=f.findIndex((m,y)=>u([y,w]));p>=0&&(d=[p,w])}t.place=d,d&&Object.assign(a,{x:f[d[0]],y:a.y-d[1]})}else t.place=null;this.said={x:a.x,y:a.y,
w:i,h:o},t.style.transform=`translate(${Math.round(a.x+(this.lag||0))}px,${Math.round(a.y)}px)`;let l=!this.beside&&!this.ground.hang&&a.y+o<this.y-this.high&&this.x>a.x&&this.x<a.
x+i;t.cloud?t.lead(l?this.x-a.x:null):t.classList.toggle("pxm-tail",l),l&&!t.cloud&&(t.style.setProperty("--at",`${Math.round(A(this.x-a.x,14,i-14))}px`),t.style.setProperty("--far",
`${Math.round(r-a.y)+7}px`))}pointer(){let t=this.hit,a=this.world,i=null;t.onpointerdown=s=>{s.button||(this.pulled=!1,i={x:s.clientX,y:s.clientY,ox:this.x,oy:this.roof?this.y+this.
pack.body.h*this.cell:this.y,path:[]},t.setPointerCapture(s.pointerId))},t.onpointermove=s=>{if(!i)return;let n=s.clientX-i.x,r=s.clientY-i.y,h=I();!i.go&&Math.hypot(n,r)>6&&(i.go=
this.held=!0,this.hush(),this.go(async()=>{this.air=!0,this.on="",this.hopped="",this.gone=!1,this.sink=0,this.side=0,this.size=this.flat=1,this.root.classList.add("pxm-held"),this.
loop(this.pick("drag")),i.shake=new Dh(this),this.shake=i.shake,await Cw(this)},"held")),i.go&&(this.x=i.ox+n,this.y=i.oy+r,i.shake?.move(s.clientX,s.clientY),i.path=[...i.path.filter(
c=>h-c[2]<90),[s.clientX,s.clientY,h]])};let o=()=>{let s=i;if(i=null,!s)return;if(a.touched=I(),!s.go){this.tap();return}let n=s.path[0],r=s.path[s.path.length-1],h=n&&r&&I()-r[2]<
60?(r[2]-n[2])/1e3:0,c=d=>h>.01?A((r[d]-n[d])/h,-Uw,Uw):0;this.held=!1,this.shake=null,s.shake?.calm(),this.root.classList.remove("pxm-held"),this.air=!1;let l=d=>this.y-this.pack.
body.h*this.cell-d.y,k=this.pack.hang&&a.standing(this).filter(d=>d.hang&&this.x>=d.x0&&this.x<=d.x1&&l(d)>-160&&l(d)<80).sort((d,w)=>Math.abs(l(d))-Math.abs(l(w)))[0],f=this.y,u=this.
x;this.go(async()=>{if(this.met=null,k)await this.jump(k,u);else{this.y=f;let w=a.behind(this.x,f);w&&(this.air=this.pulled=!0,await this.over(120,m=>{this.y=f-w*Q(m)}),this.pulled=
!1);let p=this.flies&&!s.shake?.dizzy&&this.pack.recalls;await this.fall(c(0),c(1),null,p&&Math.random()<p.odds?150+Math.random()*350:1/0)}await a.spots.catches(this)?.caught(this),
this.stay();let d=this.met;d?.play&&(this.scene=new me(this),this.scene.secret=d,await this.scene._(d.play(this.scene))),s.shake?.dizzy&&!k&&await s.shake.after(),await this.back()},
"drop")};t.onpointerup=o,t.onpointercancel=o,t.onkeydown=s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),a.menu(this,!0))},t.oncontextmenu=s=>{s.preventDefault(),a.menu(this)},
this.more.onclick=()=>a.menu(this)}tap(){let t=this.world;if(this.asking){t.answer();return}if(at(this.tapT),this.taps++,this.tapT=V(()=>{this.taps=0},900),t.count(this,"tap"),t.games.
has(this)||this.air||this.busy==="secret"||this.busy==="moment"||this.busy==="tap"&&this.taps<4)return;let a=this.asleep;a&&t.count(this,"wake"),!(this.taps>=4&&t.manners.dub(this))&&
this.go(async()=>{await this.act(a?"waking":this.taps>=4?"tickle":"tap"),await this.back()},"tap")}step(t,a,i){let o=this.looks?.();o&&(i=o);let s=this.world.company?.look(this,a),
n=i&&this.busy!=="mind"&&!this.asleep&&this.pack.gaze?.eyes?{lx:A((i.x-this.x)/160,-1.4,1.4)*(this.pack.turn==="flip"&&this.flip?-1:1),ly:A((i.y-this.y+this.pack.body.h*this.cell*.6)/
160,-1,1)}:void 0,r=this.swung(t,this.mirrored),h=this.watch(a,i);r!==this.flip&&(this.player.redraw=!0),this.flip=r,!this.part||this.part.open||this.busy!=="group"?this.late=0:t-(this.
late||=t)>9e3&&this.go(()=>this.back());let c=this.perch&&this.world.spots.under(this)?.def.floats?{shadow:!1}:null,l=this.player.step(t,{...n,gaze:h&&h.view(r),...s,...c,flip:r,room:this.
margins}),k=this.x+this.behind(t),f=!1;if(this.moves.length){let u=this.moves,d=this.run;this.moves=[];let w=[];for(let p of u){let m;if(p.fn){let y=Math.min(1,(t-p.t0)/Math.max(1,
p.ms));p.fn(y),m=y>=1}else p.tick?m=p.tick(a):l>0&&(m=p.frames(l),f=!0);m?p.ok():w.push(p)}d===this.run&&(this.moves=[...w,...this.moves]),f&&(this.trail=this.follow(t,k-this.x))}if(!this.
held&&!this.air){let u=this.world.surface(this.on);if(u){this.y=u.y-this.perch;let[d,w]=this.range(u);this.stood===u.key&&Math.abs(u.y-this.wasY)>70&&!this.gone&&!this.side&&!this.
world.still&&!u.hang?(this.y=this.wasY-this.perch,this.stood="",this.go(async()=>{u.y>this.y?await this.fall():(this.air=!0,await this.jump(u,this.x)),await this.back()},"drop")):this.
stood=u.key,this.wasY=u.y,!this.side&&!this.leaving&&(this.x<d||this.x>w)&&(u.cut&&!this.gone&&!this.world.still&&(this.x<u.x0-this.half||this.x>u.x1+this.half)?(this.stood="",this.
go(async()=>{await this.fall(0,-240,!1),await this.back()},"thrown")):this.x=A(this.x,d,w))}}this.shake?.step(),this.scene?.step(t),this.put(a)}follow(t,a){return!this.world.glides||
this.world.still||!a||Math.abs(a)>ag*this.cell?null:{off:a,since:t,ms:1e3/(this.pack.fps(this.player.id)*this.player.rate)}}behind(t){let a=this.trail;if(!a)return 0;let i=1-(t-a.since)/
a.ms;return i>0&&!this.held?a.off*Math.min(1,i):(this.trail=null,0)}watch(t,a){let{pack:i}=this;if(i.gaze===!1)return;let o=this.gaze||=new Yh(i.gaze),s=!this.held&&!this.air&&!this.
asleep&&!this.roof&&!this.gone&&!this.world.still&&Kw.some(h=>i.states[h]?.includes(this.player.id)),n=s&&this.looks?.();if(n)return o.rest=o.spent=0,o.step(t,{dx:A(n.x-this.x,-240,
240),dy:A(n.y-(this.y-i.body.h*this.cell*.75),-160,160)},1),o;if(s&&this.busy&&(o.k>.01||o.qk>.01))return o.step(t,null,1),o;if(!(!this.busy&&!this.scene&&!this.item&&!this.held&&!this.
air&&!this.asleep&&!this.roof&&!this.gone&&!this.side&&this.status==="idle"&&i.states.idle.includes(this.player.id)&&!this.world.still&&!this.world.calm())){o.stop();return}return o.
step(t,a&&{dx:a.x-this.x,dy:a.y-(this.y-i.body.h*this.cell*.75)},this.half/45),o}get margins(){if(this.roof)return;let t=this.cell,{x0:a,y0:i,x1:o}=this.view,s=Math.max(this.x-a,this.
half)/t,n=Math.max(o-this.x,this.half)/t;return[...this.mirrored?[n,s]:[s,n],(this.y-i)/t].map(Math.floor)}swung(t,a){let{pack:i}=this,o=this.player.id,s=this.turning;if(this.flip===
void 0||this.pack.turn!=="flip")return a;if(s?s.to!==a:this.flip!==a){if(!(!this.world.still&&!this.item&&!this.held&&!this.air&&!this.gone&&!this.roof&&!this.scene?.busy&&(i.moves.
walk.id===o||i.moves.run?.id===o||Kw.some(c=>i.states[c]?.includes(o)))))return this.turning=null,a;this.turning={to:a,since:s?t-Math.max(0,Fw-(t-s.since)):t,thin:1}}let n=this.turning;
if(!n)return a;let r=(t-n.since)/Fw;return r>=1?(this.turning=null,a):(n.thin=Math.round((.55+.45*Math.abs(2*r-1))*20)/20,r<.5?!n.to:n.to)}get mirrored(){return this.pack.turn==="f\
lip"&&this.dir*this.pack.faces<0}put(t){let a=this.pack,i=this.world,o=this.cell,s=this.roof,n=s?a.hang.feet:a.feet,r=this.flat??1,h=this.lane||0,c=this.busy==="over",l=i.mode()===
"peek"&&this.status!=="waiting"&&!this.held&&!this.air&&(s||!a.states.over)?.55:0;this.low=(this.low??l)+(l-(this.low??l))*Math.min(1,t*6),Math.abs(l-this.low)<.01&&(this.low=l);let k=Math.
max(Q(this.sink),this.low),f=k*(s?a.H-n.y:n.y)*o*(this.low===k&&k?a.body.h/n.y:1),u=this.flip,d=this.side,w=d&&(d>0?this.ground.x1:this.ground.x0),p=this.air&&!this.held&&!this.pulled?
i.behind(this.x,this.y):0,m=this.gone||i.mode()==="hidden",y=this.turning?this.turning.thin:1,g=this.lag=this.behind(i.last),b=this.x+g;t>0&&(this.going=Math.hypot(b-(this.was?.[0]??
b),this.y-(this.was?.[1]??this.y))/t),this.was=[b,this.y];let v=[this.close,zt(b),zt(this.y),o,this.high,m,u,f,p,s,d,w,r,h,this.row,c,y].join();if(v!==this.drawn){this.drawn=v,i.stirred=
I();let _=this.canvas.style,O=this.hit.style,x=a.body.w*o,j=c?a.body.h*o*.5:f,M=Math.max(0,this.high-j),C=s?this.y:this.y-M;this.root.style.visibility=m?"hidden":"",this.root.style.
zIndex=this.row||this.inFront||"",_.width=a.W*o+"px",_.height=a.H*o+"px",_.transform=`translate(${zt(b-n.x*o)}px,${zt(this.y-n.y*o+(s?-f:f)+h)}px)${u?` translateX(${2*n.x*o}px) sca\
leX(-1)`:""}${y===1?"":` translateX(${n.x*o}px) scaleX(${y}) translateX(${-n.x*o}px)`}${r===1?"":` translate(${n.x*o}px,${n.y*o}px) scale(${1+(1-r)*.45},${r}) translate(${-n.x*o}px\
,${-n.y*o}px)`}`,_.clipPath=s&&f>=1?`inset(${n.y*o+f}px -40px -40px)`:Gi({left:b-(u?a.W-n.x:n.x)*o,wide:a.W*o,side:d,edge:w,flip:u,low:f+p<1?0:Math.max(0,(a.H-n.y)*o+f+p)});let S=d<
0?Math.max(b-x/2,w):b-x/2,F=d>0?Math.min(b+x/2,w):b+x/2;O.width=Math.max(0,F-S)+"px",O.height=Math.max(14,M)+"px",O.transform=`translate(${zt(S)}px,${zt(C)}px)`,this.close&&this.dots(
j,h)}this.bubble&&this.silent?this.hush():this.bubble&&this.placeBubble()}get rim(){let{dress:t}=this.player,a=this.pack,i=this.roof&&!!a.hang;if(this.rims?.dress!==t||this.rims.roof!==
i){let o=new Array(a.W).fill(0),s=i?a.hang.feet:a.feet;for(let n of i?[a.hang.states.idle[0]]:[a.states.idle[0],a.moves.walk.id])for(let r=0;r<Math.min(a.total(n),96);r+=3)a.draw(n,
r,t).forEach((h,c)=>{if(!h)return;let l=c%a.W,k=(c-l)/a.W;o[l]=Math.max(o[l],i?k-s.y+1:s.y-k)});this.rims={dress:t,roof:i,far:o,x:s.x}}return this.rims}dots(t,a){let i=this.cell,{roof:o,
far:s,x:n}=this.rim,r=this.view,h=2*Math.round(7+1.75*i),c=h/2,l=h+8,k=this.mirrored?-1:1,f=_=>{let O=_*this.half*.85,x=0;for(let j=-c;j<=c;j++){let M=s[Math.floor(n+k*(O+j)/i)]||0;
x=Math.max(x,M*i+Math.sqrt(c*c-j*j))}return{side:_,x:this.x+O,up:x+2}},u=_=>_.x>r.x0+l/2&&_.x<r.x1-l/2,d=[-1,1].map(f),w=d.find(_=>_.side===this.dotted);if(!w||!u(w)){let _=this.pack.
turn==="flip"?-this.dir:d[0].up<d[1].up?-1:1;w=d.find(O=>O.side===_),u(w)||(w=d.find(u)||w),this.dotted=w.side}let p=this.more.style,[m,y]=[r.x0+l/2,Math.max(r.x0,r.x1-l)+l/2],g=A(
w.x,m,y),b=o?this.y+w.up-t:this.y-w.up+t+a,v=0;if(b<r.y0+l/2)for(b=r.y0+l/2;s.some((_,O)=>_&&Math.abs(k*(O-n)*i-(g+w.side*v-this.x))<c+2);)v+=i;p.setProperty("--dots",h+"px"),p.transform=
`translate(${zt(A(g+w.side*v,m,y)-l/2)}px,${zt(b-l/2)}px)`}leave(){if(this.world.still||this.world.mode()!=="off"||this.gone||this.dead||it.hidden)return this.remove();this.hush(),
this.status="idle",this.parting=!0,this.hit.style.pointerEvents="none",this.go(async()=>{await this.down();let{spots:t}=this.world,a=this.pack.spot&&t.of(this);a?.on&&a.key===this.
on?await a.takeApart(this):await t.out(this),this.has("goodbye")&&Math.random()<.5?await this.act("goodbye"):await this.exit(),this.remove()},"leave")}remove(){this.world.parting.delete(
this),this.dead=!0,this.run++,this.moves=[],this.scene?.close(!0),this.hush(),this.root.remove()}};var Qw=()=>({list:[],avoid:()=>[],fit(){},strip(){},tune:()=>!1,extend(){throw new Error("Not in Claude")},dress(){throw new Error("Not in Claude")}});var Xw=({chip:e,mix:t,note:a,TRI:i,DOWN:o,FADE:s,SWELL:n})=>{let r={C:0,D:2,E:4,F:5,G:7,A:9,B:11},h=f=>12*(+f.at(-1)+1)+r[f[0]]+(f[1]==="#"?1:f[1]==="b"?-1:0),c=(f,u,d)=>{let w=0;return f.
split(/\s+/).flatMap(p=>{let[m,y=1]=p.split(":"),g=y*u,b=w;return w+=g,m==="-"?[]:[e(b,g*(d.short||.95),a(h(m)),{env:o,...d})]})},l={k:f=>e(f,.11,[[0,170],[1,45]],{w:i,env:o,g:1.5}),
s:f=>e(f,.11,3400,{w:"noise",env:o,g:.6}),h:f=>e(f,.035,9e3,{w:"noise",env:o,g:.3})},k=(f,u,d,{drums:w="",lead2:p,loud:m=.65,echo:y,low:g={},...b}={})=>t([c(u,f,{duty:.25,vib:[6,.12],
...b}),p?c(p,f,{duty:.125,g:.45,...b}):[],d?c(d,f,{w:i,g:1.2,...g}):[],[...w].flatMap((v,_)=>l[v]?[l[v](_*f)]:[])],{loud:m,echo:y});return{"enter-cobble":()=>k(.1,"E3:2 E3 G3:2 A3:\
3 E3 G3 E4:5","E2:5 A2:4 E2:6",{duty:.5,drums:"k.ss.k.ss.k",loud:.7}),"enter-rollo":()=>k(.09,"E5 G5 B5 A5:2 F#5 G5 E6:2 - C#6 D6:5","E3:3 A3:3 E3:3 D3:6",{duty:.25,vib:[8,.5],drums:"\
h.kh.hk.h",loud:.6}),"enter-bruno":()=>k(.14,"C4:2 E4:2 G4:3 - F4 E4:4","C3:2 G3:2 C3:4 C3:5",{w:i,lead2:"-:9 C7 - C7:2",loud:.65}),"enter-gus":()=>k(.09,"G4 G4 - G4 - Bb4:2 A4 - G\
4 F#4 - C5:5","G2:3 D3:3 G2:3 D3:3 C3:5",{duty:.125,drums:"k.sk.sk.sk.k",loud:.7}),"enter-moby":()=>k(.16,"C3:2 G3:3 F3 E3:2 C4:5","C2:5 G2:3 C2:5",{w:i,vib:[4,.4],g:1.3,loud:.65,echo:[
.16,.3]}),"enter-brick":()=>k(.11,"C4 C4 - F4 - C4 - G4 F4 - F4:5","F2:3 C2:3 F2:4 F2:5",{duty:.5,drums:"kk.s.k.kk.s",loud:.65}),"enter-nimbo":()=>k(.08,"C5 E5 G5 B5 E6 B5 G5 B5 D6\
 F#6 A6:2 G6:6","C3:5 D3:5 G3:7",{duty:.125,loud:.55,echo:[.12,.35]}),"enter-nook":()=>k(.1,"E5 C5 - E5 C5 - G4 C5 E5 G5:2 F5 E5:4","C3:3 C3:3 E3:2 G2:4 C3:3",{duty:.25,drums:"k.kk\
.k.s.s.h",loud:.6}),"enter-noodle":()=>k(.1,"D5 F#5 A5 D6 - A5 B5:2 A5 F#5 E5:2 A5 D6:5","D3:4 G3:4 A2:3 D3:6",{w:i,lead2:"A4:4 D5:4 C#5:3 F#5:6",drums:"k..hs..hk..s....",loud:.6,echo:[
.1,.35]}),spy:()=>k(.13,"E4 G4 -:2 Bb4 A4 -:2 E4 G4 -:2 C5:2 B4:2 Bb4 -:3 E5 -:3 E4:4","E2:2 E3:2 F2:2 F3:2 F#2:2 F#3:2 F2:2 F3:2 E2:2 E3:2 F2:2 F3:2 E2:4",{duty:.125,drums:"h.hhh.\
hhh.hhh.hhh.hhh.hh"}),march:()=>k(.12,"D4:3 D4 D4:2 F4:2 E4:3 C#4 D4:4 D4:3 F4 A4:2 G4:2 F4:2 E4:2 D4:6","D2:4 D2:4 A2:4 D2:4 Bb2:4 G2:4 A2:4 D2:6",{duty:.5,drums:"k.ssk.k.k.ssk.k.\
k.ssk.k.k.ssk.k.",loud:.7}),royal:()=>k(.13,"D5:3 D5 D5:2 A4:2 D5:2 E5:2 F#5:4 E5:3 E5 E5:2 A4:2 E5:2 F#5:2 G5:4 F#5:3 G5 A5:4 D5:2 E5:2 F#5:4 E5:4 D5:8","D3:4 D3:4 D3:4 D3:4 A2:4 \
A2:4 A2:4 A2:4 D3:4 B2:4 G2:4 A2:4 D2:8",{duty:.5,lead2:"F#4:3 F#4 F#4:2 F#4:2 A4:2 A4:2 A4:4 C#5:3 C#5 C#5:2 A4:2 C#5:2 D5:2 E5:4 D5:3 E5 F#5:4 A4:2 C#5:2 D5:4 C#5:4 A4:8",drums:"\
k...s.ssk...s...k...s.ssk...s...k...s.ssk.s.s.s.k",loud:.6}),banquet:()=>k(.13,"A4:2 C5:2 D5:2 E5:3 F5 E5:2 D5:2 B4:2 G4:2 A4:3 B4 C5:2 A4:2 C5:2 D5:2 E5:3 F5 E5:2 D5:2 B4:2 G#4:2 \
A4:6","A2:4 E3:2 A2:4 E3:2 G2:4 D3:2 F2:4 C3:2 A2:4 E3:2 A2:4 E3:2 E2:4 E3:2 A2:6",{w:i,env:s,duty:.5,drums:"k..hk.k..hk.k..hk.k..hk.k..hk.k..hk.k..hk.k..hk.",loud:.6}),monster:()=>k(
.15,"C3:3 -  C3:3 - Eb3:2 D3:2 C#3:4 C3:3 - F#3:3 - F3:2 E3:2 C3:6","C2:4 C2:4 Eb2:4 C#2:4 C2:4 F#2:4 F2:4 C2:6",{duty:.5,drums:"k...k...k...k...k...k...k...k",loud:.75}),shanty:()=>k(
.11,"D5:2 A4 D5:2 E5 F5:2 E5 D5:3 C5:2 G4 C5:2 D5 E5:2 D5 C5:3 D5:2 A4 D5:2 E5 F5:2 G5 A5:3 G5:2 E5 C5:2 E5 D5:6","D3:3 A2:3 D3:3 A2:3 C3:3 G2:3 C3:3 G2:3 D3:3 A2:3 F3:3 D3:3 C3:3 \
A2:3 D3:6",{duty:.5,loud:.6}),banana:()=>k(.1,"G4 - C5 - E5 E5 - C5 D5 - B4 - G4:3 - G4 - B4 - D5 D5 - B4 C5 - E5 - G5:3 - G5 G5 - E5 F5 - D5 - C5 - E5 - C5:4","C3:3 C3 G2:2 C3:2 G\
2:3 G2 D3:2 G2:2 G2:3 G2 D3:2 G2:2 C3:3 C3 G2:2 C3:2 G2:3 G2 D3:2 G2:2 C3:3 C3 C3:4",{duty:.5,drums:"k.hsk.shk.hsk.shk.hsk.shk.hsk.shk.hsk.sh",loud:.6}),disco:()=>k(.12,"A4 - C5 D5\
 - E5 - D5 C5 - A4:2 -:4 A4 - C5 D5 - E5 - G5 A5:3 G5 E5:4 A5:4","A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2:4",{drums:"k.h.\
s.h.k.h.s.h.k.h.s.h.k.h.s.h.k",loud:.7}),groove:()=>k(.125,"E5:2 - D5 C5:2 D5 - C5:2 - A4 C5:2 - - E5:2 - G5 E5:2 D5 - D5:2 - C5 A4:2 - -","A2:2 - A2 A3:2 - A2 F2:2 - F2 F3:2 - F2 \
C3:2 - C3 C3:2 - C3 G2:2 - G2 G3:2 G2:2",{duty:.25,vib:[5,.08],short:.8,g:.5,low:{short:1},drums:"k.h.s.h.k.hks.h.k.h.s.h.k.hks.hh",loud:.5}),lofi:()=>k(.19,"E5:3 D5 B4:2 G4:2 A4:3\
 B4 G4:4 E5:3 D5 B4:2 D5:2 A4:6","C3:4 B2:4 A2:4 E2:4 C3:4 G2:4 D3:6",{w:i,drums:"k..hs..hk.khs..hk..hs..hk.khs",loud:.5,echo:[.19,.25]}),romance:()=>k(.24,"E5:3 F5 G5:2 C5:2 A5:3 \
G5 E5:4 D5:3 E5 F5:2 B4:2 C5:5","C3:4 E3:4 F3:4 C3:4 G2:4 G2:4 C3:5",{w:i,vib:[5,.35],loud:.6,echo:[.24,.3],low:{duty:.5,w:"pulse",g:.35}}),savanna:()=>k(.17,"G4:4 A4:2 C5:6 D5:2 C\
5:2 A4:4 G4:4 A4:2 C5:2 E5:4 D5:2 C5:6","C3:2 G3:2 C3:2 G3:2 F3:2 C4:2 F3:2 C4:2 F3:2 C4:2 C3:2 G3:2 F3:2 C4:2 G3:2 D4:2 C3:8",{duty:.5,drums:"k..k.hk..k.hk..k.hk..k.hk..k.hk..k.h",
loud:.6,echo:[.17,.2]}),montage:()=>k(.12,"E4 - E4 G4 - A4:3 E4 - E4 G4 - B4:3 E4 - E4 G4 - A4 - B4 D5:3 B4 A4:2 G4:2 E5:5","E2 E2 E2 E2 E2 E2 E2 E2 G2 G2 G2 G2 G2 G2 G2 G2 A2 A2 A\
2 A2 A2 A2 A2 A2 B2 B2 B2 B2 B2 B2 B2 B2 E2:5",{duty:.5,drums:"k.h.s.hkk.h.s.h.k.h.s.hkk.h.s.ssk",loud:.7}),temple:()=>k(.12,"A4:2 A4 C5:3 E5:2 D5:2 D5 F5:3 A5:2 G5:2 E5 C5:3 D5:2 \
E5:6","A2:3 A2:3 A2:2 D3:3 D3:3 D3:2 C3:3 C3:3 G2:2 A2:6",{drums:"k..k..s.k..k..s.k..k..s.k",loud:.7}),bossa:()=>k(.14,"E5:2 G5 - E5:3 D5 - C5:2 A4 C5:4 D5:2 F5 - D5:3 C5 - B4:2 G4\
 B4:4 C5:5","C3:3 G2 G2:2 C3:2 A2:3 E2 E2:2 A2:2 D3:3 A2 A2:2 D3:2 G2:3 D3 D3:2 G2:2 C3:5",{w:i,drums:"h.kh.hkhh.kh.hkhh.kh.hkhh.kh.hkh",loud:.5}),news:()=>k(.1,"G5 G5 G5 - C6:2 G5\
:2 A5 A5 A5 - D6:2 A5:2 B5 B5 C6 - D6 - E6:6","C3:4 C3:4 D3:4 D3:4 G2:3 G2:3 C3:6",{duty:.5,drums:"k.hhk.hhk.hhk.hhk.hk.k",loud:.6}),musicbox:()=>k(.2,"E6:2 G6 C6:2 G5 A5 B5 C6 D6:\
3 F6:2 D6 B5:2 G5 A5 B5 D6 C6:4","C4:3 E4:3 F4:3 G4:3 D4:3 G4:3 G4:3 C4:4",{w:i,env:s,vib:[0,0],loud:.5,echo:[.2,.3],low:{g:.6,env:s}}),toccata:()=>k(.11,"E5 D5 E5:5 - B4 C5 D5 C5 \
B4 A4:4 - G#4 A4 B4 C5 D5 E5 F5 E5:3 D5 C5 B4 A4:7","A2:8 E3:6 A2:6 E2:4 A2:4 E2:3 A2:7",{duty:.5,loud:.65,echo:[.11,.35],low:{duty:.25,w:"pulse",g:.6}}),opera:()=>k(.2,"C5:2 E5 G5\
:4 F5 E5 F5:2 A5:5 G5:2 F5 E5:2 D5:2 G5:2 C6:7","C3 E3 G3 C3 E3 G3 C3 E3 G3 F3 A3 C4 F3 A3 C4 F3 G2 B2 D3 C3 E3 G2 B2 D3 G2 C3:7",{duty:.125,vib:[6,.8],loud:.65,echo:[.2,.25]}),desert:()=>k(
.15,"E4:3 F4 G#4:2 A4:2 G#4:2 F4:2 E4:4 B4:2 C5 B4 A4 G#4 F4:2 G#4 F4 E4:6","E2:3 E3 E2:2 E3:2 E2:3 E3 E2:4 A2:3 A3 F2:2 F3:2 F2:2 E2:6",{drums:"k..hk.h.k..hk.h.k..hk.h.k",loud:.6,
vib:[6,.5]}),magicshow:()=>k(.12,"C5 - G4 - C5 - E5 - Eb5 - C5 - Eb5:3 - D5 - B4 - D5 - F5 - E5:2 G5:2 C6:5","C3:2 G2:2 C3:2 G2:2 Ab2:2 Eb3:2 Ab2:2 Eb3:2 G2:2 D3:2 G2:2 D3:2 C3:2 G\
2:2 C3:5",{duty:.5,drums:"k.s.k.s.k.s.k.s.k.s.k.s.ssssk",loud:.6}),chase:()=>k(.075,"E5 D#5 E5 B4 E5 D#5 E5 B4 G5 F#5 E5 D#5 E5:3 - A5 G#5 A5 E5 A5 G#5 A5 E5 C6 B5 A5 G5 F#5 - B5 -\
 E6:5","E3 - B2 - E3 - B2 - E3 - B2 - E3 - B2 - A2 - E3 - A2 - E3 - B2 - F#3 - B2 - B2 - E3:5",{duty:.125,drums:"k.s.k.s.k.s.k.s.k.s.k.s.k.s.ssssk",loud:.6}),arcade:()=>k(.09,"C5 E\
5 G5 E5 A5:2 G5:2 F5 A5 C6 A5 G5:4 D5 F5 A5 F5 B5:2 A5:2 G5 B5 D6 B5 C6:4 E6 C6 G5 E5 C6:5","C3:2 C4:2 C3:2 C4:2 F3:2 F4:2 C3:2 C4:2 D3:2 D4:2 G3:2 G4:2 G3:2 G4:2 C3:2 C4:2 C3:2 G3\
:2 C3:5",{duty:.5,loud:.55}),accordion:()=>k(.17,"E5:2 D#5 E5:3 C5:2 A4 E4:3 F4 A4 D5 C5:3 B4:2 G#4 A4:5","A2 E3 E3 A2 E3 E3 A2 E3 E3 A2 E3 E3 D3 A3 A3 D3 A3 A3 E3 B3 B3 A2:5",{duty:.5,
vib:[7,.5],lead2:"C5:2 C5 C5:3 A4:2 E4 C4:3 D4 F4 F4 F4:3 E4:2 E4 E4:5",loud:.55}),record:()=>k(.15,"G4:2 C5:2 E5:2 G5:4 E5:2 F5:2 D5:2 B4:2 A5:4 F5:2 E5:2 D5:2 B4:2 C5:4","C3:2 G3\
:2 G3:2 C3:2 G3:2 G3:2 G2:2 G3:2 G3:2 F2:2 A3:2 A3:2 G2:2 G3:2 G3:2 C3:4",{duty:.5,vib:[5,.2],drums:"h..h....h.h.....h...h..h......h.h",loud:.5,low:{g:.9}}),solo:()=>k(.08333333333333333,
"E4 G4 A4:2 - C5 D5:2 E5:3 G5 E5:2 D5 C5:2 A4 - C5 D5 C5 A4:2 G4:2 E4 G4 A4:4","A2:4 A2:4 C3:4 D3:4 F2:4 G2:4 A2:8",{duty:.5,vib:[6,.2],drums:"k.h.s.h.k.h.s.h.k.h.s.h.k.h.s.h.",loud:.6}),
dojo:()=>k(.17,"A4:2 C5 D5:3 E5:2 G5 E5:3 D5:2 C5 A4 G4 A4:8","A2:6 A2:6 D3:3 G2:2 A2:8",{duty:.125,vib:[5,.6],drums:"k.....k.....k..k.k",loud:.6,echo:[.17,.3]}),space:()=>k(.22,"B\
4:2 F#5:4 E5 D5 C#5:4 G#5:3 F#5 E5:6","B2:6 A2:6 E2:4 F#2:6",{w:i,vib:[7,.9],loud:.6,echo:[.22,.45]}),tiptoe:()=>k(.14,"C5 - Eb5 - D5 - B4 - C5 - G4 - Ab4 - G4 - C5 - Eb5 - F#5 - G\
5 - Ab5 - B4 - C5:3","C3 -:3 G2 -:3 C3 -:3 F2 - G2 - C3 -:3 Eb3 - D3 - Ab2 - G2 - C3:3",{duty:.125,short:.55,loud:.5}),choir:()=>k(.3,"G4:2 C5:2 E5:4 D5:2 F5:2 E5:5","C3:4 C3:4 G2:\
4 C3:5",{duty:.5,vib:[5,.25],env:n,lead2:"E4:2 G4:2 C5:4 B4:2 D5:2 C5:5",loud:.55,echo:[.15,.4]}),island:()=>k(.16,"G4 B4 D5 G5:2 F#5 E5:2 D5:4 - C5 E5 A5:2 G5 E5:2 D5:5","G2:2 D3 \
D3 G2:2 D3 D3 G2:2 D3 D3 C3:2 G3 G3 C3:2 G3 G3 G2:5",{w:i,loud:.55}),ragtime:()=>k(.1,"E5 F5 F#5 G5:2 C6 - G5 A5 G5 E5 C5:3 -:2 D5 E5 F5 A5:2 D6 - C6 B5 G5 A5 B5 C6:4","C3 G3 C3 G3\
 E3 G3 C3 G3 A2 E3 A2 E3 A2 E3 A2 E3 D3 A3 D3 A3 F3 A3 D3 A3 G2 G3 G2 G3 C3:4",{duty:.25,short:.8,loud:.6}),snowtune:()=>k(.15,"G5 E5 C5 E5 G5:2 A5 G5 F5 D5:3 F5 D5 B4 D5 F5:2 G5 F\
5 E5 C5:3 C6:4","C3:3 G2:3 F2:3 G2:3 G2:3 D3:3 C3:3 G2:3 C3:4",{w:i,env:s,loud:.5,echo:[.15,.25],drums:"h.hh.hh.hh.hh.hh.hh.hh.hh"}),showdown:()=>k(.16,"A4 -  E5:3 D5 C5 B4:5 G4 - \
D5:3 C5 B4 A4:7","A2:2 A2 A2 A2:2 A2 A2 E2:2 E2:2 G2:2 G2 G2 G2:2 G2 A2:7",{w:i,vib:[5,.5],loud:.65,echo:[.24,.45],drums:"k.hhk.hhk.hhk.hhk.hhk"})}};var Ra=44100,n1=Math.PI*2,Zw=(e,t,a)=>{if(!Array.isArray(e))return e;let i=0;for(;i<e.length-1&&e[i+1][0]<=t;)i++;let o=e[i],s=e[i+1];if(!s||t<=o[0])return o[1];let n=(t-o[0])/(s[0]-
o[0]);return a?o[1]*(s[1]/o[1])**n:o[1]+(s[1]-o[1])*n},sg=(e,t,a,i)=>Math.min(1,e/(a*Ra+1),(t-e)/(i*Ra+1)),Ph=1/60,$h=15,Rn=32,$c=e=>{let t=Array.from({length:Rn},(i,o)=>e(o/Rn)),a=Math.
max(...t.map(Math.abs));return t.map(i=>Math.round((i/a+1)/2*$h)/$h*2-1)},pt=$c(e=>1-4*Math.abs(e-.5)),Pc=(e,t,a=.6)=>{let i=Array.from({length:15},(o,s)=>t.reduce((n,[r,h,c])=>n+c/
(1+(((s+1)*e-r)/h)**2),.03)/(s+1)**a);return $c(o=>i.reduce((s,n,r)=>s+n*Math.sin(n1*(r+1)*o+r*r*.35),0))},Jw=(e,t)=>e<t?2*(e/t)-(e/t)**2-1:e>1-t?((e-1)/t)**2+2*(e-1)/t+1:0,ng=(e,t,a)=>{
let i=Math.floor(t*Rn);return a?e[i]+(e[(i+1)%Rn]-e[i])*(t*Rn-i)*a:e[i]};function G(e,t,a,{w:i="pulse",duty:o=.5,arp:s=[1],pace:n=1,vib:r=[0,0],env:h,g:c=1}={}){let l=Math.round(t*
Ra),k=new Float32Array(l),f=[o].flat(),u=Math.round(Ph*Ra),d=i==="noise"||i==="metal",w=0,p=32767,m=0,y=0,g=.5,b=0,v=0,_=0;for(let O=0;O<l;O++){if(O%u===0){let j=O/u,M=Math.min(1,O/
l);m=Zw(a,M,!0)*s[Math.floor(j/n)%s.length]*2**(r[1]*Math.sin(n1*r[0]*j*Ph)/12)/Ra,v=A((280-m*Ra)/100,0,1),g=f[Math.min(j,f.length-1)],b=Math.round(A(h?Zw(h,M):1,0,1)*$h)/$h}if(_+=
(b-_)*.02,w+=m,d)for(;w>=1;){w-=1;let j=(p^p>>1)&1;p=p>>1|j<<14,i==="metal"&&(p=p&-65|j<<6),y=p&1?1:-1}else w-=Math.floor(w);let x=d?y:i==="pulse"?(w<g?1:-1)+Jw(w,m)-Jw((w+1-g)%1,m)+
1-2*g:ng(i,w,v);k[O]=x*c*_*Math.min(1,(l-O)/90)}return{at:e,x:k}}var ke=(e,t,a={})=>{let i=e;return t.flatMap(([o,s])=>{let n=i;return i+=s*Ph,o==null?[]:[G(n,s*Ph,we(o),{env:Pt,...a})]})},
we=e=>440*2**((e-69)/12),Pt=[[0,1],[1,.35]],Ut=[[0,1],[1,0]],Vt=[[0,.2],[.4,1],[1,0]];function tt(e,{loud:t=1,echo:a}={}){e=[e].flat(3);let i=Math.max(...e.map(w=>Math.round(w.at*Ra)+
w.x.length)),o=a?Math.round(a[0]*Ra):0,s=new Float32Array(i+2*o);for(let{at:w,x:p}of e)for(let m=0,y=Math.round(w*Ra);m<p.length;m++)s[y+m]+=p[m];for(let w=o;o&&w<s.length;w++)s[w]+=
s[w-o]*a[1];let n=Ra/20,r=new Float32Array(s.length),h=0,c=0,l=0,k=0,f=1e-6,u=1e-6;for(let w=0;w<s.length;w++){let p=c;h+=(s[w]-h)*.68,c=h-l+.995*c,l=h,s[w]=c,r[w]=3*(c-.86*p)**2,k+=
r[w]-(w>=n?r[w-n]:0),f=Math.max(f,k/n),u=Math.max(u,Math.abs(c))}let d=Math.min(.1*t/Math.sqrt(f),1.5/u);for(let w=0;w<s.length;w++)s[w]=Math.tanh(s[w]*d*1.1)*.82*sg(w,s.length,0,.01);
return s}var rg=e=>[[0,.25],[Math.min(.3,.06/e),1],[Math.max(.5,1-.12/e),.8],[1,0]],Bn={sung:rg,chip:G,tune:ke,mix:tt,throat:Pc,table:$c,note:we,TRI:pt,DOWN:Pt,FADE:Ut,SWELL:Vt},r1={
...Xw(Bn),scratch:()=>tt([G(0,.14,[[0,900],[1,4200]],{w:"metal",env:Vt}),G(.13,.2,[[0,3800],[1,420]],{w:"metal",env:Vt,g:1.2}),G(.05,.28,[[0,240],[.3,760],[1,90]],{duty:.25,env:Pt,
g:.6})],{loud:.7}),feedback:()=>tt([G(0,.32,[[0,1250],[.7,1720],[1,1650]],{w:pt,vib:[9,.3],env:[[0,0],[.45,1],[.7,.8],[1,0]]})],{loud:.4}),micdrop:()=>tt([G(0,.13,[[0,260],[1,60]],
{w:pt,env:Pt,g:1.8}),G(0,.06,2600,{w:"noise",env:Pt,g:.7}),G(.5,.08,[[0,230],[1,80]],{w:pt,env:Pt,g:.9}),G(.81,.06,[[0,210],[1,90]],{w:pt,env:Pt,g:.5})],{loud:.8,echo:[.13,.2]}),referee:()=>tt(
[[0,.09],[.13,.34]].map(([e,t])=>[G(e,t,[[0,2450],[.15,2900],[1,2800]],{w:pt,vib:[27,1.1],env:[[0,.3],[.1,1],[.85,.8],[1,0]]}),G(e,t,6200,{w:"noise",env:Vt,g:.14})]),{loud:.62,echo:[
.09,.15]}),twang:()=>tt([G(0,.03,7e3,{w:"metal",env:Pt,g:.8}),G(.01,.42,[[0,1180],[.12,760],[1,590]],{w:pt,vib:[19,1.5],env:Pt,g:1.2}),G(.01,.2,[[0,2360],[1,1300]],{duty:.25,vib:[19,
1.5],env:Ut,g:.35}),G(.05,.16,[[0,2200],[.5,7600],[1,3400]],{w:"noise",env:Vt,g:.35})],{loud:.65}),rolling:()=>tt([[0,.07,.145,.225,.315,.415,.525,.65].map((e,t)=>[G(e,.045,[[0,(t%
2?390:440)-12*t],[1,210]],{w:pt,env:Pt}),G(e,.03,3200-150*t,{w:"noise",env:Ut,g:.25})]),[.8,.9,.98,1.04,1.085,1.12].map((e,t)=>G(e,.04,[[0,t%2?620:540],[1,300]],{w:pt,env:Pt,g:.9-.12*
t}))],{loud:.55}),cricket:()=>tt([0,.62].map(e=>[0,.05,.1].map(t=>G(e+t,.035,[[0,4100],[1,4350]],{w:pt,env:Vt}))),{loud:.42}),sting:()=>tt([G(0,.34,[[0,150],[.15,82],[1,52]],{w:pt,
env:Pt,g:1.5}),G(0,.16,[[0,620],[.3,430],[1,330]],{w:pt,env:Pt,g:.7}),G(0,.07,[[0,2400],[1,700]],{w:"noise",env:Ut,g:.8})],{loud:.9}),magic:()=>tt([G(0,.2,[[0,260],[1,1560]],{duty:.25,
env:Vt,g:.7}),G(.17,.12,[[0,8e3],[1,2600]],{w:"noise",env:Ut,g:.5}),[84,91,88,96].map((e,t)=>G(.18+t*.055,.15,we(e),{w:pt,env:Ut}))],{loud:.6,echo:[.09,.22]}),drumroll:()=>tt([Array.
from({length:26},(e,t)=>G(t*.045,.05,2300+t%2*500,{w:"noise",env:Pt,g:.25+t*.022})),Array.from({length:13},(e,t)=>G(t*.09,.06,[[0,210],[1,150]],{w:pt,env:Pt,g:.3+t*.03}))],{loud:.6}),
yellowcard:()=>tt([G(0,.09,we(67),{duty:.25,env:Pt}),G(.11,.34,we(63),{duty:.25,vib:[6,.25],env:Pt}),G(.11,.3,we(48),{w:pt,env:Pt})],{loud:.6}),redcard:()=>tt([[[60,63,66],0,.16],[
[59,62,65],.2,.16],[[54,57,60],.4,.75]].map(([e,t,a])=>e.map(i=>G(t,a,we(i),{duty:.25,vib:a>.3?[5,.3]:[0,0],env:Pt,g:.6}))).concat([G(.4,.5,[[0,120],[1,40]],{w:pt,env:Pt,g:1.8}),G(
.4,.4,5e3,{w:"noise",env:Ut,g:.4})]),{loud:.75}),boo:()=>tt([0,1,2,3,4,5].map(e=>G(e*.05,1-e*.03,[[0,150+e*17],[.25,172+e*19],[1,118+e*14]],{w:Pc(160+e*17,[[330,130,1],[780,240,.4]],
.6),vib:[4+e*.6,.35],env:Vt,g:.6})),{loud:.65,echo:[.07,.25]}),tada:()=>tt([[60,64,67,72].map(e=>G(0,.1,we(e),{duty:.25,env:Pt})),[65,69,72,77].map(e=>G(.14,.6,we(e),{duty:.25,vib:[
6,.2],env:Pt})),G(.14,.5,9e3,{w:"noise",env:Ut,g:.5})],{loud:.75}),powerdown:()=>tt([G(0,1.3,[[0,520],[.25,430],[1,38]],{duty:.25,env:[[0,1],[.7,.8],[1,0]]}),G(.05,1.2,[[0,262],[1,
30]],{w:pt,vib:[5,.8],env:Pt})],{loud:.7}),startup:()=>tt([ke(0,[[60,6],[67,6],[72,6],[76,6],[79,30]],{w:pt,env:Ut}),G(.4,.7,we(84),{duty:.125,env:Ut,g:.4}),G(.4,.7,we(88),{duty:.125,
env:Ut,g:.4})],{loud:.7,echo:[.14,.3]}),snooze:()=>tt([G(0,.42,[[0,88],[.6,112],[1,96]],{w:pt,arp:[1,1.3],pace:2,env:Vt,g:1.4}),G(.02,.4,[[0,900],[1,1500]],{w:"noise",env:Vt,g:.3})],
{loud:.6}),crowd:()=>tt([G(0,1.7,[[0,1500],[.2,3600],[.6,3e3],[1,1400]],{w:"noise",env:Vt,g:.9}),[0,1,2,3,4,5].map(e=>G(.05+e*.07,1.2-e*.08,[[0,330+47*e],[.3,520+61*e],[1,430+40*e]],
{duty:.25,vib:[7+e,.7],env:Vt,g:.3})),[.2,.55,.95].map(e=>G(e,.16,[[0,1500],[1,2300]],{w:pt,env:Vt,g:.5}))],{loud:.7}),groan:()=>tt([G(0,1.1,[[0,1700],[1,600]],{w:"noise",env:Vt,g:.5}),
[0,1,2,3,4].map(e=>G(e*.03,1.1,[[0,300+36*e],[.25,290+34*e],[1,170+22*e]],{duty:.25,vib:[5+e,.4],env:Vt,g:.45}))],{loud:.65}),coin:()=>tt([ke(0,[[81,5],[88,18]],{env:Ut,duty:.5})],
{loud:.7}),snailbell:()=>tt([[0,91],[.16,95],[.34,98]].map(([e,t])=>[G(e,.4,we(t),{w:pt,env:Ut}),G(e,.14,we(t+12),{duty:.25,env:Ut,g:.25})]),{loud:.5,echo:[.15,.22]}),bundle:()=>tt(
[G(0,.2,[[0,150],[1,48]],{w:pt,g:1.7,env:Pt}),G(0,.13,[[0,1500],[1,380]],{w:"noise",env:Ut,g:.9}),G(.11,.06,1900,{w:"noise",env:Vt,g:.3}),G(.17,.05,[[0,210],[1,120]],{w:pt,env:Pt,g:.7})],
{loud:.8}),strain:()=>tt([[0,.09],[.1,.08],[.19,.07],[.27,.1]].map(([e,t],a)=>[G(e,t,[[0,230+45*a],[1,300+60*a]],{duty:.125,arp:[1,0],env:Vt,g:.8}),G(e,t,2600+500*a,{w:"noise",env:Vt,
g:.3})]),{loud:.42}),unknot:()=>tt([G(0,.03,7600,{w:"noise"}),G(.01,.13,[[0,1250],[1,300]],{duty:.5,env:Ut,g:.8}),G(.03,.26,[[0,1600],[.4,6800],[1,2400]],{w:"noise",env:Vt,g:.6}),G(
.02,.16,[[0,260],[1,520]],{w:pt,env:Pt})],{loud:.75}),unfold:()=>tt([G(0,.2,[[0,1300],[.5,3600],[1,1500]],{w:"noise",env:Vt}),G(.15,.09,[[0,900],[1,420]],{w:"noise",env:Ut,g:.8}),G(
.15,.08,[[0,130],[1,70]],{w:pt,env:Pt,g:.8})],{loud:.5}),dressed:()=>tt([G(0,.09,[[0,1800],[1,4200]],{w:"noise",env:Vt,g:.7}),G(.07,.07,[[0,260],[1,170]],{w:pt,env:Pt,g:1.2}),ke(.11,
[[83,4],[90,12]],{w:pt,env:Ut})],{loud:.6}),find1:()=>tt([ke(0,[[79,5],[84,14]],{w:pt,env:Ut,g:1.1})],{loud:.6,echo:[.12,.2]}),find2:()=>tt([ke(0,[[76,5],[79,5],[84,18]],{w:pt,env:Ut,
g:1.1}),G(.17,.25,we(91),{duty:.25,env:Ut,g:.3})],{loud:.62,echo:[.12,.22]}),find3:()=>tt([ke(0,[[72,5],[76,5],[79,5],[84,8],[88,22]],{duty:.25}),ke(0,[[60,15],[67,30]],{w:pt,g:1.1}),
[96,100,103].map((e,t)=>G(.42+t*.07,.16,we(e),{w:pt,env:Ut,g:.5}))],{loud:.68,echo:[.13,.25]}),find4:()=>tt([ke(0,[[67,5],[72,5],[76,5],[79,8],[76,5],[79,5],[84,32]],{duty:.25,vib:[
6,.15]}),ke(0,[[55,15],[60,18],[64,32]],{w:pt,g:1.2}),[76,79].map(e=>G(.55,.55,we(e),{duty:.125,env:Ut,g:.4})),[96,100,103,108].map((e,t)=>G(.62+t*.07,.18,we(e),{w:pt,env:Ut,g:.5}))],
{loud:.74,echo:[.14,.28]}),find5:()=>tt([G(0,.3,[[0,3200],[.2,8800],[1,3e3]],{w:"noise",env:Ut,g:.4}),G(0,.4,[[0,120],[1,48]],{w:pt,env:Pt,g:1.5}),ke(0,[[72,6],[null,1],[72,4],[72,
4],[79,15],[77,5],[76,5],[74,5],[84,46]],{duty:.25,vib:[6,.15]}),ke(0,[[60,15],[64,15],[65,8],[67,7],[72,46]],{w:pt,g:1.3}),[76,79].map(e=>G(.76,.75,we(e),{duty:.125,env:Ut,g:.45})),
[96,100,103,108,112,115].map((e,t)=>G(.84+t*.065,.2,we(e),{w:pt,env:Ut,g:.5}))],{loud:.82,echo:[.15,.3]}),hop:()=>tt([G(0,.17,[[0,210],[.3,260],[1,620]],{duty:.25,env:Pt})],{loud:.65}),
thump:()=>tt([G(0,.17,[[0,190],[1,45]],{w:pt,g:1.6,env:Pt}),G(0,.1,[[0,2400],[1,500]],{w:"noise",env:Ut})],{loud:.85}),knock:()=>tt([G(0,.06,[[0,420],[1,210]],{w:pt,g:1.5,env:Ut}),
G(0,.02,5200,{w:"metal",g:.5})],{loud:.75}),pop:()=>tt([G(0,.03,9e3,{w:"noise"}),G(.02,.09,[[0,900],[1,260]],{duty:.5,env:Ut,g:.7})],{loud:.75}),gulp:()=>tt([G(0,.1,[[0,300],[1,130]],
{w:pt}),G(.12,.1,[[0,150],[1,420]],{w:pt,env:Pt})],{loud:.75}),splash:()=>tt([G(0,.34,[[0,9e3],[.25,4200],[1,1300]],{w:"noise",env:Ut}),[0,1,2].map(e=>G(.1+e*.07,.05,[[0,500+170*e],
[1,1e3+260*e]],{w:pt,g:.7}))],{loud:.7}),flap:()=>tt([0,1,2].map(e=>G(e*.13,.09,[[0,900],[.5,2600],[1,1e3]],{w:"noise",env:Vt})),{loud:.5}),whoosh:()=>tt([G(0,.36,[[0,700],[.6,5200],
[1,1500]],{w:"noise",env:Vt})],{loud:.5}),tummy:()=>tt([[1,1],[4,.45]].map(([e,t])=>G(0,.7,[[0,70*e],[.25,104*e],[.5,66*e],[.75,116*e],[1,72*e]],{w:pt,arp:[1,1.19],pace:2,env:[[0,.5],
[.3,1],[.8,.9],[1,.1]],g:t})),{loud:.95}),levelup:()=>tt([ke(0,[[67,5],[71,5],[74,5],[79,5],[83,5],[86,22]],{duty:.25}),ke(0,[[55,15],[62,10],[67,22]],{w:pt,g:1.2})],{loud:.85}),fanfare:()=>tt(
[ke(0,[[72,6],[null,1],[72,4],[null,1],[72,4],[76,9],[79,24]],{duty:.25}),ke(0,[[60,7],[null,9],[64,9],[60,24]],{w:pt,g:1.2})],{loud:.8}),step:()=>tt([G(0,.04,[[0,300],[1,140]],{w:pt,
env:Pt}),G(0,.03,[[0,900],[1,600]],{w:pt,env:Ut,g:.5})],{loud:.5}),patter:()=>tt([0,.09,.18,.27].flatMap((e,t)=>[G(e,.05,[[0,t%2?420:360],[1,150]],{w:pt,g:1.3,env:Pt}),G(e,.03,2600,
{w:"noise",g:.5,env:Ut})]),{loud:.6}),gallop:()=>tt([0,.1,.24].map((e,t)=>G(e,.09,[[0,t>1?230:190],[1,60]],{w:pt,g:t>1?1.6:1.2,env:Pt})).concat([0,.1,.24].map(e=>G(e,.05,[[0,760],[
1,480]],{w:pt,g:.7,env:Ut})),[0,.1,.24].map(e=>G(e,.03,2300,{w:"noise",g:.8,env:Ut}))),{loud:.7}),key:()=>tt([G(0,.02,5200,{w:"metal",env:Ut}),G(0,.03,[[0,900],[1,500]],{duty:.25,g:.3})],
{loud:.6}),keys:()=>tt([0,.09,.15,.26,.33].map((e,t)=>G(e,.02,4300+500*(t*3%4),{w:"metal",env:Ut})),{loud:.4}),scribble:()=>tt([0,.1,.2,.31].map((e,t)=>G(e,.07,t%2?[[0,5200],[1,8e3]]:
[[0,8e3],[1,5e3]],{w:"noise",env:Vt})),{loud:.42}),page:()=>tt([G(0,.16,[[0,3e3],[.6,9e3],[1,5e3]],{w:"noise",env:Vt}),G(.15,.03,2600,{w:"noise",env:Ut})],{loud:.55}),rustle:()=>tt(
[0,.07,.17,.25].map((e,t)=>G(e,.06,3200+1400*(t%3),{w:"noise",env:Vt})),{loud:.5}),snore:()=>tt([G(0,.75,[[0,700],[.7,1500],[1,900]],{w:"noise",env:Vt,g:.5}),G(0,.7,[[0,131],[.6,185],
[1,165]],{w:pt,env:Vt}),G(.85,.5,[[0,1500],[1,700]],{w:"noise",env:Vt,g:.4})],{loud:.45}),camera:()=>tt([G(0,.025,7e3,{w:"metal",env:Ut}),G(.07,.05,[[0,9e3],[1,3e3]],{w:"noise",env:Ut}),
G(.2,.22,[[0,1500],[1,4200]],{duty:.125,env:Ut,g:.35})],{loud:.7}),bell:()=>tt([G(0,.5,we(88),{w:pt,env:Ut}),G(0,.3,we(100),{duty:.25,env:Ut,g:.3})],{loud:.55,echo:[.16,.25]}),gong:()=>tt(
[G(0,1.1,[[0,224],[1,214]],{w:pt,vib:[5,.2],env:Ut,g:1.2}),G(0,.8,[[0,604],[1,590]],{w:pt,env:Ut,g:.35}),G(0,.12,900,{w:"metal",env:Pt,g:.4})],{loud:.7,echo:[.21,.3]}),twinkle:()=>tt(
[91,95,98,103].map((e,t)=>G(t*.07,.12,we(e),{duty:.5,env:Ut,g:.8})),{loud:.45,echo:[.13,.35]}),tick:()=>tt([G(0,.02,1800,{duty:.5}),G(.25,.02,1350,{duty:.5})],{loud:.35}),crackle:()=>tt(
[0,.06,.19,.24,.41,.52].map((e,t)=>G(e,.03,2400+1300*(t*2%5),{w:"noise",env:Ut,g:1-t%3*.25})),{loud:.4}),crumble:()=>tt([0,.05,.12,.2,.29,.4].flatMap((e,t)=>[G(e,.07,2200-t*260,{w:"\
noise",env:Ut}),G(e,.06,[[0,210-t*16],[1,90]],{w:pt,g:1.2})]),{loud:.8}),crack:()=>tt([0,.05].map((e,t)=>G(e,.05,8e3-t*3500,{w:"noise",env:Pt})).concat(G(.01,.05,[[0,500],[1,180]],
{w:pt})),{loud:.7}),boom:()=>tt([G(0,.9,[[0,5e3],[.15,1300],[1,200]],{w:"noise",env:Ut,g:1.2}),G(0,.5,[[0,130],[1,32]],{w:pt,g:1.6,env:Pt})],{loud:1}),clink:()=>tt([G(0,.13,2350,{duty:.5,
env:Ut}),G(.03,.16,3130,{duty:.25,env:Ut,g:.6})],{loud:.5}),clang:()=>tt([G(0,.35,1500,{w:"metal",env:Ut}),G(0,.3,[[0,740],[1,730]],{duty:.125,env:Ut,g:.8})],{loud:.7,echo:[.12,.2]}),
drip:()=>tt([G(0,.07,[[0,620],[1,1500]],{w:pt,env:Pt})],{loud:.45,echo:[.15,.3]}),bubbles:()=>tt([0,.09,.21,.29].map((e,t)=>G(e,.06,[[0,380+130*(t*3%4)],[1,900+200*(t*3%4)]],{w:pt,
env:Pt})),{loud:.5}),waves:()=>tt([G(0,1.2,[[0,1400],[.45,5200],[1,1100]],{w:"noise",env:Vt})],{loud:.4}),wind:()=>tt([G(0,1.1,[[0,900],[.3,2300],[.6,1500],[.8,2600],[1,800]],{w:"n\
oise",env:Vt})],{loud:.4}),engine:()=>tt([...[0,.13,.25,.36,.47,.58].map((e,t)=>G(e,.09,[[0,1500-60*t],[1,700]],{w:"noise",env:Pt,g:.8})),...[0,.13,.25,.36,.47,.58].map(e=>G(e,.1,[
[0,210],[1,120]],{w:pt,env:Pt,g:1.2}))],{loud:.55}),whirr:()=>tt([G(0,.75,[[0,330],[.25,620],[.8,660],[1,390]],{w:pt,env:Vt}),G(0,.75,[[0,660],[.25,1240],[.8,1320],[1,780]],{w:pt,env:Vt,
g:.3}),G(0,.75,[[0,2200],[.3,4200],[1,2400]],{w:"noise",env:Vt,g:.3})],{loud:.36}),boing:()=>tt([G(0,.4,[[0,180],[.12,520],[.3,260],[.5,430],[.75,300],[1,360]],{duty:.25,env:Pt})],
{loud:.6}),whistle:()=>tt([G(0,.18,[[0,1100],[1,1900]],{w:pt}),G(.22,.32,[[0,1900],[.3,2100],[1,1250]],{w:pt,env:Pt})],{loud:.5}),slide:()=>tt([G(0,.6,[[0,1500],[1,240]],{w:pt,env:Pt})],
{loud:.55}),drum:()=>tt([0,.16,.24,.4].map((e,t)=>G(e,.1,[[0,t%3?260:170],[1,60]],{w:pt,g:1.4,env:Pt})).concat([.08,.32].map(e=>G(e,.04,9e3,{w:"noise",env:Ut,g:.5}))),{loud:.7}),saber:()=>tt(
[...[1,1.012].map(e=>G(0,.6,[[0,165*e],[.3,330*e],[.7,220*e],[1,233*e]],{w:pt,env:Vt})),G(0,.6,[[0,330],[.3,660],[.7,440],[1,466]],{duty:.5,env:Vt,g:.18}),G(0,.3,[[0,2e3],[1,7e3]],
{w:"noise",g:.2,env:Vt})],{loud:.55}),laser:()=>tt([G(0,.26,[[0,2600],[1,260]],{duty:.25,env:Pt})],{loud:.5}),creak:()=>tt([G(0,.6,[[0,430],[.35,700],[.55,590],[1,930]],{w:pt,vib:[
7,.5],env:Vt}),G(0,.6,[[0,860],[.35,1400],[.55,1180],[1,1860]],{w:pt,vib:[7,.5],env:Vt,g:.25}),G(0,.05,1900,{w:"noise",env:Pt,g:.35})],{loud:.34}),snow:()=>tt([0,.05,.1].map((e,t)=>G(
e,.07,1500+500*t,{w:"noise",env:Ut})),{loud:.45}),ice:()=>tt([G(0,.5,[[0,5e3],[.5,8500],[1,4e3]],{w:"noise",env:Vt,g:.6}),G(.05,.3,[[0,1900],[1,2300]],{duty:.125,env:Vt,g:.2})],{loud:.65}),
fire:()=>tt([G(0,.8,[[0,700],[.2,2400],[1,900]],{w:"noise",vib:[9,2],env:Ut})],{loud:.6}),splat:()=>tt([G(0,.14,[[0,2600],[1,500]],{w:"noise",env:Ut}),G(.02,.14,[[0,380],[1,90]],{w:pt,
env:Pt})],{loud:.7}),squeak:()=>tt([G(0,.09,[[0,1300],[1,2300]],{duty:.5}),G(.12,.09,[[0,2200],[1,1300]],{duty:.5,env:Pt})],{loud:.45}),ufo:()=>tt([G(0,1,[[0,620],[1,760]],{w:pt,vib:[
7,3.5],env:Vt})],{loud:.5,echo:[.17,.3]}),organ:()=>tt([[45,57,60,64],[44,56,59,64]].flatMap((e,t)=>e.map(a=>G(t*.4,t?.7:.38,we(a+12),{duty:.5,env:Pt,g:.6}))),{loud:.75,echo:[.18,.3]}),
suspense:()=>tt([ke(0,[[57,10],[60,10],[58,10],[63,26]],{w:pt,g:1.2}),ke(0,[[69,10],[72,10],[70,10],[75,26]],{duty:.5,g:.16})],{loud:.6,echo:[.2,.3]}),waltz:()=>tt([ke(0,[[76,12],[
79,6],[83,12],[81,6],[79,18]],{duty:.5}),ke(0,[[52,6],[64,6],[64,6],[50,6],[62,6],[62,24]],{w:pt})],{loud:.55}),riff:()=>tt([ke(0,[[64,6],[67,6],[null,3],[69,6],[67,3],[72,14]],{duty:.25}),
ke(0,[[40,9],[40,6],[45,9],[43,14]],{w:pt,g:1.4})],{loud:.6}),ditty:()=>tt([ke(0,[[72,9],[74,5],[76,9],[81,5],[79,14],[76,5],[77,9],[74,5],[72,9],[71,5],[72,30]],{w:pt,vib:[6,.25],
g:1.2}),ke(0,[48,60,53,57,55,59,48].map(e=>[e,14]),{duty:.125,g:.4})],{loud:.6}),funk:()=>tt([ke(0,[[41,7],[null,7],[41,4],[44,7],[46,7],[null,5],[41,5],[51,7],[48,7],[null,4],[46,
5],[41,24]],{w:pt,g:1.6}),...[0,.47,.93,1.4].map((e,t)=>t%2?G(e,.12,3200,{w:"noise",env:Pt,g:.7}):G(e,.12,[[0,180],[1,45]],{w:pt,env:Pt,g:1.6})),G(.7,.07,we(75),{duty:.25,arp:[1,1.2,
1.5]}),G(1.17,.07,we(75),{duty:.25,arp:[1,1.2,1.5]})],{loud:.75}),techno:()=>tt([...[0,1,2,3,4,5].map(e=>G(e*.44,.13,[[0,190],[1,42]],{w:pt,env:Pt,g:1.7})),...[0,1,2,3,4,5].map(e=>G(
e*.44+.22,.05,9e3,{w:"noise",env:Pt,g:.4})),...[57,57,60,57,64,57,62,60,57,57,60,57,67,64,62,60,57,57,60,57,64,69].map((e,t)=>G(t*.11,.09,we(e),{duty:.25,env:Pt,g:.7}))],{loud:.7}),
surfrock:()=>tt([ke(0,[[64,5],[64,5],[67,5],[67,5],[71,5],[71,5],[74,5],[74,5],[73,5],[73,5],[69,5],[69,5],[71,28]],{duty:.125,vib:[9,.3]}),ke(0,[[40,10],[47,10],[43,10],[47,10],[45,
10],[45,10],[40,28]],{w:pt,g:1.4})],{loud:.65,echo:[.14,.3]}),moo:()=>tt([G(0,.9,[[0,196],[.2,247],[.7,233],[1,165]],{w:Pc(233,[[420,180,1],[900,260,.3]],.9),vib:[5,.25],env:Vt})],
{loud:.6}),baa:()=>tt([G(0,.6,[[0,360],[.2,420],[1,350]],{duty:.125,vib:[9,1.2],env:Pt})],{loud:.5}),lullaby:()=>tt([ke(0,[[79,12],[76,12],[74,12],[72,26]],{w:pt})],{loud:.45,echo:[
.2,.35]}),strings:()=>tt([G(0,.5,we(69),{duty:.5,vib:[6,.4],env:Vt}),G(.42,.5,we(68),{duty:.5,vib:[6,.4],env:Vt}),G(.84,.9,we(64),{duty:.5,vib:[6,.4],env:Vt})],{loud:.5,echo:[.17,.25]}),
heroic:()=>tt([ke(0,[[67,8],[64,5],[69,8],[71,5],[76,33]],{duty:.25}),ke(0,[[48,16],[55,13],[60,30]],{w:pt,g:1.2})],{loud:.7,echo:[.15,.2]}),west:()=>tt([ke(0,[[76,10],[83,5],[81,5],
[78,10],[71,26]],{w:pt,vib:[6,.3]})],{loud:.55,echo:[.24,.45]}),bleeps:()=>tt([ke(0,[[72,4],[79,4],[76,4],[84,8]],{duty:.5})],{loud:.45}),lose:()=>tt([ke(0,[[71,7],[67,7],[64,7],[59,
20]],{duty:.5})],{loud:.55}),aww:()=>tt([ke(0,[[62,14],[61,14],[60,14]],{duty:.25,vib:[5,.2]}),G(.7,.7,[[0,we(59)],[1,we(56)]],{duty:.25,vib:[7,.8],env:Pt})],{loud:.55}),woof:()=>tt(
[0,.2].flatMap(e=>[G(e,.13,[[0,190],[.25,340],[1,120]],{duty:.25,arp:[1,1.06],env:Pt}),G(e,.09,[[0,1500],[1,600]],{w:"noise",env:Ut,g:.6})]),{loud:.65}),yip:()=>tt([G(0,.11,[[0,620],
[.4,1500],[1,900]],{duty:.5,env:Pt}),G(.1,.12,[[0,900],[.3,1250],[1,700]],{duty:.25,env:Pt,g:.5})],{loud:.55}),pant:()=>tt([G(0,.12,[[0,1100],[1,2100]],{w:"noise",env:Vt})],{loud:.28}),
slurp:()=>tt([G(0,.4,[[0,900],[.8,3800],[1,5200]],{w:"noise",arp:[1,.6],env:Vt}),G(.04,.4,[[0,190],[.7,420],[1,900]],{w:pt,vib:[22,2],env:Vt,g:.9})],{loud:.5}),sniff:()=>tt([0,.16].
map(e=>G(e,.1,[[0,2600],[1,5600]],{w:"noise",env:Vt})),{loud:.36}),whine:()=>tt([G(0,.42,[[0,620],[.3,940],[.6,860],[1,540]],{w:pt,vib:[9,.35],env:Vt}),G(0,.42,[[0,1240],[.3,1880],
[.6,1720],[1,1080]],{duty:.25,vib:[9,.35],env:Vt,g:.16})],{loud:.55}),huh:()=>tt([G(0,.26,[[0,430],[.4,460],[1,860]],{w:pt,env:Vt}),G(0,.26,[[0,860],[.4,920],[1,1720]],{duty:.25,env:Vt,
g:.16})],{loud:.55}),paws:()=>tt([0,.04,.16,.2].map((e,t)=>[G(e,.08,[[0,t>1?175:150],[1,52]],{w:pt,env:Pt,g:t>1?1:1.3}),G(e,.035,[[0,1300],[1,500]],{w:"noise",env:Ut,g:.3})]),{loud:.6}),
snap:()=>tt([G(0,.03,4200,{w:"noise",env:Ut,g:.6}),G(.015,.07,[[0,760],[1,150]],{w:pt,env:Pt,g:1.5})],{loud:.7}),clatter:()=>tt([[0,1],[.13,.6],[.21,.35]].map(([e,t],a)=>[G(e,.07,[
[0,520-60*a],[1,240]],{w:pt,env:Ut,g:1.4*t}),G(e,.02,3800,{w:"metal",g:.35*t})]).concat([[G(.01,.2,2350,{duty:.25,env:Ut,g:.3})]]),{loud:.65}),scrape:()=>tt([G(0,.4,[[0,900],[.5,1500],
[1,800]],{w:"metal",arp:[1,.8],env:Vt})],{loud:.4}),buzz:()=>tt([G(0,.5,[[0,370],[.5,440],[1,350]],{w:pt,vib:[7,.6],env:Vt}),G(.03,.44,[[0,745],[.5,884],[1,704]],{w:pt,vib:[7,.6],env:Vt,
g:.25})],{loud:.36}),horn:()=>tt([G(0,.16,392,{duty:.25}),G(0,.16,494,{duty:.25}),G(.22,.3,392,{duty:.25,env:Pt}),G(.22,.3,494,{duty:.25,env:Pt})],{loud:.65})},qw=12,hg=1500,lg=6e4,
cg=4,Dc=4,t1=[.6,.4,.25,.12],e1=[1,.8,.6,.45,.35],kg=[1,.75,.55,.4],fg=15e3,dg=["groove"],a1=2.4,ug=.8,i1=e=>ug*(A(e,0,Yr)/Yr)**1.6,h1=4,wg=e=>{let t=Math.abs(e);return t<=.6?e:Math.
sign(e)*(.6+.37*Math.tanh((t-.6)/.37))},pg=Float32Array.from({length:8193},(e,t)=>wg((t/4096-1)*h1)),o1=(e,t)=>e[Math.min(t,e.length-1)],Hh=e=>!!(e.scene||e.cast||e.part),l1=(e,t)=>t===
"pace"||t===e.hang?.walk?.id||Object.values(e.moves||{}).some(a=>a.id===t);function yg(e,t,a,i,o=1/0){let s=e.sounds?.cues[t],n=s||e.sounds?.soft?.[t],r=s?2:4,h=e.sounds?.ends?.[t];
if(!n&&!h)return[];let c=e.intro(t),l=e.outro(t),k=e.total(t)-c-l,f=[],u=o-l,{bag:d}=e.sounds;for(let w=a;(h||d)&&w<=i;w++){let p;w<c?p=h?.first?h.first[w]:c>=qw&&d?.first?.[w]:w>=
u&&(p=h?.last?h.last[w-u]:l>=qw&&d?.last?.[o-w]),p&&f.push(p)}for(let w=Math.max(c,a);n&&w<=i&&w<u;w++){let p=Math.floor((w-c)/k),m=n[(w-c)%k],y=l1(e,t)&&e.sounds.calls?.includes(m);
m&&(e.anims[t].once?!p:y||p<cg||p%r===0)&&f.push(m)}return f}var s1={giggle:[[0,.08,0],[.11,.08,4],[.22,.08,0],[.33,.08,5],[.44,.14,2]],squeak:[[0,.06,7],[.07,.12,14]]},mg=({sing:e=kn,
tone:t=60}={},a)=>s1[a]&&(i=>i.mix(s1[a].flatMap(([o,s,n])=>[e(i,t+n,s)].flat(3).map(r=>({...r,at:r.at+o}))))),_s=({id:e,sounds:t})=>t?.key||e,Gc=new Map,gg=e=>{let{id:t,sounds:a}=e,
i=_s(e);return Gc.has(i)||Gc.set(i,()=>O0(tt(v0(Bn,a?.plays||t,!1,a?.sing||kn),{loud:.7}),Ra)),Gc.get(i)},bg=(e,t)=>(t==="part"&&e.id?gg(e):0)||e.sounds?.make?.[t]||e.id&&mg(e.sounds,
t)||r1[t],Hc=(e=0)=>new Promise(t=>V(t,e)),Ws=class{constructor(t,{Context:a=globalThis.AudioContext||globalThis.webkitAudioContext,time:i=()=>performance.now()}={}){Object.assign(
this,{world:t,Context:a,time:i,ready:new Map,last:new Map,muted:new Set,ways:new WeakMap,music:new WeakMap,out:null,tune:null}),this.voices=[],this.pressed=-1/0}get on(){return!!this.
Context&&this.world.settings.on!==!1&&this.world.settings.sound&&this.world.settings.volume>0}get may(){return this.free||=this.out?.state==="running",this.touched||!!globalThis.navigator?.
userActivation?.hasBeenActive||this.free}probe(){if(!(this.probed||this.may)&&(this.probed=!0,globalThis.navigator?.getAutoplayPolicy?.("audiocontext")!=="disallowed"))try{this.out||=
new this.Context}catch{this.Context=null}}touch(t){t?.isTrusted!==!1&&(this.touched=!0,t&&t.type!=="keydown"&&(this.pressed=this.time()),this.on&&this.wake())}get clicked(){return this.
time()-this.pressed<250}quiet(t){let{heard:a}=this.world;return this.world.calm(t?.answers)||it.hidden||!((a?a():it.hasFocus())||t?.answers)}frames(t,a,i){if(!this.on)return;let{player:o}=t,
s=this.tune;if(s?.pet===t&&(s.id!==o.id||this.quiet(t))&&this.end(.08),s?.pet===t&&(s.seen=this.time()),this.settle(t),this.resume(t),t.jumps===o.id||o.id===t.pack.moves?.sneak?.id&&
!Hh(t)&&!t.answers)return;let{pack:n}=t,r=n.total(o.id)-n.intro(o.id)-n.outro(o.id),h=n.anims[o.id].once?0:Math.max(0,Math.floor((i-n.intro(o.id))/r)),c=l1(n,o.id)&&this.under(t);for(let l of yg(
n,o.id,Math.max(a,i-4),i,o.on?1/0:o.length))this.cue(t,l,c&&n.sounds.calls?.includes(l)?this.calling(t):c||l==="step"?this.tread(t):t.answers||Hh(t)?1:o1(kg,h))}under(t){let a=this.
time(),i=this.ways.get(t);return(!i||a-i.t>fg)&&this.ways.set(t,i={n:0}),i.t=a,i}tread(t){let a=this.under(t).n++,i=t.answers?1:1+.25*Math.max(0,this.world.pets.length-1);return t.
answers||Hh(t)?o1(e1,a)/i:(a&&t.player.id===t.pack.moves?.run?.id?0:t1[a]||0)/i}calling(t){return(t.answers||Hh(t)?e1[1]:t1[0])/(t.answers?1:1+.25*Math.max(0,this.world.pets.length-
1))}settle(t){let{id:a}=t.player,i=this.packing(t);for(let o of this.voices)o.pet===t&&this.leave(o,o.id!==a?.35:i&&!o.packing?.8:1/0);i&&this.tune?.pet===t&&this.tune.id===a&&this.
leave(this.tune,.2)}packing({pack:t,player:{id:a,f:i,on:o,length:s=t.total(a)}}){let n=o?0:t.outro(a);return n>0&&i+1>=s-n}resume(t){let a=this.music.get(t);a&&(a.id!==t.player.id?
this.music.delete(t):!this.tune&&!this.song&&this.lasts(t)&&this.cue(t,a.name))}leave(t,a){t.left||!(t.over-t.c.currentTime>a)||(t.left=!0,t===this.tune&&(this.tune=null),this.fade(
t,.12))}obey(){let t=this.silent;this.silent=!this.on||!!this.world.calm(!0)||it.hidden,this.silent&&t===!1&&this.hush()}cut(t){for(let a of this.voices)a.scene===t&&this.leave(a,.2)}cue(t,a,i=1){
if(!this.on||this.sings(t)||!this.may||this.quiet(t))return;let{pack:o,player:s}=t,{soft:n}=o.sounds||{},r=t.answers,h=[...o.states.idle,...o.states.quiet||[]].includes(s.id),c=this.
ready.get(`${_s(o)} ${a}`)?.duration>a1;c&&this.world.hears&&dg.includes(a)||!r&&(h&&n?.[s.id]||!c&&this.voices.length>=Dc-1)||this.play(o,a,this.side(t),{loud:n?.[s.id]&&!r?.65:1,
ease:i,pet:t})&&this.speaks(t,a)}effect(t,{x:a,by:i,loud:o=.7,pitch:s,asked:n=i?.answers,scene:r}={}){let h=this.time(),c=i?`${i.pack.id} ${t}`:t;if(!this.on||!this.may||this.quiet(
{answers:n})||h-(this.last.get(c)??-1e9)<90||this.voices.length>=Dc&&!n)return;this.last.set(c,h),this.play(i?.pack||{id:""},t,i||a!==void 0?this.side({x:a??i.x}):0,{loud:o,pitch:s,
scene:r})&&i&&this.speaks(i,t)}speaks(t,a){let i=t.pack.sounds?.mouth?.[a];i&&(t.voice={at:performance.now(),beats:i},this.world.wake?.())}enter(t,a){this.end(),this.music=new WeakMap,
this.effect("scratch",{x:t.x,loud:.9,asked:a});let i=t.pack.sounds?.enters||`enter-${t.pack.id}`;V(()=>this.effect(r1[i]?i:"fanfare",{x:t.x,loud:.8,asked:a}),380)}small(t){let a=this.
time(),{pack:i}=t.pet,o=i.sounds?.little;if(!o||this.sings(t.pet)||!this.on||!this.may||this.quiet(t.pet))return;let s=Math.max(a,this.chatter||0);if(s-a>600)return;this.chatter=s+
150;let n=()=>this.on&&!this.quiet(t.pet)&&this.play(i,o,this.side(t),{pitch:.88+t.look%5*.09,loud:.8});s>a?V(n,s-a):n()}stage(t,a){let i=t.createGain(),o=()=>this.on&&!this.quiet(
{answers:!0})?i1(this.world.settings.volume)*a:0,s=rt(()=>{i.gain.setTargetAtTime(o(),t.currentTime,.08),this.ears()},200);return i.gain.value=o(),i.connect(this.desk(t)),at(this.nap),
{add:(h,{loud:c=1,side:l=0,loop:k=!1,at:f=0}={})=>{let u=t.createBufferSource(),d=t.createGain(),w=t.createStereoPanner?.();return Object.assign(u,{buffer:h,loop:k}),d.gain.value=c,
w&&(w.pan.value=l),u.connect(d),(w?d.connect(w):d).connect(i),u.start(f),Object.assign(u,{loud:d.gain})},end:()=>{ht(s),i.gain.setTargetAtTime(0,t.currentTime,.1),t===this.out&&this.
wake()}}}async clear(t,a){if(this.song?.stop(),!this.on||!this.may||!t.pets.size)return null;this.song=t,this.hush();let i=this.wake();i&&await a(i);for(let o=0;i&&i.state!=="runni\
ng"&&o<20;o++)await Hc(50);return this.song!==t?null:i&&i===this.out&&!this.world.gone?i:(this.song=null,null)}async sing(t){let a=R0(t.map(k=>k.pack.id),Object.fromEntries(t.map(k=>[
k.pack.id,k.pack.sounds?.tone]))),i={pets:new Set(t),stop(){}},o=[],s=await this.clear(i,async k=>{for(let f of t){let{notes:u,loud:d}=a.get(f.pack.id)||{notes:[]},w=f.pack.sounds?.
sing||kn;for(let{at:p,d:m,n:y}of u){let g=`${_s(f.pack)} sings ${y} ${m.toFixed(3)}`;this.ready.has(g)||(this.ready.set(g,this.buffer(k,tt(w(Bn,y,m),{loud:.8}))),await Hc()),o.push(
{at:p,buffer:this.ready.get(g),loud:d,side:this.side(f)})}}});if(!s)return{stop(){}};let{add:n,end:r}=this.stage(s,1/(1+.16*(a.size-1))),h=s.currentTime+.05,c=o.map(({at:k,buffer:f,
loud:u,side:d})=>n(f,{loud:u,side:d,at:h+k})),l=V(()=>i.stop(),Math.max(...o.map(k=>k.at+k.buffer.duration))*1e3+200);return i.stop=()=>{if(this.song===i){this.song=null,at(l),r();
for(let k of c)k.stop(s.currentTime+.6)}},i}async jam(t){let a={join(){},rest(){},again(){},stop(){}},i={...a,pets:new Set(t)},o=t.map(u=>u.pack.sounds?.plays||u.pack.id),s=o.indexOf(
Fd(o)),n=[],r=new Map,h=await this.clear(i,async u=>{i.pets.clear();for(let[d,w]of t.entries()){let{sounds:p}=w.pack,m=d===s,y=`${_s(w.pack)} in the band ${m}`;if(!this.ready.has(y)){
let g=tt(v0(Bn,o[d],m,p?.sing||kn),{loud:.8});this.ready.set(y,this.buffer(u,O0(g,Ra))),await Hc()}n.push(y),r.set(w,{x:this.ready.get(y),loud:zd(o[d],m,o.some(ah))})}});if(!h)return a;
let{add:c,end:l}=this.stage(h,1/(1+.14*(t.length-1))),k=()=>Math.max(f,h.currentTime),f;return i.again=()=>{if(this.song===i){f=h.currentTime+.05,i.pets.clear();for(let[u,d]of r)d.
play?.stop(f),d.play=c(d.x,{loud:0,side:this.side(u),loop:!0,at:f})}},i.again(),i.join=u=>{let d=r.get(u);!d||this.song!==i||i.pets.has(u)||(i.pets.add(u),d.play.loud.setTargetAtTime(
d.loud,f+Math.ceil((k()-f)/.5-.1)*.5,.004))},i.rest=u=>{i.pets.delete(u)&&r.get(u).play.loud.setTargetAtTime(0,h.currentTime,.02)},i.stop=()=>{if(this.song===i){this.song=null,l();
for(let{play:u}of r.values())u.stop(h.currentTime+.6);for(let u of n)this.ready.delete(u)}},i}score(t,{loud:a=.7,loop:i=!1,asked:o}={}){let s={stop(){},slow(){}};if(this.song||!this.
on||!this.may||this.quiet({answers:o}))return s;let n=this.samples({id:""},t),r=n&&this.wake();if(!r)return s;this.end(),this.music=new WeakMap;let{add:h,end:c}=this.stage(r,a),l=h(
n,{loop:i}),k={name:t},f=(u=!1)=>{k.over||(k.over=!0,this.tune===k&&(this.tune=null),c(),u&&l.loud.setTargetAtTime(0,r.currentTime,.006),l.stop(r.currentTime+(u?.05:.5)))};return k.
quit=f,l.onended=()=>f(),this.tune=k,{stop:f,slow:(u,d)=>l.playbackRate.setTargetAtTime(u,r.currentTime,d/3)}}sings(t){return!!(this.song?.pets.has(t)||this.muted.has(t)||t.hushed)}desk(t){
if(this.table?.c===t)return this.ears(),this.table.into;let a=t.createGain(),i=t.createWaveShaper?.();return i?(a.gain.value=1/h1,i.curve=pg,a.connect(i).connect(t.destination)):a.
connect(t.destination),this.table={c:t,into:a},this.ears(),a}ears(){let t=this.table?.into,a=this.world.settings.ears==="single"?1:2;!t||t.channelCount===a||(t.channelCount=a,t.channelCountMode=
"explicit")}side(t){let a=this.world.layer?.clientWidth;return a?A(t.x/a*2-1,-1,1)*.5:0}lasts(t){let a=t.player,i=a.length-(a.on?0:t.pack.outro(a.id))-a.f;return!t.gone&&!t.pack.anims[a.
id].once&&i/(t.pack.fps(a.id)*a.rate)>=1}goes({pet:t,id:a,seen:i}){return t?.player.id===a&&this.time()-i<=500&&this.lasts(t)}play(t,a,i=0,{pitch:o=1,loud:s=1,ease:n=1,pet:r,scene:h}={}){
if(!this.on)return 0;let c=this.samples(t,a),l=c?.duration>a1;l||(s*=n);let k=c&&s>0&&this.wake();if(!k)return 0;let f=this.tune;if(l&&this.song||l&&f&&(f.pet===r?f.name===a:!r?.answers))
return 0;if(l)this.end();else for(;this.voices.length>=Dc;)this.fade(this.voices.shift());if(k.state!=="running")for(let m of this.voices.splice(0))m.gain.disconnect?.();let u=k.createBufferSource(),
d=k.createGain(),w=k.createStereoPanner?.(),p={from:u,gain:d,c:k,packing:!!r&&this.packing(r)};return u.buffer=c,u.playbackRate.value=o*(l?1:.96+Math.random()*.08),d.gain.value=s*i1(
this.world.settings.volume)/(1+this.voices.length*.3),w&&(w.pan.value=i),u.connect(d),(w?d.connect(w):d).connect(this.desk(k)),l&&r&&this.music.set(r,{id:r.player.id,name:a}),l?this.
tune=Object.assign(p,{pet:r,name:a,id:r?.player.id,seen:this.time()}):this.voices.push(Object.assign(p,{pet:r,id:r?.player.id,scene:h})),u.onended=()=>{let m=this.tune===p;m&&(this.
tune=null),this.voices=this.voices.filter(y=>y!==p),m&&this.goes(p)&&this.cue(r,a)},p.over=k.currentTime+c.duration/u.playbackRate.value,u.start(),p.late=k.state!=="running"&&V(()=>k.
state!=="running"&&this.lost(k),hg),c.duration/u.playbackRate.value}wake(){if(!this.may)return null;let t=this.time(),a=this.out;if(a?.state==="running"&&this.seen&&t-this.seen.t>1e3&&
(a.currentTime<=this.seen.at?(this.lost(a),a=null):this.seen={t,at:a.currentTime}),!a)try{a=this.out=new this.Context}catch{return this.Context=null,null}return a.state!=="running"||
this.napping?(this.napping=!1,this.seen=null,a.resume().then(()=>a===this.out&&!this.napping&&(this.seen={t:this.time(),at:a.currentTime}),()=>{})):this.seen||={t,at:a.currentTime},
at(this.nap),this.nap=V(()=>{this.napping=!0,this.seen=null,a.suspend?.().catch(()=>{})},lg),a}lost(t){t===this.out&&(at(this.nap),this.voices=[],this.tune=this.out=this.seen=null,
this.napping=!1,t.close?.().catch(()=>{}))}fade({from:t,gain:a,c:i,late:o},s=.02){at(o),a.gain.setTargetAtTime(0,i.currentTime,s),t.stop(i.currentTime+6*s)}end(t){this.tune?.quit?this.
tune.quit():this.tune&&this.fade(this.tune,t),this.tune=null}hush(){this.end(),this.music=new WeakMap;for(let t of this.voices.splice(0))this.fade(t)}buffer(t,a){let i=t.createBuffer(
1,a.length,Ra);return i.copyToChannel(a,0),i}samples(t,a){let i=`${_s(t)} ${a}`,o=bg(t,a);if(!this.ready.has(i)&&o){let s=this.wake();if(!s)return null;let n=o(Bn),r=this.buffer(s,
n);this.ready.set(i,r)}return this.ready.get(i)}prepare(t,a){let{pack:i}=t;if(!this.on||this.quiet(t)||(this.probe(),!this.may))return;let{cues:o,soft:s,ends:n}=i.sounds||{},r=[o?.[a],
s?.[a],n?.[a]?.first,n?.[a]?.last].flatMap(k=>Object.values(k||{}));if(!r.length)return;this.wake();let h=[...new Set(r)].filter(k=>!this.ready.has(`${_s(i)} ${k}`));if(!h.length)return;
let c=(k=>V(k,30)),l=()=>{let k=h.shift();!k||!this.on||this.world.gone||(this.samples(i,k),h.length&&c(l,{timeout:200}))};c(l,{timeout:200})}sample(){at(this.soon),this.on&&(this.
touch(),this.soon=V(()=>{let t=Z(this.world.pets.filter(i=>i.pack.sounds)),a=t?.pack||this.world.packs.find(i=>i.sounds);!this.on||!a||this.world.calm(!0)||(this.hush(),this.play(a,
a.sounds.hello,t?this.side(t):0))},150))}hello(t){let a=t?.sounds?.hello;!a||!this.on||this.world.calm(!0)||it.hidden||(at(this.soon),this.touch(),!this.song&&(this.hush(),this.play(
t,a)))}close(){this.song?.stop(),at(this.nap),at(this.soon);for(let t of[...this.voices,...this.tune?[this.tune]:[]])at(t.late);this.hush(),this.out?.close?.().catch(()=>{}),this.out=
this.seen=null,this.napping=!1,this.ready.clear()}};var Lc={k:"#1b1524",w:"#ffffff",W:"#cdd5ea",h:"#969fbd",H:"#626a8c",j:"#3b3f5c",r:"#ee4f55",R:"#b02c46",q:"#ff9fb6",Q:"#dd6a90",o:"#ff9440",O:"#cc5e28",y:"#ffd552",Y:"#dc9a2a",c:"#\
fff3c8",n:"#5cc873",N:"#2f8a58",l:"#b8ec78",b:"#4fa2f3",B:"#2d66c0",a:"#aee6ff",v:"#a07cf4",V:"#6545b6",u:"#d9c6ff",m:"#b0703e",M:"#71422b",t:"#e8ba80",z:"#4a4558",Z:"#6b6678"},c1={
finds:"#7a4fc0",food:"#c4574a",play:"#2f8a86",work:"#3f5fa8",together:"#b0508a",grown:"#7a3550",cobble:"#5f468a",rollo:"#2f7a4c",bruno:"#8f5a36",gus:"#a04a60",moby:"#1f6d94",brick:"\
#7d5f43",nimbo:"#3f4c94",nook:"#55525e",noodle:"#3a5a66"},jn={shared:{"first-secret":"finds 111.2k29.k2yk28.k2yk24.4k4y4k19.k12yk19.k2yc6yYk21.kyc5yYk22.k6y2Yk22.k3y2Y2yYk21.k2yY4k\
2Yyk21.3k4.3k56.k4.k25.kqk2.kqk21.k.k3q2k3qk.k17.kqk5qk3qQkQk16.k11q3Qk16.k11w3Wk16.k11w3Wk17.k9q3Qk18.k12vk19.k6q4Qk21.k5q3Qk23.2k4q2k26.4k","half-secrets":"finds 140.5k25.2k5y2k2\
1.2k9y2k18.k4y3a6yk16.k3y7ab4yk15.k2y4a3k2ab3yk14.k3y3akq2Qka2b3yk13.k2y3ak2q3Qka2byYk12.k3y2ak3q4Qk2b3yk11.k3y2ak3w4Wk2b2yYk11.k3y2ak3w4Wk2b2yYk11.k3y2ak3q4Qk2b2yYk11.k3ybak3q4Qk2\
b2yYk12.k2y2bk7vk2byYk13.k3y2bk2q3Qk2b2yYk14.k3y2bkq2Qk2b2yYk15.k4y2b3k2b2y2Yk16.k11y2Ykmk16.2kyY5y2Y2kM2mk17.2ky4Y2k2.kM2mk18.5k5.kM2mk28.kM2mk28.kMmk29.2k","all-secrets":"finds *\
110.4k25.3k4m3k21.k10mk19.k12mk17.k4m6k4mk15.k4m3k2y3k4mk14.km4k4y2Y4kmk13.kmk3qky2c3Yk3bkmk12.2kqwqk2y2c4Yk3b2k12.2kq2wk2y2c4Yk3b2k12.2kq2wk4y4Yk4bk12.2kq2wk4y4Yk4bk12.2k3vk4y4Yk4\
lk12.20k11.k20ck10.k20ck11.k14t4mk12.k2tm3tm3tm3t4mk12.k13t5mk13.k3tm3tm3t5mk14.k12t4mk14.k2tm3tm3tmt4mk15.k10t4mk16.k10t4mk17.14k","fed-1":"food 173.4k9.t15.3k4tk23.k8tk5.t15.k10t\
k19.kt3c7tk18.kt5c7tk6.t9.k2t5c7t2k15.k2t5c4tzM3t3k12.k3t3c5t2M5tmk10.k6tzM11t2mk9.k6t2M11t2mk9.k17tzM2mk9.k17t2M2mk9.k3tzM7tzM4t3mk10.k2t2M7t2M4t2mk11.k16t3mk11.k6tzM8t3mk12.k5t2M\
7t3mk14.k11t4mk16.kt2m5t5mk18.kt10mk20.3k5m3k24.5k","fed-50":"food 110.4k26.2k4w2k23.k8wk21.k10wk18.3k10w3k15.k16w2k12.k19wk10.k17w2Wwk10.k15w5Wwk8.k16w6Wk9.k15w6Wk9.k6wW3wW2w7Wk11\
.k5wW3wW2w7Wk12.k4wW3wW2w5W2k14.2k2wW3wW2w3W2k17.k2wW3wW2w3Wk18.k9w3Wk18.k12qk18.k9r3Rk18.k9r3Rk18.k9r3Rk18.k9r3Rk19.12k",menu:"food 174.4k27.k3yYk26.k3yYk26.k3yYk24.2k4W2h2k21.k8W\
2hk19.k3w7W2hk17.kW3w8W2hk15.kW5w8W2hk14.kW5w8W2hk13.k2W5w8W3hk12.k2W5w9W2hk12.k3W3w10W2hk11.k4W3w10W3hk10.k20hk9.24k7.ky8c6y9Yk6.k15y9Yk6.k15y9Yk7.24k46.12W",things:"play 105.3k27\
.2k3r2k6.k17.k7rk4.kyk16.kr2q4rk3.k2yk15.k2r2q5r4k3y3k12.k8rk10yk11.k9rk2yc4yYk13.k7rk.k5yYk14.k7rk.k5yYk15.2k3r2k.k3y2Y2yYk16.kWk3.kyY4k2Yk16.kWk4.2k4.2k13.22k8.2k2ck16Mk2t2k5.k5c\
k15Mk4tk5.k4ck4t4c2t4mk5tk5.k5ck3t4c2t4mk4tk7.k4ck3t4c2t3mk5tk7.k2c2k4t4c2t4m2k2tk9.2k12t6m2k11.k12t6mk12.k12t6mk12.k12t6mk12.k12t6mk13.18k","tap-100":"play 118.2k28.2k2q2k15.y9.k6\
qk15.y6.2k5qwqk15.y5.k6qwQ2qk15.y3.k6qw4Qk18.k7qw4Qk9.y7.k7qw4Qqk10.2y4.k7qw5Qk13.y3.k6qw6Qk16.k6qw4Q3k17.3k4qw6Qk16.k6qw6Qk11.5y.k5qw6Qk18.k4qwq3Q2kQk18.kqk2qw6Qk20.k2qwq5Qk21.2kq\
w4Q2k22.khkq2Q2k4.y18.kh5k7.2y16.khk13.y14.khk6.y21.khk8.y19.khk9.y18.khk11.y18.k","play-10":"play 175.7k24.kn2w4rk21.2k2n2w5r2k18.kn2w2nw7rk17.k4wnw7rk16.kn4wnw8rk14.k3n2w3n9rk13.\
kw7n7r2wk13.k4w3n3w2r5wk13.k4w3b3wy6wk13.k7b3w5y2wk13.k8b9yk13.k8bw8yk10.2c2.k6b2w7yk8.3c5.k5b2w6yk17.k4b3w5yYk15.c2.2k2b3w4y2k15.c5.k5wyYk15.2c7.7k15.c38.c30.c30.c","wake-10":"pla\
y 110.4k22.4k.k4hk.4k15.k4y2k4h2k4yk13.ky2c3y2k2h2k6yk11.ky4c2y6k7yk10.k2y2cy2k6r2ky3Yyk10.k4yk10rk3Yyk11.k2yk4rw2hw4rk2Yk13.2k3r8w3r2k14.k3r4w2k4wrRrk14.k2r5w2k3wWwrRk13.k3r5w2k4w\
Wr2Rk12.k2r6w2k4w2W2Rk12.k2rh5w5kwWhWRk12.k2rh5w5kwWhWRk12.k2r12w3WRk12.k3r10w4WRk13.k2r9w5Wk14.k3rwW5w5WRk15.k3rw9WRk17.krR2rW2h4WRk17.khkr3R5WRkhk15.khk.2k6R2k.khk14.khk3.6k3.khk\
13.khk14.khk13.k16.k",wardrobe:"play *47.2k28.2k2W2k25.k2W2k2Wk25.2k2.kWk27.2k2Wk26.k2W2k27.4k25.3k4W3k20.2kakW4kWka2k17.k3ba6ka3Bk14.2k5b6a5B2k10.2k13b7B2k7.k15b9Bk5.k16b10Bk5.k15\
b9Bk6.k5ba9b9Bk7.k4ba9b8Bk8.k4ba9b8Bk9.k2bka9b4Bk2Bk11.3k10y4Y3k14.k10y4Yk16.k10y4Yk16.ka9b4Bk16.ka9b4Bk16.ka9b4Bk16.k10b4Bk17.14k",coins:"play 109.6k25.k6yk23.k8yk3.c17.k4c6yk.cwc\
15.ky2c4Y3y2Yk.c16.k2y2cy2Y4yYk17.k6y2Y4y2Yk16.k6y2Y4y2Yk16.k6y2Y4y2Yk17.k5y2Y3y2Yk18.k5y2Y2y3Yk19.k7y3Yk21.k8Yk23.k6Yk25.14k21.k4c6yk20.k10yk9.10k.k10Yk8.k4c6y2k4c6yk8.k10y2k10yk8\
.k10Y2k10Yk8.k4c6y2k4c6yk8.k10y2k10yk8.k10Y2k10Yk9.10k2.10k","crew-5":"work 207.2k28.2k2y2k25.k6yk20.4k8y4k15.k3nk2yk2yk2yk3bk13.k4nk2yk2yk2yk4bk11.k5nk2yk2yk2yk5bk10.k2nkn2k3y2R3y\
2kbk2bk10.k2nkn2k8y2kbk2bk10.k4n3k6y3k4bk10.k2n2k3rk4yk3v2k2bk10.knk6rk2yk6vkbk10.knk6rR2k7vkbk10.2k2rk2rkrR2k2vk2vkvV2k11.k2rk2rkrR2k2vk2vkvVk12.k7rR2k7vVk12.k7rR2k7vVk12.k7rR2k7v\
Vk12.k7rR2k7vVk12.k7rR2k7vVk13.8k2.8k","answers-100":"work 141.13k18.k13bk16.k15bk15.k12b3Bk15.k12b3Bk10.13k5b3Bk9.k13wk4b3Bk8.k15wk3b3Bk8.k15wk3b3Bk8.k10wn4wk3b3Bk8.k9wnN4wk3b3Bk8\
.k4wn3wnNn4wk3b3Bk8.k4wNnwnNn5wk3b3Bk8.k4wnNnNn6wk3b2Bk9.k5wnNn7wk3b2Bk9.k6wn8w2k2b2Bk9.k15wk.2k2Bk9.kw13Wwk3.kBk10.k13Wk5.k12.k5w7k19.k4wk26.k2w2k27.kwk30.k","days-7":"work 138.2k\
8.2k19.k2hk6.k2hk18.k2hk6.k2hk15.4k2h8k2h4k11.k3qk2hk6qk2hk3qk10.k3rk2hk6rk2hk3rk10.k3rk2hk6rk2hk3rk10.k4r2k8r2k4rk10.k20rk10.k18w2Wk10.k3w2rw2rw2rw2rwr2w2Wk10.k3w2rw2rw2rw2rwr2w2W\
k10.k18w2Wk10.k3w2rw2r8wnw2Wk10.k3w2rw2r7wnNw2Wk10.k14wnN2w2Wk10.k3w2r4wn3wnN3w2Wk10.k3w2r4wNnwnN4w2Wk10.k10wNnN5w2Wk10.k11wN6w2Wk10.k20Wk10.k20Wk11.20k",grown:"grown *138.12k16.4k\
9y3Y4k11.k3yky2c6y3Yk3yk10.k3yky2c6y3Yk3yk10.k3yky2c2y2w2y3Yk3yk10.k2y2ky2c6w3Y2k2yk10.k2y2ky2cy4wy3Y2k2yk10.k2y2ky2cyw2ywy3Y2k2yk10.k3yky2c6y3Yk3yk11.k2yky2c6y3Yk2yk12.k2yk9y3Yk2y\
k13.3k9y3Y3k17.k8y2Yk20.k8y2Yk21.3k4y3k24.k4yk26.k4yk23.12k19.k12mk18.k3M6y3Mk18.k3M6y3Mk18.k12Mk19.12k","party-5":"together 78.4k27.k4yk25.ky2c3yk24.ky2c3yk3.2l19.k6yk3.2l13.2q4.k\
6yk18.2q5.2k2y3k25.kv2k2Vk25.k4vVk21.a2.k5v2Vk.w21.k4vyVYk22.k2v3y4Yk4.2o15.k5y4Yk4.2o9.2a4.k5y4Yk15.2a3.k7y4Yk19.k7y2Y2Vk19.k6y2v2VRk4.q13.k4y3v2r4Rk.2q14.k2y2v5r4Rk12.y3.k2v8rV4R\
k12.2y.k11r4Rk15.k11r2R2Vk14.k11rv5Vk13.k8r4v5Vk14.17k",friend:"together 111.3k3.3k22.k3qk.k3qk20.k5qk5qk18.k2q2w9qk17.k2qw9qQk17.k12qQk17.k12qQk18.k10qQk13.3k3.3k7qQk13.k3rk.k3rk5\
qQk13.k5rk5rk3qQk13.k2r2w9rkqQk14.kr2w9rRkQk15.krw10rR2k16.k11r2Rk17.k11r2Rk18.k9r2Rk20.k7r2Rk22.k5r2Rk24.k3r2Rk26.kr2Rk28.kRk30.k",stage:"together 110.4k26.2k4W2k17.y5.kWw6Wk15.3y\
3.kW3wHWH3Wk15.y4.k8W2hk3.y16.kWHWHWHWH2hk2.3y15.k8W2hk3.y16.k2WHWHWH3hk20.k2Wh2W5hk20.2kW7h2k19.k2y2k4h2k2Yk18.k4y4k4Yk18.k8y4Yk19.12k22.k4h3Hk17.c5.k4h2Hk17.3c4.k4h2Hk5.c12.c5.k4\
h2Hk4.3c17.k4h2Hk5.c18.k4h2Hk25.k3h2Hk25.k3hHk26.k3hHk26.k3hHk27.4k",photo:"together 120.w29.w.w.w28.3w17.10k7w14.k7h3Hk.3w16.k7h3Hkw.w.w10.19kw2k9.k22hk8.k8h6k8hk8.k2H2r3Hk6WkH3yH\
2jk8.k6Hk2W2bB2hWk3yH2jk8.k5Hk2W2w3bB2hk3H2jk8.k5HkWb2w2kb2Bhk3H2jk8.k4Hk2W2b4k2B2hk2H2jk8.k4HkWh2b4k2B2hk2H2jk8.k4HkWhBb4k2B2hk2H2jk8.k5Hkh2Bb2k3Bhk3H2jk8.k5HkWh6B2hk3H2jk8.k6Hk3h\
2B3hk4H2jk8.k7jk6hk7jk8.k8j6k8jk8.k22jk9.22k",hidden:"together 142.4k26.2k4n2k23.k2nl5nk20.2k10n2k16.2k3nl4nl3n2Nk2q12.k14n2Nqy2q10.k15n2N4q10.k4nl9nl3N2qk9.k3nl15n3Nk8.k4n14kn3Nk8\
.k4n2k4w2k4w2kn3Nk9.k3n2k2w4k2w4kn2Nk9.k4n2k2w4k2w4k3Nk9.k3nl2k2w4k2w4k4Nk7.k2nl2n14k4Nk7.k17n7Nk6.k17n7Nk6.kN4nM11n7Nk7.k9NM5NM6Nk8.k7NM5NM8Nk9.k20Nk11.k17N2k13.17k",goals:"togeth\
er 172.8k22.2k2w5kw2k19.k5w3k4wk17.k6w2h6wk15.k7w2h7wk13.k8w2h8wk12.k8w2h8wk11.k8w4k5w2Wwk10.2k6w7k4wW2k10.2k2h2w10k2w2h2k10.3kw3h8k3hw3k10.2k5w8k4wW2k10.2k5w8k3w2W2k10.k6w8k3w3Wk1\
0.k6wh6kh2w4Wk11.k4wh8whw3Wk12.k4wh8wh4Wk13.k2wh8w2Wh2Wk15.4kW4w3W4k17.4k6W4k19.3kw5W3k22.8k",bowled:"together 115.4k23.y3.k3wWk22.y3.k3wWk16.y6.y.k4w2Wk16.y5.y.k4w2Wk17.y6.k4w2Wk1\
8.y6.k4rk26.k3wWk12.2y12.k5rk13.2y.5k3.k4w2Wk14.2k4bB2k.k4w3Wk12.k7b2Bk5w3Wk11.kb3ab2k2b2Bk4w4Wk10.kb3ab2kb2kBk4w4Wk9.k9b2k2Bk3w4Wk9.k6b2k3b2Bk3w4Wk9.k6b2k3b2Bk3w4Wk9.k10b3Bk2w5Wk9\
.kB9b3Bk2w4Wk11.kB7b3Bk3w4Wk11.k3B3b5Bk3w4Wk12.k9Bk4w4Wk13.2k5B2k.8k16.5k",won:"together 103.2k29.k2yk3.4k8.2k10.k4y4k3w2k3.3k2wk10.k2y5k4w4k5wk10.8k4w4k5wk10.kWhk4w4k4w6k10.kWhk4w\
4k4w6k10.kWhk4w4k4w6k10.kWhk4w4k4w6k10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWhk4w4k4w6k10.kWhk4w4k4w6k10.kWhk3w5k4w5k11.kWh4k4.2k3w3k13.kWhk9.3k16.kWhk28.kW\
hk28.kWhk28.kWhk28.kWhk28.kWhk28.kWhk29.2k",saves:"together 140.3k.3k24.kc2okc2ok23.kc2okc2o4k17.4kc2okc2ok3Ok15.kc2okc2okc2ok3Ok15.kc2okc2okc2ok3Ok15.kc2okc2okc2ok3Ok15.kc2okc2okc\
2ok3Ok.k13.kc2okc2okc2ok3O2ko2k11.kc2ok3ok3ok3O2k3ok10.k3o9c3Ok4ok10.k3o9c3Ok4ok10.k3o2c5o2c3O4ok11.k3o2c5o2c3O4ok11.k3o9c3O4ok11.k3o9c3O3ok12.k12o3O2ok13.k12o3Ook15.14kok16.k9b4Bk\
17.k13wk17.k9b4Bk17.k9b4Bk18.13k",band:"together 102.k18.k11.kck16.kck9.k3ck14.k3ck9.kctmk12.kmtck11.2ktmk10.kmt2k14.ktmk8.kmtk17.ktm8kmtk18.3k8W3k16.2k14W2k13.k3W12w3Wk11.k2W16w2W\
k10.k2W16w2Wk10.k3W14w3Wk10.kr4W10w4WRk10.kryr14WRyRk10.k2ry3r3Wy4Wr2Ry2Rk10.k2ry5ryry4r2Ry2Rk10.k3ry4ry2ry3rRy3Rk10.ky2ry3ry4ry2rRy2Ryk10.kry2ryry5ry2ry2RyRk10.k2ryryry6ryryRy2Rk1\
1.k2ryry8ryRy2Rk13.2kr3y6r3yR2k16.3kr6yr3k21.8k",tower:"together 47.k2n3k25.kW5nk24.kW4nk25.kW2n2k24.3kW4k23.k3yk2y2Yk22.k6y2Yk22.k2yk2yk2Yk22.k2yk2yk2Yk22.k6y2Yk21.2k6y2Y2k19.k2r8\
k2Rk18.k9r3Rk18.k3rk3rkr3Rk18.k3rk3rkr3Rk18.k9r3Rk18.k9r3Rk17.2k9r3R2k15.k2b12k2Bk14.k12b4Bk14.k4b2k4b2k4Bk14.k4b2k4b2k4Bk14.k4b2k4b2k4Bk14.k7b2k3b4Bk14.k12b4Bk14.k12b4Bk15.16k",heroes:"\
together 47.k30.kyk28.k3yk26.k5yk17.c8.k3yk23.2k2.kykyk4.k4.c11.2k2v2k.k.k3.2kV2k12.2k2vu3v2k3.2kv2u2V2k9.k2v2uv2u3v3kv2u3v3Vk7.kv2u5v2u3v2u5v4Vk6.k10v3u7v4Vk6.k5v4w6v4wv4Vk6.k4v6w\
5v5w4Vk7.k3v6w5v5w3Vk8.k4v4w6v4w4Vk8.k14v8Vk8.k11vk10Vk9.k8v4k8Vk11.2k5vk2.krk5V3k13.2k2vk3.k2r2kV2kR2rk14.2k4.k4rk4Rrk20.k5r4R2rk8.c11.k4r5Rrk20.k5r5Rk12.c7.k5r2k3Rrk19.k3r2k2.2k2\
Rk19.kr2k6.2k21.k",story:"together 198.4k12.4k11.k4w4k4.4k4wk9.2k8wk2.k8w2k7.kBk9w2kwW7wkBk6.kBk9wh3W7wkBk6.kBk2w2h5wh3Wwy5wkBk6.kBk4w3h2wh3Wwy5wkBk6.kBk9wh2W5y3wkBk6.kBk2w2h5wh3W3\
y4wkBk6.kBk4w3h2wh3Wywy4wkBk6.kBk9wh3W7wkBk6.kBk2w2h5wh3W7wkBk6.kBk4w3h2wh3W7wkBk6.kBk9wh3W7wkBk6.kBk9wh3W7wkBk6.kBk9wh3W7wkBk6.k2B4k5wh3W3w4k2Bk6.k6B4kwh2W4k6Bk6.k10B4k10Bk7.11k2B\
11k19.kBk30.k",campfire:"together 79.k30.krk29.krk28.k3rk3.o19.o3.k3rk26.k5rk25.k2ro2rk5.o19.k2r2o2r2k18.o4.kr3o4rk20.2k2r4o4rk18.krk2r4o4rk18.k4r2oy2o4rk16.k4r2o2y3o3rk16.k4r2o3y3\
o2rk15.k4r2o4y3o3rk14.k4r2o5y2o3rk15.k2r2o6y2o2rk15.2k3ro2y2c2y2o2r2k13.k2mk2ro2y2c2y2ork2mk11.k2M2k3ro5yo2r2k2Mk11.2k2Mk2r5o3rk2M2k12.k.16k.k11.ktk4m8M4mktk9.k3t4M8k4M3tk8.k3t4k8.\
4k3tk9.3k16.3k"},cobble:{movies:"cobble 119.3k25.4k2w2k20.4k4w4k16.4k3w2k3w5k11.5k3w5k2w6k8.8k3w4k3w6k7.k3w4k3w5k2w6k8.k2w5k3w4k2w4k12.kwy3k3w7k16.k3y2k2w4k20.k3y19k9.2kyk16j4k8.k1\
9j4k8.k19j4k8.k3j9h2j5y4k8.k14j5y4k8.k14j5y4k8.k3j6h5j5y4k8.k19j4k8.k19j4k8.24k8.24k8.24k9.22k","lava-10":"cobble 109.k30.krk29.k2rk25.y.kry2rk2.o23.kry2rk2.o22.kr3y2rk24.kr3y2rk21\
.15k16.k15yk15.k15y4k12.k3o2Zoyo2Z2o3zk3hk11.k3o2Zoyo2Z2o3zk3hk11.k3o2Zoyo2Z2o3z2k2hk11.k3o2Zoyo3Z4z2k2hk11.k2h3Zoyo3Z4z2k2hk11.k2h3Zoyo3Z4z2k2hk11.k2h3Z3o3Z4z2k2hk11.k2h9Z4z2k2hk1\
1.k2h9Z4zk3hk11.k2h9Z4zk3hk11.k2h9Z4z4k12.k2h9Z4zk15.k2h9Z4zk16.15k","marsh-5":"cobble 113.k9.k19.2kwk7.kmk17.k3wWk4.2kmkMk14.2k4w2Wk2.k2mkMk14.k7wWk.kmk2Mk14.k8w2WkmkM2k16.k3t4w3W\
kMk18.k4t4wWtWk20.k4t3w3tk21.ktMtw6tk20.k5tM3tk20.3k2tM4tk20.k2m2k5tk20.kmkM2k3t2k19.2km3kr2kt2k19.k2m2k4r3krk17.3k2Mk4rk3rk16.2kr3k3ro5rk17.k3rk3r2o5rk16.k6r3o5rk15.k7r6o2rk15.k3r\
10ork17.k2r3o3y3o2rk18.k2ro5y2ork20.kr2o3y2ork22.9k","pebble-5":"cobble 117.5w30.2w29.2w29.2w29.5w55.3w30.w30.3w55.7k22.3k5W2h3k17.2k11W2h2k14.k2W5w7W3hk12.k3W5w8W3hk11.k6W8h2W3hk1\
0.kh3W17hk9.k2hWhk3hk3hk3hk4hk9.k5h3k5h3k5hk10.k16hq2hk11.k2hq6hk8hHk12.k2H13h2Hk14.2k2H9h2H2k17.3k7H3k22.7k","cairn-3":"cobble 111.2k28.2k2W2k25.k6Wk24.k4w2Wk24.k6Wk24.k6hk24.2k4W\
kh2k21.k2W4kW3hk20.kh5W4hk20.k10hk20.k10Hk19.4k6h2k18.2k4h6kZ2k2n14.kZ9h4Znln14.k3Z5h5ZN2n15.k13ZNZk16.2k11z2k18.4k5Z5k16.2k4W5k5h2k13.k13W5hk11.k3h9W8hk10.k20hk11.k18Hk13.3k12h3k1\
7.12k",thrown:"cobble 90.3k23.6k3rk19.3k5r2o2rk11.u6.k6r4ork8.w9.k4r4oyo2rk17.k3r4o2y2o2rk15.2k3r3o4yo3rk14.k4r3o4y2o2rk14.k4r2o5y2o3rk13.k3r2o6y3o3rk12.7k6y2o3rk12.k5W2hk4y3o3rk11\
.k4Wo3Whk2y3o3rk11.k2Ww2Wo3W2hk3o4rk10.k2W3w2Wo3W2hko4rk11.k7Wyo2W2hk4rk11.kho5W3h2o3hk2rk12.khW2o2W5ho3hk2rk12.kh3Wy6ho3hkrk13.kh3Wo6ho3h2k15.kh2Wo9h2k6.w9.k2h2W2o7hk18.k5ho5hk20.\
k9hk6.u15.k7hk24.7k"},rollo:{hats:"rollo 101.22k9.k9ak2yk9qk8.k9ak2yk9qk8.k9bk2yk9Qk9.22k16.2kyk2Hky2k21.kr3y2k3yrk19.kqr8yrbk17.krqr8yr2bk15.krq2r8yr3bk14.krq2r8yr3bk13.krq3r8yr4b\
k12.k5r8yr4bk12.k4r10y4bk12.k4r10y4bk12.k4r10y4bk12.k4r10y4bk11.2k4r10y4b2k9.k22bk8.k22Bk8.k22Bk9.22k",hat:"rollo 84.k21.3k5.2kwk19.k3wk3.k3wk19.k3wk3.kwqwk3.y15.kw2qk3.k2qwk2.3y12\
.y.kw2qwk.kw2qwk3.y15.kw2qwk.kw2qwk15.y3.kw2qwk.kw2q2wk17.k2w3qk.k3q2wk17.k2w3qk.k3q2wk17.k2w3qwkw3q2wk14.22k9.k3H16k3Hk8.k3H16k3Hk9.3k2H11j6k12.k2H11j4k14.k13r3Rk14.k13r3Rk14.k13r\
3Rk14.k2H11j4k14.k2H11j4k14.k2H11j4k14.k2H11j4k14.k2H11j4k14.k2H11j4k15.16k","coffee-10":"rollo 107.w5.w25.w5.w24.w5.w26.w5.w25.w5.w25.w5.w24.w5.w53.16k15.kw14MWk14.kw14MW5k10.k12w\
4Wk4wk9.k12w4Wk4wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4Wk4wk9.k12w4Wk4wk9.k12w4W5k10.k12w4Wk14.k12w4Wk15.16k","fish-1":"r\
ollo 68.k30.kWk29.kWk29.kWk29.kWk29.kWk10.3k16.kWk7.3k3bk15.kWk6.k6bk15.kWk7.k6bk6.k7.kWk5.4k5bk5.kBk6.kWk3.2k6bB2b2k3.k2Bk6.kWk2.kb7aBa3bk.k3Bk6.kWk.k2b7aBa4bk4Bk6.kWk.kb3w4a2bB5b\
4Bk6.kW2k2b2kw6bB5b4Bk6.kW2k2b2kw6bB5b4Bk7.kWkbk9bB5b4Bk7.kW2kWk8aB5b4Bk8.k2W2k7aB4abk4Bk9.3k8aB4a2k4Bk12.k7aB3ak2.k3Bk13.k9ak4.k2Bk14.9k6.kBk30.k","fish-huff-5":"rollo 110.a30.a6.\
2r.2r19.a8.3r21.a6.2r.2r21.a89.2k17.k11.k2w3k.2k10.kwk9.k6wk2wk.2k5.k2wk8.k7wk2w2k2w3k.k3wk8.4k4wk2w2k2wk2w2k3wk7.kw3k4wk2w2k2wk2wk4wk6.k2w3k19wk6.k9w15Wk6.k9wk2W2k2Wk2Wk4Wk7.k8Wk2\
W2k2Wk2W2k3Wk8.k7Wk2W2k2W3k2.k2Wk9.k6Wk2Wk.2k5.k2Wk10.k3W2k.2k10.kWk11.3k16.k",colours:"rollo 204.8k22.2k8t2k18.2k5t2y5t2k15.k6tyw2y5tmk13.k7t4y6tmk12.kt3r4t2y4t3ntk11.ktrw3r8tnw3n\
mk10.kt5r8t5nmk9.k3t3r10t3n2tmk8.k21tmk8.k21tmk8.k3t2b15t2mk8.kmtbw2b14t2mk9.kt4b7t3k4tmk10.kmt3b2t2v2tk3.k2t2mk11.km4tvw2vtk3.kt2mk12.k2m3t4v2t3kt3mk13.k3mt4v4t4mk15.2k3m2v7m2k18.\
2k8m2k22.8k"},bruno:{"baths-10":"bruno 111.a24.3a3.3a22.aw3a3.a6.w2a14.5a3.3k4.3a15.3a2.2k3w2k2.3a15.3k.k7wk17.2k3wk9wk15.k15w5k11.k20wk9.k11w5a6wk8.k7w13a2wk8.k6w15awk8.2k7w2k3a2k\
3a3w2k8.kt2k3w2ktm3ktm6kmk8.k3t3k3tm4tm2t5mk8.k22Hk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk8.k22Hk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk9.22k","tea-10":"bru\
no 107.w9.w21.w4.w4.w20.w5.w3.w22.w3.w5.w21.w4.w4.w21.w4.w4.w20.w5.w3.w26.w21.22k9.k2w18l2wk8.k2w18l2wk8.k17w5Bk8.k17b5Bk8.k17b5Bk9.k2bwbw2bwbw2bwbwb4Bk10.k3bw4bw4bw2b4Bk11.k15b3Bk\
12.k15b3Bk13.k14b2Bk15.k13bBk17.2k10b2k19.k10Bk20.k10Bk20.k10Bk21.10k","pups-5":"bruno 109.6k24.2k6M2k21.k10Mk18.2k12M2k15.k5M6k5Mk14.k3M2k6.2k3Mk13.kM3k10.3kMk11.kMk2m3k6.3k2MkMk1\
0.kMk2m3t2k2.2k3m2MkMk10.kMk7t2k7mkMk10.kMkt2k2tkt2kmk2m2kmkMk9.kMk2t2k2tktk2mk2m2k2mkMk8.kMk4t2M2tk3m2M4mkMk9.2k8tk9m2k10.22k9.k22ck8.k18c4mk9.k17t4mk9.k2tm3tm3tm3tmt4mk10.k16t4mk\
10.k4tm3tm3tm3t4mk11.k15t4mk11.k2tm3tm3tm3t4mk12.k14t4mk13.18k","sit-5":"bruno 148.4k15.3k4.4k.k4Mk13.k3M4k4m3k3Mk13.k3Mk10mk2Mk13.k2Mk9t3mkMk14.2k11t3mk15.k12t3mMk13.k2m9t5m2Mk12.\
k16m2Mk11.k3m4k6m4k3Mk10.k3m4k6m4k3Mk10.k17m3Mk10.k7m6M4m3Mk10.k6m8M3m3Mk10.k2m2q2mM2k2M2kM2m2q2Mk10.k6mM2k2M2kM3m3Mk10.k6m8M3m3Mk10.k6m2M4k2M3m3Mk11.k5m8M3m2Mk12.k6m6M4m2Mk13.k15m\
Mk15.2k12m2k18.3k6m3k23.6k",thrown:"bruno 109.6k24.2k6W2k20.2k10W2k17.kW3k6B3kWk15.kWk3Mk4Bk3MkWk13.k2Wkw2M6k3MkhWk12.k2Wk3Mk4mk3Mk2hk11.k2W2B2k6t2m2k2B2hk10.k2W2Bk8t2mk2B2hk10.k2W\
Bk2m5t5mkB2hk9.k2W2Bkm3k4m3kmk2B2hk8.k2W2Bk12mk2B2hk8.k2W2Bk12mk2B2hk9.k2WBk3m6M3mkB2hk10.k2WBk3mMk2MkM3mkB2hk10.k2W2Bk2m6M2mk2B2hk11.kWh2Bkm6Mmk2B2hk12.k2Wh2Bk6mk2B3hk13.kW2h2B6k2\
B3hk15.kW3h6B4hk17.14k17.k14Wk16.k3h2rh2yh2n3hk16.k14hk17.14k",movies:"bruno 79.2k29.k2yk28.k2yk27.k4yk26.kyc2yk25.k2yc2yYk16.9kyc3yY9k7.k24yk7.k2y2c17yYk9.k2y16k2Yk11.k2yk2a3k2yk2\
a3k2Yk13.kyk2a3k2yk2a3kYk15.7k2y7k16.7k2y7k16.k12y2Yk15.k14y2Yk14.k6y4k4y2Yk14.k7y2Y5y2Yk13.k6y2Y2k2Y4y2Yk12.k4y2Y2k2.2k2Y2y2Yk12.k2y2Y2k6.2k4Yk13.4k10.4k",furs:"bruno 166.17k14.k1\
4w3Qk12.kh14w3Qhk11.kh14q3Qh3k9.kh14q3Qk3hk8.kh14q3Qh2khk8.kh17Qh2khk9.k17Qk.khk10.k2q2kq7k2q2k2.khk11.2q2.q2.5k2q5khk11.2q2.q.k5h2q6hk11.2q4.kh12k12.2q4.3k28.k2mMk27.k2mMk27.k2mMk\
27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk28.3k",hats:"bruno 110.4k27.k4yk25.k6yk23.k8yk22.k8bk20.2k10b2k17.k7y7Yk16.k7y7Yk17.14k21.2k4y2k22.2k3c5y2k19.ky4c5y2Yk18.ky\
4c5y2Yk17.k3y3c5y3Yk16.k3y2c6y3Yk15.k12r4Rk14.k12r4Rk10.26k5.k2y8c16yk4.k26yk4.k26yk4.k26Yk5.2k22Y2k8.22k"},gus:{"honk-25":"gus 92.y30.y45.7k6.4k14.k7wk.4k4ok12.k9wk9ok10.k5wk3wk9o\
Ok10.k4w2k2wk7o3Ok11.k4w2k2wk3o6Ok12.k9wk6O2k13.k9wk2O4k15.k7w2W2k3r6.3y9.k6wWk3o3k17.k5w2Wk6ok16.k5w2Wko2O4ok15.k5w2W2k4O3ok14.k5w2Wk.2k6Ok13.k5w2Wk3.2k3Ok14.k5w2Wk5.3k14.k5r4Rk9.\
y11.k5r4Rk10.y10.k5r4Rk11.y10.k5w2Wk23.k5w2Wk23.k5w2Wk24.7k","shoes-5":"gus 261.8k23.k8wk22.k8wrk21.k5R4rk21.k5R5rk20.k5R4rw2k19.k5R3rw3r2k17.k5R6r2wr3k14.k5R5rw4rwr2k12.k5R8r2wrw2\
rk11.k5R3r3yrw3r3wr2k9.k4R8y4r5wrk8.k4R9y3r7wk7.k4R10y2r7wk7.k5R11r7wk7.25k6.k24wk6.k24Wk6.k24Wk7.24k","eggs-5":"gus 78.k3.k26.kyk.kyk26.kykyk27.2kyk26.2k4y2k23.k8yk21.ky4c5yk19.k2\
y4c6yk18.k3y2c7yk18.k2ywk4ywk2yk18.k2y2k4y2k2yk18.k2y2k4o2k2yk18.k4yO2oO4yk18.k12yk16.k2.kyk5yk2yk2.k13.kwk2.kwk3ykw2k2.kwk12.kwk.k3wkyk2wWk.k2wk12.k2wk5wk4wWk2Wwk12.k13wq4Wk13.k12\
w4Wk14.k2w2q7w5Wk14.k10wq5Wk15.k9w5Wk17.k4wqw6Wk19.k6w4Wk21.3k4w3k25.4k","keys-5":"gus 78.4k26.2k4y2k23.k8yk21.ky2c7yk16.c3.ky3c6yk3.c15.k4y4k4yk18.k4yk2.k3yYk18.k4yk2.k3yYk18.k4y4\
k2y2Yk18.k10y2Yk19.k8y2Yk20.k7y3Yk17.c3.k5y3Yk3.c19.2k2yY4yk23.k2yY4yk23.k2yY4k24.k2yY3yk24.k2yY3yk22.10k20.2k10m2k16.2k2m10M2m2k13.k2m14M2mk11.k8Mt11Mk9.k4Mt10Mt6Mk7.k8Mt11Mt3Mk5.\
k26Mk5.26k",thrown:"gus 47.k30.krk22.k6.k2rk6.k13.kr2k3.k3rk4.2krk12.k3r2k.kry2rk.2k3rk12.k5rk2r2yr2k5rk13.k2ry4r2ky4ry2rk13.k2r2y3k2w3k3yrk13.2k2ryk8wk2yr2k8.4k4rk10wk4r4k3.k7rkwk\
wk4wkwkwk7rk3.k3r3yk2wk6wk2wky5rk5.k3ryk2wkwk4wkwkWwk3yrk6.k4rk12w2Wk2y2rk7.k3rk5w4k3w2Wky2rk9.k2rk4wk4ok2w2Wk2rk9.k3rk3wk6ok3Wk3rk7.k3r2yk3wk4Ok3Wk2y2rk7.k2r4yk3w4k3Wk3y3rk5.k8rk2\
w6Wk2r3y3rk3.k9ry2kw3W2k9rk4.4k5r3y4k2y3r3k4rk7.3kr4y3r3y2rk3.4k10.kr2y5r2y3rk17.kry4rk2ry3rk17.k4r2k.k5rk17.k3rk4.2k2rk18.kr2k7.krk19.k10.k",trouble:"gus 68.2k29.k2W2k9.3k15.kw3Wk\
7.k3w3k12.kw3Wk5.2k3w4Wk4.k6.kw4Wk3.k5w5Wk.4k5.kw4Wk2.k6w5W6k5.kw4Wk2.17k6.kw4Wk2.4kw4kw7k6.kw4Wk.5kw4kw6k7.kw4Wk.18k6.kw4Wk.3k10w5k6.kw4W3k2ok9wk.4k5.kw3kWk4ok4w5Wk3.k7.k2mMk5Ok4w\
4Wk12.k2mMk5Ok4w4Wk12.k2mMk2O3k5w3Wk13.k2mM3k2.k5w3Wk13.k2mMk4.k5w3Wk13.k2mMk4.k5w3Wk13.k2mMk4.k5w3Wk14.3k5.k5w3Wk22.k5w3Wk22.k5w3Wk22.k5w3Wk22.k5w3Wk23.8k",feathers:"gus 79.3k28.k\
2wWk26.k3w2Wk24.k2wh3Wk16.4k4.k2wh4Wk3.4k7.k3yYk2.k3wh4Wk2.k3bBk6.kycy2Y2k4wh5W2k3baBk6.k2ycyY2k4wh5W2k3baBk6.k2ycy2Yk4wh5Wk3ba2Bk6.k3yc2Yk4wh5Wk3ba2Bk6.k3ycyYk4wh5Wk2ba3Bk7.k3ycYk\
4wh5WkbBa2Bk8.k3ycYk4wh5Wkba3Bk9.k3yck4wh5WkBa2Bk11.k2ycYk3wh4WkBa2Bk12.k3ycYk2wh3WkbBa2Bk13.k2ycYk2wh3WkBa2Bk15.k2ycYkwh2WkbBaBk17.3kY6kB3k19.khk.khHk.khk21.kh2khH2khk22.kh2khH2kh\
k23.khkhHkhk24.khkhHkhk25.k2hHhk27.khHk29.2k",hats:"gus 141.6k22.4k2wk3w4k17.k5wkyk4w2Wk14.2k5wk3yk3w3W2k11.k7w2ky2k3w5Wk10.k6wkykykyk2w5Wk9.k8wk3yk3w6Wk8.k9wkyk4w6Wk8.k10wk5w6Wk8.\
k16w6Wk8.k16w6Wk9.kw18kWk11.k14w4Wk12.k14w4Wk12.k18Bk12.k18Bk12.k15w4k12.k14ykBbBk13.15kBbBk27.kBkbBk27.kBbBk27.kBbkBk26.kB2kBk27.k2.k"},moby:{"spout-25":"moby 105.k6.k23.kak4.kak2\
1.2k2a4k2a2k19.k2ak2a2w2ak2ak18.kak.ka2wak.2kak16.kak3.k2wk3.kak17.k4.k2wk4.k23.k2ak13.k9.a3.ak2ak4.a6.2kbk13.k2ak9.2k3bk13.k2ak8.k5bk12.8k5.k5bk10.2k8b2k2.k6bk8.2kb9a2b3k6bk7.k2b1\
1a9bk7.k23bk7.k3b2k17bk7.k4b2k16bk8.k22bk9.2kb2Wk8W5bkbk10.kW3k12W2b2k12.k16Wk15.2k12W2k18.2k8W2k22.8k","krill-10":"moby 110.5k17.2k6.2kQ3qQ2k14.k2rk3.2k2qQ3qQ2q2k13.2krk.k4qQ3qQ4q\
k13.kr2k5qQ2qQ4qQqk10.4kr2k4qQ2qQ3q2Qqk9.k4r2qk7qQ3q3Qqk9.4k7qk5qQq3Qk12.k4q3k.3kqQ2q3Qk13.3kqk5.k2q5Qk16.k7.k2q4Qk24.kq4Qk25.k5Qk12.22k9.k22wk9.k15w5bk10.k15a5bk10.k15a5bk11.kaB3a\
B3aB4a4bk12.k3aB3aB3aB2a4bk13.k13a3bk15.k12a2bk17.2k10a2k19.k10bk20.k10bk21.10k","bottles-5":"moby 78.5k26.k3m2Mk25.k3m2Mk25.k3m2Mk25.k3m2Mk25.7k18.w6.k5nk17.3w5.k5nk18.w5.k7nk22.2\
k8nk20.k8n3Nk19.knl6n3Nk19.knl4c3t2Nk19.knl4c3t2Nk19.knl2cmc3t2Nk19.knl4c3t2Nk19.knl2c2m3t2Nk19.knl4c3t2Nk19.knl2cmc3t2Nk19.knl4c3t2Nk15.a3.knl3cm3t2Nk3.a10.a.a2.knl4c3t2Nk2.a.a8.a\
3.a.knl4c3t2Nk.a3.a13.k8n3Nk19.k8n3Nk20.11k","clams-5":"moby 88.w20.6k4.3w16.3k2u2v2u3k2.w16.k5u2v5uk17.kv5u2v5uvk15.k2uv4u2v4uv2uk13.k3uv4u2v4uv3uk11.k5uv3u2v3uv5uk10.k5uv3u2v3uv5\
uk9.kuv4uv3u2v3uv4uvuk8.k2uv4uvu4kuv4uv2uk8.k3uv3uvk4wkv3uv3uk8.ku7k6w7kuk9.k6jk6wk6jk10.k6jk3w3Wk6jk10.kj5Qk2w4Wk5Qjk10.8k2w4W8k9.k8uk2w2Wk2u6vk8.k4uv4u4k3uvV4vk8.k4uv5uv5uvV4vk9.\
k4uv4uv5uV4vk11.k3uv4uv5uV3vk13.k3uv3uv4uV3vk15.2kuv3uv4uVv2k18.3k2uv3u3k23.6k",hats:"moby 174.4k27.k4yk26.ky2jyk25.ky4jyk24.ky4jyk23.ky6jyk17.3k2.ky5wjyk2.3k11.k3y2ky7wjy2k3yk10.k\
y2j3yw2kw2kwj3y2jyk9.ky6j3wk3w7jyk8.ky7j5w8jyk8.ky7jwjwjw8jyk8.ky6jw6jw6jyk7.ky5j2w8j2w5jyk6.ky4jw12jw4jyk6.k24jk6.k25jk4.k17y9Yk4.k17y9Yk5.26k",bath:"moby 169.6k25.k6yk23.k5c3yk21\
.ky5c4yk19.k4ywk5yk19.k4y2k6yk16.4k3y2k6yk15.k4ok10yk9.k5.k4ok9yk8.2kyk5.k3Ok9y3k5.k3yk6.4k12y5k4yk10.k19yk10.k10y2Y8yk9.k9y6Y6yk8.k9y8Y5yk8.k9y8Y5yk8.k10y7Y4yk9.k5y13Y3yk10.k2y16Y\
kyk11.k16Yk.k13.k14Yk14.3a3k3a3Y3a2k.2a10.2a3.3a3k3a2k.3a",thrown:"moby 142.u4.2k16.w12.6k2.w23.k5bk25.k5bk15.10k6b2k13.k3baba3bk5bk2yk11.k16bk3yk9.k2b2k13bk3yk8.k3b2k12bk5yk7.k16b\
k6yk7.3k4bW9bk4yYyk8.kW2k8W3bk5yYyk9.k11Wbk6y2Yk10.k9W2k7y2Yk11.10k7y3Yk11.w6.2k8y2Yk11.3w5k9y3Yk12.w14y3Yk14.k12y3Yk11.w4.k8y5Yk18.k3y8Yk20.2k3y4Y2k23.7k4.u",inside:"moby 139.4w3k\
2wk20.wk3wRkRk4wk17.2w2R2wkMk4w2Rw14.4w2RwRkMk2wk3R2w12.5w3RkWMk3wk2R4w9.6w2Rk2WMk3wk2R5w8.k6Rk3WMk3wWk5Rk8.k6Rk3WMk2w3Wk4Rk8.k5Rk4WMkw5Wk3Rk7.k5Rk5WMk6Wk4Rk6.k4Rk6WMk7Wk3Rk6.k5R6k\
M8k4Rk6.k3R8kM9k3Rk6.k2Rk18tk2Rk6.k3Rk16mk3Rk7.k3Rk15mk2Rk8.k3Rk14Mk3Rk8.k3Rqk12Mkq3Rk9.k2R2q12k2q2Rk11.kRq2w10Q2wqRk12.5w10Q5w13.4w10q4w15.3w10R3w18.w10kw",kinds:"moby 173.6k24.2k\
6r2k20.2k10r2k17.k5r4o5rk15.k3r10o3rk13.k3r4o4y4o3rk12.k2r3o8y3o2rk11.k2r3o3y4n3y3o2rk10.k2r2o2y8n2y2o2rk9.k2r2o2y3n4v3n2y2o2rk8.k2rko2y2nkv2k2vkn2y2okrk8.3ka2kn2ka2k.2ka2ky2ka2k8.\
k2ab2ak2ab2ak2ab2ak2abak7.ka5ba5ba5ba4bak6.k24bk6.k24bk7.k3b2a5b2a4b2a5bk7.k22Bk8.k22Bk8.k7Ba5Ba8Bk9.k20Bk11.2k16B2k14.2k12B2k18.12k"},brick:{"click-25":"brick 45.w3.w25.2k.w.w24.2\
k2ok6.2k18.k4ok3.3k2ok16.k5ok.wk6o2k13.k5ok2.w.k7ok11.k6ok2.w.k8ok9.k2o2t3ok2.w2.k8ok8.k2o2t3ok5.k6oOok8.k2o2t4ok4.k6o2Ok8.k2o2t4ok4.k5o3Ook6.k3o2t4ok3.k6o4Ok6.k3o2t5ok2.k6o4Ok6.k1\
0oM2k6o5Ok7.k10ok7o4Ok8.k17o5Ok9.k15o5Ok10.k14o6Ok11.k12o6Ok13.k10o6Ok15.2k6o6O2k18.2k2o6O2k22.k7Ok23.k7Mk23.k7Ok23.k7Ok23.k7Ok24.7k","lump-5":"brick 151.3k28.k3ok27.k3ok16.k9.k5ok\
9.o2.3ko3k7.k3ok12.k7ok5.tk3ok11.ko4t4ok.2ktk.3k11.ko6t4ok4ok4.o8.k3o4t11ok12.k19ok11.k16o2O2ok10.k4o2k3o2k4o4Ook11.k3o2k3o2k2o7Ok10.k11o2Oo6Ok10.k14o6Ok10.k14o5Ok11.k7o12Ok11.k4o1\
5Ok12.k2o15Ok14.ko14Ok16.ko12Ok18.3k7O3k22.7k","bricks-10":"brick 171.3k4.3k21.k3bk2.k2bBk20.k3b4k2bBk20.k9bBk20.12k19.k12yk18.k12yk18.k12Yk17.kq13k17.k13rk17.k13rk17.k13rk17.k13rk\
17.k13Rk13.5k13R6k7.k5q13k6qk6.k11rk12rk6.k11rk12rk6.k11rk12rk6.k11rk12rk6.k11Rk12Rk6.k11Rk12Rk7.11k.12k","cactus-5":"brick 78.4k27.k4qk26.kqy2qk26.k4qk25.kn4kNk23.k4ncn2Nk2.4k16.k\
nc4n2Nk.k4nk15.k6n2Nk.k2n2Nk9.4k2.k6n2Nk.knc2Nk8.k4nk.k4ncn2N3k2n2Nk8.k4nk.knc4n3N4n2Nk8.knc2nk.k6n3N4n2Nk8.k4n3k6n3N4n2Nk8.k11ncn3N4n2Nk8.k8nc4n2N7k9.k13n2Nk15.k8N5n2Nk16.19k15.k1\
6tk14.k16tk15.k10o4Ok16.k10o4Ok16.k10o4Ok16.k10o4Ok17.k8o4Ok18.k8o4Ok19.12k",hats:"brick 173.6k25.k2c2y2Yk24.k2c2y2Yk23.2k2c2y2Y2k21.k2y2c2y2Y2yk19.k3y2c2y2Y2yYk17.k2c2y2c2y2Y2y2Yk\
15.ky2c2y2c2y2Y2y3Yk13.k2y2c2y2c2y2Y2y4Yk12.k2y2c2y2c2y2Y2y4Yk12.k2y2c2y2c2y2Y2y4Yk11.k7y2c2y2Y2y5Yk10.k7y2c2y2Y2y5Yk10.k7y2c2y2Y2y5Yk9.24k7.ky7c16yk6.k24yk6.k24yk6.k24Yk7.24k",thrown:"\
brick 86.k30.kyk28.k2yk28.k2yk27.k4yk25.k5yk2.3k20.k3ywy3k3yk8.14k2w6yk8.k12t2Okw5yk5.4wk12o2Okw5yk9.k12o2Ok5wk10.k3okok2okoko2Ok4wk11.k4ok4ok2o2Ok2w3yk5.5wk3okok2okoko2Ok3w2yk10.k\
12o2Ok4w2yk9.k5o4k3o2Okwy3w2yk8.k14Okw6yk4.4wk14Ok2y2k4yk7.k14Ok2yk.4k9.14kw2yk25.k5yk26.k3yk28.k2yk28.k2yk29.kyk30.k",museum:"brick 111.2k28.2k2c2k25.k6ck22.2k7ct2k18.2k5c2r3c2t2k\
15.k7c2r3c3tck12.2k8c2r4c4t2k9.k22tk7.k24tk7.24k9.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2t\
k2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk9.24k7.k24ck6.k24ck6.k24tk6.k24tk7.24k",glazes:"brick 107.10k21.k10bk21.k6w3Wk21.k5w3Wk2\
3.k4w3Wk23.k3w3Wk23.k5w3Wk21.k7w3Wk20.k7w4Wk18.k9w3Wk17.k10bW3Bk15.k11bW4Bk14.k12w4Wk14.k12w4Wk14.kwb5wb4w4Wk14.kwBb3wbBb3w4Wk14.k2wBbwbBwBbwb4Wk14.k3wBbB3wBb5Wk15.k3wB5wB4Wk16.k10\
w4Wk17.k8B4Wk19.k7B3Wk20.k6w4Wk21.k5w3Wk23.8k"},nimbo:{"drizzle-25":"nimbo 110.5k25.2kw4W2k22.k6w3Wk20.k8w3Wk16.3k9w4Wk14.k4W7w6W2k11.k6W5w9Wk9.kW5w16Wk7.k2W5wW2k4W2k8Wk6.k3W3w2W2k\
4W2k8Wk6.k11W2k11Wk6.k24Wk7.k22hk9.k20hk11.2k3h10k4hk14.3k10.4k48.a5.a5.a19.a5.a5.a18.a5.a5.a55.b5.b5.b19.b5.b5.b18.b5.b5.b","cookies-10":"nimbo 139.5k25.2k5t2k21.2k9t2k18.k13tk16.\
k2t3c4t2M4tk15.kt5c3t2M4tk14.k3t3c9tmtk13.k4t2M10tmk12.k5t2M10t2mk11.k15t2M2mk11.k10t2M3tM4k11.k10t2M2t2k4n2k9.k13tk8nk9.k3t2M6tk10nk8.k3t2M6tk8nwnk9.k9tk8n2wNnk8.k9tk7n2wn2Nk9.k2t\
2m3tmk2nw3n2w2n2Nk10.2kt5mk2n2wn2w2n3Nk12.2k4mk3n3w3n3Nk14.6k3nw3n3Nk20.k2n8Nk21.k2n6Nk23.2kn3N2k26.4k","plant-5":"nimbo 79.2k29.k2yk27.k4yk24.3k4y3k21.k2yky2myk2yk19.k4y4m4yk18.k4\
y4m4yk18.k4y4m4yk19.k4y2m4yk20.k10yk20.k10y3k16.4k3y2k3yk3N2k13.k4n3kNn3k4n2Nk11.k5l2nkNn2N4n3Nk10.k2n3l4nNnk8Nk11.k7nkNn2k5N2k13.k5n2kNnk.5k16.16k15.k16tk14.k16tk15.k10o4Ok16.k10o\
4Ok16.k10o4Ok16.k10o4Ok17.k8o4Ok18.k8o4Ok19.12k","pad-5":"nimbo 108.y2.y2.y25.2y.y.2y25.7y86.14k17.k14uk14.2k15uv2k11.k20vk9.k4v3w9v2r3vVk8.k4v3w9v2r3vVk8.k2v2w3W2w4v2b4v2yVk7.k3v2\
w3W2w4v2b4v2y2Vk6.k5v3w9v2n2v3Vk6.k5v3w9v2nv4Vk6.k20v4Vk6.k18v6Vk6.k16v8Vk5.k8v10k8Vk4.k7vk10.k7Vk4.k7vk10.k7Vk5.k5vk12.k5Vk7.2k2vk14.k2V2k10.2k16.2k",hats:"nimbo 42.12k19.k2H6j5k1\
8.k2H6j5k18.k2H6j5k18.k2H6j5k18.k2H6j5k18.k2H6j5k18.k12rk18.k12rk18.k12rk15.4k8j8k11.k20jk10.k20jk11.20k15.kb7a4bk15.4k2b5a5b4k11.k20bk9.k22bk8.k6b3w4b3w7bk7.k6bw2k4bw2k7bk7.k6bw2k\
4bw2k7bk7.k23bk7.k9b4k9bk9.k21Bk10.2k17B2k13.17k",thrown:"nimbo 45.5k25.2k5W2k22.kW4w4Wk20.k7w4Wk19.k8w3Wk17.2kW8w4W3k13.k4W6w8W2k10.k6W4w11Wk8.k22Wk8.k23Wk6.k24Wk7.k8W6k9Wk7.k7Wk4\
n2Nk7Wk9.k6hk4n2Nk7hk10.k5hk4n2Nk5h2k12.6k4n2N6k19.k3n3Nk20.5k3n3N5k15.k8n8Nk15.k7n7Nk17.k6n6Nk19.k5n5Nk21.k4n4Nk23.k3n3Nk25.k2n2Nk27.knNk29.kNk30.k",retro:"nimbo 133.19k12.k2a3b8W\
3h3bk11.k2a3b6W3j2h4bk10.k2a3b6W3j2h3b2Bk9.k2a3b6W3j2h3b3Bk8.k2a3b6W3j2h3b3Bk8.k2a3b6W3j2h3b3Bk8.k2a3b8W3h3b3Bk8.k2a17b3Bk8.k2a17b3Bk8.k2a17b3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2\
a2b12w2Wb3Bk8.k2a2b2w10r2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b2w10h2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b2w7h3w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk9.22k",skies:"nim\
bo 42.kyk23.k5.kyk5.k16.kyk3.5k3.kyk16.kyk.k5yk.kyk18.k.k7yk.k20.ky4c4yk20.ky5c5yk18.k2y6c5yk15.3k2y6c5yk14.k2yk2y5c4y5k13.3k4y2c3y2k3w2W2k13.k8yk7w2Wk13.k5y3k7w2Wk14.k2y2k4W5w4W2k\
13.2k17Wk12.k19Wk11.k20Wk10.k20Wk10.k20Wk10.k20Wk11.k8h5k5hk13.2k5hk5yk2h2k16.5k5y4k21.k5y2k19.a3.k8yk.a16.a2.k8yk2.a15.a4.3k4yk2.a23.k3yk26.k2y2k27.kyk"},nook:{"pies-10":"nook 74.\
w5.w5.w20.w5.w5.w19.w5.w5.w19.w5.w5.w18.w5.w5.w53.8k21.3k5c3t3k17.k6c2R2c3tmk15.k3c2R2c2R2c2Rt2mk13.kt3c2R2c2R2c2Rt3mk11.k4tc2R2c2R2t2Rt4mk9.k6t2R6t2Rt5mk8.k17t5mk8.24k7.k24Wk7.k18\
W5Hk7.k5hW4hW4hH2h4Hk9.k4hW4hW4hHh5Hk9.k4hW4hW4hHh4Hk11.k4hW3hW3hHh5Hk11.k4hW3hW3hHh4Hk13.k3hW3hW3h6Hk13.k12h4Hk15.16k","rings-25":"nook 105.14k17.k14tk16.k2t10m2Mk16.k2t10m2Mk16.k\
2t2m6c2m2Mk16.k2t2mc4mc2m2Mk16.k2t2m6c2m2Mk16.k2t3m4k3m2Mk16.k2t2mk4yk2m2Mk13.w2.k2tmk6ykm2Mk2.w10.w2.k2tk8yk2Mk2.w8.a.w2.ktk4y2r2yYykMk2.w.a6.a.w2.ktk3yrq2ry2YkMk2.w.a6.a.w2.ktk3y\
4ry2YkMk2.w.a6.a.w2.ktk3y4r3YkMk2.w.a6.a.w2.ktk4y2ry3YkMk2.w.a8.w2.k2tk2y6Yk2Mk2.w10.w2.k2tmky5Ykm2Mk2.w13.k2t2mk2y2Yk2m2Mk16.k2t3m4k3m2Mk16.k2t10m2Mk16.k2t10m2Mk16.k2t10m2Mk16.k2t\
10m2Mk16.k2t10m2Mk17.14k","mats-5":"nook 136.6k5.6k14.k6ok3.k6ok13.k6ok3.k6ok13.k6ok3.k6ok13.k4r2Rk3.k4r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2R\
k3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk10.4k4r2R5k4r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2R2k8.k10wk10w2k9.10kt10k2mk8.k3m3trtrtrtrtrtr3t2mk8.k2m18t3mk\
6.k3m3tm2tm2tm2tm2tm3t2mk6.k2m20t3mk4.k26Mk5.26k","garden-5":"nook 110.4k27.k4yk25.k6yk23.k3y2m3yk18.3k.k3y2m3yk.3k13.k3q2k3y2m3y2k3bk11.k5q2k6y2k5bk9.k3qw3q2k4y2k3bw3bk8.k2q3w2qk.\
4k.k2b3w2bk8.k3qw3qk.k2Nk.k3bw3bk9.k5qk2.k2Nk2.k5bk11.k3qk3.k2Nk.3k3bk13.3k.k2.k2N2k2n4k14.kN2knk.k2Nk4nkNk14.kNk3n2k2N2k2n2kNk14.kN2knk.k2Nk.2k.kNk11.24k7.k24tk6.k24tk6.k20o4Ok6.k\
20o4Ok6.k20o4Ok6.k24Ok6.k24Ok7.24k",hats:"nook 43.10k21.k2H5j4k20.k2H5j4k20.k2H5j4k20.k2H5j4k20.k2H5j4k20.k10rk20.k10rk18.3k7j6k15.k16jk14.k16jk15.16k16.2k8h4H2k15.k10h6Hk12.2k12h6\
H2k9.k14h8Hk7.k16h8Hk7.24k10.k14w4Wk12.k6w6k2w4Wk12.k6wk2wk4w4Wk12.k6wk2wk4w4Wk12.k6w6k2w4Wk12.k6w6k2w4Wk12.k6w6k2w4Wk12.k6w6k2w4Wk13.18k",thrown:"nook 145.k30.kRk27.2kr2R2k24.k4r3\
Rk22.k5r4Rk19.2k6r5R2k16.k9r6Rk14.kr15kRk8.5a.k11w4Wk15.k11w4Wk15.k4w7j4Wk15.k4w7j4Wk8.6w.k4wj2wj2wj4Wk15.k4wjwkjwkj4Wk15.k4wj2wj2wj4Wk15.k4w7j4Wk9.5a.k4w7j4Wk15.k4w7j4Wk15.k3wk7jk\
3Wk16.3kH7kH3k18.kHk7.kHk19.kHk7.kHk18.kHk9.kHk18.k11.k",shell:"nook 164.24k7.k24hk6.k2h2rh2yh2n14hk6.k2h2rh2yh2n14hk6.k24hk6.k22j3k6.k22j3k6.k22j3k6.k3j2l17j3k6.k4j2l16j3k6.k5j2l8\
j2h5j3k6.k6j2l7j2h5j3k6.k5j2l15j3k6.k4j2l10j3w3j3k6.k3j2l4j6lj3w3j3k6.k9j6lj3w3j3k6.k22j3k6.k22j3k6.k22j3k6.k22j3k6.k22j3k7.24k",painted:"nook 109.6k25.k6hk7.2k14.kh6khk5.kmMk8.18k\
2.kmMk7.k14n4N2kmMk8.k14n4N2kmMk8.k14n4N2kmMk8.k14n4N2kmMk8.k4W2n3Wn8WkmMk10.4k2n3kn9kmMk10.k2wk2nk2wk3w4W2kmMk10.k2wk2nk6w4WkmMk11.k3w2kr3y3b4W4k11.k3w3r3y3b3Wk3nNk10.k3w3r3y3b3Wk\
3nNk10.k3w3r3y3b3Wk3nNk10.k3w3r3y3b3Wk3nNk10.k12w3Wk3nNk10.k12w4W4k11.k2W10h4Hk14.k2W10h4Hk14.k2W10h4Hk14.k2W10h4Hk14.k2W10h4Hk15.16k"},noodle:{"noodles-10":"noodle 58.k16.a13.kmk1\
0.a4.a11.2kmk11.a3.a11.k2mk3.k7.a5.a9.km2k2.2kmk7.a4.a7.2kmk2.2k2mk8.a5.7k2mk2.k2m2k13.2k5ykm5km2k13.2k2yc2y2kmky2k2mk14.k2yYcyck2m3k2m3k14.kyYycYkm3k2m2kyYyk12.k2yYc2yYkykm2k3yYyk\
12.kyYyc4ycyk6yYyk9.2k3yc16y2k7.k2c20k2ck6.k16r8Rk7.k22yk8.k14r8Rk8.k14r8Rk9.k13r7Rk10.k12r8Rk11.k11r7Rk13.k10r6Rk15.k9r5Rk17.k7r5Rk19.k10Rk20.k10Rk21.10k","clock-5":"noodle 78.4k2\
2.2k3.k4yk3.2k14.2k2y2k.k4yk.2k2y2k11.k6yk.4k.k6yk9.k6y3k4r3k6yk8.k5yk10rk5yk8.k4yk12rk4yk8.k3yk6r2w6rk3yk9.kyk4r3w2h3wR3rkyk11.k4r4wk5wR3rk12.k3r4w3k5w2Rrk11.k3r5w3k6w2Rrk10.k3r5w\
3k4wWw2Rrk10.k3r5w3k6w3Rk10.k3rh4w3k5wh3Rk10.k3rh4w4k4wh3Rk10.k3r6w5kw2W3Rk10.k3r7w5k2W3Rk10.k3r9w2k3W3Rk11.k2rR9w3W3Rk12.k2r2R2wW4w4W3Rk13.k2r2R3w2h3W4Rk14.k3r3R4w6Rk15.2k2r10R2k1\
5.kH2k2r8R2kHk14.kHk.2k2r4R2k.kHk13.kHk4.6k4.kHk13.k16.k","wires-10":"noodle 79.4k27.k4yk26.kyc2yk25.k2ycyk21.y4.kyc2yk4.y17.y3.kyc2yk3.y21.k2ycy4k12.k10.kyc6yk8.k2.vk8.k2yc5yk8.kv\
2.2vk7.k8yk8.kv2.Vvk8.3k4yk8.k2v2.kVvk6.4k3y4k6.kvV2.kVvk5.k3ok2y2k3ok5.kvV3.kVvk4.k2ok3y2k3ok4.kvVk3.kVv2k3.k2ok2yk.k3ok4.kvVk4.kV2v2k.k2okyk2.k3ok3.k2vVk4.kV4v2k3Ok3.k3O2k.2kvVk6\
.kVk3vk3Ok3.k3O3k3vVk7.k2VkvV3k5.3kV3v2Vk9.2k2Vk10.kVv2V2k12.2k12.kV2k29.k51.y8.y21.y10.y","harp-10":"noodle 77.k29.2kyk10.k15.2k4y2k7.kyk13.k4yY3y2k3.2k2yk13.k2y2YkY4y3k4yYk12.ky2\
Yk.k2Y8yYk13.k2yYk.a2k2Y3y2YyYk13.k2yYk.a2.2k3YkyYk14.k2yYk.a2.a.kakyYk15.k2yYk.a2.a2.akyYk15.k2yYk.a2.a2.ayYk3.2w11.k2yYk.a2.a2.ayYk3.w12.k2yYk.a2.a.kyYk3.2w13.k2yYka2.akyYk19.k2y\
Yka2.akyYk19.k2yYka2.ayYk20.k2yYka.kyYk2.2w17.k2yYka.kyYk2.w18.k2yYkakyYk2.2w18.k2yYkakyYk22.k2yY2kyYk22.2k2yYkyY2k21.k10yk20.k10yk20.k10Yk20.k10Yk21.10k",thrown:"noodle 122.k19.3k\
8.krk17.k3Wk6.krk18.k3Wk5.krk17.3k3Wk4.krk16.2k2hk3Wk5.k16.k4hk3Wk3.k16.2k5hk3Wk2.kyk4.2k8.k7hk3Wk.kyk2.3k2rk4.3k8hk3W2kyk2.k3r2k4.k4W7hk3Wk.k4.3k6.k4W7hk3Wk15.k4W3H4hk3Wk.5k9.k4W7\
Hk3W2k5yk8.k4W7Hk3Wk.5k9.k4W7Hk3hk16.3k8Hk3hk.k4.2k11.k7Hk3h2kyk2.k2r3k9.2k5Hk3hk.kyk2.2k3rk10.k4Hk3hk2.kyk3.3k12.2k2Hk3hk3.k21.3k3hk5.k21.k3hk4.krk20.k3hk5.krk20.3k7.krk30.krk30.k",
prompts:"noodle 163.26k5.k26Zk4.k2Z2rZ2yZ2n16Zk4.k2Z2rZ2yZ2n16Zk4.k26Zk4.k26zk4.k3zk3z8kz6k4zk4.k2zknkzk8wk6uk3zk4.k3zkn2k8wk6uk3zk4.k4zkn9kz6k4zk4.k3zknkz5kz7k6zk4.k2zknkzk5uk7wk5\
zk4.k3zk2zk5uk7wk5zk4.k7z13k6zk4.k3z9k2yk2z5k4zk4.k2zk8wk2yk2z2kw4k2zk4.k2zk8wk2yk2z2k3w3kzk4.k3z8kz2k3z2k5w3k4.k17z2k3w3kzk5.19kwk2w3k23.5k2w2k24.2k.5k29.2k",hats:"noodle 73.k12.k\
17.ktk10.ktk14.2k3tk8.k3t2k11.k6tk6.k6tk9.k4tq2tk6.k2tq4tk8.k3t3q2tk4.k3t2q3tk8.k2t4q3tk2.k3t4q2tk8.k2t5q2tk2.k3t4q2tk8.k2t2q14k2q2tk8.k2tqk4Z7z4kq2tk7.k3tqk4Z7z4kq3tk6.k3tqk4Z7z4k\
q3tk6.k3tqk4Z7z4kq3tk6.k3tqk4Z7z4kq3tk6.k3tqk4Z7z4kq3tk6.k4tk14rk4tk7.5kr12kr5k10.4k12z4k10.2k2z16Z2z2k7.kz22Zzk6.k4z16Z4zk6.k24zk7.2k20z2k10.4k12z4k16.12k",furs:"noodle 104.16k15.\
k16wk14.k16wk12.3k16w2k10.k3w16k2wk9.k5w3k6w3k4wk9.k4wk3tk4wk3vk3wk9.k3wk5tk2wk5vk2wk9.k2wk2twtm2t2k2vwvV2vkwk9.k2wk3t3mt2k3v3Vvkwk9.k2wk2t5m2k2v5Vkwk9.k3wk2t3mk2wk2v3Vk2wk9.k4wk2t\
mk4wk2vVk3wk9.k5w3k6w3k4wk9.k4wk3nk4wk3ok3wk9.k3wk5nk2wk5ok2wk9.k2wk2nwnN2n2k2owoO2okwk9.k2wk3n3Nn2k3o3Ookwk9.k2wk2n5N2k2o5Okwk9.k3wk2n3Nk2wk2o3Ok2wk9.k4wk2nNk4wk2oOk3wk9.k5w3k6w3k\
4wk9.k21wk10.21k"},unknown:{unknown:"finds 143.2k29.k2yk28.k2yk27.k4yk26.kyc2yk25.k2yc2yYk16.9kyc3yY9k7.k9yc14yk7.k2y6c13yYk9.k18y2Yk11.k16y2Yk13.k14y2Yk15.k12y2Yk16.k12y2Yk16.k12y\
2Yk15.k14y2Yk14.k14y2Yk14.k7y2Y5y2Yk13.k6y2Y2k2Y4y2Yk12.k4y2Y2k2.2k2Y2y2Yk12.k2y2Y2k6.2k4Yk13.4k10.4k"}};var Qe=40,to=32,Es=(Qe-to)/2,zc="#1b1524",k1={bronze:["#ffc79c","#cd7f4f","#84482e"],silver:["#ffffff","#b9c4de","#6f7a9b"],gold:["#fff3b0","#ffc93f","#c07a1c"],none:["#6a7085","#4\
b5064","#353946"]},xg="#2b2f3d",As=(e,t)=>e&&Object.hasOwn(e,t)?e[t]:void 0,f1=(e,t)=>As(As(jn,e),t)||As(jn.shared,t);var Uc=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),d1=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join(""),Kc=(e,t,a)=>{let[i,o]=[Uc(e),Uc(t)];return d1(i.map((s,n)=>s+
(o[n]-s)*a))},Mg=e=>{let[t,a,i]=Uc(e),o=.2+(t*.3+a*.59+i*.11)/255*.36;return d1([235,240,255].map(s=>o*s))};function u1(e){let t=[],a=[];for(let[,i,o]of e.matchAll(/(\d*)(\D)/g))for(let s=0;s<
(+i||1);s++)t.push(o);for(let i=0;i<to*to;i++){let o=t[i]||".";if(o!=="k"){a.push(o==="."?"":Lc[o]);continue}let s=[i+1,i+to,i-1,i-to].map(n=>t[n]).find(n=>n&&n!=="."&&n!=="k");a.push(
s?Kc(zc,Lc[s],.16):zc)}return a}function Vc(e,t){let a=f1(e,t);return a?{w:to,h:to,px:u1(a.slice(a.indexOf(" ")+1).replace(/^\*/,""))}:null}function vg(e,t,a=!0){let i=f1(e,t)||jn.
unknown.unknown,o=i.indexOf(" "),s=i[o+1]==="*",n=!!a,r=k1[n?As(k1,a)&&a||(s?"gold":"silver"):"none"],h=n?c1[i.slice(0,o)]:xg,c=u1(i.slice(o+(s?2:1))),l=!!As(As(jn,e),t),k=(Qe-1)/2,
[f,u]=[Kc(h,"#ffffff",n?.16:.07),Kc(h,"#000000",.4)],d=Array.from({length:Qe*Qe},(w,p)=>{let m=p%Qe,y=p/Qe|0,[g,b]=[m-k,y-k],v=l?Math.max(Math.abs(g),Math.abs(g)*.5+Math.abs(b)*.92)*
1.06:Math.hypot(g,b),_=Qe/2-v,O=g+b,x=c[(y-Es)*to+m-Es];return m>=Es&&y>=Es&&m<Qe-Es&&y<Qe-Es&&x?n?x:Mg(x):_<.3?"":_<1.4?zc:_<2.5?O<-3?r[0]:O>6?r[2]:r[1]:_<3.6?r[1]:_<4.6?O<-3?r[2]:
O>6?r[0]:r[1]:_<5.6?u:O<-5?f:h});return{w:Qe,h:Qe,px:d}}function Og(e,t,a){let{px:i}=vg(e,t,a),o=new Map;for(let n=0;n<Qe;n++)for(let r=0,h;r<Qe;r+=h){let c=i[n*Qe+r];for(h=1;r+h<Qe&&
i[n*Qe+r+h]===c;)h++;c&&o.set(c,`${o.get(c)||""}M${r} ${n}h${h}v1h-${h}z`)}let s=[...o].map(([n,r])=>`<path fill="${n}" d="${r}"/>`).join("");return`data:image/svg+xml,${encodeURIComponent(
`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 ${Qe} ${Qe}" shape-rendering="crispEdges">${s}</svg>`)}`}var Fc=new Map;function w1(e,t,a=!0){let i=`${e}\
:${t}:${a||""}`;return Fc.has(i)||Fc.set(i,Og(e,t,a)),Fc.get(i)}var Lh="#2b1b33",p1=[-2,-1,0,1,2];function _g(e,t){let a=p1.flatMap(s=>p1.map(n=>s*t+n)),i=new Set,o=[];return e.forEach((s,n)=>{if(!s||i.has(n))return;let r=[],h=[n];for(i.add(n);h.
length;){let c=h.pop();r.push(c);for(let l of a)e[c+l]&&!i.has(c+l)&&(i.add(c+l),h.push(c+l))}o.push(r)}),o.sort((s,n)=>n.length-s.length)}function Xc(e,t,a){let i=e.states.idle[0],
o=n=>e.draw(i,0,{...e.dress(n,a),shadow:!1,steady:!0,nobird:1,dir:e.faces}),s=o(e.wear[0].id);return o(t).map((n,r)=>n&&n!==s[r]?n:null)}function Wg(e,t){let{W:a,feet:i}=e,o=Xc(e,t,
e.colours[0]?.id||""),s=_g(o,a),n=s[0].length<40,r=e.slots?.hand?.includes(t),h=m=>Math.floor(Math.min(...m)/a),c=n?s[0]:s.filter(m=>m.length>30).sort((m,y)=>h(m)-h(y))[0],l=new Set(
n||r?s.filter(m=>m===c||m.length>(r?1:Math.max(6,c.length*.25))).flat():c),k=a,f=0,u=e.H,d=0;for(let m of l){let y=m%a,g=Math.floor(m/a);k=Math.min(k,y),f=Math.max(f,y),u=Math.min(
u,g),d=Math.max(d,g)}if(r){for(let m=u+1;m<=d;m++)if(!o.slice(m*a+k,m*a+f+1).some((y,g)=>l.has(m*a+k+g)))for(let y=(m-1)*a+k;y<=(m-1)*a+f;y++)l.has(y)&&(o[y+a]=o[y],l.add(y+a))}let w=f-
k+1,p=d-u+1;return{w,h:p,px:Array.from({length:w*p},(m,y)=>{let g=(u+Math.floor(y/w))*a+k+y%w;return l.has(g)?o[g]:null}),at:[(k+f+1)/2-i.x-.5,i.y-d]}}var Zc=(e,t)=>({w:e[0].length,
h:e.length,px:e.flatMap(a=>[...a].map(i=>t[i]||null))}),Eg=e=>parseInt(e.slice(1,3),16)+parseInt(e.slice(3,5),16)+parseInt(e.slice(5,7),16);function Ag(e,t,a){let i=new Map;for(let r of Xc(
e,t,e.colours[0]?.id||""))r&&Eg(r)>150&&i.set(r,(i.get(r)||0)+1);let[o="#dfe3f2",s=o,n=s]=[...i].sort((r,h)=>h[1]-r[1]).map(r=>r[0]);return Zc([".......RR.RR.......",".......R.R.R.\
......",".kkkkkkkRRRkkkkkkk.","kaaaaaaaRRRaaaaaaak","kaaaaaaaRRRaaaaaaak","kkkkkkkkRRRkkkkkkkk","kbbbbbbbRRRbbbbbbbk","kbbbbbbbRRRbbbbbbbk","kkkkkkkkRRRkkkkkkkk","kcccccccRRRcccccc\
ck",".kkkkkkkRRRkkkkkkk."],{k:Lh,a:o,b:s,c:n,R:a})}var Sg=e=>Zc(["....hhhhh....","..hh.....hh..",".hkkkkkkkkkh.",".kccwwccccck.","kkkkkkkkkkkkk","kccmcccccmcsk","kccmcccccmssk","kc\
mmmcccmmssk","kcmmmcmcmmssk","kmmmmmmcmmssk","kmmmmmmmmmssk",".kkkkkkkkkkk."],{k:Lh,h:"#5b6480",c:e,w:"#ffffff",m:"#c9d3e6",s:"#8a93ab"});function Rg(e,t){let a=xr(t.id,e.id);if(!a)
return null;let{W:i,H:o,feet:s}=e,n=Xc(e,t.id,e.colours[0]?.id||""),r=a.px.flatMap((f,u)=>f?[[u%a.w,Math.floor(u/a.w),f]]:[]),h=[-1,0,0];for(let f=0;f<=o-a.h;f++)for(let u=0;u<=i-a.
w;u++){let d=0;for(let[w,p,m]of r)n[(f+p)*i+u+w]===m&&d++;d>h[0]&&(h=[d,u,f])}let c=a.w+2,l=a.h+2,k=Array(c*l).fill(null);for(let[f,u]of r)for(let d of[1,c,c+2,2*c+1])k[u*c+f+d]=Lh;
for(let[f,u,d]of r)k[(u+1)*c+f+1]=d;return{w:c,h:l,px:k,at:[h[1]+a.w/2-s.x-.5,s.y-h[2]-a.h]}}var Qc=new Map,Bg=e=>Zc([".kkkkkkkkkkkkk.","kwwwwwwwwwwwwwk","kwwwwkkkkkwwwwk","kwwwkyy\
yyykwwwk","kwwkyyyyyyykwwk","kwkyykyyykyykwk","kwkyykyyykyykwk","kwkyyyyyyyyykwk","kwkyykyyykyykwk","kwwkyykkkyykwwk","kwwwkyyyyykwwwk","kwwwwkkkkkwwwwk","kRRRRRRRRRRRRRk",".kkkkkk\
kkkkkkk."],{k:Lh,w:"#fffdf7",y:"#ffc93f",R:e});function Jc(e,t,a){let i=`${e.id} ${t} ${a.id}`;return Qc.has(i)||Qc.set(i,t==="foods"?{...e.thing(a.id),how:t}:t==="emojis"?{...Bg(ni[ba(
a)].colour),how:t}:t==="colours"?{...Sg(a.swatch),how:t}:e.slots?.full?.includes(a.id)?{...Ag(e,a.id,ni[ba(a)].colour),how:"costume"}:{...Rg(e,a)||Wg(e,a.id),how:"worn"}),Qc.get(i)}var Fh=Math.PI*2;function Kh(e,t,a){let i=Array(e*t).fill(null);return a((n,r,h,c,l)=>{n=Math.round(n),r=Math.round(r);for(let k=Math.max(0,r);k<Math.min(t,r+c);k++)for(let f=Math.
max(0,n);f<Math.min(e,n+h);f++)i[k*e+f]=l},(n,r,h)=>{for(let c=0;c<t;c++)for(let l=0;l<e;l++)n(l,c)&&(i[c*e+l]=h&&(!n(l-1,c)||!n(l+1,c)||!n(l,c-1)||!n(l,c+1))?h:r(l,c))}),{w:e,h:t,
px:i}}var Vh={w:66,h:60,x:27},{w:jg,h:m1,x:Ee}=Vh,ga=m1-1,qe="#2a2140",Cn=["#ffb09a","#f56a5a","#d8443f","#a82d38","#7a2032"],$a=["#ffe3b8","#fbc286","#dc9660","#ad6c48"],y1="#ff8c\
86",ge={a:"#7d99f2",b:"#4562c8",c:"#30459c",d:"#22306f",g:"#ffd34d",h:"#d99526",k:"#1d1c40",w:"#fff6dc",o:"#b9802e"},Cg=["....KKKKKKK.....","..KKaaabbbbKK...",".KaaabbbohhoobK.","K\
aabbbbbhohohbcK","KabbbbbbhhohhbcK",".KbbbbbbbbbbccK.","..KggggggggwK...","..KddddddddddKK.","..KKKKKKdavvvvsK",".........KKKKKK."],Ng={K:ge.k,a:ge.a,b:ge.b,c:ge.c,d:ge.d,g:ge.g,h:ge.
w,w:ge.w,o:ge.o,v:"#2c2f55",s:"#8ea2dc"},zh=15.6,qc=1.95,tk=.62,Nn=e=>zh*qc**-(((tk-e)%Fh+Fh)%Fh/Fh),g1=({s:e=0,q:t=0,f:a=0,load:i="",sway:o=0,sag:s=0,cap:n=0,peek:r=0,eyes:h="open",
look:c=0}={})=>Kh(jg,m1,(l,k)=>{let f=1-t,u=Math.round(e*4),d=ga-13+Math.round(A((t-.35)/.65,0,1)*4)+s,w=Ee+Math.cos(tk)*zh*.76,p=d+Math.sin(tk)*zh*.7,m=A(f*1.1,0,1),y=N(w-1,Ee+22+
u,m),g=N(p+1,ga-17-(e>.5?0:1),m),b=5.6,v=N(Ee-4,Ee-19-u,A(f*1.15,0,1)),_=N(w,Ee+20+u,m),O=Array.from({length:9},(B,W)=>{let R=W/8;return[N(w-2,y,R**.75),N(ga-4,g,R*R),N(5,b,R)]}),x=t<
.45;if(t<.98){let B=(D,P)=>P>=ga-5+Math.max(0,(v+9-D)*.55)&&D>=v&&D<=_-(P<ga-3?1:0),W=v+6+2*m,R=D=>{let P=A((W+8-D)/8,0,1),L=A((D-_+4)/5,0,1);return ga-2-Math.round(3.4*(1-Math.sqrt(
1-P*P))+2*L*L)};k((D,P)=>P<=ga&&(B(D,P)||x&&O.some(([L,X,J])=>Math.hypot(D-L,P-X)<=J)),(D,P)=>{let L=Math.hypot(D-y,P-g);if(x&&L<=b){let X=(D-y)*.5+(P-g);return X<-3?$a[0]:X<2.6?$a[1]:
$a[2]}return P>=ga-1?(D+Math.round(a*.6))%6<2?$a[2]:$a[3]:D>=W&&P<=R(D)?x&&L<b+1.5?D>y-1?"#ffffff":"#d9e2ff":P===R(D)||D<W+8&&P>R(D-1)?ge.g:D>y-1||D<Ee-8?ge.a:D<y-6?ge.c:ge.b:P===ga-
4?$a[0]:P>ga-3?$a[2]:$a[1]},qe)}if(x){let B=Math.round(y-1),W=Math.round(g+b);for(let J of[3,6])W+J<ga-4&&(l(B-(J>3),W+J,2,2,ge.g),l(B+1-(J>3),W+J+1,1,1,ge.h));let R=A(f*1.5-.45,0,
1),D=Math.round((h==="wide"?14:12)*R),P=Math.round(Math.sin(a*.35)*.8*R);for(let[J,et]of[[-1,D],[1,D-1]]){let E=y+J*4,$t=Math.round(y+J*(5+3*R)+P),Yt=Math.round(g-b-et+1);for(let[It,
Ht]of[[3,qe],[1,0]])for(let Qt=0;Qt<=et+1;Qt++){let Zt=Math.round(N(E,$t,Qt/(et+1))),dt=Math.round(g-b+1-Qt);l(Zt-(It>>1),dt,It,1,Ht||$a[Qt<2||J>0?1:0])}j($t,Yt)}let L=Math.round(y),
X=Math.round(g);h==="wide"?(l(L+1,X+1,3,3,qe),l(L+2,X+2,1,1,"#a8323c")):(l(L+1,X+1,1,1,qe),l(L+2,X+2,2,1,qe),l(L+4,X+1,1,1,qe)),l(L-2,X,2,2,y1)}function j(B,W){let R=h==="wide"?4.3:
3.3,D=h==="shut"||h==="glad";if(k((P,L)=>Math.hypot(P-B,L-W)<=R,(P,L)=>D?$a[P+L<B+W?0:1]:P+L>B+W+2?"#dfe3f2":"#ffffff",qe),h==="shut")l(B-2,W+1,5,1,qe);else if(h==="glad")l(B-2,W+1,
1,1,qe),l(B-1,W,3,1,qe),l(B+2,W+1,1,1,qe);else{let P=B+Math.round(c);l(P,W-1,2,h==="wide"?2:3,"#241733"),h!=="wide"&&l(P,W-1,1,1,"#ffffff")}}k((B,W)=>W<=ga&&Math.hypot(B-Ee,W-d)<=Nn(
Math.atan2(W-d,B-Ee)),(B,W)=>{let R=B-Ee,D=W-d,P=Math.hypot(R,D)||.01,L=Math.atan2(D,R),X=Math.log(Nn(L)/P)/Math.log(qc),J=Math.floor(X),et=X-J;if(P<2)return Cn[2];if(J<2&&P-Nn(L)/
qc**(J+1)<1)return Cn[4];if(J>=2)return Cn[L>0?2:1];let E=(-R*.55-D*.85)/zh*1.15+(et>.18&&et<.55?.34:et<.16?-.28:-.05);return Cn[E>.88?0:E>.18?1:E>-.42?2:3]},qe);let M=Math.round(w),
C=Math.round(Math.min(p,ga-6)),S=Math.round(d-Nn(-Math.PI/2));if(Tg(l,S,Math.round(d-1.5),Math.round(d-8),d),!x)if(k((B,W)=>W<=ga&&Math.hypot(B-M,W-C)<=7.3,(B,W)=>Math.hypot(B-M,W-
C)<=5.3?"#241531":Cn[B+W<M+C-3?0:B+W<M+C+4?1:2],qe),t<=.85){let B=M+2,W=C-1;k((R,D)=>Math.hypot(R-B,D-W)<=4.6,(R,D)=>$a[R+D<B+W-2?0:R+D>B+W+4?2:1],qe);for(let R of[-1,2])l(B+R,W-1,
2,1,qe);l(B-3,W+1,2,1,y1),l(B-3,W+4,7,1,ge.a),l(B-2,W+5,5,1,ge.b),l(B+1,W+4,1,2,ge.g),l(B+1,W+2,1,1,qe)}else{l(M-3,C+4,6,1,ge.b),l(M-2,C+5,4,1,ge.c),l(M-1,C+4,2,1,ge.g);let B=C-(r>
.6?1:0);for(let W of[M-4,M+1])h==="shut"?l(W,B+1,3,1,$a[1]):(l(W,B-1,3,4,"#ffffff"),l(W,B-1,1,1,"#241531"),l(W+2,B+2,1,1,"#241531"),l(W+1+(c>0?1:0),B,1,2,"#241733"))}let[F,H]=x?[Math.
round(y),Math.round(g-b+1)]:[M,C-6-(r>.6?1:0)+n];Cg.forEach((B,W)=>[...B].forEach((R,D)=>R!=="."&&l(F-7+D,H-7+W,1,1,Ng[R]))),i==="bundle"?b1(l,k,Ee-1+Math.round(o),S+2,{sway:o}):i===
"cloth"&&x1(l,Ee-1+Math.round(o),S+1)});function Tg(e,t,a,i,o){for(let s=Ee-8;s<=Ee+6;s++){let n=t-1;for(;n<a&&Math.hypot(s-Ee,n-o)>Nn(Math.atan2(n-o,s-Ee));)n++;for(let r=n;r<=a;r++)
e(s,r,1,1,s===Ee-8||s===Ee+6||r===a||r===n?qe:r===a-1||s===Ee-7||s===Ee+5?ge.g:s<Ee-3?ge.a:s>Ee+2?ge.c:ge.b)}e(Ee-5,i,9,5,ge.d),e(Ee-4,i,7,4,ge.w);for(let[s,n,r]of[[-4,0,1],[2,0,1],
[-3,1,1],[1,1,1],[-2,2,3]])e(Ee+s,i+n,r,1,ge.o)}var Jt={k:"#143a44",a:"#8fe9da",b:"#46bfb4",c:"#2b8f92",d:"#1f6a74",w:"#fff6dc"},Uh=(e,t)=>(e+21+Math.floor((t+8)/4)%2*3)%6===1&&(t+
8)%4===1;function b1(e,t,a,i,{sway:o=0,flat:s=0,ears:n=0,light:r=""}={}){let h=6-s/2,c=9.6+s*.7,l=i-h,k=Math.round(i-2*h);t((u,d)=>{let w=u-a-Math.round(o*(i-d)/14),p=d-l;return p<=
h&&p>=-h&&Math.abs(w)<=(p<0?Math.sqrt(1-p*p/(h*h*1.11))*c:p<h-1?c+.2:c-.8)},(u,d)=>{let w=u-a,p=Math.round(d-l);return Uh(w,p)?Jt.w:p>h-2||w>c-3.6?Jt.c:w<-3&&p<0&&p>-h+1&&w>-8?Jt.a:
Jt.b},Jt.k);let f=a+Math.round(o);for(let[u,d]of[[-4,2],[-2,4],[2,4],[4,2]])e(f+u,k+1,1,d,r||Jt.d);e(f-5,k,11,1,La[1]),e(f-5,k+1,11,1,r||La[2]);for(let u of[-1,1]){let d=(w,p,m,y,g)=>e(
u<0?f-w-m+1:f+w,k+p+(o*u>0?1:0)+n*(w>4),m,y,g);d(2,-5,4,6,Jt.k),d(5,-7,5,7,Jt.k),d(3,-4,3,3,Jt.b),d(6,-6,3,5,u<0?Jt.a:Jt.b),d(6,-2,3,1,Jt.c),d(3,-2,2,1,Jt.d)}e(f-2,k-4,5,5,Jt.k),e(
f-1,k-3,3,3,r||Jt.b),e(f-1,k-3,2,1,r?"#ffffff":Jt.a)}function x1(e,t,a){e(t-8,a-6,17,7,Jt.k),e(t-7,a-5,15,5,Jt.b),e(t-7,a-5,15,1,Jt.a),e(t-7,a-3,15,1,Jt.d),e(t-7,a-1,15,1,Jt.c);for(let i of[
-5,4])e(t+i,a-4,1,1,Jt.w);e(t-1,a-6,2,7,La[1]),e(t-2,a-8,4,2,La[1]),e(t-1,a-8,2,1,La[0])}var La=["#ffe08a","#f2b84a","#8a4a1c"],In=25,Ig=[[5,11,4],[8,10,2],[10,9,1],[11,7,1],[11,8,
1],[12,5,1],[12,6,1],[12,4,1],[13,3,1],[13,2,2],[14,1,3],[16,0,8]],Co={w:73,h:40,x:36},Qh=({open:e=-1,inside:t=!1,folds:a=0,string:i=0,...o}={})=>Kh(Co.w,Co.h,(s,n)=>{let{h:r,x:h}=Co,
c=r-1;if(a){if(a>2)return x1(s,h,c);let p=a>1?11:16,m=a>1?6:4;s(h-p,c-m,2*p+1,m+1,Jt.k),s(h-p+1,c-m+1,2*p-1,m-1,Jt.b),s(h-p+1,c-m+1,2*p-1,1,Jt.a),s(h-p+1,c-1,2*p-1,1,Jt.c),a>1&&s(h-
p+1,c-3,2*p-1,1,Jt.d);for(let y=-p+3;y<p-1;y+=6)s(h+y,c-m+2,1,1,Jt.w);return}if(e<0){if(b1(s,n,h,c,o),i){let p=(m,y,g,b)=>s(i<0?h-m-g+1:h+m,c-y,g,1,b);for(let[m,y,g]of Ig)p(m,y,g,La[2]),
p(m,y+1,g,La[1]);Tn.px.forEach((m,y)=>m&&s(h+i*In-3+y%Tn.w,c-3+Math.floor(y/Tn.w),1,1,m))}return}let l=Math.round(N(13,3,e)),k=N(9,24,e),f=N(8.6,23,e**1.6),u=N(1.6,2.6,e),d=p=>u*Math.
min(.85,Math.sqrt(Math.max(0,1-((p-h)/k)**2)));if(t){n((p,m)=>Math.abs(p-h)<=k&&m>=c-l-d(p)-.4&&m<=c-l+4&&m<=c,(p,m)=>Uh(p-h,m-c)?Jt.b:Jt.d,Jt.k);return}n((p,m)=>{let y=(c-m)/l;return m<=
c&&m>=c-l+d(p)&&Math.abs(p-h)<=N(f,k,A(y,0,1)**1.5)},(p,m)=>Uh(p-h,m-c)?Jt.w:m>c-2||p>h+k*.6?Jt.c:p<h-k*.45&&m<c-2?Jt.a:Jt.b,Jt.k);let w=Math.min(l,8);for(let p of[-1,1])n((m,y)=>{
let g=(m-h)*p-k+2,b=y-(c-l);return g>=-2&&b>=-1&&y<=c&&g<=6&&b<=w&&g+Math.abs(b-w*.45)*(.9+e)<=5.5},(m,y)=>y>c-l+w*.6?Jt.c:p<0?Jt.a:Jt.b,Jt.k);l>4&&n((p,m)=>{let y=m-(c-l+u-1);return y>=
0&&y<=l*.62&&Math.abs(p-h)<=(l*.62-y)*1.1+.4},(p,m)=>Uh(p-h,m-c)?Jt.w:p<h?Jt.a:Jt.b,Jt.d)}),Yn=Kh(19,4,e=>{for(let[t,a,i]of[[0,2,8],[6,1,5],[9,0,4],[11,1,3],[8,2,10]])e(t,a,i,2,La[2]),
e(t,a,i,1,La[1])}),Tn=Kh(6,4,e=>{e(0,0,6,4,La[2]),e(1,1,4,2,La[1]),e(1,1,3,1,La[0])});var M1=8,Yg=500,Dg=100,Gg=150,v1=2600,Hg=1500,Pg=500,$g=5e3,O1=62,Xh=23,_1=8e3,Dn="snail post",ek=Object.keys(ni),Lg=[{rays:0,sparks:6,ms:620},{rays:0,sparks:10,ms:700},{rays:24,sparks:14,
ms:850},{rays:32,sparks:20,ms:1150},{rays:38,sparks:34,ms:1600}],ak=["#ffffff","#8fe8a8","#86c5ff","#d3a4ff","#ffd34d"],W1=e=>1+2.7*(e-1)**3+1.7*(e-1)**2,Fg=(e,t,a)=>{let i=2*e+1,o=Array(
i*i).fill(null),s=Math.PI/6;for(let n=0;n<i;n++)for(let r=0;r<i;r++){let h=r-e,c=n-e,l=Math.hypot(h,c)/e,k=((Math.atan2(c,h)+t)%s+s)%s;l>1||k>s*.5||(l>.72?(r+n)%2||l>.88&&r%2:l>.5&&
(r+2*n)%5===0)||(o[n*i+r]=l<.36?"#fff6dc":a)}return{w:i,h:i,px:o}},E1=[9,7,3,1,3,7].map(e=>({w:e,h:Ne.h,px:Array.from({length:e*Ne.h},(t,a)=>Ne.px[Math.floor(a/e)*Ne.w+Math.floor((a%
e+.5)/e*Ne.w)])})),eo=class{constructor(t,{surface:a,x:i,look:o={},pic:s,mid:n,press:r,carry:h,name:c,z:l=1}){Object.assign(this,{world:t,surface:a,x:i,look:o,pic:s,mid:n,lift:0,side:0,
sink:0,flip:!1,seen:"",moves:[]}),this.y=null,this.low=null,this.stood=0,this.el=Ft(r?"button":"div",r?"pxm-parcel pxm-press":"pxm-parcel",t.layer),this.c=Ft("canvas","pxm-art",this.
el),this.el.style.zIndex=l,this.c.style.transformOrigin="50% 50%",r&&(this.el.ariaLabel=c,this.el.onclick=()=>{this.dragged||r()},h&&this.carried(h))}carried(t){let a=this.el,i=null;
a.classList.add("pxm-carry"),a.onpointerdown=o=>{o.button||(this.dragged=!1,i={x:o.clientX,y:o.clientY},a.setPointerCapture(o.pointerId))},a.onpointermove=o=>{if(!i)return;let s=o.
clientX-i.x,n=o.clientY-i.y;if(!i.go){if(Math.hypot(s,n)<=6||!this.ground||!t.can())return;Object.assign(i,{go:!0,ox:this.x,oy:this.y??this.ground.y}),this.dragged=!0,t.up()}t.move(
i.ox+s,i.oy+n)},a.onpointerup=a.onpointercancel=()=>{let o=i;i=null,o?.go&&(t.down(),V(()=>this.dragged=!1))}}get ground(){return this.world.surface(this.surface)}over(t,a){return new Promise(
i=>{this.moves.push({t0:I(),ms:this.world.still?1:t,fn:a,ok:i}),this.world.wake()})}step(t){let a=this.moves;this.moves=[];for(let f of a){let u=Math.min(1,(t-f.t0)/f.ms);f.fn(u),u<
1?this.moves.push(f):f.ok()}let i=this.ground,o=this.world.unit,s=JSON.stringify(this.look);s!==this.seen&&(this.seen=s,this.at=this.pic(this.look),re(this.c,this.at.w,this.at.h,this.
at.px));let{w:n,h:r}=this.at,h=this.flip?n-1-this.mid:this.mid,c=this.x-(h+.5)*o,l=Q(this.sink)*r*o,k=this.y??i?.y??(t-this.stood<Pg?this.low??void 0:void 0);i&&Object.assign(this,
{low:i.y,stood:t}),this.el.style.visibility=k!==void 0&&this.sink<1?"":"hidden",k!==void 0&&(this.c.style.width=n*o+"px",this.c.style.transform=this.flip?"scaleX(-1)":"",this.el.style.
transform=`translate(${zt(c)}px,${zt(k-(r-1)*o-this.lift+l)}px)`,this.c.style.clipPath=Gi({left:c,flip:this.flip,wide:n*o,side:this.side,edge:this.side>0?i?.x1:i?.x0,low:l&&l+o}))}remove(){
this.el.remove();for(let t of this.moves)t.ok();this.moves=[]}},Zh=class e{constructor(t,a){Object.assign(this,{world:t,box:a,snail:null,bundle:null,state:"",busy:!1,opens:null,blinks:0,
round:1,had:0,waited:0,wish:0,held:!1,asked:!1,trial:null,way:-1,stays:0,folds:0,lay:0,opener:null,off:null})}get on(){return!!this.box&&this.world.settings.snail}active(t){let a=this.
world,i=(t-a.touched)/1e3,{state:o}=a.state;return i<this.box.runsOn||!["idle","waiting"].includes(o)&&i<Mi.working}count(t){let a=Math.min(2,(t-(this.last||t))/1e3);if(this.last=t,
!this.active(t))return;this.state==="here"&&(this.waited+=a),this.had+=a;let i=Math.floor(this.had);i<5||(this.had-=i,this.box.gather(i))}get all(){return[...this.here,...this.off?.
here||[]]}get here(){return[this.snail,this.inside,this.bundle,this.string].filter(Boolean)}get moving(){return this.acts||!!this.off?.acts}get acts(){return this.busy||this.held||
!!this.opens||this.here.some(t=>t.moves.length)}clear(){this.off?.clear(),this.off=null,this.empty()}empty(){for(let t of this.here)t.remove();Object.assign(this,{snail:null,inside:null,
bundle:null,string:null,state:"",busy:!1,opens:null,held:!1,asked:!1}),this.trial?.q.tryOn(null),this.trial=null,this.waited=this.wish=this.folds=this.lay=0,this.opener=null,this.way=
-1,this.round++}slide(t,a){for(let i of this.all)i.surface===t&&(i.x=a(i.x,0));for(let i of[this,this.off])i?.route?.key===t&&(i.route.to=a(i.route.to,0))}step(t){for(let a of this.
all)a.step(t)}async run(t){let a=this.round;this.busy=!0,this._=i=>Promise.resolve(i).then(o=>this.round===a?o:za),await this._(t()),this.busy=!1}stop(){let t=this.snail;this.round++,
this.busy=!1,t.moves=[],t.sink=0,t.look={...t.look,s:0,sway:0,sag:0}}wait(t){return this._(new Promise(a=>V(a,this.world.still?0:t)))}think(t){let a=this.world;if(this.trial&&this.
tried(t),!this.on||a.empty){this.all.length&&this.clear();return}if(this.off&&!this.off.snail&&(this.off=null),this.count(t),this.opens&&(this.opens.pet.dead||this.opens.pet.run!==
this.opens.run))return this.hurry();if(this.acts||!a.family.length||t-a.born<$g)return;let i=this.box.due();if(!this.here.length){i?.ready&&!this.off&&this.enter();return}if(!(this.
snail||this.bundle).ground){if(!this.snail&&this.state==="here")return this.fall();this.lost||=t,t-this.lost>3e3&&this.empty();return}if(this.lost=0,this.state==="way")this.crawl(i);else if(this.
state==="cloth")this.tidy(t);else if(this.state==="here"){if(this.asked)return this.asked=!1,this.open(!0);if(this.wish&&(t>this.wish||a.family.some(o=>o.pack.hands&&a.free(o,!0))))
return this.open(!0);i?.ready?!a.calm()&&!this.box.hush()&&this.waited>Mi.alone?this.open():this.snail&&t>this.stays?this.leave():this.snail&&this.rest(t):this.run(()=>this.home())}}enter(){
let t=this.world,a=t.standing(t.pets[0]).filter(l=>!l.hang&&!l.high&&l.x1-l.x0>190*t.unit),i=a.find(l=>l.key===t.pets[0].key)||a[0];if(!i)return;let o=t.unit,s=t.exits(i,1),n=s?i.x1+
26*o:i.x1-30*o,r=Math.max(i.x0+this.needs(),N(i.x0,i.x1,.52));this.route={key:i.key,to:Math.min(i.x1-40*o,Math.max(r,i.x1-Dg*o)),out:s};let h=()=>this.off?.snail===c?this.off:this,
c=new eo(t,{surface:i.key,x:n,look:{load:"bundle",q:0,eyes:"open",cap:0},pic:g1,mid:Vh.x,press:()=>h().take(),carry:{can:()=>h().loose,up:()=>h().lift(),move:(l,k)=>h().move(l,k),down:()=>h().
drop()},name:t.t("snailParcel"),z:3});this.snail=c,c.flip=!0,this.tucked=!1,this.state="way",this.edges(),!s&&(this.snail.sink=1,this.run(()=>this._(this.snail.over(900,l=>this.snail.
sink=1-l))))}needs(){let t=this.world.unit;return(O1+In)*t+Math.max(...this.world.pets.map(a=>this.far(a)+a.half))+4*t}far(t){let a=t.pack.hands&&t.pack.states.take?.[0];return a?(Ze(
t.pack,Dn,Tn,!0),Math.abs(ns(t.pack,a,0,Dn,this.snail&&!this.bundle?this.snail.flip?1:-1:-this.way)?.[0]||t.lays/t.cell)*t.cell):t.lays}edges(){let t=this.snail,a=t.ground,i=Vh.w*this.
world.unit;t.side=!a||!this.route.out?0:t.x+i>a.x1?1:t.x-i<a.x0?-1:0}crawl(t){let a=this.world,i=this.snail;if(!t?.ready)return this.run(()=>this.home());if(this.asked)return this.
run(()=>this.unload());if(i.x-this.route.to>4*a.unit)return this.run(()=>this.steps(Math.min(4,Math.ceil((i.x-this.route.to)/(M1*a.unit)))));this.run(()=>this.unload())}rest(t){let a=this.
snail;if(t<this.blinks||this.world.still||(this.blinks=t+2600+Math.random()*3400,this.tucked))return;let i=Math.random()<.4?Z([-1,1]):0;a.look={...a.look,eyes:"shut"},a.over(130,o=>o===
1&&this.snail===a&&(a.look={...a.look,eyes:"open",look:i}))}async steps(t,a=1){let i=this.snail,o=i.flip?-1:1;for(let s=0;s<t;s++){let n=i.x,r=this.world.unit;await this._(i.over(Yg/
a,h=>{let c=Math.round((1-Math.cos((h<.5?h*2:2-h*2)*Math.PI))*2);i.x=n+o*r*(h<.5?c:M1-c),i.look={...i.look,s:c/4,f:Math.floor(I()/80)%60,sway:h>.2&&h<.45?-1:h>.7&&h<.95?1:0},this.edges()}))}
i.look={...i.look,s:0,sway:0}}async wakes(){this.tucked=!1,await this.pose({cap:0,peek:1,eyes:"open"},420),await this.pose({look:1},260);for(let[t,a]of[[.65,130],[.35,130],[.2,110],
[0,60]])await this.pose({q:t,look:0,peek:0},a)}async turn(){let t=this.snail;for(let[a,i]of[[.2,90],[.35,90]])await this.pose({q:a},i);t.flip=!t.flip,await this.pose({q:.2},90),t.look=
{...t.look,q:0}}take(){let t=this.world;if(t.touched=I(),!this.held){if(this.state==="here")return this.open(!0);this.state!=="way"||this.asked||(this.asked=!0,!(this.bundle||!this.
box.due()?.ready||this.snail.y!==null)&&(this.stop(),this.run(()=>this.unload())))}}get loose(){return!this.opens&&(this.state==="here"?!this.busy:!this.bundle)}lift(){let t=this.world,
a=this.snail,i=this.bundle,o=a.y??a.ground.y;if(this.stop(),Object.assign(this,{held:!0,tucked:!0}),Object.assign(a,{y:o,side:0}),a.el.classList.add("pxm-held"),a.el.style.zIndex=5,
t.sounds.effect("hop",{x:a.x,loud:.4,pitch:1.2}),i){this.state="way",this.wish=0;let s=i.x;i.el.style.pointerEvents="none",i.look={flat:0,sway:0,ears:0,string:0},i.over(150,n=>{i.x=
N(s,a.x,n),i.lift=(i.ground.y-a.y+Xh*t.unit)*n,n===1&&this.pack()})}this.run(async()=>{for(let[s,n]of[[.35,50],[.65,60]])await this.pose({q:s,eyes:"wide",look:0},n);await this.pose(
{q:1,eyes:"open",cap:4},500),await this.pose({cap:0,peek:1},0)})}pack(){this.bundle&&(this.bundle.remove(),this.bundle=null,this.snail.look={...this.snail.look,load:"bundle"})}move(t,a){
let i=this.snail;this.held&&(i.look={...i.look,sway:Math.abs(t-i.x)>2?Math.sign(i.x-t)*(i.flip?-1:1):0},Object.assign(i,{x:t,y:a}),this.world.wake())}under(t,a){let i=this.world,o=i.
standing(i.pets[0]).filter(n=>!n.hang&&n.x1-n.x0>60*i.unit),s=n=>Math.max(n.x0-t,t-n.x1,0);return o.filter(n=>!s(n)&&n.y>=a-3).sort((n,r)=>n.y-r.y)[0]||o.sort((n,r)=>s(n)-s(r)||Math.
abs(n.y-a)-Math.abs(r.y-a))[0]}drop(){let t=this.world,a=this.snail,i=t.unit;if(!this.held)return;t.touched=I(),this.stop(),this.pack(),this.held=!1,a.el.classList.remove("pxm-held"),
a.el.style.zIndex=this.state==="home"?0:3;let o=this.under(a.x,a.y);if(!o)return this.clear();a.surface=o.key;let s={x:a.x,y:a.y},n=A(a.x,o.x0+24*i,Math.max(o.x0+24*i,o.x1-24*i)),r=Math.
max(0,o.y-a.y);this.route={key:o.key,to:n,out:t.exits(o,1)},this.run(async()=>{await this._(a.over(Math.max(80,Math.sqrt(2*r/v1)*1e3),h=>{a.x=N(s.x,n,Math.min(1,h*1.5)),a.y=N(s.y,a.
ground?.y??o.y,r?h*h:h)})),a.y=null,t.sounds.effect(r>60?"bundle":"step",{x:a.x,loud:.5}),r>60&&this.dust(a.x,7);for(let[h,c]of[[3,60],[2,60],[-1,70],[0,60]])await this.pose({sag:h,
cap:0,peek:0,q:1},c);await this.wakes(),this.state==="home"&&await this.home()})}pose(t,a){return this.snail.look={...this.snail.look,...t},this.wait(a)}async unload(){let t=this.world,
a=this.snail,i=t.unit,o={flat:0,sway:0,ears:0,string:0},s=k=>k<0?a.x-a.ground.x0:a.ground.x1-a.x;t.sounds.effect("snailbell",{x:a.x,loud:.6}),this.tucked&&await this.wakes(),await this.
pose({eyes:"glad"},this.asked?160:520),s(a.flip?-1:1)<this.needs()&&s(a.flip?1:-1)>s(a.flip?-1:1)&&await this.turn();let n=this.way=a.flip?-1:1,r=A(a.x+n*O1*i,a.ground.x0+16*i,a.ground.
x1-16*i);await this.room(r,n),await this.pose({eyes:"open",sag:1,sway:-1},110),await this.pose({sag:2,sway:-2,eyes:"shut"},230),this.put(a.x-n*i,o);let h=this.bundle;h.lift=Xh*i,a.
look={...a.look,load:"",sag:-1,sway:0,eyes:"open",look:1},t.sounds.effect("whoosh",{x:a.x,loud:.4,pitch:1.5});let c=h.x;await this._(h.over(500,k=>{h.x=N(c,r,k),h.lift=i*(N(Xh,0,k*
k)+42*q(k)*(1-k*.3)),h.look={...o,sway:(k<.6?-2:1)*-n,flat:k>.15&&k<.85?-2:0,ears:k>.55?-2:1},k>.25&&a.look.sag&&(a.look={...a.look,sag:0})})),t.sounds.effect("bundle",{x:r,loud:.8}),
this.dust(r,9);for(let[k,f,u]of[[5,0,60],[4,3,60],[1,4,50],[-2,1,70],[-1,-2,60],[1,-1,60],[0,0,60]])h.look={...o,flat:k,ears:f,string:k<5?n:0},await this.wait(u);h.look={...o,string:n},
this.state="here",this.asked||await this.pose({eyes:"glad"},700),this.stays=I()+Hg,a.look={...a.look,eyes:"open",look:1};let l=t.family.filter(k=>t.free(k)&&k.key===a.surface).sort(
(k,f)=>Math.abs(k.x-r)-Math.abs(f.x-r))[0];l&&!l.busy&&!this.asked&&l.say(t.t("snailHere"),null,2600)}leave(){let t=new e(this.world,null),{snail:a,route:i,tucked:o}=this;Object.assign(
t,{snail:a,route:{...i},tucked:o}),this.snail=null,this.off=t,t.run(()=>t.home())}fall(){let t=this.world,a=this.bundle,i=t.unit,o=a.low??0,s=this.under(a.x,o);if(!s)return;let n=a.
x,r=A(a.x,s.x0+16*i,Math.max(s.x0+16*i,s.x1-16*i)),h=Math.max(0,s.y-o);a.surface=s.key,a.y=o,this.run(async()=>{await this._(a.over(Math.max(80,Math.sqrt(2*h/v1)*1e3),l=>{a.x=N(n,r,
Math.min(1,l*1.5)),a.y=N(o,a.ground?.y??s.y,h?l*l:l)})),a.y=null,t.sounds.effect("bundle",{x:r,loud:.6}),this.dust(r,7);let{look:c}=a;for(let[l,k]of[[4,60],[1,50],[-2,70],[0,0]])a.
look={...c,flat:l},await this.wait(k)})}async room(t,a){let i=this.world,o=i.family.filter(n=>n.key===this.snail.surface&&i.free(n,!0)&&Math.abs(n.x-t)<n.half+34*i.unit);if(!o.length||
i.still)return;let s=o.map((n,r)=>new Promise(h=>n.go(async()=>{let[c,l]=n.range();await n.walk(A(t+a*(n.half+(42+24*r)*i.unit),c,l)),n.dir=-a,h(),n.loop(n.pick("quiet")),await n.wait(
2600)},"moment")));await Promise.race([this._(Promise.all(s)),this.wait(2500)])}put(t,a){let i=this.world,o={surface:this.snail.surface,x:t,look:a,pic:Qh,mid:Co.x};this.bundle=new eo(
i,{...o,press:()=>{i.touched=I(),this.open(!0)},name:i.t("snailParcel"),z:3})}dust(t,a=8){let i=(this.bundle||this.snail).ground,o=this.world,s=o.unit;if(!(!i||o.still))for(let n=0;n<
a;n++){let r=Ft("div","pxm-extra",o.layer),h=n%2?1:-1,c=(12+Math.random()*12)*s,l=(k,f)=>`translate(${zt(t+h*k)}px,${zt(i.y-f)}px)`;r.style.cssText=`width:${2*s}px;height:${2*s}px;\
background:${n%3?"#e9edf5":"#b9c2d4"}`,r.animate([{transform:l(8*s,2*s),opacity:1},{transform:l(c*.8,(4+Math.random()*4)*s),opacity:1},{transform:l(c,3*s),opacity:0}],{duration:380+
Math.random()*200,easing:"ease-out"}).onfinish=()=>r.remove()}}open(t=!1){let a=this.world,i=this.bundle;if(this.state!=="here"||this.busy&&!this.opens)return;if(this.opens)return this.
hurry();let o=(f,u)=>Math.abs(f.x-i.x)-Math.abs(u.x-i.x),{x0:s=i.x,x1:n=i.x}=i.ground||{},r=(this.way<0?i.x-s:n-i.x)-In*a.unit,h=a.family.filter(f=>f.pack.hands&&f.pack.states.take&&
!f.gone&&r>this.far(f)+f.half-4&&a.reach(f).some(u=>u.key===i.surface)),c=h.filter(f=>a.free(f,!0)).sort(o);if(!c.length&&h.length&&!a.still&&!this.wish){if(!t)return;this.wish=I()+
5e3,i.over(420,f=>i.look={...i.look,sway:f<1?Math.round(2*Math.sin(f*4*Math.PI)):0});return}this.wish=0;let l=null,k=this.box.open(f=>(l=c.find(u=>u.pack===f)||c.find(u=>u.key===i.
surface)||c[0],l||a.family.find(u=>u.pack===f)||a.family[0]));if(this.opener=l,this.opens={loot:k,pet:k.pet,run:0,given:!1},!l||a.still)return this.hurry();l.go(async()=>{if(!await this.
meet(l))return this.hurry();let f=l.scene=new me(l);await f._(this.unpack(f,k));let u=k.find?ek.indexOf(ba(k.find.thing)):-1;f.close(),l.scene===f&&(l.scene=null),this.opens=null,this.
run(()=>this.home()),await l.act(u>0?"party":"happy")},"secret"),l.asked=t,this.opens.run=l.run}async meet(t){let a=this.bundle,{way:i}=this,o=a.x+i*In*this.world.unit;return t.approach(
{surface:a.surface,x:o,live:!0},this.far(t),i)}async unpack(t,a){let i=this.world,o=t.pet,s=this.bundle,n=this.snail,{u:r}=t,{find:h}=a,c=h?ek.indexOf(ba(h.thing)):-1,l=c>1?ak[c]:"",
k=Math.sign(o.x-s.x),f=t.ground.y+r,u=o.pack.states.take[0],d=H=>s.look={flat:0,sway:0,ears:0,string:0,...H},w=H=>n&&(n.look={...n.look,load:"",...H});w({eyes:"open",look:1}),o.hush(),
o.dir=-k;let p=!0,m=()=>{let{id:H,f:B}=o.player,W=o.pack.total(H),R=ns(o.pack,H,H===u?A(B,0,W-1):B%W,Dn,o.dir);return R&&[o.x+(o.mirrored?-1:1)*R[0]*o.cell,o.y-(R[1]+1)*o.cell]};t.
line("#f2b84a",r,()=>{if(!p)return null;let H=m(),B=H&&f-H[1]>5*r;return B&&s.look.string&&d({...s.look,string:0}),B?[s.x+(s.look.sway+k*4)*r,f-(13-s.look.flat)*r,...H]:[0,-90,1,-90]},
null,"#8a4a1c"),await t.play(u,{item:Dn,skip:!0,rate:1.6}),t.set(o.pack.moves.carry.id,{item:Dn,had:!0,steady:!0,rate:.7});let y=o.x,g=async(H,B,W)=>{i.sounds.effect("strain",{x:s.
x,loud:.5,pitch:1+B/30,asked:o.asked}),await t.carry(H,R=>{let D=Q(Math.min(1,R*1.5));o.x=y+k*B*r*D;let P=W&&R>.45?Math.floor(R*H/45)%2?1:-1:0;d({sway:k*Math.round(3*D)+P,flat:-Math.
round(3*D),light:l&&R>.3?l:""})})},b=async()=>{i.sounds.effect("boing",{x:s.x,loud:.4,pitch:1.4});let H=o.x;t.carry(200,B=>o.x=N(H,y,Q(B)));for(let[B,W,R]of[[-3,2,60],[2,-1,60],[-2,
1,60],[1,0,60],[0,0,60]])d({sway:B*k,flat:W,light:l}),await t.wait(R)},v=c>1?this.audience(o,s.x):[];if(c>1){w({eyes:"wide"});let H=this.shine(t,s.x,f-12*r,l,c);if(await g(420,4),await b(),
c>3){i.sounds.effect("drumroll",{x:s.x,loud:.7,asked:o.asked});for(let B of[4,7])await t.carry(210,W=>{s.lift=B*r*q(W),d({flat:W>.1&&W<.9?-2:0,ears:W>.5?-2:2,light:l})}),i.sounds.effect(
"bundle",{x:s.x,loud:.5}),d({flat:4,ears:2,light:l}),await t.wait(80);await g(620,7,!0),await t.wait(170)}else await g(c>2?520:380,6,c>2);H()}else await g(360,5);p=!1,i.sounds.effect(
"unknot",{x:s.x,loud:.8,asked:o.asked});let _=m()||[o.x,o.y-12*r];this.string=new eo(i,{surface:s.surface,x:_[0],pic:()=>Yn,mid:Yn.w>>1,z:1});let{string:O}=this,x=f-_[1];O.over(420,
H=>{O.x=N(_[0],s.x+k*34*r,H),O.lift=N(x,0,H*H)+10*r*q(H)}),t.set(o.has("happy")?"happy":o.idle());let j=o.x;t.carry(300,H=>o.x=N(j,y,H)+k*4*r*q(H)),d({flat:5,ears:4,light:l}),t.burst(
s.x,f-16*r,["#8fe9da","#46bfb4","#fff6dc"],6+3*Math.max(0,c),(22+6*Math.max(0,c))*r,2*r),await t.wait(70),this.inside=new eo(i,{surface:s.surface,x:s.x,look:{open:0,inside:!0},pic:Qh,
mid:Co.x,z:3}),s.el.before(this.inside.el);let M=H=>{this.inside.look={open:H,inside:!0},s.look={open:H}};for(let[H,B]of[[0,60],[.22,50],[.5,50],[.62,70],[.5,60],[.55,90]])M(H),await t.
wait(B);let C=H=>f-N(13,3,H)*r+r,S=async(H,B)=>{let W=H.h*r,R=t.prop(H,s.x,C(.55));return this.inside.el.after(R.el),R.el.style.zIndex=3,R.at(s.x,C(.55),W),M(.62),i.sounds.effect("\
hop",{x:s.x,loud:.45,pitch:B,asked:o.asked}),await t.carry(130,D=>R.at(s.x,C(.55),W*(1-Q(D)))),M(.5),R.el.style.zIndex=5,R},F=[];for(let H=0;H<a.snacks.length;H++){let B=await S(o.
pack.thing(a.snacks[H].id),1.1+H*.16);F.push(this.keep(t,B,o,C(.55))),await t.wait(110)}for(let H=0;H<a.coins;H++){let B=await S(Ne,1.5+H*.12);F.push(this.toss(t,B,H,k,C(.55),f)),await t.
wait(120)}if(h&&t.set(o.pick("quiet")),h)await this.reveal(t,h,c,{base:f,wide:M,lip:C,watch:v,eyes:w});else{i.sounds.effect("unfold",{x:s.x,loud:.5});for(let[H,B]of[[.75,60],[1,70],
[.88,60],[1,60]])M(H),await t.wait(B);w({eyes:"glad"})}await t.all(F),a.coins&&await t.wait(250)}keep(t,a,i,o,s=this.bundle.x,n=!1){let{u:r}=t;return t.carry(480,h=>{let c=Q(h),l=i.
y-i.pack.body.h*i.cell*.3;a.at(N(s,i.x,c),N(o,l,c)-26*r*q(h)),n&&(a.el.style.transform+=" scaleX(-1)"),h>.62&&(a.el.style.zIndex=0)}).then(()=>a.away(0))}async toss(t,a,i,o,s,n){let r=this.
world,{u:h}=t,c=this.bundle.x,l=c-o*(26+i*9)*h,k=-1;await t.carry(560,u=>{let d=Math.floor(u*14)%E1.length;if(d!==k){let w=E1[k=d];re(a.el,Ne.w,Ne.h,Array.from({length:Ne.w*Ne.h},(p,m)=>{
let y=m%Ne.w-(Ne.w-w.w>>1);return y>=0&&y<w.w?w.px[Math.floor(m/Ne.w)*w.w+y]:null}))}a.at(N(c,l,u),N(s,n,u*u)-40*h*q(u))}),a.away(0);let f=r.things.coin(t.pet,l,{on:this.bundle.surface,
alt:1});r.things.kick(f,0,150),V(()=>r.things.pick(f,t.pet.asked),520+i*130)}audience(t,a){let i=this.world.pets.filter(o=>o!==t&&this.world.free(o)&&!o.roof&&!o.asleep);for(let o of i)
o.go(async()=>{o.dir=Math.sign(a-o.x)||o.dir,o.loop(o.pick("quiet")),await o.wait(9e3)},"moment");return i}shine(t,a,i,o,s){let n=!0,r=0;return(async()=>{for(;n;)this.spark(t,a,i,Z(
[o,"#fff6dc","#ffffff"]),14),await t.wait(Math.max(45,150-12*++r-10*s))})(),()=>n=!1}spark(t,a,i,o,s){let{u:n}=t,r=Math.random()*Math.PI,h=s*(.6+Math.random()*.8)*n;t.bit(a,i,{color:o,
size:Z([n,2*n]),to:[[Math.cos(r)*h,-Math.sin(r)*h-4*n],[Math.cos(r)*h*1.3,-Math.sin(r)*h-2*n,0]],ms:420+Math.random()*380,easing:"ease-out"})}async reveal(t,a,i,{base:o,wide:s,lip:n,
watch:r,eyes:h}){let c=this.world,l=t.pet,{u:k}=t,{x:f}=this.bundle,u=ak[i],d=Jc(a.pack,a.kind,a.thing),w=d.h*k,p=Lg[i],m=Math.round(Math.max(12,d.h*.55)),y=t.prop(d,f,n(.55));this.
inside.el.after(y.el),y.el.style.zIndex=3,y.at(f,n(.55),w),await t.wait(i>2?200:90),p.rays&&this.rays(t,f,m,p.rays,u,p.ms+500),c.sounds.effect(`find${i+1}`,{x:f,loud:.65+i*.05,asked:l.
asked});let g=!1;await t.carry(i>2?520:400,b=>{let v=W1(b),_=N(.55,1,A(b*1.4-.2,0,1));s(_),y.at(f,n(_)-(5+i)*k*q(b),w*Math.max(0,1-Math.min(1,v*1.05))),b>.55&&!g&&(g=!0,c.sounds.effect(
"unfold",{x:f,loud:.45}),y.el.style.zIndex=5)}),s(1),y.at(f,n(1));for(let b=0;b<p.sparks;b++)t.wait(b*(p.ms/p.sparks)*.7).then(()=>this.spark(t,f+(Math.random()-.5)*d.w*k,o-Math.random()*
w,Z([u,"#fff6dc","#ffffff"]),12+4*i));if(i>2){c.sounds.effect("pop",{x:f,asked:l.asked});for(let b=0;b<(i>3?46:24);b++){let v=o-w*.6,_=(Math.random()-.5)*(i>3?190:130)*k,O=(30+Math.
random()*(i>3?70:40))*k,x=o-v-1.25*k;t.bit(f,v,{color:Z([u,"#ffd34d","#ff5f6d","#5fd38a","#6ea0ff","#ffffff"]),size:2.5*k,to:[[_*.45,-O*.85],[_*.65,-O],[_*.82,-O*.7],[_,x],[_,x,0]],
ms:1100+Math.random()*700})}}t.bit(f,o-Math.max(w+15*k,(m+p.rays*.9)*k),{text:c.line(a.thing.name),color:i>3?"#ffffff":u,size:Math.max(15,9*k),to:[[0,-9*k],[0,-11*k],[0,-12*k,0]],ms:p.
ms+900,easing:"ease-out"}),h({eyes:i>2?"wide":"glad"});for(let b of r)b.go(()=>b.act(i>2?"party":"happy"),"moment");await t.wait(p.ms),await this.give(t,y,d,a,n(1)),h({eyes:"glad"})}rays(t,a,i,o,s,n){
if(t.still)return;let r=2*o+1,h=o+i,c=()=>Array(r*h).fill(null),l=t.prop({w:r,h,px:c()},a,t.ground.y+t.u);l.el.style.zIndex=0;let k="";t.carry(n,f=>{let u=Math.round(o*Math.min(1,W1(
Math.min(1,f*5)),(1-f)*6)),d=Math.floor(f*n/90),w=`${u} ${d}`;if(w===k||u<4)return;k=w;let p=Fg(u,d*.05,s),m=c(),y=o-u;p.px.forEach((g,b)=>{let v=y+Math.floor(b/p.w);g&&v<h&&(m[v*r+
y+b%p.w]=g)}),re(l.el,r,h,m)}).then(()=>l.away(0))}place(t,a){let[i,o]=a.at||[0,t.pack.body.h*(a.how==="colours"?1.15:.8)];return[t.x+(t.mirrored?-1:1)*i*t.cell,t.y-(o-1)*t.cell]}async give(t,a,i,o,s){
let n=this.world,{u:r}=t,{x:h}=this.bundle,c=n.family.find(p=>p.pack===o.pack)||t.pet,l=!c.gone&&!c.roof&&this.box.look(o),k=()=>{this.opens.given=!0,this.tries(c,o,l)};if(!l)return this.
opens.given=!0,this.keep(t,a,c,s);let f=()=>this.place(c,i),u=c.mirrored;n.sounds.effect("hop",{x:h,loud:.45,pitch:.9,asked:t.pet.asked}),await t.carry(i.how==="worn"?480:560,p=>{let[
m,y]=f();a.at(N(h,m,Q(p)),N(s,y,Q(p))-30*r*q(p)),u&&p>.5&&(a.el.style.transform+=" scaleX(-1)")});let[d,w]=f();if(i.how==="colours"){let p=o.thing.swatch;await t.carry(220,m=>a.at(
d,w,0,Math.PI*.8*Q(m))),n.sounds.effect("splash",{x:d,loud:.6});for(let m=0;m<22;m++){let y=(Math.random()-.5)*c.half*1.6;t.bit(d+y*.4,w,{color:p,size:Z([2,3])*r,delay:m*14,to:[[y,
c.pack.body.h*c.cell*.6],[y*1.1,w===void 0?0:c.y-w,1],[y*1.1,c.y-w,0]],ms:480,easing:"ease-in"})}await t.wait(230),k(),t.carry(260,m=>a.at(d,w,0,Math.PI*.8*(1-Q(m)))).then(()=>(a.el.
style.zIndex=0,t.carry(300,m=>a.at(d,N(w,c.y-c.pack.body.h*c.cell*.3,m*m))).then(()=>a.away(0))));return}n.sounds.effect("dressed",{x:d,loud:.6}),i.how==="costume"&&t.burst(d,c.y-c.
pack.body.h*c.cell*.5,["#ffffff","#e9edf5",ak[ek.indexOf(ba(o.thing))]],26,34*r,3*r),k(),a.away(0),c.wobble(.1)}hurry(){let{loot:t,pet:a,run:i,given:o}=this.opens,s=this.world,{find:n}=t;
if(this.opens=null,n&&!o){let h=s.family.find(l=>l.pack===n.pack),c=h&&!h.gone&&this.box.look(n);c&&this.tries(h,n,c)}a?.run===i&&i&&!a.dead&&a.go(()=>a.act(n?"party":"happy"),"mom\
ent");let r=[n&&n.thing.name,t.coins&&s.t("coins",{n:t.coins}),...t.snacks.map(h=>h.name)].filter(Boolean);if(a&&!a.dead&&s.news(a,s.t("snailBrought",{what:r.map(h=>s.line(h)).join(
", ")}),"looks"),!!this.bundle){if(this.bundle.look={open:1},s.sounds.effect("unfold",{x:this.bundle.x,loud:.5}),this.inside?this.inside.look={open:1,inside:!0}:(this.inside=new eo(
s,{surface:this.bundle.surface,x:this.bundle.x,look:{open:1,inside:!0},pic:Qh,mid:Co.x,z:3}),this.bundle.el.before(this.inside.el)),!this.string){let{surface:h,x:c}=this.bundle;this.
string=new eo(s,{surface:h,x:c+this.way*34*s.unit,pic:()=>Yn,mid:Yn.w>>1})}this.run(()=>this.home())}}tries(t,a,i){t.tryOn(i),this.trial={q:t,find:a,until:I()+_1}}tried(t){let{q:a,
find:i,until:o}=this.trial,s=this.world;if(a.dead||!a.tries)return this.trial=null;if(!(t<o||!s.free(a,!0)&&t<o+4*_1)){if(this.trial=null,!s.free(a,!0)||s.still)return a.tryOn(null),
this.kept(a,i);a.go(async()=>{let n=a.scene=new me(a);await n._(this.change(n,a,i)),n.close(),a.scene===n&&(a.scene=null),this.kept(a,i),await a.act("happy")},"moment")}}kept(t,a){
let i=this.world;i.news(t,i.t("snailKept",{what:i.line(a.thing.name)}),"looks","",()=>this.box.wear(a))}async change(t,a,i){let o=this.world,{u:s}=t,n=Jc(i.pack,i.kind,i.thing),[r,
h]=this.place(a,n),c=a.y-a.pack.body.h*a.cell*.5;if(n.how==="colours"){a.wobble(.2),o.sounds.effect("splash",{x:r,loud:.5,pitch:1.2});for(let k=0;k<26;k++){let f=k%2?1:-1,u=a.half+
(6+Math.random()*22)*s;t.bit(a.x+f*a.half*.7,c-Math.random()*a.half*.6,{color:i.thing.swatch,size:Z([2,3])*s,delay:k*9,to:[[f*u*.5,-10*s],[f*u*.8,a.y-c],[f*u*.8,a.y-c,0]],ms:460,easing:"\
ease-in"})}return a.tryOn(null),t.wait(540)}let l=t.prop(n,r,h);l.at(r,h),n.how==="costume"&&t.burst(a.x,c,["#ffffff","#e9edf5","#cfd6e6"],22,30*s,3*s),o.sounds.effect("dressed",{x:r,
loud:.45,pitch:.85}),a.tryOn(null),await this.keep(t,l,a,h,r,n.how==="worn"&&a.mirrored)}async home(){let t=this.world,a=this.snail,i=this.bundle,o=t.unit;if(this.asked=!1,!a){this.
state="cloth";return}if(this.state="home",a.el.style.zIndex=0,a.el.ariaLabel=t.t("snail"),this.tucked&&await this.wakes(),i){let h=a.flip?-1:1;i.lift=0,i.el.style.pointerEvents="no\
ne",await this.wait(350),a.look={...a.look,eyes:"open",look:1},await this.steps(1,1.8),await this.wrap(),a.look={...a.look,sag:1};let c=i.x;t.sounds.effect("hop",{x:i.x,loud:.4}),await this.
_(i.over(500,l=>{i.x=N(c,a.x-h*o,l),i.lift=o*((Xh+1)*l+40*q(l))})),i.remove(),this.bundle=null,a.look={...a.look,load:"cloth",sag:2,eyes:"shut"},await this.wait(110),await this.pose(
{sag:0,eyes:"glad"},650)}else a.look={...a.look,load:""};a.look={...a.look,eyes:"open",look:0};let s=a.ground;if(!s)return this.empty();let n=t.exits(s,1)||!t.exits(s,-1)?1:-1;n>0===
a.flip&&await this.turn(),this.route.out=t.exits(s,n);let r=()=>n>0?a.x>(a.ground?.x1??-1)+34*o*(this.route.out?1:-1):a.x<(a.ground?.x0??1e9)-34*o*(this.route.out?1:-1);for((n>0?s.
x1-a.x:a.x-s.x0)>Gg*o&&await this.slideOff(n);!r();)await this.steps(1,1.3);this.route.out||await this._(a.over(700,h=>a.sink=h)),this.empty()}async wrap(){let t=this.world,a=this.
bundle,i=t.unit;this.inside?.remove(),this.inside=null;for(let s of[1,2])t.sounds.effect("page",{x:a.x,loud:.35,pitch:.9+s*.15}),a.look={folds:s},await this.wait(150);let{string:o}=this;
if(o){let s=o.x;await this._(o.over(240,n=>(o.x=N(s,a.x,n),o.lift=14*i*q(n)+5*i*n))),o.remove(),this.string=null}a.look={folds:3},await this.wait(140)}tidy(t){let a=this.world,i=this.
bundle,o=a.family.filter(r=>a.free(r)&&(!r.busy||r.busy==="act")&&a.reach(r).some(h=>h.key===i.surface)),s=o.sort((r,h)=>(r.key!==i.surface)-(h.key!==i.surface)||Math.abs(r.x-i.x)-
Math.abs(h.x-i.x))[0];if(i.el.style.pointerEvents="none",a.still)return this.empty();if(this.lay||=t,this.opener&&!o.includes(this.opener)&&!this.opener.dead&&t-this.lay<6e3)return;
let n=o.includes(this.opener)?this.opener:s;!n||this.folds>t||(this.folds=t+12e3,n.go(async()=>{!await n.approach({surface:i.surface,x:i.x,live:!0},n.half+28*a.unit,Math.sign(n.x-i.
x))||this.bundle!==i||(n.loop(n.pick("quiet")),this.run(()=>this.fold(n)),await n.wait(1300),this.folds=0)},"moment"))}async fold(t){let a=this.world,i=this.bundle,o=a.unit;await this.
wrap();let{x:s,y:n}={x:i.x,y:i.ground?.y??t.y};a.sounds.effect("hop",{x:s,loud:.4}),await this._(i.over(480,r=>{let h=Q(r);i.x=N(s,t.x,h),i.lift=N(0,n-t.y+t.pack.body.h*t.cell*.3,h)+
26*o*q(r),r>.62&&(i.el.style.zIndex=0)})),this.empty()}async slideOff(t){let a=this.snail,i=this.world.unit,{x:o}=a,s=()=>(t>0?a.ground?.x1??o:a.ground?.x0??o)+t*36*i*(this.route.out?
1:-1);for(let[n,r]of[[.35,70],[.65,80],[1,160]])await this.pose({q:n},r);this.world.sounds.effect("whoosh",{x:o,loud:.4,pitch:.8}),await this._(a.over(A(Math.abs(s()-o)/i*5,900,2600),
n=>{a.x=N(o,s(),n*n),this.edges()}))}};var ao="#1d1420";var oo=(e,t,a)=>({w:e,h:t,px:Array.from({length:e*t},(i,o)=>a(o%e,Math.floor(o/e))||null)}),zg=(e,t)=>oo(e[0].length,e.length,(a,i)=>t[e[i][a]]),Gn=(e,t)=>Math.round(1.5*Math.sin(e*
.6+t)+.8*Math.sin(e*1.4+t*2)),Jh=(e,t)=>Math.max(0,Gn(e,t)-1),Ug=(e,t)=>e>=Jh(t,7)&&e<46-Jh(t,9)&&t>=Jh(e,3)&&t<27-Jh(e,6),ik=(e,t)=>e<15+Gn(t,1)?t<13+Gn(e,2)?0:1:e<30+Gn(t,4)?2:t<
14+Gn(e,5)?3:4,Kg=[[8,13],[7,16],[9,19],[13,20],[17,18],[20,16],[24,13],[28,10],[33,9],[37,12],[38,15]],Vg=[[31,18],[32,21],[41,17],[17,8],[28,17]];function Qg(e,t){if(Math.abs(Math.
abs(e-36)-Math.abs(t-19))<1&&Math.abs(t-19)<3)return"#d8432f";if(Kg.some(([o,s])=>(o===e||o+1===e)&&s===t))return"#c3392c";let a=t-4;if(a>=0&&a<8&&Math.abs(e-9)<=a*.7+1)return a<2?
"#ff8a3c":e<9?"#8f7f8a":"#5e5068";if(Math.hypot((e-23)/4,(t-13)/2)<1)return"#79b9dc";if(Math.hypot((e-11)/3,(t-21)/1.6)<1)return"#8ed2cd";if(e>35&&e<38&&t>3&&t<9)return t%2?"#dc524\
0":"#fff6e4";for(let[o,s]of Vg)if(Math.hypot(e-o,t-s)<1.9)return e<o?"#7fb05a":"#3f7a50";if(Math.min(e,t,45-e,26-t)<3)return"#e2c48a";let i=Math.hypot((e-23)/20,(t-13.5)/10.5)+.07*
Math.sin(e*.9)+.05*Math.sin(t*1.3);return i>1.03?"#a5cfc9":i>.95?"#8a6a42":(e*7+t*13)%23?"#ecd6a0":"#cfcb86"}var Xg=[[1,0],[-1,0],[0,1],[0,-1]];function A1(e){let t=(r,h)=>r>=0&&h>=
0&&r<46&&h<27&&Ug(r,h)&&e.includes(ik(r,h)),[a,i,o,s]=[46,0,27,0];for(let r=0;r<27;r++)for(let h=0;h<46;h++)t(h,r)&&([a,i,o,s]=[Math.min(a,h),Math.max(i,h),Math.min(o,r),Math.max(s,
r)]);return{...oo(i-a+3,s-o+3,(r,h)=>{let[c,l]=[a-1+r,o-1+h];return t(c,l)?[[1,0],[0,1]].some(([f,u])=>t(c+f,l+u)&&ik(c+f,l+u)!==ik(c,l))?"#b98f58":Qg(c,l):Xg.some(([f,u])=>t(c+f,l+
u))&&ao}),at:[a+(i-a+1)/2-46/2,26-s]}}var Bs=Array.from({length:5},(e,t)=>A1([t])),so=A1([0,1,2,3,4]),S1=(e,t,a)=>oo(e,t,(i,o)=>!i||!o||i===e-1||o===t-1?ao:a.some(([s,n])=>s===i||n===
o)?"#c9a66c":i<3||o<3?"#fbeac0":(i*i*3+o*o*7+i*o)%37?"#ecd6a0":"#d3b67c"),Hn=S1(25,28,[[-1,14]]),qh=S1(17,15,[[8,-1]]),R1=zg(["..kkkkk..",".kwwwwwk.",".kwkkkwk.","..kkwkk..","...kw\
k...","...kwk...","...kwk...","...kwk...","...kwk...","...kwk...","...kwk...",".kkkwkkk.","klllwlmmk","kllllmmmk","kllllmmdk","kllllmmdk","klllmmmdk",".kllmmdk.","..klmdk..","...kk\
k..."],{k:ao,w:"#b9783f",l:"#dfe7ee",m:"#a9b6c4",d:"#7d8a9b"}),Ss=["#7a5232","#94663f","#5f3f27","#b98452"],Pn=Array.from({length:7},(e,t)=>oo(74,13,(a,i)=>{let o=(a-36.5)/37,s=12.5-
i,n=t/6*11*(1-o*o)+(a%3?0:.8)-.4;return!t||s>n?null:s>n-1.4?Ss[3]:(a*5+i*3)%7?Ss[0]:Ss[2]})),io=["#74402a","#a8653a","#c98550"],Rs=["#d9952a","#ffc93f","#fff0ab"],ok=e=>e>4&&e<8||e>
25&&e<29,sk=e=>e===7||e===28?Rs[0]:Rs[1],No=oo(34,15,(e,t)=>!e||!t||e===33||t===14?ao:e>13&&e<20&&t<8?e===14||e===19||t===7||e>15&&e<18&&t>2&&t<5?ao:Rs[1]:ok(e)?sk(e):t<3?io[2]:t===
8||t===12?io[0]:io[1]),B1=oo(34,11,(e,t)=>{let a=[4,2,1,1,0,0,0,0,0,0,0][t];return e<a||e>33-a?null:e===a||e===33-a||!t||t===10?ao:ok(e)?sk(e):t<3?io[2]:t===6?io[0]:io[1]}),j1=oo(34,
15,(e,t)=>t<2&&(e<2-t||e>31+t)||t>14?null:!e||!t||e===33||t===1&&(e===1||e===32)?ao:e>2&&e<31&&t>3?"#3a2230":ok(e)?sk(e):t<3?io[2]:io[0]),C1=oo(28,7,(e,t)=>{let a=e-13.5,i=5.2*Math.
cos(a/10.5)+(e%4===1?1:0),o=6.5-t,s=(n,r)=>Math.abs(e-n)<2&&Math.abs(t-r)<2;return s(8,2)?e===7&&t===1?"#ffb3a6":"#e8503e":s(19,3)?e===18&&t===2?"#d8f6ff":"#4fc3e8":o>i?null:o>i-1?
Rs[2]:(e+t)%3?Rs[1]:Rs[0]});var Y1=["What is this?","Another piece!","And one more!","Only one is missing!","The last one!"],tl=[1,0,2,3,4],Zg=["#ecd6a0","#c9a66c","#fbeac0"],el=6,Jg=["#ffc93f","#ffe08a","#d9\
952a"],js=(e,t)=>e+Math.random()*(t-e),Cs=class{constructor(t,a,i,o){Object.assign(this,{s:t,p:a,picture:o,item:a.pack.hands&&a.pack.states.take?Ze(a.pack,i,o):""})}async fetch(t){
let{p:a}=this;await N1(a),this.item?a.item=this.item:this.hangs=Wi(this.s,this.picture,a),a.loop(a.pack.moves.carry.id,this.item?{item:this.item}:{}),await a.rise(),await D1(a,t()),
this.stands()}stands(){let{p:t}=this;this.item?t.loop(t.pack.moves.carry.id,{item:this.item,rate:.01,had:!0,steady:!0}):t.loop(t.idle())}get far(){let{p:t}=this;return this.item?t.
laid(this.item):t.half+this.picture.w/2*this.s.u}async lay(t){let{s:a,p:i}=this;return i.pack.turn==="dir"&&(i.dir=1),i.item=null,this.item?await i.play(i.pick("give"),{item:this.item,
...t}):await Ki(a,this.hangs,this.where(),[i.x+i.dir*this.far,a.ground.y],360,12),this.lies=a.prop(this.picture,i.x+i.dir*this.far,a.ground.y,"",{of:i}),this.hangs?.el.remove(),this.
hangs=null,i.loop(i.idle()),this.lies}async take(t=this.lies,a){let{s:i,p:o,item:s}=this,n=t.where(),r=s?o.apart(s):this.far,h=o.pack.turn==="dir"||o.x<n?1:-1;Math.abs(n-h*r-o.x)>2&&
await o.stride(A(n-h*r,...o.range()),o.pack.moves.walk),o.dir=h,s?(o.wait(60).then(()=>t.away(0)),await o.play(o.pick("take"),{item:s,...a}),o.item=s):(this.hangs=Wi(i,this.picture,
o),t.away(0)),this.stands()}where(){let{p:t}=this;return this.item?Kr(t,this.item):[Oe(t)[0],t.y-t.high*.3]}async throw(t,a,i=620,o=46){let{s,p:n}=this,r=this.where(),h=s.prop(this.
picture,...r,"pxm-front");return this.hangs?.el.remove(),this.hangs=n.item=null,s.sound("whoosh"),n.loop(n.idle()),await Ki(s,h,r,[t,a],i,o),h}async keep(){let{p:t}=this;await N1(t),
this.hangs?.el.remove(),this.hangs=t.item=null,await t.rise(),await t.walk(t.room())}},D1=(e,t)=>{let a=e.pack.moves.carry,i=A(t,...e.range()),o=Math.abs(i-e.x)/(a.speed*e.cell*e.pack.
fps(a.id));return e.stride(i,{...a,rate:A(o/3,a.rate||1,2.2)})},N1=async e=>{let t=e.nearer<0?e.range()[0]:e.range()[1];await(e.item?D1(e,t):e.walk(t,"run")),await e.duck(),await e.
wait(600)},G1=(e,t,a,i=8)=>e.burst(t,a,["#ffe08a","#fff6d8","#ffc93f"],i,24*e.u,2*e.u);async function qg(e,t,a){let i=e.pet,[o,s]=i.range(),n=i.x,r=new Cs(e,i,`map ${t}`,Bs[t-1]);e.
world.together.onStage(i,e),await e._(r.fetch(()=>i.free(A(n,N(o,s,.12),N(o,s,.88)))));let h=await e._(r.lay()),c=e.ground.y-h.h;a(),e.shot(i,h),G1(e,h.where(),c+h.h/2),e.sound("co\
in",{loud:.4}),e.says(i,Y1[t-1],2200),await e._(i.act(i.has("thinking")?"thinking":"meet")),e.endShot(),await e._(r.take()),await e.wait(300),await e._(r.keep())}async function t4(e,t,a){
let i=e.pet,{u:o}=e,s=e.invite(),n=g=>s.find(b=>b.pet.id===t[g]?.by&&g<4)?.pet||i,r=da(e,s),h=so.w+16;e.says(i,Y1[4],1800),await e.gather(s,h*o);let c=new Map(r.map(g=>[g,g.x])),l=A(
i.x+i.half+h/2*o,e.ground.x0+so.w/2*o,e.ground.x1-so.w/2*o),k=g=>Gt(g,l),f=Array.from({length:5},(g,b)=>new Cs(e,n(b),`map ${b+1}`,Bs[b]));for(let g of r)k(g);let u=r.map(g=>[g,tl.
map(b=>f[b]).filter(b=>b.p===g)]).filter(([,g])=>g.length);await e.all(u.map(async([g,b],v)=>{let _=async()=>{await g.wait(v*260),await b[0].fetch(()=>c.get(g)),k(g),b[0].stands()};
return g===i?_():s.find(O=>O.pet===g).do(_,15e3)})),e.shot(r);let d=[];for(let g of tl){let b=f[g],[v,_]=Bs[g].at,O=g===4,x=tl.slice(tl.indexOf(g)+1).map(M=>f[M]).find(M=>M.p===b.p),
j=g===3?0:_;if(d[g]=await e._(b.throw(l+v*o,e.ground.y-j*o,O?900:560,O?80:46)),O){let[M,C]=Bs[3].at;await e.carry(260,S=>d[3].at(l+M*o,e.ground.y-C*o*Q(S)-9*o*q(S)))}e.sound("page",
{loud:.6}),e.burst(l+v*o,e.ground.y-_*o-Bs[g].h/2*o,Zg,O?16:5,18*o,2*o),x&&(x.item?x.p.item=x.item:x.hangs=Wi(e,x.picture,x.p),x.stands()),await e.wait(O?200:260)}a();let w=e.prop(
so,l,e.ground.y,"pxm-front");for(let g of d)g.away(0);e.best(i,w),e.sound("tada"),G1(e,l,e.ground.y-so.h/2*o,26),e.says(i,"It fits!",2200);for(let g of s)g.do(b=>b.act("party"));await e.
_(i.act("party")),await e.wait(500),e.endShot(),await T1(e,w,"X",Hn.w/so.w);let p=e.prop(Hn,l-(so.w-Hn.w)/2*o,e.ground.y,"pxm-front");w.away(0),await e.wait(160),await T1(e,p,"Y",qh.
h/Hn.h);let m=e.prop(qh,p.where(),e.ground.y,"pxm-front"),y=new Cs(e,i,"map folded",qh);p.away(0),await e.wait(260),await e._(y.take(m));for(let g of s)g.free();await e._(y.keep())}
var T1=(e,t,a,i)=>{e.sound("rustle",{loud:.5});let{style:o}=t.el,s=o.transform;return o.transformOrigin=a==="X"?"0 100%":"50% 100%",e.carry(300,n=>o.transform=`${s} scale${a}(${N(1,
i,Q(n))})`)},e4=(e,t)=>{let a=Math.max(e.w,t.w),i=s=>a-s.w>>1,o=(s,n,r)=>n>=i(s)&&n<i(s)+s.w&&r>=0&&r<s.h?s.px[r*s.w+n-i(s)]:null;return{w:a,h:e.h+t.h,px:Array.from({length:a*(e.h+
t.h)},(s,n)=>o(e,n%a,Math.floor(n/a))||o(t,n%a,Math.floor(n/a)-e.h))}},I1=e4(B1,No);async function a4(e,t,a){let i=e.pet,{u:o}=e,s=e.invite(),n=da(e,s),r=new Cs(e,i,"spade",R1);e.says(
i,"Today we dig!",1800),await e.gather(s,(Pn[0].w+6)*o);let h=i.x;await e._(r.fetch(()=>h)),i.dir=1;let c=i.x+r.far,l=e.ground.y,k=e.prop(I1,c,l,"",{of:n,behind:!0}),f=e.prop(Pn[0],
c,l+o,"",{of:n,behind:!0});k.el.style.visibility="hidden";for(let b of s)b.do(async v=>(Gt(v,c),v.loop(v.idle())));let u=b=>({rate:A(i.pack.total(b)/i.pack.fps(b)/.8,1,3.4)});e.shot(
i,f);for(let b=1;b<=el;b++){let v=await e._(r.lay(u(i.pick("give"))));if(e.sound(b<el?"scrape":"knock"),f.show(Pn[b].px),b===el)break;for(let _=0;_<9;_++)e.bit(c+js(-6,6)*o,l-4*o,{
color:Ss[_%Ss.length],size:js(2,3.4)*o,ms:js(520,760),to:[[js(-14,14)*o,-js(16,40)*o],[js(-30,30)*o,0]]});await e._(r.take(v,u(i.pick("take")))),b===3&&e.react("laugh")}e.says(i,"C\
lonk?",1300);for(let b of s)b.do(v=>v.act("meet"));await e.wait(1200),await e._(r.take(r.lies,u(i.pick("take")))),await e._(i.walk(A(i.x-16*o,...i.range()),"carry")),i.dir=1;let d=await e.
_(r.lay());k.el.style.visibility="",e.sound("crumble",{loud:.6}),await k.up(1100),await e.wait(500);for(let b of[1.4,-1.4,1])await e.carry(120,v=>k.at(c+b*o*q(v),l));a(),e.sound("c\
reak");let w=e.prop(j1,c,l-(No.h-1)*o,"",{of:n,behind:!0}),p=e.prop(C1,c,l-(No.h-2)*o,"",{of:n,behind:!0}),m=e.prop(No,c,l,"",{of:n,behind:!0});for(let b of[m,p,w])f.el.before(b.el);
w.el.after(p.el),p.el.after(m.el),k.away(0);let y=e.glow(c,l,.5);e.shot(i,m,w,f),e.sound("tada"),e.burst(c,l-(No.h+4)*o,Jg,34,60*o,2.5*o),t.coins&&e.bit(c,l-34*o,{text:`+${20}`,color:"\
#ffd45e",size:Math.max(16,14*o),ms:2200,to:[[0,-26*o],[0,-32*o],[0,-36*o,0]]}),await e.wait(1700),e.says(i,"A hat for everybody!",2200),await e.all(n.map((b,v)=>i4(e,b,t,[c,l-No.h*
o],v*240))),e.best(i,m,w,f);for(let b of s)b.do(async v=>(await v.act("party"),await v.act("party")));await e._(i.act("party")),e.shot(i,m,w,f),await e._(i.act("party")),await e.wait(
700),e.endShot(),y(),e.sound("thump",{loud:.5}),w.away(0),p.away(0),m.away(0);let g=e.prop(I1,c,l,"",{of:n,behind:!0});f.el.before(g.el),await g.down(800);for(let b=el-1;b>=0;b--)f.
show(Pn[b].px),await e.wait(110);for(let b of s)b.free();await e._(r.take(d)),await e._(r.keep())}async function i4(e,t,a,i,o){await e.wait(o);let s=a.hat(t.pack.id);if(!s||!wn(t)||
t.gone)return;let n=pn(t,t.wears),r=Qa(t.pack,n,s),h=ks(t,r,n);if(!h)return;let c=e.prop(h,...i,"pxm-front");ua(t)<0&&(c.el.style.scale="-1 1"),e.sound("whoosh",{x:t.x}),await Ki(e,
c,i,[t.x+ua(t)*h.dx*t.cell,t.y-h.dy*t.cell],700,50),c.away(0),a.wear(t,r),e.burst(t.x,t.y-t.high,["#ffd45e","#ffffff"],8,22*e.u,2*e.u)}var al=class{constructor(t,a){Object.assign(this,
{world:t,tale:a})}async follow(t,a){let i=this.world,o=!i.still&&!i.calm()&&this.tale?.due(t);if(!o)return;await t.down(),t.scene?.close();let s=t.scene=new me(t);s.name="tornmap",
s.part=o;let n=()=>(s.told=!0,this.tale.tell(t,a,s));if(o>5){let r=i.surface("floor",t.x);r&&t.ground.place!=="floor"&&await s.jump(r,A(t.x,r.x0+t.half,r.x1-t.half))}await s._(o<5?
qg(s,o,n):o===5?t4(s,this.tale.parts,n):a4(s,this.tale,n))}};function H1(e,{from:t,up:a,move:i,down:o}){let s=e.onclick,n=null,r=!1;e.onclick=h=>{r||s?.(h)},e.onpointerdown=h=>{h.button||(r=!1,n={x:h.clientX,y:h.clientY,at:null},e.setPointerCapture(
h.pointerId))},e.onpointermove=h=>{if(!n)return;let c=h.clientX-n.x,l=h.clientY-n.y;if(!n.at){if(Math.hypot(c,l)<=6||(r=!0,n.at=t(),!n.at))return;a()}i(n.at.x+c,n.at.y+l)},e.onpointerup=
e.onpointercancel=()=>{let h=n;n=null,h?.at&&o(),V(()=>r=!1)}}var To=184,$n=132,Ln=To/2,Ba=$n-6,P1=new Map,rk=(e,t,a,i)=>{let o=(e<<24|t<<16|a<<8|i)>>>0,s=P1.get(o);return s||P1.set(o,s="#"+o.toString(16).padStart(8,"0").slice(0,i===255?6:8)),
s},Io=e=>Math.max(0,Math.min(1,e)),he=(e,t,a)=>Io((e-t)/(a-t)),Ae=e=>e*e*(3-2*e),xe=e=>4*e*(1-e),qt=(e,t,a)=>e+(t-e)*a;function ne(e){let t=new $s(To,$n);t.ox=Ln,t.oy=Ba,e(t);let[a,
i,o,s]=t.box;if(s=Math.min(s,Ba+1),o<a||s<i)return null;let n=o-a+1,r=s-i+1,h=Array(n*r);for(let c=0;c<r;c++)for(let l=0;l<n;l++){let k=((c+i)*To+l+a)*4,f=t.data;h[c*n+l]=f[k+3]?rk(
f[k],f[k+1],f[k+2],f[k+3]):null}return{w:n,h:r,px:h,x:Ln-a,y:Ba-i}}function Yo(e,t,a){let i=new $s(To,$n);i.ox=Ln,i.oy=Ba+Math.round(t),a(i),i.data.fill(0,To*4*(Ba+2)),e.paste(i,0,
0);let[o,s,n,r]=i.box;n>=o&&(e.box=[Math.min(e.box[0],o),Math.min(e.box[1],s),Math.max(e.box[2],n),Math.max(e.box[3],Math.min(r,Ba+1))])}function Fn(e,t,a){if(t<=.02)return;let i=new $s(
To,$n);i.ox=Ln,i.oy=Ba,a(i);let[o,s,n,r]=i.box;for(let h=Math.floor(s*t+Ba*(1-t));h<=Math.max(r,Ba);h++){let c=h>Ba?h:Math.round(Ba+(h-Ba)/t);if(!(c<0||c>=$n))for(let l=o;l<=n;l++){
let k=(c*To+l)*4,f=i.data;f[k+3]&&e.put(l-Ln,h-Ba,rk(f[k],f[k+1],f[k+2],f[k+3]))}}}function Ti(e,t=40){let a=null;return(i,o,s,n=0)=>{a||(a=new $s(t*2,t*2),a.ox=a.oy=t,e(a));let r=Math.
cos(n),h=Math.sin(n);o=Math.round(o),s=Math.round(s);for(let c=-t;c<t;c++)for(let l=-t;l<t;l++){let k=Math.round(l*r+c*h)+t,f=Math.round(c*r-l*h)+t,u=(f*a.w+k)*4;if(k<0||f<0||k>=a.
w||f>=a.h||!a.data[u+3])continue;let d=a.data;i.put(o+l,s+c,rk(d[u],d[u+1],d[u+2],d[u+3]))}}}function il(e,t,a,i,o,s){for(let n=0;n<t.length;n++)if(t[n]){let r=n%a;e.put(i+(s?a-1-r:
r),o+Math.floor(n/a),t[n])}}var ia=(e,t,a,i,o,s)=>e.ell(t,a,i>1.5?i+.35:i,o>1.5?o+.35:o,s);function zn(e,t,a,i,o,s,n=0){for(let r=0;r<2;r++){let h=((o/s+r/2+n*.37)%1+1)%1,c=a-h*i,l=Math.
round(5*Math.sin(Math.PI*h));for(let k=0;k<l;k++)e.rect(t+Math.round(Math.sin((c-k)/2.6+n)*1.6),c-k,h<.6?2:1,1,h<.55?"#ffffffcc":"#ffffff77")}}function $1(e,t,a,i,o,s){let n=(r,h,c)=>{
for(let l=0;l<=o*h;l++){let k=l/(o*h),f=i/2*h*Math.sin(Math.PI*Math.min(1,.3+k*.7)),u=Math.sin(k*4+s)*k*2.2;f>.3&&r.rect(Math.round(t+u-f),Math.round(a-l),Math.max(1,Math.round(f*2)),
1,c)}};e.part(r=>{n(r,1,"#e2542a"),n(r,.74,"#ff9a35"),n(r,.45,"#ffe07a")},"#8a2f1c")}var hk=15,ei=35,o4=31,no=5,Un=16,ta=-hk-no,s4=e=>{e.part(t=>ia(t,0,ta,ei+1,no+1,"#8a5a34")),ia(e,0,ta,ei-1,no-1,"#7cc8de")},n4=(e,t,a)=>{let i=Math.floor((e+1)*8),o=(e+1)*8-i<.13,s="\
#b97a48";return a===5||a===6||a===12||a===13?e<-.5?"#e8c070":e>.5?"#8a6430":"#c09448":o?Re(s,ii,.45):e<-.55?Re(s,"#fff0cf",.3):e>.6?Re(s,ii,.3):i%2?s:Re(s,"#fff0cf",.1)},r4=e=>{e.part(
t=>{for(let a=ta;a<=0;a++)for(let i=-ei;i<=ei;i++){let o=(a-ta)/-ta,s=i/qt(ei,o4,o);if(Math.abs(s)>1)continue;let n=Math.sqrt(1-s*s)*no,r=ta+n,h=(n-no)/2;a>=r&&a<=h-.15&&t.put(i,a,
n4(s,i,Math.round((a-r)/(h-r)*hk)))}}),e.part(t=>{for(let a=-ei-1;a<=ei+1;a++){let i=a/(ei+1),o=Math.sqrt(Math.max(0,1-i*i))*no;for(let s=0;s<3;s++)t.put(a,ta+o+s-1,s===0?"#ecc08a":
i>.5?"#96603a":"#d69a62")}}),e.part(t=>{t.rect(11,-16,10,11,"#f6f1f4"),t.rect(11,-16,2,11,"#ffffff"),t.rect(11,-9,10,2,"#6cc4ec"),t.rect(19,-16,2,11,"#d5cfe0")})},h4=(e,t,a)=>e.part(
i=>{ia(i,t,a,2.6,2.2,"#ffc83d"),i.put(t-1,a-1,"#fff0b0"),i.put(t,a-2,"#6fbf5a")},"#8a5a1c"),l4=(e,t,a,i,o=0)=>{for(let s=0;s<i;s++){let n=le(s*3+i)*2-1,r=le(s*7+i)*2-1,h=Math.round(
(1.5+o*2)*Math.sin((t+s*5)/Un*Math.PI*2));n*n+r*r<.8&&e.rect(n*30+h,a+r*3,2+le(s)*4,1,s%3?"#bfeaf4":"#ffffff")}},c4=(e,t)=>Math.round(.8*Math.sin(e/Un*Math.PI*2+t)),F1=(e,t,a)=>{s4(
e),l4(e,t,ta,13,a)},z1=(e,t,a)=>{for(let i=-ei+2;i<=ei-2;i++){let o=Math.sqrt(1-(i/(ei-1))**2)*(no-1);o>1&&e.rect(i,ta+o-2,1,3,"#8ed6e6")}for(let[i,o]of[[-28,0],[20,2],[27,4]])h4(e,
i,ta+2+(i===20?2:0)+c4(t,o)+(a?1:0));r4(e)},L1=hk+no+9,lk=[.26,.38,.5,.62],k4=e=>L1-lk.reduce((t,a)=>t+Ae(he(e,a,a+.08))*(L1/4+.75),0)+3*he(e,.72,.75)**2,f4=(e,t)=>{let a=he(t,.76,
.9);if(!(a<=0||a>=1))for(let i=0;i<9;i++){let o=i%2?1:-1;e.rect(o*(8+i*3+12*a),ta-14*xe(a)*(.5+le(i)*.7)+14*a*a,1,2,i%3?"#8ed6e6":"#ffffff")}},d4=(e,[t,a],i)=>{let o=ta-25+i;if(e<.13)
return[qt(t,0,Ae(he(e,0,.13))),a-12*xe(he(e,0,.13))-10*he(e,0,.13)];if(e<.2)return[0,qt(a-10,14,he(e,.13,.2)**2)];if(e<.26)return[0,qt(14,o,Ae(he(e,.21,.26)))];if(e<.8)return[0,o-3*
xe(lk.reduce((n,r)=>n||(e>r&&e<r+.09?(e-r)/.09:0),0))];let s=Ae(he(e,.8,1));return[qt(0,t,s),qt(o,a,s)-10*xe(s)]},u4=({t:e,f:t,bird:a})=>{let i=k4(e),o=e>.24,s=e>.24&&e<.79,[n,r]=a?
d4(e,a.at,i):[0,0],h=c=>{a&&Yo(c,0,l=>{s&&l.line([[n,r+5],[n,Math.min(ta+i,0)]],"#a5743f");let k=a.draw(t*2);il(l,k.px,k.w,n-k.x,r-k.y,e<.8?a.at[0]<0:a.at[0]>0)})};return{far:ne(c=>{
o&&Yo(c,i,l=>F1(l,t,1)),h(c)}),near:ne(c=>{o&&Yo(c,i,l=>z1(l,t,1)),f4(c,e)})}},U1={ends:[36,36],wall:-ta-5,hop:34,seats:[{x:0,up:8,shared:-4},{x:19,up:12}],hit:[-36,ta-5,36,1],sound:"\
splash",ms:{in:5200,out:4200},cues:{in:[[600,"flap"],[1e3,"splash"],...lk.map(e=>[e*5200,"creak"]),[3900,"thump"],[4e3,"splash"],[4400,"flap"]],out:[[300,"flap"],[1300,"creak"],[2100,
"creak"],[3e3,"splash"],[3500,"flap"]]},loop:Un,calls:()=>({id:"quiet",nobird:!0}),with:(e,t,a)=>{let{pack:i}=e,o={fly:1,...e.player.dress},s=e.dir*-i.faces<0?1:-1,[n,r]=i.spot.bird(
o);return{bird:()=>a()&&{at:[t+s*n,r],draw:h=>({px:i.draw("bird",h%60,o),w:i.W,x:52,y:41})}}},pic:e=>e.k?u4(e):{far:ne(t=>F1(t,e.f,0)),near:ne(t=>{z1(t,e.f,0),!e.low&&(zn(t,-31,ta-
5,18,e.f,Un,1),zn(t,30,ta-5,20,e.f,Un,2))})}};var Fe=31,ol=-33,Ts=12,K1=6200,V1=Ti(e=>{e.wood(-23,-4,46,8,"#8a5a3a"),e.part(t=>ia(t,-23,0,3,4,"#c99a63")),ia(e,-23,0,1.6,2.2,"#a87848")}),nl=[[-12,5],[12,5],[-6,5],[7,5],[0,6]],Q1=nl.
map(([,e])=>Ti(t=>Kk(t,0,2,e,4,"#8b8794"),9)),X1=Ti(e=>e.wood(-9,-1,18,3,"#7a4a30"),14),sl=(e,t,a,i,o)=>{let s=t<i?1:-1;e.line([[t,a],[i,o]],"#8a5a3a"),e.line([[t+s,a],[i+s,o]],"#6\
e4530")},Z1=(e,t,a,i,o=0)=>{if(o)return J1(e,t,a-16,o);let s=Math.round(13*i);e.part(n=>{sl(n,t-s,a,t-1,a+ol),sl(n,t+s,a,t+1,a+ol)})},J1=Ti(e=>{e.part(t=>{sl(t,-1,16,-1,-17),sl(t,1,
16,1,-17)}),e.rect(-2,-8,5,1,"#d8c08a")},24),q1=Ti(e=>{e.part(t=>{ia(t,0,0,5,4,"#4a4e5c"),t.rect(-5,-3,11,2,"#6d7282"),t.rect(5,-1,3,1,"#6d7282"),t.rect(-3,1,1,2,"#7b8192")}),e.line(
[[-4,-4],[-2,-6],[2,-6],[4,-4]],"#9aa0ae")},12),Kn=-21,w4=e=>e.line([[Fe,ol+1],[Fe,Kn-6]],"#9aa0ae"),t2=(e,t)=>{let a=20+Math.round(1.5*Math.sin(t/Ts*Math.PI*4));for(let i=-a;i<=a;i++)
le(i*3)<1.15-Math.abs(i)/a&&e.put(Fe+i,1,"#ff9a3555")},e2=(e,t,a)=>{if(a<=0)return;let i=t/Ts*Math.PI*2,o=(13+1.6*Math.sin(i*2)+.8*Math.sin(i*3))*a;t2(e,t),o>3&&$1(e,Fe,-3,13*Math.
min(1,.4+a*.6),o,i);for(let s=0;s<3;s++){let n=(t/Ts+s/3)%1;a>.6&&n>.15&&e.put(Fe+(le(s)-.5)*12+Math.sin(n*6+s*2)*2,-12-n*20,n<.6?"#ffd45e":"#ff8a35")}},p4=(e,t)=>{t2(e,0);for(let a=-6;a<=
6;a++)e.rect(Fe+a,-5-(le(a)>.5?1:0),1,3,Math.sin(t/Ts*Math.PI*2+a*2)>0?"#ff8a35":"#a83a22")},y4=(e,t,{low:a,swing:i=0})=>{Z1(e,Fe,0,1),w4(e),q1(e,Fe+i,Kn),a||e2(e,t,1),X1(e,Fe,-3),
a&&p4(e,t),nl.forEach(([o],s)=>Q1[s](e,Fe+o,-1)),a||zn(e,Fe+9,Kn-3,14,t,Ts,1)},m4={log:[500,700],stones:[1400,520,130],sticks:[2350,560],poles:[2950,640],kettle:[3850,620],spark:[4750,
380]},Ns=(e,[t,a],[i,o],[s,n],r)=>{let h=(e-t)/a;return h<=0?null:h>=1?{x:s,y:n,t:1,since:e-t-a}:{x:qt(i,s,h),y:qt(o,n,h*h*.6+h*.4)-r*xe(h),t:h,since:0}},g4=(e,t,a,i)=>{if(i<=0||i>
380)return;let o=i/380;for(let s of[-1,1])ia(e,t+s*(a+8*o),-1-3*o,2.4*(1-o)+.6,2*(1-o)+.6,"#b9b2c6")},b4=({t:e,f:t,at:a})=>{let i=e*K1,o=m4,s=[a[0],a[1]],n=Ns(i,o.log,s,[0,-5],30),
r=Ns(i,o.sticks,s,[Fe,-3],26),h=Ns(i,o.poles,s,[Fe,0],20),c=Ns(i,o.kettle,s,[Fe,Kn],26),l=Ns(i,o.spark,s,[Fe,-6],18),k=(f,u)=>f<1?-Math.PI/2+Ae(f)*Math.PI*(u-.5):0;return{far:ne(f=>{
n&&(V1(f,n.x,n.y-(n.since&&n.since<180?3*xe(n.since/180):0),k(n.t,1)),g4(f,0,24,n.since))}),near:ne(f=>{if(h&&(h.t<1?J1(f,h.x,h.y-16*h.t,(1-h.t)*-Math.PI*2):Z1(f,Fe,0,Ae(he(h.since,
60,260)))),c){let u=c.t<1?0:3*Math.sin(c.since/90)*Io(1-c.since/900);c.t===1&&f.line([[Fe,ol+1],[Fe+u,Kn-6]],"#9aa0ae"),q1(f,c.x+u,c.y,c.t<1?c.t*Math.PI*2:0)}if(l?.t===1&&e2(f,t,Ae(
Io(l.since/700))*(1+.35*xe(Io(l.since/700)))),r&&X1(f,r.x,r.y,k(r.t,1)),nl.forEach(([u],d)=>{let[w,p,m]=o.stones,y=Ns(i,[w+d*m,p],s,[Fe+u,-1],24+d*3);y&&Q1[d](f,y.x,y.y-(y.since<140?
3*xe(y.since/140):0))}),l&&l.t<1){ia(f,l.x,l.y,1.6,1.6,"#ff9a35"),f.put(l.x,l.y,"#fff6cf");for(let u=1;u<5;u++)f.put(l.x-u*2,l.y-u*.6+u%2,u<3?"#ffd45e":"#ff8a35")}})}},a2={ends:[27,
46],wall:0,hop:22,side:-1,seats:[{x:0,up:6,own:!0,dir:1},{x:49,beside:!0,dir:-1},{x:-80,beside:!0,dir:1},{x:49,beside:!0,dir:-1,next:1}],treat:{f:78,from:[20,18],pic:ne(e=>e.part(t=>t.
rect(-2,-4,4,4,"#c8935a")))},hit:[-28,-14,47,1],sound:"knock",ms:{in:K1,out:5200},cues:{in:[[500,"pop"],[1200,"thump"],...nl.map((e,t)=>[1920+t*130,"step"]),[2350,"pop"],[2910,"kno\
ck"],[2950,"pop"],[3650,"knock"],[3850,"pop"],[4470,"clink"],[4750,"whoosh"],[5130,"fire"]],out:[[300,"whoosh"],[900,"clink"],[1500,"pop"],[2200,"pop"],[2700,"pop"],[3300,"pop"],[4700,
"pop"]]},loop:Ts,calls:(e,t)=>({id:e.pack.spot.unpacks[t],cycles:1}),asks:[8,25],with:(e,t)=>({at:[t,-40]}),pic:e=>e.k?b4(e):{far:ne(t=>{V1(t,0,-5),y4(t,e.f,e)})}};var Ii=-9,ro=34,ja=-60,Vn=-19,i2=[15,-12],s2=24,x4=6400,[M4,v4,O4,_4]=Cl("#a89a8a"),n2=e=>{e.part(t=>{for(let a=0;a<=9;a++){let i=30-Math.max(0,2-a)*2.5+Math.min(a,5)*.5;for(let o=-i;o<=
i;o++)t.put(o,Ii+a,a<2?_4:o<-i*.6&&a<6?O4:a>6||o>i*.7||le(o*3+a*11)>.9?M4:v4)}}),e.rect(-14,-5,9,1,"#80725f"),e.rect(8,-4,12,1,"#80725f")},W4=e=>{e.part(t=>{t.rect(ro,ja+4,2,-ja-5,
"#9aa0ae"),t.rect(ro,ja+4,1,-ja-5,"#d5d9e4"),t.rect(10,ja,25,2,"#9aa0ae"),t.rect(10,ja,25,1,"#d5d9e4"),t.rect(ro-1,ja,3,4,"#9aa0ae")}),e.block(28,-2,14,3,"#4a5568")},E4=(e,t)=>{e.part(
a=>{for(let i=0;i<8;i++){let o=3+i*1.15;for(let s=-o;s<=o;s++)a.put(2+s,ja-2+i,s<-o*.4?"#ff9a78":s>o*.5?"#a83a42":"#e2495b")}}),e.rect(-6,ja+6,17,1,t?"#fff0b0":"#7a2c36"),e.part(a=>a.
ell(2,ja+7,3,1.6,t?"#fff6cf":"#8a8698"),t?"#e0a030":void 0)},A4=(e,t)=>{e.part(a=>a.rect(ro-1,Vn-3,4,7,"#f1ecf4")),e.rect(ro,t?Vn-2:Vn+1,2,2,t?"#6fdc7a":"#c8485a")},S4=(e,t)=>{let a=ja+
8;e.poly([[-9,a],[13,a],[30,Ii],[-28,Ii]],"#ffe58a55"),e.poly([[-5,a],[9,a],[18,Ii],[-16,Ii]],"#fff0b055");for(let i=0;i<7;i++){let o=(t/s2+le(i))%1,s=.15+.75*le(i*5),n=qt(8,24,s);
o<.8&&e.put(2+(le(i*3)*2-1)*n+2*Math.sin(o*6.3+i),qt(a,Ii,s)-5*o,o>.15&&o<.65?"#ffffff":"#fff6cf99")}},r2=(e,t,a)=>{a&&S4(e,t),W4(e),E4(e,a),A4(e,a)},rl=(e,[t,a],[i,o],s)=>{if(s<=0)
return;let n=[qt(t,i,.55),Math.min(a,o)-10],r=c=>[0,1].map(l=>(1-c)**2*[t,a][l]+2*c*(1-c)*n[l]+c*c*[i,o][l]),h=Math.ceil(Math.hypot(i-t,o-a)*1.6);e.part(c=>{for(let f=0;f<=h*s;f++)
c.rect(...r(f/h).map(Math.round),2,2,"#ff6f91");let[l,k]=r(s).map(Math.round);c.rect(l-1,k-1,4,4,"#ff6f91"),c.rect(l-1,k-1,2,1,"#ffc2d2")},"#8a2450")},o2=(e,t,a,i)=>{let o=0;for(let s=0;s<
i;s++)o+=Ae(he(e,t+(a-t)*s/i,t+(a-t)*(s+.6)/i))/i;return 1-o},R4=[[.04,.36],[.42,.78],[.84,.92]],B4=(e,[t,a])=>Math.min(Ae(he(e,t,t+.05)),1-Ae(he(e,a-.04,a))),j4=({t:e,f:t,at:a})=>{
let i=16*o2(e,.12,.31,3),o=(4-ja)*o2(e,.5,.73,4),s=e>.89;return{far:ne(n=>{if(e>.49&&Yo(n,o,l=>r2(l,t,s)),e>.11&&Yo(n,i,n2),!a)return;let[r,h,c]=R4.map(l=>B4(e,l));r>0&&rl(n,a,[-26,
Math.min(4,Ii+i)],r),h>0&&rl(n,a,[8,Math.min(4,ja+o)],h),c>0&&rl(n,a,[ro-2,Vn],c)})}},h2={ends:[33,42],wall:0,hop:20,side:-1,seats:[{x:-1,up:9,own:!0,dir:1},{x:-36,beside:!0,dir:1}],
hit:[-33,Ii-1,42,1],sound:"knock",ms:{in:x4,out:5600},cues:{in:[[250,"whoosh"],[800,"scrape"],[1210,"scrape"],[1620,"scrape"],[2050,"thump"],[2700,"whoosh"],[3220,"creak"],[3580,"c\
reak"],[3950,"creak"],[4320,"creak"],[4700,"clang"],[5450,"whoosh"],[5700,"tick"]],out:[[450,"whoosh"],[620,"tick"],[1300,"whoosh"],[1700,"creak"],[2100,"creak"],[2500,"creak"],[3600,
"whoosh"],[4e3,"scrape"],[4500,"scrape"]]},loop:s2,flicks:{plays:"flick",ms:700,off:.5,cue:"tick"},tease:{by:"gus",plays:"snap",times:1,at:9,x:ro,when:e=>e.dark,mood:"lit",cue:"tic\
k"},calls:(e,t)=>({id:e.pack.spot.unpacks[t],cycles:1}),with:(e,t)=>({at:[t-Math.sign(t)*i2[0],i2[1]]}),pic:e=>e.k?j4(e):{far:ne(t=>{r2(t,e.f,e.mood==="lit"||!e.asleep&&e.mood!=="o\
ff"),n2(t)}),near:e.flick?ne(t=>rl(t,[14,Ii-12],[ro-2,Vn],e.flick)):null}};var Fa=41,ai=12,Ca=5,l2=[21,-10],fk=16,ck=7600,hl=["#f0567a","#fff6ea","#38b2c0"],c2=e=>Math.sqrt(Math.max(0,1-(e/Fa)**2))*Ca,k2=(e,t,a,i,o)=>{let s=-t-Ca;if(e.part(r=>ia(r,0,s,Fa*
a,Ca,"#ffd45e")),a<1||(ia(e,0,s,Fa-3,Ca-1.4,"#e8a83e"),i<=0))return;let n=.35+.65*i;ia(e,0,s+(1-i)*1.5,(Fa-3)*n,(Ca-1.4)*n,"#6cc4ec");for(let r=0;r<14;r++){let h=le(r*3+14)*2-1,c=le(
r*7+14)*2-1,l=Math.round(1.6*Math.sin((o+r*5)/fk*Math.PI*2));h*h+c*c<.75&&e.rect(h*34*n+l,s+c*2.6*n,2+le(r)*4,1,r%3?"#bfeaf8":"#ffffff")}},f2=(e,t,a)=>{let i=Math.round(Fa*a),o=Math.
max(1,t/3);e.part(s=>hl.forEach((n,r)=>{for(let h=-i;h<=i;h++){let c=c2(h/a),l=Math.round(-t-Ca+c+r*o),k=Math.round(o)+1;for(let f=0;f<k;f++)s.put(h,Math.min(0,l+f),f===0?Re(n,"#ff\
ffff",.65):f===1?Re(n,"#ffffff",.3):f>=k-1||h/i>.88?Re(n,"#3a1a50",.3):n)}})),t>9&&(e.rect(-24,-8,4,1,"#ffffff"),e.rect(-30,-9,2,1,"#ffffff"))},kk=(e,t,a)=>{e.part(i=>{ia(i,t,a,3.2,
2.2,"#ffd45e"),ia(i,t+2,a-4,2.2,2,"#ffd45e"),i.rect(t+4,a-4,2,1,"#ff8a35")},"#9a5a12"),e.put(t+3,a-5,ii),e.put(t-1,a-1,"#ffe99a")},d2=e=>Math.round(.8*Math.sin(e/fk*Math.PI*2)),C4=e=>{
for(let t=-Fa+4;t<=Fa-4;t++)e.rect(t,-ai-Ca+c2(t)-2,1,3,"#8edaf4")},N4=(e,t,a)=>{e.part(i=>{i.rect(t-5,a-3,10,2,hl[0]),i.rect(t-5,a-1,10,2,hl[1]),i.rect(t-5,a+1,10,2,hl[2])}),e.rect(
t-1,a-3,2,6,"#ffd45e")},Ys=[.26,.35,.44,.53],ll=.05,Is=[.66,.86],T4=e=>{let t=0;for(let i of Ys)t+=Ae(he(e,i,i+ll))/Ys.length;let a=Ys.findLast(i=>e>i+ll*.6);return t+(a?.05*Math.sin(
(e-a)*170)*(1-he(e,a,a+.09)):0)},I4=({t:e,f:t,at:a})=>{let[i,o]=a||[-60,-12],s=Math.sign(i),n=he(e,.05,.12),r=Ae(he(e,.15,.22)),h=qt(1,ai,Math.max(0,T4(e))),c=he(e,Is[0]+.03,Is[1]),
l=he(e,.85,.93);return{far:ne(k=>{e>.15&&k2(k,h,Math.max(.15,r),c,t),l>0&&l<1&&kk(k,qt(i,-32,l),qt(o,-ai-Ca-1,l)-26*xe(l))}),near:ne(k=>{if(n>0&&e<=.15&&N4(k,qt(i,0,n),qt(o,-3,n*n)-
16*xe(n)),e>.15&&f2(k,h,Math.max(.15,r)),l>=1&&kk(k,-32,-ai-Ca+2+d2(t)),a)for(let f of Ys){let u=he(e,f,f+ll);if(u>0&&u<1)for(let d=0;d<3;d++)k.rect(qt(i,s*(Fa+1),(u*1.6+d*.3)%1),o-
2+d*2,4,1,"#ffffff")}if(a&&k.part(f=>{for(let u=0;u<40;u++){let d=u/39;e>Is[0]+d*.03&&e<Is[1]+d*.03&&f.rect(qt(i,s*14,d),qt(o,-ai-Ca+1,d)-15*xe(d),2,2,(u+t*3)%7<3?"#ffffff":"#7cd0f\
8")}},"#2a78c0"),e>Is[0]+.03&&e<Is[1]+.03)for(let f=0;f<6;f++){let u=(t/7+f/6)%1;k.rect(s*14+(f-2.5)*4*u,-ai-Ca-9*xe(u),1,2,f%2?"#ffffff":"#8edaf4")}})}},u2={ends:[Fa+1,Fa+1],wall:ai+
2,hop:30,seats:[{x:0,up:7,shared:-10},{x:23,up:9}],hit:[-Fa-1,-ai-Ca*2,Fa+1,1],sound:"splash",ms:{in:ck,out:5e3},cues:{in:[[380,"pop"],[900,"flap"],[1200,"unfold"],...Ys.map(e=>[e*
ck,"whoosh"]),...Ys.map(e=>[(e+ll)*ck,"squeak"]).slice(-1),[5e3,"drip"],[5400,"bubbles"],[6100,"bubbles"],[6480,"pop"],[7080,"splash"]].sort((e,t)=>e[0]-t[0]),out:[[300,"pop"],[800,
"slurp"],[1500,"slurp"],[2300,"whoosh"],[2800,"whoosh"],[3900,"unfold"],[4600,"gulp"]]},loop:fk,calls:(e,t)=>({id:e.pack.spot.unpacks[t],cycles:1}),with:(e,t)=>({at:[t-Math.sign(t)*
l2[0],l2[1]]}),pic:e=>e.k?I4(e):{far:ne(t=>k2(t,ai,1,1,e.f)),near:ne(t=>{C4(t),f2(t,ai,1),kk(t,-32,-ai-Ca+2+d2(e.f))})}};var w2=[32,-30],Y4=8,p2=7e3,g2=(e,t,a,i,o)=>{e.rect(t,a,i,5,o),e.rect(t,a,i,1,Re(o,"#fff0cf",.35)),e.rect(t,a+4,i,1,Re(o,ii,.25))},Go=[],D4=[-18,17];for(let e=0;e<6;e++){let t=-6-e*
6,a=e%2?6:0,[i,o]=D4;for(let s=-4;s<4;s++){let n=s*12+a,r=n+11;if(e<4&&r>i&&n<o){let h=Math.max(i+1,n),c=Math.min(o,r);if(c-h>1&&Go.push({x:h,y:t,w:c-h,c:Re("#6b3f34","#7c4a3c",le(
s*5+e)),dark:!0}),n>=i&&r<=o)continue;n<i?r=i:n=o+1}e<4&&n>o&&n-o<6&&(n=o+1),e<4&&r<i&&i-r<6&&(r=i),!(e===5&&(s===-4||s>1)||n<-42||r>44||r-n<4)&&Go.push({x:n,y:t,w:r-n,c:Re("#c8603\
f","#e08a68",le(s*7+e*3)*.7)})}}var b2=(e,t)=>{for(let a of[!0,!1])e.part(i=>{for(let o of t)!!o.dark===a&&i.rect(o.x-1,o.y-1,o.w+2,7,a?"#5a3a34":"#d8c4b4");for(let o of t)!!o.dark===
a&&g2(i,o.x,o.y,o.w,o.c)})},dk=Ti(e=>{e.part(t=>{t.poly([[-8,0],[2,0],[-1,3],[-8,3]],"#b8c0cc"),t.rect(-8,0,9,1,"#eef2f8"),t.rect(2,0,5,2,"#a87044")})},12),G4=Go.map(e=>Ti(t=>t.part(
a=>g2(a,-(e.w>>1),-2,e.w,e.c)),9)),cl=[30,-40],Do=Array.from({length:14},(e,t)=>.06+t*.062),Qn=.055,y2=Math.ceil(Go.length/(Do.length-1)),m2=e=>Do[Math.floor(e/y2)]+e%y2*.012,H4=({
t:e,at:t})=>{let[a,i]=t||[-60,-20],o=Go.filter((n,r)=>e>=m2(r)+Qn),s=(e-Do.at(-1))/Qn;return{far:o.length||s>0?ne(n=>{b2(n,o),s>=1&&dk(n,...cl)}):null,near:ne(n=>{Go.forEach((r,h)=>{
let c=(e-m2(h))/Qn;if(c<=0||c>=1)return;let l=r.x+(r.w>>1);G4[h](n,qt(a,l,c),qt(i,r.y+2,c)-12*xe(c),(1-c)*-Math.PI*(h%2?2:1))}),s>0&&s<1&&dk(n,qt(a,cl[0],s),qt(i,cl[1],s)-14*xe(s),
(1-s)*-Math.PI*2)})}},x2={ends:[43,44],wall:0,hop:0,walks:!0,side:-1,seats:[{x:0,up:0,own:!0,dir:1},{x:46,beside:!0,dir:-1},{x:-46,beside:!0,dir:1}],hit:e=>[-43,-38,44,e?-25:1],sound:"\
thump",ms:{in:p2,out:5e3},cues:{in:Do.map((e,t)=>[(e+Qn)*p2,t===Do.length-1?"clink":t%2?"knock":"thump"]),out:Do.map((e,t)=>[(1-e-Qn)*5e3,t===Do.length-1?"clink":"knock"]).reverse()},
loop:Y4,calls:(e,t)=>({id:e.pack.spot.unpacks[t],cycles:1}),with:(e,t)=>({at:[t-Math.sign(t)*w2[0],w2[1]]}),pic:e=>e.k?H4(e):{far:ne(t=>{b2(t,Go),dk(t,...cl)})}};var yk=-8,M2=[14,-14],mk=24,kl=6600,v2=[[-9,-16,8.5],[4,-17,8.5],[0,-11,8],[-12,-11,7],[12,-11,7],[-21,-18,8],[17,-18,8.5],[-24,-11,6],[24,-11,6],[-31,-14,6],[29,-14,7]],P4=[-22,-14,
-8,-1,5,11,17,24],O2=(e,t,a=()=>1)=>{let i=v2.map(([o,s,n],r)=>{let h=a(r);return[o*(1+t*.012),s+(1-h)*4+t*.6,n*h]}).filter(o=>o[2]>.8);i.length&&e.part(o=>Nl(o,i,["#ffffff","#f2f4\
ff","#ccd4f4","#a3addc"],yk+t,-.35))},_2=(e,t,a)=>{P4.forEach((i,o)=>{if(a&&o%2)return;let s=(t/mk+le(o*3))%1,n=yk+1+9*s*s;n<-2?(e.rect(i,n,1,3,"#6cc4ec"),e.put(i,n+3,"#3f86c0")):(e.
put(i-1-(s>.96?1:0),0,"#8edaf4"),e.put(i+1+(s>.96?1:0),0,"#8edaf4"))})},$4=e=>Math.sin(e/mk*Math.PI*2)>.3?1:0,pk=[.1,.27,.44,.61],L4=.1,uk=.09,wk=e=>pk[Math.floor(e/3)]+e%3*.028,F4=({
t:e,f:t,at:a})=>{let[i,o]=a||[-50,-20];return{far:null,near:ne(s=>{e>.86&&_2(s,t,e<.93),O2(s,0,n=>{let r=he(e,wk(n)+uk,wk(n)+uk+.09);return r<=0?0:.45+.55*Ae(r)+.12*xe(r)}),v2.forEach(
([n,r,h],c)=>{let l=(e-wk(c))/uk;l>0&&l<1&&s.part(k=>Nl(k,[[qt(i,n,Ae(l)),qt(o,r+2,l)-5*xe(l),qt(1.4,h*.45,l)]],["#ffffff","#f2f4ff","#ccd4f4","#a3addc"],99,-.35))})})}},W2={ends:[
38,37],wall:22,hop:26,floats:!0,bounces:24,seats:[{x:0,up:15,shared:-17},{x:25,up:19}],hit:[-38,-27,37,yk+1],sound:"whoosh",ms:{in:kl,out:4600},cues:{in:[...pk.map(e=>[e*kl,"whoosh"]),
[.87*kl,"drip"],[.94*kl,"drip"]],out:[[300,"drip"],...pk.map(e=>[(1-e-L4)*4600,"whoosh"]).reverse()]},loop:mk,calls:(e,t)=>({id:e.pack.spot.unpacks[t],cycles:1}),with:(e,t)=>({at:[
t-Math.sign(t)*M2[0],M2[1]]}),pic:e=>e.k?F4(e):{far:null,near:ne(t=>{_2(t,e.f,e.low),O2(t,e.sinks||$4(e.f))})}};var Xn=-41,dl=41,E2=[4,-12],A2=24,z4=6200,U4=[[-22,"#ff8fa8"],[-16,"#ffd45e"],[20,"#ffd45e"],[32,"#ff8fa8"]],B2=(e,t)=>e.part(a=>{for(let i=Xn;i<=t;i++){let o=4+le(i)*1.4;a.rect(i,
-o,1,o+1,le(i*3)>.6?"#7cc864":"#5fae50")}}),j2=(e,t)=>{t<-11||e.part(a=>{for(let i=-11;i<=Math.min(7,t);i++)a.rect(i,-2,1,3,(i+30)%6===0?"#9a94a4":"#c4bccc")})},C2=(e,t)=>{e.part(a=>{
a.rect(27,-24,3,22,"#7a5638"),a.rect(27,-24,1,22,"#a67c52")}),e.part(a=>Uk(a,28+t,-32,11,"#4f9f4a",2,.95));for(let[a,i]of[[23,-34],[31,-37],[29,-28],[35,-30]])e.ell(a+t,i,1.2,1.2,"\
#e2495b")},N2=e=>{e.part(t=>t.rect(-37,-24,2,24,"#8a5f3c")),e.part(t=>{t.rect(-43,-31,13,8,"#3f86c0"),t.rect(-43,-31,13,1,"#8ed0f4"),t.rect(-32,-30,2,7,"#2b5f90")}),e.part(t=>{t.rect(
-30,-35,1,6,"#e2495b"),t.rect(-30,-35,3,2,"#e2495b")}),e.rect(-40,-28,6,1,"#1c3a60")},ul=([e,t])=>a=>{a.part(i=>{i.rect(e,-10,t-e,2,"#f6f1f4"),i.rect(e,-5,t-e,2,"#d5cfe0")});for(let i=e;i<=
t-3;i+=6)a.part(o=>{o.rect(i,-13,3,14,"#ffffff"),o.rect(i+2,-12,1,13,"#cfc8da"),o.put(i+1,-14,"#ffffff")})},K4=(e,t,a,i)=>{if(i<=0)return;let o=Math.round(-12-7*i);if(e.rect(t,o+2,
1,-11-o,"#3f8449"),i<.6)return e.part(s=>s.rect(t,o,1,2,Re(a,"#3f8449",.4)));e.part(s=>{s.rect(t-1,o,3,1,a),s.rect(t,o-1,1,3,a)}),e.put(t,o,"#fff6ea")},V4=(e,t)=>{e.rect(t,-14,1,2,
"#3f8449");for(let a=0;a<4;a++)e.put(t-2+a*1.4,-11+le(t+a)*8,"#7a5230");e.part(a=>a.rect(t-2,-1,5,2,"#7a5230"))},T2=(e,t)=>U4.forEach(([a,i],o)=>{let s=t(o);s!==null&&(s>0?K4(e,a,i,
s):V4(e,a))}),S2=(e,t,a,i=-a)=>{e.part(o=>{o.ell(t,i,a+.35,a+.35,"#5fae50"),a>2.5&&o.ell(t,i,a-1.4,a-1.4,"#a07850"),a>4&&o.ell(t,i,a-3,a-3,"#5fae50")})},fl=[.06,.13],R2=.6,Q4=({t:e,
at:t})=>{let[a,i]=t||[-60,-12],o=he(e,...fl),s=he(e,fl[1]+.03,R2),n=Math.round(qt(Xn,dl,s)),r=h=>{let c=fl[1]+.03+(R2-fl[1]-.03)*Io((h-Xn)/(dl-Xn))+.05,l=he(e,c,c+.07);return l<=0?
0:Ae(l)+.12*xe(l)};return{far:ne(h=>{o<1||(Fn(h,r(28),c=>C2(c,0)),B2(h,n))}),near:ne(h=>{o>0&&o<1&&S2(h,qt(a,Xn,o),6,qt(i,-6,o*o)-6*xe(o)),!(o<1)&&(j2(h,n),Fn(h,r(-26),ul([-40,-14])),
Fn(h,r(26),ul([12,40])),Fn(h,r(-37),N2),T2(h,c=>Ae(he(e,.76+c*.04,.84+c*.04))||null),s<1&&S2(h,n,qt(6,1.5,s)))})}},I2={ends:[44,42],wall:13,hop:26,side:-1,seats:[{x:-1,up:2,own:!0,
dir:-1},{x:46,beside:!0,dir:-1},{x:-50,beside:!0,dir:1}],hit:[-44,-13,41,1],sound:"rustle",ms:{in:z4,out:4800},cues:{in:[[400,"whoosh"],[820,"thump"],[1100,"rustle"],[1500,"pop"],[
2100,"pop"],[3300,"pop"],[3700,"rustle"],[4900,"pop"],[5200,"pop"],[5500,"pop"]],out:[[300,"pop"],[900,"pop"],[1900,"rustle"],[2600,"pop"],[3300,"pop"],[4200,"whoosh"]]},loop:A2,tease:{
by:"gus",plays:"snap",times:3,at:9,x:32,when:e=>e.mood!=="bare",mood:"bare",cue:"pop"},tends:{plays:"garden",at:.5,mood:""},calls:(e,t)=>({id:e.pack.spot.unpacks[t],cycles:1}),with:(e,t)=>({
at:[t-Math.sign(t)*E2[0],E2[1]]}),pic:e=>e.k?Q4(e):{far:ne(t=>{C2(t,e.low?0:Math.round(.7*Math.sin(e.f/A2*Math.PI*2))),B2(t,dl)}),near:ne(t=>{j2(t,dl),ul([-40,-14])(t),ul([12,40])(
t),N2(t),T2(t,a=>e.mood==="bare"?a<2?1:0:1)})}};var Y2=[16,-16],Zn=24,gk=6400,D2=5600,ui=["#e2495b","#ffc83d","#6fbf5a","#6cc4ec","#b48cf0","#ff8a35","#f6a0d0"],wl="#3a2c48",pl=[.08,.21,.34,.47,.6,.73],bk=.07,xk=[.05,.2,.35,.5,.65,
.8],Mk=.13,yl=pl.length,Ho=(e,t,a,i=wl)=>{let o=t.map(([s,n])=>[Math.round(s),Math.min(-1,Math.round(n))]);e.part(s=>{for(let[n,r]of o)s.rect(n,r,2,2,a);for(let[n,r]of o)s.put(n,r,
Re(a,"#ffffff",.5))},i)},G2=(e,t,a,i,o)=>{let s=[];for(let n=-e;n<=e;n+=.6)s.push([n+i,t+Math.sqrt(1-(n/e)**2)*a-a*.6+Math.sin(n/6+o)*1.1]);return s},X4=(e,t,a)=>Array.from({length:64},
(i,o)=>[e+Math.cos(o/10)*a,t+Math.sin(o/10)*a*.7]),H2=Array.from({length:24},(e,t)=>({y:-3-le(t*3)*11,r:30+le(t)*8,deep:3+le(t*5)*4,off:(le(t*7)-.5)*8,c:ui[t%7],k:t})).sort((e,t)=>t.
y-e.y).map(e=>({c:e.c,l:G2(e.r,e.y,e.deep,e.off,e.k)})),Z4=Array.from({length:12},(e,t)=>{let a=t+40;return{c:Re(ui[a%7],wl,.3),l:G2(29+le(a)*6,-10-t/12*7,-3-le(a*5)*2,(le(a*7)-.5)*
6,a)}}),J4=[[1,3,-5,6,ui[0]],[3,-27,-8,6,ui[3]],[4,26,-8,7,ui[1]]],q4=e=>{let t=(a,i,o,s,n)=>Array.from({length:34},(r,h)=>[qt(a,o,h/33),qt(i,s,h/33)-n*Math.sin(h/33*3.14)]);Ho(e,t(
26,-9,40,-3,5),ui[4]),e.part(a=>{a.rect(40,-5,5,4,"#f1e3c4"),a.rect(40,-5,5,1,"#ffffff")}),e.rect(46,-5,2,1,"#8b8794"),e.rect(46,-3,2,1,"#8b8794"),Ho(e,t(-27,-9,-41,-3,7),ui[2]),e.
part(a=>a.ell(-43,-3,2.4,2.4,ui[2]))},t5={},Ds=e=>t5[e]??={far:ne(t=>Z4.slice(0,e*2).forEach(a=>Ho(t,a.l,a.c,Re(a.c,wl,.78)))),near:ne(t=>{H2.slice(0,e*4).forEach(a=>Ho(t,a.l,a.c,Re(
a.c,wl,.78)));for(let[a,i,o,s,n]of J4)e>a&&Ho(t,X4(i,o,s),n);e===yl&&q4(t)})},Jn=(e,t)=>t&&il(e,t.px,t.w,-t.x,-t.y),e5=(e,t)=>{for(let[a,i]of[[15,0],[19,9],[22,17]]){let{l:o}=H2[a],
s=(t+i)%Zn/Zn;for(let[n,r]of[[0,"#ffffff"],[.03,"#fff3b0"]]){let[h,c]=o[Math.floor(Math.max(0,s-n)*(o.length-1))];e.rect(Math.round(h),Math.min(-1,Math.round(c)),2,1,r)}}e.rect(-44,
-4,2,2,t%Zn<Zn/2?"#e8ffd8":"#3f8449")},a5=({t:e,at:t})=>{let[a,i]=t||[-70,-16],o=Math.sign(a),s=pl.filter(n=>e>=n+bk).length;return{far:ne(n=>Jn(n,Ds(s).far)),near:ne(n=>{Jn(n,Ds(s).
near),pl.forEach((r,h)=>{let c=he(e,r,r+bk);if(!t||c<=0||c>=1)return;let l=qt(a,o*6,c),k=qt(i,-10,c)-20*xe(c),f=c*5*-o;Ho(n,Array.from({length:46},(u,d)=>{let w=d/9+f,p=3+d/9;return[
l+Math.cos(w)*p,k+Math.sin(w)*p*.8]}),ui[h*3%7])})})}},i5=({t:e,at:t})=>{let[a,i]=t||[-70,-16],o=Math.sign(a),s=yl-xk.filter(n=>e>=n+Mk*.4).length;return{far:ne(n=>Jn(n,Ds(s).far)),
near:ne(n=>{Jn(n,Ds(s).near),xk.forEach((r,h)=>{let c=he(e,r,r+Mk);if(!t||c<=0||c>=1)return;let l=ui[h*3%7],k=1-Ae(he(c,.4,1)),f=7*Math.sin(c*26)*he(c,.4,.7),u=[o*20,-6],d=[];for(let m=0;m<=
40;m++){let y=m/40*k;d.push([qt(a,u[0],y),qt(i,u[1],y)+9*xe(y)*(1-.6*he(c,.4,1))+f*y])}Ho(n,d,l);let[w,p]=d.at(-1);c>.4&&n.part(m=>m.rect(Math.round(w)-1,Math.round(Math.min(-4,p))-
1,4,4,"#f1e3c4"),ii)})})}},P2={ends:[44,44],wall:14,hop:30,seats:[{x:0,up:9,shared:-14},{x:21,up:10}],hit:[-40,-18,40,1],sound:"rustle",ms:{in:gk,out:D2},cues:{in:pl.flatMap((e,t)=>[
[e*gk,t%2?"whoosh":"pop"],[(e+bk)*gk,"rustle"]]),out:xk.map(e=>[(e+Mk*.4)*D2,"slurp"])},loop:Zn,calls:(e,t)=>({id:e.pack.spot.unpacks[t],cycles:1}),with:(e,t)=>({at:[t-Math.sign(t)*
Y2[0],Y2[1]]}),pic:e=>e.k==="in"?a5(e):e.k?i5({...e,t:1-e.t}):{far:Ds(yl).far,near:ne(t=>{Jn(t,Ds(yl).near),e.low||e5(t,e.f)})}};var $2=2600,o5=["nest","tap","sleep","thrown","held","leave"],s5={tub:U1,camp:a2,lamp:h2,pool:u2,wall:x2,cloud:W2,garden:I2,wires:P2},n5=2,r5=150,h5={ends:[22,22],wall:e=>e,hop:16,
seats:[{x:0}],sound:"rustle"},L2={w:1,h:1,px:new Uint32Array(1),x:0,y:0},l5=e=>e>0&&e<1?Math.min(1,6*e*(1-e)):0,wi=([e,t])=>e+Math.random()*(t-e),qn=(e,t="")=>{e.inFront=t,e.root&&
(e.root.style.zIndex=t)},Po=class{constructor(t){this.world=t,this.clear()}clear(){this.far?.remove(),this.near?.remove(),this.flies?.el.remove();let t=[...this.sat?.keys()||[]],a=this.
held||this.falls;for(let{p:i}of this.hops||[])qn(i);Object.assign(this,{on:!1,owner:null,sat:new Map,hops:[],going:null,flies:null,mood:"",moodTill:0,flick:0,sinks:0,keeps:null,far:null,
near:null,alt:0,v:0,yields:!1,held:!1,falls:null,placed:!1,wish:null});for(let i of t)i.perch=0,qn(i),a&&i.held&&this.spill(i)}get el(){return this.near}get c(){return this.front}get def(){
return tr(this.owner)}get inside(){return[...this.sat.keys()].filter(t=>!this.seat(t).beside)}get sitter(){let t=this.inside;return t.includes(this.owner)?this.owner:t[0]||null}get hop(){
return this.hops[0]||null}has(t){return this.sat.has(t)}seat(t){return this.def.seats[this.sat.get(t)?.i??0]}spotOf(t){let a=this.seat(t);return a.beside?this.x+(this.sat.get(t)?.x??
this.aside(t,a)):this.x+(a.shared!==void 0&&this.inside.length>1?a.shared:a.x)*this.u}aside(t,a){let i=Math.sign(a.x),o=a.next&&[...this.sat].find(([,s])=>s.i===a.next);return(o?o[1].
x+i*o[0].half*1.3:a.x*this.u)+i*t.half*(o?1.05:.9)}get u(){return this.world.unit}get half(){return Math.max(...this.def.ends)*this.u}end(t){return this.def.ends[t<0?0:1]*this.u}wide(t=this.
def){return(t.ends[0]+t.ends[1]+10)*this.u}get surface(){return this.world.surface(this.key)}room(t,a,i=this.def){let[o,s]=a.pad||[0,0],[n,r]=i.ends,h=a.x0+o+(n+5)*this.u,c=a.x1-s-
(r+5)*this.u;return h<c?A(t,h,c):(a.x0+a.x1)/2}fits(t){let a=t.ground,i=this.world.pets.filter(o=>!o.gone&&(o.heading||o.on)===a.key);return!a.hang&&i.reduce((o,s)=>o+s.half*1.7,this.
wide(tr(t)))<=a.x1-a.x0}crowds(t,a,i){return this.on&&!this.sat.has(t)&&t!==this.owner&&this.key===i.key&&Math.abs(a-this.x)<(this.end(a-this.x)+t.half)*.8}lift(t){let{up:a,beside:i}=this.
seat(t);return i?0:a!==void 0?a*this.u:Math.min(t.pack.body.seat??6,this.high)*t.cell}lay(t,a,i){let o=this.world;this.clear();let s=Ft("button","pxm-thing pxm-nest",o.layer);Object.
assign(this,{on:!0,owner:t,key:t.on||t.ground.key,high:a,near:s,x:this.room(i,t.ground,tr(t)),place:t.ground.place}),this.ground=t.ground,this.front=Ft("canvas","pxm-art",s),this.far=
Ft("canvas","pxm-extra pxm-nest",o.layer),this.far.ariaHidden="true",s.ariaLabel=o.line(this.def.name),s.onclick=()=>this.press(),s.oncontextmenu=n=>{n.preventDefault(),!this.held&&
!this.falls&&this.call(r=>this.takeApart(r),!0)},H1(s,{from:()=>!this.busy&&{x:this.x,y:this.y-this.alt},up:()=>this.lifted(),move:(n,r)=>this.moved(n,r),down:()=>this.letGo()}),this.
old=o.odds.t+ea.old*60,this.back=o.odds.t+wi(ea.away)*60,this.guest=o.odds.t+wi(ea.empty)*60,this.shown=this.at=this.drawn="",this.firm=null,this.show(),this.order()}show(){let t=this.
def,a=this.world,{going:i}=this;if(t.build){if(this.shown===this.high)return;this.shown=this.high;let{far:d,near:w}=t.pic(this.high);return this.paint({...t,...d},{...t,...w})}if(i){
let d=Math.min(1,(a.last-i.t0)/t.ms[i.k]);this.shown="";let{far:w,near:p}=t.pic({k:i.k,t:i.k==="in"?d:1-d,f:Math.floor((a.last-i.t0)/62),at:i.at,bird:i.bird?.()});return this.paint(
w,p)}let o=!!a.calm()||this.owner.asleep,s=a.still?0:Math.floor(a.last/r5)%t.loop,n=this.flick&&t.flicks?Math.round(6*l5((a.last-this.flick)/t.flicks.ms))/6:0,r=!!this.owner.asleep,
{mood:h,sinks:c}=this,l=[o,s,h,c,n,r].join();if(this.shown===l)return;this.shown=l;let k=t.kept??={},{far:f,near:u}=k[l]??=t.pic({f:s,low:o,mood:h,sinks:c,flick:n,asleep:r});this.paint(
f,u,!0)}paint(t,a,i){t||=L2,a||=L2,this.pics=[t,a],re(this.far,t.w,t.h,t.px),re(this.front,a.w,a.h,a.px),this.drawn="",i||(this.world.stirred=I())}press(){let t=this.sitter;this.held||
this.falls||(t===this.owner?this.call(a=>this.out(a),!0):!t||!this.def.tools?this.call(a=>this.enter(a)):this.call(null))}call(t,a=!1){let i=this.owner,o=this.world;if(o.touched=I(),
this.wish=null,!(this.busy||!this.on)){if(!this.reached(i)){t&&a&&this.fade();return}if(!o.free(i,a)){this.wish={fn:t,soon:a,till:o.last+2e4};return}if(!t){this.sitter&&this.sitter!==
i&&o.together.prank("squatter",i);return}i.go(()=>t(i),"nest"),i.asked=!0}}get busy(){let{owner:t,sitter:a}=this;return!!(this.hops.length||this.keeps||this.falls||this.going||t.busy&&
this.def.apart&&t.player.id===this.def.apart||a&&this.inside.some(i=>i.gone||i.side||i.leaving||["secret","group"].includes(i.busy)))}tips(t){let{name:a}=this.owner.pack,i=this.sitter;
return[t(i===this.owner?"nestOut":i&&this.def.tools?"nestBack":"nestIn",{name:a}),t("nestPack",{name:a}),t("nestDrag")]}box(){let t=this.near.getBoundingClientRect(),a=this.inside;
return a.length?{left:t.left,right:t.right,bottom:t.bottom,top:Math.min(t.top,...a.map(i=>t.bottom-i.perch-i.high))}:t}lifted(){let t=this.world,a=this.owner,i=this.inside;t.touched=
I();for(let o of[...this.sat.keys()])i.includes(o)||this.leaves(o);this.y-=this.alt,Object.assign(this,{held:!0,key:"",alt:0,v:0,lost:0,wish:null}),this.noise(.8);for(let o of i)o.
hush(),o.go(async()=>{Object.assign(o,{held:!0,air:!0,on:"",hopped:""}),o===a?this.rest(o):o.loop(o.pick("scared")),await za},"held");!i.includes(a)&&!a.busy&&t.free(a)&&!a.roof&&a.
go(async()=>{ee(a,this),this.grumble(a),await a.glance("notice")},"moment")}grumble(t){this.def.moved&&t.say(this.world.line(Z(this.def.moved)),null,1800)}moved(t,a){this.held&&(Object.
assign(this,{x:t,y:a}),this.follow(),this.world.wake())}follow(){for(let t of this.inside)Object.assign(t,{x:this.spotOf(t),y:this.y-t.perch})}noise(t){this.world.sounds.effect(this.
def.sound,{by:this.owner,x:this.x,loud:t})}below(){let t=this.world.standing(this.owner).filter(o=>o&&!o.hang),a=t.filter(o=>o.x1-o.x0>=this.wide()),i=o=>Math.max(o.x0-this.x,this.
x-o.x1,0);return a.filter(o=>!i(o)&&o.y>=this.y-3).sort((o,s)=>o.y-s.y)[0]||(a.length?a:t).sort((o,s)=>i(o)-i(s)||Math.abs(o.y-this.y)-Math.abs(s.y-this.y))[0]}letGo(){if(!this.held&&
!this.falls)return;let t=this.world,a=this.below();if(!a)return this.fade();let i=Math.max(0,a.y-this.y);Object.assign(this,{held:!1,placed:!0,key:a.key,ground:a,place:a.place,falls:{
t0:t.last,ms:t.still?1:Math.max(90,Math.sqrt(2*i/$2)*1e3),x:this.x,y:this.y,high:i}}),this.makeRoom(a)}makeRoom(t){let a=this.world,i=this.room(this.x,t);if(!a.still)for(let o of a.
pets){let s=this.end(o.x-i)+o.half+4*this.u;if(o===this.owner||this.sat.has(o)||o.key!==t.key||Math.abs(o.x-i)>s*(this.def.build?.8:1)||!a.free(o,!0))continue;let[n,r]=o.range(t),h=o.
x<i?-1:1,c=this.owner,l=f=>c.key===t.key&&!this.sat.has(c)&&Math.abs(f-c.x)<(c.half+o.half)*.8,k=[i+h*s,i-h*s].find(f=>f>=n&&f<=r&&!l(f));k!==void 0&&o.go(async()=>{await o.walk(k),
ee(o,this)},"moment")}}ride(){this.falls?this.falling():this.held&&this.follow()}falling(){let t=this.world,a=this.falls,i=this.surface;if(!i)return this.letGo();let o=Math.min(1,(t.
last-a.t0)/a.ms);if(this.x=N(a.x,this.room(a.x,i),Math.min(1,o*1.5)),this.y=N(a.y,i.y,a.high?o*o:o),this.follow(),o<1)return;this.falls=null,this.ground=i,this.noise(a.high>60?1:.6);
let{t:s}=t.odds;if(!this.inside.length){this.back=Math.min(this.back,s+wi(ea.looks));return}for(let n of this.inside){Object.assign(n,{held:!1,air:!1,on:i.key,stood:i.key,wasY:i.y});
let r=this.sat.get(n);r.till=Math.max(r.till,s+30),a.high>60&&n.wobble(Math.min(.6,a.high/700)),n.stay(),n.go(async()=>{n===this.owner?(this.rest(n),this.grumble(n)):n.loop(n.pick(
a.high>200?"scared":"quiet")),await n.wait(1200)},"nest")}}spill(t){Object.assign(t,{held:!1,air:!1}),!t.dead&&t.go(async()=>{await t.fall(0,0,null,1/0),t.stay(),await t.back()},"d\
rop")}reached(t){return t.key===this.key||this.world.reach(t).some(a=>a.key===this.key)}order(){if(this.solid(),this.held||this.falls){let l=this.sitter?this.sitter.tier??2:5;this.
at="",this.far.style.zIndex=this.near.style.zIndex=l;return}let{hops:t,high:a,def:i}=this,o=typeof i.wall=="function"?i.wall(a):i.wall,s=this.inside;for(let l of t)l.p.y<=this.y-o*
this.u&&(l.inside=l.into),!l.into&&Math.abs(l.p.x-this.x)>this.end(l.p.x-this.x)+l.p.half&&(l.inside=!1),!l.into&&l.p.y>this.y-this.alt-3*this.u&&(l.inside=!1),l.inside&&!s.includes(
l.p)&&s.push(l.p);let n=[...s,...t.map(l=>l.p).filter(l=>!s.includes(l))],r=n.length?Math.max(...n.map(l=>l.tier??2)):1,h=n.length>1?n.filter(l=>l!==this.owner||!s.includes(l)):[],
c=[n.map(l=>l.id),s.length,r].join();if(c!==this.at){this.at=c;for(let l of this.raised||[])h.includes(l)||qn(l);for(let l of h)qn(l,r+(s.includes(l)?1:2));if(this.raised=h,this.far.
style.zIndex=r,this.near.style.zIndex=s.length&&h.length?r+1:r,n.length){let l=[...n].sort((f,u)=>f.root.compareDocumentPosition(u.root)&4?-1:1),k=l.filter(f=>s.includes(f)).at(-1);
l[0].root.before(this.far),k?k.root.after(this.near):l[0].root.before(this.near)}else for(let l of[this.near,this.far])this.world.layer.prepend(l)}}solid(){let t=!this.held&&this.busy;
t!==this.firm&&(this.near.style.pointerEvents=(this.firm=t)?"none":"")}put(){let t=this.u,a=this.def,i=!this.surface&&this.lost&&this.world.last-this.lost>250,o=this.owner.pack.feet.
x,s=zt(this.x-o*t)+o*t,n=this.y-this.alt,r=typeof a.hit=="function"?a.hit(!!this.sitter):a.hit,h=[s,n,t,!!i,r].join();if(h===this.drawn&&this.near.style.transform)return;h!==this.was&&
(this.world.stirred=I()),this.drawn=this.was=h;let[c,l]=this.pics,k=(p,m)=>`translate(${s+p*t}px,${zt(n-m*t)}px)`,[f,u,d,w]=r||[];this.far.style.transform=k(-c.x,c.y),r?(Object.assign(
this.near.style,{width:(d-f)*t+"px",height:(w-u)*t+"px",transform:k(f,-u)}),this.front.style.transform=`translate(${(-l.x-f)*t}px,${(-l.y-u)*t}px)`,Object.assign(this.front.style,{
position:"absolute",left:0,top:0,pointerEvents:"none"})):this.near.style.transform=k(-l.x,l.y);for(let p of[this.far,this.near])p.style.visibility=i?"hidden":"",p.style.opacity=i?"\
0":"";this.far.style.width=c.w*t+"px",this.front.style.width=l.w*t+"px"}slide(t,a){this.on&&t===this.key&&(this.x=a(this.x,this.half+5*this.u))}step(t){if(!this.on)return;let a=this.
world,i=this.surface;if(this.owner.dead&&!a.pets.some(s=>s.id===this.owner.id))return this.fade();if(this.held||this.falls){for(let s of this.inside)(s.dead||!s.held)&&(s.perch=0,this.
sat.delete(s));return this.show(),this.order(),this.put()}if(i&&a.settings.places.includes(i.place))this.lost=0,this.ground=i,this.y=i.y,this.x=this.room(this.x,i);else if(this.lost||=
a.last,a.last-this.lost>250&&(i||!this.ground?.el?.getClientRects().length)&&!this.loose())return;if(this.alt>0&&(this.v+=$2*t,this.alt=Math.max(0,this.alt-this.v*t),this.alt||(this.
v>160&&this.noise(.8),this.v=0)),this.arrives(),this.flying(),!this.on)return;for(let s of[...this.sat.keys()]){let n=this.seat(s),r=this.spotOf(s);if(s.held||s.air||s.dead||s.gone||
s.on!==this.key||n.beside&&Math.abs(s.x-r)>14*this.u)this.release(s);else if(!n.beside){let h=45*this.u*t;s.x=Math.abs(s.x-r)<=Math.max(h,.5)||a.still?r:s.x+Math.sign(r-s.x)*h,s.perch=
this.lift(s)+(this.springs(s)?this.bounces(s):0)}}this.sinks&&!this.inside.some(s=>this.springs(s))&&(this.sinks=0),this.moodTill&&a.last>this.moodTill&&this.settles(),this.hops=this.
hops.filter(s=>{let n=s.p.dead||!(s.p.air||s.p.held)&&I()-s.t0>60;return n&&!this.sat.has(s.p)&&qn(s.p),!n});let o=this.owner;this.sat.has(o)&&this.def.build&&this.high<this.def.rim&&
o.busy==="nest"&&a.last-(this.grew||0)>160&&(this.grew=a.last,this.high=this.high<3?3:this.high+1,a.sounds.effect("rustle",{by:o,x:this.x,loud:.4}),o.perch=this.lift(o)),this.show(),
this.order(),this.put()}springs(t){return this.def.bounces&&t!==this.owner&&!this.seat(t).beside}bounces(t){let a=this.world,i=this.def.bounces,o=this.sat.get(t),s=a.last-(o.t0??=a.
last),n=Math.floor(s/640),r=s%640/640,h=n%18;if(a.still||a.calm()||t.busy!=="nest"||t.asleep||h>6)return this.sinks=0,o.n=n,0;o.n!==n&&(o.n=n,a.sounds.effect("boing",{by:t,x:t.x,loud:.5-
h*.06}));let c=.16,l=i*.84**h;if(this.sinks=r<c?Math.round(5*.84**h*4*(r/c)*(1-r/c)):0,a.stirred=I(),r<c)return-this.sinks*.6*this.u;let k=(r-c)/(1-c);return l*4*k*(1-k)*this.u}settles(){
let t=this.owner,a=this.def;if(this.moodTill=0,a.flicks&&this.mood==="lit"&&this.sat.has(t)&&t.asleep&&this.world.free(t,!0)){t.go(async()=>{await this.flicks(t),t.sleep()},"nest");
return}this.mood=""}async flicks(t){let{plays:a,ms:i,off:o,cue:s}=this.def.flicks,n=this.world;this.mood="lit",this.flick=n.last,t.player.play(a,{dir:t.dir,cycles:0,laid:!0}),await t.
each(()=>n.last-this.flick>i*o||!this.on),this.mood="off",this.moodTill=n.last+4e3,n.sounds.effect(s,{by:t,x:this.x,loud:.8}),await t.each(()=>n.last-this.flick>i||!this.on),this.flick=
0}teases(t){let a=this.def.tease,i=a.x*this.u,[o,s]=t.range(),n=(t.pack.mouth?.[0]??t.pack.body.w/2)*1.35*t.cell,r=this.x+i+n;return r<o||r>s||this.world.crowded(t,r,t.ground)?!1:(t.
go(async()=>{await t.walk(r);for(let h=0;h<a.times;h++){if(!this.on||this.busy||t.key!==this.key||Math.abs(this.x+i+n-t.x)>8*this.u)return;t.dir=-1;let c=t.player.play(a.plays,{dir:-1});
if(await t.each(()=>t.player.id!==a.plays||t.player.f>=a.at),t.player.id!==a.plays||!this.on)return;this.world.sounds.effect(a.cue,{by:t,x:t.x,loud:.7}),this.mood=a.mood,this.def.flicks&&
(this.moodTill=this.world.last+6e3),await t._(c)}await t.act("done")},"act"),!0)}arrives(){let{going:t,def:a}=this,i=this.world;if(!t)return;let o=i.last-t.t0;for(let[r,h]of a.cues[t.
k].slice(t.heard)){if(r>o)break;t.heard++,i.sounds.effect(h,{by:this.owner,x:this.x,loud:.7})}if(o<a.ms[t.k])return;this.going=null;let{player:s,dir:n}=this.owner;s.opts?.brings&&s.
id!==a.unpacks?.[t.k]&&(s.play(this.owner.pick("quiet"),{dir:n,cycles:0}),s.step(I())),t.k==="out"&&this.clear()}loose(){let t=this.world,a=this.ground,i=t.surfaces().filter(r=>!r.
hang&&r.key!==this.key&&t.settings.places.includes(r.place)),o=i.filter(r=>r.place===a.place),s=o.length===1&&!o[0].high&&!o[0].apart&&o[0],n=s||i.filter(r=>r.y>=a.y-2&&this.x>r.x0&&
this.x<r.x1).sort((r,h)=>r.y-h.y)[0];return n?(s?this.x=on(this.x,a,n,this.half+5*this.u):t.still||(this.alt+=n.y-a.y),this.key=n.key,this.ground=n,this.y=n.y,this.lost=0,!0):this.
fade()}fade(){let t=[this.far,this.near];this.far=this.near=null,this.clear();for(let a of t)a.classList.add("pxm-fade"),V(()=>a.remove(),300);return!1}release(t){let a=this.seat(t).
beside;this.leaves(t),a||this.hops.push({p:t,into:!1,inside:!0,t0:I()})}leaves(t){this.sat.delete(t)&&(t.perch=0,this.empty())}empty(){let{t}=this.world.odds;this.back=t+wi(ea.away)*
60,this.guest=t+wi(ea.empty)*60}yield(t,a,i){if(!this.on)return;let o=t&&!t.down&&Math.abs(a-this.x)<this.end(a-this.x)+6&&i>this.y-12*this.u&&i<this.y+2,s=!!o&&!!this.world.control(
a,i,!0);s!==this.yields&&(this.yields=s,this.near.classList.toggle("pxm-yield",s),this.far.classList.toggle("pxm-yield",s))}parts(t,a){return this.sat.has(t)&&this.keeps!==t&&!o5.includes(
a)}swap(t,a){t.player.opts={...t.player.opts,laid:a},t.player.redraw=!0,t.player.step(I())}free(t){let{seats:a,tools:i}=this.def;if(t===this.owner)return i&&this.sitter&&this.sitter!==
t?-1:0;let o=[...this.sat.values()].map(r=>r.i),s=[...this.inside,...this.hops.filter(r=>r.into&&r.p!==t).map(r=>r.p)],n=s.includes(this.owner);return a.findIndex((r,h)=>{if(o.includes(
h)||r.own)return!1;if(!r.beside)return s.length===+n&&h===+n;if(r.next&&!o.includes(r.next))return!1;let c=this.x+this.aside(t,r),[l,k]=t.range(this.surface);return c>=l&&c<=k&&!this.
world.pets.some(f=>f!==t&&!f.gone&&f.key===this.key&&Math.abs(f.bound-c)<(f.half+t.half)*.7)})}async enter(t){if(!this.on||this.held||this.falls||this.going)return!1;if(this.sat.has(
t))return!0;let a=this.free(t);if(a<0)return!1;let i=this.surface,o=this.def.seats[a],[s,n]=t.range(i);if(o.beside){let u=this.x+this.aside(t,o);return t.key!==this.key&&await t.jump(
i,u),await t.walk(u),!this.on||this.held||this.falls||Math.abs(t.x-(this.x+this.aside(t,o)))>14*this.u||this.free(t)!==a?!1:(this.sits(t,a),t.dir=o.dir,t.loop(t.pick("quiet")),!0)}
let r=u=>this.end(u)+t.half*.75,h=this.def.side||(t.key===this.key&&t.x<this.x?-1:1),c=[h,-h].map(u=>this.x+u*r(u)).find(u=>u>=s&&u<=n)??A(this.x+h*r(h),s,n);if(t.key!==this.key?await t.
jump(i,c):await t.walk(c),!this.on||this.held||this.falls||this.going||this.free(t)<0)return!1;if(t.key!==this.key||Math.abs(this.x-t.x)>r(h)*1.5)return this.enter(t);if(this.def.walks)
return await t.walk(this.x+o.x*this.u),this.on&&!this.held&&!this.falls&&Math.abs(t.x-this.x)<8*this.u&&this.sits(t,a),this.sat.has(t);this.hops.push({p:t,into:!0,inside:!1,t0:I()});
let l=t===this.owner&&[...this.sat.keys()].find(u=>this.sat.get(u).i===0);l&&(this.sat.get(l).i=1),this.sat.set(t,{i:this.free(t),till:1/0});let{x:k}=this.seat(t),f=this.lift(t);return this.
sat.delete(t),await t.jump(this.surface,this.x+k*this.u,{high:this.def.hop*this.u,seat:f}),this.sat.has(t)}sits(t,a=this.free(t)){if(!this.on||t.on!==this.key||this.sat.has(t)||a<0)
return;let i=t===this.owner,{t:o}=this.world.odds;this.hops=this.hops.filter(r=>r.p!==t),this.sat.set(t,{i:a,till:o+wi(i?ea.sits:ea.visits)*60,x:t.x-this.x}),this.notice=o+wi(ea.notice),
this.def.asks&&this.sat.has(this.owner)&&(this.guest=o+wi(this.def.asks));let{beside:s,dir:n}=this.seat(t);s||(t.perch=this.lift(t),t.x=this.def.seats[a].x*this.u+this.x,t.y=this.y-
t.perch,n&&(t.dir=n),this.noise(.7),!this.world.still&&(this.world.stirred=I()))}async out(t,a=0){if(!this.sat.has(t))return;if(this.seat(t).beside)return this.leaves(t);let[i,o]=t.
range(),s=k=>this.end(k)+t.half+3*this.u,n=k=>this.x+k*s(k)>=i&&this.x+k*s(k)<=o,r=k=>n(k)&&!this.world.crowded(t,this.x+k*s(k),t.ground),h=this.def.side,c=h?[h,-h]:a?[a,-a]:[t.dir,
-t.dir],l=c.find(r)??c.find(n)??c[0];if(this.sat.delete(t),this.def.walks)return t.perch=0,this.empty(),void await t.walk(this.x+l*s(l));this.hops.push({p:t,into:!1,inside:!0,t0:I()}),
this.empty(),await t.jump(t.ground,this.x+l*s(l),{high:this.def.hop*this.u,seat:0})}rests(t){return this.sat.has(t)&&t.busy==="nest"&&!this.busy&&!this.held}rest(t){if(t===this.owner&&
!this.world.still){let[i]=this.def.sits;t.loop(i,{at:t.pack.intro(i),laid:!0})}else t.loop(t.pick("quiet"))}sit(t){let{beside:a,dir:i}=this.seat(t);a&&(t.dir=i),t.go(async()=>{for(let o=0;;o++)
if(t===this.owner){o%3===1&&await this.treats(t);let s=this.def.sits[o%this.def.sits.length],n=(t.pack.anims[s]&&t.pack.total(s,2)-t.pack.total(s,1))/t.pack.fps(s);(o||t.player.id!==
s)&&t.loop(s,{at:t.pack.intro(s),laid:!0});let{tends:r}=this.def;r?.plays===s&&this.mood?(await t.wait(n*1e3*r.at),this.mood="",await t.wait(n*1e3*(1-r.at))):await t.wait(n*1e3*(o%
2?2:1))}else t.loop(t.pick(["quiet","idle","asleep"][o%3])),await t.wait(9e3+Math.random()*9e3)},"nest")}async treats(t){let{treat:a,treats:i}=this.def,o=a?[...this.sat.keys()].filter(
s=>s!==t&&!s.asleep):[];for(let s of o){if(!this.sat.has(s))continue;let n=t.player.play(i,{dir:t.dir,laid:!0});if(await t.each(()=>t.player.id!==i||t.player.f>=a.f),t.player.id!==
i)return;this.tosses(t,s,a),await t._(n)}}tosses(t,a,i){let o=Ft("canvas","pxm-extra",this.world.layer);re(o,i.pic.w,i.pic.h,i.pic.px),o.style.width=i.pic.w*this.u+"px",o.style.zIndex=
(t.tier??2)+1,this.flies?.el.remove(),this.flies={el:o,q:a,pic:i.pic,t0:this.world.last,from:[t.x+i.from[0]*this.u,t.y-i.from[1]*this.u]},this.world.sounds.effect("whoosh",{by:t,x:t.
x,loud:.4})}flying(){let t=this.flies,a=this.world;if(!t)return;let i=(a.last-t.t0)/720,{q:o,pic:s,from:n}=t,r=Oe(o);if(a.stirred=I(),i<1&&this.sat.has(o)){let h=N(n[0],r[0],i),c=N(
n[1],r[1],i)-4*i*(1-i)*34*this.u;t.el.style.transform=`translate(${zt(h-s.w/2*this.u)}px,${zt(c-s.h/2*this.u)}px)`;return}t.el.remove(),this.flies=null,!(!this.sat.has(o)||o.busy!==
"nest")&&(a.sounds.effect("gulp",{by:o,x:o.x,loud:.6}),o.go(async()=>{await o.act("thanks"),o.loop(o.pick("quiet")),await o.wait(1500)},"nest"))}async build(t){let a=this.world,i=tr(
t),o=t.ground;if(this.on||!a.spots.room(this)||a.still||t.roof||!this.fits(t))return!1;let s=this.room(t.room(t.x),o,i);if(a.covers(t,s,o)&&(s=this.room(a.clear(t,o,s)??s,o,i)),!i.
build)return this.bring(t,s);if(Math.abs(s-t.x)>4&&await t.walk(s),this.on||!a.spots.room(this))return!1;let n=t.pack.intro(i.build);return t.seen(i.build),t.player.play(i.build,{dir:t.
dir,cycles:0}),await t.each(()=>t.player.id!==i.build?!0:t.player.f<n?!1:(this.lay(t,i.rim,t.x),this.sits(t),this.swap(t,!0),!0)),!0}async bring(t,a){let i=this.world,o=tr(t),s=this.
beside(t,a,o);if(s===void 0||(await t.walk(s),this.on||!i.spots.room(this)))return!1;t.dir=a>t.x?1:-1,Object.assign(this,{owner:t,x:a,key:t.ground.key}),this.makeRoom(t.ground);let n=r=>r!==
t&&!r.gone&&r.key===this.key&&Math.abs(r.x-a)<this.end(r.x-a)+r.half*.8;for(let r=0;r<25&&i.pets.some(h=>h.busy==="moment"&&n(h));r++)await t.wait(100);return this.on||!i.spots.room(
this)?!1:(this.lay(t,1,a),this.goes("in",t),await this.watches(t,"in"),await t.wait(300),await this.enter(t),!0)}beside(t,a=this.x,i=this.def){let[o,s]=t.range(),n=h=>a+h*(i.ends[h<
0?0:1]*this.u+t.half+2*this.u);return(i.side?[i.side]:[t.x<a?-1:1,t.x<a?1:-1]).map(n).find(h=>h>=o&&h<=s)}goes(t,a){let i=this.def;this.going={k:t,t0:this.world.last,heard:0,...i.with?.(
a,(a.x-this.x)/this.u,()=>a.player.opts.brings)},this.show(),this.put()}async watches(t,a){let{id:i,...o}=this.def.calls(t,a);t.player.play(i,{dir:t.dir,cycles:0,...o,brings:!0}),await t.
each(()=>!this.going)}async fold(t){if(this.going)return;for(let i of[...this.sat.keys()])i!==t&&(this.seat(i).beside?this.leaves(i):i.go(()=>this.out(i),"act"));let a=this.beside(
t);if(await this.out(t),a===void 0)return this.fade();t.key!==this.key&&await t.jump(this.surface,a),await t.walk(a);for(let i=0;this.on&&(this.sat.size||this.hops.length)&&i<30;i++)
await t.wait(100);!this.on||this.held||this.falls||(t.dir=this.x>t.x?1:-1,this.goes("out",t),await this.watches(t,"out"))}async packUp(t){let{build:a}=this.def;if(!a)return this.fold(
t);t.loop(a,{at:t.pack.intro(a),laid:!0}),await t.wait(500),await t.each(()=>(this.clear(),t.player.opts={...t.player.opts,laid:!1},t.player.finish(1),t.player.step(I()),!0)),t.player.
done&&await t._(new Promise(i=>t.player.done=i))}async takeApart(t){if(!this.on)return!1;if(this.sitter===t||!this.def.build)return await this.packUp(t),!0;let a=this.def,i=a.gap*this.
u,o=this.surface;t.key!==this.key&&await t.jump(o,this.x+i*2);let[s,n]=t.range(),r=[t.x<this.x?-1:1,t.x<this.x?1:-1].find(l=>this.x+l*i>=s&&this.x+l*i<=n);if(!r)return this.fade();
let{x:h}=this;if(await t.walk(h+r*i),!this.on||this.held||this.falls||this.key!==t.key||this.x!==h)return!1;t.x=this.x+r*i,t.dir=-r,t.seen(a.apart);let c=t.player.play(a.apart,{dir:t.
dir,laid:!0});return await t.each(()=>{let l=Math.max(0,t.player.f);return!this.on||t.player.id!==a.apart?!0:l<a.flat?(this.high=Math.max(3,Math.round(a.torn(l))),this.sitter&&(this.
sitter.perch=this.lift(this.sitter)),this.show(),!1):(this.clear(),this.swap(t,!1),!0)}),await t._(c),!0}dropped(t,a){let i=t.pack.spot,o=t.player;if(!i?.build||this.on||!this.world.
spots.room(this)||o.opts.laid||this.world.still||t.roof||t.air||(o.id===i.build?!a:o.id!==i.apart))return;let s=o.opts.undo?o.length-1-o.f:o.f,n=t.pack.total(o.id,2)-t.pack.total(o.
id,1),r=t.pack.intro(o.id),h=s<r||!(n>0)?s:s<o.length-t.pack.outro(o.id)?r:t.pack.total(o.id)-(o.length-s),c=i.left(o.id,h);c&&this.lay(t,c.high,t.x+t.dir*c.ahead*t.cell)}thinks(t,a){
if(!this.on||this.held||this.falls||this.going)return!1;let i=this.world,{odds:o}=i,s=t===this.owner,n=!t.busy&&t.status==="idle";if(s&&this.wish){let{fn:h,soon:c,till:l}=this.wish;
if(i.last>l)this.wish=null;else if(i.free(t,c)&&!this.busy)return this.call(h,c),!0}if(this.sat.has(t)){if(n)return this.sit(t),!0;if(!["nest","sleep"].includes(t.busy)||i.still)return!1;
if(a-(this.checked||0)>1500&&(this.checked=a,this.hides=!this.placed&&s&&i.covers(t,this.x,t.ground)?(this.hides||0)+1:0,this.hides>1))return this.hides=0,t.go(()=>s?this.packUp(t):
this.out(t),"nest"),!0;if(t.busy==="sleep")return!0;let{sleep:h}=i.settings;if(h&&a-i.touched>h*6e4)return s&&this.def.flicks&&!i.calm()?t.go(async()=>{await this.flicks(t),t.sleep()},
"nest"):t.sleep(),!0;if(i.calm())return!0;let c=t===i.pets[0]&&(o.due("egg")||o.due("fresh")||i.pets.length>1&&o.due("scene"));return(o.t>this.sat.get(t).till||c)&&t.go(()=>s&&(o.t>
this.old||Math.random()<ea.packs)?this.packUp(t):this.out(t),"nest"),!0}if(!n||t.roof||i.calm()||i.still||this.hops.length||i.together.hush?.open||i.together.show(t))return!1;if(s){
if(!this.reached(t))return!1;if(this.sitter&&this.def.tools)return o.t<this.notice?!1:(this.notice=o.t+15,i.together.prank("squatter",t),!!t.busy);let h=!this.placed&&a-(this.checked||
0)>3e3&&(this.checked=a,!!i.control(this.x,this.y-6*this.u));return o.t<this.back&&!h?!1:(t.go(async()=>{h||o.t>this.old||Math.random()<ea.undoes?await this.takeApart(t):await this.
enter(t)},"nest"),!0)}let{tease:r}=this.def;return r?.by===t.id&&t.key===this.key&&!this.busy&&!this.sat.has(t)&&o.t>(this.teased??0)&&r.when({mood:this.mood,dark:!!this.owner.asleep&&
this.sat.has(this.owner)&&this.mood!=="lit"})&&(this.teased=o.t+wi(ea.teases)*60,this.teases(t))?!0:t.key!==this.key||o.t<this.guest||this.free(t)<0||this.def.build&&this.high<this.
def.rim||(this.guest=o.t+wi(ea.empty)*60,i.settings.wander==="none"||i.covers(t,this.x,t.ground))?!1:(t.go(()=>this.enter(t),"nest"),!0)}under(t){return this.on&&!this.held&&!this.
falls&&!this.going&&!this.sitter&&this.free(t)>=0&&!this.def.seats[this.free(t)].beside&&!this.world.still&&t.on===this.key&&!t.roof&&Math.abs(t.x-this.x)<this.end(t.x-this.x)*1.2}async caught(t){
this.hops.push({p:t,into:!0,inside:!1,t0:I()}),await t.jump(this.surface,this.x,{high:(this.def.hop-2)*this.u,seat:this.lift(t)})}},F2=new WeakMap;function tr(e){let{spot:t}=e.pack;
if(!t)return null;let a=F2.get(t);return a||F2.set(t,a={...h5,...s5[t.kind],...t}),a}var ml=class{constructor(t){this.world=t,this.list=new Map}get all(){return[...this.list.values()].
filter(t=>t.on)}room(t){return this.all.filter(a=>a!==t).length<n5}of(t){let a=this.list.get(t.id);return a||this.list.set(t.id,a=new Po(this.world)),a}under(t){return this.all.find(
a=>a.has(t))}get fought(){return this.all.find(t=>t.def.tools)}sits(t){let a=this.all.filter(i=>i.key===t.on);(a.find(i=>i.hops.some(o=>o.p===t))||a.sort((i,o)=>Math.abs(i.x-t.x)-Math.
abs(o.x-t.x))[0])?.sits(t)}async parts(t,a){let i=this.under(t);i?.parts(t,a)&&await i.out(t)}async out(t,a){await this.under(t)?.out(t,a)}dropped(t,a){t.pack.spot?.build&&this.of(
t).dropped(t,a)}rests(t){return!!this.under(t)?.rests(t)}catches(t){return this.all.find(a=>a.under(t))}thinks(t,a){let i=this.all,o=s=>s.has(t)?0:s.owner===t?1:2;return i.sort((s,n)=>o(
s)-o(n)).some(s=>s.thinks(t,a))}crowds(t,a,i){return this.all.some(o=>o.crowds(t,a,i))}taken(t){return this.all.filter(a=>a.key===t&&!a.sitter).reduce((a,i)=>a+(i.wide()-10*i.u)*.85,
0)}slide(t,a){for(let i of this.all)i.slide(t,a)}yield(t,a,i){for(let o of this.all)o.yield(t,a,i)}ride(){for(let t of this.all)t.ride()}step(t){for(let a of this.all)a.step(t)}get moving(){
return this.all.some(t=>t.hops.length||t.alt>0||t.held||t.falls||t.going)}};var c5=550,k5=90,f5=500,gl=class{constructor(t){this.world=t,this.on=this.done=this.el=null,this.warm=-1e9}all(){let{things:t,toy:a,spots:i,wishes:o}=this.world;return[...t.set,...t.
coins,...t.kept,...t.mail?[t.mail]:[],...a?[a]:[],...i?.all||[],...o?.on?.el?.cloud?[o.on]:[]]}word(t,a){let i=this.world.t(t,a);return i&&i!==t?i:""}text(t){let a=this.world;if(t instanceof
Po)return[a.line(t.def.name),...t.tips((s,n)=>this.word(s,n))].filter(Boolean).join(`
`);let[i,o]=t===a.wishes?.on?[t.words,this.word("wishTip")]:t===a.toy?[this.word("ball"),this.word("ballTip")]:a.things.coins.has(t)?[this.word("coin"),this.word("coinTip")]:t.thing.
keeper?[t.thing.name,t.thing.keeper.tip()]:t===a.things.mail?[t.thing.name,this.word("parcelTip")]:[t.thing.name,!a.things.meals.has(t)&&this.word("thingTip",{name:t.pet.name})];return[
i,o].filter(Boolean).join(`
`)}box(t){if(t instanceof Po)return t.box();let a=t.el.getBoundingClientRect();return a.height?a:t.c.getBoundingClientRect()}under(t){let a=this.world.pointer,i=a&&this.box(t);return!!i&&
a.x>=i.left-2&&a.x<=i.right+2&&a.y>=i.top-2&&a.y<=i.bottom+2}point(t){let a=this.world,i=a.pointer,o=null;i&&!i.touch&&!i.down&&(o=this.all().find(s=>s.el===t||s.el.contains(t))||[
...a.things.meals].find(s=>this.under(s))||null),o!==this.done&&(this.done=null),!(o===this.on||o&&o===this.done)&&(this.hide(),this.on=o,this.at=I()+(I()-this.warm<f5?k5:c5))}press(){
this.done=this.on,this.hide()}hide(){this.el&&(this.warm=I()),this.el?.remove(),this.el=this.on=null}step(t){let a=this.on;if(!a)return;if(a.live===!1||a.held===!0||a.falls||a.on===
!1||!a.el?.isConnected||a.el.style.visibility==="hidden"||!this.under(a))return this.hide();if(t<this.at)return;let i=this.world;if(this.el){if(a instanceof Po){let u=this.text(a);
u!==this.el.textContent&&(this.el.textContent=u)}}else{let u=this.text(a);if(!u)return;this.el=Ft("div","pxm-extra pxm-say pxm-tag",i.layer),this.el.setAttribute("role","tooltip"),
this.el.textContent=u}let o=this.box(a),s=i.layer.getBoundingClientRect(),[n,r]=[(o.left+o.right)/2-s.left,o.top-s.top],{offsetWidth:h,offsetHeight:c}=this.el,l=i.view(n,r),k=r-c-8,
f=k<l.y0+6?o.bottom-s.top+8:k;this.el.style.transform=`translate(${Math.round(A(n-h/2,l.x0+6,Math.max(l.x0,l.x1-h-12)+6))}px,${Math.round(f)}px)`}};var d5={bow:75e3,halt:2e5,mimic:24e4,knight:15e4,guest:15e4,rival:3e5,ninja:24e4,same:9e5},u5={top:"tophat",beanie:"warm",winter:"warm",woolly:"warm",bowtie:"bow"},w5=["santa","top\
hat","party","straw","crown","postie","bow","scarf","flowers","bunny","shades","warm"],Ok=e=>String(e.wears||"").split("+").map(t=>u5[t]||t).filter(t=>w5.includes(t)),z2=(e,t)=>Ok(
e).find(a=>Ok(t).includes(a)),_k=e=>!e.held&&!e.air&&!e.gone&&!e.side&&!e.sink&&!e.asleep&&!e.roof&&!e.parting,U2=e=>_k(e)&&!e.busy&&e.status==="idle",p5=e=>_k(e)&&e.busy==="act"&&
e.status==="idle"&&!e.scene&&!e.part&&e.way?.key===e.key,ho=(e,t)=>Math.abs(e.x-t.x)-e.half-t.half,Gs=(e,t)=>(t.x-e.x)*Math.sign(e.way.x-e.x)>0,lo=(e,t)=>e.dir=t.x<e.x?-1:1,Ce=e=>e.
loop(e.pick("quiet")),bl=class{constructor(t){this.world=t,this.next=new Map}may(t,...a){let i=[t,...a.map(o=>o.id)].join();return I()<(this.next.get(i)||0)?!1:(this.next.set(i,I()+
d5[t]),!0)}step(){let t=this.world,a=t.pets.filter(r=>r.pack.wear.some(h=>h.id==="court")&&_h(r));for(let r of t.pets)r.first=t.pets.length>1&&a.includes(r)&&ki("bruno")(r);if(t.still||
t.calm()||t.together.hush?.open||t.pets.some(r=>r.busy==="group"))return;let i=a.find(ki("bruno")),o=a.find(ki("brick")),s=a.find(ki("rollo")),n=t.unit;for(let r of t.pets){if(!p5(
r))continue;let h=k=>k&&k!==r&&U2(k)&&k.key===r.key&&!t.together.show(k),c=k=>k!==i&&Ok(k).includes("crown");if(i){let k=r===i?t.pets.find(f=>c(f)&&h(f)):c(r)&&h(i)&&i;if(k&&Gs(r,k)&&
ho(r,k)<26*n&&this.may("rival",r===i?k:r))return this.rival(r,k)}if(r===i){for(let f of a)h(f)&&Gs(r,f)&&ho(r,f)<54*n&&this.may("bow",f)&&this.bow(f,i);for(let f of t.pets)!a.includes(
f)&&!c(f)&&h(f)&&!Gs(r,f)&&ho(r,f)<14*n&&this.may("guest",f)&&this.late(f,i);let k=Math.abs(r.way.x-r.x);h(s)&&!Gs(r,s)&&ho(r,s)<90*n&&k>45*n&&this.may("mimic",s)&&this.mimic(s,i);
continue}if(h(o)&&Gs(r,o)&&Math.abs(r.way.x-r.x)>Math.abs(o.x-r.x)){let k=r.pack.id==="rollo"&&r.suits(["ninja"]);if(k&&ho(r,o)<40*n&&this.may("ninja",r))return this.ninja(o,r);if(!k&&
ho(r,o)<20*n&&this.may("halt",r))return this.halt(o,r)}let l=t.pets.find(k=>h(k)&&Gs(r,k)&&ho(r,k)<24*n&&z2(r,k));if(l&&this.may("same",...[r,l].sort((k,f)=>k.id<f.id?-1:1)))return this.
same(r,l,z2(r,l))}}late(t,a){t.go(async()=>{lo(t,a),t.say("Oh! The king!",null,1500),await t.play(t.pick("scared"),{cycles:1,rate:2}),lo(t,a),await t.act("homage",{rate:2.1}),Ce(t),
await t.wait(500),await t.act("homage",{rate:2.1}),Ce(t),await t.wait(600)})}rival(t,a){let i=t.onward(),o=async(s,n,r,h)=>{lo(s,n),Ce(s),await s.wait(700+r),s.say(h,null,1500),await s.
wait(3600-r),await s.wait(500);let c=s.pack.total(s.pick("homage"))/s.pack.fps(s.pick("homage"));await s.act("homage",{rate:c/2.4}),Ce(s),await s.wait(400),s.say("Hm.",null,1300),await s.
wait(1500)};a.go(()=>o(a,t,1700,"No, you first.")),t.go(async()=>{await o(t,a,0,"You first."),await i()})}ninja(t,a){let i=a.way.x,o=a.errand&&a.onward(),s=this.world.unit,n=Math.sign(
t.x-a.x)||1,r={...a.pack.moves.sneak,rate:1.7},h=t.x-n*(t.half+a.half+12*s);a.go(async()=>{a.dir=n,Ce(a),await a.wait(300),(h-a.x)*n>0&&await a.stride(h,r),Ce(a),t.go(async()=>{t.dir=
-n,Ce(t),t.say("?",null,900),await t.wait(1500),t.dir=n,Ce(t),await Xt(t,()=>(a.x-t.x)*n>t.half+a.half+14*s||a.busy!=="act"),await t.wait(500),t.dir=n,t.say("Halt! Who went there?",
null,1900),await t.play("stomp",{cycles:1,rate:1.3}),Ce(t),await t.wait(1600)}),await a.wait(2e3);let c=t.x+n*(t.half+a.half+26*s);await a.walk(A(n>0?Math.max(i,c):Math.min(i,c),...a.
range()),r),Ce(a),await a.wait(500),await a.play("tickle-giggle",{rate:1.1}),await o?.()})}same(t,a,i){let o=t.onward(),s=i==="santa",[n,r]=s?["I am the real one!","No, I am!"]:["Y\
ou have good taste.","So do you."],h=async(c,l,k,f)=>{lo(c,l),Ce(c),await c.wait(500+k),c.say(f,null,1700),await c.wait(2300-k),s?(c.dir=-c.dir,await c.act("snubbed",{rate:1.3})):await c.
act("done",{rate:1.3}),Ce(c),await c.wait(300)};a.go(()=>h(a,t,1300,r)),t.go(async()=>{await h(t,a,0,n),await o()})}bow(t,a){t.go(async()=>{lo(t,a),await t.act("homage"),lo(t,a),Ce(
t),await t.wait(700)})}halt(t,a){let i=a.onward();t.go(async()=>{lo(t,a),t.say("Halt! Who goes there?",null,1700),await t.play("stomp",{cycles:1,rate:1.3}),Ce(t),await t.wait(1700),
t.say("Oh, it is you. You may pass.",null,2200),await t.act("homage"),Ce(t),await t.wait(1500)}),a.go(async()=>{lo(a,t),Ce(a),await a.wait(1900),a.say("Me!",null,1300),await a.act(
"hello"),Ce(a),await a.wait(900),await i()})}mimic(t,a){let i=this.world.unit,o=a.run,s=()=>a.run===o&&a.way&&!a.air&&a.key===t.key,n=(r,h)=>{let c=Object.values(r.pack.moves).find(
l=>l.id===h)||r.pack.moves.walk;return{m:c,v:c.speed*r.cell*r.pack.fps(c.id)*(c.rate||1)}};t.go(async()=>{let{m:r,v:h}=n(t),c=A(n(a,a.player.id).v/h*1.2,.8,3),l=a.half+t.half+17*i;
if(t.dir=a.dir,t.loop(r.id,{rate:(r.rate||1)*c}),await t.each(f=>{let u=A(a.x-a.dir*l,...t.range())-t.x;return u*a.dir>0&&(t.x+=Math.sign(u)*Math.min(Math.abs(u),r.speed*t.cell*Math.
min(f,4))),!s()&&(Math.abs(u)<2||a.key!==t.key||a.busy==="group")}),Ce(t),await t.wait(350),!U2(a)||a.key!==t.key||ho(a,t)>55*i)return;let k=Math.sign(a.x-t.x)||1;t.dir=k,a.go(async()=>{
a.dir=k,Ce(a),await a.wait(1150),a.dir=-k,a.say("Hm.",null,1500),Ce(a),await a.wait(2500),a.dir=k,Ce(a),await a.wait(2200)}),t.play("tap-blep").catch(()=>{}),await t.wait(1150),await t.
act("homage"),Ce(t),await t.wait(500),await t.play("tickle-giggle",{rate:1.1})})}dub(t){return this.world.still||!ki("bruno")(t)||!_k(t)||!this.may("knight",t)?!1:(t.hush(),t.go(async()=>{
let a=t.scene=new me(t),i=this.world,o=a.u,s=-t.dir,n=()=>{let u=i.pointer&&!i.pointer.touch&&i.look?i.look:{x:t.x-s*26*o,y:t.y-34*o},d=i.view(u.x,u.y);return[A(u.x,d.x0+30*o,d.x1-
30*o),A(u.y,d.y0+34*o,d.y1-8*o)]},r=s>0?17:-5,h=s>0?-5:17,c=[t.x+s*14*o,t.y-14*o];a.set(t.pick("quiet"));let l=new vn(a,t);l.dir=-s,a.sound("flap",{loud:.5}),await l.fly(t.x+s*16*o,
t.y-58*o,420),l.layer(!0),await l.fly(...c,420),l.a=84,a.sound("saber",{loud:.35}),await a.wait(160),await l.fly(t.x+s*12*o,t.y-62*o,560,{a:84}),l.layer(!1),a.sound("drumroll",{loud:.5});
let k=(u,d,w)=>{let[p,m]=n();return hc(s,o,p+u,m+8-d*o,w)};await l.fly(...k(r,14,-36),760,{a:-36,high:8});let f=async u=>{await l.fly(...k(u,0,-36),200,{a:-36});let[d,w]=n();a.sound(
"clink",{loud:.7,x:d});for(let[p,m]of[[-1,-.4],[-.3,-1],[.8,-.6]])a.bit(d+u,w+6,{color:"#fff0a0",size:2*o,ms:420,to:[[p*13*o,m*13*o,0]]});await a.wait(420),await l.fly(...k(u,14,-30),
240,{a:-30})};await f(r),await l.fly(...k(h,14,-30),420,{a:-30,high:14}),await f(h),a.sound("fanfare",{loud:.7}),a.burst(...n(),[pe[1],pe[2],"#ffffff"],18,30*o,2*o),t.say("Arise! F\
rom now on you are a knight.",null,3600),await l.fly(t.x+s*12*o,t.y-62*o,620,{a:84,high:8}),l.layer(!0),await l.fly(...c,480,{a:84}),l.a=void 0,await l.fly(t.x+s*16*o,t.y-56*o,380),
l.layer(!1),await l.fly(t.x+s*9*o,t.y-34*o,380),l.home(),await a._(t.act("homage")),a.close(),t.scene=null,await t.back()},"moment"),!0)}};var xl=([e,t])=>e+Math.random()*(t-e),y5=900,K2=8,m5=120,V2=e=>Math.round(e*2)/2,Ml=class{constructor(t){Object.assign(this,{world:t,start:0,last:-1e9,place:null,next:0,nodded:-1e9,
who:null,before:null,sized:new WeakMap})}note(t=null,a=I()){(!this.start||a-this.last>Ua.pause*1e3)&&(this.start=a,this.next=a+xl(Ua.first)*1e3),this.last=a,this.place=t}get on(){let t=this.
world;return t.settings.company&&t.mode()==="off"&&!t.still}get writing(){return this.on&&this.last-this.start>Ua.least*1e3&&I()-this.last<Ua.pause*1e3}far(t){let a=this.place?.screen;
return this.place===!1?!0:!!a&&(t.x<a.x0||t.x>a.x1||t.y<a.y0-40||t.y>a.y1+80)}long(t){return t.has("well")&&this.last-this.start>Ua.long*1e3&&(t.nodded??-1e9)<this.last-Ua.nods*1e3}ready(t){
let a=this.world.pets.find(o=>o.has(t)&&!this.sized.get(o.player.dress)?.includes(o.pack.id+t));if(!a)return!0;let{dress:i}=a.player;return hs(a,t,K2),this.sized.set(i,[...this.sized.
get(i)||[],a.pack.id+t]),!1}step(t){if(!this.writing||!this.ready("mind"))return;let{pets:a,together:i}=this.world;for(let n of a)!(!n.busy&&n.status==="idle"&&!n.roof&&!n.held&&!n.
air&&!n.gone&&!n.side&&!n.asleep)||!n.has("mind")||n.food||i.hush?.open||this.far(n)?n.settles=0:t>(n.settles||=t+xl(Ua.settle)*1e3)&&(n.settles=0,n.go(()=>this.sit(n),"mind"));if(t<
this.next||this.who||!this.ready("types"))return;let o=a.filter(n=>n.busy==="mind"&&n.has("types")&&!this.far(n)&&this.spot(n)),s=o.filter(n=>n!==this.before);o.length&&(this.who=this.
before=Z(s.length?s:o)),this.next=t+xl(Ua.again)*1e3}async sit(t){let a=t.pick("mind");this.face(t);let i=this.spot(t,"mind",m5);i&&await this.go(t,i.x),i&&(t.dir=i.d),t.tight=!i,t.
loop(a);try{for(;this.writing&&!this.far(t);)await t.wait(250),this.who===t?(await this.along(t),this.who=null,t.loop(a)):this.face(t)&&t.loop(a)}finally{this.who===t&&(this.who=null)}
await t.wait(Math.random()*600),await this.nod(t),await t.back()}async nod(t){this.long(t)&&(t.nodded=this.last,await t.act("well"))}async along(t){let a=t.pick("types"),{pack:i}=t,
o=i.fps(a),s=(i.total(a,2)-i.total(a,1))/o,n=this.spot(t);if(!n)return;await this.go(t,n.x);let r=this.side(t);if(!r)return;t.dir=r,t.seen(a);let h=!1,c=Math.max(1,Math.round(xl(Ua.
along)/s)),l=t.player.play(a,{dir:r,cycles:c}).then(()=>h=!0);for(;!h;)if(await Promise.race([l,t.wait(200)]),!h&&(!this.writing||this.far(t)||I()-this.last>Ua.stops*1e3))return t.
away()}async go(t,a){Math.abs(a-t.x)<=3||(t.passing=t.run,await t.walk(a),t.passing=0)}spot(t,a="types",i=y5){let o=t.ground,[s,n]=t.range(o),r=this.side(t,a);if(r)return{x:t.x,d:r};
if(this.world.settings.wander==="none")return null;for(let h=12;h<=i;h+=12)for(let c of[t.x-h,t.x+h]){let l=c>=s&&c<=n&&!this.world.covers(t,c,o)&&this.side(t,a,c);if(l)return{x:c,
d:l}}return null}side(t,a="types",i=t.x){let o=t.ground,{x0:s,x1:n}=t.view,r=(k,f,u,d=k.x)=>{let[w,p]=hs(k,u,K2).map(m=>(m+2)*k.cell);return k.pack.turn==="flip"&&f!==k.pack.faces?
[d-p,d+w]:[d-w,d+p]},h=this.world.pets.filter(k=>k!==t&&!k.gone&&!k.air&&k.key===t.key).map(k=>r(k,k.dir,k.has("mind")?"mind":"quiet")),c=k=>{let[f,u]=r(t,k,a,i);return f>=Math.max(
o.x0,s)&&u<=Math.min(o.x1,n)&&h.every(([d,w])=>u<d||f>w)};return(t.pack.turn==="flip"?[t.dir,-t.dir]:[t.dir]).find(c)||0}face(t){let a=this.at(t);if(!a||Math.abs(a.x)<.5||t.pack.gaze?.
turns===!1||Math.sign(a.x)===t.dir)return!1;let i=t.dir;return t.dir=-i,this.side(t,"mind")===-i?!0:(t.dir=i,!1)}at(t){let a=this.place,i=t.tight?{x:0,y:1}:null;if(!a||a.y0>t.y-16&&
t.x>a.x0-t.half&&t.x<a.x1+t.half)return i;let s=(a.x0+a.x1)/2-t.x,n=(a.y0+a.y1)/2-(t.y-t.pack.body.h*t.cell*.75);return{x:V2(A(s/280,-1,1)),y:V2(A(n/180,-1,1))}}look(t,a){let i=t.busy===
"mind"&&t.pack.states.mind?.includes(t.player.id),o=i&&this.at(t);if(!i||!o&&!t.heed){t.heed=null;return}let s=t.heed||={k:0,x:o.x,y:o.y,steady:!1},n=1-Math.exp(-a*(t.pack.gaze?.speed||
5)),r={k:o?1:0,x:o?o.x:s.x,y:o?o.y:s.y};s.steady=!0;for(let f in r)Math.abs(r[f]-s[f])<.02?s[f]=r[f]:(s[f]+=(r[f]-s[f])*n,s.steady=!1);if(!s.k){t.heed=null;return}let h=s.x*(t.mirrored?
-1:1),{k:c,y:l,steady:k}=s;return t.pack.gaze?.eyes?{lx:h*c*1.4,ly:g5(l,c),settled:k}:{gaze:{k:c,x:h,y:l,qk:c,qx:h,qy:l},settled:k}}},g5=(e,t)=>1+(e-1)*t;var Yi="#1d1420",$o=(e,t)=>({w:e[0].length,h:e.length,px:[...e.join("")].map(a=>a==="#"?Yi:t[a]||null)}),Wk=[$o(["...........","....####...","..##ggg##..",".#gGGggg##.","#gGgggggd#\
.","#ggggggdd##","#gggggggdd#","#dggggdddd#",".##ddddd##.","...#####...","..........."],{g:"#8a90a0",G:"#b9bfcc",d:"#646a7a"}),$o(["...........",".#######...",".#wwwww##..",".#wlll\
w#w#.",".#wwwww###.",".#wlllllw#.",".#wwwwwww#.",".#wlllllw#.",".#wwwwwww#.",".#########.","..........."],{w:"#fffdf7",l:"#aab6cc"}),$o([".##.....##.","#ss#...#ss#","#sss#.#sss#","\
.#sss#sss#.","..#sssss#..","...#sSs#...","..###S###..",".#rr###rr#.","#r##r#r##r#","#r##r#r##r#",".#rr#.#rr#."],{s:"#c9d2e0",S:"#8b9bb0",r:"#e0453c"})],er=$o([".####........","#yyy\
y########","#y##yyyyyyyy#","#y##yy###y#y#","#yyyy#..#y#y#",".####...####."],{y:"#ffc93f"}),b5=$o([".........##..","........#e#..","......###e#..","....##rrre#..","..##rRrrrr#..",".\
#rrrrrrrd#..","#rrrrrrrd#...",".##rrddd#....","...####......"],{r:"#f0503c",R:"#ff9a80",d:"#b9342a",e:"#3f9a3a"}),x5=$o(["..######...","..#rrrr#...","..#wwww#...","..#rrrr#...","..\
#wwww#...","..#wwww##..",".#wwwwwwr#.","#wwwwwwrr#.","#wwwwwrr#..",".#######..."],{w:"#e9e2d2",r:"#6f8fd8"}),oO=$o([".########.","#wwwwwwww#","#wrrwwrrw#","#wrrwwrrw#","#wwwrrwww#",
"#wwwrrwww#","#wrrwwrrw#","#wrrwwrrw#","#wwwwwwww#",".########."],{w:"#fffdf7",r:"#e0453c"}),_l=[19,21];function Q2(e){let[t,a]=_l,i=Array(t*a).fill(null),o=(s,n,r)=>i[n*t+s]=r;for(let s=0;s<
18;s++)for(let n=0;n<t;n++){let r=n===0||n===t-1||s===0||s===17;(n===0||n===t-1)&&(s===0||s===17)||o(n,s,r?Yi:"#fffdf7")}[[8,"#fffdf7",10],[9,"#fffdf7",9]].forEach(([,s])=>[8,9,10].
forEach(n=>o(n,17,s)));for(let[s,n,r]of[[7,18,Yi],[8,18,"#fffdf7"],[9,18,"#fffdf7"],[10,18,"#fffdf7"],[11,18,Yi],[8,19,Yi],[9,19,"#fffdf7"],[10,19,Yi],[9,20,Yi]])o(s,n,r);if(typeof e==
"number")for(let s=0;s<e;s++)for(let[n,r]of[[0,0],[1,0],[0,1],[1,1]])o(4+s*5+n,8+r,Yi);else e.px.forEach((s,n)=>s&&o(4+n%e.w,3+Math.floor(n/e.w),s));return{w:t,h:a,px:i}}var ar=e=>(e+
1)%3,Bk=(e,t)=>e===t?0:e===ar(t)?1:-1,M5=e=>[0,1,2].map(t=>e.filter(a=>a===t).length).reduce((t,a,i,o)=>a>o[t]?i:t,0),Ek={turns:e=>e.length?(e.at(-1)+1)%3:0,copies:(e,t)=>t.at(-1)??
1,stays:(e,t)=>e.length?Bk(e.at(-1),t.at(-1))<0?ar(e.at(-1)):e.at(-1):1,late:(e,t)=>t.length?ar(t.at(-1)):2,rock:(e,t,a)=>a()<.67?0:a()<.5?1:2,counts:(e,t)=>t.length?ar(M5(t)):1,changes:(e,t,a)=>e.
length?(e.at(-1)+(a()<.5?1:2))%3:2},v5=e=>{let t=Object.keys(Ek);return Ek[e.games?.hand]||Ek[t[[...e.id].reduce((a,i)=>a+i.charCodeAt(0),0)%t.length]]},vl=48,O5=8;function Ck(e,t,a){
let i=Ft("div","pxm-extra pxm-score",e.world.layer),o=Ft("span","",i),s=Ft("button","",i);i.setAttribute("role","status"),s.textContent="×",s.ariaLabel=e.world.t("game_stop"),s.onclick=
()=>t.stop(),e.parts.add(i);let n="",r=()=>{let{x:h,y:c}=a(),l=e.screen,k=i.offsetWidth,f=A(h-k/2,l.x0+6,Math.max(l.x0+6,l.x1-k-6));return i.style.transform=`translate(${Math.round(
f)}px,${Math.round(Math.max(l.y0+6,c-i.offsetHeight))}px)`,i.isConnected};return e.tick(r),{el:i,off(){let h=i.animate?.({opacity:[1,0]},250);h?h.onfinish=()=>i.remove():i.remove()},
set(h){h!==n&&(o.textContent=n=h,r())}}}var _5=({w:e,h:t,px:a},i)=>{let o=Ft("canvas",""),s=o.getContext("2d");return Object.assign(o,{width:e,height:t}),o.style.width=`${e*i}px`,a.
forEach((n,r)=>{n&&(s.fillStyle=n,s.fillRect(r%e,Math.floor(r/e),1,1))}),o},J2=(e,t,a)=>e.play(t,{rate:Math.max(1,e.pack.total(t)/e.pack.fps(t)/a)}),jk=(e,t,a=5)=>{e.still||t.root.
animate?.([0,a,0].map((i,o)=>({translate:`0 ${-i*e.u}px`,easing:o?"ease-in":"ease-out"})),{duration:240})},X2=2,W5=25e3;async function E5(e,t){let{pet:a,world:i,u:o}=e,s=i.t,n=3*vl+
2*O5,r=e.screen,h=a.half+14*o+n,c=a.pack.turn!=="dir"&&a.x+h>r.x1-6||a.x+h>r.x1-6?-1:1,l=()=>A(a.x+c*(a.half+14*o+n/2),r.x0+n/2+6,r.x1-n/2-6),k=()=>a.y-Math.max(6,(a.high-vl)/2),f=h+
12*o,u=c>0?[a.x-a.half,a.x+f]:[a.x-f,a.x+a.half];t.kept=de(e,...u),a.dir=c,a.loop(a.pick("quiet")),a.looks=()=>({x:l(),y:a.y-a.high/2});let d=Ft("div","pxm-extra pxm-hand",i.layer);
d.setAttribute("role","group"),d.ariaLabel=s("game_rps"),e.parts.add(d);let w=null,p=Wk.map((S,F)=>{let H=Ft("button","",d);return H.append(_5(S,3)),H.ariaLabel=H.title=s(`game_sig\
n${F}`),H.onclick=()=>w?.(F),H});e.tick(()=>(d.style.transform=`translate(${Math.round(l()-n/2)}px,${Math.round(k()-vl)}px)`,d.isConnected));let m=[0,0],y=Ck(e,t,()=>({x:l(),y:k()-
vl-10})),g=()=>y.set(s("game_score",{you:m[0],them:m[1],name:a.name})),b=2*o,v=e.prop(Q2(0),0,0),{mine:_,yours:O}=a.fists||={mine:[],yours:[]},x=S=>{v.show(Q2(S).px),v.el.style.opacity=
1},j=()=>Math.max(r.y0+4,a.y-a.high-4*o-_l[1]*b);v.el.style.width=`${_l[0]*b}px`,v.el.style.opacity=0,e.tick(()=>{let S=j();return v.el.style.transform=`translate(${Math.round(a.x-
_l[0]*b/2)}px,${Math.round(S)}px)`,!0}),g(),e.say("Rock, paper or scissors?",6e3),e.voice(a);let M=!1,C=0;for(;Math.max(...m)<X2;){let S=0;d.classList.add("pxm-on");let F=await e._(
new Promise(W=>{w=W,S=V(()=>W(null),W5)}));if(at(S),w=null,d.classList.remove("pxm-on"),F===null)return null;a.hush(),p.forEach((W,R)=>W.classList.toggle("pxm-mine",R===F)),await e.
wait(200);let H=C>1?Math.floor(Math.random()*3):v5(a.pack)(_,O,Math.random);for(let W of[1,2,3])x(W),jk(e,a),e.sound("tick",{loud:.8,pitch:1+W*.06}),await e.wait(330);x(Wk[H]),e.sound(
"pop"),await e.wait(750),a.pack.games?.cheats&&!M&&Bk(F,H)>0&&m[0]<X2-1&&(M=!0,await e.wait(350),a.dir=-c,e.sound("huh",{loud:.4}),await e.wait(500),H=ar(F),x(Wk[H]),e.sound("flap",
{loud:.7}),await e.wait(250),a.dir=c,e.react("gotcha"),e.says({x:a.x,y:j()},"It was that all along.",1700),e.voice(a),await e.wait(1700)),_.push(H),O.push(F);for(let W of[_,O])W.splice(
0,W.length-12);let B=Bk(F,H);C=B?0:C+1,B&&m[B>0?0:1]++,g(),p[F].dataset.is=B>0?"won":B<0?"lost":"same",e.sound(B>0?"coin":B<0?"lose":"twang",{loud:.5}),B<0&&jk(e,a,9),await e.wait(
1e3),v.el.style.opacity=0,p.forEach(W=>{W.classList.remove("pxm-mine"),delete W.dataset.is})}return d.classList.add("pxm-over"),m[0]>m[1]}var Hs=20,Ak=12,Z2=620;async function A5(e,t){
let{pet:a,world:i,u:o}=e,s=a.pack,n=i.together.stage(a,Z2*o);n.key!==a.key&&await e.jump(n,A(a.x,...a.range(n)));let r=e.screen,[h,c]=a.range(),[l,k]=[Math.max(h,r.x0+a.half),Math.
min(c,r.x1-a.half)],f=Math.min(k-l,Z2*o),u=A(a.x-f/2,l,k-f),d=u+f,w=a.y;t.kept=de(e,u-a.half,d+a.half),e.eyes=()=>a.x;let p=s.moves.run||s.moves.walk,m=190*o,y=A(m/(p.speed*a.cell*
s.fps(p.id)),.8,3),g=s.states.dine?.[0],[b,v,_]=s.games?.bite||[...s.mouth||[s.body.w*.4,s.body.h*.5],7],O=s.foods.some($t=>$t.id==="chilli"),x=O?x5:i.packs.flatMap($t=>$t.foods.some(
Yt=>Yt.id==="chilli")?[$t.thing("chilli")]:[])[0]||b5,j=s.foods.filter($t=>!$t.reward).map($t=>s.thing($t.id)),M=()=>({x:a.x+a.dir*b*a.cell,y:a.y-v*a.cell}),C=new Set,S=Ck(e,t,()=>({
x:(u+d)/2,y:w-a.high-70*o})),F=$t=>S.set(H("game_caught",{n:B,of:Ak,time:`0:${String(Math.ceil($t)).padStart(2,"0")}`})),H=i.t,B=0,W=0,R=0,D=0,P=a.x,L=0,X=0,J=0;F(Hs),a.loop(a.pick(
"quiet")),e.say("You point, I run!",1900),e.voice(a),await e.wait(2e3),a.hush(),e.sound("whistle",{loud:.5}),a.looks=()=>{let $t=[...C].filter(Yt=>!Yt.done).sort((Yt,It)=>It.y-Yt.y)[0];
return $t?{x:$t.x,y:$t.y}:{x:a.x+a.dir*60*o,y:r.y0}};let et=($t,Yt)=>{let It=J>2&&Math.random()<.2,Ht=It?x:Z(j),Qt=N(1.05,.68,$t/Hs),Zt=m*Qt*.95,dt=A(P+(Math.random()*2-1)*Zt,u,d);
P=A(dt,u,d),J++,D=Yt+Qt*1e3;let Kt=Ht.h*o,te=e.prop(Ht,dt,r.y0,"pxm-falls");C.add({q:te,thing:Ht,nasty:It,x:dt,y:r.y0-Kt/2,h:Kt,v:(w-r.y0+Kt)/N(2.9,2.1,$t/Hs),at:0})},E=($t,Yt)=>{e.
sound($t.nasty?"slurp":"gulp",{loud:.8});let It=$t.thing.px.filter(Qt=>Qt&&Qt!==Yi&&!/^#[0-3]/.test(Qt)),Ht=M();for(let Qt=0;Qt<6;Qt++)e.bit(Ht.x,Ht.y,{color:Z(It)||"#fff",size:2*o,
to:[[(Math.random()-.5)*26*o,-8*o*Math.random()],[(Math.random()-.5)*40*o,40*o]],ms:520});$t.nasty?(B=Math.max(0,B-1),X=Yt+1500,L=X,e.react("laugh")):(B++,B===Ak&&e.sound("fanfare",
{loud:.5}))};return await e._(new Promise($t=>{e.tick(Yt=>{R||=Yt;let It=Math.min(.05,W?(Yt-W)/1e3:0),Ht=(Yt-R)/1e3;if(W=Yt,a.air||a.held)return!0;Ht<Hs-2.4&&Yt>=D&&et(Ht,Yt);let Qt=A(
i.look?.x??a.x,u,d),Zt=Qt-a.x;if(Yt>=L){if(Math.abs(Zt)>5*o||a.player.id===p.id&&Math.abs(Zt)>o){let dt=Math.sign(Zt);(a.player.id!==p.id||a.dir!==dt)&&(a.dir=dt,a.loop(p.id,{rate:y})),
a.x+=dt*Math.min(Math.abs(Zt),m*It)}else(a.player.id===p.id||X||a.player.id===g)&&a.loop(a.pick("quiet"));X=0}else if(X&&Math.random()<It*26){let[dt,Kt]=Oe(a);e.bit(dt,Kt,{color:Z(
["#ff5a3c","#ffb340","#ffe08a"]),size:3*o,to:[[a.dir*(14+26*Math.random())*o,-(4+14*Math.random())*o,0]],ms:480})}for(let dt of C){if(dt.eat){let te=A((Yt-dt.eat)/dt.ms,0,1),fe=M();
if(dt.q.at(N(dt.x,fe.x,Math.sqrt(te)),N(dt.y,fe.y,te*te)+dt.h/2),te<1)continue;dt.q.el.style.clipPath="inset(0 0 50% 0)",dt.bit?Yt-dt.bit>90&&(dt.q.away(0),C.delete(dt)):(dt.bit=Yt,
E(dt,Yt),dt.nasty&&a.loop(a.pick("scared"),{rate:2}));continue}if(dt.done){let te=(Yt-dt.done)/1e3;te<.34?dt.q.at(dt.x+dt.way*te*40*o,w-q(te/.34)*9*o):te<.8?dt.q.at(dt.x+dt.way*.34*
40*o,w,dt.h*Q((te-.34)/.46)):(dt.q.away(0),C.delete(dt));continue}dt.y+=dt.v*It,dt.q.at(dt.x,dt.y+dt.h/2);let Kt=(w-v*a.cell-dt.y)/dt.v;if(Yt>=L&&Kt<.24&&Kt>-.08&&Math.abs(dt.x-a.x)<
a.half*.95){let te=dt.x-a.x;Math.abs(te)>a.half*.4&&(a.dir=Math.sign(te)),dt.eat=Yt,dt.ms=Math.max(90,Kt*1e3),L=Yt+dt.ms+190,g&&a.player.play(g,{dir:a.dir,at:Math.max(0,_-3),rate:3/
s.fps(g)/(dt.ms/1e3)})}else dt.y+dt.h/2>=w&&(dt.done=Yt,dt.way=Math.random()<.5?-1:1,e.sound("step",{x:dt.x,loud:.5}))}return F(Math.max(0,Hs-Ht)),Ht<Hs||C.size?!0:($t(),!1)})})),e.
sound("whistle",{loud:.5}),i.most(a,"caught",B),B>=Ak}var Ol=240,S5=560,R5=3,B5=5e4;async function j5(e,t){let{pet:a,world:i,u:o}=e,s=a.pack,n=i.t,r=i.together.stage(a,560*o);r.key!==
a.key&&await e.jump(r,A(a.x,...a.range(r)));let h=Ze(s,"your key",er),c=e.screen,l=Ck(e,t,()=>({x:a.x,y:a.y-a.high-46-4*o})),k=()=>i.look||{x:a.x,y:a.y},f=I()+B5,u=(H,B)=>e.says(a,
H,B),d=()=>k().x<a.x?-1:1,w=()=>s.turn==="dir"?1:d(),p=w(),m=null,y=R5,g=!1,b=!1;t.sign=l,l.set(n("game_has",{name:a.name})),t.kept=[];let v=async()=>{let[H,B]=a.range(),W=Math.max(
H,c.x0+a.half),R=Math.max(W,Math.min(B,c.x1-(s.turn==="dir"?a.laid(h)+8*o:a.half))),{x:D}=k(),P=s.turn==="dir"?[D-Ol*o,R]:[D-Ol*o,D+Ol*o].filter(et=>et>=W&&et<=R),L=[...P].sort((et,E)=>Math.
abs(et-a.x)-Math.abs(E-a.x))[0]??(D-W>R-D?W:R),X=A(L,W,R);a.item=h,a.loop(s.moves.carry.id,{item:h}),await e.walk(X,"carry"),p=w(),a.dir=p,a.item=null,await e._(a.player.play(a.pick(
"give"),{item:h,dir:p,rate:2,had:!0}));let J=a.x+p*a.laid(h);a.loop(a.pick("quiet")),m={q:e.prop(er,J,a.y,"",{of:a}),x:J,y:a.y},e.sound("clink",{loud:.4})},_=async()=>{if(g){g=!1;let[
D,P]=a.range(),L=a.apart(h,null),X=m.x,J=A(X,Math.max(D,c.x0)+(s.turn==="dir"?L:0),Math.min(P,c.x1)),et=Math.min(m.y,a.y);await e.carry(Math.max(160,Math.sqrt(Math.max(0,a.y-et)/1400)*
1e3),E=>{m.x=N(X,J,E),m.y=N(et,a.y,E*E),m.q.at(m.x,m.y)}),e.sound("clink",{loud:.6})}let[H,B]=a.range(),W=a.apart(h,null),R=s.turn==="dir"?1:Math.sign(m.x-a.x)||p;(m.x-R*W<H-4||m.x-
R*W>B+4)&&(R=-R),s.turn==="dir"&&(R=1),await e.walk(m.x-R*W,"run"),a.dir=R,m.q.away(0),m=null,await e._(a.player.play(a.pick("take"),{item:h,dir:R,rate:2}))},O=()=>{g=!0,e.sound("k\
eys",{loud:.8}),l.set(n("game_got")),e.react("notice",{most:1})},x=[],j=!1,M=null,C=!1;e.tick(()=>{let H=k(),B=I();for(x.push([B,H.x,H.y]);x[0][0]<B-140;)x.shift();let[W,R,D]=x[0];
return j=B-W>60&&Math.hypot(H.x-R,H.y-D)/((B-W)/1e3)>S5*Math.max(1,o/1.5),M&&Math.hypot(H.x-M.x,H.y-M.y)>5&&(C=!0),m&&(g?(m.x=H.x+14+4*o,m.y=H.y+18+4*o,m.q.at(m.x,m.y),m.q.el.classList.
contains("pxm-among")&&m.q.el.classList.remove("pxm-among")):b&&Math.hypot(H.x-m.x,H.y-(m.y-3*o))<15*o&&O()),!0});let S=()=>g&&Math.hypot(k().x-a.x,k().y-a.y)>Ol*.8*o;for(a.item=h,
a.loop(s.moves.carry.id,{item:h}),u("Look what I have!",1500),await e.wait(1500),await v();I()<f;){M=null,b=!0;let H=-d();a.dir=H,a.looks=()=>({x:a.x+H*300*o,y:a.y-a.high}),l.set(g?
n("game_got"):n("game_away",{name:a.name})),l.el.classList.remove("pxm-watch");let B=1e3+Math.random()*1500;for(let R=0;R<B&&!(j&&R>250);R+=40){if(S())return F();await e._(new Promise(
D=>V(D,40)))}if(u("?",700),await e._(new Promise(R=>V(R,420))),S())return F();b=!1,a.dir=d(),a.looks=k,l.set(n("game_looks",{name:a.name})),l.el.classList.add("pxm-watch"),C=!1,await e.
_(new Promise(R=>V(R,260))),M={...k()};let W=900+Math.random()*1100;for(let R=0;R<W&&!C;R+=40)await e._(new Promise(D=>V(D,40)));if(C){if(M=null,y--,l.set(n(y?"game_seen":"game_los\
t",{n:y})),e.react("laugh"),a.pack.states.shout?await e._(J2(a,a.pick("shout"),1.5)):(e.voice(a,{as:s.sounds?.make?.angry?"angry":void 0,loud:.9}),jk(e,a,9),u("Saw you!",1e3),await e.
wait(700)),a.looks=null,await _(),!y)break;await v()}}return m&&await _(),a.dir=w(),a.item=h,a.loop(s.moves.carry.id,{item:h}),await e.wait(500),a.item=null,await e._(a.away()),!1;
async function F(){M=null,b=!1,l.set(n("game_yours"));let{x:H,y:B,q:W}=m,R=i.bottom(H)+er.h*o;return m=null,a.dir=d(),a.looks=null,l.el.classList.remove("pxm-watch"),await e._(new Promise(
D=>{let P=I();e.tick(L=>{let X=B+700*((L-P)/1e3)**2;return W.at(H,Math.min(X,R)-Math.max(0,X-(R-er.h*o)),Math.max(0,X-(R-er.h*o))),X<R?!0:(W.away(0),D(),!1)})})),e.sound("coin",{loud:.6}),
!0}}var Sk={rps:{play:E5,ok:()=>!0},catch:{play:A5,ok:(e,t)=>t.points},sneak:{play:j5,ok:(e,t)=>t.points&&!!e.pack.hands&&!!e.pack.states.take&&!!e.pack.states.give}};var Rk=9e3,C5=420,Wl=class{constructor(t,a=()=>!1){this.world=t,this.invites=a,this.now=null}get on(){return this.now?.scene.open?this.now:null}has(t){return this.on?.pet===t}list(t){
return Object.keys(Sk).filter(a=>Sk[a].ok(t,this.world))}start(t,a){let i=this.world,o=Sk[t];return!o||!a||a.dead||a.held||i.still||i.mode()!=="off"||!o.ok(a,i)?!1:(this.stop(),a.hush(),
a.go(async()=>{await a.down(),a.cast=a;let s=a.scene=new me(a),n=this.now={id:t,pet:a,scene:s,stop:()=>this.stop(),since:I(),typed:i.typed};s.asked=!0,s.name=t,a.root.classList.add(
"pxm-plays"),s.risks.push(()=>a.root.classList.remove("pxm-plays"));let r=await s._(o.play(s,n));a.looks=null,a.item=null,await s._(this.over(n,r)),s.close(),await a.settle()},"gro\
up"),!0)}async over({id:t,pet:a,scene:i,sign:o},s){let n=this.world;if(o?.off(),s===null)return void i.say("Another time, then.",1800);if(n.count(a,"played"),s){n.count(a,"beaten"),
n.earn(a,"game"),i.sound("tada",{loud:.6});let l=ze(new Date);n.save.purse.won!==l&&(n.save.purse.won=l,n.news(a,n.t("game_prize",{what:n.snack(a)}),"care"))}else i.sound("lose",{loud:.5});
let{glad:r,sad:h}=a.pack.games||{},c=t==="catch"||!s;t==="catch"?i.say(s?"That was tasty!":"A few got away.",2200):t==="sneak"?i.say(s?"Fine. Have it back.":"Mine now!",2200):i.say(
s?"You win!":"I win!",2200),i.react(s?"notice":"laugh"),await J2(a,c?r||a.pick("party"):h||a.pick("tickle"),2.6)}stop(){let t=this.on;if(!t)return;this.now=null;let a=t.pet;a.go(async()=>{
await a.away(),await a.back()})}press(t){let a=this.on;!a||I()-a.since<400||t.target.closest?.(".pxm-hand, .pxm-score")||a.pet.root.contains(t.target)||a.id==="sneak"&&this.world.layer.
contains(t.target)||this.stop()}think(){let t=this.world,a=this.on;if(a){(t.typed>a.typed||t.mode()!=="off"||t.still||t.state.waiting)&&this.stop();return}if(!this.invites()||t.settings.
surprises==="never"||t.still||t.calm()||t.state.waiting||!t.pointer||!t.odds.due("game"))return;let i=t.pets.filter(o=>!o.busy&&!o.roof&&!o.bubble&&t.free(o)&&I()-t.touched<4e3&&Math.
hypot(t.look.x-o.x,t.look.y-o.y)<C5*Math.max(1,t.unit));!i.length||t.pets.some(o=>o.scene)||this.ask(Z(i))}ask(t){let a=this.world,i=Z(this.list(t));a.odds.took("game");let o=[[a.t(
"game_yes"),()=>this.start(i,t)],[a.t("game_no"),()=>{}]];i==="catch"?t.say("I could eat. Help me catch something?",o,Rk):i==="sneak"?t.say("I have your key. Come and get it!",o,Rk):
t.say("Rock, paper, scissors?",o,Rk),a.sounds.effect(t.pack.sounds?.make?.call?"call":"hm",{by:t,x:t.x,loud:.5})}};var ir=52,or=38,Nk=2,tp="#2a2433",N5="#dfe4f4",T5=[[12,13,11],[24,11,11],[38,12,11],[42,23,10],[30,27,11],[14,25,11]],co={w:12,h:14,puffs:[[7,4,3.4],[3.5,11,2.6]]};function ep(e,t,a,i=1){
let o=(n,r,h)=>a.some(([c,l,k])=>(n-c)**2+(r-l)**2<(k+h)**2),s=[];for(let n=0;n<t*i;n++)for(let r=0;r<e*i;r++){let h=Math.floor(r/i),c=Math.floor(n/i);s.push(o(h,c,-1)?o(h+1,c+2,-1)?
"#ffffff":N5:o(h,c,.3)?tp:null)}return s}function Tk({w:e,h:t,px:a}){let[i,o,s,n]=[e,-1,t,-1];a.forEach((c,l)=>{if(!c)return;let k=l%e,f=Math.floor(l/e);i=Math.min(i,k),o=Math.max(
o,k),s=Math.min(s,f),n=Math.max(n,f)});let[r,h]=[Math.max(0,o-i+1),Math.max(0,n-s+1)];return{w:r,h,px:Array.from({length:r*h},(c,l)=>a[(s+Math.floor(l/r))*e+i+l%r]||null)}}function q2({
w:e,h:t,px:a},i,o){let s=Math.max(1,Math.floor(Math.min(i/e,o/t)));return s===1?{w:e,h:t,px:a}:{w:e*s,h:t*s,px:Array.from({length:e*t*s*s},(n,r)=>a[Math.floor(r/(e*s*s))*e+Math.floor(
r%(e*s)/s)])}}function I5(e,t){let a=ir*Nk,i=or*Nk,o=ep(ir,or,T5,Nk),s=o.map(c=>c&&c!==tp),n=(c,l,k)=>c.px.forEach((f,u)=>{let d=l+u%c.w,w=k+Math.floor(u/c.w);f&&d>=0&&d<a&&w<i&&s[w*
a+d]&&(o[w*a+d]=f)}),r=t?q2(Tk(e),32,32):q2(Tk(e),72,50),h=a/2+1;if(t){let c=Tk(t);n(c,Math.round(33-c.w/2),Math.max(9,i-10-c.h)),h=75}return n(r,Math.round(h-r.w/2),Math.round(i/2-
r.h/2)),{w:a,h:i,px:o}}function ap(e,t,a,i){let o=Ft("button","pxm-wish",e),s=(r,h,c)=>{let l=Ft("canvas","",o);return re(l,r.w,r.h,r.px),l.style.width=`${h*t}px`,l.style.height=`${c*
t}px`,l};o.style.width=`${ir*t}px`,o.style.height=`${(or+co.h)*t}px`,s(I5(a,i),ir,or);let n=s({w:co.w,h:co.h,px:ep(co.w,co.h,co.puffs)},co.w,co.h);return o.cloud=!0,o.lead=r=>{n.style.
visibility=r===null?"hidden":"",r!==null&&(n.style.transform=`translate(${Math.round(Math.max(8*t,Math.min((ir-18)*t,r-2*t)))}px,${Math.round(or*t)}px)`)},o}var ip=6e4,op=4e3,np=(e,t,a)=>({w:e,h:t.length,px:[...t.join("")].map(i=>a[i]||null)}),rp={k:"#2a2433",w:"#ffffff",y:"#ffd34d"},Y5=np(12,["..kk........",".kwwk.......",".kwwk......\
.",".kwwkkk.....",".kwwkwwkkk..","kkwwkwwkwwk.","kwkwwwwwwwk.","kwwwwwwwwwk.",".kwwwwwwwk..","..kwwwwwk...","..kkkkkkk..."],rp),D5=np(10,["...kkkk...",".kkyyk....",".kyyk.....","ky\
yk......","kyyk......","kyyk.....k","kyyykk.kkk",".kyyyyyyk.",".kkyyyykk.","...kkkk..."],rp),G5=[{id:"photo",words:"wishPhoto",all:"wishPhotoAll",two:!0,pic:"photo"},{id:"party",words:"\
wishDance",pic:"party-5"},{id:"band",words:"wishBand",pic:"band"},{id:"hide",words:"wishHide",pic:"hidden"},{id:"goal",words:"wishGoal",pic:"goals"},{id:"sit",words:"wishSit",two:!0},
{id:"race",words:"wishRace",pic:"won"},{id:"story",words:"wishStory",two:!0,told:!0,pic:"story"}],sp=e=>{let{pack:t}=e,a=t.states.idle[0];return{w:t.W,h:t.H,px:t.draw(a,0,{...e.player.
dress,shadow:!1})}},H5=(e,t)=>{let{pack:a}=e,[i,o]=[a.wear[0].id,t].map(s=>a.draw(a.states.idle[0],0,{...a.dress(s,e.colour),shadow:!1}));return{w:a.W,h:a.H,px:Array.from(o,(s,n)=>s!==
i[n]?s:null)}},P5=(e,t)=>{let{pack:a}=e;return{w:a.W,h:a.H,px:a.draw(a.states.idle[0],0,{...a.dress(e.wears,t),shadow:!1})}},El=class{constructor(t){this.world=t,this.on=null,this.
hushed=0,this.last=I()}get may(){let{settings:t,still:a,empty:i}=this.world;return t.wishes&&t.bubbles&&!t.unlocked&&!t.through&&!a&&!i}words(t,a){let i=this.world.t(t,a);return i&&
i!==t?i:""}of(t){let a=this.world,{together:i,settings:o}=a,{pack:s}=t,n=[],r=(k,f,u,d,w,p={})=>f&&u&&n.push({id:k,pet:t,words:f,pic:u,needs:d,go:w,...p});for(let k of G5){let f=k.
told?a.pets.find(w=>w!==t&&i.ready(k.id,w,!0)&&i.partners(k.id,w,!0).includes(t)):t;if(!f||!i.ready(k.id,f,!0))continue;let u=k.all&&i.others(t,!0).length>1,d=k.told?f:k.two&&!u?this.
friend(t,i.partners(k.id,t,!0)):null;k.two&&!u&&!d||r(k.id,this.words(u?k.all:k.words,{name:d?.name}),k.pic?Vc("shared",k.pic):sp(d),`scene:${k.id}`,()=>i.play(k.id,f,!0,d),{who:d,
face:k.pic?d:null,ok:()=>i.ready(k.id,f,!0)&&(!d||a.pets.includes(d))})}let h=Z(s.foods.filter(k=>t.own.snacks[k.id]>0));h&&r(`feed:${h.id}`,this.words("wishSnack",{what:h.name}),s.
thing(h.id),`feed:${h.id}`,()=>t.feed(h.id),{ok:()=>t.own.snacks[h.id]>0});let c=ri(s,t.own,o),l=Z(s.wear.slice(1).filter(k=>Va("wear",k,t.own,o)&&!Jo(s,c,k.id)));return l&&r(`wear\
:${l.id}`,this.words("wishWear",{what:l.name}),H5(t,l.id),`wear:${l.id}`,()=>{t.own.wear=Qa(s,ri(s,t.own,o),l.id),t.dressUp(),a.count(t,`wear:${l.id}`)},{ok:()=>!Jo(s,ri(s,t.own,a.
settings),l.id)}),r("tap",this.words("wishStroke"),Y5,"tap",()=>{t.taps=3,t.tap()}),o.quiet==="off"&&r("quiet",this.words("wishQuiet"),D5,"quiet",()=>this.quiet(t)),this.own(t,r),n}own(t,a){
let{together:i,settings:o}=this.world,{pack:s}=t,n=s.wish,r={own:!0},h=n&&Vc(t.id,n.pic);if(n){if(n.act){let c=s.acts?.find(l=>l.id===n.act);c&&a(`${t.id}:${n.act}`,c.name,h,`act:${n.
act}`,()=>t.special(n.act),r)}else if(n.scene)i.ready(n.scene,t,!0)&&a(`${t.id}:${n.scene}`,this.words(n.words),h,`scene:${n.scene}`,()=>i.play(n.scene,t,!0),{...r,ok:()=>i.ready(n.
scene,t,!0)});else if(n.colour){let c=yo(s,t.own,o),l=Z(s.colours.filter(k=>k.id!==c&&Va("colours",k,t.own,o)));l&&a(`${t.id}:colour`,this.words("wishColour",{what:l.name}),P5(t,l.
id),`colour:${l.id}`,()=>{t.own.colour=l.id,t.dressUp(),this.world.count(t,`colour:${l.id}`)},r)}}}friend(t,a){let i=this.world.together,o=a.filter(n=>i.tie(t.id,n.id)==="friends"),
s=a.filter(n=>i.tie(t.id,n.id)!=="rivals");return Z(o.length&&Math.random()<.6?o:s)}start(t,a){let i=this.world,o=t||Z(i.pets.filter(c=>!c.friend&&this.clear(c)));if(!o||this.on)return!1;
let s=this.of(o),n=i.odds.fresh("wish:",s,c=>c.id),r=a?s.filter(c=>c.id===a||c.id.startsWith(`${a}:`)):n.length?n:s,h=Z(r.flatMap(c=>c.own?[c,c,c]:c.who?[c,c]:[c]));return h?(i.odds.
took("wish",`wish:${h.id}`,!0),this.on=Object.assign(h,{left:yr.stays*6e4,el:null,asked:0}),o.go(()=>o.act("thinking")),!0):!1}clear(t){let a=this.world;return a.free(t)&&!t.asleep&&
!t.roof&&!t.scene&&!t.part&&!t.busy&&!t.sink&&!t.side&&!a.together.hush?.open}think(t){let a=this.world,i=t-this.last;if(this.last=t,!this.may)return this.drop();if(this.on)return this.
keep(t,i);let o=ze(new Date),s=a.save;s.wish?.day!==o&&(s.wish={day:o,had:!1},a.odds.dawn(),a.store()),!(s.wish.had||a.odds.t<(a.odds.pace.due.wish??0)||a.odds.t<a.odds.quiet)&&(a.
calm()||a.games?.on||a.state.waiting||t-a.touched>ip||a.pets.some(n=>["group","secret","held"].includes(n.busy))||this.start()&&(s.wish.had=!0,a.store()))}keep(t,a){let i=this.world,
o=this.on,s=o.pet;if(!i.pets.includes(s))return this.drop();if(o.needs==="quiet"&&i.settings.quiet!=="off")return this.saw(s,"quiet");if(o.asked){if(t-o.asked<op||s.busy)return;o.asked=
0}let n=i.mode()==="off"&&!i.games?.on&&!i.state.waiting&&this.clear(s);if(o.who&&!i.pets.includes(o.who))return this.drop();if(o.off=n&&o.ok&&!o.ok()?o.off||t:0,o.off&&t-o.off>op/
2)return this.hide();if(!n)return this.hide();o.off&&!o.el||s.bubble&&s.bubble!==o.el||((s.bubble!==o.el||!o.el)&&this.show(),t-i.touched<ip&&i.tag.on!==o&&(o.left-=a),o.left<=0&&this.
drop())}show(){let t=this.world,a=this.on,i=a.pet;if(t.clouds){let o=ap(t.layer,t.unit,a.pic,a.face&&sp(a.face));o.setAttribute("aria-label",t.line(a.words)),o.onclick=()=>this.grant(),
i.hush(),i.bubble=o,i.placeBubble()}else i.say(a.words,()=>this.grant(),0);a.el=i.bubble,a.heard||t.sounds.effect("pop",{by:i,loud:.35,pitch:1.5}),a.heard=!0}hide(){let t=this.on;t?.
el&&(this.world.tag.on===t&&this.world.tag.hide(),t.pet.bubble===t.el&&t.pet.hush(),t.el=null)}drop(){this.on&&(this.hide(),this.on=null)}grant(){let t=this.on;!t||t.asked||(this.hide(),
this.world.tag.press(),t.asked=I(),t.go(),this.on===t&&(t.pet.asked=!0))}saw(t,a){let i=this.on;!i||i.pet!==t||i.needs!==a||(this.drop(),this.world.count(t,"wish"),this.world.coin(
t,this.words("wishThanks")))}quiet(t){this.hushed=I()+yr.quiet*6e4,this.saw(t,"quiet"),t.sleep()}};var $5=28,hp=6,L5=(e,t)=>e.parts.length!==t.parts.length||t.parts.some((a,i)=>{let o=e.parts[i];return a.key!==o.key||Math.abs(a.x0-o.x0)>=.1||Math.abs(a.x1-o.x1)>=.1}),F5="textare\
a, [contenteditable]:not([contenteditable=false]), input:not([type=range], [type=checkbox], [type=radio], [type=color], [type=file])",z5="button, input, select, textarea, [role=but\
ton], [role=radio], [role=checkbox], [role=option], [role=menuitem], [role=tab], [contenteditable=true]",Al=class{constructor({layer:t,packs:a,cast:i=[],places:o,settings:s,save:n,
t:r,line:h=H=>H,onSave:c=()=>{},onLevel:l=()=>{},onPanel:k=()=>{},onMenu:f=()=>!1,onOpen:u=()=>{},homeSide:d=()=>"right",still:w,quakes:p=()=>t,lands:m=()=>{},screens:y,heard:g,avoid:b=()=>[],
taken:v=null,mail:_=null,parcels:O=null,tale:x=null,naps:j=null,glides:M=!0,points:C=!0,invites:S,clouds:F=!0}){Object.assign(this,{layer:t,packs:a,cast:i,places:o,settings:s,save:n,
t:r,line:h,onSave:c,onLevel:l,onPanel:k,onMenu:f,onOpen:u,homeSide:d,quakes:p,lands:m,screens:y,heard:g,avoid:b,taken:v,naps:j,points:C,glides:M,clouds:F,stirred:I(),pets:[],parting:new Set,
friends:new Map,littles:new Set,toy:null,gone:!1,touched:I(),typed:-1e9,last:I(),born:I(),thought:0,looks:Math.floor(Math.random()*60),state:{state:"idle",helpers:[],waiting:null},
ids:new WeakMap,seen:new WeakMap,count_:0,steps:0,ends:new Map,told:new Set,tops:{}});let H=typeof nt=="function"?nt("(prefers-reduced-motion: reduce)"):null;this.holds=w||(()=>!!H?.
matches),this.watched=Object.fromEntries(a.map(L=>[L.id,Dl(L)])),this.odds=new wr(this),this.things=new Jr(this),this.tag=new gl(this),this.spots=new ml(this),this.post=new Gh(this,
_),this.snailpost=new Zh(this,O),this.stories=new al(this,x),this.crew=new Lr(this),this.together=new Nh(this),this.manners=new bl(this),this.sounds=new Ws(this),this.company=new Ml(
this),this.games=new Wl(this,S),this.wishes=new El(this),this.offs=[];let B=(L,X,J)=>{ot(L,X,J),this.offs.push(()=>st(L,X,J))},W=()=>{this.touched=I()};t.onmousedown=L=>L.preventDefault(),
B("pointermove",L=>{W();let X=t.getBoundingClientRect();this.look={x:L.clientX-X.left,y:L.clientY-X.top},this.pointer={x:L.clientX,y:L.clientY,down:L.buttons>0,touch:L.pointerType===
"touch"},this.yield(),this.tag.point(L.target);let{x:J,y:et}=this.look;(this.tag.on||this.pets.some(E=>Math.hypot(E.x-J,E.y-et)<Tc*Math.max(1,this.unit)+E.high))&&this.wake()},{passive:!0}),
B("pointerdown",L=>{W(),this.tag.press(),this.games.press(L);let X=t.getBoundingClientRect();for(let J of this.pets){let et=J.bubble&&!J.asking&&J.said;et&&L.clientX-X.left>et.x&&L.
clientX-X.left<et.x+et.w&&L.clientY-X.top>et.y&&L.clientY-X.top<et.y+et.h&&(J.bubble.contains(L.target)||J.hush())}},{passive:!0});let R=L=>{this.pointer&&(this.pointer.down=!1),this.
yield(),L.pointerType==="touch"&&(this.pointer=null)};B("pointerup",R,{passive:!0}),B("pointercancel",R,{passive:!0}),B("visibilitychange",()=>this.sounds.obey()),B("blur",()=>{this.
pointer=null,this.yield()}),B("pointerout",L=>{!L.relatedTarget&&L.pointerType!=="touch"&&(this.pointer=null)},{passive:!0}),B("keydown",W,!0);for(let L of["pointerup","click","key\
down"])B(L,X=>this.sounds.touch(X),{passive:!0,capture:!0});B("input",L=>{W(),this.typed=I();let X=L.target?.closest?.(F5);if(!X||this.layer.contains(X))return;let J=X.getBoundingClientRect(),
et=t.getBoundingClientRect();this.company.note({x0:J.left-et.left,x1:J.right-et.left,y0:J.top-et.top,y1:J.bottom-et.top})},!0);let D=j?null:sf(this);D&&this.offs.push(D.stop);let P=L=>{
if(this.raf=ct(P),this.step(this.dozed?Math.max(L,I()):L),this.dozed=!1,this.empty&&!this.parting.size)return this.rest();let X=this.naps?this.naps():D?0:!1,J=X===!1?0:of(this,this.
last);if(!J)return;D?.see([t,...this.surfaces().flatMap(E=>E.el||[])]),lt(this.raf),this.raf=0,this.dozed=!0;let et=this.last+J-X;this.dozes=V(()=>this.dozes=V(this.wake,et-I()),et-
I()-25)};this.wake=()=>{at(this.dozes),this.gone||(this.raf||=ct(P))},this.apply(s),this.wake()}get empty(){return this.settings.on===!1}rest(){at(this.dozes),lt(this.raf),this.raf=
0,this.sounds.close(),this.layer.classList.add("pxm-hidden")}get pace(){let t=[...this.pets,...this.parting].filter(a=>a.air||a.player.id!==a.pack.moves.walk.id);return Math.max(0,
...t.map(a=>a.going||0))*Di()}get still(){return this.holds()}apply(t){this.settings=t;let a=this.empty?[]:t.pets;this.empty||this.wake(),this.unit=hr(t.size),this.layer.classList.
toggle("pxm-through",t.through),this.layer.classList.toggle("pxm-hidden",this.mode()==="hidden"),this.measured=0;for(let i of[...this.pets])if(i.friend?this.empty||this.friends.get(
i.id)!==i.friend:!a.includes(i.id)){for(let o of this.things.all)o.by===i&&this.together.put(o);this.parting.add(i),i.leave(),this.pets.splice(this.pets.indexOf(i),1);for(let o of[
...this.things.set,...this.things.meals])o.pet===i&&this.things.lift(o,!0)}for(let i of a.map(o=>this.packs.find(s=>s.id===o)))if(i&&!this.pets.some(o=>o.id===i.id)){for(let s of[...this.
parting])s.id===i.id&&s.remove();let o=new Sn(this,i);this.pets.push(o),o.x=o.free(o.homeX()),this.last-this.born>5e3&&V(()=>this.greet(o),2600)}if(!this.empty){for(let i of this.friends.
values())if(!this.pets.some(o=>o.friend===i)){let o=new Sn(this,i.pack,i);this.pets.push(o),o.x=o.free(o.homeX()),V(()=>this.greet(o),2600)}}for(let i of this.pets)i.dressUp(),!t.bubbles&&
!i.asking&&i.hush();this.share(),this.things.trim(this.empty?0:t.things),this.sounds.on||this.sounds.close(),this.sync()}get family(){return this.pets.filter(t=>!t.friend)}welcome(t,a,{
of:i="",...o}={}){let s=this.packs.find(r=>r.id===a);if(!s||this.empty||this.packs.some(r=>r.id===t))return null;let n=this.friends.get(t);if(n?.pack===s){Object.assign(n,{of:i,own:d0(
s,o)});for(let r of this.pets)r.friend===n&&r.dressUp()}else n||(this.friends.set(t,{id:t,pack:s,of:i,own:d0(s,o)}),this.apply(this.settings));return this.pets.find(r=>r.id===t)||null}farewell(t){
for(let a of[...this.friends.keys()])(!t||a===t)&&this.friends.delete(a);this.apply(this.settings)}know(){this.watched=Object.fromEntries(this.packs.map(t=>[t.id,Dl(t)])),this.together.
know()}greet(t){if(!(this.gone||t.dead||this.together.welcome(t)))for(let a of this.pets){if(a===t||a.busy||a.status!=="idle"||a.roof||a.key!==t.key)continue;let i=a.reaction("arri\
ves",t);i&&a.go(()=>a.respond(i,t))}}mode(){return Pr(this.settings)}types(t){if(typeof t=="string"){let a=this.surfaces().find(i=>i.place===t);t=a&&{x0:a.x0,x1:a.x1,y0:a.y,y1:a.y+
40}}this.touched=this.typed=I(),this.company.note(t)}calm(t){return this.mode()!=="off"||!t&&(I()<this.wishes.hushed||this.settings.quietTyping&&I()-this.typed<2500)}surfaces(){if(this.
measured===this.last)return this.all;this.measured=this.last,this.off=(this.avoid?.()||[]).filter(o=>o.isConnected&&this.shown(o)).map(o=>({e:o,r:o.getBoundingClientRect()}));let t=this.
layer.getBoundingClientRect(),a=[],i=(o,s,n,r,h,{hang:c,high:l,of:k,apart:f,shut:u}={},d=null)=>{let w=d&&k?.(d),p=w?{key:s,x0:w.x0-t.left,x1:w.x1-t.left,y:h}:{key:s,x0:n,x1:r,y:h};
a.push({place:o,key:s,x0:n,x1:r,y:h,hang:!!c,high:!!l,cut:!!w,apart:!!f,shut:d&&u?.(d)||[!1,!1],el:d,pad:d?.pad,parts:[p]})};for(let o of this.places)for(let s of o.elements?.()||[]){
let n=s.isConnected&&this.shown(s)?s.getBoundingClientRect():null;if(!n||!s.drawn&&this.off.some(c=>c.e!==s&&c.e.contains(s))||n.width<60||n.right<t.left+60||n.left>t.right-60)continue;
let r=(o.at?.(s)??(o.hang?n.bottom:n.top))-t.top;if(r<0||r>t.height+1||!o.hang&&r<40)continue;let h=this.ids.get(s);h||this.ids.set(s,h=++this.count_),i(o.id,`${o.id}#${h}`,Math.max(
0,n.left-t.left),Math.min(t.width,n.right-t.left),r,o,s)}return this.join(a),a.some(o=>o.place==="floor")||i("floor","floor",0,t.width,t.height),a.some(o=>o.place==="ceiling")||i("\
ceiling","ceiling",0,t.width,0,{hang:!0}),this.all=a}join(t){let a=[...t].filter(i=>!i.hang&&!i.high&&!i.apart).sort((i,o)=>i.x0-o.x0);for(let i of a){let o=a.find(s=>s!==i&&!s.gone&&
s.place===i.place&&Math.abs(s.parts[0].y-i.y)<hp&&s.x0<=i.x0&&i.x0-s.x1<=$5&&i.x0-s.x1>-hp);o&&(o.x1=Math.max(o.x1,i.x1),o.y=Math.max(o.y,i.y),o.parts.push(...i.parts),i.gone=!0,t.
splice(t.indexOf(i),1))}}slide(){for(let t of this.surfaces()){let a=this.ends.get(t.key);if(this.ends.set(t.key,t),!a||!L5(a,t))continue;let i=(o,s)=>ud(o,a,t,s);for(let o of this.
pets)o.slide(t.key,i);this.spots.slide(t.key,i),this.snailpost.slide(t.key,i);for(let o of this.littles)o.surface===t.key&&(o.x=i(o.x,0),o.way&&(o.way=o.way.map(s=>i(s,0))));for(let o of this.
things.all)!this.things.coins.has(o)&&o.surface===t.key&&!o.by&&(o.x=i(o.x,o.w*this.unit/2));this.toy&&this.toy.surface===t.key&&!this.toy.held&&(this.toy.x=i(this.toy.x,0))}}shown(t){
if(t.drawn)return!0;let a=this.seen.get(t);if(a&&this.last-a.at<250)return a.ok;let i=t.getBoundingClientRect(),o=[.1,.35,.65,.9].map(n=>{let r=it.elementsFromPoint?.(i.left+i.width*
n,i.top+Math.min(4,i.height/2))||[],h=r.find(c=>!this.layer.contains(c));return!h||t.contains(h)||h.contains(t)||!this.solid(h,t)}),s=t.checkVisibility?.({opacityProperty:!0,visibilityProperty:!0})!==
!1&&(i.height<2||o.some(Boolean));return this.seen.set(t,{at:this.last,ok:s}),s}solid(t,a){for(let i=t;i&&!i.contains(a);i=i.parentElement){if(i.matches("dialog, [role=dialog], [ro\
le=menu], [role=listbox], [aria-modal=true]"))return!1;let o=kt(i).backgroundColor;if(!/^(transparent|rgba|.*\/)/.test(o))return!0}return!1}surface(t,a){let i=this.surfaces(),o=i.find(
n=>n.key===t);if(o||t!=="floor")return o;let s=n=>a===void 0?0:Math.max(n.x0-a,a-n.x1,0);return i.filter(n=>n.place==="floor").reduce((n,r)=>!n||s(r)<s(n)?r:n,void 0)}bottom(t){let a=(this.
screens?.()||[]).filter(o=>t>=o.x0&&t<=o.x1),i=o=>o.bar&&(t<o.bar.x0||t>o.bar.x1)?o.y1:o.work?.y1??o.y1;return a.length?Math.max(...a.map(i)):this.layer.clientHeight}behind(t,a){return this.
screens?.()?.length?Math.max(0,a-this.bottom(t)):0}view(t,a,i=0){let o=this.screen(t,a),s=(this.screens?.()||[]).filter(n=>n.y0<a-i&&n.y1>=a+i);for(let n=0;n<s.length;n++)for(let r of s)
Math.abs(r.x0-o.x1)<2&&(o.x1=r.x1),Math.abs(r.x1-o.x0)<2&&(o.x0=r.x0);return o}screen(t,a){let i=this.screens?.();if(!i?.length)return{x0:0,y0:0,x1:this.layer.clientWidth,y1:this.layer.
clientHeight};let o=c=>Math.hypot(Math.max(c.x0-t,t-c.x1,0),Math.max(c.y0-a,a-c.y1,0)),{x0:s,y0:n,x1:r,y1:h}=i.reduce((c,l)=>o(l)<o(c)?l:c);return{x0:s,y0:n,x1:r,y1:h}}ledge(t,a){let i=this.
screens?.(),o=a>0?t.x1:t.x0;return i?.length?i.some(s=>o+a*14>s.x0&&o+a*14<s.x1&&t.y-20>s.y0&&t.y-20<s.y1):t.place!=="floor"&&(a>0?o<this.layer.clientWidth-12:o>12)}nearer(t,a){let i=a-
t.x0<t.x1-a?-1:1,[o,s]=t.shut||[];return t.place==="floor"&&!this.exits(t,i)&&this.exits(t,-i)||(i<0?o&&!s:s&&!o)?-i:i}exits(t,a){return!t.shut?.[a<0?0:1]&&!this.ledge(t,a)}reach(t){
return this.standing(t).filter(a=>a.hang||(!a.high||t.flies)&&a.y-this.view((a.x0+a.x1)/2,a.y).y0>(t.flies?t.crest:t.tall*t.cell*.9))}roomy(t,a){let i=this.pets.filter(s=>s!==t&&!s.
gone&&(s.heading||s.on)===a.key),o=this.spots.taken(a.key);return i.reduce((s,n)=>s+n.half*1.7,t.half*1.7+o)<=a.x1-a.x0}standing(t){let a=this.surfaces().filter(i=>this.settings.places.
includes(i.place)&&(!i.hang||t.pack.hang));return a.some(i=>!i.hang)?a:[...a,this.surface("floor")]}kept(t,a,i,o){if(this.surfaces(),!this.off.length)return null;let{left:s,top:n}=this.
layer.getBoundingClientRect();return this.off.find(({r})=>r.left<i+s&&r.right>t+s&&r.top<o+n&&r.bottom>a+n)?.e||null}control(t,a,i=!1){let o=this.kept(t,a,t,a);if(o)return o;let s=this.
layer.getBoundingClientRect(),n=it.elementsFromPoint?.(t+s.left,a+s.top).find(h=>!this.layer.contains(h)),r=n?.closest("a[href]");return!n||r?i&&r?r:null:n.closest(z5)||(kt(n).cursor===
"pointer"?n:null)}yield(){let t=this.pointer,a=t&&this.layer.getBoundingClientRect(),i=t&&t.x-a.left,o=t&&t.y-a.top,s=I();this.spots.yield(t,i,o);for(let n of this.pets){let r=t&&(n.
roof?o-n.y:n.y-o),h=t&&i-n.x,c=t&&Math.abs(h)<n.half+6&&r>-2&&r<n.high+6,l=!!c&&!n.held&&!t.down&&!!this.control(i,o,!0);t&&!t.down&&!n.silent&&!n.air&&Math.abs(h)<n.half+36&&r>-8&&
r<n.high+34&&(n.nearTo=s+(t.touch?3e3:400));let k=!n.held&&!n.silent&&!this.settings.through&&s<(n.nearTo||0);l!==!!n.yields&&n.root.classList.toggle("pxm-yield",n.yields=l),k&&!n.
close&&(n.dotted=0),k!==!!n.close&&n.root.classList.toggle("pxm-near",n.close=k)}}covers(t,a,i,o=!0){let s=t.pack.body.h*t.cell,n=t.half+4*this.unit;if(this.kept(a-n,i.hang?i.y+2:i.
y-s,a+n,i.hang?i.y+s:i.y-2))return!0;for(let c of[.12,.5,.92,1+(t.pack.body.over??8)/t.pack.body.h])for(let l of[-1,0,1])if(this.control(a+l*n,i.hang?i.y+s*c:i.y-s*c))return!0;let r=t.
asking&&t.bubble;if(!r||!o)return!1;let h=t.bubbleAt(a,i);return[.1,.5,.9].some(c=>[.15,.85].some(l=>this.control(h.x+c*r.offsetWidth,h.y+l*r.offsetHeight)))}clear(t,a,i=t.x){let[o,
s]=t.range(a),n=[];for(let k=o;k<=s;k+=24)n.push(k);n.sort((k,f)=>Math.abs(k-i)-Math.abs(f-i));let{left:r,top:h}=this.layer.getBoundingClientRect(),c=k=>this.taken?.(k-t.half+r,(a.
hang?a.y+2:a.y-t.high)+h,k+t.half+r,(a.hang?a.y+t.high:a.y-2)+h),l=k=>{let f=this.taken?3:1/0;return n.find(u=>!this.crowded(t,u,a)&&!c(u)&&f-- >0&&!this.covers(t,u,a,k))};return l(
!0)??l(!1)}crowded(t,a,i){return this.spots.crowds(t,a,i)?!0:this.pets.some(o=>o!==t&&!o.gone&&(!o.air||o.busy==="hello")&&o.key===i.key&&Math.abs(o.bound-a)<(o.half+t.half)*.8)}above(t){
return this.surfaces().filter(a=>a.hang&&t>a.x0+30&&t<a.x1-30).sort((a,i)=>i.y-a.y)[0]}onState(t){this.state=t,this.share(),this.sync()}share(){let{state:t,crew:a=1/0}=this.state;this.
pets.forEach((i,o)=>i.react(o<a?t:"idle"))}onMoment(t,a){let i=this.pets[0];if(this.steps=t==="tool"||t==="slip"?this.steps+1:0,!i)return;t==="tool"&&this.steps<=wd&&this.earn(i,"t\
ool"),t==="slip"&&i.wince(),a?.name&&this.settings.bubbles&&(t==="done"||t==="failed")&&this.news(i,this.t(t==="done"?"doneIn":"failedIn",{name:a.name}),"","",()=>this.onOpen(a.id));
let o=a?[i]:this.pets;if(t==="failed")for(let s of o)s.moment("failed");if(t==="done"){let s=this.settings.snacks?this.snack(i):"";for(let n of this.pets)o.includes(n)&&n.moment("d\
one",n===i&&!a?.name?s:""),this.count(n,"done"),this.earn(n,"done")}}sync(){this.crew.sync(this.empty||this.mode()==="hidden"?[]:this.state.helpers.slice(0,this.settings.helpers)),
this.ask()}ask(){let t=this.pets[0],{waiting:a,here:i,name:o}=this.state;a!==this.answered&&(this.answered=null);let s=!!a&&!this.answered;for(let n of this.pets)n.asking&&!n.bubble?.
own&&(n!==t||!s||n.asking!==a)&&n.hush();s&&t&&!t.asking&&!t.silent&&!t.air&&!t.scene&&t.say(o&&!i?this.t("needsYouIn",{name:o}):this.t("needsYou"),()=>this.answer(),i?5e3:0,a)}answer(){
let t=this.state.waiting;this.answered=t,this.ask(),t&&this.onOpen(t)}nextLook(){return this.looks++}store(){this.onSave(this.save)}treat(t){return Z(t.pack.foods.filter(a=>Va("foo\
ds",a,t.own,this.settings)))}snack(t,a=this.treat(t)){return t.friend?"":(t.own.snacks[a.id]=Math.min(ts,t.own.snacks[a.id]+1),this.store(),this.t("snack",{name:a.name}))}coin(t,a){
if(t.friend)return;this.save.purse.found++,this.store(),this.count(t,"coin");let i=(o=0)=>{this.gone||t.dead||(this.still||this.mode()!=="off"||o>40?this.news(t,a,"looks",zs):I()<this.
wishes.hushed?V(()=>i(o),1500):t.held||t.air||t.silent||t.status!=="idle"||t.busy&&t.busy!=="sleep"?V(()=>i(o+1),1500):t.coin(a))};i()}lucky(t=1/15){let{purse:a}=this.save;return this.
snailpost.on||this.settings.unlocked||a.lucky>=gd||Math.random()>t?!1:(a.lucky++,!0)}count(t,a){t.friend||(t.own.n[a]=(t.own.n[a]||0)+1,this.check(t),this.wishes?.saw(t,a))}most(t,a,i){
!t.friend&&i>(t.own.n[a]||0)&&(t.own.n[a]=i,this.check(t))}found(t,a){t.friend||t.own.secrets.includes(a.id)||(t.own.secrets.push(a.id),this.earn(t,"secret"),this.news(t,this.t("fo\
und",{name:t.called(a.name)})),this.check(t))}eggs(){let t=0,a=0;for(let i of this.pets.filter(o=>!o.friend))for(let o of i.secrets())i.own.secrets.includes(o.id)?t++:a++;return{known:t,
fresh:a,found:Object.values(this.save.pets).reduce((i,o)=>i+(o.secrets?.length||0),0)}}free(t,a=!1){return(a?t.status!=="waiting"&&!t.asking:t.status==="idle")&&!t.held&&!t.air&&!t.
silent&&!t.gone&&!["secret","group"].includes(t.busy)}scene(t,{lead:a,name:i,busy:o}={}){let s=a?this.free(a,o)&&a:Z(this.pets.filter(n=>this.free(n)));return!s||this.mode()!=="off"?
!1:(s.go(async()=>{await s.down();let n=s.scene=new me(s);await n._(t(n)),i&&(this.earn(s,"secret"),this.news(s,this.t("found",{name:i})))},"secret"),!0)}check(t){if(t.friend)return;
let a=kf(t.pack,t.own);for(let i of a)i.earns&&this.earn(t,"badge"),this.news(t,this.t("badge",{name:t.called(i.name)}),"finds",w1(t.id,i.id,i.metal));this.store()}news(t,a,i="find\
s",o="",s=null){if(t.friend||((t.queue??=[]).push([a,i,o,s]),t.telling))return;t.telling=!0;let n=()=>{let r=t.queue.shift();if(!r||this.gone||t.dead){t.telling=!1;return}if(t.scene||
t.air||t.silent){t.queue.unshift(r),V(n,400);return}t.asking||t.say(r[0],r[3]===!1?null:r[3]||(()=>this.onPanel(t.id,r[1])),5e3,null,r[2]),V(n,5300)};V(n,700)}earn(t,a){if(t.friend)
return;let i=t.own,o=ka(i.xp);i.xp+=pd[a]||0;let s=ka(i.xp);if(this.store(),s===o)return;this.onLevel(t);let n=this.settings.unlocked?0:Gr(s)-Gr(o),r=(h=0)=>{this.gone||t.dead||h>40||
(t.held||t.air||t.busy==="secret"||t.busy==="moment"?V(()=>r(h+1),1500):t.growUp(s,n))};V(r,1500)}ball(t=this.pets[0]){this.touched=I(),this.toy?(this.toy.remove(),this.toy=null):t&&
(t.roof&&t.go(()=>t.down()),this.toy=new qr(this,t))}quake(t,a=1,i=!1,o=t.key){if(this.still)return;if(this.lands({on:o,force:a}),this.settings.shake){let l=1.5+10.5*a;this.quakes(
{on:o,force:a})?.animate([0,l,-l*.6,l*.35,-l*.2,0].map(k=>({transform:`translateY(${k}px)`})),{duration:340})}let s=160+640*a,n=(l,k)=>a*Math.max(0,1-Math.max(0,Math.hypot(l-t.x,k-
t.y)-t.half)/s),r=l=>this.surface(l)?.y??t.y;for(let l of this.things.set){let k=l.by?0:n(l.x,r(l.surface));k<.02||(l.alt=Math.max(1,l.alt),l.v=-(Math.min(260,520*k)+260*k*Math.random()),
k>.3&&(l.vx=Math.sign(l.x-t.x||1)*160*k))}for(let l of this.littles){let k=n(l.x,r(l.surface));!l.lift&&!l.leaving&&k>.02&&l.hop(16+26*k)}if(this.toy&&!this.toy.held){let l=n(this.
toy.x,r(this.toy.surface));this.toy.vy=-500*l,this.toy.vx+=Math.sign(this.toy.x-t.x||1)*260*l}let h=l=>l.pack.heavy||0,c=0;for(let l of this.pets){if(l===t||l.held||l.air||l.silent||
l.roof||l.sink||l.side||l.flat<1||h(l)>h(t)||t.cast&&l.cast===t.cast)continue;let k=n(l.x,l.y)*(1-.6*h(l));if(k<.01)continue;if(k<.08||k<.25&&l.busy){l.wobble(k);continue}!c&&!i&&this.
sounds.effect("thump",{x:t.x,loud:1,pitch:.6,asked:t.answers}),V(()=>this.gone||this.sounds.effect("squeak",{by:l,loud:.8}),120+130*c++);let f=l.asleep,u=k<.3?50*k:60+260*k;l.go(async()=>{
await l.fall(Math.sign(l.x-t.x||1)*u,-Math.min(380,160+900*k)-420*k,!1),f&&await l.act("waking",{rate:1.3}),await l.back()},"thrown")}}menu(t,a=!1){!this.onMenu(t.id,a)&&!t.friend&&
this.onPanel(t.id)}meet(){let t=this.pets.filter(r=>!r.busy&&!r.roof&&r.status==="idle").slice(0,2).sort((r,h)=>r.x-h.x),[a,i]=t;if(!i||a.key!==i.key)return;let o=(a.x+i.x)/2,s=(a.
half+i.half)*.6+8,n=0;t.forEach((r,h)=>r.go(async()=>{await r.walk(o+(h?s:-s)),n++;for(let c=0;n<2&&c<80;c++)await r.wait(100);r.dir=h?-1:1;for(let c=0;c<2;c++)await r.act("meet");
await r.walk(r.free(r.homeX()))}))}safely(t,a){try{t()}catch(i){let o=String(i?.message||i);if(this.told.has(o)||(this.told.add(o),(globalThis.reportError||console.error)(i)),!a||a.
parting||a.held||this.last-(a.tripped||-5e3)<5e3)return;a.tripped=this.last,Promise.resolve(a.go(()=>a.back())).catch(()=>{})}}step(t){let a=Math.max(0,(t-this.last)/1e3),i=Math.min(
.05,a);if(this.last=t,this.safely(()=>this.sounds.obey()),it.hidden)return;this.pets.length&&this.odds.step(Math.min(1,a))&&this.store();let o=this.settings.eyes&&t-this.touched<4e3?
this.look:null;this.safely(()=>this.slide()),this.safely(()=>this.spots.ride());for(let h of[...this.pets,...this.parting])this.safely(()=>h.step(t,i,o),h);this.safely(()=>Ed(this.
pets)),this.safely(()=>this.spots.step(i)),this.safely(()=>this.crew.step(t)),this.safely(()=>this.together.step(t));for(let h of[...this.littles])this.safely(()=>h.step(t));this.safely(
()=>this.snailpost.step(t)),this.safely(()=>this.toy?.step(i,t)),this.safely(()=>this.things.step(i)),this.safely(()=>this.tag.step(t)),this.safely(()=>this.water?.step(i));let s=this.
unit*Di()%1,n=s>.01&&s<.99;if((n||this.between)&&af(this.layer),this.between=n,t-this.thought<300)return;this.thought=t,this.yield();for(let h of this.pets)this.safely(()=>h.think(
t),h);this.safely(()=>this.manners.step()),this.safely(()=>this.company.step(t)),this.safely(()=>this.games.think()),this.ask(),this.safely(()=>this.post.step(t)),this.safely(()=>this.
snailpost.think(t)),this.safely(()=>this.wishes.think(t)),this.settings.tidy&&this.things.old(this.settings.tidy*6e4);let r=this.mode()==="hidden";r!==this.layer.classList.contains(
"pxm-hidden")&&(this.layer.classList.toggle("pxm-hidden",r),this.sync())}dispose(){this.water?.end(),this.sounds.close(),this.snailpost.clear();for(let t of[...this.things.meals])this.
things.lift(t);this.gone=!0,at(this.dozes),lt(this.raf);for(let t of this.offs)t();for(let t of[...this.pets,...this.parting])t.remove();this.layer.replaceChildren()}};var U5=45e3,Ik=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function a_({packs:e,places:t,key:a="pixel-mascots",defaults:i={},t:o,line:s,homeSide:n,onOpen:r,onPanel:h,onMenu:c,points:l,
invites:k,still:f,quakes:u,lands:d,screens:w,heard:p,naps:m,glides:y,avoid:g,taken:b,elsewhere:v=null,clouds:_,snail:O=null,emojis:x=!1,stories:j=null,starter:M=!1,cast:C=[]}){e=[...e];
for(let T of e)Bf(T);t=[...t],i={...i,...i.places&&{places:[...i.places]}};let S=()=>e.filter(T=>!T.custom),F=()=>S().filter(T=>E.met.includes(T.id)).length,H=new Set,B={ids:e.map(
T=>T.id),places:t.map(T=>T.id),fresh:t.filter(T=>T.fresh).map(T=>T.id),defaults:i},W=T=>{try{return JSON.parse(ft.getItem(`${a}.${T}`))}catch{return null}},R=(T,Y)=>{try{ft.setItem(
`${a}.${T}`,JSON.stringify(Y))}catch{}},D=Fi(W("save"),e);O&&(D.snail||=Xs(),ql(D,Hr(D)));let P=null,L=null,X=0,J=0,et=!1,E={packs:e,places:t,open:null,tab:"care",offered:null,newest:!1,
world:null,writable:!0,settings:null,save:D,line:s,subscribe:T=>(H.add(T),()=>H.delete(T)),tell:()=>{for(let T of[...H])T()},get met(){return M&&!E.settings.unlocked?e.filter(T=>T.
custom||E.save.met.includes(T.id)).map(T=>T.id):B.ids},get room(){return F()<Math.min(S().length,yd(E.save))},get roomPrice(){return F()>=S().length?null:E.room?0:md},get coins(){return Hr(
E.save)},get snail(){if(!O||!E.settings.snail)return null;let T=Or(E.save.snail,ze(new Date));return{...T?{...T,done:!1}:{k:0,ready:!1,left:0,done:!0},had:E.save.snail.all,next:Cf(
e,E.save)}},get story(){return j?E.save.story||Cr():null},readStory(){let{story:T}=E.save;!T||T.seen===Li(T)||!E.writable||(T.seen=Li(T),E.keep(),E.push())},priceOf:T=>wo(T,!!O),owns(T,Y,$){
let z=E.pack(T)[Y].find(Dt=>Dt.id===$);return!!z&&Va(Y,z,E.save.pets[T],E.settings)},buy(T,Y,$){let z=uo.includes(Y)&&E.pack(T)?.[Y].find(Dt=>Dt.id===$);return!z||z.reward||!E.writable||
E.owns(T,Y,$)||E.priceOf(z)>E.coins?!1:(E.edit(Dt=>{Dt.pets[T].bought[sa(Y,$)]=E.priceOf(z)}),E.push(),!0)},emojis(T){let Y=E.save.pets[T];return x&&Y?gr(T).map($=>({...$,open:br($,
Y,E.settings)})):[]},buyEmoji(T,Y){let $=E.emojis(T).find(z=>z.id===Y);return!$||$.open||!$.price||!E.writable||$.price>E.coins?!1:(E.edit(z=>{z.pets[T].bought[sa("emojis",Y)]=$.price}),
E.push(),!0)},backs(T){let{unlocked:Y}=E.settings,$=E.save.purse.trips;return zk(E.pack(T)).map(z=>({...z,open:z.reward?E.save.awards.includes(z.reward):z.kind!=="trip"||Y||z.id in
$||!E.priceOf(z)}))},scene(T){let Y=E.backs(T);return Y.find($=>$.id===E.save.pets[T].back&&$.open)||Y[0]},back(T,Y){return!E.writable||!E.backs(T).some($=>$.id===Y&&$.open)?!1:(E.
edit($=>{$.pets[T].back=Y}),!0)},travel(T){let Y=Fk.find($=>$.id===T);return!Y||!E.writable||E.settings.unlocked||T in E.save.purse.trips||E.priceOf(Y)>E.coins?!1:(E.edit($=>{$.purse.
trips[T]=E.priceOf(Y)}),E.push(),!0)},award(T){if(!h0(T)||E.save.awards.includes(T))return!1;let Y=new Map;E.edit(z=>{z.awards.push(T);for(let Dt of e)Y.set(Dt.id,as(Dt,z.pets[Dt.id],
z.awards))}),E.push();let $=E.world?.pets.find(z=>Y.get(z.id)?.length);return $&&E.world.news($,o("rewardNew",{what:Y.get($.id).map(z=>z.name).join(", ")}),"looks"),[...Y.values()].
some(z=>z.length)},get tipped(){return E.save.awards.includes("tip")},thank(){if(E.tipped)return!1;E.award("tip");for(let T of e){let Y=T.wear.find($=>$.reward==="tip");Y&&E.met.includes(
T.id)&&E.wear(T.id,Y.id)}for(let T of E.world?.pets||[])!T.gone&&!T.held&&T.go(async()=>{await T.down(),await T.act("party")});return!0},get next(){return F()<S().length?{n:c0(E.save),
of:l0(Math.max(1,F()))}:null},choose(T){let Y=E.roomPrice;Y===null||Y>E.coins||E.met.includes(T)||!E.pack(T)||(E.edit($=>{Y&&($.purse.rooms[T]=Y),$.met.push(T)}),E.set({pets:[...E.
settings.pets,T]}),E.hello(T),dt(),E.push())},set(T){let Y=($,z)=>[...T[$]||E.settings[$],...Kt[$].filter(Dt=>!z.includes(Dt))];"ears"in T&&(T={...T,ownEars:!0}),Kt=po({...Kt,...T,
pets:Y("pets",B.ids),places:Y("places",B.places)},B),R("settings",Kt),P?.write("settings",Kt),fe(),E.settings.sound||L?.close(),("sound"in T||"volume"in T||"ears"in T)&&E.world?.sounds.
sample(),E.open&&!E.settings.pets.includes(E.open)&&(E.open=E.settings.pets[0]||E.open),E.tell()},hello(T){let Y=E.world;Y||(L||=new Ws({get settings(){return E.settings},calm:()=>Pr(
E.settings)!=="off",pets:[],packs:e})),(Y?.sounds||L).hello(E.pack(T))},add(T,Y=!1){let $=E.pack(T.id);if($&&!$.custom)return!1;$&&Zt(T.id),e.push(T),B.ids.push(T.id),te.fit(T);let z=Fi(
E.save,e);return E.save.pets[T.id]=z.pets[T.id],delete E.save.away[T.id],E.world?.know(),Y&&!Kt.pets.includes(T.id)?E.set({pets:[...E.settings.pets,T.id]}):(fe(),E.tell()),dt(),!0},
remove(T,Y=!0){E.pack(T)?.custom&&(Zt(T),Y&&(Kt={...Kt,pets:Kt.pets.filter($=>$!==T)},R("settings",Kt),P?.write("settings",Kt),E.keep()),fe(),E.open===T&&(E.open=E.settings.pets[0]||
null),E.tell())},mute(T,Y,$=!0){let z=`${T}:${Y}`,Dt=E.settings.muted.filter(K=>K!==z);E.set({muted:$?[...Dt,z]:Dt})},restart(T){let Y=Fi(null,e);E.edit($=>{T||($.away={}),T||($.purse=
{...Y.purse,day:$.purse.day,lucky:$.purse.lucky});for(let z of e)(!T||z.id===T)&&($.pets[z.id]={...Y.pets[z.id],name:$.pets[z.id].name,again:$.pets[z.id].again+1,bare:ze(new Date)});
T||delete $.story;for(let z of[$.bonds,$.ties])for(let Dt of Object.keys(z))(!T||Dt.split("|").includes(T))&&delete z[Dt];for(let z of e)as(z,$.pets[z.id],$.awards);$.purse.made+=Math.
max(0,-k0($))});for(let $ of E.world?.pets||[])(!T||$.id===T)&&$.renew();M&&!T&&(E.save.met=[],E.save.anew++,et=!0,fe(),E.tell()),E.push()},reset(){let{pets:T,rival:Y,post:$}=E.settings;
E.set({...po({},B),pets:T,rival:Y,post:$})},offer(T){let Y=T&&{...T,key:T.version||T.key};Ik(Y,E.offered)&&E.newest===!Y||(E.newest=!Y,E.offered=Y,E.tell())},get newer(){let T=E.settings.
updates?E.offered:null;return T&&{...T,hid:$t(T).hid}},dismiss(){E.set({post:{...$t(E.offered),done:!0,hid:!0}})},edit(T){T(E.save);for(let Y of E.world?.pets||[])Y.dressUp();E.keep(),
E.tell()},keep(){et=!0,X||=V(()=>{X=0,R("save",E.save),E.tell()},400),J||=V(()=>{J=0,E.push()},U5)},push(){et&&(R("save",E.save),P&&(et=!1,P.write("save",E.save)))},pet:T=>E.world?.
pets.find(Y=>Y.id===T),hand:T=>E.pet(T)||v?.hand(T),pack:T=>e.find(Y=>Y.id===T),wears:T=>ri(T,E.save.pets[T.id],E.settings),nameOf:T=>E.save.pets[T].name||E.pack(T).name,show(T,Y){
E.open=T,Y&&(E.tab=Y),E.tell()},putOn(T,Y){let $=E.pack(T);E.wear(T,Qa($,E.wears($),Y))},isOn:(T,Y)=>Jo(E.pack(T),E.wears(E.pack(T)),Y),wear(T,Y){E.edit(z=>{z.pets[T].wear=Y});let $=E.
pet(T);if($)for(let z of ra(Y))E.world.count($,"wear:"+z)},colour(T,Y){E.edit(z=>{z.pets[T].colour=Y});let $=E.pet(T);$&&E.world.count($,"colour:"+Y)},goHome(){E.edit(T=>{for(let Y of Object.
values(T.pets))Y.at=null,Y.place=""});for(let T of E.world?.pets||[])if(!T.held){let Y=T.fallback();T.go(()=>T.jump(Y,T.free(T.homeX(Y),Y)))}},mount(T){T.classList.add("pxm-layer"),
L?.close(),L=null;let Y=E.world=new Al({layer:T,packs:e,cast:C,places:t,settings:ae(),save:E.save,t:o,line:s,homeSide:n,still:f,onOpen:r,onSave:E.keep,onLevel:K=>{M&&E.room&&Y.news(
K,o("room"),"care")},onPanel:(K,Rt)=>{h?.(K,Rt)||E.show(K,Rt)},onMenu:c,points:l,invites:k,quakes:u,lands:d,screens:w,heard:p,avoid:g?()=>[...te.avoid(),...g()]:te.avoid,mail:Yt,naps:m,
taken:b,glides:y,clouds:_,parcels:It,tale:Qt});dt();let $=rt(dt,6e5),z=()=>{Y.pets.length&&Y.odds.pause()&&(et=!0),E.push()},Dt=()=>{it.visibilityState==="hidden"&&z()};return ot("\
storage",Me),ot("pagehide",z),it.addEventListener("visibilitychange",Dt),E.tell(),()=>{ht($),st("storage",Me),st("pagehide",z),it.removeEventListener("visibilitychange",Dt),at(X),at(
J),X=J=0,z(),Y.dispose(),E.world===Y&&(E.world=null)}},link(T){P=T},get addons(){return te.list.filter(T=>!T.d.made)},extend:T=>te.extend(T),dress:T=>te.dress(T),retune(){Kt=po(Kt,
B),fe(),E.tell()},receive(T,Y){if(T==="settings"){let $=po(Y,B);if(Ik($,Kt))return;Kt=$,R("settings",$),fe()}else{let $=Fi(Y,e);O&&($.snail||=Xs(),ql($,Hr($)));let z=vd(E.save,$,e);
if(Ik(z,E.save))return;for(let Dt of e)E.save.pets[Dt.id]=z.pets[Dt.id];E.save.met=z.met,E.save.awards=z.awards,E.save.anew=z.anew,E.save.bonds=z.bonds,E.save.ties=z.ties,E.save.purse=
z.purse,z.pace&&(E.save.pace=z.pace),z.snail&&(E.save.snail=z.snail),z.wish&&(E.save.wish=z.wish),z.story&&(E.save.story=z.story),E.save.away=z.away,fe()}E.tell()}},$t=({key:T})=>E.
settings.post?.v===T?E.settings.post:{v:T,at:0,done:!1,hid:!1},Yt={due(){let T=E.settings.updates&&E.writable&&E.offered,Y=T&&$t(T);return T&&!Y.done&&!Y.hid&&(!Y.at||Date.now()-Y.
at<Il)?T:null},brought(){let T=$t(E.offered);T.at||E.set({post:{...T,at:Date.now()}})},opened(){E.set({post:{...$t(E.offered),done:!0,hid:!1}})}},It=O&&{runsOn:O.runsOn,hush:O.hush||
(()=>!1),due:()=>E.snail?.done?null:E.snail,gather(T){let Y=E.save.snail.since;Df(E.save.snail,T,ze(new Date)),E.keep(),E.save.snail.since!==Y&&E.push()},open(T){let{save:Y,settings:$}=E,
z=If(E.world.family.map(Bt=>Bt.pack),Y,$,Math.random,x),Dt=ze(new Date),K=Y.snail.since||Dt;if(Gf(Y.snail,Dt,z.award?null:!!z.find)&&!$.unlocked&&Y.purse.day<K&&(z.coins++,Object.assign(
Y.purse,{day:K,lucky:0})),Y.purse.found+=z.coins,z.award){Y.awards.push(z.award);for(let Bt of e)for(let Lt of as(Bt,Y.pets[Bt.id],Y.awards))Bt.foods.includes(Lt)&&(Y.pets[Bt.id].snacks[Lt.
id]=Math.max(1,Y.pets[Bt.id].snacks[Lt.id]||0))}else z.find&&Hf(Y,z.find);let U=T(z.find?.pack);return z.snacks=Array.from({length:z.snacks},()=>{let Bt=E.world.treat(U);return E.world.
snack(U,Bt),Bt}),z.coins&&E.world.count(U,"coin"),E.keep(),E.push(),E.tell(),{...z,pet:U}},look({pack:T,kind:Y,thing:$}){let z=E.save.pets[T.id],Dt=ri(T,z,E.settings);return Y==="w\
ear"?[Qa(T,Dt,$.id),yo(T,z,E.settings)]:Y==="colours"&&!ra(Dt).some(K=>T.slots?.full?.includes(K))?[Dt,$.id]:null},wear({pack:T,kind:Y,thing:$}){Y==="colours"?E.colour(T.id,$.id):E.
putOn(T.id,$.id)}},Ht={day:"",n:0},Qt=j&&{due(T){if(!E.settings.stories||T.friend||!E.writable||j.hush?.())return 0;let Y=ze(new Date),$=id(E.story,Y,E.world.eggs().found);if(!$)return 0;
Ht.day!==Y&&(Ht={day:Y,n:0});let z=E.world.pets.filter(Dt=>Dt!==T&&!Dt.parting&&!Dt.friend).map(Dt=>Dt.id);return sd(E.story,T.id,z,Ht.n)?(Ht.n++,0):$},get parts(){return E.story.parts},
get coins(){return!E.settings.unlocked},tell(T,Y,$){E.save.story=E.story,od(E.save.story,{by:T.id,egg:Y,day:ze(new Date)});let z=!!E.save.story.end;z&&(E.save.purse.found+=20,E.award(
jr)),E.keep(),E.push(),E.tell(),j.told?.(z?6:E.save.story.parts.length,$)},hat:T=>E.pack(T)?.wear.find(Y=>Y.reward===jr||Y.gift===jr)?.id,wear(T,Y){if(!T.friend)return E.wear(T.id,
Y);T.friend.own.wear=Y,T.dressUp()}},Zt=T=>{let Y=E.pack(T);E.save.away[T]={...E.save.pets[T],here:!1},E.world?.apply({...ae(),pets:ae().pets.filter($=>$!==T)}),e.splice(e.indexOf(
Y),1),te.strip(Y),B.ids.splice(B.ids.indexOf(T),1),delete E.save.pets[T],E.world?.know()},dt=()=>{let T=E.world,Y=ze(new Date);if(T){for(let $ of T.pets)xd($.own)&&T.check($);if(!E.
settings.unlocked){for(let $ of E.met){let z=bd(E.pack($),E.save.pets[$]);if(!z.length)continue;T.store();let Dt=E.pet($);Dt&&T.news(Dt,o("seasonNew",{what:z.slice(0,3).map(K=>K.name).
join(", ")+(z.length>3?" …":"")}),"looks")}for(let $ of T.pets)$.dressUp();E.save.purse.day===Y||!T.pets.length||E.snail||(Object.assign(E.save.purse,{day:Y,lucky:0}),T.coin(T.family[Math.
floor(Math.random()*T.family.length)],o("coinToday")))}}},Kt=po(W("settings"),B),te=Qw({store:E,places:t,rules:B}),fe=()=>{te.tune(Kt.without)&&(Kt=po(Kt,B)),E.settings=Kt;let T=Kt.
places.filter(Y=>B.places.includes(Y));E.settings={...Kt,pets:Kt.pets.filter(Y=>E.met.includes(Y)),places:T.length?T:B.places.slice(0,1)},E.world?.apply(ae())},ae=()=>{let T=v?.ids()||
[];return T.length?{...E.settings,pets:E.settings.pets.filter(Y=>!T.includes(Y))}:E.settings};fe();let Me=T=>{for(let Y of["save","settings"])T.key===`${a}.${Y}`&&T.newValue&&E.receive(
Y,W(Y))};return E}var K5={found:"You found a secret: {name}",badge:"Achievement: {name}",snack:"I got a snack: {name}",level:"Level {n}!",levelCoins:"Level {n}! Coins for you: {coins}",coin:"A coin",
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
 street",all_tempest:"Make a real storm",all_fountains:"Put on a fountain show",all_taller:"Tell tall tales",all_sorry:"Say sorry",all_line:"Draw a line",all_tellhim:"Pass a messag\
e on",all_rub:"Rub out the line",all_shake:"Secret handshake",all_finish:"Finish each other's sentences",all_keep:"Keep half for a friend",all_door:"Welcome a friend back",all_standup:"\
Stand up for a friend",all_sauna:"Heat up the sauna",all_siesta:"Have a quiet hour",all_cycle:"Send the water round",all_repairs:"Fix the house",all_weathercock:"Turn with the wind",
all_fence:"Wall somebody off",friendsWith:"Friends with {names}.",rivalsWith:"Not on speaking terms with {names}.",noTies:"Nobody is a friend or a rival yet. That comes with what t\
hey do together.",board:"Friends",boardHelp:"Who likes whom comes from what they do together. Tap somebody, and the board says why.",boardAlone:"Nobody special for {name} yet. That\
 comes with what they do together.",tie_best:"Best friends",tie_friends:"Friends",tie_rivals:"Not talking to each other",did_play:"Played together.",did_cosy:"Had a cosy time toget\
her.",did_share:"{who} shared something with {other}.",did_music:"Made music together.",did_help:"{who} helped {other}.",did_trick:"{who} played a trick on {other}.",did_rob:"{who}\
 took something from {other}.",did_stage:"{who} stole the show from {other}.",did_sorry:"{who} said sorry three times, and it was enough.",did_over:"Made up. Nobody remembers why.",
did_born:"They were like that when they came.",sorryOf:"{name} has said sorry {n} of {all} times.",sorryNone:"{name} has not said sorry yet.",hush:"Quiet for now, they only peek ov\
er the edge",unhush:"End quiet",stats:"Fed {fed} times, played {played} times, days in a row: {days}.",peckish:"Could eat something.",content:"Well fed.",secrets:"Secrets",secretsHelp:"\
They happen by themselves, or when you do something clever. The switch says whether one may play by itself.",secretsNone:"They happen by themselves, or when you do something clever\
. Here is a hint for each.",toGo:"{n} to go",allFound:"All found",play:"Play",byItself:"By itself",byItselfOf:"{name} plays by itself",replay:"Show {name} again",achievements:"Achi\
evements",achievementsHelp:"Every one is a medal. Most start in bronze and go on to silver and gold.",medal_none:"Not earned yet",medal_bronze:"Bronze",medal_silver:"Silver",medal_gold:"\
Gold",reached:"Reached",progressOf:"{n} of {all}",wardrobe:"Outfits",tryOn:"Try on {name}",tryStop:"Take off",sealed:"A thank-you for a tip",sealedTip:"Tip",sealedGo:"Read their le\
tter",wearsNow:"Wears: {what}",tryHelp:"Click something to try it on. You pay only to keep it.",pickHelp:"A hat, a scarf and more can go together.",rarity_common:"Common",rarity_uncommon:"\
Uncommon",rarity_rare:"Rare",rarity_epic:"Epic",rarity_legendary:"Legendary",wear_head:"Head",wear_neck:"Neck",wear_hand:"Hand",wear_full:"Costumes",colours:"Colours",backs:"Backgr\
ounds",backLook:"Look at {name}",backNow:"Background: {what}",backHelp:"It is behind them here. Each mascot has its own.",backTrip:"A trip is paid for once, and then all of them ca\
n go.",backStop:"Go back",back_cave:Ie.cave,back_rainforest:Ie.rainforest,back_spring:Ie.spring,back_pond:Ie.pond,back_harbour:Ie.harbour,back_site:Ie.site,back_clouds:Ie.clouds,back_street:Ie.
street,back_room:Ie.room,back_meadow:Ie.meadow,back_beach:Ie.beach,back_city:Ie.city,back_dunes:Ie.dunes,back_desert:Ie.desert,back_woods:Ie.woods,back_cabin:Ie.cabin,back_seafloor:Ie.
seafloor,back_moon:Ie.moon,back_throne:Ie.throne,hiddenNow:"Quiet mode is hiding them right now.",group_who:"Mascots",group_where:"Places",group_does:"Behaviour",group_sound:"Sound",
group_progress:"Progress",group_app:"App",sWho:"Who is here",sCredits:"Credits",sTips:"Leave a tip",letterTo:"Dear you,",letter:"we live here for free, and that stays so. DumiFlex \
draws us, builds our toys and cleans up after Gus. If you like having us around, a tip makes all of us very proud.",letterFrom:"From all of us",tipAsk:"Did you leave one? Then we d\
ress up for you.",tipped:"I left a tip",tipThanks:"Thank you! We put on our finest: a royal costume for each of us, under Outfits.",website:"Website",gallery:"Who left a tip",problem:"\
Report a problem",impressum:"Impressum",sOwn:"Your own mascots and clothes",ownHelp:"Add a mascot or clothes that somebody made, or make them yourself. No programming.",ownAdd:"Add\
 a mascot or clothes",ownDrop:"or drop the file here: a .mascot, a Codex pet, or a sheet from Aseprite with its JSON",ownGuide:"Make a mascot",ownLooking:"Looking at it...",ownBy:"\
by {name}",ownFrom_codex:"From a Codex pet",ownFrom_aseprite:"From Aseprite",ownHas:"Drawn: {n} animations. The rest is played with those.",ownHasOne:"Drawn: 1 animation. The rest \
is played with it.",ownExtras:"Brings {list}.",ownN_wear:"outfits",ownN_things:"things",ownN_foods:"snacks",ownN_secrets:"secrets",ownN_scenes:"scenes with the others",ownN_acts:"s\
pecial moves",ownShow:"Show",ownShow_idle:"Standing",ownShow_walk:"Walking",ownShow_writing:"Working",ownShow_waiting:"Needs you",ownShow_done:"Finished",ownShow_failed:"Went wrong",
ownShow_asleep:"Sleeping",ownShow_party:"Dancing",ownIn:"Let {name} move in",ownInstead:"Replace {name}",ownInsteadHelp:"{name} is here already. The new one keeps its level, snacks\
 and secrets.",ownNo:"Not now",ownBad:"This one can’t move in yet",ownBadHelp:"Fix this in the file, then drop it here again:",ownTips:"It works. Something could be better:",ownMore:"\
And {n} more.",ownFull:"It couldn’t be kept: {why}",ownHere:"Kept in this browser only. Save it as a file to use it somewhere else.",ownSave:"Save as file",ownSaveOf:"Save {name}\
 as a file",ownOut:"Remove",ownOutOf:"Remove {name}",ownSure:"Remove {name}? Its level and secrets are kept in case it comes back, the file is not.",ownYes:"Yes, remove",ownKeep:"K\
eep it",clothesGuide:"Make clothes",clothesIn:"Hang {name} in the wardrobe",clothesSwap:"{name} hangs here already. The new one takes its place.",clothesNobody:"It fits nobody who \
is here.",clothesBad:"These clothes can’t be worn yet",clothesSure:"Remove {name}? Whoever wears it takes it off. The file is not kept.",ownBroken:"{file} is kept, but can’t be u\
sed:",sSound:"Sound",soundOn:"Turn sound on",soundOff:"Turn sound off",sound:"Volume",soundHelp:"How loud all of them are. All the way down is off, and they make no sound while you\
 type or in quiet mode.",ears:"Stereo or single",earsHelp:"Stereo comes from the side they are on. Single sounds the same in both ears.",ears_stereo:"Stereo",ears_single:"Single",volume:"\
Volume",size:"Size",size_small:"Tiny",size_compact:"Small",size_medium:"Medium",size_large:"Large",size_huge:"Huge",places:"Where they may go",place_box:"Message box",place_floor:"\
Bottom of the window",place_sidebar:"Sidebar",place_chat:"Your messages in the chat",place_cards:"Cards on the start page and in the sidebar",place_panel:"Cards beside the chat",place_ceiling:"\
Under the title bar and the cards beside the chat (only those who can hang)",placesHelp:"Click where they may go. Messages and the start page are for those who fly, but you can put\
 anybody there.",lastPlace:"They need at least one place",map_box:"Message box",map_floor:"Bottom of the window",map_sidebar:"Sidebar",map_chat:"Messages",map_cards:"Start page",map_panel:"\
Beside the chat",map_ceiling:"Title bar",wander:"How much they wander",wander_none:"Stay put",wander_little:"A little",wander_some:"Some",wander_lots:"Everywhere",side:"Home side",
side_auto:"Automatic",side_left:"Left",side_middle:"Middle",side_right:"Right",sideHelp:"Drag a mascot to give it its own spot.",things:"Things lying around",thingsHelp:"All mascot\
s together.",shake:"Shake the window too when something heavy lands",shakeHelp:"The mascots are thrown in the air either way.",panel:"Open this panel in",panel_side:"The sidebar",panel_window:"\
A small window",panelHelp:"Without an open chat there is no sidebar, so it opens as a window.",tabTitle:"Mascots",tabHelp:"Feed them, dress them, see their secrets",tidy:"Tidied up\
 after",helpers:"Helpers for subagents",min:"{n} min",never:"Never",surprisesOften:"Secrets happen",surprises_never:"Never",surprises_rarely:"Rarely",surprises_sometimes:"Sometimes",
surprises_often:"Often",quiet:"Quiet mode",quiet_off:"Off",quiet_calm:"Sit still",quiet_peek:"Only peek",quiet_hidden:"Hide",quietTyping:"Hold still while I type",quietHours:"Quiet\
 hours",quietHoursHelp:"They peek over the edge between these times.",from:"From",to:"To",bubbles:"Speech bubbles",eyes:"Look at the pointer",company:"Keep me company while I type",
through:"Clicks go through them",throughHelp:"You can still open this from Plugins.",season:"Dress for the season",unlocked:"Open everything now",unlockedHelp:"Every mascot, outfit\
, colour and snack",snail:"Snail post",snailHelp:"While you work, a snail brings a bundle, at most twice a day. The first one of a day has your coin of the day in it.",snailLeft:"T\
he next bundle is {n} active minutes away.",snailReady:"A bundle is waiting to be opened.",snailDone:"That was all for today. The snail sets out again tomorrow.",snailNext:"Bundle \
{next} has something in it that can’t be bought. You have had {had}.",snailOdds:"Always {a} to {b} snacks. On top: coins {coins} %, common {common} %, uncommon {uncommon} %, rare\
 {rare} %, epic {epic} %, legendary {legendary} %. Nothing comes twice, and at least one bundle in {sure} has something to keep.",stories:"Stories",storiesHelp:"Now and then an eas\
ter egg goes on: a story in small parts, one a day at most. What has happened so far is in the book.",hunger:"Get peckish now and then",wishes:"Wish for something now and then",earn:"\
Earn snacks",sleep:"Fall asleep after",reset:"Reset settings",resetHelp:"Back to how they came. Mascots and progress stay.",resetDo:"Reset",sAgain:"Start over",againHelp:"Wipes lev\
el, snacks, outfits, secrets and achievements. Names and settings stay. Starting over with all of them also empties the purse and lets you choose your first one again.",againAll:"A\
ll of them",againSure:"Start over with {name}? This cannot be undone.",againSureAll:"Start over with every mascot? This cannot be undone.",againYes:"Yes, start over",againNo:"Keep \
everything",basedOn:"{name} is a fan-made mascot based on {what}. Not affiliated with {owner}.",inspiredBy:"Some of {name}'s tricks are inspired by {what}. Not affiliated with them\
.",credits:"Many easter eggs and costumes are a nod to films, games and memes.",creditsAll:"All credits",fromPlugin:"From the plugin {name}",madeBy:"Made by {name}",handmade:"Handm\
ade",addons:"From other plugins",addonsHelp:"Switch one off and nothing of it is here. What you bought is kept.",addonTells:"Tells them what is going on.",brings_places:"places",brings_outfits:"\
outfits",brings_colours:"colours",brings_snacks:"snacks",brings_tricks:"tricks",brings_mascots:"mascots",forget:"Everybody back home",forgetHelp:"After you dragged them around",forgetDo:"\
Send",minutes:"{n} min",nothing:"nothing special",nrOf:"{n} of {all}",justOne:"Just {name}",friendsN:"{n} friends",card_when:"When",card_wears:"Wears",card_where:"Where",card_everyday:"\
Everyday",card_season:"Dressed up",card_together:"Together",card_egg:"Easter egg",stage_any:"Somewhere special",in_winter:"winter",in_spring:"spring",in_summer:"summer",in_autumn:"\
autumn",book:"The book of moments",book_open:"Open the book",book_days:"Days",book_cards:"Cards",book_name:"Our moments",book_close:"Close",book_new:"new",book_rest:"Everyday and t\
ogether",book_since:"since {day}",book_count:"{n} moments, {eggs} easter eggs",book_count_1:"1 moment",book_empty:"Nothing in it yet",book_none:"No picture on this day.",book_hint:"\
Say yes when one of them has taken a picture.",book_found:"{name} found {egg}. First time!",book_level:"{name} is level {n} now.",book_tried:"{name} tried {food}.",book_hours:"{h} \
h {m}",book_worked:"You worked side by side for {time}.",book_note:"Write something about this day",book_eggs:"{n} of {all} easter eggs",book_more:"{n} more cards of {name}",book_more_1:"\
1 more card of {name}",book_more_0:"The other cards of {name} go here",book_back:"Back",book_on:"Turn the page",book_sure:"Really? Press once more",book_as:"Save it as",book_where:"\
Background",book_room:"{name}’s room",book_picture:"Picture",book_waits:"Keep it?",book_name_edit:"The name of this moment",book_new_n:"{n} new pictures in it",book_new_1:"A new \
picture in it",book_toss:"Discard this picture",dress_them:"What they wear",dress_who:"What does {name} wear?",dress_now:"Now: {what}",dress_other:"Click somebody else to dress the\
m",dress_done:"Done",dress_was:"As it was",as_postcard:"Postcard",as_photo:"Photo",as_card:"Card",still:"Still",moving:"Moving",save:"Save",copy:"Copy",before:"a moment before",after:"\
a moment after",pressed:"when you pressed",makes:"One moment …",ago:"{n} seconds ago",ago_1:"A second ago",dragIt:"Drag to choose the moment",shot_took:"{name} took a picture!",shot_self:"\
We took a selfie!",shot_us:"We took a picture!",shot_by:"Taken by {name}.",shot_bird:"a little bird",shot_Bird:"A bird",shot_waits:"It stays here for a week, unless you keep it.",shot_first:"\
The first time! It stays here until you decide.",shot_share:"Share …",shot_keep:"Keep",shot_no:"Discard",shot_now:"{name}, just now",shot_copied:"Copied! Paste me into a chat.",photos:"\
They take pictures",photosHelp:"Now and then one of them takes a picture of something special. It waits in the book for a week, unless you keep it. Only the mascots are in it.",askMe:"\
Ask me about each picture",askMeHelp:"A small window shows it right away. Without it, a number on the book says how many are waiting for you.",keepNow:"Keep this moment",keepNowHelp:"\
The last ten seconds are still there. Only the mascots get into the picture, never your screen.",keepNobody:"There is nobody to see right now.",keepIn:"Keep in the book",keep_egg:"\
An easter egg, so the card shines.",keep_together:"They are together, so the card is gold.",keep_season:"Dressed up, so the card is silver.",keep_everyday:"Only the mascots are in \
it, never your screen.",keptIn:"It is in the book now.",keptNot:"The book is full. Take something out first.",savedAs:"Saved as {file}",savedNot:"That didn’t work. Try another fold\
er.",copied:"Copied. Paste it into a chat or a picture.",copiedNot:"That didn’t work. Try Save.",share:"Share"},V5={},Q5="en";var n_=()=>Q5,Ps=(e,t={})=>(V5[e]??K5[e]??e).replace(/\{(\w+)\}/g,(a,i)=>t[i]??"");function r_(e,{odds:t,snacks:[a,i],sure:o}){let s=e&&Math.max(1,Math.ceil(e.left/60)),n=e&&(e.ready?
Ps("snailReady"):e.done?Ps("snailDone"):Ps("snailLeft",{n:s}));return[Ps("snailHelp"),n,e?.next&&Ps("snailNext",e),Ps("snailOdds",{a,b:i,sure:o,...t,coins:t.coin+t.coins})].filter(
Boolean).join(" ")}var cp=1,X5=36e5,Z5=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),J5=e=>{let t="";for(let a=0;a<e.length;a+=8192)t+=String.fromCharCode(...e.subarray(a,a+8192));return btoa(t)},Yk=class{constructor(){
this.a=new Uint8Array(65536),this.n=0}put(t){if(this.n+5>this.a.length){let a=new Uint8Array(this.a.length*2);a.set(this.a),this.a=a}for(;t>127;)this.a[this.n++]=t&127|128,t>>>=7;this.
a[this.n++]=t}};function lp(e,t,a,i){let o=0,s=t.length,n=a?r=>a[r]:()=>0;for(;o<s;){let r=o;for(;o<s&&t[o]===n(o);)o++;let h=o;for(;o<s&&t[o]!==n(o);)o++;e.put(h-r),e.put(o-h);for(let c=h;c<
o;c++){let l=i.get(t[c]);l===void 0&&i.set(t[c],l=i.size),e.put(l)}}}async function k_({cuts:e,poses:t,...a},i=async()=>{}){let o=new Yk,s=new Map,n=e[0].width,r=e[0].height,h=null;
for(let f of e){let{px:u}=f;lp(o,u,h,s),h=u,await i()}let c=(t?.things||[]).map(f=>(lp(o,f.px,null,s),[f.width,f.height])),l=new TextEncoder().encode(JSON.stringify({...a,v:cp,n:e.
length,w:n,h:r,things:c,frames:t?.frames,colours:[...s.keys()]})),k=new Uint8Array(4+l.length+o.n);return new DataView(k.buffer).setUint32(0,l.length),k.set(l,4),k.set(o.a.subarray(
0,o.n),4+l.length),J5(await $k(k,i))}async function f_(e){let t=await Lk(Z5(e)),a=new DataView(t.buffer).getUint32(0),{v:i,n:o,w:s,h:n,things:r,frames:h,colours:c,...l}=JSON.parse(
new TextDecoder().decode(t.subarray(4,4+a)));if(i!==cp||!(o>0)||!(s*n>0)||s*n>1e6)throw new Error("not one of our pictures");let k=[4+a],f=0,u=()=>{let b=0,v=0,_;do _=t[f++],b|=(_&
127)<<v,v+=7;while(_>127);return b},d=(b,v,_)=>{f=b;for(let O=0;O<v;){O+=u();for(let x=u();x>0;x--,O++){let j=u();_&&(_[O]=c[j])}if(f>t.length)throw new Error("not all of it is her\
e")}return f};for(let b=0;b<o;b++)k.push(d(k[b],s*n));let w=-1,p=null,m=b=>{if(b===w)return p;p=b>w&&p?p.slice():new Uint32Array(s*n);for(let v=b>w?w+1:0;v<=b;v++)d(k[v],s*n,p);return w=
b,p},y=[],g=k[o];for(let[b,v]of r||[]){let _=new Uint32Array(b*v);g=d(g,b*v,_),y.push({width:b,height:v,px:_})}return{...l,cuts:Array.from({length:o},(b,v)=>({width:s,height:n,get px(){
return m(v)}})),...h&&{poses:{things:y,frames:h}}}}var d_=e=>typeof e?.film=="string"&&e.film.length<X5&&/^[A-Za-z0-9+/]+=*$/.test(e.film)?{film:e.film}:null;var p_=[{id:"github",name:"GitHub Sponsors",short:"Sponsors",url:"https://github.com/sponsors/DumiFlex"},{id:"kofi",name:"Ko-fi",short:"Ko-fi",url:"https://ko-fi.com/dumiflex"},{id:"\
paypal",name:"PayPal",short:"PayPal",url:"https://paypal.me/DumiFlex"}],y_=[["website","https://mascots.dumiflex.dev/"],["gallery","https://mascots.dumiflex.dev/gallery.html"],["pr\
oblem","https://github.com/DumiFlex/pixel-mascots/issues"],["creditsAll","https://github.com/DumiFlex/pixel-mascots/blob/main/CREDITS.md"],["impressum","https://wp.dumiflex.dev/imp\
ressum"]],q5=e=>e.filter(t=>!t.custom&&!t.from),tb=(e,t)=>(t&&e.wear.find(a=>a.reward==="tip")||e.wear[0]).id,m_=(e,t)=>q5(e).map(a=>({id:a.id,name:a.name,looks:[tb(a,t),a.colours[0]?.
id||""]})),eb={k:"#33202c",r:"#e8435a",p:"#ff9aa8",d:"#b02840",c:"#fff2dc",s:"#d9c3a4",b:"#6b3f24",g:"#f7c234",y:"#fff0a8",o:"#c98a1b",v:"#c9d3e6"},Dk={github:["..kkk..kkk..",".krr\
rkkrrrk.","krpprrrrrrrk","krprrrrrrrrk","krrrrrrrrrdk",".krrrrrrrdk.","..krrrrrdk..","...krrrdk...","....krdk....",".....kk.....","............"],kofi:["...v..v.....","..v..v......",
"...v..v.....","kkkkkkkkk...","kbbbbbbbkkk.","kccccccck.k.","kccrcrcck.k.","kccrrrcckkk.","kcccrcssk...",".kcccssk....","..kkkkk....."],paypal:["...kkkkkk...","..kyygggok..",".kyyg\
gggook.","kyggggggggok","kygoggggogok","kygoggggogok","kyggggggggok","kygoooooogok",".kggggggook.","..kggggook..","...kkkkkk..."],seal:[".....ccccc.....","...cckkkkkcc...","..ckkrr\
rrrkkc..",".ckrrprrrrrrkc.",".ckrprrrrrrrkc.","ckrrgrrgrrgrrkc","ckrrggrgrggrrkc","ckrrgggggggrrkc","ckrrgggggggrdkc","ckrrooooooordkc",".ckrrrrrrrrdkc.",".ckrrrrrrrddkc.","..ckkrr\
dddkkc..","...cckkkkkcc...",".....ccccc....."],heart:[".kk.kk.","krpkrrk","krrrrrk","krrrrrk",".krrrk.","..krk..","...k..."]},ab=e=>[Dk[e][0].length,Dk[e].length],ib=e=>Dk[e].flatMap(
(t,a)=>[...t.matchAll(/(\w)\1*/g)].map(i=>[i.index,a,i[0].length,eb[i[1]]])),g_=(e,t)=>{let[a,i]=ab(e),o=ib(e).map(([s,n,r,h])=>`<path fill='${h}' d='M${s} ${n}h${r}v1h-${r}z'/>`);
return`<svg xmlns='http://www.w3.org/2000/svg' width='${a*t}' height='${i*t}' viewBox='0 0 ${a} ${i}' shape-rendering='crispEdges'>${o.join("")}</svg>`};function ob(e,t){let{W:a}=e,i=new Int32Array(t.length),o=[];if(t.forEach((r,h)=>{if(!r||i[h])return;let c={l:[h],x0:a,x1:0,y0:e.H,y1:0};i[h]=o.push(c);for(let l of c.l){let k=l%a,f=(l-
k)/a;[c.x0,c.x1,c.y0,c.y1]=[Math.min(c.x0,k),Math.max(c.x1,k),Math.min(c.y0,f),Math.max(c.y1,f)];for(let u=-1;u<2;u++)for(let d=-1;d<2;d++){let w=l+u*a+d;k+d<0||k+d>=a||!t[w]||i[w]||
(i[w]=i[h],c.l.push(w))}}}),o.length<2)return t;let s=o.reduce((r,h)=>h.l.length>r.l.length?h:r),n=[...t];for(let r of o)if(r.l.length<s.l.length*.05&&(r.y1<s.y0||r.x1<s.x0||r.x0>s.
x1))for(let h of r.l)n[h]=null;return n}function M_(e,t,a,{id:i=e.states.idle[0],f:o=0,...s}={}){return ob(e,e.draw(i,o,{...e.dress?.(t,a),clean:!0,...s}))}var fp="#17131c",sb=1,Sl=e=>e.toString(16).padStart(2,"0"),Rl=(e,[t,a])=>Math.max(0,Math.min(1,(e-t)/(a-t))),Bl=e=>e*e*(3-2*e),nb=(e,t)=>Bl(Rl(t,e.up))*(1-Bl(Rl(t,e.down))),dp=(e,t)=>{
if(!e.moves)return 1;let[a,i,o,s]=e.moves,n=Bl(Rl(t,[a,i]))*(s?1-Bl(Rl(t,[o,s])):1);return Math.round(n*24)/24},up=(e,t)=>e.turn!=="dir"&&!!(t.flip??t.dir>0),W_=(e,t,a,i={})=>{let o=e.
stages?.[t];return o?{scene:o.scene,on:dp(o,a-e.intro(t)),flip:up(e,i)}:null},rb=(e,t)=>{let{W:a,H:i,feet:o}=e,[s,n]=t.sides||[a,a],r=Math.min(i-1,o.y+sb);return{x0:Math.max(1,Math.
round(o.x-s)),x1:Math.min(a-2,Math.round(o.x+n)),y0:Math.max(1,Math.round(o.y-(t.high||i))),y1:r}},sr=new Map,hb=26;function lb(e,t,a,i){let o=[e.id,t.scene,t.sides,t.high,a,i].join(),
s=sr.get(o);if(s)return s;let{x0:n,x1:r,y0:h,y1:c}=rb(e,t),l=r-n+1,k=c-h+1,f=Vk(t.scene,l,k,{feet:e.feet.y-h,middle:e.feet.x-n,on:a,flip:i}),u=new Array(l*k);for(let d=0,w=0;d<k;d++)
for(let p=0;p<l;p++,w++){let m=w*4,y=f.data;u[w]=!p||!d||p===l-1||d===k-1?fp:`#${Sl(y[m])}${Sl(y[m+1])}${Sl(y[m+2])}`}return sr.set(o,s={x0:n,y0:h,y1:c,w:l,h:k,px:u}),sr.size>hb&&sr.
delete(sr.keys().next().value),s}var cb=(e,t)=>{let a=parseInt(e.slice(7,9),16)/255,i=(o,s)=>parseInt(o.slice(s,s+2),16);return"#"+[1,3,5].map(o=>Sl(Math.round(i(e,o)*a+i(t,o)*(1-a)))).
join("")};function kp(e,t,a,i,o,s){let{x0:n,y0:r,y1:h,w:c,h:l,px:k}=lb(t,a,o,s),{W:f}=t,u=Math.round(l*(1-i));for(let d=r+u;d<=h;d++)for(let w=0;w<c;w++){let p=d*f+n+w,m=k[(d-r-u)*
c+w],y=e[p];e[p]=y?y.length>7?cb(y,m):y:m}for(let d=r+u;d<e.length/f;d++)for(let w=0;w<f;w++){let p=d*f+w;d>h||w<n||w>=n+c?e[p]=null:(d===h||w===n||w===n+c-1)&&(e[p]=fp)}}function E_(e){
let{draw:t,stages:a}=e;return!a||e.staged||(e.staged=!0,e.draw=(i,o,s={})=>{let n=a[i],r=s.from?.stage,h=t(i,o,e.loose&&n?{...s,plain:1}:s);if(s.solo||e.loose)return h;if(r&&s.mix<
1&&r.id!==i&&!n){let u=r.k*(1-s.mix);u>0&&kp(h,e,a[r.id],Math.min(u,.999),r.on,r.flip)}if(!n)return h;let c=o-e.intro(i),l=nb(n,c),k=dp(n,c),f=up(e,s);return l>0&&(h.own=h.slice(),
kp(h,e,n,l,k,f),h.stage={id:i,k:l,on:k,flip:f}),h}),e}export{_b as a,Wb as b,Eb as c,Ab as d,Xk as e,N as f,Q as g,q as h,Ft as i,zt as j,yb as k,re as l,zo as m,Mi as n,t0 as o,Ye as p,na as q,Qo as r,Rr as s,Er as t,py as u,Nr as v,
Qa as w,by as x,xy as y,rd as z,ka as A,x6 as B,ni as C,ba as D,wo as E,M6 as F,Va as G,Ui as H,v6 as I,O6 as J,r0 as K,yo as L,ze as M,Md as N,rx as O,of as P,vg as Q,rn as R,Ze as S,
De as T,Xt as U,Je as V,$0 as W,Bm as X,jm as Y,Su as Z,av as _,me as $,Sn as aa,No as ba,j1 as ca,C1 as da,a_ as ea,n_ as fa,Ps as ga,r_ as ha,p_ as ia,y_ as ja,q5 as ka,m_ as la,
ab as ma,ib as na,g_ as oa,ob as pa,M_ as qa,J5 as ra,k_ as sa,f_ as ta,d_ as ua,W_ as va,E_ as wa};
