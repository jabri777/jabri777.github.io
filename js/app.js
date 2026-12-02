/* ولذكر الله أكبر - single-page app. Works offline; internet only for radio, nearest mosque and Quran recitation downloads. */
(()=>{var M=(t,h)=>()=>{try{return h||t((h={exports:{}}).exports,h),h.exports}catch(a){throw h=0,a}};var Z=M((g0,I)=>{var R=D();I.exports=P;function P(t){this.x=t.x,this.y=t.y,this.z=t.z}P.prototype.toGeodetic=function(t){var h=this.z<0?-t.b:t.b,a=this.x,i=this.y,e=this.z,n=Math.sqrt(a*a+i*i),r=(h*e-(t.a*t.a-h*h))/(t.a*n),d=(h*e+(t.a*t.a-h*h))/(t.a*n),s=4/3*(r*d+1),l=2*(r*r+d*d),f=s*s*s+l*l,o;f>0?o=Math.pow(Math.sqrt(f)-l,1/3)-Math.pow(Math.sqrt(f)+l,1/3):o=2*Math.sqrt(-s)*Math.cos(Math.acos(l/(s*Math.sqrt(-s)))/3),o*o<Math.abs(s)&&(o=-(o*o*o+2*l)/3*s);var c=(Math.sqrt(r*r+o)+r)/2,v=Math.sqrt(c*c+(d-o*c)/(2*c-r))-c,_=Math.atan(t.a*(1-v*v)/(2*h*v)),u=Math.atan2(i,a);u<0&&(u+=2*Math.PI);var p=(n-t.a*v)*Math.cos(_)+(e-h)*Math.sin(_),m=u*Math.PI/180;return m>180&&(m-=360),new R({lambda:m,phi:_*Math.PI/180,height_above_ellipsoid:p,ellipsoid:t})}});var S=M((M0,C)=>{C.exports=X;function X(t,h){var a=Math.sin(Math.PI/180*t.phig),i;h<=16||1-Math.abs(a)<1e-10?i=$(a,h):i=t0(a,h),this.pcup=i.pcup,this.dpcup=i.dpcup}function $(t,h){var a,i,e,n,r,d,s,l,f=[1],o=[1],c=[0];for(i=Math.sqrt((1-t)*(1+t)),l=(h+1)*(h+2)/2,e=1;e<=h;e++)for(n=0;n<=e;n++)r=e*(e+1)/2+n,e==n?(d=(e-1)*e/2+n-1,o[r]=i*o[d],c[r]=i*c[d]+t*o[d]):e==1&&n==0?(d=(e-1)*e/2+n,o[r]=t*o[d],c[r]=t*c[d]-i*o[d]):e>1&&e!=n&&(d=(e-2)*(e-1)/2+n,s=(e-1)*e/2+n,n>e-2?(o[r]=t*o[s],c[r]=t*c[s]-i*o[s]):(a=((e-1)*(e-1)-n*n)/((2*e-1)*(2*e-3)),o[r]=t*o[s]-a*o[d],c[r]=t*c[s]-i*o[s]-a*c[d]));for(e=1;e<=h;e++)for(r=e*(e+1)/2,d=(e-1)*e/2,f[r]=f[d]*(2*e-1)/e,n=1;n<=e;n++)r=e*(e+1)/2+n,d=e*(e+1)/2+n-1,f[r]=f[d]*Math.sqrt((e-n+1)*(n==1?2:1)/(e+n));for(e=1;e<=h;e++)for(n=0;n<=e;n++)r=e*(e+1)/2+n,o[r]*=f[r],c[r]*=-f[r];return{pcup:o,dpcup:c}}function t0(t,h){if(Math.abs(t)==1)throw new Error("Error in PcupHigh: derivative cannot be calculated at poles");var a,i,e,n=(h+1)*(h+2)/2,r=[],d=[],s=[],l=1e-280;for(a=0;a<=2*h+1;++a)s[a]=Math.sqrt(a);for(e=2,a=0;a<=h;a++){for(e++,r[e]=(2*a-1)/a,d[e]=(a-1)/a,i=1;i<=a-2;i++)e++,r[e]=(2*a-1)/s[a+i]/s[a-i],d[e]=s[a-i-1]*s[a+i-1]/s[a+i]/s[a-i];e+=2}var f=Math.sqrt((1-t)*(1+t)),o,c=t,v=1,_=[1,c],u=[0,f];if(h==0)throw new Error("Error in PcupHigh: n_max must be greater than 0");for(e=1,a=2;a<=h;a++)e=e+a,o=r[e]*t*c-d[e]*v,_[e]=o,u[e]=a*(c-t*o)/f,v=c,c=o;for(var p=s[2]*l,m=1/l,g=0,i=1;i<=h-1;++i)for(m*=f,g=g+i+1,p=p*s[2*i+1]/s[2*i],_[g]=p*m/s[2*i+1],u[g]=-(i*t*_[g]/f),v=p/s[2*i+1],e=g+i+1,c=t*s[2*i+1]*v,_[e]=c*m,u[e]=(v*m*s[2*i+1]-t*(i+1)*_[e])/f,a=i+2;a<=h;++a)e=e+a,o=t*r[e]*c-d[e]*v,_[e]=o*m,u[e]=(s[a+i]*s[a-i]*c*m-a*t*_[e])/f,v=c,c=o;return m=m*f,g=g+i+1,p=p/s[2*h],_[g]=p*m,u[g]=-h*t*_[g]/f,{pcup:_,dpcup:u}}});var G=M((p0,E)=>{var e0=Z(),a0=S();E.exports=z;function z(t){this.lambda=t.lambda,this.phig=t.phig,this.r=t.r}z.prototype.toCartesian=function(){var t=this.phig*Math.PI/180,h=this.lambda*Math.PI/180;return new e0({x:this.r*Math.cos(t)*Math.cos(h),y:this.r*Math.cos(t)*Math.sin(h),z:this.r*Math.sin(t)})};z.prototype.toGeodetic=function(t){return this.toCartesian().toGeodetic(t)};z.prototype.getHarmonicVariables=function(t,h){var a,i,e=Math.cos(Math.PI/180*this.lambda),n=Math.sin(Math.PI/180*this.lambda),r=[1,e],d=[0,n],s=[t.re/this.r*(t.re/this.r)];for(i=1;i<=h;i++)s[i]=s[i-1]*(t.re/this.r);for(a=2;a<=h;a++)r[a]=r[a-1]*e-d[a-1]*n,d[a]=r[a-1]*n+d[a-1]*e;return{relative_radius_power:s,cos_mlambda:r,sin_mlambda:d}};z.prototype.getLegendreFunction=function(t){return new a0(this,t)}});var F=M((b0,V)=>{V.exports=r0;function r0(t){t=t||{a:6378.137,b:6356.7523142,fla:1/298.257223563,re:6371.2},this.a=t.a,this.b=t.b,this.fla=t.fla,this.re=t.re,this.eps=Math.sqrt(1-this.b*this.b/(this.a*this.a)),this.epssq=this.eps*this.eps}});var D=M((y0,H)=>{var i0=G(),h0=F();H.exports=q;function q(t){this.options=t,this.lambda=t.lambda||t.lon,this.phi=t.phi||t.lat,this.height_above_ellipsoid=t.height_above_ellipsoid||0,this.ellipsoid=t.ellipsoid||new h0}q.prototype.toSpherical=function(){var t=this.ellipsoid,h=Math.cos(this.phi*Math.PI/180),a=Math.sin(this.phi*Math.PI/180),i=t.a/Math.sqrt(1-t.epssq*a*a),e=(i+this.height_above_ellipsoid)*h,n=(i*(1-t.epssq)+this.height_above_ellipsoid)*a,r=Math.sqrt(e*e+n*n);return new i0({r,phig:180/Math.PI*Math.asin(n/r),lambda:this.lambda})};q.prototype.clone=function(){return new q(this.options)}});var O=M((w0,L)=>{L.exports=b;function b(t){this.x=t.x,this.y=t.y,this.z=t.z,this.h=t.h,this.f=t.f,this.incl=t.incl,this.decl=t.decl,this.gv=t.gv,this.xdot=t.xdot,this.ydot=t.ydot,this.zdot=t.zdot,this.hdot=t.hdot,this.fdot=t.fdot,this.incldot=t.incldot,this.decldot=t.decldot,this.gvdot=t.gvdot}b.prototype.clone=function(){return new b(this)};b.prototype.scale=function(t){return new b({x:this.x*t,y:this.y*t,z:this.z*t,h:this.h*t,f:this.f*t,incl:this.incl*t,decl:this.decl*t,gv:this.gv*t,xdot:this.xdot*t,ydot:this.ydot*t,zdot:this.zdot*t,hdot:this.hdot*t,fdot:this.fdot*t,incldot:this.incldot*t,decldot:this.decldot*t,gvdot:this.gvdot*t})};b.prototype.subtract=function(t){return new b({x:this.x-t.x,y:this.y-t.y,z:this.z-t.z,h:this.h-t.h,f:this.f-t.f,incl:this.incl-t.incl,decl:this.decl-t.decl,gv:this.gv-t.gv,xdot:this.xdot-t.xdot,ydot:this.ydot-t.ydot,zdot:this.zdot-t.zdot,hdot:this.hdot-t.hdot,fdot:this.fdot-t.fdot,incldot:this.incldot-t.incldot,decldot:this.decldot-t.decldot,gvdot:this.gvdot-t.gvdot})};b.fromGeoMagneticVector=function(t){var h=t.bx,a=t.by,i=t.bz,e=Math.sqrt(h*h+a*a);return new b({x:h,y:a,z:i,h:e,f:Math.sqrt(e*e+i*i),decl:180/Math.PI*Math.atan2(a,h),incl:180/Math.PI*Math.atan2(i,e)})};b.fromSecularVariationVector=function(t){var h=t.bx,a=t.by,i=t.bz;return new b({xdot:h,ydot:a,zdot:i,hdot:(this.x*h+this.y*a)/this.h,fdot:(this.x*h+this.y*a+this.z*i)/this.f,decldot:180/Math.PI*(this.x*this.ydot-this.y*this.xdot)/(this.h*this.h),incldot:180/Math.PI*(this.h*this.zdot-this.z*this.hdot)/(this.f*this.f),gvdot:this.decldot})}});var W=M((z0,k)=>{k.exports=T;function T(t){this.bx=t.bx,this.by=t.by,this.bz=t.bz}T.prototype.rotate=function(t,h){var a=Math.PI/180*(t.phig-h.phi);return new T({bz:this.bx*Math.sin(a)+this.bz*Math.cos(a),bx:this.bx*Math.cos(a)-this.bz*Math.sin(a),by:this.by})}});var U=M((x0,B)=>{var s0=D(),o0=O(),n0=W();B.exports=x;function x(t){this.epoch=t.epoch,this.start_date=new Date(t.start_date),this.end_date=new Date(t.end_date),this.name=t.name||"",this.main_field_coeff_g=t.main_field_coeff_g||[0],this.main_field_coeff_h=t.main_field_coeff_h||[0],this.secular_var_coeff_g=t.secular_var_coeff_g||[0],this.secular_var_coeff_h=t.secular_var_coeff_h||[0],this.n_max=t.n_max||0,this.n_max_sec_var=t.n_max_sec_var||0,this.num_terms=this.n_max*(this.n_max+1)/2+this.n_max}x.prototype.getTimedModel=function(t,h=!1){var a=t.getUTCFullYear(),i=(t.valueOf()-Date.UTC(a))/(1e3*3600*24*365),e=a+i,n=e-this.epoch;if(t<this.start_date||t>this.end_date)if(h)console.error("Model is only valid from "+this.start_date.toDateString()+" to "+this.end_date.toDateString());else throw new Error("Model is only valid from "+this.start_date.toDateString()+" to "+this.end_date.toDateString());for(var r=new x({epoch:this.epoch,n_max:this.n_max,n_max_sec_var:this.n_max_sec_var,name:this.name,start_date:this.start_date,end_date:this.end_date}),d=r.n_max_sec_var,s=d*(d+1)/2+d,l=1;l<=this.n_max;l++)for(var f=0;f<=l;f++){var o=l*(l+1)/2+f,c=this.main_field_coeff_h[o],v=this.main_field_coeff_g[o],_=this.secular_var_coeff_h[o],u=this.secular_var_coeff_g[o];o<=s?(r.main_field_coeff_h[o]=c+n*_,r.main_field_coeff_g[o]=v+n*u,r.secular_var_coeff_h[o]=_,r.secular_var_coeff_g[o]=u):(r.main_field_coeff_h[o]=c,r.main_field_coeff_g[o]=v)}return r};x.prototype.getSummation=function(t,h,a){var i=0,e=0,n=0,r,d,s,l,f=h.relative_radius_power,o=h.cos_mlambda,c=h.sin_mlambda,v=this.main_field_coeff_g,_=this.main_field_coeff_h;for(r=1;r<=this.n_max;r++)for(d=0;d<=r;d++)s=r*(r+1)/2+d,n-=f[r]*(v[s]*o[d]+_[s]*c[d])*(r+1)*t.pcup[s],e+=f[r]*(v[s]*c[d]-_[s]*o[d])*d*t.pcup[s],i-=f[r]*(v[s]*o[d]+_[s]*c[d])*t.dpcup[s];var u=Math.cos(Math.PI/180*a.phig);if(Math.abs(u)>1e-10)e=e/u;else{e=0;var p=1,m,g,w=[1],Q=Math.sin(Math.PI/180*a.phig);for(r=1;r<=this.n_max;r++)s=r*(r+1)/2+1,m=p*(2*r-1)/r,g=m*Math.sqrt(2*r/(r+1)),p=m,r==1?w[r]=w[r-1]:(l=((r-1)*(r-1)-1)/((2*r-1)*(2*r-3)),w[r]=Q*w[r-1]-l*w[r-2]),e+=f[r]*(v[s]*c[1]-_[s]*o[1])*w[r]*g}return new n0({bx:i,by:e,bz:n})};x.prototype.point=function(t){var h=t.length>2&&typeof t[2]=="number"?t[2]:0,a=new s0({lat:t[0],lon:t[1],height_above_ellipsoid:h}),i=a.toSpherical(),e=i.getLegendreFunction(this.n_max),n=i.getHarmonicVariables(a.ellipsoid,this.n_max),r=this.getSummation(e,n,i),d=r.rotate(i,a);return o0.fromGeoMagneticVector(d)}});var Y=M((q0,d0)=>{d0.exports={main_field_coeff_g:[0,-29351.8,-1410.8,-2556.6,2951.1,1649.3,1361,-2404.1,1243.8,453.6,895,799.5,55.7,-281.1,12.1,-233.2,368.9,187.2,-138.7,-142,20.9,64.4,63.8,76.9,-115.7,-40.9,14.9,-60.7,79.5,-77,-8.8,59.3,15.8,2.5,-11.1,14.2,23.2,10.8,-17.5,2,-21.7,16.9,15,-16.8,.9,4.6,7.8,3,-.2,-2.5,-13.1,2.4,8.6,-8.7,-12.9,-1.3,-6.4,.2,2,-1,-.6,-.9,1.5,.9,-2.7,-3.9,2.9,-1.5,-2.5,2.4,-.6,-.1,-.6,-.1,1.1,-1,-.2,2.6,-2,-.2,.3,1.2,-1.3,.6,.6,.5,-.1,-.4,-.2,-1.3,-.7],main_field_coeff_h:[0,0,4545.4,0,-3133.6,-815.1,0,-56.6,237.5,-549.5,0,278.6,-133.9,212,-375.6,0,45.4,220.2,-122.9,43,106.1,0,-18.4,16.8,48.8,-59.8,10.9,72.7,0,-48.9,-14.4,-1,23.4,-7.4,-25.1,-2.3,0,7.1,-12.6,11.4,-9.7,12.7,.7,-5.2,3.9,0,-24.8,12.2,8.3,-3.3,-5.2,7.2,-.6,.8,10,0,3.3,0,2.4,5.3,-9.1,.4,-4.2,-3.8,.9,-9.1,0,0,2.9,-.6,.2,.5,-.3,-1.2,-1.7,-2.9,-1.8,-2.3,0,-1.3,.7,1,-1.4,0,.6,-.1,.8,.1,-1,.1,.2],secular_var_coeff_g:[0,12,9.7,-11.6,-5.2,-8,-1.3,-4.2,.4,-15.6,-1.6,-2.4,-6,5.6,-7,.6,1.4,0,.6,2.2,.9,-.2,-.4,.9,1.2,-.9,.3,.9,0,-.1,-.1,.5,-.1,-.8,-.8,.8,-.1,.2,0,.5,-.1,.3,.2,0,.2,0,-.1,.1,.3,-.3,0,.3,-.1,.1,-.1,.1,0,.1,.1,0,-.3,0,-.1,-.1,0,0,0,0,0,0,0,-.1,0,0,-.1,-.1,-.1,-.1,0,0,0,0,0,0,.1,0,0,0,-.1,0,-.1],secular_var_coeff_h:[0,0,-21.5,0,-27.7,-12.1,0,4,-.3,-4.1,0,-1.1,4.1,1.6,-4.4,0,-.5,2.2,.4,1.7,1.9,0,.3,-1.6,-.4,.9,.7,.9,0,.6,.5,-.8,0,-1,.6,-.2,0,-.2,.5,-.4,.4,-.5,-.6,.3,.2,0,-.3,.3,-.3,.3,.2,-.1,-.2,.4,.1,0,0,0,-.2,.1,-.1,.1,0,-.1,.2,0,0,0,.1,0,.1,0,0,.1,0,0,0,0,0,0,0,-.1,.1,0,0,0,0,0,0,0,-.1],n_max:12,n_max_sec_var:12,epoch:2025,name:"WMM-2025",start_date:"2024-11-13T03:00:00.000Z",end_date:"2029-11-13T03:00:00.000Z"}});var j=M((D0,c0)=>{c0.exports={main_field_coeff_g:[0,-29404.5,-1450.7,-2500,2982,1676.8,1363.9,-2381,1236.2,525.7,903.1,809.4,86.2,-309.4,47.9,-234.4,363.1,187.8,-140.7,-151.2,13.7,65.9,65.6,73,-121.5,-36.2,13.5,-64.7,80.6,-76.8,-8.3,56.5,15.8,6.4,-7.2,9.8,23.6,9.8,-17.5,-.4,-21.1,15.3,13.7,-16.5,-.3,5,8.2,2.9,-1.4,-1.1,-13.3,1.1,8.9,-9.3,-11.9,-1.9,-6.2,-.1,1.7,-.9,.6,-.9,1.9,1.4,-2.4,-3.9,3,-1.4,-2.5,2.4,-.9,.3,-.7,-.1,1.4,-.6,.2,3.1,-2,-.1,.5,1.3,-1.2,.7,.3,.5,-.2,-.5,.1,-1.1,-.3],main_field_coeff_h:[0,0,4652.9,0,-2991.6,-734.8,0,-82.2,241.8,-542.9,0,282,-158.4,199.8,-350.1,0,47.7,208.4,-121.3,32.2,99.1,0,-19.1,25,52.7,-64.4,9,68.1,0,-51.4,-16.8,2.3,23.5,-2.2,-27.2,-1.9,0,8.4,-15.3,12.8,-11.8,14.9,3.6,-6.9,2.8,0,-23.3,11.1,9.8,-5.1,-6.2,7.8,.4,-1.5,9.7,0,3.4,-.2,3.5,4.8,-8.6,-.1,-4.2,-3.4,-.1,-8.8,0,0,2.6,-.5,-.4,.6,-.2,-1.7,-1.6,-3,-2,-2.6,0,-1.2,.5,1.3,-1.8,.1,.7,-.1,.6,.2,-.9,0,.5],secular_var_coeff_g:[0,6.7,7.7,-11.5,-7.1,-2.2,2.8,-6.2,3.4,-12.2,-1.1,-1.6,-6,5.4,-5.5,-.3,.6,-.7,.1,1.2,1,-.6,-.4,.5,1.4,-1.4,0,.8,-.1,-.3,-.1,.7,.2,-.5,-.8,1,-.1,.1,-.1,.5,-.1,.4,.5,0,.4,-.1,-.2,0,.4,-.3,0,.3,0,0,-.4,0,0,0,.2,-.1,-.2,0,-.1,-.2,-.1,0,0,-.1,0,0,0,-.1,0,0,-.1,-.1,-.1,-.1,0,0,0,0,0,0,0,0,0,0,0,0,-.1],secular_var_coeff_h:[0,0,-25.1,0,-30.2,-23.9,0,5.7,-1,1.1,0,.2,6.9,3.7,-5.6,0,.1,2.5,-.9,3,.5,0,.1,-1.8,-1.4,.9,.1,1,0,.5,.6,-.7,-.2,-1.2,.2,.3,0,-.3,.7,-.2,.5,-.3,-.5,.4,.1,0,-.3,.2,-.4,.4,.1,0,-.2,.5,.2,0,0,.1,-.3,.1,-.2,.1,0,-.1,.2,0,0,0,.1,0,.2,0,0,.1,0,-.1,0,0,0,0,0,-.1,.1,0,0,0,.1,0,0,0,-.1],n_max:12,n_max_sec_var:12,epoch:2020,name:"WMM-2020",start_date:"2019-12-10T08:00:00.000Z",end_date:"2024-12-10T08:00:00.000Z"}});var A=M((T0,f0)=>{f0.exports={main_field_coeff_g:[0,-29438.2,-1493.5,-2444.5,3014.7,1679,1351.8,-2351.6,1223.6,582.3,907.5,814.8,117.8,-335.6,69.7,-232.9,360.1,191.7,-141.3,-157.2,7.7,69.4,67.7,72.3,-129.1,-28.4,13.6,-70.3,81.7,-75.9,-7.1,52.2,15,9.1,-3,5.9,24.2,8.9,-16.9,-3.1,-20.7,13.3,11.6,-16.3,-2.1,5.5,8.8,3,-3.2,.6,-13.2,-.1,8.7,-9.1,-10.4,-2,-6.1,.2,.6,-.5,1.8,-.7,2.2,2.4,-1.8,-3.6,3,-1.4,-2.3,2.1,-.8,.6,-.7,.1,1.7,-.2,.4,3.5,-2,-.1,.5,1.2,-.9,.9,.1,.6,-.4,-.5,.2,-.9,0],main_field_coeff_h:[0,0,4796.3,0,-2842.4,-638.8,0,-113.7,246.5,-537.4,0,283.3,-188.6,180.7,-330,0,46.9,196.5,-119.9,16,100.6,0,-20.1,32.8,59.1,-67.1,8.1,61.9,0,-54.3,-19.5,6,24.5,3.5,-27.7,-2.9,0,10.1,-18.3,13.3,-14.5,16.2,6,-9.2,2.4,0,-21.8,10.7,11.8,-6.8,-6.9,7.9,1,-3.9,8.5,0,3.3,-.4,4.6,4.4,-7.9,-.6,-4.2,-2.9,-1.1,-8.8,0,0,2.1,-.6,-1.1,.7,-.2,-2.1,-1.5,-2.6,-2,-2.3,0,-1,.3,1.8,-2.2,.3,.7,-.1,.3,.2,-.9,-.2,.8],secular_var_coeff_g:[0,7,9,-11,-6.2,.3,2.4,-5.7,2,-11,-.8,-.9,-6.5,5.2,-4,-.3,.6,-.8,.1,1.2,1.4,-.8,-.5,-.1,1.6,-1.6,0,1.2,-.3,-.2,-.3,.9,.1,-.6,-.9,.7,-.1,.2,-.2,.5,-.1,.4,.4,-.1,.4,-.1,-.1,0,.4,-.4,0,.3,0,0,-.3,0,0,-.1,.2,-.1,-.2,0,-.1,-.2,-.1,0,0,0,0,0,0,-.1,0,0,0,-.1,0,-.1,0,0,0,0,-.1,0,0,0,0,0,0,0,-.1],secular_var_coeff_h:[0,0,-30.2,0,-29.6,-17.3,0,6.5,-.8,-2,0,-.4,5.8,3.8,-3.5,0,.2,2.3,0,3.3,-.6,0,.3,-1.5,-1.2,.4,.2,1.3,0,.6,.5,-.8,-.2,-1.1,.1,.2,0,-.4,.6,-.1,.6,-.2,-.5,.5,.1,0,-.3,.1,-.4,.3,.1,0,-.1,.5,.2,0,0,.1,-.2,.1,-.1,.1,0,-.1,.2,0,0,0,.1,0,.1,0,0,.1,0,-.1,0,-.1,0,0,0,-.1,.1,0,0,0,0,0,0,0,-.1],n_max:12,n_max_sec_var:12,epoch:2015,name:"WMM-2015v2",start_date:"2018-09-18T06:00:00.000Z",end_date:"2023-09-18T06:00:00.000Z"}});var J=M((P0,_0)=>{_0.exports={main_field_coeff_g:[0,-29438.5,-1501.1,-2445.3,3012.5,1676.6,1351.1,-2352.3,1225.6,581.9,907.2,813.7,120.3,-335,70.3,-232.6,360.1,192.4,-141,-157.4,4.3,69.5,67.4,72.8,-129.8,-29,13.2,-70.9,81.6,-76.1,-6.8,51.9,15,9.3,-2.8,6.7,24,8.6,-16.9,-3.2,-20.6,13.3,11.7,-16,-2,5.4,8.8,3.1,-3.1,.6,-13.3,-.1,8.7,-9.1,-10.5,-1.9,-6.5,.2,.6,-.6,1.7,-.7,2.1,2.3,-1.8,-3.6,3.1,-1.5,-2.3,2.1,-.9,.6,-.7,.2,1.7,-.2,.4,3.5,-2,-.3,.4,1.3,-.9,.9,.1,.5,-.4,-.4,.2,-.9,0],main_field_coeff_h:[0,0,4796.2,0,-2845.6,-642,0,-115.3,245,-538.3,0,283.4,-188.6,180.9,-329.5,0,47.4,196.9,-119.4,16.1,100.1,0,-20.7,33.2,58.8,-66.5,7.3,62.5,0,-54.1,-19.4,5.6,24.4,3.3,-27.5,-2.3,0,10.2,-18.1,13.2,-14.6,16.2,5.7,-9.1,2.2,0,-21.6,10.8,11.7,-6.8,-6.9,7.8,1,-3.9,8.5,0,3.3,-.3,4.6,4.4,-7.9,-.6,-4.1,-2.8,-1.1,-8.7,0,-.1,2.1,-.7,-1.1,.7,-.2,-2.1,-1.5,-2.5,-2,-2.3,0,-1,.5,1.8,-2.2,.3,.7,-.1,.3,.2,-.9,-.2,.7],secular_var_coeff_g:[0,10.7,17.9,-8.6,-3.3,2.4,3.1,-6.2,-.4,-10.4,-.4,.8,-9.2,4,-4.2,-.2,.1,-1.4,0,1.3,3.8,-.5,-.2,-.6,2.4,-1.1,.3,1.5,.2,-.2,-.4,1.3,.2,-.4,-.9,.3,0,.1,-.5,.5,-.2,.4,.2,-.4,.3,0,-.1,-.1,.4,-.5,-.2,.1,0,-.2,-.1,0,0,-.1,.3,-.1,-.1,-.1,0,-.2,-.1,-.2,0,0,-.1,.1,0,0,0,0,0,0,-.1,-.1,.1,0,0,.1,-.1,0,.1,0,0,0,0,0,0],secular_var_coeff_h:[0,0,-26.8,0,-27.1,-13.3,0,8.4,-.4,2.3,0,-.6,5.3,3,-5.3,0,.4,1.6,-1.1,3.3,.1,0,0,-2.2,-.7,.1,1,1.3,0,.7,.5,-.2,-.1,-.7,.1,.1,0,-.3,.3,.3,.6,-.1,-.2,.3,0,0,-.2,-.1,-.2,.1,.1,0,-.2,.4,.3,0,.1,-.1,0,0,-.2,.1,-.1,-.2,.1,-.1,0,0,.1,0,.1,0,0,.1,0,-.1,0,-.1,0,0,0,-.1,0,0,0,0,0,0,0,0,0],n_max:12,n_max_sec_var:12,epoch:2015,name:"WMM-2015",start_date:"2014-12-15T07:00:00.000Z",end_date:"2019-12-15T07:00:00.000Z"}});var N=M((I0,K)=>{var l0=U(),v0=K.exports={},y=[{file:Y(),startDate:new Date("2024-11-13T03:00:00.000Z"),endDate:new Date("2029-11-13T03:00:00.000Z")},{file:j(),startDate:new Date("2019-12-10T08:00:00.000Z"),endDate:new Date("2024-12-10T08:00:00.000Z")},{file:A(),startDate:new Date("2018-09-18T06:00:00.000Z"),endDate:new Date("2023-09-18T06:00:00.000Z")},{file:J(),startDate:new Date("2014-12-15T07:00:00.000Z"),endDate:new Date("2019-12-15T07:00:00.000Z")}];v0.model=function(t,h={}){t=t||new Date;let a=t.getTime(),i=h&&h.allowOutOfBoundsModel||!1,e=y.find(r=>a>=r.startDate.getTime()&&a<=r.endDate.getTime());return!e&&a<y[y.length-1].startDate.getTime()?e=y[y.length-1]:!e&&a>y[0].endDate.getTime()&&(e=y[0]),e||(e=y[0]),new l0(e.file).getTimedModel(t,i)}});var m0=N();window.Geomag={declination:function(t,h,a){try{var i=m0.model(a||new Date).point([t,h]);return i.decl}catch{return 0}}};})();

