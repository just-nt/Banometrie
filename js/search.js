// Site search. Opens a dialog from the "Caută" button, Ctrl/Cmd + K or "/",
// and filters a small hand-written list of the site's content as you type.
// Everything runs in the browser, so the site needs no server.

// Every place search can find. "path" starts from the site root, without a leading "/".
// When you add or rename something on the site, update this list too.
const SEARCH_ENTRIES = [
  { kind: "Pagină", badge: "A", title: "Acasă", path: "", text: "Banii, pe limba noastră. Regula de aur: venit minus cheltuieli egal economii." },
  { kind: "Pagină", badge: "O", title: "Obiectivele noastre", path: "objective/", text: "Patru obiective pe care le putem explica într-un atelier și măsura." },
  { kind: "Pagină", badge: "E", title: "Echipa noastră", path: "team/", text: "Navardi Financial: cine suntem și ce face fiecare. Banii tăi, viitorul tău!" },
  { kind: "Aplicație", badge: "B", color: "var(--mint)", title: "Bănuț", path: "#banut", text: "Aplicația noastră. Fii independent financiar de când ești licean." },
  { kind: "Obiectiv 1", badge: "1", color: "var(--highlight)", title: "Înțelegem banii", path: "objective/", text: "Venituri, cheltuieli și un buget lunar simplu. Nevoi și dorințe." },
  { kind: "Obiectiv 2", badge: "2", color: "var(--highlight)", title: "Economisim pentru un scop concret", path: "objective/", text: "Un scop realist, o sumă fixă pusă deoparte, economii pas cu pas." },
  { kind: "Obiectiv 3", badge: "3", color: "var(--highlight)", title: "Cumpărăm informat", path: "objective/", text: "Comparăm prețuri, citim recenzii, recunoaștem tehnicile din reclame și influenceri." },
  { kind: "Obiectiv 4", badge: "4", color: "var(--highlight)", title: "Recunoaștem riscurile", path: "objective/", text: "Înșelăciuni online, datorii și dobândă, cumpărături mici din jocuri." },
  { kind: "Descărcare", badge: "↓", color: "var(--pink)", title: "Prezentarea proiectului", path: "#prezentare", text: "Toate ideile noastre, într-un fișier PowerPoint (.pptx)." }
];

// Shown as buttons while the search box is empty.
const SUGGESTED_WORDS = ["buget", "economii", "reclame", "înșelăciuni", "echipa", "Bănuț"];

// Each page tells us (in <body data-root="...">) how to get back to the site root.
const siteRoot = document.body.dataset.root || "/";

let dialog = null;
let searchInput = null;
let searchBody = null;

// Makes text easy to compare: lowercase and without diacritics, so "inselaciuni" finds "înșelăciuni".
// normalize("NFD") splits "ș" into "s" + a separate accent mark, and the regex removes those marks.
function simplifyText(text) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// Returns the entries whose title, kind or text contain the query.
function findMatches(query) {
  const needle = simplifyText(query.trim());
  if (needle === "") {
    return [];
  }

  return SEARCH_ENTRIES.filter((entry) => {
    const searchableText = simplifyText(entry.title + " " + entry.kind + " " + entry.text);
    return searchableText.includes(needle);
  });
}

// Turns an entry's path into a link that works from the current page.
// Paths that start with "#" are sections of the home page.
function buildLink(path) {
  return siteRoot + path;
}

// Small helper: creates an element with a class and optional text.
function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  if (text) {
    element.textContent = text;
  }
  return element;
}

// Builds one result row: badge, kind, title, short text and an arrow.
function buildResultItem(entry) {
  const link = createElement("a", "search-result");
  link.href = buildLink(entry.path);

  const badge = createElement("span", "search-badge", entry.badge);
  if (entry.color) {
    badge.style.setProperty("--badge-bg", entry.color);
  }

  const textBox = createElement("span", "search-result-text");
  textBox.append(
    createElement("span", "search-result-kind", entry.kind),
    createElement("span", "search-result-title", entry.title),
    createElement("span", "search-result-snippet", entry.text)
  );

  link.append(badge, textBox);

  const listItem = document.createElement("li");
  listItem.append(link);
  return listItem;
}

