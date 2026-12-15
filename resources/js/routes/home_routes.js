import { lazy, createElement } from 'react';

const Home = lazy(() => import('@/pages/home/index'));

export const homeRoutes = [
    {
        path: '/',
        element: createElement(Home),
    },
];
