(() => {
  const BOARD_W = 1765;
  const BOARD_H = 834;
  const MIN_SCALE = 0.35;
  const MAX_SCALE = 2.4;

  const viewport = document.getElementById("viewport");
  const board = document.getElementById("board");
  const zoomLabel = document.getElementById("zoom-label");
  const btnIn = document.getElementById("btn-zoom-in");
  const btnOut = document.getElementById("btn-zoom-out");
  const btnReset = document.getElementById("btn-reset");

  let scale = 1;
  let tx = 0;
  let ty = 0;
  let dragging = false;
  let moved = false;
  let lastX = 0;
  let lastY = 0;
  let pointerId = null;

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  function apply(animate) {
    board.classList.toggle("is-animating", Boolean(animate));
    board.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
    zoomLabel.textContent = `${Math.round(scale * 100)}%`;
  }

  function fit(animate) {
    const rect = viewport.getBoundingClientRect();
    const padX = 48;
    const padY = 32;
    const next = Math.min((rect.width - padX * 2) / BOARD_W, (rect.height - padY * 2) / BOARD_H, 1.08);
    scale = clamp(next, MIN_SCALE, MAX_SCALE);
    tx = (rect.width - BOARD_W * scale) / 2;
    ty = (rect.height - BOARD_H * scale) / 2;
    apply(animate);
  }

  function zoomAt(cx, cy, factor, animate) {
    const next = clamp(scale * factor, MIN_SCALE, MAX_SCALE);
    if (next === scale) {
      apply(false);
      return;
    }
    const worldX = (cx - tx) / scale;
    const worldY = (cy - ty) / scale;
    scale = next;
    tx = cx - worldX * scale;
    ty = cy - worldY * scale;
    apply(animate);
  }

  function zoomFromCenter(factor) {
    const rect = viewport.getBoundingClientRect();
    zoomAt(rect.width / 2, rect.height / 2, factor, true);
  }

  function isInteractiveTarget(target) {
    return Boolean(target && target.closest && target.closest("a[href], button"));
  }

  viewport.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      const rect = viewport.getBoundingClientRect();
      const cx = event.clientX - rect.left;
      const cy = event.clientY - rect.top;
      const factor = Math.exp(-event.deltaY * 0.00125);
      zoomAt(cx, cy, factor, false);
    },
    { passive: false }
  );

  viewport.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    if (isInteractiveTarget(event.target)) return;
    dragging = true;
    moved = false;
    lastX = event.clientX;
    lastY = event.clientY;
    pointerId = event.pointerId;
    viewport.classList.add("is-panning");
    viewport.setPointerCapture(event.pointerId);
  });

  viewport.addEventListener("pointermove", (event) => {
    if (!dragging || event.pointerId !== pointerId) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    if (!moved && dx * dx + dy * dy < 4) return;
    moved = true;
    lastX = event.clientX;
    lastY = event.clientY;
    tx += dx;
    ty += dy;
    apply(false);
  });

  function endPan(event) {
    if (event && pointerId != null && event.pointerId !== pointerId) return;
    dragging = false;
    pointerId = null;
    viewport.classList.remove("is-panning");
  }

  viewport.addEventListener("pointerup", endPan);
  viewport.addEventListener("pointercancel", endPan);
  viewport.addEventListener("lostpointercapture", () => {
    dragging = false;
    pointerId = null;
    viewport.classList.remove("is-panning");
  });

  viewport.addEventListener("dblclick", (event) => {
    if (isInteractiveTarget(event.target)) return;
    event.preventDefault();
    fit(true);
  });

  // Prevent native image / link dragging from stealing the gesture.
  board.addEventListener("dragstart", (event) => {
    event.preventDefault();
  });

  btnIn.addEventListener("click", () => zoomFromCenter(1.18));
  btnOut.addEventListener("click", () => zoomFromCenter(1 / 1.18));
  btnReset.addEventListener("click", () => fit(true));

  window.addEventListener("keydown", (event) => {
    if (event.target && ["INPUT", "TEXTAREA"].includes(event.target.tagName)) return;
    if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      zoomFromCenter(1.18);
    } else if (event.key === "-" || event.key === "_") {
      event.preventDefault();
      zoomFromCenter(1 / 1.18);
    } else if (event.key === "0") {
      event.preventDefault();
      fit(true);
    }
  });

  window.addEventListener("resize", () => fit(false));

  fit(false);
})();
