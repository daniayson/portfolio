/*
 * Watercolor, simulated. The physics follows the ideas in Curtis et al.,
 * "Computer-Generated Watercolor" (1997), simplified to run behind a web page.
 *
 * Every spot of paper holds water, pigment floating in that water, and pigment
 * that has settled into the paper.
 *  - The mouse is a brush loaded with clean water. It never adds paint.
 *  - Water runs from deep to shallow and has a real edge: paper is wet or it isn't.
 *    It runs unevenly through the fibres, so that edge is crinkled.
 *  - Water lifts settled pigment and carries it along. Where the water gets thin,
 *    at its edge, pigment drops out and leaves the fine dark line of a bloom.
 *  - Pigment is only moved, never added or lost: paint that spreads gets paler.
 *    Some always stays stained into the paper, so nothing is wiped clean.
 *  - Yellow, pink and green are separate pigments: they mix only where water
 *    carries them together.
 *  - Once dry, it slowly eases back to the original painting.
 *
 * Distances are Figma pixels (the 1440 frame), so it looks the same at any size.
 * Drawn by components/watercolor/Watercolor.jsx.
 */
const LOOK = {
  strength: 0.34,  // how rich the untouched paint is
  brush: 135,      // size of the wet brush
  soak: 0.16,      // seconds of hovering until the paper is soaked
  flow: 0.34,      // how fast water runs through the paper
  mix: 0.24,       // how much pigment wanders by itself in wet areas
  lift: 5,         // how quickly water picks settled paint back up
  stain: 0.32,     // how much paint can never be lifted (0-1)
  show: 0.9,       // how visible thinned-out paint stays (0 = true to life)
  grain: 0.5,      // how much pigment gathers in the paper's tooth
  glide: 0.11,     // seconds the brush trails behind the mouse: higher is silkier
  dry: 4,          // seconds the paper stays wet
  pour: 1,         // speed of the spill when the page opens: 2 is twice as fast
  settle: 10,      // seconds to return to the original painting
}

// Each puddle: where it spills from, where it ends up, radius, water, seed, wait, run.
// p holds to the left edge and q to the right one, so they frame the page at any width.
const PAINTING = {
  top: `
        float yellow = puddle(p,vec2(-20,590),vec2(90,530),255.,.82,1.3,0.0,3.6)     // left: a watery wash
                     + puddle(p,vec2(120,500),vec2(165,455),88.,.20,6.7,1.5,2.2)
                     + puddle(q,vec2(1430,50),vec2(1235,10),440.,.78,8.7,0.1,4.1)    // right: the same, larger
                     + puddle(q,vec2(1120,40),vec2(1050,95),120.,.18,5.2,1.5,2.4)
                     + puddle(q,vec2(1310,300),vec2(1300,365),84.,.15,9.4,1.9,2.2)
                     + puddle(q,vec2(884,232),vec2(884,232),11.,.3,7.7,2.3,0.6);     // a drip
        float pink   = puddle(q,vec2(1450,110),vec2(1385,140),185.,.15,2.9,0.7,3.3)   // blooms out of the top right corner
                     + puddle(q,vec2(1395,505),vec2(1395,505),17.,.15,1.9,2.7,0.7);
        float green  = puddle(p,vec2(-20,640),vec2(15,610),150.,.15,4.1,0.8,3.0)     // pools low on the left
                     + puddle(q,vec2(905,120),vec2(905,120),13.,.2,6.1,2.5,0.6);`,
  bottom: `
        float yellow = puddle(p,vec2(1470,1940),vec2(1260,1850),290.,.78,12.3,0.0,3.9)  // a watery wash
                     + puddle(p,vec2(1185,1915),vec2(1120,1850),95.,.2,5.2,1.3,2.3);
        float pink   = puddle(p,vec2(1012,1735),vec2(1012,1735),17.,.15,1.9,2.6,0.7);   // a drip
        float green  = puddle(p,vec2(1470,1790),vec2(1425,1760),150.,.15,4.1,0.7,3.1);`, // pools at the right edge
}

/**
 * Paints on `canvas`, or returns null where the browser can't.
 *   getView  { s, ox, oy }: window px per Figma px, and where Figma's 0, 0 sits
 *   hold     ms to wait before the spill, or a promise to wait for
 *   sheet    which painting: 'top' (the hero) or 'bottom' (above the footer)
 *   dry      already painted: no spill
 */
