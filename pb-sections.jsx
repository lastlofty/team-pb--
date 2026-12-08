// ─── HELPERS ───────────────────────────────────────────────────────────────
function scrollToSection(id) {
  var el = document.getElementById(id);
  if (!el) return;
  var y = el.getBoundingClientRect().top + window.pageYOffset - 60;
  window.scrollTo({ top: y, behavior: 'smooth' });
}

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

// ─── STAR ──────────────────────────────────────────────────────────────────
function Star({ size = 80, color = 'currentColor', opacity = 1, strokeWidth = 3 }) {
  var pts = Array.from({ length: 10 }, function (_, i) {
    var r = i % 2 === 0 ? 1 : 0.382;
    var a = (i * Math.PI / 5) - Math.PI / 2;
    return (50 + 48 * r * Math.cos(a)) + ',' + (50 + 48 * r * Math.sin(a));
  }).join(' ');
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: 'block', opacity }}>
      <polygon points={pts} fill="none" stroke={color} strokeWidth={strokeWidth} />
    </svg>
  );
}

// ─── PB LOGO BOX ───────────────────────────────────────────────────────────
function PBLogo({ light }) {
  var brd = light ? 'rgba(244,242,237,0.55)' : 'rgba(13,13,13,0.5)';
  var col = light ? '#f4f2ed' : '#0d0d0d';
  return (
    <div style={{ border: '1.5px solid ' + brd, padding: '3px 11px 2px', display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1, cursor: 'pointer', gap: 0 }}>
      <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 8, letterSpacing: 5, color: col, fontWeight: 500 }}>TEAM</span>
      <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 900, color: col, lineHeight: 1 }}>PB</span>
    </div>
  );
}

// ─── NAV ───────────────────────────────────────────────────────────────────
function Nav() {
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
    ['О НАС', null, 'about'],
    ['ТРЕНИРОВКИ', 'programs.html', null],
    ['РАСПИСАНИЕ', null, 'schedule'],
    ['КОМАНДА', 'team.html', null],
    ['ФОТОАЛЬБОМ', 'fotoalbom.html', null],
    ['КОНТАКТЫ', 'contact.html', null],
  ];
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? '#0d0d0d' : 'rgba(13,13,13,0.8)',
      backdropFilter: scrolled ? 'none' : 'blur(12px)',
      height: 60, display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', padding: isMobile ? '0 20px' : (isTablet ? '0 24px' : '0 48px'),
      borderBottom: '1px solid rgba(244,242,237,0.07)',
      transition: 'background 0.3s'
    }}>
      <PBLogo light />
      <ul style={{ display: isMobile ? 'none' : 'flex', gap: isTablet ? 14 : 32, listStyle: 'none', alignItems: 'center' }}>
        {links.map(function (item) {
          var label = item[0], href = item[1], anchorId = item[2];
          return (
            <li key={label}>
              <a href={href || ('#' + anchorId)} onClick={href ? null : function (e) { e.preventDefault(); scrollToSection(anchorId); }}
                style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 8.5, fontWeight: 700, letterSpacing: 2, color: 'rgba(244,242,237,0.5)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={function (e) { e.target.style.color = '#f4f2ed'; }}
                onMouseLeave={function (e) { e.target.style.color = 'rgba(244,242,237,0.5)'; }}
              >{label}</a>
            </li>
          );
        })}
      </ul>
      <button onClick={function () { window.location.href = 'contact.html'; }} style={{
        fontFamily: "'Unbounded',sans-serif", fontSize: 8.5, fontWeight: 700, letterSpacing: 2,
        background: '#f4f2ed', color: '#0d0d0d', border: '1.5px solid #f4f2ed',
        padding: isMobile ? '9px 14px' : '9px 20px', cursor: 'pointer', transition: 'all 0.2s'
      }}
        onMouseEnter={function (e) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#f4f2ed'; }}
        onMouseLeave={function (e) { e.currentTarget.style.background = '#f4f2ed'; e.currentTarget.style.color = '#0d0d0d'; }}
      >ЗАПИСАТЬСЯ</button>
    </nav>
  );
}

