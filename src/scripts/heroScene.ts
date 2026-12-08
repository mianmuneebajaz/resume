// Hero scene: the agent graph from src/content/heroGraph.ts in 3D.
// Scroll lights up the graph stage by stage and sends pulses along lit edges.
// Pointer movement tilts the graph. The loop stops when the canvas is off
// screen or the tab is hidden.
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  Group,
  IcosahedronGeometry,
  Line,
  LineBasicMaterial,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  QuadraticBezierCurve3,
  Scene,
  Sprite,
  SpriteMaterial,
  Vector3,
  WebGLRenderer,
} from 'three';
import { heroEdges, heroNodes, kindColor } from '../content/heroGraph';

interface EdgeObj {
  from: string;
  to: string;
  curve: QuadraticBezierCurve3;
  line: Line;
  pulses: Mesh[];
  stage: number;
}

function glowTexture(): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.3, 'rgba(255,255,255,0.35)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

export function mountHeroScene(root: HTMLElement): void {
  const mount = root.querySelector<HTMLElement>('[data-canvas-mount]');
  const labelsEl = root.querySelector<HTMLElement>('[data-labels]');
  if (!mount || !labelsEl) return;

  const small = window.matchMedia('(max-width: 900px)').matches;
  const renderer = new WebGLRenderer({ antialias: !small, alpha: true, powerPreference: 'low-power' });
  // Capped at 2, and at 1.5 on small screens to save battery.
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.setAttribute('role', 'presentation');
  canvas.tabIndex = -1;
  mount.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(42, 800 / 520, 0.1, 100);
  camera.position.set(0, 0, 7.8);

  const graph = new Group();
  scene.add(graph);

  const glow = glowTexture();
  const nodeMap = new Map<string, { core: Mesh; halo: Sprite; base: Color; stage: number; pos: Vector3; size: number }>();

  for (const n of heroNodes) {
    const color = new Color(kindColor[n.kind]);
    const size = n.kind === 'model' ? 0.42 : 0.2;
    const core = new Mesh(new IcosahedronGeometry(size, 2), new MeshBasicMaterial({ color: color.clone().multiplyScalar(0.35) }));
    const pos = new Vector3(...n.pos);
    core.position.copy(pos);
    const halo = new Sprite(new SpriteMaterial({ map: glow, color, transparent: true, opacity: 0.12, blending: AdditiveBlending, depthWrite: false }));
    halo.scale.setScalar(size * 7);
    halo.position.copy(pos);
    graph.add(core, halo);
    nodeMap.set(n.id, { core, halo, base: color, stage: n.stage, pos, size });
  }

  const pulseGeo = new IcosahedronGeometry(0.06, 1);
  const edges: EdgeObj[] = heroEdges.map(([a, b]) => {
    const A = nodeMap.get(a)!;
    const B = nodeMap.get(b)!;
    const mid = A.pos.clone().add(B.pos).multiplyScalar(0.5);
    mid.z += 0.8;
    const curve = new QuadraticBezierCurve3(A.pos, mid, B.pos);
    const geo = new BufferGeometry().setFromPoints(curve.getPoints(40));
    const line = new Line(geo, new LineBasicMaterial({ color: 0x45475a, transparent: true, opacity: 0.9 }));
    graph.add(line);
    const pulses: Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const p = new Mesh(pulseGeo, new MeshBasicMaterial({ color: B.base, transparent: true, opacity: 0 }));
      p.userData.offset = i / 3;
      graph.add(p);
      pulses.push(p);
    }
    return { from: a, to: b, curve, line, pulses, stage: Math.max(A.stage, B.stage) };
  });

  // Faint dust field for depth.
  const dustCount = small ? 250 : 600;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 22;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3;
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute('position', new BufferAttribute(dustPos, 3));
  const dust = new Points(dustGeo, new PointsMaterial({ color: 0xb4befe, size: 0.03, transparent: true, opacity: 0.35, depthWrite: false }));
  scene.add(dust);

  // Labels follow their nodes in screen space.
  const labels = new Map<string, HTMLElement>();
  labelsEl.querySelectorAll<HTMLElement>('[data-label]').forEach((el) => labels.set(el.dataset.label!, el));

  let width = 0;
  let height = 0;
  function resize() {
    const r = mount!.getBoundingClientRect();
    width = Math.max(1, r.width);
    height = Math.max(1, r.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Keep the whole graph in view on narrow screens.
    camera.position.z = camera.aspect < 1.3 ? 10 : 8.8;
    camera.updateProjectionMatrix();
  }
  resize();
  new ResizeObserver(resize).observe(mount);

  // Inputs: pointer tilt and scroll progress.
  const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener(
    'pointermove',
    (e) => {
      tilt.tx = (e.clientX / window.innerWidth - 0.5) * 0.5;
      tilt.ty = (e.clientY / window.innerHeight - 0.5) * 0.3;
    },
    { passive: true },
  );

  let progress = 0;
  let shown = 0;
  function readScroll() {
    // Progress runs 0 to 1 while the hero scrolls from its start to one hero
    // height past it. A floor keeps the inputs and the agent lit at the top.
    const r = root!.getBoundingClientRect();
    const raw = (-r.top + window.innerHeight * 0.35) / (r.height + window.innerHeight * 0.2);
    progress = Math.min(1, Math.max(0.22, raw));
  }
  readScroll();
  window.addEventListener('scroll', readScroll, { passive: true });

  // Pause when off screen or hidden.
  let onScreen = true;
  let raf = 0;
  const io = new IntersectionObserver((entries) => {
    onScreen = entries[0]?.isIntersecting ?? false;
    schedule();
  });
  io.observe(root);
  document.addEventListener('visibilitychange', schedule);

  function schedule() {
    const run = onScreen && !document.hidden;
    if (run && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    } else if (!run && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  const v = new Vector3();
  let last = performance.now();
  let time = 0;

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;

    shown += (progress - shown) * Math.min(1, dt * 4);
    tilt.x += (tilt.tx - tilt.x) * Math.min(1, dt * 3);
    tilt.y += (tilt.ty - tilt.y) * Math.min(1, dt * 3);

    graph.rotation.y = tilt.x * 0.7 + Math.sin(time * 0.25) * 0.05 + (shown - 0.5) * 0.18;
    graph.rotation.x = tilt.y * 0.8;
    dust.rotation.y = time * 0.01;
    camera.position.x = (shown - 0.5) * 0.4;

    for (const [, n] of nodeMap) {
      const lit = shown >= n.stage ? 1 : Math.max(0, 1 - (n.stage - shown) * 8);
      const mat = n.core.material as MeshBasicMaterial;
      mat.color.copy(n.base).multiplyScalar(0.35 + 0.65 * lit);
      (n.halo.material as SpriteMaterial).opacity = 0.1 + 0.4 * lit + Math.sin(time * 2 + n.pos.x) * 0.04 * lit;
    }

    for (const e of edges) {
      const lit = shown >= e.stage;
      (e.line.material as LineBasicMaterial).color.set(lit ? 0x6c7086 : 0x313244);
      for (const p of e.pulses) {
        const t = (time * 0.35 + p.userData.offset) % 1;
        e.curve.getPoint(t, v);
        p.position.copy(v);
        (p.material as MeshBasicMaterial).opacity = lit ? Math.sin(t * Math.PI) : 0;
      }
    }

    renderer.render(scene, camera);

    // Project labels.
    for (const [id, el] of labels) {
      const n = nodeMap.get(id);
      if (!n) continue;
      v.copy(n.pos);
      v.y -= n.size + 0.25;
      v.applyMatrix4(graph.matrixWorld).project(camera);
      el.style.transform = `translate(${((v.x + 1) / 2) * width}px, ${((1 - v.y) / 2) * height}px) translate(-50%, 0)`;
      el.classList.toggle('on', shown >= n.stage);
    }
  }

  root.classList.add('live');
  schedule();
}
