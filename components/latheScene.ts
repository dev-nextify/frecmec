import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Largo de la pieza en unidades de escena; en pantalla se estira al ancho visible. */
const L = 10;
const VISIBLE_HEIGHT = 9;
/** En pantallas verticales la pieza se aleja y sube para dejar libre el titular. */
const PORTRAIT = { height: 14.5, center: 0.385 };
const RAW_RADIUS = 1.62;

/** Tramos de la pieza terminada: inicio, fin (0 a 1, de izquierda a derecha) y radio. */
const PROFILE: [number, number, number][] = [
  [-0.08, 0.1, 0.62],
  [0.1, 0.2, 0.84],
  [0.2, 0.26, 1.18],
  [0.26, 0.46, 1.5],
  [0.46, 0.5, 1.04],
  [0.5, 0.72, 0.78],
  [0.72, 0.76, 1.04],
  [0.76, 0.89, 0.62],
  [0.89, 0.985, 0.44],
];
const GEAR = 3;
const THREAD = 8;
const toX = (u: number) => (u - 0.5) * L;

function gearGeometry(length: number, radius: number) {
  const teeth = 26;
  const root = radius * 0.86;
  const shape = new THREE.Shape();
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const s = (Math.PI * 2) / teeth;
    const at = (r: number, f: number) => [Math.cos(a + s * f) * r, Math.sin(a + s * f) * r] as const;
    if (i === 0) shape.moveTo(...at(root, 0));
    else shape.lineTo(...at(root, 0));
    shape.lineTo(...at(radius, 0.2));
    shape.lineTo(...at(radius, 0.48));
    shape.lineTo(...at(root, 0.68));
  }
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth: length, steps: 24, bevelEnabled: false });
  // Dientes helicoidales: cada corte gira un poco más que el anterior.
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = (p.getZ(i) / length) * 0.62;
    const x = p.getX(i);
    const y = p.getY(i);
    p.setXY(i, x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t));
  }
  g.computeVertexNormals();
  g.rotateY(Math.PI / 2);
  return g;
}

function threadGeometry(length: number, radius: number) {
  const pts = [new THREE.Vector2(0, 0)];
  const turns = 15;
  for (let i = 0; i <= turns * 2; i++) {
    pts.push(new THREE.Vector2(i % 2 ? radius : radius * 0.84, (i / (turns * 2)) * length));
  }
  pts.push(new THREE.Vector2(0, length));
  const g = new THREE.LatheGeometry(pts, 72).toNonIndexed();
  g.computeVertexNormals();
  g.rotateZ(-Math.PI / 2);
  return g;
}

