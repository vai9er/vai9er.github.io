(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e=`"Blue Ocean", "Spicy Rice", "Cooper Black", serif`,t=`"Spline Sans Mono Variable", ui-monospace, monospace`,n=[1,.38,.533,.988,.596,.404,1,.847,.4],r=[`uText`,`uGlyphs`,`uSize`,`uCell`,`uGlyphCount`,`uTextAspect`,`uPlaneHeight`,`uTilt`,`uTime`,`uWaves`,`uWaveSpeed`,`uChroma`,`uBlocks`,`uColors`,`uRipples`,`uIntro`];function i(i,a,o,s){let c=i.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!c)throw Error(`WebGL 2 is unavailable`);let l=function(e){let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,`#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`],[e.FRAGMENT_SHADER,`#version 300 es
precision highp float;
// Adapted from ASCII Text by React Bits (reactbits.dev). Licence: LICENSE.md in this folder.
#define RIPPLES 4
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
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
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
  vec2 uv = vec2(local.x / planeWidth + 0.5, 0.5 - local.y / planeHeight);
  float t = sin(uTime);
  float red = texture(uText, uv + cos(t + uv.x) * 0.01 * uChroma).r;
  float green = texture(uText, uv + clamp(tan(uv.x - t * 0.5), -3.0, 3.0) * 0.01 * uChroma).g;
  float blue = texture(uText, uv - cos(t * 3.0 + uv.y) * 0.01 * uChroma).b;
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
`]]){let i=e.createShader(n);if(e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost())throw Error(e.getShaderInfoLog(i)??`Shader failed to compile`)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t)??`Program failed to link`);return t}(c);c.useProgram(l),c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW);let u=c.getAttribLocation(l,`p`);c.enableVertexAttribArray(u),c.vertexAttribPointer(u,2,c.FLOAT,!1,0,0);let d=Object.fromEntries(r.map(e=>[e,c.getUniformLocation(l,e)])),f=function(t){let n=document.createElement(`canvas`),r=n.getContext(`2d`),i=`320px ${e}`;r.font=i;let a=t.map(e=>{let t=e.toUpperCase(),n=r.measureText(t);return{text:t,left:n.actualBoundingBoxLeft,up:n.actualBoundingBoxAscent,width:n.actualBoundingBoxLeft+n.actualBoundingBoxRight,height:n.actualBoundingBoxAscent+n.actualBoundingBoxDescent}});n.width=Math.ceil(Math.max(...a.map(e=>e.width)))+16,n.height=Math.ceil(a.reduce((e,t)=>e+t.height,32*(a.length-1)))+16,r.font=i,r.fillStyle=`#fdf9f3`;let o=8;for(let e of a)r.fillText(e.text,(n.width-e.width)/2+e.left,o+e.up),o+=e.height+32;return n}(a);c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),[f,function(){let[e,n]=[40,64],r=document.createElement(`canvas`);r.width=67*e,r.height=n;let i=r.getContext(`2d`);return i.font=`500 ${n*.74}px ${t}`,i.fillStyle=`#fff`,i.textAlign=`center`,i.textBaseline=`middle`,[...` .'\`^",:;Il!i~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$`].forEach((t,r)=>i.fillText(t,(r+.5)*e,n*.54)),r}()].forEach((e,t)=>{c.activeTexture(c.TEXTURE0+t),c.bindTexture(c.TEXTURE_2D,c.createTexture()),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,e),c.generateMipmap(c.TEXTURE_2D),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,t?c.LINEAR_MIPMAP_LINEAR:c.NEAREST),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE)}),c.uniform1i(d.uText,0),c.uniform1i(d.uGlyphs,1),c.uniform1f(d.uGlyphCount,67),c.uniform1f(d.uWaves,.6),c.uniform1f(d.uWaveSpeed,1),c.uniform1f(d.uChroma,.35),c.uniform1f(d.uBlocks,.9),c.uniform3fv(d.uColors,n);let p=1,m=()=>{p=Math.min(devicePixelRatio||1,2);let{clientWidth:e,clientHeight:t}=i;i.width=Math.max(1,Math.round(e*p)),i.height=Math.max(1,Math.round(t*p));let n=Math.min(8,Math.max(3.5,e/130))*p;c.viewport(0,0,i.width,i.height),c.uniform2f(d.uSize,i.width,i.height),c.uniform2f(d.uCell,n*.62,n);let{height:r,ratio:a}=function(e,t){let n=Math.min(1,Math.max(0,(1-e)/.5)),r=.8+.1*n,i=t/(1+.8*n);return{height:Math.min(.62,r*e/i),ratio:i}}(i.width/i.height,f.width/f.height);c.uniform1f(d.uPlaneHeight,r),c.uniform1f(d.uTextAspect,a)},h=[],g=new Float32Array(16),_=0,v=+!o,y=e=>{_+=e,v=Math.max(0,v-e/1.4),h=h.filter(t=>(t.age+=e)<1.3).slice(-4)},b=()=>{g.fill(0),h.forEach(({x:e,y:t,age:n},r)=>g.set([e*p,t*p,n,1],r*4));let e=_/8*Math.PI*2;c.uniform2f(d.uTilt,Math.cos(e)*.16,Math.sin(e)*.3),c.uniform1f(d.uTime,_),c.uniform4fv(d.uRipples,g),c.uniform1f(d.uIntro,v),c.drawArrays(c.TRIANGLES,0,3)},x=0,S=0,C=!0,w=e=>{y(Math.min(.05,Math.max(0,(e-S)/1e3))),S=e,b(),x=requestAnimationFrame(w)},T=()=>{cancelAnimationFrame(x),o?b():C&&(S=performance.now(),x=requestAnimationFrame(w))};m(),T(),new ResizeObserver(()=>{m(),b()}).observe(i),i.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(x),s()}),o||(new IntersectionObserver(([e])=>{C=e.isIntersecting,T()}).observe(i),i.addEventListener(`pointerdown`,e=>{let t=i.getBoundingClientRect();h.push({x:e.clientX-t.left,y:e.clientY-t.top,age:0})}))}function a(e,t,n){let r=e.getContext(`webgl`,{antialias:!1,alpha:!1,powerPreference:`high-performance`});if(!r)throw Error(`WebGL is unavailable`);let i=function(e){let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,`attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`],[e.FRAGMENT_SHADER,`precision highp float;

uniform vec2 uRes;
uniform float uTime, uScroll;

const vec3 COOL = vec3(0.110, 0.518, 0.863); // #1c84dc
const vec3 MID = vec3(0.949, 0.392, 0.486);  // #f2647c
const vec3 WARM = vec3(1.000, 0.725, 0.220); // #ffb938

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
  vec3 hue = mix(COOL, MID, smoothstep(0.12, 0.5, m));
  hue = mix(hue, WARM, smoothstep(0.5, 0.86, m));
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
  return lava(p) * (1.0 - max(calm, pool));
}

void main() {
  vec2 p = vec2((gl_FragCoord.x - 0.5 * uRes.x) / uRes.y, gl_FragCoord.y / uRes.y);
  // The hero scrolls away and melts into a dim, grainy version of the same liquid.
  float y = p.y - uScroll;
  float show = smoothstep(0.0, 0.1, y);
  vec3 col = show < 1.0 ? frosted(p) * 0.2 : vec3(0.0);
  if (show > 0.0) col = mix(col, hero(p, y), show);
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 100.0;
  gl_FragColor = vec4(col, 1.0);
}
`]]){let i=e.createShader(n);if(e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost())throw Error(e.getShaderInfoLog(i)??`Shader failed to compile`)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t)??`Program failed to link`);return t}(r);r.useProgram(i),r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW);let a=r.getAttribLocation(i,`p`);r.enableVertexAttribArray(a),r.vertexAttribPointer(a,2,r.FLOAT,!1,0,0);let o=Object.fromEntries([`uRes`,`uTime`,`uScroll`].map(e=>[e,r.getUniformLocation(i,e)])),s=Math.min(devicePixelRatio||1,1.75),c=()=>{let t=Math.max(1,Math.round(e.clientWidth*s)),n=Math.max(1,Math.round(e.clientHeight*s));e.width=t,e.height=n,r.viewport(0,0,t,n)},l=0,u=()=>{let t=e.clientHeight,n=Math.max(0,t-innerHeight);r.uniform2f(o.uRes,e.width,e.height),r.uniform1f(o.uTime,40+l),r.uniform1f(o.uScroll,(n+scrollY)/t),r.drawArrays(r.TRIANGLES,0,3)},d=0,f=0,p=0,m=e=>{let t=e-f;f=e,l+=Math.min(.1,t/1e3),(p=t>30?p+1:Math.max(0,p-1))>24&&s>.8&&(s*=.8,p=0,c()),u(),d=requestAnimationFrame(m)},h=()=>{cancelAnimationFrame(d),t?u():document.hidden||(f=performance.now(),d=requestAnimationFrame(m))};c(),h(),new ResizeObserver(()=>{c(),u()}).observe(e),document.addEventListener(`visibilitychange`,h),t&&addEventListener(`scroll`,u,{passive:!0}),e.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(d),n()})}var o=document.documentElement,s=e=>document.querySelector(e),c=matchMedia(`(prefers-reduced-motion: reduce)`).matches,l=()=>{o.classList.remove(`gl`),o.classList.add(`no-gl`)};await Promise.allSettled([`100px ${e}`,`500 48px ${t}`].map(e=>document.fonts.load(e)));try{a(s(`.lava`),c,l),i(s(`.name`),s(`h1`).textContent.trim().split(/\s+/),c,l),o.classList.add(`gl`)}catch(e){console.warn(`Showing the static header instead.`,e),l()}