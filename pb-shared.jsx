// ─── STAR ──────────────────────────────────────────────────────────────────
function useViewportWidth() {
  var [width, setWidth] = React.useState(function () {
    return typeof window === 'undefined' ? 1200 : window.innerWidth;
  });
  React.useEffect(function () {
    var onResize = function () { setWidth(window.innerWidth); };
    window.addEventListener('resize', onResize);
    return function () { window.removeEventListener('resize', onResize); };
  }, []);
  return width;
}

function Star({ size, color, opacity, strokeWidth }) {
  size = size || 80; color = color || 'currentColor'; opacity = opacity || 1; strokeWidth = strokeWidth || 3;
  var pts = Array.from({ length: 10 }, function (_, i) {
    var r = i % 2 === 0 ? 1 : 0.382;
    var a = (i * Math.PI / 5) - Math.PI / 2;
    return (50 + 48 * r * Math.cos(a)) + ',' + (50 + 48 * r * Math.sin(a));
  }).join(' ');
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: 'block', opacity: opacity }}>
      <polygon points={pts} fill="none" stroke={color} strokeWidth={strokeWidth} />
    </svg>
  );
}

// ─── PB LOGO ───────────────────────────────────────────────────────────────
function PBLogo({ light }) {
  var brd = light ? 'rgba(244,242,237,0.55)' : 'rgba(13,13,13,0.5)';
  var col = light ? '#f4f2ed' : '#0d0d0d';
  return (
    <div style={{ border: '1.5px solid ' + brd, padding: '3px 11px 2px', display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1, gap: 0 }}>
      <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 8, letterSpacing: 5, color: col, fontWeight: 500 }}>TEAM</span>
      <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 900, color: col, lineHeight: 1 }}>PB</span>
    </div>
  );
}

// ─── PAGE NAV ──────────────────────────────────────────────────────────────
function PageNav({ active }) {
  var [scrolled, setScrolled] = React.useState(false);
  var vw = useViewportWidth();
  var isMobile = vw <= 640;
  var isTablet = vw <= 900;
  React.useEffect(function () {
    var h = function () { setScrolled(window.scrollY > 60); };
    window.addEventListener('scroll', h);
    return function () { window.removeEventListener('scroll', h); };
  }, []);
  var links = [
    ['О НАС', 'TEAM PB.html#about'],
    ['ТРЕНИРОВКИ', 'programs.html'],
    ['РАСПИСАНИЕ', 'TEAM PB.html#schedule'],
    ['КОМАНДА', 'team.html'],
    ['ФОТОАЛЬБОМ', 'fotoalbom.html'],
    ['КОНТАКТЫ', 'contact.html'],
  ];
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? '#0d0d0d' : 'rgba(13,13,13,0.85)',
      backdropFilter: scrolled ? 'none' : 'blur(12px)',
      height: 60, display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', padding: isMobile ? '0 20px' : (isTablet ? '0 24px' : '0 48px'),
      borderBottom: '1px solid rgba(244,242,237,0.07)', transition: 'background 0.3s'
    }}>
      <a href="TEAM PB.html" style={{ textDecoration: 'none' }}><PBLogo light /></a>
      <ul style={{ display: isMobile ? 'none' : 'flex', gap: isTablet ? 14 : 32, listStyle: 'none', alignItems: 'center' }}>
        {links.map(function (item) {
          var label = item[0], href = item[1];
          var isActive = active === label;
          return (
            <li key={label}>
              <a href={href} style={{
                fontFamily: "'Unbounded',sans-serif", fontSize: 8.5, fontWeight: 700, letterSpacing: 2,
                color: isActive ? '#f4f2ed' : 'rgba(244,242,237,0.5)', textDecoration: 'none',
                transition: 'color 0.2s', borderBottom: isActive ? '1.5px solid rgba(244,242,237,0.6)' : '1.5px solid transparent', paddingBottom: 2
              }}
                onMouseEnter={function (e) { e.target.style.color = '#f4f2ed'; }}
                onMouseLeave={function (e) { if (!isActive) e.target.style.color = 'rgba(244,242,237,0.5)'; }}
              >{label}</a>
            </li>
          );
        })}
      </ul>
      <a href="contact.html" style={{
        fontFamily: "'Unbounded',sans-serif", fontSize: 8.5, fontWeight: 700, letterSpacing: 2,
        background: '#f4f2ed', color: '#0d0d0d', border: '1.5px solid #f4f2ed',
        padding: isMobile ? '9px 14px' : '9px 20px', textDecoration: 'none', display: 'inline-block', transition: 'all 0.2s'
      }}
        onMouseEnter={function (e) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#f4f2ed'; }}
        onMouseLeave={function (e) { e.currentTarget.style.background = '#f4f2ed'; e.currentTarget.style.color = '#0d0d0d'; }}
      >ЗАПИСАТЬСЯ</a>
    </nav>
  );
}

