(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e=`"Spline Sans Mono Variable", ui-monospace, monospace`,t=[1,.38,.533,.988,.596,.404,1,.847,.4],n=[`uText`,`uGlyphs`,`uSize`,`uCell`,`uGlyphCount`,`uTextAspect`,`uPlaneHeight`,`uTilt`,`uTime`,`uWaves`,`uWaveSpeed`,`uChroma`,`uBlocks`,`uColors`,`uRipples`,`uIntro`,`uWarp`];function r(r,i,a,o){let s=r.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!s)throw Error(`WebGL 2 is unavailable`);let c=function(e){let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,`#version 300 es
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
`]]){let i=e.createShader(n);if(e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost())throw Error(e.getShaderInfoLog(i)??`Shader failed to compile`)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t)??`Program failed to link`);return t}(s);s.useProgram(c),s.bindBuffer(s.ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);let l=s.getAttribLocation(c,`p`);s.enableVertexAttribArray(l),s.vertexAttribPointer(l,2,s.FLOAT,!1,0,0);let u=Object.fromEntries(n.map(e=>[e,s.getUniformLocation(c,e)]));s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),[i,function(){let[t,n]=[40,64],r=document.createElement(`canvas`);r.width=67*t,r.height=n;let i=r.getContext(`2d`);return i.font=`500 ${n*.74}px ${e}`,i.fillStyle=`#fff`,i.textAlign=`center`,i.textBaseline=`middle`,[...` .'\`^",:;Il!i~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$`].forEach((e,r)=>i.fillText(e,(r+.5)*t,n*.54)),r}()].forEach((e,t)=>{s.activeTexture(s.TEXTURE0+t),s.bindTexture(s.TEXTURE_2D,s.createTexture()),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,e),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,t?s.LINEAR_MIPMAP_LINEAR:s.NEAREST),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}),s.uniform1i(u.uText,0),s.uniform1i(u.uGlyphs,1),s.uniform1f(u.uGlyphCount,67),s.uniform1f(u.uWaves,.6),s.uniform1f(u.uWaveSpeed,1),s.uniform1f(u.uChroma,.35),s.uniform1f(u.uBlocks,.9),s.uniform3fv(u.uColors,t);let d=1,f=()=>{d=Math.min(devicePixelRatio||1,2);let{clientWidth:e,clientHeight:t}=r;r.width=Math.max(1,Math.round(e*d)),r.height=Math.max(1,Math.round(t*d));let n=Math.min(8,Math.max(3.5,e/130))*d;s.viewport(0,0,r.width,r.height),s.uniform2f(u.uSize,r.width,r.height),s.uniform2f(u.uCell,n*.62,n);let{height:a,ratio:o}=function(e,t){let n=Math.min(1,Math.max(0,(1-e)/.5)),r=.8+.1*n,i=t/(1+.8*n);return{height:Math.min(.62,r*e/i),ratio:i}}(r.width/r.height,i.width/i.height);s.uniform1f(u.uPlaneHeight,a),s.uniform1f(u.uTextAspect,o)},p=[],m=new Float32Array(16),h=0,g=+!a,_=+!a,v=e=>{h+=e,g=Math.max(0,g-e/.8),_=Math.max(0,_-e/2.4),p=p.filter(t=>(t.age+=e)<1.3).slice(-4)},y=()=>{m.fill(0),p.forEach(({x:e,y:t,age:n},r)=>m.set([e*d,t*d,n,1],r*4));let e=h/8*Math.PI*2;s.uniform2f(u.uTilt,Math.cos(e)*.16,Math.sin(e)*.3),s.uniform1f(u.uTime,h),s.uniform4fv(u.uRipples,m),s.uniform1f(u.uIntro,g),s.uniform1f(u.uWarp,_**3),s.drawArrays(s.TRIANGLES,0,3)},b=0,x=0,S=!0,C=e=>{v(Math.min(.05,Math.max(0,(e-x)/1e3))),x=e,y(),b=requestAnimationFrame(C)},w=()=>{cancelAnimationFrame(b),a?y():S&&(x=performance.now(),b=requestAnimationFrame(C))};f(),w(),new ResizeObserver(()=>{f(),y()}).observe(r),r.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(b),o()}),a||(new IntersectionObserver(([e])=>{S=e.isIntersecting,w()}).observe(r),r.addEventListener(`pointerdown`,e=>{let t=r.getBoundingClientRect();p.push({x:e.clientX-t.left,y:e.clientY-t.top,age:0})}))}var i=[1,.725,.22],a=[`#ffe2a8`,`#ffb938`,`#fa8f58`,`#f2647c`,`#b56fb0`,`#4f9fe8`,`#1c84dc`,`#125a9c`],o={heat:.5,radius:1.5,softness:.25,swell:.1,speed:2},s=[`uField`,`uPalette`,`uRes`,`uBase`,`uGain`,`uGrow`,`uHand`,`uRadii`,`uCool`,`uSwell`],c=(e,t,n)=>Math.min(n,Math.max(t,e)),l=e=>e*e*(3-2*e);function u(e){let t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t);for(let[t,n]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,t,n);return t}function d(e,t,n){let r=e.getContext(`webgl`,{antialias:!1,alpha:!1,powerPreference:`high-performance`});if(!r)throw Error(`WebGL is unavailable`);let i=function(e){let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,`attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`],[e.FRAGMENT_SHADER,`precision highp float;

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
`]]){let i=e.createShader(n);if(e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost())throw Error(e.getShaderInfoLog(i)??`Shader failed to compile`)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t)??`Program failed to link`);return t}(r);r.useProgram(i),r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW);let a=r.getAttribLocation(i,`p`);r.enableVertexAttribArray(a),r.vertexAttribPointer(a,2,r.FLOAT,!1,0,0);let o=Object.fromEntries([`uRes`,`uTime`,`uScroll`].map(e=>[e,r.getUniformLocation(i,e)])),s=Math.min(devicePixelRatio||1,1.75),c=()=>{let t=Math.max(1,Math.round(e.clientWidth*s)),n=Math.max(1,Math.round(e.clientHeight*s));e.width=t,e.height=n,r.viewport(0,0,t,n)},l=0,u=()=>{let t=e.clientHeight,n=Math.max(0,t-innerHeight);r.uniform2f(o.uRes,e.width,e.height),r.uniform1f(o.uTime,40+l),r.uniform1f(o.uScroll,(n+scrollY)/t),r.drawArrays(r.TRIANGLES,0,3)},d=0,f=0,p=0,m=e=>{let t=e-f;f=e,l+=Math.min(.1,t/1e3),(p=t>30?p+1:Math.max(0,p-1))>24&&s>.8&&(s*=.8,p=0,c()),u(),d=requestAnimationFrame(m)},h=()=>{cancelAnimationFrame(d),t?u():document.hidden||(f=performance.now(),d=requestAnimationFrame(m))};c(),h(),new ResizeObserver(()=>{c(),u()}).observe(e),document.addEventListener(`visibilitychange`,h),t&&addEventListener(`scroll`,u,{passive:!0}),e.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(d),n()})}var f=document.documentElement,p=e=>document.querySelector(e),m=matchMedia(`(prefers-reduced-motion: reduce)`).matches,h=()=>{f.classList.remove(`gl`),f.classList.add(`no-gl`)};try{let t=new Image;t.src=`/assets/name-M9532-BD.png`,await Promise.all([t.decode(),document.fonts.load(`500 48px ${e}`).catch(()=>void 0)]),d(p(`.lava`),m,h),r(p(`.name`),t,m,h),f.classList.add(`gl`)}catch(e){console.warn(`Showing the static header instead.`,e),h()}(async function(e,t){let n=document.createElement(`canvas`),r=n.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!r)throw Error(`WebGL 2 is unavailable`);let d=function(e){let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`],[e.FRAGMENT_SHADER,`#version 300 es
precision highp float;
// Adapted from Neon Logo by React Bits (reactbits.dev). Licence: ../name/LICENSE.md.
uniform sampler2D uField;
uniform sampler2D uPalette;
uniform vec2 uRes;
uniform vec3 uBase;
uniform float uGain;
uniform float uGrow;
uniform vec3 uHand;
uniform vec3 uRadii;
uniform float uCool;
uniform float uSwell;
out vec4 outColor;

void main() {
  vec2 frag = gl_FragCoord.xy;
  float f = min(texture(uField, frag / uRes).r * uGain, 1.0) * uGrow;
  vec2 dv = frag - uHand.xy;
  float d2 = dot(dv, dv);
  float on = uHand.z;
  float m = 0.0;
  if (on > 0.002) {
    f = min(f * (1.0 + uSwell * on * exp(-d2 / (uRadii.z * uRadii.z))), 1.0);
    float r = sqrt(d2) / uRadii.x;
    float k = r < 0.45 ? mix(1.0, 0.6, r / 0.45) : mix(0.6, 0.0, clamp((r - 0.45) / 0.55, 0.0, 1.0));
    f *= 1.0 - uCool * on * k;
    float t = clamp(1.0 - d2 / (uRadii.y * uRadii.y), 0.0, 1.0);
    m = max(m, on * t * t * (3.0 - 2.0 * t));
  }
  vec4 heat = texture(uPalette, vec2((f * 255.0 + 0.5) / 256.0, 0.5));
  float grey = clamp((f * 255.0 - 70.0) / 45.0, 0.0, 1.0);
  // Fade through pink: gold straight into blue turns a muddy green.
  const vec3 pink = vec3(0.949, 0.392, 0.486); // #f2647c
  vec3 rgb = m < 0.5 ? mix(uBase, pink, m * 2.0) : mix(pink, heat.rgb, m * 2.0 - 1.0);
  float alpha = mix(grey, heat.a, m);
  outColor = vec4(rgb * alpha, alpha);
}
`]]){let i=e.createShader(n);if(e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost())throw Error(e.getShaderInfoLog(i)??`Shader failed to compile`)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t)??`Program failed to link`);return t}(r);r.useProgram(d),r.bindVertexArray(r.createVertexArray());let f=Object.fromEntries(s.map(e=>[e,r.getUniformLocation(d,e)]));r.uniform1i(f.uField,0),r.uniform1i(f.uPalette,1),r.uniform3f(f.uBase,...i),r.uniform1f(f.uCool,.35+o.heat*.55),r.uniform1f(f.uSwell,.75*o.swell),r.activeTexture(r.TEXTURE1),u(r),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,256,1,0,r.RGBA,r.UNSIGNED_BYTE,function(){let e=a.map(e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))),t=new Uint8Array(1024);for(let n=34;n<256;n++){let r=(n-34)/221*(e.length-1),i=Math.min(e.length-2,Math.floor(r));for(let a=0;a<3;a++)t[n*4+a]=Math.round(e[i][a]+(e[i+1][a]-e[i][a])*(r-i));t[n*4+3]=Math.round(255*c((n-34)/26,0,1))}return t}()),r.activeTexture(r.TEXTURE0),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),await Promise.all(e.map(e=>e.decode()));let p=e.map((e,n)=>{let i=document.createElement(`canvas`);return i.className=`logo`,i.setAttribute(`aria-hidden`,`true`),e.replaceWith(i),{canvas:i,image:e,pen:i.getContext(`2d`),field:u(r),box:{x:0,y:0,width:1,height:1},unit:1,gain:1,grow:+!!t,drift:n*2.3,visible:!1}}),m=e=>{let{canvas:t,image:i}=e,a=Math.min(devicePixelRatio||1,2),s=Math.max(1,Math.round(t.clientWidth*a)),l=Math.max(1,Math.round(t.clientHeight*a));if(t.width===s&&t.height===l)return;t.width=s,t.height=l;let u=l*.12,d=Math.min((s-u*2)/i.naturalWidth,(l-u*2)/i.naturalHeight),f={x:u,y:0,width:i.naturalWidth*d,height:i.naturalHeight*d};f.y=(l-f.height)/2;let p=document.createElement(`canvas`);p.width=s,p.height=l;let m=p.getContext(`2d`,{willReadFrequently:!0});m.drawImage(i,f.x,f.y,f.width,f.height);let h=function(e,t,n){let r=new Float32Array(t*n);for(let t=0;t<r.length;t++)r[t]=e[t*4+3]>127?1e6:0;let i=(e,i,a,o)=>{let s=e+a,c=i+o;return s<0||c<0||s>=t||c>=n?1e6:r[c*t+s]+Math.hypot(a,o)},a=(e,n,a)=>{let o=n*t+e;r[o]&&(r[o]=Math.min(r[o],i(e,n,-a,0),i(e,n,0,-a),i(e,n,-a,-a),i(e,n,a,-a)))};for(let e=0;e<n;e++)for(let n=0;n<t;n++)a(n,e,1);for(let e=n-1;e>=0;e--)for(let n=t-1;n>=0;n--)a(n,e,-1);let o=[...r].filter(e=>e>0&&e<1e6).sort((e,t)=>e-t);return o.length?2*o[Math.floor(o.length*.5)]:0}(m.getImageData(0,0,s,l).data,s,l);e.box=f,e.unit=Math.sqrt(f.width*f.height)/139,m.fillStyle=`#000`,m.fillRect(0,0,s,l);let g=s*3;m.shadowColor=`#fff`,m.shadowBlur=(6+o.softness*16)*(h?Math.min(e.unit,h/17):e.unit),m.shadowOffsetX=g;for(let e=0;e<2;e++)m.drawImage(i,f.x-g,f.y,f.width,f.height);let{data:_}=m.getImageData(0,0,s,l),v=1;for(let e=0;e<_.length;e+=4)v=Math.max(v,_[e]);e.gain=c(235/v,1,4),r.bindTexture(r.TEXTURE_2D,e.field),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,r.RGBA,r.UNSIGNED_BYTE,p),n.width=Math.max(n.width,s),n.height=Math.max(n.height,l)},h=({canvas:e,pen:t,field:i,box:a,unit:s,gain:c,grow:u,drift:d})=>{let{width:p,height:m}=e,h=a.x+a.width*(.5+Math.sin(d*.53)*.42+Math.sin(d*1.31+1.7)*.06),g=a.y+a.height*(.5+Math.sin(d*.79+.6)*.32),_=s*o.radius;r.viewport(0,0,p,m),r.bindTexture(r.TEXTURE_2D,i),r.uniform2f(f.uRes,p,m),r.uniform1f(f.uGain,c),r.uniform1f(f.uGrow,l(u)),r.uniform3f(f.uHand,h,m-g,l(u)),r.uniform3f(f.uRadii,(60+o.heat*50)*_,(95+o.heat*55)*_,62*_),r.drawArrays(r.TRIANGLES,0,3),t.clearRect(0,0,p,m),t.drawImage(n,0,n.height-m,p,m,0,0,p,m)},g=0,_=0,v=e=>{let t=c((e-_)/1e3,0,.05);_=e;let n=p.filter(e=>e.visible);for(let e of n)e.grow=Math.min(1,e.grow+t/.9),e.drift+=t*o.speed,h(e);g=n.length?requestAnimationFrame(v):0},y=new ResizeObserver(()=>{p.forEach(m),p.forEach(h)});if(p.forEach(({canvas:e})=>y.observe(e)),t)return;let b=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:n}of e)p.find(e=>e.canvas===t).visible=n;g||=(_=performance.now(),requestAnimationFrame(v))});p.forEach(({canvas:e})=>b.observe(e)),n.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(g),b.disconnect(),y.disconnect(),p.forEach(({canvas:e,image:t})=>e.replaceWith(t))})})([...document.querySelectorAll(`.history .logo`)],m).catch(e=>console.warn(`Showing plain logos instead.`,e));