(function () {
  'use strict';
  var A = window.ADHKAR, H = window.Hijri, P = window.Prayer, T = window.Themes, R = window.Reminders;
  var B = window.AndroidBridge || null; // native bridge (Android wrapper); null in a plain browser
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var ar = H.arDigits;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var adPrevBtn = null, adPrevTxt = '', adPrevTimer = 0;
  function stopAdPrev() {
    clearTimeout(adPrevTimer);
    try { if (B && B.stopAdhanPreview) B.stopAdhanPreview(); } catch (e) {}
    if (adPrevBtn) { adPrevBtn.removeAttribute('data-playing'); adPrevBtn.textContent = adPrevTxt; adPrevBtn = null; }
  }
  window.addEventListener('hashchange', stopAdPrev);
  document.addEventListener('visibilitychange', function () { if (document.hidden) stopAdPrev(); });
  /* v81: the only bundled adhan is the Makkah Haram recording (adhan/adhan.mp3 + adhan/adhan_fajr.mp3). The user may add their own files. */
  function hasCustomAd(w) { try { return !!(window.AndroidBridge && AndroidBridge.hasCustomAdhan && AndroidBridge.hasCustomAdhan(w)); } catch (e) { return false; } }
  var WAS_INSTALLED = false; try { WAS_INSTALLED = localStorage.getItem('azkar.v1') !== null; } catch (e) {}
  setTimeout(function () { try { var gg = G(), a = gg.notif && gg.notif.adhan; if (a && !a.mk81) { a.mk81 = 1; a.voice = regVoice(a.voice); a.fvoice = 'makkah'; save(); try { scheduleReminders(); } catch (e2) {} } } catch (e) {} try { var g2 = G(); if (!g2.seen160) { g2.seen160 = 1; save(); if (WAS_INSTALLED && !/skipnew/.test(location.search)) whatsNew(); } } catch (e) {} }, 3000);
  function regVoice(v) { return (v === 'custom' && hasCustomAd('regular')) ? 'custom' : 'makkah'; }
  function bridge(fn) { try { if (B && typeof B[fn] === 'function') return B[fn].apply(B, Array.prototype.slice.call(arguments, 1)); } catch (e) {} }

  /* ---------------- icons ---------------- */
  var IC = {
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21"/>',
    home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    beads: '<circle cx="12" cy="4.5" r="1.8"/><circle cx="17.5" cy="8" r="1.8"/><circle cx="18.5" cy="14" r="1.8"/><circle cx="14.5" cy="19" r="1.8"/><circle cx="8.5" cy="19" r="1.8"/><circle cx="5.5" cy="14" r="1.8"/><circle cx="6.5" cy="8" r="1.8"/>',
    gear: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    moon: '<path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"/>',
    mosque: '<path d="M12 3c-2.8 2-5 4-5 7h10c0-3-2.2-5-5-7z"/><path d="M5 10h14v3H5zM6 13v8M18 13v8M10 21v-4a2 2 0 0 1 4 0v4M12 3V1.5"/>',
    back: '<path d="M9 5l7 7-7 7"/>', fwd: '<path d="M15 5l-7 7 7 7"/>', list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.9l7.6-4.3M8.2 13.1l7.6 4.3"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    reset: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', plus: '<path d="M12 5v14M5 12h14"/>', bell: '<path d="M6 8a6 6 0 0 1 12 0c0 6 2.5 7 2.5 8h-17C3.5 15 6 14 6 8zM10 20a2 2 0 0 0 4 0"/>',
    pin: '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
    fire: '<path d="M12 21c4 0 6.5-2.6 6.5-6 0-3-2-4.6-3.5-7-1 1.5-1.5 2.5-3 3 0-3-1.5-5-3.500-6.500C9 9 5.500 11 5.500 15c0 3.400 2.500 6 6.500 6z"/>',
    shield: '<path d="M12 3l7 3v5c0 4.500-3 8.200-7 10-4-1.800-7-5.500-7-10V6z"/><path d="M12 8v5M12 16h.01"/>',
    book: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5C20 4.7 19.3 4 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1 1.6 2.5 2 2.500.8 2.500 2-1.100 2-2.500 2c-1 0-2-.5-2.500-1.500M12 6.500V8M12 16v1.500"/>',
    save: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
    live: '<circle cx="12" cy="12" r="2.2"/><path d="M7.500 7.500a6 6 0 0 0 0 9M16.500 7.500a6 6 0 0 1 0 9M4.500 4.500a10 10 0 0 0 0 15M19.500 4.500a10 10 0 0 1 0 15"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .9-1 1.700M12 17h.01"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.500"/><rect x="13" y="4" width="7" height="7" rx="1.500"/><rect x="4" y="13" width="7" height="7" rx="1.500"/><rect x="13" y="13" width="7" height="7" rx="1.500"/>',
    radio: '<rect x="3" y="8" width="18" height="12" rx="2.500"/><circle cx="16" cy="14" r="2.500"/><path d="M7 12h4M7 16h4M6 8l12-5"/>'
  };
  function svg(n, cls) { return '<svg class="' + (cls || 'ico') + '" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>'; }

  /* ---------------- state / storage ---------------- */
  var KEY = 'azkar.v1';
  var DEF = {
    settings: {
      theme: 'auto', autoSeason: true, seasonThemes: { ramadan: true, eidFitr: true, eidAdha: true, hajj: true, sacred: true }, sacredBanner: true, hijriAdj: 0,
      fontText: 'Scheherazade', textSize: 18, fs22: 1, fs18: 0, haptics: true, hapticMode: 'all', keepAwake: true, dimAfter: 60, dimMushaf: true, autoAdvance: true, adhLock: true, splash: "I",
      method: 'UmmAlQura', madhab: 'shafi',
      loc: { mode: 'city', name: 'مكة المكرمة', lat: 21.4225, lng: 39.8262, tz: 'Asia/Riyadh' },
      notif: { morning: { on: true, mode: 'afterFajr', min: 20, time: '05:30' }, evening: { on: true, mode: 'afterAsr', min: 20, time: '16:30' },
        afterPrayer: { on: false, min: 5 }, prayerAlert: { on: false }, qiyam: { on: false }, duha: { on: false }, fastMT: { on: false }, fastWhite: { on: false }, khatma: { on: false, time: '21:00' }, adhan: { on: true, out: 'both', visual: true }, jumua1: { on: true, min: 30 } }
    },
    progress: {}, favs: [], tasbih: { dhikr: 0, count: 0, target: 33, total: 0 }
  };
  function merge(d, s) {
    if (Array.isArray(d) || typeof d !== 'object' || d === null) return s === undefined ? d : s;
    var o = {}; Object.keys(d).forEach(function (k) { o[k] = merge(d[k], s && s[k]); });
    if (s && typeof s === 'object') Object.keys(s).forEach(function (k) { if (!(k in o)) o[k] = s[k]; });
    return o;
  }
  var S;
  function load() { var raw = null; try { raw = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {} S = merge(DEF, raw || {}); }
  function save() { if (window.__wiping) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  load();
  var G = function () { return S.settings; };
  try { if (!S.settings.mg109) { S.settings.mg109 = 1; S.settings.liteAuto = false; delete S.settings.lite; save(); } } catch (eM) {}
  try { if (!S.settings.mg110) { S.settings.mg110 = 1; S.settings.liteAuto = false; save(); } } catch (eM2) {}   // v110: نسخة 109 كانت تحوّل للخفيف بعد مهلة بلا ضغطة؛ نرجع للزجاجي   // v109: نرجع للزجاجي مرة واحدة؛ والتحويل بعدها برسالة لا بصمت
  function setThemeAttr(id) { try { if (window.Tint) Tint.clear(); } catch (eT) {} setThemeAttr0(id); try { if (window.Tint) Tint.apply(); } catch (eT2) {} }
  function setThemeAttr0(id) { if (window.CustomTheme) CustomTheme.apply(id); else document.documentElement.setAttribute('data-theme', id); try { var th0 = T.BY_ID[id]; document.documentElement.setAttribute('data-scheme', th0 && th0.dark === false ? 'light' : 'dark'); } catch (e) {} }
  if (window.CustomTheme) CustomTheme.init({ list: function () { var g = G(); if (!g.customThemes) g.customThemes = []; return g.customThemes; }, save: function () { save(); }, toast: function (m) { toast(m); }, onReady: function () { try { applyTheme(); route(true); } catch (e) {} } });

  function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function getCount(setKey, id) { var p = S.progress[dayKey()]; return (p && p[setKey] && p[setKey][id]) || 0; }
  function setCount(setKey, id, n) {
    var k = dayKey(); S.progress[k] = S.progress[k] || {}; S.progress[k][setKey] = S.progress[k][setKey] || {}; S.progress[k][setKey][id] = n;
    pruneProgress(); pruneDays(S.tday); pruneDays(S.mday); save();
  }
  function pruneDays(o) { if (!o) return; var k = Object.keys(o).sort(); while (k.length > 400) delete o[k.shift()]; }
  function pruneProgress() { var keys = Object.keys(S.progress).sort(); while (keys.length > 400) delete S.progress[keys.shift()]; }

  /* ---------------- data helpers ---------------- */
  function itemsOf(setKey) {
    var ids;
    if (setKey === 'morning') ids = A.morning; else if (setKey === 'evening') ids = A.evening;
    else if (setKey === 'fav') ids = S.favs.slice();
    else if (setKey.indexOf('after-') === 0) { var pr = setKey.slice(6); ids = A.after.filter(function (id) { return A.items[id].prayers.indexOf(pr) > -1; }); }
    else if (/^h\d+$/.test(setKey)) return window.Extras ? window.Extras.hisnItems(setKey) : [];
    else ids = [];
    return ids.map(function (id) { return A.items[id] || (window.Extras && window.Extras.hisnItem(id)); }).filter(Boolean);
  }
  function setTitle(k) {
    if (k === 'morning') return 'أَذْكَارُ الصَّبَاحِ'; if (k === 'evening') return 'أَذْكَارُ الْمَسَاءِ'; if (k === 'fav') return 'الْمُفَضَّلَة';
    if (/^h\d+$/.test(k) && window.Extras) return window.Extras.hisnTitle(k);
    return 'أَذْكَارُ بَعْدَ الصَّلَاةِ';
  }
  function setProgress(k) { var its = itemsOf(k), done = 0, fl = []; its.forEach(function (it) { var d = getCount(k, it.id) >= it.count; if (d) done++; fl.push(d ? 1 : 0); }); return { done: done, total: its.length, flags: fl }; }
  /* خط الإنجاز الموحّد: قطعة لكل عنصر، الملوّنة = المنجزة، cur = الحالية */
  function segLine(flags, cur, cls) { var o = '<span class="sgl' + (cls ? ' ' + cls : '') + '" role="progressbar" aria-valuemin="0" aria-valuemax="' + flags.length + '" aria-valuenow="' + flags.filter(Boolean).length + '" aria-label="التقدّم">'; for (var i = 0; i < flags.length; i++) o += '<i class="' + (flags[i] ? 'done' : '') + (i === cur ? ' cur' : '') + '"></i>'; return o + '</span>'; }
  window.segLine = segLine;
  function isDayDone(d, set) { var p = S.progress[dayKey(d)]; if (!p || !p[set]) return false; var its = itemsOf(set); return its.length > 0 && its.every(function (it) { return (p[set][it.id] || 0) >= it.count; }); }
  function streak() {
    var n = 0, d = new Date();
    if (!(isDayDone(d, 'morning') || isDayDone(d, 'evening'))) d = new Date(d.getTime() - 864e5);
    for (var i = 0; i < 400; i++) { if (isDayDone(d, 'morning') || isDayDone(d, 'evening')) { n++; d = new Date(d.getTime() - 864e5); } else break; }
    return n;
  }

  /* ---------------- theme / season ---------------- */
  function migrate() { var g = G(); if (!g.fs18) { if (!g.fs22 || g.textSize === 22) g.textSize = 18; g.fs22 = 1; g.fs18 = 1; save(); } if (g.seasonThemes && g.seasonThemes.eid !== undefined) { if (g.seasonThemes.eidFitr === undefined) g.seasonThemes.eidFitr = g.seasonThemes.eid; if (g.seasonThemes.eidAdha === undefined) g.seasonThemes.eidAdha = g.seasonThemes.eid; delete g.seasonThemes.eid; } if (g.seasonThemes.eidFitr === undefined) g.seasonThemes.eidFitr = true; if (g.seasonThemes.eidAdha === undefined) g.seasonThemes.eidAdha = true; if (g.theme === 'eid') g.theme = 'eidfitr'; }
  (function () { try { var g = G(); if (!g.adMig) { g.adMig = 1; if (g.notif && g.notif.adhan && !g.notif.adhan.userOff) g.notif.adhan.on = true; save(); } } catch (e) {} })();
  migrate();
  function hijriNow() { var g = G(); return H.toHijri(new Date(), g.hijriAdj, g.loc.tz); }
  var curTheme = 'aqsa';
  var PREV = null;
  function uiMode() { var g = G(); return g.ui === 'classic' ? 'classic' : (g.fx === 'lite' ? 'lite' : 'new'); }
  /* النمط الخفيف مفعّل الآن؟ باختيار المستخدم (g.fx) أو بالتحويل التلقائي الذي وافق عليه (g.liteAuto) ما لم يُلغِ التحويل التلقائي */
  function liteOn() { var g = G(); if (g.ui === 'classic') return false; if (g.fx === 'lite') return true; return !!g.liteAuto && g.autoLite !== false; }
  function setUi(v) { var g = G(); g.ui = v === 'classic' ? 'classic' : 'new'; g.fx = v === 'lite' ? 'lite' : 'full'; g.liteAuto = false; delete g.lite; save(); applyTheme(); }
  function applyTheme() {
    try { document.documentElement.classList.toggle('lite', liteOn()); } catch (e0) {}
    try { if (window.Ambient) setTimeout(Ambient.apply, 0); } catch (e2) {}
    try { var cls = G().ui === 'classic', dl = document.getElementById('dscss'); document.documentElement.classList.toggle('classic', cls); if (dl) dl.media = cls ? 'not all' : 'all'; } catch (e1) {}
    if (PREV) return { id: PREV };
    var g = G(), h = hijriNow(), season = H.season(h);
    var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var hd = g.hiddenThemes || [], g2 = g;
    if (hd.length) { g2 = Object.assign({}, g); if (hd.indexOf(g.theme) > -1) g2.theme = 'auto'; }
    var r = T.resolve(g2, season, dark);
    if (hd.indexOf(r.id) > -1) r = T.resolve(Object.assign({}, g2, { autoSeason: false }), season, dark);
    curTheme = r.id;
    setThemeAttr(r.id);
    var fonts = { Amiri: "'Amiri',serif", Scheherazade: "'Scheherazade New',serif", Noto: "'Noto Naskh Arabic',serif" };
    document.documentElement.style.setProperty('--f-text', fonts[g.fontText] || fonts.Scheherazade);
    document.documentElement.style.setProperty('--fs', g.textSize + 'px');
    document.documentElement.setAttribute('data-fsz', g.textSize < 18 ? 's' : g.textSize < 32 ? 'm' : g.textSize < 46 ? 'l' : 'xl');
    var bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', bg);
    bridge('setBarColor', bg, T.BY_ID[r.id].dark);
    return r;
  }

  /* ---------------- effects ---------------- */
  function hmode() { var g = G(); return g.hapticMode || (g.haptics === false ? 'off' : 'all'); }
  function buzz(ms, imp) { if (imp && window.Sfx) Sfx.play('done'); var m = hmode(); if (m === 'off' || (m === 'done' && !imp)) return; var v = Array.isArray(ms) ? ms.join(',') : String(ms); if (B && typeof B.vibrate === 'function') bridge('vibrate', v); else if (navigator.vibrate) navigator.vibrate(ms); }
  var toastT = null;
  function toast(msg) {
    var old = $('.toast'); if (old) old.remove();
    var el = document.createElement('div'); el.className = 'toast'; el.textContent = msg; $('#app').appendChild(el);
    clearTimeout(toastT); toastT = setTimeout(function () { el.remove(); }, 2200);
  }
  var wake = null;
  function keepAwake(on) {
    bridge('keepScreenOn', !!on);
    try {
      if (on && navigator.wakeLock && !wake) navigator.wakeLock.request('screen').then(function (w) { wake = w; w.addEventListener('release', function () { wake = null; }); }).catch(function () {});
      if (!on && wake) { wake.release(); wake = null; }
    } catch (e) {}
  }
  function copyText(t) {
    if (B && typeof B.copy === 'function') { bridge('copy', t); toast('تم النسخ'); return; }
    try { navigator.clipboard.writeText(t).then(function () { toast('تم النسخ'); }, function () { toast('تعذّر النسخ'); }); } catch (e) { toast('تعذّر النسخ'); }
  }
  function shareText(t) {
    if (B && typeof B.share === 'function') { bridge('share', t); return; }
    if (navigator.share) { navigator.share({ text: t }).catch(function () {}); return; }
    copyText(t);
  }

  /* ---------------- mount ---------------- */
  var timers = [], cleanup = [], RING = null, RM = null;
  function clearRoute() { timers.forEach(clearInterval); timers = []; cleanup.forEach(function (f) { try { f(); } catch (e) {} }); cleanup = []; }
  var NAV = [['home', 'home', 'الرئيسية'], ['adhkar', 'sun', 'الأذكار'], ['mushaf', 'book', 'المصحف'], ['times', 'clock', 'المواقيت'], ['tasbih', 'beads', 'السبحة']];
  /* v94: التبويب المضيء يُحسب من الصفحة نفسها (لا يضيء «الرئيسية» في صفحات ليست منها). القبلة داخل «المواقيت»، والإعدادات بلا تبويب. */
  function navTab() {
    var pg = (location.hash.replace(/^#\/?/, '').split('/')[0]) || 'home';
    if (pg === 'home') return 'home'; if (pg === 'adhkar' || pg === 'list' || pg === 'read' || pg === 'hisn') return 'adhkar';
    if (pg === 'mushaf') return 'mushaf'; if (pg === 'times' || pg === 'qibla') return 'times'; if (pg === 'tasbih') return 'tasbih'; return '';
  }
  /* v94 — نظام التصميم: رأس واحد لكل الصفحات الداخلية. الرؤوس القديمة (.top) تُحوَّل هنا إلى رأس السماء (Pages2.head):
     العنوان بلا تشكيل، السطر الفرعي تحته، وأزرار الرأس كما هي. مستثنى: المصحف (معتمد كما هو)، السبحة، ووضع القراءة. */
  function unifyHead(v, o) {
    try {
      if (G().ui === 'classic') return;
      if (o.reader || !window.Pages2 || /^#\/(mushaf|tasbih)/.test(location.hash)) return;
      var ex = v.querySelector(':scope > .p2h'); if (ex) { if (!/^#\/(times|qibla|qiyam)(\/|$)/.test(location.hash) || /^#\/qiyam\/./.test(location.hash)) ex.classList.add('p2u'); return; }
      var t = v.children[0]; if (!t || !t.classList.contains('top')) { t = v.children[1]; if (!t || !t.classList.contains('top')) return; }
      var h1 = t.querySelector('h1'); if (!h1) return;
      var sub = h1.querySelector('.sub'), subT = sub ? sub.textContent.trim() : ''; if (sub) sub.remove();
      var title = h1.textContent.replace(/[\u064B-\u0652\u0670\u0640]/g, '').trim(), btns = '';
      [].forEach.call(t.children, function (c) { if (c === h1) return; if (c.tagName === 'SPAN' && !c.children.length && !c.textContent.trim()) return; btns += c.outerHTML; });
      var w = document.createElement('div'); w.innerHTML = window.Pages2.head(esc(title), esc(subT), btns ? '<div class="p2acts">' + btns + '</div>' : '');
      var nh = w.firstChild; nh.classList.add('p2u'); t.replaceWith(nh); if (v.firstElementChild !== nh) v.insertBefore(nh, v.firstElementChild);
    } catch (e) {}
  }
  function mount(html, o) {
    o = o || {};
    var v = $('#view'); v.className = o.reader ? 'reader' : ''; v.innerHTML = html;
    unifyHead(v, o);
    /* حركة دخول الصفحة: عند تغيّر الصفحة فقط (لا عند إعادة الرسم)، والمصحف مستثنى */
    try { var hk = (location.hash || '#/home').split('?')[0], G0 = G(); if (hk !== mount.last) { var bk = mount.st && mount.st.length > 1 && mount.st[mount.st.length - 2] === hk; mount.st = mount.st || []; if (bk) mount.st.pop(); else { mount.st.push(hk); if (mount.st.length > 30) mount.st.shift(); } if (mount.last && !/^#\/mushaf/.test(hk) && !G0.reduceMotion) { void v.offsetWidth; v.classList.add(bk ? 'vinb' : 'vin'); } mount.last = hk; } } catch (eM) {}
    if (!o.keep) v.scrollTop = 0;
    var nav = $('#nav');
    nav.className = o.nav === false ? 'hide' : '';
    var appEl = document.getElementById('app'); if (appEl) { if (o.nav === false) appEl.classList.remove('hasnav'); else appEl.classList.add('hasnav'); }
    var pOld = nav.querySelector('a.on'), pR = pOld ? pOld.getBoundingClientRect() : null, pN = nav.getBoundingClientRect();
    var tb = navTab(); nav.innerHTML = NAV.map(function (n) { return '<a href="#/' + n[0] + '" class="' + (tb === n[0] ? 'on' : '') + '"' + (tb === n[0] ? ' aria-current="page"' : '') + '>' + svg(n[1]) + n[2] + '</a>'; }).join('');
    /* الحبّة الذهبية تنزلق من التبويب السابق إلى الجديد */
    try { var pNew = nav.querySelector('a.on'); if (pNew && pR && pR.width && !G().reduceMotion && !document.documentElement.classList.contains('classic')) { var nR = pNew.getBoundingClientRect(), dx = pR.left - nR.left; if (Math.abs(dx) > 4) { var pill = document.createElement('i'); pill.className = 'navpill'; pill.style.cssText = 'left:' + (nR.left - pN.left) + 'px;top:' + (nR.top - pN.top) + 'px;width:' + nR.width + 'px;height:' + nR.height + 'px;transform:translateX(' + dx + 'px)'; nav.insertBefore(pill, nav.firstChild); nav.classList.add('sliding'); void pill.offsetWidth; pill.style.transform = 'none'; setTimeout(function () { if (pill.parentNode) pill.remove(); nav.classList.remove('sliding'); }, 380); } } } catch (eP) {}
  }
  function go(path, replace) { if (replace) location.replace('#/' + path); else location.hash = '#/' + path; }

  /* ---------------- season art ---------------- */
  function seasonArt(id) {
    var s = '<svg class="season-art" viewBox="0 0 100 100" fill="none" stroke="var(--ac)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    if (id === 'ramadan') s += '<path d="M62 14a34 34 0 1 0 22 52A28 28 0 0 1 62 14z" fill="var(--ac)" fill-opacity=".18"/><path d="M78 20l2 5 5 .6-3.800 3.400 1 5.200-4.200-2.600-4.200 2.600 1-5.200-3.800-3.400 5-.6z" fill="var(--ac)"/><path d="M30 62v10M24 72h12l-2 12H26zM30 56v6" /><circle cx="18" cy="24" r="1.200" fill="var(--ac)"/><circle cx="40" cy="12" r="1" fill="var(--ac)"/>';
    else if (id === 'eid') s += '<path d="M50 12l5 14 15-5-7 14 14 7-15 3 2 15-14-9-14 9 2-15-15-3 14-7-7-14 15 5z" fill="var(--ac2)" fill-opacity=".25"/><circle cx="50" cy="50" r="9"/><path d="M14 20l2 4M86 24l-3 3M20 82l3-3M82 80l-4-2"/>';
    else if (id === 'hajj') s += '<path d="M24 38l26-10 26 10v40l-26 10-26-10z" fill="var(--tx)" fill-opacity=".92" stroke="var(--ac2)"/><path d="M24 38l26 10 26-10M50 48v40" stroke="var(--ac2)"/><path d="M30 52l20 8 20-8" stroke="var(--ac2)" stroke-width="2.200"/>';
    else if (id === 'sacred') s += '<path d="M50 10l34 12v26c0 20-14 34-34 42C30 82 16 68 16 48V22z" fill="var(--ac)" fill-opacity=".16"/><path d="M58 34a16 16 0 1 0 8 24 13 13 0 0 1-8-24z" fill="var(--ac)"/>';
    else return '';
    return s + '</svg>';
  }

  function scene(id) {
    var st = '', i, svgc;
    if (window.Scenes && window.Scenes.SC[id]) { var sc = window.Scenes.SC[id]; return '<div class="scene' + (sc.l ? ' lt' : '') + '"' + (sc.h ? ' style="height:' + sc.h + 'px"' : '') + ' role="img" aria-label="زخرفة">' + sc.svg + '<div class="st"><b>' + sc.t + '</b><span>' + sc.s + '</span></div></div>'; }
    var stars = function (pts, col) { return pts.map(function (p, k) { return '<circle class="tw" style="animation-delay:' + (k * .37).toFixed(2) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] || 1.4) + '" fill="' + col + '"/>'; }).join(''); };
    if (id === 'ramadan') {
      var lan = function (x, len, d) { return '<g class="swg" style="animation-delay:' + d + 's"><line x1="' + x + '" y1="0" x2="' + x + '" y2="' + len + '" stroke="#F6C85A" stroke-width="1.4"/><path d="M' + (x - 11) + ' ' + (len + 6) + 'h22l-3-7h-16z" fill="#F6C85A"/><path d="M' + (x - 10) + ' ' + (len + 6) + 'q-3 18 0 30h20q3-12 0-30z" fill="#FFB938" fill-opacity=".92" stroke="#FFE08F"/><path d="M' + (x - 5) + ' ' + (len + 10) + 'v22M' + x + ' ' + (len + 10) + 'v22M' + (x + 5) + ' ' + (len + 10) + 'v22" stroke="#7A4A06" stroke-opacity=".5"/><path d="M' + (x - 12) + ' ' + (len + 38) + 'h24l-3 6h-18z" fill="#F6C85A"/><circle cx="' + x + '" cy="' + (len + 22) + '" r="22" fill="#FFD36B" opacity=".18"/></g>'; };
      svgc = '<svg viewBox="0 0 360 168" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1B6E"/><stop offset="1" stop-color="#120B2E"/></linearGradient></defs><rect width="360" height="168" fill="url(#gr)"/>' +
        stars([[40, 20], [120, 40], [200, 16, 1.8], [260, 46], [330, 24, 1.8], [90, 70], [170, 62], [310, 80], [22, 90, 1.8], [226, 90]], '#FFF4C8') +
        '<path d="M78 22a34 34 0 1 0 26 52 28 28 0 0 1-26-52z" fill="#F6C85A"/><path d="M110 30l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#FFE08F"/>' + lan(250, 0, 0) + lan(312, 14, .9) + lan(196, 34, .5) +
        '<path d="M0 168V140q10-22 22-22t22 22v-8q8-30 20-30t20 30v-6q6-18 16-18t16 18v10h40v-10q8-22 20-22t20 22V168z" fill="#0B0620" opacity=".85"/></svg>';
      st = '<b>رَمَضَانُ كَرِيم</b><span>تَقَبَّلَ اللهُ صِيَامَكُمْ وَقِيَامَكُم</span>';
    } else if (id === 'eidfitr') {
      var burst = function (cx, cy, r, col, d) { var l = ''; for (i = 0; i < 12; i++) { var a = i * 30 * Math.PI / 180; l += '<line x1="' + (cx + Math.cos(a) * r * .35).toFixed(1) + '" y1="' + (cy + Math.sin(a) * r * .35).toFixed(1) + '" x2="' + (cx + Math.cos(a) * r).toFixed(1) + '" y2="' + (cy + Math.sin(a) * r).toFixed(1) + '" stroke="' + col + '" stroke-width="2.4" stroke-linecap="round"/>'; } return '<g class="fw" style="animation-delay:' + d + 's">' + l + '</g>'; };
      var flags = ''; var cols = ['#F7A8C4', '#FFD36B', '#FFFFFF', '#7FE3BE', '#F7A8C4', '#FFD36B', '#FFFFFF', '#7FE3BE']; for (i = 0; i < 8; i++) flags += '<path d="M' + (i * 48 - 6) + ' ' + (4 + (i % 2) * 2) + 'l22 0-11 22z" fill="' + cols[i] + '" opacity=".95"/>';
      var conf = ''; for (i = 0; i < 22; i++) conf += '<rect class="tw" style="animation-delay:' + (i * .21).toFixed(2) + 's" x="' + ((i * 53) % 350) + '" y="' + (30 + (i * 37) % 110) + '" width="5" height="9" rx="1.5" fill="' + cols[i % 8] + '" transform="rotate(' + (i * 29) % 90 + ' ' + ((i * 53) % 350) + ' ' + (30 + (i * 37) % 110) + ')"/>';
      svgc = '<svg viewBox="0 0 360 168" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="gf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14B88A"/><stop offset="1" stop-color="#0A6E52"/></linearGradient></defs><rect width="360" height="168" fill="url(#gf)"/>' + conf + burst(262, 52, 40, '#FFD36B', 0) + burst(205, 40, 28, '#F7A8C4', 1.1) + burst(335, 34, 22, '#FFFFFF', 2.1) +
        '<path d="M64 24a30 30 0 1 0 24 46 25 25 0 0 1-24-46z" fill="#FFE08F"/><path d="M92 30l3 6 7 1-5 4 1.500 7-6.500-3.500-6.500 3.500 1.500-7-5-4 7-1z" fill="#FFFFFF"/>' + flags + '</svg>';
      st = '<b>عِيدُ فِطْرٍ مُبَارَك</b><span>تَقَبَّلَ اللهُ مِنَّا وَمِنْكُم · كُلُّ عَامٍ وَأَنْتُم بِخَيْر</span>';
    } else if (id === 'eidadha') {
      svgc = '<svg viewBox="0 0 360 168" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E58A3C"/><stop offset=".55" stop-color="#B8442A"/><stop offset="1" stop-color="#5E1B12"/></linearGradient></defs><rect width="360" height="168" fill="url(#ga)"/><circle cx="250" cy="74" r="52" fill="#FFD9A0" opacity=".35"/><circle cx="250" cy="74" r="32" fill="#FFE8B8" opacity=".55"/>' +
        stars([[40, 24], [110, 44], [170, 18, 1.8], [60, 80], [330, 30, 1.8], [300, 70]], '#FFF1D0') +
        '<path d="M44 26a22 22 0 1 0 17 34 18 18 0 0 1-17-34z" fill="#FFE8B8"/>' +
        '<g fill="#3A0F08"><path d="M196 168v-52q0-28 54-46 54 18 54 46v52z"/><rect x="246" y="46" width="8" height="26"/><path d="M250 30a8 8 0 1 0 5 12 6.500 6.500 0 0 1-5-12z" fill="#FFE8B8"/><rect x="170" y="86" width="12" height="82"/><path d="M170 86l6-16 6 16z"/><rect x="318" y="86" width="12" height="82"/><path d="M318 86l6-16 6 16z"/><path d="M0 168v-24q20-26 40-8t42-14q20-8 40 14t52 0v32z" opacity=".9"/></g><g fill="#F6C85A"><circle cx="250" cy="116" r="0"/><path d="M236 168v-18q14-16 28 0v18z" opacity=".9"/></g></svg>';
      st = '<b>عِيدُ الأَضْحَى الْمُبَارَك</b><span>تَقَبَّلَ اللهُ طَاعَاتِكُم · كُلُّ عَامٍ وَأَنْتُم بِخَيْر</span>';
    } else return '';
    return '<div class="scene" role="img" aria-label="زينة موسمية">' + svgc + '<div class="st">' + st + '</div></div>';
  }
  function remTxt(ms) { if (ms <= 0) return 'حَانَ'; var s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return 'بَعْدَ ' + (h ? ar(h) + ' س ' : '') + ar(m) + ' د'; }
  function tickRem() { var now = Date.now(); document.querySelectorAll('[data-at]').forEach(function (el) { var at = +el.getAttribute('data-at'); el.textContent = at < now ? 'مَضَى' : remTxt(at - now); }); }
  function timesCard(t, now, nxId) {
    var g = G(), out = '<div class="card" style="display:flex;flex-direction:column;gap:6px;padding:12px">';
    P.PRAYERS.forEach(function (p) { out += '<div class="pt ' + (p === 'sunrise' ? 'sun' : '') + (p === nxId ? ' on' : '') + '" style="padding:10px 14px"><span>' + P.nameOf(p, t[p], g.loc.tz) + '</span><span class="tm">' + P.fmtTime(t[p], g.loc.tz) + '<span class="rem" data-at="' + t[p].getTime() + '"></span></span></div>'; });
    return out + '</div>';
  }

  /* ---------------- HOME ---------------- */
  /* ---- adhkar windows: morning = Fajr→sunrise, evening = Asr→Maghrib ---- */
  function adhState(k, now, t) {
    var s = k === 'morning' ? t.fajr : t.asr, e = k === 'morning' ? t.sunrise : t.maghrib, n = +now;
    if (n < +s) return { ph: 'before', em: 0, s: s, e: e };
    if (n < +e) { var f = (n - s) / (e - s); return { ph: 'active', em: 1 - 0.62 * f, s: s, e: e, f: f }; }
    return { ph: 'ended', em: 0, s: s, e: e };
  }
  function emVars(em) { return '--eb:' + Math.round(8 + em * 72) + '%;--eg:' + (em * 24).toFixed(1) + 'px;--ei:' + Math.round(14 + em * 70) + '%;--es:' + (1 + em * 0.02).toFixed(3); }
  /* ---- time-of-day mood for the scene image ---- */
  var TOD = {
    night: ['linear-gradient(rgba(10,20,64,.30),rgba(10,20,64,.12))', .84, .95],
    dawn: ['linear-gradient(rgba(120,140,235,.20),rgba(255,170,150,.14))', .94, 1.03],
    morning: ['linear-gradient(rgba(255,244,214,.10),rgba(255,244,214,0))', 1.05, 1.06],
    noon: ['linear-gradient(rgba(255,255,255,0),rgba(255,255,255,0))', 1.07, 1],
    golden: ['linear-gradient(rgba(255,196,110,.15),rgba(255,160,80,.06))', 1, 1.08],
    sunset: ['linear-gradient(rgba(255,120,90,.20),rgba(150,70,120,.16))', .92, 1.1]
  };
  function todPhase(now, t) {
    var n = +now;
    if (n < +t.fajr) return 'night'; if (n < +t.sunrise) return 'dawn'; if (n < +t.dhuhr) return 'morning';
    if (n < +t.asr) return 'noon'; if (n < +t.maghrib) return 'golden'; if (n < +t.isha) return 'sunset'; return 'night';
  }
  function todApply(now, t) {
    var sc = document.querySelector('.scene'); if (!sc) return;
    var d = TOD[todPhase(now, t)];
    sc.style.setProperty('--todc', d[0]); sc.style.setProperty('--todb', d[1]); sc.style.setProperty('--tods', d[2]);
  }
  function locTimes(d) { var g = G(); return P.timesFor(d || new Date(), g.loc, g.method, g.madhab); }
  /* ---------- الصغار: بطاقة المهمة + قصص الأنبياء (العمر أقل من 18) ---------- */
  function isKid() { var a = G().age; return a === 'u10' || a === 't'; }
  function starsTotal() { var n = 0; Object.keys(S.progress || {}).forEach(function (k) { var d = new Date(k + 'T12:00:00'); if (isDayDone(d, 'morning')) n++; if (isDayDone(d, 'evening')) n++; }); return n; }
  function kidsBlock(k) {
    var g = G(), f = g.gender === 'f', pr = setProgress(k), ttl = k === 'morning' ? 'أَذْكَارَ الصَّبَاح' : 'أَذْكَارَ الْمَسَاء', first = firstUndone(k);
    var frac = pr.total ? pr.done / pr.total : 0, C = 2 * Math.PI * 26, grad = f ? 'linear-gradient(135deg,#F06BC8,#B15BF0)' : 'linear-gradient(135deg,#2F7BFF,#17C6E6)', tint = f ? '#B15BF0' : '#2F7BFF';
    return '<a class="kq" href="#/read/' + k + '/' + first + '" style="background:' + grad + '"><span class="kq-p"><svg viewBox="0 0 64 64" width="52" height="52"><circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="6"/><circle cx="32" cy="32" r="26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - frac)).toFixed(1) + '" transform="rotate(-90 32 32)"/></svg><b>' + ar(pr.done) + '/' + ar(pr.total) + '</b></span><span class="kq-t"><small>مَهَمَّةُ الْيَوْم</small><b>أَكْمِلْ ' + ttl + ' لِتَأْخُذَ نَجْمَة</b><small>نُجُومُكَ: ' + ar(starsTotal()) + '</small></span></a>' +
      '<a class="kp" href="#/prophets"><span class="kp-i" style="background:' + tint + '"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5C20 4.7 19.3 4 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z"/></svg></span><span class="kp-t"><b>قِصَصُ الْأَنْبِيَاء</b><small>حِكَايَاتٌ لِلصِّغَارِ بِأُسْلُوبٍ بَسِيط</small></span>' + svg('fwd') + '</a>';
  }
  /* أحاديث المناسبات: يوم الجمعة بين الأذان الأول وأذان الجمعة، وفي المواسم طوال اليوم */
  function jumuaWin(now, t) { var g = G(); if (!P.isFriday(t.dhuhr, g.loc.tz)) return false; var m = (g.notif.jumua1 && g.notif.jumua1.min) || 30, n = +now; return n >= +t.dhuhr - m * 60000 && n < +t.dhuhr; }
  function hadithKey(now, t) { if (!window.OCC_HADITH) return ''; if (jumuaWin(now, t)) return 'friday'; var oc = H.occasion(hijriNow()); return oc && window.OCC_HADITH[oc.id] ? oc.id : ''; }
  function hadithIdx(k, now, n) { return (k === 'friday' ? Math.floor(+now / 420000) : Math.floor(+now / 864e5)) % n; }
  function hadithSig(now, t) { var k = hadithKey(now, t); return k ? k + hadithIdx(k, now, window.OCC_HADITH[k].length) : ''; }
  function hadithCard(now, t) {
    var k = hadithKey(now, t); if (!k) return ''; var L = window.OCC_HADITH[k], x = L[hadithIdx(k, now, L.length)];
    return '<div class="card ohad" role="note"><div class="ohh">' + svg('book') + '<b>' + (k === 'friday' ? 'يَوْمُ الْجُمُعَة' : 'حَدِيثُ الْمُنَاسَبَة') + '</b></div><div class="oht">' + esc(x.t) + '</div><div class="ohs">' + esc(x.s) + '</div></div>';
  }
  function viewHome() {
    if (window.Home2) { try { window.Home2.view({ G: G, S: function () { return S; }, P: P, H: H, T: T, ar: ar, esc: esc, locTimes: locTimes, adhState: adhState, setProgress: setProgress, firstUndone: firstUndone, hijriNow: hijriNow, MV: function () { return MV; }, mount: mount, timers: timers, route: route, isKid: isKid, kidsBlock: kidsBlock, curTheme: function () { return curTheme; }, hadithKey: hadithKey, hadithIdx: hadithIdx, bridge: bridge }); return; } catch (e) { try { console.error('Home2', e); } catch (e2) {} } }
    viewHomeOld();
  }
  function viewHomeOld() {
    var g = G(), now = new Date(), h = hijriNow(), t = locTimes(now);
    var hero;
    var sM = adhState('morning', now, t), sE = adhState('evening', now, t);
    if (sM.ph === 'active') hero = 'morning'; else if (sE.ph === 'active') hero = 'evening'; else hero = 'next';
    var greg = new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', { weekday: 'long', day: 'numeric', month: 'long', timeZone: g.loc.tz }).format(now);
    var hour = +new Intl.DateTimeFormat('en-US', { hour: 'numeric', hourCycle: 'h23', timeZone: g.loc.tz }).format(now);
    var hi = hour < 12 ? 'صَبَاحُ الْخَيْر' : (hour < 17 ? 'نَهَارُكَ سَعِيد' : 'مَسَاءُ الْخَيْر');
    var out = (T.BY_ID[curTheme] && T.BY_ID[curTheme].art ? scene(curTheme) : '') + '<div class="greet">' + (T.BY_ID[curTheme] && T.BY_ID[curTheme].art ? '' : seasonArt(curTheme)) + '<span class="s">السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ · ' + hi + '</span><span class="t">وَلَذِكْرُ اللَّهِ أَكْبَر</span><span class="d">' + esc(greg) + ' · ' + esc(H.format(h)) + '</span></div>';
    var sac = H.sacredNotice(h), occ = H.occasion(h);
    if (g.sacredBanner && sac) out += '<div class="banner sacred" role="note">' + svg('shield') + '<div>' + esc(sac) + '</div></div>';
    if (occ && !(isKid() && /البيض/.test(occ.text || ''))) out += '<div class="banner occ" role="note">' + svg('star') + '<div>' + esc(occ.text) + '</div></div>';
    out += '<!--OHAD-->';
    RM = null; RING = null;
    if (h.m === 9) {
      var tm = locTimes(new Date(now.getTime() + 864e5)), lab, at;
      if (now >= t.fajr && now < t.maghrib) { lab = 'الْإِفْطَارُ بَعْدَ'; at = t.maghrib; } else if (now >= t.maghrib) { lab = 'الْإِمْسَاكُ بَعْدَ'; at = tm.fajr; } else { lab = 'الْإِمْسَاكُ بَعْدَ'; at = t.fajr; }
      RM = { at: +at };
      out += '<div class="rmstrip" role="note"><div class="rmd"><b>الْيَوْمُ ' + ar(Math.min(h.d, 30)) + ' مِنْ رَمَضَان</b><span class="rmbar"><i style="width:' + Math.round(Math.min(h.d, 30) / 30 * 100) + '%"></i></span></div><div class="rmc"><span>' + lab + '</span><b id="rmt">' + countdown(+at - now).replace('بَاقٍ ', '') + '</b></div></div>';
    }
    if (hero === 'next') {
      var nx = P.nextEvent(now, g.loc, g.method, g.madhab);
      var ev = [t.fajr, t.sunrise, t.dhuhr, t.asr, t.maghrib, t.isha].filter(function (x) { return x <= now; });
      var prevAt = ev.length ? ev[ev.length - 1] : new Date(locTimes(new Date(now.getTime() - 864e5)).isha);
      RING = { from: +prevAt, to: +nx.at };
      out += '<div class="hero"><svg class="ring" viewBox="0 0 44 44" aria-hidden="true"><circle class="rb" cx="22" cy="22" r="19"/><circle id="rg" class="rg" cx="22" cy="22" r="19" stroke-dasharray="119.38" stroke-dashoffset="0"/></svg><span class="ringt" id="rgt"></span><svg class="bgico" viewBox="0 0 24 24">' + IC.mosque + '</svg><div class="tag"><i></i>' + (nx.id === 'sunrise' ? 'الشُّرُوقُ الْقَادِم' : 'الصَّلَاةُ الْقَادِمَة') + '</div><div class="big">' + P.nameOf(nx.id, nx.at, g.loc.tz) + ' · ' + P.fmtTime(nx.at, g.loc.tz) + '</div><div class="quote" id="cd">' + countdown(nx.at - now) + '</div><a class="go" href="#/times"><span>مَوَاقِيتُ الصَّلَاة</span><b>' + svg('fwd') + '</b></a></div>';
    } else {
      var k = hero, ttl = k === 'morning' ? 'أَذْكَارُ الصَّبَاحِ' : 'أَذْكَارُ الْمَسَاءِ', q = k === 'morning' ? 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ' : 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ';
      var pr = setProgress(k), first = firstUndone(k);
      out += '<a class="hero" href="#/read/' + k + '/' + first + '"><svg class="bgico" viewBox="0 0 24 24">' + IC[k === 'morning' ? 'sun' : 'moon'] + '</svg><div class="tag"><i></i>حَانَ وَقْتُ ' + ttl + '</div><div class="big">' + ttl + '</div><div class="quote">' + q + '</div><div class="go"><span>' + (pr.done > 0 ? 'أَكْمِلْ · ' + ar(pr.done) + ' مِنْ ' + ar(pr.total) : 'ابْدَأْ الْآن') + '</span><b>' + svg('fwd') + '</b></div></a>';
    }
    if (hero !== 'next') { var nxs = P.nextEvent(now, g.loc, g.method, g.madhab); out += '<a class="nstrip" href="#/times"><span class="nl"><i></i>' + (nxs.id === 'sunrise' ? 'الشُّرُوقُ الْقَادِم' : 'الصَّلَاةُ الْقَادِمَة') + ' · <b>' + P.nameOf(nxs.id, nxs.at, g.loc.tz) + '</b> · ' + P.fmtTime(nxs.at, g.loc.tz) + '</span><span class="cd" id="cd2">' + countdown(nxs.at - now) + '</span></a>'; }
    if (isKid()) out += kidsBlock(sE.ph === 'active' ? 'evening' : 'morning');
    var pM = setProgress('morning'), pE = setProgress('evening'), pAll = (pM.total + pE.total) ? Math.round(100 * (pM.done + pE.done) / (pM.total + pE.total)) : 0;
    out += '<a class="card link tile adkhub" href="#/adhkar" style="flex-direction:row;align-items:center;gap:14px"><span class="ic">' + svg('sun') + '</span><span style="flex:1;display:flex;flex-direction:column;gap:3px"><b>الْأَذْكَار</b><span class="s">أَذْكَارُ الصَّبَاحِ وَالْمَسَاء</span><span class="pg" role="progressbar" aria-valuenow="' + pAll + '" aria-valuemin="0" aria-valuemax="100" aria-label="التقدّم"><i style="width:' + pAll + '%"></i></span></span>' + svg('fwd') + '</a>';
    var mzs = MV ? MV.summary() : null;
    if (mzs) out += '<a class="mzc" href="#/mushaf/last"><span class="mzc-ic">' + svg('book') + '</span><span class="mzc-t"><b>الْمُصْحَفُ الشَّرِيف</b><span id="mzhome">' + (mzs.max ? 'تابع القراءة · صفحة ' + mzs.last : 'ابدأ القراءة · طبعة المدينة النبوية') + '</span></span><span class="mzc-go">' + svg('back') + '</span></a>';
    var cp = P.currentPrayer(now, g.loc, g.method, g.madhab);
    out += '<a class="card link tile" href="#/list/after-' + cp + '" style="flex-direction:row;align-items:center;gap:14px"><span class="ic">' + svg('mosque') + '</span><span style="flex:1;display:flex;flex-direction:column;gap:3px"><b>أَذْكَارُ بَعْدَ الصَّلَاة</b><span class="s">آخِرُ صَلَاةٍ دَخَلَ وَقْتُهَا: ' + P.NAMES[cp] + '</span></span>' + svg('fwd') + '</a>';
    var nxe = P.nextEvent(now, g.loc, g.method, g.madhab);
    out += '<div class="sectitle" style="margin-bottom:-6px">مَوَاقِيتُ الْيَوْم</div>' + timesCard(t, now, nxe.id);
    var st = streak(), fav = S.favs.length;
    out += '<div class="statrow"><div class="stat"><b>' + ar(st) + '</b><span>أَيَّامٌ مُتَتَالِيَة</span></div><a class="stat" href="#/read/fav/0" style="' + (fav ? '' : 'pointer-events:none;opacity:.6') + '"><b>' + ar(fav) + '</b><span>الْمُفَضَّلَة</span></a></div>';
    out = out.replace('<!--OHAD-->', hadithCard(now, t));
    mount(out, { tab: 'home' });
    var sig = sM.ph + sE.ph + hero + hadithSig(now, t);
    todApply(now, t);
    var vw = $('#view'), scn = $('.scene');
    if (vw && scn && !(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches)) {
      var raf = 0; vw.addEventListener('scroll', function () { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; scn.style.setProperty('--py', (vw.scrollTop * 0.22).toFixed(1) + 'px'); }); }, { passive: true });
    }
    function homeTick() {
      var n = new Date(), tt = locTimes(n), a = adhState('morning', n, tt), b = adhState('evening', n, tt);
      var hk = a.ph === 'active' ? 'morning' : (b.ph === 'active' ? 'evening' : 'next');
      if (a.ph + b.ph + hk + hadithSig(n, tt) !== sig || (RM && +n >= RM.at)) { route(); return; }
      [[a, 'morning'], [b, 'evening']].forEach(function (x) { var el = document.querySelector('[data-adh="' + x[1] + '"]'); if (el && x[0].ph === 'active') el.setAttribute('style', emVars(x[0].em)); });
      todApply(n, tt);
      if (RING) { var rg = $('#rg'), rgt = $('#rgt'); if (rg) { var left = Math.max(0, RING.to - n), frac = Math.min(1, left / Math.max(1, RING.to - RING.from)); rg.style.strokeDashoffset = (119.38 * (1 - frac)).toFixed(2); var mins = Math.ceil(left / 60000); if (rgt) rgt.textContent = mins >= 60 ? ar(Math.floor(mins / 60)) + 'س' : ar(mins) + 'د'; rg.parentNode.classList.toggle('urg', left < 600000); } }
      var rt = $('#rmt'); if (rt && RM) rt.textContent = countdown(RM.at - n).replace('بَاقٍ ', '');
    }
    tickRem(); homeTick(); timers.push(setInterval(tickRem, 1000)); timers.push(setInterval(homeTick, 1000));
    var nx2 = P.nextEvent(now, g.loc, g.method, g.madhab); timers.push(setInterval(function () { var c = $(hero === 'next' ? '#cd' : '#cd2'); if (c) c.textContent = countdown(nx2.at - new Date()); }, 1000));
  }
  var GIC = {
    sleep: '<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/><path d="M16 4v3M14.5 5.5h3"/>',
    clean: '<path d="M12 3.5c3 3.8 5.5 6.6 5.5 9.6a5.5 5.5 0 01-11 0c0-3 2.5-5.8 5.5-9.6z"/>',
    food: '<path d="M7 3v8M5 3v5a2 2 0 004 0V3M7 11v10M16 3c-2 1.5-3 4-3 7h3v11"/>',
    care: '<path d="M7 18a4 4 0 01-.5-8A5.5 5.5 0 0117 8.5 4.5 4.5 0 0117.5 18z"/>',
    sick: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
    travel: '<path d="M3 13l18-8-5 15-4-6z"/><path d="M12 14l-1 5"/>',
    weather: '<path d="M7 15a4 4 0 01-.5-8A5.5 5.5 0 0117 7.5 4 4 0 0117 15z"/><path d="M9 18l-1 2M13 18l-1 2M17 18l-1 2"/>',
    adab: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0111 0M16 6a3 3 0 010 6M17 14.5a5 5 0 013.5 4.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'
  };
  function rng(a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; }
  var AGROUPS = [
    { id: 'sleep', t: 'النَّوْمُ وَالِاسْتِيقَاظ', ic: 'sleep', c: '#8fa8ff', ids: [2, 3, 29, 30, 31] },
    { id: 'clean', t: 'الطَّهَارَةُ وَالْبَيْتُ وَاللِّبَاس', ic: 'clean', c: '#4fd1c5', ids: [4, 5, 6, 7, 8, 9, 14, 15, 16, 17] },
    { id: 'salat', t: 'الْمَسْجِدُ وَالْأَذَانُ وَالصَّلَاة', ic: 'mosque', c: '#e0b04f', ids: [10, 11, 12, 13].concat(rng(18, 26), [28, 32, 33]) },
    { id: 'food', t: 'الطَّعَامُ وَالصِّيَام', ic: 'food', c: '#f08a5d', ids: rng(68, 76) },
    { id: 'care', t: 'الْهَمُّ وَالْكَرْبُ وَالدَّيْن', ic: 'care', c: '#b794f4', ids: [34, 35, 41, 43, 46, 82, 106, 122, 123] },
    { id: 'guard', t: 'الْحِفْظُ وَالتَّعَوُّذُ وَالْوَسْوَسَة', ic: 'shield', c: '#68d391', ids: [36, 37, 38, 39, 40, 42, 44, 45, 88, 92, 94, 110, 111, 125, 126, 128] },
    { id: 'sick', t: 'الْمَرَضُ وَالْمَوْتُ وَالْعَزَاء', ic: 'sick', c: '#f27c9c', ids: rng(49, 60).concat([124]) },
    { id: 'travel', t: 'السَّفَرُ وَالْحَجُّ وَالْعُمْرَة', ic: 'travel', c: '#4fb3e8', ids: rng(95, 105).concat(rng(115, 121)) },
    { id: 'weather', t: 'الرِّيحُ وَالْمَطَرُ وَالْهِلَال', ic: 'weather', c: '#7fc8f0', ids: rng(61, 67) },
    { id: 'adab', t: 'السَّلَامُ وَالْآدَابُ وَالْمَجْلِس', ic: 'adab', c: '#e8c35a', ids: [47, 48, 77, 78, 79, 80, 81, 83, 84, 85, 86, 87, 89, 90, 91, 93, 107, 108, 109, 112, 113, 114, 127] },
    { id: 'tasbih', t: 'الِاسْتِغْفَارُ وَالتَّسْبِيح', ic: 'beads', c: '#d68bf0', ids: [129, 130, 131, 132] }
  ];
  function hisnBy(id) { var H = window.HISN || []; for (var i = 0; i < H.length; i++) if (H[i].id === id) return H[i]; return null; }
  function groupInfo(g) { var ch = g.ids.map(hisnBy).filter(Boolean), n = 0; ch.forEach(function (c) { n += c.i.length; }); return { ch: ch, doors: ch.length, items: n }; }
  function gicon(g) { return g.ic === 'mosque' || g.ic === 'shield' || g.ic === 'beads' ? IC[g.ic] : GIC[g.ic]; }
  function strip(s) { return String(s || '').replace(/[\u064b-\u0652\u0670]/g, ''); }
  function adhkarTop(now, t, sM, sE, cp) {
    var sets = [['morning', 'أذكار الصباح', 'بعد الفجر إلى الشروق'], ['evening', 'أذكار المساء', 'بعد العصر إلى المغرب'], ['after-' + cp, 'بعد الصلاة', strip(P.NAMES[cp] || '')], ['h2', 'أذكار النوم', 'قبل النوم']];
    var doneN = 0, tiles = '', nowK = sM.ph === 'active' ? 0 : (sE.ph === 'active' ? 1 : -1), g = G();
    try { var lp = t[cp]; if (lp && +now - +lp >= 0 && +now - +lp < 30 * 60000) nowK = 2; } catch (e) {}
    sets.forEach(function (s, i) {
      var p = setProgress(s[0]), pct = p.total ? Math.round(100 * p.done / p.total) : 0, C = 2 * Math.PI * 15; if (p.total && p.done >= p.total) doneN++;
      s.p = p; s.pct = pct;
      tiles += '<a class="h2card adq' + (i === nowK ? ' hot' : '') + '" href="#/' + (p.done > 0 && p.done < p.total ? 'read/' + s[0] + '/' + firstUndone(s[0]) : 'list/' + s[0]) + '"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" fill="none" stroke="var(--bd)" stroke-width="3"/><circle cx="18" cy="18" r="15" fill="none" stroke="var(--ac)" stroke-width="3" stroke-linecap="round" stroke-dasharray="' + (C * pct / 100).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 18 18)"/></svg><div><b>' + s[1] + '</b><small>' + (p.total && p.done >= p.total ? 'تمّت' : (p.done ? ar(p.done) + ' من ' + ar(p.total) : esc(s[2]))) + '</small></div></a>';
    });
    var top = '';
    if (nowK >= 0) { var n = sets[nowK]; if (!(n.p.total && n.p.done >= n.p.total)) top = '<a class="h2card adnow" href="#/read/' + n[0] + '/' + firstUndone(n[0]) + '"><div><em>وقتها الآن</em><b>' + n[1] + '</b><small>' + ar(n.p.done) + ' من ' + ar(n.p.total) + '</small></div><span class="btn" style="flex:none;padding:10px 18px">' + (n.p.done ? 'أكمل' : 'ابدأ') + '</span></a>'; }
    var last = '', L = S.last;
    if (L && L.k && itemsOf(L.k).length) last = '<a class="card link tile gwide" href="#/read/' + esc(L.k) + '/' + (L.i | 0) + '" style="flex-direction:row;align-items:center;gap:14px"><span class="ic">' + svg('book') + '</span><span style="flex:1;display:flex;flex-direction:column;gap:3px;min-width:0"><b>آخر ما قرأت</b><span class="s">' + strip(setTitle(L.k)) + ' · الذكر ' + ar((L.i | 0) + 1) + '</span></span>' + svg('fwd') + '</a>';
    return top + '<a class="adline" href="#/stats">أتممت اليوم <b>' + ar(doneN) + '</b> من ' + ar(sets.length) + '</a><div class="adgrid">' + tiles + '</div>' + last;
  }
  function viewAdhkar(gid) {
    var now = new Date(), t = locTimes(now), sM = adhState('morning', now, t), sE = adhState('evening', now, t), g = G();
    var out;
    if (gid) {
      var gr = null; AGROUPS.forEach(function (x) { if (x.id === gid) gr = x; });
      if (!gr) { go('adhkar', true); return; }
      var gi = groupInfo(gr);
      out = '<div class="top"><a class="ibtn" href="#/adhkar" aria-label="رجوع">' + svg('back') + '</a><h1>' + gr.t + '<span class="sub">' + ar(gi.doors) + ' أَبْوَاب · ' + ar(gi.items) + ' ذِكْرًا</span></h1><span style="width:46px"></span></div>' +
        '<div class="gband" style="--gc:' + gr.c + '"><span class="gi"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + gicon(gr) + '</svg></span><span>اخْتَرْ بَابًا لِتَبْدَأَ الْقِرَاءَة</span></div><div style="display:flex;flex-direction:column;gap:8px">' +
        gi.ch.map(function (c) { return '<a class="row grow" style="--gc:' + gr.c + '" href="#/list/h' + c.id + '"><span class="gdot"></span><span class="tx"><span class="dtitle" style="text-align:right;display:block">' + esc(c.t) + '</span></span><span class="cnt">' + ar(c.i.length) + '</span></a>'; }).join('') + '</div>';
      mount(out, { tab: 'home' });
      return;
    }
    var cp = P.currentPrayer(now, g.loc, g.method, g.madhab);
    out = '<div class="top"><a class="ibtn" href="#/home" aria-label="رجوع">' + svg('back') + '</a><h1>الْأَذْكَار</h1><span style="width:46px"></span></div>' +
      adhkarTop(now, t, sM, sE, cp) +
      '<div class="sectitle">حِصْنُ الْمُسْلِمِ · بِحَسَبِ الْمَوْقِف</div><div class="ggrid">' +
      AGROUPS.map(function (x, i) {
        var gi = groupInfo(x);
        return '<a class="card link gcard" href="#/adhkar/' + x.id + '" style="--gc:' + x.c + ';--gi:' + i + '"><svg class="gw" viewBox="0 0 24 24" aria-hidden="true">' + gicon(x) + '</svg><span class="gi"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + gicon(x) + '</svg></span><b>' + x.t + '</b><span class="gs">' + ar(gi.doors) + ' أَبْوَاب · ' + ar(gi.items) + ' ذِكْرًا</span></a>';
      }).join('') + '</div>' +
      '<a class="card link tile gwide" href="#/hisn" style="flex-direction:row;align-items:center;gap:14px;--gc:#8fa8ff"><span class="ic"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + GIC.search + '</svg></span><span style="flex:1;display:flex;flex-direction:column;gap:3px"><b>كُلُّ الْأَبْوَابِ وَالْبَحْث</b><span class="s">' + ar((window.HISN || []).length) + ' بَابًا مِنْ حِصْنِ الْمُسْلِم</span></span>' + svg('fwd') + '</a>';
    mount(out, { tab: 'home' });
  }
  function tile(k, ic, name, sub, st) {
    var pr = setProgress(k), pct = pr.total ? Math.round(100 * pr.done / pr.total) : 0;
    var bar = pr.total ? segLine(pr.flags, -1, 'tl') : '';
    var inner = '<span class="ic">' + svg(ic) + '</span><b>' + name + '</b>';
    if (st && st.ph === 'ended' && G().adhLock !== false) {
      return '<div class="tile adh off" data-adh="' + k + '" aria-disabled="true" role="link"><span class="ic">' + svg(ic) + '</span><b>' + name + '</b><span class="s">فَاتَ وَقْتُهَا الْيَوْم · تَعُودُ ' + (k === 'morning' ? 'بَعْدَ الْفَجْر' : 'بَعْدَ الْعَصْر') + '</span>' + bar + '</div>';
    }
    if (st && st.ph === 'active') {
      return '<a class="tile adh on" data-adh="' + k + '" style="' + emVars(st.em) + '" href="#/read/' + k + '/' + firstUndone(k) + '"><span class="adhb">' + (st.em > .7 ? 'حَانَ وَقْتُهَا' : 'مَا زَالَ وَقْتُهَا') + '</span>' + inner + '<span class="s">' + sub + '</span>' + bar + '</a>';
    }
    return '<a class="tile adh" data-adh="' + k + '" href="#/read/' + k + '/' + firstUndone(k) + '">' + inner + '<span class="s">' + sub + '</span>' + bar + '</a>';
  }
  function firstUndone(k) { var its = itemsOf(k); for (var i = 0; i < its.length; i++) if (getCount(k, its[i].id) < its[i].count) return i; return 0; }
  function countdown(ms) { if (ms < 0) ms = 0; var s = Math.floor(ms / 1000), hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60; return 'بَاقٍ ' + ar(hh) + ':' + ar(('0' + mm).slice(-2)) + ':' + ar(('0' + ss).slice(-2)); }

  /* ---------------- LIST ---------------- */
  function viewList(k) {
    var g = G(), isAfter = k.indexOf('after-') === 0, its = itemsOf(k), out;
    out = '<div class="top"><a class="ibtn" href="' + (/^h\d+$/.test(k) ? '#/adhkar' : '#/home') + '" aria-label="رجوع">' + svg('back') + '</a><h1>' + setTitle(k) + '</h1><span style="width:46px"></span></div>';
    if (isAfter) {
      var pr = k.slice(6);
      out += '<div class="chips" role="tablist">' + ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].map(function (p) { return '<a class="chip ' + (p === pr ? 'on' : '') + '" role="tab" aria-selected="' + (p === pr) + '" href="#/list/after-' + p + '">' + P.NAMES[p] + '</a>'; }).join('') + '</div>';
    }
    if (!its.length) out += '<div class="card" style="text-align:center;color:var(--mu)">لَا تُوجَدُ أَذْكَارٌ هُنَا بَعْد</div>';
    var cur = firstUndone(k);
    its.forEach(function (it, i) {
      var c = getCount(k, it.id), d = c >= it.count;
      out += '<a class="row ' + (d ? 'done' : '') + (i === cur && !d ? ' cur' : '') + '" href="#/read/' + k + '/' + i + '"><span class="chk">' + (d ? svg('check') : '') + '</span><span class="tx">' + (it.title ? '<span class="dtitle" style="text-align:right;display:block">' + esc(it.title) + '</span>' : '') + '<span class="ar ' + (it.quran ? 'q' : '') + '">' + esc(it.text) + '</span></span><span class="cnt">' + ar(Math.min(c, it.count)) + ' / ' + ar(it.count) + '</span></a>';
    });
    mount(out, { tab: 'home' });
  }

  /* ---------------- READER ---------------- */
  var RD = null;
  var QREF = { kursi: 'البقرة · 255', baqarah_end: 'البقرة · 285–286' };
  function qvHtml(it) {
    var qk = String(it.id).replace(/^p_/, '').replace(/3$/, ''), V = window.QV && window.QV[qk];
    if (!it.quran || !V) return '<div class="dtext ' + (it.quran ? 'q' : '') + '" style="">' + esc(it.text) + '</div>';
    if (!document.getElementById('qvff')) { var fm = {}, st = document.createElement('style'), css = ''; for (var k in window.QV) { (k === '_bsml' ? [window.QV[k]] : window.QV[k]).forEach(function (a) { fm[a[0]] = 1; }); } Object.keys(fm).forEach(function (n) { css += '@font-face{font-family:Q' + n + ';src:url(mushaf/fonts/' + (+n ? 'QCF4_Hafs_' + n + '_W' : 'QCF4_QBSML') + '.woff2) format("woff2");font-display:block}'; }); st.id = 'qvff'; st.textContent = css; document.head.appendChild(st); }
    var w = function (a) { return '<span style="font-family:Q' + a[0] + '">' + a[1] + '</span>'; };
    return '<div class="dtext qv">' + V.map(w).join(' ') + '</div>' + (QREF[qk] ? '<div class="qref">' + QREF[qk] + '</div>' : '');
  }
  function viewReader(k, idx) {
    var its = itemsOf(k);
    if (!its.length) { go('list/' + k, true); return; }
    idx = Math.max(0, Math.min(its.length - 1, idx | 0));
    try { S.last = { k: k, i: idx, at: Date.now() }; save(); } catch (e) {}
    var it = its[idx], g = G();
    RD = { k: k, idx: idx, its: its, it: it };
    var segs = its.map(function (x, i) { var d = getCount(k, x.id) >= x.count; return '<i class="' + (d ? 'done ' : '') + (i === idx ? 'cur' : '') + '"></i>'; }).join('');
    var fav = S.favs.indexOf(it.id) > -1;
    var out = '<div class="top"><a class="ibtn" href="#/list/' + (k === 'fav' ? 'morning' : k) + '" aria-label="رجوع">' + svg('back') + '</a><h1>' + setTitle(k) + '<span class="sub">' + ar(idx + 1) + ' / ' + ar(its.length) + '</span></h1>' +
      '<a class="ibtn" href="#/list/' + (k === 'fav' ? 'morning' : k) + '" aria-label="القائمة">' + svg('list') + '</a></div>' +
      '<div class="segs" aria-hidden="true">' + segs + '</div>' +
      '<div class="dhikr"><div class="scroll" id="dscroll">' + (it.title ? '<div class="dtitle">' + esc(it.title) + '</div>' : '') + (it.pre ? (it.quran && window.QV && it.pre.indexOf('بِسۡمِ') === 0 ? '<div class="dpre qv"><span style="font-family:Q' + window.QV._bsml[0] + '">' + window.QV._bsml[1] + '</span></div>' : '<div class="dpre">' + esc(it.pre) + '</div>') : '') +
      qvHtml(it) +
      (it.source ? '<div class="dsrc">المصدر: ' + esc(it.source) + '</div>' : '') + '</div><div class="dtools">' + ((it.fadl || it.source) ? '<button data-act="fadl">' + svg('info') + '<span class="lb">الْفَضْل</span></button>' : '') +
      '<button data-act="fav" aria-label="المفضلة" aria-pressed="' + fav + '" class="' + (fav ? 'on' : '') + '">' + svg('heart') + '<span class="lb">' + (fav ? 'فِي الْمُفَضَّلَة' : 'أُفَضِّل') + '</span></button>' +
      '<button class="fs" data-act="fminus" aria-label="تصغير الخط">أ−</button><button class="fs" data-act="fplus" aria-label="تكبير الخط">أ+</button><button data-act="share" aria-label="مشاركة">' + svg('share') + '</button><button data-act="copy" aria-label="نسخ">' + svg('copy') + '</button></div></div>' +
      '<div class="counter-row"><button class="cbtn" data-act="prev" aria-label="الذكر السابق"' + (idx === 0 ? ' disabled' : '') + '>' + svg('back') + '</button>' +
      '<button class="ring" id="ring" data-act="tap" aria-label="اضغط للعدّ"><svg viewBox="0 0 176 176" aria-hidden="true"><circle cx="88" cy="88" r="80" fill="var(--surf)" stroke="var(--bd)" stroke-width="10"/><circle id="arc" cx="88" cy="88" r="80" fill="none" stroke="var(--ac)" stroke-width="10" stroke-linecap="round" stroke-dasharray="502.65" style="transition:stroke-dashoffset .25s ease"/></svg><span class="num"><b id="cnum"></b><span id="csub"></span></span></button>' +
      '<button class="cbtn" data-act="next" aria-label="الذكر التالي"' + '>' + svg('fwd') + '</button></div>' +
      '<div class="rdx"><button type="button" class="chip" data-act="rreset" aria-label="تصفير العدّاد">' + svg('reset') + 'تصفير</button><button type="button" class="chip" data-act="rsnd" aria-label="صوت العدّ">' + svg('gear') + 'الصوت</button><a class="chip" href="#/home" id="rhome" aria-label="الرئيسية">' + svg('home') + 'الرئيسية</a></div>' +
      '<div class="hint" id="chint"></div>';
    mount(out, { reader: true, nav: false });
    refreshCounter(false);
    if (g.keepAwake) keepAwake(true);
    cleanup.push(function () { keepAwake(false); });
  }
  function refreshCounter() {
    var it = RD.it, c = Math.min(getCount(RD.k, it.id), it.count), done = c >= it.count;
    $('#cnum').textContent = ar(c); $('#csub').textContent = done ? 'تَمَّ' : 'مِنْ ' + ar(it.count);
    $('#arc').style.strokeDashoffset = 502.65 * (1 - c / it.count);
    $('#ring').classList.toggle('done', done);
    $('#chint').textContent = done ? (RD.idx === RD.its.length - 1 ? 'أَتْمَمْتَ هَذِهِ الأَذْكَار، تَقَبَّلَ اللهُ مِنْك' : 'أَحْسَنْتَ، تَمَّ هَذَا الذِّكْر') : (it.count > 1 ? 'اضْغَطْ عَلَى الدَّائِرَةِ لِلْعَدّ' : 'اقْرَأْ ثُمَّ اضْغَطْ لِلتَّأْكِيد');
    var segs = document.querySelectorAll('.segs i'); RD.its.forEach(function (x, i) { if (segs[i]) segs[i].className = (getCount(RD.k, x.id) >= x.count ? 'done ' : '') + (i === RD.idx ? 'cur' : ''); });
  }
  var advT = null;
  function tapCount() {
    var it = RD.it, c = getCount(RD.k, it.id);
    if (c >= it.count) { nextItem(); return; }
    c++; setCount(RD.k, it.id, c); refreshCounter();
    if (c >= it.count) {
      buzz([40, 50, 80], true);
      var allDone = RD.its.every(function (x) { return getCount(RD.k, x.id) >= x.count; });
      if (allDone) { setTimeout(finishSheet, 450); }
      else if (G().autoAdvance && RD.idx < RD.its.length - 1) { clearTimeout(advT); var snap = RD.it; advT = setTimeout(function () { if (RD && RD.it === snap) nextItem(); }, 650); }
    } else buzz(12);
  }
  function nextItem() { clearTimeout(advT); if (RD.idx < RD.its.length - 1) go('read/' + RD.k + '/' + (RD.idx + 1), true); else finishSheet(); }
  function finishSheet() {
    if (!RD || $('.sheet')) return;
    var el = document.createElement('div'); el.className = 'sheet';
    var fsN = RD.its.length, fsSt = streak(), fsWk = 0, fsD = new Date(), fsI;
    for (fsI = 0; fsI < 7; fsI++) { var fsX = new Date(fsD.getTime() - fsI * 864e5); if (isDayDone(fsX, 'morning') || isDayDone(fsX, 'evening')) fsWk++; }
    var fsNums = G().motiv === false ? '' : '<div class="fsn"><a href="#/stats" data-act="closesheet"><b>' + ar(fsSt) + '</b><span>أيام متتالية</span></a><a href="#/stats" data-act="closesheet"><b>' + ar(fsWk) + ' / 7</b><span>هذا الأسبوع</span></a></div>';
    el.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div style="text-align:center;font-size:20px;font-weight:800;color:var(--ac)">تَقَبَّلَ اللهُ مِنَّا وَمِنْكُم</div><div style="text-align:center;color:var(--mu)">أَتْمَمْتَ ' + setTitle(RD.k) + ' · ' + ar(fsN) + ' ذكرًا</div>' + fsNums + '<button class="btn" data-act="home">الرَّئِيسِيَّة</button><button class="btn ghost" data-act="closesheet">رُجُوع</button></div>';
    $('#app').appendChild(el);
  }
  function itemShareText(it) { return (it.title ? it.title + '\n' : '') + (it.pre ? it.pre + '\n' : '') + it.text + (it.count > 1 ? '\n(' + ar(it.count) + ' مَرَّات)' : '') + '\n— ولذكر الله أكبر'; }
  function restoreSheet() {
    var el = document.createElement('div'); el.className = 'sheet';
    el.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div class="dtitle" style="font-size:16px">استعادة نسخة احتياطية</div><textarea id="bkta" rows="6" style="width:100%;border-radius:14px;border:0;padding:12px;background:rgba(157,191,221,.16);color:inherit;font:12px monospace;direction:ltr" placeholder="الصق نسختك هنا"></textarea><div style="display:flex;gap:8px;margin-top:10px"><button class="btn" id="bkok" style="flex:1">استعادة</button><button class="btn ghost" id="bkno" style="flex:1">إلغاء</button></div></div>';
    $('#app').appendChild(el);
    el.querySelector('#bkno').onclick = function () { el.remove(); };
    el.querySelector('#bkok').onclick = function () { try { var bv = (el.querySelector('#bkta').value || '').trim(); if (bv.indexOf('AZKAR-BACKUP:') === 0) bv = decodeURIComponent(escape(atob(bv.slice(13)))); var o = JSON.parse(bv); if (!o || typeof o !== 'object') throw 0; localStorage.setItem(KEY, JSON.stringify(o)); location.reload(); } catch (e) { toast('النص غير صالح'); } };
  }
  function resetSheet() {
    var el = document.createElement('div'); el.className = 'sheet';
    el.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div class="dtitle" style="font-size:16px">إعادة ضبط التطبيق</div><div style="line-height:1.9;font-size:14px;color:var(--mu)">يعود التطبيق كما كان عند أول تنزيل تمامًا، ولا يبقى شيء: التقدّم والمفضلة والإعدادات والموقع، صور الثيم وألوانه، التفسير والتلاوات التي نزّلتها، والأذان المخصّص والتنبيهات. لا يمكن التراجع. اسحب المقبض للتأكيد.</div><div class="slr" id="slr"><div class="slh" id="slh"></div><span>اسحب للحذف</span></div><button class="btn ghost" id="rsno" style="width:100%">إلغاء</button></div>';
    $('#app').appendChild(el);
    el.querySelector('#rsno').onclick = function () { el.remove(); };
    var tr = el.querySelector('#slr'), h = el.querySelector('#slh'), sx = null;
    function mv(x) { var r = tr.getBoundingClientRect(), w = r.width - 52, p = Math.max(0, Math.min(w, r.right - x - 26)); h.style.right = (p + 4) + 'px'; if (p >= w - 2) { sx = null; h.style.pointerEvents = 'none'; try { clearTimeout(saveT); } catch (e0) {} window.__wiping = true; var recs = []; try { recs = (window.MushafRecs || []).slice(); } catch (e1) {} if (window.AzkarWipe) AzkarWipe.run(recs); else { try { localStorage.removeItem(KEY); } catch (e) {} location.hash = ''; location.reload(); } } }
    h.addEventListener('touchstart', function (e) { sx = 1; e.preventDefault(); }, { passive: false });
    h.addEventListener('touchmove', function (e) { if (sx) mv(e.touches[0].clientX); }, { passive: true });
    h.addEventListener('touchend', function () { sx = null; h.style.right = '4px'; });
    h.addEventListener('mousedown', function () { sx = 1; });
    document.addEventListener('mousemove', function (e) { if (sx) mv(e.clientX); });
    document.addEventListener('mouseup', function () { if (sx) { sx = null; h.style.right = '4px'; } });
  }
  function fadlSheet(it) {
    var el = document.createElement('div'); el.className = 'sheet';
    el.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div class="dtitle" style="font-size:16px">الْفَضْلُ وَالْمَصْدَر</div>' + (it.fadl ? '<div style="line-height:2;font-size:16px">' + esc(it.fadl) + '</div>' : '') + (it.source ? '<div style="color:var(--mu);font-size:13px;line-height:1.9;border-top:1px solid var(--bd);padding-top:10px">' + esc(it.source) + '</div>' : '') + '<button class="btn ghost" data-act="closesheet">إِغْلَاق</button></div>';
    $('#app').appendChild(el);
  }

  /* ---------------- PRAYER TIMES ---------------- */
  var TIMES_OFF = 0;
  function viewTimes() {
    if (window.Pages2) { try { window.Pages2.times({ timers: timers }); return; } catch (e) { try { console.error('Pages2.times', e); } catch (e2) {} } }
    var g = G(), now = new Date(), day = new Date(now.getTime() + TIMES_OFF * 864e5), t = locTimes(day), h = H.toHijri(day, g.hijriAdj, g.loc.tz);
    var nx = P.nextEvent(now, g.loc, g.method, g.madhab);
    var dstr = new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', { weekday: 'long', day: 'numeric', month: 'long', timeZone: g.loc.tz }).format(day);
    var out = '<div class="top"><span style="width:46px"></span><h1>مَوَاقِيتُ الصَّلَاة<span class="sub">' + esc(g.loc.name) + ' · ' + esc((P.METHODS.filter(function (m) { return m.id === g.method; })[0] || {}).name || '') + '</span></h1><button class="ibtn" data-act="locsheet" aria-label="تغيير الموقع">' + svg('pin') + '</button></div>';
    out += '<div class="nextcard"><span class="n">' + (TIMES_OFF === 0 ? (nx.id === 'sunrise' ? 'الشُّرُوقُ الْقَادِم · ' : 'الصَّلَاةُ الْقَادِمَة · ') + P.nameOf(nx.id, nx.at, g.loc.tz) : esc(dstr)) + '</span><span class="t">' + P.fmtTime(TIMES_OFF === 0 ? nx.at : t.fajr, g.loc.tz) + '</span><span class="c" id="cd">' + (TIMES_OFF === 0 ? countdown(nx.at - now) : esc(H.format(h))) + '</span></div>';
    out += '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between"><button class="ibtn" data-act="dayprev" aria-label="اليوم السابق">' + svg('back') + '</button><div style="text-align:center;font-weight:700">' + esc(dstr) + '<div style="font-size:13px;color:var(--mu)">' + esc(H.format(h)) + '</div></div><button class="ibtn" data-act="daynext" aria-label="اليوم التالي">' + svg('fwd') + '</button></div>';
    P.PRAYERS.forEach(function (p) {
      out += '<div class="pt ' + (p === 'sunrise' ? 'sun' : '') + (TIMES_OFF === 0 && p === nx.id ? ' on' : '') + '"><span>' + P.nameOf(p, t[p], g.loc.tz) + '</span><span class="tm">' + P.fmtTime(t[p], g.loc.tz) + (TIMES_OFF === 0 ? '<span class="rem" data-at="' + t[p].getTime() + '"></span>' : '') + '</span></div>';
    });
    out += '<div class="card" style="font-size:13px;color:var(--mu);line-height:1.9">الْمَوَاقِيتُ تُحْسَبُ عَلَى جِهَازِكَ بِدُونِ إِنْتَرْنِت، وَقَدْ تَخْتَلِفُ دَقَائِقَ عَنْ التَّقْوِيمِ الرَّسْمِيِّ لِبَلَدِكَ. يُمْكِنُكَ تَغْيِيرُ طَرِيقَةِ الْحِسَابِ وَالْمَذْهَبِ مِنَ الإِعْدَادَات.</div>';
    mount(out, { tab: 'times' });
    tickRem(); timers.push(setInterval(tickRem, 1000));
    if (TIMES_OFF === 0) timers.push(setInterval(function () { var c = $('#cd'); if (c) c.textContent = countdown(nx.at - new Date()); }, 1000));
  }
  /* v86: ورقة الموقع — فوق الشريط السفلي، زر إغلاق ثابت ظاهر دائمًا، بحث في المدن، وحالة GPS داخل الورقة مع إلغاء ومهلة 20 ثانية */
  var gpsTok = 0;
  function locSheet(state, msg) {
    var old = document.querySelectorAll('.sheet.locsh'); [].forEach.call(old, function (o) { o.remove(); });
    var el = document.createElement('div'); el.className = 'sheet h2sheet locsh';
    var items = P.CITIES.map(function (c, i) { return '<button class="row" data-act="city" data-i="' + i + '" data-k="' + esc(strip(c.name)) + '"><span class="tx"><b>' + esc(c.name) + '</b></span></button>'; }).join('');
    var body = state === 'busy' ? '<div class="card" style="text-align:center;line-height:2"><b>جارٍ تحديد موقعك…</b><div style="font-size:13px;color:var(--mu)">قد يستغرق حتى 20 ثانية. إن ظهر طلب الإذن فاسمح به.</div></div><button class="btn ghost" data-act="gpscancel">إلغاء واختيار مدينة</button>'
      : (msg ? '<div class="card" style="line-height:1.9;font-size:14px;box-shadow:0 0 0 1px rgba(var(--ra),.5) inset">' + esc(msg) + '</div>' : '') +
        '<button class="btn" data-act="gps">' + svg('pin') + ' تَحْدِيدُ مَوْقِعِي تِلْقَائِيًّا (GPS)</button>' +
        '<input id="locq" type="search" autocomplete="off" placeholder="ابحث عن مدينة" aria-label="بحث عن مدينة" style="width:100%;border-radius:14px;border:1px solid var(--bd);padding:12px 14px;background:var(--surf);color:inherit;font:inherit">' +
        '<div class="loclist">' + items + '</div>';
    el.innerHTML = '<div class="in locin" role="dialog" aria-modal="true"><div class="lochd"><div class="dtitle" style="font-size:16px">اخْتَرْ الْمَوْقِع</div><div style="font-size:13px;color:var(--mu);text-align:center">الحالي: ' + esc(strip(G().loc.name || '')) + '</div></div><div class="locbody">' + body + '</div><button class="btn ghost" data-act="closesheet">إِغْلَاق</button></div>';
    el.addEventListener('click', function (e) { if (e.target === el) { gpsTok++; el.remove(); } });
    $('#app').appendChild(el);
    var q = el.querySelector('#locq'); if (q) q.oninput = function () { var v = strip(q.value).trim(); [].forEach.call(el.querySelectorAll('[data-act=city]'), function (b) { b.style.display = (!v || b.getAttribute('data-k').indexOf(v) > -1) ? '' : 'none'; }); };
  }
  function geoLocate(ok, fail, precise) {
    if (!navigator.geolocation) { fail(0); return; }
    var done = false;
    function good(pos) { if (done) return; done = true; ok(pos); }
    function bad(c) { if (done) return; done = true; fail(c); }
    /* مهلة كلية 20 ثانية: بعض الجوالات لا ترد إطلاقًا على طلب الموقع فلا نترك المستخدم معلّقًا */
    setTimeout(function () { bad(3); }, 20000);
    try {
      navigator.geolocation.getCurrentPosition(good, function (e1) {
        if (e1 && e1.code === 1) { bad(1); return; }
        try { navigator.geolocation.getCurrentPosition(good, function (e2) { bad((e2 && e2.code) || 2); }, { enableHighAccuracy: true, timeout: 11000, maximumAge: 0 }); } catch (x) { bad(2); }
      }, precise ? { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 } : { enableHighAccuracy: false, timeout: 8000, maximumAge: 600000 });
    } catch (x) { bad(2); }
  }
  function geoMsg(c) { return c === 3 ? 'تعذّر تحديد الموقع خلال 20 ثانية. تأكد من تشغيل خدمة الموقع (GPS) ومن إذن الموقع للتطبيق، أو اختر مدينتك من القائمة' : c === 0 ? 'الموقع غير مدعوم على هذا الجهاز' : (c === 1 ? 'إذن الموقع مرفوض. اسمح به للتطبيق من إعدادات الجوال، أو اختر مدينة' : 'تعذّر تحديد الموقع. فعّل خدمة الموقع (GPS) وأعد المحاولة، أو اختر مدينة'); }
  function setLocFromPos(pos) {
    var la = +pos.coords.latitude.toFixed(4), lo = +pos.coords.longitude.toFixed(4), best = null, bd = 1e9, g = G(), tz;
    P.CITIES.forEach(function (c) { var dd = P.distanceKm(la, lo, c.lat, c.lng); if (dd < bd) { bd = dd; best = c; } });
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { tz = g.loc.tz; }
    g.loc = { mode: 'gps', name: best && bd < 40 ? best.name : 'موقعي الحالي', lat: la, lng: lo, tz: tz || g.loc.tz, acc: (pos.coords.accuracy > 0 ? Math.round(pos.coords.accuracy) : null), at: Date.now() };
    if (!g.methodUser) g.method = best && bd < 600 ? best.method : 'MuslimWorldLeague';
    save();
  }
  function useGPS(precise) {
    var tok = ++gpsTok; locSheet('busy');
    geoLocate(function (pos) { if (tok !== gpsTok) return; setLocFromPos(pos); closeAllSheets(); afterSettingsChange(); toast('تم تحديد موقعك: ' + G().loc.name); route(true); },
      function (c) { if (tok !== gpsTok) return; if (document.querySelector('.sheet.locsh')) locSheet('', geoMsg(c)); else toast(geoMsg(c)); }, precise);
  }
  function closeAllSheets() { [].forEach.call(document.querySelectorAll('.sheet'), function (s) { s.remove(); }); }
  function startPreview(id) {
    var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var tid = id === 'auto' ? 'aqsa' : id, th = T.BY_ID[tid]; if (!th) return;
    PREV = { id: id, tid: tid, hash: location.hash }; curTheme = tid;
    setThemeAttr(tid);
    var bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(); bridge('setBarColor', bg, th.dark);
    viewHome();
    var b = document.createElement('div'); b.id = 'pvbar';
    b.innerHTML = '<div class="pvt"><b>' + esc(id === 'auto' ? 'تلقائي' : th.name) + '</b><small>معاينة كاملة · هكذا سيظهر التطبيق</small></div>' + (th.custom ? '<button class="btn ghost" data-act="thcust" data-id="' + esc(tid) + '">تخصيص</button>' : '') + '<button class="btn ghost" data-act="prevback">رُجُوع</button><button class="btn" data-act="prevok">اعتماد</button>';
    document.body.appendChild(b);
  }
  function endPreview(ok) {
    var pv = PREV; if (!pv) return; PREV = null;
    var b = $('#pvbar'); if (b) b.remove();
    if (ok) { G().theme = pv.id; save(); toast('تم اعتماد الثيم'); }
    applyTheme(); location.hash = '#/themes'; route();
  }
  /* ورقة «ما الجديد» مرة واحدة لمن حدّث من نسخة قديمة (حُذفت خطأً في v109 وأُعيدت في v114): أهم ما تغيّر + تفعيل الطقس + رابط للسجل الكامل */
  function whatsNew() {
    var o = $('.sheet'); if (o) o.remove();
    var el = document.createElement('div'), pts = [
      ['أذان الحرم المكي', 'صوت واحد مدمج للأذان والفجر، وشاشة أذان لكل صلاة، ويمكنك رفع صوتك الخاص.'],
      ['الرئيسية الجديدة', 'سماء تتحرك مع وقتك، وألوان تتدرّج مع الفجر والنهار والغروب والليل.'],
      ['الرجوع خطوة خطوة', 'زر الرجوع يعيدك إلى الصفحة التي جئت منها وعند نفس مكانك.']];
    el.className = 'sheet h2sheet';
    el.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div class="dtitle" style="font-size:18px">ما الجديد</div>' +
      pts.map(function (p) { return '<div class="card" style="padding:12px 14px"><b style="color:var(--ac)">' + p[0] + '</b><div style="font-size:13px;line-height:1.8;color:var(--mu);margin-top:2px">' + p[1] + '</div></div>'; }).join('') +
      (G().net ? '' : '<button class="btn ghost" data-act="wnnet">تفعيل الطقس في الرئيسية<span style="display:block;font-size:13px;font-weight:600;opacity:.8">يُرسَل موقعك التقريبي إلى Open-Meteo وBigDataCloud · يمكن إيقافه من الإعدادات</span></button>') +
      '<button class="btn ghost" data-act="whatsnew">عرض كل ما تغيّر</button><button class="btn" data-act="closesheet">ابدأ</button></div>';
    $('#app').appendChild(el);
  }
  /* صفحة «ما الجديد»: السجل الكامل + التنبيهات (البيانات في js/whatsnew.js) */
  function viewWhatsNew() {
    var W = window.WHATSNEW || { notes: [], log: [] };
    var out = '<div class="top"><a class="ibtn" href="#/settings" aria-label="رجوع">' + svg('back') + '</a><h1>ما الجديد<span class="sub">كل ما تغيّر في التطبيق</span></h1><span style="width:46px"></span></div>';
    out += '<div class="sectitle">تنبيهات مهمة</div><div class="card wnn">' + W.notes.map(function (n) { return '<div><b>' + esc(n[0]) + '</b><p>' + esc(n[1]) + '</p></div>'; }).join('') + '</div>';
    W.log.forEach(function (L, i) { out += '<div class="sectitle">الإصدار ' + esc(L.v) + (i === 0 ? ' · الحالي' : '') + '</div><div class="card wnl">' + L.items.map(function (p) { return '<div><b>' + esc(p[0]) + '</b><p>' + esc(p[1]) + '</p></div>'; }).join('') + '</div>'; });
    mount(out, { tab: 'settings' });
  }
  function closeSheet() { var s = $('.sheet'); if (s) s.remove(); }
  /* اختصار صوت العدّ: يظهر مع كل زر فيه عدّاد (الأذكار، السبحة). نفس إعداد «أصوات اللمس» العام. */
  function soundSheet() {
    closeSheet(); var g = G(); g.sfx = g.sfx || {}; var sx = g.sfx, on = sx.on !== false && sx.bead !== false, v = typeof sx.vol === 'number' ? sx.vol : 0.5;
    var el = document.createElement('div'); el.className = 'sheet h2sheet';
    el.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div class="dtitle" style="font-size:16px">صوت العدّ</div>' +
      '<div class="kv"><div class="l"><b>صوت النقرة</b><span>نقرة خافتة مع كل عدّة</span></div><button class="sw" role="switch" data-ss="on" aria-checked="' + on + '" aria-label="صوت النقرة"></button></div>' +
      '<div class="kv" style="display:block"><div class="l"><b>مستوى الصوت</b></div><div class="chips" style="margin-top:8px">' + [[0.25, 'خافت جدًا'], [0.5, 'خافت'], [0.75, 'متوسط'], [1, 'واضح']].map(function (q) { return '<button type="button" class="chip' + (Math.abs(v - q[0]) < 0.01 ? ' on' : '') + '" data-ss="v" data-v="' + q[0] + '">' + q[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="kv"><div class="l"><b>الاهتزاز</b><span>اهتزازة خفيفة مع كل عدّة</span></div><button class="sw" role="switch" data-ss="hp" aria-checked="' + ((g.hapticMode || 'all') === 'all') + '" aria-label="الاهتزاز"></button></div>' +
      '<p class="p2note" style="margin:8px 0 0">مستوى الصوت مشترك مع بقية أصوات التطبيق في الإعدادات.</p></div>';
    el.addEventListener('click', function (e) {
      if (e.target === el) { el.remove(); return; } var b = e.target.closest('[data-ss]'); if (!b) return; e.stopPropagation(); var k = b.getAttribute('data-ss');
      if (k === 'on') { var now = !(sx.on !== false && sx.bead !== false); if (now) { sx.on = true; sx.bead = true; } else sx.bead = false; b.setAttribute('aria-checked', now); save(); if (now && window.Sfx) Sfx.play('bead', true); }
      else if (k === 'hp') { var h = (g.hapticMode || 'all') !== 'all'; g.hapticMode = h ? 'all' : 'off'; b.setAttribute('aria-checked', h); save(); }
      else if (k === 'v') { sx.vol = +b.getAttribute('data-v'); save(); [].forEach.call(el.querySelectorAll('[data-ss="v"]'), function (c) { c.classList.toggle('on', c === b); }); if (window.Sfx) Sfx.play('bead', true); }
    }, true);
    $('#app').appendChild(el);
  }

  /* ---------------- QIBLA ---------------- */
  function adhanReady() {
    var st = bridge('adhanState'); if (typeof st !== 'string') return '';
    var p = st.split(','), bad = [];
    if (p[0] === '0') bad.push(['الإشعارات مغلقة للتطبيق، لن يظهر الأذان.', 'sysnotif', 'فتح إعدادات الإشعارات']);
    if (p[1] === '0') bad.push(['المنبّهات الدقيقة غير مسموحة، قد يتأخر الأذان أو لا يعمل.', 'openexact', 'السماح بالمنبّهات الدقيقة']);
    if (p[2] === '0') bad.push(['النظام قد يوقف التطبيق في الخلفية ويمنع الأذان.', 'openbatt', 'استثناء التطبيق من توفير البطارية']);
    if (!bad.length) return '<div style="padding:8px 4px;font-size:13px;color:var(--ac)">جاهزية الأذان: الإشعارات والمنبّهات والبطارية سليمة.</div>';
    return '<div style="padding:10px 4px;font-size:13px;line-height:1.9;color:#E8836B">لكي يعمل الأذان والهاتف مغلق:' + bad.map(function (b) { return '<div style="margin-top:6px">• ' + b[0] + ' <button class="chip" style="flex:none" data-act="' + b[1] + '">' + b[2] + '</button></div>'; }).join('') + '<div style="margin-top:8px;color:var(--mu);font-size:13px">في سامسونج: الإعدادات ← البطارية ← حدود استخدام البطارية في الخلفية ← أضف التطبيق إلى «التطبيقات التي لا تنام أبدًا».</div></div>';
  }
  /* موضع الشمس (سمت وارتفاع) بحساب فلكي لا يعتمد على حسّاس البوصلة */
  function sunPos(date, lat, lng) {
    var rad = Math.PI / 180, d = date.getTime() / 864e5 + 2440587.5 - 2451545.0;
    var g = (357.529 + 0.98560028 * d) % 360, q = (280.459 + 0.98564736 * d) % 360;
    var L = q + 1.915 * Math.sin(g * rad) + 0.020 * Math.sin(2 * g * rad), e = 23.439 - 0.00000036 * d;
    var RA = Math.atan2(Math.cos(e * rad) * Math.sin(L * rad), Math.cos(L * rad)) / rad, dec = Math.asin(Math.sin(e * rad) * Math.sin(L * rad)) / rad;
    var GMST = (18.697374558 + 24.06570982441908 * d) % 24, HA = (((GMST * 15 + lng - RA) % 360) + 540) % 360 - 180;
    var alt = Math.asin(Math.sin(lat * rad) * Math.sin(dec * rad) + Math.cos(lat * rad) * Math.cos(dec * rad) * Math.cos(HA * rad)) / rad;
    var az = Math.atan2(-Math.sin(HA * rad), Math.tan(dec * rad) * Math.cos(lat * rad) - Math.sin(lat * rad) * Math.cos(HA * rad)) / rad;
    return { az: (az + 360) % 360, alt: alt };
  }
  function sunQiblaHtml(q) {
    var g = G(), sp = sunPos(new Date(), g.loc.lat, g.loc.lng);
    if (sp.alt < 4) return '<div style="color:var(--mu);font-size:13px;line-height:1.9">الشَّمْسُ غَيْرُ ظَاهِرَةٍ الْآن (لَيْلٌ أَوْ قُرْبَ الْأُفُق). هَذِهِ الطَّرِيقَةُ تَعْمَلُ نَهَارًا وَالشَّمْسُ ظَاهِرَة.</div>';
    var d = ((q - sp.az + 540) % 360) - 180, a = Math.abs(d), txt;
    if (a < 3) txt = 'الْقِبْلَةُ الْآنَ فِي اتِّجَاهِ الشَّمْسِ تَمَامًا';
    else if (a > 177) txt = 'وَاجِهِ الشَّمْسَ، وَالْقِبْلَةُ خَلْفَكَ تَمَامًا';
    else txt = 'قِفْ مُوَاجِهًا الشَّمْسَ، ثُمَّ اسْتَدِرْ <b style="color:var(--ac)">' + ar(Math.round(a)) + '°</b> إِلَى ' + (d > 0 ? 'الْيَمِين' : 'الْيَسَار') + '، فَتَكُونَ الْقِبْلَةُ أَمَامَك';
    var dial = '<svg viewBox="0 0 120 120" width="108" height="108" aria-hidden="true" style="flex:none"><circle cx="60" cy="60" r="46" fill="none" stroke="var(--bd)" stroke-width="2"/><circle cx="60" cy="14" r="8" fill="#F2C24B"/><g stroke="#F2C24B" stroke-width="2" stroke-linecap="round"><path d="M60 1v3M47 5l1.500 2.600M73 5l-1.500 2.600"/></g><circle cx="60" cy="60" r="4" fill="var(--tx)"/><g transform="rotate(' + d.toFixed(1) + ' 60 60)"><path d="M60 60V22" stroke="var(--ac)" stroke-width="3.500" stroke-linecap="round"/><path d="M60 14l7 12H53z" fill="var(--ac)"/><rect x="53" y="28" width="14" height="12" rx="2" fill="var(--tx)" stroke="var(--ac)" stroke-width="1.500"/></g></svg>';
    return '<div style="display:flex;gap:14px;align-items:center">' + dial + '<div style="font-size:14.500px;line-height:2">' + txt + '<div style="font-size:13px;color:var(--mu);line-height:1.8;margin-top:4px">سَمْتُ الشَّمْسِ ' + ar(Math.round(sp.az)) + '° · ارْتِفَاعُهَا ' + ar(Math.round(sp.alt)) + '° · لَا تَنْظُرْ إِلَى الشَّمْسِ مُبَاشَرَةً، وَاسْتَعِنْ بِاتِّجَاهِ ظِلِّك (الظِّلُّ عَكْسُ الشَّمْس)</div></div></div>';
  }
  var QTAB = 'compass';
  function q2dir(q) { var D = ['شمال', 'شمال شرق', 'شرق', 'جنوب شرق', 'جنوب', 'جنوب غرب', 'غرب', 'شمال غرب']; return D[Math.round(q / 45) % 8]; }
  function q2watch(q) {
    var c = $('#compass'), dl = $('#dial'), sub = $('#q2sub'), top = $('#q2top'), dg = $('#qdeg'); if (!c || !dl) return;
    var m = /rotate\((-?[\d.]+)deg\)/.exec(dl.style.transform || ''); if (!m) return;
    var head = ((-parseFloat(m[1])) % 360 + 360) % 360, d = ((q - head + 540) % 360) - 180, ok = Math.abs(d) < 4;
    [].forEach.call(dl.querySelectorAll('.q2l'), function (t) { var an = +t.getAttribute('data-a'); t.setAttribute('transform', 'rotate(' + an + ' 160 160) rotate(' + (head - an).toFixed(1) + ' 160 ' + t.getAttribute('data-y') + ')'); });
    var arc = $('#q2arc'); if (arc) { var rr = d * Math.PI / 180, R = 146, x2 = 160 + R * Math.sin(rr), y2 = 160 - R * Math.cos(rr); arc.setAttribute('d', ok ? '' : 'M160 14A' + R + ' ' + R + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1)); }
    if (ok !== c.classList.contains('ok')) { c.classList.toggle('ok', ok); if (ok) buzz(30, true); }
    if (dg) { dg.textContent = ok ? 'أنت تواجه القبلة' : ar(Math.round(q)) + '°'; dg.className = ok ? 'ok' : ''; }
    if (sub) sub.innerHTML = ok ? ar(Math.round(q)) + '° ' + q2dir(q) : q2dir(q) + ' · استدر <b style="color:var(--ac)">' + ar(Math.round(Math.abs(d))) + '°</b> إلى ' + (d > 0 ? 'اليمين' : 'اليسار');
    if (top && QTAB === 'compass') top.textContent = ok ? 'أنت في الاتجاه الصحيح' : 'أدر الجوال حتى تصير الإبرة في الأعلى';
  }
  /* v104: صفحة القبلة تطلب الموقع الدقيق وحدها عند كل فتح (لا تعتمد على موقع محفوظ قد يكون مدينة من القائمة أو قديمًا).
     النتيجة في g.qloc وتُستعمل للقبلة فقط، ولا تغيّر موقع مواقيت الصلاة. */
  var QFIXT = 0, QBUSY = false, QTRY = 0, QERR = 0;
  function qLoc() { var g = G(), ql = g.qloc; return ql && typeof ql.lat === 'number' && Date.now() - ql.at < 12 * 3600e3 && Date.now() >= ql.at - 60e3 ? ql : null; }
  function qAutoFix(force) {
    if (QBUSY) return; if (!force && Date.now() - QFIXT < 120000) return;
    QBUSY = true; QFIXT = Date.now(); if (force) QTRY = 0; var st = $('#qlst'); if (st) st.textContent = 'جارٍ تحديد موقعك الدقيق…';
    geoLocate(function (pos) {
      QBUSY = false; QERR = 0; var g = G(), old = g.qloc, acc = pos.coords.accuracy > 0 ? Math.round(pos.coords.accuracy) : null;
      if (old && Date.now() - old.at < 10 * 60e3 && old.acc && acc && acc > old.acc * 1.5) { if (/^#\/qibla/.test(location.hash)) route(true); return; }   // لا نستبدل قراءة أدق بأضعف
      g.qloc = { lat: +pos.coords.latitude.toFixed(5), lng: +pos.coords.longitude.toFixed(5), acc: acc, at: Date.now() }; save();
      if (acc && acc > 150 && QTRY < 2) { QTRY++; setTimeout(function () { QFIXT = 0; if (/^#\/qibla/.test(location.hash)) qAutoFix(false); }, 6000); }
      if (/^#\/qibla/.test(location.hash)) route(true);
      if (force) toast('تم تحديد موقعك الدقيق' + (acc ? ' (±' + ar(acc) + ' م)' : ''));
    }, function (c) { QBUSY = false; QERR = c || 2; var st2 = $('#qlst'); if (st2) st2.textContent = c === 1 ? 'إذن الموقع مرفوض للتطبيق' : 'تعذّر تحديد الموقع الآن'; if (force) toast(geoMsg(c)); }, true);
  }
  function viewQibla() {
    var g = G(), QL = qLoc(), L = QL || g.loc, q = P.qiblaBearing(L.lat, L.lng), dist = P.distanceKm(L.lat, L.lng, P.KAABA.lat, P.KAABA.lng);
    var ticks = '', k2; for (k2 = 0; k2 < 72; k2++) { var l2 = k2 % 6 === 0 ? 13 : 6; ticks += '<line x1="160" y1="14" x2="160" y2="' + (14 + l2) + '" transform="rotate(' + k2 * 5 + ' 160 160)" stroke="var(--mu)" stroke-opacity="' + (k2 % 6 === 0 ? .9 : .45) + '" stroke-width="' + (k2 % 6 === 0 ? 1.8 : 1) + '"/>'; }
    var nums = ''; for (k2 = 30; k2 < 360; k2 += 30) if (k2 % 90) nums += '<text x="160" y="50" text-anchor="middle" fill="var(--mu)" font-size="11" font-family="Cairo" class="q2l" data-a="' + k2 + '" data-y="46" transform="rotate(' + k2 + ' 160 160)">' + k2 + '</text>';
    var card = [['N', 0, '#F2857A'], ['E', 90, 'var(--tx)'], ['S', 180, 'var(--tx)'], ['W', 270, 'var(--tx)']].map(function (c) { return '<text x="160" y="56" text-anchor="middle" fill="' + c[2] + '" font-size="17" font-weight="800" font-family="Cairo" class="q2l" data-a="' + c[1] + '" data-y="50" transform="rotate(' + c[1] + ' 160 160)">' + c[0] + '</text>'; }).join('');
    var hd = window.Pages2 ? window.Pages2.head('القبلة', '<span id="q2top">' + (QTAB === 'sun' ? 'بالشمس: لا تحتاج حسّاس البوصلة' : 'أدر الجوال حتى تصير الإبرة في الأعلى') + '</span>', '<button class="ibtn" data-act="locsheet" aria-label="تغيير الموقع">' + svg('pin') + '</button>', window.Pages2.seg ? window.Pages2.seg('qibla') : '') : '<div class="top"><span style="width:46px"></span><h1>القبلة</h1><span style="width:46px"></span></div>';
    /* v104: اتجاه القبلة يُحسب من إحداثيات الموقع. إن كان الموقع «مدينة من القائمة» فالإحداثيات مركز المدينة لا مكان المستخدم:
       قرب مكة (أقل من 100 كم) الخطأ كبير جدًا (ومركز «مكة المكرمة» في القائمة هو الحرم نفسه)، فلا نعرض اتجاهًا أصلًا حتى يُحدَّد الموقع الدقيق. */
    var exact = !!QL || g.loc.mode === 'gps', QNEAR = 100;
    if (!exact && dist < QNEAR) {
      mount(hd + '<div class="card qneed" id="qneed"><b>القبلة تحتاج موقعك الدقيق</b>' +
        '<button class="btn" data-act="gpsq">' + svg('pin') + ' تحديد موقعي الدقيق الآن</button>' +
        '<p>موقعك في التطبيق محدَّد باسم المدينة «' + esc(strip(g.loc.name || '')) + '»، لا بمكانك الفعلي. وأنت قريب من مكة المكرمة، يتغيّر اتجاه القبلة كثيرًا من حيّ إلى حيّ، فلا يصحّ تقديره من اسم المدينة، ولن نعرض لك اتجاهًا قد يكون خاطئًا.</p>' +
        '<small id="qlst">' + (QBUSY ? 'جارٍ تحديد موقعك الدقيق…' : (QERR === 1 ? 'إذن الموقع مرفوض للتطبيق. اسمح به من إعدادات الهاتف ثم اضغط الزر.' : '')) + '</small>' +
        '<small>يُستعمل موقعك لحساب الاتجاه داخل جهازك فقط. شغّل خدمة الموقع (GPS)، ويفضَّل أن تكون في مكان مكشوف.</small></div>', { tab: 'qibla' });
      qAutoFix(false);
      return;
    }
    var e10 = Math.atan(10 / Math.max(dist, 1)) * 180 / Math.PI, eAcc = exact && L.acc ? Math.atan((L.acc / 1000) / Math.max(dist, 0.05)) * 180 / Math.PI : 0;
    var out = hd + '<div class="q2tabs" role="tablist"><button type="button" role="tab" data-act="qtab" data-t="compass" class="' + (QTAB === 'compass' ? 'on' : '') + '">البوصلة</button><button type="button" role="tab" data-act="qtab" data-t="sun" class="' + (QTAB === 'sun' ? 'on' : '') + '">الشمس</button></div>';
    out += '<div id="q2c"' + (QTAB === 'sun' ? ' hidden' : '') + '><div class="compass q2" id="compass"><div class="dial" id="dial"><svg viewBox="0 0 320 320" aria-hidden="true"><circle class="q2glow" cx="160" cy="160" r="120"/>' + ticks + nums + card +
      '<g transform="rotate(' + q.toFixed(2) + ' 160 160)"><path class="q2nd" d="M160 160L154 150 160 62 166 150z"/><circle class="q2kb" cx="160" cy="14" r="15"/><rect x="152" y="7" width="16" height="14" rx="3" fill="none" class="q2ks" stroke-width="2"/><path d="M152 12h16" class="q2ks" stroke-width="2"/></g><circle cx="160" cy="160" r="6" fill="var(--bg)" class="q2ks" stroke-width="2.4"/></svg></div>' +
      '<svg viewBox="0 0 320 320" style="position:absolute;inset:0;pointer-events:none" aria-hidden="true"><path id="q2arc" d="" fill="none" stroke="var(--ac)" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/><path d="M152 -12l8 12 8-12" fill="none" stroke="var(--tx)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>';
    if (dist < 1) out += '<div class="card" style="text-align:center;font-weight:700;color:var(--ac)">أَنْتَ فِي الْحَرَمِ الْمَكِّيّ، وَالْكَعْبَةُ أَمَامَكَ</div>';
    if (!exact && e10 >= 0.5) out += '<div class="card qwarn" id="qwarn"><p>الاتجاه محسوب من مركز «' + esc(strip(g.loc.name || '')) + '» لا من مكانك. كل 10 كم تبعدها عن المركز قد تغيّر الاتجاه حتى ' + (e10 < 10 ? e10.toFixed(1) : Math.round(e10)) + '°.</p><button class="btn ghost" data-act="gpsq">' + svg('pin') + ' تحديد موقعي الدقيق</button></div>';
    if (exact && eAcc >= 3) out += '<div class="card qwarn" id="qwarn"><p>دقة موقعك الحالية ±' + ar(L.acc) + ' م، وأنت على بُعد ' + (dist < 10 ? dist.toFixed(1) : Math.round(dist)) + ' كم من الكعبة، فالاتجاه غير مؤكد بنحو ±' + Math.round(eAcc) + '°. اخرج لمكان مكشوف وأعد التحديد.</p><button class="btn ghost" data-act="gpsq">' + svg('pin') + ' إعادة تحديد موقعي</button></div>';
    out += '<div class="qinfo q2i"><b id="qdeg">' + ar(Math.round(q)) + '°</b><span id="q2sub">' + q2dir(q) + '</span><span id="qmsg" style="font-size:13px"></span></div>';
    out += '<div class="card" style="font-size:13px;line-height:2"><div style="display:flex;justify-content:space-between"><span style="color:var(--mu)">تبعد الكعبة</span><b>' + ar(Math.round(dist)) + ' كم</b></div><div style="display:flex;justify-content:space-between"><span style="color:var(--mu)">الانحراف المغناطيسي</span><b id="qdecl">—</b></div><div style="display:flex;justify-content:space-between"><span style="color:var(--mu)">دقة حسّاس النظام</span><b id="qacc">—</b></div><div style="display:flex;justify-content:space-between"><span style="color:var(--mu)">ثبات القراءة</span><b id="qqual">—</b></div><div style="display:flex;justify-content:space-between"><span style="color:var(--mu)">آخر معايرة</span><b id="qcalt">—</b></div><div style="display:flex;justify-content:space-between"><span style="color:var(--mu)">الضبط اليدوي</span><b id="qoff">—</b></div></div>';
    out += '<div class="card qwarn" id="qbad" hidden><p><b>قراءة البوصلة غير موثوقة الآن.</b> حسّاس الهاتف نفسه يقول إن دقته منخفضة. حرّك الهاتف في الهواء على شكل رقم 8 عدة مرات، وأبعده عن المعادن والسماعات والأغطية المغناطيسية. لا تعتمد الاتجاه حتى تختفي هذه الرسالة، أو استعمل تبويب «الشمس».</p></div>';
    out += '<div class="card qlrow"><span>الموقع المستعمل</span><b id="qlst">' + (QL ? 'موقعك الدقيق' + (QL.acc ? ' ±' + ar(QL.acc) + ' م' : '') : (g.loc.mode === 'gps' ? 'موقعك المحفوظ (GPS)' : 'مركز «' + esc(strip(g.loc.name || '')) + '»')) + '</b><button class="chip" data-act="gpsq" aria-label="إعادة تحديد موقعي">' + svg('pin') + 'تحديث</button></div>';
    out += '<button class="btn" data-act="qcal">معايرة البوصلة</button><button class="btn ghost" data-act="qadj">ضبط يدوي</button>';
    out += '<div class="card" style="font-size:13px;color:var(--mu);line-height:1.9">أَمْسِكْ الْهَاتِفَ مُسْتَوِيًا وَأَبْعِدْهُ عَنِ الْمَعَادِنِ وَالْمَغَانِطِ وَالسَّمَّاعَات. الْمَعَايَرَةُ تُحَسِّنُ ثَبَاتَ الْقِرَاءَةِ، وَيُصَحِّحُ التَّطْبِيقُ فَرْقَ الشَّمَالِ الْمَغْنَاطِيسِيِّ عَنِ الْحَقِيقِيّ تِلْقَائِيًّا.</div>';
    out += '<details class="card qdiag"><summary>معلومات للتشخيص (أرسلها عند وجود خطأ)</summary><pre id="qdg" dir="ltr">…</pre><button class="btn ghost" data-act="qdgcopy">نسخ المعلومات</button></details>';
    out += '</div><div id="q2s"' + (QTAB === 'sun' ? '' : ' hidden') + '>';
    out += '<div class="card" id="sunq">' + sunQiblaHtml(q) + '</div>';
    out += '<div class="card qsc" id="qsc"><b>معايرة البوصلة بالشمس</b><p>إن كانت بوصلة هاتفك تنحرف (غطاء مغناطيسي، حديد قريب)، صحّحها بالشمس: موضع الشمس معروف بالحساب ولا يتأثر بأي مغناطيس.</p>' +
      '<ol><li>قف في مكان مشمس والهاتف <b>مستوٍ</b> على كفّك.</li><li>أدر جسمك حتى يصير <b>رأس الهاتف نحو الشمس تمامًا</b>. للدقة: اجعل ظلّك خلفك مباشرة على امتداد الهاتف.</li><li>اضغط الزر وأنت ثابت.</li></ol>' +
      '<button class="btn" data-act="qsuncal">رأس الهاتف الآن نحو الشمس: صحِّح</button>' +
      (G().qOff ? '<div class="p2note" id="qscst">التصحيح الحالي: ' + sgn1(+G().qOff) + (G().qOffBy === 'sun' ? ' (بالشمس)' : ' (يدوي)') + '</div><button class="btn ghost" data-act="qsunclr">إلغاء التصحيح</button>' : '<div class="p2note" id="qscst">لا تصحيح مطبَّق الآن.</div>') +
      '<small>الدقة بحسب إتقانك للتوجيه، غالبًا في حدود 5°. لا تنظر إلى قرص الشمس مباشرة.</small></div>';
    out += '<div class="p2note">محسوبة لموقعك الآن · لا تنظر إلى قرص الشمس مباشرة.</div></div>';
    mount(out, { tab: 'qibla' });
    timers.push(setInterval(function () { var sq = $('#sunq'); if (sq) sq.innerHTML = sunQiblaHtml(q); }, 30000));
    timers.push(setInterval(function () { q2watch(q); }, 200));
    startCompass(q);
    qAutoFix(false);
  }
  /* ---------------- QIBLA ---------------- */
  function QW(pitchAbsDeg) { return Math.min(1, Math.max(0, (70 - pitchAbsDeg) / 20)); }
  /* v106: كود أندرويد المترجَم يمزج «اتجاه رأس الهاتف» مع «اتجاه الكاميرا الخلفية» بحسب ميل الشاشة الكلي؛ فإذا مال الهاتف جانبيًا (roll)
     انحرف الاتجاه حتى عشرات الدرجات. هنا نفكّ ذلك المزج رياضيًا من القيم التي يرسلها أندرويد (الاتجاه الممزوج h، والميل pitch، والدوران الجانبي roll)
     لنستخرج اتجاه رأس الهاتف الحقيقي، ثم نطبّق القاعدة الصحيحة QW. الاشتقاق: في إحداثيات (يمين، أمام) لرأس الهاتف،
     إسقاط ظهر الهاتف الأفقي = (−sin r, −cos r·sin p)، ووزن أندرويد w = clamp((|cos p·cos r| − 0.45)/0.35). */
  function qUnblend(h, pitchDeg, rollDeg) {
    var d = Math.PI / 180, p = pitchDeg * d, r = rollDeg * d;
    if (isNaN(p) || isNaN(r) || Math.abs(rollDeg) >= 89) return { top: h, h: h, fixed: false };
    var sx = -Math.sin(r), sy = -Math.cos(r) * Math.sin(p), n = Math.sqrt(sx * sx + sy * sy);
    if (n > 1e-6) { sx /= n; sy /= n; } else { sx = 0; sy = 0; }
    var wj = Math.min(1, Math.max(0, (Math.abs(Math.cos(p) * Math.cos(r)) - 0.45) / 0.35));
    var bx = (1 - wj) * sx, by = wj * (Math.cos(p) > 1e-6 ? 1 : 0) + (1 - wj) * sy;
    if (Math.abs(bx) < 1e-6 && Math.abs(by) < 1e-6) return { top: h, h: h, fixed: false };
    var top = (h - Math.atan2(bx, by) / d + 720) % 360;                 // اتجاه رأس الهاتف الحقيقي
    var w2 = QW(Math.abs(pitchDeg)), fx = (1 - w2) * sx, fy = w2 + (1 - w2) * sy;
    if (Math.abs(fx) < 1e-6 && Math.abs(fy) < 1e-6) return { top: top, h: top, fixed: true };
    return { top: top, h: (top + Math.atan2(fx, fy) / d + 720) % 360, fixed: true };
  }
  function qHeading(alpha, beta, gamma, prevFlat) {
    var d = Math.PI / 180, a = alpha * d, b = beta * d, g = gamma * d;
    var ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cg = Math.cos(g), sg = Math.sin(g);
    var zUp = cb * cg, az = Math.abs(zUp);
    /* مستوٍ: اتجاه رأس الهاتف. قائم: اتجاه الكاميرا الخلفية. مزج مستمر بينهما بلا قفزات */
    var xf = -sa * cb, yf = ca * cb; if (zUp < 0) { xf = -xf; yf = -yf; }
    var xu = -(ca * sg + sa * sb * cg), yu = -(sa * sg - ca * sb * cg);
    var nf = Math.sqrt(xf * xf + yf * yf), nu = Math.sqrt(xu * xu + yu * yu);
    if (nf > 1e-6) { xf /= nf; yf /= nf; } else { xf = 0; yf = 0; }
    if (nu > 1e-6) { xu /= nu; yu /= nu; } else { xu = 0; yu = 0; }
    /* v106: رأس الهاتف هو المرجع ما دام غير مرفوع بشدّة (ميل الرأس ≤ 50°)، مهما مال الهاتف جانبيًا. فوق 70° (الهاتف قائم) نأخذ اتجاه الكاميرا الخلفية. */
    var w = QW(Math.abs(Math.asin(Math.max(-1, Math.min(1, sb))) / d));
    var x = w * xf + (1 - w) * xu, y = w * yf + (1 - w) * yu;
    if (Math.abs(x) < 1e-6 && Math.abs(y) < 1e-6) return null;
    return { h: (Math.atan2(x, y) / d + 360) % 360, flat: az > 0.8 };
  }
  function circStd(a) {
    if (a.length < 5) return null; var sx = 0, sy = 0, i;
    for (i = 0; i < a.length; i++) { sx += Math.cos(a[i] * Math.PI / 180); sy += Math.sin(a[i] * Math.PI / 180); }
    var R = Math.sqrt(sx * sx + sy * sy) / a.length; if (R > 0.999999) return 0;
    return Math.sqrt(-2 * Math.log(R)) * 180 / Math.PI;
  }
  function sgn1(v) { return '\u200E' + (v > 0 ? '+' : (v < 0 ? '−' : '')) + Math.abs(v).toFixed(1) + '°'; }

  function startCompass(q) {
    var g = G(), dial = $('#dial'), msg = $('#qmsg'), sm = null, okShown = false, evSeen = false, bound = false, gotAbs = false, flat;
    var decl = 0; try { decl = window.Geomag ? window.Geomag.declination(g.loc.lat, g.loc.lng, new Date()) : 0; } catch (e) { decl = 0; }
    var hist = [], lastNoOff = null, lastQ = 0, cal = null, lastT = 0, vx = null, vy = null, lastRaw = null, lastNat = null, lastPit = null, lastRol = null, lastWeb = null;
    function paintDiag() {
      var el = $('#qdg'); if (!el) return; var QL2 = qLoc(), L2 = QL2 || g.loc, f1 = function (x) { return x == null || isNaN(x) ? '-' : (+x).toFixed(1); };
      var dK = P.distanceKm(L2.lat, L2.lng, P.KAABA.lat, P.KAABA.lng), an = /Android ([\d.]+)/.exec(navigator.userAgent), cv = /Chrome\/([\d.]+)/.exec(navigator.userAgent);
      var t = ['app=v118 src=' + (nat ? 'native' : (evSeen ? 'web' : 'none')), 'nat=' + f1(lastNat) + ' pitch=' + f1(lastPit) + ' roll=' + f1(lastRol) + ' web=' + f1(lastWeb), 'raw=' + f1(lastRaw) + ' decl=' + f1(decl) + ' true=' + f1(lastNoOff) + ' off=' + f1(offv()),
        'sysacc=' + nacc + ' est=' + f1(nhacc) + ' std=' + f1(circStd(hist)) + ' flat=' + (flat === true ? 1 : flat === false ? 0 : '-'),
        'qibla=' + f1(q) + ' dist=' + dK.toFixed(2) + 'km', 'loc=' + (QL2 ? 'fix' : g.loc.mode) + ' ' + (+L2.lat).toFixed(4) + ',' + (+L2.lng).toFixed(4) + ' acc=' + (L2.acc || '-') + ' age=' + (L2.at ? Math.round((Date.now() - L2.at) / 60000) + 'm' : '-'),
        'saved=' + g.loc.mode + ' ' + (+g.loc.lat).toFixed(4) + ',' + (+g.loc.lng).toFixed(4), 'scr=' + ((screen.orientation && screen.orientation.angle) || 0) + ' android=' + (an ? an[1] : '-') + ' wv=' + (cv ? cv[1] : '-')].join('\n');
      el.textContent = t; window.__qdiag = t;
    }
    var dEl = $('#qdecl'), qEl = $('#qqual'), oEl = $('#qoff'), cEl = $('#qcalt');
    function offv() { return +G().qOff || 0; }
    function paintStat() {
      if (dEl) dEl.textContent = sgn1(decl);
      if (oEl) oEl.textContent = offv() ? sgn1(offv()) + (G().qOffBy === 'sun' ? ' (بالشمس)' : '') : 'بدون';
      if (cEl) { var t = G().qCal; cEl.textContent = t ? new Date(t).toLocaleDateString('en-GB') : 'لم تُجرَ بعد'; }
    }
    function paintQual() {
      if (!qEl) return; var s = circStd(hist);
      if (s == null) { qEl.textContent = '—'; qEl.style.color = ''; return; }
      var lbl = s < 1.5 ? 'ممتازة' : (s < 3 ? 'جيدة' : 'ضعيفة — عايِر البوصلة');
      qEl.textContent = lbl + ' (\u200E±' + s.toFixed(1) + '°)'; qEl.style.color = s < 3 ? 'var(--ac)' : '#E8836B';
    }
    var nat = false, nacc = -1, nhacc = -1, natTimer = null, natDecl = null;
    function onEv(e) {
      var hd = null, r;
      if (nat) { try { if (e.type === 'deviceorientationabsolute' && e.alpha != null) { var rw = qHeading(e.alpha, e.beta, e.gamma, flat); if (rw) lastWeb = rw.h; } } catch (eW) {} return; }
      if (typeof e.webkitCompassHeading === 'number') hd = e.webkitCompassHeading;
      else if (e.alpha != null && e.beta != null && e.gamma != null && (e.type === 'deviceorientationabsolute' || (!gotAbs && e.absolute === true))) {
        if (e.type === 'deviceorientationabsolute') gotAbs = true;
        r = qHeading(e.alpha, e.beta, e.gamma, flat); if (!r) return; flat = r.flat; hd = r.h;
        if (cal) cal.feed(e, r);
      }
      if (hd == null) return;
      proc(hd);
    }
    function proc(hd) {
      if (flat !== false) { var ang = (screen.orientation && screen.orientation.angle) || 0; hd = (hd + ang + 360) % 360; }
      hist.push(hd); if (hist.length > 30) hist.shift();
      var nowT = Date.now(), dt = lastT ? Math.min(0.2, (nowT - lastT) / 1000) : 0.05; lastT = nowT;
      var al = 1 - Math.exp(-dt / 0.3), hr = hd * Math.PI / 180;
      if (vx == null) { vx = Math.sin(hr); vy = Math.cos(hr); } else { vx += (Math.sin(hr) - vx) * al; vy += (Math.cos(hr) - vy) * al; }
      var fh = (Math.atan2(vx, vy) * 180 / Math.PI + 360) % 360;
      var tn = (fh + decl + 360) % 360; lastNoOff = tn; window.__qTrue = { h: tn, flat: flat, at: Date.now() }; var th = (tn + offv() + 360) % 360; lastRaw = hd;
      if (sm == null) sm = th; else { var d = ((th - sm + 540) % 360) - 180; if (Math.abs(d) > 0.8) sm = (sm + d * 0.5 + 360) % 360; }
      dial.style.transform = 'rotate(' + (-sm).toFixed(1) + 'deg)';
      var diff = Math.abs(((q - sm + 540) % 360) - 180);
      var ok = diff < 3.5;
      msg.className = ok ? 'qok' : '';
      msg.textContent = ok ? 'أَنْتَ الْآنَ تُوَاجِهُ الْقِبْلَة' : 'أَدِرْ الْهَاتِفَ حَتَّى تَنْطَبِقَ عَلَامَةُ الْكَعْبَةِ عَلَى السَّهْمِ الْعُلْوِيّ';
      if (ok && !okShown) { buzz(60, true); okShown = true; } if (!ok && diff > 8) okShown = false;
      var now = Date.now(); if (now - lastQ > 600) { lastQ = now; paintQual(); paintAcc(); paintDiag(); if (dEl) dEl.textContent = sgn1(decl); }
    }
    function wrap(e) { evSeen = true; onEv(e); }
    function accLbl(a) { return a >= 3 ? 'عالية' : (a === 2 ? 'متوسطة' : (a === 1 ? 'منخفضة — عايِر البوصلة' : 'غير موثوقة — عايِر البوصلة')); }
    function paintAcc() {
      var el = $('#qacc'); if (!el) return;
      var qb = $('#qbad'); if (qb) qb.hidden = !(nat && nacc >= 0 && nacc <= 1);
      if (!nat || nacc < 0) { el.textContent = 'غير متاحة'; el.style.color = ''; return; }
      el.textContent = accLbl(nacc) + (nhacc >= 0 ? ' (\u200E±' + nhacc.toFixed(0) + '°)' : ''); el.style.color = nacc >= 2 ? 'var(--ac)' : '#E8836B';
    }
    function natPoll() {
      var t; try { t = B.compassRead(); } catch (e) { t = ''; }
      if (!t) return; var p = t.split(','); if (p.length < 7) return;
      var mh = +p[0]; nacc = +p[1]; nhacc = +p[2]; var pit = +p[3], rol = +p[4], fl = p[5] === '1'; natDecl = +p[6];
      evSeen = true; flat = fl; decl = natDecl;
      lastNat = mh; lastPit = pit; lastRol = rol;
      var ub = qUnblend(mh, pit, rol); mh = ub.h;
      var r = { h: mh, flat: fl };
      if (cal) cal.feed({ alpha: (360 - mh) % 360, beta: pit, gamma: rol }, r);
      proc(mh);
    }
    function startNative() {
      try { if (B && typeof B.compassStart === 'function' && B.compassStart(g.loc.lat, g.loc.lng)) { nat = true; natTimer = setInterval(natPoll, 40); cleanup.push(function () { clearInterval(natTimer); try { B.compassStop(); } catch (e) {} }); } } catch (e) { nat = false; }
    }
    function bind() {
      if (bound) return; bound = true;
      window.addEventListener('deviceorientationabsolute', wrap, true); window.addEventListener('deviceorientation', wrap, true);
      cleanup.push(function () { window.removeEventListener('deviceorientationabsolute', wrap, true); window.removeEventListener('deviceorientation', wrap, true); });
    }
    window.__bindCompass = function () {
      var DO = window.DeviceOrientationEvent;
      if (DO && typeof DO.requestPermission === 'function') DO.requestPermission().then(function (r) { if (r === 'granted') bind(); }).catch(function () {});
      else bind();
    };
    /* ---- معايرة v102: خطوتان بزمن محدود ونتيجة صريحة دائمًا (لا تدور بلا نهاية، ولا تتوقف صامتة) ----
       1) حركة الرقم 8 (حتى 20 ثانية، أو 35 إن كانت الحركة قليلة)  2) ثبات 3 ثوانٍ مستويًا (حتى 3 محاولات، وكل الخطوة 25 ثانية).
       النجاح يُبنى على ثبات القراءة الفعلية، لا على رقم «دقة الحسّاس» الذي تبقيه بعض الهواتف منخفضًا دائمًا.
       إن انقطعت قراءات الحسّاس ثانيتين ونصفًا يظهر تنبيه، وبعد 8 ثوانٍ تنتهي بنتيجة «لا يوجد حسّاس». */
    window.__qcal = function () {
      if ($('.sheet')) return;
      var el = document.createElement('div'); el.className = 'sheet';
      el.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div style="text-align:center;font-size:18px;font-weight:800;color:var(--ac)">معايرة البوصلة</div>' +
        '<div id="qcs" style="text-align:center;font-size:13px;font-weight:800;color:var(--mu)">الخطوة 1 من 2 · حرّك الهاتف</div>' +
        '<svg id="qc8" viewBox="0 0 200 90" style="width:100%;max-width:240px;height:auto;margin:0 auto;display:block" aria-hidden="true"><path id="q8" d="M100 45C120 5 185 5 185 45S120 85 100 45C80 5 15 5 15 45S80 85 100 45z" fill="none" stroke="var(--bd)" stroke-width="3" stroke-linecap="round"/><circle r="7" fill="var(--ac)"><animateMotion dur="4s" repeatCount="indefinite"><mpath href="#q8"/></animateMotion></circle></svg>' +
        '<div id="qcm" aria-live="polite" style="text-align:center;line-height:1.9;font-size:15px">أمسك الهاتف وحرّكه في الهواء على شكل الرقم 8 عدة مرات، مع تدوير معصمك. ابتعد عن المعادن والمغانط والسمّاعات.</div>' +
        '<div style="height:12px;border-radius:6px;background:var(--surf2);overflow:hidden"><div id="qcb" style="height:100%;width:0;background:var(--ac);transition:width .25s"></div></div>' +
        '<div id="qcp" style="text-align:center;font-size:14px;font-weight:700;color:var(--mu)">التقدّم 0%</div>' +
        '<div id="qcbtn" style="display:flex;flex-direction:column;gap:8px"><button class="btn ghost" data-act="closesheet">إلغاء</button></div></div>';
      $('#app').appendChild(el);
      var bins = {}, bmin = 999, bmax = -999, gmin = 999, gmax = -999, phase = 'move', t0 = Date.now(), lastFeed = Date.now(), p = 0, hold0 = 0, holdAll = 0, hh = [], tries = 0, best = null, warned = false;
      var B1 = el.querySelector('#qcb'), P1 = el.querySelector('#qcp'), M1 = el.querySelector('#qcm'), S1 = el.querySelector('#qcs'), BT = el.querySelector('#qcbtn');
      function goHold() { phase = 'hold'; tries = 0; best = null; holdAll = Date.now(); hold0 = 0; hh = []; buzz(40, true); S1.textContent = 'الخطوة 2 من 2 · ثبّت الهاتف'; el.querySelector('#qc8').style.display = 'none'; M1.textContent = 'ممتاز. ضع الهاتف مستويًا على سطح ثابت غير معدني، ولا تحرّكه.'; B1.style.width = '0'; P1.textContent = 'بانتظار ثبات الهاتف…'; }
      function finish(kind, sd) {
        if (phase === 'done') return; phase = 'done'; clearInterval(tk); cal = null;
        var ok = kind === 'ok', t, sub = '';
        if (ok) { G().qCal = Date.now(); save(); buzz([40, 60, 40], true); t = 'تمّت المعايرة · القراءة ' + (sd < 1.5 ? 'ممتازة' : 'جيدة') + ' (‎±' + sd.toFixed(1) + '°)'; sub = nat && nacc >= 0 && nacc < 2 ? 'القراءة ثابتة، لكن الهاتف يبلّغ أن دقة حسّاسه منخفضة. للاطمئنان قارن بمحراب مسجد قريب أو بطريقة الشمس.' : 'أبقِ الهاتف بعيدًا عن المعادن والمغانط عند تحديد القبلة.'; }
        else if (kind === 'unstable') { t = 'لم تثبت القراءة' + (sd != null ? ' (‎±' + sd.toFixed(1) + '°)' : ''); sub = 'الأغلب أن معدنًا أو مغناطيسًا قريب: غطاء هاتف مغناطيسي، سمّاعة، طاولة حديد، أو سيارة. ابتعد وأعد المعايرة، أو حدّد القبلة بطريقة الشمس فهي لا تحتاج الحسّاس.'; }
        else if (kind === 'nosensor') { t = 'لا تصل قراءات من حسّاس البوصلة'; sub = 'قد لا يكون في هذا الهاتف حسّاس بوصلة، أو أنه متوقف. حدّد القبلة بطريقة الشمس.'; }
        else if (kind === 'notflat') { t = 'لم يُوضع الهاتف مستويًا'; sub = 'ضع الهاتف على سطح أفقي ثابت وشاشته للأعلى، ثم أعد المعايرة.'; }
        else { t = 'لم ألحظ حركة كافية'; sub = 'حرّك الهاتف على شكل الرقم 8 بحركة واسعة مع تدوير المعصم، ثم أعد المعايرة.'; }
        S1.textContent = ok ? 'انتهت المعايرة' : 'لم تكتمل المعايرة'; el.querySelector('#qc8').style.display = 'none';
        M1.innerHTML = '<b id="qcres" data-kind="' + kind + '" style="display:block;font-size:17px;color:' + (ok ? 'var(--ac)' : '#E8836B') + '">' + t + '</b>' + sub;
        B1.style.width = ok ? '100%' : '0'; P1.textContent = '';
        BT.innerHTML = (ok ? '' : '<button class="btn" id="qcagain">أعد المعايرة</button>') + '<button class="btn ghost" id="qcsun">طريقة الشمس</button><button class="btn ghost" data-act="closesheet">' + (ok ? 'تم' : 'إغلاق') + '</button>';
        var ag = el.querySelector('#qcagain'); if (ag) ag.onclick = function () { el.remove(); window.__qcal(); };
        el.querySelector('#qcsun').onclick = function () { el.remove(); var sb = document.querySelector('.q2tabs [data-t=sun]'); if (sb) sb.click(); };
        paintStat();
      }
      var tk = setInterval(function () {
        if (!document.body.contains(el)) { clearInterval(tk); cal = null; return; }
        var now = Date.now(), idle = now - lastFeed;
        if (idle > 8000) { finish('nosensor'); return; }
        if (idle > 2500) { if (!warned) { warned = true; P1.textContent = 'لا تصل قراءات من الحسّاس الآن… حرّك الهاتف قليلًا'; } return; }
        if (warned) warned = false;
        if (phase === 'move') { var el2 = now - t0; if (el2 > 20000 && p >= 0.5) goHold(); else if (el2 > 35000) finish('nomove'); }
        else if (phase === 'hold') {
          if (now - holdAll > 25000) { finish(best != null ? 'unstable' : 'notflat', best); return; }
          if (hold0) { var h = Math.min(1, (now - hold0) / 3000); B1.style.width = Math.round(h * 100) + '%'; P1.textContent = 'اثبت… ' + Math.max(1, Math.ceil(3 - (now - hold0) / 1000)); }
        }
      }, 250);
      cal = {
        feed: function (e, r) {
          if (!document.body.contains(el) || phase === 'done') { clearInterval(tk); cal = null; return; }
          lastFeed = Date.now();
          if (phase === 'move') {
            bins[Math.floor(((e.alpha % 360) + 360) % 360 / 45)] = 1; bmin = Math.min(bmin, e.beta); bmax = Math.max(bmax, e.beta); gmin = Math.min(gmin, e.gamma); gmax = Math.max(gmax, e.gamma);
            var pa = Math.min(1, Object.keys(bins).length / 5), pb = Math.min(1, (bmax - bmin) / 50), pg = Math.min(1, (gmax - gmin) / 50); p = (pa + pb + pg) / 3;
            B1.style.width = Math.round(p * 100) + '%'; P1.textContent = 'التقدّم ' + Math.round(p * 100) + '%';
            if (p >= 0.999) goHold();
          } else if (phase === 'hold') {
            if (!r.flat) { if (hold0) { hold0 = 0; hh = []; B1.style.width = '0'; } P1.textContent = 'الهاتف مائل: ضعه مستويًا وشاشته للأعلى'; return; }
            if (!hold0) { hold0 = Date.now(); hh = []; }
            if (Date.now() - hold0 >= 500) hh.push(r.h);
            if (Date.now() - hold0 >= 3000) {
              var sd = circStd(hh); if (sd != null && (best == null || sd < best)) best = sd;
              if (sd != null && sd < 2.5) finish('ok', sd);
              else { tries++; if (tries >= 3) finish('unstable', best); else { hold0 = 0; hh = []; B1.style.width = '0'; M1.textContent = 'القراءة غير مستقرة' + (sd != null ? ' (‎±' + sd.toFixed(1) + '°)' : '') + '. أبعد الهاتف عن أي معدن وأبقه ساكنًا · محاولة ' + (tries + 1) + ' من 3'; } }
            }
          }
        }
      };
      cleanup.push(function () { clearInterval(tk); cal = null; });
    };
    /* ---- ضبط يدوي بمقابلة اتجاه قبلة معروف ---- */
    window.__qadj = function () {
      if ($('.sheet')) return;
      var el = document.createElement('div'); el.className = 'sheet';
      el.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div style="text-align:center;font-size:18px;font-weight:800;color:var(--ac)">ضَبْطٌ يَدَوِيّ</div>' +
        '<div style="line-height:1.9;font-size:14px;color:var(--mu);text-align:center">قِفْ مُوَاجِهًا اتِّجَاهَ قِبْلَةٍ تَعْرِفُهُ يَقِينًا، كَمِحْرَابِ مَسْجِدٍ قَرِيبٍ، وَأَمْسِكْ الْهَاتِفَ مُسْتَوِيًا بِاتِّجَاهِهِ، ثُمَّ اضْغَطْ «اعْتَمِدْ هَذَا الِاتِّجَاه». يُحْفَظُ الْفَرْقُ وَيُطْرَحُ مِنْ كُلِّ قِرَاءَة.</div>' +
        '<div style="line-height:1.8;font-size:13px;color:var(--mu);text-align:center">تنبيه: بوصلة الهاتف تتأثر بحديد المباني والأجهزة، فقد يتغيّر الانحراف من مكان لآخر. التصحيح يصلح للمكان الذي ضبطته فيه. في مكان آخر تأكد منه أو أعد الضبط.</div>' +
        '<div id="qac" style="text-align:center;font-weight:800;font-size:16px"></div>' +
        '<button class="btn" data-act="qadjok">اعْتَمِدْ هَذَا الِاتِّجَاه</button>' +
        '<div style="display:flex;gap:8px"><button class="btn ghost" style="flex:1" data-act="qadjm">−1°</button><button class="btn ghost" style="flex:1" data-act="qadjp">+1°</button><button class="btn ghost" style="flex:1" data-act="qadjz">إِلْغَاءُ الضَّبْط</button></div>' +
        '<button class="btn ghost" data-act="closesheet">إِغْلَاق</button></div>';
      $('#app').appendChild(el);
      function show() { var o = $('#qac'); if (o) o.textContent = 'الضَّبْطُ الْحَالِيّ: ' + (offv() ? sgn1(offv()) : 'بدون'); paintStat(); }
      function setOff(v) { v = ((v + 540) % 360) - 180; G().qOff = Math.round(v * 10) / 10; G().qOffBy = ''; save(); show(); }
      window.__qadjA = function (k) {
        if (k === 'ok') {
          if (lastNoOff == null) { toast('لَا تُوجَدُ قِرَاءَةٌ بَعْدُ. حَرِّكِ الْهَاتِف'); return; }
          var need = ((q - lastNoOff + 540) % 360) - 180;
          /* v107: فرق كبير = بوصلة الهاتف منحرفة فعلًا (غطاء مغناطيسي، خلل حسّاس). لا نرفض، بل نطلب تأكيدًا صريحًا لأن الخطأ هنا في القبلة */
          if (Math.abs(need) > 25) { confirmSheet('الفرق كبير: ' + Math.abs(need).toFixed(0) + '°. معناه أن بوصلة هاتفك منحرفة كثيرًا (غطاء مغناطيسي أو خلل في الحسّاس). لا تعتمد إلا إذا كان رأس الهاتف الآن نحو قبلة مؤكدة كمحراب مسجد. هل أنت متأكد؟', 'نعم، هذا اتجاه القبلة', function () { setOff(need); G().qOffBy = 'known'; save(); toast('تم تصحيح البوصلة ' + sgn1(need)); }); return; }
          setOff(need); toast('تَمَّ حِفْظُ الضَّبْط');
        } else if (k === 'm') setOff(offv() - 1); else if (k === 'p') setOff(offv() + 1); else if (k === 'z') { setOff(0); toast('أُلْغِيَ الضَّبْط'); }
      };
      show();
    };
    paintStat(); paintDiag(); timers.push(setInterval(paintDiag, 1000));
    startNative();
    bind();
    /* بدء التشغيل: لا نُسقط حسّاس النظام إن تأخّرت أول قراءة (بعض الهواتف تحتاج ثوانيَ). نُعلم المستخدم بما يحدث، وبعد 6 ثوانٍ نعرض البدائل.
       وأثناء العمل: إن توقفت القراءات 3 ثوانٍ نُظهر ذلك ونعيد تشغيل الحسّاس تلقائيًا. */
    var lastEvT = 0, lastRestart = 0, startedAt = Date.now(), helpShown = false;
    var _proc = proc; proc = function (hd) { lastEvT = Date.now(); if (helpShown) { helpShown = false; var sb0 = $('#sensorbtn'); if (sb0) { var nx = sb0.nextElementSibling; sb0.remove(); if (nx && nx.id !== 'sensorbtn' && /مُسْتَشْعِر|البوصلة|الشمس/.test(nx.textContent || '')) nx.remove(); } } _proc(hd); };
    function restartNative() { if (!B || typeof B.compassStart !== 'function') return; try { B.compassStop(); } catch (e) {} try { if (B.compassStart(g.loc.lat, g.loc.lng)) { nat = true; if (!natTimer) natTimer = setInterval(natPoll, 40); } } catch (e2) {} }
    var wd = setInterval(function () {
      if (!$('#dial')) { clearInterval(wd); return; }
      var now = Date.now();
      if (!lastEvT) {   /* لم تصل أي قراءة اتجاه فعلية بعد (evSeen لا يكفي: قد يصل حدث فارغ من المتصفح) */
        if (now - startedAt > 1500 && now - startedAt < 6000 && msg) msg.textContent = 'جارٍ تشغيل حسّاس البوصلة…';
        if (now - startedAt >= 6000 && !helpShown) { helpShown = true; if (msg) msg.textContent = 'لم تصل قراءة من حسّاس البوصلة'; var v = $('#view'); if (v && !$('#sensorbtn')) v.insertAdjacentHTML('beforeend', '<button id="sensorbtn" class="btn" data-act="sensor">تفعيل البوصلة</button><div style="font-size:13px;color:var(--mu);text-align:center;line-height:1.9">إن لم تتحرك البوصلة فقد لا يكون في هاتفك حسّاس بوصلة. اضغط تبويب «الشمس» في الأعلى: تحدّد به القبلة بلا حسّاس.</div>'); }
        if (now - startedAt > 3000 && now - lastRestart > 4000) { lastRestart = now; restartNative(); }
        return;
      }
      if (lastEvT && now - lastEvT > 3000) { if (msg) { msg.className = ''; msg.textContent = 'توقفت قراءات البوصلة · جارٍ إعادة تشغيل الحسّاس…'; } if (now - lastRestart > 4000) { lastRestart = now; restartNative(); } }
    }, 500);
    var t = 0; cleanup.push(function () { clearInterval(wd); });
    cleanup.push(function () { clearTimeout(t); window.__qcal = window.__qadj = window.__qadjA = null; });
  }


  /* ---------------- TASBIH ---------------- */
  var TAS = [['سُبْحَانَ اللَّهِ', 33], ['الْحَمْدُ لِلَّهِ', 33], ['اللَّهُ أَكْبَرُ', 33], ['لَا إِلَهَ إِلَّا اللَّهُ', 100], ['أَسْتَغْفِرُ اللَّهَ', 100], ['اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ', 100], ['لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', 100]];
  var TAS_LBL = ['سُبْحَانَ اللَّه', 'الْحَمْدُ لِلَّه', 'اللَّهُ أَكْبَر', 'لَا إِلَهَ إِلَّا اللَّه', 'أَسْتَغْفِرُ اللَّه', 'الصَّلَاةُ عَلَى النَّبِيِّ ﷺ', 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّه'];
  function viewTasbih() {
    if (window.Tasbih2) { try { window.Tasbih2.view({ S: function () { return S; }, G: G, save: save, mount: mount, esc: esc, ar: ar, svg: svg, buzz: buzz, toast: toast, dayKey: dayKey, TAS: TAS, TAS_LBL: TAS_LBL, strip: function (s) { return String(s || '').replace(/[\u064b-\u0652\u0670]/g, ''); } }); return; } catch (e) { try { console.error('Tasbih2', e); } catch (e2) {} } }
    var t = S.tasbih, d = t.dhikr === TAS.length ? [t.free || 'ذِكْرٌ حُرّ', t.target] : (TAS[t.dhikr] || TAS[0]);
    var out = '<div class="top"><span style="width:46px"></span><h1>السُّبْحَة<span class="sub">إجمالي اليوم والعدّ المفتوح: ' + ar(t.total) + '</span></h1><button class="ibtn" data-act="tasreset" aria-label="تصفير">' + svg('reset') + '</button></div>';
    out += '<div class="chips">' + TAS.map(function (x, i) { return '<button class="chip ' + (i === t.dhikr ? 'on' : '') + '" data-act="tasdhikr" data-i="' + i + '">' + esc(TAS_LBL[i] || x[0]) + '</button>'; }).join('') + '<button class="chip ' + (t.dhikr === TAS.length ? 'on' : '') + '" data-act="tasfree">ذِكْرٌ حُرّ</button></div>';
    out += '<div class="tas"><div class="tasname">' + esc(d[0]) + '</div><button class="tasbtn" data-act="tastap" aria-label="اضغط للتسبيح"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" fill="none" stroke="var(--bd)" stroke-width="2.500"/><circle id="tasarc" cx="50" cy="50" r="47" fill="none" stroke="var(--ac)" stroke-width="2.500" stroke-linecap="round" stroke-dasharray="295.31"/></svg><span class="n" id="tasn"></span></button>' +
      '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center"><span style="color:var(--mu)">الهدف</span>' + [33, 99, 100, 1000].map(function (n) { return '<button class="chip ' + (t.target === n ? 'on' : '') + '" style="flex:none" data-act="tastarget" data-n="' + n + '">' + ar(n) + '</button>'; }).join('') + '</div></div>';
    mount(out, { tab: 'tasbih' });
    refreshTas();
  }
  function refreshTas() {
    var t = S.tasbih, c = t.count % t.target, full = t.count > 0 && c === 0 ? t.target : c;
    $('#tasn').textContent = ar(t.count); $('#tasarc').style.strokeDashoffset = 295.31 * (1 - (full / t.target));
  }

  /* ---------------- SETTINGS ---------------- */
  function sw(act, on, label) { return '<button class="sw" role="switch" aria-checked="' + !!on + '" aria-label="' + esc(label) + '" data-act="' + act + '"></button>'; }
  function kv(l, s, ctl) { return '<div class="kv"><div class="l"><b>' + l + '</b>' + (s ? '<span>' + s + '</span>' : '') + '</div>' + ctl + '</div>'; }
  function opt(val, cur, txt) { return '<option value="' + esc(val) + '"' + (String(val) === String(cur) ? ' selected' : '') + '>' + esc(txt) + '</option>'; }

  function customAdhanBlock(n) {
    var ack = !!n.adhan.ack, hc = function (w) { try { return B.hasCustomAdhan && B.hasCustomAdhan(w); } catch (e) { return false; } };
    var rg = hc('regular'), fj = hc('fajr'), dis = ack ? '' : ' disabled style="flex:none;opacity:.45"';
    var st = ack ? ' style="flex:none"' : '';
    return '<div class="card" style="margin:10px 0;border-color:#E5A93A"><b>أَصْوَاتِي الْخَاصَّة</b>' +
      '<div style="font-size:13px;line-height:1.9;color:var(--mu);margin:6px 0 10px">يمكنك اختيار ملف صوتي من جوالك ليكون الأذان. <b style="color:var(--tx)">تنبيه:</b> أنت وحدك المسؤول عن حقوق استخدام الملف الذي تختاره، والتطبيق لا يرفعه ولا يشاركه، ويبقى على جوالك فقط.</div>' +
      '<label style="display:flex;gap:10px;align-items:flex-start;font-size:13px;line-height:1.8;margin-bottom:10px"><input type="checkbox" data-act="adack"' + (ack ? ' checked' : '') + ' style="margin-top:6px;width:20px;height:20px"> أقرّ بأنني أملك حق استخدام الصوت الذي سأختاره، وأتحمل المسؤولية كاملة عنه.</label>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
      '<button class="chip" data-act="adpick" data-w="regular"' + (ack ? st : dis) + '>' + (rg ? 'تغيير الأذان العادي' : 'اختيار الأذان العادي') + '</button>' +
      '<button class="chip" data-act="adpick" data-w="fajr"' + (ack ? st : dis) + '>' + (fj ? 'تغيير أذان الفجر' : 'اختيار أذان الفجر') + '</button>' +
      (rg ? '<button class="chip" data-act="adrm" data-w="regular" style="flex:none">حذف العادي</button>' : '') +
      (fj ? '<button class="chip" data-act="adrm" data-w="fajr" style="flex:none">حذف الفجر</button>' : '') + '</div>' +
      '<div style="font-size:13px;color:var(--mu);margin-top:8px;line-height:1.8">الحد الأقصى 15 ميغابايت. للفجر اختر أذانًا فيه «الصلاة خير من النوم». ' + (rg ? '✓ تم حفظ أذان عادي. ' : '') + (fj ? '✓ تم حفظ أذان الفجر. ' : '') + 'يُستعمل صوتك تلقائيًا بعد حفظه، واحذفه للعودة إلى أذان الحرم المكي.</div></div>';
  }

  var thTab = 'all', thEdit = false;
  function themeCat(t) { return t.custom ? 'mine' : (t.season ? 'sea' : (t.dark ? 'dark' : 'light')); }
  function confirmSheet(msg, okLabel, cb) {
    var el = document.createElement('div'); el.className = 'sheet'; el.style.zIndex = 9500;
    el.innerHTML = '<div class="in" role="alertdialog" aria-modal="true"><div style="line-height:2;font-size:16px">' + msg + '</div><div style="display:flex;gap:8px"><button class="btn ghost" data-cf="no" style="flex:1">إلغاء</button><button class="btn" data-cf="ok" style="flex:1;background:#c0392b;color:#fff">' + okLabel + '</button></div></div>';
    el.onclick = function (e) { var b = e.target.closest('[data-cf]'); if (e.target === el || (b && b.getAttribute('data-cf') === 'no')) el.remove(); else if (b) { el.remove(); cb(); } };
    document.body.appendChild(el);
  }
  function viewThemes() {
    if (window.Pages2 && !/oldthemes/.test(location.search)) { try { window.Pages2.themes({ hijriNow: hijriNow, pick: function (id) { if (id === 'mine' && !G().base && window.Tint) G().base = { h: Tint.BDEF.h, s: Tint.BDEF.s }; G().theme = id === 'aqsa' ? 'auto' : id; save(); applyTheme(); viewThemes(); } }); return; } catch (e) { try { console.error('Pages2.themes', e); } catch (e2) {} } }
    var g = G(), h = hijriNow(), active = T.resolve(g, H.season(h), false);
    var hd = g.hiddenThemes || [];
    var TABS = [['all', 'الْكُلّ'], ['sea', 'مُنَاسَبَات'], ['mine', 'ثِيمَاتِي']]; if (hd.length) TABS.push(['hid', 'الْمَحْذُوفَة']); if (thTab === 'hid' && !hd.length) thTab = 'all';
    var out = '<div class="top"><a class="ibtn" href="#/settings" aria-label="رجوع">' + svg('back') + '</a><h1>الثِّيمَات</h1><button class="ibtn" data-act="thedit" aria-label="' + (thEdit ? 'تم' : 'تعديل') + '" style="font-size:13px;font-weight:700">' + (thEdit ? 'تم' : 'تعديل') + '</button></div>';
    out += '<div class="card">' + kv('تَغَيُّرُ الثِّيمِ تِلْقَائِيًّا فِي الْمَوَاسِم', 'رمضان · العيدان · الأشهر الحرم', sw('autoseason', g.autoSeason, 'تغير الثيم تلقائيا')) +
      (active.reason.indexOf('season') === 0 ? '<div style="font-size:13px;color:var(--ac);padding-top:6px">الثِّيمُ الْمَوْسِمِيُّ مُفَعَّلٌ الْآنَ: ' + esc(T.BY_ID[active.id].name) + '</div>' : '') + '</div>';
    out += '<div class="chips thtabs" role="tablist">' + TABS.map(function (x) { return '<button class="chip' + (thTab === x[0] ? ' on' : '') + '" role="tab" aria-selected="' + (thTab === x[0]) + '" data-act="thtab" data-t="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
    out += '<div class="thgrid">';
    if ((thTab === 'all' || thTab === 'mine') && !thEdit) out += '<button class="thc thadd" data-act="thnew"><span class="thi" style="align-items:center;justify-content:center;font-size:42px;color:var(--ac);background:var(--surf2)">+</span><span class="thn"><b>ثِيمٌ مِنْ صُورَتِك</b><small>اختر صورة وحدّد الجزء</small></span></button>';
        T.THEMES.forEach(function (t) {
      var isH = hd.indexOf(t.id) > -1;
      if (thTab === 'hid' ? !isH : (isH || (thTab !== 'all' && themeCat(t) !== thTab))) return;
      var ph = window.Scenes && window.Scenes.SC[t.id] && /img\/t\//.test(window.Scenes.SC[t.id].svg), cu = t.custom && window.Scenes && window.Scenes.SC[t.id] && /<image href="([^"]+)"/.exec(window.Scenes.SC[t.id].svg); if (cu) { ph = true; }
      out += '<button class="thc' + (g.theme === t.id ? ' on' : '') + '" data-act="' + (isH ? 'thshow' : (thEdit ? (t.season ? 'thlock' : 'thhide') : 'theme')) + '" data-id="' + t.id + '"><span class="thi' + (ph ? ' ph' : '') + '"' + (ph ? ' style="background-image:url(' + (cu ? cu[1] : 'img/t/' + t.id + '_th.webp') + ')"' : '') + '>' + (ph ? '' : t.sw.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('')) + (isH ? '<em class="thck thre">استعادة</em>' : (thEdit ? (t.season ? '<em class="thck thlk">🔒</em>' : '<em class="thck thx">✕</em>') : (g.theme === t.id ? '<em class="thck">✓</em>' : ''))) + '</span><span class="thn"><b>' + t.name + '</b><small>' + (t.note || '&nbsp;') + '</small></span></button>';
    });
    out += '</div><div style="font-size:13px;color:var(--mu);text-align:center;padding:10px 0 4px">' + (thEdit ? 'المس ثيمًا لإخفائه من القائمة · يمكنك استعادته من تبويب «المحذوفة»' : 'المس أي ثيم لمعاينته على التطبيق كاملًا قبل الاعتماد · لا يُطبَّق حتى تضغط «اعتماد»') + '</div>';
    mount(out, { tab: 'settings' });
  }
  /* v81: الأقسام السبعة المعتمدة بالترتيب، دون تغيير محتوى أي قسم */
  function reorderSettings(html) {
    var SEP = '<div class="sectitle">', parts = html.split(SEP), head = parts.shift(), map = {}, used = {}, out = head;
    parts.forEach(function (p) { var i = p.indexOf('</div>'); map[strip(p.slice(0, i)).trim()] = p.slice(i + 6); });
    [['الأذان', ['الأذان', 'وضوح الصوت']], ['المواقيت والموقع', ['المواقيت والموقع']], ['التذكيرات', ['التنبيهات']], ['المظهر', ['الثيم', 'الشاشة', 'أصوات اللمس']], ['القراءة والعدّ', ['القراءة', 'العد']], ['الإنترنت والبيانات', ['الإنترنت', 'النسخ الاحتياطي']], ['عن التطبيق', ['أخرى', 'الشكر والمصادر']]].forEach(function (s) {
      var body = ''; s[1].forEach(function (k) { if (map[k] !== undefined) { body += map[k]; used[k] = 1; } });
      if (body) out += SEP + s[0] + '</div>' + body;
    });
    Object.keys(map).forEach(function (k) { if (!used[k]) out += SEP + k + '</div>' + map[k]; });
    return out;
  }
  function viewSettings() {
    var g = G(), n = g.notif, h = hijriNow(), active = T.resolve(g, H.season(h), false);
    var out = '<div class="top"><span style="width:46px"></span><h1>الإعدادات</h1><span style="width:46px"></span></div>';
    out += '<div class="sjump">' + ['الأذان', 'المواقيت', 'التذكيرات', 'المظهر', 'القراءة', 'الإنترنت', 'عن التطبيق'].map(function (t, i) { return '<button class="chip" data-act="sjump" data-i="' + i + '">' + t + '</button>'; }).join('') + '</div>';
    var curT = g.theme === 'auto' ? null : T.BY_ID[g.theme];
    out += '<div class="sectitle">الثِّيم</div><a class="card link tile" href="#/themes" style="flex-direction:row;align-items:center;gap:14px"><span class="ic">' + svg('grid') + '</span><span style="flex:1;display:flex;flex-direction:column;gap:3px"><b>اخْتِيَارُ الثِّيم</b><span class="s">' + (curT ? esc(curT.name) : 'الأَسَاسِيّ') + ' · الأساسي والمناسبات وثيماتك</span></span>' + svg('fwd') + '</a>';
    out += '<div class="card">' + kv('تَغَيُّرُ الثِّيمِ تِلْقَائِيًّا فِي الْمَوَاسِم', 'رمضان · العيدان · الأشهر الحرم', sw('autoseason', g.autoSeason, 'تغير الثيم تلقائيا')) +
      (g.autoSeason ? kv('رَمَضَان', '', sw('sea-ramadan', g.seasonThemes.ramadan, 'ثيم رمضان')) + kv('الْعِيدَانِ', 'الفطر والأضحى (والتشريق)', sw('sea-eid2', g.seasonThemes.eidFitr !== false && g.seasonThemes.eidAdha !== false, 'ثيم العيد')) + kv('الأَشْهُرُ الْحُرُم', 'ذو القعدة · ذو الحجة · محرم · رجب', sw('sea-sacred', g.seasonThemes.sacred, 'ثيم الأشهر الحرم')) : '') +
      kv('حَرَكَةُ السَّمَاء', 'الشمس والقمر والغيوم في الرئيسية', sw('skymotion', g.skyMotion !== false, 'حركة السماء')) +
      kv('تَقْلِيلُ الْحَرَكَة', 'يوقف حركة الصور في الرئيسية وشاشة الأذان', sw('reducemotion', g.reduceMotion, 'تقليل الحركة')) +
      kv('تَنْبِيهُ الأَشْهُرِ الْحُرُم', 'شريط ملوّن في الرئيسية', sw('sacredbanner', g.sacredBanner, 'تنبيه الأشهر الحرم')) +
      kv('تَعْدِيلُ التَّارِيخِ الْهِجْرِي', 'اليوم: ' + esc(H.format(h)), '<select data-act="hijriadj" aria-label="تعديل التاريخ الهجري">' + [-2, -1, 0, 1, 2].map(function (v) { return opt(v, g.hijriAdj, v === 0 ? 'بدون' : (v > 0 ? '+' : '−') + ar(Math.abs(v)) + ' يوم'); }).join('') + '</select>') +
      (active.reason.indexOf('season') === 0 ? '<div style="font-size:13px;color:var(--ac);padding-top:8px">الثِّيمُ الْمَوْسِمِيُّ مُفَعَّلٌ الْآنَ تِلْقَائِيًّا.</div>' : '') + '</div>';
    var dimv = g.dimAfter === undefined ? 60 : +g.dimAfter;
    out += '<div class="sectitle">الشَّاشَة</div><div class="card">' + kv('نَمَطُ الْوَاجِهَة', uiMode() === 'classic' ? 'الكلاسيكي: شكل التطبيق السابق' : (uiMode() === 'lite' ? 'الخفيف: الشكل الجديد بلا زجاج ولا ظلال ولا حركة' : 'الجديد: زجاج وعمق وحركة'), '<select data-act="uistyle" aria-label="نمط الواجهة">' + opt('new', uiMode(), 'الجديد') + opt('lite', uiMode(), 'الخفيف') + opt('classic', uiMode(), 'الكلاسيكي') + '</select>') + kv('اقتراح النمط الخفيف', (G().liteAuto && G().autoLite !== false && uiMode() === 'new' ? 'الشكل الآن على الخفيف باختيارك. أطفئ المفتاح للرجوع إلى الزجاجي.' : 'إن ثقلت الحركة على هاتفك تظهر رسالة تقترح النمط الخفيف مرة واحدة، ولا يتغيّر شيء إلا بضغطتك. أطفئه لئلا تظهر أبدًا.'), sw('autolite', G().autoLite !== false, 'اقتراح النمط الخفيف')) + kv('الْجَوُّ يَتْبَعُ وَقْتَ الْيَوْم', 'ألوان الصفحات تتدرّج مع السماء: فجر، نهار، غروب، ليل (الثيم الأساسي)', sw('amb', g.amb !== false, 'الجو يتبع وقت اليوم')) + kv('خُفُوتُ الشَّاشَة', 'تخفت بعد مدة بلا لمس، وتعود بلمسة واحدة', '<select data-act="dimafter" aria-label="خفوت الشاشة">' + opt('30', String(dimv), 'بعد 30 ثانية') + opt('60', String(dimv), 'بعد دقيقة') + opt('120', String(dimv), 'بعد دقيقتين') + opt('300', String(dimv), 'بعد 5 دقائق') + opt('0', String(dimv), 'لا تخفت') + '</select>') +
      (dimv ? kv('اسْتِثْنَاءُ قِرَاءَةِ الْمُصْحَف', 'لا تخفت الشاشة أثناء القراءة في المصحف', sw('dimmushaf', g.dimMushaf !== false, 'استثناء المصحف')) : '') + '</div>';
    out += '<div class="sectitle">الْقِرَاءَة</div><div class="card">' +
      kv('خَطُّ الأَذْكَار', '', '<select data-act="font" aria-label="خط الأذكار">' + opt('Scheherazade', g.fontText, 'شهرزاد الجديد') + opt('Amiri', g.fontText, 'أميري') + opt('Noto', g.fontText, 'نوتو نسخ') + '</select>') +
      kv('حَجْمُ الْخَط', 'اسحب أو استخدم أ− وأ+ داخل الأذكار', '<div class="fsb"><button data-act="sfminus" aria-label="تصغير">أ−</button><span class="fsval" id="fsval">' + ar(g.textSize) + '</span><button data-act="sfplus" aria-label="تكبير">أ+</button></div>') + '<input type="range" min="14" max="60" step="1" value="' + g.textSize + '" data-act="fsize" aria-label="حجم الخط" style="width:100%;margin:4px 0 8px"><div class="fsprev" aria-hidden="true">سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ</div><div class="p2note" style="margin:0 0 8px">يطبَّق على الأذكار والحديث والتفسير · من 14 إلى 60</div>' +
      '<div class="dtext" style="font-size:var(--fs);padding:8px 0;border-bottom:1px solid var(--bd)">سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</div>' +
      kv('شاشة البداية', 'أنيميشن عند فتح التطبيق', '<select data-act="splash" aria-label="شاشة البداية">' + Splash.VARIANTS.map(function (v) { return opt(v[0], g.splash || 'E', v[1]); }).join('') + '</select>') +
      kv('الاهْتِزَاز', 'عند العدّ والتسبيح والقبلة', '<select data-act="hmode" aria-label="الاهتزاز">' + opt('all', hmode(), 'تشغيل') + opt('done', hmode(), 'عند إتمام الذكر فقط') + opt('off', hmode(), 'إيقاف') + '</select>') + 
      kv('الانْتِقَالُ التِّلْقَائِيُّ لِلذِّكْرِ التَّالِي', '', sw('autoadv', g.autoAdvance, 'انتقال تلقائي')) +
      kv('إِيقَافُ أَذْكَارِ الصَّبَاحِ وَالْمَسَاءِ بَعْدَ فَوَاتِ وَقْتِهَا', 'تظهر معطّلة حتى يحين وقتها من جديد', sw('adhlock', g.adhLock !== false, 'إيقاف بعد فوات الوقت')) + '</div>';
    out += '<div class="sectitle">الْمَوَاقِيتُ وَالْمَوْقِع</div><div class="card">' +
      kv('الْمَوْقِع', esc(g.loc.name), '<button class="chip" style="flex:none" data-act="locsheet">تَغْيِير</button>') +
      kv('طَرِيقَةُ الْحِسَاب', '', '<select data-act="method" aria-label="طريقة الحساب">' + P.METHODS.map(function (m) { return opt(m.id, g.method, m.name); }).join('') + '</select>') +
      kv('الْمَذْهَبُ فِي الْعَصْر', '', '<select data-act="madhab" aria-label="المذهب">' + opt('shafi', g.madhab, 'الجمهور (ظلّ المثل)') + opt('hanafi', g.madhab, 'الحنفي (ظلّ المثلين)') + '</select>') + '</div>';
    out += '<div class="sectitle">التَّنْبِيهَات</div><div class="card">' +
      kv('تَذْكِيرُ أَذْكَارِ الصَّبَاح', n.morning.mode === 'fixed' ? 'الساعة ' + esc(n.morning.time) : 'بعد الفجر بـ ' + ar(n.morning.min) + ' دقيقة', sw('n-morning', n.morning.on, 'تذكير الصباح')) +
      kv('تَذْكِيرُ أَذْكَارِ الْمَسَاء', n.evening.mode === 'fixed' ? 'الساعة ' + esc(n.evening.time) : 'بعد العصر بـ ' + ar(n.evening.min) + ' دقيقة', sw('n-evening', n.evening.on, 'تذكير المساء')) +
      kv('تَذْكِيرُ قِيَامِ اللَّيْل', 'عند بداية الثلث الأخير من الليل', sw('nx-qiyam', n.qiyam.on, 'تذكير قيام الليل')) +
      kv('تَذْكِيرُ صَلَاةِ الضُّحَى', 'بعد الشروق بعشرين دقيقة', sw('nx-duha', n.duha.on, 'تذكير الضحى')) +
      kv('تَذْكِيرُ صِيَامِ الِاثْنَيْنِ وَالْخَمِيس', 'مساء اليوم السابق', sw('nx-fastMT', n.fastMT.on, 'تذكير صيام الاثنين والخميس')) +
      kv('تَذْكِيرُ الْأَيَّامِ الْبِيض', '13 و14 و15 من الشهر الهجري', sw('nx-fastWhite', n.fastWhite.on, 'تذكير الأيام البيض')) +
      kv('وِرْدُ الْقُرْآنِ الْيَوْمِيّ', 'تذكير يومي بقراءة وردك', sw('nx-khatma', n.khatma.on, 'تذكير ورد القرآن')) +
      (n.khatma.on ? kv('وَقْتُ وِرْدِ الْقُرْآن', '', '<input type="time" data-act="khtime" value="' + esc(n.khatma.time || '21:00') + '" aria-label="وقت ورد القرآن" style="padding:8px;border-radius:12px;border:1px solid var(--bd);background:var(--surf2);color:var(--tx);font:inherit">') : '') +
      kv('تَذْكِيرٌ بَعْدَ كُلِّ صَلَاة', 'بعد الصلاة بـ ' + ar(n.afterPrayer.min) + ' دقائق', sw('n-after', n.afterPrayer.on, 'تذكير بعد الصلاة')) +
      kv('تَنْبِيهُ دُخُولِ وَقْتِ الصَّلَاة', '', sw('n-alert', n.prayerAlert.on, 'تنبيه دخول الوقت')) +
      '</div><div class="sectitle">الْأَذَان</div><div class="card">' +
      kv('الْأَذَانُ عِنْدَ دُخُولِ الْوَقْت', B ? '' : 'يعمل في تطبيق أندرويد', sw('n-adhan', n.adhan.on, 'تشغيل الأذان')) +
      (n.adhan.on ? adhanReady() : '') +
      (n.adhan.on ? kv('تَجْرِبَةُ شَاشَةِ الْأَذَان', '', '<button class="chip" style="flex:none" data-act="adhantest">تَجْرِبَة</button>') +
        kv('تَجْرِبَةُ الْأَذَانِ الْحَقِيقِي', 'يَصِلُكَ الْأَذَانُ بَعْدَ دَقِيقَةٍ كَمَا سَيَصِلُكَ فِي وَقْتِهِ · أَغْلِقِ الشَّاشَةَ أَوِ اتْرُكِ التَّطْبِيقَ فِي الْخَلْفِيَّة', '<button class="chip" style="flex:none" data-act="adreal">بَعْدَ دَقِيقَة</button>') : '') +
      (n.adhan.on ? kv('طَرِيقَةُ التَّنْبِيه', '', '<select data-act="adhanout" aria-label="طريقة الأذان">' + opt('both', n.adhan.out, 'صوت واهتزاز') + opt('sound', n.adhan.out, 'صوت فقط') + opt('vibrate', n.adhan.out, 'اهتزاز فقط') + '</select>') +
        ['fajr:الفجر','dhuhr:الظهر','asr:العصر','maghrib:المغرب','isha:العشاء'].map(function (x) { var k = x.split(':'), cur = (n.adhan.per && n.adhan.per[k[0]]) || 'def'; return kv('أَذَانُ ' + k[1], '', '<select data-act="adhanper" data-p="' + k[0] + '" aria-label="أذان ' + k[1] + '">' + opt('def', cur, 'حسب الإعداد العام') + opt('both', cur, 'صوت واهتزاز') + opt('sound', cur, 'صوت فقط') + opt('vibrate', cur, 'اهتزاز فقط') + opt('off', cur, 'بدون أذان') + '</select>'); }).join('') +
        kv('صَوْتُ الْأَذَان', 'للظهر والعصر والمغرب والعشاء', '<b style="font-size:14px">' + (regVoice(n.adhan.voice) === 'custom' ? 'صوتك الخاص' : 'أذان الحرم المكي') + '</b>') +
        kv('صَوْتُ أَذَانِ الْفَجْر', '', '<b style="font-size:14px">' + (hasCustomAd('fajr') ? 'صوتك الخاص' : 'أذان الحرم المكي') + '</b>') +
        kv('سَمَاعُ الْأَذَان', '', '<button class="chip" style="flex:none" data-act="adprev" data-w="v">أذان عادي</button><button class="chip" style="flex:none" data-act="adprev" data-w="fajr">أذان الفجر</button><div style="font-size:13px;color:var(--mu);padding-top:6px;flex:1 1 100%;min-width:0;max-width:100%">المعاينة ١٥ ثانية، واضغط الزر مرة أخرى لإيقافها.</div>') +
        (B ? customAdhanBlock(n) : '') +
        kv('الْأَذَانُ الْأَوَّلُ يَوْمَ الْجُمُعَة', 'أذان كامل قبل أذان الجمعة', sw('nx-jumua1', n.jumua1.on, 'الأذان الأول يوم الجمعة')) +
        (n.jumua1.on ? kv('مُدَّةُ الْأَذَانِ الْأَوَّل', 'قبل وقت الجمعة', '<select data-act="j1min" aria-label="مدة الأذان الأول">' + opt(30, n.jumua1.min, '30 دقيقة') + opt(45, n.jumua1.min, '45 دقيقة') + opt(60, n.jumua1.min, '60 دقيقة') + '</select>') : '') +
        kv('عَرْضُ صُورَةِ الْأَذَان', 'عند إيقافه يعمل الأذان بالصوت فقط', sw('n-advis', n.adhan.visual, 'عرض صورة الأذان')) +
        kv('الْهَزُّ لِإِيقَافِ الْأَذَان', 'هُزَّ الجوال ثلاث هزّات لإيقاف الأذان وهو على الشاشة', sw('adshake', n.adhan.shake, 'الهز لإيقاف الأذان')) +
        '' : '') +

      (B ? '<button class="btn ghost" data-act="exact" style="margin-top:10px;width:100%">السماح بالتنبيهات في وقتها الدقيق</button><button class="btn ghost" data-act="battery" style="margin-top:8px;width:100%">استثناء التطبيق من توفير البطارية</button><div style="font-size:13px;color:var(--mu);padding-top:6px;line-height:1.8">في بعض الأجهزة (شاومي، هواوي، أوبو، فيفو، سامسونج) قد يُوقف النظام التطبيق في الخلفية فيتأخر الأذان؛ اختر «غير مقيّد / بدون قيود» للتطبيق.</div>' : '<div style="font-size:13px;color:var(--mu);padding-top:8px;line-height:1.8">التنبيهات في الخلفية تعمل في تطبيق أندرويد (APK) فقط.</div>') + '</div>';
    out += '<div class="sectitle">وضوح الصوت</div><div class="card">' + kv('توحيد مستوى الصوت', 'لا يعلو الأذان فجأة ولا يخفت (للأذان في تطبيق أندرويد)', '<button class="chip" data-act="clnorm" aria-pressed="' + !!G().clNorm + '" style="flex:none">' + (G().clNorm ? 'مفعّل' : 'معطّل') + '</button>') + kv('إبراز الصوت البشري', 'تقليل الضجيج المنخفض ورفع نطاق الصوت', '<button class="chip" data-act="clvoice" aria-pressed="' + !!G().clVoice + '" style="flex:none">' + (G().clVoice ? 'مفعّل' : 'معطّل') + '</button>') + '</div>';
    var sx = g.sfx || {}, sxOn = sx.on !== false, sxV = typeof sx.vol === 'number' ? sx.vol : 0.5;
    out += '<div class="sectitle">أَصْوَاتُ اللَّمْس</div><div class="card">' + kv('أَصْوَاتُ التَّطْبِيق', 'نقرات قصيرة خافتة عند اللمس · تصمت في المصحف وأثناء الأذان والتلاوة', sw('sfxon', sxOn, 'أصوات التطبيق')) +
      (sxOn ? kv('مُسْتَوَى الصَّوْت', '', '<select data-act="sfxvol" aria-label="مستوى أصوات اللمس">' + opt('0.25', String(sxV), 'خافت جدًا') + opt('0.5', String(sxV), 'خافت') + opt('0.75', String(sxV), 'متوسط') + opt('1', String(sxV), 'واضح') + '</select>') +
        [['tap', 'لَمْسُ الْعَنَاصِر'], ['nav', 'التَّنَقُّلُ بَيْنَ التَّبْوِيبَات'], ['toggle', 'الْمَفَاتِيح'], ['bead', 'خَرَزَةُ السُّبْحَة'], ['done', 'إِتْمَامُ الذِّكْر'], ['back', 'الرُّجُوعُ وَالْإِغْلَاق']].map(function (k) { return kv(k[1], '', '<button class="chip" data-act="sfxtry" data-k="' + k[0] + '" style="flex:none;margin-inline-end:8px" aria-label="استماع">استماع</button>' + sw('sfx_' + k[0], sx[k[0]] !== false, strip(k[1]))); }).join('') : '') + '</div>';
    out += '<div class="sectitle">الْعَدّ</div><div class="card">' + kv('أَرْقَامُ التَّحْفِيز', 'مجموع تسبيح اليوم في السبحة', sw('motiv', g.motiv !== false, 'أرقام التحفيز')) + '</div>';
    out += '<div class="sectitle">الإنترنت</div><div class="card">' + kv('خَدَمَاتُ الْإِنْتَرْنِت', 'الطقس في الرئيسية واسم الحيّ. يُرسَل موقعك التقريبي (نحو كيلومتر) إلى Open-Meteo وBigDataCloud، بلا حساب ولا إعلانات.', sw('netsvc', g.net, 'خدمات الإنترنت')) + '</div>';
    out += '<div class="sectitle">النسخ الاحتياطي</div><div class="card"><div style="font-size:13px;color:var(--mu);line-height:1.9;margin-bottom:10px">انسخ بياناتك (التقدم والمفضلة والإعدادات) واحفظها، ثم الصقها هنا لاستعادتها.</div><div style="display:flex;gap:8px"><button class="btn ghost" data-act="bkcopy" style="flex:1">نسخ بياناتي</button><button class="btn ghost" data-act="bkrestore" style="flex:1">استعادة</button></div><button class="btn ghost" data-act="resetall" style="margin-top:10px;width:100%;color:#ff8a8a">إعادة ضبط التطبيق</button></div>';
    out += '<div class="sectitle">أُخْرَى</div><div class="card">' + kv('لُغَةُ الْوَاجِهَة', 'نُصُوصُ الْأَذْكَارِ وَالْقُرْآنِ تَبْقَى بِالْعَرَبِيَّة', '<select data-act="uilang" aria-label="لغة الواجهة">' + (window.I18n ? I18n.langs.map(function (c) { return '<option value="' + c + '"' + (c === I18n.lang() ? ' selected' : '') + '>' + I18n.names[c] + '</option>'; }).join('') : '') + '</select>') + kv('مُسَاعَدَة', 'شرح جميع ميزات التطبيق', '<a class="chip" style="flex:none" href="#/help">فَتْح</a>') + kv('تَصْفِيرُ تَقَدُّمِ الْيَوْم', '', '<button class="chip" style="flex:none" data-act="resetday">تَصْفِير</button>') +
      '<div style="font-size:13px;color:var(--mu);line-height:1.9;padding-top:10px">نُصُوصُ الأَذْكَارِ مِنْ «حِصْنِ الْمُسْلِم» وَقَدْ رُوجِعَتْ بِمُقَارَنَةِ مَصَادِرَ مَفْتُوحَةٍ، وَآيَاتُ الْقُرْآنِ بِالرَّسْمِ الْعُثْمَانِيِّ. بِدُونِ إِنْتَرْنِتٍ وَبِدُونِ إِعْلَانَات.</div></div>';
    out += '<a class="card link" href="#/whatsnew" id="wnlink" data-act="whatsnew" style="display:block;color:inherit;text-decoration:none">' + kv('مَا الْجَدِيد', 'كل ما تغيّر في التطبيق والتنبيهات المهمة · الإصدار ' + ((window.WHATSNEW && WHATSNEW.log[0].v) || ''), '<span class="chip" style="flex:none">عرض</span>') + '</a>';
    out += '<div class="sectitle">الشُّكْرُ وَالْمَصَادِر</div><div class="card" style="font-size:13px;line-height:2;color:var(--mu)">نُصُوصُ الأَذْكَارِ: حِصْنُ الْمُسْلِم، وَآيَاتُ الْقُرْآنِ مِنْ نَصِّ الْمُصْحَفِ الْعُثْمَانِيّ.<br>الطقس: Open-Meteo.com (CC BY 4.0) · اسم الحي: BigDataCloud · المساجد: © مساهمو OpenStreetMap (ODbL) عبر hanat-data · نصوص الأحاديث: صحيح البخاري وصحيح مسلم (نسخة hadith-json عن sunnah.com) · الأذان: تسجيلا الحرم المكي من archive.org.</div>';
    try { out = reorderSettings(out); } catch (e) {}
    mount(out, { tab: 'settings', keep: false });
  }


  /* ---------------- HELP ---------------- */
  var HELP = [
    ['الرَّئِيسِيَّة', 'تعرض الصلاة القادمة والعدّ التنازلي، وأذكار الصباح والمساء حسب الوقت، وتقدّمك اليومي. اضغط أي بطاقة للبدء.'],
    ['الْأَذْكَار', 'اقرأ الذكر واضغط على الشاشة للعدّ، ويمكنك التقدّم تلقائياً بعد إتمام العدد، وإضافة أي ذكر للمفضلة أو مشاركته أو نسخه. تغيير حجم الخط والنوع من الإعدادات.'],
    ['الْمُصْحَف', 'مصحف المدينة المنورة بصفحاته. تصفّح بين الصفحات، وانتقل بالسورة أو الجزء، ويحفظ التطبيق آخر موضع قرأت فيه.'],
    ['الْمَوَاقِيت', 'مواقيت الصلاة لموقعك بدون إنترنت، مع التنقل بين الأيام. غيّر الموقع (مدينة أو GPS) وطريقة الحساب والمذهب من الإعدادات.'],
    ['الْقِبْلَة', 'بوصلة تشير إلى الكعبة مع المسافة. تحتاج حسّاس البوصلة في جهازك، ويجب إبعاد الجوال عن المعادن.'],
    ['السُّبْحَة', 'عدّاد تسبيح بأذكار جاهزة وأعداد مختلفة، مع اهتزاز عند إتمام العدد.'],
    ['الثِّيمَات', 'من الإعدادات ← المظهر ← «الثيم» تختار الثيم ونمط الواجهة، وتضع لونك الخاص «ثيمي» وصورك. تتبدّل الثيمات الموسمية (رمضان، العيد، الحج، الأشهر الحرم) تلقائياً ويمكن إيقافها. و«إعادة الثيم إلى الوضع الأصلي» في آخر الصفحة.'],
    ['تَنْبِيهَات الْأَذْكَار', 'فعّل تذكير أذكار الصباح والمساء وبعد الصلاة. على أندرويد اضغط «السماح بالتنبيهات في وقتها الدقيق» لتصل في موعدها.'],
    ['الْأَذَان', 'فعّل «الأذان عند دخول الوقت» واختر صوتاً واهتزازاً أو أحدهما. تظهر شاشة الأذان بصورة الصلاة، وللإيقاف: زر «إيقاف الأذان»، أو هزّ الجوال هزّتين سريعتين ثم «نعم». يمكنك إطفاء الصورة ليعمل الأذان بالصوت فقط. زر «تجربة» يعرض الشاشة فوراً.'],
    ['شَاشَةُ الْبِدَايَة', 'مقدمة التطبيق يمكن تغييرها أو إيقافها من الإعدادات، والضغط عليها يتخطّاها.'],
    ['الْخُصُوصِيَّة', 'لا إعلانات ولا حسابات ولا تتبّع. بياناتك على جهازك فقط ولا تُنسخ إلى أي حساب. الإنترنت يُستخدم فقط للطقس واسم الحي (إن فعّلتهما) والإذاعات والبث وتحديث المساجد وتنزيل التفسير والتلاوات، وباقي التطبيق يعمل بدونه.'],
    ['ماذا يحدث إذا حذفت التطبيق ثم نزّلته؟', 'يبدأ من الصفر تمامًا: لا إعدادات ولا موقع ولا تقدّم. لحفظ بياناتك خذ نسخة من «المزيد» ← «نسخ احتياطي» قبل الحذف ثم استعدها بعد التثبيت.'],
    ['لماذا ظهرت رسالة تقترح النمط الخفيف؟', 'لأن الحركة تتقطّع على هاتفك في النمط الزجاجي. هي اقتراح فقط: اضغط «ابقَ على الزجاجي» أو اتركها، ولا يتغيّر شيء. ولئلا تظهر أطفئ «اقتراح النمط الخفيف» من الإعدادات ← الشاشة.'],
    ['اختفت الشمس والقمر وحالة الجو من الرئيسية؟', 'هذا يعني أن الشكل على «النمط الخفيف». افتح الإعدادات ← المظهر ← «الثيم» واختر «الجديد» في «نمط الواجهة» فيعود كل شيء.'],
    ['كيف يعمل زر الرجوع؟', 'يرجعك خطوة واحدة إلى الصفحة التي جئت منها وعند نفس المكان، ثم التي قبلها، بنفس ترتيب دخولك. وللرئيسية مباشرة: تبويب «الرئيسية» في الشريط السفلي، أو زر «الرئيسية» أسفل قارئ الأذكار.'],
    ['لماذا تغيّرت ألوان التطبيق وحدها؟', 'لأن موسمًا دخل: رمضان أو العيد أو شهر حرام، ولكلٍّ ثيمه. وفي كل ثيم تتدرّج الألوان أيضًا مع وقت اليوم. لإيقاف تبديل المواسم: الإعدادات ← المظهر ← «الثيم» ← أطفئ «ثيم المواسم تلقائيًا».'],
    ['ما معنى شارة «شهر حرام» في الرئيسية؟', 'تظهر في الأشهر الحرم الأربعة: محرّم ورجب وذو القعدة وذو الحجة، مع ثيم خمري وقور خاص بها.'],
    ['أين أجد ما تغيّر في التطبيق؟', 'الإعدادات ← «ما الجديد»: كل تعديل في كل إصدار، ومعه التنبيهات المهمة.']
  ];
  var HELP2 = [
    ['كيف أغيّر صوت الأذان؟', 'الأذان المدمج هو أذان الحرم المكي للصلوات، وأذان فجر الحرم المكي للفجر. من الإعدادات ← الأذان ← «أصواتي الخاصة» تستطيع اختيار ملف صوتي من جوالك للأذان العادي وآخر للفجر (حتى 15 ميغابايت)، ويُستعمل تلقائيًا بعد حفظه. احذفه للعودة إلى أذان الحرم المكي.'],
    ['هل «أقرب مسجد» يحتاج إنترنت؟', 'لا. قاعدة مساجد العالم محفوظة داخل التطبيق. زر «تحديث مساجد منطقتي» اختياري ويجلب أحدث بيانات منطقتك فقط، بلا حساب. البيانات من خرائط OpenStreetMap التي يحررها متطوعون فقد ينقصها مسجد أو اسم؛ استعمل «ابحث في تطبيق الخرائط» عند الحاجة.'],
    ['كيف أُظهر الطقس في الرئيسية؟', 'من الإعدادات ← الإنترنت والبيانات ← «خدمات الإنترنت». عند تفعيلها يُرسَل موقعك مقرّبًا (نحو كيلومتر) لجلب الطقس واسم الحي. المس درجة الحرارة لتفاصيل ثلاثة أيام. يتحدّث الجو كل 15 دقيقة والتطبيق مفتوح، وعند عودتك إليه، ويتابع توقعات الساعات القادمة إن انقطع الإنترنت.'],
    ['أين التقويم الهجري؟', 'المس التاريخ أعلى الرئيسية. الرقم الكبير هجري والصغير ميلادي، وتتنقل بين الأشهر بالسهمين. إن اختلف اليوم عن رؤية بلدك فعدّله من الإعدادات ← المواقيت والموقع.'],
    ['من أين أحاديث الرئيسية؟', 'من صحيح البخاري وصحيح مسلم فقط، ويتبدّل الحديث كل نصف ساعة. المس البطاقة لتصفح الأحاديث وحفظ ما تحب في المفضلة. والشرح من موسوعة الأحاديث النبوية HadeethEnc.com منقول كما هو.'],
    ['ما وضع «بعد الصلاة» في السبحة؟', 'يعدّ سبحان الله 33 ثم الحمد لله 33 ثم الله أكبر 33 وينتقل بينها تلقائيًا باهتزازة، ثم تمام المئة: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.']
  ];
  var HTOP = [
    ['نسخة الآيفون: التثبيت وما يختلف', 'home', 'نسخة ويب تُضاف إلى الشاشة الرئيسية من سفاري وتعمل مثل التطبيق.', ['افتح رابط التطبيق في سفاري.', 'اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية» ثم «إضافة».', 'افتح التطبيق من أيقونته: يفتح بملء الشاشة.', 'للقراءة بلا إنترنت: الإعدادات ← الإنترنت والبيانات ← «تنزيل للعمل بلا إنترنت» مرة واحدة.', 'الأذكار والمصحف والأحاديث والمواقيت والقبلة والثيمات تعمل كما هي.', 'تلاوات القرّاء تُسمع بالإنترنت مباشرة.'], 'الأذان والتذكيرات والمنبّه لا تصل والتطبيق مغلق في هذه النسخة، لأن نظام الآيفون لا يسمح بذلك لتطبيقات الويب.', '#/settings', 'الإعدادات'],
    ['الواجهة الرئيسية', 'home', 'كل ما تحتاجه في شاشة واحدة: الوقت، الصلاة القادمة، المواقيت، حديث، وأذكار اليوم.', ['في الأعلى التاريخ الهجري والميلادي: المسه ليفتح تقويم الشهر الهجري.', 'تحته اسم مدينتك والحرارة: المس المدينة لتغيير الموقع، والمس الحرارة لطقس ثلاثة أيام.', 'الدائرة الذهبية تعرض الوقت المتبقي للصلاة القادمة، وبجانبها اسم الصلاة ووقتها.', 'صف المواقيت: ضغطة عادية تفتح صفحة المواقيت، والخانة الذهبية هي الصلاة القادمة.', 'بطاقة الحديث: المسها لقراءة الحديث كاملًا مع مصدره.', 'أذكار اليوم: البطاقة ذات الإطار الذهبي هي التي حان وقتها الآن.', 'زر الخطّين أعلى اليسار يفتح الإعدادات، والشريط السفلي ينقلك بين الرئيسية والأذكار والمصحف والمواقيت والسبحة.'], '', '#/home', 'افتح الرئيسية', 'home'],
    ['السماء الحيّة وصف المواقيت', 'sun', 'السماء في الرئيسية تتبع وقتك الحقيقي: الشمس نهارًا، والقمر بمنزلته ليلًا.', ['اضغط ضغطة مطوّلة على أي وقت في صف المواقيت (نحو نصف ثانية).', 'تنتقل السماء إلى ذلك الوقت، وتظهر فوق إصبعك شريحة صغيرة فيها الساعة.', 'حرّك إصبعك يمينًا ويسارًا وهو على الشاشة: تتحرك الشمس والقمر معه من الفجر إلى العشاء.', 'ارفع إصبعك فتعود السماء بنعومة إلى الوقت الحالي.', 'عند دخول وقت الصلاة يمرّ وميض ذهبي هادئ على الصورة مرة واحدة.', 'ألوان خلفية كل الصفحات تتدرّج مع الوقت: فجر، نهار، غروب، ليل. لإيقافها: الإعدادات ← المظهر ← «الجو يتبع وقت اليوم».'], 'القمر يطلع ويغيب بحسب يومه من الشهر الهجري، فقد لا تراه أول الليل في أواخر الشهر. هذا مطابق للسماء وليس عطلًا.', '#/home', 'جرّبها في الرئيسية', 'scrub'],
    ['حديث الرئيسية ومدة تبديله', 'book', 'حديث صحيح من البخاري أو مسلم يتبدّل وحده في الرئيسية.', ['في زاوية بطاقة الحديث زر صغير بخطّين: المسه.', 'اختر مدة جاهزة: 30 ثانية، دقيقة، 5 دقائق، نصف ساعة، أو ساعة.', 'أو اكتب المدة بنفسك في خانتي الدقائق والثواني ثم اضغط «اعتماد». أقل مدة 10 ثوانٍ.', 'يتبدّل الحديث في مكانه بهدوء، ولا يعيدك إلى أعلى الصفحة.', 'المس نص الحديث لفتحه كاملًا مع مصدره.', 'زر «الشرح» على البطاقة يفتح شرح الحديث وفوائده ودرجته من موسوعة الأحاديث النبوية (HadeethEnc.com) كما هي بلا تعديل.', 'في نفس نافذة الزر ذي الخطّين مفتاح «أحاديث لها شرح فقط»: وهو مفعّل، فلا يظهر في الرئيسية إلا حديث له شرح. أطفئه لعرض كل الأحاديث.'], 'في يوم الجمعة والمناسبات يظهر حديث المناسبة بدلًا منه، ولا يتبدّل.', '#/home', 'افتح الرئيسية', 'hadith'],
    ['الأذكار وحصن المسلم', 'sun', 'أذكار اليوم بحسب وقتها، وأبواب حصن المسلم بحسب الموقف.', ['افتح تبويب «الأذكار» من الشريط السفلي.', 'البطاقة العليا «وقتها الآن» تأخذك مباشرة إلى الأذكار التي حان وقتها: اضغط «ابدأ».', 'تحتها المجموعات الأربع: الصباح، المساء، بعد الصلاة، النوم. الدائرة بجانب كل مجموعة تبيّن ما أتممتَه منها.', 'في الأسفل أبواب حصن المسلم مرتبة بحسب الموقف، وعلى كل بطاقة عدد أبوابها وأذكارها.', 'يحفظ التطبيق تقدّمك في اليوم، فإن خرجتَ أكملتَ من حيث وقفت.'], '', '#/adhkar', 'افتح الأذكار', 'adhkar'],
    ['المصحف والتفسير', 'book', 'تقرأ المصحف، وتضغط على أي آية لتفسيرها أو سماعها أو وضع علامة عليها.', ['افتح تبويب «المصحف» واختر السورة أو الصفحة.', 'اضغط ضغطة مطوّلة على أي آية لاختيارها: يظهر شريط فيه علامة، فاصل، ملاحظة، استماع، تفسير.', 'اضغط «تفسير». في أعلى النافذة تختار التفسير: ابن كثير أو السعدي.', 'أول مرة يطلب منك التطبيق تنزيل تفسير السورة ويذكر حجمه. اضغط «تنزيل»، أو «تنزيل التفسير كاملًا» لكل السور دفعة واحدة.', 'بعد التنزيل يبقى التفسير في جهازك ويعمل بلا إنترنت.', 'للتبديل بين التفسيرين المس اسم التفسير الآخر في أعلى النافذة. كل تفسير يُنزَّل مستقلًا.'], 'التفسير لا يأتي مع التطبيق حتى يبقى حجمه صغيرًا، وتنزيله يحتاج إنترنت. السعدي كاملًا نحو 6 م.ب، وابن كثير كاملًا حتى 86 م.ب.', '#/mushaf', 'افتح المصحف', 'tafsir'],
    ['السبحة وصوتها', 'beads', 'دائرة تضغطها فتضيء وتعدّ، مع صوت خرزة واهتزاز خفيف.', ['افتح تبويب «السبحة».', 'اضغط الدائرة، أو بطاقة الذكر فوقها، للتسبيح. الدائرة تضيء مع كل ضغطة، والقوس الذهبي يكتمل كلما اقتربت من العدد.', 'اختر 33 أو 100 أو «بلا حد». واضغط «تغيير» لاختيار ذكر آخر أو كتابة ذكرك.', 'اختر «بعد الصلاة» ليعدّ التسبيح والتحميد والتكبير 33 لكل واحد ثم تمام المئة تلقائيًا.', 'زر الخطّين أعلى الصفحة يفتح «صوت السبحة»: تكتم صوت الخرزة، أو ترفعه وتخفضه، أو توقف الاهتزاز.', 'السهم الدائري أعلى اليسار يصفّر العدّاد.'], '', '#/tasbih', 'افتح السبحة', 'tasbih'],
    ['قيام الليل والسور المختارة', 'moon', 'تحدد عدد الركعات وما تقرؤه، والتطبيق يوزّع الآيات على ركعاتك ويختم بالوتر.', ['افتح «المزيد» ← «قيام الليل».', 'اختر نوع القيام: بعشر آيات، بمئة آية، أو بألف آية، ثم عدد الركعات.', 'في صفحة «عدد الآيات» تختار من أين تبدأ: جزء عمّ، جزء معيّن، سورة، أو من حيث وقفت.', 'لتقوم بسور بعينها: افتح «أو اختر سورًا تقوم بها كاملة» وعلّم على سورة أو أكثر، مثل البقرة وآل عمران. يُحسب مجموع آياتها تلقائيًا.', 'اضغط «اعرض خطة ليلتي»: تجد لكل ركعة آياتها ورقم صفحتها.', 'اضغط «ابدأ القراءة»: يفتح المصحف وقد ظُلِّل بلون ذهبي ما تقرؤه في الركعة الأولى فقط.', 'إذا أتممت الركعة اضغط «تم» في الشريط أسفل الشاشة: ينتقل التظليل إلى الركعة التالية ويفتح صفحتها، ويذكّرك متى تسلّم. وزر × يوقف التظليل، وتكمل لاحقًا من الخطة.', 'الوتر ثلاث ركعات ثابتة في آخر الخطة: الأعلى، ثم الكافرون، ثم تشهّد وتسليم، ثم الإخلاص.', 'بعد أن تنتهي اضغط «أتممتُ الليلة».'], 'إن غيّرتَ عدد الآيات بيدك بعد اختيار السور، يخرج التطبيق من وضع السور المختارة.', '#/qiyam', 'افتح قيام الليل', 'qiyam'],
    ['شكل التطبيق: الأنماط والثيم', 'sun', 'ثلاثة أشكال لنفس الثيم، وتستطيع وضع صورتك مكان صورة الثيم أو عدة صور تتبدّل وحدها بالمدة والانتقال اللذين تختارهما، وتغيير لون التمييز (الذهبي) بأي درجة تحبها من «ألوان الثيم» مع زر لاستعادة الألوان الأصلية.', ['افتح الإعدادات ← المظهر ← «الثيم».', 'في الأعلى «نمط الواجهة»: الجديد (زجاج وعمق وحركة)، الخفيف (نفس الشكل بلا مؤثرات، أسرع على الأجهزة الأضعف)، الكلاسيكي (شكل التطبيق السابق).', 'تحته تختار الثيم: الأساسي، النهاري الفاتح (للقراءة في ضوء الشمس)، الزمردي، أو الليلي.', '«ثيم المواسم تلقائيًا» يبدّل الألوان وحده في رمضان والعيدين والأشهر الحرم.', 'في آخر الصفحة «صورة الثيم»: تستبدل الصورة بصورة من هاتفك، والمقاس المناسب مكتوب هناك.'], '', '#/themes', 'افتح الثيم', 'themes'],
    ['أصوات اللمس', 'bell', 'نقرات قصيرة خافتة عند اللمس، تتحكم في كل نوع منها وحده.', ['افتح الإعدادات ← المظهر، وانزل إلى «أصوات اللمس».', 'المفتاح الأول «أصوات التطبيق» يشغّل كل الأصوات أو يوقفها دفعة واحدة.', '«مستوى الصوت»: خافت جدًا، خافت، متوسط، واضح.', 'تحته مفتاح لكل نوع: لمس العناصر، التنقل بين التبويبات، المفاتيح، خرزة السبحة، إتمام الذكر، الرجوع والإغلاق.', 'زر «استماع» بجانب كل نوع يُسمعك صوته قبل أن تقرر.'], 'الأصوات تصمت وحدها في المصحف وأثناء الأذان والتلاوة. وهي تتبع مستوى صوت الوسائط في هاتفك.', '#/settings', 'افتح الإعدادات', 'sfx'],
    ['الأذان في وقته', 'bell', 'ليصلك الأذان بصوت الحرم المكي عند دخول كل وقت.', ['افتح الإعدادات ثم قسم «الأذان».', 'فعّل «الأذان عند دخول الوقت».', 'اسمح بالإشعارات والمنبّهات الدقيقة إن طُلب منك.', 'اضغط «تجربة الأذان الحقيقي بعد دقيقة» وأغلق الشاشة لتتأكد.'], 'بعض الجوالات توقف التطبيقات في الخلفية؛ استثنِ التطبيق من توفير البطارية.', '#/settings', 'افتح إعدادات الأذان'],
    ['صوتك الخاص للأذان', 'mic', 'ارفع ملفًا صوتيًا من جوالك ليكون الأذان.', ['الإعدادات ← الأذان ← «أصواتي الخاصة».', 'ضع علامة الإقرار بحق استخدام الصوت.', 'اختر ملف الأذان العادي، وملفًا آخر للفجر إن أردت.', 'يُستعمل صوتك تلقائيًا، واحذفه للعودة إلى أذان الحرم المكي.'], 'الحد الأقصى 15 ميغابايت، والملف يبقى على جوالك فقط.', '#/settings', 'افتح الإعدادات'],
    ['أقرب مسجد بلا إنترنت', 'pin', 'قاعدة مساجد العالم محفوظة داخل التطبيق.', ['افتح «المزيد» ثم «أقرب مسجد».', 'تظهر المساجد مرتبة بالمسافة مع سهم الاتجاه.', 'اضغط «الطريق» لفتحه في تطبيق الخرائط.', 'اضغط «تحديث مساجد منطقتي» من حين لآخر إن كان عندك إنترنت.'], 'البيانات من خرائط مفتوحة يحررها متطوعون، فقد ينقصها مسجد أو اسم.', '#/mosques', 'جرّبها الآن'],
    ['القبلة', 'compass', 'بوصلة تخضرّ حين تواجه القبلة، وطريقة بالشمس بلا حسّاس.', ['افتح صفحة «القبلة» من زر القبلة في الرئيسية.', 'الاتجاه يُحسب من موقعك: حدّد موقعك الدقيق (GPS) لا اسم المدينة. قرب مكة المكرمة (أقل من 100 كم) لا يعرض التطبيق اتجاهًا حتى تحدّد موقعك الدقيق، لأن الاتجاه يتغيّر من حيّ إلى حيّ.', 'أمسك الجوال مستويًا وابتعد عن المعادن.', 'استدر حتى تصير الإبرة في الأعلى ويخضرّ القرص.', 'إن كانت القراءة مضطربة اضغط «معايرة البوصلة»، أو استعمل تبويب «الشمس» نهارًا.'], 'البوصلة تتأثر بالمغانط والسماعات وأغطية الجوال المعدنية.', '#/qibla', 'جرّبها الآن'],
    ['الطقس والتقويم الهجري', 'sun', 'الحرارة في الرئيسية، والتقويم بلمسة.', ['الإعدادات ← الإنترنت والبيانات ← فعّل «خدمات الإنترنت».', 'تظهر الحرارة أعلى الرئيسية؛ المسها لتفاصيل ثلاثة أيام.', 'السماء في الرئيسية تتبع الحالة الحقيقية: صحو، غيوم، مطر، غبار. تتحدّث كل 15 دقيقة، ومن نافذة الطقس زر «تحديث» للتحديث فورًا.', 'المس التاريخ الهجري ليفتح تقويم الشهر.', 'عدّل اليوم الهجري من الإعدادات إن خالف رؤية بلدك.'], 'عند التفعيل يُرسَل موقعك مقرّبًا نحو كيلومتر، بلا حساب.', '#/settings', 'افتح الإعدادات'],
    ['ثيمي: لون التطبيق كله', 'sun', 'تختار لونًا أساسيًا واحدًا فيتلوّن به التطبيق كله، والتطبيق يختار ما يناسبه من ألوان النص والتمييز.', ['افتح الإعدادات ← المظهر ← «الثيم».', 'اختر بطاقة «ثيمي»، أو انزل إلى «لون التطبيق (ثيمي)».', 'اختر لونًا جاهزًا من الثمانية، أو حرّك شريطَي «اللون» و«التشبّع» حتى تصل إلى الدرجة التي تحبها.', 'يتلوّن فورًا كل شيء: الخلفية والبطاقات والشريط السفلي وصورة الثيم، ويُختار لون النص ولون التمييز بحيث يبقى كل شيء مقروءًا.', 'تحته «لون التمييز»: تغيّر به اللون الذهبي وحده (الأزرار والعناوين والدوائر) إن أردت غير ما اختير لك.', 'للرجوع: «الرجوع إلى الثيم الأساسي الأزرق» يعيد الألوان الأصلية، و«إعادة الثيم إلى الوضع الأصلي» في آخر الصفحة يعيد كل شيء.'], 'ألوان الصفحات تتدرّج مع وقت اليوم (فجر، نهار، غروب، ليل)، ومع «ثيمي» تتدرّج داخل لونك أنت.', '#/themes', 'افتح الثيم'],
    ['ثيمات المواسم: رمضان والعيد والأشهر الحرم', 'moon', 'يتبدّل شكل التطبيق وحده مع المواسم، ولكل موسم ألوانه وشخصيته.', ['رمضان: طوال شهر رمضان. بنفسجي ليلي، وفجره يميل للوردي، ومغربه (وقت الإفطار) ذهبي دافئ.', 'العيد: من 1 إلى 3 شوال، ومن 10 إلى 13 ذي الحجة. فيروزي بهيج نهارًا ومرجاني عند المغرب.', 'الأشهر الحرم: محرّم ورجب وذو القعدة وذو الحجة. ألوان خمرية قاتمة وقورة، ولون التمييز برونزي هادئ، وتظهر شارة «شهر حرام» بجانب التاريخ في الرئيسية.', 'كل ثيم منها يعيش يومه مثل الثيم الأساسي: تتدرّج ألوانه مع الفجر والنهار والغروب والليل، في كل صفحات التطبيق.', 'للتحكم: الإعدادات ← المظهر ← «الثيم» ← مفتاح «ثيم المواسم تلقائيًا». أطفئه ليبقى ثيمك كما اخترته طوال السنة.', 'ويمكنك اختيار أي ثيم منها بيدك في أي وقت من بطاقات الثيمات في الصفحة نفسها.'], 'إن اخترت «ثيمي» بلونك الخاص فلن تغيّره المواسم. ومواعيد المواسم محسوبة بالتقويم الهجري وقد تختلف يومًا عن رؤية بلدك، وتصحيحها من إعدادات التاريخ الهجري.', '#/themes', 'افتح الثيم'],
    ['صور الثيم وتبديلها', 'sun', 'تضع صورك مكان صورة الثيم، حتى 6 صور تتبدّل وحدها.', ['افتح الإعدادات ← المظهر ← «الثيم»، وانزل إلى «صورة الثيم».', 'اضغط «اختيار صورة من هاتفك» واختر صورة واحدة: تُطبَّق فورًا.', 'لإضافة غيرها اضغط «إضافة صورة أخرى»، حتى 6 صور. المس أي صورة مصغّرة لعرضها، وعلامة × لحذفها.', 'فعّل «تبديل الصور تلقائيًا» واختر المدة: جاهزة أو بالدقائق والثواني.', 'اختر طريقة الانتقال: تلاشٍ ناعم، انزلاق، تكبير هادئ، أو فوري بلا حركة. وزر «جرّب الانتقال الآن» يريكه فورًا.'], 'الصور تبقى في جهازك فقط ولا تدخل في النسخة الاحتياطية. المقاس المناسب مكتوب في الصفحة.', '#/themes', 'افتح الثيم'],
    ['النمط الزجاجي والنمط الخفيف', 'sun', 'النمط الزجاجي هو الأصل ولا يتغيّر وحده. إن ثقل على هاتفك اقترح عليك التطبيق النمط الخفيف والقرار لك.', ['النمط الزجاجي «الجديد» فيه الشمس والقمر وحالة الجو المتحركة وشفافية البطاقات. النمط «الخفيف» بنفس الترتيب والألوان لكن بلا هذه المؤثرات، فهو أسرع.', 'إن لاحظ التطبيق أن الحركة تتقطّع على هاتفك ظهرت مرة واحدة رسالة أسفل الشاشة تقترح النمط الخفيف.', 'اضغط «ابقَ على الزجاجي» أو اتركها فتختفي ويبقى الزجاجي. لا يتحوّل الشكل إلا إذا ضغطت «حوّل إلى الخفيف».', 'لئلا تظهر الرسالة أبدًا: الإعدادات ← الشاشة ← أطفئ «اقتراح النمط الخفيف».', 'ولتغيير النمط بيدك في أي وقت: الإعدادات ← المظهر ← «الثيم» ← «نمط الواجهة».'], '', '#/themes', 'افتح الثيم'],
    ['قارئ الأذكار: الخط والعدّ', 'book', 'تقرأ الذكر وتضغط للعدّ، وتكبّر الخط كما تحب.', ['افتح أي مجموعة أذكار. اضغط الدائرة أو أي مكان في البطاقة لتعدّ.', 'الخط أعلى الصفحة مقسّم على عدد الأذكار بثلاثة ألوان: ما أتممتَه، والذكر الحالي، وما بقي.', 'السهم في الأعلى يرجعك إلى القائمة التي جئت منها عند نفس مكانك، وزر «الرئيسية» في الأسفل يأخذك إليها مباشرة.', 'زرّا «أ−» و«أ+» يصغّران الخط ويكبّرانه من 14 إلى 60. الدائرة تصغر وحدها حين يكبر الخط لتبقى كلها في الشاشة.', '«الفضل» يعرض فضل الذكر، و«أفضّل» يحفظه في المفضلة، و«الصوت» يتحكم في صوت العدّ.', '«تصفير» يصفّر الذكر الحالي أو كل المجموعة.', 'تحت كل ذكر مصدره وتخريجه.'], '', '#/read/morning', 'افتح أذكار الصباح'],
    ['مكتبة الحديث وشرح الحديث', 'book', 'الصحيحان كاملين بلا إنترنت، وشرح موثّق لأحاديث الرئيسية.', ['افتح «المزيد» ← «الحديث». في الأعلى «مكتبة الحديث».', 'فيها صحيح البخاري (7277 حديثًا) وصحيح مسلم (7459 حديثًا) مرتبين بكتبهما، ورياض الصالحين كتابًا مستقلًا.', 'في صفحة «الحديث» تتنقل بـ«السابق» و«التالي»، وتحفظ الحديث في المفضلة أو تشاركه.', 'زر «شرح الحديث» يفتح الشرح والفوائد ودرجة الحديث.', 'في الرئيسية مفتاح «الأحاديث المشروحة فقط»: إن فعّلته لم يظهر إلا حديث له شرح.'], 'الشرح منقول كما هو من موسوعة الأحاديث النبوية HadeethEnc.com، وهو متوفر لـ288 حديثًا. ما لا شرح موثّقًا له لا نكتب له شرحًا.', '#/hadith', 'افتح الحديث'],
    ['العمرة والحج خطوة بخطوة', 'pin', 'صفة العمرة في ست خطوات، وأعمال الحج يومًا بيوم، ومع كل خطوة دليلها.', ['افتح «المزيد» ← «العمرة» أو «الحج».', 'العمرة: الإحرام من الميقات، ثم باقي الخطوات بالترتيب، وتحت كل خطوة الحديث الذي تستند إليه ومصدره.', 'الحج: في الأعلى أنواع النسك الثلاثة (التمتع، القِران، الإفراد)، ثم أعمال كل يوم من يوم التروية.', 'علّم على الخطوة حين تتمّها: الخط أعلى الصفحة يبيّن ما أتممتَه وأين أنت وما بقي.'], 'هذا تذكير مختصر بالنصوص الصحيحة وليس فتوى. في المسائل التي تحتاج تفصيلًا راجع أهل العلم.', '#/umrah', 'افتح العمرة'],
    ['صلاة الضحى والمنبّهات', 'bell', 'وقت الضحى في يومك، وتسجيل صلاتك، ومنبّه يرنّ كمنبّه الهاتف.', ['افتح «المزيد» ← «صلاة الضحى»: ترى وقتها اليوم من بعد الشروق إلى قبيل الظهر، وأفضل وقتها.', 'اختر عدد الركعات (2، 4، 6، 8)، واضغط «صلّيتُ الضحى اليوم» فيُحسب لك عدد الأيام المتتالية.', 'فعّل «منبّه لصلاة الضحى» ليذكّرك بعد الشروق.', 'في الرئيسية انزل إلى بطاقة «المزيد» واضغط «المنبّهات»، ثم +: للاستيقاظ أو قيام الليل أو الضحى أو أي وقت، بساعة ثابتة أو بحسب الشروق والفجر وثلث الليل الأخير.', 'اختر الأيام، ثم طريقة التنبيه: «رنين كمنبّه الهاتف» أو «إشعار هادئ».', 'حين يرنّ تظهر شاشة فيها «إيقاف» و«غفوة». والمفتاح بجانب كل منبّه يشغّله ويطفئه.'], 'الرنين بنغمة منبّه هاتفك وبمستوى صوت المنبّه، ويتكرر حتى توقفه من الشاشة أو من زر «إيقاف المنبّه» في الإشعار (5 دقائق على الأكثر). افتح التطبيق مرة كل بضعة أسابيع لتتجدّد المواعيد.', '#/duha', 'افتح صلاة الضحى'],
    ['ملخص العبادة والإحصاءات', 'chart', 'ما أتممتَه اليوم وهذا الأسبوع وهذا الشهر، في مكان واحد.', ['افتح «المزيد» ← «ملخص العبادة».', 'اختر المدة: اليوم، أسبوع، شهر، أو «مدة أحددها».', 'ترى أذكار الصباح والمساء، والتسبيح، وصفحات المصحف، والضحى، وقيام الليل، والصيام. المس أي سطر لتفتح صفحته.', 'مفتاح «إظهار ملخص اليوم في الرئيسية» يضع سطرًا صغيرًا تحت الحديث.', '«المزيد» ← «الإحصاءات» تعرض الأيام المتتالية ومجموع التسبيح ورسم الأسبوع وآخر ستة أشهر.'], 'الأرقام مما سجّلتَه في التطبيق على هذا الجهاز فقط، والسجل يُحفظ 400 يوم.', '#/summary', 'افتح الملخص'],
    ['الصيام والزكاة والمناسبات', 'cal', 'متابعة صيامك، وحاسبة للزكاة، ومواعيد المناسبات الهجرية.', ['«المزيد» ← «الصيام»: تقويم الشهر الهجري. اضغط على اليوم لتسجيل صيامك.', 'الشرائط الملوّنة تدلّك: عرفة وعاشوراء، الأيام البيض، الاثنين والخميس، ورمضان. والأيام التي يحرم صومها معلّمة.', '«المزيد» ← «الزكاة»: أدخل سعر جرام الذهب وما عندك من نقد وذهب وفضة وعروض تجارة وديون، ثم «احسب».', '«المزيد» ← «المناسبات»: المناسبات الهجرية القادمة وكم بقي على كل واحدة.'], 'حاسبة الزكاة تقريبية وللاستفتاء راجع أهل العلم. وتواريخ المناسبات محسوبة وقد تختلف يومًا عن رؤية بلدك.', '#/fast', 'افتح الصيام'],
    ['الإذاعة وبث الحرمين وسمّع لي', 'radio', 'تستمع للقرآن مباشرة، وتراجع حفظك بصوتك.', ['«المزيد» ← «الإذاعة»: إذاعات القرّاء، والتفسير والفتاوى والسيرة، وترجمات معاني القرآن، وإذاعات بلغات العالم. اضغط ▶ للتشغيل.', '«بث الحرم المكي» و«بث المسجد النبوي» يفتحان البث المباشر.', '«المزيد» ← «سمّع لي»: اختر السورة ونطاق الآيات ثم اقرأ من حفظك، والتطبيق يتابعك.', 'إن انقطع الإنترنت عُرضت آخر قائمة إذاعات محفوظة، والتشغيل نفسه يحتاج اتصالًا.'], 'الإذاعة والبث يحتاجان إنترنت. «سمّع لي» ميزة تجريبية قد تخطئ ولا تفحص التجويد، وتنزّل عند أول استخدام نموذجًا حتى 70 ميغابايت مرة واحدة، وصوتك لا يُرفع أبدًا.', '#/radio', 'افتح الإذاعة'],
    ['قصص الأنبياء للصغار', 'star', 'قصص مبسّطة من القرآن الكريم والسنة الصحيحة فقط.', ['افتح «المزيد» ← «قصص الأنبياء».', 'اختر القصة: آدم، نوح، إبراهيم، يوسف، موسى عليهم السلام.', 'كل قصة لها عنوان يدلّ على درسها، مثل الصبر والتوكل والتوبة.', 'تحت كل قصة مراجعها من الآيات والأحاديث.'], '', '#/prophets', 'افتح القصص'],
    ['تصحيح البوصلة بالشمس أو بقبلة معروفة', 'compass', 'إن كانت بوصلة هاتفك منحرفة، تصحّحها مرة واحدة فيستقيم اتجاه القبلة.', ['افتح «القبلة». تأكد أن «الموقع المستعمل» هو موقعك الدقيق لا اسم المدينة.', 'بالشمس (نهارًا والشمس ظاهرة): افتح تبويب «الشمس»، وجّه رأس الهاتف نحو الشمس تمامًا وهو مستوٍ، ثم اضغط «رأس الهاتف الآن نحو الشمس: صحِّح».', 'بقبلة معروفة (في مسجد مثلًا): وجّه رأس الهاتف نحو القبلة المؤكدة، افتح «ضبط يدوي» واضغط «اعتمد هذا الاتجاه». إن كان الفرق كبيرًا طلب منك التطبيق تأكيدًا.', 'لإلغاء التصحيح اضغط «إلغاء التصحيح» فتعود قراءة الحسّاس كما هي.', 'أسفل الصفحة «معلومات للتشخيص» مع زر نسخ، ترسلها إن أردت أن نفحص القراءة.'], 'التصحيح يصلح للمكان الذي ضبطته فيه. إن انتقلت إلى مكان آخر أو تغيّر ما حولك من معادن فأعد التصحيح. والبوصلة قد تدّعي دقة عالية وهي منحرفة.', '#/qibla', 'افتح القبلة'],
    ['النسخ الاحتياطي ونقل بياناتك', 'save', 'بياناتك في جهازك فقط. تحفظها بنفسك وتستعيدها متى شئت.', ['افتح «المزيد» ← «نسخ احتياطي».', 'اضغط «نسخ النسخة الاحتياطية»، أو «مشاركة» لإرسالها لنفسك، أو «حفظ في ملف».', 'النسخة فيها التقدّم والمفضلة والمسبحة والصيام والإعدادات.', 'بعد تثبيت التطبيق في هاتف جديد: افتح نفس الصفحة والصق النص واضغط «استعادة»، أو «استعادة من ملف».', 'يحفظ التطبيق أيضًا نسخة يومية على جهازك (آخر ثلاث) تستعيد منها بضغطة.'], 'التطبيق لا يرفع بياناتك إلى أي حساب ولا ينسخها تلقائيًا خارج الجهاز. إذا حذفته ثم نزّلته بدأ من الصفر، فخذ نسختك قبل الحذف. صور الثيم لا تدخل في النسخة.', '#/backup', 'افتح النسخ الاحتياطي'],
    ['إعادة الضبط', 'info', 'ثلاث درجات: تصفير اليوم، إعادة الثيم، إعادة التطبيق كله.', ['تصفير تقدّم اليوم: الإعدادات ← «تصفير تقدّم اليوم». يصفّر أذكار اليوم فقط.', 'إعادة الثيم: الإعدادات ← المظهر ← «الثيم» ← آخر الصفحة «إعادة الثيم إلى الوضع الأصلي». يعيد الصورة والألوان والنمط ويحذف صورك، ولا يمسّ تقدّمك.', 'إعادة ضبط التطبيق: الإعدادات ← «إعادة ضبط التطبيق». تعيده كما كان عند أول تنزيل.', 'للتأكيد تسحب مقبضًا في نافذة التحذير، فلا يقع الحذف بلمسة خاطئة.'], 'إعادة ضبط التطبيق تحذف كل شيء ولا رجوع عنها: الإعدادات والتقدّم والمفضلة والموقع وصور الثيم وما نزّلته من تفسير وتلاوات. خذ نسخة احتياطية قبلها إن أردت بياناتك.', '#/settings', 'افتح الإعدادات'],
    ['المواقيت والموقع', 'pin', 'مواقيت الصلاة لموقعك بلا إنترنت.', ['افتح تبويب «المواقيت»: مواقيت اليوم، وتتنقل بين الأيام بالسهمين.', 'لتغيير الموقع المس اسم المدينة في الرئيسية: اختر مدينة من القائمة، أو «موقعي الدقيق» بالـGPS.', 'من الإعدادات ← «المواقيت والموقع» تختار طريقة الحساب والمذهب في العصر، وتعدّل كل وقت بالدقائق إن خالف مسجدك.', 'ومنها تصحيح التاريخ الهجري يومًا أو يومين إن خالف رؤية بلدك.'], 'المواقيت محسوبة فلكيًا وقد تختلف دقيقة أو دقيقتين عن تقويم بلدك.', '#/times', 'افتح المواقيت'],
  ];
  function viewHelpTopic(i) {
    var h = HTOP[i], n = HTOP.length;
    var out = '<div class="top"><a class="ibtn" href="#/help" aria-label="رجوع">' + svg('back') + '</a><h1>' + h[0] + '<span class="sub">' + ar(i + 1) + ' من ' + ar(n) + '</span></h1><span style="width:46px"></span></div>' +
      '<div class="card" style="line-height:1.9">' + h[2] + '</div>' +
      (h[7] ? '<img class="hlimg" alt="" loading="lazy" src="img/help/' + h[7] + '.webp">' : '') +
      h[3].map(function (s, k) { return '<div class="card hls"><i>' + ar(k + 1) + '</i><div>' + s + '</div></div>'; }).join('') +
      (h[4] ? '<div class="card hlw"><b>تنبيه</b><div>' + h[4] + '</div></div>' : '') +
      '<a class="btn" href="' + h[5] + '" style="display:block;text-decoration:none">' + h[6] + '</a>' +
      '<div class="hdnav">' + (i > 0 ? '<a class="btn ghost" href="#/help/' + (i - 1) + '" style="text-decoration:none">السابق</a>' : '<span style="flex:1"></span>') + (i < n - 1 ? '<a class="btn ghost" href="#/help/' + (i + 1) + '" style="text-decoration:none">التالي</a>' : '<span style="flex:1"></span>') + '</div>';
    mount(out, { tab: 'settings', keep: false });
  }
  function viewHelp(arg) {
    if (arg != null && arg !== '' && HTOP[+arg]) { viewHelpTopic(+arg); return; }
    var all = HELP2.concat(HELP);
    var out = '<div class="top"><a class="ibtn" href="#/settings" aria-label="رجوع">' + svg('back') + '</a><h1>شَرْحُ الْبَرْنَامَج</h1><span style="width:46px"></span></div>' +
      '<input id="hlq" type="search" autocomplete="off" placeholder="ابحث في الشرح" aria-label="بحث" style="width:100%;border-radius:16px;border:1px solid var(--bd);padding:13px 14px;background:var(--surf);color:inherit;font:inherit">' +
      '<div class="card" id="hltop" style="line-height:1.9;box-shadow:0 0 0 1.5px var(--ac) inset"><b style="color:var(--ac)">الأذان لا يعمل أو يتأخر؟</b><ol style="margin:8px 0 10px;padding-inline-start:20px;font-size:14px"><li>تأكد أن «الأذان عند دخول الوقت» مفعّل.</li><li>اسمح بالإشعارات وبالمنبّهات الدقيقة للتطبيق.</li><li>استثنِ التطبيق من توفير البطارية.</li><li>جرّب «تجربة الأذان الحقيقي بعد دقيقة».</li></ol><a class="btn" href="#/settings" style="display:block;text-decoration:none">افتح إعدادات الأذان</a></div>' +
      '<div class="sectitle" id="hlth">شروح بالخطوات</div><div class="p2grid" id="hltopics">' + HTOP.map(function (h, i) { return '<a class="h2card p2t" href="#/help/' + i + '"><i>' + (svg(h[1]) || svg('info')) + '</i><b>' + h[0] + '</b></a>'; }).join('') + '</div><div class="sectitle">أسئلة شائعة</div>' +
      '<div class="card" style="line-height:2" id="hllist">';
    all.forEach(function (h) { out += '<details style="padding:8px 0;border-bottom:1px solid var(--bd)"><summary style="font-weight:800;cursor:pointer;color:var(--ac)">' + h[0] + '</summary><div style="padding:8px 4px 4px;color:var(--tx);font-size:16px">' + esc(h[1]) + '</div></details>'; });
    out += '</div><div id="hlnone" hidden style="text-align:center;color:var(--mu);padding:14px">لا نتائج</div>';
    mount(out, { tab: 'settings', keep: false });
    var q = $('#hlq'); if (q) q.oninput = function () {
      var v = strip(q.value).trim(), n = 0;
      [].forEach.call(document.querySelectorAll('#hllist details'), function (d) { var hit = !v || strip(d.textContent).indexOf(v) > -1; d.style.display = hit ? '' : 'none'; if (hit) n++; });
      $('#hltopics').style.display = $('#hlth').style.display = v ? 'none' : '';
      $('#hltop').style.display = (!v || strip($('#hltop').textContent).indexOf(v) > -1) ? '' : 'none'; $('#hlnone').hidden = n > 0 || $('#hltop').style.display !== 'none';
    };
  }

  /* ---------------- actions ---------------- */
  function afterSettingsChange() { applyTheme(); scheduleReminders(); }
  /* شاشة الأذان تُعرض فقط لصلاة حان وقتها قبل أقل من 25 دقيقة (أو تجربة «بعد دقيقة»)، حتى لا يعيد أندرويد فتح أذان قديم من قائمة التطبيقات الأخيرة */
  function adhanFresh(pr) {
    try {
      var g = G(), now = Date.now(), W = 25 * 60000;
      if (g._t && g._t.p === pr && Math.abs(now - g._t.at) < W) return true;
      if (pr === 'jumua1') { var tj = P.timesFor(new Date(now), g.loc, g.method, g.madhab), aj = tj.dhuhr.getTime() - ((g.notif.jumua1 && g.notif.jumua1.min) || 30) * 60000; return P.isFriday(tj.dhuhr, g.loc.tz) && now - aj >= -60000 && now - aj < W; }
      for (var d = -1; d <= 0; d++) { var tt = P.timesFor(new Date(now + d * 864e5), g.loc, g.method, g.madhab); if (tt[pr] && now - tt[pr].getTime() >= -60000 && now - tt[pr].getTime() < W) return true; }
      return false;
    } catch (e) { return true; }
  }
  function scheduleReminders() {
    try { var list = R.build(G(), new Date(), 45); try { if (window.Worship) list = list.concat(Worship.build(new Date())).sort(function (x, y) { return x.at - y.at; }); } catch (eW) {} var gt = G()._t; if (gt && gt.at > Date.now() + 5000) { var na = G().notif.adhan; list.push({ id: 'adtest', at: gt.at, title: 'حَانَ وَقْتُ صَلَاةِ ' + (gt.name || ''), body: 'تجربة الأذان الحقيقي', route: 'adhan/' + gt.p, ch: 'prayer', adhan: 1, prayer: gt.p, out: na.out || 'both', vis: 1, voice: regVoice(na.voice), fvoice: 'makkah' }); list.sort(function (a, b) { return a.at - b.at; }); } bridge('scheduleReminders', JSON.stringify(list)); } catch (e) { /* never block UI */ }
    try { var dl = Object.keys(A.items).map(function (k) { return A.items[k]; }).filter(function (i) { return i.text && i.text.length < 110 && !i.quran; }).map(function (i) { return { t: i.text, s: (i.source || '').split('،')[0].slice(0, 40) }; }); bridge('setDhikrList', JSON.stringify(dl)); } catch (e) { }
    try { var g0 = G(), wl = [], PN = { fajr: 'الفجر', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' }; for (var d = 0; d < 3; d++) { var tt = P.timesFor(new Date(Date.now() + d * 864e5), g0.loc, g0.method, g0.madhab); ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(function (k) { if (tt[k]) wl.push({ n: k === 'dhuhr' && P.isFriday(tt[k], g0.loc.tz) ? 'الجمعة' : PN[k], at: tt[k].getTime() }); }); } bridge('setPrayerTimes', JSON.stringify(wl)); } catch (e) { }
  }
  function rerender() { var y = $('#view').scrollTop; route(true); $('#view').scrollTop = y; }
  document.addEventListener('change', function (e) {
    var el = e.target.closest('[data-act]'); if (!el) return; var g = G(), a = el.getAttribute('data-act');
    if (a === 'j1min') { g.notif.jumua1.min = +el.value || 30; save(); afterSettingsChange(); rerender(); return; }
    if (a === 'uilang') { if (window.I18n) I18n.set(el.value); return; } else if (a === 'hijriadj') g.hijriAdj = +el.value; else if (a === 'font') g.fontText = el.value; else if (a === 'hmode') g.hapticMode = el.value; else if (a === 'uistyle') { setUi(el.value); rerender(); return; } else if (a === 'sfxvol') { g.sfx = g.sfx || {}; g.sfx.vol = +el.value || 0.5; save(); if (window.Sfx) Sfx.play('tap', true); return; } else if (a === 'dimafter') { g.dimAfter = +el.value; if (window.Dim) Dim.arm(); } else if (a === 'method') { g.method = el.value; g.methodUser = true; } else if (a === 'madhab') g.madhab = el.value; else if (a === 'adhanout') g.notif.adhan.out = el.value; else if (a === 'adack') g.notif.adhan.ack = el.checked; else if (a === 'khtime') { g.notif.khatma.time = el.value || '21:00'; } else if (a === 'advoice') { g.notif.adhan.voice = el.value; stopAdPrev(); } else if (a === 'adfvoice') { g.notif.adhan.fvoice = el.value; stopAdPrev(); } else if (a === 'adhanper') { var ad = g.notif.adhan; ad.per = ad.per || {}; if (el.value === 'def') delete ad.per[el.getAttribute('data-p')]; else ad.per[el.getAttribute('data-p')] = el.value; } else if (a === 'splash') { g.splash = el.value; save(); if (window.Splash) Splash.show(el.value === 'off' ? null : el.value); return; } else return;
    save(); afterSettingsChange(); rerender();
  });
  document.addEventListener('input', function (e) {
    var el = e.target.closest('[data-act="fsize"]'); if (!el) return; G().textSize = +el.value; save(); applyTheme(); var fv = $('#fsval'); if (fv) fv.textContent = ar(+el.value);
  });
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el || el.tagName === 'SELECT' || el.tagName === 'INPUT') return;
    var a = el.getAttribute('data-act'), g = G();
    if (a === 'adshake') { g.notif.adhan.shake = !g.notif.adhan.shake; save(); rerender(); return; }
    if (a === 'skymotion') { g.skyMotion = g.skyMotion === false; save(); rerender(); return; }
    if (a === 'reducemotion') { g.reduceMotion = !g.reduceMotion; save(); rerender(); return; }
    if (a === 'wnnet') { g.net = true; save(); if (window.NetSvc) NetSvc.refresh(g, function () { if (/^#\/(home)?$/.test(location.hash) || !location.hash) route(); }, true); closeSheet(); toast('فُعّلت خدمات الإنترنت'); return; }
    if (a === 'whatsnew') { closeSheet(); go('whatsnew'); return; }
    if (a === 'sfxon') { g.sfx = g.sfx || {}; g.sfx.on = g.sfx.on === false; save(); rerender(); return; }
    if (a === 'sfxtry') { if (window.Sfx) Sfx.play(el.getAttribute('data-k'), true); return; }
    if (a.indexOf('sfx_') === 0) { g.sfx = g.sfx || {}; var sk = a.slice(4); g.sfx[sk] = g.sfx[sk] === false; save(); rerender(); return; }
    if (a === 'autolite') { g.autoLite = g.autoLite === false; if (g.autoLite === false) g.liteAuto = false; else g.perfAsked = 0; save(); applyLite(); toast(g.autoLite === false ? 'سيبقى النمط الزجاجي دائمًا' : 'سأقترح عليك النمط الخفيف إن ثقلت الحركة'); rerender(); return; }
    if (a === 'amb') { g.amb = g.amb === false; save(); if (window.Ambient) Ambient.apply(); rerender(); return; }
    if (a === 'motiv') { g.motiv = g.motiv === false; save(); rerender(); return; }
    if (a === 'qtab') { QTAB = el.getAttribute('data-t') === 'sun' ? 'sun' : 'compass'; var qa = $('#q2c'), qb = $('#q2s'); if (qa && qb) { qa.hidden = QTAB === 'sun'; qb.hidden = QTAB !== 'sun'; [].forEach.call(document.querySelectorAll('.q2tabs button'), function (b) { b.classList.toggle('on', b.getAttribute('data-t') === QTAB); }); var qt = $('#q2top'); if (qt) qt.textContent = QTAB === 'sun' ? 'بالشمس: لا تحتاج حسّاس البوصلة' : 'أدر الجوال حتى تصير الإبرة في الأعلى'; } return; }
    if (a === 'netsvc') { g.net = !g.net; save(); if (!g.net && window.NetSvc) NetSvc.clear(); else if (window.NetSvc) NetSvc.refresh(g, null, true); toast(g.net ? 'فُعّلت خدمات الإنترنت' : 'أُوقفت خدمات الإنترنت وحُذف ما حُفظ منها'); rerender(); return; }
    var tog = { autoseason: ['autoSeason'], sacredbanner: ['sacredBanner'], haptics: ['haptics'], keepawake: ['keepAwake'], autoadv: ['autoAdvance'], adhlock: ['adhLock'] };
    if (a === 'dimmushaf') { g.dimMushaf = g.dimMushaf === false; save(); if (window.Dim) Dim.arm(); rerender(); return; }
    if (tog[a]) { g[tog[a][0]] = !g[tog[a][0]]; save(); afterSettingsChange(); rerender(); return; }
    var m;
    if (a === 'sea-eid2') { var on = !(g.seasonThemes.eidFitr !== false && g.seasonThemes.eidAdha !== false); g.seasonThemes.eidFitr = on; g.seasonThemes.eidAdha = on; save(); afterSettingsChange(); rerender(); return; }
    if ((m = /^sea-(\w+)$/.exec(a))) { g.seasonThemes[m[1]] = !g.seasonThemes[m[1]]; save(); afterSettingsChange(); rerender(); return; }
    var nxm = /^nx-(\w+)$/.exec(a); if (nxm && g.notif[nxm[1]]) { g.notif[nxm[1]].on = !g.notif[nxm[1]].on; save(); scheduleReminders(); rerender(); return; }
    var nt = { 'n-morning': g.notif.morning, 'n-evening': g.notif.evening, 'n-after': g.notif.afterPrayer, 'n-alert': g.notif.prayerAlert, 'n-adhan': g.notif.adhan };
    if (a === 'adack') { g.notif.adhan.ack = !g.notif.adhan.ack; save(); rerender(); return; }
    if (a === 'adpick') { if (!g.notif.adhan.ack) return; bridge('pickAdhan', el.getAttribute('data-w')); return; }
    if (a === 'adrm') { stopAdPrev(); bridge('removeCustomAdhan', el.getAttribute('data-w')); if (el.getAttribute('data-w') === 'regular') g.notif.adhan.voice = 'makkah'; save(); scheduleReminders(); toast('تم الحذف · عاد أذان الحرم المكي'); rerender(); return; }
    if (a === 'adprev') {
      var w = el.getAttribute('data-w'), key = w === 'fajr' ? 'fajr:makkah' : 'v:' + regVoice(g.notif.adhan.voice);
      if (!B) { toast('المعاينة تعمل في تطبيق أندرويد'); return; }
      var wasOn = el.getAttribute('data-playing') === '1'; stopAdPrev();
      if (wasOn) return;
      var r = bridge('previewAdhan', key);
      if (typeof r === 'string' && r.indexOf('err:') === 0) { toast(r.slice(0, 80)); return; }
      if (typeof r === 'string' && r.indexOf('play') === 0) {  adPrevBtn = el; adPrevTxt = el.textContent; el.setAttribute('data-playing', '1'); el.textContent = '■ إيقاف'; adPrevTimer = setTimeout(stopAdPrev, 15400); if (window.AdhanScreen && g.notif.adhan.visual !== false) { var cpv = P.currentPrayer(new Date(), g.loc, g.method, g.madhab), pv = w === 'fajr' ? 'fajr' : ((cpv && cpv.id && cpv.id !== 'sunrise' && cpv.id !== 'fajr') ? cpv.id : 'dhuhr'); AdhanScreen.show(pv, { onStop: function () { stopAdPrev(); } }); clearTimeout(adPrevTimer); adPrevTimer = setTimeout(function () { stopAdPrev(); if (window.AdhanScreen) AdhanScreen.stop(); }, 15400); } }
      return;
    }
    if (a === 'n-advis') { g.notif.adhan.visual = !g.notif.adhan.visual; save(); scheduleReminders(); rerender(); return; }
    if (a === 'adreal') { var nxr = P.nextEvent(new Date(), g.loc, g.method, g.madhab), pr = (nxr && nxr.id && nxr.id !== 'sunrise') ? nxr.id : 'dhuhr'; g._t = { at: Date.now() + 60000, p: pr, name: P.nameOf(pr, new Date(), g.loc.tz) }; save(); scheduleReminders(); toast('سَيَصِلُكَ أَذَانُ ' + P.nameOf(pr, new Date(), g.loc.tz) + ' بَعْدَ دَقِيقَة'); return; }
    if (a === 'adhantest') { var cp0 = P.nextPrayer(new Date(), g.loc, g.method, g.madhab), pt = (cp0 && cp0.id) ? cp0.id : 'isha';
      stopAdPrev(); try { if (window._adT) { window._adT.pause(); window._adT = null; } } catch (e) {}
      var ap = pt === 'fajr' ? 'adhan_fajr.mp3' : 'adhan.mp3';
      var base = 'adhan/';
      try { var au = new Audio(base + ap); window._adT = au; au.play(); } catch (e) {}
      AdhanScreen.show(pt, { onStop: function () { try { if (window._adT) { window._adT.pause(); window._adT = null; } } catch (e) {} bridge('stopAdhanPreview'); } });
      return; }
    if (nt[a]) { nt[a].on = !nt[a].on; if (a === 'n-adhan') nt[a].userOff = !nt[a].on; save(); scheduleReminders(); rerender(); return; }
    switch (a) {
      case 'sjump': var ts = document.querySelectorAll('#view .sectitle'), te = ts[+el.getAttribute('data-i')]; if (te) te.scrollIntoView({ block: 'start' }); break;
      case 'tap': tapCount(); break;
      case 'rreset': (function () {
        closeSheet(); var el = document.createElement('div'); el.className = 'sheet h2sheet';
        el.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div class="dtitle" style="font-size:16px">تصفير العدّاد</div><button type="button" class="btn" data-rr="one" style="width:100%">تصفير هذا الذكر فقط</button><button type="button" class="btn ghost" data-rr="all" style="width:100%">تصفير كل «' + esc(strip(setTitle(RD.k))) + '» والبدء من أولها</button><button type="button" class="btn ghost" data-rr="x" style="width:100%">إلغاء</button></div>';
        el.addEventListener('click', function (e) { var b = e.target.closest('[data-rr]'), v = b && b.getAttribute('data-rr'); if (e.target === el || v === 'x') { el.remove(); return; } if (!v) return;
          clearTimeout(advT); if (v === 'one') { setCount(RD.k, RD.it.id, 0); } else RD.its.forEach(function (x) { setCount(RD.k, x.id, 0); });
          el.remove(); if (v === 'all') { toast('صُفِّرت الأذكار وتبدأ من أولها'); if (RD.idx === 0) viewReader(RD.k, 0); else go('read/' + RD.k + '/0', true); } else { refreshCounter(); toast('صُفِّر عدّاد هذا الذكر'); } });
        $('#app').appendChild(el);
      })(); break;
      case 'rsnd': soundSheet(); break;
      case 'prev': clearTimeout(advT); if (RD.idx > 0) go('read/' + RD.k + '/' + (RD.idx - 1), true); break;
      case 'next': nextItem(); break;
      case 'fav': var i = S.favs.indexOf(RD.it.id); if (i > -1) S.favs.splice(i, 1); else S.favs.push(RD.it.id); save(); viewReader(RD.k, RD.idx); toast(i > -1 ? 'أُزِيلَ مِنَ الْمُفَضَّلَة' : 'أُضِيفَ إِلَى الْمُفَضَّلَة'); break;
      case 'sfminus': case 'sfplus': g.textSize = Math.max(14, Math.min(60, g.textSize + (a === 'sfplus' ? 2 : -2))); save(); applyTheme(); rerender(); break;
      case 'fminus': case 'fplus': g.textSize = Math.max(14, Math.min(60, g.textSize + (a === 'fplus' ? 2 : -2))); save(); applyTheme(); toast('حَجْمُ الْخَطّ ' + ar(g.textSize)); break;
      case 'share': shareText(itemShareText(RD.it)); break;
      case 'copy': copyText(itemShareText(RD.it)); break;
      case 'fadl': fadlSheet(RD.it); break;
      case 'closesheet': gpsTok++; closeSheet(); break;
      case 'home': closeSheet(); go('home'); break;
      case 'thedit': thEdit = !thEdit; rerender(); break;
      case 'thlock': toast('ثيمات المناسبات أساسية ولا تُحذف'); break;
      case 'thnew': if (window.CustomTheme) CustomTheme.pick(function (rec) { toast('تم إنشاء الثيم'); thTab = 'mine'; startPreview(rec.id); }); break;
      case 'thhide': { var hid = el.getAttribute('data-id'), ht = T.BY_ID[hid]; if (!ht || ht.season) { toast('ثيمات المناسبات أساسية ولا تُحذف'); break; }
        if (ht.custom) { confirmSheet('حذف ثيمك «' + esc(ht.name) + '» نهائيًّا مع صورته؟ لا يمكن التراجع.', 'حذف نهائيًّا', function () { if (g.theme === hid) g.theme = 'auto'; CustomTheme.remove(hid); save(); applyTheme(); toast('تم الحذف'); rerender(); }); break; }
        var vis = T.THEMES.filter(function (t) { return (g.hiddenThemes || []).indexOf(t.id) < 0; }); if (vis.length <= 3) { toast('أبقِ ثلاثة ثيمات على الأقل'); break; }
        confirmSheet('حذف ثيم «' + esc(ht.name) + '» من القائمة؟ يمكنك استعادته لاحقًا من تبويب «المحذوفة».', 'حذف', function () { g.hiddenThemes = g.hiddenThemes || []; if (g.hiddenThemes.indexOf(hid) < 0) g.hiddenThemes.push(hid); if (g.theme === hid) g.theme = 'auto'; save(); applyTheme(); toast('تم حذف الثيم'); rerender(); }); break; }
      case 'thshow': { var sid = el.getAttribute('data-id'); g.hiddenThemes = (g.hiddenThemes || []).filter(function (x) { return x !== sid; }); save(); applyTheme(); toast('تمت الاستعادة'); rerender(); break; }
      case 'thtab': thTab = el.getAttribute('data-t'); rerender(); break;
      case 'theme': startPreview(el.getAttribute('data-id')); break;
      case 'thcust': if (window.CustomTheme) CustomTheme.customize(el.getAttribute('data-id'), function (rec) { toast('تم حفظ التخصيص'); if (PREV) { setThemeAttr(rec.id); viewHome(); var bgc = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(); bridge('setBarColor', bgc, !!rec.dark); } }); break;
      case 'prevok': endPreview(true); break;
      case 'prevback': endPreview(false); break;
      case 'locsheet': locSheet(); break;
      case 'gps': useGPS(); break;
      case 'gpsq': qAutoFix(true); break;
      case 'qdgcopy': copyText(window.__qdiag || ''); break;
      case 'qsunclr': G().qOff = 0; G().qOffBy = ''; save(); toast('أُلغي التصحيح'); route(true); break;
      case 'qsuncal': (function () {
        var g2 = G(), QL2 = qLoc() || g2.loc, sp = sunPos(new Date(), QL2.lat, QL2.lng), t = window.__qTrue;
        if (sp.alt < 5) { toast('الشمس غير ظاهرة الآن. المعايرة بالشمس نهارًا فقط'); return; }
        if (sp.alt > 65) { toast('الشمس عالية جدًا الآن فلا يتحدد اتجاهها بدقة. أعد المحاولة بعد ساعة أو ساعتين'); return; }
        if (!t || Date.now() - t.at > 1500) { toast('لا تصل قراءة من البوصلة الآن'); return; }
        if (t.flat === false) { toast('اجعل الهاتف مستويًا ثم أعد الضغط'); return; }
        var off = ((sp.az - t.h + 540) % 360) - 180; off = Math.round(off * 10) / 10;
        g2.qOff = off; g2.qOffBy = 'sun'; g2.qOffAt = Date.now(); save(); buzz(40, true);
        toast(Math.abs(off) < 3 ? 'بوصلتك دقيقة (الفرق ' + sgn1(off) + ')' : 'صُحّحت البوصلة: ' + sgn1(off)); route(true);
      })(); break;
      case 'city': var c = P.CITIES[+el.getAttribute('data-i')]; g.loc = { mode: 'city', name: c.name, lat: c.lat, lng: c.lng, tz: c.tz }; g.method = c.method; g.methodUser = false; save(); gpsTok++; closeAllSheets(); afterSettingsChange(); toast('تم اختيار ' + c.name); route(true); break;
      case 'gpscancel': gpsTok++; locSheet(); break;
      case 'dayprev': TIMES_OFF--; viewTimes(); break;
      case 'daynext': TIMES_OFF++; viewTimes(); break;
      case 'qcal': if (window.__qcal) window.__qcal(); break;
      case 'qadj': if (window.__qadj) window.__qadj(); break;
      case 'qadjok': if (window.__qadjA) window.__qadjA('ok'); break;
      case 'qadjm': if (window.__qadjA) window.__qadjA('m'); break;
      case 'qadjp': if (window.__qadjA) window.__qadjA('p'); break;
      case 'qadjz': if (window.__qadjA) window.__qadjA('z'); break;
      case 'sysnotif': bridge('openNotifSettings'); break;
      case 'openexact': bridge('openExactAlarmSettings'); break;
      case 'openbatt': bridge('openBatterySettings'); break;
      case 'sensor': if (window.__bindCompass) window.__bindCompass(); break;
      case 'tastap': S.tasbih.count++; S.tasbih.total++; save(); refreshTas(); buzz(S.tasbih.count % S.tasbih.target === 0 ? [30, 40, 60] : 10, S.tasbih.count % S.tasbih.target === 0); break;
      case 'tasreset': S.tasbih.count = 0; save(); refreshTas(); break;
      case 'tasdhikr': S.tasbih.dhikr = +el.getAttribute('data-i'); S.tasbih.target = TAS[S.tasbih.dhikr][1]; S.tasbih.count = 0; save(); viewTasbih(); break;
      case 'tasfree': { var fe = document.createElement('div'); fe.className = 'sheet'; fe.style.zIndex = 9500;
        fe.innerHTML = '<div class="in" role="dialog" aria-modal="true"><b>اكتب الذكر الذي تريد التسبيح به</b><input id="tasfin" type="text" maxlength="80" autocomplete="off" value="' + esc(S.tasbih.free || '') + '" style="padding:12px;border-radius:14px;border:1px solid var(--bd);background:var(--surf);color:var(--tx);font:inherit"><div style="display:flex;gap:8px"><button class="btn ghost" data-cf="no" style="flex:1">إلغاء</button><button class="btn" data-cf="ok" style="flex:1">ابدأ</button></div></div>';
        fe.onclick = function (ev) { var bb = ev.target.closest('[data-cf]'); if (ev.target === fe || (bb && bb.getAttribute('data-cf') === 'no')) fe.remove(); else if (bb) { var txt = (document.getElementById('tasfin').value || '').trim(); if (!txt) return; S.tasbih.free = txt; S.tasbih.dhikr = TAS.length; S.tasbih.count = 0; save(); fe.remove(); viewTasbih(); } };
        document.body.appendChild(fe); setTimeout(function () { var q = document.getElementById('tasfin'); if (q) q.focus(); }, 50); break; }
      case 'tastarget': S.tasbih.target = +el.getAttribute('data-n'); save(); viewTasbih(); break;
      case 'clnorm': case 'clvoice': var gg = G(); if (a === 'clnorm') gg.clNorm = !gg.clNorm; else gg.clVoice = !gg.clVoice; save(); bridge('setClarity', (gg.clNorm ? 1 : 0) | (gg.clVoice ? 2 : 0)); viewSettings(); break;
      case 'bkcopy': copyText('AZKAR-BACKUP:' + btoa(unescape(encodeURIComponent(localStorage.getItem(KEY) || '{}')))); break;
      case 'bkrestore': restoreSheet(); break;
      case 'resetall': resetSheet(); break;
      case 'resetday': delete S.progress[dayKey()]; save(); toast('تم تصفير تقدّم اليوم'); break;
      case 'exact': bridge('openExactAlarmSettings'); break;
      case 'battery': bridge('openBatterySettings'); break;
      case 'exitapp': bridge('exitApp'); break;

    }
  });

  var MV = window.MushafView ? window.MushafView({ mount: mount, esc: esc, go: go, save: save, S: function () { return S; }, G: G, toast: toast, copy: copyText, share: shareText, keepAwake: keepAwake, onCleanup: function (f) { cleanup.push(f); } }) : null;
  /* ---------------- router ---------------- */
  function route(keep) {
    clearRoute(); clearTimeout(advT);
    var h = (location.hash || '#/home').replace(/^#\/?/, ''), p = h.split('/');
    var page = p[0] || 'home';
    if (page !== 'times') TIMES_OFF = TIMES_OFF; // keep chosen day while on the page
    switch (page) {
      case 'mushaf': if (MV) MV.render(p[1] ? (p[1] === 'last' ? 'last' : +p[1]) : null); break;
      case 'times': viewTimes(); break;
      case 'qibla': viewQibla(); break;
      case 'tasbih': viewTasbih(); break;
      case 'adhan': try { history.replaceState(null, '', '#/'); } catch (e) {} if (window.AdhanScreen && G().notif.adhan.visual !== false && adhanFresh(p[1])) { viewHome(); AdhanScreen.show(p[1]); } else viewHome(); break;
      case 'help': viewHelp(p[1]); break;
      case 'umrah': case 'hajj': if (window.Manasik) Manasik.view(p[0]); else viewHome(); break;
      case 'duha': if (window.Worship) Worship.duha(); else viewHome(); break;
      case 'summary': if (window.Worship) Worship.summary(); else viewHome(); break;
      case 'adhanalarm': try { history.replaceState(null, '', '#/'); } catch (eA) {} viewHome(); if (window.Worship) Worship.ringIfLive(p[1]); break;
      case 'alarms': if (window.Worship) Worship.alarms(); else viewHome(); break;
      case 'hlib': if (window.HLib) HLib.view({ S: function () { return S; }, save: save, esc: esc, ar: ar, svg: svg, mount: mount, shareText: shareText, toast: toast }, p); else viewHome(); break;
      case 'hadith': if (window.HadithPage) HadithPage.view({ S: function () { return S; }, save: save, esc: esc, ar: ar, svg: svg, mount: mount, shareText: shareText }, p[1]); else viewHome(); break;
      case 'settings': viewSettings(); break;
      case 'themes': viewThemes(); break;
      case 'whatsnew': viewWhatsNew(); break;
      case 'adhkar': viewAdhkar(p[1]); break;
      case 'list': viewList(p[1] || 'morning'); break;
      case 'read': viewReader(p[1] || 'morning', +p[2] || 0); break;
      default: if (!(window.Extras && window.Extras.route(page, p))) viewHome();
    }
    if (page === 'qibla' || page === 'tilawa') { if (G().keepAwake !== false) keepAwake(true); cleanup.push(function () { keepAwake(false); }); }
  }
  /* ---------- v114: الرجوع التتابعي ----------
     نسجّل طريق المستخدم خطوةً خطوة (NS). سهم الرجوع وزر الهاتف يرجعان خطوة واحدة إلى الصفحة التي جاء منها فعلًا وعند نفس موضع التمرير.
     - التنقل داخل نفس القارئ/صفحات المصحف/الحديث التالي = نفس الخطوة (لا تتراكم).
     - الضغط على تبويب في الشريط السفلي، أو الذهاب إلى الرئيسية، يبدأ طريقًا جديدًا. */
  function nHash() { return (location.hash || '#/home').replace(/^#\/?/, '') || 'home'; }
  function nKey(h) {
    var p = h.split('/');
    if (p[0] === 'read') return 'read/' + (p[1] || '');
    if (p[0] === 'mushaf') return p.length > 1 ? 'mushaf/*' : 'mushaf';
    if (p[0] === 'hadith') return 'hadith';
    if (p[0] === 'hlib' && p.length === 3 && /^\d+$/.test(p[2])) return 'hlib/' + p[1] + '/*';
    if (p[0] === 'adhanalarm' || p[0] === 'adhan') return 'home';
    return h;
  }
  var NS = [{ h: nHash(), y: 0 }], NBACK = false, NTAB = false, NRESTORE = null;
  if (NS[0].h !== 'home') NS.unshift({ h: 'home', y: 0, soft: true });      // فُتح التطبيق على صفحة داخلية (من إشعار): ما قبلها الرئيسية
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    if (t.closest('#nav a, #nav button')) { NTAB = true; setTimeout(function () { NTAB = false; }, 500); return; }
    var b = t.closest('a[aria-label="رجوع"]'); if (b && b.closest('#view')) { e.preventDefault(); e.stopPropagation(); navBack((b.getAttribute('href') || '').replace(/^#\/?/, '')); }
  }, true);
  function navBack(fallback) {
    if (NS.length > 1) { NS.pop(); NBACK = true; var t = NS[NS.length - 1]; if (t.h === nHash()) { NBACK = false; NRESTORE = t.y; route(); navRestore(); } else go(t.h); return true; }
    var f = fallback || backTarget(); if (f && f !== nHash()) { NS = [{ h: f, y: 0 }]; NBACK = true; go(f); return true; }
    return false;
  }
  function navTrack() {
    var h = nHash(), top = NS[NS.length - 1], v = $('#view'), y = v ? v.scrollTop : 0;
    if (NBACK) { NBACK = false; NTAB = false; if (!top || top.h !== h) NS.push({ h: h, y: 0 }); NRESTORE = NS[NS.length - 1].y || 0; return; }
    NRESTORE = null;
    if (NTAB || h === 'home') { NTAB = false; NS = h === 'home' ? [{ h: 'home', y: 0 }] : [{ h: 'home', y: 0 }, { h: h, y: 0 }]; return; }
    if (top && nKey(top.h) === nKey(h)) { top.h = h; return; }                       // نفس الخطوة (الذكر التالي، الصفحة التالية)
    if (NS.length > 1 && nKey(NS[NS.length - 2].h) === nKey(h)) { NS.pop(); NS[NS.length - 1].h = h; NRESTORE = NS[NS.length - 1].y || 0; return; }   // رابط يعيد إلى الصفحة السابقة نفسها
    if (top) top.y = y;
    NS.push({ h: h, y: 0 }); if (NS.length > 40) NS.splice(1, NS.length - 40);
  }
  function navRestore() {
    if (NRESTORE == null) return; var y = NRESTORE, v = $('#view'), stop = false, n = 0; NRESTORE = null; if (!v || !y) return;
    function cancel() { stop = true; v.removeEventListener('touchstart', cancel); v.removeEventListener('wheel', cancel); }
    v.addEventListener('touchstart', cancel, { passive: true }); v.addEventListener('wheel', cancel, { passive: true });
    (function put() { if (stop) return; v.scrollTop = y; if (Math.abs(v.scrollTop - y) > 2 && n++ < 14) setTimeout(put, n < 5 ? 60 : 160); else cancel(); })();   // القوائم التي تُرسم متأخرة: نعيد المحاولة حتى تكتمل
  }
  window.__navStack = function () { return NS.map(function (x) { return x.h + '@' + Math.round(x.y); }); };
  window.addEventListener('hashchange', function () { if (!/^#\/times/.test(location.hash)) TIMES_OFF = 0; navTrack(); route(); navRestore(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { applyTheme(); scheduleReminders(); if (/^#\/(home)?$/.test(location.hash) || !location.hash) route(); } });
  setInterval(applyTheme, 10 * 60 * 1000);
  if (window.matchMedia) { try { window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { applyTheme(); }); } catch (e) {} }



  /* ---------- performance (lite) mode: removes blur/animations on weak or old WebViews ---------- */
  /* v109: النمط الزجاجي هو الأصل دائمًا. لا تحويل صامت: إن كانت الحركة ثقيلة فعلًا تظهر رسالة واضحة فيها «ابقَ على الزجاجي»،
     ومفتاح في الإعدادات العامة يلغي هذا التحويل التلقائي (g.autoLite). لم نعد نحكم على الهاتف بعدد أنويته. */
  function applyLite() { document.documentElement.classList.toggle('lite', liteOn()); try { if (window.Ambient) Ambient.apply(); } catch (e) {} }
  function perfNotice() {
    /* v110: اقتراح فقط. لا تحويل بلا ضغطة صريحة؛ إن تُركت الرسالة أُغلقت وبقي الزجاجي، ولا تُعرض إلا مرة واحدة. */
    if ($('#perfn')) return; var el = document.createElement('div'); el.id = 'perfn'; el.setAttribute('role', 'alertdialog'); el.setAttribute('aria-live', 'polite');
    var tm; try { var g0 = G(); g0.perfAsked = 1; save(); } catch (e0) {}
    el.innerHTML = '<p><b>الحركة ثقيلة على هاتفك الآن.</b> الشكل باقٍ على الزجاجي كما هو. إن أردته أسلس فحوّل إلى «النمط الخفيف»، وفيه تختفي الشمس والقمر وحالة الجو المتحركة وشفافية البطاقات.</p><div><button type="button" class="btn" id="perfstay">ابقَ على الزجاجي</button><button type="button" class="btn ghost" id="perfgo">حوّل إلى الخفيف</button></div><small>تغيّره متى شئت: الإعدادات ← المظهر ← «الثيم» ← «نمط الواجهة».</small>';
    $('#app').appendChild(el);
    function close() { clearTimeout(tm); el.remove(); }
    el.querySelector('#perfstay').onclick = function () { close(); var g = G(); g.autoLite = false; g.liteAuto = false; save(); applyLite(); };
    el.querySelector('#perfgo').onclick = function () { close(); var g = G(); g.liteAuto = true; save(); applyLite(); toast('تحوّل الشكل إلى النمط الخفيف'); };
    tm = setTimeout(close, 20000);
  }
  function probeFps() {
    var g = G(); if (g.autoLite === false || g.perfAsked || g.ui === 'classic' || liteOn()) return;
    var n = 0, t0 = 0, dead = Date.now() + 4000;
    function f(t) {
      if (document.hidden || Date.now() > dead) return;
      if (!t0) t0 = t; n++;
      if (t - t0 < 1200) return requestAnimationFrame(f);
      var fps = n * 1000 / (t - t0);
      if (fps < 40) perfNotice();
    }
    requestAnimationFrame(f);
  }
  applyLite();
  setTimeout(probeFps, 2500);

  /* ---------- Android system Back / exit ---------- */
  var lastBackAt = 0;
  var BACK_PARENT = { home: null, prophets: 'home', prophet: 'prophets', pquiz: 'prophets', mushaf: 'home', times: 'home', qibla: 'home', tasbih: 'home', settings: 'home', more: 'home', list: 'home', read: 'home', themes: 'settings', help: 'settings',
    hisn: 'more', events: 'more', fast: 'more', zakat: 'more', stats: 'more', backup: 'more', credits: 'more', privacy: 'more', radio: 'more', qiyam: 'more', mosques: 'more', tilawa: 'more' };
  function backTarget() {
    var p = location.hash.replace(/^#\/?/, '').split('/'), pg = p[0] || 'home';
    if (pg === 'qiyam' && p.length > 1) return 'qiyam';
    if (pg === 'hisn' && p.length > 1) return 'hisn';
    if (pg === 'read' && /^h\d+$/.test(p[1] || '')) return 'hisn';
    if (pg === 'read' && p[1]) return 'list/' + p[1];
    return Object.prototype.hasOwnProperty.call(BACK_PARENT, pg) ? BACK_PARENT[pg] : 'home';
  }
  /** returns true when the app handled Back itself; false => the native side should leave the app */
  window.__androidBack = function () {
    try {
      if (PREV) { endPreview(false); return true; }
      var ov = document.querySelector('.ctov'); if (ov) { ov.remove(); return true; }
      var s = document.querySelector('.sheet, .mzs'); if (s) { s.remove(); return true; }
      var sp = document.getElementById('splash'); if (sp) { sp.click(); return true; }
      if (document.getElementById('adhan') && window.AdhanScreen) { AdhanScreen.stop(); return true; }
      if (nHash() !== 'home' && navBack()) return true;
      var now = Date.now();
      if (now - lastBackAt < 2200) return false;
      lastBackAt = now; toast('اضغط رجوع مرة أخرى للخروج'); return true;
    } catch (e) { return false; }
  };

  window.AzkarApp = { _perfNotice: perfNotice, liteOn: liteOn, _qUnblend: qUnblend, _qHeading: qHeading, confirmSheet: confirmSheet, locTimes: locTimes, uiMode: uiMode, setUi: setUi, mount: mount, go: go, toast: toast, esc: esc, ar: ar, svg: svg, G: G, S: function () { return S; }, save: save, dayKey: dayKey, isDayDone: isDayDone, streak: streak, hijriNow: hijriNow, shareText: shareText, copyText: copyText, bridge: bridge, rerender: rerender, scheduleReminders: scheduleReminders, applyTheme: applyTheme, load: function () { load(); } };
  window.__sunPos = sunPos; window.AzkarApp.geoLocate = geoLocate; window.AzkarApp.geoMsg = geoMsg; window.AzkarApp.setLocFromPos = setLocFromPos;
  applyTheme();
  scheduleReminders();
  route();
  if (window.Splash && !/skipsplash/.test(location.search)) Splash.show('I', { cb: function () { if (window.Onboard) Onboard.maybe(); } }); else if (window.Onboard && !/skipsplash/.test(location.search)) Onboard.maybe();

  window.onAdhanPicked = function (w, ok, name) { if (ok === 1) { try { if (w === 'regular') G().notif.adhan.voice = 'custom'; save(); scheduleReminders(); } catch (e) {} toast('تم حفظ الصوت' + (name ? ': ' + name : '')); } else if (ok === -1) toast('الملف غير صالح أو كبير جدا'); rerender(); };
  try { bridge('setClarity', (G().clNorm ? 1 : 0) | (G().clVoice ? 2 : 0)); } catch (e) {}
  window.onAdhan = function (pr) { if (pr === 'alarm') { try { var z0 = G().wsnz, n0 = Date.now(), hit = null; (G().walarms || []).forEach(function (al) { if (al.on === false || !al.ring) return; var t = Worship.alarmAt(al, new Date()); if (t && Math.abs(t.getTime() - n0) < 90000) hit = al.id; }); if (!hit && z0) hit = z0.id; Worship.ring(String(hit || '').replace(/[^A-Za-z0-9]/g, '')); } catch (eR) {} return; } if (window.AdhanScreen && G().notif.adhan.visual !== false) AdhanScreen.show(pr); };
  var am = location.search.match(/adhan=(\w+)/); if (am) setTimeout(function () { AdhanScreen.show(am[1]); }, 300);

  // exposed for tests / native bridge deep-links
  window.__app = { go: go, state: function () { return S; }, route: route, hijriNow: hijriNow };
})();
