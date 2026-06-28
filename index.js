/* ============================================================
   index.js  –  Home page logic
   Requires shared.js loaded first (dogs[], locs[], selLocs, nav fns)
============================================================ */

/* ════ FILTER CONFIG ════ */
const fcfg = [
  { k: 'sz',   lbl: 'SIZE',      opts: ['tiny','small','medium','large'] },
  { k: 'ag',   lbl: 'AGE',       opts: ['puppy','adult','senior'] },
  { k: 'home', lbl: 'HOME TYPE', opts: ['apartment','house'] },
  { k: 'en',   lbl: 'ENERGY',    opts: ['low','medium','high'] }
];

let AF     = {};          // active filters  { key: Set<string> }
let favs   = new Set();   // saved dog ids
let openF  = null;        // which filter panel is open

/* ════ SIDEBAR ════ */
function rendSB() {
  document.getElementById('sfil').innerHTML = fcfg.map(f => {
    const v   = AF[f.k];
    const has = v && v.size > 0;
    const isO = openF === f.k;
    const sub = has ? [...v].map(x => x.toUpperCase()).join(', ') : 'SELECT';
    return `<div class="fg">
      <button class="fh" onclick="togF('${f.k}')" aria-expanded="${isO}">
        <span class="fc ${has ? 'on' : ''}"></span>
        <span>${f.lbl}</span>
        <span class="fa" style="transform:${isO ? 'rotate(180deg)' : ''}">
          <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
        </span>
      </button>
      <p class="fsl" title="${sub}">${sub.length > 24 ? sub.slice(0,22) + '…' : sub}</p>
      <div class="fo ${isO ? 'open' : ''}" role="group" aria-multiselectable="true">
        ${f.opts.map(o => {
          const ck = has && v.has(o);
          return `<div class="fi ${ck ? 'on' : ''}" role="checkbox" aria-checked="${ck}" tabindex="0"
            onclick="togV('${f.k}','${o}')"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();togV('${f.k}','${o}')}">
            <div class="ck"></div><span class="fl">${o.toUpperCase()}</span>
          </div>`;
        }).join('')}
        ${has ? `<button class="cab" onclick="clearF('${f.k}')">CLEAR ALL</button>` : ''}
      </div>
    </div>`;
  }).join('');

  // After grid renders, adjust filter sidebar content to align with first card
  alignFilterToGrid();
}

// Align the sidebar's inner content (`#sfil`) so its top text lines up
// with the top of the first dog card. Only adjusts vertical spacing.
function alignFilterToGrid() {
  const firstCard = document.querySelector('.dg .dc');
  const sfil = document.getElementById('sfil');
  const aside = document.querySelector('aside');
  if (!firstCard || !sfil || !aside) return;
  // Reset any previous adjustment
  sfil.style.marginTop = '';

  const cardRect  = firstCard.getBoundingClientRect();
  const asideRect = aside.getBoundingClientRect();
  const sfilRect  = sfil.getBoundingClientRect();

  // Compute how much we need to move the sfil content down so its top
  // aligns with the card top, but keep it inside the aside box.
  const desiredTop = cardRect.top;
  const currentTop = sfilRect.top;
  const shift = Math.round(desiredTop - currentTop);

  // Only apply positive shifts and limit to avoid overflow
  if (shift > 0) {
    // Ensure we don't push the content beyond the aside height
    const maxShift = Math.max(0, asideRect.height - sfilRect.height - 8);
    sfil.style.marginTop = Math.min(shift, maxShift) + 'px';
  }
}

function togF(k) { openF = openF === k ? null : k; rendSB(); }

function togV(k, v) {
  if (!AF[k]) AF[k] = new Set();
  AF[k].has(v) ? AF[k].delete(v) : AF[k].add(v);
  if (!AF[k].size) delete AF[k];
  rendSB(); rendPills(); applyF();
}

function clearF(k) { delete AF[k]; rendSB(); rendPills(); applyF(); }

function clearV(k, v) {
  if (!AF[k]) return;
  AF[k].delete(v);
  if (!AF[k].size) delete AF[k];
  rendSB(); rendPills(); applyF();
}

