// Lightbox for the lab photo mosaic (/students/photos/).
// Click a photo to view it large with its caption. Close with Esc, the ×
// button, or a click on the backdrop; step through with the arrows, the
// arrow keys, or a swipe. Without JS the links still open the image itself.
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var links = Array.prototype.slice.call(document.querySelectorAll('.photo-mosaic a'));
    var box = document.getElementById('photo-lightbox');
    if (!links.length || !box || typeof box.showModal !== 'function') return;

    var img = box.querySelector('.lb-img');
    var cap = box.querySelector('.lb-caption');
    var count = box.querySelector('.lb-count');
    var current = 0;

    function show(i) {
      current = (i + links.length) % links.length;
      var link = links[current];
      var thumb = link.querySelector('img');
      var caption = link.parentNode.querySelector('figcaption');
      img.src = link.getAttribute('href');
      img.alt = thumb ? thumb.alt : '';
      cap.textContent = caption ? caption.textContent : '';
      count.textContent = (current + 1) + ' / ' + links.length;
      // Warm the cache for the neighbours so stepping feels instant.
      [current - 1, current + 1].forEach(function (j) {
        var n = links[(j + links.length) % links.length];
        new Image().src = n.getAttribute('href');
      });
    }

    links.forEach(function (link, i) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        show(i);
        box.showModal();
      });
    });

    box.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
    box.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
    box.querySelector('.lb-close').addEventListener('click', function () { box.close(); });

    // Clicking the dark backdrop (outside the photo and controls) closes it.
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.classList.contains('lb-stage')) box.close();
    });

    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
    });

    var startX = null;
    box.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      startX = null;
    });

    box.addEventListener('close', function () {
      img.removeAttribute('src');
      links[current].focus();
    });
  });
})();
