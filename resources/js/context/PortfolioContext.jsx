import { createContext, useContext, useEffect, useState } from 'react';
import { DS_SETS } from '@/data/showcase_data';
import { SERVICES } from '@/data/services_data';

// Data flow: the static data modules are the fallback and render first, so the
// page looks exactly like the static site even before (or without) the API.
// Then the Laravel API (/api/v1) is fetched with the global axios from
// bootstrap.js; when a response arrives and is valid it replaces the fallback.

const PortfolioContext = createContext({
    sets: DS_SETS,
    services: SERVICES,
    status: 'idle',
    errors: {},
});

export const usePortfolio = () => useContext(PortfolioContext);

const isSet = (s) => s && typeof s === 'object' && Array.isArray(s.items) && s.items.length > 0;

export function PortfolioProvider({ children }) {
    const [sets, setSets] = useState(DS_SETS);
    const [services, setServices] = useState(SERVICES);
    const [status, setStatus] = useState('loading');
    const [errors, setErrors] = useState({});

    useEffect(() => {
        let cancelled = false;
        const get = (path) => window.axios.get('/api/v1/' + path, { timeout: 8000 }).then((res) => res.data && res.data.data);

        const jobs = [
            ['projects', 'work', get('projects')],
            ['certifications', 'certs', get('certifications')],
            ['labs', 'labs', get('labs')],
            ['services', null, get('services')],
        ];

        Promise.allSettled(jobs.map((j) => j[2])).then((results) => {
            if (cancelled) return;
            const nextErrors = {};
            results.forEach((result, i) => {
                const [name, setKey] = jobs[i];
                if (result.status !== 'fulfilled') {
                    nextErrors[name] = result.reason && result.reason.message ? result.reason.message : 'Request failed';
                    return;
                }
                const data = result.value;
                if (setKey) {
                    if (isSet(data)) setSets((prev) => ({ ...prev, [setKey]: data }));
                    else nextErrors[name] = 'Unexpected response';
                } else if (Array.isArray(data) && data.length > 0) {
                    setServices(data);
                } else {
                    nextErrors[name] = 'Unexpected response';
                }
            });
            setErrors(nextErrors);
            setStatus(Object.keys(nextErrors).length ? 'error' : 'ready');
        });

        return () => { cancelled = true; };
    }, []);

    return (
        <PortfolioContext.Provider value={{ sets, services, status, errors }}>
            {children}
        </PortfolioContext.Provider>
    );
}