// ─── HERO ──────────────────────────────────────────────────────────────────
function Hero() {
  var vw = useViewportWidth();
  var isMobile = vw <= 640;
  return (
    <section style={{ height: '100vh', minHeight: isMobile ? 620 : 700, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', padding: isMobile ? '0 20px' : 0 }}>
      {/* Graffiti tile bg */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(' + window.GFX.light + ')', backgroundSize: '480px 480px', backgroundRepeat: 'repeat' }}></div>
      {/* Ghost diagonal text */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, overflow: 'hidden', pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: "'Unbounded',sans-serif", fontWeight: 900, fontSize: 'clamp(60px,13vw,180px)', color: 'rgba(13,13,13,0.045)', whiteSpace: 'nowrap', transform: 'rotate(-11deg) translateY(10%)', letterSpacing: '-0.02em', userSelect: 'none' }}>PERSONAL BEST</span>
      </div>
      {/* Center logo box */}
      <div style={{ position: 'relative', zIndex: 2, background: '#fff', border: '3px solid #0d0d0d', padding: isMobile ? '30px 28px 28px' : '36px 56px 32px', width: isMobile ? '100%' : 'auto', maxWidth: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, textAlign: 'center' }}>
        <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 11, letterSpacing: isMobile ? 6 : 8, fontWeight: 500, color: '#0d0d0d' }}>TEAM</span>
        <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(80px,12vw,140px)', fontWeight: 900, color: '#0d0d0d', lineHeight: 0.82 }}>PB</span>
        <div style={{ width: '100%', height: 2, background: '#0d0d0d', margin: '10px 0 6px' }}></div>
        <span style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 9 : 10, letterSpacing: isMobile ? 3 : 6, fontWeight: 500, color: '#0d0d0d' }}>POZDIEV &amp; BOGDANOVA</span>
        <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 9, letterSpacing: isMobile ? 3 : 5, color: 'rgba(13,13,13,0.45)' }}>PERSONAL BEST</span>
      </div>
      {/* CTA */}
      <div style={{ position: 'absolute', bottom: isMobile ? 30 : 44, left: '50%', transform: 'translateX(-50%)', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: isMobile ? 'calc(100% - 40px)' : 'auto' }}>
        <button onClick={function () { window.location.href = 'programs.html'; }} style={{
          fontFamily: "'Unbounded',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 3,
          background: '#0d0d0d', color: '#f4f2ed', border: '2px solid #0d0d0d',
          padding: isMobile ? '15px 18px' : '15px 44px', width: isMobile ? '100%' : 'auto', cursor: 'pointer', transition: 'all 0.2s'
        }}
          onMouseEnter={function (e) { e.currentTarget.style.background = '#151515'; e.currentTarget.style.color = '#f4f2ed'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 18px rgba(13,13,13,0.2)'; }}
          onMouseLeave={function (e) { e.currentTarget.style.background = '#0d0d0d'; e.currentTarget.style.color = '#f4f2ed'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
        >НАЧАТЬ ТРЕНИРОВКИ</button>
        <button onClick={function () { window.history.replaceState(null, '', '#about'); scrollToSection('about'); }} style={{ fontFamily: "'Inter',sans-serif", fontSize: 9, letterSpacing: 3, color: '#0d0d0d', background: 'rgba(244,242,237,0.9)', border: '1px solid rgba(13,13,13,0.5)', padding: '10px 16px', cursor: 'pointer', transition: 'all 0.2s' }}
          onMouseEnter={function (e) { e.currentTarget.style.background = '#0d0d0d'; e.currentTarget.style.color = '#f4f2ed'; }}
          onMouseLeave={function (e) { e.currentTarget.style.background = 'rgba(244,242,237,0.9)'; e.currentTarget.style.color = '#0d0d0d'; }}
        >↓ УЗНАТЬ БОЛЬШЕ</button>
      </div>
    </section>
  );
}

// ─── TICKER ────────────────────────────────────────────────────────────────
function Ticker() {
  var words = ['PERSONAL BEST', 'TEAM PB', 'POZDIEV & BOGDANOVA', 'СПОРТИВНЫЙ КОМПЛЕКС'];
  var items = [...words, ...words, ...words, ...words];
  return (
    <div style={{ background: '#0d0d0d', overflow: 'hidden', padding: '13px 0', borderTop: '1px solid rgba(244,242,237,0.08)', borderBottom: '1px solid rgba(244,242,237,0.08)' }}>
      <div style={{ display: 'flex', whiteSpace: 'nowrap', animation: 'ticker 28s linear infinite' }}>
        {[...items, ...items].map(function (w, i) {
          return <span key={i} style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 3, color: i % 2 === 0 ? '#f4f2ed' : 'rgba(244,242,237,0.25)', padding: '0 28px' }}>{w}<span style={{ padding: '0 6px', color: 'rgba(244,242,237,0.2)' }}>·</span></span>;
        })}
      </div>
    </div>
  );
}

