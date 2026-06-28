    /* ============================================================
   shared.js  –  Data + nav interactions used on every page
   Load BEFORE any page-specific JS
============================================================ */

/* ════ DOG DATA
   id, name, age, breed, home, ag (age group), en (energy), sz (size)
   img      – card thumbnail & search suggestion photo
   imgs[]   – profile page right-column photos (dog page only)
   about[], personality[], likes[], dislikes[], training[],
   idealHome[], medical[], applicationProcess
   – Only CHIP (id 1) has full profile text; others have abbreviated info.
     Copy CHIP's structure to add full profiles for other dogs.
════ */
const dogs = [
  {
    id: 1, name: 'CHIP', age: 2, breed: 'Border Collie',
    home: 'apartment', ag: 'puppy', en: 'medium', sz: 'medium',
    img: 'images/chip1.jpg',
    /* ── Edit these URLs to change profile photos for CHIP ── */
    imgs: [
      'images/chip1.jpg',
      'images/chip2.jpg',
      'images/chip3.jpg',
      'images/chip4.jpg'
    ],
    about: [
      "Chip is one of our youngest residents! He was surrendered on his second birthday due to relocation issues with his previous family. He's looking for a forever home with a family, young couple or single owner.",
      "If you think you're the right applicant, please contact us or begin the adoption application below."
    ],
    personality: [
      "Chip is a sweet, shy pup with the temperament of an old soul. He still has young puppy energy but loves his cuddly nap time. He'd love a friend who can tag along with him most of the day.",
      "Chip hasn't had much experience sharing the home with other dogs/pets, so he may have some difficulty adjusting to existing pets."
    ],
    likes: ['walking in the grass.','eating raspberries as a treat.','watching birds.','hanging out next to you.','his favourite monkey toy (included in his care package).','being pampered and cuddled.'],
    dislikes: ['extended time alone.','small spaces / caged carriers.','loud noises / lots of noise.','long car rides.'],
    training: ['Basic sit / stay / eat commands.','Potty trained (no issues outdoors).','Limited socialising with other dogs/animals.','Very easy to handle when grooming.'],
    idealHome: ['Outdoor access (regular walks/yard) required.','Lots of attention/people present.','Decent space for playtime.','Puppy proofing highly recommended!'],
    medical: ['Up to date on vaccinations and check ups.','Healthy medical history.','No history of previous injuries/concerns.'],
    applicationProcess: "Fill out our application form and one of our friendly staff will contact you. Don't hesitate to reach out — Chip is keen to hear from you!"
  },
  {
    id: 2, name: 'OSCAR', age: 2, breed: 'Yorkshire Terrier',
    home: 'house', ag: 'puppy', en: 'high', sz: 'small',
    img: 'images/oscar1.jpg',
    imgs: ['images/oscar1.jpg','images/oscar2.jpg','images/oscar3.jpg','images/oscar4.jpg'],
    about: [
      "Oscar is a lively little Yorkshire Terrier who came into our care after his previous owner could no longer manage his energetic needs. Despite his small size, he has a big personality and is looking for a loving home that can keep up with his curious nature.",
      "If you think you're the right applicant, please contact us or begin the adoption application below."
    ],
    personality: [
      "Bold, playful and fiercely loyal. Oscar loves people and responds well to positive reinforcement.",
      "Oscar may take a little time to adjust to other pets due to his energetic and sometimes dominant play style."
    ],
    likes: ['chasing small toys indoors.','sitting on laps and being carried.','short walks with lots of sniffing stops.','treats (especially soft ones).','being the centre of attention.'],
    dislikes: ['being alone for long periods.','cats.','rough handling.','very loud environments.'],
    training: ['Basic sit and recall commands.','Partially toilet trained (best with routine).','Learning leash manners.','Responds well to positive reinforcement.'],
    idealHome: ['Indoor-access home preferred.','No cats.','Someone home often or working hybrid.','Gentle but engaged handling style.','Secure environment (small dog safety).'],
    medical: ['Up to date on vaccinations and check-ups.','No known major health issues.','Small dog dental care recommended.'],
    applicationProcess: "Fill out our application form and one of our friendly staff will contact you. Oscar is ready to meet his forever family!"
  },
  {
    id: 3, name: 'CHILLI', age: 8, breed: 'Golden Retriever',
    home: 'house', ag: 'adult', en: 'medium', sz: 'large',
    img: 'images/chilli1.jpg',
    imgs: ['images/chilli1.jpg','images/chilli2.jpg','images/chilli3.jpg','images/chilli4.jpg'],
    about: [
      "Chilli is a gentle senior golden girl who has come into care after her previous owner moved into accommodation that didn’t allow pets. She is calm, loving, and looking for a peaceful forever home.",
      "If you think you're the right applicant, please contact us or begin the adoption application below."
    ],
    personality: [
      "Chilli is affectionate, steady, and deeply loyal. She enjoys calm environments and is happiest when she is close to her people. She is past her high-energy years and prefers relaxed routines and soft companionship.",
      "She generally gets along well with other calm dogs but prefers non-chaotic environments (no younger furry siblings!)."
    ],
    likes: ['slow morning walks.','lying in sunny spots.','getting her hair brushed.','quiet company.'],
    dislikes: ['thunderstorms.','loud, chaotic environments.','rough play.','steep hills.'],
    training: ['Knows basic and advanced commands.','Fully house trained.','Excellent on lead.','Calm and responsive.'],
    idealHome: ['Quiet or low-energy household.','Yard access preferred but not required.','Someone who appreciates senior dogs.','Predictable routine environment.'],
    medical: ['Hip scored — good for age.','All vaccinations current.','Health monitoring required.','Regular check-ups required.'],
    applicationProcess: "Fill out our application form and one of our friendly staff will contact you. Chilli is ready to enjoy her golden years in comfort."
  },
  {
    id: 4, name: 'BUSTER', age: 8, breed: 'Labrador',
    home: 'house', ag: 'adult', en: 'low', sz: 'large',
    img: 'images/buster1.jpg',
    imgs: ['images/buster1.jpg','images/buster2.jpg','images/buster3.jpg','images/buster4.jpg'],
    about: [
      "Buster is a classic Labrador with a big heart and an even bigger appetite for life. He came into care after his previous owner relocated overseas and couldn’t take him along.",
      "If you think you're the right applicant, please contact us or begin the adoption application below."
    ],
    personality: ["Buster is friendly, social, and easy-going. He enjoys interaction with people and other dogs, and thrives in active households. Despite his age, he still has bursts of playful energy."],
    likes: ['swimming or water play.','fetch games (may be a slow return).','food-based enrichment toys.','walks and outdoor time.','companionship.'],
    dislikes: ['being ignored for long periods.','lack of stimulation.','being cooped indoors all day.'],
    training: ['Fully house trained.','Strong basic obedience.','Good recall (needs consistency outdoors).','Very food motivated.'],
    idealHome: ['Active household or family.','Yard or regular outdoor access.','Someone who enjoys exercise routines.','Dog-friendly environment preferred.','Gets into food if left out.'],
    medical: ['Managed arthritis.','Vaccinations current.','Generally healthy for age.','Routine joint monitoring recommended.'],
    applicationProcess: "Fill out our application form and one of our friendly staff will contact you. Buster is ready for his next adventure."
  },
  {
    id: 5, name: 'LAYLA', age: 11, breed: 'Springer Spaniel',
    home: 'house', ag: 'adult', en: 'low', sz: 'medium',
    img: 'images/layla1.jpg',
    imgs: ['images/layla1.jpg','images/layla2.jpg','images/layla3.jpg','images/layla4.jpg'],
    about: [
      "Layla is a beautiful senior Springer Spaniel who was surrendered due to her previous owner downsizing to a no-pet residence. She is gentle, affectionate, and looking for a calm, loving retirement home.",
      "If you think you're the right applicant, please contact us or begin the adoption application below."
    ],
    personality: [
      "Layla is calm, affectionate, and people-focused. She enjoys companionship and prefers slow-paced environments. While she still enjoys short bursts of curiosity outdoors, she is mostly a relaxed and easy companion.",
      "She can be a little unsure around very energetic dogs but is otherwise friendly and polite."
    ],
    likes: ['slow walks and sniffing.','soft bedding and resting spots.','gentle attention and pats.','being near her humans.','quiet environments.'],
    dislikes: ['loud or chaotic dogs.','fast or rough play.','being left alone for long stretches.'],
    training: ['Fully house trained.','Knows basic commands.','Good on lead.','Calm and responsive to voice cues.'],
    idealHome: ['Quiet, low-energy household (No young children or high energy dogs).','Someone home most of the time.','Comfortable indoor resting spaces.'],
    medical: ['Minor heart murmur — monitored.','Senior dog joint care recommended.','Slight stiffness in colder weather.','Up to date on vaccinations.'],
    applicationProcess: "Fill out our application form and one of our friendly staff will contact you. Layla is ready for a peaceful forever home."
  },
  {
    id: 6, name: 'BELLY', age: 6, breed: 'Border Collie',
    home: 'house', ag: 'adult', en: 'high', sz: 'medium',
    img: 'images/belly1.jpg',
    imgs: ['images/belly1.jpg','images/belly2.jpg','images/belly3.jpg','images/belly4.jpg'],
    about: [
      "Belly is an intelligent Border Collie who came into care after her previous owner could no longer meet her exercise needs. She is highly capable and thrives in active, structured environments.",
      "If you think you're the right applicant, please contact us or begin the adoption application below."
    ],
    personality: [
      "Belly is smart, alert, and energetic. She loves learning and responds quickly to training. She can become restless without stimulation, so she needs an engaged and active home.",
      "She may try to herd other pets or people due to her breed instincts."
    ],
    likes: ['training games and learning tricks.','running and agility-style play.','problem-solving toys.','outdoor activity.','structure and routine.'],
    dislikes: ['boredom or inactivity.','being left alone too long.','unpredictable environments.'],
    training: ['Highly trained in basic commands.','Excellent recall in controlled environments.','Very quick learner.','Leash trained but strong when excited.'],
    idealHome: ['Space for regular exercise.','Active owner or family.','Mental stimulation required daily.','Experience with working breeds preferred.'],
    medical: ['Healthy and active.','No known medical issues.','Regular exercise essential for wellbeing.','Vaccinations current.'],
    applicationProcess: "Fill out our application form and one of our friendly staff will contact you. Belly is ready for her next challenge."
  },
  {
    id: 7, name: 'LUNA', age: 3, breed: 'Beagle',
    home: 'house', ag: 'adult', en: 'high', sz: 'small',
    img: 'images/luna1.jpg',
    imgs: ['images/luna1.jpg','images/luna2.jpg','images/luna3.jpg','images/luna4.jpg'],
    about: [
      "Luna is a cheerful Beagle who came into care after her previous family could no longer manage her strong scent-drive and curiosity outdoors. She is friendly, social, and always eager to explore.",
      "If you think you're the right applicant, please contact us or begin the adoption application below."
    ],
    personality: [
      "Playful, stubborn and absolutely adorable.",
      "She may need supervision outdoors due to her strong tracking instincts."
    ],
    likes: ['sniffing and exploring outdoors.','food puzzles and treats.','walks and adventure time.','being around people.','soft blankets and naps.'],
    dislikes: ['being confined for long periods.','boredom or inactivity.','being ignored when she wants attention.'],
    training: ['Basic obedience training.','Recall needs reinforcement outdoors.','House trained with routine.','Food-motivated learner.'],
    idealHome: ['Secure fenced yard essential.','Active household.','Patient training approach.','Someone who enjoys outdoor walks.'],
    medical: ['Healthy overall.','Regular weight monitoring recommended.','Up to date vaccinations.'],
    applicationProcess: "Fill out our application form and one of our friendly staff will contact you. Luna is popular and ready to explore her forever home."
  },
  {
    id: 8, name: 'MAX', age: 5, breed: 'German Shepherd',
    home: 'house', ag: 'adult', en: 'high', sz: 'large',
    img: 'images/max1.jpg',
    imgs: ['images/max1.jpg','images/max2.jpg','images/max3.jpg','images/max4.jpg'],
    about: [
      "Max is a strong, intelligent German Shepherd who came into care after changes in his owner’s living situation. He is loyal, protective, and thrives in structured environments.",
      "If you think you're the right applicant, please contact us or begin the adoption application below."
    ],
    personality: [
      "Max is confident, loyal, and highly intelligent. He bonds strongly with his handler and prefers structure and routine. He can be reserved with strangers at first but warms up with time.",
      "He needs an experienced owner who understands large working breeds."
    ],
    likes: ['structured training sessions.','long walks and exercise.','having a job or purpose.','close companionship.','interactive toys.','PLAYING FETCH!!!'],
    dislikes: ['unpredictable environments.','lack of structure.','being left idle for too long.'],
    training: ['Advanced obedience — 20+ commands.','Excellent recall with handler.','Leash trained with some reactivity management needed.','Highly trainable with consistency.'],
    idealHome: ['Experienced owner required.','Structured routine environment.','Secure yard preferred.','Active lifestyle required.'],
    medical: ['Healthy and strong.','Joint monitoring recommended as he ages.','Up to date on vaccinations.'],
    applicationProcess: "Fill out our application form and one of our friendly staff will contact you. Max is ready for a committed and experienced home.Include your dog ownership experience in your application."
  },
  {
    id: 9, name: 'DAISY', age: 1, breed: 'Cavoodle',
    home: 'apartment', ag: 'puppy', en: 'medium', sz: 'small',
    img: 'images/daisy1.jpg',
    imgs: ['images/daisy1.jpg','images/daisy2.jpg','images/daisy3.jpg','images/daisy4.jpg'],
    about: [
      "Daisy is a young Cavoodle who came into care after being surrendered due to unexpected changes in her previous home. She is affectionate, playful, and still very much in her puppy stage.",
      "If you think you're the right applicant, please contact us or begin the adoption application below."
    ],
    personality: [
      "Daisy is sweet, social, and full of playful energy. She loves attention and thrives on companionship. She is still learning boundaries and basic manners, so she needs a patient and consistent home.",
      "She enjoys being around people and adapts well to most environments."
    ],
    likes: ['cuddles and lap time.','toys and playful games.','short walks.','treats and training rewards.','being included in daily life.'],
    dislikes: ['being left alone too long.','harsh correction.','lack of attention.'],
    training: ['Basic puppy training started.','Learning toilet training routines.','Responds well to positive reinforcement.','Needs continued socialisation.'],
    idealHome: ['Apartment friendly.','Patient and consistent owner.','Time for training and bonding.','Indoor companionship preferred.'],
    medical: ['Up to date on vaccinations.','Desexed.','No known health issues.','Routine puppy care recommended.'],
    applicationProcess: "Fill out our application form and one of our friendly staff will contact you. Daisy is ready to grow with her forever family. She is popular so be quick!"
  }
];

