(function () {
  "use strict";

  const FRAME_COUNT = 139;
  const LOCAL_FALLBACKS = [
    "/hero/v3-2k/poster-d.webp",
    "/img/sectors/real/pharma-real.webp",
    "/img/sectors/semiconductor.webp",
    "/img/sectors/solar.webp",
    "/img/sectors/real/biotech-real.webp"
  ];
  const STAGES = [
    { from: 0.005, to: 0.155 },
    { from: 0.245, to: 0.385 },
    { from: 0.415, to: 0.555 },
    { from: 0.625, to: 0.765 },
    { from: 0.9, to: 1 }
  ];

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function ramp(value, start, end) {
    if (end <= start) return value >= end ? 1 : 0;
    return clamp((value - start) / (end - start), 0, 1);
  }

  function stageOpacity(progress, index) {
    const stage = STAGES[index];
    const previous = STAGES[index - 1];
    const next = STAGES[index + 1];
    const fadeIn = previous
      ? clamp((stage.from - previous.to) / 2, 0.004, 0.028)
      : 0.028;
    const fadeOut = next
      ? clamp((next.from - stage.to) / 2, 0.004, 0.028)
      : 0.028;
    return Math.min(
      ramp(progress, stage.from - fadeIn, stage.from),
      1 - ramp(progress, stage.to, stage.to + fadeOut)
    );
  }

  function init() {
    const track = document.querySelector(".hj-track");
    const stage = track && track.querySelector(".hj-stage");
    const canvas = stage && stage.querySelector("canvas");
    if (!track || !stage || !canvas || canvas.dataset.frameSequenceReady === "true") return;
    canvas.dataset.frameSequenceReady = "true";
    canvas.style.display = "block";

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const frameVariant = window.matchMedia("(max-width: 767px)").matches ? "m" : "d";
    const frames = new Array(FRAME_COUNT);
    const fallbackImages = LOCAL_FALLBACKS.map((src) => {
      const image = new Image();
      image.decoding = "async";
      image.src = src;
      return image;
    });
    let progress = 0;
    let frameIndex = 0;
    let lastDrawn = -1;
    let remoteFailed = false;
    let queued = false;
    let idleCursor = 0;
    let cssWidth = 0;
    let cssHeight = 0;
    fallbackImages.forEach((image) => {
      image.onload = () => {
        if (remoteFailed) drawFallback();
      };
    });

    function drawImage(image) {
      if (!image || !image.complete || !image.naturalWidth) return false;
      const scale = Math.max(cssWidth / image.naturalWidth, cssHeight / image.naturalHeight);
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      context.clearRect(0, 0, cssWidth, cssHeight);
      context.drawImage(image, (cssWidth - width) / 2, (cssHeight - height) / 2, width, height);
      return true;
    }

    function drawFallback() {
      const fallbackIndex = Math.min(
        fallbackImages.length - 1,
        Math.floor(progress * fallbackImages.length)
      );
      drawImage(fallbackImages[fallbackIndex]);
    }

    function drawFrame(index) {
      const frame = frames[index];
      if (frame && frame.complete && frame.naturalWidth) {
        if (drawImage(frame)) lastDrawn = index;
        return;
      }
      if (remoteFailed) {
        drawFallback();
        return;
      }
      if (lastDrawn < 0) drawFallback();
    }

    function requestFrame(index) {
      if (index < 0 || index >= FRAME_COUNT || frames[index] || remoteFailed) return;
      const image = new Image();
      image.decoding = "async";
      image.onload = () => {
        if (Math.abs(index - frameIndex) <= 10) drawFrame(frameIndex);
      };
      image.onerror = () => {
        remoteFailed = true;
        drawFallback();
      };
      frames[index] = image;
      const sourceFrameNumber = index < 70 ? index + 1 : index + 22;
      image.src = `https://fabtechcleanroom.com/hero/v3-2k/${frameVariant}/${String(sourceFrameNumber).padStart(4, "0")}.webp`;
    }

    function preloadIdle(deadline) {
      let loaded = 0;
      while (idleCursor < FRAME_COUNT && loaded < 10 && (!deadline || deadline.timeRemaining() > 4)) {
        requestFrame(idleCursor++);
        loaded++;
      }
      if (idleCursor < FRAME_COUNT && !remoteFailed) {
        if (window.requestIdleCallback) {
          window.requestIdleCallback(preloadIdle, { timeout: 1500 });
        } else {
          window.setTimeout(() => preloadIdle(null), 120);
        }
      }
    }

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      cssWidth = stage.clientWidth;
      cssHeight = stage.clientHeight;
      canvas.width = Math.round(cssWidth * ratio);
      canvas.height = Math.round(cssHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.imageSmoothingQuality = "high";
      drawFrame(frameIndex);
    }

    function render() {
      const bounds = track.getBoundingClientRect();
      const scrollRange = Math.max(1, track.offsetHeight - window.innerHeight);
      progress = clamp(-bounds.top / scrollRange, 0, 1);
      frameIndex = Math.min(FRAME_COUNT - 1, Math.round((FRAME_COUNT - 1) * progress));
      requestFrame(frameIndex);
      for (let offset = 1; offset <= 8; offset++) {
        requestFrame(frameIndex + offset);
        requestFrame(frameIndex - offset);
      }
      drawFrame(frameIndex);

      let activeIndex = 0;
      let activeOpacity = -1;
      STAGES.forEach((_, index) => {
        const opacity = stageOpacity(progress, index);
        const beat = track.querySelectorAll(".hj-beats .hj-el")[index];
        if (beat) {
          beat.style.setProperty("--o", String(opacity));
          beat.style.transform = `translate3d(0, ${(1 - opacity) * 14}px, 0)`;
          beat.style.pointerEvents = opacity > 0.6 ? "auto" : "none";
        }
        if (opacity > activeOpacity) {
          activeOpacity = opacity;
          activeIndex = index;
        }
      });

      const blackout = ramp(progress, 0.763, 0.77) * (1 - ramp(progress, 0.872, 0.879));
      const headline = track.querySelector(".hj-h1");
      if (headline) headline.style.setProperty("--o", String(1 - blackout));

      const ascentLines = track.querySelectorAll(".hj-ascent-line");
      ascentLines.forEach((line, index) => {
        const range = index === 0 ? [0.775, 0.8] : [0.82, 0.862];
        const opacity = Math.min(ramp(progress, range[0] - 0.01, range[0]), 1 - ramp(progress, range[1], range[1] + 0.01));
        const t = ramp(progress, range[0], range[1]);
        line.style.setProperty("--o", String(opacity));
        line.style.transform = `translate3d(0, ${34 - 68 * t}px, 0)`;
      });

      const dots = track.querySelectorAll(".hj-dots [data-on]");
      dots.forEach((dot, index) => {
        dot.dataset.on = index === activeIndex && activeOpacity > 0.25 ? "true" : "false";
      });
      queued = false;
    }

    function scheduleRender() {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(render);
    }

    window.addEventListener("scroll", scheduleRender, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    requestFrame(0);
    [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150].forEach(requestFrame);
    resize();
    render();
    if (window.requestIdleCallback) window.requestIdleCallback(preloadIdle, { timeout: 1500 });
    else window.setTimeout(() => preloadIdle(null), 120);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
