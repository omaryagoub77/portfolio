import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const sections = [
  ['home', 'Home'], ['work', 'My work'], ['skills', 'Skills'], ['about', 'About'],
  ['education', 'Education'], ['writing', 'Blog'], ['contact', 'Contact'],
];

function placeIndicator(nav) {
  const link = nav.querySelector('[aria-current]');
  if (!link) return;

  const bounds = nav.getBoundingClientRect();
  const target = link.getBoundingClientRect();
  nav.style.setProperty('--indicator-x', `${target.left - bounds.left + nav.scrollLeft - nav.clientLeft}px`);
  nav.style.setProperty('--indicator-y', `${target.top - bounds.top + nav.scrollTop - nav.clientTop}px`);
  nav.style.setProperty('--indicator-width', `${target.width}px`);
  nav.style.setProperty('--indicator-height', `${target.height}px`);
  nav.dataset.indicatorReady = '';
}

export function Wordmark({ href = 'index.html', label }) {
  return <a className="wordmark" href={href} aria-label={label}>OMAR<span>.</span></a>;
}

export function SiteHeader({ blog = false }) {
  const header = useRef(null);
  const menu = useRef(null);
  const nav = useRef(null);
  const [compact, setCompact] = useState(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState(blog ? 'writing' : 'home');
  const [account, setAccount] = useState(null);
  const [signingOut, setSigningOut] = useState(false);

  useLayoutEffect(() => {
    const element = nav.current;
    const observer = new ResizeObserver(() => placeIndicator(element));
    observer.observe(element);
    element.querySelectorAll('a').forEach(link => observer.observe(link));
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    placeIndicator(nav.current);
  }, [current, compact]);

  useEffect(() => {
    let mounted = true;
    let unsubscribe;
    import('./runtime/firebase.js').then(({ auth, onAuthStateChanged, signOut }) => {
      if (!mounted) return;
      unsubscribe = onAuthStateChanged(auth, user => setAccount(user ? { signOut: () => signOut(auth) } : null), error => {
        console.error('Could not check the signed-in account for the header.', error);
        setAccount(null);
      });
    }).catch(error => console.error('Could not load account services.', error));
    return () => {
      mounted = false;
      unsubscribe?.();
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1060px)');
    function updateMenu() {
      setCompact(media.matches);
      setOpen(false);
      if (media.matches && nav.current.contains(document.activeElement)) {
        requestAnimationFrame(() => menu.current?.focus({ preventScroll: true }));
      }
    }
    updateMenu();
    media.addEventListener('change', updateMenu);
    return () => media.removeEventListener('change', updateMenu);
  }, []);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      const link = nav.current.querySelector('[aria-current]') ?? nav.current.querySelector('a');
      link?.focus({ preventScroll: true });
    });
    function dismissOutside(event) {
      if (header.current.contains(event.target)) return;
      if (nav.current.contains(document.activeElement)) menu.current.focus({ preventScroll: true });
      setOpen(false);
    }
    function dismissOnEscape(event) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menu.current.focus({ preventScroll: true });
    }
    document.addEventListener('keydown', dismissOnEscape);
    document.addEventListener('click', dismissOutside);
    document.addEventListener('focusin', dismissOutside);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', dismissOnEscape);
      document.removeEventListener('click', dismissOutside);
      document.removeEventListener('focusin', dismissOutside);
    };
  }, [open]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.documentElement;
    const targets = blog ? [] : sections.map(([id]) => document.getElementById(id));
    let height = header.current.offsetHeight;
    let frame = 0;

    function update() {
      frame = 0;
      const lifted = window.scrollY > 12;
      setScrolled(lifted);
      if (!targets.length) return;

      const viewport = root.clientHeight;
      const scrollLimit = root.scrollHeight - viewport;
      if (scrollLimit > 0 && window.scrollY >= scrollLimit - 2) {
        setCurrent('contact');
        return;
      }
      const readingOffset = Math.min(144, Math.max(36, (viewport - height) * .15));
      const marker = height + (lifted && !reduce.matches ? 10 : 0) + readingOffset;
      const section = targets.findLast(target => target.getBoundingClientRect().top <= marker);
      setCurrent(section?.id ?? 'home');
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(() => {
      height = header.current.offsetHeight;
      root.style.setProperty('--header-height', `${height}px`);
      schedule();
    });
    observer.observe(header.current);
    if (targets.length) observer.observe(document.querySelector('main'));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    reduce.addEventListener('change', schedule);
    update();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduce.removeEventListener('change', schedule);
      root.style.removeProperty('--header-height');
    };
  }, [blog]);

  function selectLink(id) {
    if (!open) return;
    if (!blog && id !== 'writing') {
      const section = document.getElementById(id);
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
    setOpen(false);
  }

  async function logOut() {
    setSigningOut(true);
    try {
      await account.signOut();
    } catch (error) {
      console.error('Could not sign out from the header.', error);
    } finally {
      setSigningOut(false);
    }
  }

  const home = blog ? 'index.html' : '';
  const headerClass = `site-header${compact === null ? '' : ' has-menu'}${scrolled ? ' is-scrolled' : ''}${open ? ' is-menu-open' : ''}`;

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={headerClass} ref={header}>
        <Wordmark href={home || '#home'} label="Omar home" />
        <button className="menu-toggle" ref={menu} type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path className="menu-icon-bars" d="M4 7h16M4 12h16M4 17h16" /><path className="menu-icon-x" d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
        <nav className="main-nav" id="main-nav" aria-label="Main navigation" ref={nav} inert={Boolean(compact && !open)}>
          {sections.map(([id, label]) => (
            <a key={id} className={id === current ? 'active' : undefined} href={id === 'writing' ? 'blog.html' : `${home}#${id}`} aria-current={id === current ? (blog ? 'page' : id === 'writing' ? 'true' : 'location') : undefined} onClick={() => selectLink(id)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="button button-outline button-small" href="signin.html" hidden={Boolean(account)}>Sign in</a>
          <button className="button button-small header-logout" type="button" onClick={logOut} disabled={signingOut} hidden={!account}>Log out</button>
          <a className="button button-dark button-small header-contact" href={`${home}#contact`}>Get in touch <span aria-hidden="true">↗</span></a>
        </div>
      </header>
    </>
  );
}
