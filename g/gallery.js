// Lightbox for the picture grids, and tap-to-play for the reels.
(function () {
  var shots = [].slice.call(document.querySelectorAll('.shot'));
  if (shots.length) {
    var d = document.createElement('dialog');
    d.className = 'lb';
    d.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure><button class="x" aria-label="Close">×</button><button class="pv" aria-label="Previous picture">‹</button><button class="nx" aria-label="Next picture">›</button>';
    document.body.appendChild(d);
    var img = d.querySelector('img'), cap = d.querySelector('figcaption'), at = 0;
    function show(i) {
      at = (i + shots.length) % shots.length;
      var s = shots[at].querySelector('img');
      img.src = s.currentSrc || s.src; img.alt = s.alt; cap.textContent = s.alt;
    }
    shots.forEach(function (b, i) { b.addEventListener('click', function () { show(i); d.showModal(); }); });
    d.querySelector('.x').addEventListener('click', function () { d.close(); });
    d.querySelector('.pv').addEventListener('click', function () { show(at - 1); });
    d.querySelector('.nx').addEventListener('click', function () { show(at + 1); });
    d.addEventListener('click', function (e) { if (e.target === d || e.target.tagName === 'FIGURE') d.close(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  }
  [].slice.call(document.querySelectorAll('.reel')).forEach(function (r) {
    var v = r.querySelector('video'), b = r.querySelector('button');
    b.addEventListener('click', function () {
      [].slice.call(document.querySelectorAll('.reel video')).forEach(function (o) { if (o !== v) o.pause(); });
      r.classList.add('on'); v.controls = true; v.play();
    });
  });
})();
