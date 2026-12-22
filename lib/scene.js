// The 3D studio behind the page: set, lights, wet floor, lens and scroll-driven camera.
import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';

export function startScene() {
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const small = Math.min(innerWidth, innerHeight) < 600;
const canvas = document.getElementById('gl');
let renderer;
try { renderer = new T.WebGLRenderer({canvas, antialias: false, powerPreference: 'high-performance'}); }
catch { document.documentElement.classList.add('flat'); return; }
renderer.toneMapping = T.NoToneMapping;

// Colour roles: lead light, shadow light beside it, one accent for handles, rim and main action.
// LIGHT = the light behind each project, drifting from lead to shadow.
const pal = {lead: '#0f4dff', shade: '#3a24c9', accent: '#cfe3ff', act: '#e6f0ff', ink: '#050b1f'}; // Ice
const BLUE = new T.Color(pal.lead), VIOLET = new T.Color(pal.shade), WARM = new T.Color(pal.accent), WHITE = new T.Color('#dfe8ff');
const lum = c => c.r * .2126 + c.g * .7152 + c.b * .0722;      // equal perceived brightness for any hue
const LIGHT = [0, .1, .3, .5, .7, .85].map(k => new T.Color(pal.lead).lerp(new T.Color(pal.shade), k));
for (const [k, v] of [['--act', pal.act], ['--ink', pal.ink], ['--lead', pal.lead], ['--acc', pal.accent]]) document.documentElement.style.setProperty(k, v);
const scene = new T.Scene();
scene.background = new T.Color(0);
scene.fog = new T.FogExp2(0, .034);
const camera = new T.PerspectiveCamera(35, 1, .1, 120);

/* ---------- studio light: softboxes the chrome reflects ---------- */
{
  const s = new T.Scene(), g = new T.PlaneGeometry(1, 1);
  const box = (c, k, x, y, z, w, h) => {
    const m = new T.Mesh(g, new T.MeshBasicMaterial({color: c.clone().multiplyScalar(k), side: T.DoubleSide}));
    m.position.set(x, y, z); m.scale.set(w, h, 1); m.lookAt(0, 0, 0); s.add(m);
  };
  box(BLUE, 16, -6, 1, 2.5, 2.2, 9);
  box(VIOLET, 11, 6, 1, 1.5, 2, 9);
  box(WARM, 11, 2.5, 6, 3, 6, .8);
  box(WHITE, 5, -2.6, 2.4, 7, .5, 6);
  box(BLUE, 6, 3.4, -3, 6, 4, .7);
  box(VIOLET, 7, 0, 0, -7, 10, 3);
  box(BLUE, 1.5, -2.4, 1.2, 6.5, 8, 6);
  box(VIOLET, .8, 4.2, -2, 5.5, 3, 5);
  box(WHITE, .5, .4, .6, 7.5, 1.6, 9);
  const pm = new T.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(s, .015).texture;
}

/* ---------- helpers ---------- */
const neons = [], dims = [];           // dims[i]: things that light up with section i
let at = 0;
const dim = (m, i = at) => { m.userData.base = m.color.clone(); (dims[i] ??= []).push(m); };
function neon(w, h, r, colour, power) {
  const g = new T.Group(), m = new T.MeshBasicMaterial({color: colour.clone().multiplyScalar(power), fog: true});
  m.userData = {base: m.color.clone()};
  const bar = (x, y, a, b) => { const o = new T.Mesh(new T.BoxGeometry(a, b, r * 2), m); o.position.set(x, y, 0); g.add(o); };
  bar(0, h / 2, w, r * 2); bar(0, -h / 2, w, r * 2); bar(-w / 2, 0, r * 2, h); bar(w / 2, 0, r * 2, h);
  g.userData.mat = m; m.userData.at = at; neons.push(m);
  return g;
}
function gate(w, h, c1, c2) {           // the selection frame from the logo, made of light
  const g = new T.Group(), k = Math.min(w, h) * .13;
  g.add(neon(w, h, .018, c1, Math.min(7, .9 / lum(c1))));
  for (const x of [-1, 1]) for (const y of [-1, 1]) {
    const c = neon(k, k, .018, c2, 1.7); c.position.set(x * w / 2, y * h / 2, 0);
    const hole = new T.Mesh(new T.PlaneGeometry(k, k), new T.MeshBasicMaterial({color: 0}));
    hole.position.set(x * w / 2, y * h / 2, .001); g.add(c, hole); c.position.z = .02;
  }
  return g;
}
const glowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (let i = 0; i <= 10; i++) g.addColorStop(i / 10, `rgba(255,255,255,${(1 - i / 10) ** 2.4})`);
  x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c);
})();
function haze(parent, colour, k, w, h, x, y, z) {
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({map: glowTex, color: colour.clone().multiplyScalar(k * Math.min(1, (.13 / lum(colour)) ** .65)), transparent: true, blending: T.AdditiveBlending, depthWrite: false}));
  m.position.set(x, y, z); parent.add(m); dim(m.material); return m;
}
const loader = new T.TextureLoader();
function tex(src) {
  const t = loader.load('/shots/' + src + '.jpg'); t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); return t;
}
function rounded(w, h, r) {
  const s = new T.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s;
}
const metal = new T.MeshStandardMaterial({color: '#23262f', metalness: 1, roughness: .28, envMapIntensity: .8});
function screen(src, w, h, r, light = .92, rim = .05) {
  const g = new T.Group();
  const body = new T.Mesh(new T.ExtrudeGeometry(rounded(w + rim * 2, h + rim * 2, r + rim), {depth: .06, bevelEnabled: true, bevelSize: .018, bevelThickness: .018, bevelSegments: 3, curveSegments: 10}), metal);
  body.position.z = -.082;
  const sg = new T.ShapeGeometry(rounded(w, h, r), 10), p = sg.attributes.position, uv = sg.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
  const face = new T.Mesh(sg, new T.MeshBasicMaterial({map: tex(src), color: new T.Color(light, light, light).multiplyScalar(1.16)}));
  dim(face.material); face.position.z = .004; g.add(body, face); return g;
}
const wide = (s, w, k) => screen(s, w, w * 868 / 1374, .09, k);
const phone = (s, h, k) => screen(s, h * 485 / 992, h, h * .062, k, h * .022);

