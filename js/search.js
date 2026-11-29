// Site search. Opens a dialog from the "Caută" button, Ctrl/Cmd + K or "/",
// and filters a small hand-written list of the site's content as you type.
// Everything runs in the browser, so the site needs no server.

// Every place search can find. "path" starts from the site root, without a leading "/".
// When you add or rename something on the site, update this list too.
const SEARCH_ENTRIES = [
  { kind: "Pagină", badge: "A", title: "Acasă", path: "", text: "Navardis Financial. Educație financiară pentru liceeni, independență financiară și regula de aur: venit minus cheltuieli egal economii." },
  { kind: "Pagină", badge: "P", title: "Problema", path: "problema/", text: "Sondajul celor 85 de elevi, șomajul tinerilor și cele cinci lipsuri care îngreunează independența financiară." },
  { kind: "Pagină", badge: "S", title: "Soluția", path: "solutia/", text: "Aplicația gratuită Bănuț, cele șase capitole de învățare și Clubul de educație financiară din liceu." },
  { kind: "Pagină", badge: "E", title: "Un an cu Bănuț", path: "experienta/", text: "Experiența ipotetică a unui elev: de la cheltuieli fără evidență la CV, job legal și economii." },
  { kind: "Pagină", badge: "B", title: "Bugetul proiectului", path: "buget/", text: "Sprijinul liceului, resurse, costuri de lansare și costuri lunare. Buget de 4.500 euro, aproximativ 22.500 lei." },
  { kind: "Pagină", badge: "R", title: "Cum măsurăm rezultatele", path: "objective/", text: "Trei factori de succes: implicarea elevilor, creșterea cunoștințelor și schimbarea obiceiurilor." },
  { kind: "Pagină", badge: "E", title: "Echipa noastră", path: "team/", text: "Navardis Financial: cinci elevi, rolurile lor și profesoara coordonatoare." },

  { kind: "Lipsa 1", badge: "1", color: "var(--highlight)", title: "Să ai un venit propriu", path: "problema/#lipsa-1", text: "Primul job, CV fără experiență, salariul brut și net, munca legală cu contract." },
  { kind: "Lipsa 2", badge: "2", color: "var(--highlight)", title: "Să știi cât valorează timpul tău", path: "problema/#lipsa-2", text: "Timpul este resursa liceenilor: ore de muncă, abilități utile și timpul pierdut pe telefon." },
  { kind: "Lipsa 3", badge: "3", color: "var(--highlight)", title: "Să cheltuiești mai puțin pe lucruri neimportante", path: "problema/#lipsa-3", text: "Cheltuieli mărunte, risipă, mâncare în oraș, haine și prețuri calculate în ore de muncă." },
  { kind: "Lipsa 4", badge: "4", color: "var(--highlight)", title: "Să fii pregătit pentru situații neprevăzute", path: "problema/#lipsa-4", text: "Urgențe, cheltuieli neprevăzute, economii și un fond de rezervă cât locuiești cu părinții." },
  { kind: "Lipsa 5", badge: "5", color: "var(--highlight)", title: "Să știi cum să îți protejezi veniturile", path: "problema/#lipsa-5", text: "Inflație, scumpiri, cont de economii cu dobândă, phishing, fraude online și siguranța cardului." },

  { kind: "Aplicație", badge: "B", color: "var(--mint)", title: "Bănuț", path: "#banut", text: "Aplicația gratuită pentru liceeni, cu lecții scurte, exerciții interactive, puncte XP și insigne." },
  { kind: "Capitol 1", badge: "1", color: "var(--mint)", title: "Venitul și CV-ul", path: "solutia/#capitol-1", text: "Primul CV fără experiență, interviul, munca legală și calculul salariului net din brut." },
  { kind: "Capitol 2", badge: "2", color: "var(--mint)", title: "Valoarea timpului și a banilor", path: "solutia/#capitol-2", text: "Tariful orar, prețul în ore de muncă și alegerile de cumpărare." },
  { kind: "Capitol 3", badge: "3", color: "var(--mint)", title: "Cum oprești risipa", path: "solutia/#capitol-3", text: "Nevoi și dorințe, micro-cheltuieli, regula bugetului 50/30/20 și așteptarea de 48 de ore." },
  { kind: "Capitol 4", badge: "4", color: "var(--mint)", title: "Fondul de urgență", path: "solutia/#capitol-4", text: "Fond de urgență: cum economisești 1.000–1.200 lei din alocație pentru urgențe și ocazii spontane." },
  { kind: "Capitol 5", badge: "5", color: "var(--mint)", title: "Inflația pe înțelesul tinerilor", path: "solutia/#capitol-5", text: "Inflație: de ce banii ținuți la saltea își pierd valoarea și cum ajută un cont de economii cu dobândă." },
  { kind: "Capitol 6", badge: "6", color: "var(--mint)", title: "Siguranța online", path: "solutia/#capitol-6", text: "Phishing, mesaje false, protejarea cardului, pariuri și promisiuni de câștig rapid." },
  { kind: "Atelier", badge: "CV", color: "var(--sky)", title: "Primul meu CV în 45 de minute", path: "solutia/#atelier-cv", text: "Atelierul Clubului de educație financiară: redactarea unui CV în PDF și simulări de buget." },

  { kind: "Experiența elevului", badge: "+", color: "var(--highlight)", title: "Pușculița și fondul de urgență", path: "experienta/#pusculita", text: "Fond de urgență din economii de 100 lei pe lună din septembrie până în iunie: 1.000 lei, plus un premiu opțional de 300 lei." },
  { kind: "Experiența elevului", badge: "!", color: "var(--sky)", title: "Cum recunoști phishing-ul", path: "experienta/#cronologie", text: "Elevul învață să verifice sursa mesajelor suspecte și să evite fraudele care cer datele cardului." },
  { kind: "Buget", badge: "€", color: "var(--pink)", title: "Costurile de lansare", path: "buget/#lansare", text: "Buget estimat: 4.500 euro, aproximativ 22.500 lei, pentru aplicația Bănuț și Clubul din liceu." },
  { kind: "Buget", badge: "↻", color: "var(--pink)", title: "Costuri lunare", path: "buget/#lunar", text: "Cheltuielile recurente ale aplicației și ale Clubului de educație financiară." },

  { kind: "Factorul 1", badge: "1", color: "var(--highlight)", title: "Implicarea elevilor", path: "objective/#factor-1", text: "Utilizatori activi în Bănuț, capitole finalizate, participare la Club și CV-uri în PDF." },
  { kind: "Factorul 2", badge: "2", color: "var(--highlight)", title: "Creșterea cunoștințelor reale", path: "objective/#factor-2", text: "Test practic înainte și după: salariul net, regula 50/30/20, fondul de urgență, inflația și phishing-ul." },
  { kind: "Factorul 3", badge: "3", color: "var(--highlight)", title: "Schimbarea obiceiurilor în viața reală", path: "objective/#factor-3", text: "CV pentru primul job, economisire constantă și siguranță bancară și digitală." }
];

// Shown as buttons while the search box is empty.
const SUGGESTED_WORDS = ["CV", "fond de urgență", "phishing", "buget", "inflație", "Bănuț"];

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
    createElement("p", "", "Încearcă un cuvânt mai simplu, de exemplu „CV” sau „buget”.")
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
      <input id="search-input" class="search-input" type="text" enterkeyhint="search" autocomplete="off" placeholder="CV, fond de urgență, phishing…">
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
