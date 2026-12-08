(function () {
  function gen(size, inv) {
    var c = document.createElement('canvas');
    c.width = c.height = size;
    var ctx = c.getContext('2d');
    var s = 0xABCDE123;
    var rng = function () { s ^= s << 13; s ^= s >> 17; s ^= s << 5; return (s >>> 0) / 0x100000000; };
    var ink = inv ? '#f4f2ed' : '#0d0d0d';
    ctx.fillStyle = inv ? '#0d0d0d' : '#ffffff';
    ctx.fillRect(0, 0, size, size);
    ctx.lineCap = 'butt';
    ctx.lineJoin = 'miter';

    // Dense letter-fragment strokes
    for (var i = 0; i < 2800; i++) {
      var x = rng() * size, y = rng() * size, sz = 5 + rng() * 22, lw = 0.5 + rng() * 3.5;
      var t = Math.floor(rng() * 10);
      ctx.save(); ctx.translate(x, y); ctx.rotate(rng() * Math.PI * 2);
      ctx.lineWidth = lw; ctx.strokeStyle = ink; ctx.beginPath();
      if (t === 0) { ctx.moveTo(-sz, 0); ctx.lineTo(sz, 0); }
      else if (t === 1) { ctx.moveTo(0, -sz); ctx.lineTo(0, sz); }
      else if (t === 2) { ctx.moveTo(-sz, -sz); ctx.lineTo(sz, sz); }
      else if (t === 3) { ctx.moveTo(-sz, -sz); ctx.lineTo(sz, -sz); ctx.lineTo(-sz, sz); ctx.lineTo(sz, sz); }
      else if (t === 4) { ctx.moveTo(-sz, 0); ctx.lineTo(sz, 0); ctx.moveTo(0, 0); ctx.lineTo(0, -sz); }
      else if (t === 5) { ctx.moveTo(-sz, -sz); ctx.lineTo(-sz, sz); ctx.lineTo(sz, sz); }
      else if (t === 6) { ctx.moveTo(-sz, -sz); ctx.lineTo(sz, -sz); ctx.moveTo(0, -sz); ctx.lineTo(0, sz); }
      else if (t === 7) { ctx.moveTo(-sz, sz); ctx.lineTo(-sz, -sz); ctx.lineTo(sz, sz); ctx.lineTo(sz, -sz); }
      else if (t === 8) { ctx.moveTo(-sz, -sz); ctx.lineTo(-sz, sz); ctx.moveTo(sz, -sz); ctx.lineTo(sz, sz); ctx.moveTo(-sz, 0); ctx.lineTo(sz, 0); }
      else { ctx.moveTo(-sz / 2, -sz); ctx.lineTo(sz / 2, sz); }
      ctx.stroke(); ctx.restore();
    }

    // Bold diagonal slashes
    for (var i = 0; i < 320; i++) {
      var x = rng() * size, y = rng() * size, sz = 15 + rng() * 55;
      ctx.save(); ctx.translate(x, y); ctx.rotate(rng() * Math.PI * 2);
      ctx.lineWidth = 5 + rng() * 14; ctx.strokeStyle = ink;
      ctx.beginPath(); ctx.moveTo(-sz / 2, 0); ctx.lineTo(sz / 2, 0); ctx.stroke(); ctx.restore();
    }

    // Solid polygonal chunks
    for (var i = 0; i < 130; i++) {
      var x = rng() * size, y = rng() * size, sz = 8 + rng() * 28;
      ctx.save(); ctx.translate(x, y); ctx.rotate(rng() * Math.PI);
      ctx.fillStyle = ink; ctx.beginPath();
      var n = 3 + Math.floor(rng() * 4);
      for (var p = 0; p < n; p++) {
        var a = (p / n) * Math.PI * 2 + rng() * 0.7;
        var r = sz * (0.4 + rng() * 0.6);
        p === 0 ? ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath(); ctx.fill(); ctx.restore();
    }

    return c.toDataURL();
  }

  window.GFX = {
    light: gen(700, false),
    dark: gen(700, true)
  };
})();
