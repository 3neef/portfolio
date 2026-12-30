/* ================= 10^-2 m. One app screen, taken apart ================= */
{const scene=new T.Scene(),Wd=9,Hd=19.5;
/* DAAR's live listing page (daarapp.com/estates/8), captured in both languages and cut along its own components.
   112 px make one unit, so the phone shows 1008 x 2184 px. Sheet rows: 0 page, 2070 booking bar, 2270 rooms, 2946 calendar */
const K=112,img_=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=s});
const SH={},VI=[];let lang='en',vi=0,like=0,like0=0;const F=(w,s)=>`${w} ${s}px "IBM Plex Sans Arabic",sans-serif`,PUR='#673d87';
/* nights you can pick, with the price DAAR shows under each day of January 2027 */
const rate=d=>({5:1299,4:1075})[(d+4)%7]||850,ST={a:14,b:18},NN=()=>ST.b?ST.b-ST.a:0,sum=()=>{let s=0;for(let d=ST.a;d<ST.b;d++)s+=rate(d);return s};
const nights=n=>lang==='ar'?['','ليلة واحدة','ليلتان'][n]||(n<11?n+' ليال':n+' ليلة'):n+(n>1?' nights':' night');
/* name, [x, y, w, h] on the page in English, the same in Arabic when it differs, corner, lift, [x, y] when it floats somewhere else */
const LY=[['base',[0,0,1008,2184],0,1.2,0],['photo',[0,186,1008,775],0,.12,1.3],['head',[0,0,1008,186],0,.25,2.7],['title',[52,961,905,242],0,.36,2.5],['book_',[52,1363,905,640],[52,1363,905,590],.36,1.5],['dates',[95,1572,818,412],[95,1572,818,357],.3,3.3],['bar',[0,1983,1008,201],0,.3,5.6],['book',[646,2033,310,103],[52,2033,310,103],.24,7.4],['all',[624,848,353,83],[31,848,314,83],.37,3.1],['share',[160,222,103,103],[744,222,103,103],.46,4.2],['heart',[36,222,103,103],[868,222,103,103],.46,4.2],['room',[52,2368,905,324],0,.36,4.6,[7.4,-6.1]],['cal',[0,0,925,985],0,.5,4.6,[7.4,.2]]];
const crop=(x,sx,sy,w,h,dx=0,dy=0)=>x.drawImage(SH[lang],sx,sy,w,h,dx,dy,w,h);
const riyal=(x,X,Y)=>crop(x,lang==='ar'?808:50,2122,46,46,X,Y);
const ART={
 base(x){crop(x,0,0,1008,1983);crop(x,0,2070,1008,200,0,1983);/* what each part leaves behind when it lifts */x.globalAlpha=GH;x.fillStyle='#fff';x.fillRect(0,0,1008,2184);x.fillStyle='#efedf3';for(const q of tiles)if(q.i&&!q.pop&&!['book','all','heart','share','dates'].includes(q.n)){const[a,b,w,h]=q.px;x.beginPath();x.roundRect(a+14,b+14,w-28,h-28,q.r*K*.8);x.fill()}x.globalAlpha=1},
 photo(x,w,h){x.drawImage(VI[vi],0,0,w,h)},
 bar(x,w){crop(x,0,2070,1008,200);const r=lang==='ar',B=pg('book')[0];x.fillStyle='#fff';x.fillRect(B-4,40,320,130);x.fillStyle='#efedf3';x.beginPath();x.roundRect(B+4,54,302,95,24);x.fill();x.fillStyle='#fff';x.fillRect(r?640:20,40,350,140);x.fillStyle='#000';x.font=F(700,53);x.textAlign=r?'right':'left';const t=NN()?sum():850,T_=t.toLocaleString('en');x.direction='ltr';x.fillText(T_,r?956:106,94);riyal(x,r?956-x.measureText(T_).width-56:50,52);x.fillStyle='#6b7280';x.font=F(400,31);x.direction=r?'rtl':'ltr';x.fillText(NN()?nights(NN()):r?'مقابل ليلة واحدة':'per night',r?956:53,155)},
 /* the nights you picked, in the page's own type, over the two dates in the capture */
 stay(x,X=0,Y=0){const r=lang==='ar';x.font=F(400,36);x.textAlign=r?'right':'left';x.direction=r?'rtl':'ltr';[ST.a,ST.b].forEach((d,i)=>{const L=X+(i!==+r?446:40);x.fillStyle='#fff';x.fillRect(L-6,Y+86,i!==+r?362:364,r?68:122);x.fillStyle='#484a56';if(!d)return x.fillText('…',r?L+(i?324:327):L+(i?6:4),Y+129);const t=new Date(2027,0,d).toLocaleDateString(lang,{weekday:'long'})+' '+d;if(r)x.fillText(t+' يناير',X+(i?364:773),Y+129);else{x.fillText(t,L+(i?6:4),Y+129);x.fillText('January',L+(i?6:4),Y+184)}})},
 dates(x,w,h){crop(x,95,1572,w,h);ART.stay(x)},
 book_(x,w,h){crop(x,52,1363,w,h);ART.stay(x,43,209)},
 book(x,w,h){crop(x,pg('book')[0],2120,w,h)},
 room(x){crop(x,52,2272,905,324)},
 heart(x,w){const[a,b]=pg('heart');crop(x,a,b,w,w);if(like){x.fillStyle=PUR;x.beginPath();x.moveTo(51,72);x.bezierCurveTo(12,46,30,22,51,41);x.bezierCurveTo(72,22,90,46,51,72);x.fill()}},
 cal(x,w,h){x.fillStyle='#fff';x.fillRect(0,0,w,h);crop(x,0,2946,865,924,30,34);const c=ART.t??=document.createElement('canvas');c.width=124;c.height=113;const y=c.getContext('2d');
  for(let d=1;d<32;d++){if(d<ST.a||d>(ST.b||ST.a))continue;const[X,Y]=cell(d),end=d===ST.a||d===ST.b;if(!end){x.globalCompositeOperation='multiply';x.fillStyle='#eadff3';x.fillRect(X,Y+8,124,97);x.globalCompositeOperation='source-over';continue}
   if(ST.b){x.globalCompositeOperation='multiply';x.fillStyle='#eadff3';x.fillRect(X+(((d===ST.a)!==(lang==='ar'))?62:0),Y+8,62,97);x.globalCompositeOperation='source-over'}
   /* white figures on the purple pill, from the same captured cell */
   y.globalCompositeOperation='source-over';y.drawImage(SH[lang],X-30,Y-34+2946,124,113,0,0,124,113);y.globalCompositeOperation='saturation';y.fillStyle='#888';y.fillRect(0,0,124,113);y.globalCompositeOperation='difference';y.fillStyle='#fff';y.fillRect(0,0,124,113);y.globalCompositeOperation='source-over';
   x.save();x.beginPath();x.roundRect(X+7,Y+4,110,105,26);x.clip();x.fillStyle=PUR;x.fillRect(X,Y,124,113);x.globalCompositeOperation='lighter';x.drawImage(c,X,Y);x.restore()}}};
