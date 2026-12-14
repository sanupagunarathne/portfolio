const random = (low: number, high: number) => low + Math.random() * (high - low);
const duration = 1.45;

function makeStar() {
  return {
    x: Math.random(), y: Math.random(), phase: random(0, 2 * Math.PI),
    size: random(.42, 1.28), speed: random(.7, 2.4),
  };
}

type Star = ReturnType<typeof makeStar>;

function explode(star: Star, time: number, width: number) {
  const radius = Math.min(width * .23, 146) * random(.72, 1);
  const sparks = Array.from({ length: 88 }, () => ({
    angle: random(0, 2 * Math.PI),
    reach: radius * random(.16, 1),
    life: random(.45, duration),
    weight: random(.45, 1.45),
  }));
  return { star, time, radius, sparks };
}

type Burst = ReturnType<typeof explode>;

function drawBurst(ctx: CanvasRenderingContext2D, burst: Burst, age: number) {
  const { radius, sparks } = burst;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  // A short white core gives way to warm dust and a horizontal diffraction spike.
  const flash = Math.exp(-age * 5);
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  glow.addColorStop(0, "#ffffff");
  glow.addColorStop(.045, "#fff4cb");
  glow.addColorStop(.16, "#ffbf7866");
  glow.addColorStop(.5, "#ff98531e");
  glow.addColorStop(1, "#ff804000");
  ctx.fillStyle = glow;
  ctx.globalAlpha = flash;
  ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
  ctx.save();
  ctx.scale(1.6, .026);
  ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
  ctx.restore();

  for (const { angle, reach, life, weight } of sparks) {
    const t = age / life;
    if (t >= 1) continue;
    const distance = reach * (1 - (1 - t) ** 3);
    const trail = distance - Math.min(distance, 1 + reach * .19 * (1 - t) ** 4);
    const x = Math.cos(angle), y = Math.sin(angle);
    ctx.globalAlpha = (1 - t) ** 1.5;
    ctx.strokeStyle = weight < 1 ? "#ffd19a" : "#fff9ec";
    ctx.lineWidth = weight;
    ctx.beginPath();
    ctx.moveTo(x * trail, y * trail);
    ctx.lineTo(x * distance, y * distance);
    ctx.stroke();
  }
  ctx.restore();
}

export function mountStarfield(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context || !canvas.parentElement) return null;
  const ctx = context;
  const home = canvas.parentElement;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0, height = 0;
  const stars: Star[] = [];
  let elapsed = 0, previous = 0, frame = 0;
  let paused = false;
  let nextBurst = random(3, 6);
  let burst: Burst | null = null;

  function render() {
    ctx.clearRect(0, 0, width, height);
    if (burst && elapsed - burst.time >= duration) {
      // Replace the spent star at the leading edge of the drifting layer.
      home.style.removeProperty("--sky-offset");
      burst.star.x = 0;
      burst = null;
    }
    if (elapsed >= nextBurst && !burst && !paused) {
      // Sample a visible, already twinkling star clear of the name and dock.
      const candidates = stars.filter(({ x, y, size }) =>
        size > .8 && x > .09 && x < .91 && y > .12 && y < .83 &&
        (y < .26 || y > .72 || (width > 1080 && Math.abs(x - .5) > .37)));
      if (candidates.length) {
        const star = candidates[Math.floor(Math.random() * candidates.length)];
        burst = explode(star, elapsed, width);
        nextBurst = elapsed + random(7, 15);
      }
    }

    ctx.fillStyle = "#fff7e5";
    for (const star of stars) {
      if (star === burst?.star) continue;
      const x = star.x * width, y = star.y * height;
      const light = .55 + .38 * Math.sin(star.phase + elapsed * star.speed);
      ctx.globalAlpha = light;
      ctx.beginPath();
      ctx.arc(x, y, star.size, 0, Math.PI * 2);
      ctx.fill();
      if (star.size > 1.1) {
        ctx.globalAlpha = light * .11;
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    if (burst) {
      const age = elapsed - burst.time;
      ctx.save();
      ctx.translate(burst.star.x * width, burst.star.y * height);
      drawBurst(ctx, burst, age);
      ctx.restore();
      // One clock drives both impact and camera movement. Keep controls steady.
      const strength = 4 * Math.max(0, 1 - age / .36) ** 2;
      if (strength && !paused) {
        const x = Math.cos(age * 95) * strength, y = Math.sin(age * 133) * strength;
        home.style.setProperty("--sky-offset", x + "px " + y + "px");
      } else {
        home.style.removeProperty("--sky-offset");
      }
    }
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    if (previous && now - previous < (burst ? 15 : 32)) return;
    const dt = previous ? (now - previous) / 1000 : 0;
    previous = now;
    elapsed += dt;
    for (const star of stars) {
      star.x = (star.x + dt * star.size * 2 / width) % 1;
    }
    render();
  }

  function sync() {
    cancelAnimationFrame(frame);
    previous = 0;
    home.style.removeProperty("--sky-offset");
    if (reduced.matches) {
      burst = null;
      nextBurst = elapsed + random(3, 6);
      ctx.clearRect(0, 0, width, height);
    } else if (!paused && !document.hidden) {
      frame = requestAnimationFrame(tick);
    }
  }

  const observer = new ResizeObserver(() => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const scale = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const count = Math.min(1100, Math.max(200, Math.round(width * height / 1800)));
    while (stars.length < count) stars.push(makeStar());
    stars.length = count;
    if (!reduced.matches) render();
    canvas.dataset.ready = "true";
    sync();
  });
  observer.observe(canvas);
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  return {
    setPaused(value: boolean) { paused = value; sync(); },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      home.style.removeProperty("--sky-offset");
    },
  };
}
