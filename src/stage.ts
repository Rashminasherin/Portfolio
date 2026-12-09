// @ts-nocheck -- shader strings and canvas/layout maths ported 1:1 from the single-file prototype
import * as THREE from "three";
import { CARDS, PRESETS, SEC_CFG } from "./data";
import { S, A, visibleIds } from "./store";

const PW = 2.6, PH = 3.4;
const VS="uniform float uBend,uVel,uTime;varying vec2 vUv;void main(){vUv=uv;vec3 p=position;p.z+=uBend*(p.x*p.x*.45-.6)+sin(p.y*2.2+uTime*2.)*uVel*.35;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}";
const FS="uniform sampler2D uMap;uniform float uPrism,uFlare,uDim,uHover,uAlpha,uTime;varying vec2 vUv;"+
"void main(){vec2 p=(vUv-.5)*vec2("+PW+","+PH+");vec2 hs=vec2("+PW+","+PH+")*.5;float r=.26;vec2 q=abs(p)-hs+r;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-r;float m=1.-smoothstep(-.012,.012,d);"+
"vec2 dir=normalize(vUv-.5+.0001);float o=uPrism*.035;vec3 col=vec3(texture2D(uMap,vUv+dir*o).r,texture2D(uMap,vUv).g,texture2D(uMap,vUv-dir*o).b);"+
"if(!gl_FrontFacing)col=mix(vec3(.93,.94,.96),col,.3);"+
"vec2 fc=vec2(.15+.7*fract(uTime*.07),.85-.6*fract(uTime*.07));float g=pow(max(0.,1.-length(vUv-fc)*1.9),3.);col+=uFlare*(g*vec3(1.,.55,.3)+.12);"+
"col=mix(col,vec3(.945,.955,.972),uDim);col*=1.+uHover*.04;float edge=smoothstep(-.03,0.,d)*.08;col-=edge;gl_FragColor=vec4(col,m*uAlpha);}";

