"use client";
/* eslint-disable react-hooks/immutability -- react-three-fiber mutates three.js objects inside useFrame by design */

/* All WebGL for /prl lives in this one lazily loaded chunk (three + react-three-fiber).
   Scenes are decorative visualisations in the PRL.gg logo colours (gold → olive → forest green);
   no data shown here is real customer or click data. Ported from the Design Kit. */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject, type RefObject } from "react";
import * as THREE from "three";

export type SceneProps = {
  kind: "globe" | "core" | "hub";
  active: boolean;
  still: boolean;
  mobile: boolean;
  focus?: MutableRefObject<number>;
  discover?: MutableRefObject<number>;
  stage?: MutableRefObject<number>;
  labels?: RefObject<(HTMLElement | null)[]>;
  shiftX?: number;
  speed?: number;
  distance?: number;
};

const C = {
  emerald: 0x3fbf83,
  mint: 0x8be3b6,
  green: 0x4fc98d,
  olive: 0xa8b35a,
  gold: 0xe3c770,
  goldSoft: 0xdcc06a,
  night: 0x04120c,
};

/* Soft round sprite for every point cloud (default GL points render as squares). Module is client-only (dynamic, ssr:false). */
const DOT = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.4, "rgba(255,255,255,.85)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
})();

const ll = (lat: number, lon: number, r = 1) => {
  const phi = ((90 - lat) * Math.PI) / 180;
  const th = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
};
/** Where the demo zooms in: a decorative point, not a real location of any click. */
const FOCUS = ll(26, 30);

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function useDispose(objs: { dispose?: () => void }[]) {
  useEffect(() => () => objs.forEach((o) => o.dispose?.()), [objs]);
}

/* ------------------------------------------------------------------ globe */

const CITIES: [number, number][] = [
  [28.61, 77.2], [12.97, 77.59], [25.2, 55.3], [51.5, -0.12], [40.7, -74], [1.35, 103.8], [-33.9, 151.2], [52.5, 13.4], [35.7, 139.7], [-23.5, -46.6], [37.77, -122.4], [30.04, 31.2],
];

