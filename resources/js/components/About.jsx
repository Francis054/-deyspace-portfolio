import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/utils/links';

const TERM_SRC = "I came to security through software. Building backends taught me where [[authentication, access control and input validation]] tend to break. Since October 2026 I've trained full time at the [[Maxim Nyansa Cybersecurity Bootcamp]], and I'm studying for a [[BSc in Software Development]] with BYU-Idaho through BYU-Pathway. I'm a learner, not a veteran: what I bring is [[careful, authorised testing]] and [[reports a small team can act on]].";
const SCRAMBLE = '01#$%&*+=<>?/\\|{}[]ABCDEFabcdef0123456789';

function parseTerm(src) {
    const chars = [];
    src.split(/(\[\[[^\]]+\]\])/g).forEach((part) => {
        const hi = part.indexOf('[[') === 0;
        const s = hi ? part.slice(2, -2) : part;
        for (let i = 0; i < s.length; i++) chars.push({ c: s.charAt(i), h: hi });
    });
    return chars;
}

// Terminal-style bio: the final text is rendered first; when scrolled into view
// it "decodes" from scrambled glyphs (same timing as site.js).
function TermText() {
    const boxRef = useRef(null);
    const chars = useRef(parseTerm(TERM_SRC)).current;
    const [frame, setFrame] = useState(null); // null = final text

    useEffect(() => {
        const box = boxRef.current;
        if (!box || prefersReducedMotion()) return undefined;
        let raf = 0, started = false, io = null;
        function play() {
            const t0 = performance.now();
            let tick = 0;
            function step(now) {
                const k = Math.min(1, (now - t0) / 2400);
                const rev = Math.floor((1 - Math.pow(1 - k, 2)) * chars.length);
                tick++;
                if (k < 1) { setFrame({ rev, tick }); raf = requestAnimationFrame(step); }
                else setFrame(null);
            }
            raf = requestAnimationFrame(step);
        }
        if ('IntersectionObserver' in window) {
            io = new IntersectionObserver((entries) => {
                if (entries.some((x) => x.isIntersecting) && !started) { started = true; io.disconnect(); play(); }
            }, { threshold: 0.25 });
            io.observe(box);
        } else play();
        return () => { cancelAnimationFrame(raf); if (io) io.disconnect(); };
    }, [chars]);

    const shown = chars.map((x, i) => {
        let c = x.c;
        if (frame && i >= frame.rev && c.trim() !== '') c = SCRAMBLE[(i * 7 + frame.tick * 13) % SCRAMBLE.length];
        return { c, h: x.h };
    });
    const runs = [];
    shown.forEach((x) => {
        const last = runs[runs.length - 1];
        if (last && last.h === x.h) last.s += x.c;
        else runs.push({ h: x.h, s: x.c });
    });

    return (
        <div className="term-text" ref={boxRef}>
            <p className="term-body">
                {runs.map((r, i) => (r.h ? <strong key={i}>{r.s}</strong> : r.s))}
                <span className="cur" aria-hidden="true"></span>
            </p>
        </div>
    );
}

function trackPointer(e) {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px');
}

