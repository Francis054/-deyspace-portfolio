import Rain from '@/components/Rain';
import { usePortfolio } from '@/context/PortfolioContext';

export default function Services() {
    const { services } = usePortfolio();

    return (
        <section className="section" id="services">
            <div className="wrap">
                <div className="section-head">
                    <h2>Where I can help today.</h2>
                    <p className="lede">Four areas I practise. Honest about depth: most of it is lab and bootcamp work.</p>
                </div>
                {services.map((s) => (
                    <article className={'stack-card ' + s.variant} key={s.number}>
                        {s.rain ? <Rain ink={s.rain.ink} opacity={s.rain.opacity} /> : null}
                        <div>
                            <p className="meta">{s.number}</p>
                            <span className="chip">{s.chip}</span>
                            <h3>{s.title}</h3>
                            <p>{s.description}</p>
                        </div>
                        {s.meta ? <p className="meta">{s.meta}</p> : null}
                    </article>
                ))}
            </div>
        </section>
    );
}
