import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router';
import { homeRoutes } from '@/routes/home_routes';

const PageNotFound = lazy(() => import('@/pages/PageNotFound'));

export default function AppRoutes() {
    return (
        <Suspense fallback={null}>
            <Routes>
                {[
                    ...homeRoutes,
                ].map((route) => (
                    <Route key={route.path} path={route.path} element={route.element} />
                ))}
                <Route path="*" element={<PageNotFound />} />
            </Routes>
        </Suspense>
    );
}