function Globe({ focus, discover, still, mobile, shiftX = 0, speed = 0.07, distance = 3.5 }: SceneProps) {
  const group = useRef<THREE.Group>(null!);
  const pointer = useThree((s) => s.pointer);
  const fs = useRef(0);
  const idleY = useRef(-1.2);

  const built = useMemo(() => {
    const rand = rng(27);
    const N = mobile ? 3200 : 9000;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const base: number[] = [];
    const cand: THREE.Vector3[] = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      const x = Math.cos(th) * r;
      const z = Math.sin(th) * r;
      const n = Math.sin(x * 2.3 + 1.2) * Math.cos(y * 2.9 - 0.4) + Math.sin(z * 3.1 + x * 1.7) * 0.7 + Math.sin((x + y) * 4.3) * 0.35;
      if (n > 0.1) {
        base.push(x, y, z);
        cand.push(new THREE.Vector3(x, y, z));
      }
    }
    const hotVecs: THREE.Vector3[] = [FOCUS.clone(), ...CITIES.map(([a, b]) => ll(a, b))];
    const extra = mobile ? 30 : 90;
    for (let i = 0; i < extra; i++) hotVecs.push(cand[Math.floor(rand() * cand.length)].clone());
    const hot = new Float32Array(hotVecs.length * 3);
    hotVecs.forEach((v, i) => hot.set([v.x * 1.004, v.y * 1.004, v.z * 1.004], i * 3));

    const baseGeo = new THREE.BufferGeometry();
    baseGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(base), 3));
    const baseObj = new THREE.Points(baseGeo, new THREE.PointsMaterial({ map: DOT, color: C.emerald, size: mobile ? 0.02 : 0.016, transparent: true, opacity: 0.62, depthWrite: false, sizeAttenuation: true }));
    const hotGeo = new THREE.BufferGeometry();
    hotGeo.setAttribute("position", new THREE.BufferAttribute(hot, 3));
    const hotObj = new THREE.Points(hotGeo, new THREE.PointsMaterial({ map: DOT, color: C.gold, size: mobile ? 0.06 : 0.05, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }));

    // arcs between hotspots
    const pairs: [number, number][] = [[0, 1], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [0, 2], [4, 3], [3, 8], [5, 7], [6, 9], [10, 5], [0, 11], [3, 12], [2, 8]];
    const SEG = 44;
    const arcs: THREE.Vector3[][] = pairs.map(([i, j]) => {
      const a = hotVecs[i];
      const b = hotVecs[j];
      const lift = 0.1 + a.angleTo(b) * 0.2;
      return Array.from({ length: SEG + 1 }, (_, k) => {
        const t = k / SEG;
        return a.clone().lerp(b, t).normalize().multiplyScalar(1.004 + Math.sin(Math.PI * t) * lift);
      });
    });
    const lp: number[] = [];
    arcs.forEach((pts) => {
      for (let k = 0; k < SEG; k++) lp.push(pts[k].x, pts[k].y, pts[k].z, pts[k + 1].x, pts[k + 1].y, pts[k + 1].z);
    });
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(lp), 3));
    const lineObj = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: C.olive, transparent: true, opacity: 0.42, depthWrite: false, blending: THREE.AdditiveBlending }));

    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(arcs.length * 3), 3));
    const pulseObj = new THREE.Points(pulseGeo, new THREE.PointsMaterial({ map: DOT, color: 0xffffff, size: 0.07, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending }));

    // local cluster around the focus point (lights up as the demo "collects clicks")
    const up = new THREE.Vector3(0, 1, 0);
    const t1 = new THREE.Vector3().crossVectors(FOCUS, up).normalize();
    const t2 = new THREE.Vector3().crossVectors(FOCUS, t1).normalize();
    const L = 46;
    const lc = new Float32Array(L * 3);
    for (let i = 0; i < L; i++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * 0.06;
      const p = FOCUS.clone().addScaledVector(t1, Math.cos(a) * r).addScaledVector(t2, Math.sin(a) * r).normalize().multiplyScalar(1.01);
      lc.set([p.x, p.y, p.z], i * 3);
    }
    const localGeo = new THREE.BufferGeometry();
    localGeo.setAttribute("position", new THREE.BufferAttribute(lc, 3));
    const localObj = new THREE.Points(localGeo, new THREE.PointsMaterial({ map: DOT, color: C.gold, size: 0.06, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending }));
    localGeo.setDrawRange(0, 0);

    const core = new THREE.Mesh(new THREE.SphereGeometry(0.985, 48, 48), new THREE.MeshBasicMaterial({ color: C.night }));
    const atmo = new THREE.Mesh(
      new THREE.SphereGeometry(1.14, 48, 48),
      new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        vertexShader: "varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
        fragmentShader: "varying vec3 vN;void main(){float i=pow(0.74-dot(vN,vec3(0.0,0.0,1.0)),3.0);gl_FragColor=vec4(0.24,0.78,0.52,1.0)*clamp(i,0.0,1.0)*1.2;}",
      }),
    );
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.34, 0.0025, 8, 160), new THREE.MeshBasicMaterial({ color: C.goldSoft, transparent: true, opacity: 0.45 }));
    ring.rotation.x = Math.PI / 2.3;
    const sat = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 12), new THREE.MeshBasicMaterial({ color: 0xfff1c9 }));

    const focusQ = new THREE.Quaternion().setFromUnitVectors(FOCUS.clone().normalize(), new THREE.Vector3(0, 0, 1));
    const disposables = [baseGeo, baseObj.material, hotGeo, hotObj.material, lineGeo, lineObj.material, pulseGeo, pulseObj.material, localGeo, localObj.material, core.geometry, core.material, atmo.geometry, atmo.material, ring.geometry, ring.material, sat.geometry, sat.material] as { dispose: () => void }[];
    return { baseObj, hotObj, lineObj, pulseObj, localObj, core, atmo, ring, sat, arcs, SEG, L, focusQ, disposables };
  }, [mobile]);
  useDispose(built.disposables);

  const tmpE = useMemo(() => new THREE.Euler(), []);
  const idleQ = useMemo(() => new THREE.Quaternion(), []);
  const tmpQ = useMemo(() => new THREE.Quaternion(), []);

  useFrame((state, dt) => {
    const f = (fs.current = THREE.MathUtils.damp(fs.current, focus?.current ?? 0, 2.4, dt));
    const t = state.clock.elapsedTime;
    if (!still) idleY.current += dt * speed * (1 - f);
    tmpE.set(0.32 + pointer.y * 0.1 * (1 - f), idleY.current + pointer.x * 0.22 * (1 - f), 0);
    idleQ.setFromEuler(tmpE);
    tmpQ.copy(idleQ).slerp(built.focusQ, f);
    group.current.quaternion.copy(tmpQ);
    group.current.position.x = shiftX * (1 - f);
    state.camera.position.z = THREE.MathUtils.lerp(distance, 1.85, f);

    const pos = built.pulseObj.geometry.getAttribute("position") as THREE.BufferAttribute;
    built.arcs.forEach((pts, i) => {
      const k = Math.floor((((t * 0.22 + i * 0.173) % 1) * built.SEG) | 0);
      const p = pts[k];
      pos.setXYZ(i, p.x, p.y, p.z);
    });
    pos.needsUpdate = true;
    built.localObj.geometry.setDrawRange(0, Math.floor((discover?.current ?? 0) * built.L));
    (built.localObj.material as THREE.PointsMaterial).size = 0.034 + Math.sin(t * 5) * 0.004;
    (built.baseObj.material as THREE.PointsMaterial).size = (mobile ? 0.02 : 0.016) * (1 - 0.6 * f);
    (built.hotObj.material as THREE.PointsMaterial).size = (mobile ? 0.06 : 0.05) * (1 - 0.8 * f);
    (built.pulseObj.material as THREE.PointsMaterial).size = 0.07 * (1 - 0.7 * f);
    (built.lineObj.material as THREE.LineBasicMaterial).opacity = 0.42 - f * 0.24;
    built.sat.position.set(Math.cos(t * 0.5) * 1.34, Math.sin(t * 0.5) * 1.34 * Math.sin(Math.PI / 2.3), Math.sin(t * 0.5) * 1.34 * Math.cos(Math.PI / 2.3) * -1);
  });

  return (
    <group ref={group}>
      <primitive object={built.core} />
      <primitive object={built.baseObj} />
      <primitive object={built.lineObj} />
      <primitive object={built.hotObj} />
      <primitive object={built.pulseObj} />
      <primitive object={built.localObj} />
      <primitive object={built.atmo} />
      <primitive object={built.ring} />
      <primitive object={built.sat} />
    </group>
  );
}

