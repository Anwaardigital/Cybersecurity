/* CyberSec Hub FX: skull identity, holographic opening, terminal code, futuristic sounds.
   Sounds are synthesized with WebAudio (no copyrighted audio) and only play after a user click. */
(function () {
  'use strict';
  if (window.__hubFx) return; window.__hubFx = true;
  var MASCOT = window.HUB_MASCOT || '/exams/mascot.svg';
  var soundOn = true;
  try { soundOn = localStorage.getItem('hub_sound') !== 'off'; } catch (e) {}
  var AC = null;
  function ctx() {
    if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    if (AC && AC.state === 'suspended') AC.resume();
    return AC;
  }
  function tone(f1, f2, dur, type, vol, delay) {
    if (!soundOn) return; var ac = ctx(); if (!ac) return;
    var t = ac.currentTime + (delay || 0);
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f1, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(f2, 1), t + dur);
    g.gain.setValueAtTime(vol || 0.08, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, vol, delay) {
    if (!soundOn) return; var ac = ctx(); if (!ac) return;
    var t = ac.currentTime + (delay || 0);
    var len = Math.floor(ac.sampleRate * dur);
    var buf = ac.createBuffer(1, len, ac.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = ac.createBufferSource(); src.buffer = buf;
    var f = ac.createBiquadFilter(); f.type = 'bandpass';
    f.frequency.setValueAtTime(400, t);
    f.frequency.exponentialRampToValueAtTime(3200, t + dur);
    var g = ac.createGain(); g.gain.value = vol || 0.05;
    src.connect(f); f.connect(g); g.connect(ac.destination); src.start(t);
  }
  var SFX = {
    click: function () { tone(1800, 900, 0.09, 'square', 0.045); tone(2400, 2400, 0.03, 'sine', 0.03, 0.02); },
    open: function () { noise(0.55, 0.06); tone(220, 880, 0.55, 'sawtooth', 0.025); },
    type: function () { for (var i = 0; i < 7; i++) tone(1200 + Math.random() * 900, 700, 0.035, 'square', 0.028, i * 0.09); },
    success: function () { tone(660, 660, 0.14, 'sine', 0.07); tone(880, 880, 0.14, 'sine', 0.07, 0.13); tone(1320, 1320, 0.22, 'sine', 0.08, 0.26); },
    wrong: function () { tone(320, 140, 0.25, 'sawtooth', 0.05); }
  };
  window.HubSFX = SFX;

  /* progress store */
  function get(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  window.HubFX = {
    points: function () { return get('hub_points', 0); },
    addPoints: function (n) { var p = get('hub_points', 0) + n; set('hub_points', p); return p; },
    get: get, set: set
  };

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }
  ready(function () {
    var wm=document.createElement('style');
    wm.textContent='body::before{background-image:url("'+MASCOT+'")!important}';
    document.head.appendChild(wm);
    document.querySelectorAll('img[src*="mascot.jpg"]').forEach(function(im){im.src=MASCOT;});
    /* skull in header/nav brand */
    var brand = document.querySelector('nav a, header a, .logo, .brand');
    if (brand && !brand.querySelector('.hub-skull-badge')) {
      var img = document.createElement('img');
      img.src = MASCOT; img.alt = 'CyberSec Hub skull'; img.className = 'hub-skull-badge';
      brand.insertBefore(img, brand.firstChild);
    }
    /* floating skull home + sound toggle on every page */
    if (!document.getElementById('hubSkullHome')) {
      var a = document.createElement('a');
      a.id = 'hubSkullHome'; a.href = '/'; a.title = 'CyberSec Hub home';
      a.innerHTML = '<img src="' + MASCOT + '" alt="CyberSec Hub skull">';
      document.body.appendChild(a);
    }
    if (!document.getElementById('hubSoundBtn')) {
      var b = document.createElement('button');
      b.id = 'hubSoundBtn'; b.type = 'button';
      b.textContent = soundOn ? 'Sound: ON' : 'Sound: OFF';
      b.addEventListener('click', function () {
        soundOn = !soundOn;
        try { localStorage.setItem('hub_sound', soundOn ? 'on' : 'off'); } catch (e) {}
        b.textContent = soundOn ? 'Sound: ON' : 'Sound: OFF';
        if (soundOn) SFX.click();
      });
      document.body.appendChild(b);
    }
    /* holographic overlay */
    var holo = document.createElement('div');
    holo.id = 'hubHolo';
    holo.innerHTML = '<div class="frame"><div class="scan"></div>' +
      '<img class="sk" src="' + MASCOT + '" alt="CyberSec Hub skull">' +
      '<h3 id="hubHoloTitle">Opening...</h3><p>skull@cybersechub: ~/terminal</p>' +
      '<div id="hubTerm"></div></div>';
    document.body.appendChild(holo);

    var COLORS = ['#39ff6a', '#37c8ff', '#ffe14d', '#ff5fd2', '#ff2a2a', '#b6ff5e'];
    var LINES = [
      '$ whoami', 'skull_defender', '$ nmap -sV target.lab', 'PORT 443/tcp open https',
      '$ hydra --check password-policy', '[+] strong password policy found',
      '$ sudo ./defend.sh --hologram', '[OK] firewall rules loaded',
      '$ grep -r "phishing" ./inbox', '[!] 3 suspicious links blocked',
      '$ openssl s_client -connect hub:443', 'Verify return code: 0 (ok)',
      '$ ./mission --start', '[+] access granted. stay ethical.'
    ];
    var navigating = false;
    function openHolo(title, url) {
      if (navigating) return; navigating = true;
      SFX.click(); SFX.open(); SFX.type();
      document.getElementById('hubHoloTitle').textContent = title || 'Opening...';
      var term = document.getElementById('hubTerm'); term.innerHTML = '';
      holo.classList.add('on');
      var i = 0;
      var iv = setInterval(function () {
        if (i >= LINES.length) { clearInterval(iv); return; }
        var s = document.createElement('div');
        s.textContent = LINES[i];
        s.style.color = COLORS[i % COLORS.length];
        term.appendChild(s); i++;
      }, 55);
      setTimeout(function () { SFX.success(); window.location.href = url; }, 950);
    }
    window.HubFX.openHolo = openHolo;

    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('button') : null;
      if (btn && btn.id !== 'hubSoundBtn') SFX.click();
      var link = e.target.closest ? e.target.closest('a[href]') : null;
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;
      var href = link.getAttribute('href') || '';
      if (!href || href.charAt(0) === '#' || href.indexOf('mailto:') === 0 ||
          href.indexOf('tel:') === 0 || href.indexOf('javascript:') === 0) return;
      var url;
      try { url = new URL(link.href, window.location.href); } catch (err) { return; }
      if (url.host !== window.location.host) return;
      if (url.pathname === window.location.pathname && url.hash) return;
      e.preventDefault();
      openHolo((link.textContent || 'Opening').trim().slice(0, 60), url.href);
    }, true);

    /* certificate page: add share-card section */
    if (/certificate\.html$/.test(window.location.pathname) && window.HubShare) {
      var sec = document.createElement('section');
      sec.className = 'hub-page';
      sec.innerHTML = '<div class="hub-panel"><h2>Share your certificate</h2>' +
        '<p>Make your skull share picture and post it on WhatsApp status, Facebook, Instagram, LinkedIn, Messenger or Twitter.</p>' +
        '<div id="hubCertShare"></div></div>';
      document.body.appendChild(sec);
      window.HubShare.mount(document.getElementById('hubCertShare'), {
        title: 'CERTIFICATE EARNED', line: '15 exams passed', score: '15/15'
      });
    }
  });
})();
