import * as T from 'three';
const {sin,cos,tan,PI,abs,min,max,hypot,floor,ceil,round,atan2,sqrt,exp,log,pow,sign,random}=Math;
const $=s=>document.querySelector(s),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=c=>new T.Color(c);
const clamp=(x,a=0,b=1)=>min(b,max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},damp=(a,b,k,dt)=>lerp(a,b,1-exp(-k*dt));
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
/* let the page draw. Between two heavy steps, this is what keeps the opening moving */
const breathe=()=>new Promise(r=>{requestAnimationFrame(()=>setTimeout(r));setTimeout(r,80)});
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches,TOUCH=matchMedia('(pointer:coarse)').matches||innerWidth<700;

/* ---------- renderer. Every layer draws to a float target, then one pass joins two layers into one picture ---------- */
let ren;try{ren=new T.WebGLRenderer({canvas:$('#gl'),antialias:false,powerPreference:'high-performance',alpha:false})}catch(e){plain();throw e}
ren.autoClear=true;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
let W=1,H=1,DP=1,PR=9,ASP=1,FOV=40,TAN=1;
const HF={type:T.HalfFloatType,depthBuffer:false,generateMipmaps:false};
const RA=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4}),RB=RA.clone(),RC=new T.WebGLRenderTarget(4,4,HF),RF=RC.clone(),RG=RC.clone(),RD=new T.WebGLRenderTarget(4,4,{depthBuffer:false}),RE=RD.clone(),BL=[0,1,2,3,4,5].map(()=>[new T.WebGLRenderTarget(4,4,HF),new T.WebGLRenderTarget(4,4,HF)]);
RA.depthTexture=new T.DepthTexture(4,4,T.UnsignedIntType);
const U={T:{value:0},S:{value:1},PX:{value:1},PT:{value:new T.Vector2()},ASP:{value:1},LO:{value:TOUCH?1:0}};
const NOISE=`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+1.),f.x),f.y),f.z);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float fbm3(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn3(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
/* the tone curve run backwards, so a drawn screen keeps the colours it was drawn in */
vec3 ui(vec3 s){vec3 y=max(inverse(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602))*(lin(s)*.87),0.);vec3 a=1.-.983729*y,b=.0245786-.432951*y,c=-.000090537-.238081*y;return max(inverse(mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777))*((-b+sqrt(b*b-4.*a*c))/(2.*a)),0.)/1.55;}
`;
const FS={depthTest:false,depthWrite:false,blending:T.NoBlending,toneMapped:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}'};
const tri=new T.BufferGeometry();tri.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));tri.setAttribute('uv',new T.Float32BufferAttribute([0,0,2,0,0,2],2));
const fsm=new T.Mesh(tri),fsc=new T.Scene(),fcam=new T.Camera();fsm.frustumCulled=false;fsc.add(fsm);
const pass=(m,rt)=>{fsm.material=m;ren.setRenderTarget(rt);ren.render(fsc,fcam)};
const uv=(o)=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,{value:v}]));
const mJoin=new T.ShaderMaterial({...FS,uniforms:uv({A:null,B:null,on:0,bl:0,c:new T.Vector2(.5,.5)}),fragmentShader:`uniform sampler2D A,B;uniform float on,bl;uniform vec2 c;varying vec2 u;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 g(vec2 p){vec4 a=texture2D(A,p);vec3 k=a.rgb;if(on>.5)k+=(1.-a.a)*texture2D(B,p).rgb;return min(max(k,0.),vec3(60.));}
void main(){if(bl<.002){gl_FragColor=vec4(g(u),1.);return;}
vec3 s=vec3(0.);float j=h(gl_FragCoord.xy);for(int i=0;i<10;i++){float k=(float(i)+j)/10.;s+=g(mix(u,c,k*bl));}gl_FragColor=vec4(s/10.,1.);}`});
const mDown=new T.ShaderMaterial({...FS,uniforms:uv({A:null,p:new T.Vector2(),first:0}),fragmentShader:`uniform sampler2D A;uniform vec2 p;uniform float first;varying vec2 u;
vec3 s(vec2 o){vec3 c=texture2D(A,u+o*p).rgb;return first>.5?c/(1.+max(c.r,max(c.g,c.b))*.12):c;}
void main(){vec3 c=s(vec2(0))*.125+(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125+(s(vec2(-2,-2))+s(vec2(2,-2))+s(vec2(-2,2))+s(vec2(2,2)))*.03125+(s(vec2(0,-2))+s(vec2(0,2))+s(vec2(-2,0))+s(vec2(2,0)))*.0625;
if(first>.5){float m=max(c.r,max(c.g,c.b));c*=smoothstep(.55,1.6,m);}gl_FragColor=vec4(c,1.);}`});
const mUp=new T.ShaderMaterial({...FS,uniforms:uv({A:null,B:null,p:new T.Vector2(),k:1}),fragmentShader:`uniform sampler2D A,B;uniform vec2 p;uniform float k;varying vec2 u;vec3 s(vec2 o){return texture2D(A,u+o*p).rgb;}
void main(){vec3 c=s(vec2(0))*4.+(s(vec2(-1,0))+s(vec2(1,0))+s(vec2(0,-1))+s(vec2(0,1)))*2.+s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1));gl_FragColor=vec4(texture2D(B,u).rgb+c/16.*k,1.);}`});
/* the lens. dq: near, far, focus distance, strength. A circle of confusion for every pixel, then a disc of samples that never smears sharp things in front */
const LENS=`uniform sampler2D Z;uniform vec4 dq;float coc(vec2 p){float z=dq.x*dq.y/(dq.y-texture2D(Z,p).r*(dq.y-dq.x));float c=dq.w*(1.-dq.z/z);if(c<0.)c*=.6;return clamp(sign(c)*max(abs(c)-.05,0.),-1.,1.);}`;
const mCoc=new T.ShaderMaterial({...FS,uniforms:uv({A:null,Z:null,dq:new T.Vector4()}),fragmentShader:LENS+'uniform sampler2D A;varying vec2 u;void main(){gl_FragColor=vec4(min(texture2D(A,u).rgb,vec3(7.)),coc(u));}'});
const mBok=new T.ShaderMaterial({...FS,uniforms:uv({A:null,p:new T.Vector2(),R:10}),fragmentShader:`uniform sampler2D A;uniform vec2 p;uniform float R;varying vec2 u;
void main(){vec4 m=texture2D(A,u);float cc=abs(m.a)*R,n=0.,W=1.;vec3 s=m.rgb;for(int i=1;i<44;i++){float k=sqrt(float(i)/43.),a=float(i)*2.39996323;float r=k*R;vec4 q=texture2D(A,u+vec2(cos(a),sin(a))*r*p);float c=abs(q.a)*R;if(q.a>m.a)c=min(c,cc*1.6);float w=smoothstep(r-1.2,r+1.2,c);s+=mix(s/W,q.rgb,w);W+=1.;if(q.a<-.03)n+=w;}
gl_FragColor=vec4(s/W,clamp(max(abs(m.a)*R*.55,n/43.*3.),0.,1.));}`});
/* fills the gaps between the samples, so one bright line stays one soft line */
const mSoft=new T.ShaderMaterial({...FS,uniforms:uv({A:null,p:new T.Vector2()}),fragmentShader:`uniform sampler2D A;uniform vec2 p;varying vec2 u;void main(){vec4 m=texture2D(A,u),s=m;float W=1.;for(int i=1;i<13;i++){float a=float(i)*2.39996323,r=sqrt(float(i)/12.)*3.4*m.a;vec4 q=texture2D(A,u+vec2(cos(a),sin(a))*r*p);float w=.25+q.a;s+=q*w;W+=w;}gl_FragColor=vec4((s/W).rgb,m.a);}`});
const mOut=new T.ShaderMaterial({...FS,uniforms:uv({D:null,dn:0,A:null,B:null,t:0,bloom:.2,ex:1,vig:.5,ca:0,fade:0,asp:1}),fragmentShader:`uniform sampler2D A,B,D;uniform float t,bloom,ex,vig,ca,fade,asp,dn;varying vec2 u;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;v=a/b;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.);}
void main(){vec2 d=u-.5;float r=dot(d*vec2(min(asp,1.6),1.),d*vec2(min(asp,1.6),1.));vec2 o=d*r*(.0007+ca);vec3 c=vec3(texture2D(A,u-o).r,texture2D(A,u).g,texture2D(A,u+o).b);if(dn>.5){vec4 b=texture2D(D,u);c=mix(c,b.rgb,b.a);}
c+=texture2D(B,u).rgb*bloom;c*=ex*(1.-vig*smoothstep(.08,.95,r));c=aces(c*1.55);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));
gl_FragColor=vec4(c*(1.-fade),1.);}`});
/* edges first, at the size we drew; then up to the real pixels of the screen with a cubic filter, a little sharpening that cannot ring, and fine grain */
const mAA=new T.ShaderMaterial({...FS,uniforms:uv({A:null,p:new T.Vector2()}),fragmentShader:`uniform sampler2D A;uniform vec2 p;varying vec2 u;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}vec3 s(vec2 o){return texture2D(A,u+o*p).rgb;}
void main(){vec3 m=s(vec2(0));float M=L(m),a=L(s(vec2(-1,-1))),b=L(s(vec2(1,-1))),c=L(s(vec2(-1,1))),d=L(s(vec2(1,1))),n=L(s(vec2(0,1))),t=L(s(vec2(0,-1))),e=L(s(vec2(1,0))),w=L(s(vec2(-1,0)));
float lo=min(M,min(min(n,t),min(e,w))),hi=max(M,max(max(n,t),max(e,w)));if(hi-lo<max(.05,hi*.16)){gl_FragColor=vec4(m,1.);return;}
bool H=abs(c+a-2.*w)+2.*abs(n+t-2.*M)+abs(d+b-2.*e)>=abs(c+d-2.*n)+2.*abs(w+e-2.*M)+abs(a+b-2.*t);float l1=H?t:w,l2=H?n:e,g1=abs(l1-M),g2=abs(l2-M);float st=H?p.y:p.x,av;if(g1>=g2){st=-st;av=.5*(l1+M);}else av=.5*(l2+M);float g=.25*max(g1,g2);
vec2 q=u,o=H?vec2(p.x,0.):vec2(0.,p.y);if(H)q.y+=st*.5;else q.x+=st*.5;vec2 A1=q-o,A2=q+o;float e1=L(texture2D(A,A1).rgb)-av,e2=L(texture2D(A,A2).rgb)-av;bool r1=abs(e1)>=g,r2=abs(e2)>=g;
for(int i=0;i<9;i++){float k=i<3?1.:i<6?1.5:3.;if(!r1){A1-=o*k;e1=L(texture2D(A,A1).rgb)-av;r1=abs(e1)>=g;}if(!r2){A2+=o*k;e2=L(texture2D(A,A2).rgb)-av;r2=abs(e2)>=g;}if(r1&&r2)break;}
float d1=H?u.x-A1.x:u.y-A1.y,d2=H?A2.x-u.x:A2.y-u.y,D=min(d1,d2);bool ok=((d1<d2?e1:e2)<0.)!=(M-av<0.);float f=ok?.5-D/(d1+d2):0.;
float sb=clamp(abs((2.*(n+t+e+w)+a+b+c+d)/12.-M)/(hi-lo),0.,1.);sb=smoothstep(0.,1.,sb);f=max(f,sb*sb*.6);vec2 v=u;if(H)v.y+=f*st;else v.x+=f*st;gl_FragColor=vec4(texture2D(A,v).rgb,1.);}`});
const mFin=new T.ShaderMaterial({...FS,uniforms:uv({A:null,s:new T.Vector2(),t:0,k:.35}),fragmentShader:`uniform sampler2D A;uniform vec2 s;uniform float t,k;varying vec2 u;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 g(vec2 p){return texture2D(A,p/s).rgb;}
void main(){vec2 p=u*s,c=floor(p-.5)+.5,f=p-c;vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),q=w1+w2,m=c+w2/q,a=c-1.,z=c+2.;
vec3 r=(g(vec2(m.x,a.y))*q.x*w0.y+g(vec2(a.x,m.y))*w0.x*q.y+g(m)*q.x*q.y+g(vec2(z.x,m.y))*w3.x*q.y+g(vec2(m.x,z.y))*q.x*w3.y)/(q.x*(w0.y+w3.y)+q.y*(w0.x+w3.x)+q.x*q.y);
vec3 n=g(p+vec2(0,1)),b=g(p-vec2(0,1)),e=g(p+vec2(1,0)),l=g(p-vec2(1,0)),lo=min(r,min(min(n,b),min(e,l))),hi=max(r,max(max(n,b),max(e,l)));
r=clamp(r+(r-(n+b+e+l)*.25)*k*2.,lo,hi);float y=dot(r,vec3(.3,.6,.1));r+=(h(gl_FragCoord.xy+fract(t)*911.)-.5)*.016*(1.-.8*y);gl_FragColor=vec4(r,1.);}`});
function fit(){W=innerWidth;H=innerHeight;ASP=W/H;FOV=ASP<.8?58:ASP<1.2?48:40;TAN=tan(FOV*PI/360);DP=min(devicePixelRatio||1,TOUCH?2.5:2,max(1,(8.3e6/(W*H))**.5));ren.setPixelRatio(DP);ren.setSize(W,H,false);size();LV.forEach(L=>L.fit?.())}
/* PR is how sharp we draw, DP how sharp the screen is */
const PRMAX=()=>min(DP,TOUCH?2:9,max(1,(4e6/(W*H))**.5));
function size(){PR=min(PR,PRMAX());const w=round(W*PR),h=round(H*PR);for(const r of[RA,RB,RC,RD,RE])r.setSize(w,h);for(const r of[RF,RG])r.setSize(w>>1,h>>1);LV.forEach(L=>L.size?.(w,h));
  BL.forEach((p,i)=>p.forEach(r=>r.setSize(max(2,w>>i+1),max(2,h>>i+1))));U.ASP.value=ASP;mOut.uniforms.asp.value=ASP;U.PX.value=h/(2*TAN)}