/* ------------------------------------------------------------------- core */

const SM = new THREE.Matrix4();
const SQ = new THREE.Quaternion();
const SE = new THREE.Euler();
const SP = new THREE.Vector3();
const SS = new THREE.Vector3();
/** One colour per engine stage: Create (gold), Tag (olive), Protect (green), Measure (mint). */
const STAGE_COLORS = [C.gold, C.olive, C.green, C.mint].map((c) => new THREE.Color(c));

function Core({ stage, still, mobile }: SceneProps) {
  const root = useRef<THREE.Group>(null!);
  const cur = useRef(0);
  const pointer = useThree((s) => s.pointer);
  const col = useMemo(() => new THREE.Color(), []);

  const o = useMemo(() => {
    // A fresnel-lit sphere, a soft halo and thin orbital rings. Stage forms are simple and solid.
    const coreMat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(C.gold) } },
      vertexShader: "varying vec3 vN;varying vec3 vV;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.0);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}",
      fragmentShader: "uniform vec3 uColor;varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.0-max(dot(vN,vV),0.0),2.2);gl_FragColor=vec4(mix(uColor*0.18,uColor*1.35,f),1.0);}",
    });
    const wire = new THREE.Mesh(new THREE.SphereGeometry(0.46, 48, 48), coreMat);
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.72, 32, 32), new THREE.MeshBasicMaterial({ color: C.gold, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false }));
    const rings = [1.05, 1.4].map((r, i) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.004, 8, 220), new THREE.MeshBasicMaterial({ color: C.green, transparent: true, opacity: 0.4 - i * 0.12 }));
      m.rotation.set(Math.PI / 2 + (i ? 0.5 : -0.35), 0, i ? 0.4 : 0);
      return m;
    });
    const rand = rng(9);
    // 0 create: a cloud of points (raw links gathering into one)
    const cloud = (() => {
      const n = 300;
      const a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const v = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize().multiplyScalar(0.86 + rand() * 0.08);
        a.set([v.x, v.y, v.z], i * 3);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(a, 3));
      return new THREE.Points(g, new THREE.PointsMaterial({ map: DOT, color: C.gold, size: 0.06, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
    })();
    // 1 tag: stacked layers (the UTM parameters wrapped around a link)
    const layerMat = new THREE.MeshBasicMaterial({ color: C.olive, transparent: true, opacity: 0.75 });
    const discMat = new THREE.MeshBasicMaterial({ color: C.olive, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false });
    const layers = new THREE.Group();
    const layerGeos: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 5; i++) {
      const r = 0.62 + i * 0.1;
      const tg = new THREE.TorusGeometry(r, 0.006, 8, 120);
      const dg = new THREE.CircleGeometry(r, 64);
      layerGeos.push(tg, dg);
      const ring = new THREE.Mesh(tg, layerMat);
      const disc = new THREE.Mesh(dg, discMat);
      ring.rotation.x = disc.rotation.x = Math.PI / 2;
      ring.position.y = disc.position.y = (i - 2) * 0.24;
      layers.add(ring, disc);
    }
    // 2 protect: an ordered shield of solid blocks
    const cubeGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
    const cubeMat = new THREE.MeshBasicMaterial({ color: C.green, transparent: true, opacity: 0.8 });
    const cubes = new THREE.InstancedMesh(cubeGeo, cubeMat, 27);
    const m4 = new THREE.Matrix4();
    let ci = 0;
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) cubes.setMatrixAt(ci++, m4.makeTranslation(x * 0.34, y * 0.34, z * 0.34));
    // 3 measure: radial bars that breathe like a chart
    const BARS = 32;
    const barGeo = new THREE.BoxGeometry(1, 1, 1);
    const barMat = new THREE.MeshBasicMaterial({ color: C.mint, transparent: true, opacity: 0.85 });
    const bars = new THREE.InstancedMesh(barGeo, barMat, BARS);
    const barGroup = new THREE.Group();
    barGroup.add(bars);
    const groups: THREE.Object3D[] = [cloud, layers, cubes, barGroup];

    const SN = mobile ? 120 : 260;
    const sGeo = new THREE.BufferGeometry();
    const sPos = new Float32Array(SN * 3);
    const dirs = Array.from({ length: SN }, () => new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize());
    const radii = Float32Array.from({ length: SN }, () => 0.6 + rand() * 2.4);
    sGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
    const stream = new THREE.Points(sGeo, new THREE.PointsMaterial({ map: DOT, color: C.gold, size: 0.028, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
    const disposables = [wire.geometry, coreMat, glow.geometry, glow.material, ...rings.flatMap((r) => [r.geometry, r.material]), cloud.geometry, cloud.material, ...layerGeos, layerMat, discMat, barGeo, barMat, cubeGeo, cubeMat, sGeo, stream.material] as { dispose: () => void }[];
    return { wire, coreMat, glow, rings, groups, bars, BARS, stream, dirs, radii, SN, disposables };
  }, [mobile]);
  useDispose(o.disposables);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    cur.current = THREE.MathUtils.damp(cur.current, stage?.current ?? 0, 3, dt);
    const s = cur.current;
    const i0 = Math.min(3, Math.floor(s));
    col.copy(STAGE_COLORS[i0]).lerp(STAGE_COLORS[Math.min(3, i0 + 1)], s - i0);
    o.coreMat.uniforms.uColor.value.copy(col);
    (o.glow.material as THREE.MeshBasicMaterial).color.copy(col);
    (o.stream.material as THREE.PointsMaterial).color.copy(col);
    o.rings.forEach((r) => (r.material as THREE.MeshBasicMaterial).color.copy(col));
    const k = still ? 0 : 1;
    o.wire.scale.setScalar(1 + Math.sin(t * 1.6) * 0.03 * k);
    o.glow.scale.setScalar(1 + Math.sin(t * 1.6 + 1) * 0.07 * k);
    for (let i = 0; i < o.BARS; i++) {
      const a = (i / o.BARS) * Math.PI * 2;
      const h = 0.12 + 0.42 * (0.5 + 0.5 * Math.sin(t * 1.5 * k + i * 0.7));
      SQ.setFromEuler(SE.set(0, -a, 0));
      SP.set(Math.cos(a) * 0.86, h / 2 - 0.05, Math.sin(a) * 0.86);
      SS.set(0.05, h, 0.05);
      o.bars.setMatrixAt(i, SM.compose(SP, SQ, SS));
    }
    o.bars.instanceMatrix.needsUpdate = true;
    o.rings.forEach((r, i) => {
      r.rotation.z += dt * (0.25 + i * 0.12) * k;
      r.rotation.x += dt * 0.05 * k;
    });
    o.groups.forEach((g, i) => {
      const w = THREE.MathUtils.smoothstep(1 - Math.abs(s - i), 0, 1);
      g.scale.setScalar(Math.max(0.0001, w));
      g.visible = w > 0.01;
      g.rotation.y += dt * 0.35 * k;
      g.rotation.x += dt * 0.12 * k;
    });
    const pos = o.stream.geometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < o.SN; i++) {
      o.radii[i] -= dt * (0.5 + (i % 7) * 0.08) * k;
      if (o.radii[i] < 0.45) o.radii[i] = 2.6 + (i % 5) * 0.1;
      const d = o.dirs[i];
      pos.setXYZ(i, d.x * o.radii[i], d.y * o.radii[i], d.z * o.radii[i]);
    }
    pos.needsUpdate = true;
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, pointer.x * 0.5, 3, dt);
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -pointer.y * 0.3, 3, dt);
  });

  return (
    <group ref={root}>
      <primitive object={o.wire} />
      <primitive object={o.glow} />
      {o.rings.map((r, i) => (
        <primitive key={i} object={r} />
      ))}
      {o.groups.map((g, i) => (
        <primitive key={i} object={g} />
      ))}
      <primitive object={o.stream} />
    </group>
  );
}

