(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e=(e,t,n)=>Math.min(n,Math.max(t,e)),t=`"Spline Sans Mono Variable", ui-monospace, monospace`,n=[1,.38,.533,.988,.596,.404,1,.847,.4],r=[`uText`,`uGlyphs`,`uSize`,`uCell`,`uGlyphCount`,`uTextAspect`,`uPlaneHeight`,`uTilt`,`uTime`,`uWaves`,`uWaveSpeed`,`uChroma`,`uBlocks`,`uColors`,`uRipples`,`uIntro`,`uWarp`];function i(e,i,a,o){let s=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!s)throw Error(`WebGL 2 is unavailable`);let c=function(e){let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,`#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`],[e.FRAGMENT_SHADER,`#version 300 es
precision highp float;
// Adapted from ASCII Text, with the entrance of Warp Text, by React Bits (reactbits.dev). Licence: LICENSE.md in this folder.
#define RIPPLES 4
#define WARP 0.4
uniform sampler2D uText;
uniform sampler2D uGlyphs;
uniform vec2 uSize;
uniform vec2 uCell;
uniform float uGlyphCount;
uniform float uTextAspect;
uniform float uPlaneHeight;
uniform vec2 uTilt;
uniform float uTime;
uniform float uWaves;
uniform float uWaveSpeed;
uniform float uChroma;
uniform float uBlocks;
uniform vec3 uColors[3];
uniform vec4 uRipples[RIPPLES];
uniform float uIntro;
uniform float uWarp; // 1 when the page opens, easing to 0
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p *= 2.02;
    amplitude *= 0.5;
  }
  return value;
}

// How far the entrance bends the name at this spot, as a share of the screen.
vec2 bend(vec2 pixel) {
  if (uWarp <= 0.0) return vec2(0.0);
  vec2 p = pixel / uSize * 1.7;
  vec2 drift = vec2(0.055, -0.045) * uTime * 0.55;
  return (vec2(fbm(p * 3.1 + drift), fbm((p + 19.17) * 3.4 - drift.yx)) - 0.47) * WARP * uWarp;
}

vec4 scene(vec2 pixel) {
  vec2 ndc = vec2(pixel.x / uSize.x * 2.0 - 1.0, 1.0 - pixel.y / uSize.y * 2.0);
  float tanHalf = 0.41421356;
  vec3 dir = normalize(vec3(ndc.x * tanHalf * uSize.x / uSize.y, ndc.y * tanHalf, -1.0));
  vec3 origin = vec3(0.0, 0.0, 30.0);
  float cx = cos(uTilt.x);
  float sx = sin(uTilt.x);
  float cy = cos(uTilt.y);
  float sy = sin(uTilt.y);
  mat3 rotation = mat3(1.0, 0.0, 0.0, 0.0, cx, sx, 0.0, -sx, cx) * mat3(cy, 0.0, -sy, 0.0, 1.0, 0.0, sy, 0.0, cy);
  vec3 normal = rotation * vec3(0.0, 0.0, 1.0);
  float facing = dot(dir, normal);
  if (abs(facing) < 0.0001) return vec4(0.0);
  vec3 hit = origin + dir * (-dot(origin, normal) / facing);
  vec3 local = transpose(rotation) * hit;
  float planeHeight = 24.8528 * uPlaneHeight;
  float planeWidth = planeHeight * uTextAspect;
  float wave = 5.0 * sin(uTime * uWaveSpeed);
  local.x -= sin(wave + local.y) * 0.5 * uWaves;
  local.y -= cos(wave) * 0.15 * uWaves;
  local.xy /= 1.0 + sin(wave + local.x) * uWaves / 30.0;
  vec2 warp = bend(pixel);
  local.xy += warp * 24.8528 * vec2(uSize.x / uSize.y, 1.0);
  vec2 uv = vec2(local.x / planeWidth + 0.5, 0.5 - local.y / planeHeight);
  float t = sin(uTime);
  vec2 split = warp * 0.25; // the bend pulls the colours apart too
  float red = texture(uText, uv + split + cos(t + uv.x) * 0.01 * uChroma).r;
  float green = texture(uText, uv + clamp(tan(uv.x - t * 0.5), -3.0, 3.0) * 0.01 * uChroma).g;
  float blue = texture(uText, uv - split - cos(t * 3.0 + uv.y) * 0.01 * uChroma).b;
  vec4 base = texture(uText, uv);
  float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  return vec4(red, green, blue, base.a) * inside;
}

void main() {
  vec2 pixel = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 cell = floor(pixel / uCell);
  vec2 local = fract(pixel / uCell);
  vec2 center = (cell + 0.5) * uCell;
  float tick = floor(uTime * 18.0);

  float ring = 0.0;
  vec2 push = vec2(0.0);
  for (int i = 0; i < RIPPLES; i++) {
    vec4 ripple = uRipples[i];
    if (ripple.w <= 0.0) continue;
    float radius = ripple.z * max(uSize.x, uSize.y) * 0.75;
    float gap = abs(distance(center, ripple.xy) - radius);
    float band = max(uCell.y * 3.0, 24.0);
    float strength = (1.0 - smoothstep(0.0, 1.2, ripple.z)) * (1.0 - smoothstep(0.0, band, gap));
    ring = max(ring, strength);
    push += normalize(center - ripple.xy + 0.001) * strength * uCell.y * 1.5;
  }

  vec4 base = scene(center - push);
  float content = step(0.02, base.a);
  float gray = clamp(dot(base.rgb, vec3(0.3, 0.6, 0.1)), 0.0, 1.0);
  float index = content > 0.0 ? max(1.0, floor(gray * (uGlyphCount - 1.0) + 0.5)) : 0.0;
  float randomGlyph = 1.0 + floor(hash(cell * 1.7 + tick * 0.37) * (uGlyphCount - 1.0));

  if (hash(cell + tick * 3.1) < ring) index = randomGlyph;
  float decoding = step(hash(cell * 0.37 + 2.1), uIntro);
  if (content > 0.0 && decoding > 0.0) index = randomGlyph;

  float mask = texture(uGlyphs, vec2((index + local.x) / uGlyphCount, local.y)).a;
  float glyphAlpha = mask * max(content * (1.0 - decoding * 0.35), ring * 0.75);

  float spread = length((pixel - uSize * 0.5) / (uSize * 0.5)) * 0.7071;
  vec3 tint = mix(mix(uColors[0], uColors[1], smoothstep(0.0, 0.5, spread)), uColors[2], smoothstep(0.5, 1.0, spread));
  float blockAlpha = base.a * uBlocks * (1.0 - uIntro);
  vec3 under = base.rgb * uBlocks * (1.0 - uIntro);
  vec3 color = mix(under, abs(tint - under), glyphAlpha);
  float alpha = max(blockAlpha, glyphAlpha);
  color = clamp(color, 0.0, 1.0);
  fragColor = vec4(color, alpha);
}
`]]){let i=e.createShader(n);if(e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost())throw Error(e.getShaderInfoLog(i)??`Shader failed to compile`)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t)??`Program failed to link`);return t}(s);s.useProgram(c),s.bindBuffer(s.ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);let l=s.getAttribLocation(c,`p`);s.enableVertexAttribArray(l),s.vertexAttribPointer(l,2,s.FLOAT,!1,0,0);let u=Object.fromEntries(r.map(e=>[e,s.getUniformLocation(c,e)]));s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),[i,function(){let[e,n]=[40,64],r=document.createElement(`canvas`);r.width=67*e,r.height=n;let i=r.getContext(`2d`);return i.font=`500 ${n*.74}px ${t}`,i.fillStyle=`#fff`,i.textAlign=`center`,i.textBaseline=`middle`,[...` .'\`^",:;Il!i~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$`].forEach((t,r)=>i.fillText(t,(r+.5)*e,n*.54)),r}()].forEach((e,t)=>{s.activeTexture(s.TEXTURE0+t),s.bindTexture(s.TEXTURE_2D,s.createTexture()),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,e),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,t?s.LINEAR_MIPMAP_LINEAR:s.NEAREST),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}),s.uniform1i(u.uText,0),s.uniform1i(u.uGlyphs,1),s.uniform1f(u.uGlyphCount,67),s.uniform1f(u.uWaves,.6),s.uniform1f(u.uWaveSpeed,1),s.uniform1f(u.uChroma,.35),s.uniform1f(u.uBlocks,.9),s.uniform3fv(u.uColors,n);let d=1,f=()=>{d=Math.min(devicePixelRatio||1,2);let{clientWidth:t,clientHeight:n}=e;e.width=Math.max(1,Math.round(t*d)),e.height=Math.max(1,Math.round(n*d));let r=Math.min(8,Math.max(3.5,t/130))*d;s.viewport(0,0,e.width,e.height),s.uniform2f(u.uSize,e.width,e.height),s.uniform2f(u.uCell,r*.62,r);let{height:a,ratio:o}=function(e,t){let n=Math.min(1,Math.max(0,(1-e)/.5)),r=.8+.1*n,i=t/(1+.8*n);return{height:Math.min(.62,r*e/i),ratio:i}}(e.width/e.height,i.width/i.height);s.uniform1f(u.uPlaneHeight,a),s.uniform1f(u.uTextAspect,o)},p=[],m=new Float32Array(16),h=0,g=+!a,_=+!a,v=e=>{h+=e,g=Math.max(0,g-e/.8),_=Math.max(0,_-e/2.4),p=p.filter(t=>(t.age+=e)<1.3).slice(-4)},y=()=>{m.fill(0),p.forEach(({x:e,y:t,age:n},r)=>m.set([e*d,t*d,n,1],r*4));let e=h/8*Math.PI*2;s.uniform2f(u.uTilt,Math.cos(e)*.16,Math.sin(e)*.3),s.uniform1f(u.uTime,h),s.uniform4fv(u.uRipples,m),s.uniform1f(u.uIntro,g),s.uniform1f(u.uWarp,_**3),s.drawArrays(s.TRIANGLES,0,3)},b=0,x=0,S=!0,C=e=>{v(Math.min(.05,Math.max(0,(e-x)/1e3))),x=e,y(),b=requestAnimationFrame(C)},w=()=>{cancelAnimationFrame(b),a?y():S&&(x=performance.now(),b=requestAnimationFrame(C))};f(),w(),new ResizeObserver(()=>{f(),y()}).observe(e),e.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(b),o()}),a||(new IntersectionObserver(([e])=>{S=e.isIntersecting,w()}).observe(e),e.addEventListener(`pointerdown`,t=>{let n=e.getBoundingClientRect();p.push({x:t.clientX-n.left,y:t.clientY-n.top,age:0})}))}var a=e=>e.flatMap(e=>[1,3,5].map(t=>parseInt(e.trim().slice(t,t+2),16)/255)),o=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,s=t=>e(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055,0,1);function c(e){let[t,n,r]=e.map(o),i=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*r),a=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*r),s=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*r),c=1.9779984951*i-2.428592205*a+.4505937099*s,l=.0259040371*i+.7827717662*a-.808675766*s;return[.2104542553*i+.793617785*a-.0040720468*s,Math.hypot(c,l),Math.atan2(l,c)]}function l(t,n,r,i,o){let l=t.getContext(`webgl`,{antialias:!1,alpha:!1,powerPreference:`high-performance`});if(!l)throw Error(`WebGL is unavailable`);let u=function(e){let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,`attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`],[e.FRAGMENT_SHADER,`precision highp float;

uniform vec2 uRes;
uniform float uTime, uScroll;
// The front page's shade behind the name and links: 1 in full, 0 for bare lava.
uniform float uShade;

uniform vec3 uColors[3];

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Slow liquid colour on black.
vec3 lava(vec2 p) {
  float t = uTime * 0.11;
  vec2 q = p * vec2(3.3, 3.7) + vec2(1.1, 0.4);
  // Each pass folds the last one's folds, which is what makes it look poured.
  for (int i = 1; i < 5; i++) {
    float k = float(i);
    q.x += 0.82 / k * sin(k * 1.25 * q.y + t + k * 1.7);
    q.y += 0.74 / k * cos(k * 1.15 * q.x - t * 0.8 + k * 2.3);
  }
  float n = 0.5 + 0.5 * sin(q.x * 1.3 + q.y * 0.75);
  float m = 0.5 + 0.5 * sin(q.y * 1.1 - q.x * 0.55 + 1.2 + t * 0.6);
  vec3 hue = mix(uColors[0], uColors[1], smoothstep(0.12, 0.5, m));
  hue = mix(hue, uColors[2], smoothstep(0.5, 0.86, m));
  return hue * smoothstep(0.3, 0.86, n);
}

// The same liquid through frosted glass: every pixel looks somewhere slightly different.
vec3 frosted(vec2 p) {
  vec2 g = floor(gl_FragCoord.xy);
  return lava(p + (vec2(hash(g), hash(g + 71.3)) - 0.5) * 0.17);
}

vec3 hero(vec2 p, float y) {
  // Darker at the bottom, where the links sit, and in a soft pool behind the name.
  float calm = 0.86 * smoothstep(0.22, 0.09, y);
  float aspect = uRes.x / uRes.y;
  vec2 q = vec2(p.x / (aspect * 0.56), (y - 0.5) / min(0.46, aspect * 0.34));
  float pool = 0.72 * smoothstep(1.15, 0.35, length(q));
  return lava(p) * (1.0 - uShade * max(calm, pool));
}

void main() {
  vec2 p = vec2((gl_FragCoord.x - 0.5 * uRes.x) / uRes.y, gl_FragCoord.y / uRes.y);
  // The hero scrolls away and melts into a dim, grainy version of the same liquid.
  float y = p.y - uScroll;
  float show = max(smoothstep(0.0, 0.1, y), 1.0 - uShade);
  vec3 col = show < 1.0 ? frosted(p) * 0.2 : vec3(0.0);
  if (show > 0.0) col = mix(col, hero(p, y), show);
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 100.0;
  gl_FragColor = vec4(col, 1.0);
}
`]]){let i=e.createShader(n);if(e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost())throw Error(e.getShaderInfoLog(i)??`Shader failed to compile`)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t)??`Program failed to link`);return t}(l);l.useProgram(u),l.bindBuffer(l.ARRAY_BUFFER,l.createBuffer()),l.bufferData(l.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),l.STATIC_DRAW);let d=l.getAttribLocation(u,`p`);l.enableVertexAttribArray(d),l.vertexAttribPointer(d,2,l.FLOAT,!1,0,0);let f=Object.fromEntries([`uRes`,`uTime`,`uScroll`,`uShade`,`uColors`].map(e=>[e,l.getUniformLocation(u,e)])),p=matchMedia(`(max-width: 860px), (max-aspect-ratio: 1/1), (max-width: 960px) and (max-height: 500px)`),m=0,h=[],g=[n,...r].map(e=>{let t=getComputedStyle(e);return a([1,2,3].map(e=>t.getPropertyValue(`--lava-${e}`)))}),_=Math.min(devicePixelRatio||1,1.75),v=()=>{let e=Math.max(1,Math.round(t.clientWidth*_)),i=Math.max(1,Math.round(t.clientHeight*_));m=n.offsetHeight,h=[n,...r].map((e,t)=>{let n=e.getBoundingClientRect();return{at:scrollY+n.top+n.height/2,palette:g[t]}}),t.width=e,t.height=i,l.viewport(0,0,e,i)},y=0,b=()=>{let n=t.clientHeight;l.uniform2f(f.uRes,t.width,t.height),l.uniform1f(f.uTime,40+y+scrollY*.008),l.uniform1f(f.uScroll,(n-m)/n),l.uniform1f(f.uShade,p.matches?e(1-scrollY/(n*.6),0,1):1),l.uniform3fv(f.uColors,function(t,n){let r=t.findIndex(e=>e.at>n);if(r===0)return t[0].palette;if(r<0)return t.at(-1).palette;let[i,a]=[t[r-1],t[r]],o=e(((n-i.at)/(a.at-i.at)-.25)/.5,0,1),l=o*o*(3-2*o);return l===0||l===1?l?a.palette:i.palette:[0,3,6].filter(e=>e<i.palette.length).flatMap(e=>function(e,t,n){let[r,i,a]=c(e),[o,l,u]=c(t),d=(u-a+Math.PI*3)%(Math.PI*2)-Math.PI;return function(e,t,n){let[r,i]=[t*Math.cos(n),t*Math.sin(n)],a=(e+.3963377774*r+.2158037573*i)**3,o=(e-.1055613458*r-.0638541728*i)**3,c=(e-.0894841775*r-1.291485548*i)**3;return[s(4.0767416621*a-3.3077115913*o+.2309699292*c),s(-1.2684380046*a+2.6097574011*o-.3413193965*c),s(-.0041960863*a-.7034186147*o+1.707614701*c)]}(r+(o-r)*n,i+(l-i)*n,a+d*n)}(i.palette.slice(e,e+3),a.palette.slice(e,e+3),l))}(h,scrollY+innerHeight/2)),l.drawArrays(l.TRIANGLES,0,3)},x=0,S=0,C=0,w=e=>{let t=e-S;S=e,y+=Math.min(.1,t/1e3),(C=t>30?C+1:Math.max(0,C-1))>24&&_>.8&&(_*=.8,C=0,v()),b(),x=requestAnimationFrame(w)},T=()=>{cancelAnimationFrame(x),i?b():document.hidden||(S=performance.now(),x=requestAnimationFrame(w))};v(),T();let E=new ResizeObserver(()=>{v(),b()});E.observe(t),[n,...r].forEach(e=>E.observe(e)),document.addEventListener(`visibilitychange`,T),i&&addEventListener(`scroll`,b,{passive:!0}),t.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(x),o()})}var u=document.documentElement,d=e=>document.querySelector(e),f=[...document.querySelectorAll(`.job`)],p=matchMedia(`(prefers-reduced-motion: reduce)`).matches,m=()=>{u.classList.remove(`gl`),u.classList.add(`no-gl`)};try{let e=new Image;e.src=`/assets/name-M9532-BD.png`,await Promise.all([e.decode(),document.fonts.load(`500 48px ${t}`).catch(()=>void 0)]),l(d(`.lava`),d(`.hero`),f,p,m),i(d(`.name`),e,p,m),u.classList.add(`gl`)}catch(e){console.warn(`Showing the static header instead.`,e),m()}(function(e){let t=new Set,n=()=>{let n=e.some(e=>t.has(e)&&(e.classList.contains(`open`)||getComputedStyle(e.querySelector(`.more`)).display===`none`));document.documentElement.classList.toggle(`reading`,n)},r=new IntersectionObserver(e=>{for(let{target:n,isIntersecting:r}of e)t[r?`add`:`delete`](n.parentElement);n()},{rootMargin:`-6% 0px`});for(let t of e){let e=t.querySelector(`.more`),i=e.querySelector(`span`),a=t.querySelector(`h3`).textContent;e.hidden=!1,t.classList.add(`folds`),r.observe(t.querySelector(`.text`)),t.addEventListener(`click`,({target:r})=>{if(!(r instanceof Element&&r.closest(`.more, .object, .title`))||getComputedStyle(e).display===`none`)return;let o=t.classList.toggle(`open`);i.textContent=o?`Close`:`View role`,e.setAttribute(`aria-expanded`,String(o)),n(),e.setAttribute(`aria-label`,`${a}: ${o?`close`:`view role`}`)})}})(f),function(t,n){if(n)return;let r=t.map(e=>{let t=e.querySelector(`.title span`);return t.style.setProperty(`--rise`,`0`),{job:e,name:t,badge:e.querySelector(`.badge`),rest:e.querySelector(`.rest`),p:NaN,turn:0,x:0,y:0,visible:!1}}),i=matchMedia(`(max-width: 860px) and (min-height: 501px), (max-aspect-ratio: 1/1)`),a;addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(a={x:e.clientX,y:e.clientY})},{passive:!0});let o=0,s=0,c=scrollY,l=t=>{let n=e((t-s)/1e3,0,.05);s=t;let u=scrollY-c;c=scrollY;let d=1-Math.exp(-n*9),f=r.filter(e=>e.visible),p=f.map(({job:e,badge:t,rest:n})=>({job:e.getBoundingClientRect(),badge:t?.getBoundingClientRect(),rest:n.offsetHeight}));f.forEach((t,r)=>{let o=p[r],s=((t,n,r)=>e((t+n/2-r/2)/((r+n)/2),-1,1))(o.job.top,o.job.height-(i.matches?o.rest:0),innerHeight);t.p=Number.isNaN(t.p)?s:t.p+(s-t.p)*d,t.turn=(t.turn+14*n+u*.09)%360;let c=(t,n,r)=>e((t-n-r/2)/400,-1,1);t.x+=((a&&o.badge?c(a.x,o.badge.left,o.badge.width):0)-t.x)*d,t.y+=((a&&o.badge?c(a.y,o.badge.top,o.badge.height):0)-t.y)*d;let{style:l}=t.job;l.setProperty(`--p`,t.p.toFixed(4)),l.setProperty(`--turn`,t.turn.toFixed(2)),l.setProperty(`--x`,t.x.toFixed(3)),l.setProperty(`--y`,t.y.toFixed(3))}),o=f.length?requestAnimationFrame(l):0},u=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:n}of e)r.find(({job:e})=>e===t).visible=n;o||=(s=performance.now(),c=scrollY,requestAnimationFrame(l))}),d=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:n}of e)n&&(t.querySelector(`span`).style.setProperty(`--rise`,`1`),d.unobserve(t))},{threshold:.35});r.forEach(({job:e,name:t})=>{u.observe(e),d.observe(t.parentElement)})}(f,p);