/* ---------- materials that every layer shares ---------- */
const GLOW={blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,transparent:true,depthWrite:false};
const sm=(uniforms,vertexShader,fragmentShader,o={})=>new T.ShaderMaterial({uniforms:{uT:U.T,uS:U.S,uPX:U.PX,uP:U.PT,uA:U.ASP,uLO:U.LO,...uniforms},vertexShader,fragmentShader:'uniform float uT,uS,uPX,uA,uLO;uniform vec2 uP;\n'+NOISE+fragmentShader,...o});
/* a portal is a hole in this layer's picture. The next layer shows through it */
const portalMat=(col,soft=0,o={})=>sm({open:{value:0},col:{value:C(col)}},'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  `uniform float open;uniform vec3 col;varying vec2 u;void main(){float a=${soft?`smoothstep(1.,${(1-soft).toFixed(2)},length(u-.5)*2.)`:'1.'};float k=open*a;gl_FragColor=vec4(col*${soft?'a*':''}(1.-open),${soft?'k':'1.'});${soft?'':'gl_FragColor.a=1.-open;'}}`,
  soft?{blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,transparent:true,depthWrite:false,...o}:{blending:T.NoBlending,...o});
const rrect=(w,h,r,n=10)=>{const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,PI/2,PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,PI,PI*1.5);return s};
const flat=(w,h,r)=>{const g=new T.ShapeGeometry(rrect(w,h,r),10),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g};
const cnv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new T.CanvasTexture(c);t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;return t};
const inst=(geo,attrs,mat,n)=>{const g=new T.InstancedBufferGeometry();g.index=geo.index;for(const k in geo.attributes)g.setAttribute(k,geo.attributes[k]);for(const k in attrs)g.setAttribute(k,new T.InstancedBufferAttribute(attrs[k][0],attrs[k][1]));g.instanceCount=n;const m=new T.Mesh(g,mat);m.frustumCulled=false;return m};

