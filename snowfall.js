(() => {
  const app = document.querySelector(".app");
  const toggle = document.getElementById("snow-toggle");
  const layer = app.querySelector(".snowfall-layer");
  const crystal = layer.querySelector(".snowfall-crystal-template");
  const preferenceKey = "fake-data-filler-snowfall";

  function createCrystals() {
    const particles = document.createDocumentFragment();
    const count = 22;

    for (let index = 0; index < count; index += 1) {
      const particle = document.createElement("span");
      const depth = ((index * 13 + 9) % count) / (count - 1);
      // Stagger the fall so crystals already span the popup when enabled.
      const progress = (((index * 17 + 3) % count) + 0.5) / count;
      const fallTime = 15 + (1 - depth) * 14;

      particle.className = "snowfall-particle";
      particle.style.setProperty("--x", `${5 + ((index * 353) % 899) / 10}%`);
      particle.style.setProperty("--fall-phase", `-${(fallTime * progress).toFixed(2)}s`);
      particle.style.setProperty("--fall-time", `${fallTime.toFixed(2)}s`);
      particle.style.setProperty("--sway-time", `${4 + (index % 7) * 0.7}s`);
      particle.style.setProperty("--sway-phase", `-${((index * 7) % 31) / 4}s`);
      particle.style.setProperty("--sway", `${5 + (index % 6) * 2}px`);
      particle.style.setProperty("--angle", `${(index * 23) % 60}deg`);
      particle.style.setProperty("--alpha", (0.30 + depth * 0.48).toFixed(2));
      particle.style.setProperty("--flake-size", `${(14 + depth * 16).toFixed(1)}px`);
      particle.append(crystal.content.cloneNode(true));
      particles.append(particle);
    }

    layer.append(particles);
  }

  function setSnowfall(enabled) {
    if (enabled && !layer.querySelector(".snowfall-particle")) {
      createCrystals();
    }

    app.dataset.snow = enabled ? "on" : "off";
    toggle.setAttribute("aria-pressed", String(enabled));
    toggle.title = enabled ? "Turn snowfall off" : "Turn snowfall on";
  }

  setSnowfall(localStorage.getItem(preferenceKey) === "on");

  toggle.addEventListener("click", () => {
    const enabled = toggle.getAttribute("aria-pressed") !== "true";
    setSnowfall(enabled);
    localStorage.setItem(preferenceKey, enabled ? "on" : "off");
  });
})();