function showSuggestions() {
  const heading = createElement("p", "search-heading", "Încearcă");
  const chips = createElement("div", "search-chips");

  for (const word of SUGGESTED_WORDS) {
    const chip = createElement("button", "search-chip", word);
    chip.type = "button";
    chip.addEventListener("click", () => {
      searchInput.value = word;
      updateResults();
      searchInput.focus();
    });
    chips.append(chip);
  }

  searchBody.replaceChildren(heading, chips);
}

function showNoResults() {
  const box = createElement("div", "search-empty");
  box.append(
    createElement("p", "hand", "hmm, nimic aici."),
    createElement("p", "", "Încearcă un cuvânt mai simplu, de exemplu „buget” sau „economii”.")
  );
  searchBody.replaceChildren(box);
}

function showResults(matches) {
  const countText = matches.length === 1 ? "1 rezultat" : matches.length + " rezultate";
  const heading = createElement("p", "search-heading", countText);
  heading.setAttribute("aria-live", "polite");

  const list = createElement("ul", "search-results");
  for (const entry of matches) {
    list.append(buildResultItem(entry));
  }

  searchBody.replaceChildren(heading, list);
}

// Redraws the dialog body for whatever is in the search box right now.
function updateResults() {
  const query = searchInput.value;
  if (query.trim() === "") {
    showSuggestions();
    return;
  }

  const matches = findMatches(query);
  if (matches.length === 0) {
    showNoResults();
  } else {
    showResults(matches);
  }
}

// Builds the dialog once, the first time search is opened.
function buildDialog() {
  dialog = createElement("dialog", "search-dialog");
  dialog.setAttribute("aria-label", "Caută pe site");

  dialog.innerHTML = `
    <p class="hand" aria-hidden="true">ce vrei să afli?</p>
    <div class="search-bar">
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="#1B2540" stroke-width="2.5"/><path d="M16 16l4.5 4.5" stroke="#1B2540" stroke-width="2.5" stroke-linecap="round"/></svg>
      <label for="search-input" class="visually-hidden">Caută pe site</label>
      <!-- type="text", not "search": in a search box the first Esc only clears the text, so Esc would need two presses to close. -->
      <input id="search-input" class="search-input" type="text" enterkeyhint="search" autocomplete="off" placeholder="buget, economii, reclame…">
      <button class="search-close" type="button" aria-label="Închide căutarea">
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>
      </button>
    </div>
    <div class="search-body"></div>
    <div class="search-footer" aria-hidden="true">
      <span><kbd>↑</kbd> <kbd>↓</kbd> navighezi</span>
      <span><kbd>Enter</kbd> deschizi</span>
      <span><kbd>Esc</kbd> închizi</span>
    </div>`;

  document.body.append(dialog);

  searchInput = dialog.querySelector(".search-input");
  searchBody = dialog.querySelector(".search-body");

  searchInput.addEventListener("input", updateResults);
  dialog.querySelector(".search-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", moveFocusWithArrows);

  // A click on the dark backdrop lands on the <dialog> element itself, not on its content.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

// Lets ↑ and ↓ move between the search box and the result links.
function moveFocusWithArrows(event) {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") {
    return;
  }

  const focusable = [searchInput, ...dialog.querySelectorAll(".search-result")];
  const currentIndex = focusable.indexOf(document.activeElement);
  const step = event.key === "ArrowDown" ? 1 : -1;
  const nextIndex = currentIndex + step;

  if (nextIndex >= 0 && nextIndex < focusable.length) {
    event.preventDefault();
    focusable[nextIndex].focus();
  }
}

function openSearch() {
  if (dialog === null) {
    buildDialog();
  }
  if (dialog.open) {
    return;
  }

  searchInput.value = "";
  updateResults();
  dialog.showModal();
  searchInput.focus();
}

// True while the user is typing in a field, so "/" there types a slash instead of opening search.
function isTypingInField(element) {
  return element.tagName === "INPUT" || element.tagName === "TEXTAREA" || element.isContentEditable;
}

document.addEventListener("keydown", (event) => {
  const isShortcutK = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
  const isSlash = event.key === "/" && !isTypingInField(document.activeElement);

  if (isShortcutK || isSlash) {
    event.preventDefault();
    openSearch();
  }
});

for (const button of document.querySelectorAll(".search-open")) {
  button.addEventListener("click", openSearch);
}

// On Mac the shortcut uses the Command key, so the hint says ⌘ K there.
const isMac = navigator.platform.toUpperCase().includes("MAC");
if (isMac) {
  for (const hint of document.querySelectorAll(".search-open kbd")) {
    hint.textContent = "⌘ K";
  }
}
