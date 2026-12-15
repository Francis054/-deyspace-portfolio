import { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { localHref, otherPage, isExternal, pad2, prefersReducedMotion } from '@/utils/links';

function Chip({ it }) {
    if (!it.chip) return null;
    return <span className={'chip ' + (it.tone || 'ok')}>{it.tone === 'wip' ? <i></i> : null}{it.chip}</span>;
}

// Renders a link, a placeholder, or nothing when the link points to another page of this site.
function LinkEl({ l, primary }) {
    if (otherPage(l)) return null;
    const h = localHref(l && l.href);
    if (h) {
        const ext = isExternal(h);
        return (
            <a
                className={'lk' + (primary ? ' pri' : '')}
                href={h}
                {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >{(l && l.label) || 'Open'}</a>
        );
    }
    return <span className="lk off">{(l && (l.off || l.label)) || 'Placeholder'}</span>;
}

function Bullets({ list }) {
    return <ul className="cs-ul">{(list || []).map((x, i) => <li key={i}>{x}</li>)}</ul>;
}

function Blocks({ w }) {
    return (
        <>
            <div className="cs-b"><span className="cs-l">Goal</span><p>{w.goal}</p></div>
            <div className="cs-b"><span className="cs-l">What I built or did</span><Bullets list={w.built} /></div>
            <div className="cs-b"><span className="cs-l">What I learned</span><p>{w.learn}</p></div>
        </>
    );
}

function Stack({ list }) {
    return <span className="stk">{(list || []).map((t, i) => <span key={i}>{t}</span>)}</span>;
}

function termClass(line) {
    return line.indexOf('[!]') === 0 ? 'bad' : (line.charAt(0) === '#' || line.indexOf('[+]') === 0 ? 'g' : '');
}

function FocusPanel({ it }) {
    const f = it.f;
    const term = f.term || [];
    return (
        <>
            <div className="eyebrow"><span className="pcat">{it.eyebrow || ''}</span><Chip it={it} /></div>
            <h4>{it.title}</h4>
            <pre className="snip">
                {term.map((line, i) => (
                    <span key={i}>
                        {i > 0 ? '\n' : null}
                        <span className={termClass(line)}>{line}</span>
                    </span>
                ))}
            </pre>
            <div className="cgrid">
                <div className="cs-b"><span className="cs-l">What I practise</span><p>{f.practise}</p></div>
                <div className="cs-b"><span className="cs-l">Defensive habit</span><p>{f.habit}</p></div>
                <div className="cs-b"><span className="cs-l">Example lab exercises</span><Bullets list={f.exercises} /></div>
                <div className="cs-b"><span className="cs-l">Level</span><p>{f.level}</p><p className="dim">Bootcamp, lab and self-study. Not a professional engagement.</p></div>
            </div>
            <div className="cfoot">
                <Stack list={f.tools} />
                <div className="lks">{it.link ? <LinkEl l={it.link} primary /> : null}</div>
            </div>
        </>
    );
}

function Caps({ caps }) {
    return (
        <ul className="caps">
            {(caps || []).map((cap, i) => (
                Array.isArray(cap)
                    ? <li className="kv" key={i}><span>{cap[0]}</span><span>{cap[1]}</span></li>
                    : <li key={i}><span>{pad2(i + 1)}</span>{cap}</li>
            ))}
        </ul>
    );
}

function StageState({ cfg, it }) {
    const style = cfg.style;
    if (style === 'case' && it.w) {
        return (
            <>
                <div className="chead">
                    <div className="vis"><p className="vcap">Illustrative mockup · screenshot placeholder</p></div>
                    <div className="ctext">
                        <div className="eyebrow"><span className="pcat">{it.w.cat}</span><Chip it={it} /></div>
                        <h4>{it.title}</h4>
                        <p className="one">{it.summary}</p>
                    </div>
                </div>
                <div className="cgrid"><Blocks w={it.w} /></div>
                <div className="cfoot">
                    <Stack list={it.w.stack} />
                    <div className="lks">{(it.w.links || []).map((l, j) => <LinkEl key={j} l={l} primary={j === 0} />)}</div>
                </div>
            </>
        );
    }
    if (style === 'focus' && it.f) return <FocusPanel it={it} />;
    return (
        <div className="copy">
            <div className="eyebrow"><span>{it.eyebrow || ''}</span><Chip it={it} /></div>
            <h4>{it.title}</h4>
            <p className="sum">{it.summary}</p>
            <p className="k">{cfg.capsLabel || ''}</p>
            <Caps caps={it.caps} />
            <div className="lks">{it.link ? <LinkEl l={it.link} primary /> : null}</div>
        </div>
    );
}

function GoLink({ it }) {
    const href = it.link && !otherPage(it.link) ? localHref(it.link.href) : '';
    if (href) return <a className="tl" href={href}>{it.link.label} →</a>;
    if (it.link && it.link.off && !otherPage(it.link)) return <span className="tl off">{it.link.off}</span>;
    return null;
}

function ItemBody({ cfg, it }) {
    const style = cfg.style;
    if (style === 'case' && it.w) {
        return (
            <>
                <span className="bigidx">{it.glyph}</span>
                <span className="ptop"><span className="pcat">{it.eyebrow || ''}</span><Chip it={it} /></span>
                <h3>{it.title}</h3>
                <p className="clamp">{it.summary}</p>
                <div className="cdet"><Blocks w={it.w} /><Stack list={it.w.stack} /></div>
                <GoLink it={it} />
            </>
        );
    }
    if (style === 'focus' && it.f) {
        return (
            <>
                <span className="bigidx">{it.glyph}</span>
                <span className="ptop"><span className="pcat">{it.eyebrow || ''}</span><Chip it={it} /></span>
                <h3>{it.title}</h3>
                <p className="clamp">{it.summary}</p>
                <div className="cdet"><FocusPanel it={it} /></div>
                <GoLink it={it} />
            </>
        );
    }
    if (style === 'cards') {
        return (
            <>
                <span className="num">{it.glyph}</span>
                <h3>{it.title}</h3>
                <p>{it.summary}</p>
                <ul className="bul">{(it.caps || []).map((cap, i) => <li key={i}>{Array.isArray(cap) ? (cap[1] || cap[0]) : cap}</li>)}</ul>
                <GoLink it={it} />
            </>
        );
    }
    return (
        <>
            <span className="num">{it.glyph}</span>
            <span className="rt"><b>{it.title}</b><em>{it.sub || ''}</em></span>
            <span className="rc"><Chip it={it} /></span>
            <div className="det"><p>{it.summary}</p><Caps caps={it.caps} /></div>
            <GoLink it={it} />
        </>
    );
}

// A "showcase": sticky viewer panel on the left, selectable list on the right.
// Used by Work (case), Cybersecurity (focus), Certifications and Labs (rows).
export default function Showcase({ set }) {
    const { sets } = usePortfolio();
    const cfg = sets[set];
    const items = cfg.items;
    const n = items.length;
    const style = cfg.style;
    const rootRef = useRef(null);
    const [active, setActive] = useState(0);
    const [seen, setSeen] = useState(() => items.map(() => prefersReducedMotion()));
    const reduce = prefersReducedMotion();

    const select = (i) => setActive(Math.max(0, Math.min(n - 1, i)));

    useEffect(() => {
        if (reduce) return undefined;
        function showcaseScroll() {
            const box = rootRef.current;
            if (!box) return;
            const els = box.querySelectorAll('.sc-item');
            const narrow = window.matchMedia('(max-width: 1100px)').matches;
            const line = window.innerHeight * 0.5;
            let best = 0, bd = 1e9;
            els.forEach((el, i) => {
                const r = el.getBoundingClientRect();
                if (r.top < window.innerHeight * 0.92) setSeen((prev) => (prev[i] ? prev : prev.map((v, j) => (j === i ? true : v))));
                if (narrow) return;
                const d = Math.abs(r.top + r.height / 2 - line);
                if (d < bd) { bd = d; best = i; }
            });
            if (!narrow) select(best);
        }
        window.addEventListener('scroll', showcaseScroll, { passive: true });
        window.addEventListener('resize', showcaseScroll);
        showcaseScroll();
        return () => {
            window.removeEventListener('scroll', showcaseScroll);
            window.removeEventListener('resize', showcaseScroll);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [reduce, n]);

    const pointer = reduce ? {} : {
        onMouseMove: (e) => {
            const el = e.currentTarget;
            const r = el.getBoundingClientRect();
            el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            el.style.setProperty('--my', (e.clientY - r.top) + 'px');
        },
    };

    const rootClass = 'dsv side-l ' + (style === 'cards' ? 'sc-cards' : style) + (reduce ? ' calm' : '');

    return (
        <div ref={rootRef} className={rootClass} data-set={set}>
            <div className="grid">
                <aside className="aside">
                    <div className="inner">
                        <div className="top">
                            <span>{cfg.top}</span>
                            <span className="sc-count"><b>{pad2(active + 1)}</b> / {pad2(n)}</span>
                        </div>
                        <div className="sc-stage">
                            {items.map((it, i) => (
                                <div className={'sc-state' + (i === active ? ' on' : '')} key={i}>
                                    <StageState cfg={cfg} it={it} />
                                </div>
                            ))}
                        </div>
                        <div className="sc-rail">
                            {items.map((_, i) => <i key={i} className={i <= active ? 'f' : undefined}></i>)}
                        </div>
                    </div>
                </aside>
                <div className="list">
                    {items.map((it, i) => (
                        <div
                            key={i}
                            className={'sc-item' + (seen[i] ? ' seen' : '') + (i === active ? ' on' : '')}
                            tabIndex={0}
                            data-i={i}
                            onMouseEnter={() => select(i)}
                            onFocus={() => select(i)}
                            onClick={(e) => { if (e.target.closest('a')) return; select(i); }}
                            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(i); } }}
                            {...pointer}
                        >
                            <ItemBody cfg={cfg} it={it} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