/* ---------- the shot. Each layer: arrive (f 0), rest (f REST), dive into its portal (f 1) ---------- */
const LV=[],N=8,REST=.3;
const cam=new T.PerspectiveCamera(),_m=new T.Matrix4(),_a=V(),_b=V(),_c=V(),_q=new T.Quaternion(),_q2=new T.Quaternion();
/* key pose: dir (from portal to camera), d (distance), look (point), up */
const slerpDir=(a,b,t,o)=>{_q.setFromUnitVectors(a,b);_q2.identity().slerp(_q,t);return o.copy(a).applyQuaternion(_q2)};
const smoother=x=>x*x*x*(x*(6*x-15)+10);
function pose(L,f){const E=L.entry,R=L.rest,P=L.C||L.P,d1=L.d1();let d,k,w;const dir=_a,look=_b,up=_c;const g=L.get?.(f)||{};const Er=g.entry||E,Rr=g.rest||R;
  if(f<REST){w=smoother(clamp(f/REST));d=exp(lerp(log(Er.d),log(Rr.d),w));slerpDir(Er.dir,Rr.dir,w,dir);look.copy(Er.look).lerp(Rr.look,w);up.copy(Er.up).lerp(Rr.up,w).normalize()}
  else{k=(f-REST)/(1-REST);const K=log(Rr.d/d1),e=(.35*k+(K-.35)*smoother(k))/K;d=d1*exp(K*(1-e));w=sst(0,.72,k);slerpDir(Rr.dir,L.N,w,dir);const q=pow(d/Rr.d,1.1)*(1-sst(.0,.95,k));look.copy(Rr.look).sub(P).multiplyScalar(q).add(P);up.copy(Rr.up).lerp(L.up1||E.up,w).normalize()}
  const free=f<REST?sst(0,REST,f):1-sst(REST,.8,f),t=U.T.value;
  L.dist=d;cam.position.copy(P).addScaledVector(dir,d);cam.up.copy(up);cam.lookAt(look);cam.updateMatrix();
  const sw=L.sway??1;_a.setFromMatrixColumn(cam.matrix,0);_c.setFromMatrixColumn(cam.matrix,1);
  cam.position.addScaledVector(_a,d*free*sw*(.05*ptr.x+.018*sin(t*.23))).addScaledVector(_c,d*free*sw*(.035*ptr.y+.012*sin(t*.31+1)));{const m=L.lim||[.6,.1,.3],y=tanh_(ptr.yaw/m[0])*m[0]*free,q=ptr.pit*free,p_=q>0?tanh_(q/m[2])*m[2]:tanh_(q/m[1])*m[1];if(y||p_){cam.position.sub(look).applyAxisAngle(upv.copy(up),-y);_c.copy(cam.position).cross(up).normalize();cam.position.applyAxisAngle(_c,p_).add(look)}}
  cam.lookAt(look);
  if(roll)cam.rotateZ(roll);cam.updateMatrixWorld(true)}
