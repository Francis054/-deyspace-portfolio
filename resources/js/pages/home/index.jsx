import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { PortfolioProvider, usePortfolio } from '@/context/PortfolioContext';
import Nav from '@/components/Nav';
import About from '@/components/About';
import Services from '@/components/Services';
import WhatIDo from '@/components/WhatIDo';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function HomePage() {
    const { hash } = useLocation();
    const { status, errors } = usePortfolio();

    // Scroll to the in-page anchor when the URL carries one (e.g. /#what-i-do).
    useEffect(() => {
        if (!hash) return;
        const el = document.getElementById(hash.slice(1));
        if (el) el.scrollIntoView();
    }, [hash]);

    // API loading/error state is exposed as data attributes only, so the
    // visible page stays identical to the static site (the fallback data renders).
    return (
        <div data-api-status={status} data-api-errors={Object.keys(errors).join(',') || undefined} style={{ display: 'contents' }}>
            <a className="skip" href="#about">Skip to content</a>
            <Nav />
            <main>
                <About />
                <Services />
                <WhatIDo />
                <Certifications />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}

export default function Home() {
    return (
        <PortfolioProvider>
            <HomePage />
        </PortfolioProvider>
    );
}