/** Textura de rayas finas: la huella que deja la herramienta al tornear. */
function toolMarks(rough: boolean) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = rough ? "#b8b8b8" : "#6a6a6a";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < (rough ? 5000 : 512); i++) {
    const v = Math.floor(rough ? 120 + Math.random() * 135 : 70 + Math.random() * 75);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    if (rough) {
      ctx.globalAlpha = 0.16;
      ctx.beginPath();
      ctx.ellipse(Math.random() * 512, Math.random() * 512, 2 + Math.random() * 16, 1 + Math.random() * 6, Math.random() * 3, 0, 7);
      ctx.fill();
    }
    else ctx.fillRect(0, i, 512, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

const radiusAt = (u: number) => PROFILE.find(([a, b]) => u >= a && u <= b)?.[2] ?? 0.44;

export function createLatheScene(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.localClippingEnabled = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.72;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.02).texture;
  pmrem.dispose();

  const key = new THREE.DirectionalLight("#ffffff", 2);
  key.position.set(2, 6, 5);
  scene.add(key);

  const camera = new THREE.PerspectiveCamera(20, 1, 0.1, 100);
  const halfTan = Math.tan(THREE.MathUtils.degToRad(10));

  // Un plano a cada lado del corte: a la derecha pieza terminada, a la izquierda barra en bruto.
  const keepRight = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);
  const keepLeft = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);

  const steel = new THREE.MeshStandardMaterial({
    color: "#b9c3cd", metalness: 1, roughness: 0.52, roughnessMap: toolMarks(false), clippingPlanes: [keepRight],
  });
  const gearSteel = new THREE.MeshStandardMaterial({
    color: "#a3afbb", metalness: 1, roughness: 0.3, flatShading: true, clippingPlanes: [keepRight],
  });
  const slot = new THREE.MeshStandardMaterial({ color: "#26303d", metalness: 0.8, roughness: 0.6, clippingPlanes: [keepRight] });
  const rawMap = toolMarks(true);
  rawMap.repeat.set(3, 4);
  const raw = new THREE.MeshStandardMaterial({
    color: "#54382c", metalness: 0.55, roughness: 0.85, roughnessMap: rawMap, bumpMap: rawMap, bumpScale: 1.4,
    clippingPlanes: [keepLeft],
  });
  const enamel = new THREE.MeshStandardMaterial({ color: "#17602a", metalness: 0.1, roughness: 0.45, envMapIntensity: 0.7 });
  const carbide = new THREE.MeshStandardMaterial({ color: "#c26a0a", metalness: 0.6, roughness: 0.35 });
  const holderSteel = new THREE.MeshStandardMaterial({ color: "#232a35", metalness: 0.8, roughness: 0.4 });

  const stretch = new THREE.Group();
  const spin = new THREE.Group();
  stretch.add(spin);
  scene.add(stretch);

  PROFILE.forEach(([a, b, r], i) => {
    const len = (b - a) * L;
    let mesh: THREE.Mesh;
    if (i === GEAR) {
      mesh = new THREE.Mesh(gearGeometry(len, r), gearSteel);
      mesh.position.x = toX(a);
    } else if (i === THREAD) {
      mesh = new THREE.Mesh(threadGeometry(len, r), steel);
      mesh.position.x = toX(a);
    } else {
      const g = new THREE.CylinderGeometry(r, r, len, 96);
      g.rotateZ(-Math.PI / 2);
      mesh = new THREE.Mesh(g, steel);
      mesh.position.x = toX((a + b) / 2);
    }
    spin.add(mesh);
  });

  // Chavetero: lo que deja ver que la pieza gira.
  const keyway = new THREE.Mesh(new THREE.BoxGeometry(L * 0.13, 0.12, 0.3), slot);
  keyway.position.set(toX(0.61), 0.74, 0);
  spin.add(keyway);

  const barGeometry = new THREE.CylinderGeometry(RAW_RADIUS, RAW_RADIUS, L * 1.3, 96);
  barGeometry.rotateZ(-Math.PI / 2);
  spin.add(new THREE.Mesh(barGeometry, raw));

  const face = new THREE.Mesh(
    new THREE.CircleGeometry(RAW_RADIUS, 96).rotateY(Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: "#eef2f5", metalness: 1, roughness: 0.3 }),
  );
  scene.add(face);

  // Herramienta: entra por arriba y su punta sigue el perfil de la pieza.
  const tool = new THREE.Group();
  const insert = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.16, 4).rotateX(Math.PI / 2), carbide);
  insert.position.y = 0.2;
  const shank = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.7, 0.34), holderSteel);
  shank.position.set(0.06, 1.15, -0.1);
  const block = new THREE.Mesh(new THREE.BoxGeometry(1.15, 7, 1), enamel);
  block.position.set(0.3, 5.2, -0.1);
  tool.add(insert, shank, block);
  scene.add(tool);

  // Viruta que salta del corte
  const COUNT = 90;
  const chips = new THREE.InstancedMesh(
    new THREE.TorusGeometry(0.06, 0.016, 5, 9, 4.2),
    new THREE.MeshStandardMaterial({ color: "#f08a3c", metalness: 0.7, roughness: 0.35, emissive: "#e4570f", emissiveIntensity: 0.35 }),
    COUNT,
  );
  chips.frustumCulled = false;
  const chip = Array.from({ length: COUNT }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, r: 0 }));
  let next = 0;
  scene.add(chips);
  const dummy = new THREE.Object3D();

  let width = VISIBLE_HEIGHT;
  let toolY = RAW_RADIUS;

  return {
    resize(w: number, h: number) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const portrait = w <= 760 && h > w;
      const visible = portrait ? PORTRAIT.height : VISIBLE_HEIGHT;
      camera.position.set(0, portrait ? -visible * (0.5 - PORTRAIT.center) : 0, visible / 2 / halfTan);
      width = visible * camera.aspect;
      stretch.scale.x = width / L;
    },
    /** cut: posición del corte (0 a 1). speed: cuánto avanzó desde el cuadro anterior. */
    render(cut: number, angle: number, speed: number, dt: number) {
      const x = (cut - 0.5) * width;
      keepRight.constant = -x;
      keepLeft.constant = x;
      spin.rotation.x = angle;
      face.position.x = x;
      face.visible = cut < 1.02;

      toolY += (radiusAt(cut) - toolY) * Math.min(1, dt * 14);
      tool.position.set(x, toolY, 0.35);

      for (let n = Math.min(4, Math.floor(speed * 900)); n > 0; n--) {
        const c = chip[next++ % COUNT];
        c.p.set(x, toolY, 0.6);
        c.v.set(0.8 + Math.random() * 3.2, 0.6 + Math.random() * 3.4, 1 + Math.random() * 2);
        c.life = 1;
        c.r = Math.random() * 6;
      }
      let alive = false;
      chip.forEach((c, i) => {
        if (c.life > 0) {
          alive = true;
          c.v.y -= 11 * dt;
          c.p.addScaledVector(c.v, dt);
          c.life -= dt * 0.75;
          c.r += dt * 9;
        }
        dummy.position.copy(c.p);
        dummy.rotation.set(c.r, c.r * 0.7, 0);
        dummy.scale.setScalar(Math.max(0, Math.min(1, c.life * 3)));
        dummy.updateMatrix();
        chips.setMatrixAt(i, dummy.matrix);
      });
      chips.instanceMatrix.needsUpdate = true;
      renderer.render(scene, camera);
      return alive;
    },
    dispose() {
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.geometry.dispose();
        const m = o.material as THREE.MeshStandardMaterial;
        m.roughnessMap?.dispose();
        m.dispose();
      });
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}