const upv=V();let roll=0,RTL=1;const ptr={x:0,y:0,tx:0,ty:0,down:0,yaw:0,pit:0,tap:null};
const v2_=new T.Vector2(),RAY=new T.Raycaster(),FX={},fx=id=>FX[id]||0,tanh_=x=>Math.tanh(x);
const shot={i:0,f:0,next:0};
function draw(L,f,rt,s,cx,cy,act){pose(L,f);if(act){const w=f<REST?sst(.02,REST,f):1-sst(REST+.02,.75,f),h=L.shift||(ASP<.8?[0,.24]:[.2,.03]);cx+=h[0]*w*RTL;cy+=h[1]*w}cam.fov=FOV;cam.aspect=ASP;cam.near=L.near(f);cam.far=L.far;cam.updateProjectionMatrix();
  if(s!==1||cx||cy){_m.set(s,0,0,cx, 0,s,0,cy, 0,0,1,0, 0,0,0,1);cam.projectionMatrix.premultiply(_m);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}
  U.S.value=s;U.PT.value.set(ptr.x,ptr.y);if(act){shot.over=null;if(f>.08&&f<.6){if(ptr.moved&&(!TOUCH||ptr.down)){RAY.setFromCamera(v2_.set(ptr.tx,ptr.ty),cam);shot.over=L.over?.(RAY,f)||null}if(ptr.tap){RAY.setFromCamera(v2_.set(ptr.tap.x,ptr.tap.y),cam);const o=L.over?.(RAY,f);if(LIVES[o])openWork(o);else{L.tap?.(RAY,f);if(o)blip([2,1,1.5,2.25,3,1.25,1,.75][shot.i],.09)}}}ptr.tap=null}L.upd(f,U.T.value,DT,act);ren.setClearColor(L.bg||0,1);ren.setRenderTarget(rt);ren.clear();ren.render(L.scene,cam)}
