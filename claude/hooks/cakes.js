/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
var INK="#1d1420";var mk=(w=76,h=84,flame=1)=>({w,h,flame,lights:[],px:Array(w*h).fill(null)});var E=1.4705882352941175,BY=80,X=(d,x)=>d.raw?x:38+(x-38)*(d.s||.68),Y=(d,y)=>d.raw?y:BY+(y-BY)*(d.s||.68),dput=(d,x,y,c)=>{x=Math.round(x),y=Math.round(y),x>=0&&y>=0&&x<d.w&&y<d.h&&
(d.px[y*d.w+x]=c)},put=(d,x,y,c)=>dput(d,X(d,x),Y(d,y),c),dget=(d,x,y)=>x>=0&&y>=0&&x<d.w&&y<d.h?d.px[y*d.w+x]:null,get=(d,x,y)=>dget(d,Math.round(X(d,x)),Math.round(Y(d,y))),cl=(v,a,b)=>v<
a?a:v>b?b:v,R={cream:["#8d6f93","#b9a5c9","#dccfe2","#f8eef0","#fffaf5","#ffffff"],pink:["#8f2f5c","#c9527f","#ef82a4","#ffabc0","#ffcdd8","#fff0f3"],sponge:["#8a4a24","#b8702f","#\
dd9a45","#f6c56d","#ffdf98","#fff1c4"],choc:["#1f1219","#38202a","#54323a","#75484a","#99665d","#c79a86"],rock:["#17131c","#2b2630","#433b45","#5f5560","#827683","#b3a6b0"],lava:["\
#7d1420","#c9281c","#f2571a","#ff8f1f","#ffc83a","#fff3a6"],berry:["#5e0f2b","#9c1a36","#d32f43","#f5505a","#ff8a86","#ffe0dc"],green:["#1f4a35","#2f7541","#4ba34a","#78cc55","#aee\
874","#e3ffb0"],leaf:["#17402e","#25663a","#3b9147","#62bd57","#9be07c","#d4ffb0"],blue:["#1b2560","#2a3f9c","#3d5fd6","#5a85f5","#8db3ff","#dbeaff"],sea:["#1d4d80","#2a78b0","#42a\
5d8","#72cdf0","#aeebff","#f0fdff"],brick:["#54211c","#8a3a2b","#b9563d","#dc7a58","#f2a07c","#ffd0b0"],gold:["#6e3d12","#a8661a","#d8942a","#f7c443","#ffe27e","#fff8cf"],white:["#\
5d6485","#939cc0","#c1c9e2","#e6ebf7","#ffffff","#ffffff"],ginger:["#4c2413","#7a3e1c","#a85c2a","#cc813f","#e6a862","#ffd49a"],yuzu:["#9a4a0c","#d0760f","#f39a1c","#ffbf33","#ffdc\
6b","#fff6c0"],wool:["#6b2f14","#a14d1f","#ca6c2d","#e88f45","#fbb56c","#ffdfa8"],salmon:["#7d2f36","#b84f4c","#e27a65","#ff9f82","#ffc4a5","#ffe8d3"],lilac:["#4a3a86","#6c5ab8","#\
9280dc","#b8a8f5","#d8cdff","#f4f0ff"],mint:["#1e6a60","#2f9484","#58bfa6","#8ce0c4","#c0f5df","#effff8"],steel:["#33384c","#5b627c","#8a93ad","#b8c1d6","#e0e6f2","#ffffff"],capy:[
"#3f2016","#66391f","#8d552c","#b3733c","#cf9355","#ebbb80"]},obj=(d,on,tone,r,{line=1,under=1}={})=>{let hit=[],s=d.raw?1:d.s||.68,ux=x=>d.raw?x:38+(x-38)/s,uy=y=>d.raw?y:BY+(y-BY)/
s,M=new Uint8Array(d.w*d.h);for(let y=0;y<d.h;y++)for(let x=0;x<d.w;x++)on(ux(x),uy(y))&&(hit.push([x,y]),M[y*d.w+x]=1);if(line)for(let[x,y]of hit)for(let[i,j]of[[1,0],[-1,0],[0,1],
[0,-1]])!M[(y+j)*d.w+x+i]&&dget(d,x+i,y+j)&&(under||j<1)&&dput(d,x+i,y+j,r[0]);for(let[x,y]of hit){let t=tone(ux(x),uy(y));dput(d,x,y,typeof t=="string"?t:r[cl(Math.round(t),0,5)])}},
L=[-.52,-.66,.54],ball=(d,cx,cy,rx,r,{ry=rx,shine=rx>2.6,line=1}={})=>{let n=(x,y)=>[(x-cx)/rx,(y-cy)/ry];obj(d,(x,y)=>{let[a,b]=n(x,y);return a*a+b*b<=1},(x,y)=>{let[a,b]=n(x,y),z=Math.
sqrt(Math.max(0,1-a*a-b*b)),t=a*L[0]+b*L[1]+z*L[2];return t>.95&&shine?5:t>.66?4:t>.2?3:t>-.28?2:1},r,{line})},turn=u=>u<-.9?2.2:u<-.72?3:u<-.32?4:u<.3?3:u<.72?2:1,EL=(cx,y0,rx,ry)=>({
cx,y0,rx,ry,f:x=>{let u=(x-cx)/rx;return u*u>1?null:ry*Math.sqrt(1-u*u)}}),deg=Math.PI/180,inCut=(a,cut)=>cut&&a>cut[0]&&a<cut[1],wall=(d,cx,y0,rx,ry,h,r,{paint,cut,rx2=rx,line=1}={})=>{
let e=EL(cx,y0,rx,ry),rows=(x,y)=>{if(rx2===rx){let f=e.f(x);if(f===null)return null;let v=y-y0-f;return v>=0&&v<h?[(x-cx)/rx,v]:null}for(let v=0;v<h;v+=.5){let q=rx+(rx2-rx)*v/h,u=(x-
cx)/q;if(u*u<=1&&Math.abs(y0+v+ry*q/rx*Math.sqrt(1-u*u)-y)<=.5)return[u,v]}return null},an=u=>Math.acos(cl(u,-1,1))/deg;obj(d,(x,y)=>{let q=rows(x,y);return!!q&&!inCut(an(q[0]),cut)},
(x,y)=>{let[u,v]=rows(x,y),t=turn(u),p=paint?paint(u,v,t,an(u),x,y):null;return p==null?t:typeof p=="number"||typeof p=="string"?p:p[0][cl(Math.round(p[1]),0,5)]},r,{line})},lid=(d,cx,y0,rx,ry,r,{
paint,cut,base=4,line=1}={})=>{let q=(x,y)=>[(x-cx)/rx,(y-y0)/ry],on=(x,y)=>{let[a,b]=q(x,y);return a*a+b*b>1.02?!1:!inCut(Math.atan2(b,a)/deg,cut)};obj(d,on,(x,y)=>{let[a,b]=q(x,y),
p=paint&&paint(a,b,x,y);if(p!=null)return Array.isArray(p)?p[0][p[1]]:p;let e=a*a+b*b;return b>0&&!on(x,y+(d.raw?1:E))?5:e>.62&&a>.15&&b<.35?base-1:base},r,{line})},run=(drips,least=2)=>a=>{
let m=least;for(let[p,w,n]of drips){let q=Math.abs(a-p)/w;q<1&&(m=Math.max(m,least+n*Math.pow(1-q*q,.36)))}return m},iced=(d,cx,y0,rx,ry,h,len,cake2,ice,{paint,cut,top}={})=>{wall(
d,cx,y0,rx,ry,h,cake2,{cut,paint:(u,v,t,a,x,y)=>{let n=len(a);if(v<n){let l=len(cl(a+7,0,180)),rr=len(cl(a-7,0,180)),q=t;return v>=n-1.2?q=Math.min(t,2):l<v&&n>4?q=Math.min(5,t+1):
rr<v&&n>4&&(q=t-1),v<1.2&&(q=Math.max(q,4)),[ice,cl(q,1,5)]}return v<n+1.6?[cake2,cl(t-1.6,0,5)]:paint?paint(u,v,t,a,x,y):null}}),lid(d,cx,y0,rx,ry,ice,{cut,...top})},slice=(d,cx,y0,rx,ry,h,cut,col)=>{
for(let[a,dk]of[[cut[1],1],[cut[0],0]]){let c=Math.cos(a*deg),s=Math.sin(a*deg),x1=cx+rx*c;for(let x=Math.round(cx);c>0?x<=x1:x>=x1;x+=c>0?1:-1){let r=(x-cx)/(rx*c),y=y0+r*ry*s;for(let v=0;v<
h;v++)put(d,x,y+v,col(v/h,v,r,dk,x))}}},sprite=(d,x,y,rows,pal)=>{let w=rows[0].length,h=rows.length,a=Math.round(X(d,x+(w-1)/2)-(w-1)/2),b=Math.round(Y(d,y+(h-1)/2)-(h-1)/2);rows.
forEach((l,j)=>[...l].forEach((c,i)=>{pal[c]&&dput(d,a+i,b+j,pal[c])}))},P=r=>({k:r[0],d:r[1],s:r[2],m:r[3],l:r[4],w:r[5]}),swirl=(d,x,y,r=R.cream)=>sprite(d,x-2,y-4,["..l..",".lmk\
.",".kks.","llmsk","lmmsk",".kkk."],P(r)),straw=(d,x,y)=>sprite(d,x-3,y-6,["..G.g..",".GgGgk.","klwmmdk","klymsdk",".kmyd k".replace(" ","."),"..ksk..","...k..."],{...P(R.berry),g:"\
#4ba34a",G:"#9be07c",y:"#ffd98a"}),candle=(d,x,y,r,h=6)=>{if(d.flame<0)return;let a=Math.round(X(d,x)),b=Math.round(Y(d,y));h=6;for(let j=0;j<h;j++){let yy2=b-j;dput(d,a-2,yy2,INK),
dput(d,a+2,yy2,INK);let s=q=>(j+q)%4<2;dput(d,a-1,yy2,s(1)?r[4]:"#ffffff"),dput(d,a,yy2,s(2)?r[3]:"#fff6ee"),dput(d,a+1,yy2,s(3)?r[2]:"#dccfe2")}let yy=b-h;dput(d,a,yy,"#4a2a20");for(let i of[
-1,1])dput(d,a+i,yy,INK);if(d.lights.push([a,yy-3]),!d.flame)return;["..o..","..oo.",".oyo.","oywyo","oywyo",".owo."].forEach((l,j)=>[...l].forEach((c,i)=>{c!=="."&&dput(d,a+(d.flame===
2?2-i:i-2),yy-6+j,{o:"#ff8f1f",y:"#ffd23f",w:"#fffbd0"}[c])}))},plate=(d,rx,y,r=R.white,ry=rx*.3)=>{wall(d,38,y,rx,ry,3,r,{paint:(u,v,t)=>v<1.5?5:t-1}),lid(d,38,y,rx,ry,r,{base:3,paint:(a,b)=>{
let e=a*a+b*b;return e<.8&&e>.68?2:e>.9&&b<0?4:null}})},shadow=(d,cx,y,rx,ry)=>{for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++)(i/rx)**2+(j/ry)**2<=1&&get(d,cx+i,y+j)&&put(d,cx+i,
y+j,"#a7aecb")},poly=pts=>(x,y)=>{let c=!1;for(let i=0,j=pts.length-1;i<pts.length;j=i++){let[a,b]=pts[i],[e,f]=pts[j];b>y!=f>y&&x<(e-a)*(y-b)/(f-b)+a&&(c=!c)}return c},ink=d=>{let o=d.
px.slice();for(let y=0;y<d.h;y++)for(let x=0;x<d.w;x++)o[y*d.w+x]||[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>{let X2=x+i,Y2=y+j;return X2>=0&&Y2>=0&&X2<d.w&&Y2<d.h&&o[Y2*d.w+X2]&&o[Y2*
d.w+X2]!==INK&&!(d.free&&d.free.has(Y2*d.w+X2))})&&(d.px[y*d.w+x]=INK)},rnd=s=>()=>(s=s*16807%2147483647)/2147483647,free=(d,x,y,c)=>{x=Math.round(X(d,x)),y=Math.round(Y(d,y)),(d.free=
d.free||new Set).add(y*d.w+x),dput(d,x,y,c)};var C={},PY=68,spot=(d,x,y,rows,pal)=>sprite(d,x-(rows[0].length-1)/2,y-(rows.length-1)/2,rows,pal),cherryS=(d,x,y)=>spot(d,x,y,["...g.","..g..",".krk.","klrsk","krrsk",".kkk."],{g:"\
#5b7a33",k:R.berry[0],r:R.berry[3],l:"#ffe0dc",s:R.berry[2]});var pea=(d,x,y,r)=>sprite(d,x-2,y-2,[".kk.","kwmk","kmsk",".kk."],P(r)),round=(cx,cy,rx,ry,n,off,f,cut)=>Array.from({length:n},(_,i)=>(off+i*360/n)%360).filter(a=>!(cut&&a>cut[0]-4&&
a<cut[1]+4)).sort((a,b)=>Math.sin(a*deg)-Math.sin(b*deg)).forEach((a,i)=>f(Math.round(cx+Math.cos(a*deg)*rx),Math.round(cy+Math.sin(a*deg)*ry),a,i));C.gus=d=>{plate(d,31,PY);let y=42,
rx=26,ry=9,h=24,cut=[22,112];shadow(d,40,PY,28,9),iced(d,38,y,rx,ry,h,run([[128,9,8],[146,8,4],[163,8,9],[8,9,6]],4),R.sponge,R.cream,{cut,paint:(u,v,t,a)=>v>11&&v<15?[R.berry,t]:v>=
15&&v<16.5?[R.cream,t]:(a*7+v*13|0)%23===0?t-1:null}),slice(d,38,y,rx,ry,h,cut,(q,v,r,dk,x)=>{let t=dk?-1:0;if(v<4)return R.cream[4+t];if(v>10&&v<15)return R.cream[(v>13?3:4)+t];if(v>=
11&&v<14)return R.berry[3];let n=(x*5+v*3)%11;return R.sponge[(n===0?2:n===4?4:3)+t]});for(let[x,k]of[[43,0],[49,0],[55,0],[33,1]]){let r=(x-38)/(rx*Math.cos((k?cut[1]:cut[0])*deg)),
yy=Math.round(y+r*ry*Math.sin((k?cut[1]:cut[0])*deg)+12);sprite(d,x-2,yy-1,[".sms.","smlms","smlms",".sms."],P(R.berry))}round(38,y-1,20,6.4,9,12,(x,yy,a)=>{swirl(d,x,yy,R.cream)},
cut);for(let[x,yy]of[[22,41],[31,35],[45,35],[56,40]])straw(d,x,yy);candle(d,38,41,R.blue,11);for(let[x,yy]of[[47,71],[50,73],[53,70],[44,74]])put(d,x,yy,R.sponge[3]),put(d,x+1,yy,
R.sponge[4]),put(d,x,yy+1,R.sponge[2]);spot(d,55,71,[".......kkk",".....kkllk","...kkllwsk","..klllwsk.",".kllwssk..",".kwwskk...","wkkkk....."],P(R.white))};C.moby=d=>{plate(d,31,
PY);let y=43,rx=25,ry=8.5,h=24;shadow(d,40,PY,28,9);let rows=[R.sea,R.sea,R.blue,R.blue,R.blue],sh=[1,0,1,0,-1];wall(d,38,y,rx,ry,h,R.blue,{paint:(u,v,t,a)=>{let q=h/5,i=Math.min(4,
v/q|0),off=i%2*9,w=Math.abs((a+off)%18/18-.5)*2,edge=q-1.5+w*-1.8,vv=v-i*q;vv>edge+1.2&&i<4&&i++;let e=vv>edge&&vv<=edge+1.2,g=vv<1.4&&i>0;return[rows[i],cl(t+sh[i]+(e?1.4:g?-1.4:0),
1,5)]}}),lid(d,38,y,rx,ry,R.sea,{base:3,paint:(a,b,x,yy)=>{let r=Math.hypot(a,b),w=Math.sin(r*15+a*2);return r<.8&&w>.75?5:r<.8&&w>.4?4:null}});let foam=(x,yy,a,i)=>ball(d,x,yy,i%3===
1?3.6:3,R.cream,{ry:i%3===1?3.1:2.6});round(38,y,24,7.6,19,4,(x,yy,a,i)=>a>180?foam(x,yy,a,i):0);let tail=(x,yy)=>{if(yy-10<0||yy>43)return!1;let c=38+Math.sin((yy-43)/12)*-1.5,st=2.6+
Math.pow(cl((yy-23)/20,0,1),1.5)*5;return yy>=22?Math.abs(x-c)<=st:!1},fl=s=>poly([[38,24],[38+s*4,17],[38+s*10,11],[38+s*17,9],[38+s*20.5,10.5],[38+s*18,16],[38+s*13,21],[38+s*6,25],
[38,27]]),a1=fl(-1),a2=fl(1),all=(x,y2)=>tail(x,y2)||a1(x+.5,y2+.5)||a2(x+.5,y2+.5);obj(d,all,(x,yy)=>{if(yy<27){let s=x<38?-1:1;return!all(x,yy-E)||!all(x-E,yy)?4.6:!all(x,yy+E)||
!all(x,yy+2*E)||!all(x+E,yy)?1:s<0?3:2.4}let u=(x-38)/6;return u<-.45?4:u<.15?3:u<.6?2:1},R.blue);for(let[x,yy]of[[28,14],[25,13],[33,20],[36,30],[36,31]])put(d,x,yy,R.blue[5]);for(let[
x,yy,r]of[[29,42,3],[47,42,3],[33,45,3.4],[43,45,3.4],[38,46,3.6]])ball(d,x,yy,r,R.cream,{ry:r*.85});round(38,y,24,7.6,19,4,(x,yy,a,i)=>a<=180?foam(x,yy,a,i):0),spot(d,18,63,["..l.\
.",".lmk.","lmmmk",".mmk.","m.k.m"],P(R.yuzu)),spot(d,56,66,[".kkk.","klmsk","klsmk",".kkk."],P(R.salmon)),candle(d,56,45,R.yuzu,8),candle(d,20,45,R.yuzu,8)};C.cobble=d=>{plate(d,31,
PY),shadow(d,40,PY,30,9);let top=30,base=PY,n=base-top,rad=t=>8+Math.pow(t,1.55)*19,at=(x,y)=>{for(let v=n;v>=0;v-=.5){let q=rad(v/n),u=(x-38)/q;if(u*u<=1&&Math.abs(top+v+q*.31*Math.
sqrt(1-u*u)-y)<=.6)return[u,v/n]}return null},memo={},A=(x,y)=>{let k=x+"_"+y;return k in memo?memo[k]:memo[k]=at(x,y)},an=u=>Math.acos(cl(u,-1,1))/deg,st=[[94,9,15,1.04,0],[52,9,8,
.52,1],[136,10,9,.68,2]],lava=(a,v)=>st.some(([p,w1,w2,l,s])=>{let w=w1+(w2-w1)*v*1,c=p+Math.sin(v*7+s*2)*5,e=v>l-.1?Math.sqrt(cl((l-v)/.1,0,1)):1;return v<l&&Math.abs(a-c)<w*e+(v<
.16?18*(1-v/.16)+4:0)});obj(d,(x,y)=>!!A(x,y),(x,y)=>{let[u,v]=A(x,y),a=an(u);if(lava(a,v)){let i=lava(a+5,v),j=lava(a-5,v);return lava(a,v+.05)?i?j?lava(a+11,v)&&lava(a-9,v)?R.lava[5]:
R.lava[i&&!lava(a+9,v)?4:3]:R.lava[2]:R.lava[4]:R.lava[2]}if(lava(a-7,v)||lava(a+7,v))return R.lava[1];let fa=Math.floor((a+v*22)/15),fv=Math.floor(v*6.5+fa%2*.5),f=((fa*7+fv*13)%5+
5)%5,ex=(a+v*22)/15%1,ev=(v*6.5+fa%2*.5)%1,t=turn(u)+[-.7,0,.5,-.3,.2][f];return ev<.2&&ex<.75&&(t+=1),(ex>.86||ev>.88)&&(t-=1.3),cl(t,1,4)},R.rock);let pool=(x,y)=>((x-37)/13)**2+
((y-74)/4.4)**2<=1||((x-28)/5)**2+((y-76)/2.4)**2<=1;obj(d,(x,y)=>pool(x,y)&&y>71,(x,y)=>!pool(x,y+E)||!pool(x+E,y)?1:pool(x,y+2*E)?pool(x-2,y)?Math.abs(x-36)<6&&y<75?5:Math.abs(x-
36)<9&&y<76?4:3:3:2,R.lava,{line:0}),spot(d,38,top,["...kkkkkkkk...",".kksssssssskk.","kmsrooooooorsmk","kmmoyywwyyommk.",".klmmoooommlk..","..kkkmmmmkkk..."].map(l=>l.slice(0,14).
padEnd(14,".")),{k:R.rock[0],s:R.rock[1],m:R.rock[3],l:R.rock[4],r:R.lava[1],o:R.lava[3],y:R.lava[4],w:R.lava[5]}),candle(d,38,top+1,R.sea,9);let gem=(x,y,r)=>sprite(d,x,y,["..kk..\
.",".klmk..","klwmsk.","klmmsk.","klmmsdk","klmssdk",".kkkkk."],P(r));gem(8,60,R.lilac),gem(13,64,R.pink),gem(59,63,R.lilac),ball(d,17,71,3,R.rock,{ry:2.4}),ball(d,56,72,3.4,R.rock,
{ry:2.7}),ball(d,51,75,2.4,R.lava,{ry:2})};C.rollo=d=>{plate(d,31,PY),shadow(d,40,PY+1,29,8);let r=16,x0=24,y0=54,len=30,rise=-6,mid=t=>[x0+len*t,y0+rise*t],at=(x,y)=>{let best=null;
for(let t=1;t>=0;t-=.03){let[a,b]=mid(t),u=(x-a)/13.5,v=(y-b)/r;u*u+v*v<=1&&(best=[t,v,u])}return best},memo={},A=(x,y)=>{let k=x+"_"+y;return k in memo?memo[k]:memo[k]=at(x,y)};obj(
d,(x,y)=>!!A(x,y),(x,y)=>{let[a]=[A(x,y)],t=a[0],v=(y-(y0+rise*t))/r,s=(x-x0-13.5*Math.sqrt(Math.max(0,1-v*v)))/len,vv=(y-(y0+rise*cl(s,0,1)))/r,q=vv<-.8?4:vv<-.42?4.6:vv<0?3:vv<.5?
2:1,w=(s*4.2+vv*.35)%1,b=[R.green,R.yuzu,R.green,R.sea,R.green][cl(Math.floor(s*4.2+vv*.35),0,4)];return(w>.62&&s>0?b===R.green?R.mint:b:R.green)[cl(Math.round(q),1,5)]},R.green),obj(
d,(x,y)=>((x-x0)/13.5)**2+((y-y0)/r)**2<=1,(x,y)=>{let a=(x-x0)/13.5,b=(y-y0)/r,q=Math.hypot(a,b),th=Math.atan2(b,a)/(2*Math.PI);if(q>.93)return R.green[a+b<0?4:2];let s=((q*3.15-th)%
1+1)%1;if(s<.36)return R.cream[a+b>.75?2:s<.1?3:4];if(s<.45)return R.berry[3];let n=(x*7+y*5)%13;return R.green[(a+b>.7?2:3)+(n===0?1:n===5?-1:0)]},R.green);for(let i=4;i>=0;i--){let t=i/
4.4+.06;swirl(d,Math.round(x0+4+len*t),Math.round(y0-r+rise*t),i%2?R.pink:R.cream,1)}for(let[x,y]of[[62,68],[67,65]])ball(d,x,y,3.4,R.berry);ball(d,57,72,3.4,R.lilac),sprite(d,60,61,
["..kkk",".klmk","klmsk","kkkk."],P(R.leaf)),candle(d,x0+15,y0-r-4,R.yuzu,9)};C.bruno=d=>{plate(d,31,PY),shadow(d,40,PY,30,9);let y=42,rx=26,ry=9,h=24,finger=(x,yb,t,back)=>{for(let j=-4;j<
h;j++)for(let i=-3;i<=3;i++)j<-2&&Math.abs(i)>(j<-3?1:2)||put(d,x+i,yb+j,Math.abs(i)===3?R.sponge[0]:R.sponge[cl(t+(i<0?1:i>1?-1:0)+(j<-2?1:0),1,5)]);for(let[i,j]of[[0,0],[-1,5],[1,
16],[0,20]])back||put(d,x+i,yb+j,R.sponge[5])};round(38,y,rx-2,ry-1,24,0,(x,yy,a)=>{a>180&&finger(x,yy,2,1)}),lid(d,38,y+2,rx-3,ry-1,R.cream,{base:4,line:0,paint:(a,b)=>{let q=Math.
hypot(a,b);return Math.sin(q*13+a)>.86?3:null}}),spot(d,38,28.5,[".......gG......","......kgk......",".....kylyk.....",".....kyyok.....",".kk..koook..kk.","kmskkkkkkkkkmsk","ksllll\
llllmmmsk",".kllllllmmmmsk.",".klmmmmmmmmmsk.",".kleemmmmmeesk.",".kemmdddddmmek.",".kpmdndddndmpk.",".kmmdddddddmsk.",".kmmdddkdddmsk.",".kmmddkkkddmsk."],{...P(R.capy),d:"#6f4033",
n:"#2a1416",e:"#1d1013",p:"#f08f80",g:R.leaf[2],G:R.leaf[4],y:R.yuzu[3],o:R.yuzu[2]});for(let x=25;x<52;x++){let q=Math.abs(x-38)/13.4;if(q<1){let e=40+Math.round(Math.sqrt(1-q*q)*
2.4);for(let j=e;j<48;j++)put(d,x,j,R.cream[j===e?5:j===e+1&&q<.86?3:4])}}let half=(x,yy)=>sprite(d,x-4,yy-3,["..kkkkk..",".klwwwlk.","klywywymk","kwwyyywwk","klywywymk",".kmwwwmk.",
"..kkkkk.."],{k:R.yuzu[0],l:R.yuzu[4],m:R.yuzu[3],w:"#fff1b8",y:R.yuzu[3]});half(21,43),half(55,43),round(38,y,rx,ry,24,7.5,(x,yy,a)=>{if(a<=180){let u=(x-38)/rx;finger(x,yy+2,Math.
round(turn(u)))}}),wall(d,38,y+14,rx+1,ry,5,R.berry,{paint:(u,v,t)=>v<1?t+1:v>=4?t-1:null}),obj(d,poly([[36,67],[27,60],[25,63],[25,70],[28,72],[36,69]]),(x,y2)=>y2<65?4:x>32?1:3,R.
berry),obj(d,poly([[41,67],[49,60],[52,63],[52,70],[49,72],[41,69]]),(x,y2)=>y2<65?4:x<44?1:2,R.berry),obj(d,poly([[36,69],[32,78],[36,77],[39,70]]),()=>2,R.berry),obj(d,poly([[41,
69],[45,78],[41,77],[38,70]]),()=>1.6,R.berry),ball(d,38,67.5,3.2,R.berry),candle(d,56,41,R.sea,8);for(let[x,yy]of[[14,28],[13,27],[13,26],[14,25],[15,24],[15,23],[14,22],[20,24],[
21,23],[21,22],[20,21],[19,20]])free(d,x,yy,"#ffffffb0")};C.brick=d=>{plate(d,31,PY+1),shadow(d,40,PY+2,30,8);let x0=12,w=40,y0=41,rh=10,dx=14,dy=-9,rows=3,yb=y0+rows*rh,M=R.cream;
obj(d,poly([[x0+w,y0],[x0+w+dx,y0+dy],[x0+w+dx,yb+dy],[x0+w,yb]]),()=>M[1],M),obj(d,(x,y)=>x>=x0&&x<x0+w&&y>=y0&&y<yb,()=>M[2],M);let front=(x,y,ww,r=R.brick)=>{let n=rnd(x*31+y*7+
3);for(let j=0;j<rh-2;j++)for(let i=0;i<ww;i++){if((i===0||i===ww-1)&&(j===0||j===rh-3))continue;let t=j===0||i===0?4.4:j===rh-3||i===ww-1?1:j===1&&i<ww-3?4:i>ww-4?2:3;t===3&&n()<.1&&
(t=2),t===3&&n()<.04&&(t=4),put(d,x+i,y+j,r[Math.round(t)])}},bx=Math.round(X(d,x0)),by=Math.round(Y(d,y0)),bk=(x,y,w2)=>{for(let j=0;j<6;j++)for(let i=0;i<w2;i++){let t=j===0||i===
0?4:j===5||i===w2-1?1:(i*5+j*3+x)%13===0?2:3;dput(d,bx+x+i,by+y+j,R.brick[t])}};[[[0,13],[14,13]],[[0,6],[7,13],[21,6]],[[0,13],[14,13]]].forEach((l,r)=>l.forEach(([x,w2])=>bk(x,r*
7,w2)));for(let r=0;r<rows;r++){let seg=r%2?[[0,1]]:[[0,.46],[.54,1]];for(let[a,b]of seg)obj(d,(x,y)=>{let t=(x-x0-w)/dx;return t>=a+.04&&t<=b-.02&&y>=y0+1+r*rh+dy*t&&y<y0+(r+1)*rh-
1+dy*t},(x,y)=>{let t=(x-x0-w)/dx;return y-(y0+1+r*rh+dy*t)<1?3:1.5},R.brick,{line:0})}for(let[x,y,l]of[[4,6,1],[18,6,2],[10,13,2],[23,13,1]])for(let j=0;j<=l;j++)dput(d,bx+x,by+y+
j,R.cream[5]),dput(d,bx+x+1,by+y+j,R.cream[j===l?2:3]);let tp=poly([[x0-1,y0+1],[x0+dx-1,y0+dy-1],[x0+w+dx+1,y0+dy-1],[x0+w+1,y0+1]]);obj(d,(x,y)=>tp(x+.5,y+.5)||y>=y0&&x>=x0-1&&x<=
x0+w&&y<y0+2+[1,2,3,2,1,1,2,4,3,1,1,2,2,1][((x-x0+1)/3|0)%14]||x>x0+w&&x<=x0+w+dx&&y>=y0+dy*(x-x0-w)/dx&&y<y0+3+dy*(x-x0-w)/dx,(x,y)=>x>x0+w-1&&y>y0+dy*(x-x0-w)/dx-0?2:y>=y0?y>=y0+
2?2:4:y===y0-1?5:(x+y*3)%17<5&&y%3===0?3:4,M),front(44,27,13);for(let i=0;i<13;i++)for(let j=1;j<4;j++)put(d,44+i+j,27-j,R.brick[j===3?5:4]);for(let j=0;j<8;j++)for(let i=0;i<3;i++)
put(d,57+i,26+j-i,R.brick[i===0?2:1]);obj(d,poly([[17,26],[30,26],[24,39]]),(x,y)=>x<23.5?x-17-(y-26)*.5<1.4?5:4:x<25?3:2,R.steel);for(let y=20;y<26;y++)put(d,23,y,R.steel[4]),put(
d,24,y,R.steel[2]);obj(d,(x,y)=>x>=21&&x<=26&&y>=10&&y<=19&&!((x===21||x===26)&&(y===10||y===19)),(x,y)=>x<23?4:x<25?3:2,R.ginger);for(let x of[21,22,23,24,25,26])put(d,x,18,R.gold[x<
24?4:2]);for(let[x,y]of[[20,37],[22,38],[27,36],[25,38],[23,39],[24,39]])ball(d,x,y,1.6,M,{line:0,shine:!1});candle(d,36,37,R.blue,9),candle(d,61,33,R.blue,8)};C.nimbo=d=>{plate(d,
31,PY);let y=44,rx=26,ry=9,h=23,cut=[34,122];shadow(d,40,PY,28,9);let B=[R.berry,R.yuzu,R.gold,R.green,R.sea,R.lilac];wall(d,38,y,rx,ry,h,R.cream,{cut,paint:(u,v,t,a)=>{let k=Math.
round(a/9)*9;return v>3&&v<h-3&&Math.abs(a-k)<2.4&&(k*7+(v/3|0)*11)%17===0?B[(k+(v/3|0))%6][3]:v>h-2?t-1:null}}),lid(d,38,y,rx,ry,R.cream,{cut}),slice(d,38,y,rx,ry,h,cut,(q,v,r,dk,x)=>{
let t=dk?-1:0;if(v<2||r>.95)return R.cream[4+t];let i=Math.min(5,(v-2)/3.5|0);return v-2-i*3.5>=2.6&&i<5?R.cream[4+t]:B[i][cl(3+t+((x*3+v*5)%9===0?1:0),1,5)]}),[[43,66,0],[36,70,2],
[41,73,4],[48,71,3],[54,72,1],[46,75,5],[52,76,0],[59,74,4],[34,75,3],[39,68,1],[50,68,2]].sort((a,b)=>a[1]-b[1]).forEach(([x,yy,i])=>pea(d,x,yy,B[i])),obj(d,(x,yy)=>{let a=x-57,b=yy-
21,r=Math.hypot(a,b),q=Math.cos(Math.atan2(b,a)*10);return r<=7||r<=10&&q>.25&&r<8.6+q*1.8},(x,yy)=>{let r=Math.hypot(x-57,yy-21);return r>7.2?2.6:r>6.2?2:x-57+(yy-21)<-4?5:x-57+(yy-
21)<3?4:3},R.gold);let cloud=[[19,37,8,7],[29,29,10,9.5],[42,26,11,11],[54,34,9,8],[60,40,6,5],[25,41,9,6],[37,41,12,6.5],[50,42,10,5.5]];obj(d,(x,yy)=>cloud.some(([a,b,p,q])=>((x-
a)/p)**2+((yy-b)/q)**2<=1),(x,yy)=>{let best=-9;for(let[a,b,p,q]of cloud){let i=(x-a)/p,j=(yy-b)/q,e=i*i+j*j;if(e<=1){let z=Math.sqrt(1-e);best=Math.max(best,z*Math.min(p,q)*0+(-.45*
i-.72*j+.5*z)-(yy-26)*.012)}}return best>.62?4:best>.22?3:best>-.2?2:1.2},["#5b67a8","#8f9cd4","#bcc8ee","#e4ebfb","#ffffff","#ffffff"]);for(let[x,yy]of[[36,20],[37,19],[25,24],[26,
23]])put(d,x,yy,"#ffffff");[[23,33,0],[33,31,4],[40,37,1],[49,33,3],[56,38,5],[30,40,2],[44,25,5],[20,40,3]].forEach(([x,yy,i])=>{put(d,x,yy,B[i][4]),put(d,x+1,yy,B[i][3]),put(d,x+
1,yy+1,B[i][2]),put(d,x,yy+1,B[i][3])}),candle(d,41,17,R.lilac,6)};C.nook=d=>{plate(d,31,PY+1),shadow(d,40,PY+2,30,8);let G=R.ginger,x0=12,w=25,yb=73,yt=50,ap=30,dx=26,dy=-7,mx=x0+
w/2;obj(d,poly([[x0+w,yt],[x0+w+dx,yt+dy],[x0+w+dx,yb+dy],[x0+w,yb]]),(x,y)=>(x*5+y*3)%19===0?1:2,G),obj(d,poly([[x0,yb],[x0,yt],[mx,ap],[x0+w,yt],[x0+w,yb]]),(x,y)=>x<x0+2?4.4:(x*
7+y*5)%23===0?2:(x*3+y*11)%29===0?4:3,G);for(let i=0;i<8;i++)for(let j=0;j<8;j++){let x=Math.round(X(d,45))+i,y=Math.round(Y(d,55.5))+j-(i>>2);dput(d,x,y,i===0||i===7||j===0||j===4||
i===3?R.cream[4]:j===7?R.cream[5]:R.gold[j<4?4:3])}let roof=poly([[mx-1,ap-4],[mx+dx+1,ap+dy-4],[x0+w+dx+5,yt+dy+3],[x0+w+4,yt+3]]),low=(x,y)=>{let e=yt+3+(x-x0-w-4)*dy/dx;return x>=
x0+w+3&&x<=x0+w+dx+5&&y>=e-1&&y<e+[1,3,4,2,1,3,2,1,2,4,2][((x-x0-w)/2.6|0)%11]};obj(d,(x,y)=>roof(x+.5,y+.5)||low(x,y),(x,y)=>low(x,y+0)&&!low(x,y+1)&&!roof(x+.5,y+1.5)?2:roof(x+.5,
y+.5-E)?roof(x+4,y)?4:3:5,R.cream);for(let[x,y,i]of[[31,31,0],[40,29,1],[49,26,2],[34,38,3],[43,36,4],[52,34,0],[38,45,2],[47,43,5],[56,41,1]])pea(d,x,y,[R.berry,R.green,R.gold,R.sea,
R.lilac,R.yuzu][i]);for(let t=0;t<=1;t+=.004)for(let s of[-1,1]){let x=mx+s*(w/2+4.5)*t,y=ap-4+(yt-ap+8)*t;for(let j=0;j<4;j++)put(d,x,y+j,R.cream[j===0?5:j===3?1:s<0?4:3])}for(let s of[
-1,1])for(let i=1;i<5;i++)ball(d,mx+s*(w/2+4.5)*i/4.6,ap-2+(yt-ap+8)*i/4.6,1.8,i%2?R.berry:R.cream,{shine:!1});ball(d,mx,ap-3,2.8,R.berry),spot(d,24.4,64.2,[".kkkkkkk.","kwwllllsk",
"kwkkkkksk","kwkkkkksk","kwkekeksk","kwkekeksk","kwkkkkksk","kwroooRsk","kwoyoyosk","kwyYyYysk","kkkkkkkkk"],{k:"#2a1a24",w:R.steel[4],l:R.steel[3],s:R.steel[2],e:"#ffffff",r:R.lava[1],
R:R.lava[1],o:R.lava[2],y:R.lava[4],Y:R.lava[5]}),spot(d,mx,46,[".ccc.","cywyc","cwcwc","cywyc",".ccc."],{c:R.cream[3],y:R.gold[4],w:R.gold[5]}),obj(d,(x,y)=>x>=52&&x<=58&&y>=14&&y<=
27,(x,y)=>y%4===1?R.cream[2]:(x+(y>>2&1)*3)%6===0?R.cream[2]:x<54?4:x<57?3:2,R.brick),obj(d,(x,y)=>x>=51&&x<=59&&y>=12&&y<=15&&!(y===15&&x%3===0),(x,y)=>y===12?5:y===15?2:4,R.cream),
candle(d,55,12,R.sea,0);for(let i=0,x=9;x<70;x+=6,i++)(x<14||x>66)&&swirl(d,x,71-(x>60?4:0),R.cream);obj(d,poly([[62,70],[66,56],[70,70]]),(x,y)=>x<65?4:x<67?3:2,R.leaf);for(let[x,
y]of[[65,60],[64,65],[68,66]])put(d,x,y,"#ffffff")};C.dunk=d=>{let S2=R.white,G=R.gold;wall(d,38,74,11,3,3,G),lid(d,38,74,11,3,G);let tray=(y,rx)=>{let ry=rx*.27;wall(d,38,y,rx,ry,
3,S2,{paint:(u,v,t,a)=>v<1?[G,t+1]:a%12<4&&v>2?1:t}),lid(d,38,y,rx,ry,S2,{base:4,paint:(a,b)=>{let e=a*a+b*b;return e<.74&&e>.6?[G,3]:null}})},pole=(a,b)=>{for(let y=a;y<=b;y++)for(let[
i,t]of[[-2,0],[-1,4],[0,3],[1,1],[2,0]])put(d,38+i,y,G[t])},mac=(x,y,r)=>{obj(d,(i,j)=>Math.abs(i-x)<=4&&j>=y-6&&j<=y&&!(Math.abs(i-x)===4&&(j===y-6||j===y)),(i,j)=>j===y-3?R.cream[4]:
j===y-6?i<x+1?5:4:j<y-3?i<x-1?4:i<x+3?3:2:i<x+1?2.6:1.4,r)},cup=(x,y,r,b)=>{obj(d,(i,j)=>j>y-6&&j<=y&&Math.abs(i-x)<=4.4-(y-j<2?1:0),(i,j)=>(i-x+9)%2?i<x?3:2:i<x?4:1.6,b),ball(d,x,
y-7,5,r,{ry:3}),ball(d,x,y-10,3.4,r,{ry:2.4}),ball(d,x,y-12.4,1.7,r,{shine:!1})};tray(66,33),pole(45,64),mac(24,60,R.mint),mac(54,60,R.lilac),cup(15,70,R.pink,R.berry),cup(61,70,R.
mint,R.green),((x,y)=>{obj(d,(i,j)=>i>=x&&i<x+11&&j>=y&&j<y+11,(i,j)=>i===x||j===y||i===x+10||j===y+10?R.gold[j===y||i===x?4:2]:((i-x-1)/4.6|0)^((j-y-1)/4.6|0)?R.pink[3]:R.sponge[4],
R.gold);for(let j=0;j<11;j++)for(let i=0;i<4;i++)put(d,x+11+i,y-i+j,R.gold[j===0?4:2])})(24,60),mac(48,72,R.yuzu),mac(48,66,R.berry),tray(43,22),pole(33,41),cup(24,43,R.cream,R.blue),
cup(52,43,R.cream,R.blue),cherryS(d,24,29.5),cherryS(d,52,29.5),mac(38,49,R.pink),tray(30,11),obj(d,(x,y)=>x>=45&&x<=51&&y>=17&&y<=26&&!(((x-47.5)/2.1)**2+((y-21)/2.2)**2<=1)&&((x-
46)/5)**2+((y-21)/4.6)**2<=1.05,(x,y)=>x<48?3:2,S2),wall(d,37,17,9,2.8,11,S2,{rx2:5,paint:(u,v,t)=>v<1?[G,t+1]:v>4&&v<6.5?[R.leaf,t]:null}),lid(d,37,17,9,2.8,S2,{paint:(a,b)=>a*a+b*
b<.72?[R.yuzu,b<-.2?1:2]:null}),obj(d,poly([[28,6],[35,4],[39,17],[33,18]]),(x,y)=>(x+y*2)%5===0&&x>31&&x<37?1:x<33?4:3,R.sponge),candle(d,42,17,R.leaf,5)};C.dunk=d=>{let S2=R.white,
G=R.gold;wall(d,38,74,11,3,3,G),lid(d,38,74,11,3,G);let tray=(y,rx)=>{let ry=rx*.27;wall(d,38,y,rx,ry,3,S2,{paint:(u,v,t,a)=>v<1?[G,t+1]:a%12<4&&v>2?1:t}),lid(d,38,y,rx,ry,S2,{base:4,
paint:(a,b)=>{let e=a*a+b*b;return e<.74&&e>.6?[G,3]:null}})},pole=(a,b)=>{for(let y=a;y<=b;y++)for(let[i,t]of[[-2,0],[-1,4],[0,3],[1,1],[2,0]])put(d,38+i,y,G[t])},mac=(x,y,r)=>{obj(
d,(i,j)=>Math.abs(i-x)<=4&&j>=y-6&&j<=y&&!(Math.abs(i-x)===4&&(j===y-6||j===y)),(i,j)=>j===y-3?R.cream[4]:j===y-6?i<x+1?5:4:j<y-3?i<x-1?4:i<x+3?3:2:i<x+1?2.6:1.4,r)},cup=(x,y,r,b)=>{
obj(d,(i,j)=>j>y-6&&j<=y&&Math.abs(i-x)<=4.4-(y-j<2?1:0),(i,j)=>(i-x+9)%2?i<x?3:2:i<x?4:1.6,b),ball(d,x,y-7,5,r,{ry:3}),ball(d,x,y-10,3.4,r,{ry:2.4}),ball(d,x,y-12.4,1.7,r,{shine:!1})};
tray(66,33),pole(45,64),mac(24,60,R.mint),mac(54,60,R.lilac),cup(15,70,R.pink,R.berry),cup(61,70,R.mint,R.green),((x,y)=>{obj(d,(i,j)=>i>=x&&i<x+11&&j>=y&&j<y+11,(i,j)=>i===x||j===
y||i===x+10||j===y+10?R.gold[j===y||i===x?4:2]:((i-x-1)/4.6|0)^((j-y-1)/4.6|0)?R.pink[3]:R.sponge[4],R.gold);for(let j=0;j<11;j++)for(let i=0;i<4;i++)put(d,x+11+i,y-i+j,R.gold[j===
0?4:2])})(24,60),mac(48,72,R.yuzu),mac(48,66,R.berry),tray(43,22),pole(33,41),cup(24,43,R.cream,R.blue),cup(52,43,R.cream,R.blue),cherryS(d,24,29.5),cherryS(d,52,29.5),mac(38,49,R.
pink),tray(30,11),obj(d,(x,y)=>x>=45&&x<=51&&y>=17&&y<=26&&!(((x-47.5)/2.1)**2+((y-21)/2.2)**2<=1)&&((x-46)/5)**2+((y-21)/4.6)**2<=1.05,(x,y)=>x<48?3:2,S2),wall(d,37,17,9,2.8,11,S2,
{rx2:5,paint:(u,v,t)=>v<1?[G,t+1]:v>4&&v<6.5?[R.leaf,t]:null}),lid(d,37,17,9,2.8,S2,{paint:(a,b)=>a*a+b*b<.72?[R.yuzu,b<-.2?1:2]:null}),obj(d,poly([[28,6],[35,4],[39,17],[33,18]]),
(x,y)=>(x+y*2)%5===0&&x>31&&x<37?1:x<33?4:3,R.sponge),candle(d,42,17,R.leaf,5)};C.lump=d=>{plate(d,33,PY,R.white,10),shadow(d,39,PY-1,31,8);let S2=R.salmon,cy=55,lem=(x,y)=>spot(d,
x,y,["..kkk..",".klwlk.","klywylk","kwwywwk","klywylk",".kkkkk."],{k:R.gold[0],l:R.gold[4],m:R.gold[3],w:"#fffbe0",y:R.gold[4]}),tail=poly([[52,54],[58,46],[66,37],[71,38],[69,47],
[66,53],[70,61],[70,67],[64,66],[57,61],[52,59]]);obj(d,(x,y)=>tail(x+.5,y+.5),(x,y)=>{let q=Math.abs((y-54)/(x-46));return tail(x+.5,y+.5-E)?((q*10|0)%2?2:3)+(y<50?1:0):5},R.berry);
let fin=poly([[24,40],[31,29],[42,31],[50,42],[47,46],[26,44]]);obj(d,(x,y)=>fin(x+.5,y+.5),(x,y)=>fin(x+.5,y+.5-E)?(x+(y>>2))%5===0?1:x<34?4:3:5,R.berry);let on=(x,y)=>{let u=(x-31)/
25,r=u<-1||u>1?0:16*Math.pow(1-Math.abs(u)**(u<0?2.3:1.9),.55);return Math.abs(y-cy)<=r-.2};obj(d,on,(x,y)=>{let v=(y-cy)/16,t=v<-.62?4:v<-.1?3.4:v<.45?2.6:1.4,hx=16+Math.sqrt(Math.
max(0,1-((y-cy)/17)**2))*5;if(x<hx)return R.cream[cl(Math.round(t+(x<10?0:.4)),1,5)];if(x<hx+1.2)return S2[0];let p=6.2,row=Math.floor((x-hx+62)/p),yy=((y-cy+90+row%2*3.7)%7.4+7.4)%
7.4,f=(x-hx+62)%p,g=f-(p-1.5)+Math.pow(Math.abs(yy-3.7)/3.7,2)*3;return g>0&&g<1.5?S2[cl(Math.round(t-1.4),0,5)]:g>-1.5&&g<=0&&yy<4?S2[cl(Math.round(t+1.1),1,5)]:t},S2);for(let x=12;x<
46;x+=1)on(x,cy-14+Math.abs(x-29)*.12)&&x%7>2&&x>20&&put(d,x,Math.round(cy-13+((x-29)/15)**2*4),S2[5]);obj(d,poly([[29,57],[39,54],[43,58],[41,64],[33,63]]),(x,y)=>y<57?4:(x+y)%4===
0?1:3,R.berry),spot(d,14,51,[".kkk.","kwwwk","kwiik","kwiik",".kkk."],{k:"#5d6485",w:"#ffffff",i:INK});for(let[i,j]of[[6,59],[7.5,60.5],[9,60.5],[10.5,59]])put(d,i,j,R.salmon[0]);put(
d,17,58.5,R.pink[2]),put(d,18.5,58.5,R.pink[2]),lem(24,75),spot(d,53,70,["..kkk.......",".kpplkkkk...",".kpplllmmk..",".kkkllmmmsk.","kliimmmmmsk.","plliimmmmssk","kkmmmmmmsskk",".\
.kpkkkkpk.."],{...P(["#2b2538","#4f4862","#8e86a3","#bdb6cc","#e6e1f0","#ffffff"]),p:"#ff9fb0",i:INK});for(let[a,b]of[[62.5,71],[64,69.5],[64,68],[65.4,66.6]])put(d,a,b,"#ff9fb0");
for(let x of[21,31,41])candle(d,x,x===31?39:42,x===31?R.yuzu:R.sea,8)};C.mop=d=>{plate(d,31,PY),shadow(d,40,PY,29,9);let y=36,rx=24,ry=8,h=30,w=R.wool;wall(d,38,y,rx-1,ry,h,w,{paint:()=>1}),
lid(d,38,y,rx,ry,w,{base:1,paint:()=>1});let ear=[[27,34],[23,29],[21,22],[22,15],[26,9],[29,8],[29,13],[28,19],[30,25],[34,31]],inn=[[27,30],[24,24],[24,17],[27,11],[27,18],[29,26]];
for(let f of[0,1]){let m=l=>l.map(([a,b])=>[f?76-a:a,b]),p=poly(m(ear)),q=poly(m(inn));obj(d,(x,yy)=>p(x+.5,yy+.5),(x,yy)=>q(x+.5,yy+.5)?R.salmon[(f?76-x:x)>26?3:2]:!p(x+.5-E,yy+.5)||
!p(x+.5,yy+.5-E)?4.4:p(x+.5+E,yy+.5)?3:1.4,w)}let lock=(x,yy,l,t,b=1)=>{for(let j=0;j<=l;j++){let s=Math.round(Math.pow(j/l,2)*2.6*b),left=l-j,a=left>4?-2:left>2?-1:0,z=left>3?2:left>
1?1:0;for(let i=a-1;i<=z+1;i++){let o=i<a||i>z;o&&j<1||put(d,x+i+s,yy+j,o||j===l?w[left<6?0:1]:w[cl(Math.round(t+(i===a?.4:i===a+1?1.3:i===z?-1.1:0)-(left<3?.8:0)),1,5)])}}};[[16,15,
0],[7,15,9],[-2,15,0]].forEach(([v,l,o],r)=>round(38,y+v,rx+[-.5,.3,.3][r],ry+.5,20,o,(x,yy,a,i)=>{(a<=186||a>=354)&&lock(x,yy,l-i*5%3,turn(cl((x-38)/rx,-1,1))-(r===0?.5:0),i%3?1:-1)})),
lid(d,38,y-4,rx,ry,w,{base:4,line:0,paint:(a,b,x,yy)=>{let t=Math.atan2(b,a);return Math.sin(t*15+Math.hypot(a,b)*5)>.55?2:Math.sin(t*15+Math.hypot(a,b)*5)<-.75?5:4}}),round(38,y-5,
rx*.6,ry*.6,11,9,(x,yy)=>lock(x,yy,10,3.3,x<38?-1.6:1.6)),ball(d,38,59,8,R.cream,{ry:5.6});for(let[i,j]of[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3],[-1,-2],[0,-2],[1,-2],[0,-1],[0,0],[-1,
1],[1,1],[-2,2],[2,2],[-3,2],[3,2]])put(d,38+i,59+j,"#4a2430");for(let[x,l,b]of[[30,13,-1],[47,13,1],[34,12,-1],[43,12,1],[38,14,.5]])lock(x,43,l,3.2,b);for(let[x,yy]of[[12,70],[64,
69]])sprite(d,x-3,yy-3,[".kk.kk.","klmkmsk",".kkykk.","klmkmsk",".kk.kk."],{...P(R.pink),y:R.gold[4]});candle(d,38,31,R.green,9)};C.noodle=d=>{let cx=38,y=46,rx=29,ry=9.5,B=R.blue;
shadow(d,38,PY,0,0),lid(d,cx,y,rx,ry,R.white,{base:3,paint:(a,b)=>a*a+b*b<.86?[R.sponge,b<-.4?1:2]:null});let N=R.gold;obj(d,(x,yy)=>((x-cx)/25)**2+((yy-46)/(yy<46?19:7))**2<=1,()=>N[2],
N);let strand=pts=>{let q=[];for(let k=0;k<=90;k++){let t=k/90*(pts.length-1),i=Math.min(pts.length-2,t|0),f=t-i,g=j=>pts[cl(j,0,pts.length-1)],h=c=>{let[a,b,e,z]=[g(i-1)[c],g(i)[c],
g(i+1)[c],g(i+2)[c]];return .5*(2*b+(e-a)*f+(2*a-5*b+4*e-z)*f*f+(3*b-a-3*e+z)*f*f*f)};q.push([Math.round(h(0)),Math.round(h(1))])}for(let[a,b]of q)for(let j=-1;j<=3;j++)for(let i=-1;i<=
2;i++)get(d,a+i,b+j)&&put(d,a+i,b+j,N[1]);for(let[a,b]of q)put(d,a,b,N[5]),put(d,a+1,b,N[4]),put(d,a,b+1,N[4]),put(d,a+1,b+1,N[3]),put(d,a,b+2,N[3]),put(d,a+1,b+2,N[2])};[[[14,47],
[18,36],[28,31],[37,37],[35,47]],[[62,47],[60,38],[50,32],[41,38],[42,48]],[[20,50],[24,41],[34,36],[45,37],[52,46],[53,51]],[[17,42],[27,35],[40,29],[53,34],[59,43]],[[27,51],[29,
43],[38,40],[47,43],[46,52]],[[24,33],[31,28],[42,28],[50,34],[48,41],[40,42],[34,38],[36,33],[43,33]],[[55,50],[57,44],[52,39]],[[21,45],[20,40],[24,37]]].forEach(strand);for(let o of[
0,1])for(let t=0;t<=1;t+=.005){let x=43+t*31,yy=47-o*3-t*(22+o*2);for(let j=0;j<2;j++)put(d,x,yy+j,t>.82?R.gold[j?2:4]:R.berry[j?1:3]);put(d,x,yy+2,R.berry[0]),put(d,x,yy-1,R.berry[0])}
obj(d,(x,yy)=>((x-22)/7)**2+((yy-39)/6)**2<=1,(x,yy)=>{let e=((x-22)/4)**2+((yy-39)/3.6)**2;return e<=1?R.yuzu[e<.2&&x<22?5:x+yy<61?4:3]:x+yy>66?2:4},R.cream),spot(d,34,29,["..w.w.\
w..",".wwwwwww.","wwpppwwws",".wpwwpws.","wwpwppwws",".wwpwwws.","wwwwwwwss","..s.s.s.."],{w:R.cream[4],p:R.pink[2],s:R.cream[2]});for(let[x,yy]of[[44,40],[30,45],[39,47],[49,47],[
27,33]]){for(let[i,j]of[[0,0],[1,0],[2,1],[2,2],[1,3],[0,3],[-1,2],[-1,1]])put(d,x+i,yy+j,R.leaf[i<1?4:2]);put(d,x,yy+1,R.leaf[1]),put(d,x+1,yy+1,R.leaf[1])}let bowl=(x,yy)=>{let f=Math.
abs(x-cx)<=rx?ry*Math.sqrt(1-((x-cx)/rx)**2):-1;if(f<0||yy<y+f)return null;let v=(yy-y)/29;if(v>1.18)return null;let q=rx*Math.sqrt(Math.max(0,1-Math.pow(cl(v,0,1.18)/1.24,2.6)));return Math.
abs(x-cx)<=q?[(x-cx)/q,yy-y-f]:null};obj(d,(x,yy)=>Math.abs(x-cx)<=12-(yy<78?0:-1)&&yy>=74&&yy<=79,(x,yy)=>x<cx-5?4:x<cx+4?3:1.6,B),obj(d,(x,yy)=>!!bowl(x,yy),(x,yy)=>{let[u,v]=bowl(
x,yy),t=turn(u);if(v<1.6)return R.white[5];if(v<2.8)return R.white[2];{let an=Math.acos(cl(u,-1,1))/deg,w=8.5+Math.sin(an*Math.PI/15)*2.4;if(v>w-.9&&v<=w+.9)return R.white[cl(Math.
round(t+.6),2,4)];if(v>13.2&&v<14.8)return R.white[cl(Math.round(t),2,4)]}return u<-.55&&u>-.68&&v>14&&v<20?B[5]:t-.3},B),candle(d,47,33,R.berry,9)};C.shared=(d,n=3)=>{plate(d,31,PY),
shadow(d,40,PY,29,9),iced(d,38,50,26,8.6,17,run([[20,8,6],[40,8,3],[60,8,8],[84,9,4],[104,8,9],[126,8,5],[146,9,8],[166,8,4]],3),R.sponge,R.pink,{paint:(u,v,t)=>v>11&&v<13?[R.cream,
t]:null}),round(38,69,27,8.6,30,0,(x,y,a)=>{a<184&&ball(d,x,y,2.6,R.cream,{shine:!1})}),iced(d,38,31,17,5.8,18,run([[25,11,5],[52,10,8],[80,12,4],[106,11,9],[132,10,5],[158,11,7]],
3),R.sponge,R.cream,{}),round(38,50,18.5,6.4,20,0,(x,y,a)=>{a<184&&ball(d,x,y,2.2,R.pink,{shine:!1})}),round(38,50,22,7.3,9,10,(x,y,a)=>{a<184&&a>0&&straw(d,x,y+4)}),round(38,30,13,
4,8,20,(x,y)=>swirl(d,x,y,R.pink)),{1:[38],2:[33,43],3:[30,38,46]}[n].forEach((x,i)=>candle(d,x,i===1&&n===3?33:31,[R.sea,R.gold,R.green][i],9))};C.cup=d=>{d.s=.5;let cx=38;obj(d,(x,y)=>y>=
62&&y<78&&Math.abs(x-cx)<=12-(y-62)*.24,(x,y)=>{let q=(x-cx+(x-cx)*(y-62)*.02+30)%4,t=turn((x-cx)/12);return q<1?t-1:q<2?t+1:t},R.sea);for(let x=cx-12;x<=cx+12;x++)(x+1)%4<2&&put(d,
x,61,R.sea[4]);[[58,14,5.4],[52,11,5],[46,7.6,4.4],[41,4,3.4]].forEach(([y,rx,ry],i)=>{obj(d,(x,yy)=>{let w=(x-cx)*.14;return((x-cx)/rx)**2+((yy-y-w)/ry)**2<=1},(x,yy)=>{let u=(x-cx)/
rx,v=(yy-y-(x-cx)*.14)/ry,t=-.55*u-.75*v;return t>.62?5:t>.2?4:t>-.25?3:t>-.65?2:1},R.pink)});for(let[x,y,r]of[[29,58,R.gold],[36,54,R.sea],[44,59,R.green],[47,53,R.gold],[33,49,R.
green],[41,47,R.lilac],[38,61,R.lilac]])put(d,x,y,r[4]),put(d,x+1,y,r[3]),put(d,x+1,y+1,r[2]);straw(d,cx+6,45),candle(d,cx-1,41,R.gold,9)};var REST=20,MID=62,LEFT=MID-44,bare={},cart=foot=>{
let d=mk(78,40);d.raw=1;let G=R.gold,bar=(x,y,w,h,k=0)=>obj(d,(i,j)=>i>=x&&i<x+w&&j>=y&&j<y+h,(i,j)=>(w>h?j===y?4:j===y+h-1?1:3:i===x?4:i===x+w-1?1:3)-k,G),wheel=(x,y,k)=>{ball(d,x,
y,k?2.6:3.4,k?R.rock:R.steel,{shine:!1}),k||ball(d,x,y,1.1,G,{shine:!1})};bar(20,20,2,12,1),bar(65,20,2,12,1),wheel(21,33,1),wheel(66,33,1),obj(d,poly([[17,25],[70,25],[73,31],[14,
31]]),(x,y)=>y>29?1:3,G),bar(13,30,61,2);for(let i=0;i<3;i++)obj(d,(x,y)=>x>=20&&x<=32&&y>=27-i*2&&y<29-i*2,(x,y)=>y===27-i*2?5:2,R.white);let box=(x,y,w,h,r,b)=>{obj(d,(i,j)=>i>=x&&
i<x+w&&j>=y&&j<y+h,(i,j)=>i===x||j===y?4:i>x+w-3||j===y+h-1?1.4:3,r);for(let j=0;j<h;j++)put(d,x+(w>>1),y+j,b[4]),put(d,x+(w>>1)+1,y+j,b[2])};box(38,23,10,7,R.berry,G),box(53,24,12,
6,R.blue,R.cream),bar(13,18,2,17),bar(72,18,2,17),wheel(14,35.4),wheel(73,35.4);let top=poly([[15,3],[72,3],[77,19],[10,19]]);obj(d,(x,y)=>top(x+.5,y+.5),(x,y)=>top(x+.5,y-.5)?x>70+
(y-3)*.3?2:3.4:5,R.cream);let lace=x=>[1,2,3,3,2,1][(x-10)%6];obj(d,(x,y)=>x>=10&&x<=76&&y>=19&&y<=20+lace(x),(x,y)=>y===19?5:y===20+lace(x)?R.pink[2]:(x-10)%6===5?1:2,R.cream);for(let y=4;y<
19;y++)for(let x=12;x<76;x++)((x-45)/(foot?13:24))**2+((y-(foot?15.4:11.4))/(foot?3.4:6.6))**2<=1&&top(x+.5,y+.5)&&put(d,x,y,"#b9a5c9");return d},trolley=(foot=0,hand=[-46,14])=>{let c=bare[foot]||=
cart(foot),d=mk(c.w+LEFT,c.h),G=R.gold;d.raw=1;for(let y=0;y<c.h;y++)for(let x=0;x<c.w;x++)d.px[y*d.w+x+LEFT]=c.px[y*c.w+x];let[a,b]=[LEFT+14,29],x1=Math.max(1,Math.round(MID+hand[0])),
y1=Math.max(1,Math.round(39-hand[1])),n=Math.max(Math.abs(x1-a),Math.abs(y1-b),1),flat=Math.abs(x1-a)>Math.abs(y1-b);for(let i=0;i<=n;i++){let x=Math.round(a+(x1-a)*i/n),y=Math.round(
b+(y1-b)*i/n);dput(d,x,y,G[4]),flat?dput(d,x,y+1,G[1]):dput(d,x+1,y,G[1])}return ink(d),d},cake=(id,flame=1,years=3)=>{let d=mk(76,84,flame);return(C[id]||C.shared)(d,Math.min(3,Math.
max(1,years))),ink(d),d},wick=()=>{let d=mk(7,11,0);d.raw=1,candle(d,3,9,R.gold);for(let x=1;x<6;x++)dput(d,x,10,INK);return d},gift=()=>{let d=mk(21,21);d.raw=1;let at=(x0,x1,y0,y1)=>(x,y)=>x>=
x0&&x<=x1&&y>=y0&&y<=y1,red=(x,y,x0,x1,y1)=>x===x0?4:x>x1-3||y===y1?2:3;obj(d,at(3,17,11,19),(x,y)=>red(x,y,3,17,19),R.berry),obj(d,at(2,18,7,10),(x,y)=>y===7?4:red(x,y,2,18,10),R.
berry);for(let y=7;y<20;y++)[5,4,2].forEach((k,i)=>dput(d,9+i,y,R.gold[k]));return sprite(d,5,1,[".ggg...ggg.","gllmg.glmmg","gl..mgm..mg","gmmmmlmmddg",".ggggmgggg.","....gmg...."],
{g:R.gold[1],l:R.gold[5],m:R.gold[4],d:R.gold[2]}),ink(d),d},own=Object.keys(C);export{MID,REST,cake,gift,own,trolley,wick};
