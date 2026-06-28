/* ============================================================
   adoption.js  –  Adoption form logic
   Requires shared.js loaded first (dogs[], locs[], nav fns)
============================================================ */

/* ════ STATE ════ */
let selDog = null;

/* Required field IDs: [inputId, wrapId, starId] */
const REQUIRED = [
  ['fname',  'w-fname',  's-fname'],
  ['lname',  'w-lname',  's-lname'],
  ['street', 'w-street', 's-street'],
  ['state',  'w-state',  's-state'],
  ['post',   'w-post',   's-post'],
  ['email',  'w-email',  's-email'],
  ['phone',  'w-phone',  's-phone'],
  ['home',   'w-home',   's-home'],
  ['why',    'w-why',    's-why'],
];

/* ════ PRE-SELECT DOG FROM URL (via "Apply Now" on dog page) ════ */
const preselect = new URLSearchParams(window.location.search).get('dog');
if (preselect) {
  const match = dogs.find(d => d.name.toLowerCase() === decodeURIComponent(preselect).toLowerCase());
  if (match) { selDog = match; updateDSel(); }
}

/* ════ DOG SELECT DROPDOWN ════ */
function renderDSel() {
  document.getElementById('dsel-drop').innerHTML = dogs.map(d => `
    <div class="dopt ${selDog && selDog.id === d.id ? 'on' : ''}" role="option"
      onclick="pickDog(${d.id}, event)">
      <div class="dopt-radio"></div>
      <span>${d.name}</span>
      <span style="font-size:11px;opacity:.65;margin-left:4px">${d.breed}</span>
    </div>`).join('');
}

function updateDSel() {
  const lbl  = document.getElementById('dsel-lbl');
  const btn  = document.getElementById('dsel-btn');
  const star = document.getElementById('dsel-star');
  if (selDog) {
    lbl.textContent = selDog.name + ' (' + selDog.breed + ')';
    btn.classList.add('filled');
    btn.classList.remove('err');
    star.classList.add('gone');
  } else {
    lbl.textContent = "AVAILABLE DOG'S NAME ...";
    btn.classList.remove('filled');
    star.classList.remove('gone');
  }
}

function togDSel(e) {
  e.stopPropagation();
  const dd  = document.getElementById('dsel-drop');
  const btn = document.getElementById('dsel-btn');
  const isOpen = dd.classList.contains('open');
  closeAllDropdowns();
  if (!isOpen) {
    renderDSel();
    dd.classList.add('open');
    btn.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }
}

function pickDog(id, e) {
  e.stopPropagation();
  selDog = dogs.find(d => d.id === id);
  updateDSel();
  closeAllDropdowns();
  checkReady();
}

/* ════ INPUT WATCHERS — clear error + hide star live ════ */
function watchInp(inputId, wrapId, starId) {
  const el = document.getElementById(inputId);
  if (!el) return;
  el.addEventListener('input', function () {
    const wrap = document.getElementById(wrapId);
    const star = document.getElementById(starId);
    if (this.value.trim()) {
      if (wrap) { wrap.classList.remove('err'); wrap.classList.add('done'); }
      if (star) star.classList.add('gone');
    } else {
      if (wrap) wrap.classList.remove('done');
      if (star) star.classList.remove('gone');
    }
    checkReady();
  });
}

/* Select change handler */
function onASel(sel, wrapId, starId) {
  sel.classList.add('filled');
  const wrap = document.getElementById(wrapId);
  const star = document.getElementById(starId);
  if (sel.value) {
    if (wrap) { wrap.classList.remove('err'); wrap.classList.add('done'); }
    if (star) star.classList.add('gone');
  }
  checkReady();
}

/* Textarea input handler */
function onATA(ta, wrapId, starId) {
  const wrap = document.getElementById(wrapId);
  const star = document.getElementById(starId);
  if (ta.value.trim()) {
    if (wrap) { wrap.classList.remove('err'); wrap.classList.add('done'); }
    if (star) star.classList.add('gone');
  } else {
    if (wrap) wrap.classList.remove('done');
    if (star) star.classList.remove('gone');
  }
  checkReady();
}

/* Wire text input watchers */
[['fname','w-fname','s-fname'],['lname','w-lname','s-lname'],
 ['street','w-street','s-street'],['post','w-post','s-post'],
 ['email','w-email','s-email'],['phone','w-phone','s-phone']]
.forEach(([i,w,s]) => watchInp(i,w,s));

/* ════ RE-ENABLE BUTTON when all errors are fixed ════ */
function checkReady() {
  const btn = document.getElementById('sub-btn');
  if (!btn.disabled) return;   /* only act if button was disabled by failed submit */
  const dogOk = !!selDog;
  const fieldsOk = REQUIRED.every(([fid]) => {
    const el = document.getElementById(fid);
    return el && el.value.trim();
  });
  if (dogOk && fieldsOk) {
    btn.disabled = false;
    btn.classList.remove('disabled');
    hideBanners();
  }
}

/* ════ FORM SUBMIT ════ */
document.getElementById('aform').addEventListener('submit', function (e) {
  e.preventDefault();
  hideBanners();

  let valid = true;

  /* Dog selection */
  if (!selDog) {
    document.getElementById('dsel-btn').classList.add('err');
    valid = false;
  }

  /* Required fields */
  REQUIRED.forEach(([fid, wid, sid]) => {
    const el   = document.getElementById(fid);
    const wrap = document.getElementById(wid);
    const star = document.getElementById(sid);
    const empty = !el || !el.value.trim();
    if (empty) {
      if (wrap) wrap.classList.add('err');
      if (star) star.classList.remove('gone');
      valid = false;
    } else {
      if (wrap) { wrap.classList.remove('err'); wrap.classList.add('done'); }
      if (star) star.classList.add('gone');
    }
  });

  if (!valid) {
    /* Show error banner, disable button */
    document.getElementById('banner-err').classList.add('show');
    const btn = document.getElementById('sub-btn');
    btn.disabled = true;
    btn.classList.add('disabled');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  /* ── SUCCESS ── */
  document.getElementById('banner-ok').classList.add('show');
  /* Hide button, slide in success message */
  document.getElementById('sub-btn').style.display = 'none';
  const slide = document.getElementById('success-slide');
  slide.offsetHeight; /* force reflow so transition fires */
  slide.classList.add('show');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function hideBanners() {
  document.getElementById('banner-ok').classList.remove('show');
  document.getElementById('banner-err').classList.remove('show');
}

/* ════ SEARCH SUGGESTIONS ════ */
document.getElementById('si').addEventListener('input', function () {
  const q  = this.value.trim().toLowerCase();
  const el = document.getElementById('sugg');
  if (!q) { el.classList.remove('open'); return; }
  const m = dogs.filter(d =>
    d.name.toLowerCase().includes(q) || d.breed.toLowerCase().includes(q)
  ).slice(0, 5);
  if (!m.length) { el.classList.remove('open'); return; }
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
    </div>`).join('');
  el.classList.add('open');
});

/* ════ INIT ════ */
renderLoc();