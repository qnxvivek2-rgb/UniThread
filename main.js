(function () {
  // Mobile menu
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); });
    });
  }


  // Category dropdowns in the menu
  document.querySelectorAll('.dd').forEach(function (dd) {
    var btn = dd.querySelector('.dd-btn');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !dd.classList.contains('open');
      document.querySelectorAll('.dd.open').forEach(function (o) { o.classList.remove('open'); o.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); });
      if (open) { dd.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.dd')) document.querySelectorAll('.dd.open').forEach(function (o) { o.classList.remove('open'); o.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('.dd.open').forEach(function (o) { o.classList.remove('open'); o.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); });
  });


  // Item photo pop-up (Schools > Boys Wear items)
  var modal = document.getElementById('item-modal');
  if (modal && modal.showModal) {
    var mImg = document.getElementById('im-img'), mMedia = modal.querySelector('.im-media');
    var mTitle = document.getElementById('im-title'), mGroup = document.getElementById('im-group');
    var mWa = document.getElementById('im-wa'), mThumbs = document.getElementById('im-thumbs');
    var switcher = document.createElement('div'); switcher.className = 'im-switch';
    modal.querySelector('.im-body').insertBefore(switcher, modal.querySelector('.im-note').nextSibling);
    function openItem(btn) {
      var name = btn.getAttribute('data-item');
      var imgs = (btn.getAttribute('data-imgs') || '').split(',').filter(Boolean);
      mTitle.textContent = name;
      mGroup.textContent = btn.getAttribute('data-group');
      mWa.href = 'https://wa.me/919194225001?text=' + encodeURIComponent('Hello UniThread, I would like details and a quote for: ' + name + ' (' + btn.getAttribute('data-group') + ')');
      switcher.innerHTML = '';
      function show(i) {
        mImg.src = imgs[i]; mImg.alt = name;
        Array.prototype.forEach.call(switcher.children, function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      }
      if (imgs.length) {
        mMedia.classList.remove('empty');
        if (imgs.length > 1) imgs.forEach(function (src, i) {
          var b = document.createElement('button'); b.type = 'button';
          b.setAttribute('aria-label', 'Show photo ' + (i + 1) + ' of ' + name);
          var t = document.createElement('img'); t.src = src; t.alt = ''; b.appendChild(t);
          b.addEventListener('click', function () { show(i); });
          switcher.appendChild(b);
        });
        show(0);
      } else {
        mMedia.classList.add('empty'); mImg.removeAttribute('src'); mImg.alt = '';
      }
      if (!modal.open) modal.showModal();
    }
    document.querySelectorAll('.item-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { openItem(btn); });
    });
    modal.querySelector('.im-close').addEventListener('click', function () { modal.close(); });
    modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });
    function fromHash() {
      if (location.hash.indexOf('#item-') !== 0) return;
      var li = document.getElementById(location.hash.slice(1));
      var btn = li && li.querySelector('.item-btn');
      if (!btn) return;
      li.classList.add('flash'); setTimeout(function () { li.classList.remove('flash'); }, 2500);
      openItem(btn);
    }
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  // Hero slider (homepage only)
  if (document.getElementById('s-img')) (function () {
  var slides = [
    { eyebrow: 'Premium Collection 2026 · Made in Varanasi', title: 'The Identity of', accent: 'Every Institution.', text: 'Complete uniform solutions for schools, colleges and institutions — uniforms, sportswear, winterwear and accessories in your colours, with your logo.', img: '/images/hero.webp', alt: 'Yellow and navy polo T-shirt with navy school shorts', tag: 'Sunshine Navy Set', sub: 'Polo T-shirt + Shorts' },
    { eyebrow: 'Sportswear', title: 'Bold house colours,', accent: 'built to play.', text: 'House T-shirts in red, blue, green and yellow, track suits, lowers and sports-day tees — coordinated with matching shorts.', img: '/images/sport.webp', alt: 'Sky blue sport T-shirt with navy shorts', tag: 'Sky Navy Sport Set', sub: 'Sport T-shirt + Shorts' },
    { eyebrow: 'Formal Wear', title: 'Smart every day,', accent: 'term after term.', text: 'Shirts, trousers and blazers with contrast collars, cuffs and piping — durable uniform-grade fabric with neat finishing.', img: '/images/formal.webp', alt: 'Pink formal shirt with navy pants', tag: 'Pink Navy Formal Set', sub: 'Full-sleeve Shirt + Formal Pants' },
    { eyebrow: 'Girls Wear', title: 'Pleats, checks', accent: '& classic suits.', text: 'Pleated skirts, frocks, salwar suits with dupatta, shirts and scarves — designed for comfort through the school day.', img: '/images/girls.webp', alt: 'Yellow checked shirt with multicolour pleated skirt', tag: 'Girls Heritage Plaid Set', sub: 'Checked Shirt + Pleated Skirt' },
    { eyebrow: 'Junior School', title: 'Cheerful sets for', accent: 'little learners.', text: 'Bright checked shirts with clean shorts — easy to wear and made to last the whole year.', img: '/images/junior.webp', alt: 'Yellow checked shirt with blue shorts', tag: 'Yellow Check Junior Set', sub: 'Checked Shirt + Shorts' },
    { eyebrow: 'Shirt & Pant Collection', title: '42 complete sets,', accent: 'your colours.', text: 'Choose from 42 coordinated shirt-and-pant designs — every one customisable in fabric, colour, trims and school logo.', img: '/images/vt4.webp', alt: 'Checked shirt with bottle-green pant', tag: 'Shirt & Pant Sets', sub: 'Custom fabric, colour & logo' }
  ];
  slides.forEach(function (s) { var i = new Image(); i.src = s.img; });
  var el = {
    eyebrow: document.getElementById('s-eyebrow'), title: document.getElementById('s-title'),
    text: document.getElementById('s-text'), img: document.getElementById('s-img'),
    tag: document.getElementById('s-tag'), count: document.getElementById('s-count'), dots: document.getElementById('s-dots')
  };
  var cur = 0, timer = null;
  slides.forEach(function (s, i) {
    var b = document.createElement('button');
    b.className = 'dot'; b.type = 'button';
    b.setAttribute('aria-label', 'Show slide ' + (i + 1) + ': ' + s.eyebrow);
    b.innerHTML = '<span></span>';
    b.addEventListener('click', function () { show(i, true); });
    el.dots.appendChild(b);
  });
  function show(i, user) {
    cur = (i + slides.length) % slides.length;
    var s = slides[cur];
    el.eyebrow.textContent = s.eyebrow;
    el.title.innerHTML = '';
    el.title.appendChild(document.createTextNode(s.title + ' '));
    var sp = document.createElement('span'); sp.textContent = s.accent; el.title.appendChild(sp);
    el.text.textContent = s.text;
    el.img.src = s.img; el.img.alt = s.alt;
    el.img.classList.remove('slide-in'); void el.img.offsetWidth; el.img.classList.add('slide-in');
    el.tag.innerHTML = '';
    el.tag.appendChild(document.createTextNode(s.tag));
    var sm = document.createElement('small'); sm.textContent = s.sub; el.tag.appendChild(sm);
    el.count.textContent = (cur + 1) + ' / ' + slides.length;
    Array.prototype.forEach.call(el.dots.children, function (d, k) { d.setAttribute('aria-current', k === cur ? 'true' : 'false'); });
    if (user) start();
  }
  function start() {
    clearInterval(timer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(function () { show(cur + 1); }, 5000);
  }
  document.getElementById('s-prev').addEventListener('click', function () { show(cur - 1, true); });
  document.getElementById('s-next').addEventListener('click', function () { show(cur + 1, true); });
  show(0); start();
  })();

  // Product filter tabs
  var tabs = document.querySelectorAll('.tab');
  var products = document.querySelectorAll('#products .card');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      var f = t.getAttribute('data-filter');
      tabs.forEach(function (x) { x.setAttribute('aria-pressed', x === t ? 'true' : 'false'); });
      products.forEach(function (p) { p.hidden = !(f === 'All' || p.getAttribute('data-cat') === f); });
    });
  });

  // Floating help bubble
  var bubble = document.getElementById('bubble');
  var closeBtn = document.getElementById('bubble-close');
  try { if (bubble && sessionStorage.getItem('ut-bubble') === 'closed') bubble.remove(); } catch (e) {}
  if (bubble && closeBtn) closeBtn.addEventListener('click', function () {
    bubble.remove();
    try { sessionStorage.setItem('ut-bubble', 'closed'); } catch (e) {}
  });

  // Enquiry form → opens WhatsApp with details (email delivery to be connected in the backend phase)
  var form = document.getElementById('enquiry');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var msg = 'Hello UniThread, I would like a bulk uniform quote.%0A' +
      'Institution: ' + encodeURIComponent(d.get('institution') || '') + '%0A' +
      'Name: ' + encodeURIComponent(d.get('name') || '') + '%0A' +
      'Phone: ' + encodeURIComponent(d.get('phone') || '') + '%0A' +
      'Quantity (sets): ' + encodeURIComponent(d.get('quantity') || '') + '%0A' +
      'Delivery city: ' + encodeURIComponent(d.get('city') || '');
    window.open('https://wa.me/919194225001?text=' + msg, '_blank', 'noopener');
    document.getElementById('form-msg').textContent = 'Thank you! WhatsApp has opened with your details — just press send.';
  });

  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
})();
