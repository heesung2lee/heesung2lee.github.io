/* 2027-01-02: 갤러리 목록을 gallery.json(편집기 · tour-v3와 같은 단일 소스)에서 런타임 로드.
   실패하면 inline-05.js의 기존 하드코딩 목록이 그대로 유지된다. */
(function () {
  var URL_GAL = '/resonate-curation/tour-v3/gallery.json';

  function apply(j) {
    if (!j || !Array.isArray(j.items) || !Array.isArray(j.videos)) return;
    var items = j.items.filter(function (it) { return !it.hidden && it.src; });
    var vids = j.videos.filter(function (v) { return !v.hidden && v.id; });
    if (!items.length) return;
    try {
      GAL_ITEMS.length = 0;
      items.forEach(function (it, i) {
        var key = 'g-sync-' + i;
        imgs[key] = it.src;
        GAL_ITEMS.push({
          key: key,
          day_ko: it.day_ko || '', day_en: it.day_en || '',
          name_ko: it.name_ko || '', name_en: it.name_en || '',
          tag: it.tag || '', tall: !!it.tall,
        });
      });
      if (typeof HOME_VIDEOS !== 'undefined' && HOME_VIDEOS.length !== undefined) {
        HOME_VIDEOS.length = 0;
        vids.forEach(function (v) { HOME_VIDEOS.push({ id: v.id, type: v.type === 'video' ? 'video' : 'shorts' }); });
      }
      /* 파생 풀 갱신 (배경 랜덤 · 라이트박스) */
      if (typeof POOL !== 'undefined' && POOL.length !== undefined) {
        POOL.length = 0;
        GAL_ITEMS.forEach(function (it) { if (imgs[it.key]) POOL.push(imgs[it.key]); });
      }
      if (typeof LB_POOL !== 'undefined' && LB_POOL.length !== undefined) {
        LB_POOL.length = 0;
        GAL_ITEMS.forEach(function (p) { LB_POOL.push({ type: 'img', key: p.key, name_ko: p.name_ko || '', name_en: p.name_en || '' }); });
        HOME_VIDEOS.forEach(function (v, i) { LB_POOL.push({ type: 'video', id: v.id, name_ko: '여정 영상 ' + (i + 1), name_en: 'Journey Film ' + (i + 1) }); });
      }
      var grid = document.getElementById('galGrid'); if (grid) grid.dataset.built = '';
      var rail = document.getElementById('galVideoRail'); if (rail) rail.dataset.built = '';
      if (typeof buildGallery === 'function') buildGallery();
      if (typeof buildGalleryVideos === 'function') buildGalleryVideos();
    } catch (e) { /* 하드코딩 목록 유지 */ }
  }

  fetch(URL_GAL, { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(apply)
    .catch(function () {});
})();