function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,txt,maxW){var ws=txt.split(" "),ls=[],cu="";ws.forEach(function(x){var t=cu?cu+" "+x:x;if(g.measureText(t).width>maxW&&cu){ls.push(cu);cu=x}else cu=t});ls.push(cu);return ls}
function pill(g,txt,x,y,fill,col,font){g.font=font||"500 22px 'Geist Mono',monospace";var w=g.measureText(txt).width+26;rr(g,x,y-24,w,34,17);g.fillStyle=fill;g.fill();g.fillStyle=col;g.fillText(txt,x+13,y);return w}
function drawCard(c,cd,i){var g=c.getContext("2d"),w=c.width,h=c.height,k=cd.kind;g.clearRect(0,0,w,h);
 if(k==="project"){var gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,cd.g[0]);gr.addColorStop(1,cd.g[1]);g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.strokeStyle="rgba(16,20,24,.14)";g.fillStyle="rgba(16,20,24,.10)";g.lineWidth=3;var m=i%4;
  if(m===0){for(var a=1;a<=6;a++){g.beginPath();g.arc(w*.78,h*.3,a*46,0,6.283);g.stroke()}}
  else if(m===1){for(var x=0;x<8;x++)for(var y=0;y<6;y++){g.beginPath();g.arc(w*.45+x*34,h*.1+y*34,5,0,6.283);g.fill()}}
  else if(m===2){for(var s=0;s<9;s++){g.fillRect(w*.3+s*26,0,12,h*.5-s*14)}}
  else{g.beginPath();g.arc(w*.7,h*.28,120,0,6.283);g.fill();g.beginPath();g.arc(w*.5,h*.38,70,0,6.283);g.stroke()}
  g.fillStyle="#101418";g.font="500 24px 'Geist Mono',monospace";g.fillText(cd.k.toUpperCase(),40,64);
  if(cd.badge){g.font="600 22px 'Geist Mono',monospace";var bw=g.measureText(cd.badge.toUpperCase()).width+28;rr(g,w-40-bw,38,bw,36,18);g.fillStyle="#ff5a1f";g.fill();g.fillStyle="#fff";g.fillText(cd.badge.toUpperCase(),w-40-bw+14,62)}
  g.fillStyle="#101418";g.font="700 74px 'Geist',Arial,sans-serif";var ls=wrap(g,cd.n,w-80),y0=h-250-(ls.length-1)*78;ls.forEach(function(l,j){g.fillText(l,40,y0+j*78)});
  g.fillStyle="rgba(16,20,24,.74)";g.font="400 26px 'Geist',Arial,sans-serif";g.fillText(cd.s.length>40?cd.s.slice(0,38)+"...":cd.s,40,h-150);
  var tx=40;(cd.t||[]).slice(0,3).forEach(function(t){g.font="500 20px 'Geist Mono',monospace";if(tx+g.measureText(t).width+26<w-30)tx+=pill(g,t,tx,h-70,"rgba(255,255,255,.7)","#101418")+8})}
 else if(k==="role"){g.fillStyle="#101418";g.fillRect(0,0,w,h);var rg=g.createRadialGradient(w*.85,h*.12,10,w*.85,h*.12,300);rg.addColorStop(0,"rgba(255,90,31,.85)");rg.addColorStop(1,"rgba(255,90,31,0)");g.fillStyle=rg;g.fillRect(0,0,w,h);
  g.fillStyle="#fff";g.font="500 24px 'Geist Mono',monospace";g.fillText(cd.k.toUpperCase(),40,64);pill(g,"● CURRENT",40,128,"rgba(255,255,255,.14)","#fff");
  g.font="700 78px 'Geist',Arial,sans-serif";var l2=wrap(g,cd.n,w-80),yy=h-290-(l2.length-1)*80;l2.forEach(function(l,j){g.fillText(l,40,yy+j*80)});
  g.fillStyle="rgba(255,255,255,.7)";g.font="400 28px 'Geist',Arial,sans-serif";g.fillText(cd.s,40,h-190);
  g.fillStyle="rgba(255,255,255,.2)";rr(g,40,h-130,w-80,8,4);g.fill();g.fillStyle="#ff5a1f";rr(g,40,h-130,(w-80)*.42,8,4);g.fill();g.fillStyle="#fff";g.font="500 22px 'Geist Mono',monospace";g.fillText(cd.date,40,h-70)}
 else if(k==="cert"){g.fillStyle="#eef2f6";g.fillRect(0,0,w,h);g.strokeStyle="#101418";g.lineWidth=3;rr(g,24,24,w-48,h-48,34);g.stroke();g.lineWidth=1;g.strokeStyle="rgba(16,20,24,.25)";rr(g,38,38,w-76,h-76,24);g.stroke();
  g.fillStyle="#ff5a1f";g.font="500 24px 'Geist Mono',monospace";g.fillText(cd.k.toUpperCase(),64,98);if(cd.badge){pill(g,cd.badge.toUpperCase(),w-170,96,"#ff5a1f","#fff")}
  g.fillStyle="rgba(16,20,24,.10)";g.font="800 150px 'Geist',Arial,sans-serif";var yr=(cd.date||"").match(/\d{4}/g)||[""];g.fillText(yr[0],56,290);
  g.fillStyle="#101418";g.font="700 60px 'Geist',Arial,sans-serif";var l3=wrap(g,cd.n,w-130),y3=h-250-(l3.length-1)*66;l3.forEach(function(l,j){g.fillText(l,64,y3+j*66)});
  g.fillStyle="#5d6b78";g.font="400 25px 'Geist',Arial,sans-serif";var l4=wrap(g,cd.s,w-130);l4.slice(0,2).forEach(function(l,j){g.fillText(l,64,h-150+j*32)});g.font="500 22px 'Geist Mono',monospace";g.fillStyle="#101418";g.fillText(cd.date,64,h-62)}
 else if(k==="skills"){var sg=g.createLinearGradient(0,0,w,h);sg.addColorStop(0,"#d4f1ee");sg.addColorStop(1,"#c9d8ff");g.fillStyle=sg;g.fillRect(0,0,w,h);g.fillStyle="#101418";g.font="500 24px 'Geist Mono',monospace";g.fillText(cd.k.toUpperCase(),40,64);
  var px=40,py=150;cd.items.slice(0,10).forEach(function(t,j){g.font="500 24px 'Geist Mono',monospace";var tw=g.measureText(t).width+30;if(px+tw>w-30){px=40;py+=52}pill(g,t,px,py,j%3===0?"#101418":"rgba(255,255,255,.8)",j%3===0?"#fff":"#101418","500 24px 'Geist Mono',monospace");px+=tw+10});
  g.fillStyle="#101418";g.font="700 66px 'Geist',Arial,sans-serif";var l5=wrap(g,cd.n,w-80),y5=h-150-(l5.length-1)*70;l5.forEach(function(l,j){g.fillText(l,40,y5+j*70)});g.fillStyle="rgba(16,20,24,.7)";g.font="400 26px 'Geist',Arial,sans-serif";g.fillText(cd.s,40,h-60)}
 else if(k==="nums"){g.fillStyle="#fff";g.fillRect(0,0,w,h);var ng=g.createLinearGradient(0,0,0,h);ng.addColorStop(0,"#fff3ec");ng.addColorStop(1,"#ffd9c6");g.fillStyle=ng;g.fillRect(0,0,w,h);g.fillStyle="#ff5a1f";g.font="500 24px 'Geist Mono',monospace";g.fillText(cd.k.toUpperCase(),40,64);
  g.fillStyle="#101418";g.font="800 150px 'Geist',Arial,sans-serif";g.fillText(cd.items[1][0],34,260);g.font="500 26px 'Geist Mono',monospace";g.fillText(cd.items[1][1].toUpperCase(),40,305);
  [0,2,3].forEach(function(n,j){var y=380+j*88;g.font="700 54px 'Geist',Arial,sans-serif";g.fillText(cd.items[n][0],40,y+40);g.font="400 24px 'Geist Mono',monospace";g.fillStyle="#5d6b78";g.fillText(cd.items[n][1],200,y+38);g.fillStyle="#101418";g.fillRect(40,y+58,w-80,2)});
  g.font="700 38px 'Geist',Arial,sans-serif";g.fillText("The work, counted",40,h-50)}
 else{var cg=g.createLinearGradient(0,0,w,h);cg.addColorStop(0,"#ff7a3d");cg.addColorStop(1,"#ff4a00");g.fillStyle=cg;g.fillRect(0,0,w,h);g.fillStyle="rgba(255,255,255,.18)";for(var q=1;q<=5;q++){g.beginPath();g.arc(w*.2,h*.82,q*70,0,6.283);g.lineWidth=3;g.strokeStyle="rgba(255,255,255,.25)";g.stroke()}
  g.fillStyle="#fff";g.font="500 24px 'Geist Mono',monospace";g.fillText(cd.k.toUpperCase(),40,64);g.font="800 120px 'Geist',Arial,sans-serif";g.fillText("↗",w-160,150);g.font="800 100px 'Geist',Arial,sans-serif";g.fillText("Say",40,h-290);g.fillText("hello",40,h-190);g.font="500 24px 'Geist Mono',monospace";g.fillText(cd.s,40,h-80)}}