let DT=.016,vel=0;const mod=(a,n)=>((a%n)+n)%n;
function frame(z){const zz=mod(z,N),i=floor(zz)%N,f=zz-floor(zz),A=LV[i],B=LV[(i+1)%N];shot.i=i;shot.f=f;roll=(i%2?-1:1)*(A.roll??.5)*sin(PI*sst(REST,1,f))**2*(CALM?0:1);
  const op=A.always?1:sst(...(A.openAt||[.42,.7]),f);A.portal.material.uniforms.open.value=op;
  draw(A,f,RA,1,0,0,1);let on=0;_a.copy(A.P).project(cam);const cx=_a.x,cy=_a.y,s=A.d1()/A.dist;
  if(op>.001&&f>(A.from||0)){on=1;const o=B.portal.material.uniforms.open;const keep=o.value;o.value=B.always?0:0;draw(B,0,RB,s,cx,cy,0);o.value=keep}
  const j=mJoin.uniforms;j.A.value=RA.texture;j.B.value=RB.texture;j.on.value=on;j.bl.value=CALM?0:min(.16,abs(vel)*.075);j.c.value.set(.5+cx*.5*sst(.3,.6,f),.5+cy*.5*sst(.3,.6,f));pass(mJoin,RC);
  /* focus sits on what we look at, and slides to the way in as we dive */
  const lens=A.dof?A.dof[0]*sst(.02,.2,f)*(1-sst(.72,.95,f)):0,mo=mOut.uniforms;mo.dn.value=lens>.01?1:0;if(lens>.01){const q=mCoc.uniforms;q.A.value=RC.texture;q.Z.value=RA.depthTexture;q.dq.value.set(A.near(f),A.far,lerp(A.dist*(A.dof[1]||1),A.dist,sst(REST,.6,f)),lens);pass(mCoc,RF);const b=mBok.uniforms;b.A.value=RF.texture;b.p.value.set(1/RF.width,1/RF.height);b.R.value=RF.height*.026;pass(mBok,RG);mSoft.uniforms.A.value=RG.texture;mSoft.uniforms.p.value.copy(b.p.value);pass(mSoft,RF);mo.D.value=RF.texture}
  let src=RC;BL.forEach(([d],n)=>{mDown.uniforms.A.value=src.texture;mDown.uniforms.p.value.set(1/src.width,1/src.height);mDown.uniforms.first.value=n?0:1;pass(mDown,d);src=d});
  for(let n=BL.length-2;n>=0;n--){const lo=n===BL.length-2?BL[n+1][0]:BL[n+1][1];mUp.uniforms.A.value=lo.texture;mUp.uniforms.B.value=BL[n][0].texture;mUp.uniforms.p.value.set(1/lo.width,1/lo.height);mUp.uniforms.k.value=.95;pass(mUp,BL[n][1])}
  const w=sst(.6,1,f),o=mOut.uniforms,g=k=>lerp(A.look?.[k]??DEF[k],B.look?.[k]??DEF[k],w);o.A.value=RC.texture;o.B.value=BL[0][1].texture;o.t.value=U.T.value;o.bloom.value=g('bloom');o.ex.value=g('ex');o.vig.value=g('vig');o.ca.value=CALM?0:min(.05,abs(vel)*.02);pass(mOut,RD);mAA.uniforms.A.value=RD.texture;mAA.uniforms.p.value.set(1/RD.width,1/RD.height);pass(mAA,RE);mFin.uniforms.A.value=RE.texture;mFin.uniforms.s.value.set(RE.width,RE.height);mFin.uniforms.t.value=U.T.value;pass(mFin,null)}
