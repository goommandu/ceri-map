/* 3D 지구본(WebGL2). 땅의 높이와 색을 그림으로 만든 뒤 구에 입히고 빛을 계산한다. */
CERI.globe=(cv,opt)=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)'),box=cv.parentElement;
const g={lon:opt.lon??5,lat:opt.lat??22,spin:opt.spin??3,moved:null},lite=innerWidth<760;
const parse=t=>topojson.feature(t,t.objects.countries).features.map(x=>({x,i:CERI.NUM[x.id]}));
const LOW=parse(window.CERI_LOW);let F=LOW;
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const flat=(w,fs)=>{const p=d3.geoPath(d3.geoEquirectangular().scale(w/2/Math.PI).translate([w/2,w/4]).precision(.3));return fs.map(q=>new Path2D(p(q.x)||''))};
const MW=lite?2048:4096,CW=2048,hc=canvas(MW,MW/2),cc=canvas(CW,CW/2);let cp=flat(CW,F);
const paintHeight=()=>{const x=hc.getContext('2d'),ps=flat(MW,F);x.fillStyle='#000';x.fillRect(0,0,MW,MW/2);x.fillStyle='#fff';ps.forEach(p=>x.fill(p));x.strokeStyle='#8a8a8a';x.lineWidth=MW/2048;ps.forEach(p=>x.stroke(p))};
const paintColor=()=>{const x=cc.getContext('2d');x.fillStyle='#c6cad3';x.fillRect(0,0,CW,CW/2);x.lineJoin='round';x.lineWidth=2.5;
 F.forEach((q,n)=>{const c=q.i?opt.color(q.i):'#c6cad3';x.strokeStyle=c;x.stroke(cp[n])});F.forEach((q,n)=>{x.fillStyle=q.i?opt.color(q.i):'#c6cad3';x.fill(cp[n])})};
let gl=cv.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true});
let size=0,ratio=1,mix=1,cur=0,T=[],U,seen=true,raf=0,last=0,ready=false;
const rad=Math.PI/180;
const fs=`#version 300 es
precision highp float;uniform vec2 S;uniform vec2 A;uniform float M,D;uniform sampler2D H,C0,C1;out vec4 o;
void main(){vec2 q=(gl_FragCoord.xy-S*.5)/(S.x*.47);float r=length(q),a=1.-smoothstep(1.-2.5/S.x*2.,1.,r);if(a<=0.){o=vec4(0);return;}
float z=sqrt(max(0.,1.-r*r)),c=cos(A.y),s=sin(A.y);vec3 v=vec3(q,z),p=vec3(q.x,q.y*c+z*s,-q.y*s+z*c);
vec2 t=vec2((atan(p.x,p.z)+A.x)/6.2831853+.5,.5-asin(clamp(p.y,-1.,1.))/3.14159265);
vec2 dx=dFdx(t),dy=dFdy(t);dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
float h=textureGrad(H,t,dx,dy).r;vec2 e=vec2(1.3)/vec2(textureSize(H,0));
float hx=textureGrad(H,t+vec2(e.x,0),dx,dy).r-textureGrad(H,t-vec2(e.x,0),dx,dy).r,hy=textureGrad(H,t-vec2(0,e.y),dx,dy).r-textureGrad(H,t+vec2(0,e.y),dx,dy).r;
vec3 E=normalize(vec3(p.z,0,-p.x)+1e-5),N=cross(p,E),n=normalize(p-.55*(hx*E+hy*N));
vec3 L=normalize(vec3(-.5,.62,.75));vec3 l=vec3(L.x,L.y*c+L.z*s,-L.y*s+L.z*c);
float df=max(0.,dot(n,l)),near=textureLod(H,t+vec2(-.0035,-.0035),3.).r*(1.-h);
vec3 sea=mix(vec3(.955,.96,.98),vec3(.80,.82,.87),D),land=mix(textureGrad(C0,t,dx,dy).rgb,textureGrad(C1,t,dx,dy).rgb,M);
vec3 k=mix(sea,land,smoothstep(.12,.5,h));k*=1.-.2*near;k*=mix(.62,1.09,smoothstep(0.,.95,df));
vec3 hv=normalize(L+vec3(0,0,1));k+=pow(max(0.,dot(v,hv)),42.)*.16*(1.-h*.7);k+=pow(1.-z,3.2)*mix(vec3(.16,.18,.24),vec3(.22,.27,.42),D);
o=vec4(clamp(k,0.,1.)*a,a);}`;
const tex=(u,c)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,T[u]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D)};
const init=()=>{const P=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.;gl_Position=vec4(p,0,1);}'],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(P,h)}
 gl.linkProgram(P);gl.useProgram(P);U=n=>gl.getUniformLocation(P,n);const af=gl.getExtension('EXT_texture_filter_anisotropic');
 for(let u=0;u<3;u++){T[u]=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,T[u]);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(af)gl.texParameterf(gl.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,4)}
 gl.uniform1i(U('H'),0);gl.uniform1i(U('C0'),1);gl.uniform1i(U('C1'),2);const u={};for(const n of['S','A','M','D'])u[n]=U(n);U=u;
 paintHeight();tex(0,hc);paintColor();tex(1,cc);tex(2,cc);ready=true};
