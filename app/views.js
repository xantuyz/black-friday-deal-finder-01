// DealHound page views: HTML strings for the deal list and the deal detail
// page. Every value from the data is escaped before it reaches the page, so
// no deal text can break the markup.

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function formatPrice(n) {
  return `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 })}`;
}

export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function moneySaved(d) {
  return d.was - d.price;
}

function verdictClass(verdict) {
  if (verdict === "NEW LOW") return "verdict-newlow";
  if (verdict === "STRONG") return "verdict-strong";
  return "verdict-routine";
}

export function dealCard(d) {
  return `<li class="deal-card">
  <div class="card-top">
    <span class="store-badge">${escapeHtml(d.store)}</span>
    <span class="off-badge">-${percentOff(d)}%</span>
  </div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escapeHtml(d.title)}</a></h3>
  <span class="category">${escapeHtml(d.category)}</span>
  <div class="price-row">
    <span class="sale">${formatPrice(d.price)}</span>
    <span class="was">${formatPrice(d.was)}</span>
    <span class="save">Save ${formatPrice(moneySaved(d))}</span>
  </div>
  <span class="verdict ${verdictClass(d.verdict)}">${escapeHtml(d.verdict)}</span>
  <p class="evidence">${escapeHtml(d.evidence)}</p>
  <p class="card-meta">Checked ${escapeHtml(d.checkedLabel)} &middot; ${escapeHtml(d.source)}</p>
  <a class="store-link" href="${escapeHtml(d.url)}" rel="noopener">See it at ${escapeHtml(d.store)} &nearr;</a>
</li>`;
}

export function dealRows(deals) {
  if (deals.length === 0) {
    return '<p class="empty">No deal matches those filters. Try clearing the search or picking another category.</p>';
  }
  return `<ul class="deal-grid">${deals.map(dealCard).join("")}</ul>`;
}

export function listPage(deals, meta, stats, controls) {
  const topPicks = [...deals]
    .filter((d) => d.verdict === "NEW LOW")
    .concat(deals.filter((d) => d.verdict === "STRONG").sort((a, b) => percentOff(b) - percentOff(a)))
    .slice(0, 6);
  return `<section class="hero">
  <h1>Real Black Friday deals, <em>checked by hand.</em></h1>
  <p>${escapeHtml(meta.note)}</p>
</section>
<section class="stats" aria-label="Board totals">
  <div class="stat"><b>${stats.count} deals</b><span>checked today</span></div>
  <div class="stat"><b>${stats.stores} stores</b><span>${escapeHtml(stats.storesLabel)}</span></div>
  <div class="stat"><b>${formatPrice(stats.totalSaved)}</b><span>total savings on this board</span></div>
  <div class="stat wide"><b>${escapeHtml(meta.checkedLabel)}</b><span>last price check</span></div>
</section>
${controls}
<section class="picks">
  <h2>Top picks — lowest prices first</h2>
  <p>Every NEW LOW on the board, then the biggest STRONG cuts.</p>
  ${dealRows(topPicks)}
</section>
<section class="all-deals">
  <h2>All deals</h2>
  <p>Use the search and filters above — the list below follows them live.</p>
  <div class="filtered-list">${dealRows(deals)}</div>
</section>`;
}

export function detailPage(d) {
  return `<a class="back-link" href="#/">&larr; All deals</a>
<article class="detail">
  <div class="card-top">
    <span class="store-badge">${escapeHtml(d.store)}</span>
    <span class="off-badge">-${percentOff(d)}%</span>
  </div>
  <h1>${escapeHtml(d.title)}</h1>
  <span class="category">${escapeHtml(d.category)}</span>
  <div class="price-row">
    <span class="sale">${formatPrice(d.price)}</span>
    <span class="was">${formatPrice(d.was)}</span>
    <span class="save">You save ${formatPrice(moneySaved(d))}</span>
  </div>
  <span class="verdict ${verdictClass(d.verdict)}">${escapeHtml(d.verdict)}</span>
  <table class="price-table">
    <tr><th>Sale price</th><td>${formatPrice(d.price)}</td></tr>
    <tr><th>Usual price</th><td>${formatPrice(d.was)}</td></tr>
    <tr><th>Discount</th><td>${percentOff(d)}% off</td></tr>
    <tr><th>You save</th><td>${formatPrice(moneySaved(d))}</td></tr>
  </table>
  <div class="why">
    <h2>Why this is a real deal</h2>
    <p>${escapeHtml(d.evidence)}</p>
  </div>
  <dl>
    <dt>Store</dt><dd>${escapeHtml(d.store)}</dd>
    <dt>Category</dt><dd>${escapeHtml(d.category)}</dd>
    <dt>Price checked</dt><dd>${escapeHtml(d.checkedLabel)}</dd>
    <dt>Read in</dt><dd>${escapeHtml(d.source)}</dd>
  </dl>
  <a class="store-link" href="${escapeHtml(d.url)}" rel="noopener">See it at ${escapeHtml(d.store)} &nearr;</a>
</article>`;
}

export function missingPage() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
