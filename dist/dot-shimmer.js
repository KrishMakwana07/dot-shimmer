/*! DotShimmer: dot-matrix image loader with reveal. No dependencies.
 *  const fx = new DotShimmer(element, { speed: 1 });
 *  await fx.reveal('photo.jpg');   fx.reset();   fx.destroy();
 *  or: <dot-shimmer style="width:400px" speed="1" src="photo.jpg"></dot-shimmer>
 */
(() => {
  const G = 24, N = 32, LOOP = 4.47;            // grid size, keyframes, seconds at speed 1
  const DATA = Uint8Array.from(atob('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'), c => c.charCodeAt(0));

  const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x+1.,1.-a.y)*.5;gl_Position=vec4(a,0,1);}';
  const FS = `
precision highp float;
varying vec2 v;
uniform sampler2D F, I;
uniform vec2 size, fit;
uniform float radius, dots, chroma, P, zm, power;
uniform vec3 base;

float field(vec2 u){                      // smooth B-spline lookup of the light field
  vec2 p = clamp(u,0.,1.)*${G}.-.5, i = floor(p), f = p-i;
  vec2 f2=f*f, f3=f2*f;
  vec2 w0=(1.-3.*f+3.*f2-f3)/6., w1=(4.-6.*f2+3.*f3)/6., w3=f3/6., w2=1.-w0-w1-w3;
  vec2 a=w0+w1, b=w2+w3, t0=(i-.5+w1/a)/${G}., t1=(i+1.5+w3/b)/${G}.;
  return texture2D(F,vec2(t0.x,t0.y)).r*a.x*a.y + texture2D(F,vec2(t1.x,t0.y)).r*b.x*a.y
       + texture2D(F,vec2(t0.x,t1.y)).r*a.x*b.y + texture2D(F,vec2(t1.x,t1.y)).r*b.x*b.y;
}
float dot1(vec2 q, vec2 off){             // one dot layer on a tilted hex lattice
  vec2 r=vec2(1.,1.7320508), h=r*.5, p=q+off;
  vec2 a=mod(p,r)-h, b=mod(p-h,r)-h;
  float d=min(length(a),length(b));
  return .65 + .9*smoothstep(.45,.2,d);
}
void main(){
  float ar=size.y/size.x;
  vec2 p=(v-.5)*vec2(1.,ar), e=abs(p)-vec2(.5,.5*ar)+radius;
  float sd=length(max(e,0.))+min(max(e.x,e.y),0.)-radius;
  float soft=mix(.016,1.5/size.x,P);
  float alpha=1.-smoothstep(-soft,0.,sd);

  float c=.961, s=.276;                   // 16 degree tilt
  vec2 q=mat2(c,s,-s,c)*(v*vec2(1.,ar))*dots;
  vec3 m=vec3(dot1(q,vec2(0.,-.14)), dot1(q,vec2(0.,.14)), dot1(q,vec2(.15,0.)));

  vec2 o=vec2(0.,.028*chroma);
  vec3 L=vec3(field(v+o), field(v), field(v-o));
  vec3 col=base + L*.43*m*(1.-smoothstep(0.,.18,P));

  if(P>0.){
    float ease=1.-pow(1.-smoothstep(0.,1.,P),2.);
    float z=1.+.24*zm*(1.-ease);                       // zoom out into place
    vec2 d=(v-.5)*vec2(1.,ar); float r=length(d)/length(vec2(.5,.5*ar));
    vec2 dir=d/max(length(d),.001);
    float front=smoothstep(.1,.68,P)*1.55-.15;         // shockwave from the centre
    float ring=exp(-pow((r-front)/.11,2.))*(1.-smoothstep(.55,.8,P))*power;
    vec2 u=(v-.5)/z*fit+.5 - dir*ring*.035;
    float bloom=sin(3.14159*smoothstep(.15,.9,P));
    vec2 split=dir*(.005*bloom*power+.005*ring);       // lens colour split
    vec3 img=vec3(texture2D(I,u+split).r, texture2D(I,u).g, texture2D(I,u-split).b);
    vec3 glow=vec3(0.);
    for(int k=0;k<8;k++){ float an=float(k)*.785398;
      glow+=texture2D(I,u+vec2(cos(an),sin(an))*.028).rgb; }
    glow/=8.;
    float lum=dot(glow,vec3(.3,.6,.1));
    float show=smoothstep(r-.22,r+.06,front+(lum-.5)*.45*(1.-P));
    vec3 lit=img*(1.+.15*bloom)+glow*glow*.4*bloom;
    lit*=mix(vec3(1.),m,clamp(bloom*.3+ring,0.,1.));
    col=mix(col,lit,show);
    col+=ring*m*vec3(.32,.3,.28);                      // glowing dot ring
    float x=(v.x+v.y)*.5, sweep=mix(-.2,1.2,smoothstep(.55,.95,P));
    col+=exp(-pow((x-sweep)/.07,2.))*.2*power;          // one glass sheen
    col=mix(col,texture2D(I,(v-.5)*fit+.5).rgb,smoothstep(.9,1.,P));
  }
  gl_FragColor=vec4(min(col,1.)*alpha,alpha);
}`;

  const spline = (a, b, c, d, t) =>
    b + .5 * t * (c - a + t * (2*a - 5*b + 4*c - d + t * (3*(b - c) + d - a)));

  class DotShimmer {
    constructor(host, opts = {}) {
      this.host = host;
      this.o = { speed: 1, radius: .11, dots: 70, chroma: 1, color: '#181818', duration: 1800, effect: 'both', intensity: 1, ...opts };
      this.canvas = document.createElement('canvas');
      this.canvas.style.cssText = 'display:block;width:100%;height:100%';
      this.canvas.setAttribute('role', 'img');
      this.canvas.setAttribute('aria-label', 'Loading image');
      host.appendChild(this.canvas);
      this.frame = new Uint8Array(G * G);
      this.time = 0; this.p = 0; this.job = 0; this.last = null; this.visible = true;
      this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.gl = this.canvas.getContext('webgl', { premultipliedAlpha: true });
      if (!this.gl) { host.style.background = this.o.color; return; }
      this.lost = e => { e.preventDefault(); cancelAnimationFrame(this.raf); };
      this.restored = () => { this._init(); this._start(); };
      this.canvas.addEventListener('webglcontextlost', this.lost);
      this.canvas.addEventListener('webglcontextrestored', this.restored);
      this.io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; });
      this.io.observe(host);
      this._init(); this._start();
    }
    _init() {
      const gl = this.gl, prog = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
        gl.attachShader(prog, s);
      }
      gl.linkProgram(prog); gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      this.u = {};
      for (const n of ['F','I','size','fit','radius','dots','chroma','P','zm','power','base'])
        this.u[n] = gl.getUniformLocation(prog, n);
      gl.uniform1i(this.u.F, 0); gl.uniform1i(this.u.I, 1);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      this.tex = [0, 1].map(i => {
        const t = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t);
        for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        return t;
      });
      if (this.img) this._upload(this.img);
    }
    _upload(img) {
      const gl = this.gl, max = Math.min(2048, gl.getParameter(gl.MAX_TEXTURE_SIZE));
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.tex[1]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c);
    }
    _start() {
      cancelAnimationFrame(this.raf); this.last = null;
      const tick = now => {
        const dt = this.last === null ? 0 : Math.min((now - this.last) / 1000, .1);
        this.last = now;
        this.time += dt * this.o.speed * (this.calm ? .25 : 1);
        if (this.done) {
          this.p = this.calm ? 1 : Math.min(1, this.p + dt * 1000 / this.o.duration);
          if (this.p === 1) this._finish(true);
        }
        this._shake();
        if (this.visible) this._draw();
        this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    }
    _draw() {
      const gl = this.gl, cv = this.canvas, dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
      if (!w || !h) return;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
      const t = (this.time / LOOP % 1) * N, i = Math.floor(t), f = t - i;
      const [a, b, c, d] = [-1, 0, 1, 2].map(k => (i + k + N) % N * G * G);
      for (let n = 0; n < G * G; n++)
        this.frame[n] = Math.max(0, Math.min(255, spline(DATA[a+n], DATA[b+n], DATA[c+n], DATA[d+n], f)));
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex[0]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, G, G, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, this.frame);
      const o = this.o, u = this.u, rgb = parseInt(o.color.slice(1), 16);
      const ia = this.img ? this.img.width / this.img.height : 1, ca = w / h;
      gl.uniform2f(u.size, w, h);
      gl.uniform2f(u.fit, Math.min(1, ca / ia), Math.min(1, ia / ca));   // object-fit: cover
      gl.uniform1f(u.radius, o.radius); gl.uniform1f(u.dots, o.dots);
      gl.uniform1f(u.chroma, o.chroma); gl.uniform1f(u.P, this.p);
      gl.uniform1f(u.zm, this._has('zoom') ? o.intensity : 0); gl.uniform1f(u.power, o.intensity);
      gl.uniform3f(u.base, (rgb >> 16 & 255) / 255, (rgb >> 8 & 255) / 255, (rgb & 255) / 255);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    _has(name) { return !this.calm && (this.o.effect === name || this.o.effect === 'both'); }
    _finish(ok) { const done = this.done; this.done = null; done?.(ok); }
    _shake() {                               // damped impact shake with a small pop
      const t = (this.p - .26) / .5;
      let css = '';
      if (this._has('shake') && t > 0 && t < 1) {
        const k = (1 - t) ** 2 * this.o.intensity, px = this.canvas.clientWidth * .028 * k;
        css = `translate(${Math.sin(t*44) * px}px,${Math.cos(t*35) * px * .6}px) ` +
              `rotate(${Math.sin(t*31) * 1.4 * k}deg) scale(${1 + .045 * Math.sin(Math.PI * t) * this.o.intensity})`;
      }
      if (this.canvas.style.transform !== css) this.canvas.style.transform = css;
    }
    /** Load an image, then run the reveal. Cross-origin images need CORS headers. */
    async reveal(src, alt = 'Image') {
      const job = ++this.job;
      this._finish(false);
      const img = new Image();
      img.crossOrigin = 'anonymous'; img.src = src;
      await img.decode();
      if (job !== this.job) return false;
      this.canvas.setAttribute('aria-label', alt);
      if (!this.gl) { img.style.cssText = 'width:100%;height:100%;object-fit:cover'; this.canvas.replaceWith(img); this.fallback = img; return true; }
      this.img = img; this._upload(img); this.p = 0;
      return new Promise(res => { this.done = res; });
    }
    reset() {
      this.job++; this.p = 0; this._finish(false); this.img = null;
      this.canvas.style.transform = '';
      if (this.fallback) { this.fallback.replaceWith(this.canvas); this.fallback = null; }
      this.canvas.setAttribute('aria-label', 'Loading image');
    }
    set(opts) { Object.assign(this.o, opts); }
    destroy() {
      this.job++; cancelAnimationFrame(this.raf); this.io?.disconnect();
      this.canvas.removeEventListener('webglcontextlost', this.lost);
      this.canvas.removeEventListener('webglcontextrestored', this.restored);
      this.gl?.getExtension('WEBGL_lose_context')?.loseContext();
      this.fallback?.remove(); this.canvas.remove();
    }
  }

  // <card-shimmer effect="zoom"><img src="photo.jpg"></card-shimmer>
  class DotShimmerElement extends (typeof HTMLElement === 'undefined' ? class {} : HTMLElement) {
    static get observedAttributes() { return ['src', 'api', 'speed', 'effect', 'intensity']; }
    connectedCallback() {                     // wait for the page, so a child <img> exists
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => this._mount(), { once: true });
      else this._mount();
    }
    _mount() {
      if (!this.isConnected || this.fx) return;
      if (this.localName === 'dot-shimmer') {
        this.style.display = 'block';
        if (!this.style.aspectRatio) this.style.aspectRatio = '1';
      }
      const width = this.getAttribute('width'), ratio = this.getAttribute('ratio');
      if (width) this.style.width = /^\d+$/.test(width) ? width + 'px' : width;
      if (ratio) this.style.aspectRatio = ratio;
      const opts = {};
      for (const k of ['speed','radius','dots','chroma','duration','intensity'])
        if (this.hasAttribute(k)) opts[k] = +this.getAttribute(k);
      for (const k of ['effect','color'])
        if (this.hasAttribute(k)) opts[k] = this.getAttribute(k);
      this.run = 0;
      this.fx = new DotShimmer(this, opts);
      this._play();
    }
    async _play() {
      const run = ++this.run, fx = this.fx, img = this.querySelector(':scope > img');
      let src = this.getAttribute('src') || img?.getAttribute('src');
      const api = this.getAttribute('api');
      if (!src && !api) return;               // keep loading until src is set
      try {
        await new Promise(done => setTimeout(done, 1000 * (+this.getAttribute('delay') || 0)));
        if (!src) {
          const res = await fetch(api);
          if (!res.ok) throw new Error(`${api} returned ${res.status}`);
          src = (await res.json()).url;
          if (!src) throw new Error(`${api} must return { "url": "..." }`);
        }
        if (run !== this.run || fx !== this.fx) return;
        if (await fx.reveal(src, this.getAttribute('alt') || img?.alt || 'Image'))
          this.dispatchEvent(new Event('reveal-done'));
      } catch (err) {
        if (run !== this.run) return;
        fx.reset(); console.error(err);
        this.dispatchEvent(new Event('reveal-error'));
      }
    }
    disconnectedCallback() { this.run++; this.fx?.destroy(); this.fx = null; }
    attributeChangedCallback(name, old, val) {
      if (!this.fx) return;
      if (name === 'effect') this.fx.set({ effect: val || 'both' });
      else if (name === 'speed' || name === 'intensity') this.fx.set({ [name]: val === null ? 1 : +val });
      else if (val) this._play();
      else { this.run++; this.fx.reset(); }
    }
  }
  if (typeof customElements !== 'undefined' && !customElements.get('card-shimmer')) {
    const css = document.createElement('style');
    css.textContent = ':where(card-shimmer){display:block;width:400px;max-width:100%;aspect-ratio:1}card-shimmer>img{display:none}';
    (document.head || document.documentElement).appendChild(css);
    customElements.define('card-shimmer', class extends DotShimmerElement {});
    if (!customElements.get('dot-shimmer')) customElements.define('dot-shimmer', DotShimmerElement);
  }
  if (typeof window !== 'undefined') window.DotShimmer = DotShimmer;
})();
