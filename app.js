(function () {
  var DATA = window.APP_DATA || [];
  var app = document.getElementById('app');
  var PLATFORM = 'https://sites.google.com/view/mr-ayman-lessons';

  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function numOf(lesson, i) {
    var m = String(lesson.num || '').match(/[٠-٩0-9]+/);
    return m ? m[0] : ar(i + 1);
  }
  var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
  var BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
  var PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
  var BOOK = '<svg viewBox="0 0 24 24" fill="none" stroke="#0d5c46" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 016.5 3H19v15H6.5A2.5 2.5 0 004 20.5z"/><path d="M4 20.5A2.5 2.5 0 016.5 18H19v3H6.5A2.5 2.5 0 014 20.5z"/><path d="M9 7h6M9 10.5h4"/></svg>';
  var PYR = '<svg viewBox="0 0 120 100" fill="#ffffff"><path d="M60 6L112 88H8z"/><path d="M60 6L78 88H42z" fill="#ffffff" opacity=".45"/></svg>';

  function route() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var p = h.split('/').filter(Boolean);
    if (p[0] === 'g' && DATA[+p[1]]) return { name: 'grade', gi: +p[1] };
    if (p[0] === 'l' && DATA[+p[1]] && DATA[+p[1]].lessons[+p[2]]) return { name: 'lesson', gi: +p[1], li: +p[2] };
    return { name: 'home' };
  }

  function home() {
    var total = DATA.reduce(function (s, g) { return s + g.lessons.length; }, 0);
    return '<div class="screen">' +
      '<header class="hero">' +
        '<div class="sun"></div><div class="pyr">' + PYR + '</div>' +
        '<div class="brand">' +
          '<div class="mark">' + BOOK + '</div>' +
          '<div><h1>مستر أيمن حمدي</h1><p>دروس الدراسات الاجتماعية — ابتدائي وإعدادي</p></div>' +
        '</div>' +
        '<div class="pills"><span class="pill">' + ar(DATA.length) + ' صفوف</span>' +
        '<span class="pill">' + ar(total) + ' درس</span><span class="pill">مجانًا</span></div>' +
      '</header>' +
      '<div class="section"><h2>اختار صفك</h2><p class="sub">دوس على الصف تشوف دروسه</p>' +
        '<div class="grades">' + DATA.map(function (g, i) {
          return '<a class="gcard" href="#/g/' + i + '">' +
            '<div class="top"><span class="idx">' + ar(i + 1) + '</span><span class="arrow">' + CHEV + '</span></div>' +
            '<div><div class="gname">' + esc(g.grade) + '</div>' +
            '<div class="gcount">' + ar(g.lessons.length) + ' درس</div></div>' +
          '</a>';
        }).join('') + '</div>' +
      '</div>' +
      '<div class="home-foot"><a href="' + PLATFORM + '" target="_blank" rel="noopener">كل الدروس على المنصة</a></div>' +
    '</div>';
  }

  function grade(gi) {
    var g = DATA[gi];
    return '<div class="screen">' +
      '<div class="topbar"><button class="back" onclick="history.length>1?history.back():location.hash=\'#/\'">' + BACK + '</button>' +
        '<div class="tb-text"><div class="tb-title">' + esc(g.grade) + '</div>' +
        '<div class="tb-sub">' + ar(g.lessons.length) + ' درس</div></div></div>' +
      '<div class="lessons">' + g.lessons.map(function (l, i) {
        return '<a class="lrow" href="#/l/' + gi + '/' + i + '">' +
          '<span class="lnum">' + numOf(l, i) + '</span>' +
          '<span class="lbody"><span class="lt">' + esc(l.title) + '</span>' +
          '<span class="lm">شرح الدرس وأسئلة مراجعة</span></span>' +
          '<span class="chev">' + CHEV + '</span>' +
        '</a>';
      }).join('') + '</div>' +
    '</div>';
  }

  function lesson(gi, li) {
    var g = DATA[gi], l = g.lessons[li];
    var prev = li > 0, next = li < g.lessons.length - 1;
    return '<div class="screen">' +
      '<div class="topbar"><button class="back" onclick="history.length>1?history.back():location.hash=\'#/g/' + gi + '\'">' + BACK + '</button>' +
        '<div class="tb-text"><div class="tb-title">' + esc(g.grade) + '</div>' +
        '<div class="tb-sub">درس ' + numOf(l, li) + ' من ' + ar(g.lessons.length) + '</div></div></div>' +
      '<div class="lhero"><div class="video" id="player" data-src="' + esc(l.video) + '">' +
        (l.thumb ? '<img src="' + esc(l.thumb) + '" alt="" onerror="this.style.display=\'none\'">' : '') +
        '<div class="veil"></div>' +
        '<button class="play" aria-label="شغّل الفيديو">' + PLAY + '</button>' +
        '<span class="vlabel">شرح الدرس</span>' +
      '</div></div>' +
      '<div class="ltitle-wrap"><div class="crumb">' + esc(g.grade) + ' · درس ' + numOf(l, li) + '</div>' +
        '<h1>' + esc(l.title) + '</h1></div>' +
      '<div class="blocks">' +
        '<div class="card summary"><h2>ملخص الدرس</h2><p>' + esc(l.summary) + '</p></div>' +
        '<div class="card"><h2>أسئلة مراجعة</h2><div class="qa">' +
          l.questions.map(function (q, qi) {
            return '<div class="q"><div class="qt"><span class="qn">' + ar(qi + 1) + '.</span>' + esc(q.q) + '</div>' +
              '<details><summary>الإجابة</summary><div class="ans">' + esc(q.a) + '</div></details></div>';
          }).join('') +
        '</div></div>' +
        '<div class="pager">' +
          '<button ' + (prev ? '' : 'disabled ') + 'onclick="location.hash=\'#/l/' + gi + '/' + (li - 1) + '\'">الدرس اللي قبله<span class="pn">' + (prev ? esc(g.lessons[li - 1].title) : '—') + '</span></button>' +
          '<button ' + (next ? '' : 'disabled ') + 'onclick="location.hash=\'#/l/' + gi + '/' + (li + 1) + '\'">الدرس اللي بعده<span class="pn">' + (next ? esc(g.lessons[li + 1].title) : '—') + '</span></button>' +
        '</div>' +
        '<p class="note">الفيديو على <a href="' + esc(l.link || PLATFORM) + '" target="_blank" rel="noopener">جوجل درايف</a> — بيفتح بالنت. الملخص والأسئلة شغالين من غير نت.</p>' +
      '</div>' +
    '</div>';
  }

  function render() {
    var r = route();
    if (r.name === 'grade') app.innerHTML = grade(r.gi);
    else if (r.name === 'lesson') app.innerHTML = lesson(r.gi, r.li);
    else app.innerHTML = home();
    window.scrollTo(0, 0);
    var pl = document.getElementById('player');
    if (pl) {
      pl.querySelector('.play').addEventListener('click', function () {
        var src = pl.getAttribute('data-src');
        if (!src) return;
        pl.innerHTML = '<iframe src="' + src + '" allow="autoplay; encrypted-media" allowfullscreen></iframe>';
      });
    }
  }

  window.addEventListener('hashchange', render);
  render();

  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {});
  }
  function net() { document.getElementById('offline').hidden = navigator.onLine; }
  window.addEventListener('online', net); window.addEventListener('offline', net); net();
})();
