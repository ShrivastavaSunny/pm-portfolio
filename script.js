const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 80, 240)}ms`;
  revealObserver.observe(item);
});

const canvas = document.querySelector("#aiScene");
const scene = canvas?.parentElement;
const context = canvas?.getContext("2d");

if (canvas && scene && context) {
  const points = Array.from({ length: 92 }, (_, index) => {
    const y = 1 - (index / 91) * 2;
    const radius = Math.sqrt(1 - y * y);
    const angle = Math.PI * (3 - Math.sqrt(5)) * index;
    return {
      x: Math.cos(angle) * radius,
      y,
      z: Math.sin(angle) * radius,
    };
  });
  let width = 0;
  let height = 0;
  let pointerX = 0;
  let pointerY = 0;
  let frame = 0;
  let running = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const resizeScene = () => {
    const bounds = scene.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    if (reducedMotion) drawScene(0);
  };

  const drawScene = (time) => {
    context.clearRect(0, 0, width, height);
    const centerX = width * 0.53;
    const centerY = height * 0.5;
    const radius = Math.min(width, height) * 0.38;
    const spin = reducedMotion ? 0.25 : time * 0.00012;
    const angleY = spin + pointerX * 0.24;
    const angleX = -0.18 + pointerY * 0.2;
    const sinY = Math.sin(angleY);
    const cosY = Math.cos(angleY);
    const sinX = Math.sin(angleX);
    const cosX = Math.cos(angleX);
    const focalLength = 530;
    const projected = points.map((point) => {
      const rotatedX = point.x * cosY - point.z * sinY;
      const rotatedZ = point.x * sinY + point.z * cosY;
      const rotatedY = point.y * cosX - rotatedZ * sinX;
      const depth = point.y * sinX + rotatedZ * cosX;
      const scale = focalLength / (focalLength + depth * radius * 1.6);
      return {
        x: centerX + rotatedX * radius * scale,
        y: centerY + rotatedY * radius * scale,
        z: depth,
        scale,
      };
    });

    context.lineWidth = 0.7;
    for (let first = 0; first < points.length; first += 1) {
      for (let second = first + 1; second < points.length; second += 1) {
        const dx = points[first].x - points[second].x;
        const dy = points[first].y - points[second].y;
        const dz = points[first].z - points[second].z;
        if (dx * dx + dy * dy + dz * dz > 0.105) continue;
        const a = projected[first];
        const b = projected[second];
        const opacity = Math.max(0.035, (a.z + b.z + 2.2) / 8);
        context.strokeStyle = `rgba(199, 222, 169, ${opacity})`;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
    }

    projected
      .sort((a, b) => a.z - b.z)
      .forEach((point) => {
        const size = Math.max(0.8, 1.8 * point.scale);
        context.fillStyle = point.z > 0.35
          ? "rgba(216, 255, 84, 0.9)"
          : `rgba(220, 229, 216, ${Math.max(0.23, (point.z + 1.5) / 2.5)})`;
        context.beginPath();
        context.arc(point.x, point.y, size, 0, Math.PI * 2);
        context.fill();
      });

    if (!reducedMotion && running) frame = requestAnimationFrame(drawScene);
  };

  const startScene = () => {
    if (reducedMotion || running) return;
    running = true;
    frame = requestAnimationFrame(drawScene);
  };
  const stopScene = () => {
    running = false;
    cancelAnimationFrame(frame);
  };
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && document.visibilityState === "visible") startScene();
    else stopScene();
  });
  visibilityObserver.observe(scene);

  scene.addEventListener("pointermove", (event) => {
    const bounds = scene.getBoundingClientRect();
    pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
  });
  scene.addEventListener("pointerleave", () => {
    pointerX = 0;
    pointerY = 0;
  });
  window.addEventListener("resize", resizeScene);
  resizeScene();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") startScene();
    else stopScene();
  });
  window.addEventListener("scroll", () => {
    const heroBounds = scene.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, -heroBounds.top / Math.max(heroBounds.height, 1)));
    scene.style.setProperty("--scene-scale", `${1 - progress * 0.24}`);
  }, { passive: true });
  scene.querySelectorAll(".scene-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      scene.querySelectorAll(".scene-chip").forEach((item) => item.setAttribute("aria-pressed", "false"));
      chip.setAttribute("aria-pressed", "true");
      const caption = scene.querySelector(".core-caption");
      if (caption) caption.textContent = chip.dataset.capability.toUpperCase();
    });
  });
  window.addEventListener("pagehide", () => {
    stopScene();
    visibilityObserver.disconnect();
  }, { once: true });
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".project, .thesis-card, .capability-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty("--tilt-x", `${-y * 3}deg`);
      card.style.setProperty("--tilt-y", `${x * 3}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
}

const riceForm = document.querySelector("#riceForm");
const riceResult = document.querySelector("#riceResult");
riceForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!riceForm.reportValidity()) return;

  const values = new FormData(riceForm);
  const reach = Number(values.get("reach"));
  const impact = Number(values.get("impact"));
  const confidence = Number(values.get("confidence"));
  const effort = Number(values.get("effort"));
  if (![reach, impact, confidence, effort].every(Number.isFinite) || effort <= 0) {
    riceResult.textContent = "Enter valid assumptions; effort must be greater than zero.";
    return;
  }

  const score = (reach * impact * (confidence / 100)) / effort;
  riceResult.textContent = `Illustrative RICE score: ${score.toLocaleString(undefined, { maximumFractionDigits: 1 })}`;
});

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const values = new FormData(contactForm);
  if (String(values.get("website") || "").trim()) {
    formStatus.textContent = "The verification field must remain empty.";
    return;
  }

  const name = String(values.get("name")).trim();
  const email = String(values.get("email")).trim();
  const company = String(values.get("company")).trim();
  const subject = String(values.get("subject")).trim();
  const message = String(values.get("message")).trim();
  const body = [`Name: ${name}`, `Email: ${email}`, `Company: ${company || "Not provided"}`, "", message].join("\n");
  const mailto = `mailto:shashir160@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  formStatus.textContent = "Opening an email draft. The message is not sent until you choose to send it.";
  window.location.href = mailto;
});
