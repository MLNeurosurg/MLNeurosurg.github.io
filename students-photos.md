---
layout: homepage
permalink: /students/photos/
title: Lab Photos
description: >-
  Outings, meals, symposiums, and other moments with the Machine Learning in Neurosurgery (MLiNS) Lab team.

---

## Fun lab photos

Outings, meals, symposiums, and other moments with the team.

<style>
  /* Masonry mosaic: photos keep their natural shape and flow into columns. */
  .photo-mosaic {
    column-count: 3;
    column-gap: 12px;
    margin: 0 0 24px;
  }
  .photo-mosaic figure {
    break-inside: avoid;
    margin: 0 0 12px;
    display: inline-block; /* keeps each tile whole inside a column in Safari */
    width: 100%;
  }
  .photo-mosaic a {
    display: block;
    border-radius: 6px;
    overflow: hidden;
  }
  .photo-mosaic img {
    display: block;
    width: 100%;
    height: auto;
    transition: transform 0.25s ease, opacity 0.25s ease;
  }
  .photo-mosaic a:hover img,
  .photo-mosaic a:focus-visible img {
    transform: scale(1.03);
    opacity: 0.92;
  }
  .photo-mosaic figcaption {
    font-size: 0.82em;
    line-height: 1.35;
    color: #666;
    padding: 5px 2px 0;
  }
  html[data-theme="dark"] .photo-mosaic figcaption { color: #9a9ba3; }
  .photo-mosaic a { cursor: zoom-in; }

  /* Lightbox viewer */
  .lightbox {
    border: 0;
    padding: 0;
    margin: 0;
    width: 100vw;
    height: 100vh;
    max-width: 100vw;
    max-height: 100vh;
    background: transparent;
  }
  .lightbox::backdrop { background: rgba(10, 10, 14, 0.92); }
  .lb-stage {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    padding: 48px 64px;
  }
  .lb-figure {
    margin: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    max-width: 100%;
    max-height: 100%;
  }
  .lb-img {
    max-width: 100%;
    max-height: calc(100vh - 150px);
    width: auto;
    height: auto;
    border-radius: 4px;
    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.5);
  }
  .lb-figure figcaption {
    color: #e6e6ea;
    font-size: 0.95em;
    line-height: 1.4;
    text-align: center;
    max-width: 720px;
    padding-top: 12px;
  }
  .lb-count { color: #9a9ba3; font-size: 0.85em; margin-left: 6px; white-space: nowrap; }
  .lb-btn {
    position: absolute;
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
    border: 0;
    border-radius: 50%;
    width: 44px;
    height: 44px;
    font-size: 28px;
    line-height: 44px;
    padding: 0;
    cursor: pointer;
    transition: background 0.2s ease;
  }
  .lb-btn:hover, .lb-btn:focus-visible { background: rgba(255, 255, 255, 0.2); outline: none; }
  .lb-close { top: 12px; right: 12px; }
  .lb-prev { left: 12px; top: 50%; transform: translateY(-50%); }
  .lb-next { right: 12px; top: 50%; transform: translateY(-50%); }
  @media (max-width: 600px) {
    .lb-stage { padding: 56px 8px 24px; }
    .lb-prev, .lb-next { top: auto; bottom: 12px; transform: none; }
    .lb-img { max-height: calc(100vh - 190px); }
  }

  @media (max-width: 900px) { .photo-mosaic { column-count: 2; } }
  @media (max-width: 480px) { .photo-mosaic { column-count: 1; } }

  /* With JS, photo-lightbox.js deals the photos into these columns left to
     right, so the mosaic reads row by row in the order of lab_photos.yml. */
  .photo-mosaic.is-arranged {
    column-count: auto;
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }
  .photo-mosaic .mosaic-col { flex: 1 1 0; min-width: 0; }
  .photo-mosaic.is-arranged figure { display: block; }
</style>

<div class="photo-mosaic">
{%- for photo in site.data.lab_photos.main %}
  <figure>
    <a href="{{ photo.image | relative_url }}">
      <img src="{{ photo.image | relative_url }}" alt="{{ photo.alt | escape }}" loading="{% if forloop.index <= 6 %}eager{% else %}lazy{% endif %}">
    </a>
    <figcaption>{{ photo.caption }}</figcaption>
  </figure>
{%- endfor %}
</div>

<dialog id="photo-lightbox" class="lightbox" aria-label="Photo viewer">
  <div class="lb-stage">
    <button type="button" class="lb-btn lb-close" aria-label="Close">&times;</button>
    <button type="button" class="lb-btn lb-prev" aria-label="Previous photo">&#8249;</button>
    <figure class="lb-figure">
      <img class="lb-img" alt="">
      <figcaption><span class="lb-caption"></span> <span class="lb-count"></span></figcaption>
    </figure>
    <button type="button" class="lb-btn lb-next" aria-label="Next photo">&#8250;</button>
  </div>
</dialog>
<script src="{{ '/assets/js/photo-lightbox.js' | relative_url }}"></script>

[← Back to lab members](/students/)
