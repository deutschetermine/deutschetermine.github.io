(function () {
  var btn = document.getElementById('ss-ai-check-btn'), box = document.getElementById('ss-feedback-box'),
      area = document.getElementById('ss-textarea');
  if (!btn || !area) return;
  box = box || document.querySelector('.ss-feedback-anim');
  if (!box) return;
  var timer;
  function done() { btn.classList.remove('dt-busy'); clearTimeout(timer); }
  btn.addEventListener('click', function () {
    if (!area.value.trim()) { area.focus(); return; }
    btn.classList.add('dt-busy');
    clearTimeout(timer); timer = setTimeout(done, 31000);
    var seen = false;
    var mo = new MutationObserver(function () {
      if (!/Koreksi|Skor|Pemeriksa|\/\s*100/i.test(box.textContent) || /Memeriksa|Menganalisis|Sedang/i.test(box.textContent)) return;
      if (seen) return; seen = true; mo.disconnect(); done();
      if (matchMedia('(max-width:1023px)').matches) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    mo.observe(box, { childList: true, subtree: true, characterData: true });
  });
})();