/* -------------------------------------------------------------------- hub */

function Hub({ labels, still, mobile }: SceneProps) {
  const size = useThree((s) => s.size);
  const pointer = useThree((s) => s.pointer);
  const N = 6;
  const R = mobile ? 1.35 : 1.7;

  const o = useMemo(() => {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.72, 0.72), new THREE.MeshBasicMaterial({ color: 0x0b2a1d }));
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: C.gold }));
    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.2), new THREE.MeshBasicMaterial({ color: 0xfff1c9 }));
    const halo = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 24), new THREE.MeshBasicMaterial({ color: C.emerald, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false }));
    const nodes = Array.from({ length: N }, () => new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), new THREE.MeshBasicMaterial({ color: C.mint })));
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 6), 3));
    const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: C.green, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
    const PN = N * 3;
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(PN * 3), 3));
    const pulses = new THREE.Points(pGeo, new THREE.PointsMaterial({ map: DOT, color: 0xfff1c9, size: 0.055, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(R, 0.003, 8, 200), new THREE.MeshBasicMaterial({ color: C.goldSoft, transparent: true, opacity: 0.28 }));
    orbit.rotation.x = Math.PI / 2;
    const disposables = [box.geometry, box.material, edges.geometry, edges.material, inner.geometry, inner.material, halo.geometry, halo.material, ...nodes.flatMap((n) => [n.geometry, n.material]), lineGeo, lines.material, pGeo, pulses.material, orbit.geometry, orbit.material] as { dispose: () => void }[];
    return { box, edges, inner, halo, nodes, lines, pulses, orbit, PN, disposables };
  }, [R]);
  useDispose(o.disposables);

  const v = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const t = still ? 0 : state.clock.elapsedTime;
    o.box.rotation.set(t * 0.25, t * 0.35, 0);
    o.edges.rotation.copy(o.box.rotation);
    o.inner.rotation.set(t * 0.9, t * 0.6, 0);
    o.halo.scale.setScalar(1 + Math.sin(t * 2) * 0.06);
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, pointer.x * 0.5, 3, 0.016);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, 0.55 + pointer.y * 0.3, 3, 0.016);
    state.camera.lookAt(0, 0, 0);

    const lp = o.lines.geometry.getAttribute("position") as THREE.BufferAttribute;
    const pp = o.pulses.geometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 + t * 0.16;
      const x = Math.cos(a) * R;
      const z = Math.sin(a) * R;
      const y = Math.sin(i * 1.7 + t * 0.5) * 0.28;
      o.nodes[i].position.set(x, y, z);
      lp.setXYZ(i * 2, 0, 0, 0);
      lp.setXYZ(i * 2 + 1, x, y, z);
      for (let k = 0; k < 3; k++) {
        // pulses travel outwards: from the link to every channel
        const f = (t * 0.35 + i * 0.21 + k / 3) % 1;
        pp.setXYZ(i * 3 + k, x * f, y * f, z * f);
      }
      const el = labels?.current?.[i];
      if (el) {
        v.set(x, y + 0.12, z).project(state.camera);
        el.style.transform = `translate(${(v.x * 0.5 + 0.5) * size.width}px,${(-v.y * 0.5 + 0.5) * size.height}px) translate(-50%,-135%) scale(${z > -0.3 ? 1 : 0.86})`;
        el.style.opacity = z > -0.3 ? "1" : "0.65";
        el.style.zIndex = z > -0.3 ? "3" : "1";
      }
    }
    lp.needsUpdate = true;
    pp.needsUpdate = true;
  });

  return (
    <group>
      <primitive object={o.halo} />
      <primitive object={o.box} />
      <primitive object={o.edges} />
      <primitive object={o.inner} />
      <primitive object={o.orbit} />
      <primitive object={o.lines} />
      <primitive object={o.pulses} />
      {o.nodes.map((n, i) => (
        <primitive key={i} object={n} />
      ))}
    </group>
  );
}

/* ----------------------------------------------------------------- canvas */

export default function Scene3D(p: SceneProps) {
  const cam = p.kind === "hub" ? { position: [0, 0.55, 4.3] as [number, number, number], fov: 42 } : { position: [0, 0, 3.5] as [number, number, number], fov: 42 };
  return (
    <Canvas
      className="l3-canvas"
      dpr={p.mobile ? [1, 1.25] : [1, 1.75]}
      camera={cam}
      frameloop={p.active && !p.still ? "always" : p.still ? "demand" : "never"}
      gl={{ antialias: !p.mobile, alpha: true, powerPreference: "high-performance" }}
    >
      {p.kind === "globe" && <Globe {...p} />}
      {p.kind === "core" && <Core {...p} />}
      {p.kind === "hub" && <Hub {...p} />}
    </Canvas>
  );
}