// ─── ABOUT ─────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 520 }}>
      <div style={{ background: '#f4f2ed', padding: '80px 64px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 24 }}>
        <span style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 9, fontWeight: 700, letterSpacing: 4, color: 'rgba(13,13,13,0.4)' }}>О НАС</span>
        <h2 style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 'clamp(24px,3vw,38px)', fontWeight: 900, color: '#0d0d0d', lineHeight: 1.1 }}>СПОРТИВНЫЙ<br />КОМПЛЕКС<br />НОВОГО<br />УРОВНЯ</h2>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, fontWeight: 300, color: 'rgba(13,13,13,0.7)', lineHeight: 1.75, maxWidth: 380 }}>TEAM PB — команда единомышленников, объединённых одной философией: <strong style={{ fontWeight: 600 }}>каждый способен превзойти самого себя.</strong> Тренеры Поздеев и Богданова создали пространство, где профессиональный спорт встречается с персональным подходом.</p>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, fontWeight: 300, color: 'rgba(13,13,13,0.55)', lineHeight: 1.75, maxWidth: 380 }}>Мы работаем с атлетами всех уровней — от новичков до профессионалов.</p>
      </div>
      <div style={{ background: '#0d0d0d', position: 'relative', overflow: 'hidden', minHeight: 400 }}>
        <img src="shirt.png" alt="TEAM PB" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'grayscale(1) contrast(1.15)', opacity: 0.75, mixBlendMode: 'luminosity' }} />
        <div style={{ position: 'absolute', bottom: 28, left: 28 }}>
          <div style={{ background: '#fff', border: '2px solid #0d0d0d', padding: '12px 18px', display: 'inline-block' }}>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 34, fontWeight: 900, color: '#0d0d0d', lineHeight: 1 }}>PB</div>
            <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 7, letterSpacing: 4, color: '#0d0d0d', fontWeight: 500, marginTop: 3 }}>PERSONAL BEST</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PROGRAMS ──────────────────────────────────────────────────────────────
var programs = [
  { num: '01', name: 'ФУНКЦИОНАЛЬНЫЙ ТРЕНИНГ', desc: 'Общефизическая подготовка. Развитие выносливости, координации и силы тела.', s1: '12 тренировок / мес', s2: 'Группа до 12 чел.' },
  { num: '02', name: 'СИЛОВОЙ ТРЕНИНГ', desc: 'Работа со штангой и гантелями. Развитие максимальной силы и мышечной массы.', s1: '12 тренировок / мес', s2: 'Группа до 8 чел.' },
  { num: '03', name: 'КРОССФИТ', desc: 'Высокоинтенсивные тренировки. Гимнастика, тяжёлая атлетика и кардио.', s1: '16 тренировок / мес', s2: 'Группа до 16 чел.' },
  { num: '04', name: 'ПЕРСОНАЛЬНЫЙ ТРЕНИНГ', desc: 'Индивидуальная работа с тренером. Программа строго под ваши цели.', s1: 'По запросу', s2: '1 на 1 с тренером' },
];

function ProgramCard({ p }) {
  var [hov, setHov] = React.useState(false);
  return (
    <div onMouseEnter={function () { setHov(true); }} onMouseLeave={function () { setHov(false); }}
      style={{
        border: '1px solid ' + (hov ? 'rgba(244,242,237,0.35)' : 'rgba(244,242,237,0.1)'),
        padding: '32px 28px 28px', display: 'flex', flexDirection: 'column', gap: 14,
        cursor: 'default', transition: 'all 0.25s',
        background: hov ? '#f4f2ed' : 'transparent'
      }}>
      <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 52, fontWeight: 900, color: hov ? 'rgba(13,13,13,0.08)' : 'rgba(244,242,237,0.1)', lineHeight: 1, transition: 'color 0.25s' }}>{p.num}</div>
      <div style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 12, fontWeight: 900, color: hov ? '#0d0d0d' : '#f4f2ed', letterSpacing: 0.5, lineHeight: 1.3, transition: 'color 0.25s' }}>{p.name}</div>
      <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, fontWeight: 300, color: hov ? 'rgba(13,13,13,0.6)' : 'rgba(244,242,237,0.5)', lineHeight: 1.65, flex: 1, transition: 'color 0.25s' }}>{p.desc}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
        {[p.s1, p.s2].map(function (s) {
          return <span key={s} style={{ fontFamily: "'Inter',sans-serif", fontSize: 9, fontWeight: 500, letterSpacing: 1.5, color: hov ? 'rgba(13,13,13,0.45)' : 'rgba(244,242,237,0.35)', borderTop: '1px solid ' + (hov ? 'rgba(13,13,13,0.1)' : 'rgba(244,242,237,0.1)'), paddingTop: 8, transition: 'all 0.25s' }}>{s}</span>;
        })}
      </div>
    </div>
  );
}

