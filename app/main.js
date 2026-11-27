// DealHound app controller: hash routing, live search, category chips, store
// and discount filters, and sorting. All state lives in one object; every
// change re-renders the filtered list in place, so the page never reloads.
//
//   #/            the deal board, with search and filters
//   #/deal/<id>   one deal, with its price table and verdict
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { DEALS, META } from "./data.js";
import { dealRows, detailPage, listPage, missingPage, percentOff, moneySaved, formatPrice } from "./views.js";

const app = document.getElementById("app");

const VERDICT_RANK = { "NEW LOW": 0, STRONG: 1, ROUTINE: 2 };

const state = {
  query: "",
  category: "All",
  store: "All",
  minOff: 0,
  sort: "discount",
};

const CATEGORIES = ["All", ...new Set(DEALS.map((d) => d.category))];
const STORES = ["All", ...new Set(DEALS.map((d) => d.store))];

function boardStats() {
  return {
    count: DEALS.length,
    stores: STORES.length - 1,
    storesLabel: STORES.slice(1).join(" · "),
    totalSaved: DEALS.reduce((sum, d) => sum + moneySaved(d), 0),
  };
}

function applyFilters() {
  const q = state.query.trim().toLowerCase();
  let shown = DEALS.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (percentOff(d) < state.minOff) return false;
    if (q !== "" && `${d.title} ${d.store} ${d.category}`.toLowerCase().indexOf(q) === -1) return false;
    return true;
  });
  if (state.sort === "discount") shown.sort((a, b) => percentOff(b) - percentOff(a));
  if (state.sort === "saving") shown.sort((a, b) => moneySaved(b) - moneySaved(a));
  if (state.sort === "price") shown.sort((a, b) => a.price - b.price);
  if (state.sort === "verdict") {
    shown.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || percentOff(b) - percentOff(a));
  }
  return shown;
}

function controlsHtml() {
  const chips = CATEGORIES.map(
    (c) =>
      `<button type="button" class="chip" data-category="${c}" aria-pressed="${state.category === c}">${c}</button>`,
  ).join("");
  const storeOptions = STORES.map(
    (s) => `<option value="${s}"${state.store === s ? " selected" : ""}>${s === "All" ? "All stores" : s}</option>`,
  ).join("");
  return `<section class="filters" aria-label="Search and filters">
  <div class="search-row">
    <label for="search">Search deals</label>
    <input id="search" type="search" placeholder="Try &quot;headphones&quot;, &quot;LEGO&quot; or &quot;TV&quot;&hellip;" value="${state.query.replace(/"/g, "&quot;")}">
  </div>
  <div class="chips" role="group" aria-label="Category">${chips}</div>
  <div class="filter-row">
    <div>
      <label for="store">Store</label>
      <select id="store">${storeOptions}</select>
    </div>
    <div>
      <label for="minoff">Minimum discount</label>
      <select id="minoff">
        <option value="0"${state.minOff === 0 ? " selected" : ""}>Any discount</option>
        <option value="20"${state.minOff === 20 ? " selected" : ""}>20% off or more</option>
        <option value="30"${state.minOff === 30 ? " selected" : ""}>30% off or more</option>
        <option value="40"${state.minOff === 40 ? " selected" : ""}>40% off or more</option>
        <option value="50"${state.minOff === 50 ? " selected" : ""}>50% off or more</option>
      </select>
    </div>
    <div>
      <label for="sort">Sort by</label>
      <select id="sort">
        <option value="discount"${state.sort === "discount" ? " selected" : ""}>Biggest discount</option>
        <option value="saving"${state.sort === "saving" ? " selected" : ""}>Biggest saving</option>
        <option value="price"${state.sort === "price" ? " selected" : ""}>Lowest price</option>
        <option value="verdict"${state.sort === "verdict" ? " selected" : ""}>Best verdict</option>
      </select>
    </div>
  </div>
  <p class="result-count" id="result-count"></p>
</section>`;
}

function refreshFilteredList() {
  const shown = applyFilters();
  const list = app.querySelector(".filtered-list");
  if (list) list.innerHTML = dealRows(shown);
  const count = app.querySelector("#result-count");
  if (count) count.innerHTML = `Showing <b>${shown.length}</b> of ${DEALS.length} deals`;
  // While the shopper is searching or filtering, the unfiltered Top Picks
  // would show deals outside the filter, so hide them until filters clear.
  const picks = app.querySelector(".picks");
  if (picks) {
    const filtering =
      state.query.trim() !== "" || state.category !== "All" || state.store !== "All" || state.minOff !== 0;
    picks.style.display = filtering ? "none" : "";
  }
}

function renderBoard() {
  document.title = "DealHound — Real Black Friday Deals 2026";
  app.innerHTML = listPage(DEALS, META, boardStats(), controlsHtml());
  const search = app.querySelector("#search");
  search.addEventListener("input", () => {
    state.query = search.value;
    refreshFilteredList();
  });
  app.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.category;
      app.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      refreshFilteredList();
    });
  });
  app.querySelector("#store").addEventListener("change", (event) => {
    state.store = event.target.value;
    refreshFilteredList();
  });
  app.querySelector("#minoff").addEventListener("change", (event) => {
    state.minOff = Number(event.target.value);
    refreshFilteredList();
  });
  app.querySelector("#sort").addEventListener("change", (event) => {
    state.sort = event.target.value;
    refreshFilteredList();
  });
  refreshFilteredList();
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = DEALS.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Deal not found"} | DealHound`;
    app.innerHTML = found ? detailPage(found) : missingPage();
  } else {
    renderBoard();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