/* ---------- the set ---------- */
const sets = [], stage = [];                       // one entry per section
const put = (x, y, z, rot = 0) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = rot; scene.add(g); if (at) sets[at] = g; return g; };

// 0: chrome Y inside its frame of light
const hero = put(0, 2.55, 0);
const P = [[20.67, 20], [28.33, 20], [32, 27.33], [35.67, 20], [43.33, 20], [35.67, 33.67], [35.67, 44.67], [28.33, 44.67], [28.33, 33.67]];
const ys = new T.Shape(P.map(([x, y]) => new T.Vector2((x - 32) / 8, (32.33 - y) / 8)));
const yg = toCreasedNormals(new T.ExtrudeGeometry(ys, {depth: .3, bevelEnabled: true, bevelSize: .3, bevelOffset: -.3, bevelThickness: .3, bevelSegments: 14}), .6);
yg.translate(0, 0, -.15);
const Y = new T.Mesh(yg, new T.MeshStandardMaterial({color: '#c9cede', metalness: 1, roughness: .13, envMapIntensity: 1.25}));
const heroGate = gate(4.5, 4.5, BLUE, WARM);
hero.add(Y, heroGate);
haze(hero, BLUE, .4, 14, 10, -.4, 0, -2.5); haze(hero, VIOLET, .24, 10, 8, 3.2, .8, -2.8);
stage.push({c: [0, 2.55, 0], w: 5.1, h: 5.1, side: 1, yaw: -.2});

// 1: Arqen
at = 1;
{ const g = put(-6, 2.6, -18, .16);
  const a = wide('arqen', 6.2); a.position.set(-.5, .35, 0);
  const b = phone('arqen-en', 3); b.position.set(2.15, -.75, 1.1); b.rotation.y = -.12;
  const c = phone('arqen-ar', 3); c.position.set(3.75, -.55, .5); c.rotation.y = -.3;
  g.add(a, b, c); haze(g, LIGHT[1], .34, 15, 9, 0, 0, -2);
  stage.push({c: [-5.6, 2.45, -18], w: 8.3, h: 4.6, side: -1, yaw: .3, float: [a, b, c]}); }