function wrapN(v,n){return v-n*Math.floor((v+n/2)/n)}
function layout(pr,k,n,spin,time,ptr){var sf=Math.min(1,.35+6/n),R,a,c=spin/(6.2832/n),o={x:0,y:0,z:0,rx:0,ry:0,rz:0,s:1};
 if(pr===0){R=Math.max(4.6,n*PW*sf*1.05/6.2832);a=k/n*6.2832+spin;o.x=R*Math.sin(a);o.z=R*Math.cos(a);o.ry=a;o.s=.95*sf}
 else if(pr===1){var d=wrapN(k-c,n);o.x=d*3.0;o.z=-Math.abs(d)*.6;o.ry=-d*.16;o.s=1.05-Math.min(Math.abs(d)*.04,.25)}
 else if(pr===2){var cols=n<=8?4:(n<=10?5:(n<=14?6:7)),sg=n<=8?1:(n<=10?.82:(n<=14?.7:.55)),rows=Math.ceil(n/cols);o.x=((k%cols)-(cols-1)/2)*2.85*sg;o.y=((rows-1)/2-((k/cols)|0))*3.6*sg;o.s=.86*sg;o.rx=ptr.y*.15;o.ry=ptr.x*.2}
 else if(pr===3){R=Math.max(5,n*PH*sf*.95/6.2832);a=k/n*6.2832+spin;o.y=R*Math.sin(a);o.z=R*Math.cos(a);o.rx=-a;o.s=.95*sf}
 else if(pr===4){var h1=Math.sin(k*12.9898+n)*43758.5453,h2=Math.sin(k*78.233)*12345.6789,h3=Math.sin(k*39.346)*9876.5432;h1-=Math.floor(h1);h2-=Math.floor(h2);h3-=Math.floor(h3);
  o.x=(h1-.5)*15+Math.sin(time*.3+k)*.4;o.y=(h2-.5)*7+Math.cos(time*.25+k*2)*.3;o.z=(h3-.5)*9-1;o.rz=(h1-.5)*.4;o.ry=(h2-.5)*.5;o.x+=ptr.x*o.z*.15;o.y-=ptr.y*o.z*.1;o.s=.85*Math.min(1,.5+5/n)}
 else{var t=wrapN(k-c,n),sp=n>12?1.25:1.7;o.x=t*sp;o.y=-t*sp*.56;o.z=-Math.abs(t)*.55;o.ry=-.5;o.rz=-.12;o.s=(1-Math.min(Math.abs(t)*.05,.3))*Math.min(1,.4+5/n)}
 o.y+=Math.sin(time*.9+k*1.3)*.07;return o}


