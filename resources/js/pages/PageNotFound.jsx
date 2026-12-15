import { useEffect } from 'react';

// 404 page. Reuses the site's own layout classes; adds no new content.
export default function PageNotFound() {
    useEffect(() => {
        const prev = document.title;
        document.title = 'Page not found · The_DeySpace';
        return () => { document.title = prev; };
    }, []);

    return (
        <>
            <header className="nav">
                <div className="nav-inner">
                    <a className="brand" href="/">The_DeySpace</a>
                </div>
            </header>
            <main>
                <section className="section">
                    <div className="wrap intro">
                        <h1>404</h1>
                        <p className="lead">Page not found.</p>
                        <div className="intro-actions">
                            <a className="btn btn-primary" href="/">The_DeySpace <span aria-hidden="true">→</span></a>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}
