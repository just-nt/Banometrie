// Fades out the "Derulează" scroll cue once the visitor has started scrolling:
// by then it has done its job and would only be in the way.

// How far (in pixels) the page must scroll before the cue hides.
const SCROLL_DISTANCE_TO_HIDE_CUE = 40;

const scrollCue = document.querySelector(".scroll-cue");

function hideCueAfterScrolling() {
  if (window.scrollY > SCROLL_DISTANCE_TO_HIDE_CUE) {
    scrollCue.classList.add("is-hidden");
    window.removeEventListener("scroll", hideCueAfterScrolling);
  }
}

if (scrollCue) {
  // "passive" tells the browser this listener never blocks scrolling, which keeps scrolling smooth.
  window.addEventListener("scroll", hideCueAfterScrolling, { passive: true });
}
