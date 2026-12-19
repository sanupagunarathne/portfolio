import { sfx } from "@/lib/sfx";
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
  // Four-point flare: long horizontal and shorter vertical diffraction spikes.
  for (const [sx, sy, reach] of [[1.6, .026, 1], [.022, 1.05, .9], [.9, .012, 1.4]] as const) {
    ctx.save();
    ctx.globalAlpha = flash * reach;
    ctx.scale(sx * reach, sy);
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.restore();
  }
  // A thin shockwave ring races outward and thins as the flash fades.
  const wave = 1 - Math.exp(-age * 4.2);
  ctx.globalAlpha = Math.max(0, 1 - age / .9) ** 2 * .55;
  ctx.strokeStyle = "#ffe6c2";
  ctx.lineWidth = 1.4 * (1 - wave) + .3;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.9 * wave, 0, Math.PI * 2);
  ctx.stroke();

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
  // A full-screen white flash sits above everything, including the dock.
  const whiteout = document.createElement("div");
  whiteout.className = "sky-whiteout";
  whiteout.setAttribute("aria-hidden", "true");
  document.body.append(whiteout);
  const clearEffects = () => {
    home.style.removeProperty("--sky-offset");
    home.style.removeProperty("--sky-flash");
    whiteout.style.opacity = "0";
  };

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0, height = 0;
  const stars: Star[] = [];
  let elapsed = 0, previous = 0, frame = 0;
  let nextBurst = random(3, 6);
  let burst: Burst | null = null;

  function render() {
    ctx.clearRect(0, 0, width, height);
    if (burst && elapsed - burst.time >= duration) {
      // Replace the spent star at the leading edge of the drifting layer.
      clearEffects();
      burst.star.x = 0;
      burst = null;
    }
    if (elapsed >= nextBurst && !burst) {
      // Sample a visible, already twinkling star clear of the name and dock.
      const candidates = stars.filter(({ x, y, size }) =>
        size > .8 && x > .09 && x < .91 && y > .12 && y < .83 &&
        (y < .26 || y > .72 || (width > 1080 && Math.abs(x - .5) > .37)));
      if (candidates.length) {
        const star = candidates[Math.floor(Math.random() * candidates.length)];
        burst = explode(star, elapsed, width);
        // The flash sounds like a lightning strike, panned toward the star.
        sfx("thunder", { pan: (star.x * 2 - 1) * .6 });
        nextBurst = elapsed + random(7, 15);
      }
    }

    // The flash: a quick attack and exponential decay that briefly lights the whole sky.
    const age = burst ? elapsed - burst.time : 0;
    const flash = burst ? Math.min(1, age / .05) * Math.exp(-age * 6.5) : 0;
    const bx = burst ? burst.star.x * width : 0, by = burst ? burst.star.y * height : 0;
    const reach = Math.max(width, height) * .75;
    // Expose the flash so the page (the name) can catch the light too.
    if (flash > .01) home.style.setProperty("--sky-flash", flash.toFixed(3));
    else home.style.removeProperty("--sky-flash");
    // The whole screen turns white for an instant, then fades back to the night sky.
    const white = burst ? Math.min(1, age / .04) * Math.exp(-age * 4.2) * .92 : 0;
    whiteout.style.opacity = white > .005 ? white.toFixed(3) : "0";
    if (flash > .01) {
      const lightTheme = document.documentElement.dataset.theme === "light";
      const wash = ctx.createRadialGradient(bx, by, 0, bx, by, reach);
      wash.addColorStop(0, "#fff8e8");
      wash.addColorStop(.12, "#ffd9a8");
      wash.addColorStop(.45, "#ff9b5a55");
      wash.addColorStop(1, "#ff7a3a00");
      // The light theme inverts this canvas, so a wash there would read as a shadow.
      ctx.globalAlpha = lightTheme ? 0 : flash * .32;
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, height);
    }
    ctx.fillStyle = "#fff7e5";
    for (const star of stars) {
      if (star === burst?.star) continue;
      const x = star.x * width, y = star.y * height;
      // Stars near the explosion catch the light, then settle back.
      const lit = flash > .01 ? flash * .9 * Math.max(0, 1 - Math.hypot(x - bx, y - by) / reach) : 0;
      const light = Math.min(1, .55 + .38 * Math.sin(star.phase + elapsed * star.speed) + lit);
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
      ctx.save();
      ctx.translate(burst.star.x * width, burst.star.y * height);
      drawBurst(ctx, burst, age);
      ctx.restore();
      // One clock drives both impact and camera movement. Keep controls steady.
      const strength = 14 * Math.max(0, 1 - age / .6) ** 2;
      if (strength) {
        const x = Math.cos(age * 83) * strength, y = Math.sin(age * 121 + 1) * strength * .8;
        home.style.setProperty("--sky-offset", x.toFixed(2) + "px " + y.toFixed(2) + "px");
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
    clearEffects();
    if (reduced.matches) {
      burst = null;
      nextBurst = elapsed + random(3, 6);
      ctx.clearRect(0, 0, width, height);
    } else if (!document.hidden) {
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
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      clearEffects();
      whiteout.remove();
    },
  };
}