const cell=d=>{const k=(d+4)%7;return[30+(lang==='ar'?6-k:k)*123.5,34+190+floor((d+4)/7)*124]},pg=n=>{const q=LY.find(a=>a[0]===n);return lang==='ar'&&q[2]||q[1]};let GH=0;
const slab=(w,h,r,d)=>{const g=new T.ExtrudeGeometry(rrect(w,h,min(r,h/2-.001),18),{depth:d,bevelEnabled:false,curveSegments:18}),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);g.translate(0,0,-d);return g};
const SW={value:V(-13,-13,-13)};
const tiles=[];LY.forEach(([n,px,,r,k,at],i)=>{const w=px[2]/K,h=px[3]/K,x=0,y=0;const m=new T.Mesh(slab(w,h,r,.16),sm({m:{value:null},sz:{value:new T.Vector2(w,h)},fl:{value:0},ab:SW,sd:{value:C({photo:'#3f5b78',book:'#4b2a66',all:'#3a3533'}[n]||'#cfcadb')}},'varying vec2 u;varying vec3 n,w;void main(){u=uv;n=normal;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',`uniform sampler2D m;uniform vec3 sd,ab;uniform vec2 sz;uniform float fl;varying vec2 u;varying vec3 n,w;void main(){vec3 c=ui(texture2D(m,u).rgb);vec3 v=normalize(cameraPosition-w);if(n.z<.5)c=sd*(.55+.45*n.y+.2*abs(n.x));else{vec3 r=reflect(-v,vec3(0.,0.,1.));c+=vec3(.8,.75,1.)*pow(max(dot(r,normalize(vec3(.35,.55,.75))),0.),40.)*.16;}
 /* the same screen as a drawing */
 float bp=max(step(w.x,ab.x)*step(ab.y,w.x),step(w.x,ab.z));if(bp>.5){vec2 e=1.4/vec2(textureSize(m,0));vec3 L=vec3(.3,.6,.1);float a=dot(texture2D(m,u+vec2(e.x,0.)).rgb-texture2D(m,u-vec2(e.x,0.)).rgb,L),b=dot(texture2D(m,u+vec2(0.,e.y)).rgb-texture2D(m,u-vec2(0.,e.y)).rgb,L);float ed=smoothstep(.03,.28,length(vec2(a,b)));
  vec2 q=min(u,1.-u)*sz;float bd=smoothstep(.07,.045,min(q.x,q.y));vec2 g=abs(fract(u*sz/.5)-.5);float gr=smoothstep(.47,.5,max(g.x,g.y));c=vec3(.012,.05,.34)+vec3(.05,.12,.42)*gr*.55+vec3(.75,.95,1.6)*max(ed,bd)*1.05;if(n.z<.5)c=vec3(.25,.45,1.3);}
 float ln=max(exp(-abs(w.x-ab.x)*9.)*step(-12.9,ab.x)*step(ab.x,12.9),max(exp(-abs(w.x-ab.y)*9.)*step(-12.9,ab.y)*step(ab.y,12.9),exp(-abs(w.x-ab.z)*9.)*step(-12.9,ab.z)*step(ab.z,12.9)));c+=vec3(.7,1.1,2.4)*ln*1.6+fl*.35;gl_FragColor=vec4(c,1.);}`));m.userData.n=n;m.position.set(x,y,0);m.renderOrder=i*2+1;scene.add(m);
  let sh=null;if(i){sh=new T.Mesh(new T.PlaneGeometry(1,1),sm({b:{value:new T.Vector2(w/2,h/2)},r:{value:r},bl:{value:.1},o:{value:0}},'uniform vec2 b;uniform float bl;varying vec2 p;void main(){p=position.xy*2.*(b+bl*2.2);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.);}','uniform vec2 b;uniform float r,bl,o;varying vec2 p;void main(){vec2 q=abs(p)-b+r;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-r;float a=smoothstep(bl*2.,-bl*1.6,d)*o;gl_FragColor=vec4(vec3(.02,.05,.10)*a,a);}',{transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}));sh.renderOrder=i*2;scene.add(sh)}
  tiles.push({n,w,h,x,y,r,k,at,px,pop:!!at,m,sh,i,up:0,kick:0,fl:0})});const TM=tiles.map(q=>q.m),TL=n=>tiles.find(q=>q.n===n);
