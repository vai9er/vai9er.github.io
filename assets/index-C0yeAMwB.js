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
  </svg>`},n=e=>e.flatMap(e=>[1,3,5].map(t=>parseInt(e.trim().slice(t,t+2),16)/255));function r(t,n){let r=t.findIndex(e=>e.at>n);if(r===0)return t[0].palette;if(r<0)return t.at(-1).palette;let[i,s]=[t[r-1],t[r]],c=e(((n-i.at)/(s.at-i.at)-.25)/.5,0,1),l=c*c*(3-2*c);return l===0||l===1?l?s.palette:i.palette:[0,3,6].filter(e=>e<i.palette.length).flatMap(e=>function(e,t,n){let[r,i,s]=o(e),[c,l,u]=o(t),d=(u-s+Math.PI*3)%(Math.PI*2)-Math.PI;return function(e,t,n){let[r,i]=[t*Math.cos(n),t*Math.sin(n)],o=(e+.3963377774*r+.2158037573*i)**3,s=(e-.1055613458*r-.0638541728*i)**3,c=(e-.0894841775*r-1.291485548*i)**3;return[a(4.0767416621*o-3.3077115913*s+.2309699292*c),a(-1.2684380046*o+2.6097574011*s-.3413193965*c),a(-.0041960863*o-.7034186147*s+1.707614701*c)]}(r+(c-r)*n,i+(l-i)*n,s+d*n)}(i.palette.slice(e,e+3),s.palette.slice(e,e+3),l))}var i=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,a=t=>e(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055,0,1);function o(e){let[t,n,r]=e.map(i),a=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*r),o=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*r),s=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*r),c=1.9779984951*a-2.428592205*o+.4505937099*s,l=.0259040371*a+.7827717662*o-.808675766*s;return[.2104542553*a+.793617785*o-.0040720468*s,Math.hypot(c,l),Math.atan2(l,c)]}var s=[1,.75,.55,.4],c=e=>[...e].sort((e,t)=>e-t)[e.length>>1]??0,l=new Set,u=s[0];function d(e){l.add(e),e(u)}function f(){let[e,t,n,r]=[0,0,0,performance.now()],i=[];addEventListener(`scroll`,()=>{r=performance.now(),i=[]},{passive:!0}),document.addEventListener(`visibilitychange`,()=>{n=0,i=[]});let a=o=>{if(n&&o-r>1e3&&i.push(o-n),n=o,i.length===40){let n=c(i);i=[];let a=function(e,t,n){return t&&n>t*.85?{step:e-1,done:!0}:n<=22||e===s.length-1?{step:e,done:n>22}:{step:e+1,done:!1}}(e,t,n);if(t=a.step>e?n:0,a.step!==e){e=a.step,u=s[e];for(let e of l)e(u);r=o}if(a.done)return}requestAnimationFrame(a)};requestAnimationFrame(a)}function p(e,t,n){let r=e.createProgram(),i=[[e.VERTEX_SHADER,`#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0); }`],[e.FRAGMENT_SHADER,t]].map(([t,n])=>{let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),e.attachShader(r,i),i});if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(i.map(t=>e.getShaderInfoLog(t)).find(Boolean)??e.getProgramInfoLog(r)??`Program failed to link`);return{at:Object.fromEntries(n.map(t=>[t,e.getUniformLocation(r,t)])),use:()=>e.useProgram(r),draw:()=>e.drawArrays(e.TRIANGLES,0,3)}}function m(e,t,n,r){let i=e.createFramebuffer(),a=n.map(()=>e.createTexture()),[o,s]=[0,0];return{resize(c,l){(c!==o||l!==s)&&([o,s]=[c,l],e.bindFramebuffer(e.FRAMEBUFFER,i),a.forEach((i,a)=>{e.activeTexture(e.TEXTURE0+t+a),e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,n[a][0],o,s,0,e.RGBA,n[a][1],null);for(let[t,n]of[[e.TEXTURE_MIN_FILTER,r],[e.TEXTURE_MAG_FILTER,r],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,t,n);e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+a,e.TEXTURE_2D,i,0)}),e.drawBuffers(a.map((t,n)=>e.COLOR_ATTACHMENT0+n)),e.bindFramebuffer(e.FRAMEBUFFER,null))},begin(){e.bindFramebuffer(e.FRAMEBUFFER,i),e.viewport(0,0,o,s)}}}function h(e){e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight)}function g(e,t){let[n,r]=[e.clientWidth,e.clientHeight].map(e=>Math.max(1,Math.round(e*t)));e.width!==n&&(e.width=n),e.height!==r&&(e.height=r)}function _(e){let t=p(e,`#version 300 es
precision highp float;

// Slow liquid colour on black. It has no fine detail, so it is worked out small and enlarged; see lava.ts.
// uFrame: the lava's own coordinates at the bottom left, then how far they run. One unit is a screen's height.
uniform vec4 uFrame;
uniform vec2 uSize;
uniform float uTime;
uniform vec3 uColors[3];
out vec4 result;

