import { WHAT_I_DO as D } from '@/data/what_i_do_data';
import { pad2 } from '@/utils/links';

function Status({ status, tone }) {
    if (!status) return null;
    return (
        <span className={'wid-status ' + (tone || 'neutral')}>
            {tone === 'wip' ? <i aria-hidden="true"></i> : null}
            {status}
        </span>
    );
}

function Chips({ list, className }) {
    if (!list || list.length === 0) return null;
    return <ul className={className || 'wid-chips'}>{list.map((t, i) => <li key={i}>{t}</li>)}</ul>;
}

function Bullets({ list }) {
    if (!list || list.length === 0) return null;
    return <ul className="wid-ul">{list.map((x, i) => <li key={i}>{x}</li>)}</ul>;
}

function Links({ links }) {
    const real = (links || []).filter((l) => /^https?:/.test(l.href || ''));
    if (real.length === 0) return null;
    return (
        <div className="wid-links">
            {real.map((l, i) => (
                <a key={i} className="wid-link" href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>
            ))}
        </div>
    );
}

function Block({ label, children }) {
    return (
        <div className="wid-block">
            <p className="wid-k">{label}</p>
            {children}
        </div>
    );
}

function Specialty({ s }) {
    return (
        <article className={'wid-spec wid-spec-' + s.variant}>
            <div className="wid-spec-top">
                <span className="wid-num">{s.number}</span>
                <span className="wid-motif" aria-hidden="true">{s.motif}</span>
            </div>
            <h3>{s.title}</h3>
            <p className="wid-tagline">{s.tagline}</p>
            {s.description.map((p, i) => <p className="wid-desc" key={i}>{p}</p>)}

            <Block label={s.worksLabel}><Bullets list={s.works} /></Block>

            <div className="wid-tools">
                <p className="wid-k wid-k-muted">{s.toolsLabel}</p>
                <Chips list={s.tools} className="wid-chips wid-chips-muted" />
            </div>

            <Block label="Practical evidence">
                <Bullets list={s.evidence} />
            </Block>

            <p className="wid-class"><span>Experience classification</span>{s.classification}</p>
        </article>
    );
}

function FeaturedProject({ p }) {
    const hasCase = p.goal || (p.did && p.did.length) || p.learned;
    return (
        <article className="wid-proj wid-proj-featured">
            <div className="wid-proj-top">
                <span className="wid-num">{p.number}</span>
                <Status status={p.status} tone={p.tone} />
            </div>
            <h4>{p.title}</h4>
            <Chips list={p.tags} />
            <p className="wid-desc">{p.description}</p>
            <div className={'wid-proj-body' + (hasCase ? '' : ' single')}>
                <Block label={p.coversLabel}><Bullets list={p.covers} /></Block>
                {hasCase ? (
                    <div className="wid-case">
                        <p className="wid-k wid-k-muted">Case file</p>
                        {p.summary ? <p className="wid-case-line">{p.summary}</p> : null}
                        {p.goal ? <p className="wid-case-line"><b>Goal</b>{p.goal}</p> : null}
                        {p.did && p.did.length ? (
                            <div className="wid-case-line"><b>What I built or did</b><Bullets list={p.did} /></div>
                        ) : null}
                        {p.learned ? <p className="wid-case-line"><b>What I learned</b>{p.learned}</p> : null}
                    </div>
                ) : null}
            </div>
            <div className="wid-proj-foot">
                <p className="wid-label">{p.label}</p>
                <Links links={p.links} />
            </div>
            <span className="wid-bigidx" aria-hidden="true">{p.number}</span>
        </article>
    );
}

function SmallProject({ p, research }) {
    return (
        <article className={'wid-proj ' + (research ? 'wid-proj-research' : 'wid-proj-small')}>
            <div className="wid-proj-top">
                <span className="wid-num">{p.number}{research ? ' · Secondary research' : ''}</span>
                <Status status={p.status} tone={p.tone} />
            </div>
            <h4>{p.title}</h4>
            <Chips list={p.tags} />
            <p className="wid-desc">{p.description}</p>
            {p.covers && p.covers.length ? <Block label={p.coversLabel}><Bullets list={p.covers} /></Block> : null}
            {p.learned ? <p className="wid-case-line"><b>What I learned</b>{p.learned}</p> : null}
            <div className="wid-proj-foot">
                <p className="wid-label">{p.label}</p>
                <Links links={p.links} />
            </div>
        </article>
    );
}

export default function WhatIDo() {
    return (
        <section className="section wid" id="what-i-do" aria-labelledby="what-i-do-heading">
            {/* Old anchors from the removed Selected work, Cybersecurity and Labs sections. */}
            <span id="work" className="wid-anchor" aria-hidden="true"></span>
            <span id="cybersecurity" className="wid-anchor" aria-hidden="true"></span>
            <span id="labs" className="wid-anchor" aria-hidden="true"></span>
            <div className="wrap">
                <header className="wid-head">
                    <p className="label">{D.eyebrow}</p>
                    <h2 id="what-i-do-heading">{D.heading}</h2>
                    <div className="wid-intro">
                        {D.intro.map((p, i) => <p key={i}>{p}</p>)}
                    </div>
                </header>

                <div className="wid-part">
                    <p className="wid-part-label"><span>01</span>{D.specialtiesLabel}</p>
                    <div className="wid-specs">
                        {D.specialties.map((s) => <Specialty s={s} key={s.number} />)}
                    </div>
                </div>

                <div className="wid-part" id="evidence">
                    <p className="wid-part-label"><span>02</span>{D.projectsLabel}</p>
                    <h3 className="wid-sub">{D.projectsHeading}</h3>
                    <div className="wid-featured">
                        {D.featured.map((p) => <FeaturedProject p={p} key={p.number} />)}
                    </div>
                    <div className="wid-secondary">
                        {D.secondary.map((p) => <SmallProject p={p} key={p.number} />)}
                        <SmallProject p={D.software} />
                        <SmallProject p={D.research} research />
                    </div>
                </div>

                <div className="wid-part">
                    <p className="wid-part-label"><span>03</span>{D.approachLabel}</p>
                    <ol className="wid-flow">
                        {D.approach.map((a, i) => (
                            <li key={a.step}>
                                <span className="wid-flow-n">{pad2(i + 1)}</span>
                                <b>{a.step}</b>
                                <p>{a.text}</p>
                            </li>
                        ))}
                    </ol>
                </div>

                <div className="wid-closing">
                    <p className="wid-closing-lead">{D.closing[0]}</p>
                    {D.closing.slice(1).map((p, i) => <p key={i}>{p}</p>)}
                </div>
            </div>
        </section>
    );
}