function Programs() {
  return (
    <section id="programs" style={{ background: '#0d0d0d', padding: '80px 60px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, marginBottom: 48 }}>
        <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 80, fontWeight: 900, color: 'rgba(244,242,237,0.07)', lineHeight: 1 }}>01</span>
        <h2 style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 'clamp(22px,3vw,34px)', fontWeight: 900, color: '#f4f2ed' }}>ПРОГРАММЫ</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 2 }}>
        {programs.map(function (p) { return <ProgramCard key={p.num} p={p} />; })}
      </div>
    </section>
  );
}

// ─── SCHEDULE ──────────────────────────────────────────────────────────────
var schDays = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];
var schRows = [
  { time: '07:00', cells: ['ФУНКЦ', null, 'ФУНКЦ', null, 'ФУНКЦ', 'СИЛОВ'] },
  { time: '10:00', cells: [null, 'СИЛА', null, 'СИЛА', null, 'КРОСС'] },
  { time: '18:00', cells: ['СИЛА', 'ФУНКЦ', 'СИЛА', 'ФУНКЦ', 'СИЛА', null] },
  { time: '20:00', cells: ['КРОСС', null, 'КРОСС', null, 'КРОСС', null] },
];
var colorMap = { 'ФУНКЦ': '#0d0d0d', 'СИЛА': '#0d0d0d', 'КРОСС': '#0d0d0d', 'СИЛОВ': '#0d0d0d' };

