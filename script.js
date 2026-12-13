(function () {
  var d = document,
    $ = function (s) {
      return d.querySelector(s);
    },
    $$ = function (s) {
      return gsap.utils.toArray(s);
    };

  var p = $('#pct'),
    t0 = performance.now();
  (function tick(n) {
    var v = Math.min(100, Math.round(((n - t0) / 2100) * 100));
    p.textContent = v + '%';
    if (v < 100) requestAnimationFrame(tick);
  })(t0);

  var m = $('#menu'),
    mb = $('#mb');

  function om(o) {
    m.classList.toggle('open', o);
    mb.setAttribute('aria-expanded', o);
  }
  mb.onclick = function () {
    om(true);
  };
  $('#mc').onclick = function () {
    om(false);
  };
  m.querySelectorAll('a').forEach(function (a) {
    a.onclick = function () {
      om(false);
    };
  });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') om(false);
  });

  var th = $('#th'),
    r = d.documentElement;

  function dark() {
    return r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
  }

  function lab() {
    th.textContent = dark() ? 'Light' : 'Dark';
  }
  lab();
  th.onclick = function () {
    r.dataset.theme = dark() ? 'light' : 'dark';
    lab();
  };

  var c = $('#cur'),
    x = 0,
    y = 0,
    cx = 0,
    cy = 0;
  d.addEventListener('pointermove', function (e) {
    x = e.clientX;
    y = e.clientY;
  });
  (function f() {
    cx += (x - cx) * 0.18;
    cy += (y - cy) * 0.18;
    c.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
    requestAnimationFrame(f);
  })();

  $('#cf').onsubmit = function (e) {
    e.preventDefault();
    var b =
      'Hi Aflah,%0D%0A%0D%0A' +
      encodeURIComponent($('#fm').value) +
      '%0D%0A%0D%0A' +
      encodeURIComponent($('#fn').value) +
      ' (' +
      encodeURIComponent($('#fe').value) +
      ')';
    $('#fs').textContent = 'Opening your email app to send this message.';
    location.href =
      'mailto:aflahpp777@gmail.com?subject=' +
      encodeURIComponent('Portfolio message from ' + $('#fn').value) +
      '&body=' +
      b;
  };

  if (!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);
  r.classList.add('gs');
  var S = function (t, s, e, extra) {
    var o = {
      trigger: t,
      start: s,
      end: e,
      scrub: 1,
    };
    for (var k in extra) o[k] = extra[k];
    return o;
  };

  gsap.to('.prog', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: d.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.2,
    },
  });
  gsap.fromTo(
    '.tick div',
    {
      xPercent: 0,
    },
    {
      xPercent: -48,
      ease: 'none',
      scrollTrigger: {
        trigger: d.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
      },
    },
  );

  gsap
    .timeline({
      scrollTrigger: S('#hero', 'top top', '+=110%', {
        pin: true,
      }),
    })
    .to(
      'h1 .ln:nth-child(1)',
      {
        xPercent: -30,
        ease: 'none',
      },
      0,
    )
    .to(
      'h1 .ln:nth-child(2)',
      {
        xPercent: 30,
        ease: 'none',
      },
      0,
    )
    .to(
      '.hx,.hint,.tag',
      {
        y: -80,
        opacity: 0,
        ease: 'none',
      },
      0,
    )
    .to(
      '.blob',
      {
        rotation: 220,
        scale: 1.7,
        ease: 'none',
      },
      0,
    )
    .to(
      '.wipe',
      {
        clipPath: 'ellipse(160% 160% at 50% 100%)',
        ease: 'none',
      },
      0.25,
    );

  var st = $('.stm');
  st.innerHTML = st.textContent
    .trim()
    .split(/\s+/)
    .map(function (w) {
      return '<span>' + w + '</span>';
    })
    .join(' ');
  gsap.to('.stm span', {
    opacity: 1,
    stagger: 0.12,
    ease: 'none',
    scrollTrigger: S('#stmt', 'top top', '+=160%', {
      pin: true,
    }),
  });

  $$('#about h2,#work h2,#projects h2,#nums h2,footer h2').forEach(function (h, i) {
    gsap.fromTo(
      h,
      {
        xPercent: i % 2 ? 25 : -25,
        opacity: 0.1,
      },
      {
        xPercent: 0,
        opacity: 1,
        ease: 'none',
        scrollTrigger: S(h, 'top 100%', 'top 55%'),
      },
    );
  });

  $$('.fact').forEach(function (f, i) {
    var rr = +f.dataset.r;
    gsap.fromTo(
      f,
      {
        x: i % 2 ? 260 : -260,
        rotation: rr * 18,
        opacity: 0,
      },
      {
        x: 0,
        rotation: rr,
        opacity: 1,
        ease: 'none',
        scrollTrigger: S(f, 'top 100%', 'top 62%'),
      },
    );
  });
  gsap.fromTo(
    '.aboutgrid>div:first-child',
    {
      y: 90,
    },
    {
      y: -30,
      ease: 'none',
      scrollTrigger: S('.aboutgrid', 'top 100%', 'bottom 20%'),
    },
  );

  gsap.fromTo(
    '.panel',
    {
      scale: 0.88,
      borderRadius: 140,
    },
    {
      scale: 1,
      borderRadius: 48,
      ease: 'none',
      scrollTrigger: S('#skills', 'top 100%', 'top top'),
    },
  );
  var tr = $('.track');
  var hs = gsap.to(tr, {
    x: function () {
      return -(tr.scrollWidth - innerWidth + 16);
    },
    ease: 'none',
    scrollTrigger: S(
      '#skills',
      'top top',
      function () {
        return '+=' + tr.scrollWidth;
      },
      {
        pin: true,
        invalidateOnRefresh: true,
      },
    ),
  });
  $$('.sk').forEach(function (k, i) {
    gsap.fromTo(
      k,
      {
        rotation: i % 2 ? 9 : -9,
        y: i % 2 ? 60 : -30,
      },
      {
        rotation: i % 2 ? -2 : 2,
        y: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: k,
          containerAnimation: hs,
          start: 'left 105%',
          end: 'left 45%',
          scrub: true,
        },
      },
    );
  });

  var wc = $$('.wc');
  gsap.set(wc.slice(1), {
    yPercent: 118,
    rotation: 6,
  });
  var wt = gsap.timeline({
    scrollTrigger: S('#work', 'top top', '+=240%', {
      pin: true,
    }),
  });
  wc.slice(1).forEach(function (cd, i) {
    wt.to(cd, {
      yPercent: 0,
      rotation: 0,
      duration: 1,
      ease: 'power2.out',
    }).to(
      wc[i],
      {
        scale: 0.93,
        yPercent: -5,
        rotation: -2,
        duration: 1,
        ease: 'none',
      },
      '<',
    );
  });

  $$('.pj').forEach(function (pj, i) {
    var rr = +pj.dataset.r;
    gsap.fromTo(
      pj,
      {
        y: i % 2 ? 190 : 110,
        rotation: rr * 6,
      },
      {
        y: i % 2 ? -20 : 0,
        rotation: rr,
        ease: 'none',
        scrollTrigger: S(pj, 'top 105%', 'top 45%'),
      },
    );
  });

  gsap.fromTo(
    '#nums',
    {
      y: 120,
      borderRadius: 140,
    },
    {
      y: 0,
      borderRadius: 48,
      ease: 'none',
      scrollTrigger: S('#nums', 'top 100%', 'top 45%'),
    },
  );
  $$('#nums b').forEach(function (b) {
    var n = +b.dataset.n,
      o = {
        v: 0,
      };
    gsap.to(o, {
      v: n,
      ease: 'none',
      scrollTrigger: S('#nums', 'top 70%', 'top 15%'),
      onUpdate: function () {
        var v = Math.round(o.v);
        b.textContent = v + (v >= n ? b.dataset.s : '');
      },
    });
  });

  gsap.fromTo(
    'footer',
    {
      borderTopLeftRadius: 140,
      borderTopRightRadius: 140,
    },
    {
      borderTopLeftRadius: 48,
      borderTopRightRadius: 48,
      ease: 'none',
      scrollTrigger: S('footer', 'top 100%', 'top 40%'),
    },
  );
  gsap.fromTo(
    '.cgrid>*',
    {
      y: 80,
      opacity: 0,
    },
    {
      y: 0,
      opacity: 1,
      stagger: 0.1,
      ease: 'none',
      scrollTrigger: S('.cgrid', 'top 100%', 'top 60%'),
    },
  );
  if (d.fonts && d.fonts.ready)
    d.fonts.ready.then(function () {
      ScrollTrigger.refresh();
    });
  addEventListener('load', function () {
    ScrollTrigger.refresh();
  });
})();
