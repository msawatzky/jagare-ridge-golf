/** Shared course-tour hole picker — used by Valley page and Classic mirror. */
export function initCourseTour() {
  const buildEmbedSrc = (youtubeId: string, autoplay = false) => {
    const params = new URLSearchParams({ rel: "0", modestbranding: "1" });
    if (autoplay) params.set("autoplay", "1");
    return `https://www.youtube.com/embed/${youtubeId}?${params.toString()}`;
  };

  const video = document.getElementById("tour-video");
  const title = document.getElementById("tour-hole-title");
  const meta = document.getElementById("tour-hole-meta");
  const fallback = document.getElementById("tour-video-fallback");
  const slider = document.getElementById("hole-slider");
  const wrap = document.getElementById("hole-slider-wrap");

  if (!video || !title || !meta || !slider || !wrap || wrap.dataset.initialized === "true") {
    return;
  }

  wrap.dataset.initialized = "true";

  const prevButtons = [
    document.getElementById("hole-slider-prev"),
    document.getElementById("hole-slider-prev-mobile")
  ].filter((btn): btn is HTMLButtonElement => btn instanceof HTMLButtonElement);
  const nextButtons = [
    document.getElementById("hole-slider-next"),
    document.getElementById("hole-slider-next-mobile")
  ].filter((btn): btn is HTMLButtonElement => btn instanceof HTMLButtonElement);

  const updateNavState = () => {
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    const atStart = slider.scrollLeft <= 1;
    const atEnd = slider.scrollLeft >= maxScroll - 1;

    prevButtons.forEach((btn) => {
      btn.disabled = atStart;
    });
    nextButtons.forEach((btn) => {
      btn.disabled = atEnd;
    });
  };

  const scrollSlider = (direction: number) => {
    slider.scrollBy({
      left: direction * (slider.clientWidth / 2),
      behavior: "smooth"
    });
  };

  prevButtons.forEach((btn) => {
    btn.addEventListener("click", () => scrollSlider(-1));
  });
  nextButtons.forEach((btn) => {
    btn.addEventListener("click", () => scrollSlider(1));
  });

  slider.addEventListener("scroll", updateNavState, { passive: true });
  window.addEventListener("resize", updateNavState);
  updateNavState();

  slider.addEventListener("click", (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>(".hole-thumb");
    if (!button) return;

    const youtubeId = button.dataset.youtube;
    if (!youtubeId) return;

    const iframe = video as HTMLIFrameElement;
    iframe.src = buildEmbedSrc(youtubeId, true);
    iframe.title = `Hole ${button.dataset.hole} virtual tour`;
    title.textContent = `Hole ${button.dataset.hole}`;
    meta.textContent = `Par ${button.dataset.par} · Blue ${button.dataset.blue} yds · White ${button.dataset.white} yds`;

    if (fallback instanceof HTMLAnchorElement) {
      fallback.href = `https://www.youtube.com/watch?v=${youtubeId}`;
      fallback.textContent = `Open Hole ${button.dataset.hole} on YouTube`;
    }

    slider.querySelectorAll(".hole-thumb").forEach((btn) => {
      const selected = btn === button;
      btn.setAttribute("aria-selected", String(selected));
      btn.classList.toggle("border-clay-500", selected);
      btn.classList.toggle("border-transparent", !selected);
      btn.classList.toggle("opacity-100", selected);
      btn.classList.toggle("opacity-80", !selected);
    });
  });
}
