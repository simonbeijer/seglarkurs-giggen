/* ============================================================
   SEGLA — delad quiz-widget
   Kontrakt (HTML):
   <section class="quiz" data-quiz>
     <div class="quiz__item" data-answer="1">        <- 0-baserat index på rätt svar
       <p class="quiz__prompt">Fraga?</p>
       <div class="quiz__options">
         <button class="quiz__opt" type="button">A</button>
         <button class="quiz__opt" type="button">B</button>
       </div>
       <p class="quiz__explain" hidden>Forklaring efter svar.</p>
     </div>
     <p class="quiz__score" data-score aria-live="polite"></p>
   </section>
   Omedelbar feedback per fraga + lopande poang. Retrieval practice.
   ============================================================ */
(function () {
  function initQuiz(quiz) {
    var items = Array.prototype.slice.call(quiz.querySelectorAll('.quiz__item'));
    var scoreEl = quiz.querySelector('[data-score]');
    var total = items.length;
    var answered = 0;
    var correct = 0;

    function updateScore() {
      if (!scoreEl) return;
      if (answered === 0) { scoreEl.textContent = ''; return; }
      scoreEl.textContent = 'Rätt: ' + correct + ' / ' + total +
        (answered === total ? '  —  klart!' : '');
    }

    items.forEach(function (item) {
      var answerIdx = parseInt(item.getAttribute('data-answer'), 10);
      var opts = Array.prototype.slice.call(item.querySelectorAll('.quiz__opt'));
      var explain = item.querySelector('.quiz__explain');
      var done = false;

      opts.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          if (done) return;
          done = true;
          answered += 1;
          var right = idx === answerIdx;
          if (right) correct += 1;

          btn.classList.add(right ? 'is-correct' : 'is-wrong');
          if (!right && opts[answerIdx]) opts[answerIdx].classList.add('is-correct');
          opts.forEach(function (b) { b.disabled = true; });
          if (explain) explain.hidden = false;
          updateScore();
        });
      });
    });

    updateScore();
  }

  function boot() {
    Array.prototype.slice.call(document.querySelectorAll('[data-quiz]')).forEach(initQuiz);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
