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
        if (e.target.closest('a')) setOpen(false);
    }

    const light = theme === 'light';
    return (
        <header className="nav">
            <div className="nav-inner">
                <a className="brand" href="#">The_DeySpace</a>
                <button
                    className="icon-btn menu-btn"
                    id="menu-btn"
                    type="button"
                    aria-expanded={open ? 'true' : 'false'}
                    aria-controls="nav-panel"
                    onClick={() => setOpen((o) => !o)}
                >Menu</button>
                <div className="nav-panel" id="nav-panel" data-open={open ? 'true' : 'false'} onClick={closeOnLink}>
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
