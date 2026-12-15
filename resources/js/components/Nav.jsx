import { useEffect, useState } from 'react';

const THEME_KEY = 'deyspace-theme';

function readTheme() {
    try {
        const saved = localStorage.getItem(THEME_KEY);
        return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch (e) {
        return 'dark';
    }
}

export default function Nav() {
    const [theme, setTheme] = useState(readTheme);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [open]);

    useEffect(() => {
        function onKey(e) { if (e.key === 'Escape') setOpen(false); }
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, []);

    function toggleTheme() {
        const next = theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        try { localStorage.setItem(THEME_KEY, next); } catch (err) {}
    }

    function closeOnLink(e) {
        const a = e.target.closest('a');
        if (!a) return;
        // Unlock scrolling before the browser jumps to the in-page anchor.
        document.body.style.overflow = '';
        setOpen(false);
        const href = a.getAttribute('href') || '';
        if (href.length > 1 && href.charAt(0) === '#' && window.location.hash === href) {
            const target = document.getElementById(href.slice(1));
            if (target) target.scrollIntoView();
        }
    }

    const light = theme === 'light';
    return (
        <header className="nav" data-menu-open={open ? 'true' : 'false'}>
            <div className="nav-inner">
                <a className="brand" href="#">The_DeySpace</a>
                <button
                    className="icon-btn menu-btn"
                    id="menu-btn"
                    type="button"
                    aria-expanded={open ? 'true' : 'false'}
                    aria-controls="nav-panel"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    onClick={() => setOpen((o) => !o)}
                >
                    <span className="menu-bars" aria-hidden="true"><span></span><span></span><span></span></span>
                </button>
                <div className="nav-panel" id="nav-panel" data-open={open ? 'true' : 'false'} onClick={closeOnLink}>
                    <p className="nav-menu-label" aria-hidden="true">Navigate</p>
                    <nav className="nav-links" aria-label="Primary">
                        <a href="#about">About</a>
                        <a href="#what-i-do">What I do</a>
                        <a href="#contact">Contact</a>
                        <a className="menu-cta" href="#contact">Get in touch</a>
                    </nav>
                </div>
                <button
                    className="icon-btn"
                    id="theme-toggle"
                    type="button"
                    aria-pressed={light ? 'true' : 'false'}
                    aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
                    onClick={toggleTheme}
                >{light ? '☾' : '☀'}</button>
                <a className="pill" href="#contact">Get in touch</a>
            </div>
        </header>
    );
}
