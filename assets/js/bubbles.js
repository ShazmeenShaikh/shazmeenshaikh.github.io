// Poems page only: dusty pink silk with glass bubbles, filling the window. Move to lean on them, click to push them.
{
const box = document.getElementById('v-poems'), c = document.getElementById('bubbles'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const gl = c.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
if (gl) {
  const N = 6;
  const FRAG = `precision highp float;uniform vec2 r;uniform float t;uniform vec3 b[${N}];
vec3 silk(vec2 p){p*=.7;for(float i=1.;i<5.;i++){p.x+=.62/i*sin(i*1.35*p.y+t*.2+i*1.7);p.y+=.5/i*cos(i*1.55*p.x-t*.15+i*2.3);}
  float f=.5+.5*sin(p.x*1.5+p.y*1.2);return mix(vec3(.965,.895,.885),vec3(.885,.745,.735),smoothstep(.1,.95,f));}
void main(){vec2 p=(gl_FragCoord.xy*2.-r)/r.y;vec3 col=silk(p);
  for(int i=0;i<${N};i++){float R=b[i].z;vec2 d=(p-b[i].xy)/R;float l=length(d);if(l>1.2)continue;
    if(l>=1.){col=mix(col,vec3(.70,.50,.50),.22*smoothstep(1.2,.9,length(d-vec2(.03,-.08))));continue;}
    float z=sqrt(1.-l*l);vec3 n=vec3(d,z);vec2 q=p-n.xy*R*(.3+1.5*(1.-z));vec3 g=silk(q*1.6);
    float e=pow(1.-z,2.4);g=mix(g,vec3(.74,.50,.52),e*.5);g=mix(g,vec3(1.),e*e*.55);
    g+=.95*pow(max(dot(n,normalize(vec3(-.55,.62,.62))),0.),90.)+.3*pow(max(dot(n,normalize(vec3(.6,-.62,.5))),0.),26.);
    col=mix(col,min(g,1.),smoothstep(1.,.98,l));}
  gl_FragColor=vec4(col,1.);}`;
  const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(P); gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const ur = gl.getUniformLocation(P, 'r'), ut = gl.getUniformLocation(P, 't'), ub = gl.getUniformLocation(P, 'b[0]');
  // x: share of the width. y and r: share of the height.
  const B = [[-.86, .38, .30], [-.66, -.55, .19], [.88, -.30, .36], [.67, .62, .16], [-.97, -.62, .14], [.95, .72, .12]].map(([x, y, r]) => ({ x, y, r, dx: 0, dy: 0, vx: 0, vy: 0 }));
  let W = 1, last = 0, seen = false, px = 99, py = 99;
  const size = () => { const k = Math.min(devicePixelRatio || 1, 1.25), w = c.clientWidth, h = c.clientHeight; if (!w) return false; const cw = Math.round(w * k), ch = Math.round(h * k); if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; gl.viewport(0, 0, cw, ch); } W = w / h; return true; };
  const at = e => { const q = c.getBoundingClientRect(); return [(e.clientX - q.left) / q.width * 2 * W - W, 1 - (e.clientY - q.top) / q.height * 2]; };
  const draw = (n, dt) => {
    if (!size()) return;
    const f = B.flatMap((b, i) => {
      const R = b.r * Math.min(1, W * .55), x = b.x * W + .05 * Math.sin(n / 3100 + i * 2), y = b.y + .07 * Math.cos(n / 2700 + i * 1.7), l = Math.hypot(x + b.dx - px, y + b.dy - py), g = l < .9 ? (.9 - l) * 1.6 : 0;
      b.vx += (-b.dx * 7 - b.vx * 2 + (x + b.dx - px) / (l + .1) * g) * dt; b.vy += (-b.dy * 7 - b.vy * 2 + (y + b.dy - py) / (l + .1) * g) * dt;
      b.dx += b.vx * dt; b.dy += b.vy * dt; return [x + b.dx, y + b.dy, R];
    });
    gl.uniform2f(ur, c.width, c.height); gl.uniform1f(ut, n / 1000 + 30); gl.uniform3fv(ub, f); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && still) draw(0, 0); }).observe(c);
  if (!still) {
    const loop = n => { requestAnimationFrame(loop); if (!seen || document.hidden || n - last < 30) return; const d = Math.min(n - last, 50) / 1000; last = n; draw(n, d); }; requestAnimationFrame(loop);
    box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') [px, py] = at(e); }, { passive: true }); box.addEventListener('pointerleave', () => { px = py = 99; });
    box.addEventListener('pointerdown', e => { const [x, y] = at(e); B.forEach((b, i) => { const ax = b.x * W + b.dx - x, ay = b.y + b.dy - y, l = Math.hypot(ax, ay) + .12, f = 3.2 * Math.exp(-l * .8); b.vx += ax / l * f; b.vy += ay / l * f; }); }, { passive: true });
  } else addEventListener('resize', () => draw(0, 0));
}
}