/* WebGL2가 없는 브라우저에서는 평평한 음영의 지구본을 그린다 */
let pv=cv;
/* 그래픽 장치가 끊기거나 셰이더가 실패하면 같은 자리에 2D 캔버스를 깔고 이어서 그린다 */
const degrade=()=>{if(!gl)return;gl=null;ready=false;pv=canvas(cv.width,cv.height);pv.setAttribute('aria-hidden','true');cv.before(pv);cv.style.opacity=0;if(getComputedStyle(cv).position!=='absolute')pv.style.cssText='position:absolute;inset:0';paint()};
const plain=()=>{const x=pv.getContext('2d');if(!x)return;if(pv.width!==cv.width)pv.width=pv.height=cv.width;const R=size*.47*ratio,c=cv.width/2,p=d3.geoPath(d3.geoOrthographic().scale(R).translate([c,c]).rotate([-g.lon,-g.lat]),x);x.clearRect(0,0,cv.width,cv.height);
 const q=x.createRadialGradient(c-R*.3,c-R*.4,R*.1,c,c,R);q.addColorStop(0,'#fff');q.addColorStop(1,'#cfd3de');x.fillStyle=q;x.beginPath();x.arc(c,c,R,0,7);x.fill();LOW.forEach(f=>{x.beginPath();p(f.x);x.fillStyle=f.i?opt.color(f.i):'#c6cad3';x.fill();x.strokeStyle='#fff';x.stroke()})};
const paint=()=>{if(!size)return;if(!gl)plain();else if(ready){gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.S,cv.width,cv.height);gl.uniform2f(U.A,g.lon*rad,g.lat*rad);gl.uniform1f(U.M,cur?mix:1-mix);gl.uniform1f(U.D,document.documentElement.dataset.theme==='dark'?1:0);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3)}opt.frame?.(g)};
const tick=t=>{raf=0;const dt=Math.min(50,t-(last||t));last=t;let go=false;
 if(mix<1){mix=Math.min(1,mix+dt/320);go=true}
 if(g.to){const k=1-Math.exp(-dt/190),d=((g.to[0]-g.lon)%360+540)%360-180,e=g.to[1]-g.lat;g.lon+=d*k;g.lat+=e*k;go=true;if(Math.abs(d)+Math.abs(e)<.05){g.to=null;g.rest=t+3500}}
 else if(g.spin&&!calm.matches&&!drag){go=true;if(!(g.rest>t))g.lon+=g.spin*dt/1000}
 paint();if(go&&seen&&!document.hidden&&(gl||g.to))wake()};
const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)};
let drag=null;
g.project=([lo,la])=>{const a=(lo-g.lon)*rad,b=la*rad,t=g.lat*rad,X=Math.cos(b)*Math.sin(a),Y=Math.sin(b),Z=Math.cos(b)*Math.cos(a);return{x:size/2+X*size*.47,y:size/2-(Y*Math.cos(t)-Z*Math.sin(t))*size*.47,z:Y*Math.sin(t)+Z*Math.cos(t)}};
g.at=(x,y)=>{const a=(x-size/2)/(size*.47),b=(size/2-y)/(size*.47),r=a*a+b*b;if(r>1)return;const z=Math.sqrt(1-r),t=g.lat*rad,Y=b*Math.cos(t)+z*Math.sin(t),Z=-b*Math.sin(t)+z*Math.cos(t);return[(Math.atan2(a,Z)/rad+g.lon+540)%360-180,Math.asin(Y)/rad]};
g.recolor=()=>{paintColor();if(gl&&ready){cur=cur?0:1;tex(1+cur,cc);mix=0;if(calm.matches)mix=1}wake()};
g.turn=p=>{g.to=[p[0],Math.max(-25,Math.min(35,p[1]*.6))];if(calm.matches){[g.lon,g.lat]=g.to;g.to=null}wake()};
g.redraw=wake;
const fit=()=>{const w=box.clientWidth;if(!w||w===size)return;size=w;ratio=Math.min(devicePixelRatio||1,2);cv.width=cv.height=Math.round(w*ratio);paint()};
if(gl)try{init()}catch(e){console.warn(e.message);degrade()}
cv.addEventListener('webglcontextlost',degrade);if(gl&&gl.isContextLost())degrade();
new ResizeObserver(fit).observe(box);fit();
new IntersectionObserver(e=>{seen=e[0].isIntersecting;last=0;if(seen)wake()}).observe(cv);
document.addEventListener('visibilitychange',()=>{last=0;wake()});new MutationObserver(wake).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
if(opt.drag!==false){cv.style.touchAction='pan-y';cv.style.cursor='grab';
 cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,m:0};g.to=null;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.m&&Math.hypot(dx,dy)<5)return;drag.m=1;drag.x=e.clientX;drag.y=e.clientY;const k=57.3/(size*.47);g.lon-=dx*k;g.lat=Math.max(-70,Math.min(70,g.lat+dy*k));wake()});
 cv.addEventListener('pointerup',e=>{const d=drag;drag=null;g.rest=performance.now()+2500;last=0;wake();if(!d||d.m||!opt.pick)return;const b=cv.getBoundingClientRect(),p=g.at(e.clientX-b.left,e.clientY-b.top);if(!p)return;const q=LOW.find(f=>f.i&&d3.geoContains(f.x,p));if(q)opt.pick(q.i)});
 cv.addEventListener('pointercancel',()=>drag=null)}
/* 세밀한 국경선은 첫 화면이 뜬 뒤에 받아서 바꿔 끼운다 */
if(gl)addEventListener('load',()=>setTimeout(()=>{const s=document.createElement('script');s.src=(document.documentElement.dataset.root||'.')+'/assets/world-high.js';s.onload=()=>{if(!gl)return;F=parse(window.CERI_HIGH);cp=flat(CW,F);paintHeight();tex(0,hc);paintColor();tex(1+cur,cc);wake()};document.head.append(s)},900));
wake();return g};
