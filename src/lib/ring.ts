/**
 * Turns the phone carousel. Markup and 3D live in React and CSS; this only moves
 * two custom properties, so the page stays complete without JavaScript.
 */
const STEP_MS = 3200;

export function mountRing(root: HTMLElement): () => void {
  const stage = root.querySelector<HTMLElement>("[data-ring-stage]")!;
  const faces = [...root.querySelectorAll<HTMLElement>("[data-ring-face]")];
  const count = root.querySelectorAll("[data-ring-phone]").length;
  const toggle = root.querySelector<HTMLButtonElement>("[data-ring-toggle]")!;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const off = new AbortController();
  const on = { signal: off.signal };

  let turn = 0;
  let playing = !still;
  let visible = false;
  let resting = false;
  let drag: { x: number; from: number; moved: boolean } | null = null;

  const mod = (n: number, m: number) => ((n % m) + m) % m;

  function draw() {
    root.style.setProperty("--turn", String(turn));
    const front = mod(Math.round(turn), faces.length);
    faces.forEach((face, i) => {
      face.inert = i !== front;
    });
  }

  function setPlaying(next: boolean) {
    playing = next;
    root.dataset.playing = String(next);
    toggle.setAttribute("aria-label", (next ? toggle.dataset.pause : toggle.dataset.play) ?? "");
  }

  function go(delta: number) {
    turn = Math.round(turn) + delta;
    draw();
  }

  root.querySelectorAll<HTMLElement>("[data-ring-go]").forEach((button) =>
    button.addEventListener("click", () => {
      setPlaying(false);
      go(Number(button.dataset.ringGo));
    }, on),
  );
  toggle.addEventListener("click", () => setPlaying(!playing), on);

  stage.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    drag = { x: event.clientX, from: turn, moved: false };
    stage.setPointerCapture(event.pointerId);
  }, on);
  stage.addEventListener("pointermove", (event) => {
    if (!drag) return;
    const dx = event.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 6) return;
    drag.moved = true;
    root.dataset.dragging = "true";
    turn = drag.from - (dx / stage.clientWidth) * (count / 2.5);
    draw();
  }, on);
  const release = () => {
    if (!drag) return;
    const { moved } = drag;
    drag = null;
    delete root.dataset.dragging;
    if (moved) {
      setPlaying(false);
      go(0);
    }
  };
  stage.addEventListener("pointerup", release, on);
  stage.addEventListener("pointercancel", release, on);

  root.addEventListener("pointerenter", (e) => { resting = e.pointerType === "mouse"; }, on);
  root.addEventListener("pointerleave", () => { resting = false; }, on);

  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.3 });
  seen.observe(stage);

  const timer = window.setInterval(() => {
    const focused = root.contains(document.activeElement) && document.activeElement !== toggle;
    if (playing && visible && !resting && !drag && !focused && !document.hidden) go(1);
  }, STEP_MS);

  setPlaying(playing);
  draw();

  return () => {
    off.abort();
    seen.disconnect();
    window.clearInterval(timer);
  };
}
