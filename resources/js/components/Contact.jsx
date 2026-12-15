import { useState } from 'react';
import Rain from '@/components/Rain';

export default function Contact() {
    const [status, setStatus] = useState('');
    const [sending, setSending] = useState(false);

    async function onSubmit(e) {
        e.preventDefault();
        const form = e.currentTarget;
        const email = form.querySelector('[name=email]');
        const message = form.querySelector('[name=message]');
        const website = form.querySelector('[name=website]');
        // Same checks and messages as the static site.
        if (!email.value.includes('@') || message.value.trim().length < 8) {
            setStatus('Enter an email and a short message. Nothing was sent.');
            return;
        }
        setSending(true);
        try {
            await window.axios.post('/api/v1/contact', {
                email: email.value,
                message: message.value,
                website: website ? website.value : '',
            }, { headers: { Accept: 'application/json' } });
            // Stored in the database; still not connected to an inbox, so the
            // original prototype wording remains accurate.
            setStatus('Nothing was sent. This form is a prototype and is not connected to an inbox.');
        } catch (err) {
            setStatus('Nothing was sent. This form is a prototype and is not connected to an inbox.');
        } finally {
            setSending(false);
        }
    }

    return (
        <section className="section contact" id="contact">
            <Rain ink="#050705" opacity="0.14" />
            <div className="wrap split">
                <div>
                    <h2>Let’s talk security, software, or an entry-level role.</h2>
                    <p style={{ marginTop: 12 }}>Tell me about the role or project. LinkedIn is the fastest way to reach me while this form is a prototype.</p>
                    <form id="contact-form" action="#contact" style={{ marginTop: 20, display: 'grid', gap: 12 }} onSubmit={onSubmit} aria-busy={sending ? 'true' : undefined}>
                        <input name="email" type="email" placeholder="your@email.com" autoComplete="email" required />
                        <textarea name="message" placeholder="Hi Francis, I'd like to talk about…" required></textarea>
                        {/* Honeypot: hidden from people, filled in by bots. */}
                        <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, opacity: 0 }} />
                        <button className="btn btn-dark" type="submit" disabled={sending}>Send message</button>
                        <p id="form-status" role="status" aria-live="polite">{status}</p>
                    </form>
                    <p style={{ marginTop: 12 }}><a href="https://www.linkedin.com/in/francis-dey-67763636b">Prefer LinkedIn? Message me →</a></p>
                    <p>Prototype form: not connected to an inbox yet. Email: your-email@example.com [placeholder]</p>
                </div>
                <aside className="term-card">
                    <header>francis@deyspace: ~</header>
                    <h3 style={{ color: '#e4ece7' }}>Say hello.</h3>
                    <p><span className="g">$</span> cat contact.txt</p>
                    <p>linkedin /in/francis-dey-67763636b</p>
                    <p>github /Francis054</p>
                    <p><span className="g">$</span> ./send --message</p>
                    <p style={{ color: '#ff2e4d' }}>[!] prototype form: not connected yet</p>
                    <p>use LinkedIn for now</p>
                </aside>
            </div>
        </section>
    );
}