void main() {
  vec2 p = uFrame.xy + gl_FragCoord.xy / uSize * uFrame.zw;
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
  result = vec4(hue * smoothstep(0.3, 0.86, n), 1.0);
}
`,[`uFrame`,`uSize`,`uTime`,`uColors`]),n=m(e,0,[[e.RGB10_A2,e.UNSIGNED_INT_2_10_10_10_REV]],e.LINEAR),[r,i]=[1,1];return{resize(e,t){[r,i]=[Math.max(1,Math.ceil(e/3)),Math.max(1,Math.ceil(t/3))],n.resize(r,i)},draw(a,o,s){t.use(),n.begin(),e.uniform4f(t.at.uFrame,...a),e.uniform2f(t.at.uSize,r,i),e.uniform1f(t.at.uTime,o),e.uniform3fv(t.at.uColors,s),t.draw()}}}var[v,y]=[.34,.84],b=(e,t=1)=>`rgb(${e.map(e=>Math.round(Math.min(1,e*t)*255)).join(` `)})`,x=e=>{let t=document.createElement(`canvas`);return t.className=e,t};function S(e,t,n){let r=document.createElement(`div`);r.className=`sun`,r.setAttribute(`aria-hidden`,`true`),r.style.setProperty(`--rim`,b(n));let[i,a,o]=[document.createElement(`div`),x(`bands`),x(`words`)];i.className=`disk`,r.append(i,a,o);let s=[t.slice(0,3),t.slice(3,6),t.slice(6,9)],c=[...s,s[1].map((e,t)=>e*.55+s[0][t]*.25)],l=()=>{let t=o.getContext(`2d`),r=o.width/2;t.font=`400 ${r*.089}px Righteous, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=b(n);let i=2*Math.PI*r*.92,a=`${e.toUpperCase()}  ·  `,s=e=>[...e].map(e=>t.measureText(e).width*1.27),c=e=>e.reduce((e,t)=>e+t,0),l=a.repeat(Math.max(1,Math.round(i/(c(s(a))+a.length*r*.0154)))),u=s(l),d=(i-c(u))/u.length,f=d/2;[...l].forEach((e,n)=>{t.setTransform(1,0,0,1,r,r),t.rotate((f+u[n]/2)/i*Math.PI*2),t.translate(0,-r*.915),t.scale(1.27,1),t.fillText(e,0,0),f+=u[n]+d})};return{element:r,resize(e){let t=Math.min(devicePixelRatio||1,2);r.style.setProperty(`--r`,`${e}px`),o.width=o.height=Math.round(2*e*t),a.width=a.height=Math.round(2*e*y*t),l()},draw(e){let t=a.getContext(`2d`),n=a.width/2,r=n/y,i=t.createRadialGradient(n,n,v*r,n,n,n),o=e-Math.floor(e);for(let t=-1;t<6;t++){let n=c[((t-Math.floor(e))%4+4)%4],r=(e,n)=>{let r=(t+o+e)/6;r>=0&&r<=1&&i.addColorStop(r,n)};r(.075,`#000`);for(let e of[.1,.3,.5,.7,.9])r(e,b(n,.74+.34*Math.sin(e*Math.PI)));r(.925,`#000`)}let l=(e,r)=>{t.fillStyle=r,t.beginPath(),t.arc(n,n,e,0,Math.PI*2),t.fill()};l(n,i),l((v+.025)*r,`#000`),l((v-.022)*r,b(s[2]))},turn(e){o.style.rotate=`${-e*360%360}deg`},set(e){a.style.opacity=o.style.opacity=String(1-e),i.style.opacity=String(1-.28*e)}}}var C=e=>e*e*(3-2*e),w=(e,t,n)=>e+(t-e)*n,T=(e,t)=>getComputedStyle(e).getPropertyValue(t).trim();async function E(i,a){var o;let s=document.documentElement,c=document.querySelector(`.hero`),l=document.querySelector(`.lava`),u=l.cloneNode(),f=[c,...i,c].map(e=>n([1,2,3].map(t=>T(e,`--lava-${t}`))));await document.fonts.load(`400 40px Righteous`);let m=function(e){let t=e.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`high-performance`});if(!t)throw Error(`WebGL 2 is unavailable`);let n=_(t),r=p(t,`#version 300 es
precision highp float;

// Everything the deck draws behind its pictures and words: the lava, enlarged, and the thread of beads.
// Lengths are CSS pixels from the top left.
uniform sampler2D uLava;
uniform vec2 uRes;
uniform float uScale, uTop, uTime;
// The brightest of the lava's colours.
uniform vec3 uLit;
uniform vec4 uThread;
uniform vec2 uBeads;
out vec4 result;

const float PI = 3.14159265;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 pos = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uScale + vec2(0.0, uTop);
  vec3 col = texture(uLava, gl_FragCoord.xy / uRes).rgb;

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
    vec3 fill = mix(uLit, vec3(1.0), smoothstep(3.0, 14.0, ball));
    col = mix(col, fill, smoothstep(soft, -soft, goo) * uBeads.y);
  }

  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 100.0;
  result = vec4(col, 1.0);
}
`,[`uLava`,`uRes`,`uScale`,`uTop`,`uTime`,`uLit`,`uThread`,`uBeads`]),{at:i}=r,a=0,o=1;return{canvas:e,resize(t){o=t,a=parseFloat(getComputedStyle(e).getPropertyValue(`--spill`))||0,g(e,o),n.resize(e.clientWidth,e.clientHeight)},draw(s){let[c,l]=[e.width/o,e.height/o],u=l-2*a;n.draw([-c/u/2,1-(s.top+l)/u,c/u,l/u],s.time,s.colours),h(t),r.use(),t.uniform1i(i.uLava,0),t.uniform2f(i.uRes,e.width,e.height),t.uniform1f(i.uScale,o),t.uniform1f(i.uTop,s.top),t.uniform1f(i.uTime,s.time),t.uniform3f(i.uLit,s.colours[6],s.colours[7],s.colours[8]);let{from:d,to:f,y:p,at:m,beads:g,show:_}=s.thread;t.uniform4f(i.uThread,d,f,p,m),t.uniform2f(i.uBeads,g,_),r.draw()}}}(u),v=[`Where I’ve been`,`Back to the top`].map(e=>S(e,f[0],n([`#ffe9c4`])));await Promise.all([...i[0].querySelectorAll(`img`)].map(async e=>{e.loading=`eager`,await e.decode().catch(()=>void 0)}));let y=(o=document.createElement(`main`),o.className=`deck`,o.innerHTML=i.map(e=>{let n=e.dataset.object,r=e.querySelector(`.title`).textContent,i=e.querySelector(`.rest > div`),[a,...o]=i.querySelector(`.meta`).textContent.split(`, `),s=i.cloneNode(!0);return s.querySelector(`.meta`).remove(),`<section class="page job-page" data-object="${n}" aria-label="${e.querySelector(`h3`).textContent}">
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
    <label class="thread"><span class="said">Jobs</span><input type="range" min="1" max="${i.length}" step="0.01" value="1" /></label>`,o);s.classList.add(`decked`),l.replaceWith(u),document.querySelector(`main`).replaceWith(y),c.id=`top`,c.classList.add(`page`);let b=c.querySelector(`.down`);b.className=`horizon`,b.setAttribute(`aria-label`,`Where I’ve been`),b.textContent=``;let x=[c,...y.querySelectorAll(`.page`)],E=x.length-1,D=y.querySelector(`.thread input`);v.forEach((e,t)=>x[t?E:0].prepend(e.element));let O=x.map(e=>[...e.querySelectorAll(`.links, .links a, .object, .big i, .line, .end-page h2`)]),k=x.map(e=>[...e.querySelectorAll(`.orbit, .tools, .tool img`)]),A=x.map(()=>({away:``,turn:``})),[j,M]=[0,0],N=Math.min(devicePixelRatio||1,2),P={x:0,y:0,r:0},F=P,I=x[1].querySelector(`.badge`),[L,R]=[0,0],z=0,B=0,V=()=>{j=s.clientWidth,M=c.offsetHeight;let t=Math.min(j*.462,M*.268,340),n=M-(2*t+Math.min(M*.135,190)+190);L=2*t+e(n*.5,14,96),R=Math.min(j*.4,M*.23,240)+14,P={x:j/2,y:M+j*.2,r:Math.min(j*.68,M*.42)};for(let e of v)e.resize(P.r),e.draw(B);z=M-30,s.style.setProperty(`--disc`,`${L}px`),s.style.setProperty(`--small`,String(R/L)),s.style.setProperty(`--lift`,`${R-L}px`),s.style.setProperty(`--sun`,`${P.r-j*.2}px`);for(let e of y.querySelectorAll(`.big`)){e.style.fontSize=`100px`;let t=[...e.children].reduce((e,t)=>e+t.offsetWidth,0);e.style.fontSize=`${Math.min(100*(j-44)/t,M*.135,190)}px`}let r=I.parentElement;F={x:r.offsetLeft+I.offsetLeft,y:r.offsetTop+I.offsetTop,r:I.offsetWidth/2},m.resize(N)},H=()=>M?e(scrollY/M,0,E):0,[U,W,G,K]=[0,0,0,H()],q=!0,ee=0,te=x.map(()=>0),ne=e=>x[e].classList.contains(`open`),J=(e,t=!ne(e))=>{let n=x[e],r=n.querySelector(`.more`),i=n.querySelector(`.story`);t&&(i.style.maxHeight=`${z-22-(R+12)-i.offsetTop}px`),n.classList.toggle(`open`,t),i.inert=!t,r.querySelector(`span`).textContent=t?`Close`:`View role`,r.setAttribute(`aria-expanded`,String(t)),r.classList.remove(`splash`),r.offsetWidth,r.classList.add(`splash`)},Y=e=>scrollTo({top:e*M,behavior:a?`instant`:`smooth`}),X=t=>{let{top:n}=u.getBoundingClientRect(),i=H(),a=Math.round(i);q=Math.abs(i-a)<.004;let o=(i-K)/Math.max(t,.001);if(K=i,G=w(G,e(o,-6,6),1-Math.exp(-t*10)),U+=t,W+=t*.018+G*t*.22,q&&(te[a]+=t*13),x.forEach((e,t)=>{let n=i-t;if(Math.abs(n)<1.2){let e={away:n.toFixed(4),turn:(te[t]%360).toFixed(2)};if(e.away!==A[t].away)for(let n of O[t])n.style.setProperty(`--away`,e.away);if(e.turn!==A[t].turn)for(let n of k[t])n.style.setProperty(`--turn`,e.turn);A[t]=e}e.classList.toggle(`seen`,q&&t===a),q?t===a&&U-ee>.15&&e.querySelector(`.badge`)?.classList.add(`met`):ee=U,ne(t)&&Math.abs(n)>.45&&J(t,!1)}),i<1.2){let t=C(e(i*1.2,0,1)),[n]=v;n.element.style.transform=`translate(${(F.x-P.x)*t}px, ${(F.y+M-P.y)*t}px) scale(${w(1,F.r/P.r,t)})`,n.element.style.opacity=String(e(6-i*6,0,1)),n.set(t),I.style.opacity=String(e(i*6-5,0,1))}let s=i<1?v[0]:i>E-1?v[1]:void 0;s?.turn(W),s&&q&&(B+=t*.22,s.draw(B));let c=r(f.map((e,t)=>({at:t,palette:e})),i),l=e(Math.min(i,E-i)*2.5-1.2,0,1);m.draw({time:40+U+i*5,colours:c,top:n,thread:{from:34,to:j-34,y:z,at:e(i-1,0,E-2),beads:E-1,show:l}});let d=e(i,1,E-1).toFixed(2);d===re||document.activeElement===D&&Z||(D.value=re=d);let p=x[e(a,1,E-1)].getAttribute(`aria-label`);D.getAttribute(`aria-valuetext`)!==p&&D.setAttribute(`aria-valuetext`,p)},Z=!1,re=``;D.addEventListener(`input`,()=>{Z=!0,s.classList.add(`scrub`),scrollTo({top:Number(D.value)*M,behavior:`instant`})}),D.addEventListener(`change`,()=>{Z&&(Z=!1,Y(Math.round(H())),setTimeout(()=>{Z||s.classList.remove(`scrub`)},700))}),D.addEventListener(`keydown`,t=>{let n={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[t.key];n&&(t.preventDefault(),Y(e(Math.round(H())+n,1,E-1)))}),x.forEach((e,t)=>{e.querySelector(`.horizon`)?.addEventListener(`click`,e=>{e.preventDefault(),Y(+(t===0))}),e.querySelector(`.more`)?.addEventListener(`click`,()=>J(t)),e.querySelector(`.face`)?.addEventListener(`click`,()=>J(t))});let Q=0,$=0,ie=t=>{let n=t-$;$=t,X(e(n/1e3,0,.05)),Q=requestAnimationFrame(ie)},ae=()=>{cancelAnimationFrame(Q),a?X(1):document.hidden||($=performance.now(),Q=requestAnimationFrame(ie))};return V(),d(e=>{N=Math.min(devicePixelRatio||1,2)*e,m.resize(N),X(+!!a)}),ae(),new ResizeObserver(()=>{let e=Math.round(H());V(),!Z&&M&&scrollTo({top:e*M,behavior:`instant`}),a&&X(1)}).observe(c),new ResizeObserver(()=>{m.resize(N),X(+!!a)}).observe(u),document.addEventListener(`visibilitychange`,ae),a&&(addEventListener(`scroll`,()=>X(1),{passive:!0}),y.addEventListener(`click`,()=>setTimeout(()=>X(1)))),u.addEventListener(`webglcontextlost`,()=>location.reload()),matchMedia(`(max-aspect-ratio: 1/1)`).addEventListener(`change`,()=>location.reload()),!0}var D=`"Spline Sans Mono Variable", ui-monospace, monospace`,O=[1,.38,.533,.988,.596,.404,1,.847,.4];function k(e,t,n,r,i=()=>!1){let a=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!a)throw Error(`WebGL 2 is unavailable`);let o=p(a,`#version 300 es
precision highp float;
// Adapted from ASCII Text, with the entrance of Warp Text, by React Bits (reactbits.dev). Licence: LICENSE.md in this folder.
// Which character stands in each cell, and the colour behind it. One pixel here is one cell; ascii.frag draws them.
#define RIPPLES 4
#define WARP 0.4
uniform sampler2D uText;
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
uniform vec4 uRipples[RIPPLES];
uniform float uIntro;
uniform float uWarp; // 1 when the page opens, easing to 0
layout(location = 0) out vec4 under;
layout(location = 1) out vec4 glyph; // which character, and how strong it is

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
  vec2 cell = floor(gl_FragCoord.xy);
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

  under = base;
  glyph = vec4(index / 255.0, max(content * (1.0 - decoding * 0.35), ring * 0.75), 0.0, 1.0);
}
`,[`uText`,`uSize`,`uCell`,`uGlyphCount`,`uTextAspect`,`uPlaneHeight`,`uTilt`,`uTime`,`uWaves`,`uWaveSpeed`,`uChroma`,`uRipples`,`uIntro`,`uWarp`]),s=p(a,`#version 300 es
precision highp float;
// Adapted from ASCII Text, with the entrance of Warp Text, by React Bits (reactbits.dev). Licence: LICENSE.md in this folder.
// Draws the characters that cells.frag has picked.
uniform sampler2D uGlyphs;
uniform sampler2D uUnder;
uniform sampler2D uGlyph;
uniform vec2 uSize;
uniform vec2 uCell;
uniform float uGlyphCount;
uniform float uBlocks;
uniform vec3 uColors[3];
uniform float uIntro;
out vec4 fragColor;

void main() {
  vec2 pixel = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 at = pixel / uCell;
  vec2 local = fract(at);
  vec4 base = texelFetch(uUnder, ivec2(at), 0);
  vec2 glyph = texelFetch(uGlyph, ivec2(at), 0).rg;

  // The steps between cells would otherwise look like huge jumps, and pick a blurred copy of the characters.
  vec2 across = vec2(1.0 / (uCell.x * uGlyphCount), 0.0);
  float mask = textureGrad(uGlyphs, vec2((floor(glyph.x * 255.0 + 0.5) + local.x) / uGlyphCount, local.y), across, vec2(0.0, 1.0 / uCell.y)).a;
  float glyphAlpha = mask * glyph.y;

  float spread = length((pixel - uSize * 0.5) / (uSize * 0.5)) * 0.7071;
  vec3 tint = mix(mix(uColors[0], uColors[1], smoothstep(0.0, 0.5, spread)), uColors[2], smoothstep(0.5, 1.0, spread));
  float blockAlpha = base.a * uBlocks * (1.0 - uIntro);
  vec3 under = base.rgb * uBlocks * (1.0 - uIntro);
  vec3 color = mix(under, abs(tint - under), glyphAlpha);
  float alpha = max(blockAlpha, glyphAlpha);
  color = clamp(color, 0.0, 1.0);
  fragColor = vec4(color, alpha);
}
`,[`uGlyphs`,`uUnder`,`uGlyph`,`uSize`,`uCell`,`uGlyphCount`,`uBlocks`,`uColors`,`uIntro`]),c=m(a,2,[[a.RGBA8,a.UNSIGNED_BYTE],[a.RGBA8,a.UNSIGNED_BYTE]],a.NEAREST);a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),[t,function(){let[e,t]=[40,64],n=document.createElement(`canvas`);n.width=67*e,n.height=t;let r=n.getContext(`2d`);return r.font=`500 ${t*.74}px ${D}`,r.fillStyle=`#fff`,r.textAlign=`center`,r.textBaseline=`middle`,[...` .'\`^",:;Il!i~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$`].forEach((n,i)=>r.fillText(n,(i+.5)*e,t*.54)),n}()].forEach((e,t)=>{a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,a.createTexture()),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,e),a.generateMipmap(a.TEXTURE_2D),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,t?a.LINEAR_MIPMAP_LINEAR:a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}),o.use(),a.uniform1i(o.at.uText,0),a.uniform1f(o.at.uGlyphCount,67),a.uniform1f(o.at.uWaves,.6),a.uniform1f(o.at.uWaveSpeed,1),a.uniform1f(o.at.uChroma,.35),s.use(),a.uniform1i(s.at.uGlyphs,1),a.uniform1i(s.at.uUnder,2),a.uniform1i(s.at.uGlyph,3),a.uniform1f(s.at.uGlyphCount,67),a.uniform1f(s.at.uBlocks,.9),a.uniform3fv(s.at.uColors,O);let l=1,u=1,f=()=>{l=Math.min(devicePixelRatio||1,2)*Math.max(.5,u),g(e,l);let n=Math.min(8,Math.max(3.5,e.clientWidth/130))*l;c.resize(Math.ceil(e.width/(n*.62))+1,Math.ceil(e.height/n)+1);let{height:r,ratio:i}=function(e,t){let n=Math.min(1,Math.max(0,(1-e)/.5)),r=.8+.1*n,i=t/(1+.8*n);return{height:Math.min(.62,r*e/i),ratio:i}}(e.width/e.height,t.width/t.height);for(let{use:t,at:r}of[o,s])t(),a.uniform2f(r.uSize,e.width,e.height),a.uniform2f(r.uCell,n*.62,n);o.use(),a.uniform1f(o.at.uPlaneHeight,r),a.uniform1f(o.at.uTextAspect,i)},_=[],v=new Float32Array(16),y=0,b=+!n,x=+!n,S=e=>{y+=e,b=Math.max(0,b-e/.8),x=Math.max(0,x-e/2.4),_=_.filter(t=>(t.age+=e)<1.3).slice(-4)},C=()=>{v.fill(0),_.forEach(({x:e,y:t,age:n},r)=>v.set([e*l,t*l,n,1],r*4));let e=y/8*Math.PI*2;o.use(),c.begin(),a.uniform2f(o.at.uTilt,Math.cos(e)*.16,Math.sin(e)*.3),a.uniform1f(o.at.uTime,y),a.uniform4fv(o.at.uRipples,v),a.uniform1f(o.at.uIntro,b),a.uniform1f(o.at.uWarp,x**3),o.draw(),h(a),s.use(),a.uniform1f(s.at.uIntro,b),s.draw()},w=0,T=0,E=!0,k=e=>{i()||(S(Math.min(.05,Math.max(0,(e-T)/1e3))),C()),T=e,w=requestAnimationFrame(k)},A=()=>{cancelAnimationFrame(w),n?C():E&&(T=performance.now(),w=requestAnimationFrame(k))};d(e=>{u=e,f(),C()}),A(),new ResizeObserver(()=>{f(),C()}).observe(e),e.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(w),r()}),n||(new IntersectionObserver(([e])=>{E=e.isIntersecting,A()}).observe(e),e.addEventListener(`pointerdown`,t=>{let n=e.getBoundingClientRect();_.push({x:t.clientX-n.left,y:t.clientY-n.top,age:0})}))}function A(t,i,a,o,s){let c=t.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`high-performance`});if(!c)throw Error(`WebGL 2 is unavailable`);let l=_(c),u=p(c,`#version 300 es
precision highp float;

uniform sampler2D uLava;
// Where the lava's picture starts and how far it runs; see lava.frag.
uniform vec4 uFrame;
uniform vec2 uRes;
uniform float uTime, uScroll, uSpill;
// The front page's shade behind the name and links: 1 in full, 0 for bare lava.
uniform float uShade;
out vec4 result;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec3 lava(vec2 p) { return texture(uLava, (p - uFrame.xy) / uFrame.zw).rgb; }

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
  result = vec4(col, 1.0);
}
`,[`uLava`,`uFrame`,`uRes`,`uTime`,`uScroll`,`uSpill`,`uShade`]),{at:f}=u,m=0,v=0,y=[],b=[i,...a].map(e=>{let t=getComputedStyle(e);return n([1,2,3].map(e=>t.getPropertyValue(`--lava-${e}`)))}),x=1,S=1,C=()=>{let{clientWidth:e,clientHeight:n}=t;g(t,S*Math.min(devicePixelRatio||1,1.75,Math.sqrt(36e5/(e*n||1)))),m=i.offsetHeight,v=parseFloat(getComputedStyle(t).getPropertyValue(`--spill`))||0,y=[i,...a].map((e,t)=>{let n=e.getBoundingClientRect();return{at:scrollY+n.top+n.height/2,palette:b[t]}}),x=n-2*v||1,l.resize(e+.18*x,n+.18*x)},w=0,T=()=>{let n=t.height/(x+2*v),i=40+w+scrollY*.008,a=t.width/(x*n),o=[-a/2-.09,-v/x-.09,a+.18,1+2*v/x+.18];l.draw(o,i,r(y,scrollY+innerHeight/2)),h(c),u.use(),c.uniform1i(f.uLava,0),c.uniform4f(f.uFrame,...o),c.uniform2f(f.uRes,t.width,x*n),c.uniform1f(f.uSpill,v*n),c.uniform1f(f.uTime,i),c.uniform1f(f.uScroll,(x-m)/x),c.uniform1f(f.uShade,e(1-scrollY/(x*.6),0,1)),u.draw()},E=0,D=0,O=e=>{let t=e-D;D=e,w+=Math.min(.1,t/1e3),T(),E=requestAnimationFrame(O)},k=()=>{cancelAnimationFrame(E),o?T():document.hidden||(D=performance.now(),E=requestAnimationFrame(O))};d(e=>{S=e,C(),T()}),k();let A=new ResizeObserver(()=>{C(),T()});A.observe(t),[i,...a].forEach(e=>A.observe(e)),document.addEventListener(`visibilitychange`,k),o&&addEventListener(`scroll`,T,{passive:!0}),t.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(E),s()})}var j={next:[`Next.js`,.98],typescript:[`TypeScript`,.9],java:[`Java`,1.03],spring:[`Spring`,1],react:[`React`,1.22],csharp:[`C#`,.95],dotnet:[`.NET`,1.22],c:[`C`,.86],linux:[`Linux`,1.04],bash:[`Bash`,1.01],python:[`Python`,.99],pyats:[`pyATS`,1.28],gdb:[`GDB`,1.2],grpc:[`gRPC`,1.28],docker:[`Docker`,1.28],docusaurus:[`Docusaurus`,1.17],springboot:[`Spring Boot`,1.05]},M={clients:[`next`,`typescript`,`java`,`spring`,`react`,`csharp`,`dotnet`],"catalyst-9600":[`c`,`linux`,`bash`,`python`,`pyats`,`gdb`],artemis:[`csharp`,`dotnet`,`grpc`,`typescript`,`docker`],python:[`python`],laptop:[`docusaurus`,`python`,`react`],cards:[`java`,`springboot`]},N=75,P=e=>{let t=e*Math.PI/180;return`${(100+N*Math.sin(t)).toFixed(2)} ${(100-N*Math.cos(t)).toFixed(2)}`},F=new Map([...`<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0">
<symbol id="tool-next" viewBox="-0.01 0.01 24 24"><path d="M18.67 21.98a12 12 0 1 1 1.27-.98L9.21 7.2H7.2v9.6h1.62V9.25zm-3.34-8.53 1.6 2.06V7.2h-1.6z"/></symbol>
<symbol id="tool-typescript" viewBox="0 0 24 24"><path d="M1.13 0C.5 0 0 .5 0 1.13v21.75C0 23.5.5 24 1.13 24h21.75c.62 0 1.12-.5 1.12-1.12V1.13C24 .5 23.5 0 22.88 0zm17.36 9.75q.91 0 1.63.11a6 6 0 0 1 1.3.34v2.46a4 4 0 0 0-.64-.36 5 5 0 0 0-.72-.26 6 6 0 0 0-1.42-.2q-.45 0-.82.08a2 2 0 0 0-.63.25q-.25.16-.39.37a1 1 0 0 0-.14.49q0 .3.16.53.15.23.44.44c.29.21.42.28.7.41q.4.21.92.42.71.3 1.27.63t.96.75.61.96q.22.54.22 1.25 0 .99-.38 1.66a3 3 0 0 1-1 1.08 4 4 0 0 1-1.5.6q-.84.18-1.78.18a10 10 0 0 1-1.84-.17 6 6 0 0 1-1.52-.49v-2.63a5 5 0 0 0 3.24 1.2q.5 0 .87-.09.38-.09.63-.25.24-.15.37-.38a1 1 0 0 0-.08-1.09 2 2 0 0 0-.53-.5 6 6 0 0 0-.8-.44l-1.02-.44a5 5 0 0 1-2.05-1.4 3 3 0 0 1-.68-2q0-.93.37-1.6.37-.65 1-1.08a5 5 0 0 1 1.48-.63 8 8 0 0 1 1.77-.2m-15.11.19h9.56v2.16H9.5v9.65H6.79V12.1H3.38z"/></symbol>
<symbol id="tool-java" viewBox="17.98 1.59 92.07 124.82"><g stroke="currentColor" stroke-width="1.8"><path d="M47.62 98.12c-19.2 5.36 11.67 16.44 36.11 5.97-4-1.56-6.87-3.35-6.87-3.35-10.9 2.06-15.95 2.22-25.85 1.09-8.16-.93-3.4-3.71-3.4-3.71M80.8 87.66c-14.45 2.78-22.8 2.69-33.36 1.6-8.17-.85-2.82-4.8-2.82-4.8-21.14 7.01 11.77 14.97 41.3 6.33-3.13-1.1-5.12-3.13-5.12-3.13m11.31-60.57S49.4 37.74 69.8 61.26c6.03 6.94-1.58 13.17-1.58 13.17s15.3-7.89 8.27-17.78c-6.56-9.21-11.59-13.79 15.64-29.58m10 81.14s3.53 2.9-3.88 5.16c-14.1 4.27-58.71 5.56-71.1.17-4.45-1.94 3.9-4.63 6.53-5.2 2.73-.59 4.3-.48 4.3-.48-4.95-3.48-32.01 6.85-13.74 9.82 49.82 8.07 90.81-3.64 77.9-9.47M85 77.9c2.4-1.64 5.7-3.06 5.7-3.06s-9.42 1.69-18.81 2.48c-11.5.96-23.82 1.15-30.01.32-14.65-1.96 8.03-7.34 8.03-7.34s-8.81-.6-19.64 4.64C17.45 81.14 61.96 83.96 85 77.9m5.6 15.14c-.1.3-.46.62-.46.62 31.27-8.22 19.78-28.98 4.82-23.73-1.3.47-2 1.54-2 1.54s.83-.33 2.68-.72c7.56-1.57 18.39 10.12-5.03 22.3M64.19 70.07c-4.61-10.43-20.26-19.55 0-35.56C89.47 14.56 76.5 1.59 76.5 1.59c5.23 20.6-18.45 26.83-27 39.66C43.67 50 52.35 59.4 64.2 70.07m27.27 51.75c-19.18 3.6-42.85 3.19-56.88.87 0 0 2.87 2.38 17.64 3.33 22.48 1.44 57-.8 57.82-11.43 0 0-1.57 4.03-18.57 7.23"/></g></symbol>
<symbol id="tool-spring" viewBox="-0.01 0.01 24.01 23.99"><path d="M21.85 1.42a11 11 0 0 1-1.28 2.24A11.97 11.97 0 1 0 3.85 20.78l.45.4a11.95 11.95 0 0 0 19.63-8.3c.34-3.02-.57-6.87-2.08-11.46M5.58 20.87a1.02 1.02 0 1 1-.15-1.43 1.04 1.04 0 0 1 .15 1.43m16.2-3.58c-2.94 3.93-9.26 2.6-13.29 2.8 0 0-.71.04-1.43.14 0 0 .27-.12.62-.24 2.84-1 4.17-1.19 5.9-2.08 3.24-1.65 6.47-5.28 7.11-9.04-1.23 3.6-4.99 6.72-8.4 7.98-2.34.86-6.56 1.7-6.56 1.7l-.17-.1c-2.87-1.4-2.97-7.63 2.27-9.63 2.3-.89 4.47-.4 6.96-.98 2.64-.62 5.7-2.6 6.94-5.19 1.38 4.17 3.06 10.64.05 14.64"/></symbol>
<symbol id="tool-react" viewBox="0 1.31 24 21.38"><path d="M14.23 12A2.24 2.24 0 0 1 12 14.24 2.24 2.24 0 0 1 9.76 12a2.24 2.24 0 0 1 2.23-2.23A2.24 2.24 0 0 1 14.23 12m2.65-10.69c-1.35 0-3.1.96-4.89 2.63-1.78-1.66-3.54-2.6-4.89-2.6q-.61 0-1.1.27c-1.38.8-1.69 3.27-.98 6.37C1.98 8.92 0 10.42 0 12c0 1.6 1.99 3.1 5.04 4.03-.7 3.12-.39 5.6 1 6.38q.47.29 1.1.28c1.34 0 3.1-.96 4.88-2.63 1.78 1.66 3.54 2.6 4.89 2.6q.61 0 1.1-.27c1.38-.79 1.69-3.26.98-6.36C22.02 15.1 24 13.59 24 12s-1.99-3.1-5.04-4.03c.7-3.1.39-5.58-1-6.38a2 2 0 0 0-1.08-.28m0 1.1q.33 0 .55.13c.67.38.96 1.83.73 3.7q-.08.7-.25 1.44-1.45-.36-3.1-.53a24 24 0 0 0-2.04-2.45c1.6-1.48 3.09-2.3 4.1-2.3zm-9.78.01c1.02 0 2.52.81 4.11 2.28A23 23 0 0 0 9.2 7.15q-1.66.17-3.11.53-.17-.73-.25-1.42c-.23-1.86.05-3.32.71-3.7q.3-.14.56-.13zM12 5.47q.67.71 1.36 1.57a30 30 0 0 0-2.71 0A19 19 0 0 1 12 5.47m0 2.63q1.11 0 2.2.1a26 26 0 0 1 2.2 3.8 27 27 0 0 1-2.19 3.82 26 26 0 0 1-4.41 0 27 27 0 0 1-2.2-3.8A25 25 0 0 1 9.79 8.2q1.1-.1 2.21-.1m-3.63.25a26 26 0 0 0-1.34 2.34 21 21 0 0 1-.68-1.95q.96-.22 2.02-.39m7.26 0a22 22 0 0 1 2 .4q-.27.94-.66 1.92a23 23 0 0 0-1.34-2.32m3.06.68q.72.23 1.37.5c1.74.74 2.86 1.7 2.86 2.47-.01.77-1.13 1.74-2.86 2.48q-.63.26-1.36.5-.42-1.46-1.1-2.99.67-1.53 1.09-2.96m-13.4 0q.42 1.45 1.1 2.98a23 23 0 0 0-1.08 2.97 14 14 0 0 1-1.37-.5c-1.74-.74-2.86-1.7-2.86-2.48 0-.76 1.12-1.74 2.86-2.47q.64-.27 1.35-.5m11.68 4.28q.4.99.68 1.95-.96.25-2.02.4a26 26 0 0 0 1.34-2.35m-9.94.02a23 23 0 0 0 1.34 2.32 22 22 0 0 1-2-.39 22 22 0 0 1 .65-1.93zm10.89 2.99q.17.75.25 1.42c.23 1.87-.05 3.32-.71 3.71q-.23.14-.56.13c-1.01 0-2.52-.8-4.11-2.28q1.03-1.08 2.02-2.44 1.66-.18 3.11-.54m-11.83.01q1.45.36 3.1.53 1 1.36 2.04 2.45c-1.6 1.48-3.09 2.3-4.1 2.3q-.34-.02-.56-.14c-.67-.38-.96-1.83-.73-3.7q.08-.7.25-1.44m4.56.64a30 30 0 0 0 2.7 0q-.66.86-1.34 1.57-.68-.71-1.36-1.57"/></symbol>
<symbol id="tool-csharp" viewBox="10 2.2 107.94 123.7"><path d="m117.5 33.5.3-.2c-.6-1.1-1.5-2.1-2.4-2.6L67.1 2.9c-.8-.5-1.9-.7-3.1-.7s-2.3.3-3.1.7l-48 27.9c-1.7 1-2.9 3.5-2.9 5.4v55.7c0 1.1.2 2.3.9 3.4l-.2.1c.5.8 1.2 1.5 1.9 1.9l48.2 27.9c.8.5 1.9.7 3.1.7s2.3-.3 3.1-.7l48-27.9c1.7-1 2.9-3.5 2.9-5.4V36.1c.1-.8 0-1.7-.4-2.6m-53.5 70c-21.8 0-39.5-17.7-39.5-39.5S42.2 24.5 64 24.5c14.7 0 27.5 8.1 34.3 20l-13 7.5A24.4 24.4 0 0 0 64 39.5c-13.5 0-24.5 11-24.5 24.5s11 24.5 24.5 24.5c9.1 0 17.1-5 21.3-12.4l12.9 7.6A39.5 39.5 0 0 1 64 103.5M115 62h-3.2l-.9 4h4.1v5h-5l-1.2 6h-4.9l1.2-6h-3.8l-1.2 6h-4.8l1.2-6H94v-5h3.5l.9-4H94v-5h5.3l1.2-6h4.9l-1.2 6h3.8l1.2-6h4.8l-1.2 6h2.2zm-12.7 4h3.8l.9-4h-3.8z"/></symbol>
<symbol id="tool-dotnet" viewBox="0 7.53 24 8.94"><g stroke="currentColor" stroke-width="0.12"><path d="M24 8.77h-2.47v7.57h-1.42V8.77h-2.47V7.53H24zm-6.85 7.57h-4.82V7.53h4.63v1.24h-3.2v2.5h2.95v1.23h-2.96v2.6h3.4zm-6.71 0H8.88l-4.1-6.48a3 3 0 0 1-.26-.5H4.5q.04.28.04 1.2v5.77H3.16v-8.8h1.66l3.96 6.32q.26.39.32.54h.03a8 8 0 0 1-.06-1.18V7.53h1.37zm-8.7-.7a.87.83 0 0 1-.87.83.87.83 0 0 1-.87-.83.87.83 0 0 1 .87-.83.87.83 0 0 1 .87.83"/></g></symbol>
<symbol id="tool-c" viewBox="1.02 0 21.95 24.01"><path d="M16.6 9.2s-.36-3.3-3.63-3.4C9.69 5.73 8 8.29 8 11.96s1.86 6.6 5.05 6.6 3.53-3.67 3.53-3.67l6.1.36s.37 3.31-2.19 5.84c-2.55 2.52-5.69 2.94-7.88 2.92s-5.22.03-8.16-2.97c-2.93-3.01-3.43-5.93-3.43-8.8s.55-6.67 4.05-9.55A11 11 0 0 1 12.25 0C22.3 0 22.97 9.26 22.97 9.26z"/></symbol>
<symbol id="tool-linux" viewBox="2.12 0 19.77 24"><path d="m12.5 0-.48.02c-4.22.33-3.1 4.8-3.17 6.3A5.4 5.4 0 0 1 7.8 9.34a15 15 0 0 0-2.71 4.52 5.4 5.4 0 0 0-.29 2.49l-.1.13c-.27.27-.46.6-.67.84-.2.2-.49.27-.8.4-.31.14-.66.27-.86.68q-.15.3-.14.6 0 .31.06.54c.06.4.12.73.04.97q-.37 1-.1 1.48c.17.34.53.47.93.6.81.2 1.91.14 2.78.6.92.47 1.86.68 2.61.48a1.8 1.8 0 0 0 1.21-.95c.59 0 1.23-.27 2.26-.33.7-.06 1.58.26 2.58.2.02.13.06.2.11.33a1.9 1.9 0 0 0 1.89 1.07 3.5 3.5 0 0 0 2.26-1.3c.63-.77 1.68-1.09 2.38-1.5.34-.2.62-.48.64-.86.03-.4-.2-.81-.71-1.38v-.1c-.17-.2-.25-.53-.34-.92-.09-.4-.18-.79-.5-1.05-.05-.05-.12-.06-.18-.13a.4.4 0 0 0-.2-.07 5.4 5.4 0 0 0-.17-3.69 13 13 0 0 0-2.17-3.48c-.8-1-1.58-1.96-1.56-3.37.02-2.15.23-6.13-3.55-6.14m.53 3.4h.02q.3 0 .58.2.28.22.44.54c.1.26.16.46.16.72l.01-.06v.1-.04a2 2 0 0 1-.16.7 1 1 0 0 1-.21.34l-.09-.04c-.1-.05-.2-.06-.28-.13l-.22-.07c.05-.06.14-.13.18-.2q.07-.2.09-.4v-.02a1 1 0 0 0-.06-.4c-.05-.13-.1-.2-.19-.33q-.12-.12-.26-.13h-.02q-.14-.01-.26.13a1 1 0 0 0-.2.33 1 1 0 0 0-.1.4v.02l.02.27-.6-.2-.02-.2V4.9a2 2 0 0 1 .15-.77q.13-.33.43-.54a1 1 0 0 1 .6-.2m-2.96.06h.04a.7.7 0 0 1 .4.14q.21.2.34.46.13.28.15.67v.35l-.08.02-.4.2q.03-.14 0-.26v-.02c0-.13-.03-.2-.07-.33a1 1 0 0 0-.17-.27.3.3 0 0 0-.18-.06h-.02q-.11 0-.19.13a1 1 0 0 0-.12.27 1 1 0 0 0-.02.33v.02c0 .13.03.2.08.33q.06.18.16.27l.04.02c-.07.06-.12.07-.18.14l-.13.07-.28-.4a2 2 0 0 1-.15-.67 2 2 0 0 1 .08-.67 1.4 1.4 0 0 1 .28-.54q.19-.2.42-.2m1.37 1.71c.33 0 .73.07 1.22.4.29.2.52.27 1.05.47q.38.2.48.4V6.3a.6.6 0 0 1 .02.47c-.13.31-.52.65-1.07.85-.27.13-.5.33-.77.46-.28.14-.59.3-1.01.27a1 1 0 0 1-.45-.07l-.32-.2c-.2-.13-.37-.33-.62-.46-.4-.25-.62-.52-.69-.71q-.1-.4.2-.6c.22-.14.38-.28.48-.34l.17-.13c.18-.2.44-.47.85-.6q.2-.07.46-.07m2.8 2.14c.36 1.42 1.2 3.48 1.74 4.47.28.54.85 1.66 1.1 3.03q.23 0 .51.06c.65-1.67-.54-3.46-1.09-3.96-.22-.2-.23-.34-.12-.34a6 6 0 0 1 1.65 2.76q.21.8.02 1.67.1.05.2.07c1.03.53 1.41.93 1.23 1.53v-.04h-.19c.15-.47-.19-.82-1.07-1.22-.91-.4-1.65-.34-1.77.46l-.02.14-.2.06a1.8 1.8 0 0 0-.8 1.19 10 10 0 0 0-.2 1.87c-.02.33-.17.84-.32 1.35-1.5 1.07-3.58 1.54-5.35.33a3 3 0 0 0-.4-.53 2 2 0 0 0-.28-.33q.27 0 .47-.07a.6.6 0 0 0 .31-.33c.1-.27 0-.7-.34-1.17s-.94-1-1.8-1.52q-.92-.6-1.14-1.4a3 3 0 0 1-.02-1.64A10 10 0 0 1 7.64 11c.1-.07.03.13-.41.97-.4.75-1.14 2.5-.12 3.86a8 8 0 0 1 .64-2.88c.57-1.28 1.75-3.5 1.84-5.27l.29.2c.22.14.38.34.59.47q.3.31.87.33l.11.01c.42 0 .73-.13 1-.27.3-.13.52-.33.74-.4.47-.13.84-.4 1.05-.7m2.19 8.96c.03.6.34 1.25.88 1.38.59.13 1.43-.34 1.79-.77h.21c.32-.02.58 0 .85.26.2.2.3.53.4.88.08.4.15.78.4 1.06.49.53.65.91.64 1.14v.02-.02c-.02.27-.19.4-.5.6-.63.4-1.75.71-2.46 1.57a3 3 0 0 1-2.04 1.19 1.5 1.5 0 0 1-1.57-.9c-.21-.4-.12-1.03.05-1.7.18-.66.43-1.34.46-1.89q.04-1.08.2-1.81c.12-.47.3-.8.64-.99zm-10.82.05.16.01q.55.11 1.02.76l.91 1.66c.25.53.76 1.07 1.2 1.64.43.6.76 1.13.72 1.57-.05.75-.48 1.15-1.12 1.3a3.7 3.7 0 0 1-2.4-.47c-.97-.53-2.12-.46-2.85-.6q-.55-.1-.73-.4c-.1-.2-.11-.6.13-1.23.11-.34.03-.76-.03-1.12-.05-.4-.08-.71.04-.94.16-.34.4-.4.7-.53.29-.14.63-.2.9-.47h.01c.26-.27.45-.6.67-.84.19-.2.38-.34.66-.34m7.16-9.08c-.43.2-.94.54-1.49.54-.54 0-.97-.27-1.28-.47l-.37-.33c-.16-.14-.14-.33-.07-.33.1.01.12.13.2.2.1.06.21.2.35.33.3.2.68.47 1.17.47s1.05-.27 1.4-.47l.65-.47c.15-.13.15-.26.28-.26.12.01.03.13-.15.33a8 8 0 0 1-.69.47m-1.07-1.6v-.02q0-.03.03-.05.12-.05.26 0c.06 0 .16.07.15.14 0 .05-.09.06-.14.06q-.07-.01-.14-.06c-.05-.02-.14-.01-.16-.07m-.55 0c-.02.06-.12.05-.17.07s-.08.07-.14.07c-.05 0-.13-.02-.13-.07-.01-.07.08-.14.15-.14q.13-.05.25 0 .04.01.03.05z"/></symbol>
<symbol id="tool-bash" viewBox="1.5 0.01 21 23.99"><path d="M21.04 4.9 13.46.4a2.9 2.9 0 0 0-2.92 0L2.96 4.9A3 3 0 0 0 1.5 7.5v9c0 1.07.56 2.06 1.46 2.6l7.58 4.5a2.9 2.9 0 0 0 2.92 0l7.58-4.5a3 3 0 0 0 1.46-2.6v-9c0-1.07-.56-2.06-1.46-2.6m-5.87 14.05.01.64q-.01.14-.1.2l-.4.22q-.09.04-.1-.08l-.01-.64c-.33.14-.66.17-.87.08q-.06-.03-.04-.14l.14-.58q0-.08.06-.12l.04-.03h.06q.36.1.8-.1c.36-.19.6-.55.6-.91q.02-.48-.62-.47c-.55 0-1.06-.1-1.07-.92 0-.67.34-1.36.9-1.8l-.02-.65q.01-.14.11-.2l.38-.24q.1-.04.1.1l.01.64q.41-.15.73-.08.08.02.05.15l-.15.58-.06.11-.04.03h-.06c-.1-.01-.33-.06-.7.12a.9.9 0 0 0-.51.78c0 .3.15.39.68.4.7 0 1 .31 1 1.02a2.5 2.5 0 0 1-.92 1.89m3.97-1.1q.01.11-.05.15l-1.92 1.17q-.09.04-.1-.06v-.5q.01-.07.1-.11l1.88-1.13q.09-.04.1.05zM20.46 6.8l-7.17 4.42c-.9.53-1.55 1.11-1.55 2.2v8.82c0 .65.26 1.07.66 1.19a2.3 2.3 0 0 1-1.6-.3l-7.57-4.49a2.5 2.5 0 0 1-1.2-2.14v-9c0-.88.46-1.7 1.2-2.14L10.8.86a2.3 2.3 0 0 1 2.4 0l7.57 4.5a2.5 2.5 0 0 1 1.17 1.73c-.25-.53-.82-.68-1.48-.3"/></symbol>
<symbol id="tool-python" viewBox="0.12 0 23.76 24"><path d="M11.86 0q-1.48.01-2.74.23C6.7.66 6.26 1.56 6.26 3.21v2.18h5.73v.73H4.1c-1.66 0-3.12 1-3.58 2.9a10.7 10.7 0 0 0 0 5.82c.41 1.7 1.38 2.9 3.05 2.9h1.97v-2.61a3.64 3.64 0 0 1 3.57-3.56h5.72c1.6 0 2.86-1.3 2.86-2.9V3.2c0-1.55-1.3-2.72-2.86-2.98A18 18 0 0 0 11.86 0m-3.1 1.76a1.09 1.09 0 0 1 0 2.18A1.1 1.1 0 0 1 7.7 2.85c0-.6.48-1.1 1.07-1.1m9.66 4.37v2.54a3.67 3.67 0 0 1-3.58 3.63H9.12a2.9 2.9 0 0 0-2.86 2.91v5.45c0 1.55 1.35 2.47 2.86 2.91a9.6 9.6 0 0 0 5.72 0c1.44-.41 2.86-1.25 2.86-2.9v-2.19H12v-.73h8.58c1.66 0 2.28-1.16 2.86-2.9.6-1.8.57-3.52 0-5.82-.41-1.66-1.2-2.9-2.86-2.9zm-3.22 13.8a1.1 1.1 0 0 1 1.08 1.1c0 .6-.48 1.09-1.08 1.09-.59 0-1.07-.5-1.07-1.1s.48-1.08 1.07-1.08"/></symbol>
<symbol id="tool-pyats" viewBox="18 42.62 1167.07 403.38"><g stroke="currentColor" stroke-width="18"><path d="M1069.9 44.1c-54.4 4.5-88.2 38.5-88.4 88.9-.1 45.5 16.4 61.8 86.5 85.5 61.2 20.7 75.8 33.7 73.7 65.8-3.1 49-64.9 68.3-123.7 38.7-8.1-4.1-25.3-15.1-26.4-16.9-1.4-2.2-2.6-.9-10 11.3-8.9 14.6-8.6 13.3-3.8 17.2 36.8 30.6 91.4 42.4 135.4 29.3 6.8-2 25.6-10.9 28-13.2.7-.7 3.6-2.9 6.3-4.9 36-26.2 48-75.6 27.8-114.1-11.7-22.3-31.1-34.3-83.4-51.6-56.8-18.8-69.9-29-69.9-54 .1-50.6 62.2-69.2 115.8-34.7 9 5.8 7.7 6.4 16.7-7.4l7.5-11.5-2.7-2.2c-18.7-15.3-64.2-30.9-79.3-27.1-.3 0-4.8.4-10.1.9m-477.3 5.7-16.9 5.7L518.8 210C487.6 295 462 364.8 462 365.2c0 .5 6.2.8 13.9.8h13.9l5.6-15.3c3.1-8.3 11.1-30.3 17.9-48.7l12.3-33.5 60.6-.3 60.5-.2 7.6 22.2c4.2 12.3 11.7 34.3 16.8 49l9.1 26.8h39.7l-45.1-134.3c-24.7-73.8-49.1-146.2-54-161-5.1-15.1-9.5-26.7-10.1-26.6-.7 0-8.8 2.6-18.1 5.7m21.8 120.8c13.4 40.1 24.3 73 24.2 73.2-.2.1-23.5.1-51.9 0l-51.5-.3 26.4-72c14.6-39.6 26.7-72.6 27-73.4.8-2.3.6-2.9 25.8 72.5M735.7 62.2c-3.2 6.8-5.7 12.6-5.7 13 0 .5 21.2.8 47 .8h47v290h37V76l46.3-.2 46.2-.3.3-12.8.3-12.7H741.3zm-631.2 79.4C71.6 145 41.4 157 23.8 173.7l-5.8 5.6V446h36v-47c0-25.9.2-47 .3-47 .2 0 4.7 2.2 10 4.9 83.8 42.6 153.5-15 142.8-118-7.2-68.4-43.9-103.3-102.6-97.3M121 167c33.4 6.3 50.9 54.1 43.1 117.5-7.2 57.6-48.9 76-102.9 45.3l-7.2-4.2V183l4.7-3c15.9-10.1 45.2-16.2 62.3-13m144.7-19.8-17.8 6 .3 83.1.3 83.2 2.3 6.2c15.9 42.5 69.3 56.3 130.3 33.7 8.1-3 15-5.4 15.4-5.4 2.2 0-1.5 46.4-4.6 57.5-3.7 13.3-16.3 25.8-32.9 32.6l-4.5 1.8h26.7l26.8.1 4.5-5.7c18-22.7 19.8-40.7 19.3-192.3l-.3-101.5-18.2-.3-18.3-.2-.2 89.7-.3 89.8-11 5.7c-49.4 25.6-94.6 11-97.9-31.7-.3-3.3-.5-40.3-.5-82.3-.1-41.9-.4-76.2-.8-76.1-.5 0-8.8 2.8-18.6 6.1"/></g></symbol>
<symbol id="tool-gdb" viewBox="2.7 -70.8 195.7 72.3"><path d="M62.2-34.7L62.2-7.1Q57.3-2.9 51.3-0.7Q45.3 1.5 38.8 1.5Q33.8 1.5 29.2 0.2Q24.6-1.1 20.6-3.4Q16.6-5.8 13.3-9.1Q10-12.4 7.6-16.4Q5.3-20.5 4-25.1Q2.7-29.7 2.7-34.7Q2.7-39.7 4-44.3Q5.3-48.9 7.6-52.9Q10-56.9 13.3-60.2Q16.6-63.5 20.6-65.9Q24.6-68.2 29.2-69.5Q33.8-70.8 38.8-70.8Q45.3-70.8 51.3-68.6Q57.3-66.4 62.2-62.2L54.9-50Q51.7-53.2 47.6-55.1Q43.4-56.9 38.8-56.9Q34.2-56.9 30.2-55.1Q26.2-53.4 23.1-50.4Q20.1-47.4 18.4-43.3Q16.6-39.3 16.6-34.7Q16.6-30.1 18.4-26Q20.1-22 23.1-18.9Q26.2-15.9 30.2-14.2Q34.2-12.4 38.8-12.4Q41.5-12.4 43.9-13Q46.4-13.7 48.7-14.8L48.7-34.7L62.2-34.7M131.1-35Q131.1-30.2 129.9-25.7Q128.6-21.2 126.3-17.4Q124-13.5 120.8-10.3Q117.7-7.1 113.8-4.8Q109.9-2.5 105.4-1.2Q100.9 0 96.1 0L75 0L75-70L96.1-70Q100.9-70 105.4-68.8Q109.9-67.5 113.8-65.2Q117.7-62.9 120.8-59.7Q124-56.5 126.3-52.7Q128.6-48.8 129.9-44.3Q131.1-39.8 131.1-35M117.1-35Q117.1-39.4 115.5-43.2Q113.8-47 111-49.8Q108.1-52.7 104.3-54.3Q100.4-56 96.1-56L89.1-56L89.1-14L96.1-14Q100.4-14 104.3-15.6Q108.1-17.3 111-20.1Q113.8-23 115.5-26.8Q117.1-30.7 117.1-35M198.4-21Q198.4-16.7 196.7-12.8Q195.1-9 192.2-6.2Q189.4-3.3 185.5-1.7Q181.7 0 177.4 0L142.4 0L142.4-70L177.4-70Q181.7-70 185.5-68.4Q189.4-66.7 192.2-63.8Q195.1-61 196.7-57.2Q198.4-53.4 198.4-49Q198.4-47.1 197.8-45Q197.3-43 196.3-41.1Q195.4-39.2 194-37.6Q192.6-36 191-35Q192.7-34.1 194-32.5Q195.4-30.9 196.4-29Q197.4-27.1 197.9-25Q198.4-22.9 198.4-21M156.4-28L156.4-14L177.4-14Q178.9-14 180.1-14.6Q181.4-15.1 182.3-16Q183.3-17 183.8-18.3Q184.4-19.5 184.4-21Q184.4-22.5 183.8-23.7Q183.3-25 182.3-26Q181.4-26.9 180.1-27.4Q178.9-28 177.4-28L156.4-28M156.4-56L156.4-42L177.4-42Q178.9-42 180.1-42.5Q181.4-43.1 182.3-44Q183.3-45 183.8-46.3Q184.4-47.6 184.4-49Q184.4-50.5 183.8-51.8Q183.3-53 182.3-54Q181.4-54.9 180.1-55.5Q178.9-56 177.4-56"/></symbol>
<symbol id="tool-grpc" viewBox="0 38.03 128 51.94"><g stroke="currentColor" stroke-width="1.6"><path d="M8.84 38.03 0 46.93l8.94 8.84 3.46-3.5-3.13.01-5.4-5.35 5.36-5.4h3.13zm3.52 3.5.71.7.72-.71zm.71.7L9.04 46.3l8.1-.03zm4.07 4.04.6.6-.61.62 11.41-.04-.63-.63.58-.59zm11.35-.04 4.17-.01-2.09-2.07 2.29-.01 2.7 2.67-2.69 2.7h-2.24l2.5 2.49 5.18-5.22-5.22-5.19zm2.14 3.29-.02-.02-.01.02zm-.02-.02 2.05-2.07-4.12.02zm-13.48-2.01-8.08.03 4.06 4.03zm-4.02 4.06-.71.72h1.43zm102.38-7.7q-3.77 0-7 1.33a17 17 0 0 0-5.58 3.7 17 17 0 0 0-3.7 5.61 19 19 0 0 0-1.34 7.12q0 3.87 1.34 7.11a17 17 0 0 0 3.7 5.61 17 17 0 0 0 5.58 3.7 18 18 0 0 0 10.99.86 17 17 0 0 0 3.5-1.31 13 13 0 0 0 2.9-1.98 13 13 0 0 0 2.12-2.44l-2.82-2q-.95 1.47-2.07 2.46a10 10 0 0 1-2.4 1.55q-1.26.57-2.57.8a15 15 0 0 1-2.65.25q-3.24 0-5.83-1.2a13 13 0 0 1-4.36-3.2 14 14 0 0 1-2.75-4.65 16 16 0 0 1-.95-5.56q0-2.91.95-5.56a14 14 0 0 1 2.75-4.66 13.2 13.2 0 0 1 10.19-4.4q1.34 0 2.67.39a13 13 0 0 1 2.51 1q1.17.63 2.08 1.43.9.82 1.43 1.63l3-2.25a12.7 12.7 0 0 0-5.39-4.1 17 17 0 0 0-6.3-1.24m-71.52.85v33.81h3.43V62.8h5.73l9.27 15.71h4.2l-9.74-16.04q4.2-.39 6.42-2.8a8.5 8.5 0 0 0 2.22-5.94q0-4.54-2.98-6.78-2.99-2.25-8.15-2.25zm28.55 0v33.81h3.44V62.8h6.4q5.15 0 8.13-2.27 3-2.26 2.99-6.8t-2.99-6.78-8.14-2.25zM47.4 47.86h6.11q2.3 0 3.9.45 1.59.45 2.55 1.26a5 5 0 0 1 1.38 1.9q.44 1.06.43 2.26 0 1.24-.43 2.32a4.6 4.6 0 0 1-1.38 1.86q-.96.78-2.56 1.26t-3.89.48h-6.1zm28.56 0h5.54q2.28 0 3.89.45 1.59.45 2.55 1.26t1.38 1.9a6 6 0 0 1 .44 2.26q0 1.24-.44 2.32a4.6 4.6 0 0 1-1.38 1.86q-.96.78-2.55 1.26-1.6.48-3.9.48h-5.53zm-53.29 7.73q-2.48 0-4.56.89a11 11 0 0 0-3.58 2.45 12 12 0 0 0-2.37 3.68q-.86 2.1-.86 4.54t.91 4.53a11 11 0 0 0 2.48 3.6 12 12 0 0 0 3.7 2.37q2.13.86 4.57.86a11.5 11.5 0 0 0 4.63-.95 8.6 8.6 0 0 0 3.72-3.25h.1v4q0 1.83-.46 3.42a7 7 0 0 1-1.48 2.8 7 7 0 0 1-2.7 1.88q-1.66.7-4.05.7-2.73 0-4.95-1.13a10 10 0 0 1-3.6-2.98l-2.34 2.48a14 14 0 0 0 4.77 3.4q2.62 1.09 5.97 1.09 3.78 0 6.12-1.15a10 10 0 0 0 3.65-2.86 10 10 0 0 0 1.76-3.77q.45-2.05.46-3.87V56.16H31.4v3.73h-.1a11 11 0 0 0-2.05-2.13 11 11 0 0 0-2.22-1.31 10 10 0 0 0-2.25-.67 13 13 0 0 0-2.12-.19m.38 2.87q1.95 0 3.53.69A8 8 0 0 1 29.26 61a8 8 0 0 1 1.67 2.72 10 10 0 0 1 .57 3.32 9 9 0 0 1-.6 3.53 8 8 0 0 1-1.83 2.7 9 9 0 0 1-2.75 1.74 9 9 0 0 1-3.27.63 8 8 0 0 1-3.27-.7 9 9 0 0 1-2.63-1.86 9 9 0 0 1-1.76-2.72 9 9 0 0 1-.65-3.32 9 9 0 0 1 .65-3.32A9 9 0 0 1 17.15 61a9 9 0 0 1 2.63-1.86 8 8 0 0 1 3.27-.7"/></g></symbol>
<symbol id="tool-docker" viewBox="1.46 24 124.94 80.4"><path d="M124.8 52.1c-4.3-2.5-10-2.8-14.8-1.4-.6-5.2-4-9.7-8-12.9l-1.6-1.3-1.4 1.6c-2.7 3.1-3.5 8.3-3.1 12.3.3 2.9 1.2 5.9 3 8.3-1.4.8-2.9 1.9-4.3 2.4-2.8 1-5.9 2-8.9 2H79V49H66V24H51v12H26v13H13v14H1.8l-.2 1.5c-.5 6.4.3 12.6 3 18.5l1.1 2.2.1.2c7.9 13.4 21.7 19 36.8 19 29.2 0 53.3-13.1 64.3-40.6 7.4.4 15-1.8 18.6-8.9l.9-1.8zM28 39h10v11H28zm13.1 44.2c0 1.7-1.4 3.1-3.1 3.1s-3.1-1.4-3.1-3.1 1.4-3.1 3.1-3.1c1.7.1 3.1 1.4 3.1 3.1M28 52h10v11H28zm-13 0h11v11H15zm27.7 50.2c-15.8-.1-24.3-5.4-31.3-12.4 2.1.1 4.1.2 5.9.2 1.6 0 3.2 0 4.7-.1 3.9-.2 7.3-.7 10.1-1.5 2.3 5.3 6.5 10.2 14 13.8zM51 63H40V52h11zm0-13H40V39h11zm13 13H53V52h11zm0-13H53V39h11zm0-13H53V26h11zm13 26H66V52h11zM38.8 81.2c-.2-.1-.5-.2-.8-.2-1.2 0-2.2 1-2.2 2.2s1 2.2 2.2 2.2 2.2-1 2.2-2.2c0-.3-.1-.6-.2-.8-.2.3-.4.5-.8.5a.9.9 0 0 1-.9-.9c.1-.4.3-.7.5-.8"/></symbol>
<symbol id="tool-docusaurus" viewBox="0 1.8 24 20.4"><path d="M2.46 22.2h12.32a2.5 2.5 0 0 0 2.37-1.85h.08a.6.6 0 0 0 .62-.61.6.6 0 0 0-.62-.61h-.08l-.01-.05a.6.6 0 0 0 .38-.57.6.6 0 0 0-.62-.62.6.6 0 0 0-.37.13l-.04-.04a.6.6 0 0 0 .12-.37c0-.67-.92-.86-1.18-.24l-.05-.01v-.08a.6.6 0 0 0-.61-.62.6.6 0 0 0-.62.62h-.1a.62.62 0 0 0-1.02 0h-.72v-2.46h2.46q.17 0 .33-.05a.3.3 0 1 0 .53-.3l.02-.02a.3.3 0 0 0 .19.06c.33 0 .43-.46.11-.6l.01-.02H16a.3.3 0 0 0 .3-.3.3.3 0 0 0-.3-.31h-.04v-.02c.32-.13-.03-.75-.31-.53l-.02-.02a.3.3 0 0 0 .06-.19c-.01-.32-.45-.41-.59-.12a1 1 0 0 0-.32-.04h-2.14a2.5 2.5 0 0 1 2.13-1.23h7.38V9.89l-8.61-.54a1.3 1.3 0 0 1-1.23-1.3c0-.7.54-1.27 1.23-1.31l8.61-.54V4.97a2.47 2.47 0 0 0-2.46-2.46H8.62l-.31-.53a.36.36 0 0 0-.62 0l-.3.53-.31-.53a.36.36 0 0 0-.62 0l-.3.53-.31-.53a.36.36 0 0 0-.62 0l-.3.53h-.01L4.4 2a.35.35 0 0 0-.6.16l-.17.63L3 2.62a.36.36 0 0 0-.43.43l.17.64-.63.17a.36.36 0 0 0-.16.6l.51.5v.01l-.53.3a.36.36 0 0 0 0 .62l.53.31-.53.3a.36.36 0 0 0 0 .63l.53.3-.53.31a.36.36 0 0 0 0 .62l.53.3-.53.31a.36.36 0 0 0 0 .62l.53.3-.53.31a.36.36 0 0 0 0 .62l.53.3-.53.31a.36.36 0 0 0 0 .62l.53.3-.53.31a.36.36 0 0 0 0 .62l.53.3-.53.31a.36.36 0 0 0 0 .62l.53.3-.53.31a.36.36 0 0 0 0 .62l.53.3-.53.32a.36.36 0 0 0 0 .61l.53.3-.53.32a.36.36 0 0 0 0 .61l.53.3-.53.32a.36.36 0 0 0 0 .61l.53.31a2.5 2.5 0 0 1-2.13-1.23A2.5 2.5 0 0 0 0 19.74a2.47 2.47 0 0 0 2.46 2.46m19.7-5.2v2.74a2.47 2.47 0 0 1-2.47 2.46h1.23a2.5 2.5 0 0 0 2.39-1.85h.08a.6.6 0 0 0 .61-.61.6.6 0 0 0-.61-.61h-.08l-.02-.05a.6.6 0 0 0 .38-.57.6.6 0 0 0-.61-.62.6.6 0 0 0-.38.13l-.04-.04a.6.6 0 0 0 .13-.37.6.6 0 0 0-.62-.61m-4.07 2.62h2.22q.11 0 .12.12a.12.12 0 0 1-.12.12h-2.22zm-.33-1.23h2.55q.11 0 .12.12a.12.12 0 0 1-.12.12h-2.55zm-1.03-1.24h3.58q.11.01.12.13a.12.12 0 0 1-.12.12h-3.47l-.1-.24m3.58-.98h-6.16a.13.13 0 0 1-.12-.12q0-.12.12-.13h6.16q.11.01.12.13a.12.12 0 0 1-.12.12m1.84-3.82v2.47q.18 0 .34-.05a.3.3 0 1 0 .52-.3l.02-.03a.3.3 0 0 0 .19.07.3.3 0 0 0 .3-.3.3.3 0 0 0-.18-.3v-.02h.05a.3.3 0 0 0 .3-.3.3.3 0 0 0-.3-.31h-.04l-.01-.03a.31.31 0 0 0-.12-.59.3.3 0 0 0-.19.07l-.02-.02a.3.3 0 0 0 .07-.19c-.01-.32-.46-.41-.6-.12a1 1 0 0 0-.32-.05zM16.1 14.7h4.21q.11.01.12.13a.12.12 0 0 1-.12.12h-4.45l.07-.19zm.45-1.2h3.76q.11 0 .12.12a.12.12 0 0 1-.12.12h-3.77zm5.6-6.23c-.38.01-.56.4-.72.73-.16.35-.3.58-.5.57-.24 0-.37-.27-.5-.55-.17-.32-.36-.68-.74-.66-.38 0-.56.34-.72.63-.17.31-.28.5-.5.5-.24-.02-.37-.23-.51-.48-.17-.27-.36-.58-.74-.57-.36.01-.54.3-.7.54-.17.26-.3.42-.52.41-.24 0-.37-.18-.51-.39-.16-.23-.35-.49-.73-.48-.36.02-.54.25-.7.45s-.27.34-.52.33a.13.13 0 0 0-.13.13q.02.1.12.12c.37.01.56-.22.73-.43.14-.18.27-.34.51-.35s.35.14.52.37c.16.23.34.49.7.5.39.01.57-.27.73-.53.15-.22.27-.42.51-.43.22 0 .34.17.51.46.16.27.34.57.72.59.38.01.57-.32.73-.62.14-.26.27-.5.5-.5.23-.01.34.19.51.52.16.32.34.67.72.69h.02c.38 0 .55-.38.71-.72.14-.3.28-.57.5-.58zM7.4 6.51a.3.3 0 0 1-.31-.3.9.9 0 0 0-.93-.93c-.53-.01-.89.43-.92.92-.01.17-.14.3-.3.3a.3.3 0 0 1-.31-.3 1.54 1.54 0 0 1 3.07 0 .3.3 0 0 1-.3.3m9.84-2.3a.3.3 0 0 1 .3.3.3.3 0 0 1-.3.3.3.3 0 0 1-.3-.3.3.3 0 0 1 .3-.3m2.46-.16a.3.3 0 0 1 .3.3.3.3 0 0 1-.3.31.3.3 0 0 1-.3-.3.3.3 0 0 1 .3-.31"/></symbol>
<symbol id="tool-springboot" viewBox="0 1.22 23.99 21.56"><path d="m23.7 10.7-4.74-8.18a2.9 2.9 0 0 0-2.24-1.3H7.27c-.82 0-1.83.6-2.24 1.3L.31 10.71c-.41.7-.41 1.87 0 2.58l4.72 8.19a2.9 2.9 0 0 0 2.24 1.3h9.46c.82 0 1.82-.6 2.24-1.3l4.72-8.19c.41-.71.41-1.87 0-2.58M10.97 5.76a.98.98 0 0 1 1.94 0v5.83a.98.98 0 0 1-1.94 0zm.97 12.43A6.62 6.62 0 0 1 8 6.29a.87.87 0 0 1 1.22.17.87.87 0 0 1-.18 1.22 4.88 4.88 0 1 0 7.78 3.9 4.9 4.9 0 0 0-1.99-3.92.87.87 0 0 1 1.03-1.4 6.61 6.61 0 0 1-3.92 11.93"/></symbol>
</svg>
`.matchAll(/<symbol id="tool-(\w+)" (viewBox="[\d.\- ]+")>(.*?)<\/symbol>/gs)].map(([,e,t,n])=>[e,`${t}>${n}`])),I=(e,t)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" fill="${t}" color="${t}" ${F.get(e)}</svg>`)}`,L=document.documentElement,R=e=>document.querySelector(e),z=[...document.querySelectorAll(`.job`)],B=matchMedia(`(prefers-reduced-motion: reduce)`).matches,V=()=>{L.classList.remove(`gl`),L.classList.add(`no-gl`)};{let e=new IntersectionObserver(t=>{for(let{target:n,isIntersecting:r}of t)r&&(n.classList.add(`met`),e.unobserve(n))},{threshold:.6});for(let t of z){let n=t.querySelector(`.badge`),r=M[t.dataset.object];if(!n)continue;let i=n.querySelector(`.orbit`);if(!r)continue;let a=Array.from({length:[0,3,2][r.length]??1},()=>r).flat(),o=360/a.length,s=getComputedStyle(n).color,c=a.length<5?17.5:16.5,l=e=>c*.72*Math.max(1,j[e][1])+5,u=a.map((e,t)=>`M${P(t*o+l(e))}A${N} ${N} 0 0 1 ${P((t+1)*o-l(a[(t+1)%a.length]))}`);i.insertAdjacentHTML(`beforeend`,`<path class="path" d="${u.join(``)}" />`),n.removeAttribute(`aria-hidden`),n.setAttribute(`role`,`img`),n.setAttribute(`aria-label`,`Built with ${r.map(e=>j[e][0]).join(`, `)}`),n.insertAdjacentHTML(`beforeend`,`<div class="tools" style="--size: ${c}%">${a.map((e,t)=>`<span class="tool" style="--at: ${(t*o).toFixed(2)}deg; --n: ${t}; --wide: ${j[e][1]}"><img src="${I(e,s)}" alt="" draggable="false" /></span>`).join(``)}</div>`),e.observe(n)}}try{let e=new Image;e.src=`/assets/name-M9532-BD.png`,await Promise.all([e.decode(),document.fonts.load(`500 48px ${D}`).catch(()=>void 0)]),innerWidth&&innerHeight||await new Promise(e=>addEventListener(`resize`,e,{once:!0}));let t=matchMedia(`(max-width: 860px) and (min-height: 501px) and (max-aspect-ratio: 1/1)`),n=t.matches&&await E(z,B).catch(e=>(console.warn(`Showing the plain phone view instead.`,e),!1));n||A(R(`.lava`),R(`.hero`),z,B,V),n||t.addEventListener(`change`,()=>{t.matches&&location.reload()}),k(R(`.name`),e,B,V,()=>n&&scrollY>3),L.classList.add(`gl`),B||f()}catch(e){console.warn(`Showing the static header instead.`,e),V()}var H=()=>{for(let e of document.images)e.loading=`eager`,e.decode().catch(()=>void 0)},U=()=>`requestIdleCallback`in window?requestIdleCallback(H,{timeout:2e3}):setTimeout(H,300);document.readyState===`complete`?U():addEventListener(`load`,U,{once:!0}),function(e){let n=new Set,r=()=>{let t=e.some(e=>n.has(e)&&(e.classList.contains(`open`)||getComputedStyle(e.querySelector(`.more`)).display===`none`));document.documentElement.classList.toggle(`reading`,t)},i=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:r}of e)n[r?`add`:`delete`](t.parentElement),t.parentElement.classList.toggle(`seen`,r);r()},{rootMargin:`-6% 0px`});for(let n of e){let e=n.querySelector(`.more`),a=e.querySelector(`span`),o=n.querySelector(`h3`).textContent;e.insertAdjacentHTML(`afterbegin`,t(n.dataset.object)),e.hidden=!1,n.classList.add(`folds`),i.observe(n.querySelector(`.text`)),n.addEventListener(`click`,({target:t})=>{if(!(t instanceof Element&&t.closest(`.more, .object, .title`))||getComputedStyle(e).display===`none`)return;let i=n.classList.toggle(`open`);a.textContent=i?`Close`:`View role`,e.setAttribute(`aria-expanded`,String(i)),e.classList.remove(`splash`),e.offsetWidth,e.classList.add(`splash`),r(),e.setAttribute(`aria-label`,`${o}: ${i?`close`:`view role`}`)})}}(z),function(t,n){if(n)return;let r=t.map(e=>{let t=e.querySelector(`.title span`);t.style.setProperty(`--rise`,`0`);let n=e.querySelector(`.badge`),r=t=>[...e.querySelectorAll(t)];return{job:e,name:t,badge:n,moving:{"--p":[t,...r(`.object, .badge, .text`)],"--turn":r(`.orbit, .tools, .tool img`),"--x":r(`.badge .logo`),"--y":r(`.badge .logo`)},set:{},rest:e.querySelector(`.rest`),closed:0,p:NaN,turn:0,x:0,y:0,visible:!1}}),i=matchMedia(`(max-width: 860px) and (min-height: 501px), (max-aspect-ratio: 1/1)`),a;addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(a={x:e.clientX,y:e.clientY})},{passive:!0});let o=0,s=0,c=scrollY,l=t=>{let n=e((t-s)/1e3,0,.05);s=t;let u=scrollY-c;c=scrollY;let d=1-Math.exp(-n*9),f=r.filter(e=>e.visible),p=f.map(({job:e,badge:t,rest:n})=>({job:e.getBoundingClientRect(),badge:t?.getBoundingClientRect(),rest:n.offsetHeight}));f.forEach((t,r)=>{let o=p[r];o.rest&&t.closed&&i.matches||(t.closed=o.job.height);let s=((t,n,r)=>e((t+n/2-r/2)/((r+n)/2),-1,1))(o.job.top,t.closed,innerHeight);t.p=Number.isNaN(t.p)?s:t.p+(s-t.p)*d,t.turn=(t.turn+14*n+u*.09)%360;let c=(t,n,r)=>e((t-n-r/2)/400,-1,1);t.x+=((a&&o.badge?c(a.x,o.badge.left,o.badge.width):0)-t.x)*d,t.y+=((a&&o.badge?c(a.y,o.badge.top,o.badge.height):0)-t.y)*d;let l={"--p":t.p.toFixed(4),"--turn":t.turn.toFixed(2),"--x":t.x.toFixed(3),"--y":t.y.toFixed(3)};for(let e of Object.keys(l))if(t.set[e]!==l[e]){t.set[e]=l[e];for(let n of t.moving[e])n.style.setProperty(e,l[e])}}),o=f.length?requestAnimationFrame(l):0},u=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:n}of e)r.find(({job:e})=>e===t).visible=n;o||=(s=performance.now(),c=scrollY,requestAnimationFrame(l))}),d=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:n}of e)t.classList.toggle(`near`,n)},{rootMargin:`75% 0px`}),f=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:n}of e)n&&(t.querySelector(`span`).style.setProperty(`--rise`,`1`),f.unobserve(t))},{threshold:.35});r.forEach(({job:e,name:t})=>{u.observe(e),d.observe(e),f.observe(t.parentElement)})}(z,B);