// Project filters (home page)
(function () {
  var btns = document.querySelectorAll('.filters button');
  var cards = document.querySelectorAll('.card[data-tags]');
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      btns.forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      var f = b.getAttribute('data-f');
      cards.forEach(function (c) {
        var show = f === 'all' || c.getAttribute('data-tags').split('|').indexOf(f) >= 0;
        c.classList.toggle('hide', !show);
      });
    });
  });
})();

// Play looping clips only while they are on screen
(function () {
  var vids = document.querySelectorAll('video[data-loop]');
  if (!('IntersectionObserver' in window)) { vids.forEach(function (v) { v.play().catch(function () {}); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.play().catch(function () {}); } else { e.target.pause(); }
    });
  }, { threshold: 0.25 });
  vids.forEach(function (v) { io.observe(v); });
})();

// Lightbox for figures
(function () {
  var ims = document.querySelectorAll('figure .im img');
  if (!ims.length) return;
  var lb = document.createElement('div');
  lb.className = 'lb';
  lb.innerHTML = '<img alt=""><p></p>';
  document.body.appendChild(lb);
  var big = lb.querySelector('img'), cap = lb.querySelector('p');
  ims.forEach(function (im) {
    im.parentNode.addEventListener('click', function () {
      big.src = im.src; big.alt = im.alt;
      var fc = im.closest('figure').querySelector('figcaption');
      cap.textContent = fc ? fc.textContent : '';
      lb.classList.add('on');
    });
  });
  lb.addEventListener('click', function () { lb.classList.remove('on'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('on'); });
})();

// Mobile menu
(function () {
  var b = document.querySelector('.burger'), n = document.querySelector('.nav');
  if (b) b.addEventListener('click', function () { n.classList.toggle('open'); });
})();

// Project pages: reading progress and active section in the page menu
(function () {
  var links = document.querySelectorAll('.toc a');
  if (!links.length) return;
  var bar = document.createElement('div');
  bar.className = 'progress';
  document.body.appendChild(bar);
  var secs = [].map.call(links, function (a) { return document.querySelector(a.getAttribute('href')); });
  var cur = -1;
  function upd() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? Math.min(100, window.scrollY / h * 100) : 0) + '%';
    var k = -1;
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < 180) k = i; });
    if (k !== cur) {
      cur = k;
      links.forEach(function (a, i) { a.classList.toggle('on', i === k); });
      if (k >= 0) {
        var box = links[k].parentNode;
        box.scrollLeft = links[k].offsetLeft - box.offsetLeft - 20;
      }
    }
  }
  window.addEventListener('scroll', upd, { passive: true });
  window.addEventListener('resize', upd);
  upd();
})();
