import * as THREE from "three";

/** Всё, что сцена узнаёт о странице на каждом кадре. */
export type Frame = {
  /** Положение прокрутки в шагах: 2.4 значит «между третьим и четвёртым шагом» */
  t: number;
  /** Секунды с начала. При «меньше движения» время стоит */
  time: number;
  dt: number;
  /** Скорость прокрутки в шагах за секунду, сглаженная */
  speed: number;
  /** Курсор в координатах экрана от -1 до 1 */
  pointer: THREE.Vector2;
  pointerOn: number;
};

export type View = { width: number; height: number; aspect: number; mobile: boolean };

export type Scene3D = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  frame(f: Frame): void;
  resize?(v: View): void;
};

export type Ctx = {
  renderer: THREE.WebGLRenderer;
  root: HTMLElement;
  view: View;
  font: string;
};

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const smooth = (x: number) => {
  const c = clamp(x);
  return c * c * (3 - 2 * c);
};
const damp = (a: number, b: number, k: number, dt: number) => lerp(a, b, 1 - Math.exp(-k * dt));
/** 1 на шаге `at`, плавно спадает до 0 к соседним */
export const near = (t: number, at: number, width = 1) => smooth(1 - Math.abs(t - at) / width);

/** Предсказуемый генератор: сцена одинакова при каждой загрузке. */
export function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Запускает сцену на холсте и ведёт её за прокруткой. Возвращает функцию остановки. */
export async function mount(canvas: HTMLCanvasElement, root: HTMLElement, create: (c: Ctx) => Scene3D) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stop = new AbortController();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });

  const view: View = { width: 1, height: 1, aspect: 1, mobile: false };
  const measure = () => {
    view.width = canvas.clientWidth;
    view.height = canvas.clientHeight;
    view.aspect = view.width / view.height;
    view.mobile = view.width < 820;
  };
  measure();

  const font = getComputedStyle(root).getPropertyValue("--font-show").trim() || "sans-serif";
  await document.fonts.load(`700 60px ${font}`, "Kirill").catch(() => undefined);
  if (!canvas.isConnected) return () => renderer.dispose();

  const on = (target: EventTarget, type: string, fn: (e: Event) => void) =>
    target.addEventListener(type, fn, { signal: stop.signal, passive: true });
  const world = create({ renderer, root, view, font });

  // Границы, между которыми шаг держит свою фигуру
  let steps: { from: number; to: number }[] = [];
  const read = () => {
    const vh = innerHeight;
    steps = [...root.querySelectorAll<HTMLElement>("[data-step]")].map((el) => {
      const r = el.getBoundingClientRect();
      const top = r.top + scrollY;
      // Высокий шаг держит фигуру, пока его читают. Низкий собирает её, когда встаёт по центру
      if (r.height >= vh) return { from: top, to: top + r.height - vh };
      const mid = top + (r.height - vh) / 2;
      return { from: mid, to: mid };
    });
  };
  const target = () => {
    const y = scrollY;
    for (let i = steps.length - 1; i > 0; i--) {
      if (y >= steps[i].from) return i;
      const before = steps[i - 1].to;
      if (y > before) return i - 1 + (y - before) / Math.max(1, steps[i].from - before);
    }
    return 0;
  };

  const ratio = Math.min(devicePixelRatio, view.mobile ? 1.6 : 1.75);
  const size = () => {
    measure();
    renderer.setPixelRatio(ratio);
    renderer.setSize(view.width, view.height, false);
    world.camera.aspect = view.aspect;
    world.camera.updateProjectionMatrix();
    world.resize?.(view);
    read();
  };
  size();
  new ResizeObserver(read).observe(root);
  on(window, "resize", size);

  const f: Frame = { t: target(), time: calm ? 8 : 0, dt: 0, speed: 0, pointer: new THREE.Vector2(0, 0), pointerOn: 0 };
  let pointerLive = 0;
  const aim = new THREE.Vector2();
  if (matchMedia("(hover: hover)").matches && !calm) {
    on(window, "pointermove", (e) => {
      const p = e as PointerEvent;
      aim.set((p.clientX / view.width) * 2 - 1, 1 - (p.clientY / view.height) * 2);
      pointerLive = 1;
    });
    on(document.documentElement, "pointerleave", () => (pointerLive = 0));
  }

  let last = performance.now();
  renderer.setAnimationLoop((now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    f.dt = dt;
    if (!calm) f.time += dt;
    const before = f.t;
    const goal = target();
    // Дальний прыжок по меню догоняем быстрее
    f.t = calm ? goal : damp(f.t, goal, Math.abs(goal - f.t) > 1.5 ? 4 : 7, dt);
    f.speed = calm ? 0 : damp(f.speed, dt ? (f.t - before) / dt : 0, 8, dt);
    f.pointer.set(damp(f.pointer.x, aim.x, 7, dt), damp(f.pointer.y, aim.y, 7, dt));
    f.pointerOn = damp(f.pointerOn, pointerLive, 5, dt);
    world.frame(f);
    renderer.render(world.scene, world.camera);
  });
  root.dataset.ready = "";

  return () => {
    stop.abort();
    renderer.setAnimationLoop(null);
    world.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      for (const mat of [m.material].flat()) mat?.dispose();
    });
    renderer.dispose();
    delete root.dataset.ready;
  };
}
