import { useLayoutEffect, useRef, useState } from 'react';

// A photo of real devices, with our own screens warped exactly onto the photo's displays.

const SIZES = { laptop: [1600, 1000], tablet: [1200, 1600], phone: [780, 1690] };

// ── perspective maths: the CSS matrix3d that maps a w×h box onto four corner points ──
function adj(m) {
  return [
    m[4] * m[8] - m[5] * m[7], m[2] * m[7] - m[1] * m[8], m[1] * m[5] - m[2] * m[4],
    m[5] * m[6] - m[3] * m[8], m[0] * m[8] - m[2] * m[6], m[2] * m[3] - m[0] * m[5],
    m[3] * m[7] - m[4] * m[6], m[1] * m[6] - m[0] * m[7], m[0] * m[4] - m[1] * m[3],
  ];
}
function mul(a, b) {
  const c = Array(9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    let s = 0;
    for (let k = 0; k < 3; k++) s += a[3 * i + k] * b[3 * k + j];
    c[3 * i + j] = s;
  }
  return c;
}
function mulv(m, v) {
  return [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
}
function basis(p) {
  const m = [p[0][0], p[1][0], p[3][0], p[0][1], p[1][1], p[3][1], 1, 1, 1];
  const v = mulv(adj(m), [p[2][0], p[2][1], 1]);
  return mul(m, [v[0], 0, 0, 0, v[1], 0, 0, 0, v[2]]);
}
export function quadMatrix(w, h, dst) {
  const src = [[0, 0], [w, 0], [w, h], [0, h]];
  const t = mul(basis(dst), adj(basis(src)));
  const n = t.map((x) => x / t[8]);
  return `matrix3d(${n[0]},${n[3]},0,${n[6]},${n[1]},${n[4]},0,${n[7]},0,0,1,0,${n[2]},${n[5]},0,1)`;
}

// ── what each screen shows ──
function ScreenContent({ p, device }) {
  const cls = `scr scr-${p.screen} scr-${device}`;
  const style = { '--accent': p.accent };
  if (p.screen === 'bhumi-signin') {
    return (
      <div className={cls} style={style}>
        {device === 'laptop' && p.url && <div className="scr-bar"><i /><i /><i /><span>{p.url}</span></div>}
        <div className="scr-body">
          <div className="scr-signin">
            <img className="scr-logo" src={p.logo} alt="" />
            <b>Welcome back</b>
            <span>Sign in to your one-stop space for volunteering with Bhumi Clubs.</span>
            <i className="scr-google"><em>G</em>Continue with Google</i>
            <i className="scr-field" />
            <i className="scr-field" />
            <i className="scr-btn">Sign in</i>
          </div>
        </div>
      </div>
    );
  }
  if (p.screen === 'logo') {
    return (
      <div className={cls} style={style}>
        <div className="scr-body"><img className="scr-logo big" src={p.logo} alt="" /><span className="scr-sub">{p.kind}</span></div>
      </div>
    );
  }
  if (p.screen === 'programme') {
    return (
      <div className={cls} style={style}>
        <div className="scr-body"><img className="scr-logo" src={p.logo} alt="" /><span className="scr-sub">{p.kind}</span></div>
      </div>
    );
  }
  return (
    <div className={cls} style={style}>
      <div className="scr-body scr-app"><span className="scr-app-name">{p.title}</span><span className="scr-sub">{p.kind}</span></div>
    </div>
  );
}

// The photo scaled to cover its box around a focus point, with every screen warped into place.
export function Scene({ p, eager = false }) {
  const box = useRef(null);
  const [fit, setFit] = useState(null);
  const { src, w, h, fx, fy, screens } = p.photo;

  useLayoutEffect(() => {
    const el = box.current;
    const measure = () => {
      const bw = el.clientWidth, bh = el.clientHeight;
      if (!bw || !bh) return;
      const s = Math.max(bw / w, bh / h);
      setFit({ s, x: (bw - w * s) * fx, y: (bh - h * s) * fy });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h, fx, fy]);

  return (
    <div className="scene" ref={box}>
      {fit && (
        <div className="scene-photo" style={{ width: w, height: h, transform: `translate(${fit.x}px, ${fit.y}px) scale(${fit.s})` }}>
          <img src={src} alt="" width={w} height={h} loading={eager ? 'eager' : 'lazy'} decoding="async" />
          {screens.map((sc, i) => {
            const [sw, sh] = SIZES[sc.device];
            const dst = sc.quad.map(([x, y]) => [(x / 100) * w, (y / 100) * h]);
            return (
              <div
                className="screen-plane"
                key={i}
                style={{ width: sw, height: sh, transform: quadMatrix(sw, sh, dst), borderRadius: sc.radius * (sw / 400) }}
              >
                <ScreenContent p={p} device={sc.device} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