/* a part's own pixels, unless ART paints over them */
const paintUI=(l=lang,only)=>{const new_=l!==lang||!tiles[1].px0;lang=l;if(!SH[l])return;
  for(const q of tiles){if(only&&!only.includes(q.n))continue;q.px0=1;q.px=pg(q.n);const[X,Y,w,h]=q.px;if(new_||!q.x0){const g=slab(w/K,h/K,q.r,.16);q.m.geometry.dispose();q.m.geometry=g;q.w=w/K;q.h=h/K;q.m.material.uniforms.sz.value.set(q.w,q.h);q.sh?.material.uniforms.b.value.set(q.w/2,q.h/2);q.x0=1;q.x=q.at?q.at[0]*(l==='ar'?-1:1):(X+w/2)/K-Wd/2;q.y=q.at?q.at[1]:9.75-(Y+h/2)/K}
    q.m.material.uniforms.m.value?.dispose();const c=cnv(w,h,(x,a,b)=>ART[q.n]?ART[q.n](x,a,b):crop(x,X,Y,w,h));c.colorSpace=T.NoColorSpace;c.generateMipmaps=true;c.minFilter=T.LinearMipmapLinearFilter;q.m.material.uniforms.m.value=c}};
/* ---- where it hangs: a villa courtyard at four in the afternoon, over the kind of pool the listing sells ---- */
const WY=-11.4,RT=['base','photo','cal','room','bar'].map(TL),RQ={value:RT.map(()=>new T.Vector4())},RZ={value:RT.map(()=>0)};
const yard=new T.Mesh(new T.SphereGeometry(400,24,16),sm({rq:RQ,rz:RZ,pv:{value:new T.Matrix4()},...Object.fromEntries(RT.map((q,i)=>['q'+i,q.m.material.uniforms.m]))},'varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',`uniform sampler2D q0,q1,q2,q3,q4;uniform vec4 rq[5];uniform float rz[5];uniform mat4 pv;varying vec3 p;
void dep(vec3 h){vec4 c=pv*vec4(h,1.);gl_FragDepth=clamp(c.z/c.w*.5+.5,0.,1.);}
const float W=${WY},DK=-10.6,FL=-17.4;const vec3 SD=vec3(.60,.62,.505),SC=vec3(1.95,1.52,1.08);const int NB=12;
const vec3 A[NB]=vec3[NB](vec3(-90,-30,-120),vec3(19,-30,-120),vec3(-90,-30,-130),vec3(-90,DK,-100),vec3(-90,10,-86),vec3(-23.4,DK,-16),vec3(-23.4,DK,-42),vec3(-23.4,DK,-68),vec3(34,DK,-130),vec3(-90,DK,-125),vec3(2,-1.,-125),vec3(24.5,DK,-60));
const vec3 B[NB]=vec3[NB](vec3(-17,DK,90),vec3(90,DK,90),vec3(90,DK,-62),vec3(-33,10,90),vec3(-21.5,12.4,90),vec3(-22.1,10,-14.7),vec3(-22.1,10,-40.7),vec3(-22.1,10,-66.7),vec3(38,6.5,90),vec3(90,-1.,-92),vec3(48,10.,-97),vec3(29,-9.,-6));
float hit(vec3 o,vec3 d,out vec3 n,out int id){float t=1e4;id=-1;vec3 m=1./d;for(int i=0;i<NB;i++){vec3 a=(A[i]-o)*m,b=(B[i]-o)*m,l=min(a,b),h=max(a,b);float x=max(max(l.x,l.y),l.z),y=min(min(h.x,h.y),h.z);if(x<y&&x>.002&&x<t){t=x;id=i;n=-sign(d)*step(l.yzx,l)*step(l.zxy,l);}}return t;}
float lit(vec3 o){vec3 m=1./SD;for(int i=0;i<NB;i++){vec3 a=(A[i]-o)*m,b=(B[i]-o)*m,l=min(a,b),h=max(a,b);if(max(max(l.x,l.y),l.z)<min(min(h.x,h.y),h.z)&&min(min(h.x,h.y),h.z)>.01)return 0.;}
 /* the page throws a shadow as well */float s=1.;for(int i=0;i<5;i++){float t=(rz[i]-o.z)/SD.z;if(t>0.){vec2 q=abs(o.xy+SD.xy*t-rq[i].xy)-rq[i].zw;s=min(s,smoothstep(-.15,.15+t*.012,max(q.x,q.y)));}}return s;}
float cau(vec2 q){q=mod(q,6.28318)-250.;vec2 i=q;float c=1.,t=uT*.55;for(int n=0;n<4;n++){float k=t*(1.-3.5/float(n+1));i=q+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(q.x/(sin(i.x+k)/.005),q.y/(cos(i.y+k)/.005)));}c=1.17-pow(c/4.,1.4);return pow(abs(c),8.);}
vec3 sky(vec3 d){float y=max(d.y,0.);vec3 c=mix(vec3(.24,.45,.70),vec3(.022,.095,.36),1.-exp(-y*3.4));vec2 q=d.xz/(y+.22);float n=fbm(q*.85+vec2(uT*.004,3.)),f=fbm(q*2.4+n*2.+7.),k=smoothstep(.50,.80,n*.72+f*.36);c=mix(c,vec3(.98,.90,.80)*(.62+.5*smoothstep(.35,.8,f)),k*smoothstep(.0,.16,y)*.9);c+=vec3(1.2,.95,.6)*pow(max(dot(d,SD),0.),60.)*.8;return c;}
vec3 wall(vec3 o,vec3 h,vec3 n,int id,vec3 d,float dt){vec3 c;vec2 q=abs(n.x)>.5?h.zy:abs(n.y)>.5?h.xz:h.xy;float g=fbm(q*.55),f=vn(q*9.),px=dt*.002;
 bool deck=id<3||id==5&&n.y>.5;
 if(deck&&n.y>.5){/* pale stone slabs */vec2 b=fract(q/vec2(4.6,4.6))-.5,j=smoothstep(vec2(.5-.008-px*.3),vec2(.5-.004),abs(b));c=vec3(.60,.52,.42)*(.80+.26*h21(floor(q/4.6))+.22*(g-.5)+.06*f)*(1.-.5*max(j.x,j.y));float e=min(abs(h.x+17.),abs(h.x-19.));c=mix(c,vec3(.74,.67,.57),step(e,1.3));}
 else if(id<3)c=vec3(.40,.66,.68);
 else if(id==4)c=n.y<-.5?vec3(.42,.25,.13)*(.75+.35*fbm(vec2(q.x*7.,q.y*.35)))*(1.-.6*smoothstep(.44,.48,abs(fract(q.x/1.1)-.5))):vec3(.78,.72,.63)*(.9+.2*g);
 else if(id==8){/* board marked concrete */float r=q.y/1.55,k=h11(floor(r)+floor(q.x/9.+h11(floor(r))*3.)*7.);c=vec3(.50,.45,.39)*(.78+.26*k+.24*(fbm(vec2(q.x*.5,q.y*7.))-.5))*(1.-.35*smoothstep(.47,.495,abs(fract(r)-.5)));}
 else if(id==11)c=vec3(.40,.30,.21);else if(id>8)c=vec3(.74,.67,.57)*(.9+.2*g);else c=vec3(.80,.74,.66)*(.90+.16*g+.05*f);
 float s=max(dot(n,SD),0.);if(s>0.)s*=lit(h+n*.03);
 /* water light, thrown back up under the roof and on to the shaded walls */
 float cz=cau(q*vec2(.42,.42)+vec2(0.,g*2.))*exp(-abs(h.x)*.022)*smoothstep(12.,-4.,h.y-(n.y<-.5?9.:0.));
 vec3 a=mix(vec3(.17,.14,.11),vec3(.12,.18,.29),n.y*.5+.5)*(.75+.25*abs(n.x));a*=1.-.45*exp(-max(h.y-DK,0.)*.45)*step(abs(n.y),.5);vec3 l=SC*s+a*(id==4&&n.y<-.5?.75:1.)+vec3(.42,.78,.78)*min(cz,2.)*.22*(1.-min(s*2.,1.))*(n.y>.5?0.:1.);
 /* sliding glass along the house, and a window band across the pool */
 bool gl=id==3&&n.x>.5&&h.y<7.5&&h.y>DK+.5&&abs(fract((h.z+8.)/26.)-.5)<.42||id==10&&n.z>.5&&h.y>1.5&&h.y<7.5&&abs(h.x-25.)<19.||id==9&&n.z>.5&&h.y<-2.6&&h.y>-9.8&&abs(h.x+6.)<30.;
 if(gl){float w=id==3?h.z+8.:h.x;float fr=smoothstep(.485,.492,abs(fract(w/(id==3?6.5:6.))-.5));vec3 r=reflect(d,n);r.xz+=(vn(q*.3)-.5)*.03;float F=.06+.94*pow(1.-max(dot(-d,n),0.),5.);vec3 in_=vec3(.055,.045,.035)+vec3(.9,.48,.18)*.22*exp(-pow((h.y+1.)*.22,2.))*(.4+.8*vn(vec2(w*.35,2.)));float cu=smoothstep(.2,.5,abs(fract(w/26.)-.5)*1.);in_=mix(in_,vec3(.42,.36,.29)*(.6+.4*sin(w*7.))*.55,cu*.8);vec3 k=mix(in_,sky(vec3(r.x,abs(r.y)+.05,r.z)),clamp(F+.10,0.,1.));return mix(k,vec3(.045,.038,.032)*(1.+4.*s),fr);}
 return c*l;}
vec3 far_(vec3 c,float t){return mix(c,vec3(.30,.46,.62),1.-exp(-t*.0008));}
vec3 look(vec3 o,vec3 d){vec3 n;int id;float t=hit(o,d,n,id);return id<0?sky(d):far_(wall(o,o+d*t,n,id,d,t),t);}
/* the page, seen by the water */
vec4 page(vec3 o,vec3 d){float b=1e4;vec4 r=vec4(0.);for(int i=0;i<5;i++){float t=(rz[i]-o.z)/d.z;if(t<0.||t>b)continue;vec2 q=(o.xy+d.xy*t-rq[i].xy)/rq[i].zw;if(max(abs(q.x),abs(q.y))>1.)continue;b=t;q=q*.5+.5;vec3 c;if(d.z>0.)c=vec3(.30);else{c=i==0?textureLod(q0,q,2.).rgb:i==1?textureLod(q1,q,2.).rgb:i==2?textureLod(q2,q,2.).rgb:i==3?textureLod(q3,q,2.).rgb:textureLod(q4,q,2.).rgb;c=ui(c);}r=vec4(c,1.);}return r;}
void main(){vec3 o=cameraPosition,d=normalize(p-o),n;int id;float t=hit(o,d,n,id),w=d.y<0.?(W-o.y)/d.y:1e5;vec3 h=o+d*w;if(w>t||h.x<-17.||h.x>19.||h.z<-62.){if(id<0)gl_FragDepth=1.;else dep(o+d*t);gl_FragColor=vec4(id<0?sky(d):far_(wall(o,o+d*t,n,id,d,t),t),1.);return;}dep(h);
 /* water */
 vec2 q=h.xz,e=vec2(.06,0.);float k=smoothstep(130.,10.,w);
 #define HW(v) (vn((v)*.55+uT*vec2(.35,.22))*.55+vn((v)*1.25-uT*vec2(.28,.5))*.26+vn((v)*3.1+uT*vec2(.7,-.4))*.07*k)
 float a=HW(q);float am=.036*mix(.55,1.,k);vec3 N=normalize(vec3((a-HW(q+e))/.06*am,1.,(a-HW(q+e.yx))/.06*am));
 float F=.02+.98*pow(1.-max(dot(-d,N),0.),5.);vec3 r=reflect(d,N);r.y=abs(r.y)+.01;vec4 pg_=page(h,r);vec3 R=mix(look(h+vec3(0.,.01,0.),r),pg_.rgb,pg_.a);
 vec3 f=refract(d,N,.75),m;int j;float u=hit(h,f,m,j),v=(FL-h.y)/f.y;vec3 g;if(j<0||v<u){u=v;m=vec3(0.,1.,0.);}g=h+f*u;
 vec2 ti=m.y>.5?g.xz:abs(m.x)>.5?g.zy:g.xy;vec2 gj=smoothstep(.44,.5,abs(fract(ti*1.1)-.5));vec3 c=vec3(.62,.86,.86)*(.84+.22*h21(floor(ti*1.1)))*(1.-.28*max(gj.x,gj.y)*smoothstep(70.,14.,w+u));
 float s=lit(vec3(g.x,W+.05,g.z)+vec3(SD.x,0.,SD.z)*2.5*(W-g.y)/6.);float ca=cau(g.xz*.62+g.y*.2);
 float dp=max(W-g.y,0.);c*=(SC*max(dot(m,SD),.12)*s*(.62+1.5*min(ca,2.6))+vec3(.14,.24,.30))*exp(-vec3(.235,.040,.030)*(u+dp*.7));
 c=mix(vec3(.004,.15,.21),c,exp(-u*.020));
 vec3 o_=mix(c,R,F)+SC*pow(max(dot(r,SD),0.),900.)*14.*lit(h+vec3(0.,.02,0.));float rim=min(min(h.x+17.,19.-h.x),h.z+62.);o_*=.72+.28*smoothstep(0.,.5,rim);gl_FragColor=vec4(far_(o_,w),1.);}`,{side:T.BackSide,depthFunc:T.AlwaysDepth}));yard.renderOrder=-1;yard.frustumCulled=false;yard.onBeforeRender=(_,__,c)=>yard.material.uniforms.pv.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);scene.add(yard);