function rendPills() {
  const h = [];
  Object.entries(AF).forEach(([k, vs]) => {
    const c = fcfg.find(f => f.k === k);
    vs.forEach(v => h.push(
      `<span class="ap">${c.lbl}: ${v.toUpperCase()} <button onclick="clearV('${k}','${v}')">✕</button></span>`
    ));
  });
  document.getElementById('apills').innerHTML = h.join('');
}

/* ════ FILTERS + GRID ════ */
function applyF() {
  const q = document.getElementById('si').value.toLowerCase();
  const r = dogs.filter(d => {
    const fm = Object.entries(AF).every(([k, vs]) => vs.has(d[k]));
    const sm = !q || d.name.toLowerCase().includes(q) || d.breed.toLowerCase().includes(q);
    return fm && sm;
  });
  rendGrid(r);
}

function rendGrid(list) {
  const g = document.getElementById('dg');
  document.getElementById('gc').textContent =
    list.length + ' dog' + (list.length !== 1 ? 's' : '') + ' available';
  if (!list.length) {
    g.innerHTML = '<p class="nr">No dogs match your filters.</p>';
    return;
  }
  g.innerHTML = list.map(d => `
    <article class="dc" tabindex="0" role="link" aria-label="${d.name}, ${d.breed}"
      onclick="window.location.href='dog.html?id=${d.id}'"
      onkeydown="if(event.key==='Enter') window.location.href='dog.html?id=${d.id}'">
      <img src="${d.img}" alt="${d.name} the ${d.breed}" loading="lazy">
      <div class="ct">
        <p class="cn">${d.name} <span class="ca">${d.age}</span></p>
      </div>
      <div class="cb">
        <span class="tag">${d.home.toUpperCase()}</span>
        <span class="tag">${d.ag.toUpperCase()}</span>
        <span class="tag">${d.en.toUpperCase()} ENERGY</span>
        <button class="fb ${favs.has(d.id) ? 'on' : ''}"
          aria-label="${favs.has(d.id) ? 'Unsave' : 'Save'} ${d.name}"
          onclick="event.stopPropagation(); togFav(${d.id}, this)">
          <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        </button>
      </div>
    </article>`).join('');
}

function togFav(id, btn) {
  favs.has(id) ? (favs.delete(id), btn.classList.remove('on'))
               : (favs.add(id),    btn.classList.add('on'));
}

/* ════ SEARCH (filter grid as you type) ════ */
document.getElementById('si').addEventListener('input', function () {
  const q  = this.value.trim().toLowerCase();
  const el = document.getElementById('sugg');
  if (!q) { el.classList.remove('open'); applyF(); return; }
  /* show suggestions */
  const m = dogs.filter(d =>
    d.name.toLowerCase().includes(q) || d.breed.toLowerCase().includes(q)
  ).slice(0, 6);
  if (!m.length) { el.classList.remove('open'); applyF(); return; }
  el.innerHTML = m.map(d => `
    <div class="si-item" role="option" tabindex="0"
      onclick="window.location.href='dog.html?id=${d.id}'"
      onkeydown="if(event.key==='Enter') window.location.href='dog.html?id=${d.id}'">
      <div class="sav"><img src="${d.img}" alt="${d.name}" loading="lazy"></div>
      <div class="sinf">
        <p class="snm">${d.name} <span>${d.age} · ${d.breed}</span></p>
        <div class="stags">
          <span class="stag">${d.home.toUpperCase()}</span>
          <span class="stag">${d.en.toUpperCase()} ENERGY</span>
        </div>
      </div>
      <button class="sfav ${favs.has(d.id) ? 'on' : ''}" aria-label="Save ${d.name}"
        onclick="event.stopPropagation(); togFav(${d.id}, this)">
        <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
      </button>
    </div>`).join('');
  el.classList.add('open');
  applyF();
});

/* ════ INIT ════ */
rendSB();
rendGrid(dogs);
renderLoc();
window.addEventListener('resize', () => {
  // re-align on resize
  alignFilterToGrid();
});