/* ════ LOCATION DATA ════ */
const locs = [
  { c: 'NSW', n: '100+' }, { c: 'VIC', n: '58' }, { c: 'QLD', n: '30' },
  { c: 'WA',  n: '12'   }, { c: 'SA',  n: '20' }, { c: 'TAS', n: '5'  },
  { c: 'ACT', n: '23'   }, { c: 'NT',  n: '13' }
];

/* ════ SHARED STATE ════ */
let selLocs = new Set();

/* ════ LOCATION DROPDOWN ════ */
function renderLoc() {
  const dd = document.getElementById('loc-drop');
  if (!dd) return;
  dd.innerHTML = locs.map(l => `
    <div class="lopt ${selLocs.has(l.c) ? 'sel' : ''}"
      onclick="togLocItem('${l.c}', event)">
      <div class="lr"></div>
      <span>${l.c}</span>
      <span class="lct">${l.n}</span>
    </div>`).join('');
}

function togLoc(e) {
  e.stopPropagation();
  const dd  = document.getElementById('loc-drop');
  const btn = document.getElementById('lb');
  const isOpen = dd.classList.contains('open');
  closeAllDropdowns();
  if (!isOpen) {
    renderLoc();
    dd.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }
}

function togLocItem(code, e) {
  e.stopPropagation();
  selLocs.has(code) ? selLocs.delete(code) : selLocs.add(code);
  document.getElementById('lb').style.filter = selLocs.size ? 'brightness(.85)' : '';
  renderLoc();
}

