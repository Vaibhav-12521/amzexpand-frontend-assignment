/* ── Play button keyboard support ── */
    (function () {
      var playBtn = document.querySelector('.s1-play-btn');
      if (!playBtn) return;
      playBtn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          playBtn.click();
        }
      });
    })();

    /* ── Header scroll ── */
    (function () {
      var header = document.getElementById('site-header');
      window.addEventListener('scroll', function () {
        if (window.scrollY > 40) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }, { passive: true });
    })();

    /* ── Section 7 accordion ── */
    (function () {
      var triggers = document.querySelectorAll('.s7-trigger');

      triggers.forEach(function (trigger) {
        trigger.addEventListener('click', function () {
          var item   = trigger.closest('.s7-item');
          var panel  = item.querySelector('.s7-panel');
          var isOpen = trigger.classList.contains('is-open');

          triggers.forEach(function (t) {
            t.classList.remove('is-open');
            t.setAttribute('aria-expanded', 'false');
            t.closest('.s7-item').querySelector('.s7-panel').classList.remove('is-open');
          });

          if (!isOpen) {
            trigger.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
            panel.classList.add('is-open');
          }
        });
      });

      triggers[0].click();
    })();

    /* ── Section 2 ticker ── */
    (function () {
      var counter = document.getElementById('s2-counter');
      if (!counter) return;

      var target   = 50000;
      var duration = 2200;
      var started  = false;

      function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

      function fmt(n) {
        var s = '' + Math.floor(n);
        var r = '';
        for (var i = 0; i < s.length; i++) {
          if (i > 0 && (s.length - i) % 3 === 0) r += ',';
          r += s[i];
        }
        return '$' + r;
      }

      function run(startTs) {
        function tick(ts) {
          var progress = Math.min((ts - startTs) / duration, 1);
          counter.textContent = fmt(target * easeOutCubic(progress));
          if (progress < 1) requestAnimationFrame(tick);
        }
        tick(startTs); // render $0 immediately, then RAF drives the rest
      }

      var obs = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !started) {
          started = true;
          requestAnimationFrame(run);
        }
      }, { threshold: 0.2 });

      obs.observe(document.querySelector('.s2'));
    })();

    /* ── Section 9 expandable ── */
    (function () {
      var trigger = document.querySelector('.s9-expand-trigger');
      var panel   = document.querySelector('.s9-panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', function () {
        var isOpen = trigger.classList.contains('is-open');
        if (isOpen) {
          trigger.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
          panel.classList.remove('is-open');
        } else {
          trigger.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.classList.add('is-open');
        }
      });
    })();

    /* ── Section 5 testimonial carousel (responsive, paginated) ── */
    (function () {
      var track = document.getElementById('s5-track');
      var dotsWrap = document.getElementById('s5-dots');
      if (!track || !dotsWrap) return;

      var slides = track.children;
      var count = slides.length;
      var page = 0;          // current page index
      var dots = [];

      // cards per view — MUST stay in sync with the CSS breakpoints in styles.css
      function perView() {
        var w = window.innerWidth;
        if (w <= 680) return 1;
        if (w <= 1024) return 2;
        return 3;
      }
      function pageCount() { return Math.ceil(count / perView()); }

      function buildDots() {
        dotsWrap.innerHTML = '';
        dots = [];
        var pages = pageCount();
        for (var i = 0; i < pages; i++) {
          var dot = document.createElement('button');
          dot.className = 's5-dot';
          dot.setAttribute('role', 'tab');
          dot.setAttribute('aria-label', 'Page ' + (i + 1) + ' of ' + pages);
          (function (n) { dot.addEventListener('click', function () { go(n); }); })(i);
          dotsWrap.appendChild(dot);
          dots.push(dot);
        }
      }

      function go(p) {
        var pages = pageCount();
        page = Math.max(0, Math.min(p, pages - 1));
        // translate by whole pages; gap is 20px between cards
        var per = perView();
        var firstCard = slides[page * per];
        var x = firstCard ? firstCard.offsetLeft : 0;
        track.style.transform = 'translateX(' + (-x) + 'px)';
        for (var i = 0; i < dots.length; i++) {
          dots[i].classList.toggle('is-active', i === page);
          dots[i].setAttribute('aria-selected', i === page ? 'true' : 'false');
        }
      }

      document.getElementById('s5-prev').addEventListener('click', function () { go(page - 1); });
      document.getElementById('s5-next').addEventListener('click', function () { go(page + 1); });

      document.getElementById('s5-carousel').addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft')  { go(page - 1); }
        if (e.key === 'ArrowRight') { go(page + 1); }
      });

      // touch / swipe
      var startX = null;
      track.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
      track.addEventListener('touchend', function (e) {
        if (startX === null) return;
        var dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) { go(page + (dx < 0 ? 1 : -1)); }
        startX = null;
      }, { passive: true });

      // re-layout on resize (debounced); keep current page in range
      var rt;
      window.addEventListener('resize', function () {
        clearTimeout(rt);
        rt = setTimeout(function () { buildDots(); go(Math.min(page, pageCount() - 1)); }, 150);
      });

      buildDots();
      go(0);
    })();