/* date palms over the walls */
{const L=[[46,-20,15],[52,-46,17.5],[44,-74,16],[58,-92,19],[47,2,16.5],[64,-60,15],[-14,-134,17],[-34,-138,19.5],[60,-134,18],[-58,-128,17],[-27.5,-88,12.5],[27,-18,9.5],[26.6,-34,11.5],[27.2,-50,10.2],[-47,24,18],[46,28,17]],r=rng(4);scene.add(inst(PALM(),{p:[Float32Array.from(L.flatMap(a=>[a[0],-10.6,a[1]])),3],q:[Float32Array.from(L.flatMap(a=>[a[2],r()*7,r()])),3]},sm({},'uniform float uT;attribute vec3 p,q;varying vec3 w,n;varying vec2 u;void main(){float s=sin(q.y),o=cos(q.y);mat3 m=mat3(o,0.,-s,0.,1.,0.,s,0.,o);u=uv;vec3 b=position;float k=max(b.y-.5,0.);b.x+=sin(uT*1.1+p.x+b.y*3.)*.014*k+b.y*b.y*(q.z-.5)*.11;b.y+=sin(uT*1.7+p.z+b.x*9.)*.008*k;n=m*normal;w=p+m*b*q.x;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}','varying vec3 w,n;varying vec2 u;void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w),S=vec3(1.95,1.52,1.08),D=vec3(.60,.62,.505);if(dot(N,V)<0.)N=-N;vec3 c=u.x<-.5?vec3(.20,.13,.08)*(.6+.6*step(.5,fract(u.y*16.))):mix(vec3(.045,.10,.028),vec3(.20,.22,.055),u.y);float l=dot(N,D);vec3 o=c*(S*(max(l,0.)*1.1+(u.x<-.5?0.:max(-l,0.)*.8)+.08)+vec3(.16,.22,.30)*(.6+.4*N.y));gl_FragColor=vec4(mix(o,vec3(.30,.46,.62),1.-exp(-length(cameraPosition-w)*.0012)),1.);}',{side:T.DoubleSide}),L.length))}
/* we leave through the pool in the photo, so the way out looks exactly like the photo until it opens */
const RD=.2,PX=-.21,PY=3.7,ph_=TL('photo'),portal=new T.Mesh(new T.CircleGeometry(RD,48),sm({open:{value:0},m:ph_.m.material.uniforms.m},'varying vec2 u;void main(){u=vec2(position.x+('+(PX/9).toFixed(4)+')*9.+4.5,position.y)/vec2(9.,'+(775/K).toFixed(4)+')+vec2(0.,'+((PY-(9.75-(186+387.5)/K))/(775/K)+.5).toFixed(4)+');gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}','uniform sampler2D m;uniform float open;varying vec2 u;void main(){gl_FragColor=vec4(ui(texture2D(m,u).rgb)*(1.-open),1.-open);}',{blending:T.NoBlending}));portal.renderOrder=40;scene.add(portal);
const E=V(0,0,1);LV[3]={scene,portal,P:V(PX,PY,.01),N:V(0,0,1),up1:V(0,1,0),d1:()=>coverO(RD),bg:0x6fa6d0,paintUI,look:{bloom:.02,ex:1.08,vig:.34},openAt:[.62,.8],roll:.3,near:f=>f>.7?.03:1,far:700,lim:[1.05,.45,.55],
  over(q){const h=q.intersectObjects(TM)[0];hot_=h?h.object.userData.n:null;return h?(hot_==='book'?'daar':{cal:1,photo:1,all:1,heart:1,room:1}[hot_]?hot_:'x'):null},
  tap(q){const h=q.intersectObjects(TM)[0];if(!h)return;const n=h.object.userData.n,k=tiles.find(a=>a.n===n);k.kick=1;const say=a=>{for(const b of a)tiles.find(c=>c.n===b).fl=1;paintUI(lang,a)};
    if(n==='cal'){const c=(h.uv.x*925-30)/123.5|0,r=floor(((1-h.uv.y)*985-34-190)/124),d=r*7+(lang==='ar'?6-c:c)-4;if(r<0||d<1||d>31)return;if(!ST.b&&d>ST.a)ST.b=d;else{ST.a=d;ST.b=0}say(['cal','bar','dates','book_'])}else if(n==='photo'||n==='all'){vi=(vi+1)%VI.length;say(['photo'])}else if(n==='heart'){like^=1;say(['heart'])}},
  entry:{dir:V(0,0,1),d:20,look:V(),up:V(0,1,0)},rest:{dir:V(),d:30,look:V(),up:V(0,1,0)},
  zAt(f){return sst(0,REST*.95,f)},
  get(f){const e=this.zAt(f),z=1.3*e*1.12+.012;this.P.z=z;const p=ASP<.8;const dc=cover(Wd/2,Hd/2);const c=_e.set(0,0,dc+z*0).sub(_p.set(PX,PY,z));this.entry.d=c.length();this.entry.dir.copy(c).normalize();this.entry.look.set(0,0,0);
    const m=!p&&W<1200;this.rest.d=p?44:m?37:32.5;this.rest.dir.set(-.50*RTL,.055,.8).normalize();this.rest.look.set((p?1.6:m?-1.1:1.5)*RTL,p?-3.3:-.35,3)},
  upd(f,t,dt,act){const e=this.zAt(f)*(1+(act?ptr.x*.06:0));const s1=CALM?0:sst(.03,.13,f),s2=CALM?1:sst(.165,.285,f),lf=act?fx('lilas'):0;SW.value.set(act&&s2<1?lerp(-13,13,s1):-13,s2<1?lerp(-13,13,s2):13,lerp(-13.1,13,lf));
    if(e>.02!==!!GH){GH=e>.02?1:0;paintUI(lang,['base'])}
    if(vi&&f>.36){vi=0;paintUI(lang,['photo'])}
    for(const q of tiles){if(act){q.up=damp(q.up,shot.over&&hot_===q.n&&q.i?1:0,9,dt);q.kick=damp(q.kick,0,7,dt);q.fl=damp(q.fl,0,4,dt);q.m.material.uniforms.fl.value=q.fl}const z=q.k*e*1.12+q.i*.004+(q.i&&q.n!=='photo'?(q.up*.6-q.kick*.8)*e:0),s=q.pop?max(.001,sst(.12,.75,e)):1;q.m.scale.set(s,s,1);q.m.visible=s>.01;q.m.position.set(q.x,q.y,z);
      if(q.sh){const g={cal:1.5,dates:1.5,book:5.6,all:1.3,share:1.3,heart:1.3}[q.n]*e*1.12||0,dz=z-g;q.sh.visible=s>.01;q.sh.scale.set(s,s,1);q.sh.position.set(q.x+.18*dz*.3,q.y-.05-dz*.16,g+.012+q.i*.002);q.sh.material.uniforms.bl.value=.07+dz*.13;q.sh.material.uniforms.o.value=(.34-min(.2,dz*.03))*sst(.0,.1,e)}}
    RT.forEach((q,i)=>{const o=q.m,c=q.m.scale.x*(o.visible?1:0);RQ.value[i].set(o.position.x,o.position.y,q.w/2*c,q.h/2*c);RZ.value[i]=o.position.z});
    portal.visible=f>.3;portal.position.set(PX,PY,this.P.z=1.3*e*1.12+.004+.008)}};
const _e=V(),_p=V();let hot_=null;
LV[3].ready=Promise.all([img_(IM.daarEn),img_(IM.daarAr),img_(IM.villa1),img_(IM.villa2),img_(IM.villa3),document.fonts.load('700 53px "IBM Plex Sans Arabic"','850 ليلة'),document.fonts.load('400 31px "IBM Plex Sans Arabic"','night ليلة')]).then(([a,b,...v])=>{SH.en=a;SH.ar=b;VI.push(...v.slice(0,3));LV[3].photo=VI[0];paintUI(lang)}).catch(()=>{})}