function Schedule() {
  var today = new Date().getDay();
  var hi = today >= 1 && today <= 6 ? today - 1 : -1;
  return (
    <section id="schedule" style={{ background: '#f4f2ed', padding: '80px 60px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, marginBottom: 48 }}>
        <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 80, fontWeight: 900, color: 'rgba(13,13,13,0.06)', lineHeight: 1 }}>02</span>
        <h2 style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 'clamp(22px,3vw,34px)', fontWeight: 900, color: '#0d0d0d' }}>РАСПИСАНИЕ</h2>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 9, fontWeight: 700, letterSpacing: 2, color: 'rgba(13,13,13,0.35)', padding: '10px 16px', borderBottom: '2px solid #0d0d0d', textAlign: 'left' }}>ВРЕМЯ</th>
            {schDays.map(function (d, i) {
              return <th key={d} style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 9, fontWeight: 700, letterSpacing: 2, color: i === hi ? '#0d0d0d' : 'rgba(13,13,13,0.35)', padding: '10px 16px', borderBottom: i === hi ? '2px solid #0d0d0d' : '2px solid rgba(13,13,13,0.15)', textAlign: 'center' }}>{d}{i === hi && <span style={{ display: 'block', fontSize: 7, color: 'rgba(13,13,13,0.4)', marginTop: 2, letterSpacing: 1 }}>СЕГОДНЯ</span>}</th>;
            })}
          </tr>
        </thead>
        <tbody>
          {schRows.map(function (row) {
            return (
              <tr key={row.time}>
                <td style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 700, color: '#0d0d0d', padding: '14px 16px', borderBottom: '1px solid rgba(13,13,13,0.08)' }}>{row.time}</td>
                {row.cells.map(function (c, i) {
                  return (
                    <td key={i} style={{ padding: '14px 16px', textAlign: 'center', borderBottom: '1px solid rgba(13,13,13,0.08)', background: i === hi ? 'rgba(13,13,13,0.03)' : 'transparent' }}>
                      {c
                        ? <span style={{ display: 'inline-block', background: '#0d0d0d', color: '#f4f2ed', fontFamily: "'Unbounded',sans-serif", fontSize: 8.5, fontWeight: 700, letterSpacing: 1.5, padding: '5px 10px' }}>{c}</span>
                        : <span style={{ color: 'rgba(13,13,13,0.18)', fontSize: 18 }}>—</span>}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

// ─── TEAM ──────────────────────────────────────────────────────────────────
var coaches = [
  { name: 'ПОЗДЕЕВ', role: 'Тренер по силовому спорту и функциональному тренингу. Мастер спорта.', tag: 'ОСНОВАТЕЛЬ · ТРЕНЕР' },
  { name: 'БОГДАНОВА', role: 'Тренер по функциональному тренингу и кроссфиту. КМС по лёгкой атлетике.', tag: 'ОСНОВАТЕЛЬ · ТРЕНЕР' },
];

function CoachCard({ c }) {
  var [hov, setHov] = React.useState(false);
  return (
    <div onMouseEnter={function () { setHov(true); }} onMouseLeave={function () { setHov(false); }}
      style={{ position: 'relative', overflow: 'hidden', minHeight: 420, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '40px 44px', background: '#0d0d0d', border: '1px solid ' + (hov ? 'rgba(244,242,237,0.28)' : 'rgba(244,242,237,0.07)'), transition: 'border-color 0.3s', cursor: 'default' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(' + window.GFX.dark + ')', backgroundSize: '420px 420px', backgroundRepeat: 'repeat', opacity: hov ? 0.45 : 0.22, transition: 'opacity 0.35s' }}></div>
      <div style={{ position: 'absolute', top: 32, right: 32, opacity: hov ? 0.35 : 0.12, transition: 'opacity 0.35s' }}><Star size={110} color="#f4f2ed" strokeWidth={2.5} /></div>
      <div style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 9, letterSpacing: 5, color: 'rgba(244,242,237,0.38)', fontWeight: 500, marginBottom: 10 }}>{c.tag}</div>
        <div style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 'clamp(22px,3vw,32px)', fontWeight: 900, color: '#f4f2ed', letterSpacing: 1, lineHeight: 1.05 }}>{c.name}</div>
        <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, fontWeight: 300, color: 'rgba(244,242,237,0.48)', marginTop: 12, lineHeight: 1.6 }}>{c.role}</div>
      </div>
    </div>
  );
}

function Team() {
  return (
    <section id="team" style={{ background: '#0d0d0d', padding: '80px 60px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, marginBottom: 48 }}>
        <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 80, fontWeight: 900, color: 'rgba(244,242,237,0.07)', lineHeight: 1 }}>03</span>
        <h2 style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 'clamp(22px,3vw,34px)', fontWeight: 900, color: '#f4f2ed' }}>КОМАНДА</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
        {coaches.map(function (c) { return <CoachCard key={c.name} c={c} />; })}
      </div>
    </section>
  );
}

// ─── CONTACT ───────────────────────────────────────────────────────────────
function Contact() {
  var [hov, setHov] = React.useState(false);
  return (
    <section id="contact" style={{ position: 'relative', overflow: 'hidden', background: '#fff', padding: '100px 60px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 36 }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(' + window.GFX.light + ')', backgroundSize: '500px 500px', backgroundRepeat: 'repeat', opacity: 0.055 }}></div>
      <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 11, letterSpacing: 6, color: 'rgba(13,13,13,0.4)', fontWeight: 500, position: 'relative' }}>ГОТОВ К СВОЕМУ PERSONAL BEST?</p>
      <h2 style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 'clamp(32px,6vw,64px)', fontWeight: 900, color: '#0d0d0d', lineHeight: 1.0, position: 'relative' }}>ЗАПИШИСЬ<br />НА ТРЕНИРОВКУ</h2>
      <button onMouseEnter={function () { setHov(true); }} onMouseLeave={function () { setHov(false); }} style={{
        fontFamily: "'Unbounded',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 3,
        background: hov ? 'transparent' : '#0d0d0d', color: hov ? '#0d0d0d' : '#f4f2ed',
        border: '2px solid #0d0d0d', padding: '18px 56px', cursor: 'pointer', transition: 'all 0.2s', position: 'relative'
      }}>ОСТАВИТЬ ЗАЯВКУ</button>
      <div style={{ display: 'flex', gap: 72, position: 'relative', flexWrap: 'wrap', justifyContent: 'center' }}>
        {[['INSTAGRAM', '@TEAMPB_'], ['ТЕЛЕФОН', '+7 (999) 000-00-00'], ['АДРЕС', 'Г. МОСКВА']].map(function ([label, val]) {
          return (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 9, letterSpacing: 4, color: 'rgba(13,13,13,0.38)', fontWeight: 500 }}>{label}</span>
              <span style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 12, fontWeight: 700, color: '#0d0d0d', letterSpacing: 1 }}>{val}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─── FOOTER ────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: '#0d0d0d', padding: '44px 56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
      <PBLogo light />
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

