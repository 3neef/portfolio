/* ================= 10^-6 m. The copper wiring inside a processor, layer over layer, with signals running through it ================= */
{const scene=new T.Scene(),R=rng(33),HS=TOUCH?20:27,P0=[2,1],PS=.5,TOP=2.86;
/* [bottom, height, width, pitch, how much of each track is used, vias for each unit of length] */
const M=[[0,.1,.11,.22,.94,0],[.2,.12,.12,.26,.9,.5],[.5,.16,.18,.42,.78,.6],[.9,.22,.27,.78,.7,.55],[1.46,.34,.48,1.62,.62,.5],[2.2,.5,.9,3.5,.5,.45]];
const PJ=[['visa','Visa Info Platform',[6.9,-2.7]],['docs','laravel-api-docs',[6.6,3.3]],['fpl','Mizan',[-.6,-6.2]]].map(([id,tx,t])=>({id,tx,x:P0[0]+t[0],z:P0[1]+t[1],w:tx.length>8?6.9:4.6,d:1.9}));
const SG={x:P0[0]-1.2,z:P0[1]+5.1,w:6.2,d:1.9},KEEP=[...PJ,SG,{x:P0[0],z:P0[1],w:2.7,d:2.7}];
const o=[],s=[],k=[],push=(x,y,z,w,h,d,a,b,c)=>{o.push(x,y,z);s.push(w,h,d);k.push(a,b,c,R())};
const seg=M.map(()=>({}));
M.forEach(([y,h,w,p,use],n)=>{const N=floor(HS*2/p),alongX=n%2===0;for(let i=0;i<N;i++){const t=-HS+(i+.5)*p,L=seg[n][i]=[];let c=-HS+R()*2;while(c<HS){let a=c,b=min(HS,c+(.8+pow(R(),2)*14)*(.5+n*.2)),skip=R()>use;c=b+.12+R()*(n>3?1.6:.5);
  if(n>3)for(const q of KEEP){const m=.34+w/2,A=alongX?q.z:q.x,B=alongX?q.d/2:q.w/2,C_=alongX?q.x:q.z,D=(alongX?q.w/2:q.d/2)+.34;if(abs(t-A)<B+m&&a<C_+D&&b>C_-D){if(C_-D-a>b-C_-D)b=C_-D;else a=C_+D;c=max(b+.2,c)}}
  if(skip||b-a<.5)continue;L.push([a,b]);const z=(a+b)/2,l=b-a;alongX?push(z,y+h/2,t,l,h,w,n,1,l):push(t,y+h/2,z,w,h,l,n,0,l)}}});
/* a via drops from a wire to the wire that crosses under it */
for(let n=1;n<6;n++){const[y,,w,p,,v]=M[n],[y0,h0,w0,p0]=M[n-1],q=min(w,w0)*.62;for(const i in seg[n]){const t=-HS+(+i+.5)*p;for(const[a,b]of seg[n][i])for(let c=0;c<(b-a)*v;c++){const j=floor((a+R()*(b-a)+HS)/p0),u=-HS+(j+.5)*p0,r=floor((t+HS)/p0);if(u<a+q||u>b-q||!seg[n-1][j]?.some(([e,f])=>t>e+q&&t<f-q))continue;const yb=y0+h0,yh=y-yb;n%2===0?push(u,yb+yh/2,t,q,yh,q,6,1,0):push(t,yb+yh/2,u,q,yh,q,6,0,0)}}}
for(const q of KEEP)for(let i=0;i<5;i++)for(let j=0;j<3;j++)push(q.x+(i-2)*q.w*.2,(1.8+2.2)/2,q.z+(j-1)*q.d*.3,.22,.5,.22,6,1,0);
/* top first, so what is hidden is never shaded */
const ord=[...Array(k.length/4).keys()].sort((a,b)=>o[b*3+1]-o[a*3+1]),pick_=(A,n)=>{const r=new Float32Array(A.length);ord.forEach((i,j)=>{for(let c=0;c<n;c++)r[j*n+c]=A[i*n+c]});return r};
/* seen from straight above: how high the wiring is. Shadows and soft contact shade are read from it */
const hR=new T.WebGLRenderTarget(TOUCH?1024:2048,TOUCH?1024:2048,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter});
const LIB=`uniform sampler2D hm;uniform vec3 wv;const vec3 KL=vec3(-.52,.62,-.587);
float hgt(vec2 p,float l){return textureLod(hm,vec2(p.x,-p.y)/${(HS*2).toFixed(1)}+.5,l).r*4.;}
float shade(vec3 w){float s=1.,t=.10;for(int i=0;i<14;i++){vec3 q=w+KL*t;float d=hgt(q.xz,.5)-q.y;s=min(s,1.-smoothstep(.0,.10,d)*(1.-smoothstep(.55,1.1,d)));t*=1.32;if(q.y>3.)break;}return s;}
float occ(vec3 w){float a=hgt(w.xz,3.5)-w.y,b=hgt(w.xz,5.)-w.y,c=hgt(w.xz,0.)-w.y;return exp(-max(a,0.)*1.15-max(b,0.)*.8)*mix(1.,.55,smoothstep(.06,.2,c));}
float bx(vec2 q,vec2 b,float s){vec2 d=abs(q)-b;return smoothstep(s,-s,max(d.x,d.y));}
/* a dark studio: one large warm window, one long cool strip, a violet wall behind */
vec3 env(vec3 r,float g){vec3 c=mix(vec3(.012,.010,.020),vec3(.045,.035,.10),smoothstep(-.3,1.,r.y));float b=max(dot(r,normalize(vec3(.42,.30,-.86))),0.);c+=mix(vec3(.42,.10,.85),vec3(1.25,.60,.30),smoothstep(.12,.46,r.y))*(pow(b,5.)*.30+pow(b,26.)*.55);
 vec3 K=normalize(vec3(-.40,.72,-.57)),X=normalize(cross(vec3(0,1,0),K)),Y=cross(K,X);float d=dot(r,K);c+=vec3(3.6,2.75,1.95)*bx(vec2(dot(r,X),dot(r,Y))/max(d,.05),vec2(.62,.30),.05+g)*step(.05,d);
 K=normalize(vec3(.86,.42,.28));X=normalize(cross(vec3(0,1,0),K));Y=cross(K,X);d=dot(r,K);c+=vec3(.42,.85,2.3)*bx(vec2(dot(r,X),dot(r,Y))/max(d,.05),vec2(1.3,.09),.04+g)*step(.05,d)*.9;return c;}
vec3 far_(vec3 c,vec3 w){float d=length(cameraPosition-w);return mix(c,vec3(.010,.006,.022),smoothstep(17.,46.,d));}
vec3 metal(vec3 f,vec3 w,vec3 n,float g,float sh,float ao){vec3 v=normalize(cameraPosition-w),r=reflect(-v,n);vec3 F=f+(1.-f)*pow(1.-max(dot(n,v),0.),5.);float h=max(dot(n,normalize(v+KL)),0.);return F*(env(r,g)*ao+vec3(5.,3.9,2.9)*pow(h,70.)*sh*.8+vec3(1.,.8,.6)*max(dot(n,KL),0.)*sh*.20+vec3(.09,.07,.15)*ao*.35);}
float ring(vec2 p){float a=max(uT-wv.z,0.),d=length(p-wv.xy),r=(d-a*13.)/1.5;return exp(-r*r)*exp(-a*.55);}
`;
const wu={hm:{value:hR.texture},wv:{value:V(0,0,-99)}};
const VS='attribute vec3 o,s;attribute vec4 k;varying vec3 w,n,l,z;varying vec4 q;void main(){l=position*s;z=s;n=normal;q=k;w=l+o;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}';
const wires=inst(new T.BoxGeometry(1,1,1),{o:[pick_(o,3),3],s:[pick_(s,3),3],k:[pick_(k,4),4]},sm(wu,VS,LIB+`varying vec3 w,n,l,z;varying vec4 q;
void main(){if(uS<0.){gl_FragColor=vec4(w.y*.25);return;}
 float px=max(max(fwidth(w.x),fwidth(w.z)),fwidth(w.y)*.5);vec3 m=n,e=z*.5-abs(l),sg=sign(l);float b=clamp(min(z.y,min(z.x,z.z))*.24,.012,.09),kb=smoothstep(b*1.6,b*.5,px);
 vec3 t=(1.-abs(n))*pow(clamp(1.-e/b,0.,1.),vec3(1.6))*sg*kb;m=normalize(n+t*1.15);
 bool ax=q.y>.5;vec2 gr=ax?vec2(l.x*2.2,l.z*60.+l.y*47.):vec2(l.z*2.2,l.x*60.+l.y*47.);float br=(vn(gr+q.w*90.)-.5)*smoothstep(.035,.006,px);m=normalize(m+(ax?vec3(0,0,1):vec3(1,0,0))*br*.16);
 vec3 f=q.x<.5?vec3(.30,.38,.56):q.x<1.5?vec3(.46,.42,.56):q.x<2.5?vec3(.78,.44,.36):q.x<3.5?vec3(.93,.53,.33):q.x<4.5?vec3(.98,.62,.34):q.x<5.5?vec3(1.,.74,.42):vec3(.62,.56,.56);f*=.86+.22*q.w;
 float sh=shade(w+m*.03),ao=occ(w+n*.02);vec3 c=metal(f,w,m,.05+.10*abs(br)+(q.x<1.5?.12:0.),sh,ao);
 /* a pulse runs the length of some wires */
 float on=step(.52,fract(q.w*7.13))*step(.5,q.x)*step(q.x,5.5);float u=(ax?l.x:l.z)/max(q.z,.01)+.5,sp=(2.+4.*fract(q.w*31.7))/max(q.z,.01);if(fract(q.w*13.)>.5)u=1.-u;float hd=fract(uT*sp*.35+q.w*11.)*1.5-.25,d=(hd-u)*q.z;float p=step(0.,d)*exp(-d*1.1)+exp(-d*d*16.);
 vec3 sc=fract(q.w*5.3)>.42?vec3(.22,.62,2.2):vec3(2.2,1.05,.35);c+=sc*p*on*(n.y>.5?1.35:.7)*(.35+.65*ao);c+=vec3(.30,.75,2.4)*ring(w.xz)*(.4+.8*step(.5,fract(q.w*17.)));
 gl_FragColor=vec4(far_(c,w),1.);}`),k.length/4);scene.add(wires);