// 2: IT Digitalize
at = 2;
{ const g = put(6, 2.6, -36, -.16);
  const a = wide('itd', 6.4, 1.15); a.position.set(.5, .35, 0);
  const b = phone('itd-m', 3.3, 1.1); b.position.set(-2.75, -.6, 1.1); b.rotation.y = .16;
  g.add(a, b); haze(g, LIGHT[2], .36, 15, 9, 0, 0, -2);
  stage.push({c: [5.7, 2.45, -36], w: 7.9, h: 4.6, side: 1, yaw: -.3, float: [a, b]}); }

// 3: Awtad, last year's site behind this year's
at = 3;
{ const g = put(-6, 2.6, -54, .16);
  const old = wide('awtad25', 5.4, .5); old.position.set(1.5, .95, -2.4);
  const now = wide('awtad26', 6.2, 1.05); now.position.set(-.4, -.15, .3);
  g.add(old, now); haze(g, LIGHT[3], .38, 15, 10, .5, .4, -4);
  stage.push({c: [-5.7, 2.6, -54], w: 8, h: 4.7, side: -1, yaw: .34, float: [old, now]}); }

// 4: Gourmet, three taps
at = 4;
{ const g = put(6, 2.5, -72, -.12), f = ['g1', 'g2', 'g3'].map((s, i) => {
    const p = phone(s, 3.9, .88); p.position.set((i - 1) * 2.35, [.12, 0, -.12][i], [.7, 0, -.7][i]); p.rotation.y = .1 - i * .1; g.add(p); return p; });
  haze(g, LIGHT[4], .4, 14, 10, 0, 0, -2.6);
  stage.push({c: [6, 2.5, -72], w: 7.1, h: 4.4, side: 1, yaw: -.24, float: f}); }

// 5: ring of cards
at = 5;
const ring = put(-6, 2.6, -91);
['c-cyberpunk', 'c-vangogh', 'c-brutalist', 'c-sakura', 'c-terminal', 'c-postcard'].forEach((s, i) => {
  const a = i / 6 * Math.PI * 2, c = screen(s, 2.95, 2.95 * 580 / 1080, .08, .95);
  c.position.set(Math.sin(a) * 2.75, Math.sin(a * 2) * .35, Math.cos(a) * 2.75); c.rotation.y = a; ring.add(c);
});
haze(scene, LIGHT[5], .42, 15, 10, -6, 2.6, -95);
stage.push({c: [-6, 2.55, -90], w: 6, h: 3.6, side: -1, yaw: .1});

// 6: crane shot toward the last gate; 7: the gate
at = 7;
const endZ = -122, gateL = gate(9.6, 5.3, BLUE, WARM), gateP = gate(3.5, 6.1, BLUE, WARM);
gateL.position.set(0, 3, endZ); gateP.position.set(0, 3.4, endZ); scene.add(gateL, gateP);
haze(scene, BLUE, .22, 22, 13, -4, 3, endZ - 3); haze(scene, VIOLET, .26, 20, 13, 4, 3, endZ - 3.2);
stage.push({crane: true});
stage.push({c: [0, 3, endZ], w: 10.6, h: 6, side: 0, yaw: 0});

