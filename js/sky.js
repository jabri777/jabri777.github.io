/* محرك السماء: تدرّج الوقت، الشمس، القمر بحسب يوم الشهر، الغيوم والطقس. يرسم على لوحة 800×904 (منطقية 400×452). */

(function(){
var P=[['الفجر',4+52/60,'4:52'],['الشروق',6+16/60,'6:16'],['الجمعة',11+27/60,'11:27'],['العصر',14.25,'2:15'],['المغرب',16+37/60,'4:37'],['العشاء',17.95,'5:57']];
var SR=P[1][1],SS=P[4][1],DAY=SS-SR,NIGHT=24-DAY,HD=17,LAG=0,SPAN=6,BACK=1.5,HW=400,HH=452;
function $(i){return document.getElementById(i)}function m24(h){return((h%24)+24)%24}function cl(v,a,b){return Math.max(a,Math.min(b,v))}function lp(a,b,t){return a+(b-a)*t}
function mix(a,b,t){return[lp(a[0],b[0],t),lp(a[1],b[1],t),lp(a[2],b[2],t)]}function rgba(c,a){return'rgba('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+','+(a==null?1:a)+')'}
function sunE(h){h=m24(h);if(h>=SR&&h<=SS)return Math.sin(Math.PI*(h-SR)/DAY);return -Math.sin(Math.PI*m24(h-SS)/NIGHT)*0.75}
function moonE(h){return Math.sin(2*Math.PI*(m24(h)-6-LAG)/24)*0.86}
function hx(h){return[parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16)]}
var K=[[-0.75,'#020414','#050a26','#0a1238'],[-0.45,'#030720','#08103a','#121c58'],[-0.32,'#070c30','#141a56','#3a2e78'],[-0.22,'#0c1240','#2a2470','#7a3c8a'],[-0.13,'#141a54','#4a2e84','#c8507a'],[-0.06,'#1e2a6c','#7a4690','#f06e5a'],[0.0,'#2c4690','#b8689a','#ff9050'],[0.06,'#3a66b4','#e0a0a0','#ffb866'],[0.14,'#3f80cc','#a8c4e4','#ffdc9c'],[0.28,'#2f74c4','#5f9cdc','#9cc4e8'],[0.55,'#2364b8','#4a88d0','#7eb0e0'],[1.0,'#1c58a8','#3e7cc8','#6ea4dc']].map(function(k){return[k[0],toL(hx(k[1])),toL(hx(k[2])),toL(hx(k[3]))]});
function toL(c){return[Math.pow(c[0]/255,2.2),Math.pow(c[1]/255,2.2),Math.pow(c[2]/255,2.2)]}
function skyL(e){if(e<=K[0][0])return[K[0][1],K[0][2],K[0][3]];for(var i=1;i<K.length;i++)if(e<=K[i][0]){var a=K[i-1],b=K[i],t=(e-a[0])/(b[0]-a[0]);t=t*t*(3-2*t)*.6+t*.4;return[mix(a[1],b[1],t),mix(a[2],b[2],t),mix(a[3],b[3],t)]}var z=K[K.length-1];return[z[1],z[2],z[3]]}
function soft(c){var l=.3*c[0]+.59*c[1]+.11*c[2];return[lp(c[0],l,.14)*.94+.012,lp(c[1],l,.14)*.94+.013,lp(c[2],l,.14)*.94+.02]}
function skyT(h){var acc=[[0,0,0],[0,0,0],[0,0,0]],ws=0;for(var q=-4;q<=4;q++){var w=Math.exp(-q*q/6),c=skyL(sunE(h+q*.2));ws+=w;for(var a=0;a<3;a++)for(var b=0;b<3;b++)acc[a][b]+=c[a][b]*w}return acc.map(function(v){return soft([v[0]/ws,v[1]/ws,v[2]/ws])})}
function hash(x,y){var n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)}
function vn(x,y){var xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);var a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function fbm(x,y,o){var s=0,a=.5,f=1;for(var i=0;i<o;i++){s+=a*vn(x*f,y*f);f*=2.07;a*=.5}return s}
function ss(a,b,x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)}
var MARIA=[[-.25,-.45,.30],[.2,-.4,.2],[.4,-.15,.22],[.72,-.25,.1],[.6,.1,.15],[.42,.27,.1],[-.6,-.08,.34],[-.15,.36,.2],[-.5,.4,.12],[-.02,-.1,.1]],BR=[[-.1,.72,.05,1],[-.3,-.12,.04,.8],[-.6,-.1,.028,.7],[-.68,-.38,.03,.9],[.1,.05,.02,.4],[.3,.6,.03,.4]],CR=[];
(function(){var sd=21;function r(){sd=(sd*16807)%2147483647;return sd/2147483647}for(var i=0;i<46;i++){var a=r()*6.28,d=Math.sqrt(r())*.93;CR.push([Math.cos(a)*d,Math.sin(a)*d,.01+r()*r()*.032])}})();
var moonTex={};
function moonImg(day){if(moonTex[day])return moonTex[day];var N=220,c=document.createElement('canvas');c.width=c.height=N;var g=c.getContext('2d'),im=g.createImageData(N,N),d=im.data,phi=2*Math.PI*(day-1)/29.53,Lx=Math.sin(phi),Lz=-Math.cos(phi);
 for(var py=0;py<N;py++)for(var px=0;px<N;px++){var x=(px+.5)/N*2-1,y=(py+.5)/N*2-1,r2=x*x+y*y,k=(py*N+px)*4;if(r2>1){d[k+3]=0;continue}var z=Math.sqrt(1-r2);
  var alb=1;
  var ndl=x*Lx+z*Lz,lit=ndl>0?(.8+.2*Math.pow(ndl,.5)):0,term=ss(-.06,.14,ndl),I=lit*term*(.93+.07*z),es=0;
  d[k]=255;d[k+1]=252-6*(1-z);d[k+2]=238-10*(1-z);d[k+3]=255*ss(1,.93,r2)*Math.max(I,.022)}
 g.putImageData(im,0,0);return moonTex[day]=c}

