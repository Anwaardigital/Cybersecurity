/* CyberSec Hub share picture maker: WhatsApp status (1080x1920) + square (1080x1080).
   Drawn on canvas with the skull mascot, name and score. No emoji. */
(function () {
  'use strict';
  var SITE = 'cybersechub.anwaardigital.com';
  var PAGE = 'https://cybersechub.anwaardigital.com/';
  function draw(canvas, w, h, opts, img) {
    canvas.width = w; canvas.height = h;
    var c = canvas.getContext('2d');
    c.fillStyle = '#050505'; c.fillRect(0, 0, w, h);
    var g = c.createRadialGradient(w / 2, h * 0.38, 60, w / 2, h * 0.38, w * 0.75);
    g.addColorStop(0, 'rgba(255,42,42,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#ff2a2a'; c.lineWidth = 10;
    c.strokeRect(28, 28, w - 56, h - 56);
    c.strokeStyle = 'rgba(255,42,42,.4)'; c.lineWidth = 3;
    c.strokeRect(52, 52, w - 104, h - 104);
    var cy = h * (h > w ? 0.30 : 0.34);
    if (img) {
      var s = Math.min(w * 0.52, 560);
      c.save();
      c.beginPath(); c.arc(w / 2, cy, s / 2, 0, Math.PI * 2); c.clip();
      c.drawImage(img, w / 2 - s / 2, cy - s / 2, s, s);
      c.restore();
      c.beginPath(); c.arc(w / 2, cy, s / 2, 0, Math.PI * 2);
      c.strokeStyle = '#ff2a2a'; c.lineWidth = 8; c.stroke();
    }
    c.textAlign = 'center';
    var y = cy + Math.min(w * 0.52, 560) / 2 + 90;
    c.fillStyle = '#ff2a2a'; c.font = '900 54px Arial';
    c.fillText('CYBERSEC HUB', w / 2, y); y += 86;
    c.fillStyle = '#ffffff'; c.font = '900 ' + (w > 900 ? 72 : 60) + 'px Arial';
    wrap(c, opts.title || 'CHALLENGE COMPLETED', w / 2, y, w - 180, 82);
    y += 150;
    if (opts.name) { c.font = '700 56px Arial'; c.fillStyle = '#ffd9d9'; c.fillText(opts.name, w / 2, y); y += 92; }
    if (opts.score) {
      c.font = '900 130px Arial'; c.fillStyle = '#ffffff';
      c.fillText(opts.score, w / 2, y + 60); y += 190;
    }
    if (opts.line) { c.font = '600 46px Arial'; c.fillStyle = '#ffb3b3'; c.fillText(opts.line, w / 2, y); y += 80; }
    c.font = '700 44px Arial'; c.fillStyle = '#ff2a2a';
    c.fillText(SITE, w / 2, h - 110);
    c.font = '600 36px Arial'; c.fillStyle = '#cccccc';
    c.fillText('Learn cybersecurity free. No signup.', w / 2, h - 58);
  }
  function wrap(c, text, x, y, maxW, lh) {
    var words = String(text).split(' '), line = '', yy = y;
    for (var i = 0; i < words.length; i++) {
      var t = line ? line + ' ' + words[i] : words[i];
      if (c.measureText(t).width > maxW && line) { c.fillText(line, x, yy); yy += lh; line = words[i]; }
      else line = t;
    }
    if (line) c.fillText(line, x, yy);
  }
  function shareLinks(text) {
    var u = encodeURIComponent(PAGE), t = encodeURIComponent(text + ' ' + PAGE);
    return [
      ['WhatsApp', 'https://wa.me/?text=' + t, '#128c4a'],
      ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + u, '#1877f2'],
      ['Messenger', 'https://www.facebook.com/dialog/send?link=' + u + '&app_id=291494419107518&redirect_uri=' + u, '#7b2ff7'],
      ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + u, '#0a66c2'],
      ['Twitter / X', 'https://twitter.com/intent/tweet?text=' + t, '#111111'],
      ['Telegram', 'https://t.me/share/url?url=' + u + '&text=' + encodeURIComponent(text), '#229ed9']
    ];
  }
  window.HubShare = {
    mount: function (el, opts) {
      if (!el) return;
      opts = opts || {};
      el.innerHTML =
        '<label>Your name (for the picture)</label>' +
        '<input class="hub-input" id="hsName" maxlength="28" placeholder="e.g. Ahmed">' +
        '<button class="hub-btn" type="button" id="hsMake">Make my share picture</button>' +
        '<div id="hsOut"></div>';
      var out = el.querySelector('#hsOut');
      el.querySelector('#hsMake').addEventListener('click', function () {
        var name = (el.querySelector('#hsName').value || '').trim();
        var o = { title: opts.title, line: opts.line, score: opts.score, name: name };
        var img = new Image();
        img.onload = function () { render(o, img); };
        img.onerror = function () { render(o, null); };
        img.src = window.HUB_MASCOT || '/exams/mascot.jpg';
        if (window.HubSFX) window.HubSFX.success();
      });
      function render(o, img) {
        var text = (o.title || 'CyberSec Hub') + (o.score ? ' — ' + o.score : '') +
          ' on CyberSec Hub. Learn cybersecurity free:';
        var links = shareLinks(text).map(function (l) {
          return '<a target="_blank" rel="noopener" style="background:' + l[2] + '" href="' + l[1] + '">' + l[0] + '</a>';
        }).join('');
        out.innerHTML =
          '<h3>WhatsApp status size</h3><canvas class="hub-canvas" id="hsStatus"></canvas>' +
          '<br><button class="hub-btn" type="button" id="hsDl1">Download status picture</button>' +
          '<button class="hub-btn ghost" type="button" id="hsShare1">Share picture</button>' +
          '<h3>Facebook / Instagram / LinkedIn size</h3><canvas class="hub-canvas" id="hsSquare"></canvas>' +
          '<br><button class="hub-btn" type="button" id="hsDl2">Download square picture</button>' +
          '<button class="hub-btn ghost" type="button" id="hsShare2">Share picture</button>' +
          '<p>For Instagram: download the square picture, then post it from the Instagram app.</p>' +
          '<div class="hub-share">' + links + '</div>';
        var c1 = out.querySelector('#hsStatus'), c2 = out.querySelector('#hsSquare');
        draw(c1, 1080, 1920, o, img);
        draw(c2, 1080, 1080, o, img);
        function dl(canvas, name) {
          var a = document.createElement('a');
          a.download = name; a.href = canvas.toDataURL('image/png'); a.click();
        }
        function share(canvas, name) {
          canvas.toBlob(function (blob) {
            var file = new File([blob], name, { type: 'image/png' });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
              navigator.share({ files: [file], title: 'CyberSec Hub', text: text });
            } else { dl(canvas, name); }
          }, 'image/png');
        }
        out.querySelector('#hsDl1').onclick = function () { dl(c1, 'cybersechub-status.png'); };
        out.querySelector('#hsDl2').onclick = function () { dl(c2, 'cybersechub-square.png'); };
        out.querySelector('#hsShare1').onclick = function () { share(c1, 'cybersechub-status.png'); };
        out.querySelector('#hsShare2').onclick = function () { share(c2, 'cybersechub-square.png'); };
      }
    }
  };
})();