/* ---------- wet floor ---------- */
const floor = new Reflector(new T.PlaneGeometry(90, 190), {
  textureWidth: 512, textureHeight: 512, multisample: 0, clipBias: .002,
  shader: {
    name: 'wet', uniforms: {color: {value: null}, tDiffuse: {value: null}, textureMatrix: {value: null}},
    vertexShader: `uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vW;
      void main(){vUv=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `uniform sampler2D tDiffuse;varying vec4 vUv;varying vec3 vW;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){return n(p)*.55+n(p*2.3+7.)*.3+n(p*5.1+3.)*.15;}
      void main(){
        vec2 uv=vUv.xy/vUv.w;float wet=smoothstep(.36,.62,fb(vW.xz*.42));
        vec2 rip=(vec2(n(vW.xz*9.),n(vW.xz*9.+30.))-.5)*mix(.018,.003,wet);uv+=rip;
        float r=mix(.026,.004,wet);vec3 c=vec3(0);float t=0.;
        float j=h(gl_FragCoord.xy)*6.283;
        for(int i=0;i<12;i++){float a=float(i)*2.4+j,d=sqrt((float(i)+.5)/12.);float w=1.-d*.55;c+=min(texture2D(tDiffuse,uv+vec2(cos(a)*.6,sin(a)*1.7)*d*r).rgb,vec3(3.))*w;t+=w;}
        c/=t;vec3 v=normalize(cameraPosition-vW);float f=mix(.2,1.,pow(1.-max(v.y,0.),2.5));
        c*=f*mix(.3,.8,wet);float dist=length(cameraPosition-vW);c*=exp(-pow(dist*.03,2.));
        gl_FragColor=vec4(c,1.);}`
  }
});
floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -62); scene.add(floor);

/* ---------- dust in the light ---------- */
const N = small ? 500 : 1300, dp = new Float32Array(N * 3), ds = new Float32Array(N);
for (let i = 0; i < N; i++) { dp[i * 3] = (Math.random() - .5) * 24; dp[i * 3 + 1] = Math.random() * 7; dp[i * 3 + 2] = 10 - Math.random() * 138; ds[i] = Math.random(); }
const dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(dp, 3)); dg.setAttribute('s', new T.BufferAttribute(ds, 1));
const dust = new T.Points(dg, new T.ShaderMaterial({transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: {lc: {value: BLUE}, t: {value: 0}, px: {value: 1}},
  vertexShader: `attribute float s;uniform float t,px;varying float a;void main(){vec3 p=position;p.x+=sin(t*.12+s*40.)*.6;p.y+=sin(t*.17+s*70.)*.4;vec4 m=modelViewMatrix*vec4(p,1.);float d=-m.z;a=smoothstep(1.,4.,d)*smoothstep(26.,8.,d)*(.25+.75*s);gl_PointSize=px*(10.+s*16.)/d;gl_Position=projectionMatrix*m;}`,
  fragmentShader: `uniform vec3 lc;varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(1.),lc,.6)*a*smoothstep(.5,.0,r)*.55,1.);}`}));
dust.frustumCulled = false; scene.add(dust);

/* ---------- lens ---------- */
const rt = new T.WebGLRenderTarget(4, 4, {type: T.HalfFloatType, samples: small ? 2 : 4});
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new T.Vector2(4, 4), .62, .72, 1.25); composer.addPass(bloom);
const lens = new ShaderPass({uniforms: {lift: {value: BLUE.clone().multiplyScalar(.0032 / Math.max(BLUE.r, BLUE.g, BLUE.b)).addScalar(.0006)}, tDiffuse: {value: null}, t: {value: 0}, ca: {value: 0}, on: {value: 1}},
  vertexShader: `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader: `uniform sampler2D tDiffuse;uniform float t,ca,on;uniform vec3 lift;varying vec2 u;
    float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23))+t)*43758.5);}
    vec3 sh(vec3 c){float m=max(max(c.r,c.g),max(c.b,1e-4)),k=min(m,.78)+.22*(1.-exp(-max(m-.78,0.)/.22));
      return mix(c*k/m,vec3(k),clamp((m-1.6)*.05,0.,.2));} // bright light keeps its hue instead of clipping to cyan or pink
    void main(){vec2 d=u-.5;float e=dot(d,d);vec2 o=d*e*(.005+ca);
      vec3 c=vec3(texture2D(tDiffuse,u-o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u+o).b)*on;
      c*=1.-e*.75;c+=lift*on;c=sh(c);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));
      c+=(h(gl_FragCoord.xy)-.5)*.035;gl_FragColor=vec4(c,1.);}`});
