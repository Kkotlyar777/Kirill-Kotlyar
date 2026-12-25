import * as THREE from "three";
import type { Figure } from "@/data/content";
import { clamp, near, random, smooth, type Ctx, type Frame, type Scene3D } from "./stage";

/** Фигура: точки в пространстве и цвет каждой. */
type Shape = { pos: Float32Array; col: Float32Array };
type Draw = (g: CanvasRenderingContext2D) => void;

const HOT = "#ff6a2b";
const GOLD = "#ffc45e";
const PALE = "#fff1dc";
const ROSE = "#ff5c7a";
const TEAL = "#4fd6c4";

export default function create({ renderer, root, view, font }: Ctx): Scene3D {
  const count = view.mobile ? 12000 : 26000;
  const rnd = random(7);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, view.aspect, 0.5, 100);
  const color = new THREE.Color();

  // Перевод цвета холста в линейный считаем один раз на все точки
  const linear = Float32Array.from({ length: 256 }, (_, i) => color.setRGB(i / 255, 0, 0, THREE.SRGBColorSpace).r);

  /** Рисуем фигуру на холсте и раскладываем точки по закрашенным местам. */
  function drawn(w: number, h: number, width: number, depth: number, draw: Draw, place?: (p: number[], u: number, v: number) => void): Shape {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d", { willReadFrequently: true })!;
    g.lineCap = g.lineJoin = "round";
    draw(g);
    const { data } = g.getImageData(0, 0, w, h);
    const spots = new Uint32Array(w * h);
    let n = 0;
    for (let i = 0; i < w * h; i++) if (data[i * 4 + 3] > 128) spots[n++] = i;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const k = width / w;
    const p = [0, 0, 0];
    for (let i = 0; i < count; i++) {
      const s = spots[Math.floor(rnd() * n)];
      const x = (s % w) + rnd();
      const y = Math.floor(s / w) + rnd();
      p[0] = (x - w / 2) * k;
      p[1] = (h / 2 - y) * k;
      p[2] = (rnd() - 0.5) * depth;
      place?.(p, x / w, y / h);
      for (let j = 0; j < 3; j++) {
        pos[i * 3 + j] = p[j];
        col[i * 3 + j] = linear[data[s * 4 + j]];
      }
    }
    return { pos, col };
  }

  const name = () => {
    const lines = view.mobile ? ["Kirill", "Kotlyar"] : ["Kirill Kotlyar"];
    const [w, h] = view.mobile ? [760, 440] : [1560, 270];
    return drawn(w, h, view.mobile ? 5.0 : 15.2, 0.5, (g) => {
      const fill = g.createLinearGradient(0, 0, w, h);
      fill.addColorStop(0, HOT);
      fill.addColorStop(0.5, GOLD);
      fill.addColorStop(1, PALE);
      g.fillStyle = fill;
      g.font = `600 100px ${font}`;
      g.font = `600 ${Math.min(260, (100 * (w - 10)) / Math.max(...lines.map((l) => g.measureText(l).width)))}px ${font}`;
      g.textAlign = view.mobile ? "left" : "center";
      g.textBaseline = "middle";
      lines.forEach((l, i) => g.fillText(l, view.mobile ? 4 : w / 2, (h / lines.length) * (i + 0.5)));
    });
  };

  const box = (g: CanvasRenderingContext2D, fill: string, x: number, y: number, w: number, h: number, r = 6) => {
    g.fillStyle = fill;
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fill();
  };
  const disc = (g: CanvasRenderingContext2D, fill: string, x: number, y: number, r: number) => {
    g.fillStyle = fill;
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.fill();
  };
  const line = (g: CanvasRenderingContext2D, stroke: string, width: number, d: string) => {
    g.strokeStyle = stroke;
    g.lineWidth = width;
    g.stroke(new Path2D(d));
  };

  /* Ноутбук: верхняя часть рисунка это экран, нижняя откидывается на стол */
  const laptop = () =>
    drawn(400, 420, 7.4, 0.12, (g) => {
      line(g, PALE, 7, "M34 12H366V236H34Z");
      const code: [number, number, string][] = [[0, 120, HOT], [1, 70, GOLD], [1, 160, TEAL], [2, 110, PALE], [2, 60, ROSE], [1, 130, GOLD], [0, 40, HOT]];
      code.forEach(([tab, w, c], i) => box(g, c, 62 + tab * 28, 40 + i * 26, w, 11, 5));
      line(g, PALE, 6, "M20 262H380V410H20Z");
      for (let r = 0; r < 4; r++) for (let c = 0; c < 11; c++) box(g, r === 1 && c === 10 ? HOT : GOLD, 42 + c * 29, 276 + r * 22, 21, 14, 3);
      line(g, PALE, 4, "M150 372H250V402H150Z");
    }, (p, _u, v) => {
      const hinge = 0.6;
      if (v < hinge) {
        p[1] += 0.6;
        p[2] -= 1.7 + p[1] * 0.12;
      } else {
        const d = (v - hinge) * 7.77;
        p[2] = -1.6 + d * 1.25;
        p[1] = -0.75 - d * 0.16;
      }
    });

  /* Газета для новостного агрегатора */
  const paper = () =>
    drawn(360, 440, 6.3, 0.35, (g) => {
      line(g, PALE, 6, "M20 20H340V420H20Z");
      box(g, HOT, 46, 48, 268, 40, 4);
      line(g, GOLD, 5, "M46 110H314");
      box(g, GOLD, 46, 132, 128, 104, 4);
      disc(g, "#0f0b09", 86, 168, 14);
      for (let i = 0; i < 6; i++) box(g, PALE, 194, 134 + i * 18, i === 5 ? 70 : 120, 8, 4);
      for (let c = 0; c < 2; c++) for (let i = 0; i < 8; i++) box(g, i === 0 ? ROSE : PALE, 46 + c * 142, 262 + i * 18, i === 7 ? 80 : 126, 8, 4);
      g.globalCompositeOperation = "destination-out";
      disc(g, "#000", 86, 168, 14);
      g.globalCompositeOperation = "source-over";
    });

  /* Посылка с открытыми клапанами */
  const parcel = (): Shape => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const [a, b, tape, inside] = [HOT, GOLD, PALE, TEAL].map((c) => new THREE.Color(c));
    const s = 1.9;
    for (let i = 0; i < count; i++) {
      const u = rnd() * 2 - 1;
      const v = rnd() * 2 - 1;
      const r = rnd();
      let p: number[];
      let c = a;
      if (r < 0.22) {
        // Рёбра чётче граней
        const e = Math.floor(rnd() * 12);
        const [q, w] = [[-1, -1], [-1, 1], [1, -1], [1, 1]][e % 4];
        p = e < 4 ? [u, q, w] : e < 8 ? [q, u, w] : [q, w, u];
        c = tape;
      } else if (r < 0.7) {
        const side = Math.floor(rnd() * 4);
        p = side < 2 ? [u, v, side ? 1 : -1] : [side === 2 ? 1 : -1, v, u];
        c = Math.abs(u) < 0.16 ? tape : side < 2 ? a : b;
      } else if (r < 0.88) {
        // Клапаны откинуты наружу
        const side = Math.floor(rnd() * 4);
        const d = (v + 1) * 0.42;
        const out = 1 + d * 0.8;
        p = side < 2 ? [u * (1 - d * 0.1), 1 + d * 0.62, side ? out : -out] : [side === 2 ? out : -out, 1 + d * 0.62, u];
        c = b;
      } else {
        // Из коробки вылетают товары
        const n = Math.floor(rnd() * 5);
        const t = rnd() * 6.28;
        const h = Math.acos(rnd() * 2 - 1);
        p = [Math.sin(n * 2.3) * 0.7 + Math.sin(h) * Math.cos(t) * 0.2, 1.5 + n * 0.32 + Math.cos(h) * 0.2, Math.cos(n * 1.9) * 0.5 + Math.sin(h) * Math.sin(t) * 0.2];
        c = inside;
      }
      pos.set([p[0] * s, p[1] * s - 0.9, p[2] * s], i * 3);
      c.toArray(col, i * 3);
    }
    return { pos, col };
  };

  const car = () =>
    drawn(460, 220, 8.6, 2.6, (g) => {
      g.fillStyle = HOT;
      g.fill(new Path2D("M16 158V118Q16 104 34 100L110 88L160 44Q170 34 188 34H282Q298 34 312 44L366 88L424 100Q446 106 446 126V158Q446 166 436 166H26Q16 166 16 158Z"));
      g.globalCompositeOperation = "destination-out";
      g.fill(new Path2D("M136 88L174 54Q180 48 190 48H226V88Z"));
      g.fill(new Path2D("M240 48H280Q290 48 298 54L340 88H240Z"));
      disc(g, "#000", 112, 164, 42);
      disc(g, "#000", 352, 164, 42);
      g.globalCompositeOperation = "source-over";
      line(g, GOLD, 5, "M232 96V156M250 108H272");
      box(g, PALE, 424, 112, 20, 16, 5);
      box(g, ROSE, 18, 112, 14, 16, 5);
      for (const x of [112, 352]) {
        line(g, PALE, 10, `M${x - 30} 166a30 30 0 1 0 60 0a30 30 0 1 0-60 0`);
        disc(g, GOLD, x, 166, 11);
      }
    });

  /** Вырезать из уже нарисованного */
  const cut = (g: CanvasRenderingContext2D, fn: () => void) => {
    g.globalCompositeOperation = "destination-out";
    fn();
    g.globalCompositeOperation = "source-over";
  };
  const fill = (g: CanvasRenderingContext2D, tone: string, d: string) => {
    g.fillStyle = tone;
    g.fill(new Path2D(d));
  };

  /* Прибор: «измеряю, не гадаю» */
  const gauge = () =>
    drawn(440, 290, 8, 0.5, (g) => {
      const arc = (tone: string, from: number, to: number) => {
        g.strokeStyle = tone;
        g.lineWidth = 30;
        g.lineCap = "butt";
        g.beginPath();
        g.arc(220, 230, 180, Math.PI * (1 + from), Math.PI * (1 + to));
        g.stroke();
      };
      arc(PALE, 0, 0.31);
      arc(GOLD, 0.345, 0.655);
      arc(HOT, 0.69, 1);
      g.lineCap = "round";
      for (let i = 0; i <= 10; i++) {
        const a = Math.PI * (1 + i / 10);
        line(g, PALE, 5, `M${220 + Math.cos(a) * 146} ${230 + Math.sin(a) * 146}L${220 + Math.cos(a) * 130} ${230 + Math.sin(a) * 130}`);
      }
      fill(g, HOT, "M208 220L322 120L232 242Z");
      disc(g, PALE, 220, 230, 24);
      box(g, TEAL, 150, 268, 140, 12, 6);
    });

  /* Микросхема, из которой утекает память */
  const leak = () =>
    drawn(360, 430, 5.9, 0.5, (g) => {
      for (let i = 0; i < 5; i++) {
        const k = 92 + i * 44;
        line(g, GOLD, 10, `M${k} 16V44M44 ${k - 28}H16M316 ${k - 28}H344`);
        if (i !== 2) line(g, GOLD, 10, `M${k} 260V286`);
      }
      line(g, PALE, 9, "M56 50H304V254H56Z");
      box(g, HOT, 112, 96, 136, 112, 8);
      cut(g, () => line(g, "#000", 9, "M180 104V146L160 162L196 178V206"));
      const drop = (x: number, y: number, r: number) => fill(g, TEAL, `M${x} ${y - r * 1.9}C${x + r * 1.5} ${y - r * 0.2} ${x + r} ${y + r} ${x} ${y + r}C${x - r} ${y + r} ${x - r * 1.5} ${y - r * 0.2} ${x} ${y - r * 1.9}Z`);
      drop(180, 304, 19);
      drop(152, 356, 13);
      drop(204, 378, 16);
      line(g, TEAL, 7, "M108 414Q180 396 252 414");
    });

  const browser = () =>
    drawn(420, 340, 7.6, 0.5, (g) => {
      line(g, PALE, 9, "M16 20H384V260H16Z");
      box(g, GOLD, 16, 20, 368, 34, 0);
      cut(g, () => {
        for (const x of [40, 64, 88]) disc(g, "#000", x, 37, 7);
        g.fill(new Path2D("M206 108L206 318L254 270L290 338L330 318L296 252L362 246Z"));
      });
      box(g, ROSE, 44, 84, 130, 66, 5);
      box(g, PALE, 44, 170, 130, 9, 4);
      box(g, PALE, 44, 192, 96, 9, 4);
      fill(g, HOT, "M220 130L220 288L254 254L292 324L312 314L278 244L328 238Z");
    });

  /* Стек: ядро и шесть орбит, по одной на группу технологий */
  const galaxy = (): Shape => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cs = [HOT, GOLD, TEAL, ROSE, PALE, GOLD].map((c) => new THREE.Color(c));
    const v = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      if (rnd() < 0.26) {
        v.setFromSphericalCoords(1.15 * Math.cbrt(rnd()), Math.acos(rnd() * 2 - 1), rnd() * 6.283);
        cs[0].toArray(col, i * 3);
      } else {
        const o = Math.floor(rnd() * 6);
        // На орбите есть сгустки: это «технологии»
        const beads = 7;
        const lump = rnd() < 0.5;
        const a = lump ? (Math.floor(rnd() * beads) / beads) * 6.283 + (rnd() - 0.5) * 0.12 : rnd() * 6.283;
        const wide = lump ? 0.2 : 0.035;
        const r = 1.75 + o * 0.52;
        v.set(Math.cos(a) * r + (rnd() - 0.5) * wide, (rnd() - 0.5) * wide, Math.sin(a) * r + (rnd() - 0.5) * wide);
        v.applyAxisAngle(new THREE.Vector3(1, 0, 0), 0.35 + (o % 3) * 0.22).applyAxisAngle(new THREE.Vector3(0, 0, 1), (o - 2.5) * 0.16);
        cs[o].toArray(col, i * 3);
      }
      v.toArray(pos, i * 3);
    }
    return { pos, col };
  };

  /* Бумажный самолётик с письмом */
  const plane = () =>
    drawn(440, 320, 7.8, 0.35, (g) => {
      g.fillStyle = PALE;
      g.fill(new Path2D("M420 20L20 150L146 196Z"));
      g.fillStyle = HOT;
      g.fill(new Path2D("M420 20L160 204L172 300L224 236Z"));
      g.fillStyle = GOLD;
      g.fill(new Path2D("M420 20L226 224L318 272Z"));
      line(g, ROSE, 6, "M20 282q36-34 70-10M60 312q26-24 50-8");
    });

  const figures: Record<Figure, () => Shape> = {
    name, laptop, gauge, paper, leak, parcel, car, browser, galaxy, plane,
  };
  // Порядок фигур задаёт сама страница
  const order = [...root.querySelectorAll<HTMLElement>("[data-step]")].map((el) => el.dataset.step as Figure);
  const at = (f: Figure) => order.indexOf(f);
  const made: (Shape | undefined)[] = [];
  const shape = (i: number) => (made[i] ??= figures[order[clamp(i, 0, order.length - 1)]]());

  const geo = new THREE.BufferGeometry();
  const attr = (n: string, size: number) => {
    const a = new THREE.BufferAttribute(new Float32Array(count * size), size);
    geo.setAttribute(n, a);
    return a;
  };
  const from = attr("position", 3);
  const to = attr("aTo", 3);
  const fromCol = attr("aCol", 3);
  const toCol = attr("aColTo", 3);
  const seed = attr("aSeed", 4);
  for (let i = 0; i < count * 4; i++) (seed.array as Float32Array)[i] = rnd();
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e3);

  const u = {
    uMix: { value: 0 },
    uTime: { value: 0 },
    uIntro: { value: 0 },
    uAspect: { value: 1 },
    uPointer: { value: new THREE.Vector2() },
    uPower: { value: 0 },
    uSize: { value: 1 },
    uCalm: { value: 1 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: u,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec3 aTo, aCol, aColTo;
      attribute vec4 aSeed;
      uniform float uMix, uTime, uIntro, uAspect, uPower, uSize;
      uniform vec2 uPointer;
      varying vec3 vCol;
      varying float vGlow;
      void main() {
        // У каждой искры своя задержка, поэтому фигура течёт, а не щёлкает
        float f = clamp(uMix * 1.55 - aSeed.x * 0.55, 0.0, 1.0);
        f = f * f * (3.0 - 2.0 * f);
        vec3 p = mix(position, aTo, f);
        float loose = max(sin(f * 3.14159), 1.0 - uIntro);
        vec3 dir = aSeed.yzw * 2.0 - 1.0;
        vec3 swirl = vec3(
          sin(p.y * 0.9 + uTime * 0.7 + aSeed.y * 6.0),
          sin(p.z * 0.8 + uTime * 0.6 + aSeed.z * 6.0),
          sin(p.x * 0.9 + uTime * 0.8 + aSeed.w * 6.0));
        p += (dir * 2.6 + swirl * 1.5) * loose * (0.45 + aSeed.x);
        p += dir * (1.0 - uIntro) * 9.0;
        p += swirl * 0.028;
        // Несколько искр всегда отрываются от фигуры
        float stray = step(0.965, aSeed.w);
        p += stray * swirl * 1.3;

        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vec4 c = projectionMatrix * mv;
        vec2 d = (c.xy / c.w - uPointer) * vec2(uAspect, 1.0);
        float l = length(d);
        float push = smoothstep(0.34, 0.0, l) * uPower;
        vec2 away = normalize(d + 1e-4);
        away = away + vec2(-away.y, away.x) * (aSeed.y - 0.5) * 1.6;
        c.xy += away / vec2(uAspect, 1.0) * push * (0.1 + aSeed.x * 0.22) * c.w;
        gl_Position = c;

        float tw = 0.72 + 0.28 * sin(uTime * (1.0 + aSeed.y * 2.5) + aSeed.z * 40.0);
        gl_PointSize = uSize * (0.55 + aSeed.y * aSeed.y * 1.25 + push) / -mv.z;
        vCol = mix(aCol, aColTo, f) * (1.0 + push * 0.8 + loose * 0.35);
        vGlow = tw * (1.0 - stray * 0.4);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vCol;
      varying float vGlow;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.08, d);
        gl_FragColor = vec4(vCol, a * vGlow * 0.72);
        #include <colorspace_fragment>
      }`,
  });
  const cloud = new THREE.Points(geo, mat);
  cloud.frustumCulled = false;
  scene.add(cloud);

  /* Пыль на заднем плане даёт глубину */
  const dust = new THREE.BufferGeometry();
  const dp = new Float32Array(900 * 3).map((_, i) => (rnd() - 0.5) * [46, 60, 26][i % 3] - (i % 3 === 2 ? 10 : 0));
  dust.setAttribute("position", new THREE.BufferAttribute(dp, 3));
  const haze = new THREE.Points(dust, new THREE.PointsMaterial({ color: "#a65a34", size: 0.07, transparent: true, opacity: 0.8, depthWrite: false }));
  scene.add(haze);

  let pair = -1;
  const setPair = (i: number) => {
    if (i === pair) return;
    pair = i;
    const a = shape(i);
    const b = shape(Math.min(i + 1, order.length - 1));
    for (const [at, src] of [[from, a.pos], [to, b.pos], [fromCol, a.col], [toCol, b.col]] as const) {
      (at.array as Float32Array).set(src);
      at.needsUpdate = true;
    }
  };

  // Фигуры готовим заранее в свободное время, чтобы прокрутка не дёргалась
  let next = 0;
  const idle = window.requestIdleCallback ?? ((fn: () => void) => window.setTimeout(fn, 60));
  const warm = () => {
    if (next >= order.length) return;
    shape(next++);
    idle(warm);
  };
  idle(warm);

  return {
    scene,
    camera,
    resize(v) {
      u.uAspect.value = v.aspect;
      u.uSize.value = v.height * renderer.getPixelRatio() * (v.mobile ? 0.085 : 0.075);
    },
    frame(f: Frame) {
      const i = clamp(Math.floor(f.t), 0, order.length - 1);
      setPair(i);
      const k = clamp((f.t - i - 0.16) / 0.68);
      u.uMix.value = k;
      u.uTime.value = f.time;
      u.uIntro.value = smooth(f.time / 2.2);
      u.uPointer.value.copy(f.pointer);
      u.uPower.value = f.pointerOn;

      const hero = near(f.t, 0);
      const stack = near(f.t, at("galaxy"));
      cloud.rotation.y = (Math.sin(f.time * 0.35) * 0.32 - 0.12) * (1 - hero) + f.pointer.x * 0.12 + stack * Math.sin(f.time * 0.16) * 1.1;
      cloud.rotation.x = -f.pointer.y * 0.08 + Math.sin(f.time * 0.27) * 0.05 + (1 - hero) * 0.1;
      haze.position.y = f.t * 2.2;
      haze.rotation.y = f.pointer.x * 0.05;

      const { width: w, height: h, mobile, aspect } = view;
      // На телефоне фигуры уже экрана, а имя занимает его целиком
      cloud.scale.setScalar(mobile ? 0.6 + hero * 0.4 - stack * 0.06 : 1);
      const dist = mobile ? clamp(8.8 / aspect, 14, 30) : clamp(28 / aspect, 15.5, 24) + (1 - hero) * 0.8 + stack * 8;
      camera.position.z = dist;
      const sx = mobile ? 0 : 0.22 * (1 - hero);
      const sy = mobile ? -0.2 + hero * 0.09 : -0.06 * hero - 0.1 * stack;
      camera.setViewOffset(w, h, -sx * w, -sy * h, w, h);
    },
  };
}
