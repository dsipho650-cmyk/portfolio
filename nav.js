// Shared navigation and footer injector
(function () {
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  const links = [
    { href: 'index.html',      label: 'Home' },
    { href: 'about.html',      label: 'About' },
    { href: 'skills.html',     label: 'Skills' },
    { href: 'experience.html', label: 'Experience' },
    { href: 'projects.html',   label: 'Projects' },
    { href: 'contact.html',    label: 'Contact' },
  ];

  /* ── Close mobile menu when a nav link is tapped ── */
  function buildNavLinks() {
    return links.map(l =>
      `<a href="${l.href}" class="${currentPage === l.href ? 'active' : ''}">${l.label}</a>`
    ).join('');
  }

  const navHTML = `
    <nav>
      <a class="nav-logo" href="index.html">S. Dladla</a>
      <button class="nav-hamburger" id="hamburgerBtn" aria-label="Toggle navigation" aria-expanded="false">☰</button>
      <div class="nav-links" id="navLinks">
        ${buildNavLinks()}
      </div>
    </nav>`;

  const footerHTML = `
    <footer>
      <p>© 2025 <span>Sipho Dladla</span> · Eswatini 🇸🇿 · All rights reserved</p>
    </footer>`;

  // Inject nav immediately
  document.body.insertAdjacentHTML('afterbegin', navHTML);

  // Wire up hamburger after nav is in DOM
  var hamburger = document.getElementById('hamburgerBtn');
  var navLinks  = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      hamburger.textContent = isOpen ? '✕' : '☰';
    });

    // Close menu when any link is tapped (good for mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.textContent = '☰';
      });
    });

    // Close menu if user taps outside of it
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.textContent = '☰';
      }
    });
  }

  // Wait for full DOM before injecting footer
  document.addEventListener('DOMContentLoaded', function () {
    document.body.insertAdjacentHTML('beforeend', footerHTML);

    // ── BINARY RAIN — only on wider screens to save mobile battery/perf ──
    var isMobile = window.innerWidth < 768;
    if (isMobile) return; // Skip on mobile

    var canvas = document.createElement('canvas');
    canvas.id = 'binary-bg';
    canvas.style.cssText = [
      'position:fixed',
      'top:0',
      'left:0',
      'width:100%',
      'height:100%',
      'pointer-events:none',
      'z-index:0',
      'opacity:0.18',
    ].join(';');
    document.body.insertBefore(canvas, document.body.firstChild);

    var ctx   = canvas.getContext('2d');
    var FONT  = 72;
    var SPEED = 0.25;
    var CHARS = '01';
    var drops = [];
    var animId;

    function resize() {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      var cols = Math.floor(canvas.width / (FONT * 0.65));
      drops = Array.from({ length: cols }, function () {
        return Math.random() * -(canvas.height / FONT);
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#000000';
      ctx.font = 'bold ' + FONT + "px 'Courier New', monospace";

      for (var i = 0; i < drops.length; i++) {
        var ch = CHARS[Math.floor(Math.random() * CHARS.length)];
        var x  = i * (FONT * 0.65);
        var y  = drops[i] * FONT;
        ctx.fillText(ch, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += SPEED;
      }
    }

    resize();

    // Throttled resize — don't recalculate on every pixel
    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        // If viewport shrinks to mobile, stop and hide
        if (window.innerWidth < 768) {
          cancelAnimationFrame(animId);
          canvas.style.display = 'none';
          return;
        }
        canvas.style.display = '';
        resize();
      }, 200);
    });

    // Use requestAnimationFrame instead of setInterval for smoother perf
    var lastTime = 0;
    var INTERVAL = 80; // ~12fps — same as original
    function loop(timestamp) {
      animId = requestAnimationFrame(loop);
      if (timestamp - lastTime < INTERVAL) return;
      lastTime = timestamp;
      draw();
    }
    animId = requestAnimationFrame(loop);
    // ── END BINARY RAIN ──
  });
})();
