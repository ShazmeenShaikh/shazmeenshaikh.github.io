// Background: slow contour lines, like a map, seen through panes of architectural glass.
// The lines rise under the pointer. A click sends a ripple and nudges the glass.
{
const c = document.getElementById('bg'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const gl = c.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
if (gl) {
  const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FRAG = `precision highp float;
uniform vec2 r,m;uniform float t,s;uniform vec4 w[4];uniform vec4 b[3];uniform float g[3];
float height(vec2 p){
  vec2 q=p*.72;q.y-=s*.3;
  float h=sin(q.x*1.3+1.4*sin(q.y*.9+t*.05))+.8*sin(q.y*1.7+1.2*sin(q.x*1.1-t*.04))+.35*sin(q.x*2.7-q.y*2.1+t*.06);
  vec2 d=p-m;h+=.5*exp(-dot(d,d)*4.);
  for(int i=0;i<4;i++){float l=length(p-w[i].xy),e=l-w[i].z*.85;h+=w[i].w*sin(e*20.)*exp(-e*e*22.)*exp(-w[i].z*1.1);}
  return h;}
vec3 scene(vec2 p){
  float px=2./min(r.x,r.y),h=height(p);
  float d=length(vec2(height(p+vec2(px,0.))-h,height(p+vec2(0.,px))-h))*5.+1e-4,v=h*5.;
  vec3 col=mix(vec3(.984,.965,.933),vec3(.925,.868,.788),smoothstep(-1.4,2.1,h));
  col+=.03*smoothstep(.35,0.,abs(fract((p.x+p.y*.55)*.36+.2)-.5));
  float line=1.-smoothstep(.45,1.45,abs(fract(v-.5)-.5)/d);
  float major=1.-smoothstep(.7,1.9,abs(fract(v*.2-.5)-.5)*5./d);
  return mix(col,vec3(.60,.37,.24),line*.12+major*.13);}
void main(){
  vec2 p=(gl_FragCoord.xy*2.-r)/min(r.x,r.y);vec3 col=scene(p);
  for(int i=0;i<3;i++){
    float cs=cos(g[i]),sn=sin(g[i]);vec2 o=p-b[i].xy,d=vec2(cs*o.x+sn*o.y,-sn*o.x+cs*o.y);
    vec2 k=abs(d)-b[i].zw+.03;float e=length(max(k,0.))+min(max(k.x,k.y),0.)-.03;
    vec2 k2=abs(d-vec2(.03,-.05))-b[i].zw+.03;float e2=length(max(k2,0.))+min(max(k2.x,k2.y),0.)-.03;
    if(e>0.){col=mix(col,vec3(.55,.40,.29),.13*(1.-smoothstep(-.03,.15,e2)));continue;}
    float rim=smoothstep(-.045,0.,e),flute=i==1?sin(d.x*78.)*.014:0.;
    vec2 q=p+vec2(.05+flute,.03)-normalize(d+1e-4)*rim*.10;
    vec3 x=mix(scene(q),vec3(1.,.985,.955),.17);
    if(i==1)x+=.018*cos(d.x*78.);
    x+=.05*smoothstep(.10,0.,abs(d.x*.8+d.y*.35-.04+m.x*.1));
    x=mix(x,vec3(1.),rim*.34);x=mix(x,vec3(.66,.47,.35),smoothstep(-.006,0.,e)*.4);
    col=mix(col,x,smoothstep(0.,-.004,e));}
  gl_FragColor=vec4(col,1.);}`;
  const shader = (k, src) => { const o = gl.createShader(k); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const P = gl.createProgram();
  gl.attachShader(P, shader(gl.VERTEX_SHADER, VERT)); gl.attachShader(P, shader(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(P); gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const U = {}; for (const n of ['r', 'm', 't', 's', 'w[0]', 'b[0]', 'g[0]']) U[n] = gl.getUniformLocation(P, n);

  // x and y: resting place, as a share of the screen. w and h: size. a: lean. k: scroll speed.
  const panes = [{ x: -.60, y: .30, w: .20, h: .62, a: .10, k: .34 }, { x: .93, y: -.42, w: .30, h: .74, a: -.07, k: .52 }, { x: -.98, y: -1.35, w: .16, h: .46, a: -.14, k: .66 }]
    .map(p => ({ ...p, dx: 0, dy: 0, da: 0, vx: 0, vy: 0, va: 0, cx: 0, cy: 0 }));
  const ripples = [0, 1, 2, 3].map(() => ({ x: 0, y: 0, t: 99, on: 0 }));
  let q = 1, slow = 0, last = 0, next = 0, sc = scrollY / innerHeight, mx = 9, my = 9, tx = 9, ty = 9;
  const point = e => { const k = Math.min(innerWidth, innerHeight); return [(e.clientX * 2 - innerWidth) / k, (innerHeight - e.clientY * 2) / k]; };
  const size = () => { const k = Math.min(devicePixelRatio || 1, 1.5, 1700 / innerWidth) * q; c.width = Math.max(2, Math.round(innerWidth * k)); c.height = Math.max(2, Math.round(innerHeight * k)); gl.viewport(0, 0, c.width, c.height); };
  const draw = (n, dt) => {
    const k = Math.min(innerWidth, innerHeight), W = innerWidth / k, H = innerHeight / k, R = H + 1;
    mx += (tx - mx) * .07; my += (ty - my) * .07; sc += (scrollY / innerHeight - sc) * (still ? 1 : .12);
    panes.forEach(p => {
      p.vx += (-p.dx * 14 - p.vx * 3.2) * dt; p.vy += (-p.dy * 14 - p.vy * 3.2) * dt; p.va += (-p.da * 16 - p.va * 3) * dt;
      p.dx += p.vx * dt; p.dy += p.vy * dt; p.da += p.va * dt;
      p.cx = p.x * W + p.dx + (Math.abs(mx) < 5 ? mx * .03 : 0);
      p.cy = ((p.y * H + sc * p.k * 2 + R) % (2 * R) + 2 * R) % (2 * R) - R + p.dy + (still ? 0 : .02 * Math.sin(n / 2600 + p.x * 5));
    });
    ripples.forEach(o => { o.t += dt; });
    gl.uniform2f(U.r, c.width, c.height); gl.uniform2f(U.m, mx, my); gl.uniform1f(U.t, n / 1000 + 12); gl.uniform1f(U.s, sc);
    gl.uniform4fv(U['w[0]'], ripples.flatMap(o => [o.x, o.y, o.t, o.on && o.t < 6 ? .34 : 0]));
    gl.uniform4fv(U['b[0]'], panes.flatMap(p => [p.cx, p.cy, p.w, p.h])); gl.uniform1fv(U['g[0]'], panes.map(p => p.a + p.da));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = n => {
    requestAnimationFrame(loop); if (document.hidden || document.body.matches('.blue,.pink') || n - last < 30) return;
    const gap = n - last; if (last && gap > 75 && gap < 1000 && ++slow > 12 && q > .5) { q *= .8; slow = 0; size(); }
    last = n; draw(n, Math.min(gap, 50) / 1000);
  };
  size(); addEventListener('resize', () => { size(); draw(last, 0); });
  document.documentElement.classList.add('has-bg');
  if (still) { draw(0, 0); addEventListener('scroll', () => draw(0, 0), { passive: true }); }
  else {
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { [tx, ty] = point(e); if (mx > 5) { mx = tx; my = ty; } } }, { passive: true });
    addEventListener('pointerdown', e => {
      const [x, y] = point(e); Object.assign(ripples[next++ % 4], { x, y, t: 0, on: 1 });
      panes.forEach(p => { const ax = p.cx - x, ay = p.cy - y, l = Math.hypot(ax, ay) + .15, f = 1.5 * Math.exp(-l * .9); p.vx += ax / l * f; p.vy += ay / l * f; p.va += (ay > 0 ? -1 : 1) * Math.sign(ax || 1) * f * .6; });
    }, { passive: true });
    requestAnimationFrame(loop);
  }
}
}
