// Scroll reveal: fades in elements marked with data-reveal as they scroll into view.
// The CSS for [data-reveal] lives in the "Animations" section of css/style.css.

const REVEAL_SELECTOR = "[data-reveal]";
const REVEAL_CLASS = "is-visible";
const REVEAL_INDEX_PROPERTY = "--reveal-index";

// How much of an element must be on screen (0 to 1) before it counts as seen.
const REVEAL_THRESHOLD = 0.15;
// Shrinks the bottom of the screen by 10%, so an element is revealed only once it is clearly above the bottom edge.
const REVEAL_ROOT_MARGIN = "0px 0px -10% 0px";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

// Numbers each element among its revealed siblings, so the CSS can delay each one
// a little more than the previous and the group cascades in instead of appearing at once.
function numberRevealedSiblings(revealElements) {
  const nextIndexByParent = new Map();

  revealElements.forEach((element) => {
    const parent = element.parentElement;
    const index = nextIndexByParent.get(parent) || 0;
    element.style.setProperty(REVEAL_INDEX_PROPERTY, String(index));
    nextIndexByParent.set(parent, index + 1);
  });
}

// The stagger delay is only wanted for the entrance. Once the element has faded in,
// the delay is reset to 0, so hover effects on cards react instantly in both directions.
function clearDelayAfterReveal(element) {
  element.addEventListener("transitionend", (event) => {
    if (event.target === element && event.propertyName === "opacity") {
      element.style.setProperty(REVEAL_INDEX_PROPERTY, "0");
    }
  });
}

// Shows each element the first time it is seen. After that it is no longer watched,
// so the animation plays once and never flickers back when scrolling up.
function revealWhenVisible(revealElements) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }
      entry.target.classList.add(REVEAL_CLASS);
      clearDelayAfterReveal(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: REVEAL_THRESHOLD, rootMargin: REVEAL_ROOT_MARGIN });

  revealElements.forEach((element) => observer.observe(element));
}

const revealElements = Array.from(document.querySelectorAll(REVEAL_SELECTOR));
numberRevealedSiblings(revealElements);

// Visitors who asked for less motion, and old browsers that cannot watch scrolling,
// get everything shown straight away: hidden content that never appears would be worse than no animation.
const prefersReducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
const canWatchVisibility = "IntersectionObserver" in window;

if (prefersReducedMotion || !canWatchVisibility) {
  revealElements.forEach((element) => element.classList.add(REVEAL_CLASS));
} else {
  revealWhenVisible(revealElements);
}
