"use client";

import { useEffect, useRef } from "react";

/** Холст за страницей. Если 3D не запустилось, остаются фон и весь текст. */
export default function SceneCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const root = canvas?.closest<HTMLElement>(".site");
    if (!canvas || !root) return;
    let gone = false;
    let stop: (() => void) | undefined;
    Promise.all([import("@/scenes/stage"), import("@/scenes/particles")])
      .then(([{ mount }, { default: create }]) => (gone ? undefined : mount(canvas, root, create)))
      .then((fn) => {
        if (gone) fn?.();
        else stop = fn;
      })
      .catch((e) => console.warn("3D-сцена не запустилась", e));
    return () => {
      gone = true;
      stop?.();
    };
  }, []);

  return <canvas ref={ref} className="scene" aria-hidden="true" />;
}