composer.addPass(lens);

/* ---------- camera path: hold on each section, travel between ---------- */
const secs = [...document.querySelectorAll('section')], pins = secs.map(s => s.querySelector('.pin'));
let W, H, portrait, tops, scale = 1;
const V = (a) => new T.Vector3(...a);
function shot(st, p) {
  const asp = W / H, tan = Math.tan(camera.fov * Math.PI / 360);
  if (st.crane) return {pos: V([portrait ? 0 : 1.5, 7.2 - p * 2.2, (portrait ? -84 : -98) - p * 5]), look: V([0, portrait ? 1.4 : 2.2, endZ]), sx: portrait ? 0 : .3, sy: portrait ? .38 : .1};
  const fw = portrait ? (st.side ? .9 : .96) : (st.side ? .51 : .84), fh = portrait ? (st.side ? .46 : .8) : .74;
  const w = portrait && !st.side ? 4 : st.w, h = portrait && !st.side ? 6.8 : st.h;
  const dist = Math.max(w / (2 * tan * asp * fw), h / (2 * tan * fh)) * (1.05 - p * .1);
  const yaw = st.yaw * (portrait ? .5 : 1) + (p - .5) * .14 * (st.side || 0), c = V(st.c);
  if (portrait && !st.side) c.y = 3.4;
  return {pos: V([c.x + Math.sin(yaw) * dist, Math.max(.5, c.y - .55 + p * .25), c.z + Math.cos(yaw) * dist]), look: c, sx: portrait ? 0 : st.side * .43, sy: portrait ? (st.side ? .34 : 0) : (st.side ? .06 : 0)};
}
function measure() {
  W = document.documentElement.clientWidth; H = innerHeight; portrait = W / H < .85;
  camera.aspect = W / H;
  const pr = Math.min(devicePixelRatio, small ? 1.5 : 1.75) * scale;
  renderer.setPixelRatio(pr); renderer.setSize(W, H, false); composer.setPixelRatio(pr); composer.setSize(W, H);
  bloom.setSize(W * pr / 2, H * pr / 2);
  const q = small ? .5 : .6; floor.getRenderTarget().setSize(Math.round(W * pr * q), Math.round(H * pr * q));
  dust.material.uniforms.px.value = pr * H / 900;
  tops = secs.map(s => s.offsetTop);
  scene.fog.density = portrait ? .016 : .034;
}
const ease = x => x * x * x * (x * (6 * x - 15) + 10), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, k) => a + (b - a) * k;
let cur = scrollY, mx = 0, my = 0, tx = 0, ty = 0, ringP = 0;
function frameAt(y) {
  let i = 0; while (i < secs.length - 1 && y >= tops[i + 1] - H) i++;
  // section i: pinned from tops[i] to end; then one screen of travel to the next
  const prevEnd = tops[i] - H, into = y - tops[i];
  const hold = secs[i].offsetHeight - H;
  let A, p;
  if (into >= 0 || i === 0) { p = clamp(into / Math.max(1, hold)); A = shot(stage[i], p); if (i === 5) ringP = p; }
  else { const k = ease(clamp((y - prevEnd) / H)), a = shot(stage[i - 1], 1), b = shot(stage[i], 0);
    a.pos.lerp(b.pos, k); a.look.lerp(b.look, k); a.sx = mix(a.sx, b.sx, k); a.sy = mix(a.sy, b.sy, k); A = a; if (i === 5) ringP = 0; }
  A.at = into >= 0 || i === 0 ? i : i - 1 + ease(clamp((y - prevEnd) / H)); return A;
}
function texts(y) {
  pins.forEach((el, i) => {
    const t = y - tops[i], hold = secs[i].offsetHeight - H;
    const inn = i ? clamp((t + H * .38) / (H * .36)) : 1, out = i < pins.length - 1 ? clamp((hold + H * .42 - t) / (H * .36)) : 1;
    const o = Math.min(inn, out); el.style.opacity = o; el.style.visibility = o < .01 ? 'hidden' : 'visible';
  });
}