// ─── RESULTS ───────────────────────────────────────────────────────────────
var resultsData = [
  { stat: '02:31:50', title: 'CHICAGO MARATHON', sub: 'Роман Шишалов · Abbott World Marathon Majors', img: 'res-chicago.jpg' },
  { stat: 'I МЕСТО',  title: 'ПЕРВЕНСТВО РОССИИ', sub: 'Вовка Рухлядев · U16 · 300 м с барьерами', img: 'res-russia.jpg' },
  { stat: 'ПЬЕДЕСТАЛ', title: 'СПАРТАКИАДА МОЛОДЁЖИ', sub: 'России 2025 · Лёгкая атлетика', img: 'res-spartakiada.jpg' },
  { stat: 'TEAM PB',  title: 'КУБОК ЗЕЛЕНЦОВОЙ', sub: 'Детская команда в фирменной форме', img: 'res-kids.jpg' },
  { stat: 'MAJORS',   title: 'WORLD MARATHON MAJORS', sub: 'Abbott Six Stars · Chicago', img: 'res-majors.jpg' },
  { stat: 'ФИНИШ',    title: 'МЕДАЛЬ ФИНИШЁРА', sub: 'Марафон · Месяцы подготовки и дисциплины', img: 'res-medal.jpg' },
];

function ResultCard({ r }) {
  var [hov, setHov] = React.useState(false);
  return (
    <div onMouseEnter={function () { setHov(true); }} onMouseLeave={function () { setHov(false); }}
      style={{
        position: 'relative', overflow: 'hidden', height: 420, cursor: 'default',
        border: '1px solid ' + (hov ? 'rgba(244,242,237,0.35)' : 'rgba(244,242,237,0.07)'),
        transition: 'border-color 0.3s'
      }}>
      {/* Photo */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(' + r.img + ')',
        backgroundSize: 'cover', backgroundPosition: 'center',
        filter: 'grayscale(1) contrast(1.15)',
        opacity: hov ? 0.55 : 0.38,
        transition: 'opacity 0.4s'
      }}></div>
      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(13,13,13,0.98) 25%, rgba(13,13,13,0.35) 65%, rgba(13,13,13,0.1) 100%)'
      }}></div>
      {/* Content */}
      <div style={{ position: 'absolute', inset: 0, padding: '28px 28px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(28px,4vw,46px)', fontWeight: 900, color: '#f4f2ed', lineHeight: 1, marginBottom: 12 }}>{r.stat}</div>
        <div style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 10, fontWeight: 900, color: '#f4f2ed', letterSpacing: 1, marginBottom: 7, lineHeight: 1.3 }}>{r.title}</div>
        <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 12, fontWeight: 300, color: 'rgba(244,242,237,0.46)', lineHeight: 1.5 }}>{r.sub}</div>
      </div>
    </div>
  );
}

function Results() {
  return (
    <section id="results" style={{ background: '#0d0d0d', padding: '80px 60px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, marginBottom: 48 }}>
        <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 80, fontWeight: 900, color: 'rgba(244,242,237,0.07)', lineHeight: 1 }}>04</span>
        <h2 style={{ fontFamily: "'Unbounded',sans-serif", fontSize: 'clamp(22px,3vw,34px)', fontWeight: 900, color: '#f4f2ed' }}>РЕЗУЛЬТАТЫ</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 2 }}>
        {resultsData.map(function (r) { return <ResultCard key={r.title} r={r} />; })}
      </div>
    </section>
  );
}

// ─── EXPORT ────────────────────────────────────────────────────────────────
Object.assign(window, { Nav, Hero, Ticker, About, Programs, Schedule, Team, Results, Contact, Footer });
