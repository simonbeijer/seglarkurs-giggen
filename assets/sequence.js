/* ============================================================
   SEGLA — delad sekvens-övning
   Klicka stegen i rätt ordning. Omedelbar feedback.
   Kontrakt (HTML):
   <div class="seq" data-seq>
     <p class="seq__prompt">Klicka i rätt ordning:</p>
     <div class="seq__pool">
       <button class="seq__item" type="button" data-order="0">Forsta steget</button>  <- 0-baserad rätt position
       <button class="seq__item" type="button" data-order="1">Andra steget</button>
     </div>
     <p class="seq__status" aria-live="polite"></p>
     <button class="seq__reset" type="button" data-seq-reset>Börja om</button>
   </div>
   Visa knapparna i blandad ordning i HTML; data-order avgör rätt följd.
   ============================================================ */
(function () {
  function init(seq) {
    var items = Array.prototype.slice.call(seq.querySelectorAll('.seq__item'));
    var status = seq.querySelector('.seq__status');
    var resetBtn = seq.querySelector('[data-seq-reset]');
    var n = items.length;
    var next = 0;

    function reset() {
      next = 0;
      items.forEach(function (b) {
        b.disabled = false;
        b.classList.remove('is-done', 'is-wrong');
        var num = b.querySelector('.seq__num');
        if (num) num.remove();
      });
      if (status) { status.textContent = ''; status.className = 'seq__status'; }
    }

    items.forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.disabled) return;
        var ord = parseInt(b.getAttribute('data-order'), 10);
        if (ord === next) {
          b.classList.add('is-done');
          b.disabled = true;
          var num = document.createElement('span');
          num.className = 'seq__num';
          num.textContent = (next + 1);
          b.prepend(num);
          next += 1;
          if (status) {
            if (next === n) { status.textContent = 'Rätt ordning! ✓'; status.className = 'seq__status is-ok'; }
            else { status.textContent = 'Bra — nästa steg?'; status.className = 'seq__status'; }
          }
        } else {
          b.classList.add('is-wrong');
          if (status) { status.textContent = 'Inte det steget — försök igen.'; status.className = 'seq__status is-bad'; }
          setTimeout(function () { b.classList.remove('is-wrong'); }, 550);
        }
      });
    });

    if (resetBtn) resetBtn.addEventListener('click', reset);
  }

  function boot() {
    Array.prototype.slice.call(document.querySelectorAll('[data-seq]')).forEach(init);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
