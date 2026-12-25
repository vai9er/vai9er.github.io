(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e=(e,t,n)=>Math.min(n,Math.max(t,e)),t=e=>{let t=(e,t)=>`<feColorMatrix in="halo" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 40 ${-40*e}" result="cut" /><feFlood class="${t}" /><feComposite in2="cut" operator="in" result="${t}" />`;return`<svg class="blob" viewBox="0 0 200 150" aria-hidden="true">
    <filter id="goo-${e}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="240" height="190" color-interpolation-filters="sRGB">
      <feGaussianBlur stdDeviation="6" />
      <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 24 -11" result="goo" />
      <feGaussianBlur stdDeviation="5" result="halo" />
      ${t(.036,`outer`)}${t(.097,`line`)}${t(.21,`inner`)}
      <feMerge><feMergeNode in="outer" /><feMergeNode in="line" /><feMergeNode in="inner" /><feMergeNode in="goo" /></feMerge>
    </filter>
    <g filter="url(#goo-${e})">
      <circle class="drip" cx="126" cy="70" r="13" />
      <g class="sway"><circle class="moon" cx="100" cy="58" r="11" /></g>
      ${[0,1,2,3,4].map(e=>`<circle class="spray" style="--way: ${e*72-62}deg" cx="100" cy="58" r="${9-e%3*1.5}" />`).join(``)}
      <ellipse class="a" cx="74" cy="60" rx="46" ry="27" /><ellipse class="b" cx="126" cy="56" rx="46" ry="28" /><ellipse class="c" cx="98" cy="50" rx="34" ry="24" />
    </g>
    <path class="shine" d="M47 47c6-9 17-13 30-14" />
  </svg>`},n=e=>e.flatMap(e=>[1,3,5].map(t=>parseInt(e.trim().slice(t,t+2),16)/255));function r(t,n){let r=t.findIndex(e=>e.at>n);if(r===0)return t[0].palette;if(r<0)return t.at(-1).palette;let[i,s]=[t[r-1],t[r]],c=e(((n-i.at)/(s.at-i.at)-.25)/.5,0,1),l=c*c*(3-2*c);return l===0||l===1?l?s.palette:i.palette:[0,3,6].filter(e=>e<i.palette.length).flatMap(e=>function(e,t,n){let[r,i,s]=o(e),[c,l,u]=o(t),d=(u-s+Math.PI*3)%(Math.PI*2)-Math.PI;return function(e,t,n){let[r,i]=[t*Math.cos(n),t*Math.sin(n)],o=(e+.3963377774*r+.2158037573*i)**3,s=(e-.1055613458*r-.0638541728*i)**3,c=(e-.0894841775*r-1.291485548*i)**3;return[a(4.0767416621*o-3.3077115913*s+.2309699292*c),a(-1.2684380046*o+2.6097574011*s-.3413193965*c),a(-.0041960863*o-.7034186147*s+1.707614701*c)]}(r+(c-r)*n,i+(l-i)*n,s+d*n)}(i.palette.slice(e,e+3),s.palette.slice(e,e+3),l))}var i=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,a=t=>e(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055,0,1);function o(e){let[t,n,r]=e.map(i),a=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*r),o=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*r),s=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*r),c=1.9779984951*a-2.428592205*o+.4505937099*s,l=.0259040371*a+.7827717662*o-.808675766*s;return[.2104542553*a+.793617785*o-.0040720468*s,Math.hypot(c,l),Math.atan2(l,c)]}var s=[`uRes`,`uScale`,`uSpill`,`uTop`,`uTime`,`uTurn`,`uFlow`,`uShow`,`uSet`,`uColors`,`uRing`,`uSun`,`uThread`,`uBeads`,`uWords`];function c(e){let t=document.createElement(`canvas`);[t.width,t.height]=[2048,72];let n=t.getContext(`2d`);n.font=`400 40px Righteous, sans-serif`,n.textBaseline=`middle`,n.fillStyle=`#fff`;let r=`${e.toUpperCase()}  ·  `,i=n.measureText(r).width+r.length*5,a=r.repeat(Math.max(1,Math.round(t.width/i))),o=[...a].map(e=>n.measureText(e).width),s=(t.width-o.reduce((e,t)=>e+t,0))/o.length,c=s/2;return[...a].forEach((e,r)=>{n.fillText(e,c,t.height*.54),c+=o[r]+s}),t}var l=e=>e*e*(3-2*e),u=(e,t,n)=>e+(t-e)*n,d=(e,t)=>getComputedStyle(e).getPropertyValue(t).trim();async function f(i,a){var o;let f=document.documentElement,p=document.querySelector(`.hero`),m=document.querySelector(`.lava`),h=m.cloneNode(),g=[p,...i,p].map(e=>n([1,2,3].map(t=>d(e,`--lava-${t}`)))),_=[p,...i,p].map(e=>n([d(e,`--ring`)||d(e,`--lit`)||`#ffe9c4`]));await document.fonts.load(`400 40px Righteous`);let v=function(e,t){let n=e.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`high-performance`});if(!n)throw Error(`WebGL 2 is unavailable`);let r=n.createProgram();for(let[e,t]of[[n.VERTEX_SHADER,`#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`],[n.FRAGMENT_SHADER,`#version 300 es
precision highp float;

// Everything the deck draws behind its pictures and words: the lava, the sun, and the thread of beads.
// Lengths are CSS pixels from the top left; inside the sun they are parts of its radius.
uniform vec2 uRes;
uniform float uScale, uSpill, uTop, uTime, uTurn, uFlow, uShow, uSet;
uniform vec3 uColors[3], uRing, uSun;
uniform vec4 uThread;
uniform vec2 uBeads;
uniform sampler2D uWords;
out vec4 result;

const float RIM = 0.84;
const float CORE = 0.34;
const float PI = 3.14159265;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// The site's lava: x is how strong it is, y which colour.
vec2 pour(vec2 p, float time) {
  float t = time * 0.11;
  vec2 q = p * vec2(3.3, 3.7) + vec2(1.1, 0.4);
  for (int i = 1; i < 5; i++) {
    float k = float(i);
    q.x += 0.82 / k * sin(k * 1.25 * q.y + t + k * 1.7);
    q.y += 0.74 / k * cos(k * 1.15 * q.x - t * 0.8 + k * 2.3);
  }
  return vec2(0.5 + 0.5 * sin(q.x * 1.3 + q.y * 0.75), 0.5 + 0.5 * sin(q.y * 1.1 - q.x * 0.55 + 1.2 + t * 0.6));
}
vec3 hue(float m) {
  return mix(mix(uColors[0], uColors[1], smoothstep(0.12, 0.5, m)), uColors[2], smoothstep(0.5, 0.86, m));
}

// Bands of colour round a plain middle. As uSet goes to 1 it all darkens into the first job's badge.
vec3 sun(float r) {
  float ratio = clamp((r - CORE) / (RIM - CORE), 0.0, 1.0) * 6.0;
  float slope = max(fwidth(ratio), 1e-4);
  float f = fract(ratio - uFlow);
  int id = int(mod(floor(ratio - uFlow), 4.0));
  vec3 col = id == 0 ? uColors[0] : id == 1 ? uColors[1] : id == 2 ? uColors[2] : uColors[1] * 0.55 + uColors[0] * 0.25;
  col *= 0.74 + 0.34 * sin(f * PI);
  col *= smoothstep(0.075, 0.075 + slope * 1.5, min(f, 1.0 - f));
  col *= smoothstep(0.012, 0.034, abs(r - CORE));
  return mix(col, uColors[2], step(r, CORE - 0.012)) * (1.0 - uSet);
}

void main() {
  vec2 pos = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uScale + vec2(0.0, uTop);
  vec2 size = uRes / uScale - vec2(0.0, 2.0 * uSpill);
  vec2 p = vec2((pos.x - 0.5 * size.x) / size.y, 1.0 - pos.y / size.y);
  vec2 lava = pour(p, uTime);
  vec3 col = hue(lava.y) * smoothstep(0.3, 0.86, lava.x);

  float px = 1.0 / (uSun.z * uScale);
  vec2 q = (pos - uSun.xy) / uSun.z;
  float r = length(q);
  float cover = smoothstep(px, -px, r - 1.0) * uShow;
  if (cover > 0.0) {
    vec3 rim = vec3(0.012);
    vec2 place = vec2(atan(q.x, -q.y) / (2.0 * PI) + uTurn, (1.0 - r) / (1.0 - RIM));
    rim = mix(rim, uRing, textureGrad(uWords, place, vec2(px / (2.0 * PI), 0.0), vec2(0.0, px / (1.0 - RIM))).a * (1.0 - uSet));
    rim = mix(rim, uRing, smoothstep(px * 2.4, px, abs(r - 1.0 + px * 1.6)));
    // Its dark parts end up as see-through as the badge's.
    col = mix(col, mix(sun(r), rim, smoothstep(RIM - px, RIM + px, r)), cover * mix(1.0, 0.72, uSet));
  }

  // Beads on a thread, with a drop of lava that melts from one to the next.
  if (uBeads.y > 0.0 && abs(pos.y - uThread.z) < 26.0) {
    float step_ = (uThread.y - uThread.x) / (uBeads.x - 1.0);
    float x = clamp((pos.x - uThread.x) / step_, 0.0, uBeads.x - 1.0);
    vec2 near = vec2(uThread.x + floor(x + 0.5) * step_, uThread.z);
    vec2 drop = vec2(uThread.x + uThread.w * step_, uThread.z);
    float bead = length(pos - near) - 3.6;
    float ball = length((pos - drop) * vec2(1.0 - 0.25 * abs(sin(uThread.w * PI)), 1.0 + 0.2 * abs(sin(uThread.w * PI)))) - 9.5;
    float h = clamp(0.5 + 0.5 * (ball - bead) / 13.0, 0.0, 1.0);
    float goo = mix(ball, bead, h) - 13.0 * h * (1.0 - h);
    float string_ = max(abs(pos.y - uThread.z) - 0.6, max(uThread.x - pos.x, pos.x - uThread.y));
    float soft = 1.0 / uScale;
    col = mix(col, vec3(1.0), 0.5 * smoothstep(soft, -soft, string_) * uBeads.y);
    col = mix(col, vec3(0.0), smoothstep(soft, -soft, goo - 3.0) * uBeads.y);
    vec3 fill = mix(uColors[2], vec3(1.0), smoothstep(3.0, 14.0, ball));
    col = mix(col, fill, smoothstep(soft, -soft, goo) * uBeads.y);
  }

  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 100.0;
  result = vec4(col, 1.0);
}
`]]){let i=n.createShader(e);if(n.shaderSource(i,t),n.compileShader(i),n.attachShader(r,i),!n.getShaderParameter(i,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(i)??`Shader failed to compile`)}if(n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))throw Error(n.getProgramInfoLog(r)??`Program failed to link`);n.useProgram(r),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let i=n.getAttribLocation(r,`p`);n.enableVertexAttribArray(i),n.vertexAttribPointer(i,2,n.FLOAT,!1,0,0);let a=Object.fromEntries(s.map(e=>[e,n.getUniformLocation(r,e)]));n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let o=t.map(e=>{let t=n.createTexture();return n.bindTexture(n.TEXTURE_2D,t),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.REPEAT),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),t}),c=0,l=1;return{canvas:e,resize(t){l=t,c=parseFloat(getComputedStyle(e).getPropertyValue(`--spill`))||0,e.width=Math.max(1,Math.round(e.clientWidth*l)),e.height=Math.max(1,Math.round(e.clientHeight*l)),n.viewport(0,0,e.width,e.height)},draw(t){n.bindTexture(n.TEXTURE_2D,o[t.words]),n.uniform2f(a.uRes,e.width,e.height),n.uniform1f(a.uScale,l),n.uniform1f(a.uSpill,c),n.uniform1f(a.uTop,e.getBoundingClientRect().top),n.uniform1f(a.uTime,t.time),n.uniform1f(a.uTurn,t.turn),n.uniform1f(a.uFlow,t.flow),n.uniform1f(a.uShow,t.show),n.uniform1f(a.uSet,t.set),n.uniform3fv(a.uColors,t.colours),n.uniform3fv(a.uRing,t.ring),n.uniform3f(a.uSun,t.sun.x,t.sun.y,t.sun.r);let{from:r,to:i,y:s,at:u,beads:d,show:f}=t.thread;n.uniform4f(a.uThread,r,i,s,u),n.uniform2f(a.uBeads,d,f),n.drawArrays(n.TRIANGLES,0,3)}}}(h,[c(`Where I’ve been`),c(`Back to the top`)]),y=(o=document.createElement(`main`),o.className=`deck`,o.innerHTML=i.map(e=>{let n=e.dataset.object,[r]=e.querySelector(`.title`).textContent.split(` — `),i=e.querySelector(`.rest > div`),[a,...o]=i.querySelector(`.meta`).textContent.split(`, `),s=i.cloneNode(!0);return s.querySelector(`.meta`).remove(),`<section class="page job-page" data-object="${n}" aria-label="${e.querySelector(`h3`).textContent}">
      <div class="show">${e.querySelector(`.badge`)?.outerHTML??``}${e.querySelector(`.object`).outerHTML.replace(`loading="lazy"`,``)}</div>
      <button class="face" type="button" tabindex="-1" aria-hidden="true"></button>
      <div class="lift">
        <h3><span class="said">${e.querySelector(`h3`).textContent}</span><span class="big" aria-hidden="true">${[...r].map((e,t)=>`<i style="--n: ${t}">${e===` `?`&nbsp;`:e}</i>`).join(``)}</span></h3>
        <div class="line">
          <p class="what"><b>${e.querySelector(`.role`).innerHTML}</b><span>${a}</span><span>${o.join(`, `)}</span></p>
          <button class="more" type="button" aria-expanded="false" aria-controls="story-${n}">${t(`deck-${n}`)}<span>View role</span></button>
        </div>
        <div class="story" id="story-${n}" inert>${s.innerHTML}</div>
      </div>
    </section>`}).join(``)+`<section class="page end-page"><h2>Say hello</h2>${document.querySelector(`.links`).outerHTML}<a class="horizon" href="#top" aria-label="Back to the top"></a></section>
    <label class="thread"><span class="said">Jobs</span><input type="range" min="1" max="${i.length}" step="0.01" value="1" /></label>`,o);f.classList.add(`decked`),m.replaceWith(h),document.querySelector(`main`).replaceWith(y),p.id=`top`,p.classList.add(`page`);let b=p.querySelector(`.down`);b.className=`horizon`,b.setAttribute(`aria-label`,`Where I’ve been`),b.textContent=``;let x=[p,...y.querySelectorAll(`.page`)],S=x.length-1,C=y.querySelector(`.thread input`),[w,T]=[0,0],E=Math.min(devicePixelRatio||1,2),D={x:0,y:0,r:0},O=D,[k,A]=[0,0],j=0,M=()=>{w=f.clientWidth,T=p.offsetHeight;let t=Math.min(w*.462,T*.268,340),n=T-(2*t+Math.min(T*.135,190)+190);k=2*t+e(n*.5,14,96),A=Math.min(w*.4,T*.23,240)+14,D={x:w/2,y:T+w*.2,r:Math.min(w*.68,T*.42)},j=T-30,f.style.setProperty(`--disc`,`${k}px`),f.style.setProperty(`--small`,String(A/k)),f.style.setProperty(`--lift`,`${A-k}px`),f.style.setProperty(`--sun`,`${D.r-w*.2}px`);for(let e of y.querySelectorAll(`.big`)){e.style.fontSize=`100px`;let t=[...e.children].reduce((e,t)=>e+t.offsetWidth,0);e.style.fontSize=`${Math.min(100*(w-44)/t,T*.135,190)}px`}let r=x[1].querySelector(`.badge`),i=r.parentElement;O={x:i.offsetLeft+r.offsetLeft,y:i.offsetTop+r.offsetTop,r:r.offsetWidth/2},v.resize(E)},N=()=>T?e(scrollY/T,0,S):0,[P,F,I,L,R,z]=[0,0,0,0,+!!a,N()],B=e=>x[e].classList.contains(`open`),V=(e,t=!B(e))=>{let n=x[e],r=n.querySelector(`.more`),i=n.querySelector(`.story`);t&&(i.style.maxHeight=`${j-22-(A+12)-i.offsetTop}px`),n.classList.toggle(`open`,t),i.inert=!t,r.querySelector(`span`).textContent=t?`Close`:`View role`,r.setAttribute(`aria-expanded`,String(t)),r.classList.remove(`splash`),r.offsetWidth,r.classList.add(`splash`)},H=e=>scrollTo({top:e*T,behavior:a?`instant`:`smooth`}),U=t=>{let n=N(),i=Math.round(n),a=(n-z)/Math.max(t,.001);z=n,L=u(L,e(a,-6,6),1-Math.exp(-t*10)),P+=t,F+=t*.018+L*t*.22,I+=t*.22+L*t*1.1,R=Math.min(1,R+t/1.5),x.forEach((e,t)=>{let r=n-t;Math.abs(r)<1.2&&(e.style.setProperty(`--away`,r.toFixed(4)),e.style.setProperty(`--turn`,(F*360%360).toFixed(2))),e.classList.toggle(`seen`,Math.abs(r)<.6),B(t)&&Math.abs(r)>.45&&V(t,!1)});let o=n>S/2,s=o?0:l(e(n*1.2,0,1)),c=1-(1-R)**3,d=r(g.map((e,t)=>({at:t,palette:e})),n),f=e(Math.min(n,S-n)*2.5-1.2,0,1);x[1].style.setProperty(`--badge-in`,String(e(n*6-5,0,1))),v.draw({time:40+P+n*5,colours:d,ring:r(_.map((e,t)=>({at:t,palette:e})),n),sun:{x:u(D.x,O.x,s),y:u(D.y,O.y+T,s)-(o?n-S:n)*T+(1-c)*T*.4,r:u(D.r,O.r,s)},show:o?1:e(6-n*6,0,1),set:s,words:Number(o),turn:F,flow:I,thread:{from:34,to:w-34,y:j,at:e(n-1,0,S-2),beads:S-1,show:f}}),document.activeElement===C&&W||(C.value=String(e(n,1,S-1))),C.setAttribute(`aria-valuetext`,x[e(i,1,S-1)].getAttribute(`aria-label`)),y.style.setProperty(`--thread`,String(f))},W=!1;C.addEventListener(`input`,()=>{W=!0,f.classList.add(`scrub`),scrollTo({top:Number(C.value)*T,behavior:`instant`})}),C.addEventListener(`change`,()=>{W&&(W=!1,H(Math.round(N())),setTimeout(()=>{W||f.classList.remove(`scrub`)},700))}),C.addEventListener(`keydown`,t=>{let n={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[t.key];n&&(t.preventDefault(),H(e(Math.round(N())+n,1,S-1)))}),x.forEach((e,t)=>{e.querySelector(`.horizon`)?.addEventListener(`click`,e=>{e.preventDefault(),H(+(t===0))}),e.querySelector(`.more`)?.addEventListener(`click`,()=>V(t)),e.querySelector(`.face`)?.addEventListener(`click`,()=>V(t))});let G=0,K=0,q=0,J=0,Y=0,X=!1,Z=t=>{let n=t-K;K=t,q=n>30?q+1:Math.max(0,q-1),J&&++Y===45?(q>20&&(E=J,X=!0,v.resize(E)),J=q=0):!X&&!J&&q>20&&E>1&&(J=E,E=Math.max(1,E*.8),q=Y=0,v.resize(E)),U(e(n/1e3,0,.05)),G=requestAnimationFrame(Z)},Q=()=>{cancelAnimationFrame(G),a?U(1):document.hidden||(K=performance.now(),G=requestAnimationFrame(Z))};return M(),Q(),new ResizeObserver(()=>{let e=Math.round(N());M(),!W&&T&&scrollTo({top:e*T,behavior:`instant`}),a&&U(1)}).observe(p),new ResizeObserver(()=>{v.resize(E),a&&U(1)}).observe(h),document.addEventListener(`visibilitychange`,Q),a&&(addEventListener(`scroll`,()=>U(1),{passive:!0}),y.addEventListener(`click`,()=>setTimeout(()=>U(1)))),h.addEventListener(`webglcontextlost`,()=>location.reload()),matchMedia(`(max-aspect-ratio: 1/1)`).addEventListener(`change`,()=>location.reload()),!0}var p=`"Spline Sans Mono Variable", ui-monospace, monospace`,m=[1,.38,.533,.988,.596,.404,1,.847,.4],h=[`uText`,`uGlyphs`,`uSize`,`uCell`,`uGlyphCount`,`uTextAspect`,`uPlaneHeight`,`uTilt`,`uTime`,`uWaves`,`uWaveSpeed`,`uChroma`,`uBlocks`,`uColors`,`uRipples`,`uIntro`,`uWarp`];function g(e,t,n,r){let i=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!i)throw Error(`WebGL 2 is unavailable`);let a=function(e){let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,`#version 300 es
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
`]]){let i=e.createShader(n);if(e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost())throw Error(e.getShaderInfoLog(i)??`Shader failed to compile`)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t)??`Program failed to link`);return t}(i);i.useProgram(a),i.bindBuffer(i.ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),i.STATIC_DRAW);let o=i.getAttribLocation(a,`p`);i.enableVertexAttribArray(o),i.vertexAttribPointer(o,2,i.FLOAT,!1,0,0);let s=Object.fromEntries(h.map(e=>[e,i.getUniformLocation(a,e)]));i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),[t,function(){let[e,t]=[40,64],n=document.createElement(`canvas`);n.width=67*e,n.height=t;let r=n.getContext(`2d`);return r.font=`500 ${t*.74}px ${p}`,r.fillStyle=`#fff`,r.textAlign=`center`,r.textBaseline=`middle`,[...` .'\`^",:;Il!i~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$`].forEach((n,i)=>r.fillText(n,(i+.5)*e,t*.54)),n}()].forEach((e,t)=>{i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,i.createTexture()),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e),i.generateMipmap(i.TEXTURE_2D),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,t?i.LINEAR_MIPMAP_LINEAR:i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}),i.uniform1i(s.uText,0),i.uniform1i(s.uGlyphs,1),i.uniform1f(s.uGlyphCount,67),i.uniform1f(s.uWaves,.6),i.uniform1f(s.uWaveSpeed,1),i.uniform1f(s.uChroma,.35),i.uniform1f(s.uBlocks,.9),i.uniform3fv(s.uColors,m);let c=1,l=()=>{c=Math.min(devicePixelRatio||1,2);let{clientWidth:n,clientHeight:r}=e;e.width=Math.max(1,Math.round(n*c)),e.height=Math.max(1,Math.round(r*c));let a=Math.min(8,Math.max(3.5,n/130))*c;i.viewport(0,0,e.width,e.height),i.uniform2f(s.uSize,e.width,e.height),i.uniform2f(s.uCell,a*.62,a);let{height:o,ratio:l}=function(e,t){let n=Math.min(1,Math.max(0,(1-e)/.5)),r=.8+.1*n,i=t/(1+.8*n);return{height:Math.min(.62,r*e/i),ratio:i}}(e.width/e.height,t.width/t.height);i.uniform1f(s.uPlaneHeight,o),i.uniform1f(s.uTextAspect,l)},u=[],d=new Float32Array(16),f=0,g=+!n,_=+!n,v=e=>{f+=e,g=Math.max(0,g-e/.8),_=Math.max(0,_-e/2.4),u=u.filter(t=>(t.age+=e)<1.3).slice(-4)},y=()=>{d.fill(0),u.forEach(({x:e,y:t,age:n},r)=>d.set([e*c,t*c,n,1],r*4));let e=f/8*Math.PI*2;i.uniform2f(s.uTilt,Math.cos(e)*.16,Math.sin(e)*.3),i.uniform1f(s.uTime,f),i.uniform4fv(s.uRipples,d),i.uniform1f(s.uIntro,g),i.uniform1f(s.uWarp,_**3),i.drawArrays(i.TRIANGLES,0,3)},b=0,x=0,S=!0,C=e=>{v(Math.min(.05,Math.max(0,(e-x)/1e3))),x=e,y(),b=requestAnimationFrame(C)},w=()=>{cancelAnimationFrame(b),n?y():S&&(x=performance.now(),b=requestAnimationFrame(C))};l(),w(),new ResizeObserver(()=>{l(),y()}).observe(e),e.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(b),r()}),n||(new IntersectionObserver(([e])=>{S=e.isIntersecting,w()}).observe(e),e.addEventListener(`pointerdown`,t=>{let n=e.getBoundingClientRect();u.push({x:t.clientX-n.left,y:t.clientY-n.top,age:0})}))}function _(t,i,a,o,s){let c=t.getContext(`webgl`,{antialias:!1,alpha:!1,powerPreference:`high-performance`});if(!c)throw Error(`WebGL is unavailable`);let l=function(e){let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,`attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`],[e.FRAGMENT_SHADER,`precision highp float;

uniform vec2 uRes;
uniform float uTime, uScroll, uSpill;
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
  vec2 p = vec2((gl_FragCoord.x - 0.5 * uRes.x) / uRes.y, (gl_FragCoord.y - uSpill) / uRes.y);
  // The hero scrolls away and melts into a dim, grainy version of the same liquid.
  float y = p.y - uScroll;
  float show = max(smoothstep(0.0, 0.1, y), 1.0 - uShade);
  vec3 col = show < 1.0 ? frosted(p) * 0.2 : vec3(0.0);
  if (show > 0.0) col = mix(col, hero(p, y), show);
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 100.0;
  gl_FragColor = vec4(col, 1.0);
}
`]]){let i=e.createShader(n);if(e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost())throw Error(e.getShaderInfoLog(i)??`Shader failed to compile`)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t)??`Program failed to link`);return t}(c);c.useProgram(l),c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW);let u=c.getAttribLocation(l,`p`);c.enableVertexAttribArray(u),c.vertexAttribPointer(u,2,c.FLOAT,!1,0,0);let d=Object.fromEntries([`uRes`,`uTime`,`uScroll`,`uSpill`,`uShade`,`uColors`].map(e=>[e,c.getUniformLocation(l,e)])),f=0,p=0,m=[],h=[i,...a].map(e=>{let t=getComputedStyle(e);return n([1,2,3].map(e=>t.getPropertyValue(`--lava-${e}`)))}),g=Math.min(devicePixelRatio||1,1.75),_=()=>{let e=Math.max(1,Math.round(t.clientWidth*g)),n=Math.max(1,Math.round(t.clientHeight*g));f=i.offsetHeight,p=parseFloat(getComputedStyle(t).getPropertyValue(`--spill`))||0,m=[i,...a].map((e,t)=>{let n=e.getBoundingClientRect();return{at:scrollY+n.top+n.height/2,palette:h[t]}}),t.width=e,t.height=n,c.viewport(0,0,e,n)},v=0,y=()=>{let n=t.clientHeight-2*p,i=t.height/t.clientHeight;c.uniform2f(d.uRes,t.width,n*i),c.uniform1f(d.uSpill,p*i),c.uniform1f(d.uTime,40+v+scrollY*.008),c.uniform1f(d.uScroll,(n-f)/n),c.uniform1f(d.uShade,e(1-scrollY/(n*.6),0,1)),c.uniform3fv(d.uColors,r(m,scrollY+innerHeight/2)),c.drawArrays(c.TRIANGLES,0,3)},b=0,x=0,S=0,C=e=>{let t=e-x;x=e,v+=Math.min(.1,t/1e3),(S=t>30?S+1:Math.max(0,S-1))>24&&g>.8&&(g*=.8,S=0,_()),y(),b=requestAnimationFrame(C)},w=()=>{cancelAnimationFrame(b),o?y():document.hidden||(x=performance.now(),b=requestAnimationFrame(C))};_(),w();let T=new ResizeObserver(()=>{_(),y()});T.observe(t),[i,...a].forEach(e=>T.observe(e)),document.addEventListener(`visibilitychange`,w),o&&addEventListener(`scroll`,y,{passive:!0}),t.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(b),s()})}var v=document.documentElement,y=e=>document.querySelector(e),b=[...document.querySelectorAll(`.job`)],x=matchMedia(`(prefers-reduced-motion: reduce)`).matches,S=()=>{v.classList.remove(`gl`),v.classList.add(`no-gl`)};try{let e=new Image;e.src=`/assets/name-M9532-BD.png`,await Promise.all([e.decode(),document.fonts.load(`500 48px ${p}`).catch(()=>void 0)]),matchMedia(`(max-width: 860px) and (min-height: 501px) and (max-aspect-ratio: 1/1)`).matches&&await f(b,x).catch(e=>(console.warn(`Showing the plain phone view instead.`,e),!1))||_(y(`.lava`),y(`.hero`),b,x,S),g(y(`.name`),e,x,S),v.classList.add(`gl`)}catch(e){console.warn(`Showing the static header instead.`,e),S()}(function(e){let n=new Set,r=()=>{let t=e.some(e=>n.has(e)&&(e.classList.contains(`open`)||getComputedStyle(e.querySelector(`.more`)).display===`none`));document.documentElement.classList.toggle(`reading`,t)},i=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:r}of e)n[r?`add`:`delete`](t.parentElement),t.parentElement.classList.toggle(`seen`,r);r()},{rootMargin:`-6% 0px`});for(let n of e){let e=n.querySelector(`.more`),a=e.querySelector(`span`),o=n.querySelector(`h3`).textContent;e.insertAdjacentHTML(`afterbegin`,t(n.dataset.object)),e.hidden=!1,n.classList.add(`folds`),i.observe(n.querySelector(`.text`)),n.addEventListener(`click`,({target:t})=>{if(!(t instanceof Element&&t.closest(`.more, .object, .title`))||getComputedStyle(e).display===`none`)return;let i=n.classList.toggle(`open`);a.textContent=i?`Close`:`View role`,e.setAttribute(`aria-expanded`,String(i)),e.classList.remove(`splash`),e.offsetWidth,e.classList.add(`splash`),r(),e.setAttribute(`aria-label`,`${o}: ${i?`close`:`view role`}`)})}})(b),function(t,n){if(n)return;let r=t.map(e=>{let t=e.querySelector(`.title span`);return t.style.setProperty(`--rise`,`0`),{job:e,name:t,badge:e.querySelector(`.badge`),rest:e.querySelector(`.rest`),closed:0,p:NaN,turn:0,x:0,y:0,visible:!1}}),i=matchMedia(`(max-width: 860px) and (min-height: 501px), (max-aspect-ratio: 1/1)`),a;addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(a={x:e.clientX,y:e.clientY})},{passive:!0});let o=0,s=0,c=scrollY,l=t=>{let n=e((t-s)/1e3,0,.05);s=t;let u=scrollY-c;c=scrollY;let d=1-Math.exp(-n*9),f=r.filter(e=>e.visible),p=f.map(({job:e,badge:t,rest:n})=>({job:e.getBoundingClientRect(),badge:t?.getBoundingClientRect(),rest:n.offsetHeight}));f.forEach((t,r)=>{let o=p[r];o.rest&&t.closed&&i.matches||(t.closed=o.job.height);let s=((t,n,r)=>e((t+n/2-r/2)/((r+n)/2),-1,1))(o.job.top,t.closed,innerHeight);t.p=Number.isNaN(t.p)?s:t.p+(s-t.p)*d,t.turn=(t.turn+14*n+u*.09)%360;let c=(t,n,r)=>e((t-n-r/2)/400,-1,1);t.x+=((a&&o.badge?c(a.x,o.badge.left,o.badge.width):0)-t.x)*d,t.y+=((a&&o.badge?c(a.y,o.badge.top,o.badge.height):0)-t.y)*d;let{style:l}=t.job;l.setProperty(`--p`,t.p.toFixed(4)),l.setProperty(`--turn`,t.turn.toFixed(2)),l.setProperty(`--x`,t.x.toFixed(3)),l.setProperty(`--y`,t.y.toFixed(3))}),o=f.length?requestAnimationFrame(l):0},u=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:n}of e)r.find(({job:e})=>e===t).visible=n;o||=(s=performance.now(),c=scrollY,requestAnimationFrame(l))}),d=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:n}of e)n&&(t.querySelector(`span`).style.setProperty(`--rise`,`1`),d.unobserve(t))},{threshold:.35});r.forEach(({job:e,name:t})=>{u.observe(e),d.observe(t.parentElement)})}(b,x);