const DEF={bloom:.16,ex:1,vig:.55};
/* shaders compile off this thread, each scene from the moment it is built, so the opening never stalls. The desk goes last: its window shows the city, that view sets its light, and asking the card for it any earlier would wait behind every other shader */
const JOBS=[],warm=(sc,rt,c=fcam)=>{ren.setRenderTarget(rt);const j=ren.compileAsync(sc,c);JOBS.push(j);return j},film=(rt,...m)=>{const s=new T.Scene();m.forEach(m=>s.add(new T.Mesh(tri,m)));return warm(s,rt)};
const heat=i=>{if(i!==2)warm(LV[i].scene,RA,cam);if(i===7)JOBS.push(Promise.all([...JOBS]).then(async()=>{const L=LV[2];PAINT.forEach(a=>pass(...a));await breathe();fit();pose(L,REST);L.upd(REST,0,.016,0);await breathe();ren.setRenderTarget(RA);return ren.compileAsync(L.scene,cam)}))};
/* textures the graphics card paints once, when it knows how */
const PAINT=[],paint=(...a)=>{PAINT.push(a);film(a[1],a[0])};
film(RC,mJoin,mDown,mUp,mCoc,mBok,mSoft,mOut,mAA);film(null,mFin);
/* distance at which the portal just covers the screen */
const cover=(a,b)=>min(b/TAN,a/(TAN*ASP))*.985,coverO=r=>r*.8/(TAN*hypot(1,ASP));