// ─── PAGE HERO ─────────────────────────────────────────────────────────────
function PageHero({ title, subtitle, light }) {
  var bg = light ? window.GFX.light : window.GFX.dark;
  var textColor = light ? '#0d0d0d' : '#f4f2ed';
  var subColor = light ? 'rgba(13,13,13,0.42)' : 'rgba(244,242,237,0.38)';
  return (
    <section style={{
      height: '42vh', minHeight: 280, position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end',
      padding: '0 60px 52px', background: light ? '#f4f2ed' : '#0d0d0d'
    }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(' + bg + ')', backgroundSize: '480px 480px', backgroundRepeat: 'repeat', opacity: light ? 0.1 : 0.32 }}></div>
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        {subtitle && <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 10, letterSpacing: 6, color: subColor, fontWeight: 500, marginBottom: 14 }}>{subtitle}</p>}
        <h1 style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 'clamp(40px,7vw,96px)', fontWeight: 900, color: textColor, lineHeight: 1 }}>{title}</h1>
      </div>
    </section>
  );
}

// ─── SITE TICKER ───────────────────────────────────────────────────────────
function SharedTicker() {
  var words = ['PERSONAL BEST', 'TEAM PB', 'POZDIEV & BOGDANOVA', 'СПОРТИВНЫЙ КОМПЛЕКС'];
  var items = [...words, ...words, ...words, ...words];
  return (
    <div style={{ background: '#0d0d0d', overflow: 'hidden', padding: '13px 0', borderTop: '1px solid rgba(244,242,237,0.08)', borderBottom: '1px solid rgba(244,242,237,0.08)' }}>
      <div style={{ display: 'flex', whiteSpace: 'nowrap', animation: 'ticker 28s linear infinite' }}>
        {[...items, ...items].map(function (w, i) {
          return <span key={i} style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 3, color: i % 2 === 0 ? '#f4f2ed' : 'rgba(244,242,237,0.22)', padding: '0 28px' }}>{w} <span style={{ color: 'rgba(244,242,237,0.18)' }}>·</span></span>;
        })}
      </div>
    </div>
  );
}

// ─── SITE FOOTER ───────────────────────────────────────────────────────────
function SiteFooter() {
  return (
    <footer style={{ background: '#0d0d0d', padding: '44px 56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
      <a href="TEAM PB.html" style={{ textDecoration: 'none' }}><PBLogo light /></a>
      <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 11, color: 'rgba(244,242,237,0.28)', letterSpacing: 1 }}>© 2026 TEAM PB · PERSONAL BEST</span>
      <div style={{ display: 'flex', gap: 24 }}>
        {['INSTAGRAM', 'TELEGRAM', 'VK'].map(function (s) {
          return <a key={s} href="#" style={{ fontFamily: "'Inter',sans-serif", fontSize: 11, color: 'rgba(244,242,237,0.28)', textDecoration: 'none', letterSpacing: 1, transition: 'color 0.2s' }}
            onMouseEnter={function (e) { e.target.style.color = '#f4f2ed'; }}
            onMouseLeave={function (e) { e.target.style.color = 'rgba(244,242,237,0.28)'; }}
          >{s}</a>;
        })}
      </div>
    </footer>
  );
}

Object.assign(window, { useViewportWidth, Star, PBLogo, PageNav, PageHero, SharedTicker, SiteFooter });
