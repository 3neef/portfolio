/* ================= 10^-10 m. Hydrogen. Points are drawn from the real wave functions ================= */
{const scene=new T.Scene(),n=TOUCH?30000:80000,R=rng(99);
const OR=[{r:r=>r*r*exp(-r/3),m:30,s:.30,y:(x,y,z)=>3*z*z-1},{r:r=>r*r*r*exp(-r/4),m:46,s:.215,y:(x,y,z)=>z*(5*z*z-3)},{r:r=>r*r*(1-r/12)*exp(-r/4),m:46,s:.2,y:(x,y,z)=>x*y*2},{r:r=>r*r*r*exp(-r/4),m:46,s:.225,y:(x,y,z)=>x*y*z*4},{r:r=>r*r*r*(1-r/20)*exp(-r/5),m:66,s:.145,y:(x,y,z)=>z*(x*x-y*y)*2.4}];
const sets=OR.map(O=>{const T_=512,cdf=new Float32Array(T_+1);for(let i=1;i<=T_;i++){const r=i/T_*O.m;cdf[i]=cdf[i-1]+(O.r(r)*r)**2}let mx=0;for(let i=0;i<4000;i++){const z=R()*2-1,a=R()*PI*2,s=sqrt(1-z*z);mx=max(mx,O.y(s*cos(a),s*sin(a),z)**2)}
  {let q=0;for(let r=0;r<O.m;r+=.1)q=max(q,abs(O.r(r)));O.n=1/(q*sqrt(mx))}
  const p=new Float32Array(n*4);for(let i=0;i<n;i++){const u=R()*cdf[T_];let a=0,b=T_;while(b-a>1){const m=a+b>>1;cdf[m]<u?a=m:b=m}const r=(a+R())/T_*O.m;let x,y,z,q;do{z=R()*2-1;const f=R()*PI*2,s=sqrt(1-z*z);x=s*cos(f);y=s*sin(f);q=O.y(x,y,z)}while(q*q<R()*mx);p[i*4]=x*r*O.s;p[i*4+1]=z*r*O.s;p[i*4+2]=y*r*O.s;p[i*4+3]=O.r(r)*q>0?1:0}return p});
const g=new T.BufferGeometry(),A=sets.map(s=>new T.BufferAttribute(s,4)),sd=new Float32Array(n);for(let i=0;i<n;i++)sd[i]=R();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('a',A[0]);g.setAttribute('b',A[1]);g.setAttribute('k',new T.BufferAttribute(sd,1));
const u={m:{value:0},pt:{value:V(99,99,99)},sp:{value:0}};
const pts=new T.Points(g,sm(u,`attribute vec4 a,b;attribute float k;uniform float uT,uS,uPX,m,sp;uniform vec3 pt;varying vec3 c;varying float al;
void main(){float e=smoothstep(k*.45,k*.45+.55,m);vec3 p=mix(a.xyz,b.xyz,e);float s=sin(e*3.14159);float w=s*2.2*(k-.5);p.xz=mat2(cos(w),sin(w),-sin(w),cos(w))*p.xz*(1.+s*.35*k);
 p+=.05*vec3(sin(uT*3.+k*90.),sin(uT*2.7+k*170.),sin(uT*3.3+k*310.));p*=1.+sp*(.4+k)*1.4;vec4 q=modelMatrix*vec4(p,1.);vec3 d=q.xyz-pt;float r=length(d);q.xyz+=normalize(d+1e-4)*1.3*exp(-r*r*.45);
 vec4 v=viewMatrix*q;gl_Position=projectionMatrix*v;float z=-v.z;float ph=mix(a.w,b.w,e);c=mix(vec3(.10,.55,1.35),vec3(1.5,.30,.16),ph);c=mix(c,vec3(1.,.85,.7),.12+.25*step(.97,k));
 al=.13*(.55+.45*sin(uT*5.+k*600.))*(k>.994?3.:1.);float sz=uPX*uS*.012*(k>.994?1.5:1.)/z;gl_PointSize=max(sz,1.3);al*=min(1.,sz*sz/1.7)*smoothstep(.15,1.4,z);}`,
 'varying vec3 c;varying float al;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c*al*smoothstep(.5,.05,r),0.);}',GLOW),n);pts.frustumCulled=false;scene.add(pts);
scene.add(new T.Mesh(new T.SphereGeometry(200,24,16),sm({},'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}','varying vec3 p;void main(){vec3 d=normalize(p);float a=fbm(d.xy*2.2+d.z);gl_FragColor=vec4(mix(vec3(.002,.003,.010),vec3(.018,.008,.045),a),1.);}',{side:T.BackSide,depthWrite:false})));
/* its neighbours in the crystal, far enough away to be soft */
{const P=[],q=rng(21);for(let x=-5;x<6;x++)for(let y=-4;y<5;y++)for(let z=1;z<6;z++){const o=(y+z)%2?6.5:0;if((x+y+z)&1)continue;P.push(x*13+o*.5+(q()-.5)*1.5,y*12+(q()-.5)*1.5,-z*17-4+(q()-.5)*3,q()*7)}
const m=inst(new T.PlaneGeometry(1,1),{p:[Float32Array.from(P),4]},sm({},'attribute vec4 p;uniform float uT;varying vec2 u;varying float d,r;void main(){u=position.xy*2.;r=p.w+uT*.06;vec4 v=viewMatrix*vec4(p.xyz,1.);d=-v.z;v.xy+=position.xy*13.;gl_Position=projectionMatrix*v;}','varying vec2 u;varying float d,r;void main(){float c=cos(r),s=sin(r);vec2 q=mat2(c,s,-s,c)*u;float b=.10+d*.0016;vec3 o=vec3(0.);for(int i=0;i<2;i++){float k=i==0?1.:-1.;float a=length((q-vec2(0.,.30*k))*vec2(1.55,1.))-.22;o+=vec3(1.1,.26,.08)*smoothstep(b,-b*.6,a)*(.5+.5*smoothstep(-.2,.02,a));float e=length((q-vec2(.30*k,0.))*vec2(1.,1.9))-.20;o+=vec3(.05,.26,1.)*smoothstep(b,-b*.6,e)*(.5+.5*smoothstep(-.2,.02,e));}o+=vec3(2.,1.5,1.)*exp(-dot(u,u)*170.);gl_FragColor=vec4(o*.30*exp(-d*.021)*smoothstep(1.,.7,length(u)),0.);}',GLOW),P.length/4);m.frustumCulled=false;m.renderOrder=-2;scene.add(m)}
/* the same wave functions as nested glass. During a jump both states exist at once, which is what really happens */
const vR=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthBuffer:false}),vu={iv:{value:new T.Matrix4()},co:{value:V()},ia:{value:0},ib:{value:1},th:{value:0},o:{value:1}},F1=x=>x.toExponential(5);
const vM=new T.ShaderMaterial({...FS,uniforms:{uT:U.T,...vu},fragmentShader:`varying vec2 u;uniform mat4 iv;uniform vec3 co;uniform float ia,ib,th,o,uT;
float psi(float k,vec3 q){float l=length(q)+1e-4;vec3 n=q.xzy/l;
 if(k<.5){float r=l/.30;return r*r*exp(-r/3.)*(3.*n.z*n.z-1.)*${F1(OR[0].n)};}
 if(k<1.5){float r=l/.215;return r*r*r*exp(-r/4.)*n.z*(5.*n.z*n.z-3.)*${F1(OR[1].n)};}
 if(k<2.5){float r=l/.2;return r*r*(1.-r/12.)*exp(-r/4.)*n.x*n.y*2.*${F1(OR[2].n)};}
 if(k<3.5){float r=l/.225;return r*r*r*exp(-r/4.)*n.x*n.y*n.z*4.*${F1(OR[3].n)};}
 float r=l/.145;return r*r*r*(1.-r/20.)*exp(-r/5.)*n.z*(n.x*n.x-n.y*n.y)*2.4*${F1(OR[4].n)};}
float W(vec3 q){float a=psi(ia,q);return th>.001?cos(th)*a+sin(th)*psi(ib,q):a;}
/* the studio that the glass stands in: one big window, two strip lights, a warm floor */
vec3 env(vec3 d){vec3 c=mix(vec3(.030,.018,.05),vec3(.02,.05,.13),d.y*.5+.5);vec2 w=vec2(dot(d,vec3(.80,0.,.60)),d.y);float k=step(0.,dot(d,vec3(-.6,.0,.8)));c+=vec3(1.5,1.75,2.2)*k*smoothstep(.34,.28,abs(w.x+.18))*smoothstep(.36,.30,abs(w.y-.52))*(1.-.85*smoothstep(.022,.012,abs(w.x+.18)))*(1.-.85*smoothstep(.022,.012,abs(w.y-.52)));
 c+=vec3(2.6,1.35,.75)*smoothstep(.10,.05,abs(d.x-.86))*smoothstep(.75,.5,abs(d.y));c+=vec3(.5,.8,2.)*smoothstep(.09,.03,abs(d.x+.9))*smoothstep(.8,.5,abs(d.y));return c;}
vec3 film(float c,float k){return .5+.5*cos(6.2832*(vec3(0.,.33,.67)+k+c*1.35));}
void main(){vec4 e=iv*vec4(u*2.-1.,1.,1.);vec3 rd=normalize(e.xyz/e.w-co);float b=dot(co,rd),h=b*b-dot(co,co)+56.;if(h<0.){gl_FragColor=vec4(0.);return;}h=sqrt(h);float t0=max(-b-h,0.),t1=-b+h,dt=(t1-t0)/90.,t=t0;
 vec3 c=vec3(0.);float T=1.,w0=W(co+rd*t0);const vec3 TH=vec3(.18,.42,.72);
 for(int i=0;i<90;i++){t+=dt;float w=W(co+rd*t);float D=abs(w);c+=T*mix(vec3(.02,.20,1.),vec3(1.2,.20,.05),step(0.,w))*D*D*D*D*dt*.42;
  for(int j=0;j<3;j++){float a=abs(w0)-TH[j],q=D-TH[j];if(a*q>=0.||w*w0<0.&&a<0.)continue;
   /* walk back to the exact skin */
   float x0=t-dt,x1=t,f0=a;for(int m=0;m<4;m++){float x=.5*(x0+x1),f=abs(W(co+rd*x))-TH[j];if(f*f0>0.){x0=x;f0=f;}else x1=x;}
   vec3 p=co+rd*x1;vec2 k=vec2(.012,0.);float wc=abs(W(p));vec3 g=normalize(vec3(abs(W(p+k.xyy)),abs(W(p+k.yxy)),abs(W(p+k.yyx)))-wc+1e-9);if(dot(g,rd)<0.)g=-g;g=-g;
   float nv=max(dot(-rd,g),0.),F=.05+.95*pow(1.-nv,3.2);vec3 tint=w>0.?vec3(1.35,.25,.055):vec3(.045,.32,1.35),ir=film(nv,float(j)*.21+(w>0.?.02:.48));
   vec3 s=env(reflect(rd,g))*mix(vec3(1.),ir*1.5,.55)*(F*1.15+.05)+tint*(pow(1.-nv,2.2)*.95+.035+(j==2?.34*nv:0.))+mix(tint,ir,.35)*pow(1.-nv,7.)*1.6;
   float al=clamp((j==2?.62:.13)+.62*pow(1.-nv,3.),0.,.96);c+=T*s*(j==0?.72:1.);T*=1.-al;}
  w0=w;if(T<.03)break;}
 gl_FragColor=vec4(c*o,1.);}`});
