import Showcase from '@/components/Showcase';

export default function Certifications() {
    return (
        <section className="section" id="certifications">
            <div className="wrap">
                <div className="section-head">
                    <h2>Certifications &amp; training.</h2>
                    <p className="lede">Certificates, completed courses and work in progress. Links and dates not yet added are marked as placeholders.</p>
                </div>
                <Showcase set="certs" />
            </div>
        </section>
    );
}