export interface Stage { destroy(): void; redraw(): void }

export function createStage(canvas: HTMLCanvasElement, reduce: boolean): Stage | null {
  let renderer: THREE.WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" }); }
  catch { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0xf4f6f8, 1);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200), root = new THREE.Group();
  scene.add(root);

  const geo = new THREE.PlaneGeometry(PW, PH, 22, 28), posters = [];
  CARDS.forEach((cd, i) => {
    const c = document.createElement("canvas"); c.width = 560; c.height = 732; drawCard(c, cd, i);
    const tex = new THREE.CanvasTexture(c); tex.anisotropy = 8;
    const mat = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: tex }, uBend: { value: 0 }, uVel: { value: 0 }, uTime: { value: 0 }, uPrism: { value: 0 }, uFlare: { value: 0 }, uDim: { value: 0 }, uHover: { value: 0 }, uAlpha: { value: 1 } },
      vertexShader: VS, fragmentShader: FS, transparent: true, side: THREE.DoubleSide,
    });
    const m = new THREE.Mesh(geo, mat); m.userData = { i, c, tex, dim: 0, hov: 0 }; m.scale.setScalar(0.001);
    root.add(m); posters.push(m);
  });
  const redraw = () => posters.forEach((m, i) => { drawCard(m.userData.c, CARDS[i], i); m.userData.tex.needsUpdate = true; });
  if (document.fonts?.ready) document.fonts.ready.then(redraw);

  const ptr = { x: 0, y: 0 }, ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  let hoverI = -1, drag = false, dx0 = 0, dMoved = 0, spin = 0, spinV = 0;
  const pick = (cx: number, cy: number) => {
    v2.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(v2, camera);
    const h = ray.intersectObjects(posters.filter((m) => m.scale.x > 0.2)); return h.length ? h[0].object.userData.i : -1;
  };
  const overUI = (t: any) => t?.closest?.(".card,#top,.ov,button,a,input,.intro");
  const onMove = (e: PointerEvent) => {
    ptr.x = (e.clientX / innerWidth) * 2 - 1; ptr.y = (e.clientY / innerHeight) * 2 - 1;
    if (drag) { spinV += (e.clientX - dx0) * 0.0009; dMoved += Math.abs(e.clientX - dx0); dx0 = e.clientX; }
    if (overUI(e.target) && !drag) { hoverI = -1; A.setHover(-1); canvas.style.cursor = "default"; return; }
    hoverI = pick(e.clientX, e.clientY); A.setHover(hoverI);
    canvas.style.cursor = hoverI >= 0 ? "pointer" : drag ? "grabbing" : "grab";
  };
  const onDown = (e: PointerEvent) => { if (overUI(e.target)) return; drag = true; dx0 = e.clientX; dMoved = 0; };
  const onUp = (e: PointerEvent) => { if (drag && dMoved < 6 && !overUI(e.target)) { const i = pick(e.clientX, e.clientY); if (i >= 0) A.openCard(i); } drag = false; };
  addEventListener("pointermove", onMove, { passive: true }); document.addEventListener("pointerdown", onDown); addEventListener("pointerup", onUp);

  const resize = () => {
    const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.position.set(0, 1.2, w / h < 0.9 ? 22 : w / h < 1.4 ? 19 : 15); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix();
  };
  addEventListener("resize", resize); resize();

  const secEl = document.getElementById("showcase");
  const t0 = performance.now(); let last = t0, curX = 0, curY = 0, curS = 1, vel = 0, lastY = scrollY, raf = 0;
  const wrapA = (a: number) => a - 6.2832 * Math.floor((a + 3.1416) / 6.2832);
  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const time = (now - t0) / 1000, k = reduce ? 1 : 1 - Math.pow(0.0009, dt);
    const dy = scrollY - lastY; lastY = scrollY; vel += (Math.min(Math.abs(dy) / 60, 1) - vel) * 0.1;
    const curSec = S.curSec, cfg = SEC_CFG[curSec]; let pr = cfg.p;
    if (curSec === 1 && secEl) {
      const r = secEl.getBoundingClientRect(), pp = Math.min(0.999, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      pr = S.manual ? S.preset : Math.floor(pp * PRESETS.length);
    } else if (pr < 0) pr = S.preset;
    if (pr !== S.shown) { S.kick = Math.max(S.kick, 0.035); A.setShown(pr); }
    const vis = visibleIds(), n = Math.max(1, vis.length);
    if (!reduce) {
      const auto = S.auto || curSec !== 1 ? 0.1 : 0; spinV *= 0.94;
      if (S.kick) { spinV += S.kick; S.kick = 0; }
      if (S.spinKick) { spinV += S.spinKick * 0.06; S.spinKick = 0; }
      spin += spinV + dt * auto + dy * 0.0006;
    }
    curX += ((cfg.x || 0) - curX) * k; curY += (cfg.y - curY) * k; curS += (cfg.s - curS) * k;
    const asp = camera.aspect, fit = asp < 0.9 ? 0.78 : asp < 1.4 ? 0.85 : 1;
    root.position.set(curX, curY, 0); root.scale.setScalar(curS * fit);
    const amt = S.amt, intro = S.introStart;
    posters.forEach((m, i) => {
      const u = m.userData, mat = m.material.uniforms, slot = vis.indexOf(i), shown = slot >= 0;
      const t = shown ? layout(pr, slot, n, spin, time, ptr) : { x: m.position.x, y: m.position.y, z: m.position.z - 1, rx: m.rotation.x, ry: m.rotation.y, rz: m.rotation.z, s: 0 };
      let ik = reduce || !intro ? (intro ? 1 : 0) : Math.min(1, Math.max(0, ((now - intro) / 1000 - i * 0.05) / 0.9)); ik = 1 - Math.pow(1 - ik, 3);
      u.hov += ((i === hoverI ? 1 : 0) - u.hov) * 0.15;
      const c = CARDS[i], dimT = S.skill && (c.t || []).indexOf(S.skill) < 0 ? 0.85 : 0; u.dim += (dimT - u.dim) * 0.1;
      const sc = t.s * ik * (1 + u.hov * 0.06) * (S.skill && !dimT ? 1.06 : 1);
      m.position.x += (t.x - m.position.x) * k; m.position.y += (t.y - m.position.y) * k; m.position.z += (t.z + u.hov * 0.4 - m.position.z) * k;
      m.rotation.x += wrapA(t.rx - m.rotation.x) * k; m.rotation.y += wrapA(t.ry - m.rotation.y) * k; m.rotation.z += wrapA(t.rz - m.rotation.z) * k;
      m.scale.setScalar(Math.max(0.001, m.scale.x + (sc - m.scale.x) * k)); m.visible = m.scale.x > 0.01;
      let fl = S.flash[i] ? Math.max(0, 1 - (now - S.flash[i]) / 900) : 0; if (S.flash[i] && now < S.flash[i]) fl = 0;
      mat.uTime.value = time; mat.uVel.value = vel; mat.uDim.value = u.dim; mat.uHover.value = u.hov;
      mat.uBend.value = (S.dist === 3 ? amt * 0.55 : 0) + vel * 0.06; mat.uPrism.value = (S.dist === 2 ? amt : 0) + vel * 0.5; mat.uFlare.value = (S.dist === 1 ? amt * 0.7 : 0) + fl * 0.9;
    });
    renderer.render(scene, camera); raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return {
    redraw,
    destroy() {
      cancelAnimationFrame(raf); removeEventListener("pointermove", onMove); document.removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp); removeEventListener("resize", resize);
      posters.forEach((m) => { m.material.dispose(); m.userData.tex.dispose(); }); geo.dispose(); renderer.dispose();
    },
  };
}