function dur(h){var m=Math.round(h*60);return Math.floor(m/60)+':'+((m%60)<10?'0':'')+(m%60)}
var wisp=(function(){var W=640,H=150,c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d'),im=g.createImageData(W,H),d=im.data;for(var y=0;y<H;y++)for(var x=0;x<W;x++){var u=x/W,v=y/H,xx=Math.min(u,1-u)*2,nn=fbm(u*6+2.5*fbm(u*2.2+4,v*2+1,3),v*9+fbm(u*3,v*3,2)*1.5,5),a=ss(.5,.8,nn)*ss(0,.3,v)*ss(1,.6,v)*ss(0,.16,xx),k=(y*W+x)*4;d[k]=d[k+1]=d[k+2]=255;d[k+3]=255*a}g.putImageData(im,0,0);return c})(),wt=document.createElement('canvas');wt.width=640;wt.height=150;
var f=null,oc=document.createElement('canvas');oc.width=120;oc.height=60;var sd=4;function rnd(){sd=(sd*16807)%2147483647;return sd/2147483647}var st=[];for(var i=0;i<46;i++)st.push([rnd(),rnd(),.5+rnd(),rnd()*6.28,1+rnd()*2]);
var CS=[11,29,47].map(function(seed){var Wd=200,Hd=120,c=document.createElement('canvas'),c2=document.createElement('canvas');c.width=c2.width=Wd;c.height=c2.height=Hd;var g=c.getContext('2d'),g2=c2.getContext('2d'),im=g.createImageData(Wd,Hd),im2=g2.createImageData(Wd,Hd);
 for(var y=0;y<Hd;y++)for(var x=0;x<Wd;x++){var u=(x-Wd/2)/(Wd/2),v=(y-Hd*.56)/(Hd/2),nn=fbm(x/34+seed,y/30+seed*.7,5),n2=fbm(x/13+seed*2,y/13,3),env=1-(u*u/.78+v*v/.5),d=ss(.02,.5,env*.85+(nn-.5)*1.05+(n2-.5)*.22)*ss(.62,.2,v),k=(y*Wd+x)*4,lum=cl(.62-v*1.05+(nn-.5)*.9+(n2-.5)*.35,0,1);
  im.data[k]=im.data[k+1]=im.data[k+2]=255;im.data[k+3]=255*d;im2.data[k]=im2.data[k+1]=im2.data[k+2]=255;im2.data[k+3]=255*d*(1-lum)}
 g.putImageData(im,0,0);g2.putImageData(im2,0,0);return[c,c2]}),ct=document.createElement('canvas');ct.width=200;ct.height=120;
function cloud(x,y,sc,top,bot,al,v){var S=CS[(v||0)%3],g=ct.getContext('2d'),w=200*sc*1.12,h=120*sc*1.12;[[S[0],top,1],[S[1],bot,.95]].forEach(function(L){g.globalCompositeOperation='source-over';g.clearRect(0,0,200,120);g.drawImage(L[0],0,0);g.globalCompositeOperation='source-in';g.fillStyle=rgba(L[1]);g.fillRect(0,0,200,120);f.globalAlpha=al*L[2];f.drawImage(ct,x-w/2,y-h*.56,w,h)});f.globalAlpha=1}
function weather(wx,bx,by,e,warm,n,clock,y0,bh){if(!wx||wx=='clear')return;var tw=Math.exp(-Math.pow((e+.02)/.22,2)),top=mix(mix([255,255,255],[255,226,196],cl(warm*.9,0,1)*(1-n)),[168,182,220],n),bot=mix(mix([196,208,226],[176,124,140],cl(warm*.9,0,1)*(1-n)),[52,62,98],n);
 if(wx=='dust'){var dc=mix([206,160,98],[120,96,84],n);f.save();var g=f.createLinearGradient(0,y0,0,y0+bh);g.addColorStop(0,rgba(dc,0));g.addColorStop(.5,rgba(dc,.3));g.addColorStop(1,rgba(dc,.55));f.fillStyle=g;f.fillRect(0,y0,HW,bh);var hz=f.createRadialGradient(bx,by,8,bx,by,58);hz.addColorStop(0,rgba(mix(dc,[255,236,200],.55),.62));hz.addColorStop(1,rgba(dc,0));f.fillStyle=hz;f.fillRect(bx-80,by-80,160,160);f.filter='blur(5px)';f.fillStyle=rgba(mix(dc,[255,240,214],.35),.5);[[-30,-6,96,4],[-44,10,124,5],[-20,24,84,4]].forEach(function(q){f.beginPath();f.ellipse(bx+q[0]+q[2]/2+Math.sin(clock*.2)*4,by+q[1],q[2]/2,q[3],0,0,6.3);f.fill()});f.restore();return}
 var dark=wx=='rain';if(dark){top=mix(top,[120,130,150],.55);bot=mix(bot,[58,66,84],.7)}
 var fx1=Math.sin(clock*.22)*7,fy1=Math.sin(clock*.37+1)*1.6,fx2=Math.sin(clock*.17+2)*9,fy2=Math.sin(clock*.3)*1.4;
 if(wx=='partly'){cloud(bx+22+fx1,by+14+fy1,.42,top,bot,.96,0)}
 else if(wx=='cloudy'){cloud(bx-22+fx2,by-2+fy2,.36,mix(top,bot,.3),bot,.88,1);cloud(bx+19+fx1,by+15+fy1,.46,top,bot,.96,2)}
 else{f.save();f.lineCap='round';f.lineWidth=1.4;for(var i=0;i<9;i++){var px=bx-10+fx1+i*5.2,ph=((i*37)%26+clock*30)%26,py=by+26+ph,a=Math.sin(Math.PI*ph/26)*.85;f.strokeStyle=rgba(mix([214,230,252],[160,180,228],n),a);f.beginPath();f.moveTo(px,py);f.lineTo(px-2.2,py+6.5);f.stroke()}f.restore();cloud(bx-24+fx2,by+2+fy2,.32,mix(top,bot,.3),bot,.88,1);cloud(bx+16+fx1,by+14+fy1,.46,top,bot,.96,2)}}
window.Sky={attach:function(cv){f=cv?cv.getContext('2d'):null},set:function(sr,ss){SR=sr;SS=ss;DAY=SS-SR;NIGHT=24-DAY},draw:function(h,clock,day,wx){if(!f)return null;return R(h,clock,day,wx)},sunE:function(h){return sunE(h)}};
function R(hours,clock,day,wx){HD=day||17;LAG=((HD-1)/29.53)*24;
 var now=m24(hours),e=sunE(now),warm=cl(1-e/.35,0,1),n=cl((-e-.05)/.25,0,1),t0=now-BACK,y0=HH*.56,bh=HH-y0,o=oc.getContext('2d'),id=o.createImageData(120,60),d=id.data,x,y;
 for(x=0;x<120;x++){var c=skyT(t0+SPAN*(1-x/119));for(y=0;y<60;y++){var v=y/59,a=Math.min(.9,Math.pow(v,1.35)*1.15),w0=(1-v)*(1-v),w1=2*v*(1-v),w2=v*v,k=(y*120+x)*4;d[k]=255*Math.pow(c[0][0]*w0+c[1][0]*w1+c[2][0]*w2,1/2.2);d[k+1]=255*Math.pow(c[0][1]*w0+c[1][1]*w1+c[2][1]*w2,1/2.2);d[k+2]=255*Math.pow(c[0][2]*w0+c[1][2]*w1+c[2][2]*w2,1/2.2);d[k+3]=255*a}}
 o.putImageData(id,0,0);f.setTransform(2,0,0,2,0,0);f.clearRect(0,0,HW,HH);f.imageSmoothingQuality='high';f.drawImage(oc,0,y0,HW,bh);
 if(n>0){st.forEach(function(s){var yy=y0+bh*(.35+.6*s[1]);f.globalAlpha=n*.8*(.4+.6*Math.abs(Math.sin(clock*s[4]+s[3])))*ss(.3,.8,(yy-y0)/bh);f.fillStyle='#fff';f.beginPath();f.arc(s[0]*HW,yy,s[2]*.8,0,6.3);f.fill()});f.globalAlpha=1}
 var tw=Math.exp(-Math.pow((e+.02)/.2,2)),wc=mix(mix([255,255,255],[255,196,150],cl(tw*1.2,0,1)),[150,168,220],n),wg=wt.getContext('2d');wg.globalCompositeOperation='source-over';wg.clearRect(0,0,640,150);wg.drawImage(wisp,0,0);wg.globalCompositeOperation='source-in';wg.fillStyle=rgba(wc);wg.fillRect(0,0,640,150);
 f.save();f.beginPath();f.rect(0,y0,HW,bh);f.clip();f.globalAlpha=lp(.5,.2,n)+.2*tw;var dx=(clock*3)%560;[0,1].forEach(function(q){f.drawImage(wt,-80-dx+q*560,y0+bh*.12,640,bh*.62)});f.globalAlpha=(lp(.5,.2,n)+.2*tw)*.6;var dx2=(clock*1.6+200)%560;[0,1].forEach(function(q){f.drawImage(wt,-60-dx2+q*560,y0+bh*.42,640,bh*.5)});f.restore();
 var BY=null;var bx=76,sc=mix([255,236,150],[255,140,64],warm);f.save();f.beginPath();f.rect(0,y0-40,HW,bh+40);f.clip();
 if(e>-.1){var r=23+7*warm,sy=HH-34+r*.55-cl(e,0,1)*100-(e<0?e*160:0),vis=cl((e+.1)/.1,0,1);f.globalCompositeOperation='screen';var g1=f.createRadialGradient(bx,sy,0,bx,sy,r*7);g1.addColorStop(0,rgba(sc,.75*vis));g1.addColorStop(.3,rgba(sc,.26*vis));g1.addColorStop(1,rgba(sc,0));f.fillStyle=g1;f.fillRect(0,y0-40,HW,bh+40);f.globalCompositeOperation='source-over';
  var g2=f.createRadialGradient(bx,sy,r*.6,bx,sy,r*2.6);g2.addColorStop(0,rgba([255,250,228],.95*vis));g2.addColorStop(.3,rgba(sc,.55*vis));g2.addColorStop(1,rgba(sc,0));f.fillStyle=g2;f.beginPath();f.arc(bx,sy,r*2.6,0,6.3);f.fill();
  var g3=f.createRadialGradient(bx-r*.25,sy-r*.25,0,bx,sy,r);g3.addColorStop(0,'#fffef6');g3.addColorStop(.65,rgba(mix([255,244,198],[255,188,112],warm)));g3.addColorStop(1,rgba(mix([255,222,130],[255,128,60],warm)));f.globalAlpha=vis;f.fillStyle=g3;f.beginPath();f.arc(bx,sy,r,0,6.3);f.fill();f.globalAlpha=1;BY=sy}
 else{var me=moonE(now),mo=cl(me/.12,0,1);if(mo>0){var mr=28,my=HH-34+mr*.4-me*112,k2=(1-Math.cos(2*Math.PI*(HD-1)/29.53))/2,wax=(HD-1)<14.77;f.globalCompositeOperation='screen';var hcx=bx+(wax?1:-1)*mr*.5*(1-k2),g4=f.createRadialGradient(hcx,my,mr*.3,hcx,my,mr*(3+3.5*k2));g4.addColorStop(0,'rgba(206,220,255,'+((.3+.4*k2)*mo*n)+')');g4.addColorStop(.3,'rgba(196,212,255,'+((.1+.16*k2)*mo*n)+')');g4.addColorStop(1,'rgba(196,212,255,0)');f.fillStyle=g4;f.fillRect(0,y0-40,HW,bh+40);var g5=f.createRadialGradient(hcx,my,mr*.5,hcx,my,mr*(1.3+1.1*k2));g5.addColorStop(0,'rgba(255,250,235,'+(.55*mo*n*(.4+.6*k2))+')');g5.addColorStop(1,'rgba(255,250,235,0)');f.fillStyle=g5;f.fillRect(0,y0-40,HW,bh+40);f.globalCompositeOperation='source-over';
   f.globalAlpha=mo*cl(.25+n,0,1);f.save();f.translate(bx,my);f.rotate(wax?.38:-.38);f.drawImage(moonImg(HD),-mr,-mr,mr*2,mr*2);f.restore();f.globalAlpha=1;BY=my}}
 if(wx&&(BY!=null||wx!='partly'))weather(wx,bx,BY==null?HH-70:BY,e,warm,n,clock,y0,bh);
 f.restore();
 return{n:n,warm:warm,e:e}}
})();