/* ---------- run ---------- */
const flick = t => t < .5 ? 0 : t < .58 ? .8 : t < .7 ? .1 : t < .76 ? 1 : t < .9 ? .25 : 1;
let last = 0, start = 0, slow = 0, seen = 0;
function render(now) {
  start ||= now; const t = (now - start) / 1000, dt = Math.min(.1, (now - last) / 1000 || .016); last = now;
  const goal = scrollY, before = cur;
  cur = still ? goal : mix(cur, goal, 1 - Math.exp(-dt * 5));
  const open = still ? 1 : 1 - (1 - clamp((t - .3) / 3)) ** 4;
  tx = mix(tx, mx, 1 - Math.exp(-dt * 3)); ty = mix(ty, my, 1 - Math.exp(-dt * 3));
  const A = frameAt(cur); texts(scrollY);
  camera.position.copy(A.pos); camera.position.x += tx * .35; camera.position.y = Math.max(.35, camera.position.y - ty * .22);
  if (cur < H) { const k = 1 - open; camera.position.z += k * 7; camera.position.y += k * 1.2; }
  camera.lookAt(A.look); camera.updateProjectionMatrix();
  camera.projectionMatrix.elements[8] = -A.sx; camera.projectionMatrix.elements[9] = -A.sy;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();

  const life = still ? 0 : t;
  Y.rotation.y = -.28 + Math.sin(life * .35) * .3 + tx * .35 + clamp(cur / H) * .9; Y.rotation.x = ty * .12;
  scene.environmentRotation.set(ty * .3, Math.sin(life * .22) * .5 + tx * .9 + (1 - open) * 2.4, 0);
  scene.environmentIntensity = open;
  const f = still ? 1 : flick(t); for (const m of neons) m.color.copy(m.userData.base).multiplyScalar(f * (m.userData.at ? clamp(1.95 - Math.abs(7 - A.at)) : portrait ? clamp(1 - A.at * 2) : 1));
  hero.visible = !portrait || A.at < .5;
  const lit = A.at > 5.05; gateL.visible = lit && !portrait; gateP.visible = lit && portrait;
  sets.forEach((g, i) => { if (g) g.visible = portrait ? Math.abs(i - A.at) < .97 : i > A.at - 1.6 && i < A.at + 2.6; });
  dims.forEach((ms, i) => {
    const d = i - A.at, near = i === 7 ? clamp(1.95 - Math.abs(d)) : clamp(1 - Math.abs(d)), k = i === 7 ? near : i === 0 ? clamp(1 - A.at * 2.2) : .045 * clamp(2.2 - Math.abs(d)) + .93 * near;
    for (const m of ms) m.color.copy(m.userData.base).multiplyScalar(k * (i ? 1 : open));
  });
  stage.forEach((s, n) => s.float?.forEach((o, i) => { o.userData.y ??= o.position.y; o.position.y = o.userData.y + Math.sin(life * .7 + i * 1.7 + n) * .045; }));
  ring.rotation.y = .2 - ringP * Math.PI * 1.35 + Math.sin(life * .3) * .04;
  dust.material.uniforms.t.value = life;
  lens.uniforms.t.value = still ? 0 : (t * 13.7) % 50; lens.uniforms.ca.value = still ? 0 : clamp(Math.abs(cur - before) / dt / H * .006, 0, .012);
  composer.render(dt);

  // drop resolution on machines that can't keep up
  if (!still && t > 4 && scale > .5) { slow += dt > .03 ? 1 : 0; if (++seen === 60) { if (slow > 32) { scale *= .78; measure(); } slow = seen = 0; } }
}
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / W * 2 - 1; my = e.clientY / H * 2 - 1; } }, {passive: true});
let rw = 0; addEventListener('resize', () => { if (small && innerWidth === rw) return; rw = innerWidth; measure(); if (still) requestAnimationFrame(render); });
rw = innerWidth; measure();
if (still) {
  const once = () => requestAnimationFrame(render); T.DefaultLoadingManager.onProgress = once; addEventListener('scroll', once, {passive: true}); once();
} else renderer.setAnimationLoop(render);
}
