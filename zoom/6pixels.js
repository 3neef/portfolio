/* ================= 10^-4 m. The glass itself. Each cell is one red, green and blue lamp ================= */
{const scene=new T.Scene(),GX=256,GY=160;const heat=new Float32Array(GX*GY),hb=new Uint8Array(GX*GY),ht=new T.DataTexture(hb,GX,GY,T.RedFormat);ht.magFilter=ht.minFilter=T.LinearFilter;ht.needsUpdate=true;
const vv={value:0},ph={value:null},rg={value:V(0,0,-99)};
const CX=8,CY=-3,P=V(CX+5/6,CY+.5,.006);
const scrn=new T.Mesh(new T.PlaneGeometry(1400,1400),sm({ph,rg,vv,ht:{value:ht}},'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',`uniform sampler2D ph,ht;uniform float vv;uniform vec3 rg;varying vec3 w;
vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}
vec3 img(vec2 id){
 /* the pool photo we came in through, one cell for each pixel */
 vec2 uv_=(id-vec2(${CX}.,${CY}.))/vec2(214.,164.5)+vec2(.4767,.368)+vec2(sin(id.y*.35+uT*1.1),cos(id.x*.28+uT*.9))*.0016;vec3 g=lin(textureLod(ph,1.-abs(1.-mod(uv_,2.)),1.).rgb);
 /* once we have arrived a sweep pushes every colour to the edge of what the glass can show */
 {float l=dot(g,vec3(.3,.55,.15)),e=smoothstep(0.,1.,vv*2.2-length(id-vec2(8.,-3.))*.008);vec3 v=max(mix(vec3(l),g,2.9),0.);v=pow(v,vec3(1.35))*1.25;g=mix(g*g*.8+g*1.2,v*(.55+.8*vn(id*.075+vec2(uT*.35,uT*.2))),e);}
 float t=texture2D(ht,(id+.5)/vec2(${GX}.,${GY}.)+.5).r;g=mix(g,hue(fract(id.x*.006+uT*.05+t*.35))*1.5,smoothstep(.02,.5,t));
 {float a=uT-rg.z,d=length(id-rg.xy);float w=exp(-pow((d-a*42.)/6.,2.))*exp(-a*.7)+.6*exp(-pow((d-a*42.+17.)/5.,2.))*exp(-a*.9);g=mix(g,hue(fract(d*.008+uT*.05))*1.7,clamp(w,0.,1.));}
 if(all(equal(id,vec2(${CX}.,${CY}.))))g=vec3(.05,.12,1.25);return g;}
void main(){vec2 p=w.xy,id=floor(p),f=fract(p);vec3 v=normalize(cameraPosition-w);float d=length(cameraPosition-w);vec3 c=img(id);
 float px=max(fwidth(p.x),fwidth(p.y));float lod=smoothstep(.20,.55,px);
 float fd=length(cameraPosition-vec3(${CX}.8,${CY}.5,0.));float bl=min(.5,abs(d-fd)/fd*.10)+px*.7;
 float si=min(floor(f.x*3.),2.);vec2 q=vec2(f.x*3.-si-.5,f.y-.5)*vec2(1./3.,1.);vec2 b=abs(q)-vec2(.112,.395)+.085;float sd=length(max(b,0.))+min(max(b.x,b.y),0.)-.085;
 float on=smoothstep(bl*.5+.004,-bl*.5-.012,sd);vec3 ch=si<.5?vec3(1,0,0):si<1.5?vec3(0,1,0):vec3(0,0,1);float lv=dot(c,ch);
 vec3 lamp=ch*lv+vec3(.12,.16,.22)*ch.brg*lv*.35+vec3(1.)*pow(lv,3.)*.03;float core=smoothstep(.03,-.10,sd);
 vec3 s=lamp*on*(.75+core*1.25);s+=lamp*exp(-max(sd,0.)*15.)*.30;
 /* the lens over each lamp */
 vec2 nq=q/vec2(.112,.395);vec3 n=normalize(vec3(nq*vec2(.75,.35)*on,1.));vec3 r=reflect(-v,n);s+=vec3(.55,.6,.75)*pow(max(dot(r,normalize(vec3(-.45,.75,.62))),0.),26.)*on*.20;s+=vec3(.012,.013,.018)*(1.-on)*(.6+.8*step(.47,abs(f.y-.5)));
 vec3 avg=c*.8;vec3 o=mix(s,avg,lod);o*=smoothstep(190.,110.,length(p-vec2(0.,10.)));gl_FragColor=vec4(o,1.);}`));scene.add(scrn);
const portal=new T.Mesh(flat(.224,.79,.085),portalMat('#0a28ff'));portal.position.copy(P);portal.material.uniforms.col.value.setRGB(.12,.34,3.2);scene.add(portal);
const ray=new T.Raycaster(),pl=new T.Plane(V(0,0,1),0),hit=V(),last=V();let acc=0;
LV[4]={scene,portal,P,N:V(0,0,1),up1:V(0,1,0),d1:()=>cover(.112,.395),bg:0,dof:[1.2,.98],look:{bloom:.2,ex:1.1,vig:.5},openAt:[.8,.93],roll:.5,near:f=>f>.6?.02:1,far:900,
  setName(l){if(!ph.value&&LV[3].photo){const t=ph.value=new T.Texture(LV[3].photo);t.colorSpace=T.NoColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true}},lim:[.7,.35,.35],over:q=>q.ray.intersectPlane(pl,hit)?1:null,tap(q){if(q.ray.intersectPlane(pl,hit))rg.value.set(hit.x,hit.y,U.T.value)},
  entry:{dir:V(0,0,1),d:15,look:P.clone(),up:V(0,1,0)},rest:{dir:V(),d:100,look:V(),up:V(0,1,0)},
  fit(){const p=ASP<.8;this.rest.d=p?40:29;this.rest.dir.set(.38*RTL,-.78,.52).normalize();this.rest.look.set(p?9:10,p?3:4.5,0)},
  upd(f,t,dt,act){if(act)vv.value=sst(.10,.34,f);if(act&&f>.08&&f<.75){ray.setFromCamera({x:ptr.x,y:ptr.y},cam);if(ray.ray.intersectPlane(pl,hit)){const n=ceil(min(40,hit.distanceTo(last)/2))+1,r=min(9,this.dist*.045);for(let k=0;k<n&&ptr.moved;k++){const x=lerp(last.x,hit.x,k/n)+GX/2,y=lerp(last.y,hit.y,k/n)+GY/2;for(let j=floor(y-r);j<=y+r;j++)for(let i=floor(x-r);i<=x+r;i++)if(i>=0&&j>=0&&i<GX&&j<GY){const q=1-hypot(i-x,j-y)/r;if(q>0)heat[j*GX+i]=min(1,max(heat[j*GX+i],q*1.6))}}last.copy(hit)}}
    acc+=dt;if(act&&acc>.03){const k=exp(-acc*.75);acc=0;for(let i=0;i<heat.length;i++){heat[i]*=k;hb[i]=heat[i]*255}ht.needsUpdate=true}}}}
