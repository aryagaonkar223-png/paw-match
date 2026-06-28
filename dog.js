/* ============================================================
   dog.js  –  Dog profile page logic
   Requires shared.js loaded first (dogs[], locs[], nav fns)
============================================================ */

/* ════ LOAD DOG FROM URL ════ */
const id  = parseInt(new URLSearchParams(window.location.search).get('id')) || 1;
const dog = dogs.find(d => d.id === id) || dogs[0];

document.title = 'Paw Match – ' + dog.name;

/* Helpers */
function ul(items) { return '<ul>' + items.map(i => '<li>' + i + '</li>').join('') + '</ul>'; }
function pa(items) { return items.map(p => '<p>' + p + '</p>').join(''); }

/* ════ RENDER PROFILE ════ */
document.getElementById('pc').innerHTML = `
  <div class="left-col">
    <!-- INFO CARD -->
    <section class="ip" aria-label="${dog.name} information">
      <h1 class="dt">${dog.name} <span class="da">${dog.age}</span></h1>
      <p class="db">${dog.breed}</p>
      <section class="is"><h2>About</h2>${pa(dog.about)}</section>
      <section class="is"><h2>Personality</h2>${pa(dog.personality)}</section>
      <section class="is"><h2>Likes...</h2>${ul(dog.likes)}</section>
      <section class="is"><h2>Dislikes...</h2>${ul(dog.dislikes)}</section>
      <section class="is"><h2>Training</h2>${ul(dog.training)}</section>
      <section class="is"><h2>Ideal Home</h2>${ul(dog.idealHome)}</section>
      <section class="is"><h2>Medical</h2>${ul(dog.medical)}</section>
      <section class="is"><h2>Application Process</h2><p>${dog.applicationProcess}</p></section>
      <button class="apb"
        onclick="window.location.href='adoption.html?dog=${encodeURIComponent(dog.name)}'">
        APPLY NOW
      </button>
    </section>

    <!-- ENQUIRE CARD -->
    <section class="eq" aria-labelledby="eq-h">
      <h2 id="eq-h">Enquire</h2>
      <form onsubmit="doEnq(event)" novalidate>
        <div class="ef">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
          <input type="tel" placeholder="PHONE ..." aria-label="Phone number">
        </div>
        <div class="ef">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
          <input type="email" placeholder="EMAIL ..." aria-label="Email address">
        </div>
        <div class="ef ta">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
          <textarea placeholder="NOTES / QUESTIONS ..." aria-label="Notes or questions"></textarea>
        </div>
        <button type="submit" class="esub">ENQUIRE</button>
      </form>
    </section>
  </div>

  <!-- PHOTOS (right column) -->
  <!-- Edit img URLs in shared.js under each dog's imgs[] array -->
  <aside class="pp" aria-label="${dog.name}'s photos">
    ${dog.imgs.map((src, i) => `
      <figure>
        <img src="${src}" alt="${dog.name} photo ${i + 1}" loading="${i === 0 ? 'eager' : 'lazy'}">
      </figure>`).join('')}
  </aside>`;

/* ════ ENQUIRE SUBMIT ════ */
function doEnq(e) {
  e.preventDefault();
  const t = document.getElementById('toast');
  t.textContent = "Thanks for your enquiry! We'll be in touch soon 🐾";
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
  e.target.reset();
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