/* ════ PROFILE DROPDOWN ════ */
function togProf(e) {
  e.stopPropagation();
  const dd  = document.getElementById('pdrop');
  const btn = document.getElementById('pb');
  const isOpen = dd.classList.contains('open');
  closeAllDropdowns();
  if (!isOpen) {
    dd.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }
}

/* ════ CLOSE ALL ════ */
function closeAllDropdowns() {
  document.querySelectorAll('.ldrop, .sugg, .pdrop, .dsel-drop').forEach(el => el.classList.remove('open'));
  const lb = document.getElementById('lb');
  const pb = document.getElementById('pb');
  const dsb = document.getElementById('dsel-btn');
  if (lb)  lb.setAttribute('aria-expanded', 'false');
  if (pb)  pb.setAttribute('aria-expanded', 'false');
  if (dsb) { dsb.classList.remove('open'); dsb.setAttribute('aria-expanded', 'false'); }
}

/* Close when clicking outside */
document.addEventListener('click', function (e) {
  if (!e.target.closest('.lw')       &&
      !e.target.closest('.sw')       &&
      !e.target.closest('.pw')       &&
      !e.target.closest('.dsel-wrap')) {
    closeAllDropdowns();
  }
});

/* ════ SHARED SEARCH SUGGESTIONS ════
   Call setupSearch() from each page's JS after DOM is ready
════ */
function setupSearch(favs) {
  const input = document.getElementById('si');
  if (!input) return;
  input.addEventListener('input', function () {
    const q  = this.value.trim().toLowerCase();
    const el = document.getElementById('sugg');
    if (!q) { el.classList.remove('open'); return; }
    const m = dogs.filter(d =>
      d.name.toLowerCase().includes(q) || d.breed.toLowerCase().includes(q)
    ).slice(0, 6);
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
        ${favs ? `<button class="sfav ${favs.has(d.id)?'on':''}" aria-label="Save ${d.name}"
          onclick="event.stopPropagation(); if(typeof togFav==='function') togFav(${d.id},this)">
          <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        </button>` : ''}
      </div>`).join('');
    el.classList.add('open');
  });
}