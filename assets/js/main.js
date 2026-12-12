(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function onScrollFrame(callback) {
    var ticking = false;
    function run() {
      callback();
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(run);
      }
    }, { passive: true });
    window.addEventListener('resize', callback);
    callback();
  }

  function initLoader() {
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      root.classList.add('is-loaded');
    }
    if (reduceMotion) {
      finish();
      return;
    }
    window.addEventListener('load', function () { setTimeout(finish, 650); });
    setTimeout(finish, 2200);
  }

  function initProjectFilters() {
    var group = document.getElementById('project-filters');
    if (!group) return;
    group.addEventListener('click', function (event) {
      var button = event.target.closest('[data-filter]');
      if (!button) return;
      var filter = button.getAttribute('data-filter');
      group.querySelectorAll('[data-filter]').forEach(function (b) {
        var active = b === button;
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      document.querySelectorAll('#projects-grid [data-category]').forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hidden', !show);
        if (show) card.classList.add('is-visible');
      });
    });
  }

  function initPortfolioAccordion() {
    var accordions = document.querySelectorAll('#enterprise-portfolio .portfolio-accordion');
    if (!accordions.length) return;

    function closeOthers(current) {
      accordions.forEach(function (accordion) {
        if (accordion !== current) accordion.removeAttribute('open');
      });
    }

    accordions.forEach(function (accordion) {
      accordion.addEventListener('toggle', function () {
        if (accordion.open) closeOthers(accordion);
      });
    });

    var initialTarget = document.getElementById(window.location.hash.slice(1));
    if (initialTarget && initialTarget.classList.contains('portfolio-accordion')) {
      closeOthers(initialTarget);
      initialTarget.setAttribute('open', '');
    }

    document.querySelectorAll('#enterprise-portfolio a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        var id = link.getAttribute('href').slice(1);
        var target = document.getElementById(id);
        if (!target || !target.classList.contains('portfolio-accordion')) return;
        event.preventDefault();
        closeOthers(target);
        target.setAttribute('open', '');
        window.requestAnimationFrame(function () {
          target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        });
      });
    });
  }

  function initTheme() {
    var toggle = document.getElementById('theme-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', function () {
      var isDark = root.classList.toggle('dark');
      try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) { /* storage blocked: theme still switches for this visit */ }
    });
  }

  function initMenu() {
    var button = document.getElementById('menu-toggle');
    var menu = document.getElementById('mobile-menu');
    if (!button || !menu) return;
    var bars = button.querySelectorAll('.menu-bar');
    function setOpen(open) {
      menu.classList.toggle('hidden', !open);
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('overflow-hidden', open);
      if (bars.length === 2) {
        bars[0].style.transform = open ? 'translateY(5.5px) rotate(45deg)' : '';
        bars[1].style.transform = open ? 'translateY(-5.5px) rotate(-45deg)' : '';
      }
    }
    button.addEventListener('click', function () {
      setOpen(menu.classList.contains('hidden'));
    });
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !menu.classList.contains('hidden')) {
        setOpen(false);
        button.focus();
      }
    });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (e) {
      if (e.matches) setOpen(false);
    });
  }

  function initHeader() {
    var header = document.getElementById('site-header');
    var toTop = document.getElementById('to-top');
    onScrollFrame(function () {
      var scrolled = window.scrollY > 24;
      header.classList.toggle('bg-bg/75', scrolled);
      header.classList.toggle('backdrop-blur-xl', scrolled);
      header.classList.toggle('border-b', scrolled);
      header.classList.toggle('border-line', scrolled);
      var showTop = window.scrollY > 900;
      toTop.classList.toggle('opacity-0', !showTop);
      toTop.classList.toggle('translate-y-4', !showTop);
      toTop.classList.toggle('pointer-events-none', !showTop);
    });
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  function initReveal() {
    var items = document.querySelectorAll('.fade-up');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    items.forEach(function (el) { observer.observe(el); });
  }

  function initActiveNav() {
    var links = document.querySelectorAll('#site-header .nav-link');
    var sections = document.querySelectorAll('main section[id]');
    if (!('IntersectionObserver' in window)) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        links.forEach(function (link) {
          var active = link.getAttribute('href') === '#' + id;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (section) { observer.observe(section); });
  }

  function initRotator() {
    var rotator = document.querySelector('.rotator');
    if (!rotator || reduceMotion) return;
    var words = rotator.children;
    if (words.length < 2) return;
    var index = 0;
    setInterval(function () {
      var current = words[index];
      index = (index + 1) % words.length;
      var next = words[index];
      current.classList.remove('is-current');
      current.classList.add('is-leaving');
      next.classList.remove('is-leaving');
      next.classList.add('is-current');
      setTimeout(function () { current.classList.remove('is-leaving'); }, 800);
    }, 2600);
  }

  function initWordHighlight() {
    var blocks = document.querySelectorAll('[data-words]');
    if (!blocks.length || reduceMotion) return;
    blocks.forEach(function (block) {
      var text = block.textContent.trim().replace(/\s+/g, ' ');
      block.textContent = '';
      var readable = document.createElement('span');
      readable.className = 'sr-only';
      readable.textContent = text;
      block.appendChild(readable);
      var spans = text.split(' ').map(function (word, i, all) {
        var span = document.createElement('span');
        span.className = 'word';
        span.setAttribute('aria-hidden', 'true');
        span.textContent = word + (i < all.length - 1 ? ' ' : '');
        block.appendChild(span);
        return span;
      });
      onScrollFrame(function () {
        var rect = block.getBoundingClientRect();
        var vh = window.innerHeight;
        var progress = (vh * 0.85 - rect.top) / (rect.height + vh * 0.35);
        progress = Math.max(0, Math.min(1, progress));
        var lit = Math.round(progress * spans.length);
        for (var i = 0; i < spans.length; i++) {
          spans[i].style.opacity = i < lit ? '1' : '0.18';
        }
      });
    });
  }

  function initMagnetic() {
    if (!finePointer || reduceMotion) return;
    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      var strength = 0.3;
      el.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      el.addEventListener('pointermove', function (event) {
        var rect = el.getBoundingClientRect();
        var x = event.clientX - rect.left - rect.width / 2;
        var y = event.clientY - rect.top - rect.height / 2;
        el.style.transform = 'translate(' + x * strength + 'px, ' + y * strength + 'px)';
      });
      el.addEventListener('pointerleave', function () {
        el.style.transform = '';
      });
    });
  }

  function initCursor() {
    var cursor = document.getElementById('cursor');
    if (!cursor || !finePointer || reduceMotion) return;
    var mouseX = 0, mouseY = 0, x = 0, y = 0;
    var running = false;
    function loop() {
      x += (mouseX - x) * 0.2;
      y += (mouseY - y) * 0.2;
      cursor.style.transform = 'translate3d(' + x + 'px, ' + y + 'px, 0)';
      if (Math.abs(mouseX - x) > 0.1 || Math.abs(mouseY - y) > 0.1) {
        window.requestAnimationFrame(loop);
      } else {
        running = false;
      }
    }
    document.addEventListener('pointermove', function (event) {
      if (event.pointerType !== 'mouse') return;
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursor.classList.add('is-visible');
      var interactive = event.target.closest('a, button, [data-tilt]');
      cursor.classList.toggle('is-hover', !!interactive);
      if (!running) {
        running = true;
        window.requestAnimationFrame(loop);
      }
    }, { passive: true });
    document.addEventListener('mouseout', function (event) {
      if (!event.relatedTarget) cursor.classList.remove('is-visible');
    });
  }

  function initTilt() {
    if (!finePointer || reduceMotion) return;
    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        var px = (event.clientX - rect.left) / rect.width - 0.5;
        var py = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = 'perspective(1200px) rotateX(' + (-py * 4) + 'deg) rotateY(' + (px * 5) + 'deg) translateY(-4px)';
      });
      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    });
  }

  function initParallax() {
    if (reduceMotion) return;
    var layers = document.querySelectorAll('[data-parallax]');
    var spot = document.getElementById('hero-spot');
    var hero = document.getElementById('home');
    if (layers.length) {
      onScrollFrame(function () {
        var y = window.scrollY;
        if (y > window.innerHeight * 1.5) return;
        layers.forEach(function (layer) {
          var speed = parseFloat(layer.getAttribute('data-parallax')) || 0.2;
          layer.style.transform = 'translate3d(0, ' + y * speed + 'px, 0)';
        });
      });
    }
    if (spot && hero && finePointer) {
      hero.addEventListener('pointermove', function (event) {
        var rect = hero.getBoundingClientRect();
        spot.style.transform = 'translate3d(' + (event.clientX - rect.left - 144) + 'px, ' + (event.clientY - rect.top - 144) + 'px, 0)';
      });
    }
  }

  function initTimeline() {
    var timeline = document.getElementById('timeline');
    if (!timeline) return;
    var fill = timeline.querySelector('.timeline-fill');
    if (!fill) return;
    if (reduceMotion) {
      fill.style.setProperty('--progress', 1);
      return;
    }
    onScrollFrame(function () {
      var rect = timeline.getBoundingClientRect();
      var vh = window.innerHeight;
      var progress = (vh * 0.6 - rect.top) / rect.height;
      fill.style.setProperty('--progress', Math.max(0, Math.min(1, progress)).toFixed(3));
    });
  }

  function initLocalTime() {
    var el = document.getElementById('local-time');
    if (!el || !window.Intl) return;
    var format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
    function tick() { el.textContent = format.format(new Date()) + ' IST'; }
    tick();
    setInterval(tick, 30000);
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    var status = document.getElementById('cf-status');
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function showError(id, show) {
      var field = document.getElementById(id);
      var message = form.querySelector('[data-error-for="' + id + '"]');
      field.setAttribute('aria-invalid', show ? 'true' : 'false');
      if (message) message.classList.toggle('hidden', !show);
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();

      var nameBad = name.length < 2;
      var emailBad = !emailPattern.test(email);
      var messageBad = message.length < 5;
      showError('cf-name', nameBad);
      showError('cf-email', emailBad);
      showError('cf-message', messageBad);

      if (nameBad || emailBad || messageBad) {
        status.textContent = 'Please fix the highlighted fields.';
        var firstBad = form.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        return;
      }

      var subject = 'Portfolio enquiry from ' + name;
      var body = message + '\n\n' + name + '\n' + email;
      window.location.href = 'mailto:sareriyamitisha@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      status.textContent = 'Your email app should open now. If it does not, email sareriyamitisha@gmail.com directly.';
      form.reset();
    });
  }

  var toastTimer;
  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('opacity-0', 'translate-y-4');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.add('opacity-0', 'translate-y-4');
    }, 2200);
  }

  function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach(function (button) {
      button.addEventListener('click', function () {
        var value = button.getAttribute('data-copy');
        if (!navigator.clipboard || !window.isSecureContext) {
          showToast('Copy is not available here. Email: ' + value);
          return;
        }
        navigator.clipboard.writeText(value).then(function () {
          showToast('Email address copied');
        }, function () {
          showToast('Could not copy. Email: ' + value);
        });
      });
    });
  }

  function initScrollProgress() {
    var bar = document.getElementById('scroll-progress');
    if (!bar) return;
    onScrollFrame(function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      bar.style.transform = 'scaleX(' + ratio + ')';
    });
  }

  function initCountUp() {
    var items = document.querySelectorAll('[data-count]');
    if (!items.length || !('IntersectionObserver' in window) || reduceMotion) return;
    function run(el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      var suffix = el.getAttribute('data-suffix') || '';
      var start = null;
      var duration = 1400;
      function frame(time) {
        if (start === null) start = time;
        var progress = Math.min((time - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (progress < 1) window.requestAnimationFrame(frame);
      }
      window.requestAnimationFrame(frame);
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          run(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    items.forEach(function (el) { observer.observe(el); });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
  initLoader();
  initProjectFilters();
  initPortfolioAccordion();
  initTheme();
  initMenu();
  initHeader();
  initReveal();
  initActiveNav();
  initRotator();
  initWordHighlight();
  initMagnetic();
  initCursor();
  initTilt();
  initParallax();
  initTimeline();
  initLocalTime();
  initContactForm();
  initCopyButtons();
  initScrollProgress();
  initCountUp();
})();
