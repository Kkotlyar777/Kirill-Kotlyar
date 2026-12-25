"use client";

import { useState } from "react";
import { profile } from "@/data/content";

export default function CopyMail() {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState("ok");
    } catch {
      setState("fail");
    }
    setTimeout(() => setState("idle"), 2500);
  }

  return (
    <button type="button" className="btn btn--line btn--copy" onClick={copy}>
      <span aria-live="polite">
        {state === "idle" ? "Скопировать почту" : state === "ok" ? "Почта скопирована" : "Не вышло, адрес ниже"}
      </span>
    </button>
  );
}