export default function About() {
    const bentoRef = useRef(null);
    const [revealed, setRevealed] = useState(false);
    const reduce = prefersReducedMotion();
    const pointer = reduce ? {} : { onMouseMove: trackPointer };

    useEffect(() => {
        const bento = bentoRef.current;
        if (!bento) return undefined;
        if (reduce || !('IntersectionObserver' in window)) { setRevealed(true); return undefined; }
        const bio = new IntersectionObserver((entries) => {
            if (entries.some((x) => x.isIntersecting)) { setRevealed(true); bio.disconnect(); }
        }, { threshold: 0.08 });
        bio.observe(bento);
        return () => bio.disconnect();
    }, [reduce]);

    const card = (extra) => 'ab-c ' + extra + (revealed ? ' in' : '');

    return (
        <section className="section" id="about">
            <div className="wrap intro">
                <p className="intro-eyebrow"><i></i> Open to entry-level roles</p>
                <h1>Securing software from both sides of the code.</h1>
                <p className="lead">Cybersecurity learner and aspiring security analyst with a software development foundation. Web &amp; API testing, vulnerability assessment and secure SDLC.</p>
                <div className="intro-actions">
                    <a className="btn btn-primary" href="#what-i-do">View my work <span aria-hidden="true">→</span></a>
                    <span className="btn btn-ghost" aria-disabled="true" title="CV link not added yet">Download CV · soon</span>
                </div>
            </div>
            <div className="wrap">
                <div>
                    <h2>Learning to break things, responsibly.</h2>
                    <TermText />
                </div>
            </div>
            <div className="wrap ab" ref={bentoRef}>
                <article className={card('c-profile')} {...pointer}>
                    <div className="ab-photo">
                        <picture>
                            <source srcSet="/assets/img/francis-dey.webp" type="image/webp" />
                            <img src="/assets/img/francis-dey.png" alt="Francis Dey" width="879" height="1440" />
                        </picture>
                    </div>
                    <div className="ab-pt"><b>Francis Dey</b><span>Cybersecurity learner · aspiring security analyst</span><em><i></i>Ghana · open to entry-level roles</em></div>
                </article>
                <article className={card('c-focus')} {...pointer}>
                    <span className="ab-l">Current focus</span>
                    <h3>Web &amp; API security testing, vulnerability assessment and secure software development.</h3>
                    <ul className="ab-ul">
                        <li>Practising on authorised labs, deliberately vulnerable apps and bootcamp exercises</li>
                        <li>Writing up findings in reports a small team can act on</li>
                    </ul>
                </article>
                <article className={card('c-look')} {...pointer}>
                    <span className="ab-l">What I'm looking for</span>
                    <h3>Entry-level roles.</h3>
                    <div className="ab-roles"><span>Security analyst</span><span>Penetration testing</span><span>Application security</span></div>
                    <p>Learner, not a veteran: I bring careful, authorised testing and a developer's view of how things break.</p>
                </article>
                <article className={card('c-train')} {...pointer}>
                    <span className="ab-l">Training</span>
                    <ul className="ab-tr">
                        <li><div><b>Maxim Nyansa Cybersecurity Bootcamp</b><span>Oct 2026 · three months · in person</span></div><em>In progress</em></li>
                        <li><div><b>BSc Software Development</b><span>BYU-Idaho via BYU-Pathway · expected Jan 2028</span></div><em>Studying</em></li>
                        <li><div><b>EXIN Cyber &amp; IT Security Foundation</b><span>CISEF · exam by 31 Dec 2026</span></div><em>Preparing</em></li>
                        <li><div><b>Certified Network Security Fundamentals</b><span>Red Team Leaders (CNSF)</span></div><em className="ok">Earned</em></li>
                    </ul>
                </article>
                <article className={card('c-skills')} {...pointer}>
                    <span className="ab-l">Core skills</span>
                    <div className="ab-sk">
                        <div><h4>Security</h4><div className="ab-chips"><span>Web &amp; API testing (OWASP Top 10)</span><span>Burp Suite</span><span>Nmap</span><span>Nessus · OpenVAS</span><span>Kali Linux</span><span>CVSS v3.1 reporting</span><span>Semgrep · Snyk · Dependency-Check</span></div></div>
                        <div><h4>Software</h4><div className="ab-chips"><span>Python</span><span>PHP &amp; Laravel</span><span>JavaScript · HTML · CSS</span><span>Basic React</span><span>SQL &amp; MySQL</span><span>REST APIs</span><span>Git &amp; GitHub</span></div></div>
                    </div>
                    <p className="ab-note">Lab, bootcamp and project exposure. Not professional engagements.</p>
                </article>
                <article className={card('c-cta')} {...pointer}>
                    <div className="ab-term"><span className="ab-pr">francis@deyspace:~$</span> <span>./open-to-work --level entry</span><i className="ab-cur" aria-hidden="true"></i></div>
                    <div className="ab-btns">
                        <a className="ab-btn pri" href="#contact">Contact me <span aria-hidden="true">→</span></a>
                        <span className="ab-btn off" title="CV link not added yet">View CV · placeholder</span>
                        <a className="ab-btn" href="https://github.com/Francis054" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                        <a className="ab-btn" href="https://www.linkedin.com/in/francis-dey-67763636b" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
                    </div>
                </article>
            </div>
        </section>
    );
}