export default function startWatercolor(canvas, getView, { hold = 0, sheet = 'top', dry = false } = {}) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false })
  if (!gl) return null
  // Full precision where the browser has it; half is enough to look right.
  const fine = gl.getExtension('EXT_color_buffer_float')
  if (!fine && !gl.getExtension('EXT_color_buffer_half_float')) return null
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  const STEPS = 36 // small simulation steps per frame

  const VS = `#version 300 es
  out vec2 uv; void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); uv=p; gl_Position=vec4(p*2.-1.,0,1); }`
  const HEAD = `#version 300 es
  precision highp float; in vec2 uv; layout(location=0) out vec4 o; uniform vec2 size;
  `
  const program = body => {
    const p = gl.createProgram()
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, HEAD + body]]) {
      const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh)
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh))
      gl.attachShader(p, sh)
    }
    gl.linkProgram(p)
    const u = {}
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n)
    }
    return { p, u }
  }

  const NOISE = `
      uniform float ox,oy;
      float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
        return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
      float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s/.97; }
  `
  const P = {
    // The paper. y: how absorbent it is, z: grain, w: mottling.
    paper: program(NOISE + `
      void main(){
        vec2 p = vec2(uv.x,1.-uv.y)*size; p -= vec2(ox,oy);
        o = vec4(0, .45*fbm(p/36.+5.)+.3*fbm(p/11.+1.)+.25*fbm(p/120.+2.), .6*n(p/1.7)+.4*n(p/4.3), fbm(p/62.+9.));
      }`),
    // The painting. x: yellow, y: pink, z: green.
    paint: program(NOISE + `
      uniform float wide; // how far the right edge is from the 1440 frame's
      uniform float age; // seconds since the paint started pouring
      // One puddle. water 0: thick, rich paint with a soft body.
      // water 1: mostly water, so it is pale and its pigment dried at the rim.
      // It starts at 'from' after 'wait' seconds and runs out to its full shape in
      // 'run' seconds: quick at first, then creeping as the paper drinks it.
      float puddle(vec2 p, vec2 from, vec2 c, float r, float water, float seed, float wait, float run){
        float x = clamp((age-wait)/run,0.,1.), s = min(1.,r/170.);
        if(x<=0. || length(p-c)>r*1.5+length(from-c)*(1.-x)+100.) return 0.;
        float g = 1.-pow(1.-mix(x,x*x*(3.-2.*x),.4),2.8);
        c = mix(from,c,g);
        float d = length(p-c)-r*g + ((fbm(p/(70.+140.*s)+seed)-.5)*r*.8 + (fbm(p/(20.+32.*s)+seed*2.)-.5)*50.*s + (fbm(p/11.+seed)-.5)*6.)*mix(.25,1.,g);
        if(g<1.) d += (1.-g)*g*4.*(fbm(p/55.+seed*3.)-.5)*130.*s;   // runs ahead in some places, lags in others
        float bleed = smoothstep(.45,.64,fbm(p/220.+seed+11.))*s;
        float soft = mix(4.,120.,bleed);
        float fill = 1.-smoothstep(-soft,soft*.3,d);
        float pool = .35+1.3*fbm(p/mix(90.,160.,water)+seed+3.);    // pigment settles unevenly
        float rim = exp(-abs(d+5.)/5.)*(1.-bleed);
        float body = mix(.95,.20,water)*pool;
        return fill*body*(1.+1.3*(1.-g)) + rim*mix(.10,.20,water)*(1.+1.2*(1.-g)) + fill*exp(min(d,0.)/30.)*.14*(1.-bleed);
      }
      void main(){
        vec2 p = vec2(uv.x,1.-uv.y)*size; p -= vec2(ox,oy); vec2 q = p+vec2(wide,0);
${PAINTING[sheet]}
        o = vec4(yellow,pink,green,1);
      }`),
    small: program(`uniform sampler2D art; uniform vec2 cell; void main(){ vec3 s=vec3(0);
      for(int i=0;i<4;i++) for(int j=0;j<4;j++) s+=texture(art,uv+(vec2(i,j)-1.5)*.25*cell).xyz; o=vec4(s/16.,1); }`),
    // wet: floating pigments (xyz) and water (w). dry: settled pigments (xyz)
    // and how reworked this spot is (w).
    step: program(`
      layout(location=1) out vec4 o2;
      uniform sampler2D wet,dried,start,wash; uniform float k,dt,r,flow,mixing,lift,stain,brush,dry,settle; uniform vec2 a,b;
      float perm(ivec2 c, ivec2 m){ return exp2((texture(wash,(vec2(c)+.5)/vec2(m)).y-.5)*8.); }
      void main(){
        ivec2 c=ivec2(gl_FragCoord.xy), m=textureSize(wet,0);
        vec4 s=texelFetch(wet,c,0), z=texelFetch(dried,c,0);
        float pc=perm(c,m), dw=0.; vec3 dp=vec3(0), cs=s.xyz/max(s.w,1e-4);
        for(int i=0;i<4;i++){
          ivec2 q=clamp(c+ivec2(i==0?1:i==1?-1:0, i==2?1:i==3?-1:0), ivec2(0), m-1);
          vec4 t=texelFetch(wet,q,0); float f=sqrt(pc*perm(q,m)); vec3 ct=t.xyz/max(t.w,1e-4);
          // Water runs downhill, carrying the pigment of the side it came from.
          float run=min(.2,flow*k*f*.5*(s.w+t.w))*(t.w-s.w);
          dw+=run; dp+=run*(run>0.?ct:cs);
          // Pigment also wanders on its own, but only between two wet spots.
          dp+=min(.05,mixing*k*.5)*min(s.w,t.w)*(ct-cs);
        }
        s.xyz=max(s.xyz+dp,0.); s.w+=dw;
        // The brush, with a definite edge.
        vec2 p=uv*size, ab=b-a; float g=clamp(dot(p-a,ab)/max(dot(ab,ab),1e-4),0.,1.);
        float d=length(p-a-ab*g)/(r*mix(.8,1.2,texture(wash,uv).y)), dab=max(0.,1.-d*d);
        s.w+=max(0.,1.-s.w)*brush*dab*dab;
        s.w=max(0.,s.w*exp(-dt/dry)-dt*.035);
        // Lifting and settling.
        vec3 first=texelFetch(start,c,0).xyz;
        vec3 up=max(vec3(0),z.xyz-stain*first)*(1.-exp(-dt*lift*smoothstep(0.,.3,s.w)));
        vec3 down=s.xyz*(s.w<.0015?1.:1.-exp(-dt*(.25+9.*(1.-smoothstep(0.,.12,s.w)))));
        s.xyz+=up-down; z.xyz+=down-up;
        z.w+=(1.-z.w)*(1.-exp(-dt*6.*smoothstep(0.,.15,s.w)));
        float back=(1.-exp(-dt/settle))*(1.-smoothstep(0.,.05,s.w));   // only once it is dry
        z.xyz=mix(z.xyz,first,back); z.w*=1.-back;
        o=s; o2=z;
      }`),
    first: program(`layout(location=1) out vec4 o2; uniform sampler2D start; void main(){ o=vec4(0); o2=vec4(texture(start,uv).xyz,0); }`),
    // While paint is still pouring: whatever just arrived joins what is on the paper.
    arrive: program(`layout(location=1) out vec4 o2; uniform sampler2D wet,dried,start,before; void main(){
      o=texture(wet,uv); vec4 z=texture(dried,uv); o2=vec4(max(z.xyz+texture(start,uv).xyz-texture(before,uv).xyz,0.),z.w); }`),
    copy: program(`uniform sampler2D now; void main(){ o=texture(now,uv); }`),
    show: program(`
      uniform sampler2D wet,dried,start,wash,art; uniform float strength,tooth,visible,left,top,bottom;
      vec4 smooth_(sampler2D t, vec2 u){ // cubic, so the small grid never shows
        vec2 s=vec2(textureSize(t,0)), p=u*s-.5, f=fract(p); p-=f;
        vec2 w0=(1.-f)*(1.-f)*(1.-f)/6., w1=(4.-6.*f*f+3.*f*f*f)/6., w3=f*f*f/6., w2=1.-w0-w1-w3;
        vec2 g0=w0+w1, g1=w2+w3, h0=(p-.5+w1/g0)/s, h1=(p+1.5+w3/g1)/s;
        return g0.y*(g0.x*texture(t,h0)+g1.x*texture(t,vec2(h1.x,h0.y)))
             + g1.y*(g0.x*texture(t,vec2(h0.x,h1.y))+g1.x*texture(t,h1));
      }
      void main(){
        vec4 here=texture(wash,uv), s=smooth_(wet,uv), z=smooth_(dried,uv);
        float e=clamp(z.w,0.,1.);
        // x: yellow, y: pink, z: green. Fine detail dissolves when wet.
        vec3 a=max(s.xyz+z.xyz+(texture(art,uv).xyz-smooth_(start,uv).xyz)*(1.-e),0.);
        float all=a.x+a.y+a.z;
        a*=1.+visible*e*exp(-all*3.5);                              // keeps thin paint readable
        a*=1.+e*(here.w-.5)*.6;                                     // dries a little unevenly
        a*=1.+tooth*(here.z-.5)*(1.-.6*smoothstep(0.,.3,s.w));      // pigment sits in the paper's tooth
        a*=strength;
        // The light each pigment soaks up: red, green, blue. The second set is for thick paint.
        mat3 thin=mat3(0.,.095,.52,  .005,.29,.13,  .25,.075,.44);
        mat3 thick=mat3(0.,.033,.12,  0.,.05,.02,  .03,0.,.04);
        o=vec4(exp(-(thin*a)-(thick*(a*a)))*(1.-.014*smoothstep(0.,.35,s.w)),1); // wet paper is a touch darker
        // Where the sheet stops mid-page, everything fades to clean paper so its edge never shows.
        vec2 q=vec2(uv.x,1.-uv.y)*size;
        float in_=mix(1.,smoothstep(0.,160.,q.x),left)*mix(1.,smoothstep(0.,160.,q.y),top)*mix(1.,smoothstep(0.,160.,size.y-q.y),bottom);
        o.rgb=mix(vec3(1),o.rgb,in_);
      }`),
  }

  const target = (w, h, full = false) => {
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex)
    full &&= fine
    gl.texImage2D(gl.TEXTURE_2D, 0, full ? gl.RGBA32F : gl.RGBA16F, w, h, 0, gl.RGBA, full ? gl.FLOAT : gl.HALF_FLOAT, null)
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, full ? gl.NEAREST : gl.LINEAR)
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE)
    const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT)
    return { tex, fb, w, h }
  }
  // Two full-precision targets written together: the wet layer and the dry one.
  const pair = (w, h) => {
    const wet = target(w, h, true), dry = target(w, h, true)
    gl.bindFramebuffer(gl.FRAMEBUFFER, wet.fb)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, dry.tex, 0)
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1])
    return { wet, dry, fb: wet.fb, w, h }
  }
  const free = t => t.wet ? (free(t.wet), free(t.dry)) : (gl.deleteTexture(t.tex), gl.deleteFramebuffer(t.fb))

  let T = {}, size = [1, 1], view
  const draw = (prog, to, uniforms) => {
    gl.useProgram(prog.p); gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.fb : null)
    gl.viewport(0, 0, to ? to.w : canvas.width, to ? to.h : canvas.height)
    let unit = 0
    for (const [k, v] of Object.entries({ size, ...uniforms })) {
      if (!prog.u[k]) continue
      if (v.tex) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, v.tex); gl.uniform1i(prog.u[k], unit++) }
      else if (v.length) gl.uniform2fv(prog.u[k], v)
      else gl.uniform1f(prog.u[k], v)
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const POUR = 4.3 // seconds until the last puddle stops
  let age = still.matches || dry ? POUR : 0
  function pour() { // paints the sheet as it looks 'age' seconds into the spill
    draw(P.paint, T.art, { ox: view.ox / view.s, oy: (view.oy || 0) / view.s, wide: 1440 - size[0], age })
    draw(P.small, T.start, { art: T.art, cell: [1 / T.start.w, 1 / T.start.h] })
  }
  function resize() {
    view = getView()
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    canvas.width = w; canvas.height = h // soft paint needs no extra pixels
    size = [w / view.s, h / view.s]
    Object.values(T).forEach(free)
    const gw = Math.round(size[0] / 3), gh = Math.round(size[1] / 3)
    T = { wash: target(w, h), art: target(w, h), start: target(gw, gh), before: target(gw, gh), wet: target(gw, gh), dried: target(gw, gh), now: pair(gw, gh), next: pair(gw, gh) }
    draw(P.paper, T.wash, { ox: view.ox / view.s, oy: (view.oy || 0) / view.s })
    pour()
    draw(P.first, T.now, { start: T.start })
    show()
    if (age < POUR) wake()
  }
  function show() {
    draw(P.copy, T.wet, { now: T.now.wet }); draw(P.copy, T.dried, { now: T.now.dry })
    draw(P.show, null, { wet: T.wet, dried: T.dried, start: T.start, wash: T.wash, art: T.art, strength: LOOK.strength, tooth: LOOK.grain, visible: LOOK.show, left: +(sheet === 'bottom'), top: +(sheet === 'bottom'), bottom: +(sheet === 'top') })
  }

  // mouse: where the pointer is. pos: the brush, drifting after it on a soft spring.
  let seen = true // on screen
  let mouse = null, pos = null, vel = [0, 0], last = 0, awakeUntil = 0, raf = 0, load = 0
  function step(dt) {
    if (age < POUR) {
      [T.start, T.before] = [T.before, T.start]
      age = Math.min(POUR, age + dt * LOOK.pour); pour()
      draw(P.arrive, T.next, { wet: T.now.wet, dried: T.now.dry, start: T.start, before: T.before });
      [T.now, T.next] = [T.next, T.now]
    }
    let a = [0, 0], b = [0, 0]
    if (mouse) {
      a = pos
      const w = 2 / LOOK.glide, x = w * dt, e = Math.exp(-x) // critically damped: no wobble
      b = [0, 1].map(i => {
        const off = pos[i] - mouse[i], t = (vel[i] + w * off) * dt
        vel[i] = (vel[i] - w * t) * e
        return mouse[i] + (off + t) * e
      })
      pos = b
    }
    const sub = dt / STEPS, brush = mouse ? 1 - Math.exp(-sub * load / LOOK.soak) : 0
    load *= Math.exp(-dt / 1.2) // a brush held still runs out of water
    for (let i = 0; i < STEPS; i++) {
      draw(P.step, T.next, { wet: T.now.wet, dried: T.now.dry, start: T.start, wash: T.wash, k: dt * 60, dt: sub, r: LOOK.brush, brush, a, b, flow: LOOK.flow, mixing: LOOK.mix, lift: LOOK.lift, stain: LOOK.stain, dry: LOOK.dry, settle: LOOK.settle });
      [T.now, T.next] = [T.next, T.now]
    }
  }
  function frame(now) {
    if (!T.now) { raf = 0; return } // no size yet: resize() starts it
    step(Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000))); last = now; show()
    raf = seen && (age < POUR || now < awakeUntil) ? requestAnimationFrame(frame) : 0 // sleeps once everything has settled
  }
  const wake = () => { if (!raf && seen && !held) { last = performance.now(); raf = requestAnimationFrame(frame) } }
  addEventListener('pointermove', e => {
    if (still.matches || held || e.pointerType === 'touch') return // a finger is scrolling
    const r = canvas.getBoundingClientRect(), edge = LOOK.brush * view.s
    // too far from this sheet to touch it: let it rest
    if (e.clientX < r.left - edge || e.clientX > r.right + edge || e.clientY < r.top - edge || e.clientY > r.bottom + edge) { mouse = pos = null; return }
    mouse = [(e.clientX - r.left) / view.s, (r.bottom - e.clientY) / view.s]
    load = 1
    if (!pos) { pos = mouse; vel = [0, 0] } // just came in: start here, don't sweep across
    awakeUntil = performance.now() + (LOOK.dry * 3 + LOOK.settle * 5) * 1000
    wake()
  }, { passive: true, signal: events.signal })
  document.documentElement.addEventListener('pointerleave', () => { mouse = pos = null }, { signal: events.signal })
  // Rests while it is off screen.
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && (age < POUR || performance.now() < awakeUntil)) wake() })

  let held = true, timer = 0 // the spill waits behind the loading screen
  resize()
  io.observe(canvas)
  const go = () => { if (events.signal.aborted) return; held = false; if (age < POUR) wake() }
  if (hold.then) hold.then(go); else timer = setTimeout(go, still.matches ? 0 : hold)
  /** Stops everything and hands the graphics memory back. */
  const stop = () => {
    events.abort(); io.disconnect(); clearTimeout(timer); cancelAnimationFrame(raf)
    T = {}
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
  // Jumps to a moment of the spill (for testing).
  const pourTo = t => { cancelAnimationFrame(raf); raf = 0; age = Math.min(POUR, t); pour(); draw(P.first, T.now, { start: T.start }); show() }
  return { resize, stop, pourTo }
}