const vol=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{A:{value:vR.texture},p:{value:new T.Vector2(1,1)}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,.9999,1.);}',fragmentShader:'uniform sampler2D A;uniform vec2 p;varying vec2 u;void main(){vec3 c=texture2D(A,u).rgb*.4;for(int i=0;i<4;i++){float a=float(i)*1.5708+.785;c+=texture2D(A,u+vec2(cos(a),sin(a))*p*.6).rgb*.15;}gl_FragColor=vec4(c,0.);}',...GLOW}));vol.frustumCulled=false;vol.renderOrder=-1;scene.add(vol);
const RD=.2,portal=new T.Mesh(new T.CircleGeometry(RD,64),portalMat('#fff',.12));portal.material.uniforms.col.value.setRGB(3.4,2.6,1.7);portal.renderOrder=5;scene.add(portal);
const halo=new T.Mesh(new T.PlaneGeometry(5,5),sm({o:{value:1}},'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}','uniform float o;varying vec2 u;void main(){float r=length(u);gl_FragColor=vec4(vec3(1.,.62,.34)*(exp(-r*16.)*1.5+exp(-r*5.)*.09)*smoothstep(1.,.5,r)*o,0.);}',GLOW));halo.renderOrder=4;scene.add(halo);
let cur=0,nxt=1,mt=0,auto=0;const go=()=>{if(mt>0)return;mt=.0001};
const ray=new T.Raycaster(),pl=new T.Plane(),hit=V(),far=V(99,99,99);
LV[7]={lim:[2.6,1.1,1.1],over:()=>1,tap(){go()},scene,portal,P:V(0,0,0),N:V(0,0,1),up1:V(0,1,0),d1:()=>coverO(RD),bg:0x010106,look:{bloom:.11,ex:1.12,vig:.42},openAt:[.45,.74],roll:.6,size(w,h){const k=min(1,(TOUCH?760:1500)/w);vR.setSize(round(w*k),round(h*k));vol.material.uniforms.p.value.set(1/vR.width,1/vR.height)},near:f=>f>.6?.02:.1,far:500,next:go,
  entry:{dir:V(.0,.0,1),d:26,look:V(),up:V(0,1,0)},rest:{dir:V(),d:14,look:V(),up:V(0,1,0)},
  fit(){const p=ASP<.8;this.rest.d=p?19:15.2;this.rest.dir.set(.3,.22,.9).normalize();this.rest.look.set(0,0,0)},
  upd(f,t,dt,act){if(act){auto+=dt;if(auto>5.5){auto=0;go()}if(mt>0){mt+=dt/2.6;if(mt>=1){mt=0;cur=nxt;nxt=(nxt+1)%A.length;g.setAttribute('a',A[cur]);g.setAttribute('b',A[nxt])}}u.m.value=mt;
      if(f>.06&&f<.6&&ptr.moved&&!ptr.down){pl.setFromNormalAndCoplanarPoint(cam.getWorldDirection(_n),far.set(0,0,0));ray.setFromCamera({x:ptr.x,y:ptr.y},cam);if(ray.ray.intersectPlane(pl,hit))u.pt.value.lerp(hit,1-exp(-7*dt))}else u.pt.value.set(99,99,99)}
    pts.rotation.y=t*.1;pts.rotation.z=.18;pts.updateMatrixWorld();{const e=smoother(mt);vu.ia.value=cur;vu.ib.value=nxt;vu.th.value=e*PI/2;vu.o.value=1-sst(.62,.88,f);_i.copy(pts.matrixWorld).invert();vu.co.value.copy(cam.position).applyMatrix4(_i);vu.iv.value.copy(_i).multiply(cam.matrixWorld).multiply(cam.projectionMatrixInverse);pass(vM,vR)}portal.quaternion.copy(cam.quaternion);halo.quaternion.copy(cam.quaternion);halo.material.uniforms.o.value=1-sst(.5,.85,f)}};const _n=V(),_i=new T.Matrix4()}
