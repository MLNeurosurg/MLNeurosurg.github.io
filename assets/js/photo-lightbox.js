// Lightbox for the lab photo mosaic (/students/photos/).
// Click a photo to view it large with its caption. Close with Esc, the ×
// button, or a click on the backdrop; step through with the arrows, the
// arrow keys, or a swipe. Without JS the links still open the image itself.
(function () {
  // Lay the mosaic out so it reads left to right, row by row, in the order of
  // _data/lab_photos.yml: photo 1 goes in column 1, photo 2 in column 2, and
  // so on, wrapping round. (Plain CSS columns would fill each column top to
  // bottom instead.) Without JS the page falls back to CSS columns.
  function arrangeMosaic(mosaic, figures) {
    var n = window.matchMedia('(max-width: 480px)').matches ? 1
          : window.matchMedia('(max-width: 900px)').matches ? 2 : 3;
    if (mosaic.getAttribute('data-cols') === String(n)) return;
    var cols = [];
    for (var c = 0; c < n; c++) {
      var col = document.createElement('div');
      col.className = 'mosaic-col';
      cols.push(col);
    }
    figures.forEach(function (fig, i) { cols[i % n].appendChild(fig); });
    mosaic.textContent = '';
    cols.forEach(function (col) { mosaic.appendChild(col); });
    mosaic.setAttribute('data-cols', String(n));
    mosaic.classList.add('is-arranged');
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Read the photos in data order before the mosaic moves them into columns,
    // so the lightbox steps through them in that order too.
    var links = Array.prototype.slice.call(document.querySelectorAll('.photo-mosaic a'));
    var mosaic = document.querySelector('.photo-mosaic');
    if (mosaic) {
      var figures = Array.prototype.slice.call(mosaic.querySelectorAll('figure'));
      arrangeMosaic(mosaic, figures);
      window.addEventListener('resize', function () { arrangeMosaic(mosaic, figures); });
    }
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
