import{T as Me,r as z,R as Ft,a as Dt,M as De,P as Ce,o as Ct,j as Pt}from"./portfolio-B3ZWdX94.js";import"./folder-transition-CTnGRVEY.js";class Pe{constructor(i,{width:s=i.canvas.width,height:c=i.canvas.height,target:p=i.FRAMEBUFFER,color:P=1,depth:B=!0,stencil:L=!1,depthTexture:te=!1,wrapS:re=i.CLAMP_TO_EDGE,wrapT:ie=i.CLAMP_TO_EDGE,wrapR:oe=i.CLAMP_TO_EDGE,minFilter:j=i.LINEAR,magFilter:le=j,type:ue=i.UNSIGNED_BYTE,format:Y=i.RGBA,internalFormat:se=Y,unpackAlignment:ae,premultiplyAlpha:ne}={}){this.gl=i,this.width=s,this.height=c,this.depth=B,this.stencil=L,this.buffer=this.gl.createFramebuffer(),this.target=p,this.gl.renderer.bindFramebuffer(this),this.textures=[];const O=[];for(let S=0;S<P;S++)this.textures.push(new Me(i,{width:s,height:c,wrapS:re,wrapT:ie,wrapR:oe,minFilter:j,magFilter:le,type:ue,format:Y,internalFormat:se,unpackAlignment:ae,premultiplyAlpha:ne,flipY:!1,generateMipmaps:!1})),this.textures[S].update(),this.gl.framebufferTexture2D(this.target,this.gl.COLOR_ATTACHMENT0+S,this.gl.TEXTURE_2D,this.textures[S].texture,0),O.push(this.gl.COLOR_ATTACHMENT0+S);O.length>1&&this.gl.renderer.drawBuffers(O),this.texture=this.textures[0],te&&(this.gl.renderer.isWebgl2||this.gl.renderer.getExtension("WEBGL_depth_texture"))?(this.depthTexture=new Me(i,{width:s,height:c,minFilter:this.gl.NEAREST,magFilter:this.gl.NEAREST,format:this.stencil?this.gl.DEPTH_STENCIL:this.gl.DEPTH_COMPONENT,internalFormat:i.renderer.isWebgl2?this.stencil?this.gl.DEPTH24_STENCIL8:this.gl.DEPTH_COMPONENT16:this.gl.DEPTH_COMPONENT,type:this.stencil?this.gl.UNSIGNED_INT_24_8:this.gl.UNSIGNED_INT}),this.depthTexture.update(),this.gl.framebufferTexture2D(this.target,this.stencil?this.gl.DEPTH_STENCIL_ATTACHMENT:this.gl.DEPTH_ATTACHMENT,this.gl.TEXTURE_2D,this.depthTexture.texture,0)):(B&&!L&&(this.depthBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_COMPONENT16,s,c),this.gl.framebufferRenderbuffer(this.target,this.gl.DEPTH_ATTACHMENT,this.gl.RENDERBUFFER,this.depthBuffer)),L&&!B&&(this.stencilBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.stencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.STENCIL_INDEX8,s,c),this.gl.framebufferRenderbuffer(this.target,this.gl.STENCIL_ATTACHMENT,this.gl.RENDERBUFFER,this.stencilBuffer)),B&&L&&(this.depthStencilBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthStencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_STENCIL,s,c),this.gl.framebufferRenderbuffer(this.target,this.gl.DEPTH_STENCIL_ATTACHMENT,this.gl.RENDERBUFFER,this.depthStencilBuffer))),this.gl.renderer.bindFramebuffer({target:this.target})}setSize(i,s){if(!(this.width===i&&this.height===s)){this.width=i,this.height=s,this.gl.renderer.bindFramebuffer(this);for(let c=0;c<this.textures.length;c++)this.textures[c].width=i,this.textures[c].height=s,this.textures[c].needsUpdate=!0,this.textures[c].update(),this.gl.framebufferTexture2D(this.target,this.gl.COLOR_ATTACHMENT0+c,this.gl.TEXTURE_2D,this.textures[c].texture,0);this.depthTexture?(this.depthTexture.width=i,this.depthTexture.height=s,this.depthTexture.needsUpdate=!0,this.depthTexture.update(),this.gl.framebufferTexture2D(this.target,this.gl.DEPTH_ATTACHMENT,this.gl.TEXTURE_2D,this.depthTexture.texture,0)):(this.depthBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_COMPONENT16,i,s)),this.stencilBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.stencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.STENCIL_INDEX8,i,s)),this.depthStencilBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthStencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_STENCIL,i,s))),this.gl.renderer.bindFramebuffer({target:this.target})}}}const rt={swell:{scale:1.5,speed:.6,direction:250,chop:.55,stretch:0,glint:.7,contrast:1.25,perspective:.55,fog:.55},tide:{scale:1.3,speed:.5,direction:262,chop:.2,stretch:.12,glint:.45,contrast:1.1,perspective:.5,fog:.4},storm:{scale:.55,speed:1.6,direction:236,chop:1,stretch:.3,glint:1.3,contrast:1.8,perspective:.8,fog:.35},signal:{scale:.85,speed:1.2,direction:180,chop:.6,stretch:.85,glint:.25,contrast:1.2,perspective:0,fog:0}},ee=96,Nt=16,Ne=6900,it=3,_t=45e5,d=(M,i,s)=>Math.min(Math.max(M,i),s),_e=(M,i)=>{try{const s=document.createElement("canvas").getContext("2d");if(!s)return i;s.fillStyle="#000000",s.fillStyle=M;const c=s.fillStyle;if(c.startsWith("#")){const P=parseInt(c.slice(1),16);return[(P>>16&255)/255,(P>>8&255)/255,(P&255)/255,1]}const p=c.match(/[\d.]+/g);return!p||p.length<3?i:[Number(p[0])/255,Number(p[1])/255,Number(p[2])/255,p[3]?Number(p[3]):1]}catch{return i}},ot=`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,Mt=`#version 300 es
in vec2 position;
uniform vec2 uTexel;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
void main() {
  vUv = position * 0.5 + 0.5;
  vL = vUv - vec2(uTexel.x, 0.0);
  vR = vUv + vec2(uTexel.x, 0.0);
  vT = vUv + vec2(0.0, uTexel.y);
  vB = vUv - vec2(0.0, uTexel.y);
  gl_Position = vec4(position, 0.0, 1.0);
}
`,C=`#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 fragColor;
`,Bt=`${C}
uniform sampler2D uTarget;
uniform float uAspect;
uniform vec2 uPoint;
uniform vec3 uValue;
uniform float uRadius;
void main() {
  vec2 offset = vUv - uPoint;
  offset.x *= uAspect;
  float falloff = exp(-dot(offset, offset) / uRadius);
  fragColor = vec4(texture(uTarget, vUv).xyz + uValue * falloff, 1.0);
}
`,Lt=`${C}
uniform sampler2D uVelocity;
void main() {
  float left = texture(uVelocity, vL).y;
  float right = texture(uVelocity, vR).y;
  float top = texture(uVelocity, vT).x;
  float bottom = texture(uVelocity, vB).x;
  fragColor = vec4(0.5 * (right - left - top + bottom), 0.0, 0.0, 1.0);
}
`,Ut=`${C}
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float uSwirl;
uniform float uDt;
void main() {
  float left = texture(uCurl, vL).x;
  float right = texture(uCurl, vR).x;
  float top = texture(uCurl, vT).x;
  float bottom = texture(uCurl, vB).x;
  float middle = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(top) - abs(bottom), abs(right) - abs(left));
  force = force / (length(force) + 0.0001) * uSwirl * middle;
  force.y = -force.y;
  vec2 velocity = texture(uVelocity, vUv).xy + force * uDt;
  fragColor = vec4(clamp(velocity, -1000.0, 1000.0), 0.0, 1.0);
}
`,At=`${C}
uniform sampler2D uVelocity;
void main() {
  vec2 middle = texture(uVelocity, vUv).xy;
  float left = vL.x < 0.0 ? -middle.x : texture(uVelocity, vL).x;
  float right = vR.x > 1.0 ? -middle.x : texture(uVelocity, vR).x;
  float top = vT.y > 1.0 ? -middle.y : texture(uVelocity, vT).y;
  float bottom = vB.y < 0.0 ? -middle.y : texture(uVelocity, vB).y;
  fragColor = vec4(0.5 * (right - left + top - bottom), 0.0, 0.0, 1.0);
}
`,It=`${C}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float left = texture(uPressure, vL).x;
  float right = texture(uPressure, vR).x;
  float top = texture(uPressure, vT).x;
  float bottom = texture(uPressure, vB).x;
  float divergence = texture(uDivergence, vUv).x;
  fragColor = vec4((left + right + top + bottom - divergence) * 0.25, 0.0, 0.0, 1.0);
}
`,Vt=`${C}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float left = texture(uPressure, vL).x;
  float right = texture(uPressure, vR).x;
  float top = texture(uPressure, vT).x;
  float bottom = texture(uPressure, vB).x;
  vec2 velocity = texture(uVelocity, vUv).xy - vec2(right - left, top - bottom);
  fragColor = vec4(velocity, 0.0, 1.0);
}
`,kt=`${C}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uDt;
uniform float uFade;
void main() {
  vec2 from = vUv - uDt * texture(uVelocity, vUv).xy * uTexel;
  fragColor = texture(uSource, from) / (1.0 + uFade * uDt);
}
`,Ht=`${C}
uniform sampler2D uSource;
uniform float uValue;
void main() {
  fragColor = texture(uSource, vUv) * uValue;
}
`,Gt=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec4 uGrid;
uniform vec2 uOrigin;
uniform vec2 uSlat;
uniform float uTime;
uniform float uScale;
uniform float uDirection;
uniform float uChop;
uniform float uStretch;
uniform float uGlint;
uniform float uContrast;
uniform float uPerspective;
uniform float uFog;
uniform float uIntro;
uniform sampler2D tVelocity;
uniform sampler2D tInk;
uniform vec2 uFluidTexel;
uniform float uFluid;
uniform float uInk;
uniform float uLean;
out vec4 fragColor;

const float TURN[4] = float[4](0.0, -0.95, 0.78, 1.62);
const float LENGTH[4] = float[4](2.6, 1.7, 1.12, 0.76);
const float HEIGHT[4] = float[4](1.0, 0.75, 0.5, 0.3);
const float SHIFT[4] = float[4](0.0, 2.3, 4.1, 1.1);

void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  float row = uGrid.y - 1.0 - cell.y;
  vec2 center = uOrigin + vec2(cell.x, row) * uGrid.zw + uSlat * 0.5;
  float v = clamp(center.y / uSize.y, 0.0, 1.0);

  vec2 flow = vec2(0.0);
  float ink = 0.0;
  if (uFluid > 0.5) {
    vec2 fluidUv = clamp(vec2(center.x / uSize.x, 1.0 - center.y / uSize.y), 0.0, 1.0);
    flow = texture(tVelocity, fluidUv).xy * uFluidTexel * uSize;
    ink = texture(tInk, fluidUv).x;
  }

  float horizon = mix(8.0, 0.5, uPerspective);
  float depth = (1.0 + horizon) / (v + horizon);
  vec2 world = vec2((center.x - uSize.x * 0.5) / uSize.y * depth, (depth - 1.0) * horizon * 2.2);
  world -= flow * 0.00018 * depth;
  world /= max(uScale, 0.05);

  float meander = 0.55 * sin(dot(world, vec2(0.23, 0.41)) * 0.9 + uTime * 0.13)
    + 0.3 * sin(dot(world, vec2(-0.37, 0.19)) * 1.4 - uTime * 0.09);

  float steep = uChop * 0.45;
  float height = 0.0;
  float total = 0.0;
  for (int i = 0; i < 4; i++) {
    float angle = uDirection + TURN[i];
    vec2 heading = vec2(cos(angle), sin(angle));
    float k = 6.2831853 / LENGTH[i];
    float omega = sqrt(9.81 * k) * 0.35;
    float theta = k * dot(world, heading) - omega * uTime + SHIFT[i] + meander * (0.6 + 0.3 * float(i));
    height += HEIGHT[i] * (cos(theta) + steep * cos(2.0 * theta));
    total += HEIGHT[i] * (1.0 + steep);
  }
  float level = clamp(0.5 + 0.5 * height / (total * 0.85), 0.0, 1.0);
  float crest = smoothstep(0.6, 1.0, level);
  float glint = crest * crest * uGlint;

  float haze = mix(1.0, 1.0 - uFog, pow(1.0 - v, 1.4));
  float light = (pow(level, uContrast) + glint * 0.8) * haze;
  float glow = 1.0 - exp(-max(ink, 0.0) * uInk * 1.6);
  light = 1.0 - (1.0 - clamp(light, 0.0, 1.0)) * (1.0 - glow);

  float front = uIntro * 1.35;
  float reveal = 1.0 - smoothstep(front - 0.35, front, v);
  float sweep = exp(-pow((v - front + 0.22) / 0.07, 2.0)) * (1.0 - uIntro);
  light = (light + sweep * 0.8) * reveal;
  light = max(light, 0.045 * reveal);
  float span = mix(1.0 - uStretch, 1.0, level) + glow * 0.3;
  span = clamp(span, 0.08, 1.0) * mix(0.1, 1.0, reveal);
  float tint = clamp(max(glint * 1.4, glow * 0.9) + sweep, 0.0, 1.0);
  float lean = clamp(flow.x / 1400.0, -1.0, 1.0) * uLean * reveal;

  fragColor = vec4(clamp(light, 0.0, 1.0), span, tint, 0.5 + 0.5 * lean);
}
`,zt=`#version 300 es
precision highp float;
uniform sampler2D tField;
uniform vec2 uSize;
uniform float uDpr;
uniform vec4 uGrid;
uniform vec2 uOrigin;
uniform vec2 uSlat;
uniform float uRound;
uniform float uTilt;
uniform vec3 uColor;
uniform vec3 uGlintColor;
uniform vec4 uBackground;
out vec4 fragColor;

float pill(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 local = p - uOrigin;
  vec2 cell = floor(local / uGrid.zw);
  vec4 background = vec4(uBackground.rgb * uBackground.a, uBackground.a);
  vec4 slat = vec4(0.0);
  int reach = uTilt > 0.0 ? 1 : 0;
  for (int dx = -1; dx <= 1; dx++) {
    if (abs(dx) > reach) continue;
    vec2 neighbour = cell + vec2(float(dx), 0.0);
    if (neighbour.x < 0.0 || neighbour.y < 0.0 || neighbour.x >= uGrid.x || neighbour.y >= uGrid.y) continue;
    vec4 field = texelFetch(tField, ivec2(int(neighbour.x), int(uGrid.y - 1.0 - neighbour.y)), 0);
    vec2 offset = local - neighbour * uGrid.zw - uSlat * 0.5;
    float angle = (field.a - 0.5) * 2.0 * uTilt;
    float c = cos(angle);
    float s = sin(angle);
    vec2 turned = vec2(c * offset.x + s * offset.y, c * offset.y - s * offset.x);
    vec2 halfSize = vec2(uSlat.x * 0.5, uSlat.y * 0.5 * field.g);
    float radius = uRound * min(halfSize.x, halfSize.y);
    float alpha = clamp(0.5 - pill(turned, halfSize, radius) * uDpr, 0.0, 1.0) * field.r;
    if (alpha > slat.a) slat = vec4(mix(uColor, uGlintColor, field.b) * alpha, alpha);
  }
  fragColor = slat + background * (1.0 - slat.a);
}
`,Xt=({preset:M="swell",color:i="#A855F7",glintColor:s="#ffffff",backgroundColor:c="#000000",slatWidth:p=10,slatHeight:P=25,gap:B=3,roundness:L=.75,scale:te,speed:re,direction:ie,chop:oe,stretch:j,glint:le,contrast:ue,perspective:Y,fog:se,interactive:ae=!0,cursorStrength:ne=1,cursorSize:O=40,swirl:S=0,trail:lt=1.4,lean:ut=0,intro:st=!0,introDuration:at=1.5,paused:nt=!1,className:ct="",style:ft})=>{const Be=z.useRef(null),W=z.useRef(null),ce=z.useRef(null),vt=rt[M]||rt.swell,w=(g,T)=>g??vt[T],dt=z.useMemo(()=>({color:_e(i,[.66,.33,.97,1]),glintColor:_e(s,[1,1,1,1]),backgroundColor:_e(c,[0,0,0,1])}),[i,s,c]);return z.useEffect(()=>{W.current={...dt,slatWidth:p,slatHeight:P,gap:B,roundness:L,scale:w(te,"scale"),speed:w(re,"speed"),direction:w(ie,"direction"),chop:w(oe,"chop"),stretch:w(j,"stretch"),glint:w(le,"glint"),contrast:w(ue,"contrast"),perspective:w(Y,"perspective"),fog:w(se,"fog"),interactive:ae,cursorStrength:ne,cursorSize:O,swirl:S,trail:lt,lean:ut,intro:st,introDuration:at,paused:nt},ce.current?.()}),z.useEffect(()=>{const g=Be.current;if(!g)return;const T=new Ft({alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1}),o=T.gl;if(!T.isWebgl2){o.getExtension("WEBGL_lose_context")?.loseContext();return}o.clearColor(0,0,0,0);const b=o.canvas;b.style.display="block",b.style.width="100%",b.style.height="100%",b.setAttribute("aria-hidden","true"),g.appendChild(b);const fe=new Dt(o),v=new Me(o),ht=!!(o.getExtension("EXT_color_buffer_float")||o.getExtension("EXT_color_buffer_half_float")),U=e=>{o.deleteFramebuffer(e.buffer),o.deleteTexture(e.texture.texture)};let F=new Pe(o,{width:1,height:1,depth:!1,minFilter:o.NEAREST,magFilter:o.NEAREST});const f={uSize:{value:[1,1]},uGrid:{value:[1,1,1,1]},uOrigin:{value:[0,0]},uSlat:{value:[1,1]},uTime:{value:0},uScale:{value:1},uDirection:{value:0},uChop:{value:.5},uStretch:{value:.3},uGlint:{value:1},uContrast:{value:1},uPerspective:{value:.7},uFog:{value:.5},uIntro:{value:0},tVelocity:{value:v},tInk:{value:v},uFluidTexel:{value:[1,1]},uFluid:{value:0},uInk:{value:1},uLean:{value:.5}},gt=new De(o,{geometry:fe,program:new Ce(o,{vertex:ot,fragment:Gt,uniforms:f,depthTest:!1,depthWrite:!1})}),m={tField:{value:F.texture},uSize:{value:[1,1]},uDpr:{value:1},uGrid:{value:[1,1,1,1]},uOrigin:{value:[0,0]},uSlat:{value:[1,1]},uRound:{value:1},uTilt:{value:0},uColor:{value:[1,1,1]},uGlintColor:{value:[1,1,1]},uBackground:{value:[0,0,0,1]}},mt=new De(o,{geometry:fe,program:new Ce(o,{vertex:ot,fragment:zt,uniforms:m,depthTest:!1,depthWrite:!1})}),ve={value:[1,1]},D=(e,t)=>new De(o,{geometry:fe,program:new Ce(o,{vertex:Mt,fragment:e,uniforms:{uTexel:ve,...t},depthTest:!1,depthWrite:!1})}),Le=D(Bt,{uTarget:{value:v},uAspect:{value:1},uPoint:{value:[0,0]},uValue:{value:[0,0,0]},uRadius:{value:.01}}),Ue=D(Lt,{uVelocity:{value:v}}),Ae=D(Ut,{uVelocity:{value:v},uCurl:{value:v},uSwirl:{value:20},uDt:{value:.016}}),Ie=D(At,{uVelocity:{value:v}}),de=D(It,{uPressure:{value:v},uDivergence:{value:v}}),he=D(Vt,{uPressure:{value:v},uVelocity:{value:v}}),ge=D(kt,{uVelocity:{value:v},uSource:{value:v},uDt:{value:.016},uFade:{value:1}}),A=D(Ht,{uSource:{value:v},uValue:{value:0}}),X=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;let y=1,x=1,N=0,me=performance.now(),Ve=0,Q=0,I=!0,q=!1,pe=!0,l=null,xe=0,J=!1,ke=0;const _=[],E={x:0,y:0,tracked:!1},R=(e,t)=>T.render({scene:e,target:t,clear:!1}),Z=(e,t)=>new Pe(o,{width:e,height:t,depth:!1,type:o.HALF_FLOAT,format:o.RGBA,internalFormat:o.RGBA16F,minFilter:o.LINEAR,magFilter:o.LINEAR}),Ee=(e,t)=>({read:Z(e,t),write:Z(e,t),swap(){const r=this.read;this.read=this.write,this.write=r}}),He=()=>{l&&([l.velocity,l.ink,l.pressure].forEach(e=>{U(e.read),U(e.write)}),U(l.divergence),U(l.curl),l=null)},pt=()=>{if(!ht)return;const e=y/x,t=Math.max(8,Math.round(e>=1?ee*e:ee)),r=Math.max(8,Math.round(e>=1?ee:ee/e));l&&l.width===t&&l.height===r||(He(),l={width:t,height:r,velocity:Ee(t,r),ink:Ee(t,r),pressure:Ee(t,r),divergence:Z(t,r),curl:Z(t,r)},ve.value=[1/t,1/r])};let Te=!1;const xt=()=>{y=Math.max(1,g.clientWidth),x=Math.max(1,g.clientHeight),T.dpr=Math.min(window.devicePixelRatio||1,2,Math.sqrt(_t/(y*x))),T.setSize(y,x),pt()},Ge=()=>{Te=!0,V()},Et=e=>{const t=d(e.slatWidth,1,64),r=d(e.slatHeight,2,240),a=d(e.gap,0,64),u=t+a,n=r+a,h=Math.min(2048,Math.ceil((y+a)/u)+1),k=Math.min(2048,Math.ceil((x+a)/n)+1),H=(y-(h*u-a))/2,Re=(x-(k*n-a))/2;(F.width!==h||F.height!==k)&&(U(F),F=new Pe(o,{width:h,height:k,depth:!1,minFilter:o.NEAREST,magFilter:o.NEAREST}),m.tField.value=F.texture);const G=Math.min(.42,Math.asin(d((u*1.5-t*.5)/(r*.5),0,1)));return{slatW:t,slatH:r,tilt:G,grid:[h,k,u,n],origin:[H,Re]}},$=(e,t,r,a)=>{const u=Le.program.uniforms;u.uTarget.value=e.read.texture,u.uAspect.value=y/x,u.uPoint.value=t,u.uValue.value=r,u.uRadius.value=a,R(Le,e.write),e.swap()},Tt=(e,t,r)=>{if(r.swirl>0){Ue.program.uniforms.uVelocity.value=e.velocity.read.texture,R(Ue,e.curl);const n=Ae.program.uniforms;n.uVelocity.value=e.velocity.read.texture,n.uCurl.value=e.curl.texture,n.uSwirl.value=d(r.swirl,0,2)*40,n.uDt.value=t,R(Ae,e.velocity.write),e.velocity.swap()}Ie.program.uniforms.uVelocity.value=e.velocity.read.texture,R(Ie,e.divergence),A.program.uniforms.uSource.value=e.pressure.read.texture,A.program.uniforms.uValue.value=.8,R(A,e.pressure.write),e.pressure.swap(),de.program.uniforms.uDivergence.value=e.divergence.texture;for(let n=0;n<Nt;n++)de.program.uniforms.uPressure.value=e.pressure.read.texture,R(de,e.pressure.write),e.pressure.swap();he.program.uniforms.uPressure.value=e.pressure.read.texture,he.program.uniforms.uVelocity.value=e.velocity.read.texture,R(he,e.velocity.write),e.velocity.swap();const a=1/d(r.trail,.1,10),u=ge.program.uniforms;u.uDt.value=t,u.uVelocity.value=e.velocity.read.texture,u.uSource.value=e.velocity.read.texture,u.uFade.value=a*1.4,R(ge,e.velocity.write),e.velocity.swap(),u.uVelocity.value=e.velocity.read.texture,u.uSource.value=e.ink.read.texture,u.uFade.value=a,R(ge,e.ink.write),e.ink.swap()},yt=e=>{A.program.uniforms.uValue.value=0,[e.velocity,e.ink,e.pressure].forEach(t=>{A.program.uniforms.uSource.value=t.read.texture,R(A,t.write),t.swap()})},ze=e=>{if(N=0,q||(Te&&(Te=!1,xt()),!pe))return;const t=W.current,r=Math.min(.05,Math.max(0,(e-me)/1e3));if(me=e,!t)return;!t.paused&&!X&&(Ve+=r*t.speed),Q=t.intro&&!X?Q+r/Math.max(.2,t.introDuration):1;const a=Math.min(Q,1),u=a<.5?4*a*a*a:1-Math.pow(-2*a+2,3)/2;if(l&&_.length){const H=Math.pow(d(t.cursorSize,4,600)/x,2)*.35,Re=y/x;for(const[G,K,wt,St,Je]of _){if(Je===null){$(l.velocity,[G,K],[wt*Ne,St*Ne,0],H),$(l.ink,[G,K],[.13,0,0],H);continue}const we=H*.55,Ze=Math.sqrt(we*.5)*1.9,Ke=Ne*.08;for(let Se=0;Se<it;Se++){const et=Je+Se/it*Math.PI*2,be=Math.cos(et),Fe=Math.sin(et),tt=[G+be*Ze/Re,K+Fe*Ze],bt=[(be-Fe)*Math.SQRT1_2*Ke,(Fe+be)*Math.SQRT1_2*Ke,0];$(l.velocity,tt,bt,we),$(l.ink,tt,[.75,0,0],we)}$(l.ink,[G,K],[.45,0,0],H)}_.length=0,J=!0}const n=l!==null&&e<xe;l&&(n?Tt(l,Math.min(Math.max(r,1/240),1/30),t):J&&(yt(l),J=!1));const h=Et(t);f.uSize.value=[y,x],f.uGrid.value=h.grid,f.uOrigin.value=h.origin,f.uSlat.value=[h.slatW,h.slatH],f.uTime.value=Ve,f.uScale.value=t.scale,f.uDirection.value=t.direction*Math.PI/180,f.uChop.value=d(t.chop,0,1.5),f.uStretch.value=d(t.stretch,0,.95),f.uGlint.value=Math.max(0,t.glint),f.uContrast.value=d(t.contrast,.2,4),f.uPerspective.value=d(t.perspective,0,1),f.uFog.value=d(t.fog,0,1),f.uIntro.value=u,f.uFluid.value=n?1:0,f.tVelocity.value=l?l.velocity.read.texture:v,f.tInk.value=l?l.ink.read.texture:v,f.uFluidTexel.value=ve.value,f.uInk.value=d(t.cursorStrength,0,3),f.uLean.value=d(t.lean,0,1),T.render({scene:gt,target:F}),m.uSize.value=[y,x],m.uDpr.value=T.dpr,m.uGrid.value=h.grid,m.uOrigin.value=h.origin,m.uSlat.value=[h.slatW,h.slatH],m.uRound.value=d(t.roundness,0,1),m.uTilt.value=n&&t.lean>0?h.tilt:0,m.uColor.value=t.color.slice(0,3),m.uGlintColor.value=t.glintColor.slice(0,3),m.uBackground.value=t.backgroundColor,T.render({scene:mt});const k=!t.paused&&!X&&t.speed!==0||Q<1;I&&(k||n||J)&&(N=requestAnimationFrame(ze))},V=()=>{q||N||!I||!pe||(me=performance.now(),N=requestAnimationFrame(ze))},Oe=e=>{const t=g.getBoundingClientRect(),r=e.clientX-t.left,a=e.clientY-t.top,u=Math.max(1,t.width),n=Math.max(1,t.height);return{x:r,y:a,u:r/u,v:1-a/n,h:n,inside:r>=0&&a>=0&&r<=u&&a<=n}},We=(e,t,r,a,u)=>{_.length>32&&_.shift(),_.push([e,t,r,a,u]);const n=W.current;xe=performance.now()+Math.max(1.5,(n?n.trail:1.4)*5)*1e3,V()},Xe=e=>{if(q||!I)return;const t=W.current,r=Oe(e);if(!l||!t||!t.interactive||X||!r.inside){E.tracked=!1;return}E.tracked&&(r.x!==E.x||r.y!==E.y)&&We(r.u,r.v,(r.x-E.x)/r.h,(E.y-r.y)/r.h,null),E.x=r.x,E.y=r.y,E.tracked=!0},qe=e=>{if(q||!I)return;const t=W.current,r=Oe(e);!l||!t||!t.interactive||X||!r.inside||(ke+=2.39996,We(r.u,r.v,0,0,ke))},ye=()=>{E.tracked=!1},$e=e=>{e.relatedTarget||ye()},je=()=>{document.hidden||V()};window.addEventListener("pointermove",Xe,{passive:!0}),window.addEventListener("pointerdown",qe,{passive:!0}),window.addEventListener("pointerout",$e,{passive:!0}),window.addEventListener("blur",ye),document.addEventListener("visibilitychange",je);const Ye=new ResizeObserver(Ge);Ye.observe(g);const Qe=new IntersectionObserver(([e])=>{I=e.isIntersecting,V()});Qe.observe(g);const Rt=Ct(g,e=>{if(q=e,!e)return V();cancelAnimationFrame(N),N=0,_.length=0,xe=0,E.tracked=!1});return ce.current=V,Ge(),()=>{pe=!1,Rt(),I=!1,cancelAnimationFrame(N),Ye.disconnect(),Qe.disconnect(),window.removeEventListener("pointermove",Xe),window.removeEventListener("pointerdown",qe),window.removeEventListener("pointerout",$e),window.removeEventListener("blur",ye),document.removeEventListener("visibilitychange",je),ce.current=null,He(),U(F),o.getExtension("WEBGL_lose_context")?.loseContext(),b.parentNode&&b.parentNode.removeChild(b)}},[]),Pt.jsx("div",{ref:Be,className:`micro-slats ${ct}`.trim(),style:ft})};export{Xt as default};