/* the transistors, far below, switching */
const floor_=new T.Mesh(new T.PlaneGeometry(HS*2,HS*2).rotateX(-PI/2),sm(wu,'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',LIB+'varying vec3 w;void main(){float px=max(fwidth(w.x),fwidth(w.z));vec2 i=floor(w.xz/.11);float a=occ(w);float h=h21(i),t=step(.90,h21(i+floor(uT*2.+h*7.)));vec2 f=abs(fract(w.xz/.11)-.5);vec3 c=vec3(.02,.03,.07)*(.4+.6*step(f.x,.3))*a+vec3(.10,.42,1.5)*t*smoothstep(.45,.2,max(f.x,f.y))*smoothstep(.09,.02,px)*.9;gl_FragColor=vec4(far_(c,w),1.);}'));floor_.position.y=0;scene.add(floor_);
/* gold pads. Three carry projects, one carries the maker's name, one is the way in */
const rbox=(w,h,d,r,b)=>{const g=new T.ExtrudeGeometry(rrect(w-b*2,d-b*2,r,8),{depth:h-b*2,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:10});g.translate(0,0,b).rotateX(-PI/2);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,.5-p.getZ(i)/d);return g};
const etch=(t,font,w,d)=>{const c=cnv(1536,round(1536*d/w),(x,a,b)=>{x.fillStyle='#000';x.fillRect(0,0,a,b);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';let q=b*.56;x.font=font(q);q*=min(1,a*.84/x.measureText(t).width);x.font=font(q);x.fillText(t,a/2,b*.53)});c.colorSpace=T.NoColorSpace;c.anisotropy=16;return c};
const pad=(w,d,m)=>{const q=new T.Mesh(rbox(w,TOP-2.2,d,.26,.055),sm({...wu,m:{value:m},g:{value:0},sz:{value:new T.Vector2(w,d)}},'varying vec2 u;varying vec3 w,n;void main(){u=uv;n=normal;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',LIB+`uniform sampler2D m;uniform float g;uniform vec2 sz;varying vec2 u;varying vec3 w,n;
 void main(){vec3 k=normalize(n);float px=max(fwidth(w.x),fwidth(w.z)),a=0.;if(n.y>.9){vec2 e=vec2(.03)/sz;a=texture2D(m,u,-.5).r;vec2 gd=vec2(textureLod(m,u+vec2(e.x,0.),1.).r-textureLod(m,u-vec2(e.x,0.),1.).r,textureLod(m,u+vec2(0.,e.y),1.).r-textureLod(m,u-vec2(0.,e.y),1.).r);k=normalize(k+vec3(gd.x,0.,-gd.y)*.42);}
 float br=(vn(vec2(w.x*1.6,w.z*70.))-.5)*smoothstep(.03,.006,px);k=normalize(k+vec3(0.,0.,br*.07));float sh=shade(w+n*.05);vec3 c=metal(mix(vec3(1.,.72,.36),vec3(.055,.035,.03),a),w,k,.14+a*.3,sh,.6+.4*smoothstep(2.1,2.8,w.y));c*=1.-a*.45;
 c+=a*(vec3(.35,.85,2.6)*g*1.9+vec3(.3,.8,2.4)*ring(w.xz)*1.4);c+=vec3(.2,.5,1.6)*ring(w.xz)*.25;gl_FragColor=vec4(far_(c,w),1.);}`));q.position.y=2.2;scene.add(q);return q};
const MS=s=>`640 semi-expanded ${s}px "Mona Sans",sans-serif`;
PJ.forEach(p=>{p.m=pad(p.w,p.d,null);p.m.position.x=p.x;p.m.position.z=p.z;p.m.userData={id:p.id};p.f=0});
const sig=pad(SG.w,SG.d,null);sig.position.x=SG.x;sig.position.z=SG.z;const blank=cnv(4,4,(x)=>{x.fillStyle='#000';x.fillRect(0,0,4,4)}),gate=pad(2.7,2.7,blank);gate.position.x=P0[0];gate.position.z=P0[1];
const P=V(P0[0],TOP+.012,P0[1]),portal=new T.Mesh(flat(PS*2,PS*2,.14).rotateX(-PI/2),portalMat('#ffd27a'));portal.position.copy(P);portal.material.uniforms.col.value.setRGB(2.2,1.35,.45);scene.add(portal);
const frm=new T.Mesh(flat(PS*2+.2,PS*2+.2,.2).rotateX(-PI/2),new T.MeshBasicMaterial({color:0x050304}));frm.position.copy(P);frm.position.y-=.006;scene.add(frm);
/* what lies outside the die */
let hBaked=0;const bakeH=()=>{hBaked=1;const c=new T.OrthographicCamera(-HS,HS,HS,-HS,.1,20);c.position.set(0,10,0);c.up.set(0,0,-1);c.lookAt(0,0,0);c.updateMatrixWorld(true);const v=scene.children.map(m=>m.visible),s0=U.S.value;scene.children.forEach(m=>m.visible=m===wires);U.S.value=-1;const hm=wu.hm.value;wu.hm.value=null;ren.setClearColor(0,1);ren.setRenderTarget(hR);ren.clear();ren.render(scene,c);U.S.value=s0;wu.hm.value=hm;scene.children.forEach((m,i)=>m.visible=v[i])};
LV[5]={scene,portal,P,N:V(0,1,0),up1:V(0,0,-1),d1:()=>cover(PS,PS),bg:0x020106,dof:[.95,.96],look:{bloom:.2,ex:1.25,vig:.5},openAt:[.6,.82],roll:.5,near:f=>f>.7?.03:.3,far:220,
  setName(l){this.t??={};sig.material.uniforms.m.value=this.t[l]??=etch(l==='ar'?'مازن حافظ':'Mazin Hafiz',l==='ar'?s=>`700 ${s*1.25}px "Aref Ruqaa",serif`:MS,SG.w,SG.d);PJ.forEach(p=>p.m.material.uniforms.m.value??=etch(p.tx,MS,p.w,p.d))},
  entry:{dir:V(.001,1,.02).normalize(),d:20,look:P.clone(),up:V(0,0,-1)},rest:{dir:V(),d:20,look:V(),up:V(0,1,0)},
  fit(){const p=ASP<.8;this.rest.d=p?20:14.5;this.rest.dir.set(-.44,.44,.86).normalize();this.rest.look.copy(P).add(_t.set(p?.4:1.2,-.4,p?0:.3))},lim:[.95,.16,.42],over(q){const h=q.intersectObjects(PJ.map(p=>p.m))[0];return h?h.object.userData.id:q.ray.intersectPlane(pl,hit)&&max(abs(hit.x),abs(hit.z))<HS?1:null},
  tap(q){if(q.intersectObjects(PJ.map(p=>p.m))[0])return;if(q.ray.intersectPlane(pl,hit))wu.wv.value.set(hit.x,hit.z,U.T.value)},
  upd(f,t,dt,act){if(!hBaked)bakeH();if(act){if(pf<.17&&f>=.17&&vel>0)wu.wv.value.set(P.x,P.z,t);pf=f}const w=1-sst(.42,.62,f);PJ.forEach(p=>{p.f=damp(p.f,max(fx(p.id),shot.over===p.id?1:0)*w,6,dt);p.m.position.y=2.2+p.f*.35;p.m.material.uniforms.g.value=p.f})}};const _t=V(),pl=new T.Plane(V(0,1,0),-2.4),hit=V();let pf=0}
