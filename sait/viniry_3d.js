// Об'ємний верхній різець: кераміка лише спереду або по всьому колу. Схематична модель, не CAD-файл.
window.Tooth3D = cv => {
  const gl = cv.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: false }); if (!gl) return null;
  // гладка крива через точки (Ерміт)
  const lerpT = (T, v) => { let i = 1; while (i < T.length - 1 && v > T[i][0]) i++; const sl = k => (T[k + 1][1] - T[k][1]) / (T[k + 1][0] - T[k][0]), m = k => k <= 0 ? sl(0) : k >= T.length - 1 ? sl(T.length - 2) : (sl(k - 1) + sl(k)) / 2;
    const [a, x] = T[i - 1], [b, y] = T[i], h = b - a, q = Math.max(0, Math.min(1, (v - a) / h)), q2 = q * q, q3 = q2 * q; return (2 * q3 - 3 * q2 + 1) * x + (q3 - 2 * q2 + q) * h * m(i - 1) + (3 * q2 - 2 * q3) * y + (q3 - q2) * h * m(i) };
  const A = [[0, 3.05], [.2, 3.5], [.5, 4.05], [.78, 4.3], [.92, 4.15], [1, 3.55]], YL = [[0, 2.95], [.2, 3.3], [.5, 2.85], [.78, 1.95], [1, .85]], YP = [[0, -3.05], [.18, -3.3], [.42, -2.05], [.7, -.75], [1, .3]];
  const pw = (x, p) => Math.sign(x) * Math.pow(Math.abs(x), p), H = 10.6;
  const crown = (u, v) => { const c = Math.cos(u), s = Math.sin(u), a = lerpT(A, v), l = lerpT(YL, v), p = lerpT(YP, v), m = (l + p) / 2;
    const ridge = s > 0 ? .045 * Math.cos(c * 7.2) * Math.min(1, v * 1.4) * s : .16 * Math.max(0, 1 - Math.abs(c) * 1.5) * Math.sin(Math.min(1, v * 1.25) * Math.PI) * .4;
    return [a * pw(c, .86), m + (l - m) * pw(s, .84) + ridge, H * v + (1 - v) * (1.5 * c * c - .7)] };
  const root = (u, k) => { const q = crown(u, 0), r = 1 - .62 * Math.pow(k, 1.35); return [q[0] * r + k * .5, q[1] * r - k * .3, q[2] * (1 - k) - 12.5 * k] };
  // сітка з нормалями
  const grid = (f, nu, nv, cap) => { const P = [], ix = [], S = [];
    for (let j = 0; j <= nv + (cap ? 1 : 0); j++) for (let i = 0; i <= nu; i++) { const u = i / nu * Math.PI * 2, v = Math.min(1, j / nv); let q = f(u, v); if (j > nv) q = [q[0] * .8, (lerpT(YL, 1) + lerpT(YP, 1)) / 2, H + .12]; P.push(...q); S.push(Math.sin(u) + (cap ? Math.max(0, v - .82) * .6 : 0), v, i / nu) }
    const w = nu + 1, R = nv + (cap ? 1 : 0); for (let j = 0; j < R; j++) for (let i = 0; i < nu; i++) { const a = j * w + i; ix.push(a, a + 1, a + w, a + 1, a + w + 1, a + w) }
    const N = new Float32Array(P.length); for (let k = 0; k < ix.length; k += 3) { const [a, b, c] = [ix[k] * 3, ix[k + 1] * 3, ix[k + 2] * 3], e = [0, 1, 2].map(i => P[b + i] - P[a + i]), g = [0, 1, 2].map(i => P[c + i] - P[a + i]), n = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]]; for (const x of [a, b, c]) for (let i = 0; i < 3; i++) N[x + i] += n[i] }
    for (let j = 0; j <= R; j++) for (let i = 0; i < 3; i++) { const a = j * w * 3 + i, b = (j * w + nu) * 3 + i; N[a] = N[b] = N[a] + N[b] }
    return { P: new Float32Array(P), N, S: new Float32Array(S), I: new Uint16Array(ix) } };
  const ringM = () => { const P = [], S = [], N = [], I = [], n = 180, r = 7.4; for (let i = 0; i <= n; i++) { const t = i / n * Math.PI * 2; for (const z of [-.07, .07]) { P.push(Math.sin(t) * r, Math.cos(t) * r, 5.6 + z); N.push(0, 0, 1); S.push(0, 0, i / n) } if (i < n) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } } return { P: new Float32Array(P), N: new Float32Array(N), S: new Float32Array(S), I: new Uint16Array(I) } };
  const vs = `attribute vec3 p,n,s;uniform mat3 R;uniform float asp,zoom,cy,inset,full,push;varying vec3 vN,vS,vP;
  void main(){vec3 q=p;float cov=mix(smoothstep(-.05,.2,s.x),1.,full);q-=normalize(n+1e-5)*inset*cov*smoothstep(0.,.08,s.y)*(1.-.75*smoothstep(.84,1.,s.y));q.y+=push;
  vec3 m=vec3(q.x,-(q.z-cy),q.y);vec3 e=R*m;vN=R*vec3(n.x,-n.z,n.y);vS=s;vP=e;float d=44.-e.z;gl_Position=vec4(e.x*zoom/asp,e.y*zoom,(d-44.)*.5,d);}`;
  const fs = `precision highp float;varying vec3 vN,vS,vP;uniform int kind;uniform float full,wire,arc,al;
  void main(){float th=mix(.02,-1.12,full);
  if(kind==3){if(vS.z>arc)discard;gl_FragColor=vec4(.961,.384,.184,al);return;}
  if(kind==1&&vS.x<th)discard;
  vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;N=N.z<0.?-N:N;vec3 L=normalize(vec3(-.55,.55,.75)),L2=normalize(vec3(.9,-.1,.35)),V=vec3(0,0,1);
  float d=max(dot(N,L),0.),d2=max(dot(N,L2),0.),f=pow(1.-max(dot(N,V),0.),3.);vec3 c;float sp=0.;
  if(kind==1){float v=vS.y;c=mix(vec3(.93,.87,.77),vec3(.975,.96,.93),smoothstep(.0,.45,v));c=mix(c,vec3(.80,.85,.92),smoothstep(.72,1.,v)*.75);
    sp=pow(max(dot(N,normalize(L+V)),0.),70.)*.75+pow(max(dot(N,normalize(L2+V)),0.),40.)*.25;}
  else c=kind==0?mix(vec3(.90,.78,.58),vec3(.94,.84,.67),vS.y):mix(vec3(.90,.80,.63),vec3(.86,.76,.60),vS.y);
  vec3 o=c*(kind==1?.66+.36*d+.16*d2:.52+.48*d+.18*d2)+sp+f*(kind==1?vec3(.16,.18,.22):vec3(.05));
  if(kind==1){vec2 g=abs(fract(vec2(vS.z*36.,vS.y*18.))-.5);vec2 w=fwd(vec2(vS.z*36.,vS.y*18.));float ln=1.-min(min((.5-g.x)/w.x,(.5-g.y)/w.y),1.);o=mix(o,vec3(.961,.384,.184),ln*wire);
    float ed=1.-smoothstep(.0,.05,vS.x-th);o=mix(o,vec3(.961,.384,.184),ed*(1.-smoothstep(.93,1.,full)));}
  float a=kind==2?1.-smoothstep(.12,.62,vS.y):1.;gl_FragColor=vec4(o,a);}`.replace('void main(){float th', 'vec2 fwd(vec2 x){return max(fwidth(x)*1.1,vec2(.0001));}\n  void main(){float th').replace('precision', '#extension GL_OES_standard_derivatives : enable\nprecision');
  gl.getExtension('OES_standard_derivatives');
  const pr = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(h)); return null } gl.attachShader(pr, h) } gl.linkProgram(pr); gl.useProgram(pr);
  const U = n => gl.getUniformLocation(pr, n), at = ['p', 'n', 's'].map(n => gl.getAttribLocation(pr, n)); at.forEach(a => gl.enableVertexAttribArray(a));
  const up = m => { m.b = [m.P, m.N, m.S].map(d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b }); m.i = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.I, gl.STATIC_DRAW); return m };
  const C = up(grid(crown, 144, 90, true)), Rt = up(grid(root, 72, 40, false)), Rg = up(ringM());
  const st = { yaw: 1.9, pitch: .1, full: 0, push: 9, wire: 1 }, to = { ...st, push: 0, wire: 0 }; let raf = 0, on = false, drag = null;
  const draw = () => { const w = cv.clientWidth, h = cv.clientHeight, k = Math.min(2, devicePixelRatio || 1); if (!w) return; if (cv.width !== Math.round(w * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k) } if (cv.height !== Math.round(h * k)) cv.height = Math.round(h * k);
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const a = st.yaw, b = st.pitch, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b); gl.uniformMatrix3fv(U('R'), false, [ca, sb * sa, -cb * sa, 0, cb, sb, sa, -sb * ca, cb * ca]);
    gl.uniform1f(U('asp'), w / h); gl.uniform1f(U('zoom'), Math.min(4.5, 4.7 * w / h)); gl.uniform1f(U('cy'), 3.4); gl.uniform1f(U('full'), st.full); gl.uniform1f(U('wire'), st.wire);
    const go = (m, kind, inset, push, arc = 1, al = 1) => { m.b.forEach((x, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, x); gl.vertexAttribPointer(at[i], 3, gl.FLOAT, false, 0, 0) }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.i); gl.uniform1i(U('kind'), kind); gl.uniform1f(U('inset'), inset); gl.uniform1f(U('push'), push); gl.uniform1f(U('arc'), arc); gl.uniform1f(U('al'), al); gl.drawElements(gl.TRIANGLES, m.I.length, gl.UNSIGNED_SHORT, 0) };
    gl.depthFunc(gl.LEQUAL); gl.colorMask(false, false, false, false); go(Rt, 2, 0, 0); gl.colorMask(true, true, true, true); go(Rt, 2, 0, 0); go(C, 0, .62, 0); go(C, 1, .5, st.push); go(C, 1, 0, st.push); if (st.full > .01) go(Rg, 3, 0, 0, st.full, .95) };
  const tick = () => { raf = 0; let m = 0; for (const k in st) { const d = to[k] - st[k]; st[k] += d * (k === 'yaw' ? .055 : k === 'pitch' ? .12 : .05); m += Math.abs(d) } draw(); if (on && m > .002) kick() }; const kick = () => { if (!raf) raf = requestAnimationFrame(tick) };
  cv.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); cv.classList.add('gr') });
  cv.addEventListener('pointermove', e => { if (!drag) return; to.yaw += (e.clientX - drag[0]) * .011; to.pitch = Math.max(-.5, Math.min(.6, to.pitch + (e.clientY - drag[1]) * .005)); drag = [e.clientX, e.clientY]; kick() });
  for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, () => { drag = null; cv.classList.remove('gr') });
  new ResizeObserver(() => kick()).observe(cv);
  return { st, show(v) { on = v; if (v) kick() }, set(full) { to.full = full ? 1 : 0; st.wire = 1; to.wire = 0; to.yaw = Math.round((st.yaw - 1.9) / 6.283 + (full ? 1 : 0)) * 6.283 + (full ? 2.35 : 1.9); to.pitch = .1; if (!full) st.push = Math.max(st.push, 5); to.push = 0; kick() }, turn(d) { to.yaw += d; kick() } };
};
